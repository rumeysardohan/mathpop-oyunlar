/* CEBİR PATLAT! - 5. Hata Avı şablonları (M.8.2.1.1 - M.8.2.1.4)
   Her şablon hem doğru hem hatalı eşitlik üretir (dm: doğru mu). Üç aşama: karar ver, hatayı göster, düzelt.
   D / Y: doğru ve yanlış sağ taraf, [[katsayı, harf], ...] ya da metin. adim: işlem adımı seçenekleri için anahtar. */
(function (kok) {
'use strict';
const { ekle, N, S, T } = kok.Ortak;
const ADIM = {
  benzer: 'Benzer olmayan terimler toplanmış', kuvvet: 'Toplarken kuvvet değiştirilmiş', carp_topla: 'Çarpma yerine toplama yapılmış', topla_carp: 'Toplama yerine çarpma yapılmış', isaret: 'İşaret yanlış alınmış',
  harf: 'Harf kısmı düşürülmüş', us: 'Çarpımda kuvvet yazılmamış', parantez: 'Sayının karesi alınmamış', yanlis_harf: 'Kuvvet yanlış harfe verilmiş', oncelik: 'İşlem sırasına uyulmamış', dagilma: 'Çarpan ikinci terime dağıtılmamış', ortak: 'İkinci terim ortak çarpana bölünmemiş', orta: 'Orta terim yazılmamış'
};
const p2 = (h) => h + '^2';
/* hata(sol, D, Y, dm, yanılgı, neden, ek) */
const hata = (sol, D, Y, dm, yk, n, ek = {}) => ({ sol, D, Y, dm, yk, n, bicim: 'acik', ...ek });

ekle(3, { _: 3, H01: 1, H02: 1, H03: 1, H04: 1, H05: 1, H06: 1, H07: 2, H08: 2, H09: 2, H10: 2, H11: 2, H12: 2, H13: 2, H14: 1, H15: 1, H16: 2, H17: 2, H18: 2, H19: 2, H20: 2, H27: 4 }, [
['H01', 'Benzer terimlerin toplamı', 'benzer', 'kolay orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, z === 'kolay' ? 9 : 20), b = r.tam(1, z === 'kolay' ? 9 : 20), k = r.f() < .5;
  return hata(T([[a, x], [b, x]]), [[a + b, x]], k ? [[a + b, p2(x)]] : [[a * b === a + b ? a * b + 1 : a * b, x]], dm, k ? 'kuvvet' : 'carp_topla', k ? `Toplarken yalnızca katsayılar toplanır, ${x} aynı kalır.` : 'Katsayılar çarpılmaz, toplanır.', { adim: k ? 'kuvvet' : 'topla_carp', yasak: ['us', 'carp_topla'], pr: { a, b }, c: [`${a} tane ${x} ile ${b} tane ${x}, ${a + b} tane ${x} eder.`] });
}],
['H02', 'Tek terimlilerin çarpımı', 'kuvvet', 'kolay orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, z === 'kolay' ? 5 : 12), b = r.tam(2, z === 'kolay' ? 6 : 9), k = r.f() < .55; if (!k && a * b === a + b) return null;
  return hata(`${S(a, x)} · ${S(b, x)}`, [[a * b, p2(x)]], k ? [[a * b, x]] : [[a + b, p2(x)]], dm, k ? 'kuvvet' : 'carp_topla', k ? `${x} · ${x} çarpımı ${x} değil, ${x}^2 eder.` : 'Çarpmada katsayılar çarpılır, toplanmaz.', { adim: k ? 'us' : 'carp_topla', yasak: ['harf', 'kuvvet'], pr: { a, b }, c: [`Katsayılar: ${a} · ${b} = ${a * b}`, `Harfler: ${x} · ${x} = ${x}^2`] });
}],
['H03', 'Tekrarlı toplama', 'benzer', 'kolay', 'hata', (r, z, dm) => {
  const x = r.harf(), n = r.tam(2, 5), c = r.sifirsiz(-30, 30);
  return hata(`${Array(n).fill(x).join(' + ')} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, [[n, x], [c, '']], [[1, x + '^' + n], [c, '']], dm, 'carp_topla', `${n} tane ${x} toplanıyor, çarpılmıyor. ${n}${x} olmalı.`, { pr: { n, c }, c: [`${Array(n).fill(x).join(' + ')} = ${n}${x}`, `${x}^${n} ise ${x} harfinin ${n} kez çarpımıdır.`] });
}],
['H04', 'Harfli terim ile sayı', 'benzer', 'kolay orta', 'hata', (r, z, dm) => {
  const [x, y] = r.harf(2), a = r.tam(2, 12), b = r.tam(1, 15), c = r.sifirsiz(-9, 9), o = z === 'orta';
  return o ? hata(T([[a, x], [b, ''], [c, y]]), [[b, ''], [a, x], [c, y]], [[a + b, x], [c, y]], dm, 'benzer', `${S(a, x)} ile ${b} benzer değildir, toplanamaz.`, { adim: 'benzer', yasak: ['harf'], pr: { a, b, c }, c: [`${S(a, x)} teriminde harf var, ${b} sabit terim.`, 'Yalnızca yerleri değişebilir.'], hatali: 0 })
    : hata(T([[a, x], [b, '']]), [[b, ''], [a, x]], [[a + b, x]], dm, 'benzer', `${S(a, x)} ile ${b} benzer değildir, toplanamaz.`, { adim: 'benzer', yasak: ['harf', 'topla_carp'], pr: { a, b }, c: [`${S(a, x)} teriminde harf var, ${b} sabit terim.`, 'Bu ifade daha fazla sadeleşmez. Yalnızca terimlerin yeri değişebilir.'] });
}],
['H05', 'Benzer terimlerin farkı', 'benzer', 'kolay orta', 'hata', (r, z, dm) => {
  const x = r.harf(), b = r.tam(1, 12), a = b + r.tam(2, 12), c = z === 'orta' ? r.sifirsiz(-20, 20) : 0;
  return hata(T([[a, x], [-b, x], [c, '']]), c ? [[a - b, x], [c, '']] : [[a - b, x]], c ? [[a - b, ''], [c, '']] : [[a - b, '']], dm, 'benzer', `Katsayılar çıkarılır ama ${x} harfi kalır.`, { adim: 'harf', yasak: ['isaret', 'us'], pr: { a, b, c }, c: [`${a} tane ${x} içinden ${b} tane ${x} çıkarsa ${a - b} tane ${x} kalır.`, `${S(a, x)} − ${S(b, x)} = ${S(a - b, x)}`] });
}],
['H06', 'Kuvvet hangi harfin', 'kuvvet', 'kolay orta', 'hata', (r, z, dm) => {
  const [x, y] = r.harf(2), k = r.tam(2, z === 'kolay' ? 9 : 30);
  return hata(`${k} · ${x} · ${y} · ${y}`, [[k, x + p2(y)]], [[k, p2(x) + y]], dm, 'kuvvet', `İki kez çarpılan harf ${y}. Kare onun üstünde olmalı.`, { adim: 'yanlis_harf', yasak: ['us'], pr: { k }, c: [`${y} · ${y} = ${y}^2`, `Sonuç: ${k}${x}${y}^2`] });
}],
['H07', 'Dağılma özelliği', 'dagilma', 'kolay orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 9), b = z === 'kolay' ? 1 : r.tam(1, 6), c = z === 'kolay' ? r.tam(1, 12) : r.sifirsiz(-12, 12);
  return hata(`${a}(${T([[b, x], [c, '']])})`, [[a * b, x], [a * c, '']], [[a * b, x], [c, '']], dm, 'dagilma', `${a} sayısı ${S(c)} ile de çarpılmalı.`, { pr: { a, b, c }, c: [`${a} · ${S(b, x)} = ${S(a * b, x)}`, `${a} · ${N(c)} = ${S(a * c)}`], mo: c > 0 ? { t: 'alan', ust: [S(b, x), '' + c], sol: ['' + a] } : null });
}],
['H08', 'Negatif çarpanı dağıtma', 'isaret', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 9), b = z === 'zor' ? r.tam(2, 6) : 1, c = -r.tam(1, 12);
  return hata(`−${a}(${T([[b, x], [c, '']])})`, [[-a * b, x], [-a * c, '']], [[-a * b, x], [a * c, '']], dm, 'eksi_dagilma', `Eksi çarpı eksi artı eder: (−${a}) · ${N(c)} = ${-a * c}.`, { pr: { a, b, c }, c: [`(−${a}) · ${S(b, x)} = ${S(-a * b, x)}`, `(−${a}) · ${N(c)} = +${-a * c}`] });
}],
['H09', 'Parantezin önündeki eksi', 'isaret', 'orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 12), b = r.sifirsiz(-20, 20);
  return hata(`−(${T([[a, x], [b, '']])})`, [[-a, x], [-b, '']], [[-a, x], [b, '']], dm, 'eksi_dagilma', 'Eksi, içerideki her terimin işaretini değiştirir.', { pr: { a, b }, c: [`Baştaki eksi, ${S(a, x)} terimini ${S(-a, x)} yapar.`, `Baştaki eksi, ${b < 0 ? S(b) : '+' + b} terimini ${-b < 0 ? S(-b) : '+' + -b} yapar.`] });
}],
['H10', 'Parantezli ifadeyi çıkarma', 'isaret', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(3, 15), b = r.tam(1, a - 1), c = r.sifirsiz(-15, 15); if (a - b < 2) return null;
  return hata(`${S(a, x)} − (${T([[b, x], [c, '']])})`, [[a - b, x], [-c, '']], [[a - b, x], [c, '']], dm, 'eksi_dagilma', 'Çıkarılan ifadenin her teriminin işareti değişir.', { pr: { a, b, c }, c: [`Parantezi aç: ${T([[a, x], [-b, x], [-c, '']])}`, `Topla: ${T([[a - b, x], [-c, '']])}`] });
}],
['H11', 'İşlem önceliği', 'dagilma', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 12), b = r.tam(2, 9), c = z === 'zor' ? r.sifirsiz(-9, 9) : r.tam(1, 9), n = a + b * c; if (!n || !((a + b) * c)) return null;
  return hata(`${a} + ${b}(${T([[1, x], [c, '']])})`, [[b, x], [n, '']], [[a + b, x], [(a + b) * c, '']], dm, 'oncelik', `Önce çarpma yapılır. ${a} ile ${b} toplanıp paranteze dağıtılamaz.`, { adim: 'oncelik', yasak: ['topla_carp', 'carp_topla', 'benzer'], pr: { a, b, c }, c: [`${b}(${T([[1, x], [c, '']])}) = ${T([[b, x], [b * c, '']])}`, `${a} eklenir: ${T([[b, x], [n, '']])}`] });
}],
['H12', 'Çarpımın karesi', 'kuvvet', 'orta', 'hata', (r, z, dm) => {
  const [x, y] = r.harf(2), a = r.tam(2, 15), iki = r.f() < .4, h = iki ? p2(x) + p2(y) : p2(x);
  return hata(`(${a}${x}${iki ? y : ''})^2`, [[a * a, h]], [[a, h]], dm, 'parantez', `Kare parantezin tamamına ait. ${a} sayısının da karesi alınır.`, { adim: 'parantez', yasak: ['us', 'carp_topla'], pr: { a }, c: [`${a} · ${a} = ${a * a}`, `Sonuç: ${a * a}${h}`] });
}],
['H13', 'Negatif terimin karesi', 'isaret', 'orta', 'hata', (r, z, dm) => {
  const [x, y] = r.harf(2), a = r.tam(1, 15), iki = r.f() < .4, h = iki ? p2(x) + p2(y) : p2(x);
  return hata(`(−${a > 1 ? a : ''}${x}${iki ? y : ''})^2`, [[a * a, h]], [[-a * a, h]], dm, 'isaret', 'Eksi çarpı eksi artıdır. Kare negatif olamaz.', { adim: 'isaret', yasak: [], pr: { a }, c: [`(−${a > 1 ? a : ''}${x}${iki ? y : ''}) · (−${a > 1 ? a : ''}${x}${iki ? y : ''})`, `Eksiler çarpılır, artı olur: ${S(a * a, h)}`] });
}],
['H14', 'Kareli terimlerin toplamı', 'benzer', 'orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 15), b = r.tam(1, 15), c = r.f() < .5 ? r.sifirsiz(-12, 12) : 0;
  return hata(T([[a, p2(x)], [b, p2(x)], [c, '']]), c ? [[a + b, p2(x)], [c, '']] : [[a + b, p2(x)]], c ? [[a + b, x + '^4'], [c, '']] : [[a + b, x + '^4']], dm, 'kuvvet', 'Toplama yaparken kuvvetler toplanmaz.', { adim: 'kuvvet', yasak: ['us'], pr: { a, b, c }, c: [`${a} tane ${x}^2 ile ${b} tane ${x}^2, ${a + b} tane ${x}^2 eder.`] });
}],
['H15', 'Farklı kuvvetleri toplama', 'benzer', 'orta', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 15), b = r.tam(1, 15), c = r.f() < .4 ? r.sifirsiz(-12, 12) : 0;
  return hata(T([[a, p2(x)], [b, x], [c, '']]), c ? [[b, x], [a, p2(x)], [c, '']] : [[b, x], [a, p2(x)]], c ? [[a + b, x + '^3'], [c, '']] : [[a + b, x + '^3']], dm, 'benzer', `${x}^2 ile ${x} benzer değildir, birleşmez.`, { adim: 'benzer', yasak: ['kuvvet', 'us'], pr: { a, b, c }, hatali: 0, c: [`${S(a, p2(x))} ve ${S(b, x)} terimlerinin kuvvetleri farklı.`, 'Bu ifade daha fazla sadeleşmez. Yalnızca sıra değişebilir.'] });
}],
['H16', 'İşaretli terimlerin çarpımı', 'isaret', 'orta', 'hata', (r, z, dm) => {
  const [x, y] = r.harf(2), a = r.sifirsiz(-9, 9), b = -r.tam(2, 9), iki = r.f() < .5; if (Math.abs(a) < 2) return null; const h = iki ? x + y : x;
  return hata(iki ? `${S(a, x)} · (${S(b, y)})` : `${S(a)} · (${S(b, x)})`, [[a * b, h]], [[-a * b, h]], dm, 'isaret', a < 0 ? 'Eksi çarpı eksi artı eder.' : 'Artı çarpı eksi eksi eder.', { adim: 'isaret', yasak: [], pr: { a, b }, c: [`${N(a)} · ${N(b)} = ${S(a * b)}`, `Sonuç: ${S(a * b, h)}`] });
}],
['H17', 'Tek terimi dağıtma', 'dagilma', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(z === 'zor' ? 2 : 1, 6), b = z === 'zor' ? r.tam(2, 5) : 1, c = r.sifirsiz(-12, 12);
  return hata(`${S(a, x)}(${T([[b, x], [c, '']])})`, [[a * b, p2(x)], [a * c, x]], [[a * b, p2(x)], [c, '']], dm, 'dagilma', `${S(a, x)} terimi ${S(c)} ile de çarpılmalı.`, { pr: { a, b, c }, c: [`${S(a, x)} · ${S(b, x)} = ${S(a * b, p2(x))}`, `${S(a, x)} · ${N(c)} = ${S(a * c, x)}`], mo: c > 0 ? { t: 'alan', ust: [S(b, x), '' + c], sol: [S(a, x)] } : null });
}],
['H18', 'Çarpımda kuvveti unutma', 'kuvvet', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 8), b = r.tam(1, 6), c = r.sifirsiz(-9, 9); if (a * b + a * c === 0) return null;
  return hata(`${S(a, x)}(${T([[b, x], [c, '']])})`, [[a * b, p2(x)], [a * c, x]], [[a * b, x], [a * c, x]], dm, 'kuvvet', `${x} · ${x} = ${x}^2 olur, ${x} değil.`, { pr: { a, b, c }, c: [`${S(a, x)} · ${S(b, x)} = ${S(a * b, p2(x))}`, `${S(a, x)} · ${N(c)} = ${S(a * c, x)}`] });
}],
['H19', 'Çapraz çarpımları unutma', 'carpim', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.sifirsiz(-9, 9), b = r.sifirsiz(-9, 9); if (a === -b || a === b) return null;
  return hata(`(${T([[1, x], [a, '']])})(${T([[1, x], [b, '']])})`, [[1, p2(x)], [a + b, x], [a * b, '']], [[1, p2(x)], [a * b, '']], dm, 'orta_terim', `${S(b, x)} ve ${S(a, x)} çarpımları unutulmuş.`, { pr: { a, b }, c: [`Çapraz çarpımlar: ${S(b, x)} ve ${S(a, x)}`, `Toplamları: ${S(a + b, x)}`], mo: a > 0 && b > 0 ? { t: 'alan', ust: [x, '' + b], sol: [x, '' + a], vurgu: [1, 2] } : null });
}],
['H20', 'Toplam ile çarpımın yeri', 'carpim', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 9), b = r.tam(1, 9); if (a === b || a * b === a + b || a + b < 4) return null;
  return hata(`(${x} + ${a})(${x} + ${b})`, [[1, p2(x)], [a + b, x], [a * b, '']], [[1, p2(x)], [a * b, x], [a * b, '']], dm, 'islem', `Ortadaki katsayı ${a} + ${b} toplamıdır.`, { pr: { a, b }, c: [`${S(b, x)} + ${S(a, x)} = ${S(a + b, x)}`, `Son terim: ${a} · ${b} = ${a * b}`], mo: { t: 'alan', ust: [x, '' + b], sol: [x, '' + a], vurgu: [1, 2] } });
}],
['H21', 'Toplamın karesi', 'ozdeslik', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = z === 'zor' ? r.tam(2, 5) : 1, b = r.tam(1, 12);
  return hata(`(${S(a, x)} + ${b})^2`, [[a * a, p2(x)], [2 * a * b, x], [b * b, '']], [[a * a, p2(x)], [b * b, '']], dm, 'orta_terim', `Makine iki dikdörtgen parçayı unutmuş. Her biri ${S(a * b, x)}, toplamları ${S(2 * a * b, x)}.`, { pr: { a, b }, c: [`(${S(a, x)} + ${b}) · (${S(a, x)} + ${b})`, `Orta terim: 2 · ${S(a, x)} · ${b} = ${S(2 * a * b, x)}`], mo: { t: 'alan', ust: [S(a, x), '' + b], sol: [S(a, x), '' + b], vurgu: [1, 2] } });
}],
['H22', 'Farkın karesi', 'ozdeslik', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = z === 'zor' ? r.tam(2, 5) : 1, b = r.tam(1, 12);
  return hata(`(${S(a, x)} − ${b})^2`, [[a * a, p2(x)], [-2 * a * b, x], [b * b, '']], [[a * a, p2(x)], [-b * b, '']], dm, 'ozdeslik', 'Farkın karesi ile iki kare farkı aynı şey değildir.', { adim: 'orta', yasak: ['isaret', 'benzer'], pr: { a, b }, c: [`(${S(a, x)} − ${b}) · (${S(a, x)} − ${b})`, `Orta terim: −2 · ${S(a, x)} · ${b} = ${S(-2 * a * b, x)}`, `Son terim: (−${b}) · (−${b}) = ${b * b}`] });
}],
['H23', 'Orta terimdeki 2 kat', 'ozdeslik', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 3), b = r.tam(1, 12), i = r.isaret();
  return hata(`(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2`, [[a * a, p2(x)], [2 * i * a * b, x], [b * b, '']], [[a * a, p2(x)], [i * a * b, x], [b * b, '']], dm, 'orta_kat', `Orta terim iki kez vardır: 2 · ${S(a, x)} · ${b}.`, { pr: { a, b, i }, c: [`Çapraz çarpımlar eşittir: ${S(i * a * b, x)} ve ${S(i * a * b, x)}`, `Toplamları: ${S(2 * i * a * b, x)}`], mo: i > 0 ? { t: 'alan', ust: [S(a, x), '' + b], sol: [S(a, x), '' + b], vurgu: [1, 2] } : null });
}],
['H24', 'Farkın karesinde son terim', 'ozdeslik', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(1, 3), b = r.tam(1, 12);
  return hata(`(${S(a, x)} − ${b})^2`, [[a * a, p2(x)], [-2 * a * b, x], [b * b, '']], [[a * a, p2(x)], [-2 * a * b, x], [-b * b, '']], dm, 'isaret', `(−${b}) · (−${b}) = +${b * b} olur.`, { pr: { a, b }, c: [`Son terim: (−${b})^2 = ${b * b}`, 'Bir sayının karesi negatif olamaz.'] });
}],
['H25', 'İki kare farkı', 'ozdeslik', 'orta zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = z === 'zor' ? r.tam(2, 6) : 1, b = r.tam(1, 15);
  return hata(`(${S(a, x)} + ${b})(${S(a, x)} − ${b})`, [[a * a, p2(x)], [-b * b, '']], [[a * a, p2(x)], [b * b, '']], dm, 'ozdeslik', `(+${b}) · (−${b}) = −${b * b} olur.`, { pr: { a, b }, c: [`Çapraz çarpımlar sıfırlanır: ${S(-a * b, x)} + ${S(a * b, x)} = 0`, `Son terim: ${b} · (−${b}) = −${b * b}`] });
}],
['H26', 'Katsayılı ifadenin karesi', 'ozdeslik', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 7), b = r.tam(1, 9), i = r.isaret();
  return hata(`(${S(a, x)} ${i < 0 ? '−' : '+'} ${b})^2`, [[a * a, p2(x)], [2 * i * a * b, x], [b * b, '']], [[a, p2(x)], [2 * i * a * b, x], [b * b, '']], dm, 'parantez', `${a} sayısının da karesi alınır: (${S(a, x)})^2 = ${a * a}${x}^2.`, { pr: { a, b, i }, c: [`İlk terim: ${S(a, x)} · ${S(a, x)} = ${a * a}${x}^2`, `Orta terim: ${S(2 * i * a * b, x)}`, `Son terim: ${b * b}`] });
}],
['H27', 'Ortak çarpan hatası', 'carpan', 'zor', 'hata', (r, z, dm) => {
  const x = r.harf(), a = r.tam(2, 12), b = r.sifirsiz(-12, 12), k = r.f() < .4 ? x : ''; if (Math.abs(b) < 2) return null; const ic = c => T([[1, x], [c, '']]);
  return hata(k ? T([[a, p2(x)], [a * b, x]]) : T([[a, x], [a * b, '']]), `${a}${k}(${ic(b)})`, `${a}${k}(${ic(a * b)})`, dm, 'ortak', `${S(Math.abs(a * b), k)} terimi de ${a}${k} ile bölünmeli: ${Math.abs(b)} kalır.`, { adim: 'ortak', yasak: ['dagilma'], bicim: 'carpan', pr: { a, b }, c: [`Ortak çarpan: ${a}${k}`, `${S(a * b, k)} ÷ ${a}${k} = ${S(b)}`, `Doğrusu: ${a}${k}(${ic(b)})`] });
}]
]);
kok.Ortak.ADIM = ADIM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
