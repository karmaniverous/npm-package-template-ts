/**
 * Rollup config: the shared preset from `@karmaniverous/repo-tools`. Add an
 * entry per public subpath and a `bin` per command. Seeded once; this file
 * is the repo's to change.
 *
 * @module
 */
import { createRollupConfig } from '@karmaniverous/repo-tools/rollup';

export default createRollupConfig({
  entries: { index: 'src/index.ts' },
  bin: { mycli: 'src/cli/mycli/index.ts' },
});
