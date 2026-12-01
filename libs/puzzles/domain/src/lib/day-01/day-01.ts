import { lines, product } from 'core/domain';
import { Puzzle } from 'ports';

// https://adventofcode.com/2026/day/1

function part1(input: string): number {
  const numbers = lines(input).map(Number);
  const counts = new Map<number,number>
  for (const n of numbers) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  const top3 = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n]) => n);
  return product(top3);
}

function part2(input: string): number {
  const numbers = lines(input).map(Number);
  const counts = new Map<number,number>
  for (const n of numbers) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  const low3 = [...counts.entries()].sort((a, b) => a[1] - b[1]).slice(0, 3).map(([n]) => n);
  return product(low3);
}

export const day01: Puzzle = {
  day: 1,
  title: 'Boxes',
  part1,
  part2,
};
