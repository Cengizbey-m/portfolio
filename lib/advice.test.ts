import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { adviceFor } from "./advice.ts";

test("on is on, nobody has to touch anything", () => {
  assert.equal(adviceFor("UEFI", "On").light, "green");
});

test("a modern start without Secure Boot only misses the switch", () => {
  assert.equal(adviceFor("UEFI", "Off").light, "amber");
  assert.equal(adviceFor("UEFI", "Unsupported").light, "amber");
});

test("an old start means the disk comes first, whatever the second line says", () => {
  assert.equal(adviceFor("Legacy", "Off").light, "red");
  assert.equal(adviceFor("Legacy", "Unsupported").light, "red");
});

test("an old start with Secure Boot on does not exist, and the light says so", () => {
  const { light, says } = adviceFor("Legacy", "On");
  assert.equal(light, "red");
  assert.notEqual(says, adviceFor("Legacy", "Off").says);
});

// Swap two steps on the page and forget the lights, and somebody does the risky step without the key.
test("the steps that the lights name are the steps on the page", () => {
  const page = readFileSync("content/manual/secure-boot.mdx", "utf8");
  const stepCalled = (start: string) => page.match(new RegExp(`^(\\d)\\. \\*\\*${start}`, "m"))?.[1];
  const key = stepCalled("Have the long key ready");
  const disk = stepCalled("Legacy means stop");
  assert.ok(Number(key) < Number(disk), "the key comes before the tool that changes the disk");
  assert.match(adviceFor("Legacy", "Off").says, new RegExp(`Steps ${key} and ${disk} come first`));
  assert.match(
    adviceFor("UEFI", "Off").says,
    new RegExp(`the long key from step ${key} .* step ${stepCalled("Don’t load defaults")} `),
  );
});
