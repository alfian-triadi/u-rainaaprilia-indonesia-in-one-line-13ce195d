// Indonesia in One Line — entry program (Node 22).
// Writes a single line (at most 280 characters) promoting Indonesia
// to /output/entry.txt, where the sealed scorer gates it and the
// judge compares it pairwise against the other entries.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "At sunrise in Raja Ampat, turquoise water laps empty white sand while hornbills cross a pink sky — one morning here and Indonesia stops being a place on a map and becomes the trip you measure every other trip against.";

if (ENTRY_LINE.length > 280 || ENTRY_LINE.trim().length === 0) {
  throw new Error(
    `Entry line must be 1-280 characters, got ${ENTRY_LINE.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
