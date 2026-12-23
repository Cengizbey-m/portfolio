import type { Badge, BadgeShape } from "@/data/badges";
import { BADGE_ART } from "@/components/steam/badgeArt";

/**
 * A badge is drawn like a struck medal: a shaped plate with a rim and a top
 * light, and a game-icons.net emblem set into it (credits in badgeArt.ts).
 * Gold and silver plates take a dark engraved emblem, coloured plates a white
 * one. Years of Service keeps its number inside a laurel, the way Steam's own
 * service badge shows the count.
 */
const TONES: Record<Badge["tone"], { light: string; dark: string; rim: string; engraved: boolean }> = {
  gold: { light: "#f6dc8c", dark: "#9a6d1f", rim: "#5e4111", engraved: true },
  silver: { light: "#eef2f5", dark: "#7c8a96", rim: "#46525c", engraved: true },
  green: { light: "#a9d75e", dark: "#3d6b1c", rim: "#26440f", engraved: false },
  blue: { light: "#8cc8f0", dark: "#235683", rim: "#14365a", engraved: false },
  red: { light: "#f39a82", dark: "#8f2c22", rim: "#581811", engraved: false },
  purple: { light: "#c9a8f3", dark: "#583598", rim: "#371f66", engraved: false },
};

function shapePath(shape: BadgeShape) {
  switch (shape) {
    case "hex":
      return "M32 3 57 17.5v29L32 61 7 46.5v-29Z";
    case "shield":
      return "M32 3 56 11v19c0 15-10 26-24 31C18 56 8 45 8 30V11Z";
    case "square":
      return "M10 6h44a4 4 0 0 1 4 4v44a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z";
    case "diamond":
      return "M32 3 61 32 32 61 3 32Z";
    default:
      return "M32 4a28 28 0 1 1 0 56a28 28 0 1 1 0-56Z";
  }
}

/** Where the emblem sits: [x, y, size] in the 64 grid. */
function emblemBox(shape: BadgeShape): [number, number, number] {
  switch (shape) {
    case "diamond":
      return [20, 20, 24];
    case "shield":
      return [18, 14, 28];
    default:
      return [17, 17, 30];
  }
}

export function BadgeIcon({
  badge,
  size = 54,
  className,
  title,
}: {
  badge: Pick<Badge, "id" | "shape" | "tone" | "mark" | "name">;
  size?: number;
  className?: string;
  /** Pass false for decorative use next to a visible name. */
  title?: string | false;
}) {
  const tone = TONES[badge.tone];
  const uid = `${badge.id}-${size}`;
  const d = shapePath(badge.shape);
  const art = BADGE_ART[badge.id];
  const label = title === false ? undefined : (title ?? badge.name);
  const ink = tone.engraved ? tone.rim : "#ffffff";
  const relief = tone.engraved ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.42)";
  const isYears = badge.id === "years";
  const [ex, ey, es] = isYears ? [8, 9, 48] : emblemBox(badge.shape);
  const k = es / 512;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`plate-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone.light} />
          <stop offset="1" stopColor={tone.dark} />
        </linearGradient>
        <radialGradient id={`light-${uid}`} cx="0.32" cy="0.18" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`clip-${uid}`}>
          <path d={d} />
        </clipPath>
      </defs>

      {/* drop shadow, plate, top light */}
      <path d={d} fill="rgba(0,0,0,0.45)" transform="translate(0 2)" />
      <path d={d} fill={`url(#plate-${uid})`} />
      <path d={d} fill={`url(#light-${uid})`} clipPath={`url(#clip-${uid})`} />

      {/* struck rim: a dark outer edge and a bright inner bevel */}
      <path d={d} fill="none" stroke={tone.rim} strokeWidth="2.2" />
      <path
        d={d}
        fill="none"
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="1"
        transform="translate(32 32) scale(0.84) translate(-32 -32)"
      />
      <path
        d={d}
        fill="none"
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="1"
        transform="translate(32 32.8) scale(0.84) translate(-32 -32)"
      />

      {art ? (
        <g transform={`translate(${ex} ${ey}) scale(${k})`}>
          <path d={art.d} fill={relief} transform="translate(0 18)" />
          <path d={art.d} fill={ink} />
        </g>
      ) : null}

      {isYears || !art ? (
        <text
          x="32"
          y="33"
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontFamily: "var(--font-steam), Arial, sans-serif" }}
          fontWeight="700"
          fontSize={isYears ? 17 : badge.mark.length <= 2 ? 20 : 14}
          fill={ink}
        >
          {badge.mark}
        </text>
      ) : null}
    </svg>
  );
}
