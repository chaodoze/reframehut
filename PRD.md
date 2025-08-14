# Reframe Hut - Product Requirements Document

## Executive Summary
Reframe Hut is a minimalistic meditation web application designed to provide an immersive, distraction-free meditation experience through innovative visual design and seamless user interactions.

## Product Vision
Create a zen-like digital meditation space where the interface itself becomes part of the meditation experience, using a full-screen disappearing circle as the primary visual metaphor for the passage of time.

## Target Audience
- **Primary**: Mobile users seeking quick, accessible meditation sessions
- **Secondary**: Desktop users looking for a minimalist meditation timer
- **Use Cases**: Daily mindfulness practice, work breaks, stress relief, sleep preparation

## Core Features

### 1. Visual Timer System
#### The Disappearing Circle
- **Size**: 85-90% of viewport (responsive to device)
- **Animation**: Circle gradually "eaten away" as time progresses
- **Visual Feedback**: No numbers or text countdown
- **Effect**: Subtle pulsating gradient with breathing rhythm (4-second cycle)
- **Color Scheme**: Gradient transitions (purple → blue → teal)

#### Technical Implementation
- SVG-based circle with stroke-dasharray animation
- 60fps smooth animation updates
- Hardware-accelerated CSS transforms

### 2. Duration Options
- **Presets**: 1, 3, 5, and 15 minutes
- **UI**: Minimal pill selector at bottom of screen
- **Interaction**: Single tap to select
- **Visual**: Selected duration subtly highlighted

### 3. Meditation Types

#### Silence Mode
- Pure timer with ambient visual
- Optional soft background sound
- No voice guidance

#### Guided Sessions
- **Breath**: Synchronized breathing exercises
- **Body Scan**: Progressive muscle relaxation
- **Gratitude**: Mindfulness appreciation practice

### 4. Audio System
#### Components
- **Meditation Bells**: Traditional Tibetan bowl sound
  - Start bell: Single strike
  - End bell: Three gentle strikes
- **Voice**: OpenAI Shimmer voice for guided sessions
- **Background**: Optional ambient nature sounds

#### Technical Requirements
- Preload all audio assets
- Seamless playback without delays
- Volume controls (optional, hidden by default)

### 5. Controls
- **Primary**: Single play/pause button
- **Visibility**: Appears on tap/hover, fades after 3 seconds
- **Position**: Centered at bottom third of circle
- **Design**: Minimal, semi-transparent

## Design Principles

### Minimalism
- No unnecessary UI elements
- Hidden controls until needed
- Focus on the meditation experience

### Immersion
- Full-screen experience by default
- No distracting animations or transitions
- Smooth, predictable interactions

### Accessibility
- Large touch targets (minimum 44x44px)
- High contrast for controls
- Keyboard navigation support
- Screen reader compatibility

## Technical Specifications

### Frontend Stack
- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Animations**: CSS animations + React state

### Performance Requirements
- **Load Time**: < 2 seconds on 3G
- **Animation**: Consistent 60fps
- **Bundle Size**: < 200KB gzipped
- **Offline**: Full functionality after initial load

### Browser Support
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

### Responsive Design
- **Mobile First**: Optimized for phones
- **Breakpoints**:
  - Mobile: 320px - 768px
  - Tablet: 768px - 1024px
  - Desktop: 1024px+

## User Journey

### First Time User
1. Lands on app → sees full-screen circle
2. Taps circle → reveals duration options
3. Selects duration → timer starts
4. Meditation begins → circle slowly disappears
5. Session ends → completion bell + option to restart

### Returning User
1. App remembers last duration selection
2. Single tap to start meditation
3. Familiar, consistent experience

## Future Enhancements (v2)
- User profiles with meditation history
- Custom duration input
- Additional guided meditation types
- Dark/light theme toggle
- Meditation streaks and statistics
- Apple Watch / WearOS companion app
- Spotify/Apple Music integration for background audio

## Success Metrics
- **Engagement**: Average session completion rate > 80%
- **Retention**: 30-day retention > 40%
- **Performance**: Consistent 60fps animation on 90% of devices
- **Accessibility**: WCAG 2.1 AA compliance

## Technical Constraints
- No backend required for v1
- All data stored locally (localStorage)
- No user accounts or authentication
- Audio files hosted as static assets

## Launch Requirements
- Progressive Web App capabilities
- Prevent screen sleep during meditation
- Add to home screen prompt
- Basic analytics (privacy-focused)
- Share functionality for social media