# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Pinned Polaroid Gallery, Spotlight Modal & Subscript Contact Icons)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Built with **React + Vite + `react-icons`** (no backend/checkout — all booking CTAs resolve to Call or WhatsApp). Current status: **DONE — Pinned Polaroid tour cards with real destination photography, click-to-enlarge split Spotlight modal, and borderless/shadowless subscript contact icons.**

## Current State
- Added 8 destination photos (`public/assets/images/pkg-*.jpg`) for Ashtavinayak, Kashmir, Rameshwaram, Tirupati, Kamakhya Temple, Odisha, Gujarat (Somnath & Dwarka), and Varanasi.
- Styled all 10 tour cards (2 Upcoming + 8 Core Yatras) as pinned Polaroid photos with push-pins, thick white top/bottom borders, title on top, and Call/WhatsApp hover-expand pills on bottom.
- Added `src/components/PolaroidSpotlightModal.jsx`: clicking any Polaroid photo smoothly animates the enlarged title, description, and Call/WhatsApp buttons onto the left (~42%) and the enlarged pinned Polaroid onto the right (~58%).
- Updated `#contact` Direct Contact Channels icons to have zero border/drop-shadow and added subscripts `1` and `2` (`.phone-sub`) beside the two Phone icons.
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
- 2026-12-02 — Frontend Designer & Coder Node — Pinned Polaroid tour cards with 8 destination photos, click-to-enlarge split Spotlight modal, and borderless subscript contact icons.
