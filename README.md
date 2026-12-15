# khamiso.dev

Personal portfolio for Hussein Khamis: a single-page Next.js 16 site (App Router, JavaScript) styled with Tailwind CSS v4.

## Stack

- Next.js 16, React 19, Tailwind CSS v4
- Geist and Geist Mono through `next/font`
- Supabase (reviews and contact inquiries)
- Resend (emails each inquiry to the owner)
- GitHub GraphQL API (contribution graph)

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in the values below
npm run dev                        # http://localhost:3000
```

`npm run build` makes a production build and `npm run lint` runs ESLint.

## Environment variables

Put these in `.env.local` locally and in the Vercel project settings when deploying.

| Variable | Used for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Reading reviews | Public; read-only through RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | Inserting reviews and inquiries from the API routes | **Server only.** Never prefix with `NEXT_PUBLIC_` |
| `GITHUB_TOKEN` | Contribution graph | No scopes needed for public data. Without it the graph is empty |
| `RESEND_API_KEY` | Emailing inquiries | |
| `CONTACT_TO_EMAIL` | Where inquiries are delivered | |
| `CONTACT_FROM_EMAIL` | Sender address (optional) | Needs a domain verified in Resend. Defaults to `onboarding@resend.dev`, which only delivers to your own Resend account email |

## Supabase

Create the `reviews` and `inquiries` tables and their policies by following [SETUP_GUIDE.md](SETUP_GUIDE.md). Row Level Security allows public **read** on `reviews` only. Inserts go through the API routes with the service role key, so there must be no public insert policy:

```sql
drop policy if exists "Public insert" on reviews;
drop policy if exists "Public insert" on inquiries;
```

Run that after deploying with `SUPABASE_SERVICE_ROLE_KEY` set.

## How the page works

- **Copy and data:** everything on the page lives in `lib/content.js`; components only render it.
- **Sections** (`app/components/`): Nav, Hero, Marquee, About, Work, Experience, Services, Github, Stack, Reviews, FAQ, Contact, Footer.
- **Interactive pieces** (client components): `AsciiPortrait` (photo that decodes to ASCII), `LetterGlitch` (hero background), `Loader` (intro), `CommandMenu` (Ctrl/Cmd+K), the project filters in `Work`, `FAQ`, and `ExperienceList`. `AsciiPortrait` reads `lib/portrait-grid.json`.
- **Reviews:** the review list only appears once there are at least 2 reviews. The "Write a review" card is always shown.
- **API routes:** `POST /api/inquiries` saves to Supabase and emails the owner; `/api/reviews` reads and inserts reviews. Both have a honeypot field, length limits and a per-IP rate limit (in memory, so it limits bursts per server instance).
- **Freshness:** the home page is statically generated and revalidated every 6 hours (GitHub data). Submitting a review revalidates it immediately.
- **Social images:** `app/opengraph-image.js` and `app/twitter-image.js` render a 1200x630 card through `lib/og-image.js` (fonts in `app/fonts/`). `metadataBase` is `https://khamiso.dev`.
- **Phone layout:** the rules under `@media (max-width: 720px)` in `app/globals.css`.

## Files to know

- `public/cv.pdf` is the CV. It is downloaded as `Hussein_Khamis_CV.pdf`.
- `public/hussein-portrait.webp` is the portrait, aligned cell for cell with `lib/portrait-grid.json`.
- `design/` holds the original design mockups and the prompts used to rebuild the site.

## Deploying

Push to GitHub, import the repo in Vercel, add the environment variables above, and point `khamiso.dev` at the project.
