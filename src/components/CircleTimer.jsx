import { useEffect, useState } from 'react';

const CircleTimer = ({ duration, isPlaying, onComplete, progress }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [opacity, setOpacity] = useState(0);
  
  useEffect(() => {
    setIsAnimating(isPlaying);
    if (isPlaying) {
      // Gradually fade in over 2 seconds
      setOpacity(1);
    }
  }, [isPlaying]);
  
  useEffect(() => {
    if (!isPlaying) {
      setOpacity(0);
    }
  }, [isPlaying]);

  // Calculate the angle for the conic gradient (starts full, disappears clockwise as progress decreases)
  const disappearedAngle = 360 * (1 - progress);
  const remainingAngle = 360 * progress;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div 
        className={`relative w-[85vmin] h-[85vmin] rounded-full shadow-2xl transition-opacity duration-2000 ease-in-out ${
          isAnimating ? 'animate-pulse-slow' : ''
        }`}
        style={{
          background: `conic-gradient(
            from 0deg at 50% 50%,
            transparent 0deg,
            transparent ${disappearedAngle}deg,
            rgba(255, 255, 255, 0.15) ${disappearedAngle}deg,
            rgba(255, 255, 255, 0.15) 360deg
          )`,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          opacity: opacity
        }}
      >
        <div 
          className="absolute inset-0 rounded-full animate-gradient transition-opacity duration-2000 ease-in-out"
          style={{
            background: `conic-gradient(
              from 0deg at 50% 50%,
              transparent 0deg,
              transparent ${disappearedAngle}deg,
              rgba(147, 51, 234, 0.4) ${disappearedAngle}deg,
              rgba(147, 51, 234, 0.4) 360deg
            )`,
            opacity: opacity
          }}
        />
      </div>
    </div>
  );
};

export default CircleTimer;