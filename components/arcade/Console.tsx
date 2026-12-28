"use client";

import { setSound, useSound } from "@/lib/sound";

type Props = {
  stats: [name: string, value: React.ReactNode][];
  /** What is going on, in one line. It is read out when it changes, so it should not change all the time. */
  news: string;
  /** The buttons of the game. */
  buttons: React.ReactNode;
  /** Something for the left thumb. */
  pad?: React.ReactNode;
  children: React.ReactNode;
};

/** The handheld from the cover of box 10. Every game runs on its screen. */
export function Console({ stats, news, buttons, pad, children }: Props) {
  const sound = useSound();
  return (
    <div className="console">
      <div className="console-screen">
        <dl className="console-stats">
          {stats.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {children}
        <p className="console-news" role="status">
          {news}
        </p>
      </div>
      <div className="console-hand">
        {pad}
        <div className="console-buttons">{buttons}</div>
        <button type="button" className="console-sound" aria-pressed={sound} onClick={() => setSound(!sound)}>
          Sound {sound ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}
