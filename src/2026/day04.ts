import { lines } from "../utils/input";

export function part1(input: string) {
  const barcodes = lines(input);
  let totalCost = 0;
  for (const barcode of barcodes) {
    let cost = barcode.length;
    for (let size = 1; size < barcode.length; size++) {
      const arr = new Array(size).fill("?");
      let valid = true;
      for (let i = 0; i < barcode.length; i++) {
        const char = barcode.charAt(i);
        if (char == arr[i % size] || char == "?") continue;
        if (arr[i % size] == "?") {
          arr[i % size] = char;
        } else {
          valid = false;
          break;
        }
      }
      if (valid) {
        cost = size;
        break;
      }
    }
    totalCost += cost;
  }
  return totalCost;
}

export function part2(input: string) {
  const barcode = input.split("\n").join("");
  let cost = barcode.length;
  for (let size = 1; size < barcode.length; size++) {
    const arr = new Array(size).fill("?");
    let valid = true;
    for (let i = 0; i < barcode.length; i++) {
      const char = barcode.charAt(i);
      if (char == arr[i % size] || char == "?") continue;
      if (arr[i % size] == "?") {
        arr[i % size] = char;
      } else {
        valid = false;
        break;
      }
    }
    if (valid) {
      cost = size;
      break;
    }
  }
  return cost;
}

export const examples = [
  {
    input: `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`,
    part1: 16,
  },
  { input: "rgbrgbrgbr", part1: 3 },
  { input: "?rv", part1: 2 },
  { input: "o??v???y", part1: 5 },
  { input: "??bg?v??", part1: 4 },
  { input: "??b?????", part1: 1 },
  { input: "???", part1: 1 },
  {
    input: `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`,
    part2: 16,
  },
];
