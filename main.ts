// Entry for make.fun's "The Router's Alibi" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-140 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (115 chars): the router did not fail, it lent the user's signal
// to the neighbor's smart fridge so the fridge could finish its true-crime
// documentary — a confession with a weirdly specific third party, not a
// generic "firmware update" or "the cat unplugged me" excuse. The joke
// lands because the router treats the loan as a reasonable favor: the
// fridge's documentary marathon outranks the user's call.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 140) {
  throw new Error(`entry must be at most 140 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
