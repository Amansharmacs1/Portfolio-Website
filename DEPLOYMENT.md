# Deployment Guide — Aman's Virtual World (`amansharma.space`)

## Live Production Topology

- **Primary URL (`https://amansharma.space/`):** Serves **Aman's Virtual World** (the interactive 3D portfolio).
- **Classic Subpath (`https://amansharma.space/classic/`):** Serves the archived original portfolio website from `./classic/` inside the same origin so **Recruiter Quick View** works instantly without self-embedding or cross-origin restrictions.
- **Custom Domain:** `public/CNAME` (`amansharma.space`).
- **Automated Deployment:** `.github/workflows/deploy.yml` triggers on every push to `main`:
  1. Installs root dependencies (`npm ci`), typechecks (`npx tsc -b --noEmit`), and builds `dist/` (`npm run build`).
  2. Copies `dist/index.html` to `dist/404.html` for GitHub Pages SPA routing.
  3. Installs `classic/` dependencies (`npm ci`), builds with `--base=/classic/`, and copies `classic/dist/` into `dist/classic/`.
  4. Uploads `dist/` and deploys via `actions/deploy-pages@v4`.

## Optional Alternative Hosts (Vercel / Netlify)

- **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`) configurations are also included with SPA rewrites and security/cache headers.
- Configure `VITE_CLASSIC_PORTFOLIO_URL` in `.env` if pointing Quick View to a separate external URL.
