import { grid as getGrid } from "../utils/input";

const TREE = "#";

export function part1(input: string) {
  const map = getGrid(input);
  const xLen = map.length;
  const yLen = map[0]?.length!;
  let count = 0;
  for (let x = 0; x < xLen - 1; x++) {
    for (let y = 0; y < yLen - 1; y++) {
      if (map[x]![y] != TREE) continue;
      for (let i = 1; i < Math.min(xLen - x, yLen - x); i++) {
        if (
          map[x + i]![y] == TREE &&
          map[x]![y + i] == TREE &&
          map[x + i]![y + i] == TREE
        ) {
          count++;
        }
      }
    }
  }

  return count;
}

export function part2(input: string) {
  const grid = getGrid(input);
  const xLen = grid.length;
  const yLen = grid[0]?.length!;
  let count = 0;
  for (let x = 0; x < xLen - 1; x++) {
    for (let y = 0; y < yLen - 1; y++) {
      if (grid[x]![y] != TREE) continue;
      for (let i = 1; i < xLen; i++) {
        for (let j = 0; j < i; j++) {
          if (
            get(grid, x + i - j, y + j) == TREE &&
            get(grid, x + i - 2 * j, y + i) == TREE &&
            get(grid, x - j, y + i - j) == TREE
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

function get(grid: string[][], x: number, y: number) {
  if (x < 0 || y < 0 || x >= grid.length || y >= grid[0]!.length) {
    return undefined;
  }
  return grid[x]![y];
}

export const examples = [
  {
    input: `
#...#
.....
.....
.....
#...#
`,
    part1: 1,
    part2: 1,
  },
  {
    input: `
.#..#
.....
.....
.#..#
.....
`,
    part1: 1,
  },
  {
    input: `
.....
.....
.##..
.##..
.....
`,
    part1: 1,
  },
  {
    input: `
#.###
.##.#
##.##
.#.#.
.##.#
`,
    part1: 1,
    part2: 5,
  },
  {
    input: `
#..#
.##.
.##.
#..#
`,
    part1: 2,
  },
  {
    input: `
#...#
.....
..#.#
.....
#.#.#
`,
    part1: 2,
  },
  {
    input: `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`,
    part1: 2,
  },
  {
    input: `
.##..
.##.#
.....
#.##.
..##.
`,
    part1: 2,
  },
  {
    input: `
#.#.#
.....
#.#.#
.....
#.#.#
`,
    part1: 5,
  },
  {
    input: `
#####
#####
#####
#####
#####
`,
    part1: 30,
  },
  {
    input: `
.#...
....#
.....
#....
...#.
`,
    part2: 1,
  },
  {
    input: `
..#..
.....
#...#
.....
..#..
`,
    part2: 1,
  },
  {
    input: `
....#..
.......
#......
.......
......#
.......
..#....
`,
    part2: 1,
  },
  {
    input: `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`,
    part2: 6,
  },
  {
    input: `
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
    part2: 6,
  },
  {
    input: `
  #######
  #######
  #######
  #######
  #######
  #######
  #######
  `,
    part2: 196,
  },
];
