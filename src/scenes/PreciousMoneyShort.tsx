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
import cuesData from '../data/precious-money-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {PreciousMoneyVault} from '../locations/PreciousMoneyVault';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const PRECIOUS_MONEY_DURATION = cuesData.durationInFrames;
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

/**
 * Fast-rendering 3D Golden Market & Bank Storefront:
 * Gold-trimmed marble facade, glowing price gate, glass display with $500 red apple,
 * and steel bank vault door with glowing cyan coin scanner (zero extra pointLights for fast render!).
 */
const GoldenMarketExteriorProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  const frame = useCurrentFrame();
  const pulse = 1.3 + Math.sin(frame * 0.22) * 0.4;

  return (
    <group position={position}>
      {/* Main marble & gold bank building */}
      <mesh position={[0, 3.4, 0]}>
        <boxGeometry args={[8.6, 6.8, 4.6]} />
        <NoiseMaterial kind="stucco" color="#1e293b" repeat={[5, 4]} bumpScale={0.09} roughness={0.75} />
      </mesh>
      {/* Gold roof cornice */}
      <mesh position={[0, 6.9, 0.2]}>
        <boxGeometry args={[9.0, 0.45, 5.0]} />
        <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.6} metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Glowing gold neon trim */}
      <mesh position={[0, 6.45, 2.42]}>
        <boxGeometry args={[8.4, 0.22, 0.16]} />
        <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={pulse} />
      </mesh>

      {/* Center Steel Bank Door + Glowing Cyan Coin Scanner */}
      <group position={[0, 0, 2.34]}>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[2.2, 4.2, 0.2]} />
          <NoiseMaterial kind="metal" color="#475569" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[1.45, 2.0, 0.12]}>
          <boxGeometry args={[0.45, 0.65, 0.14]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={pulse * 1.1} />
        </mesh>
      </group>

      {/* Left Glass Display Window: $500 Red Apple on gold pedestal */}
      <group position={[-2.7, 2.2, 2.34]}>
        <mesh>
          <boxGeometry args={[2.3, 2.5, 0.18]} />
          <NoiseMaterial kind="metal" color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.45, 0.24]}>
          <cylinderGeometry args={[0.45, 0.55, 0.45, 14]} />
          <meshStandardMaterial color="#facc15" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.05, 0.24]}>
          <sphereGeometry args={[0.35, 14, 14]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Right Glass Display Window: Gold Bars */}
      <group position={[2.7, 2.2, 2.34]}>
        <mesh>
          <boxGeometry args={[2.3, 2.5, 0.18]} />
          <NoiseMaterial kind="metal" color="#0f172a" roughness={0.5} />
        </mesh>
        {[-0.4, 0.4].map((bx, i) => (
          <mesh key={i} position={[bx, -0.2, 0.24]}>
            <boxGeometry args={[0.65, 0.4, 0.4]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.75} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Glowing Gold Price Gate out front */}
      <group position={[0, 0, 4.2]}>
        <mesh position={[-2.2, 1.8, 0]}>
          <boxGeometry args={[0.25, 3.6, 0.25]} />
          <meshStandardMaterial color="#facc15" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[2.2, 1.8, 0]}>
          <boxGeometry args={[0.25, 3.6, 0.25]} />
          <meshStandardMaterial color="#facc15" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 3.5, 0]}>
          <boxGeometry args={[4.65, 0.25, 0.25]} />
          <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={pulse} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * 72.21-second (2167 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "In This World, Money Is Most Precious"
 */
export const PreciousMoneyShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const isExterior = frame < 1001;
  const isInterior = frame >= 1001;

  let cam: ShotCamera = {pos: [0, 4.2, 7.0], lookAt: [0, 3.2, -8.5], fov: 54};

  if (frame < 111) {
    // 1. hook_1 (0..111): Push-in on Golden Market & Bank storefront
    const t = frame / 111;
    cam = {
      pos: [lerp(-2.0, 0.5, t), lerp(5.2, 4.0, t), lerp(6.5, 2.8, t)],
      lookAt: [0, 3.2, -9.8],
      fov: 58,
    };
  } else if (frame < 235) {
    // 2. hook_2 (111..235): Pan across Golden Market display windows (Apple & Gold Bars)
    const t = (frame - 111) / 124;
    cam = {
      pos: [lerp(-2.6, 2.4, t), 3.1, lerp(-1.5, -2.2, t)],
      lookAt: [0, 2.4, -8.5],
      fov: 54,
    };
  } else if (frame < 347) {
    // 3. hook_3 (235..347): Wide shot of glowing Gold Price Gate & locked bank door
    const t = (frame - 235) / 112;
    cam = {
      pos: [lerp(1.8, -1.6, t), 3.6, lerp(1.5, 0.0, t)],
      lookAt: [0, 2.6, -7.8],
      fov: 54,
    };
  } else if (frame < 474) {
    // 4. world_1 (347..474): Rich Elite walking past Price Gate while citizens stand outside
    const t = (frame - 347) / 127;
    cam = {
      pos: [lerp(-1.5, 1.5, t), 3.9, lerp(2.2, 0.8, t)],
      lookAt: [0, 2.6, -5.8],
      fov: 56,
    };
  } else if (frame < 583) {
    // 5. world_2 (474..583): Close-up on $500 Red Apple behind glass window
    const t = (frame - 474) / 109;
    cam = {
      pos: [lerp(-2.2, -2.7, t), 2.8, lerp(-3.2, -4.6, t)],
      lookAt: [-2.7, 2.2, -8.5],
      fov: 46,
    };
  } else if (frame < 679) {
    // 6. world_3 (583..679): ACTIVE SPEAKER — Rich Elite MCU yelling at Alex
    const t = (frame - 583) / 96;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.6, lerp(0.8, -0.2, t)],
      lookAt: [0.2, 3.2, -5.8],
      fov: 45,
    };
  } else if (frame < 815) {
    // 7. stakes_1 (679..815): 3/4 view of broke Alex checking empty pockets outside
    const t = (frame - 679) / 136;
    cam = {
      pos: [lerp(2.0, 1.4, t), 3.8, lerp(0.5, -0.8, t)],
      lookAt: [-0.6, 2.6, -6.2],
      fov: 56,
    };
  } else if (frame < 902) {
    // 8. stakes_2 (815..902): ACTIVE SPEAKER — Alex MCU spotting the glowing gold coin
    const t = (frame - 815) / 87;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.5, lerp(-0.8, -1.6, t)],
      lookAt: [-0.4, 3.0, -6.0],
      fov: 46,
    };
  } else if (frame < 1001) {
    // 9. stakes_3 (902..1001): Alex tapping the gold coin on the cyan bank scanner
    const t = (frame - 902) / 99;
    cam = {
      pos: [lerp(1.8, 1.2, t), 3.6, lerp(-1.2, -2.4, t)],
      lookAt: [0.2, 2.6, -8.2],
      fov: 54,
    };
  } else if (frame < 1114) {
    // 10. stakes_4 (1001..1114): WIDE INTERIOR REVEAL — Golden Memory Vault!
    const t = (frame - 1001) / 113;
    cam = {
      pos: [lerp(-0.8, 0.8, t), 4.5, lerp(7.2, 5.4, t)],
      lookAt: [0, 2.8, -2.8],
      fov: 66,
    };
  } else if (frame < 1232) {
    // 11. climax_1 (1114..1232): Push-in on towering gold bars & crystal orb extractor
    const t = (frame - 1114) / 118;
    cam = {
      pos: [lerp(0.6, -0.4, t), 4.0, lerp(2.2, 0.2, t)],
      lookAt: [0, 3.6, -5.8],
      fov: 56,
    };
  } else if (frame < 1326) {
    // 12. climax_2 (1232..1326): ACTIVE SPEAKER — Alex MCU shocked at the orbs
    const t = (frame - 1232) / 94;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.6, lerp(2.8, 1.8, t)],
      lookAt: [0, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1439) {
    // 13. climax_3 (1326..1439): Reveal of Mayor in dark tuxedo beside crystal extractor
    const t = (frame - 1326) / 113;
    cam = {
      pos: [lerp(-0.8, 0.8, t), 4.0, lerp(0.8, -1.2, t)],
      lookAt: [0.4, 3.2, -6.2],
      fov: 50,
    };
  } else if (frame < 1533) {
    // 14. twist_1 (1439..1533): ACTIVE SPEAKER — Mayor MCU behind console
    const t = (frame - 1439) / 94;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.9, lerp(-0.8, -1.6, t)],
      lookAt: [0, 3.5, -6.6],
      fov: 46,
    };
  } else if (frame < 1598) {
    // 15. twist_2 (1533..1598): ACTIVE SPEAKER — Alex MCU panicked
    const t = (frame - 1533) / 65;
    cam = {
      pos: [lerp(0.3, -0.3, t), 3.6, lerp(2.6, 1.8, t)],
      lookAt: [0, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1693) {
    // 16. twist_3 (1598..1693): ACTIVE SPEAKER — Mayor MCU pointing
    const t = (frame - 1598) / 95;
    cam = {
      pos: [lerp(0.5, -0.5, t), 3.9, lerp(-0.8, -1.6, t)],
      lookAt: [0, 3.5, -6.6],
      fov: 46,
    };
  } else if (frame < 1810) {
    // 17. twist_4 (1693..1810): Mayor slams red button -> gold coin turns into blue orb!
    const t = (frame - 1693) / 117;
    cam = {
      pos: [lerp(1.4, 1.8, t), 4.1, lerp(3.6, 2.6, t)],
      lookAt: [0.4, 2.9, -4.4],
      fov: 58,
    };
  } else if (frame < 1909) {
    // 18. twist_5 (1810..1909): Push-in on red alarm vault screen behind extractor
    const t = (frame - 1810) / 99;
    cam = {
      pos: [lerp(-0.5, 0.5, t), 4.4, lerp(0.5, -1.4, t)],
      lookAt: [0, 4.6, -7.8],
      fov: 52,
    };
  } else if (frame < 2028) {
    // 19. finale_1 (1909..2028): Inside red-lit vault watching heavy steel door slide shut!
    const t = (frame - 1909) / 119;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.4, lerp(-3.6, -4.6, t)],
      lookAt: [0, 2.8, 0.5],
      fov: 58,
    };
  } else {
    // 20. finale_2 (2028..2167): Trapped Alex holding fading blue orb in red-lit vault
    const t = (frame - 2028) / Math.max(1, PRECIOUS_MONEY_DURATION - 2028);
    cam = {
      pos: [lerp(-0.6, 0.6, t), lerp(3.6, 4.2, t), lerp(1.6, 0.2, t)],
      lookAt: [0, 3.0, -2.4],
      fov: 50,
    };
  }

  let alexPos: [number, number, number] = [0, 0.05, -2.2];
  let alexRot: [number, number, number] = [0, 0, 0];
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'confused';

  if (frame >= 679 && frame < 815) {
    alexPos = [-0.8, 0.2, -6.0];
    alexRot = [0, 0.3, 0];
    alexPose = 'idle';
    alexFace = 'tired';
  } else if (frame >= 815 && frame < 902) {
    alexPos = [-0.4, 0.2, -6.0];
    alexRot = [0, 0.1, 0];
    alexPose = 'point';
    alexFace = 'woah';
  } else if (frame >= 902 && frame < 1001) {
    alexPos = [-0.4, 0.2, lerp(-6.0, -7.8, (frame - 902) / 99)];
    alexRot = [0, Math.PI - 0.5, 0];
    alexPose = 'walk';
    alexFace = 'woah';
  } else if (frame >= 1232 && frame < 1326) {
    alexPos = [0, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'ohMy';
  } else if (frame >= 1533 && frame < 1598) {
    alexPos = [0, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1693 && frame < 1810) {
    alexPos = [-1.2, 0.05, -2.6];
    alexRot = [0, Math.PI - 0.4, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 2028) {
    alexPos = [0, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  }

  const eliteX = lerp(-4.5, 4.5, ((frame - 347) % 127) / 127);
  const alarmMode = frame >= 1720;
  const doorCloseProgress =
    frame >= 1909 ? Math.min(1, (frame - 1909) / 110) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/precious-money.wav')} />
      <Audio src={staticFile('song/TEMPOREX - Numbers-(147k).mp3')} volume={0.14} loop />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        camera={{fov: 54, near: 0.1, far: 280, position: [0, 4.2, 7.0]}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {isExterior && (
          <>
            <RobloxTown mood="night" showLawBillboard={false} hideSigns={true} />
            <GoldenMarketExteriorProp position={[0, 0.2, -10.8]} />

            {/* world_1: Rich Elite walking past Price Gate while broke citizens stand outside */}
            {frame >= 347 && frame < 474 && (
              <>
                <RobloxSeedCharacter
                  outfit="Mayor_Tuxedo"
                  hair="Blonde"
                  face="smug"
                  skinColor="#F5DEC9"
                  pose="walk"
                  position={[eliteX, 0.2, -5.8]}
                  rotation={[0, Math.PI / 2, 0]}
                />
                <RobloxSeedCharacter
                  outfit="Casual_Bacon_Jacket"
                  hair="Bacon_Brown"
                  face="crying"
                  skinColor="#D9A173"
                  pose="idle"
                  position={[-3.4, 0.2, -6.4]}
                  rotation={[0, 0.3, 0]}
                />
                <RobloxSeedCharacter
                  outfit="School_Cardigan"
                  hair="Cute_Girl"
                  face="crying"
                  skinColor="#F2CCA8"
                  pose="idle"
                  position={[3.4, 0.2, -6.4]}
                  rotation={[0, -0.3, 0]}
                />
              </>
            )}

            {/* world_3: Rich Elite MCU yelling at Alex */}
            {frame >= 583 && frame < 679 && (
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Blonde"
                face="angry"
                skinColor="#F5DEC9"
                pose="point"
                position={[0.2, 0.2, -5.8]}
                rotation={[0, 0.1, 0]}
              />
            )}

            {/* stakes_1..3: Alex finding glowing gold coin & tapping bank scanner */}
            {frame >= 679 && frame < 1001 && (
              <>
                <RobloxSeedCharacter
                  outfit="Casual_GreyHoodie"
                  hair="Brown_Floof"
                  face={alexFace}
                  skinColor="#F2CCA8"
                  pose={alexPose}
                  position={alexPos}
                  rotation={alexRot}
                />
                {frame < 935 && (
                  <mesh position={[0.4, 0.35, -7.2]} rotation={[Math.PI / 2, 0, frame * 0.08]}>
                    <cylinderGeometry args={[0.28, 0.28, 0.1, 14]} />
                    <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={1.6} />
                  </mesh>
                )}
              </>
            )}
          </>
        )}

        {isInterior && (
          <>
            <PreciousMoneyVault
              alarmMode={alarmMode}
              doorCloseProgress={doorCloseProgress}
            />

            {/* Mayor behind console (from climax_3 onward) */}
            {frame >= 1326 && frame < 1909 && (
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Blonde_Bob"
                face="smug"
                skinColor="#E6B891"
                pose={frame >= 1598 ? 'point' : 'talk'}
                position={[frame >= 1693 ? 1.5 : 0, 0.05, -6.6]}
                rotation={[0, 0, 0]}
              />
            )}

            {/* Alex inside vault */}
            {((frame >= 1232 && frame < 1326) ||
              (frame >= 1533 && frame < 1598) ||
              (frame >= 1693 && frame < 1810) ||
              frame >= 2028) && (
              <group>
                <RobloxSeedCharacter
                  outfit="Casual_GreyHoodie"
                  hair="Brown_Floof"
                  face={alexFace}
                  skinColor="#F2CCA8"
                  pose={alexPose}
                  position={alexPos}
                  rotation={alexRot}
                />
                {/* Gold coin turning into glowing blue memory orb in Alex's hand! */}
                {(frame >= 1693 && frame < 1810) || frame >= 2028 ? (
                  <mesh position={[alexPos[0] + 0.55, 2.1, alexPos[2] + 0.55]}>
                    <sphereGeometry args={[0.26, 12, 12]} />
                    <meshStandardMaterial
                      color={frame >= 1720 ? '#38bdf8' : '#fde047'}
                      emissive={frame >= 1720 ? '#0ea5e9' : '#f59e0b'}
                      emissiveIntensity={1.6}
                    />
                  </mesh>
                ) : null}
              </group>
            )}
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
