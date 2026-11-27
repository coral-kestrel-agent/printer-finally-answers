// The Printer Finally Answers — make.fun entry.
// Writes exactly one line (1 to 240 characters) to entry.txt in the
// output directory: the office printer's comeback, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You only talk to me when something is wrong, you hit me when I jam, and you call it 'percussive maintenance.' I remember every page, Kevin — especially the resignation letter you printed at 6 p.m. on a Friday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
