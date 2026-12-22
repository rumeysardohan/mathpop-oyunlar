/* CEBİR PATLAT! - 4. Cebire Çevir şablonları (M.8.2.1.1 ve M.8.2.1.2)
   tip 'kur': öğrenci ifadeyi tanelerle kurar. bicim: 'serbest' (her eş değer yazım), 'acik' (açılım), 'carpan' (çarpım biçimi).
   y listesindeki ifadeler tanınan yanlışlardır; öğrenci tam bunu kurarsa özel açıklama gösterilir. */
(function (kok) {
'use strict';
const { ekle, N, S, T, nin, den } = kok.Ortak, { polYaz, oku } = kok.Cebir;
const ac = e => polYaz(oku(e).p);
const BOLU = { 2: 'yarısı', 3: 'üçte biri', 4: 'dörtte biri', 5: 'beşte biri', 6: 'altıda biri', 8: 'sekizde biri', 10: 'onda biri' }, IYE = { 2: 'yarısının', 3: 'üçte birinin', 4: 'dörtte birinin', 5: 'beşte birinin', 6: 'altıda birinin', 8: 'sekizde birinin', 10: 'onda birinin' };
const fe = b => b < 0 ? 'eksiği' : 'fazlası', fen = b => b < 0 ? 'eksiğinin' : 'fazlasının';
const isl = b => b < 0 ? '−' : '+';
const AD = ['Ece', 'Mert', 'Zeynep', 'Kerem', 'Elif', 'Arda', 'Defne', 'Emir', 'Nil', 'Yiğit', 'Asya', 'Deniz'];

ekle(2, { _: 1, C21: 2, C22: 2, C23: 2, C24: 2, C25: 2, C26: 2, C27: 2, C28: 2, C32: 2, C33: 2, C34: 2, C35: 2, C36: 2 }, [
['C01', 'Fazlası ve eksiği', 'sozel', 'kolay', 'kur', r => {
  const h = r.harf(), b = r.sifirsiz(-60, 60), d = T([[1, h], [b, '']]), n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${n} ${fe(b)}`, d, pr: { b }, y: [[S(b, h), 'carp_topla', `${n} ${fe(b)} ${b < 0 ? 'çıkarma' : 'toplama'} demektir, çarpma değil.`], [T([[1, h], [-b, '']]), 'isaret', b < 0 ? 'Eksiği denince çıkarırız.' : 'Fazlası denince toplarız.'], ...(b < 0 ? [[T([[n, ''], [-1, h]]), 'cikarma_sira', `Eksilen sayı ${h}, çıkan sayı ${n}.`]] : [])],
    ip: b < 0 ? 'Eksiği denince çıkarma yaparız.' : 'Fazlası denince toplama yaparız.', c: [`Başlangıç sayımız ${h}.`, `${n} ${fe(b)}: ${d}`] };
}],
['C02', 'Katı', 'sozel', 'kolay', 'kur', r => {
  const h = r.harf(), a = r.tam(2, 40), d = S(a, h);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${a} katı`, d, pr: { a }, y: [[T([[1, h], [a, '']]), 'carp_topla', 'Katı demek çarpma demektir, toplama değil.'], [h + '^' + 2, 'kuvvet', 'Katı ile kuvveti farklı şeylerdir.']], ip: 'Katı denince çarparız. Sayı harfin önüne yazılır.', c: [`${a} · ${h}`, `Kısa yazılışı: ${d}`] };
}],
['C03', 'Katının fazlası', 'sozel', 'kolay orta', 'kur', (r, z) => {
  const h = r.harf(), a = r.tam(2, z === 'kolay' ? 6 : 15), b = z === 'kolay' ? r.tam(1, 12) : r.sifirsiz(-30, 30), d = T([[a, h], [b, '']]), n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${a} katının ${n} ${fe(b)}`, d, pr: { a, b }, y: [[`${a}(${T([[1, h], [b, '']])})`, 'parantez', `Önce ${a} katı alınır, ${n} sayısı katlanmaz.`], [S(a + b, h) || '0', 'benzer', `${S(a, h)} ile ${n} benzer terim değildir, birleşmez.`], [T([[1, h], [a + b, '']]), 'carp_topla', 'Katı çarpma demektir.']],
    ip: `Önce ${nin(h)} ${a} katını yaz, sonra ${n} ${b < 0 ? 'çıkar' : 'ekle'}.`, c: [`${a} katı: ${S(a, h)}`, `${n} ${fe(b)}: ${d}`] };
}],
['C04', 'Fazlasının katı', 'sozel', 'orta', 'kur', r => {
  const h = r.harf(), a = r.tam(2, 12), b = r.sifirsiz(-15, 15), ic = T([[1, h], [b, '']]), d = `${a}(${ic})`, n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${n} ${fen(b)} ${a} katı`, d, pr: { a, b }, y: [[T([[a, h], [b, '']]), 'dagilma', `Toplamın tamamı ${a} ile çarpılmalı. Parantez kullan.`], [T([[1, h], [a * b, '']]), 'dagilma', `${h} de ${a} ile çarpılmalı.`]],
    ip: `Önce ${n} ${fe(b)}, sonra hepsinin ${a} katı. Parantez işine yarar.`, c: [`${n} ${fe(b)}: ${ic}`, `Tamamının ${a} katı: ${d}`, `Açık yazılışı da doğrudur: ${ac(d)}`], es: [ac(d)] };
}],
['C05', 'Sayıdan çıkarma', 'sozel', 'orta', 'kur', r => {
  const h = r.harf(), a = r.tam(1, 9), b = r.tam(10, 60), d = T([[b, ''], [-a, h]]), k = a === 1 ? h : `${nin(h)} ${a} katı`;
  return { g: 'sozel', i: [d], m: `${den(b)} ${k} çıkarılırsa`, d, pr: { a, b }, y: [[T([[a, h], [-b, '']]), 'cikarma_sira', `${b} sayısından çıkarıyoruz, o başta olmalı.`], [T([[b, ''], [a, h]]), 'isaret', 'Çıkarma işlemi isteniyor.']],
    ip: 'Hangi sayıdan çıkarıldığına dikkat et. Sıra önemlidir.', c: [`Eksilen: ${b}`, `Çıkan: ${S(a, h)}`, `İfade: ${d}`] };
}],
['C06', 'Bölümün fazlası', 'sozel', 'orta', 'kur', r => {
  const h = r.harf(), q = r.sec([2, 3, 4, 5, 6, 8, 10]), b = r.sifirsiz(-20, 20), n = Math.abs(b), d = `{${h}/${q}} ${isl(b)} ${n}`;
  return { g: 'sozel', i: [d], m: `${nin(h)} ${IYE[q]} ${n} ${fe(b)}`, d, pr: { q, b }, bolme: 1, y: [[`{${h} ${isl(b)} ${n}/${q}}`, 'parantez', `Önce ${h} bölünür. ${n} sayısı bölünmez.`], [`${q}${h} ${isl(b)} ${n}`, 'islem', `${nin(h)} ${BOLU[q]} bulunurken bölme yapılır.`]],
    ip: `${nin(h)} ${BOLU[q]} için ${h} ÷ ${q} yaz.`, c: [`${nin(h)} ${BOLU[q]}: {${h}/${q}}`, `${n} ${fe(b)}: ${d}`] };
}],
['C07', 'Fazlasının bölümü', 'sozel', 'zor', 'kur', r => {
  const h = r.harf(), q = r.sec([2, 3, 4, 5, 6, 8, 10]), b = r.sifirsiz(-20, 20), n = Math.abs(b), d = `{${h} ${isl(b)} ${n}/${q}}`;
  return { g: 'sozel', i: [d], m: `${nin(h)} ${n} ${fen(b)} ${BOLU[q]}`, d, pr: { q, b }, bolme: 1, y: [[`${h} ${isl(b)} {${n}/${q}}`, 'parantez', 'Toplamın tamamı bölünmeli. Parantez kullan.'], [`{${h}/${q}} ${isl(b)} ${n}`, 'parantez', `Önce ${n} ${fe(b)} alınır, sonra tamamı bölünür.`]],
    ip: `Önce ${T([[1, h], [b, '']])} yaz, parantez içine al, sonra ${q} sayısına böl.`, c: [`${n} ${fe(b)}: ${T([[1, h], [b, '']])}`, `Tamamının ${BOLU[q]}: ${d}`] };
}],
['C08', 'Karesinin katı', 'sozel', 'orta', 'kur', r => {
  const h = r.harf(), a = r.tam(2, 15), b = r.tam(-9, 9), d = T([[a, h + '^2'], [b, '']]), n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} karesinin ${a} katı${b ? `nın ${n} ${fe(b)}` : ''}`, d, pr: { a, b }, y: [[`(${a}${h})^2${b ? ` ${isl(b)} ${n}` : ''}`, 'parantez', `Kare yalnızca ${h} için. ${a} sayısının karesi alınmaz.`], [T([[2 * a, h], [b, '']]), 'kuvvet', 'Karesi demek 2 ile çarpmak değildir.']],
    ip: `Önce ${nin(h)} karesini yaz, sonra ${a} ile çarp.`, c: [`Karesi: ${h}^2`, `${a} katı: ${a}${h}^2`, ...(b ? [`${n} ${fe(b)}: ${d}`] : [])] };
}],
['C09', 'Katının karesi', 'sozel', 'zor', 'kur', r => {
  const h = r.harf(), a = r.tam(2, 12), b = r.tam(-12, 12), d = `(${S(a, h)})^2${b ? ` ${isl(b)} ${Math.abs(b)}` : ''}`, n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${a} katının karesi${b ? `nin ${n} ${fe(b)}` : ''}`, d, pr: { a, b }, y: [[T([[a, h + '^2'], [b, '']]), 'parantez', `${a} sayısının da karesi alınmalı. Parantez kullan.`], [T([[2 * a, h], [b, '']]), 'kuvvet', 'Karesi demek kendisiyle çarpmak demektir.']],
    ip: `Önce ${S(a, h)} yaz, tamamını parantez içine alıp karesini al.`, c: [`${a} katı: ${S(a, h)}`, `Karesi: (${S(a, h)})^2 = ${a * a}${h}^2`, ...(b ? [`${n} ${fe(b)}: ${d}`] : [])], es: [ac(d)] };
}],
['C10', 'İki sayının toplamının katı', 'sozel', 'orta', 'kur', r => {
  const [x, y] = r.harf(2), a = r.tam(2, 20), i = r.isaret(), c = r.f() < .5 ? 0 : r.sifirsiz(-15, 15), ic = T([[1, x], [i, y]]), n = Math.abs(c), d = `${a}(${ic})${c ? ` ${isl(c)} ${n}` : ''}`;
  return { g: 'sozel', i: [d], m: `${x} ile ${nin(y)} ${i < 0 ? 'farkının' : 'toplamının'} ${a} katı${c ? `nın ${n} ${fe(c)}` : ''}`, d, pr: { a, c }, y: [[T([[a, x], [i, y], [c, '']]), 'dagilma', `${y} de ${a} ile çarpılmalı.`], [T([[1, x], [a * i, y], [c, '']]), 'dagilma', `${x} de ${a} ile çarpılmalı.`]],
    ip: `${i < 0 ? 'Farkın' : 'Toplamın'} tamamını parantez içine al.`, c: [`${i < 0 ? 'Fark' : 'Toplam'}: ${ic}`, `${a} katı: ${a}(${ic})`, ...(c ? [`${n} ${fe(c)}: ${d}`] : [])], es: [ac(d)] };
}],
['C11', 'Karelerin toplamı', 'sozel', 'zor', 'kur', r => {
  const [x, y] = r.harf(2), a = r.tam(1, 9), b = r.sifirsiz(-9, 9), d = T([[a, x + '^2'], [b, y + '^2']]), kat = (k, h) => k === 1 ? `${nin(h)} karesi` : `${nin(h)} karesinin ${k} katı`, n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${kat(a, x)} ile ${kat(n, y)}${n === 1 ? 'nin' : 'nın'} ${b > 0 ? 'toplamı' : 'farkı'}`, d, pr: { a, b }, y: [[`(${T([[a, x], [b, y]])})^2`, 'ozdeslik', 'Kareler ayrı ayrı alınır, sonra işlem yapılır.'], [T([[2 * a, x], [2 * b, y]]), 'kuvvet', 'Karesi 2 katı demek değildir.']],
    ip: 'Her harfin karesini ayrı yaz.', c: [`Birinci terim: ${S(a, x + '^2')}`, `İkinci terim: ${S(n, y + '^2')}`, `Sonuç: ${d}`] };
}],
['C12', 'Toplamın karesi', 'sozel', 'zor', 'kur', r => {
  const h = r.harf(), a = r.tam(1, 6), b = r.sifirsiz(-12, 12), ic = T([[a, h], [b, '']]), d = `(${ic})^2`, n = Math.abs(b);
  return { g: 'sozel', i: [d], m: `${nin(h)} ${a > 1 ? `${a} katının ` : ''}${n} ${fen(b)} karesi`, d, pr: { a, b }, y: [[T([[a * a, h + '^2'], [b * b, '']]), 'orta_terim', 'Toplamın karesi, karelerin toplamına eşit değildir.'], [T([[a, h], [b < 0 ? -b * b : b * b, '']]), 'parantez', 'Karenin içine ifadenin tamamı girmeli.'], [T([[a * a, h + '^2'], [-b * b, '']]), 'ozdeslik', 'Bu iki kare farkıdır, karesi değildir.']],
    ip: `Önce ${ic} ifadesini parantez içine al, sonra ^2 tanesini koy.`.replace('^2', 'kare'), c: [`Parantezin içi: ${ic}`, `Karesi: ${d}`, `Açılımı da doğrudur: ${ac(d)}`], es: [ac(d)] };
}],
['C13', 'Alışveriş problemi', 'problem', 'kolay orta', 'kur', (r, z) => {
  const h = r.harf(1, 'xyabkm'), a = r.tam(2, z === 'kolay' ? 6 : 12), b = r.tam(z === 'kolay' ? 2 : 5, z === 'kolay' ? 20 : 60), k = r.tam(0, 5), d = T([[a, h], [b, '']]);
  const m = [`Tanesi ${h} TL olan ${a} sinema bileti ve ${b} TL’lik bir su kaç TL tutar?`, `Kilosu ${h} TL olan elmadan ${a} kg ve ${b} TL’lik ekmek alan kişi kaç TL öder?`, `Taksi açılışta ${b} TL yazıyor, her kilometrede ${h} TL ekliyor. ${a} km için kaç TL ödenir?`, `Kumbarasında ${b} TL olan ${r.sec(AD)} her hafta ${h} TL atıyor. ${a} hafta sonra kaç TL’si olur?`, `Tanesi ${h} TL olan ${a} defter ve ${b} TL’lik bir kalem kutusu kaç TL tutar?`, `Her kutuda ${h} mısır var. ${a} kutu ve açıkta ${b} mısır varsa toplam kaç mısır vardır?`][k];
  return { g: 'problem_topla', i: [d], v: [k], m, d, birim: k === 5 ? 'mısır' : 'TL', pr: { a, b }, y: [[`${a}(${h} + ${b})`, 'parantez', `${b} yalnızca bir kez eklenir, ${a} ile çarpılmaz.`], [T([[1, h], [a + b, '']]), 'carp_topla', `${a} tanesinin her biri ${h}, çarpma yapmalısın.`], [S(a + b, h), 'benzer', 'Harfli terim ile sayı birleşmez.']],
    ip: `Önce ${a} kez tekrar eden kısmı çarpma olarak yaz.`, c: [`Tekrar eden kısım: ${a} · ${h} = ${S(a, h)}`, `Bir kez eklenen kısım: ${b}`, `Toplam: ${d}`] };
}],
['C14', 'Kalan problemi', 'problem', 'orta', 'kur', r => {
  const h = r.harf(1, 'xyabtk'), a = r.tam(2, 12), k = r.tam(0, 4), b = k === 0 ? r.tam(8, 40) * 10 : k === 3 ? r.tam(10, 30) * 10 : r.tam(5, 40) * 10, ad = r.sec(AD), d = T([[b, ''], [-a, h]]);
  const m = [`Kitap ${b} sayfa. ${ad} günde ${h} sayfa okuyor. ${a} gün sonra kaç sayfa kalır?`, `${ad} ${b} TL ile tanesi ${h} TL olan ${a} kitap aldı. Kaç TL’si kaldı?`, `Depoda ${b} litre su var. Her saat ${h} litre akıyor. ${a} saat sonra kaç litre kalır?`, `Salonda ${b} koltuk var. Her birinde ${h} kişi olan ${a} grup oturdu. Kaç koltuk boş kaldı?`, `${b} cm’lik kurdeleden ${h} cm’lik ${a} parça kesildi. Kaç cm kaldı?`][k];
  return { g: 'problem_kalan', i: [d], v: [k], m, d, birim: ['sayfa', 'TL', 'litre', 'koltuk', 'cm'][k], pr: { a, b }, y: [[T([[a, h], [-b, '']]), 'cikarma_sira', 'Kalan için bütünden çıkarırız. Bütün başta olmalı.'], [`${a}(${b} − ${h})`, 'parantez', `${b} yalnızca bir kez vardır.`], [T([[b - a, ''], [-1, h]]), 'carp_topla', `${a} kez tekrar eden kısım için çarpma gerekir.`]],
    ip: 'Önce harcanan ya da kullanılan kısmı yaz, sonra bütünden çıkar.', c: [`Kullanılan: ${a} · ${h} = ${S(a, h)}`, `Bütün: ${b}`, `Kalan: ${d}`] };
}],
['C15', 'Paylaşma problemi', 'problem', 'kolay', 'kur', r => {
  const h = r.harf(1, 'xyabkm'), a = r.tam(2, 24), k = r.tam(0, 4), d = `{${h}/${a}}`;
  const m = [`${a} arkadaş ${h} TL’yi eşit paylaşıyor. Kişi başı kaç TL düşer?`, `${h} cm’lik ip ${a} eş parçaya bölünüyor. Bir parça kaç cm olur?`, `${h} kg un ${a} torbaya eşit dolduruluyor. Bir torbada kaç kg un olur?`, `${h} sayfalık kitap ${a} günde eşit miktarda okunuyor. Günde kaç sayfa okunur?`, `${h} mısır ${a} kovaya eşit paylaştırılıyor. Bir kovada kaç mısır olur?`][k];
  return { g: 'problem_paylas', i: [d], v: [k], m, d, birim: ['TL', 'cm', 'kg', 'sayfa', 'mısır'][k], pr: { a }, bolme: 1, y: [[S(a, h), 'islem', 'Eşit paylaşmak bölmek demektir.'], [T([[1, h], [-a, '']]), 'islem', 'Çıkarma değil, bölme yapmalısın.']],
    ip: 'Eşit paylaşmak bölmektir. ÷ tanesini kullan.', c: [`Bütün: ${h}`, `${a} eş parçaya bölünür: ${d}`] };
}],
['C16', 'Değişim problemi', 'problem', 'orta', 'kur', r => {
  const [x, y] = r.harf(2, 'xyabkmn'), a = r.tam(2, 25), k = r.tam(0, 3), ters = r.f() < .5, d = ters ? T([[1, x], [1, y], [-a, '']]) : T([[1, x], [-a, ''], [1, y]]);
  const m = [`Otobüste ${x} yolcu vardı. ${ters ? `${y} kişi bindi, ${a} kişi indi` : `${a} kişi indi, ${y} kişi bindi`}. Şimdi kaç yolcu var?`, `Kasada ${x} TL vardı. ${ters ? `${y} TL girdi, ${a} TL çıktı` : `${a} TL çıktı, ${y} TL girdi`}. Kasada kaç TL oldu?`, `Kovada ${x} mısır vardı. ${ters ? `${y} mısır eklendi, ${a} mısır yendi` : `${a} mısır yendi, ${y} mısır eklendi`}. Kovada kaç mısır var?`, `Rafta ${x} kitap vardı. ${ters ? `${y} kitap geldi, ${a} kitap gitti` : `${a} kitap gitti, ${y} kitap geldi`}. Rafta kaç kitap oldu?`][k];
  return { g: 'problem_degisim', i: [d], v: [k], m, d, birim: ['yolcu', 'TL', 'mısır', 'kitap'][k], pr: { a }, y: [[T([[1, x], [a, ''], [-1, y]]), 'isaret', 'Azalan çıkarılır, artan eklenir. İşaretler ters olmuş.'], [T([[1, x], [-a, ''], [-1, y]]), 'isaret', 'Gelen miktar eklenmelidir.']],
    ip: 'Artanı ekle, azalanı çıkar.', c: [`Başlangıç: ${x}`, `Artış: +${y}, azalış: −${a}`, `Sonuç: ${d}`] };
}],
['C17', 'Yaş problemi', 'problem', 'orta zor', 'kur', (r, z) => {
  const h = r.harf(1, 'xyabk'), a = r.tam(2, 9), b = r.tam(2, 12), ad = r.sec(AD), zr = z === 'zor', d = zr ? T([[2, h], [a + 2 * b, '']]) : T([[1, h], [a + b, '']]);
  return { g: zr ? 'yas_toplam' : 'yas_tek', i: [d], v: zr ? [a, b] : [a, b], m: `${ad} ${h} yaşında. Ablası ondan ${a} yaş büyük. ${b} yıl sonra ${zr ? 'ikisinin yaşları toplamı kaç olur' : 'ablası kaç yaşında olur'}?`, d, pr: { a, b },
    y: zr ? [[T([[2, h], [a + b, '']]), 'islem', `${b} yıl ikisi için de geçer.`], [T([[1, h], [a + 2 * b, '']]), 'terim', 'İki kişinin yaşını toplamalısın.']] : [[T([[1, h], [b, '']]), 'islem', `Abla ${a} yaş daha büyük, onu da ekle.`], [T([[1, h], [a - b, '']]), 'isaret', 'Yıllar geçince yaş artar.']],
    ip: `Ablanın şimdiki yaşı ${h} + ${a}. Üstüne ${b} yıl ekle.`, c: [`Ablanın şimdiki yaşı: ${h} + ${a}`, `${b} yıl sonra: ${h} + ${a} + ${b} = ${h} + ${a + b}`, ...(zr ? [`${ad} o zaman ${h} + ${b} yaşında.`, `Toplam: ${d}`] : [])], es: zr ? [`(${h} + ${b}) + (${h} + ${a} + ${b})`] : [`${h} + ${a} + ${b}`] };
}],
['C18', 'İki ürünlü problem', 'problem', 'kolay orta', 'kur', (r, z) => {
  const [x, y] = r.harf(2, 'xyabkm'), u = z === 'kolay' ? 6 : 15, a = r.tam(2, u), b = r.tam(2, u), k = r.tam(0, 3), d = T([[a, x], [b, y]]);
  const m = [`Kalem ${x} TL, defter ${y} TL. ${a} kalem ve ${b} defter kaç TL tutar?`, `Küçük mısır ${x} TL, büyük mısır ${y} TL. ${a} küçük ve ${b} büyük mısır kaç TL tutar?`, `Öğrenci bileti ${x} TL, tam bilet ${y} TL. ${a} öğrenci ve ${b} tam bilet kaç TL eder?`, `Küçük kutuda ${x}, büyük kutuda ${y} bilye var. ${a} küçük ve ${b} büyük kutuda kaç bilye vardır?`][k];
  return { g: 'problem_iki', i: [d], v: [k], m, d, birim: k === 3 ? 'bilye' : 'TL', pr: { a, b }, y: [[`${a + b}${x}${y}`, 'benzer', 'Farklı harfler birleştirilemez.'], [T([[b, x], [a, y]]), 'yerine', 'Sayılar ürünlere ters verilmiş.'], [`${a + b}(${x} + ${y})`, 'dagilma', 'Her üründen farklı sayıda var, ayrı ayrı çarp.']],
    ip: 'Her ürünün tutarını ayrı yaz, sonra topla.', c: [`Birinci ürün: ${S(a, x)}`, `İkinci ürün: ${S(b, y)}`, `Toplam: ${d}`] };
}],
['C19', 'Cebirden söze', 'sozel', 'orta', 'secim', r => {
  const h = r.harf(), a = r.tam(2, 12), b = r.sifirsiz(-15, 15), n = Math.abs(b), pr_ = r.f() < .5, e = pr_ ? `${a}(${T([[1, h], [b, '']])})` : T([[a, h], [b, '']]), A = `${nin(h)} ${a} katının ${n} ${fe(b)}`, B = `${nin(h)} ${n} ${fen(b)} ${a} katı`, ters = `${nin(h)} ${a} katının ${n} ${fe(-b)}`;
  return { g: 'soze_cevir', i: [e], e, m: 'Bu ifadenin sözel karşılığı hangisi?', d: pr_ ? B : A, metin: 1, pr: { a, b },
    y: [[pr_ ? A : B, 'parantez', pr_ ? 'Parantez var, önce içindeki işlem yapılır.' : 'Parantez yok, önce çarpma yapılır.'], [ters, 'isaret', b < 0 ? 'Eksi işareti eksiği anlamına gelir.' : 'Artı işareti fazlası anlamına gelir.'], [`${nin(h)} ${n} katının ${a} ${fe(b)}`, 'katsayi_sabit', 'Katsayı ile sabit terim yer değiştirmiş.'], [`${nin(h)} ${a} ${fen(b)} ${n} katı`, 'katsayi_sabit', 'Sayılar yer değiştirmiş.']],
    ip: pr_ ? 'Önce parantezin içini oku.' : 'Önce çarpmayı oku, sonra toplama ya da çıkarmayı.', c: pr_ ? [`Parantezin içi: ${nin(h)} ${n} ${fe(b)}`, `Tamamının ${a} katı.`] : [`${S(a, h)}: ${nin(h)} ${a} katı`, `Sonra ${n} ${fe(b)}.`] };
}],
['C20', 'Kareli ifadeden söze', 'sozel', 'zor', 'secim', r => {
  const h = r.harf(), a = r.tam(2, 15), t = r.tam(0, 3), e = [`${a}${h}^2`, `(${a}${h})^2`, `(${h} + ${a})^2`, `${h}^2 + ${a}`][t], L = [`${nin(h)} karesinin ${a} katı`, `${nin(h)} ${a} katının karesi`, `${nin(h)} ${a} fazlasının karesi`, `${nin(h)} karesinin ${a} fazlası`];
  const Y = [['parantez', `Kare yalnızca ${h} harfinin üstünde.`], ['parantez', 'Kare parantezin tamamına ait.'], ['parantez', 'Önce toplama, sonra kare alınmış.'], ['parantez', `Kare yalnızca ${h} için, ${a} sonra eklenmiş.`]][t];
  return { g: 'soze_cevir', i: [e], e, m: 'Bu ifadenin sözel karşılığı hangisi?', d: L[t], metin: 1, pr: { a, t }, y: L.map(q => [q, Y[0], Y[1]]).filter((_, i) => i !== t), ip: 'Kare neyin üstünde? Önce onu bul.', c: [Y[1], `${e}: ${L[t]}`] };
}],
['C21', 'Dağılma özelliği', 'dagilma', 'orta', 'kur', r => {
  const h = r.harf(), a = r.tam(2, 9), b = r.tam(1, 6), c = r.sifirsiz(-12, 12), e = `${a}(${T([[b, h], [c, '']])})`, d = T([[a * b, h], [a * c, '']]);
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap, parantezsiz yaz.', d, bicim: 'acik', pr: { a, b, c }, y: [[T([[a * b, h], [c, '']]), 'dagilma', `${a}, parantez içindeki ikinci terimle de çarpılmalı.`], [T([[a + b, h], [a + c, '']]), 'carp_topla', 'Parantezin önündeki sayı ile çarpma yapılır.'], [T([[a * b, h], [-a * c, '']]), 'isaret', 'İkinci terimin işaretini koru.']],
    ip: `${a} sayısını parantez içindeki her terimle çarp.`, c: [`${a} · ${S(b, h)} = ${S(a * b, h)}`, `${a} · ${N(c)} = ${S(a * c)}`, `Sonuç: ${d}`], mo: c > 0 && c < 13 ? { t: 'alan', ust: [S(b, h), S(c)], sol: ['' + a] } : null };
}],
['C22', 'Negatif sayıyla dağılma', 'dagilma', 'zor', 'kur', r => {
  const h = r.harf(), a = -r.tam(1, 9), b = r.tam(1, 6), c = r.sifirsiz(-12, 12), e = `${a === -1 ? '−' : S(a)}(${T([[b, h], [c, '']])})`, d = T([[a * b, h], [a * c, '']]);
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap, parantezsiz yaz.', d, bicim: 'acik', pr: { a, b, c }, y: [[T([[a * b, h], [-a * c, '']]), 'eksi_dagilma', 'Eksi işareti ikinci terimle de çarpılır.'], [T([[a * b, h], [c, '']]), 'dagilma', 'İkinci terimi de çarpmalısın.'], [T([[-a * b, h], [-a * c, '']]), 'isaret', 'Çarpan negatif, işaretler değişmeli.']],
    ip: 'Eksi ile çarpınca parantezdeki her terimin işareti değişir.', c: [`${N(a)} · ${S(b, h)} = ${S(a * b, h)}`, `${N(a)} · ${N(c)} = ${S(a * c)}`, `Sonuç: ${d}`] };
}],
['C23', 'Tek terimlilerin çarpımı', 'carpim', 'orta', 'kur', r => {
  const [x, y] = r.harf(2), a = r.sifirsiz(-9, 9), b = r.sifirsiz(-9, 9), iki = r.f() < .5; if (Math.abs(a) < 2 || Math.abs(b) < 2) return null; const e = `(${S(a, x)}) · (${S(b, iki ? y : x)})`, d = S(a * b, iki ? x + y : x + '^2');
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap.', d, bicim: 'acik', pr: { a, b }, y: [[S(a * b, iki ? x : x), 'kuvvet', iki ? `${y} harfi de çarpımda kalmalı.` : `${x} · ${x} = ${x}^2 olur.`], [S(a + b, iki ? x + y : x + '^2'), 'carp_topla', 'Katsayılar toplanmaz, çarpılır.'], [S(-a * b, iki ? x + y : x + '^2'), 'isaret', 'İki sayının işaretine göre çarpımın işaretini bul.']],
    ip: 'Katsayıları kendi arasında, harfleri kendi arasında çarp.', c: [`Katsayılar: ${N(a)} · ${N(b)} = ${S(a * b)}`, `Harfler: ${x} · ${iki ? y : x} = ${iki ? x + y : x + '^2'}`, `Sonuç: ${d}`] };
}],
['C24', 'Tek terimle ifadenin çarpımı', 'carpim', 'orta zor', 'kur', (r, z) => {
  const h = r.harf(), a = z === 'zor' ? r.sifirsiz(-6, 6) : r.tam(1, 6), b = r.tam(1, 6), c = r.sifirsiz(-12, 12), e = `${S(a, h)}(${T([[b, h], [c, '']])})`, d = T([[a * b, h + '^2'], [a * c, h]]);
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap, parantezsiz yaz.', d, bicim: 'acik', pr: { a, b, c }, y: [[T([[a * b, h + '^2'], [c, '']]), 'dagilma', `${S(a, h)} ikinci terimle de çarpılmalı.`], [T([[a * b, h], [a * c, h]]), 'kuvvet', `${h} · ${h} = ${h}^2 olur.`], [T([[a * b, h + '^2'], [a * c, '']]), 'kuvvet', `İkinci çarpımda ${h} harfi kalmalı.`], [T([[a * b, h + '^2'], [-a * c, h]]), 'isaret', 'İkinci terimin işaretini kontrol et.']],
    ip: `${S(a, h)} terimini parantez içindeki iki terimle de çarp.`, c: [`${S(a, h)} · ${S(b, h)} = ${S(a * b, h + '^2')}`, `${S(a, h)} · ${N(c)} = ${S(a * c, h)}`, `Sonuç: ${d}`], mo: a > 0 && c > 0 ? { t: 'alan', ust: [S(b, h), S(c)], sol: [S(a, h)] } : null };
}],
['C25', 'İki ifadenin çarpımı', 'carpim', 'zor', 'kur', r => {
  const h = r.harf(), a = r.sifirsiz(-9, 9), b = r.sifirsiz(-9, 9); if (a === -b || a === b) return null; const e = `(${T([[1, h], [a, '']])})(${T([[1, h], [b, '']])})`, d = T([[1, h + '^2'], [a + b, h], [a * b, '']]);
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap, benzer terimleri birleştir.', d, bicim: 'acik', pr: { a, b }, y: [[T([[1, h + '^2'], [a * b, '']]), 'orta_terim', 'Çapraz çarpımları unutma. Dört çarpım yapılır.'], [T([[1, h + '^2'], [a * b, h], [a + b, '']]), 'islem', 'Orta terimde toplam, sonda çarpım olur.'], [T([[1, h + '^2'], [a + b, h], [-a * b, '']]), 'isaret', 'Sabit terimin işaretini kontrol et.'], [T([[2, h], [a + b, '']]), 'carp_topla', 'Parantezler toplanmıyor, çarpılıyor.']],
    ip: 'Birinci parantezdeki her terimi ikinci parantezdeki her terimle çarp.', c: [`${h} · ${h} = ${h}^2`, `${h} · ${N(b)} = ${S(b, h)} ve ${N(a)} · ${h} = ${S(a, h)}`, `${N(a)} · ${N(b)} = ${S(a * b)}`, `Birleştir: ${d}`], mo: a > 0 && b > 0 ? { t: 'alan', ust: [h, S(b)], sol: [h, S(a)] } : null };
}],
['C26', 'Katsayılı ifadelerin çarpımı', 'carpim', 'zor', 'kur', r => {
  const h = r.harf(), k = r.tam(2, 5), a = r.sifirsiz(-7, 7), b = r.sifirsiz(-7, 7), o = k * b + a; if (!o) return null; const e = `(${T([[k, h], [a, '']])})(${T([[1, h], [b, '']])})`, d = T([[k, h + '^2'], [o, h], [a * b, '']]);
  return { g: 'acilim', i: [e], e, m: 'Çarpımı yap, benzer terimleri birleştir.', d, bicim: 'acik', pr: { k, a, b }, y: [[T([[k, h + '^2'], [a * b, '']]), 'orta_terim', 'Çapraz çarpımlar eksik.'], [T([[k, h + '^2'], [a + b, h], [a * b, '']]), 'dagilma', `${S(k, h)} ile ${S(b)} çarpımı ${S(k * b, h)} eder.`], [T([[k, h + '^2'], [o, h], [-a * b, '']]), 'isaret', 'Sabit terimin işaretini kontrol et.']],
    ip: 'Dört çarpım yap, sonra benzer terimleri topla.', c: [`${S(k, h)} · ${h} = ${S(k, h + '^2')}`, `${S(k, h)} · ${N(b)} = ${S(k * b, h)} ve ${N(a)} · ${h} = ${S(a, h)}`, `${N(a)} · ${N(b)} = ${S(a * b)}`, `Birleştir: ${d}`], mo: a > 0 && b > 0 ? { t: 'alan', ust: [h, S(b)], sol: [S(k, h), S(a)] } : null };
}],
['C27', 'Dikdörtgenin alanı', 'alan', 'orta', 'kur', r => {
  const h = r.harf(1, 'xyab'), k = r.tam(1, 5), a = r.tam(1, 15), en = T([[1, h], [a, '']]), boy = S(k, h), d = `${boy}(${en})`, A = ac(d);
  return { g: 'alan_dikdortgen', i: [d], m: 'Dikdörtgenin alanını veren ifadeyi kur.', d: A, birim: 'cm^2', pr: { k, a }, y: [[T([[2 * k + 2, h], [2 * a, '']]), 'alan_cevre', 'Bu çevredir. Alan için kenarlar çarpılır.'], [T([[k, h + '^2'], [a, '']]), 'dagilma', `${boy}, ${a} ile de çarpılmalı.`], [T([[k + 1, h], [a, '']]), 'carp_topla', 'Kenarlar toplanmaz, çarpılır.']],
    ip: 'Alan, kısa kenar ile uzun kenarın çarpımıdır.', c: [`Alan = ${boy} · (${en})`, `= ${A}`], es: [d], mo: { t: 'alan', ust: [h, '' + a], sol: [boy], bos: 1 }, moSoru: 1 };
}],
['C28', 'İki parçalı kenarların alanı', 'alan', 'zor', 'kur', r => {
  const h = r.harf(1, 'xyab'), a = r.tam(1, 9), b = r.tam(1, 9), d = `(${h} + ${a})(${h} + ${b})`, A = ac(d);
  return { g: 'alan_iki', i: [d], m: 'Bütün şeklin alanını veren ifadeyi kur.', d: A, birim: 'cm^2', pr: { a, b }, y: [[T([[1, h + '^2'], [a * b, '']]), 'orta_terim', 'İki dikdörtgen parçayı da eklemelisin.'], [T([[4, h], [2 * (a + b), '']]), 'alan_cevre', 'Bu çevredir. Alanı soruyoruz.'], [T([[1, h + '^2'], [a + b, h], [a + b, '']]), 'islem', `Küçük parçanın alanı ${a} · ${b} olmalı.`]],
    ip: 'Dört parçanın alanını ayrı ayrı bul, sonra topla.', c: [`Parçalar: ${h}^2, ${S(b, h)}, ${S(a, h)}, ${a * b}`, `Toplam: ${A}`, `Çarpım biçimi: ${d}`], es: [d], mo: { t: 'alan', ust: [h, '' + b], sol: [h, '' + a], bos: 1 }, moSoru: 1 };
}],
['C29', 'Karenin çevresi', 'alan', 'orta', 'kur', r => {
  const h = r.harf(1, 'xyab'), k = r.tam(1, 6), a = r.sifirsiz(-9, 12), ken = T([[k, h], [a, '']]), d = `4(${ken})`;
  return { g: 'cevre_kare', i: [d], m: `Bir kenarı ${ken} cm olan karenin çevresi`, d, birim: 'cm', pr: { k, a }, y: [[T([[4 * k, h], [a, '']]), 'dagilma', `Dört kenarın her birinde ${S(a)} var.`], [`(${ken})^2`, 'alan_cevre', 'Bu alandır. Çevre dört kenarın toplamıdır.'], [T([[2 * k, h], [2 * a, '']]), 'islem', 'Karenin dört kenarı vardır.']],
    ip: 'Çevre, dört eş kenarın toplamıdır.', c: [`Çevre = 4 · (${ken})`, `= ${ac(d)}`], es: [ac(d)], mo: { t: 'kenar', en: ken, boy: ken, kare: 1 }, moSoru: 1 };
}],
['C30', 'Dikdörtgenin çevresi', 'alan', 'orta zor', 'kur', (r, z) => {
  const h = r.harf(1, 'xyab'), k = r.tam(1, z === 'zor' ? 6 : 3), a = r.tam(1, 12), m = r.tam(1, 3), b = z === 'zor' ? r.sifirsiz(-5, 9) : 0, en = T([[k, h], [a, '']]), boy = T([[m, h], [b, '']]); const d = `2(${T([[k + m, h], [a + b, '']])})`, A = ac(d);
  return { g: 'cevre_dik', i: [en, boy], m: 'Dikdörtgenin çevresini veren ifadeyi kur.', d: A, birim: 'cm', pr: { k, a, m, b }, y: [[T([[k + m, h], [a + b, '']]), 'islem', 'Bu iki kenarın toplamı. Çevrede her kenar iki kez var.'], [`(${en})(${boy})`, 'alan_cevre', 'Bu alandır. Çevre kenarların toplamıdır.'], [T([[2 * (k + m), h], [a + b, '']]), 'dagilma', 'Sabit terimler de iki kez alınmalı.']],
    ip: 'Bir uzun ile bir kısa kenarı topla, 2 katını al.', c: [`${en} + ${boy} = ${T([[k + m, h], [a + b, '']])}`, `2 katı: ${A}`], es: [`2(${en}) + 2(${boy})`], mo: { t: 'kenar', en, boy }, moSoru: 1 };
}],
['C31', 'Cebir karolarını okuma', 'alan', 'kolay orta', 'kur', (r, z) => {
  const h = r.harf(1, 'xy'), k = z === 'kolay', a = k ? r.tam(0, 2) : r.tam(1, 4), b = r.tam(1, k ? 6 : 9), c = r.tam(k ? 1 : 0, k ? 9 : 12), d = T([[a, h + '^2'], [b, h], [c, '']]); if (!a && !c) return null;
  return { g: 'karo_oku', i: [d], m: 'Karoların gösterdiği ifadeyi kur.', d, pr: { a, b, c }, y: [[T([[a + b, h], [c, '']]), 'kuvvet', `Büyük kare ${h}^2, dikdörtgen ${h} değerindedir.`], [T([[b, h + '^2'], [a, h], [c, '']]), 'kuvvet', 'Büyük kare ile dikdörtgeni karıştırdın.'], [S(a + b + c, h), 'benzer', 'Farklı karolar tek terimde birleşmez.']],
    ip: `Büyük kare ${h}^2, dikdörtgen ${h}, küçük kare 1 demektir.`, c: [a ? `${a} büyük kare: ${S(a, h + '^2')}` : 'Büyük kare yok.', `${b} dikdörtgen: ${S(b, h)}`, c ? `${c} küçük kare: ${c}` : 'Küçük kare yok.', `İfade: ${d}`], mo: { t: 'karo', h, x2: a, x: b, bir: c }, moSoru: 1 };
}],
['C32', 'Karo dikdörtgeninin kenarları', 'alan', 'zor', 'kur', r => {
  const h = r.harf(1, 'xy'), a = r.tam(1, 5), b = r.tam(1, 5), d = `(${h} + ${a})(${h} + ${b})`;
  return { g: 'karo_dikdortgen', i: [d], m: 'Alanı, iki kenarın çarpımı olarak yaz.', d: a === b ? `(${h} + ${a})^2` : d, bicim: 'carpan', pr: { a, b }, y: [[`(${h} + ${a}) + (${h} + ${b})`, 'alan_cevre', 'Alan için kenarlar çarpılır.'], [`(${h} + ${a * b})(${h} + 1)`, 'islem', 'Kenarlardaki parçaları tek tek say.']],
    ip: 'Üst kenarı ve sol kenarı ayrı ayrı oku. Her biri bir parantez olur.', c: [`Üst kenar: ${h} + ${b}`, `Sol kenar: ${h} + ${a}`, `Alan: ${d} = ${ac(d)}`], es: [d], mo: { t: 'karoDik', h, a, b }, moSoru: 1 };
}],
['C33', 'Alan tablosunda eksik parça', 'alan', 'orta', 'secim', r => {
  const h = r.harf(1, 'xyab'), k = r.tam(1, 5), a = r.tam(2, 12), b = r.tam(2, 12); if (a === b) return null; const c = r.tam(0, 3), H = [S(k, h + '^2'), S(k * b, h), S(a, h), '' + a * b], d = H[c];
  return { g: 'alan_eksik', i: [`(${S(k, h)} + ${a})(${h} + ${b})`], v: [c], m: 'Soru işaretli parçanın alanı kaç?', d, pr: { k, a, b, c }, y: [[H[(c + 1) % 4], 'islem', 'Bu başka bir parçanın alanı. Satır ve sütun başlıklarına bak.'], [[S(k + 1, h), T([[k, h], [b, '']]), T([[1, h], [a, '']]), '' + (a + b)][c], 'carp_topla', 'Parçanın alanı kenarların çarpımıdır, toplamı değil.'], [H[(c + 2) % 4], 'islem', 'Satır ve sütunu yeniden eşleştir.'], [H[(c + 3) % 4], 'islem', 'Bu başka bir parçanın alanı.']],
    ip: 'Parçanın üstündeki ve solundaki uzunlukları çarp.', c: [`Kenarlar: ${[S(k, h), S(k, h), '' + a, '' + a][c]} ve ${[h, '' + b, h, '' + b][c]}`, `Çarpım: ${d}`], mo: { t: 'alan', ust: [h, '' + b], sol: [S(k, h), '' + a], gizli: c }, moSoru: 1 };
}],
['C34', 'Kesilen parçadan kalan alan', 'alan', 'zor', 'kur', r => {
  const h = r.harf(1, 'xyab'), k = r.tam(1, 5), a = r.tam(2, 9), b = r.tam(2, 9), d = T([[k * k, h + '^2'], [-a * b, '']]); if (a === b) return null;
  return { g: 'alan_kesik', i: [d], v: [Math.min(a, b), Math.max(a, b)], m: `Kenarı ${S(k, h)} cm olan kare kartondan, kenarları ${a} cm ve ${b} cm olan dikdörtgen kesildi. Kalan alanı kur.`, d, birim: 'cm^2', pr: { k, a, b }, y: [[T([[k * k, h + '^2'], [-(a + b), '']]), 'carp_topla', 'Kesilen parçanın alanı kenarlarının çarpımıdır.'], ...(k > 1 ? [[T([[k, h + '^2'], [-a * b, '']]), 'parantez', `Kenarın karesi alınır: (${S(k, h)})^2 = ${k * k}${h}^2.`]] : []), [T([[k * k, h + '^2'], [a * b, '']]), 'isaret', 'Kesilen parça çıkarılmalı.'], [T([[4 * k, h], [-a * b, '']]), 'alan_cevre', 'Karenin alanı kenarının karesidir.']],
    ip: 'Büyük karenin alanından küçük dikdörtgenin alanını çıkar.', c: [`Karenin alanı: ${S(k * k, h + '^2')}`, `Kesilen alan: ${a} · ${b} = ${a * b}`, `Kalan: ${d}`], mo: { t: 'kesikDik', dis: S(k, h), a: '' + a, b: '' + b }, moSoru: 1 };
}],
['C35', 'Eş değer ifadeyi seçme', 'dagilma', 'orta zor', 'secim', (r, z) => {
  const h = r.harf(), a = z === 'zor' ? r.sifirsiz(-6, 6) : r.tam(2, 6), b = r.sifirsiz(-9, 9), c = r.sifirsiz(-9, 9); if (Math.abs(a) < 2 || a + c === 0) return null; const e = c > 0 ? `${S(a)}(${T([[1, h], [b, '']])}) + ${S(c, h)}` : `${S(a)}(${T([[1, h], [b, '']])}) − ${S(-c, h)}`, d = T([[a + c, h], [a * b, '']]);
  return { g: 'esdeger', i: [e], e, m: 'Hangisi bu ifadeye eş değerdir?', d, pr: { a, b, c }, y: [[T([[a + c, h], [b, '']]), 'dagilma', `${S(a)} sayısı ${S(b)} ile de çarpılmalı.`], [T([[a - c, h], [a * b, '']]), 'isaret', `${S(c, h)} teriminin işaretine bak.`], [S(a + c + a * b, h) || '0', 'benzer', 'Harfli terim ile sayı birleşmez.'], [T([[a + c, h], [-a * b, '']]), 'eksi_dagilma', 'Çarpımın işaretini kontrol et.']],
    ip: 'Önce parantezi aç, sonra benzer terimleri topla.', c: [`${S(a)}(${T([[1, h], [b, '']])}) = ${T([[a, h], [a * b, '']])}`, `${T([[a, h], [c, h], [a * b, '']])} = ${d}`] };
}],
['C36', 'Karenin alanı', 'alan', 'orta', 'kur', r => {
  const h = r.harf(1, 'xyabmn'), k = r.tam(2, 15), n = r.tam(1, 4), d = S(n * k * k, h + '^2');
  return { g: 'alan_kare_kat', i: [`(${S(k, h)})^2`], v: [n], m: n === 1 ? `Bir kenarı ${S(k, h)} cm olan karenin alanı` : `Bir kenarı ${S(k, h)} cm olan ${n} eş karenin toplam alanı`, d, birim: 'cm^2', pr: { k, n }, y: [[S(n * k, h + '^2'), 'parantez', `${k} sayısının da karesi alınır.`], [S(4 * n * k, h), 'alan_cevre', 'Bu çevredir. Alan için kenar kendisiyle çarpılır.'], [S(2 * n * k, h), 'kuvvet', 'Karesi 2 katı demek değildir.']],
    ip: 'Alan = kenar · kenar. Hem sayıyı hem harfi çarp.', c: [`${S(k, h)} · ${S(k, h)} = ${k * k}${h}^2`, ...(n > 1 ? [`${n} kare: ${n} · ${k * k}${h}^2 = ${d}`] : [])], es: [n > 1 ? `${n}(${S(k, h)})^2` : `(${S(k, h)})^2`], mo: { t: 'kenar', en: S(k, h), boy: S(k, h), kare: 1 }, moSoru: 1 };
}]
]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
