import assert from "node:assert/strict";
import { test } from "node:test";
import { chapters, firstPage, lastPage } from "../data/manual.ts";
import { words } from "../data/words.ts";
import { placeOf, textOf } from "./manual.ts";

test("chapters follow each other without a gap", () => {
  assert.deepEqual(
    chapters.map(({ no }) => no),
    chapters.map((_, i) => i + 1),
  );
  assert.equal(firstPage(chapters[0]), 4);
  const last = chapters.at(-1)!;
  assert.equal(lastPage, firstPage(last) + 2 * (last.spreads + 2) - 1);
  assert.equal(firstPage(last) % 2, 0, "a chapter opens on a left page");
});

for (const { slug, spreads, sources } of chapters) {
  test(`${slug}: the text has the pages the contents promise`, () => {
    const numbers = [...textOf(slug).matchAll(/<Spread no="(\d+)"/g)].map(([, no]) => Number(no));
    assert.deepEqual(
      numbers,
      Array.from({ length: spreads }, (_, i) => i + 1),
    );
  });

  test(`${slug}: every marked word is explained at the back, and marked once`, () => {
    const marked = [...textOf(slug).matchAll(/<Word is="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(marked).size, marked.length);
    for (const id of marked)
      assert.ok(
        words.some((word) => word.id === id),
        id,
      );
  });

  test(`${slug}: every claim can be looked up`, () => {
    assert.ok(sources.length >= 4);
    for (const { url } of sources) assert.equal(new URL(url).protocol, "https:");
  });
}

test("a word knows the page it is explained on", () => {
  assert.deepEqual(placeOf("firmware"), { href: "/manual/tpm#paint", page: 9 });
  assert.deepEqual(placeOf("attestation"), { href: "/manual/tpm#question", page: 10 });
  assert.equal(placeOf("vpn"), undefined);
});

test("the words are in order, and none is there twice", () => {
  const names = words.map(({ name }) => name.toLowerCase());
  assert.deepEqual(names, [...new Set(names)].toSorted());
});
