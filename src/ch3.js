/* Chapter 3: Las Montañas del Trueno — harder maths, sound & light, animals, planets */
export function makeCh3(X) {
  const { S, save, $, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, brisa, COLS, setCast, speak } = X;
  const scene = () => $('#scene');
  const fact = t => `<div class="fact"><b>¿Sabías que…?</b> ${t}</div>`;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rateBy = (m, a, b) => m <= a ? 3 : m <= b ? 2 : 1;
  const finish = (key, rate) => { S.best[key] = Math.max(S.best[key] || 0, rate); addStars(rate); save(); };
  const result = (pic, title, rate, line, f, next, retry) => setTimeout(() => modal(`<div class="pic">${pic}</div><h3>${title}</h3>${starsRow(rate)}<p>${line}</p>${f ? fact(f) : ''}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, retry), 900);
  const setStorm = on => { const m = scene().querySelector('.mountain'); if (m) m.classList.toggle('storm', on); };

  function mountCast({ bruma: br = false, storm = true } = {}) {
    setStorm(storm);
    const c = { girl: actor(girlSVG(S.av, 'girl'), 'girl'), olivia: actor(olivia('olv'), 'olv'), drg: actor(dragonSVG('drg'), 'drg'), brisa: actor(brisa('brs'), 'animal brs') };
    if (br) c.bruma = actor(bruma('brm'), 'brm');
    setCast(c);
    const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = Math.max(150, h * .2), gh = p ? Math.min(h * .38, w * .8) : Math.min(h * .52, 560);
      place(c.girl, p ? w * .2 : w * .28, gb, gh, gh / 2); place(c.olivia, p ? w * .82 : w * .72, gb, gh * .62, gh * .46); place(c.drg, p ? w * .6 : w * .45, gb + gh * .2, gh * .34); place(c.brisa, p ? w * .42 : w * .55, gb - 4, gh * .3);
      if (c.bruma) place(c.bruma, p ? w * .62 : w * .6, gb + gh * (p ? .78 : .66), gh * .34, gh * .45); };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    c.girl.onclick = () => castWand(c.girl); c.drg.onclick = () => hop(c.drg); c.brisa.onclick = () => { hop(c.brisa); tone(900, .1, 'triangle', .1); tone(1200, .15, 'triangle', .08, .08); };
  }
  function intro(lines, then, opts) { setScene('mountain'); mountCast(opts); dialog(lines, () => transition(then)); }
  const playArea = cls => { const p = $('#play'); p.className = 'mg ' + cls; return p; };

  /* ---------- number pad (typed answers: real effort, no guessing) ---------- */
  function numPad(el, onOk) {
    let v = '';
    el.innerHTML = `<div class="npv" id="npv">?</div><div class="npk">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button class="nk ${k === 'OK' ? 'ok' : ''}" data-k="${k}">${k}</button>`).join('')}</div>`;
    const show = () => el.querySelector('#npv').textContent = v || '?';
    el.querySelectorAll('.nk').forEach(b => b.onclick = () => { audio(); const k = b.dataset.k; tone(660, .05, 'triangle', .08);
      if (k === '⌫') v = v.slice(0, -1); else if (k === 'OK') { if (v) onOk(+v, () => { v = ''; show(); }); return; } else if (v.length < 4) v += k; show(); });
    const key = e => { if (/^[0-9]$/.test(e.key) && v.length < 4) { v += e.key; show(); } else if (e.key === 'Backspace') { v = v.slice(0, -1); show(); } else if (e.key === 'Enter' && v) onOk(+v, () => { v = ''; show(); }); };
    document.addEventListener('keydown', key); onClean(() => document.removeEventListener('keydown', key));
  }

  /* =========================================================
     1. LA PUERTA DE LAS RUNAS — reach the target with operations
     ========================================================= */
  const RUNES = [
    { r: [{ n: [4, 6, 9], t: 33, s: '4 × 6 + 9' }, { n: [3, 8, 5], t: 29, s: '3 × 8 + 5' }, { n: [7, 2, 9, 4], t: 67, s: '7 × 9 + 4' }], ops: '+×',
      f: 'Las multiplicaciones se hacen antes que las sumas. Por eso 4 + 6 × 9 da 58 y no 90. ¡Es una regla que se usa en todo el mundo!' },
    { r: [{ n: [8, 4, 6, 3], t: 26, s: '8 × 4 − 6' }, { n: [36, 4, 5, 2], t: 14, s: '36 ÷ 4 + 5' }, { n: [9, 7, 3, 5], t: 58, s: '9 × 7 − 5' }], ops: '+−×÷',
      f: 'Dividir es repartir a partes iguales: 36 ÷ 4 = 9 significa que si repartes 36 caramelos entre 4 amigos, cada uno recibe 9.' },
    { r: [{ n: [2, 3, 4, 5], t: 45, s: '(4 + 5) × (2 + 3)' }, { n: [6, 2, 8, 3], t: 33, s: '(8 − 2) × 6 − 3' }, { n: [25, 3, 7, 4], t: 100, s: '25 × (7 − 3)' }], ops: '+−×÷()',
      f: 'Los paréntesis mandan: lo de dentro se calcula primero. Los matemáticos los usan desde hace unos 400 años.' }
  ];
  function evalTokens(tk) { // shunting-yard, exact division only
    const out = [], st = [], P = { '+': 1, '−': 1, '×': 2, '÷': 2 };
    for (const t of tk) { if (typeof t === 'number') out.push(t); else if (t === '(') st.push(t); else if (t === ')') { while (st.length && st[st.length - 1] !== '(') out.push(st.pop()); if (!st.length) return { err: 'par' }; st.pop(); } else { while (st.length && st[st.length - 1] !== '(' && P[st[st.length - 1]] >= P[t]) out.push(st.pop()); st.push(t); } }
    while (st.length) { const o = st.pop(); if (o === '(') return { err: 'par' }; out.push(o); }
    const v = []; for (const t of out) { if (typeof t === 'number') { v.push(t); continue; } if (v.length < 2) return { err: 'inc' }; const b = v.pop(), a = v.pop();
      if (t === '÷') { if (b === 0 || a % b) return { err: 'div' }; v.push(a / b); } else v.push(t === '+' ? a + b : t === '−' ? a - b : a * b); }
    return v.length === 1 ? { v: v[0] } : { err: 'inc' };
  }
  function runeStep(next, st) {
    const L = RUNES[st.i];
    const run = () => {
      setScene('mountain'); setStorm(false); setCast({});
      let round = 0, wrong = 0, wrongR = 0, tk = [], used = [];
      const play = playArea('runes');
      play.innerHTML = `<div class="door"><div class="tgt"><small>Número de la puerta</small><b id="tg"></b></div><div class="expr" id="ex"></div><div class="val" id="vl"></div></div><div class="rk" id="rk"></div>`;
      setUI(`<div class="hud-top"><div class="chip">Runas ${st.i + 1}/3 · Puerta <b id="rr">1</b>/3</div></div>`);
      const R = () => L.r[round];
      const draw = () => {
        $('#ex').innerHTML = tk.length ? tk.map(t => `<span class="${typeof t === 'number' ? 'tn' : 'to'}">${t}</span>`).join('') : '<em>Toca números y signos</em>';
        const e = tk.length ? evalTokens(tk) : null;
        $('#vl').innerHTML = !e ? '' : e.err === 'div' ? 'Esa división no es exacta' : e.err ? '…' : `= <b>${e.v}</b>`;
        document.querySelectorAll('.rk .num').forEach(b => b.classList.toggle('used', used.includes(+b.dataset.i)));
      };
      const keys = () => {
        $('#tg').textContent = R().t;
        $('#rk').innerHTML = `<div class="nums">${R().n.map((n, i) => `<button class="rune num" data-i="${i}">${n}</button>`).join('')}</div><div class="opsr">${[...L.ops].map(o => `<button class="rune op" data-o="${o}">${o}</button>`).join('')}<button class="rune op del" data-o="⌫">⌫</button></div><button class="btn" id="chk">Abrir la puerta</button>`;
        $('#rk').querySelectorAll('.num').forEach(b => b.onclick = () => { audio(); const i = +b.dataset.i; if (used.includes(i)) return; const last = tk[tk.length - 1]; if (typeof last === 'number' || last === ')') { toast('Pon un signo entre dos números'); return; } tk.push(R().n[i]); used.push(i); tone(520 + i * 80, .1, 'triangle', .1); draw(); });
        $('#rk').querySelectorAll('.op').forEach(b => b.onclick = () => { audio(); const o = b.dataset.o; tone(380, .08, 'triangle', .08);
          if (o === '⌫') { const t = tk.pop(); if (typeof t === 'number') used.pop(); } else tk.push(o); draw(); });
        $('#chk').onclick = check;
      };
      const check = () => {
        audio(); const e = evalTokens(tk);
        if (!tk.length || e.err === 'inc' || e.err === 'par') { toast('La cuenta no está terminada'); return; }
        if (e.err === 'div') { toast('Esa división no es exacta'); return; }
        if (e.v === R().t) { sfx.win(); $('.door').classList.add('open'); const [x, y] = center($('.door')); sparks(x, y, 34, ['#bff4ff', '#fff6c8', '#c9a6ff'], 160);
          setTimeout(() => { round++; if (round < 3) { $('#rr').textContent = round + 1; $('.door').classList.remove('open'); tk = []; used = []; wrongR = 0; keys(); draw(); } else win(); }, 1400); return; }
        wrong++; wrongR++; sfx.oops(); $('.door').classList.remove('nope'); void $('.door').offsetWidth; $('.door').classList.add('nope');
        const msg = `Da ${e.v}, y la puerta necesita ${R().t}.` + (wrongR >= 2 ? ` Pista: prueba con ${R().s.split(/ [+−] (?![^(]*\))/)[0]}` : ' ¡Prueba otra combinación!');
        toast(msg, 2600); speak(msg, 'k');
      };
      const win = () => { const rate = rateBy(wrong, 1, 3); finish('r' + st.i, rate); result(portraits.k, '¡Las runas se han abierto!', rate, wrong ? `${wrong} ${wrong === 1 ? 'intento fallido' : 'intentos fallidos'}` : '¡Todas a la primera!', L.f, next, () => transition(run)); };
      keys(); draw();
    };
    if (st.intro) intro(st.intro, run); else run();
  }

  /* =========================================================
     2. EL RAYO Y EL TRUENO — count seconds, compute distance
     ========================================================= */
  const THU = [
    { r: [6, 3, 9], show: 'num', f: 'La luz llega casi al instante, pero el sonido viaja a unos 340 metros por segundo. Por eso primero ves el rayo y luego oyes el trueno.' },
    { r: [12, 9, 15], show: 'tick', f: 'Si entre el rayo y el trueno pasan menos de 30 segundos, la tormenta está cerca: lo más seguro es resguardarse dentro de un edificio.' },
    { r: [[12, 6], [6, 9], [15, 9]], show: 'tick', two: true, f: 'Contando varias veces puedes saber si una tormenta se acerca o se aleja. ¡Así hacían los marineros antes de que existieran los radares!' }
  ];
  function thunderStep(next, st) {
    const L = THU[st.i];
    const run = () => {
      setScene('mountain'); setStorm(false); setCast({});
      let round = 0, miss = 0, timers = [];
      const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); }; onClean(() => timers.forEach(clearTimeout));
      const play = playArea('thunder');
      play.innerHTML = `<div class="tbox glass"><div class="tclock" id="tc"></div><div class="tmsg" id="tm"></div><div class="topts" id="to"></div></div>`;
      setUI(`<div class="hud-top"><div class="chip">Tormentas ${st.i + 1}/3 · <b id="tr">1</b>/3</div></div>`);
      const bolt = () => { const m = scene().querySelector('.mountain'); m.classList.remove('strike'); void m.offsetWidth; m.classList.add('strike'); const fl = document.createElement('div'); fl.className = 'lfl'; document.body.appendChild(fl); setTimeout(() => fl.remove(), 800); tone(1800, .05, 'square', .05); };
      const rumble = () => { sfx.hit(); tone(55, 1.4, 'sawtooth', .12); tone(70, 1.2, 'triangle', .14, .1); const t = $('.tbox'); t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); };
      const strike = (secs, done) => {
        $('#tm').textContent = '¡Atención al rayo!'; $('#tc').innerHTML = ''; $('#to').innerHTML = '';
        later(() => { bolt(); $('#tm').textContent = L.show === 'num' ? '¡Rayo! Cuenta los segundos...' : '¡Rayo! Cuenta los segundos (un punto por segundo)'; let s = 0;
          const iv = setInterval(() => { s++; tone(1000, .04, 'sine', .06); $('#tc').innerHTML = L.show === 'num' ? `<b>${s}</b>` : '<i></i>'.repeat(s); if (s >= secs) { clearInterval(iv); rumble(); $('#tm').textContent = '¡TRUENO!'; later(done, 900); } }, 1000);
          onClean(() => clearInterval(iv)); }, 1200 + Math.random() * 1500);
      };
      const ask = (q, ans, opts, cb) => { $('#tm').textContent = q; speak(q, 'k');
        $('#to').innerHTML = shuffle(opts).map(o => `<button class="btn ghost qopt" data-v="${o}">${o}</button>`).join('');
        $('#to').querySelectorAll('.qopt').forEach(b => b.onclick = () => { audio(); if (b.dataset.v === String(ans)) { $('#to').querySelectorAll('.qopt').forEach(x => x.disabled = true); b.classList.add('good'); sfx.star(); later(cb, 900); } else { b.classList.add('bad'); b.disabled = true; miss++; sfx.oops(); toast('Recuerda: cada 3 segundos es 1 kilómetro', 1800); } }); };
      const km = s => s / 3, kmS = v => `${v} km`;
      const doRound = () => {
        $('#tr').textContent = round + 1;
        if (!L.two) { const s = L.r[round]; strike(s, () => ask(L.show === 'num' ? `Han pasado ${s} segundos. ¿A cuántos kilómetros está la tormenta?` : '¿Cuántos puntos has contado? Entonces, ¿a cuántos kilómetros está la tormenta?', kmS(km(s)), [kmS(km(s)), kmS(s), kmS(km(s) + 1)], nextR)); }
        else { const [a, b] = L.r[round]; strike(a, () => { $('#tm').textContent = `Primer rayo: a ${km(a)} km. ¡Viene otro!`; later(() => strike(b, () => ask('¿A cuántos kilómetros está ahora la tormenta?', kmS(km(b)), [kmS(km(b)), kmS(b), kmS(km(a))], () => ask('Entonces, la tormenta...', b < a ? 'se acerca' : 'se aleja', ['se acerca', 'se aleja', 'no se mueve'], nextR))), 1400); }); }
      };
      const nextR = () => { round++; if (round < 3) { $('#tc').innerHTML = ''; later(doRound, 800); } else { const rate = rateBy(miss, 0, 2); finish('t' + st.i, rate); result(portraits.k, '¡Hemos esquivado las tormentas!', rate, miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Todo perfecto!', L.f, next, () => transition(run)); } };
      later(doRound, 600);
    };
    if (st.intro) intro(st.intro, run); else run();
  }

  /* =========================================================
     3. ANIMALES — food chains and "¿Quién soy?"
     ========================================================= */
  const CHAINS = [
    { r: [[['🌿', 'Hierba'], ['🐐', 'Íbice'], ['🐆', 'Leopardo de las nieves']], [['🌾', 'Semillas'], ['🐭', 'Ratón'], ['🦉', 'Búho']], [['🍃', 'Hojas'], ['🐛', 'Oruga'], ['🐦', 'Pájaro'], ['🦅', 'Águila']]],
      f: 'En una cadena alimentaria, la energía empieza siempre en el Sol: las plantas la atrapan con sus hojas, y pasa de animal en animal.' },
    { r: [[['🌱', 'Plantas'], ['🐇', 'Liebre'], ['🦊', 'Zorro'], ['🦅', 'Águila real']], [['🟢', 'Algas'], ['🦐', 'Kril'], ['🐟', 'Pez'], ['🐧', 'Pingüino']], [['🌸', 'Néctar de flores'], ['🦋', 'Mariposa'], ['🐸', 'Rana'], ['🐍', 'Serpiente']]],
      d: [['🐄', 'Vaca'], ['🐻', 'Oso polar'], ['🐝', 'Abeja']],
      f: 'Los animales que comen plantas se llaman herbívoros, los que comen otros animales, carnívoros, y los que comen de todo, omnívoros. ¡Las personas somos omnívoras!' }
  ];
  const WHOAMI = [
    { a: 'Leopardo de las nieves', o: ['Tigre', 'Lince', 'León'], c: ['Soy un mamífero.', 'Vivo en las montañas más altas de Asia.', 'Mi cola larga y peluda me sirve de bufanda cuando duermo.'] },
    { a: 'Pingüino emperador', o: ['Avestruz', 'Gaviota', 'Pato'], c: ['Soy un ave, pero no sé volar.', 'Nado muy rápido, como si volara bajo el agua.', 'Vivo en la Antártida y soy el más grande de mi familia.'] },
    { a: 'Murciélago', o: ['Búho', 'Mariposa', 'Ardilla'], c: ['Salgo de noche.', 'Soy un mamífero, pero vuelo.', 'Duermo boca abajo y me oriento con ecos.'] },
    { a: 'Ballena azul', o: ['Tiburón', 'Calamar gigante', 'Orca'], c: ['Vivo en el mar.', 'No soy un pez: respiro aire con pulmones.', 'Soy el animal más grande que ha existido jamás.'] }
  ];
  function animalStep(next, st) {
    const run = () => {
      setScene('mountain'); setStorm(false); setCast({});
      if (st.i < 2) return chainGame();
      return whoGame();
    };
    const chainGame = () => {
      const L = CHAINS[st.i]; let round = 0, miss = 0;
      const play = playArea('chain');
      setUI(`<div class="hud-top"><div class="chip">Cadenas ${st.i + 1}/3 · <b id="cr">1</b>/3</div></div><div class="hint top3" id="ch">Toca primero al que no se come a nadie</div>`);
      const doRound = () => {
        const C = L.r[round], cards = shuffle(L.d ? [...C, L.d[round]] : C); let k = 0;
        play.innerHTML = `<div class="slots">${C.map((_, i) => `<div class="slot" data-i="${i}"></div>${i < C.length - 1 ? '<div class="arr">→</div>' : ''}`).join('')}</div><div class="cards">${cards.map(c => `<button class="acard" data-n="${c[1]}"><span class="em">${c[0]}</span><span>${c[1]}</span></button>`).join('')}</div>`;
        play.querySelectorAll('.acard').forEach(b => b.onclick = () => { audio(); if (b.dataset.n === C[k][1]) { const s = play.querySelector(`.slot[data-i="${k}"]`); s.innerHTML = b.innerHTML; s.classList.add('on'); b.remove(); sfx.star(); const [x, y] = center(s); sparks(x, y, 10); k++;
            if (k === 1) $('#ch').textContent = '¿Quién se come a ese?';
            if (k === C.length) { sfx.win(); $('#ch').textContent = '¡Cadena completa!'; setTimeout(() => { round++; if (round < 3) { $('#cr').textContent = round + 1; $('#ch').textContent = 'Toca primero al que no se come a nadie'; doRound(); } else { const rate = rateBy(miss, 1, 3); finish('a' + st.i, rate); result(portraits.k, '¡Cadenas completas!', rate, miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Sin fallos!', L.f, next, () => transition(run)); } }, 1200); } }
          else { miss++; sfx.oops(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); const isD = L.d && b.dataset.n === L.d[round][1]; const m = isD ? `¡Ojo! ${b.dataset.n} no forma parte de esta cadena.` : k === 0 ? 'Empieza por la planta: ella fabrica su comida con la luz del Sol.' : `¿Quién se come a ${C[k - 1][1].toLowerCase()}?`; toast(m, 2000); speak(m, 'k'); } });
      };
      doRound();
    };
    const whoGame = () => {
      let round = 0, score = 0; const list = shuffle(WHOAMI);
      const play = playArea('who');
      setUI(`<div class="hud-top"><div class="chip">¿Quién soy? <b id="wr">1</b>/4</div></div>`);
      const doRound = () => {
        const A = list[round]; let shown = 1, wrongHere = 0;
        const draw = () => { play.innerHTML = `<div class="clues glass">${A.c.slice(0, shown).map((c, i) => `<p class="pop"><b>Pista ${i + 1}:</b> ${c}</p>`).join('')}${shown < 3 ? '<button class="btn ghost sm" id="more">Otra pista</button>' : ''}</div><div class="opts" id="wo">${shuffle([A.a, ...A.o]).map(o => `<button class="btn ghost qopt" data-v="${o}">${o}</button>`).join('')}</div>`;
          speak(A.c[shown - 1], 'k');
          if ($('#more')) $('#more').onclick = () => { audio(); shown++; draw(); };
          play.querySelectorAll('.qopt').forEach(b => b.onclick = () => { audio(); if (b.dataset.v === A.a) { play.querySelectorAll('.qopt,#more').forEach(x => x.disabled = true); b.classList.add('good'); sfx.win(); score += Math.max(1, 4 - shown - wrongHere); speak('¡Correcto! ' + A.a, 'k'); setTimeout(() => { round++; if (round < 4) { $('#wr').textContent = round + 1; doRound(); } else end(); }, 1600); }
            else { b.classList.add('bad'); b.disabled = true; wrongHere++; sfx.oops(); if (shown < 3) { shown++; setTimeout(draw, 700); } } }); };
        draw();
      };
      const end = () => { const rate = score >= 10 ? 3 : score >= 7 ? 2 : 1; finish('a2', rate); result(portraits.k, '¡Eres una experta en animales!', rate, `${score} puntos de 12 (menos pistas = más puntos)`, 'Los murciélagos «ven» con el oído: lanzan sonidos muy agudos y escuchan el eco que rebota en los objetos. Se llama ecolocalización.', next, () => transition(run)); };
      doRound();
    };
    if (st.intro) intro(st.intro, run); else run();
  }

  /* =========================================================
     4. EL OBSERVATORIO — planets
     ========================================================= */
  const PL = [['Mercurio', '#b0a4a0', 12, ''], ['Venus', '#f0c070', 18, ''], ['Tierra', '#4a8ae0', 19, 'land'], ['Marte', '#e0603a', 15, ''], ['Júpiter', '#e0b080', 40, 'bands'], ['Saturno', '#f0d890', 34, 'ring'], ['Urano', '#90e0e8', 26, ''], ['Neptuno', '#4a6ae8', 25, '']];
  const planetSVG = ([n, c, r, k], big = 1) => { const R = r * big; return `<svg viewBox="${-R - 30} ${-R - 30} ${2 * R + 60} ${2 * R + 60}" class="pl"><defs><radialGradient id="pg${n}" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".75"/></radialGradient></defs>${k === 'ring' ? `<ellipse rx="${R * 1.9}" ry="${R * .45}" fill="none" stroke="#fff0c0" stroke-width="${R * .18}" transform="rotate(-16)" opacity=".8"/>` : ''}<circle r="${R}" fill="url(#pg${n})" stroke="#1a1440" stroke-width="2"/>${k === 'bands' ? `<path d="M${-R * .95} ${-R * .3} H ${R * .95} M ${-R} ${R * .1} H ${R} M ${-R * .9} ${R * .45} H ${R * .9}" stroke="#a06a4a" stroke-width="${R * .12}" opacity=".6"/><ellipse cx="${R * .35}" cy="${R * .3}" rx="${R * .2}" ry="${R * .12}" fill="#c0503a"/>` : ''}${k === 'land' ? `<path d="M${-R * .5} ${-R * .5} C 0 ${-R * .7} ${R * .3} ${-R * .2} 0 0 C ${-R * .3} ${R * .2} ${-R * .7} 0 ${-R * .5} ${-R * .5} Z M ${R * .2} ${R * .3} C ${R * .6} ${R * .2} ${R * .7} ${R * .6} ${R * .3} ${R * .7} Z" fill="#5ac06a"/>` : ''}${k === 'ring' ? `<path d="M${-R * 1.9} 0 A ${R * 1.9} ${R * .45} 0 0 0 ${R * 1.9} 0" fill="none" stroke="#fff0c0" stroke-width="${R * .18}" transform="rotate(-16)"/>` : ''}</svg>`; };
  const PQ = [
    { a: 'Saturno', c: ['Tengo unos anillos enormes hechos de hielo y roca.'] }, { a: 'Marte', c: ['Me llaman el planeta rojo porque mi suelo tiene óxido de hierro.'] },
    { a: 'Júpiter', c: ['Soy el planeta más grande: dentro de mí cabrían más de mil Tierras.'] }, { a: 'Venus', c: ['Soy el planeta más caliente, aunque no soy el más cercano al Sol.'] },
    { a: 'Mercurio', c: ['Soy el planeta más pequeño y el más cercano al Sol.'] }, { a: 'Neptuno', c: ['Soy el más lejano y en mí soplan los vientos más rápidos del sistema solar.'] }
  ];
  const WQ = [
    { q: 'Un perro grande pesa 36 kg en la Tierra. En la Luna pesaría la sexta parte. ¿Cuántos kg pesaría allí?', a: 6, h: '36 ÷ 6' },
    { q: 'En la Luna saltas 6 veces más alto. Si en la Tierra saltas 45 cm, ¿cuántos cm saltarías en la Luna?', a: 270, h: '45 × 6' },
    { q: 'En Júpiter todo pesa unas dos veces y media lo que aquí. ¿Cuántos kg pesaría allí ese perro de 36 kg?', a: 90, h: '36 × 2 = 72, más la mitad de 36' },
    { q: 'En Marte las cosas pesan 3/8 de lo que pesan aquí. Una mochila de 40 kg, ¿cuántos kg pesaría en Marte?', a: 15, h: '40 ÷ 8 = 5, y después × 3' },
    { q: 'La luz del Sol tarda 8 minutos en llegar a la Tierra. ¿Cuántos segundos son?', a: 480, h: '8 × 60' }
  ];
  function planetStep(next, st) {
    const run = () => {
      setScene('mountain'); setStorm(false); setCast({});
      const play = playArea('planets');
      if (st.i === 0) return orderGame(play);
      if (st.i === 1) return clueGame(play);
      return weightGame(play);
    };
    const orderGame = play => {
      let k = 0, miss = 0; const order = shuffle(PL);
      setUI(`<div class="hud-top"><div class="chip">Observatorio 1/3 · <b id="po">0</b>/8 planetas</div></div><div class="hint top3" id="ph">Toca los planetas en orden, del más cercano al Sol al más lejano</div>`);
      play.innerHTML = `<div class="orbit"><div class="sun"></div>${PL.map((p, i) => `<div class="oslot" data-i="${i}"><span>${i + 1}</span></div>`).join('')}</div><div class="ptray">${order.map(p => `<button class="pbtn" data-n="${p[0]}">${planetSVG(p)}<span>${p[0]}</span></button>`).join('')}</div>`;
      play.querySelectorAll('.pbtn').forEach(b => b.onclick = () => { audio();
        if (b.dataset.n === PL[k][0]) { const s = play.querySelector(`.oslot[data-i="${k}"]`); s.innerHTML = planetSVG(PL[k]) + `<span>${PL[k][0]}</span>`; s.classList.add('on'); b.remove(); sfx.star(); k++; $('#po').textContent = k; const [x, y] = center(s); sparks(x, y, 10);
          if (k === 8) { const rate = rateBy(miss, 1, 3); finish('pl0', rate); sfx.win(); result(portraits.o, '¡Sistema solar ordenado!', rate, miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Perfecto!', 'Para recordar el orden hay un truco: «Mi Vieja Tía Marta Jamás Supo Usar Neveras». Cada palabra empieza como un planeta: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.', next, () => transition(run)); } }
        else { miss++; sfx.oops(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); const m = k === 0 ? 'El primero es el más cercano al Sol, ¡y el más pequeño!' : `Después de ${PL[k - 1][0]} viene otro...`; toast(m, 1800); } });
    };
    const clueGame = play => {
      let round = 0, miss = 0; const list = shuffle(PQ).slice(0, 5);
      setUI(`<div class="hud-top"><div class="chip">Observatorio 2/3 · ¿Qué planeta soy? <b id="pr">1</b>/5</div></div>`);
      const doRound = () => { const Q = list[round]; const opts = shuffle([Q.a, ...shuffle(PL.map(p => p[0]).filter(n => n !== Q.a)).slice(0, 3)]);
        play.innerHTML = `<div class="clues glass"><p class="pop">${Q.c[0]}</p></div><div class="ptray big">${opts.map(n => `<button class="pbtn" data-n="${n}">${planetSVG(PL.find(p => p[0] === n))}<span>${n}</span></button>`).join('')}</div>`; speak(Q.c[0], 'o');
        play.querySelectorAll('.pbtn').forEach(b => b.onclick = () => { audio(); if (b.dataset.n === Q.a) { play.querySelectorAll('.pbtn').forEach(x => x.disabled = true); b.classList.add('good'); sfx.win(); setTimeout(() => { round++; if (round < 5) { $('#pr').textContent = round + 1; doRound(); } else { const rate = rateBy(miss, 0, 2); finish('pl1', rate); result(portraits.o, '¡Conoces todos los planetas!', rate, miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Sin fallos!', 'En Venus un día dura más que un año: tarda más en girar sobre sí mismo que en dar la vuelta al Sol.', next, () => transition(run)); } }, 1100); }
          else { miss++; sfx.oops(); b.classList.add('bad'); b.disabled = true; } }); };
      doRound();
    };
    const weightGame = play => {
      let round = 0, miss = 0, missR = 0;
      setUI(`<div class="hud-top"><div class="chip">Observatorio 3/3 · Problema <b id="wq">1</b>/5</div></div>`);
      play.innerHTML = `<div class="prob glass" id="pq"></div><div class="npad glass" id="np"></div>`;
      const doRound = () => { missR = 0; $('#pq').innerHTML = `<p>${WQ[round].q}</p><div class="hintline" id="hl"></div>`; speak(WQ[round].q, 'o'); };
      numPad($('#np'), (v, clear) => { const Q = WQ[round];
        if (v === Q.a) { sfx.win(); const [x, y] = center($('#pq')); sparks(x, y, 24); clear(); setTimeout(() => { round++; if (round < 5) { $('#wq').textContent = round + 1; doRound(); } else { const rate = rateBy(miss, 1, 3); finish('pl2', rate); result(portraits.o, '¡Matemáticas espaciales!', rate, miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Todas bien a la primera!', 'Los astronautas que fueron a la Luna daban saltos enormes porque allí la gravedad es seis veces más débil que en la Tierra.', next, () => transition(run)); } }, 900); }
        else { miss++; missR++; sfx.oops(); clear(); toast(`${v} no es correcto. ¡Inténtalo otra vez!`, 1600); if (missR >= 2) { $('#hl').innerHTML = `<b>Pista:</b> ${Q.h}`; speak('Pista: ' + Q.h.replace('×', 'por').replace('÷', 'entre'), 'o'); } } });
      doRound();
    };
    if (st.intro) intro(st.intro, run, { storm: false }); else run();
  }

  /* =========================================================
     5. FINAL — constellations (chained operations)
     ========================================================= */
  const CONS = [
    { name: 'el Dragón', start: [6, '×', 7], ops: [['−', 15], ['÷', 3], ['×', 8], ['+', 19], ['−', 46], ['÷', 3]], pts: [[120, 420], [230, 300], [360, 340], [470, 220], [600, 260], [720, 160], [860, 220]] },
    { name: 'la Lechuza', start: [7, '×', 8], ops: [['÷', 4], ['×', 6], ['−', 37], ['+', 28], ['÷', 25], ['×', 13]], pts: [[500, 90], [380, 170], [340, 320], [430, 450], [570, 450], [660, 320], [620, 170]] }
  ];
  const opF = (a, [o, b]) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;
  function constStep(next) {
    const run = () => {
      setScene('mountain'); setStorm(true);
      const b = actor(bruma('brm'), 'brm big'); setCast({ bruma: b });
      const lay = () => { const w = W(), h = H(), p = portraitMode(), bh = p ? Math.min(h * .14, w * .32) : Math.min(h * .22, 220); place(b, p ? w * .82 : w * .88, h - (p ? h * .2 : h * .32) - bh, bh * .75, bh); };
      lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
      let ci = 0, miss = 0;
      const play = playArea('cons');
      setUI(`<div class="hud-top"><div class="chip">Constelación <b id="cn">1</b>/2</div><div class="chip">Bruma Gris <div class="hp"><i id="hpb"></i></div></div></div>`);
      const doC = () => {
        const C = CONS[ci], vals = [C.start[0] * C.start[2]]; C.ops.forEach(o => vals.push(opF(vals[vals.length - 1], o)));
        const decoys = [], taken = [...C.pts]; vals.forEach((v, i) => { let d = v + (i % 2 ? 10 : 6); while (vals.includes(d) || decoys.some(q => q[0] === d)) d += 2;
          let p, t = 0; do { p = [60 + ((i * 263 + t * 157 + ci * 97) % 880), 70 + ((i * 181 + t * 211 + ci * 59) % 400)]; t++; } while (t < 60 && taken.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 120)); taken.push(p); decoys.push([d, p]); });
        let k = 0; const tp = portraitMode(), P = ([x, y]) => tp ? [y, x] : [x, y];
        play.innerHTML = `<div class="sky glass ${tp ? 'tall' : ''}"><svg viewBox="0 0 ${tp ? '540 1000' : '1000 540'}" class="csky"><g id="lines"></g>${decoys.map(([v, q]) => `<g class="cst" data-v="${v}" transform="translate(${P(q).join(' ')})"><circle r="34" fill="transparent"/><path d="M0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill="#c8d0ff"/><text y="38" text-anchor="middle">${v}</text></g>`).join('')}${vals.map((v, i) => `<g class="cst" data-v="${v}" data-i="${i}" transform="translate(${P(C.pts[i]).join(' ')})"><circle r="34" fill="transparent"/><path d="M0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill="#c8d0ff"/><text y="38" text-anchor="middle">${v}</text></g>`).join('')}</svg></div><div class="cop glass" id="co"></div>`;
        const prompt = () => { $('#co').innerHTML = k === 0 ? `Empieza en la estrella <b>${C.start.join(' ')}</b>` : `Desde ${vals[k - 1]}: <b>${vals[k - 1]} ${C.ops[k - 1].join(' ')}</b> = ?`; };
        prompt(); speak(`Une las estrellas para dibujar ${C.name}.`, 'o');
        play.querySelectorAll('.cst').forEach(g => g.onclick = () => { audio();
          if (+g.dataset.v === vals[k] && g.dataset.i !== undefined && +g.dataset.i === k) { g.classList.add('lit'); sfx.star(); const [x, y] = center(g); sparks(x, y, 10, ['#fff6c8', '#bff4ff']);
            if (k > 0) { const [x1, y1] = P(C.pts[k - 1]), [x2, y2] = P(C.pts[k]); $('#lines').insertAdjacentHTML('beforeend', `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cl"/>`); }
            k++; $('#hpb').style.width = (100 - (ci * 7 + k) / 14 * 100) + '%';
            if (k === vals.length) { sfx.win(); $('#co').innerHTML = `¡Has dibujado ${C.name}!`; b.classList.remove('hurt'); void b.offsetWidth; b.classList.add('hurt'); setTimeout(() => { ci++; if (ci < 2) { $('#cn').textContent = 2; doC(); } else win(); }, 1600); } else prompt(); }
          else { miss++; sfx.oops(); g.classList.remove('bad'); void g.offsetWidth; g.classList.add('bad'); toast('Esa estrella no es. ¡Calcula con calma!', 1500); } });
      };
      const win = () => { const rate = rateBy(miss, 1, 3); finish('con', rate); b.classList.add('flee'); setTimeout(() => modal(`<div class="pic">${portraits.p}</div><h3>¡Las estrellas vuelven a brillar!</h3>${starsRow(rate)}<p>${miss ? `${miss} ${miss === 1 ? 'fallo' : 'fallos'}` : '¡Ni un fallo!'}</p>${fact('Una constelación es un dibujo imaginario que las personas hacemos uniendo estrellas. ¡Hay 88 constelaciones oficiales en el cielo!')}`, 'Continuar', next), 1400); };
      doC();
    };
    run();
  }

  function endStep3(next, st, restart) {
    setScene('mountain'); mountCast({ storm: false }); sfx.win();
    const keys = ['r0', 'r1', 'r2', 't0', 't1', 't2', 'a0', 'a1', 'a2', 'pl0', 'pl1', 'pl2', 'con'], max = keys.length * 3, got = keys.reduce((a, k) => a + (S.best[k] || 0), 0);
    const iv = setInterval(() => sparks(Math.random() * W(), H() * (.15 + Math.random() * .3), 24, COLS, 140, 9), 700); onClean(() => clearInterval(iv));
    setUI(`<div class="glass panel end pop"><h2>¡Capítulo 3 completado!</h2><p>${X.esc(S.n)}, ${X.esc(S.d)} y Brisa han abierto las runas, calculado tormentas, descubierto cadenas alimentarias y devuelto las estrellas al cielo.</p>
    <div class="chip big"><span class="mstar">${STAR}</span>${got} de ${max} estrellas</div><p class="soon">Te espera el Mar de las Auroras</p><div class="row"><button class="btn" id="ch4">¡Al Capítulo 4!</button><button class="btn ghost" id="again">Repetir el capítulo 3</button><button class="btn ghost" id="home">Inicio</button></div></div>`);
    $('#ch4').onclick = () => { sfx.win(); X.toCh4(); };
    $('#again').onclick = () => { sfx.tap(); restart(); }; $('#home').onclick = () => { sfx.tap(); X.home(); };
  }

  /* ---------- story ---------- */
  const steps = [
    { t: 'dlg', sc: 'mountain', l: [
      ['x', 'Días después, {n}, {d} y la profesora Olivia llegan a las Montañas del Trueno. Arriba del todo brilla el Observatorio de las Estrellas... cubierto de nubes de tormenta.'],
      ['o', 'La Bruma se ha escondido allí arriba y ha tapado los planetas. Sin ellos, las estrellas no pueden guiar a nadie.'],
      ['k', '¡Hola! Me llamo Brisa. Vivo en estas montañas y conozco todos los caminos secretos. ¿Puedo ayudaros?'],
      ['p', '¡Claro que sí, Brisa! ¿Por dónde se sube?'],
      ['k', 'Por la cueva de las runas. Pero su puerta solo se abre si consigues el número mágico juntando otros números con sumas, restas, multiplicaciones o divisiones.'],
      ['o', 'Usa cada número una sola vez, pero no hace falta usarlos todos. Y recuerda: las multiplicaciones y divisiones se hacen antes que las sumas y restas.']] },
    { t: 'rune', i: 0 },
    { t: 'rune', i: 1, intro: [['k', 'Estas runas son más difíciles: ahora también puedes restar y dividir.'], ['o', 'Un consejo: busca primero una multiplicación que se acerque mucho al número de la puerta.']] },
    { t: 'rune', i: 2, intro: [['k', '¡La última puerta tiene paréntesis!'], ['o', 'Lo que va dentro de un paréntesis se calcula primero. Por ejemplo, (2 + 3) × 4 = 20, pero 2 + 3 × 4 = 14.']] },
    { t: 'dlg', sc: 'mountain', storm: true, l: [
      ['d', '¡Pii! ¡Grrr!'],
      ['k', '¡Cuidado, rayos! Hay que saber dónde está la tormenta para no cruzarnos con ella.'],
      ['o', 'Un truco de científica: la luz del rayo llega al instante, pero el sonido del trueno es más lento. Tarda unos 3 segundos en recorrer un kilómetro.'],
      ['o', 'Cuando veas el rayo, cuenta los segundos hasta el trueno y divide entre 3. Si cuentas 6 segundos, la tormenta está a 2 kilómetros.']] },
    { t: 'thunder', i: 0 },
    { t: 'thunder', i: 1, intro: [['o', 'Ahora no te diré los números: solo verás un punto cada segundo. ¡Cuéntalos tú!']] },
    { t: 'thunder', i: 2, intro: [['k', 'Ahora vienen dos rayos seguidos. Compara las distancias: ¿la tormenta se acerca o se aleja?']] },
    { t: 'dlg', sc: 'mountain', l: [
      ['k', '¡Lo conseguimos! Mirad, esta es mi casa. Aquí vive mucha gente: íbices, liebres, águilas...'],
      ['k', 'La Bruma lo ha liado todo con su niebla y ya nadie sabe quién come qué. ¿Nos ayudas a ordenarlo?'],
      ['o', 'Es una cadena alimentaria. Empieza siempre por una planta y sigue con el animal que se la come, y luego con el que se come a ese.']] },
    { t: 'animal', i: 0 },
    { t: 'animal', i: 1, intro: [['k', 'Ahora las cadenas son más largas, y se ha colado un animal que no pinta nada en ellas. ¡No te dejes engañar!']] },
    { t: 'animal', i: 2, intro: [['k', '¡Juguemos a «¿Quién soy?»! Te doy pistas y tienes que adivinar el animal. Cuantas menos pistas necesites, más puntos.']] },
    { t: 'dlg', sc: 'mountain', storm: false, l: [
      ['x', 'Por fin llegan a la cima. Dentro del Observatorio, un telescopio gigante apunta a un cielo vacío.'],
      ['o', 'La Bruma ha desordenado el sistema solar del observatorio. Hay que colocar cada planeta en su órbita.'],
      ['p', 'Del más cercano al Sol al más lejano... ¡vamos allá!']] },
    { t: 'planet', i: 0 },
    { t: 'planet', i: 1, intro: [['o', '¡Muy bien! Ahora los planetas te hablarán. Escucha la pista y descubre quién es cada uno.']] },
    { t: 'planet', i: 2, intro: [['k', '¿Sabías que en otros planetas pesarías distinto? Depende de su gravedad.'], ['o', 'Resuelve estos problemas espaciales. Esta vez tendrás que escribir tú el número, sin opciones. ¡Coge papel si lo necesitas!']] },
    { t: 'dlg', sc: 'mountain', storm: true, bruma: true, l: [
      ['b', '¡Otra vez vosotros! ¡Pues no veréis ni una estrella!'],
      ['o', '¡{n}, une las estrellas para dibujar las constelaciones! Cada estrella tiene un número: sigue las cuentas y encontrarás la siguiente.'],
      ['p', '¡Allá vamos!']] },
    { t: 'const' },
    { t: 'dlg', sc: 'mountain', storm: false, bruma: true, l: [
      ['b', '¡Basta, basta! ¿Por qué todo el mundo tiene colores menos yo?'],
      ['p', '¿Qué quieres decir, Bruma?'],
      ['b', 'Nací siendo una nubecita gris. Las demás nubes se ponían rosas y doradas al atardecer... y yo seguía gris. Se reían de mí.'],
      ['b', 'Por eso empecé a robar colores. Pensé que así por fin sería bonita.'],
      ['k', 'Oh... eso es muy triste.'],
      ['p', 'Bruma, robar colores no te los va a dar. Pero... ¿y si te ayudamos a encontrar los tuyos?'],
      ['b', '¿Ayudarme? ¿A mí? Yo... tengo que pensarlo.'],
      ['x', 'Y la Bruma Gris se alejó despacio hacia el norte, hacia el Mar de las Auroras.'],
      ['o', 'Quizá la Bruma no necesitaba que la venciéramos, {n}. Quizá necesitaba que alguien la entendiera.']] },
    { t: 'end3' }
  ];
  const titles = ['Las Montañas del Trueno', 'La puerta de las runas', 'La puerta de las runas', 'La puerta de las runas', 'El rayo y el trueno', 'El rayo y el trueno', 'El rayo y el trueno', 'El rayo y el trueno', 'Los animales de la montaña', 'Los animales de la montaña', 'Los animales de la montaña', '¿Quién soy?', 'El Observatorio', 'El Observatorio', 'El Observatorio', 'El Observatorio', 'Las constelaciones', 'Las constelaciones', 'El secreto de la Bruma', 'Final del capítulo'];
  const handlers = { rune: runeStep, thunder: thunderStep, animal: animalStep, planet: planetStep, const: constStep, end3: endStep3 };
  const dlgScene = st => mountCast({ bruma: st.bruma, storm: st.storm !== false });
  return { steps, titles, handlers, dlgScene, RUNES, evalTokens, CONS };
}
