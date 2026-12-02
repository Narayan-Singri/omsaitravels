# PROMPT.md — Shree Om Sai Tours & Travels Website
### Graph-Orchestrated, Loop-Driven Build Spec

This is the primary task brief. Read this file, `RULES.md`, and `context.md` (create it from the template in `README.md` if it does not exist yet) before doing anything. Every agent in this graph reads `context.md` before starting work and writes back to it before ending a turn — it is the single source of truth across sessions, not this file (this file doesn't change; `context.md` does).

---

## 1. Mission

Build a premium, modern, trustworthy marketing + enquiry website for **Shree Om Sai Tours & Travels** — 25+ years in business, 1,000,000+ customers. **The bus fleet is the hero.** Tour packages are secondary. This is a **frontend-only, static site**: plain HTML, CSS, and JavaScript, no framework, no build step, no server. There is **no backend and no online payment/checkout** — every "book" action resolves to **call or WhatsApp**, never a form that pretends to complete a booking.

Reference asset: `shree-om-sai-bus-collage.jpg` (already in the project root) — the fleet photography it's built from is the canonical source for the Scroll-World viewer and all fleet imagery.

---

## 2. Execution Model: Agent Graph, Not a Flat Checklist

This project is built by a small graph of agents with explicit loops, not a one-shot linear script. Nodes hand off to each other only when their own exit criteria are met. Each node is itself a loop that keeps iterating on its own sub-steps until its own bar is cleared.

```
                         ┌───────────────────────────────┐
                         │          MANAGER AGENT          │
                         │  owns: context.md, task graph,  │
                         │  gate approvals, scope calls     │
                         └───────────────┬───────────────┘
                                         │ dispatch + brief
                                         ▼
                    ┌─────────────────────────────────────┐    every node below hands off
                    │       VERSION MANAGEMENT NODE          │◄── to this node after its own
                    │   (side-loop, not a one-time step —    │    exit criteria are met, BEFORE
                    │    every node routes through it after  │    the next node starts work
                    │    its own gate passes)                │
                    │                                       │
                    │   Diff Review → Stage → Commit        │
                    │   (conventional message, references   │
                    │   context.md changelog line) → Tag    │
                    │   (on milestone gates only) → Verify  │
                    │   (clean tree, context.md ↔ code in   │
                    │   sync) → repeat on next handoff       │
                    └───────────────┬───────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────────────────────┐
                    │        FRONTEND DESIGNER NODE         │
                    │   loops until "design-ready" gate      │
                    │                                       │
                    │   Design → Verify → Responsiveness   │
                    │   Check → Bug/Issue Scan → Improve   │
                    │        ↑_____________________________|  (repeat)
                    │                                       │
                    │  sub-agents it may spin up per pass:  │
                    │   - Verifier (checks vs RULES.md +    │
                    │     design refs)                       │
                    │   - Responsiveness Checker (breakpoint │
                    │     pass across 360→1920px)            │
                    │   - Bug/Issue Scout (visual bugs,      │
                    │     contrast, overflow, broken layout) │
                    │   - Improver (applies fixes, re-queues │
                    │     to Verifier)                       │
                    └───────────────┬───────────────────────┘
                                    │ handoff: signed-off design spec,
                                    │ tokens, component inventory,
                                    │ annotated screenshots/markup
                                    ▼
                    ┌─────────────────────────────────────┐
                    │         FRONTEND CODER NODE            │
                    │   loops until "build-ready" gate       │
                    │                                       │
                    │   Implement → Verify vs spec → Fix    │
                    │   Bugs → Improve                       │
                    │        ↑_____________________________|  (repeat)
                    │                                       │
                    │  sub-agents it may spin up per pass:  │
                    │   - Implementer (writes HTML/CSS/JS)   │
                    │   - Verifier (pixel/behavior match to  │
                    │     design spec, console clean)        │
                    │   - Bug Fixer (console errors, broken  │
                    │     states, JS exceptions)             │
                    │   - Improver (perf, a11y, polish pass) │
                    │                                       │
                    │  ⤷ SCROLL-WORLD SUB-NODE (dedicated)  │
                    │     builds/owns the bus viewer only,   │
                    │     same implement→verify→fix→improve  │
                    │     micro-loop, reports up to Coder     │
                    └───────────────┬───────────────────────┘
                                    │ handoff: build candidate
                                    ▼
                    ┌─────────────────────────────────────┐
                    │   QA / SECURITY / RESPONSIVENESS       │
                    │        SENTINEL NODE                   │
                    │   loops until all checks are green     │
                    │                                       │
                    │   Cross-device pass → Security/input   │
                    │   sanitation pass → Accessibility pass │
                    │   → Performance pass → Report           │
                    └───────────────┬───────────────────────┘
                                    │
                     pass ──────────┴────────── fail
                       │                           │
                       ▼                           ▼
              MANAGER: final accept      feedback edge back to
              → mark DONE in context.md   Coder node (or Designer
                                           node if it's a design-
                                           level defect, not a
                                           build-level one)
```

### Node contract (every node follows this shape)
1. **Read** `context.md` fully before acting — don't re-derive decisions already logged there.
2. **Do the work** for this pass only (don't try to finish the whole project in one iteration).
3. **Self-check** against this node's exit criteria (below).
4. **Write back** to `context.md`: what changed, what passed, what's still open, and the next step — see `RULES.md` §Context Protocol for the exact format.
5. **Route through the Version Management node** (see below) once your own exit criteria are met, so the work you just finished is committed before the next node starts building on it.
6. **Loop** if exit criteria aren't met; **hand off** if they are.

### Exit criteria per node

**Frontend Designer node — "design-ready" gate:**
- Design tokens finalized (colors, type scale, spacing) and logged in `context.md`
- Every page/section has a committed layout (desktop + mobile) — nav, hero, services, fleet showcase, Scroll-World entry points, packages, trust/stats strip, contact, footer
- Responsiveness checked at 360 / 390 / 768 / 1024 / 1440 / 1920px — no broken layout at any
- No contrast failures, no orphaned/placeholder lorem ipsum left in final spec
- Both promo popups (see §5) have an agreed visual treatment and trigger behavior
- Manager has reviewed and logged approval in `context.md`

**Frontend Coder node — "build-ready" gate:**
- Every signed-off design element is implemented in plain HTML/CSS/JS, matching the spec
- Scroll-World viewer sub-node has shipped a working pinned-scroll sequence with graceful fallback (see §4)
- Zero console errors/warnings on load and on every interaction path
- No `eval`, no unsanitized `innerHTML` from user input, no inline handlers with dynamic unescaped content
- Site runs by opening `index.html` directly or serving the folder statically — no build step

**QA/Security/Responsiveness Sentinel node — "shippable" gate:**
- Cross-device pass clean at all breakpoints, touch and wheel scroll both verified for the Scroll-World viewer
- Forms (contact/enquiry only — no booking forms) validate and sanitize input client-side
- `prefers-reduced-motion` respected; JS-off still shows readable nav + content
- Lighthouse-style sanity: no major CLS from images, images sized/compressed appropriately
- Both popups behave correctly (see §5) and don't trap or annoy the user

**Version Management node — no single exit, a standing health bar it must hold on every pass:**
- Working tree is clean (no uncommitted stray files, no generated/temp files accidentally tracked) before handing control back
- Every commit message is a conventional-style message (`feat:`, `fix:`, `style:`, `docs:`, `chore:`) that references the matching `context.md` changelog line, not a vague "update files"
- A tag/release point is cut at each major gate pass (design-ready, build-ready, shippable, DONE) — not on every micro-commit
- `context.md`'s `## Changelog` and the actual git log never drift apart — if they disagree, this node reconciles them before continuing
- `.gitignore` is correct (no OS junk, no editor files, no accidentally-committed large/unused image exports)
- This node's own loop: **Diff Review → Stage → Commit → Tag (if milestone) → Verify (clean tree + log/context.md parity)**, repeating every time a node upstream routes a finished pass through it. It never blocks on its own except to flag an unexpected conflict or unexplained working-tree state to the Manager via `## Open Questions / Risks`.

If the Sentinel finds a **build defect** (bug, broken responsive behavior, perf issue) → feedback edge to **Frontend Coder**. If it finds a **design defect** (bad hierarchy, confusing flow, inaccessible contrast baked into the spec itself) → feedback edge to **Frontend Designer**, which re-enters its own loop and re-hands-off to Coder.

---

## 3. Design References (inspiration only — do not copy content, copy, or branding)

Use these for **structural and UX pattern inspiration only** — how bus/travel booking sites organize navigation, trust signals, fleet galleries, route search, and CTAs. Do not reproduce their text, logos, color systems, or imagery; do not clone a layout wholesale. Translate the *patterns* into this project's own brand system (§6).

- https://www.vrlbus.in/
- https://dolphinbus.in/
- https://www.flixbus.in/
- https://www.gotour.co.in/
- https://www.yatra.com/bus-booking
- https://www.abhibus.com/

Look specifically at: how they surface trust (ratings, years in business, fleet counts), how fleet/seat imagery is presented, how route/enquiry CTAs are placed, and how mobile nav collapses. Since this site has **no booking engine**, adapt their "search & book" prominence into **"Call / WhatsApp to enquire"** prominence instead — same visual weight, different action.

---

## 4. Scroll-World Bus Viewer (dedicated sub-node under Frontend Coder)

- Use the **`scroll-world`** skill for this feature — don't hand-roll a weaker custom scroller.
- Reference asset: `shree-om-sai-bus-collage.jpg` in the project root, plus the 10 source bus photos it was built from (front-¾, front straight, side-¾ ×3, side profile, rear-¾ day, rear night, interior ×2).
- We have **discrete stills, not a true 360°/turntable sequence** — build a scroll-scrubbed slideshow with crossfade + subtle Ken-Burns pan/zoom, pinned in a sticky viewport, progress mapped 0→1 across the ordered sequence. Do not fake a smooth 3D rotation.
- Sequence order: front-¾ hero → front straight-on → side-¾ (×2) → side profile flat → rear-¾ day → rear night → interior aisle (×2).
- Feature-callout overlay on interior frames: push-back captain seats, individual reading lights, ambient LED lighting, seat-back/overhead TVs, onboard Wi-Fi, CCTV security cameras, per-seat charging/USB ports, curtains, luggage racks.
- Entry point: clicking a bus card/icon on the fleet section opens the viewer (modal or anchored section).
- Fallback: if JS fails or `prefers-reduced-motion` is set, degrade to a simple swipeable/clickable gallery — never a broken pinned section.
- This sub-node runs its own implement → verify → fix → improve micro-loop and reports status up into the Coder node's entry in `context.md` — it does not get its own top-level graph node, to keep the graph shallow.

---

## 5. Promo Popups (two, time-aware)

Build two dismissible promo popups advertising upcoming tours. Both are **informational + call-to-action only** — no booking form, since there's no backend.

1. **Nepal Yatra — February 2027**
2. **Ujjain & Omkareshwar — Mid/Late December** (this is the current/nearest one — today is Dec 2, 2026, so this is the urgent one)

Behavior:
- Show one at a time, not stacked — if both are eligible, prioritize the nearer date (Ujjain & Omkareshwar) first, then Nepal on a later visit or after the first is dismissed.
- Trigger after a short delay or scroll-depth threshold (not instantly on load) — don't block first paint.
- Each popup: tour name, dates/window, one-line hook, **"Call Now"** and **"WhatsApp Now"** buttons using the real contact numbers (§7), plus a small **"Limited Seats"** urgency note and a dismiss (×).
- Use `localStorage` to avoid re-showing the same popup every single page load in one session — but don't suppress it forever; a sensible cadence (e.g., once per browser session) is fine.
- Also add a small persistent, non-intrusive banner/ribbon (e.g., sticky bottom strip or header ribbon) linking to an "Upcoming Tours" section so the offer isn't lost once the popup is dismissed.
- Keep copy editable in one obvious place (e.g., a small JS config object or clearly marked HTML block) since these dates will go stale and the client will ask for new tours to be swapped in.

---

## 6. Brand Theme (derived from the fleet livery — do not deviate)

```css
--color-bg:            #FAFAF8;   /* primary surface, off-white — dominant */
--color-surface:       #FFFFFF;   /* cards, elevated panels */
--color-ink:           #14181C;   /* primary text */
--color-ink-muted:     #5A5F63;   /* secondary text */

--color-teal:          #147A85;   /* livery teal — primary interactive accent */
--color-teal-dark:     #0E5A63;
--color-yellow:        #F5C514;   /* livery yellow — CTAs, highlight badges */
--color-purple:        #5B2D91;   /* livery purple — premium accents, badges */
--color-red:           #C41629;   /* "OM SAI" logotype red — sparing use only */

--color-border:        #E7E5E0;
```
- Off-white/white dominates (~60% of surface). Teal = primary interactive color. Yellow = high-energy CTAs ("Call Now", "25+ Years" badge). Purple = premium/package badges, eyebrow text. Red = logo mark + urgent CTAs only, never a large fill.
- One confident display/heading font + one clean body font, max two families.
- Buttons: solid teal primary, yellow secondary/CTA, ghost/outline tertiary. Moderate rounded corners (8–12px) — architectural, not pill-shaped.

---

## 7. Contact Information (every page: header, footer, contact section, both popups)
- Mobile: **9892540251**, **9167083282**
- WhatsApp: **9167083282** — `https://wa.me/919167083282`
- Email: **omsaitravels.laxman@gmail.com**
- Phone numbers are `tel:` links on mobile. A floating WhatsApp button is present site-wide.

---

## 8. Content & Structure

### Services (bus-rental-first ordering, equal visual billing otherwise)
1. Bus Rental — weddings & functions
2. Bus Rental — school/college picnic pickup & drop
3. Bus Ticket Booking *(route info + "call/WhatsApp to book" — no live seat map/checkout)*
4. Car Rental
5. Itinerary Planning
6. Customised Packaged Tours
7. Train Ticket Booking *(enquiry-only)*
8. Flight Ticket Booking *(enquiry-only)*

### Trust/Stats strip
25+ Years in Business · 1,000,000+ Happy Customers · Modern premium fleet · Pan-India tour coverage

### Tour Packages (secondary section)
Ashtavinayak Yatra, Kashmir, Rameshwaram, Tirupati, Kamakhya Temple (Assam), Odisha, Gujarat — Somnath & Dwarka, Varanasi — **plus the two promo tours from §5 called out distinctly as "Upcoming/Limited Seats."**

### Bus Features (fleet section copy + Scroll-World overlay)
Push-back captain seats, individual reading lights, ambient LED cabin lighting, seat-back/overhead TVs, onboard Wi-Fi, CCTV security cameras, per-seat charging/USB ports, curtained windows, ladder/roof access, premium exterior livery finish.

### No-Booking-Backend Rule
Nowhere on the site should a form imply it completes a reservation or payment. Every "Book"-flavored CTA resolves to **Call** or **WhatsApp**. A contact/enquiry form (name, phone, travel dates, route/tour interest) is fine for lead capture — but its submit state must say something like "We'll call you back" / open WhatsApp with a pre-filled message, never "Booking Confirmed."

---

## 9. Skills Mapping (use what's already configured in `.claude/skills/`)
- **`frontend-design`** + **`ui-ux-pro-max`** + **`web-design-guidelines`** → Frontend Designer node, every design decision, not just once upfront.
- **`scroll-world`** → the Scroll-World bus viewer sub-node specifically.
- **`impeccable`** → Frontend Coder node's Verify/Fix/Improve steps — code quality, polish, no sloppy edge cases.

The Version Management node uses whatever git tooling is available in the environment directly — it has no dedicated skill, since it's a mechanical process defined fully by its own loop in §2.

---

## 10. Assets

Provided bus photography (map into `/assets/bus/` with consistent names):
1. `bus-front-34-hero.jpg` 2. `bus-front-straight.jpg` 3. `bus-rear-34-day.jpg` 4. `bus-side-34-1.jpg` 5. `bus-side-34-2.jpg` 6. `bus-side-profile.jpg` 7. `bus-rear-night.jpg` 8. `bus-side-34-3.jpg` 9. `bus-interior-1.jpg` 10. `bus-interior-2.jpg`

`shree-om-sai-bus-collage.jpg` (project root) — composed hero collage, usable as hero banner / OG image and as the Scroll-World sub-node's visual reference for sequencing.

---

## 11. Final Definition of Done (Manager verifies before marking project DONE in `context.md`)
- [ ] Design tokens applied with zero stray hardcoded colors
- [ ] Scroll-World viewer works via wheel, trackpad, and touch; has reduced-motion/no-JS fallback
- [ ] All 10 bus images integrated, correctly ordered
- [ ] Fully responsive 360→1920px, no horizontal scroll, no major CLS
- [ ] No booking-implying forms anywhere; all CTAs resolve to call/WhatsApp
- [ ] Both promo popups work, don't stack, don't block first paint, use real contact info
- [ ] Contact info correct and working (tel:, wa.me, mailto) in header/footer/contact/popups
- [ ] 100% static HTML/CSS/JS, zero build tools, zero external JS deps beyond what's vendored locally
- [ ] `context.md` is current, with a clear "what's left" section (even if empty)
- [ ] Git history is clean, conventional, tagged at each major gate, and in sync with `context.md`'s changelog