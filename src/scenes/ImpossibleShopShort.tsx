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
import cuesData from '../data/impossible-shop-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {ImpossibleShop} from '../locations/ImpossibleShop';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const IMPOSSIBLE_SHOP_DURATION = cuesData.durationInFrames;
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

/** Floating Invisible Pet Collar + Leash Prop for exterior sidewalk shot */
const InvisiblePetLeashProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  const frame = useCurrentFrame();
  const tug = Math.sin(frame * 0.28) * 0.25;
  return (
    <group position={[position[0] + tug, position[1], position[2]]}>
      <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.32, 0.08, 10, 20]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.45, 1.75, 0.2]} rotation={[0, 0, 0.65]}>
        <cylinderGeometry args={[0.04, 0.04, 1.7, 8]} />
        <NoiseMaterial kind="metal" color="#facc15" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
};

/**
 * Detailed 3D Midnight Curiosity Shop Storefront (NO flat pink door!):
 * Brick facade, striped awning, wooden shop door with brass handle,
 * AND large illuminated glass display windows showing glowing Jars & Red Hearts inside!
 */
const MidnightShopExteriorProp: React.FC<{position: [number, number, number]}> = ({position}) => {
  const frame = useCurrentFrame();
  const pulse = 1.4 + Math.sin(frame * 0.22) * 0.45;
  return (
    <group position={position}>
      {/* Main brick shop building */}
      <mesh position={[0, 3.3, 0]} castShadow>
        <boxGeometry args={[8.6, 6.6, 4.6]} />
        <NoiseMaterial kind="brick" color="#312e81" repeat={[5, 4]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      {/* Roof cornice + neon cyan & gold trim */}
      <mesh position={[0, 6.7, 0.2]}>
        <boxGeometry args={[9.0, 0.45, 5.0]} />
        <NoiseMaterial kind="wood" color="#1e1b4b" repeat={[4, 2]} bumpScale={0.08} roughness={0.7} />
      </mesh>
      <mesh position={[0, 6.45, 2.42]}>
        <boxGeometry args={[8.8, 0.22, 0.16]} />
        <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={pulse} />
      </mesh>
      {/* Striped shop awning */}
      <mesh position={[0, 4.5, 2.95]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[8.4, 0.25, 1.6]} />
        <NoiseMaterial kind="stucco" color="#9333ea" repeat={[6, 1]} bumpScale={0.08} roughness={0.75} />
      </mesh>
      {/* Center wooden shop door with brass handle + warm window pane */}
      <group position={[0, 0, 2.32]}>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[2.1, 4.2, 0.2]} />
          <NoiseMaterial kind="wood" color="#5c3a21" repeat={[2, 3]} bumpScale={0.08} roughness={0.68} />
        </mesh>
        <mesh position={[0, 2.8, 0.12]}>
          <planeGeometry args={[1.3, 1.5]} />
          <meshStandardMaterial color="#fde047" emissive="#d97706" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.72, 1.9, 0.16]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <NoiseMaterial kind="metal" color="#facc15" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      {/* Left glass display window: Glowing Jars of Yesterday */}
      <group position={[-2.7, 2.2, 2.34]}>
        <mesh>
          <boxGeometry args={[2.3, 2.5, 0.18]} />
          <NoiseMaterial kind="wood" color="#1e1b4b" repeat={[2, 2]} bumpScale={0.05} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[1.95, 2.15]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} />
        </mesh>
        {[-0.55, 0, 0.55].map((jx, i) => (
          <mesh key={i} position={[jx, -0.2, 0.25]}>
            <cylinderGeometry args={[0.18, 0.18, 0.55, 12]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>
      {/* Right glass display window: Glowing Red Extra Lives */}
      <group position={[2.7, 2.2, 2.34]}>
        <mesh>
          <boxGeometry args={[2.3, 2.5, 0.18]} />
          <NoiseMaterial kind="wood" color="#1e1b4b" repeat={[2, 2]} bumpScale={0.05} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[1.95, 2.15]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} />
        </mesh>
        {[-0.45, 0.45].map((hx, i) => (
          <mesh key={i} position={[hx, 0, 0.25]}>
            <sphereGeometry args={[0.24, 12, 12]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse} />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 4.2, 4.2]} color="#f5d0fe" intensity={24} distance={16} />
    </group>
  );
};

/**
 * 68.8-second (2064 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "I Found A Shop That Sells Things That Don't Exist"
 */
export const ImpossibleShopShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Show interior right away on hook_3 (241..364) so viewers immediately see the impossible items!
  const isExterior = frame < 241 || (frame >= 364 && frame < 565) || frame >= 1812;
  const isShopInterior = (frame >= 241 && frame < 364) || (frame >= 565 && frame < 1812);

  let cam: ShotCamera = {pos: [0, 4.2, 7.0], lookAt: [0, 3.0, -6.5], fov: 50};

  if (frame < 131) {
    // 1. hook_1 (0..131): Night town push-in on detailed neon Midnight Shop storefront
    const t = frame / 131;
    cam = {
      pos: [lerp(-2.2, 0.5, t), lerp(5.4, 4.2, t), lerp(6.8, 3.2, t)],
      lookAt: [0, 3.2, -9.8],
      fov: 56,
    };
  } else if (frame < 241) {
    // 2. hook_2 (131..241): Storefront display windows showing jars & hearts
    const t = (frame - 131) / 110;
    cam = {
      pos: [lerp(2.2, -1.8, t), 3.4, lerp(1.2, 0.2, t)],
      lookAt: [0, 2.8, -9.5],
      fov: 52,
    };
  } else if (frame < 364) {
    // 3. hook_3 (241..364): INSIDE THE SHOP — wide 9:16 showcase of Jars, Extra Lives, Invisible Pet & Pedestal!
    const t = (frame - 241) / 123;
    cam = {
      pos: [lerp(-0.9, 0.9, t), 4.5, lerp(8.0, 6.4, t)],
      lookAt: [0, 2.3, -2.6],
      fov: 66,
    };
  } else if (frame < 456) {
    // 4. world_1 (364..456): Customers lined up outside the shop
    const t = (frame - 364) / 92;
    cam = {
      pos: [lerp(-2.0, 1.5, t), 3.9, lerp(3.5, 2.0, t)],
      lookAt: [0, 2.8, -5.8],
      fov: 54,
    };
  } else if (frame < 565) {
    // 5. world_2 (456..565): Kid walking with invisible pet on floating leash!
    const t = (frame - 456) / 109;
    cam = {
      pos: [lerp(-1.2, 1.4, t), 3.4, lerp(1.5, 0.2, t)],
      lookAt: [lerp(-0.6, 0.8, t), 2.2, -5.6],
      fov: 50,
    };
  } else if (frame < 687) {
    // 6. world_3 (565..687): ACTIVE SPEAKER — Shopkeeper MCU behind counter
    const t = (frame - 565) / 122;
    cam = {
      pos: [lerp(-0.5, 0.5, t), 3.9, lerp(-1.2, -2.0, t)],
      lookAt: [0, 3.5, -7.8],
      fov: 46,
    };
  } else if (frame < 786) {
    // 7. stakes_1 (687..786): 3/4 view from right aisle — Alex on left, glowing Extra Lives & shop unobstructed!
    const t = (frame - 687) / 99;
    cam = {
      pos: [lerp(1.6, 1.0, t), 4.2, lerp(5.6, 4.6, t)],
      lookAt: [0.0, 2.6, -2.2],
      fov: 58,
    };
  } else if (frame < 868) {
    // 8. stakes_2 (786..868): ACTIVE SPEAKER — Alex MCU looking toward floating Extra Lives
    const t = (frame - 786) / 82;
    cam = {
      pos: [lerp(-0.5, 0.4, t), 3.6, lerp(3.5, 2.6, t)],
      lookAt: [0, 3.2, -2.5],
      fov: 46,
    };
  } else if (frame < 978) {
    // 9. stakes_3 (868..978): Alex on left walking toward glowing Velvet Pedestal on right (zero overlap!)
    const t = (frame - 868) / 110;
    cam = {
      pos: [lerp(0.4, 0.9, t), 4.2, lerp(5.8, 4.8, t)],
      lookAt: [0.7, 2.5, -0.4],
      fov: 58,
    };
  } else if (frame < 1088) {
    // 10. stakes_4 (978..1088): Push-in on glowing crimson Crystal Box on Velvet Pedestal
    const t = (frame - 978) / 110;
    cam = {
      pos: [lerp(0.4, 1.1, t), 3.6, lerp(4.2, 2.8, t)],
      lookAt: [2.4, 2.8, 0.4],
      fov: 46,
    };
  } else if (frame < 1193) {
    // 11. climax_1 (1088..1193): Alex on left frozen in shock beside Velvet Pedestal on right!
    const t = (frame - 1088) / 105;
    cam = {
      pos: [lerp(0.2, 0.6, t), 4.0, lerp(5.8, 4.8, t)],
      lookAt: [0.6, 2.8, 0.0],
      fov: 56,
    };
  } else if (frame < 1276) {
    // 12. climax_2 (1193..1276): ACTIVE SPEAKER — Alex MCU panicked
    const t = (frame - 1193) / 83;
    cam = {
      pos: [lerp(-0.4, 0.4, t), 3.6, lerp(2.8, 2.0, t)],
      lookAt: [0.6, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1368) {
    // 13. climax_3 (1276..1368): Tight push-in on Crimson Crystal Box
    const t = (frame - 1276) / 92;
    cam = {
      pos: [lerp(1.6, 2.2, t), 3.4, lerp(2.8, 2.0, t)],
      lookAt: [2.4, 2.95, 0.4],
      fov: 44,
    };
  } else if (frame < 1446) {
    // 14. twist_1 (1368..1446): ACTIVE SPEAKER — Shopkeeper MCU smirking
    const t = (frame - 1368) / 78;
    cam = {
      pos: [lerp(0.4, -0.4, t), 3.9, lerp(-1.2, -2.0, t)],
      lookAt: [0, 3.5, -7.8],
      fov: 46,
    };
  } else if (frame < 1497) {
    // 15. twist_2 (1446..1497): ACTIVE SPEAKER — Alex MCU shouting
    const t = (frame - 1446) / 51;
    cam = {
      pos: [lerp(0.3, -0.3, t), 3.6, lerp(2.8, 2.1, t)],
      lookAt: [0.6, 3.2, -2.2],
      fov: 45,
    };
  } else if (frame < 1595) {
    // 16. twist_3 (1497..1595): Shopkeeper pointing toward dark corner
    const t = (frame - 1497) / 98;
    cam = {
      pos: [lerp(1.2, 0.2, t), 4.0, lerp(-0.5, -1.4, t)],
      lookAt: [-1.5, 3.3, -6.5],
      fov: 50,
    };
  } else if (frame < 1715) {
    // 17. twist_4 (1595..1715): Yesterday's Alex steps out holding the glowing box!
    const t = (frame - 1595) / 120;
    cam = {
      pos: [lerp(-2.2, -3.0, t), 3.8, lerp(2.2, 1.0, t)],
      lookAt: [-4.2, 3.0, -3.5],
      fov: 48,
    };
  } else if (frame < 1812) {
    // 18. twist_5 (1715..1812): Wide shot showing BOTH Alexes (>= 5 units apart!)
    const t = (frame - 1715) / 97;
    cam = {
      pos: [lerp(-0.8, 0.2, t), 4.3, lerp(5.2, 6.0, t)],
      lookAt: [-1.2, 3.0, -2.5],
      fov: 60,
    };
  } else if (frame < 1918) {
    // 19. finale_1 (1812..1918): Shop vanishes! Empty dark night street
    const t = (frame - 1812) / 106;
    cam = {
      pos: [lerp(0.5, -0.8, t), 3.9, lerp(2.8, 4.8, t)],
      lookAt: [0, 3.0, -5.8],
      fov: 54,
    };
  } else {
    // 20. finale_2 (1918..2064): Pull-back on shocked Alex alone on empty street
    const t = (frame - 1918) / Math.max(1, IMPOSSIBLE_SHOP_DURATION - 1918);
    cam = {
      pos: [lerp(-0.8, 0.6, t), lerp(3.9, 4.6, t), lerp(4.8, 6.8, t)],
      lookAt: [0, 3.0, -5.8],
      fov: 56,
    };
  }

  let alexPos: [number, number, number] = [0.6, 0.05, -2.2];
  let alexRot: [number, number, number] = [0, 0, 0];
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'confused';

  if (frame >= 687 && frame < 786) {
    alexPos = [-0.9, 0.05, lerp(1.0, -1.4, (frame - 687) / 99)];
    alexRot = [0, Math.PI - 0.7, 0];
    alexPose = 'walk';
    alexFace = 'woah';
  } else if (frame >= 786 && frame < 868) {
    alexPos = [0, 0.05, -2.5];
    alexRot = [0, 0.1, 0];
    alexPose = 'point';
    alexFace = 'woah';
  } else if (frame >= 868 && frame < 1193) {
    alexPos = [-0.7, 0.05, -0.3];
    alexRot = [0, Math.PI / 2 - 0.35, 0];
    alexPose = frame < 1088 ? 'walk' : 'shocked';
    alexFace = frame < 1088 ? 'confused' : 'ohMy';
  } else if (frame >= 1193 && frame < 1276) {
    alexPos = [0.6, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1446 && frame < 1497) {
    alexPos = [0.6, 0.05, -2.2];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'angry';
  } else if (frame >= 1715 && frame < 1812) {
    alexPos = [1.4, 0.05, -2.5];
    alexRot = [0, -Math.PI / 2 + 0.4, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1812) {
    alexPos = [0, 0.2, -5.8];
    alexRot = [0, 0.1, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  }

  const customerX = lerp(-6.5, 4.5, ((frame - 456) % 109) / 109);
  const yesterdayAlexZ = frame >= 1595 ? lerp(-6.8, -3.5, Math.min(1, (frame - 1595) / 80)) : -6.8;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/impossible-shop.wav')} />
      <Audio src={staticFile('song/TEMPOREX - Numbers-(147k).mp3')} volume={0.14} loop />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        camera={{fov: 50, near: 0.1, far: 280, position: [0, 4.2, 7.0]}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {isExterior && (
          <>
            <RobloxTown mood="night" showLawBillboard={false} hideSigns={true} />
            {/* Neon Shop vanishes at midnight in finale! */}
            {frame < 565 && <MidnightShopExteriorProp position={[0, 0.2, -10.8]} />}
            {frame >= 364 && frame < 456 && (
              <>
                <RobloxSeedCharacter
                  outfit="Casual_Bacon_Jacket"
                  hair="Bacon_Brown"
                  face="happy"
                  skinColor="#F2CCA8"
                  pose="idle"
                  position={[-3.4, 0.2, -6.2]}
                  rotation={[0, 0.4, 0]}
                />
                <RobloxSeedCharacter
                  outfit="School_Cardigan"
                  hair="Cute_Girl"
                  face="woah"
                  skinColor="#D9A173"
                  pose="talk"
                  position={[0.0, 0.2, -5.8]}
                  rotation={[0, 0.1, 0]}
                />
                <RobloxSeedCharacter
                  outfit="Office_RedTie"
                  hair="Blonde"
                  face="calmSmile"
                  skinColor="#F5DEC9"
                  pose="idle"
                  position={[3.4, 0.2, -6.2]}
                  rotation={[0, -0.4, 0]}
                />
              </>
            )}
            {frame >= 456 && frame < 565 && (
              <>
                <RobloxSeedCharacter
                  outfit="Street_Hoodie_Green"
                  hair="Blonde"
                  face="bigSmile"
                  skinColor="#F5DEC9"
                  pose="walk"
                  position={[customerX, 0.2, -5.8]}
                  rotation={[0, Math.PI / 2, 0]}
                />
                <InvisiblePetLeashProp position={[customerX + 1.8, 0.2, -5.8]} />
              </>
            )}
            {frame >= 1812 && (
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

        {isShopInterior && (
          <>
            <ImpossibleShop boxOnPedestal={frame < 1595} />

            {/* Shopkeeper behind counter */}
            <RobloxSeedCharacter
              outfit="Mayor_Tuxedo"
              hair="Blonde_Bob"
              face="smug"
              skinColor="#E6B891"
              pose={frame >= 1497 && frame < 1595 ? 'point' : 'talk'}
              position={[0, 0.05, -7.8]}
              rotation={[0, 0, 0]}
            />

            {/* Present Alex (hidden during hook_3 wide showcase so shelves are unobstructed!) */}
            {((frame >= 687 && frame < 1368) || (frame >= 1446 && frame < 1497) || frame >= 1715) && (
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

            {/* Yesterday's Alex stepping out from the dark corner holding the crimson crystal box! */}
            {frame >= 1595 && (
              <group>
                <RobloxSeedCharacter
                  outfit="Casual_GreyHoodie"
                  hair="Brown_Floof"
                  face="smug"
                  skinColor="#F2CCA8"
                  pose={frame < 1680 ? 'walk' : 'idle'}
                  position={[-4.2, 0.05, yesterdayAlexZ]}
                  rotation={[0, 0.35, 0]}
                  phaseOffset={0.45}
                />
                <mesh position={[-3.3, 2.3, yesterdayAlexZ + 0.6]}>
                  <boxGeometry args={[0.7, 0.7, 0.7]} />
                  <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.6} />
                </mesh>
              </group>
            )}
          </>
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
