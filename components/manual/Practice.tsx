"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { keys, type Board } from "@/data/boards";
import { unlock } from "@/lib/achievements";
import { here, press, setupFor, start, tpmReady, valueOf, type Key, type Setup, type State } from "@/lib/bios";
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

/** A monitor with a BIOS on it that can't break anything. */
export function Practice({ board, children }: { board: Board; children: ReactNode }) {
  const setup = useMemo(() => setupFor(board), [board]);
  const [state, setState] = useState(start);
  const screen = useRef<HTMLDivElement>(null);
  const ready = state.where === "windows" && tpmReady(state, setup);

  const hit = (key: Key) => {
    const next = press(state, key, setup);
    if (next === state) return;
    setState(next);
    sfx.move();
    if (next.where === "windows" && tpmReady(next, setup)) unlock("manual-bios");
  };

  useEffect(() => {
    if (state.where !== "logo") return;
    const timer = setTimeout(() => setState((now) => press(now, "tick", setup)), LOGO);
    return () => clearTimeout(timer);
  }, [state.where, setup]);

  function onKeyDown(event: KeyboardEvent) {
    const key = KEYS[event.key];
    // A focused button keeps its own Enter.
    if (!key || (key === "enter" && event.target !== screen.current)) return;
    if (state.where !== "menu" && key !== "setup") return;
    event.preventDefault();
    hit(key);
  }

  const button = (key: Key, label: ReactNode, name?: string) => (
    <button
      type="button"
      className={key === "power" ? "btn btn-small" : "btn btn-small btn-line"}
      aria-label={name}
      onClick={() => {
        hit(key);
        screen.current?.focus({ preventScroll: true });
      }}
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
            tabIndex={0}
            role="application"
            aria-label="Practice BIOS. The arrow keys, Enter, Escape and F10 work in here."
          >
            {state.where === "off" ? <p className="pc-off">Off</p> : null}
            {state.where === "logo" ? <Logo board={board} /> : null}
            {state.where === "menu" ? (
              <Menu state={state} setup={setup} onRow={(at) => setState(rowAt(state, at))} hit={hit} />
            ) : null}
            {state.where === "windows" ? <Windows ready={ready} /> : null}
          </div>
          <i className="pc-light" data-on={state.where !== "off" || undefined} />
        </div>
      </div>
      <div className="fm-panel">
        <div className="fm-tools pc-keys">
          {state.where === "off" ? button("power", "Press the power button") : null}
          {state.where === "windows" ? button("power", "Restart") : null}
          {state.where === "logo" ? button("setup", keys[board.maker].split(" or ").at(-1)) : null}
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
          {state.ask ? (
            <>
              {button("yes", "Yes")}
              {button("no", "No")}
            </>
          ) : null}
        </div>
        <p className="fm-says" role="status">
          {hint(state, setup, ready)}
        </p>
        <figcaption>
          <b /> {children}
        </figcaption>
      </div>
    </figure>
  );
}

const rowAt = (state: State, at: number): State => ({ ...state, rows: [...state.rows.slice(0, -1), at] });

function hint(state: State, { goal }: Setup, ready: boolean) {
  const chosen = state.changed[goal.path.join(" > ")] === goal.value;
  if (state.where === "off") return "Nothing on this screen can break. Your own PC doesn't notice any of it.";
  if (state.where === "logo") return "Now! This is the moment everybody misses the first time.";
  if (state.cleared) return "You pressed Clear and said yes. On a real PC the keys would be gone now, and your PIN with them.";
  if (ready) return "Done. That is the whole adventure. On your own PC it is the same walk with other wallpaper.";
  if (state.where === "windows")
    return state.missed > 0 && !Object.keys(state.saved).length
      ? "Windows was faster. It always is. Restart and press the key as soon as the logo shows."
      : "Windows still finds no TPM. Either the switch is off, or nobody saved. Restart and have another look.";
  if (state.ask === "save") return "It really wants to know. Say yes.";
  if (state.ask === "leave")
    return chosen ? "Careful, that way your change is lost. Say no and press F10." : "This way out saves nothing.";
  if (state.ask === "clear") return "Read it twice. This is the button people are warned about.";
  if (chosen) return "That's the one. Save with F10, or it never happened.";
  return `The signs said: ${goal.path.join(" > ")}. It has to say “${goal.value}”.`;
}

function Logo({ board }: { board: Board }) {
  return (
    <div className="pc-logo">
      <b>{board.maker}</b>
      <p>Press {keys[board.maker]} to enter the BIOS</p>
      <i style={{ animationDuration: `${LOGO}ms` }} />
    </div>
  );
}

function Menu({
  state,
  setup,
  onRow,
  hit,
}: {
  state: State;
  setup: Setup;
  onRow: (at: number) => void;
  hit: (key: Key) => void;
}) {
  const { title, rows, row, option } = here(state, setup);
  return (
    <div className="bios">
      <p className="bios-top">
        The Fine BIOS <span>Practice copy</span>
      </p>
      <ul className="bios-tabs">
        {setup.tabs.map(({ label }, at) => (
          <li key={label} data-on={at === state.tab || undefined}>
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
                onClick={() => (state.list || state.ask ? undefined : at === row ? hit("enter") : onRow(at))}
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
        <p className="bios-help">{option.help}</p>
      </div>
      <p className="bios-keys">
        <span>←→ Page</span> <span>↑↓ Row</span> <span>Enter Open</span> <span>Esc Back</span> <span>F10 Save</span>
      </p>
      {state.list ? (
        <div className="bios-box">
          <p>{option.label}</p>
          <ul>
            {option.values!.map((value, at) => (
              <li key={value} data-on={at === state.list!.at || undefined}>
                {value}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {state.ask ? (
        <div className="bios-box">
          <p>
            {state.ask === "save"
              ? "Save the changes and restart?"
              : state.ask === "leave"
                ? "Leave without saving?"
                : "This deletes every key in the TPM. Go on?"}
          </p>
          <p>Yes (Y) / No (N)</p>
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {state.list
          ? option.values![state.list.at]
          : `${title.join(", ")}. ${option.label}${option.values ? `, ${valueOf(option, title, state)}` : ""}. ${option.help}`}
      </p>
    </div>
  );
}

/** What tpm.msc says before and after, word for word. */
function Windows({ ready }: { ready: boolean }) {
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
