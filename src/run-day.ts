import { readInput } from "./utils/input";

type Answer = string | number | bigint;
type Part = "part1" | "part2";
type Example = { input: string } & { [P in Part]?: Answer };
type Day = { [P in Part]?: (input: string) => Answer } & { examples?: Example[] };

const args = process.argv.slice(2);
const useExample = args.includes("--example");
const [dayArg, yearArg] = args.filter(a => !a.startsWith("--"));
const day = Number(dayArg);
const year = Number(yearArg ?? new Date().getFullYear());

if (!day || day < 1 || day > 25) {
  console.error("Usage: npm run day -- <day> [year] [--example] [--part1|--part2]");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const mod: Day = await import(`./${year}/day${dd}.ts`);

const onlyPart = (["part1", "part2"] as const).find(p => args.includes(`--${p}`));
const allParts = onlyPart ? [onlyPart] : (["part1", "part2"] as const);
const parts = allParts.filter(p => mod[p]);

if (!useExample) {
  const input = readInput(year, day);
  for (const part of parts) {
    const start = performance.now();
    const answer = mod[part]!(input);
    const ms = performance.now() - start;
    const time = ms < 1000 ? `${ms.toFixed(2)} ms` : `${(ms / 1000).toFixed(2)} s`;
    console.log(`${part}: ${answer}  (${time})`);
  }
} else {
  if (!mod.examples?.length) {
    console.error(`src/${year}/day${dd}.ts has no \`examples\` export`);
    process.exit(1);
  }

  mod.examples.forEach((ex, i) => {
    // Strip the leading newline so examples can start on the line after the opening backtick.
    const input = ex.input.replace(/^\r?\n/, "").trimEnd();
    const checked = allParts.filter(p => ex[p] !== undefined);

    const hasExpected = ex.part1 !== undefined || ex.part2 !== undefined;
    if (hasExpected && !checked.length) return;

    for (const part of checked.length ? checked : parts) {
      const solve = mod[part];
      if (!solve) {
        console.log(`example ${i + 1} ${part}: not implemented`);
        continue;
      }
      const answer = solve(input);
      const expected = ex[part];
      let line = `example ${i + 1} ${part}: ${answer}`;
      if (expected === undefined) {
        line += "  (no expected answer)";
      } else if (String(answer) === String(expected)) {
        line += "  PASS";
      } else {
        line += `  FAIL (expected ${expected})`;
        process.exitCode = 1;
      }
      console.log(line);
    }
  });
}
