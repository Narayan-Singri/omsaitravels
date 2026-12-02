# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Frontend Designer Node (Manager-approved)

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Static, plain HTML/CSS/JS with zero build step and no backend/checkout — all booking CTAs resolve to Call or WhatsApp. Current status: **Design-ready gate passed; handing off to Frontend Coder node.**

## Current State
- `README.md`, `RULES.md`, `PROMPT.md`, `shree-om-sai-bus-collage.jpg`, `.gitignore`, and `context.md` are in the project root.
- Git repository initialized (`master` branch).
- Design specification, tokens, contrast audit, responsive layout (360–1920px), and popup behavior finalized and logged below.
- Production HTML/CSS/JS and `assets/bus/` not yet implemented (next: Frontend Coder node).

## Design Guidelines
- **Color Tokens** (`PROMPT.md` §6, unchanged):
  - `--color-bg: #FAFAF8` (dominant ~60%), `--color-surface: #FFFFFF`, `--color-ink: #14181C`, `--color-ink-muted: #5A5F63`
  - `--color-teal: #147A85` (primary interactive), `--color-teal-dark: #0E5A63`
  - `--color-yellow: #F5C514` (high-energy CTAs; always pair with `--color-ink` text for 11.5:1 contrast)
  - `--color-purple: #5B2D91` (premium/package badges, eyebrow text)
  - `--color-red: #C41629` ("OM SAI" logotype + urgent badges only)
  - `--color-border: #E7E5E0`
- **Typography**: `Plus Jakarta Sans` (600, 700, 800) for headings/display + `Inter` (400, 500, 600) for body (`16px` base, `1.6` line-height, `< 80ch` measure).
- **Spacing & Radii**: 8px base scale (`0.5rem` to `5rem`), architectural corners (`8px`–`12px`, no pill buttons), `1280px` max container width.
- **Section Layout (Desktop + Mobile 360–1920px)**:
  1. Sticky Header + Top Contact Bar (Logo, nav links, Call Now + WhatsApp CTAs; mobile hamburger drawer with 44×44px targets).
  2. Fleet-First Hero (`shree-om-sai-bus-collage.jpg`, 25+ years headline, Call Now + WhatsApp + Explore Fleet CTA).
  3. Trust/Stats Strip (4 items: 25+ Years, 1,000,000+ Customers, Modern Premium Fleet, Pan-India Coverage).
  4. Fleet Showcase + Scroll-World Bus Viewer (10-frame pinned-scroll viewer + feature callouts + fallback gallery).
  5. Services Grid (8 services, bus-rental-first ordering, SVG icons—no emojis).
  6. Tour Packages (2 Upcoming/Limited Seats tours highlighted distinctly + 8 core packages, Call/WhatsApp CTAs).
  7. Contact & Lead-Capture Enquiry Form (client-side validation, inline errors, "We'll call you back" + WhatsApp prefill, never "Booking Confirmed").
  8. Footer + Floating WhatsApp Button + Persistent Upcoming Tours Ribbon + 2 Time-Aware Promo Popups (Ujjain & Omkareshwar Mid/Late Dec 2026 first, Nepal Yatra Feb 2027 second; `localStorage` session cadence; delayed/scroll trigger).

## Scroll-World Spec (bus viewer)
- **Implementation approach**: Pinned sticky viewport (`position: sticky`) with scroll-progress `0→1` mapped across 10 discrete bus frames, crossfade transitions + subtle Ken-Burns pan/zoom, and interior feature-callout overlays (push-back captain seats, reading lights, ambient LED, TVs, Wi-Fi, CCTV, USB ports, curtains, luggage racks).
- **Asset plan**: Since only `shree-om-sai-bus-collage.jpg` is in root, Frontend Coder will either slice it or use high-res CSS/canvas crops if individual `/assets/bus/*.jpg` files are not added, while keeping `assets/bus/` paths clean.
- **Fallback behavior**: `prefers-reduced-motion: reduce` and no-JS degrade to a clean, accessible clickable/swipeable gallery.

## Content Status
- All copy, services, packages, contact numbers (`9892540251`, `9167083282`, `omsaitravels.laxman@gmail.com`), and promo popup details are defined in `PROMPT.md` §5, §7, §8.
- Promo popup copy/dates and contact constants will be isolated in one clearly commented JS config file (`js/config.js`) for easy client updates.

## Open Questions / Risks
- **Individual bus photos**: `PROMPT.md` §10 lists 10 separate files in `/assets/bus/`, but only `shree-om-sai-bus-collage.jpg` is present. Coder will generate/crop the 10 frames from `shree-om-sai-bus-collage.jpg` or use CSS object-position crops so the Scroll-World viewer works out-of-the-box without broken images.

## Next Steps
1. **Version Management Node:** Commit `context.md` design-ready update and tag `design-ready`.
2. **Frontend Coder Node:** Implement `index.html`, `css/tokens.css`, `css/styles.css`, `js/config.js`, `js/main.js`, and `js/scroll-world.js` (with Scroll-World sub-node micro-loop and `impeccable` verification).

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
- 2026-12-02 — Version Management Node — Initialized git repo, added `.gitignore`, and made initial commit — commit 519d4df.
- 2026-12-02 — Frontend Designer Node — Finalized design tokens, typography, responsive layout, contrast audit, and popup/Scroll-World specs (design-ready gate passed).
