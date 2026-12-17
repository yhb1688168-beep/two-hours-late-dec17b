// Two Hours Late, One Perfect Excuse
// One believable but ridiculous text to the boss after oversleeping,
// kept under 25 words. Writes the line to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Sorry I'm two hours late — my alarm and I had a disagreement about reality, and it won by staying silent.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n");
console.log(text);
