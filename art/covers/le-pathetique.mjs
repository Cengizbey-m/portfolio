import { C, fade, line } from '../press.mjs';

const star = (x, y, r, fill, stroke) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); } return `<path d="${d}z" fill="${fill}" stroke="${stroke}" stroke-width="6" stroke-linejoin="round"/>`; };

export default {
  slug: 'le-pathetique', no: 8, runs: 'BearHacks 2026', bg: C.french, fg: C.paper, label: ['J', 'JAM'], sub: ['An AI critic that looks at your', 'dinner and insults it out loud'],
  title: `${line('LE', 648, 54, C.marigold, { x: 40, anchor: 'start', width: 76 })}${line('PATHÉTIQUE', 772, 104, C.paper)}`,
  art: () => {
    // half a croissant as half a moustache: overlapping rolls, smaller to the tip
    const rolls = [[34, 446, 50, 60, 12], [84, 440, 44, 56, 2], [130, 424, 38, 48, -14], [170, 398, 31, 40, -30], [200, 366, 23, 31, -46], [220, 336, 14, 22, -58]];
    const half = `${[...rolls].reverse().map(([x, y, rx, ry, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${rx}" ry="${ry}" fill="${C.marigold}" stroke="${C.ink}" stroke-width="7"/><path d="M${-rx * 0.1} ${-ry * 0.8}Q${rx * 0.75} 0 ${-rx * 0.1} ${ry * 0.85}Q${rx * 0.2} 0 ${-rx * 0.1} ${-ry * 0.8}z" fill="${C.amber}"/><path d="M${-rx * 0.5} ${-ry * 0.5}q${-rx * 0.2} ${ry * 0.4} 0 ${ry * 0.8}" stroke="${C.paper}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join('')}`;
    return `${fade(20, 20, 560, 420, 17, 6, '#244f8a', 'top')}
    <path d="M62 700C70 610 150 580 226 566H374C450 580 530 610 538 700z" fill="${C.ink}"/><path d="M226 552L300 640L374 552z" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/><path d="M300 596L236 562V650zM300 596L364 562V650z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><circle cx="300" cy="600" r="17" fill="${C.tomato}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M154 330C150 470 206 572 300 576C394 572 450 470 446 330C446 230 390 176 300 176C210 176 154 230 154 330z" fill="${C.paper}" stroke="${C.ink}" stroke-width="9"/>
    <path d="M154 350q-34 -14 -34 24t38 34M446 350q34 -14 34 24t-38 34" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M404 230C446 280 452 380 420 470C406 512 380 552 330 570C420 560 446 470 446 330C446 280 432 250 404 230z" fill="url(#d3-pink)"/>
    <path d="M108 236C84 150 180 92 306 92C436 92 520 152 490 226C480 250 440 244 396 236C300 220 220 226 162 248C132 260 114 256 108 236z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M108 236C130 214 220 190 310 192C410 194 470 210 490 226C480 250 440 244 396 236C300 220 220 226 162 248C132 260 114 256 108 236z" fill="${C.brick}"/><path d="M300 94q2 -24 18 -32" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M150 160q40 -36 104 -42" stroke="${C.paper}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M336 268q40 -34 80 -6" stroke="${C.ink}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M344 330h62q-4 32 -31 32t-31 -32z" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M338 330h74" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><circle cx="366" cy="342" r="11" fill="${C.ink}"/>
    <circle cx="226" cy="330" r="66" fill="${C.ink}"/><circle cx="226" cy="330" r="58" fill="${C.marigold}"/><circle cx="226" cy="330" r="45" fill="${C.sky}" stroke="${C.ink}" stroke-width="5"/><path d="M190 326h72q-4 36 -36 36t-36 -36z" fill="#fff"/><path d="M184 324h84" stroke="${C.ink}" stroke-width="12"/><circle cx="216" cy="339" r="12" fill="${C.ink}"/><path d="M252 296l14 16M238 290l10 10" stroke="${C.paper}" stroke-width="6" stroke-linecap="round"/>
    <path d="M168 362C140 420 150 520 176 600" stroke="${C.marigold}" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/>
    <path d="M292 378q-16 30 6 38q14 4 24 -4" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <g transform="translate(300 0)">${half}<g transform="scale(-1 1)">${half}</g></g><path d="M276 524q24 -14 48 0" stroke="${C.ink}" stroke-width="9" stroke-linecap="round" fill="none"/>
    ${[0, 1, 2, 3, 4].map(i => star(366 + i * 46, 630, 19, 'none', C.paper)).join('')}`;
  },
};
