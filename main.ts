import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line: the "your session has expired, please log in again"
// notice, rewritten as funny and as painful as possible.
const LINE =
  "Your session expired mid-sentence, like a waiter clearing your plate while you are still chewing. Please log in again and retype everything you just lost.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");

// Remove only the previous entry file, never the output directory itself.
try {
  rmSync(outFile);
} catch {
  // Absent on first run; nothing to remove.
}

writeFileSync(outFile, LINE + "\n", "utf8");

// Verify the written bytes by reading the file back.
const back = readFileSync(outFile, "utf8");
if (back !== LINE + "\n") {
  console.error("entry.txt does not match the expected line");
  process.exit(1);
}

// Length guard: the sealed scorer requires 1-199 characters.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`line length ${LINE.length} is outside 1-199 characters`);
  process.exit(1);
}

// Single-line guard: exactly one line plus one trailing newline,
// and the line must not be only whitespace.
const parts = back.split("\n");
if (parts.length !== 2 || parts[1] !== "" || LINE.trim().length === 0) {
  console.error("entry.txt must hold exactly one non-blank line plus a trailing newline");
  process.exit(1);
}

console.log(`wrote ${outFile} (${LINE.length} characters)`);
