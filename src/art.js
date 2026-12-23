/* Personajes, accesorios y objetos: capas WebP dibujadas en art/ y montadas aquí como SVG para poder animarlas. */
import { DATA } from './assets.js';
import RIGS from './rigs.json';
import OBJS from './objs.json';

/* one short blob: address per picture, so the same drawing is decoded once however many copies are on screen */
const URLS = {};
const url = n => URLS[n] || (URLS[n] = (() => {
  try { const [h, b] = DATA[n].split(','), s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return URL.createObjectURL(new Blob([a], { type: h.slice(5, h.indexOf(';')) })); } catch (e) { return DATA[n]; }
})());
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

/* ---------- colours of the apprentice ---------- */
export const AV = {
  hair: ['#4a2a1c', '#1e1620', '#b88a3a', '#a8441c', '#7a52c8', '#3a8ad0', '#c8508a', '#9a9ab8'],
  skin: ['#ffd8c4', '#f6c4ab', '#e0a582', '#c08060', '#8f5a3a', '#6a4028'],
  eyes: ['#7a4a2a', '#2a6ab0', '#3a8a4a', '#6a3ab0'],
  robe: ['#7650cf', '#3a78d8', '#d0508a', '#2a9a7a', '#2a2f78', '#a03050'],
  styles: ['Melena larga', 'Coleta', 'Media melena']
};
const DEF = { hair: 0, skin: 1, eyes: 0, robe: 0 };
export const defaultAv = () => ({ hair: 0, skin: 1, eyes: 0, robe: 0, style: 0 });
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l]; const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); return [(mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6, s, l]; };
const hexHsl = h => hsl(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const channel = (h, s, l, n) => { const k = (n + h * 12) % 12; return (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255; };
/* moves a pixel from the drawn colour to the chosen one, keeping its light and shade */
function shifter(from, to) {
  const [h0, s0, l0] = hexHsl(from), [h1, s1, l1] = hexHsl(to);
  /* above the base tone the room up to white is rescaled, so light hair keeps its shine without burning out */
  return (r, g, b) => { const [h, s, l] = hsl(r, g, b); const H = ((h1 + (s > .04 ? h - h0 : 0)) % 1 + 1) % 1, Sx = clamp(s0 ? s1 * s / s0 : s1), L = clamp(l > l0 ? l1 + (l - l0) * (1 - l1) / (1 - l0) : l1 * l / l0, .02, .98); return [channel(H, Sx, L, 0), channel(H, Sx, L, 8), channel(H, Sx, L, 4)]; };
}
const chosen = (k, cfg) => AV[k][cfg[k]] || AV[k][DEF[k]];
const groupsOf = layer => layer === 'eyes' ? ['eyes', 'skin', 'robe'] : ['hair', 'skin', 'robe'];
const READY = {}, JOBS = {}, LAST = {};
const keyOf = (layer, cfg) => { const g = groupsOf(layer).map(k => (cfg[k] === DEF[k] || !AV[k][cfg[k]]) ? '-' : cfg[k]).join(''); return g === '---' ? '' : layer + '/' + g; };
function pixels(img, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); return [c, x, x.getImageData(0, 0, w, h)]; }
function recolour(layer, cfg) {
  const key = keyOf(layer, cfg); if (!key || READY[key]) return Promise.resolve();
  return JOBS[key] || (JOBS[key] = (async () => {
    const [img, mk] = await Promise.all([loadImg(DATA['girl__' + layer]), loadImg(DATA['girl__' + layer + '__mask'])]);
    const w = img.naturalWidth, h = img.naturalHeight, [c, x, px] = pixels(img, w, h), m = pixels(mk, w, h)[2].data, d = px.data;
    const fs = groupsOf(layer).map(k => cfg[k] === DEF[k] ? null : shifter(AV[k][DEF[k]], chosen(k, cfg)));
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2]; let R = r, G = g, B = b;
      for (let k = 0; k < 3; k++) { const t = m[i + k] / 255; if (!fs[k] || t < .04) continue; const n = fs[k](r, g, b); R += (n[0] - r) * t; G += (n[1] - g) * t; B += (n[2] - b) * t; }
      d[i] = R; d[i + 1] = G; d[i + 2] = B;
    }
    x.putImageData(px, 0, 0);
    const blob = await new Promise(ok => c.toBlob(ok, 'image/png')); READY[key] = blob ? URL.createObjectURL(blob) : c.toDataURL();
    await loadImg(READY[key]).catch(() => { READY[key] = c.toDataURL(); });
    document.querySelectorAll(`image[data-rk="${key}"]`).forEach(e => e.setAttribute('href', READY[key]));
  })().catch(() => { delete JOBS[key]; }));
}
const styleOf = cfg => [0, 1, 2].includes(cfg.style) ? cfg.style : 0;
const girlLayers = st => ['cape', 'back' + st, ...(st === 1 ? ['pony'] : []), 'body', 'arm', 'collar', 'face', 'eyes', 'front' + st];
/* resolves when every layer of this apprentice has its colours */
export const prepGirl = (cfg = defaultAv()) => Promise.all(girlLayers(styleOf(cfg)).map(l => recolour(l, cfg)));

/* ---------- assembling ---------- */
const pic = (ch, l, href, extra = '') => { const [x, y, w, h] = RIGS[ch].l[l]; return `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${href || url(ch + '__' + l)}" preserveAspectRatio="none"${extra}/>`; };
const g = (cls, ...inner) => `<g class="${cls}">${inner.join('')}</g>`;
const wrap = (vb, cls, inner, par = 'xMidYMax meet') => `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="${vb}" preserveAspectRatio="${par}">${inner}</svg>`;
const box = ch => '0 0 ' + RIGS[ch].vb.join(' ');

function girlInner(cfg = defaultAv()) {
  const st = styleOf(cfg);
  const p = l => { const k = keyOf(l, cfg); if (!k) return pic('girl', l); if (READY[k]) { LAST[l] = READY[k]; return pic('girl', l, READY[k]); } recolour(l, cfg).then(() => { LAST[l] = READY[k]; }); return pic('girl', l, LAST[l], ` data-rk="${k}"`); };
  return pic('girl', 'sh') + g('g-body', g('g-cape', p('cape')), g('g-head', p('back' + st), st === 1 ? g('g-pony', p('pony')) : ''), p('body'), g('g-arm', p('arm')), p('collar'), g('g-head', p('face'), g('blink', p('eyes')), p('front' + st)));
}
export const girlSVG = (cfg, cls = '') => wrap(box('girl'), cls, girlInner(cfg), 'xMidYMax slice');

/* ---------- dragon look: evolution, wing/fin colours, accessories ---------- */
export const DRG = { evo: false, wing: 0, fin: 0, acc: {} };
export const LOOKC = [{ n: 'Azul celeste', w: ['#c8ecff', '#6cb8f0', '#5aa0e6'], f: '#8fd3ff', f2: '#4a9ae0' }, { n: 'Lila', w: ['#f6e4ff', '#c48ae8', '#a060d0'], f: '#d8a8ff', f2: '#9a5ad8' }];
const accOf = (id, n, slot, need) => { const [x, y, w, h] = RIGS.acc.l[id]; return { id, n, slot, need, vb: `${x - 8} ${y - 8} ${w + 16} ${h + 16}`, get svg() { return pic('acc', id); } }; };
export const ACC = [
  accOf('lazo', 'Lazo rosa', 'head', 10), accOf('bufanda', 'Bufanda de lana', 'neck', 20), accOf('gafas', 'Gafas de estrella', 'face', 35), accOf('corona', 'Corona de cristal', 'head', 50),
  accOf('collar', 'Collar de perlas', 'neck', 65), accOf('gorro', 'Gorro de mago', 'head', 80), accOf('diadema', 'Diadema de aurora', 'head', 95), accOf('capa', 'Capa de estrellas', 'back', 110)
];
function dragonInner(shadow = true) {
  const A = DRG.acc || {}, acc = id => (id && RIGS.acc.l[id]) ? pic('acc', id) : '', wg = 'drgw' + (DRG.wing ? 1 : 0), fn = 'drgf' + (DRG.fin ? 1 : 0) + (DRG.evo ? 1 : 0);
  const big = (x, y, s) => DRG.evo ? `<g transform="translate(${x} ${y}) scale(1.28) translate(${-x} ${-y})">${s}</g>` : s;
  return (shadow ? pic('drg', 'sh') : '') + g('d-all', g('d-tail', pic(fn, 'tail')), acc(A.back), big(250, 440, g('flapL', pic(wg, 'wingL'))), big(410, 440, g('flapR', pic(wg, 'wingR'))),
    DRG.evo ? pic(fn, 'hip') : '', pic('drg', 'body'), acc(A.neck), pic('drg', 'arms'), g('d-head', pic(fn, 'head'), g('blink', pic('drg', 'eyes')), acc(A.face), acc(A.head)));
}
export const dragonSVG = (cls = '') => wrap(box('drg'), cls, dragonInner(!/flying/.test(cls)));

/* ---------- friends ---------- */
const INNER = {
  olivia: () => pic('olivia', 'sh') + g('o-all', pic('olivia', 'body'), pic('olivia', 'wingL'), g('o-wr', pic('olivia', 'wingR')), pic('olivia', 'head'), g('blink', pic('olivia', 'eyes')), pic('olivia', 'front')),
  bunny: () => cub('bunny'), fox: () => cub('fox'), brisa: () => cub('brisa'),
  penguin: () => { const p = l => pic('penguin', l); return p('sh') + p('body') + g('p-wl', p('wingL')) + g('p-wr', p('wingR')) + p('scarf') + p('front') + g('blink', p('eyes')); },
  marea: () => { const p = l => pic('marea', l); return g('m-tail', p('tail')) + p('body') + g('blink', p('eyes')) + g('m-flip', p('flip')); },
  telmo: () => { const p = l => pic('telmo', l); return p('sh') + p('body') + p('wingL') + g('t-wr', p('wingR')) + g('t-head', p('head'), g('blink', p('eyes')), p('front')); },
  enredo: () => { const p = l => pic('enredo', l); return p('sh') + g('e-tail', p('tail')) + p('body') + p('front') + g('e-head', p('head'), g('blink', p('eyes'))); },
  bruma: () => { const p = l => pic('bruma', l); return p('body') + g('blink', p('eyes')) + p('front'); }
};
const cub = c => pic(c, 'sh') + g('f-tail', pic(c, 'tail')) + pic(c, 'body') + g('c-head', pic(c, 'head'), g('blink', pic(c, 'eyes')), RIGS[c].l.front ? pic(c, 'front') : '');
const friend = k => (cls = '') => wrap(box(k), cls, INNER[k]());
export const olivia = friend('olivia'), bunny = friend('bunny'), fox = friend('fox'), penguin = friend('penguin'), bruma = friend('bruma'), brisa = friend('brisa'), marea = friend('marea'), telmo = friend('telmo'), enredo = friend('enredo');
/* a character's layers flattened on a canvas; box = part of the drawing to keep */
export async function drawChar(ch, layers, [bx, by, bw, bh]) {
  const c = document.createElement('canvas'); c.width = bw; c.height = bh; const x = c.getContext('2d');
  for (const l of layers) { const [a, b, w, h] = RIGS[ch].l[l]; x.drawImage(await loadImg(DATA[ch + '__' + l]), a - bx, b - by, w, h); }
  return c;
}
export const egg = (cls = '') => wrap(box('egg'), cls, '<defs><radialGradient id="eGlow"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".85"/><stop offset="1" stop-color="#b48cf0" stop-opacity="0"/></radialGradient></defs><circle class="e-glow" cx="200" cy="250" r="200" fill="url(#eGlow)"/>' + pic('egg', 'body')
  + '<g class="cracks" transform="scale(2)" fill="none" stroke-linecap="round" stroke-linejoin="round">' + ['M100 50 L 90 78 L 108 94 L 96 118', 'M90 78 L 60 90 M 108 94 L 136 86 L 146 104', 'M96 118 L 78 144 M 96 118 L 120 138 L 112 162'].map((d, i) => `<g class="c${i + 1}"><path d="${d}" stroke="#ffe9a8" stroke-width="7" opacity=".7"/><path d="${d}" stroke="#4a2a90" stroke-width="3.4"/></g>`).join('') + '</g>');
export const pedestal = () => wrap(box('ped'), '', pic('ped', 'body'));
export const ANIMAL = { bunny, fox, peng: penguin };

/* ---------- objects of the puzzles, animals and plants ---------- */
export const objIn = (n, x = 0, y = 0, k = 1) => `<image x="${x}" y="${y}" width="${OBJS[n][0] * k}" height="${OBJS[n][1] * k}" href="${url('o_' + n)}"/>`;
export const obj = (n, cls = '', over = '') => wrap(`0 0 ${OBJS[n].join(' ')}`, cls, objIn(n) + over, 'xMidYMid meet');
export const icon = n => `<svg class="ani" viewBox="0 0 240 240"><image width="240" height="240" href="${url('a_' + n)}"/></svg>`;
export const iconIn = (n, x, y, s) => `<image x="${x}" y="${y}" width="${s}" height="${s}" href="${url('a_' + n)}"/>`;
export const STAR = obj('star', 'starI');

/* ---------- portraits: same drawings, cropped by viewBox ---------- */
const CROP = { g: '216 36 420 420', d: '96 60 440 390', o: '80 -10 440 440', b: '30 60 560 420', bunny: '66 -46 340 380', fox: '74 -8 326 340', peng: '76 -10 330 330', k: '70 40 334 300', m: '24 24 400 370', t: '100 24 360 360', e: '10 -50 500 500' };
export function portrait(kind, cfg) {
  if (kind === 'x') return obj('star');
  const inner = kind === 'g' ? girlInner(cfg) : kind === 'd' ? dragonInner() : INNER[{ o: 'olivia', b: 'bruma', bunny: 'bunny', fox: 'fox', peng: 'penguin', k: 'brisa', m: 'marea', t: 'telmo', e: 'enredo' }[kind]]();
  return wrap(CROP[kind], '', inner, 'xMidYMid slice');
}
