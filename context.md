# context.md — Shree Om Sai Tours & Travels Website

Last updated: 2026-12-02 by Manager Node

## Project Summary
Marketing and enquiry website for **Shree Om Sai Tours & Travels** (25+ years in business, 1,000,000+ happy customers, Maharashtra-based bus-rental, ticketing, and tour-packages operator). Static, plain HTML/CSS/JS with zero build step and no backend/checkout — all booking CTAs resolve to Call or WhatsApp. Current status: **Initialized; Manager dispatching to Version Management (git init) and Frontend Designer node.**

## Current State
- `README.md`, `RULES.md`, `PROMPT.md`, and `shree-om-sai-bus-collage.jpg` are present in the project root.
- `context.md` created from template.
- No production HTML/CSS/JS files or `assets/bus/` directory exist yet.
- Git repository not yet initialized.

## Design Guidelines
- See `PROMPT.md` §6 (brand theme derived from fleet livery: `#FAFAF8` bg, `#FFFFFF` surface, `#14181C` ink, `#5A5F63` ink-muted, `#147A85` teal, `#0E5A63` teal-dark, `#F5C514` yellow, `#5B2D91` purple, `#C41629` red, `#E7E5E0` border).
- Frontend Designer node to finalize typography pairing, spacing scale, section layouts (desktop + mobile), and popup specs.

## Scroll-World Spec (bus viewer)
- Not started.
- Reference asset: `shree-om-sai-bus-collage.jpg` in project root.
- Target behavior: Pinned-scroll slideshow with crossfade + subtle Ken-Burns pan/zoom across 10 bus frames, feature-callout overlays on interior frames, and graceful fallback for `prefers-reduced-motion` / no-JS / touch.

## Content Status
- Contact info, services list (8 services, bus-rental-first), trust/stats strip, tour packages (8 core + 2 upcoming promo tours: Ujjain & Omkareshwar Mid/Late Dec 2026, Nepal Yatra Feb 2027), and bus features are defined in `PROMPT.md` §5, §7, §8.
- Individual 10 bus photos (`assets/bus/bus-*.jpg` per `PROMPT.md` §10) are not yet present as separate files in `/assets/bus/`; only `shree-om-sai-bus-collage.jpg` is in the root.

## Open Questions / Risks
- **Missing individual bus photos:** `PROMPT.md` §10 lists 10 separate files in `/assets/bus/`, but only `shree-om-sai-bus-collage.jpg` is present. Frontend Designer / Coder should plan to either slice `shree-om-sai-bus-collage.jpg` into `/assets/bus/` or use CSS/canvas crops if individual originals aren't provided.

## Next Steps
1. **Version Management Node:** Initialize git repository, add `.gitignore`, and make initial commit capturing `PROMPT.md`, `RULES.md`, `README.md`, and `context.md`.
2. **Frontend Designer Node:** Enter Design → Verify → Responsiveness Check → Bug/Issue Scan → Improve loop using `frontend-design`, `ui-ux-pro-max`, and `web-design-guidelines` skills until "design-ready" gate is met.

## Changelog
- 2026-12-02 — Manager Node — Created `context.md` from template and initialized project tracking.
