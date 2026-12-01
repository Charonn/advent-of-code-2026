# Debugging a solver in Neovim

This guide shows you how to step through a puzzle solver with the debugger in LazyVim. You run the solver's spec in a paused test process, and Neovim attaches to it.

## Before you start

You need:

- LazyVim with the `dap.core` and `lang.typescript` extras enabled. `dap.core` installs nvim-dap, the Neovim client for the Debug Adapter Protocol (DAP). `lang.typescript` adds the JavaScript debug adapter that the `pwa-node` configuration needs.
- A spec for the day, for example `libs/puzzles/domain/src/lib/day-01/day-01.spec.ts`, with at least one test that runs. `pnpm new-day` creates the tests with `.skip`. The debugger only stops in tests that run, so remove `.skip` from the test you want to debug.

## How it works

`pnpm test:debug` runs the tests with the Node inspector on port 9229. The test runner starts paused and waits for a debugger.

Neovim reads the **Attach to tests (pnpm test:debug)** configuration from `.vscode/launch.json`. This configuration connects to `127.0.0.1:9229` and uses source maps, so your breakpoints in the TypeScript files work.

## Debug a solver

1. Open the solver, for example `libs/puzzles/domain/src/lib/day-01/day-01.ts`.
2. Move the cursor to a line and press `<leader>db` to set a breakpoint.
3. In a terminal, start the spec paused:

   ```sh
   pnpm test:debug puzzles-domain --include='**/day-01.spec.ts'
   ```

   The first argument is the Nx project. Use `puzzles-domain` for solvers. Wait for this line:

   ```text
   Debugger listening on ws://127.0.0.1:9229/…
   ```

4. In Neovim, press `<leader>dc` and select **Attach to tests (pnpm test:debug)**.
5. The debugger stops at line 1 of a file, because the test runner pauses on start. Press `<leader>dc` again to run to your breakpoint.
6. Inspect and step through the code with the keys in the next section.
7. Press `<leader>dt` to end the session.

To debug again, repeat from step 3.

## Debug the running app

The solvers also run in the browser when you click **Solve** on a day's page. You can debug them there with the **Debug app in Chrome (pnpm start)** configuration. It opens a separate Chrome window with a fresh profile, connects the debugger to it, and loads the app. The `lang.typescript` extra provides the `pwa-chrome` adapter that this configuration needs.

1. In a terminal, start the app and wait until it listens on `http://localhost:4200`:

   ```sh
   pnpm start
   ```

2. Open the solver, for example `libs/puzzles/domain/src/lib/day-01/day-01.ts`, and press `<leader>db` on a line to set a breakpoint.
3. In Neovim, press `<leader>dc` and select **Debug app in Chrome (pnpm start)**.
4. In the Chrome window that opens, go to the day and click **Solve**. The debugger stops at your breakpoint.
5. Press `<leader>dt` to end the session. This also closes the Chrome window.

The dev server keeps running, so you can start a new session with `<leader>dc` without restarting it. When you save a file, the dev server rebuilds and reloads the page, and your breakpoints stay set.

## Keys

| Key          | Action                                 |
| ------------ | -------------------------------------- |
| `<leader>db` | Set or remove a breakpoint             |
| `<leader>dB` | Set a breakpoint with a condition      |
| `<leader>dc` | Attach, or continue to next breakpoint |
| `<leader>dO` | Step over                              |
| `<leader>di` | Step into                              |
| `<leader>do` | Step out                               |
| `<leader>du` | Show or hide the debugger panels       |
| `<leader>dt` | Stop                                   |

A conditional breakpoint helps with loops over large puzzle input. For example, set the condition `y === 42` to stop only on row 42.

## Debug with your real puzzle input

The spec runs on the example from the puzzle text. To debug a case that only fails on your real input, copy the relevant lines from `apps/aoc/public/inputs/dayNN.txt` into a test in the spec. Do not commit your puzzle input. The Advent of Code author asks you not to publish it.

## Troubleshooting

| Problem                                        | Cause and fix                                                                                                                                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neovim reports "connection refused".           | The test process is not running or not yet listening. Start `pnpm test:debug` first and wait for `Debugger listening`. The configuration uses `127.0.0.1`, because `localhost` can resolve to the IPv6 address `::1`. |
| The debugger never reaches your breakpoint.    | The test still has `.skip`, or `--include` matches a different spec. Remove `.skip` and check the file name.                                                                                                          |
| Chrome shows "This site can't be reached".     | The dev server is not running. Start `pnpm start` first and wait until it prints `http://localhost:4200`.                                                                                                             |
| The terminal says port 9229 is already in use. | An earlier debug run is still waiting. Stop it with `Ctrl+C` and start again.                                                                                                                                         |
