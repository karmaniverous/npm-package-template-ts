/**
 * knip config: the shared preset from `@karmaniverous/repo-tools`, with an
 * entry and a project for every workspace. Seeded once; this file is the
 * repo's to change.
 *
 * @module
 */
import { createKnipConfig } from '@karmaniverous/repo-tools/knip';

export default createKnipConfig({
  root: import.meta.dirname,
  overrides: {
    '.': {
      // Every folder's index.ts may be an entry point of the package.
      entry: ['src/**/index.ts'],
      // The `diagrams` script runs a PlantUML you install yourself.
      ignoreBinaries: ['plantuml'],
    },
  },
});
