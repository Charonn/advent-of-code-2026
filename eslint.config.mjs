import nx from '@nx/eslint-plugin';
import tseslint from 'typescript-eslint';

// Pre-signal Angular APIs that have a modern replacement, banned as in osca-web so the
// error message names the replacement.
const legacyAngularImports = [
  {
    name: '@angular/core',
    importNames: [
      'Input',
      'Output',
      'EventEmitter',
      'ViewChild',
      'ViewChildren',
      'ContentChild',
      'ContentChildren',
    ],
    message:
      'Use the signal APIs: input(), model(), output(), viewChild(), viewChildren(), contentChild(), contentChildren().',
  },
  {
    name: '@angular/core',
    importNames: ['HostBinding', 'HostListener'],
    message: 'Use the `host` property of @Component/@Directive instead.',
  },
  {
    name: '@angular/core',
    importNames: ['NgModule'],
    message:
      'The workspace is standalone-only. Export the component and import it directly.',
  },
  {
    name: '@angular/core',
    importNames: ['NgZone'],
    message: 'The app is zoneless. Drive change detection with signals.',
  },
  {
    name: '@angular/common',
    importNames: [
      'CommonModule',
      'NgIf',
      'NgFor',
      'NgForOf',
      'NgSwitch',
      'NgSwitchCase',
      'NgSwitchDefault',
    ],
    message: 'Use the built-in control flow: @if, @for, @switch.',
  },
  {
    name: '@angular/common',
    importNames: ['NgClass', 'NgStyle'],
    message: 'Use [class.x] / [class] and [style.x] / [style] bindings.',
  },
];

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  ...tseslint.configs.strictTypeChecked.map((c) => ({
    ...c,
    files: ['**/*.ts'],
  })),
  ...tseslint.configs.stylisticTypeChecked.map((c) => ({
    ...c,
    files: ['**/*.ts'],
  })),
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    ignores: ['**/dist', '**/out-tsc'],
  },
  {
    files: ['**/*.ts', '**/*.js'],
    rules: {
      'no-restricted-imports': ['error', { paths: legacyAngularImports }],
      // Who may import whom. Same layer model as osca-web (docs/agents/domain.md there).
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            // ─── Layer types ───
            // ports: interfaces and types, no dependencies
            {
              sourceTag: 'type:ports',
              onlyDependOnLibsWithTags: ['type:ports'],
            },
            // ui: presentational components, Port types only
            {
              sourceTag: 'type:ui',
              onlyDependOnLibsWithTags: ['type:ui', 'type:ports'],
            },
            // domain: pure logic (the puzzle solvers and parsing helpers)
            {
              sourceTag: 'type:domain',
              onlyDependOnLibsWithTags: ['type:ports', 'type:domain'],
            },
            // adapters: implementations of the Ports
            {
              sourceTag: 'type:adapters',
              onlyDependOnLibsWithTags: ['type:ports'],
            },
            // wired: composition layer, injects Ports and renders ui. May reach adapters
            // (as in osca-web), which is how its specs get the fake adapters.
            {
              sourceTag: 'type:wired',
              onlyDependOnLibsWithTags: [
                'type:ports',
                'type:domain',
                'type:ui',
                'type:wired',
                'type:adapters',
              ],
            },

            // ─── Scopes ───
            {
              sourceTag: 'scope:core',
              onlyDependOnLibsWithTags: ['scope:core'],
            },
            {
              sourceTag: 'feature:puzzles',
              onlyDependOnLibsWithTags: ['feature:puzzles', 'scope:core'],
            },
            // Shell app: may depend on everything
            {
              sourceTag: 'scope:aoc',
              onlyDependOnLibsWithTags: [
                'scope:core',
                'scope:aoc',
                'feature:puzzles',
              ],
            },
          ],
        },
      ],
    },
  },
  // core/ports stays framework-free: no @angular/* imports.
  {
    files: ['libs/core/ports/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: legacyAngularImports,
          patterns: [
            {
              group: ['@angular/*'],
              message:
                'core/ports must be framework-free. Put Angular code in an adapter or wired lib.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.spec.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unnecessary-type-assertion': 'off',
      '@typescript-eslint/no-empty-function': 'off',
    },
  },
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // Puzzle answers are numbers; template literals with numbers are fine.
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
    },
  },
];
