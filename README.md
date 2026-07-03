# ARCVIL — Architecture, Engineering & Construction

A premium, production-ready single-page website for ARCVIL, a luxury
architecture, structural engineering and construction studio. Built with
React 19, TypeScript, Vite, Tailwind CSS and Framer Motion.

## ✦ Tech Stack

- **React 19** + **TypeScript** — strict typing across every component
- **Vite 6** — instant HMR, optimized production builds
- **Tailwind CSS 3** — custom design tokens (see `tailwind.config.js`)
- **Framer Motion** — scroll reveals, parallax hero, animated counters, carousel
- **React Icons** (Heroicons 2 / Font Awesome) — no custom icon build step
- **React Router 6** — wired and ready for future multi-page routes

## ✦ Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # type-checks then builds to /dist
npm run preview    # preview the production build locally
npm run lint        # ESLint (flat config)
```

Requires **Node.js 18.18+** (Node 20 LTS recommended).

## ✦ Project Structure

```
src/
  components/
    layout/       Navbar, Footer
    sections/      Hero, About, Services, Portfolio, Calculator,
                    WhyChooseUs, Statistics, Testimonials, Contact
    calculator/    QualitySelector, ResultCard (Calculator sub-components)
    ui/            Reveal, Button, SectionHeading, FormField, WhatsAppButton
  pages/           Home.tsx (composes all sections; ready for more routes)
  data/            Static content — services, projects, testimonials, stats
  hooks/           useScrolled, useCountUp
  utils/           costCalculator.ts, animations.ts (Framer Motion variants)
  types/           Shared TypeScript interfaces
  styles/          index.css (Tailwind layers + design tokens)
```

## ✦ Design System

| Token           | Value                          |
| --------------- | ------------------------------ |
| Background      | `#0A0A0A`                      |
| Card surface    | `#161616`                      |
| Accent (gold)   | `#C8A04A`                      |
| Text (primary)  | `#FFFFFF`                      |
| Text (secondary)| `#B5B5B5`                      |
| Display font    | Space Grotesk                  |
| Body font       | Manrope                        |

All tokens live in `tailwind.config.js` under `theme.extend.colors` and
`theme.extend.fontFamily` — change them once, and the whole site updates.

## ✦ Sections

1. **Navbar** — transparent on load, solidifies with blur on scroll; full mobile menu
2. **Hero** — fullscreen parallax image, animated headline, scroll indicator
3. **About** — two-column story with image reveal and stat callout
4. **Services** — six discipline cards with hover-lift and gradient wash
5. **Portfolio** — filterable masonry grid with hover detail overlay
6. **Cost Calculator** — live construction cost & material estimator (glass UI)
7. **Why Choose Us** — four numbered value-proposition cards
8. **Statistics** — scroll-triggered animated counters
9. **Testimonials** — auto-advancing luxury carousel
10. **Contact** — split layout: form + map + details + WhatsApp CTA
11. **Footer** — sitemap, services, socials, legal

## ✦ Construction Cost Calculator

The calculator (`src/utils/costCalculator.ts`) estimates cost and material
quantities from **built-up area**, **number of floors** and **construction
quality tier** using indicative per-sq.ft rates and standard Indian
construction material-consumption ratios. These are planning-stage estimates,
clearly labelled as such in the UI — replace the rate table with your
region's live pricing (or an API) before using in production for real quotes.

## ✦ Performance & SEO

- Route-level code splitting is ready via React Router; vendor/motion chunks
  are split in `vite.config.ts` for optimal caching
- All below-the-fold images use `loading="lazy"`; the hero image uses
  `fetchPriority="high"`
- Full meta description, keywords, canonical, Open Graph, Twitter Card and
  JSON-LD (`GeneralContractor`) structured data in `index.html`
- Respects `prefers-reduced-motion` globally (see `src/styles/index.css`)
- Visible focus rings on every interactive element for keyboard accessibility

## ✦ Customizing Content

All copy and imagery are centralized in `src/data/*.ts` — update services,
projects, testimonials, statistics and nav links there without touching
component code. Replace the Unsplash placeholder photography in
`src/data/projects.ts` and `src/components/sections/Hero.tsx` with your own
project photography before launch.

## ✦ Deploying

The build output in `/dist` is a static site — deploy to Vercel, Netlify,
Cloudflare Pages, or any static host. No server/runtime dependencies.

```bash
npm run build
# upload /dist
```

---

© ARCVIL Studio. Built with React, TypeScript & Tailwind CSS.
