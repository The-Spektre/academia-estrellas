/* Chapter 4: El Mar de las Auroras — Nube evolves, rescue, underwater chase, aurora dance, giving colours back */
export function makeCh4(X) {
  const { S, save, $, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, marea, COLS, setCast, speak, DRG, LOOKC, applyLook, esc } = X;
  const scene = () => $('#scene');
  const fact = t => `<div class="fact"><b>¿Sabías que…?</b> ${t}</div>`;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rateBy = (m, a, b) => m <= a ? 3 : m <= b ? 2 : 1;
  const finish = (key, rate) => { S.best[key] = Math.max(S.best[key] || 0, rate); addStars(rate); save(); };
  const result = (pic, title, rate, line, f, next, retry) => setTimeout(() => modal(`<div class="pic">${pic}</div><h3>${title}</h3>${starsRow(rate)}<p>${line}</p>${f ? fact(f) : ''}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, retry), 900);
  const fails = m => m ? `${m} ${m === 1 ? 'fallo' : 'fallos'}` : '¡Sin fallos!';
  const playArea = cls => { const p = $('#play'); p.className = 'mg ' + cls; return p; };
  const setAur = on => { const s = scene().querySelector('.sea'); if (s) s.classList.toggle('on', on); };

  /* ---------- Bruma that can be painted ---------- */
  const PUFFS = [[150, 95, 52], [92, 120, 44], [210, 118, 46], [60, 168, 38], [250, 165, 40], [120, 175, 50], [190, 178, 50]];
  const NPOS = [[150, 78], [80, 122], [224, 120], [50, 178], [260, 176], [98, 206], [212, 210]];
  const PCOL = ['#ff9ccf', '#ffb36b', '#ffd86b', '#7fe0b0', '#8fd3ff', '#b48cf0', '#f3a6ff'];
  function brumaPaint(cols = [], mood = 0, nums = null, cls = '') {
    const mouth = mood >= 2 ? 'M128 176 C 140 194 160 194 172 176' : mood === 1 ? 'M130 182 C 142 186 158 186 170 182' : 'M130 188 C 142 176 158 176 170 188';
    return `<svg viewBox="0 0 300 240" class="bpaint ${cls}"><g class="bp-all">${PUFFS.map(([x, y, r], i) => `<g class="puff" data-i="${i}"><circle cx="${x}" cy="${y}" r="${r}" fill="${cols[i] || '#a8a8b8'}" stroke="#4a4a68" stroke-width="4"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#fff" opacity="${cols[i] ? .35 : .18}"/>${nums ? `<text x="${NPOS[i][0]}" y="${NPOS[i][1] + 10}" text-anchor="middle">${nums[i]}</text>` : ''}</g>`).join('')}
      <g class="bp-face"><ellipse cx="128" cy="150" rx="11" ry="${mood >= 2 ? 9 : 13}" fill="#2a2a48"/><ellipse cx="172" cy="150" rx="11" ry="${mood >= 2 ? 9 : 13}" fill="#2a2a48"/><circle cx="132" cy="145" r="4" fill="#fff"/><circle cx="176" cy="145" r="4" fill="#fff"/>
      ${mood >= 1 ? '<ellipse cx="110" cy="170" rx="11" ry="6" fill="#ff8fc0" opacity=".55"/><ellipse cx="190" cy="170" rx="11" ry="6" fill="#ff8fc0" opacity=".55"/>' : '<path d="M114 132 L 140 140 M 186 132 L 160 140" stroke="#2a2a48" stroke-width="5" stroke-linecap="round"/>'}
      <path d="${mouth}" stroke="#2a2a48" stroke-width="5" fill="none" stroke-linecap="round"/></g></g></svg>`;
  }
  portraits.c = brumaPaint(PCOL, 2).replace('viewBox="0 0 300 240"', 'viewBox="40 40 220 190" preserveAspectRatio="xMidYMid slice"');

  /* ---------- cast ---------- */
  function seaCast({ marea: mr = false, frozen = false, bruma: br = false, color = false, aur = false } = {}) {
    setAur(aur);
    const c = { girl: actor(girlSVG(S.av, 'girl'), 'girl'), olivia: actor(olivia('olv'), 'olv'), drg: actor(dragonSVG('drg'), 'drg' + (DRG.evo ? ' evo' : '')) };
    if (mr) c.marea = actor(marea('mar'), 'animal mar' + (frozen ? ' frozen' : ''));
    if (br) c.bruma = actor(color ? brumaPaint(PCOL, 2) : bruma('brm'), color ? 'brm bcol' : 'brm');
    setCast(c);
    const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = Math.max(150, h * .2), gh = p ? Math.min(h * .38, w * .8) : Math.min(h * .52, 560), ds = DRG.evo ? 1.3 : 1;
      place(c.girl, p ? w * .2 : w * .28, gb, gh, gh / 2); place(c.olivia, p ? w * .84 : w * .74, gb, gh * .62, gh * .46); place(c.drg, p ? w * .52 : w * .47, gb + gh * .1, gh * .36 * ds);
      if (c.marea) place(c.marea, p ? w * .62 : w * .6, gb - 10, gh * .3, gh * .41);
      if (c.bruma) place(c.bruma, p ? w * .6 : w * .6, gb + gh * (p ? .78 : .66), gh * .36, gh * .45); };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    c.girl.onclick = () => castWand(c.girl); c.drg.onclick = () => hop(c.drg);
    if (c.marea) c.marea.onclick = () => { hop(c.marea); tone(1400, .12, 'sine', .1); tone(1800, .12, 'sine', .08, .1); };
    return c;
  }
  function intro(lines, then, opts) { setScene('sea'); seaCast(opts); dialog(lines, () => transition(then)); }

  /* ---------- number pad ---------- */
  function numPad(el, onOk) {
    let v = '';
    el.innerHTML = `<div class="npv">?</div><div class="npk">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button class="nk ${k === 'OK' ? 'ok' : ''}" data-k="${k}">${k}</button>`).join('')}</div>`;
    const show = () => el.querySelector('.npv').textContent = v || '?';
    const clear = () => { v = ''; show(); };
    el.querySelectorAll('.nk').forEach(b => b.onclick = () => { audio(); const k = b.dataset.k; tone(660, .05, 'triangle', .08);
      if (k === '⌫') v = v.slice(0, -1); else if (k === 'OK') { if (v) onOk(+v, clear); return; } else if (v.length < 4) v += k; show(); });
    const key = e => { if (/^[0-9]$/.test(e.key) && v.length < 4) { v += e.key; show(); } else if (e.key === 'Backspace') { v = v.slice(0, -1); show(); } else if (e.key === 'Enter' && v) onOk(+v, clear); };
    document.addEventListener('keydown', key); onClean(() => document.removeEventListener('keydown', key));
  }

  /* =========================================================
     MATHS: the operation is shown, the player works out the result
     ========================================================= */
  const dots = (a, b) => `<div class="dgrid" style="--c:${b}">${Array.from({ length: a * b }, (_, i) => `<i class="${Math.floor(i / b) % 2 ? 'o' : ''}"></i>`).join('')}</div>`;
  function genOp(level) {
    const r = Math.random();
    if (level === 0) {
      if (r < .6) { const a = rnd(2, 5), b = rnd(3, 9); return { t: `${a} × ${b}`, v: a * b, k: 'mul', a, b }; }
      const a = rnd(12, 48), b = rnd(11, 39); return { t: `${a} + ${b}`, v: a + b, k: 'add', a, b };
    }
    if (level === 1) {
      if (r < .5) { const a = rnd(6, 9), b = rnd(3, 9); return { t: `${a} × ${b}`, v: a * b, k: 'mul', a, b }; }
      if (r < .78) { const b = rnd(3, 9), q = rnd(3, 9); return { t: `${b * q} ÷ ${b}`, v: q, k: 'div', a: b * q, b }; }
      const a = rnd(52, 96), b = rnd(13, 39); return { t: `${a} − ${b}`, v: a - b, k: 'sub', a, b };
    }
    if (r < .4) { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(2, 19); return { t: `${a} × ${b} + ${c}`, v: a * b + c, k: 'mul+', a, b, c }; }
    if (r < .75) { const a = rnd(4, 9), b = rnd(3, 9), c = rnd(2, Math.min(15, a * b - 2)); return { t: `${a} × ${b} − ${c}`, v: a * b - c, k: 'mul-', a, b, c }; }
    const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5); return { t: `(${a} + ${b}) × ${c}`, v: (a + b) * c, k: 'par', a, b, c };
  }
  function hintFor(o) {
    const { a, b, c } = o, T = Math.floor(a / 10) * 10, U = a % 10;
    switch (o.k) {
      case 'mul': return { h: `${a} × ${b} son ${a} filas de ${b}. ¡Cuéntalas de ${b} en ${b}!`, extra: dots(a, b), say: `${a} filas de ${b}. Cuenta de ${b} en ${b}.` };
      case 'add': return { h: `Primero las decenas: ${T} + ${Math.floor(b / 10) * 10} = ${T + Math.floor(b / 10) * 10}. Luego suma ${U} y ${b % 10}.`, say: 'Suma primero las decenas y luego las unidades.' };
      case 'sub': return { h: `Quita primero las decenas: ${a} − ${Math.floor(b / 10) * 10} = ${a - Math.floor(b / 10) * 10}. Luego quita ${b % 10}.`, say: 'Quita primero las decenas y luego las unidades.' };
      case 'div': return { h: `¿Qué número multiplicado por ${b} da ${a}? Prueba: ${b} × 5 = ${b * 5}.`, say: `¿Qué número por ${b} da ${a}?` };
      case 'mul+': return { h: `Primero ${a} × ${b} = ${a * b}. Después suma ${c}.`, say: `Primero ${a} por ${b}, ${a * b}. Después suma ${c}.` };
      case 'mul-': return { h: `Primero ${a} × ${b} = ${a * b}. Después quita ${c}.`, say: `Primero ${a} por ${b}, ${a * b}. Después resta ${c}.` };
      case 'par': return { h: `Primero el paréntesis: ${a} + ${b} = ${a + b}. Después × ${c}.`, say: `Primero el paréntesis, ${a + b}. Después por ${c}.` };
      case 'fix': return { h: o.h, say: o.h };
    }
  }
  function distract(o) {
    const s = new Set(); const add = n => { if (n > 0 && n !== o.v && n < 1000) s.add(n); };
    if (o.k === 'mul' || o.k === 'mul+' || o.k === 'mul-') { add(o.v + o.b); add(o.v - o.b); add(o.v + o.a); }
    if (o.k === 'div') { add(o.v + 1); add(o.v - 1); add(o.b); }
    add(o.v + 10); add(o.v - 10); add(o.v + 1); add(o.v - 1); add(o.v + 2);
    return shuffle([...s]).slice(0, 3);
  }

  /* ---------- 1. Los témpanos ---------- */
  const FLOE = n => `<svg viewBox="0 0 160 90"><ellipse cx="80" cy="70" rx="72" ry="16" fill="#1a3a7a" opacity=".45"/><path d="M14 48 C 10 30 40 18 80 18 C 124 18 152 28 148 48 C 146 62 116 70 80 70 C 40 70 16 62 14 48 Z" fill="#eaf4ff" stroke="#8ab0e0" stroke-width="4"/><path d="M14 48 C 16 62 40 70 80 70 C 116 70 146 62 148 48 C 140 56 116 62 80 62 C 44 62 22 56 14 48 Z" fill="#b8d0f4"/><path d="M40 30 C 60 24 90 24 110 28" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><text x="80" y="52" text-anchor="middle">${n}</text></svg>`;
  const TPF = ['Las focas descansan sobre el hielo, pero bajo el agua pueden aguantar sin respirar más de 20 minutos.', 'La mayor parte de un iceberg está escondida bajo el agua: ¡solo vemos más o menos una novena parte!', 'El agua del mar se congela a unos 2 grados bajo cero, más frío que el agua de un río, porque tiene sal.'];
  function floeStep(next, st) {
    const lv = st.i;
    const run = () => {
      setScene('sea'); setAur(false);
      const c = { girl: actor(girlSVG(S.av, 'girl'), 'girl'), drg: actor(dragonSVG('drg'), 'drg' + (DRG.evo ? ' evo' : '')) }; setCast(c);
      const lay = () => { const w = W(), h = H(), p = portraitMode(), gh = p ? Math.min(h * .2, w * .4) : Math.min(h * .34, 300); place(c.girl, p ? w * .14 : w * .12, Math.max(110, h * .13), gh, gh / 2); place(c.drg, p ? w * .32 : w * .22, Math.max(110, h * .13) + gh * .08, gh * .45 * (DRG.evo ? 1.25 : 1)); };
      lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
      const N = 6; let round = 0, miss = 0, wrongR = 0, busy = false, O;
      const play = playArea('floe4');
      setUI(`<div class="hud-top"><div class="chip">Témpanos ${lv + 1}/3</div><div class="chip tpath" id="tp">${Array.from({ length: N }, () => '<i></i>').join('')}</div></div>`);
      play.innerHTML = `<div class="tq glass"><small>Salta al témpano con el resultado</small><div class="tqo" id="tqo"></div></div><div class="floes" id="fl"></div><div class="thint glass" id="th" hidden></div>`;
      const ask = () => { O = genOp(lv); wrongR = 0; busy = false; $('#th').hidden = true;
        $('#tqo').innerHTML = `<b>${O.t}</b> = ?`;
        $('#fl').innerHTML = shuffle([O.v, ...distract(O)]).map((n, i) => `<button class="floe" data-v="${n}" style="animation-delay:${(i * .3).toFixed(1)}s">${FLOE(n)}</button>`).join('');
        $('#fl').querySelectorAll('.floe').forEach(b => b.onclick = () => pick(b)); };
      const pick = b => { if (busy) return; audio();
        if (+b.dataset.v === O.v) { busy = true; b.classList.add('good'); sfx.star(); hop(c.drg); castWand(c.girl); const [x, y] = center(b); sparks(x, y, 18, ['#bff4ff', '#fff', '#ffd86b'], 110);
          document.querySelectorAll('#tp i')[round].classList.add('on'); round++;
          setTimeout(() => { if (round < N) ask(); else { const rate = rateBy(miss, 1, 3); finish('tp' + lv, rate); result(portraits.d, '¡Has cruzado los témpanos!', rate, fails(miss), TPF[lv], next, () => transition(run)); } }, 900); }
        else { miss++; wrongR++; sfx.oops(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope', 'crk'); b.disabled = true;
          const H2 = hintFor(O); const th = $('#th'); th.hidden = false; th.innerHTML = `<b>Pista:</b> ${H2.h}${H2.extra || ''}`; speak(H2.say, 'o'); } };
      ask();
    };
    if (st.intro) intro(st.intro, run); else run();
  }

  /* ---------- 2. Libera a Marea (typed answers) ---------- */
  const ICEQ = [
    { t: '12 × 3', v: 36, k: 'fix', h: '12 × 3 es 10 × 3 = 30, más 2 × 3 = 6.' },
    { t: '45 + 38', v: 83, k: 'fix', h: 'Decenas: 40 + 30 = 70. Unidades: 5 + 8 = 13. Junta 70 y 13.' },
    { t: '72 ÷ 8', v: 9, k: 'fix', h: '¿Qué número por 8 da 72? Prueba con 8 × 9.' },
    { t: '100 − 36', v: 64, k: 'fix', h: '100 − 30 = 70, y luego quita 6 más.' },
    { t: '15 × 4', v: 60, k: 'fix', h: '15 × 4 es el doble del doble de 15: 30 y luego 60... ¡compruébalo!' },
    { t: '24 × 3', v: 72, k: 'fix', h: '20 × 3 = 60, más 4 × 3 = 12.' }
  ];
  const CRACKS = ['M150 30 L 140 70 L 160 96 L 146 130', 'M60 80 L 96 98 L 104 130 L 140 150', 'M250 70 L 214 104 L 220 140 L 180 160', 'M40 180 L 84 170 L 110 196', 'M262 186 L 222 176 L 196 200', 'M150 236 L 150 200 L 130 170 L 160 150'];
  function iceStep(next) {
    const run = () => {
      setScene('sea'); setAur(false); setCast({});
      let round = 0, miss = 0, missR = 0;
      const play = playArea('ice4');
      setUI(`<div class="hud-top"><div class="chip">Libera a Marea · <b id="ir">0</b>/6 grietas</div></div>`);
      play.innerHTML = `<div class="iceb" id="ib"><div class="mwrap">${marea('mar')}</div><svg viewBox="0 0 300 250" class="iceov"><rect x="8" y="8" width="284" height="234" rx="34" fill="rgba(200,236,255,.55)" stroke="#e8f8ff" stroke-width="6"/><path d="M30 40 L 90 30 M 230 220 L 270 200" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>${CRACKS.map((d, i) => `<path class="crack" id="ck${i}" d="${d}"/>`).join('')}</svg></div><div class="irow"><div class="iq glass"><div class="tqo" id="iq"></div><div class="thint" id="ih"></div></div><div class="npad glass" id="np"></div></div>`;
      const ask = () => { missR = 0; $('#iq').innerHTML = `<b>${ICEQ[round].t}</b> = ?`; $('#ih').innerHTML = ''; };
      numPad($('#np'), (v, clear) => { const Q = ICEQ[round]; clear();
        if (v === Q.v) { sfx.crack ? sfx.crack() : sfx.star(); document.getElementById('ck' + round).classList.add('on'); const ib = $('#ib'); ib.classList.remove('hit'); void ib.offsetWidth; ib.classList.add('hit'); const [x, y] = center(ib); sparks(x, y, 14, ['#ffffff', '#bfe8ff'], 120); round++; $('#ir').textContent = round;
          if (round < 6) setTimeout(ask, 500);
          else { $('#ib').classList.add('break'); sfx.win(); setTimeout(() => sparks(x, y, 50, ['#ffffff', '#bfe8ff', '#8fd3ff', '#ffd86b'], 220, 12), 300);
            const rate = rateBy(miss, 1, 3); finish('ice', rate); setTimeout(() => result(portraits.m, '¡Marea es libre!', rate, fails(miss), 'Las belugas se llaman «canarios del mar» porque cantan, silban y chasquean para hablar entre ellas.', next, () => transition(run)), 800); } }
        else { miss++; missR++; sfx.oops(); toast(`${v} no es. ¡Prueba otra vez!`, 1500); if (missR >= 1) { $('#ih').innerHTML = `<b>Pista:</b> ${Q.h}`; speak(Q.h.replace(/×/g, 'por').replace(/÷/g, 'entre').replace(/−/g, 'menos'), 'o'); } } });
      ask();
    };
    run();
  }

  /* ---------- 3. Nube evoluciona ---------- */
  function evoStep(next) {
    setScene('sea'); setAur(false); setCast({});
    const L = S.look || { evo: false, wing: 0, fin: 0 }; let wing = L.wing || 0, fin = L.fin || 0;
    const d = actor('', 'drg evohero'); const g = actor(girlSVG(S.av, 'girl'), 'girl'); const m = actor(marea('mar'), 'animal mar'); setCast({ drg: d, girl: g, marea: m });
    const render = () => { d.innerHTML = dragonSVG('drg'); };
    const lay = () => { const w = W(), h = H(), p = portraitMode(), s = p ? Math.min(w * .7, h * .36) : Math.min(h * .5, 440); const sh = h < 500; place(d, sh ? w * .26 : w / 2, p ? h * .46 : sh ? h * .16 : h * .3, sh ? h * .62 : s); place(g, p ? w * .12 : w * .2, Math.max(120, h * .14), p ? h * .26 : h * .4, p ? h * .13 : h * .2); place(m, p ? w * .88 : w * .8, Math.max(120, h * .14), p ? h * .1 : h * .16, p ? h * .14 : h * .22); };
    DRG.evo = false; render(); lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    setUI(`<div class="hint top3" id="eh">Toca a Nube para darle tu magia</div><div class="evbar"><i id="evb"></i></div>`);
    let taps = 0; const need = 6;
    d.onclick = () => { if (taps >= need) return; audio(); taps++; castWand(g); hop(d); tone(523 + taps * 90, .3, 'sine', .14); const [x, y] = center(d); sparks(x, y, 14, ['#bff4ff', '#e6d6ff', '#fff'], 120); $('#evb').style.width = (taps / need * 100) + '%'; d.classList.add('glow' + Math.min(3, Math.ceil(taps / 2)));
      if (taps === need) evolve(); };
    const evolve = () => { $('#eh').textContent = '¡Nube está cambiando!'; d.classList.add('evolving'); [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .5, 'triangle', .12, i * .15));
      setTimeout(() => { const fl = $('#flash'); fl.classList.add('on'); setTimeout(() => fl.classList.remove('on'), 160);
        DRG.evo = true; DRG.wing = wing; DRG.fin = fin; render(); d.classList.remove('evolving', 'glow1', 'glow2', 'glow3'); d.classList.add('evo', 'born'); sfx.win(); const [x, y] = center(d); sparks(x, y, 60, ['#ffd86b', '#fff', '#8fd3ff', '#c9a6ff'], 260, 12);
        speak('¡Nube ha evolucionado!', 'x'); setTimeout(choose, 1400); }, 1500); };
    const sw = (k, val) => LOOKC.map((c, i) => `<button class="lk ${val === i ? 'sel' : ''}" data-k="${k}" data-i="${i}" style="--a:${k === 'w' ? c.w[0] : c.f};--b:${k === 'w' ? c.w[1] : c.f2}"><i></i>${c.n}</button>`).join('');
    const choose = () => {
      const draw = () => { setUI(`<div class="evpick glass pop"><h2>¡Nube ha evolucionado!</h2><p>Ahora puede nadar bajo el mar. Elige sus colores:</p><div class="lkrow"><span>Alas</span>${sw('w', wing)}</div><div class="lkrow"><span>Aletas</span>${sw('f', fin)}</div><button class="btn" id="evok">¡Me encanta!</button></div>`);
        document.querySelectorAll('.lk').forEach(b => b.onclick = () => { audio(); sfx.tap(); if (b.dataset.k === 'w') wing = +b.dataset.i; else fin = +b.dataset.i; DRG.wing = wing; DRG.fin = fin; render(); d.classList.remove('pick'); void d.offsetWidth; d.classList.add('pick'); draw(); });
        $('#evok').onclick = () => { sfx.win(); S.look = { evo: true, wing, fin }; applyLook(); save(); next(); }; };
      draw(); speak('Elige los colores de sus alas y sus aletas.', 'o');
    };
  }

  /* ---------- 4. Persecución submarina ---------- */
  const PEARL = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fffaf0" stroke="#c8b8e8" stroke-width="2"/><circle cx="20" cy="20" r="15" fill="url(#none)" opacity="0"/><ellipse cx="14" cy="13" rx="5" ry="4" fill="#fff"/><path d="M8 26 C 14 32 26 32 32 24" stroke="#f0d8ff" stroke-width="3" fill="none" opacity=".8"/></svg>';
  const SHELL = '<svg viewBox="0 0 100 90"><path d="M50 84 C 20 84 4 64 6 44 C 8 24 26 8 50 8 C 74 8 92 24 94 44 C 96 64 80 84 50 84 Z" fill="#ffc0dc" stroke="#c04a8a" stroke-width="4"/><path d="M50 84 L 50 10 M 50 84 L 22 18 M 50 84 L 78 18 M 50 84 L 8 40 M 50 84 L 92 40" stroke="#e070a8" stroke-width="3"/><circle cx="50" cy="50" r="16" fill="#fffaf0" stroke="#d8c8f0" stroke-width="3"/><circle cx="44" cy="44" r="5" fill="#fff"/></svg>';
  const SWIRL = '<svg viewBox="0 0 120 120"><g class="sw"><path d="M60 60 m -6 0 a 6 6 0 1 1 12 0 a 14 14 0 1 1 -28 0 a 22 22 0 1 1 44 0 a 30 30 0 1 1 -60 0 a 38 38 0 1 1 76 0" stroke="#7a7a96" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/><path d="M60 60 m -6 0 a 6 6 0 1 1 12 0 a 14 14 0 1 1 -28 0 a 22 22 0 1 1 44 0 a 30 30 0 1 1 -60 0 a 38 38 0 1 1 76 0" stroke="#c8c8d8" stroke-width="3" fill="none" stroke-linecap="round"/></g><circle cx="48" cy="54" r="5" fill="#2a2a48"/><circle cx="72" cy="54" r="5" fill="#2a2a48"/><path d="M50 74 C 56 68 64 68 70 74" stroke="#2a2a48" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  function swimStep(next) {
    const run = () => {
      setScene('deep'); setCast({});
      const play = playArea('fly');
      const dg = document.createElement('div'); dg.className = 'actor drg flyer swimmer'; dg.innerHTML = dragonSVG('drg flying'); play.appendChild(dg);
      const mr = document.createElement('div'); mr.className = 'actor flyer mfollow'; mr.innerHTML = marea('mar'); play.appendChild(mr);
      const chaser = document.createElement('div'); chaser.className = 'actor chaser'; chaser.innerHTML = bruma('brm'); play.appendChild(chaser);
      const hearts = h => [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < h ? 'on' : ''}"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8.1 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.1 1.8-1.9 3.3-3.1 5.4-3.1 3.6 0 5.8 3.6 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>`).join('');
      setUI(`<div class="hud-top"><div class="chip hearts" id="hearts">${hearts(3)}</div><div class="chip pearlc"><i></i><b id="fs">0</b></div></div><div class="prog"><i id="bar"></i></div><div class="count" id="cd"></div>`);
      const DUR = 45; let t = 0, hp = 3, got = 0, inv = 0, spawnT = 1, shellT = 3, over = false, running = false, phase = 0, last = performance.now();
      let size, x0, y = H() / 2, ty = H() / 2, my = H() / 2; const objs = [];
      const lay = () => { size = Math.min(H() * .2, W() * .3); dg.style.width = dg.style.height = size + 'px'; mr.style.width = (size * .5) + 'px'; mr.style.height = (size * .37) + 'px'; chaser.style.width = (size * .9) + 'px'; chaser.style.height = (size * .7) + 'px'; x0 = portraitMode() ? W() * .3 : W() * .24; };
      lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
      const scr = [...scene().querySelectorAll('.scroll svg')]; const off = [0, 0, 0];
      const spawn = type => {
        const e = document.createElement('div'); e.className = 'obj ' + type; e.innerHTML = type === 'pearl' ? PEARL : type === 'shell' ? SHELL : SWIRL;
        const h = H(); const s = type === 'pearl' ? size * .3 : type === 'shell' ? size * .5 : size * .85;
        e.style.width = s + 'px'; e.style.height = (type === 'shell' ? s * .9 : s) + 'px';
        const o = { e, type, x: W() + s, y: h * (.2 + Math.random() * .62), s, ph: Math.random() * 6, sway: type === 'cur' && phase >= 1 ? 1 : 0 };
        o.y0 = o.y; play.appendChild(e); objs.push(o);
      };
      const setTarget = e => { ty = Math.max(H() * .16, Math.min(H() * .86, e.clientY)); };
      const pm = e => setTarget(e), pd = e => { audio(); setTarget(e); };
      scene().addEventListener('pointermove', pm); scene().addEventListener('pointerdown', pd);
      const keys = {}; const kd = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { keys[e.key] = 1; e.preventDefault(); } }, ku = e => keys[e.key] = 0;
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
      let raf;
      const frame = now => {
        const dt = Math.min(.05, (now - last) / 1000); last = now; const w = W(), h = H();
        if (keys.ArrowUp) ty -= h * 1.1 * dt; if (keys.ArrowDown) ty += h * 1.1 * dt; ty = Math.max(h * .16, Math.min(h * .86, ty));
        const vy = ty - y; y += vy * Math.min(1, dt * 6); my += (y - my) * Math.min(1, dt * 3);
        dg.style.transform = `translate3d(${x0 - size / 2}px,${y - size / 2}px,0) rotate(${Math.max(-16, Math.min(16, vy * .07)).toFixed(1)}deg)`;
        mr.style.transform = `translate3d(${x0 - size * .95}px,${my + size * .1 + Math.sin(now / 300) * 6}px,0)`;
        chaser.style.transform = `translate3d(${-size * .25 + Math.sin(now / 700) * 14}px,${my - size * .3 + Math.cos(now / 900) * 30}px,0)`;
        dg.style.opacity = inv > 0 && Math.floor(now / 90) % 2 ? .35 : 1; inv = Math.max(0, inv - dt);
        const speed = w * (.32 + t * .007);
        scr.forEach((s, i) => { off[i] -= speed * [.15, .35, .7][i] * dt; const half = s.getBoundingClientRect().width / 2; if (half > 0 && -off[i] > half) off[i] += half; s.style.transform = `translate3d(${off[i].toFixed(1)}px,0,0)`; });
        if (running && !over) {
          t += dt; const np = t > DUR * .66 ? 2 : t > DUR * .33 ? 1 : 0; if (np !== phase) { phase = np; toast(phase === 1 ? '¡Las corrientes se mueven!' : '¡Más rápido!'); }
          spawnT -= dt; shellT -= dt;
          if (spawnT <= 0) { spawnT = Math.max(.42, .78 - t * .008); spawn(Math.random() < .16 + t / DUR * .22 ? 'cur' : 'pearl'); }
          if (shellT <= 0) { shellT = 3.4 + Math.random() * 2; spawn('shell'); }
          $('#bar').style.width = Math.min(100, t / DUR * 100).toFixed(1) + '%';
          if (t >= DUR) { over = true; win(); }
        }
        for (let i = objs.length - 1; i >= 0; i--) {
          const o = objs[i]; o.x -= speed * dt * (o.type === 'cur' ? 1.08 : 1);
          if (o.sway) o.y = o.y0 + Math.sin(now / 600 + o.ph) * h * .12;
          o.e.style.transform = `translate3d(${(o.x - o.s / 2).toFixed(1)}px,${(o.y - parseFloat(o.e.style.height) / 2).toFixed(1)}px,0)`;
          if (!o.done && Math.abs(o.x - x0) < size * .36) {
            const d = Math.abs(o.y - y);
            if (o.type === 'pearl' && d < size * .42) { o.done = 1; got++; $('#fs').textContent = got; sfx.star(); sparks(o.x, o.y, 8, ['#fff', '#f0d8ff']); o.e.classList.add('gone'); }
            if (o.type === 'shell' && d < size * .45) { o.done = 1; got += 3; $('#fs').textContent = got; sfx.ring(); sparks(o.x, o.y, 22, ['#ffc0dc', '#fff6c8', '#fff'], 110); toast('¡Concha con perla! +3'); o.e.classList.add('gone'); }
            if (o.type === 'cur' && d < o.s * .3 && inv <= 0 && !over) { o.done = 1; hp--; inv = 2; sfx.hit(); $('#hearts').innerHTML = hearts(hp); document.body.classList.remove('hurt'); void document.body.offsetWidth; document.body.classList.add('hurt'); dg.classList.remove('hitd'); void dg.offsetWidth; dg.classList.add('hitd'); if (hp <= 0) { over = true; fail(); } }
          }
          if (o.x < -o.s * 2) { o.e.remove(); objs.splice(i, 1); }
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
      onClean(() => { cancelAnimationFrame(raf); scene().removeEventListener('pointermove', pm); scene().removeEventListener('pointerdown', pd); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); });
      const countdown = () => { let c = 3; const el = $('#cd'); const show = v => { el.textContent = v; el.className = 'count'; void el.offsetWidth; el.className = 'count show'; };
        show(c); tone(660, .15, 'triangle', .15);
        const iv = setInterval(() => { c--; if (c > 0) { show(c); tone(660, .15, 'triangle', .15); } else { clearInterval(iv); show('¡Nada!'); tone(990, .3, 'triangle', .18); sfx.whoosh(); running = true; } }, 800); onClean(() => clearInterval(iv)); };
      const fail = () => setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Uy! La corriente os ha atrapado</h3><p>Has cogido ${got} perlas. ¡Otra vez!</p>`, 'Reintentar', () => transition(run)), 600);
      const win = () => { const rate = got >= 40 ? 3 : got >= 22 ? 2 : 1; finish('sw', rate); sfx.win(); chaser.classList.add('lost');
        setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Habéis escapado de la Bruma!</h3>${starsRow(rate)}<p>${got} perlas${rate < 3 ? ' · 3 estrellas con 40' : ''}</p>${fact('Las perlas nacen dentro de algunas conchas cuando se cuela dentro algo muy pequeño: la ostra lo va cubriendo capa a capa durante años.')}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 500); };
      countdown();
    };
    run();
  }

  /* ---------- 5. El baile de las auroras ---------- */
  const AURC = [['#7fe0b0', 'Verde', 523.3], ['#8fd3ff', 'Celeste', 659.3], ['#c9a6ff', 'Lila', 784], ['#ff9ccf', 'Rosa', 1046.5]];
  function auroraStep(next, st) {
    const lv = st.i;
    const run = () => {
      setScene('sea'); const c = seaCast({ marea: true }); setAur(false);
      const LEN = lv ? [4, 5, 6, 7] : [3, 4, 5, 6], SPD = lv ? [560, 500, 440, 400] : [700, 640, 580, 520];
      let round = 0, seq = [], inp = 0, busy = true, misses = 0;
      const sea = scene().querySelector('.sea');
      setUI(`<div class="hud-top"><div class="chip"><span>Baile ${lv + 1}/2</span><div class="dots" id="dots">${LEN.map(() => '<i></i>').join('')}</div></div></div><div class="aurbtns" id="ab">${AURC.map((a, i) => `<button class="aurb" data-i="${i}" style="--c:${a[0]}"><svg viewBox="0 0 100 60"><path d="M6 40 C 26 6 46 54 62 22 C 72 4 86 14 94 22" stroke="var(--c)" stroke-width="16" fill="none" stroke-linecap="round"/></svg><span>${a[1]}</span></button>`).join('')}</div><div class="hint top3" id="mh">Mira el baile de las luces</div>`);
      const btns = [...document.querySelectorAll('.aurb')], mh = $('#mh');
      const flash = (i, d = .4) => { const b = btns[i]; b.classList.add('on'); sea.classList.add('lit' + i); tone(AURC[i][2], .7, 'triangle', .24); tone(AURC[i][2] * 1.5, .5, 'sine', .06);
        c.girl.classList.remove('dz0', 'dz1', 'dz2', 'dz3'); void c.girl.offsetWidth; c.girl.classList.add('dz' + i);
        setTimeout(() => { b.classList.remove('on'); sea.classList.remove('lit' + i); }, d * 1000); const [x, y] = center(b); sparks(x, y - 20, 6, [AURC[i][0], '#fff']); };
      const dots = () => document.querySelectorAll('#dots i').forEach((d, i) => d.classList.toggle('on', i < round));
      const show = () => { busy = true; inp = 0; mh.textContent = 'Mira el baile...'; btns.forEach(b => b.classList.add('listen')); const sp = SPD[round];
        seq.forEach((i, k) => setTimeout(() => flash(i, sp / 1000 * .65), 700 + k * sp));
        setTimeout(() => { busy = false; btns.forEach(b => b.classList.remove('listen')); mh.textContent = '¡Tu turno! Baila igual'; }, 700 + seq.length * sp); };
      const newRound = () => { seq = []; for (let k = 0; k < LEN[round]; k++) { let v; do v = Math.floor(Math.random() * 4); while (k && v === seq[k - 1]); seq.push(v); } window.__aurSeq = seq; dots(); show(); };
      const press = i => { if (busy) return; audio(); flash(i, .3);
        if (i === seq[inp]) { inp++; hop(c.drg);
          if (inp === seq.length) { busy = true; round++; dots(); sfx.star();
            if (round >= LEN.length) { const rate = misses === 0 ? 3 : misses <= 2 ? 2 : 1; finish('au' + lv, rate); document.removeEventListener('keydown', kk); setAur(true); sfx.win();
              setTimeout(() => result(portraits.m, lv ? '¡Las auroras brillan otra vez!' : '¡Qué baile tan bonito!', rate, fails(misses), lv ? 'Las auroras de verdad aparecen cuando partículas del Sol chocan con el aire, cerca de los polos. El verde es el color más frecuente.' : null, next, () => transition(run)), 400); }
            else { mh.textContent = ['¡Muy bien!', '¡Genial!', '¡Increíble!'][round % 3]; setTimeout(newRound, 1300); } } }
        else { busy = true; misses++; sfx.oops(); btns[i].classList.add('wrong'); setTimeout(() => btns[i].classList.remove('wrong'), 400); mh.textContent = '¡Casi! Mira otra vez'; setTimeout(show, 1200); } };
      btns.forEach(b => b.onclick = () => press(+b.dataset.i));
      const kk = e => { if (/^[1-4]$/.test(e.key)) press(+e.key - 1); }; document.addEventListener('keydown', kk); onClean(() => document.removeEventListener('keydown', kk));
      setTimeout(newRound, 900);
    };
    if (st.intro) intro(st.intro, run, { marea: true }); else run();
  }

  /* ---------- 6. Final: los colores de la Bruma ---------- */
  function giftStep(next) {
    const run = () => {
      setScene('sea'); setAur(true); setCast({});
      const ops = []; const used = new Set(); while (ops.length < 7) { const o = genOp(ops.length < 3 ? 0 : 1); if (!used.has(o.v)) { used.add(o.v); ops.push(o); } }
      const nums = shuffle(ops.map(o => o.v)); const cols = []; let cur = 0, miss = 0, filled = 0;
      const order = shuffle([0, 1, 2, 3, 4, 5, 6]);
      const play = playArea('gift4');
      setUI(`<div class="hud-top"><div class="chip">Colores <b id="gc">0</b>/7</div></div>`);
      const draw = () => { const mood = filled >= 6 ? 2 : filled >= 3 ? 1 : 0;
        play.innerHTML = `<div class="gq glass" id="gq"></div><div class="bwrap" id="bw">${brumaPaint(cols, mood, nums.map((n, i) => cols[i] ? '' : n))}</div><div class="jars" id="jr">${order.map((k, j) => `<i class="jar ${ops[k].done ? 'done' : ''} ${j === cur ? 'sel' : ''}" style="--c:${PCOL[k]}"></i>`).join('')}</div>`;
        const k = order[cur]; if (k != null && !ops[k].done) $('#gq').innerHTML = `Pinta la nube que vale <b style="color:${PCOL[k]}">${ops[k].t}</b>`;
        play.querySelectorAll('.puff').forEach(p => p.onclick = () => tapPuff(+p.dataset.i, p)); };
      const tapPuff = (i, p) => { audio(); if (cols[i]) return; const k = order[cur], O = ops[k];
        if (nums[i] === O.v) { cols[i] = PCOL[k]; O.done = true; filled++; $('#gc').textContent = filled; sfx.star(); [523, 659, 784].forEach((f, n) => tone(f * (1 + filled * .06), .4, 'sine', .08, n * .07)); const [x, y] = center(p); sparks(x, y, 20, [PCOL[k], '#fff'], 110);
          cur++; draw(); const bw = $('#bw'); bw.classList.remove('happy'); void bw.offsetWidth; bw.classList.add('happy');
          if (filled === 7) { $('#gq').innerHTML = '¡La Bruma tiene todos sus colores!'; sfx.win(); const [cx, cy] = center($('#bw')); sparks(cx, cy, 70, PCOL, 300, 12); const rate = rateBy(miss, 1, 3); finish('gift', rate);
            setTimeout(() => modal(`<div class="pic">${portraits.c}</div><h3>¡Le has devuelto los colores!</h3>${starsRow(rate)}<p>${fails(miss)}</p>${fact('Las nubes son blancas porque reflejan todos los colores de la luz a la vez. Al atardecer se ven rosas y naranjas porque la luz del Sol atraviesa más aire.')}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 1600); } }
        else { miss++; sfx.oops(); p.classList.remove('bad'); void p.getBoundingClientRect(); p.classList.add('bad'); const H2 = hintFor(O); toast(H2.h, 2600); speak(H2.say, 'o'); } };
      draw(); speak('Resuelve cada cuenta y pinta la nube que tenga el resultado.', 'o');
    };
    run();
  }

  /* ---------- end ---------- */
  function endStep4(next, st, restart) {
    setScene('sea'); seaCast({ marea: true, bruma: true, color: true, aur: true }); sfx.win();
    const keys = ['tp0', 'tp1', 'ice', 'sw', 'au0', 'au1', 'tp2', 'gift'], max = keys.length * 3, got = keys.reduce((a, k) => a + (S.best[k] || 0), 0);
    const iv = setInterval(() => sparks(Math.random() * W(), H() * (.12 + Math.random() * .3), 24, COLS, 140, 9), 700); onClean(() => clearInterval(iv));
    setUI(`<div class="glass panel end pop"><h2>¡Capítulo 4 completado!</h2><p>${esc(S.n)}, ${esc(S.d)} y Marea han encendido las auroras y la Bruma por fin tiene colores.</p>
    <div class="chip big"><span class="mstar">${STAR}</span>${got} de ${max} estrellas</div><p class="soon">Con tus estrellas desbloqueas accesorios para ${esc(S.d)}</p><div class="row"><button class="btn" id="wd">Vestir a ${esc(S.d)}</button><button class="btn ghost" id="again">Repetir el capítulo 4</button><button class="btn ghost" id="home">Inicio</button></div></div>`);
    $('#wd').onclick = () => { sfx.tap(); X.wardrobe(); };
    $('#again').onclick = () => { sfx.tap(); restart(); }; $('#home').onclick = () => { sfx.tap(); X.home(); };
  }

  /* ---------- story (short lines, actions show the rest) ---------- */
  const steps = [
    { t: 'dlg', sc: 'sea', l: [['x', 'El Mar de las Auroras está apagado y gris.'], ['o', 'La Bruma ha robado la luz de las auroras.'], ['p', '¡Pues vamos a devolvérsela!']] },
    { t: 'floe', i: 0 },
    { t: 'floe', i: 1, intro: [['o', 'Ahora, tablas más grandes y divisiones.']] },
    { t: 'dlg', sc: 'sea', marea: true, frozen: true, l: [['x', 'Algo llora bajo el hielo...'], ['m', '¡Pii, pii! ¡Socorro!'], ['p', '¡Una cría de beluga! ¡Aguanta!']] },
    { t: 'ice' },
    { t: 'dlg', sc: 'sea', marea: true, l: [['m', '¡Gracias! Me llamo Marea.'], ['m', 'La Bruma se esconde en el fondo del mar.'], ['p', 'Pero Nube no sabe nadar...'], ['d', '¿Grrr?']] },
    { t: 'evo' },
    { t: 'dlg', sc: 'sea', marea: true, l: [['p', '¡Nube, qué grande estás!'], ['d', '¡GRAAAR!'], ['m', '¡Seguidme! ¡Al fondo!']] },
    { t: 'swim' },
    { t: 'dlg', sc: 'sea', marea: true, l: [['m', '¡Mirad! La Puerta de las Auroras.'], ['o', 'Baila como las luces y se abrirá.']] },
    { t: 'aurora', i: 0 },
    { t: 'aurora', i: 1, intro: [['m', '¡Más rápido! ¡Tú puedes!']] },
    { t: 'floe', i: 2, intro: [['o', 'Último reto: dos cuentas seguidas.'], ['o', 'Haz primero la multiplicación.']] },
    { t: 'dlg', sc: 'sea', marea: true, bruma: true, l: [['b', '¿Por qué no me dejáis en paz?'], ['p', 'Bruma, te traemos un regalo.'], ['b', '¿A mí? ¿El qué?'], ['p', '¡Tus propios colores!']] },
    { t: 'gift' },
    { t: 'dlg', sc: 'sea', marea: true, bruma: true, color: true, aur: true, l: [['c', '¡Tengo colores! ¡De verdad!'], ['c', 'Gracias, {n}. Perdón por todo.'], ['o', 'La amistad es la magia más fuerte.'], ['x', 'Y las auroras volvieron a bailar.']] },
    { t: 'end4' }
  ];
  const titles = ['El Mar de las Auroras', 'Los témpanos', 'Los témpanos', 'Un llanto bajo el hielo', 'Libera a Marea', 'Nube evoluciona', 'Nube evoluciona', 'Persecución submarina', 'Persecución submarina', 'La Puerta de las Auroras', 'El baile de las auroras', 'El baile de las auroras', 'Los últimos témpanos', 'Los colores de la Bruma', 'Los colores de la Bruma', 'Una nueva amiga', 'Final del capítulo'];
  const handlers = { floe: floeStep, ice: iceStep, evo: evoStep, swim: swimStep, aurora: auroraStep, gift: giftStep, end4: endStep4 };
  const dlgScene = st => seaCast({ marea: st.marea, frozen: st.frozen, bruma: st.bruma, color: st.color, aur: !!st.aur });
  return { steps, titles, handlers, dlgScene, genOp, ICEQ, brumaPaint };
}
