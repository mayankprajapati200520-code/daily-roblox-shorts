import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

export interface HouseHallwayProps {
  /** 0 = closed, 1 = wide open */
  doorOpen?: number;
  /** 0 = invisible/fading in, 1 = full glowing mystery door */
  doorAppear?: number;
  /** Subtle red alarm pulse when slammed shut */
  loopAlert?: boolean;
}

/**
 * Reusable 3D House Hallway (`src/locations/MysteryDoorHouse.tsx`).
 * Hardwood floor, stucco walls, grandfather clock, framed geometric art,
 * hallway table with warm lamp, and the glowing Mystery Red Door.
 */
export const HouseHallway: React.FC<HouseHallwayProps> = ({
  doorOpen = 0,
  doorAppear = 1,
  loopAlert = false,
}) => {
  const frame = useCurrentFrame();
  const pendulumAngle = Math.sin(frame * 0.14) * 0.22;
  const doorAngle = -Math.max(0, Math.min(1, doorOpen)) * 1.42;
  const portalPulse = 1.6 + Math.sin(frame * 0.22) * 0.55;
  const alertPulse = loopAlert ? 1.2 + Math.sin(frame * 0.45) * 0.8 : 0;

  return (
    <group>
      <ambientLight intensity={loopAlert ? 0.45 : 0.65} color="#cbd5e1" />
      <directionalLight position={[4, 12, 8]} intensity={1.1} color="#fff1d6" castShadow />
      {loopAlert && (
        <pointLight position={[0, 5.5, -2]} color="#ef4444" intensity={18 + alertPulse * 8} distance={18} />
      )}

      {/* Hardwood floor */}
      <mesh position={[0, 0, -1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="wood" color="#6b4423" repeat={[6, 8]} bumpScale={0.1} roughness={0.74} />
      </mesh>

      {/* Cozy woven hallway runner rug */}
      <mesh position={[0, 0.04, -1.5]} receiveShadow>
        <boxGeometry args={[4.4, 0.06, 9.5]} />
        <NoiseMaterial kind="stucco" color="#7f1d1d" repeat={[3, 6]} bumpScale={0.12} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.05, -1.5]}>
        <boxGeometry args={[3.8, 0.06, 8.9]} />
        <NoiseMaterial kind="stucco" color="#991b1b" repeat={[3, 6]} bumpScale={0.1} roughness={0.9} />
      </mesh>

      {/* Back wall (with doorway opening framing at z = -7.2) */}
      <mesh position={[-5.2, 5.0, -7.2]} receiveShadow>
        <boxGeometry args={[7.6, 10.0, 0.5]} />
        <NoiseMaterial kind="stucco" color="#e2d9c8" repeat={[4, 4]} bumpScale={0.09} roughness={0.86} />
      </mesh>
      <mesh position={[5.2, 5.0, -7.2]} receiveShadow>
        <boxGeometry args={[7.6, 10.0, 0.5]} />
        <NoiseMaterial kind="stucco" color="#e2d9c8" repeat={[4, 4]} bumpScale={0.09} roughness={0.86} />
      </mesh>
      <mesh position={[0, 7.6, -7.2]} receiveShadow>
        <boxGeometry args={[3.0, 4.8, 0.5]} />
        <NoiseMaterial kind="stucco" color="#e2d9c8" repeat={[2, 2]} bumpScale={0.09} roughness={0.86} />
      </mesh>

      {/* Left & right hallway walls */}
      <mesh position={[-8.8, 5.0, -1]} receiveShadow>
        <boxGeometry args={[0.5, 10.0, 22]} />
        <NoiseMaterial kind="stucco" color="#d6cbb8" repeat={[8, 4]} bumpScale={0.09} roughness={0.86} />
      </mesh>
      <mesh position={[8.8, 5.0, -1]} receiveShadow>
        <boxGeometry args={[0.5, 10.0, 22]} />
        <NoiseMaterial kind="stucco" color="#d6cbb8" repeat={[8, 4]} bumpScale={0.09} roughness={0.86} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 10.0, -1]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="stucco" color="#cbd5e1" repeat={[4, 4]} bumpScale={0.06} roughness={0.9} />
      </mesh>

      {/* Baseboard trim */}
      <mesh position={[-5.2, 0.3, -6.92]}>
        <boxGeometry args={[7.6, 0.6, 0.12]} />
        <NoiseMaterial kind="wood" color="#3e2723" repeat={[4, 1]} bumpScale={0.06} roughness={0.7} />
      </mesh>
      <mesh position={[5.2, 0.3, -6.92]}>
        <boxGeometry args={[7.6, 0.6, 0.12]} />
        <NoiseMaterial kind="wood" color="#3e2723" repeat={[4, 1]} bumpScale={0.06} roughness={0.7} />
      </mesh>

      {/* Grandfather clock on the left */}
      <group position={[-4.2, 0, -6.3]}>
        <mesh position={[0, 2.6, 0]} castShadow>
          <boxGeometry args={[1.4, 5.2, 0.9]} />
          <NoiseMaterial kind="wood" color="#4a2c18" repeat={[2, 4]} bumpScale={0.1} roughness={0.75} />
        </mesh>
        <mesh position={[0, 4.1, 0.46]}>
          <cylinderGeometry args={[0.45, 0.45, 0.08, 20]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.4} />
        </mesh>
        {/* Swinging brass pendulum */}
        <group position={[0, 2.8, 0.47]} rotation={[0, 0, pendulumAngle]}>
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 1.3, 8]} />
            <NoiseMaterial kind="metal" color="#eab308" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, -1.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.08, 14]} />
            <NoiseMaterial kind="metal" color="#facc15" metalness={0.88} roughness={0.22} />
          </mesh>
        </group>
      </group>

      {/* Hallway side table + warm lamp on the right */}
      <group position={[4.2, 0, -6.2]}>
        <mesh position={[0, 1.1, 0]} castShadow>
          <boxGeometry args={[1.8, 2.2, 1.0]} />
          <NoiseMaterial kind="wood" color="#5c3a21" repeat={[2, 2]} bumpScale={0.08} roughness={0.76} />
        </mesh>
        <mesh position={[0, 2.45, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.24, 0.5, 12]} />
          <NoiseMaterial kind="metal" color="#d97706" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 2.98, 0]}>
          <cylinderGeometry args={[0.38, 0.58, 0.65, 16]} />
          <NoiseMaterial kind="stucco" color="#fef08a" repeat={[1, 1]} bumpScale={0.04} roughness={0.5} />
        </mesh>
        <pointLight position={[0, 2.8, 0.4]} color="#fde68a" intensity={22} distance={14} />
      </group>

      {/* Framed geometric wall painting on right wall */}
      <group position={[8.5, 4.6, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[2.8, 2.2, 0.16]} />
          <NoiseMaterial kind="wood" color="#3e2723" repeat={[2, 2]} bumpScale={0.08} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <planeGeometry args={[2.4, 1.8]} />
          <NoiseMaterial kind="stucco" color="#1e3a8a" repeat={[2, 2]} bumpScale={0.05} roughness={0.6} />
        </mesh>
        <mesh position={[0.3, 0.1, 0.12]}>
          <circleGeometry args={[0.45, 20]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.4} />
        </mesh>
      </group>

      {/* Glowing Mystery Red Door at [0, 0, -7.0] */}
      <group position={[0, 0, -7.0]} scale={[doorAppear, doorAppear, 1]}>
        {/* Outer doorframe */}
        <mesh position={[-1.48, 2.6, 0.12]} castShadow>
          <boxGeometry args={[0.26, 5.2, 0.42]} />
          <NoiseMaterial kind="wood" color="#29180d" repeat={[1, 3]} bumpScale={0.08} roughness={0.7} />
        </mesh>
        <mesh position={[1.48, 2.6, 0.12]} castShadow>
          <boxGeometry args={[0.26, 5.2, 0.42]} />
          <NoiseMaterial kind="wood" color="#29180d" repeat={[1, 3]} bumpScale={0.08} roughness={0.7} />
        </mesh>
        <mesh position={[0, 5.28, 0.12]} castShadow>
          <boxGeometry args={[3.22, 0.28, 0.44]} />
          <NoiseMaterial kind="wood" color="#29180d" repeat={[2, 1]} bumpScale={0.08} roughness={0.7} />
        </mesh>

        {/* Glowing portal plane behind the door */}
        <mesh position={[0, 2.6, -0.05]}>
          <planeGeometry args={[2.7, 5.0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={doorOpen > 0.05 ? portalPulse * 1.4 : 0.4}
            roughness={0.2}
          />
        </mesh>
        {doorOpen > 0.05 && (
          <pointLight position={[0, 2.8, 0.8]} color="#22d3ee" intensity={28 * doorOpen} distance={14} />
        )}

        {/* Crimson rim glow around doorframe */}
        <pointLight position={[0, 3.0, 1.2]} color="#ef4444" intensity={12 * doorAppear} distance={10} />

        {/* Hinged Red Door Panel */}
        <group position={[-1.34, 0, 0.12]} rotation={[0, doorAngle, 0]}>
          <mesh position={[1.34, 2.6, 0]} castShadow>
            <boxGeometry args={[2.68, 5.05, 0.22]} />
            <NoiseMaterial kind="wood" color="#b91c1c" repeat={[2, 4]} bumpScale={0.09} roughness={0.55} />
          </mesh>
          {/* Decorative recessed door panels */}
          <mesh position={[1.34, 3.65, 0.12]}>
            <boxGeometry args={[1.8, 1.6, 0.06]} />
            <NoiseMaterial kind="wood" color="#991b1b" repeat={[1, 1]} bumpScale={0.06} roughness={0.6} />
          </mesh>
          <mesh position={[1.34, 1.45, 0.12]}>
            <boxGeometry args={[1.8, 1.6, 0.06]} />
            <NoiseMaterial kind="wood" color="#991b1b" repeat={[1, 1]} bumpScale={0.06} roughness={0.6} />
          </mesh>
          {/* Golden brass doorknob */}
          <mesh position={[2.32, 2.35, 0.18]}>
            <sphereGeometry args={[0.14, 14, 14]} />
            <NoiseMaterial kind="metal" color="#facc15" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export interface TomorrowRoomProps {
  /** Which screen is currently highlighted / active */
  screen3Active?: boolean;
  /** Progress for Screen 1 coffee spill (0..1) */
  coffeeProgress?: number;
  /** Progress for Screen 2 soccer ball smash (0..1) */
  soccerProgress?: number;
  /** Progress for Screen 3 tomorrow door opening (0..1) */
  tomorrowDoorOpen?: number;
  /** Children rendered inside Screen 3's 3D mirror hallway (Future Alex) */
  children?: React.ReactNode;
}

/**
 * Reusable 3D Hidden "Tomorrow Room" (`src/locations/MysteryDoorHouse.tsx`).
 * Dark obsidian/metal chamber with 3 giant 3D prophetic diorama screens:
 *  - Left Screen: Morning coffee spill
 *  - Right Screen: Noon soccer ball window smash
 *  - Center Giant Screen: Deep 3D mirror-hallway showing Tomorrow Night 11:59 PM
 */
export const TomorrowRoom: React.FC<TomorrowRoomProps> = ({
  screen3Active = false,
  coffeeProgress = 0.5,
  soccerProgress = 0.5,
  tomorrowDoorOpen = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const pulse = 1.2 + Math.sin(frame * 0.25) * 0.4;
  const mugTilt = Math.min(1.15, coffeeProgress * 1.4);
  const ballZ = -7.6 + soccerProgress * 2.4;
  const ballY = 2.9 + Math.sin(soccerProgress * Math.PI) * 0.9;
  const tomorrowDoorAngle = -Math.max(0, Math.min(1, tomorrowDoorOpen)) * 1.4;

  return (
    <group>
      <ambientLight intensity={0.45} color="#94a3b8" />
      <directionalLight position={[0, 14, 8]} intensity={0.95} color="#e2e8f0" castShadow />
      <pointLight position={[0, 6.5, -2]} color="#38bdf8" intensity={24} distance={20} />

      {/* Dark slate floor */}
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 26]} />
        <NoiseMaterial kind="concrete" color="#1e293b" repeat={[8, 8]} bumpScale={0.12} roughness={0.85} />
      </mesh>

      {/* Glowing cyan floor guide strips */}
      {[-3.2, 3.2].map((x) => (
        <mesh key={x} position={[x, 0.03, -2]}>
          <boxGeometry args={[0.16, 0.05, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.4} />
        </mesh>
      ))}

      {/* Room side & back walls */}
      <mesh position={[-11.5, 6.5, -2]}>
        <boxGeometry args={[0.6, 13, 26]} />
        <NoiseMaterial kind="metal" color="#0f172a" repeat={[6, 4]} metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh position={[11.5, 6.5, -2]}>
        <boxGeometry args={[0.6, 13, 26]} />
        <NoiseMaterial kind="metal" color="#0f172a" repeat={[6, 4]} metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh position={[0, 12.8, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 26]} />
        <NoiseMaterial kind="metal" color="#020617" repeat={[6, 6]} metalness={0.4} roughness={0.7} />
      </mesh>

      {/* ================= LEFT SCREEN: MORNING COFFEE SPILL ================= */}
      <group position={[-5.8, 3.4, -6.2]} rotation={[0, 0.35, 0]}>
        {/* Metallic monitor frame */}
        <mesh castShadow>
          <boxGeometry args={[4.4, 4.6, 0.4]} />
          <NoiseMaterial kind="metal" color="#334155" repeat={[2, 2]} metalness={0.75} roughness={0.35} />
        </mesh>
        {/* Warm amber glowing display */}
        <mesh position={[0, 0, 0.22]}>
          <planeGeometry args={[3.9, 4.1]} />
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.9} roughness={0.3} />
        </mesh>
        {/* 3D Tipping Coffee Mug + Falling Drops */}
        <group position={[0, 0.3, 0.85]} rotation={[0, 0, mugTilt]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.55, 0.48, 1.1, 16]} />
            <NoiseMaterial kind="stucco" color="#f8fafc" repeat={[1, 1]} bumpScale={0.04} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.48, 0.48, 0.1, 16]} />
            <meshStandardMaterial color="#451a03" roughness={0.2} />
          </mesh>
        </group>
        {[0, 1, 2, 3].map((i) => (
          <mesh
            key={i}
            position={[
              -0.35 - i * 0.18,
              -0.3 - ((coffeeProgress * 2.2 + i * 0.25) % 1.4),
              0.9,
            ]}
          >
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color="#451a03" roughness={0.25} />
          </mesh>
        ))}
        {/* Pedestal stand */}
        <mesh position={[0, -2.8, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.4, 1.4, 12]} />
          <NoiseMaterial kind="metal" color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* ================= RIGHT SCREEN: NOON SOCCER BALL SMASH ================= */}
      <group position={[5.8, 3.4, -6.2]} rotation={[0, -0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[4.4, 4.6, 0.4]} />
          <NoiseMaterial kind="metal" color="#334155" repeat={[2, 2]} metalness={0.75} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.22]}>
          <planeGeometry args={[3.9, 4.1]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.85} roughness={0.3} />
        </mesh>
        {/* 3D Window Frame */}
        <group position={[0, 0, 0.55]}>
          <mesh position={[-1.1, 0, 0]}>
            <boxGeometry args={[0.18, 2.4, 0.2]} />
            <NoiseMaterial kind="wood" color="#f8fafc" repeat={[1, 2]} bumpScale={0.04} roughness={0.5} />
          </mesh>
          <mesh position={[1.1, 0, 0]}>
            <boxGeometry args={[0.18, 2.4, 0.2]} />
            <NoiseMaterial kind="wood" color="#f8fafc" repeat={[1, 2]} bumpScale={0.04} roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[2.4, 0.18, 0.2]} />
            <NoiseMaterial kind="wood" color="#f8fafc" repeat={[2, 1]} bumpScale={0.04} roughness={0.5} />
          </mesh>
          <mesh position={[0, -1.15, 0]}>
            <boxGeometry args={[2.4, 0.18, 0.2]} />
            <NoiseMaterial kind="wood" color="#f8fafc" repeat={[2, 1]} bumpScale={0.04} roughness={0.5} />
          </mesh>
        </group>
        {/* Flying 3D Soccer Ball */}
        <mesh position={[0, ballY - 3.2, ballZ + 8.3]} rotation={[frame * 0.2, frame * 0.15, 0]} castShadow>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </mesh>
        {/* Pedestal stand */}
        <mesh position={[0, -2.8, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.4, 1.4, 12]} />
          <NoiseMaterial kind="metal" color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* ================= CENTER GIANT SCREEN: TOMORROW NIGHT 11:59 PM ================= */}
      <group position={[0, 0, -7.8]}>
        {/* Outer glowing screen bezel around a deep 3D portal window */}
        <mesh position={[-3.4, 3.8, 0]} castShadow>
          <boxGeometry args={[0.5, 7.6, 0.7]} />
          <NoiseMaterial kind="metal" color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[3.4, 3.8, 0]} castShadow>
          <boxGeometry args={[0.5, 7.6, 0.7]} />
          <NoiseMaterial kind="metal" color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 7.45, 0]} castShadow>
          <boxGeometry args={[7.3, 0.55, 0.7]} />
          <NoiseMaterial kind="metal" color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[7.3, 0.5, 0.7]} />
          <NoiseMaterial kind="metal" color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Glowing crimson/cyan frame strip */}
        <mesh position={[0, 7.45, 0.38]}>
          <boxGeometry args={[6.6, 0.14, 0.08]} />
          <meshStandardMaterial
            color={screen3Active ? '#ef4444' : '#334155'}
            emissive={screen3Active ? '#ef4444' : '#0f172a'}
            emissiveIntensity={screen3Active ? pulse * 1.4 : 0.2}
          />
        </mesh>
        {screen3Active && (
          <pointLight position={[0, 4.5, -2.5]} color="#ef4444" intensity={26} distance={16} />
        )}

        {/* Deep 3D Mirror-Hallway inside Screen 3 (z = -1 to -7 relative to screen) */}
        <group position={[0, 0, -3.5]}>
          {/* Mirror hallway wood floor */}
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[7.5, 9.0]} />
            <NoiseMaterial kind="wood" color="#6b4423" repeat={[3, 4]} bumpScale={0.09} roughness={0.74} />
          </mesh>
          {/* Mirror hallway back wall + side walls */}
          <mesh position={[0, 3.8, -3.8]}>
            <boxGeometry args={[7.5, 7.6, 0.4]} />
            <NoiseMaterial kind="stucco" color="#e2d9c8" repeat={[3, 3]} bumpScale={0.09} roughness={0.85} />
          </mesh>
          <mesh position={[-3.6, 3.8, 0]}>
            <boxGeometry args={[0.4, 7.6, 9.0]} />
            <NoiseMaterial kind="stucco" color="#d6cbb8" repeat={[3, 3]} bumpScale={0.09} roughness={0.85} />
          </mesh>
          <mesh position={[3.6, 3.8, 0]}>
            <boxGeometry args={[0.4, 7.6, 9.0]} />
            <NoiseMaterial kind="stucco" color="#d6cbb8" repeat={[3, 3]} bumpScale={0.09} roughness={0.85} />
          </mesh>

          {/* Tomorrow's Exact Same Glowing Red Door inside the Screen! */}
          <group position={[0, 0, -3.5]}>
            <mesh position={[0, 2.5, 0.02]}>
              <planeGeometry args={[2.5, 4.8]} />
              <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.5} />
            </mesh>
            <group position={[-1.25, 0, 0.14]} rotation={[0, tomorrowDoorAngle, 0]}>
              <mesh position={[1.25, 2.5, 0]}>
                <boxGeometry args={[2.5, 4.9, 0.2]} />
                <NoiseMaterial kind="wood" color="#b91c1c" repeat={[2, 4]} bumpScale={0.08} roughness={0.55} />
              </mesh>
              <mesh position={[2.15, 2.3, 0.16]}>
                <sphereGeometry args={[0.13, 12, 12]} />
                <NoiseMaterial kind="metal" color="#facc15" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Future Alex or additional diorama actors */}
        {children}
      </group>
    </group>
  );
};
