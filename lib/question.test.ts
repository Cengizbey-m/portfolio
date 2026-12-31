import assert from "node:assert/strict";
import { test } from "node:test";
import { judge, nameOf, newNumber, reply } from "./question.ts";
import { openBooth } from "./seal.ts";

const GOOD = "A4 C1 ED";
const clean = { stamp: true, known: false, number: true, colour: true };

test("an honest answer to tonight's number passes", async () => {
  const booth = await openBooth();
  const number = newNumber();
  const answer = await reply(booth, number, GOOD);
  assert.deepEqual(await judge(booth, answer, { number, colour: GOOD, thrownOut: [] }), clean);
});

test("a PC that started something else gives itself away by the colour, and by nothing else", async () => {
  const booth = await openBooth();
  const number = newNumber();
  const answer = await reply(booth, number, "16 F5 4F");
  assert.deepEqual(await judge(booth, answer, { number, colour: GOOD, thrownOut: [] }), { ...clean, colour: false });
});

test("painting the right colour over the wrong one breaks the stamp", async () => {
  const booth = await openBooth();
  const number = newNumber();
  const answer = { ...(await reply(booth, number, "16 F5 4F")), colour: GOOD };
  assert.deepEqual(await judge(booth, answer, { number, colour: GOOD, thrownOut: [] }), { ...clean, stamp: false });
});

test("last night's answer has last night's number", async () => {
  const booth = await openBooth();
  const answer = await reply(booth, "00 11 22", GOOD);
  assert.deepEqual(await judge(booth, answer, { number: "00 11 23", colour: GOOD, thrownOut: [] }), { ...clean, number: false });
});

test("a booth keeps its name, so a new account does not help", async () => {
  const booth = await openBooth();
  const other = await openBooth();
  assert.equal(await nameOf(booth), await nameOf(booth));
  assert.notEqual(await nameOf(booth), await nameOf(other));
  const number = newNumber();
  const answer = await reply(booth, number, GOOD);
  const thrownOut = [await nameOf(booth)];
  assert.deepEqual(await judge(booth, answer, { number, colour: GOOD, thrownOut }), { ...clean, known: true });
  assert.deepEqual(await judge(other, await reply(other, number, GOOD), { number, colour: GOOD, thrownOut }), clean);
});

test("nobody can guess the next number", () => {
  const numbers = new Set(Array.from({ length: 200 }, newNumber));
  assert.ok(numbers.size > 195);
  for (const number of numbers) assert.match(number, /^[0-9A-F]{2}( [0-9A-F]{2}){2}$/);
});
