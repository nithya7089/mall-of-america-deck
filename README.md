# Mall of America — Interactive Sales Deck

A **video-first, non-linear sales deck** for [Mall of America®](https://www.mallofamerica.com/) — built as an interview project demonstrating product thinking, luxury UX, and expandable architecture for commercial real estate pitches.

**Live demo:** Deploy to Vercel (see [Deploy](#deploy)) and add your URL here.

## What This Is

Not a marketing website — a **purpose-built interactive pitch tool** for:

- Retail leasing (luxury, flagship, F&B, pop-up)
- Sponsorship & brand partnerships
- Event bookings & venue activations

Prospects can explore on a live screen-share or via a standalone link with no narrator required.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion |
| Fonts | Playfair Display + Inter (Google Fonts) |
| Deploy | Vercel / Netlify / GitHub Pages |

## Project Structure (Expandable)

```
src/
├── app/
│   ├── page.tsx              # Main deck (Phase 1)
│   └── events/page.tsx       # Events submodule (Phase 2 — working)
├── components/
│   ├── deck/                 # Shell, nav, section tracking
│   ├── sections/             # One component per story beat
│   ├── modules/              # Deep-dive sub-modules
│   └── ui/                   # Video, stats, charts
└── data/
    ├── property.ts           # All deck content (single source of truth)
    ├── events-module.ts      # Events deep-dive data
    └── sponsorship-module.ts # Sponsorship preview (ready to expand)
```

**Phase 2 ready:** Add `/leasing`, `/sponsorship`, or venue routes by mirroring `events/page.tsx` + a `*ModuleClient` component. Content lives in `src/data/` — no section rewrites required.

## Story Beats (Phase 1)

1. **Hero** — Cinematic video intro, scale stats within seconds  
2. **Why MOA** — Location, demographics, regional reach (data cards)  
3. **Retail** — Tenant ecosystem, foot-traffic growth chart  
4. **Luxury** — Elevated positioning + leasing CTA  
5. **Dining & Lifestyle** — Full-bleed video, category breakdown  
6. **Attractions** — Nickelodeon Universe, SEA LIFE, venue modules  
7. **Events & Platform** — Highlights + link to Events Module  
8. **Partner** — Segmented CTAs (lease / sponsor / events) + sponsorship preview  

## Getting Started

```bash
cd mall-of-america-deck
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Design Decisions

- **Digideck-style navigation:** Fixed header + section dots; non-linear jumps via `scrollIntoView` + `IntersectionObserver` for active state.
- **Luxury aesthetic:** Dark cinematic base, amber accent, serif headlines, minimal chrome.
- **Video-first:** YouTube nocookie embeds with lazy activation via viewport (performance + bandwidth).
- **Snap scrolling:** Section-level `snap-y` for presentation mode on live calls.
- **Responsive:** Desktop/tablet primary; mobile drawer nav + dot indicator.

## Media & Assets

- **Video:** Public YouTube content referencing MOA (tours, Explore Minnesota, travel guides). Swap IDs in `src/data/property.ts` for official MOA channel assets in production.
- **Imagery:** Unsplash placeholders + one AI-enhanced luxury visual note in Luxury section.
- **Data:** Publicly cited MOA figures (5.6M sq ft, 40M+ visits, 520+ stores) — verify for production pitches.

## AI Tools Used

| Tool | Use |
|------|-----|
| **Cursor / Claude** | Architecture, component scaffolding, copy refinement, README |
| **Generative AI (concept)** | Luxury wing visual direction; production would use Midjourney/DALL·E for bespoke renders |

## Performance Notes

- Lazy-loaded iframes (videos load when sections enter viewport)
- `next/image` for static photography
- `youtube-nocookie.com` embeds
- Target: 90+ Lighthouse — run `npm run build` then audit in Chrome DevTools

## Deploy

### Vercel (recommended)

```bash
npx vercel
```

Or connect the GitHub repo in [vercel.com](https://vercel.com).

### GitHub Pages

Set `output: 'export'` in `next.config.ts` and use `basePath` if deploying to a project subdirectory.

## Disclaimer

Interview / portfolio project. Not affiliated with Mall of America®. All trademarks belong to their respective owners.

## Contact (Submission)

Email live URL + repo to: **medi@liat.ai**
