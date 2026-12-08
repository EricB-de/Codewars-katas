export const minValue = (values: number[]): number => {
    const uniqueSorted = [...new Set(values)].sort((a, b) => a - b);
    return Number(uniqueSorted.join(''));
};