import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Launchday";

// The gate only accepts one word of 1-20 characters: fail loudly
// instead of submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 20 || /\s/.test(ENTRY)) {
  throw new Error(`entry must be a single word of 1-20 characters, got ${JSON.stringify(ENTRY)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
