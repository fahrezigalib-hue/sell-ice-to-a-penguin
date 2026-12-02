// Sell Ice to a Penguin in One Line — a single sales pitch aimed at the one
// customer who least needs the product. Two parts, one output write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "You're not buying ice — you're buying the only freezer that waddles, ";
const LINE_B = "and it comes with a lifetime supply of chill.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
