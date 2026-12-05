// The Pettiest Line a Program Ever Delivered
// Writes one line (<=140 chars) to /output/entry.txt:
// the pettiest thing a piece of software has ever done to a person.
// The line: a spellchecker that refuses to believe its own user exists —
// a concrete, absurdly small betrayal, with the punch in the last clause.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Every time I type my own name, the spellchecker underlines it in red, as if eleven years of employment were a typo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the write landed byte-identical before reporting success.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt read-back mismatch");
}
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside the 1-140 gate`);
}
console.log(`wrote entry.txt (${chars} chars, verified byte-identical)`);
