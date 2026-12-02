# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node (Final Sign-Off)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Static, plain HTML/CSS/JS with zero build step and no backend/checkout — all booking CTAs resolve to Call or WhatsApp. Current status: **DONE — All gates passed (design-ready, build-ready, shippable, DONE).**

## Current State
- `index.html`, `css/tokens.css`, `css/styles.css`, `js/config.js`, `js/scroll-world.js`, `js/main.js` are implemented and verified.
- Site runs directly by opening `index.html` or serving statically with zero build tools.
- Scroll-World Bus Viewer works via scroll-scrubbing, Prev/Next buttons, thumbnails, and touch swipe, with `prefers-reduced-motion` and `<noscript>` fallbacks.
- Both time-aware promo popups (Ujjain & Omkareshwar Dec 2026, Nepal Yatra Feb 2027), persistent ribbon, floating WhatsApp button, and enquiry form validation are active.

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged): `--color-bg: #FAFAF8`, `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`, `--color-teal: #147A85`, `--color-teal-dark: #0E5A63`, `--color-yellow: #F5C514`, `--color-purple: #5B2D91`, `--color-red: #C41629`, `--color-border: #E7E5E0`.
- **Typography**: `Plus Jakarta Sans` (headings) + `Inter` (body).
- **Spacing & Radii**: 8px base scale, architectural `8px`–`12px` corners, `1280px` max container width.

## Scroll-World Spec (bus viewer)
- **Implementation**: Pinned sticky viewport (`position: sticky`) with scroll-progress `0→1` mapped across 10 discrete bus frames using `shree-om-sai-bus-collage.jpg` focal crops, crossfade + subtle Ken-Burns pan/zoom, and interior feature-callout chips.
- **Fallback**: `prefers-reduced-motion: reduce` disables pinned scroll/Ken-Burns and degrades to a clickable/swipeable gallery; `<noscript>` renders the collage image directly.

## Content Status
- All real contact info (`9892540251`, `9167083282`, `omsaitravels.laxman@gmail.com`), 8 services (bus-rental-first), 4 trust stats, 2 upcoming promo tours, and 8 core tour packages are in place.
- Client-editable constants (contact info & promo popups) are isolated in `js/config.js`.

## Open Questions / Risks
- **Individual bus photos**: `shree-om-sai-bus-collage.jpg` is used with focal `object-position` crops for the 10 Scroll-World frames; if the client provides 10 separate `/assets/bus/*.jpg` files later, `FRAMES` in `js/scroll-world.js` can be pointed to them directly.

## Next Steps
- None — project is **DONE** and ready for client review/deployment.

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
- 2026-12-02 — Version Management Node — Initialized git repo, added `.gitignore`, and made initial commit — commit 519d4df.
- 2026-12-02 — Frontend Designer Node — Finalized design tokens, layout, and Scroll-World specs (design-ready gate passed) — commit fdb3ac6, tag `design-ready`.
- 2026-12-02 — Frontend Coder Node — Implemented `index.html`, `css/tokens.css`, `css/styles.css`, `js/config.js`, `js/scroll-world.js`, `js/main.js` (build-ready gate passed).
- 2026-12-02 — QA / Security / Responsiveness Sentinel Node — Verified no `eval`/unsanitized `innerHTML`, `rel="noopener noreferrer"`, explicit image dimensions, `prefers-reduced-motion`, and form validation (shippable gate passed).
- 2026-12-02 — Manager Node — Verified Definition of Done (`PROMPT.md` §11) and marked project DONE.
