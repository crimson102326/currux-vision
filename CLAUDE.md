# CRXVSN Website

## Stack

- **Astro** — static site generator, SSG by default
- **React** — only for shadcn/ui island components that require interactivity
- **Tailwind CSS** — all styling, no custom CSS unless absolutely necessary
- **shadcn/ui** — UI component library (React-based, used as Astro islands)
- **tailwindcss-motion** (Rombo) — animation utilities (https://rombo.co/tailwind/)
- **tailwindcss-intersect** — scroll-triggered animations via `intersect:` prefix
- **Bun** — package manager and script runner. Never use npm/yarn/pnpm
- **TypeScript** — strict mode

## Architecture

- Static-first: pages are pre-rendered HTML at build time
- React islands only where shadcn components need hydration (`client:load`, `client:visible`)
- Desktop-only layout (no mobile responsiveness for now)

## Styling Rules

- **All design system styles must be enforced through Tailwind utility classes**
- **Always use design system colors defined in the Tailwind config** — never use arbitrary color values (`text-[#abc123]`). The only exceptions are `black` and `white`
- No inline `style` attributes unless dynamic values require it
- No separate CSS files per component — use Tailwind classes
- Global CSS is limited to: Tailwind base/components/utilities layers, CSS custom properties for the design system (colors, spacing, typography)
- Use shadcn/ui theme tokens (CSS variables) for colors, borders, and radii

## Animations

All animations are handled by `tailwindcss-motion` (Rombo). **No custom `@keyframes`, no CSS animation definitions, no JS animation libraries.**

- Use Rombo utility classes: `motion-preset-*`, `motion-opacity-in-*`, `motion-translate-*`, `motion-scale-in-*`, etc.
- Scroll-triggered animations: use the `intersect:` prefix (e.g. `intersect:motion-preset-fade-lg`)
- Add `intersect-once` to prevent re-triggering on subsequent scrolls
- `Observer.start()` is initialized in the base layout

Tailwind config:
  plugins: [require('tailwindcss-motion'), require('tailwindcss-intersect')]

Base layout script:
  import { Observer } from 'tailwindcss-intersect'; Observer.start();

Example:
  <div class="intersect:motion-preset-fade-lg intersect-once">Content</div>

## Component Conventions

- Astro components (`.astro`) for static content — preferred by default
- React components (`.tsx`) only when using shadcn/ui or client-side state is needed
- Keep React islands small and focused — don't wrap entire pages in React
- shadcn components live in `src/components/ui/`
- Astro components live in `src/components/`

## Project Structure

src/
  components/       # Astro components
  components/ui/    # shadcn/ui React components
  layouts/          # Page layouts (includes Observer init)
  pages/            # Route pages
  styles/           # Global CSS (tailwind base + design tokens)
  lib/              # Utilities
