import { mkdirSync as ensureFolder, writeFileSync as putFile } from "node:fs";

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const letterText =
  "I resign effective Friday. Handover: the 5:30 gym alarm has never worked, the 6:30 is a negotiation my log scores at two wins in 214 mornings, and the 7:15 panic is yours; it always was.";

ensureFolder(outFolder, { recursive: true });
putFile(`${outFolder}/entry.txt`, `${letterText}\n`, "utf8");
