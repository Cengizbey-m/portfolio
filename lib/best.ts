"use client";

import * as React from "react";

const CHANGE = "best";

function read(key: string): number | null {
  try {
    return parseInt(localStorage.getItem(key) ?? "", 10) || null;
  } catch {
    return null;
  }
}

function subscribe(tell: () => void) {
  addEventListener(CHANGE, tell);
  return () => removeEventListener(CHANGE, tell);
}

/** The best result of a game, kept in this browser. `better` says which of two results is the better one. */
export function useBest(key: string, better: (a: number, b: number) => number) {
  const best = React.useSyncExternalStore(subscribe, () => read(key), () => null);
  const offer = (result: number) => {
    const old = read(key);
    const next = old === null ? result : better(old, result);
    if (next === old) return;
    try {
      localStorage.setItem(key, String(next));
    } catch {
      return;
    }
    dispatchEvent(new Event(CHANGE));
  };
  return [best, offer] as const;
}
