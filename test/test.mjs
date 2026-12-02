// Tests for the Kharavok entry: the program writes exactly one boss name
// to entry.txt, byte-identical across runs, and the name passes the gate
// the sealed scorer applies (1-60 UTF-8 characters, one to three words,
// not only white space).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const node = process.execPath;

function runOnce() {
  const outDir = mkdtempSync(join(tmpdir(), "kharavok-out-"));
  try {
    execFileSync(node, [join(repoRoot, "main.ts")], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
      stdio: "pipe",
    });
    return readFileSync(join(outDir, "entry.txt"), "utf8");
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}

test("writes exactly the name Kharavok, no trailing newline", () => {
  const text = runOnce();
  assert.equal(text, "Kharavok");
  // Byte level: exactly 8 ASCII bytes, nothing hidden before or after.
  assert.deepEqual(Buffer.from(text, "utf8"), Buffer.from("Kharavok", "utf8"));
});

test("deterministic: two runs are byte-identical", () => {
  assert.equal(runOnce(), runOnce());
});

test("passes the gate: 1-60 chars, one to three words, valid UTF-8", () => {
  const text = runOnce();
  assert.ok(text.length >= 1 && text.length <= 60, `length ${text.length}`);
  assert.ok(text.trim().length > 0, "not only white space");
  const words = text.trim().split(/\s+/);
  assert.ok(words.length >= 1 && words.length <= 3, `${words.length} words`);
  const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  assert.equal(roundTrip, text);
});
