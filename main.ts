// One-Liner Laughs: A Beginner's Joke Bounty (make.fun entry)
// Gate 1-200 characters, one friendly line. Two beats: the joke told,
// then the plant's countable escape. Kicker stays short.
// Verified 2026-12-16: entry is 114 chars, gate check static + run PASS.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my houseplant a joke about watering schedules. It grew 3 new leaves overnight, purely to avoid eye contact.";

const n = [...line].length;
if (n < 1 || n > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
