import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { HttpPuzzleInputAdapter } from 'adapters';
import { PuzzleInputPort } from 'ports';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withComponentInputBinding()),
    provideHttpClient(),
    // The one place that picks an Adapter for the Port.
    { provide: PuzzleInputPort, useClass: HttpPuzzleInputAdapter },
  ],
};
