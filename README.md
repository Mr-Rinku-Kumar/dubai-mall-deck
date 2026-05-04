# The Dubai Mall — Interactive Sales Deck

A cinematic, browser-based interactive sales tool built for **The Dubai Mall** — the world's most visited shopping and lifestyle destination, attracting over 111 million visitors annually. Designed as a self-contained pitch experience for prospective retail tenants, corporate sponsors, and event partners.

> Built as part of a technical screening assignment. The goal: replace fragmented, manual sales presentations with a single immersive tool a rep can screen-share or send as a standalone link.

---

## Live Demo

🔗 **[dubai-mall-deck-one.vercel.app](https://dubai-mall-deck-one.vercel.app/)**

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Server components, fast routing, Vercel-native |
| Styling | Tailwind CSS + CSS custom properties | Utility-first with a design token system |
| Animations | IntersectionObserver + CSS transitions | Zero-dependency, performant scroll reveals |
| Fonts | Cormorant Garamond · Jost · Space Mono | Luxury serif + clean sans + data mono |
| Video | MP4 (self-hosted) + YouTube embed | Hero autoplay + section embeds |
| Images | AI-generated + Unsplash (free license) | High-quality assets without licensing issues |
| Deployment | Vercel | Git-connected, auto-deploys on push |

---

## Setup & Run

```bash
# 1. Clone the repo
git clone https://github.com/Mr-Rinku-Kumar/dubai-mall-deck.git
cd dubai-mall-deck

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:3000

# 4. Production build (optional)
npm run build && npm start
```

---

## Deploy to Vercel (60 seconds)

**Option A — CLI:**
```bash
npm i -g vercel
vercel --prod
```

**Option B — Git:**
Push to GitHub → connect repo at [vercel.com](https://vercel.com) → auto-deploys on every commit.

---

## Project Structure

```
dubai-mall-deck/
├── app/
│   ├── components/
│   │   ├── ── Phase 1: Core Overview ──────────────────
│   │   ├── Nav.tsx                  Sticky nav + scroll-spy + mobile hamburger
│   │   ├── Hero.tsx                 Cinematic video hero + animated stat counters
│   │   ├── Marquee.tsx              Scrolling gold ticker — key property metrics
│   │   ├── WhySection.tsx           Location, access, visitor data, regional reach
│   │   ├── RetailSection.tsx        1,200+ store ecosystem + leasing performance
│   │   ├── LuxurySection.tsx        Fashion Avenue — full-bleed luxury showcase
│   │   ├── DiningSection.tsx        200+ F&B outlets + Fountain dining experience
│   │   ├── EntertainmentSection.tsx Aquarium / Ice Rink / VR Park / Cinemas
│   │   ├── EventsSection.tsx        Events platform + 3-tier sponsorship tiers
│   │   │
│   │   ├── ── Phase 2: Expandable Sub-Modules ─────────
│   │   ├── LeasingSection.tsx       4 leasing paths: Luxury / Mid-Tier / F&B / Pop-Up
│   │   ├── SponsorshipSection.tsx   Partnership tiers + audience data + age chart
│   │   ├── VenuesSection.tsx        Fountain Stage / Ice Rink / Atrium / Expo Centre
│   │   │
│   │   └── ── Contact ─────────────────────────────────
│   │       └── ContactSection.tsx   3-path CTA (tenant / sponsor / event) + form + footer
│   │
│   ├── favicon.ico
│   ├── globals.css                  Design system: CSS vars, animations, breakpoints
│   ├── layout.tsx                   Root layout + Google Fonts + viewport meta
│   └── page.tsx                     Page assembly (12 sections in order)
│
├── public/
│   ├── images/                      AI-generated property renders (PNG)
│   ├── videos/                      Self-hosted MP4s (Aquarium, Ice Rink, VR, etc.)
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── AGENTS.md
├── CLAUDE.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── vercel.json
```

---

## Design System

| Token | Value | Usage |
|---|---|---|
| `--gold` | `#C9A84C` | Primary accent — CTAs, labels, borders |
| `--obsidian` | `#0A0A0A` | Page background |
| `--charcoal` | `#111111` | Card / section surfaces |
| `--text` | `#E8E0D0` | Body text |
| Display font | Cormorant Garamond 300 | Section headings |
| Body font | Jost 300 / 400 | Body copy, nav |
| Label font | Space Mono | Stats, tags, data labels |

Spacing and font sizes use `clamp()` throughout for fluid scaling — no breakpoint-specific overrides needed for most elements.

---

## Responsiveness

| Breakpoint | Behavior |
|---|---|
| < 560px (Mobile) | Single-column layouts, stacked grids, hamburger nav |
| 560–900px (Tablet) | 2-column grids, collapsed desktop nav |
| 900px+ (Desktop) | Full multi-column layouts, sticky desktop nav |

---

## Assignment Coverage

| Requirement | Status | Component |
|---|---|---|
| Cinematic opening | ✅ | `Hero.tsx` |
| Location & demographics | ✅ | `WhySection.tsx` |
| Retail environment | ✅ | `RetailSection.tsx` |
| Luxury positioning | ✅ | `LuxurySection.tsx` |
| Dining & lifestyle | ✅ | `DiningSection.tsx` |
| Attractions & entertainment | ✅ | `EntertainmentSection.tsx` |
| Events & platform | ✅ | `EventsSection.tsx` |
| Events Module (Phase 2) | ✅ | `EventsSection.tsx` + `VenuesSection.tsx` |
| Sponsorship Module (Phase 2) | ✅ | `SponsorshipSection.tsx` |
| Leasing Paths (Phase 2) | ✅ | `LeasingSection.tsx` |
| Venue-specific modules (Phase 2) | ✅ | `VenuesSection.tsx` |
| Non-linear navigation | ✅ | `Nav.tsx` (scroll-spy) |
| Video-first storytelling | ✅ | Hero autoplay + section embeds |
| Desktop + tablet responsive | ✅ | Full responsive system |
| Mobile-friendly | ✅ | Hamburger nav + stacked layouts |
| CTA architecture | ✅ | `ContactSection.tsx` |
| Deployable live URL | ✅ | Vercel |

---

## Data Sources

All statistics used in the deck are sourced from public, verifiable records:

- Emaar Properties press releases (2024–2025)
- Dubai Media Office — 111M annual visitor figure
- CBRE Middle East — retail rental benchmarks
- Dubai Tourism Annual Report 2024
- The Dubai Mall official website (thedubaimall.com)

---

## AI Tools Used

| Tool | How it was used |
|---|---|
| **Claude (Anthropic)** | Architecture, all component code, copywriting, design system decisions |
| **Midjourney / DALL·E** | AI-generated property renders used in image sections |
| **Google Fonts** | Cormorant Garamond, Jost, Space Mono (no API key needed) |

---

## What I'd Add With More Time

### High Impact
1. **Framer Motion** — Staggered entrance animations and scroll-linked parallax
2. **Interactive 3D mall map** — Three.js floor-by-floor navigation widget
3. **CMS integration** — Sanity or Contentful so the sales team can update stats without a deploy
4. **Lead capture backend** — Connect the ContactSection form to a CRM (HubSpot / Salesforce)
5. **Custom video assets** — Replace YouTube embeds with licensed footage for better autoplay control and no third-party dependency

### Medium Impact
6. **Leasing calculator** — Square footage × rate = estimated annual cost widget
7. **Venue capacity explorer** — Interactive floor plan with capacity overlays
8. **Analytics** — Track which sections prospects engage with most (Mixpanel / PostHog)
9. **Password-protected mode** — For sharing confidential decks with specific prospects

### Polish
10. **Custom cursor** — Gold dot cursor for desktop luxury feel
11. **Page transitions** — Full-section fade/slide between anchors
12. **Print / PDF export** — One-click PDF for email follow-ups
13. **Arabic / RTL version** — For local and regional partners

---

## Contact

Built by **Rinku Kumar**  
[linkedin.com/in/rinku-kumar-6a611a311](https://www.linkedin.com/in/rinku-kumar-6a611a311/) · [github.com/Mr-Rinku-Kumar](https://github.com/Mr-Rinku-Kumar)