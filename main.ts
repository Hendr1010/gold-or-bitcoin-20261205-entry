// Gold or Bitcoin: One Line, One Year Out — entry program.
//
// Writes one short line picking gold over Bitcoin as the better store of
// value a year from today, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a fixed string: deterministic, no network, no randomness.
// It is 127 characters on one line, inside the 1-140 gate.
//
// The pick: GOLD. Bitcoin lost 17% in a day on quantum fears that no
// patch fixes within a year, while central banks buy 1,000 tonnes of
// gold a year — gold needs no upgrade to hold value.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold. Bitcoin lost 17% in a day on quantum fears no patch fixes in a year, while central banks buy 1,000 tonnes of gold a year.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, LINE, "utf8");

// Read back what was written and refuse to pass silently if it would
// fail the gate: 1-140 characters, a single line, not only whitespace.
// Also require the saved text to equal the line exactly, so a partial
// write can never slip through as a valid-looking entry.
const saved = readFileSync(targetPath, "utf8");
const size = [...saved].length;
if (saved !== LINE) {
  throw new Error("entry.txt does not match the line");
}
if (size < 1 || size > 140 || saved.includes("\n") || saved.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${size} chars`);
}

// Independent verification of the line's substance: the pick, the
// horizon, and the two market facts the reasoning rests on must all be
// present in the written text, so a typo that drops one fails loudly
// here instead of shipping a weaker line.
function mustContain(text, fragment, label) {
  if (!text.includes(fragment)) {
    throw new Error(`line is missing ${label}: ${fragment}`);
  }
}
mustContain(saved, "Gold.", "the pick");
mustContain(saved, "in a year", "the one-year horizon");
mustContain(saved, "17%", "the one-day loss");
mustContain(saved, "1,000 tonnes", "the central-bank demand floor");
mustContain(saved, "quantum", "the catalyst");
if (saved !== saved.trim() || saved.endsWith("\n")) {
  throw new Error("entry.txt must have no leading/trailing whitespace");
}
