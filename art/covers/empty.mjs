import { C, line, fade } from '../press.mjs';

// The box behind every wrong address. The moth is the first computer bug: in 1947 one was taped into a logbook at Harvard.
const wing = `<path d="M0 -4C18 -62 96 -84 116 -46C128 -20 96 14 14 14z" fill="${C.paper}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M8 14C50 16 82 34 74 62C66 84 24 76 4 36z" fill="${C.marigold}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><circle cx="80" cy="-38" r="14" fill="${C.tomato}" stroke="${C.ink}" stroke-width="6"/><circle cx="46" cy="44" r="8" fill="${C.ink}"/>`;

export default {
  slug: 'empty', no: 404, runs: 'Runs nowhere', bg: C.sky, fg: C.ink, label: ['?', 'LOST'], sub: ['There is nothing at this address,', 'apart from a moth.'],
  title: line('EMPTY', 772, 150, C.ink),
  art: () => `${fade(20, 380, 560, 300, 13, 5.4, C.blue)}
    <path d="M300 452C372 420 366 372 306 366S228 318 288 292" stroke="${C.paper}" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round" fill="none"/>
    <g transform="translate(300 214) rotate(-14)">${wing}<g transform="scale(-1 1)">${wing}</g>
      <path d="M-6 -34C-10 -66 -28 -78 -44 -78M6 -34C10 -66 28 -78 44 -78" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M0 -40C16 -40 18 -18 15 8C13 34 8 56 0 66C-8 56 -13 34 -15 8C-18 -18 -16 -40 0 -40z" fill="${C.brick}" stroke="${C.ink}" stroke-width="8"/><path d="M-14 4h28M-12 24h24M-8 44h16" stroke="${C.ink}" stroke-width="6"/></g>
    <g stroke="${C.ink}" stroke-width="10" stroke-linejoin="round">
      <path d="M182 446L418 446L448 384L152 384z" fill="#e3ab68"/><path d="M182 446L418 446L462 520L138 520z" fill="${C.ink}"/>
      <path d="M138 520L182 446L98 404L46 472z" fill="#e3ab68"/><path d="M462 520L418 446L502 404L554 472z" fill="#cf9250"/>
      <path d="M138 520H462V688H138z" fill="#d79c58"/></g>
    <path d="M300 520H457V683H300z" fill="url(#d2-amber)"/><path d="M280 520h40v62l-10 -8l-10 8l-10 -8l-10 8z" fill="${C.paper}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M176 652v-34M164 630l12 -14l12 14M212 652v-34M200 630l12 -14l12 14M160 662h68" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};
