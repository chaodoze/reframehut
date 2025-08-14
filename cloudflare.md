# Cloudflare Workers Deployment Plan

## Overview
Deploy the Reframe Hut meditation app to Cloudflare Workers using the modern Cloudflare Vite plugin. This approach provides seamless integration with the Workers runtime while maintaining all Vite development benefits.

## Current App Analysis
- **Framework**: React 19.1.1 with Vite 7.1.2
- **Styling**: Tailwind CSS 4.1.11
- **Features**: 
  - Client-side meditation timer with audio
  - OpenAI TTS integration (requires API key)
  - Static audio file (singing bowl FLAC)
  - PWA capabilities (manifest.json, service worker)

## Deployment Steps

### 1. Install Cloudflare Dependencies
```bash
npm install @cloudflare/vite-plugin wrangler
```

### 2. Update Vite Configuration
Modify `vite.config.js` to include Cloudflare plugin:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cloudflare } from '@cloudflare/vite-plugin'

export default defineConfig({
  plugins: [react(), cloudflare()],
})
```

### 3. Create Wrangler Configuration
Create `wrangler.toml`:
```toml
name = "reframe-hut"
compatibility_date = "2025-01-01"

[assets]
not_found_handling = "single-page-application"
```

### 4. Environment Variables Setup
- Current: Uses `VITE_OPENAI_API_KEY` for client-side access
- Target: Move to Cloudflare Workers secrets for server-side security
- Update OpenAI service to work with Workers environment bindings

### 5. Static Assets Verification
- Ensure `/public/sounds/singingbowl-sound.flac` is served correctly
- Verify PWA manifest and service worker compatibility
- Test audio playbook in Workers runtime

### 6. Build and Deploy Process
```bash
# Development (runs in Workers runtime locally)
npm run dev

# Build for production
npm run build

# Preview locally in Workers runtime
npm run preview

# Deploy to Cloudflare
npx wrangler deploy
```

## Key Benefits
- **Production Parity**: Development server runs in Workers runtime
- **Fast Development**: Hot module replacement with Vite
- **Static Asset Serving**: Workers Assets handles all static files
- **SPA Routing**: Automatic fallback to index.html for client-side routing
- **Environment Variables**: Secure secret management with Workers

## Potential Considerations
1. **OpenAI API**: May need to move TTS calls server-side for better security
2. **Audio Files**: Large FLAC file should work but consider optimization
3. **PWA Features**: Service worker compatibility with Workers runtime
4. **CORS**: May need configuration for external API calls

## Alternative: Cloudflare Pages
If simpler deployment is preferred, Cloudflare Pages can host the static build without requiring Workers configuration, though it loses server-side capabilities.

This plan provides a modern, production-ready deployment strategy that leverages Cloudflare's edge network while maintaining the app's current functionality.