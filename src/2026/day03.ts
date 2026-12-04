import { grid } from "../utils/input";

const TREE = "#";

export function part1(input: string) {
  const map = grid(input);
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
  const map = grid(input);
  const xLen = map.length;
  const yLen = map[0]?.length!;
  let count = 0;
  for (let x = 0; x < xLen - 1; x++) {
    for (let y = 0; y < yLen - 1; y++) {
      if (map[x]![y] != TREE) continue;
      for (let i = x + 1; i < xLen; i++) {
        for (let j = y; j < yLen; j++) {
          if (map[i]![j] != TREE) continue;
          const xD = i - x;
          const yD = j - y;
          if (
            [x - yD, y + xD, i - yD, j + xD].filter(
              (val) => val >= 0 && val < Math.min(xLen, yLen),
            ).length != 4
          ) {
            continue;
          }
          if (map[x - yD]![y + xD] == TREE && map[i - yD]![j + xD] == TREE) {
            count++;
          }
        }
      }
    }
  }

  return count;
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
  //   {
  //     input: `
  // #######
  // #######
  // #######
  // #######
  // #######
  // #######
  // #######
  // `,
  //     part2: 196,
  //   },
];
