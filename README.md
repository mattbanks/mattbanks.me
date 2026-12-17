## Matt Banks personal site

My personal site, built with [Astro](https://astro.build).

[![Netlify Status](https://api.netlify.com/api/v1/badges/6f45f21e-f208-4c75-91b1-b0a44768ec3b/deploy-status)](https://app.netlify.com/sites/flamboyant-kirch-2cbf4f/deploys)

## Setup

Requires Node 26 (see `.nvmrc`).

1. `npm install`
2. `npm run dev`

## Content

- Name, title, description and social links: `src/site.ts`
- Page copy: `src/pages/index.astro`
- Gallery: put images in `src/assets/photos/`, then add them to `src/photography.ts` with alt text and an optional caption. Photos run down each column in list order.
- Headshot: `src/assets/headshot.jpg`
- Social icons from [Font Awesome Free 6.7.2](https://fontawesome.com/) by Fonticons, Inc., licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Build

`npm run build` outputs to `dist/`. Netlify deploys automatically on push.
