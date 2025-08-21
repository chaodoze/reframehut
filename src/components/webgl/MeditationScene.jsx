import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import CircularTimerShader from './CircularTimerShader';
import SimpleBubble from './SimpleBubble';
import SimplePlayButton from './SimplePlayButton';
import BackgroundGradient from './BackgroundGradient';
import * as THREE from 'three';

const MeditationScene = ({
  duration,
  setDuration,
  meditationType,
  setMeditationType,
  isPlaying,
  hasStarted,
  progress,
  onToggle,
  showControls
}) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const meditationTypes = [
    { id: 'silence', emoji: '🤫', position: [-1.8, 1.2, 0.1] },
    { id: 'breath', emoji: '🌬️', position: [-0.6, 1.2, 0.1] },
    { id: 'body', emoji: '🧘', position: [0.6, 1.2, 0.1] },
    { id: 'gratitude', emoji: '💜', position: [1.8, 1.2, 0.1] }
  ];
  
  const durations = [
    { value: 1, position: [-1.8, -1.2, 0.1] },
    { value: 3, position: [-0.6, -1.2, 0.1] },
    { value: 5, position: [0.6, -1.2, 0.1] },
    { value: 15, position: [1.8, -1.2, 0.1] }
  ];
  
  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        style={{ width: '100%', height: '100%' }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera
            makeDefault
            position={[0, 0, 8]}
            fov={isMobile ? 60 : 50}
            near={0.1}
            far={100}
          />
          
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8080ff" />
          
          {/* Background gradient */}
          <BackgroundGradient />
          
          {/* Circular timer */}
          <CircularTimerShader 
            progress={progress} 
            isPlaying={isPlaying}
            opacity={hasStarted ? 1 : 0.3}
          />
          
          {/* Meditation type bubbles - only show when not started */}
          {!hasStarted && showControls && (
            <group>
              {meditationTypes.map((type) => (
                <SimpleBubble
                  key={type.id}
                  position={type.position}
                  emoji={type.emoji}
                  isSelected={meditationType === type.id}
                  onClick={() => setMeditationType(type.id)}
                  scale={0.5}
                />
              ))}
            </group>
          )}
          
          {/* Duration bubbles - only show when not started */}
          {!hasStarted && showControls && (
            <group>
              {durations.map((dur) => (
                <SimpleBubble
                  key={dur.value}
                  position={dur.position}
                  label={dur.value.toString()}
                  isSelected={duration === dur.value}
                  onClick={() => setDuration(dur.value)}
                  scale={0.5}
                />
              ))}
            </group>
          )}
          
          {/* Play/Stop button */}
          {showControls && (
            <SimplePlayButton
              isPlaying={isPlaying}
              onClick={onToggle}
              position={[0, -2.5, 0]}
            />
          )}
          
          {/* Camera controls - static */}
          <OrbitControls 
            enablePan={false}
            enableZoom={false}
            enableRotate={false}
          />
          
          {/* Minimal post-processing for clean look */}
          <EffectComposer>
            <Bloom 
              intensity={0.2}
              luminanceThreshold={0.8}
              luminanceSmoothing={0.9}
              radius={0.4}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
      
      {/* Title overlay */}
      {!hasStarted && showControls && (
        <div className="absolute top-8 left-0 right-0 flex justify-center pointer-events-none">
          <h1 className="text-white/50 text-xl font-light tracking-wider">
            Reframe Hut
          </h1>
        </div>
      )}
    </div>
  );
};

export default MeditationScene;