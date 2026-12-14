# WalkNRun website

A recreation of [walknrunindia.com](https://walknrunindia.com) built on the standard Vercel template: Next.js (App Router), TypeScript and Tailwind CSS, with a clean, typographic design system.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

## Structure

- `app/` – pages: home, about, treatments, services, blog, contact, locations
- `components/` – header, footer, UI primitives, care detail template, contact form
- `content/` – CMS-managed content (site settings, branches, blog posts)
- `data/` – structured content (treatments, services, team, page copy)
- `lib/` – content loaders

## Analytics

Vercel Analytics and Speed Insights are wired into the root layout (`@vercel/analytics`, `@vercel/speed-insights`). They collect data only when deployed on Vercel; enable them for the project in the Vercel dashboard.

## CMS

Content is managed with [Decap CMS](https://decapcms.org/) at `/admin`. It edits the JSON files in `content/` through GitHub, and every save is a commit that redeploys the site.

Editable in the CMS:

| Collection | File |
| --- | --- |
| Blog posts | `content/blog.json` |
| Site settings, contact details, branches | `content/settings.json` |

One-time setup for login:

1. Create a GitHub OAuth app (GitHub → Settings → Developer settings → OAuth Apps) with callback URL
   `https://walknrun.vercel.app/api/callback`.
2. Add `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET` to the Vercel project's environment variables.
3. Redeploy, then open `/admin` and sign in with GitHub.

The OAuth proxy lives in `app/api/auth` and `app/api/callback`. In `public/admin/config.yml`, update `base_url`/`site_url` if the site moves to another domain.

## Deploy

The repo deploys on Vercel: import the repository as a project, or push to the connected branch.
