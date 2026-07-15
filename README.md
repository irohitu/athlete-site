# Rohit — Athlete / Travel / Photography Site

A Next.js 14 + Tailwind CSS starter for a personal site covering three sections:
Athlete Journey, Travel, and Photography, plus a Home and About/Coaching page.

## Design system

- **Colors:** near-black background (`#0B0B0C`), bone-white text (`#F2EFE7`),
  burnt-orange "bib" accent (`#C1502E`), muted stone gray for secondary text.
- **Type:** Bebas Neue for display headlines, DM Sans for body copy, DM Mono
  for the small "race bib" labels used as section markers.
- **Signature element:** race-bib-style numbered tags (e.g. `EST. 2019`,
  `01 — JOURNEY`) used throughout as a nod to actual race bibs.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The first build needs internet access to
fetch Bebas Neue / DM Sans / DM Mono from Google Fonts (handled automatically
by `next/font`).

## Structure

```
app/
  page.tsx            → Home
  journey/page.tsx     → Athlete Journey (timeline)
  travel/page.tsx       → Travel
  photography/page.tsx  → Photography (filterable grid)
  about/page.tsx         → About / Coaching
components/
  Nav.tsx, Footer.tsx, Hero.tsx, Timeline.tsx, RaceCard.tsx, PhotoGrid.tsx
```

## Where to plug in your real content

1. **Races** — edit the `races` array in `app/journey/page.tsx` (also update
   the `featuredRaces` array in `app/page.tsx` for the homepage preview).
2. **Trips** — edit the `trips` array in `app/travel/page.tsx`.
3. **Photos** — edit the `photos` array in `app/photography/page.tsx`. Swap
   the placeholder Unsplash URLs for your own images (drop files in
   `public/images/` and reference them as `/images/your-file.jpg`, or use a
   CDN/S3 bucket).
4. **About/coaching copy + email** — edit `app/about/page.tsx`.
5. **Site title/description** — edit `metadata` in `app/layout.tsx`.

## Deploying

The fastest path is [Vercel](https://vercel.com) (made by the Next.js team,
free tier is generous):

1. Push this project to a GitHub repo.
2. Import the repo at vercel.com/new.
3. Deploy — no config needed.

## Notes

- Fully responsive: photo grid goes 4 → 3 → 2 columns as the screen narrows,
  nav collapses to a mobile menu below `md` breakpoint.
- Respects `prefers-reduced-motion` and has visible keyboard focus states.
- `next/image` is used for the photo grid so images are automatically
  optimized and lazy-loaded.
