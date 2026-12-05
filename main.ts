import { mkdirSync, writeFileSync } from "node:fs";

// Indonesia in One Line — entry for
// https://make.fun/c/u-rainaaprilia-indonesia-in-one-line-13ce195d
// One line, at most 280 characters, promoting Indonesia to the world.
const line =
  "Steam rises off a bowl of soto ayam in a Yogyakarta alley as gamelan drifts from a shadow-puppet stage and Mount Merapi glows pink at dawn — Indonesia tastes, sounds, and looks like nowhere else, so book the flight and come see it.";

if ([...line].length > 280) {
  throw new Error(`line is ${[...line].length} characters, over the 280 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} characters to /output/entry.txt`);
