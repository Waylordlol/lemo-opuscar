// 10 · BREVE · R4.2 · L'inflazione che sentiamo è quella vera? Rubrica «Falsi miti», struttura A, leva inflazione.
// Domanda unica: quanto si discostano inflazione percepita e misurata in Italia, a ottobre di ogni anno dopo il 2022?
// → 2022: 11% contro 12,5% (quasi esatta); 2023: 10 contro sotto il 2; 2024: 5 contro 1; 2025: 5 contro 1,3.
// Scheda D-R4.2-005 (BCE Consumer Expectations Survey, Italia, inflazione percepita negli ultimi 12 mesi, mediana;
// HICP Italia, variazione annua di ottobre).
// Forme: per ogni anno, anello crema = inflazione percepita (fantasma, area in scala: r = 28·√%) e disco sabbia =
// inflazione misurata, concentrici; triangolo sabbia che corre sulla linea del tempo y 1180 (corsia y 1150–1210, nessuna
// scritta lì); anni sopra la linea (y 1100).
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
export const DUR = dur(30.56, 1.2);
const CXs = [168, 392, 616, 840], CY = 900, rr = v => 28 * Math.sqrt(v);
const PER = [11.2, 10.1, 4.9, 5.0], MIS = [12.6, 1.8, 1.0, 1.3];
const TP = [[5.52, 6.3], [15.48, 15.9], [18.2, 18.6], [21.04, 21.5]], TM = [[8.88, 9.5], [12.88, 13.8], [19.04, 19.4], [23.04, 23.7]];
const TA = [1.28, 10.24, 16.64, 19.75], ANNI = ['2022', '2023', '2024', '2025'];
export function scena(t) {
  titolo(t, 'ITALIA · INFLAZIONE PERCEPITA E MISURATA', 1e9);
  etichetta(t, 0.07, 'PERCEPITA E MISURATA', 1.28); numero(t, 0.07, 'quasi esatta', 3.97);
  etichetta(t, 1.28, 'OTTOBRE 2022 · RINCARO IN UN ANNO', 10.24);
  numero(t, 5.52, 'sentita: 11%', 7.48); numero(t, 8.88, 'misurata: 12,5%', 10.24);
  etichetta(t, 10.24, 'OTTOBRE 2023', 16.64); numero(t, 12.88, 'misurata: sotto il 2%', 14.28); numero(t, 15.48, 'percepita: 10%', 16.64);
  etichetta(t, 16.64, 'OTTOBRE 2024', 19.75); numero(t, 18.2, '5% contro 1%', 19.75);
  etichetta(t, 19.75, 'OTTOBRE 2025', 24.32); numero(t, 21.04, 'percepita: 5%', 22.24); numero(t, 22.24, 'misurata: 1,3%', 24.32);
  etichetta(t, 24.32, 'CONTORNO: PERCEPITA · PIENO: MISURATA', 1e9);
  apri(t, 504, 1000, { a: 24.32, b: DUR - 0.25, max: 0.05 });
  for (let i = 0; i < 4; i++) {
    const kp = mov(voce(t, TP[i][0], TP[i][1])), km = mov(voce(t, TM[i][0], TM[i][1]));
    if (km > 0) disc(CXs[i], CY, rr(MIS[i]) * km, P.perno);
    if (kp > 0) anello(CXs[i], CY, rr(PER[i]) * kp, 4, P.crema);
  }
  // linea del tempo con il triangolo che va di anno in anno
  linea(t, 1.3, 2.2, CXs[0], 1180, CXs[3], 1180, 4, P.crema);
  let s = 0; for (let i = 1; i < 4; i++) s = lerp(s, i, mov(ph(t, TA[i], TA[i] + 0.8)));
  const kt = k(t, 1.5, 1e9, 0.4);
  if (kt > 0) { const x = lerp(CXs[0], CXs[3], s / 3) + 4 * Math.sin(t * 2.2); poly([[x - 18 * kt, 1200], [x + 18 * kt, 1200], [x, 1168]], P.perno); }
  chiudi();
  ANNI.forEach((a, i) => scritta(t, TA[i], CXs[i], 1100, 22, 600, a, { anchor: 'middle', di: 0.3 }));
}
