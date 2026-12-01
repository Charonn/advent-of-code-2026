import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  numberAttribute,
  resource,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PuzzleInputPort } from 'ports';
import { findPuzzle, PartResult, solve } from 'puzzles/domain';
import { AnswerCard } from 'ui';

/**
 * The page for one day. A Wired Component: it injects the PuzzleInputPort, never an Adapter,
 * and hands plain values to the presentational AnswerCard.
 */
@Component({
  selector: 'aoc-puzzle-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AnswerCard, FormsModule],
  templateUrl: './puzzle-page.html',
  styleUrl: './puzzle-page.css',
})
export class PuzzlePage {
  private readonly inputs = inject(PuzzleInputPort);

  /** Bound from the `day/:day` route parameter (withComponentInputBinding). */
  readonly day = input.required({ transform: numberAttribute });

  protected readonly puzzle = computed(() => findPuzzle(this.day()));

  protected readonly loadedInput = resource({
    params: () => ({ day: this.day() }),
    loader: ({ params }) => this.inputs.load(params.day),
  });

  /** The text the solver runs on: the loaded input, until you edit it (for example to paste the example). */
  protected readonly input = linkedSignal(() =>
    this.loadedInput.hasValue() ? this.loadedInput.value() : '',
  );

  /** Reset when the day changes. */
  protected readonly results = linkedSignal<number, PartResult[]>({
    source: this.day,
    computation: () => [],
  });

  protected run(): void {
    const puzzle = this.puzzle();
    if (puzzle) this.results.set(solve(puzzle, this.input()));
  }
}
