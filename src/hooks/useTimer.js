import { useState, useEffect, useRef, useCallback } from 'react';

const useTimer = (duration, onComplete, onEndBell) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60 * 1000);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(1);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedTimeRef = useRef(0);
  const endBellPlayedRef = useRef(false);

  const reset = useCallback(() => {
    setTimeLeft(duration * 60 * 1000);
    setProgress(1);
    setIsPlaying(false);
    pausedTimeRef.current = 0;
    endBellPlayedRef.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [duration]);

  const start = useCallback(() => {
    setIsPlaying(true);
    startTimeRef.current = Date.now() - pausedTimeRef.current;
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
    pausedTimeRef.current = Date.now() - startTimeRef.current;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      start();
    }
  }, [isPlaying, pause, start]);

  useEffect(() => {
    reset();
  }, [duration, reset]);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const newTimeLeft = Math.max(0, duration * 60 * 1000 - elapsed);
        setTimeLeft(newTimeLeft);
        setProgress(newTimeLeft / (duration * 60 * 1000));
        
        // Play end bell 2 seconds before completion
        if (newTimeLeft <= 2000 && !endBellPlayedRef.current && onEndBell) {
          endBellPlayedRef.current = true;
          onEndBell();
        }
        
        if (newTimeLeft === 0) {
          setIsPlaying(false);
          if (onComplete) onComplete();
        }
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, timeLeft, duration, onComplete, onEndBell]);

  return {
    timeLeft,
    isPlaying,
    progress,
    start,
    pause,
    toggle,
    reset
  };
};

export default useTimer;