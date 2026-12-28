"use client";

import Image from "next/image";
import * as React from "react";
import type { Shot } from "@/data/shots";

/** Pictures of a project. Each one opens in full size; the arrow keys go on to the next. */
export function Shots({ shots, name }: { shots: Shot[]; name: string }) {
  const [open, setOpen] = React.useState(0);
  const viewer = React.useRef<HTMLDialogElement>(null);
  const turn = (by: number) => setOpen((i) => (i + by + shots.length) % shots.length);
  const { src, alt } = shots[open];

  return (
    <>
      <ul className="shots">
        {shots.map((shot, i) => (
          <li key={shot.src.src}>
            <button
              type="button"
              onClick={() => {
                setOpen(i);
                viewer.current?.showModal();
              }}
            >
              <Image src={shot.src} alt={shot.alt} sizes={i ? "(max-width: 767px) 92vw, 600px" : "(max-width: 1280px) 94vw, 1200px"} />
              <span className="sr-only">Open in full size</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label={`Pictures of ${name}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(1);
          if (e.key === "ArrowLeft") turn(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="viewer-bar">
          <p>
            {open + 1} of {shots.length}
          </p>
          <button type="button" className="btn btn-line btn-small" onClick={() => turn(-1)}>
            Previous
          </button>
          <button type="button" className="btn btn-line btn-small" onClick={() => turn(1)}>
            Next
          </button>
          <button type="button" className="btn btn-small" onClick={() => viewer.current?.close()}>
            Close
          </button>
        </div>
        <Image key={src.src} src={src} alt="" sizes="100vw" />
        <p className="viewer-words" aria-live="polite">
          {alt}
        </p>
      </dialog>
    </>
  );
}
