"use client";

import { cn } from "@/lib/utils";
import { levelColor } from "@/lib/level";

type Props = {
  level: number;
  /** Kept for API compatibility; Steam's badge has no progress arc. */
  progress?: number;
  size?: number;
  className?: string;
  badgeLabel?: string;
  /** Show the word "Level" beside the badge, as on a Steam profile. */
  withLabel?: boolean;
};

export function LevelRing({ level, size = 36, className, badgeLabel, withLabel = true }: Props) {
  const color = levelColor(level);
  return (
    <div
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={badgeLabel ?? `Level ${level}`}
      title={badgeLabel ?? `Level ${level}`}
    >
      {withLabel ? (
        <span className="text-[20px] font-light text-white light:text-foreground">Level</span>
      ) : null}
      <span
        className="grid place-items-center rounded-full font-normal text-white light:text-foreground"
        style={{
          width: size,
          height: size,
          border: `2px solid ${color}`,
          fontSize: Math.max(12, Math.round(size * 0.46)),
        }}
      >
        {level}
      </span>
    </div>
  );
}
