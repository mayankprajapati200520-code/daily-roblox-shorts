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
import cuesData from '../data/last-house-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {LastHouse} from '../locations/LastHouse';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const LAST_HOUSE_DURATION = cuesData.durationInFrames;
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
 * Detailed 3D Boarded-Up Last House Exterior:
 * Weathered timber/brick walls, wooden porch & steps, boarded-up windows with nailed planks,
 * yellow caution tape across front posts, rusted mailbox, and glowing golden attic lamp!
 */
const LastHouseExteriorProp: React.FC<{
  position: [number, number, number];
  atticLampOn?: boolean;
  porchLightFlicker?: boolean;
}> = ({position, atticLampOn = true, porchLightFlicker = true}) => {
  const frame = useCurrentFrame();
  const flicker = porchLightFlicker ? (Math.sin(frame * 0.7) > 0.2 ? 1.4 : 0.3) : 1.0;

  return (
    <group position={position}>
      {/* Main weathered house body */}
      <mesh position={[0, 3.3, 0]} castShadow>
        <boxGeometry args={[8.4, 6.2, 5.2]} />
        <NoiseMaterial kind="wood" color="#4a3728" repeat={[5, 4]} bumpScale={0.12} roughness={0.85} />
      </mesh>
      {/* Pitched attic gable + roof */}
      <mesh position={[0, 7.6, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[6.4, 3.2, 4]} />
        <NoiseMaterial kind="wood" color="#1e1b24" repeat={[4, 4]} bumpScale={0.1} roughness={0.8} />
      </mesh>
      {/* Glowing Golden Attic Window */}
      <group position={[0, 6.9, 2.58]}>
        <mesh>
          <boxGeometry args={[1.4, 1.4, 0.2]} />
          <NoiseMaterial kind="wood" color="#291d14" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.12]}>
          <planeGeometry args={[1.0, 1.0]} />
          <meshStandardMaterial
            color={atticLampOn ? '#fde047' : '#0f172a'}
            emissive={atticLampOn ? '#f59e0b' : '#000000'}
            emissiveIntensity={atticLampOn ? 1.8 : 0}
          />
        </mesh>
      </group>

      {/* Wooden front porch + steps */}
      <mesh position={[0, 0.25, 3.2]}>
        <boxGeometry args={[7.8, 0.5, 2.0]} />
        <NoiseMaterial kind="wood" color="#5c4033" repeat={[4, 2]} bumpScale={0.1} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.1, 4.35]}>
        <boxGeometry args={[3.0, 0.22, 0.6]} />
        <NoiseMaterial kind="wood" color="#4a3228" repeat={[2, 1]} bumpScale={0.1} roughness={0.8} />
      </mesh>

      {/* Heavy Front Door + Brass Doorknob + Flickering Porch Lamp */}
      <group position={[0, 0.5, 2.62]}>
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[1.9, 3.6, 0.2]} />
          <NoiseMaterial kind="wood" color="#2b1d14" repeat={[2, 3]} bumpScale={0.1} roughness={0.75} />
        </mesh>
        <mesh position={[0.68, 1.7, 0.15]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <NoiseMaterial kind="metal" color="#eab308" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 3.85, 0.25]}>
          <sphereGeometry args={[0.2, 10, 10]} />
          <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={flicker} />
        </mesh>
      </group>

      {/* Boarded-up left & right windows (wooden planks nailed across!) */}
      {[-2.6, 2.6].map((wx, idx) => (
        <group key={idx} position={[wx, 2.4, 2.64]}>
          <mesh>
            <boxGeometry args={[1.8, 2.0, 0.14]} />
            <NoiseMaterial kind="brick" color="#1f2937" repeat={[2, 2]} bumpScale={0.08} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.35, 0.12]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[2.1, 0.28, 0.12]} />
            <NoiseMaterial kind="wood" color="#854d0e" repeat={[2, 1]} bumpScale={0.08} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.35, 0.12]} rotation={[0, 0, -0.12]}>
            <boxGeometry args={[2.1, 0.28, 0.12]} />
            <NoiseMaterial kind="wood" color="#713f12" repeat={[2, 1]} bumpScale={0.08} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Yellow Caution Tape stretched across porch posts */}
      <mesh position={[-3.2, 1.1, 4.1]}>
        <boxGeometry args={[0.2, 2.2, 0.2]} />
        <NoiseMaterial kind="wood" color="#3f2e21" roughness={0.85} />
      </mesh>
      <mesh position={[3.2, 1.1, 4.1]}>
        <boxGeometry args={[0.2, 2.2, 0.2]} />
        <NoiseMaterial kind="wood" color="#3f2e21" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.65, 4.1]} rotation={[0, 0, -0.04]}>
        <boxGeometry args={[6.6, 0.22, 0.06]} />
        <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} roughness={0.4} />
      </mesh>

      {/* Rusted Mailbox out front */}
      <group position={[-2.2, 0, 5.2]}>
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[0.18, 1.7, 0.18]} />
          <NoiseMaterial kind="wood" color="#451a03" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.75, 0]}>
          <boxGeometry args={[0.55, 0.45, 0.85]} />
          <NoiseMaterial kind="metal" color="#991b1b" metalness={0.5} roughness={0.65} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * 76.15-second (2285 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "THE LAST HOUSE IN TOWN"
 */
export const LastHouseShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const isVoidExterior = frame >= 1921;
  const isNormalExterior = frame < 941;
  const isExterior = isNormalExterior || isVoidExterior;
  const isInterior = frame >= 941 && frame < 1921;

  let cam: ShotCamera = {pos: [0, 4.2, 7.0], lookAt: [0, 3.2, -8.5], fov: 54};

  if (frame < 119) {
    // 1. hook_1 (0..119): Night town push-in on boarded-up Last House at the end of the road
    const t = frame / 119;
    cam = {
      pos: [lerp(-2.2, 0.4, t), lerp(5.4, 4.2, t), lerp(6.8, 2.8, t)],
      lookAt: [0, 3.4, -9.8],
      fov: 58,
    };
  } else if (frame < 244) {
    // 2. hook_2 (119..244): Pan across boarded-up windows & yellow caution tape
    const t = (frame - 119) / 125;
    cam = {
      pos: [lerp(2.4, -2.0, t), 3.2, lerp(-2.2, -3.2, t)],
      lookAt: [0, 2.5, -8.2],
      fov: 52,
    };
  } else if (frame < 359) {
    // 3. hook_3 (244..359): Low angle past rusted mailbox looking up at the dark house
    const t = (frame - 244) / 115;
    cam = {
      pos: [lerp(-2.6, -1.6, t), 2.3, lerp(-2.2, -3.5, t)],
      lookAt: [-0.4, 3.6, -9.5],
      fov: 56,
    };
  } else if (frame < 475) {
    // 4. world_1 (359..475): Mailman dropping letter and sprinting away across sidewalk
    const t = (frame - 359) / 116;
    cam = {
      pos: [lerp(-0.8, 1.2, t), 3.8, lerp(2.5, 1.2, t)],
      lookAt: [lerp(-0.6, 1.4, t), 2.4, -5.8],
      fov: 58,
    };
  } else if (frame < 609) {
    // 5. world_2 (475..609): Push-in on glowing golden attic window at midnight
    const t = (frame - 475) / 134;
    cam = {
      pos: [lerp(1.2, 0.0, t), lerp(5.6, 6.8, t), lerp(1.0, -2.5, t)],
      lookAt: [0, 6.9, -8.2],
      fov: 48,
    };
  } else if (frame < 717) {
    // 6. world_3 (609..717): ACTIVE SPEAKER — Neighbor MCU warning Alex
    const t = (frame - 609) / 108;
    cam = {
      pos: [lerp(-0.5, 0.5, t), 3.6, lerp(0.8, -0.2, t)],
      lookAt: [0.2, 3.2, -5.8],
      fov: 45,
    };
  } else if (frame < 840) {
    // 7. stakes_1 (717..840): 3/4 view of Alex stepping over caution tape up the steps
    const t = (frame - 717) / 123;
    cam = {
      pos: [lerp(2.4, 1.8, t), 4.0, lerp(0.8, -0.6, t)],
      lookAt: [-0.4, 2.8, -7.2],
      fov: 58,
    };
  } else if (frame < 941) {
    // 8. stakes_2 (840..941): ACTIVE SPEAKER — Alex MCU on porch looking at boarded windows
    const t = (frame - 840) / 101;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.9, lerp(-2.4, -3.2, t)],
      lookAt: [-0.4, 3.5, -7.0],
      fov: 46,
    };
  } else if (frame < 1066) {
    // 9. stakes_3 (941..1066): Alex stepping inside the glowing Simulation Control Room
    const t = (frame - 941) / 125;
    cam = {
      pos: [lerp(1.6, 1.0, t), 4.2, lerp(5.6, 4.4, t)],
      lookAt: [0.0, 2.7, -2.4],
      fov: 60,
    };
  } else if (frame < 1199) {
    // 10. stakes_4 (1066..1199): Wide showcase of glowing security monitor banks & console!
    const t = (frame - 1066) / 133;
    cam = {
      pos: [lerp(-0.8, 0.8, t), 4.5, lerp(7.2, 5.6, t)],
      lookAt: [0, 2.8, -2.8],
      fov: 66,
    };
  } else if (frame < 1330) {
    // 11. climax_1 (1199..1330): Push-in on left monitor bank + master screen
    const t = (frame - 1199) / 131;
    cam = {
      pos: [lerp(0.8, -0.4, t), 3.6, lerp(3.0, 1.0, t)],
      lookAt: [-1.8, 2.8, -2.6],
      fov: 52,
    };
  } else if (frame < 1421) {
    // 12. climax_2 (1330..1421): ACTIVE SPEAKER — Alex MCU shocked at the red lever
    const t = (frame - 1330) / 91;
    cam = {
      pos: [lerp(-0.5, 0.4, t), 3.6, lerp(2.8, 1.8, t)],
      lookAt: [-0.2, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1544) {
    // 13. climax_3 (1421..1544): Reveal of Mayor in dark tuxedo beside main console & lever
    const t = (frame - 1421) / 123;
    cam = {
      pos: [lerp(-1.0, 0.8, t), 4.0, lerp(1.0, -1.2, t)],
      lookAt: [0.4, 3.2, -5.8],
      fov: 52,
    };
  } else if (frame < 1643) {
    // 14. twist_1 (1544..1643): ACTIVE SPEAKER — Mayor MCU behind console
    const t = (frame - 1544) / 99;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.9, lerp(-0.8, -1.6, t)],
      lookAt: [0, 3.5, -6.8],
      fov: 46,
    };
  } else if (frame < 1704) {
    // 15. twist_2 (1643..1704): ACTIVE SPEAKER — Alex MCU panicked
    const t = (frame - 1643) / 61;
    cam = {
      pos: [lerp(0.3, -0.3, t), 3.6, lerp(2.6, 1.8, t)],
      lookAt: [0, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1801) {
    // 16. twist_3 (1704..1801): ACTIVE SPEAKER — Mayor MCU pointing
    const t = (frame - 1704) / 97;
    cam = {
      pos: [lerp(0.5, -0.5, t), 3.9, lerp(-0.8, -1.6, t)],
      lookAt: [0, 3.5, -6.8],
      fov: 46,
    };
  } else if (frame < 1921) {
    // 17. twist_4 (1801..1921): Mayor pulls the red lever -> monitors snap black!
    const t = (frame - 1801) / 120;
    cam = {
      pos: [lerp(0.6, 1.6, t), 4.0, lerp(1.8, 0.2, t)],
      lookAt: [1.4, 3.1, -5.2],
      fov: 52,
    };
  } else if (frame < 2036) {
    // 18. twist_5 (1921..2036): VOID EXTERIOR — whole town vanished into pure darkness!
    const t = (frame - 1921) / 115;
    cam = {
      pos: [lerp(-1.2, 1.2, t), 4.2, lerp(2.0, 5.2, t)],
      lookAt: [0, 3.2, -9.5],
      fov: 58,
    };
  } else if (frame < 2144) {
    // 19. finale_1 (2036..2144): Alex on porch staring out into empty black void
    const t = (frame - 2036) / 108;
    cam = {
      pos: [lerp(-1.6, 1.4, t), 3.8, lerp(-2.2, -1.0, t)],
      lookAt: [0, 3.0, -6.6],
      fov: 52,
    };
  } else {
    // 20. finale_2 (2144..2285): Pull-back from lone floating house in the void
    const t = (frame - 2144) / Math.max(1, LAST_HOUSE_DURATION - 2144);
    cam = {
      pos: [lerp(0.5, -1.2, t), lerp(4.0, 6.2, t), lerp(0.5, 8.5, t)],
      lookAt: [0, 3.2, -9.2],
      fov: 60,
    };
  }

  let alexPos: [number, number, number] = [0, 0.05, -2.2];
  let alexRot: [number, number, number] = [0, 0, 0];
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'confused';

  if (frame >= 717 && frame < 840) {
    alexPos = [-0.9, 0.2, lerp(-5.0, -7.2, (frame - 717) / 123)];
    alexRot = [0, Math.PI - 0.5, 0];
    alexPose = 'walk';
    alexFace = 'woah';
  } else if (frame >= 840 && frame < 941) {
    alexPos = [-0.4, 0.7, -7.0];
    alexRot = [0, 0.15, 0];
    alexPose = 'point';
    alexFace = 'confused';
  } else if (frame >= 941 && frame < 1066) {
    alexPos = [-0.8, 0.05, lerp(0.8, -1.6, (frame - 941) / 125)];
    alexRot = [0, Math.PI - 0.6, 0];
    alexPose = 'walk';
    alexFace = 'woah';
  } else if (frame >= 1330 && frame < 1421) {
    alexPos = [-0.2, 0.05, -2.2];
    alexRot = [0, 0.1, 0];
    alexPose = 'point';
    alexFace = 'woah';
  } else if (frame >= 1643 && frame < 1704) {
    alexPos = [0, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 2036) {
    alexPos = [-0.6, 0.7, -6.6];
    alexRot = [0, 0.2, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  }

  const mailmanX = lerp(-1.8, 3.6, Math.min(1, (frame - 359) / 110));
  const monitorsOn = frame < 1850;
  const leverPulled = frame >= 1825;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/last-house.wav')} />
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
            {isNormalExterior ? (
              <RobloxTown mood="night" showLawBillboard={false} hideSigns={true} />
            ) : (
              /* VOID MODE: Entire town vanished! Only a tiny dark slab under the Last House in pitch-black emptiness */
              <>
                <color attach="background" args={['#020617']} />
                <ambientLight intensity={0.45} color="#cbd5e1" />
                <directionalLight position={[4, 12, 6]} intensity={0.85} color="#94a3b8" />
                <mesh position={[0, 0.0, -9.5]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[12, 10]} />
                  <NoiseMaterial kind="stucco" color="#0f172a" repeat={[3, 3]} bumpScale={0.1} roughness={0.9} />
                </mesh>
              </>
            )}

            <LastHouseExteriorProp
              position={[0, 0.2, -10.8]}
              atticLampOn={!isVoidExterior}
              porchLightFlicker={frame >= 359}
            />

            {/* Mailman sprinting away in world_1 */}
            {frame >= 359 && frame < 475 && (
              <group>
                <RobloxSeedCharacter
                  outfit="Office_RedTie"
                  hair="Blonde"
                  face="scared"
                  skinColor="#F5DEC9"
                  pose="walk"
                  position={[mailmanX, 0.2, -5.6]}
                  rotation={[0, Math.PI / 2, 0]}
                />
                {/* Dropped envelope on sidewalk */}
                <mesh position={[-1.4, 0.28, -5.6]} rotation={[-Math.PI / 2, 0, 0.3]}>
                  <planeGeometry args={[0.7, 0.5]} />
                  <meshStandardMaterial color="#f8fafc" emissive="#e2e8f0" emissiveIntensity={0.4} />
                </mesh>
              </group>
            )}

            {/* Neighbor warning Alex in world_3 */}
            {frame >= 609 && frame < 717 && (
              <RobloxSeedCharacter
                outfit="School_Cardigan"
                hair="Cute_Girl"
                face="scared"
                skinColor="#D9A173"
                pose="point"
                position={[0.2, 0.2, -5.8]}
                rotation={[0, 0.15, 0]}
              />
            )}

            {/* Alex on exterior porch */}
            {((frame >= 717 && frame < 941) || frame >= 2036) && (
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

            {/* Mayor standing in the doorway behind Alex in finale */}
            {frame >= 2036 && (
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Blonde_Bob"
                face="smug"
                skinColor="#E6B891"
                pose="idle"
                position={[1.3, 0.7, -7.8]}
                rotation={[0, -0.25, 0]}
              />
            )}
          </>
        )}

        {isInterior && (
          <>
            <LastHouse monitorsOn={monitorsOn} leverPulled={leverPulled} />

            {/* Mayor behind main console (visible from climax_3 onward) */}
            {frame >= 1421 && (
              <RobloxSeedCharacter
                outfit="Mayor_Tuxedo"
                hair="Blonde_Bob"
                face="smug"
                skinColor="#E6B891"
                pose={frame >= 1704 ? 'point' : 'talk'}
                position={[frame >= 1801 ? 1.4 : 0, 0.05, -6.8]}
                rotation={[0, 0, 0]}
              />
            )}

            {/* Alex inside (hidden during stakes_4 wide monitor showcase & Mayor MCUs) */}
            {((frame >= 941 && frame < 1066) ||
              (frame >= 1330 && frame < 1421) ||
              (frame >= 1643 && frame < 1704)) && (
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
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
