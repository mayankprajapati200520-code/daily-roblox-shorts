import datetime
import json
import os
import re
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORIES_DIR = ROOT / "stories"
STORIES_DIR.mkdir(exist_ok=True)

GEMINI_API_KEY = os.environ["GEMINI_API_KEY"]

existing_titles = []
for p in sorted(STORIES_DIR.glob("*.json")):
    try:
        data = json.loads(p.read_text())
        if "title" in data:
            existing_titles.append(data["title"])
    except Exception:
        pass

today = datetime.date.today().isoformat()
slug = f"daily-{today}"

prompt = f"""You are a viral YouTube Shorts director and scriptwriter for 3D Roblox story videos.
Create a brand-new, high-retention 18-beat story script in JSON format starting with "In this town, ..." or "In this world, ...".

NEVER repeat any of these existing topics:
{json.dumps(existing_titles, indent=2)}

Rules:
- Exactly 18 beats: 2 hook beats, 3 world-building beats, 4 stakes beats, 3 climax beats, 4 twist beats, 2 finale beats.
- Each beat must be 12-20 words (punchy, fast-paced, spoken aloud).
- Allowed speakers ONLY: "narrator", "alex", "mayor", "leo", "chloe".
- Allowed sfx ONLY: "boom", "pop", "chime", "tick", "gavel", "thud", "scan", "warn_beep", "alarm", "alarm_mayor", "siren_short", "siren_full", "cuffs", "soft_drop", "finale_swell".
- Allowed locations ONLY: "street", "shop", "vault", "bunker", "control_room".
  IMPORTANT: Change locations across the story (use at least 3 different locations! e.g. start on "street", move into "shop", discover "control_room" or "vault" or "bunker", end on "street").
- Allowed actions ONLY: "walk_in", "stand_talk", "confront", "shocked_back", "float_up", "celebrate".
- Allowed props ONLY: "none", "backpack", "cash_stack", "mystery_box", "glowing_orb", "locked_door".
- Allowed moods ONLY: "day", "alert", "night", "golden".
- Return ONLY valid JSON matching this schema (no markdown fences):
{{
  "title": "Short Viral Title (max 60 chars)",
  "slug": "{slug}",
  "voice": "am_adam",
  "baseSpeed": 1.02,
  "pitchSpeedFactor": 1.35,
  "beats": [
    {{
      "id": "hook_1",
      "scene": "hook",
      "speaker": "narrator",
      "location": "street",
      "action": "walk_in",
      "prop": "glowing_orb",
      "mood": "day",
      "text": "...",
      "sfx": "boom"
    }}
  ]
}}
"""

MODELS = [
    "gemini-4-hydrogen",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite",
    "gemini-2.5-flash-lite",
]

payload = json.dumps({
    "contents": [{"parts": [{"text": prompt}]}],
    "generationConfig": {"responseMimeType": "application/json"},
}).encode("utf-8")

result = None
last_err = None
for attempt in range(3):
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={GEMINI_API_KEY}"
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                result = json.loads(resp.read().decode("utf-8"))
            print(f"Used model: {model}")
            break
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:300]
            print(f"Model {model} failed ({e.code}): {body}")
            last_err = e
        except Exception as e:
            print(f"Model {model} error: {e}")
            last_err = e
    if result is not None:
        break
    time.sleep(8)

if result is None:
    raise RuntimeError(f"All Gemini models failed: {last_err}")

raw_text = result["candidates"][0]["content"]["parts"][0]["text"].strip()
raw_text = re.sub(r"^```json\s*|\s*```$", "", raw_text)
story = json.loads(raw_text)
story["slug"] = slug
story["voice"] = "am_adam"
story["baseSpeed"] = 1.02
story["pitchSpeedFactor"] = 1.35

out_story = STORIES_DIR / f"{slug}.json"
out_story.write_text(json.dumps(story, indent=2))
(ROOT / "src" / "data").mkdir(parents=True, exist_ok=True)
(ROOT / "src" / "data" / "daily-story.json").write_text(json.dumps(story, indent=2))
(ROOT / "out").mkdir(exist_ok=True)
(ROOT / "out" / "daily_meta.json").write_text(json.dumps({
    "title": story["title"],
    "slug": slug,
    "story_path": str(out_story),
}, indent=2))
print(f"Generated daily story: {story['title']} -> {out_story}")
