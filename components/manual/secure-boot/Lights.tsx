"use client";

import { useState } from "react";
import { adviceFor, modes, states, type Mode, type SecureBoot } from "@/lib/advice";
import { sfx } from "@/lib/sound";

/** Fig. 2.5: two lines from msinfo32 on one side, a traffic light on the other. */
export function Lights() {
  const [mode, setMode] = useState<Mode>("UEFI");
  const [state, setState] = useState<SecureBoot>("Off");
  const { light, says } = adviceFor(mode, state);

  const choice = <T extends string>(name: string, values: readonly T[], value: T, set: (value: T) => void) => (
    <div className="info-line" role="group" aria-label={name}>
      <b>{name}</b>
      <span>
        {values.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={option === value}
            onClick={() => {
              set(option);
              sfx.move();
            }}
          >
            {option}
          </button>
        ))}
      </span>
    </div>
  );

  return (
    <figure className="fm-page fm-plate" data-ink="green">
      <div className="fm-stage">
        <div className="lights">
          <svg
            viewBox="0 0 150 400"
            aria-hidden="true"
            stroke="#0f1b2d"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M64 286h22v114H64z" fill="#8fa3b5" />
            <path d="M22 26c0-8 5-12 12-12h82c7 0 12 4 12 12v250c0 8-5 12-12 12H34c-7 0-12-4-12-12z" fill="#16293f" />
            {(["red", "amber", "green"] as const).map((lamp, i) => (
              <g key={lamp} transform={`translate(75 ${62 + i * 88})`}>
                <path className="lamp-glow" data-on={lamp === light || undefined} d="M-70-26 70-46V46L-70 26z" stroke="none" />
                <circle className={`lamp ${lamp}`} data-on={lamp === light || undefined} r="32" />
                <path d="M-37-6c0-46 74-46 74 0-10-22-64-22-74 0z" fill="#0f1b2d" />
              </g>
            ))}
          </svg>
          <div className="info">
            <p>System Information</p>
            {choice("BIOS Mode", modes, mode, setMode)}
            {choice("Secure Boot State", states, state, setState)}
          </div>
        </div>
      </div>
      <div className="fm-panel">
        <p className="fm-says" role="status">
          {says}
        </p>
        <figcaption>
          <b /> Your PC doesn&rsquo;t tell a web page any of this, so you have to look for yourself. The words are the ones
          msinfo32 uses.
        </figcaption>
      </div>
    </figure>
  );
}
