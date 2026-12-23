# Thalassa — Beneath the Surface
> **Mahi Global Innovations Private Limited · Creative Web Development Challenge 01**  
> An immersive 3D ocean storytelling portfolio with **two modes**: a cinematic personal portfolio (**Version 1**) and an instant client-side portfolio creator with shareable URLs (**Version 2**).

## Concept & Storytelling Journey
1. **0 ft — Sunlit Cove & Jumping Dolphin**: A bright light-blue coastal sky filled with golden-yellow sunlight, distant misty mountains, palm-lined island, lighthouse headland, clouds, and soaring gulls. A sleek dolphin leaps gracefully out of the sparkling waves and splashes back down with concentric ripples and droplets to reveal the introduction.
2. **Red Starfish Cursor**: After the splash, the desktop cursor transforms into an organic red starfish with gentle rotation, click ripples, hover glow, and a warm lantern aura in the deep dark navy abyss.
3. **Seamless Light-to-Dark Ocean Gradient**: Transitions shade-by-shade from **light blue & golden yellow sunlight** at the top → azure blue → cobalt blue → midnight navy → **deep dark navy blue** at the seabed (`16,500 ft`).
4. **Layer 01 (10–650 ft · Sunlight Zone)**: Volumetric yellow-gold sunbeams, caustics, clownfish, blue tangs, and sea turtles surrounding a bobbing glass **Message in a Bottle**. Clicking it bursts bubbles and opens a deckle-edged **torn-paper letter** with a small close (`×`) button.
5. **Layer 02 (650–1,300 ft · Azure Reef)**: Manta rays & reef fish glide behind iridescent **floating skill bubbles** with category filters, click-to-pop audio, and expandable proficiency notes.
6. **Layer 03 (1,300–3,300 ft · Twilight Zone)**: Bioluminescent moon jellyfish & lanternfish drift past **sunken brass-and-glass project capsules** with interactive detail modals.
7. **Layer 04 (3,300–10,000 ft · Midnight Navy)**: Anglerfish with glowing esca lures and comb jellies patrol a vertical **deep-sea experience cable** illuminated by your red starfish cursor.
8. **Layer 05 (10,000–13,500 ft · Abyssal Navy)**: Deep-sea glowing squids surround luminous pearl **achievement relics** and a central craft philosophy quote.
9. **Layer 06 (13,500–16,500 ft · Deep Seabed)**: Sculpted dark-navy seabed floor with hydrothermal glow and glowing coral, anchoring **LinkedIn, GitHub, Instagram, and Email** beacon stones (with one-click email copy) plus a CTA to launch Version 2.

## Version 2 — Instant Portfolio Builder (`Create Yours`)
Click **Create Yours** in the top navigation bar (or open `/#/create`) to enter your own name, greeting bubble, torn-paper letter, character outfit palette, skill bubbles, project capsules, journey milestones, and seabed social links. Your entire portfolio is compressed into a **shareable URL (`?ocean=...`)** with `lz-string` — **100% client-side, zero backend or signup needed**.

## Tech Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Three.js** (custom GLSL background & volumetric god-ray shaders, procedural 3D sea life, depth fog interpolation, interactive cursor lantern)
- **Framer Motion** (shoreline character choreography, parabolic stone flight, torn-paper modal, bubble physics)
- **Lenis** (smooth inertia scrolling synced with depth telemetry in **ft & m**)
- **Web Audio API** (zero-asset procedural waves, splash, hydrophone drone, cork pop, bubble pop, sonar ping)
- **lz-string** (URL-safe compression for shareable Version 2 links)

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com/).
3. Framework preset: **Vite** (`npm run build`, output `dist`).
4. `vercel.json` is already included for clean SPA routing.

## Customize Your Details (Version 1)
Edit [`src/data/defaultPortfolio.ts`](src/data/defaultPortfolio.ts) to update your name, bio letter, skills, projects, timeline, achievements, and real social links.
