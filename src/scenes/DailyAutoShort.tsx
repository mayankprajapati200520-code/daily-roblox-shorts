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
import {RobloxTown} from '../scene/RobloxTown';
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

export const DAILY_AUTO_DURATION = cuesData.durationInFrames;
const CAPTIONS = cuesData.captions as CaptionCue[];
const BEATS = (cuesData.beatTimings || []) as BeatTiming[];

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

/**
 * Data-driven 3D Roblox Short used by the daily GitHub Actions automation.
 * Reads `src/data/daily-cues.json` + `public/audio/daily-short.wav` and automatically
 * frames the active speaker full-body (zero cropped heads) with 3-4s hard cuts.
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
  const beatLen = Math.max(1, beat.endFrame - beat.startFrame);
  const t = (frame - beat.startFrame) / beatLen;

  const mood =
    beat.scene === 'climax'
      ? 'alert'
      : beat.scene === 'twist'
        ? 'night'
        : beat.scene === 'finale'
          ? 'golden'
          : 'day';

  // Full-body character positions (min 2.8 units spacing)
  const alexPos: [number, number, number] = [-1.5, 0.2, -5.8];
  const mayorPos: [number, number, number] = [1.5, 0.2, -5.8];
  const leoPos: [number, number, number] = [-4.4, 0.2, -6.0];
  const chloePos: [number, number, number] = [4.4, 0.2, -6.0];

  // Active-speaker full-body camera framing (distance >= 7.2, generous headroom)
  let cam: ShotCamera = {pos: [lerp(-2.4, 2.0, t), 4.2, lerp(6.0, 3.8, t)], lookAt: [0, 2.7, -5.8], fov: 62};
  if (beat.speaker === 'alex') {
    cam = {
      pos: [lerp(-0.2, -0.7, t), 3.1, lerp(1.6, 1.0, t)],
      lookAt: [-1.5, 2.4, -5.8],
      fov: 60,
    };
  } else if (beat.speaker === 'mayor') {
    cam = {
      pos: [lerp(0.2, 0.7, t), 3.1, lerp(1.6, 1.0, t)],
      lookAt: [1.5, 2.4, -5.8],
      fov: 60,
    };
  } else if (beat.speaker === 'leo') {
    cam = {
      pos: [lerp(-3.2, -3.7, t), 3.1, lerp(1.6, 1.0, t)],
      lookAt: [-4.4, 2.4, -6.0],
      fov: 60,
    };
  } else if (beat.speaker === 'chloe') {
    cam = {
      pos: [lerp(3.2, 3.7, t), 3.1, lerp(1.6, 1.0, t)],
      lookAt: [4.4, 2.4, -6.0],
      fov: 60,
    };
  } else {
    const dir = beatIdx % 2 === 0 ? 1 : -1;
    cam = {
      pos: [lerp(-2.5 * dir, 1.8 * dir, t), lerp(4.2, 3.6, t), lerp(5.8, 3.4, t)],
      lookAt: [0, 2.6, -5.8],
      fov: 62,
    };
  }

  const alexPose: PoseName =
    beat.speaker === 'alex' ? 'talk' : beat.scene === 'climax' ? 'shocked' : beat.scene === 'finale' ? 'wave' : 'idle';
  const alexFace: FaceId =
    beat.scene === 'climax' ? 'scared' : beat.scene === 'twist' ? 'woah' : 'bigSmile';

  const mayorPose: PoseName =
    beat.speaker === 'mayor' ? 'talk' : beat.scene === 'twist' ? 'point' : 'idle';
  const mayorFace: FaceId = beat.scene === 'twist' ? 'angry' : 'smug';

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
        <RobloxTown mood={mood} showLawBillboard={false} hideSigns={true} />

        <RobloxSeedCharacter
          outfit="Casual_GreyHoodie"
          hair="Brown_Floof"
          face={alexFace}
          skinColor="#F2CCA8"
          pose={alexPose}
          position={alexPos}
          rotation={[0, 0.25, 0]}
        />
        <RobloxSeedCharacter
          outfit="Mayor_Tuxedo"
          hair="Blonde_Bob"
          face={mayorFace}
          skinColor="#E6B891"
          pose={mayorPose}
          position={mayorPos}
          rotation={[0, -0.25, 0]}
        />
        <RobloxSeedCharacter
          outfit="Casual_Bacon_Jacket"
          hair="Bacon_Brown"
          face={beat.scene === 'climax' ? 'ohMy' : 'bigSmile'}
          skinColor="#D9A173"
          pose={beat.speaker === 'leo' ? 'talk' : 'walk'}
          position={leoPos}
          rotation={[0, 0.35, 0]}
        />
        <RobloxSeedCharacter
          outfit="School_Cardigan"
          hair="Cute_Girl"
          face="bigSmile"
          skinColor="#F2CCA8"
          pose={beat.speaker === 'chloe' ? 'talk' : 'wave'}
          position={chloePos}
          rotation={[0, -0.35, 0]}
        />
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
