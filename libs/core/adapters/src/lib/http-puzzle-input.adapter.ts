import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PuzzleInputPort } from 'ports';
import { firstValueFrom } from 'rxjs';

/** `inputs/day01.txt` for day 1. Files live in `apps/aoc/public/inputs/`. */
export function inputPath(day: number): string {
  return `inputs/day${String(day).padStart(2, '0')}.txt`;
}

/** Loads the input the dev server serves from `apps/aoc/public/inputs/`. */
@Injectable()
export class HttpPuzzleInputAdapter extends PuzzleInputPort {
  private readonly http = inject(HttpClient);

  load(day: number): Promise<string> {
    return firstValueFrom(
      this.http.get(inputPath(day), { responseType: 'text' }),
    );
  }
}
