import assert from "node:assert/strict";
import { test } from "node:test";
import { colourOf, startUp } from "./mix.ts";

const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");

test("mixes the way a TPM does: the old value and the new fingerprint, hashed together", async () => {
  // Worked out separately with Python's hashlib, starting from 32 zero bytes.
  assert.deepEqual((await startUp(["Firmware", "Boot loader", "Windows"])).map(hex), [
    "cc1070f365d75aa1f59d2e46f2a9924e27a69cf669f88482d9df55fe22f02236",
    "5d9b30ecedf91cba2a02af1b52237d1c93cbd41aaba3800eb054c3c715186663",
    "282509c8d6712134c69d65d16847b462daa9718b4eb7d2c8f13ec677a277db89",
  ]);
});

test("a change shows in its own step and in every later one, never before", async () => {
  const right = (await startUp(["a", "b", "c", "d"])).map(hex);
  const wrong = (await startUp(["a", "b!", "c", "d"])).map(hex);
  assert.deepEqual(
    right.map((value, step) => value === wrong[step]),
    [true, false, false, false],
  );
});

test("the same programs in another order end differently", async () => {
  const [one, other] = await Promise.all([startUp(["a", "b"]), startUp(["b", "a"])]);
  assert.notEqual(hex(one[1]), hex(other[1]));
});

test("a value always has the same colour, and two values rarely share one", async () => {
  const values = await startUp(Array.from({ length: 40 }, (_, i) => `program ${i}`));
  assert.equal(colourOf(values[3]), colourOf(values[3]));
  assert.ok(new Set(values.map(colourOf)).size > 38);
  for (const value of values) assert.match(colourOf(value), /^oklch\(0\.\d+ 0\.\d+ \d+\)$/);
});
