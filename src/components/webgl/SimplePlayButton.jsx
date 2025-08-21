import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SimplePlayButton = ({ isPlaying, onClick, position = [0, -2, 0] }) => {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (groupRef.current) {
      // Simple scale animation
      const targetScale = hovered ? 1.1 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.15
      );
    }
  });
  
  const buttonColor = isPlaying
    ? new THREE.Color(1.0, 0.6, 0.6)
    : new THREE.Color(0.7, 1.0, 0.8);
  
  return (
    <group ref={groupRef} position={position}>
      {/* Main button circle */}
      <mesh
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <circleGeometry args={[0.5, 64]} />
        <meshBasicMaterial
          color={buttonColor}
          transparent={true}
          opacity={hovered ? 0.2 : 0.12}
        />
      </mesh>
      
      {/* Button ring */}
      <mesh>
        <ringGeometry args={[0.48, 0.5, 64]} />
        <meshBasicMaterial
          color={buttonColor}
          transparent={true}
          opacity={hovered ? 0.4 : 0.25}
        />
      </mesh>
      
      {/* Icon */}
      {isPlaying ? (
        // Stop icon (square)
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshBasicMaterial
            color={new THREE.Color(1, 1, 1)}
            transparent={true}
            opacity={0.9}
          />
        </mesh>
      ) : (
        // Play icon (triangle)
        <mesh position={[0.02, 0, 0.01]}>
          <planeGeometry args={[0.25, 0.25]} />
          <meshBasicMaterial
            color={new THREE.Color(1, 1, 1)}
            transparent={true}
            opacity={0.9}
            alphaMap={(() => {
              const canvas = document.createElement('canvas');
              const size = 64;
              canvas.width = canvas.height = size;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = 'white';
              ctx.beginPath();
              ctx.moveTo(size * 0.3, size * 0.2);
              ctx.lineTo(size * 0.3, size * 0.8);
              ctx.lineTo(size * 0.8, size * 0.5);
              ctx.closePath();
              ctx.fill();
              const texture = new THREE.CanvasTexture(canvas);
              return texture;
            })()}
          />
        </mesh>
      )}
    </group>
  );
};

export default SimplePlayButton;