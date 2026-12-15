// 8 · MEDIO · I2.3 · Dopo un crollo basta un rialzo uguale? Rubrica «Controintuitivo», struttura B.
// Domanda unica: dopo una perdita del 37%, quanto serve per tornare al punto di partenza? Scheda D-I2.3-001 (Damodaran,
// S&P 500 con dividendi): 100 → 63,4 (2008) → 79,9 (2009) → 91,7 (2010) → 93,7 (2011) → 108,6 (2012); serviva +57,6%.
// Forme (repertorio 15/12): piani inclinati (un poligono per anno, l'altezza è il valore, scala 9 px per punto); la palla
// sabbia rotola sul percorso (la sua corsia è la fascia sopra i piani: nessuna scritta lì); la barra verticale sabbia misura
// quanto serve per tornare a 100; la linea crema è il punto di partenza. Anni sotto la linea di base (fuori corsia).
import { P, scritta, rect, disc, poly, mov, ph, lerp, linea, cl } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi } from './lib9.js';
export const DUR = dur(35.92, 1.2);
const LV = [100, 63.4, 79.9, 91.7, 93.7, 108.6], XS = [274, 394, 514, 634, 754, 874];
const BASE = 1250, Y = p => BASE - (p - 50) * 9;                 // 100 → 800
const COL = [P.manca, P.campo, P.campo, P.campo, P.protagonista];
const PIANO = [[7.84, 10.81], [4.93, 7.56], [19.2, 21.88], [21.92, 24.25], [24.32, 27.16]];   // quando si disegna ogni anno
function piano(t, i) {
  const [a, b] = PIANO[i], q = mov(ph(t, a, b)); if (q <= 0) return;
  const xa = XS[i], xb = lerp(XS[i], XS[i + 1], q), yb = lerp(Y(LV[i]), Y(LV[i + 1]), q);
  poly([[xa, Y(LV[i])], [xb, yb], [xb, BASE], [xa, BASE]], COL[i]);
}
export function scena(t) {
  titolo(t, 'BORSA USA · DAL 2008 AL 2012', 1e9);
  etichetta(t, 0.16, 'ALLA FINE DEL 2009', 4.933);  numero(t, 0.16, '−20%', 6.84);
  etichetta(t, 4.933, 'NEL 2009', 7.84);             numero(t, 6.84, '+26%', 9.84);
  etichetta(t, 7.84, 'NEL 2008', 14.8);              numero(t, 9.84, '−37%', 14.8);
  etichetta(t, 14.8, 'PER TORNARE ALLA PARTENZA', 19.2); numero(t, 17.48, 'quasi +58%', 20.96);
  etichetta(t, 19.2, 'NEL 2010', 21.92);             numero(t, 20.96, '+15%', 23.92);
  etichetta(t, 21.92, 'NEL 2011', 24.32);            numero(t, 23.92, '+2%', 26.16);
  etichetta(t, 24.32, 'DI NUOVO SOPRA LA PARTENZA', 1e9); numero(t, 26.16, '2012', 1e9);
  apri(t, 540, 1000, { a: 29.25, b: DUR - 0.25, max: 0.05 });
  // linea di base e anni (sotto, fuori dalla corsia della palla)
  linea(t, 0.3, 1.4, X, BASE, X + W, BASE, 5, P.crema);
  ['2008', '2009', '2010', '2011', '2012'].forEach((a, i) => scritta(t, [7.84, 4.933, 19.2, 21.92, 24.32][i], (XS[i] + XS[i + 1]) / 2, BASE + 40, 22, 600, a, { anchor: 'middle', di: 0.3 }));
  for (let i = 0; i < 5; i++) piano(t, i);
  // punto di partenza: linea crema a quota 100, etichetta a sinistra prima dell'inizio del percorso
  linea(t, 0.3, 1.6, X, Y(100), X + W, Y(100), 3, P.crema);
  scritta(t, 0.6, X, Y(100) - 14, 20, 600, 'PARTENZA', { di: 0.3 });
  // quanto serve: barra sabbia da 63,4 a 100 alla fine del 2008 (+57,6% di 63,4)
  const kb = mov(ph(t, 14.83, 18.4));
  if (kb > 0) rect(XS[1] - 7, Y(63.4) - (Y(63.4) - Y(100)) * kb, 14, (Y(63.4) - Y(100)) * kb, P.perno);
  // la palla: a fine 2009 subito (struttura B), torna al 2008 durante il crollo, poi risale anno per anno
  let s;                                    // posizione sul percorso in «anni» (0 = inizio 2008)
  if (t < 7.84) s = 2; else if (t < 10.81) s = lerp(2, 1, mov(ph(t, 7.84, 10.4))); else s = 1;
  s = lerp(s, 2, mov(ph(t, 19.2, 19.9)));
  s = lerp(s, 3, mov(ph(t, 20.16, 21.88))); s = lerp(s, 4, mov(ph(t, 22.04, 24.25))); s = lerp(s, 5, mov(ph(t, 25.24, 27.16)));
  const i = Math.min(4, Math.floor(s)), f = s - i, px = lerp(XS[i], XS[i + 1], f), py = lerp(Y(LV[i]), Y(LV[i + 1]), f);
  disc(px, py - 22, 20 * k(t, 0.16, 1e9, 0.4), P.perno);
  chiudi();
}
