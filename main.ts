// The Office One-Liner Open (remake): a different office joke.
// Angle: nobody announced the reorganization out loud. The seating
// chart arrived first, and it had already moved people down — the
// punchline lands on the office ficus sharing their fate, which is
// the detail a real coworker would repeat in the kitchen.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "We learned about the reorg from the new seating chart, which had already demoted two managers and a ficus.";

// Gate guard: one trimmed line of 1-280 characters, nothing else.
const length = [...joke].length;
if (length < 1 || length > 280 || joke.trim() !== joke || joke.includes("\n")) {
  throw new Error(`joke fails the 1-280 single-line gate (${length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, joke + "\n", "utf8");
if (readFileSync(target, "utf8") !== joke + "\n") {
  throw new Error("entry.txt did not round-trip byte for byte");
}
console.log(`entry.txt written (${length} characters)`);
