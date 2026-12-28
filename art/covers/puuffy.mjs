import { C, line } from '../press.mjs';

export default {
  slug: 'puffy', no: 7, runs: 'Runs on puuffy.ca', bg: C.pink, fg: C.ink, label: ['L', 'LIVE'], sub: ['A bakery on Spadina, online', 'before the doors opened'],
  title: line('PUUFFY', 772, 138, C.paper, { drop: C.ink, dx: 6, dy: 6 }),
  art: () => {
    let sd = 5; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647; const cols = [C.tomato, C.sky, C.marigold, C.paper, C.blue]; let rain = '';
    const spots = [[70, 130], [128, 96], [176, 150], [404, 98], [470, 138], [534, 108], [66, 236], [544, 226], [60, 356], [546, 350], [92, 446], [512, 452], [150, 520], [460, 548], [74, 560], [534, 590], [110, 634], [196, 616], [414, 634], [488, 662], [392, 158], [166, 676], [60, 676]];
    spots.forEach(([x, y], i) => { rain += `<rect x="-19" y="-7" width="38" height="14" rx="7" transform="translate(${x} ${y}) rotate(${Math.round(rnd() * 170)})" fill="${cols[i % 5]}" stroke="${C.ink}" stroke-width="4.5"/>`; });
    const waffle = Array.from({ length: 11 }, (_, i) => `<path d="M${100 + i * 36} 380L${280 + i * 36} 720M${500 - i * 36} 380L${320 - i * 36} 720" stroke="${C.amber}" stroke-width="7"/>`).join('');
    const puffs = [[188, 356, 72], [230, 268, 78], [316, 222, 88], [396, 286, 74], [418, 362, 66], [300, 350, 92], [252, 392, 52], [352, 396, 52]];
    return `<circle cx="300" cy="330" r="236" fill="#f8c3cb"/>${rain}
    <path d="M186 416H414L318 676Q300 700 282 676z" fill="${C.marigold}"/><clipPath id="cone"><path d="M186 416H414L318 676Q300 700 282 676z"/></clipPath><g clip-path="url(#cone)">${waffle}<path d="M330 416h90L318 690h-20z" fill="url(#d3-amber)"/></g><path d="M186 416H414L318 676Q300 700 282 676z" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/>
    <g fill="${C.ink}">${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 9}"/>`).join('')}<path d="M120 380H480V430Q470 446 452 430Q440 410 424 436Q408 470 388 440Q372 416 354 444Q336 492 312 452Q296 424 278 450Q258 478 242 446Q226 418 208 440Q186 462 172 436Q150 420 134 424z"/></g>
    <g fill="${C.paper}">${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<path d="M126 372H476V420Q466 434 455 420Q440 398 420 426Q406 456 392 430Q374 402 350 432Q334 474 318 440Q298 410 274 438Q258 462 246 436Q226 404 204 430Q186 448 176 426Q156 408 134 414z"/></g>
    <path d="M150 392Q210 430 262 384Q320 440 372 384Q420 426 470 380Q470 414 452 414Q440 398 420 426Q406 456 392 430Q374 402 350 432Q334 474 318 440Q298 410 274 438Q258 462 246 436Q226 404 204 430Q186 448 176 426Q160 408 140 408z" fill="url(#d3-pink)"/><path d="M190 300q26 -46 70 -34M280 196q26 -30 66 -18M392 300q28 -18 52 2" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M318 112Q306 88 268 84" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M270 84q-40 -14 -62 12q34 16 62 -12z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="5"/><circle cx="326" cy="140" r="33" fill="${C.tomato}" stroke="${C.ink}" stroke-width="8"/><path d="M308 134q4 -16 18 -16" stroke="${C.paper}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  },
};
