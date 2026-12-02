# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Translucent Hero Buttons, Border-Only Footer Icons, School Picnic & Luxury Bus Banners)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Built with **React + Vite + `react-icons`** (no backend/checkout — all booking CTAs resolve to Call or WhatsApp). Current status: **DONE — 5-slide Hero Carousel (including School Picnics Polaroid collage & cropped Luxury Bus Collage), completely translucent hero buttons, and transparent border-only footer icons.**

## Current State
- `src/components/HeroCarousel.jsx` now has 5 slides:
  1. Travel & Our Motto (`hero-india-abstract.jpg`)
  2. Nepal Yatra Special (`hero-nepal.jpg`)
  3. Ujjain & Omkareshwar Yatra (`hero-ujjain.jpg`)
  4. Enjoyable School Picnics & Tours (CSS 3-photo Polaroid collage using `picnic-1.jpg`, `picnic-2.jpg`, `picnic-3.jpg`)
  5. Experience Comfort With Our Luxury Range of Buses (`bus-collage.jpg`, top/bottom cropped slightly via `.hero-slide-bg-cropped`)
- Hero Phone/WhatsApp/Email action pills are completely translucent (`rgba(255, 255, 255, 0.14)` + `backdrop-filter: blur(14px)`).
- Footer icons have no white background and matching color borders (`#00AEEF` Phone, `#EF2B00` Mail, `#22C55E` WhatsApp).
- `npm run build` succeeds cleanly; Vite dev server running at `http://localhost:5173/`.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).

## Scroll-World Spec (bus viewer)
- Triggered by clicking either `.header-bus-btn` in the header or the floating `.bus-bubble-btn.bus-tour-fab`, scrubbing `assets/bus_tour.mp4` full-screen.

## Content Status
- All real contact info (`9892540251`, `9167083282`, `omsaitravels.laxman@gmail.com`) and context-aware WhatsApp messages (`Hii Omsai Travels, Laxman I want to inquiry about <reason>`) are active.

## Open Questions / Risks
- None.

## Next Steps
- Preview live at `http://localhost:5173/` or deploy `dist/`.

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
- 2026-12-02 — Version Management Node — Initialized git repo, added `.gitignore`, and made initial commit — commit 519d4df.
- 2026-12-02 — Frontend Designer Node — Finalized design tokens, layout, and Scroll-World specs (design-ready gate passed) — commit fdb3ac6, tag `design-ready`.
- 2026-12-02 — Frontend Coder Node — Implemented initial static site (build-ready gate passed) — commit 557f8b7, tags `build-ready`, `shippable`, `DONE`.
- 2026-12-02 — Frontend Coder & Scroll-World Sub-Node — Removed collage, added fullscreen Scroll-World video modal, clickable contact icons, and dynamic WhatsApp reasons — commit 91f8930.
- 2026-12-02 — Manager & Frontend Coder Node — Migrated to React + Vite + `react-icons`, fixed Scroll-World loading overlay — commit d0976f2.
- 2026-12-02 — Frontend Designer & Coder Node — Redesigned with 3-slide rotating Hero Carousel (India motto abstract, Nepal Trip, Ujjain Trip) — commit 8f03ac2.
- 2026-12-02 — Frontend Coder Node — Single liquid-glass header and custom WhatsApp/Mail/Phone icons — commit 9badb77.
- 2026-12-02 — Frontend Coder Node — Translucent glass icon-only CTAs, CountUp stats, scroll-reveal animations, and message-bubble bus icon — commit 233282e.
- 2026-12-02 — Frontend Coder Node — Transparent header icons, flat cards, and left-to-right hover label reveal on Phone/WhatsApp pills — commit 108c9d5.
- 2026-12-02 — Frontend Designer & Coder Node — Added subtle seamless India & World travel doodle background — commit 0ef5a69.
- 2026-12-02 — Frontend Designer & Coder Node — Pinned Polaroid tour cards with 8 destination photos, click-to-enlarge split Spotlight modal, and borderless subscript contact icons — commit a6ae358.
- 2026-12-02 — Frontend Designer & Coder Node — Added School Picnics Polaroid banner & cropped Luxury Bus Collage banner, translucent hero buttons, and border-only footer icons.
