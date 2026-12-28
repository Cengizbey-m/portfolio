import { C, line } from '../press.mjs';

export default {
  slug: 'this-site', no: 10, runs: 'Runs in what you are holding', bg: C.navy, fg: C.paper, label: ['L', 'LIVE'], sub: ['Ten boxes, drawn in code.', 'This one is in it too.'], depth: 5,
  title: line('THIS SITE', 772, 122, C.marigold),
  art: (inner) => {
    let sd = 9; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647; let stars = '';
    for (let i = 0; i < 46; i++) { const x = 34 + rnd() * 532, y = 84 + rnd() * 540, r = 1.6 + rnd() * 2.6; stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${C.paper}"/>`; }
    const hand = `<path d="M-30 720L20 560L116 604L96 760z" fill="${C.tomato}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M14 556L124 606L112 640L4 592z" fill="${C.brick}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M30 566C20 500 56 446 104 430L164 420V600C150 624 118 616 104 598z" fill="${C.paper}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/>`;
    const thumb = `<path d="M112 560C108 524 134 500 160 512L204 540C222 552 212 580 190 576L160 570C150 596 124 600 112 560z" fill="${C.paper}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M186 546q16 4 12 16" stroke="${C.ink}" stroke-width="5" fill="none"/>`;
    return `${stars}<circle cx="300" cy="330" r="232" fill="#f3e2bd"/><circle cx="300" cy="330" r="232" fill="url(#d1-amber)"/>
    ${hand}<g transform="translate(600 0) scale(-1 1)">${hand}</g>
    <rect x="142" y="92" width="316" height="566" rx="34" fill="${C.ink}"/><rect x="151" y="101" width="298" height="548" rx="27" fill="${C.sky}"/><path d="M418 101h4q27 0 27 27v494q0 27 -27 27h-4z" fill="${C.blue}"/>
    <rect x="174" y="124" width="252" height="372" rx="14" fill="${C.ink}"/><svg x="184" y="134" width="232" height="348" viewBox="0 0 600 900">${inner ? `<image href="${inner}" width="600" height="900"/>` : `<rect width="600" height="900" fill="${C.marigold}"/>`}</svg>
    <path d="M214 520h28v26h26v28h-26v26h-28v-26h-26v-28h26z" fill="${C.ink}"/><circle cx="352" cy="584" r="21" fill="${C.tomato}" stroke="${C.ink}" stroke-width="8"/><circle cx="402" cy="548" r="21" fill="${C.marigold}" stroke="${C.ink}" stroke-width="8"/><path d="M272 626h24M306 626h24" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(-16 34)">${thumb}</g><g transform="translate(616 20) scale(-1 1)">${thumb}</g>`;
  },
};
