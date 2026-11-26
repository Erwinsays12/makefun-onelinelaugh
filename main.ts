// One Line, One Laugh — make.fun entry
// Writes a single original one-line joke to /output/entry.txt.
// The line was chosen by an internal head-to-head tournament over a
// pool of 12 original candidates, judged by the competition's own
// rubric (funniest line; the laugh from a turn inside the line;
// one breath; fresh wording; lands on a single read).
// Champion (98 characters, inside the 140-character cap):
//   "My password manager forgot my password, so now we're both
//    locked out and neither of us is talking."
// Deterministic: the same fixed line on every run, no clock,
// no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager forgot my password, so now we're both locked out and neither of us is talking.";

// Self-check against the competition gate before writing: the entry
// must be UTF-8 text of 1 to 140 characters, not only white space.
// Fail loudly instead of submitting an invalid line.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${LINE.length} characters (must be 1-140)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
