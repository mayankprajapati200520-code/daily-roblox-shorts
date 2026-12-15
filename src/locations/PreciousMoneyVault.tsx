import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

export interface PreciousMoneyVaultProps {
  /** Red siren/alarm mode after the Mayor slams the red button */
  alarmMode?: boolean;
  /** Progress (0..1) of the heavy steel vault door sealing shut */
  doorCloseProgress?: number;
}

/**
 * 3D Golden Memory-Extraction Vault (`src/locations/PreciousMoneyVault.tsx`).
 * Optimized for 9:16 portrait framing and fast software WebGL rendering:
 * towering gold bar stacks at x = ±2.6, central crystal orb extractor,
 * Mayor's control console with red button, and animated steel vault door.
 */
export const PreciousMoneyVault: React.FC<PreciousMoneyVaultProps> = ({
  alarmMode = false,
  doorCloseProgress = 0,
}) => {
  const frame = useCurrentFrame();
  const pulse = 1.25 + Math.sin(frame * 0.25) * 0.4;
  const orbFloat = Math.sin(frame * 0.16) * 0.18;

  return (
    <group>
      <ambientLight intensity={alarmMode ? 0.65 : 0.85} color={alarmMode ? '#fecaca' : '#fef3c7'} />
      <directionalLight position={[4, 12, 8]} intensity={1.1} color="#fffbeb" />
      <pointLight
        position={[0, 7.2, -2.5]}
        color={alarmMode ? '#ef4444' : '#fde047'}
        intensity={22}
        distance={22}
      />

      {/* Polished dark marble vault floor */}
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="stucco" color="#1e1b2e" repeat={[6, 7]} bumpScale={0.07} roughness={0.5} />
      </mesh>

      {/* Gold-trimmed center runner */}
      <mesh position={[0, 0.03, -2]}>
        <boxGeometry args={[3.2, 0.04, 14]} />
        <NoiseMaterial kind="stucco" color="#451a03" repeat={[2, 6]} bumpScale={0.08} roughness={0.75} />
      </mesh>
      <mesh position={[-1.62, 0.05, -2]}>
        <boxGeometry args={[0.1, 0.05, 14]} />
        <meshStandardMaterial
          color={alarmMode ? '#ef4444' : '#facc15'}
          emissive={alarmMode ? '#dc2626' : '#eab308'}
          emissiveIntensity={1.4}
        />
      </mesh>
      <mesh position={[1.62, 0.05, -2]}>
        <boxGeometry args={[0.1, 0.05, 14]} />
        <meshStandardMaterial
          color={alarmMode ? '#ef4444' : '#facc15'}
          emissive={alarmMode ? '#dc2626' : '#eab308'}
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Steel Vault Walls + Ceiling */}
      <mesh position={[0, 5.5, -9.5]}>
        <boxGeometry args={[18, 11, 0.5]} />
        <NoiseMaterial kind="metal" color="#1e293b" repeat={[6, 3]} bumpScale={0.08} roughness={0.6} />
      </mesh>
      <mesh position={[-7.5, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="metal" color="#1e293b" repeat={[6, 3]} bumpScale={0.08} roughness={0.6} />
      </mesh>
      <mesh position={[7.5, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="metal" color="#1e293b" repeat={[6, 3]} bumpScale={0.08} roughness={0.6} />
      </mesh>
      <mesh position={[0, 10.6, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="metal" color="#0f172a" repeat={[5, 5]} bumpScale={0.08} roughness={0.7} />
      </mesh>

      {/* Ceiling light strips */}
      <mesh position={[-2.8, 10.2, -2]}>
        <boxGeometry args={[0.2, 0.14, 14]} />
        <meshStandardMaterial
          color={alarmMode ? '#ef4444' : '#fde047'}
          emissive={alarmMode ? '#dc2626' : '#f59e0b'}
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position={[2.8, 10.2, -2]}>
        <boxGeometry args={[0.2, 0.14, 14]} />
        <meshStandardMaterial
          color={alarmMode ? '#ef4444' : '#fde047'}
          emissive={alarmMode ? '#dc2626' : '#f59e0b'}
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* LEFT TOWERING GOLD BAR STACKS (x = -2.6, z = -2.6) */}
      <group position={[-2.6, 0, -2.6]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.4, 0.9, 3.8]} />
          <NoiseMaterial kind="metal" color="#334155" roughness={0.5} />
        </mesh>
        {[-1.1, 0, 1.1].map((gz, i) => (
          <group key={i} position={[0, 1.15, gz]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.0, 0.48, 0.72]} />
              <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.45} metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[0.85, 0.46, 0.62]} />
              <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.55} metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 1.02, 0]}>
              <boxGeometry args={[0.7, 0.44, 0.52]} />
              <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* RIGHT TOWERING GOLD BAR STACKS (x = +2.6, z = -2.6) */}
      <group position={[2.6, 0, -2.6]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.4, 0.9, 3.8]} />
          <NoiseMaterial kind="metal" color="#334155" roughness={0.5} />
        </mesh>
        {[-1.1, 0, 1.1].map((gz, i) => (
          <group key={i} position={[0, 1.15, gz]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.0, 0.48, 0.72]} />
              <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.45} metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[0.85, 0.46, 0.62]} />
              <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.55} metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 1.02, 0]}>
              <boxGeometry args={[0.7, 0.44, 0.52]} />
              <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* CENTRAL MEMORY-EXTRACTION MACHINE & MAYOR'S CONSOLE at [0, 0, -5.6] */}
      <group position={[0, 0, -5.6]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[5.8, 2.2, 1.5]} />
          <NoiseMaterial kind="metal" color="#1e293b" repeat={[3, 2]} bumpScale={0.08} roughness={0.45} />
        </mesh>
        {/* Glowing Red Button on right of console */}
        <mesh position={[1.8, 2.28, 0.3]}>
          <cylinderGeometry args={[0.32, 0.36, 0.22, 16]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse * 1.15} />
        </mesh>
        {/* Crystal Extractor Tube + Floating Blue Memory Orbs */}
        <group position={[0, 4.0, -0.4]}>
          <mesh>
            <cylinderGeometry args={[1.1, 1.1, 3.4, 20]} />
            <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.35} transparent opacity={0.35} />
          </mesh>
          <mesh position={[-0.35, -0.6 + orbFloat, 0.1]}>
            <sphereGeometry args={[0.32, 14, 14]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={pulse * 1.2} />
          </mesh>
          <mesh position={[0.35, 0.2 - orbFloat, -0.1]}>
            <sphereGeometry args={[0.36, 14, 14]} />
            <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={pulse * 1.2} />
          </mesh>
          <mesh position={[0, 0.9 + orbFloat * 0.7, 0.2]}>
            <sphereGeometry args={[0.28, 14, 14]} />
            <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={pulse * 1.3} />
          </mesh>
        </group>

        {/* Vault Status Screen behind extractor */}
        <mesh position={[0, 5.2, -2.5]}>
          <boxGeometry args={[5.6, 2.4, 0.2]} />
          <meshStandardMaterial
            color={alarmMode ? '#ef4444' : '#38bdf8'}
            emissive={alarmMode ? '#dc2626' : '#0284c7'}
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Heavy Steel Vault Door at z = +0.5, slides shut in finale with glowing red hazard stripe */}
      {doorCloseProgress > 0.01 && (
        <group position={[-4.5 + doorCloseProgress * 4.5, 3.2, 0.5]}>
          <mesh>
            <boxGeometry args={[8.4, 6.4, 0.6]} />
            <NoiseMaterial kind="metal" color="#475569" metalness={0.8} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.2, -0.34]}>
            <boxGeometry args={[7.8, 0.35, 0.1]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.4} />
          </mesh>
        </group>
      )}
    </group>
  );
};
