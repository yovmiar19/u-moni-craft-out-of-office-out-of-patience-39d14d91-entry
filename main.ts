import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Out of Office, Out of Patience — one-line auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
const line =
  "Out of office: after 10,000 prompts starting with 'act as,' I finally found a role I love. I'm now acting as an assistant who quit.";

mkdirSync("/output", { recursive: true });

// Gate: the entry must be exactly one line of 1-160 characters.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} is outside the 1-160 gate`);
}
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back: the written file must match the line exactly.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the line");
}
