# Reshapers Design System

Reshapers is an organizational change consultancy based in Curaçao. We help leaders, teams and communities **Thrive Through Change** — working across three service lines that each get their own color language inside a unified brand.

> **Tagline:** Thrive Through Change
> **Archetype:** The Catalyst — transformation & growth
> **HQ:** Curaçao (Dutch Caribbean). Currency used is **XCG** (Cg) as of 31 March 2025. Any legacy reference to ANG should be treated as XCG.

---

## 1. What's in the company

Three service lines, one parent brand:

| Line | What it covers | Gradient | Swatches |
|---|---|---|---|
| **Transformation** | Strategy, culture, organizational change, diagnostics | Magenta → Teal | `#CE03FB → #41C7C8` |
| **Marketing & Communications** | Brand, content, campaigns, multimedia | Blue → Green | `#0834EF → #5BC645` |
| **Team Building** | Retreats, Catalyst activities, team experiences | Yellow → Red-orange | `#FFE002 → #FF4F03` |
| **Reshapers (parent)** | Company-wide, mixed, default | Purple → Rose | `#614C9E → #A74088` |

Sub-programs/products seen in the codebase: Blue Wave Go, ECD Certification / Leadership / Stakeholder / Courses, Cultural Transformation Tools, Creative Catalyst, Retreats, Workshops, FORCES (external).

---

## 2. Sources this system was built from

Store these even though the reader may not have access.

- **Live marketing site:** https://reshapers.co (referenced by footer + FORCES subdomain)
- **Codebase:** GitHub `dcojr/reshapers-web` @ `conflict_170426_1447` — React + Tailwind + shadcn, with:
  - `design_guidelines.json` (authoritative JSON for type + components)
  - `frontend/src/index.css` (fonts, animation library, prose styles)
  - `frontend/tailwind.config.js` (brand colors + animations)
  - `frontend/src/pages/Home.jsx` + `components/layout/{Navbar,Footer}.jsx` for marketing layout
  - `frontend/src/components/ui/*` — 60+ shadcn components
- **Logo + brand uploads** in `uploads/` (kept, curated copies live in `assets/`)
- **User-provided brand guidance** (the authoritative color / type overrides)

Where this system **diverges from the JSON** in the repo: the repo's `design_guidelines.json` used a single purple/pink brand gradient and Outfit + Plus Jakarta Sans. The **user's brand guidance overrides that** with (a) four service-line gradients, and (b) Cal Sans + Poppins (no serif). The production CSS (`frontend/src/index.css`) already loads Cal Sans + Poppins, so this system matches the actually-shipped code, not the stale JSON.

---

## 3. Quick index — what's in this folder

```
README.md                   ← you are here
SKILL.md                    ← cross-compatible Agent Skill shell
colors_and_type.css         ← CSS variables + semantic classes (the tokens)
assets/
  logos/                    ← wordmark, icon, service-line variants
  brand/                    ← "Thrive Through Change" mark, hero imagery, photos
preview/                    ← static HTML cards that populate the Design System tab
ui_kits/
  web/                      ← Marketing website UI kit (React/JSX components + index.html)
```

All colors, gradients, radii, shadows, type scale and motion tokens live in `colors_and_type.css`. Import that once and everything else composes out of the `.r-*` classes or CSS vars.

---

## 4. Content Fundamentals

**Voice: daring, energetic, progressive.** We sound like a catalyst — not a vendor, not a therapist, not a hype coach.

- **Person:** We speak as **"we"** — confident collective, never "I." We address the client as **"you"** and **"your team / your organization."** Occasional **"we + you" → "let's"** is fine.
- **Casing:** Sentence case for UI and body; Title Case only for proper nouns (service lines, program names like "Blue Wave Go"), and for display headlines when a title-cased treatment aids scanning. Lowercase `data-testid`-style attributes. No ALL CAPS except short eyebrows/labels with letter-spacing.
- **Tense:** Active, present. Verbs do the work: *enable, reshape, shape, build, catalyze, answer, navigate*.
- **Sentence length:** Short and declarative. Fragments are allowed for emphasis. Use em-dashes, not semicolons.
- **Words to use:** *reshape, thrive, catalyst, enable, transform, shape, change, growth, resilience, strengths-based, momentum, spark.*
- **Words to avoid:** *unlock, leverage, synergy, solutions-oriented, best-in-class, cutting-edge, world-class, revolutionize, next-gen,* and any SaaS-y corporate filler. No "journey" unless it's a literal journey.
- **No clichés. No salesy phrasing.** If you wouldn't say it to a peer, don't write it.
- **Strengths-based:** Frame around what the team already has and can build on, not deficits. *"Shape what's next"* not *"Fix what's broken."*
- **Emoji:** Not used in product UI or marketing. Not used in logos or eyebrows. OK sparingly in casual social only — this system uses **none.**
- **Numbers & stats:** Set in large Cal Sans when they are hero numbers (e.g. `01`, `02`, `03` in service-line gradient text). Prefer concrete figures ("15 years," "3 service lines") over vague claims ("many," "leading").
- **Currency:** Curaçao uses **XCG (Cg)** since 31 March 2025. Do not write "ANG" — silently correct to XCG. Format: `XCG 1.250,00` (Dutch) or `Cg 1,250.00` (Caribbean English).

### Voice examples (from the actual site)

- ✅ *"For 15 years, we've helped leaders and organizations answer the questions that define their future."*
- ✅ *"We enable people, organizations and communities to thrive through change."*
- ✅ *"We don't just guide change, we shape it."*
- ✅ *"Ready to reshape?"* (CTA)
- ✅ *"Let's talk."* (CTA)
- ✅ *"Stories & perspectives"* (section label, sentence case)
- ✅ *"How we reshape organizations"* (H2)
- ❌ *"Unlock your team's potential."* — cliché, vague
- ❌ *"Best-in-class change management solutions."* — salesy, empty

Eyebrow labels in uppercase letter-spaced caps: `OUR PURPOSE`, `LATEST INSIGHTS`, `TESTIMONIALS`.

---

## 5. Visual Foundations

### 5.1 Color system — gradient-first, one per piece

- **One gradient per piece. Never mix gradients.** The gradient signals which service line you're in.
- **Gradients go on backgrounds, headers, CTAs, and visual accents only. Never on body text.** Gradient-clipped text is allowed for a single accent heading word.
- **Default is the Brand gradient.** Use Transformation / MarComm / Team Building only when the piece is specifically about that line.
- **White text on gradient. Dark text on white.** Always. The only two cases.
- Neutrals: slate-based ramp (`--ink-50` → `--ink-900`) for everything non-gradient. Surfaces are white (`--white`) or `--ink-50`. Borders are `--ink-200`.

### 5.2 Typography

- **Headings:** Cal Sans (fallback Poppins). Tight tracking `-0.02em`. Weight 500/600/700 — Cal Sans ships as SemiBold.
- **Body:** Poppins OR Inter — pick one per document and stay consistent. Default is Poppins (matches shipped site). Weights 400/500/600.
- **Pull quotes / hero stats / callout phrases:** Cal Sans at large size with tight tracking. **No serif** is used anywhere in this system.
- **Mono:** JetBrains Mono for tags, code, technical data.
- Fluid scale in `colors_and_type.css` — use `.r-display` → `.r-h4`, `.r-body-lg`, `.r-body`, `.r-small`, `.r-micro`, `.r-quote`, `.r-stat`.

### 5.3 Layout

- **Marketing:** "Tetris" / bento grid. Asymmetry is the point — avoid 50/50 splits. Section padding `py-24`/`py-32` (mobile `py-16`). Max width `max-w-7xl` centered.
- **Dashboard:** Left sidebar + sticky topbar + scrollable main. Compact cards on a `--ink-100` background.
- Generous whitespace. Negative margins used deliberately to overlap.

### 5.4 Backgrounds

- **Marketing hero:** animated **Liquid Gradient Wave** — 3–4 stacked morphing blobs in the chosen service-line gradient, behind the hero text. Blurred (`filter: blur(80px)`), slow morph (8–22s ease-in-out).
- **Section backgrounds:** mostly clean white; occasional `--ink-50` for secondary; full-bleed gradient for feature/CTA sections.
- **No repeating patterns or textures.** No grain. Backgrounds are either solid, a subtle surface tint, or a gradient.
- **Imagery** is warm-to-cool purple-lit (see `assets/brand/people-grid-hero.png`) — authentic people, candid, high brightness, natural light. Avoid staged "shaking hands" stock.

### 5.5 Motion

- **Easing:** custom ease-out `cubic-bezier(0.22, 1, 0.36, 1)` for entrances; in-out `cubic-bezier(0.65, 0, 0.35, 1)` for loops.
- **Entrances:** fade + translateY 20–30px, duration 500–600ms, staggered 100ms.
- **Hover lift:** cards and buttons translate Y by −4px to −8px, spring.
- **Button hover:** scale 1.05 + subtle shine sweep.
- **Respect `prefers-reduced-motion`.**
- **No bouncy overshoot** except the small check/scale-in (`cubic-bezier(0.34, 1.56, 0.64, 1)`) reserved for success states.

### 5.6 Interactive states

- **Hover (buttons/CTAs):** opacity 0.9 + scale 1.05 on primary; background tint + color shift on ghost.
- **Hover (cards):** lift −4/−8px, shadow grows from `--shadow-md` to `--shadow-lg`.
- **Hover (links):** animated underline sweep left→right (2px, gradient-brand).
- **Press:** no shrink — these are premium/marketing, not mobile-native. On forms and icon buttons, opacity 0.8.
- **Focus:** 3px ring `color-mix(in oklab, --brand-purple 35%, transparent)` at `--radius-md`.

### 5.7 Shape

- **Radii:** buttons are **pill** (`999px`); inputs `--radius-md` (12px); dashboard cards `--radius-lg` (16px); marketing cards `--radius-xl` (24px); heroes `--radius-2xl` (32px).
- **Borders:** default `1px solid --ink-200`. On dark: `1px solid rgba(255,255,255,0.18)`.
- **Shadows:** soft and diffuse, never hard. See `--shadow-xs/sm/md/lg/xl`. Avoid drop shadows on dashboard — use `--shadow-sm` there.

### 5.8 Transparency & blur

- **Glassmorphism** used deliberately: floating navbar and badges sit on `backdrop-filter: blur(18px)` with `rgba(255,255,255,0.8–0.95)`.
- On dark/gradient surfaces, `rgba(255,255,255,0.1–0.2)` + blur for pill badges.
- Don't blur content regions — only chrome (nav, chips, overlays).

### 5.9 Protection capsules

Reshapers UI uses **pill badges** — never left-border callouts. Eyebrow labels are small pill chips with a tinted background (e.g. `bg-violet-100 text-violet-700`). This is the only approved "callout" shape.

---

## 6. Iconography

- **Primary set: Lucide** (loaded from CDN `https://unpkg.com/lucide@latest`). The production React code imports directly from `lucide-react`. All UI icons — arrows, chevrons, close, menu, volume, play — come from Lucide. Stroke width 2, standard.
- **Service-line glyphs inside UI copy** (not logos):
  - Transformation → `Sparkles`
  - Marketing & Communications → `Megaphone`
  - Team Building → `Users`
  These three specific mappings are established in the codebase (`solutionsSubmenu` in Navbar, `iconMap` in Home). Keep them.
- **No icon font, no custom SVG sprite.** If an icon isn't in Lucide, it probably shouldn't be here.
- **No emoji** anywhere in the product UI.
- **No unicode glyphs as icons.** The only non-Lucide mark used in product copy is an occasional `→` (ASCII) inside "View All Solutions →" links.
- **Logo R-mark** is the only hand-crafted glyph and is treated as branding, not an icon. It has **service-line variants** (the triangle in the lower-left shifts gradient). See `assets/logos/`:
  - `reshapers-icon-brand.png` — default (purple→rose triangle)
  - `reshapers-icon-transformation.png` — magenta→teal
  - `reshapers-icon-marcomm.png` — blue→green
  - `reshapers-icon-teambuilding.png` — yellow→orange
  - `reshapers-icon-multimedia.png` — dark teal (subset of MarComm)

**Substitution flag:** the site code uses `lucide-react`. We link the equivalent Lucide CDN. This is a direct equivalent, not a substitute.

**Imagery conventions:** authentic, candid, diverse, high-brightness. Warm purple-magenta lighting in studio portraits (see `assets/brand/people-grid-hero.png`). Candid documentary-style photos for team/retreat contexts (`assets/brand/team-collab-photo.jpg`).

---

## 7. Logo & identity rules

- **R-mark icon** always has a gradient triangle in the lower-left — this is the distinctive element. Never remove it; never flatten it to a solid color.
- **Wordmark** (`reshapers-wordmark-black.png` / `-white.png`) includes the R-mark at left. Minimum height **32px** on screen, **10mm** in print.
- **Clearspace:** at least the height of the R-triangle on all four sides.
- **Light backgrounds** → black wordmark. **Dark or gradient backgrounds** → white wordmark. **Imagery** → wordmark over a solid `#0B0B12` plate (`reshapers-icon-on-dark.png`).
- **Don't:** recolor the R, tilt it, add effects, place on a busy background without a plate, or pair two service-line triangle variants in one composition.
- "Thrive Through Change" tagline (`assets/brand/thrive-through-change-*.png`) is set in a rounded humanist grotesque — use it as a raster asset, don't retype.

---

## 8. Caveats & known substitutions

- **Cal Sans ships as SemiBold only** from the CDN font file. Any "regular" or "bold" heading weight is rendered by the same file — style variation comes from size, not weight.
- `.ai`, `.eps`, `.psd`, `.pdf` and `.HEIC` source files from `uploads/` are preserved there but not directly usable on the web — the `.png` equivalents in `assets/logos/` are what should be referenced.
- The SVG logo files in `uploads/` are **raster-in-wrapper** (an `<image>` tag inside `<svg>`), not true vector. Treat them as PNGs.
- `edge_display.zip` and `Reshapers Logo Files.zip` were not unpacked into the uploads tree.

---

## 9. Index — what's in this project

Root files
- `README.md` — this file.
- `SKILL.md` — Agent Skill frontmatter so this folder is drop-in for Claude Code.
- `colors_and_type.css` — source of truth for tokens + `.r-*` semantic classes.

Assets
- `assets/logos/` — Reshapers wordmark (black/white/on-dark) and four service-line R-marks as PNG.
- `assets/brand/` — tagline lockups and hero imagery (studio grid + candid team shot).
- `uploads/` — original user uploads preserved as-is.

Preview (Design System tab cards)
- `preview/color-brand.html` · `preview/color-transformation.html` · `preview/color-marcomm.html` · `preview/color-teambuilding.html` · `preview/color-neutrals.html`
- `preview/type-display.html` · `preview/type-body.html` · `preview/type-quote.html` · `preview/type-scale.html`

UI Kits
- `ui_kits/website/index.html` — marketing website (Home, Solutions, How-we-work, Insights, Contact)
- `ui_kits/deck/index.html` — slide deck kit (title, section divider, content, split, stats, quote, thank-you) on `<deck-stage>` at 1920×1080
- `preview/spacing.html` · `preview/radii-shadows.html` · `preview/motion.html`
- `preview/buttons.html` · `preview/pill-badges.html` · `preview/form-inputs.html` · `preview/cards.html` · `preview/testimonial.html` · `preview/service-tiles.html` · `preview/navbar.html` · `preview/hero-liquid.html`
- `preview/logo-wordmark.html` · `preview/logo-service-icons.html` · `preview/tagline.html` · `preview/icons-lucide.html` · `preview/imagery.html` · `preview/voice.html`

UI kits
- `ui_kits/website/` — React recreation of the marketing site. Open `ui_kits/website/index.html` for a 4-route click-through (Home / Solutions / Insights / Contact). See that folder's own README for component breakdown.
