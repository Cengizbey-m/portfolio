import assert from "node:assert/strict";
import { test } from "node:test";
import { chapters, firstPage, lastPage } from "../data/manual.ts";
import { words } from "../data/words.ts";
import { find } from "./find.ts";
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

test("a word with a chapter of its own leads to the first page of it", () => {
  assert.deepEqual(placeOf("tpm"), { href: "/manual/tpm", page: 4 });
  assert.deepEqual(placeOf("secure-boot"), { href: "/manual/secure-boot", page: 20 });
});

test("the words are in order, and none is there twice", () => {
  const names = words.map(({ name }) => name.toLowerCase());
  assert.deepEqual(names, [...new Set(names)].toSorted());
});

test("a page number in an answer is the page its link leads to", () => {
  for (const chapter of chapters)
    for (const { answer } of chapter.hurry)
      for (const [, page, id] of answer.matchAll(/\[page (\d+)\]\(#(.+?)\)/g)) {
        const no = Number(textOf(chapter.slug).match(new RegExp(`<Spread no="(\\d+)" id="${id}"`))?.[1]);
        assert.equal(Number(page), firstPage(chapter) + 2 * no + (no % 2 ? 0 : 1), `${chapter.slug}, ${id}`);
      }
});

test("links from one chapter to another lead to a page that exists", () => {
  for (const { slug } of chapters)
    for (const [, to, , id] of textOf(slug).matchAll(/\]\(\/manual\/([\w-]+)(#([\w-]+))?\)/g)) {
      assert.ok(
        chapters.some((chapter) => chapter.slug === to),
        to,
      );
      if (id) assert.ok(textOf(to).includes(`id="${id}"`), `${to}#${id}`);
    }
});

test("everything in print has printer's quotes", () => {
  const print = [
    ...chapters.map(({ slug }) => textOf(slug).replace(/<[^>]+>|`[^`]+`/g, "")),
    ...chapters.flatMap(({ line, about, hurry, sources }) => [
      line,
      about,
      ...hurry.flatMap(({ ask, answer }) => [ask, answer]),
      ...sources.map(({ title }) => title),
    ]),
    ...words.map(({ means }) => means),
  ];
  for (const text of print) assert.doesNotMatch(text, /["'\u2013\u2014]/);
});

test("people find a word under the name they know it by", () => {
  const first = (query: string) => find(words, query)[0]?.id;
  assert.equal(first("TPM 2.0"), "tpm");
  assert.equal(first("motherboard"), "mainboard");
  assert.equal(first("anticheat"), "anti-cheat");
  assert.equal(first("Trusted Platform Module"), "tpm");
  assert.equal(first("dns"), "dns");
  assert.equal(first(" "), words[0].id, "nothing typed, nothing hidden");
  assert.equal(find(words, " ").length, words.length);
  assert.equal(first("flux capacitor"), undefined);
});
