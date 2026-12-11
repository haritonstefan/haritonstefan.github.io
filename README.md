# shtefan.io

Personal site of Stefan Hariton, built with [Astro](https://astro.build) and deployed to GitHub Pages at <https://www.shtefan.io>.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Content

All the text lives in `src/data/resume.ts`, worded as in the resume. Styles are in `src/styles/global.css`, including a print stylesheet, so printing the page gives a CV. Font: Onest via `@fontsource-variable/onest`. `public/` holds `CNAME`, the favicon, the share image, `robots.txt` and a sitemap.

The "Last updated" date in the footer is typed by hand.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`. In the repo settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Analytics

shtefan.io is proxied through Cloudflare, which injects the Web Analytics beacon automatically, so nothing is needed in the code.
