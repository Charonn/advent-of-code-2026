import { PUZZLES } from 'puzzles/domain';
import { latestDay } from './app.routes';

describe('latestDay', () => {
  it('is the last scaffolded day, or day 1', () => {
    expect(latestDay()).toBe(PUZZLES.at(-1)?.day ?? 1);
  });
});
