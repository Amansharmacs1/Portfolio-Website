# Deployment Guide — Aman's Virtual World

## Current Live Site Topology

HTTP header verification against `https://amansharma.space` shows the existing classic portfolio is currently served via **GitHub Pages** (`server: GitHub.com`, `HTTP/2 200`, `strict-transport-security`, without restrictive `X-Frame-Options` or `frame-ancestors` headers).

Because **Quick View** embeds the classic portfolio URL (`VITE_CLASSIC_PORTFOLIO_URL`, defaulting to `https://amansharma.space`), keep this topology consideration in mind before switching DNS:

### Recommended Rollout Strategy (Zero Downtime & Preserves Quick View)

1. **Keep classic portfolio reachable at its GitHub Pages or subdomain URL** (for example `classic.amansharma.space` or your `*.github.io` URL).
2. **Deploy this Vite project (`dist/`) to Vercel (recommended) or Netlify**:
   - **Vercel** (`vercel.json` included): Connect repository -> Framework Preset: `Vite` -> Build Command: `npm run build` -> Output Directory: `dist`.
   - **Netlify** (`netlify.toml` included): Connect repository -> Build command: `npm run build` -> Publish directory: `dist`.
3. **Preview & Verify Staging URL first** (e.g., `https://amans-district.vercel.app`) before modifying DNS for `amansharma.space`. Quick View will embed live `https://amansharma.space` cleanly while staged!
4. **Switching the Primary Domain (`amansharma.space`) when ready**:
   - Point `VITE_CLASSIC_PORTFOLIO_URL` in your Vercel/Netlify environment variables to the preserved classic site URL (e.g., `https://classic.amansharma.space` or the GitHub Pages URL) **before** repointing the `amansharma.space` DNS A/CNAME records — otherwise `https://amansharma.space` Quick View would recursively frame the 3D District itself.
   - Update DNS:
     - `A` record `@` -> Vercel/Netlify load balancer IP (provided in dashboard)
     - `CNAME` record `www` -> host target (e.g., `cname.vercel-dns.com`)
     - Optional `CNAME` record `classic` -> `amansharmacs1.github.io`
   - Enable automatic **HTTPS / SSL** in Vercel/Netlify once DNS propagates.

## Build & Cache Verification

- Build command: `npm run build` (`tsc -b && vite build`)
- Immutable long-term cache (`31536000s`) configured for hashed `/assets/*` bundles
- Weekly SWR cache configured for `/portfolio/*` screenshots and resume PDF
- SPA fallback configured to `/index.html` cleanly in both `vercel.json` and `netlify.toml`
