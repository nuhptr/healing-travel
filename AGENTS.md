# Project Rules (`healing-travel`)

## 1. Architecture & Foldering (MVVM + SOLID)

- Follow the standard `src/` MVVM foldering used in `hoo-wallet` and `nike-storefront`, keeping files consolidated and free of over-fragmentation:
    - `src/models/` — Consolidated immutable `readonly` domain interfaces (`travel.model.ts`) & concrete dataset (`travel.data.ts`).
    - `src/viewmodels/` — Unified ViewModel class/factory (`travel.viewmodel.ts`) & reactive Nano Stores (`travel.store.ts` using `nanostores` + `@nanostores/react`).
    - `src/views/layouts/` — Shared application shell (`MainLayout.tsx`).
    - `src/views/components/ui/` — Official `coss ui` (`@coss`) Base UI primitives. Never mutate core internals for brand tweaks; extend via composition/variants (OCP).
    - `src/views/components/` — Truly shared reusable components (`ActionButton.tsx`, `BrandLogo.tsx`); co-locate single-use subcomponents inside their parent section.
    - `src/views/sections/` — Domain page sections accepting narrow typed prop slices (ISP).
    - `src/styles/` — Minimal 2-file Tailwind CSS v4 split (`globals.css` for tokens/base resets, `utilities.css` for `@utility` helpers).
    - `src/app/` — Thin Next.js App Router composition root wiring ViewModels to Views.
- Use path aliases (`@models/*`, `@viewmodels/*`, `@views/*`, `@styles/*`, `@lib/*`, `@/*`) in `tsconfig.json` without deprecated `baseUrl`.

## 2. Tailwind CSS v4 Canonical Class Rules

- **Always prefer canonical Tailwind CSS v4 classes** over arbitrary bracket values whenever a canonical equivalent exists:
    - Use dynamic spacing scale values (`w-67`, `h-85`, `max-w-130`, `pb-25`, `-top-7.5`, `-left-1.25`, `lg:mt-7.5`) instead of pixel brackets (`w-[268px]`, `h-[340px]`, `max-w-[520px]`, `pb-[100px]`, `top-[-30px]`, `left-[-5px]`, `lg:mt-[30px]`).
    - Use native fractional width/position utilities (`lg:w-3/5`) instead of percentage brackets (`lg:w-[60%]`).
    - Use native transform utilities (`rotate-15`) instead of degree brackets (`rotate-[15deg]`).
    - Declare reusable custom utilities in `src/styles/utilities.css` using `@utility <name>` (never `@layer utilities { .name }` when responsive prefixes or `@apply` are needed).

## 3. Code Formatting (Prettier — VS Code Settings)

- All TypeScript, JavaScript, CSS, JSON, and Markdown files **must** be formatted with Prettier using `.prettierrc.json` (synced with VS Code User Prettier settings):
    - `tabWidth`: `4`
    - `printWidth`: `100`
    - `semi`: `false`
    - `singleQuote`: `false`
    - `jsxSingleQuote`: `false`
    - `bracketSameLine`: `true`
    - `htmlWhitespaceSensitivity`: `"ignore"`
- Run `npm run format` (or `npx prettier --write .`) after editing files, and verify with `npm run format:check`, `npm run typecheck`, `npm run lint`, and `npm run build`.

## 4. UI Framework & Documentation

- Use **`coss ui`** (`https://coss.com/ui/docs`, `@coss` registry) primitives installed under `src/views/components/ui/`.
- Document modules, interfaces, classes, factories, hooks, components, and helper functions with JSDoc (`/** ... */`).
