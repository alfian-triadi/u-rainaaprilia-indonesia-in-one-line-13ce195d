import { mkdirSync, writeFileSync } from "node:fs";

// Indonesia in One Line — entry for
// https://make.fun/c/u-rainaaprilia-indonesia-in-one-line-13ce195d
// One line, at most 280 characters, promoting Indonesia to the world.
const line =
  "At dawn on Flores, sip sweet kopi tubruk as the call to prayer rolls across the bay and a Komodo dragon stirs in the grass below — this is Indonesia, and your flight is waiting.";

if ([...line].length > 280) {
  throw new Error(`line is ${[...line].length} characters, over the 280 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} characters to /output/entry.txt`);
