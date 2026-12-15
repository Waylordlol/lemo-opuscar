// 4 · BREVE · I6.2 · Mescolare azioni e titoli toglie le perdite? Rubrica «Controintuitivo», struttura B.
// Domanda unica: con una parte in titoli di Stato, cambiano gli anni in perdita della borsa USA? → gli anni con perdite oltre
// il 10% scendono da 12 a 3 (98 anni, 1928–2025), gli anni in perdita restano quasi gli stessi (da 26 a 20).
// Scheda D-I6.2-001 (Damodaran, S&P 500 con dividendi e titoli di Stato USA a 10 anni, ribilanciamento annuo):
// azioni 100/80/60/40%: anni sotto −10% 12/9/6/3; anni in perdita 26/25/21/20.
// Forme: spicchi = la composizione (verde azioni, sabbia titoli); sotto la linea un semicerchio per anno (conteggio):
// pieno rosa = perdita oltre il 10%, contorno crema = perdita più piccola. Nessun elemento corre: niente corsie; le scritte
// stanno tra spicchi e linea (y 865).
import { P, scritta, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, spicchio, semi } from './lib9.js';
import { add } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = dur(26.56, 1.2);
const CXS = [189, 399, 609, 819], AZ = [1, 0.8, 0.6, 0.4], GR = [12, 9, 6, 3], TOT = [26, 25, 21, 20];
const LAB = ['TUTTO AZIONI', '1/5 TITOLI', '2/5 TITOLI', '3/5 TITOLI'];
const T0 = [0.16, 11.5, 13.6, 1.2];                     // quando entra ogni colonna
const PY = 735, PR = 90, LY = 895, rs = 19, ds = 44;
const semiC = (cx, cy, r, c) => { if (r > 1) add(`<path d="M${(cx - r + 1).toFixed(2)},${cy} A${(r - 1).toFixed(2)},${(r - 1).toFixed(2)} 0 0 0 ${(cx + r - 1).toFixed(2)},${cy}" fill="none" stroke="${c}" stroke-width="2"/>`); };
export function scena(t) {
  titolo(t, 'BORSA USA · DAL 1928 AL 2025', 1e9);
  etichetta(t, 0.16, 'ANNI CON PERDITE OLTRE IL 10%', 15.44); numero(t, 0.16, 'da 12 a 3', 11.5);
  numero(t, 11.5, '9', 13.6); numero(t, 13.6, '6', 15.44);
  etichetta(t, 15.44, 'ANNI CHIUSI IN PERDITA, SU 98', 20.43); numero(t, 18.6, 'da 26 a 20', 20.43);
  etichetta(t, 20.43, 'ROSA: PERDITE OLTRE IL 10% · CONTORNO: PIÙ PICCOLE', 1e9);
  linea(t, 0.2, 1.2, X, LY, X + W, LY, 4, P.crema);
  apri(t, 504, 980, { a: 20.43, b: DUR - 0.25, max: 0.05 });
  for (let c = 0; c < 4; c++) {
    const a = T0[c], kp = k(t, a, 1e9, 0.45); if (kp <= 0) continue;
    // spicchi: azioni verde da ore 12 in senso orario, titoli sabbia; ruotano piano (sempre in movimento)
    const rot = -Math.PI / 2 + 0.05 * Math.sin(t * 0.7 + c);
    spicchio(CXS[c], PY, PR * kp, rot, rot + Math.PI * 2 * AZ[c], P.protagonista);
    if (AZ[c] < 1) spicchio(CXS[c], PY, PR * kp, rot + Math.PI * 2 * AZ[c], rot + Math.PI * 2, P.perno);
    // anni con perdite oltre il 10%: semicerchi rosa, tre per riga, uno alla volta
    for (let j = 0; j < TOT[c]; j++) {
      const big = j < GR[c], aj = big ? a + 0.2 + j * 0.08 : 16.0 + j * 0.07 + c * 0.05;
      const kk = mov(ph(t, aj, aj + 0.3)); if (kk <= 0) continue;
      const x = CXS[c] + ((j % 3) - 1) * ds, y = LY + 3 + Math.floor(j / 3) * ds;
      if (big) semi(x, y, rs * kk, false, P.manca); else semiC(x, y, rs * kk, P.crema);
    }
  }
  chiudi();
  LAB.forEach((s, c) => scritta(t, T0[c] + 0.1, CXS[c], 865, 20, 600, s, { anchor: 'middle', di: 0.3 }));
}
