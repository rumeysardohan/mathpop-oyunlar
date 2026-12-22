/* CEBİR PATLAT! - 15. Oyun ekranı: dört bölüm, üst göstergeler, kovalar, cevaplama, sonuç kartı, duraklatma, öğretmen kontrolü */
(function (kok) {
'use strict';
const { $, G, Yer, Ekran, Pencere, bildir, dugme, tas, cer, gos, kova, kovaR, yiginHtml, yuz, nokta, sahne, Ayar, ayarYaz, Ses, Efekt, Pitir, Makine, Kare, Oyun, Motor, Profil, Depo, rozetBak, soz, mat, kac, sesli, model, orta, sakin } = kok;
const BOLUM = kok.Ortak.BOLUM, YANILGI = kok.Ortak.YANILGI, ZAD = kok.ZAD;

/* E: yalnız bu ekrana ait durum. Oyunun kendisi S içindedir ve her adımda kaydedilir. */
let S = null, E = null;
const kaydet = () => { if (S && !S.bitti) Depo.yerel.koy('aktif', S); };
const hedefMisir = () => { if (S.mod === 'yanlis') return S.liste.length * 2; let t = 0; S.bolumler.forEach(b => { t += S.adet * (b === 4 ? 2 : 1) + (S.final && b === 4 ? 3 : 0); }); return Math.max(3, S.mod === 'ilkbilen' ? t * .7 : t); };
const dolu = t => t.misir ? Math.max(1, Math.min(20, Math.round(20 * t.misir / hedefMisir()))) : 0;
const uz = s => String(s).replace(/\^/g, '').replace(/\{([^{}/]+)\/([^{}/]+)\}/g, (_, a, b) => a.length > b.length ? a : b).length;
const renkT = t => /^\d+$/.test(t) ? ['sari', ''] : /^[a-z]$/.test(t) ? ['turkuaz', ''] : t === '+' ? ['yesil', 'y'] : t === '−' ? ['kirmizi', 'k'] : t === '÷' ? ['turuncu', ''] : /[()]/.test(t) ? ['lavanta', ''] : ['mor', 'm'];
const AD = { '+': 'artı', '−': 'eksi', '÷': 'bölü', '(': 'parantez aç', ')': 'parantez kapat', '^2': 'kare, üs iki', '^3': 'küp, üs üç' };
const tasYaz = t => t[0] === '^' ? `<span class="us"><i></i><sup>${t[1]}</sup></span>` : kac(t);
const tasHtml = (t, i) => { const [r, c] = renkT(t); return `<button type="button" class="it ${c} ${t.length > 2 && t[0] !== '^' ? 'cuzun' : t.length > 1 && t[0] !== '^' ? 'uzun' : ''}" data-t="${kac(t)}" style="--t:var(--tas_${r})" aria-label="${AD[t] || t}">${tasYaz(t)}</button>`; };

/* ---------- ekran ---------- */
Ekran.tanim('oyun', (k, v) => {
  S = kok.S = v.S; E = { faz: 'bekle', dur: !!v.durak, elDur: false, kov: k, son: performance.now(), tikS: -1, oto: 0, sureSoz: false, surduT: -1e9 };
  const tk = S.n > 1; k.innerHTML = `<div class="oyun" data-n="${S.n}"><header class="ust"></header><div class="soruk"></div><div class="govde"></div><div class="kontrol"></div><div class="sol"><div class="balon" aria-live="polite"></div><div class="pitir"></div></div><div class="sag" data-n="${S.n}"></div></div>`;
  E.o = $('.oyun', k); E.pit = Pitir($('.pitir', k)); Ekran.kapanista(E.pit.bitir); if (Yer.sahne) { E.mak = Makine($('.sol', k)); Ekran.kapanista(E.mak.bitir); }
  $('.sag', k).innerHTML = S.takimlar.map((t, i) => kova(i, t, { dolu: dolu(t) })).join('');
  k.addEventListener('click', tikla); Ekran.dinle(window, 'pointermove', surukleHareket, { passive: false }); Ekran.dinle(window, 'pointerup', surukleBirak); Ekran.dinle(window, 'pointercancel', surukleBirak); k.addEventListener('pointerdown', surukleBas);
  Ekran.kapanista(() => { kaydet(); if (E && E.kopya) E.kopya.remove(); E = null; }); E.son = performance.now(); Ekran.tekrarla(vurus, 100);
  if (S.soru && S.kilit) { if (S.son) { ciz(true); sonucKarti(S.son.r, S.son.c, true); } else sonraki(); } else if (S.soru) ciz(); else yeniSoru();
  if (v.durak && E) duraklat(true);
});

/* sıradaki soruyu açar; yeni soru kalmadıysa kullanıcıya sorar */
function yeniSoru() {
  const q = Oyun.soruAc(S, Depo.gecmis, Depo);
  if (!q) { E.faz = 'bekle'; return Pencere.ac({ baslik: 'Yeni soru kalmadı', kapanir: false, ic: '<p>Bu ayarlarla sorulabilecek bütün yeni sorular görüldü. Nasıl devam edelim?</p>', dugmeler: [{ g: 'tekrar', y: 'Eski soruları tekrar sor', f: () => { S.tekrarModu = true; S.ayrilan = []; yeniSoru(); } }, { g: 'temizle', y: 'Geçmişi sil', f: () => Depo.gecmisSil().then(yeniSoru) }, { g: 'menu', y: 'Oyunu bitir', f: () => kok.oyunBitti(S) }] }); }
  S.son = null; S.ui = null; ciz(); kaydet(); if (!Depo.kalici && !E.uyardi && !kok.kayitUyarisi) { kok.kayitUyarisi = true; bildir('Bu cihazda kayıt yapılamıyor. Sorular bu oturumda yine tekrar etmez.', 5200); }
}

/* ---------- çizim ---------- */
function ust() {
  const q = S.soru, t = S.takimlar[Math.max(0, S.sira)], n = Oyun.turler(S), kes = S.mod === 'kesif', p = [];
  p.push(S.toplamSure ? `<span class="saat" id="o-sure" role="timer" aria-label="Kalan süre"><b>${Math.ceil(S.kalan)}</b></span>` : '');
  p.push(gos('ilerleme', `${S.no + 1}/${n}`, { et: `Soru ${S.no + 1}, toplam ${n}` })); if (S.puanlama && S.n === 1) p.push(gos('puan', t.puan, { s: q && q.bolum === 3 ? 'p360 p520' : 'p360', id: 'o-puan', et: 'Puan' })); p.push(gos('seri', S.sira < 0 ? '–' : t.seri, { s: 'p600', id: 'o-seri', et: 'Doğru serisi' })); if (S.n === 1) p.push(gos('misir', t.misir, { s: 'p900', id: 'o-misir', et: 'Kovadaki mısır' }));
  if (q && q.bolum === 3) p.push(gos('termo', `${S.sicaklik}°`, { id: 'o-termo', et: 'Makine sıcaklığı' }));
  $('.ust', E.kov).innerHTML = p.join('') + `<span class="bos"></span>${dugme('ayar', 'Öğretmen kontrolü', { s: 'ikon ogrt', e: S.n === 1 && !kes ? 'data-gizle data-is="ogretmen"' : 'data-is="ogretmen"' })}${dugme('durak', 'Duraklat', { s: 'ikon', e: 'data-is="durak"' })}`; saatYaz();
}
const saatYaz = () => { const e = $('#o-sure', E.kov); if (!e) return; const s = Math.max(0, Math.ceil(S.kalan)); $('b', e).textContent = s; e.style.setProperty('--or', S.toplamSure ? S.kalan / S.toplamSure : 1); e.classList.toggle('az', s <= 5 && E.faz === 'soru'); e.classList.toggle('durdu', E.elDur); };
const asamaBilgi = () => { const q = S.soru, a = S.asama; if (q.tip === 'hata') return [['1. aşama: Karar ver', 'Bu eşitlik her zaman doğru mu?', q.ifade], ['2. aşama: Hatayı bul', q.parcalar ? 'Hatalı terim hangisi?' : 'Makine nerede hata yaptı?', q.parcalar ? '' : q.ifade], ['3. aşama: Onar', 'Sağ tarafı doğru kur.', `${q.sol} = □`]][a]; if (q.tip === 'altin') { const x = q.asamalar[a]; return [`${a + 1}. lamba: ${x.baslik}`, x.metin, x.ifade]; } return ['', q.metin, q.ifade]; };

function soruPaneli() {
  const q = S.soru, [as, m, e] = asamaBilgi(), t = S.sira < 0 ? null : S.takimlar[S.sira], md = q.model && (q.modelSoruda || E.modelAc) ? model(q.modelSoruda ? q.model : { ...q.model, bos: 1 }, false) : '', uzE = uz(e);
  $('.soruk', E.kov).innerHTML = cer('soru', `<div class="${md ? 'mdl' : ''}"><div class="sy"><p class="m ${e ? '' : 'tek'} ${m.length > 90 ? 'uzm' : ''}">${mat(m)}</p>${e ? `<p class="e ${uzE > 26 ? 'ue2' : uzE > 17 ? 'ue' : ''}" aria-label="${kac(sesli(e))}">${mat(e)}</p>` : ''}</div>${md}</div>${S.ipucuKul ? `<p class="ipu">${mat(q.ipucu)}</p>` : ''}`, { sussuz: false }) + (S.n > 1 ? `<span class="kim" style="--tr:${t ? kovaR[S.sira][1] : '#6B3A26'}">${t ? kac(t.ad) : 'Söz kimde?'}</span>` : `<span class="kim" style="--tr:#8E1620">${q.tekrar ? 'Yanık tane' : BOLUM[q.bolum]}</span>`) + `<span class="zr">${ZAD[q.zorluk]}${S.puanlama && !q.tekrar ? ` · ${S.ipucuKul ? Math.floor(q.puan / 2) : q.puan} puan` : ''}</span>`;
}
/* yeni soru veya yeni aşama */
function ciz(sessiz) {
  const q = S.soru; E.faz = sessiz ? 'sonuc' : 'soru'; E.o.style.backgroundImage = `var(--s_b${q.bolum})`; E.o.dataset.b = q.bolum; E.tikS = -1; E.sureSoz = false; if (!S.ui || S.ui.a !== S.asama) { E.modelAc = false; S.ui = uiYap(q); }
  E.o.classList.remove('dar', 'cdar'); $('.oyun .perdelik', E.kov)?.remove(); ust(); soruPaneli(); govde(); kovaIsaret(); makineTemel(); sigdir(); Ekran.sonra(sigdir, 500);
  if (!sessiz) { const tur = q.tip === 'altin' || q.bolum === 4 ? 'altin' : q.tip === 'hata' ? 'hata' : q.tip === 'kur' ? 'kur' : 'soru'; konus(S.no === 0 && S.asama === 0 && S.bi === 0 ? soz('basla') : soz(tur), S.no === 0 && S.asama === 0 ? 'karsilama' : { soru: S.no % 2 ? 'dusunme' : 'konusma', kur: 'isaret', hata: 'soru', altin: 'makine' }[tur]); }
}
const uiYap = q => { const x = q.tip === 'altin' ? q.asamalar[S.asama] : q, u = { a: S.asama, t: [], c: 0, sec: [], sayi: '', gec: [] }; if (q.tip === 'hata' && S.asama === 2) { u.t = q.tepsi.slice(); u.c = q.imlec; } return u; };
const tipi = () => { const q = S.soru; return q.tip === 'hata' ? ['karar', q.parcalar ? 'parca' : 'adim', 'kur'][S.asama] : q.tip === 'altin' ? q.asamalar[S.asama].tip : q.tip; };
const kaynak = () => S.soru.tip === 'altin' ? S.soru.asamalar[S.asama] : S.soru;

function govde() {
  const g = $('.govde', E.kov), c = $('.kontrol', E.kov), q = S.soru, x = kaynak(), t = tipi(), soz_ = S.mod === 'ilkbilen' && S.sira < 0 && !S.kilit, as = asamaBilgi()[0]; E.t = t; g.dataset.t = t; let h = '', d = [];
  const ip = S.ipucu && !S.ipucuKul && S.mod !== 'yanlis' || S.mod === 'yanlis' && !S.ipucuKul && !q.tekrar ? dugme('ipucu', 'İpucu', { e: 'data-is="ipucu"' }) : '';
  if (t === 'secim' || t === 'coklu') {
    const L = x.secenekler, enU = Math.max(...L.map(s => uz(s.d))), lev = x.metinSecenek || x.uzun || enU > 11, al = q.bolum === 4 ? 'altin' : q.zorluk === 'zor' ? 'zor' : '';
    h = lev ? `<div class="levhalar ${enU > 34 ? 'uzun' : ''}" style="--kol:${enU > 34 || L.length === 3 ? 1 : 2}" data-kisa="${enU <= 15 ? 1 : 0}">${L.map((s, i) => `<button type="button" class="tas levha" data-s="${i}" style="--i:${i}" ${t === 'coklu' ? `aria-pressed="${S.ui.sec.includes(i)}"` : ''}>${mat(s.d)}</button>`).join('')}</div>` : `<div class="taneler" data-n="${L.length}">${L.map((s, i) => { const u = uz(s.d); return `<button type="button" class="tane ${al} ${u <= 3 ? 'kisa' : u > 8 ? 'cuz' : u > 5 ? 'uz' : ''} ${S.ui.sec.includes(i) ? 'sec' : ''}" data-s="${i}" style="--i:${i}" ${t === 'coklu' ? `aria-pressed="${S.ui.sec.includes(i)}"` : ''} aria-label="${kac(sesli(s.d))}"><span>${mat(s.d)}</span></button>`; }).join('')}</div>`;
    if (t === 'coklu') { h = `<p class="adimb">${q.dogruSayisi} doğru tane var, hepsini seç.</p>` + h; d = [ip, dugme('temizle', 'Temizle', { e: 'data-is="temizle"' }), dugme('patlat', 'Patlat!', { e: 'data-is="patlat"', s: 'ana' })]; } else d = [ip];
  } else if (t === 'karar') { h = `<div class="levhalar" style="--kol:2" data-kisa="1"><button type="button" class="tas levha buyuk" data-k="1" style="--i:0">Evet, her zaman doğru</button><button type="button" class="tas levha buyuk" data-k="0" style="--i:1">Hayır, hatalı</button></div>`; d = [ip]; }
  else if (t === 'parca') { h = `<div class="denk"><span>${mat(q.sol)} =</span>${q.parcalar.map((p, i) => `<button type="button" class="tas levha parca" data-h="${i}" style="--i:${i}">${mat(p)}</button>`).join('')}</div><button type="button" class="tas levha eksik" data-h="-1" style="--i:${q.parcalar.length}">Bir terim eksik</button>`; d = [ip]; }
  else if (t === 'adim') { h = `<div class="levhalar" style="--kol:1">${q.adimlar.map((p, i) => `<button type="button" class="tas levha" data-ad="${i}" style="--i:${i}">${kac(p.m)}</button>`).join('')}</div>`; d = [ip]; }
  else if (t === 'kur') {
    h = `<div class="cer tepsi" role="group" aria-label="Tarif tepsisi"></div><div class="palet" role="group" aria-label="Taneler">${x.taneler.map(tasHtml).join('')}</div>`;
    d = [q.model && q.model.t === 'alan' && !q.modelSoruda && q.tip === 'kur' && !E.modelAc ? tas('Modeli göster', { e: 'data-is="model"', s: 'mdlb' }) : '', ip, dugme('gerial', 'Geri al', { e: 'data-is="gerial"', s: 'kucult' }), dugme('temizle', 'Temizle', { e: 'data-is="temizle"', s: 'kucult' }), dugme('patlat', 'Patlat!', { e: 'data-is="patlat"', s: 'ana' })];
  } else if (t === 'sayi') {
    h = `<div class="cer ekranc" style="--c:var(--c_cevap)" aria-live="polite"></div><div class="tuslar" style="--kol:${kok.tusKol()}">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '±'].map(n => `<button type="button" class="it ${n === '±' ? 'k' : ''}" data-n="${n}" style="--t:var(--tas_${n === '±' ? 'kirmizi' : 'sari'})" aria-label="${n === '±' ? 'İşareti değiştir' : n}">${n}</button>`).join('')}</div>`; d = [ip, dugme('gerial', 'Geri al', { e: 'data-is="gerial"', s: 'kucult' }), dugme('patlat', 'Patlat!', { e: 'data-is="patlat"', s: 'ana' })];
  }
  if (as) h = `<p class="adimb asa" aria-live="polite">${[0, 1, 2].map(i => `<i class="${i < S.asama ? 'on' : i === S.asama ? 'su' : ''}"></i>`).join('')}<span>${kac(as)}</span></p>` + h;
  if (soz_) { d = [`<div class="sozk"><b>Önce kim söz aldı?</b><div class="sira">${S.takimlar.map((tm, i) => S.denenen.includes(i) || S.es && !S.es.includes(i) ? '' : `<button type="button" class="tas sozb" data-soz="${i}" style="--t:var(--tas_${['kirmizi', 'turkuaz', 'mor', 'yesil'][i]})">${kac(tm.ad)}</button>`).join('')}</div></div>`]; }
  g.innerHTML = h; c.innerHTML = d.join(''); g.classList.toggle('kapali', soz_); g.inert = soz_ || S.kilit; if (t === 'kur') tepsi(); if (t === 'sayi') sayiYaz();
  S.ui.gec.forEach(i => { const b = $(`[data-s="${i}"]`, g); if (b) { b.classList.add('yanlis'); b.disabled = true; } });
}
/* içerik sığmazsa önce balon, sonra alt şerit sıkıştırılır */
function sigdir() { if (!E) return; const g = $('.govde', E.kov), o = E.o, tas_ = () => g.scrollHeight > g.clientHeight + 2 || !Yer.sahne && o.scrollHeight > o.clientHeight + 2; o.classList.remove('dar', 'cdar', 'mdar'); if (tas_()) o.classList.add('dar'); if (tas_()) o.classList.add('cdar'); if (tas_()) o.classList.add('mdar'); g.classList.toggle('kay', tas_()); }
kok.oyunSigdir = sigdir; kok.tusKol = () => Yer.dikey ? 4 : Yer.W < 760 ? 5 : 6;
const kovaIsaret = () => E.kov.querySelectorAll('.kova').forEach((e, i) => { e.classList.toggle('aktif', S.n > 1 && i === S.sira); e.classList.toggle('pasif', S.n > 1 && S.sira >= 0 && i !== S.sira); });
const makineTemel = () => { if (!E || !E.mak) return; E.mak.sicaklik(S.sicaklik); const b = S.soru ? S.soru.bolum : 1; E.mak.hazne(S.sicaklik > 80 ? 'asiri_isi' : S.sicaklik > 50 ? 'isinma' : b === 4 ? 'altin' : 'taneler'); E.mak.lambalar(S.soru && S.soru.tip === 'altin' ? S.asama : null); E.mak.kapakAc(false); };
function konus(m, poz) { const b = $('.balon', E.kov); b.textContent = m; E.pit.durum(poz || 'konusma', 'bekleme'); clearTimeout(E.kz); E.kz = Ekran.sonra(() => { if (E && E.pit.ad === poz && E.faz === 'soru') E.pit.durum('bekleme'); }, 4200); }

/* ---------- süre: tek zamanlayıcı. Duraklatınca, pencere açıkken ve cevaplama sırasında ilerlemez ---------- */
function vurus() {
  if (!E) return; const s = performance.now(), dt = Math.min(.5, (s - E.son) / 1000); E.son = s; if (E.dur || document.hidden || Pencere.acik) return;
  if (E.faz === 'sonuc' && E.oto > 0 && (E.oto -= dt) <= 0) { E.oto = 0; return sonraki(); }
  if (E.faz !== 'soru' || S.kilit) return; if (E.elDur) return; S.gecen += dt; if (!S.toplamSure) return; S.kalan = Math.max(0, S.kalan - dt); const n = Math.ceil(S.kalan); if (n !== E.tikS) { E.tikS = n; saatYaz(); if (n <= 5 && n > 0) Ses.cal('tik'); if (n <= 7 && !E.sureSoz && S.toplamSure > 12) { E.sureSoz = true; konus(soz('sure'), 'saskin'); const [x, y] = orta($('#o-sure', E.kov)); Efekt.oynat('hiz', x, y, 150); } if (n % 5 === 0) kaydet(); }
  if (S.kalan <= 0) bitir({ dogru: false, bos: true, sure: true, a: 'Süre doldu. Çözüme birlikte bakalım.' });
}

/* ---------- dokunma olayları ---------- */
function tikla(e) {
  if (!E) return; const b = e.target.closest('button'); if (!b || b.disabled) { if (E.faz === 'soru' && E.t === 'kur' && e.target.closest('.tepsi')) imlecKoy(e.clientX, e.clientY); return; } const d = b.dataset, is = d.is;
  if (is === 'durak') { Ses.cal('dugme'); return duraklat(); } if (is === 'devam') { Ses.cal('dugme'); return devamEt(); } if (is === 'ayarlar') { Ses.cal('dugme'); return Ekran.git('ayarlar', { geri: 'oyun' }); } if (is === 'menu') { Ses.cal('dugme'); kaydet(); Ekran.git('menu'); return bildir('Oyun kaydedildi. Menüden devam edebilirsin.'); } if (is === 'ogretmen') { Ses.cal('dugme'); return ogretmenKontrol(); }
  if (is === 'sonraki') { Ses.cal('dugme'); return sonraki(); } if (is === 'ackla') { Ses.cal('dugme'); return aciklamaAc(); }
  if (E.faz !== 'soru' || S.kilit || E.dur) return;
  if (d.soz !== undefined) { S.sira = +d.soz; Ses.cal('kova'); ust(); soruPaneli(); govde(); kovaIsaret(); sigdir(); Ekran.sonra(sigdir, 400); kaydet(); return konus('Söz sizde! Cevabınızı işaretleyin.', 'isaret'); }
  if (S.mod === 'ilkbilen' && S.sira < 0) return;
  if (d.s !== undefined) return secenek(+d.s, b); if (d.k !== undefined) return karar(d.k === '1', b); if (d.h !== undefined) return hataYeri(+d.h, b); if (d.ad !== undefined) return hataAdim(+d.ad, b);
  if (d.n !== undefined) return tus(d.n); if (d.y !== undefined) return performance.now() - E.surduT < 150 ? 0 : taneSil(+d.y); if (d.t !== undefined) return performance.now() - E.surduT < 150 ? 0 : taneKoy(d.t);
  if (is === 'ipucu') { S.ipucuKul = true; Ses.cal('tane'); soruPaneli(); b.remove(); konus(soz('ipucu'), 'ipucu'); sigdir(); return kaydet(); }
  if (is === 'model') { E.modelAc = true; soruPaneli(); b.remove(); sigdir(); return; }
  if (is === 'temizle') { Ses.cal('tane'); if (E.t === 'coklu') { S.ui.sec = []; E.kov.querySelectorAll('[data-s]').forEach(x => { x.classList.remove('sec'); x.setAttribute('aria-pressed', false); }); } else if (S.ui.t.length) { gecmiseYaz(); S.ui.t = []; S.ui.c = 0; tepsi(); } return kaydet(); }
  if (is === 'gerial') { Ses.cal('dugme'); if (E.t === 'sayi') { S.ui.sayi = S.ui.sayi.slice(0, -1); if (S.ui.sayi === '−') S.ui.sayi = ''; sayiYaz(); } else geriAl(); return kaydet(); }
  if (is === 'patlat') return patlat(b);
}
function secenek(i, b) {
  if (E.t === 'coklu') { const l = S.ui.sec, k = l.indexOf(i); if (k < 0) l.push(i); else l.splice(k, 1); b.classList.toggle('sec', k < 0); b.setAttribute('aria-pressed', k < 0); Ses.cal('tane'); return kaydet(); }
  const x = kaynak(), s = x.secenekler[i]; if (S.soru.tip === 'altin') { if (s.dogru) return asamaGec(b); return bitir({ dogru: false, y: s.y, a: s.a, cevap: s.d }, b); }
  bitir(s.dogru ? { dogru: true, cevap: s.d } : { dogru: false, y: s.y, a: s.a, cevap: s.d, i }, b);
}
function karar(ev, b) { const q = S.soru; if (ev !== q.dogruMu) return bitir({ dogru: false, y: q.dogruMu ? 'genelleme' : q.yanilgi, a: q.neden, cevap: ev ? 'Her zaman doğru' : 'Hatalı' }, b); if (q.dogruMu) return bitir({ dogru: true, cevap: 'Her zaman doğru' }, b); asamaGec(b); }
function hataYeri(i, b) { const q = S.soru; if (i === q.hatali) return asamaGec(b); bitir({ dogru: false, y: q.yanilgi, a: `Hata burada değildi. ${q.neden || ''}`, cevap: i < 0 ? 'Bir terim eksik' : q.parcalar[i] }, b); }
function hataAdim(i, b) { const q = S.soru; if (q.adimlar[i].dogru) return asamaGec(b); bitir({ dogru: false, y: q.yanilgi, a: `Hata bu adımda değildi. ${q.neden || ''}`, cevap: q.adimlar[i].m }, b); }
/* çok aşamalı sorularda sonraki aşama */
function asamaGec(b) {
  E.faz = 'anim'; if (b) { b.classList.add('dogru'); const [x, y] = orta(b); Efekt.oynat(S.soru.tip === 'altin' ? 'parilti' : 'dogru', x, y, 190); Efekt.oynat('hamur', x, y, 230, { b: .1 }); } Ses.cal(S.soru.tip === 'altin' ? 'rozet' : 'kova'); Oyun.asamaEk(S); S.ui = null; if (E.mak) { E.mak.titret(.7); if (S.soru.tip === 'altin') E.mak.lambalar(S.asama); } kaydet(); Ekran.sonra(() => { if (E) ciz(); }, sakin() ? 250 : 750);
}
/* sayı tuşları */
function tus(n) { const u = S.ui; if (n === '±') u.sayi = u.sayi[0] === '−' ? u.sayi.slice(1) : '−' + u.sayi; else if (u.sayi.replace('−', '').length < 3) u.sayi = (u.sayi === '0' ? '' : u.sayi === '−0' ? '−' : u.sayi) + n; else return; Ses.cal('tane'); sayiYaz(); kaydet(); }
const sayiYaz = () => { $('.ekranc', E.kov).innerHTML = `${S.soru.kosul.h} = ${S.ui.sayi || '<b class="kutu">?</b>'}`; };

/* ---------- tarif tepsisi ---------- */
const gecmiseYaz = () => { E.gm = E.gm || []; E.gm.push([S.ui.t.slice(), S.ui.c]); if (E.gm.length > 40) E.gm.shift(); };
function geriAl() { if (E.gm && E.gm.length && E.gmA === S.asama + S.soru.imza) { const [t, c] = E.gm.pop(); S.ui.t = t; S.ui.c = c; } else if (S.ui.c > 0) { S.ui.t.splice(--S.ui.c, 1); } else return; tepsi(); }
function taneKoy(t, yer) { const u = S.ui; if (E.gmA !== S.asama + S.soru.imza) { E.gm = []; E.gmA = S.asama + S.soru.imza; } if (u.t.length >= 24) return bildir('Tepsi doldu. Bazı taneleri çıkar.'); gecmiseYaz(); const i = yer ?? u.c; u.t.splice(i, 0, t); u.c = i + 1; Ses.cal('tane'); tepsi(i); kaydet(); }
function taneSil(i) { gecmiseYaz(); S.ui.t.splice(i, 1); S.ui.c = i; Ses.cal('dugme'); tepsi(); kaydet(); }
function tepsi(yeni) {
  const e = $('.tepsi', E.kov), u = S.ui, x = kaynak(); let h = ''; E.gmA = E.gmA || S.asama + S.soru.imza;
  u.t.forEach((t, i) => { if (i === u.c) h += '<i class="imlec"></i>'; if (t[0] === '^') h += `<button type="button" class="p us ${i === yeni ? 'yeni' : ''}" data-y="${i}" aria-label="${AD[t] || t}, çıkar"><sup>${t[1]}</sup></button>`; else { const [r, c] = renkT(t); h += `<button type="button" class="p ${c} ${i === yeni ? 'yeni' : ''} ${t.length > 1 ? 'genis' : ''}" data-y="${i}" style="--t:var(--tas_${r})" aria-label="${AD[t] || t}, çıkar">${kac(t)}</button>`; } }); if (u.c >= u.t.length) h += '<i class="imlec"></i>';
  e.innerHTML = (u.t.length ? '' : '<span class="bosyazi">Taneleri sırayla seç.</span>') + h + (S.soru.birim && S.soru.tip === 'kur' ? `<span class="birim">${mat(S.soru.birim)}</span>` : ''); e.classList.toggle('kalabalik', u.t.length > 9);
}
/* tepside bir noktaya en yakın aralık */
const aralik = (x, y) => { const l = [...E.kov.querySelectorAll('.tepsi .p')]; let en = l.length, d = 1e9; l.forEach((b, i) => { const r = b.getBoundingClientRect(), dy = Math.abs(y - (r.top + r.height / 2)) * 2.5; [[r.left, i], [r.right, i + 1]].forEach(([a, k]) => { const m = Math.abs(x - a) + dy; if (m < d) { d = m; en = k; } }); }); return en; };
const imlecKoy = (x, y) => { S.ui.c = aralik(x, y); tepsi(); };
/* sürükleme: dokunmanın yanında ikinci yol. 9 px hareketten sonra başlar. */
function surukleBas(e) { if (!E || E.faz !== 'soru' || S.kilit || E.t !== 'kur' || E.sur) return; const b = e.target.closest('.it[data-t],.p[data-y]'); if (!b || S.mod === 'ilkbilen' && S.sira < 0) return; E.sur = { b, x: e.clientX, y: e.clientY, id: e.pointerId, t: b.dataset.t || S.ui.t[b.dataset.y], i: b.dataset.y }; }
function surukleHareket(e) { const s = E && E.sur; if (!s || e.pointerId !== s.id) return; if (!E.kopya) { if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 9) return; const k = document.createElement('div'); k.innerHTML = tasHtml(s.t); E.kopya = k.firstChild; E.kopya.classList.add('surukle'); document.body.append(E.kopya); s.b.classList.add('tut'); } e.preventDefault(); E.kopya.style.left = e.clientX + 'px'; E.kopya.style.top = e.clientY + 'px'; }
function surukleBirak(e) {
  const s = E && E.sur; if (!s || e.pointerId !== s.id) return; E.sur = null; s.b.classList.remove('tut');
  if (!E.kopya) return;
  E.kopya.remove(); E.kopya = null; E.surduT = performance.now(); if (e.type !== 'pointerup' || E.faz !== 'soru') return; const r = $('.tepsi', E.kov).getBoundingClientRect(), ic = e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 30 && e.clientY < r.bottom + 30;
  if (s.i === undefined) { if (ic) taneKoy(s.t, aralik(e.clientX, e.clientY)); } else { const i = +s.i; if (!ic) return taneSil(i); let h = aralik(e.clientX, e.clientY); gecmiseYaz(); S.ui.t.splice(i, 1); if (h > i) h--; S.ui.t.splice(h, 0, s.t); S.ui.c = h + 1; Ses.cal('tane'); tepsi(h); kaydet(); }
}
const uyar = (m, e) => { Ses.cal('dugme'); if (e) { e.classList.remove('titre'); void e.offsetWidth; e.classList.add('titre'); } konus(m, 'dusunme'); const g = $('.govde', E.kov); let u = $('.uyari', g); if (!u) { u = document.createElement('p'); u.className = 'adimb uyari'; u.setAttribute('role', 'alert'); const t = $('.tepsi,.ekranc,.taneler,.levhalar', g); t ? t.after(u) : g.append(u); } u.textContent = m; clearTimeout(E.uz); E.uz = Ekran.sonra(() => u.remove(), 5000); sigdir(); };
function patlat() {
  const q = S.soru, x = kaynak(), u = S.ui;
  if (E.t === 'coklu') { const n = q.dogruSayisi; if (!u.sec.length) return uyar('Önce taneleri seç.'); if (u.sec.length < n) return uyar(`${n} doğru tane var. ${n - u.sec.length} tane daha seçmelisin.`); const yn = u.sec.map(i => q.secenekler[i]).filter(s => !s.dogru), ek = q.secenekler.filter((s, i) => s.dogru && !u.sec.includes(i)); const cv = u.sec.map(i => q.secenekler[i].d).join(', '); return bitir(!yn.length && !ek.length ? { dogru: true, cevap: cv } : { dogru: false, y: (yn[0] || {}).y, a: (yn[0] || {}).a || 'Bazı doğru taneler seçilmemiş.', cevap: cv }); }
  if (E.t === 'sayi') { if (!u.sayi || u.sayi === '−') return uyar('Önce bir sayı yaz.'); const k = Motor.karsiOrnekMi(q.kosul, u.sayi), h = q.kosul.h, n = String(k.n).replace('-', '−'), f = v => String(v).replace('-', '−'); return bitir(k.gecerli ? { dogru: true, cevap: `${h} = ${n}`, nd: `${h} = ${n} için sol taraf ${f(k.sol)}, sağ taraf ${f(k.sag)}. Eşit değil, karşı örnek geçerli.` } : { dogru: false, y: q.yanilgi, a: `${h} = ${n} için iki taraf da ${f(k.sol)}. Bu değer eşitliği bozmuyor.`, cevap: `${h} = ${n}` }, $('.ekranc', E.kov)); }
  const e = $('.tepsi', E.kov), m = u.t.join(''); if (!m) return uyar('Tepsi boş. Önce taneleri diz.', e); const s = Motor.kurKontrol(x, m); if (s.sonuc === 'okunmuyor' || s.sonuc === 'bicim') return uyar(s.a, e);
  if (s.sonuc === 'yanlis') { e.classList.add('bad'); return bitir({ dogru: false, y: s.y, a: s.a, cevap: m }, e); } e.classList.add('ok'); if (q.tip === 'altin' && S.asama < 2) return asamaGec(e); bitir({ dogru: true, cevap: m }, e);
}

/* ---------- cevabın sonucu ---------- */
function bitir(c, b) {
  if (E.faz !== 'soru') return; const q = S.soru; if (E.sur) { E.sur = null; if (E.kopya) { E.kopya.remove(); E.kopya = null; } } const r = Oyun.cevapla(S, c); if (!r) return; E.faz = 'anim';
  const gv = $('.govde', E.kov), t = S.takimlar[r.takim]; gv.inert = true; $('.kontrol', E.kov).innerHTML = '';
  if (r.devam) { // ilk bilen: söz diğer takımlara geçer
    if (b) { b.classList.add('yanlis'); const [x, y] = orta(b); Efekt.oynat('duman', x, y, 190); } if (c.i !== undefined && b && b.dataset.s) S.ui.gec.push(c.i); Ses.cal('yanlis'); konus('Olmadı. Söz diğer takımlarda!', 'saskin'); S.ui.t = []; S.ui.c = 0; S.ui.sec = []; S.ui.sayi = ''; const g = S.ui.gec; if (q.tip === 'altin' || q.tip === 'hata') S.ui = null; kaydet();
    return Ekran.sonra(() => { if (!E) return; if (!S.ui) return ciz(); S.ui.gec = g; E.faz = 'soru'; ust(); soruPaneli(); govde(); kovaIsaret(); sigdir(); }, 1100);
  }
  ustelik(q, r, c); S.son = { r, c }; const hed = b || gv;
  if (c.dogru) { S.seriKut = t.seri; dogruAnim(q, r, hed); } else yanlisAnim(q, c, hed);
  if (E.t === 'secim' || E.t === 'coklu') { const L = kaynak().secenekler; gv.querySelectorAll('[data-s]').forEach(x => { const s = L[x.dataset.s], sc = E.t === 'coklu' ? S.ui.sec.includes(+x.dataset.s) : x === b; x.classList.remove('sec'); if (s.dogru) x.classList.add('dogru'); else if (sc) x.classList.add('yanlis'); else x.classList.add('sonuk'); }); } else if (b && b.classList.contains('levha')) b.classList.add(c.dogru ? 'dogru' : 'yanlis');
  kaydet(); Ekran.sonra(() => { if (E && E.faz === 'anim') sonucKarti(r, c); }, sakin() ? 500 : c.dogru ? (q.tip === 'altin' ? 2600 : 1350) : 1250);
}
/* profil, rozet ve yanlış soru kayıtları */
function ustelik(q, r, c) {
  const p = Profil.p, d = c.dogru; if (q.tekrar) { p.tekrar = p.tekrar || { n: 0, d: 0 }; p.tekrar.n++; if (d) { p.tekrar.d++; Depo.yanlisSil(q.imza); } } else if (r.takim >= 0) {
    p.cozulen++; if (d) { p.dogru++; const s = p.say; if (q.beceri === 'katsayi') s.katsayi++; if (q.tip === 'kur') s.kur++; if (q.tip === 'hata' && !q.dogruMu) s.hata++; if (S.gecen < 10) s.hizli++; if (q.beceri === 'ozdeslik') s.ozdeslik++; if (q.tip === 'altin') s.altin = 1; } const t = S.takimlar[r.takim]; p.enSeri = Math.max(p.enSeri, t.enSeri); if (S.n === 1 && S.puanlama) p.enYuksek = Math.max(p.enYuksek, t.puan);
    if (!d) Depo.yanlisEkle(q); }
  const y = rozetBak(); r.rozet = y.map(x => x.id); S.rozet.push(...r.rozet); Profil.yaz();
}
function dogruAnim(q, r, b) {
  const [x, y, w] = orta(b), al = q.bolum === 4, br = Math.min(innerWidth, innerHeight), g = al ? 't_altin' : 't_patlamis', say = q.tip === 'altin' ? 6 : al ? 2 : 1, kv = $(`[data-kova="${r.takim}"]`, E.kov), kvr = kv.getBoundingClientRect(), hed = kvr.width ? [kvr.left + kvr.width / 2, kvr.top + kvr.height * .18] : [innerWidth - 60, 60];
  Ses.cal(al ? 'altin' : 'dogru'); Efekt.oynat(al ? 'altinpatla' : 'patla', x, y, br * (al ? .46 : .36)); Efekt.oynat('tereyagi', x, y, br * .3, { b: .12 }); Efekt.sac(g, x, y, al ? 12 : 8, br * .06, .8); Efekt.oynat('dogru', x, y - br * .08, br * .22, { b: .2 }); if (al) Efekt.oynat('parilti', x, y, br * .4, { b: .25 });
  for (let i = 0; i < say; i++) Efekt.ucur(g, x + (i % 3 - 1) * 20, y, hed[0], hed[1], br * .085, { b: .35 + i * .13, son: () => { if (E && i === say - 1) kovaGuncel(r.takim, 1); } });
  if (E.mak) { E.mak.titret(1); E.mak.hazne(al ? 'altin' : 'tam_kapasite'); const [mx, my, mw] = E.mak.yer(); Efekt.sac(g, mx, my - mw * .4, 5, mw * .13, .7); if (q.tip === 'altin') { E.mak.lambalar(3); E.mak.kapakAc(true); } } if (q.tip === 'altin') { Efekt.kutla(); Ses.cal('kupa'); Ekran.sonra(() => { if (!E || E.faz !== 'anim') return; const k = document.createElement('img'); k.className = 'kupa'; k.alt = 'Altın mısır kupası'; k.src = G.url('o_altin_misir_kupasi'); E.o.append(k); Efekt.oynat('parilti', innerWidth / 2, innerHeight * .46, br * .7, { fps: 10 }); }, 600); }
  const s = S.takimlar[r.takim].seri; konus(s >= 3 ? soz('seri') : soz('dogru'), q.tip === 'altin' ? 'zafer' : s >= 3 ? 'dans' : s === 2 ? 'kutlama' : 'sevinme'); if (s >= 3) Efekt.oynat('yildiz', x, y - br * .12, br * .3, { b: .3 }); if (sakin()) kovaGuncel(r.takim); else Ekran.sonra(() => E && kovaGuncel(r.takim), 1300); ustSayi(r.takim);
}
function yanlisAnim(q, c, b) {
  const [x, y] = orta(b), br = Math.min(innerWidth, innerHeight); Ses.cal('yanlis'); if (!c.bos) Efekt.oynat('taneyan', x, y, br * .28, { fps: 10 }); Efekt.oynat('duman', x, y - br * .08, br * .36, { b: .2, fps: 8 }); if (!c.bos) Efekt.oynat('yanlis', x, y - br * .1, br * .2, { b: .1 }); if (S.sicaklik > 60) { Efekt.oynat('isi', x, y + br * .05, br * .4, { b: .3 }); Ses.cal('sicak'); }
  if (E.mak) { E.mak.hazne('duman'); E.mak.titret(.6); const [mx, my, mw] = E.mak.yer(); Efekt.oynat('duman', mx, my - mw * .5, mw * .8, { b: .3, fps: 8 }); } const t = S.takimlar[S.sira]; konus(t && t.ardYanlis >= 2 ? soz('ikinci') : soz('yanlis'), t && t.ardYanlis >= 2 ? 'ipucu' : c.bos ? 'saskin' : 'uzulme'); ustSayi(S.sira);
}
const ustSayi = i => { const t = S.takimlar[Math.max(0, i)], y = (id, v) => { const e = $('#' + id, E.kov); if (e) e.textContent = v; }; y('o-puan', t.puan); y('o-seri', t.seri); y('o-misir', t.misir); y('o-termo', S.sicaklik + '°'); };
function kovaGuncel(i, hop) { const e = $(`[data-kova="${i}"]`, E.kov), t = S.takimlar[i]; if (!e) return; const n = dolu(t), a = e.dataset.d; if (a === String(n) && !hop) return; e.dataset.d = n; $('.yig', e).innerHTML = yiginHtml(n); e.querySelectorAll('.pu,.pu2').forEach(p => { p.textContent = t.puan; }); if (hop) { Ses.cal('kova'); e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); if (i === 1 && t.seri >= 3 && !sakin() && !$('.sev', e)) { const c = document.createElement('canvas'); c.className = 'sev'; e.append(c); const d = Kare(c, 'a_kova_sevinme', 8); $('.kk', e).style.opacity = 0; Ekran.sonra(() => { d(); c.remove(); $('.kk', e).style.opacity = ''; }, 1100); Ekran.kapanista(d); } } }

/* sonuç kartı: neden, doğru cevap, adım adım çözüm, model */
function sonucKarti(r, c, geri) {
  E.faz = 'sonuc'; const q = S.soru, d = r.dogru, x = Motor.generateExplanation(q, c), t = S.takimlar[r.takim], kes = S.mod === 'kesif', oto = S.otomatik && d && !geri && !r.kurtar, rz = (r.rozet || []).map(id => kok.ROZET.find(z => z.id === id)), son = S.no + 1 >= Oyun.turler(S), bol = son && !S.es && S.mod !== 'yanlis' && S.bi < S.bolumler.length - 1, sirad = !son && S.n > 1 && S.mod === 'sirali' ? S.takimlar[(S.ofset + Math.floor((S.no + 1) / S.n) + (S.no + 1) % S.n) % S.n] : null;
  const bas = d ? (q.tip === 'altin' ? 'Altın makine çalıştı!' : 'Doğru!') : c.bos ? (c.sure ? 'Süre doldu' : 'Cevap burada') : 'Bu tane yandı', etk = r.kurtar ? 'Mısırları kurtar' : son ? (bol ? 'Sıradaki bölüm' : 'Sonuçlar') : 'Devam', ned = d ? c.nd || (q.tip === 'hata' && q.dogruMu ? q.neden : '') : x.neden;
  const puan = d && S.puanlama && !q.tekrar ? `<div class="puanlar"><span class="rz">+${r.temel} puan${S.ipucuKul ? ' (ipuculu)' : ''}</span>${r.bonus.map(b => `<span class="rz">${b[0]} +${b[1]}</span>`).join('')}</div>` : '', md = q.model ? model(q.model, true) : '';
  const coz = `<div class="coz ${md ? '' : 'tekk'}"><ol>${x.adimlar.map(a => `<li>${mat(a)}</li>`).join('')}</ol>${md}</div>`, rzh = rz.length ? `<div class="puanlar yeniroz">${rz.map(z => `<span class="rz roz">${G.html(z.g)}<span>Yeni rozet: ${z.ad}</span></span>`).join('')}</div>` : '';
  const p = document.createElement('div'); p.className = 'perdelik'; p.innerHTML = cer(d ? 'dogru' : 'yanlis', `<h2>${bas}</h2><div class="kaydir">${S.n > 1 && t ? `<p class="yo">${kac(t.ad)}</p>` : ''}<p class="dg">${mat(x.dogru)}</p>${ned ? `<p class="nd">${mat(ned)}</p>` : ''}${kes ? `<p class="nd tart">Bu cevaba nasıl ulaştın? Arkadaşlarına gerekçeni anlat.</p><div id="s-ac" hidden>${coz}</div>` : coz}${!d && !c.bos && x.yanilgiAd ? `<p class="yo">Çalışılacak nokta: ${x.yanilgiAd}</p>` : ''}${puan}${rzh}</div><div class="alt">${kes ? dugme('ipucu', 'Açıklamayı göster', { e: 'data-is="ackla"' }) : ''}${dugme('devam', etk, { e: 'data-is="sonraki" data-odak', s: oto ? 'dolan' : '', st: oto ? '--sn:4.5s' : '' })}</div>${sirad ? `<p class="yo sirad">Sırada: <b>${kac(sirad.ad)}</b></p>` : ''}`, { s: 'sonuck' });
  E.o.querySelectorAll('.kupa').forEach(x => x.remove()); E.o.append(p); E.oto = oto ? 4.5 : 0; makineTemel(); if (rz.length) Ses.cal('rozet'); const o = p.querySelector('[data-odak]'); if (o) o.focus({ preventScroll: true }); if (oto) p.addEventListener('pointerdown', e => { if (!e.target.closest('[data-is]')) { E.oto = 0; o.classList.remove('dolan'); } });
}
const aciklamaAc = () => { const a = $('#s-ac', E.kov); if (a) a.hidden = false; const b = $('[data-is="ackla"]', E.kov); if (b) b.remove(); };
function sonraki() {
  if (!E || E.faz === 'gec') return; E.faz = 'gec'; const kur = S.son && S.son.r.kurtar; const n = Oyun.ilerle(S); S.son = null; S.ui = null; Efekt.temizle(); if (!S.bitti) kaydet();
  if (kur && !S.bitti) { S.takimlar[Math.max(0, S.sira)].ardYanlis = 0; const son = { S, sonra: n === 'bolum' ? 'gecis' : 'oyun' }; return Ekran.git('kurtar', son); }
  if (n === 'bitti') return kok.oyunBitti(S); if (n === 'bolum') return Ekran.git('gecis', { S }); yeniSoru();
}

/* ---------- duraklatma ---------- */
function duraklat(sessiz) {
  if (!E || E.dkat) return; E.dur = true; kaydet(); E.o.inert = true; const p = document.createElement('div'); p.className = 'dkat'; E.dkat = p; const m = soz('mola');
  p.innerHTML = Yer.sahne ? sahne('s_durak', `<h2 class="gizli" style="position:absolute">Oyun duraklatıldı</h2>${nokta('s_durak', [40.5, 28.5, 45.5, 18.6], 'Devam Et', { yr: '5rem', e: 'data-is="devam" data-odak' })}${nokta('s_durak', [40.5, 49, 45.5, 17.8], 'Ayarlar', { yr: '5rem', e: 'data-is="ayarlar"' })}${nokta('s_durak', [40.5, 68.5, 45.5, 18], 'Ana Menü', { yr: '5rem', e: 'data-is="menu"' })}`) : kok.duz('t_durak', 'Oyun duraklatıldı', `<div class="dic"><div class="koltuk">${G.html('pitir_koltuk')}</div><div class="dbut"><p class="slogan">${m}</p>${dugme('devam', 'Devam Et', { e: 'data-is="devam" data-odak', s: 'genis', st: '--h:4.2rem' })}${dugme('ayar', 'Ayarlar', { e: 'data-is="ayarlar"', s: 'genis', st: '--h:3.8rem' })}${dugme('menu', 'Ana Menü', { e: 'data-is="menu"', s: 'genis', st: '--h:3.8rem' })}</div></div>`);
  E.kov.append(p); kok.hizala(p); if (!sessiz) p.querySelector('[data-odak]').focus({ preventScroll: true });
}
function devamEt() { if (!E || !E.dkat) return; E.dkat.remove(); E.dkat = null; E.o.inert = false; E.dur = false; E.son = performance.now(); kok.hizala(E.kov); }
kok.oyunDuraklat = () => { if (E && !E.dkat && E.faz !== 'bekle' && !Pencere.acik) duraklat(true); else kaydet(); };
kok.oyunDurumu = () => E && ({ faz: E.faz, dur: E.dur, dkat: !!E.dkat });

/* ---------- öğretmen kontrol paneli: açıkken süre durur ---------- */
function ogretmenKontrol() {
  const soruda = E.faz === 'soru' && !S.kilit, b = (id, y, o) => tas(y, { e: `data-o="${id}" ${o ? 'disabled' : ''}` });
  Pencere.ac({ baslik: 'Öğretmen kontrolü', gen: '44rem', ic: `<div class="izgara ogk">${b('sure', E.elDur ? 'Süreyi başlat' : 'Süreyi durdur', !S.toplamSure)}${b('ek', '15 saniye ekle', !S.toplamSure || !soruda)}${b('ipucu', 'İpucunu göster', !soruda || S.ipucuKul)}${b('cevap', 'Cevabı göster', !soruda)}${b('degis', 'Soruyu değiştir', !soruda || S.mod === 'yanlis' || S.soru.tip === 'altin')}${b('oto', S.otomatik ? 'Otomatik geçişi kapat' : 'Otomatik geçişi aç')}${b('ses', Ayar.efekt || Ayar.muzik ? 'Sesi kapat' : 'Sesi aç')}${b('tam', kok.tamMi() ? 'Tam ekrandan çık' : 'Tam ekran')}${b('bitir', 'Oyunu bitir')}</div>`, dugmeler: [{ g: 'devam', y: 'Oyuna dön' }],
    kur: k => k.querySelectorAll('[data-o]').forEach(x => x.addEventListener('click', () => { Ses.cal('dugme'); const is = x.dataset.o; if (is !== 'bitir') Pencere.kapat(); if (!E) return;
      if (is === 'sure') { E.elDur = !E.elDur; saatYaz(); } if (is === 'ek') { S.kalan += 15; S.toplamSure += 15; saatYaz(); kaydet(); } if (is === 'ipucu') { S.ipucuKul = true; const i = $('[data-is="ipucu"]', E.kov); if (i) i.remove(); soruPaneli(); konus(soz('ipucu'), 'ipucu'); sigdir(); } if (is === 'cevap') bitir({ dogru: false, bos: true, kapat: true, a: '' }); if (is === 'degis') { S.siradaki = null; S.soru = null; yeniSoru(); bildir('Soru değişti.'); } if (is === 'oto') { S.otomatik = !S.otomatik; bildir(S.otomatik ? 'Doğru cevaptan sonra otomatik geçilir.' : 'Sorular yalnız Devam düğmesiyle geçer.'); } if (is === 'ses') kok.sesDegis(); if (is === 'tam') kok.tamEkran();
      if (is === 'bitir') Pencere.ac({ baslik: 'Oyun bitsin mi?', ic: '<p>Şu ana kadarki cevaplarla sonuç ekranı açılır.</p>', dugmeler: [{ g: 'temizle', y: 'Oyunu bitir', f: () => { S.bitti = true; kok.oyunBitti(S); } }, { g: 'devam', y: 'Oyuna dön' }] }); })) });
}
})(typeof globalThis !== 'undefined' ? globalThis : this);
