import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const SimpleBubble = ({ 
  position, 
  label, 
  emoji, 
  isSelected, 
  onClick, 
  scale = 1
}) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      // Simple scale animation on hover/selection
      const targetScale = (hovered || isSelected) ? scale * 1.05 : scale;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.15
      );
    }
  });
  
  return (
    <group position={position}>
      {/* Simple flat circle with subtle depth */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <circleGeometry args={[0.4, 64]} />
        <meshBasicMaterial
          color={new THREE.Color(1, 1, 1)}
          transparent={true}
          opacity={isSelected ? 0.15 : hovered ? 0.1 : 0.06}
        />
      </mesh>
      
      {/* Subtle ring */}
      <mesh>
        <ringGeometry args={[0.38, 0.4, 64]} />
        <meshBasicMaterial
          color={new THREE.Color(1, 1, 1)}
          transparent={true}
          opacity={isSelected ? 0.3 : 0.15}
        />
      </mesh>
      
      {/* Text or Emoji */}
      <Text
        position={[0, 0, 0.01]}
        fontSize={emoji ? 0.3 : 0.25}
        color={isSelected ? "white" : "rgba(255,255,255,0.7)"}
        anchorX="center"
        anchorY="middle"
      >
        {emoji || label}
      </Text>
    </group>
  );
};

export default SimpleBubble;