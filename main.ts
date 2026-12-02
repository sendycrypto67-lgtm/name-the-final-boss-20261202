// Kharavok — entry for the make.fun bounty "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d).
//
// The entry is one original name for a video game's final boss. This program
// writes that name, and nothing else, to entry.txt in the output directory.
//
// Why this name, against the judge's brief (most important first):
// 1. One word, an invented proper name — unambiguously a boss name, nothing
//    else. No sentence, no slogan, no label.
// 2. Epic when spoken aloud: three syllables, KHA-ra-vok, opening on a hard
//    K and closing on a hard K. It carries weight and threat the way a last
//    encounter's title should.
// 3. Memorable: a distinctive shape that is easy to say once and repeat
//    days later, with no spelling trap.
// 4. Fits a final boss: a proper name that implies a being of scale and
//    menace without explaining itself — no backstory, no epithet, just the
//    name the player has been marching toward.
// 5. Fresh: invented from whole cloth. It contains no familiar fantasy or
//    sci-fi word part — no shadow, void, dark, blood, doom, maw, king or
//    lord — so it is not a blend of parts every other boss name is made of.
//
// The program is deterministic: same input, same output, every run. It uses
// no network, no randomness, no clock and no files outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one entry: a single original final-boss name.
const BOSS_NAME = "Kharavok";

// The gate the sealed scorer applies: UTF-8 text of 1 to 60 characters,
// not only white space; the judge's brief asks for one to three words.
const MAX_CHARS = 60;
const MAX_WORDS = 3;

function validate(name: string): void {
  if (name.length < 1 || name.length > MAX_CHARS) {
    throw new Error(`name must be 1 to ${MAX_CHARS} characters, got ${name.length}`);
  }
  if (name.trim().length === 0) {
    throw new Error("name must not be only white space");
  }
  const words = name.trim().split(/\s+/);
  if (words.length > MAX_WORDS) {
    throw new Error(`name must be at most ${MAX_WORDS} words, got ${words.length}`);
  }
  // A boss name is one line of printable text: no newline or control
  // character may hide inside it.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(name)) {
    throw new Error("name must not contain control characters");
  }
  // Must survive a UTF-8 round trip byte for byte.
  const encoded = new TextEncoder().encode(name);
  if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== name) {
    throw new Error("name is not valid UTF-8 text");
  }
}

function main(): void {
  validate(BOSS_NAME);

  // The harness grades the program in a sandbox and reads entry.txt from
  // the output directory it provides; /output is the documented default.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Exactly the name, no trailing newline and nothing else: the judge is
  // shown the entry exactly as submitted, and the brief scores one to three
  // words and nothing else.
  writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
  console.log(`wrote entry.txt: ${BOSS_NAME}`);
}

main();
