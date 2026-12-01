import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appRoutes } from './app.routes';

describe('appRoutes', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideRouter(appRoutes)] }),
  );

  it('opens the home page at the root', async () => {
    const harness = await RouterTestingHarness.create('/');

    expect(harness.routeNativeElement?.querySelectorAll('a')).toHaveLength(25);
  });

  it('sends unknown paths to the home page', async () => {
    await RouterTestingHarness.create('/nope');

    expect(TestBed.inject(Router).url).toBe('/');
  });
});
