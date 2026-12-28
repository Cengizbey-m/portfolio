import { C } from '../press.mjs';

export default {
  slug: 'landlord', no: 4, runs: 'Runs at the front desk', bg: C.plum, fg: C.paper, label: ['O', 'OPEN'], sub: ['Rents out gaming PCs by the hour,', 'never the same one twice'],
  title: `<text class="fit" data-width="524" x="300" y="770" text-anchor="middle" font-size="124"><tspan fill="${C.marigold}">LAN</tspan><tspan fill="${C.paper}">DLORD</tspan></text>`,
  art: () => {
    let w = ''; const lit = new Set(['0-1', '3-0', '1-3', '3-2', '0-4', '2-4', '3-4']);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) { const on = lit.has(k + '-' + r), x = 52 + k * 128, y = 96 + r * 120;
      w += `<rect x="${x}" y="${y}" width="112" height="92" fill="${on ? C.marigold : '#321c41'}"/>` + (on ? `<path d="M${x} ${y}h112v${18 + (k * 7) % 20}h-112z" fill="${C.amber}"/>` + ((k + r) % 2 ? `<path d="M${x + 30} ${y + 92}v-14q2-16 18-18a15 15 0 1 1 16 0q16 2 18 18v14z" fill="${C.plum}"/><path d="M${x + 39} ${y + 52}a17 17 0 0 1 34 0" stroke="${C.plum}" stroke-width="5" fill="none"/>` : '') : '') + `<path d="M${x + 56} ${y}v92" stroke="${C.plum}" stroke-width="5"/><rect x="${x - 6}" y="${y + 92}" width="124" height="8" fill="#5a3570"/>`; }
    return `${w}
    <g transform="rotate(24 300 380)">
      <path d="M300 196C240 150 150 170 128 250C108 322 168 352 206 330" fill="none" stroke="${C.sky}" stroke-width="0"/>
      <circle cx="300" cy="196" r="92" fill="${C.ink}"/><circle cx="300" cy="196" r="80" fill="${C.paper}"/><circle cx="300" cy="196" r="80" fill="url(#d1-amber)"/><circle cx="300" cy="158" r="21" fill="${C.ink}"/>
      <path d="M252 262h96v28l-16 12v160h-64V302l-16-12z" fill="${C.ink}"/><path d="M264 268h72v18l-16 12v170h-40V298l-16-12z" fill="${C.paper}"/><path d="M300 298v164" stroke="${C.amber}" stroke-width="5"/>
      <path d="M232 452h136v168h-136z" fill="${C.ink}"/><path d="M244 464h112v144h-112z" fill="${C.sky}"/><path d="M244 464h112v34h-112z" fill="#a9d9ef"/><path d="M270 474h60v70l-12 12h-36l-12-12z" fill="${C.ink}"/><path d="M280 484h40v54l-6 6h-28l-6-6z" fill="#a9d9ef"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${249 + i * 13.2} 562h9v64h-9z" fill="${C.marigold}" stroke="${C.ink}" stroke-width="2.5"/>`).join('')}
    </g>
    <path d="M392 214C430 246 452 262 452 300" stroke="${C.ink}" stroke-width="12" fill="none"/><path d="M392 214C430 246 452 262 452 300" stroke="${C.marigold}" stroke-width="5" fill="none"/>
    <g transform="rotate(8 452 420)"><path d="M452 276L556 420L452 566L348 420z" fill="${C.ink}" stroke="${C.ink}" stroke-width="16" stroke-linejoin="round"/><path d="M452 283L550 420L452 560L354 420z" fill="${C.tomato}" stroke="${C.tomato}" stroke-width="12" stroke-linejoin="round"/><circle cx="452" cy="312" r="11" fill="${C.plum}"/>
    <text class="fit" data-width="0" style="font-stretch:88%" x="452" y="422" text-anchor="middle" font-size="56" fill="${C.paper}">PC 7</text><text class="small" x="452" y="446" text-anchor="middle" font-size="13.5" fill="${C.paper}">Drop at the desk,</text><text class="small" x="452" y="463" text-anchor="middle" font-size="13.5" fill="${C.paper}">the clock stops</text></g>`;
  },
};
