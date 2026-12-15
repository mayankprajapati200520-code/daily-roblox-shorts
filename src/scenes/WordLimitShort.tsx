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
import cuesData from '../data/word-limit-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const WORD_LIMIT_DURATION = cuesData.durationInFrames;
const CAPTIONS = cuesData.captions as CaptionCue[];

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

/** Fast-rendering 3D Bakery Counter with golden bread loaves */
const BakeryCounterProp: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 1.0, 0]}>
      <boxGeometry args={[5.4, 2.0, 1.4]} />
      <NoiseMaterial kind="wood" color="#78350f" repeat={[3, 2]} bumpScale={0.08} roughness={0.75} />
    </mesh>
    <mesh position={[0, 2.06, 0]}>
      <boxGeometry args={[5.6, 0.14, 1.6]} />
      <NoiseMaterial kind="wood" color="#d97706" repeat={[3, 1]} roughness={0.6} />
    </mesh>
    {[-1.5, 0, 1.5].map((bx, i) => (
      <mesh key={i} position={[bx, 2.35, 0.1]}>
        <boxGeometry args={[0.85, 0.42, 0.55]} />
        <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.35} roughness={0.65} />
      </mesh>
    ))}
  </group>
);

/**
 * 61.11-second (1834 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "In This Town, You Only Get 50 Words A Day"
 */
export const WordLimitShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const statuesThawed = frame >= 1580;
  const mayorFrozen = frame >= 1442;

  let cam: ShotCamera = {pos: [0, 4.2, 6.5], lookAt: [0, 2.8, -6.5], fov: 54};

  if (frame < 125) {
    // 1. hook_1 (0..125): Town square push-in on frozen stone statues!
    const t = frame / 125;
    cam = {
      pos: [lerp(-1.8, 0.5, t), lerp(5.0, 3.8, t), lerp(5.5, 1.8, t)],
      lookAt: [0, 2.6, -6.5],
      fov: 56,
    };
  } else if (frame < 244) {
    // 2. hook_2 (125..244): Close pan past a frozen grey stone citizen statue
    const t = (frame - 125) / 119;
    cam = {
      pos: [lerp(-1.6, -0.4, t), 3.4, lerp(-1.2, -2.6, t)],
      lookAt: [-2.8, 2.8, -6.2],
      fov: 48,
    };
  } else if (frame < 334) {
    // 3. hook_3 (244..334): Wide shot of town square packed with frozen statues
    const t = (frame - 244) / 90;
    cam = {
      pos: [lerp(1.5, -1.5, t), 4.4, lerp(2.5, 1.0, t)],
      lookAt: [0, 2.6, -6.5],
      fov: 60,
    };
  } else if (frame < 445) {
    // 4. world_1 (334..445): Silent citizens walking past without speaking
    const t = (frame - 334) / 111;
    cam = {
      pos: [lerp(-1.5, 1.5, t), 3.8, lerp(2.0, 0.6, t)],
      lookAt: [0, 2.5, -5.8],
      fov: 54,
    };
  } else if (frame < 555) {
    // 5. world_2 (445..555): Customer silently pointing at bread on bakery counter
    const t = (frame - 445) / 110;
    cam = {
      pos: [lerp(2.0, 1.2, t), 3.6, lerp(-1.0, -2.2, t)],
      lookAt: [0, 2.4, -7.2],
      fov: 52,
    };
  } else if (frame < 601) {
    // 6. world_3 (555..601): ACTIVE SPEAKER — Shopkeeper MCU behind counter
    const t = (frame - 555) / 46;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.7, lerp(-2.4, -3.2, t)],
      lookAt: [0, 3.3, -9.2],
      fov: 45,
    };
  } else if (frame < 707) {
    // 7. stakes_1 (601..707): Alex walking home late at night (1 word left!)
    const t = (frame - 601) / 106;
    cam = {
      pos: [lerp(1.4, 0.6, t), 3.8, lerp(0.8, -0.4, t)],
      lookAt: [-1.2, 2.7, -5.8],
      fov: 52,
    };
  } else if (frame < 794) {
    // 8. stakes_2 (707..794): Mayor stepping out from behind a statue with wicked grin
    const t = (frame - 707) / 87;
    cam = {
      pos: [lerp(-0.2, 0.8, t), 3.7, lerp(0.5, -0.8, t)],
      lookAt: [1.6, 2.9, -5.8],
      fov: 50,
    };
  } else if (frame < 880) {
    // 9. stakes_3 (794..880): ACTIVE SPEAKER — Mayor MCU
    const t = (frame - 794) / 86;
    cam = {
      pos: [lerp(1.2, 2.0, t), 3.6, lerp(-0.6, -1.6, t)],
      lookAt: [1.6, 3.2, -5.8],
      fov: 45,
    };
  } else if (frame < 988) {
    // 10. stakes_4 (880..988): Alex silent, clamping hands / shocked (tight MCU)
    const t = (frame - 880) / 108;
    cam = {
      pos: [lerp(-1.2, -2.0, t), 3.8, lerp(0.4, -0.6, t)],
      lookAt: [-1.6, 3.4, -5.8],
      fov: 48,
    };
  } else if (frame < 1052) {
    // 11. climax_1 (988..1052): ACTIVE SPEAKER — Mayor MCU yelling
    const t = (frame - 988) / 64;
    cam = {
      pos: [lerp(1.4, 2.0, t), 3.6, lerp(-0.8, -1.8, t)],
      lookAt: [1.6, 3.2, -5.8],
      fov: 44,
    };
  } else if (frame < 1156) {
    // 12. climax_2 (1052..1156): 2-shot confrontation (Alex silent on left, Mayor yelling on right)
    const t = (frame - 1052) / 104;
    cam = {
      pos: [lerp(-0.5, 0.5, t), 3.9, lerp(2.2, 1.0, t)],
      lookAt: [0, 2.8, -5.8],
      fov: 56,
    };
  } else if (frame < 1226) {
    // 13. climax_3 (1156..1226): ACTIVE SPEAKER — Mayor MCU furious
    const t = (frame - 1156) / 70;
    cam = {
      pos: [lerp(1.8, 1.3, t), 3.6, lerp(-1.2, -2.0, t)],
      lookAt: [1.6, 3.2, -5.8],
      fov: 44,
    };
  } else if (frame < 1319) {
    // 14. twist_1 (1226..1319): Alex silently pointing straight behind the Mayor!
    const t = (frame - 1226) / 93;
    cam = {
      pos: [lerp(-1.2, -1.8, t), 3.7, lerp(-0.4, -1.4, t)],
      lookAt: [-1.4, 3.1, -5.8],
      fov: 48,
    };
  } else if (frame < 1423) {
    // 15. twist_2 (1319..1423): Giant golden bell swinging down behind the Mayor!
    const t = (frame - 1319) / 104;
    cam = {
      pos: [lerp(0.5, 1.4, t), 4.2, lerp(0.8, -0.4, t)],
      lookAt: [1.6, 4.4, -7.8],
      fov: 54,
    };
  } else if (frame < 1442) {
    // 16. twist_3 (1423..1442): ACTIVE SPEAKER — Mayor MCU ("WAIT—WHAT?!")
    cam = {pos: [1.6, 3.6, -1.6], lookAt: [1.6, 3.2, -5.8], fov: 44};
  } else if (frame < 1557) {
    // 17. twist_4 (1442..1557): Mayor frozen solid into grey stone mid-scream!
    const t = (frame - 1442) / 115;
    cam = {
      pos: [lerp(1.0, 2.2, t), 3.8, lerp(0.8, 1.8, t)],
      lookAt: [1.6, 3.3, -5.8],
      fov: 52,
    };
  } else if (frame < 1679) {
    // 18. twist_5 (1557..1679): Wide shot — statues in town square crack back to life!
    const t = (frame - 1557) / 122;
    cam = {
      pos: [lerp(-1.2, 1.2, t), 4.4, lerp(2.2, 3.6, t)],
      lookAt: [0, 2.7, -6.5],
      fov: 60,
    };
  } else if (frame < 1692) {
    // 19. finale_1 (1679..1692): ACTIVE SPEAKER — Alex MCU ("BYE!")
    cam = {pos: [-1.6, 3.6, -1.6], lookAt: [-1.6, 3.2, -5.8], fov: 44};
  } else {
    // 20. finale_2 (1692..1834): Pull-back on stone Mayor left alone in the square
    const t = (frame - 1692) / Math.max(1, WORD_LIMIT_DURATION - 1692);
    cam = {
      pos: [lerp(0.8, -0.8, t), lerp(3.8, 5.0, t), lerp(0.4, 4.2, t)],
      lookAt: [1.6, 2.8, -5.8],
      fov: 56,
    };
  }

  let alexPos: [number, number, number] = [-1.6, 0.2, -5.8];
  let alexRot: [number, number, number] = [0, 0.35, 0];
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'confused';

  if (frame >= 601 && frame < 707) {
    alexPos = [lerp(-3.5, -1.6, (frame - 601) / 106), 0.2, -5.8];
    alexRot = [0, Math.PI / 2 - 0.3, 0];
    alexPose = 'walk';
    alexFace = 'neutral';
  } else if (frame >= 880 && frame < 1226) {
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1226 && frame < 1423) {
    alexPose = 'point';
    alexFace = 'smug';
  } else if (frame >= 1679 && frame < 1692) {
    alexPose = 'wave';
    alexFace = 'bigSmile';
  } else if (frame >= 1692) {
    alexPos = [lerp(-1.6, -6.0, Math.min(1, (frame - 1692) / 90)), 0.2, -5.8];
    alexRot = [0, -Math.PI / 2, 0];
    alexPose = 'walk';
    alexFace = 'bigSmile';
  }

  const bellY = frame >= 1319 && frame < 1557 ? lerp(8.5, 4.2, Math.min(1, (frame - 1319) / 70)) : 8.5;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/word-limit.wav')} />
      <Audio src={staticFile('song/TEMPOREX - Numbers-(147k).mp3')} volume={0.14} loop />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        camera={{fov: 54, near: 0.1, far: 280, position: [0, 4.2, 6.5]}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        <RobloxTown mood={frame >= 601 ? 'night' : 'day'} showLawBillboard={false} hideSigns={true} />

        {/* Town Square Statues (hook_1..3 & twist_5..finale_2) */}
        {(frame < 334 || frame >= 1557) && (
          <>
            {[
              {x: -2.8, z: -6.2, outfit: 'Casual_Bacon_Jacket' as const, hair: 'Bacon_Brown' as const, skin: '#F2CCA8'},
              {x: 0.0, z: -7.2, outfit: 'School_Cardigan' as const, hair: 'Cute_Girl' as const, skin: '#D9A173'},
              {x: 2.8, z: -6.2, outfit: 'Office_RedTie' as const, hair: 'Blonde' as const, skin: '#F5DEC9'},
            ].map((s, idx) => (
              <group key={idx} position={[s.x, 0.2, s.z]}>
                {/* Stone pedestal */}
                <mesh position={[0, 0.25, 0]}>
                  <boxGeometry args={[1.6, 0.5, 1.6]} />
                  <NoiseMaterial kind="stucco" color="#64748b" roughness={0.9} />
                </mesh>
                <RobloxSeedCharacter
                  outfit={s.outfit}
                  hair={s.hair}
                  face={statuesThawed ? 'bigSmile' : 'shocked'}
                  skinColor={statuesThawed ? s.skin : '#94a3b8'}
                  pose={statuesThawed ? 'wave' : 'shocked'}
                  position={[0, 0.5, 0]}
                  rotation={[0, idx === 0 ? 0.3 : idx === 2 ? -0.3 : 0, 0]}
                />
              </group>
            ))}
          </>
        )}

        {/* world_1: Silent citizens walking past */}
        {frame >= 334 && frame < 445 && (
          <>
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face="closedSmile"
              skinColor="#D9A173"
              pose="walk"
              position={[lerp(-4.0, 3.5, (frame - 334) / 111), 0.2, -5.8]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <RobloxSeedCharacter
              outfit="Casual_Bacon_Jacket"
              hair="Bacon_Brown"
              face="neutral"
              skinColor="#F2CCA8"
              pose="walk"
              position={[lerp(4.0, -3.5, (frame - 334) / 111), 0.2, -7.2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
          </>
        )}

        {/* world_2..3: Bakery counter + silent customer + Shopkeeper */}
        {frame >= 445 && frame < 601 && (
          <>
            <BakeryCounterProp position={[0, 0.2, -8.2]} />
            <RobloxSeedCharacter
              outfit="Street_Hoodie_Green"
              hair="Blonde"
              face="closedSmile"
              skinColor="#F5DEC9"
              pose="point"
              position={[-1.4, 0.2, -6.2]}
              rotation={[0, Math.PI - 0.3, 0]}
            />
            <RobloxSeedCharacter
              outfit="Office_RedTie"
              hair="Brown_Floof"
              face="neutral"
              skinColor="#E6B891"
              pose={frame >= 555 ? 'talk' : 'idle'}
              position={[0, 0.2, -9.2]}
              rotation={[0, 0, 0]}
            />
          </>
        )}

        {/* stakes_1..finale_2: Alex & Mayor confrontation */}
        {frame >= 601 && (
          <RobloxSeedCharacter
            outfit="Casual_GreyHoodie"
            hair="Brown_Floof"
            face={alexFace}
            skinColor="#F2CCA8"
            pose={alexPose}
            position={alexPos}
            rotation={alexRot}
          />
        )}

        {frame >= 707 && (
          <group position={[1.6, 0.2, -5.8]}>
            {mayorFrozen && (
              <mesh position={[0, 0.2, 0]}>
                <boxGeometry args={[1.6, 0.4, 1.6]} />
                <NoiseMaterial kind="stucco" color="#64748b" roughness={0.9} />
              </mesh>
            )}
            <RobloxSeedCharacter
              outfit="Mayor_Tuxedo"
              hair="Blonde_Bob"
              face={mayorFrozen ? 'ohMy' : frame >= 988 ? 'angry' : 'smug'}
              skinColor={mayorFrozen ? '#94a3b8' : '#E6B891'}
              pose={mayorFrozen ? 'shocked' : frame >= 988 && frame < 1226 ? 'point' : 'talk'}
              position={[0, mayorFrozen ? 0.4 : 0, 0]}
              rotation={[0, -0.35, 0]}
            />
          </group>
        )}

        {/* twist_2: Giant Golden Bell swinging down behind Mayor */}
        {frame >= 1319 && frame < 1557 && (
          <group position={[1.6, bellY, -8.2]} rotation={[0, 0, Math.sin(frame * 0.25) * 0.25]}>
            <mesh>
              <coneGeometry args={[1.1, 1.6, 16]} />
              <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
