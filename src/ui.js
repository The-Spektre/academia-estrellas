/* ---------- state ---------- */
const KEY = __TEST__ ? 'academia-estrellas-prueba-v4' : 'academia-estrellas-2d-v1'; // the review copy keeps its own save
export const S = { step: 0, n: 'Luna', d: 'Nube', stars: 0, best: {}, av: null, paint: {}, saved: false };
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o.step === 'number') Object.assign(S, o, { saved: true }); } catch (e) { }
const snapshot = () => ({ v: 1, step: S.step, max: S.max, n: S.n, d: S.d, best: S.best, av: S.av, paint: S.paint, voice: S.voice, look: S.look, acc: S.acc, accSeen: S.accSeen });
let cloud = null, cloudT = 0;
export const cloudOn = () => !!cloud;
const pushCloud = () => { if (!cloud) return; clearTimeout(cloudT); cloudT = setTimeout(() => { try { cloud.set(JSON.parse(JSON.stringify(snapshot()))).catch(() => { }); } catch (e) { } }, 1200); };
export const save = () => { S.max = Math.max(S.max || 0, S.step); try { localStorage.setItem(KEY, JSON.stringify(snapshot())); } catch (e) { } pushCloud(); };
const okSave = o => o && typeof o === 'object' && typeof o.step === 'number' && o.step >= 0 && o.step < 500;
// merge another save into S without ever losing progress: best stars per level, furthest level reached
function mergeIn(o, preferOther) {
  const best = { ...(S.best || {}) }; Object.entries(o.best || {}).forEach(([k, v]) => { if (typeof v === 'number' && /^[a-z0-9]{1,6}$/.test(k)) best[k] = Math.max(best[k] || 0, Math.min(3, v)); });
  const oMax = Math.max(+o.max || 0, o.step), myMax = Math.max(S.max || 0, S.step);
  if (preferOther || oMax > myMax || !S.saved) { S.step = o.step; if (typeof o.n === 'string') S.n = o.n.slice(0, 14); if (typeof o.d === 'string') S.d = o.d.slice(0, 14); if (o.av && typeof o.av === 'object') S.av = o.av; if (o.paint && typeof o.paint === 'object') S.paint = o.paint; if (o.acc && typeof o.acc === 'object') S.acc = o.acc; }
  if (o.look && typeof o.look === 'object' && (o.look.evo || !(S.look && S.look.evo)) && (preferOther || !(S.look && S.look.evo))) S.look = o.look;
  S.best = best; S.max = Math.max(oMax, myMax); S.saved = true;
}
export function exportCode() { save(); return 'AE1-' + btoa(unescape(encodeURIComponent(JSON.stringify(snapshot())))); }
export function importCode(c) { try { const o = JSON.parse(decodeURIComponent(escape(atob(String(c).trim().replace(/^AE1-/, '').replace(/\s+/g, ''))))); if (!okSave(o)) return false; mergeIn(o, true); save(); return true; } catch (e) { return false; } }
export async function initCloud(onChange) {
  try {
    if (__TEST__ || !window.claude || !window.claude.use) return;
    const db = await window.claude.use('db'), user = await window.claude.use('user'); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/game');
    const snap = await ref.get(); if (snap.metadata && snap.metadata.fromCache) return;
    if (snap.exists) { const o = snap.data(); if (okSave(o)) { const before = JSON.stringify(snapshot()); mergeIn(o, false); cloud = ref; try { localStorage.setItem(KEY, JSON.stringify(snapshot())); } catch (e) { } if (JSON.stringify(snapshot()) !== before) onChange && onChange(); pushCloud(); return; } }
    cloud = ref; if (S.saved) pushCloud(); onChange && onChange();
  } catch (e) { }
}

export const $ = s => document.querySelector(s);
export const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fill = t => t.replace(/\{n\}/g, S.n).replace(/\{d\}/g, S.d);
export const ui = $('#ui'), dlgWrap = $('#dlg');
export function setUI(html) { ui.innerHTML = html; }
export const totalStars = () => Object.values(S.best || {}).reduce((a, b) => a + (+b || 0), 0);
export function addStars(k) { S.stars = totalStars(); const e = $('#sc'); if (e) { e.textContent = S.stars; e.parentElement.classList.remove('pulse'); void e.offsetWidth; e.parentElement.classList.add('pulse'); } }

/* ---------- audio ---------- */
let AC = null, master = null, musicGain = null, musicOn = true, timer = null;
export function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .7; master.connect(AC.destination); musicGain = AC.createGain(); musicGain.gain.value = 1; musicGain.connect(master); } catch (e) { AC = null; } }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => { });
  warmVoice();
  return AC;
}
export function tone(f, d = .25, type = 'sine', vol = .25, when = 0, dest) {
  if (!AC) return; const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + d + .05);
}
function noise(d = .2, vol = .2, freq = 1200) {
  if (!AC) return; const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), ch = b.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.buffer = b; s.connect(f); f.connect(g); g.connect(master); s.start();
}
export const sfx = {
  tap: () => tone(880, .08, 'triangle', .12),
  star: () => { tone(1319, .15, 'triangle', .18); tone(1760, .3, 'sine', .14, .07); },
  bump: () => { tone(140, .14, 'sine', .3); noise(.08, .08, 600); },
  slide: () => noise(.35, .06, 3000),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .5, 'triangle', .16, i * .09)),
  oops: () => { tone(392, .2, 'sine', .18); tone(330, .3, 'sine', .18, .15); },
  crack: () => { noise(.1, .25, 2500); tone(900, .1, 'triangle', .1, .03); },
  hit: () => { noise(.4, .35, 400); tone(110, .4, 'sawtooth', .08); },
  ring: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, .3, 'sine', .12, i * .05)),
  paint: () => { const n = [784, 880, 988, 1175, 1319]; tone(n[Math.floor(Math.random() * 5)], .35, 'sine', .14); noise(.15, .05, 5000); },
  whoosh: () => noise(.5, .12, 900)
};
/* background music: soft lo-fi style progression */
const CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]];
const mf = n => 440 * Math.pow(2, (n - 69) / 12);
let beat = 0, tempo = 300;
function tick() {
  if (!AC || !musicOn) return;
  const bar = Math.floor(beat / 8) % 4, b = beat % 8, ch = CH[bar];
  if (b === 0) { ch.forEach(n => tone(mf(n), 2.6, 'sine', .022, 0, musicGain)); tone(mf(ch[0] - 24), 2.4, 'triangle', .07, 0, musicGain); }
  if (b === 4) tone(mf(ch[0] - 24 + 7), 1.1, 'triangle', .05, 0, musicGain);
  const mel = [2, 1, 3, 2, 0, 2, 3, 1][(b + bar * 3) % 8];
  if (b % 2 === 0 || Math.random() < .3) tone(mf(ch[mel] + 12), .7, 'triangle', .03, 0, musicGain);
  if (b % 2 === 1) tone(mf(ch[(b + 1) % 4] + 24), .25, 'sine', .012, 0, musicGain);
  beat++;
}
export function startMusic() { if (!timer) timer = setInterval(tick, tempo); }
export function duckMusic(v) { if (musicGain && AC) musicGain.gain.setTargetAtTime(v, AC.currentTime, .3); }
export function toggleMusic() { audio(); musicOn = !musicOn; return musicOn; }


/* ---------- voice (text to speech) ---------- */
const SS = window.speechSynthesis; let VOICE = null, voiceWarm = false;
const pickVoice = () => { if (!SS) return; const vs = SS.getVoices().filter(v => /^es/i.test(v.lang)); if (!vs.length) return;
  const score = v => (/es[-_]ES/i.test(v.lang) ? 4 : /es[-_](MX|US|419)/i.test(v.lang) ? 2 : 1) + (/google|natural|neural|premium|enhanced|mónica|monica|paulina|helena|elvira|lucia|lucía/i.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
  VOICE = vs.sort((a, b) => score(b) - score(a))[0]; };
if (SS) { pickVoice(); SS.onvoiceschanged = pickVoice; }
const VP = { o: [.95, 1], p: [1.25, 1.02], d: [1.9, 1.1], b: [.55, .92], x: [1, .97], k: [1.45, 1.05], m: [1.6, 1.05], c: [1.05, 1], t: [.7, .94], e: [1.6, 1.1], peng: [1.5, 1.02] };
let TTS = null, ttsDenied = false, ttsBad = 0;
const TV = { o: 'rounded', p: 'airy', d: 'glassy', b: 'rounded', x: 'buttery', k: 'airy', m: 'glassy', c: 'airy', t: 'buttery', e: 'glassy', peng: 'airy' };
try { if (window.claude && window.claude.use) Promise.resolve(window.claude.use('tts')).then(t => { if (t && t.speak) { TTS = t; try { if (!localStorage.getItem('ae-voice2')) { localStorage.setItem('ae-voice2', '1'); S.voice = true; save(); } } catch (e) { } document.dispatchEvent(new Event('voicechange')); } }).catch(() => { }); } catch (e) { }
const hasSS = () => !!SS && !ttsDenied;
export const voiceAvail = () => !ttsDenied && (!!TTS || !!SS);
export const voiceOn = () => S.voice !== false && voiceAvail();
export function stopVoice() { try { TTS && Promise.resolve(TTS.stop()).catch(() => { }); } catch (e) { } try { SS && SS.cancel(); } catch (e) { } }
const cleanTxt = t => String(t).replace(/<[^>]+>/g, ' ').replace(/[«»*…]/g, m => m === '…' ? '...' : ' ').replace(/\s+/g, ' ').trim();
function ssSpeak(clean, who) {
  if (!hasSS()) return; try { SS.cancel(); if (!VOICE) pickVoice();
    const u = new SpeechSynthesisUtterance(clean); u.lang = VOICE ? VOICE.lang : 'es-ES'; if (VOICE) u.voice = VOICE; const [pi, ra] = VP[who] || VP.x; u.pitch = pi; u.rate = ra * .98; u.volume = 1;
    SS.speak(u); } catch (e) { } }
export function speak(text, who = 'x') {
  if (!voiceOn()) return; const clean = cleanTxt(text); if (!clean) return;
  if (TTS && ttsBad < 3) {
    try { SS && SS.cancel(); } catch (e) { }
    const rate = Math.max(.7, Math.min(1.5, (VP[who] || VP.x)[1] * (who === 'b' ? .95 : 1)));
    Promise.resolve(TTS.speak(clean, { voice: TV[who] || 'buttery', rate, language: 'es' })).then(() => { ttsBad = 0; }).catch(e => {
      const c = e && e.code;
      if (c === 'not_granted') { ttsDenied = true; S.voice = false; document.dispatchEvent(new Event('voicechange')); return; }
      if (c === 'unavailable' || c === 'upstream_error' || c === 'rate_limited') { ttsBad++; ssSpeak(clean, who); }
    });
    return;
  }
  ssSpeak(clean, who);
}
export function warmVoice() { if (voiceWarm || !SS || TTS) return; voiceWarm = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; SS.speak(u); } catch (e) { } }
export function toggleVoice() { if (!voiceAvail()) { S.voice = false; return false; } S.voice = !voiceOn(); if (!S.voice) stopVoice(); save(); return voiceOn(); }

/* ---------- dialogue ---------- */
export const WHO = { o: 'Profesora Olivia', d: null, b: 'Bruma Gris', x: 'Narrador', k: 'Brisa', m: 'Marea', c: 'Bruma', t: 'Telmo', e: 'Enredo', peng: 'Copito' };
export const portraits = {};
export let onSpeak = null; export const setOnSpeak = f => onSpeak = f;
export function dialog(lines, done) {
  let i = 0, typing = null, full = '';
  const box = document.createElement('div'); box.className = 'dlgbox'; box.setAttribute('role', 'button'); box.tabIndex = 0;
  dlgWrap.innerHTML = ''; dlgWrap.appendChild(box);
  const show = () => {
    const [w, t] = lines[i]; full = fill(t); onSpeak && onSpeak(w);
    const name = w === 'p' ? S.n : (WHO[w] || S.d), img = portraits[w];
    speak(full, w);
    box.innerHTML = `<div class="por">${img || ''}</div><div class="body"><div class="who">${esc(name)}<button class="rep" aria-label="Repetir voz" title="Escuchar otra vez"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div><div class="txt"></div></div><div class="nx">${i < lines.length - 1 ? 'Toca para seguir' : 'Toca para continuar'}<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></div>`;
    box.querySelector('.rep').onclick = e => { e.stopPropagation(); audio(); if (!voiceOn()) { S.voice = true; save(); document.dispatchEvent(new Event('voicechange')); } speak(full, w); };
    const tx = box.querySelector('.txt'); let k = 0; clearInterval(typing);
    typing = setInterval(() => { k += 2; tx.textContent = full.slice(0, k); if (k % 6 === 0) tone(w === 'd' ? 1300 + Math.random() * 300 : w === 'b' ? 180 : 700 + Math.random() * 100, .04, 'sine', .03); if (k >= full.length) { clearInterval(typing); typing = null; } }, 24);
  };
  const next = () => { audio(); if (typing) { clearInterval(typing); typing = null; box.querySelector('.txt').textContent = full; return; } sfx.tap(); i++; if (i >= lines.length) { dlgWrap.innerHTML = ''; stopVoice(); done(); } else show(); };
  box.onclick = next; box.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } };
  show(); setTimeout(() => box.focus({ preventScroll: true }), 50);
}
export function modal(html, btn, cb, btn2, cb2) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="mc pop">${html}<div class="row"><button class="btn" data-a="1">${btn}</button>${btn2 ? `<button class="btn ghost" data-a="2">${btn2}</button>` : ''}</div></div>`;
  document.body.appendChild(m); const b = m.querySelector('[data-a="1"]'); b.focus();
  const h3 = m.querySelector('h3'), fc = m.querySelector('.fact'); speak((h3 ? h3.textContent + '. ' : '') + (fc ? fc.textContent.replace('¿Sabías que…?', '¿Sabías que... ') : ''), 'o');
  if (fc) fc.insertAdjacentHTML('beforeend', '<button class="rep fr" aria-label="Escuchar otra vez"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>'); const fr = m.querySelector('.fr'); if (fr) fr.onclick = () => { audio(); speak(fc.textContent, 'o'); };
  b.onclick = () => { sfx.tap(); stopVoice(); m.remove(); cb(); };
  if (btn2) m.querySelector('[data-a="2"]').onclick = () => { sfx.tap(); stopVoice(); m.remove(); cb2(); };
}
export function toast(t, ms = 1600) {
  const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.appendChild(e);
  setTimeout(() => e.classList.add('out'), ms); setTimeout(() => e.remove(), ms + 500);
}
export function starsRow(n, max = 3) { let s = ''; for (let i = 0; i < max; i++) s += `<svg viewBox="0 0 24 24" class="${i < n ? 'on' : ''}" style="animation-delay:${.15 + i * .18}s"><path d="M12 2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17l-6 3.3 1.3-6.7-5-4.6 6.8-.8z"/></svg>`; return `<div class="rate">${s}</div>`; }
