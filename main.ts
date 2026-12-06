// make.fun entry for "The Friday Ship Lie-Off" (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be).
// One line, 1-140 chars: the convincing lie a developer tells themselves right before a Friday ship.
// Writes the line to /output/entry.txt (set OUTPUT_DIR to write elsewhere on a local run).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Criterion 1 needs the Friday ship on the page, so the line names it (4:55 on a Friday).
// The lie: an untested rollback reframed as a flawless track record, doubled down at the end.
const LIE =
  "Fine to ship at 4:55 on a Friday: the rollback script has never once failed. Never once been run, but never once failed.";

const MAX_CHARS = 140;

function checkGate(text: string): number {
  const chars = [...text].length;
  if (text.trim() === "") throw new Error("entry is only white space");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (chars > MAX_CHARS) throw new Error(`entry is ${chars} chars; the gate takes at most ${MAX_CHARS}`);
  return chars;
}

const chars = checkGate(LIE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LIE, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
