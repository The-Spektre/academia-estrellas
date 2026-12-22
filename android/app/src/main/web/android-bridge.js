/* Conecta el juego con Android: voz del dispositivo y botón Atrás. */
(function () {
  var native = window.AndroidVoice;
  if (native) {
    var voices = [{ name: 'Voz del dispositivo', lang: 'es-ES', localService: true, default: true, voiceURI: 'android' }];
    var synth = {
      onvoiceschanged: null, speaking: false, pending: false, paused: false,
      getVoices: function () { return voices; },
      speak: function (u) { if (u.volume === 0 || !String(u.text).trim()) return; native.speak(String(u.text), +u.pitch || 1, +u.rate || 1); },
      cancel: function () { native.stop(); }
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      value: function (text) { this.text = text; this.pitch = 1; this.rate = 1; this.volume = 1; }, configurable: true, writable: true
    });
  }
  /* Devuelve true si el juego ha usado el botón Atrás; si no, Android deja la app en segundo plano. */
  window.__androidBack = function () {
    var back = document.querySelector('#amback');
    if (back) { back.click(); return true; }
    var top = document.querySelector('#top'), map = document.querySelector('#mapb');
    if (top && !top.hidden && map) { map.click(); return true; }
    return false;
  };
})();
