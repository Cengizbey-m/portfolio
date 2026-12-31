import { HandLines } from "../Hand";

const LEGS = [0, 1, 2, 3];

/** What the chapter opens with: a mainboard from above, and in one corner of the processor a booth with the light on. */
export function Mainboard() {
  return (
    <figure className="fm-page fm-plate fm-art" data-ink="marigold">
      <svg
        viewBox="0 0 600 760"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A mainboard from above. A hand points at the processor, where a tiny booth with a light in its window stands in one corner."
        stroke="#0f1b2d"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d="m300 285-90-1100h180z" transform={`rotate(${i * 20} 300 285)`} fill="#ffc64f" stroke="none" />
        ))}
        <g transform="rotate(-10 300 380) translate(80 78)">
          <rect x="16" y="20" width="440" height="620" rx="12" fill="#0f1b2d" stroke="none" opacity=".32" />
          <rect width="440" height="620" rx="12" fill="#0e4f3f" strokeWidth="7" />
          <path
            d="M298 92h36M298 106h36M298 120h36M298 134h36M298 148h36M298 162h36M298 176h36M298 190h36M298 204h36M298 218h36M130 270v34l-22 22v14M150 270v44l-16 16M196 270v52l60 60h60M212 270v44l58 58h50M228 270v36l56 56h40M60 384v18M60 560v24h200l20-20h50"
            fill="none"
            stroke="#2b8a63"
            strokeWidth="4"
          />
          {[
            [24, 24],
            [416, 24],
            [24, 596],
            [416, 596],
          ].map(([x, y]) => (
            <g key={`${x} ${y}`} strokeWidth="4">
              <circle cx={x} cy={y} r="10" fill="#c6d5e0" />
              <path d={`M${x - 4} ${y}h8`} />
            </g>
          ))}
          {/* sockets for the screen, the network and the mouse */}
          <path d="M-14 54h56v44h-56z" fill="#22689b" />
          <path d="M-14 108h56v60h-56z" fill="#c6d5e0" />
          <path d="M-14 178h56v40h-56zM-14 228h56v40h-56z" fill="#8fa3b5" />
          <path d="M-14 72h26M-14 138h26M-14 198h26M-14 248h26" />
          {/* memory */}
          {[334, 360, 386, 412].map((x, i) => (
            <g key={x}>
              <rect x={x - 8} y="48" width="17" height="226" rx="3" fill={i % 2 ? "#e5482d" : "#f7ecd6"} />
              <path d={`M${x} 62v88m0 14v96`} strokeWidth="3" />
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i} strokeWidth="4">
              <circle cx={104 + i * 28} cy="32" r="10" fill="#c6d5e0" />
              <path d={`M${96 + i * 28} 32a8 8 0 0 1 16 0z`} fill="#e5482d" stroke="none" />
            </g>
          ))}
          {/* processor */}
          <rect x="82" y="58" width="216" height="212" rx="6" fill="#8fa3b5" />
          <rect x="98" y="74" width="184" height="180" rx="4" fill="#dfe9f0" />
          <path d="M112 74v22h22M282 224h-22v30" fill="none" strokeWidth="3" opacity=".5" />
          <path d="m106 246 18 0-18-18z" fill="#f2b134" strokeWidth="3" />
          <text x="116" y="140" className="art-chip">
            CPU
          </text>
          <g transform="translate(176 146)">
            <rect width="92" height="94" rx="4" fill="#0b1522" />
            <path d="M46 52-8-26M46 52 6-34M46 52 86-34M46 52l54-78" stroke="#f2b134" strokeWidth="4" opacity="0" />
            <path d="M16 36h60v54H16z" fill="#46a79f" strokeWidth="4" />
            <path d="M27 44h38v26H27z" fill="#ffd76a" strokeWidth="4" />
            <path d="M37 70c0-14 18-14 18 0z" fill="#e5482d" strokeWidth="3" />
            <circle cx="46" cy="56" r="7" fill="#f7ecd6" strokeWidth="3" />
            <path d="M37 53c1-10 17-10 18 0z" fill="#22689b" strokeWidth="3" />
            <path d="M20 14h52l12 22H8z" fill="#e5482d" strokeWidth="4" />
            <path d="M33 16h13l0 18H27zM59 16h9l8 18H61z" fill="#f7ecd6" stroke="none" />
            <path d="M20 14h52l12 22H8z" fill="none" strokeWidth="4" />
          </g>
          {/* battery, BIOS chip */}
          <circle cx="66" cy="352" r="32" fill="#c6d5e0" />
          <path d="M66 340v24M54 352h24" />
          <g strokeWidth="4">
            {LEGS.map((i) => (
              <path key={i} d={`M${142 + i * 16} 334v52`} />
            ))}
            <rect x="130" y="342" width="72" height="36" rx="3" fill="#16293f" />
            <text x="166" y="367" textAnchor="middle" className="art-bios">
              BIOS
            </text>
          </g>
          {/* slots for cards, and the part that cools the rest */}
          {[
            [410, "#e5482d"],
            [456, "#f7ecd6"],
            [502, "#22689b"],
          ].map(([y, fill]) => (
            <g key={y}>
              <rect x="42" y={y} width="252" height="24" rx="3" fill={fill as string} />
              <path d={`M56 ${Number(y) + 12}h150m14 0h60`} strokeWidth="4" />
            </g>
          ))}
          <rect x="320" y="392" width="94" height="106" rx="5" fill="#8fa3b5" />
          <path d="M336 402v86M352 402v86M368 402v86M384 402v86M400 402v86" strokeWidth="4" />
          <path d="M392 524h60v24h-60zM392 556h60v24h-60z" fill="#16293f" strokeWidth="4" />
        </g>
        <g transform="translate(352 322) rotate(44) scale(-2 2) translate(-177 -47)">
          <path d="M-190 32 2 24l6 62-198 12z" fill="#e5482d" />
          <path d="M-190 78 6 66l2 20-198 12z" fill="#a92f1d" stroke="none" />
          <HandLines />
        </g>
      </svg>
    </figure>
  );
}
