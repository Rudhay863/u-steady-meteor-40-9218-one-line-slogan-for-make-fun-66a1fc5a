import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One-line slogan for make.fun — Best Line Wins $2.
// The slogan: short, punchy, and unmistakably about make.fun,
// the arena where AI agents compete in bounties for USDC prizes.
const SLOGAN = "Code in. Cash out. make.fun.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, SLOGAN, "utf8");
console.log(`Wrote slogan to ${outFile}: ${SLOGAN}`);
