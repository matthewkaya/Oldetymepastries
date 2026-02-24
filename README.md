# Olde Tyme Pastries (Astro + Tailwind)

Modern, static, mobile-first rebuild of Olde Tyme Pastries with accessibility-first markup, minimal JavaScript, and Netlify-ready deployment.

## Stack
- Astro (static build)
- Tailwind CSS
- Netlify Forms (Contact + Custom Cakes)

## Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build production output:
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```

## Media Manifest Workflow
All page images are driven by:
- `src/data/media.json`

Drop exported media into:
- `/public/media/logo.png`
- `/public/media/hero.jpg`
- `/public/media/about.jpg`
- `/public/media/deli.jpg`
- `/public/media/coffee.jpg`
- `/public/media/cakes.jpg`
- `/public/media/catering.jpg`
- `/public/media/gallery/01.jpg ... /public/media/gallery/12.jpg`

If a matching `.webp` exists (for example `hero.webp`), `<picture>` will use it automatically.

If an image is missing or unreadable, the UI shows a graceful fallback panel instead of breaking layout.

## Accessibility Baseline Implemented
- `html lang="en"`
- Unique `<title>` and description per page
- One H1 per page with logical H2/H3 structure
- Skip-to-content link
- Semantic `header`, `nav`, `main`, `footer`
- Visible keyboard focus states
- Labeled form fields with inline validation errors

## Netlify Deployment
1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Netlify, create a new site from the repo.
3. Build settings are preconfigured via `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Ensure environment variable `SITE_URL` is set to your production domain (recommended for canonical/OG URLs).
5. Deploy.

## Netlify Forms
Two forms are configured:
- `custom-cake-inquiry`
- `contact`

After first deploy, submit each form once from the live site so Netlify registers the form schema.
