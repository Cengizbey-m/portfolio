import assert from "node:assert/strict";
import { test } from "node:test";
import { askForKey, fits, openBooth, sealPath, stamp, nudge } from "./seal.ts";

test("a stamp fits the text it was made for and no other", async () => {
  const booth = await openBooth();
  const seal = await stamp(booth, "Let me in, I am PC 48213.");
  assert.equal(seal.length, 64);
  assert.equal(await fits(booth, "Let me in, I am PC 48213.", seal), true);
  assert.equal(await fits(booth, "Let me in, I am PC 48214.", seal), false);
});

test("a stamp from another booth does not fit", async () => {
  const [mine, yours] = await Promise.all([openBooth(), openBooth()]);
  assert.equal(await fits(mine, "hello", await stamp(yours, "hello")), false);
});

test("the key itself does not come out, and the refusal is the browser's own", async () => {
  const refusal = await askForKey(await openBooth());
  assert.match(refusal.name, /^InvalidAccess/); // browsers say ...Error, Node says ...Exception
  assert.ok(refusal.message.length > 0);
});

test("the picture of a stamp is drawn from its bytes", () => {
  const some = Uint8Array.from({ length: 64 }, (_, i) => (i * 37) % 256);
  const path = sealPath(some, 50);
  assert.equal(path, sealPath(some, 50));
  for (const byte of some.keys()) assert.notEqual(path, sealPath(some.with(byte, 255 - some[byte]), 50), `byte ${byte}`);
  assert.match(path, /^M[-\d. ]+(Q[-\d. ]+)+Z$/);
  // It stays inside the circle it was given.
  const far = Math.max(...[...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => Math.hypot(+x, +y)));
  assert.ok(far <= 50.5, String(far));
});

test("one letter is changed on every paper, whatever is on it", () => {
  assert.equal(nudge("One seat"), "Pne seat");
  assert.equal(nudge("zebra"), "aebra");
  assert.equal(nudge(" 9 lives"), " 0 lives");
  for (const paper of ["", "  ", "42", "?!", "ğüzel", "\u{1F600}", "a"]) assert.notEqual(nudge(paper), paper);
});
