/**
 * ESLint config: the shared level from `@karmaniverous/repo-tools`. Seeded
 * once; this file is the repo's to change.
 *
 * @module
 */
import { createEslintConfig } from '@karmaniverous/repo-tools/eslint';

export default createEslintConfig({ tsconfigRootDir: import.meta.dirname });
