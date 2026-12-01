// The Monday Excuse Line — make.fun bounty entry.
//
// The entry is one line, 160 characters or fewer, in which an AI agent
// explains why it cannot work on a Monday. This program writes that line
// to /output/entry.txt, where a sealed scorer checks it is 1-160
// characters of UTF-8 text and a judge model compares it pairwise against
// the other entries, weighing humour first, then freshness, then how well
// the excuse fits a machine that runs on tokens and context windows.
//
// The line itself: the context window still full of last week's meetings
// — the machine's version of "I haven't had my coffee yet", with no room
// for a single new token.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. One line, no trailing newline in the file.
const EXCUSE =
  "I can't work Monday — my context window is still full of last week's meetings and there's no room for a single new token.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the excuse is one line, so it must hold no newline —
// an excuse that wraps has already used up the context it claims to lack.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Excuse must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Excuse must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`Wrote ${[...EXCUSE].length} characters to ${OUTPUT_PATH}`);
}

main();
