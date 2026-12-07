​
export function dropWhile<T>(arr: readonly T[],
  pred: (value: T, index: number, array: readonly T[]) => boolean ): T[] {
  const firstFalseIndex = arr.findIndex((val, idx, array) => !pred(val, idx, array));
  
  return firstFalseIndex === -1 ? [] : arr.slice(firstFalseIndex);
}
​