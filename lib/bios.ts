/**
 * A BIOS to practise on. Nothing in here touches the computer it runs on: it is a list of pages and one function that
 * says what a key does. The switch lies exactly where the makers put it (data/boards.ts), the rest are real settings
 * that every board has under some name.
 */
import type { Board } from "../data/boards.ts";

export type Option = {
  label: string;
  /** What the right side of the screen says about it. */
  help: string;
  /** A switch. The first value is what the shop delivers. */
  values?: readonly string[];
  /** A page inside the page. */
  rows?: readonly Option[];
  /** Nothing to change, only something to read. */
  reads?: string;
  /** Asks a question first. */
  asks?: Question;
};

type Question = "save" | "leave" | "clear";

export type Setup = {
  tabs: readonly { label: string; rows: readonly Option[] }[];
  goal: { path: readonly string[]; value: string };
};

export type Key = "power" | "setup" | "tick" | "up" | "down" | "left" | "right" | "enter" | "esc" | "save" | "yes" | "no";

export type State = {
  where: "off" | "logo" | "menu" | "windows";
  tab: number;
  /** The row under the cursor on every open page, from the outside in. */
  rows: readonly number[];
  /** By path. Gone when somebody leaves without saving. */
  changed: Readonly<Record<string, string>>;
  saved: Readonly<Record<string, string>>;
  cleared: boolean;
  /** How often Windows was faster than the finger. */
  missed: number;
  /** An open list of values, and the one under the cursor. */
  list?: { at: number };
  ask?: Question;
};

export const start: State = { where: "off", tab: 0, rows: [0], changed: {}, saved: {}, cleared: false, missed: 0 };

const nameOf = (path: readonly string[]) => path.join(" > ");

/** The page that is open, and the row under the cursor. */
export function here(state: State, setup: Setup) {
  const tab = setup.tabs[state.tab];
  const title = [tab.label];
  let rows = tab.rows;
  for (const at of state.rows.slice(0, -1)) {
    title.push(rows[at].label);
    rows = rows[at].rows!;
  }
  const row = state.rows.at(-1)!;
  return { title, rows, row, option: rows[row] };
}

/** What a switch says at the moment, saved or not. */
export function valueOf(option: Option, title: readonly string[], { changed, saved }: State) {
  const name = nameOf([...title, option.label]);
  return changed[name] ?? saved[name] ?? option.values?.[0];
}

export const tpmReady = ({ saved }: State, { goal }: Setup) => saved[nameOf(goal.path)] === goal.value;

export function press(state: State, key: Key, setup: Setup): State {
  switch (state.where) {
    case "off":
    case "windows":
      return key === "power" ? { ...state, where: "logo", cleared: false } : state;
    case "logo":
      if (key === "setup") return { ...state, where: "menu", tab: 0, rows: [0], changed: {} };
      return key === "tick" ? { ...state, where: "windows", missed: state.missed + 1 } : state;
    case "menu":
      return state.ask ? answer(state, key) : state.list ? pick(state, key, setup) : move(state, key, setup);
  }
}

const step = (at: number, key: Key, count: number) => (at + (key === "down" || key === "right" ? 1 : count - 1)) % count;

function move(state: State, key: Key, setup: Setup): State {
  const { title, rows, row, option } = here(state, setup);
  const outside = state.rows.slice(0, -1);
  switch (key) {
    case "up":
    case "down":
      return { ...state, rows: [...outside, step(row, key, rows.length)] };
    case "left":
    case "right":
      return outside.length ? state : { ...state, tab: step(state.tab, key, setup.tabs.length), rows: [0] };
    case "enter":
      if (option.rows) return { ...state, rows: [...state.rows, 0] };
      if (option.values) return { ...state, list: { at: option.values.indexOf(valueOf(option, title, state)!) } };
      return option.asks ? { ...state, ask: option.asks } : state;
    case "esc":
      return outside.length ? { ...state, rows: outside } : { ...state, ask: "leave" };
    case "save":
      return { ...state, ask: "save" };
    default:
      return state;
  }
}

function pick(state: State, key: Key, setup: Setup): State {
  const { list, ...closed } = state;
  const { title, option } = here(state, setup);
  const values = option.values!;
  switch (key) {
    case "up":
    case "down":
      return { ...state, list: { at: step(list!.at, key, values.length) } };
    case "enter":
      return { ...closed, changed: { ...state.changed, [nameOf([...title, option.label])]: values[list!.at] } };
    case "esc":
      return closed;
    default:
      return state;
  }
}

function answer(state: State, key: Key): State {
  const { ask, ...closed } = state;
  if (key === "no" || key === "esc") return closed;
  if (key !== "yes" && key !== "enter") return state;
  if (ask === "clear") return { ...closed, cleared: true };
  const saved = ask === "save" ? { ...state.saved, ...state.changed } : state.saved;
  return { ...closed, where: "windows", saved, changed: {} };
}

/* ------------------------------------------------------------------------------------------- the pages */

export function setupFor({ chip, tpm, set }: Board): Setup {
  const intel = chip === "Intel";
  const main: Option[] = [
    {
      label: "BIOS Version",
      reads: "2.0",
      help: "The program you are looking at. The board maker sends out new versions for years.",
    },
    { label: "Processor", reads: intel ? "Intel Core" : "AMD Ryzen", help: "The one with the clerk inside." },
    { label: "Memory", reads: "32 GB", help: "What the board has found in its slots." },
    {
      label: "System Date",
      reads: "01/01/2009",
      help: "A date like this means the small battery on the board is empty. Then many websites stop working, too.",
    },
  ];
  const parts: Option[] = [
    {
      label: "CPU Configuration",
      help: "Everything about the processor.",
      rows: [
        { label: "Active Cores", values: ["All", "4", "2"], help: "You paid for all of them." },
        {
          label: intel ? "Hyper-Threading" : "SMT Mode",
          values: ["Enabled", "Disabled"],
          help: "Lets every core work on two things at a time.",
        },
      ],
    },
    {
      label: intel ? "XMP" : "EXPO",
      values: ["Off", "Profile 1"],
      help: "Lets the memory run at the speed that is printed on its box. Off in many PCs, and nobody notices.",
    },
    {
      label: "USB Configuration",
      rows: [{ label: "USB Keyboard", values: ["Enabled", "Disabled"], help: "Guess." }],
      help: "Ports.",
    },
  ];
  const boot: Option[] = [
    {
      label: "Boot Option #1",
      values: ["Windows", "USB stick", "Network"],
      help: "Who may start first. To install a new system from a stick, people come here.",
    },
    {
      label: "Fast Boot",
      values: ["Enabled", "Disabled"],
      help: "Skips a few checks. It also leaves you less time to press the key.",
    },
    {
      label: "CSM",
      values: ["Disabled", "Enabled"],
      help: "An old way to start, for systems older than Windows 8. Best left off.",
    },
  ];
  const security: Option[] = [
    { label: "Administrator Password", reads: "Not set", help: "A password for this menu. Write it down if you set one." },
    { label: "Secure Boot", reads: "Off", help: "Another switch that games ask for, and another chapter." },
  ];
  const exit: Option[] = [
    { label: "Save Changes and Reset", asks: "save", help: "The same as F10." },
    { label: "Discard Changes and Exit", asks: "leave", help: "As if you had never been here." },
  ];

  const page = (label: string, rows: readonly Option[]) => ({ label, rows });
  const folder = (label: string, rows: readonly Option[]): Option => ({ label, rows, help: `Opens a page: ${label}.` });
  const tabs =
    tpm[0] === "Settings"
      ? [page("Main", main), page("Settings", [...parts, folder("Security", security)]), page("Boot", boot), page("Exit", exit)]
      : [page("Main", main), page("Advanced", parts), page("Boot", boot), page("Security", security), page("Exit", exit)];

  const switches: Option[] = [
    { label: tpm.at(-1)!, values: ["Disabled", set], help: "Opens the booth. The clerk has been in there the whole time." },
    { label: "Clear TPM", asks: "clear", help: "Throws all keys away. This is not the one you are looking for." },
  ];

  /** Puts the switch at the end of its path and makes the pages that are missing on the way. */
  const place = (rows: readonly Option[], way: readonly string[]): Option[] => {
    if (!way.length) return [...rows, ...switches];
    const [next, ...rest] = way;
    const at = rows.findIndex(({ label }) => label === next);
    if (at < 0) return [...rows.slice(0, 1), folder(next, place([], rest)), ...rows.slice(1)];
    return rows.map((row, i) => (i === at ? { ...row, rows: place(row.rows!, rest) } : row));
  };

  return {
    tabs: tabs.map(({ label, rows }) => (label === tpm[0] ? page(label, place(rows, tpm.slice(1, -1))) : page(label, rows))),
    goal: { path: tpm, value: set },
  };
}
