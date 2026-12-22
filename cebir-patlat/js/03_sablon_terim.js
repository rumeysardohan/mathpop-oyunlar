/* CEBİR PATLAT! - 3. Terimi Yakala şablonları (M.8.2.1.1)
   Dönen alanlar: g görev, i kimlik ifadeleri, o odak harf, v ek kimlik verisi, m soru, e ifade,
   d doğru, y [[seçenek, yanılgı, açıklama]], ip ipucu, c çözüm adımları, pr parametreler */
(function (kok) {
'use strict';
const { ekle, S, T, nin } = kok.Ortak;
const isle = n => n < 0 ? `(−${-n})` : '' + n;           // negatif sayıyı paranteze al
const kisa = n => S(n);
const siraKaristir = (r, p) => r.karistir(p);

ekle(1, 1, [
['T01', 'Değişkeni bulma', 'degisken', 'kolay', 'secim', r => {
  const h = r.harf(), a = r.tam(2, 15), b = r.sifirsiz(-30, 30), e = T([[a, h], [b, '']]);
  return { g: 'degisken', i: [e], e, m: 'Değişkeni patlat!', d: h, pr: { a, b },
    y: [[kisa(a), 'degisken', `${a} bir sayı, değeri değişmez. ${nin(h)} katsayısıdır.`], [kisa(b), 'degisken', `${kisa(b)} sabit terimdir. Yanında harf yok.`], [S(a, h), 'katsayi_terim', `${S(a, h)} bir terimdir. Değişken yalnızca içindeki harftir.`], [kisa(a + 1), 'islem', 'Bu sayı ifadede geçmiyor.']],
    ip: 'Değeri değişebilen şey bir harfle gösterilir.', c: [`İfadedeki sayılar: ${a} ve ${Math.abs(b)}. Bunların değeri sabittir.`, `Değeri değişebilen harf ${h}. Değişken budur.`] };
}],
['T02', 'Pozitif katsayı', 'katsayi', 'kolay', 'secim', r => {
  const h = r.harf(), a = r.tam(2, 15), b = r.sifirsiz(1, 30), e = T([[a, h], [b, '']]);
  return { g: 'katsayi', i: [e], o: h, e, m: `${nin(h)} katsayısı kaç?`, d: kisa(a), pr: { k: a },
    y: [[kisa(b), 'katsayi_sabit', `${b} sabit terimdir. Yanında ${h} yok.`], [S(a, h), 'katsayi_terim', `${S(a, h)} terimin tamamıdır. Katsayı yalnızca harfin önündeki çarpandır.`], [kisa(-a), 'isaret', `${S(a, h)} teriminin önünde eksi yok, katsayı pozitiftir.`], [kisa(a + b), 'islem', 'Katsayı ile sabit terim toplanmaz.']],
    ip: 'Katsayı, harfin hemen önündeki çarpandır.', c: [`${S(a, h)} demek ${a} · ${h} demektir.`, `Harfin çarpanı ${a}. Katsayı ${a} olur.`] };
}],
['T03', 'Negatif katsayı', 'katsayi', 'orta', 'secim', r => {
  const h = r.harf(), a = -r.tam(2, 15), b = r.sifirsiz(-30, 30), ters = b > 0 && r.f() < .5, e = ters ? T([[b, ''], [a, h]]) : T([[a, h], [b, '']]);
  return { g: 'katsayi', i: [e], o: h, e, m: `${nin(h)} katsayısı kaç?`, d: kisa(a), pr: { k: a },
    y: [[kisa(-a), 'isaret', 'Önündeki eksi işareti de katsayıya aittir.'], [kisa(b), 'katsayi_sabit', `${kisa(b)} sabit terimdir. Yanında ${h} yok.`], [S(a, h), 'katsayi_terim', `${S(a, h)} terimin tamamıdır. Katsayı yalnızca çarpandır.`], [kisa(-b), 'katsayi_sabit', 'Bu sayı sabit terimle ilgili, katsayı değil.']],
    ip: 'Katsayıyı bulurken önündeki işareti de almalısın.', c: [`${h} harfini taşıyan terim: ${S(a, h)}.`, `${S(a, h)} = (${kisa(a)}) · ${h} olduğundan katsayı ${kisa(a)}.`] };
}],
['T04', 'Çok değişkenli ifadede katsayı', 'katsayi', 'orta zor', 'secim', (r, z) => {
  const hs = r.harf(z === 'zor' ? 3 : 2), ks = []; while (ks.length < hs.length) { const k = r.sifirsiz(-15, 15); if (Math.abs(k) > 1 && !ks.some(x => Math.abs(x) === Math.abs(k))) ks.push(k); }
  const c = r.sifirsiz(-20, 20), j = r.tam(0, hs.length - 1), h = hs[j], k = ks[j], e = T(siraKaristir(r, [...hs.map((x, i) => [ks[i], x]), [c, '']]));
  return { g: 'katsayi', i: [e], o: h, e, m: `${nin(h)} katsayısı kaç?`, d: kisa(k), pr: { k },
    y: [[kisa(-k), 'isaret', k < 0 ? 'Önündeki eksi işareti de katsayıya aittir.' : 'Bu terimin önünde eksi yok.'], ...hs.filter(x => x !== h).map(x => [kisa(ks[hs.indexOf(x)]), 'katsayi_terim', `Bu sayı ${nin(x)} katsayısıdır, ${nin(h)} değil.`]), [kisa(c), 'katsayi_sabit', `${kisa(c)} sabit terimdir.`], [S(k, h), 'katsayi_terim', 'Bu terimin tamamı. Katsayı yalnızca çarpandır.']],
    ip: `Önce içinde ${h} olan terimi bul, sonra çarpanına bak.`, c: [`${h} harfini taşıyan terim: ${S(k, h)}.`, `Bu terimin çarpanı işaretiyle birlikte ${kisa(k)}.`] };
}],
['T05', 'Sabit terim', 'sabit', 'kolay orta', 'secim', (r, z) => {
  const h = r.harf(), a = z === 'kolay' ? r.tam(2, 12) : r.sifirsiz(-12, 12), b = z === 'kolay' ? r.tam(1, 40) : -r.tam(1, 40), e = T([[a, h], [b, '']]);
  return { g: 'sabit', i: [e], e, m: 'Sabit terimi patlat!', d: kisa(b), pr: { b },
    y: [[kisa(-b), 'isaret', b < 0 ? 'Sabit terim önündeki eksiyle birlikte alınır.' : 'Sabit terimin önünde artı var, işareti değişmez.'], [kisa(a), 'katsayi_sabit', `${kisa(a)}, ${nin(h)} katsayısıdır.`], [S(a, h), 'katsayi_sabit', `${S(a, h)} teriminde harf var. Değeri ${h} değiştikçe değişir.`], [h, 'degisken', `${h} değişkendir.`]],
    ip: 'Sabit terimin yanında hiç harf bulunmaz.', c: [`Harf taşımayan tek terim: ${kisa(b)}.`, 'İşaretiyle birlikte alırız.'] };
}],
['T06', 'Çok terimli ifadede sabit terim', 'sabit', 'orta zor', 'secim', (r, z) => {
  const hs = r.harf(2), a = r.sifirsiz(-12, 12), b = r.sifirsiz(-12, 12), c = r.sifirsiz(-40, 40), us = z === 'zor' ? '^2' : '', p = siraKaristir(r, [[a, hs[0] + us], [b, hs[1]], [c, '']]), e = T(p);
  return { g: 'sabit', i: [e], e, m: 'Sabit terimi patlat!', d: kisa(c), pr: { b: c },
    y: [[kisa(-c), 'isaret', c < 0 ? 'Önündeki eksiyi de almalısın.' : 'Bu terimin önünde eksi yok.'], [S(a, hs[0] + us), 'katsayi_sabit', 'Bu terimde harf var, sabit değildir.'], [kisa(b), 'katsayi_sabit', `${kisa(b)}, ${nin(hs[1])} katsayısıdır.`], [kisa(a), 'katsayi_sabit', 'Bu sayı bir katsayıdır.']],
    ip: 'İşaretiyle birlikte, yanında harf olmayan sayıyı ara.', c: [`Terimler: ${p.map(x => S(x[0], x[1])).join(', ')}.`, `Harf taşımayan terim ${kisa(c)}.`] };
}],
['T07', 'Terim sayısı', 'terim', 'kolay orta', 'secim', (r, z) => {
  const n = z === 'kolay' ? r.tam(2, 3) : r.tam(3, 5), hs = r.harf(3), hv = r.karistir([hs[0], hs[1], hs[2], hs[0] + '^2', hs[0] + hs[1]]).slice(0, n), sb = r.f() < .7;
  const p = hv.map((h, i) => [r.sifirsiz(z === 'kolay' ? 2 : -12, 12), i === n - 1 && sb ? '' : h]); if (p.some(x => x[0] === 0)) return null;
  const e = T(p), harfli = p.filter(x => x[1]).length;
  return { g: 'terim_sayisi', i: [e], e, m: 'Bu ifadede kaç terim var?', d: '' + n, pr: { n },
    y: [['' + (n - 1), sb ? 'sabit_sayma' : 'terim', sb ? 'Sabit terim de bir terimdir, onu da say.' : 'Aradaki işaretleri değil, terimleri say.'], ['' + (n + 1), 'terim', 'Bir terimin içindeki sayı ve harfi ayrı ayrı sayma.'], ['' + (n + harfli), 'terim', 'Katsayı ile harf çarpım hâlindedir, birlikte tek terim olur.'], ['' + (n + 2), 'terim', 'Terimleri + ve − işaretleri ayırır.']],
    ip: 'Terimleri + ve − işaretleri ayırır.', c: [`Terimler: ${p.map(x => S(x[0], x[1])).join(', ')}.`, `Toplam ${n} terim var.`] };
}],
['T08', 'Benzer terimi seçme', 'benzer', 'orta', 'secim', r => {
  const [x, y] = r.harf(2), us = r.sec(['', '^2', 'ç']), h = us === 'ç' ? x + y : x + us, k = r.sifirsiz(-15, 15); let d; do d = r.sifirsiz(-15, 15); while (d === k);
  const diger = us === 'ç' ? x : us ? x : x + '^2';
  return { g: 'benzer', i: [S(k, h), S(d, h)], v: ['sec'], m: `${S(k, h)} ile benzer olan terimi patlat!`, d: S(d, h), pr: { h, k, d },
    y: [[S(k, us === 'ç' ? y : y + us), 'benzer', 'Katsayının aynı olması yetmez. Harfler de aynı olmalı.'], [S(d, diger), 'kuvvet', 'Harflerin kuvvetleri de aynı olmalı.'], [kisa(k), 'katsayi_terim', 'Bu yalnızca katsayı. Harf kısmı yok.'], [S(k, h + (us ? '' : y)), 'benzer', 'Harf kısmı farklı.']],
    ip: 'Benzer terimde harf ve kuvvet aynıdır. Katsayı farklı olabilir.', c: [`${S(k, h)} teriminin harf kısmı ${h}.`, `Harf kısmı ${h} olan diğer terim ${S(d, h)}.`] };
}],
['T09', 'Benzer terim çifti', 'benzer', 'orta zor', 'secim', (r, z) => {
  const x = r.harf(), a = r.sifirsiz(-12, 12), c = r.sifirsiz(-12, 12), b = r.sifirsiz(-20, 20), k = r.sifirsiz(-12, 12); if (a === c || Math.abs(a) < 2 || Math.abs(c) < 2) return null;
  const zr = z === 'zor', t = [S(a, zr ? x + '^2' : x), zr ? S(k, x) : null, S(c, zr ? x + '^2' : x), kisa(b)], e = zr ? T([[a, x + '^2'], [k, x], [c, x + '^2'], [b, '']]) : T([[a, x], [b, ''], [c, x]]);
  return { g: 'benzer_cift', i: [e], e, m: 'Hangi iki terim benzerdir?', d: `${t[0]} ve ${t[2]}`, metin: 1, pr: { e },
    y: zr ? [[`${t[0]} ve ${t[1]}`, 'kuvvet', `${x}^2 ile ${x} farklı kuvvetlerdir.`], [`${t[1]} ve ${t[2]}`, 'kuvvet', 'Harf aynı ama kuvvetler farklı.'], [`${t[1]} ve ${t[3]}`, 'benzer', 'Birinde harf var, diğerinde yok.'], ['Hiçbiri', 'benzer', 'Harf ve kuvveti aynı olan bir çift var.']]
      : [[`${t[0]} ve ${t[3]}`, 'benzer', 'Birinde harf var, diğeri sabit terim.'], [`${t[3]} ve ${t[2]}`, 'benzer', 'Sabit terim harfli terimle benzer olmaz.'], ['Hiçbiri', 'benzer', 'Harf kısmı aynı olan bir çift var.']],
    ip: 'Harf kısmı tamamen aynı olan iki terimi ara.', c: [`Harf kısımlarını yaz: ${t.filter(Boolean).join(', ')}.`, `Harf ve kuvveti aynı olan çift: ${t[0]} ve ${t[2]}.`] };
}],
['T10', 'Görünmeyen katsayı', 'katsayi', 'orta zor', 'secim', (r, z) => {
  const [x, y] = r.harf(2), i = r.isaret(), b = r.sifirsiz(-30, 30), k = r.sifirsiz(-12, 12), p = z === 'zor' ? [[k, y], [i, x], [b, '']] : [[i, x], [b, '']], e = T(siraKaristir(r, p));
  return { g: 'katsayi', i: [e], o: x, e, m: `${nin(x)} katsayısı kaç?`, d: kisa(i), pr: { k: i },
    y: [['0', 'gorunmeyen', `Katsayı 0 olsaydı ${x} terimi hiç görünmezdi.`], [kisa(-i), 'isaret', i < 0 ? 'Önündeki eksiyi de almalısın.' : 'Bu terimin önünde eksi yok.'], [kisa(b), 'katsayi_sabit', `${kisa(b)} sabit terimdir.`], [S(i, x), 'katsayi_terim', 'Bu terimin kendisi. Çarpanını sorduk.']],
    ip: `${S(i, x)} terimini bir sayı ile ${nin(x)} çarpımı gibi düşün.`, c: [`${S(i, x)} = (${kisa(i)}) · ${x}.`, '1 çarpanı yazılmaz ama oradadır.'] };
}],
['T11', 'Katsayılar toplamı', 'katsayi', 'orta zor', 'secim', (r, z) => {
  const [x, y] = r.harf(2), zr = z === 'zor', a = r.sifirsiz(-12, 12), b = r.sifirsiz(-12, 12), c = r.sifirsiz(-15, 15), p = zr ? [[a, x + '^2'], [b, x], [c, '']] : [[a, x], [b, y], [c, '']], e = T(p), t = a + b + c;
  return { g: 'katsayi_toplam', i: [e], e, m: 'Katsayılar toplamı kaç?', d: kisa(t) || '0', sayi: 1, pr: { t },
    y: [[kisa(a + b) || '0', 'sabit_sayma', 'Sabit terim de bir katsayıdır, toplama katılır.'], [kisa(Math.abs(a) + Math.abs(b) + Math.abs(c)), 'isaret', 'Negatif katsayıları işaretiyle toplamalısın.'], [kisa(a + b - c) || '0', 'isaret', 'Sabit terimin işareti ters alınmış.'], [kisa(a - b + c) || '0', 'isaret', 'İşaretleri kontrol et.'], [kisa(t + 1) || '0', 'islem', 'Toplama işlemini yeniden yap.']],
    ip: 'Sabit terimi de unutma, işaretleriyle topla.', c: [`Katsayılar: ${kisa(a)}, ${kisa(b)}, ${kisa(c)}.`, `${isle(a)} + ${isle(b)} + ${isle(c)} = ${kisa(t) || 0}.`] };
}],
['T12', 'Pozitif değer koyma', 'deger', 'kolay orta', 'secim', (r, z) => {
  const h = r.harf(), a = r.tam(2, z === 'kolay' ? 6 : 12), n = r.tam(2, z === 'kolay' ? 6 : 10), b = z === 'kolay' ? r.tam(1, 12) : r.sifirsiz(-20, 20), e = T([[a, h], [b, '']]), t = a * n + b;
  return { g: 'deger', i: [e], v: [n], e, m: `${h} = ${n} için ifadenin değeri kaç?`, d: kisa(t) || '0', sayi: 1, pr: { [h]: n },
    y: [[kisa(+('' + a + n) + b), 'yerine', `${S(a, h)} yan yana yazmak değil, ${a} · ${n} demektir.`], [kisa(a + n + b) || '0', 'carp_topla', `${S(a, h)} çarpma demektir: ${a} · ${n}.`], [kisa(a * (n + b)) || '0', 'oncelik', 'Önce çarpma yapılır, sonra toplama veya çıkarma.'], [kisa(a * n - b) || '0', 'isaret', 'Sabit terimin işaretine dikkat et.']],
    ip: `${h} gördüğün yere ${n} yaz. ${S(a, h)} çarpma demektir.`, c: [`${a} · ${n} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `${a * n} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${kisa(t) || 0}`] };
}],
['T13', 'Negatif değer koyma', 'deger', 'orta zor', 'secim', (r, z) => {
  const h = r.harf(), a = z === 'zor' ? -r.tam(2, 9) : r.tam(2, 9), n = -r.tam(1, 9), b = r.sifirsiz(-20, 20), e = T([[a, h], [b, '']]), t = a * n + b;
  return { g: 'deger', i: [e], v: [n], e, m: `${h} = ${kisa(n)} için ifadenin değeri kaç?`, d: kisa(t) || '0', sayi: 1, pr: { [h]: n },
    y: [[kisa(-a * n + b) || '0', 'isaret', a < 0 ? 'Eksi ile eksinin çarpımı artıdır.' : 'Artı ile eksinin çarpımı eksidir.'], [kisa(a + n + b) || '0', 'carp_topla', 'Katsayı ile değer çarpılır, toplanmaz.'], [kisa(a * n - b) || '0', 'isaret', 'Sabit terimin işareti ters alınmış.'], [kisa(t + 2) || '0', 'islem', 'İşlemi yeniden kontrol et.']],
    ip: `Negatif sayıyı parantezle yaz: ${kisa(a)} · (${kisa(n)}).`, c: [`${kisa(a)} · (${kisa(n)}) = ${kisa(a * n)}`, `${kisa(a * n)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${kisa(t) || 0}`] };
}],
['T14', 'Kareli ifadede değer', 'deger', 'zor', 'secim', r => {
  const h = r.harf(), a = r.tam(1, 5), n = r.sifirsiz(-6, 6), b = r.sifirsiz(-20, 20); if (Math.abs(n) < 2) return null; const e = T([[a, h + '^2'], [b, '']]), t = a * n * n + b;
  return { g: 'deger', i: [e], v: [n], e, m: `${h} = ${kisa(n)} için ifadenin değeri kaç?`, d: kisa(t) || '0', sayi: 1, pr: { [h]: n },
    y: [[kisa(a * 2 * n + b) || '0', 'kuvvet', `${h}^2, 2 · ${h} değil ${h} · ${h} demektir.`], a > 1 ? [kisa(a * a * n * n + b), 'parantez', `Kare yalnızca ${h} harfine aittir, ${a} sayısına değil.`] : [kisa(n * n - b) || '0', 'isaret', 'Sabit terimin işaretine bak.'], [kisa(-a * n * n + b) || '0', 'isaret', 'Bir sayının karesi negatif olamaz.'], [kisa(a * n + b) || '0', 'kuvvet', 'Kareyi almayı unutmuşsun.'], [kisa(t + a), 'islem', 'İşlemi yeniden kontrol et.']],
    ip: `Önce ${h}^2 değerini hesapla.`, c: [`${isle(n)}^2 = ${n * n}`, a > 1 ? `${a} · ${n * n} = ${a * n * n}` : 'Katsayı 1 olduğundan değişmez.', `${a * n * n} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${kisa(t) || 0}`] };
}],
['T15', 'Üslü terimin katsayısı', 'katsayi', 'orta zor', 'secim', (r, z) => {
  const h = r.harf(), a = z === 'orta' ? r.tam(2, 15) : -r.tam(2, 15), b = r.sifirsiz(-15, 15), c = r.sifirsiz(-20, 20); if (a === b) return null; const us = r.f() < .7, e = T([[a, h + '^2'], [b, h], [c, '']]), d = us ? a : b;
  return { g: 'katsayi_us', i: [e], v: [us ? 2 : 1], e, m: us ? `${h}^2 teriminin katsayısı kaç?` : `Kuvveti 1 olan ${h} teriminin katsayısı kaç?`, d: kisa(d), pr: { us: us ? 2 : 1 },
    y: [[us ? '2' : kisa(a), 'kuvvet', us ? 'Üstteki 2 kuvvettir, katsayı değildir.' : `Bu sayı ${h}^2 teriminin katsayısıdır.`], [kisa(-d), 'isaret', 'İşareti kontrol et.'], [kisa(us ? b : c), 'katsayi_terim', us ? `Bu sayı ${h} teriminin katsayısıdır.` : 'Bu sabit terimdir.'], [S(d, us ? h + '^2' : h), 'katsayi_terim', 'Bu terimin tamamı. Katsayı yalnızca çarpandır.'], [kisa(c), 'katsayi_sabit', 'Bu sabit terimdir.']],
    ip: 'Kuvvet harfin sağ üstünde, katsayı solundadır.', c: [`Terimler: ${S(a, h + '^2')}, ${S(b, h)}, ${kisa(c)}.`, `İstenen terimin çarpanı ${kisa(d)}.`] };
}],
['T16', 'Birden fazla değişken', 'degisken', 'orta', 'secim', r => {
  const [x, y, w] = r.harf(3), k = r.tam(2, 15), n = r.sifirsiz(-15, 15), tur = r.tam(0, 2), e = tur === 0 ? T([[k, x + y], [n, w]]) : tur === 1 ? T([[k, x + '^2' + y], [n, '']]) : T([[k, x], [n, y], [r.tam(1, 20), '']]);
  const d = tur === 0 ? `${x}, ${y} ve ${w}` : `${x} ve ${y}`;
  return { g: 'degiskenler', i: [e], e, m: 'Bu ifadedeki değişkenler hangileri?', d, metin: 1, pr: { e },
    y: tur === 0 ? [[`${x} ve ${w}`, 'degisken', `${x + y} iki harfin çarpımıdır, ikisi de değişkendir.`], [`yalnız ${w}`, 'degisken', 'Diğer harfler de değişkendir.'], [`${x + y} ve ${w}`, 'terim', `${x + y} tek bir değişken değil, iki değişkenin çarpımıdır.`], [`${k}, ${x} ve ${y}`, 'degisken', `${k} bir sayıdır.`]]
      : [[`yalnız ${x}`, 'degisken', `${y} de bir değişkendir.`], [`${x}, ${y} ve ${Math.abs(n)}`, 'degisken', 'Sayılar değişken değildir.'], [`${k}${x} ve ${y}`, 'katsayi_terim', 'Değişken yalnızca harftir, katsayıyı alma.'], [`${k} ve ${Math.abs(n)}`, 'degisken', 'Bunlar sayılar. Değeri değişen harfleri sorduk.']],
    ip: 'Her farklı harf ayrı bir değişkendir.', c: [`İfadedeki farklı harfleri yaz: ${d}.`, 'Sayılar ve üsler değişken değildir.'] };
}],
['T17', 'Farklı değişken sayısı', 'degisken', 'orta zor', 'secim', (r, z) => {
  const [x, y, w] = r.harf(3), a = r.tam(1, 12), b = r.sifirsiz(-12, 12), c = r.sifirsiz(-12, 12), tur = z === 'zor' ? r.tam(2, 3) : r.tam(0, 1);
  const p = [[[a, x + '^2'], [b, x], [c, '']], [[a, x], [b, y], [c, x]], [[a, x + '^2'], [b, x + y], [c, w]], [[a, x + y], [b, x], [c, y]]][tur], n = [1, 2, 3, 2][tur], harf = [2, 3, 4, 4][tur], e = T(p);
  return { g: 'degisken_sayisi', i: [e], e, m: 'Bu ifadede kaç farklı değişken var?', d: '' + n, pr: { n },
    y: [['' + 3 === '' + n ? '4' : '3', 'terim', 'Terim sayısı ile değişken sayısı farklı şeylerdir.'], ['' + harf === '' + n || harf === 3 ? '5' : '' + harf, 'degisken', 'Aynı harf tekrar ederse bir kez sayılır.'], [n === 2 ? '1' : '2', 'degisken', 'Farklı harflerin hepsini say.'], ['0', 'degisken', 'İfadede harf var, yani değişken var.']],
    ip: 'Aynı harfi bir kez say. Kuvveti farklı olsa da harf aynıdır.', c: [`Geçen farklı harfler: ${[x, y, w].slice(0, n).join(', ')}.`, `${n} farklı değişken var.`] };
}],
['T18', 'Bütün benzer terimler', 'benzer', 'zor', 'coklu', r => {
  const [x, y] = r.harf(2), k = r.sifirsiz(-9, 9), us = r.f() < .65 ? '^2' : '', h = x + us; const ks = r.karistir([-9, -8, -7, -6, -5, -4, -3, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(n => n !== k));
  const n = r.tam(2, 3), d = ks.slice(0, n).map(q => S(q, h));
  return { g: 'benzer_hepsi', i: [S(k, h), d.slice().sort().join(' + ').replace(/\+ −/g, '− ')], m: `${S(k, h)} ile benzer olan bütün terimleri seç, sonra Patlat!`, d, pr: { h },
    y: [[S(ks[4], us ? x : x + '^2'), 'kuvvet', 'Harf aynı ama kuvvet farklı.'], [S(ks[5], y + us), 'benzer', 'Harf farklı.'], [S(k, x + y), 'benzer', 'Harf kısmı farklı, iki harfin çarpımı var.'], [kisa(ks[6]), 'benzer', 'Bu bir sabit terim.']].slice(0, 6 - n),
    ip: `Harf kısmı tam olarak ${h} olan taneleri ara. Birden fazla var.`, c: [`Aranan harf kısmı: ${h}.`, `Benzer olanlar: ${d.join(', ')}.`] };
}],
['T19', 'Bütün terimleri seçme', 'terim', 'orta', 'coklu', r => {
  const [x, y] = r.harf(2), a = r.tam(2, 12), b = -r.tam(2, 12), c = r.sifirsiz(-20, 20); if (a === -b) return null; const p = r.f() < .5 ? [[a, x], [b, y], [c, '']] : [[c, ''], [a, x], [b, y]], e = T(p);
  return { g: 'terim_hepsi', i: [e], e, m: 'Bu ifadenin bütün terimlerini seç, sonra Patlat!', d: p.map(q => S(q[0], q[1])), pr: { e },
    y: [[S(-b, y), 'isaret', `Terim işaretiyle alınır: ${S(b, y)}.`], [kisa(a), 'katsayi_terim', 'Bu bir katsayı. Terim harfiyle birlikte alınır.'], [kisa(-c), 'isaret', 'Sabit terimin işareti farklı.']],
    ip: 'Her terimi önündeki işaretle birlikte al.', c: [`Terimler + ve − işaretlerinden ayrılır.`, `Terimler: ${p.map(q => S(q[0], q[1])).join(', ')}.`] };
}],
['T20', 'Bütün katsayıları seçme', 'katsayi', 'zor', 'coklu', r => {
  const x = r.harf(), a = -r.tam(2, 9), b = r.tam(2, 12), c = -r.tam(1, 15); const m = new Set([a, b, c, -a, -b, -c]); if (m.size < 6) return null; const p = [[a, x + '^2'], [b, x], [c, '']], e = T(p);
  return { g: 'katsayi_hepsi', i: [e], e, m: 'Bu ifadenin bütün katsayılarını seç, sonra Patlat!', d: [a, b, c].map(kisa), pr: { e },
    y: [[kisa(-a), 'isaret', `${x}^2 teriminin önünde eksi var.`], [kisa(-c), 'isaret', 'Sabit terimin önünde eksi var.'], [kisa(-b), 'isaret', `${S(b, x)} teriminin önünde artı var.`]],
    ip: 'Üç katsayı var. Sabit terim de bir katsayıdır.', c: [`Terimler: ${p.map(q => S(q[0], q[1])).join(', ')}.`, `Katsayılar: ${[a, b, c].map(kisa).join(', ')}.`] };
}],
['T21', 'Sabit terimi olmayan ifade', 'sabit', 'orta', 'secim', r => {
  const [x, y] = r.harf(2), k = () => r.tam(2, 15), a = k(), b = r.sifirsiz(-15, 15), d = r.f() < .5 ? T([[a, x], [b, y]]) : T([[a, x + '^2'], [b, x]]);
  return { g: 'sabit_yok', i: [d], m: 'Hangi ifadenin sabit terimi yoktur?', d, pr: { d },
    y: [[T([[k(), x], [r.sifirsiz(-20, 20), '']]), 'sabit_sayma', 'Bu ifadede harfsiz bir sayı var.'], [T([[k(), ''], [-k(), y]]), 'sabit_sayma', 'Sabit terim başta da olabilir.'], [T([[k(), x + '^2'], [r.sifirsiz(-20, 20), '']]), 'sabit_sayma', 'Bu ifadenin sabit terimi var.'], [T([[1, x], [1, y], [k(), '']]), 'sabit_sayma', 'Sondaki sayı sabit terimdir.']],
    ip: 'Her teriminde harf olan ifadeyi ara.', c: [`${d} ifadesinin her teriminde harf var.`, 'Tek başına duran bir sayı yok, yani sabit terimi yok.'] };
}],
['T22', 'Özellikten ifadeye', 'yazim', 'orta zor', 'secim', (r, z) => {
  const h = r.harf(), a = r.sifirsiz(-15, 15), b = r.sifirsiz(-20, 20); if (Math.abs(a) === Math.abs(b) || Math.abs(a) < 2) return null; const us = z === 'zor' ? '^2' : '', ters = b > 0 && r.f() < .5, yaz = (p, q) => ters && q > 0 ? T([[q, ''], [p, h + us]]) : T([[p, h + us], [q, '']]), d = yaz(a, b);
  return { g: 'ozellikten_ifade', i: [d], m: `${us ? h + '^2 teriminin' : nin(h)} katsayısı ${kisa(a)}, sabit terimi ${kisa(b)} olan ifade hangisi?`, d, pr: { a, b },
    y: [[yaz(b, a), 'katsayi_sabit', 'Katsayı ile sabit terim yer değiştirmiş.'], [yaz(-a, b), 'isaret', 'Katsayının işareti yanlış.'], [yaz(a, -b), 'isaret', 'Sabit terimin işareti yanlış.'], [us ? T([[a, h], [b, '']]) : T([[a, h + '^2'], [b, '']]), 'kuvvet', 'Harfin kuvveti farklı.']],
    ip: 'Katsayı harfin önüne yazılır, sabit terim tek başına kalır.', c: [`Harfli terim: ${S(a, h + us)}.`, `Sabit terim: ${kisa(b)}. İfade ${d} olur.`] };
}],
['T23', 'Katsayısı en büyük terim', 'katsayi', 'orta zor', 'secim', (r, z) => {
  const hs = r.harf(4, 'xyabmnkt'), ks = new Set(); while (ks.size < 4) ks.add(r.sifirsiz(-15, 15)); const k = [...ks], bk = r.f() < .5, hedef = bk ? Math.max(...k) : Math.min(...k), t = k.map((q, i) => S(q, hs[i] + (z === 'zor' && i % 2 ? '^2' : ''))), j = k.indexOf(hedef);
  if (Math.abs(hedef) === 1 && z !== 'zor') return null;
  return { g: 'katsayi_sirala', i: [t.slice().sort().join(' + ').replace(/\+ −/g, '− ')], v: [bk ? 'b' : 'k'], m: `Katsayısı en ${bk ? 'büyük' : 'küçük'} olan terimi patlat!`, d: t[j], pr: { k, bk },
    y: t.map((q, i) => [q, k[i] < 0 ? 'isaret' : 'katsayi_terim', `Bu terimin katsayısı ${kisa(k[i])}.${bk && k[i] < 0 ? ' Negatif sayılar pozitiflerden küçüktür.' : ''}`]).filter((_, i) => i !== j),
    ip: 'Önce her terimin katsayısını işaretiyle yaz, sonra karşılaştır.', c: [`Katsayılar: ${k.map(kisa).join(', ')}.`, `En ${bk ? 'büyüğü' : 'küçüğü'} ${kisa(hedef)}, yani ${t[j]}.`] };
}],
['T24', 'Kısa yazım', 'yazim', 'kolay orta', 'secim', (r, z) => {
  const [x, y] = r.harf(2), k = r.tam(2, 12), p = r.tam(2, z === 'kolay' ? 2 : 3), q = z === 'kolay' ? r.tam(0, 1) : r.tam(1, 2), carp = [k, ...Array(p).fill(x), ...Array(q).fill(y)], e = carp.join(' · '), u = n => n > 1 ? '^' + n : '', d = k + x + u(p) + (q ? y + u(q) : '');
  return { g: 'kisa_yaz', i: [e], e, m: 'Bu çarpımın kısa yazılışı hangisi?', d, pr: { e },
    y: [[(k * p) + x + (q ? y + u(q) : ''), 'kuvvet', `${Array(p).fill(x).join(' · ')} çarpımı ${x}^${p} olur, ${p}${x} değil.`], [k + '^' + p + x + u(p) + (q ? y + u(q) : ''), 'parantez', `${k} bir kez çarpılıyor, kuvveti alınmaz.`], q ? [k + x + u(q) + y + u(p), 'kuvvet', 'Kuvvetler harflere ters verilmiş.'] : [k + x, 'kuvvet', `${x} harfi ${p} kez çarpılıyor.`], [k + x + '^' + (p + 1) + (q ? y + u(q) : ''), 'kuvvet', `${x} harfini yeniden say.`]],
    ip: 'Aynı harf kaç kez çarpılıyorsa kuvveti o sayıdır.', c: [`${x} harfi ${p} kez${q ? `, ${y} harfi ${q} kez` : ''} çarpılıyor.`, `Kısa yazılış: ${d}.`] };
}],
['T25', 'Açık yazım', 'yazim', 'orta', 'secim', r => {
  const [x, y] = r.harf(2), k = r.tam(2, 15), iki = r.f() < .6, e = iki ? `${k}${x}${y}^2` : `${k}${x}^2`, d = iki ? `${k} · ${x} · ${y} · ${y}` : `${k} · ${x} · ${x}`;
  return { g: 'acik_yaz', i: [e], e, m: 'Bu terimin açık yazılışı hangisi?', d, pr: { e },
    y: [[iki ? `${k} · ${x} · ${y} · 2` : `${k} · ${x} · 2`, 'kuvvet', 'Kare almak 2 ile çarpmak değildir.'], [iki ? `${k} · ${x} · ${x} · ${y}` : `${k} · ${k} · ${x} · ${x}`, iki ? 'kuvvet' : 'parantez', iki ? `Kare yalnızca ${y} harfine aittir.` : `Kare yalnızca ${x} harfine aittir.`], [iki ? `${k} · ${k} · ${x} · ${y} · ${y}` : `${k} · ${x} · ${x} · ${x}`, 'kuvvet', 'Çarpan sayısını kontrol et.'], [iki ? `${k} · ${x} · ${x} · ${y} · ${y}` : `${k} + ${x} + ${x}`, iki ? 'parantez' : 'carp_topla', iki ? `${x} harfinin karesi alınmamış.` : 'Yan yana yazım toplama değil çarpmadır.']],
    ip: 'Kare hangi harfin üstündeyse yalnızca o iki kez yazılır.', c: [`Üs yalnızca hemen solundaki harfe aittir.`, `${e} = ${d}`] };
}],
['T26', 'Benzer terimleri toplama', 'benzer', 'orta zor', 'secim', (r, z) => {
  const [x, y] = r.harf(2), a = r.tam(2, 12), c = r.sifirsiz(-9, 9), b = r.sifirsiz(-15, 15), d2 = r.sifirsiz(-15, 15); if (a + c === 0 || b + d2 === 0) return null; const h2 = z === 'zor' ? y : '', e = T([[a, x], [b, h2], [c, x], [d2, h2]]), d = T([[a + c, x], [b + d2, h2]]);
  return { g: 'sadelestir', i: [e], e, m: 'En sade hâli hangisi?', d, pr: { e },
    y: [[S(a + b + c + d2, x + h2) || '0', 'benzer', 'Benzer olmayan terimler toplanamaz.'], [T([[a + c, x + '^2'], [b + d2, h2]]), 'kuvvet', 'Toplama yaparken kuvvet değişmez.'], [T([[a - c, x], [b + d2, h2]]), 'isaret', `${S(c, x)} teriminin işaretine dikkat et.`], [T([[a + c, x], [b - d2, h2]]), 'isaret', 'Son terimin işaretine dikkat et.']],
    ip: 'Benzer terimleri yan yana getir, katsayılarını topla.', c: [`${x} terimleri: ${T([[a, x], [c, x]])} = ${S(a + c, x)}`, `${h2 ? h2 + ' terimleri' : 'Sayılar'}: ${T([[b, h2], [d2, h2]])} = ${S(b + d2, h2)}`, `Sonuç: ${d}`] };
}],
['T27', 'Terim olmayan tane', 'terim', 'orta', 'secim', r => {
  const [x, y] = r.harf(2), a = r.tam(2, 12), b = -r.tam(2, 12), c = r.tam(1, 20), p = r.karistir([[a, x], [b, y], [c, '']]), e = T(p);
  return { g: 'terim_degil', i: [e], e, m: 'Hangisi bu ifadenin bir terimi değildir?', d: S(-b, y), pr: { e },
    y: p.map(q => [S(q[0], q[1]), 'terim', `${S(q[0], q[1])} bu ifadenin bir terimidir.`]),
    ip: 'Terimler işaretleriyle birlikte alınır.', c: [`Terimler: ${p.map(q => S(q[0], q[1])).join(', ')}.`, `${S(-b, y)} yok, çünkü terim ${S(b, y)}.`] };
}],
['T28', 'Kesirli katsayı', 'katsayi', 'zor', 'secim', r => {
  const h = r.harf(), q = r.tam(2, 12), p = r.sec([1, 1, 2, 3, 5]), b = r.sifirsiz(-20, 20); if (kok.Cebir.ebob(p, q) > 1 || p >= q) return null; const f = p === 1 ? h : p + h, e = `{${f}/${q}} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
  return { g: 'katsayi', i: [e], o: h, e, m: `${nin(h)} katsayısı kaç?`, d: `{${p}/${q}}`, pr: { p, q },
    y: [['' + q, 'kesir', `${h}, ${q} ile çarpılmıyor, ${q} sayısına bölünüyor.`], [p === 1 ? '1' : '' + p, 'kesir', 'Payda da katsayının parçasıdır.'], p === 1 ? [`{1/${q + 1}}`, 'kesir', 'Paydayı yeniden oku.'] : [`{${q}/${p}}`, 'kesir', 'Pay ile payda yer değiştirmiş.'], [kisa(b), 'katsayi_sabit', `${kisa(b)} sabit terimdir.`]],
    ip: `${q} sayısına bölmek, {1/${q}} ile çarpmaktır.`, c: [`{${f}/${q}} = {${p}/${q}} · ${h}`, `Katsayı {${p}/${q}} olur.`] };
}],
['T29', 'İki değişkenli değer', 'deger', 'zor', 'secim', r => {
  const [x, y] = r.harf(2), a = r.tam(2, 7), b = -r.tam(2, 7), n = r.tam(2, 8), k = r.sifirsiz(-6, 6), e = T([[a, x], [b, y]]), t = a * n + b * k;
  return { g: 'deger', i: [e], v: [n, k], o: x, e, m: `${x} = ${n} ve ${y} = ${kisa(k)} için ifadenin değeri kaç?`, d: kisa(t) || '0', sayi: 1, pr: { [x]: n, [y]: k },
    y: [[kisa(a * n - b * k) || '0', 'isaret', `${kisa(b)} · ${isle(k)} çarpımının işaretine bak.`], [kisa(a * k + b * n) || '0', 'yerine', 'Değerler harflere ters verilmiş.'], [kisa(a + n + b + k) || '0', 'carp_topla', 'Katsayı ile değer çarpılır.'], [kisa((a + b) * (n + k)) || '0', 'benzer', 'Farklı harfler birleştirilemez.'], [kisa(t - 1) || '0', 'islem', 'İşlemi yeniden kontrol et.']],
    ip: 'Her harfin yerine kendi değerini yaz.', c: [`${a} · ${n} = ${a * n}`, `${kisa(b)} · ${isle(k)} = ${kisa(b * k)}`, `${a * n} ${b * k < 0 ? '−' : '+'} ${Math.abs(b * k)} = ${kisa(t) || 0}`] };
}],
['T30', 'Cebirsel ifadeyi tanıma', 'degisken', 'kolay', 'secim', r => {
  const h = r.harf(), a = r.tam(1, 12), b = r.sifirsiz(-20, 20), d = T([[a, h], [b, '']]), n = () => r.tam(2, 12);
  return { g: 'cebirsel_ifade', i: [d], m: 'Hangisi cebirsel ifadedir?', d, metin: 1, pr: { d },
    y: [[`${n()} · ${n()} + ${n()}`, 'degisken', 'Bu işlemde harf yok, bir sayı ifadesidir.'], [`${n() + 12} − ${n()}`, 'degisken', 'Yalnızca sayılardan oluşuyor.'], [`(${n()} + ${n()}) · ${n()}`, 'degisken', 'Harf bulunmuyor.']],
    ip: 'Cebirsel ifadede en az bir harf ve işlem bulunur.', c: [`${d} ifadesinde ${h} değişkeni var.`, 'Diğerleri yalnızca sayılardan oluşur.'] };
}],
['T31', 'Harfli terimi seçme', 'terim', 'kolay', 'secim', r => {
  const h = r.harf(), a = r.tam(2, 15), b = r.tam(1, 30), e = r.f() < .5 ? T([[b, ''], [a, h]]) : T([[a, h], [b, '']]);
  return { g: 'harfli_terim', i: [e], e, m: 'İçinde harf bulunan terimi patlat!', d: S(a, h), pr: { a, b },
    y: [[h, 'katsayi_terim', 'Terim, katsayısıyla birlikte alınır.'], [kisa(a), 'katsayi_terim', 'Bu yalnızca katsayı.'], [kisa(b), 'katsayi_sabit', 'Bu sabit terim, harfi yok.']],
    ip: 'Terimi katsayısıyla birlikte al.', c: [`Terimler: ${S(a, h)} ve ${b}.`, `Harf taşıyan terim ${S(a, h)}.`] };
}]
]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
