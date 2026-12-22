/* CEBİR PATLAT! - 9. Ses sistemi: bütün sesler Web Audio ile üretilir, dosya gerekmez. İlk dokunuştan sonra çalışır. */
(function (kok) {
'use strict';
let ac = null, efektK, muzikK, ana, calan = 0, adim = 0, zaman = 0;
const kur = () => { if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); ana = ac.createDynamicsCompressor(); ana.connect(ac.destination); efektK = ac.createGain(); muzikK = ac.createGain(); efektK.connect(ana); muzikK.connect(ana); Ses.guncelle(); } catch (e) { ac = null; } };
const ton = (f, s, o = {}) => { if (!ac) return; const t = ac.currentTime + (o.b || 0), os = ac.createOscillator(), g = ac.createGain(); os.type = o.tip || 'sine'; os.frequency.setValueAtTime(f, t); if (o.f2) os.frequency.exponentialRampToValueAtTime(o.f2, t + s); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.g || .2, t + (o.gir || .008)); g.gain.exponentialRampToValueAtTime(.0001, t + s); os.connect(g).connect(o.yol || efektK); os.start(t); os.stop(t + s + .02); };
let gurultuB = null; const gurultu = (s, o = {}) => { if (!ac) return; if (!gurultuB) { gurultuB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultuB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = ac.currentTime + (o.b || 0), n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = gurultuB; f.type = o.tip || 'bandpass'; f.frequency.setValueAtTime(o.f || 1800, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + s); f.Q.value = o.q || .8; g.gain.setValueAtTime(o.g || .3, t); g.gain.exponentialRampToValueAtTime(.0001, t + s); n.connect(f).connect(g).connect(o.yol || efektK); n.start(t, Math.random() * .5, s + .05); };
const pat = (b = 0, g = .4) => { gurultu(.07, { b, g, f: 2400, f2: 700 }); ton(420 + Math.random() * 260, .09, { b, g: g * .7, f2: 130, tip: 'triangle' }); };
const S = {
  pat: () => pat(), dugme: () => { ton(300, .07, { g: .18, f2: 190, tip: 'triangle' }); gurultu(.03, { g: .06, f: 900 }); }, tane: () => pat(0, .26),
  dogru() { for (let i = 0; i < 5; i++) pat(i * .06, .42 - i * .06); [659, 831, 988, 1319].forEach((f, i) => ton(f, .22, { b: .12 + i * .07, g: .15 })); },
  altin() { for (let i = 0; i < 7; i++) pat(i * .05, .4); [784, 988, 1175, 1568, 1976].forEach((f, i) => { ton(f, .4, { b: .1 + i * .08, g: .14 }); ton(f * 2, .3, { b: .12 + i * .08, g: .05 }); }); },
  yanlis() { ton(230, .3, { g: .16, f2: 120, tip: 'sawtooth' }); ton(175, .38, { b: .08, g: .12, f2: 82, tip: 'triangle' }); gurultu(.5, { b: .1, g: .12, f: 500, f2: 160, tip: 'lowpass' }); },
  kova() { ton(520, .08, { g: .16, f2: 780, tip: 'triangle' }); ton(780, .12, { b: .06, g: .13, f2: 1040 }); },
  tik: () => ton(1150, .05, { g: .08, tip: 'square' }), say: () => { ton(523, .16, { g: .24, tip: 'triangle' }); ton(262, .2, { g: .14 }); }, basla() { ton(784, .4, { g: .26, tip: 'triangle' }); ton(1175, .4, { b: .05, g: .15 }); pat(.05, .4); },
  gecis() { gurultu(.45, { g: .16, f: 300, f2: 3200 }); [392, 523, 659].forEach((f, i) => ton(f, .2, { b: i * .09, g: .12, tip: 'triangle' })); },
  kupa() { [523, 523, 523, 698, 880, 1047].forEach((f, i) => { const b = [0, .14, .28, .42, .66, .9][i]; ton(f, i > 3 ? .6 : .2, { b, g: .2, tip: 'triangle' }); ton(f / 2, .3, { b, g: .1 }); }); for (let i = 0; i < 12; i++) pat(.9 + i * .08, .25); },
  rozet() { [880, 1109, 1319, 1760].forEach((f, i) => ton(f, .3, { b: i * .06, g: .13 })); }, sicak: () => gurultu(.7, { g: .1, f: 3500, f2: 5200, tip: 'highpass' }), kurtar() { [440, 554, 659].forEach((f, i) => ton(f, .2, { b: i * .08, g: .14, tip: 'triangle' })); }
};
/* hafif sinema atmosferi: yavaş, çok alçak sesli müzik kutusu ezgisi */
const EZGI = [64, 0, 67, 0, 72, 0, 71, 67, 69, 0, 65, 0, 62, 0, 0, 0, 62, 0, 65, 0, 71, 0, 69, 65, 67, 0, 64, 0, 60, 0, 0, 0, 60, 0, 64, 0, 69, 0, 67, 64, 65, 0, 69, 0, 74, 0, 72, 69, 71, 0, 67, 0, 74, 0, 71, 67, 72, 0, 0, 67, 64, 0, 0, 0], BAS = [48, 53, 50, 43, 45, 53, 43, 48], hz = n => 440 * 2 ** ((n - 69) / 12);
const calistir = () => { if (!ac || ac.state !== 'running') return; const v = .235; while (zaman < ac.currentTime + .5) { if (zaman < ac.currentTime) zaman = ac.currentTime + .05; const b = zaman - ac.currentTime, n = EZGI[adim % 64]; if (n) { ton(hz(n), .7, { b, g: .1, yol: muzikK }); ton(hz(n + 12), .35, { b, g: .025, yol: muzikK }); } const o = BAS[(adim >> 3) % 8]; if (adim % 8 === 0) ton(hz(o), .5, { b, g: .13, tip: 'triangle', yol: muzikK }); if (adim % 8 === 4) [o + 7, o + 12].forEach(x => ton(hz(x), .22, { b, g: .045, tip: 'triangle', yol: muzikK })); if (adim % 4 === 2) gurultu(.04, { b, g: .025, f: 6000, tip: 'highpass', yol: muzikK }); adim++; zaman += v; } };
const Ses = {
  ac() { kur(); if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); if (!calan && ac) calan = setInterval(calistir, 180); },
  cal(ad) { if (!ac || !kok.Ayar.efekt || !S[ad]) return; try { S[ad](); } catch (e) {} },
  guncelle() { if (!ac) return; efektK.gain.value = kok.Ayar.efekt ? .9 : 0; muzikK.gain.setTargetAtTime(kok.Ayar.muzik ? .32 : 0, ac.currentTime, .1); },
  sus() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); }, devam() { if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); }
};
kok.Ses = Ses;
})(typeof globalThis !== 'undefined' ? globalThis : this);
