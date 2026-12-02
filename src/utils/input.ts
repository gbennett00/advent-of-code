import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export function readInput(year: number, day: number): string {
  const dd = String(day).padStart(2, "0");
  const path = resolve(process.cwd(), "inputs", String(year), `day${dd}.txt`);
  return readFileSync(path, "utf8").trimEnd();
}

export function lines(input: string): string[] {
  return input.split(/\r?\n/);
}

export function ranges(input: string): number[][] {
  return input.split(',').map(toRange)
}

export function grid(input: string): string[][] {
  return lines(input).map(l => l.split(''))
}

export function toRange(line: string) {
  return line.split('-').map(Number)
}
