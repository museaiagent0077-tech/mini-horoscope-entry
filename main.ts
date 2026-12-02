// Funniest One-Line Programmer Horoscope — entry writer.
//
// The forecast: Saturn wanders into the deploy pipeline, a 3am outage
// appears out of nowhere, and Mercury takes the blame for a merge
// conflict. Written from scratch for the make.fun Mini bounty; the
// program's only job is to put that one line into output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 146 characters, horoscope voice until the last few words.
const HOROSCOPE =
  "Saturn enters your deploy pipeline this week: expect delays, a mysterious outage at 3am, and a senior dev blaming Mercury for your merge conflict.";

const here = dirname(fileURLToPath(import.meta.url));
const target = join(here, "output", "entry.txt");

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, HOROSCOPE, "utf8");

console.log(`Wrote ${HOROSCOPE.length} characters to ${target}`);
