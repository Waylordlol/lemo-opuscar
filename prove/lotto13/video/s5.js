// 5 · BREVE · R3.4 · Le spese fisse sono davvero fisse? Rubrica «Il costo invisibile», struttura A, leva costi.
// Domanda unica: quanto è cambiato in Italia il prezzo dell'elettricità, per la stessa quantità, da gennaio 2021?
// → gennaio 2022 +60%, luglio 2022 quasi il doppio, ottobre 2022 più di tre volte (indice 112,5 → 182,3 → 213,6 →
// 384,8). Scheda D-R3.4-001 (Eurostat prc_hicp_midx, CP0451 Elettricità, Italia, 2015 = 100).
// Forme: quadrato = la stessa quantità di luce (fisso); colonna = la spesa per quella quantità (altezza = prezzo,
// 170 px = gennaio 2021), la parte sopra il livello di partenza in rosa; cerchio = il prezzo che sale in cima alla
// colonna; triangolo = il mese che avanza sulla linea del tempo. Corsie: il cerchio sale sopra la colonna
// (x 600–780), il triangolo corre su y 1300–1330: nessuna scritta lì.
import { P, scritta, disc, poly, rect, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, quad, bordoR } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(20.32, 1.2);
const BASE = 1170, U = 140, SQX = 170, CX0 = 600, CWd = 180;
const V = [[0, 1], [0.08, 1.62], [10.76, 1.90], [13.44, 3.42]];   // rapporto rispetto a gennaio 2021
const M = [[0, 0], [0.08, 12], [10.76, 18], [13.44, 21]];         // mesi da gennaio 2021
const tx = m => X + 60 + m / 21 * (W - 120), LY = 1268;
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'ITALIA · PREZZO DELL’ELETTRICITÀ · STESSA QUANTITÀ', { di: 0.3 });
  etichetta(t, 0.08, 'GENNAIO 2022 · RISPETTO A GENNAIO 2021', 9.25); numero(t, 0.08, '+60% in un anno', 9.25);
  etichetta(t, 9.25, 'LUGLIO 2022', 13.44); numero(t, 11.56, 'quasi il doppio', 13.44);
  etichetta(t, 13.44, 'OTTOBRE 2022', 15.92); numero(t, 14.32, 'più di 3 volte', 15.92);
  etichetta(t, 15.92, 'FISSA LA QUANTITÀ · NON IL PREZZO', 1e9);
  apri(t, 540, 1000, { a: 15.92, b: DUR - 0.25, max: 0.05 });
  let r = 1, m = 0;
  for (let j = 1; j < V.length; j++) { const a = V[j], d = j === 1 ? 1.4 : 1.0;
    if (t >= a[0]) { const g = mov(ph(t, a[0], a[0] + d)); r = lerp(V[j - 1][1], a[1], g); m = lerp(M[j - 1][1], M[j][1], g); } }
  // la quantità: un quadrato che resta
  const kq = k(t, 0.0, 1e9, 0.5);
  quad(SQX, BASE - U, U, kq, P.campo);
  // la spesa: colonna di base U (gennaio 2021) più la parte in più
  const kc = k(t, 0.2, 1e9, 0.5);
  rect(CX0, BASE - U * kc, CWd, U * kc, P.protagonista);
  if (r > 1) rect(CX0, BASE - U * r, CWd, U * (r - 1), P.manca);
  // fantasma del livello di partenza
  if (r > 1.05) bordoR(CX0 - 10, BASE - U - 1, CWd + 20, 2, 2, P.crema);
  disc(CX0 + CWd / 2, BASE - U * r - 34, 26 * kc, P.perno);
  // linea del tempo con il triangolo del mese
  linea(t, 0.3, 1.1, tx(0), LY, tx(21), LY, 3, P.crema);
  const kt = k(t, 0.5, 1e9, 0.4);
  if (kt > 0) poly([[tx(m) - 16, LY + 28], [tx(m) + 16, LY + 28], [tx(m), LY + 6]], P.perno);
  chiudi();
  pic(t, 0.4, SQX + U / 2, BASE + 38, 'QUANTITÀ', { anchor: 'middle' });
  pic(t, 0.6, CX0 + CWd / 2, BASE + 38, 'SPESA', { anchor: 'middle' });
  pic(t, 0.8, tx(0), LY + 62, 'GEN 2021', { anchor: 'start', size: 18 });
  pic(t, 0.9, tx(21), LY + 62, 'OTT 2022', { anchor: 'end', size: 18 });
}
