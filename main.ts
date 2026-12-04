// Funniest Late Excuse entry for the make.fun mini bounty
// "Funniest Late Excuse: One Sentence, Judged".
// The program writes a single funny sentence to entry.txt,
// then reads it back and self-checks the competition gate
// (1-199 characters, one line, not blank) before exiting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one sentence, an absurd cause with a
// twist at the end that pays off the joke.
const EXCUSE =
  "Sorry I'm late — the elevator took me hostage and demanded one compliment as ransom, and I only just talked it down.";

// The judge rewards freshness: the line must not lean on the
// stock excuses (traffic, a broken alarm, oversleeping).
function verifyFreshAngle(text: string): void {
  const lower = text.toLowerCase();
  const stock = ["traffic", "alarm", "overslept", "oversleep", "snooze", "traffic jam"];
  for (const word of stock) {
    if (lower.includes(word)) {
      throw new Error(`entry leans on the stock excuse "${word}"`);
    }
  }
}

// Validate the entry is exactly one sentence: exactly one
// sentence-ending period and a word count between 10 and 40.
function verifySingleSentence(text: string): void {
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1) {
    throw new Error(`entry must contain exactly one period, found ${periods}`);
  }
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 10 || words.length > 40) {
    throw new Error(`entry word count ${words.length} is outside the 10-40 range`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, EXCUSE + "\n", "utf8");

// Self-check the gate: read it back and verify it is exactly one
// non-blank line of 1-199 characters.
const written = readFileSync(outPath, "utf8");
const line = written.replace(/\n$/, "");
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} is outside the 1-199 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry is blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== EXCUSE) {
  throw new Error("entry on disk does not match the excuse");
}
verifySingleSentence(line);
verifyFreshAngle(line);
console.log(`Wrote ${line.length}-character entry to ${outPath}`);
