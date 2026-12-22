/* CEBİR PATLAT! - 13. Ekran yöneticisi, yerleşim ölçüleri, ortak bileşenler, iletişim kutuları */
(function (kok) {
'use strict';
const { $, G, Efekt, Ses, Ayar, kac } = kok, B = document.body, KOK = document.documentElement;

/* ---------- yerleşim ---------- */
const Yer = { sahne: false, dikey: true, W: 0, H: 0,
  olc() {
    const W = innerWidth, H = innerHeight, o = W / H, s = KOK.style, c = kok.Ayar && kok.Ayar.cihaz; const sahne = c === 'telefon' ? false : c === 'tahta' ? o >= 1.3 && H >= 500 && W >= 900 : o >= 1.45 && H >= 560 && W >= 960;
    let sw, sh; if (o >= 16 / 9) { sw = W; sh = W * 9 / 16; if (sh > H * 1.13) { sh = H * 1.0; sw = sh * 16 / 9; } } else { sh = H; sw = H * 16 / 9; if (sw > W * 1.13) { sw = W; sh = W * 9 / 16; } }
    const kucuk = Math.min(W, H), kok_ = sahne ? Math.max(14.5, Math.min(sh, H) / 45) : W < H ? Math.max(14.2, Math.min(W / 24.4, H / 47, 21)) : Math.max(13.2, Math.min(H / 27, W / 58, 19));
    s.fontSize = kok_.toFixed(2) + 'px'; s.setProperty('--sw', sw + 'px'); s.setProperty('--sh', sh + 'px'); s.setProperty('--u', sh / 100 + 'px'); s.setProperty('--vh', H + 'px'); s.setProperty('--simge', (sahne ? Math.max(64, sh * .089) : kucuk < 350 ? 48 : kucuk < 700 ? 54 : 64) + 'px');
    const eski = this.sahne; this.sahne = sahne; this.dikey = W < H; this.W = W; this.H = H; B.dataset.yer = sahne ? 'sahne' : 'duz'; B.dataset.yon = W < H ? 'dikey' : 'yatay'; if (kucuk >= 700 && !sahne) B.dataset.genis = 1; else delete B.dataset.genis;
    Efekt.boyut(); return eski !== sahne;
  } };

/* ---------- ekran yöneticisi: her geçişte zamanlayıcı, dinleyici ve animasyonlar temizlenir ---------- */
const tanim = {}; let simdi = '', veri = null, temiz = [];
const Ekran = {
  tanim: (ad, f) => { tanim[ad] = f; }, get ad() { return simdi; }, get veri() { return veri; }, get temizlik() { return temiz.length; },
  git(ad, v = {}, sessiz) {
    const t = temiz; temiz = []; t.forEach(f => { try { f(); } catch (e) {} }); Efekt.temizle(); Pencere.kapat(); $('#bildirim').hidden = true; simdi = ad; veri = v; B.classList.toggle('oyunda', ad === 'oyun'); B.dataset.ekran = ad;
    const k = document.createElement('section'); k.className = 'ekran giris'; k.dataset.ekran = ad; $('#uygulama').replaceChildren(k); araclar(ad); tanim[ad](k, v); hizala(k);
    if (!sessiz && ad !== 'oyun') Ses.cal('gecis'); if (Ekran.klavye) { const o = k.querySelector('[data-odak]') || k.querySelector('button'); if (o) o.focus({ preventScroll: true }); }
  },
  yenile() { if (simdi && simdi !== 'oyun') { this.git(simdi, veri, true); } else if (simdi) hizala($('#uygulama')); },
  sonra(f, ms) { const z = setTimeout(f, ms); temiz.push(() => clearTimeout(z)); return z; }, tekrarla(f, ms) { const z = setInterval(f, ms); temiz.push(() => clearInterval(z)); return z; },
  dinle(h, o, f, a) { h.addEventListener(o, f, a); temiz.push(() => h.removeEventListener(o, f, a)); }, kapanista(f) { temiz.push(f); }, klavye: false
};
addEventListener('keydown', e => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') Ekran.klavye = true; }, true); addEventListener('pointerdown', () => { Ekran.klavye = false; }, true);

/* ---------- bileşenler ---------- */
const dugme = (g, yazi, o = {}) => `<button type="button" class="dugme ${o.s || ''}" ${o.id ? `id="${o.id}"` : ''} style="--g:var(--d_${g})${o.st ? ';' + o.st : ''}" ${o.e || ''} aria-label="${kac(o.et || yazi)}">${o.s && /ikon/.test(o.s) ? '' : kac(yazi)}</button>`;
const tas = (yazi, o = {}) => `<button type="button" class="tas ${o.s || ''}" ${o.id ? `id="${o.id}"` : ''} ${o.e || ''} ${o.t ? `style="--t:var(--tas_${o.t})"` : ''}>${yazi}</button>`;
const cer = (tur, ic, o = {}) => { const m = G.man['sus_' + tur]; return `<div class="cer ${o.s || ''}" style="--c:var(--c_${tur});${m ? `--se:${m.en};--su:${m.ust}` : ''}${o.st ? ';' + o.st : ''}" ${o.e || ''}>${m && !o.sussuz ? G.html('sus_' + tur, 'sus') : ''}${ic}</div>`; };
const GI = { termo: [1.42, 178], misir: [1.5, 190], puan: [1.42, 178], seri: [1.5, 190], ilerleme: [1.62, 196], takim: [1.7, 215] };
const gos = (t, ic, o = {}) => `<span class="gos ${o.s || ''}" ${o.id ? `id="${o.id}"` : ''} style="--g:var(--g_${t});--gi:${GI[t][0]};--gs:${GI[t][1]}" ${o.et ? `aria-label="${o.et}"` : ''}>${ic}</span>`;
const yildizlar = (n, b) => `<span class="yild ${b ? 'buyuk' : ''}" role="img" aria-label="3 yıldızdan ${n}">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</span>`;
const kovaR = [['kirmizi', '#D3242C'], ['turkuaz', '#0A8E95'], ['mor', '#7A35B5'], ['yesil', '#5E8F0B']];
/* kova: arka katman + mısır yığını + ön katman. Doluluk mısır sayısına göre artar. */
const YIG = (() => { const l = []; [[72, 5], [60, 5], [48, 4], [36, 3], [26, 2], [16, 1]].forEach(([y, n], k) => { for (let i = 0; i < n; i++) l.push([(100 - (n * 21 + 5)) / 2 + i * 21, y + (i % 2) * 4, (i * 47 + k * 33) % 360]); }); return l; })();
const yiginHtml = n => YIG.slice(0, Math.min(YIG.length, n)).map(p => `<img src="${G.url('t_patlamis')}" alt="" style="left:${p[0]}%;top:${p[1]}%;transform:rotate(${p[2]}deg)">`).reverse().join('');
const kova = (i, t, o = {}) => { const r = kovaR[i][0]; return `<div class="kova ${o.s || ''}" data-kova="${i}"><div class="kk">${G.html(`kova_${r}_arka`)}<div class="yig">${yiginHtml(o.dolu ?? t.misir)}</div>${G.html(`kova_${r}_on`)}<div class="ad">${kac(t.ad)}</div>${o.puansiz ? '' : `<div class="pu">${t.puan}</div>`}</div><div class="kb"><b>${kac(t.ad)}</b>${o.puansiz ? '' : `<span class="pu2">${t.puan}</span>`}</div></div>`; };
/* 16:9 sahne: konumlar yüzde. n: basılı düğmenin üstüne tam oturan etkileşim alanı */
const yuz = (x, y, w, h) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
const nokta = (s, r, etiket, o = {}) => `<button type="button" class="nokta ${o.s || ''}" ${o.id ? `id="${o.id}"` : ''} style="${yuz(...r)};background-image:var(--${s});--nx:${r[0]};--ny:${r[1]};${o.yr ? `--yr:${o.yr};` : ''}" aria-label="${kac(etiket)}" ${o.e || ''}>${o.ic || ''}</button>`;
const hizala = k => { const w = parseFloat(KOK.style.getPropertyValue('--sw')), h = parseFloat(KOK.style.getPropertyValue('--sh')); k.querySelectorAll('.nokta').forEach(n => { n.style.backgroundPosition = `${-n.style.getPropertyValue('--nx') / 100 * w}px ${-n.style.getPropertyValue('--ny') / 100 * h}px`; }); };
const sahne = (s, ic) => `<div class="dolgu" style="background-image:var(--${s})"></div><div class="sahne" style="background-image:var(--${s})">${ic}</div>`;
const duz = (tabela, ad, ic, o = {}) => `<div class="duz ${o.s || ''} ${o.resim ? 'resim' : ''}" ${o.resim ? `style="background-image:var(--${o.resim})"` : ''}>${o.resim ? '' : '<div class="tezgah"></div>'}${tabela ? `<h1 class="tabela" style="line-height:0">${G.html(tabela, '', ad)}</h1>` : ''}<div class="ic">${ic}</div></div>`;

/* sağ üst araçlar */
function araclar(ad) {
  const a = $('#araclar'); a.hidden = ad === 'yukleme' || ad === 'oyun'; const geri = { cihaz: 'menu', oyuncu: 'cihaz', isim: 'oyuncu', mod: 'oyuncu', nasil: 'menu', rozetler: 'menu', ogretmen: 'menu' }[ad];
  const sg = Yer.sahne; a.innerHTML = (geri && !(sg && ad === 'oyuncu') ? dugme('geri', 'Geri', { s: 'ikon', id: 'a-geri', st: '--h:3rem' }) : '') + dugme(Ayar.efekt || Ayar.muzik ? 'sesac' : 'seskapat', Ayar.efekt || Ayar.muzik ? 'Sesi kapat' : 'Sesi aç', { s: 'ikon', id: 'a-ses', st: '--h:3rem' }) + (sg || Yer.W > 700 ? dugme('tam', 'Tam ekran', { s: 'ikon', id: 'a-tam', st: '--h:3rem' }) : '');
  const g = $('#a-geri'); if (g) g.onclick = () => { Ses.cal('dugme'); Ekran.git(geri === 'oyuncu' && ad === 'mod' && kok.Akis.takim > 1 ? 'isim' : geri); }; $('#a-ses').onclick = () => { sesDegis(); araclar(ad); }; const t = $('#a-tam'); if (t) t.onclick = tamEkran;
}
const sesDegis = () => { const ac = !(Ayar.efekt || Ayar.muzik); Ayar.efekt = Ayar.muzik = ac; kok.ayarYaz(); Ses.ac(); Ses.guncelle(); Ses.cal('dugme'); };
const tamMi = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function tamEkran() { const e = KOK, p = tamMi() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (e.requestFullscreen || e.webkitRequestFullscreen || (() => { bildir('Bu tarayıcıda tam ekran açılamıyor.'); })).call(e); if (p && p.catch) p.catch(() => bildir('Tam ekran burada açılmıyor. Oyunu kendi sekmesinde aç.')); }

/* ---------- iletişim kutusu ve bildirim ---------- */
let kapatF = null, oncekiOdak = null;
const Pencere = {
  get acik() { return !$('#katman').hidden; },
  ac({ baslik, ic, dugmeler = [], gen, kapanir = true, kur }) {
    this.kapat(); oncekiOdak = document.activeElement; const k = $('#katman'); k.style.setProperty('--gen', gen || '34rem'); k.innerHTML = `<div class="pencere" role="dialog" aria-modal="true" aria-labelledby="pb"><h2 id="pb">${baslik}</h2>${ic ? `<div class="kaydir">${ic}</div>` : ''}<div class="sira">${dugmeler.map((d, i) => dugme(d.g, d.y, { e: `data-p="${i}"`, st: '--h:3.6rem' })).join('')}</div></div>`; k.hidden = false;
    k.onclick = e => { const b = e.target.closest('[data-p]'); if (b) { Ses.cal('dugme'); const d = dugmeler[b.dataset.p]; if (!d.kalsin) this.kapat(); d.f && d.f(); } else if (e.target === k && kapanir) this.kapat(); };
    kapatF = kapanir ? () => this.kapat() : null; if (kur) kur(k); const o = k.querySelector('[data-p]'); if (o) o.focus({ preventScroll: !Ekran.klavye }); if (!Ekran.klavye && o) o.blur(), k.querySelector('.pencere').setAttribute('tabindex', '-1'), k.querySelector('.pencere').focus({ preventScroll: true });
  },
  kapat() { const k = $('#katman'); if (k.hidden) return; k.hidden = true; k.innerHTML = ''; k.onclick = null; if (oncekiOdak && oncekiOdak.isConnected) oncekiOdak.focus({ preventScroll: true }); }, kacis() { if (kapatF) kapatF(); }
};
document.addEventListener('keydown', e => { if (!Pencere.acik) return; if (e.key === 'Escape') { e.stopPropagation(); Pencere.kacis(); } if (e.key === 'Tab') { const l = [...$('#katman').querySelectorAll('button,input')].filter(x => !x.disabled); if (!l.length) return; const i = l.indexOf(document.activeElement), n = e.shiftKey ? i - 1 : i + 1; if (n < 0 || n >= l.length || i < 0) { e.preventDefault(); l[(n + l.length) % l.length].focus(); } } }, true);
let bz = 0; const bildir = (m, ms = 3200) => { const b = $('#bildirim'); b.textContent = m; b.hidden = false; clearTimeout(bz); bz = setTimeout(() => { b.hidden = true; }, ms); };

/* ---------- ayar formu: aynı bileşen kurulum, öğretmen paneli ve ayarlarda kullanılır ---------- */
const secim = (ad, bas, l, sec, o = {}) => `<fieldset data-f="${ad}"${o.coklu ? ' data-coklu="1"' : ''}><legend>${bas}</legend><div class="sec" style="--e:${o.e || '4.4rem'}" role="${o.coklu ? 'group' : 'radiogroup'}">${l.map(([v, y]) => { const s = o.coklu ? sec.includes(v) : sec === v; return `<button type="button" class="tas" data-v="${v}" ${o.coklu ? `aria-pressed="${s}"` : `role="radio" aria-checked="${s}"`}>${y}</button>`; }).join('')}</div>${o.alt ? `<small>${o.alt}</small>` : ''}</fieldset>`;
/* o: çalışılan ayar nesnesi, degis(ad, değer) */
function formBagla(k, o, degis) {
  k.addEventListener('click', e => { const b = e.target.closest('.sec .tas'); if (!b) return; const f = b.closest('fieldset'), ad = f.dataset.f, v = /^-?\d+$/.test(b.dataset.v) ? +b.dataset.v : b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : b.dataset.v; Ses.cal('dugme');
    if (f.dataset.coklu) { const l = o[ad]; if (l.includes(v)) { if (l.length === 1 && ad === 'bolumler') return bildir('En az bir bölüm seçili olmalı.'); o[ad] = l.filter(x => x !== v); } else o[ad] = [...l, v].sort(); b.setAttribute('aria-pressed', o[ad].includes(v)); }
    else { o[ad] = v; f.querySelectorAll('.tas').forEach(x => x.setAttribute('aria-checked', x === b)); } degis && degis(ad, v, f); });
}
Object.assign(kok, { Yer, Ekran, Pencere, bildir, dugme, tas, cer, gos, yildizlar, kova, kovaR, yiginHtml, YIG, yuz, nokta, hizala, sahne, duz, araclar, sesDegis, tamEkran, tamMi, secim, formBagla });
})(typeof globalThis !== 'undefined' ? globalThis : this);
