# Backlog

Open work for this repository. Finished items move to `docs/backlog-archive.md`.

Last reviewed: 2026-12-20

## BL-001 — Missing Open Graph preview image

- **Type:** fix
- **Status:** open
- **Added:** 2026-12-20
- **Notes:** `index.html` points `og:image` and `twitter:image` at
  `/og-image.png`, but no such file exists in `public/`. Social previews
  therefore render without an image. Either add a `public/og-image.png`
  (1200x630) or drop the two meta tags.

## BL-002 — Unused dependencies

- **Type:** chore
- **Status:** open
- **Added:** 2026-12-20
- **Notes:** `@reduxjs/toolkit`, `@radix-ui/react-alert-dialog` and `lodash`
  are declared in `package.json` but never imported. Remove them once
  confirmed unused, or adopt them for future work.

## BL-003 — Bundle size warning on build

- **Type:** perf
- **Status:** open
- **Added:** 2026-12-20
- **Notes:** `pnpm build` reports a chunk larger than 500 kB after
  minification (single JS bundle). Consider route/component level dynamic
  imports or `manualChunks` in `vite.config.ts` if startup performance
  becomes a concern.
