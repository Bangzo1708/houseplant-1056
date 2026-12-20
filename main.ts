// One Line From a Houseplant That Has Given Up
//
// Three candidates considered:
//   A. "You only water me when guests are coming, so I have learned to
//      look thirsty for an audience."
//   B. "You turn my good side to the camera and my dry side to the wall;
//      I understand the arrangement."
//   C. "You bought a plastic plant to replace me and still forgot to dust
//      it; we have that in common now."
//
// Judged on: clearly a surrendered houseplant speaking; a complaint only
// a houseplant could make; any plant-killer feeling personally accused;
// deadpan resignation with no wink; brevity.
// A is specific but the guest-watering accusation is a familiar joke.
// B is visual, yet it reads more observant than given up.
// C wins: the replacement plant is the surrender made literal, the
// owner's neglect reaching even the plastic understudy is the twist, and
// the closing clause is the plant accepting its fate in the same breath
// that accuses — no generic plea for water anywhere.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The whole entry: one deadpan line, identical on every run.
const LINE =
  "You bought a plastic plant to replace me and still forgot to dust it; we have that in common now.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if ([...line].length > 160) {
    throw new Error("entry must be at most 160 characters");
  }
}

function main(): void {
  validate(LINE);

  // The output directory belongs to the grader; never chmod or remove it.
  // Creating it recursively is harmless if it already exists, and any
  // failure here should not stop us from attempting the write itself.
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  } catch {
    // Fall through: the write below will surface a real error if needed.
  }

  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
  chmodSync(OUTPUT_PATH, 0o644);
}

main();
