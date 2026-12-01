import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Answer } from 'ports';

/** Shows one part's answer and how long the solver took. Presentational: inputs only. */
@Component({
  selector: 'aoc-answer-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './answer-card.html',
  styleUrl: './answer-card.css',
})
export class AnswerCard {
  readonly part = input.required<1 | 2>();
  readonly answer = input.required<Answer>();
  readonly durationMs = input.required<number>();
}
