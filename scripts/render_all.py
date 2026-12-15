import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "out"
CHUNKS_DIR = OUT_DIR / "chunks"
CHUNKS_DIR.mkdir(parents=True, exist_ok=True)

cues = json.loads((ROOT / "src" / "data" / "mystery-door-cues.json").read_text())
TOTAL_FRAMES = int(cues["durationInFrames"])  # 2056
DURATION_SEC = float(cues["durationInSeconds"])

# Build chunk list: 25-frame chunks for exterior RobloxTown (0..124), 50-frame chunks for indoor (125..end)
chunks = []
f = 0
while f < TOTAL_FRAMES:
    step = 25 if f < 125 else 50
    end = min(TOTAL_FRAMES - 1, f + step - 1)
    chunks.append((f, end))
    f = end + 1

env = os.environ.copy()
env["NODE_OPTIONS"] = "--dns-result-order=ipv4first"

print(f"Starting full render: {TOTAL_FRAMES} frames ({DURATION_SEC:.2f}s) across {len(chunks)} chunks", flush=True)
t_start = time.time()

for idx, (s, e) in enumerate(chunks, 1):
    out_mp4 = CHUNKS_DIR / f"chunk_{s:04d}_{e:04d}.mp4"
    if out_mp4.exists() and out_mp4.stat().st_size > 15000:
        print(f"[{idx}/{len(chunks)}] Skipping existing {out_mp4.name}", flush=True)
        continue

    t0 = time.time()
    cmd = [
        "npx", "remotion", "render", "build", "MysteryDoorShort",
        str(out_mp4),
        f"--frames={s}-{e}",
        "--muted",
        "--image-format=jpeg",
        "--jpeg-quality=92",
        "--gl=swangle",
        "--concurrency=1",
        "--log=error",
    ]
    res = subprocess.run(cmd, cwd=str(ROOT), env=env)
    if res.returncode != 0 or not out_mp4.exists() or out_mp4.stat().st_size < 10000:
        print(f"[{idx}/{len(chunks)}] FAILED frames {s}-{e} (code={res.returncode}), retrying once...", flush=True)
        res2 = subprocess.run(cmd, cwd=str(ROOT), env=env)
        if res2.returncode != 0 or not out_mp4.exists():
            print(f"FATAL: chunk {s}-{e} failed twice.", flush=True)
            sys.exit(1)

    dt = time.time() - t0
    elapsed = time.time() - t_start
    print(f"[{idx}/{len(chunks)}] Rendered {out_mp4.name} in {dt:.1f}s (total elapsed {elapsed/60:.1f}m)", flush=True)

# Concatenate video chunks
concat_file = CHUNKS_DIR / "concat.txt"
concat_lines = [f"file '{(CHUNKS_DIR / f'chunk_{s:04d}_{e:04d}.mp4').as_posix()}'" for s, e in chunks]
concat_file.write_text("\n".join(concat_lines) + "\n")

video_only = OUT_DIR / "mystery-door-video-only.mp4"
subprocess.run([
    "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_file),
    "-c", "copy", str(video_only)
], check=True)

# Mix voiceover + SFX (public/audio/mystery-door.wav) and BGM (public/song/TEMPOREX - Numbers-(147k).mp3)
final_mp4 = OUT_DIR / "mystery-door.mp4"
vo_wav = ROOT / "public" / "audio" / "mystery-door.wav"
bgm_mp3 = ROOT / "public" / "song" / "TEMPOREX - Numbers-(147k).mp3"

subprocess.run([
    "ffmpeg", "-y",
    "-i", str(video_only),
    "-i", str(vo_wav),
    "-stream_loop", "-1", "-i", str(bgm_mp3),
    "-filter_complex",
    f"[1:a]volume=1.0[vo];[2:a]volume=0.14,atrim=0:{DURATION_SEC:.3f}[bgm];[vo][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]",
    "-map", "0:v:0", "-map", "[aout]",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
    "-shortest", str(final_mp4)
], check=True)

# Copy to artifacts output directory
artifact_dir = ROOT.parent.parent / "artifacts" / "file_generation" / "ttl=63d" / "output"
artifact_dir.mkdir(parents=True, exist_ok=True)
artifact_mp4 = artifact_dir / "mystery-door.mp4"
subprocess.run(["cp", str(final_mp4), str(artifact_mp4)], check=True)

(OUT_DIR / "render_done.txt").write_text(f"DONE in {(time.time()-t_start)/60:.1f}m -> {artifact_mp4}\n")
print(f"ALL DONE! Final MP4: {artifact_mp4}", flush=True)
