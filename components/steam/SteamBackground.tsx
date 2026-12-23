"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { profile } from "@/data/profile";
import { useHydrated } from "@/lib/useHydrated";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

// The video is 5.7 MB, so it is a desktop extra: no video on small screens,
// with reduced motion, with Data Saver on, or on a slow connection. Everyone
// else gets it after the page has finished loading, so it never competes with
// the content for bandwidth.
function deviceSuitsVideo(): boolean {
  if (typeof window === "undefined") return false;
  const desktop = window.matchMedia("(min-width: 768px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  const slow = !!net && (net.saveData === true || /(^|-)2g$|^3g$/.test(net.effectiveType ?? ""));
  return desktop && !reduced && !slow;
}

/** True once the page has loaded and the browser has had an idle moment. */
function useAfterLoad(enabled: boolean) {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let idleId: number | undefined;
    const go = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      const fire = () => !cancelled && setReady(true);
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(fire, { timeout: 2500 });
      else idleId = window.setTimeout(fire, 800);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", go);
      if (idleId !== undefined) {
        const w = window as Window & { cancelIdleCallback?: (id: number) => void };
        if (w.cancelIdleCallback) w.cancelIdleCallback(idleId);
        else window.clearTimeout(idleId);
      }
    };
  }, [enabled]);
  return ready;
}

export function SteamBackground() {
  const bg = profile.background;
  const { resolvedTheme } = useTheme();
  const mounted = useHydrated();
  // Checked once per mount on the client. Video and light wash both stay off
  // until hydration, so the server HTML and the first client render match.
  const [videoSuitsDevice] = React.useState(deviceSuitsVideo);
  const wantsVideo = mounted && videoSuitsDevice && bg?.type === "video" && !!bg?.src;
  const loaded = useAfterLoad(wantsVideo);
  const useVideo = wantsVideo && loaded;
  const [playing, setPlaying] = React.useState(false);

  const isLight = mounted && resolvedTheme === "light";

  return (
    // Steam behavior: background sits behind the profile area, then fades out as you scroll.
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[640px] overflow-hidden">
      {/* The gradient is always there; the video fades in over it once it plays. */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_-5%,rgba(102,192,244,0.22),transparent_60%),radial-gradient(800px_420px_at_85%_10%,rgba(42,71,94,0.45),transparent_62%),linear-gradient(180deg,rgba(23,26,33,0.95),rgba(27,40,56,0.6))]" />
      {useVideo && bg?.src ? (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src={bg.src}
          onPlaying={() => setPlaying(true)}
          aria-hidden
        />
      ) : null}

      {/* Theme-aware wash. Dark mode: darken the skyline for contrast. Light mode:
          the same video melts into the bright page under a light veil, so it
          reads as a soft texture instead of a dark slab. */}
      {isLight ? (
        <>
          <div className="absolute inset-0 bg-white/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[hsl(var(--background))]" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_10%,hsl(var(--steam-link)/0.12),transparent_60%)]" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_10%,rgba(102,192,244,0.18),transparent_60%),radial-gradient(900px_420px_at_85%_20%,rgba(102,192,244,0.12),transparent_62%)]" />
        </>
      )}

      {/* Fade out so the profile background ends (Steam-like) */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[hsl(var(--background))]" />
    </div>
  );
}
