/** The hand that points at things, like in the margins of very old books. The sleeve is from the jacket on the title screen. */
export function Hand({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 190 104" aria-hidden="true">
      <HandLines />
    </svg>
  );
}

/** Only the lines, for bigger drawings. The finger tip is at 177, 47. */
export function HandLines({ sleeve = "#e5482d", fold = "#a92f1d" }: { sleeve?: string; fold?: string }) {
  return (
    <g stroke="#0f1b2d" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-6 26 54 20l6 66-66 4z" fill={sleeve} />
      <path d="M-6 68c22-6 40-6 64 0l2 18-66 4z" fill={fold} stroke="none" />
      <path d="M-6 26 54 20l6 66-66 4" fill="none" />
      <path d="M52 15h15c4 0 6 2 6 6l3 64c0 4-2 6-6 6H58c-4 0-6-2-6-6l-3-64c0-4 1-6 3-6z" fill="#fffaf0" />
      <path d="M58 30h12M59 44h12M60 58h12M61 72h12" strokeWidth="3" />
      <path
        d="M75 34c10-4 14-10 22-18 6-6 16-8 20-3 5 6 0 13-6 19l-4 5h64c13 0 13 19 0 19h-42c9 1 10 14 1 16 7 2 6 14-3 15 4 4 1 12-7 12H98c-9 0-15-4-21-6z"
        fill="#f7ecd6"
      />
      <path d="M129 56h-20M130 72h-18M127 87h-14" fill="none" strokeWidth="4" />
      <path d="M160 41c5 1 9 3 10 6" fill="none" strokeWidth="3" />
    </g>
  );
}
