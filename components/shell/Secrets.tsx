"use client";

import * as React from "react";
import { achievements, type Achievement } from "@/data/achievements";
import { onUnlock, unlock } from "@/lib/achievements";
import { sfx } from "@/lib/sound";

const CODE = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";

/** Listens for an old cheat code and tells the visitor about achievements. */
export function Secrets() {
  const [news, setNews] = React.useState<Achievement | null>(null);

  React.useEffect(() => {
    let typed: string[] = [];
    const listen = ({ key }: KeyboardEvent) => {
      typed = [...typed, key.length === 1 ? key.toLowerCase() : key].slice(-10);
      if (typed.join(" ") === CODE) unlock("konami");
    };
    addEventListener("keydown", listen);
    return () => removeEventListener("keydown", listen);
  }, []);

  React.useEffect(
    () =>
      onUnlock((id) => {
        sfx.unlock();
        setNews(achievements.find((a) => a.id === id) ?? null);
      }),
    [],
  );

  React.useEffect(() => {
    if (!news) return;
    const timer = setTimeout(() => setNews(null), 5000);
    return () => clearTimeout(timer);
  }, [news]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-end">
      {news ? (
        <p key={news.id} className="won">
          <Cup />
          <span>
            <b className="display block text-[1.125rem]">{news.title}</b>
            {news.how}
          </span>
        </p>
      ) : null}
    </div>
  );
}

export function Cup({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M11 9H5q0 11 9 12M29 9h6q0 11-9 12" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M10 5h20v9q0 11-10 11T10 14z" fill="var(--marigold)" stroke="currentColor" strokeWidth="2.5" />
      <path d="M18 25h4v5h6v5H12v-5h6z" fill="currentColor" />
    </svg>
  );
}
