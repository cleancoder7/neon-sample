import { Config } from '@stencil/core';
import { reactOutputTarget } from '@stencil/react-output-target';

export const config: Config = {
  namespace: 'neon-components',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    reactOutputTarget({
      // The React package is committed separately from the framework-neutral
      // Stencil source, but its bindings are always generated from this source.
      outDir: '../neon-react/src/generated',
      stencilPackageName: 'neon-components',
      // Generate one React module per component instead of a single barrel.
      esModules: true,
      hydrateModule: 'neon-components/hydrate',
      clientModule: '@repo/neon-react/client',
    }),
    {
      // Used by the Next.js server route to render the same web components to HTML.
      type: 'dist-hydrate-script',
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
  ],
};
