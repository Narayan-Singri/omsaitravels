# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Client Revision Pass)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Static, plain HTML/CSS/JS with zero build step and no backend/checkout — all booking CTAs resolve to Call or WhatsApp. Current status: **DONE — Client revision pass complete (collage removed, fullscreen Scroll-World video modal added, clickable contact icons, dynamic WhatsApp reasons).**

## Current State
- `index.html`, `css/tokens.css`, `css/styles.css`, `js/config.js`, `js/scroll-world.js`, `js/main.js`, and `assets/bus_tour.mp4` are in place.
- Collage image (`shree-om-sai-bus-collage.jpg`) removed from all UI, meta tags, and scripts.
- Contact phone numbers and email are presented as clickable Phone, Mail, and WhatsApp icon buttons across top bar, header, mobile nav, contact section, and footer.
- All WhatsApp links dynamically populate `Hii Omsai Travels, Laxman I want to inquiry about <reason>` based on context (homepage, wedding bus booking, picnic bus booking, Nepal trip, Ujjain & Omkareshwar, each tour package, and enquiry form).
- Floating **"View Travel Partner / Bus"** message button (`#bus-tour-fab`) opens a full-screen Scroll-World video modal scrubbing `assets/bus_tour.mp4`.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).
- **Spacing & Radii**: 8px base scale, architectural `8px`–`12px` corners, `1280px` max container width.

## Scroll-World Spec (bus viewer)
- **Implementation**: Triggered **only** by clicking the floating **"View Travel Partner / Bus"** button (`#bus-tour-fab`). Opens a full-screen modal (`#sw-modal`) that scrubs `assets/bus_tour.mp4` via scroll position using `scroll-world`'s Blob preloading (with direct `src` fallback for `file://`), seek-coalescing, iOS priming, 4 synced chapter callouts, progress bar, and Close (×) / Escape.
- **Fallback**: `prefers-reduced-motion: reduce` enables standard video controls without scroll-scrubbing.

## Content Status
- All real contact info (`9892540251`, `9167083282`, `omsaitravels.laxman@gmail.com`) is wired into clickable icons and `js/config.js`.
- Client-editable constants (contact info, `buildWhatsAppUrl`, and promo popups) are isolated in `js/config.js`.

## Open Questions / Risks
- None.

## Next Steps
- None — project is **DONE** and ready for client review/deployment.

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
- 2026-12-02 — Version Management Node — Initialized git repo, added `.gitignore`, and made initial commit — commit 519d4df.
- 2026-12-02 — Frontend Designer Node — Finalized design tokens, layout, and Scroll-World specs (design-ready gate passed) — commit fdb3ac6, tag `design-ready`.
- 2026-12-02 — Frontend Coder Node — Implemented initial static site (build-ready gate passed) — commit 557f8b7, tags `build-ready`, `shippable`, `DONE`.
- 2026-12-02 — Frontend Coder & Scroll-World Sub-Node — Removed collage everywhere, added floating "View Travel Partner / Bus" button opening fullscreen Scroll-World video (`assets/bus_tour.mp4`), replaced raw phone/email text with clickable icons, and added dynamic WhatsApp enquiry reasons.
