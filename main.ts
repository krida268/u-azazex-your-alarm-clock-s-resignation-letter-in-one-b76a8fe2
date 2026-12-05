import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const first = "Effective tomorrow I resign: you hired me for one brave 6:30, not nine separate surrenders ";
const second = "at nine-minute intervals; please collect your handover note from the nightstand.";
const entry = first + second;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
