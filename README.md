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
| Sample blog posts, press facts, media-kit boilerplate | `src/content/blog.ts`, `src/content/company.ts`, `src/app/press/page.tsx` |
| Privacy Policy (mailing address, retention, analytics) & Terms of Service | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` — drafts; have them reviewed before publishing |
| Logo mark | `src/components/layout/logo.tsx`, `src/app/icon.svg`, `src/app/opengraph-image.tsx` |
| Contact form delivery | env vars — see below |

## Forms

Two forms share the delivery logic in `src/lib/deliver.ts`: the project inquiry form (`POST /api/contact`) and the Talent Network application (`POST /api/talent`, schema in `src/lib/talent-schema.ts`, webhook `type: "talent_application"`).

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
- `src/content/company.ts` — Doctrine, Talent Network, and Press copy
- `src/content/blog.ts` — blog posts (posts in the "Announcements" category also appear on the Press page)
- `src/content/site.ts` — navigation, including the Company dropdown (`companyNav`)

## SEO

- Unique title, description, canonical URL, Open Graph and Twitter tags per page (`src/lib/metadata.ts`)
- Generated `/sitemap.xml`, `/robots.txt`, and a branded Open Graph image (`/opengraph-image`)
- JSON-LD: Organization, WebSite, BreadcrumbList, Service list (Services), FAQPage (Contact)
- Update `LAST_UPDATED` in `src/app/sitemap.ts` when content changes

## Project structure

```
src/
  app/                 routes (home, services, solutions, industries, about, doctrine, talent-network,
                       blog, press, contact, privacy, terms)
    api/contact/       inquiry form handler
    api/talent/        talent application handler
  components/
    home/              hero + illustrative ecosystem visual
    layout/            header, footer, logo
    shared/            page hero, CTA band, JSON-LD, legal layout
    contact/           inquiry form
    talent/            Talent Network application form
    forms/             shared form fields
    blog/              post cards
    ui/                buttons, section primitives
  content/             all site copy
  lib/                 metadata, schema, validation helpers
```
