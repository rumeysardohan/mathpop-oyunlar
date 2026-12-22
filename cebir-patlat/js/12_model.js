/* CEBİR PATLAT! - 12. Matematik yazımı ve kodla çizilen modeller: alan modeli, cebir karoları, kenar ve kesik şekiller (SVG) */
(function (kok) {
'use strict';
const kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* ^2 -> üst simge, {a/b} -> yatay kesir, □ -> boş kutu */
const mat = s => kac(s).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '<span class="kes"><i>$1</i><i>$2</i></span>').replace(/\^(\d)/g, '<sup>$1</sup>').replace(/□/g, '<b class="kutu">?</b>');
/* ekran okuyucu için sade metin */
const sesli = s => String(s).replace(/\^2/g, ' kare').replace(/\^3/g, ' küp').replace(/−/g, ' eksi ').replace(/·/g, ' çarpı ').replace(/÷/g, ' bölü ').replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '$1 bölü $2').replace(/□/g, 'boş kutu');
const R = { kare: '#3E7BE0', kareK: '#1F4FA8', dik: '#35B24A', dikK: '#1D7A30', bir: '#FFC72E', birK: '#C98A00', vur: '#F4685A', vurK: '#B3281D' };
/* SVG içinde üslü yazı */
const yazi = (x, y, s, b, o = {}) => { const p = String(s).split(/(\^\d)/).filter(Boolean); let ust = false; return `<text x="${x}" y="${y}" font-size="${b}" text-anchor="${o.a || 'middle'}" font-family="'Baloo 2',sans-serif" font-weight="800" fill="${o.r || '#3B1A12'}">${p.map(t => { if (t[0] === '^') { ust = true; return `<tspan dy="${-b * .38}" font-size="${b * .64}">${t[1]}</tspan>`; } const u = ust; ust = false; return `<tspan${u ? ` dy="${b * .38}"` : ''}>${kac(t)}</tspan>`; }).join('')}</text>`; };
const kutu = (x, y, w, h, d, k, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${d}" stroke="${k}" stroke-width="3" ${o}/><path d="M${x + 7} ${y + 6}H${x + w - 7}" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>`;
const svg = (w, h, ic, ad) => `<svg class="model" viewBox="0 0 ${w} ${h}" role="img" aria-label="${kac(ad)}">${ic}</svg>`;
const carp = (a, b) => { const o = kok.Cebir.oku(`(${a})·(${b})`); return o ? kok.Cebir.polYaz(o.p) : '?'; };
const uz = s => { const m = /^(\d*)([a-z])$/.exec(s); return m ? 104 + Math.min(40, (+m[1] || 1) * 7) : Math.max(44, Math.min(96, 34 + (+s || 3) * 5)); };

function alan(m, coz) {
  const us = m.ust.map(uz), so = m.sol.map(uz), X = 58, Y = 40, en = us.reduce((a, b) => a + b, 0), boy = so.reduce((a, b) => a + b, 0); let s = '', y = Y, n = 0; const tek = m.sol.length === 1 ? Math.max(so[0], 74) : 0; if (tek) so[0] = tek;
  m.sol.forEach((a, i) => { let x = X; m.ust.forEach((b, j) => { const h = carp(a, b), harfA = /[a-z]/.test(a), harfB = /[a-z]/.test(b), v = m.vurgu && m.vurgu.includes(n), t = v ? 'vur' : harfA && harfB ? 'kare' : harfA || harfB ? 'dik' : 'bir', gizli = m.gizli === n || (m.bos && !coz); s += kutu(x, y, us[j], so[i], R[t], R[t + 'K']) + (b === '?' ? yazi(x + us[j] / 2, y + so[i] / 2 + 9, '?', 28, { r: '#fff' }) : m.bos && !coz ? '' : yazi(x + us[j] / 2, y + so[i] / 2 + 8, gizli && !coz ? '?' : h, Math.min(24, us[j] / Math.max(1.6, h.length * .52)), { r: t === 'bir' ? '#3B1A12' : '#fff' })); x += us[j]; n++; }); y += so[i]; });
  let x = X; m.ust.forEach((b, j) => { s += yazi(x + us[j] / 2, Y - 10, b, 24); x += us[j]; }); y = Y; m.sol.forEach((a, i) => { s += yazi(X - 24, y + so[i] / 2 + 8, a, 24); y += so[i]; }); return svg(X + en + 6, Y + (tek || boy) + 6, s, 'Alan modeli');
}
function karo(m) {
  const B = 74, K = 22, A = 6; let s = '', x = 4, son = 0; for (let i = 0; i < m.x2; i++) { s += kutu(x, 4, B, B, R.kare, R.kareK) + yazi(x + B / 2, 4 + B / 2 + 9, m.h + '^2', 25, { r: '#fff' }); x += B + A; }
  for (let i = 0; i < m.x; i++) { s += kutu(x, 4, K, B, R.dik, R.dikK) + yazi(x + K / 2, 4 + B / 2 + 6, m.h, 17, { r: '#fff' }); x += K + A; } son = x; const kat = Math.floor((son > 330 ? son : 330) / (K + A)); let bx = 4, by = B + 16; for (let i = 0; i < m.bir; i++) { if (i && i % kat === 0) { bx = 4; by += K + A; } s += kutu(bx, by, K, K, R.bir, R.birK) + yazi(bx + K / 2, by + K / 2 + 6, '1', 16); bx += K + A; }
  return svg(Math.max(son, m.bir ? Math.min(m.bir, kat) * (K + A) + 4 : 0, 180), m.bir ? by + K + 6 : B + 10, s, `${m.x2} büyük kare, ${m.x} dikdörtgen, ${m.bir} küçük kare`);
}
function karoDik(m) {
  const B = 92, K = 27, X = 8, Y = 8; let s = kutu(X, Y, B, B, R.kare, R.kareK) + yazi(X + B / 2, Y + B / 2 + 9, m.h + '^2', 26, { r: '#fff' }); for (let j = 0; j < m.b; j++) s += kutu(X + B + j * K, Y, K, B, R.dik, R.dikK) + yazi(X + B + j * K + K / 2, Y + B / 2 + 6, m.h, 18, { r: '#fff' });
  for (let i = 0; i < m.a; i++) { s += kutu(X, Y + B + i * K, B, K, R.dik, R.dikK) + yazi(X + B / 2, Y + B + i * K + K / 2 + 6, m.h, 18, { r: '#fff' }); for (let j = 0; j < m.b; j++) s += kutu(X + B + j * K, Y + B + i * K, K, K, R.bir, R.birK) + yazi(X + B + j * K + K / 2, Y + B + i * K + K / 2 + 6, '1', 17); } return svg(X + B + m.b * K + 8, Y + B + m.a * K + 8, s, `Kenarları ${m.h} artı ${m.b} ve ${m.h} artı ${m.a} olan dikdörtgen`);
}
function kesik(m, coz) { const D = 160, I = 62, X = 46, Y = 12, p = `M${X} ${Y}H${X + D}V${Y + D - I}H${X + D - I}V${Y + D}H${X}Z`; let s = `<path d="${p}" fill="${R.kare}" stroke="${R.kareK}" stroke-width="3" stroke-linejoin="round"/><rect x="${X + D - I}" y="${Y + D - I}" width="${I}" height="${I}" fill="none" stroke="${R.vur}" stroke-width="3" stroke-dasharray="7 6"/>`; if (coz) s += `<path d="M${X} ${Y + D - I}H${X + D - I}" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`; s += yazi(X - 22, Y + D / 2 + 8, m.dis, 24) + yazi(X + D / 2, Y + D + 28, m.dis, 24) + yazi(X + D - I / 2, Y + D - I / 2 + 8, 'kesik', 15, { r: R.vurK }) + yazi(X + D + 20, Y + D - I / 2 + 8, m.ic, 22, { r: R.vurK }); return svg(X + D + 48, Y + D + 38, s, `Kenarı ${m.dis} olan kareden kenarı ${m.ic} olan kare kesilmiş`); }
function kesikDik(m) { const D = 160, I = 84, J = 52, X = 46, Y = 12; const s = `<path d="M${X} ${Y}H${X + D}V${Y + D - J}H${X + D - I}V${Y + D}H${X}Z" fill="${R.kare}" stroke="${R.kareK}" stroke-width="3" stroke-linejoin="round"/><rect x="${X + D - I}" y="${Y + D - J}" width="${I}" height="${J}" fill="none" stroke="${R.vur}" stroke-width="3" stroke-dasharray="7 6"/>` + yazi(X - 22, Y + D / 2 + 8, m.dis, 24) + yazi(X + D / 2, Y - 0 + 30, m.dis, 24, { r: '#fff' }) + yazi(X + D - I / 2, Y + D + 26, m.a, 22, { r: R.vurK }) + yazi(X + D + 20, Y + D - J / 2 + 8, m.b, 22, { r: R.vurK }) + yazi(X + D - I / 2, Y + D - J / 2 + 6, 'kesik', 15, { r: R.vurK }); return svg(X + D + 48, Y + D + 36, s, 'Kareden dikdörtgen kesilmiş'); }
function kenar(m) { const en = m.kare ? 130 : 190, boy = m.kare ? 130 : 104, X = 12, Y = 12; const s = kutu(X, Y, en, boy, '#8FD3C8', '#1C7F78') + yazi(X + en / 2, Y + boy + 28, m.en, 25) + yazi(X + en + 14, Y + boy / 2 + 8, m.boy, 25, { a: 'start' }); return svg(X + en + 30 + m.boy.length * 13, Y + boy + 38, s, `Kenarları ${m.en} ve ${m.boy}`); }
/* coz: cevap sonrası tam gösterim */
const model = (m, coz) => !m ? '' : { alan, karo, karoDik, kesik, kesikDik, kenar }[m.t](m, coz);
Object.assign(kok, { mat, kac, sesli, model });
})(typeof globalThis !== 'undefined' ? globalThis : this);
