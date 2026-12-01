import { TestBed } from '@angular/core/testing';
import { AnswerCard } from './answer-card';

describe('AnswerCard', () => {
  it('shows the part, the answer and the duration', async () => {
    const fixture = TestBed.createComponent(AnswerCard);
    fixture.componentRef.setInput('part', 2);
    fixture.componentRef.setInput('answer', 1234);
    fixture.componentRef.setInput('durationMs', 1.234);
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Part 2');
    expect(text).toContain('1234');
    expect(text).toContain('1.23 ms');
  });
});
