import { defineConfig } from 'vitest/config';

/**
 * Shared Vitest options for every `test` target, loaded through `runnerConfig` (nx.json
 * targetDefaults). The Angular unit-test builder owns include, environment and setup.
 */
export default defineConfig({
  test: {
    // Part 2 solvers can be slow on the real input.
    testTimeout: 30_000,
    clearMocks: true,
    restoreMocks: true,
  },
});
