import { Route } from '@angular/router';
import { PUZZLES } from 'puzzles/domain';

/** Opens the latest day you scaffolded, or day 1. */
export function latestDay(): number {
  return PUZZLES.at(-1)?.day ?? 1;
}

export const appRoutes: Route[] = [
  {
    path: 'day/:day',
    loadComponent: () => import('puzzles/wired').then((m) => m.PuzzlePage),
  },
  { path: '**', redirectTo: () => `day/${latestDay()}` },
];
