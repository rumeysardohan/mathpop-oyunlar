/* CEBİR PATLAT! - 8. Kayıt katmanı
   IndexedDB: soru geçmişi, yanlış sorular, oyun raporları. localStorage: ayarlar, profil, yarım kalan oyun.
   Kayıt yapılamazsa oyun bellekte çalışmaya devam eder ve kullanıcıya bir kez haber verir. */
(function (kok) {
'use strict';
const AD = 'cebir-patlat', ON = 'cebirpatlat2-';
let db = null, kalici = true; const gecmis = new Set(), yanlislar = new Map(); let raporlar = [];
const yerel = {
  al(k, y) { try { const v = localStorage.getItem(ON + k); return v === null ? y : JSON.parse(v); } catch (e) { return y; } },
  koy(k, v) { try { localStorage.setItem(ON + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  sil(k) { try { localStorage.removeItem(ON + k); } catch (e) {} }
};
const ac = () => new Promise((tamam, hata) => {
  let bitti = false; const sure = setTimeout(() => { if (!bitti) { bitti = true; hata(new Error('zaman aşımı')); } }, 3000);
  try {
    const r = indexedDB.open(AD, 1);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('gecmis')) d.createObjectStore('gecmis'); if (!d.objectStoreNames.contains('yanlis')) d.createObjectStore('yanlis'); if (!d.objectStoreNames.contains('rapor')) d.createObjectStore('rapor', { autoIncrement: true }); };
    r.onsuccess = () => { if (bitti) return r.result.close(); bitti = true; clearTimeout(sure); tamam(r.result); };
    r.onerror = () => { if (!bitti) { bitti = true; clearTimeout(sure); hata(r.error); } };
  } catch (e) { if (!bitti) { bitti = true; clearTimeout(sure); hata(e); } }
});
const islem = (depo, mod, f) => new Promise((tamam, hata) => { if (!db) return hata(new Error('depo yok')); try { const t = db.transaction(depo, mod), s = t.objectStore(depo), r = f(s); t.oncomplete = () => tamam(r && r.result); t.onerror = t.onabort = () => hata(t.error); } catch (e) { hata(e); } });
/* yedek yol: IndexedDB yoksa geçmiş localStorage'da son 6000 imza ile tutulur */
let yedekZaman = 0; const yedekle = () => { clearTimeout(yedekZaman); yedekZaman = setTimeout(() => { kalici = yerel.koy('gecmis-yedek', [...gecmis].slice(-6000)); yerel.koy('yanlis-yedek', [...yanlislar.values()].slice(-40)); }, 200); };

const Depo = {
  yerel, gecmis, yanlislar,
  get kalici() { return kalici; }, get raporlar() { return raporlar; },
  async baslat() {
    try {
      db = await ac();
      (await islem('gecmis', 'readonly', s => s.getAllKeys())).forEach(k => gecmis.add(k));
      (await islem('yanlis', 'readonly', s => s.getAll())).forEach(q => yanlislar.set(q.imza, q));
      raporlar = await islem('rapor', 'readonly', s => s.getAll());
      await islem('gecmis', 'readwrite', s => s.put(1, '__deneme')); await islem('gecmis', 'readwrite', s => s.delete('__deneme')); gecmis.delete('__deneme');
    } catch (e) {
      db = null; (yerel.al('gecmis-yedek', []) || []).forEach(k => gecmis.add(k)); (yerel.al('yanlis-yedek', []) || []).forEach(q => yanlislar.set(q.imza, q));
      kalici = yerel.koy('deneme', 1); yerel.sil('deneme');
    }
    return kalici;
  },
  kaydet(imza) { gecmis.add(imza); if (!db) { yedekle(); return Promise.resolve(kalici); } return islem('gecmis', 'readwrite', s => s.put(Date.now(), imza)).then(() => true, () => { kalici = false; return false; }); },
  gecmisSil() { gecmis.clear(); yerel.sil('gecmis-yedek'); return db ? islem('gecmis', 'readwrite', s => s.clear()).catch(() => {}) : Promise.resolve(); },
  yanlisEkle(q) { yanlislar.set(q.imza, q); if (yanlislar.size > 80) { const k = yanlislar.keys().next().value; this.yanlisSil(k); } if (!db) return yedekle(); islem('yanlis', 'readwrite', s => s.put(q, q.imza)).catch(() => {}); },
  yanlisSil(imza) { yanlislar.delete(imza); if (!db) return yedekle(); islem('yanlis', 'readwrite', s => s.delete(imza)).catch(() => {}); },
  raporEkle(r) { raporlar.push(r); if (raporlar.length > 20) raporlar.shift(); if (db) islem('rapor', 'readwrite', s => s.add(r)).then(() => islem('rapor', 'readwrite', s => { const c = s.count(); c.onsuccess = () => { let n = c.result - 20; if (n > 0) s.openCursor().onsuccess = e => { const k = e.target.result; if (k && n-- > 0) { k.delete(); k.continue(); } }; }; return c; })).catch(() => {}); },
  async hepsiniSil() { ['profil', 'aktif', 'gunluk', 'takim', 'gecmis-yedek', 'yanlis-yedek'].forEach(k => yerel.sil(k)); gecmis.clear(); yanlislar.clear(); raporlar = []; if (db) for (const d of ['gecmis', 'yanlis', 'rapor']) await islem(d, 'readwrite', s => s.clear()).catch(() => {}); }
};

/* ---------- ayarlar ve profil ---------- */
const AYAR0 = { cihaz: '', efekt: true, muzik: true, animasyon: true, azHareket: false, zorluk: 'karisik', sure: 45, soru: 10, soruTakim: 3, ipucu: true, puanlama: true, otomatik: true, bolumler: [1, 2, 3, 4], takim: 2, adlar: ['Patlayanlar', 'Cebir Ustaları', 'Denklem Avcıları', 'Altın Taneler'], beceriler: [] };
const Ayar = Object.assign({}, AYAR0, yerel.al('ayar', {})); if (!Array.isArray(Ayar.adlar) || Ayar.adlar.length !== 4) Ayar.adlar = AYAR0.adlar.slice(); if (!Array.isArray(Ayar.bolumler) || !Ayar.bolumler.length) Ayar.bolumler = [1, 2, 3, 4];
const ayarYaz = () => yerel.koy('ayar', Ayar);
const PROFIL0 = () => ({ enYuksek: 0, cozulen: 0, dogru: 0, enSeri: 0, rozet: {}, bolum: {}, say: { katsayi: 0, kur: 0, hata: 0, hizli: 0, ozdeslik: 0 }, baslangic: 0 });
let profil = Object.assign(PROFIL0(), yerel.al('profil', {}));
const Profil = { get p() { return profil; }, yaz: () => yerel.koy('profil', profil), sifirla() { profil = PROFIL0(); } };

/* ---------- rozetler ---------- */
const ROZET = [
  { id: 'ilk', ad: 'İlk Patlama', kosul: 'İlk doğru cevabını ver.', g: 'o_gizemli_odul_kutusu', hedef: 1, say: p => p.dogru },
  { id: 'katsayi', ad: 'Katsayı Kâşifi', kosul: '10 katsayı sorusunu doğru çöz.', g: 'o_katsayi_kasifi', hedef: 10, say: p => p.say.katsayi },
  { id: 'usta', ad: 'Cebir Ustası', kosul: '10 cebirsel ifadeyi doğru kur.', g: 'o_cebir_ustasi', hedef: 10, say: p => p.say.kur },
  { id: 'dedektif', ad: 'Hata Dedektifi', kosul: '10 hatalı işlemi düzelt.', g: 'o_hata_dedektifi', hedef: 10, say: p => p.say.hata },
  { id: 'hizli', ad: 'Hızlı Patlama', kosul: '5 soruyu 10 saniyenin altında çöz.', g: 'o_hizli_patlatan', hedef: 5, say: p => p.say.hizli },
  { id: 'seri', ad: 'Ateşli Seri', kosul: 'Art arda 5 doğru yap.', g: 'o_kesintisiz_5_dogru', hedef: 5, say: p => p.enSeri },
  { id: 'kral', ad: 'Mısır Kralı', kosul: '100 doğru cevaba ulaş.', g: 'o_patlamis_misir_krali', hedef: 100, say: p => p.dogru },
  { id: 'ozdeslik', ad: 'Özdeşlik Ustası', kosul: '10 özdeşlik görevini tamamla.', g: 'o_sinema_muduru', hedef: 10, say: p => p.say.ozdeslik },
  { id: 'altin', ad: 'Altın Tane', kosul: 'Altın makine görevini tamamla.', g: 'o_altin_misir_kupasi', hedef: 1, say: p => p.say.altin || 0 },
  { id: 'kusursuz', ad: 'Kusursuz Patlama', kosul: 'En az 5 soruluk bir bölümü hatasız bitir.', g: 'o_kusursuz_tur', hedef: 1, say: p => p.say.kusursuz || 0 }
];
/* yeni kazanılan rozetleri işler ve döndürür */
const rozetBak = () => { const yeni = ROZET.filter(r => !profil.rozet[r.id] && r.say(profil) >= r.hedef); yeni.forEach(r => { profil.rozet[r.id] = Date.now(); }); if (yeni.length) Profil.yaz(); return yeni; };

Object.assign(kok, { Depo, Ayar, AYAR0, ayarYaz, Profil, ROZET, rozetBak });
})(typeof globalThis !== 'undefined' ? globalThis : this);
