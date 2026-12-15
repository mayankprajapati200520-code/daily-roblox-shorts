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
import cuesData from '../data/opposite-money-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {WalkInShop} from '../locations/WalkInShop';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const OPPOSITE_MONEY_DURATION = cuesData.durationInFrames;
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

const CashStackProp: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.48, 0.2, 0.3]} />
      <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.45} roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.14, 0]}>
      <boxGeometry args={[0.42, 0.08, 0.28]} />
      <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.35} roughness={0.3} />
    </mesh>
  </group>
);

/**
 * 72.32-second (2170 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "In This World, Everything Is Opposite — You Get Paid To Buy Things"
 *
 * Fully 3D street + fully 3D open-front WalkInShop with swung-open glass/wood doors,
 * stocked 3D shelves, checkout counter, and full-body character framing (zero cropped heads).
 */
export const OppositeMoneyShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const receiptAlert = frame >= 991;

  // All interior cameras are strictly inside (z <= -7.8, |x| <= 1.4) so doorframes NEVER block the lens!
  // Exterior cameras stay at z >= 1.5 or aligned with the open doorway center (|x| <= 1.2) with generous distance.
  let cam: ShotCamera = {pos: [-3.8, 4.8, 7.2], lookAt: [0, 2.7, -8.2], fov: 62};

  if (frame < 125) {
    // 1. hook_1 (0..125): Wide 3D street + open-front corner shop with people walking in
    const t = frame / 125;
    cam = {
      pos: [lerp(-3.8, 1.2, t), lerp(4.8, 4.3, t), lerp(7.2, 4.6, t)],
      lookAt: [0, 2.7, -8.2],
      fov: 62,
    };
  } else if (frame < 246) {
    // 2. hook_2 (125..246): Glide straight through the center of the open shop doors toward shelves & counter
    const t = (frame - 125) / 121;
    cam = {
      pos: [lerp(0.4, -0.3, t), lerp(3.4, 3.2, t), lerp(-3.5, -7.8, t)],
      lookAt: [0, 2.4, -13.2],
      fov: 62,
    };
  } else if (frame < 326) {
    // 3. hook_3 (246..326): Sunny 3D street with shoppers walking toward the open shop
    const t = (frame - 246) / 80;
    cam = {
      pos: [lerp(5.8, 4.2, t), lerp(4.2, 3.9, t), lerp(4.2, 1.6, t)],
      lookAt: [-0.8, 2.5, -6.5],
      fov: 60,
    };
  } else if (frame < 445) {
    // 4. world_1 (326..445): Tracking Leo walking from sidewalk straight through the open shop doors
    const t = (frame - 326) / 119;
    cam = {
      pos: [lerp(2.2, 0.9, t), lerp(3.8, 3.4, t), lerp(1.6, -2.5, t)],
      lookAt: [0.1, 2.4, lerp(-5.5, -10.2, t)],
      fov: 62,
    };
  } else if (frame < 548) {
    // 5. world_2 (445..548): Inside shop full-body two-shot — cashier begging shopper to take gold/cash
    const t = (frame - 445) / 103;
    cam = {
      pos: [lerp(-1.4, -1.0, t), lerp(3.2, 3.1, t), lerp(-7.8, -8.2, t)],
      lookAt: [0.2, 2.4, -13.4],
      fov: 62,
    };
  } else if (frame < 656) {
    // 6. world_3 (548..656): Active speaker = Cashier behind counter (inside doorway, unobstructed!)
    const t = (frame - 548) / 108;
    cam = {
      pos: [lerp(-1.1, -0.7, t), lerp(3.2, 3.1, t), lerp(-7.8, -8.4, t)],
      lookAt: [0, 2.5, -14.8],
      fov: 62,
    };
  } else if (frame < 758) {
    // 7. stakes_1 (656..758): Alex walks down the 3D street straight into the open corner market
    const t = (frame - 656) / 102;
    cam = {
      pos: [lerp(2.4, 1.1, t), lerp(3.8, 3.4, t), lerp(3.2, -1.5, t)],
      lookAt: [0, 2.4, lerp(-3.5, -8.2, t)],
      fov: 62,
    };
  } else if (frame < 864) {
    // 8. stakes_2 (758..864): Active speaker = Alex inside shop, full-body front 3/4 (unobstructed!)
    const t = (frame - 758) / 106;
    cam = {
      pos: [lerp(-1.0, -0.7, t), lerp(3.1, 3.0, t), lerp(-6.6, -7.0, t)],
      lookAt: [-0.2, 2.4, -12.6],
      fov: 64,
    };
  } else if (frame < 991) {
    // 9. stakes_3 (864..991): Alex by shelves & Cashier piling cash on counter (full-body two-shot)
    const t = (frame - 864) / 127;
    cam = {
      pos: [lerp(1.4, 1.0, t), lerp(3.2, 3.1, t), lerp(-7.8, -8.2, t)],
      lookAt: [-0.2, 2.4, -13.0],
      fov: 64,
    };
  } else if (frame < 1109) {
    // 10. stakes_4 (991..1109): Back-wall receipt screen flashes RED behind Alex
    const t = (frame - 991) / 118;
    cam = {
      pos: [lerp(-1.4, -1.0, t), lerp(3.1, 3.2, t), lerp(-7.8, -8.2, t)],
      lookAt: [0, 2.8, -14.2],
      fov: 64,
    };
  } else if (frame < 1205) {
    // 11. climax_1 (1109..1205): Alex steps closer to counter, staring at red debt screen
    const t = (frame - 1109) / 96;
    cam = {
      pos: [lerp(-1.4, -1.1, t), lerp(3.1, 3.1, t), lerp(-7.8, -8.3, t)],
      lookAt: [0, 2.6, -13.8],
      fov: 62,
    };
  } else if (frame < 1284) {
    // 12. climax_2 (1205..1284): Active speaker = Alex shocked/panicking (full-body)
    const t = (frame - 1205) / 79;
    cam = {
      pos: [lerp(1.4, 1.0, t), lerp(3.1, 3.0, t), lerp(-7.8, -8.1, t)],
      lookAt: [-0.2, 2.3, -12.6],
      fov: 64,
    };
  } else if (frame < 1387) {
    // 13. climax_3 (1284..1387): Mayor in dark tuxedo steps out beside shelves
    const t = (frame - 1284) / 103;
    cam = {
      pos: [lerp(-1.2, -0.8, t), lerp(3.2, 3.1, t), lerp(-5.8, -6.4, t)],
      lookAt: [0.3, 2.4, -11.4],
      fov: 64,
    };
  } else if (frame < 1499) {
    // 14. twist_1 (1387..1499): Active speaker = Mayor (full-body shot, unobstructed!)
    const t = (frame - 1387) / 112;
    cam = {
      pos: [lerp(-1.4, -1.1, t), lerp(3.3, 3.2, t), lerp(-4.8, -5.2, t)],
      lookAt: [1.4, 2.5, -10.8],
      fov: 64,
    };
  } else if (frame < 1573) {
    // 15. twist_2 (1499..1573): Active speaker = Alex protesting (full-body shot)
    const t = (frame - 1499) / 74;
    cam = {
      pos: [lerp(1.4, 1.0, t), lerp(3.1, 3.0, t), lerp(-7.6, -8.0, t)],
      lookAt: [-1.2, 2.3, -12.4],
      fov: 64,
    };
  } else if (frame < 1681) {
    // 16. twist_3 (1573..1681): Active speaker = Mayor explaining the debt rule (full-body two-shot)
    const t = (frame - 1573) / 108;
    cam = {
      pos: [lerp(-1.2, -0.8, t), lerp(3.2, 3.1, t), lerp(-5.6, -6.2, t)],
      lookAt: [0.3, 2.4, -11.4],
      fov: 64,
    };
  } else if (frame < 1792) {
    // 17. twist_4 (1681..1792): Old cashier sprints out the open shop doors cheering!
    const t = (frame - 1681) / 111;
    cam = {
      pos: [lerp(3.6, 2.8, t), lerp(4.0, 3.7, t), lerp(3.2, 1.5, t)],
      lookAt: [0, 2.5, -7.2],
      fov: 62,
    };
  } else if (frame < 1914) {
    // 18. twist_5 (1792..1914): Alex now trapped behind the checkout register
    const t = (frame - 1792) / 122;
    cam = {
      pos: [lerp(-1.3, -0.8, t), lerp(3.2, 3.1, t), lerp(-7.9, -8.5, t)],
      lookAt: [0, 2.5, -14.8],
      fov: 60,
    };
  } else if (frame < 2031) {
    // 19. finale_1 (1914..2031): Sunny 3D street — new shopper Maya walks right through the open doors
    const t = (frame - 1914) / 117;
    cam = {
      pos: [lerp(-3.4, -2.0, t), lerp(4.2, 3.8, t), lerp(4.8, 2.2, t)],
      lookAt: [0, 2.6, -7.5],
      fov: 62,
    };
  } else {
    // 20. finale_2 (2031..2170): Full-body pull-back inside shop — Alex holds out cash to Maya
    const t = (frame - 2031) / 139;
    cam = {
      pos: [lerp(1.2, 1.4, t), lerp(3.2, 3.4, t), lerp(-7.6, -5.2, t)],
      lookAt: [0, 2.4, -13.0],
      fov: 64,
    };
  }

  // --- CHARACTER POSITIONS & ANIMATIONS ---
  // Customer Leo (walks down street & enters shop in hook & world)
  let leoPos: [number, number, number] = [0.4, 0.2, -3.2];
  let leoRotY = Math.PI;
  let leoPose: PoseName = 'walk';
  const leoFace: FaceId = 'bigSmile';
  let showLeo = true;

  if (frame < 125) {
    const t = frame / 125;
    leoPos = [lerp(0.2, 0.4, t), 0.2, lerp(-2.2, -7.0, t)];
    leoRotY = Math.PI;
    leoPose = 'walk';
  } else if (frame < 326) {
    leoPos = [0.4, 0.28, -12.1];
    leoRotY = Math.PI;
    leoPose = 'wave';
  } else if (frame < 445) {
    const t = (frame - 326) / 119;
    leoPos = [0.2, lerp(0.2, 0.28, t), lerp(-3.6, -10.8, t)];
    leoRotY = Math.PI;
    leoPose = 'walk';
  } else if (frame < 656) {
    leoPos = [2.1, 0.28, -11.6];
    leoRotY = Math.PI;
    leoPose = frame >= 548 ? 'idle' : 'wave';
  } else {
    showLeo = false;
  }

  // Street passerby Chloe (spaced well to the left so she never overlaps Leo or Maya!)
  let chloePos: [number, number, number] = [-4.2, 0.2, -3.5];
  let chloeRotY = Math.PI;
  const chloePose: PoseName = 'walk';
  const showChloe = frame < 360 || frame >= 1681;
  if (frame < 360) {
    const t = frame / 360;
    chloePos = [lerp(-4.6, -2.4, t), 0.2, lerp(-1.2, -5.8, t)];
    chloeRotY = Math.PI - 0.25;
  } else {
    const t = Math.min(1, (frame - 1681) / 300);
    chloePos = [lerp(-5.2, -3.4, t), 0.2, lerp(-1.8, -4.6, t)];
    chloeRotY = Math.PI - 0.25;
  }

  // Old Cashier (behind counter until twist_4, then sprints out cheering!)
  let cashierPos: [number, number, number] = [0, 0.28, -14.9];
  const cashierRotY = 0;
  let cashierPose: PoseName = 'wave';
  let cashierFace: FaceId = 'bigSmile';
  let showCashier = true;

  if (frame < 445) {
    cashierPose = 'point';
    cashierFace = 'bigSmile';
  } else if (frame < 656) {
    cashierPose = frame >= 548 ? 'talk' : 'point';
    cashierFace = frame >= 548 ? 'tired' : 'bigSmile';
  } else if (frame < 991) {
    cashierPos = [0.9, 0.28, -14.9];
    cashierPose = 'wave';
    cashierFace = 'bigSmile';
  } else if (frame < 1681) {
    cashierPos = [1.5, 0.28, -14.9];
    cashierPose = 'idle';
    cashierFace = 'smug';
  } else if (frame < 1792) {
    const t = (frame - 1681) / 111;
    cashierPos = [lerp(0.6, -0.3, t), lerp(0.28, 0.2, t), lerp(-13.8, -2.2, t)];
    cashierPose = 'run';
    cashierFace = 'bigSmile';
  } else {
    showCashier = false;
  }

  // Alex (main character)
  let alexPos: [number, number, number] = [0, 0.2, -2.5];
  let alexRotY = Math.PI;
  let alexPose: PoseName = 'walk';
  let alexFace: FaceId = 'bigSmile';
  const showAlex = frame >= 656;

  if (frame >= 656 && frame < 758) {
    const t = (frame - 656) / 102;
    alexPos = [lerp(-0.4, 0.0, t), lerp(0.2, 0.28, t), lerp(-1.5, -8.2, t)];
    alexRotY = Math.PI;
    alexPose = 'walk';
    alexFace = 'bigSmile';
  } else if (frame >= 758 && frame < 864) {
    alexPos = [-0.2, 0.28, -12.6];
    alexRotY = -0.3;
    alexPose = 'talk';
    alexFace = 'woah';
  } else if (frame >= 864 && frame < 991) {
    const t = (frame - 864) / 127;
    alexPos = [lerp(-1.4, -0.6, t), 0.28, lerp(-11.4, -12.4, t)];
    alexRotY = Math.PI - 0.35;
    alexPose = 'wave';
    alexFace = 'bigSmile';
  } else if (frame >= 991 && frame < 1109) {
    alexPos = [-0.6, 0.28, -12.4];
    alexRotY = Math.PI;
    alexPose = 'shocked';
    alexFace = 'ohMy';
  } else if (frame >= 1109 && frame < 1205) {
    alexPos = [-0.6, 0.28, -12.6];
    alexRotY = Math.PI;
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1205 && frame < 1284) {
    alexPos = [-0.4, 0.28, -12.6];
    alexRotY = 0.35;
    alexPose = 'talk';
    alexFace = 'crying';
  } else if (frame >= 1284 && frame < 1681) {
    alexPos = [-1.3, 0.28, -12.4];
    alexRotY = Math.PI * 0.65;
    alexPose = frame >= 1499 && frame < 1573 ? 'talk' : 'shocked';
    alexFace = frame >= 1499 && frame < 1573 ? 'angry' : 'scared';
  } else if (frame >= 1681 && frame < 1792) {
    alexPos = [-1.4, 0.28, -12.4];
    alexRotY = 0.2;
    alexPose = 'shocked';
    alexFace = 'crying';
  } else if (frame >= 1792) {
    // Behind checkout counter as the new cashier!
    alexPos = [0, 0.28, -14.9];
    alexRotY = 0;
    alexPose = frame >= 2031 ? 'point' : 'idle';
    alexFace = 'tired';
  }

  // Mayor (enters at climax_3)
  const showMayor = frame >= 1284 && frame < 1914;
  let mayorPos: [number, number, number] = [1.6, 0.28, -10.8];
  let mayorRotY = -Math.PI * 0.25;
  let mayorPose: PoseName = 'idle';
  const mayorFace: FaceId = 'smug';

  if (frame >= 1284 && frame < 1387) {
    const t = (frame - 1284) / 103;
    mayorPos = [lerp(2.4, 1.6, t), 0.28, lerp(-9.5, -10.8, t)];
    mayorRotY = -Math.PI * 0.35;
    mayorPose = 'wave';
  } else if (frame >= 1387 && frame < 1499) {
    mayorPose = 'talk';
    mayorRotY = -0.45;
  } else if (frame >= 1499 && frame < 1573) {
    mayorPose = 'idle';
    mayorRotY = -Math.PI * 0.6;
  } else if (frame >= 1573 && frame < 1681) {
    mayorPose = 'point';
    mayorRotY = -0.6;
  } else {
    mayorPos = [2.0, 0.28, -11.4];
    mayorPose = 'point';
    mayorRotY = -0.5;
  }

  // New excited shopper Maya (walks in during finale)
  const showMaya = frame >= 1914;
  let mayaPos: [number, number, number] = [0.2, 0.2, -3.0];
  const mayaRotY = Math.PI;
  let mayaPose: PoseName = 'walk';
  if (frame >= 1914 && frame < 2031) {
    const t = (frame - 1914) / 117;
    mayaPos = [lerp(0.2, 0.1, t), lerp(0.2, 0.28, t), lerp(-2.2, -8.0, t)];
    mayaPose = 'walk';
  } else if (frame >= 2031) {
    const t = (frame - 2031) / 139;
    mayaPos = [0.1, 0.28, lerp(-8.0, -12.0, t)];
    mayaPose = t < 0.7 ? 'walk' : 'wave';
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#0f172a'}}>
      <Audio src={staticFile('audio/opposite-money.wav')} />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        gl={{antialias: false, powerPreference: 'high-performance'}}
        camera={{position: cam.pos, fov: cam.fov, near: 0.1, far: 250}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {/* Always render the full 3D street + walk-in 3D corner shop seamlessly */}
        <RobloxTown mood="day" showLawBillboard={false} hideSigns={true} hideCityHall={true} />
        <WalkInShop position={[0, 0.2, -11.5]} receiptAlert={receiptAlert} />

        {showLeo && (
          <group>
            <RobloxSeedCharacter
              outfit="Casual_Bacon_Jacket"
              hair="Bacon_Brown"
              face={leoFace}
              skinColor="#D9A173"
              pose={leoPose}
              position={leoPos}
              rotation={[0, leoRotY, 0]}
            />
            {frame >= 125 && frame < 656 && (
              <CashStackProp position={[leoPos[0] + 0.6, leoPos[1] + 2.0, leoPos[2] - 0.3]} />
            )}
          </group>
        )}

        {showChloe && (
          <group>
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Blonde_Bob"
              face="bigSmile"
              skinColor="#F2CCA8"
              pose={chloePose}
              position={chloePos}
              rotation={[0, chloeRotY, 0]}
            />
            {frame < 360 && (
              <CashStackProp position={[chloePos[0] + 0.5, chloePos[1] + 2.0, chloePos[2] - 0.3]} />
            )}
          </group>
        )}

        {showCashier && (
          <group>
            <RobloxSeedCharacter
              outfit="Office_RedTie"
              hair="Blonde"
              face={cashierFace}
              skinColor="#E6B891"
              pose={cashierPose}
              position={cashierPos}
              rotation={[0, cashierRotY, 0]}
            />
            {frame < 991 && (
              <CashStackProp position={[cashierPos[0] - 0.4, cashierPos[1] + 2.1, cashierPos[2] + 0.8]} />
            )}
          </group>
        )}

        {showAlex && (
          <group>
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Brown_Floof"
              face={alexFace}
              skinColor="#F2CCA8"
              pose={alexPose}
              position={alexPos}
              rotation={[0, alexRotY, 0]}
            />
            {((frame >= 864 && frame < 1109) || frame >= 1792) && (
              <CashStackProp position={[alexPos[0] + 0.5, alexPos[1] + 2.05, alexPos[2] + 0.6]} />
            )}
          </group>
        )}

        {showMayor && (
          <RobloxSeedCharacter
            outfit="Mayor_Tuxedo"
            hair="Blonde_Bob"
            face={mayorFace}
            skinColor="#E6B891"
            pose={mayorPose}
            position={mayorPos}
            rotation={[0, mayorRotY, 0]}
          />
        )}

        {showMaya && (
          <RobloxSeedCharacter
            outfit="Teacher_Suspenders"
            hair="Cute_Girl"
            face="bigSmile"
            skinColor="#F2CCA8"
            pose={mayaPose}
            position={mayaPos}
            rotation={[0, mayaRotY, 0]}
          />
        )}
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
