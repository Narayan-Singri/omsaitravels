# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Polaroid Subtitle Placement & Luxury Bus Banner Bus Tour Button)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Built with **React + Vite + `react-icons`** (no backend/checkout — all booking CTAs resolve to Call or WhatsApp). Current status: **DONE — Polaroid subtitle moved under title, Phone/WhatsApp anchored bottom-right without flicker, and Bus Tour hover-pill added to Luxury Bus banner.**

## Current State
- Moved `.polaroid-sublabel` (dates/region) directly below `.polaroid-title` inside `.polaroid-title-group`, leaving `.polaroid-bottom` with Phone & WhatsApp pills anchored cleanly to the bottom-right corner (`justify-content: flex-end`).
- Added an interactive Bus Tour pill (`.action-pill-bus`) beside WhatsApp on the 5th Hero Carousel slide (**Experience Comfort With Our Luxury Range of Buses**) that expands on hover to show `"Bus Tour"` and opens `ScrollWorldModal`.
- `npm run build` succeeds cleanly; Vite dev server running at `http://localhost:5173/`.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).

## Scroll-World Spec (bus viewer)
- Triggered by clicking `.header-bus-btn` in the header, the floating `.bus-bubble-btn.bus-tour-fab`, or the Bus Tour pill on the Luxury Bus banner, scrubbing `assets/bus_tour.mp4` full-screen.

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
- 2026-12-02 — Frontend Designer & Coder Node — Added School Picnics Polaroid banner & cropped Luxury Bus Collage banner, translucent hero buttons, and border-only footer icons — commit ddb022c.
- 2026-12-02 — Frontend Coder Node — Fixed Polaroid card WhatsApp hover flicker and enlarged School Picnic banner Polaroids to exact 1:1 Polaroid ratio — commit f73693f.
- 2026-12-02 — Frontend Coder Node — Moved Polaroid subtitle under title, right-aligned Phone/WhatsApp pills, and added interactive Bus Tour pill to Luxury Bus banner — commit bd22039.
- 2026-12-02 — Frontend Coder Node — Replaced EnquiryForm "Request a Callback" text button with circular phone `CallbackIcon` button — commit 78ac949.
- 2026-12-02 — Frontend Coder Node — Restored yellow `.btn-yellow` in EnquiryForm with `"Request a"` + `CallbackIcon` — commit 5028dfc.
- 2026-12-02 — Frontend Coder Node — Updated `CallbackIcon` to smooth rounded handset inside circle matching client reference — commit a9282ab.
- 2026-12-02 — Frontend Coder Node — Replaced `public/assets/images/travel-doodle.svg` with client-provided 800×800 white-on-light-grey (`#E3E1DC`) seamless travel doodle SVG — commit 1badb4b.
- 2026-12-02 — Frontend Coder Node — Inverted `travel-doodle.svg` colors (`#E3E1DC` doodle lines on `#FFFFFF` background) — commit 1cc4f6b.
- 2026-12-02 — Frontend Designer & Coder Node — Added Polaroid wall-pin scroll-reveal animations, lighter doodle lines, fixed `CallbackIcon` phone handset, added "Build Your Own Travel Board" header copy, and rebuilt PromoModal as a tear-apart Polaroid calendar stack with trip images — commit 8db371c.
- 2026-12-02 — Frontend Coder Node — Made School Picnic Polaroids visible and responsive on mobile, slimmed mobile `.promo-ribbon`, and added `"For Digital Solutions call +91 9967097251"` (`tel:` link) in footer — commit eddc540.
- 2026-12-02 — Frontend Coder Node — Fixed Polaroid `img` height stretching, rebuilt School Picnic Polaroids as an interactive 3-card deck (click any card to bring to front, positioned behind text on mobile), and made `.nav-toggle` transparent matching header — commit 898d5a6.
- 2026-12-02 — Frontend Coder Node — Restored side-by-side 3-Polaroid spread on desktop (`>= 900px`), enlarged mobile 3-card Polaroid deck behind text (`< 900px`), and made `.nav-mobile` translucent liquid-glass matching header — commit 380b360.
- 2026-12-02 — Frontend Coder Node — Fixed `.site-header` contracting/hiding on mobile scroll (`position: fixed` + `overflow-x: clip` on `body`) and unified `.nav-mobile` inside `.site-header`'s liquid-glass surface — commit 83dea1c.
- 2026-12-02 — Frontend Coder Node — Removed underline from mobile nav contact icons (`.nav-mobile ul a`) and constrained `.promo-calendar-stack` within `100vw - 1.5rem` so popups never clip on mobile — commit e029fda.
- 2026-12-02 — Frontend Coder & Version Management Node — Replaced hero (`hero-nepal.jpg`, `hero-ujjain.jpg`) and all 8 tour package (`pkg-*.jpg`) images with client-provided photos (converted PNGs to JPG), removed old originals, and verified `npm run build` — commit c94927b.
- 2026-12-03 — Frontend Coder Node — Converted client logo to transparent cropped PNG (`public/assets/images/logo.png`) and placed it in the top-left of `.site-header` in `src/App.jsx` — commit 439422f.
- 2026-12-03 — Frontend Coder Node — Updated all "25+ Years" references to "30+ Years" across `index.html`, `src/App.jsx` (`CountUp` + footer), and `src/components/HeroCarousel.jsx` — commit 85d4638.
- 2026-12-04 — Frontend Coder Node — Added Locate Us (`#locate-us`) section with Mumbai address & Google Maps embed preview card after Contact, added "Locate Us" link in desktop/mobile header & footer, verified `npm run build` and started Vite dev server at `http://localhost:5173/` — commit eae18c8.
- 2026-12-04 — Frontend Coder Node — Updated Google Maps marker & Open in Maps link in `#locate-us` to exact coordinates `19.1365921,72.8562738` while keeping the displayed address text unchanged — commit dd00632.
- 2026-12-04 — Version Management Node — Pushed `main` and milestone tags to GitHub (`https://github.com/Narayan-Singri/omsaitravels.git`) — commit 6fd6fd8.
- 2026-12-04 — Frontend Coder Node — Optimized `index.html` SEO (title, description, keywords, canonical, Open Graph, Twitter Card) and added `public/robots.txt` + `public/sitemap.xml` for `https://omsaitravels.world` — commit 1b33958.
- 2026-12-04 — Frontend Coder Node — Enhanced Local SEO with Schema.org `TravelAgency` JSON-LD, Mumbai/Maharashtra local keywords, H1/alt/footer location context, and pushed to `origin main` — commit 4b68e01.
- 2026-12-04 — Frontend Coder Node — Added transparent Om + highway-swoosh favicon (`public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png`) linked in `index.html` and pushed to `origin main`.
