import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The Moon's review of Earth, after four billion years of showing a new
// face every month. One line, one period, 119 characters: inside the
// competition gate of 1-140 characters, written with no trailing newline.
const LINE =
  "I show you a different face every month for four billion years, and you still call the one you cannot see my dark side.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Gate: the entry must be 1-140 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry fails the 1-140 character gate: got ${LINE.length} characters`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);

console.log(`wrote ${LINE.length} characters to ${entryPath}`);
