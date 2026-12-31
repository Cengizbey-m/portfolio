"use client";

import * as React from "react";
import { Cover, Moving, ON_A_PHONE, Spine } from "@/components/project/Cover";
import type { Project } from "@/data/projects";
import "./shelf.css";

type Box = Pick<Project, "slug" | "name" | "subtitle" | "no" | "colours">;

/**
 * Ten boxes standing on a shelf. The chosen one turns to face you, and its back lies open below.
 *
 * For a keyboard and a screen reader these are tabs: one stop, arrow keys to choose. On a phone the shelf is a row to
 * swipe, and the box in the middle is the chosen one.
 */
export function Shelf({ boxes, backs }: { boxes: Box[]; backs: React.ReactNode[] }) {
  const [chosen, setChosen] = React.useState(0);
  const row = React.useRef<HTMLDivElement>(null);
  const tabs = () => [...row.current!.querySelectorAll<HTMLElement>("[role=tab]")];

  /** True while the shelf moves by itself, to a box somebody has picked. */
  const moves = React.useRef(false);
  const choose = (i: number) => {
    setChosen(i);
    moves.current = true;
    const strip = row.current!;
    if (strip.scrollWidth > strip.clientWidth) {
      const box = tabs()[i];
      strip.scrollTo({ left: box.offsetLeft - (strip.clientWidth - box.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = boxes.length - 1;
    const next = {
      ArrowRight: chosen === last ? 0 : chosen + 1,
      ArrowLeft: chosen === 0 ? last : chosen - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    tabs()[next].focus({ preventScroll: true });
  };

  // After a swipe the box nearest to the middle is the chosen one.
  const settle = React.useRef(0);
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const strip = row.current;
      if (!strip || moves.current || strip.scrollWidth <= strip.clientWidth) return;
      const middle = strip.scrollLeft + strip.clientWidth / 2;
      const away = tabs().map((box) => Math.abs(box.offsetLeft + box.offsetWidth / 2 - middle));
      setChosen(away.indexOf(Math.min(...away)));
    }, 90);
  };
  const swipe = () => void (moves.current = false);
  React.useEffect(() => () => clearTimeout(settle.current), []);

  return (
    <>
      <div
        className="shelf"
        ref={row}
        role="tablist"
        aria-label="Projects"
        onKeyDown={onKeyDown}
        onScroll={onScroll}
        onPointerDown={swipe}
        onWheel={swipe}
      >
        {boxes.map((box, i) => (
          <button
            key={box.slug}
            type="button"
            role="tab"
            id={`box-${box.slug}`}
            aria-controls={`back-${box.slug}`}
            aria-selected={i === chosen}
            tabIndex={i === chosen ? 0 : -1}
            onClick={() => choose(i)}
            className="box"
            style={{ "--ground": box.colours.ground, "--type": box.colours.type } as React.CSSProperties}
          >
            <span className="box-body">
              <Moving slug={box.slug}>
                <Cover slug={box.slug} sizes={`${ON_A_PHONE}, 270px`} className="box-front" />
              </Moving>
              <Spine name={box.name} no={box.no} />
            </span>
            <span className="sr-only">
              {box.name}, {box.subtitle}
            </span>
          </button>
        ))}
      </div>
      {backs.map((back, i) => (
        <div
          key={boxes[i].slug}
          role="tabpanel"
          id={`back-${boxes[i].slug}`}
          aria-labelledby={`box-${boxes[i].slug}`}
          hidden={i !== chosen}
        >
          {back}
        </div>
      ))}
    </>
  );
}
