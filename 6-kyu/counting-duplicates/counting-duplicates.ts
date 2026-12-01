export const duplicateCount = (text: string): number =>{
  const lower = text.toLowerCase();
  const seen: string[] = [];
  const counted: string[] = [];
​
  for (let i = 0; i < lower.length; i++) {
    const char = lower[i];
    
    if (seen.includes(char) && !counted.includes(char)) {
      counted.push(char);
    } else {
      seen.push(char);
    }
  }
​
  return counted.length;
}