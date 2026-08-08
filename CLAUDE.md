# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a pnpm/Turborepo monorepo (`pnpm-workspace.yaml` globs `apps/*` and `packages/*`) with two independent tracks:

- `apps/web`, `apps/docs` — Next.js 16 apps (React 19), scaffolded from `create-turbo` and largely unmodified starter content. Both consume `@repo/ui`.
- `packages/ui` (`@repo/ui`) — stub shared React component library, imported via subpath exports (e.g. `@repo/ui/button` → `src/button.tsx`), not a build step.
- `packages/eslint-config`, `packages/typescript-config` — shared lint/tsconfig presets consumed via `workspace:*`.
- `packages/neon-components` — **its own separate git repository** (has a nested `.git`), not tracked by the root repo's git history and not a git submodule reference either. It shows as untracked in `git status` at the root by design. This is a Stencil web component library (namespace `neon-components`), unrelated in tooling to the Next.js apps. Treat commits/changes here as belonging to a different repo — `git` commands run from the root will not see its history.

## Commands

Run from the repo root unless noted. Turborepo fans these out per-package via `turbo.json` (`lint`/`check-types` depend on the same task in dependencies via `^`).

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
turbo dev --filter=web      # Next.js app on :3000
turbo dev --filter=docs     # Next.js app on :3001
turbo build --filter=web
turbo lint --filter=@repo/ui
```

### packages/neon-components (Stencil — separate repo, run from that directory)

```bash
cd packages/neon-components
npm start              # stencil build --dev --watch --serve
npm run build          # stencil build (outputs dist/, loader/, www/ per stencil.config.ts)
npm test               # stencil-test --prod (runs both vitest projects below)
npm run test:watch     # stencil-test --prod --watch
npm run generate       # stencil generate (scaffold a new component)
```

Vitest is split into two projects (`vitest.config.ts`), each with a distinct file-naming convention:

- `*.unit.test.{ts,tsx}` — logic-only tests run under the `stencil` test environment (e.g. `src/utils/utils.unit.test.ts`).
- `*.cmp.test.{ts,tsx}` — real-browser component tests via Playwright/Chromium, headless (e.g. `src/components/my-component/my-component.cmp.test.tsx`).

Run a single test file with vitest directly, e.g. `npx vitest run src/utils/utils.unit.test.ts`.

## Architecture notes

- **Two unrelated frontend stacks live in one workspace.** `apps/*` + `packages/ui` are a standard Next.js/React/Turborepo setup; `packages/neon-components` is a standalone Stencil web-component library with its own package.json, own git history, own build tool (Stencil, not Next/Turbo), and own test runner config. Don't assume root-level `turbo`/`pnpm` scripts touch `neon-components` — verify against `pnpm-workspace.yaml` and `turbo.json` before assuming a task runs there too (currently it does get picked up as a workspace package by pnpm, but has no `turbo`-orchestrated tasks defined beyond what Stencil's own `package.json` scripts provide).
- **`@repo/ui` has no build step** — it's consumed straight from `.tsx` source via subpath exports (`"./*": "./src/*.tsx"`), so adding a new shared component is just adding a new file under `packages/ui/src/`.
- **`neon-components` output targets** (`stencil.config.ts`): `dist` (lazy-loaded bundle + loader), `dist-custom-elements` (auto-defined custom elements, no external runtime), `docs-readme` (auto-generates each component's `readme.md`), and `www` (dev preview, service worker disabled). Running `npm run build` regenerates the per-component `readme.md` files — don't hand-edit them, edit the component's JSDoc/props instead.
- Both Next.js apps are near-identical `create-turbo` scaffolds (same fonts, same `page.module.css`, same public assets) differentiated mainly by `dev` port (3000 vs 3001) and intended purpose (`web` vs `docs`).
