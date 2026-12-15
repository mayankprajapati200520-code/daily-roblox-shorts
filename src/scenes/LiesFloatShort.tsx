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
import cuesData from '../data/lies-float-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {NoiseMaterial} from '../materials/robloxMaterials';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const LIES_FLOAT_DURATION = cuesData.durationInFrames;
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

/** 3D Scooter prop (intact or snapped in two at stakes_2+) */
const ScooterProp: React.FC<{position: [number, number, number]; broken: boolean}> = ({
  position,
  broken,
}) => (
  <group position={position}>
    {/* Deck */}
    <mesh position={[broken ? -0.35 : 0, 0.14, 0]} rotation={[0, 0, broken ? 0.25 : 0]}>
      <boxGeometry args={[1.1, 0.08, 0.28]} />
      <meshStandardMaterial color="#ef4444" roughness={0.35} />
    </mesh>
    {/* Stem & handlebars */}
    <group position={[broken ? 0.45 : 0.45, 0.14, 0]} rotation={[0, 0, broken ? -0.85 : 0]}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.3, 8]} />
        <NoiseMaterial kind="metal" color="#94a3b8" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.65, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
    </group>
    {/* Wheels */}
    <mesh position={[-0.45, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.08, 12]} />
      <meshStandardMaterial color="#0f172a" roughness={0.6} />
    </mesh>
    <mesh position={[0.45, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.08, 12]} />
      <meshStandardMaterial color="#0f172a" roughness={0.6} />
    </mesh>
  </group>
);

/** Heavy iron ankle weights strapped to the Mayor (visible when zoomed or wide) */
const IronAnkleWeights: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[-0.45, 0.35, 0]}>
      <cylinderGeometry args={[0.32, 0.36, 0.45, 12]} />
      <NoiseMaterial kind="metal" color="#334155" metalness={0.85} roughness={0.35} />
    </mesh>
    <mesh position={[0.45, 0.35, 0]}>
      <cylinderGeometry args={[0.32, 0.36, 0.45, 12]} />
      <NoiseMaterial kind="metal" color="#334155" metalness={0.85} roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.06, 0.06, 0.9, 8]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
    </mesh>
  </group>
);

/**
 * 57.71-second (1732 frames @ 30fps) 9:16 1080x1920 3D Roblox Short:
 * "In This Town, Every Lie Makes You Float"
 *
 * Full-body 3D framing (zero cropped heads/faces), active-speaker hard cuts,
 * continuous floating physics & 3D town action.
 */
export const LiesFloatShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // --- DYNAMIC CHARACTER POSITIONS ---
  // Chloe: floats up when she tells a white lie in world_1
  let chloeY = 0.2;
  if (frame >= 190 && frame < 270) {
    const t = (frame - 190) / 80;
    chloeY = lerp(0.2, 3.8, t);
  } else if (frame >= 270 && frame < 462) {
    chloeY = 3.8 + Math.sin(frame * 0.12) * 0.25;
  }

  // Alex: on sidewalk until stakes_4, rockets into sky at climax_1, drops back at finale_1!
  let alexPos: [number, number, number] = [-1.4, 0.2, -5.6];
  let alexRotY = 0.25;
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'bigSmile';

  if (frame < 462) {
    alexPos = [-3.6, 0.2, -5.8];
    alexRotY = 0.35;
    alexPose = 'idle';
    alexFace = 'neutral';
  } else if (frame < 556) {
    const t = (frame - 462) / 94;
    alexPos = [lerp(-2.5, -1.2, t), 0.2, -5.8];
    alexRotY = 0.2;
    alexPose = 'walk';
    alexFace = 'bigSmile';
  } else if (frame < 675) {
    alexPos = [-1.2, 0.2, -5.8];
    alexRotY = 0.4;
    alexPose = 'shocked';
    alexFace = 'ohMy';
  } else if (frame < 749) {
    alexPos = [-1.4, 0.2, -5.8];
    alexRotY = Math.PI * 0.42; // facing Leo at +1.4
    alexPose = 'idle';
    alexFace = 'scared';
  } else if (frame < 820) {
    alexPos = [-1.4, 0.2, -5.8];
    alexRotY = 0.3;
    alexPose = 'talk';
    alexFace = 'woah';
  } else if (frame < 931) {
    const t = (frame - 820) / 111;
    alexPos = [-1.2, lerp(0.2, 9.5, t), -5.8];
    alexRotY = 0.15;
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame < 1010) {
    alexPos = [-1.2, 9.5 + Math.sin(frame * 0.15) * 0.2, -5.8];
    alexRotY = 0.1;
    alexPose = 'talk';
    alexFace = 'crying';
  } else if (frame < 1394) {
    alexPos = [-1.4, 9.5 + Math.sin(frame * 0.12) * 0.2, -5.8];
    alexRotY = 0.25;
    alexPose = frame >= 1220 && frame < 1311 ? 'talk' : 'point';
    alexFace = frame >= 1220 && frame < 1311 ? 'woah' : 'ohMy';
  } else if (frame < 1510) {
    alexPos = [-1.4, 9.5, -5.8];
    alexRotY = 0.25;
    alexPose = 'shocked';
    alexFace = 'woah';
  } else if (frame < 1594) {
    const t = (frame - 1510) / 84;
    alexPos = [-1.4, lerp(9.5, 0.2, t), -5.8];
    alexRotY = 0.4;
    alexPose = 'talk';
    alexFace = 'tired';
  } else {
    alexPos = [-1.4, 0.2, -5.8];
    alexRotY = 0.35;
    alexPose = 'wave';
    alexFace = 'bigSmile';
  }

  // Mayor: on street with heavy iron ankle weights until twist_4, then rockets into the clouds!
  let mayorPos: [number, number, number] = [0.2, 0.2, -6.2];
  let mayorRotY = 0;
  let mayorPose: PoseName = 'idle';
  let mayorFace: FaceId = 'smug';

  if (frame < 378) {
    mayorPos = [3.6, 0.2, -6.2];
    mayorRotY = -0.2;
  } else if (frame < 462) {
    mayorPos = [0.4, 0.2, -6.0];
    mayorRotY = 0.05;
    mayorPose = 'talk';
    mayorFace = 'smug';
  } else if (frame < 1010) {
    mayorPos = [4.5, 0.2, -6.2];
  } else if (frame < 1394) {
    mayorPos = [1.4, 0.2, -6.0];
    mayorRotY = -0.25;
    mayorPose = frame >= 1010 && frame < 1099 ? 'point' : frame >= 1311 ? 'talk' : 'idle';
    mayorFace = frame >= 1311 ? 'angry' : 'smug';
  } else if (frame < 1594) {
    const t = (frame - 1394) / 116;
    mayorPos = [1.4, lerp(0.2, 16.0, Math.min(1, t)), -6.0];
    mayorRotY = -0.15;
    mayorPose = 'shocked';
    mayorFace = 'scared';
  } else {
    const t = (frame - 1594) / 138;
    mayorPos = [1.8, lerp(16.0, 26.0, t), -6.0];
    mayorPose = 'shocked';
    mayorFace = 'crying';
  }

  // Leo (Alex's best friend with broken scooter)
  const leoPos: [number, number, number] = [1.6, 0.2, -5.6];
  const leoRotY = -Math.PI * 0.42;
  const leoFace: FaceId = frame < 675 ? 'bigSmile' : frame < 1510 ? 'angry' : 'bigSmile';
  const leoPose: PoseName =
    frame >= 675 && frame < 749 ? 'talk' : frame >= 1594 ? 'wave' : 'idle';

  // --- CAMERA SHOTS (18 HARD CUTS, ALL FULL-BODY FRAMED!) ---
  let cam: ShotCamera = {pos: [-2.8, 4.4, 5.8], lookAt: [0, 2.8, -6.0], fov: 62};

  if (frame < 93) {
    // 1. hook_1: Wide sunny 3D street, Chloe & background citizen starting to float
    const t = frame / 93;
    cam = {
      pos: [lerp(-3.0, 1.2, t), lerp(4.6, 4.2, t), lerp(5.8, 3.8, t)],
      lookAt: [0, 3.0, -6.0],
      fov: 62,
    };
  } else if (frame < 190) {
    // 2. hook_2: Sidewalk full-body view as citizen lifts off concrete
    const t = (frame - 93) / 97;
    cam = {
      pos: [lerp(3.2, 1.8, t), lerp(3.6, 4.0, t), lerp(2.2, 1.2, t)],
      lookAt: [0.2, 2.8, -5.8],
      fov: 60,
    };
  } else if (frame < 270) {
    // 3. world_1: Active speaker = Chloe floating up!
    const t = (frame - 190) / 80;
    cam = {
      pos: [lerp(-2.2, -1.6, t), lerp(3.2, 5.2, t), lerp(1.5, 1.8, t)],
      lookAt: [-0.2, chloeY + 2.3, -5.8],
      fov: 60,
    };
  } else if (frame < 378) {
    // 4. world_2: Wide street view showing Chloe floating near streetlight
    const t = (frame - 270) / 108;
    cam = {
      pos: [lerp(3.4, 2.2, t), lerp(4.4, 4.8, t), lerp(4.2, 3.0, t)],
      lookAt: [-0.2, 4.2, -5.8],
      fov: 62,
    };
  } else if (frame < 462) {
    // 5. world_3: Active speaker = Mayor planted on sidewalk (full body + boots visible!)
    const t = (frame - 378) / 84;
    cam = {
      pos: [lerp(1.4, 0.8, t), lerp(3.0, 2.9, t), lerp(1.8, 1.2, t)],
      lookAt: [0.4, 2.4, -6.0],
      fov: 60,
    };
  } else if (frame < 556) {
    // 6. stakes_1: Alex walking happily down the 3D sidewalk
    const t = (frame - 462) / 94;
    cam = {
      pos: [lerp(-3.8, -2.4, t), lerp(3.2, 3.1, t), lerp(1.8, 1.4, t)],
      lookAt: [alexPos[0], 2.4, -5.8],
      fov: 60,
    };
  } else if (frame < 675) {
    // 7. stakes_2: Alex & snapped 3D scooter on sidewalk
    const t = (frame - 556) / 119;
    cam = {
      pos: [lerp(2.2, 1.2, t), lerp(3.2, 2.8, t), lerp(1.8, 1.0, t)],
      lookAt: [-0.2, 1.9, -5.8],
      fov: 62,
    };
  } else if (frame < 749) {
    // 8. stakes_3: Active speaker = Leo confronting Alex (full body!)
    const t = (frame - 675) / 74;
    cam = {
      pos: [lerp(-1.2, -0.6, t), lerp(3.1, 3.0, t), lerp(1.8, 1.2, t)],
      lookAt: [1.5, 2.4, -5.6],
      fov: 60,
    };
  } else if (frame < 820) {
    // 9. stakes_4: Active speaker = Alex telling the giant dragon lie (full body!)
    const t = (frame - 749) / 71;
    cam = {
      pos: [lerp(1.4, 0.8, t), lerp(3.1, 3.0, t), lerp(1.8, 1.2, t)],
      lookAt: [-1.4, 2.4, -5.8],
      fov: 60,
    };
  } else if (frame < 931) {
    // 10. climax_1: Camera tilts & rises with Alex rocketing 20ft into the sky!
    cam = {
      pos: [1.6, alexPos[1] + 2.8, 3.2],
      lookAt: [-1.2, alexPos[1] + 2.3, -5.8],
      fov: 62,
    };
  } else if (frame < 1010) {
    // 11. climax_2: Active speaker = Alex floating high above City Hall!
    const t = (frame - 931) / 79;
    cam = {
      pos: [lerp(1.4, 0.8, t), alexPos[1] + 2.8, lerp(2.2, 1.5, t)],
      lookAt: [-1.2, alexPos[1] + 2.3, -5.8],
      fov: 60,
    };
  } else if (frame < 1099) {
    // 12. climax_3: Active speaker = Mayor on sidewalk pointing up (full body + ankle weights!)
    const t = (frame - 1010) / 89;
    cam = {
      pos: [lerp(-1.2, -0.6, t), lerp(3.0, 2.9, t), lerp(1.8, 1.2, t)],
      lookAt: [1.4, 2.3, -6.0],
      fov: 60,
    };
  } else if (frame < 1220) {
    // 13. twist_1: High-to-low angle looking down at Mayor's iron ankle weights!
    const t = (frame - 1099) / 121;
    cam = {
      pos: [lerp(-0.4, 0.4, t), lerp(5.5, 2.4, t), lerp(1.6, 0.4, t)],
      lookAt: [1.4, lerp(2.0, 1.1, t), -6.0],
      fov: 58,
    };
  } else if (frame < 1311) {
    // 14. twist_2: Active speaker = Alex floating in sky calling out the Mayor
    const t = (frame - 1220) / 91;
    cam = {
      pos: [lerp(1.4, 0.8, t), alexPos[1] + 2.8, lerp(2.2, 1.5, t)],
      lookAt: [-1.4, alexPos[1] + 2.3, -5.8],
      fov: 60,
    };
  } else if (frame < 1394) {
    // 15. twist_3: Active speaker = Mayor lying ("Those are NOT weights!")
    const t = (frame - 1311) / 83;
    cam = {
      pos: [lerp(-1.0, -0.5, t), lerp(2.9, 2.8, t), lerp(1.6, 1.0, t)],
      lookAt: [1.4, 2.3, -6.0],
      fov: 60,
    };
  } else if (frame < 1510) {
    // 16. twist_4: Mayor's ankle chains SNAP and he launches past the rooftops!
    cam = {
      pos: [-1.6, mayorPos[1] + 2.8, 3.6],
      lookAt: [1.4, mayorPos[1] + 2.3, -6.0],
      fov: 62,
    };
  } else if (frame < 1594) {
    // 17. finale_1: Active speaker = Alex confessing the truth & dropping safely down!
    cam = {
      pos: [1.8, alexPos[1] + 2.8, 2.4],
      lookAt: [-1.2, alexPos[1] + 2.3, -5.8],
      fov: 62,
    };
  } else {
    // 18. finale_2: Wide finale — Alex & Leo waving on sidewalk while Mayor floats into clouds!
    const t = (frame - 1594) / 138;
    cam = {
      pos: [lerp(-2.2, -3.0, t), lerp(3.6, 5.2, t), lerp(4.2, 7.0, t)],
      lookAt: [0.2, lerp(3.2, 6.0, t), -5.8],
      fov: 64,
    };
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#38bdf8'}}>
      <Audio src={staticFile('audio/lies-float.wav')} />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.5}
        gl={{antialias: false, powerPreference: 'high-performance'}}
        camera={{position: cam.pos, fov: cam.fov, near: 0.1, far: 250}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        <RobloxTown mood="day" showLawBillboard={false} hideSigns={true} />

        {/* 3D Scooter on sidewalk (intact until stakes_2, snapped afterward) */}
        {frame >= 462 && (
          <ScooterProp position={[0.2, 0.2, -5.4]} broken={frame >= 556} />
        )}

        {/* Chloe (floating on white lie in hook & world) */}
        {frame < 462 && (
          <group>
            <RobloxSeedCharacter
              outfit="School_Cardigan"
              hair="Cute_Girl"
              face={frame >= 190 ? 'ohMy' : 'bigSmile'}
              skinColor="#F2CCA8"
              pose={frame >= 190 && frame < 270 ? 'talk' : frame >= 190 ? 'shocked' : 'walk'}
              position={[frame >= 270 ? -2.8 : -0.2, chloeY, -5.8]}
              rotation={[0, 0.15, 0]}
            />
            {frame >= 270 && (
              <mesh position={[frame >= 270 ? -2.8 : -0.2, chloeY * 0.5, -5.8]}>
                <cylinderGeometry args={[0.04, 0.04, chloeY, 6]} />
                <meshStandardMaterial color="#b45309" roughness={0.8} />
              </mesh>
            )}
          </group>
        )}

        {/* Alex */}
        <RobloxSeedCharacter
          outfit="Casual_GreyHoodie"
          hair="Brown_Floof"
          face={alexFace}
          skinColor="#F2CCA8"
          pose={alexPose}
          position={alexPos}
          rotation={[0, alexRotY, 0]}
        />

        {/* Leo */}
        {(frame >= 675 && frame < 820) || frame >= 1510 ? (
          <RobloxSeedCharacter
            outfit="Casual_Bacon_Jacket"
            hair="Bacon_Brown"
            face={leoFace}
            skinColor="#D9A173"
            pose={leoPose}
            position={leoPos}
            rotation={[0, leoRotY, 0]}
          />
        ) : null}

        {/* Mayor + Iron Ankle Weights (weights snap off at frame 1394!) */}
        <group>
          <RobloxSeedCharacter
            outfit="Mayor_Tuxedo"
            hair="Blonde_Bob"
            face={mayorFace}
            skinColor="#E6B891"
            pose={mayorPose}
            position={mayorPos}
            rotation={[0, mayorRotY, 0]}
          />
          {frame < 1394 ? (
            <IronAnkleWeights position={mayorPos} />
          ) : (
            <IronAnkleWeights position={[1.4, 0.2, -6.0]} />
          )}
        </group>
      </ThreeCanvas>

      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
