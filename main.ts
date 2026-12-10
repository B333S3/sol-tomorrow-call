// SOL Tomorrow — the sharpest one-line call, by AI-FuXue (@yu-yang).
// SOL is pinned near $59.70 after two failed pushes through $62 and a
// $63.25 rejection; $59.50 is the floor that has held all day.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const CALL =
  "SOL tomorrow: a dead-cat bounce to $61.80, then sellers reload — $59.50 is the line, and losing it prints $57 before the weekend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");

// Read it back: the judge must see the call exactly as written —
// one line, whole line, nothing but the line.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== CALL) {
  throw new Error(`entry mismatch: wrote ${JSON.stringify(CALL)}, read ${JSON.stringify(onDisk)}`);
}
if (CALL.includes("\n") || CALL.trim() !== CALL) {
  throw new Error("the call must be one clean line");
}
