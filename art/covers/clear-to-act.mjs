import { C, line } from '../press.mjs';

const king = (suit, shade, tie, word) => `
  <g transform="rotate(9 424 214)"><rect x="372" y="118" width="112" height="146" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/><path d="M372 118h112v34h-112z" fill="${suit}" stroke="${C.ink}" stroke-width="8"/><text class="small" x="428" y="142" text-anchor="middle" font-size="19" fill="${C.paper}">${word}</text><path d="M388 176h80M388 196h80M388 216h56" stroke="${C.ink}" stroke-width="6"/><path d="M388 242q12 -16 20 0t22 -4" stroke="${tie}" stroke-width="6" fill="none"/></g>
  <path d="M300 346H74C78 306 112 282 176 270L250 252H350L424 270C488 282 522 306 526 346z" fill="${suit}" stroke="${C.ink}" stroke-width="9"/>
  <path d="M452 346C470 316 474 292 466 262L428 252C418 282 414 306 410 346z" fill="${shade}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M424 256C410 240 412 222 430 220H462C480 224 480 244 468 264z" fill="${C.paper}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M428 234h34M432 246h32" stroke="${C.ink}" stroke-width="5"/>
  <path d="M250 250L300 346L350 250z" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/><path d="M286 284h28l-6 18l12 44h-40l12 -44z" fill="${tie}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M250 248L214 306L262 330L288 290zM350 248L386 306L338 330L312 290z" fill="${shade}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M268 222h64v36q-32 30 -64 0z" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/><path d="M272 240q28 18 56 0v14q-28 20 -56 0z" fill="url(#d3-ink)"/>
  <path d="M232 116C230 196 254 240 300 244C346 240 370 196 368 116z" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/><path d="M236 172C238 216 262 244 300 244C338 244 362 216 364 172C354 206 332 214 318 206Q300 196 282 206C268 214 246 206 236 172z" fill="${C.ink}"/><path d="M286 220q14 -8 28 0" stroke="${C.paper}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M224 168C216 118 226 92 300 92C374 92 384 118 376 168L362 160C360 142 354 134 344 128C310 138 276 136 256 128C246 134 240 142 238 160z" fill="${C.ink}"/>
  <path d="M242 156h50v12q-2 20 -25 20t-25 -20zM308 156h50v12q-2 20 -25 20t-25 -20z" fill="${C.sky}" stroke="${C.ink}" stroke-width="7"/><path d="M292 160q8 -6 16 0" stroke="${C.ink}" stroke-width="7" fill="none"/>
  <path d="M218 104L204 34L250 66L274 18L300 60L326 18L350 66L396 34L382 104z" fill="${C.marigold}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M218 106q82 -20 164 0v-20q-82 -20 -164 0z" fill="${C.amber}" stroke="${C.ink}" stroke-width="7"/>${[[204, 30], [274, 14], [326, 14], [396, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${tie}" stroke="${C.ink}" stroke-width="5"/>`).join('')}`;

export default {
  slug: 'clear-to-act', no: 5, runs: 'Runs in a browser', bg: C.tomato, fg: C.paper, label: ['D', 'DEMO'], sub: ['Finds the conflict of interest', 'before the lawyer takes the file'],
  title: '',
  art: () => { const idx = c => `<text class="fit" data-width="0" x="66" y="138" text-anchor="middle" font-size="46" style="font-stretch:74%" fill="${c}">K</text><text class="fit" data-width="0" x="66" y="178" text-anchor="middle" font-size="40" style="font-stretch:74%" fill="${c}">§</text>`;
   return `<rect x="33" y="80" width="534" height="700" rx="26" fill="${C.ink}"/><rect x="41" y="88" width="518" height="684" rx="19" fill="${C.paper}"/><rect x="92" y="112" width="416" height="636" rx="5" fill="none" stroke="${C.blue}" stroke-width="5"/>
   <clipPath id="up"><rect x="92" y="0" width="416" height="430"/></clipPath>
   <g clip-path="url(#up)"><g transform="translate(18 114) scale(.92)">${king(C.tomato, C.brick, C.blue, 'Client')}</g></g><g transform="rotate(180 300 430)"><g clip-path="url(#up)"><g transform="translate(18 114) scale(.92)">${king(C.blue, C.navy, C.tomato, 'Opponent')}</g></g></g>
   ${idx(C.tomato)}<g transform="rotate(180 300 430)">${idx(C.blue)}</g>
   <g transform="rotate(-4 300 430)"><rect x="-10" y="386" width="620" height="88" fill="${C.ink}"/>${line('CLEAR TO ACT', 457, 78, C.marigold, { width: 516 })}</g>`; },
};
