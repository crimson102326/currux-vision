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
- **Always use design system colors defined in the CSS theme** — never use arbitrary color values (`text-[#abc123]`). The only exceptions are `black` and `white`
- No inline `style` attributes unless dynamic values require it
- No separate CSS files per component — use Tailwind classes
- Global CSS is limited to: `@import "tailwindcss"`, `@theme inline` block for design tokens, CSS custom properties
- Use shadcn/ui theme tokens (CSS variables) for colors, borders, and radii
- Tailwind v4 uses CSS-first config — no JS config file. Plugins registered via `@plugin` / `@import` in `src/styles/globals.css`

## Animations

All animations are handled by `tailwindcss-motion` (Rombo). **No custom `@keyframes`, no CSS animation definitions, no JS animation libraries.**

- Use Rombo utility classes: `motion-preset-*`, `motion-opacity-in-*`, `motion-translate-*`, `motion-scale-in-*`, etc.
- Scroll-triggered animations: use the `intersect:` prefix (e.g. `intersect:motion-preset-fade-lg`)
- Add `intersect-once` to prevent re-triggering on subsequent scrolls
- `Observer.start()` is initialized in the base layout

CSS config (`src/styles/globals.css`):
  @plugin "tailwindcss-motion";
  @import "tailwindcss-intersect";

Base layout script:
  import { Observer } from 'tailwindcss-intersect'; Observer.start();

Example:
  <div class="intersect:motion-preset-fade-lg intersect-once">Content</div>

## Component Conventions
- Shared/repeatable parts must be extracted as components. 
- Astro components (`.astro`) for static content — preferred by default
- React components (`.tsx`) only when using shadcn/ui or client-side state is needed
- Keep React islands small and focused — don't wrap entire pages in React
Shared components:
- shadcn components live in `src/components/ui/`
- Astro components live in `src/components/`
Standardized UI components:
- Use `SectionTitle` and `SectionSubtitle` for all section headings — don't repeat heading styles inline
- Use `PrimaryButton` for all CTA buttons — don't duplicate button styles across components
- Repeatable UI patterns (section titles, subtitles, buttons) must be extracted into standardized Astro components
Page specific components:
- In case component is only used in one place, but better to keep it extracted for readability of the code, you place it in (directory)/components

## Project Structure

src/
  components/       # Astro components
  components/ui/    # shadcn/ui React components
  layouts/          # Page layouts (includes Observer init)
  pages/            # Route pages
  styles/           # Global CSS (tailwind base + design tokens)
  lib/              # Utilities


IMPORTANT: Some styles I will send directly from figma, it is not necessary to copy paste everything, only apply styles that are needed to achieve the expected visual result. 