import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const FloatingBubble = ({ 
  position, 
  label, 
  emoji, 
  isSelected, 
  onClick, 
  scale = 1,
  floatSpeed = 1,
  floatAmount = 0.1 
}) => {
  const meshRef = useRef();
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const timeRef = useRef(Math.random() * Math.PI * 2);
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      timeRef.current += delta * floatSpeed;
      
      // Floating animation
      groupRef.current.position.y = position[1] + Math.sin(timeRef.current) * floatAmount;
      groupRef.current.position.x = position[0] + Math.cos(timeRef.current * 0.7) * floatAmount * 0.5;
      
      // Gentle rotation
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.1;
      groupRef.current.rotation.z = Math.cos(timeRef.current * 0.3) * 0.05;
      
      // Scale animation on hover or selection
      const targetScale = (hovered || isSelected) ? scale * 1.1 : scale;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });
  
  const bubbleColor = isSelected 
    ? new THREE.Color(0.8, 0.7, 1.0)
    : hovered 
    ? new THREE.Color(0.6, 0.5, 0.9)
    : new THREE.Color(0.4, 0.3, 0.7);
  
  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshPhysicalMaterial
          color={bubbleColor}
          transparent={true}
          opacity={isSelected ? 0.3 : 0.2}
          roughness={0.1}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transmission={0.9}
          thickness={0.5}
          envMapIntensity={1}
          emissive={bubbleColor}
          emissiveIntensity={isSelected ? 0.3 : hovered ? 0.2 : 0.1}
        />
      </mesh>
      
      {/* Inner glow */}
      <mesh>
        <sphereGeometry args={[0.58, 32, 32]} />
        <meshBasicMaterial
          color={new THREE.Color(1, 1, 1)}
          transparent={true}
          opacity={isSelected ? 0.15 : 0.08}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Emoji or Text */}
      <Text
        position={[0, 0, 0.7]}
        fontSize={emoji ? 0.4 : 0.35}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {emoji || label}
      </Text>
    </group>
  );
};

export default FloatingBubble;