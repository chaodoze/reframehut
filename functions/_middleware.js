// Discord webhook API endpoints for Cloudflare Workers

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Handle Discord API routes
    if (url.pathname.startsWith('/api/discord/')) {
      return handleDiscordAPI(request, env, url);
    }
    
    // For all other routes, let the static assets handler take over
    return env.ASSETS.fetch(request);
  },
};

async function handleDiscordAPI(request, env, url) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Handle Discord share endpoint
    if (url.pathname === '/api/discord/share' && request.method === 'POST') {
      return await handleDiscordShare(request, env);
    }

    return new Response('API endpoint not found', { 
      status: 404,
      headers: corsHeaders 
    });

  } catch (error) {
    console.error('Discord API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    });
  }
}

async function handleDiscordShare(request, env) {
  try {
    const { userName, duration, type } = await request.json();

    if (!userName || !duration || !type) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Get current timestamp
    const now = new Date();
    const timestamp = now.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: '2-digit',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Create Discord webhook embed payload
    const embedData = {
      embeds: [{
        title: '🧘 Meditation Session Completed',
        description: `${userName} completed a ${duration}m ${type} session`,
        color: 5763719, // Green color for the sidebar
        fields: [
          {
            name: 'Meditator',
            value: userName,
            inline: true
          },
          {
            name: 'Duration', 
            value: `${duration}m`,
            inline: true
          },
          {
            name: 'Type',
            value: capitalize(type),
            inline: true
          }
        ],
        footer: {
          text: `Reframe Hut • ${timestamp}`
        }
      }]
    };

    // Send to Discord webhook
    const webhookResponse = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(embedData),
    });

    if (!webhookResponse.ok) {
      const errorText = await webhookResponse.text();
      console.error('Discord webhook error:', errorText);
      throw new Error(`Discord webhook failed: ${webhookResponse.status}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (error) {
    console.error('Discord share error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
