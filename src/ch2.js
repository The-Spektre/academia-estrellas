/* Chapter 2: El Bosque de Cristal — learning minigames woven into the story */
import { obj, objIn, icon, iconIn } from './art.js';
import LAND from './continents.json';

export function makeCh2(X) {
  const { S, save, $, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, COLS, setCast, speak } = X;
  const scene = () => $('#scene');
  const fact = t => `<div class="fact"><b>¿Sabías que…?</b> ${t}</div>`;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rateBy = (m, a, b) => m <= a ? 3 : m <= b ? 2 : 1;
  function finish(key, rate) { S.best[key] = Math.max(S.best[key] || 0, rate); addStars(rate); save(); }
  function setForest(c) { const f = scene().querySelector('.forest'); if (f) f.dataset.c = c; }

  /* ---------- cast for dialogue scenes ---------- */
  function forestCast({ bruma: br = false } = {}) {
    const c = { girl: actor(girlSVG(S.av, 'girl'), 'girl'), olivia: actor(olivia('olv'), 'olv'), drg: actor(dragonSVG('drg'), 'drg') };
    if (br) c.bruma = actor(bruma('brm'), 'brm');
    setCast(c);
    const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = Math.max(150, h * .2), gh = p ? Math.min(h * .4, w * .85) : Math.min(h * .52, 560);
      place(c.girl, p ? w * .22 : w * .3, gb, gh, gh / 2); place(c.olivia, p ? w * .8 : w * .7, gb, gh * .62, gh * .46); place(c.drg, p ? w * .52 : w * .5, gb + gh * .05, gh * .36);
      if (c.bruma) place(c.bruma, p ? w * .6 : w * .58, gb + gh * (p ? .72 : .62), gh * .34, gh * .45); };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    c.girl.onclick = () => castWand(c.girl); c.drg.onclick = () => hop(c.drg); c.olivia.onclick = () => hop(c.olivia);
  }
  const FC = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4]; // forest colour level by local step
  function intro(lines, c, then) { setScene('forest'); setForest(c); forestCast(); dialog(lines, () => transition(then)); }

  /* =========================================================
     1. MATEMÁTICAS — la balanza del puente
     ========================================================= */
  const BAL = [
    { r: [{ e: '7', v: 7, st: [2, 5, 3, 6] }, { e: '10', v: 10, st: [4, 3, 6, 5] }, { e: '13', v: 13, st: [6, 4, 3, 2, 8] }],
      f: 'Las balanzas se usan desde hace más de 4.000 años. En el antiguo Egipto ya pesaban oro con ellas.' },
    { r: [{ e: '9 + 6', v: 15, st: [7, 4, 8, 5] }, { e: '20 − 4', v: 16, st: [9, 5, 7, 3] }, { e: '8 + 8 + 2', v: 18, st: [10, 6, 9, 2] }],
      f: 'Una balanza sigue equilibrada si pones o quitas lo mismo en los dos platos. ¡Esa es la idea secreta con la que se resuelven las ecuaciones!' },
    { r: [{ e: '3 × 4', v: 12, st: [5, 7, 4, 3] }, { e: '6 × 3', v: 18, st: [9, 8, 10, 6] }, { e: '7 × 4', v: 28, st: [14, 9, 6, 12, 8] }],
      f: 'Multiplicar es una suma rápida: 3 × 4 es lo mismo que 4 + 4 + 4. ¡Los babilonios ya usaban tablas de multiplicar hace 4.000 años!' }
  ];
  const GEM = (n, cls = '') => `<svg width="100" height="100" viewBox="0 0 100 100" class="${cls}">${objIn('gem')}<text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" fill="#2a1f6a">${n}</text></svg>`;
  function balanceStep(next, st) {
    const L = BAL[st.i];
    const run = () => {
      setScene('forest'); setForest(st.i); setCast({});
      let round = 0, over = 0;
      const play = $('#play'); play.className = 'mg';
      play.innerHTML = `<div class="balwrap"><svg class="bal" viewBox="0 0 800 520"><defs>
<linearGradient id="gemG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6fbff"/><stop offset=".5" stop-color="#8fd3ff"/><stop offset="1" stop-color="#b48cf0"/></linearGradient>
<linearGradient id="balP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9a6ff"/><stop offset=".5" stop-color="#f4ecff"/><stop offset="1" stop-color="#9a74e8"/></linearGradient>
<linearGradient id="balT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#ffc23a"/></linearGradient>
<radialGradient id="balGl"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="400" cy="500" rx="150" ry="20" fill="#0a2a3a" opacity=".35"/>
<path d="M330 500 L 360 470 L 440 470 L 470 500 Z" fill="url(#balP)" stroke="#3a1f7a" stroke-width="4" stroke-linejoin="round"/>
<path d="M384 470 L 386 130 L 414 130 L 416 470 Z" fill="url(#balP)" stroke="#3a1f7a" stroke-width="4" stroke-linejoin="round"/>
<g id="beam"><path d="M112 104 L 688 104 L 688 118 L 112 118 Z" fill="url(#balT)" stroke="#7a4a10" stroke-width="3.5" stroke-linejoin="round"/><circle cx="112" cy="111" r="10" fill="#ffd86b" stroke="#7a4a10" stroke-width="3"/><circle cx="688" cy="111" r="10" fill="#ffd86b" stroke="#7a4a10" stroke-width="3"/></g>
<circle id="balGlow" cx="400" cy="110" r="70" fill="url(#balGl)" opacity="0"/>
<circle cx="400" cy="110" r="22" fill="#b48cf0" stroke="#3a1f7a" stroke-width="4"/><circle cx="394" cy="104" r="7" fill="#fff" opacity=".7"/>
<g id="panL"><path d="M0 0 L -70 140 M 0 0 L 70 140 M 0 0 L 0 140" stroke="#e8d8ff" stroke-width="3"/><path d="M-110 140 C -100 186 100 186 110 140 Z" fill="url(#balP)" stroke="#3a1f7a" stroke-width="4" stroke-linejoin="round"/><g id="lgem"></g></g>
<g id="panR"><path d="M0 0 L -70 140 M 0 0 L 70 140 M 0 0 L 0 140" stroke="#e8d8ff" stroke-width="3"/><path d="M-110 140 C -100 186 100 186 110 140 Z" fill="url(#balP)" stroke="#3a1f7a" stroke-width="4" stroke-linejoin="round"/><g id="rgems"></g></g>
</svg><div class="readout" id="ro"></div></div><div class="tray" id="tray"></div>`;
      setUI(`<div class="hud-top"><div class="chip">Puente ${st.i + 1}/3 · Prueba <b id="rn">1</b>/3</div></div><div class="hint top3" id="bh">Pon piedras en el plato derecho hasta que pese igual</div>`);
      const beam = $('#beam'), pL = $('#panL'), pR = $('#panR'), glow = $('#balGlow');
      let ang = 0, tgt = 0, raf; const LEN = 288;
      const draw = () => { const a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
        beam.setAttribute('transform', `rotate(${ang.toFixed(2)} 400 111)`);
        pL.setAttribute('transform', `translate(${(400 - LEN * c).toFixed(1)} ${(111 - LEN * s).toFixed(1)})`); pR.setAttribute('transform', `translate(${(400 + LEN * c).toFixed(1)} ${(111 + LEN * s).toFixed(1)})`); };
      const loop = () => { ang += (tgt - ang) * .12; draw(); raf = requestAnimationFrame(loop); }; loop(); onClean(() => cancelAnimationFrame(raf));
      let R, inPan, done;
      const sum = () => inPan.reduce((a, i) => a + R.st[i], 0);
      const update = () => {
        const s = sum(); tgt = Math.max(-13, Math.min(13, (s - R.v) / R.v * 18)); if (!inPan.length) tgt = -13;
        $('#rgems').innerHTML = inPan.map((i, k) => `<g class="pg" data-k="${k}" transform="translate(${(k - (inPan.length - 1) / 2) * 52 - 24} 92)"><g transform="scale(.48)">${GEM(R.st[i])}</g></g>`).join('');
        $('#rgems').querySelectorAll('.pg').forEach(g => g.onclick = () => { if (done) return; sfx.tap(); inPan.splice(+g.dataset.k, 1); update(); });
        document.querySelectorAll('#tray .stone').forEach(b => b.classList.toggle('used', inPan.includes(+b.dataset.i)));
        $('#ro').innerHTML = inPan.length ? `<span>${inPan.map(i => R.st[i]).join(' + ')} = <b>${s}</b></span>` : '<span>Plato vacío</span>';
        glow.setAttribute('opacity', s === R.v ? 1 : 0);
        if (s === R.v) { done = true; sfx.win(); $('#bh').textContent = '¡Equilibrio perfecto!'; const [x, y] = center($('.bal')); sparks(x, y - 60, 30, COLS, 160); setTimeout(nextRound, 1300); }
      };
      const newRound = () => {
        R = L.r[round]; inPan = []; done = false; $('#rn').textContent = round + 1;
        $('#lgem').innerHTML = `<g transform="translate(-60 32) scale(1.2)">${objIn('gem')}</g><text x="0" y="${R.e.length > 6 ? 102 : 106}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${R.e.length > 6 ? 24 : 36}" fill="#2a1f6a">${R.e}</text>`;
        $('#tray').innerHTML = R.st.map((n, i) => `<button class="stone" data-i="${i}" aria-label="Piedra ${n}">${GEM(n)}</button>`).join('');
        $('#tray').querySelectorAll('.stone').forEach(b => b.onclick = () => { audio(); if (done || b.classList.contains('used')) return; if (inPan.length >= 4) { toast('¡Caben 4 piedras como mucho!'); return; }
          inPan.push(+b.dataset.i); sfx.paint(); const s = sum(); if (s > R.v) { over++; sfx.oops(); $('#bh').textContent = '¡Pesa demasiado! Quita alguna piedra tocándola'; } else if (s < R.v) $('#bh').textContent = 'Aún pesa poco... ¡sigue!'; update(); });
        $('#bh').textContent = st.i === 0 ? 'Pon piedras en el plato derecho hasta que pese igual' : st.i === 1 ? 'Primero calcula cuánto vale el cristal' : 'Multiplica y busca las piedras que suman eso';
        update();
      };
      const nextRound = () => { round++; if (round < 3) { toast(['¡Bien!', '¡Genial!'][round - 1]); newRound(); return; }
        const rate = rateBy(over, 1, 3); finish('b' + st.i, rate);
        $('.bal').classList.add('win'); toast('¡El puente de cristal baja!');
        setTimeout(() => modal(`<div class="pic">${portraits.o}</div><h3>¡Puente ${st.i + 1} equilibrado!</h3>${starsRow(rate)}<p>${over ? `Te pasaste de peso ${over} ${over === 1 ? 'vez' : 'veces'}` : '¡Sin pasarte ni una vez!'}</p>${fact(L.f)}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 900); };
      newRound();
    };
    if (st.intro) intro(st.intro, st.i, run); else run();
  }

  /* =========================================================
     2. FÍSICA — rayos de luz y espejos
     ========================================================= */
  const LIGHT = [
    { m: ['S../.', '.....', 'F..\\.', '..#..', '.....'], d: [1, 0], f: 'La luz viaja a unos 300.000 kilómetros por segundo. ¡En un solo segundo podría dar más de 7 vueltas a la Tierra!' },
    { m: ['......', '\\.F./.', '......', '../..#', '..F.\\.', 'S.....'], d: [0, -1], f: 'Cuando la luz rebota en un espejo, sale con el mismo ángulo con el que llegó. Los científicos lo llaman ley de la reflexión.' },
    { m: ['...../.', '.\\.F./.', '.......', 'S../.F#', '...F...', '..#/.\\.', '#......'], d: [1, 0], f: 'La luz del Sol tarda unos 8 minutos en llegar a la Tierra. ¡La luz que ves ahora salió del Sol hace 8 minutos!' }
  ];
  function trace(G, N, src, d) {
    let [x, y] = src, [dx, dy] = d; const pts = [[x, y]], lit = new Set(); let k = 0;
    while (k++ < 200) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N) { pts.push([x + dx * .5, y + dy * .5]); break; }
      x = nx; y = ny; const c = G[y][x];
      if (c === '#') { pts.push([x - dx * .5, y - dy * .5]); break; }
      if (c === 'F') lit.add(x + ',' + y);
      if (c === '/') { [dx, dy] = [-dy, -dx]; pts.push([x, y]); } else if (c === '\\') { [dx, dy] = [dy, dx]; pts.push([x, y]); } }
    return { pts, lit };
  }
  function lightOpt(L) { const G = L.m.map(r => [...r]), N = G.length; let src; const mir = [], fl = [];
    G.forEach((r, y) => r.forEach((c, x) => { if (c === 'S') src = [x, y]; if (c === '/' || c === '\\') mir.push([x, y]); if (c === 'F') fl.push(x + ',' + y); }));
    let best = 99; for (let m = 0; m < 1 << mir.length; m++) { const g = G.map(r => [...r]); let taps = 0; mir.forEach(([x, y], i) => { if (m >> i & 1) { g[y][x] = g[y][x] === '/' ? '\\' : '/'; taps++; } }); const t = trace(g, N, src, L.d); if (fl.every(f => t.lit.has(f))) best = Math.min(best, taps); }
    return best; }
  const MIRROR = obj('mirror');
  const SUN = obj('sun');
  const FLOWER = `<svg viewBox="0 0 100 100"><g class="petals">${objIn('petals')}</g>${objIn('pcent')}</svg>`;
  function lightStep(next, st) {
    const L = LIGHT[st.i], N = L.m.length, opt = lightOpt(L);
    const run = () => {
      setScene('forest'); setForest(Math.min(4, st.i + 1)); setCast({});
      const G = L.m.map(r => [...r]); let src, taps = 0, done = false; const fl = [];
      G.forEach((r, y) => r.forEach((c, x) => { if (c === 'S') src = [x, y]; if (c === 'F') fl.push([x, y]); }));
      const play = $('#play'); play.className = 'mg board-wrap';
      let tiles = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) tiles += `<rect x="${x * 100 + 5}" y="${y * 100 + 5}" width="90" height="90" rx="18" fill="${(x + y) % 2 ? '#1d4f7a' : '#225a88'}"/><path d="M${x * 100 + 20} ${y * 100 + 22} q 14 -8 30 -6" stroke="#8fd3ff" stroke-width="4" opacity=".35" fill="none" stroke-linecap="round"/>`;
      play.innerHTML = `<div class="board lboard" id="bd"><svg class="tiles" viewBox="0 0 ${N * 100} ${N * 100}"><defs><linearGradient id="flG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0f0"/><stop offset="1" stop-color="#c9a6ff"/></linearGradient><filter id="bmB"><feGaussianBlur stdDeviation="7"/></filter></defs>${tiles}</svg><svg class="beam" viewBox="0 0 ${N * 100} ${N * 100}"><polyline id="bmG" fill="none" stroke="#ffe27a" stroke-width="26" stroke-linejoin="round" stroke-linecap="round" opacity=".55" filter="url(#bmB)"/><polyline id="bmL" fill="none" stroke="#fffbe0" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`;
      const bd = $('#bd'); const add = (html, x, y, cls) => { const e = document.createElement('div'); e.className = 'spr ' + cls; e.innerHTML = html; e.style.setProperty('--x', x); e.style.setProperty('--y', y); bd.appendChild(e); return e; };
      const ROCKC = obj('rockc');
      const mirrors = []; const flowers = {};
      G.forEach((r, y) => r.forEach((c, x) => {
        if (c === '#') add(ROCKC, x, y, 'rock');
        if (c === 'S') add(SUN, x, y, 'sun');
        if (c === 'F') flowers[x + ',' + y] = add(FLOWER, x, y, 'flower');
        if (c === '/' || c === '\\') { const e = add(MIRROR, x, y, 'mirror'); e.dataset.rot = c === '/' ? -45 : 45; e.style.setProperty('--r', e.dataset.rot + 'deg'); mirrors.push({ e, x, y });
          e.onclick = () => { if (done) return; audio(); taps++; $('#tp').textContent = taps; G[y][x] = G[y][x] === '/' ? '\\' : '/'; e.dataset.rot = +e.dataset.rot + 90; e.style.setProperty('--r', e.dataset.rot + 'deg'); tone(880 + Math.random() * 200, .12, 'triangle', .1); setTimeout(update, 180); }; }
      }));
      const lay = () => { const w = W(), h = H(), p = portraitMode(); const B = Math.min(w * .92, h * (p ? .55 : .62), 600); bd.style.width = bd.style.height = B + 'px'; bd.style.setProperty('--c', (B / N) + 'px'); };
      lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
      setUI(`<div class="hud-top"><div class="chip">Flores ${st.i + 1}/3 · <span id="lc">0</span>/${fl.length} encendidas</div><div class="chip">Giros <b id="tp">0</b> · ideal ${opt}</div></div><div class="controls"><div class="row"><button class="btn ghost sm" id="rs">Reiniciar</button></div></div>`);
      const update = () => {
        const t = trace(G, N, src, L.d), pts = t.pts.map(([x, y]) => `${x * 100 + 50},${y * 100 + 50}`).join(' ');
        $('#bmG').setAttribute('points', pts); $('#bmL').setAttribute('points', pts);
        let n = 0; for (const k in flowers) { const on = t.lit.has(k); if (on && !flowers[k].classList.contains('lit')) { sfx.star(); const [cx, cy] = center(flowers[k]); sparks(cx, cy, 12, ['#ffe0f0', '#fff6c8', '#c9a6ff']); } flowers[k].classList.toggle('lit', on); n += on; }
        $('#lc').textContent = n;
        if (n === fl.length && !done) { done = true; sfx.win(); const rate = taps <= opt ? 3 : taps <= opt + 3 ? 2 : 1; finish('l' + st.i, rate); bd.classList.add('solved');
          setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Las flores de cristal brillan!</h3>${starsRow(rate)}<p>${taps} giros${rate === 3 ? ' · ¡Perfecto!' : ` · El mínimo es ${opt}`}</p>${fact(L.f)}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 1200); }
      };
      $('#rs').onclick = () => { if (done) return; sfx.tap(); transition(run); };
      update();
    };
    if (st.intro) intro(st.intro, Math.min(4, st.i + 1), run); else run();
  }

  /* =========================================================
     3. GEOGRAFÍA — el Mapa de los Mundos
     ========================================================= */
  // name lines, colours (light, base, shade), label and place for its animal; the outlines are real (art/continents.py)
  const CONT = {
    na: [['América', 'del Norte'], ['#ffd9a0', '#ffb36b', '#e8803c'], [222, 134], [226, 78]],
    sa: [['América', 'del Sur'], ['#c0ffd8', '#7fe0b0', '#3cae84'], [314, 322], [316, 266]],
    eu: [['Europa'], ['#d0f2ff', '#8fd3ff', '#4a9ee0'], [540, 126], [546, 78]],
    af: [['África'], ['#fff3b0', '#ffd86b', '#e8a838'], [512, 256], [512, 200]],
    as: [['Asia'], ['#ffd0e8', '#ff9ccf', '#dc62a0'], [742, 156], [742, 98]],
    oc: [['Oceanía'], ['#ecdcff', '#c9a6ff', '#9270dc'], [820, 372], [822, 322]],
    an: [['Antártida'], ['#ffffff', '#e6f4ff', '#a8c8ec'], [410, 496], [560, 470]]
  };
  const GEO = [
    { a: [['canguro', 'Canguro', 'oc', 'Vive en un continente-isla enorme, al sur de Asia.', 'Un canguro recién nacido es tan pequeño como una gominola.'],
      ['emperador', 'Pingüino emperador', 'an', 'Le encanta el frío más extremo del planeta.', 'Los papás pingüino emperador cuidan el huevo sobre sus patas durante dos meses.'],
      ['jirafa', 'Jirafa', 'af', 'Vive en la sabana, donde hace mucho calor.', 'La lengua de la jirafa mide unos 50 centímetros y es de color azul oscuro.'],
      ['panda', 'Panda', 'as', 'Come bambú en las montañas de China.', 'Un panda pasa unas 12 horas al día comiendo bambú.']],
      f: 'En la Tierra hay 7 continentes. La Antártida es el más frío: allí se midió la temperatura más baja del planeta, ¡casi 90 grados bajo cero!' },
    { a: [['perezoso', 'Perezoso', 'sa', 'Vive colgado de los árboles de la selva del Amazonas.', 'El perezoso es tan lento que le crecen algas en el pelo.'],
      ['bisonte', 'Bisonte', 'na', 'Corre por las grandes praderas de Estados Unidos y Canadá.', 'Un bisonte pesa tanto como un coche, ¡y aun así corre muy rápido!'],
      ['koala', 'Koala', 'oc', 'Come hojas de eucalipto en Australia.', 'El koala duerme hasta 20 horas al día.'],
      ['tigre', 'Tigre', 'as', 'Vive en las selvas de la India.', 'No hay dos tigres con las mismas rayas: son como huellas dactilares.'],
      ['cebra', 'Cebra', 'af', 'Galopa por la sabana junto a los ñus.', 'Las rayas de la cebra ayudan a espantar a las moscas.']],
      f: 'Asia es el continente más grande: ocupa casi un tercio de toda la tierra firme del planeta.' },
    { a: [['lince', 'Lince ibérico', 'eu', 'Vive en los bosques de España y Portugal.', 'El lince ibérico estuvo a punto de desaparecer, y hoy se está salvando gracias a la gente que lo protege.'],
      ['guacamayo', 'Guacamayo', 'sa', 'Vuela sobre la selva amazónica.', 'Los guacamayos comen arcilla de las orillas de los ríos para cuidar su barriga.'],
      ['mapache', 'Mapache', 'na', 'Vive en bosques y ciudades de Canadá y Estados Unidos.', 'El mapache moja su comida en el agua para sentirla mejor con sus patitas.'],
      ['orangutan', 'Orangután', 'as', 'Vive en las islas de Borneo y Sumatra.', 'Los orangutanes se hacen una cama nueva de hojas cada noche, en lo alto de los árboles.'],
      ['hipo', 'Hipopótamo', 'af', 'Pasa el día en los ríos para no quemarse con el sol.', 'La piel del hipopótamo fabrica un sudor rojizo que le protege del sol.'],
      ['foca', 'Foca leopardo', 'an', 'Nada bajo el hielo del Polo Sur.', 'La foca leopardo puede aguantar la respiración unos 15 minutos.']],
      f: 'La selva del Amazonas, en América del Sur, suelta tanta humedad que forma «ríos voladores» de nubes que viajan por el cielo.' }
  ];
  const PEAK = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-13 0 L -2 -20 Q 0 -23 2 -20 L 13 0 Z" fill="${c}"/><path d="M-6 -12.500 L -2 -20 Q 0 -23 2 -20 L 6 -12.500 L 2 -10 L 0 -13 L -3 -10 Z" fill="#fff"/></g>`;
  function mapSVG() {
    const all = Object.keys(CONT), land = all.map(k => LAND[k]).join('');
    let waves = ''; for (const [x, y] of [[60, 200], [110, 300], [70, 440], [190, 390], [400, 330], [440, 400], [330, 180], [640, 330], [690, 400], [660, 250], [900, 180], [930, 280], [940, 440], [880, 90], [380, 60]]) waves += `<path d="M${x} ${y} q 9 -7 18 0 t 18 0" stroke="#d8f6ff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
    const peaks = [[178, 96, .8], [192, 118, 1], [188, 142, .8], [272, 292, .8], [286, 330, .9], [290, 366, .8], [688, 178, .9], [706, 186, 1.1], [726, 190, .9], [566, 226, .7], [560, 292, .8], [640, 96, .7], [846, 356, .6]];
    return `<svg class="map" viewBox="0 0 1000 524"><defs><radialGradient id="seaG" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#5cc0f0"/><stop offset=".6" stop-color="#3a8cd4"/><stop offset="1" stop-color="#2458a4"/></radialGradient>
${all.map(k => `<linearGradient id="ct_${k}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="${CONT[k][1][0]}"/><stop offset=".45" stop-color="${CONT[k][1][1]}"/><stop offset="1" stop-color="${CONT[k][1][2]}"/></linearGradient>`).join('')}<clipPath id="mapR"><rect x="6" y="6" width="988" height="512" rx="38"/></clipPath></defs>
<rect x="4" y="4" width="992" height="516" rx="40" fill="url(#seaG)"/><g clip-path="url(#mapR)">
<g stroke="#d8f6ff" stroke-width="1.5" opacity=".22" fill="none"><path d="M0 142 H 1000 M0 382 H 1000 M250 0 V 524 M500 0 V 524 M750 0 V 524"/><path d="M0 262 H 1000" stroke-width="3" stroke-dasharray="10 9"/></g>${waves}
<g fill="none" stroke-linejoin="round"><path d="${land}" stroke="#bfeaff" stroke-width="22" opacity=".16"/><path d="${land}" stroke="#d8f6ff" stroke-width="11" opacity=".28"/></g>
<path d="${land}" transform="translate(0 5)" fill="#1c3a78" stroke="#1c3a78" stroke-width="3" stroke-linejoin="round" opacity=".75"/>
${all.map(k => `<path class="cont" data-c="${k}" d="${LAND[k]}" fill="url(#ct_${k})" stroke="#2a3a72" stroke-width="2.200" stroke-linejoin="round"/>`).join('')}
<g pointer-events="none" opacity=".8">${peaks.map(([x, y, k]) => PEAK(x, y, k, x < 230 ? '#c86a34' : x < 300 ? '#2f9470' : x < 600 ? '#d08c28' : x > 840 ? '#7a58c4' : '#c04c8c')).join('')}</g>
<g transform="translate(88 392)" pointer-events="none"><circle r="33" fill="#1c3a78" opacity=".45"/><circle r="33" fill="none" stroke="#ffe9a8" stroke-width="2.500"/><path d="M0 -27 L 7 0 L 0 27 L -7 0 Z M-27 0 L 0 -7 L 27 0 L 0 7 Z" fill="#ffe9a8"/><path d="M0 -27 L 7 0 H -7 Z" fill="#ff7a9a"/><circle r="4" fill="#1c3a78"/><text y="-39" text-anchor="middle" class="cmpN">N</text></g>
${all.map(k => { const [n, , [x, y]] = CONT[k]; return `<text x="${x}" y="${y}" text-anchor="middle" class="cname">${n.map((l, i) => `<tspan x="${x}" dy="${i ? '1em' : 0}">${l}</tspan>`).join('')}</text>`; }).join('')}
<g id="placed"></g></g><rect x="4" y="4" width="992" height="516" rx="40" fill="none" stroke="#e6d6ff" stroke-width="8"/></svg>`;
  }
  function geoStep(next, st) {
    const L = GEO[st.i];
    const run = () => {
      setScene('forest'); setForest(2); setCast({});
      let miss = 0, sel = null, left = L.a.length, done = false;
      const play = $('#play'); play.className = 'mg geo';
      play.innerHTML = `<div class="mapwrap">${mapSVG()}</div><div class="cards" id="cards">${shuffle(L.a).map(a => `<button class="acard" data-k="${L.a.indexOf(a)}"><span class="em">${icon(a[0])}</span><span>${a[1]}</span></button>`).join('')}</div>`;
      setUI(`<div class="hud-top"><div class="chip">Mapa ${st.i + 1}/3 · <span id="gl">${left}</span> <span id="gn">animales</span> por llevar a casa</div></div><div class="hint top3" id="gh">Arrastra cada animal a su continente</div>`);
      const map = play.querySelector('.map');
      const hit = (x, y) => { const c = document.elementsFromPoint(x, y).find(e => e.classList && e.classList.contains('cont')); return c ? c.dataset.c : null; };
      const contAt = (x, y) => { let c = hit(x, y); for (let r = 9; !c && r <= 18; r += 9) for (let a = 0; !c && a < 6; a++) c = hit(x + r * Math.cos(a * Math.PI / 3), y + r * Math.sin(a * Math.PI / 3)); return c; }; // near a coast counts too
      const pt = (cx, cy) => { const r = map.getBoundingClientRect(); return [(cx - r.left) / r.width * 1000, (cy - r.top) / r.height * 520]; };
      const drop = (k, c, card) => {
        const a = L.a[k];
        if (c !== a[2]) { miss++; sfx.oops(); card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope'); $('#gh').innerHTML = `<b>Pista:</b> ${a[3]}`; speak('Pista: ' + a[3], 'o');
          const el = map.querySelector(`[data-c="${c}"]`); if (el) { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 500); } return; }
        sfx.star(); card.remove(); left--; $('#gl').textContent = left; $('#gn').textContent = left === 1 ? 'animal' : 'animales';
        const [x, y] = CONT[c][3], z = innerWidth < 700 ? 108 : 76;
        $('#placed').insertAdjacentHTML('beforeend', `<g data-c="${c}" class="pin">${iconIn(a[0], x - z / 2, y + 36 - z, z)}</g>`);
        const pe = map.querySelector('#placed').lastElementChild, [px, py] = center(pe); sparks(px, py, 18);
        $('#gh').innerHTML = `<b>${a[1]}:</b> ${a[4]}`; speak(a[1] + '. ' + a[4], 'o');
        if (!left && !done) { done = true; sfx.win(); const rate = rateBy(miss, 0, 2); finish('g' + st.i, rate);
          setTimeout(() => modal(`<div class="pic">${portraits.o}</div><h3>¡Todos los animales en casa!</h3>${starsRow(rate)}<p>${miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Sin ningún fallo!'}</p>${fact(L.f)}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 2400); }
      };
      play.querySelectorAll('.acard').forEach(card => {
        let ghost = null, moved = false, over = null, seen = 0, p0;
        card.onpointerdown = e => { audio(); e.preventDefault(); p0 = [e.clientX, e.clientY]; moved = false; over = null; card.setPointerCapture(e.pointerId); };
        card.onpointermove = e => { if (!p0) return; if (!moved && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 8) { moved = true; ghost = document.createElement('div'); ghost.className = 'dragghost'; ghost.innerHTML = icon(L.a[+card.dataset.k][0]); document.body.appendChild(ghost); card.classList.add('drag'); }
          if (ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; if (e.timeStamp - seen < 80) return; seen = e.timeStamp; const c = contAt(e.clientX, e.clientY); if (c !== over) { over = c; map.querySelectorAll('.cont').forEach(el => el.classList.toggle('hov', el.dataset.c === c)); } } };
        card.onpointerup = e => { if (!p0) return; p0 = null; card.classList.remove('drag'); map.querySelectorAll('.cont').forEach(el => el.classList.remove('hov'));
          if (ghost) { ghost.remove(); ghost = null; const c = contAt(e.clientX, e.clientY); if (c) drop(+card.dataset.k, c, card); return; }
          sfx.tap(); sel = sel === card ? null : card; play.querySelectorAll('.acard').forEach(c => c.classList.toggle('sel', c === sel)); if (sel) $('#gh').textContent = `Ahora toca el continente del ${L.a[+card.dataset.k][1].toLowerCase()}`; };
      });
      map.onclick = e => { const c = e.target.dataset.c || contAt(e.clientX, e.clientY); if (!c) return; if (!sel) { $('#gh').textContent = 'Primero elige un animal'; return; } const s = sel; sel = null; s.classList.remove('sel'); drop(+s.dataset.k, c, s); };
    };
    if (st.intro) intro(st.intro, 2, run); else run();
  }

  /* =========================================================
     4. COLORES — pociones (pintura) y linternas (luz)
     ========================================================= */
  const ING = { R: ['Rojo', '#e8344a'], Y: ['Amarillo', '#ffd23a'], B: ['Azul', '#3a6ae0'], W: ['Blanco', '#ffffff'] };
  const MIX = { R: '#e8344a', Y: '#ffd23a', B: '#3a6ae0', W: '#f4f4ff', RY: '#ff8a2a', BY: '#3cb84a', BR: '#8a3ac8', RW: '#ff9cbc', BW: '#8fd3ff', WY: '#fff0a0', BRY: '#7a5236', BRW: '#c9a6ff', BWY: '#9ae6a8', RWY: '#ffb38a', BRWY: '#b09a8a' };
  const mixKey = arr => [...new Set(arr)].sort().join('');
  const POT = [
    { r: [['Naranja', 'RY'], ['Verde', 'BY'], ['Morado', 'BR']], f: 'El rojo, el amarillo y el azul se llaman colores primarios: mezclándolos, los pintores pueden conseguir muchísimos colores más.' },
    { r: [['Rosa', 'RW'], ['Celeste', 'BW'], ['Lila', 'BRW']], f: 'Si añades blanco, un color se vuelve más claro; si añades negro, más oscuro. ¡Así consiguen los pintores cientos de tonos distintos!' }
  ];
  const BOTTLE = c => `<svg viewBox="0 0 60 90"><path d="M22 6 H 38 V 25 C 52 31 56 44 56 58 C 56 76 44 87 30 87 C 16 87 4 76 4 58 C 4 44 8 31 22 25 Z" fill="#e6f4ff" fill-opacity=".3"/><path d="M5 52 C 14 46 22 56 32 51 C 42 46 48 50 55 52 C 58 74 46 86 30 86 C 14 86 2 74 5 52 Z" fill="${c}"/>${objIn('bottle')}</svg>`;
  const CAULDRON = `<svg viewBox="0 0 300 260" class="caul">${objIn('caul')}<ellipse id="liq" cx="150" cy="104" rx="107" ry="21" fill="#5a6a8a"/><path d="M62 98 C 90 88 130 85 170 86" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/><g id="bub"></g></svg>`;
  /* dragging a flask: a tap (or the keyboard) still works through onclick; dropping it on or near the cauldron pours it */
  function dragTo(b, target, ghostHTML, onDrop) {
    let p0 = null, ghost = null, dragged = false, box;
    const near = e => e.clientX > box.left - 36 && e.clientX < box.right + 36 && e.clientY > box.top - 60 && e.clientY < box.bottom + 24;
    const end = () => { p0 = null; if (ghost) ghost.remove(); ghost = null; b.classList.remove('drag'); target.classList.remove('over'); };
    b.onpointerdown = e => { if (e.button) return; p0 = [e.clientX, e.clientY]; dragged = false; box = target.getBoundingClientRect(); b.setPointerCapture(e.pointerId); };
    b.onpointermove = e => { if (!p0) return;
      if (!ghost) { if (Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) < 8) return; audio(); dragged = true; ghost = document.createElement('div'); ghost.className = 'dragghost flask'; ghost.innerHTML = ghostHTML; document.body.appendChild(ghost); b.classList.add('drag'); }
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; const n = near(e); ghost.classList.toggle('tip', n); target.classList.toggle('over', n); };
    b.onpointerup = e => { const hit = ghost && near(e); end(); if (hit) onDrop(); };
    b.onpointercancel = end; onClean(end);
    b.addEventListener('click', e => { if (dragged) { dragged = false; e.stopImmediatePropagation(); } }, true);
  }
  const NAME = Object.fromEntries(POT.flatMap(l => l.r).map(([n, k]) => [k, n]));
  function potionStep(next, st) {
    if (st.i === 2) return lanternStep(next, st);
    const L = POT[st.i];
    const run = () => {
      setScene('forest'); setForest(3); setCast({});
      let round = 0, miss = 0, pot = [], busy = false; // pot holds colour keys: 'R', or 'RY' for a mix made before
      const play = $('#play'); play.className = 'mg potion';
      play.innerHTML = `<div class="order" id="ord"></div><div class="cwrap">${CAULDRON}<button class="btn ghost sm" id="emp" aria-label="Vaciar el caldero">Vaciar</button></div><div class="shelf"><div class="bottles">${Object.entries(ING).map(([k, [n, c]]) => `<button class="bottle" data-k="${k}">${BOTTLE(c)}<span>${n}</span></button>`).join('')}</div><div class="gotw"><small>Tus mezclas</small><div class="bottles got" id="got"></div></div></div>`;
      setUI(`<div class="hud-top"><div class="chip">Pociones ${st.i + 1}/3 · <b id="pr">1</b>/3</div></div>`);
      const liq = $('#liq');
      const keyOf = () => mixKey([...pot.join('')]);
      const show = () => { liq.setAttribute('fill', pot.length ? MIX[keyOf()] : '#5a6a8a'); $('#ord').innerHTML = `<div class="want"><i style="background:${MIX[L.r[round][1]]}"></i><div><small>Olivia necesita</small><b>${L.r[round][0]}</b></div></div><div class="ins">${pot.length ? pot.map(k => `<i style="background:${MIX[k]}"></i>`).join('<span>+</span>') : '<em>Arrastra frascos al caldero</em>'}</div>`; };
      const bubbles = c => { const g = $('#bub'); g.innerHTML = [0, 1, 2, 3, 4].map(i => `<circle class="bb" cx="${80 + i * 35}" cy="100" r="${6 + (i % 3) * 3}" fill="${c}" stroke="#fff" stroke-opacity=".6" stroke-width="2" style="animation-delay:${i * .12}s"/>`).join(''); };
      const empty = () => { pot = []; show(); };
      const pour = b => {
        audio(); if (busy) return; const k = b.dataset.k, want = L.r[round][1];
        if (pot.length >= 3) { toast('¡El caldero está lleno! Vacíalo'); return; }
        b.classList.remove('pour'); void b.offsetWidth; b.classList.add('pour'); tone(520 + pot.length * 140, .25, 'sine', .12);
        pot.push(k); const key = keyOf(); show(); bubbles(MIX[key]); const [x, y] = center($('.caul')); sparks(x, y - 40, 10, [MIX[k], '#fff']);
        if (key === want) { busy = true; sfx.win(); setTimeout(() => { toast(`¡${L.r[round][0]}! ¡Lo has conseguido!`); keep(want, true); round++; if (round < 3) { $('#pr').textContent = round + 1; empty(); busy = false; } else win(); }, 700); }
        else if (pot.length >= want.length && ![...key].every(c => want.includes(c)) || pot.length >= 3) { busy = true; miss++; sfx.oops(); setTimeout(() => { toast('Mmm... ese no es el color. ¡Prueba otra mezcla!'); empty(); busy = false; }, 800); }
      };
      const bind = (b, c) => { b.onclick = () => pour(b); dragTo(b, play.querySelector('.cwrap'), BOTTLE(c), () => pour(b)); };
      /* every colour you make stays on the shelf in its own flask and can go back into the cauldron */
      const keep = (k, fresh) => { $('#got').insertAdjacentHTML('beforeend', `<button class="bottle${fresh ? ' fresh' : ''}" data-k="${k}">${BOTTLE(MIX[k])}<span>${NAME[k]}</span></button>`); const b = $('#got').lastElementChild; bind(b, MIX[k]); if (fresh) { const [x, y] = center(b); sparks(x, y, 14, [MIX[k], '#fff']); } };
      play.querySelectorAll('.bottle').forEach(b => bind(b, ING[b.dataset.k][1]));
      if (st.i) POT[0].r.forEach(([, k]) => keep(k)); // the paints of the first level are still here: purple + white makes lilac
      $('#emp').onclick = () => { if (busy) return; sfx.tap(); empty(); };
      const win = () => { const rate = rateBy(miss, 1, 3); finish('p' + st.i, rate);
        setTimeout(() => modal(`<div class="pic">${portraits.o}</div><h3>¡Pinturas mágicas listas!</h3>${starsRow(rate)}<p>${miss ? `${miss} ${miss === 1 ? 'mezcla fallida' : 'mezclas fallidas'}` : '¡Todas a la primera!'}</p>${fact(L.f)}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 900); };
      show();
    };
    if (st.intro) intro(st.intro, 3, run); else run();
  }
  const LAMP = [['R', 'Roja', '#ff2a3a'], ['G', 'Verde', '#2aff5a'], ['B', 'Azul', '#2a6aff']];
  const LTGT = [['Amarillo', 'GR', '#ffff40'], ['Cian', 'BG', '#40ffff'], ['Magenta', 'BR', '#ff40ff'], ['Blanco', 'BGR', '#ffffff']];
  function lanternStep(next, st) {
    const run = () => {
      setScene('forest'); setForest(3); setCast({});
      let round = 0, on = new Set(), tries = 0, busy = false;
      const play = $('#play'); play.className = 'mg potion';
      play.innerHTML = `<div class="order" id="ord"></div><div class="stage"><div class="lspot sR"></div><div class="lspot sG"></div><div class="lspot sB"></div></div><div class="lamps">${LAMP.map(([k, n, c]) => `<button class="lamp" data-k="${k}" style="--c:${c}"><svg viewBox="0 0 60 80"><path d="M13 20 H 47 L 51 62 H 9 Z" fill="var(--c)" fill-opacity=".9"/>${objIn('lamp')}</svg><span>${n}</span></button>`).join('')}</div>`;
      setUI(`<div class="hud-top"><div class="chip">Pociones 3/3 · Luces <b id="pr">1</b>/4</div></div>`);
      const show = () => { const T = LTGT[round]; $('#ord').innerHTML = `<div class="want"><i style="background:${T[2]};box-shadow:0 0 18px ${T[2]}"></i><div><small>Haz una luz</small><b>${T[0]}</b></div></div><div class="ins"><em>Enciende y apaga linternas</em></div>`;
        play.querySelectorAll('.lamp').forEach(b => b.classList.toggle('on', on.has(b.dataset.k))); ['R', 'G', 'B'].forEach(k => play.querySelector('.s' + k).classList.toggle('on', on.has(k))); };
      play.querySelectorAll('.lamp').forEach(b => b.onclick = () => {
        audio(); if (busy) return; const k = b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); tries++; tone(on.has(k) ? 700 : 400, .15, 'triangle', .1); show();
        if ([...on].sort().join('') === LTGT[round][1]) { busy = true; sfx.win(); const [x, y] = center(play.querySelector('.stage')); sparks(x, y, 24, [LTGT[round][2], '#fff']);
          setTimeout(() => { toast(`¡Luz ${LTGT[round][0].toLowerCase()}!`); round++; if (round < 4) { on.clear(); $('#pr').textContent = round + 1; show(); busy = false; } else win(); }, 1100); }
      });
      const win = () => { const rate = tries <= 14 ? 3 : tries <= 24 ? 2 : 1; finish('p2', rate);
        setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Dominas la magia de la luz!</h3>${starsRow(rate)}<p>Rojo + verde = ¡amarillo! La luz se mezcla al revés que la pintura.</p>${fact('Las pantallas de los móviles solo tienen lucecitas rojas, verdes y azules, diminutas. ¡Mezclándolas forman todos los colores que ves!')}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 800); };
      show();
    };
    if (st.intro) intro(st.intro, 3, run); else run();
  }

  /* =========================================================
     5. DUELO FINAL contra la Bruma
     ========================================================= */
  const QS = [['7 + 8 = ?', '15', '14', '16'], ['4 × 5 = ?', '20', '9', '25'], ['30 − 12 = ?', '18', '22', '16'], ['6 × 3 = ?', '18', '9', '16'], ['9 + 9 + 2 = ?', '20', '18', '19'],
    ['¿Dónde vive el canguro?', 'Oceanía', 'África', 'Europa'], ['¿En qué continente está el Polo Sur?', 'Antártida', 'Asia', 'América del Sur'], ['¿Cuál es el continente más grande?', 'Asia', 'África', 'Europa'], ['¿Dónde vive el perezoso?', 'América del Sur', 'Asia', 'Oceanía'],
    ['Azul + amarillo = ?', 'Verde', 'Morado', 'Naranja'], ['Rojo + blanco = ?', 'Rosa', 'Naranja', 'Lila'], ['Luz roja + luz verde = ?', 'Amarillo', 'Marrón', 'Azul'], ['Rojo + azul = ?', 'Morado', 'Verde', 'Rosa'],
    ['¿Qué hace la luz al llegar a un espejo?', 'Rebota', 'Desaparece', 'Se para'], ['¿Cuánto tarda la luz del Sol en llegar a la Tierra?', 'Unos 8 minutos', 'Un día entero', 'Un año']];
  function duelStep(next) {
    const run = () => {
      setScene('forest'); setForest(4);
      const g = actor(girlSVG(S.av, 'girl'), 'girl'), d = actor(dragonSVG('drg'), 'drg'), b = actor(bruma('brm'), 'brm big'); setCast({ girl: g, drg: d, bruma: b });
      const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = p ? h * .36 : h * .3, gh = p ? Math.min(h * .3, w * .7) : Math.min(h * .5, 460);
        place(g, p ? w * .2 : w * .18, gb, gh, gh / 2); place(d, p ? w * .45 : w * .32, gb + gh * .05, gh * .34);
        const bh = p ? Math.min(h * .2, w * .5) : Math.min(h * .36, 360); place(b, p ? w * .72 : w * .74, p ? gb + gh * .55 : h * .5, bh * .75, bh); };
      lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
      const HP = 8; let hp = HP, miss = 0, busy = false;
      const order = shuffle(QS); let qi = 0;
      setUI(`<div class="hud-top"><div class="chip">Bruma Gris <div class="hp"><i id="hpb"></i></div></div></div><div class="quiz glass pop" id="qz"></div>`);
      const ask = () => { const q = order[qi++ % order.length]; const opts = shuffle(q.slice(1));
        $('#qz').innerHTML = `<div class="q">${q[0]}</div><div class="opts">${opts.map(o => `<button class="btn ghost qopt" data-ok="${o === q[1] ? 1 : 0}">${o}</button>`).join('')}</div>`;
        $('#qz').querySelectorAll('.qopt').forEach(btn => btn.onclick = () => { if (busy) return; audio(); busy = true;
          if (btn.dataset.ok === '1') { btn.classList.add('good'); castWand(g); hop(d); hp--; sfx.star(); $('#hpb').style.width = (hp / HP * 100) + '%';
            setTimeout(() => { const [x1, y1] = center(g), [x2, y2] = center(b); beam(x1 + 40, y1 - 40, x2, y2); sfx.hit(); b.classList.remove('hurt'); void b.offsetWidth; b.classList.add('hurt'); b.style.setProperty('--s', .55 + .45 * hp / HP); }, 300);
            setTimeout(() => { if (hp <= 0) return win(); busy = false; ask(); }, 1200); }
          else { btn.classList.add('bad'); miss++; sfx.oops(); document.body.classList.remove('fog'); void document.body.offsetWidth; document.body.classList.add('fog'); hop(b); toast('¡La Bruma sopla niebla! Prueba otra'); setTimeout(() => { btn.disabled = true; busy = false; }, 900); } }); };
      const beam = (x1, y1, x2, y2) => { const e = document.createElement('i'); e.className = 'zap'; const len = Math.hypot(x2 - x1, y2 - y1); e.style.cssText = `left:${x1}px;top:${y1}px;width:${len}px;transform:rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`; document.body.appendChild(e); setTimeout(() => e.remove(), 600); sparks(x2, y2, 30, COLS, 120); };
      const win = () => { const rate = rateBy(miss, 1, 3); finish('duel', rate); b.classList.add('flee'); sfx.win();
        setTimeout(() => modal(`<div class="pic">${portraits.p}</div><h3>¡La Bruma Gris huye!</h3>${starsRow(rate)}<p>${miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Ni un solo fallo!'}</p>`, 'Continuar', next), 1300); };
      ask();
    };
    run();
  }

  function endStep2(next, st, restart) {
    setScene('forest'); setForest(4); forestCast(); sfx.win();
    const keys = ['b0', 'b1', 'b2', 'l0', 'l1', 'l2', 'g0', 'g1', 'g2', 'p0', 'p1', 'p2', 'duel'], max = keys.length * 3, got = keys.reduce((a, k) => a + (S.best[k] || 0), 0);
    const iv = setInterval(() => sparks(Math.random() * W(), H() * (.15 + Math.random() * .3), 24, COLS, 140, 9), 700); onClean(() => clearInterval(iv));
    setUI(`<div class="glass panel end pop"><h2>¡Capítulo 2 completado!</h2><p>${X.esc(S.n)} y ${X.esc(S.d)} han equilibrado puentes, guiado la luz, devuelto los animales a sus continentes y descubierto los secretos del color.</p>
    <div class="chip big"><span class="mstar">${STAR}</span>${got} de ${max} estrellas</div><p class="soon">Te esperan las Montañas del Trueno</p><div class="row"><button class="btn" id="ch3">¡Al Capítulo 3!</button><button class="btn ghost" id="again">Repetir el capítulo 2</button><button class="btn ghost" id="home">Inicio</button></div></div>`);
    $('#ch3').onclick = () => { sfx.win(); X.toCh3(); };
    $('#again').onclick = () => { sfx.tap(); restart(); };
    $('#home').onclick = () => { sfx.tap(); X.home(); };
  }

  /* ---------- story ---------- */
  const steps = [
    { t: 'dlg', sc: 'forest', c: 0, l: [
      ['x', 'A la mañana siguiente, {n}, {d} y la profesora Olivia viajan al Bosque de Cristal, donde los árboles son cristales gigantes que cantan con la luz.'],
      ['p', 'Pero... están todos apagados. Y sin color.'],
      ['o', 'La Bruma ha pasado por aquí. Para despertar el bosque necesitaremos números, luz y colores. ¿Sabes una cosa? La magia de verdad se parece muchísimo a la ciencia.'],
      ['o', 'Primero hay que cruzar el Río de Niebla. Cada puente de cristal solo baja si su balanza mágica está en equilibrio.'],
      ['o', 'En el plato de la izquierda hay un cristal con un número. Pon piedras en el de la derecha hasta que pesen exactamente lo mismo.']] },
    { t: 'bal', i: 0 },
    { t: 'bal', i: 1, intro: [['o', '¡Muy bien! Este puente es más listo: el cristal no dice el número, dice una cuenta.'], ['p', 'Entonces primero la resuelvo y luego busco las piedras.']] },
    { t: 'bal', i: 2, intro: [['o', 'El último puente usa multiplicaciones. Recuerda: 3 × 4 es lo mismo que 4 + 4 + 4.']] },
    { t: 'dlg', sc: 'forest', c: 1, l: [
      ['d', '¡Pii! ¡Pii!'],
      ['o', '¡Los puentes han bajado y el cielo ha recuperado su color! ¿Ves? Las matemáticas son un hechizo de equilibrio.'],
      ['o', 'Mira esas flores de cristal dormidas. Necesitan un rayo de sol, y los espejos mágicos hacen rebotar la luz... igual que un espejo de verdad.'],
      ['o', 'Toca los espejos para girarlos y guía el rayo hasta todas las flores.']] },
    { t: 'light', i: 0 },
    { t: 'light', i: 1, intro: [['o', 'Ahora el sol está abajo y hay dos flores. El rayo puede pasar por una flor y seguir hasta la siguiente.']] },
    { t: 'light', i: 2, intro: [['o', 'El último jardín tiene tres flores y espejos que no hacen falta. ¡Piensa el camino de la luz antes de girar!']] },
    { t: 'dlg', sc: 'forest', c: 2, bruma: true, l: [
      ['b', '¡Grrr! ¿Os creéis muy listos? ¡Pues he soplado a los animales del Mapa de los Mundos y ahora están todos perdidos!'],
      ['o', 'El Mapa de los Mundos guarda un pedacito de cada lugar de la Tierra. Cada animal tiene que volver a su continente.'],
      ['o', 'Arrastra cada animal hasta su continente. También puedes tocar el animal y después tocar el continente.'],
      ['p', '¡Vamos a llevaros a casa!']] },
    { t: 'geo', i: 0 },
    { t: 'geo', i: 1, intro: [['o', '¡Más animales perdidos! Si dudas, piensa en si allí hace frío o calor, y si hay selva, sabana o hielo.']] },
    { t: 'geo', i: 2, intro: [['o', 'Estos son más difíciles. Uno de ellos vive muy cerca de aquí, en Europa...']] },
    { t: 'dlg', sc: 'forest', c: 3, l: [
      ['o', '¡Todos en casa! Ya solo falta devolver el color a los cristales. Vamos a preparar pinturas mágicas en mi caldero.'],
      ['p', '¿Como en una clase de pociones?'],
      ['o', 'Casi. Tienes rojo, amarillo, azul y blanco. Arrastra los frascos al caldero y descubre qué color sale.']] },
    { t: 'pot', i: 0 },
    { t: 'pot', i: 1, intro: [['o', 'Ahora colores más suaves. Un truco: el blanco hace que cualquier color sea más claro.']] },
    { t: 'pot', i: 2, intro: [['o', 'Y ahora, un secreto de la física: la luz NO se mezcla como la pintura.'], ['o', 'Enciende las linternas mágicas de colores y descubre qué pasa cuando sus luces se juntan.']] },
    { t: 'dlg', sc: 'forest', c: 4, bruma: true, l: [
      ['b', '¡No puede ser! ¡Mi niebla no aguanta tanto color!'],
      ['o', '¡Ahora, {n}! La Bruma te lanzará acertijos. Responde con todo lo que has aprendido y tu varita la hará retroceder.'],
      ['p', '{d}, ¡prepárate!'],
      ['d', '¡Grrr... PII!']] },
    { t: 'duel' },
    { t: 'dlg', sc: 'forest', c: 4, bruma: true, l: [
      ['b', '¡Esto no ha terminado! Me esconderé en las Montañas del Trueno, donde nadie podrá encontrarme...'],
      ['o', 'El Corazón de Cristal vuelve a cantar. Hoy has aprendido mucho, {n}.'],
      ['p', '¡La ciencia es magia de verdad!'],
      ['d', '¡Pii pii!']] },
    { t: 'end2' }
  ];
  const titles = ['El Bosque de Cristal', 'La balanza del puente', 'La balanza del puente', 'La balanza del puente', 'Las flores de luz', 'Las flores de luz', 'Las flores de luz', 'Las flores de luz', 'El Mapa de los Mundos', 'El Mapa de los Mundos', 'El Mapa de los Mundos', 'El Mapa de los Mundos', 'Pinturas mágicas', 'Pinturas mágicas', 'Pinturas mágicas', 'Pinturas mágicas', 'Duelo con la Bruma', 'Duelo con la Bruma', 'Final del capítulo', 'Final del capítulo'];
  const handlers = { bal: balanceStep, light: lightStep, geo: geoStep, pot: potionStep, duel: duelStep, end2: endStep2 };
  const dlgScene = st => { setForest(st.c); forestCast({ bruma: st.bruma }); };
  return { steps, titles, handlers, dlgScene, lightOpt, LIGHT, trace };
}
