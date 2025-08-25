# wanxio — Personal Portfolio (Under progress)

Status: UNDER PROGRESS — this project is not yet deployed. Development is ongoing; some animations and layout polish are still being tuned.

A short public summary: a personal/portfolio site built with Next.js, React, TypeScript and Framer Motion that demonstrates animated UI, a custom cursor, and small data visualizations.

---

## Quick start

1. Install dependencies

```bash
npm install
```

1. Run development server

```bash
npm run dev
```

1. Build for production

```bash
npm run build
npm start
```

1. Typecheck (optional)

```bash
npx tsc --noEmit
```

---

## Project status

- Deployed: No (work in progress)
- TypeScript: Typechecks currently pass locally (`npx tsc --noEmit`).
- Known focus areas: finalizing the navbar hover animation, circle-cursor integration behavior, cross-browser polish (Firefox), accessibility refinements.

---

## File / folder responsibilities (what each main file does)

Below is a short, practical map of the primary files and why they exist. Use this to quickly understand where to change behavior.

- `src/app/layout.tsx`
  - Purpose: Root layout component used by Next.js' app router. Renders global chrome like the navbar and page children. If you want a site-wide change to the header, edit or replace the navbar used here.

- `src/components/ui/navigation-menu.tsx`
  - Purpose: Canonical site navbar component (often exported as `MainNavbar`). Holds brand/logo, navigation links, responsive menu logic and site-wide header behavior.
  - Why we use it:
    - Single place to maintain header behavior across pages — avoid copying header code into multiple pages.
    - Encapsulates menu open/close state and responsive logic in one reusable component.
    - Makes it easy for `layout.tsx` to import the ready-made header without duplicating logic.
  - Notes: During prototyping there may be a local `SimpleNavbar` in `src/app/page.tsx` for experiments — move finalized code into `navigation-menu.tsx`.

- `src/app/page.tsx`
  - Purpose: Home / landing page. Hosts the hero, typed text helpers, and often a page-scoped `SimpleNavbar` used while experimenting with animations.
  - Why edit here: Good place to prototype new hero behaviors or try alternate navbar styles without impacting the canonical header.

- `src/components/CircleCursor.tsx`
  - Purpose: Implements a custom cursor (a circle) that follows the pointer and enlarges on hoverable targets.
  - Integration behavior: It toggles an `html.circle-hovering` class while active so other CSS can temporarily suppress native hover visuals — this prevents double-hover artifacts.
  - If you want both cursor and navbar hover at the same time, remove CSS rules that check `html.circle-hovering`.

- `src/components/ChartRadialGrid.tsx` & `src/components/SimpleRadialChart.tsx`
  - Purpose: Small data-visualization components used in the site. They provide radial chart UI and are mostly presentational.

- `src/components/MovingBoxesBackground.tsx` & `src/components/SplashLogo.tsx`
  - Purpose: Decorative/branding visuals used on the home page to improve perceived polish.

- `src/lib/animate.ts` & `src/lib/utils.ts`
  - Purpose: Shared animation helpers and utility functions used by multiple components.

- `src/app/globals.css`
  - Purpose: Global styles, resets, and hover rules. If a hover looks wrong across pages, start by checking this file.

- `public/` (SVGs, images)
  - Purpose: Static assets used by the site.

---

## Why `navigation-menu.tsx` is important (short, practical rationale)

- The navbar is a cross-cutting concern — every page uses it. `navigation-menu.tsx` is the place to keep header logic so the site has a single, maintainable source of truth for navigation and branding.
- It keeps state (mobile menu open/close, animation timing) encapsulated, and lets `layout.tsx` import a ready-to-render header. This reduces duplication and avoids divergent nav behavior across pages.

---

## Developer notes & how to approach common changes

- To change the site-wide navbar: edit `src/components/ui/navigation-menu.tsx` and verify `layout.tsx` imports it.
- To prototype a different navbar on one page: modify `src/app/page.tsx` (there may already be a local `SimpleNavbar` used for experiments).
- If you see a double hover (thin white line + large highlight): look for a `::before` pseudo-element on `.nav-link-direct` or a CSS rule that adds a small bar — remove it and use the Framer Motion highlight only.
- If hover is disabled while using the custom cursor: look for styles gated by `html.circle-hovering` and change that behavior if desired.

---

## Recommended immediate next steps (for finishing)

1. Move the finalized framer hover implementation from any experimental `SimpleNavbar` into `src/components/ui/navigation-menu.tsx`.
2. Decide whether the custom cursor should suppress CSS hover (`html.circle-hovering`) or run alongside the framer highlight; update CSS accordingly.
3. Test in Firefox and mobile browsers and finish accessibility focus states.

---

## Contribution & license

- Contributions: open an issue or PR describing what you want to change.
- License: none provided in this repo. Add a `LICENSE` file if you plan to publish under OSS terms.

---

If you'd like, I can now move the working framer hover into `navigation-menu.tsx`, remove the `html.circle-hovering` suppression, or run a quick cross-browser test and report the results — tell me which and I'll make that change and run a typecheck.
# Freelance
