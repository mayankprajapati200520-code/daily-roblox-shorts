import React, {useLayoutEffect} from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import cuesData from '../data/sky-watcher-cues.json';
import {RobloxTown, type TownMood} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const SKY_WATCHER_DURATION = cuesData.durationInFrames;
const CAPTIONS = cuesData.captions as CaptionCue[];
const POLICE_HAT = 'assets/accessories/hats/Police_Hat_14.glb';

interface ShotCamera {
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

const CameraController: React.FC<ShotCamera> = ({pos, lookAt, fov}) => {
  const {camera, gl, scene} = useThree();
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    if ('fov' in camera && typeof camera.fov === 'number') {
      (camera as {fov: number}).fov = fov;
    }
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    camera.updateProjectionMatrix();
    gl.render(scene, camera);
  }, [camera, gl, scene, pos[0], pos[1], pos[2], lookAt[0], lookAt[1], lookAt[2], fov]);
  return null;
};

function lerp(a: number, b: number, t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
}

function pointAlongRay(
  pos: [number, number, number],
  lookAt: [number, number, number],
  dist: number,
  offsetY = 0,
): [number, number, number] {
  const dx = lookAt[0] - pos[0];
  const dy = lookAt[1] - pos[1];
  const dz = lookAt[2] - pos[2];
  const len = Math.max(0.001, Math.hypot(dx, dy, dz));
  return [
    pos[0] + (dx / len) * dist,
    pos[1] + (dy / len) * dist + offsetY,
    pos[2] + (dz / len) * dist,
  ];
}

/** 3D Dark Metallic Watcher Orb with Glowing Crimson Pupil & Orbiting Rings */
const SkyWatcherOrb: React.FC<{
  position: [number, number, number];
  lookAt?: [number, number, number];
  scale?: number;
}> = ({position, lookAt = [0, 3, 5], scale = 1}) => {
  const frame = useCurrentFrame();
  const dx = lookAt[0] - position[0];
  const dz = lookAt[2] - position[2];
  const yaw = Math.atan2(dx, dz);
  const pulse = 1.8 + Math.sin(frame * 0.28) * 0.6;
  const hover = Math.sin(frame * 0.12) * 0.12;

  return (
    <group position={[position[0], position[1] + hover, position[2]]} rotation={[0, yaw, 0]} scale={scale}>
      {/* Core dark obsidian metallic sphere */}
      <mesh castShadow>
        <sphereGeometry args={[1.3, 24, 24]} />
        <NoiseMaterial kind="metal" color="#090d16" repeat={[2, 2]} metalness={0.85} roughness={0.28} />
      </mesh>
      {/* Orbiting outer rings */}
      <mesh rotation={[0.4 + frame * 0.03, frame * 0.04, 0.2]}>
        <torusGeometry args={[1.75, 0.07, 10, 36]} />
        <NoiseMaterial kind="metal" color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh rotation={[-0.6 - frame * 0.025, 0.5, frame * 0.035]}>
        <torusGeometry args={[2.05, 0.05, 10, 36]} />
        <NoiseMaterial kind="metal" color="#475569" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Glowing crimson eye socket */}
      <mesh position={[0, 0, 1.15]}>
        <sphereGeometry args={[0.56, 18, 18]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse} roughness={0.15} />
      </mesh>
      {/* Dark slit pupil */}
      <mesh position={[0, 0, 1.66]}>
        <boxGeometry args={[0.14, 0.52, 0.12]} />
        <meshStandardMaterial color="#020617" roughness={0.1} />
      </mesh>
      <pointLight position={[0, 0, 2.2]} color="#ef4444" intensity={18} distance={16} />
    </group>
  );
};

/**
 * 65.9-second (1977 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "Something Is Watching The Town From The Sky"
 */
export const SkyWatcherShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const mood: TownMood = frame >= 1100 && frame < 1478 ? 'alert' : 'night';

  let cam: ShotCamera = {pos: [0, 4.2, 7.5], lookAt: [0, 5.5, -10.0], fov: 54};

  if (frame < 90) {
    // 1. hook_1 (0..90): Wide night town looking up toward the sky above Town Hall
    const t = frame / 90;
    cam = {
      pos: [lerp(-1.5, 0.5, t), 3.6, lerp(7.8, 6.2, t)],
      lookAt: [0, lerp(11.0, 17.5, t), -14.5],
      fov: 56,
    };
  } else if (frame < 206) {
    // 2. hook_2 (90..206): High angle on rooftop + Watcher hovering above Town Hall
    const t = (frame - 90) / 116;
    cam = {
      pos: [lerp(1.4, -0.8, t), lerp(4.8, 5.4, t), lerp(6.8, 5.2, t)],
      lookAt: [0, 17.5, -14.5],
      fov: 54,
    };
  } else if (frame < 308) {
    // 3. hook_3 (206..308): Push-in on the glowing red Watcher eye pulsing in the sky
    const t = (frame - 206) / 102;
    cam = {
      pos: [0, lerp(6.0, 7.2, t), lerp(4.0, 0.0, t)],
      lookAt: [0, 17.5, -14.5],
      fov: 48,
    };
  } else if (frame < 406) {
    // 4. world_1 (308..406): Citizens sprinting through street looking down at their shoes
    const t = (frame - 308) / 98;
    cam = {
      pos: [lerp(-2.5, 1.8, t), 3.6, lerp(5.5, 4.0, t)],
      lookAt: [lerp(-2.0, 1.5, t), 2.4, -5.8],
      fov: 52,
    };
  } else if (frame < 513) {
    // 5. world_2 (406..513): Police officer keeping eyes down on asphalt
    const t = (frame - 406) / 107;
    cam = {
      pos: [lerp(1.6, -0.4, t), 3.4, lerp(1.5, 0.2, t)],
      lookAt: [0, 2.7, -5.8],
      fov: 48,
    };
  } else if (frame < 599) {
    // 6. world_3 (513..599): ACTIVE SPEAKER — Alex MCU scoffing at the sky dot
    const t = (frame - 513) / 86;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.6, lerp(1.8, 0.8, t)],
      lookAt: [0, 3.3, -5.5],
      fov: 45,
    };
  } else if (frame < 695) {
    // 7. stakes_1 (599..695): Alex in Town Square tilting head straight up at sky
    const t = (frame - 599) / 96;
    cam = {
      pos: [lerp(2.5, 1.2, t), lerp(2.2, 1.8, t), lerp(-1.5, -2.5, t)],
      lookAt: [0, lerp(3.5, 6.2, t), -6.5],
      fov: 52,
    };
  } else if (frame < 809) {
    // 8. stakes_2 (695..809): Low angle past Alex up toward the metallic sphere above clocktower
    const t = (frame - 695) / 114;
    cam = {
      pos: [lerp(-1.2, 0.6, t), 2.8, lerp(3.5, 2.0, t)],
      lookAt: [0, 10.5, -13.0],
      fov: 54,
    };
  } else if (frame < 918) {
    // 9. stakes_3 (809..918): Alex blinks — Watcher suddenly jumps twice as big/close!
    const t = (frame - 809) / 109;
    cam = {
      pos: [0, lerp(3.4, 3.8, t), lerp(4.2, 2.5, t)],
      lookAt: [0, 8.2, -10.5],
      fov: 52,
    };
  } else if (frame < 993) {
    // 10. stakes_4 (918..993): ACTIVE SPEAKER — Alex MCU shocked
    const t = (frame - 918) / 75;
    cam = {
      pos: [lerp(0.5, -0.4, t), 3.6, lerp(1.6, 0.7, t)],
      lookAt: [0, 3.3, -5.5],
      fov: 45,
    };
  } else if (frame < 1100) {
    // 11. climax_1 (993..1100): Alex looks away then back up — Watcher looms closer
    const t = (frame - 993) / 107;
    cam = {
      pos: [lerp(-1.8, 0.2, t), 3.2, lerp(3.8, 1.8, t)],
      lookAt: [0, 6.2, -8.8],
      fov: 54,
    };
  } else if (frame < 1208) {
    // 12. climax_2 (1100..1208): Alert siren lights flash across Town Hall + giant Watcher
    const t = (frame - 1100) / 108;
    cam = {
      pos: [lerp(1.4, -1.0, t), 4.0, lerp(5.5, 3.6, t)],
      lookAt: [0, 5.2, -8.5],
      fov: 56,
    };
  } else if (frame < 1268) {
    // 13. climax_3 (1208..1268): ACTIVE SPEAKER — Police Officer MCU yelling
    const t = (frame - 1208) / 60;
    cam = {
      pos: [lerp(4.2, 3.8, t), 3.6, lerp(1.4, 0.6, t)],
      lookAt: [4.0, 3.3, -5.8],
      fov: 45,
    };
  } else if (frame < 1378) {
    // 14. twist_1 (1268..1378): Alex squints — Watcher casts zero shadow on buildings!
    const t = (frame - 1268) / 110;
    cam = {
      pos: [lerp(-1.5, 0.8, t), 3.8, lerp(4.2, 2.8, t)],
      lookAt: [0, 4.6, -7.5],
      fov: 54,
    };
  } else if (frame < 1478) {
    // 15. twist_2 (1378..1478): Alex spins toward street — Watcher STILL right in front of camera!
    const t = (frame - 1378) / 100;
    cam = {
      pos: [lerp(-2.5, 2.0, t), 3.8, lerp(-1.5, -2.5, t)],
      lookAt: [lerp(1.5, -1.5, t), 3.6, -8.5],
      fov: 52,
    };
  } else if (frame < 1560) {
    // 16. twist_3 (1478..1560): ACTIVE SPEAKER — Alex MCU realizing it's right in front of US!
    const t = (frame - 1478) / 82;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.6, lerp(1.8, 0.9, t)],
      lookAt: [0, 3.3, -5.5],
      fov: 45,
    };
  } else if (frame < 1657) {
    // 17. twist_4 (1560..1657): Watcher creeps closer to the lens past Alex!
    const t = (frame - 1560) / 97;
    cam = {
      pos: [lerp(0.6, -0.3, t), 3.7, lerp(3.2, 2.2, t)],
      lookAt: [0, 3.5, -5.5],
      fov: 50,
    };
  } else if (frame < 1754) {
    // 18. twist_5 (1657..1754): Watcher creeping right toward camera lens
    const t = (frame - 1657) / 97;
    cam = {
      pos: [0, 3.7, lerp(2.2, 1.5, t)],
      lookAt: [0, 3.5, -5.5],
      fov: 48,
    };
  } else if (frame < 1858) {
    // 19. finale_1 (1754..1858): Red eye lunges straight past Alex, filling screen!
    const t = (frame - 1754) / 104;
    cam = {
      pos: [0, 3.7, lerp(1.5, 1.0, t)],
      lookAt: [0, 3.6, -5.5],
      fov: 48,
    };
  } else {
    // 20. finale_2 (1858..1977): Red eye staring directly into the viewer through the lens!
    cam = {
      pos: [0, 3.7, 1.0],
      lookAt: [0, 3.6, -5.5],
      fov: 48,
    };
  }

  // Watcher position & scale:
  // Beats 1..13 (0..1268): Hovers above Town Hall getting closer on blinks
  // Beats 14..20 (1268..1977): TWIST — locked along the camera's forward ray, creeping into the lens!
  let watcherPos: [number, number, number] = [0, 17.5, -14.5];
  let watcherScale = 1.4;

  if (frame < 695) {
    watcherPos = [0, 17.5, -14.5];
    watcherScale = 1.4;
  } else if (frame < 809) {
    watcherPos = [0, 12.0, -13.5];
    watcherScale = 1.6;
  } else if (frame < 993) {
    // Twice as big after blink!
    watcherPos = [0, 9.2, -11.0];
    watcherScale = 2.0;
  } else if (frame < 1268) {
    watcherPos = [0, 7.2, -9.2];
    watcherScale = 2.3;
  } else if (frame < 1378) {
    // Twist begins: floating in front of camera
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, 7.2, 0.9);
    watcherScale = 1.1;
  } else if (frame < 1478) {
    // Even when camera pans/turns, Watcher stays locked in front of the camera!
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, 5.6, 0.3);
    watcherScale = 1.15;
  } else if (frame < 1560) {
    // During Alex's MCU line, place Watcher just beside/behind camera so we see red glow on Alex's face
    watcherPos = [0, 4.5, 2.2];
    watcherScale = 0.9;
  } else if (frame < 1657) {
    const t = (frame - 1560) / 97;
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, lerp(5.2, 3.8, t), 0.0);
    watcherScale = 1.1;
  } else if (frame < 1754) {
    const t = (frame - 1657) / 97;
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, lerp(3.8, 2.6, t), 0.0);
    watcherScale = 1.15;
  } else if (frame < 1858) {
    const t = (frame - 1754) / 104;
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, lerp(3.2, 2.35, t), 0.0);
    watcherScale = 1.0;
  } else {
    // Filling the screen, staring right at the viewer!
    watcherPos = pointAlongRay(cam.pos, cam.lookAt, 2.3, 0.0);
    watcherScale = 1.0;
  }

  // Alex pose & face
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'neutral';
  if (frame >= 513 && frame < 599) {
    alexPose = 'talk';
    alexFace = 'smug';
  } else if (frame >= 599 && frame < 918) {
    alexPose = 'idle';
    alexFace = 'confused';
  } else if (frame >= 918 && frame < 993) {
    alexPose = 'shocked';
    alexFace = 'woah';
  } else if (frame >= 993 && frame < 1478) {
    alexPose = 'shocked';
    alexFace = 'ohMy';
  } else if (frame >= 1478) {
    alexPose = 'shocked';
    alexFace = 'scared';
  }

  const citizenRunX = lerp(-8.0, 6.0, ((frame - 308) % 100) / 100);

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/sky-watcher.wav')} />
      <Audio src={staticFile('song/TEMPOREX - Numbers-(147k).mp3')} volume={0.14} loop />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        camera={{fov: 52, near: 0.1, far: 280, position: [0, 4.2, 7.5]}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />
        <RobloxTown mood={mood} showLawBillboard={false} hideSigns={true} />

        {/* The Watcher Orb */}
        <SkyWatcherOrb position={watcherPos} lookAt={cam.pos} scale={watcherScale} />

        {/* Panicked running citizens looking down (world_1) */}
        {frame >= 308 && frame < 406 && (
          <>
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="scared"
              skinColor="#D9A173"
              pose="run"
              position={[citizenRunX, 0.2, -5.8]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <RobloxSeedCharacter
              outfit="Office_RedTie"
              hair="Blonde"
              face="scared"
              skinColor="#F5DEC9"
              pose="run"
              position={[citizenRunX - 4.2, 0.2, -6.4]}
              rotation={[0, Math.PI / 2, 0]}
              phaseOffset={0.35}
            />
          </>
        )}

        {/* Police Officer (spaced >= 3.2 units from Alex!) */}
        {((frame >= 406 && frame < 513) || (frame >= 1100 && frame < 1378)) && (
          <RobloxSeedCharacter
            outfit="Police_Dark"
            hair="Black_Messy_Anime"
            hatPath={POLICE_HAT}
            face={frame < 513 ? 'scared' : 'angry'}
            skinColor="#E6B891"
            pose={frame < 513 ? 'idle' : 'point'}
            position={[frame < 513 ? 0 : 4.0, 0.2, -5.8]}
            rotation={[0, frame < 513 ? 0.1 : -0.3, 0]}
          />
        )}

        {/* Protagonist Alex at Town Square */}
        {frame >= 513 && (
          <RobloxSeedCharacter
            outfit="Casual_GreyHoodie"
            hair="Brown_Floof"
            face={alexFace}
            skinColor="#F2CCA8"
            pose={alexPose}
            position={[0, 0.2, -5.5]}
            rotation={[0, 0, 0]}
          />
        )}
      </ThreeCanvas>

      {/* Clean word-by-word captions ONLY */}
      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
