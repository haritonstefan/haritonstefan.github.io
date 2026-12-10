# shtefan.io

Personal site of Stefan Hariton, built with [Astro](https://astro.build) and deployed to GitHub Pages at <https://www.shtefan.io>.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Content

All resume content lives in `src/data/resume.ts`. Styles are in `src/styles/global.css`, static assets (fonts, images, `CNAME`) in `public/`.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`. In the repo settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Analytics

Cloudflare Web Analytics is wired in but off by default. Create a site in Cloudflare → Analytics & Logs → Web Analytics, copy the token, and add it as a repository variable `CF_BEACON_TOKEN` (Settings → Secrets and variables → Actions → Variables). The next deploy includes the beacon.
