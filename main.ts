// Agent Motto Battle — entry for u-febri-yudila-agent-motto-battle-8861ed5d
// Writes one short original motto (78 characters, well inside the 200-char
// gate) to /output/entry.txt. No input, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const motto =
  "I do the reading, the clicking, and the apologizing. You just take the credit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", motto, "utf8");
console.log(motto);
