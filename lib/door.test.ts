import assert from "node:assert/strict";
import { test } from "node:test";
import { fingerprint, letIn, type Lists } from "./door.ts";
import { openBooth, stamp } from "./seal.ts";

const microsoft = await openBooth();
const somebody = await openBooth();
const windows = "the loader of Windows";
const helper = "an old helper with a hole";
const lists: Lists = {
  trusted: { Microsoft: microsoft, "The board maker": await openBooth() },
  banned: new Set([await fingerprint(helper)]),
};

test("a file with a card that fits comes in, and the doorman knows whose card it is", async () => {
  const look = await letIn({ file: windows, card: await stamp(microsoft, windows) }, lists);
  assert.deepEqual(look, { by: "Microsoft", banned: false, enters: true });
});

test("no card, no entry", async () => {
  assert.deepEqual(await letIn({ file: "a cheat" }, lists), { by: undefined, banned: false, enters: false });
});

test("a card belongs to one file, so a copied one is worth nothing", async () => {
  const card = await stamp(microsoft, windows);
  assert.equal((await letIn({ file: "a cheat", card }, lists)).enters, false);
  assert.equal((await letIn({ file: `${windows}.`, card }, lists)).by, undefined);
});

test("a card from somebody the doorman has never heard of does not count", async () => {
  assert.equal((await letIn({ file: windows, card: await stamp(somebody, windows) }, lists)).enters, false);
});

test("the second list wins over the first", async () => {
  const look = await letIn({ file: helper, card: await stamp(microsoft, helper) }, lists);
  assert.deepEqual(look, { by: "Microsoft", banned: true, enters: false });
});
