# SAHRAN

A personal software engineering portfolio presented through the aesthetic of **The Enchanted Archive** (*The Hidden Archive* / *The Living Manuscript*).

SAHRAN is designed as a **professional engineering portfolio first and an atmospheric experience second**—pairing warm editorial reading surfaces and dark archive tones (*Violet Ember*) with clear, recruiter-friendly navigation and zero gamified gating.

> **Current Status:** `M1 — Complete (Verified locally; awaiting review before first GitHub push)`  
> The Violet Ember design system, approved typography, shared responsive header/footer shell, 9-section portfolio homepage shell (`/`), dedicated case-study route shell (`/projects/[slug]`), and Playwright E2E smoke tests are implemented and verified locally. Verified portfolio content (M2), archive entrance (M3), and GitHub push have **not** started yet (see [planning.md](./planning.md) and [CHANGELOG.md](./CHANGELOG.md)).

---

## Purpose & Key Principles

- **Recruiter-ready clarity:** Conventional navigation labels (`Home / Welcome`, `About`, `Education`, `Skills`, `Projects`, `Experience`, `Achievements and Certifications`, `Resume`, `Contact`) remain immediately visible and accessible.
- **No hidden content or gamification:** No XP, currency, health bars, quests, puzzles, or forced animations blocking access to information.
- **Purposeful craft:** Selective celestial, botanical, architectural arch, and antique gold motifs balanced across dark atmospheric sections and warm parchment reading surfaces.
- **Accessible & performant:** Built for mobile, tablet, and desktop responsiveness, keyboard navigation, and reduced-motion support.

---

## Feature Status: Implemented vs. Planned

### Currently Implemented
- Initial Next.js `16.5.1` App Router starter baseline, TypeScript, ESLint, and Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`).
- Project governance and planning documentation (`planning.md`, `README.md`, `CHANGELOG.md`, and generated `AGENTS.md`).
- **M1.2 Design System & Visual Foundation:**
  - *Violet Ember* color palette, dark atmospheric and warm parchment surface tokens, and WCAG-checked contrast tokens mapped into Tailwind CSS v4 `@theme inline` ([src/app/globals.css](./src/app/globals.css)).
  - `Cormorant Garamond` (display/editorial serif) and `Manrope` (UI/body sans-serif) loaded via `next/font/google`, paired with a system monospace stack for technical labels/code ([src/app/layout.tsx](./src/app/layout.tsx)).
  - Baseline `:focus-visible` ring styles, text rendering/selection rules, and `prefers-reduced-motion` defaults.

- **M1.3 Responsive Portfolio Shell:**
  - Typed navigation and case-study placeholder data ([src/data/navigation.ts](./src/data/navigation.ts), [src/data/case-study-shell.ts](./src/data/case-study-shell.ts)).
  - Persistent responsive header (with skip-to-content link, desktop nav, and keyboard-accessible mobile toggle using inline SVG) and footer ([src/components/SiteHeader.tsx](./src/components/SiteHeader.tsx), [src/components/SiteFooter.tsx](./src/components/SiteFooter.tsx), [src/components/SectionFrame.tsx](./src/components/SectionFrame.tsx)).
  - Single-page homepage shell ([src/app/page.tsx](./src/app/page.tsx)) with all 9 required sections (`#home` through `#contact`) alternating dark atmospheric and warm parchment surfaces with `TBD` placeholders.
  - Dynamic case-study route shell ([src/app/projects/[slug]/page.tsx](./src/app/projects/[slug]/page.tsx)) with `generateStaticParams()`, `notFound()` handling, 11 structural case-study slots, and return navigation to `/#projects` and `/`, plus styled [not-found.tsx](./src/app/not-found.tsx) boundaries.
- **M1.4 Verification & Playwright E2E Smoke Suite:**
  - Playwright configuration ([playwright.config.ts](./playwright.config.ts)) running against a production build (`next build && playwright test`) and E2E suite ([tests/e2e/shell.spec.ts](./tests/e2e/shell.spec.ts)) covering homepage structure, all 9 sections, desktop & keyboard mobile navigation, case-study & unknown-slug handling, `375px`/`768px`/`1280px` overflow checks, `prefers-reduced-motion`, focus-visible rings, and zero unexpected browser errors.

### Planned Features (Not Yet Implemented)
- **M2 — Portfolio Content & Sections:** Verified biographical, education, skills, experience, achievements/certifications, resume, contact, and confirmed project entries *(evaluating candidate entries: PentestAI, Cerberus, Agentic AI for Explainable Traffic Congestion Analysis, Smart Pantry, RePlate)*.
- **M3 — Archive Entrance & Interactions:** Skippable `"Enter the Archive"` doorway, purposeful transitions, and contact workflow.
- **M4 — Visual Refinement:** Selective archive motifs (celestial, botanical, arches, antique gold hairlines) and responsive polish.
- **M5 — QA, Accessibility & SEO:** WCAG AA audit, metadata/SEO, performance tuning, and full automated tests.
- **M6 — Deployment:** Production release on Vercel.

---

## Technology Stack

### Installed Baseline & Dev Tooling (`package.json`)
- **Framework:** Next.js `16.5.1` (App Router, `cacheComponents: true`, `partialPrefetching: true`)
- **UI Runtime:** React `19.3.1` & React DOM `19.3.1`
- **Language:** TypeScript (`^5`)
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` (`4.3.3`)
- **Linting:** ESLint (`^10`) with `eslint-config-next` (`16.5.1`)
- **E2E Testing:** `@playwright/test` (`devDependency`, Chromium browser binary)

### Deferred Additions *(Not Yet Installed)*
- **Motion (Deferred until M3):** `framer-motion` (or `motion`) for entrance and navigation interactions
- **Icons (Deferred):** `lucide-react` (prefer existing capabilities, CSS, or inline SVG where appropriate)
- **Hosting & VCS:** GitHub (first push after M1 review) & Vercel (M6)

---

## Installation & Local Development

### Prerequisites
- Node.js (compatible with Next.js `16.5.1` and React `19.3.1`)
- `npm`

### Commands

```bash
# Install dependencies (node_modules is already present if freshly scaffolded)
npm install

# Start the local development server (http://localhost:3000)
npm run dev

# Run ESLint (Windows PowerShell: use npm.cmd if npm.ps1 is blocked)
npm run lint

# Create a production build
npm run build

# Start the production server locally after building
npm run start

# Build and run Playwright E2E smoke tests
npm run test:e2e
```

---

## Project Structure

### Current Structure (M1 Complete)

```text
sahran/
├── public/                     # Default starter SVG assets (pending M2+ curation)
├── src/
│   ├── app/
│   │   ├── projects/[slug]/
│   │   │   ├── not-found.tsx   # Case-study route 404 boundary
│   │   │   └── page.tsx        # Dedicated project case-study shell
│   │   ├── favicon.ico
│   │   ├── globals.css         # Violet Ember tokens, @theme inline, accessibility defaults
│   │   ├── layout.tsx          # Root layout, Cormorant Garamond + Manrope, SiteHeader/SiteFooter
│   │   ├── not-found.tsx       # Root 404 page
│   │   └── page.tsx            # 9-section single-page portfolio homepage shell
│   ├── components/
│   │   ├── SectionFrame.tsx    # Shared section frame for dark/parchment surfaces
│   │   ├── SiteFooter.tsx      # Responsive archive footer
│   │   └── SiteHeader.tsx      # Sticky header, skip link, desktop & mobile nav
│   └── data/
│       ├── case-study-shell.ts # M1 case-study placeholder shell & 11 structural slots
│       └── navigation.ts       # 9 primary navigation items
├── tests/
│   └── e2e/
│       └── shell.spec.ts       # M1 Playwright E2E smoke test suite
├── AGENTS.md                   # Generated Next.js 16.5.1 agent guidance (preserved)
├── CHANGELOG.md                # Milestone- and date-based change history
├── eslint.config.mjs           # ESLint configuration
├── next.config.ts              # Next.js configuration (Turbopack CSS & caching flags)
├── package.json                # Project manifest and scripts (incl. test:e2e)
├── planning.md                 # Authoritative project plan, decisions, and checklists
├── playwright.config.ts        # Playwright Chromium config targeting production server
├── README.md                   # Project overview and setup documentation
└── tsconfig.json               # TypeScript configuration
```

*Planned structure additions (M2+):* verified portfolio data modules and curated media assets (`M2`).

---

## Environment Configuration

No environment variables are currently required.

If a server-backed contact form, analytics integration, or external service is approved in a later milestone (M2–M6), required `.env.local` keys and setup instructions will be documented here (without ever committing secrets to source control).

---

## Testing Instructions

- **Current state (M1):** `@playwright/test` is installed as a `devDependency` with Chromium configured in [playwright.config.ts](./playwright.config.ts).
- **Commands:**

```bash
# Build production bundle and run Playwright E2E smoke tests
npm run test:e2e

# Run Playwright tests directly (reuses running server on port 3100 if present, or starts next start)
npx playwright test
```

*(On Windows PowerShell where `npm.ps1` execution policy is restricted, use `npm.cmd` and `npx.cmd`.)*

- **M1 E2E Smoke Coverage ([tests/e2e/shell.spec.ts](./tests/e2e/shell.spec.ts)):**
  - Homepage loads (`/`) with landmarks, approved fonts (`Cormorant Garamond` + `Manrope`), single `<h1>`, all 9 section IDs, desktop navigation anchors, and working skip-to-content link.
  - Mobile navigation toggle (`375px`) operates via keyboard (`Enter`/`Space`), closes on `Escape` (returning focus to the toggle) and on link click.
  - Case-study route (`/projects/case-study-shell`) renders all 11 structural slots and returns cleanly to `/#projects`.
  - Unknown dynamic slugs (`/projects/unknown-slug`) render the styled not-found UI with `<meta name="robots" content="noindex">` *(note: HTTP `200` is returned by Next.js `cacheComponents: true` streaming before `notFound()` runs)*.
  - Zero horizontal overflow across `375px`, `768px`, and `1280px`, `prefers-reduced-motion` (`scroll-behavior: auto`), visible `:focus-visible` rings on dark and parchment surfaces, and zero unexpected console/page errors.
- **Expanded QA (M5):** Accessibility audits, full content checks, and additional E2E coverage will be expanded in **M5**.

---

## Deployment Instructions

- **Proposed platform:** Vercel.
- **Current state (M1):** Not yet deployed and no GitHub remote is configured.
- **Planned workflow:**
  1. Complete and verify **M1** locally, then create the GitHub repository and push after approval.
  2. Connect the verified repository to Vercel for preview builds and **M6** production deployment.

---

## Documentation Governance

See [planning.md](./planning.md) for the authoritative project scope, product principles, approved decisions, known unknowns, and milestone checklists, and [CHANGELOG.md](./CHANGELOG.md) for milestone change history.
