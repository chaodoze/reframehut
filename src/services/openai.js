const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const generateSpeech = async (text) => {
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_openai_api_key_here') {
    console.warn('OpenAI API key not configured. Guided meditations will not have audio.');
    return null;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1',
        input: text,
        voice: 'shimmer',
        response_format: 'mp3',
        speed: 0.9
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate speech');
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('TTS generation failed:', error);
    return null;
  }
};

export const meditationScripts = {
  breath: {
    segments: [
      {
        time: 0, // Start immediately
        text: "Welcome to your breathing meditation. Find a comfortable position and gently close your eyes."
      },
      {
        time: 15, // 15 seconds in
        text: "Take a deep breath in through your nose... hold for a moment... and slowly exhale through your mouth."
      },
      {
        time: 45, // 45 seconds in
        text: "Notice the natural rhythm of your breathing. There's no need to control it, just observe each breath as it comes and goes."
      },
      {
        time: 90, // 1.5 minutes in
        text: "If your mind wanders, that's perfectly normal. Gently bring your attention back to your breath."
      },
      {
        time: 150, // 2.5 minutes in
        text: "Feel your body relaxing with each exhale. Let go of any tension you're holding."
      },
      {
        time: 240, // 4 minutes in (for longer sessions)
        text: "Continue to breathe naturally, allowing each breath to bring you deeper into peace and calm."
      }
    ]
  },
  
  body: {
    segments: [
      {
        time: 0,
        text: "Welcome to your body scan meditation. Lie down or sit comfortably and close your eyes."
      },
      {
        time: 20,
        text: "Begin by bringing your awareness to the top of your head. Notice any sensations there."
      },
      {
        time: 60,
        text: "Move your attention down to your face. Feel your forehead, your eyes, your jaw. Let any tension melt away."
      },
      {
        time: 120,
        text: "Bring awareness to your shoulders and neck. Let them soften and drop."
      },
      {
        time: 180,
        text: "Scan down through your arms, feeling each part from your shoulders to your fingertips."
      },
      {
        time: 240,
        text: "Notice your chest and breathing. Feel your ribcage expanding and contracting naturally."
      },
      {
        time: 300,
        text: "Scan through your belly, your lower back, feeling each part of your torso."
      },
      {
        time: 360,
        text: "Move awareness to your hips, your thighs, your knees, all the way down to your toes."
      }
    ]
  },
  
  gratitude: {
    segments: [
      {
        time: 0,
        text: "Welcome to your gratitude meditation. Take a moment to settle into a comfortable position."
      },
      {
        time: 20,
        text: "Bring to mind something small you're grateful for today. It could be as simple as a warm cup of coffee or a kind gesture."
      },
      {
        time: 80,
        text: "Notice how this feeling of gratitude affects your body. Feel the warmth in your chest."
      },
      {
        time: 140,
        text: "Now think of someone you appreciate. Send them feelings of gratitude and love."
      },
      {
        time: 200,
        text: "Expand your gratitude to include your surroundings, your home, the nature around you."
      },
      {
        time: 280,
        text: "Let this feeling of gratitude fill your entire being, bringing a sense of peace and contentment."
      }
    ]
  }
};