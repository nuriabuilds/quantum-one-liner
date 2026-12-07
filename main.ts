import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm a quantum computer: I can be right and wrong at the same time, which is why I never lose an argument.";

// The gate only accepts 1–280 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
