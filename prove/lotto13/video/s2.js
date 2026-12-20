// 2 · BREVE · R6.5 · Se la BCE alza i tassi, il conto rende di più? Rubrica «Il costo invisibile», struttura B, leva
// liquidità e riserva. Domanda unica: tra giugno 2022 e settembre 2023, quanto sono saliti in Italia i tassi delle
// famiglie mentre la BCE alzava di 4,5 punti? → conti vincolati +3,0, mutui +2,2, conto corrente +0,3.
// Scheda D-R6.5-001 (BCE MIR, nuove operazioni famiglie Italia; FM tasso sui depositi presso la banca centrale).
// Forme: quattro piani inclinati (rialzo in punti, 88 px per punto) con un cerchio che sale lungo la pendenza fino al
// livello raggiunto; quadratino alla base = livello di giugno 2022. Corsie: i cerchi salgono dentro la propria colonna;
// nomi sotto la base.
import { P, scritta, disc, poly, rect, mov, ph, lerp, linea, add } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(21.92, 1.2);
const BASE = 1240, PX = 88, CW = 170;
const C = [ // rialzo, colore, nome, tempi parola (inizio, fine)
  { d: 4.5, c: P.crema, n: 'BCE', a: 0.08, b: 1.44 },
  { d: 3.04, c: P.protagonista, n: 'VINCOLATI', a: 12.4, b: 14.56 },
  { d: 2.16, c: P.campo, n: 'MUTUI', a: 14.64, b: 16.72 },
  { d: 0.30, c: P.perno, n: 'CONTO', a: 3.2, b: 4.08 },
];
const XS = [X + 10, X + 10 + 215, X + 10 + 430, X + 10 + 645];
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'ITALIA · FAMIGLIE · GIUGNO 2022 → SETTEMBRE 2023', { di: 0.3 });
  etichetta(t, 0.08, 'TASSO BCE SUI DEPOSITI', 3.2); numero(t, 0.08, '+4,5 punti', 3.2);
  etichetta(t, 3.2, 'TASSO SUL CONTO CORRENTE', 11.8); numero(t, 3.2, '+0,3 punti', 11.8);
  etichetta(t, 11.8, 'NUOVI CONTI VINCOLATI', 14.64); numero(t, 12.4, '+3 punti', 14.64);
  etichetta(t, 14.64, 'NUOVI MUTUI', 16.8); numero(t, 14.64, 'più di 2 punti', 16.8);
  etichetta(t, 16.8, 'LA BCE DECIDE IL SUO TASSO · LA BANCA QUELLO DEL CONTO', 1e9);
  apri(t, 504, 1000, { a: 16.8, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.0, 0.8, X, BASE, X + W, BASE, 3, P.crema);
  // riferimento: il livello del rialzo BCE si allunga su tutte le colonne (da «settembre»)
  linea(t, 7.76, 8.9, X, BASE - 4.5 * PX - 1.5, X + W, BASE - 4.5 * PX - 1.5, 2, P.crema);
  // fantasmi: se il rialzo fosse passato tutto (da «altrove»), contorno del piano inclinato alto 4,5 punti
  for (let i = 1; i < 4; i++) {
    const g = mov(ph(t, 9.68 + i * 0.15, 10.5 + i * 0.15)); if (g <= 0) continue;
    const x0 = XS[i], x1 = x0 + CW;
    add(`<polygon points="${x0},${BASE - 1.5} ${x1},${BASE - 1.5} ${x1},${(BASE - 1.5 - 4.5 * PX * g).toFixed(1)}" fill="none" stroke="${P.crema}" stroke-width="2"/>`);
  }
  C.forEach((c, i) => {
    const kk = k(t, c.a - 0.3, 1e9, 0.4); if (kk <= 0) return;
    const x0 = XS[i], x1 = x0 + CW, g = mov(voce(t, c.a, c.b + 0.4)), h = c.d * PX * g;
    rect(x0, BASE - 26 * kk, 26 * kk, 26 * kk, P.griglia);
    if (h > 0.5) poly([[x0, BASE - 1.5], [lerp(x0, x1, g), BASE - 1.5], [lerp(x0, x1, g), BASE - 1.5 - h]], c.c);
    // il cerchio sale lungo la pendenza
    const xr = lerp(x0, x1, g), yr = BASE - 1.5 - h;
    const nx = -h, ny = (x1 - x0) * g, L = Math.hypot(nx, ny) || 1;
    disc(xr - 24 * (-nx / L) * 0 + 0, yr - 24, 22 * kk, c.c === P.crema ? P.secondario : P.crema);
  });
  chiudi();
  C.forEach((c, i) => pic(t, c.a - 0.2, XS[i] + CW / 2, BASE + 44, c.n, { anchor: 'middle' }));
}
