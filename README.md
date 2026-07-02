# Radical Change Network — Website

> Championing behaviour change; promoting alternatives.

A fast, accessible, SEO-ready marketing site for **Radical Change Network**, a
non-profit developing practical, lasting solutions to sanitation and climate
change in Africa — tackling the plastic-waste crisis through behaviour change,
alternatives, policy and innovation.

Rebuilt with **React + Vite + TypeScript**.

## Tech stack

| Concern        | Choice                                                    |
| -------------- | --------------------------------------------------------- |
| Build tool     | [Vite](https://vitejs.dev/)                               |
| UI             | React 18 + TypeScript                                     |
| Routing        | React Router v6 (SPA)                                     |
| Styling        | Tailwind CSS (custom eco brand tokens)                    |
| Animation      | Framer Motion (respects `prefers-reduced-motion`)         |
| SEO            | `react-helmet-async`, JSON-LD, sitemap, robots, OG/Twitter |
| Analytics      | Consent-gated GA4 **or** Plausible (env-configured)       |
| Deploy         | Vercel / Netlify ready (SPA rewrites + security headers)  |

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

### Scripts

| Command             | Purpose                                    |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Start the dev server                       |
| `npm run build`     | Type-check + production build to `dist/`   |
| `npm run preview`   | Preview the production build locally       |
| `npm run typecheck` | Type-check only                            |
| `npm run lint`      | ESLint (incl. `jsx-a11y` accessibility)    |
| `npm run format`    | Prettier                                   |

## Configuration

All environment variables are **optional** — the site runs with zero
third-party services if unset. Copy `.env.example` to `.env.local` to enable:

| Variable                 | Purpose                                              |
| ------------------------ | ---------------------------------------------------- |
| `VITE_GA_ID`             | Google Analytics 4 ID (`G-XXXXXXXXXX`)               |
| `VITE_PLAUSIBLE_DOMAIN`  | Plausible domain, e.g. `radicalchangenetwork.org`    |
| `VITE_PLAUSIBLE_SRC`     | Custom Plausible script URL (self-hosted, optional)  |
| `VITE_CONTACT_ENDPOINT`  | Form backend (Formspree / Basin / Web3Forms, etc.)   |

Analytics never loads until the visitor accepts the consent banner **and** an
ID is configured. Without a contact endpoint, the form validates and confirms
locally without sending.

## Content

All site copy, contact details, navigation and programme data live in a single
source of truth: [`src/data/site.ts`](src/data/site.ts). Edit there to update
the site.

## Production checklist

- ✅ Semantic HTML, skip-link, keyboard focus styles, ARIA on interactive UI
- ✅ `prefers-reduced-motion` honoured throughout
- ✅ Per-route `<title>`/meta, canonical URLs, Open Graph + Twitter cards
- ✅ JSON-LD structured data (NGO / WebSite / pages)
- ✅ `sitemap.xml`, `robots.txt`, web manifest, SVG favicon + OG image
- ✅ Code-split vendor chunks, long-cache immutable assets
- ✅ Security headers + SPA rewrites (`vercel.json`, Netlify `_redirects`)
- ✅ GDPR-friendly, consent-gated analytics

## Deploying

**Vercel** — import the repo; framework preset **Vite**. `vercel.json` handles
SPA rewrites, caching and security headers.

**Netlify** — build `npm run build`, publish `dist`. `public/_redirects`
handles SPA routing.

Set any env vars from the table above in your host's dashboard.

## Notes

The site's content and branding mirror
[radicalchangenetwork.org](https://radicalchangenetwork.org/). Copy is
faithful to the organisation's public messaging; visual styling and animation
were designed fresh for performance and accessibility.
