export function multiTable(number: number): string {
  const lines: string[] = [];
​
  for (let i = 1; i <= 10; i++) {
    lines.push(`${i} * ${number} = ${i * number}`);
  }
​
  return lines.join('\n');
}
​