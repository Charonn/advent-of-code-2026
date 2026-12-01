import { findPuzzle, PUZZLES } from './puzzles';

describe('PUZZLES', () => {
  it('lists each day once, in order', () => {
    const days = PUZZLES.map((puzzle) => puzzle.day);
    expect(days).toEqual([...new Set(days)].sort((a, b) => a - b));
  });

  it('finds a puzzle by day, and nothing for an unknown day', () => {
    for (const puzzle of PUZZLES) expect(findPuzzle(puzzle.day)).toBe(puzzle);
    expect(findPuzzle(99)).toBeUndefined();
  });
});
