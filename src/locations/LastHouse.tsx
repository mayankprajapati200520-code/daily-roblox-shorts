import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

export interface LastHouseProps {
  /** Whether the surveillance monitors are powered on (snap black at twist_4) */
  monitorsOn?: boolean;
  /** Whether the giant red TOWN SIMULATION lever has been pulled down */
  leverPulled?: boolean;
}

/**
 * Reusable 3D "Last House In Town" Hidden Simulation Control Room (`src/locations/LastHouse.tsx`).
 * Features left & right banks of glowing surveillance monitors positioned at x = ±2.6
 * for crisp 9:16 portrait framing, plus the Mayor's main control console & giant red lever.
 */
export const LastHouse: React.FC<LastHouseProps> = ({
  monitorsOn = true,
  leverPulled = false,
}) => {
  const frame = useCurrentFrame();
  const pulse = 1.2 + Math.sin(frame * 0.24) * 0.4;
  const leverAngle = leverPulled ? 0.85 : -0.45;

  return (
    <group>
      <ambientLight intensity={monitorsOn ? 0.85 : 0.45} color="#cbd5e1" />
      <directionalLight position={[4, 12, 8]} intensity={monitorsOn ? 1.1 : 0.55} color="#f8fafc" />
      <pointLight
        position={[0, 7.0, -2.5]}
        color={monitorsOn ? '#38bdf8' : '#ef4444'}
        intensity={monitorsOn ? 24 : 14}
        distance={22}
      />
      {monitorsOn && (
        <>
          <pointLight position={[-2.6, 4.0, -2.5]} color="#22d3ee" intensity={14} distance={12} />
          <pointLight position={[2.6, 4.0, -2.5]} color="#60a5fa" intensity={14} distance={12} />
        </>
      )}

      {/* Dark steel-plank floor */}
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="wood" color="#1e293b" repeat={[7, 8]} bumpScale={0.09} roughness={0.62} />
      </mesh>

      {/* Center aisle glowing tech runner */}
      <mesh position={[0, 0.03, -2]}>
        <boxGeometry args={[3.2, 0.04, 14]} />
        <NoiseMaterial kind="metal" color="#0f172a" repeat={[2, 6]} bumpScale={0.08} roughness={0.45} />
      </mesh>
      <mesh position={[-1.62, 0.05, -2]}>
        <boxGeometry args={[0.08, 0.05, 14]} />
        <meshStandardMaterial
          color={monitorsOn ? '#22d3ee' : '#ef4444'}
          emissive={monitorsOn ? '#06b6d4' : '#dc2626'}
          emissiveIntensity={monitorsOn ? 1.5 : 1.1}
        />
      </mesh>
      <mesh position={[1.62, 0.05, -2]}>
        <boxGeometry args={[0.08, 0.05, 14]} />
        <meshStandardMaterial
          color={monitorsOn ? '#22d3ee' : '#ef4444'}
          emissive={monitorsOn ? '#06b6d4' : '#dc2626'}
          emissiveIntensity={monitorsOn ? 1.5 : 1.1}
        />
      </mesh>

      {/* Control Room Walls + Ceiling */}
      <mesh position={[0, 5.5, -9.5]}>
        <boxGeometry args={[18, 11, 0.5]} />
        <NoiseMaterial kind="stucco" color="#0f172a" repeat={[6, 3]} bumpScale={0.09} roughness={0.8} />
      </mesh>
      <mesh position={[-7.5, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="stucco" color="#0f172a" repeat={[6, 3]} bumpScale={0.09} roughness={0.8} />
      </mesh>
      <mesh position={[7.5, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="stucco" color="#0f172a" repeat={[6, 3]} bumpScale={0.09} roughness={0.8} />
      </mesh>
      <mesh position={[0, 10.6, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="metal" color="#020617" repeat={[5, 5]} bumpScale={0.08} roughness={0.75} />
      </mesh>

      {/* Ceiling light strips */}
      <mesh position={[-2.8, 10.2, -2]}>
        <boxGeometry args={[0.2, 0.14, 14]} />
        <meshStandardMaterial
          color={monitorsOn ? '#38bdf8' : '#ef4444'}
          emissive={monitorsOn ? '#0284c7' : '#b91c1c'}
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position={[2.8, 10.2, -2]}>
        <boxGeometry args={[0.2, 0.14, 14]} />
        <meshStandardMaterial
          color={monitorsOn ? '#38bdf8' : '#ef4444'}
          emissive={monitorsOn ? '#0284c7' : '#b91c1c'}
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* MAIN CONTROL CONSOLE + GIANT RED LEVER at [0, 0, -5.6] */}
      <group position={[0, 0, -5.6]}>
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[6.4, 2.3, 1.5]} />
          <NoiseMaterial kind="metal" color="#334155" repeat={[4, 2]} bumpScale={0.09} roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.36, 0]}>
          <boxGeometry args={[6.6, 0.16, 1.7]} />
          <NoiseMaterial kind="metal" color="#475569" metalness={0.75} roughness={0.35} />
        </mesh>
        {/* Glowing console status pads */}
        {[-1.8, -0.9, 0, 0.9].map((bx, i) => (
          <mesh key={i} position={[bx, 2.48, 0.35]}>
            <boxGeometry args={[0.55, 0.08, 0.45]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#22d3ee' : '#f59e0b'}
              emissive={i % 2 === 0 ? '#06b6d4' : '#d97706'}
              emissiveIntensity={monitorsOn ? pulse : 0.1}
            />
          </mesh>
        ))}

        {/* Giant Red Control Lever on right side of console */}
        <group position={[2.1, 2.44, 0.2]}>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.8, 0.36, 0.8]} />
            <NoiseMaterial kind="metal" color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
          <group position={[0, 0.32, 0]} rotation={[leverAngle, 0, 0]}>
            <mesh position={[0, 0.75, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 1.5, 10]} />
              <NoiseMaterial kind="metal" color="#cbd5e1" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 1.55, 0]}>
              <sphereGeometry args={[0.26, 14, 14]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={pulse * 1.1}
              />
            </mesh>
          </group>
        </group>

        {/* Big back-wall Town Simulation Master Screen */}
        <group position={[0, 4.4, -2.8]}>
          <mesh>
            <boxGeometry args={[5.8, 3.0, 0.25]} />
            <NoiseMaterial kind="metal" color="#1e293b" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.15]}>
            <planeGeometry args={[5.3, 2.55]} />
            <meshStandardMaterial
              color={monitorsOn ? '#0ea5e9' : '#020617'}
              emissive={monitorsOn ? '#0284c7' : '#000000'}
              emissiveIntensity={monitorsOn ? 1.2 : 0}
            />
          </mesh>
        </group>
      </group>

      {/* LEFT MONITOR BANK (x = -2.6, z = -2.4): Stacked glowing security screens */}
      <group position={[-2.6, 0, -2.4]} rotation={[0, -0.72, 0]}>
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[1.2, 3.6, 3.8]} />
          <NoiseMaterial kind="metal" color="#1e293b" repeat={[2, 3]} bumpScale={0.08} roughness={0.55} />
        </mesh>
        {[-1.15, 0, 1.15].map((mz, i) => (
          <group key={i} position={[0.64, 2.2 + (i % 2) * 0.45, mz]}>
            <mesh>
              <boxGeometry args={[0.12, 0.95, 1.0]} />
              <NoiseMaterial kind="metal" color="#0f172a" roughness={0.4} />
            </mesh>
            <mesh position={[0.07, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[0.84, 0.78]} />
              <meshStandardMaterial
                color={monitorsOn ? (i === 1 ? '#fde047' : '#38bdf8') : '#020617'}
                emissive={monitorsOn ? (i === 1 ? '#eab308' : '#0ea5e9') : '#000000'}
                emissiveIntensity={monitorsOn ? 1.35 + Math.sin(frame * 0.18 + i) * 0.25 : 0}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* RIGHT MONITOR BANK (x = +2.6, z = -2.4): Stacked glowing security screens */}
      <group position={[2.6, 0, -2.4]} rotation={[0, 0.72, 0]}>
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[1.2, 3.6, 3.8]} />
          <NoiseMaterial kind="metal" color="#1e293b" repeat={[2, 3]} bumpScale={0.08} roughness={0.55} />
        </mesh>
        {[-1.15, 0, 1.15].map((mz, i) => (
          <group key={i} position={[-0.64, 2.2 + ((i + 1) % 2) * 0.45, mz]}>
            <mesh>
              <boxGeometry args={[0.12, 0.95, 1.0]} />
              <NoiseMaterial kind="metal" color="#0f172a" roughness={0.4} />
            </mesh>
            <mesh position={[-0.07, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[0.84, 0.78]} />
              <meshStandardMaterial
                color={monitorsOn ? (i === 0 ? '#f87171' : '#22d3ee') : '#020617'}
                emissive={monitorsOn ? (i === 0 ? '#ef4444' : '#06b6d4') : '#000000'}
                emissiveIntensity={monitorsOn ? 1.35 + Math.cos(frame * 0.18 + i) * 0.25 : 0}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};
