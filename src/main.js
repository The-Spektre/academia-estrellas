import { girlSVG, dragonSVG, olivia, bunny, fox, penguin, bruma, brisa, marea, DRG, LOOKC, ACC, egg, ANIMAL, portrait, STAR, AV, defaultAv } from './art.js';
import { academyBg, lakeBg, valleyBg, flightBg, forestBg, mountainBg, seaBg, deepBg, VALLEY_REGIONS } from './bg.js';
import { makeCh2 } from './ch2.js';
import { makeCh3 } from './ch3.js';
import { makeCh4 } from './ch4.js';
import { S, save, $, esc, fill, addStars, audio, startMusic, toggleMusic, duckMusic, sfx, tone, dialog, modal, toast, starsRow, portraits, setOnSpeak, speak, stopVoice, toggleVoice, voiceOn, voiceAvail, totalStars, cloudOn, exportCode, importCode, initCloud } from './ui.js';

if (!S.av) S.av = defaultAv();
const W = () => innerWidth, H = () => innerHeight, portraitMode = () => innerWidth / innerHeight < .8;
const scene = $('#scene'), ui = $('#ui');
const setUI = h => { ui.innerHTML = h; };
let cleanup = [];
const onClean = f => cleanup.push(f);
function clearScene() { cleanup.forEach(f => { try { f(); } catch (e) { } }); cleanup = []; }

/* ---------- portraits ---------- */
function refreshPortraits() { Object.assign(portraits, { p: portrait('g', S.av), d: portrait('d'), o: portrait('o'), b: portrait('b'), x: portrait('x'), bunny: portrait('bunny'), fox: portrait('fox'), peng: portrait('peng'), k: portrait('k'), m: portrait('m') }); }
refreshPortraits();

/* ---------- particles ---------- */
const COLS = ['#ffd86b', '#fff6c8', '#8fd3ff', '#ff9ccf', '#c9a6ff'];
export function sparks(x, y, n = 16, cols = COLS, spread = 90, size = 8) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'spark'; const a = Math.random() * 6.28, r = spread * (.35 + Math.random() * .75), c = cols[i % cols.length];
    s.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${c};color:${c};--x:${(Math.cos(a) * r).toFixed(0)}px;--y:${(Math.sin(a) * r - spread * .25).toFixed(0)}px;animation-duration:${(.7 + Math.random() * .5).toFixed(2)}s`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 1300);
  }
}
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- actors ---------- */
function actor(svg, cls) { const d = document.createElement('div'); d.className = 'actor ' + cls; d.innerHTML = svg; $('#actors').appendChild(d); return d; }
function place(el, x, bottom, h, w = h) { el.style.left = (x - w / 2) + 'px'; el.style.bottom = bottom + 'px'; el.style.height = h + 'px'; el.style.width = w + 'px'; }
function blinkLoop() {
  const iv = setInterval(() => { document.querySelectorAll('.blink').forEach(el => { if (Math.random() < .35) { el.classList.add('shut'); setTimeout(() => el.classList.remove('shut'), 120); } }); }, 1400);
  onClean(() => clearInterval(iv));
}
function castWand(girlEl) {
  const a = girlEl.querySelector('.g-arm'); if (!a) return; a.classList.remove('cast'); void a.getBoundingClientRect(); a.classList.add('cast');
  setTimeout(() => { const r = girlEl.getBoundingClientRect(); sparks(r.left + r.width * .86, r.top + r.height * .5, 18); [1047, 1319, 1568].forEach((f, i) => tone(f, .5, 'sine', .06, i * .06)); }, 250);
}
function hop(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }

/* ---------- scene setup ---------- */
function setScene(kind) {
  clearScene();
  const bg = kind === 'academy' ? academyBg() : kind === 'lake' ? lakeBg() : kind === 'valley' ? valleyBg() : kind === 'flight' ? flightBg() : kind === 'forest' ? forestBg() : kind === 'mountain' ? mountainBg() : kind === 'sea' ? seaBg() : kind === 'deep' ? deepBg() : academyBg();
  scene.className = 'scene-' + kind; scene.innerHTML = bg + '<div id="actors"></div><div id="play"></div>';
  if (kind === 'academy') { const f = scene.querySelector('#flies'); if (f) f.innerHTML = fliesHTML(); }
  const lw = [...scene.querySelectorAll('.lw')];
  const mv = e => { const x = e.clientX / W() - .5, y = e.clientY / H() - .5; lw.forEach(l => l.style.transform = `translate3d(${(-x * l.dataset.k).toFixed(1)}px,${(-y * l.dataset.k * .5).toFixed(1)}px,0)`); };
  addEventListener('pointermove', mv); onClean(() => removeEventListener('pointermove', mv));
  blinkLoop();
  if (kind === 'academy') frameAcademy();
  if (kind === 'valley') frameValley();
  return kind;
}
function fliesHTML() { let s = ''; for (let i = 0; i < 20; i++) { const x = Math.random() * 1600, y = 480 + Math.random() * 360; s += `<g class="fly" style="animation-delay:${(Math.random() * 6).toFixed(2)}s;animation-duration:${(5 + Math.random() * 4).toFixed(1)}s"><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="#fff3a0" opacity=".25"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.6" fill="#fffbe0"/></g>`; } return s; }
function frameAcademy() {
  const f = () => { const p = portraitMode(); const L2 = scene.querySelector('#L2'), L0 = scene.querySelector('#L0'); if (L2) L2.setAttribute('viewBox', p ? '640 -300 1000 1150' : '0 0 1600 900'); if (L0) L0.setAttribute('viewBox', p ? '0 0 1100 900' : '0 0 1600 900'); };
  f(); addEventListener('resize', f); onClean(() => removeEventListener('resize', f));
}

const VF = { px: null, max: 0, scale: 1, set: null };
function frameValley() {
  const paint = scene.querySelector('svg.paint'); VF.px = null; VF.band = null;
  const f = () => {
    const r = paint.getBoundingClientRect(); if (!r.width) return;
    if (VF.band) { const [t, b] = VF.band(); let sc = Math.min((b + 10 - t) / 670, r.width / 750); if (r.width / sc > 1350) sc = Math.min(sc, r.width / 1600); VF.scale = sc; const vis = r.width / sc; VF.max = Math.max(0, 1600 - vis);
      if (VF.px == null) VF.px = VF.max ? VF.max / 2 : (1600 - vis) / 2; if (VF.max) VF.px = Math.max(0, Math.min(VF.max, VF.px));
      const y0 = 900 - (b + 10 - r.top) / sc;
      paint.setAttribute('preserveAspectRatio', 'xMinYMin meet'); paint.setAttribute('viewBox', `${VF.px.toFixed(1)} ${y0.toFixed(1)} ${vis.toFixed(1)} ${(r.height / sc).toFixed(1)}`); return; }
    const VH = Math.min(1500, Math.max(900, 1600 * r.height / r.width)); VF.scale = r.height / VH; const vis = r.width / VF.scale;
    VF.max = Math.max(0, 1600 - vis); if (VF.px == null) VF.px = VF.max / 2; VF.px = Math.max(0, Math.min(VF.max, VF.px));
    paint.setAttribute('preserveAspectRatio', 'xMinYMax slice'); paint.setAttribute('viewBox', `${VF.px.toFixed(1)} ${900 - VH} 1600 ${VH}`);
  };
  VF.set = px => { VF.px = px; f(); };
  f(); addEventListener('resize', f); onClean(() => removeEventListener('resize', f));
}
/* ---------- top bar ---------- */
function topBar(show, title) { const t = $('#top'); t.hidden = !show; if (title) $('#chap').textContent = title; S.stars = totalStars(); $('#sc').textContent = S.stars; }
$('#vox').classList.toggle('off', !voiceOn());
$('#vox').onclick = () => { audio(); if (!voiceAvail()) { toast('La voz no funciona en este navegador. Prueba en Chrome o Edge.', 2600); return; } const on = toggleVoice(); $('#vox').classList.toggle('off', !on); toast(on ? 'Voz activada' : 'Voz desactivada', 1000); if (on) speak('¡Hola! Yo te leeré las historias.'); };
document.addEventListener('voicechange', () => $('#vox').classList.toggle('off', !voiceOn()));
$('#snd').onclick = () => { const on = toggleMusic(); $('#snd').classList.toggle('off', !on); sfx.tap(); };

/* ---------- cast layouts for dialogue scenes ---------- */
let cast = {};
function layoutAcademy(opts = {}) {
  const lay = () => {
    const w = W(), h = H(), p = portraitMode(), g = Math.max(150, h * .2);
    const gh = (p ? Math.min(h * .42, w * .9) : Math.min(h * .56, 620)) * (opts.title && !p ? .82 : 1);
    if (cast.girl) place(cast.girl, p ? w * .24 : w * .3, g, gh, gh / 2);
    if (cast.olivia) { const oh = gh * .62; place(cast.olivia, p ? w * .78 : w * .7, g, oh, oh * .75); }
    if (cast.egg) { const eh = gh * .34; place(cast.egg, p ? w * .55 : w * .5, g + gh * .06, eh, eh * .83); }
    if (cast.ped) { const ph = gh * .16; place(cast.ped, p ? w * .55 : w * .5, g - ph * .45, ph, ph * 2.4); }
    if (cast.drg) { const dh = gh * .42; place(cast.drg, p ? w * .55 : w * .5, g + gh * .1, dh); }
  };
  lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
}
const PED = '<svg viewBox="0 0 240 100"><defs><linearGradient id="pdG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dcff"/><stop offset="1" stop-color="#9a7ae0"/></linearGradient><radialGradient id="pdGl"><stop offset="0" stop-color="#8fd3ff" stop-opacity=".7"/><stop offset="1" stop-color="#8fd3ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="120" cy="40" rx="120" ry="34" fill="url(#pdGl)"/><path d="M40 40 L 60 92 L 180 92 L 200 40 Z" fill="url(#pdG)" stroke="#3a1f7a" stroke-width="3" stroke-linejoin="round"/><ellipse cx="120" cy="40" rx="80" ry="18" fill="#f3edff" stroke="#3a1f7a" stroke-width="3"/><ellipse cx="120" cy="40" rx="60" ry="11" fill="none" stroke="#8fd3ff" stroke-width="4" class="pulse"/></svg>';
function academyCast({ girl = true, owl = true, eggOn = false, dragon = false, title = false } = {}) {
  cast = {};
  if (owl) cast.olivia = actor(olivia('olv'), 'olv');
  if (eggOn || dragon) cast.ped = actor(PED, 'ped');
  if (eggOn) cast.egg = actor(egg('eggS'), 'egg');
  if (dragon) cast.drg = actor(dragonSVG('drg'), 'drg');
  if (girl) cast.girl = actor(girlSVG(S.av, 'girl'), 'girl');
  layoutAcademy({ title });
  if (cast.girl) cast.girl.onclick = () => castWand(cast.girl);
  if (cast.drg) cast.drg.onclick = () => { hop(cast.drg); [1400, 1700, 1500].forEach((f, i) => tone(f, .12, 'sine', .08, i * .09)); };
  if (cast.olivia) cast.olivia.onclick = () => { hop(cast.olivia); tone(520, .2, 'triangle', .1); tone(660, .3, 'triangle', .1, .12); };
}
setOnSpeak(w => { if (w === 'p' && cast.girl) castWand(cast.girl); if (w === 'd' && cast.drg) hop(cast.drg); if (w === 'o' && cast.olivia) hop(cast.olivia); if (w === 'b' && cast.bruma) hop(cast.bruma); });

/* ---------- story ---------- */
const STEPS = [
  { t: 'dlg', sc: 'academy', cast: { eggOn: true }, l: [
    ['x', 'Sobre un mar de nubes flota la Academia Celeste, la escuela de magia más alta del mundo. Aquí se aprende a hablar con los animales, a pintar el cielo y a escuchar la música de las estrellas.'],
    ['x', 'Pero anoche ocurrió algo extraño: la Bruma Gris sopló sobre el Valle de los Susurros... y se llevó todos sus colores.'],
    ['o', '¡{n}! Por fin te encuentro. Necesito tu ayuda, y no puede esperar.'],
    ['o', 'Este huevo de estrellas lleva cien años esperando a alguien con un corazón valiente. Esta noche ha empezado a brillar contigo.'],
    ['p', '¿Conmigo? ¿De verdad?'],
    ['o', 'De verdad. Acércate y dale calor con tus manos.']] },
  { t: 'egg' },
  { t: 'name' },
  { t: 'dlg', sc: 'academy', cast: { dragon: true }, l: [
    ['d', '¡Pii! ¡Piiii!'],
    ['p', '¡Hola, {d}! Bienvenido al mundo.'],
    ['o', 'Un dragón de nube... hacía siglos que no nacía ninguno. Desde hoy, {d} y tú estáis unidos por la magia.'],
    ['o', 'La Bruma ha congelado el Lago Helado y hay animales atrapados en el hielo. Tenéis que rescatarlos antes del amanecer.']] },
  { t: 'dlg', sc: 'lake', l: [
    ['o', 'Este es el Lago Helado. El hielo está tan liso que {d} resbala y no se para hasta chocar con una roca o con el borde.'],
    ['o', 'Desliza el dedo, usa las flechas o toca hacia dónde quieres ir. Recoge todas las estrellas para romper el hechizo de hielo.'],
    ['p', 'Vale, {d}. ¡Piensa antes de moverte!']] },
  { t: 'slide', i: 0 },
  { t: 'slide', i: 1, intro: [['o', 'Muy bien. Este tramo del lago es más grande y hay más estrellas. Intenta hacerlo con pocos movimientos para conseguir 3 estrellas.']] },
  { t: 'slide', i: 2, intro: [['o', '¡Atención! Aquí hay montones de nieve blanda.'], ['o', 'Cuando {d} pisa la nieve, se frena en seco. Úsala para pararte justo donde necesites.']] },
  { t: 'dlg', sc: 'flight', l: [
    ['o', '¡Todos rescatados! Pero el Valle de los Susurros está al otro lado de las nubes de tormenta de la Bruma.'],
    ['p', '{d}, ¿te atreves a volar? Yo te guío con mi varita.'],
    ['o', 'Mueve el dedo o el ratón arriba y abajo y {d} lo seguirá. Atraviesa los aros dorados, recoge estrellas y esquiva las nubes de tormenta. ¡Cada vez irá más rápido!']] },
  { t: 'flight' },
  { t: 'dlg', sc: 'valley', l: [
    ['p', 'Oh, no... Todo es gris. Hasta los árboles parecen tristes.'],
    ['o', 'Para devolverle la vida, primero hay que despertar al Árbol Cantor. Solo despierta con su canción.'],
    ['o', 'Los cristales tocarán una melodía. Escúchala y repítela en el mismo orden. Cada vez será más larga y más rápida.']] },
  { t: 'music' },
  { t: 'dlg', sc: 'valley', l: [
    ['d', '¡Pii pii piii!'],
    ['o', '¡El Árbol Cantor ha despertado! Ahora tu varita puede usar el hechizo más bonito de todos.'],
    ['o', 'Pinta el valle. Elige un color y toca cada cosa: el árbol, la casita, las flores... ¡como tú quieras!']] },
  { t: 'paint' },
  { t: 'dlg', sc: 'valley', colored: true, bruma: true, l: [
    ['o', 'Increíble, {n}. Nunca había visto el valle tan bonito.'],
    ['b', '¡Bah! ¿Un valle? Me da igual. Todavía tengo los colores del Bosque de Cristal... ¡y esos no los encontraréis jamás!'],
    ['d', '¡Grrrr... pii!'],
    ['p', 'Ya veremos, Bruma. {d} y yo no nos rendimos.'],
    ['o', 'Mañana partiremos hacia el Bosque de Cristal. Pero esta noche... ¡toca celebrarlo!']] },
  { t: 'end' }
];
const TITLES = ['El huevo de estrellas', 'El huevo de estrellas', 'El huevo de estrellas', 'El huevo de estrellas', 'El Lago Helado', 'El Lago Helado', 'El Lago Helado', 'El Lago Helado', 'Vuelo entre tormentas', 'Vuelo entre tormentas', 'El Árbol Cantor', 'El Árbol Cantor', 'Pintar el valle', 'Pintar el valle', 'Final del capítulo', 'Final del capítulo'];

function go() {
  save(); const st = STEPS[S.step]; if (!st) return;
  setUI(''); $('#dlg').innerHTML = ''; topBar(true, 'Capítulo ' + chapOf(S.step) + ' · ' + TITLES[S.step]); duckMusic(1);
  const next = () => { S.step++; transition(go); };
  checkUnlocks();
  if (st.t === 'dlg') {
    setScene(st.sc);
    if (st.sc === 'academy') academyCast(st.cast || {});
    if (st.sc === 'lake') lakeCast();
    if (st.sc === 'flight') flightIdle();
    if (st.sc === 'valley') valleyCast({ colored: st.colored, bruma: st.bruma });
    if (st.sc === 'forest') C2.dlgScene(st);
    if (st.sc === 'mountain') C3.dlgScene(st);
    if (st.sc === 'sea') C4.dlgScene(st);
    dialog(st.l, next);
  }
  else ({ egg: eggStep, name: nameStep, slide: slideStep, flight: flightStep, music: musicStep, paint: paintStep, end: endStep, ...C2.handlers, ...C3.handlers, ...C4.handlers })[st.t](next, st, S.step >= CH4 ? restart4 : S.step >= CH3 ? restart3 : restart2);
}
function transition(fn) { stopVoice(); const v = $('#veil'); v.classList.add('on'); setTimeout(() => { fn(); requestAnimationFrame(() => v.classList.remove('on')); }, 420); }

/* ---------- title ---------- */
const resetUI = () => { $('#dlg').innerHTML = ''; document.querySelectorAll('.modal,.dragghost').forEach(m => m.remove()); };
function titleScreen() {
  resetUI(); setScene('academy'); topBar(false); academyCast({ owl: false, dragon: true, title: true });
  const ch = chapOf(S.step);
  setUI(`<div class="logo"><div class="k">Capítulo ${ch} · ${CHN[ch]}</div><h1>La Academia<br>de las Estrellas</h1></div>
  <div class="menu">${S.step > 0 ? `<button class="btn" id="cont">Continuar</button><button class="btn ghost" id="map">Mapa de aventuras</button><button class="btn ghost" id="wdb">Vestidor de ${esc(S.d)}</button><button class="btn ghost" id="new">Nueva partida</button>` : `<button class="btn" id="new">Empezar aventura</button>`}<a class="privl" href="privacidad.html">Privacidad</a></div>`);
  const fresh = () => { audio(); startMusic(); sfx.win(); S.step = 0; S.max = 0; S.stars = 0; S.d = 'Nube'; S.best = {}; S.paint = {}; transition(creator); };
  $('#new').onclick = () => { if (S.step === 0) return fresh(); sfx.tap(); modal('<h3>¿Empezar de cero?</h3><p>Se borrarán tus estrellas y los niveles superados. Si solo quieres repetir un nivel, usa el Mapa de aventuras.</p>', 'Cancelar', () => { }, 'Sí, empezar de cero', fresh); };
  if ($('#cont')) $('#cont').onclick = () => { audio(); startMusic(); sfx.win(); transition(go); };
  if ($('#map')) $('#map').onclick = () => { audio(); startMusic(); sfx.tap(); transition(mapScreen); };
  if ($('#wdb')) $('#wdb').onclick = () => { audio(); startMusic(); sfx.tap(); transition(wardrobe); };
}

/* ---------- adventure map (level select) ---------- */
const CHN = { 1: 'El huevo de estrellas', 2: 'El Bosque de Cristal', 3: 'Las Montañas del Trueno', 4: 'El Mar de las Auroras' };
const LV = { slide: i => ['Rescate en el hielo', 'El lago grande', 'Hielo y nieve'][i], flight: () => 'Vuelo entre tormentas', music: () => 'El Árbol Cantor', paint: () => 'Pintar el valle',
  bal: i => 'La balanza ' + (i + 1), light: i => 'Flores de luz ' + (i + 1), geo: i => 'Mapa de los Mundos ' + (i + 1), pot: i => ['Pociones de color', 'Colores suaves', 'Linternas de luz'][i], duel: () => 'Duelo con la Bruma',
  rune: i => 'Puerta de las runas ' + (i + 1), thunder: i => 'Rayo y trueno ' + (i + 1), animal: i => ['Cadenas alimentarias', 'Cadenas con trampa', '¿Quién soy?'][i], planet: i => ['El sistema solar', '¿Qué planeta soy?', 'Pesos espaciales'][i], const: () => 'Las constelaciones',
  floe: i => ['Los témpanos', 'Témpanos y divisiones', 'Témpanos dobles'][i], ice: () => 'Libera a Marea', swim: () => 'Persecución submarina', aurora: i => 'Baile de las auroras ' + (i + 1), gift: () => 'Los colores de la Bruma' };
const KEYOF = { slide: i => 's' + i, flight: () => 'f', music: () => 'm', paint: () => 'p', bal: i => 'b' + i, light: i => 'l' + i, geo: i => 'g' + i, pot: i => 'p' + i, duel: () => 'duel',
  rune: i => 'r' + i, thunder: i => 't' + i, animal: i => 'a' + i, planet: i => 'pl' + i, const: () => 'con', floe: i => 'tp' + i, ice: () => 'ice', swim: () => 'sw', aurora: i => 'au' + i, gift: () => 'gift' };
function levels() {
  const out = []; STEPS.forEach((st, i) => { if (!LV[st.t]) return; let start = i; while (start > 0 && STEPS[start - 1].t === 'dlg') start--;
    // chapter-1 puzzles start after egg/name; chapter 2 pot keys clash with paint 'p' -> prefix
    let key = KEYOF[st.t](st.i); if (st.t === 'pot') key = 'p' + st.i;
    out.push({ i, start, ch: chapOf(i), name: LV[st.t](st.i), key, stars: S.best[key] || 0 }); });
  out.forEach((l, k) => { l.open = l.start <= (S.max || 0) || k === 0 || out[k - 1].stars > 0; });
  const nx = out.find(l => l.open && !l.stars); if (nx) nx.next = true;
  return out;
}
function mapScreen() {
  resetUI(); setScene('academy'); topBar(false); academyCast({ owl: false, dragon: false, title: true });
  const L = levels();
  const st = n => '<span class="amst">' + [0, 1, 2].map(k => `<svg viewBox="0 0 24 24" class="${k < n ? 'on' : ''}"><path d="M12 2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17l-6 3.3 1.3-6.7-5-4.6 6.8-.8z"/></svg>`).join('') + '</span>';
  const chs = [1, 2, 3, 4].map(c => { const ls = L.filter(l => l.ch === c), got = ls.reduce((a, l) => a + l.stars, 0);
    return `<section class="amch"><h3><span>Capítulo ${c}</span>${CHN[c]}<em>${got}/${ls.length * 3} ★</em></h3><div class="amls">${ls.map(l => `<button class="amlv ${l.open ? '' : 'lock'} ${l.next ? 'next' : ''} ${l.stars ? 'done' : ''}" data-s="${l.start}" ${l.open ? '' : 'disabled'}><b>${l.open ? esc(l.name) : '???'}</b>${l.open ? st(l.stars) : '<span class="amlk">' + LOCK + '</span>'}${l.next ? '<i>¡Siguiente!</i>' : ''}</button>`).join('')}</div></section>`; }).join('');
  setUI(`<div class="amap glass pop"><div class="amhd"><h2>Mapa de aventuras</h2><button class="btn ghost sm" id="amback">Volver</button></div><p class="amsub">Elige un nivel. Tus estrellas se guardan solas, ¡y si repites un nivel se queda tu mejor puntuación!</p><div class="amsc">${chs}</div><div class="amft"><span class="amcl">${cloudOn() ? 'Tu progreso se guarda en tu cuenta de Claude' : 'Tu progreso se guarda en este dispositivo'}</span><span class="amcb"><button class="btn ghost sm" id="amexp">Copiar código de guardado</button><button class="btn ghost sm" id="amimp">Cargar código</button></span></div></div>`);
  $('#amback').onclick = () => { sfx.tap(); transition(titleScreen); };
  $('#amexp').onclick = () => { sfx.tap(); const c = exportCode(); try { navigator.clipboard && navigator.clipboard.writeText(c).catch(() => { }); } catch (e) { }
    modal(`<h3>Tu código de guardado</h3><p>Guárdalo (por ejemplo, en una nota del móvil). Si algún día se pierde el progreso, pulsa «Cargar código» y pégalo.</p><textarea class="amcode" readonly>${c}</textarea>`, 'Hecho', () => { });
    const ta = document.querySelector('.modal .amcode'); if (ta) { ta.focus(); ta.select(); } };
  $('#amimp').onclick = () => { sfx.tap();
    modal('<h3>Cargar código de guardado</h3><p>Pega aquí tu código. No se borra nada: se queda lo mejor de cada nivel.</p><textarea class="amcode" placeholder="AE1-..."></textarea>', 'Cargar', () => { const ok = importCode(ta.value); if (ok) { applyLook(); sfx.win(); toast('¡Progreso recuperado!', 2000); transition(mapScreen); } else { sfx.oops(); toast('Ese código no es válido', 2200); } }, 'Cancelar', () => { });
    const ta = document.querySelector('.modal .amcode'); if (ta) ta.focus(); };
  document.querySelectorAll('.amlv:not(.lock)').forEach(b => b.onclick = () => { audio(); startMusic(); sfx.win(); S.step = +b.dataset.s; save(); transition(go); });
  const nx = document.querySelector('.amlv.next'); if (nx) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 500);
}

/* ---------- character creator ---------- */
function creator() {
  setScene('academy'); topBar(false); cast = {};
  const stage = actor('', 'girl big'); stage.classList.add('spot');
  const render = () => { stage.innerHTML = girlSVG(S.av, 'girl'); };
  const lay = () => { const w = W(), h = H(), p = portraitMode(); const ce = document.querySelector('.creator'), cb = ce ? innerHeight - ce.getBoundingClientRect().top + 6 : h * .5; const gh = p ? Math.min(h - cb - 16, w * 1.0, h * .5) : Math.min(h * .8, 760); place(stage, p ? w / 2 : Math.max(w * .3, 260), p ? cb : h * .06, gh, gh / 2); };
  render(); lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
  const sw = (k) => AV[k].map((c, i) => `<button class="sw ${S.av[k] === i ? 'sel' : ''}" data-k="${k}" data-i="${i}" style="--c:${c}" aria-label="${k} ${i + 1}"></button>`).join('');
  setUI(`<div class="creator glass pop"><h2>Crea a tu aprendiz</h2>
    <label class="opt"><span>Nombre</span><input id="nm" maxlength="14" value="${esc(S.n)}" autocomplete="off"></label>
    <div class="opt"><span>Peinado</span><div class="stp"><button class="mini" id="stL" aria-label="Anterior">‹</button><b id="stN">${AV.styles[S.av.style]}</b><button class="mini" id="stR" aria-label="Siguiente">›</button></div></div>
    <div class="opt"><span>Pelo</span><div class="sws">${sw('hair')}</div></div>
    <div class="opt"><span>Piel</span><div class="sws">${sw('skin')}</div></div>
    <div class="opt"><span>Ojos</span><div class="sws">${sw('eyes')}</div></div>
    <div class="opt"><span>Túnica</span><div class="sws">${sw('robe')}</div></div>
    <div class="row"><button class="btn ghost sm" id="rnd">Sorpréndeme</button><button class="btn" id="ok">¡Lista!</button></div></div>`);
  lay();
  const refresh = () => { render(); $('#stN').textContent = AV.styles[S.av.style]; document.querySelectorAll('.sw').forEach(b => b.classList.toggle('sel', S.av[b.dataset.k] === +b.dataset.i)); const [x, y] = center(stage); sparks(x, y - 40, 10); };
  document.querySelectorAll('.sw').forEach(b => b.onclick = () => { audio(); S.av[b.dataset.k] = +b.dataset.i; sfx.paint(); refresh(); });
  $('#stL').onclick = () => { S.av.style = (S.av.style + 2) % 3; sfx.tap(); refresh(); };
  $('#stR').onclick = () => { S.av.style = (S.av.style + 1) % 3; sfx.tap(); refresh(); };
  $('#rnd').onclick = () => { const r = n => Math.floor(Math.random() * n); S.av = { hair: r(AV.hair.length), skin: r(AV.skin.length), eyes: r(AV.eyes.length), robe: r(AV.robe.length), style: r(3) }; sfx.win(); refresh(); };
  $('#ok').onclick = () => { S.n = $('#nm').value.trim() || 'Luna'; sfx.win(); refreshPortraits(); save(); castWand(stage); setTimeout(() => transition(go), 500); };
  stage.onclick = () => castWand(stage);
}

/* ---------- egg ---------- */
function eggStep(next) {
  setScene('academy'); academyCast({ eggOn: true });
  const N = 5; let taps = 0;
  setUI(`<div class="hint bottom">Toca el huevo para darle calor <b id="eg">0/${N}</b></div>`);
  const eg = cast.egg; eg.classList.add('tappable');
  eg.onclick = () => {
    audio(); if (taps >= N) return; taps++; $('#eg').textContent = `${taps}/${N}`;
    eg.classList.remove('shake'); void eg.offsetWidth; eg.classList.add('shake'); sfx.crack(); castWand(cast.girl);
    eg.style.setProperty('--glow', 1 + taps * .25);
    for (let k = 1; k <= 3; k++) { const c = eg.querySelector('.c' + k); if (c) c.style.opacity = taps >= k + 1 ? 1 : 0; }
    const [x, y] = center(eg); sparks(x, y, 6 + taps * 3);
    if (taps === N) {
      setTimeout(() => {
        $('#flash').classList.add('on'); sfx.win(); setTimeout(() => $('#flash').classList.remove('on'), 500);
        const [x2, y2] = center(eg); eg.remove(); cast.egg = null; sparks(x2, y2, 50, COLS, 200, 10);
        cast.drg = actor(dragonSVG('drg'), 'drg born'); layoutAcademy();
        setUI(`<div class="hint bottom pop">¡Ha nacido una cría de dragón de nube!</div>`); setTimeout(next, 2600);
      }, 450);
    }
  };
}
function nameStep(next) {
  setScene('academy'); academyCast({ dragon: true });
  setUI(`<div class="glass panel pop"><h2>¿Cómo quieres llamar a tu dragón?</h2><input id="dn" maxlength="12" value="${esc(S.d)}" autocomplete="off"><div class="row"><button class="btn" id="ok">¡Ese nombre!</button></div></div>`);
  const ok = () => { S.d = $('#dn').value.trim() || 'Nube'; sfx.win(); hop(cast.drg); const [x, y] = center(cast.drg); sparks(x, y, 30); setTimeout(next, 700); };
  $('#ok').onclick = ok; $('#dn').onkeydown = e => { if (e.key === 'Enter') ok(); };
}

/* ---------- lake ---------- */
function lakeCast() { cast = {}; const g = actor(girlSVG(S.av, 'girl'), 'girl'); const o = actor(olivia('olv'), 'olv'); const d = actor(dragonSVG('drg'), 'drg'); cast = { girl: g, olivia: o, drg: d };
  const lay = () => { const w = W(), h = H(), p = portraitMode(), gb = Math.max(150, h * .2), gh = p ? Math.min(h * .4, w * .85) : Math.min(h * .52, 560); place(g, p ? w * .24 : w * .3, gb, gh, gh / 2); place(o, p ? w * .78 : w * .7, gb, gh * .62, gh * .46); place(d, p ? w * .52 : w * .5, gb + gh * .05, gh * .36); };
  lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay)); }
const LEVELS = [
  { m: ["S...#", ".#...", "*...*", "..#..", "#..*."], opt: 5, a: 'bunny', name: 'Pompón' },
  { m: ["......", ".....*", ".*.#S#", ".*....", "*.#...", "..#..#"], opt: 7, a: 'fox', name: 'Canela' },
  { m: ["*......", "*.S.o.*", ".#....#", "#....#.", ".#*o.*.", ".#...o.", "....#.."], opt: 10, a: 'peng', name: 'Copito' }
];
const ROCK = '<svg viewBox="0 0 100 100"><path d="M14 86 C 6 64 14 40 32 30 C 46 18 66 18 78 30 C 92 42 96 66 88 86 Z" fill="#7a6ab8" stroke="#2e1f66" stroke-width="4" stroke-linejoin="round"/><path d="M30 40 C 40 28 60 26 72 34 C 78 38 76 44 70 42 C 58 36 42 38 34 46 C 28 48 26 44 30 40 Z" fill="#fff"/><path d="M22 76 C 30 70 40 70 46 76 M 60 64 C 68 60 76 62 80 68" stroke="#5a4a98" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M20 70 C 18 58 22 50 28 46" stroke="#a898e0" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
const SNOW = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="74" rx="46" ry="20" fill="#f4f8ff" stroke="#8aa0d8" stroke-width="3.4"/><ellipse cx="34" cy="64" rx="22" ry="14" fill="#fff" stroke="#8aa0d8" stroke-width="3"/><ellipse cx="62" cy="60" rx="24" ry="16" fill="#fff" stroke="#8aa0d8" stroke-width="3"/><path d="M48 56 C 54 50 64 50 70 54" stroke="#fff" stroke-width="4" fill="none"/><circle cx="40" cy="60" r="3" fill="#cfe2ff"/></svg>';
function slideStep(next, st) {
  const li = st.i, L = LEVELS[li], N = L.m.length;
  const start = () => {
    setScene('lake'); cast = {}; setUI('');
    let S0, stars = [];
    L.m.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'S') S0 = [x, y]; if (c === '*') stars.push({ x, y, got: false }); }));
    const play = $('#play'); play.classList.add('board-wrap'); play.innerHTML = `<div class="iceblock"><div class="cube">${ANIMAL[L.a]('animal')}</div></div><div class="board" id="bd"></div>`;
    const bd = $('#bd'), cube = play.querySelector('.iceblock');
    let tiles = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) tiles += `<rect x="${x * 100 + 4}" y="${y * 100 + 4}" width="92" height="92" rx="16" fill="${L.m[y][x] === 'o' ? '#f4f8ff' : (x + y) % 2 ? '#bfe6fb' : '#cdeefe'}"/><path d="M${x * 100 + 18} ${y * 100 + 22} q 14 -8 30 -6" stroke="#fff" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/>`;
    bd.innerHTML = `<svg class="tiles" viewBox="0 0 ${N * 100} ${N * 100}">${tiles}</svg>`;
    const spr = []; const add = (html, x, y, cls) => { const e = document.createElement('div'); e.className = 'spr ' + cls; e.innerHTML = html; e.style.setProperty('--x', x); e.style.setProperty('--y', y); e.style.zIndex = 10 + y * 2; bd.appendChild(e); spr.push(e); return e; };
    L.m.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') add(ROCK, x, y, 'rock'); if (c === 'o') add(SNOW, x, y, 'snowm'); }));
    stars.forEach(s => s.el = add(STAR, s.x, s.y, 'star'));
    const dg = add(dragonSVG('drg'), S0[0], S0[1], 'hero');
    const lay = () => { const w = W(), h = H(), p = portraitMode(); const cb = document.querySelector('.controls'), room = p && cb ? innerHeight - cb.offsetHeight - 14 - 24 - parseFloat(getComputedStyle(play).paddingTop) : 1e4; const B = Math.max(180, Math.min(w * .92, h * (p ? .5 : .6), 600, room / 1.27)); bd.style.width = bd.style.height = B + 'px'; bd.style.setProperty('--c', (B / N) + 'px'); cube.style.setProperty('--s', Math.min(B * .26, 120) + 'px'); };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    let pos = [...S0], hist = [], moves = 0, moving = false, done = false;
    const setPos = (x, y, ms = 0) => { dg.style.transition = ms ? `left ${ms}ms cubic-bezier(.25,.55,.25,1), top ${ms}ms cubic-bezier(.25,.55,.25,1)` : 'none'; dg.style.setProperty('--x', x); dg.style.setProperty('--y', y); dg.style.zIndex = 11 + y * 2; };
    const redrawStars = () => stars.forEach(s => s.el.classList.toggle('gone', s.got));
    setUI(`<div class="hud-top"><div class="chip">${portraits[L.a]}<span>Nivel ${li + 1}/3 · Rescata a ${L.name}</span></div><div class="chip">Movimientos <b id="mv">0</b> · ideal ${L.opt}</div></div>
      <div class="controls"><div class="pad"><button data-d="L" aria-label="Izquierda">${arrow(-90)}</button><button data-d="U" aria-label="Arriba">${arrow(0)}</button><button data-d="D" aria-label="Abajo">${arrow(180)}</button><button data-d="R" aria-label="Derecha">${arrow(90)}</button></div>
      <div class="row"><button class="btn ghost sm" id="undo">Deshacer</button><button class="btn ghost sm" id="rs">Reiniciar</button></div></div>`);
    lay();
    const mvEl = $('#mv');
    const move = d => {
      if (moving || done) return; audio();
      const [dx, dy] = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] }[d]; let [x, y] = pos; const path = [];
      while (true) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N || L.m[ny][nx] === '#') break; x = nx; y = ny; path.push([x, y]); if (L.m[y][x] === 'o') break; }
      if (dx) dg.classList.toggle('flip', dx < 0);
      if (!path.length) { dg.classList.remove('nope'); void dg.offsetWidth; dg.classList.add('nope'); sfx.bump(); return; }
      hist.push({ pos: [...pos], got: stars.map(s => s.got) }); moves++; mvEl.textContent = moves; moving = true; sfx.slide();
      const ms = Math.min(620, 160 + path.length * 90); pos = [x, y]; setPos(x, y, ms); dg.classList.add('sliding');
      path.forEach(([px, py], k) => { const s = stars.find(s => s.x === px && s.y === py && !s.got); if (s) { s.got = true; setTimeout(() => { s.el.classList.add('gone'); sfx.star(); const [cx, cy] = center(s.el); sparks(cx, cy, 14); }, ms * (k + .6) / path.length); } });
      setTimeout(() => { moving = false; dg.classList.remove('sliding'); dg.classList.remove('land'); void dg.offsetWidth; dg.classList.add('land'); sfx.bump();
        if (stars.every(s => s.got)) { done = true; win(); } }, ms);
    };
    const win = () => {
      document.removeEventListener('keydown', key);
      setTimeout(() => { cube.classList.add('break'); sfx.crack(); const [cx, cy] = center(cube); sparks(cx, cy, 40, ['#ffffff', '#bfe8ff', '#8fd3ff'], 160, 12); hop(dg); sfx.win();
        const rate = moves <= L.opt ? 3 : moves <= L.opt + 3 ? 2 : 1; S.best['s' + li] = Math.max(S.best['s' + li] || 0, rate); addStars(rate); save();
        setTimeout(() => modal(`<div class="pic">${portraits[L.a]}</div><h3>¡Has rescatado a ${L.name}!</h3>${starsRow(rate)}<p>${moves} movimientos${rate === 3 ? ' · ¡Solución perfecta!' : ` · El mínimo es ${L.opt}`}</p>`,
          li < 2 ? 'Siguiente' : 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(start)), 1100); }, 300);
    };
    play.querySelectorAll('.pad button').forEach(b => b.onclick = () => move(b.dataset.d));
    document.querySelectorAll('.pad button').forEach(b => b.onclick = () => move(b.dataset.d));
    $('#undo').onclick = () => { if (moving || done || !hist.length) return; sfx.tap(); const h = hist.pop(); pos = h.pos; stars.forEach((s, i) => s.got = h.got[i]); moves--; mvEl.textContent = moves; setPos(...pos); redrawStars(); };
    $('#rs').onclick = () => { if (moving || done) return; sfx.tap(); pos = [...S0]; hist = []; moves = 0; mvEl.textContent = 0; stars.forEach(s => s.got = false); setPos(...pos); redrawStars(); };
    const key = e => { const d = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'L', d: 'R', w: 'U', s: 'D' }[e.key]; if (d && !document.querySelector('.modal') && !$('#dlg').innerHTML) { e.preventDefault(); move(d); } };
    document.addEventListener('keydown', key); onClean(() => document.removeEventListener('keydown', key));
    let p0 = null;
    const pd = e => { if (e.target.closest('button,.dlgbox,.modal')) return; p0 = [e.clientX, e.clientY]; };
    const pu = e => { if (!p0) return; let dx = e.clientX - p0[0], dy = e.clientY - p0[1]; p0 = null;
      if (Math.hypot(dx, dy) > 26) return move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U'));
      const r = dg.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height * .6; dx = e.clientX - cx; dy = e.clientY - cy;
      if (Math.hypot(dx, dy) < r.width * .45) return; move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); };
    scene.addEventListener('pointerdown', pd); scene.addEventListener('pointerup', pu); onClean(() => { scene.removeEventListener('pointerdown', pd); scene.removeEventListener('pointerup', pu); });
  };
  if (st.intro) { setScene('lake'); lakeCast(); dialog(st.intro, () => transition(start)); } else start();
}
const arrow = r => `<svg viewBox="0 0 24 24" style="rotate:${r}deg"><path d="M12 4l7 8h-4.5v8h-5v-8H5z" fill="currentColor"/></svg>`;

/* ---------- flight ---------- */
const STORM = '<svg viewBox="0 0 320 240"><defs><radialGradient id="stG" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#8a86a8"/><stop offset=".6" stop-color="#5a5678"/><stop offset="1" stop-color="#3a3658"/></radialGradient></defs><path d="M70 190 C 30 194 14 156 40 136 C 24 100 58 72 92 86 C 100 48 150 34 178 62 C 206 36 262 50 262 96 C 296 98 310 140 286 160 C 304 186 280 214 248 204 C 230 226 190 226 170 208 C 146 228 100 226 90 204 C 82 200 76 194 70 190 Z" fill="url(#stG)" stroke="#2a2648" stroke-width="5" stroke-linejoin="round"/><path class="bolt" d="M170 190 L 146 236 L 168 232 L 152 280 L 200 220 L 176 224 L 194 190 Z" fill="#ffe86a" stroke="#fff6c8" stroke-width="3" stroke-linejoin="round"/><path d="M120 120 L 140 128 M 200 120 L 180 128" stroke="#22203a" stroke-width="7" stroke-linecap="round"/><ellipse cx="140" cy="146" rx="8" ry="10" fill="#22203a"/><ellipse cx="180" cy="146" rx="8" ry="10" fill="#22203a"/></svg>';
const RING = '<svg viewBox="0 0 100 240"><defs><linearGradient id="rgG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d99a2b"/><stop offset=".5" stop-color="#fff1b0"/><stop offset="1" stop-color="#d99a2b"/></linearGradient></defs><ellipse cx="50" cy="120" rx="40" ry="110" fill="none" stroke="#ffd86b" stroke-opacity=".35" stroke-width="22"/><ellipse cx="50" cy="120" rx="40" ry="110" fill="none" stroke="url(#rgG)" stroke-width="10"/></svg>';
function flightIdle() { cast = {}; const d = actor(dragonSVG('drg flying'), 'drg flyer'); cast.drg = d; const lay = () => { const h = H(), w = W(); const s = Math.min(h * .26, w * .4); d.style.left = (w * .5 - s / 2) + 'px'; d.style.top = (h * .3) + 'px'; d.style.width = d.style.height = s + 'px'; }; lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay)); }
function flightStep(next) {
  const run = () => {
    setScene('flight'); cast = {};
    const play = $('#play'); play.classList.add('fly');
    const dg = document.createElement('div'); dg.className = 'actor drg flyer'; dg.innerHTML = dragonSVG('drg flying'); play.appendChild(dg);
    const hearts = h => [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < h ? 'on' : ''}"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8.1 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.1 1.8-1.9 3.3-3.1 5.4-3.1 3.6 0 5.8 3.6 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>`).join('');
    setUI(`<div class="hud-top"><div class="chip hearts" id="hearts">${hearts(3)}</div><div class="chip"><span class="mstar">${STAR}</span><b id="fs">0</b></div></div><div class="prog"><i id="bar"></i></div><div class="count" id="cd"></div>`);
    const DUR = 45; let t = 0, hp = 3, got = 0, inv = 0, spawnT = 1, ringT = 3, over = false, running = false, phase = 0, last = performance.now();
    let size, x0, y = H() / 2, ty = H() / 2; const objs = [];
    const lay = () => { size = Math.min(H() * .2, W() * .3); dg.style.width = dg.style.height = size + 'px'; x0 = portraitMode() ? W() * .22 : W() * .2; };
    lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
    const scr = [...scene.querySelectorAll('.scroll svg')]; const off = [0, 0, 0];
    const spawn = type => {
      const e = document.createElement('div'); e.className = 'obj ' + type; e.innerHTML = type === 'star' ? STAR : type === 'ring' ? RING : STORM;
      const h = H(); const s = type === 'star' ? size * .42 : type === 'ring' ? size * 1.25 : size * 1.1;
      e.style.width = (type === 'ring' ? s * .42 : s) + 'px'; e.style.height = (type === 'ring' ? s : s * (type === 'storm' ? .75 : 1)) + 'px';
      const o = { e, type, x: W() + s, y: h * (.18 + Math.random() * .64), s, ph: Math.random() * 6, sway: type === 'storm' && phase >= 2 ? 1 : 0 };
      o.y0 = o.y; play.appendChild(e); objs.push(o);
    };
    const setTarget = e => { ty = Math.max(H() * .14, Math.min(H() * .88, e.clientY)); };
    const pm = e => setTarget(e), pd = e => { audio(); setTarget(e); };
    scene.addEventListener('pointermove', pm); scene.addEventListener('pointerdown', pd);
    const keys = {}; const kd = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { keys[e.key] = 1; e.preventDefault(); } }, ku = e => keys[e.key] = 0;
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    let raf;
    const frame = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; const w = W(), h = H();
      if (keys.ArrowUp) ty -= h * 1.1 * dt; if (keys.ArrowDown) ty += h * 1.1 * dt; ty = Math.max(h * .14, Math.min(h * .88, ty));
      const vy = (ty - y); y += vy * Math.min(1, dt * 7);
      dg.style.transform = `translate3d(${x0 - size / 2}px,${y - size / 2}px,0) rotate(${Math.max(-18, Math.min(18, vy * .08)).toFixed(1)}deg)`;
      dg.style.opacity = inv > 0 && Math.floor(now / 90) % 2 ? .35 : 1; inv = Math.max(0, inv - dt);
      const speed = w * (.34 + t * .008);
      scr.forEach((s, i) => { off[i] -= speed * [.15, .35, .7][i] * dt; const half = s.getBoundingClientRect().width / 2; if (half > 0 && -off[i] > half) off[i] += half; s.style.transform = `translate3d(${off[i].toFixed(1)}px,0,0)`; });
      if (running && !over) {
        t += dt; const np = t > DUR * .66 ? 2 : t > DUR * .33 ? 1 : 0; if (np !== phase) { phase = np; toast(phase === 1 ? '¡Más rápido! Llegan más nubes' : '¡Cuidado! Las nubes se mueven'); }
        spawnT -= dt; ringT -= dt;
        if (spawnT <= 0) { spawnT = Math.max(.42, .8 - t * .008); spawn(Math.random() < .22 + t / DUR * .26 ? 'storm' : 'star'); }
        if (ringT <= 0) { ringT = 3.4 + Math.random() * 2; spawn('ring'); }
        $('#bar').style.width = Math.min(100, t / DUR * 100).toFixed(1) + '%';
        if (t >= DUR) { over = true; win(); }
      }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.x -= speed * dt * (o.type === 'storm' ? 1.05 : 1);
        if (o.sway) o.y = o.y0 + Math.sin(now / 600 + o.ph) * h * .12;
        o.e.style.transform = `translate3d(${(o.x - parseFloat(o.e.style.width) / 2).toFixed(1)}px,${(o.y - parseFloat(o.e.style.height) / 2).toFixed(1)}px,0)`;
        if (!o.done && Math.abs(o.x - x0) < size * .35) {
          const d = Math.abs(o.y - y);
          if (o.type === 'star' && d < size * .45) { o.done = 1; got++; $('#fs').textContent = got; sfx.star(); sparks(o.x, o.y, 10); o.e.classList.add('gone'); }
          if (o.type === 'ring' && d < o.s * .32) { o.done = 1; got += 3; $('#fs').textContent = got; sfx.ring(); sparks(o.x, o.y, 26, ['#ffd86b', '#fff6c8', '#ff9ccf'], 120); toast('¡Aro dorado! +3'); o.e.classList.add('passed'); }
          if (o.type === 'storm' && d < o.s * .3 && inv <= 0 && !over) { o.done = 1; hp--; inv = 2; sfx.hit(); $('#hearts').innerHTML = hearts(hp); document.body.classList.remove('hurt'); void document.body.offsetWidth; document.body.classList.add('hurt'); dg.classList.remove('hitd'); void dg.offsetWidth; dg.classList.add('hitd'); if (hp <= 0) { over = true; fail(); } }
        }
        if (o.x < -o.s * 2) { o.e.remove(); objs.splice(i, 1); }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    onClean(() => { cancelAnimationFrame(raf); scene.removeEventListener('pointermove', pm); scene.removeEventListener('pointerdown', pd); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); });
    const countdown = () => { let c = 3; const el = $('#cd'); const show = v => { el.textContent = v; el.className = 'count'; void el.offsetWidth; el.className = 'count show'; };
      show(c); tone(660, .15, 'triangle', .15);
      const iv = setInterval(() => { c--; if (c > 0) { show(c); tone(660, .15, 'triangle', .15); } else { clearInterval(iv); show('¡Vuela!'); tone(990, .3, 'triangle', .18); sfx.whoosh(); running = true; } }, 800); onClean(() => clearInterval(iv)); };
    const fail = () => setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Uy! La tormenta os ha alcanzado</h3><p>Has recogido ${got} estrellas. ¡Inténtalo otra vez!</p>`, 'Reintentar', () => transition(run)), 600);
    const win = () => { const rate = got >= 36 ? 3 : got >= 20 ? 2 : 1; S.best.f = Math.max(S.best.f || 0, rate); addStars(rate); save(); sfx.win();
      setTimeout(() => modal(`<div class="pic">${portraits.d}</div><h3>¡Habéis cruzado la tormenta!</h3>${starsRow(rate)}<p>${got} estrellas${rate < 3 ? ' · 3 estrellas con 36 o más' : ''}</p>`, 'Continuar', next, rate < 3 ? 'Repetir' : null, () => transition(run)), 500); };
    countdown();
  };
  run();
}

/* ---------- valley ---------- */
function applyValley(colored) {
  const v = scene.querySelector('.valley'); v.classList.toggle('grey', !colored);
  scene.querySelectorAll('[data-r]').forEach(el => { const r = VALLEY_REGIONS.find(x => x[0] === el.dataset.r); const c = S.paint[el.dataset.r] || (colored ? r[2] : null); if (c) el.setAttribute('fill', c); });
}
function valleyCast({ colored = false, bruma: br = false, crystals = false } = {}) {
  applyValley(colored); cast = {};
  cast.olivia = actor(olivia('olv'), 'olv'); cast.drg = actor(dragonSVG('drg'), 'drg'); cast.girl = actor(girlSVG(S.av, 'girl'), 'girl');
  if (colored) { cast.an = [actor(bunny('a1'), 'animal'), actor(fox('a2'), 'animal'), actor(penguin('a3'), 'animal')]; }
  if (br) { cast.bruma = actor(bruma('brm'), 'brm'); }
  const lay = () => {
    const w = W(), h = H(), p = portraitMode(), gh = p ? Math.min(h * .4, w * .85) : Math.min(h * .52, 560); let gb = Math.max(150, h * .2); if (crystals) gb = Math.max(gb, Math.min(170, h * .22, w * .23 * 1.55) + 26);
    place(cast.girl, p ? w * .2 : w * .28, gb, gh, gh / 2); place(cast.olivia, p ? w * .82 : w * .72, gb, gh * .62, gh * .46); place(cast.drg, p ? w * .5 : w * .5, gb + (crystals ? 0 : gh * .04), gh * .36);
    if (cast.an) cast.an.forEach((a, i) => place(a, (p ? [.36, .64, .5] : [.38, .6, .84])[i] * w, gb - (p ? gh * .02 : 0), gh * .24));
    if (cast.bruma) place(cast.bruma, p ? w * .62 : w * .58, gb + gh * (p ? .72 : .62), gh * .34, gh * .45);
  };
  lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay));
  cast.girl.onclick = () => castWand(cast.girl); cast.drg.onclick = () => hop(cast.drg);
  if (cast.an) { const iv = setInterval(() => { const a = cast.an[Math.floor(Math.random() * 3)]; a && hop(a); }, 1300); onClean(() => clearInterval(iv)); }
}
const CRYS = [['#b48cf0', '#e6d6ff', 523.3], ['#8fd3ff', '#e0f6ff', 659.3], ['#ff9ccf', '#ffe0f0', 784], ['#7fe0b0', '#e0fff0', 1046.5]];
const crystalSVG = ([c, l], i) => `<svg viewBox="0 0 100 170"><defs><linearGradient id="cg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".8"/></linearGradient></defs><ellipse cx="50" cy="160" rx="40" ry="8" fill="#000" opacity=".2"/><path d="M50 6 L 86 56 L 70 150 L 30 150 L 14 56 Z" fill="url(#cg${i})" stroke="#3a1f7a" stroke-width="4" stroke-linejoin="round"/><path d="M50 6 L 50 150 M 14 56 L 86 56" stroke="#fff" stroke-width="2.5" opacity=".55"/><path d="M50 6 L 30 56 L 50 150" fill="#fff" opacity=".25"/></svg>`;
function musicStep(next) {
  setScene('valley'); valleyCast({ crystals: true }); duckMusic(.12);
  const LEN = [3, 4, 5, 6], SPD = [660, 580, 500, 430]; let round = 0, seq = [], inp = 0, busy = true, misses = 0;
  setUI(`<div class="hud-top"><div class="chip"><span>Ronda</span><div class="dots" id="dots">${LEN.map(() => '<i></i>').join('')}</div></div></div><div class="crystals" id="crs">${CRYS.map((c, i) => `<button class="cry" data-i="${i}" style="--c:${c[0]}" aria-label="Cristal ${i + 1}">${crystalSVG(c, i)}<b>${i + 1}</b></button>`).join('')}</div><div class="hint top3" id="mh">Escucha...</div>`);
  const btns = [...document.querySelectorAll('.cry')], mh = $('#mh');
  const flash = (i, d = .35) => { const b = btns[i]; b.classList.add('on'); tone(CRYS[i][2], .7, 'triangle', .26); tone(CRYS[i][2] * 2, .5, 'sine', .06); setTimeout(() => b.classList.remove('on'), d * 1000); const [x, y] = center(b); sparks(x, y - 20, 6, [CRYS[i][0], '#fff']); };
  const dots = () => document.querySelectorAll('#dots i').forEach((d, i) => d.classList.toggle('on', i < round));
  const play = () => { busy = true; inp = 0; mh.textContent = 'Escucha la melodía...'; btns.forEach(b => b.classList.add('listen')); const sp = SPD[round];
    seq.forEach((i, k) => setTimeout(() => flash(i, sp / 1000 * .6), 700 + k * sp));
    setTimeout(() => { busy = false; btns.forEach(b => b.classList.remove('listen')); mh.textContent = '¡Tu turno! Toca los cristales en orden'; }, 700 + seq.length * sp); };
  const newRound = () => { seq = []; for (let k = 0; k < LEN[round]; k++) { let v; do v = Math.floor(Math.random() * 4); while (k && v === seq[k - 1]); seq.push(v); } dots(); play(); };
  const press = i => { if (busy) return; audio(); flash(i, .25); castWand(cast.girl);
    if (i === seq[inp]) { inp++; cast.drg.classList.remove('dance', 'dance2'); void cast.drg.offsetWidth; cast.drg.classList.add(inp % 2 ? 'dance' : 'dance2');
      if (inp === seq.length) { busy = true; round++; dots(); sfx.star();
        if (round >= LEN.length) { const rate = misses === 0 ? 3 : misses <= 2 ? 2 : 1; S.best.m = Math.max(S.best.m || 0, rate); addStars(rate); save(); document.removeEventListener('keydown', kk);
          setTimeout(() => { sfx.win(); scene.querySelector('.valley').classList.add('awake'); modal(`<div class="pic">${portraits.d}</div><h3>¡El Árbol Cantor ha despertado!</h3>${starsRow(rate)}<p>${misses === 0 ? '¡Sin ningún fallo!' : `${misses} ${misses === 1 ? 'fallo' : 'fallos'}`}</p>`, 'Continuar', next); }, 600); }
        else { mh.textContent = ['¡Muy bien!', '¡Genial!', '¡Increíble!'][round % 3] + ' La siguiente es más larga y más rápida...'; setTimeout(newRound, 1500); } } }
    else { busy = true; misses++; sfx.oops(); btns[i].classList.add('wrong'); setTimeout(() => btns[i].classList.remove('wrong'), 400); mh.textContent = '¡Casi! Escucha otra vez...'; setTimeout(play, 1200); } };
  btns.forEach(b => b.onclick = () => press(+b.dataset.i));
  const kk = e => { if (/^[1-4]$/.test(e.key)) press(+e.key - 1); }; document.addEventListener('keydown', kk); onClean(() => document.removeEventListener('keydown', kk));
  setTimeout(newRound, 900);
}
const PAL = ['#b48cf0', '#8fd3ff', '#ff9ccf', '#ffd86b', '#7fe0b0', '#5cc27a', '#ffb36b', '#5b8def', '#ffffff', '#e0607e', '#a0705a', '#3a8a6a'];
function paintStep(next) {
  setScene('valley'); applyValley(false); cast = {}; S.paint = {};
  const total = VALLEY_REGIONS.length; let col = PAL[0];
  setUI(`<div class="hud-top"><div class="chip">Pintado <b id="pc">0</b>/${total}</div></div><div class="hint top3" id="ph">Elige un color y toca algo del valle</div><div class="paintbar glass"><div class="pal">${PAL.map((c, i) => `<button class="sw big ${i ? '' : 'sel'}" data-c="${c}" style="--c:${c}" aria-label="Color ${i + 1}"></button>`).join('')}</div><button class="btn" id="fin" disabled>Terminar</button></div>`);
  document.querySelectorAll('.pal .sw').forEach(b => b.onclick = () => { audio(); sfx.tap(); col = b.dataset.c; document.querySelectorAll('.pal .sw').forEach(x => x.classList.toggle('sel', x === b)); });
  scene.querySelector('.paint').classList.add('painting');
  let drag = null, dragged = 0;
  let bandC = null; const bandF = () => [$('#ph').getBoundingClientRect().bottom + 6, $('.paintbar').getBoundingClientRect().top - 4]; VF.band = () => bandC || (bandC = bandF()); addEventListener('resize', () => { bandC = null; }); VF.set(null);
  if (VF.max > 20) {
    ui.insertAdjacentHTML('beforeend', `<button class="pan l" id="panL" aria-label="Ver la izquierda">${arrow(-90)}</button><button class="pan r" id="panR" aria-label="Ver la derecha">${arrow(90)}</button>`);
    $('#ph').textContent = 'Desliza para ver todo el valle y toca para pintar';
    let anim; const glide = to => { cancelAnimationFrame(anim); const from = VF.px, t0 = performance.now(); const st = now => { const k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3); VF.set(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(st); }; anim = requestAnimationFrame(st); };
    const vis = () => 1600 - VF.max;
    $('#panL').onclick = () => { sfx.tap(); glide(Math.max(0, VF.px - vis() * .6)); };
    $('#panR').onclick = () => { sfx.tap(); glide(Math.min(VF.max, VF.px + vis() * .6)); };
    const pd = e => { if (e.target.closest('button,.paintbar')) return; drag = { x: e.clientX, px: VF.px }; dragged = 0; };
    const pm = e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 10) dragged = 1; if (dragged) VF.set(drag.px - dx / VF.scale); };
    const pu = () => { drag = null; setTimeout(() => dragged = 0, 30); };
    scene.addEventListener('pointerdown', pd); addEventListener('pointermove', pm); addEventListener('pointerup', pu);
    onClean(() => { scene.removeEventListener('pointerdown', pd); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); });
  }
  scene.querySelectorAll('[data-r]').forEach(el => el.onclick = e => {
    if (dragged) return; audio(); const id = el.dataset.r; el.setAttribute('fill', col); S.paint[id] = col; sfx.paint();
    const rp = document.createElement('i'); rp.className = 'ripple'; rp.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${col}`; document.body.appendChild(rp); setTimeout(() => rp.remove(), 700);
    sparks(e.clientX, e.clientY, 12, [col, '#ffffff', col]);
    const n = Object.keys(S.paint).length; $('#pc').textContent = n; $('#ph').textContent = 'Has pintado: ' + VALLEY_REGIONS.find(r => r[0] === id)[1]; $('#fin').disabled = n < total;
    if (n === total) $('#ph').textContent = '¡Todo pintado! Pulsa Terminar cuando te guste';
  });
  $('#fin').onclick = () => { sfx.win(); S.best.p = 3; addStars(3); save(); scene.querySelector('.valley').classList.remove('grey'); scene.querySelector('.paint').classList.remove('painting'); sparks(W() / 2, H() / 2, 60, COLS, 300, 12);
    setTimeout(() => modal(`<div class="pic">${portraits.o}</div><h3>¡El valle ha recuperado el color!</h3>${starsRow(3)}<p>Tu cuadro es precioso.</p>`, 'Continuar', next), 900); };
}
function endStep() {
  setScene('valley'); valleyCast({ colored: true }); sfx.win();
  const max = 18, got = ['s0', 's1', 's2', 'f', 'm', 'p'].reduce((a, k) => a + (S.best[k] || 0), 0);
  const iv = setInterval(() => sparks(Math.random() * W(), H() * (.15 + Math.random() * .3), 24, COLS, 140, 9), 700); onClean(() => clearInterval(iv));
  setUI(`<div class="glass panel end pop"><h2>¡Capítulo 1 completado!</h2><p>${esc(S.n)} y ${esc(S.d)} han rescatado a Pompón, Canela y Copito, han cruzado la tormenta y han devuelto el color al Valle de los Susurros.</p>
  <div class="chip big"><span class="mstar">${STAR}</span>${got} de ${max} estrellas</div><p class="soon">Te espera el Capítulo 2: el Bosque de Cristal</p><div class="row"><button class="btn" id="ch2">¡Al Capítulo 2!</button><button class="btn ghost" id="again">Jugar otra vez</button></div></div>`);
  $('#ch2').onclick = () => { sfx.win(); S.step = CH2; save(); transition(go); };
  $('#again').onclick = () => { sfx.tap(); ['s0', 's1', 's2', 'f', 'm', 'p'].forEach(k => delete S.best[k]); S.paint = {}; S.saved = false; S.step = STEPS.findIndex(x => x.t === 'slide') - 1; save(); transition(go); };
}

/* ---------- chapter 2 ---------- */
const CH2 = STEPS.length;
const C2 = makeCh2({ S, save, $, esc, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, COLS,
  setCast: c => { cast = c; }, home: () => transition(titleScreen), speak, toCh3: () => { S.step = CH3; save(); transition(go); } });
STEPS.push(...C2.steps); TITLES.push(...C2.titles);
function restart2() { ['b0', 'b1', 'b2', 'l0', 'l1', 'l2', 'g0', 'g1', 'g2', 'p0', 'p1', 'p2', 'duel'].forEach(k => delete S.best[k]); S.step = CH2; save(); transition(go); }
/* ---------- chapter 3 ---------- */
const CH3 = STEPS.length;
const C3 = makeCh3({ S, save, $, esc, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, brisa, COLS,
  setCast: c => { cast = c; }, home: () => transition(titleScreen), speak, toCh4: () => { S.step = CH4; save(); transition(go); } });
STEPS.push(...C3.steps); TITLES.push(...C3.titles);
function restart3() { ['r0', 'r1', 'r2', 't0', 't1', 't2', 'a0', 'a1', 'a2', 'pl0', 'pl1', 'pl2', 'con'].forEach(k => delete S.best[k]); S.step = CH3; save(); transition(go); }
/* ---------- chapter 4 ---------- */
const CH4 = STEPS.length;
function applyLook() { const L = S.look || {}; DRG.evo = !!L.evo; DRG.wing = L.wing || 0; DRG.fin = L.fin || 0; DRG.acc = S.acc || {}; refreshPortraits(); }
const C4 = makeCh4({ S, save, $, esc, sfx, tone, audio, dialog, modal, toast, starsRow, portraits, addStars, setScene, actor, place, setUI, onClean, sparks, center, castWand, hop, transition, W, H, portraitMode, STAR, girlSVG, dragonSVG, olivia, bruma, marea, COLS, DRG, LOOKC, applyLook,
  setCast: c => { cast = c; }, home: () => transition(titleScreen), speak, wardrobe: () => transition(wardrobe) });
STEPS.push(...C4.steps); TITLES.push(...C4.titles);
function restart4() { ['tp0', 'tp1', 'tp2', 'ice', 'sw', 'au0', 'au1', 'gift'].forEach(k => delete S.best[k]); S.step = CH4; save(); transition(go); }
function chapOf(i) { return i >= CH4 ? 4 : i >= CH3 ? 3 : i >= CH2 ? 2 : 1; }

/* ---------- wardrobe: accessories for the dragon, unlocked with stars ---------- */
const LOCK = '<svg viewBox="0 0 24 24" width="14" height="14"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>';
const SLOTN = { head: 'Cabeza', face: 'Cara', neck: 'Cuello', back: 'Espalda' };
function checkUnlocks() { const t = totalStars(), seen = S.accSeen || 0, now = ACC.filter(a => a.need <= t).length; if (now > seen) { const a = ACC.filter(a => a.need <= t)[now - 1]; S.accSeen = now; setTimeout(() => toast('¡Nuevo accesorio para ' + S.d + ': ' + a.n + '!', 2600), 900); } }
function wardrobe() {
  resetUI(); setScene('academy'); topBar(false); cast = {};
  const d = actor('', 'drg wdrg' + (DRG.evo ? ' evo' : ''));
  const lay = () => { const w = W(), h = H(), p = portraitMode(), s = p ? Math.min(w * .62, h * .3) : Math.min(h * .55, w * .34); place(d, p ? w / 2 : w * .3, p ? h * .58 : h * .2, s); };
  const render = () => { DRG.acc = S.acc || {}; d.innerHTML = dragonSVG('drg'); };
  render(); lay(); addEventListener('resize', lay); onClean(() => removeEventListener('resize', lay)); d.onclick = () => hop(d);
  const draw = () => { const t = totalStars(), A = S.acc || {};
    setUI(`<div class="wd glass pop"><div class="amhd"><h2>Vestidor de ${esc(S.d)}</h2><button class="btn ghost sm" id="wdback">Volver</button></div><p class="amsub">Tienes <b>${t}</b> estrellas. Consigue más para desbloquear accesorios.</p><div class="wdl">${ACC.map(a => { const open = t >= a.need, on = A[a.slot] === a.id;
      return `<button class="wdi ${open ? '' : 'lock'} ${on ? 'on' : ''}" data-id="${a.id}" ${open ? '' : 'disabled'}><span class="wdp">${accIcon(a)}</span><b>${a.n}</b><small>${open ? (on ? 'Puesto' : SLOTN[a.slot]) : LOCK + ' ' + a.need + ' estrellas'}</small></button>`; }).join('')}</div></div>`);
    $('#wdback').onclick = () => { sfx.tap(); transition(titleScreen); };
    document.querySelectorAll('.wdi:not(.lock)').forEach(b => b.onclick = () => { audio(); const a = ACC.find(x => x.id === b.dataset.id); const acc = { ...(S.acc || {}) }; if (acc[a.slot] === a.id) delete acc[a.slot]; else acc[a.slot] = a.id; S.acc = acc; save(); sfx.star(); render(); hop(d); refreshPortraits(); const [x, y] = center(d); sparks(x, y, 16); draw(); });
  };
  draw();
}
function accIcon(a) { return `<svg viewBox="${a.vb}">${a.svg}</svg>`; }
$('#mapb').onclick = () => { sfx.tap(); transition(mapScreen); };
/* ---------- boot ---------- */
if (S.max == null) S.max = S.step;
if (S.accSeen == null) S.accSeen = ACC.filter(a => a.need <= totalStars()).length;
applyLook();
document.getElementById('loader')?.remove();
titleScreen();
initCloud(() => { applyLook(); if (document.querySelector('#ui .logo') && !document.querySelector('.modal')) titleScreen(); else if (document.querySelector('.amap') && !document.querySelector('.modal')) mapScreen(); });
window.__game = { S, go, STEPS, CH2, CH3, CH4, mapScreen, levels, wardrobe, DRG, applyLook };
