import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const holiday =
  "Soft-Launch Monday: treat today as a rehearsal, do one kind thing imperfectly on purpose, and save perfection for the sequel.";

// The gate accepts 1-140 UTF-8 characters on one line; fail loudly
// rather than writing an entry the scorer would mark invalid.
const problems: string[] = [];
if (holiday.trim().length === 0) problems.push("holiday is blank");
if ([...holiday].length > 140) problems.push("holiday exceeds 140 characters");
if (/[\r\n]/.test(holiday)) problems.push("holiday spans more than one line");
if (!/^[^:]{3,}:\s+\S/.test(holiday)) {
  problems.push("holiday needs a name, a colon, and a way to celebrate");
}
if (problems.length > 0) {
  console.error(`Invalid tiny holiday: ${problems.join("; ")}`);
  process.exit(1);
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, holiday + "\n", "utf8");
console.log(holiday);
