# Neon React

React-facing API for the Neon design system. This package is generated from the
Stencil source package and is the only package React applications should import.

```tsx
// In a Next Server Component: produces Stencil SSR HTML.
import { NeonButton } from '@repo/neon-react/server/neon-button';

// In a Client Component: loads and hydrates just this custom element.
import { NeonButton } from '@repo/neon-react/client/neon-button';
```

Every component has an individual client and server entry point. Avoid importing
the root barrel in applications so bundlers can keep the component graph small.
Run `pnpm --dir packages/neon-components build` after changing a Stencil component
to refresh `src/generated/`.
