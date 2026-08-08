import { config } from '@repo/eslint-config/react-internal';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    // generated files self-disable with /* eslint-disable */ — ignore at config level too
    ignores: ['src/generated/'],
  },
];
