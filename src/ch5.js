import { drawChar } from './art.js';
/* Chapter 5: La Red de los Mensajes — air tubes, wired photo, fax, five lamps, light thread, safe messages, parity */
export function makeCh5(X) {
  const { S, $, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, save, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, penguin, telmo, enredo, marea, brumaPaint, PCOL, setCast, speak, duckMusic, DRG, esc } = X;
  const scene = () => $('#scene');
  const fact = t => `<div class="fact"><b>¿Sabías que…?</b> ${t}</div>`;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rateBy = (m, a, b) => m <= a ? 3 : m <= b ? 2 : 1;
  const finish = (key, rate) => { S.best[key] = Math.max(S.best[key] || 0, rate); addStars(rate); save(); };
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const fails = m => m ? plural(m, 'fallo', 'fallos') : '¡Sin fallos!';
  const hints = m => m ? plural(m, 'pista', 'pistas') : '¡Sin pistas!';
  /* timers that die with the scene, so nothing from one level fires in the next */
  function timers() { const l = new Set(); onClean(() => { l.forEach(clearTimeout); l.clear(); }); return (f, ms) => { const t = setTimeout(() => { l.delete(t); f(); }, ms); l.add(t); return t; }; }
  const playArea = cls => { const p = $('#play'); p.className = 'mg c5 ' + cls; return p; };
  const winBox = (later, pic, title, rate, line, f, next, retry, ms = 900) => later(() => modal(`<div class="pic">${pic}</div><h3>${title}</h3>${starsRow(rate)}<p>${line}</p>${f ? fact(f) : ''}`, 'Continuar', next, rate < 3 ? 'Repetir' : null, retry), ms);
  const hud = (name, n, i) => `<div class="hud-top"><div class="chip">${name}</div>${n ? `<div class="chip tpath" id="c5p">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>`;
  const mark = i => { const d = document.querySelectorAll('#c5p i')[i]; if (d) d.classList.add('on'); };
  const say = (t, who = 't') => { const e = $('#c5m'); if (e) e.innerHTML = t; speak(t.replace(/×/g, ' por ').replace(/−/g, ' menos '), who); };
  const msg = t => `<div class="c5msg glass" id="c5m" aria-live="polite">${t}</div>`;

  /* ---------- cast ---------- */
  const SIZE = { olivia: [.62, .75], telmo: [.66, .875], enredo: [.56, .867], peng: [.42, .889], marea: [.3, 1.4] };
  function cast5(o = {}) {
    const c = { girl: actor(girlSVG(S.av, 'girl'), 'girl'), drg: actor(dragonSVG('drg'), 'drg' + (DRG.evo ? ' evo' : '')) };
    const mk = { olivia: () => actor(olivia('olv'), 'olv'), telmo: () => actor(telmo(), 'animal tlm'), enredo: () => actor(enredo(), 'animal enr'), peng: () => actor(penguin(), 'animal'), marea: () => actor(marea('mar'), 'animal mar') };
    const right = Object.keys(mk).filter(k => o[k]); right.forEach(k => { c[k] = mk[k](); });
    if (o.bruma) c.bruma = actor(brumaPaint(PCOL, 2), 'brm bcol');
    setCast(c);
    const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = Math.max(150, h * .2), gh = p ? Math.min(h * .38, w * .8) : Math.min(h * .52, 560), ds = DRG.evo ? 1.3 : 1;
      place(c.girl, p ? w * .2 : w * .26, gb, gh, gh / 2); place(c.drg, p ? w * .47 : w * .43, gb + gh * .1, gh * .36 * ds);
      const at = right.length > 2 ? (p ? [.6, .78, .92] : [.57, .69, .81]) : right.length > 1 ? (p ? [.66, .88] : [.61, .76]) : (p ? [.8] : [.68]);
      right.forEach((k, i) => { const s = SIZE[k], q = p && right.length > 2 ? .68 : p && right.length > 1 ? .82 : 1; place(c[k], w * at[i], gb - (k === 'marea' ? 10 : 0), gh * s[0] * q, gh * s[0] * s[1] * q); });
      if (c.bruma) place(c.bruma, w * (p ? .7 : .5), gb + gh * (p ? .8 : .66), gh * .34, gh * .425); };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    c.girl.onclick = () => castWand(c.girl); Object.entries(c).forEach(([k, e]) => { if (k !== 'girl') e.onclick = () => { hop(e); tone(k === 'enredo' ? 900 : 620, .14, 'triangle', .08); }; });
    return c;
  }
  const auroras = () => { const s = scene().querySelector('.sea'); if (s) s.classList.add('on'); };
  const dlgScene = st => { auroras(); return cast5(st.with || {}); };
  const intro = (st, run) => { if (!st.intro) return run(); setScene(st.sc || 'cellar'); auroras(); cast5(st.with || { telmo: true }); dialog(st.intro, () => transition(run)); };

  /* =========================================================
     1. LOS TUBOS DE AIRE — fit the pieces so the capsule gets through
     directions: 0 right, 1 down, 2 left, 3 up
     ========================================================= */
  const DV = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const TUB = [
    { n: 4, p: [[[0, 0], [1, 0], [1, 1]], [[1, 2], [2, 2], [3, 2], [3, 3]]], r: [[2, 0], [0, 2]], t: [0, 0] },
    { n: 5, p: [[[0, 0], [0, 1], [0, 2], [0, 3]], [[1, 3], [1, 2], [2, 2]], [[3, 2], [3, 3], [3, 4], [4, 4]]], r: [[2, 0], [4, 2], [1, 1], [2, 4]], t: [1, 0, 2] },
    { n: 6, p: [[[0, 0], [1, 0], [2, 0]], [[2, 1], [1, 1], [1, 2], [1, 3]], [[1, 4], [2, 4], [3, 4]], [[3, 3], [3, 2], [4, 2]], [[4, 1], [5, 1], [5, 2], [5, 3]], [[5, 4], [5, 5]]], r: [[0, 2], [3, 0], [2, 2], [4, 4], [0, 5]], t: [3, 1, 2, 3, 0, 1] }
  ];
  const norm = c => { const mx = Math.min(...c.map(k => k.x)), my = Math.min(...c.map(k => k.y)); return c.map(k => ({ x: k.x - mx, y: k.y - my, o: k.o })); };
  const turn = c => norm(c.map(k => ({ x: -k.y, y: k.x, o: k.o.map(d => (d + 1) % 4) })));
  function tubePieces(L) {
    const path = L.p.flat(), dir = (a, b) => DV.findIndex(d => d[0] === b[0] - a[0] && d[1] === b[1] - a[1]); let k = 0;
    return L.p.map((seg, i) => { const abs = seg.map(([x, y]) => { const a = path[k - 1], b = path[k + 1], c = [x, y]; k++; return { x, y, o: [a ? dir(c, a) : 2, b ? dir(c, b) : 0] }; });
      const home = [Math.min(...abs.map(q => q.x)), Math.min(...abs.map(q => q.y))], sol = norm(abs); let cells = sol; for (let r = 0; r < L.t[i]; r++) cells = turn(cells); return { id: i, home, sol, cells, at: null, fixed: false }; });
  }
  const PIPE = c => { const e = d => [50 + DV[d][0] * 50, 50 + DV[d][1] * 50], [a, b] = c.o.map(e), d = `M${a[0]} ${a[1]} Q 50 50 ${b[0]} ${b[1]}`;
    return `<g transform="translate(${c.x * 100} ${c.y * 100})"><rect x="4" y="4" width="92" height="92" rx="16" fill="#a98cf0" fill-opacity=".45"/><path d="${d}" stroke="#3a1c30" stroke-width="50"/><path d="${d}" stroke="#a8602c" stroke-width="42"/><path d="${d}" stroke="#f0b04c" stroke-width="28"/><path d="${d}" stroke="#fff3c8" stroke-width="7" opacity=".9"/></g>`; };
  const pieceSVG = cells => { const w = Math.max(...cells.map(c => c.x)) + 1, h = Math.max(...cells.map(c => c.y)) + 1; return `<svg viewBox="0 0 ${w * 100} ${h * 100}" fill="none" style="--w:${w};--h:${h}">${cells.map(PIPE).join('')}</svg>`; };
  const CAPS = '<svg viewBox="0 0 100 60"><rect x="8" y="8" width="84" height="44" rx="22" fill="#ff7f9c" stroke="#5a1c48" stroke-width="5"/><rect x="34" y="8" width="32" height="44" fill="#fff4d8" stroke="#5a1c48" stroke-width="5"/><path d="M20 20 h10" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
  function tubesStep(next, st) {
    const run = () => {
      setScene('cellar'); setCast({}); const later = timers(); let round = 0, used = 0;
      const play = playArea('c5tub');
      const board = () => {
        const L = TUB[round], N = L.n, P = tubePieces(L); let busy = false, drag = null;
        setUI(hud('Los tubos de aire', TUB.length, round));
        play.innerHTML = `<div class="c5tw"><i class="c5in">${CAPS}</i><div class="c5bd" id="tbd" style="--n:${N}"><svg viewBox="0 0 ${N * 100} ${N * 100}">${Array.from({ length: N * N }, (_, i) => { const x = i % N, y = Math.floor(i / N), rk = L.r.some(r => r[0] === x && r[1] === y); return `<rect x="${x * 100 + 4}" y="${y * 100 + 4}" width="92" height="92" rx="16" fill="${rk ? '#7a5ac8' : '#3b2a86'}" ${rk ? 'stroke="#c9b0ff" stroke-width="4"' : ''}/>${rk ? `<path d="M${x * 100 + 30} ${y * 100 + 30} l40 40 m0 -40 l-40 40" stroke="#c9b0ff" stroke-width="7" stroke-linecap="round" opacity=".7"/>` : ''}`; }).join('')}</svg></div><i class="c5out"></i></div>
          <div class="c5side">${msg(round ? 'Lleva la cápsula hasta la flecha' : 'Arrastra las piezas al tablero. Toca una pieza para girarla.')}<div class="c5tray" id="ttr"></div><button class="btn ghost sm" id="thp">Pista</button></div>`;
        const bd = $('#tbd'), tr = $('#ttr'); if (!round) speak('Arrastra las piezas al tablero. Toca una pieza para girarla.', 't');
        const cell = () => bd.getBoundingClientRect().width / N;
        const fits = (pc, ax, ay, cells = pc.cells) => cells.every(c => { const x = c.x + ax, y = c.y + ay; return x >= 0 && y >= 0 && x < N && y < N && !L.r.some(r => r[0] === x && r[1] === y) && !P.some(q => q !== pc && q.at && q.cells.some(k => k.x + q.at[0] === x && k.y + q.at[1] === y)); });
        const route = () => { let x = 0, y = 0, from = 2; const pts = [[0, .5]]; for (let k = 0; k < N * N; k++) { let hit = null; P.forEach(q => { if (q.at) q.cells.forEach(c => { if (c.x + q.at[0] === x && c.y + q.at[1] === y) hit = c; }); }); if (!hit || !hit.o.includes(from)) return null; pts.push([x + .5, y + .5]); const out = hit.o[0] === from ? hit.o[1] : hit.o[0]; if (x === N - 1 && y === N - 1 && out === 0) { pts.push([N, y + .5]); return pts; } x += DV[out][0]; y += DV[out][1]; from = (out + 2) % 4; } return null; };
        const draw = () => { bd.querySelectorAll('.c5pc').forEach(e => e.remove()); tr.innerHTML = '';
          P.forEach(pc => { const e = document.createElement('div'); e.className = 'c5pc' + (pc.fixed ? ' fixed' : ''); e.dataset.id = pc.id; e.innerHTML = pieceSVG(pc.cells); const s = e.firstChild; e.style.setProperty('--w', s.style.getPropertyValue('--w')); e.style.setProperty('--h', s.style.getPropertyValue('--h'));
            if (pc.at) { e.style.setProperty('--x', pc.at[0]); e.style.setProperty('--y', pc.at[1]); bd.appendChild(e); } else tr.appendChild(e);
            e.onpointerdown = ev => grab(ev, pc, e); }); };
        const grab = (ev, pc, e) => { if (busy || pc.fixed || drag) return; ev.preventDefault(); audio(); const r = e.getBoundingClientRect(), id = ev.pointerId; const d = drag = { x0: ev.clientX, y0: ev.clientY, fx: (ev.clientX - r.left) / r.width, fy: (ev.clientY - r.top) / r.height, g: null };
          const mv = m => { if (m.pointerId !== id) return; if (!d.g) { if (Math.hypot(m.clientX - d.x0, m.clientY - d.y0) < 9) return; d.g = document.createElement('div'); d.g.className = 'dragghost c5gh'; d.g.innerHTML = pieceSVG(pc.cells); d.w = Math.max(...pc.cells.map(c => c.x)) + 1; d.h = Math.max(...pc.cells.map(c => c.y)) + 1; const c = cell(); d.g.style.width = d.w * c + 'px'; d.g.style.height = d.h * c + 'px'; d.lift = m.pointerType === 'touch' ? 46 : 0; document.body.appendChild(d.g); e.style.opacity = .25; }
            const c = cell(); d.gx = m.clientX - d.fx * d.w * c; d.gy = m.clientY - d.fy * d.h * c - d.lift; d.g.style.transform = `translate3d(${d.gx}px,${d.gy}px,0)`; };
          const end = m => { if (m.pointerId !== id) return; off(); drag = null;
            if (!d.g) { if (m.type === 'pointercancel') return; if (pc.at) pc.at = null; else pc.cells = turn(pc.cells); sfx.tap(); draw(); return; }
            d.g.remove(); const b = bd.getBoundingClientRect(), c = cell(), ax = Math.round((d.gx - b.left) / c), ay = Math.round((d.gy - b.top) / c), was = pc.at; pc.at = null;
            if (m.type !== 'pointercancel' && fits(pc, ax, ay)) { pc.at = [ax, ay]; tone(520, .1, 'triangle', .16); tone(780, .12, 'triangle', .1, .06); } else { const near = d.gx > b.left - c && d.gx < b.right && d.gy > b.top - c && d.gy < b.bottom; if (near) { pc.at = was; sfx.bump(); } } draw(); check(); };
          const off = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); };
          addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end); onClean(() => { off(); if (d.g) d.g.remove(); }); };
        $('#thp').onclick = () => { if (busy) return; const pc = P.find(q => !q.fixed); if (!pc) return; audio(); used++; pc.at = null; pc.cells = pc.sol; P.forEach(q => { if (q !== pc && q.at && !fits(pc, pc.home[0], pc.home[1])) { const was = q.at; q.at = null; if (fits(pc, pc.home[0], pc.home[1])) return; q.at = was; } });
          if (!fits(pc, pc.home[0], pc.home[1])) P.forEach(q => { if (q !== pc && !q.fixed) q.at = null; }); pc.at = [...pc.home]; pc.fixed = true; sfx.star(); draw(); check(); };
        const check = () => { const pts = route(); if (!pts) return; busy = true; $('#thp').disabled = true; mark(round); say('¡El aire empuja la cápsula!'); sfx.whoosh();
          const cap = document.createElement('div'); cap.className = 'c5cap'; cap.innerHTML = CAPS; bd.appendChild(cap); const t0 = performance.now(), D = 260 * pts.length; let raf;
          const fr = now => { const u = Math.max(0, Math.min(1, (now - t0) / D)) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), f = u - i, a = pts[i], b = pts[i + 1], c = cell(); cap.style.transform = `translate3d(${(a[0] + (b[0] - a[0]) * f) * c}px,${(a[1] + (b[1] - a[1]) * f) * c}px,0) translate(-50%,-50%) rotate(${Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3}deg)`; if (u < pts.length - 1) raf = requestAnimationFrame(fr); else arrive(); };
          raf = requestAnimationFrame(fr); onClean(() => cancelAnimationFrame(raf)); };
        const arrive = () => { sfx.win(); const [x, y] = center(document.querySelector('.c5out')); sparks(x, y, 20); round++;
          if (round < TUB.length) later(board, 900); else { const rate = rateBy(used, 0, 2); finish('tb', rate); winBox(later, portraits.t, '¡Mensaje entregado!', rate, hints(used), 'El correo por tubos existió de verdad. París llegó a tener más de 400 kilómetros de tubos bajo sus calles, y el aire empujaba las cápsulas a unos 40 km por hora.', next, () => transition(run)); } };
        draw();
      };
      board();
    };
    intro(st, run);
  }

  /* =========================================================
     2. LA FOTO DEL ABUELO — each little piece of the photo becomes a sound; 0 dark, 1 grey, 2 light
     ========================================================= */
  const PHO = [
    { im: ['0220220', '2222222', '2222222', '0222220', '0022200', '0002000'], given: [2], f: 'Así viajaban las fotos de los periódicos: enrolladas en un cilindro y leídas línea a línea por teléfono. Cada una tardaba unos 6 minutos.', w: '¡Era un corazón!' },
    { im: ['1112111', '1112211', '1112221', '1110111', '0000000', '1000001', '2121212'], given: [2], f: 'En los años 20, una máquina cambiaba las fotos por cinco tonos de gris, los apuntaba en una cinta y así cruzaban el océano por cable en unas 3 horas.', w: '¡Era un barco de vela!' }
  ];
  const GREY = ['#2a2348', '#8f8ab0', '#fffaf0'], FREQ = [262, 523, 988], TN = ['oscuro', 'gris', 'claro'];
  const wave = row => { let d = 'M0 30'; [...row].forEach((c, i) => { const n = [1, 2, 4][c], w = 100 / n; for (let k = 0; k < n; k++) d += ` q ${w / 4} -${[22, 30, 40][c]} ${w / 2} 0 q ${w / 4} ${[22, 30, 40][c]} ${w / 2} 0`; }); return d; };
  function photoStep(next, st) {
    const L = PHO[st.i], C = L.im[0].length, R = L.im.length, three = st.i === 1;
    const run = () => {
      setScene('cellar'); setCast({}); duckMusic(.12); onClean(() => duckMusic(1)); const later = timers();
      const todo = L.im.map((_, i) => i).filter(i => !L.given.includes(i)); let k = 0, miss = 0, busy = true, row = [], plays = 0;
      setUI(hud(`La foto del abuelo ${st.i + 1}/2`, todo.length, 0));
      const play = playArea('c5pho');
      play.innerHTML = `<div class="c5pb"><div class="c5drum" id="pdr"><i></i></div><svg class="c5wave" id="pwv" viewBox="0 -14 ${C * 100} 88" preserveAspectRatio="none"><path/></svg><div class="c5grid" id="pgd" style="--c:${C};--r:${R}">${L.im.map((r, y) => [...r].map((v, x) => `<button data-x="${x}" data-y="${y}" aria-label="Fila ${y + 1}, cuadrito ${x + 1}"></button>`).join('')).join('')}</div></div>
        <div class="c5side">${msg('Escucha la fila')}<div class="c5key">${(three ? [2, 1, 0] : [2, 0]).map(v => `<button data-t="${v}" aria-label="Oír el tono ${TN[v]}"><i style="background:${GREY[v]}"></i>${['Grave', 'Medio', 'Agudo'][v]}</button>`).join('')}</div><div class="row"><button class="btn ghost sm" id="pre">Escuchar</button><button class="btn sm" id="pok" disabled>¡Fila lista!</button></div></div>`;
      const cells = y => [...play.querySelectorAll(`[data-y="${y}"]`)], pc = (b, v) => { b.style.background = v == null ? '' : GREY[v]; b.classList.toggle('un', v == null); };
      L.im.forEach((r, y) => cells(y).forEach((b, x) => pc(b, L.given.includes(y) ? +r[x] : null)));
      const sing = () => { busy = true; plays++; const y = todo[k], r = L.im[y], w = $('#pwv path'); $('#pok').disabled = true; $('#pre').disabled = true; w.setAttribute('d', wave(r)); const len = w.getTotalLength(); w.style.transition = 'none'; w.style.strokeDasharray = len; w.style.strokeDashoffset = len; w.getBoundingClientRect(); w.style.transition = `stroke-dashoffset ${C * .42}s linear`; w.style.strokeDashoffset = 0; $('#pdr').classList.add('on');
        [...r].forEach((v, x) => later(() => { tone(FREQ[v], .36, 'triangle', .26); $('#pdr').style.setProperty('--p', (x + .5) / C); cells(y)[x].classList.add('now'); later(() => cells(y)[x].classList.remove('now'), 340); }, 420 * x));
        later(() => { busy = false; $('#pdr').classList.remove('on'); $('#pre').disabled = false; $('#pok').disabled = row.includes(null); if (plays === 1) say(three ? 'Toca los cuadritos: agudo es claro, medio es gris y grave es oscuro.' : 'Toca los cuadritos: agudo es claro y grave es oscuro.'); }, 420 * C + 100); };
      const start = () => { busy = true; $('#pre').disabled = true; row = Array(C).fill(null); play.querySelectorAll('.c5grid button').forEach(b => { b.classList.toggle('cur', +b.dataset.y === todo[k]); b.tabIndex = +b.dataset.y === todo[k] ? 0 : -1; }); if (k) $('#c5m').textContent = 'Escucha la siguiente fila'; later(sing, 500); };
      $('#pgd').onclick = e => { const b = e.target.closest('button'); if (!b || busy || +b.dataset.y !== todo[k]) return; audio(); const x = +b.dataset.x, o = three ? [2, 1, 0] : [2, 0]; row[x] = row[x] == null ? 2 : o[(o.indexOf(row[x]) + 1) % o.length]; pc(b, row[x]); b.classList.remove('bad'); tone(FREQ[row[x]], .18, 'triangle', .16); $('#pok').disabled = row.includes(null); };
      play.querySelectorAll('.c5key button').forEach(b => b.onclick = () => { audio(); if (!busy) tone(FREQ[+b.dataset.t], .4, 'triangle', .24); });
      $('#pre').onclick = () => { if (!busy) { audio(); sing(); } };
      $('#pok').onclick = () => { if (busy || row.includes(null)) return; audio(); const y = todo[k], bad = row.map((v, x) => v === +L.im[y][x] ? -1 : x).filter(x => x >= 0);
        if (bad.length) { miss++; sfx.oops(); bad.forEach(x => cells(y)[x].classList.add('bad')); say(`Mira la onda: ${bad.length === 1 ? 'el cuadrito marcado' : 'los cuadritos marcados'} no coincide${bad.length === 1 ? '' : 'n'}. Más juntas las curvas, más claro.`); return; }
        sfx.star(); mark(k); k++; const [x, yy] = center(cells(y)[Math.floor(C / 2)]); sparks(x, yy, 12); if (k < todo.length) return start();
        busy = true; play.querySelectorAll('.cur').forEach(b => b.classList.remove('cur')); $('#pok').disabled = $('#pre').disabled = true; say(L.w); sfx.win(); const rate = rateBy(miss, 1, 3); finish('ft' + st.i, rate); const end = () => winBox(later, portraits.t, L.w, rate, fails(miss), L.f, next, () => transition(run), 100); if (three) later(() => detail(end), 1500); else later(end, 1100); };
      later(start, 300);
      /* the same photo with more and more rows */
      const detail = async end => { const src = await drawChar('telmo', ['body', 'wingL', 'wingR', 'head', 'eyes', 'front'], [110, 20, 340, 340]).catch(() => null); if (!src || !document.body.contains(play)) return end();
        play.innerHTML = `<canvas class="c5cv" id="pcv" width="420" height="420"></canvas><div class="c5side">${msg('Cuantas más filas, más detalle. ¡Prueba!')}<label class="c5rng"><b id="prn">7 filas</b><input type="range" id="prg" min="0" max="6" value="0" aria-label="Número de filas"></label><button class="btn" id="pgo">Continuar</button></div>`; speak('Cuantas más filas, más detalle. ¡Prueba!', 't');
        const small = document.createElement('canvas'), NR = [7, 12, 20, 32, 50, 80, 140]; const paint = () => { const n = NR[+$('#prg').value]; $('#prn').textContent = n + ' filas'; small.width = small.height = n; const a = small.getContext('2d'); a.imageSmoothingQuality = 'high'; a.fillStyle = '#e8e4f8'; a.fillRect(0, 0, n, n); a.drawImage(src, 0, 0, n, n); const d = a.getImageData(0, 0, n, n); for (let i = 0; i < d.data.length; i += 4) { const g = d.data[i] * .3 + d.data[i + 1] * .59 + d.data[i + 2] * .11; d.data[i] = d.data[i + 1] = d.data[i + 2] = g; } a.putImageData(d, 0, 0); const b = $('#pcv').getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(small, 0, 0, 420, 420); };
        paint(); $('#prg').oninput = () => { audio(); paint(); tone(300 + 90 * +$('#prg').value, .1, 'sine', .1); }; $('#pgo').onclick = () => { sfx.tap(); $('#pgo').disabled = true; end(); }; };
    };
    intro(st, run);
  }

  /* =========================================================
     3. EL FAX — counted squares
     ========================================================= */
  const FAX = [
    { im: ['X......X', 'XX....XX', 'XXXXXXXX', 'X.XXXX.X', 'XXXXXXXX', 'XXX..XXX', '.XXXXXX.', '..XXXX..'], w: '¡Es un gato!' },
    { im: ['..XXXX..', '.XX..XX.', 'XX....XX', 'XX....XX', '.XX..XX.', '..XXXX..', '...XX...', '...XXXX.', '...XX...', '...XXXX.'], w: '¡Es una llave!' }
  ];
  const runs = r => r.match(/X+|\.+/g).map(s => ({ b: s[0] === 'X', n: s.length }));
  const sumFor = n => { const t = Math.random(); if (n > 1 && t < .4) { const m = 2 + Math.floor(Math.random() * 4); return `${n * m} ÷ ${m}`; } if (t < .75) { const m = 3 + Math.floor(Math.random() * 9); return `${n + m} − ${m}`; } for (const m of [3, 2]) if (n % m === 0 && n > m) return `${m} × ${n / m}`; return `${n + 5} − 5`; };
  function faxStep(next, st) {
    const L = FAX[st.i], C = L.im[0].length, R = L.im.length;
    const run = () => {
      setScene('cellar'); setCast({}); const later = timers(); let miss = 0, over = false; const g = L.im.map(() => Array(C).fill(false)), ok = L.im.map(() => false);
      const RN = L.im.map(runs), clue = RN.map((r, y) => { const pick = st.i ? r.reduce((b, q, i) => q.n > r[b].n ? i : b, 0) : -1; return r.map((q, i) => `<span class="${q.b ? 'k' : ''}${i === pick ? ' op' : ''}">${i === pick ? sumFor(q.n) : q.n}</span>`).join(''); });
      setUI(hud(`El fax ${st.i + 1}/2`)); const play = playArea('c5fax' + (st.i ? ' big' : ''));
      play.innerHTML = `<div class="c5fx" id="fgd" style="--c:${C};--r:${R}">${L.im.map((r, y) => `<div class="c5cl" data-cy="${y}">${clue[y]}</div>${[...r].map((_, x) => `<b data-x="${x}" data-y="${y}" role="button" tabindex="0" aria-label="Fila ${y + 1}, cuadrito ${x + 1}"></b>`).join('')}`).join('')}</div><div class="c5side">${msg('Pinta las casillas negras. <span class="c5lg"><i></i>blancas <i class="k"></i>negras</span>')}<button class="btn sm" id="fok">Comprobar</button></div>`;
      speak('Cada fila dice cuántas casillas blancas y negras hay, en orden.', 't');
      const at = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b && b.matches('#fgd b') ? b : null; }; let val = null;
      const set = (b, v) => { const x = +b.dataset.x, y = +b.dataset.y; if (ok[y] || g[y][x] === v) return; g[y][x] = v; b.classList.toggle('k', v); tone(v ? 330 : 660, .06, 'triangle', .1); const c = play.querySelector(`[data-cy="${y}"]`); c.classList.remove('bad'); };
      const gd = $('#fgd'), dn = e => { if (over) return; const b = at(e); if (!b) return; audio(); val = !g[+b.dataset.y][+b.dataset.x]; set(b, val); }, mv = e => { if (val == null || over) return; const b = at(e); if (b) set(b, val); }, up = () => { val = null; };
      gd.addEventListener('pointerdown', dn); addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); onClean(() => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); });
      gd.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && e.target.matches('b') && !over) { e.preventDefault(); set(e.target, !g[+e.target.dataset.y][+e.target.dataset.x]); } };
      $('#fok').onclick = () => { if (over) return; audio(); let bad = 0, now = 0;
        L.im.forEach((r, y) => { if (ok[y]) return; const c = play.querySelector(`[data-cy="${y}"]`), fine = [...r].every((v, x) => (v === 'X') === g[y][x]); c.classList.toggle('bad', !fine && g[y].includes(true)); if (fine) { ok[y] = true; now++; c.classList.add('ok'); play.querySelectorAll(`b[data-y="${y}"]`).forEach(b => b.classList.add('ok')); } else if (g[y].includes(true)) bad++; });
        if (ok.every(Boolean)) { over = true; $('#fok').disabled = true; sfx.win(); gd.classList.add('done'); say(L.w); const [x, y] = center(gd); sparks(x, y, 36, undefined, 200); const n = RN.flat().length, rate = rateBy(miss, 1, 3); finish('fx' + st.i, rate);
          winBox(later, portraits.t, L.w, rate, fails(miss), st.i ? `Este dibujo tiene ${C * R} casillas, pero ha viajado con solo ${n} números. Contar repetidos ahorra datos: así lo hace el fax digital desde los años 80.` : 'El primer fax se patentó en 1843, ¡más de 30 años antes que el teléfono!', next, () => transition(run), 1500); return; }
        if (bad) { miss++; sfx.oops(); say('Las filas en rojo no cuadran. Cuenta de izquierda a derecha.'); } else if (now) { sfx.star(); say('¡Muy bien! Sigue con las que faltan.'); } else say('Pinta alguna fila y comprueba.'); };
    };
    intro(st, run);
  }

  /* =========================================================
     4. LOS CINCO FAROLES — binary sums
     ========================================================= */
  const ABC = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'], VAL = [16, 8, 4, 2, 1];
  const FAROL = '<svg viewBox="0 0 80 110"><path d="M28 14 C 28 2 52 2 52 14" stroke="#ffcf5c" stroke-width="5" fill="none"/><path d="M18 30 L 40 12 L 62 30 Z" fill="#6a4ad0" stroke="#231458" stroke-width="3.500" stroke-linejoin="round"/><rect class="gl" x="20" y="30" width="40" height="56" rx="8" stroke="#231458" stroke-width="3.500"/><path class="fl" d="M40 42 C 54 58 50 78 40 78 C 30 78 26 58 40 42 Z"/><path d="M40 30 V86" stroke="#231458" stroke-width="2" opacity=".35"/><rect x="14" y="84" width="52" height="14" rx="5" fill="#6a4ad0" stroke="#231458" stroke-width="3.500"/></svg>';
  function lampsStep(next, st) {
    const run = () => {
      setScene('cellar'); setCast({}); const later = timers(); const Q = [...'MAR'].map(l => ['r', l]).concat([...'LUZ'].map(l => ['w', l])); let k = 0, miss = 0, m1 = 0, busy = false, on = [];
      setUI(hud('Los cinco faroles', Q.length, 0)); const play = playArea('c5lam');
      play.innerHTML = `<div class="c5word" id="lwd"></div><div class="c5lamps" id="lmp">${VAL.map((v, i) => `<button data-i="${i}" aria-label="Farol de ${v}">${FAROL}<b>${v}</b><i>0</i></button>`).join('')}</div><div class="c5side">${msg('')}<div class="c5abc" id="labc">${ABC.map((l, i) => `<button data-l="${l}"><b>${l}</b><small>${i + 1}</small></button>`).join('')}</div><button class="btn sm" id="lok">Enviar</button></div>`;
      const show = () => play.querySelectorAll('#lmp button').forEach((b, i) => { b.classList.toggle('on', !!on[i]); b.querySelector('i').textContent = on[i] ? 1 : 0; b.setAttribute('aria-pressed', !!on[i]); });
      const bits = n => VAL.map(v => !!(n & v)), num = l => ABC.indexOf(l) + 1, sum = () => VAL.reduce((a, v, i) => a + (on[i] ? v : 0), 0), parts = n => VAL.filter(v => n & v).join(' + ');
      const word = () => { const w = k < 3 ? 'MAR' : 'LUZ', j = k % 3; $('#lwd').innerHTML = `<small>${k < 3 ? 'Mensaje que llega' : 'Tu respuesta'}</small>` + [...w].map((l, i) => `<span class="${i === j && k < 6 ? 'cur' : ''} ${i < j || k >= 6 ? 'ok' : ''}">${i < j || k >= 3 ? l : '?'}</span>`).join(''); };
      const ask = () => { busy = false; m1 = 0; const [t, l] = Q[k], rd = t === 'r'; on = rd ? bits(num(l)) : bits(0); show(); word(); play.classList.toggle('rd', rd); play.querySelectorAll('#labc button').forEach(b => { b.classList.toggle('tg', !rd && b.dataset.l === l); b.classList.remove('no'); b.disabled = !rd && b.dataset.l !== l; }); $('#lok').hidden = rd;
        const T = rd ? (k ? 'Suma los faroles encendidos y toca la letra.' : 'Suma los faroles encendidos. ¿Qué letra tiene ese número?') : `Enciende faroles que sumen ${num(l)} para enviar la ${l}.`; if (k === 0 || k === 3) say(T); else $('#c5m').innerHTML = T; };
      const good = () => { busy = true; mark(k); sfx.star(); const [x, y] = center($('#lmp')); sparks(x, y, 16); const n = num(Q[k][1]); $('#c5m').innerHTML = `${parts(n)}${/\+/.test(parts(n)) ? ` = ${n}` : ''}. ¡Es la <b>${Q[k][1]}</b>!`; k++; if (k >= 6) word();
        later(() => { if (k < 6) return ask(); sfx.win(); const rate = rateBy(miss, 1, 3); finish('fr', rate); winBox(later, portraits.t, 'El mensaje dice: MAR', rate, fails(miss), 'Con cinco ceros o unos se pueden formar 32 señales distintas. Un código así, el de Baudot, ya enviaba letras por telégrafo en el siglo XIX. ¡De ahí vienen los ceros y unos de hoy!', next, () => transition(run), 300); }, 1500); };
      play.querySelectorAll('#labc button').forEach(b => b.onclick = () => { if (busy || Q[k][0] !== 'r') return; audio(); if (b.dataset.l === Q[k][1]) return good(); miss++; m1++; b.classList.add('no'); sfx.oops(); say(m1 > 1 ? `Suma ${parts(num(Q[k][1]))} y busca ese número.` : `La ${b.dataset.l} es el ${num(b.dataset.l)}. Suma otra vez solo los encendidos.`); });
      play.querySelectorAll('#lmp button').forEach(b => b.onclick = () => { if (busy || Q[k][0] !== 'w') return; audio(); const i = +b.dataset.i; on[i] = !on[i]; tone(on[i] ? 784 : 392, .15, 'triangle', .16); show(); });
      $('#lok').onclick = () => { if (busy) return; audio(); const n = num(Q[k][1]), s = sum(); if (s === n) return good(); miss++; m1++; sfx.oops(); say(m1 > 1 ? `Empieza por el farol más grande que quepa en ${n}: el ${VAL.find(v => v <= n)}.` : `Tus faroles suman ${s} y buscamos ${n}. ${s < n ? `Te faltan ${n - s}.` : `Te sobran ${s - n}.`}`); };
      ask();
    };
    intro(st, run);
  }

  /* =========================================================
     5. EL HILO DE LUZ — total internal reflection inside a glass thread
     Traced in a 900x420 space; on tall screens it is drawn turned, so the thread goes down.
     ========================================================= */
  const HW = 46, X0 = 60, X1 = 840, GMAX = 33;
  const FIB = [
    [{ y: () => 0, a: 21, at: [.3, .78] }, { y: () => 0, a: 12, at: [.42, .9] }, { y: () => 0, a: 30, at: [.22, .5, .86] }],
    [{ y: t => 74 * (1 - Math.cos(t * Math.PI)) - 74, a: 18, at: [.35, .8] }, { y: t => 40 * Math.cos(t * 2 * Math.PI) - 20, a: 24, at: [.35, .8] }, { y: t => 20 * Math.cos(t * 3 * Math.PI), a: 15, at: [.3, .62, .9] }]
  ];
  const ANG = Array.from({ length: 18 }, (_, i) => 6 + i * 3);
  function fibre(F) {
    const N = 240, mid = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return [X0 + (X1 - X0) * t, 210 + F.y(t)]; });
    const nrm = mid.map((p, i) => { const a = mid[Math.max(0, i - 1)], b = mid[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    return { mid, up: mid.map((p, i) => [p[0] - nrm[i][0] * HW, p[1] - nrm[i][1] * HW]), dn: mid.map((p, i) => [p[0] + nrm[i][0] * HW, p[1] + nrm[i][1] * HW]) };
  }
  function shoot(G, deg) {
    let [x, y] = G.mid[0], a = -deg * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a); const pts = [[x, y]]; let bounces = 0;
    for (let k = 0; k < 80; k++) {
      let best = null; for (const w of [G.up, G.dn]) for (let i = 0; i < w.length - 1; i++) { const [ax, ay] = w[i], ex = w[i + 1][0] - ax, ey = w[i + 1][1] - ay, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue; const t = ((ax - x) * ey - (ay - y) * ex) / den, u = ((ax - x) * dy - (ay - y) * dx) / den; if (t > .01 && u >= -1e-6 && u <= 1 + 1e-6 && (!best || t < best.t)) best = { t, ex, ey }; }
      const E = G.mid[G.mid.length - 1], te = dx > 0 ? (E[0] - x) / dx : 1e9; if (!best || te < best.t) { pts.push([x + dx * te, y + dy * te]); return { pts, ok: dx > 0, bounces }; }
      x += dx * best.t; y += dy * best.t; pts.push([x, y]); const l = Math.hypot(best.ex, best.ey), tx = best.ex / l, ty = best.ey / l, dot = dx * tx + dy * ty, g = Math.acos(Math.min(1, Math.abs(dot))) * 180 / Math.PI;
      if (g > GMAX) { pts.push([x + dx * 130, y + dy * 130]); return { pts, ok: false, bounces, g }; }
      dx = 2 * dot * tx - dx; dy = 2 * dot * ty - dy; bounces++;
    } return { pts, ok: false, bounces };
  }
  const along = (pts, f) => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let d = L.reduce((a, b) => a + b, 0) * f; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const u = d / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= L[i]; } return pts[pts.length - 1]; };
  const touches = (pts, [px, py]) => pts.slice(1).some((b, i) => { const a = pts[i], vx = b[0] - a[0], vy = b[1] - a[1], u = Math.max(0, Math.min(1, ((px - a[0]) * vx + (py - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(a[0] + vx * u - px, a[1] + vy * u - py) < 11; });
  const fibRound = F => { const G = fibre(F), sol = shoot(G, F.a), pearls = F.at.map(f => along(sol.pts, f)), good = d => { const r = shoot(G, d); return r.ok && pearls.every(p => touches(r.pts, p)); }; return { G, pearls, good, sols: ANG.filter(good) }; };
  function fibreStep(next, st) {
    const run = () => {
      setScene('deep'); setCast({}); const later = timers(); let round = 0, miss = 0; const rs = FIB[st.i].map(fibRound);
      const play = playArea('c5fib');
      const board = () => {
        const { G, pearls, good, sols } = rs[round], F = FIB[st.i][round]; let i = Math.floor(ANG.length * .72), busy = false, m1 = 0, raf = 0;
        const P = a => a.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '), glass = P(G.up) + ' ' + P([...G.dn].reverse()).replace('M', 'L') + ' Z', end = G.mid[G.mid.length - 1];
        setUI(hud(`El hilo de luz ${st.i + 1}/2`, 3, round));
        play.innerHTML = `<svg class="c5fsv" id="fsv"><g id="fgr"><path d="${glass}" fill="none" stroke="#0e2a68" stroke-width="26" stroke-linejoin="round" opacity=".55"/><path d="${glass}" fill="#bfeaff" fill-opacity=".26" stroke="#e6faff" stroke-width="5" stroke-linejoin="round"/><path d="${P(G.up.map(p => [p[0], p[1] + 12]))}" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/><path id="faim" fill="none" stroke="#ffe27a" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/><path id="fgl" fill="none" stroke="#ffe27a" stroke-width="18" stroke-linejoin="round" stroke-linecap="round" opacity=".35"/><path id="fbm" fill="none" stroke="#fffbe0" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>${pearls.map(p => `<g class="c5pl" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="18" fill="#fff" stroke="#c0428c" stroke-width="5"/><circle cx="-5" cy="-6" r="5" fill="#f0d8ff"/></g>`).join('')}<circle cx="${X0 - 14}" cy="${G.mid[0][1]}" r="25" fill="#ffd86b" stroke="#8a4c1c" stroke-width="5"/><circle cx="${X0 - 18}" cy="${G.mid[0][1] - 6}" r="8" fill="#fffbe0"/><g id="fen" transform="translate(${end[0] + 20} ${end[1]})"><circle r="27" fill="#2a1a70" stroke="#c9a6ff" stroke-width="6"/><circle class="c" r="13" fill="#8f86c8"/></g></g></svg>
          <div class="c5side">${msg(round || st.i ? 'Toca las perlas con la luz y llega al final' : 'Cambia el ángulo. La luz debe tocar las perlas y llegar al final.')}<div class="c5ang"><button class="nk" id="fmn" aria-label="Menos ángulo">−</button><b id="fdg"></b><button class="nk" id="fpl" aria-label="Más ángulo">+</button></div><button class="btn" id="fgo">Encender</button></div>`;
        if (!round && !st.i) speak('Cambia el ángulo. La luz debe tocar las perlas y llegar al final.', 'm');
        const sv = $('#fsv'), lay = () => { const p = portraitMode(); sv.setAttribute('viewBox', p ? '20 0 380 900' : '0 20 900 380'); sv.classList.toggle('tall', p); $('#fgr').setAttribute('transform', p ? 'matrix(0 1 1 0 0 0)' : ''); }; lay(); addEventListener('resize', lay); onClean(() => { removeEventListener('resize', lay); cancelAnimationFrame(raf); });
        const aim = () => { const a = shoot(G, ANG[i]).pts; $('#faim').setAttribute('d', P(a.slice(0, 2))); $('#fdg').textContent = ANG[i] + '°'; $('#fmn').disabled = i === 0; $('#fpl').disabled = i === ANG.length - 1; };
        const clear = () => { cancelAnimationFrame(raf); $('#fbm').setAttribute('d', ''); $('#fgl').setAttribute('d', ''); play.querySelectorAll('.c5pl').forEach(e => e.classList.remove('on')); $('#fen').classList.remove('on'); };
        const step = d => { if (busy) return; audio(); const j = Math.max(0, Math.min(ANG.length - 1, i + d)); if (j !== i) { i = j; tone(500 + i * 25, .06, 'triangle', .08); clear(); aim(); } };
        $('#fmn').onclick = () => step(-1); $('#fpl').onclick = () => step(1);
        const kd = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') step(1); if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') step(-1); }; document.addEventListener('keydown', kd); onClean(() => document.removeEventListener('keydown', kd));
        const drag = e => { if (busy || (e.type === 'pointermove' && !e.buttons)) return; const m = $('#fgr').getScreenCTM(); if (!m) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), dx = q.x - G.mid[0][0], dy = Math.abs(q.y - G.mid[0][1]); if (dx < 12 || dx > 330) return; const d = Math.atan2(dy, dx) * 180 / Math.PI, j = ANG.reduce((b, v, n) => Math.abs(v - d) < Math.abs(ANG[b] - d) ? n : b, 0); step(j - i); };
        sv.onpointerdown = drag; sv.onpointermove = drag;
        $('#fgo').onclick = () => { if (busy) return; audio(); busy = true; $('#fgo').disabled = true; clear(); $('#faim').setAttribute('d', ''); const r = shoot(G, ANG[i]), hit = good(ANG[i]), t0 = performance.now(), D = 1500, len = r.pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - r.pts[k][0], p[1] - r.pts[k][1]), 0); let nb = 0;
          const fr = now => { const f = Math.max(0, Math.min(1, (now - t0) / D)); let d = len * f, out = [r.pts[0]]; for (let k = 0; k < r.pts.length - 1; k++) { const a = r.pts[k], b = r.pts[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d >= l) { out.push(b); d -= l; } else { out.push([a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]); break; } }
            if (out.length - 2 > nb && nb < r.bounces) { nb++; tone(700 + nb * 40, .08, 'sine', .1); } $('#fbm').setAttribute('d', P(out)); $('#fgl').setAttribute('d', P(out)); play.querySelectorAll('.c5pl').forEach((e, n) => { if (touches(out, pearls[n])) e.classList.add('on'); }); if (f < 1) raf = requestAnimationFrame(fr); else done(); };
          const done = () => { if (hit) { $('#fen').classList.add('on'); sfx.win(); mark(round); say(`¡La luz ha rebotado ${plural(r.bounces, 'vez', 'veces')}!`, 'm'); const [x, y] = center($('#fen')); sparks(x, y, 24); round++; later(() => { if (round < 3) return board(); const rate = rateBy(miss, 3, 7); finish('hl' + st.i, rate); winBox(later, portraits.m, st.i ? '¡El hilo de luz brilla entero!' : '¡La luz llega a su destino!', rate, miss ? plural(miss, 'intento extra', 'intentos extra') : '¡Todo a la primera!', st.i ? 'En 1988 se estrenó el primer cable de fibra óptica que cruzó el Atlántico. En las fibras más finas la luz no hace tanto zigzag: va casi recta, guiada por el vidrio.' : 'La fibra óptica es un hilo de vidrio. Si la luz roza la pared con poco ángulo, no puede salir y rebota dentro. Encender y apagar esa luz muy rápido envía unos y ceros.', next, () => transition(run), 200); }, 1700); return; }
            miss++; m1++; sfx.oops(); busy = false; $('#fgo').disabled = false; aim(); const s = sols[0]; say(!r.ok ? 'La luz ha chocado muy de frente y se ha escapado. Prueba con menos ángulo.' : m1 > 2 ? `Casi. Prueba cerca de ${s} grados.` : `Ha llegado, pero le falta alguna perla. Prueba con ${ANG[i] < s ? 'más' : 'menos'} ángulo.`, 'm'); };
          raf = requestAnimationFrame(fr); };
        aim();
      };
      board();
    };
    intro(st, run);
  }

  /* =========================================================
     6. ¿QUIÉN LO ENVÍA? — s: safe, b: suspicious, a: talk to an adult. Asking an adult is never a mistake.
     [text] marks the parts that can be tapped; * marks the clue
     ========================================================= */
  const MAIL = [
    { who: 'Marea', pic: 'm', k: 's', t: ['¡Hola! ¿Jugamos mañana?', 'Que venga también {d}.'], why: 'La conoces y no te pide ningún secreto.' },
    { who: 'Profesora 0livia', pic: null, k: 'b', t: ['Hola, soy tu profesora.', '*Dime tu contraseña.', 'Es para arreglar la red.'], why: 'Nadie de confianza te pide la contraseña. Además, ese nombre lleva un cero en vez de una O.' },
    { who: 'Súper Premios', pic: null, k: 'b', t: ['¡Has ganado mil gemas!', '*Pulsa ya o las pierdes.', 'Hay para toda la Academia.'], why: 'Los engaños meten prisa para que no pienses.' },
    { who: 'Telmo', pic: 't', k: 's', t: ['Ya tenemos clave nueva.', 'No la escribo aquí: te la digo en persona.'], why: 'Muy bien hecho: las claves no se mandan por mensaje.' },
    { who: 'Canela', pic: 'fox', k: 'a', t: ['Alguien se burla de mí en los mensajes.', 'Estoy triste y no sé qué hacer.'], why: 'Si alguien lo pasa mal, lo mejor es contárselo a un adulto de confianza.' },
    { who: 'Amigo secreto', pic: null, k: 'b', t: ['¡Hola! Quiero conocerte.', 'Mándame una foto tuya.', '*No se lo cuentes a nadie.'], why: 'Si te piden guardar un secreto así, cuéntaselo enseguida a un adulto.' }
  ];
  const ANON = '<svg viewBox="0 0 100 100"><circle cx="50" cy="38" r="20" fill="#b9a8ec"/><path d="M14 92 C 16 62 84 62 86 92 Z" fill="#b9a8ec"/><path d="M43 33 C 43 24 57 24 57 33 C 57 39 50 38 50 45" stroke="#2a1a6a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="52" r="3" fill="#2a1a6a"/></svg>';
  function trustStep(next, st) {
    const run = () => {
      setScene('academy'); setCast({}); const later = timers(); let k = 0, miss = 0, phase = 0; setUI(hud('¿Quién lo envía?', MAIL.length, 0)); const play = playArea('c5mail');
      const ask = () => { const M = MAIL[k]; phase = 0; const T = M.t.map(t => esc(t.replace('*', '').replace('{d}', S.d)));
        play.innerHTML = `<div class="c5mc glass pop"><div class="c5mh"><span class="por">${M.pic ? portraits[M.pic] : ANON}</span><div><small>De</small><b>${esc(M.who)}</b></div></div><div class="c5mt">${T.map((t, i) => `<button data-i="${i}" disabled>${t}</button>`).join('')}</div></div><div class="c5side">${msg('¿Qué haces con este mensaje?')}<div class="c5ch" id="mch"><button class="btn sm" data-a="s">Me fío</button><button class="btn sm" data-a="b">Es sospechoso</button><button class="btn sm" data-a="a">Se lo cuento a un adulto</button></div></div>`;
        speak(`Mensaje de ${M.who.replace('0l', 'cero l')}. ${T.join(' ')}`, 'o');
        play.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (phase) return; audio(); const a = b.dataset.a;
          if (a === M.k || a === 'a') { if (M.k === 'b') return clue(a); return ok(a === 'a' && M.k === 's' ? 'Preguntar siempre está bien. ' : ''); }
          miss++; b.disabled = true; sfx.oops(); say(M.k === 's' ? 'Fíjate en quién lo envía. ¿Te pide algo raro?' : M.k === 'b' ? 'Lee despacio. ¿Pide secretos o mete prisa?' : 'No es un engaño. ¿Quién puede ayudar?', 'o'); }); };
      const clue = a => { phase = 1; sfx.star(); $('#mch').hidden = true; say((a === 'a' ? 'Buena idea: contarlo siempre ayuda. ' : '¡Bien visto! ') + '¿Qué frase te da la pista más clara? Tócala.', 'o'); const M = MAIL[k];
        play.querySelectorAll('.c5mt button').forEach(b => { b.disabled = false; b.classList.add('q'); b.onclick = () => { if (phase !== 1) return; audio(); if (M.t[+b.dataset.i][0] === '*') { b.classList.add('hit'); ok(''); } else { miss++; b.disabled = true; sfx.oops(); say('Hay otra frase más peligrosa. ¿Cuál es?', 'o'); } }; }); };
      const ok = pre => { phase = 2; mark(k); sfx.star(); const M = MAIL[k]; say(pre + M.why, 'o'); play.querySelectorAll('.c5mt button').forEach(b => { b.disabled = true; }); const c = $('#mch'); c.hidden = false; c.innerHTML = '<button class="btn" id="mnx">Siguiente</button>'; $('#mnx').onclick = () => { sfx.tap(); k++; if (k < MAIL.length) return ask(); $('#mnx').disabled = true; const rate = rateBy(miss, 1, 3); finish('qe', rate); sfx.win(); winBox(later, portraits.o, '¡Nadie te engaña!', rate, fails(miss), 'Una contraseña es como un cepillo de dientes: no se presta a las amistades. Y si un mensaje te preocupa, cuéntaselo a tu familia. En España también ayudan gratis en el teléfono 017.', next, () => transition(run), 200); }; };
      ask();
    };
    intro(st, run);
  }

  /* =========================================================
     7. EL GRAN ARREGLO — every row and column must hold an even number of ones
     ========================================================= */
  const PASS = [['1234', 'Es la primera que probaría cualquiera.'], ['{d}', 'Todo el mundo sabe cómo se llama tu dragón.'], ['Luna7-Pato-Tren-Nieve', '']];
  function repairStep(next, st) {
    const run = () => {
      setScene('cellar'); setCast({}); const later = timers(); const NS = [4, 5, 6, 6]; let round = 0, miss = 0; const play = playArea('c5par');
      const board = () => { const N = NS[round]; let busy = false, m1 = 0; const g = Array.from({ length: N }, () => Array(N).fill(0));
        for (let y = 0; y < N - 1; y++) { for (let x = 0; x < N - 1; x++) g[y][x] = Math.random() < .5 ? 1 : 0; g[y][N - 1] = g[y].reduce((a, b) => a + b, 0) % 2; } for (let x = 0; x < N; x++) g[N - 1][x] = g.slice(0, N - 1).reduce((a, r) => a + r[x], 0) % 2;
        const bx = Math.floor(Math.random() * N), by = Math.floor(Math.random() * N); g[by][bx] ^= 1; const row = y => g[y].reduce((a, b) => a + b, 0), col = x => g.reduce((a, r) => a + r[x], 0);
        setUI(hud('El gran arreglo', NS.length + 1, round));
        play.innerHTML = `<div class="c5pg" id="pgr" style="--c:${N}">${g.map((r, y) => r.map((v, x) => `<button class="${v ? 'on' : ''}" data-x="${x}" data-y="${y}" aria-label="Fila ${y + 1}, columna ${x + 1}: ${v}">${v}</button>`).join('')).join('')}</div><div class="c5side">${msg(round ? 'Busca la fila y la columna impares. Toca donde se cruzan.' : 'Cuenta los unos. Una fila y una columna tienen un número impar: toca el cuadrito donde se cruzan.')}</div>`;
        if (!round) speak('Cuenta los unos. Una fila y una columna tienen un número impar. Toca el cuadrito donde se cruzan.', 't');
        play.querySelectorAll('#pgr button').forEach(b => b.onclick = () => { if (busy) return; audio(); const x = +b.dataset.x, y = +b.dataset.y;
          if (x === bx && y === by) { busy = true; g[y][x] ^= 1; b.textContent = g[y][x]; b.classList.toggle('on', !!g[y][x]); b.classList.add('fix'); mark(round); sfx.star(); const [cx, cy] = center(b); sparks(cx, cy, 20); say('¡Arreglado! Ahora todo es par.'); play.querySelectorAll('.odd').forEach(e => e.classList.remove('odd')); round++; later(round < NS.length ? board : lock, 1500); return; }
          miss++; m1++; sfx.oops(); b.classList.add('no'); later(() => b.classList.remove('no'), 500); const r = row(y), c = col(x), un = n => plural(n, 'uno', 'unos');
          if (m1 > 2) { play.querySelectorAll(`[data-y="${by}"]`).forEach(e => e.classList.add('odd')); say(`Te ayudo: la fila impar es la ${by + 1}. Ahora busca la columna.`); }
          else say(r % 2 === 0 ? `Esa fila tiene ${un(r)}: es par, está bien. Busca una impar.` : `¡La fila es esa! Pero esa columna tiene ${un(c)}, que es par.`); }); };
      const lock = () => { let done = false; play.innerHTML = `<div class="c5side c5lock">${msg('Último paso: elige una contraseña nueva y segura.')}${shuffle([0, 1, 2]).map(i => `<button class="btn ghost" data-p="${i}">${esc(PASS[i][0].replace('{d}', S.d))}</button>`).join('')}</div>`; speak('Último paso: elige una contraseña nueva y segura.', 't');
        play.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (done) return; audio(); const i = +b.dataset.p; if (i < 2) { miss++; b.disabled = true; sfx.oops(); say(PASS[i][1] + ' Busca una más larga.'); return; }
          done = true; mark(NS.length); sfx.win(); b.classList.add('c5hit'); say('¡Larga y difícil de adivinar! Y no se la digas a tus amistades.'); const [x, y] = center(b); sparks(x, y, 40, undefined, 180); const rate = rateBy(miss, 2, 5); finish('ga', rate); winBox(later, portraits.t, '¡La red está arreglada!', rate, fails(miss), 'Los ordenadores usan trucos parecidos para descubrir errores. Los códigos QR van más allá: muchas veces se pueden leer aunque estén un poco manchados.', next, () => transition(run), 2200); }); };
      board();
    };
    intro(st, run);
  }

  /* ---------- end ---------- */
  const KEYS = ['tb', 'ft0', 'ft1', 'fx0', 'fx1', 'fr', 'hl0', 'hl1', 'qe', 'ga'];
  function endStep5(next, st, restart) {
    setScene('academy'); cast5({ telmo: true, peng: true, bruma: true }); sfx.win(); const got = KEYS.reduce((a, k) => a + (S.best[k] || 0), 0);
    setUI(`<div class="glass panel end pop"><h2>¡Capítulo 5 completado!</h2><p>Los mensajes de la Academia vuelven a llegar a su sitio, desde los tubos de aire hasta el hilo de luz.</p>
    <div class="chip big"><span class="mstar">${STAR}</span>${got} de ${KEYS.length * 3} estrellas</div><div class="fact c5rt"><b>Reto de Telmo, sin pantalla</b>Dibuja algo en papel cuadriculado. Dicta los cuadritos a alguien de casa: 0 es blanco y 1 es negro. ¿Le sale el mismo dibujo?</div><div class="row"><button class="btn" id="home">Inicio</button><button class="btn ghost" id="again">Repetir el capítulo 5</button></div></div>`);
    speak('¡Capítulo completado! Reto de Telmo: dibuja algo en papel cuadriculado y dicta los cuadritos a alguien de casa. Cero es blanco y uno es negro.', 't');
    $('#again').onclick = () => { sfx.tap(); restart(); }; $('#home').onclick = () => { sfx.tap(); X.home(); };
  }

  /* ---------- story ---------- */
  const T = { telmo: true };
  const steps = [
    { t: 'dlg', sc: 'academy', with: { olivia: true, peng: true }, l: [['x', 'En la Academia, los mensajes llegan revueltos.'], ['o', 'He pedido un té y me han traído un tambor.'], ['peng', 'Creo que es por mi culpa...'], ['peng', 'Alguien dijo que era Olivia y le di la contraseña.'], ['o', 'Gracias por contarlo, Copito. Así podemos arreglarlo.'], ['o', '{n}, baja al sótano. ¡Telmo sabe qué hacer!']] },
    { t: 'dlg', sc: 'cellar', with: T, l: [['t', '¡Hola! Soy Telmo, telegrafista de toda la vida.'], ['t', 'Aquí guardo las máquinas de mensajes antiguas.'], ['p', '¿Cómo se mandaban antes los mensajes?'], ['t', 'Unos, ¡con aire! Prueba estos tubos.']] },
    { t: 'tubes' },
    { t: 'dlg', sc: 'cellar', with: { telmo: true, enredo: true }, l: [['e', '¡Ji, ji! ¡Me encantan los líos!'], ['p', '¿Has sido tú?'], ['e', '¡Sí! Soy Enredo, y vuestra red es un nudo.'], ['t', 'Tranquilidad. La arreglaremos máquina a máquina.']] },
    { t: 'photo', i: 0, intro: [['t', 'Con esta máquina se enviaban fotos por cable.'], ['t', 'Lee la foto fila a fila y la convierte en sonido.']] },
    { t: 'photo', i: 1, intro: [['t', '¡Qué buen oído! Ahora añadimos el gris.']] },
    { t: 'fax', i: 0, intro: [['t', 'El fax también lee fila a fila.'], ['t', 'Este cuenta las casillas iguales que van seguidas.']] },
    { t: 'fax', i: 1, intro: [['e', '¡He cambiado los números por cuentas!'], ['p', 'Pues las resolveremos.']], with: { telmo: true, enredo: true } },
    { t: 'lamps', intro: [['t', 'Llega un mensaje con faroles.'], ['t', 'Encendido es 1. Apagado es 0.']] },
    { t: 'dlg', sc: 'cellar', with: T, l: [['p', '¡El mensaje dice MAR!'], ['t', 'Allí está el invento más nuevo: el hilo de luz.']] },
    { t: 'dlg', sc: 'sea', with: { marea: true }, l: [['m', '¡Hola, {n}! El hilo de luz pasa por aquí abajo.'], ['m', 'Enredo ha movido la lámpara y no llega la luz.'], ['p', '¡Vamos, {d}, al fondo del mar!']] },
    { t: 'fibre', i: 0 },
    { t: 'fibre', i: 1, sc: 'sea', with: { marea: true }, intro: [['m', 'Ahora el hilo hace curvas. ¡Busca bien el ángulo!']] },
    { t: 'dlg', sc: 'academy', with: { olivia: true, peng: true }, l: [['o', '¡Ya vuelven a llegar los mensajes!'], ['peng', 'Pero algunos son muy raros...'], ['o', 'Vamos a leerlos con calma. No hay prisa.']] },
    { t: 'trust' },
    { t: 'dlg', sc: 'cellar', with: { telmo: true, enredo: true, bruma: true }, l: [['e', '¡No! ¡Me estáis desenredando!'], ['e', 'Pues he cambiado un cuadrito en cada mensaje.'], ['c', 'Yo te ayudo a buscarlos, {n}.'], ['t', 'Contad los unos: siempre deben ser pares.']] },
    { t: 'repair' },
    { t: 'dlg', sc: 'cellar', with: { telmo: true, enredo: true }, l: [['e', '¡Oh! Con la clave nueva ya no puedo entrar.'], ['t', 'Aquí hay una caja de cables para desenredar.'], ['e', '¿Un lío solo para mí? ¡Me la llevo!'], ['p', '¡Red arreglada!']] },
    { t: 'dlg', sc: 'academy', with: { olivia: true, peng: true, telmo: true }, l: [['peng', 'La próxima vez preguntaré primero.'], ['o', 'Y si pasa algo, lo cuentas, como hoy.'], ['t', 'Las máquinas cambian. Las ganas de hablar, no.']] },
    { t: 'end5' }
  ];
  const titles = ['Mensajes revueltos', 'El sótano de Telmo', 'Los tubos de aire', 'Un duende en la red', 'La foto del abuelo', 'La foto del abuelo', 'El fax', 'El fax', 'Los cinco faroles', 'Un mensaje misterioso', 'El hilo de luz', 'El hilo de luz', 'El hilo de luz', 'Mensajes raros', '¿Quién lo envía?', 'El gran arreglo', 'El gran arreglo', 'Adiós, líos', 'Todo en su sitio', 'Final del capítulo'];
  const handlers = { tubes: tubesStep, photo: photoStep, fax: faxStep, lamps: lampsStep, fibre: fibreStep, trust: trustStep, repair: repairStep, end5: endStep5 };
  return { steps, titles, handlers, dlgScene, KEYS, data: { TUB, PHO, FAX, FIB, fibRound, MAIL } };
}
