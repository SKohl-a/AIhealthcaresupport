# Healthcare Custom Software — Marketing Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Geist

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Deploys to Vercel with no extra configuration — add the environment variables from `.env.example` in the project settings.

## Before launch — replace sample content

The company name, contact details, address, founder bio, and legal details are **fictional sample content** ("Northvale Health") so the site can be previewed. Replace them before launch.

| What | Where |
| --- | --- |
| Company name, legal name, email, governing state, legal effective date | `src/content/site.ts` |
| Production URL | `NEXT_PUBLIC_SITE_URL` env var (falls back to the Vercel production URL, then `src/content/site.ts`) |
| Company story + founder name and bio | `src/app/about/page.tsx` |
| Privacy Policy (mailing address, retention, analytics) & Terms of Service | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` — drafts; have them reviewed before publishing |
| Logo mark | `src/components/layout/logo.tsx`, `src/app/icon.svg`, `src/app/opengraph-image.tsx` |
| Contact form delivery | env vars — see below |

## Contact form

`POST /api/contact` validates with the same Zod schema the form uses (`src/lib/contact-schema.ts`) and delivers via:

- **Email (Resend):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- **Webhook:** `CONTACT_WEBHOOK_URL` — receives JSON `{ type, submittedAt, name, email, company, website, organizationType, projectType, description, budget, timeline }`

Either or both can be set. With neither configured, submissions are logged to the console in development and **rejected in production** (so inquiries are never silently dropped). Spam protection: hidden honeypot field + minimum fill time.

The form displays a notice asking visitors not to submit patient information. It is not designed to receive PHI.

## Editing content

All copy lives in typed data files — pages render from them:

- `src/content/home.ts` — problems, process, differentiators, project types, pricing tiers
- `src/content/services.ts` — the six services (problem, solution, use cases, benefits, related services)
- `src/content/solutions.ts` — the seven problem-focused solutions
- `src/content/industries.ts` — the seven industries
- `src/content/contact.ts` — form options and FAQs

## SEO

- Unique title, description, canonical URL, Open Graph and Twitter tags per page (`src/lib/metadata.ts`)
- Generated `/sitemap.xml`, `/robots.txt`, and a branded Open Graph image (`/opengraph-image`)
- JSON-LD: Organization, WebSite, BreadcrumbList, Service list (Services), FAQPage (Contact)
- Update `LAST_UPDATED` in `src/app/sitemap.ts` when content changes

## Project structure

```
src/
  app/                 routes (home, services, solutions, industries, about, contact, privacy, terms)
    api/contact/       form handler
  components/
    home/              hero + illustrative ecosystem visual
    layout/            header, footer, logo
    shared/            page hero, CTA band, JSON-LD, legal layout
    contact/           inquiry form
    ui/                buttons, section primitives
  content/             all site copy
  lib/                 metadata, schema, validation helpers
```
