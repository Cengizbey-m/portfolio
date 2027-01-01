/** The versions that never went online, each with its lowest grade on it. */
const versions = [
  { grade: "6.5", at: "translate(62 66) rotate(-11 52 75)" },
  { grade: "7", at: "translate(158 42) rotate(-3 52 75)" },
  { grade: "8", at: "translate(256 44) rotate(4 52 75)" },
  { grade: "8.5", at: "translate(352 64) rotate(12 52 75)" },
];

export function Drawer() {
  return (
    <svg
      className="fm-drawer"
      viewBox="0 0 520 320"
      role="img"
      aria-label={`An open drawer with the older versions of this booklet in it. Their grades: ${versions.map(({ grade }) => grade).join(", ")}.`}
      stroke="#0f1b2d"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M56 206 84 150h352l28 56z" fill="#0f1b2d" />
      {versions.map(({ grade, at }) => (
        <g key={grade} transform={at}>
          <path d="M8 9h104v150H8z" fill="#fdf6e8" strokeWidth="4" />
          <path d="M0 0h104v150H0z" fill="#e5482d" />
          <path d="M14 20h58M14 36h40" stroke="#fffaf0" strokeWidth="9" />
          <circle cx="62" cy="82" r="31" fill="#f2b134" strokeWidth="5" />
          <text x="62" y="92" textAnchor="middle" fill="#0f1b2d" stroke="none">
            {grade}
          </text>
        </g>
      ))}
      <path d="M50 212h444v92H50z" fill="#0f1b2d" stroke="none" opacity=".3" />
      <path d="M34 196h444v96H34z" fill="#0f6c74" />
      <path d="M54 214h404v60H54z" fill="none" stroke="#0a4a52" strokeWidth="5" />
      <circle cx="256" cy="244" r="17" fill="#f2b134" />
      <path d="M248 238c2-4 5-5 9-6" fill="none" stroke="#fffaf0" strokeWidth="5" />
    </svg>
  );
}
