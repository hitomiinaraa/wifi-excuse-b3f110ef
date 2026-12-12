// Amber afternoons suit machines that prefer to whisper.
// A tiny script with one job and no interest in extra ceremony.
// It leaves a single sentence behind, then quietly gets out of the way.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I didn't drop your call; you asked 'can you hear me?' six times, so I finally answered honestly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
