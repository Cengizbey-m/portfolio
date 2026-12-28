"use client";

import * as React from "react";
import skyline from "./skyline.json";

/** Moon, city and portrait. The three stand at different distances, so they move a little against the pointer. */
export function TitleArt() {
  const art = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)");
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (still.matches || e.clientY > innerHeight) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        art.current?.style.setProperty("--x", String(e.clientX / innerWidth - 0.5));
        art.current?.style.setProperty("--y", String(e.clientY / innerHeight - 0.5));
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="title-art" ref={art}>
      <div className="title-dots" />
      <div className="title-disc" />
      <svg className="title-city" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path className="title-far" d={skyline.far} />
        <path className="title-near" d={skyline.tower + skyline.front} />
        <path className="title-lights" d={skyline.lights} />
        {skyline.lit.map(([x, y], i) => (
          // The last people to come home: their windows go on one after the other.
          <rect key={i} className="title-late" x={x} y={y} width="4" height="6" style={{ animationDelay: `${1.2 + ((i * 7) % 28) * 0.22}s` }} />
        ))}
      </svg>
      {/* Printed by art/print.mjs in four sizes, so that it need not wait for an optimizer. */}
      <picture>
        <source type="image/avif" srcSet={[480, 640, 960, 1273].map((w) => `/art/portrait-${w}.avif ${w}w`).join(", ")} sizes="(max-width: 767px) 76vw, 84vh" />
        <img
          className="title-me"
          src="/art/portrait-640.webp"
          width={1273}
          height={1513}
          fetchPriority="high"
          alt="Muhammed Cengiz as an ink drawing: hair in a bun, glasses, headphones around the neck, arms crossed in a red jacket."
        />
      </picture>
      <Streetcar />
    </div>
  );
}

/** It drives as far as you scroll, and stands still when you do. */
function Streetcar() {
  const doors = [58, 148, 238];
  return (
    <svg className="title-tram" viewBox="0 0 320 58" aria-hidden="true">
      <path d="M150 12L166 0H190M166 0L176 12" fill="none" stroke="var(--wall)" strokeWidth="2.5" />
      <path d="M4 48V24Q6 12 20 12H300Q314 12 316 24V48z" fill="var(--tomato)" />
      <path d="M4 38H316V48H4z" fill="var(--brick)" />
      <path d="M9 32V25Q11 17 21 17H299Q309 17 311 25V32z" fill="var(--ink)" />
      <path d="M24 19H50V31H24zM82 19H106V31H82zM114 19H140V31H114zM172 19H196V31H172zM204 19H230V31H204zM262 19H296V31H262z" fill="var(--marigold)" />
      {doors.map((x) => (
        <path key={x} d={`M${x} 17h20v29h-20zM${x + 10} 17v29`} fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
      ))}
      <path d="M110 12v36M200 12v36" stroke="var(--ink)" strokeWidth="2" />
      {[34, 64, 142, 172, 250, 280].map((x) => (
        <circle key={x} cx={x} cy="50" r="6" fill="var(--ink)" stroke="var(--soft)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
