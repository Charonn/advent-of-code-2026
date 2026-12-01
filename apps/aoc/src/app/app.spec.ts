import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PUZZLES } from 'puzzles/domain';
import { App } from './app';

describe('App', () => {
  it('links every scaffolded day', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const links = (fixture.nativeElement as HTMLElement).querySelectorAll(
      'nav a',
    );
    expect(links).toHaveLength(PUZZLES.length);
  });
});
