import { TestBed } from '@angular/core/testing';
import { HttpPuzzleInputAdapter } from 'adapters';
import { PuzzleInputPort } from 'ports';
import { appConfig } from './app.config';

describe('appConfig', () => {
  it('serves puzzle input over HTTP', () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });

    expect(TestBed.inject(PuzzleInputPort)).toBeInstanceOf(
      HttpPuzzleInputAdapter,
    );
  });
});
