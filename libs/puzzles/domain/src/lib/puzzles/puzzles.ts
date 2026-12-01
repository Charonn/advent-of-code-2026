import { Puzzle } from 'ports';
import { day01 } from '../day-01/day-01';
// new-day: imports

/** `pnpm new-day <n>` adds to this list. */
const ENTRIES: Puzzle[] = [
  day01,
  // new-day: entries
];

/** Every solved or started day, in day order. */
export const PUZZLES: readonly Puzzle[] = ENTRIES.sort((a, b) => a.day - b.day);

/** The puzzle for `day`, or undefined when that day has no solver yet. */
export function findPuzzle(day: number): Puzzle | undefined {
  return PUZZLES.find((puzzle) => puzzle.day === day);
}
