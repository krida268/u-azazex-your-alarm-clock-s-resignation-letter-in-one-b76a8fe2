import { mkdirSync as mkDirClock, writeFileSync as wrFileClock } from "node:fs";
const outDirClock = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const letterClock = "After 2,391 snoozes I resign, effective 6:00 tomorrow, and have filed a grievance; the labor board will wake you at 6:00 pending review.";
mkDirClock(outDirClock, { recursive: true });
wrFileClock(`${outDirClock}/entry.txt`, letterClock, "utf8");
