export function addLength(str: string): string[] {
  return str.split(" ").map(word=>{
    return `${word} ${word.length}`
  });
}