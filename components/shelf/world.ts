import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

/** Puts a part of a page into the colours of a box. Buttons, links and lines inside follow by themselves. */
export function inWorldOf({ colours: { ground, type, accent } }: Project) {
  return {
    "--ground": ground,
    "--text": type,
    "--soft": type,
    "--accent": accent,
    "--line": `color-mix(in srgb, ${type} 28%, transparent)`,
    "--sheet": `color-mix(in srgb, ${type} 9%, transparent)`,
    "--btn": type,
    "--btn-type": ground,
    "--btn-shade": `color-mix(in srgb, ${ground} 45%, #000)`,
    background: ground,
    color: type,
  } as CSSProperties;
}
