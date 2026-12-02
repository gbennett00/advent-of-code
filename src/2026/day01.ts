import { lines } from "../utils/input";

export function part1(input: string) {
  const ids = lines(input).map(Number);
  const map = new Map<number, number>();
  for (const id of ids) {
    const curr = map.get(id);
    if (!curr) {
      map.set(id, 1);
    } else {
      map.set(id, curr + 1);
    }
  }
  return [...map]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map((val) => val[0])
    .reduce((sum, prev) => sum * prev);
}

export function part2(input: string) {
    const ids = lines(input).map(Number);
    const map = new Map<number, number>();
    for (const id of ids) {
      const curr = map.get(id);
      if (!curr) {
        map.set(id, 1);
      } else {
        map.set(id, curr + 1);
      }
    }
    return [...map]
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .map((val) => val[0])
      .reduce((sum, prev) => sum * prev);
  }

export const examples = [
  {
    input: `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`,
    part1: 186276,
    part2: 193050,
  },
];
