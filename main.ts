// Your Houseplant's One-Line Review of You
// A program that writes the plant's own one-line review of its caretaker
// to /output/entry.txt. Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review, in the plant's own voice: honest about the watering,
// the light, and the neglect — and the one small routine it can rely on.
const LINE =
  "He only waters me before guests arrive, so I've learned to droop on cue — honestly, it's the one routine either of us keeps.";

const MAX_CHARS = 199;

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
