/* CEBİR PATLAT! - 11. Görseller: yükleyici, kare kare animasyon, Pıtır, mısır makinesi, efekt tuvali (Canvas 2D) */
(function (kok) {
'use strict';
const $ = (s, k = document) => k.querySelector(s);
let MAN = {}, url = {}; const img = {};
const G = {
  get man() { return MAN; },
  /* gömülü sürümde base64 -> Blob, kaynak sürümde dosya yolu. Her görsel bellekte bir kez tutulur. */
  hazirla(man, gomulu) { MAN = man; for (const k in man) url[k] = gomulu && gomulu[k] ? URL.createObjectURL(new Blob([Uint8Array.from(atob(gomulu[k]), c => c.charCodeAt(0))], { type: 'image/webp' })) : new URL('assets/' + man[k].dosya, document.baseURI).href; const s = document.documentElement.style; for (const k in man) if (!/^(a_|p_|o_)/.test(k)) s.setProperty('--' + k, `url("${url[k]}")`); },
  url: k => url[k] || '',
  /* aynı görsel ikinci kez istenirse hazır olan verilir */
  al(k) { if (img[k]) return img[k].soz; const o = { r: new Image(), tamam: false }; o.soz = new Promise(t => { o.r.onload = () => { o.tamam = true; t(o.r); }; o.r.onerror = () => { console.warn('görsel yüklenemedi: ' + k); t(null); }; }); o.r.decoding = 'async'; o.r.src = url[k]; img[k] = o; return o.soz; },
  hazir: k => img[k] && img[k].tamam ? img[k].r : (G.al(k), null),
  yukle: l => Promise.all(l.map(G.al)),
  html: (k, sinif = '', alt = '') => `<img class="${sinif}" src="${url[k] || ''}" alt="${alt}" draggable="false"${MAN[k] ? ` width="${MAN[k].en}" height="${MAN[k].boy}"` : ''}>`
};
const sakin = () => kok.Ayar.azHareket || !kok.Ayar.animasyon;

/* ---------- tek ana döngü: requestAnimationFrame + delta time. İş kalmayınca durur, sekme gizlenince bekler. ---------- */
const isler = new Set(); let raf = 0, onceki = 0;
const don = t => { const dt = Math.min((t - onceki) / 1000, .05); onceki = t; for (const f of [...isler]) if (f(dt) === false) isler.delete(f); raf = isler.size && !document.hidden ? requestAnimationFrame(don) : 0; };
const Dongu = { ekle(f) { isler.add(f); if (!raf && !document.hidden) { onceki = performance.now(); raf = requestAnimationFrame(don); } return () => isler.delete(f); }, uyan() { if (!raf && isler.size && !document.hidden) { onceki = performance.now(); raf = requestAnimationFrame(don); } }, get sayi() { return isler.size; } };
document.addEventListener('visibilitychange', Dongu.uyan);

/* ---------- efekt tuvali ---------- */
let cv, cx, olc = 1, W = 0, H = 0, par = [], acik = false;
const EF = { patla: 'a_misir_patlama_efekti', buhar: 'a_beyaz_buhar', duman: 'a_siyah_duman', tereyagi: 'a_tereyagi_sicramasi', yildiz: 'a_yildiz_patlamasi', konfeti: 'a_konfeti', parilti: 'a_altin_pariltilar', hamur: 'a_hamur_parcaciklari', dogru: 'a_dogru_cevap', yanlis: 'a_yanlis_cevap', isi: 'a_isinma_dalgalari', hiz: 'a_hiz_cizgileri', tanepatla: 'a_misirin_patlamasi', taneyan: 'a_misirin_yanmasi', altinpatla: 'a_altin_misir_patlamasi', zipla: 'a_misirin_ziplamasi' };
const ciz = dt => {
  cx.setTransform(olc, 0, 0, olc, 0, 0); cx.clearRect(0, 0, W, H);
  par = par.filter(p => {
    p.t += dt; if (p.t < 0) return true; let bitti = false; const u = Math.min(p.t / p.s, 1);
    if (p.tur === 'kare') { const g = G.hazir(p.g), m = MAN[p.g]; if (!g) return p.t < 1; const k = Math.min(m.kare - 1, Math.floor(p.t * p.fps)); cx.globalAlpha = p.o; cx.drawImage(g, k * m.boyut, 0, m.boyut, m.boyut, p.x - p.b / 2, p.y - p.b / 2, p.b, p.b); bitti = p.t * p.fps >= m.kare + (p.tut || 0); }
    else if (p.tur === 'uc') { const e = u * u * (3 - 2 * u), x = p.x + (p.x2 - p.x) * e, y = p.y + (p.y2 - p.y) * e - Math.sin(u * Math.PI) * p.yay, g = G.hazir(p.g); if (g) { cx.save(); cx.translate(x, y); cx.rotate(p.d * u * 6); const b = p.b * (1 + Math.sin(u * Math.PI) * .35) * (1 - u * .35); cx.drawImage(g, -b / 2, -b / 2, b, b * g.height / g.width); cx.restore(); } bitti = u >= 1; }
    else { p.vy += 1500 * dt * (p.yc || 1); p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; const g = G.hazir(p.g); if (g) { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = Math.min(1, (p.s - p.t) * 3); if (p.kes) { const m = MAN[p.g]; cx.drawImage(g, p.kes[0] * m.boyut, 0, m.boyut, m.boyut, -p.b / 2, -p.b / 2, p.b, p.b); } else cx.drawImage(g, -p.b / 2, -p.b / 2, p.b, p.b * g.height / g.width); cx.restore(); } bitti = u >= 1 || p.y > H + 90; }
    cx.globalAlpha = 1; if (bitti && p.son) p.son(); return !bitti;
  });
  if (!par.length) { cx.clearRect(0, 0, W, H); acik = false; return false; }
};
const kos = () => { if (!acik) { acik = true; Dongu.ekle(ciz); } };
const Efekt = {
  kur(c) { cv = c; cx = c.getContext('2d'); this.boyut(); }, boyut() { if (!cv) return; olc = Math.min(devicePixelRatio || 1, innerWidth > 1300 ? 1 : 1.75); W = innerWidth; H = innerHeight; cv.width = W * olc; cv.height = H * olc; },
  temizle() { const b = par.filter(p => p.son); par = []; b.forEach(p => p.son()); if (cx) cx.clearRect(0, 0, W, H); },
  oynat(ad, x, y, b, o = {}) { if (sakin() && !o.zorunlu) return; const g = EF[ad]; G.al(g); par.push({ tur: 'kare', g, x, y, b, t: -(o.b || 0), s: 9, fps: o.fps || 12, o: o.o || 1, tut: o.tut || 0, son: o.son }); kos(); },
  ucur(g, x, y, x2, y2, b, o = {}) { if (sakin()) { o.son && o.son(); return; } G.al(g); par.push({ tur: 'uc', g, x, y, x2, y2, b, t: -(o.b || 0), s: o.s || .7, yay: o.yay || H * .16, d: Math.random() < .5 ? -1 : 1, son: o.son }); kos(); },
  sac(g, x, y, n, b, guc = 1) { if (sakin()) return; G.al(g); for (let i = 0; i < n && par.length < 120; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, h = (420 + Math.random() * 620) * guc; par.push({ tur: 'fiz', g, x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h, a: Math.random() * 6, va: (Math.random() - .5) * 11, b: b * (.6 + Math.random() * .7), t: 0, s: 1.9 }); } kos(); },
  yagmur(g, n, b) { if (sakin()) return; G.al(g); for (let i = 0; i < n; i++) par.push({ tur: 'fiz', g, x: Math.random() * W, y: -60, vx: (Math.random() - .5) * 90, vy: 60 + Math.random() * 160, a: 0, va: (Math.random() - .5) * 7, b: b * (.7 + Math.random() * .6), t: -Math.random() * 2.2, s: 4, yc: .22 }); kos(); },
  kutla() { const b = Math.min(W, H) * .55; for (let i = 0; i < 7; i++) { this.oynat('konfeti', W * (.12 + Math.random() * .76), H * (.12 + Math.random() * .5), b * (.7 + Math.random() * .5), { b: i * .22, fps: 9 }); } for (let i = 0; i < 4; i++) this.oynat('yildiz', W * (.2 + Math.random() * .6), H * (.15 + Math.random() * .4), b * .7, { b: .3 + i * .3, fps: 10 }); this.yagmur('t_patlamis', 16, Math.min(W, H) * .07); },
  get sayi() { return par.length; }
};
const orta = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; };

/* ---------- Pıtır ---------- */
const POZ = { bekleme: ['a_pitir_goz_kirpma', 0], konusma: ['a_pitir_konusma', 1], sevinme: ['a_pitir_sevinme', 2], uzulme: ['a_pitir_uzulme', 2], zafer: ['a_pitir_zafer_dansi', 1] };
const SOZ = {
  basla: ['Hazırsan mısırları patlatalım!', 'Tava ısındı, sıra sende!', 'Kürek bende, cebir sende!', 'Haydi, makineyi çalıştıralım!', 'Bugün çok mısır patlatacağız!'],
  soru: ['Bakalım bu tanede ne saklı?', 'İyi bak, acele etme.', 'Bu soru tam sana göre.', 'İşaretlere dikkat!', 'Önce soruyu oku, sonra patlat.', 'Hangi tane doğru dersin?'],
  kur: ['Taneleri sırayla diz.', 'Tarifi sen yazıyorsun!', 'Parantez gerekiyor mu, bir düşün.', 'Önce neyi yazmalısın?', 'Tepsi boş, haydi dolduralım.'],
  hata: ['Dedektif şapkanı tak!', 'Makine doğru mu söylüyor?', 'Bir sayı dene, iki tarafı karşılaştır.', 'Gözünü dört aç, hata olabilir.', 'Her eşitlik hatalı değil, dikkat et.'],
  altin: ['Altın tane zor ama sana yakışır.', 'Derin bir nefes al ve düşün.', 'Örüntüyü görebiliyor musun?', 'Hangi özdeşlik bu?', 'Bu taneyi patlatırsan makine kurtulur!'],
  dogru: ['İşte bu! Tam kıvamında!', 'Harika patladı!', 'Bravo, kovaya bir mısır daha!', 'Çok iyi düşündün!', 'Nefis! Böyle devam.', 'Bu cevap çıtır çıtır!'],
  yanlis: ['Eyvah, bu tane biraz fazla pişti!', 'Olsun, birlikte bakalım.', 'Yanık tane de öğretir.', 'Az kalmıştı, çözüme bakalım.', 'Sorun değil, sıradakini kurtarırız.'],
  ikinci: ['İşaretleri bir daha inceleyelim.', 'Bir ipucu ister misin?', 'Adım adım gidelim.', 'Çözümü okumak çok işe yarar.', 'Yavaşla, birlikte düşünelim.'],
  seri: ['Makineyi uçuruyorsun!', 'Bu nasıl bir seri!', 'Durdurulamıyorsun!', 'Kovan dolup taşıyor!', 'Ateş gibisin!'],
  sure: ['Son saniyeler!', 'Süre azalıyor, karar ver!', 'Tava çok ısındı!', 'Haydi, az kaldı!', 'Çabuk ama dikkatli!'],
  bolum: ['Bir makine parçası daha onarıldı!', 'Bölümü bitirdin, harika!', 'Sinema sana minnettar!', 'Bir adım daha yaklaştık!', 'Alkışlar sana!'],
  final: ['Sinemanın yeni cebir ustası sensin!', 'Altın makine çalışıyor!', 'Bu geceki filmin yıldızı sensin!', 'Efsane bir oyundu!', 'Kupayı hak ettin!'],
  mola: ['Biraz mola iyi gelir.', 'Mısırlar bekler, dinlen.', 'Bir yudum su iç.', 'Hazır olunca devam ederiz.', 'Koltuğum çok rahat!'],
  ipucu: ['Sana bir sır vereyim.', 'Şuna bir bak.', 'Bu ipucu işini kolaylaştırır.', 'Küçük bir yardım geliyor.', 'Kulağına küpe olsun.'],
  tekrar: ['Bir tava daha patlatalım!', 'İkinci deneme hep daha iyi olur.', 'Yanıkları ayıklayalım, sonra yeniden.', 'Pes etmek yok!', 'Şimdi neye dikkat edeceğini biliyorsun.'],
  kurtar: ['Bu mısırlar kurtulabilir!', 'Makineyi soğutalım.', 'Bir tanesini seç, birlikte kurtaralım.', 'Üflersek geçer, haydi!', 'Onarma vakti!']
};
const torba = {}; const soz = k => { if (!torba[k] || !torba[k].length) { const son = torba[k + '_'], l = SOZ[k].slice().sort(() => Math.random() - .5); if (l[l.length - 1] === son) l.reverse(); torba[k] = l; } return torba[k + '_'] = torba[k].pop(); };
/* Pıtır bileşeni: tuvale 10 kare/sn stop-motion çizer */
function Pitir(kap) {
  const c = document.createElement('canvas'); c.width = c.height = 400; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Pıtır'); kap.prepend(c); const x = c.getContext('2d'); let ad = 'bekleme', g, m, tur, k = 0, t = 0, bekle = 0, son = null, canli = true, cizilen = '';
  const boya = () => { const r = G.hazir(g); if (!r) return; const anh = g + k; if (anh === cizilen) return; cizilen = anh; x.clearRect(0, 0, 400, 400); if (m.kare) x.drawImage(r, k * m.boyut, 0, m.boyut, m.boyut, 0, 0, 400, 400); else { const h = 372, w = h * m.en / m.boy, o = Math.min(1, 396 / w); x.drawImage(r, 200 - w * o / 2, 396 - h * o, w * o, h * o); } };
  const kare = dt => { if (!canli) return false; t += dt; if (t < .1) return; t = 0; if (m.kare) { if (tur === 0) { if (bekle > 0) { bekle--; if (sakin()) bekle = 99; } else if (++k >= m.kare) { k = 0; bekle = 22 + Math.random() * 25 | 0; } } else if (!sakin() || k < m.kare - 1) { if (++k >= m.kare) { if (tur === 1) k = 0; else { k = m.kare - 1; if (++bekle > 14) { bekle = 0; api.durum(son || 'bekleme'); return; } } } } } boya(); };
  const api = { durum(a, sonra) { ad = a; son = sonra; const p = POZ[a]; g = p ? p[0] : 'p_' + a; tur = p ? p[1] : 3; m = G.man[g]; k = 0; bekle = tur === 0 ? 20 : 0; cizilen = ''; c.classList.toggle('salla', !p); G.al(g).then(() => canli && boya()); }, get ad() { return ad; }, bitir() { canli = false; } };
  api.durum('bekleme'); Dongu.ekle(kare); return api;
}

/* ---------- mısır makinesi: katmanlardan çizilir ---------- */
function Makine(kap) {
  const c = document.createElement('canvas'), EN = 488, BOY = 665; c.width = EN; c.height = BOY; c.setAttribute('aria-hidden', 'true'); c.className = 'makine'; kap.prepend(c); const x = c.getContext('2d'); let hz = 'hz_taneler', canli = true, t = 0, top_ = 0, titre = 0, kapak = 0, kapakH = 0, lamba = null, isi = 0;
  const kat = ['mk_govde', 'mk_kazan', 'mk_cam', 'mk_isiklar', 'mk_dugmeler', 'mk_cikis', 'mk_kapak'];
  const koy = (k, dx = 0, dy = 0, a = 0, py = 0) => { const r = G.hazir(k), y = G.man[k].yer; if (!r) return; const X = y[0] * EN, Y = y[1] * BOY, w = y[2] * EN, h = y[3] * BOY; if (a) { x.save(); x.translate(X + w / 2 + dx, Y + h * py + dy); x.rotate(a); x.drawImage(r, -w / 2, -h * py, w, h); x.restore(); } else x.drawImage(r, X + dx, Y + dy, w, h); };
  const boya = () => { x.clearRect(0, 0, EN, BOY); const s = sakin() ? 0 : titre, sx = Math.sin(top_ * 47) * s * 5, sy = Math.cos(top_ * 53) * s * 3, zp = sakin() ? 0 : Math.abs(Math.sin(top_ * 3)) * 3;
    x.save(); x.translate(sx, sy); const ic = x.createLinearGradient(0, 130, 0, 390); ic.addColorStop(0, isi > .6 ? '#7a2413' : '#5a3a1c'); ic.addColorStop(1, isi > .6 ? '#e0672c' : '#b98139'); x.fillStyle = ic; x.fillRect(EN * .15, BOY * .155, EN * .71, BOY * .43); koy('mk_govde'); koy(hz, 0, 14 - zp * .6); koy('mk_kazan', 0, 0, Math.sin(top_ * 2.2) * (.015 + s * .06), 0); koy('mk_cam'); koy('mk_isiklar'); if (!sakin() && Math.sin(top_ * 5) > .2) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = .35; koy('mk_isiklar'); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; } koy('mk_dugmeler'); koy('mk_cikis'); koy('mk_kapak', 0, -kapak * 34, 0);
    if (lamba !== null) for (let i = 0; i < 3; i++) { const X = EN * (.32 + i * .18), Y = BOY * .055, on = i < lamba, g = x.createRadialGradient(X, Y - 3, 2, X, Y, on ? 48 : 24); g.addColorStop(0, on ? '#fffbe0' : '#6b4a3a'); g.addColorStop(.45, on ? '#ffc933' : '#4a2e25'); g.addColorStop(.52, on ? 'rgba(255,190,40,.55)' : '#2c1913'); g.addColorStop(1, on ? 'rgba(255,170,20,0)' : '#2c1913'); x.fillStyle = g; x.beginPath(); x.arc(X, Y, on ? 48 : 24, 0, 7); x.fill(); x.lineWidth = 5; x.strokeStyle = '#d99a1e'; x.beginPath(); x.arc(X, Y, 24, 0, 7); x.stroke(); }
    x.restore(); };
  const kare = dt => { if (!canli) return false; t += dt; top_ += dt; titre = Math.max(0, titre - dt * 1.3); kapak += (kapakH - kapak) * Math.min(1, dt * 6); if (t < .066) return; t = 0; boya(); };
  const api = { hazne(k) { hz = 'hz_' + k; G.al(hz); }, sicaklik(s) { isi = s / 100; }, titret(g = 1) { titre = g; }, kapakAc(a) { kapakH = a ? 1 : 0; }, lambalar(n) { lamba = n; }, yer: () => { const r = c.getBoundingClientRect(); return [r.left + r.width * .5, r.top + r.height * .42, r.width]; }, bitir() { canli = false; } };
  G.yukle([...kat, hz]).then(() => canli && boya()); Dongu.ekle(kare); return api;
}
/* basit kare animasyonu (yükleme ekranı, nasıl oynanır, kova) */
function Kare(c, g, fps = 8) { const m = G.man[g]; c.width = c.height = m.boyut; const x = c.getContext('2d'); let k = 0, t = 0, canli = true; const boya = () => { const r = G.hazir(g); if (r) { x.clearRect(0, 0, m.boyut, m.boyut); x.drawImage(r, k * m.boyut, 0, m.boyut, m.boyut, 0, 0, m.boyut, m.boyut); } }; Dongu.ekle(dt => { if (!canli) return false; t += dt; if (t < 1 / fps) return; t = 0; if (!sakin()) k = (k + 1) % m.kare; boya(); }); G.al(g).then(boya); return () => { canli = false; }; }

Object.assign(kok, { G, Dongu, Efekt, Pitir, Makine, Kare, soz, SOZ, EF, orta, sakin, $ });
})(typeof globalThis !== 'undefined' ? globalThis : this);
