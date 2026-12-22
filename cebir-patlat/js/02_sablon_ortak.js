/* CEBİR PATLAT! - 2. Şablonların ortak araçları: rastgelelik, Türkçe ekler, kavram yanılgıları, beceriler */
(function (kok) {
'use strict';
const { terim: S, toplam: T, ebob } = kok.Cebir;

/* tohumlu rastgele sayı üreteci: aynı tohum aynı soruları üretir (testler için) */
function rastgele(tohum) {
  let a = tohum >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const r = { f, tam: (x, y) => x + Math.floor(f() * (y - x + 1)), sec: d => d[Math.floor(f() * d.length)], isaret: () => f() < .5 ? -1 : 1,
    sifirsiz(x, y) { let n; do n = r.tam(x, y); while (!n); return n; },
    karistir(d) { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; },
    /* n farklı harf */
    harf(n = 1, h = 'xyabmnkt') { const d = r.karistir(h.split('')).slice(0, n); return n === 1 ? d[0] : d.sort(); } };
  return r;
}

/* ---------- Türkçe ekler ---------- */
const HE = { a: 'nın,dan,yı,ya', b: 'nin,den,yi,ye', c: 'nin,den,yi,ye', d: 'nin,den,yi,ye', k: 'nin,den,yi,ye', m: 'nin,den,yi,ye', n: 'nin,den,yi,ye', p: 'nin,den,yi,ye', r: 'nin,den,yi,ye', t: 'nin,den,yi,ye', x: 'in,ten,i,e', y: 'nin,den,yi,ye', z: 'nin,den,yi,ye' };
const harfEk = (h, i) => `${h}’${HE[h].split(',')[i]}`;
const BIR = ['', 'in,den', 'nin,den', 'ün,ten', 'ün,ten', 'in,ten', 'nın,dan', 'nin,den', 'in,den', 'un,dan'], ON = ['', 'un,dan', 'nin,den', 'un,dan', 'ın,tan', 'nin,den', 'ın,tan', 'in,ten', 'in,den', 'ın,dan'];
const sayiEk = (n, i) => { const e = n % 10 ? BIR[n % 10] : n % 100 ? ON[n % 100 / 10] : n % 1000 ? 'ün,den' : 'in,den'; return `${n}’${e.split(',')[i]}`; };
const nin = h => typeof h === 'number' ? sayiEk(h, 0) : harfEk(h, 0), den = h => typeof h === 'number' ? sayiEk(h, 1) : harfEk(h, 1);

/* ---------- kavram yanılgıları (raporda görünen adlar) ---------- */
const YANILGI = {
  isaret: 'Negatif işareti gözden kaçırma', katsayi_sabit: 'Katsayı ile sabit terimi karıştırma', katsayi_terim: 'Katsayı ile terimi karıştırma', degisken: 'Değişken ile sayıyı karıştırma',
  gorunmeyen: 'Görünmeyen 1 katsayısını fark etmeme', sabit_sayma: 'Sabit terimi hesaba katmama', terim: 'Terimleri ayırma hatası', benzer: 'Benzer olmayan terimleri toplama',
  kuvvet: 'Kuvvetin anlamını yanlış yorumlama', carp_topla: 'Çarpma ile toplamayı karıştırma', dagilma: 'Dağılma özelliğini eksik uygulama', eksi_dagilma: 'Eksi işaretini paranteze dağıtmama',
  orta_terim: 'Orta terimi unutma', orta_kat: 'Orta terimdeki 2 katı unutma', ozdeslik: 'Özdeşlikleri birbirine karıştırma', oncelik: 'İşlem önceliğini atlama', cikarma_sira: 'Çıkarmada sırayı karıştırma',
  parantez: 'Parantezin kapsamını gözden kaçırma', ortak: 'Ortak çarpanı eksik alma', yerine: 'Değeri yerine yanlış koyma', genelleme: 'Tek örnekten genelleme yapma', alan_cevre: 'Alan ile çevreyi karıştırma', islem: 'İşlem hatası', kesir: 'Kesirli katsayıyı yanlış okuma'
};
const BECERI = {
  degisken: 'Değişkeni belirleme', katsayi: 'Katsayı belirleme', sabit: 'Sabit terim', terim: 'Terimleri belirleme', benzer: 'Benzer terimler', deger: 'Değer hesaplama', yazim: 'Farklı biçimde yazma',
  sozel: 'Sözel ifadeyi cebire çevirme', problem: 'Günlük hayat problemleri', dagilma: 'Dağılma özelliği', carpim: 'Cebirsel ifadelerin çarpımı', alan: 'Alan ve çevre modelleri',
  isaret: 'İşaret kuralları', kuvvet: 'Üslü ifadeler', ozdeslik: 'Özdeşlikler', carpan: 'Çarpanlara ayırma', muhakeme: 'Karşı örnek ve gerekçelendirme'
};
const KAZANIM = {
  1: ['M.8.2.1.1', 'Basit cebirsel ifadeleri anlar ve farklı biçimlerde yazar.'], 2: ['M.8.2.1.2', 'Cebirsel ifadelerin çarpımını yapar.'],
  3: ['M.8.2.1.3', 'Özdeşlikleri modellerle açıklar.'], 4: ['M.8.2.1.4', 'Cebirsel ifadeleri çarpanlara ayırır.']
};
const BOLUM = { 1: 'Terimi Yakala', 2: 'Cebire Çevir', 3: 'Hata Avı', 4: 'Altın Tane' };

const DEPO = []; // bütün şablonlar
const ekle = (bolum, kazanim, liste) => liste.forEach(([id, ad, beceri, zor, tip, uret]) => DEPO.push({ id, ad, bolum, kazanim: KAZANIM[kazanim && typeof kazanim === 'object' ? (kazanim[id] || kazanim._) : kazanim][0], beceri, zor: zor.split(' '), tip, uret }));
/* çarpımda negatif sayı parantezle yazılır */
const N = n => n < 0 ? `(−${-n})` : '' + n;
const say = (d, f) => d.filter(f).length;

kok.Ortak = { rastgele, nin, den, YANILGI, BECERI, KAZANIM, BOLUM, DEPO, ekle, N, S, T, ebob, say };
if (typeof module !== 'undefined') module.exports = kok.Ortak;
})(typeof globalThis !== 'undefined' ? globalThis : this);
