# yann | web development

Next.js portfolio rebuilt for stable multi-page navigation and EdgeOne Pages deployment.

## Pages
- `/` Home
- `/about` About
- `/products` Products
- `/school` School
- `/profile` Profile
- `/contact` Contact

All pages are separate routes. The only primary navigation is the fixed bottom navigation; the old hamburger/top dropdown has been removed to prevent navigation conflicts.

## EdgeOne Pages
Recommended settings:
- Framework: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `.next`

EdgeOne Pages supports the Next.js App Router. See the official EdgeOne framework guide for current deployment settings.


## Dual visual system

The site now contains two complete visual systems: `Dark Minimalist` and `Glassmorphism`. The Style control lives inside the persistent bottom navigation. Switching waits 2.4 seconds behind a full-screen loading transition, then applies the selected theme and persists it in localStorage.

The Glassmorphism system follows the supplied design specification: translucent layers, 20–40px blur, soft borders, ambient light, electric blue/violet/cyan accents, spacious editorial layout, and restrained motion.
