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
import cuesData from '../data/mystery-door-cues.json';
import {RobloxTown} from '../scene/RobloxTown';
import {HouseHallway, TomorrowRoom} from '../locations/MysteryDoorHouse';
import {RobloxSeedCharacter} from '../components/RobloxSeedCharacter';
import {ShortsHUD, type CaptionCue} from '../components/ShortsHUD';
import type {FaceId} from '../assets/catalog';
import type {PoseName} from '../animation/poses';

export const MYSTERY_DOOR_DURATION = cuesData.durationInFrames;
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
 * 68.5-second (2056 frames @ 30fps) 9:16 1080x1920 3D Roblox Short: "The Mystery Door"
 */
export const MysteryDoorShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const isExterior = frame < 118;
  const isHallway = (frame >= 118 && frame < 525) || frame >= 1839;
  const isTomorrowRoom = frame >= 525 && frame < 1839;

  let cam: ShotCamera = {pos: [0, 4.2, 6.5], lookAt: [0, 3.0, -6.5], fov: 48};

  if (frame < 118) {
    // 1. hook_1 (0..118): Night town wide push-in toward Alex's house
    const t = frame / 118;
    cam = {
      pos: [lerp(-2.5, 0.5, t), lerp(6.2, 4.4, t), lerp(7.5, 1.5, t)],
      lookAt: [0, 3.4, -8.5],
      fov: 52,
    };
  } else if (frame < 223) {
    // 2. hook_2 (118..223): Hallway blank wall + clock + lamp
    const t = (frame - 118) / 105;
    cam = {
      pos: [lerp(-1.5, -0.4, t), lerp(4.0, 3.7, t), lerp(4.8, 2.5, t)],
      lookAt: [0, 2.8, -7.0],
      fov: 54,
    };
  } else if (frame < 333) {
    // 3. hook_3 (223..333): Glowing red door materializes!
    const t = (frame - 223) / 110;
    cam = {
      pos: [lerp(0.8, -0.3, t), lerp(3.8, 3.5, t), lerp(3.6, 1.2, t)],
      lookAt: [0, 2.8, -7.0],
      fov: 52,
    };
  } else if (frame < 407) {
    // 4. world_1 (333..407): ACTIVE SPEAKER — Alex MCU
    const t = (frame - 333) / 74;
    cam = {
      pos: [lerp(-0.5, 0.4, t), 3.6, lerp(4.8, 4.0, t)],
      lookAt: [0, 3.2, -2.5],
      fov: 46,
    };
  } else if (frame < 525) {
    // 5. world_2 (407..525): Alex walks up & swings red door open
    const t = (frame - 407) / 118;
    cam = {
      pos: [lerp(2.2, 1.1, t), lerp(3.8, 3.5, t), lerp(3.2, 0.0, t)],
      lookAt: [0, 2.8, -6.8],
      fov: 52,
    };
  } else if (frame < 626) {
    // 6. world_3 (525..626): Dark futuristic chamber reveal
    const t = (frame - 525) / 101;
    cam = {
      pos: [lerp(-1.4, 0.8, t), lerp(4.5, 4.8, t), lerp(5.5, 7.2, t)],
      lookAt: [0, 3.3, -6.8],
      fov: 60,
    };
  } else if (frame < 730) {
    // 7. world_4 (626..730): All 3 giant glowing screens playing tomorrow's events
    const t = (frame - 626) / 104;
    cam = {
      pos: [lerp(1.0, -1.0, t), lerp(5.0, 4.5, t), lerp(8.2, 5.8, t)],
      lookAt: [0, 3.4, -6.8],
      fov: 62,
    };
  } else if (frame < 848) {
    // 8. stakes_1 (730..848): Screen 1 (Morning coffee spill)
    const t = (frame - 730) / 118;
    cam = {
      pos: [lerp(-2.8, -3.6, t), 3.6, lerp(1.0, -0.5, t)],
      lookAt: [-5.8, 3.4, -6.2],
      fov: 48,
    };
  } else if (frame < 968) {
    // 9. stakes_2 (848..968): Screen 2 (Noon soccer ball smash)
    const t = (frame - 848) / 120;
    cam = {
      pos: [lerp(2.8, 3.6, t), 3.6, lerp(1.0, -0.5, t)],
      lookAt: [5.8, 3.4, -6.2],
      fov: 48,
    };
  } else if (frame < 1063) {
    // 10. stakes_3 (968..1063): ACTIVE SPEAKER — Alex MCU excited
    const t = (frame - 968) / 95;
    cam = {
      pos: [lerp(0.5, -0.4, t), 3.6, lerp(4.6, 3.8, t)],
      lookAt: [0, 3.2, -2.5],
      fov: 46,
    };
  } else if (frame < 1166) {
    // 11. stakes_4 (1063..1166): Center Screen 3 powers on
    const t = (frame - 1063) / 103;
    cam = {
      pos: [lerp(-1.2, 0.0, t), lerp(4.4, 3.9, t), lerp(4.5, 1.8, t)],
      lookAt: [0, 3.6, -8.0],
      fov: 54,
    };
  } else if (frame < 1279) {
    // 12. climax_1 (1166..1279): Tight push-in on Screen 3 crimson warning
    const t = (frame - 1166) / 113;
    cam = {
      pos: [lerp(0.0, 0.4, t), lerp(3.9, 3.7, t), lerp(1.8, -0.2, t)],
      lookAt: [0, 3.6, -8.2],
      fov: 50,
    };
  } else if (frame < 1377) {
    // 13. climax_2 (1279..1377): Alex stepping closer, jaw dropped
    const t = (frame - 1279) / 98;
    cam = {
      pos: [lerp(-2.2, -1.4, t), 3.6, lerp(3.4, 2.3, t)],
      lookAt: [0, 3.2, -2.8],
      fov: 46,
    };
  } else if (frame < 1483) {
    // 14. twist_1 (1377..1483): Inside Screen 3 — Future Alex in exact same hallway
    const t = (frame - 1377) / 106;
    cam = {
      pos: [lerp(0.8, -0.3, t), 3.8, lerp(0.5, -2.0, t)],
      lookAt: [0, 3.1, -11.5],
      fov: 52,
    };
  } else if (frame < 1571) {
    // 15. twist_2 (1483..1571): Future Alex + tomorrow's glowing red door
    const t = (frame - 1483) / 88;
    cam = {
      pos: [lerp(-0.4, 0.6, t), 3.6, lerp(-2.2, -4.0, t)],
      lookAt: [0, 2.9, -12.6],
      fov: 48,
    };
  } else if (frame < 1648) {
    // 16. twist_3 (1571..1648): ACTIVE SPEAKER — Alex MCU panicking
    const t = (frame - 1571) / 77;
    cam = {
      pos: [lerp(-0.5, 0.5, t), 3.6, lerp(4.6, 3.8, t)],
      lookAt: [0, 3.2, -2.5],
      fov: 46,
    };
  } else if (frame < 1743) {
    // 17. twist_4 (1648..1743): Future Alex grabs handle & swings tomorrow's door open
    const t = (frame - 1648) / 95;
    cam = {
      pos: [lerp(0.4, -0.2, t), 3.6, lerp(-3.0, -5.0, t)],
      lookAt: [0, 2.9, -12.8],
      fov: 48,
    };
  } else if (frame < 1839) {
    // 18. twist_5 (1743..1839): Second Alex stares back through the doorway in terror
    const t = (frame - 1743) / 96;
    cam = {
      pos: [0, lerp(3.6, 3.4, t), lerp(-4.5, -6.4, t)],
      lookAt: [0, 3.1, -13.0],
      fov: 45,
    };
  } else if (frame < 1936) {
    // 19. finale_1 (1839..1936): Door slams shut behind Alex!
    const t = (frame - 1839) / 97;
    cam = {
      pos: [lerp(0.8, -0.4, t), 3.6, lerp(2.2, 4.0, t)],
      lookAt: [0, 2.9, -5.2],
      fov: 52,
    };
  } else {
    // 20. finale_2 (1936..2056): Pull-back in crimson loop lighting — trapped forever
    const t = (frame - 1936) / Math.max(1, MYSTERY_DOOR_DURATION - 1936);
    cam = {
      pos: [lerp(-0.4, 0.6, t), lerp(3.6, 4.5, t), lerp(4.0, 5.8, t)],
      lookAt: [0, 3.0, -4.5],
      fov: 55,
    };
  }

  // Dynamic prop & character states
  const doorAppear =
    frame < 223 ? 0 : frame < 333 ? Math.min(1, (frame - 223) / 35) : 1;
  const doorOpen =
    frame >= 407 && frame < 525
      ? Math.min(1, (frame - 430) / 55)
      : frame >= 1839 && frame < 1936
      ? Math.max(0, 1 - (frame - 1839) / 22)
      : 0;

  let alexPos: [number, number, number] = [-2.8, 0.1, -3.8];
  let alexRot: [number, number, number] = [0, 0.5, 0];
  let alexPose: PoseName = 'idle';
  let alexFace: FaceId = 'confused';

  if (frame >= 118 && frame < 333) {
    alexPos = [-2.8, 0.1, -3.8];
    alexRot = [0, Math.PI - 0.55, 0];
    alexPose = frame < 223 ? 'idle' : 'shocked';
    alexFace = frame < 223 ? 'confused' : 'woah';
  } else if (frame >= 333 && frame < 407) {
    alexPos = [0, 0.1, -2.5];
    alexRot = [0, 0.1, 0];
    alexPose = 'talk';
    alexFace = 'confused';
  } else if (frame >= 407 && frame < 525) {
    const walkT = Math.min(1, (frame - 407) / 60);
    alexPos = [0, 0.1, lerp(-2.5, -5.4, walkT)];
    alexRot = [0, Math.PI, 0];
    alexPose = walkT < 0.7 ? 'walk' : 'point';
    alexFace = 'woah';
  } else if (frame >= 525 && frame < 730) {
    alexPos = [-2.6, 0.05, -2.0];
    alexRot = [0, Math.PI - 0.45, 0];
    alexPose = 'shocked';
    alexFace = 'woah';
  } else if (frame >= 730 && frame < 968) {
    alexPos = [0, 0.05, -2.4];
    alexRot = [0, Math.PI, 0];
    alexPose = 'idle';
    alexFace = 'woah';
  } else if (frame >= 968 && frame < 1063) {
    alexPos = [0, 0.05, -2.5];
    alexRot = [0, 0, 0];
    alexPose = 'point';
    alexFace = 'bigSmile';
  } else if (frame >= 1063 && frame < 1377) {
    alexPos = [0, 0.05, -2.8];
    alexRot = [0, Math.PI - 0.3, 0];
    alexPose = 'shocked';
    alexFace = 'ohMy';
  } else if (frame >= 1571 && frame < 1648) {
    alexPos = [0, 0.05, -2.5];
    alexRot = [0, 0, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  } else if (frame >= 1839) {
    alexPos = [0, 0.1, -2.8];
    alexRot = [0, 0.15, 0];
    alexPose = 'shocked';
    alexFace = 'scared';
  }

  const coffeeProgress = frame >= 730 ? ((frame - 730) % 118) / 118 : 0.3;
  const soccerProgress = frame >= 848 ? ((frame - 848) % 120) / 120 : 0.4;
  const tomorrowDoorOpen = frame >= 1648 ? Math.min(1, (frame - 1665) / 50) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#020617'}}>
      <Audio src={staticFile('audio/mystery-door.wav')} />
      <Audio src={staticFile('song/TEMPOREX - Numbers-(147k).mp3')} volume={0.14} loop />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={0.75}
        camera={{fov: 48, near: 0.1, far: 280, position: [0, 4.2, 6.5]}}
      >
        <CameraController pos={cam.pos} lookAt={cam.lookAt} fov={cam.fov} />

        {isExterior && (
          <RobloxTown mood="night" showLawBillboard={false} hideSigns={true} />
        )}

        {isHallway && (
          <>
            <HouseHallway
              doorOpen={doorOpen}
              doorAppear={doorAppear}
              loopAlert={frame >= 1839}
            />
            <RobloxSeedCharacter
              outfit="Casual_GreyHoodie"
              hair="Brown_Floof"
              face={alexFace}
              skinColor="#F2CCA8"
              pose={alexPose}
              position={alexPos}
              rotation={alexRot}
            />
          </>
        )}

        {isTomorrowRoom && (
          <>
            <TomorrowRoom
              screen3Active={frame >= 1063}
              coffeeProgress={coffeeProgress}
              soccerProgress={soccerProgress}
              tomorrowDoorOpen={tomorrowDoorOpen}
            >
              {/* Future Alex inside Screen 3's 3D mirror hallway */}
              {frame >= 1377 && (
                <RobloxSeedCharacter
                  outfit="Casual_GreyHoodie"
                  hair="Brown_Floof"
                  face={frame >= 1743 ? 'scared' : 'confused'}
                  skinColor="#F2CCA8"
                  pose={frame >= 1743 ? 'shocked' : 'point'}
                  position={[0, 0.05, -5.2]}
                  rotation={[0, frame >= 1743 ? 0 : Math.PI - 0.55, 0]}
                  phaseOffset={0.4}
                />
              )}
            </TomorrowRoom>

            {/* Present Alex in Tomorrow Room */}
            {(frame < 1377 || (frame >= 1571 && frame < 1648)) && (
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

      {/* Clean word-by-word captions ONLY */}
      <ShortsHUD captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
