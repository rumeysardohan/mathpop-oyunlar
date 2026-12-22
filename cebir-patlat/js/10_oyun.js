/* CEBİR PATLAT! - 10. Oyun oturumu: modlar, takımlar, puan, sıra, sıcaklık, kayıtlar. Ekrandan bağımsızdır, Node'da test edilir. */
(function (kok) {
'use strict';
const M = kok.Motor, O = kok.Ortak;
const RENK = ['kirmizi', 'turkuaz', 'mor', 'yesil'], ZS = ['kolay', 'orta', 'zor'];
const MOD = {
  macera: { ad: 'Bireysel macera', alt: 'Bölümleri sırayla aç, yıldız topla.', tek: 1, harita: 1, final: 1 },
  hizli: { ad: 'Hızlı oyun', alt: 'Dört bölümden karışık 10 soru.', tek: 1, karma: 1 },
  serbest: { ad: 'Serbest alıştırma', alt: 'Beceriyi ve zorluğu sen seç.', tek: 1 },
  gunluk: { ad: 'Günlük görev', alt: 'Her gün 5 yeni soru.', tek: 1, karma: 1 },
  yanlis: { ad: 'Yanlışlarımı düzelt', alt: 'Yanık taneleri kurtar, benzerini çöz.', tek: 1 },
  kesif: { ad: 'Öğretmen eşliğinde keşif', alt: 'Süresiz, bol açıklamalı sınıf çalışması.', tek: 1, final: 1 },
  sirali: { ad: 'Sırayla yarışma', alt: 'Takımlar sırayla tahtaya gelir.', takim: 1, final: 1 },
  ilkbilen: { ad: 'İlk bilen yarışması', alt: 'Söz alan takım cevaplar.', takim: 1, final: 1 }
};
const yeniTakim = (ad, i) => ({ ad, renk: RENK[i], puan: 0, dogru: 0, yanlis: 0, bos: 0, seri: 0, enSeri: 0, ardYanlis: 0, misir: 0, sure: 0, ek: 0, beceri: {} });

function baslat(a) {
  const n = a.takim || 1, m = MOD[a.mod];
  return { surum: 2, mod: a.mod, cihaz: a.cihaz || '', takimlar: (a.adlar || ['Pıtır’ın Ustası']).slice(0, n).map(yeniTakim), n, bolumler: m.karma ? [0] : (a.bolumler || [1, 2, 3, 4]).slice().sort(), bi: 0, no: 0, adet: a.soru, zorluk: a.zorluk || 'karisik', sureAyar: a.mod === 'kesif' || a.mod === 'yanlis' ? 0 : a.sure || 0,
    ipucu: a.ipucu !== false, puanlama: a.puanlama !== false, otomatik: a.mod !== 'kesif' && a.otomatik !== false, final: !!(m.final && a.final !== false), beceriler: a.beceriler || [], ofset: a.ofset || 0, sira: 0, soru: null, siradaki: null, asama: 0, kalan: 0, gecen: 0, kilit: false, ipucuKul: false, denenen: [], sonSablon: [], konum: [], ayrilan: [], kayit: [], kurtarma: [], sicaklik: 25, tekrarModu: false, denge: [], rozet: [], bas: Date.now(), tohum: a.tohum || (Math.random() * 2 ** 32) >>> 0, liste: a.liste || null, li: 0, es: null, bitti: false };
}
/* rastgelelik: her oyun kendi tohumunu taşır, kayıttan dönünce kaldığı yerden sürer */
const rnd = S => { S.tohum = (S.tohum + 0x9E3779B9) >>> 0; return O.rastgele(S.tohum); };
const turler = S => { if (S.mod === 'yanlis') return S.liste.length * 2; if (S.es) return 1; const b = S.bolumler[S.bi]; return (S.mod === 'ilkbilen' ? S.adet : S.adet * S.n) + (finalVar(S, b) ? (S.mod === 'ilkbilen' ? 1 : S.n) : 0); };
const finalVar = (S, b) => S.final && b === 4;
const finalMi = S => { const b = S.bolumler[S.bi]; return !S.es && S.mod !== 'yanlis' && finalVar(S, b) && S.no >= (S.mod === 'ilkbilen' ? S.adet : S.adet * S.n); };
/* tur: her takımın birer soru aldığı dilim. Aynı turdaki sorular aynı zorluktadır. */
const tur = S => S.mod === 'ilkbilen' || S.n === 1 ? S.no : Math.floor(S.no / S.n);
const siraBul = S => S.n === 1 ? 0 : S.mod === 'ilkbilen' ? -1 : (S.ofset + tur(S) + S.no % S.n) % S.n;
const zorlukBul = S => { if (S.zorluk !== 'karisik') return S.zorluk; if (finalMi(S)) return 'orta'; const t = S.adet, k = tur(S) % t, o = (k + .5) / t; return t < 3 ? ZS[k] || 'orta' : o < .34 ? 'kolay' : o < .74 ? 'orta' : 'zor'; };
/* doğru / hatalı eşitlik dengesi: ikişerli torba */
const dengeAl = (S, r) => { if (!S.denge.length) S.denge = r.karistir([true, false, true, false]); return S.denge.shift(); };

function uret(S, gecmis) {
  const r = rnd(S), ayr = new Set(S.ayrilan), bos = new Set(), g = S.tekrarModu ? bos : gecmis; let q = null;
  if (S.mod === 'yanlis') { const l = S.liste[Math.floor(S.no / 2)]; if (S.no % 2 === 0) { q = JSON.parse(JSON.stringify(l)); q.tekrar = 1; if (q.secenekler && !/^Her zaman/.test(q.secenekler[0].d)) q.secenekler = r.karistir(q.secenekler); } else q = M.generateSimilarQuestion(l, { r, gecmis: g, ayrilan: ayr }); }
  else if (S.es) q = M.getUnseenQuestion({ r, bolum: r.sec(S.bolumler.filter(Boolean).length ? S.bolumler.filter(Boolean) : [1, 2, 3, 4]), zorluk: 'orta', gecmis: g, ayrilan: ayr, sonSablonlar: S.sonSablon, konumlar: S.konum });
  else if (finalMi(S)) q = M.getUnseenQuestion({ r, final: true, zorluk: zorlukBul(S), gecmis: g, ayrilan: ayr });
  else { const b = S.bolumler[S.bi] || (S.no % 4) + 1; q = M.getUnseenQuestion({ r, bolum: b, zorluk: zorlukBul(S), gecmis: g, ayrilan: ayr, sonSablonlar: S.sonSablon, konumlar: S.konum, beceriler: S.beceriler, dogruMu: b === 3 ? dengeAl(S, r) : undefined }); }
  if (q) { S.ayrilan.push(q.imza); S.sonSablon.push(q.sablon); if (S.sonSablon.length > 12) S.sonSablon.shift(); if (q.tip === 'secim') { S.konum.push(q.secenekler.findIndex(x => x.dogru)); if (S.konum.length > 6) S.konum.shift(); } }
  return q;
}
/* sıradaki soruyu hazırlar. null: bu ayarlarla yeni soru kalmadı */
function hazirla(S, gecmis) { if (!S.siradaki) S.siradaki = uret(S, gecmis); return S.siradaki; }
function soruAc(S, gecmis, depo) {
  const q = hazirla(S, gecmis); if (!q) return null; S.soru = q; S.siradaki = null; S.sira = siraBul(S); S.asama = 0; S.kilit = false; S.ipucuKul = false; S.denenen = []; S.gecen = 0; S.toplamSure = S.sureAyar ? Math.round(S.sureAyar * (q.tip === 'hata' ? 1 : q.tip === 'altin' ? 2 : q.sureKat)) : 0; S.kalan = S.toplamSure;
  M.saveQuestionHistory(q, gecmis, depo); return q;
}
/* yeni aşamaya geçince ek süre */
const asamaEk = S => { if (S.sureAyar) { const ek = Math.round(S.sureAyar * (S.soru.tip === 'altin' ? 1.5 : .8)); S.kalan += ek; S.toplamSure += ek; } S.asama++; };

/* cevabı işler. Bir soru yalnızca bir kez puan verir: kilit çift dokunmayı ve süre bitimi yarışını önler. */
function cevapla(S, c) {
  if (S.kilit || !S.soru) return null; const q = S.soru; let i = S.sira;
  if (S.mod === 'ilkbilen' && i < 0 && !c.bos) return null;
  if (S.mod === 'ilkbilen' && !c.dogru && !c.bos && !c.kapat) { // yanlış: söz diğer takımlara geçebilir
    const t = S.takimlar[i]; t.yanlis++; t.seri = 0; t.ardYanlis++; becYaz(t, q, false); S.denenen.push(i); kayitEkle(S, q, i, c, 0);
    const kalan = S.takimlar.map((_, k) => k).filter(k => !S.denenen.includes(k) && (!S.es || S.es.includes(k))); if (kalan.length) { S.sira = -1; S.asama = 0; return { dogru: false, devam: true, kalan, takim: i }; }
    S.kilit = true; return { dogru: false, takim: i, puan: 0, bonus: [] };
  }
  S.kilit = true; const t = S.takimlar[i], r = { dogru: !!c.dogru, takim: i, puan: 0, bonus: [] };
  if (c.dogru) {
    let p = S.ipucuKul ? Math.floor(q.puan / 2) : q.puan; r.temel = p; t.seri++; t.enSeri = Math.max(t.enSeri, t.seri); t.ardYanlis = 0; t.dogru++; t.misir += q.tip === 'altin' ? 3 : q.bolum === 4 ? 2 : 1;
    const sb = { 3: 10, 5: 20, 10: 50 }[t.seri]; if (sb) { p += sb; r.bonus.push([`${t.seri} doğru serisi`, sb]); } if (S.toplamSure && S.gecen <= S.toplamSure / 3) { p += 5; r.bonus.push(['Hız bonusu', 5]); }
    if (!S.puanlama || q.tekrar) p = 0; r.puan = p; t.puan += p; t.sure += S.gecen; S.sicaklik = Math.max(0, S.sicaklik - 18); if (S.es) t.ek = 1;
  } else if (t) { if (c.bos) t.bos++; else t.yanlis++; t.seri = 0; t.ardYanlis++; t.sure += S.gecen; S.sicaklik = Math.min(100, S.sicaklik + 22); r.kurtar = t.ardYanlis >= 3 && S.mod !== 'yanlis' && !S.es; }
  if (t) becYaz(t, q, r.dogru); kayitEkle(S, q, i, c, r.puan); return r;
}
const becYaz = (t, q, d) => { const b = t.beceri[q.beceri] = t.beceri[q.beceri] || [0, 0]; b[d ? 0 : 1]++; };
const kayitEkle = (S, q, i, c, p) => { S.kayit.push({ imza: q.imza, sablon: q.sablon, bolum: q.bolum, beceri: q.beceri, kazanim: q.kazanim, zorluk: q.zorluk, takim: i, d: c.dogru ? 1 : 0, bos: c.bos ? 1 : 0, sure: Math.round(S.gecen * 10) / 10, y: c.dogru ? '' : c.y || (c.bos ? '' : q.yanilgi), cevap: c.cevap || '', ip: S.ipucuKul ? 1 : 0, p, tk: q.tekrar || c.kurtarma ? 1 : 0, bn: S.mod === 'yanlis' && !q.tekrar ? 1 : 0, q: c.dogru ? null : q }); };
/* sonraki adım: 'soru' | 'bolum' | 'bitti' */
function ilerle(S) {
  if (!S.kilit) return 'soru'; S.no++; S.soru = null; if (S.es) { S.bitti = true; return 'bitti'; }
  if (S.no < turler(S)) return 'soru'; if (S.mod !== 'yanlis' && S.bi < S.bolumler.length - 1) { S.bi++; S.no = 0; S.sonSablon = []; S.siradaki = null; return 'bolum'; } S.bitti = true; return 'bitti';
}
/* sıralama: puan, doğruluk oranı, (süreli oyunda) ortalama süre. Tam eşitlikte ortak derece. */
function siralama(S) {
  const o = t => { const n = t.dogru + t.yanlis + t.bos; return n ? t.dogru / n : 0; }, sr = t => { const n = t.dogru + t.yanlis + t.bos; return S.sureAyar && n ? Math.round(t.sure / n * 10) / 10 : 0; };
  const l = S.takimlar.map((t, i) => ({ i, t, oran: o(t), sure: sr(t) })).sort((a, b) => b.t.puan - a.t.puan || b.t.ek - a.t.ek || b.oran - a.oran || a.sure - b.sure); let d = 0;
  l.forEach((x, k) => { const y = l[k - 1]; x.derece = y && y.t.puan === x.t.puan && y.t.ek === x.t.ek && Math.abs(y.oran - x.oran) < 1e-9 && y.sure === x.sure ? y.derece : k + 1; d = x.derece; }); return l;
}
/* birincilik eşitse ek soru: yalnız eşit takımlar yarışır */
function ekSoru(S) { const b = siralama(S).filter(x => x.derece === 1).map(x => x.i); if (b.length < 2) return false; S.es = b; S.mod0 = S.mod; S.mod = 'ilkbilen'; S.no = 0; S.bitti = false; S.kilit = false; S.siradaki = null; S.soru = null; return true; }
/* ilk deneme başarısı: kurtarma ve tekrar soruları sayılmaz */
const ilkDeneme = (S, f = () => true) => { const k = S.kayit.filter(x => !x.tk && f(x)); return { n: k.length, d: k.filter(x => x.d).length, y: k.filter(x => !x.d && !x.bos).length, b: k.filter(x => x.bos).length, oran: k.length ? k.filter(x => x.d).length / k.length : 0, sure: k.length ? k.reduce((a, x) => a + x.sure, 0) / k.length : 0 }; };
const yildiz = o => o >= .9 ? 3 : o >= .7 ? 2 : o >= .5 ? 1 : 0;

kok.Oyun = { MOD, RENK, baslat, uret, hazirla, soruAc, asamaEk, cevapla, ilerle, siralama, ekSoru, ilkDeneme, yildiz, turler, finalMi, tur, siraBul, zorlukBul };
if (typeof module !== 'undefined') module.exports = kok.Oyun;
})(typeof globalThis !== 'undefined' ? globalThis : this);
