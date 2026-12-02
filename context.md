# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Hero Carousel Redesign)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Built with **React + Vite + `react-icons`** (no backend/checkout — all booking CTAs resolve to Call or WhatsApp). Current status: **DONE — Redesigned with 3-slide rotating Hero Banner Carousel, custom travel/landmark/destination imagery, and polished cards.**

## Current State
- `src/components/HeroCarousel.jsx` implements the 3-slide auto-rotating banner (5.5s interval, pause on hover/focus, `prefers-reduced-motion` support, side Prev/Next arrows, indicator dots):
  1. Travel & Our Motto (`public/assets/images/hero-india-abstract.jpg` — abstract Taj Mahal, Qutub Minar, beaches, mountains, bus & car)
  2. Nepal Yatra Special (`public/assets/images/hero-nepal.jpg` — Feb 2027)
  3. Ujjain & Omkareshwar Yatra (`public/assets/images/hero-ujjain.jpg` — Mid/Late Dec 2026)
- `ScrollWorldModal` (`assets/bus_tour.mp4`), `PromoModal`, `EnquiryForm`, clickable `react-icons` contact buttons, and context-aware WhatsApp links remain intact.
- `npm run build` succeeds cleanly; Vite dev server running at `http://localhost:5173/`.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).

## Scroll-World Spec (bus viewer)
- Triggered **only** by clicking **"View Travel Partner / Bus"** (`#bus-tour-fab`), scrubbing `assets/bus_tour.mp4` full-screen with crisp video and no dull overlay.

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
- 2026-12-02 — Frontend Designer & Coder Node — Redesigned with 3-slide rotating Hero Carousel (India motto abstract, Nepal Trip, Ujjain Trip), visual upcoming tour cards, and refined layout.
