"use client";

import { Cup } from "@/components/shell/Secrets";
import { achievements } from "@/data/achievements";
import { useWon } from "@/lib/achievements";

/** The trophies of one game, or of all of them. */
export function Trophies({ game }: { game?: string }) {
  const won = useWon();
  const list = achievements.filter((a) => !game || a.game === game);
  return (
    <>
      {game ? null : (
        <p className="lead mt-4 text-soft">
          {list.filter((a) => won[a.id]).length} of {list.length} won. They are kept in this browser and nowhere else.
        </p>
      )}
      <ul className={game ? "mt-3 border-t border-line" : "trophies mt-8"}>
        {list.map(({ id, title, how, hidden }) => (
          <li key={id} className="trophy" data-won={won[id] ? "" : undefined}>
            <Cup />
            <span>
              <b className="block">
                {hidden && !won[id] ? "A secret" : title}
                <span className="sr-only">{won[id] ? ", won" : ", not won yet"}</span>
              </b>
              <span className="text-soft">{hidden && !won[id] ? "Older than most of the players." : how}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
