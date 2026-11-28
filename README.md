# Healing Travel

Outdoor camping & adventure travel landing page built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **coss ui** (`@base-ui/react`), **Aeonik** local typography, and **MVVM + SOLID** architecture.

![Healing Travel Preview](https://github.com/nuhptr/travel-website-uiux/assets/50306963/3ce19acf-464e-48f3-a506-492a6a719c98)

## Architecture

```text
src/
├── models/       # Immutable readonly domain contracts (travel.model.ts) & dataset (travel.data.ts)
├── viewmodels/   # Presentation ViewModel (travel.viewmodel.ts) & client hooks (interactive.hooks.ts)
├── views/
│   ├── layouts/     # Shared shell (MainLayout.tsx)
│   ├── components/  # Shared UI (ActionButton, BrandLogo) & coss ui primitives (ui/)
│   └── sections/    # Domain page sections (Navbar, Hero, Camp, Guide, Features, GetApp, Footer)
├── styles/       # Minimal 2-file Tailwind CSS v4 split (globals.css, utilities.css)
└── app/          # Thin Next.js App Router composition root & Aeonik local fonts
```

## Getting Started

```bash
bun install
bun run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build static production export
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checks
- `npm run format` — Format codebase with Prettier
- `npm run format:check` — Verify Prettier formatting
