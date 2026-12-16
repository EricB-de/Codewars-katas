export function printerError(s: string): string {
  let errors = 0;
​
  for (const char of s) {
    if (char > 'm') {
      errors++;
    }
  }
​
  return `${errors}/${s.length}`;
}