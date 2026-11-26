// One-Line Office Jokes — make.fun entry.
// Writes one original office joke to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "Someone replaced the office coffee with decaf as a prank, and HR is now treating it as a workplace incident.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), joke);
console.log(joke);
