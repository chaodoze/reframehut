import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColorTop;
  uniform vec3 uColorMiddle;
  uniform vec3 uColorBottom;
  varying vec2 vUv;
  
  // Noise function for organic movement
  float noise(vec2 p) {
    return sin(p.x * 10.0 + uTime) * sin(p.y * 10.0 + uTime) * 0.5 + 0.5;
  }
  
  void main() {
    vec2 uv = vUv;
    
    // Add subtle wave distortion
    float wave = sin(uv.x * 3.0 + uTime * 0.2) * 0.02;
    uv.y += wave;
    
    // Create gradient with three colors
    vec3 color;
    if (uv.y > 0.66) {
      float t = (uv.y - 0.66) / 0.34;
      color = mix(uColorMiddle, uColorTop, t);
    } else if (uv.y > 0.33) {
      float t = (uv.y - 0.33) / 0.33;
      color = mix(uColorBottom, uColorMiddle, t);
    } else {
      color = uColorBottom;
    }
    
    // Add subtle noise
    float n = noise(uv * 5.0) * 0.05;
    color += vec3(n);
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

const BackgroundGradient = () => {
  const meshRef = useRef();
  const timeRef = useRef(0);
  
  const uniforms = useRef({
    uTime: { value: 0 },
    uColorTop: { value: new THREE.Color(0.4, 0.2, 0.6) }, // Purple
    uColorMiddle: { value: new THREE.Color(0.2, 0.2, 0.5) }, // Blue
    uColorBottom: { value: new THREE.Color(0.1, 0.3, 0.4) }, // Teal
  });
  
  useFrame((state, delta) => {
    timeRef.current += delta * 0.5;
    if (meshRef.current) {
      uniforms.current.uTime.value = timeRef.current;
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, -10]} scale={[30, 30, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export default BackgroundGradient;