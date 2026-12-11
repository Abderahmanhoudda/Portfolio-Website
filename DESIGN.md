---
version: alpha
name: Abde-Rahman Portfolio
description: Midnight architectural editorial design system for a full-stack and AI/ML developer portfolio.
colors:
  primary: "#38bdf8"
  background: "#090c12"
  background-soft: "#0e131d"
  surface: "#121824"
  surface-alt: "#182030"
  border: "#1f2937"
  border-strong: "#334155"
  text-primary: "#f4f7fb"
  text-secondary: "#cbd5e1"
  text-muted: "#94a3b8"
  accent: "#38bdf8"
  accent-ink: "#06131f"
  success: "#34d399"
  focus: "#7dd3fc"
typography:
  h1:
    fontFamily: Bricolage Grotesque
    fontSize: 3.75rem
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.03em
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 2.35rem
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.025em
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.015em
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.55
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  2xl: 80px
---

## Overview

**Surface Mode:** Experience + Persuade. A calm, midnight architectural portfolio that brings real built artifacts forward from `y = 0`, keeps chrome restrained, and enforces strict honest documentation with zero fabricated metrics.

## Colors

Rooted in a deep obsidian neutral ramp (`#090c12` canvas, `#121824` primary surface, `#182030` elevated surface) paired with a single crisp sky-cyan accent (`#38bdf8`) for primary actions and active states, plus `#34d399` strictly for verified published status text. All body and muted copy maintains WCAG AA contrast (`>= 4.5:1`).

## Typography

Two families maximum: **Bricolage Grotesque** for display and section headings (`600`–`700`, tight `-0.025em` to `-0.03em` tracking) and **IBM Plex Sans** for body copy, navigation, and metadata with `font-variant-numeric: tabular-nums` instead of a third monospace costume. Minimum font size above the fold is `0.875rem` (`14px`).

## Components & States

- **Header:** Sticky single-line navigation (`Home`, `About`, `Skills`, `Projects`, `Contact`), social links, and an accessible Escape-dismissible mobile drawer.
- **Hero:** Direct editorial framing paired with an interactive featured-artifact preview switcher — zero decorative orbits or KPI strips.
- **Projects:** Balanced 2×2 grid with an accessible category filter (`All`, `Full-Stack`, `AI & ML`), unoccluded screenshots, inline status labels, and a native light-dismiss `<dialog closedby="any">` preview modal.
- **Skills & Journey:** Hairline-divided editorial rows (no pill-cloud clutter or orphan grid slots).
- **States:** Explicit `:hover`, `:focus-visible`, `[aria-selected="true"]`, `[aria-current="page"]`, and `prefers-reduced-motion` handling.
