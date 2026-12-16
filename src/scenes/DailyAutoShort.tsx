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
import cuesData from '../data/daily-cues.json';
import storyData from '../data/daily-story.json';
import {RobloxTown} from '../scene/RobloxTown';
import {WalkInShop} from '../locations/WalkInShop';
import {MayorsVault} from '../locations/MayorsVault';
import {SecretSleepBunker} from '../locations/SecretSleepBunker';
import {LastHouse} from '../locations/LastHouse';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

interface BeatTiming {
  id: string;
  scene: string;
  speaker: string;
  startFrame: number;
  endFrame: number;
}

interface StoryBeatMeta {
  id?: string;
  location?: string;
  action?: string;
  prop?: string;
  mood?: string;
}

export const DAILY_AUTO_DURATION = cuesData.durationInFrames;
const CAPTIONS = cuesData.captions as CaptionCue[];
const BEATS = (cuesData.beatTimings || []) as BeatTiming[];
const STORY_BEATS = ((storyData as {beats?: StoryBeatMeta[]}).beats || []) as StoryBeatMeta[];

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

const StoryProp3D: React.FC<{
  prop: string;
  position: [number, number, number];
  frame: number;
}> = ({prop, position, frame}) => {
  const bob = Math.sin(frame * 0.14) * 0.12;
  if (prop === 'backpack') {
    return (
      <group position={[position[0], position[1] + 0.65, position[2]]}>
        <mesh>
          <boxGeometry args={[0.9, 1.1, 0.55]} />
          <meshStandardMaterial color="#ef4444" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.25, 0.3]}>
          <boxGeometry args={[0.62, 0.42, 0.16]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.35} />
        </mesh>
      </group>
    );
  }
  if (prop === 'cash_stack') {
    return (
      <group position={[position[0], position[1] + 0.2, position[2]]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.85, 0.32, 0.5]} />
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[0.72, 0.16, 0.42]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.35} />
        </mesh>
      </group>
    );
  }
  if (prop === 'mystery_box') {
    return (
      <group position={[position[0], position[1] + 0.55, position[2]]}>
        <mesh>
          <boxGeometry args={[1.05, 1.05, 1.05]} />
          <meshStandardMaterial color="#7c3aed" emissive="#6d28d9" emissiveIntensity={0.35} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[1.12, 0.14, 1.12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    );
  }
  if (prop === 'glowing_orb') {
    return (
      <group position={[position[0], position[1] + 1.3 + bob, position[2]]}>
        <mesh>
          <sphereGeometry args={[0.52, 20, 20]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.4} roughness={0.15} />
        </mesh>
        <pointLight color="#38bdf8" intensity={10} distance={9} />
      </group>
    );
  }
  if (prop === 'locked_door') {
    return (
      <group position={[position[0], position[1] + 1.8, position[2]]}>
        <mesh>
          <boxGeometry args={[2.0, 3.6, 0.28]} />
          <meshStandardMaterial color="#78350f" roughness={0.65} />
        </mesh>
        <mesh position={[0.6, 0, 0.18]}>
          <boxGeometry args={[0.35, 0.48, 0.16]} />
          <meshStandardMaterial color="#facc15" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
    );
  }
  return null;
};

/**
 * Multi-Location, Action-Choreographed 3D Roblox Short used by daily GitHub Actions automation.
 * Switches between 5 real 3D environments (street, shop, vault, bunker, control_room),
 * animates character movement & poses per beat, and renders 3D story props.
 */
export const DailyAutoShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  let beatIdx = 0;
  for (let i = 0; i < BEATS.length; i++) {
    if (frame >= BEATS[i].startFrame) {
      beatIdx = i;
    }
  }
  const beat = BEATS[beatIdx] || {
    id: 'hook_1',
    scene: 'hook',
    speaker: 'narrator',
    startFrame: 0,
    endFrame: 90,
  };
  const meta = STORY_BEATS[beatIdx] || {};
  const beatLen = Math.max(1, beat.endFrame - beat.startFrame);
  const t = (frame - beat.startFrame) / beatLen;

  const fallbackLocations = ['street', 'shop', 'street', 'control_room', 'vault', 'street'];
  const location = meta.location || fallbackLocations[Math.min(fallbackLocations.length - 1, Math.floor(beatIdx / 3))];
  const action = meta.action || (beatIdx % 3 === 0 ? 'walk_in' : beat.scene === 'climax' ? 'shocked_back' : 'stand_talk');
  const prop = meta.prop || 'none';

  const rawMood =
    meta.mood ||
    (beat.scene === 'climax'
      ? 'alert'
      : beat.scene === 'twist'
        ? 'night'
        : beat.scene === 'finale'
          ? 'golden'
          : 'day');
  const mood: 'day' | 'alert' | 'night' | 'golden' =
    rawMood === 'alert' || rawMood === 'night' || rawMood === 'golden' ? rawMood : 'day';

  // Location-specific anchor coordinates (verified unobstructed full-body framing)
  let alexPos: [number, number, number] = [-1.6, 0.2, -5.8];
  let mayorPos: [number, number, number] = [1.6, 0.2, -5.8];
  let leoPos: [number, number, number] = [-4.5, 0.2, -6.2];
  let chloePos: [number, number, number] = [4.5, 0.2, -6.2];
  let propPos: [number, number, number] = [0, 0.2, -6.4];

  let alexRotY = 0.25;
  let mayorRotY = -0.25;
  let cam: ShotCamera = {pos: [lerp(-2.2, 1.8, t), 4.2, lerp(6.0, 3.8, t)], lookAt: [0, 2.7, -5.8], fov: 62};

  if (location === 'shop') {
    // Inside/entering WalkInShop at [0, 0.2, -11.5]
    alexPos = action === 'walk_in' ? [0.0, 0.2, lerp(-7.8, -11.0, t)] : [-1.2, 0.2, -11.4];
    mayorPos = [0.2, 0.2, -14.2];
    leoPos = [-2.8, 0.2, -11.8];
    chloePos = [2.8, 0.2, -11.8];
    propPos = [0.2, 1.25, -13.1];
    cam =
      beat.speaker === 'mayor'
        ? {pos: [lerp(-1.0, -0.5, t), 3.2, lerp(-7.8, -8.4, t)], lookAt: [0.2, 2.5, -14.2], fov: 62}
        : beat.speaker === 'alex'
          ? {pos: [lerp(1.1, 0.7, t), 3.1, lerp(-7.8, -8.2, t)], lookAt: [-1.2, 2.4, -11.4], fov: 62}
          : {pos: [lerp(-1.2, 1.0, t), 3.4, lerp(-7.6, -8.2, t)], lookAt: [0, 2.6, -12.6], fov: 64};
  } else if (location === 'vault') {
    // Inside MayorsVault
    alexPos = action === 'walk_in' ? [-2.4, 0.2, lerp(4.2, 1.2, t)] : [-2.4, 0.2, 0.8];
    mayorPos = [0.0, 0.2, -4.2];
    leoPos = [3.2, 0.2, 1.6];
    chloePos = [-4.2, 0.2, 2.2];
    propPos = [0.0, 0.2, -1.8];
    cam =
      beat.speaker === 'mayor'
        ? {pos: [lerp(0.6, -0.4, t), 4.0, lerp(3.0, 2.0, t)], lookAt: [0, 3.3, -4.2], fov: 48}
        : {pos: [lerp(-0.6, 0.6, t), lerp(5.8, 5.0, t), lerp(10.8, 9.4, t)], lookAt: [0, 2.8, -4.2], fov: 54};
  } else if (location === 'bunker') {
    // Inside SecretSleepBunker
    alexPos = action === 'walk_in' ? [-2.2, 0.2, lerp(4.0, 0.8, t)] : [-2.2, 0.2, 0.6];
    mayorPos = [0.0, 0.2, -2.8];
    leoPos = [3.2, 0.2, 1.2];
    chloePos = [-3.8, 0.2, 1.8];
    propPos = [1.5, 0.2, -1.5];
    cam =
      beat.speaker === 'mayor'
        ? {pos: [lerp(0.6, -0.4, t), 4.1, lerp(4.0, 3.0, t)], lookAt: [0, 3.1, -2.8], fov: 48}
        : {pos: [lerp(-0.5, 0.5, t), lerp(6.2, 5.4, t), lerp(10.8, 9.4, t)], lookAt: [0, 2.7, -4.5], fov: 54};
  } else if (location === 'control_room') {
    // Inside LastHouse Simulation Control Room
    alexPos = action === 'walk_in' ? [-0.2, 0.2, lerp(2.2, -1.8, t)] : [-0.4, 0.2, -2.0];
    mayorPos = [0.2, 0.2, -6.2];
    leoPos = [-2.6, 0.2, -2.4];
    chloePos = [2.6, 0.2, -2.4];
    propPos = [1.4, 0.2, -3.5];
    cam =
      beat.speaker === 'mayor'
        ? {pos: [lerp(-0.5, 0.5, t), 3.9, lerp(-0.8, -1.6, t)], lookAt: [0.2, 3.3, -6.2], fov: 48}
        : {pos: [lerp(-0.8, 0.8, t), 4.4, lerp(6.8, 5.0, t)], lookAt: [0, 2.8, -2.8], fov: 64};
  } else {
    // Street location with dynamic action choreography
    if (action === 'walk_in') {
      alexPos = [lerp(-3.5, -1.2, t), 0.2, lerp(-2.5, -5.8, t)];
      leoPos = [lerp(-5.8, -4.0, t), 0.2, -6.0];
    } else if (action === 'confront') {
      alexPos = [-1.4, 0.2, -5.6];
      mayorPos = [1.4, 0.2, -5.6];
      alexRotY = 1.15;
      mayorRotY = -1.15;
    } else if (action === 'shocked_back') {
      alexPos = [lerp(-1.4, -2.4, t), 0.2, lerp(-5.6, -4.6, t)];
    } else if (action === 'float_up') {
      alexPos = [-1.5, lerp(0.2, 4.2, t), -5.8];
    }

    if (beat.speaker === 'alex') {
      cam = {pos: [lerp(-0.2, -0.7, t), 3.2, lerp(1.6, 1.0, t)], lookAt: [alexPos[0], alexPos[1] + 2.2, alexPos[2]], fov: 60};
    } else if (beat.speaker === 'mayor') {
      cam = {pos: [lerp(0.2, 0.7, t), 3.2, lerp(1.6, 1.0, t)], lookAt: [mayorPos[0], mayorPos[1] + 2.2, mayorPos[2]], fov: 60};
    } else if (beat.speaker === 'leo') {
      cam = {pos: [lerp(-3.0, -3.5, t), 3.2, lerp(1.6, 1.0, t)], lookAt: [leoPos[0], leoPos[1] + 2.2, leoPos[2]], fov: 60};
    } else if (beat.speaker === 'chloe') {
      cam = {pos: [lerp(3.0, 3.5, t), 3.2, lerp(1.6, 1.0, t)], lookAt: [chloePos[0], chloePos[1] + 2.2, chloePos[2]], fov: 60};
    } else {
      const dir = beatIdx % 2 === 0 ? 1 : -1;
      cam = {pos: [lerp(-2.5 * dir, 1.8 * dir, t), lerp(4.4, 3.7, t), lerp(6.0, 3.6, t)], lookAt: [0, 2.6, -5.8], fov: 62};
    }
  }

  const alexPose: PoseName =
    action === 'walk_in'
      ? 'walk'
      : action === 'shocked_back' || action === 'float_up' || beat.scene === 'climax'
        ? 'shocked'
        : action === 'celebrate' || beat.scene === 'finale'
          ? 'wave'
          : beat.speaker === 'alex'
            ? 'talk'
            : 'idle';
  const alexFace: FaceId =
    beat.scene === 'climax' || action === 'shocked_back'
      ? 'scared'
      : beat.scene === 'twist'
        ? 'woah'
        : 'bigSmile';

  const mayorPose: PoseName =
    beat.speaker === 'mayor' ? 'talk' : beat.scene === 'twist' || action === 'confront' ? 'point' : 'idle';
  const mayorFace: FaceId = beat.scene === 'twist' || action === 'confront' ? 'angry' : 'smug';

  return (
    <AbsoluteFill style={{backgroundColor: '#0f172a'}}>
      <Audio src={staticFile('audio/daily-short.wav')} />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        gl={{antialias: false, powerPreference: 'high-performance'}}
        camera={{position: cam.pos, fov: cam.fov, near: 0.1, far: 250}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {(location === 'street' || location === 'shop') && (
          <RobloxTown mood={mood} showLawBillboard={false} hideSigns={true} />
        )}
        {location === 'shop' && (
          <WalkInShop position={[0, 0.2, -11.5]} receiptAlert={beat.scene === 'climax' || beat.scene === 'twist'} />
        )}
        {location === 'vault' && <MayorsVault alertLights={beat.scene === 'climax' || beat.scene === 'twist'} />}
        {location === 'bunker' && <SecretSleepBunker alertLights={beat.scene === 'climax' || beat.scene === 'twist'} />}
        {location === 'control_room' && <LastHouse monitorsOn={true} leverPulled={beat.scene === 'twist' || beat.scene === 'finale'} />}

        <StoryProp3D prop={prop} position={propPos} frame={frame} />

        <RobloxSeedCharacter
          outfit="Casual_GreyHoodie"
          hair="Brown_Floof"
          face={alexFace}
          skinColor="#F2CCA8"
          pose={alexPose}
          position={alexPos}
          rotation={[0, alexRotY, 0]}
        />
        <RobloxSeedCharacter
          outfit="Mayor_Tuxedo"
          hair="Blonde_Bob"
          face={mayorFace}
          skinColor="#E6B891"
          pose={mayorPose}
          position={mayorPos}
          rotation={[0, mayorRotY, 0]}
        />
        <RobloxSeedCharacter
          outfit="Casual_Bacon_Jacket"
          hair="Bacon_Brown"
          face={beat.scene === 'climax' ? 'ohMy' : 'bigSmile'}
          skinColor="#D9A173"
          pose={beat.speaker === 'leo' ? 'talk' : action === 'walk_in' ? 'walk' : 'idle'}
          position={leoPos}
          rotation={[0, 0.35, 0]}
        />
        <RobloxSeedCharacter
          outfit="School_Cardigan"
          hair="Cute_Girl"
          face="bigSmile"
          skinColor="#F2CCA8"
          pose={beat.speaker === 'chloe' ? 'talk' : action === 'celebrate' ? 'wave' : 'idle'}
          position={chloePos}
          rotation={[0, -0.35, 0]}
        />
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
