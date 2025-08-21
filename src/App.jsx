import { useState, useEffect, lazy, Suspense } from 'react';
import useTimer from './hooks/useTimer';
import useAudio from './hooks/useAudio';
import useWakeLock from './hooks/useWakeLock';
import useGuidedMeditation from './hooks/useGuidedMeditation';

// Lazy load the WebGL scene for better initial performance
const MeditationScene = lazy(() => import('./components/webgl/MeditationScene'));

// Fallback loading component
const LoadingFallback = () => (
  <div className="h-screen w-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 flex items-center justify-center">
    <div className="text-white/50 text-xl font-light tracking-wider animate-pulse">
      Loading meditation space...
    </div>
  </div>
);

function App() {
  const [duration, setDuration] = useState(5);
  const [meditationType, setMeditationType] = useState('silence');
  const [showControls, setShowControls] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  
  const { playBell } = useAudio();
  
  const handleEndBell = async () => {
    await playBell('end');
  };

  const handleComplete = async () => {
    stopGuidedMeditation();
    setHasStarted(false);
    setShowControls(true);
  };
  
  const { timeLeft, isPlaying, progress, toggle, reset } = useTimer(duration, handleComplete, handleEndBell);
  
  // Use the new guided meditation system
  const { stopGuidedMeditation } = useGuidedMeditation(meditationType, isPlaying, timeLeft, duration);
  
  useWakeLock(isPlaying);
  
  const handleToggle = async () => {
    if (!hasStarted) {
      // First time playing - start the meditation
      await playBell('start');
      setHasStarted(true);
      toggle();
    } else if (isPlaying) {
      // Currently playing - stop and reset
      reset();
      stopGuidedMeditation();
      setHasStarted(false);
      setShowControls(true);
    } else {
      // Paused - resume
      toggle();
    }
  };
  
  useEffect(() => {
    let timeout;
    if (isPlaying && showControls) {
      timeout = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, showControls]);
  
  const handleInteraction = () => {
    if (hasStarted) {
      setShowControls(true);
    }
  };

  return (
    <div 
      className="h-screen w-screen overflow-hidden"
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <Suspense fallback={<LoadingFallback />}>
        <MeditationScene
          duration={duration}
          setDuration={setDuration}
          meditationType={meditationType}
          setMeditationType={setMeditationType}
          isPlaying={isPlaying}
          hasStarted={hasStarted}
          progress={progress}
          onToggle={handleToggle}
          showControls={showControls}
        />
      </Suspense>
    </div>
  );
}

export default App;