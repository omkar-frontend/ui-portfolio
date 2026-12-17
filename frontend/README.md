# Portfolio

Personal portfolio of Omkar Bokil. React 19, TypeScript, Vite and Tailwind v4, pre-rendered to static HTML at build time. A small Express API (`../backend`) serves the contact form and the Medium articles feed.

```
frontend/   the site (this folder)
backend/    Express API: POST /connection, GET /articles
```

## Run it locally

```bash
cd backend && npm install && npm run dev      # http://localhost:5050
cd frontend && npm install && npm run dev     # http://localhost:5173
```

The backend only allows requests from `http://localhost:5173` and the origins in `FRONTEND_URL`, so keep the dev server on port 5173.

## Environment variables

**`frontend/.env`**

| name | what it is |
|---|---|
| `VITE_BACKEND_URL` | Base URL of the API, e.g. `http://localhost:5050` |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile **site** key (public) |
| `VITE_SITE_URL` | Live site URL, used for canonical links, the sitemap and share images |
| `VITE_UMAMI_WEBSITE_ID` | Optional. Turns on Umami analytics |
| `VITE_UMAMI_SCRIPT_URL` | Optional. Defaults to Umami Cloud |

`npm run build` stops if `VITE_BACKEND_URL`, `VITE_TURNSTILE_SITE_KEY` or `VITE_SITE_URL` is missing, because the contact form and social previews would break silently.

**`backend/.env`**

| name | what it is |
|---|---|
| `PORT` | Defaults to 5050 |
| `FRONTEND_URL` | Allowed browser origins, comma separated |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Where messages are saved (`portfolio.connections`: name, email, message) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile **secret** key |
| `BREVO_API_KEY` | Sends the two emails |
| `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME` | Sender of both emails |
| `LEAD_NOTIFY_EMAIL` | Where new-message alerts go |
| `MAIL_REPLY_TO` | Optional reply-to for the visitor's auto-reply |
| `SITE_URL` | Optional. Adds a portfolio link to the emails |

If Brevo's IP restriction is on, add the IP of wherever the backend runs under Security, Authorised IPs.

## Build and deploy

```bash
cd frontend && npm run build
```

This runs the type check, builds the browser bundle, builds the server entry, then `scripts/prerender.mjs` writes one HTML file per page (home, each case study, 404) plus `robots.txt` and `sitemap.xml` into `dist/`. The frontend is deployed on Vercel (`vercel.json` turns on clean URLs). Set the three `VITE_` variables above in the host's settings.

Backend tests: `cd backend && npm test`.

## Updating content

- Projects and case studies: `src/constants/projects.ts` (a project with a `caseStudy` gets its own page).
- Certifications: `src/constants/certifications.ts`.
- Designs: `src/pages/designs/Designs.tsx`.
- CV: replace `src/assets/documents/CV-Omkar Bokil.pdf`.
- Screenshots go in `src/assets/images/` as WebP. `node scripts/optimize-images.mjs` converts PNGs.
