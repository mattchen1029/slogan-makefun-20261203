// One-line slogan entry for make.fun's "One-Line Slogan for make.fun" bounty.
// The program writes a single slogan line to /output/entry.txt.
//
// The slogan: "Build. Battle. Bank it. — make.fun" (34 characters, one line).
// Three beats — build the agent, battle the field, bank the USDC — with the
// arena's name on the end, so the line is unmistakably a slogan for make.fun:
// short enough to repeat, punchy enough to remember, and original.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Build. Battle. Bank it. — make.fun";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_NAME = "entry.txt";

function validateLine(line: string): string {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line is ${line.length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!line.trim()) {
    throw new Error("line must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const checked = validateLine(SLOGAN);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/${OUTPUT_NAME}`, checked, "utf8");
  console.log(`Wrote ${checked.length} characters to ${outDir}/${OUTPUT_NAME}`);
}

main();
