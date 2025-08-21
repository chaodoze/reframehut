import { useRef, useMemo } from 'react';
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
  uniform float uProgress;
  uniform float uTime;
  uniform vec3 uColorStart;
  uniform vec3 uColorEnd;
  uniform float uOpacity;
  
  varying vec2 vUv;
  
  #define PI 3.14159265359
  
  float circle(vec2 uv, float radius, float blur) {
    float dist = length(uv - 0.5);
    return 1.0 - smoothstep(radius - blur, radius + blur, dist);
  }
  
  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5);
    
    // Calculate angle from center
    float angle = atan(uv.y - center.y, uv.x - center.x);
    angle = angle / (2.0 * PI) + 0.5;
    
    // Rotate to start from top
    angle = mod(angle + 0.25, 1.0);
    
    // Create circular mask
    float outerCircle = circle(uv, 0.48, 0.02);
    float innerCircle = circle(uv, 0.35, 0.02);
    float ring = outerCircle - innerCircle;
    
    // Create progress arc (clockwise consumption)
    float progressMask = step(angle, uProgress);
    
    // Subtle breathing effect
    float breathe = sin(uTime * 1.0) * 0.02 + 0.98;
    
    // Gradient color based on progress
    vec3 color = mix(uColorStart, uColorEnd, 1.0 - uProgress);
    
    // Add subtle glow at the edge of progress
    float edgeGlow = 0.0;
    if (uProgress > 0.01 && uProgress < 0.99) {
      float edgeDist = abs(angle - uProgress);
      edgeGlow = exp(-edgeDist * 50.0) * 0.5;
    }
    
    // Combine everything
    float alpha = ring * progressMask * breathe * uOpacity;
    alpha += ring * edgeGlow * uOpacity;
    
    // Soft edge
    alpha *= smoothstep(0.0, 0.01, uProgress);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

const CircularTimerShader = ({ progress = 1, isPlaying = false, opacity = 1 }) => {
  const meshRef = useRef();
  const timeRef = useRef(0);
  
  const uniforms = useMemo(
    () => ({
      uProgress: { value: progress },
      uTime: { value: 0 },
      uColorStart: { value: new THREE.Color(0.6, 0.4, 1.0) },
      uColorEnd: { value: new THREE.Color(0.3, 0.6, 1.0) },
      uOpacity: { value: opacity }
    }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  );
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      if (isPlaying) {
        timeRef.current += delta;
        uniforms.uTime.value = timeRef.current;
      }
      uniforms.uProgress.value = progress;
      uniforms.uOpacity.value = opacity;
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[7, 7, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
};

export default CircularTimerShader;