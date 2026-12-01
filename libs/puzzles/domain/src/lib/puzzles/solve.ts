import { Answer, Puzzle } from 'ports';

export interface PartResult {
  part: 1 | 2;
  answer: Answer;
  durationMs: number;
}

/** Runs both parts of `puzzle` on `input` and times each one. */
export function solve(puzzle: Puzzle, input: string): PartResult[] {
  return [
    timed(1, () => puzzle.part1(input)),
    timed(2, () => puzzle.part2(input)),
  ];
}

function timed(part: 1 | 2, run: () => Answer): PartResult {
  const start = performance.now();
  const answer = run();
  return { part, answer, durationMs: performance.now() - start };
}
