import { Fragment } from "react";

/** A plain sentence that may hold links, written like [page 14](#before). */
export function Linked({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
    return <Fragment key={i}>{href ? <a href={href}>{label}</a> : part}</Fragment>;
  });
}
