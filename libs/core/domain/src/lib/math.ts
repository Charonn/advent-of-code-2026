/** The sum of `values`. */
export function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

/** The product of `values`. */
export function product(values: readonly number[]): number {
  return values.reduce((total, value) => total * value, 1);
}
