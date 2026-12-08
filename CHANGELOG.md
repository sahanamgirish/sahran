# Changelog

All notable changes to **SAHRAN** will be documented in this file using a milestone- and date-based format.

This changelog records significant additions, changes, removals, and fixes. For granular task tracking and approved decisions, see [planning.md](./planning.md).

---

## [M1.4] — 2026-12-08 — Verification, Testing & Documentation Sync *(M1 Complete)*

### Added
- Installed `@playwright/test` as a `devDependency` (with Chromium browser binary) and added `test:e2e` script to `package.json`, artifact ignores to `.gitignore`, `playwright.config.ts`, and `tests/e2e/shell.spec.ts`.
- Verified 6/6 Playwright E2E smoke tests passing against the production build (`npm.cmd run test:e2e`) alongside real-browser visual and accessibility inspections at `375px`, `768px`, `1024px`, and `1280px`.

### Changed
- Replaced the internal M1 status summary card and milestone labels in `src/app/page.tsx` (`#home`) and `src/components/SiteFooter.tsx` with neutral portfolio archive framing (`Collections Overview` directory).
- Removed `<Suspense>` from `src/app/projects/[slug]/page.tsx` while keeping `src/app/projects/[slug]/not-found.tsx`, eliminating a React `#419` hydration/streaming error on unknown slugs while preserving the styled not-found UI and `<meta name="robots" content="noindex">`.
- Synced `planning.md`, `README.md`, and `CHANGELOG.md` to reflect local M1 completion (awaiting review prior to first GitHub push).

### Notes
- Under `cacheComponents: true`, `/projects/unknown-slug` serves HTTP `200` with `<meta name="robots" content="noindex">` and the `not-found.tsx` UI because the Partial Prerendered shell begins streaming before `notFound()` runs; `next.config.ts` was preserved unchanged.

---

## [M1.3] — 2026-12-08 — Responsive Portfolio Shell *(Completed)*

### Added
- Created typed shell data modules in `src/data/navigation.ts` (9 primary navigation items) and `src/data/case-study-shell.ts` (11 structural case-study slots plus the `case-study-shell` M1 placeholder entry).
- Created shared shell components: `src/components/SiteHeader.tsx` (skip link, desktop nav, keyboard-accessible mobile drawer with inline SVG), `src/components/SiteFooter.tsx`, and `src/components/SectionFrame.tsx` (cohesive dark/parchment section framing).
- Implemented dedicated case-study route shell in `src/app/projects/[slug]/page.tsx` (async `params`, `generateStaticParams()`, `<Suspense>`, `notFound()`, and return-to-archive navigation) along with `src/app/not-found.tsx` and `src/app/projects/[slug]/not-found.tsx`.

### Changed
- Connected `SiteHeader`, `SiteFooter`, and `<main id="main-content">` in `src/app/layout.tsx`.
- Replaced the `create-next-app` landing page in `src/app/page.tsx` with the 9-section single-page portfolio homepage shell (`#home`, `#about`, `#education`, `#skills`, `#projects`, `#experience`, `#achievements`, `#resume`, `#contact`) using alternating Violet Ember dark and warm parchment surfaces and explicit `TBD` placeholders.
- Updated `planning.md` and `README.md` to reflect M1.3 completion while keeping M1.4 Playwright tests and M2+ work marked as pending.

---

## [M1.2] — 2026-12-08 — Design System & Visual Foundation *(Completed)*

### Added
- Defined the *Violet Ember* color palette, semantic dark/parchment surface tokens, WCAG-checked contrast text/focus tokens, `:focus-visible` indicators, selection styling, and `prefers-reduced-motion` CSS defaults in `src/app/globals.css` with Tailwind CSS v4 `@theme inline` mappings.

### Changed
- Replaced starter `Geist` / `Geist_Mono` fonts and `"Create Next App"` metadata in `src/app/layout.tsx` with `Cormorant Garamond` and `Manrope` via `next/font/google`, paired with a system monospace stack and `SAHRAN` root metadata.
- Updated `planning.md` and `README.md` to reflect M1.1/M1.2 completion while keeping M1.3+ and later milestones marked as planned.

---

## [M0] — 2026-12-08 — Project Definition & Documentation

### Added
- Created `planning.md` as the authoritative source of truth covering project vision, non-negotiable product principles, *Violet Ember* design direction, information architecture, unverified candidate project list, proposed stack, milestone plan (`M0`–`M6`), detailed `M0`/`M1` checklists, decisions log, and known unknowns.
- Created `CHANGELOG.md` to track milestone-level changes.

### Changed
- Replaced the default `create-next-app` boilerplate in `README.md` with SAHRAN project documentation accurately separating the existing starter baseline from planned milestones (`M1`–`M6`).

### Notes
- M0 documentation and M1 prerequisites (Hybrid Architecture, Cormorant Garamond / Manrope typography, Playwright E2E smoke testing, and dependency timing) are approved and signed off.
- No application source code (`src/`), dependencies (`package.json`), configuration files, `AGENTS.md`, or Git history (`master` at `98dde3d`) were modified during M0.
- `playwright` is approved as an M1 devDependency (not yet installed); `lucide-react` is deferred; `framer-motion` (`motion`) is deferred until M3; `Three.js` is out of scope.

---

## [Baseline] — 2026-12-08 — Initial Starter Scaffold (Pre-M0)

### Added
- Initial `create-next-app` workspace (`98dde3d Initial commit from Create Next App`) with Next.js `16.5.1`, React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), ESLint, starter `src/app/` files, and `AGENTS.md`.
