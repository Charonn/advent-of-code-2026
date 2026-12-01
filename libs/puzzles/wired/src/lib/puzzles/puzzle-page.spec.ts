import { TestBed } from '@angular/core/testing';
import { FakePuzzleInputAdapter } from 'adapters';
import { PuzzleInputPort } from 'ports';
import { PUZZLES } from 'puzzles/domain';
import { PuzzlePage } from './puzzle-page';

async function render(day: number, inputs: Record<number, string>) {
  TestBed.configureTestingModule({
    providers: [
      {
        provide: PuzzleInputPort,
        useValue: new FakePuzzleInputAdapter(inputs),
      },
    ],
  });
  const fixture = TestBed.createComponent(PuzzlePage);
  fixture.componentRef.setInput('day', day);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

describe('PuzzlePage', () => {
  it('tells you to scaffold a day that has no solver', async () => {
    const { element } = await render(99, {});

    expect(element.textContent).toContain('pnpm new-day 99');
  });

  it.runIf(PUZZLES.length > 0)(
    'loads the input and shows both answers after Solve',
    async () => {
      const day = PUZZLES[0]!.day;
      const { fixture, element } = await render(day, { [day]: 'a\nb\n' });

      expect(element.querySelector('textarea')!.value).toBe('a\nb\n');

      element.querySelector('button')!.click();
      await fixture.whenStable();

      expect(element.querySelectorAll('aoc-answer-card')).toHaveLength(2);
    },
  );

  it.runIf(PUZZLES.length > 0)(
    'shows where to save the input when the file is missing',
    async () => {
      const { element } = await render(PUZZLES[0]!.day, {});

      expect(element.textContent).toContain('apps/aoc/public/inputs/day');
    },
  );
});
