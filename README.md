# Abde-Rahman Houdda — Developer Portfolio

A complete, responsive developer portfolio built with React, TypeScript and Vite. It presents verified skills, four real projects, an honest learning journey, and direct social links — with no invented employment, statistics, certifications or live demos.

## Screenshots

Real screenshots captured from the running site:

| File | Viewport | Content |
|------|----------|---------|
| [`01-desktop.png`](screenshots/01-desktop.png) | 1440×900 | Full desktop page |
| [`02-tablet.png`](screenshots/02-tablet.png) | 768×1024 | Responsive tablet layout |
| [`03-mobile.png`](screenshots/03-mobile.png) | 375×812 | Mobile layout |

## Sections

- **Navigation** — AH monogram, Home / About / Skills / Projects / Contact, active section state, responsive mobile menu with Escape support.
- **Hero** — name, real role, concise introduction, View Projects and Contact Me CTAs, GitHub and LinkedIn links, and a decorative technology orbit. No fabricated terminal output or statistics.
- **About** — an honest summary of full-stack work, Python/ML interests, and learning through implementation and testing.
- **Skills** — Frontend, Backend, Databases, AI & Machine Learning, and Tools & Workflow. No proficiency percentages.
- **Projects** — four cards with real screenshots, stack, features, status and repository links where published.
- **Learning Journey** — five stages without invented dates.
- **Contact** — direct GitHub and LinkedIn links. No contact form because no verified submission endpoint exists.
- **Footer** — name, role, navigation, social links, and a dynamically generated copyright year.

## Projects shown

| Project | Status | Source |
|---|---|---|
| TaskFlow | Published | [GitHub](https://github.com/Abderahmanhoudda/TaskFlow) |
| ShopSphere | Published | [GitHub](https://github.com/Abderahmanhoudda/ShopSphere) |
| SmartCV AI | Local MVP — unpublished | Local project documentation |
| ML Insights | Published | [GitHub](https://github.com/Abderahmanhoudda/ML-Insights) |

Highlighted verified details:

- TaskFlow: React, TypeScript, Vite, Node.js, Express, SQLite; 97 tests in its published report.
- ShopSphere: React 19, TypeScript, Express 5, SQLite; demo checkout with no real payments.
- SmartCV AI: React, TypeScript, FastAPI, SQLite; rule-based NLP, optional local Tesseract OCR, not an LLM.
- ML Insights: Python, pandas, NumPy, scikit-learn, Streamlit; UCI Bank Marketing; Random Forest ROC-AUC 0.800 on the documented split; 16 passing tests.

## Stack

| Layer | Choice |
|---|---|
| UI | React 19, TypeScript, Vite 8 |
| Routing | Anchor links; React Router not needed |
| Styling | Modern CSS with reusable design tokens |
| Icons | Local SVG components; no icon dependency |
| Testing | Vitest + React Testing Library, Playwright, axe-core |
| Quality | oxlint, TypeScript strict mode, production build |

## Design system

The shipped identity, tokens, component patterns, accessibility rules and architecture are documented in [`MASTER.md`](MASTER.md) and in [`design-system/abde-rahman-portfolio/MASTER.md`](design-system/abde-rahman-portfolio/MASTER.md).

It is a distinct midnight editorial technology design: deep navy/charcoal base, electric blue and violet accents, Space Grotesk headings, Inter body text, JetBrains Mono labels, subtle ambient light, and restrained motion.

## Installation

Requires Node.js 20.19+ (tested on Node 26).

```bash
cd portfolio-website
npm install
```

## Run locally

```bash
npm run dev          # http://localhost:5176
npm run preview      # production preview on http://localhost:4175
```

## Checks

```bash
npm test             # Vitest component tests
npm run lint         # oxlint
npm run build        # TypeScript + Vite production build
npm run test:e2e     # Playwright: navigation, links, responsive, axe, screenshots
```

## Verification status

| Check | Result |
|---|---|
| Vitest | **6 passed** (1 file) |
| Playwright E2E | **5 passed** |
| axe-core | **0 violations** at 1440px and 375px |
| Lint | exit **0**, no warnings |
| Production build | successful |
| Responsive | no horizontal overflow at 1440 / 768 / 375 |
| Console | no errors |

## Assets

Project screenshots were copied and resized from the source projects' own `screenshots/` directories into `public/projects/` as WebP. Source projects were not modified. The favicon and Open Graph image were generated locally. No external image hotlinks are used.

## Known limitations

- No contact form: only social links are provided because no real endpoint exists.
- SmartCV AI is local and unpublished; no demo URL is shown.
- No backend or analytics; the site is static and deployable to any static host.
- No license file is included because none was requested.
- The Vercel alias `portfolio-website-abderahman-houdda.vercel.app` is currently protected by SSO; use the public URL below.

## Git and deployment

- Repository: [Abderahmanhoudda/Portfolio-Website](https://github.com/Abderahmanhoudda/Portfolio-Website)
- Production branch: `main`
- Public deployment: [https://portfolio-website-five-blush-74.vercel.app](https://portfolio-website-five-blush-74.vercel.app)
- Hosting: Vercel Hobby (free)
- Automatic deployments from `main` are enabled.
