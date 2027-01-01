"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { keys, type Board } from "@/data/boards";
import { unlock } from "@/lib/achievements";
import { here, isDone, isGrey, nextGoal, press, setupFor, start, tap, valueOf } from "@/lib/bios";
import type { Key, Lesson, Question, Setup, Spot, State } from "@/lib/bios";
import { sfx } from "@/lib/sound";
import "./practice.css";

/** So long the logo stays. A real one is often faster, but nobody learns anything from losing five times in a row. */
const LOGO = 6000;

const KEYS: Record<string, Key> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  Enter: "enter",
  Escape: "esc",
  F10: "save",
  Delete: "setup",
  F2: "setup",
  y: "yes",
  n: "no",
};

type Props = {
  board: Board;
  lesson: Lesson;
  /** More buttons, shown while the monitor is off. */
  tools?: ReactNode;
  /** The whole way at once, for people with the real menu in front of them. */
  ways?: ReactNode;
  /** The caption. */
  children: ReactNode;
};

/** A monitor with a BIOS on it that can't break anything. */
export function Practice({ board, lesson, tools, ways, children }: Props) {
  const setup = useMemo(() => setupFor(board, lesson), [board, lesson]);
  const [state, setState] = useState(start);
  const screen = useRef<HTMLDivElement>(null);
  const ready = state.where === "windows" && isDone(state, setup);
  const enter = keys[board.maker].split(" or ").at(-1)!;

  const go = (next: State) => {
    if (next === state) return;
    setState(next);
    sfx.move();
    if (next.where === "windows" && isDone(next, setup)) unlock("manual-bios");
  };
  const hit = (key: Key) => go(press(state, key, setup));

  useEffect(() => {
    if (state.where !== "logo") return;
    const timer = setTimeout(() => setState((now) => press(now, "tick", setup)), LOGO);
    return () => clearTimeout(timer);
  }, [state.where, setup]);

  function onKeyDown(event: KeyboardEvent) {
    const key = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    // A focused button keeps its own Enter.
    if (!key || (key === "enter" && event.target !== screen.current)) return;
    if (state.where !== "menu" && key !== "setup") return;
    event.preventDefault();
    hit(key);
  }

  const push = (key: Key) => {
    hit(key);
    screen.current?.focus({ preventScroll: true });
  };

  const button = (key: Key, label: ReactNode, name?: string) => (
    <button
      type="button"
      className={key === "power" ? "btn btn-small" : "btn btn-small btn-line"}
      aria-label={name}
      onClick={() => push(key)}
    >
      {label}
    </button>
  );

  return (
    <figure className="fm-page fm-plate" data-ink="sky" onKeyDown={onKeyDown}>
      <div className="fm-stage">
        <div className="pc">
          <div
            ref={screen}
            className="pc-screen"
            data-where={state.where}
            tabIndex={state.where === "off" ? -1 : 0}
            role="application"
            aria-label="Practice BIOS. The arrow keys, Enter, Escape and F10 work in here."
          >
            {state.where === "off" ? (
              <button type="button" className="pc-power" onClick={() => push("power")}>
                <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeWidth="9" strokeLinecap="round">
                  <circle cx="50" cy="50" r="44" fill="#0f6e72" stroke="#0b1522" strokeWidth="8" />
                  <path d="M50 25v23M35 34a23 23 0 1 0 30 0" stroke="#fffaf0" />
                </svg>
                Press the power button
              </button>
            ) : null}
            {state.where === "logo" ? <Logo board={board} /> : null}
            {state.where === "menu" ? (
              <Menu state={state} setup={setup} onTap={(spot) => go(tap(state, spot, setup))} hit={hit} />
            ) : null}
            {state.where === "windows" ? lesson === "tpm" ? <TpmWindow ready={ready} /> : <SystemWindow ready={ready} /> : null}
          </div>
          <i className="pc-light" data-on={state.where !== "off" || undefined} />
        </div>
      </div>
      <div className="fm-panel">
        {state.where === "off" ? tools : null}
        <div className="fm-tools pc-keys">
          {state.where === "windows" ? button("power", "Restart") : null}
          {state.where === "logo" ? button("setup", enter) : null}
          {state.where === "menu" && !state.ask ? (
            <>
              {button("left", "←", "Left")}
              {button("up", "↑", "Up")}
              {button("down", "↓", "Down")}
              {button("right", "→", "Right")}
              {button("enter", "Enter")}
              {button("esc", "Esc")}
              {button("save", "F10")}
            </>
          ) : null}
          {state.ask === "note" ? (
            button("enter", "OK")
          ) : state.ask ? (
            <>
              {button("yes", "Yes")}
              {button("no", "No")}
            </>
          ) : null}
        </div>
        <p className="fm-says" role="status">
          {state.where === "logo"
            ? `Press ${enter} now. Many people miss it the first time.`
            : hint(state, setup, ready, SAYS[lesson])}
        </p>
        {ways}
        <figcaption>
          <b /> {children}
        </figcaption>
      </div>
    </figure>
  );
}

/** What the boxes in the middle of the screen ask. */
const ASKS: Record<Question, string> = {
  save: "Save the changes and restart?",
  leave: "Leave without saving?",
  clear: "This deletes every key in the TPM. Go on?",
  note: "Notice: BitLocker may ask for its recovery key after this change.",
};

/** What the line below the monitor says, where the two lessons differ. */
const SAYS: Record<Lesson, { way: (path: string, set: string) => string; chosen: string; notYet: string; done: string }> = {
  tpm: {
    way: (path, set) => `The signs said: ${path}. It has to say “${set}”.`,
    chosen: "That’s the one. Now save with F10.",
    notYet: "Windows still finds no TPM. Either the switch is off, or it wasn’t saved. Restart and have another look.",
    done: "Done. On your own PC it works the same way, it only looks different.",
  },
  "secure-boot": {
    way: (path, set) => `Go to ${path}. It has to say “${set}”.`,
    chosen: "Both are set. Now save with F10.",
    notYet: "It still says Off. It takes both switches and then F10. Restart and have another look.",
    done: "It is on. From now on the PC checks every card before Windows starts.",
  },
};

function hint(state: State, setup: Setup, ready: boolean, says: (typeof SAYS)[Lesson]) {
  const next = nextGoal(state, setup);
  if (state.where === "off") return "Nothing on this screen can break. Your own PC doesn’t notice any of it.";
  if (state.cleared) return "You pressed Clear and said yes. On a real PC the keys would be gone now, and your PIN with them.";
  if (ready) return says.done;
  if (state.where === "windows")
    return state.missed > 0 && !Object.keys(state.saved).length
      ? "Windows was faster. Restart and press the key as soon as the logo shows."
      : says.notYet;
  if (state.ask === "save") return "Say yes, or nothing is saved.";
  if (state.ask === "leave")
    return next ? "This way out saves nothing." : "Careful, that way your change is lost. Say no and press F10.";
  if (state.ask === "clear") return "This is the button to leave alone. Say no.";
  if (state.ask === "note") return "A real ASUS board shows a notice at this point, too. Read it, then press OK.";
  return next ? says.way(next.path.join(" > "), next.set) : says.chosen;
}

function Logo({ board }: { board: Board }) {
  return (
    <div className="pc-logo">
      <b>{board.maker}</b>
      <p>Press {keys[board.maker]} to enter the BIOS</p>
      <i style={{ "--time": `${LOGO}ms` } as CSSProperties} />
    </div>
  );
}

function Menu({
  state,
  setup,
  onTap,
  hit,
}: {
  state: State;
  setup: Setup;
  onTap: (spot: Spot) => void;
  hit: (key: Key) => void;
}) {
  const { title, rows, row, option } = here(state, setup);
  const help = isGrey(option, state) ? option.needs!.help : option.help;
  return (
    <div className="bios">
      <p className="bios-top">
        The Fine BIOS <span>Practice copy</span>
      </p>
      <ul className="bios-tabs">
        {setup.tabs.map(({ label }, at) => (
          <li key={label} data-on={at === state.tab || undefined} onClick={() => onTap({ tab: at })}>
            {label}
          </li>
        ))}
      </ul>
      <div className="bios-page">
        <div>
          {title.length > 1 ? <p className="bios-way">{title.join(" > ")}</p> : null}
          <ul className="bios-rows">
            {rows.map((entry, at) => (
              <li
                key={entry.label}
                data-on={at === row || undefined}
                data-grey={isGrey(entry, state) || undefined}
                onClick={() => onTap({ row: at })}
              >
                <span>
                  {entry.rows ? "▸ " : ""}
                  {entry.label}
                </span>
                {entry.values ? <b>[{valueOf(entry, title, state)}]</b> : entry.reads ? <span>{entry.reads}</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <p className="bios-help">{help}</p>
      </div>
      <p className="bios-keys">
        <span>←→ Page</span> <span>↑↓ Row</span> <span>Enter Open</span> <span>Esc Back</span> <span>F10 Save</span>
      </p>
      {state.list ? (
        <div className="bios-box">
          <p>{option.label}</p>
          <ul>
            {option.values!.map((value, at) => (
              <li key={value} data-on={at === state.list!.at || undefined} onClick={() => onTap({ value: at })}>
                {value}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {state.ask ? (
        <div className="bios-box">
          <p>{ASKS[state.ask]}</p>
          <p>
            {state.ask === "note" ? (
              <span onClick={() => hit("enter")}>OK (Enter)</span>
            ) : (
              <>
                <span onClick={() => hit("yes")}>Yes (Y)</span> <span onClick={() => hit("no")}>No (N)</span>
              </>
            )}
          </p>
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {state.ask
          ? ASKS[state.ask]
          : state.list
            ? option.values![state.list.at]
            : `${title.join(", ")}. ${option.label}${option.values ? `, ${valueOf(option, title, state)}` : ""}. ${help}`}
      </p>
    </div>
  );
}

/** What tpm.msc says before and after, word for word. */
function TpmWindow({ ready }: { ready: boolean }) {
  return (
    <div className="win">
      <div className="win-box">
        <p>tpm.msc</p>
        <div>
          <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="20" cy="20" r="17" fill={ready ? "#0e6b4f" : "#a92f1d"} stroke="#0f1b2d" strokeWidth="4" />
            <path d={ready ? "m12 21 6 6 11-13" : "m14 14 12 12m0-12L14 26"} stroke="#fffaf0" />
          </svg>
          <p>
            <b>{ready ? "The TPM is ready for use." : "Compatible TPM cannot be found."}</b>
            {ready ? <span>Specification Version: 2.0</span> : null}
          </p>
        </div>
      </div>
    </div>
  );
}

/** The two lines of msinfo32 that matter. */
function SystemWindow({ ready }: { ready: boolean }) {
  return (
    <div className="win">
      <div className="win-box">
        <p>msinfo32</p>
        <dl>
          <dt>BIOS Mode</dt>
          <dd>UEFI</dd>
          <dt>Secure Boot State</dt>
          <dd data-on={ready || undefined}>{ready ? "On" : "Off"}</dd>
        </dl>
      </div>
    </div>
  );
}
