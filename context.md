# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (React + Vite + react-icons Migration)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Built with **React + Vite + `react-icons`** (no backend/checkout — all booking CTAs resolve to Call or WhatsApp). Current status: **DONE — Migrated to React + Vite + `react-icons`, fixed Scroll-World loading/overlay bug, production build verified.**

## Current State
- `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/config.js`, `src/styles/tokens.css`, `src/styles/app.css`, `src/components/ScrollWorldModal.jsx`, `src/components/PromoModal.jsx`, `src/components/EnquiryForm.jsx`, and `public/assets/bus_tour.mp4` are in place.
- `npm run build` succeeds cleanly and outputs to `dist/`.
- All icons (Phone, Mail, WhatsApp, Bus, Car, Train, Plane, etc.) use `react-icons/fa`.
- Scroll-World modal loads `assets/bus_tour.mp4` cleanly without the stuck loading pill or dull dark overlay.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).
- **Spacing & Radii**: 8px base scale, architectural `8px`–`12px` corners, `1280px` max container width.

## Scroll-World Spec (bus viewer)
- **Implementation**: Triggered **only** by clicking the floating **"View Travel Partner / Bus"** button. Opens `ScrollWorldModal` scrubbing `assets/bus_tour.mp4` via scroll position using `scroll-world`'s Blob preloading (with direct `src` fallback), seek-coalescing, iOS priming, 4 synced chapter callouts, progress bar, and Close (×) / Escape.
- **Bugfix**: Replaced `[hidden]` CSS-overridden `.sw-modal-loading` dark overlay with React state (`!isReady`) rendering a small pill that unmounts immediately on `loadeddata`/`canplay`, leaving the video crisp and bright.

## Content Status
- All real contact info (`9892540251`, `9167083282`, `omsaitravels.laxman@gmail.com`) is wired into clickable `react-icons` buttons and `src/config.js`.
- Context-aware WhatsApp links use `Hii Omsai Travels, Laxman I want to inquiry about <reason>`.

## Open Questions / Risks
- None.

## Next Steps
- Run `npm run dev` for local preview or serve `dist/` after `npm run build`.

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
- 2026-12-02 — Version Management Node — Initialized git repo, added `.gitignore`, and made initial commit — commit 519d4df.
- 2026-12-02 — Frontend Designer Node — Finalized design tokens, layout, and Scroll-World specs (design-ready gate passed) — commit fdb3ac6, tag `design-ready`.
- 2026-12-02 — Frontend Coder Node — Implemented initial static site (build-ready gate passed) — commit 557f8b7, tags `build-ready`, `shippable`, `DONE`.
- 2026-12-02 — Frontend Coder & Scroll-World Sub-Node — Removed collage everywhere, added fullscreen Scroll-World video modal, clickable contact icons, and dynamic WhatsApp reasons — commit 91f8930.
- 2026-12-02 — Manager & Frontend Coder Node — Migrated to React + Vite + `react-icons`, fixed stuck loading pill & dull overlay in Scroll-World modal, and verified `npm run build`.
