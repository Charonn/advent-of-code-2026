import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'day/:day',
    loadComponent: () => import('puzzles/wired').then((m) => m.PuzzlePage),
  },
  { path: '**', redirectTo: '' },
];
