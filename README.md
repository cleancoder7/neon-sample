# Pizzalio

A Turborepo/pnpm monorepo that pairs a [Stencil](https://stenciljs.com/) web-component design system with a Next.js 16 app, used as a lab for comparing rendering strategies (SSR, client-side, ISR) for the same UI.

## What's inside

### Apps

- **`apps/web`** — the Pizzalio pizza-builder demo. The same page is rendered four different ways so you can compare them side by side:
  - `/` — server-rendered on every request (`export const dynamic = 'force-dynamic'`)
  - `/client` — rendered entirely client-side, no server component tree
  - `/isr` — Incremental Static Regeneration: nothing is prerendered at build time (`generateStaticParams` returns `[]`); the first request generates and caches the page, subsequent requests are served from cache and revalidated in the background every hour
  - `/design-system` — a showcase of the generated `@repo/neon-react` component API
- **`apps/docs`** — a near-identical `create-turbo` Next.js scaffold, kept as a second consumer of `@repo/ui`. Runs on port 3001.

### Packages

- **`packages/neon-components`** — the design system itself, a standalone [Stencil](https://stenciljs.com/) web-component library (namespace `neon-components`: `neon-button`, `neon-card`, `neon-pizza`, `neon-pizza-builder`, `neon-topping-tray`, etc). It's its own separate git repository nested inside this workspace — not tracked by the root repo's git history.
- **`packages/neon-react`** (`@repo/neon-react`) — typed React bindings generated from `neon-components` via `@stencil/react-output-target`, with separate `/client` and `/server` entry points per component (the server entries support SSR via a Stencil hydrate module and declarative Shadow DOM).
- **`packages/ui`** (`@repo/ui`) — a stub shared React component library consumed straight from source, no build step.
- **`packages/eslint-config`**, **`packages/typescript-config`** — shared lint/tsconfig presets used across the workspace via `workspace:*`.

Each package/app is 100% TypeScript.

## Commands

Run from the repo root unless noted. Turborepo fans these out per-package via `turbo.json`.

```bash
pnpm install          # install all workspace deps
pnpm build             # turbo run build (all apps/packages)
pnpm dev               # turbo run dev (all apps/packages, persistent)
pnpm lint              # turbo run lint
pnpm check-types       # turbo run check-types (tsc --noEmit)
pnpm format            # prettier --write "**/*.{ts,tsx,md}"
```

Scope to a single app/package with `--filter`:

```bash
turbo dev --filter=web      # Pizzalio app on :3000
turbo dev --filter=docs     # docs app on :3001
turbo build --filter=web
turbo lint --filter=@repo/ui
```

`packages/neon-components` is a separate Stencil project with its own scripts — see [`CLAUDE.md`](CLAUDE.md) for details:

```bash
cd packages/neon-components
npm start              # stencil build --dev --watch --serve
npm run build           # stencil build (also regenerates @repo/neon-react bindings)
npm test                # stencil-test --prod
```

## Useful links

- [Turborepo docs](https://turborepo.dev/docs)
- [Stencil docs](https://stenciljs.com/docs)
- [Next.js docs](https://nextjs.org/docs)
