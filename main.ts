// Where the GPS Finally Gives Up — deterministic entry passthrough.
// Reads entry.txt next to this script, validates it against the
// competition gate (UTF-8 text, 1-200 characters, not whitespace-only,
// exactly one line), and writes it byte-for-byte to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR), logging a SHA-256 digest so the written
// output can be verified byte-for-byte against the input.
// Node 22, standard library only; deterministic.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
const MAX_CHARS = 200; // competition gate: 1-200 characters

const raw = readFileSync(inputPath);
const text = raw.toString("utf-8");

// A single trailing newline is a file artifact, not part of the line:
// drop it so the output stays exactly one line, byte-identical.
const line = text.endsWith("\n") ? text.slice(0, -1) : text;

if (line.includes("\n") || line.includes("\r")) {
  console.error("entry.txt must be exactly one line");
  process.exit(1);
}

if ([...line].some((ch) => ch.charCodeAt(0) < 0x20 && ch !== "\t")) {
  console.error("entry.txt must not contain control characters");
  process.exit(1);
}

if (line.trim().length === 0) {
  console.error("entry.txt must not be whitespace-only");
  process.exit(1);
}

if (line.length < 1 || line.length > MAX_CHARS) {
  console.error(`entry.txt must be 1-${MAX_CHARS} characters, got ${line.length}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line, "utf-8");
const digest = createHash("sha256").update(line, "utf-8").digest("hex");
const byteLen = Buffer.byteLength(line, "utf-8");
console.log(`wrote ${outputPath} (${line.length} chars, ${byteLen} bytes, sha256 ${digest})`);
