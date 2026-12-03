// The Worst Excuse for Replying k to a Three-Paragraph Message (v2)
//
// The excuse, in one line: the sender's three heartfelt paragraphs got
// the same treatment as a software licence — scrolled straight past to
// the bottom and rubber-stamped with the shortest possible "Accept".
// No animals, no read-alouds, no second opinions: just a thumb, a
// scroll, and a terms-and-conditions reflex.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 280;
const REPLY = "k";

function buildExcuse(): string {
  const opener = "I scrolled to the bottom of your three paragraphs";
  const middle = "like terms and conditions and hit Accept:";
  return `${opener} ${middle} ${REPLY}.`;
}

function assertGate(line: string): void {
  const problems: string[] = [];
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line.length > MAX_CHARS) problems.push(`over ${MAX_CHARS} characters`);
  if (line !== line.trim()) problems.push("leading or trailing space");
  if (!line.endsWith(`${REPLY}.`)) problems.push("must end with the reply itself");
  if (problems.length > 0) {
    throw new Error(`entry fails the gate: ${problems.join("; ")}`);
  }
}

const entry = buildExcuse();
assertGate(entry);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
