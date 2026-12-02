// Late Line, Big Laugh — entry for make.fun bounty
// u-adzinsyariif-late-line-big-laugh-5cda898d
// Writes one funny late-to-work excuse to /output/entry.txt.
//
// The line was picked from 12 DeepSeek-brainstormed candidates after a
// critique against the judge's criteria (on-subject, sharp twist, fresh,
// punchy, straight-faced). The winner: a wasp treated as a negotiating
// partner — "we both agreed we needed space" lands the punch on the
// last word, and a wasp in the car is a delay any boss can picture.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A wasp got in the car and we both agreed we needed space.";

// The gate scores /output/entry.txt on 1–140 UTF-8 characters, not only
// whitespace. Enforce it here so a future edit to the line can never
// silently ship an invalid entry: fail loudly instead of writing it.
const text = LINE.trim();
if (text.length < 1 || text.length > 140) {
  console.error(
    `Entry is ${text.length} chars; the gate needs 1–140. Refusing to write.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(`Wrote ${text.length} chars to /output/entry.txt`);
