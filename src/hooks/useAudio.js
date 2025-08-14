import { useEffect, useRef } from 'react';
import { generateSpeech, meditationScripts } from '../services/openai';

const useAudio = () => {
  const audioRefs = useRef({});
  const guidedAudioRef = useRef(null);
  
  useEffect(() => {
    // Initialize audio files
    const bells = {
      start: '/sounds/singingbowl-sound.flac',
      end: '/sounds/singingbowl-sound.flac'
    };
    
    Object.entries(bells).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = 'auto';
      audioRefs.current[key] = audio;
    });
    
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        if (audio && audio.pause) {
          audio.pause();
          audio.src = '';
        }
      });
      if (guidedAudioRef.current) {
        guidedAudioRef.current.pause();
        guidedAudioRef.current.src = '';
      }
    };
  }, []);
  
  const createBellSound = (frequency, duration, volume = 0.3) => {
    const context = audioRefs.current.context;
    if (!context) return;
    
    // Create oscillator for the bell tone
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    
    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    // Set frequency (bell-like tones)
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    
    // Create bell-like envelope (quick attack, slow decay)
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, context.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    
    // Start and stop
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  };

  const playBell = async (type) => {
    try {
      const audio = audioRefs.current[type];
      if (audio) {
        audio.currentTime = 0;
        audio.volume = 1.0; // Start at full volume
        await audio.play();
        
        // Fade out over 10 seconds
        const fadeInterval = setInterval(() => {
          if (audio.volume > 0.01) {
            audio.volume = Math.max(0, audio.volume - 0.01); // Reduce by 1% every 100ms
          } else {
            audio.pause();
            clearInterval(fadeInterval);
          }
        }, 100);
        
        // Ensure we clean up after 10 seconds
        setTimeout(() => {
          audio.pause();
          clearInterval(fadeInterval);
        }, 10000);
      }
    } catch (err) {
      console.log('Bell sound failed:', err);
    }
  };
  
  const playGuidedAudio = async (meditationType, onEnd) => {
    if (meditationType === 'silence') {
      return;
    }
    
    const script = meditationScripts[meditationType];
    if (!script) return;
    
    const audioUrl = await generateSpeech(script);
    if (audioUrl) {
      guidedAudioRef.current = new Audio(audioUrl);
      guidedAudioRef.current.addEventListener('ended', () => {
        if (onEnd) onEnd();
      });
      guidedAudioRef.current.play().catch(err => console.log('Guided audio play failed:', err));
    }
  };
  
  const stopGuidedAudio = () => {
    if (guidedAudioRef.current) {
      guidedAudioRef.current.pause();
      guidedAudioRef.current.currentTime = 0;
    }
  };
  
  return { playBell, playGuidedAudio, stopGuidedAudio };
};

export default useAudio;