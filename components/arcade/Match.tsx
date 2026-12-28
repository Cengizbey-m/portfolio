"use client";

import * as React from "react";
import { cover, projects } from "@/data/projects";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { confetti } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";

const PAIRS = 6;

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const deal = () => {
  const six = shuffle(projects).slice(0, PAIRS);
  return shuffle([...six, ...six]).map(({ slug, name }) => ({ slug, name }));
};

export function Match() {
  const [cards, setCards] = React.useState<{ slug: string; name: string }[]>([]);
  const [open, setOpen] = React.useState<number[]>([]);
  const [found, setFound] = React.useState<string[]>([]);
  const [looks, setLooks] = React.useState(0);
  const [best, offer] = useBest("cengiz.cachematch.bestmoves.v1", Math.min);
  const won = found.length === PAIRS;

  // Two different cards stay open for a moment, and then they turn back.
  React.useEffect(() => {
    if (open.length < 2) return;
    const timer = setTimeout(() => setOpen([]), 850);
    return () => clearTimeout(timer);
  }, [open]);

  const start = () => {
    setCards(deal());
    setOpen([]);
    setFound([]);
    setLooks(0);
    unlock("play-memory");
    sfx.move();
  };

  const turn = (i: number) => {
    if (!cards.length || open.length === 2 || open.includes(i) || found.includes(cards[i].slug)) return;
    sfx.move();
    if (!open.length) return setOpen([i]);
    setLooks(looks + 1);
    if (cards[open[0]].slug !== cards[i].slug) return setOpen([...open, i]);
    setFound([...found, cards[i].slug]);
    setOpen([]);
    sfx.good();
    if (found.length + 1 === PAIRS) {
      offer(looks + 1);
      unlock("memory-win");
      confetti();
    }
  };

  return (
    <Console
      stats={[["Looks", looks], ["Pairs", `${found.length} of ${PAIRS}`], ["Best", best ?? "none yet"]]}
      news={won ? `All pairs in ${looks} looks.` : cards.length ? "Find the pairs." : "Six covers, twice each, face down."}
      buttons={
        <button type="button" className="btn" onClick={start}>
          {cards.length ? "Deal again" : "Deal"}
        </button>
      }
    >
      <ul className="cards">
        {Array.from({ length: PAIRS * 2 }, (_, i) => {
          const card = cards[i];
          const shown = !!card && (open.includes(i) || found.includes(card.slug));
          return (
            <li key={i}>
              <button type="button" className="card" data-open={shown || undefined} onClick={() => turn(i)} aria-label={shown ? card.name : `Card ${i + 1}, face down`}>
                <span>
                  <i />
                  {/* eslint-disable-next-line @next/next/no-img-element -- printed in three sizes by art/print.mjs */}
                  {card ? <img {...cover(card.slug)} sizes="130px" alt="" /> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Console>
  );
}
