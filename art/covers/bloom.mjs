import { C, fade, line } from '../press.mjs';

export default {
  slug: 'bloom', no: 6, runs: 'Runs on any phone', bg: C.green, fg: C.paper, label: ['L', 'LIVE'], sub: ['Tasks, habits, notes and calendar', 'in one planner that works offline'],
  title: line('BLOOM', 772, 146, C.pink),
  art: () => {
    const petal = (len, wid, fill, extra = '') => `<path d="M0 -34C${-wid * 0.5} -${len * 0.36} ${-wid * 0.62} -${len * 0.74} 0 -${len}C${wid * 0.62} -${len * 0.74} ${wid * 0.5} -${len * 0.36} 0 -34z" fill="${fill}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>${extra}`;
    const ring = (n, off, fn) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${off + i * 360 / n})">${fn(i)}</g>`).join('');
    const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-70 -60 -64 -170 0 -240C64 -170 70 -60 0 0z" fill="${c}"/><path d="M0 0V-220M0 -50L-32 -84M0 -50L32 -84M0 -100L-38 -138M0 -100L38 -138M0 -150L-28 -180M0 -150L28 -180" stroke="${C.green}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
    return `${fade(20, 20, 560, 660, 17, 5.2, '#0b4435', 'top')}${leaf(90, 640, -52, 1.02, C.leaf)}${leaf(510, 640, 52, 1.02, C.leaf)}${leaf(180, 690, -22, 0.95, '#3f7f4b')}${leaf(420, 690, 22, 0.95, '#3f7f4b')}${leaf(64, 150, -128, 0.62, '#3f7f4b')}${leaf(536, 150, 128, 0.62, '#3f7f4b')}
    <g transform="translate(300 356)">${ring(12, 15, () => petal(262, 136, C.rose, `<path d="M0 -60V-215" stroke="${C.ink}" stroke-width="4" opacity=".55"/>`))}${ring(12, 0, i => petal(236, 128, C.pink, `<path d="M-20 -70Q-14 -120 0 -150Q14 -120 20 -70z" fill="url(#d3-rose)"/><path d="M0 -${i % 3 ? 206 : 196}V-${i % 3 ? 218 : 222}" stroke="${C.ink}" stroke-width="${i % 3 ? 7 : 12}" stroke-linecap="round"/>`))}
    ${ring(12, 15, () => petal(122, 66, C.paper))}<circle r="52" fill="${C.marigold}" stroke="${C.ink}" stroke-width="6"/><circle r="52" fill="url(#d2-amber)"/>
    <path d="M0 0L-94 -56" stroke="${C.ink}" stroke-width="21" stroke-linecap="round"/><path d="M0 0L92 -152" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/><circle r="19" fill="${C.ink}"/><circle r="7" fill="${C.tomato}"/></g>`;
  },
};
