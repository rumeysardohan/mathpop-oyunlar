/* CEBİR PATLAT! - 1. Sembolik cebir çekirdeği
   Güvenli ayrıştırıcı (eval / new Function yok), kesin kesirli polinomlar, eş değerlik ve biçim denetimi.
   Yazım: x^2 = kare, {a/b} = yatay kesir, · = çarpma, − = eksi. */
(function (kok) {
'use strict';
const ebob = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };

/* ---------- kesirli sayılar: [pay, payda] ---------- */
const K = {
  yap(n, d = 1) { if (!d) throw new Error('sıfıra bölme'); if (d < 0) { n = -n; d = -d; } const g = ebob(n, d); return [n / g, d / g]; },
  topla: (a, b) => K.yap(a[0] * b[1] + b[0] * a[1], a[1] * b[1]),
  carp: (a, b) => K.yap(a[0] * b[0], a[1] * b[1]),
  bol: (a, b) => K.yap(a[0] * b[1], a[1] * b[0]),
  esit: (a, b) => a[0] === b[0] && a[1] === b[1],
  sayi: a => a[0] / a[1]
};

/* ---------- ayrıştırıcı ----------
   Düğümler: {t:'sayi',v} {t:'harf',v} {t:'top',a:[{i:±1,u}]} {t:'carp',a:[]} {t:'bol',p,q} {t:'us',u,n} */
const NORMAL = { '−': '-', '–': '-', '×': '*', '·': '*', '÷': '/', ':': '/', '²': '^2', '³': '^3', '{': '(', '}': ')', '[': '(', ']': ')' };
function simgele(metin) {
  const s = String(metin).replace(/[−–×·÷:²³{}[\]]/g, c => NORMAL[c]).replace(/\s+/g, ' ');
  const cikti = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === ' ') { i++; continue; }
    if (/\d/.test(c)) { let n = ''; while (i < s.length && /\d/.test(s[i])) n += s[i++]; if (n.length > 9) return null; cikti.push({ t: 'sayi', v: +n }); continue; }
    if (/[a-z]/.test(c)) { cikti.push({ t: 'harf', v: c }); i++; continue; }
    if ('+-*/^()'.includes(c)) { cikti.push({ t: c }); i++; continue; }
    return null;
  }
  return cikti;
}
/* {a+b/c} yazımında payın tamamı bölünür: parantezleri ayrıştırmadan önce açıkça yaz */
const kesirAc = s => String(s).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '(($1)/($2))');
function ayristir(metin) {
  const tk = simgele(kesirAc(metin)); if (!tk || !tk.length) return null;
  let i = 0; const bak = () => tk[i], tur = () => (tk[i] || {}).t;
  const hata = () => { throw new Error('okunmuyor'); };
  function toplam() {
    const a = []; let isaret = 1;
    if (tur() === '-' || tur() === '+') isaret = tk[i++].t === '-' ? -1 : 1;
    a.push({ i: isaret, u: carpim() });
    while (tur() === '+' || tur() === '-') { isaret = tk[i++].t === '+' ? 1 : -1; a.push({ i: isaret, u: carpim() }); }
    return a.length === 1 && a[0].i === 1 ? a[0].u : { t: 'top', a };
  }
  function carpim() {
    let s = us(); const a = [s];
    for (;;) {
      const t = tur();
      if (t === '*') { i++; a.push(us()); }
      else if (t === '/') { i++; const q = us(), p = a.length > 1 ? { t: 'carp', a: a.slice() } : a[0]; a.length = 0; a.push({ t: 'bol', p, q }); }
      else if (t === 'sayi' || t === 'harf' || t === '(') a.push(us());
      else break;
    }
    return a.length > 1 ? { t: 'carp', a } : a[0];
  }
  function us() {
    let u = taban();
    while (tur() === '^') { i++; const n = bak(); if (!n || n.t !== 'sayi' || n.v > 6) hata(); i++; u = { t: 'us', u, n: n.v }; }
    return u;
  }
  function taban() {
    const n = tk[i++]; if (!n) hata();
    if (n.t === 'sayi' || n.t === 'harf') return { t: n.t, v: n.v };
    if (n.t === '(') { const u = toplam(); if (tur() !== ')') hata(); i++; return u; }
    return hata();
  }
  try { const u = toplam(); return i === tk.length ? u : null; } catch (e) { return null; }
}

/* ---------- polinom: Map(tekTerim anahtarı -> kesir) ---------- */
const anahtar = o => Object.keys(o).filter(h => o[h]).sort().map(h => h + o[h]).join('');
const coz = k => { const o = {}; k.replace(/([a-z])(\d+)/g, (_, h, n) => { o[h] = +n; }); return o; };
const derece = k => Object.values(coz(k)).reduce((a, b) => a + b, 0);
const P = {
  sabit: n => { const p = new Map(); if (n[0]) p.set('', n); return p; },
  harf: h => new Map([[h + '1', [1, 1]]]),
  topla(a, b, i = 1) { const p = new Map(a); for (const [k, v] of b) { const y = K.topla(p.get(k) || [0, 1], [v[0] * i, v[1]]); if (y[0]) p.set(k, y); else p.delete(k); } return p; },
  carp(a, b) {
    const p = new Map();
    for (const [k, v] of a) for (const [m, w] of b) { const o = coz(k), q = coz(m); for (const h in q) o[h] = (o[h] || 0) + q[h]; const n = anahtar(o), y = K.topla(p.get(n) || [0, 1], K.carp(v, w)); if (y[0]) p.set(n, y); else p.delete(n); }
    return p;
  },
  esit(a, b) { if (a.size !== b.size) return false; for (const [k, v] of a) { const w = b.get(k); if (!w || !K.esit(v, w)) return false; } return true; },
  deger(a, d) { let t = [0, 1]; for (const [k, v] of a) { let c = v; const o = coz(k); for (const h in o) for (let i = 0; i < o[h]; i++) c = K.carp(c, Array.isArray(d[h]) ? d[h] : [d[h], 1]); t = K.topla(t, c); } return t; },
  harfler: a => [...new Set([...a.keys()].join('').replace(/\d/g, ''))].sort(),
  sirali: a => [...a].sort((x, y) => derece(y[0]) - derece(x[0]) || (x[0] < y[0] ? -1 : 1))
};
function polinom(u) {
  switch (u.t) {
    case 'sayi': return P.sabit([u.v, 1]);
    case 'harf': return P.harf(u.v);
    case 'top': return u.a.reduce((s, x) => P.topla(s, polinom(x.u), x.i), new Map());
    case 'carp': return u.a.reduce((s, x) => P.carp(s, polinom(x)), P.sabit([1, 1]));
    case 'us': { let s = P.sabit([1, 1]); const b = polinom(u.u); for (let i = 0; i < u.n; i++) s = P.carp(s, b); return s; }
    case 'bol': { const q = polinom(u.q); if (q.size !== 1 || !q.has('')) throw new Error('harfe bölme'); return P.carp(polinom(u.p), P.sabit(K.bol([1, 1], q.get('')))); }
  }
}
function oku(metin) { const u = ayristir(metin); if (!u) return null; try { const p = polinom(u); for (const v of p.values()) if (!Number.isSafeInteger(v[0]) || !Number.isSafeInteger(v[1])) return null; return { agac: u, p }; } catch (e) { return null; } }

/* ---------- yazım ---------- */
const terim = (k, h = '') => { if (!k) return ''; if (!h) return k < 0 ? '−' + -k : '' + k; return (k < 0 ? '−' : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + h; };
/* topla([[3,'x'],[-2,'y'],[7,'']]) -> "3x − 2y + 7" */
const toplam = parca => { let s = ''; for (const [k, h] of parca) { if (!k) continue; const t = terim(Math.abs(k), h); s += s ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t; } return s || '0'; };
const harfYaz = k => { const o = coz(k); return Object.keys(o).sort().map(h => h + (o[h] > 1 ? '^' + o[h] : '')).join(''); };
function polYaz(p) {
  if (!p.size) return '0'; let s = '';
  for (const [k, v] of P.sirali(p)) {
    const n = Math.abs(v[0]), h = harfYaz(k); let t;
    if (v[1] === 1) t = terim(n, h); else t = h ? `{${n === 1 ? '' : n}${h}/${v[1]}}` : `{${n}/${v[1]}}`;
    s += s ? (v[0] < 0 ? ' − ' : ' + ') + t : (v[0] < 0 ? '−' : '') + t;
  }
  return s;
}

/* ---------- eş değerlik ve biçim ---------- */
const esdeger = (a, b) => { const x = oku(a), y = oku(b); return !!x && !!y && P.esit(x.p, y.p); };
const icerik = p => { let g = 0; for (const v of p.values()) g = g ? ebob(g, v[0]) : Math.abs(v[0]); const o = {}; let ilk = true; for (const k of p.keys()) { const c = coz(k); if (ilk) Object.assign(o, c); else for (const h in o) o[h] = Math.min(o[h], c[h] || 0); ilk = false; } return { g: g || 1, h: anahtar(o) }; };
function tekTerimMi(u, d = { s: 0, h: new Set() }) {
  if (u.t === 'sayi') return ++d.s <= 1;
  if (u.t === 'harf') { if (d.h.has(u.v)) return false; d.h.add(u.v); return true; }
  if (u.t === 'us') return u.u.t === 'harf' && tekTerimMi(u.u, d);
  if (u.t === 'carp') return u.a.every(x => tekTerimMi(x, d));
  return false;
}
/* açık biçim: parantez yok, benzer terimler toplanmış */
function acikMi(u) {
  const a = u.t === 'top' ? u.a.map(x => x.u) : [u];
  if (!a.every(x => tekTerimMi(x))) return 'parantez';
  const k = a.map(x => [...polinom(x).keys()][0] ?? '0'); return new Set(k).size === k.length ? '' : 'benzer';
}
/* çarpan biçimi: toplam tek parça değil, çarpanların listesi; her çarpan içinde ortak çarpan kalmamış */
function carpanlar(u) {
  let isaret = 1; if (u.t === 'top' && u.a.length === 1) { isaret = u.a[0].i; u = u.a[0].u; }
  const l = []; const gez = (x, n) => { if (x.t === 'carp') x.a.forEach(y => gez(y, n)); else if (x.t === 'us') gez(x.u, n * x.n); else for (let i = 0; i < n; i++) l.push(x); }; gez(u, 1);
  return { isaret, l };
}
function carpanMi(u, hedef) {
  if (u.t === 'top' && u.a.length > 1) return 'carpim';
  const { l } = carpanlar(u); const top_ = l.filter(x => x.t === 'top' && x.a.length > 1);
  if (!top_.length) return 'carpim';
  for (const x of top_) { const c = icerik(polinom(x)); if (c.g > 1 || c.h) return 'ortak'; }
  const norm = q => { const n = P.sirali(q)[0][1][0] < 0 ? -1 : 1; return polYaz(P.carp(q, P.sabit([n, 1]))); };
  const list = z => carpanlar(z).l.filter(x => x.t === 'top' && x.a.length > 1).map(x => norm(polinom(x))).sort().join('|');
  return list(u) === list(hedef) ? '' : 'eksik';
}

/* ---------- kanonik yapı: harf adından ve yazım sırasından bağımsız kimlik ---------- */
function kanonik(u, ad) {
  switch (u.t) {
    case 'sayi': return '' + u.v;
    case 'harf': return ad[u.v] || u.v;
    case 'us': return kanonik(u.u, ad) + '^' + u.n;
    case 'bol': return '(' + kanonik(u.p, ad) + '/' + kanonik(u.q, ad) + ')';
    case 'carp': return '[' + u.a.map(x => kanonik(x, ad)).sort().join('*') + ']';
    case 'top': return '(' + u.a.map(x => (x.i < 0 ? '-' : '+') + kanonik(x.u, ad)).sort().join('') + ')';
  }
}
const permut = a => a.length < 2 ? [a] : a.flatMap((x, i) => permut([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const harfTopla = (u, s) => { if (u.t === 'harf') s.add(u.v); else if (u.a) u.a.forEach(x => harfTopla(x.u || x, s)); else { if (u.u) harfTopla(u.u, s); if (u.p) { harfTopla(u.p, s); harfTopla(u.q, s); } } return s; };
/* ifadeler listesi + odak harfi -> en küçük kanonik yazım (tüm harf eşleştirmeleri denenir) */
function kimlik(ifadeler, odak = '') {
  const ag = ifadeler.map(x => typeof x === 'string' ? ayristir(x) || { t: 'metin', m: x } : x), h = new Set(); ag.forEach(u => u.t !== 'metin' && harfTopla(u, h)); if (odak) h.add(odak);
  const harf = [...h]; let en = null;
  for (const p of permut(harf.map((_, i) => 'v' + i))) { const ad = {}; harf.forEach((x, i) => { ad[x] = p[i]; }); const s = ag.map(u => u.t === 'metin' ? u.m : kanonik(u, ad)).join(';') + (odak ? '@' + ad[odak] : ''); if (en === null || s < en) en = s; }
  return en || '';
}

kok.Cebir = { ebob, K, P, ayristir, oku, polinom, polYaz, terim, toplam, esdeger, acikMi, carpanMi, carpanlar, kanonik, kimlik, icerik, derece, coz };
if (typeof module !== 'undefined') module.exports = kok.Cebir;
})(typeof globalThis !== 'undefined' ? globalThis : this);
