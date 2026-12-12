// 2 · MEDIO · R6.4 + R6.2 · Il prezzo dei soldi fermi. Leva: liquidità e riserva.
// Schede D-R6.4-001 (BCE BSI, depositi a vista famiglie IT 888.659 M€ ott 2026), D-R6.4-002 (BCE DWA 2026-T2, quota depositi primo quintile 92,3%),
// D-R6.4-003 (BCE MIR 0,26% e HICP 5,6%, ott 2026), D-R6.2-001 (Eurostat HICP), D-R6.2-003 [C] (2003–2025: tasso medio 0,37%, prezzi +59,1%, reale −31,6%: 100 € → 68 €).
import { P, rect, disc, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, chiusura, k, quad, bordo } from './lib5.js';
const FINE = 36.16; export const DUR = Math.round((0.25 + FINE + 1.4) * 30) / 30;
export function scena(t) {
  titolo(t, 'RISERVA · ITALIA', 1e9);
  // —— blocco 1: oggi ——
  // 1. 889 miliardi: il quadrato pesa
  etichetta(t, 0.08, 'DEPOSITI A VISTA DELLE FAMIGLIE · OTT 2026', 5.9);
  numero(t, 0.08, '889 miliardi', 5.9, 150);
  const S = 560, yb = 1320;
  { const kk = k(t, 0.15, 5.95, 0.7); quad(X, yb - S, S, kk, P.campo); }
  // 2. famiglie meno ricche: 9 euro su 10 delle attività finanziarie sono depositi (10 quadrati, 9 pieni)
  etichetta(t, 5.99, 'FAMIGLIE MENO RICCHE · DEPOSITI / RISPARMI', 11.3);
  numero(t, 9.72, '9 € su 10', 11.3);
  const s = 150, g = 22;
  for (let i = 0; i < 10; i++) {
    const x = X + (i % 5) * (s + g), y = 760 + Math.floor(i / 5) * (s + g);
    const kk = k(t, 6.1 + i * 0.05, 11.35, 0.35); if (kk <= 0) continue;
    quad(x, y, s, kk, P.griglia);
    if (i < 9) quad(x, y, s, kk * k(t, 9.72 + i * 0.06, 1e9, 0.3), P.protagonista);
  }
  // 3. 0,26% contro 5,6%: due cerchi, area = tasso
  etichetta(t, 11.43, 'CONTO E PREZZI · OTTOBRE 2026', 18.0);
  numero(t, 12.88, '0,26%', 15.2);
  numero(t, 15.32, '0,26% · 5,6%', 18.0, 130);
  const R = 300, r = R * Math.sqrt(0.26 / 5.6), cy = 1030;
  { const kk = k(t, 15.32, 19.6, 0.7); disc(X + 260 + R, cy, R * kk, P.manca); }
  { const kk = k(t, 12.9, 19.6, 0.4); disc(X + r, cy + R - r, r * kk, P.perno); }
  scritta(t, 13.2, X, cy + R + 50, 22, 600, 'CONTO', { out: 19.6, di: 0.3 });
  scritta(t, 15.6, X + 260, cy + R + 50, 22, 600, 'PREZZI', { out: 19.6, di: 0.3 });
  // —— blocco 2: dal 2003 ——
  etichetta(t, 19.68, 'CONTO · MEDIA ANNUA 2003–2025', 25.5);
  numero(t, 23.52, '0,37%', 25.5);
  etichetta(t, 25.6, 'PREZZI · 2003–2025', 29.3);
  numero(t, 27.72, '+59%', 29.3);
  etichetta(t, 29.36, '100 € DEL 2003 · VALORE DI OGGI', 1e9 - 1);
  numero(t, 32.84, '68 €', 33.9);
  // 100 € = quadrato S2; i prezzi allargano la cornice (+59%), poi la cornice torna 100 e il quadrato scende a 68
  const S2 = 420, x0 = X, y0 = 1300;
  const fr = lerp(1, Math.sqrt(1.591), mov(ph(t, 27.72, 28.8))) ;
  const back = mov(ph(t, 32.84, 33.9));
  const side = S2 * lerp(fr, 1, back);
  const kin = k(t, 19.9, 1e9, 0.6);
  if (kin > 0) {
    const g2 = S2 * lerp(1, Math.sqrt(0.68), back) * kin;
    rect(x0, y0 - g2, g2, g2, P.protagonista);
    const kf = k(t, 25.7, 1e9, 0.4); if (kf > 0) bordo(x0, y0 - side * kf, side * kf, 4, back > 0 ? P.crema : P.manca);
  }
  scritta(t, 20.2, x0 + S2 * Math.sqrt(1.591) + 30, y0, 22, 600, '100 €', { out: 1e9, di: 0.3 });
  // chiusura (risposta indiretta al titolo) sulla figura ferma: il quadrato, come nel primo blocco
  chiusura(t, 34.0, ['Ferma, la riserva', 'perde valore.'], 1e9);
}
