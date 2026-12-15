import React from 'react';
import {useCurrentFrame} from 'remotion';
import {NoiseMaterial} from '../materials/robloxMaterials';

export interface ImpossibleShopProps {
  /** Whether the crimson crystal box is still on the velvet pedestal */
  boxOnPedestal?: boolean;
}

/**
 * Reusable 3D Midnight Curiosity Shop (`src/locations/ImpossibleShop.tsx`).
 * Bright, richly detailed shop interior with center display racks so Jars of Yesterday,
 * Floating Extra Lives, Invisible Pet Bed & Leash, Counter, and Velvet Pedestal
 * are clearly visible in every 9:16 shot.
 */
export const ImpossibleShop: React.FC<ImpossibleShopProps> = ({boxOnPedestal = true}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 0.14;
  const pulse = 1.4 + Math.sin(frame * 0.24) * 0.45;
  const tug = Math.sin(frame * 0.26) * 0.22;

  return (
    <group>
      <ambientLight intensity={0.9} color="#e2e8f0" />
      <directionalLight position={[4, 14, 8]} intensity={1.15} color="#fff7ed" />
      <pointLight position={[0, 7.5, -2]} color="#f5d0fe" intensity={26} distance={24} />
      <pointLight position={[-4, 5.5, -3]} color="#fde68a" intensity={18} distance={14} />
      <pointLight position={[4, 5.5, -3]} color="#fca5a5" intensity={18} distance={14} />

      {/* Warm polished hardwood floor */}
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="wood" color="#6b4423" repeat={[7, 8]} bumpScale={0.09} roughness={0.68} />
      </mesh>

      {/* Center shop runner carpet */}
      <mesh position={[0, 0.03, -2]}>
        <boxGeometry args={[3.6, 0.04, 14]} />
        <NoiseMaterial kind="stucco" color="#581c87" repeat={[2, 6]} bumpScale={0.1} roughness={0.9} />
      </mesh>

      {/* Shop walls with wood wainscoting */}
      <mesh position={[0, 5.5, -9.5]}>
        <boxGeometry args={[18, 11, 0.5]} />
        <NoiseMaterial kind="stucco" color="#312e81" repeat={[6, 3]} bumpScale={0.09} roughness={0.82} />
      </mesh>
      <mesh position={[-8.8, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="stucco" color="#312e81" repeat={[6, 3]} bumpScale={0.09} roughness={0.82} />
      </mesh>
      <mesh position={[8.8, 5.5, -2]}>
        <boxGeometry args={[0.5, 11, 22]} />
        <NoiseMaterial kind="stucco" color="#312e81" repeat={[6, 3]} bumpScale={0.09} roughness={0.82} />
      </mesh>
      <mesh position={[0, 10.8, -2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 22]} />
        <NoiseMaterial kind="wood" color="#1e1b4b" repeat={[5, 5]} bumpScale={0.08} roughness={0.8} />
      </mesh>

      {/* Neon cyan & magenta ceiling strips */}
      <mesh position={[-3.2, 10.4, -2]}>
        <boxGeometry args={[0.22, 0.14, 14]} />
        <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[3.2, 10.4, -2]}>
        <boxGeometry args={[0.22, 0.14, 14]} />
        <meshStandardMaterial color="#e879f9" emissive="#c026d3" emissiveIntensity={1.6} />
      </mesh>

      {/* Shopkeeper Counter + Cash Register at [0, 0, -6.5] */}
      <group position={[0, 0, -6.5]}>
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[7.4, 2.3, 1.5]} />
          <NoiseMaterial kind="wood" color="#5c3a21" repeat={[4, 2]} bumpScale={0.09} roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.36, 0]}>
          <boxGeometry args={[7.7, 0.16, 1.75]} />
          <NoiseMaterial kind="metal" color="#eab308" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Brass cash register */}
        <mesh position={[2.2, 2.85, 0.1]}>
          <boxGeometry args={[1.0, 0.85, 0.85]} />
          <NoiseMaterial kind="metal" color="#d97706" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* LEFT DISPLAY RACK (inward at x = -2.6, z = -3.2): Glowing Jars of Yesterday */}
      <group position={[-2.6, 0, -3.2]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[1.6, 2.0, 3.8]} />
          <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 3]} bumpScale={0.08} roughness={0.75} />
        </mesh>
        <mesh position={[0, 2.08, 0]}>
          <boxGeometry args={[1.75, 0.14, 4.0]} />
          <NoiseMaterial kind="metal" color="#f59e0b" metalness={0.75} roughness={0.3} />
        </mesh>
        {[-1.2, 0, 1.2].map((jz, i) => (
          <group key={i} position={[0, 2.75 + (i % 2) * 0.06, jz]}>
            <mesh>
              <cylinderGeometry args={[0.38, 0.38, 1.05, 16]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={1.3 + Math.sin(frame * 0.16 + i) * 0.35}
                roughness={0.18}
              />
            </mesh>
            <mesh position={[0, 0.58, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 0.16, 14]} />
              <NoiseMaterial kind="wood" color="#451a03" metalness={0.2} roughness={0.7} />
            </mesh>
          </group>
        ))}
      </group>

      {/* RIGHT DISPLAY RACK (inward at x = +2.6, z = -3.2): Floating Red Extra Lives */}
      <group position={[2.6, 0, -3.2]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[1.6, 2.0, 3.8]} />
          <NoiseMaterial kind="wood" color="#78350f" repeat={[2, 3]} bumpScale={0.08} roughness={0.75} />
        </mesh>
        <mesh position={[0, 2.08, 0]}>
          <boxGeometry args={[1.75, 0.14, 4.0]} />
          <NoiseMaterial kind="metal" color="#ef4444" metalness={0.75} roughness={0.3} />
        </mesh>
        {[-1.2, 0, 1.2].map((hz, i) => (
          <group key={i} position={[0, 2.95 + Math.sin(frame * 0.16 + i) * 0.18, hz]}>
            <mesh position={[-0.2, 0.16, 0]}>
              <sphereGeometry args={[0.26, 14, 14]} />
              <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse} />
            </mesh>
            <mesh position={[0.2, 0.16, 0]}>
              <sphereGeometry args={[0.26, 14, 14]} />
              <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse} />
            </mesh>
            <mesh position={[0, -0.14, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.38, 0.5, 14]} />
              <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={pulse} />
            </mesh>
          </group>
        ))}
      </group>

      {/* INVISIBLE PET DISPLAY STAND (x = -2.4, z = 0.4): Dog cushion + floating red collar & leash */}
      <group position={[-2.4, 0, 0.4]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[1.05, 1.15, 0.44, 18]} />
          <NoiseMaterial kind="stucco" color="#0284c7" repeat={[2, 1]} bumpScale={0.08} roughness={0.85} />
        </mesh>
        <group position={[tug, 0, 0]}>
          <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.36, 0.09, 10, 20]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.3} />
          </mesh>
          <mesh position={[0.35, 1.95, 0.2]} rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.04, 0.04, 1.6, 8]} />
            <NoiseMaterial kind="metal" color="#facc15" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* VELVET PEDESTAL & ALEX'S TOMORROW CRYSTAL BOX at [2.4, 0, 0.4] */}
      <group position={[2.4, 0, 0.4]}>
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.85, 1.05, 2.3, 20]} />
          <NoiseMaterial kind="stucco" color="#991b1b" repeat={[2, 2]} bumpScale={0.1} roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.36, 0]}>
          <cylinderGeometry args={[0.98, 0.98, 0.14, 20]} />
          <NoiseMaterial kind="metal" color="#facc15" metalness={0.88} roughness={0.22} />
        </mesh>
        <pointLight position={[0, 4.6, 0.8]} color="#fde047" intensity={24} distance={10} />

        {boxOnPedestal && (
          <group position={[0, 2.98 + bob * 0.35, 0]} rotation={[0, frame * 0.03, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.95, 0.95, 0.95]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={pulse * 1.15}
                roughness={0.15}
              />
            </mesh>
            <mesh position={[0, 0, 0.5]}>
              <boxGeometry args={[0.34, 0.38, 0.1]} />
              <NoiseMaterial kind="metal" color="#facc15" metalness={0.9} roughness={0.2} />
            </mesh>
            <pointLight position={[0, 0.4, 0.8]} color="#ef4444" intensity={16} distance={8} />
          </group>
        )}
      </group>
    </group>
  );
};
