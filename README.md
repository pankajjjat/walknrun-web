# WalkNRun website

A recreation of [walknrunindia.com](https://walknrunindia.com) built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

## Structure

- `app/` – routes: home, about, treatments, services, programmes, contact, locations, plus a dynamic content template
- `components/` – header, footer, UI primitives, care detail and content page templates, contact form
- `data/` – all content: site info and branches, treatments, services, team, and the ported programme pages
- `assets/photos/` – images (optimised through `next/image`)
- `lib/` – content loaders

## Analytics

Vercel Analytics and Speed Insights are wired into the root layout (`@vercel/analytics`, `@vercel/speed-insights`). They collect data only when deployed on Vercel; enable them for the project in the Vercel dashboard.

## Deploy

Deployed on Vercel from this repository.
