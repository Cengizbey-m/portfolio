import * as React from "react";
import { cover, type Project } from "@/data/projects";
import "./cover.css";

/** A box is 62vw wide there. Phones have three pixels per point, and nobody can see the third, so this asks for less. */
export const ON_A_PHONE = "(max-width: 767px) 48vw";

/** The front of a box. */
export function Cover({ slug, sizes, eager = false, alt = "", className }: { slug: string; sizes: string; eager?: boolean; alt?: string; className?: string }) {
  const { avif, webp } = cover(slug);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <img src={webp} width={640} height={960} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
    </picture>
  );
}

/** Whatever stands in here for a box moves to its place on the next page instead of being drawn again. Without a slug it stays. */
export function Moving({ slug, children }: { slug?: string; children: React.ReactNode }) {
  return (
    <React.ViewTransition name={slug ? `cover-${slug}` : "auto"} share="morph" default="none">
      {children}
    </React.ViewTransition>
  );
}

export function Spine({ name, no }: { name: string; no: number }) {
  return (
    <span className="box-spine" aria-hidden="true">
      <b>{no}</b>
      <span>{name}</span>
    </span>
  );
}

/** One box standing alone. */
export function StandingBox({ project: { slug, name, no, drawing, colours } }: { project: Project }) {
  return (
    <Moving slug={slug}>
      <div className="standing" style={{ "--type": colours.type } as React.CSSProperties}>
        <div className="standing-body">
          <Cover slug={slug} sizes={`${ON_A_PHONE}, 400px`} eager alt={`The cover: ${drawing}`} className="box-front" />
          <Spine name={name} no={no} />
        </div>
      </div>
    </Moving>
  );
}
