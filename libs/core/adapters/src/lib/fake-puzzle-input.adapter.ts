import { PuzzleInputPort } from 'ports';

/** Serves inputs from memory, for tests. An unknown day rejects, like a missing file. */
export class FakePuzzleInputAdapter extends PuzzleInputPort {
  constructor(private readonly inputs: Readonly<Record<number, string>> = {}) {
    super();
  }

  load(day: number): Promise<string> {
    const input = this.inputs[day];
    return input === undefined
      ? Promise.reject(new Error(`No input for day ${day}`))
      : Promise.resolve(input);
  }
}
