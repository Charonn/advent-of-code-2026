import { blocks, grid, ints, lines } from './parse';

describe('parse', () => {
  it('lines drops the trailing newline and handles CRLF', () => {
    expect(lines('a\r\nb\n\n')).toEqual(['a', 'b']);
  });

  it('blocks splits on blank lines', () => {
    expect(blocks('a\nb\n\nc\n')).toEqual([['a', 'b'], ['c']]);
  });

  it('ints finds signed integers', () => {
    expect(ints('x=3, y=-12 and 40')).toEqual([3, -12, 40]);
    expect(ints('none')).toEqual([]);
  });

  it('grid splits lines into characters', () => {
    expect(grid('ab\ncd\n')).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
  });
});
