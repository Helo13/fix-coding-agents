import * as fs from "node:fs";

// A system-prompt line for coding agents: read the error first, change a
// single thing, then let the test decide what is true.
const PROMPT =
  "Read the error message twice, change exactly one thing, and let the test tell you the truth — confidence is the bug, humility is the fix.";

function die(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (PROMPT.trim().length === 0) die("line must not be blank");
if (PROMPT.length > 200) die(`line must be 1 to 200 characters, got ${PROMPT.length}`);
if (PROMPT.includes("\n") || PROMPT.includes("\r")) die("line must be exactly one line");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", PROMPT, "utf8");
console.log(PROMPT);
