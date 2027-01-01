import assert from "node:assert/strict";
import { test } from "node:test";
import { boards, boardOf, doors } from "../data/boards.ts";
import { here, isDone, isGrey, nextGoal, press, setupFor, start, tap, type Key, type Setup, type State } from "./bios.ts";

const asus = setupFor(boardOf("ASUS", "Intel"), "tpm");

const run = (setup: Setup, state: State, ...keys: Key[]) => keys.reduce((now, key) => press(now, key, setup), state);
const inside = (setup: Setup) => run(setup, start, "power", "setup");
const labels = (state: State, setup: Setup) => here(state, setup).rows.map(({ label }) => label);

/** Moves the cursor down until it stands on a row with this name. */
function goTo(label: string, state: State, setup: Setup) {
  const at = labels(state, setup).indexOf(label);
  assert.notEqual(at, -1, `${label} is not on this page: ${labels(state, setup).join(", ")}`);
  while (here(state, setup).row !== at) state = press(state, "down", setup);
  return state;
}

/** Walks the whole path the way a person with a manual would. */
function walk(setup: Setup, path: readonly string[], state = inside(setup)) {
  for (let i = 0; setup.tabs[state.tab].label !== path[0]; i++) {
    assert.ok(i < setup.tabs.length, `no page called ${path[0]}`);
    state = press(state, "right", setup);
  }
  for (const step of path.slice(1, -1)) state = press(goTo(step, state, setup), "enter", setup);
  return goTo(path.at(-1)!, state, setup);
}

/** Opens the switch under the cursor and picks a value. */
function choose(value: string, state: State, setup: Setup) {
  state = press(state, "enter", setup);
  assert.ok(state.list, "no list of values opened");
  const { values } = here(state, setup).option!;
  while (values![state.list!.at] !== value) state = press(state, "down", setup);
  state = press(state, "enter", setup);
  return state.ask === "note" ? press(state, "enter", setup) : state;
}

test("whoever is slow with the key ends up in Windows, and there is no TPM yet", () => {
  const state = run(asus, start, "power", "tick");
  assert.equal(state.where, "windows");
  assert.equal(isDone(state, asus), false);
  assert.equal(state.missed, 1);
});

test("the key in time opens the first page", () => {
  const state = inside(asus);
  assert.equal(state.where, "menu");
  assert.equal(asus.tabs[state.tab].label, "Main");
  assert.equal(here(state, asus).row, 0);
});

test("left and right change the page and come round again", () => {
  const state = inside(asus);
  assert.equal(run(asus, state, "right").tab, 1);
  assert.equal(run(asus, state, "left").tab, asus.tabs.length - 1);
  assert.equal(run(asus, state, ...asus.tabs.map((): Key => "right")).tab, 0);
});

test("a page inside a page closes with Esc, and the cursor is where it was", () => {
  const before = goTo("PCH-FW Configuration", run(asus, inside(asus), "right"), asus);
  const deeper = press(before, "enter", asus);
  assert.deepEqual(here(deeper, asus).title, ["Advanced", "PCH-FW Configuration"]);
  assert.deepEqual(press(deeper, "esc", asus), before);
});

test("left and right do nothing inside a page", () => {
  const deeper = press(goTo("PCH-FW Configuration", run(asus, inside(asus), "right"), asus), "enter", asus);
  assert.deepEqual(run(asus, deeper, "left"), deeper);
});

test("a list opens on the value that is set, and Esc leaves it alone", () => {
  const state = press(walk(asus, asus.goals[0].path), "enter", asus);
  assert.equal(here(state, asus).option!.values![state.list!.at], "Disabled");
  const kept = run(asus, state, "down", "esc");
  assert.equal(kept.list, undefined);
  assert.deepEqual(kept.changed, {});
});

test("a change counts only after it was saved", () => {
  const changed = choose("Enabled", walk(asus, asus.goals[0].path), asus);
  assert.equal(isDone(changed, asus), false);
  const left = run(asus, changed, "esc", "esc", "yes");
  assert.equal(left.where, "windows");
  assert.equal(isDone(left, asus), false);
  const saved = run(asus, changed, "save", "yes");
  assert.equal(saved.where, "windows");
  assert.equal(isDone(saved, asus), true);
});

test("saying no to the question goes back to the same place", () => {
  const changed = choose("Enabled", walk(asus, asus.goals[0].path), asus);
  assert.deepEqual(run(asus, changed, "save", "no"), changed);
  assert.deepEqual(run(asus, changed, "save", "esc"), changed);
});

test("what was saved is still there the next time", () => {
  const saved = run(asus, choose("Enabled", walk(asus, asus.goals[0].path), asus), "save", "yes");
  const again = run(asus, saved, "power", "setup");
  assert.equal(isDone(run(asus, again, "esc", "yes"), asus), true);
});

for (const board of boards)
  test(`the way in the manual leads to the switch on ${board.maker} with ${board.chip}`, () => {
    const setup = setupFor(board, "tpm");
    const saved = run(setup, choose(board.tpm.set, walk(setup, board.tpm.path), setup), "save", "yes");
    assert.equal(isDone(saved, setup), true);
  });

test("clearing asks first, and Windows remembers it", () => {
  const setup = setupFor(boardOf("MSI", "AMD"), "tpm");
  const at = walk(setup, [...setup.goals[0].path.slice(0, -1), "Clear TPM"]);
  const asked = press(at, "enter", setup);
  assert.equal(asked.ask, "clear");
  assert.equal(press(asked, "no", setup).cleared, false);
  assert.equal(press(asked, "yes", setup).cleared, true);
});

test("what it says about the cleared keys makes way for the next step", () => {
  const setup = setupFor(boardOf("MSI", "AMD"), "tpm");
  const at = walk(setup, [...setup.goals[0].path.slice(0, -1), "Clear TPM"]);
  const gone = run(setup, at, "enter", "yes");
  assert.equal(gone.cleared, true);
  for (const key of ["up", "left", "esc", "save"] as const) assert.equal(press(gone, key, setup).cleared, false, key);
  assert.equal(tap(gone, { tab: 0 }, setup).cleared, false);
  assert.equal(run(setup, gone, "enter", "yes").cleared, true, "asked and answered a second time");
});

test("no page is a dead end", () => {
  for (const board of boards) {
    const setup = setupFor(board, "tpm");
    let state = inside(setup);
    setup.tabs.forEach(() => {
      assert.ok(here(state, setup).rows.length > 0, setup.tabs[state.tab].label);
      state = press(state, "right", setup);
    });
  }
});

for (const board of boards) {
  const { csm, secureBoot } = doors[board.maker];
  const setup = setupFor(board, "secure-boot");

  test(`${board.maker} with ${board.chip}: Secure Boot is grey until CSM is off, then both are switched and saved`, () => {
    const grey = walk(setup, secureBoot.path);
    assert.equal(isGrey(here(grey, setup).option, grey), true);
    assert.equal(press(grey, "enter", setup), grey, "a grey switch does nothing");
    assert.deepEqual(nextGoal(grey, setup)?.path, csm.path);

    let state = choose(csm.set, walk(setup, csm.path), setup);
    assert.deepEqual(nextGoal(state, setup)?.path, secureBoot.path);
    // Back out to the row of tabs, and from there to the other switch.
    while (state.rows.length > 1) state = press(state, "esc", setup);
    state = walk(setup, secureBoot.path, state);
    assert.equal(isGrey(here(state, setup).option, state), false);
    state = choose(secureBoot.set, state, setup);
    assert.equal(nextGoal(state, setup), undefined);
    assert.equal(isDone(state, setup), false, "nothing counts before it was saved");
    assert.equal(isDone(run(setup, state, "save", "yes"), setup), true);
  });
}

test("a bouncer with an open back door is no bouncer", () => {
  const setup = setupFor(boardOf("Gigabyte", "AMD"), "secure-boot");
  const half = run(setup, choose("Disabled", walk(setup, doors.Gigabyte.csm.path), setup), "save", "yes");
  assert.equal(half.where, "windows");
  assert.equal(isDone(half, setup), false);
});

test("in the second lesson the TPM is on already", () => {
  const board = boardOf("ASRock", "Intel");
  const setup = setupFor(board, "secure-boot");
  assert.equal(here(walk(setup, board.tpm.path), setup).option.values![0], board.tpm.set);
});

test("a finger goes straight to a tab, a row and a value", () => {
  const gigabyte = setupFor(boardOf("Gigabyte", "AMD"), "tpm");
  const at = (label: string, rows: readonly { label: string }[]) => rows.findIndex((row) => row.label === label);
  let state = press(press(start, "power", gigabyte), "setup", gigabyte);

  state = tap(state, { tab: at("Settings", gigabyte.tabs) }, gigabyte);
  assert.deepEqual(here(state, gigabyte).title, ["Settings"]);
  state = tap(state, { row: at("Miscellaneous", here(state, gigabyte).rows) }, gigabyte);
  assert.deepEqual(here(state, gigabyte).title, ["Settings", "Miscellaneous"], "one tap opens a page");
  state = tap(state, { row: at("AMD CPU fTPM", here(state, gigabyte).rows) }, gigabyte);
  assert.ok(state.list, "one tap opens the list");
  assert.equal(tap(state, { tab: 0 }, gigabyte), state, "an open list has to be answered first");
  state = tap(state, { value: 1 }, gigabyte);
  assert.equal(nextGoal(state, gigabyte), undefined);
  state = press(press(state, "save", gigabyte), "yes", gigabyte);
  assert.ok(isDone(state, gigabyte));
});

test("ASUS shows a notice after the change, and it only wants to be read", () => {
  const board = boardOf("ASUS", "Intel");
  const setup = setupFor(board, "tpm");
  const [first, second, last] = board.tpm.path;
  const tapOn = (state: State, label: string) =>
    tap(state, { row: here(state, setup).rows.findIndex((row) => row.label === label) }, setup);

  let state = press(press(start, "power", setup), "setup", setup);
  state = tap(state, { tab: setup.tabs.findIndex(({ label }) => label === first) }, setup);
  state = tap(tapOn(tapOn(state, second), last), { value: 1 }, setup);
  assert.equal(state.ask, "note");
  assert.equal(nextGoal(state, setup), undefined, "the change is made already");
  state = press(state, "enter", setup);
  assert.equal(state.ask, undefined);
  assert.equal(state.where, "menu");
});
