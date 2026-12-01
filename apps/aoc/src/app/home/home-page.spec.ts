import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PUZZLES } from 'puzzles/domain';
import { HomePage } from './home-page';

describe('HomePage', () => {
  async function render(): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('links all 25 days', async () => {
    const links = [...(await render()).querySelectorAll('a')];

    expect(links).toHaveLength(25);
    expect(links.at(0)?.getAttribute('href')).toBe('/day/1');
    expect(links.at(-1)?.getAttribute('href')).toBe('/day/25');
  });

  it('shows the title of every scaffolded day', async () => {
    const started = [...(await render()).querySelectorAll('a.started')];

    expect(started).toHaveLength(PUZZLES.length);
    PUZZLES.forEach((puzzle, i) => {
      expect(started[i]?.textContent).toContain(puzzle.title);
    });
  });
});
