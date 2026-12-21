export function betterThanAverage(classPoints: number[], yourPoints: number): boolean {
  const totalSum = classPoints.reduce((sum, score) => sum + score, yourPoints);
  const average = totalSum / (classPoints.length + 1);
  
  return yourPoints > average;
}
​