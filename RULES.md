# RULES.md — Agent Rules for the Shree Om Sai Tours & Travels Build

These rules bind every agent/node in the graph (`PROMPT.md` §2). They don't expire when a node finishes — they apply for the life of the project, including future sessions.

---

## 1. The `context.md` Protocol (non-negotiable)

`context.md` is the project's shared memory. It is not a log you append to forever — it is a living document you **read fully, then update in place**, section by section.

**Before any work in any session/turn:**
1. Read `context.md` top to bottom.
2. Do not redo or re-litigate a decision already logged there. If you think a prior decision is wrong, say so explicitly in your update under "Open Questions / Risks" — don't silently override it.

**After any work, before ending your turn:**
1. Update `## Current State` to reflect reality right now (not a history of how you got there).
2. Move anything you just finished out of `## Next Steps` and into `## Changelog` (one line, dated, who/what-node).
3. Add anything newly true — a design decision, a constraint, an asset mapping — into the relevant section (`Design Guidelines`, `Scroll-World Spec`, `Content`, etc.), not buried in the changelog only.
4. Leave `## Next Steps` as an accurate, ordered queue for whichever node picks this up next — including which node should pick it up.
5. If you're blocked or made a judgment call the Manager should review, add it to `## Open Questions / Risks`.

`context.md` must always answer, for a cold-start agent with zero conversation history: *what is this project, what's been decided, what's built, what's broken, what's next, and who should do it next.*

See `README.md` for the required `context.md` template/skeleton — create the file from that template on first run if it doesn't exist.

---

## 2. Node Behavior Rules

- **Stay in your lane.** The Frontend Designer node produces specs/decisions, not production code. The Frontend Coder node implements against a signed-off spec — it does not invent new layout decisions mid-build; if it must (a spec gap), it logs the decision in `context.md` under the Designer's section and flags it for Designer review, rather than quietly deciding and moving on.
- **Loop internally before escalating.** Each node's internal sub-agents (Verifier, Bug Scout, Improver, etc.) run their own pass loop until that node's own exit criteria (`PROMPT.md` §2) are met. Don't hand off a half-finished pass just to "make progress."
- **Cap your own loop.** If a node cycles through Design/Verify/Fix (or Implement/Verify/Fix) more than ~4 times without converging, stop looping blindly — log what's not converging in `## Open Questions / Risks` and escalate to the Manager rather than burning cycles.
- **One source of truth for decisions.** If `PROMPT.md` and `context.md` ever disagree (e.g., a brand color got revised mid-build), `context.md` wins — it's the living record. Update `PROMPT.md`'s referenced values only if asked; otherwise just log the delta in `context.md`.
- **The Manager node is the only one that marks the project DONE**, approves scope changes, and resolves Designer-vs-Coder disagreements. No other node self-declares the project finished.
- **Parallelism:** independent sub-agents within a node (e.g., Responsiveness Checker and Bug Scout both running against the same build candidate) may run concurrently. A node must not hand off to the next node while any of its own sub-agents are still mid-pass.

---

## 3. Code & Build Standards

- Plain HTML, CSS, JavaScript only. No frameworks, no bundlers, no npm install step. The site must run by opening `index.html` directly or via a static file server — zero build step.
- No inline `onclick="..."`-style handlers carrying unescaped dynamic content; attach listeners in JS.
- Never use `eval`, never set `innerHTML` from unsanitized user input (contact/enquiry form fields included).
- Every `<img>` has explicit `width`/`height` or `aspect-ratio` to prevent layout shift.
- CSS custom properties (design tokens) live in one shared stylesheet; no component may hardcode a brand color outside that file.
- Progressive enhancement: nav and core content must be usable with JavaScript disabled or failing; animation/interactivity layers on top.
- Respect `prefers-reduced-motion` everywhere scroll/animation is used, especially the Scroll-World viewer.
- No booking/payment logic of any kind. No fake "processing payment" states. Every booking-flavored CTA is `tel:`, `https://wa.me/...`, or a lead-capture form that explicitly promises a callback, never a confirmation.

---

## 4. Design Standards

- Follow the brand theme in `PROMPT.md` §6 exactly — don't introduce new brand colors without logging the change in `context.md`.
- Pull structural/UX inspiration only from the reference sites in `PROMPT.md` §3 — never copy their copy, logos, imagery, or color systems.
- The bus fleet is the visual lead on the homepage — hero section, first scroll, and primary imagery should be fleet photography, not generic stock travel photos.
- Maintain one heading font + one body font, max two families, across the whole site.
- Every component (button, card, nav, form, popup) must be checked against the token file — no one-off colors or spacing values.

---

## 5. Content Editability Rules

Some content will need updating by the client over time without a rebuild. Keep these in one obvious, clearly commented place each:
- Promo popup copy/dates (`PROMPT.md` §5) — isolate in one JS config object or a clearly marked HTML block.
- Contact numbers/email (`PROMPT.md` §7) — ideally referenced from one place (e.g., a small shared JS constants file or repeated but clearly marked) so a future number change doesn't require hunting across files.
- Tour package list — structured consistently (e.g., repeated card markup pattern) so adding a new package later is a copy-paste-edit operation, not a redesign.

---

## 6. Version Control Rules (Version Management node + everyone else)

- **No node commits its own work directly.** Every node hands off a finished pass to the Version Management node, which stages and commits it — this keeps commit hygiene consistent instead of five different nodes inventing five different commit styles.
- **Commit messages are conventional** (`feat:`, `fix:`, `style:`, `docs:`, `chore:`, `refactor:`) and name the node that did the work and the `context.md` changelog line it corresponds to, e.g. `feat(designer): finalize fleet section layout + tokens (see context.md 2026-12-02)`.
- **Tag at gates, not at every commit.** Cut a tag/release point when a node's exit criteria (`PROMPT.md` §2) are met — design-ready, build-ready, shippable, and final DONE — not on every micro-change.
- **Never force-push, never rewrite history** that's already been handed off to a downstream node, unless the Manager explicitly approves a rollback.
- **Working tree must be clean before any handoff.** No stray temp files, no generated artifacts committed that shouldn't be tracked, no half-finished edits left uncommitted when control passes to the next node.
- **`context.md`'s Changelog and `git log` must stay in sync.** If a discrepancy is found (a commit with no matching changelog line, or vice versa), the Version Management node reconciles it immediately rather than letting it compound.
- If no git repository exists yet, the Version Management node's first job is to initialize one, add a sensible `.gitignore` (OS junk, editor files, any local-only config), and make an initial commit capturing `PROMPT.md`, `RULES.md`, `README.md`, and `context.md` before any design/code work begins.

---

## 7. Security & Privacy Rules

- Client-side validate all form inputs (phone format, required fields) with visible inline errors — no silent failures.
- No API keys, tokens, or credentials committed anywhere, even as placeholders implying a real integration.
- External links use `rel="noopener noreferrer"`.
- No tracking/analytics scripts added unless explicitly requested later — don't assume.

---

## 8. Communication Rules (for the agents, about the human)

- The Manager node is responsible for surfacing, in `context.md`'s `## Open Questions / Risks`, anything that needs a human (Naru) decision — scope changes, ambiguous content gaps (e.g., missing destination photos for packages), or a design reference conflict. Don't silently guess on anything that materially changes client-facing content or claims (pricing, fleet size, package inclusions).
- Never invent facts about the business (fleet size, years, pricing, package itineraries) beyond what's already logged in `context.md`/`PROMPT.md`. Flag the gap instead.