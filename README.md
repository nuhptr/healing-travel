# Healing Travel

A static-first outdoor camping and trail-guide landing page built with **Astro 7**, **React 19 Islands**, **Tailwind CSS v4**, and **Nano Stores**, architected with **Model–View–Presenter (MVP)** and SOLID principles.

All content sections (`Camp`, `Guide`, `Features`, `GetApp`, and `Footer`) compile to zero-JS HTML/CSS, while interactive UI flows—navigation drawer, member sign-in modal, route telemetry card, and onboarding walkthrough—hydrate selectively as lightweight React islands.

## Architecture Overview

| Directory               | Responsibility                                               | Key Modules                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/`             | Concrete datasets & static repository implementation         | `travel.data.ts`, `navigation.data.ts`, `camp-guide.data.ts`, `hero-features.data.ts`                                                                               |
| `src/models/`           | Immutable domain contracts & repository interfaces           | `travel.model.ts`, `navigation.model.ts`, `camp-guide.model.ts`, `hero-features.model.ts`                                                                           |
| `src/presenters/`       | Presentation mappers & reactive Nano Stores                  | `travel.presenter.ts`, `navigation.presenter.ts`, `hero.presenter.ts`                                                                                               |
| `src/views/layouts/`    | Base HTML document shell & SEO metadata                      | `MainLayout.astro`                                                                                                                                                  |
| `src/views/sections/`   | Zero-JS Astro sections & interactive islands                 | `HeroSection.astro`, `CampSection.astro`, `GuideSection.astro`, `FeaturesSection.astro`, `GetAppSection.astro`, `FooterSection.astro`, `NavbarIsland.tsx`           |
| `src/views/components/` | Reusable UI primitives & accessible Base UI modals           | `BrandLogo.astro`, `ActionLink.astro`, `ActionButton.tsx`, `ModalFrame.tsx`, `MobileDrawer.tsx`, `LoginDialog.tsx`, `WalkthroughDialog.tsx`, `HeroLocationCard.tsx` |
| `src/styles/`           | Tailwind CSS v4 tokens, local Aeonik `@font-face`, utilities | `globals.css`, `fonts.css`, `utilities.css`                                                                                                                         |
| `src/pages/`            | Thin composition root binding Presenter to Views             | `index.astro`                                                                                                                                                       |

## Prerequisites

- **Node.js** `>= 26.0.0`
- **Bun** `>= 1.3`

## Commands

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Run Astro & TypeScript diagnostics
bun run check

# Build static production site
bun run build

# Preview production build locally
bun run preview

# Check or apply Prettier formatting
bun run format:check
bun run format

# Audit dependencies
bun run security:audit
```

## Configuration & Security

- **Environment Schema**: Defined in `.env.schema` using [Varlock](https://varlock.dev). Keep local overrides in `.env` (gitignored).
- **Security Headers & Crawlers**: OWASP HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `vercel.json`, and AI scraper disallow rules are declared in `public/robots.txt`.
