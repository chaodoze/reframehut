import { useEffect, useRef, useCallback } from 'react';
import { generateSpeech, meditationScripts } from '../services/openai';

const useGuidedMeditation = (meditationType, isPlaying, timeLeft, duration) => {
  const scheduledTimersRef = useRef([]);
  const audioQueueRef = useRef([]);
  const currentAudioRef = useRef(null);
  
  // Calculate elapsed time (timeLeft is in milliseconds, convert to seconds)
  const elapsedTime = duration * 60 - (timeLeft / 1000);
  
  const playAudioSegment = useCallback(async (text) => {
    try {
      const audioUrl = await generateSpeech(text);
      if (audioUrl) {
        currentAudioRef.current = new Audio(audioUrl);
        currentAudioRef.current.volume = 0.8; // Slightly lower volume for voice
        currentAudioRef.current.play().catch(err => 
          console.log('Guided audio segment failed:', err)
        );
      }
    } catch (error) {
      console.log('TTS generation failed:', error);
    }
  }, []);
  
  const scheduleGuidedSegments = useCallback(() => {
    if (meditationType === 'silence' || !isPlaying) return;
    
    const script = meditationScripts[meditationType];
    if (!script || !script.segments) return;
    
    // Clear any existing timers
    scheduledTimersRef.current.forEach(timer => clearTimeout(timer));
    scheduledTimersRef.current = [];
    
    // Schedule each segment
    script.segments.forEach(segment => {
      // Only schedule future segments
      if (segment.time > elapsedTime) {
        const delay = (segment.time - elapsedTime) * 1000; // Convert to milliseconds
        
        const timer = setTimeout(() => {
          playAudioSegment(segment.text);
        }, delay);
        
        scheduledTimersRef.current.push(timer);
      }
    });
  }, [meditationType, isPlaying, elapsedTime, playAudioSegment]);
  
  // Play immediate segment if starting
  useEffect(() => {
    if (isPlaying && meditationType !== 'silence') {
      const script = meditationScripts[meditationType];
      if (script && script.segments && script.segments.length > 0) {
        // Play the first segment immediately
        const firstSegment = script.segments.find(segment => segment.time === 0);
        if (firstSegment) {
          // Delay slightly to let the bell finish
          setTimeout(() => {
            playAudioSegment(firstSegment.text);
          }, 2000);
        }
      }
    }
  }, [isPlaying, meditationType, playAudioSegment]);
  
  // Schedule segments when meditation starts or resumes
  useEffect(() => {
    if (isPlaying) {
      scheduleGuidedSegments();
    } else {
      // Clear timers when paused
      scheduledTimersRef.current.forEach(timer => clearTimeout(timer));
      scheduledTimersRef.current = [];
      
      // Stop current audio
      if (currentAudioRef.current) {
        currentAudioRef.current.pause();
        currentAudioRef.current = null;
      }
    }
  }, [isPlaying, scheduleGuidedSegments]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      scheduledTimersRef.current.forEach(timer => clearTimeout(timer));
      if (currentAudioRef.current) {
        currentAudioRef.current.pause();
      }
    };
  }, []);
  
  const stopGuidedMeditation = useCallback(() => {
    scheduledTimersRef.current.forEach(timer => clearTimeout(timer));
    scheduledTimersRef.current = [];
    
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
  }, []);
  
  return { stopGuidedMeditation };
};

export default useGuidedMeditation;