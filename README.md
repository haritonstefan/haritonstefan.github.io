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

shtefan.io is proxied through Cloudflare, which injects the Web Analytics beacon automatically, so nothing is needed in the code.
The `CF_BEACON_TOKEN` repository variable is a fallback for hosting without the Cloudflare proxy: leave it unset while auto-injection is on, or the page gets two beacons.
