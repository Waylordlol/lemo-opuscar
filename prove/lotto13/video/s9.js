// 9 · BREVE · P10.6 · Restare autonomi è un problema di pochi? Rubrica «Controintuitivo», struttura A, leva protezione.
// Domanda unica: quante persone hanno gravi limitazioni nelle attività di tutti i giorni, decennio dopo decennio?
// → 55–64 anni 1 su 20 (5,0%), 65–74 7 su 100 (7,0%), 75–84 13 su 100 (13,2%), 85+ quasi 1 su 3 (31,5%).
// Scheda D-P10.6-001 (Eurostat hlth_silc_12, Italia 2025, limitazione grave, entrambi i sessi; calcoli/D-P10.6-001.py).
// Forme: venti cerchi = venti persone (uno sabbia); gradini = quota per fascia d'età (15 px per punto); triangoli
// verdi chiari = il salto rispetto al decennio prima; cerchio sabbia = chi sale i gradini; sulla conclusione i gradini
// si stringono e resta il piano inclinato che li unisce. Corsie: il cerchio sale sopra i gradini; età sotto la base.
import { P, disc, rect, poly, mov, ph, lerp, linea, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(26.0, 1.2);
const Z = 1210, PX = 15, SW = 190;
const S = [
  { v: 5.0, a: 9.6, et: '55–64' }, { v: 7.0, a: 12.56, et: '65–74' },
  { v: 13.2, a: 16.32, et: '75–84' }, { v: 31.5, a: 19.28, et: '85 E OLTRE' },
];
const sx = i => 104 + i * 210;
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'ITALIA · 2025 · GRAVI LIMITAZIONI PER SALUTE', { di: 0.3 });
  etichetta(t, 0.08, 'TRA 55 E 64 ANNI', 11.04); numero(t, 0.08, '1 su 20', 11.04);
  etichetta(t, 11.04, 'TRA 65 E 74 ANNI', 14.06); numero(t, 12.56, '7 su 100', 14.06);
  etichetta(t, 14.06, 'TRA 75 E 84 ANNI', 17.92); numero(t, 16.32, '13 su 100', 17.92);
  etichetta(t, 17.92, 'DOPO GLI 85 ANNI', 20.8); numero(t, 19.28, 'quasi 1 su 3', 20.8);
  etichetta(t, 20.8, 'OGNI DECENNIO PESA DI PIÙ', 1e9);
  apri(t, 504, 1000, { a: 20.8, b: DUR - 0.25, max: 0.05 });
  // venti persone, una con gravi limitazioni; poi si raccolgono nel primo gradino
  const kg = 1 - mov(ph(t, 9.4, 10.3));
  if (kg > 0) for (let i = 0; i < 20; i++) {
    const x = 129 + (i % 10) * 88, y = 820 + Math.floor(i / 10) * 92;
    const g = mov(ph(t, 0.1 + i * 0.05, 0.5 + i * 0.05)) * kg;
    const tx = lerp(sx(0) + SW / 2, x, kg), tyy = lerp(Z - 40, y, kg);
    if (i === 0) disc(tx, tyy, 34 * g * (1 + 0.06 * Math.sin(t * 2)), P.perno); else anello(tx, tyy, 34 * g, 3, P.crema);
  }
  // gradini
  const kc = mov(ph(t, 20.8, 22.2));                       // sulla conclusione i gradini si stringono
  const h = S.map(s => s.v * PX * mov(voce(t, s.a, s.a + 1.0)) * (1 + 0.01 * Math.sin(t * 1.3)));
  linea(t, 9.5, 10.2, X, Z, X + W, Z, 3, P.crema);
  // piano inclinato che unisce le cime (sulla conclusione)
  if (kc > 0) {
    const pts = [[sx(0), Z]]; S.forEach((s, i) => pts.push([sx(i) + SW / 2, Z - h[i]])); pts.push([sx(3) + SW, Z - h[3]], [sx(3) + SW, Z]);
    poly(pts.map(([x, y]) => [x, lerp(Z, y, kc)]), P.campo);
  }
  for (let i = 0; i < 4; i++) {
    if (h[i] <= 0) continue;
    const w = lerp(SW, 26, kc), x = sx(i) + (SW - w) / 2;
    rect(x, Z - h[i], w, h[i], P.protagonista);
    // il salto rispetto al decennio prima
    if (i > 0 && h[i] > h[i - 1] && kc < 1) poly([[x, Z - h[i - 1]], [x + w, Z - h[i]], [x, Z - h[i]]], P.secondario);
  }
  // chi sale: il cerchio sulla cima del gradino attuale
  let c = 0; for (let i = 1; i < 4; i++) if (t >= S[i].a) c = i;
  const gm = mov(ph(t, S[c].a, S[c].a + 0.9));
  const x0 = sx(Math.max(0, c - 1)) + SW / 2, y0 = Z - h[Math.max(0, c - 1)];
  if (t >= 10.0) disc(lerp(x0, sx(c) + SW / 2, c ? gm : 1), lerp(y0, Z - h[c], c ? gm : 1) - 30, 22 * k(t, 10.0, 1e9, 0.4), P.perno);
  chiudi();
  S.forEach((s, i) => pic(t, s.a - 0.1, sx(i) + SW / 2, Z + 44, s.et, { anchor: 'middle' }));
}
