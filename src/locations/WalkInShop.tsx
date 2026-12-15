import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

export interface WalkInShopProps {
  /** World position of the walk-in 3D shop (front archway at position.z + 4.5) */
  position?: [number, number, number];
  /** Whether the back-wall red debt receipt screen is flashing */
  receiptAlert?: boolean;
}

/**
 * Fully 3D Open-Front Walk-In Corner Shop (`src/locations/WalkInShop.tsx`).
 * Placed directly on the 3D street with wide-open hinged doors (zero flat black doors!),
 * clear front windows, stocked 3D shelves (bread, apples, boxes), checkout counter with
 * cash register & stacks of cash, and glowing back-wall receipt screen.
 */
export const WalkInShop: React.FC<WalkInShopProps> = ({
  position = [0, 0.2, -11.5],
  receiptAlert = false,
}) => {
  const frame = useCurrentFrame();
  const pulse = 1.2 + Math.sin(frame * 0.22) * 0.35;

  return (
    <group position={position}>
      {/* Warm bright interior ceiling light (single pointLight for fast clean render) */}
      <mesh position={[0, 6.28, 0]}><boxGeometry args={[5.8, 0.08, 5.6]} /><meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={1.6} /></mesh>

      {/* 3D Tiled Shop Floor */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[9.4, 0.08, 8.8]} />
        <NoiseMaterial kind="stucco" color="#e2e8f0" repeat={[6, 6]} bumpScale={0.05} roughness={0.55} />
      </mesh>

      {/* Back Wall + Side Walls + Ceiling */}
      <mesh position={[0, 3.3, -4.3]}>
        <boxGeometry args={[9.6, 6.6, 0.4]} />
        <NoiseMaterial kind="stucco" color="#1e293b" repeat={[5, 3]} bumpScale={0.08} roughness={0.8} />
      </mesh>
      <mesh position={[-4.6, 3.3, 0]}>
        <boxGeometry args={[0.4, 6.6, 8.8]} />
        <NoiseMaterial kind="brick" color="#9a3412" repeat={[4, 3]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      <mesh position={[4.6, 3.3, 0]}>
        <boxGeometry args={[0.4, 6.6, 8.8]} />
        <NoiseMaterial kind="brick" color="#9a3412" repeat={[4, 3]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      <mesh position={[0, 6.5, 0]}>
        <boxGeometry args={[9.8, 0.35, 9.2]} />
        <NoiseMaterial kind="wood" color="#1e1b4b" repeat={[4, 4]} bumpScale={0.08} roughness={0.75} />
      </mesh>

      {/* FRONT STOREFRONT FACADE (local z = +4.3) WITH WIDE-OPEN WALK-IN ARCHWAY */}
      {/* Left & Right brick pillars + knee walls under open glass windows */}
      <mesh position={[-3.3, 0.65, 4.3]}>
        <boxGeometry args={[2.8, 1.3, 0.35]} />
        <NoiseMaterial kind="brick" color="#9a3412" repeat={[2, 1]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      <mesh position={[3.3, 0.65, 4.3]}>
        <boxGeometry args={[2.8, 1.3, 0.35]} />
        <NoiseMaterial kind="brick" color="#9a3412" repeat={[2, 1]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      <mesh position={[-4.4, 3.3, 4.3]}>
        <boxGeometry args={[0.6, 6.6, 0.4]} />
        <NoiseMaterial kind="brick" color="#7c2d12" repeat={[1, 3]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      <mesh position={[4.4, 3.3, 4.3]}>
        <boxGeometry args={[0.6, 6.6, 0.4]} />
        <NoiseMaterial kind="brick" color="#7c2d12" repeat={[1, 3]} bumpScale={0.1} roughness={0.82} />
      </mesh>
      {/* Doorway side frames */}
      <mesh position={[-1.95, 2.5, 4.3]}>
        <boxGeometry args={[0.25, 5.0, 0.38]} />
        <NoiseMaterial kind="wood" color="#451a03" roughness={0.7} />
      </mesh>
      <mesh position={[1.95, 2.5, 4.3]}>
        <boxGeometry args={[0.25, 5.0, 0.38]} />
        <NoiseMaterial kind="wood" color="#451a03" roughness={0.7} />
      </mesh>
      {/* Upper facade header above open doorway & windows */}
      <mesh position={[0, 5.55, 4.3]}>
        <boxGeometry args={[9.4, 1.9, 0.4]} />
        <NoiseMaterial kind="wood" color="#1e293b" repeat={[4, 1]} bumpScale={0.08} roughness={0.7} />
      </mesh>
      {/* Glowing gold shop trim + striped green awning */}
      <mesh position={[0, 4.68, 4.58]}>
        <boxGeometry args={[9.2, 0.22, 0.16]} />
        <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={pulse} />
      </mesh>
      <mesh position={[0, 4.35, 5.1]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[9.0, 0.2, 1.5]} />
        <NoiseMaterial kind="stucco" color="#15803d" repeat={[6, 1]} bumpScale={0.08} roughness={0.75} />
      </mesh>

      {/* Transparent glass panes in left & right windows */}
      <mesh position={[-3.1, 2.95, 4.3]}>
        <boxGeometry args={[2.1, 3.2, 0.06]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.22} roughness={0.1} />
      </mesh>
      <mesh position={[3.1, 2.95, 4.3]}>
        <boxGeometry args={[2.1, 3.2, 0.06]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.22} roughness={0.1} />
      </mesh>

      {/* SWUNG-OPEN 3D GLASS & WOOD DOUBLE DOORS (hinged open 90 degrees so center is 100% open!) */}
      <group position={[-1.82, 0, 4.3]} rotation={[0, -1.45, 0]}>
        <mesh position={[0.75, 2.1, 0]}>
          <boxGeometry args={[1.5, 4.1, 0.14]} />
          <NoiseMaterial kind="wood" color="#78350f" roughness={0.65} />
        </mesh>
        <mesh position={[0.75, 2.5, 0.09]}>
          <planeGeometry args={[1.0, 2.2]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.45} />
        </mesh>
      </group>
      <group position={[1.82, 0, 4.3]} rotation={[0, 1.45, 0]}>
        <mesh position={[-0.75, 2.1, 0]}>
          <boxGeometry args={[1.5, 4.1, 0.14]} />
          <NoiseMaterial kind="wood" color="#78350f" roughness={0.65} />
        </mesh>
        <mesh position={[-0.75, 2.5, 0.09]}>
          <planeGeometry args={[1.0, 2.2]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* LEFT STOCKED 3D GROCERY SHELVES (local x = -3.1, z = 0.2) */}
      <group position={[-3.1, 0, 0.2]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[1.2, 2.2, 3.6]} />
          <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 3]} roughness={0.75} />
        </mesh>
        {[-1.1, 0, 1.1].map((sz, i) => (
          <group key={i} position={[0.25, 2.45, sz]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.55, 0.45, 0.65]} />
              <meshStandardMaterial color={i === 0 ? '#ef4444' : i === 1 ? '#facc15' : '#38bdf8'} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <sphereGeometry args={[0.24, 12, 12]} />
              <meshStandardMaterial color={i === 1 ? '#22c55e' : '#ef4444'} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>

      {/* RIGHT STOCKED 3D GOODS SHELVES (local x = +3.1, z = 0.2) */}
      <group position={[3.1, 0, 0.2]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[1.2, 2.2, 3.6]} />
          <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 3]} roughness={0.75} />
        </mesh>
        {[-1.1, 0, 1.1].map((sz, i) => (
          <group key={i} position={[-0.25, 2.45, sz]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.55, 0.45, 0.65]} />
              <meshStandardMaterial color={i === 0 ? '#f59e0b' : i === 1 ? '#ec4899' : '#22c55e'} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.42, 0.36, 0.42]} />
              <meshStandardMaterial color="#fde047" roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>

      {/* CHECKOUT COUNTER + CASH REGISTER + STACKS OF GREEN CASH (local z = -2.2) */}
      <group position={[0, 0, -2.2]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[4.4, 2.0, 1.2]} />
          <NoiseMaterial kind="wood" color="#5c3a21" repeat={[3, 2]} roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.06, 0]}>
          <boxGeometry args={[4.6, 0.14, 1.35]} />
          <NoiseMaterial kind="metal" color="#eab308" metalness={0.8} roughness={0.28} />
        </mesh>
        {/* Brass cash register */}
        <mesh position={[1.2, 2.48, 0]}>
          <boxGeometry args={[0.85, 0.7, 0.7]} />
          <NoiseMaterial kind="metal" color="#d97706" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Stacks of green cash bills on counter */}
        {[-1.2, -0.5, 0.2].map((cx, i) => (
          <mesh key={i} position={[cx, 2.25, 0.25]}>
            <boxGeometry args={[0.5, 0.22, 0.32]} />
            <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.35} roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* BACK WALL GLOWING RECEIPT / DEBT SCREEN (local z = -4.0) */}
      <group position={[0, 4.3, -4.0]}>
        <mesh>
          <boxGeometry args={[4.6, 1.9, 0.16]} />
          <NoiseMaterial kind="metal" color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[4.2, 1.55]} />
          <meshStandardMaterial
            color={receiptAlert ? '#ef4444' : '#22c55e'}
            emissive={receiptAlert ? '#dc2626' : '#16a34a'}
            emissiveIntensity={receiptAlert ? 1.5 : 0.9}
          />
        </mesh>
      </group>
    </group>
  );
};
