"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { isHere, NAV } from "./nav";

/** The menu on small screens: the page stops and the words get big, like in a game that was paused. */
export function PauseMenu() {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const close = () => dialog.current?.close();

  React.useEffect(() => close(), [path]);

  return (
    <div className="min-[56rem]:hidden">
      <button type="button" onClick={() => dialog.current?.showModal()} className="btn btn-small" aria-haspopup="dialog">
        Menu
      </button>
      <dialog ref={dialog} aria-label="Menu" className="pause on-wall" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="flex h-16 items-center justify-between">
          <p className="display text-[1.125rem] text-soft">Paused</p>
          <button type="button" onClick={close} className="btn btn-small btn-line">
            Back to the page
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="mt-6">
            {[{ href: "/", label: "Start", hint: "the title screen" }, ...NAV].map(({ href, label, hint }) => (
              <li key={href}>
                <Link href={href} onClick={close} aria-current={(href === "/" ? path === "/" : isHere(path, href)) ? "page" : undefined} className="pause-link">
                  <span className="display">{label}</span>
                  <small>{hint}</small>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
          <a className="link" href={`mailto:${profile.links.email}`}>
            Email
          </a>
          <a className="link" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="link" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </dialog>
    </div>
  );
}
