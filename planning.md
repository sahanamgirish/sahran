# SAHRAN — Project Plan & Authoritative Source of Truth

> **Project Status:** `M1 — Complete (verified locally; awaiting review before first GitHub push)`  
> **Working Brand Name:** SAHRAN (current working name; may be revisited later at the user's discretion)  
> **Last Updated:** 2026-12-08

---

## Status Legend

Use these status markers consistently across all checklists and tracking tables:

- `[ ]` Not started
- `[x]` Completed and verified
- `[~]` In progress
- `[!]` Blocked or awaiting a decision

---

## 1. Project Overview and Vision

**SAHRAN** is a personal software engineering portfolio presented through the aesthetic and experiential lens of **The Enchanted Archive**, centered on the core experience **The Hidden Archive** and supported by **The Living Manuscript**.

The visitor should feel as though they are stepping into a thoughtfully curated, atmospheric archive and exploring its collections—while always experiencing a clear, fast, recruiter-friendly software engineering portfolio.

### Core Positioning
- **Portfolio first, immersive experience second:** Professional clarity, scannability, and hiring-manager/recruiter usability always take precedence over thematic ornament.
- **Not a game:** SAHRAN is explicitly **not** a gaming website containing a resume. Immersion comes from atmosphere, typography, restraint, palette contrast, and purposeful transitions—never from gameplay mechanics or hidden information.

---

## 2. Non-Negotiable Product Principles

1. **Professional presentation and recruiter usability take priority** over decorative novelty.
2. **Core portfolio information must be effortless to locate:** Projects, skills, experience, resume, and contact details must remain immediately accessible.
3. **Never hide important information behind puzzles or gameplay.**
4. **No gamification:** No XP, currency, health bars, forced quests, boss battles, or unnecessary game mechanics.
5. **Restrained motion and visual effects:** Avoid excessive 3D, heavy animations, and distracting decorative effects.
6. **Accessible, responsive, and performant:** Must work cleanly across mobile, tablet, and desktop viewports, support keyboard navigation, and respect reduced-motion preferences.
7. **Every interaction must have a clear purpose.** Do not introduce features merely because they seem impressive.
8. **Scope discipline:** Challenge requirements or ideas that would make the portfolio distracting, childish, or unnecessarily complicated.
9. **Change governance:** Do not alter approved product or design decisions without presenting the rationale and receiving explicit user approval.
10. **Factual integrity:** Never fabricate project details, technologies, outcomes, awards, metrics, or contributions.

---

## 3. Brand Identity and Design Direction

- **Brand:** `SAHRAN` *(approved working brand name; may be revisited later if the user chooses)*.
- **Primary Concept:** *The Enchanted Archive*.
- **Main Experience:** *The Hidden Archive*.
- **Supporting Influence:** *The Living Manuscript*.
- **Entrance Concept:** An ornate archive doorway paired with a concise welcome message and an elegant `"Enter the Archive"` interaction.
  - **Mandatory constraint:** The entrance must be immediately skippable and must never block or delay access to portfolio content.
- **Atmosphere & Surface Strategy:**
  - Sophisticated, atmospheric, warm, mysterious, and memorable.
  - Combine **dark atmospheric sections** (deep ink / plum) with **warm light reading surfaces** (warm parchment) to maintain editorial readability for long-form content, project summaries, and experience entries.
- **Visual Motifs (use selectively; do not place every motif everywhere):**
  - Celestial symbols, stars, and constellations.
  - Restrained botanical illustrations.
  - Occasional architectural arches and ornamental frames.
  - Antique gold accents and linework.
  - Parchment-inspired editorial reading surfaces.

---

## 4. Design Tokens and Typography Decisions

### 4.1 Approved Initial Color Palette — *Violet Ember*

These initial tokens are approved as design references and may be refined through explicit design decisions during implementation:

| Token Name | Hex | Intended Role (Initial Reference) | Status |
| :--- | :--- | :--- | :--- |
| Deep Ink | `#17141B` | Primary dark atmospheric background | `[x]` Initial reference approved |
| Plum | `#29202D` | Elevated dark surfaces, cards, navigation drawers | `[x]` Initial reference approved |
| Muted Wine | `#553343` | Secondary accents, subtle structural dividers, hover states | `[x]` Initial reference approved |
| Muted Violet | `#8C719A` | Interactive highlights, secondary text/accents on dark | `[x]` Initial reference approved |
| Rose / Blush | `#D8BDB8` | Soft light accents, subtle highlights on dark backgrounds | `[x]` Initial reference approved |
| Antique Gold | `#A98A53` | Ornamental hairlines, focal accents, restrained borders | `[x]` Initial reference approved |
| Warm Parchment | `#F2EAE0` | Warm light editorial reading surfaces | `[x]` Initial reference approved |

*Note:* Dark-ink foreground text tokens for Warm Parchment surfaces, semantic status colors (focus rings, error/success states), and WCAG contrast pairings must be defined and verified in **M1** when CSS theme tokens are implemented.

### 4.2 Typography Decisions

| Decision Area | Current State | Status |
| :--- | :--- | :--- |
| Display / Editorial Serif Font | `Cormorant Garamond` (via `next/font`, subject to compatibility check) | `[x]` Approved (D-09) |
| Body / UI Sans-Serif Font | `Manrope` (via `next/font`, subject to compatibility check) | `[x]` Approved (D-09) |
| Monospace Font (technical tags/code) | System monospace stack (only where technical labels or code require it) | `[x]` Approved (D-09) |
| Type scale & section rhythm | Base body `line-height` and font variables set in M1.2; editorial heading scale & section rhythm added in M1.3 | `[x]` Implemented in M1.3 (`SectionFrame` + page hierarchy) |

---

## 5. Information Architecture

### 5.1 Hybrid Portfolio Structure

SAHRAN uses a **Hybrid Architecture** combining a central single-page homepage with dedicated project case-study routes:

- **Central Single-Page Portfolio Homepage (`/`):**
  - Serves as the **primary visitor and recruiter experience**.
  - Houses all **nine required portfolio sections** on a single scrollable page so every essential recruiter-facing detail (summary, skills, experience, projects overview, education, certifications, resume, and contact) remains immediately accessible without extra clicks or page transitions.
  - Project cards in the `Projects` section summarize verified highlights and link to dedicated case-study pages when deeper technical context is warranted.
- **Dedicated Project Case-Study Pages (`/projects/[slug]`):**
  - Provide focused, long-form technical walkthroughs for projects that benefit from detailed explanation.
  - Supported content structure *(verified information only—never fabricated)*:
    - Problem statement and objectives
    - System architecture and technologies used
    - Implementation details and individual contributions
    - Technical challenges and verified outcomes
    - Screenshots / demonstrations and repository or live links
  - **Mandatory navigation rule:** Every case-study page must provide clear, prominent navigation back to the main archive (homepage and `#projects` section).
- **Archive Entrance Integration (M3):**
  - When implemented in M3, the `"Enter the Archive"` doorway must lead directly into the **main portfolio homepage**—never into a separate application, hub, or dashboard—and must remain skippable and non-blocking for direct URLs (including case-study pages).

### 5.2 Primary Navigation & Content Areas

The site must retain familiar, recruiter-friendly navigation labels. Archive-inspired labels may serve as subtle secondary subtitles or thematic accents, **never** as replacements for clear conventional labels.

| Order | Conventional Label (Required) | Archive Subtitle (Optional) | Status |
| :--- | :--- | :--- | :--- |
| 1 | Home / Welcome | `[!]` Optional / TBD | `[ ]` Content & copy pending (M2/M3) |
| 2 | About | `[!]` Optional / TBD | `[ ]` Content pending (M2) |
| 3 | Education | `[!]` Optional / TBD | `[ ]` Content pending (M2) |
| 4 | Skills | `[!]` Optional / TBD | `[ ]` Content pending (M2) |
| 5 | Projects | `[!]` Optional / TBD | `[ ]` Content pending verification (M2) |
| 6 | Experience | `[!]` Optional / TBD | `[ ]` Content pending (M2) |
| 7 | Achievements and Certifications | `[!]` Optional / TBD | `[ ]` Content pending (M2) |
| 8 | Resume | `[!]` Optional / TBD | `[ ]` Asset/format pending (M2) |
| 9 | Contact | `[!]` Optional / TBD | `[ ]` Mechanism pending (M2/M3) |

### 5.3 Candidate Projects (Unverified)

The following five entries are **unconfirmed candidate projects**. None of their implementation details, technologies, outcomes, awards, metrics, or repository links are verified yet and **must not be fabricated**:

1. **PentestAI** — `[!]` Unverified candidate (confirm scope, role, stack, status, links in M2)
2. **Cerberus** — `[!]` Unverified candidate (confirm scope, role, stack, status, links in M2)
3. **Agentic AI for Explainable Traffic Congestion Analysis** — `[!]` Unverified candidate (confirm scope, role, stack, status, links in M2)
4. **Smart Pantry** — `[!]` Unverified candidate (confirm scope, role, stack, status, links in M2)
5. **RePlate** — `[!]` Unverified candidate (confirm scope, role, stack, status, links in M2)

---

## 6. Feature Requirements

| ID | Feature | Description & Guardrails | Target Milestone | Status |
| :--- | :--- | :--- | :--- | :--- |
| F-01 | Responsive Application Shell | Mobile, tablet, and desktop layout with persistent, accessible navigation across the 9 homepage sections plus baseline case-study route shell with return-to-archive navigation | M1 | `[x]` Implemented and verified in M1.3–M1.4 |
| F-02 | Violet Ember Theme & Surface System | Design tokens supporting mixed dark atmospheric and warm parchment reading surfaces with verified contrast | M1 | `[x]` Tokens & base styles implemented (M1.2) |
| F-03 | Structured Portfolio Content Sections | Clear presentation of About, Education, Skills, Projects, Experience, Achievements/Certifications, Resume, Contact on the main homepage | M2 | `[ ]` Not started |
| F-04 | Project Cards & Dedicated Case-Study Pages | Scannable homepage project cards linking to dedicated `/projects/[slug]` case studies (problem statement, objectives, architecture, technologies, implementation, individual contributions, challenges, outcomes, screenshots/demos, repo links — verified info only) with clear navigation back to the main archive | M2 | `[ ]` Not started |
| F-05 | Resume Access | Direct viewing and/or download of resume without gatekeeping | M2 | `[ ]` Not started |
| F-06 | Contact Workflow | Clear, reliable contact options (details/mechanism to be confirmed) | M2 / M3 | `[ ]` Not started |
| F-07 | Archive Entrance ("Enter the Archive") | Ornate doorway + brief welcome + skippable transition leading into the main portfolio homepage (not a separate app or dashboard); must not delay or block access to content, and must honor direct deep-links and `prefers-reduced-motion` | M3 | `[ ]` Not started |
| F-08 | Subtle Archive Motifs & Transitions | Selective celestial, botanical, architectural arch, and antique gold details; purposeful motion only | M3 / M4 | `[ ]` Not started |
| F-09 | Accessibility, SEO, Performance & Tests | Semantic HTML, keyboard/screen-reader accessibility, metadata/OG tags, Core Web Vitals checks, automated test coverage | M5 | `[ ]` Not started |
| F-10 | Production Deployment | Vercel deployment with clean build, verified environment config, and release verification | M6 | `[ ]` Not started |

---

## 7. Proposed Technical Stack

### 7.1 Verified Existing Workspace Baseline

The repository was initialized prior to M0 with `create-next-app` (commit `98dde3d` on branch `master`):

| Package / Tool | Installed Version | Notes |
| :--- | :--- | :--- |
| Next.js (`next`) | `16.5.1` | App Router (`src/app/`), `cacheComponents: true`, `partialPrefetching: true` in `next.config.ts` |
| React (`react`, `react-dom`) | `19.3.1` | React 19 runtime |
| TypeScript (`typescript`) | `^5` | Configured via `tsconfig.json` |
| Tailwind CSS (`tailwindcss`) | `4.3.3` | Integrated via `@tailwindcss/turbopack` (`4.3.3`) and `@import "tailwindcss";` in `src/app/globals.css` |
| ESLint (`eslint`, `eslint-config-next`) | `^10` / `16.5.1` | Configured via `eslint.config.mjs` |
| Local Git | Initialized (`master`) | Initial commit `98dde3d`; no GitHub remote configured yet |

### 7.2 Proposed & Approved Additional Dependencies

> **Policy:** Follow the approved dependency timing in `D-10` and `D-11`. Verify compatibility before installing deferred dependencies in later milestones.

| Dependency | Purpose | Current Status |
| :--- | :--- | :--- |
| `@playwright/test` (devDependency) | Browser-level end-to-end smoke testing for M1+ | `[x]` Installed & verified in M1.4 (`chromium` binary installed) |
| `framer-motion` (or `motion`) | Purposeful entrance and navigation interactions | `[ ]` Deferred until M3 (D-11) — not installed |
| `lucide-react` | UI iconography (prefer existing capabilities, CSS, or inline SVG) | `[ ]` Deferred (D-11) — not installed |
| `vitest` / `jest` | Unit/component testing | `[ ]` Excluded from M1 unless concrete requirement emerges & is approved (D-10) |
| `three` (Three.js) | 3D rendering | Out of scope (D-11) |
| GitHub Remote & Vercel | Source hosting (first push after M1 review) and deployment (M6) | `[ ]` Planned — no remote created during M1 |

---

## 8. Architecture Decisions and Rationale

| ID | Decision | Rationale | Status |
| :--- | :--- | :--- | :--- |
| AD-01 | **Next.js App Router (`src/app/`) with Server Components by default** | Matches installed Next.js `16.5.1` architecture; minimizes client JS bundle and improves initial load and SEO. Interactive pieces (navigation drawer, entrance state, motion wrappers) will be isolated as small `"use client"` islands. | `[x]` Baseline direction |
| AD-02 | **Follow Next.js 16 `AGENTS.md` guidance** | `AGENTS.md` warns of breaking changes vs. older Next.js versions; consult `node_modules/next/dist/docs/` before writing Next.js application code in M1+. | `[x]` Mandatory guardrail |
| AD-03 | **Tailwind CSS v4 CSS-first `@theme` tokens** | Project uses Tailwind CSS `4.3.3` with `@theme inline` in `src/app/globals.css`; defining Violet Ember palette and typography tokens as CSS custom properties keeps styling consistent across dark and parchment surfaces. | `[x]` Implemented in M1.2 |
| AD-04 | **Typed content/data layer separate from UI components** | Storing verified portfolio data (projects, experience, education, skills, certifications) in structured TypeScript modules keeps content separate from presentation and prevents unverified placeholder text from leaking unnoticed. | `[~]` Shell data modules created in M1.3 (`src/data/`); M2 content pending |
| AD-05 | **Non-blocking entrance architecture** | Direct URLs or section anchors must remain immediately usable; entrance overlay/state must never gate DOM visibility or crawlable portfolio content. | `[x]` Approved principle |
| AD-06 | **Hybrid routing: Single-page homepage (`/`) + dedicated case-study pages (`/projects/[slug]`)** | Keeps all 9 essential portfolio sections immediately scannable for recruiters on the homepage while giving complex engineering projects dedicated editorial space for architecture, implementation, and outcomes—with clear navigation back to the main archive and an M3 entrance leading directly into `/`. | `[x]` Approved architecture |

---

## 9. Milestones and Deliverables

| Milestone | Scope & Key Deliverables | Key Gate | Status |
| :--- | :--- | :--- | :--- |
| **M0** | **Project definition and documentation.** Workspace inspection, `planning.md`, `README.md`, `CHANGELOG.md`, aligned governance & checklists. No app code, dependency installs, or Git changes. | User review & approval of M0 docs + M1 prerequisites | `[x]` Completed and verified |
| **M1** | **Application foundation and initial visual shell.** Independently testable SAHRAN Next.js foundation using the approved Hybrid Architecture (`/` + `/projects/[slug]`), Violet Ember visual direction, Cormorant Garamond / Manrope / system monospace typography, responsive navigation, and Playwright E2E smoke tests. **First GitHub push milestone.** | Build, lint, Playwright smoke tests, and manual visual review pass; user approves M1 before first GitHub push | `[x]` Completed & verified locally (awaiting user review for first push) |
| **M2** | **Portfolio content and main sections.** Verified biographical, education, skills, experience, achievements, resume, contact, confirmed homepage project cards, and verified dedicated project case-study pages integrated into structured components. | All placeholder content replaced with user-verified data | `[ ]` Not started |
| **M3** | **Archive entrance, navigation and interactions.** Skippable "Enter the Archive" doorway leading directly into the main portfolio homepage (not a separate app or dashboard), section navigation polish, purposeful motion transitions, and contact interactions. | Entrance skippable, reduced-motion compliant, zero content gating | `[ ]` Not started |
| **M4** | **Visual refinement and responsive experience.** Selective celestial/botanical/arch/gold motifs, editorial parchment typography polish, mobile-to-ultrawide layout tuning. | Visual review across breakpoints; zero decorative clutter | `[ ]` Not started |
| **M5** | **Accessibility, performance, SEO and testing.** WCAG contrast/keyboard/ARIA audit, metadata/OG/sitemap, Core Web Vitals optimization, full automated test suite. | All checks pass with zero skipped assertions | `[ ]` Not started |
| **M6** | **Deployment and final release.** Production Vercel deployment, final smoke tests, documentation & changelog release sign-off. | Live production verification | `[ ]` Not started |

---

## 10. Detailed Task Checklist

### M0 — Project Definition and Documentation

- [x] Inspect workspace contents, existing Git state (`master` at `98dde3d`), `package.json`, `next.config.ts`, `tsconfig.json`, and `AGENTS.md`.
- [x] Propose root documentation structure and plan for user review prior to making edits.
- [x] Create authoritative `planning.md` with principles, Violet Ember palette, IA, unverified candidate projects, milestones, decisions log, and checklists.
- [x] Replace starter `README.md` with accurate SAHRAN documentation distinguishing implemented vs. planned state.
- [x] Create `CHANGELOG.md` recording the initial scaffold baseline and M0 documentation deliverables.
- [x] Verify `AGENTS.md`, starter source files (`src/`), `package.json`, lockfile, and Git history remain completely untouched.
- [x] User review and sign-off on M0 documentation and M1 prerequisite decisions (Hybrid Architecture, Cormorant Garamond / Manrope typography, Playwright smoke testing, and dependency timing).

### M1 — Application Foundation and Initial Visual Shell *(First GitHub Push Milestone)*

> **Note:** The existing `create-next-app` starter scaffold alone does **not** satisfy M1. M1 must deliver an independently testable SAHRAN foundation reflecting the approved visual direction and responsive shell.

#### M1.1 — Pre-Implementation Alignment & Compatibility
- [x] Confirm initial shell layout architecture: Hybrid Architecture (single-page portfolio homepage `/` + dedicated project case-study routes `/projects/[slug]`).
- [x] Confirm typography font pairing: `Cormorant Garamond` (display/editorial serif), `Manrope` (body/UI sans-serif), and system monospace stack where required (`D-09`).
- [x] Confirm M1 testing strategy and dependency timing: Playwright approved as M1 devDependency for E2E smoke testing; Vitest/Jest not introduced in M1 unless approved; Lucide React deferred; Framer Motion/Motion deferred until M3; Three.js out of scope (`D-10`, `D-11`).
- [x] Verify `next/font` compatibility for `Cormorant Garamond` and `Manrope` with the existing Next.js `16.5.1` / React `19.3.1` configuration.
- [x] Read relevant Next.js `16.5.1` documentation in `node_modules/next/dist/docs/` per `AGENTS.md` before writing application code.
- [x] Install Playwright as a `devDependency` (`@playwright/test` + Chromium browser binary).

#### M1.2 — Design System & Visual Foundation
- [x] Define *Violet Ember* color tokens, surface pairings (dark ink/plum vs. warm parchment), and WCAG-verified foreground/accent/focus tokens in `src/app/globals.css` (`@theme inline`).
- [x] Configure `Cormorant Garamond` and `Manrope` cleanly via `next/font/google` in `src/app/layout.tsx` (with system monospace stack for technical labels/code where required) and update root metadata/title (`SAHRAN`).
- [x] Establish base text rendering, selection styles, `:focus-visible` ring styles, and `prefers-reduced-motion` CSS defaults in `src/app/globals.css`.

#### M1.3 — Responsive Portfolio Shell
- [x] Establish editorial heading type scale and section spacing rhythm across dark and parchment shells (`src/components/SectionFrame.tsx`).
- [x] Build the persistent responsive header/navigation shell (`src/components/SiteHeader.tsx`) with desktop navigation, keyboard-accessible mobile menu toggle (`aria-expanded`, Escape handling), skip-to-content link, and clear labels for all 9 areas (`Home`, `About`, `Education`, `Skills`, `Projects`, `Experience`, `Achievements`, `Resume`, `Contact`) using inline SVG (no Lucide).
- [x] Build the responsive footer shell (`src/components/SiteFooter.tsx`) with quick links and neutral portfolio framing.
- [x] Implement the central single-page homepage (`src/app/page.tsx`) with all 9 stable section IDs (`#home`, `#about`, `#education`, `#skills`, `#projects`, `#experience`, `#achievements`, `#resume`, `#contact`), alternating dark atmospheric and warm parchment surfaces, neutral `Collections Overview` archive directory, and explicit M2 `TBD` markers (zero fabricated content).
- [x] Implement the baseline dedicated project case-study route shell (`src/app/projects/[slug]/page.tsx` + `not-found.tsx`) with async `params`, `generateStaticParams()`, 11 structural case-study slots, `notFound()` handling, and clear navigation back to `/#projects` and `/`.
- [x] Implement keyboard-accessible navigation, skip-to-main-content target, and mobile-first responsive layouts (`overflow-x-clip`, `min-h-[44px]` targets).
- [x] Verify rendered layout, navigation interactions, and zero horizontal overflow in a real Chromium browser across mobile (`375px`), tablet (`768px`), and desktop (`1024px`, `1280px`) viewports.

#### M1.4 — Verification, Docs Sync & First GitHub Push Prep
- [x] Replace internal homepage M1 status summary card and footer milestone jargon with neutral portfolio framing (`src/app/page.tsx`, `src/components/SiteFooter.tsx`).
- [x] Investigate `/projects/unknown-slug` HTTP `200` status under `cacheComponents: true`: verified Next.js `16.5.1` streams the Partial Prerendered shell first and emits `<meta name="robots" content="noindex">` + `not-found.tsx` UI; preserved `next.config.ts` and documented limitation.
- [x] Configure `playwright.config.ts`, `test:e2e` script, and `.gitignore`, and run `tests/e2e/shell.spec.ts` (6/6 passed) covering homepage, all 9 sections, desktop/mobile navigation, keyboard/Escape behavior, case-study route, return-to-archive navigation, unknown-slug not-found UI, `375px`/`768px`/`1280px` overflow checks, `prefers-reduced-motion`, focus-visible rings on dark & parchment surfaces, and zero unexpected browser errors.
- [x] Perform real-browser visual and accessibility inspection across desktop (`1280px`, `1024px`), tablet (`768px`), and mobile (`375px`) viewports (screenshots inspected; zero visual/contrast/overflow defects).
- [x] Run `npm.cmd run lint`, `npx.cmd tsc --noEmit`, `npm.cmd run build`, and `npm.cmd run test:e2e` cleanly with zero errors.
- [x] Update `planning.md`, `README.md`, and `CHANGELOG.md` to reflect M1 verification accurately.
- [!] Request explicit user approval to review M1, create the GitHub remote, and perform the first GitHub push.

### M2–M6 — High-Level Planned Milestones *(To be expanded into granular tasks at milestone entry)*

- [ ] **M2:** Gather, verify, and integrate real portfolio content across the single-page homepage (About, Education, Skills, Projects cards, Experience, Achievements/Certifications, Resume, Contact) and populate dedicated project case-study pages (problem statement, objectives, architecture, technologies, implementation, individual contributions, challenges, outcomes, screenshots/demos, repository links — verified information only) with clear navigation back to the main archive.
- [ ] **M3:** Implement skippable "Enter the Archive" entrance doorway leading directly into the main portfolio homepage (not a separate application or dashboard), navigation enhancements, purposeful transitions (with `framer-motion`/`motion` if approved), and contact workflow.
- [ ] **M4:** Apply selective archive visual motifs (celestial/constellations, restrained botanicals, architectural arches, antique gold hairlines) and refine responsive editorial typography.
- [ ] **M5:** Complete accessibility (WCAG AA), performance, SEO metadata/sitemap, and comprehensive automated test verification.
- [ ] **M6:** Configure and verify Vercel production deployment and publish final release documentation.

---

## 11. Acceptance Criteria for Each Milestone

| Milestone | Acceptance Criteria |
| :--- | :--- |
| **M0** | `planning.md`, `README.md`, and `CHANGELOG.md` exist, agree on scope/status/stack, distinguish implemented vs. planned work, record decisions without fabricating answers, leave starter code, `AGENTS.md`, dependencies, and Git history untouched, and receive user sign-off. *(Satisfied)* |
| **M1** | Independently testable SAHRAN Next.js application passes `npm.cmd run build`, `npm.cmd run lint`, `npx.cmd tsc --noEmit`, and `npm.cmd run test:e2e` (6/6 Playwright E2E smoke tests covering homepage load, all 9 sections, section navigation, project case-study routes, return-to-archive navigation, unknown-slug not-found UI, `375px`/`768px`/`1280px` overflow checks, `prefers-reduced-motion`, focus visibility, and zero unexpected browser errors); distinct real-browser visual review passes; implements Violet Ember palette, `Cormorant Garamond` / `Manrope` / system monospace typography, and Hybrid Architecture shell without unapproved dependencies (`Vitest`/`Jest` excluded; `lucide-react` deferred; `framer-motion`/`motion` deferred to M3; `Three.js` out of scope); contains no fabricated claims; updates docs; and awaits user approval before first GitHub push. *(Local verification satisfied)* |
| **M2** | All 9 homepage areas render verified user-supplied content; homepage project cards link to dedicated case-study pages where applicable; every case study contains only verified technical details (problem, objectives, architecture, tech, implementation, contributions, challenges, outcomes, demos, repo links) and clear back-to-archive navigation; Resume and Contact remain directly accessible without gating. |
| **M3** | "Enter the Archive" doorway leads directly into the main portfolio homepage (not a separate application or dashboard), is skippable in one action, does not block direct access to homepage anchors or case-study URLs, respects `prefers-reduced-motion`, and all interactions serve a clear usability or atmospheric purpose. |
| **M4** | Visual motifs enhance atmosphere without cluttering readability; dark and parchment surfaces maintain clear hierarchy across mobile, tablet, and desktop viewports. |
| **M5** | Keyboard-only navigation and screen-reader landmarks work cleanly; WCAG AA contrast checks pass; SEO metadata/OG tags are present; full test suite passes with zero skipped assertions. |
| **M6** | Live Vercel deployment serves the verified build cleanly; production smoke checks pass; `README.md`, `planning.md`, and `CHANGELOG.md` reflect the released state. |

---

## 12. Decisions Log

| ID | Date | Decision | Rationale / Notes | Status |
| :--- | :--- | :--- | :--- | :--- |
| D-01 | 2026-12-08 | Working brand name is **SAHRAN**; concept is **The Enchanted Archive** (*The Hidden Archive* / *The Living Manuscript*). | Approved by user. Name can be revisited later if desired; not an M0 blocker. | Approved |
| D-02 | 2026-12-08 | Portfolio usability and recruiter clarity take strict precedence over thematic immersion; zero game mechanics or gated content. | Approved non-negotiable product principle. | Approved |
| D-03 | 2026-12-08 | Adopt **Violet Ember** initial palette (`#17141B`, `#29202D`, `#553343`, `#8C719A`, `#D8BDB8`, `#A98A53`, `#F2EAE0`) with mixed dark + warm parchment surfaces. | Approved initial creative direction; contrast-checked foregrounds to be added in M1. | Approved |
| D-04 | 2026-12-08 | Core baseline stack: Next.js App Router, TypeScript, Tailwind CSS, Git/GitHub, Vercel. | Next.js `16.5.1`, React `19.3.1`, TS, and Tailwind `4.3.3` present in starter scaffold; per D-11 and Section 7.2, Playwright is approved for M1, Framer Motion (`motion`) is deferred until M3, Lucide React is deferred, and Three.js is out of scope. | Approved (Baseline) |
| D-05 | 2026-12-08 | Retain conventional recruiter-friendly navigation labels for all 9 sections; archive labels may only complement, never replace. | Prevents thematic ambiguity from hurting recruiter usability. | Approved |
| D-06 | 2026-12-08 | Preserve existing local Git repository (`master`, commit `98dde3d`), `AGENTS.md`, and starter files during M0; delay first GitHub push until M1 is complete and verified. | Explicit user instruction during M0 approval. | Approved |
| D-07 | 2026-12-08 | Existing `create-next-app` scaffold alone does not satisfy M1; M1 must deliver a custom, independently testable SAHRAN foundation. | Explicit user requirement to ensure M1 is a meaningful, testable milestone. | Approved |
| D-08 | 2026-12-08 | Adopt **Hybrid Architecture**: central single-page portfolio homepage (`/`) containing all 9 sections + dedicated project case-study pages (`/projects/[slug]`). | Homepage remains the primary recruiter experience with all essential details immediately accessible; project cards can link to detailed case studies (verified data only) with clear navigation back to the main archive; M3 entrance leads into `/`. | Approved |
| D-09 | 2026-12-08 | **Typography:** Display/editorial serif `Cormorant Garamond`; body/UI sans-serif `Manrope`; system monospace stack only where technical labels or code require it. | Prefer `next/font` integration subject to compatibility with existing Next.js `16.5.1` / React `19.3.1` config; preserve balance between enchanted archive atmosphere and professional readability. | Approved |
| D-10 | 2026-12-08 | **M1 Testing:** Use Playwright for browser-level E2E smoke testing; do not introduce Vitest or Jest during M1 unless a concrete requirement emerges and is approved. | Verify homepage loading, all 9 homepage sections, section navigation, project case-study routes, return-to-archive navigation, desktop/mobile viewport rendering, critical browser errors, and successful production build. Distinguish automated test coverage from manual visual review. | Approved |
| D-11 | 2026-12-08 | **Dependency Timing:** Playwright approved for M1 as devDependency; Lucide React deferred (prefer existing capabilities, CSS, or inline SVG); Framer Motion / Motion deferred until M3; Three.js not part of current scope. | None of these packages are installed during M0; Playwright will be installed when M1 begins. | Approved |

---

## 13. Change History

| Date | Milestone | Summary |
| :--- | :--- | :--- |
| 2026-12-08 | Pre-M0 | Workspace initialized via `create-next-app` (commit `98dde3d` on `master`) with Next.js `16.5.1`, React `19.3.1`, Tailwind CSS `4.3.3`, TypeScript, ESLint, and `AGENTS.md`. |
| 2026-12-08 | M0 | Created `planning.md`, replaced starter `README.md`, and created `CHANGELOG.md` without modifying application source code, dependencies, or Git history. |
| 2026-12-08 | M0 | Recorded approved Hybrid Architecture decision (single-page homepage `/` + dedicated project case-study pages `/projects/[slug]`) in `planning.md`. |
| 2026-12-08 | M0 | Recorded approved M1 prerequisite decisions (`D-09` Typography, `D-10` M1 Testing, `D-11` Dependency Timing), updated M1 checklist/acceptance criteria, and marked M0 complete and approved. |
| 2026-12-08 | M1.1–M1.2 | Completed M1.1 compatibility inspection against Next.js `16.5.1` docs and implemented M1.2 design system & visual foundation in `src/app/globals.css` and `src/app/layout.tsx` (Violet Ember tokens, `Cormorant Garamond` + `Manrope` via `next/font/google`, system monospace stack, `:focus-visible`, selection, and `prefers-reduced-motion` defaults). |
| 2026-12-08 | M1.3 | Built responsive portfolio shell (`SiteHeader`, `SiteFooter`, `SectionFrame`), typed shell data (`src/data/navigation.ts`, `src/data/case-study-shell.ts`), 9-section homepage shell (`/`), and `/projects/[slug]` case-study route shell + `not-found.tsx` boundaries with lint, typecheck, production build, and HTTP route verification passing; browser visual/Playwright verification remains pending M1.4. |
| 2026-12-08 | M1.4 | Replaced homepage M1 status card with neutral `Collections Overview` archive directory, installed `@playwright/test` + Chromium, added `playwright.config.ts` and `tests/e2e/shell.spec.ts` (6/6 passing), completed real-browser visual & accessibility inspection across `375px`/`768px`/`1024px`/`1280px`, verified `cacheComponents: true` unknown-slug behavior, and synced documentation. |

---

## 14. Deferred Ideas and Explicitly Rejected Ideas

### Explicitly Rejected / Out-of-Scope Ideas
- **Gamification mechanics:** XP systems, virtual currency, health bars, forced quests, boss battles, inventory puzzles, or unlockable-resume challenges.
- **Gated core information:** Hiding projects, skills, experience, resume, or contact behind interactive riddles or mandatory multi-step animations.
- **Excessive 3D / Three.js / heavy decorative effects:** Heavy WebGL/3D scenes (`Three.js` is explicitly not part of current scope per `D-11`) or continuous decorative animations that degrade performance, battery life, or readability.
- **Opaque archive-only navigation:** Replacing clear labels (`Projects`, `Experience`, `Resume`, `Contact`) with cryptic thematic titles.

### Deferred Ideas (Revisit Only at Designated Milestones or If Justified)
- **Framer Motion / Motion:** Deferred until **M3** when archive entrance and navigation interactions are implemented (`D-11`).
- **Lucide React:** Deferred (`D-11`); prefer existing capabilities, CSS, or inline SVG where appropriate.
- **Vitest / Jest:** Not introduced during M1 unless a concrete requirement emerges and is approved (`D-10`).
- Optional subtle archive subtitles accompanying conventional section headings (evaluate in M2/M3).
- Subtle interactive constellation or manuscript index enhancements (evaluate in M3/M4 only if lightweight, accessible, and purposeful).
- Optional sound/ambient toggles — **do not pursue** unless explicitly requested and strictly opt-in/non-intrusive.

---

## 15. Known Unknowns and Items Requiring User Confirmation

### A. Decisions Needed Before or At M1 Kickoff
- *None — all M1 kickoff prerequisites (`D-08` Hybrid Architecture, `D-09` Typography, `D-10` M1 Testing, `D-11` Dependency Timing) are resolved and approved.*

### B. Portfolio Content & Implementation Unknowns *(Deferred to M1-end / M2–M6; NOT M0 or M1-kickoff blockers)*
1. **GitHub repository target (end of M1):** Confirm target GitHub repository name/visibility/URL before the first push after M1 verification passes.
2. **Portfolio owner details (M2):** Full display name/title for bio, About narrative, Education entries, Skills list, Experience history, and Achievements & Certifications.
3. **Candidate project verification (M2):** Confirmation of which of the 5 candidate projects (`PentestAI`, `Cerberus`, `Agentic AI for Explainable Traffic Congestion Analysis`, `Smart Pantry`, `RePlate`) should be included, along with verified descriptions, roles, technologies, outcomes, dates, and repository/live links.
4. **Resume deliverable (M2):** Whether to host a downloadable PDF, an interactive structured resume view, or both.
5. **Contact mechanism (M2/M3):** Direct email/social links only vs. a contact form (and if a form is desired, choice of email delivery provider and required environment variables).
6. **Entrance interaction details (M3):** Exact welcome copy, whether doorway state persists per session (`sessionStorage`) once entered/skipped, and direct-route bypass rules.
7. **Hosting & domain details (M6):** Custom domain and analytics preferences for Vercel deployment.
8. **Dynamic case-study HTTP 404 vs. streamed `200 + noindex` (M5 SEO check):** Under `cacheComponents: true`, `/projects/unknown-slug` returns HTTP `200` with `<meta name="robots" content="noindex">` and renders `not-found.tsx` because the Partial Prerendered shell starts streaming before `notFound()` runs (and removing `<Suspense>` eliminated React #419 while keeping `not-found.tsx` working). If a hard HTTP `404` status code is later required for crawlers or analytics, evaluate Next.js 16 `proxy.ts` slug validation in **M5** without disabling `cacheComponents`.
