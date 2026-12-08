// Viral AI One-Line Jokes — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Writes one original one-line joke (115 chars, single line, within the 280-char limit) to /output/entry.txt.
// Stdlib only, no network, no secrets, no input read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Original one-line joke, written for this bounty. 118 characters, one line.
const JOKE =
  "I told ChatGPT I was lonely, and it said, \"I can't feel your pain \u2014 but I can summarize it in three bullet points.\"";

if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error(`joke must be 1-280 chars on one line, got ${JOKE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
