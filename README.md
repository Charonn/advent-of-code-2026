# Advent of Code 2026

An Angular app for solving [Advent of Code 2026](https://adventofcode.com/2026). The workspace copies the setup of osca-web (`~/workspace/dc/cloud/osca-web`): an Nx monorepo with the same Angular, Nx, Vitest and ESLint versions, the same library layers and the same module-boundary rules. Use it to practice the patterns you see there.

## Daily loop

1. Scaffold the day:

   ```sh
   pnpm new-day 1 "Puzzle title"
   ```

   This creates `libs/puzzles/domain/src/lib/day-01/` with a solver and a spec, registers the solver in `puzzles.ts`, and creates an empty `apps/aoc/public/inputs/day01.txt`.

2. Paste the example from the puzzle text into `day-01.spec.ts`, set the expected answer, and remove `.skip`.
3. Run the spec until it passes:

   ```sh
   pnpm test:puzzles --include='**/day-01.spec.ts'
   ```

4. Paste your puzzle input into `apps/aoc/public/inputs/day01.txt`. Git ignores the input files, because the Advent of Code author asks you not to publish them.
5. Run `pnpm start`, open <http://localhost:4200/day/1> and select **Solve**. You can also edit the input in the text box, for example to try the example.

Before you commit, run `pnpm verify` (lint, tests and Prettier).

## Debugging in Neovim

You can step through a solver with LazyVim's debugger (nvim-dap). The spec runs paused, and Neovim attaches to it on port 9229 using `.vscode/launch.json`.

1. Set a breakpoint in the solver with `<leader>db`.
2. In a terminal, start the spec paused:

   ```sh
   pnpm test:debug puzzles-domain --include='**/day-01.spec.ts'
   ```

   Wait for `Debugger listening on ws://127.0.0.1:9229/…`.

3. In Neovim, press `<leader>dc` and pick **Attach to tests (pnpm test:debug)**.
4. The debugger first stops at line 1 of a file, where the test run pauses on start. Press `<leader>dc` again to run to your breakpoint.
5. Step with `<leader>dO` (over), `<leader>di` (into) and `<leader>do` (out). Toggle the variables panel with `<leader>du`. Stop with `<leader>dt`.

The debugger only stops in tests that run, so remove `.skip` first.

## Structure

| Path                  | Nx project       | Alias            | Layer and contents                                                                        |
| --------------------- | ---------------- | ---------------- | ----------------------------------------------------------------------------------------- |
| `apps/aoc`            | `aoc`            | –                | App shell: routes, day navigation, and the one place that picks an Adapter for each Port. |
| `libs/core/ports`     | `ports`          | `ports`          | `ports`: the `Puzzle` type and `PuzzleInputPort`. No Angular imports.                     |
| `libs/core/domain`    | `core-domain`    | `core/domain`    | `domain`: parsing and math helpers (`lines`, `blocks`, `ints`, `grid`, `sum`).            |
| `libs/core/adapters`  | `adapters`       | `adapters`       | `adapters`: `HttpPuzzleInputAdapter` and `FakePuzzleInputAdapter` for tests.              |
| `libs/core/ui`        | `ui`             | `ui`             | `ui`: presentational components that take inputs only (`AnswerCard`).                     |
| `libs/puzzles/domain` | `puzzles-domain` | `puzzles/domain` | `domain`: one folder per day with a pure solver, plus the puzzle registry.                |
| `libs/puzzles/wired`  | `puzzles-wired`  | `puzzles/wired`  | `wired`: `PuzzlePage`, which injects the Port and renders the `ui` components.            |

The layer tags in each `project.json` and the `depConstraints` in `eslint.config.mjs` decide who may import whom. For example, a `domain` lib cannot import an Adapter, and `core/ports` cannot import `@angular/*`. `pnpm lint` reports a violation. Run `pnpm graph` to see the dependency graph.

The Angular conventions match osca-web: standalone components, signal APIs (`input()`, `computed()`, `resource()`, `linkedSignal()`), built-in control flow (`@if`, `@for`), `OnPush` change detection and no Zone.js. ESLint bans the older APIs and names the replacement.

## Differences from osca-web

This workspace leaves out what a puzzle app does not need: Storybook, Playwright, Stryker mutation tests, knip, jscpd, Husky, commitlint and ng-zorro. It uses Node 24 instead of 26, because Node 24 is the version installed here; Angular 22 supports both.

## Commands

| Task                  | Command                                           |
| --------------------- | ------------------------------------------------- |
| Dev server            | `pnpm start`                                      |
| New day               | `pnpm new-day <day> ["title"]`                    |
| All tests             | `pnpm test`                                       |
| One day's tests       | `pnpm test:puzzles --include='**/day-01.spec.ts'` |
| Lint                  | `pnpm lint`                                       |
| Lint, test and format | `pnpm verify`                                     |
| Format                | `pnpm format:write`                               |
