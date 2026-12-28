"use client";

import * as React from "react";

const KEY = "cengiz.achievements.v1";
const NEWS = "achievement";

/** Achievement ids and when each one was won. Nothing leaves the browser. */
type Won = Record<string, number>;

const NONE: Won = {};
let cache: { raw: string | null; won: Won } = { raw: null, won: NONE };

function read(): Won {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
    if (raw !== cache.raw) cache = { raw, won: raw ? JSON.parse(raw) : NONE };
  } catch {
    cache = { raw, won: NONE }; // no storage, or something in it that is not ours
  }
  return cache.won;
}

/** Does nothing if it was won before. */
export function unlock(id: string) {
  const won = read();
  if (won[id]) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...won, [id]: Date.now() }));
  } catch {
    // Then it is only announced.
  }
  dispatchEvent(new CustomEvent(NEWS, { detail: id }));
}

export function onUnlock(tell: (id: string) => void) {
  const hear = (e: Event) => tell((e as CustomEvent<string>).detail);
  addEventListener(NEWS, hear);
  return () => removeEventListener(NEWS, hear);
}

export function useWon(): Won {
  return React.useSyncExternalStore(onUnlock, read, () => NONE);
}
