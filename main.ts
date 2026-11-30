// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// Writes one original, single-line defense of a weird food pairing to
// /output/entry.txt. Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The defense: raw instant noodles over vanilla ice cream. The salty
// crunch against the cold cream is the whole argument — texture,
// temperature and sweet-salty contrast in one bite.
const ENTRY =
  "Crushed raw instant noodles over vanilla ice cream sound like a dare, but the salty crunch against the cold cream turns the bowl into the world's weirdest sundae — and its best one.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUT_FILE}`);
}

main();
