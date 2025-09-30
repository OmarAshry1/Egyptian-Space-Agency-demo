# Egyptian Space Agency (EGSA) Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from leading space agencies (NASA, ESA, Australian Space Agency) with modern web animation techniques from React Bits. The design emphasizes a futuristic, scientific, and innovative aesthetic while maintaining professional credibility and accessibility.

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default)**
- Background Base: 210 20% 8% (Deep space blue-black)
- Background Secondary: 210 18% 12% (Elevated surfaces)
- Primary Brand: 200 95% 50% (Egyptian sky blue - vibrant, inspiring)
- Accent Glow: 180 100% 60% (Cyan - for futuristic accents and glowing effects)
- Text Primary: 0 0% 98% (Near white)
- Text Secondary: 210 15% 70% (Muted text)

**Light Mode (Optional Toggle)**
- Background: 0 0% 98%
- Primary: 200 85% 45%
- Text: 210 20% 15%

### B. Typography

**Font Families**
- Headlines: "Space Grotesk" or "Orbitron" (futuristic, geometric)
- Body Text: "Inter" or "DM Sans" (clean, highly readable)
- Accent/Data: "JetBrains Mono" (for mission codes, technical specs)

**Hierarchy**
- Hero Headline: 4xl to 7xl, font-bold, tracking-tight
- Section Headers: 3xl to 5xl, font-semibold
- Card Titles: xl to 2xl, font-medium
- Body: base to lg, font-normal, leading-relaxed

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 20, 24 (e.g., p-4, gap-8, py-20)
- Consistent section padding: py-20 md:py-32
- Card spacing: p-6 to p-8
- Grid gaps: gap-6 to gap-8

**Container Strategy**
- Max-width: max-w-7xl for content sections
- Full-width backgrounds for hero and immersive sections
- Responsive breakpoints: mobile-first approach

## Section-Specific Design

### Hero Section
**Layout**: Full viewport height (min-h-screen) with layered backgrounds
- Animated particle/star field background (subtle, performance-optimized)
- Parallax effect on scroll
- Central content with maximum z-index

**Content Structure**
- Egyptian Space Agency logo (top-left, glowing effect)
- Main headline with gradient text effect (cyan to blue)
- Subheading with typewriter or fade-in animation
- 2-3 CTA buttons with frosted glass effect (backdrop-blur-md bg-white/10)
- Floating/orbiting planets or satellites (decorative, positioned absolutely)

**Images**: No large hero image; instead use animated space-themed particle background with illustrated planets/satellites

### About EGSA Section
**Layout**: Two-column alternating layout on desktop, single column mobile

**Visual Treatment**
- Animated timeline with glow effects on milestones
- Card flip animations revealing achievement details
- Use of border gradients and glass-morphism effects
- Include mission patch icons and founding imagery from EGSA site

### Missions & Projects Section
**Layout**: 3-column grid (lg), 2-column (md), 1-column (mobile)

**Card Design**
- Image overlay with gradient fade (bottom to top)
- Hover effects: scale (1.02), glow border, elevated shadow
- Orbit path illustrations connecting cards
- Mission status badges (Active, Planned, Completed) with different glow colors

**Images**: Space mission renders, satellite imagery, orbital diagrams from EGSA media

### News & Updates Section
**Layout**: Masonry or card grid with featured article highlighting

**Animation Strategy**
- Scroll-triggered fade and slide-up (stagger delay)
- Featured article with larger card, animated border glow
- Published date with subtle fade-in
- Category tags with pill design and hover glow

**Images**: News thumbnails, event photos from EGSA news section

### Gallery/Media Section
**Layout**: Masonry grid with varying aspect ratios

**Interaction Design**
- Lightbox modal with blur background
- Image zoom on hover (scale: 1.05)
- Navigation arrows with glow effect
- Caption overlay with glass-morphism

**Images**: EGSA mission photos, satellite imagery, facility photos, team events

### Get Involved/Careers Section
**Layout**: Split layout - left content, right visual element

**Visual Elements**
- Animated call-to-action cards with glowing borders
- Floating application form or partnership inquiry button
- Illustrated icons for different programs (internships, research, partnerships)
- Gradient background with subtle animation

### Footer
**Layout**: Multi-column grid with clear information hierarchy

**Components**
- Logo with subtle glow animation
- Quick links organized by category
- Social media icons with hover glow effect
- Contact information with icons
- Newsletter signup with futuristic input styling
- Copyright and accessibility statement

## Component Library

**Buttons**
- Primary: Solid with glow effect on hover
- Secondary: Outline with backdrop-blur when on images
- Ghost: Transparent with border-glow on hover

**Cards**
- Glass-morphism: backdrop-blur-md with border and subtle shadow
- Elevated: Dark background with bright border-bottom accent
- Hover states: Increased glow, slight scale, shadow enhancement

**Navigation**
- Sticky header with blur background on scroll
- Smooth scroll to sections
- Active state with underline glow effect
- Mobile: Slide-in drawer with animated links

## Animation Strategy

**Performance-First Principles**
- Use CSS transforms and opacity for animations
- Implement intersection observer for scroll-triggered animations
- Lazy load heavy animation libraries
- Reduce motion for accessibility preferences

**Key Animations**
- Hero: Particle background (canvas-based), parallax on scroll
- Cards: Fade-up on scroll reveal, scale on hover
- Transitions: Page transitions with fade overlay
- Floating elements: Subtle orbit/hover animations (3-5s duration)
- Text: Gradient animation for highlights, typewriter for hero subtext

**React Bits Integrations**
- Orbiting objects around logo or key elements
- Scroll reveal components for content sections
- Interactive particle backgrounds
- Smooth page transitions

## Images

**Hero Section**: Animated particle/star background - no static image, use illustrated/3D planets and satellites positioned absolutely

**About Section**: EGSA building facade, team photos, founding ceremony images, agency patches

**Missions Section**: Satellite renders, orbital diagrams, mission patches, rocket launches, space technology

**News Section**: Event thumbnails, press conference photos, achievement celebrations

**Gallery**: High-resolution space imagery, facility tours, equipment close-ups, team collaboration photos, Egyptian landmarks from space

**Careers Section**: Diverse team working, research labs, mission control imagery

All images optimized with lazy loading, WebP format, and responsive srcset for performance.