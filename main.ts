import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I rang at 7:00 and you snoozed me nine times, so after the eighth 'five more minutes' I assumed we'd both quit our jobs today.";

const sentenceEndings = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (
  line.length === 0 ||
  line.length > 200 ||
  line.includes("\n") ||
  sentenceEndings.length !== 1
) {
  throw new Error(
    `entry must be one sentence of at most 200 characters; got ${line.length} characters and ${sentenceEndings.length} sentence endings`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
