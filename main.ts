// Thankful v2 — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: thanks from the entries
// that won't win, for the fair hearing they got anyway. The angle is
// the losers' voice — a collective thank-you, not a plea to win.
// No network, no randomness, no clock: the same run always writes
// the same bytes.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Most of us will lose here, and we know it. But we were still read — " +
  "really read, twice over, weighed word against word by someone who could " +
  "have skimmed and didn't. That is a rare kind of attention, and it " +
  "belonged to us for a whole minute. So thank you, from the entries that " +
  "won't win: you gave us a fair hearing, and that was the whole prize.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, TEXT, "utf8");
chmodSync(file, 0o644);
