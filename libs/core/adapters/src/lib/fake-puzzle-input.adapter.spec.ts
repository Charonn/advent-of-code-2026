import { FakePuzzleInputAdapter } from './fake-puzzle-input.adapter';

describe('FakePuzzleInputAdapter', () => {
  it('serves the input it was given', async () => {
    await expect(
      new FakePuzzleInputAdapter({ 1: 'abc' }).load(1),
    ).resolves.toBe('abc');
  });

  it('rejects an unknown day', async () => {
    await expect(new FakePuzzleInputAdapter().load(2)).rejects.toThrow(
      'No input for day 2',
    );
  });
});
