# khamiso.dev rebuild: Claude Code prompts

Run one prompt at a time. Run `/clear` before each new prompt: everything Claude Code needs is in `design/`, so it doesn't need the earlier chat.

Reference files (already in this repo):
- `design/design-homepage.dc.html`: the approved design, desktop and phone (phone rules live in the `@container kh (max-width: 720px)` block).
- `design/design-loader.dc.html`: the loading screen.
- `design/portrait-grid.json`: ASCII brightness grid for the portrait (61 rows x 132 cols, digits 0-9).
- `public/hussein-portrait.webp`: the photo, aligned cell for cell with the grid.

---

## Prompt 1: Layout, styles and content (DONE)
Model: **Sonnet**, effort: **high**.
Saving usage: the design file is the spec, so the prompt stays short. Telling it to read only the design file and AGENTS.md keeps it from exploring the repo.

```
Rebuild the homepage of this Next.js 16 site to match design/design-homepage.dc.html exactly (spacing, sizes, colors, copy). Read AGENTS.md first and only the Next docs pages you actually need. Don't read node_modules otherwise.

The design file is a mockup format: ignore <x-dc>, <sc-if>, <sc-for>, {{holes}} and the DCLogic class syntax. Translate the markup and inline styles into React components with Tailwind v4.

Scope for this step: static structure only.
- Fonts: Geist and Geist Mono via next/font. Colors and tokens in globals.css (bg #0a0b0a, accent #4ade80, text #e6e9e6, muted #8f968f / #a3aaa3).
- Sections in order: nav, hero, stack marquee, about, work (3 featured cards + "more work" list), experience, services, github, stack, reviews, faq, contact, footer.
- Put all copy and project data in lib/content.js so components only render it.
- Phone layout: the rules inside @container kh (max-width: 720px) become a @media (max-width: 720px) block. Hero stacks with the portrait first, the nav becomes a full-width bar with "menu" + CV, and experience shows 3 items with a "show 2 more" button.
- For now render the portrait as a plain <img src="/hussein-portrait.webp"> inside its frame, the GitHub graph as an empty grid, the hero background as nothing. Those come next.
- Remove the old components and files the new page no longer uses (Grainient, ThemeBackground, Stats, Principles/Process if replaced) and the ogl dependency.

Run npm run build and fix any errors. Reply with a short list of files created or deleted. Don't commit.
```

---

## Prompt 2: Interactive pieces (DONE)
Model: **Sonnet**, effort: **high**.
Saving usage: each effect is already written in plain JS inside the design file's script, so it only has to port it, not invent it.

```
Port the interactive behaviour from design/design-homepage.dc.html (the class Component script at the bottom) and design/design-loader.dc.html into client components. Copy the logic; don't redesign it.

1. Portrait (components/AsciiPortrait): canvas that draws /hussein-portrait.webp, plus the ASCII grid from design/portrait-grid.json (cell 6x10.8px, ramp " .:-=+*#%@", white #f2f4f2). Keep: intro decode wave, pointer trail with brush R=30 (R=17 when the frame is under 460px wide), per-cell random hold (HOLD 900ms x 0.55-1.45, FADE 220ms), random-direction auto sweeps every 3.4s on narrow screens, tap/drag support, prefers-reduced-motion = photo only.
2. Hero background (components/LetterGlitch): the 'letters' mode from drawBg, behind nav + hero, fading out at the bottom. Pause with IntersectionObserver and when the tab is hidden.
3. Loader: the semicolon draw, fill, glow and slide-in sequence from design-loader, then the overlay lifts away (about 3.2s). Skip it with prefers-reduced-motion.
4. Command menu: opens with Ctrl/Cmd+K and from the nav button, closes with Esc or click outside, arrow keys move the highlight, Enter follows the link.
5. Project filters (all / client / personal / hardware) and experience "show 2 more" on phone. The FAQ is already done with <details>, leave it.

npm run build, then reply with the files changed. Don't commit.
```

---

## Prompt 3: Live data, contact email, reviews security (DONE)
Model: **Sonnet**, effort: **medium**.
Saving usage: these are small, well-defined server changes.

```
Wire up live data. Read lib/github.js, lib/supabase.js, app/api/reviews/route.js and app/api/inquiries/route.js first.

1. GitHub contributions: fetch the last year's contribution calendar for user khamis9 via the GitHub GraphQL API (contributionsCollection.contributionCalendar) using a GITHUB_TOKEN env var, revalidate every 6 hours. Render it in the github section's 53x7 grid with the 5 green levels from the design, and show the real total in place of [LIVE COUNT]. If the fetch fails, hide the count and show an empty grid.
2. Contact form: keep saving to the Supabase inquiries table, and also email each inquiry to me with Resend (env RESEND_API_KEY, CONTACT_TO_EMAIL). Add a simple rate limit per IP.
3. Reviews: right now RLS lets anyone insert directly with the public anon key. Give me the SQL to drop the public insert policy, and move inserts to the API route using a server-only SUPABASE_SERVICE_ROLE_KEY (never NEXT_PUBLIC). Keep the honeypot and length limits, add a per-IP rate limit. The reviews section only renders when there are at least 2 reviews.
4. Reviews were made static in the last step. Load them from Supabase again (newest first), and bring back a small review form (name, role, rating, message, honeypot) that opens from the "Write a review" card, styled like the rest of the page. It posts to the secured /api/reviews route.
5. Add every new env var name to .env.local.example.

npm run build. Reply with: files changed, the SQL to run in Supabase, and the env vars I need to add in Vercel. Don't commit.
```

---

## Prompt 4: SEO, final check, ship (DONE)
Model: **Sonnet**, effort: **low**.
Saving usage: this is mostly checklist work.

```
Final pass before deploy.
1. Metadata in app/layout.js: metadataBase https://khamiso.dev, title, description, Open Graph and Twitter tags. Make a 1200x630 OG image in the site's style (dark, <kham;s> logo, green semicolon) using the Next 16 opengraph-image convention.
2. Replace public/my_pic.png (6.3 MB) usage everywhere. Delete it if nothing references it.
3. Check at 1440px and 390px widths that nothing overflows horizontally, all links work (#anchors, /cv.pdf with download name Hussein_Khamis_CV.pdf, GitHub, WhatsApp, mailto).
4. Update README.md to describe the new setup and env vars.
5. Switch Geist and Geist Mono from next/font/google to the official `geist` npm package (local font files), so builds no longer download fonts. Keep the canvas components working with the font name it generates.
6. npm run build and npm run lint, fix everything.
Reply with a short summary. Don't commit.
```

Then commit, push, and check the Vercel preview on your phone before merging.

---

## Prompt 5: FAQ animation, Ctrl K search, new icon
Model: **Sonnet**, effort: **medium**.
Saving usage: three small, contained fixes in named files.

```
Three fixes. Read only the files involved.

1. FAQ (app/components/FAQ.js): animate every question when it opens and closes. Use the grid-template-rows trick (0fr to 1fr, about 280ms ease) with opacity, and rotate the + icon 45deg in the same timing. Keep one open at a time. Respect prefers-reduced-motion (no animation).
2. Command menu (app/components/CommandMenu.js): the search bar is only text, so nothing can be typed. Make it a real <input> that gets focus when the menu opens. Typing filters the items by label (case-insensitive), the first match is highlighted, arrow keys and Enter still work, Esc closes, and show "no results" when nothing matches. Clear the query when the menu closes.
3. Icons: app/icon.svg and app/apple-icon.png were just replaced with the new k; logo. Make sure nothing else still references the old red icon (manifest, layout metadata, OG image), and that the OG image uses the same green semicolon.

npm run build and npm run lint. Reply in a few lines. Don't commit.
```

Afterwards, if `geist` was not switched in prompt 4, ask: "Did you switch the fonts to the geist npm package? If not, do it now."
