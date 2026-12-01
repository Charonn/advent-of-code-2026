#!/usr/bin/env node
// Scaffolds one day: a solver, its spec, and an entry in the puzzle registry.
// Usage: pnpm new-day <day> ["Puzzle title"]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const libDir = join(root, 'libs/puzzles/domain/src/lib');
const registry = join(libDir, 'puzzles/puzzles.ts');
const inputsDir = join(root, 'apps/aoc/public/inputs');

const day = Number(process.argv[2]);
const title = process.argv[3] ?? 'TBD';
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error('Usage: pnpm new-day <day 1-25> ["Puzzle title"]');
  process.exit(1);
}

const dd = String(day).padStart(2, '0');
const name = `day${dd}`;
const dir = join(libDir, `day-${dd}`);
if (existsSync(dir)) {
  console.error(`${dir} exists already.`);
  process.exit(1);
}

const solver = `import { lines } from 'core/domain';
import { Puzzle } from 'ports';

// https://adventofcode.com/2026/day/${day}

function part1(input: string): number {
  return lines(input).length;
}

function part2(input: string): number {
  return lines(input).length;
}

export const ${name}: Puzzle = {
  day: ${day},
  title: ${JSON.stringify(title)},
  part1,
  part2,
};
`;

const spec = `import { ${name} } from './day-${dd}';

// Paste the example from the puzzle text here.
const example = \`
\`.trimStart();

describe('day ${dd}', () => {
  // Remove .skip and set the expected answer from the puzzle text.
  it.skip('part 1 solves the example', () => {
    expect(${name}.part1(example)).toBe(0);
  });

  it.skip('part 2 solves the example', () => {
    expect(${name}.part2(example)).toBe(0);
  });
});
`;

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, `day-${dd}.ts`), solver);
writeFileSync(join(dir, `day-${dd}.spec.ts`), spec);

const source = readFileSync(registry, 'utf8')
  .replace(
    '// new-day: imports',
    `import { ${name} } from '../day-${dd}/day-${dd}';\n// new-day: imports`,
  )
  .replace('  // new-day: entries', `  ${name},\n  // new-day: entries`);
writeFileSync(registry, source);

mkdirSync(inputsDir, { recursive: true });
const inputFile = join(inputsDir, `day${dd}.txt`);
if (!existsSync(inputFile)) writeFileSync(inputFile, '');

console.log(`Created libs/puzzles/domain/src/lib/day-${dd}/ and registered ${name}.
Next:
  1. Paste your input into apps/aoc/public/inputs/day${dd}.txt
  2. Paste the example into day-${dd}.spec.ts and remove .skip
  3. pnpm test:puzzles --include='**/day-${dd}.spec.ts'
  4. pnpm start, then open http://localhost:4200/day/${day}`);
