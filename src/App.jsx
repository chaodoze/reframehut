import { useState, useEffect } from 'react';
import CircleTimer from './components/CircleTimer';
import DurationSelector from './components/DurationSelector';
import MeditationType from './components/MeditationType';
import PlayControls from './components/PlayControls';
import CompletionModal from './components/CompletionModal';
import useTimer from './hooks/useTimer';
import useAudio from './hooks/useAudio';
import useWakeLock from './hooks/useWakeLock';

function App() {
  const [duration, setDuration] = useState(5);
  const [meditationType, setMeditationType] = useState('silence');
  const [showControls, setShowControls] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  
  const { playBell, playGuidedAudio, stopGuidedAudio } = useAudio();
  
  const handleEndBell = async () => {
    await playBell('end');
  };

  const handleComplete = async () => {
    stopGuidedAudio();
    setShowCompletionModal(true);
  };

  const handleCloseModal = () => {
    setShowCompletionModal(false);
    setHasStarted(false);
    setShowControls(true);
  };

  const handleShareToDiscord = async (sessionData) => {
    try {
      // TODO: Implement Discord webhook API call
      const response = await fetch('/api/discord/share', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sessionData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to share to Discord');
      }
      
      // Close modal after successful share
      handleCloseModal();
    } catch (error) {
      console.error('Error sharing to Discord:', error);
      throw error;
    }
  };
  
  const { timeLeft, isPlaying, progress, toggle, reset } = useTimer(duration, handleComplete, handleEndBell);
  
  useWakeLock(isPlaying);
  
  const handleToggle = async () => {
    if (!hasStarted) {
      // First time playing - start the meditation
      await playBell('start');
      setHasStarted(true);
      setTimeout(() => {
        playGuidedAudio(meditationType);
      }, 2000);
      toggle();
    } else if (isPlaying) {
      // Currently playing - stop and reset
      reset();
      stopGuidedAudio();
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
      className="h-screen w-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 overflow-hidden flex flex-col"
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
    >
      {/* Main UI - hide when modal is open */}
      {!showCompletionModal && (
        <>
          {/* Title at top */}
          <div className="flex justify-center pt-8">
            <h1 className={`text-white/50 text-xl font-light tracking-wider transition-opacity duration-500 ${
              showControls && !hasStarted ? 'opacity-100' : 'opacity-0'
            }`}>
              Reframe Hut
            </h1>
          </div>
          
          {/* Spacer to push everything to bottom */}
          <div className="flex-1"></div>
          
          {/* Bottom section with circle and overlapping controls */}
          <div className="relative flex justify-center pb-8">
            {/* Circle Timer */}
            <CircleTimer 
              duration={duration} 
              isPlaying={isPlaying} 
              progress={progress}
              onComplete={handleComplete}
            />
            
            {/* Controls centered in the middle of the circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-12">
              {/* Setup controls - only show when not started */}
              {!hasStarted && (
                <div className="space-y-12">
                  <MeditationType 
                    selected={meditationType} 
                    onSelect={setMeditationType} 
                  />
                  <DurationSelector 
                    selected={duration} 
                    onSelect={setDuration} 
                  />
                </div>
              )}
              
              {/* Play controls - always show */}
              <div className={`transition-opacity duration-500 ${
                showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}>
                <PlayControls 
                  isPlaying={isPlaying} 
                  onToggle={handleToggle}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Completion Modal */}
      <CompletionModal
        isOpen={showCompletionModal}
        onClose={handleCloseModal}
        duration={duration}
        meditationType={meditationType}
        onShareToDiscord={handleShareToDiscord}
      />
    </div>
  );
}

export default App;