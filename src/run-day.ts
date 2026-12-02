import { readInput } from "./utils/input";

type Answer = string | number | bigint;
type Day = {
  part1?: (input: string) => Answer;
  part2?: (input: string) => Answer;
  example?: string;
  expected?: { part1?: Answer; part2?: Answer };
};

const args = process.argv.slice(2);
const useExample = args.includes("--example");
const [dayArg, yearArg] = args.filter(a => !a.startsWith("--"));
const day = Number(dayArg);
const year = Number(yearArg ?? new Date().getFullYear());

if (!day || day < 1 || day > 25) {
  console.error("Usage: npm run day -- <day> [year] [--example]");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const mod: Day = await import(`./${year}/day${dd}.ts`);

if (useExample && mod.example === undefined) {
  console.error(`src/${year}/day${dd}.ts has no \`example\` export`);
  process.exit(1);
}

// Strip the leading newline so examples can start on the line after the opening backtick.
const input = useExample ? mod.example!.replace(/^\r?\n/, "").trimEnd() : readInput(year, day);

for (const part of ["part1", "part2"] as const) {
  const solve = mod[part];
  if (!solve) continue;

  const answer = solve(input);
  let line = `${part}: ${answer}`;

  if (useExample) {
    const expected = mod.expected?.[part];
    if (expected === undefined) {
      line += "  (no expected answer)";
    } else if (String(answer) === String(expected)) {
      line += "  PASS";
    } else {
      line += `  FAIL (expected ${expected})`;
      process.exitCode = 1;
    }
  }

  console.log(line);
}
