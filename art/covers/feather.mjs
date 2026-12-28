import { C, line, small } from '../press.mjs';

const f1 = n => n.toFixed(1);

export default {
  slug: 'capstone-ai-finance', no: 2, runs: 'Team of four', bg: '#f3e2bd', fg: C.ink, label: ['1', 'OF 50+'], sub: ['AI market insights. I found the hole', 'in its live API and built the fix.'],
  title: line('FEATHER', 772, 132, C.ink),
  art: () => {
    let sd = 21; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;
    const P = [[116, 668], [196, 520], [300, 330], [470, 96]], at = t => { const u = 1 - t; return [0, 1].map(k => u ** 3 * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t ** 3 * P[3][k]); };
    const tan = t => { const a = at(Math.max(0, t - 0.01)), b = at(Math.min(1, t + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
    let candles = ''; const n = 27; let trend = 0;
    for (const side of [1, -1]) for (let i = 0; i < n; i++) { const t = 0.2 + 0.78 * i / (n - 1), [x, y] = at(t), a = tan(t) + side * (0.95 - 0.35 * t) , L = (side > 0 ? 150 : 132) * Math.pow(Math.sin(Math.PI * (0.1 + 0.86 * (i / (n - 1)))), 0.62) * (0.9 + rnd() * 0.18);
      const c = (k) => [x + Math.cos(a) * L * k, y + Math.sin(a) * L * k], s0 = 0.16 + rnd() * 0.16, s1 = 0.72 + rnd() * 0.18, w = 11.5; const [ax, ay] = c(0.03), [bx, by] = c(1), [cx, cy] = c(s0), [dx, dy] = c(s1); trend = rnd() < 0.62;
      candles += `<path d="M${f1(ax)} ${f1(ay)}L${f1(bx)} ${f1(by)}" stroke="${C.ink}" stroke-width="2.6"/><path d="M${f1(cx)} ${f1(cy)}L${f1(dx)} ${f1(dy)}" stroke="${C.ink}" stroke-width="${w + 5}"/><path d="M${f1(cx + Math.cos(a) * 2.5)} ${f1(cy + Math.sin(a) * 2.5)}L${f1(dx - Math.cos(a) * 2.5)} ${f1(dy - Math.sin(a) * 2.5)}" stroke="${trend ? '#2f8f5b' : C.tomato}" stroke-width="${w}"/>`; }
    const grid = Array.from({ length: 9 }, (_, i) => `<path d="M20 ${120 + i * 68}H580" stroke="#dcc697" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>${small(String(320 - i * 20), 552, 114 + i * 68, '#c3a96f', 'end', 14)}`).join('');
    return `${grid}<path d="M20 600L38 612L50 584L64 626L78 604L92 652L112 672" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${candles}<path d="M112 674C194 522 300 330 473 92C312 336 214 516 126 680z" fill="${C.ink}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M100 690L112 660L134 672z" fill="${C.ink}"/>`;
  },
};
