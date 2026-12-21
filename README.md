# Portfolio Website

Personal portfolio website of **Willow Diamada** — a software developer building
web, mobile, and API systems that help teams expand, upgrade, and maintain the
software they rely on. It presents an overview of my skills, experience, and
projects, with live demos and an email contact form.

Live site: `https://spectrMeltdown.github.io/portfolio/`
Repository: `https://github.com/spectrMeltdown/portfolio`

## Frontend-only by design

This project is **intentionally frontend-only for now**. It is a static site
served by GitHub Pages from the repository `github.com/spectrMeltdown/portfolio`,
so there is no server, database, or backend to deploy or maintain.

Everything runs in the browser:

- Content (about, skills, experience, projects) lives in `src/content/portfolio.ts`
  and is rendered by the sections under `src/app/`.
- Project screenshots are bundled from `src/assets/projects/`.
- The contact form submits directly to [EmailJS](https://www.emailjs.com/) from
  the browser; no API of mine relays the message.
- The resume is a static PDF in `src/assets/`.

A backend may be introduced later (for example, for project analytics or a
server-side contact endpoint), but nothing in the current architecture requires
one.

## Features

- Full-bleed [Three.js](https://threejs.org/) hero: a faceted orb whose 20 faces
  carry tech logos (React, TypeScript, Docker, Odoo, …). Hover a face to see it
  dissolve into shards, click to pulse it, drag to spin and fling it. Lazy
  loaded so it never blocks first paint, and replaced by a static gradient when
  WebGL or motion is unavailable
- Light and dark themes with a persisted toggle, applied before first paint to
  avoid a flash of the wrong palette
- Animated elements using [Motion](https://motion.dev/) (`motion/react`)
- Hero section with a downloadable resume PDF, availability status and key
  facts
- About and skills overview grouped by domain, plus a work experience timeline
- Project showcase with live-demo links, GitHub links where the code is
  open-source, an image carousel and an accessible lightbox dialog
- Contact form that sends emails to me via EmailJS, validated with
  [Zod](https://zod.dev/) and [React Hook Form](https://react-hook-form.com/),
  with visible inline errors and toast feedback
- Sticky navigation with an active-section indicator and a full-screen mobile
  menu
- Accessible by default: skip link, focus-visible rings, keyboard-operable
  dialog, and `prefers-reduced-motion` support throughout

## Technologies used

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- shadcn/ui + Radix UI
- Motion
- Three.js
- simple-icons (tech logos on the hero orb)
- next-themes (light/dark)
- EmailJS
- React Hook Form + Zod
- Embla Carousel
- Lucide icons
- Sonner (toasts)
- Self-hosted Manrope + JetBrains Mono (via Fontsource)
- Git + GitHub Pages

## Getting started

### Prerequisites

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) (the repository ships a `pnpm-lock.yaml`)

### Install

```bash
pnpm install
```

### Environment variables

The contact form needs three EmailJS credentials. Copy the example file and
fill in the values from your EmailJS account:

```bash
cp .env.example .env
```

| Variable                    | Purpose                  |
| --------------------------- | ------------------------ |
| `VITE_EMAILJS_SERVICE_ID`  | EmailJS service ID       |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID      |
| `VITE_EMAILJS_PUBLIC_KEY`  | EmailJS public key       |

These values are exposed to the browser by design — EmailJS public keys are
meant to be shipped to the client. Never put private or account-level secrets
in a `VITE_` variable.

### Scripts

| Command        | Description                                   |
| -------------- | --------------------------------------------- |
| `pnpm dev`     | Start the Vite dev server                    |
| `pnpm build`   | Type-check with `tsc -b` and build to `dist/` |
| `pnpm preview` | Serve the production build locally           |
| `pnpm lint`    | Run ESLint (Prettier rules included)         |

## Theming

Colors are defined once as CSS custom properties in `src/index.css` and exposed
to Tailwind as semantic tokens (`bg-background`, `text-muted-foreground`,
`border-border`, `bg-primary`, …). The light palette lives on `:root`, the dark
palette on `.dark`.

To change the accent, edit `--primary` in both blocks. The hero 3D scene reads
its colors from the same palette, so it follows the active theme.

## Deployment

The site is deployed automatically by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Every push to
`main` runs lint → build → publish; you can also trigger it manually from the
Actions tab with **Run workflow**.

The workflow uses the official GitHub Pages actions
(`actions/configure-pages`, `actions/upload-pages-artifact`,
`actions/deploy-pages`), so it needs a one-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source → GitHub Actions**
2. **Settings → Secrets and variables → Actions → Repository secrets** — add
   the three EmailJS values below so the built site can send mail:

   | Secret                       |
   | ---------------------------- |
   | `VITE_EMAILJS_SERVICE_ID`   |
   | `VITE_EMAILJS_TEMPLATE_ID`  |
   | `VITE_EMAILJS_PUBLIC_KEY`   |

3. Push to `main` (or run the workflow manually) and wait for the **Deploy**
   job to finish. The site is then served from
   `https://spectrMeltdown.github.io/portfolio/`.

The old `gh-pages` branch is no longer used and can be deleted once the first
workflow run succeeds.

`vite.config.ts` sets `base: "/portfolio/"` so assets resolve correctly under
the `github.com/spectrMeltdown/portfolio` project site. If the repository is
renamed or moved, update `base` to match the new project path.

## Project structure

```text
src/
├── app/            # Page sections: Hero, About, Experience, Projects, Contact, Footer
├── assets/         # Images and the resume PDF
├── components/
│   ├── layout/     # Navbar and ambient background
│   ├── three/      # Lazy-loaded Three.js hero scene
│   ├── theme-*.tsx # Theme provider and toggle
│   └── ui/         # shadcn/ui primitives plus project card, badges, reveals
├── content/        # Site content (profile, skills, experience, projects)
├── index.css       # Tailwind entrypoint, theme tokens, base styles
├── types.ts        # Shared types and the contact form schema
└── utils.ts        # cn() helper, project preview loader, EmailJS sender
```
