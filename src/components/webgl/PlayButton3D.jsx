import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PlayButton3D = ({ isPlaying, onClick, position = [0, -2, 0] }) => {
  const groupRef = useRef();
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const timeRef = useRef(0);
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      timeRef.current += delta;
      
      // Gentle rotation
      groupRef.current.rotation.y += delta * 0.2;
      
      // Pulsing effect
      const pulse = isPlaying ? Math.sin(timeRef.current * 3) * 0.05 + 1 : 1;
      const targetScale = hovered ? 1.15 * pulse : pulse;
      
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });
  
  const buttonColor = isPlaying
    ? new THREE.Color(1.0, 0.5, 0.5)
    : new THREE.Color(0.5, 1.0, 0.7);
  
  return (
    <group ref={groupRef} position={position}>
      {/* Main button sphere */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial
          color={buttonColor}
          transparent={true}
          opacity={0.3}
          roughness={0.2}
          metalness={0.5}
          clearcoat={1}
          clearcoatRoughness={0}
          transmission={0.8}
          thickness={0.5}
          emissive={buttonColor}
          emissiveIntensity={hovered ? 0.4 : 0.2}
        />
      </mesh>
      
      {/* Inner icon */}
      {isPlaying ? (
        // Stop icon (square)
        <mesh position={[0, 0, 0.35]}>
          <boxGeometry args={[0.2, 0.2, 0.05]} />
          <meshBasicMaterial
            color={new THREE.Color(1, 1, 1)}
            transparent={true}
            opacity={0.9}
          />
        </mesh>
      ) : (
        // Play icon (triangle/cone)
        <mesh position={[0.05, 0, 0.35]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.15, 0.25, 3]} />
          <meshBasicMaterial
            color={new THREE.Color(1, 1, 1)}
            transparent={true}
            opacity={0.9}
          />
        </mesh>
      )}
      
      {/* Outer glow ring */}
      <mesh>
        <torusGeometry args={[0.6, 0.02, 16, 100]} />
        <meshBasicMaterial
          color={buttonColor}
          transparent={true}
          opacity={hovered ? 0.4 : 0.2}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

export default PlayButton3D;