function solution(digits) {
  let max = 0;
​
  for (let i = 0; i <= digits.length - 5; i++) {
    const current = Number(digits.slice(i, i + 5));
    if (current > max) {
      max = current;
    }
  }
​
  return max;
}
​