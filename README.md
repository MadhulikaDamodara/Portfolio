# D.L. Madhulika — Portfolio

Personal portfolio of Damodara Lakshmi Madhulika, an Information Technology undergraduate at CBIT. It presents projects with case studies, research, internships, leadership, certifications and an online resume.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) built as a **static export** (`output: "export"`)
- React 19 and TypeScript
- Tailwind CSS 3
- [EmailJS](https://www.emailjs.com) for the contact form (client-side; no server)
- Playwright and axe-core for end-to-end and accessibility tests

## Project structure

```
app/                     Routes: home, /resume, /blog, /projects/[slug] case studies, 404, sitemap, robots
components/              Page sections (mostly server components) and small client components
  RevealObserver.tsx     Scroll-reveal animations (content stays visible without JavaScript)
  Counter.tsx            Animated statistics
lib/projects.ts          Single source of truth for project cards, case studies and structured data
lib/site.ts              Site settings, contact links and per-page SEO metadata helper
content/posts.ts         Blog posts (empty until a post is published)
public/                  Static assets; public/resume.pdf is the downloadable resume
scripts/serve.mjs        Local preview server for the static export
tests/e2e/               Playwright tests (functional, responsive, accessibility)
```

## Getting started

Requires Node.js 20.9 or later (Netlify builds with Node 22).

```bash
npm install
npm run dev        # development server at http://localhost:3000
```

> Note: since Next.js 16.3, `next dev` adds a managed instructions block to `AGENTS.md` on startup.

## Build and preview

```bash
npm run build      # static export into out/
npm run preview    # serve out/ at http://localhost:4000 (same headers and 404 handling as Netlify)
```

`npm start` runs the same preview server. `next start` is not used because the site is a static export.

## Quality checks

```bash
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript
npm run test:e2e   # Playwright suite against the built site (run `npm run build` first)
```

The test suite covers navigation, themes, every case study, the contact form (network calls are blocked, nothing is sent), responsive layouts at 320–1440px, keyboard focus, touch-target sizes, rendering without JavaScript, and axe accessibility checks in both themes.

## Configuration

All environment variables are optional. Without them the site builds and works; the related features stay off.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL (e.g. `https://example.com`). Enables canonical URLs, `og:url`, social preview images and sitemap entries. |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Enables Cloudflare Web Analytics (cookieless). |

The EmailJS service ID, template ID and public key in `components/Contact.tsx` are public by design. The message recipient is fixed in the EmailJS template (never sent from the browser), and Reply-To uses `{{from_email}}`. The form adds a honeypot, length limits, a double-submit guard, and the SDK's `blockHeadless` and `limitRate` options; these only deter casual misuse, since anyone can call the EmailJS API directly.

## Deployment

Netlify, configured in `netlify.toml`: build command `npm run build`, publish directory `out`, Node 22, security headers (Content-Security-Policy, HSTS, Referrer-Policy, Permissions-Policy, frame and content-type protections) and long-term caching for hashed assets.

## Content

Project facts, dates and contributions mirror the approved resume (`public/resume.pdf`). Do not replace or regenerate that file as part of site changes.
