// 5 · BREVE · R5.1 · Un imprevisto pesa uguale su tutti? Rubrica «Il costo invisibile», struttura A, leva liquidità e riserva.
// Domanda unica: chi non riuscirebbe a pagare una spesa imprevista con i propri soldi, per tipo di famiglia? → Italia
// 2025: coppia senza figli 1 su 5 (20,7%), chi vive da solo 1 su 3 (33,2%), genitore solo con figli più di 4 su 10
// (42,5%). Scheda D-R5.1-001 (Eurostat ilc_mdes04).
// Forme: griglia di 100 quadratini = 100 persone (21, 33, 43 colorati: tre strati che si sommano); sopra, la famiglia
// del momento: cerchi = adulti, semicerchi = figli; sulla conclusione resta un solo cerchio grande sopra la griglia.
// Corsie: le famiglie si spostano in orizzontale nella fascia y 650–800 (niente scritte); griglia y 820–1332.
import { P, disc, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, griglia100, semi } from './lib9.js';
export const DUR = dur(21.52, 1.2);
const Y0 = 820, FY = 770, CX = 540;
export function scena(t) {
  etichetta(t, 0.08, 'SPESA IMPREVISTA · 100 PERSONE', 6.16);
  etichetta(t, 6.16, 'ITALIA · 2025 · NON CE LA FA', 17.39);
  numero(t, 9.08, '1 su 5', 11.44); numero(t, 12.56, '1 su 3', 13.68); numero(t, 15.36, 'più di 4 su 10', 17.39);
  etichetta(t, 17.39, 'UN SOLO REDDITO IN CASA', 1e9);
  apri(t, 540, 1000, { a: 17.39, b: DUR - 0.25, max: 0.05 });
  griglia100(t, Y0, 0.3, 1e9, [
    { da: 0, a: 21, c: P.campo, t0: 9.08, dt: 0.03 },
    { da: 21, a: 33, c: P.perno, t0: 12.56, dt: 0.04 },
    { da: 33, a: 43, c: P.manca, t0: 15.36, dt: 0.05 },
  ], 44, 8);
  // famiglie: coppia (8,2–11,4), da solo (11,4–13,7), genitore con figli (13,7–17,4); poi un solo adulto, più grande
  const kc = k(t, 8.2, 11.44, 0.5), ks = k(t, 11.44, 13.68, 0.5), kg = k(t, 13.68, 17.39, 0.5), kf = k(t, 17.39, 1e9, 0.7);
  const dx = 30 * Math.sin(t * 0.9);
  if (kc > 0) { disc(CX - 46 + dx, FY - 40, 38 * kc, P.campo); disc(CX + 46 + dx, FY - 40, 38 * kc, P.campo); }
  if (ks > 0) disc(CX + dx, FY - 40, 38 * ks, P.perno);
  if (kg > 0) { disc(CX - 60 + dx, FY - 40, 38 * kg, P.manca); semi(CX + 10 + dx, FY - 2, 26 * kg, true, P.manca); semi(CX + 76 + dx, FY - 2, 26 * kg, true, P.manca); }
  if (kf > 0) disc(lerp(CX - 60, CX, mov(ph(t, 17.39, 18.6))) + dx, FY - 52, 50 * kf, P.manca);
  // durante la domanda: due adulti e un adulto solo si affacciano ai lati (chi la regge?)
  const kq = k(t, 3.5, 8.2, 0.5);
  if (kq > 0) { disc(X + 60, FY - 40, 30 * kq, P.campo); disc(X + 130, FY - 40, 30 * kq, P.campo); disc(X + W - 60, FY - 40, 30 * kq, P.perno); }
}
