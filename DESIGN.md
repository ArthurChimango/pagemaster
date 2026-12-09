# PageMaster — Design System (`DESIGN.md`)

## Visual Thesis
Swiss-Brazilian Architectural Press & Precision Engineering Studio: high-contrast alternation between deep obsidian ink (`#070B12`), mineral stone paper (`#F4F5F0`), crisp white (`#FFFFFF`), and committed electric cobalt (`#1D4ED8` / `#2457FF`). Zero ornamental eyebrows, zero generic equal-card templates, and tactile structural hierarchy.

## Color Tokens (`app/globals.css`)
- **Surfaces:**
  - `--surface-obsidian: #070B12` (Hero, Portfolio Exhibition, Footer)
  - `--surface-obsidian-soft: #0D1320` (Elevated dark frames)
  - `--surface-paper: #F4F5F0` (Process Ledger, Guarantees, FAQ)
  - `--surface-white: #FFFFFF` (Pricing, Form Surface)
  - `--surface-cobalt: #1D4ED8` (Conversion Close — 6.6:1 contrast with white)
  - `--surface-cobalt-strong: #2457FF` (Primary actions, progress spine, selection)
- **Ink (WCAG AA/AAA):**
  - `--ink-primary: #090E1A` (~18:1 on paper/white)
  - `--ink-secondary: #3E485C` (~8.5:1 on paper/white)
  - `--ink-on-dark: #F4F5F0` (~18:1 on obsidian)
  - `--ink-on-dark-muted: #B3C0D4` (~10.5:1 on obsidian)
  - `--wa-light-bg: #15803D` with `#FFFFFF` ink (~5.1:1 AA)
  - `--wa-dark-bg: #22C55E` with `#042411` ink (~8.1:1 AAA)

## Typography (`app/layout.js`)
- **Display:** `Bricolage Grotesque` (weights 500–800, `--font-display`), tracking floor `-0.035em`, balanced headings (`text-wrap: balance`).
- **Body / UI:** `Manrope` (weights 400–800, `--font-body`), measure capped at 48–68ch, `tabular-nums` on prices/timings.
- **Technical Specs:** `JetBrains Mono` (weights 400–600, `--font-mono`) reserved strictly for real domains, step indices, prices, and timelines.

## Motion & WebGL System
- **Animation Engine:** GSAP 3 + `ScrollTrigger` (`gsap.context()` per component with clean revert).
- **Smooth Scroll Engine:** `Lenis` (sole smooth-scroll engine, synced to `gsap.ticker` and `ScrollTrigger.update`, refreshed after `document.fonts.ready` and `load`, destroyed on unmount).
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, Lenis is never instantiated, ScrollTrigger animations and Three.js WebGL are completely bypassed, and final states render immediately.
- **Accessible Split Headings:** `SplitHeading` renders an unsplit `.sr-only` phrase for assistive tech and `aria-hidden="true"` word masks for visual choreography, remaining visible without JavaScript.
- **Three.js Decision:** Purposeful `HeroShaderCanvas` custom GLSL optical refraction light bed behind the hero monoliths; DPR capped at `1.75`, paused offscreen via `IntersectionObserver` and on `document.hidden`, throttled pointer input, zero per-frame allocations, context-loss recovery, full GPU disposal, and static CSS poster fallback.

## Icons & Media Provenance
- **Icons:** Solar linear icons via `@iconify/react` + offline-registered subset from `@iconify-json/solar` (`app/components/SolarIcon.js`, zero runtime network requests).
- **Hero Artwork:** Original studio-generated architectural obsidian-glass triptych (`public/assets/hero-stage.jpg`).
- **Portfolio Media:** Verified pre-existing client showcase photography (`public/assets/images/*`).
