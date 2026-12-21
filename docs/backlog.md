# Backlog

Open work for this repository. Finished items move to `docs/backlog-archive.md`.

Last reviewed: 2026-12-21

## BL-004 — Audit remaining screens for light-theme contrast

- **Type:** fix
- **Status:** open
- **Added:** 2026-12-21
- **Notes:** The redesign introduced a light theme. Both palettes were checked
  in Chrome at desktop and mobile widths, but the project screenshots embedded
  in the project cards are dark UIs and read oddly on the light background.
  Consider a subtle frame or dimming behind them.

## BL-005 — Add the EmailJS repository secrets

- **Type:** chore
- **Status:** open
- **Added:** 2026-12-21
- **Notes:** The deploy workflow injects `VITE_EMAILJS_SERVICE_ID`,
  `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` from repository
  secrets, but none are set yet, so the built bundle ships empty credentials
  and the contact form cannot send. The previously published site had the same
  problem (its bundle also contained `void 0` for the service id), so this was
  never working in production. Add the three values under
  **Settings → Secrets and variables → Actions**, then re-run the deploy
  workflow.

## BL-006 — Retire the legacy gh-pages branch and workflow

- **Type:** chore
- **Status:** open
- **Added:** 2026-12-21
- **Notes:** Pages now publish through `.github/workflows/deploy.yml`. The old
  `gh-pages` branch and GitHub's auto-generated `pages-build-deployment`
  workflow are still present and act as a fallback. Delete both once the
  Actions deployment is trusted, or keep the branch as a manual fallback.

