import type { ReactNode } from "react";

const INK = "#0f1b2d";

/** Every program is a file, so everybody in this chapter is a sheet of paper with legs. The sign on the chest says who it is. */
const SIGNS = {
  loader: {
    tone: "#fffaf0",
    sign: <path d="M60 104v13M50 108a15 15 0 1 0 20 0" fill="none" stroke="#a92f1d" strokeWidth="6" />,
  },
  windows: {
    tone: "#fffaf0",
    sign: (
      <g fill="#6fbde4">
        <path d="M42 106h16v11H42zM62 106h16v11H62zM42 121h16v11H42zM62 121h16v11H62z" strokeWidth="3" />
      </g>
    ),
  },
  linux: {
    tone: "#fffaf0",
    sign: (
      <g strokeWidth="3">
        <path d="M60 102c9 0 12 6 12 14l4 14c1 5-6 6-16 6s-17-1-16-6l4-14c0-8 3-14 12-14z" fill={INK} />
        <path d="M60 116c6 0 9 6 9 12 0 5-4 7-9 7s-9-2-9-7c0-6 3-12 9-12z" fill="#fffaf0" stroke="none" />
        <path d="m54 111 6 5 6-5z" fill="#f2b134" stroke="none" />
      </g>
    ),
  },
  drivers: {
    tone: "#fffaf0",
    sign: (
      <g strokeWidth="4" fill="#8fd6b0">
        <path d="M46 112h28v10c0 8-6 12-14 12s-14-4-14-12z" />
        <path d="M53 112v-9M67 112v-9" fill="none" />
      </g>
    ),
  },
  guard: {
    tone: "#fffaf0",
    sign: <path d="M60 102 77 108v9c0 10-7 16-17 20-10-4-17-10-17-20v-9z" fill="#e5482d" strokeWidth="4" />,
  },
  game: {
    tone: "#fffaf0",
    sign: (
      <g strokeWidth="4">
        <path d="M46 108h28c9 0 12 24 6 25-5 1-7-7-11-7H51c-4 0-6 8-11 7-6-1-3-25 6-25z" fill="#f2b134" />
        <path d="M49 114v8M45 118h8" strokeWidth="3" />
        <circle cx="71" cy="118" r="2.500" fill={INK} stroke="none" />
      </g>
    ),
  },
  cheat: {
    tone: "#5a3a70",
    sign: (
      <g fill="none" stroke="#f7ecd6" strokeWidth="4">
        <circle cx="60" cy="119" r="12" />
        <path d="M60 101v10M60 127v10M42 119h10M68 119h10" />
      </g>
    ),
  },
} satisfies Record<string, { tone: string; sign: ReactNode }>;

export type GuestName = keyof typeof SIGNS;

type Props = {
  is: GuestName;
  /** Wears a blindfold with open eyes painted on it. */
  fooled?: boolean;
  mouth?: "smile" | "flat" | "shout";
  /** Where it looks, in steps from the middle of the eye. */
  eyes?: readonly [x: number, y: number];
  /** What it holds up in its hand. */
  children?: ReactNode;
};

/** Stands in a box of 120 by 180, feet at the bottom. */
export function Guest({ is, fooled, mouth = "smile", eyes: [x, y] = [3, 2], children }: Props) {
  const { tone, sign } = SIGNS[is];
  const cheat = is === "cheat";
  return (
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M42 140v28M78 140v28" strokeWidth="7" />
      <path d="M46 172H28c-3 0-3-8 4-8h14zM82 172H64c-3 0-3-8 4-8h14z" fill={INK} strokeWidth="4" />
      <path d="M16 20h62l26 26v98H16z" fill={tone} />
      <path d="M78 20v26h26z" fill={cheat ? "#8a62a6" : "#c6d5e0"} />
      {sign}
      {cheat ? (
        <>
          <path d="M14 58h92v20c-10 6-22 8-30 4-6-3-8-9-16-9s-10 6-16 9c-8 4-20 2-30-4z" fill={INK} strokeWidth="3" />
          <path d="M30 70q10-9 20 0-10 8-20 0zM70 70q10-9 20 0-10 8-20 0z" fill="#f2b134" stroke="none" />
          <circle cx="42" cy="70" r="3" fill={INK} stroke="none" />
          <circle cx="82" cy="70" r="3" fill={INK} stroke="none" />
          <path d="M46 91q16 8 28-3" fill="none" stroke="#f7ecd6" strokeWidth="4" />
        </>
      ) : (
        <>
          {fooled ? (
            <g>
              <path d="m102 60 24-10-5 16 11 15-28-6z" fill="#22689b" strokeWidth="4" />
              <path d="M14 53h92v31H14z" fill="#6fbde4" />
              <g stroke="none" fill="#fffaf0">
                <circle cx="42" cy="68" r="11" />
                <circle cx="78" cy="69" r="10" />
              </g>
              <circle cx="42" cy="65" r="4.500" fill={INK} stroke="none" />
              <circle cx="78" cy="66" r="4.500" fill={INK} stroke="none" />
            </g>
          ) : (
            <g strokeWidth="4">
              <circle cx="43" cy="68" r="11" fill="#fff" />
              <circle cx="77" cy="68" r="11" fill="#fff" />
              <circle cx={43 + x} cy={68 + y} r="4.500" fill={INK} stroke="none" />
              <circle cx={77 + x} cy={68 + y} r="4.500" fill={INK} stroke="none" />
            </g>
          )}
          {mouth === "shout" ? (
            <path d="M52 85h16c0 9-3 12-8 12s-8-3-8-12z" fill="#a92f1d" strokeWidth="4" />
          ) : (
            <path d={mouth === "smile" ? "M50 91q10 8 20 0" : "M51 94h18"} fill="none" strokeWidth="4" />
          )}
        </>
      )}
      {children}
    </g>
  );
}
