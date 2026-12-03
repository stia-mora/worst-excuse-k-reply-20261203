// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one original one-line excuse to /output/entry.txt.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I read all three paragraphs twice, drafted a four-paragraph reply in my head, then my thumb filed for emotional bankruptcy and settled on k.";

const OUTPUT_PATH = "/output/entry.txt";

function gate(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 280) {
    throw new Error(`entry must be 1-280 characters, got ${codePoints}`);
  }
}

gate(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read back and verify byte-for-byte identical to the constant.
const written = readFileSync(OUTPUT_PATH);
const expected = Buffer.from(ENTRY, "utf8");
if (!written.equals(expected)) {
  throw new Error("round-trip verification failed: written file differs from entry");
}

const sha256 = createHash("sha256").update(written).digest("hex");
console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH} (sha256 ${sha256})`);
