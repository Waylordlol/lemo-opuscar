// 3 · LUNGO · P9.1 + P9.4 + P9.3 · Una vecchiaia più lunga da finanziare. Leva: orizzonte.
// Schede D-P9.1-001/002 (Eurostat demo_mlexpec 1990 17,2 · 2024 21,4; proj_25nalexp donne 2050 24,7), D-P9.4-001/002 (Eurostat hlth_hlye 13,1 anni in salute;
// hlth_silc_12 limitazioni 65+ 38,8%, 85+ 69,5%), D-P9.3-001/002 (Damodaran S&P 500 1928–2025: 26 anni negativi su 98, 4 sequenze), D-P9.3-003 [C] (esempio ipotetico).
import { P, rect, disc, poly, add, mov, ph, lerp, scritta, lato } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, chiusura, k, quad } from './lib5.js';
const FINE = 53.92; export const DUR = Math.round((0.25 + FINE + 1.4) * 30) / 30;
const SP = await (await fetch('./sp.json')).json();   // [anno, rendimento totale]
const tri = (x, yb, w, h, c) => { if (w > 0.5 && h > 0.5) poly([[x, yb], [x + w, yb], [x, yb - h]], c); };
const triB = (x, yb, w, h, c, lw = 4) => { if (w > 2) add(`<polygon points="${x},${yb} ${(x + w).toFixed(2)},${yb} ${x},${(yb - h).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${lw}" stroke-linejoin="miter"/>`); };
const PXY = W / 25, YB = 1120, H = 320;            // anni di vita: 25 anni = 840 px
const hOf = a => H * a / 25;
export function scena(t) {
  titolo(t, 'ORIZZONTE · ITALIA', 1e9);
  // —— blocco 1: anni di vita dopo i 65 ——
  etichetta(t, 0.16, 'SPERANZA DI VITA A 65 ANNI · 2024', 6.2);
  numero(t, 0.16, '21 anni', 6.2);
  etichetta(t, 6.24, 'NEL 1990', 9.15);
  numero(t, 8.13, '17 anni', 9.15);
  etichetta(t, 9.2, 'DONNE · PROIEZIONE 2050', 14.0);
  numero(t, 11.64, 'quasi 25', 14.0);
  const kT = k(t, 0.3, 18.8, 0.8);
  { const f = mov(ph(t, 11.4, 12.4)), kk = k(t, 11.4, 14.1, 0.3); if (f > 0 && kk > 0) { const a = lerp(21.4, 24.7, f); tri(X, YB, a * PXY, hOf(a), P.perno); } }
  if (kT > 0) tri(X, YB, 21.4 * PXY * kT, hOf(21.4) * kT, P.protagonista);
  { const kk = k(t, 8.0, 14.1, 0.5); if (kk > 0) triB(X, YB, 17.2 * PXY * kk, hOf(17.2) * kk, P.crema); }
  // —— blocco 2: non tutti in salute ——
  etichetta(t, 14.08, 'ANNI IN BUONA SALUTE · A 65 ANNI', 18.75);
  numero(t, 17.84, '13 anni', 18.75);
  { const f = mov(ph(t, 17.84, 18.5)); if (f > 0 && kT > 0) { const a = 21.4, x13 = X + 13.1 * PXY, w = a * PXY - 13.1 * PXY, h = hOf(a) * (1 - 13.1 / a);
      tri(x13 + w * (1 - f), YB, w * f, h * f, P.manca); } }
  scritta(t, 15.0, X, YB + 50, 22, 600, 'ANNI DOPO I 65', { out: 18.8, di: 0.3 });
  etichetta(t, 18.8, 'LIMITI NELLE ATTIVITÀ DI OGNI GIORNO', 26.9);
  numero(t, 20.16, '4 su 10', 24.1);
  numero(t, 25.6, '7 su 10', 26.9);
  const r = 38, step = 84;
  for (let row = 0; row < 2; row++) for (let i = 0; i < 10; i++) {
    const cx = X + r + i * step, cy = row ? 1180 : 880;
    const kk = k(t, (row ? 24.16 : 19.0) + i * 0.03, 26.9, 0.35); if (kk <= 0) continue;
    disc(cx, cy, r * kk, P.griglia);
    const n = row ? 7 : 4, tm = row ? 25.6 : 20.16;
    if (i < n) disc(cx, cy, r * kk * k(t, tm + i * 0.06, 1e9, 0.3), P.manca);
  }
  scritta(t, 19.2, X, 810, 22, 600, '65 ANNI E PIÙ', { out: 26.9, di: 0.3 });
  scritta(t, 24.3, X, 1110, 22, 600, '85 ANNI E PIÙ', { out: 26.9, di: 0.3 });
  // —— blocco 3: la borsa non sale in linea retta ——
  etichetta(t, 26.96, 'BORSA USA · RENDIMENTO DI OGNI ANNO 1928–2025', 37.05);
  numero(t, 33.6, '26 su 98', 37.05);
  etichetta(t, 37.12, 'IN PERDITA DUE O PIÙ ANNI DI FILA', 40.5);
  numero(t, 37.12, '4 volte', 40.5);
  const bw = W / 98, Y0 = 1020, SC = 520;
  const RUNS = [[1929, 1932], [1939, 1941], [1973, 1974], [2000, 2002]];
  const inRun = y => RUNS.some(([a, b]) => y >= a && y <= b);
  const dimPos = mov(ph(t, 33.6, 34.2)), dimNeg = mov(ph(t, 37.12, 37.8));
  SP.forEach(([y, v], i) => {
    const kk = k(t, 29.6 + i * 0.012, 40.5 + i * 0.003, 0.4); if (kk <= 0) return;
    const h = Math.abs(v) * SC * kk, x = X + i * bw;
    let c = v < 0 ? P.manca : P.protagonista;
    if (v >= 0 && dimPos > 0.5) c = P.griglia;
    if (v < 0 && !inRun(y) && dimNeg > 0.5) c = P.griglia;
    rect(x, v < 0 ? Y0 : Y0 - h, bw - 2, h, c);
  });
  { const kk = k(t, 29.8, 40.5, 0.5); if (kk > 0) rect(X, Y0 - 1.5, W * kk, 3, P.crema); }
  scritta(t, 30.0, X, Y0 + 300, 22, 600, '1928', { out: 40.5, di: 0.3 });
  scritta(t, 30.0, X + W, Y0 + 300, 22, 600, '2025', { out: 40.5, di: 0.3, anchor: 'end' });
  // esempio ipotetico: 100.000 € ciascuno, 5.000 € l'anno, stessi rendimenti in ordine inverso
  etichetta(t, 40.56, 'ESEMPIO IPOTETICO · PRELIEVO 5.000 € L’ANNO', 51.55);
  numero(t, 41.68, '100.000 €', 47.2);
  numero(t, 47.28, 'Dopo 10 anni', 51.55);
  const L0 = lato(100000), yb = 1220, xa = X, xb = X + 450;
  const m = mov(ph(t, 47.3, 48.6));
  const la = L0 * Math.sqrt(lerp(1, 73322 / 100000, m)), lb = L0 * Math.sqrt(lerp(1, 100678 / 100000, m));
  { const kk = k(t, 40.7, 51.55, 0.5); if (kk > 0) { rect(xa, yb - la * kk, la * kk, la * kk, m > 0.5 ? P.manca : P.campo); rect(xb, yb - lb * kk, lb * kk, lb * kk, m > 0.5 ? P.protagonista : P.campo); } }
  scritta(t, 41.0, xa, yb + 50, 22, 600, 'RIBASSI ALL’INIZIO', { out: 51.55, di: 0.3 });
  scritta(t, 41.0, xb, yb + 50, 22, 600, 'RIBASSI ALLA FINE', { out: 51.55, di: 0.3 });
  scritta(t, 48.72, xa, yb - L0 - 40, 56, 800, '73.000 €', { out: 51.55, di: 0.3 });
  scritta(t, 50.76, xb, yb - L0 - 40, 56, 800, '100.000 €', { out: 51.55, di: 0.3 });
  // chiusura (cornice) sulla figura del primo blocco: gli anni di vita
  { const kk = k(t, 51.7, 1e9, 0.7); if (kk > 0) tri(X, YB, 21.4 * PXY * kk, hOf(21.4) * kk, P.protagonista); }
  chiusura(t, 51.68, ['Più vita,', 'orizzonte più lungo.'], 1e9);
}
