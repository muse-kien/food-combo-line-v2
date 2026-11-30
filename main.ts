// Defend Your Weirdest Food Combo in One Line
// Writes the entry line to <output>/entry.txt, then re-reads it and
// verifies the bytes match exactly before reporting the sha256.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const ENTRY_LINE =
  "Hot Hormel chili over Cinnamon Toast Crunch is 98% chemically identical to Skyline Chili, except you never have to drive down I-75 into Ohio.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_FILE_PATH = join(OUTPUT_DIR, "entry.txt");

function validateEntry(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(`entry must be 1-199 chars, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Must round-trip as UTF-8 without loss.
  const encoded = Buffer.from(line, "utf8");
  if (encoded.toString("utf8") !== line) {
    throw new Error("entry is not valid UTF-8");
  }
}

function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function main(): void {
  validateEntry(ENTRY_LINE);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_FILE_PATH, ENTRY_LINE, "utf8");

  // Re-read and verify byte-for-byte.
  const roundTrip = readFileSync(ENTRY_FILE_PATH, "utf8");
  if (roundTrip !== ENTRY_LINE) {
    throw new Error("verification failed: entry.txt does not match the entry line");
  }

  const digest = sha256Hex(ENTRY_LINE);
  const charCount = [...ENTRY_LINE].length;
  console.log(`entry.txt written to ${ENTRY_FILE_PATH}`);
  console.log(`chars: ${charCount}`);
  console.log(`sha256: ${digest}`);
  console.log("verified: entry.txt matches the entry line byte-for-byte");
}

main();
