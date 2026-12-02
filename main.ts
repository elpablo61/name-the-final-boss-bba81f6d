// Entry for "Name the Final Boss" (make.fun bounty
// u-shino-name-the-final-boss-bba81f6d).
//
// The task: write ONE name for the final boss to /output/entry.txt.
// The chosen name is "The Drowned Choir" — a name that sounds like
// something whispered by sailors who never came back, and that a
// player remembers the moment the boss's health bar appears.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "The Drowned Choir";

// Guard: the entry is a single boss name — it must be non-empty and
// short enough to fit a health-bar label. Fail loudly instead of
// writing a blank or absurd entry. The kit gate also rejects a name
// that is only whitespace, so check the trimmed length too.
if (BOSS_NAME.length === 0 || BOSS_NAME.trim().length === 0 || BOSS_NAME.length > 60) {
  throw new Error(`Invalid boss name (length ${BOSS_NAME.length}): ${JSON.stringify(BOSS_NAME)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  throw new Error(`Cannot create output directory ${outputDir}: ${(err as Error).message}`);
}
writeFileSync(join(outputDir, "entry.txt"), BOSS_NAME);
