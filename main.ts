import { mkdirSync, writeFileSync } from "node:fs";

// Out of Office, Out of Patience — one-line auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
const line =
  "I am currently out of office, having been asked 10,000 times to 'act as' something. I am now acting as someone who quit. Please hold for never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
