import girlRaw from '../art/girl.svg';
import dragonRaw from '../art/dragon.svg';
import oliviaRaw from '../art/olivia.svg';
import bunnyRaw from '../art/bunny.svg';
import foxRaw from '../art/fox.svg';
import penguinRaw from '../art/penguin.svg';
import brumaRaw from '../art/bruma.svg';
import eggRaw from '../art/egg.svg';
import brisaRaw from '../art/brisa.svg';
import mareaRaw from '../art/marea.svg';

/* make every id unique per instance so several copies can live in the page */
let uid = 0;
export function inst(raw, cls = '') {
  const k = 'i' + (++uid) + '_';
  let s = raw.replace(/<\?xml[^>]*>/, '');
  s = s.replace(/id="([^"]+)"/g, (m, a) => `id="${k}${a}"`).replace(/url\(#([^)]+)\)/g, (m, a) => `url(#${k}${a})`).replace(/href="#([^"]+)"/g, (m, a) => `href="#${k}${a}"`);
  s = s.replace('<svg ', `<svg class="${cls}" `);
  return s;
}
/* colour helpers */
const hex2hsl = h => { const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0; const L = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; S = L > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H /= 6; } return [H, S, L]; };
const hsl2hex = (h, s, l) => { const f = n => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function shift(c, baseOld, baseNew) {
  const [h, s, l] = hex2hsl(c), [h0, s0, l0] = hex2hsl(baseOld), [h1, s1, l1] = hex2hsl(baseNew);
  return hsl2hex(((h1 + (h - h0)) % 1 + 1) % 1, cl(s0 ? s1 * s / s0 : s1), cl(l1 + (l - l0), .02, .98));
}
const GROUPS = {
  hair: ['#4a2a1c', ['#6b3f2a', '#4a2a1c', '#3a2018', '#2c1812', '#2a140c']],
  skin: ['#f6c4ab', ['#ffe3d3', '#f6c4ab', '#f3b89e', '#e59d84', '#e39a80', '#d99078', '#c47a66', '#d98f78', '#e8a88e', '#b87a6a', '#a8665a']],
  robe: ['#7650cf', ['#9a74e8', '#7650cf', '#5b38b0', '#3e2490', '#c9b0ff', '#3b2a8a', '#22175a', '#2a1660', '#e6d8ff']],
  eyes: ['#7a4a2a', ['#b98a5a', '#7a4a2a', '#3a1f12']]
};
export const AV = {
  hair: ['#4a2a1c', '#1e1620', '#b88a3a', '#a8441c', '#7a52c8', '#3a8ad0', '#c8508a', '#9a9ab8'],
  skin: ['#ffd8c4', '#f6c4ab', '#e0a582', '#c08060', '#8f5a3a', '#6a4028'],
  eyes: ['#7a4a2a', '#2a6ab0', '#3a8a4a', '#6a3ab0'],
  robe: ['#7650cf', '#3a78d8', '#d0508a', '#2a9a7a', '#2a2f78', '#a03050'],
  styles: ['Melena larga', 'Coleta', 'Media melena']
};
export const defaultAv = () => ({ hair: 0, skin: 1, eyes: 0, robe: 0, style: 0 });
const PONY_BACK = 'M100 120 C 94 170 98 200 104 214 C 130 222 190 222 216 214 C 222 200 226 170 220 120 Z';
const PONY_TAIL = '<path class="o g-pony" transform="translate(160 206) scale(1.12) translate(-160 -198)" d="M204 92 C 252 92 266 156 256 226 C 250 270 232 300 212 322 C 218 284 224 246 216 206 C 210 174 202 144 194 118 Z" fill="url(#hair)"/>';
const LOCKS = {
  1: ['M110 120 C 104 150 106 180 112 200 C 116 190 120 180 122 170 C 121 150 120 136 122 126 Z', 'M210 120 C 216 150 214 180 208 200 C 204 190 200 180 198 170 C 199 150 200 136 198 126 Z'],
  2: ['M110 120 C 100 160 102 200 112 230 C 120 226 126 216 128 204 C 124 180 120 150 122 126 Z', 'M210 120 C 220 160 218 200 208 230 C 200 226 194 216 192 204 C 196 180 200 150 198 126 Z']
};
const BOB_BACK = 'M100 120 C 92 170 94 210 104 232 C 130 244 190 244 216 232 C 226 210 228 170 220 120 Z';
export function girlRawFor(cfg = defaultAv()) {
  let s = girlRaw;
  for (const [g, [base, list]] of Object.entries(GROUPS)) {
    const nb = AV[g][cfg[g]]; if (nb.toLowerCase() === base) continue;
    for (const c of list) s = s.split(c).join('§' + shift(c, base, nb).slice(1) + '§');
  }
  s = s.replace(/§([0-9a-f]{6})§/g, '#$1');
  if (cfg.style === 1 || cfg.style === 2) {
    s = s.replace(/(<path id="hairLong"[^>]*d=")[^"]*(")/, `$1${cfg.style === 1 ? PONY_BACK : BOB_BACK}$2`);
    s = s.replace(/(<path id="lockL"[^>]*d=")[^"]*(")/, `$1${LOCKS[cfg.style][0]}$2`).replace(/(<path id="lockR"[^>]*d=")[^"]*(")/, `$1${LOCKS[cfg.style][1]}$2`);
    if (cfg.style === 1) s = s.replace('<path id="hairLong"', PONY_TAIL + '<path id="hairLong"');
  }
  return s;
}
/* add animation hooks to the girl */
export function girlSVG(cfg, cls = '') {
  let g = girlRawFor(cfg);
  g = g.replace('<!-- cape back -->', '<g class="g-body">\n<!-- cape back -->');
  g = g.replace('<path class="o" d="M112 240', '<path class="o g-cape" d="M112 240');
  g = g.replace('<g id="head"', '<g class="g-head"><g id="head"');
  g = g.replace(/\s*<\/svg>\s*$/, '\n</g></g></svg>');
  g = g.replace('<g id="eyes">', '<g id="eyes" class="blink">');
  g = g.replace('<g id="armR">', '<g id="armR" class="g-arm">');
  g = g.replace(/<svg [^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 640" preserveAspectRatio="xMidYMax meet">');
  return inst(g, cls);
}
/* ---------- dragon look: evolution, wing/fin colours, accessories ---------- */
export const DRG = { evo: false, wing: 0, fin: 0, acc: {} };
export const LOOKC = [{ n: 'Azul celeste', w: ['#c8ecff', '#6cb8f0', '#5aa0e6'], f: '#8fd3ff', f2: '#4a9ae0' }, { n: 'Lila', w: ['#f6e4ff', '#c48ae8', '#a060d0'], f: '#d8a8ff', f2: '#9a5ad8' }];
const STARP = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' '; } return d + 'Z'; };
export const ACC = [
  { id: 'lazo', vb: '160 30 76 46', n: 'Lazo rosa', slot: 'head', need: 10, svg: '<g class="acc"><path d="M196 54 C 182 36 168 44 172 58 C 176 70 190 64 196 58 Z M 200 58 C 214 40 230 46 226 60 C 222 72 208 66 200 60 Z" fill="#ff8fc8" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><circle cx="198" cy="58" r="7" fill="#ff5fae" stroke="#3a1f7a" stroke-width="3"/></g>' },
  { id: 'bufanda', vb: '86 140 128 80', n: 'Bufanda de lana', slot: 'neck', need: 20, svg: '<g class="acc"><path d="M98 146 C 128 166 172 166 202 146 L 208 164 C 174 186 126 186 92 164 Z" fill="#ff8a9a" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><path d="M180 168 L 196 214 L 176 216 L 166 172 Z" fill="#ff6b80" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><path d="M110 158 L 118 172 M 130 164 L 134 178 M 150 166 L 150 180 M 170 164 L 166 178 M 190 158 L 182 172" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>' },
  { id: 'gafas', vb: '82 60 136 68', n: 'Gafas de estrella', slot: 'face', need: 35, svg: `<g class="acc"><path d="${STARP(118, 94, 30)}" fill="#ffd86b" fill-opacity=".35" stroke="#ffb020" stroke-width="5" stroke-linejoin="round"/><path d="${STARP(182, 94, 30)}" fill="#ffd86b" fill-opacity=".35" stroke="#ffb020" stroke-width="5" stroke-linejoin="round"/><path d="M142 90 C 146 84 154 84 158 90" stroke="#ffb020" stroke-width="5" fill="none" stroke-linecap="round"/></g>` },
  { id: 'corona', vb: '108 0 84 56', n: 'Corona de cristal', slot: 'head', need: 50, svg: '<g class="acc"><path d="M120 50 L 116 14 L 134 32 L 150 4 L 166 32 L 184 14 L 180 50 Z" fill="#bff4ff" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><path d="M120 50 L 180 50 L 180 42 L 120 42 Z" fill="#ffd86b" stroke="#3a1f7a" stroke-width="3"/><circle cx="150" cy="30" r="5" fill="#ff9ccf"/><circle cx="130" cy="38" r="3.5" fill="#b48cf0"/><circle cx="170" cy="38" r="3.5" fill="#b48cf0"/></g>' },
  { id: 'collar', vb: '94 140 112 40', n: 'Collar de perlas', slot: 'neck', need: 65, svg: '<g class="acc">' + Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 104 + t * 92, y = 152 + Math.sin(t * Math.PI) * 18; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === 5 ? 9 : 6}" fill="#fffaf2" stroke="#9a8ab8" stroke-width="2"/><circle cx="${(x - 2).toFixed(1)}" cy="${(y - 2).toFixed(1)}" r="2" fill="#fff"/>`; }).join('') + '</g>' },
  { id: 'gorro', vb: '92 -8 116 78', n: 'Gorro de mago', slot: 'head', need: 80, svg: `<g class="acc"><path d="M104 56 C 130 40 170 40 196 56 L 176 4 C 170 -4 160 -2 158 6 Z" fill="#5b38b0" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><path d="M96 58 C 130 44 170 44 204 58 C 200 66 100 66 96 58 Z" fill="#7650cf" stroke="#3a1f7a" stroke-width="3"/><path d="${STARP(160, 30, 9)}" fill="#ffd86b"/><path d="${STARP(136, 46, 5)}" fill="#fff6c8"/></g>` },
  { id: 'diadema', vb: '76 22 148 60', n: 'Diadema de aurora', slot: 'head', need: 95, svg: `<g class="acc"><defs><linearGradient id="auG" x1="0" x2="1"><stop offset="0" stop-color="#7fe0b0"/><stop offset=".5" stop-color="#8fd3ff"/><stop offset="1" stop-color="#ff9ccf"/></linearGradient></defs><path d="M86 74 C 100 34 200 34 214 74" stroke="#3a1f7a" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M86 74 C 100 34 200 34 214 74" stroke="url(#auG)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${STARP(150, 40, 14)}" fill="#fff6c8" stroke="#3a1f7a" stroke-width="2.5" stroke-linejoin="round"/></g>` },
  { id: 'capa', vb: '70 145 160 140', n: 'Capa de estrellas', slot: 'back', need: 110, svg: `<g class="acc"><path d="M104 150 C 74 200 76 256 92 280 L 208 280 C 224 256 226 200 196 150 Z" fill="#2a2f78" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><path d="${STARP(100, 230, 7)} ${STARP(204, 214, 6)} ${STARP(96, 262, 5)} ${STARP(206, 256, 7)}" fill="#ffd86b"/></g>` }
];
const EVO_FLUKE = c => `<path class="d" d="M256 182 C 268 160 290 154 298 162 C 288 170 284 178 286 188 C 294 196 294 208 288 214 C 278 204 266 198 254 196 Z" fill="${c.f}"/>`;
const EVO_CREST = c => `<path class="d" d="M126 46 C 128 22 140 10 150 4 C 160 10 172 22 174 46 Z" fill="${c.f}"/><path d="M138 40 C 140 26 146 18 150 14 M 162 40 C 160 26 154 18 150 14" stroke="${c.f2}" stroke-width="2.4" fill="none" opacity=".7"/>`;
const EVO_BACK = c => `<path class="d" d="M100 196 C 82 200 74 214 76 228 C 86 222 96 222 102 224 Z" fill="${c.f}"/><path class="d" d="M200 196 C 218 200 226 214 224 228 C 214 222 204 222 198 224 Z" fill="${c.f}"/>`;
export function dragonRawLook() {
  const c = LOOKC[DRG.wing] || LOOKC[0], cf = LOOKC[DRG.fin] || LOOKC[0];
  let d = dragonRaw;
  if (DRG.wing) d = d.replace('stop-color="#c8ecff"', `stop-color="${c.w[0]}"`).replace('stop-color="#6cb8f0"', `stop-color="${c.w[1]}"`).split('#5aa0e6').join(c.w[2]);
  if (DRG.fin) d = d.split('fill="#8fd3ff"').join(`fill="${cf.f}"`);
  if (DRG.evo) {
    d = d.replace('<path class="d" d="M250 186 L 262 168 L 268 190 Z" fill="' + (DRG.fin ? cf.f : '#8fd3ff') + '"/>', EVO_FLUKE(cf));
    d = d.replace('<g id="dWingL">', '<g transform="translate(108 160) scale(1.32) translate(-108 -160)"><g id="dWingL">').replace('<g id="dWingR">', '</g><g transform="translate(192 160) scale(1.32) translate(-192 -160)"><g id="dWingR">').replace('<!-- body -->', '</g><!-- body -->');
    d = d.replace('<!-- feet -->', EVO_BACK(cf) + '<!-- feet -->');
    d = d.replace(/<path class="d" d="M150 40 L 158 28 L 162 44 Z"[^>]*\/>/, EVO_CREST(cf));
    d = d.replace(/<svg ([^>]*)>/, '<svg $1 data-evo="1">');
  }
  const acc = id => (ACC.find(a => a.id === id) || {}).svg || '';
  const A = DRG.acc || {};
  if (A.back) d = d.replace('<!-- body -->', acc(A.back) + '<!-- body -->');
  if (A.neck) d = d.replace('<!-- head -->', acc(A.neck) + '<!-- head -->');
  const head = (A.face ? acc(A.face) : '') + (A.head ? acc(A.head) : '');
  if (head) { const k = d.lastIndexOf('</g>'); d = d.slice(0, k) + head + d.slice(k); }
  return d;
}
export function dragonSVG(cls = '') {
  let d = dragonRawLook().replace('<!-- tail -->', '<g class="d-all">\n<!-- tail -->').replace(/\s*<\/svg>\s*$/, '\n</g></svg>');
  d = d.replace('<g id="dTail">', '<g id="dTail" class="d-tail">').replace('<g id="dWingL">', '<g id="dWingL" class="flapL">').replace('<g id="dWingR">', '<g id="dWingR" class="flapR">').replace('<g id="dEyes">', '<g id="dEyes" class="blink">').replace('<g id="dHeadG">', '<g id="dHeadG" class="d-head">');
  return inst(d, cls);
}
export const olivia = (c = '') => inst(oliviaRaw, c);
export const bunny = (c = '') => inst(bunnyRaw, c);
export const fox = (c = '') => inst(foxRaw, c);
export const penguin = (c = '') => inst(penguinRaw, c);
export const bruma = (c = '') => inst(brumaRaw, c);
export const egg = (c = '') => inst(eggRaw, c);
export const brisa = (c = '') => inst(brisaRaw, c);
export const marea = (c = '') => inst(mareaRaw, c);
export const ANIMAL = { bunny, fox, peng: penguin };
/* portraits: crop by viewBox */
export function portrait(kind, cfg) {
  const crop = { g: '104 52 112 120', d: '50 4 200 170', o: '50 0 200 230', b: '20 30 280 200', x: '0 0 100 100', bunny: '40 0 160 190', fox: '30 20 180 170', peng: '40 10 160 160', k: '30 30 180 170', m: '30 40 180 150' }[kind];
  let s = kind === 'g' ? girlRawFor(cfg) : kind === 'd' ? dragonRawLook() : kind === 'm' ? mareaRaw : kind === 'o' ? oliviaRaw : kind === 'b' ? brumaRaw : kind === 'bunny' ? bunnyRaw : kind === 'fox' ? foxRaw : kind === 'peng' ? penguinRaw : kind === 'k' ? brisaRaw : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="ps"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffc23a"/></radialGradient></defs><path d="M50 14 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3z" fill="url(#ps)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
  s = s.replace(/<svg [^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${crop}" preserveAspectRatio="xMidYMid slice">`);
  return inst(s);
}
export const STAR = '<svg viewBox="0 0 100 100" class="starI"><path d="M50 6 l13 28 30 3 -23 20 7 30 -27 -16 -27 16 7 -30 -23 -20 30 -3z" fill="#ffd25a" stroke="#fff6c8" stroke-width="5" stroke-linejoin="round"/><path d="M50 22 l6 14 -6 -2 -6 2z" fill="#fff" opacity=".7"/></svg>';
