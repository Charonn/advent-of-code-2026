import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HttpPuzzleInputAdapter, inputPath } from './http-puzzle-input.adapter';

describe('HttpPuzzleInputAdapter', () => {
  it('pads the day to two digits', () => {
    expect(inputPath(1)).toBe('inputs/day01.txt');
    expect(inputPath(12)).toBe('inputs/day12.txt');
  });

  it('loads the input file as text', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        HttpPuzzleInputAdapter,
      ],
    });
    const adapter = TestBed.inject(HttpPuzzleInputAdapter);
    const http = TestBed.inject(HttpTestingController);

    const loaded = adapter.load(7);
    http.expectOne('inputs/day07.txt').flush('1 2 3\n');

    await expect(loaded).resolves.toBe('1 2 3\n');
    http.verify();
  });
});
