# Shree Om Sai Tours & Travels — Website Build

A static, plain HTML/CSS/JS marketing site for a 25+ year old Maharashtra bus-rental, ticketing, and tour-packages operator. Bus fleet is the visual hero; tour packages are secondary. No backend, no checkout — every booking CTA resolves to call/WhatsApp.

## Files in this spec

| File | Purpose |
|---|---|
| `PROMPT.md` | The full build brief: mission, agent graph, design refs, Scroll-World spec, popups, brand theme, content, assets, Definition of Done. **Read this first.** |
| `RULES.md` | Binding rules every agent/node follows for the life of the project — the `context.md` protocol, code/design standards, security rules. |
| `context.md` | **Created by the agents on first run** (template below) — the single living record of decisions made, current state, and what's next. This is what every agent reads first and updates last, every single time, across sessions. |
| `shree-om-sai-bus-collage.jpg` | Reference collage of the fleet photography (10 angles), used for the Scroll-World viewer sequencing and as a hero/OG image candidate. |

## How this build runs

Work is done by a small **graph of agents**, not a flat to-do list — see `PROMPT.md` §2 for the full diagram. In short:

```
Manager → Frontend Designer (design/verify/responsive/bugs/improve loop)
        → Frontend Coder (implement/verify/fix/improve loop, with a
          dedicated Scroll-World sub-loop)
        → QA/Security/Responsiveness Sentinel
        → back to Manager for final sign-off (or feedback edge back
          to Coder or Designer if something fails)
```

A **Version Management node** sits alongside this flow as a side-loop: every node routes its finished pass through it (diff review → stage → commit → tag-on-milestone → verify clean tree) before the next node starts work, so progress is always committed and `context.md`'s changelog never drifts from the actual git history.

Every node reads `context.md` before acting and updates it before stopping. `context.md` — not this README or `PROMPT.md` — is the authoritative record of what's actually been decided and built, since it changes as the project progresses and this file doesn't.

## Running the site

No build step. Open `index.html` directly in a browser, or serve the project folder with any static file server (e.g., `python3 -m http.server`).

## Skills in use

- `frontend-design`, `ui-ux-pro-max`, `web-design-guidelines` — design decisions throughout
- `scroll-world` — the pinned-scroll bus viewer
- `impeccable` — code verification/polish passes

---

## `context.md` Template

Create `context.md` at the project root on first run, seeded with this structure. Keep every section current — this is not an append-only log except for `## Changelog`.

```markdown
# context.md — Shree Om Sai Tours & Travels Website

Last updated: <date> by <node/agent name>

## Project Summary
One paragraph: what this site is, who it's for, current overall status
(e.g., "Design phase in progress" / "Build 80% complete, Scroll-World
pending QA").

## Current State
- Pages/sections that exist and their status (not started / designed /
  built / QA-passed)
- What's actually working right now if someone opened the site today

## Design Guidelines
- Finalized tokens (colors, type, spacing) — or "see PROMPT.md §6,
  unchanged" if nothing has deviated
- Any design decisions made beyond what PROMPT.md specifies (layout
  choices, component patterns, decisions made to fill a spec gap)

## Scroll-World Spec (bus viewer)
- Current implementation approach and status
- Known issues / browser quirks found during build
- Fallback behavior status (reduced-motion, no-JS, touch)

## Content Status
- Which real content is in place vs. placeholder (tour package copy,
  popup dates/copy, contact info placement)
- Anything waiting on the client (e.g., missing destination photos)

## Open Questions / Risks
- Anything a node was unsure about, any assumption made that should be
  reviewed, any Designer-vs-Coder disagreement awaiting Manager call

## Next Steps
Ordered queue, each with which node/agent should pick it up next.
1. ...
2. ...

## Changelog
(One line per commit the Version Management node makes — keep this in sync
with `git log`; see RULES.md §6.)
- <date> — <node> — one-line summary of what changed — commit <short-sha>
- <date> — <node> — one-line summary of what changed — commit <short-sha>
```