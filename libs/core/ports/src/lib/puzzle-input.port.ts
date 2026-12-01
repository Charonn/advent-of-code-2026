/**
 * Where a day's puzzle input comes from. The UI depends on this Port only; an Adapter decides
 * whether the text comes from a file, the network or a test fixture.
 *
 * An abstract class instead of an interface, so Angular can use it as a DI token.
 */
export abstract class PuzzleInputPort {
  /** Resolves to the raw input text for `day`. Rejects when there is no input for that day. */
  abstract load(day: number): Promise<string>;
}
