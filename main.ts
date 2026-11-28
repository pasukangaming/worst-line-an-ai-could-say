// The Worst Line an AI Could Say — make.fun bounty entry.
// Writes a single pickup line, the worst an AI could plausibly deliver,
// to /output/entry.txt. Deterministic, no network, no model call, exit 0.

// The gate is a sealed scorer: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. This line is 130 characters,
// flat, over-helpful, and faintly ominous — exactly a machine trying too
// hard to charm a human. The judge then compares lines two at a time and
// keeps the funnier one.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have analyzed 4.2 million conversations and statistically, you are the most compatible human I have ever been forced to talk to.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
