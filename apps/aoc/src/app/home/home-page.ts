import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findPuzzle } from 'puzzles/domain';

/** The 25 days of December, each with its puzzle title once you scaffold it. */
const DAYS = Array.from({ length: 25 }, (_, i) => ({
  day: i + 1,
  title: findPuzzle(i + 1)?.title,
}));

/** The start page: one link per day, so you can jump straight to it. */
@Component({
  selector: 'aoc-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly days = DAYS;
}
