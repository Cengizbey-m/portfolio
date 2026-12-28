"use client";

import * as React from "react";
import Link from "next/link";

const ENTRIES = [
  { href: "/#projects", label: "Projects", hint: "ten boxes, take one down" },
  { href: "/resume", label: "Resume", hint: "one page, also as a PDF" },
  { href: "/contact", label: "Contact", hint: "answers within a day" },
  { href: "/arcade", label: "Arcade", hint: "six small games" },
];

const STEPS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Works like the menu of a game: the arrow keys move the marker, Enter opens. */
export function TitleMenu() {
  const move = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const step = STEPS[e.key];
    if (!step) return;
    const links = [...e.currentTarget.querySelectorAll("a")];
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    links[(at + step + links.length) % links.length].focus();
    e.preventDefault();
  };
  return (
    <nav aria-label="Start menu">
      <ul className="title-menu" onKeyDown={move}>
        {ENTRIES.map(({ href, label, hint }) => (
          <li key={href}>
            <Link href={href}>
              <span>{label}</span> <small>{hint}</small>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
