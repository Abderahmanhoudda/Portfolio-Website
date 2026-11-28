# Abde-Rahman Portfolio — Design System & Architecture

> This file documents the identity and architecture that are actually shipped.
> It was generated with ui-ux-pro-max guidance, then adapted to a distinct
> midnight editorial technology direction. It does not copy TaskFlow's glass
> dashboard or ShopSphere's warm editorial identity.

## Product

A single-page developer portfolio presenting verified skills, four real
projects, a dated-free learning journey, and direct social contact links.
All claims are backed by the linked project repositories or local project
documentation. No employment, clients, certificates or live demos are claimed.

## Design dials

- Variance: 6/10 — balanced, modern
- Motion: 3/10 — subtle, 180–420ms transitions only
- Density: 4/10 — generous spacing with compact data rows

## Color tokens

Source: `src/styles/tokens.css`.

| Role | Hex | Token |
|---|---|---|
| Canvas | `#080b14` | `--bg` |
| Soft canvas | `#0b1020` | `--bg-soft` |
| Surface | `#111829` | `--surface` |
| Surface alt | `#151e33` | `--surface-2` |
| Border | `#24304a` | `--border` |
| Border strong | `#344260` | `--border-strong` |
| Text | `#f8fafc` | `--text` |
| Muted | `#9aa8bd` | `--muted` |
| Accent blue | `#4f8cff` | `--accent` |
| Accent violet | `#8b5cf6` | `--accent-2` |
| Positive | `#34d399` | `--success` |
| Focus | `#93c5fd` | `--focus` |

The background uses two very subtle radial ambient fields; no heavy gradient
surfaces. Text contrast is kept at or above 4.5:1 for normal text.

## Typography

- Display: **Space Grotesk** (`--font-display`)
- Body: **Inter** (`--font-sans`)
- Labels and metadata: **JetBrains Mono** (`--font-mono`)
- Base: 16px / 1.65. Headings use tight letter-spacing.
- Google Fonts are loaded in `index.html`; system fallbacks work offline.

## Spacing, shape, motion

- Spacing: `--sp-1` 4px → `--sp-9` 96px.
- Radii: 8 / 14 / 20 / 28px.
- Shadows: `--shadow-sm`, `--shadow-md` — restrained, never glowing.
- Motion: `--speed: 220ms`, `--ease: cubic-bezier(0.2, 0.7, 0.3, 1)`.
- `prefers-reduced-motion` disables transitions and smooth scrolling.

## Component patterns

- **Header** — sticky monogram + name, five text nav links, icon social links,
  and a mobile menu with `aria-expanded` / `aria-controls` and Escape close.
- **Hero** — name, role, authentic intro, two CTAs, social links, and a
  decorative orbit of technology labels. No fabricated terminal output or stats.
- **Skills** — five cards with local stroke icons and plain technology chips.
  No percentages or expert-level claims.
- **Project cards** — real screenshot, status badge, stack chips, feature list,
  honest note where needed, and repository link only when published.
- **Journey** — ordered five-step list without invented dates.
- **Contact** — two direct social cards and an honest note explaining why no
  form is present. No email address is invented.
- **Footer** — name/role, navigation, social links and dynamically generated year.

## Accessibility

- Skip link to `#main`; `main` has `tabIndex={-1}`.
- Visible `:focus-visible` outline; no focus styles removed.
- Semantic headings; one `h1`, section headings at `h2`, card titles at `h3`.
- Icon-only links have accessible names; text links rely on their visible text.
- External links open with `rel="noreferrer"` and announce "(opens in a new tab)"
  through visually hidden text where needed.
- axe-core WCAG 2.0/2.1 A+AA audit passes at 1440px and 375px.

## Anti-patterns

- No fake statistics, testimonials, logos, certificates or employment history.
- No live demo links for local/unpublished projects.
- No emoji as icons; all icons are local SVG components.
- No horizontal overflow; grids use `minmax(0, 1fr)` and URLs wrap anywhere.
- No backend or contact form without a real submission endpoint.

---

## Architecture

```
portfolio-website/
├── index.html              SEO + Open Graph metadata
├── public/
│   ├── favicon.svg         AH monogram
│   ├── og-image.webp       Social preview
│   └── projects/           Optimised real screenshots (WebP)
├── src/
│   ├── App.tsx             Page composition + skip link
│   ├── main.tsx            React root
│   ├── data/site.ts        Verified content and project data
│   ├── components/         Header, Hero, About, Skills, Projects,
│   │                       ProjectCard, Journey, Contact, Footer, Icons
│   ├── styles/             tokens, base, layout, components, sections
│   └── setupTests.ts       Vitest setup + IntersectionObserver stub
├── e2e/site.spec.ts        Playwright + axe + responsive checks
├── screenshots/            Real desktop/tablet/mobile captures
├── README.md               Setup, features, verification
└── MASTER.md               This file (copy under design-system/)
```

No React Router is used: the site is a single semantic page with anchor
navigation. No backend is included because no working form endpoint exists.

### Content sourcing

Project data is copied from verified local docs and GitHub repositories:
`taskflow/README.md`, `shopsphere/README.md`, `smartcv-ai/README.md`, and
`ml-insights/README.md`. Screenshots are copied and resized from each project's
own `screenshots/` directory; source projects were not modified.
