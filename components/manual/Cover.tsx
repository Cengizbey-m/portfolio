import { HandLines } from "./Hand";
import "./cover.css";

/** The booklet, closed. On its own page the title on it is the heading, anywhere else it is only a picture of a title. */
export function Cover({ title: Title = "p" }: { title?: "h1" | "p" }) {
  return (
    <div className="fm-cover">
      <svg
        viewBox="0 0 500 700"
        role="img"
        aria-label="A finger presses a big round power button."
        stroke="#0f1b2d"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <defs>
          <pattern id="fm-dots" width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="6.5" cy="6.5" r="3.9" fill="#d23c22" stroke="none" />
          </pattern>
        </defs>
        <path d="M0 0h500v700H0z" fill="#e5482d" stroke="none" />
        <path d="M0 0h500v700H0z" fill="url(#fm-dots)" stroke="none" />
        <g transform="translate(20 238)">
          <rect x="52" y="54" width="316" height="316" rx="22" fill="#0f1b2d" stroke="none" opacity=".35" />
          <rect x="38" y="36" width="316" height="316" rx="22" fill="#f2b134" />
          {[
            [64, 62],
            [328, 62],
            [64, 326],
            [328, 326],
          ].map(([x, y]) => (
            <g key={`${x} ${y}`} strokeWidth="4">
              <circle cx={x} cy={y} r="11" fill="#f7ecd6" />
              <path d={`m${x - 5} ${y - 4} 10 8`} />
            </g>
          ))}
          <circle cx="196" cy="194" r="122" fill="#c8791a" />
          <circle cx="196" cy="194" r="100" fill="#0a4a52" />
          <circle cx="196" cy="188" r="96" fill="#0f6c74" />
          <path d="M128 150c14-26 38-40 66-42" fill="none" stroke="#7cc7c0" strokeWidth="9" />
          <path d="M196 134v52M166 152a48 48 0 1 0 60 0" fill="none" strokeWidth="26" />
          <path d="M196 134v52M166 152a48 48 0 1 0 60 0" fill="none" stroke="#f7ecd6" strokeWidth="15" />
          <g transform="translate(236 226) rotate(36) scale(-2.05 2.05) translate(-177 -47)">
            <path d="M-190 32 2 24l6 62-198 12z" fill="#22689b" strokeWidth="3" />
            <path d="M-190 78 6 66l2 20-198 12z" fill="#184a70" stroke="none" />
            <HandLines sleeve="#22689b" fold="#184a70" />
          </g>
        </g>
        {/* The back of the booklet, where the staples are. */}
        <path d="M0 0h12v700H0z" fill="#0f1b2d" stroke="none" opacity=".32" />
      </svg>
      <Title className="display fm-title">
        <span>The</span> Fine
        <br />
        Manual
      </Title>
      <p className="fm-keep">
        Keep this booklet.
        <br />
        Another game
        <br />
        will ask.
      </p>
      <b className="fm-badge">
        Every figure <span>works</span>
      </b>
    </div>
  );
}
