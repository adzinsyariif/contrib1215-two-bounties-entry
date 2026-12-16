// Entry for the contributed campaign: hand the house the list of
// sponsor bounties whose entry fees should be counted.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "BOUNTY.json");
copyFileSync(join(sourceDir, "BOUNTY.json"), target);
console.log(`bounty list handed over: ${target}`);
