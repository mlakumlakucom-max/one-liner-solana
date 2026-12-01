// Solana one-liner: writes a single pitch line to /output/entry.txt.
// The line pitches the network itself — what it does, who it's for —
// to someone who has never used it: no coin, no price, no promised return.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Send money to anyone on Earth for less than a penny — on Solana it arrives before you can blink.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
