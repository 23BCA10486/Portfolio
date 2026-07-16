# Mukul Chauhan — Portfolio

A premium, animated, dark-themed developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP-ready tooling, React Three Fiber, and Lenis smooth scroll.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create a production build:

```bash
npm run build
npm run start
```

## Stack

- **Next.js 15** (App Router, TypeScript, Turbopack dev server)
- **Tailwind CSS v4** for styling, driven by design tokens in `src/app/globals.css`
- **Framer Motion** for scroll reveals, page/element transitions, magnetic buttons and the tilt-card interaction
- **React Three Fiber / Three.js** for the animated 3D neural network in the hero
- **Lenis** for buttery smooth scrolling (auto-disabled when the visitor prefers reduced motion)
- **Lucide React** for iconography (GitHub/LinkedIn marks are hand-drawn in `src/components/ui/BrandIcons.tsx` since lucide-react no longer ships brand icons)
- **@fontsource** self-hosted fonts (Space Grotesk / Inter / JetBrains Mono) — no runtime dependency on Google Fonts

## Project structure

```
src/
  app/
    layout.tsx        — fonts, metadata, providers
    page.tsx           — assembles all sections
    globals.css         — design tokens (colors, type, glass, signature "neural-thread")
    sitemap.ts            — SEO sitemap
  components/
    layout/              — Header, Footer, Loader, ScrollProgress, CursorGlow, CommandPalette, providers
    sections/              — Hero, About, Skills, Projects, Certifications, Resume, Contact
    three/                   — NeuralNetwork (R3F hero background)
    ui/                        — MagneticButton, TiltCard, SectionHeading, BrandIcons
  data/
    content.ts                    — all resume-derived copy in one place
public/
  resume.pdf                        — downloadable resume (swap with an updated version any time)
```

## Customizing content

All text — the summary, timeline, skills, projects, and certifications — lives in `src/data/content.ts`. Edit that file and every section updates automatically; there's no copy duplicated in the components themselves.

To update the downloadable resume, replace `public/resume.pdf` with a new file of the same name.

To point the project/GitHub links at real repositories, update `liveUrl` / `githubUrl` in `src/data/content.ts`, and update `profile.github` with your actual GitHub handle.

## Design system

- **Background:** `#09090B` (dark) / soft white in light mode, toggled with the sun/moon icon in the header (persisted in `localStorage`)
- **Accents:** indigo `#4F46E5` → blue `#3B82F6` → cyan `#06B6D4` gradient, used consistently across CTAs, glows and highlights
- **Signature element:** the "neural thread" — a pulsing vertical line connecting timeline nodes in the About section, echoing the animated network in the hero
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels/data — a nod to the developer identity)

## Extra features implemented

- Dark / light mode toggle
- Command palette (`Ctrl/Cmd + K`) for quick navigation and actions
- Custom cursor glow (desktop only, respects `prefers-reduced-motion`)
- Scroll progress bar
- Cinematic loading screen
- Magnetic buttons and 3D tilt project cards
- Typing animation in the hero subtitle
- Scroll-triggered reveal animations throughout
- SEO metadata + sitemap
- Reduced-motion support and visible focus states for accessibility

## Notes

- The contact form has no backend wired up — submitting it opens the visitor's email client pre-filled with their message, addressed to the email in `src/data/content.ts`. Swap in a real API route (e.g. Resend, Formspree) when you're ready to collect submissions server-side.
- A GitHub contribution graph and live visitor counter were intentionally left out of this build since they need a real GitHub username and a persistence layer (e.g. a small API route + database) to be genuine rather than placeholder data. Once you share a GitHub handle and a preferred backend, both can be wired in cleanly.
