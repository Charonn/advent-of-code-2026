// The puzzle vocabulary every layer shares. Framework-free: no Angular here (ESLint enforces it).

/** What a solver returns. Most answers are numbers; some puzzles want a string. */
export type Answer = number | bigint | string;

/** One day of Advent of Code: its two parts as pure functions of the raw puzzle input. */
export interface Puzzle {
  /** The day of December, 1 to 25. */
  day: number;
  /** The puzzle title, for example `Historian Hysteria`. */
  title: string;
  part1(input: string): Answer;
  part2(input: string): Answer;
}
