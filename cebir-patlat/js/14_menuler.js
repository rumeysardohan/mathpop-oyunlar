/* CEBİR PATLAT! - 14. Menü, cihaz, oyuncu, isim, mod, zorluk, ayar, nasıl oynanır, harita, geçiş, geri sayım, ayarlar, rozetler */
(function (kok) {
'use strict';
const { $, G, Yer, Ekran, Pencere, bildir, dugme, tas, cer, yildizlar, kova, kovaR, yuz, nokta, sahne, duz, secim, formBagla, Ayar, ayarYaz, Ses, Efekt, Pitir, Kare, Oyun, Profil, Depo, ROZET, soz, mat, kac } = kok;
const BOLUM = kok.Ortak.BOLUM, BECERI = kok.Ortak.BECERI, KAZANIM = kok.Ortak.KAZANIM;
const tik = (k, l) => { for (const s in l) k.querySelectorAll(s).forEach(b => b.addEventListener('click', e => { Ses.ac(); Ses.cal('dugme'); l[s](e, b); })); };

/* kurulum akışında seçilenler */
const Akis = { takim: 1, mod: 'macera', bolum: 0 };
const oyunKur = (a = {}) => Object.assign({ mod: Akis.mod, cihaz: Ayar.cihaz, takim: Akis.takim, adlar: Akis.takim > 1 ? Ayar.adlar : ['Mısırlarım'], bolumler: Ayar.bolumler, soru: Akis.takim > 1 ? Ayar.soruTakim : Ayar.soru, zorluk: Ayar.zorluk, sure: Ayar.sure, ipucu: Ayar.ipucu, puanlama: Ayar.puanlama, otomatik: Ayar.otomatik, beceriler: [] }, a);
/* oyunu başlatır: geçiş ekranı -> geri sayım -> soru */
function oyunBaslat(a) { const o = oyunKur(a); if (o.takim > 1) { o.ofset = Depo.yerel.al('takim', 0); Depo.yerel.koy('takim', (o.ofset + 1) % 12); } const S = kok.S = Oyun.baslat(o); S.kaynak = a || {}; Ekran.git('gecis', { S }); }
const kayitliOyun = () => { const s = Depo.yerel.al('aktif', null); return s && s.surum === 2 && !s.bitti ? s : null; };

/* ---------- ana menü ---------- */
const AMPUL = [[296, 57], [381, 32], [456, 28], [540, 27], [677, 26], [768, 38], [883, 26], [973, 28], [1061, 37], [1149, 29], [1257, 26], [1331, 29], [1425, 60], [1430, 133], [1397, 193], [1310, 208], [1210, 203], [1118, 201], [1024, 198], [940, 196], [858, 194], [767, 187], [665, 196], [586, 188], [482, 200], [388, 212], [300, 198], [266, 127]];
Ekran.tanim('menu', k => {
  const dv = kayitliOyun(), ana = dugme('basla', 'Oyuna Başla', { s: 'buyuk nabiz', id: 'm-basla', e: 'data-odak' }) + (dv ? dugme('devam', 'Devam Et', { id: 'm-devam' }) : ''), alt = `<div class="iki">${dugme('ipucu', 'Nasıl Oynanır?', { id: 'm-nasil' })}${dugme('ileri', 'Başarılarım', { id: 'm-rozet' })}${dugme('geri', 'Öğretmen', { id: 'm-ogr' })}${dugme('ayar', 'Ayarlar', { id: 'm-ayar' })}</div>`;
  if (Yer.sahne) {
    k.innerHTML = sahne('s_menu', AMPUL.map((p, i) => `<i class="ampul" style="left:${p[0] / 16.72}%;top:${p[1] / 9.41}%;--i:${i}"></i>`).join('') + `<svg class="kirp" viewBox="0 0 1672 941" style="${yuz(0, 0, 100, 100)}" aria-hidden="true"><defs><radialGradient id="kg" cx="50%" cy="38%" r="62%"><stop offset="0" stop-color="#FBE2B9"/><stop offset=".7" stop-color="#EFC896"/><stop offset="1" stop-color="#D9A877"/></radialGradient></defs><g fill="url(#kg)"><ellipse cx="1315" cy="427" rx="29" ry="30" transform="rotate(8 1315 427)"/><ellipse cx="1386" cy="452" rx="32" ry="34" transform="rotate(12 1386 452)"/></g><path d="M1292 428q23 17 46 0M1360 455q26 19 52 0" fill="none" stroke="#24150f" stroke-width="6.5" stroke-linecap="round"/></svg><div class="menu-ic"><h1 class="gizli">Cebir Patlat!</h1><p class="slogan">Matematiğin en patlamış hâli!</p>${ana}${alt}</div>`);
    Ekran.tekrarla(() => { const s = $('.sahne').getBoundingClientRect(), x = s.left + s.width * (.16 + Math.random() * .13), y = s.top + s.height * (.5 + Math.random() * .08); Efekt.oynat('zipla', x, y, s.height * .1, { fps: 10 }); if (Math.random() < .5) Efekt.sac('t_patlamis', s.left + s.width * .218, s.top + s.height * .47, 2, s.height * .045, .7); }, 1500);
  } else {
    k.innerHTML = duz('t_logo', 'Cebir Patlat!', `<div class="pitir" id="m-p"></div><div class="kutu-d"><p class="slogan">Matematiğin en patlamış hâli!</p>${ana}${alt}</div>`, { s: 'menu-duz' });
    const p = Pitir($('#m-p')); p.durum('bekleme'); Ekran.kapanista(p.bitir); Ekran.tekrarla(() => { const r = $('#m-p').getBoundingClientRect(); Efekt.sac('t_patlamis', r.left + r.width / 2, r.top + r.height * .3, 3, 34, .75); p.durum(Math.random() < .5 ? 'sevinme' : 'bekleme'); }, 4200);
  }
  tik(k, { '#m-basla': () => Ekran.git('cihaz'), '#m-devam': () => { kok.S = kayitliOyun(); if (kok.S) Ekran.git('oyun', { S: kok.S, devam: true }); }, '#m-nasil': () => Ekran.git('nasil'), '#m-rozet': () => Ekran.git('rozetler'), '#m-ogr': () => Ekran.git('ogretmen'), '#m-ayar': () => Ekran.git('ayarlar', { geri: 'menu' }) });
});

/* ---------- cihaz seçimi ---------- */
Ekran.tanim('cihaz', k => {
  const alg = Yer.sahne ? 'tahta' : 'telefon', sec = Ayar.cihaz || alg, kart = (id, g, b, a) => `<button type="button" class="kart" role="radio" aria-checked="${sec === id}" data-c="${id}" style="--kr:${Yer.sahne ? 15 : 8}rem">${G.html(g)}<span><b>${b}</b><br><small>${a}</small></span></button>`;
  const ic = `<h2>Nerede oynuyorsun?</h2><div class="izgara" role="radiogroup" aria-label="Cihaz">${kart('tahta', 'p_isaret', 'Akıllı tahta', 'Büyük yazılar, takımlar, öğretmen kontrolü')}${kart('telefon', 'p_konusma', 'Telefon ve tablet', 'Dikey ve yatay oynanır, kişisel ilerleme')}</div><p class="slogan">Bu cihaz için önerilen: ${alg === 'tahta' ? 'Akıllı tahta' : 'Telefon ve tablet'}</p>${dugme('devam', 'Devam Et', { id: 'c-dv', st: '--h:4.2rem', e: 'data-odak' })}`;
  k.innerHTML = duz(Yer.sahne ? '' : 't_logo', 'Cebir Patlat!', ic, { resim: 's_bufe' }); let s = sec;
  tik(k, { '[data-c]': (e, b) => { s = b.dataset.c; k.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-checked', x === b)); }, '#c-dv': () => { Ayar.cihaz = s; ayarYaz(); Yer.olc(); Ekran.git('oyuncu'); } });
});

/* ---------- oyuncu / takım seçimi ---------- */
Ekran.tanim('oyuncu', k => {
  let n = Akis.takim; const git = () => { Akis.takim = n; if (n > 1) { Ayar.takim = n; ayarYaz(); Ekran.git('isim'); } else Ekran.git('mod'); };
  const L = ['Tek oyuncu', '2 takım', '3 takım', '4 takım'];
  if (Yer.sahne) { const R = [[6.3, 25.7, 21.1, 41.6], [28.1, 25.8, 21.3, 41.5], [50.2, 25.8, 21.5, 41.5], [72.4, 25.8, 21.8, 41.5]]; k.innerHTML = sahne('s_oyuncu', `<h1 class="gizli" style="position:absolute">Oyuncu seçimi</h1>` + R.map((r, i) => nokta('s_oyuncu', r, L[i], { yr: '3rem', e: `role="radio" data-n="${i + 1}" aria-checked="${n === i + 1}"` })).join('') + nokta('s_oyuncu', [32.4, 71.8, 35.2, 17.6], 'Devam Et', { id: 'o-dv', yr: '5rem' }) + nokta('s_oyuncu', [6.9, 5, 7.7, 13.6], 'Geri', { id: 'o-geri', yr: '50%' })); }
  else { const kv = i => `<span class="kovalar3">${kovaR.slice(0, i).map(r => `<span style="position:relative;width:${i > 3 ? 2.9 : 3.6}rem">${G.html(`kova_${r[0]}_on`)}</span>`).join('')}</span>`; k.innerHTML = duz('t_oyuncu', 'Oyuncu seçimi', `<div class="izgara" role="radiogroup" aria-label="Oyuncu sayısı" style="--kr:6.2rem">${L.map((y, i) => `<button type="button" class="kart" role="radio" data-n="${i + 1}" aria-checked="${n === i + 1}">${i ? kv(i + 1) : G.html('p_isaret')}<b>${y}</b></button>`).join('')}</div>${dugme('devam', 'Devam Et', { id: 'o-dv', st: '--h:4rem' })}`); }
  tik(k, { '[data-n]': (e, b) => { n = +b.dataset.n; k.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-checked', x === b)); }, '#o-dv': git, '#o-geri': () => Ekran.git('cihaz') });
});

/* ---------- takım isimleri ---------- */
Ekran.tanim('isim', k => {
  const n = Akis.takim; k.innerHTML = duz('t_oyuncu', 'Oyuncu seçimi', `<div class="pencere"><h2 style="color:var(--kahve);text-shadow:none;margin-bottom:.6rem">Takımların adı ne olsun?</h2><div class="form">${Ayar.adlar.slice(0, n).map((a, i) => `<label class="adk"><span>${G.html(`kova_${kovaR[i][0]}_on`)}</span><span><span class="gizli">${i + 1}. takımın adı</span><input type="text" id="ad${i}" maxlength="16" autocomplete="off" value="${kac(a)}"></span></label>`).join('')}<small>Gerçek ad ve soyad yazmayın, takma ad yeterli.</small></div></div>${dugme('devam', 'Devam Et', { id: 'i-dv', st: '--h:4rem' })}`);
  k.addEventListener('input', e => { const i = +e.target.id.slice(2); Ayar.adlar[i] = e.target.value; ayarYaz(); });
  tik(k, { '#i-dv': () => { const v = kok.AYAR0.adlar; for (let i = 0; i < 4; i++) Ayar.adlar[i] = (Ayar.adlar[i] || '').trim() || v[i]; const l = Ayar.adlar.slice(0, n).map(a => a.toLocaleLowerCase('tr')); if (new Set(l).size < n) return bildir('Her takımın adı farklı olmalı.'); ayarYaz(); Ekran.git('mod'); } });
});

/* ---------- oyun modu ---------- */
const MODG = { macera: 't_kral', hizli: 't_hiz', serbest: 't_patlamis', gunluk: 't_bonus', yanlis: 't_yanmis', kesif: 't_gizemli', sirali: 't_altin', ilkbilen: 't_kizaran' };
Ekran.tanim('mod', k => {
  const tk = Akis.takim > 1, l = Object.entries(Oyun.MOD).filter(([, m]) => tk ? m.takim : m.tek), g = Depo.yerel.al('gunluk', {}), bg = gun(); const ek = id => id === 'gunluk' && g.son === bg ? ' Bugünkü bitti.' : id === 'yanlis' ? ` Bekleyen: ${Depo.yanlislar.size}` : '';
  k.innerHTML = duz(Yer.sahne ? '' : 't_logo', 'Cebir Patlat!', `<h2>Nasıl oynamak istersin?</h2><div class="izgara" style="--kol:${Yer.dikey && !document.body.dataset.genis ? 1 : tk ? 2 : Yer.sahne ? 3 : 2}">${l.map(([id, m]) => `<button type="button" class="kart ${Yer.sahne ? '' : 'yatik'}" data-m="${id}" style="--kr:${Yer.sahne ? (tk ? 12 : 7.4) : 3.7}rem">${G.html(MODG[id])}<span><b>${m.ad}</b>${Yer.sahne ? '<br>' : ''}<small>${m.alt}${ek(id)}</small></span></button>`).join('')}</div>`, { resim: 's_bufe' });
  tik(k, { '[data-m]': (e, b) => modSec(b.dataset.m) });
});
const gun = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function modSec(m) {
  Akis.mod = m;
  if (m === 'gunluk') { const g = Depo.yerel.al('gunluk', {}); let h = 7; for (const c of gun()) h = Math.imul(h, 31) + c.charCodeAt(0) >>> 0; const bas = () => oyunBaslat({ soru: 5, zorluk: 'karisik', tohum: h, bolumler: [1, 2, 3, 4], sure: 0 }); if (g.son === gun()) return Pencere.ac({ baslik: 'Bugünkü görevi bitirdin', ic: `<p>Üst üste ${g.gun || 1} gündür oynuyorsun. Yarın yeni sorular seni bekliyor.</p>`, dugmeler: [{ g: 'tekrar', y: 'Bir tur daha', f: () => oyunBaslat({ soru: 5, sure: 0 }) }, { g: 'geri', y: 'Geri' }] }); return bas(); }
  if (m === 'yanlis') { const l = [...Depo.yanlislar.values()].slice(-5).reverse(); if (!l.length) return Pencere.ac({ baslik: 'Yanık tane yok', ic: '<p>Bekleyen yanlış sorun bulunmuyor. Önce bir oyun oyna, yanlışların burada birikir.</p>', dugmeler: [{ g: 'basla', y: 'Hızlı oyna', f: () => modSec('hizli') }, { g: 'geri', y: 'Geri' }] }); return oyunBaslat({ liste: l, soru: l.length, sure: 0, bolumler: [0] }); }
  Ekran.git('zorluk');
}

/* ---------- zorluk ---------- */
const ZOR = [['kolay', 't_normal', 'Kolay', 'Pozitif sayılar, kısa ifadeler'], ['orta', 't_patlamis', 'Orta', 'Negatif katsayılar, parantez'], ['zor', 't_kizaran', 'Zor', 'Üslü terimler, özdeşlikler'], ['karisik', 't_gizemli', 'Karışık', 'Kolaydan zora doğru ilerler']], ZAD = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor', karisik: 'Karışık' };
Ekran.tanim('zorluk', k => {
  k.innerHTML = duz(Yer.sahne ? '' : 't_logo', 'Cebir Patlat!', `<h2>Zorluk seç</h2><div class="izgara" style="--kol:${Yer.sahne ? 4 : 2}">${ZOR.map(z => `<button type="button" class="kart" data-z="${z[0]}" style="--kr:${Yer.sahne ? 11 : 5}rem">${G.html(z[1])}<span><b>${z[2]}</b><br><small>${z[3]}</small></span></button>`).join('')}</div><div class="sira">${dugme('geri', 'Geri', { id: 'z-g' })}</div>`, { resim: 's_bufe' });
  tik(k, { '#z-g': () => Ekran.git('mod'), '[data-z]': (e, b) => { Ayar.zorluk = b.dataset.z; ayarYaz(); if (Akis.mod === 'macera') Ekran.git('harita'); else if (Akis.mod === 'hizli') oyunBaslat({ soru: 10, sure: Ayar.sure }); else Ekran.git('kurulum'); } });
});

/* ---------- oyun ayarları ---------- */
const SURELER = [[15, '15 sn'], [30, '30 sn'], [45, '45 sn'], [60, '60 sn'], [0, 'Süresiz']];
const bolumSec = o => secim('bolumler', 'Bölümler', [1, 2, 3, 4].map(b => [b, BOLUM[b]]), o.bolumler, { coklu: 1, e: '8.6rem' });
const sayiSec = (o, n, ilk) => { const ad = n > 1 ? 'soruTakim' : 'soru', L = n > 1 && !ilk ? [3, 5, 10] : [3, 5, 10, 15, 20], v = o[ad], oz = !L.includes(v); return `<div data-sayi="${ad}">${secim(ad, n > 1 && !ilk ? 'Takım başına, her bölümde soru sayısı' : 'Her bölümde soru sayısı', [...L.map(x => [x, x]), [-1, oz ? `Özel: ${v}` : 'Özel']], oz ? -1 : v, { alt: `<span data-ozet></span>` })}</div>`; };
const sayiOzet = (k, o, n, ilk) => { const e = k.querySelector('[data-ozet]'); if (!e) return; const s = n > 1 ? o.soruTakim : o.soru, b = o.bolumler.length; e.textContent = n > 1 && !ilk ? `${n} takım × ${s} soru × ${b} bölüm = toplam ${n * s * b} soru. Her takım ${s * b} soru çözer.` : n > 1 ? `Sorular ortaktır. Toplam ${s * b} soru sorulur.` : `Toplam ${s * b} soru.`; };
const ozelSayi = (o, ad, son) => Pencere.ac({ baslik: 'Kaç soru olsun?', ic: `<input type="number" id="oz" min="1" max="40" inputmode="numeric" value="${o[ad] > 0 ? o[ad] : 8}" aria-label="Soru sayısı"><p>1 ile 40 arasında bir sayı yaz.</p>`, dugmeler: [{ g: 'basla', y: 'Tamam', kalsin: true, f: () => { const v = Math.round(+$('#oz').value); if (!(v >= 1 && v <= 40)) return bildir('1 ile 40 arasında bir sayı yaz.'); Pencere.kapat(); o[ad] = v; son(); } }], kapanir: false });
Ekran.tanim('kurulum', k => {
  const m = Akis.mod, n = Akis.takim, ilk = m === 'ilkbilen', o = Ayar, kesif = m === 'kesif', serbest = m === 'serbest'; if (!serbest) o.beceriler = [];
  const bec = Object.entries(BECERI).filter(([b]) => kok.Ortak.DEPO.some(s => s.beceri === b && o.bolumler.includes(s.bolum)));
  k.innerHTML = duz(Yer.sahne ? '' : 't_logo', 'Cebir Patlat!', `<div class="pencere" style="max-width:54rem"><h2 style="color:var(--kahve);text-shadow:none;margin-bottom:.5rem">${Oyun.MOD[m].ad}: oyun ayarları</h2><div class="form" id="k-f">${bolumSec(o)}${serbest ? secim('beceriler', 'Beceri (boş bırakırsan hepsi)', bec, o.beceriler, { coklu: 1, e: '10rem' }) : ''}${sayiSec(o, n, ilk)}${kesif ? '' : secim('sure', 'Soru süresi', SURELER, o.sure, { e: '4.6rem', alt: 'İfade kurma sorularında bu sürenin 2 katı verilir.' })}${secim('ipucu', 'İpucu', [[true, 'Açık'], [false, 'Kapalı']], o.ipucu)}${secim('puanlama', 'Puanlama', [[true, 'Açık'], [false, 'Kapalı']], o.puanlama)}${kesif ? '' : secim('otomatik', 'Soru geçişi', [[true, 'Otomatik'], [false, 'Öğretmen geçirir']], o.otomatik, { e: '8rem' })}</div></div><div class="dugs">${dugme('geri', 'Geri', { id: 'k-g', st: '--h:3.6rem' })}${dugme('basla', kesif ? 'Bölüm seç' : 'Başla', { id: 'k-b', st: '--h:4rem' })}</div>`, { resim: 's_bufe', s: 'genisd' });
  sayiOzet(k, o, n, ilk); formBagla($('#k-f'), o, (ad, v) => { if (v === -1) { o[ad] = -1; return ozelSayi(o, ad, () => { ayarYaz(); Ekran.git('kurulum', {}, true); }); } ayarYaz(); sayiOzet(k, o, n, ilk); if (ad === 'bolumler' && serbest) { o.beceriler = []; Ekran.git('kurulum', {}, true); } });
  tik(k, { '#k-g': () => Ekran.git('zorluk'), '#k-b': () => kesif ? Ekran.git('harita') : oyunBaslat({ beceriler: serbest ? o.beceriler.slice() : [], sure: o.sure }) });
});

/* ---------- nasıl oynanır ---------- */
Ekran.tanim('nasil', k => {
  if (Yer.sahne) { k.innerHTML = sahne('s_nasil', `<h1 class="gizli" style="position:absolute">Nasıl oynanır? 1. Doğru taneye dokun ve patlat. 2. Taneleri sırayla seç, ifadeyi kur. 3. Hatalı eşitliği bul ve düzelt.</h1>` + nokta('s_nasil', [33, 77, 34, 16], 'Anladım', { id: 'n-ok', yr: '5rem' })); }
  else { const L = ['Doğru taneye dokun ve patlat.', 'Taneleri sırayla seç, ifadeyi kur.', 'Hatalı eşitliği bul ve düzelt.']; k.innerHTML = duz('t_nasil', 'Nasıl oynanır?', `<div class="pencere"><div class="form">${L.map((y, i) => `<div class="satir" style="grid-template-columns:6.4rem 1fr">${`<img src="${G.url('nasil' + (i + 1))}" alt="" style="width:auto;max-height:4.6rem;border-radius:0;margin:auto">`}<b>${i + 1}. ${y}</b></div>`).join('')}<div class="satir" style="grid-template-columns:6.4rem 1fr"><canvas id="n-b" style="width:6.2rem" aria-hidden="true"></canvas><b>4. Çok seçimli soruda hepsini seç, sonra Patlat!</b></div></div></div>${dugme('basla', 'Anladım', { id: 'n-ok', st: '--h:4rem' })}`); Ekran.kapanista(Kare($('#n-b'), 'a_buton_ezilme', 3)); }
  tik(k, { '#n-ok': () => Ekran.git('menu') });
});

/* ---------- bölüm haritası ---------- */
Ekran.tanim('harita', (k, v) => {
  const acikHepsi = Akis.mod === 'kesif', p = Profil.p.bolum, acik = b => acikHepsi || b === 1 || (p[b - 1] && p[b - 1].yildiz > 0) || (p[b] && p[b].yildiz > 0), R = [[7.6, 21, 18.8, 38.6], [29, 41.3, 19.6, 39], [53.2, 25, 18.2, 38], [77.4, 41, 19.4, 41.4]];
  const roz = b => { const d = p[b]; return (acik(b) ? '' : G.html('kilit', 'kilit')) + (d && d.yildiz ? G.html('onay', 'onay') : ''); }, et = b => `${b}. bölüm: ${BOLUM[b]}${acik(b) ? (p[b] ? `, ${p[b].yildiz} yıldız` : '') : ', kilitli'}`;
  if (Yer.sahne) k.innerHTML = sahne('s_harita', `<h1 class="gizli" style="position:absolute">Bölüm seç</h1>` + R.map((r, i) => nokta('s_harita', r, et(i + 1), { s: 'ist ' + (acik(i + 1) ? '' : 'kapali'), yr: '1.6rem', e: `data-b="${i + 1}"`, ic: roz(i + 1) })).join('') + R.map((r, i) => `<div style="left:${r[0]}%;width:${r[2]}%;top:${r[1] + r[3] + .6}%">${acikHepsi ? '' : yildizlar(p[i + 1] ? p[i + 1].yildiz : 0)}</div>`).join('') + nokta('s_harita', [7, 5, 7.6, 13.4], 'Geri', { id: 'h-g', yr: '50%' }));
  else k.innerHTML = duz('t_harita', 'Bölüm seç', `<div class="harita-duz">${[1, 2, 3, 4].map(b => `<button type="button" class="ist ${acik(b) ? '' : 'kapali'}" data-b="${b}" aria-label="${et(b)}">${G.html('ist' + b, 'r')}${roz(b)}${acikHepsi ? '' : yildizlar(p[b] ? p[b].yildiz : 0)}</button>`).join('')}</div>${dugme('geri', 'Geri', { id: 'h-g', st: '--h:3.2rem' })}`);
  tik(k, { '[data-b]': (e, b) => { const n = +b.dataset.b; if (!acik(n)) { Ses.cal('yanlis'); return bildir(`Önce ${BOLUM[n - 1]} bölümünde en az 1 yıldız kazan.`); } Akis.bolum = n; oyunBaslat({ bolumler: [n], sure: acikHepsi ? 0 : Ayar.sure }); }, '#h-g': () => Ekran.git(acikHepsi ? 'kurulum' : 'zorluk') });
});

/* ---------- bölüm geçişi ve geri sayım ---------- */
const bolumAdi = S => S.es ? 'Ek soru' : S.mod === 'yanlis' ? 'Yanlışlarımı düzelt' : S.bolumler[S.bi] ? BOLUM[S.bolumler[S.bi]] : Oyun.MOD[S.mod].ad;
const GOREV = { 1: 'Mısır ayırma sistemini onar: doğru taneleri patlat.', 2: 'Tarif sistemini çalıştır: ifadeleri kendin kur.', 3: 'Hata sensörünü düzelt: yanlış eşitlikleri yakala.', 4: 'Sihirli makineyi çalıştır: çarpanlarına ayır, karşı örnek bul.' };
Ekran.tanim('gecis', (k, v) => {
  const S = v.S, b = S.bolumler[S.bi], ad = bolumAdi(S), n = Oyun.turler(S), alt = S.es ? 'Yalnız eşit takımlar yarışır.' : S.mod === 'yanlis' ? 'Önce yanık tane, sonra benzer yeni bir soru.' : GOREV[b] || Oyun.MOD[S.mod].alt, say = S.n > 1 && S.mod === 'sirali' ? `Takım başına ${S.adet} soru, toplam ${n}` : `${n} soru`;
  if (Yer.sahne) k.innerHTML = sahne('s_gecis', `<div class="metin" style="${yuz(24.5, 31.5, 51, 23.5)}"><h1 style="font-size:4.4rem;line-height:1">${ad}</h1><p style="font-size:1.45rem">${alt}<br><b>${say}</b></p></div>` + nokta('s_gecis', [33, 64.6, 33.8, 22.6], 'Başla', { id: 'g-b', yr: '6rem' }));
  else { k.innerHTML = duz('t_gecis', 'Sıradaki bölüm', `<div class="pencere metin"><h2 style="color:var(--kahve);text-shadow:none;font-size:2.4rem">${ad}</h2><p style="margin:.4rem 0;font-size:1.12rem">${alt}</p><b>${say}</b></div><div class="pitir" id="g-p" style="width:min(44vw,12rem)"></div>${dugme('basla', 'Başla', { id: 'g-b', s: 'nabiz', st: '--h:4.6rem' })}`); const p = Pitir($('#g-p')); p.durum('makine'); Ekran.kapanista(p.bitir); }
  tik(k, { '#g-b': () => Ekran.git('sayim', { S }) });
});
Ekran.tanim('sayim', (k, v) => {
  const b = v.S.bolumler[v.S.bi] || 1; k.innerHTML = `<div class="dolgu" style="background-image:var(--s_b${b})"></div><div class="sayim" role="timer" aria-live="assertive"></div>`; const s = $('.sayim', k); let n = 3; const gos = () => { if (n === 0) { Ses.cal('basla'); return Ekran.git('oyun', { S: v.S }); } Ses.cal('say'); s.innerHTML = `<img src="${G.url('sayi' + n)}" alt="${n}">`; n--; Ekran.sonra(gos, 1000); }; G.yukle(['sayi3', 'sayi2', 'sayi1', 's_b' + b]).then(() => { if (Ekran.ad === 'sayim' && s.isConnected) gos(); });
});

/* ---------- ayarlar ---------- */
Ekran.tanim('ayarlar', (k, v) => {
  const don = () => { if (v.geri === 'oyun') Ekran.git('oyun', { S: kok.S, devam: true, durak: true }); else Ekran.git(v.geri || 'menu'); };
  const an = (id, a, ad) => `<button type="button" class="anahtar" role="switch" id="${id}" aria-checked="${a}" aria-label="${ad}"></button>`, sat = (g, b, s, id, a) => `<div class="satir">${G.html(g)}<span><b>${b}</b><small>${s}</small></span>${an(id, a, b)}</div>`;
  const ic = `<div class="form" style="gap:.4rem">${sat('ayar_ses', 'Efekt sesleri', 'Patlama, doğru ve yanlış sesleri', 'y-e', Ayar.efekt)}${sat('ayar_ses', 'Müzik', 'Hafif sinema atmosferi', 'y-m', Ayar.muzik)}${sat('ayar_yildiz', 'Animasyonlar', 'Patlama, konfeti ve Pıtır hareketleri', 'y-a', Ayar.animasyon)}${sat('ayar_yildiz', 'Hareketi azalt', 'Sallanma ve geçişleri kapatır', 'y-h', Ayar.azHareket)}${sat('ayar_tam', 'Tam ekran', 'Tarayıcı çubuklarını gizler', 'y-t', kok.tamMi())}<div class="sira" style="margin-top:.3rem">${tas('Soru geçmişi', { id: 'y-g' })}${tas('Her şeyi sil', { id: 'y-s' })}</div></div>`;
  if (Yer.sahne) k.innerHTML = sahne('s_ayar', `<h1 class="gizli" style="position:absolute">Ayarlar</h1><div class="pencere" style="${yuz(26, 22.6, 57.4, 54)};padding:1.9rem 2.4rem;display:grid;align-content:center">${ic}</div>` + nokta('s_ayar', [36, 77.4, 28.4, 16.2], 'Tamam', { id: 'y-ok', yr: '5rem' }));
  else k.innerHTML = duz('t_ayar', 'Ayarlar', `<div class="pencere">${ic}</div>${dugme('basla', 'Tamam', { id: 'y-ok', st: '--h:3.8rem' })}`);
  const sw = (id, f) => { const b = $('#' + id); b.onclick = () => { f(); b.setAttribute('aria-checked', { 'y-e': Ayar.efekt, 'y-m': Ayar.muzik, 'y-a': Ayar.animasyon, 'y-h': Ayar.azHareket, 'y-t': !kok.tamMi() }[id]); ayarYaz(); Ses.ac(); Ses.guncelle(); Ses.cal('dugme'); kok.araclar('ayarlar'); kok.hareketUygula(); }; };
  sw('y-e', () => { Ayar.efekt = !Ayar.efekt; }); sw('y-m', () => { Ayar.muzik = !Ayar.muzik; }); sw('y-a', () => { Ayar.animasyon = !Ayar.animasyon; }); sw('y-h', () => { Ayar.azHareket = !Ayar.azHareket; }); sw('y-t', kok.tamEkran); Ekran.dinle(document, 'fullscreenchange', () => $('#y-t') && $('#y-t').setAttribute('aria-checked', kok.tamMi()));
  tik(k, { '#y-ok': don, '#y-g': () => Pencere.ac({ baslik: 'Soru geçmişi', ic: `<p>Bu cihazda ${Depo.gecmis.size} soru görüldü. Görülen sorular yeniden sorulmaz.</p><p>Geçmişi silersen eski sorular tekrar çıkabilir.</p>`, dugmeler: [{ g: 'temizle', y: 'Geçmişi sil', f: () => Depo.gecmisSil().then(() => bildir('Soru geçmişi silindi.')) }, { g: 'geri', y: 'Vazgeç' }] }), '#y-s': () => Pencere.ac({ baslik: 'Her şey silinsin mi?', ic: '<p>Puanlar, yıldızlar, rozetler, raporlar ve yarım kalan oyun silinir. Bu işlem geri alınamaz.</p>', dugmeler: [{ g: 'temizle', y: 'Evet, sil', f: () => Depo.hepsiniSil().then(() => { Profil.sifirla(); kok.S = null; bildir('Bütün kayıtlar silindi.'); Ekran.git('menu'); }) }, { g: 'geri', y: 'Vazgeç' }] }) });
});

/* ---------- başarılarım: istatistik ve rozet koleksiyonu ---------- */
Ekran.tanim('rozetler', k => {
  const p = Profil.p, n = Object.keys(p.rozet).length, tb = [1, 2, 3, 4].filter(b => p.bolum[b] && p.bolum[b].yildiz).length, yz = p.cozulen ? (p.dogru / p.cozulen * 100).toFixed(1).replace('.', ',').replace(',0', '') : 0, oz = [['En yüksek puan', p.enYuksek.toLocaleString('tr-TR')], ['Çözülen soru', p.cozulen], ['Doğru cevap', p.dogru], ['Başarı', '%' + yz], ['En uzun seri', p.enSeri], ['Rozet', `${n}/10`], ['Biten bölüm', `${tb}/4`]];
  k.innerHTML = duz(Yer.sahne ? '' : 't_logo', 'Cebir Patlat!', `<h2>Başarılarım</h2><div class="pencere rapor" style="max-width:64rem"><div class="oz">${oz.map(x => `<div><strong>${x[1]}</strong>${x[0]}</div>`).join('')}</div><div><h3>Rozet koleksiyonu</h3><div class="rozetler">${ROZET.map(r => { const v = p.rozet[r.id], s = Math.min(r.hedef, r.say(p)); return `<div class="rozet ${v ? '' : 'yok'}"><div class="r">${G.html(r.g, '', r.ad)}${v ? '' : G.html('kilit', 'kl', 'Kilitli')}</div><b>${r.ad}</b><span>${r.kosul}</span>${v ? '<span class="iyi">Kazanıldı</span>' : `<span>${s}/${r.hedef}</span>`}</div>`; }).join('')}</div></div></div><div class="dugs">${dugme('menu', 'Ana Menü', { id: 'r-m', st: '--h:3.8rem' })}</div>`, { resim: 's_b4', s: 'genisd' });
  tik(k, { '#r-m': () => Ekran.git('menu') });
});

Object.assign(kok, { Akis, oyunBaslat, kayitliOyun, tik, bolumAdi, gun, ZAD, SURELER, bolumSec, sayiSec, sayiOzet, ozelSayi, modSec });
})(typeof globalThis !== 'undefined' ? globalThis : this);
