# Backlog archive

Closed items. Kept as an audit trail with the commit that closed each one.

### BL-001 — Missing Open Graph preview image

- **Type:** fix
- **Closed:** 2026-12-21
- **Commit:** `feat(ui): add Open Graph preview image and theme-aware metadata`
- **Outcome:** Added a 1200x630 `public/og-image.png` generated from the site
  palette and declared its dimensions in the Open Graph and Twitter meta tags.

### BL-002 — Unused dependencies

- **Type:** chore
- **Closed:** 2026-12-21
- **Commit:** `chore(dev): prune unused dependencies`
- **Outcome:** Removed `@reduxjs/toolkit`, `@radix-ui/react-alert-dialog`,
  `lodash`, all `@fortawesome/*` packages and the `@tsparticles/*` packages
  (replaced by the Three.js hero scene). Icons are now Lucide only.

### BL-003 — Bundle size warning on build

- **Type:** perf
- **Closed:** 2026-12-21
- **Commit:** `feat(ui): redesign portfolio with Three.js hero and light/dark themes`
- **Outcome:** The Three.js scene is code-split into its own lazy chunk and the
  heavy React Three Fiber wrapper was dropped for a plain Three.js render loop,
  cutting the hero chunk from 938 kB to 530 kB and the main bundle from 781 kB
  to 594 kB.
