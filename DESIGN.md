# Design Rationale — Mall of America Sales Deck

## Subject Choice

**Mall of America** (Bloomington, MN) — North America's largest mall by scale, with unmatched differentiation: 40M+ annual visits, 5.6M sq ft, indoor theme park, aquarium, and event-scale common areas. Strong public video ecosystem for a video-first deck.

## Experience Goals

| Goal | Execution |
|------|-----------|
| 10-second emotional buy-in | Full-viewport hero video + four scale stats immediately visible |
| Non-linear exploration | Persistent nav; user chooses Retail vs Events vs Partner paths |
| Drive action | Segmented mailto CTAs by intent; Events Module with tiered booking |
| Live call + async | Works screen-shared (snap sections) and solo (nav + Events deep-dive) |

## Reference Synthesis

- **Digideck:** Section-based deck, minimal UI, presenter-friendly jumps  
- **Luxury brands (Apple, Hermès):** Typography hierarchy, restraint, confidence  
- **Disney/Universal:** Energy in attractions storytelling, entertainment as hero  
- **Dubai Mall:** Destination scale framing (adapted to MOA context)  

## Architecture for Growth

Content is decoupled from presentation (`src/data/*`). Phase 2 modules are routes under `app/*/page.tsx` with shared design tokens — adding Leasing Paths or Sponsorship tiers is additive, not a rewrite.

## With More Time

- Official MOA CDN assets and brand guidelines  
- Custom video reels per section (edited, not full YouTube tours)  
- Analytics on section engagement and CTA clicks  
- WebGL map of property with clickable zones  
- Full Sponsorship + Leasing sub-modules with PDF export  
