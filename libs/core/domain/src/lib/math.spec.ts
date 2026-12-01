import { product, sum } from './math';

describe('math', () => {
  it('sum adds, and is 0 for no values', () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(sum([])).toBe(0);
  });

  it('product multiplies, and is 1 for no values', () => {
    expect(product([2, 3, 4])).toBe(24);
    expect(product([])).toBe(1);
  });
});
