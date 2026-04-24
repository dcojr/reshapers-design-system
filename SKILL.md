---
name: reshapers-design
description: Use this skill to generate well-branded interfaces and assets for Reshapers (organizational change consultancy, Curaçao), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, landing pages, decks, social posts), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and read the rules here to become an expert in designing with the Reshapers brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask 4–8 short questions (audience, surface, service line, tone, length, fidelity, assets), and act as an expert designer who outputs HTML artifacts **or** production code depending on the need.

## The rules you must always follow

**Gradient system — never mix, never on body text.**
- Brand gradient `#614C9E → #A74088` (purple → rose) is the DEFAULT. Use it for anything company-wide, mixed-service, or when in doubt.
- Transformation `#CE03FB → #41C7C8` (magenta → teal) — strategy, culture, change.
- Marketing & Communications `#0834EF → #5BC645` (blue → green) — brand, content, comms.
- Team Building `#FFE002 → #FF4F03` (yellow → red-orange) — retreats, offsites, Catalyst.
- One gradient per piece. Gradients go on backgrounds, headers, and visual accents only.

**Typography is fixed.**
- Cal Sans — all headings / display.
- Poppins (or Inter) — body. Pick one per document.
- Georgia — pull quotes, hero stats, callout phrases only.

**Contrast rules.**
- White text on gradient backgrounds, always.
- Dark text (`--fg-primary` / ink-900) on light backgrounds, always.

**Tone.** Daring, energetic, progressive. Direct, practical, strengths-based. No vague or salesy phrasing. No clichés ("unlock", "synergize", "revolutionize").

**Regional.** Based in Curaçao; audience is Dutch Caribbean and beyond. Currency is **XCG** (Curaçao Guilder) since 31 March 2025 — any reference to ANG should be treated as XCG.

## Files in this skill

- `README.md` — full brand notes, visual foundations, iconography, voice.
- `colors_and_type.css` — source-of-truth CSS vars + `.r-*` semantic classes.
- `assets/logos/` — PNG logos (wordmark + service-line R marks). Prefer these over hand-drawn SVGs.
- `assets/brand/` — tagline lockups + imagery.
- `preview/` — one small HTML file per token / component — reference them to see the intended look.
- `ui_kits/website/` — React component recreation of the marketing site. Copy components, don't reinvent.

## Default recipe for a new HTML artifact

1. `<link rel="stylesheet" href="colors_and_type.css">`.
2. Use `.r-h1` / `.r-body` / `.r-quote` instead of re-declaring fonts.
3. For the hero, default to the brand gradient; switch only if the piece is clearly about one service line.
4. Icons: use Lucide (stroke-2). Copy the SVG paths from `preview/icons-lucide.html` if offline.
5. Buttons are pill-shaped, with `box-shadow: var(--shadow-glow-brand)` on the primary.
6. Cards are `border-radius: var(--radius-xl)` (24px) for marketing, `--radius-lg` (16px) for dashboard.
7. Keep copy short. Let type and gradient do the heavy lifting.
