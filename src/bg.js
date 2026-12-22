/* Fondos: ilustraciones por capas (img/), en horizontal (L) y vertical (P), con lo que se mueve dibujado encima. */
import REG from './valley.json';
const R0 = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const SPARK = (x, y, r) => `M${x} ${y - r}Q${x + r * .12} ${y - r * .12} ${x + r} ${y}Q${x + r * .12} ${y + r * .12} ${x} ${y + r}Q${x - r * .12} ${y + r * .12} ${x - r} ${y}Q${x - r * .12} ${y - r * .12} ${x} ${y - r}Z`;
/* a few stars that breathe slowly over the painted sky */
const twinkles = (n, h, seed) => { const R = R0(seed); let s = ''; for (let i = 0; i < n; i++) { const x = Math.round(R() * 1600), y = Math.round(R() * h); s += `<path class="tw" style="animation-delay:${(R() * 5).toFixed(1)}s;animation-duration:${(3.5 + R() * 3).toFixed(1)}s" d="${SPARK(x, y, Math.round(5 + R() * 7))}" fill="#fff6d8"/>`; } return s; };
const flies = (n, y0, y1, seed, c = ['#fff3a0', '#fffbe0']) => { const R = R0(seed); let s = ''; for (let i = 0; i < n; i++) { const x = (R() * 1600).toFixed(0), y = (y0 + R() * (y1 - y0)).toFixed(0); s += `<g class="fly" style="animation-delay:${(R() * 6).toFixed(1)}s;animation-duration:${(6 + R() * 4).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="10" fill="${c[0]}" opacity=".25"/><circle cx="${x}" cy="${y}" r="3" fill="${c[1]}"/></g>`; } return s; };
const live = (inner, cls = '') => `<svg class="layer ${cls}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${inner}</svg>`;
const im = (n, cls = '') => `<div class="layer im ${cls}" style="--l:url(img/${n[0]}L_${n[1]}.webp);--p:url(img/${n[0]}P_${n[1]}.webp)"></div>`;
const lw = (k, ...inner) => `<div class="lw" data-k="${k}">${inner.join('')}</div>`;

export const SCENES = { academy: 'abc', lake: 'ab', valley: 'a', flight: 'a', forest: 'abc', mountain: 'ab', sea: 'abc', deep: 'a' };
/* loads the pictures of a scene ahead of time so it never appears half painted */
const got = {};
export function preload(kind) {
  const o = innerWidth / innerHeight < 1 ? 'P' : 'L', l = [...(SCENES[kind] || '')].map(x => `${kind}${o}_${x}`);
  if (kind === 'flight' || kind === 'deep') l.push(...[1, 2, 3].map(i => `${kind}_s${i}`)); if (kind === 'valley') l.push('valley_over'); if (kind === 'mountain') l.push('stormcloud');
  return Promise.all(l.map(n => got[n] || (got[n] = new Promise(ok => { const i = new Image(); i.onload = i.onerror = () => ok(i); i.src = `img/${n}.webp`; }))));
}

export const academyBg = () => `<div class="bg academy" data-par>${lw(4, im(['academy', 'a']), live(twinkles(16, 420, 7)))}${lw(9, im(['academy', 'b'], 'floatL'))}${lw(16, im(['academy', 'c']), live(flies(18, 520, 860, 5)))}</div>`;
export const lakeBg = () => `<div class="bg lake" data-par>${lw(4, im(['lake', 'a']), live(twinkles(16, 380, 3)))}${lw(14, im(['lake', 'b']))}<div class="snow"></div></div>`;

/* ---------- valley (paintable): flat colour below, one drawing with lines, light and shade on top ---------- */
export const VALLEY_REGIONS = [
  ['far', 'colinas lejanas', '#9ab8f0'], ['hills', 'colinas', '#7ccf9a'], ['meadow', 'pradera', '#9ae6a8'], ['river', 'río', '#8fd3ff'],
  ['crown', 'Árbol Cantor', '#b48cf0'], ['trunk', 'tronco', '#a0705a'], ['trees', 'arbolitos', '#5cc27a'], ['walls', 'casita', '#fff1e0'],
  ['roof', 'tejado', '#e0607e'], ['door', 'puerta', '#ffb36b'], ['mush', 'setas', '#ff7aa8'], ['flowers', 'flores', '#ff9ccf'], ['stones', 'piedras', '#c9b8f0'], ['fence', 'valla', '#ffffff']
];
const GREY = { far: '#cfcfd8', hills: '#c2c2cc', meadow: '#d8d8e0', river: '#c8c8d2', crown: '#bdbdc8', trunk: '#a8a8b4', trees: '#b4b4c0', walls: '#e2e2ea', roof: '#b0b0bc', door: '#a4a4b0', mush: '#c6c6d0', flowers: '#d0d0da', stones: '#b8b8c4', fence: '#e6e6ee' };
const ORDER = ['far', 'hills', 'meadow', 'river', 'trees', 'trunk', 'crown', 'walls', 'roof', 'door', 'fence', 'stones', 'mush', 'flowers'];
const SMALL = { fence: 14, stones: 18, mush: 16, flowers: 16, door: 8, trunk: 8 }; // extra margin for fingers
export function valleyBg() {
  const shape = id => `<path data-r="${id}" d="${REG[id]}" fill="${GREY[id]}"${SMALL[id] ? ` stroke="#fff" stroke-opacity="0" stroke-width="${SMALL[id]}" pointer-events="all"` : ''}/>`;
  return `<div class="bg valley" data-par>${lw(4, im(['valley', 'a'], 'vsky'))}${lw(12, `<svg class="layer paint" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${ORDER.map(shape).join('')}<image href="img/valley_over.webp" x="-400" y="180" width="2400" height="920" pointer-events="none"/></svg>`)}<div class="fx"></div></div>`;
}

/* ---------- flight and deep sea: painted sky plus three strips that loop ---------- */
const strip = (n, i) => `<div class="scroll s${i}"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet"><image href="img/${n}_s${i}.webp" x="0" y="440" width="1601" height="460" preserveAspectRatio="none"/><image href="img/${n}_s${i}.webp" x="1600" y="440" width="1600" height="460" preserveAspectRatio="none"/></svg></div>`;
export const flightBg = () => `<div class="bg flight">${im(['flight', 'a'], 'flat')}${live(twinkles(10, 260, 4), 'flat')}${[1, 2, 3].map(i => strip('flight', i)).join('')}</div>`;
export function deepBg() {
  const R = R0(91); let bub = ''; for (let i = 0; i < 24; i++) { const x = (R() * 1600).toFixed(0), y = (250 + R() * 650).toFixed(0), r = 4 + R() * 8; bub += `<g class="bub" style="animation-delay:${(R() * 6).toFixed(1)}s;animation-duration:${(7 + R() * 5).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#dff6ff" fill-opacity=".18" stroke="#e6faff" stroke-width="1.8" opacity=".8"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${(r * .24).toFixed(1)}" fill="#fff"/></g>`; }
  return `<div class="bg deep">${im(['deep', 'a'], 'flat')}${live(bub, 'flat')}${[1, 2, 3].map(i => strip('deep', i)).join('')}</div>`;
}

/* ---------- crystal forest: data-c says how many layers have got their colour back ---------- */
export const forestBg = (level = 0) => `<div class="bg forest" data-c="${level}" data-par>${lw(4, im(['forest', 'a'], 'fo0'), live(twinkles(14, 400, 31), 'fo0'))}${lw(12, im(['forest', 'b'], 'fo1'))}${lw(20, im(['forest', 'c'], 'fo2'), live(flies(14, 480, 860, 17, ['#bff4ff', '#ffffff']), 'fo2'))}</div>`;

/* ---------- thunder mountains ---------- */
const BOLT = (cls, x, y, k) => `<g class="bolt ${cls}" transform="translate(${x} ${y}) scale(${k})"><path d="M10 0 L -24 108 L 14 98 L -34 240 L 56 82 L 14 92 L 44 0 Z" fill="#ffe27a" stroke="#ffe27a" stroke-width="16" stroke-linejoin="round" opacity=".35"/><path d="M10 0 L -24 108 L 14 98 L -34 240 L 56 82 L 14 92 L 44 0 Z" fill="#fffbe0" stroke="#ffd84a" stroke-width="4" stroke-linejoin="round"/></g>`;
export const mountainBg = (storm = 1) => `<div class="bg mountain${storm ? ' storm' : ''}" data-par>${lw(4, im(['mountain', 'a']), live(twinkles(14, 380, 23)), `<svg class="layer" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice">${BOLT('b1', 560, 130, 1)}${BOLT('b2', 1010, 120, .9)}</svg><div class="stormcl">${[[4, 0, 46], [30, -3, 40], [58, -2, 48], [84, 1, 42]].map(([x, y, w]) => `<img src="img/stormcloud.webp" alt="" style="left:${x - 16}%;top:${y}%;width:max(${w * .62}%,230px)">`).join('')}</div>`)}${lw(18, im(['mountain', 'b']))}<div class="flashsky"></div><div class="snow"></div></div>`;

/* ---------- aurora sea ---------- */
const AUR = ['#7fe0b0', '#8fd3ff', '#c9a6ff', '#ff9ccf'];
const auroraPaths = () => AUR.map((c, i) => { const y = 130 + i * 62; return `<path class="aur a${i}" d="M-100 ${y + 60} C 200 ${y - 50} 450 ${y + 120} 800 ${y + 10} C 1100 ${y - 80} 1350 ${y + 100} 1700 ${y}" stroke="${c}" stroke-width="${74 - i * 6}" fill="none" stroke-linecap="round"/>`; }).join('');
export const seaBg = (on = false) => `<div class="bg sea${on ? ' on' : ''}" data-par>${lw(4, im(['sea', 'a']), live(twinkles(16, 420, 31)), `<svg class="layer auroras" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice"><defs><filter id="seBlur" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="16"/></filter></defs><g filter="url(#seBlur)">${auroraPaths()}</g></svg>`)}${lw(10, im(['sea', 'b']))}${lw(18, im(['sea', 'c']))}</div>`;
