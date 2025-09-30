EGSA Redesign

Modern redesign of the Egyptian Space Agency (EGSA) website built with Vite, React + TypeScript, Tailwind CSS, and an Express server for production serving.

![image](/attached_assets/image.png)
Tech Stack
- Vite + React + TypeScript
- Tailwind CSS
- shadcn/ui components
- wouter (routing)
- Express (production serving)

Features
- Theming: Light/Dark with persistence (localStorage) and a day/night toggle
- Animated starfield background (cursor trails), with day background swap
- Accessible navigation with desktop dropdown and mobile card menu
- Pages: Home, About EGSA, ISO Certificate, Policy and International Relations
- CEO section with expand/collapse
- Smooth UI transitions, hover-elevation/glow utilities

Quick Start
1. Install Node.js 18+.
2. Install dependencies:
   npm install
3. Start the development server (API + Vite):
   npm run dev
   - API: served on the same port as Vite via middleware in development
   - The app will open at http://localhost:5000 (proxied/start script dependent)

4. Build production assets:
   npm run build
5. Run production server:
   npm run start

File Structure
root/
  client/
    index.html
    src/
      components/
      pages/
      hooks/
      lib/
      main.tsx           (sets favicon to EGSA logo)
      index.css
  server/
  shared/
  attached_assets/
  vite.config.ts
  tailwind.config.ts
  tsconfig.json

Theming
- A custom useTheme hook toggles and persists theme, applying/removing the dark class on html.
- The day/night toggle (react-day-and-night-toggle) updates theme immediately.
- Hero background swaps: nebula in dark mode, day.png in light mode.

Navigation
- Desktop: top bar with dropdown under About us.
- Mobile: card-based menu with animated reveal (GSAP) listing key groups and links.

Pages and Sections
- Home sections include About, Missions, News, Gallery, Careers, and CEO.
- Standalone pages mounted under routes: /about, /iso, /policy.

Development Notes
- Windows support: server/index.ts disables reusePort on win32 to avoid ENOTSUP.
- ESM/CJS interop handled for react-day-and-night-toggle and shallowequal.
- Linting is enforced via TypeScript and editor configuration.

Assets
- Favicon is set to attached_assets/generated_images/egsa_logo.png at runtime in client/src/main.tsx.
- Backgrounds and images live under attached_assets/ and are aliased as @assets in code.

Scripts
- npm run dev - start dev server
- npm run build - build client assets
- npm run start - start production server

License
This project is provided for demonstration and internal use by EGSA. All rights reserved.

