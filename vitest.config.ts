/**
 * Vitest config: the shared preset from `@karmaniverous/repo-tools`, for the
 * kinds this package has. Seeded once; this file is the repo's to change.
 *
 * @module
 */
import { createVitestConfig } from '@karmaniverous/repo-tools/vitest';

export default createVitestConfig({ root: import.meta.dirname });
