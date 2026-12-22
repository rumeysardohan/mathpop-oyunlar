/* CEBİR PATLAT! - 6. Altın Tane şablonları (M.8.2.1.3 ve M.8.2.1.4) ve üç aşamalı final görevi
   Kapsam: ortak çarpan parantezi, iki kare farkı, tam kare. Gruplandırma ve tam kare olmayan ikinci dereceden ifadeler yoktur. */
(function (kok) {
'use strict';
const { ekle, N, S, T, nin, ebob } = kok.Ortak, { polYaz, oku } = kok.Cebir;
const ac = e => polYaz(oku(e).p), p2 = h => h + '^2', par = (a, x, b) => `(${T([[a, x], [b, '']])})`;
const OZ = { iki: 'a^2 − b^2 = (a − b)(a + b)', top: 'a^2 + 2ab + b^2 = (a + b)^2', fark: 'a^2 − 2ab + b^2 = (a − b)^2', ortak: 'ab + ac = a(b + c)' };
const OZAD = { iki: 'İki kare farkı', top: 'Toplamın karesi', fark: 'Farkın karesi', ortak: 'Yalnızca ortak çarpan' };

ekle(4, { _: 4, A08: 3, A09: 3, A14: 3, A15: 3, A16: 3, A17: 3, A18: 3, A19: 3, A20: 3, A21: 3, A22: 3 }, [
['A01', 'Ortak sayı parantezi', 'carpan', 'kolay orta', 'kur', (r, z) => {
  const x = r.harf(), k = r.tam(2, z === 'kolay' ? 6 : 12), a = z === 'kolay' ? 1 : r.tam(1, 7), b = z === 'kolay' ? r.tam(1, 12) : r.sifirsiz(-12, 12); if (ebob(a, b) > 1) return null; const e = T([[k * a, x], [k * b, '']]), d = `${k}${par(a, x, b)}`;
  return { g: 'carpan', i: [e], e, m: 'Ortak çarpan parantezine al.', d, bicim: 'carpan', pr: { k, a, b }, y: [[`${k}${par(a, x, k * b)}`, 'ortak', `${Math.abs(k * b)} sayısını da ${k} ile bölmelisin.`], [`${k}${par(k * a, x, b)}`, 'ortak', `${S(k * a, x)} terimini de ${k} ile bölmelisin.`], [`${k}${par(a, x, -b)}`, 'isaret', 'Parantez içindeki işareti koru.']],
    ip: `${S(k * a, x)} ve ${Math.abs(k * b)} terimlerini tam bölen en büyük sayıyı bul.`, c: [`En büyük ortak çarpan: ${k}`, `${S(k * a, x)} ÷ ${k} = ${S(a, x)} ve ${S(k * b)} ÷ ${k} = ${S(b)}`, `Sonuç: ${d}`], mo: b > 0 ? { t: 'alan', ust: [S(a, x), '' + b], sol: ['' + k] } : null };
}],
['A02', 'Ortak harf parantezi', 'carpan', 'orta zor', 'kur', (r, z) => {
  const x = r.harf(), k = z === 'orta' ? r.tam(1, 6) : r.tam(2, 12), a = z === 'orta' ? 1 : r.tam(1, 7), b = r.sifirsiz(-12, 12); if (ebob(a, b) > 1) return null; const e = T([[k * a, p2(x)], [k * b, x]]), o = S(k, x), d = `${o}${par(a, x, b)}`;
  return { g: 'carpan', i: [e], e, m: 'Ortak çarpan parantezine al.', d, bicim: 'carpan', pr: { k, a, b }, y: [[`${o}${par(a, x, k * b)}`, 'ortak', `${S(k * b, x)} terimini ${o} ile bölmelisin.`], ...(k > 1 ? [[`${x}(${T([[k * a, x], [k * b, '']])})`, 'ortak', `${k} de ortak çarpan, onu da dışarı al.`]] : []), [`${o}${par(a, x, -b)}`, 'isaret', 'Parantez içindeki işareti koru.']],
    ip: `Her iki terimde de ${x} var.${k > 1 ? ' Sayıların ortak bölenini de düşün.' : ''}`, c: [`En büyük ortak çarpan: ${o}`, `${S(k * a, p2(x))} ÷ ${o} = ${S(a, x)} ve ${S(k * b, x)} ÷ ${o} = ${S(b)}`, `Sonuç: ${d}`], mo: b > 0 ? { t: 'alan', ust: [S(a, x), '' + b], sol: [o] } : null };
}],
['A03', 'İki kare farkı', 'carpan', 'kolay orta', 'kur', (r, z) => {
  const [x, y] = r.harf(2), b = r.tam(z === 'kolay' ? 1 : 2, z === 'kolay' ? 12 : 15), iki = z === 'orta' && r.f() < .6, bh = iki ? S(b, y) : '' + b, e = `${p2(x)} − ${b * b}${iki ? p2(y) : ''}`, d = `(${x} − ${bh})(${x} + ${bh})`;
  return { g: 'carpan', i: [e], e, m: 'Çarpanlarına ayır.', d, bicim: 'carpan', pr: { b }, y: [[`(${x} − ${bh})^2`, 'ozdeslik', `(${x} − ${bh})^2 açılınca orta terim çıkar. Burada orta terim yok.`], [`(${x} + ${bh})^2`, 'ozdeslik', 'İki parantezin işaretleri farklı olmalı.'], ...(b > 1 ? [[`(${x} − ${b * b}${iki ? y : ''})(${x} + ${b * b}${iki ? y : ''})`, 'ozdeslik', `${b * b} sayısının karekökünü al: ${b}.`]] : [])],
    ip: 'İki terim de tam kare ve aralarında eksi var.', c: [`Karekökler: ${x} ve ${bh}`, `Özdeşlik: ${OZ.iki}`, `Sonuç: ${d}`], mo: iki ? null : { t: 'kesik', dis: x, ic: bh } };
}],
['A04', 'Katsayılı iki kare farkı', 'carpan', 'orta zor', 'kur', (r, z) => {
  const [x, y] = r.harf(2), a = r.tam(2, z === 'orta' ? 6 : 12), b = r.tam(1, z === 'orta' ? 10 : 12), iki = r.f() < .4; if (ebob(a, b) > 1) return null; const bh = iki ? S(b, y) : '' + b, ax = S(a, x), e = `${a * a}${p2(x)} − ${iki ? S(b * b, p2(y)) : b * b}`, d = `(${ax} − ${bh})(${ax} + ${bh})`;
  return { g: 'carpan', i: [e], e, m: 'Çarpanlarına ayır.', d, bicim: 'carpan', pr: { a, b }, y: [[`(${ax} − ${bh})^2`, 'ozdeslik', 'Bu farkın karesidir, açılınca orta terim çıkar.'], [`(${a * a}${x} − ${bh})(${a * a}${x} + ${bh})`, 'ozdeslik', `${a * a}${p2(x)} ifadesinin karekökü ${ax} olur.`], [`(${x} − ${bh})(${x} + ${bh})`, 'ozdeslik', `${a * a} katsayısını da hesaba kat.`]],
    ip: `${a * a}${p2(x)} neyin karesi? İkinci terim neyin karesi?`, c: [`${a * a}${p2(x)} = (${ax})^2 ve ${iki ? S(b * b, p2(y)) : b * b} = (${bh})^2`, `Özdeşlik: ${OZ.iki}`, `Sonuç: ${d}`] };
}],
['A05', 'Toplamın karesi', 'carpan', 'orta', 'kur', r => {
  const [x, y] = r.harf(2), b = r.tam(1, 15), iki = r.f() < .5, bh = iki ? S(b, y) : '' + b, e = T([[1, p2(x)], [2 * b, x + (iki ? y : '')], [b * b, iki ? p2(y) : '']]), d = `(${x} + ${bh})^2`;
  return { g: 'carpan', i: [e], e, m: 'Tam kareyi keşfet, çarpanlarına ayır.', d, bicim: 'carpan', pr: { b }, y: [[`(${x} − ${bh})^2`, 'isaret', 'Orta terim artı, parantezin içi de artı olmalı.'], [`(${x} + ${bh})(${x} − ${bh})`, 'ozdeslik', 'Bu iki kare farkıdır, orta terimi olmaz.'], [`(${x} + ${2 * b}${iki ? y : ''})^2`, 'orta_kat', 'Orta terimin yarısını almalısın.']],
    ip: 'İlk ve son terimin kareköklerini bul. Orta terim bunların çarpımının 2 katı mı?', c: [`Karekökler: ${x} ve ${bh}`, `Orta terim: 2 · ${x} · ${bh} = ${S(2 * b, x + (iki ? y : ''))}`, `Sonuç: ${d}`], mo: iki ? null : { t: 'alan', ust: [x, bh], sol: [x, bh] } };
}],
['A06', 'Farkın karesi', 'carpan', 'orta', 'kur', r => {
  const [x, y] = r.harf(2), b = r.tam(1, 15), iki = r.f() < .5, bh = iki ? S(b, y) : '' + b, e = T([[1, p2(x)], [-2 * b, x + (iki ? y : '')], [b * b, iki ? p2(y) : '']]), d = `(${x} − ${bh})^2`;
  return { g: 'carpan', i: [e], e, m: 'Tam kareyi keşfet, çarpanlarına ayır.', d, bicim: 'carpan', pr: { b }, y: [[`(${x} + ${bh})^2`, 'isaret', 'Orta terim eksi, parantezin içi de eksi olmalı.'], [`(${x} − ${bh})(${x} + ${bh})`, 'ozdeslik', 'Bu iki kare farkıdır, orta terimi olmaz.'], [`(${x} − ${2 * b}${iki ? y : ''})^2`, 'orta_kat', 'Orta terimin yarısını almalısın.']],
    ip: 'Orta terim eksi. Bu hangi özdeşlikte olur?', c: [`Karekökler: ${x} ve ${bh}`, `Orta terim: −2 · ${x} · ${bh} = ${S(-2 * b, x + (iki ? y : ''))}`, `Sonuç: ${d}`] };
}],
['A07', 'Katsayılı tam kare', 'carpan', 'zor', 'kur', r => {
  const x = r.harf(), a = r.tam(2, 9), b = r.tam(1, 12), i = r.isaret(); if (ebob(a, b) > 1) return null; const e = T([[a * a, p2(x)], [2 * i * a * b, x], [b * b, '']]), d = `(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2`;
  return { g: 'carpan', i: [e], e, m: 'Tam kareyi keşfet, çarpanlarına ayır.', d, bicim: 'carpan', pr: { a, b, i }, y: [[`(${S(a, x)} ${i < 0 ? '+' : '−'} ${b})^2`, 'isaret', 'Parantezin işareti orta terimin işaretiyle aynıdır.'], [`(${x} ${i < 0 ? '−' : '+'} ${b})^2`, 'ozdeslik', `${a * a}${p2(x)} = (${S(a, x)})^2 olduğuna dikkat et.`], [`(${S(a, x)} − ${b})(${S(a, x)} + ${b})`, 'ozdeslik', 'İki kare farkında orta terim olmaz.']],
    ip: `${a * a}${p2(x)} ve ${b * b} sayılarının kareköklerini bul.`, c: [`${a * a}${p2(x)} = (${S(a, x)})^2 ve ${b * b} = ${b}^2`, `Orta terim: ${i < 0 ? '−' : ''}2 · ${S(a, x)} · ${b} = ${S(2 * i * a * b, x)}`, `Sonuç: ${d}`] };
}],
['A08', 'Eksik orta terim', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(), a = z === 'zor' ? r.tam(2, 9) : 1, b = r.tam(2, 15), i = r.isaret(), d = S(2 * i * a * b, x), ic = `${S(a, x)} ${i < 0 ? '−' : '+'} ${b}`;
  return { g: 'eksik_orta', i: [`(${ic})^2`], e: `${S(a * a, p2(x))} + □ + ${b * b} = (${ic})^2`, m: 'Boş kutuya hangi terim gelmeli?', d, pr: { a, b, i }, y: [[S(i * a * b, x), 'orta_kat', 'Orta terim iki kez vardır, 2 ile çarp.'], [S(-2 * i * a * b, x), 'isaret', 'İşaret parantezin içindeki işaretle aynı olmalı.'], [S(2 * i * a * b), 'terim', `Orta terimde ${x} harfi de bulunur.`], [S(i * (a + b), x), 'carp_topla', 'Terimler toplanmaz, çarpılıp 2 ile çarpılır.']],
    ip: 'Orta terim = 2 · birinci · ikinci.', c: [`2 · ${S(a, x)} · ${i < 0 ? '(−' + b + ')' : b} = ${d}`], mo: i > 0 ? { t: 'alan', ust: [S(a, x), '' + b], sol: [S(a, x), '' + b], vurgu: [1, 2] } : null };
}],
['A09', 'Eksik sabit terim', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(), a = z === 'zor' ? r.tam(2, 7) : 1, b = r.tam(2, 15), i = r.isaret(), e = `${S(a * a, p2(x))} ${i < 0 ? '−' : '+'} ${S(2 * a * b, x)} + □`;
  return { g: 'eksik_sabit', i: [`${S(a * a, p2(x))} ${i < 0 ? '−' : '+'} ${S(2 * a * b, x)}`], e, m: 'İfadenin tam kare olması için boş kutuya kaç yazılmalı?', d: '' + b * b, pr: { a, b, i }, y: [['' + b, 'ozdeslik', `${b} sayısının karesini almalısın.`], ['' + 4 * b * b, 'orta_kat', 'Önce orta terimin yarısını al.'], ['' + 2 * b, 'kuvvet', 'Karesi 2 katı demek değildir.'], ['−' + b * b, 'isaret', 'Bir sayının karesi negatif olamaz.']],
    ip: `${S(2 * a * b, x)} = 2 · ${S(a, x)} · ? Soru işaretini bul, karesini al.`, c: [`${S(2 * a * b, x)} = 2 · ${S(a, x)} · ${b}`, `Son terim: ${b}^2 = ${b * b}`, `(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2 elde edilir.`] };
}],
['A10', 'Eksik çarpan', 'carpan', 'kolay orta', 'secim', (r, z) => {
  const x = r.harf(), k = r.tam(2, z === 'kolay' ? 8 : 12), a = r.tam(1, z === 'kolay' ? 3 : 7), b = z === 'kolay' ? r.tam(1, 9) : r.sifirsiz(-12, 12), h = z === 'orta' && r.f() < .6 ? x : ''; if (ebob(a, b) > 1) return null; const e = h ? T([[k * a, p2(x)], [k * b, x]]) : T([[k * a, x], [k * b, '']]), o = k + h, d = T([[a, x], [b, '']]);
  return { g: 'eksik_carpan', i: [e], v: [h ? 1 : 0], e: `${e} = ${o} · (□)`, m: 'Boş kutuya hangi ifade gelmeli?', d, pr: { k, a, b }, y: [[T([[a, x], [k * b, '']]), 'ortak', `${S(k * b, h)} terimini de ${o} ile bölmelisin.`], [T([[k * a, x], [b, '']]), 'ortak', 'İlk terimi de bölmelisin.'], [T([[a, x], [-b, '']]), 'isaret', 'İşareti koru.'], [T([[a, p2(x)], [b, '']]), 'kuvvet', 'Harfin kuvvetini kontrol et.']],
    ip: `Her terimi ${o} ile böl.`, c: [`${S(k * a, h ? p2(x) : x)} ÷ ${o} = ${S(a, x)}`, `${S(k * b, h)} ÷ ${o} = ${S(b)}`, `Kutuya ${d} gelir.`] };
}],
['A11', 'Alandan kenara', 'alan', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(1, 'xyab'), a = z === 'zor' ? r.tam(2, 7) : 1, b = r.tam(1, 12), i = r.isaret(); if (ebob(a, b) > 1) return null; const e = T([[a * a, p2(x)], [2 * i * a * b, x], [b * b, '']]), d = T([[a, x], [i * b, '']]);
  return { g: 'alan_kenar_kare', i: [e], e, m: 'Alanı bu ifade olan karenin bir kenarı kaç cm’dir?', d, birim: 'cm', pr: { a, b, i }, y: [[T([[a, x], [-i * b, '']]), 'isaret', 'Orta terimin işaretine bak.'], [T([[a * a, x], [i * b, '']]), 'ozdeslik', `${S(a * a, p2(x))} ifadesinin karekökünü al.`], [T([[a, x], [2 * i * b, '']]), 'orta_kat', 'Orta terimin yarısını düşün.'], [T([[a, x], [b * b, '']]), 'ozdeslik', `${b * b} sayısının karekökü ${b}.`]].filter(q => q[0] !== d),
    ip: 'Karenin alanı, kenarının karesidir. Hangi ifadenin karesi bu?', c: [`${e} = (${d})^2`, `Kenar: ${d}`], mo: i > 0 ? { t: 'alan', ust: [S(a, x), '' + b], sol: [S(a, x), '' + b] } : null };
}],
['A12', 'Alandan diğer kenara', 'alan', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(1, 'xyab'), k = r.tam(z === 'zor' ? 2 : 1, 9), a = r.tam(1, 6), b = r.sifirsiz(-12, 15); if (ebob(a, b) > 1) return null; const e = T([[k * a, p2(x)], [k * b, x]]), d = T([[a, x], [b, '']]);
  return { g: 'alan_diger_kenar', i: [e, S(k, x)], e, m: `Dikdörtgenin alanı bu, bir kenarı ${S(k, x)} cm. Diğer kenarı kaç cm’dir?`, d, birim: 'cm', pr: { k, a, b }, y: [[T([[a, x], [k * b, '']]), 'ortak', `${S(k * b, x)} terimini de ${S(k, x)} ile böl.`], [T([[a, x], [-b, '']]), 'isaret', 'İşareti koru.'], [T([[a, x], [b, x]]), 'kuvvet', `Bölünce ikinci terimde ${x} kalmaz.`], [T([[k * a, x], [b, '']]), 'ortak', 'İlk terimin katsayısını da böl.']],
    ip: `Alanı ${S(k, x)} parantezine al.`, c: [`${e} = ${S(k, x)}(${d})`, `Diğer kenar: ${d}`], mo: { t: 'alan', ust: b > 0 ? [S(a, x), '' + b] : ['?'], sol: [S(k, x)] } };
}],
['A13', 'Kesilen kareden özdeşliğe', 'alan', 'zor', 'kur', r => {
  const x = r.harf(1, 'xyab'), a = r.tam(1, 9), b = r.tam(1, 12); if (ebob(a, b) > 1) return null; const e = `${S(a * a, p2(x))} − ${b * b}`, d = `(${S(a, x)} − ${b})(${S(a, x)} + ${b})`;
  return { g: 'kesik_kare', i: [e], m: `Kenarı ${S(a, x)} cm olan kareden, kenarı ${b} cm olan kare kesildi. Kalan alanı çarpım olarak yaz.`, d, bicim: 'carpan', birim: 'cm^2', pr: { a, b }, y: [[`(${S(a, x)} − ${b})^2`, 'ozdeslik', 'Kalan şekil bir kare değildir.'], [`(${S(a, x)} + ${b})^2`, 'ozdeslik', 'Alan küçüldü, büyümedi.']],
    ip: 'Kalan alan iki karenin farkıdır.', c: [`Kalan alan: ${e}`, `Özdeşlik: ${OZ.iki}`, `Çarpım biçimi: ${d}`], mo: { t: 'kesik', dis: S(a, x), ic: '' + b }, moSoru: 1, es: [] };
}],
['A14', 'Karşı örnek bulma', 'muhakeme', 'orta zor', 'sayi', (r, z) => {
  const x = r.harf(), t = z === 'orta' ? r.tam(0, 3) : r.tam(2, 5), k = r.tam(2, 9), n = r.tam(1, 9);
  const [sol, sag, der] = [[S(k, x), p2(x), `${S(k, x)} ile ${p2(x)} her zaman eşittir`], [T([[k, x], [n, '']]), T([[1, x], [n + (k - 1) * n, '']]), 'Bu iki ifade her zaman eşittir'], [`(${x} + ${n})^2`, `${p2(x)} + ${n * n}`, 'Toplamın karesi, karelerin toplamına eşittir'], [`${k}(${x} + ${n})`, `${S(k, x)} + ${n}`, `Bu dağılma her zaman doğrudur`], [`(${x} − ${n})^2`, `${p2(x)} − ${n * n}`, 'Farkın karesi, karelerin farkına eşittir'], [`(${S(k, x)})^2`, `${k}${p2(x)}`, 'Karenin içindeki sayının karesi alınmaz']][t];
  const say = v => { const w = q => { const s = kok.Cebir.P.deger(oku(q).p, { [x]: v }); return s[0] / s[1]; }; return [w(sol), w(sag)]; }; let o = 3; while (say(o)[0] === say(o)[1]) o++;
  return { g: 'karsi_ornek', i: [sol, sag], e: `${sol} = ${sag}`, m: `Pıtır diyor ki: “${der}.” Bu düşünceyi çürüten bir ${x} değeri yaz.`, d: '' + o, kosul: { sol, sag, h: x }, pr: { sol, sag }, y: [], yk: 'genelleme',
    ip: `Küçük bir sayı seç, ${x} yerine koy, iki tarafı ayrı ayrı hesapla.`, c: [`Örneğin ${x} = ${o} için sol taraf ${S(say(o)[0]) || 0}, sağ taraf ${S(say(o)[1]) || 0} olur.`, 'Eşit çıkmayan tek bir değer bile eşitliği çürütmeye yeter.'] };
}],
['A15', 'Her zaman mı, bazen mi?', 'muhakeme', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(), t = r.tam(0, 2), a = r.tam(2, 9), b = r.sifirsiz(-12, 12), zr = z === 'zor'; let sol, sag, neden, n0 = null;
  if (t === 0) { if (zr) { const s = r.isaret(), c = r.tam(1, 12); sol = `(${x} ${s < 0 ? '−' : '+'} ${c})^2`; sag = ac(sol); } else { sol = `${a}(${T([[1, x], [b, '']])})`; sag = ac(sol); } neden = 'İki tarafı açınca aynı ifade çıkar. Bu bir özdeşliktir.'; }
  else if (t === 1) { n0 = r.sifirsiz(-9, 9); sol = T([[a, x], [b, '']]); sag = zr ? T([[1, x], [(a - 1) * n0 + b, '']]) : S(a * n0 + b) || '0'; neden = `Yalnızca ${x} = ${S(n0)} için doğrudur. Bu bir denklemdir.`; }
  else { let c; do c = r.sifirsiz(-15, 15); while (c === b); sol = zr ? `${a}(${T([[1, x], [b, '']])})` : T([[a, x], [b, '']]); sag = T([[a, x], [zr ? a * b + c : c, '']]); if (!zr && c === b) return null; neden = 'Harfli kısımlar aynı ama sabit terimler farklı. Hiçbir değer eşitliği sağlamaz.'; }
  const L = ['Her zaman doğru', 'Bazen doğru', 'Hiçbir zaman doğru değil'], A = ['İki taraf birbirine eş değer değil, bir değer deneyerek gör.', 'Sağlayan tek bir değer aramak yerine iki tarafı sadeleştir.', 'Eşitliği sağlayan bir değer bulunabilir mi, denkleme bak.'];
  return { g: 'her_zaman', i: [sol, sag], e: `${sol} = ${sag}`, m: 'Bu eşitlik ne zaman doğrudur?', d: L[t], metin: 1, sirali: 1, pr: { t, n0 }, y: L.map((q, i) => [q, 'genelleme', A[i]]).filter((_, i) => i !== t), ip: 'İki tarafı sadeleştir ve karşılaştır.', c: [neden] };
}],
['A16', 'Gerekçeyi seçme', 'muhakeme', 'zor', 'secim', r => {
  const x = r.harf(), t = r.tam(0, 2), n = r.tam(2, 9), k = r.tam(2, 6); const [sol, sag, v0] = [[`(${x} + ${n})^2`, `${p2(x)} + ${n * n}`, 0], [S(k, x), p2(x), k], [`${k}(${x} + ${n})`, `${x} + ${k * n}`, 0]][t], dg = (q, v) => { const s = kok.Cebir.P.deger(oku(q).p, { [x]: v }); return s[0]; };
  const v1 = [1, k + 1, 1][t], o = dg(sol, v0);
  return { g: 'gerekce', i: [sol, sag], e: `${sol} = ${sag}`, m: `${x} = ${v0} için iki taraf da ${o}. Bu eşitlik her zaman doğru mu?`, d: `Hayır. ${x} = ${v1} için ${dg(sol, v1)} ve ${dg(sag, v1)} olur.`, metin: 1, uzun: 1, pr: { v0, v1 }, y: [[`Evet. ${x} = ${v0} için eşit çıktı.`, 'genelleme', 'Tek bir örnek, her zaman doğru olduğunu göstermez.'], [`Hayır. ${x} = ${v0} için farklıdır.`, 'yerine', `${x} = ${v0} için iki taraf da ${o}, yani eşit.`], ['Evet. İki tarafta da aynı sayılar var.', 'genelleme', 'Sayıların aynı olması ifadelerin eş değer olduğunu göstermez.']],
    ip: 'Bir eşitliği çürütmek için tek bir karşı örnek yeter.', c: [`${x} = ${v1} için sol taraf ${dg(sol, v1)}, sağ taraf ${dg(sag, v1)}.`, 'İki taraf farklı, demek ki eşitlik özdeşlik değildir.'] };
}],
['A17', 'Özdeşliği tanıma', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(), a = r.tam(2, 9), b = r.tam(1, 12), c = r.tam(2, 12), s = r.isaret(), sol = z === 'zor' ? `(${x} ${s < 0 ? '−' : '+'} ${c})^2` : `${a}(${x} + ${b})`, d = `${sol} = ${ac(sol)}`;
  return { g: 'ozdeslik_sec', i: [sol, 'x'], m: 'Hangisi bir özdeşliktir?', d, metin: 1, uzun: 1, pr: { sol }, y: [[`${S(a, x)} + ${b} = ${a * 3 + b}`, 'ozdeslik', `Bu bir denklemdir. Yalnızca ${x} = 3 için doğrudur.`], [`(${x} + ${c})^2 = ${p2(x)} + ${c * c}`, 'orta_terim', 'Orta terim eksik, eşitlik her zaman doğru değil.'], [`${a}(${x} − ${b}) = ${S(a, x)} − ${b}${a === 1 ? ' ' : ''}`, 'dagilma', 'Dağılma eksik yapılmış.']],
    ip: 'Özdeşlik, harfin her değeri için doğru olan eşitliktir.', c: [`${sol} açılınca ${ac(sol)} olur.`, 'İki taraf her değer için eşittir.'] };
}],
['A18', 'Sayılarla iki kare farkı', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const o = z === 'zor' ? r.tam(20, 250) : r.sec([10, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]), f = r.tam(1, z === 'zor' ? 9 : 5), p = o + f, q = o - f, t = 4 * o * f;
  return { g: 'sayisal_fark', i: [], v: [p, q], e: `${p}^2 − ${q}^2`, m: 'Özdeşlik kullanarak hesapla.', d: '' + t, sayi: 1, pr: { p, q }, y: [['' + (2 * f) * (2 * f), 'ozdeslik', `Bu (${p} − ${q})^2 sonucudur. İki kare farkı farklıdır.`], ['' + 2 * o, 'ozdeslik', `Toplamı bir de farkla çarpmalısın: · ${2 * f}.`], ['' + 2 * o * f, 'islem', `${p} − ${q} = ${2 * f} olmalı.`], ['' + (t + 4 * f), 'islem', 'Çarpmayı yeniden yap.']],
    ip: `(${p} − ${q}) · (${p} + ${q}) olarak yaz.`, c: [`(${p} − ${q})(${p} + ${q})`, `${2 * f} · ${2 * o} = ${t}`] };
}],
['A19', 'Sayılarla tam kare', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const o = r.sec(z === 'zor' ? [40, 50, 60, 70, 80, 90, 100, 200, 300, 500, 1000] : [20, 30, 50, 100, 200]), f = r.tam(1, z === 'zor' ? 9 : 4), i = r.isaret(), n = o + i * f, w = i < 0 ? '−' : '+';
  return { g: 'sayisal_kare', i: [], v: [n], e: `${n}^2`, m: `${n} = ${o} ${w} ${f} olduğuna göre hangisi doğrudur?`, d: `${o}^2 ${w} 2 · ${o} · ${f} + ${f}^2`, uzun: 1, pr: { o, f, i }, y: [[`${o}^2 ${w} ${f}^2`, 'orta_terim', 'Orta terim unutulmuş.'], [`${o}^2 ${w} ${o} · ${f} + ${f}^2`, 'orta_kat', 'Orta terim 2 kez alınır.'], [i < 0 ? `${o}^2 − 2 · ${o} · ${f} − ${f}^2` : `${o}^2 − 2 · ${o} · ${f} + ${f}^2`, 'isaret', i < 0 ? 'Son terim bir karedir, pozitif olmalı.' : 'Orta terimin işareti artı olmalı.']],
    ip: `${i < 0 ? 'Farkın' : 'Toplamın'} karesi özdeşliğini kullan.`, c: [`(${o} ${w} ${f})^2 = ${o}^2 ${w} 2 · ${o} · ${f} + ${f}^2`, `${o * o} ${w} ${2 * o * f} + ${f * f} = ${n * n}`] };
}],
['A20', 'Toplam ve farktan sonuç', 'ozdeslik', 'orta zor', 'secim', (r, z) => {
  const [x, y] = r.harf(2), s = r.tam(3, z === 'zor' ? 30 : 15), f = r.sifirsiz(z === 'zor' ? -15 : 1, z === 'zor' ? 15 : 12); if (Math.abs(f) < 2 || Math.abs(f) === s) return null; const t = s * f;
  return { g: 'deger_ozdeslik', i: [], v: [s, f], e: `${x} + ${y} = ${s},  ${x} − ${y} = ${S(f)}`, m: `${p2(x)} − ${p2(y)} kaçtır?`, d: S(t), sayi: 1, pr: { s, f }, y: [[S(s + f) || '0', 'carp_topla', 'Toplam ile fark çarpılır, toplanmaz.'], [S(s * s - f * f), 'ozdeslik', 'Verilenlerin karesi alınmaz, birbiriyle çarpılır.'], [S(-t), 'isaret', 'İşareti kontrol et.'], [S(s - f) || '0', 'ozdeslik', 'Özdeşliği yeniden yaz.']],
    ip: `${p2(x)} − ${p2(y)} ifadesini çarpanlarına ayır.`, c: [`${p2(x)} − ${p2(y)} = (${x} − ${y})(${x} + ${y})`, `${f < 0 ? '(' + S(f) + ')' : f} · ${s} = ${S(t)}`] };
}],
['A21', 'Kareler farkından toplama', 'ozdeslik', 'zor', 'secim', r => {
  const [x, y] = r.harf(2), s = r.tam(3, 25), f = r.tam(2, 12); if (f >= s) return null; const t = s * f, ters = r.f() < .5;
  return { g: 'deger_ters', i: [], v: [t, ters ? s : f, ters ? 't' : 'f'], e: `${p2(x)} − ${p2(y)} = ${t},  ${x} ${ters ? '+' : '−'} ${y} = ${ters ? s : f}`, m: `${x} ${ters ? '−' : '+'} ${y} kaçtır?`, d: '' + (ters ? f : s), sayi: 1, pr: { t, s, f, ters }, y: [['' + (t - (ters ? s : f)), 'islem', 'Çıkarma değil, bölme yapmalısın.'], ['' + t * (ters ? s : f), 'islem', 'Çarpma değil, bölme yapmalısın.'], ['' + (ters ? s : f), 'ozdeslik', 'Bu sayı soruda zaten verilmiş.'], ['' + ((ters ? f : s) + 1), 'islem', 'Bölmeyi yeniden yap.']],
    ip: `(${x} − ${y})(${x} + ${y}) = ${t} yaz ve bilinen çarpanı yerine koy.`, c: [`(${x} − ${y})(${x} + ${y}) = ${t}`, `${t} ÷ ${ters ? s : f} = ${ters ? f : s}`] };
}],
['A22', 'Karelerden sadeleştirme', 'ozdeslik', 'zor', 'kur', r => {
  const x = r.harf(), a = r.tam(1, 5), b = r.tam(1, 12), i = r.isaret(), e = `(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2 − ${S(a * a, p2(x))}`, d = T([[2 * i * a * b, x], [b * b, '']]);
  return { g: 'acilim_sade', i: [e], e, m: 'Kareyi aç ve en sade biçimde yaz.', d, bicim: 'acik', pr: { a, b, i }, y: [['' + b * b, 'orta_terim', 'Orta terimi unutma.'], [T([[i * a * b, x], [b * b, '']]), 'orta_kat', 'Orta terimdeki 2 katı unutma.'], [T([[2 * i * a * b, x], [-b * b, '']]), 'isaret', 'Son terim bir karedir, pozitif olmalı.']],
    ip: 'Önce kareyi aç, sonra kareli terimler birbirini götürür.', c: [`(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2 = ${T([[a * a, p2(x)], [2 * i * a * b, x], [b * b, '']])}`, `${S(a * a, p2(x))} çıkarılır: ${d}`] };
}],
['A23', 'İki harfli ortak çarpan', 'carpan', 'zor', 'kur', r => {
  const [x, y] = r.harf(2), k = r.tam(1, 9), a = r.tam(1, 7), b = r.sifirsiz(-9, 9); if (ebob(a, b) > 1) return null; const e = T([[k * a, x + y], [k * b, x]]), o = S(k, x), d = `${o}(${T([[a, y], [b, '']])})`;
  return { g: 'carpan', i: [e], e, m: 'Ortak çarpan parantezine al.', d, bicim: 'carpan', pr: { k, a, b }, y: [...(k > 1 ? [[`${x}(${T([[k * a, y], [k * b, '']])})`, 'ortak', `${k} de ortak çarpan.`], [`${k}(${T([[a, x + y], [b, x]])})`, 'ortak', `${x} harfi de ortak çarpan.`]] : []), [`${o}(${T([[a, y], [b, x]])})`, 'ortak', `İkinci terim bölününce ${x} kalmaz.`]],
    ip: `İki terimde de bulunan harf ${x}.`, c: [`En büyük ortak çarpan: ${o}`, `${S(k * a, x + y)} ÷ ${o} = ${S(a, y)} ve ${S(k * b, x)} ÷ ${o} = ${S(b)}`, `Sonuç: ${d}`] };
}],
['A24', 'Uygun özdeşliği seçme', 'ozdeslik', 'kolay orta', 'secim', (r, z) => {
  const x = r.harf(), t = r.sec(['iki', 'top', 'fark']), a = z === 'orta' ? r.tam(2, 7) : 1, b = r.tam(2, 12); if (ebob(a, b) > 1) return null; const e = t === 'iki' ? `${S(a * a, p2(x))} − ${b * b}` : T([[a * a, p2(x)], [(t === 'top' ? 2 : -2) * a * b, x], [b * b, '']]);
  const A = { iki: 'İki kare farkında orta terim olmaz ve aradaki işaret eksidir.', top: 'Toplamın karesinde orta terim artıdır.', fark: 'Farkın karesinde orta terim eksidir.' };
  return { g: 'hangi_ozdeslik', i: [e], e, m: 'Bu ifade hangi özdeşlikle çarpanlarına ayrılır?', d: OZ[t], metin: 1, uzun: 1, pr: { t }, y: ['iki', 'top', 'fark'].filter(q => q !== t).map(q => [OZ[q], 'ozdeslik', A[q]]), ip: 'Terim sayısına ve orta terimin işaretine bak.', c: [`${OZAD[t]}: ${OZ[t]}`, A[t]] };
}],
['A25', 'Tam kareyi seçme', 'ozdeslik', 'orta', 'secim', r => {
  const x = r.harf(), b = r.tam(2, 12), i = r.isaret(), d = T([[1, p2(x)], [2 * i * b, x], [b * b, '']]);
  return { g: 'tam_kare_sec', i: [d], m: 'Hangisi tam kare ifadedir?', d, pr: { b, i }, y: [[T([[1, p2(x)], [i * b, x], [b * b, '']]), 'orta_kat', `Orta terim ${S(2 * i * b, x)} olmalıydı.`], [T([[1, p2(x)], [b * b, '']]), 'orta_terim', 'Orta terimi yok, tam kare değildir.'], [T([[1, p2(x)], [2 * i * b, x], [-b * b, '']]), 'isaret', 'Son terim negatif olamaz.'], [T([[1, p2(x)], [2 * i * b, x], [2 * b, '']]), 'kuvvet', `Son terim ${b}^2 olmalıydı.`]],
    ip: 'Orta terim, kareköklerin çarpımının 2 katı olmalı.', c: [`2 · ${x} · ${b} = ${S(2 * b, x)}`, `${d} = (${x} ${i < 0 ? '−' : '+'} ${b})^2`] };
}],
['A26', 'En büyük ortak çarpan', 'carpan', 'kolay orta', 'secim', (r, z) => {
  const x = r.harf(), k = r.tam(2, 12), a = r.tam(1, 7), b = r.tam(1, 9), h = z === 'orta' || r.f() < .5; if (ebob(a, b) > 1 || a === b) return null; const e = h ? T([[k * a, p2(x)], [k * b, x]]) : T([[k * a, x], [k * b, '']]), d = h ? S(k, x) : '' + k, kb = [2, 3, 5].find(q => k % q === 0 && k > q);
  return { g: 'ebob_carpan', i: [e], e, m: 'Terimlerin en büyük ortak çarpanı hangisi?', d, pr: { k, a, b }, y: [[h ? '' + k : S(k, x), 'ortak', h ? `${x} harfi de iki terimde ortak.` : `${x} harfi iki terimde de yok.`], [h ? x : '1', 'ortak', 'Sayıların da ortak böleni var.'], [h ? S(k * a, p2(x)) : S(k * a, x), 'ortak', 'Bu ilk terimin kendisi, ikinciyi bölmez.'], ...(kb ? [[h ? S(kb, x) : '' + kb, 'ortak', 'Ortak çarpan ama en büyüğü değil.']] : [])],
    ip: 'Önce sayıların en büyük ortak bölenini, sonra ortak harfi bul.', c: [`${k * a} ve ${k * b} sayılarının EBOB’u ${k}.`, h ? `Ortak harf: ${x}` : 'Ortak harf yok.', `En büyük ortak çarpan: ${d}`] };
}],
['A27', 'Çarpımı eşleştirme', 'ozdeslik', 'kolay orta', 'secim', (r, z) => {
  const x = r.harf(), a = z === 'orta' ? r.tam(2, 6) : 1, b = r.tam(2, 15), t = r.tam(0, 2); if (ebob(a, b) > 1) return null; const A = S(a, x), L = [`(${A} − ${b})(${A} + ${b})`, `(${A} + ${b})^2`, `(${A} − ${b})^2`], e = ac(L[t]);
  const N = ['Bu çarpım açılınca orta terim çıkmaz, son terim eksi olur.', 'Bu çarpım açılınca orta terim artı olur.', 'Bu çarpım açılınca orta terim eksi olur.'];
  return { g: 'carpan_sec', i: [e], e, m: 'Bu ifade hangi çarpıma eşittir?', d: L[t], pr: { a, b, t }, y: [...L.map((q, i) => [q, 'ozdeslik', N[i]]).filter((_, i) => i !== t), [`(${A} − ${b * b})(${A} + 1)`, 'ozdeslik', 'Açıp kontrol et: orta terim tutmuyor.']], ip: 'Orta terim var mı? İşareti ne? Önce buna bak.', c: [`${L[t]} açılınca ${e} olur.`] };
}],
/* ---------- final: altın makine ---------- */
['F01', 'Altın makine', 'carpan', 'kolay orta zor', 'altin', (r, z) => {
  const x = r.harf(1, 'xyab'), t = r.tam(0, 2), b = r.tam(2, z === 'zor' ? 12 : 9), a = z === 'zor' ? r.tam(2, 5) : 1; if (ebob(a, b) > 1) return null; const A = S(a, x), A2 = S(a * a, p2(x)), ab = S(a * b, x);
  const F = [
    { k: 'iki', m: `Kenarı ${A} cm olan kareden, kenarı ${b} cm olan kare kesildi. Kalan alanı kur.`, e: `${A2} − ${b * b}`, d: `(${A} − ${b})(${A} + ${b})`, mo: { t: 'kesik', dis: A, ic: '' + b }, y: [[`(${A} − ${b})^2`, 'ozdeslik', 'Kalan şekil kare değildir.'], [`${A2} + ${b * b}`, 'isaret', 'Kesilen parça çıkarılır.']] },
    { k: 'top', m: `Alanı ${A2} olan bir, ${ab} olan iki ve ${b * b} olan bir parça birleştirildi. Toplam alanı kur.`, e: `${A2} + ${S(2 * a * b, x)} + ${b * b}`, d: `(${A} + ${b})^2`, mo: { t: 'alan', ust: [A, '' + b], sol: [A, '' + b] }, y: [[`${A2} + ${ab} + ${b * b}`, 'orta_kat', `${ab} parçasından iki tane var.`], [`${A2} + ${b * b}`, 'orta_terim', 'Dikdörtgen parçaları unutma.']] },
    { k: 'fark', m: `Kenarı ${A} cm olan karenin iki kenarı da ${b} cm kısaltıldı. Yeni karenin alanını parantezsiz kur.`, e: `${A2} − ${S(2 * a * b, x)} + ${b * b}`, d: `(${A} − ${b})^2`, mo: null, y: [[`${A2} − ${b * b}`, 'ozdeslik', 'Yeni kenarın karesini almalısın.'], [`${A2} − ${S(2 * a * b, x)} − ${b * b}`, 'isaret', 'Son terim bir karedir, pozitif olmalı.']] }][t];
  return { g: 'final', i: [F.e], v: [t], m: F.m, d: F.d, pr: { a, b, t }, y: [], yk: 'ozdeslik', mo: F.mo,
    as: [{ tip: 'kur', baslik: 'İfadeyi oluştur', m: F.m, d: F.e, bicim: 'acik', y: F.y }, { tip: 'secim', baslik: 'Özdeşliği belirle', m: 'Bu ifade hangi özdeşliğe uyuyor?', e: F.e, d: OZ[F.k], y: ['iki', 'top', 'fark'].filter(q => q !== F.k).map(q => [OZ[q], 'ozdeslik', `${OZAD[q]} bu ifadeye uymuyor. Orta terime bak.`]) }, { tip: 'kur', baslik: 'Çarpanlarına ayır', m: 'Şimdi bu ifadeyi çarpanlarına ayır.', e: F.e, d: F.d, bicim: 'carpan', y: [] }],
    ip: 'Önce ifadeyi kur, sonra terim sayısına ve orta terimin işaretine bak.', c: [`Kurulan ifade: ${F.e}`, `Özdeşlik: ${OZ[F.k]}`, `Çarpanlar: ${F.d}`] };
}]
]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
