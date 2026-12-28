import { C, fade, line } from '../press.mjs';

const f1 = n => n.toFixed(1);
/** a ribbon through [x, y, halfWidth] points: smooth, and as wide as each point says */
function ribbon(pts, steps = 14) {
  const P = [pts[0], ...pts, pts.at(-1)], out = [];
  for (let i = 1; i < P.length - 2; i++) for (let s = 0; s < steps; s++) { const t = s / steps, cr = k => { const [a, b, c, d] = [P[i - 1][k], P[i][k], P[i + 1][k], P[i + 2][k]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3); }; out.push([cr(0), cr(1), cr(2)]); }
  out.push(pts.at(-1));
  return out.map((p, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: p[0], y: p[1], w: p[2], nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l }; });
}
const band = (r, from, to, k0, k1) => { const s = r.slice(from, to + 1); return 'M' + s.map(p => `${f1(p.x + p.nx * p.w * k0)} ${f1(p.y + p.ny * p.w * k0)}`).join('L') + 'L' + s.reverse().map(p => `${f1(p.x + p.nx * p.w * k1)} ${f1(p.y + p.ny * p.w * k1)}`).join('L') + 'z'; };
const note = (x, y, s, c, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0a13 10 -18 1 0 8-9V-54L42-64V-20a13 10 -18 1 0 8 0V-84L0-70z" fill="${c}"/>`;

export default {
  slug: 'thetripman', no: 1, runs: 'Runs on thetripman.com', bg: C.deep, fg: C.paper, label: ['L', 'LIVE'], sub: ['Bookings and payments for a brand', 'with 1.7M followers. Still running.'],
  title: `${line('THE', 652, 50, C.cyan, { x: 40, anchor: 'start', width: 124 })}${line('TRIPMAN', 780, 122, C.paper, { drop: C.tomato })}`,
  art: () => {
    const r = ribbon([[250, 418, 5], [196, 446, 6], [166, 482, 8], [214, 512, 11], [320, 520, 16], [420, 536, 24], [456, 574, 36], [396, 628, 60], [300, 700, 100], [270, 800, 160], [280, 940, 230]]);
    let dash = ''; for (let i = 44; i < r.length - 2;) { const n = 3; dash += band(r, i, Math.min(r.length - 1, i + n), -0.045, 0.045); i += n + 3; }
    return `<circle cx="300" cy="330" r="236" fill="${C.teal}"/><circle cx="300" cy="330" r="236" fill="url(#d2-deep)"/>
    <path d="M20 520Q90 470 170 500T330 488T480 470T600 500V700H20z" fill="#0c5a63"/>${fade(20, 470, 560, 230, 13, 6, C.deep)}<path d="M20 590Q120 560 220 596T420 590T600 570V900H20z" fill="#083c43"/>
    <path d="${band(r, 0, r.length - 1, -1.08, 1.08)}" fill="${C.paper}"/><path d="${band(r, 0, r.length - 1, -1, 1)}" fill="${C.ink}"/><path d="${band(r, 46, r.length - 1, -0.9, -0.85)}${band(r, 46, r.length - 1, 0.85, 0.9)}" fill="${C.paper}"/><path d="${dash}" fill="${C.marigold}"/>
    <g transform="translate(414 214) rotate(39)">
      <path d="M-46 74L-26 262Q0 276 26 262L46 74z" fill="${C.ink}" stroke="${C.ink}" stroke-width="14" stroke-linejoin="round"/><path d="M-40 78L-22 258Q0 268 22 258L40 78z" fill="${C.tomato}"/><path d="M8 78h32L22 258Q14 264 4 264z" fill="${C.brick}"/><rect x="-11" y="126" width="18" height="38" rx="9" fill="${C.ink}"/><rect x="-8" y="129" width="12" height="15" rx="6" fill="${C.paper}"/>
      <circle r="101" fill="${C.ink}"/><circle r="91" fill="${C.cyan}"/><clipPath id="grill"><circle r="91"/></clipPath><g clip-path="url(#grill)"><path d="M-91 -40Q0 -110 91 -40L91 91L20 91Q80 20 20 -91z" fill="${C.teal}" opacity=".55"/>${Array.from({ length: 15 }, (_, i) => `<path d="M${-98 + i * 14} -100Q${-98 + i * 14 + (i - 7) * 4} 0 ${-98 + i * 14} 100M-100 ${-98 + i * 14}Q0 ${-98 + i * 14 + (i - 7) * 4} 100 ${-98 + i * 14}" stroke="${C.ink}" stroke-width="3.4" fill="none"/>`).join('')}<path d="M-66 -44Q-40 -76 -8 -80" stroke="${C.paper}" stroke-width="13" stroke-linecap="round" fill="none"/></g>
      <rect x="-54" y="60" width="108" height="30" rx="7" fill="${C.marigold}" stroke="${C.ink}" stroke-width="9"/>
    </g>
    <path d="M336 628L156 706L290 742zM470 628L600 660V760L506 742z" fill="${C.marigold}" opacity=".32"/>
    <g transform="translate(402 588)">
      <path d="M-84 34h34v30h-34zM50 34h34v30h-34z" fill="${C.ink}"/><path d="M-62 -26L-46 -66Q0 -78 46 -66L62 -26Q88 -20 90 4V38Q0 52 -90 38V4Q-88 -20 -62 -26z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M-48 -26L-37 -57Q0 -65 37 -57L48 -26Q0 -34 -48 -26z" fill="${C.sky}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-32 -29q0 -20 13 -20t13 19zM8 -30q0 -19 13 -19t12 20z" fill="${C.ink}"/>
      <path d="M-34 6Q0 0 34 6L28 28Q0 32 -28 28z" fill="${C.ink}"/><path d="M-26 13Q0 9 26 13M-24 20Q0 17 24 20" stroke="${C.paper}" stroke-width="3" fill="none"/><path d="M-82 2L-44 8L-50 24L-82 20zM82 2L44 8L50 24L82 20z" fill="${C.marigold}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    </g>
    <rect x="20" y="676" width="560" height="210" fill="${C.ink}"/>
    ${note(118, 250, 0.92, C.marigold, -12)}${note(204, 160, 0.66, C.paper, 10)}${note(520, 470, 0.6, C.paper, 12)}${note(96, 392, 0.55, C.cyan, 6)}`;
  },
};
