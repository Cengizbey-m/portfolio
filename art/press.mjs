// The print shop: inks, frame, type and texture that every box shares.
export const C = { ink:'#0f1b2d', paper:'#f7ecd6', tomato:'#e5482d', brick:'#a92f1d', marigold:'#f2b134', amber:'#c8791a', sky:'#6fbde4', blue:'#22689b', navy:'#16293f', teal:'#0f6c74', deep:'#0a4a52', cyan:'#38c6d9', green:'#0e4f3f', leaf:'#5fa05a', mint:'#a9d7b8', pink:'#f4a9b8', rose:'#d9587a', plum:'#3f2450', violet:'#7a4a92', orange:'#ee7b30', french:'#2b5fa3', skin:'#f7ecd6' };
export const W = 600, H = 900, F = 20;
export const defs = `
<filter id="print" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="slow"/>
  <feDisplacementMap in="SourceGraphic" in2="slow" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="bled"/>
  <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" seed="11" result="fast"/>
  <feColorMatrix in="fast" type="matrix" values="0 0 0 0 .97  0 0 0 0 .925  0 0 0 0 .84  0 0 0 -13 3.95" result="specks"/>
  <feComposite in="specks" in2="bled" operator="in" result="wear"/>
  <feMerge><feMergeNode in="bled"/><feMergeNode in="wear"/></feMerge>
</filter>
${[['ink',C.ink],['paper',C.paper],['brick',C.brick],['amber',C.amber],['rose',C.rose],['deep',C.deep],['blue',C.blue],['violet',C.violet],['tomato',C.tomato],['pink',C.pink],['orange',C.orange]].map(([n,c]) => [[1,1.3],[2,2.0],[3,2.8]].map(([k,r]) => `<pattern id="d${k}-${n}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="${r}" fill="${c}"/></pattern>`).join('')).join('')}
`;
/** rows of dots that grow from one edge to the other */
export function fade(x, y, w, h, step, max, color, from = 'bottom') {
  let o = '', row = 0;
  for (let yy = y; yy < y + h; yy += step * 0.866, row++) for (let xx = x + (row % 2) * step / 2; xx < x + w; xx += step) {
    const t = from === 'bottom' ? (yy - y) / h : from === 'top' ? 1 - (yy - y) / h : from === 'right' ? (xx - x) / w : 1 - (xx - x) / w;
    const r = max * Math.sqrt(Math.max(0, t)); if (r > 0.5) o += `M${(xx - r).toFixed(1)} ${yy.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
  }
  return `<path d="${o}" fill="${color}"/>`;
}
/** one line of type, stretched by the font's own width axis until it fills `width` */
export const line = (t, y, size, color, { x = 300, width = 524, anchor = 'middle', extra = '', drop = null, dx = 5, dy = 5 } = {}) => {
  const a = (c, ox, oy) => `<text class="fit" data-width="${width}" x="${x + ox}" y="${y + oy}" text-anchor="${anchor}" font-size="${size}" fill="${c}" ${extra}>${t}</text>`;
  return (drop ? a(drop, dx, dy) : '') + a(color, 0, 0);
};
export const small = (t, x, y, color, anchor = 'start', size = 17) => `<text class="small" x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${t}</text>`;
/** what kind of box it is, drawn like the label every boxed game has in its corner */
export const label = (letter, word, x, y, fg, bg) => `<g transform="translate(${x} ${y})"><rect width="48" height="62" rx="3" fill="${fg}"/><text class="fit" x="24" y="40" text-anchor="middle" font-size="42" data-width="0" style="font-stretch:92%" fill="${bg}">${letter}</text><rect x="3" y="47" width="42" height="12" fill="${bg}"/><text class="tiny" x="24" y="56.6" text-anchor="middle" font-size="9.4" fill="${fg}">${word}</text></g>`;
export function page(c, font, inner = '') {
  return `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Anybody;src:url(${font});font-weight:100 900;font-stretch:50% 150%}
html,body{margin:0;background:transparent}svg{display:block}
.fit{font-family:Anybody;font-weight:900}.small{font-family:Anybody;font-weight:750;font-stretch:96%;letter-spacing:.01em}.tiny{font-family:Anybody;font-weight:800;font-stretch:80%}
</style><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs}<clipPath id="art"><rect x="${F}" y="${F}" width="${W - 2 * F}" height="${H - 2 * F}" rx="5"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/><g filter="url(#print)"><g clip-path="url(#art)"><rect width="${W}" height="${H}" fill="${c.bg}"/>${c.art(inner)}
${small('No. ' + c.no, 42, 60, c.fg)}${small(c.runs, 558, 60, c.fg, 'end')}
${c.title}${label(c.label[0], c.label[1], 42, 800, c.fg, c.labelBg ?? c.bg)}${small(c.sub[0], 104, 826, c.fg)}${small(c.sub[1], 104, 850, c.fg)}
</g></g></svg><script>
document.fonts.load('900 50px Anybody').then(()=>{for(const t of document.querySelectorAll('.fit')){const want=+t.dataset.width;if(!want)continue;let a=50,b=150;for(let i=0;i<14;i++){const m=(a+b)/2;t.style.fontStretch=m+'%';t.getComputedTextLength()>want?b=m:a=m}
const got=t.getComputedTextLength();if(Math.abs(got-want)>3){t.setAttribute('textLength',want);t.setAttribute('lengthAdjust','spacingAndGlyphs');console.log('stretch',t.textContent,Math.round(got),want)}}document.body.dataset.done=1})
</script>`;
}
