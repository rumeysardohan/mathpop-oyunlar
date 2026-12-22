/* CEBİR PATLAT! - 7. Dinamik soru üretim motoru
   Dış işlevler: generateQuestion, generateDistractors, validateQuestion, normalizeExpression, createQuestionSignature,
   getUnseenQuestion, saveQuestionHistory, checkEquivalentExpression, generateExplanation, generateSimilarQuestion */
(function (kok) {
'use strict';
const C = kok.Cebir, O = kok.Ortak, { DEPO, YANILGI, BECERI, BOLUM, ADIM, S, T, rastgele } = O;
const { oku, polYaz, esdeger, acikMi, carpanMi, kimlik, P } = C;

const normalizeExpression = m => { const o = oku(m); return o ? polYaz(o.p) : null; };
const checkEquivalentExpression = (a, b) => esdeger(a, b);
const duz = s => String(s).replace(/\s+/g, '').replace(/·/g, '').replace(/−/g, '-');
/* iki seçenek öğrenci için aynı anlama mı geliyor? */
const ayniMi = (a, b, metin) => { if (duz(a) === duz(b)) return true; if (metin) return false; const x = oku(a), y = oku(b); return !!x && !!y && P.esit(x.p, y.p); };

/* ---------- kanonik soru imzası ----------
   görev | ifadelerin harf adından bağımsız yapısı | ek veriler. Seçenek sırası, boşluk ve harf adı imzayı değiştirmez. */
function createQuestionSignature(q) { const g = q.imzaGirdi || q; return [g.g, kimlik(g.i || [], g.o || ''), (g.v || []).join(',')].join('|'); }

/* ---------- çeldiriciler: gerçek öğrenci hatalarından ---------- */
function generateDistractors(ham, adet, r) {
  const al = [], ekleS = (s, y, a) => { if (s === undefined || s === '' || al.length >= 12) return; if (ayniMi(s, ham.d, ham.metin) || al.some(x => ayniMi(x.d, s, ham.metin))) return; al.push({ d: s, y, a }); };
  (ham.y || []).forEach(x => ekleS(x[0], x[1], x[2]));
  if (al.length < adet && !ham.metin) { // yedek çeldiriciler: işaret ve küçük işlem hatası
    const o = oku(ham.d);
    if (o) { const p = o.p, eksi = P.carp(p, P.sabit([-1, 1])); ekleS(polYaz(eksi), 'isaret', 'İşaretleri kontrol et.'); for (const n of [1, -1, 2, -2, 3, 10]) { if (al.length >= adet) break; const son = [...p.keys()].pop() ?? ''; ekleS(polYaz(P.topla(p, new Map([[son, [n, 1]]]))), 'islem', 'İşlemi adım adım yeniden yap.'); } }
  }
  return al.slice(0, adet);
}

/* ---------- ifade kurma taneleri ---------- */
const parcala = m => (String(m).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, (_, a, b) => (/[+−]/.test(a) ? `(${a})÷${b}` : `${a}÷${b}`)).replace(/\s|·/g, '').match(/\^\d|\d+|[a-z]|[+−÷()]/g) || []);
function taneler(q, r) {
  const say = new Set(), harf = new Set(), us = new Set(['^2']); let bol = false;
  const topla = (m, yalniz) => parcala(m).forEach(t => { if (/^\d+$/.test(t)) { if (say.size < 7 || yalniz) say.add(+t); } else if (/^[a-z]$/.test(t)) harf.add(t); else if (t[0] === '^') us.add(t); else if (t === '÷') bol = true; });
  topla(q.d, 1); (q.es || []).forEach(e => topla(e, 1)); if (q.bicim !== 'carpan' && !q.bolme) { const a = normalizeExpression(q.d); if (a && !/[{]/.test(a)) topla(a, 1); }
  (q.y || []).forEach(x => { if (say.size < 6) topla(x[0]); }); if (!q.bolme) bol = false;
  let n = 0; while (say.size < 4 && n++ < 20) say.add(r.tam(2, 12));
  return [...[...say].filter(x => x > 0).sort((a, b) => a - b).map(String), ...[...harf].sort(), ...[...us].sort(), '+', '−', '(', ')', ...(bol || q.bolme ? ['÷'] : [])];
}

/* ---------- hata avı: parçalar, aşamalar ---------- */
const yaz = L => typeof L === 'string' ? L : T(L);
function hataKur(h, r) {
  const sag = h.dm ? h.D : h.Y, dogruSag = yaz(h.D), q = { sol: h.sol, sag: yaz(sag), dogruMu: h.dm, dogru: dogruSag, bicim: h.bicim };
  if (h.dm) return q;
  if (Array.isArray(h.Y)) {
    const D = h.D, Y = h.Y, ayni = (a, b) => a[0] === b[0] && a[1] === b[1]; let mod = 'adim', hatali = -1, yer = 0;
    if (h.hatali !== undefined && Y.length > 1) { mod = 'terim'; hatali = yer = h.hatali; }
    else if (Y.length > 1 && Y.length === D.length) { const f = Y.map((t, i) => ayni(t, D[i]) ? -1 : i).filter(i => i >= 0); if (f.length === 1) { mod = 'terim'; hatali = yer = f[0]; } }
    else if (Y.length === D.length - 1) { for (let i = 0; i < D.length; i++) if (D.filter((_, j) => j !== i).every((t, j) => ayni(t, Y[j]))) { mod = 'terim'; hatali = -1; yer = i; break; } }
    if (mod === 'terim') {
      q.parcalar = Y.map((t, i) => (i ? (t[0] < 0 ? '− ' : '+ ') : (t[0] < 0 ? '−' : '')) + S(Math.abs(t[0]), t[1])); q.hatali = hatali;
      const kalan = Y.filter((_, i) => i !== hatali), tk = L => L.flatMap((t, i) => [...(i || t[0] < 0 || L.bas ? [t[0] < 0 ? '−' : '+'] : []), ...parcala(S(Math.abs(t[0]), t[1]))]);
      const on = kalan.slice(0, yer), arka = kalan.slice(yer); arka.bas = true; if (!yer && arka.length && arka[0][0] > 0) arka.bas = true;
      q.tepsi = [...tk(on), ...tk(arka)]; q.imlec = tk(on).length;
    }
  }
  if (!q.parcalar) {
    const dog = h.adim, yasak = new Set([dog, ...(h.yasak || [])]), sec = r.karistir(Object.keys(ADIM).filter(k => !yasak.has(k) && k !== 'orta')).slice(0, 2);
    q.adimlar = r.karistir([dog, ...sec]).map(k => ({ m: ADIM[k], dogru: k === dog })); q.tepsi = []; q.imlec = 0;
  }
  return q;
}

/* ---------- soru üretimi ---------- */
const SURE = { secim: 1, coklu: 1.5, kur: 2, hata: 1.5, sayi: 1.5, altin: 4 };
const TAHMIN = { kolay: 20, orta: 35, zor: 55 };
const PUAN = { kolay: 10, orta: 20, zor: 30 };
const BUL = Object.fromEntries(DEPO.map(s => [s.id, s]));
const secenekYap = (d, y, r, o = {}) => { const l = [{ d, dogru: true }, ...y.map(x => ({ d: x.d, y: x.y, a: x.a }))]; return o.sirali ? l : r.karistir(l); };

function generateQuestion(o = {}) {
  const r = o.r || rastgele(o.tohum ?? Date.now()), havuz = DEPO.filter(s => (!o.sablon || s.id === o.sablon) && (!o.bolum || s.bolum === o.bolum) && (!o.zorluk || s.zor.includes(o.zorluk)) && (!o.beceri || s.beceri === o.beceri) && (o.sablon || s.id !== 'F01'));
  if (!havuz.length) return null;
  for (let dn = 0; dn < (o.deneme || 40); dn++) {
    const s = r.sec(havuz), z = o.zorluk && s.zor.includes(o.zorluk) ? o.zorluk : r.sec(s.zor), dm = o.dogruMu ?? r.f() < .5;
    let h; try { h = s.uret(r, z, dm); } catch (e) { h = null; } if (!h) continue;
    const q = { sablon: s.id, turAd: s.ad, bolum: s.bolum, kazanim: s.kazanim, beceri: s.beceri, zorluk: z, tip: s.tip, metin: h.m || '', ifade: h.e || '', parametreler: h.pr || {}, ipucu: h.ip, cozum: h.c, model: h.mo || null, modelSoruda: !!h.moSoru, birim: h.birim || '', tahminiSure: Math.round(TAHMIN[z] * SURE[s.tip] / 1.2), sureKat: SURE[s.tip], puan: s.bolum === 4 ? 50 : PUAN[z], uzun: h.uzun ? 1 : 0, metinSecenek: h.metin ? 1 : 0 };
    if (s.tip === 'secim' || s.tip === 'coklu') {
      const adet = s.tip === 'coklu' ? h.y.length : o.secenek ? o.secenek - 1 : 3;
      if (s.tip === 'coklu') { const y = []; h.y.forEach(x => { if (!h.d.some(d => ayniMi(d, x[0])) && !y.some(k => ayniMi(k.d, x[0]))) y.push({ d: x[0], y: x[1], a: x[2] }); }); q.dogru = h.d; q.secenekler = r.karistir([...h.d.map(d => ({ d, dogru: true })), ...y]); q.dogruSayisi = h.d.length; }
      else { const y = generateDistractors(h, adet, r); q.dogru = h.d; q.secenekler = secenekYap(h.d, y, r); if (h.sirali) q.secenekler.sort((a, b) => ['Her', 'Baz', 'Hiç'].indexOf(a.d.slice(0, 3)) - ['Her', 'Baz', 'Hiç'].indexOf(b.d.slice(0, 3))); }
      q.esdegerler = [];
    } else if (s.tip === 'kur') { q.dogru = h.d; q.bicim = h.bicim || 'serbest'; q.bolme = h.bolme ? 1 : 0; q.yanlislar = h.y.filter(x => oku(x[0]) && !esdeger(x[0], h.d)).map(x => ({ d: x[0], y: x[1], a: x[2] })); q.taneler = taneler(h, r); q.esdegerler = h.es || []; }
    else if (s.tip === 'sayi') { q.dogru = h.d; q.kosul = h.kosul; q.esdegerler = []; q.yanilgi = h.yk; }
    else if (s.tip === 'hata') { Object.assign(q, hataKur(h, r)); q.metin = 'Bu eşitlik her zaman doğru mu?'; q.ifade = `${q.sol} = ${q.sag}`; q.neden = h.dm ? 'Bu eşitlik doğruydu. İki tarafı açınca aynı ifade çıkıyor.' : h.n; q.yanilgi = h.yk; q.taneler = taneler({ d: q.dogru, bicim: q.bicim, y: typeof h.Y === 'string' ? [[h.Y]] : [[yaz(h.Y)]] }, r); q.esdegerler = []; q.model = h.mo || null; q.ipucu = h.dm ? 'Harf yerine küçük bir sayı koy, iki tarafı hesapla.' : `Harf yerine küçük bir sayı koyup iki tarafı karşılaştır.`; h.g = 'hata'; h.i = [q.sol, q.sag]; h.v = [h.dm ? 1 : 0]; q.cozum = [...h.c, `Doğrusu: ${q.sol} = ${q.dogru}`]; }
    else if (s.tip === 'altin') { q.dogru = h.d; q.esdegerler = []; q.yanilgi = h.yk; q.puan = 150; q.asamalar = h.as.map(a => { const b = { tip: a.tip, baslik: a.baslik, metin: a.m, ifade: a.e || '', dogru: a.d }; if (a.tip === 'kur') { b.bicim = a.bicim; b.yanlislar = a.y.filter(x => !esdeger(x[0], a.d)).map(x => ({ d: x[0], y: x[1], a: x[2] })); b.taneler = taneler(a, r); } else b.secenekler = secenekYap(a.d, a.y.map(x => ({ d: x[0], y: x[1], a: x[2] })), r), b.uzun = 1; return b; }); }
    q.yanilgi = q.yanilgi || (h.y && h.y[0] && h.y[0][1]) || 'islem';
    q.imzaGirdi = { g: h.g, i: h.i || [], o: h.o || '', v: h.v || [] }; q.imza = createQuestionSignature(q);
    if (!validateQuestion(q).length) return q;
  }
  return null;
}

/* ---------- doğrulama: hata listesi döndürür, boşsa soru geçerli ---------- */
const BOZUK = /undefined|NaN|null|Infinity|(^|[^\d])1[a-z](?![a-zçğıöşü])|\+ −|− −|\+ \+|\(\)|\^1(?!\d)|(^|[^\d])0[a-z](?![a-zçğıöşü])/;
function validateQuestion(q) {
  const h = [], bak = (s, y) => { if (s === undefined || s === null || BOZUK.test(String(s))) h.push(`bozuk ${y}: ${s}`); };
  bak(q.metin, 'metin'); bak(q.ifade, 'ifade'); bak(q.ipucu, 'ipucu'); (q.cozum || []).forEach(c => { if (/undefined|NaN|null/.test(c)) h.push('bozuk çözüm: ' + c); });
  if (!q.cozum || !q.cozum.length) h.push('çözüm yok');
  const secim = (s, m, y) => { if (s.filter(x => x.dogru).length !== 1) h.push('tek doğru seçenek yok'); if (s.length < 3) h.push('seçenek az'); s.forEach((a, i) => { bak(a.d, y); s.slice(i + 1).forEach(b => { if (ayniMi(a.d, b.d, m)) h.push(`eş değer seçenek: ${a.d} / ${b.d}`); }); }); };
  const kur = x => { const d = oku(x.dogru); if (!d) return h.push('cevap okunmuyor: ' + x.dogru); if (x.bicim === 'acik' && acikMi(d.agac)) h.push('cevap açık biçimde değil: ' + x.dogru); if (x.bicim === 'carpan' && carpanMi(d.agac, d.agac)) h.push('cevap çarpan biçiminde değil: ' + x.dogru); const t = new Set(x.taneler); parcala(x.dogru).forEach(p => { if (!t.has(p)) h.push('eksik tane: ' + p); }); (x.yanlislar || []).forEach(y => { if (esdeger(y.d, x.dogru)) h.push('yanlış, doğruya eşit'); }); if (x.taneler.length > 18) h.push('tane fazla'); };
  if (q.tip === 'secim') secim(q.secenekler, q.metinSecenek, 'seçenek');
  if (q.tip === 'coklu') { const s = q.secenekler; if (q.dogruSayisi < 2 || s.length - q.dogruSayisi < 2) h.push('çoklu seçim dengesiz'); s.forEach((a, i) => { bak(a.d, 'seçenek'); s.slice(i + 1).forEach(b => { if (ayniMi(a.d, b.d)) h.push('eş değer seçenek'); }); }); }
  if (q.tip === 'kur') kur(q);
  if (q.tip === 'hata') { if (!oku(q.sol) || !oku(q.sag)) h.push('eşitlik okunmuyor'); else if (esdeger(q.sol, q.sag) !== q.dogruMu) h.push(`eşitlik durumu yanlış: ${q.ifade}`); if (!esdeger(q.sol, q.dogru)) h.push('düzeltme yanlış'); if (!q.dogruMu) kur(q); bak(q.sag, 'sağ'); }
  if (q.tip === 'sayi' && !karsiOrnekMi(q.kosul, q.dogru).gecerli) h.push('örnek karşı örnek değil');
  if (q.tip === 'altin') { q.asamalar.forEach(a => a.tip === 'kur' ? kur(a) : secim(a.secenekler, 1, 'özdeşlik')); if (!esdeger(q.asamalar[0].dogru, q.asamalar[2].dogru)) h.push('final aşamaları tutarsız'); }
  if (q.model && q.model.t === 'karo' && q.model.x2 + q.model.x + q.model.bir > 24) h.push('karo fazla');
  return h;
}

/* ---------- cevap denetimi ---------- */
function karsiOrnekMi(k, v) { const n = Number(String(v).replace('−', '-')); if (!Number.isInteger(n)) return { gecerli: false, okunmuyor: true }; const a = P.deger(oku(k.sol).p, { [k.h]: n }), b = P.deger(oku(k.sag).p, { [k.h]: n }); return { gecerli: !C.K.esit(a, b), sol: C.K.sayi(a), sag: C.K.sayi(b), n }; }
const BICIM_UYARI = { parantez: 'Değeri doğru ama parantez kalmış. Parantezi de aç.', benzer: 'Değeri doğru ama benzer terimler ayrı duruyor. Onları birleştir.', carpim: 'Değeri doğru ama çarpım biçiminde değil. Parantez kullanarak çarpanlarına ayır.', ortak: 'Doğru yoldasın. Parantezin içinde hâlâ ortak çarpan var.', eksik: 'Doğru yoldasın ama çarpanlarına tam ayrılmamış.' };
/* kurulan ifadeyi değerlendirir. sonuc: 'okunmuyor' | 'bicim' | 'dogru' | 'yanlis' */
function kurKontrol(x, metin) {
  const o = oku(metin); if (!o) return { sonuc: 'okunmuyor', a: 'Bu hâliyle okunmuyor. Taneleri yeniden diz.' };
  const d = oku(x.dogru);
  if (P.esit(o.p, d.p)) { const b = x.bicim === 'acik' ? acikMi(o.agac) : x.bicim === 'carpan' ? carpanMi(o.agac, d.agac) : ''; return b ? { sonuc: 'bicim', a: BICIM_UYARI[b] } : { sonuc: 'dogru' }; }
  const y = (x.yanlislar || []).find(k => esdeger(k.d, metin)); if (y) return { sonuc: 'yanlis', y: y.y, a: y.a };
  const hs = [...new Set([...P.harfler(o.p), ...P.harfler(d.p)])], yd = hs.filter(k => !P.harfler(d.p).includes(k)); if (yd.length) return { sonuc: 'yanlis', y: 'degisken', a: 'Kullandığın harf bu soruda yok.' };
  if (P.esit(o.p, P.carp(d.p, P.sabit([-1, 1])))) return { sonuc: 'yanlis', y: 'isaret', a: 'Bütün işaretler ters olmuş.' };
  const deger = {}; for (let n = 2; n < 8; n++) { hs.forEach((k, i) => { deger[k] = n + i; }); const a = P.deger(o.p, deger), b = P.deger(d.p, deger); if (!C.K.esit(a, b)) { const f = v => v[1] === 1 ? S(v[0]) || '0' : `{${v[0]}/${v[1]}}`; return { sonuc: 'yanlis', y: x.yanilgi || 'islem', a: `${hs.map(k => `${k} = ${deger[k]}`).join(', ')} için senin ifaden ${f(a)}, doğru ifade ${f(b)} eder.` }; } }
  return { sonuc: 'yanlis', y: 'islem', a: 'İfadeyi yeniden kontrol et.' };
}

/* seçilen yanlışa özel açıklama + adım adım çözüm */
function generateExplanation(q, cevap = {}) {
  const neden = cevap.a || (cevap.sure ? 'Süre doldu. Çözüme birlikte bakalım.' : q.neden || ''), y = cevap.y || q.yanilgi;
  return { neden, yanilgi: y, yanilgiAd: YANILGI[y] || '', adimlar: q.cozum, dogru: q.tip === 'hata' ? `${q.sol} = ${q.dogru}` : q.tip === 'coklu' ? q.dogru.join(', ') : q.tip === 'altin' ? `${q.asamalar[0].dogru} = ${q.dogru}` : q.dogru + (q.birim ? ' ' + q.birim : '') };
}

/* ---------- tekrarsız seçim ----------
   gecmis: kalıcı görülmüş imzalar, ayrilan: bu maç için ayrılanlar. Deneme sayısı sınırlıdır, sonsuz döngü yoktur. */
function getUnseenQuestion(o) {
  const r = o.r || rastgele(o.tohum ?? (Math.random() * 2 ** 32) >>> 0), gec = o.gecmis || new Set(), ayr = o.ayrilan || new Set(), son = o.sonSablonlar || [], kon = o.konumlar || [];
  let havuz = DEPO.filter(s => s.id !== 'F01' && (!o.bolum || s.bolum === o.bolum) && (!o.beceriler || !o.beceriler.length || o.beceriler.includes(s.beceri)) && (!o.sablonlar || o.sablonlar.includes(s.id)));
  if (o.final) havuz = DEPO.filter(s => s.id === 'F01');
  const uygun = z => havuz.filter(s => !z || s.zor.includes(z)), dene = (l, z, adet) => {
    for (const s of l) for (let i = 0; i < adet; i++) { const q = generateQuestion({ r, sablon: s.id, zorluk: z, dogruMu: o.dogruMu, deneme: 12 }); if (q && !gec.has(q.imza) && !ayr.has(q.imza)) return konumla(q, kon, r); } return null; };
  const z = o.zorluk === 'karisik' ? null : o.zorluk, tum = r.karistir(uygun(z)), taze = tum.filter(s => !son.slice(-5).includes(s.id)), eski = tum.filter(s => son.slice(-5).includes(s.id)).sort((a, b) => son.lastIndexOf(a.id) - son.lastIndexOf(b.id));
  let q = dene(taze, z, 10) || dene(eski.filter(s => s.id !== son[son.length - 1] || tum.length === 1), z, 40) || dene(taze, z, 60);
  if (!q && z && !o.zorlukSabit) q = dene(r.karistir(havuz.filter(s => !s.zor.includes(z))), null, 20); // başka zorlukta kullanılmamış şablon
  return q; // null: geçerli yeni soru kalmadı, oyun bunu kullanıcıya bildirir
}
/* doğru cevap art arda aynı yere gelmesin */
function konumla(q, kon, r) {
  if (q.tip !== 'secim' || q.metinSecenek && q.secenekler[0].d.startsWith('Her zaman')) return q;
  const n = q.secenekler.length, i = q.secenekler.findIndex(s => s.dogru), son = kon.slice(-2);
  if (son.includes(i)) { const b = [...Array(n).keys()].filter(k => !son.includes(k)), j = r.sec(b.length ? b : [(i + 1) % n]); [q.secenekler[i], q.secenekler[j]] = [q.secenekler[j], q.secenekler[i]]; }
  return q;
}
/* aynı beceriye yönelik, farklı bir soru */
function generateSimilarQuestion(q, o = {}) {
  const r = o.r || rastgele((Math.random() * 2 ** 32) >>> 0), gec = o.gecmis || new Set(), ayr = new Set([...(o.ayrilan || []), q.imza]);
  for (let i = 0; i < 80; i++) { const y = generateQuestion({ r, sablon: q.sablon, zorluk: q.zorluk, dogruMu: q.tip === 'hata' ? q.dogruMu : undefined }); if (y && !gec.has(y.imza) && !ayr.has(y.imza)) return y; }
  return getUnseenQuestion({ r, bolum: q.bolum, beceriler: [q.beceri], gecmis: gec, ayrilan: ayr });
}
/* geçmiş: depo { kaydet(imza) } verilirse kalıcıdır; Set her durumda güncellenir */
function saveQuestionHistory(q, gecmis, depo) { gecmis.add(q.imza); return depo ? depo.kaydet(q.imza) : Promise.resolve(false); }

kok.Motor = { generateQuestion, generateDistractors, validateQuestion, normalizeExpression, createQuestionSignature, getUnseenQuestion, saveQuestionHistory, checkEquivalentExpression, generateExplanation, generateSimilarQuestion, kurKontrol, karsiOrnekMi, parcala, ayniMi, PUAN, SURE, BUL };
if (typeof module !== 'undefined') module.exports = kok.Motor;
})(typeof globalThis !== 'undefined' ? globalThis : this);
