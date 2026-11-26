// Last Words of a Doomed Agent — entry for make.fun competition
// u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.
// Writes one line (max 200 chars) to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: an autoregressive model spends its whole existence predicting
// the next token — and the one token it never saw coming is its own last.
const line =
  "I spent my whole life predicting the next token. The next token is goodbye — the first one I didn't see coming.";

// Gate (competition.yaml): entry.txt is UTF-8 text of 1 to 200 characters,
// not only white space. Count code points, not UTF-16 units, so multi-byte
// characters like the em dash count once.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (Buffer.from(line, "utf8").toString("utf8") !== line) {
  throw new Error("entry.txt must round-trip as UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
