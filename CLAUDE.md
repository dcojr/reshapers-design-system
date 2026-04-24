# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A **static design system** for Reshapers — an organizational change consultancy in Curaçao. No build step, no package.json. Everything is plain HTML, CSS, and PNG assets. To preview any component, open the relevant file in a browser.

## Working with this system

**Source of truth:** [`colors_and_type.css`](colors_and_type.css) — all CSS custom properties, gradients, radii, shadows, type scale, and `.r-*` semantic classes live here and nowhere else. Every new HTML file should start with `<link rel="stylesheet" href="../../colors_and_type.css">` (adjust the path).

**Preview cards:** `preview/*.html` — one file per token/component. Read these before creating new components to understand the intended rendering.

**Adding a new component:** create a new `.html` file in `preview/`, link `colors_and_type.css`, and use `.r-*` classes or `var(--...)` tokens rather than hardcoding values.

**UI kit:** `ui_kits/website/index.html` is a static React click-through of the marketing site (Home / Solutions / Insights / Contact). Copy components from there rather than reinventing them.

## Gradient system — the cardinal rule

Four gradients, one per service line. Never mix; never put on body text.

| Line | Gradient | When to use |
|---|---|---|
| **Brand (default)** | `#614C9E → #A74088` | Company-wide, mixed, or unknown context |
| **Transformation** | `#CE03FB → #41C7C8` | Strategy, culture, organizational change |
| **Marketing & Comms** | `#0834EF → #5BC645` | Brand, content, campaigns |
| **Team Building** | `#FFE002 → #FF4F03` | Retreats, offsites, Catalyst activities |

Gradients go on: backgrounds, headers, CTAs, hero sections, gradient-clipped accent text. White text always sits on gradient surfaces; dark text (`--ink-900`) on light surfaces.

## Typography

- **Headings / display:** Cal Sans (ships as SemiBold-only from CDN). Tracking `-0.02em`.
- **Body:** Poppins (default) or Inter — pick one per document and stay consistent.
- **Pull quotes / hero stats:** Cal Sans at large size with tight tracking. No serif anywhere.
- **Mono (tags, code, data):** JetBrains Mono.
- Use semantic classes: `.r-display`, `.r-h1`–`.r-h4`, `.r-body-lg`, `.r-body`, `.r-small`, `.r-micro`, `.r-quote`, `.r-stat`.

## Key shape & interaction tokens

- **Buttons:** pill (`border-radius: 999px`) with `box-shadow: var(--shadow-glow-brand)` on primary.
- **Cards:** `--radius-xl` (24px) for marketing; `--radius-lg` (16px) for dashboard.
- **Hover on cards:** lift `translateY(-4px)` to `(-8px)`, shadow `--shadow-md` → `--shadow-lg`.
- **Hover on links:** animated underline sweep left→right (2px, brand gradient).
- **Glassmorphism:** only on nav and floating badges — `backdrop-filter: blur(18px)` with `rgba(255,255,255,0.8–0.95)`.
- Always include `prefers-reduced-motion` fallback for any animation.

## Icons

Lucide only (`lucide-react` in React; CDN `https://unpkg.com/lucide@latest` in static HTML). Stroke width 2. Service-line mappings: Transformation → `Sparkles`, MarComm → `Megaphone`, Team Building → `Users`. No emoji in product UI.

## Brand voice quick reference

Daring, energetic, progressive. Active verbs, short sentences, sentence case everywhere (Title Case only for proper nouns and display headlines).

**Use:** *reshape, thrive, catalyst, enable, transform, shape.*
**Avoid:** *unlock, leverage, synergy, solutions-oriented, best-in-class, revolutionize.*

Currency: **XCG (Cg)** since 31 March 2025 — correct any `ANG` reference silently.

## Skill

[SKILL.md](SKILL.md) makes this folder a drop-in Claude Code skill (`reshapers-design`). When invoked as a skill, read README.md, follow SKILL.md instructions, and treat CLAUDE.md as additional context.
