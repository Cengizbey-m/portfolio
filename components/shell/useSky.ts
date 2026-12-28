"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { SKY_KEY } from "@/lib/sky";

export type Sky = "day" | "night";

/** The light the page has. The script in <head> has set it before React starts; the server only knows the night. */
export function useSky(): Sky {
  return React.useSyncExternalStore(subscribe, read, () => "night");
}

const read = (): Sky => (document.documentElement.classList.contains("light") ? "day" : "night");

function subscribe(changed: () => void) {
  const watch = new MutationObserver(changed);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => watch.disconnect();
}

/** Turns day into night and back. The new light spreads from the point that was pressed. */
export function turnSky(from: Element) {
  const next: Sky = read() === "day" ? "night" : "day";
  const turn = () => {
    document.documentElement.classList.toggle("light", next === "day");
    try {
      localStorage.setItem(SKY_KEY, next);
    } catch {
      // Without storage the choice lasts until the page is closed.
    }
  };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return turn();

  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;
  root.dataset.turning = "";
  const transition = document.startViewTransition(() => flushSync(turn));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(${Math.min(width, height) / 2}px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.5,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {}); // a second press skips the first turn
  transition.finished.finally(() => delete root.dataset.turning);
}
