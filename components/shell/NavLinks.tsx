"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isHere, NAV } from "./nav";

export function NavLinks() {
  const path = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {NAV.map(({ href, label }) => {
        const here = isHere(path, href);
        const button = href === "/resume";
        return (
          <li key={href} className={button ? "ml-3" : undefined}>
            <Link href={href} aria-current={here ? "page" : undefined} className={button ? "btn btn-small" : "bar-link"}>
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
