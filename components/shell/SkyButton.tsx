"use client";

import * as React from "react";
import { turnSky, useSky } from "./useSky";

/** The clock of the person you would work with, and the switch for the light. */
export function SkyButton() {
  const sky = useSky();
  const time = useTorontoTime();
  const next = sky === "day" ? "night" : "day";
  return (
    <button
      type="button"
      onClick={(e) => turnSky(e.currentTarget.querySelector("svg") ?? e.currentTarget)}
      className="flex h-11 items-center gap-2 rounded-[3px] px-2 text-[15px]"
    >
      <span className="sr-only">Switch to {next}. </span>
      <span className="hidden min-w-[9.6em] text-right tabular-nums xl:inline">{time ? `Toronto, ${time}` : ""}</span>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        {sky === "day" ? (
          <>
            <circle cx="12" cy="12" r="5.4" fill="var(--tomato)" />
            <path d="M12 1v3.4M12 19.6V23M1 12h3.4M19.6 12H23M4.2 4.2l2.4 2.4M17.4 17.4l2.4 2.4M4.2 19.8l2.4-2.4M17.4 6.6l2.4-2.4" stroke="var(--tomato)" strokeWidth="2.4" />
          </>
        ) : (
          <path d="M20.6 15.2A9.4 9.4 0 1 1 9 3.1a7.6 7.6 0 0 0 11.6 12.1z" fill="var(--marigold)" />
        )}
      </svg>
    </button>
  );
}

const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" });

function useTorontoTime() {
  return React.useSyncExternalStore(
    everyMinute,
    () => clock.format(new Date()).toLowerCase(),
    () => "",
  );
}

function everyMinute(changed: () => void) {
  const timer = setInterval(changed, 5_000);
  return () => clearInterval(timer);
}
