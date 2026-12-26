# Healing Travel — Agent Guidance

## Architecture (MVP + SOLID)

This project is an **Astro 7 + React 19 Islands + Tailwind CSS v4** static web application structured with **MVP (Model–View–Presenter)** and strict SOLID boundaries.

```text
src/
├── data/         # Concrete datasets (`*.data.ts`) & static repository implementation
├── lib/          # Pure utility helpers (`class-names.ts`)
├── models/       # Immutable domain contracts & repository interfaces (`*.model.ts`)
├── presenters/   # Presentation mappers (`travel.presenter.ts`) & Nano Store reactive presenters
├── styles/       # Tailwind CSS v4 tokens (`globals.css`), fonts (`fonts.css`), utilities (`utilities.css`)
├── views/
│   ├── layouts/     # Base HTML shell (`MainLayout.astro`)
│   ├── components/  # Static Astro UI & focused React island dialogs/cards
│   └── sections/    # Zero-JS Astro sections & thin React island sections
└── pages/        # Thin composition root (`index.astro`) wiring Presenter to Views
```

### Layer Contracts

- **Models (`@models/*`)**: Pure TypeScript domain interfaces and repository contracts (`ITravelSiteRepository`).
- **Data (`@data/*`)**: Concrete immutable datasets and `StaticTravelSiteRepository` implementing `ITravelSiteRepository` (DIP).
- **Presenters (`@presenters/*`)**: `TravelPresenter` transforms repository data into narrow, view-ready presentation slices (ISP) and resolves visual mappings (OCP). Reactive islands subscribe to `$navigationStore` and `$heroStore` via `useNavigationPresenter()` and `useHeroPresenter()`.
- **Views (`@views/*`)**: Passive Astro templates and React islands. Zero hardcoded domain datasets in views; interactive hydration is scoped strictly to `NavbarIsland`, `HeroActionsIsland`, and `HeroLocationCard`.

## Coding Standards

- **File Length**: Keep every hand-written source file `<= 100` lines (strict ceiling `< 120` lines).
- **Naming**: Never use single-character or abbreviated variable/parameter names. Always use full descriptive identifiers.
- **Documentation**: Add `/** ... */` JSDoc comments explaining the use-case on every exported interface, class, method, function, component, and Astro frontmatter.
- **Styling**: Use Tailwind CSS v4 canonical utility classes (`size-*`, `shrink-0`, semantic tokens in `@theme inline`).
- **Environment & Security**: Manage environment variables via `varlock` (`.env.schema`). Keep OWASP headers in `vercel.json` and AI crawler disallow rules in `public/robots.txt`.

## Verification Commands

Use **Bun** as the package manager:

- `bun run dev` — start local Astro dev server
- `bun run check` — run `astro check && tsc --noEmit`
- `bun run build` — build static output to `dist/`
- `bun run preview` — preview production build locally
- `bun run format` / `bun run format:check` — format or check with Prettier
- `bun run security:audit` — run `bun audit`
