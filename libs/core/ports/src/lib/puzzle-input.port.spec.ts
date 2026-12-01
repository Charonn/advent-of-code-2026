import { PuzzleInputPort } from './puzzle-input.port';

describe('PuzzleInputPort', () => {
  it('can be implemented by an Adapter', async () => {
    class InlineAdapter extends PuzzleInputPort {
      load(day: number): Promise<string> {
        return Promise.resolve(`input for day ${day}`);
      }
    }

    await expect(new InlineAdapter().load(3)).resolves.toBe('input for day 3');
  });
});
