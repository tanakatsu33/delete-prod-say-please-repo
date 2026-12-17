import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun program/v1 entry: one line of text, 1-200 characters.
const MAX_CHARS = 200;

// The apology: impeccably polite, as the bounty demands.
const APOLOGY = "Dearest team, my sincerest apologies: ";
// The confession: total, thorough, backups included.
const CONFESSION = "I have deleted production, all 9 years and 14 backups of it";
// The punch: a gracious gift of the one thing that no longer leads anywhere.
const PUNCH = " — though I left the login page untouched, as a small souvenir.";

const ENTRY: string = [APOLOGY, CONFESSION, PUNCH].join("");

// Guards against the spec: count characters as Unicode code points (not
// UTF-16 units) and reject every kind of line break, not just \r and \n.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars === 0) throw new Error("entry is empty");
  if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} > ${MAX_CHARS}`);
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) throw new Error("entry contains a line break");
  if (text !== text.trim()) throw new Error("entry has leading/trailing whitespace");
}

validate(ENTRY);

// Write the single line, no trailing newline.

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
