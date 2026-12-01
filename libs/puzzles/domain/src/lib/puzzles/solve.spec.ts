import { Puzzle } from 'ports';
import { solve } from './solve';

describe('solve', () => {
  it('runs both parts on the input and times them', () => {
    const puzzle: Puzzle = {
      day: 0,
      title: 'Test',
      part1: (input) => input.length,
      part2: (input) => input.toUpperCase(),
    };

    const results = solve(puzzle, 'abc');

    expect(results.map(({ part, answer }) => ({ part, answer }))).toEqual([
      { part: 1, answer: 3 },
      { part: 2, answer: 'ABC' },
    ]);
    for (const { durationMs } of results) {
      expect(durationMs).toBeGreaterThanOrEqual(0);
    }
  });
});
