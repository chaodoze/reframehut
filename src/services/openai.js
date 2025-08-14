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
  breath: `Take a deep breath in... Hold for a moment... And slowly exhale... 
    Feel your body relax with each breath... 
    Notice the natural rhythm of your breathing... 
    Let each breath bring you deeper into peace and calm...`,
  
  body: `Begin by bringing your awareness to the top of your head... 
    Feel any tension melting away... 
    Move your attention down to your face, your jaw, your shoulders... 
    Let each part of your body soften and relax... 
    Continue scanning down through your chest, your arms, your belly... 
    All the way down to your toes...`,
  
  gratitude: `Bring to mind something you're grateful for today... 
    It could be something small or something significant... 
    Feel the warmth of gratitude in your heart... 
    Let this feeling expand throughout your body... 
    Notice how gratitude brings a sense of peace and contentment...`
};