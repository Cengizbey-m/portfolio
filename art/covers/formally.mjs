import { C, line } from '../press.mjs';

export default {
  slug: 'formally-prototype', no: 9, runs: 'Still in the gym', bg: C.orange, fg: C.ink, label: ['D', 'IN DEV'], sub: ['A fitness tracker, second try.', 'The first one taught me what to cut.'],
  title: line('FORMALLY', 772, 122, C.ink),
  art: () => {
    const row = (y, t, on) => `<rect x="212" y="${y}" width="34" height="34" rx="4" fill="${on ? C.leaf : C.paper}" stroke="${C.ink}" stroke-width="6"/>${on ? `<path d="M219 ${y + 16}l9 10l18 -26" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<text class="fit" data-width="0" style="font-stretch:92%" x="262" y="${y + 28}" font-size="30" fill="${C.ink}">${t}</text>`;
    const arm = `<path d="M196 376C160 356 128 366 104 396" stroke="${C.ink}" stroke-width="78" fill="none" stroke-linecap="round"/><path d="M98 392C84 350 84 306 100 262" stroke="${C.ink}" stroke-width="66" fill="none" stroke-linecap="round"/>
      <path d="M196 376C160 356 128 366 104 396" stroke="${C.paper}" stroke-width="60" fill="none" stroke-linecap="round"/><path d="M98 392C84 350 84 306 100 262" stroke="${C.paper}" stroke-width="48" fill="none" stroke-linecap="round"/>
      <path d="M116 372C120 328 168 312 190 350" fill="${C.paper}" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M128 366C134 338 166 330 180 354z" fill="url(#d3-tomato)"/>
      <path d="M72 262C64 224 78 196 108 196C142 196 152 222 140 254C134 274 82 284 72 262z" fill="${C.paper}" stroke="${C.ink}" stroke-width="9"/><path d="M96 198q-4 20 2 34M116 198q0 18 2 32M134 210q-4 12 -4 22M72 240q30 12 66 -2" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M76 296q24 10 50 2v20q-26 8 -50 -2z" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>`;
    const leg = x => `<path d="M${x} 576v84" stroke="${C.ink}" stroke-width="42"/><path d="M${x} 576v70" stroke="${C.paper}" stroke-width="25"/><path d="M${x - 14} 612h28" stroke="${C.tomato}" stroke-width="11"/>`;
    const drop = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -20C10 -4 13 2 13 9A13 13 0 0 1 -13 9C-13 2 -10 -4 0 -20z" fill="${C.sky}" stroke="${C.ink}" stroke-width="5"/>`;
    return `<circle cx="300" cy="360" r="240" fill="#f39a55"/>${Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${i * 15} 300 360)" d="M300 -200L322 100H278z" fill="#f39a55"/>`).join('')}<circle cx="300" cy="360" r="240" fill="url(#d2-orange)"/>
    ${leg(252)}${leg(348)}<path d="M206 676q-8 -34 34 -34h34v34zM394 676q8 -34 -34 -34h-34v34z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    ${arm}<g transform="translate(600 0) scale(-1 1)">${arm}</g>
    <rect x="170" y="226" width="260" height="362" rx="18" fill="${C.blue}" stroke="${C.ink}" stroke-width="10"/><path d="M400 232h16q10 0 10 12v328q0 10 -10 10h-16z" fill="${C.navy}"/><rect x="194" y="268" width="212" height="296" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M232 280v-46q0 -10 12 -10h26q2 -46 30 -46t30 46h26q12 0 12 10v46z" fill="${C.marigold}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><circle cx="300" cy="206" r="10" fill="${C.ink}"/><path d="M232 244h136v18H232z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="6"/>
    ${row(310, 'Squat', 1)}${row(368, 'Water', 1)}${row(426, 'Protein', 1)}${row(484, 'Rest', 0)}
    ${drop(206, 176, -38)}${drop(398, 172, 40)}${drop(170, 130, -30)}${drop(436, 122, 34)}`;
  },
};
