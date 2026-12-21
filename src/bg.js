import night from '../art/night.svgpart';
const R0 = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function starsSVG(n = 140, h = 520, seed = 7) {
  const R = R0(seed); let st = '';
  for (let i = 0; i < n; i++) { const x = R() * 1600, y = R() * h, r = R() * 1.8 + .4; st += `<circle class="${i % 6 ? '' : 'tw'}" style="animation-delay:${(R() * 3).toFixed(2)}s;animation-duration:${(2 + R() * 3).toFixed(2)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff"/>`; }
  for (let i = 0; i < 6; i++) { const x = R() * 1600, y = R() * 380; st += `<path class="tw" style="animation-delay:${(R() * 3).toFixed(2)}s" d="M${x} ${y - 7}L${x + 1.6} ${y - 1.6}L${x + 7} ${y}L${x + 1.6} ${y + 1.6}L${x} ${y + 7}L${x - 1.6} ${y + 1.6}L${x - 7} ${y}L${x - 1.6} ${y - 1.6}Z" fill="#fff6d0"/>`; }
  return st;
}
function fliesSVG(n, y0, y1, seed) { const R = R0(seed); let s = ''; for (let i = 0; i < n; i++) { const x = R() * 1600, y = y0 + R() * (y1 - y0); s += `<g class="fly" style="animation-delay:${(R() * 6).toFixed(2)}s;animation-duration:${(5 + R() * 4).toFixed(1)}s"><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="#fff3a0" opacity=".25"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.6" fill="#fffbe0"/></g>`; } return s; }
function flowersSVG(n, x0, x1, y0, seed, slope = 0) { const R = R0(seed); const cols = ['#ff9ccf', '#8fd3ff', '#ffd86b', '#c9a6ff']; let fl = ''; for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * 40 + (x - x0) * slope, c = cols[i % 4], s = .7 + R() * .6; fl += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><path d="M0 0 C 2 -10 -2 -18 0 -26" stroke="#2f8f6a" stroke-width="2.4" fill="none"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-33" rx="4" ry="7" fill="${c}" transform="rotate(${a} 0 -26)"/>`).join('')}<circle cx="0" cy="-26" r="3" fill="#fff6c8"/></g>`; } return fl; }

/* ---------- academy night (title, egg) ---------- */
export function academyBg() {
  let s = night.replace('<g id="stars"></g>', `<g>${starsSVG()}</g>`).replace('<g id="flowers"></g>', `<g>${flowersSVG(26, 40, 820, 735, 11, .05)}</g>`).replace('<g id="flies"></g>', `<g>${fliesSVG(22, 480, 840, 5)}</g>`);
  return `<div class="bg" data-par>${s}</div>`;
}
/* ---------- frozen lake ---------- */
export function lakeBg() {
  return `<div class="bg" data-par>
<div class="lw" data-k="4"><svg class="layer" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="lkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071636"/><stop offset=".55" stop-color="#1d2f78"/><stop offset="1" stop-color="#5a7ac8"/></linearGradient>
<linearGradient id="lkAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5af0c8" stop-opacity="0"/><stop offset=".35" stop-color="#5af0c8" stop-opacity=".6"/><stop offset=".7" stop-color="#8fd3ff" stop-opacity=".45"/><stop offset="1" stop-color="#c9a6ff" stop-opacity="0"/></linearGradient>
<filter id="lkSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="16"/></filter></defs>
<rect width="1600" height="900" fill="url(#lkSky)"/><g>${starsSVG(160, 480, 3)}</g>
<g filter="url(#lkSoft)"><path d="M-100 200 C 200 80 520 260 820 140 S 1300 80 1700 190 L 1700 280 C 1300 170 1000 240 800 230 S 200 180 -100 300 Z" fill="url(#lkAur)"/><path d="M-100 300 C 300 200 600 330 900 250 S 1400 220 1700 300 L 1700 340 C 1300 270 1000 320 800 320 S 200 290 -100 360 Z" fill="url(#lkAur)" opacity=".6"/></g></svg></div>
<div class="lw" data-k="10"><svg class="layer" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lkM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5aa8"/><stop offset="1" stop-color="#7a92d8"/></linearGradient></defs>
<path d="M0 560 L 140 400 L 230 470 L 380 330 L 520 480 L 640 400 L 780 500 L 930 360 L 1080 480 L 1220 380 L 1380 470 L 1500 400 L 1600 450 L 1600 900 L 0 900 Z" fill="url(#lkM)"/>
<path d="M140 400 L 176 442 L 150 436 L 128 452 L 112 430 Z M 380 330 L 428 384 L 396 378 L 370 396 L 350 368 Z M 930 360 L 974 410 L 944 404 L 920 420 L 904 392 Z M 1220 380 L 1262 428 L 1232 422 L 1208 438 L 1192 410 Z" fill="#eef4ff"/></svg></div>
<div class="lw" data-k="18"><svg class="layer" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="lkSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f0ff"/><stop offset="1" stop-color="#b8c8ee"/></linearGradient><linearGradient id="lkPine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a7ab0"/><stop offset="1" stop-color="#24507e"/></linearGradient>
<g id="pine"><rect x="-6" y="-10" width="12" height="24" fill="#4a3a5a"/><path d="M0 -150 L 40 -80 L 22 -80 L 56 -30 L 30 -30 L 66 20 L -66 20 L -30 -30 L -56 -30 L -22 -80 L -40 -80 Z" fill="url(#lkPine)"/><path d="M0 -150 L 18 -118 L 6 -112 L -8 -120 L -18 -116 Z M -40 -80 L -10 -76 L -22 -66 Z M -56 -30 L -20 -26 L -34 -14 Z M 22 -80 L 34 -74 L 14 -70 Z" fill="#fff" opacity=".9"/></g></defs>
<path d="M0 640 C 300 600 600 620 800 610 C 1000 600 1300 610 1600 630 L 1600 900 L 0 900 Z" fill="url(#lkSnow)"/>
<use href="#pine" transform="translate(90 650) scale(1.1)"/><use href="#pine" transform="translate(200 640) scale(.8)"/><use href="#pine" transform="translate(1440 650) scale(1.2)"/><use href="#pine" transform="translate(1540 660) scale(.9)"/><use href="#pine" transform="translate(1330 640) scale(.7)"/><use href="#pine" transform="translate(300 645) scale(.6)"/>
<g>${fliesSVG(8, 420, 700, 9).replace(/#fff3a0/g, '#bfe8ff').replace(/#fffbe0/g, '#ffffff')}</g></svg></div>
<div class="snow"></div>
</div>`;
}
/* ---------- valley (paintable) ---------- */
export const VALLEY_REGIONS = [
  ['far', 'colinas lejanas', '#9ab8f0'], ['hills', 'colinas', '#7ccf9a'], ['meadow', 'pradera', '#9ae6a8'], ['river', 'río', '#8fd3ff'],
  ['crown', 'Árbol Cantor', '#b48cf0'], ['trunk', 'tronco', '#a0705a'], ['trees', 'arbolitos', '#5cc27a'], ['walls', 'casita', '#fff1e0'],
  ['roof', 'tejado', '#e0607e'], ['door', 'puerta', '#ffb36b'], ['mush', 'setas', '#ff7aa8'], ['flowers', 'flores', '#ff9ccf'], ['stones', 'piedras', '#c9b8f0'], ['fence', 'valla', '#ffffff']
];
const GREY = ['#cfcfd8', '#c2c2cc', '#d8d8e0', '#c8c8d2', '#bdbdc8', '#a8a8b4', '#b4b4c0', '#e2e2ea', '#b0b0bc', '#a4a4b0', '#c6c6d0', '#d0d0da', '#b8b8c4', '#e6e6ee'];
export function valleyBg() {
  const p = (id, d, extra = '') => { const i = VALLEY_REGIONS.findIndex(r => r[0] === id); return `<path data-r="${id}" d="${d}" fill="${GREY[i]}" ${extra}/>`; };
  const R = R0(21); let flw = '', mush = '', stones = '';
  for (let i = 0; i < 30; i++) { const x = 60 + R() * 1480, y = 800 + R() * 80, s = .8 + R() * .7; if (x > 980 && x < 1260) continue; flw += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><path d="M0 0 C 2 -10 -2 -18 0 -26" stroke="#5a8a6a" stroke-width="2.6" fill="none" class="stem"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-34" rx="5" ry="8" transform="rotate(${a} 0 -26)"/>`).join('')}<circle cx="0" cy="-26" r="3.6" fill="#fff6c8"/></g>`; }
  [[420, 790], [1380, 770], [300, 840]].forEach(([x, y]) => { mush += `<g transform="translate(${x} ${y})"><rect x="-7" y="-8" width="14" height="30" rx="6" fill="#f6f0e6"/><path d="M-34 -4 C -34 -42 34 -42 34 -4 Z"/><circle cx="-12" cy="-22" r="5" fill="#fff" opacity=".85"/><circle cx="10" cy="-16" r="4" fill="#fff" opacity=".85"/></g>`; });
  [[520, 820, 30], [880, 850, 22], [1500, 840, 26], [160, 860, 20]].forEach(([x, y, r]) => { stones += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .6}"/>`; });
  return `<div class="bg valley" data-par>
<div class="lw" data-k="4"><svg class="layer vsky" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4ac8"/><stop offset=".5" stop-color="#c98ae0"/><stop offset="1" stop-color="#ffd6c4"/></linearGradient><radialGradient id="vSun"><stop offset="0" stop-color="#fff6d0"/><stop offset=".3" stop-color="#ffe08a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="900" fill="url(#vSky)"/><circle cx="1240" cy="300" r="260" fill="url(#vSun)"/><circle cx="1240" cy="300" r="70" fill="#fff3c4"/><g opacity=".5">${starsSVG(40, 200, 8)}</g></svg></div>
<div class="lw" data-k="12"><svg class="layer paint" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
${p('far', 'M-1600 520 L 0 520 C 160 440 320 430 480 480 C 640 400 820 400 960 470 C 1120 410 1300 420 1600 480 L 3200 480 L 3200 2600 L -1600 2600 Z')}
${p('hills', 'M-1600 600 L 0 600 C 200 540 420 540 620 590 C 820 530 1060 520 1280 580 C 1420 560 1520 560 1600 580 L 3200 580 L 3200 2600 L -1600 2600 Z')}
${p('meadow', 'M-1600 700 L 0 700 C 300 660 600 660 900 690 C 1200 670 1400 670 1600 690 L 3200 690 L 3200 2600 L -1600 2600 Z')}
${p('river', 'M1060 560 C 1040 600 1000 630 1010 670 C 1020 720 1120 740 1140 800 C 1150 840 1130 880 1120 900 L 1280 900 C 1290 860 1290 820 1260 780 C 1220 730 1110 700 1100 660 C 1094 630 1110 600 1120 560 Z')}
${p('fence', 'M180 700 h10 v-50 h-10 z M 230 700 h10 v-50 h-10 z M 280 700 h10 v-50 h-10 z M 330 700 h10 v-50 h-10 z M 170 662 h182 v10 h-182 z')}
${p('walls', 'M1260 520 L 1460 520 L 1460 680 L 1260 680 Z')}
${p('roof', 'M1240 528 L 1360 430 L 1480 528 Z')}
${p('door', 'M1336 680 L 1336 610 C 1336 590 1384 590 1384 610 L 1384 680 Z')}
<g fill="#ffe9a8" class="wins"><rect x="1282" y="560" width="34" height="34" rx="6"/><rect x="1404" y="560" width="34" height="34" rx="6"/></g>
${p('trunk', 'M590 700 C 600 640 600 560 588 500 L 640 500 C 630 560 632 640 648 700 C 640 712 600 712 590 700 Z')}
${p('crown', 'M614 230 C 690 220 740 270 736 330 C 790 340 810 410 770 450 C 780 510 720 550 660 530 C 630 560 570 560 548 524 C 480 540 440 480 470 430 C 430 390 460 320 520 320 C 520 260 560 230 614 230 Z')}
${p('trees', 'M140 640 C 110 640 96 610 110 586 C 100 556 130 530 160 544 C 180 520 220 530 222 560 C 246 570 244 610 220 624 C 214 646 170 652 140 640 Z M 960 620 C 934 620 922 596 934 576 C 926 552 950 532 974 544 C 990 526 1022 534 1024 558 C 1044 566 1042 598 1022 608 C 1016 628 984 632 960 620 Z')}
<path d="M156 640 L 162 690 M 982 620 L 986 670" stroke="#8a7a7a" stroke-width="10" stroke-linecap="round"/>
<g data-r="mush" fill="${GREY[10]}">${mush}</g>
<g data-r="stones" fill="${GREY[12]}">${stones}</g>
<g data-r="flowers" fill="${GREY[11]}">${flw}</g>
<path d="M560 300 C 590 280 630 278 660 290" stroke="#fff" stroke-width="10" opacity=".35" fill="none" stroke-linecap="round" pointer-events="none"/>
</svg></div>
<div class="fx"></div>
</div>`;
}
/* ---------- flight sky ---------- */
export function flightBg() {
  const cl = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="60" fill="${c}"/><circle cx="70" cy="-20" r="75" fill="${c}"/><circle cx="150" cy="5" r="60" fill="${c}"/><circle cx="-60" cy="20" r="44" fill="${c}"/><rect x="-100" y="20" width="300" height="60" fill="${c}"/></g>`;
  const strip = (y, s, c, n, seed) => { const R = R0(seed); let o = ''; for (let i = 0; i < n; i++) o += cl(i * 1600 / n + R() * 80, y + R() * 40, s * (.8 + R() * .4), c); return o; };
  return `<div class="bg flight">
<svg class="fixed" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a8a"/><stop offset=".45" stop-color="#b86ad0"/><stop offset=".8" stop-color="#ffa6c8"/><stop offset="1" stop-color="#ffd6b0"/></linearGradient><radialGradient id="fSun"><stop offset="0" stop-color="#fff8d8"/><stop offset=".25" stop-color="#ffe0a0" stop-opacity=".8"/><stop offset="1" stop-color="#ff9ccf" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="900" fill="url(#fSky)"/><circle cx="1200" cy="560" r="380" fill="url(#fSun)"/><circle cx="1200" cy="560" r="110" fill="#fff4c8"/><g opacity=".6">${starsSVG(50, 260, 4)}</g></svg>
<div class="scroll s1"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet">${strip(640, 1.1, '#e6b8e8', 8, 2)}${strip(640, 1.1, '#e6b8e8', 8, 2).replace(/translate\((\d+(?:\.\d+)?)/g, (m, a) => 'translate(' + (+a + 1600))}</svg></div>
<div class="scroll s2"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet">${strip(760, 1.5, '#f6dcf2', 6, 5)}${strip(760, 1.5, '#f6dcf2', 6, 5).replace(/translate\((\d+(?:\.\d+)?)/g, (m, a) => 'translate(' + (+a + 1600))}</svg></div>
<div class="scroll s3"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet">${strip(860, 2.0, '#ffffff', 5, 9)}${strip(860, 2.0, '#ffffff', 5, 9).replace(/translate\((\d+(?:\.\d+)?)/g, (m, a) => 'translate(' + (+a + 1600))}</svg></div>
</div>`;
}

/* ---------- crystal forest (chapter 2) ---------- */
const CRY_COLS = [['#c8f0ff', '#8fd3ff', '#3a6ad0'], ['#f4dcff', '#c9a6ff', '#7a4ad8'], ['#d4fff4', '#8af0d8', '#2a9a9a'], ['#ffe0f0', '#ff9ccf', '#c04a8a'], ['#fff6d0', '#ffd86b', '#d08a2a']];
export function prism(x, y, w, h, ang, c, glow = true) {
  const [l, m, d] = c, hw = w / 2, tip = w * .7;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})">
<path d="M${-hw} 0 L ${-hw} ${-h} L 0 ${-h - tip} L 0 0 Z" fill="${m}"/><path d="M0 0 L 0 ${-h - tip} L ${hw} ${-h} L ${hw} 0 Z" fill="${d}"/>
<path d="M${-hw} ${-h} L 0 ${-h - tip} L ${-hw * .2} ${-h} Z" fill="${l}"/><path d="M${-hw * .55} ${-h * .1} L ${-hw * .55} ${-h * .85}" stroke="#fff" stroke-width="${(w * .09).toFixed(1)}" stroke-linecap="round" opacity=".55"/>
<path d="M${-hw} 0 L ${-hw} ${-h} L 0 ${-h - tip} L ${hw} ${-h} L ${hw} 0" fill="none" stroke="${d}" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/></g>`;
}
function cluster(x, y, s, ci, R, n = 5) {
  const c = CRY_COLS[ci % CRY_COLS.length]; let o = `<ellipse cx="${x}" cy="${y - 60 * s}" rx="${150 * s}" ry="${130 * s}" fill="url(#foGlow${ci % CRY_COLS.length})"/>`;
  const items = []; for (let i = 0; i < n; i++) { const a = -38 + (76 * i) / (n - 1) + (R() - .5) * 10; const mid = 1 - Math.abs(a) / 45; items.push([a, (60 + 150 * mid + R() * 40) * s, (34 + 20 * mid) * s]); }
  items.sort((p, q) => Math.abs(q[0]) - Math.abs(p[0]));
  items.forEach(([a, h, w]) => o += prism(x + a * 1.2 * s, y, w, h, a, c));
  return o + `<ellipse cx="${x}" cy="${y + 4}" rx="${90 * s}" ry="${14 * s}" fill="#0a2a3a" opacity=".35"/>`;
}
function glowDefs() { return CRY_COLS.map((c, i) => `<radialGradient id="foGlow${i}"><stop offset="0" stop-color="${c[1]}" stop-opacity=".55"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient>`).join(''); }
export function forestBg(level = 0) {
  const R = R0(31);
  let shards = ''; for (let i = 0; i < 14; i++) { const x = 60 + R() * 1480, y = 120 + R() * 360, s = .25 + R() * .3; shards += `<g class="tw" style="animation-delay:${(R() * 3).toFixed(1)}s;animation-duration:${(3 + R() * 3).toFixed(1)}s">${prism(x, y, 30 * s, 60 * s, (R() - .5) * 50, CRY_COLS[i % 5])}</g>`; }
  let far = ''; [[120, 560, .9, 1], [430, 540, 1.1, 0], [760, 560, .8, 2], [1060, 530, 1.2, 1], [1380, 556, 1, 3]].forEach(([x, y, s, c]) => far += cluster(x, y, s, c, R, 5));
  let mid = ''; [[70, 700, 1.25, 2], [330, 690, .95, 3], [1220, 700, 1.05, 0], [1520, 710, 1.35, 1]].forEach(([x, y, s, c]) => mid += cluster(x, y, s, c, R, 6));
  let mush = ''; [[520, 770, 1], [600, 790, .7], [1040, 780, .9], [1110, 800, .6], [230, 800, .8]].forEach(([x, y, s], i) => { const col = ['#8af0d8', '#ff9ccf', '#8fd3ff', '#c9a6ff', '#ffd86b'][i]; mush += `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-30" rx="60" ry="40" fill="${col}" opacity=".25"/><path d="M-8 0 C -10 -20 -6 -34 -4 -40 L 6 -40 C 8 -30 10 -16 8 0 Z" fill="#e8f4ff"/><path d="M-40 -36 C -40 -76 40 -76 40 -36 C 20 -30 -20 -30 -40 -36 Z" fill="${col}" stroke="#ffffff" stroke-opacity=".6" stroke-width="3"/><circle cx="-14" cy="-56" r="6" fill="#fff" opacity=".8"/><circle cx="12" cy="-50" r="4" fill="#fff" opacity=".7"/></g>`; });
  let fl = ''; for (let i = 0; i < 26; i++) { const x = 40 + R() * 1520, y = 800 + R() * 70, c = CRY_COLS[i % 5][1], s = .5 + R() * .5; fl += prism(x, y, 14 * s, 18 * s, (R() - .5) * 60, CRY_COLS[i % 5]); }
  return `<div class="bg forest" data-c="${level}" data-par>
<div class="lw" data-k="4"><svg class="layer fo0" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="foSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a36"/><stop offset=".45" stop-color="#173a7a"/><stop offset=".8" stop-color="#3a6ab8"/><stop offset="1" stop-color="#7ad0d8"/></linearGradient>
<radialGradient id="foMoonG"><stop offset="0" stop-color="#e6fbff" stop-opacity=".8"/><stop offset=".25" stop-color="#bfefff" stop-opacity=".3"/><stop offset="1" stop-color="#8fd3ff" stop-opacity="0"/></radialGradient>
<linearGradient id="foAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8af0d8" stop-opacity="0"/><stop offset=".35" stop-color="#8af0d8" stop-opacity=".55"/><stop offset=".7" stop-color="#c9a6ff" stop-opacity=".45"/><stop offset="1" stop-color="#ff9ccf" stop-opacity="0"/></linearGradient>
<filter id="foSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="16"/></filter></defs>
<rect width="1600" height="900" fill="url(#foSky)"/><g>${starsSVG(150, 460, 12)}</g>
<circle cx="1180" cy="170" r="240" fill="url(#foMoonG)"/><circle cx="1180" cy="170" r="62" fill="#effcff"/><ellipse cx="1180" cy="170" rx="120" ry="20" fill="none" stroke="#bfefff" stroke-width="5" opacity=".7" transform="rotate(-14 1180 170)"/><circle cx="1160" cy="156" r="10" fill="#cfeaf4" opacity=".7"/><circle cx="1198" cy="186" r="13" fill="#cfeaf4" opacity=".6"/>
<g filter="url(#foSoft)"><path d="M-100 230 C 200 110 520 280 820 160 S 1300 100 1700 210 L 1700 290 C 1300 190 1000 250 800 250 S 200 200 -100 320 Z" fill="url(#foAur)"/></g>
<path d="M0 520 L 90 430 L 180 480 L 300 360 L 420 470 L 520 410 L 640 480 L 760 380 L 880 470 L 1000 400 L 1120 480 L 1240 390 L 1360 470 L 1480 410 L 1600 460 L 1600 900 L 0 900 Z" fill="#2a4f96" opacity=".75"/>
<path d="M300 360 L 330 392 L 300 388 L 282 400 Z M 760 380 L 790 410 L 762 406 L 744 418 Z M 1240 390 L 1268 418 L 1242 414 L 1226 426 Z" fill="#d4f4ff" opacity=".8"/></svg></div>
<div class="lw" data-k="10"><svg class="layer fo1" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs>${glowDefs()}<linearGradient id="foHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5a8a"/><stop offset="1" stop-color="#123a66"/></linearGradient></defs>
<g>${shards}</g>
<path d="M-200 590 C 200 540 500 570 800 555 C 1100 540 1400 560 1800 580 L 1800 900 L -200 900 Z" fill="url(#foHill)"/>${far}</svg></div>
<div class="lw" data-k="20"><svg class="layer fo2" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs>${glowDefs().replace(/foGlow/g, 'foGlowB')}<linearGradient id="foGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8a8a"/><stop offset=".4" stop-color="#1a5a6e"/><stop offset="1" stop-color="#0e2f4a"/></linearGradient><linearGradient id="foPath" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff4ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fd3ff" stop-opacity=".9"/></linearGradient></defs>
<path d="M-200 700 C 200 660 500 690 800 675 C 1100 660 1400 680 1800 700 L 1800 1000 L -200 1000 Z" fill="url(#foGround)"/>
<path d="M740 690 C 720 740 640 800 600 900 L 1000 900 C 960 800 880 740 860 690 Z" fill="url(#foPath)" opacity=".55"/>
${mid.replace(/foGlow/g, 'foGlowB')}${mush}<g>${fl}</g>
<g>${fliesSVG(16, 450, 860, 17).replace(/#fff3a0/g, '#bff4ff').replace(/#fffbe0/g, '#ffffff')}</g></svg></div>
</div>`;
}

/* ---------- thunder mountains (chapter 3) ---------- */
function mount(x, y, w, base, l, d, cap = true) {
  const h = base - y, cw = w * Math.min(.42, 90 / h * .9);
  let o = `<path d="M${x - w} ${base} L ${x} ${y} L ${x} ${base} Z" fill="${l}"/><path d="M${x} ${y} L ${x + w} ${base} L ${x} ${base} Z" fill="${d}"/>`;
  if (cap) { const k = cw / w, cy = y + h * k; o += `<path d="M${x} ${y} L ${x - cw} ${cy} L ${x - cw * .6} ${cy - h * k * .12} L ${x - cw * .3} ${cy + h * k * .1} L ${x} ${cy - h * k * .08} Z" fill="#f4f7ff"/><path d="M${x} ${y} L ${x + cw} ${cy} L ${x + cw * .55} ${cy + h * k * .1} L ${x + cw * .2} ${cy - h * k * .1} L ${x} ${cy - h * k * .08} Z" fill="#b8c4ec"/>`; }
  return o;
}
function cloud(x, y, s, c1, c2) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 30 C -150 30 -150 -20 -110 -24 C -110 -70 -40 -86 -10 -50 C 10 -90 90 -84 96 -34 C 140 -40 150 20 110 30 Z" fill="${c1}" stroke="${c2}" stroke-width="5" stroke-linejoin="round"/><path d="M-90 -20 C -80 -44 -50 -50 -30 -40" stroke="#fff" stroke-width="7" fill="none" opacity=".25" stroke-linecap="round"/></g>`; }
export function mountainBg(storm = 1) {
  const R = R0(41);
  let pines = ''; for (let i = 0; i < 18; i++) { const x = R() * 1600, y = 700 + R() * 50, s = .5 + R() * .6; if (x > 600 && x < 1000) continue; pines += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><rect x="-6" y="-6" width="12" height="20" fill="#3a2a4a"/><path d="M0 -140 L 36 -76 L 20 -76 L 50 -30 L 28 -30 L 60 16 L -60 16 L -28 -30 L -50 -30 L -20 -76 L -36 -76 Z" fill="#1f3a5e"/><path d="M0 -140 L 36 -76 L 20 -76 L 50 -30 L 28 -30 L 60 16 L 0 16 Z" fill="#17304e"/><path d="M0 -140 L 16 -112 L 4 -106 L -8 -114 L -16 -110 Z M -36 -76 L -8 -72 L -20 -62 Z M -50 -30 L -18 -26 L -30 -14 Z M 20 -76 L 30 -70 L 12 -66 Z" fill="#eef4ff"/></g>`; }
  let flakes = ''; for (let i = 0; i < 26; i++) flakes += `<circle cx="${(R() * 1600).toFixed(0)}" cy="${(740 + R() * 140).toFixed(0)}" r="${(1.5 + R() * 2.5).toFixed(1)}" fill="#fff" opacity=".8"/>`;
  return `<div class="bg mountain${storm ? ' storm' : ''}" data-par>
<div class="lw" data-k="4"><svg class="layer mo0" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="moSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a2a"/><stop offset=".4" stop-color="#23206a"/><stop offset=".75" stop-color="#5a3f9a"/><stop offset="1" stop-color="#d88ab8"/></linearGradient>
<radialGradient id="moObs"><stop offset="0" stop-color="#fff3b0" stop-opacity=".8"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="900" fill="url(#moSky)"/><g>${starsSVG(130, 420, 23)}</g>
<g transform="translate(300 170)"><circle r="24" fill="#ff9a6a"/><circle cx="-6" cy="-6" r="7" fill="#ffc8a0" opacity=".6"/></g>
<g transform="translate(1300 130)"><ellipse rx="76" ry="15" fill="none" stroke="#ffe8b8" stroke-width="7" transform="rotate(-18)" opacity=".6"/><circle r="40" fill="#f4d9a0"/><path d="M-38 -10 C -10 -4 20 -6 39 -12 M -40 8 C -10 14 20 12 40 6" stroke="#e0b870" stroke-width="6" fill="none"/><path d="M-76 0 A 76 15 0 0 0 76 0" fill="none" stroke="#ffe8b8" stroke-width="7" transform="rotate(-18)"/></g>
${mount(150, 430, 260, 700, '#5a5aa8', '#43438c')}${mount(1450, 420, 280, 700, '#5a5aa8', '#43438c')}${mount(420, 320, 300, 700, '#6262b4', '#4a4894')}${mount(1150, 330, 300, 700, '#6262b4', '#4a4894')}
${mount(800, 170, 420, 700, '#6e68c0', '#524aa0')}
<g transform="translate(800 172)"><circle r="120" fill="url(#moObs)"/><path d="M-46 4 L -46 -24 A 46 46 0 0 1 46 -24 L 46 4 Z" fill="#e6dcff" stroke="#3a1f7a" stroke-width="4"/><path d="M-6 -68 L 6 -68 L 6 -24 L -6 -24 Z" fill="#3a1f7a" transform="rotate(30 0 -24)"/><rect x="-54" y="0" width="108" height="14" rx="4" fill="#b48cf0" stroke="#3a1f7a" stroke-width="4"/><circle cx="-18" cy="-12" r="6" fill="#ffe9a8"/><circle cx="18" cy="-12" r="6" fill="#ffe9a8"/></g>
<path class="bolt b1" d="M540 150 L 504 260 L 540 252 L 496 390 L 584 236 L 542 244 L 572 150 Z" fill="#fff6c8" stroke="#ffe27a" stroke-width="3"/>
<path class="bolt b2" d="M1060 140 L 1030 240 L 1066 234 L 1026 350 L 1100 212 L 1060 220 L 1090 140 Z" fill="#fff6c8" stroke="#ffe27a" stroke-width="3"/>
<g class="stormcl">${cloud(220, 110, 1.1, '#4a4670', '#2a2648')}${cloud(560, 90, .9, '#55507a', '#2a2648')}${cloud(1060, 96, 1.2, '#4a4670', '#2a2648')}${cloud(1460, 70, 1, '#55507a', '#2a2648')}</g></svg></div>
<div class="lw" data-k="12"><svg class="layer mo1" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
${mount(-40, 520, 260, 760, '#3a3a86', '#2a2a6a')}${mount(300, 560, 240, 760, '#34347e', '#262664')}${mount(1290, 540, 260, 760, '#3a3a86', '#2a2a6a')}${mount(1640, 520, 260, 760, '#34347e', '#262664')}
${pines}</svg></div>
<div class="lw" data-k="22"><svg class="layer mo2" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="moSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2ff"/><stop offset="1" stop-color="#a8b4e0"/></linearGradient></defs>
<path d="M-200 720 C 200 690 500 700 800 690 C 1100 680 1400 700 1800 720 L 1800 1000 L -200 1000 Z" fill="url(#moSnow)"/>
<path d="M-200 760 C 300 740 600 760 900 745 C 1200 735 1500 750 1800 770" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>
<g>${[[120, 760], [380, 790], [1220, 770], [1480, 800]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="22" fill="#8a8ab8"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="40" ry="12" fill="#fff"/>`).join('')}</g>
<g>${flakes}</g></svg></div>
<div class="flashsky"></div><div class="snow"></div>
</div>`;
}

/* ---------- aurora sea (chapter 4) ---------- */
const AUR = [['#7fe0b0', '#3ac0a0'], ['#8fd3ff', '#4a8ae0'], ['#c9a6ff', '#8a5ad8'], ['#ff9ccf', '#d0508a']];
function berg(x, y, w, h, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M${-w / 2} 0 L ${-w * .32} ${-h * .55} L ${-w * .12} ${-h * .7} L 0 ${-h} L ${w * .18} ${-h * .66} L ${w * .36} ${-h * .5} L ${w / 2} 0 Z" fill="#eaf4ff" stroke="#9ab8e8" stroke-width="3" stroke-linejoin="round"/><path d="M0 ${-h} L ${w * .18} ${-h * .66} L ${w * .36} ${-h * .5} L ${w / 2} 0 L ${w * .05} 0 Z" fill="#b8d0f4"/><path d="M${-w / 2} 0 L ${w / 2} 0 L ${w * .3} ${h * .35} L ${-w * .3} ${h * .3} Z" fill="#6aa0d8" opacity=".35"/></g>`; }
export function auroraPaths() { return AUR.map((c, i) => { const y = 120 + i * 46; return `<path class="aur a${i}" d="M-100 ${y + 60} C 200 ${y - 40} 450 ${y + 110} 800 ${y + 10} C 1100 ${y - 70} 1350 ${y + 90} 1700 ${y}" stroke="${c[0]}" stroke-width="${70 - i * 8}" fill="none" stroke-linecap="round" opacity=".55"/>`; }).join(''); }
export function seaBg(on = false) {
  const R = R0(77);
  let glints = ''; for (let i = 0; i < 40; i++) glints += `<path d="M${(R() * 1600).toFixed(0)} ${(640 + R() * 260).toFixed(0)} h ${(14 + R() * 30).toFixed(0)}" stroke="#bfe8ff" stroke-width="3" opacity="${(.2 + R() * .5).toFixed(2)}" stroke-linecap="round"/>`;
  return `<div class="bg sea${on ? ' on' : ''}">
<div class="lw" data-k="4"><svg class="layer se0" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="seSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a26"/><stop offset=".5" stop-color="#14245a"/><stop offset="1" stop-color="#3a5a9a"/></linearGradient>
<filter id="seBlur" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>
<rect width="1600" height="900" fill="url(#seSky)"/><g>${starsSVG(150, 520, 31)}</g>
<g class="auroras" filter="url(#seBlur)">${auroraPaths()}</g>
<g transform="translate(1320 150)"><circle r="46" fill="#f4f0ff"/><circle cx="14" cy="-8" r="40" fill="#14245a" opacity=".9"/></g></svg></div>
<div class="lw" data-k="10"><svg class="layer se1" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
${berg(180, 640, 300, 220)}${berg(1420, 650, 360, 260)}${berg(560, 650, 160, 110, .9)}${berg(1080, 655, 200, 130)}
<rect x="-200" y="640" width="2000" height="300" fill="#1a3a7a"/>
<path d="M-200 640 C 200 630 600 650 1000 636 C 1300 626 1600 640 1800 640 L 1800 680 L -200 680 Z" fill="#2a5aa8" opacity=".7"/><g>${glints}</g></svg></div>
<div class="lw" data-k="20"><svg class="layer se2" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="seIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4faff"/><stop offset="1" stop-color="#b4cdf0"/></linearGradient></defs>
<path d="M-200 760 C 200 735 600 745 900 740 C 1200 735 1500 748 1800 760 L 1800 1000 L -200 1000 Z" fill="url(#seIce)"/>
<path d="M-200 770 C 300 752 700 760 1000 754 C 1300 748 1600 760 1800 772" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>
<path d="M-200 900 L 1800 900" stroke="#6a90c8" stroke-width="4" opacity=".4"/></svg></div>
</div>`;
}
function weed(x, h, c, R) { let d = `M${x} 900`; for (let y = 900; y > 900 - h; y -= 40) d += ` Q ${x + (R() - .5) * 60} ${y - 20} ${x + (R() - .5) * 20} ${y - 40}`; return `<path class="kelp" d="${d}" stroke="${c}" stroke-width="${10 + R() * 8}" fill="none" stroke-linecap="round"/>`; }
export function deepBg() {
  const R = R0(91);
  const strip = (seed, y0, cols, n, hmax) => { const R2 = R0(seed); let o = ''; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const x = k * 1600 + i * 1600 / n + R2() * 60; o += weed(x, 80 + R2() * hmax, cols[i % cols.length], R2); if (R2() < .5) o += `<ellipse cx="${x + 30}" cy="${y0}" rx="${50 + R2() * 60}" ry="${20 + R2() * 20}" fill="${cols[2]}"/>`; } return o; };
  let bub = ''; for (let i = 0; i < 26; i++) bub += `<circle class="bub" cx="${(R() * 1600).toFixed(0)}" cy="${(200 + R() * 700).toFixed(0)}" r="${(3 + R() * 7).toFixed(1)}" fill="none" stroke="#cfefff" stroke-width="2" opacity=".6" style="animation-delay:${(R() * 6).toFixed(1)}s;animation-duration:${(5 + R() * 5).toFixed(1)}s"/>`;
  return `<div class="bg deep">
<svg class="fixed" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dpW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3aa0d8"/><stop offset=".45" stop-color="#1a5aa8"/><stop offset="1" stop-color="#0a2058"/></linearGradient>
<linearGradient id="dpRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f8ff" stop-opacity=".45"/><stop offset="1" stop-color="#e8f8ff" stop-opacity="0"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#dpW)"/>
<g class="rays">${[200, 520, 900, 1250].map((x, i) => `<path d="M${x} 0 L ${x + 120} 0 L ${x + 260 + i * 20} 900 L ${x + 40} 900 Z" fill="url(#dpRay)"/>`).join('')}</g>
<path d="M0 30 C 200 10 400 50 600 26 C 800 6 1000 46 1200 22 C 1400 4 1500 34 1600 24" stroke="#bfefff" stroke-width="5" fill="none" opacity=".5"/>
<g>${bub}</g></svg>
<div class="scroll s1"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet">${strip(3, 880, ['#2a6a9a', '#2a7a8a', '#1e4a7a'], 9, 220)}</svg></div>
<div class="scroll s2"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet">${strip(5, 890, ['#3a9a8a', '#5a8ad0', '#2a5a8a'], 7, 300)}</svg></div>
<div class="scroll s3"><svg viewBox="0 0 3200 900" preserveAspectRatio="xMinYMax meet"><path d="M0 860 C 400 830 800 870 1200 846 C 1600 826 2000 866 2400 846 C 2800 830 3000 860 3200 860 L 3200 900 L 0 900 Z" fill="#e8d8b0"/>${strip(9, 895, ['#ff9ccf', '#c9a6ff', '#d8b890'], 6, 160)}</svg></div>
</div>`;
}
