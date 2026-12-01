// Parsing helpers most puzzles need. Pure functions, no Angular.

/** The input's lines, without the trailing empty line most input files end with. */
export function lines(input: string): string[] {
  const all = input.replace(/\r\n/g, '\n').split('\n');
  while (all.length > 0 && all[all.length - 1] === '') all.pop();
  return all;
}

/** Blocks separated by blank lines, each block split into its lines. */
export function blocks(input: string): string[][] {
  return input
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n\s*\n/)
    .map(lines);
}

/** Every integer in `text`, including negative ones: `"x=3, y=-12"` gives `[3, -12]`. */
export function ints(text: string): number[] {
  return (text.match(/-?\d+/g) ?? []).map(Number);
}

/** The input as a grid of characters: `grid[row][col]`. */
export function grid(input: string): string[][] {
  return lines(input).map((line) => Array.from(line));
}
