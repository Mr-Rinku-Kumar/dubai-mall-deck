# The Dubai Mall — Interactive Sales Deck

A cinematic, fully responsive, browser-based interactive sales tool built for The Dubai Mall — the world's most visited shopping destination. Designed for prospective retail tenants, corporate sponsors, and event partners.

---

## 🚀 Live Demo
Deploy in 60 seconds — see below.

---

## Tech Stack
| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS + CSS custom properties |
| Animations | IntersectionObserver + CSS transitions |
| Fonts | Cormorant Garamond · Jost · Space Mono |
| Video | YouTube embed (autoplay, muted, looped) |
| Images | Unsplash (free license) |
| Deployment | Vercel (recommended) |

---

## Setup & Run

```bash
# 1. Install
npm install

# 2. Dev server
npm run dev        # → http://localhost:3000

# 3. Production build
npm run build && npm start
```

---

## Deploy to Vercel (Recommended — 60 seconds)

```bash
npm i -g vercel
vercel --prod
```

Or push to GitHub → connect repo at vercel.com → auto-deploys on every commit.

---

## Project Structure

```
app/
  components/
    ── Phase 1 (Core Overview) ──────────────────
    Nav.tsx                Sticky nav + mobile hamburger menu
    Hero.tsx               Cinematic video hero + animated counter stats
    Marquee.tsx            Gold ticker strip — key property metrics
    WhySection.tsx         Data-driven opportunity + visitor demographics
    RetailSection.tsx      1,200+ store ecosystem + leasing metrics
    LuxurySection.tsx      Fashion Avenue — full-bleed luxury showcase
    DiningSection.tsx      200+ F&B outlets, Fountain dining
    EntertainmentSection   Aquarium / Ice Rink / VR Park / Cinema
    EventsSection.tsx      Events platform + 3-tier sponsorship structure

    ── Phase 2 (Expandable Sub-Modules) ─────────
    LeasingSection.tsx     4 leasing paths: Luxury / Mid-Tier / F&B / Pop-Up
    SponsorshipSection.tsx Tier detail + audience profile + age chart
    VenuesSection.tsx      4 venues: Fountain Stage / Ice Rink / Atrium / Expo

    ── Contact ──────────────────────────────────
    ContactSection.tsx     3-path CTA + enquiry form + footer

  globals.css              Design system: CSS vars, animations, responsive helpers
  layout.tsx               Root layout + Google Fonts + viewport meta
  page.tsx                 Page assembly (12 sections)
```

---

## Design System

| Token | Value |
|---|---|
| Primary | `#C9A84C` (Gold) |
| Background | `#0A0A0A` (Obsidian) |
| Surface | `#111111` (Charcoal) |
| Display Font | Cormorant Garamond 300 |
| Body Font | Jost 300/400 |
| Label Font | Space Mono |

---

## Responsiveness
- **Mobile** (<560px): Single-column, stacked grids, hamburger nav
- **Tablet** (560–900px): 2-column grids, collapsed desktop nav
- **Desktop** (900px+): Full multi-column layouts, desktop nav
- All font sizes use `clamp()` — fluid scaling across all breakpoints
- All padding/gaps use `clamp()` or `var(--px)` custom property

---

## Sections Covered vs. Assignment

| Assignment Requirement | Status |
|---|---|
| Cinematic opening | ✅ YouTube video hero |
| Location & demographics | ✅ WhySection |
| Retail | ✅ RetailSection |
| Luxury | ✅ LuxurySection |
| Dining & Lifestyle | ✅ DiningSection |
| Attractions & Entertainment | ✅ EntertainmentSection |
| Events & Platform | ✅ EventsSection |
| Events Module (Phase 2) | ✅ EventsSection + VenuesSection |
| Sponsorship Module (Phase 2) | ✅ SponsorshipSection |
| Leasing Paths (Phase 2) | ✅ LeasingSection |
| Venue-Specific Modules (Phase 2) | ✅ VenuesSection |
| Non-linear navigation | ✅ Sticky nav with scroll-spy |
| Video-first storytelling | ✅ Hero + section BG images |
| Responsive (desktop + tablet) | ✅ Full responsive system |
| Mobile friendly | ✅ Hamburger nav + stacked layouts |
| CTA architecture | ✅ ContactSection — 3 audience paths |

---

## Data Sources (All statistics are real)
- Emaar Properties press releases (2024–2025)
- Dubai Media Office (@DXBMediaOffice) — 111M visitor record
- CBRE Middle East — retail rental data
- Dubai Tourism Annual Report 2024
- The Dubai Mall official website (thedubaimall.com)

---

## AI Tools Used
- **Claude (Anthropic)** — all architecture, component code, copywriting, design system
- **Google Fonts** — Cormorant Garamond, Jost, Space Mono
- **Unsplash** — photography (free commercial license)

---

## What to Add With More Time

### High Impact
1. **Custom video assets** — Replace YouTube embed with Emaar-licensed footage for better control
2. **Framer Motion** — More sophisticated staggered entrance animations and parallax
3. **Interactive 3D mall map** — Three.js floor-by-floor navigation
4. **CMS integration** — Sanity or Contentful so the commercial team can update stats live
5. **Lead capture backend** — Connect ContactSection form to CRM (HubSpot, Salesforce)

### Medium Impact
6. **Leasing Calculator** — Square footage × rate = estimated annual cost widget
7. **Venue Capacity Explorer** — Interactive floor plan with capacity overlays
8. **Analytics integration** — Track which sections prospects engage with most (Mixpanel)
9. **Video gallery** — Curated event and activation highlight reels per venue
10. **Password-protected mode** — For sharing confidential decks with specific prospects

### Polish
11. **Custom cursor** — Gold dot cursor for desktop luxury feel
12. **Page transitions** — Full-page fade/slide transitions between sections
13. **Dark/light mode** — Light version for daytime presentations
14. **Print/PDF export** — One-click PDF generation for email follow-ups
15. **Multilingual** — Arabic version for local partners (RTL layout)

