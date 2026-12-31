import assert from "node:assert/strict";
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
