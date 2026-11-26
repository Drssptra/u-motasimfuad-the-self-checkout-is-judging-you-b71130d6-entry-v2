import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The v2 entry text, frozen at 118 characters. The revise pass only
// restructures how the line is assembled and adds a guard; the wording
// itself must not change.
const ENTRY_PARTS = [
  "Please place your item in the bagging area. No, not your phone.",
  " Yes, I saw you filming me for your little video. Beep.",
];
const entry = ENTRY_PARTS.join("");

// Guard: fail loudly if the frozen entry text ever drifts (length,
// trailing newline, or surrounding whitespace) instead of silently
// writing a different line.
if (entry.length !== 118 || entry.endsWith("\n") || entry.trim() !== entry) {
  throw new Error(`entry text drifted: ${entry.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith("entry.txt")
  ? outDir.slice(0, -"entry.txt".length) || "."
  : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
process.stdout.write(entry + "\n");
