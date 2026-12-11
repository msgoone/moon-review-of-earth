// One Line: The Moon's Review of Earth — one line, written to /output/entry.txt.
// The Moon reviews Earth after four billion years: five stars for the tides,
// minus one because the tenants started staring back.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  // The em dash (\u2014) is written as an escape so the source file stays
  // plain ASCII; the output file carries the real em-dash character.
  "Four billion years of tides on Earth, five stars \u2014 but I am docking one: the tenants started staring back.";

// The grader writes to /output; OUTPUT_DIR overrides it when the harness sets one.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Fail loudly instead of shipping a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}

// No trailing newline: the gate counts characters, and the size tie-break
// rewards the smaller text. The file holds exactly the line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(`entry: ${LINE.length} characters written to ${join(outDir, "entry.txt")}`);
