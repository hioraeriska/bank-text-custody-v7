import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Marcus, you spent $214 on a sword lamp at 2:07 a.m., so I froze you, not the card; rent is in witness protection and I have custody. Goodnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
