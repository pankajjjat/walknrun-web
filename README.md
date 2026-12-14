# WalkNRun website

A recreation of [walknrunindia.com](https://walknrunindia.com) built on the standard Vercel template: Next.js (App Router), TypeScript and Tailwind CSS, with a clean, typographic design system.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

Deploy on Vercel by importing the `web` directory as the project root.

## Structure

- `app/` – pages: home, about, treatments, services, blog, contact, locations
- `components/` – header, footer, UI primitives, care detail template, contact form
- `data/` – all content: site info and branches, treatments, services, team, blog posts

## Editing content

Everything editable lives in `data/`:

| File | Contains |
| --- | --- |
| `data/site.ts` | Contact details, branches, stats, values, timeline, process |
| `data/treatments.ts` | Treatments and services |
| `data/team.ts` | Team members |
| `data/blog.ts` | Blog posts |

## Notes

- The site is fully static; the contact form opens the visitor's email app (`mailto:`) and needs no backend.
- SEO basics are in place: per-page metadata, Open Graph, `MedicalClinic` JSON-LD, `sitemap.xml` and `robots.txt`.
- Design tokens (colours, fonts) are defined in `app/globals.css` via Tailwind `@theme`.
