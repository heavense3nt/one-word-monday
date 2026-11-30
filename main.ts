// One Word Monday — entry program.
//
// Writes a single original word to /output/entry.txt (the directory given
// by MAKEFUN_OUTPUT_DIR). The word is a name for Monday.
//
// Chosen word: "reboot"
//   - Monday is the week rebooting: two days powered down, then the whole
//     system has to start up again — groggy, slow, fans spinning.
//   - Everyone has felt a reboot. No explanation needed, and it is not one
//     of the first words anyone reaches for about Monday.
//   - Warm, not whiny: a reboot ends with everything working again.
//
// Self-check (mirrors the house gate): exactly one word, 1-16 characters,
// no whitespace, no punctuation, valid UTF-8. If the word ever stopped
// passing, the program would rather fail loudly than submit a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "reboot";

// Gate check, run before writing anything.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(`entry word must be 1-16 characters, got ${chars.length}`);
}
if (/\s/.test(WORD) || /[^\p{L}\p{N}]/u.test(WORD)) {
  throw new Error("entry must be exactly one word, no spaces or punctuation");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
