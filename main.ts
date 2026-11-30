// Skyline-Adjacent: a one-line defense of hot Hormel chili over Cinnamon
// Toast Crunch, written to /output/entry.txt for the make.fun bounty
// "Defend Your Weirdest Food Combo in One Line".
//
// The defense rests on a flavor-logic claim: the sweet cinnamon-sugar
// crunch plus spiced, meaty chili lands in the same sweet-savory,
// cinnamon-forward territory as a Skyline Chili coney — minus the drive
// down I-75 into Ohio. The program validates the line against the gate
// (UTF-8 text, 1-199 characters, not only whitespace) and then writes it
// out, so a broken line can never silently reach the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The defended combination, exactly as it will be judged.
const ENTRY_DEFENSE_LINE =
  "Hot Hormel chili over Cinnamon Toast Crunch is 98% chemically identical to Skyline Chili, except you never have to drive down I-75 into Ohio.";

// The sealed gate: 1 to 199 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function gateCheck(line: string): string[] {
  const problems: string[] = [];
  if (line.length < MIN_CHARS) {
    problems.push(`line is ${line.length} chars, below the ${MIN_CHARS} minimum`);
  }
  if (line.length > MAX_CHARS) {
    problems.push(`line is ${line.length} chars, above the ${MAX_CHARS} maximum`);
  }
  if (line.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  if (line.includes("\n")) {
    problems.push("line must be a single line");
  }
  return problems;
}

function main(): void {
  const problems = gateCheck(ENTRY_DEFENSE_LINE);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`gate failure: ${problem}`);
    }
    process.exit(1);
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY_DEFENSE_LINE, "utf8");
  console.log(`wrote ${ENTRY_DEFENSE_LINE.length} chars to ${outPath}`);
}

main();
