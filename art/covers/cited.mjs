import { C, fade, line } from '../press.mjs';

// a quotation mark, ball at (0,0)
const q66 = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0 26A26 26 0 0 1-26 0C-26-34-6-58 24-66C16-52 6-40 3-26A26 26 0 0 1 0 26z"/></g>`;
const q99 = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${-s})" fill="${c}"><path d="M0 26A26 26 0 0 1-26 0C-26-34-6-58 24-66C16-52 6-40 3-26A26 26 0 0 1 0 26z"/></g>`;
const law = ['8 (3) An organization shall', 'respond to a request with due', 'diligence and in any case', 'not later than thirty days', 'after receipt of the request.'];

export default {
  slug: 'cited', no: 3, runs: 'Runs in a browser, API or editor', bg: C.marigold, fg: C.ink, label: ['O', 'OPEN'], sub: ['An AI agent for Canadian law', 'that has to prove its answer'],
  title: line('CITED', 772, 158, C.ink),
  art: () => `${fade(20, 20, 560, 330, 15, 6.6, '#f8cb62', 'top')}
  <path d="M136 138C168 166 206 184 300 186C394 184 432 166 464 138C474 190 496 220 512 286C534 380 528 500 486 660H114C72 500 66 380 88 286C104 220 126 190 136 138z" fill="${C.ink}"/>
  <path d="M88 330C40 400 44 540 112 652L132 620C96 520 92 420 112 340zM512 330C560 400 556 540 488 652L468 620C504 520 508 420 488 340z" fill="${C.blue}"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${74 + i * 5} ${420 + i * 50}q14 26 38 22M${526 - i * 5} ${420 + i * 50}q-14 26 -38 22" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
  <path d="M176 484C176 452 220 440 300 440C380 440 424 452 424 484C436 560 424 612 404 660H196C176 612 164 560 176 484z" fill="${C.paper}"/>
  <circle cx="204" cy="318" r="112" fill="${C.tomato}"/><circle cx="396" cy="318" r="112" fill="${C.tomato}"/>
  <circle cx="204" cy="318" r="97" fill="${C.paper}"/><circle cx="396" cy="318" r="97" fill="${C.paper}"/>
  ${q66(172, 334, 1.02, C.ink)}${q66(236, 334, 1.02, C.ink)}${q99(364, 302, 1.02, C.ink)}${q99(428, 302, 1.02, C.ink)}
  <path d="M300 356L336 398L300 470L264 398z" fill="${C.marigold}"/><path d="M300 356L336 398L300 470z" fill="${C.amber}"/>
  <rect x="190" y="552" width="222" height="25" fill="${C.marigold}" transform="rotate(-1 300 566)"/>
  ${law.map((t, i) => `<text x="300" y="${498 + i * 24.5}" text-anchor="middle" font-family="Georgia,serif" font-size="16.5" font-weight="${i === 3 ? 700 : 400}" fill="${C.ink}">${t}</text>`).join('')}
  <g fill="${C.tomato}"><path d="M196 640q10-14 20 0v38q-10 10-20 0zM222 640q10-14 20 0v38q-10 10-20 0zM248 640q10-14 20 0v38q-10 10-20 0z"/><path d="M332 640q10-14 20 0v38q-10 10-20 0zM358 640q10-14 20 0v38q-10 10-20 0zM384 640q10-14 20 0v38q-10 10-20 0z"/></g>`,
};
