const INK = "#0f1b2d", PAPER = "#f7ecd6", TOMATO = "#e5482d", MARIGOLD = "#f2b134", SKY = "#6fbde4", LEAF = "#5fa05a";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** What is printed on the six cartridges. Every drawing is 200 by 130. */
const drawings: Record<string, React.ReactNode> = {
  snake: (
    <>
      <path d="M24 104H92Q108 104 108 88V60Q108 44 124 44H150" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
      <path d="M24 104H92Q108 104 108 88V60Q108 44 124 44H150" fill="none" stroke={PAPER} strokeWidth="16" strokeLinecap="round" />
      {[[28, 104], [56, 104], [84, 104], [108, 78], [116, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={TOMATO} {...line} />)}
      <circle cx="150" cy="44" r="21" fill={TOMATO} {...line} />
      <circle cx="156" cy="37" r="5" fill={PAPER} />
      <circle cx="156" cy="51" r="5" fill={PAPER} />
      <circle cx="186" cy="44" r="8" fill={MARIGOLD} {...line} strokeWidth="4" />
    </>
  ),
  match: (
    <>
      <g transform="rotate(-9 70 66)">
        <rect x="38" y="16" width="64" height="98" rx="4" fill={TOMATO} {...line} />
        <path d="M50 30h40v70H50z" fill="none" stroke={PAPER} strokeWidth="4" strokeDasharray="7 5" />
      </g>
      <g transform="rotate(8 132 66)">
        <rect x="100" y="16" width="64" height="98" rx="4" fill={PAPER} {...line} />
        {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="132" cy="47" rx="10" ry="17" fill={SKY} {...line} strokeWidth="4" transform={`rotate(${a} 132 65)`} />)}
        <circle cx="132" cy="65" r="9" fill={MARIGOLD} {...line} strokeWidth="4" />
      </g>
    </>
  ),
  whack: (
    <>
      <ellipse cx="86" cy="112" rx="58" ry="12" fill={INK} />
      <Bug x={86} y={78} />
      <g transform="rotate(28 150 50)">
        <rect x="144" y="44" width="12" height="70" rx="5" fill={MARIGOLD} {...line} />
        <rect x="118" y="12" width="64" height="38" rx="6" fill={PAPER} {...line} />
        <path d="M130 12v38M170 12v38" {...line} />
      </g>
    </>
  ),
  shipit: (
    <>
      <path d="M12 34H188" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeDasharray="1 17" />
      <rect x="82" y="4" width="38" height="34" rx="3" fill={MARIGOLD} {...line} />
      <path d="M101 4v13" stroke={INK} strokeWidth="8" />
      <path d="M101 50v20M91 62l10 11 10-11" fill="none" {...line} />
      <path d="M52 82H134V112H52zM134 92h26q12 0 12 12v8h-38z" fill={TOMATO} {...line} />
      <circle cx="76" cy="114" r="10" fill={PAPER} {...line} />
      <circle cx="150" cy="114" r="10" fill={PAPER} {...line} />
    </>
  ),
  echo: (
    <>
      <path d="M100 65m-52 0a52 52 0 0 1 52 -52v52z" fill={TOMATO} {...line} />
      <path d="M100 13a52 52 0 0 1 52 52h-52z" fill={MARIGOLD} {...line} />
      <path d="M152 65a52 52 0 0 1 -52 52v-52z" fill={SKY} {...line} />
      <path d="M100 117a52 52 0 0 1 -52 -52h52z" fill={LEAF} {...line} />
      <circle cx="100" cy="65" r="17" fill={PAPER} {...line} />
      <path d="M168 26q16 14 18 34M32 104q-16 -14 -18 -34" fill="none" {...line} strokeWidth="7" />
    </>
  ),
  puzzle: (
    <>
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) =>
          r === 1 && c === 2 ? null : (
            <rect key={`${r}${c}`} x={36 + c * 38} y={10 + r * 38} width="34" height="34" rx="3" fill={[PAPER, SKY, MARIGOLD, TOMATO, LEAF][(r * 2 + c) % 5]} {...line} strokeWidth="4" />
          ),
        ),
      )}
      <rect x="148" y="38" width="34" height="34" rx="3" fill={TOMATO} {...line} strokeWidth="4" transform="rotate(14 165 55)" />
      <path d="M144 30q-10 -10 -22 -6" fill="none" {...line} />
    </>
  ),
};

export function Label({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true" className="block w-full">
      {drawings[slug]}
    </svg>
  );
}

/** Also what you hit in Whack-a-Bug. */
export function Bug({ x = 40, y = 40 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 -6l-16 -8M-22 6h-18M-20 16l-14 10M20 -6l16 -8M22 6h18M20 16l14 10M-7 -26l-8 -12M7 -26l8 -12" fill="none" {...line} />
      <ellipse cy="4" rx="23" ry="26" fill={TOMATO} {...line} />
      <path d="M-16 -14a16 13 0 0 1 32 0z" fill={INK} {...line} />
      <path d="M0 -12V29" {...line} />
      <circle cx="-6" cy="-18" r="3.5" fill={PAPER} />
      <circle cx="6" cy="-18" r="3.5" fill={PAPER} />
      <circle cx="-11" cy="6" r="4" fill={INK} />
      <circle cx="11" cy="6" r="4" fill={INK} />
    </g>
  );
}

/** And what you had better not hit. */
export function Feature() {
  return (
    <g transform="translate(40 40)">
      <rect x="-26" y="-8" width="52" height="34" rx="3" fill={MARIGOLD} {...line} />
      <path d="M0 -8v34M-30 -14h60v12h-60z" fill={LEAF} {...line} />
      <path d="M0 -16C-22 -38 -30 -18 0 -16C30 -18 22 -38 0 -16z" fill={LEAF} {...line} />
    </g>
  );
}
