import { lines } from 'core/domain';
import { Puzzle } from 'ports';

// https://adventofcode.com/2026/day/1

function part1(input: string): number {
  return lines(input).length;
}

function part2(input: string): number {
  return lines(input).length;
}

export const day01: Puzzle = {
  day: 1,
  title: 'TBD',
  part1,
  part2,
};
