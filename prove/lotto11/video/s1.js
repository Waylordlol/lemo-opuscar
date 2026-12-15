// 1 · BREVE · R4.4 · Oggi si guadagna più di trent'anni fa? Rubrica «Falsi miti», struttura A.
// Domanda unica: lo stipendio medio italiano del 2025 compra più di quello del 1990? → No: in euro è più del doppio,
// ai prezzi di oggi un po' meno. Scheda D-R4.4-001 (OCSE, stipendio medio annuo, Italia): euro correnti 1990 14.452,
// 2000 21.767, 2010 28.328, 2025 34.733; ai prezzi del 2025: 35.462, 35.762, 37.264, 34.733.
// Forme: barre verdi = euro in busta (altezza in scala, 1 px = 68,6 €); all'«ai prezzi di oggi» le barre diventano
// fantasmi (contorno crema) e dentro crescono le barre sabbia del potere d'acquisto. Il triangolo del tempo corre sotto
// la linea di base (corsia y 1250–1278, nessuna scritta: gli anni stanno sotto, a y 1320). Il disco sabbia corre sulla
// linea del 1990 fino al 2025 (corsia y 690–745, nessuna scritta lì) e mostra il piccolo scarto rosa.
import { P, scritta, rect, disc, poly, mov, ph, lerp, linea, seg } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
export const DUR = dur(28.08, 1.2);
const BASE = 1240, S = 540 / 37264, H = v => v * S;
const CXS = [189, 399, 609, 819], BW = 150;
const NOM = [14452, 21767, 28328, 34733], REA = [35462, 35762, 37264, 34733];
const TN = [[0.3, 1.0], [11.36, 13.04], [13.24, 15.44], [0.6, 1.3]];          // 1990 e 2025 crescono sul «più del doppio», 2000 e 2010 quando la voce li dice
const ANNI = ['1990', '2000', '2010', '2025'];
const TF = 15.52;                                                              // «Ma ai prezzi di oggi»
export function scena(t) {
  titolo(t, 'STIPENDIO MEDIO ANNUO · ITALIA', 1e9);
  etichetta(t, 0.15, 'IN EURO, DAL 1990 AL 2025', 6.76);   numero(t, 0.15, 'più del doppio', 6.76);
  etichetta(t, 6.76, 'NEL 1990', 9.24);                    numero(t, 6.76, '14.500 €', 9.24);
  etichetta(t, 9.24, 'NEL 2025', 11.19);                   numero(t, 9.24, 'quasi 35.000 €', 11.19);
  etichetta(t, 11.19, 'NEL 2000', 13.08);                  numero(t, 11.19, '22.000 €', 13.08);
  etichetta(t, 13.08, 'NEL 2010', 15.52);                  numero(t, 13.08, '28.000 €', 15.52);
  etichetta(t, 15.52, 'QUELLI DEL 1990, AI PREZZI DI OGGI', 20.56); numero(t, 17.92, '35.500 €', 20.56);
  etichetta(t, 20.56, 'LO STIPENDIO DEL 2025 COMPRA', 24.32); numero(t, 22.24, "un po' meno", 24.32);
  etichetta(t, 24.32, 'VERDE: IN EURO · SABBIA: AI PREZZI DI OGGI', 1e9);

  apri(t, 504, 1000, { a: 24.32, b: DUR - 0.25, max: 0.05 });
  // linea di base e anni (sotto la corsia del triangolo)
  linea(t, 0.3, 1.4, X, BASE, X + W, BASE, 5, P.crema);
  ANNI.forEach((a, i) => scritta(t, TN[i][0], CXS[i], 1322, 24, 600, a, { anchor: 'middle', di: 0.3 }));
  // barre in euro: crescono con la voce; dopo «ai prezzi di oggi» restano solo come contorno (fantasma)
  const kf = mov(ph(t, TF, TF + 0.9));
  for (let i = 0; i < 4; i++) {
    const [a, b] = TN[i], h = H(NOM[i]) * mov(voce(t, a, b));
    if (h <= 0) continue;
    const x = CXS[i] - BW / 2;
    rect(x, BASE - h * (1 - kf), BW, h * (1 - kf), P.protagonista);
    if (kf > 0) bordoR(x, BASE - h, BW, h, 4, P.crema);
  }
  // barre ai prezzi di oggi: 1990 cresce con la voce, 2000, 2010 e 2025 subito dopo (numeri di passaggio)
  const TR = [[17.92, 20.48], [20.0, 21.0], [20.2, 21.2], [20.4, 21.4]];   // 2025: uguale al contorno (euro di oggi)
  for (let i = 0; i < 4; i++) {
    const h = H(REA[i]) * mov(voce(t, TR[i][0], TR[i][1])); if (h <= 0) continue;
    const x = CXS[i] - BW / 2 + 14, w = BW - 28;
    rect(x, BASE - h, w, h, P.perno);
  }
  // il livello del 1990 si allunga fino al 2025: il disco corre sulla linea e lo scarto diventa rosa
  const yl = BASE - H(REA[0]);
  linea(t, 21.0, 22.6, CXS[0] - BW / 2, yl, CXS[3] + BW / 2, yl, 3, P.crema);
  const kg = mov(ph(t, 22.6, 23.4));
  if (kg > 0) rect(CXS[3] - BW / 2, yl, BW, (H(REA[0]) - H(REA[3])) * kg, P.manca);
  const kd = k(t, 20.9, 1e9, 0.35), dx = lerp(CXS[0], CXS[3], mov(ph(t, 21.0, 22.6)));
  if (kd > 0) disc(dx, yl - 26, 18 * kd, P.perno);
  // triangolo del tempo: avanza mentre si costruiscono le barre in euro, poi torna al 1990 per il confronto
  let px = CXS[0];
  px = lerp(px, CXS[3], mov(ph(t, 9.24, 10.6)));
  px = lerp(px, CXS[1], mov(ph(t, 11.19, 12.0)));
  px = lerp(px, CXS[2], mov(ph(t, 13.08, 13.9)));
  px = lerp(px, CXS[0], mov(ph(t, 16.0, 17.6)));
  px = lerp(px, CXS[3], mov(ph(t, 21.0, 22.6)));
  const kt = k(t, 6.7, 1e9, 0.35);   // il triangolo indica il 1990 (6,8 s) e il 2025 (9,2 s) quando la voce li dice
  if (kt > 0) poly([[px - 15 * kt, BASE + 38], [px + 15 * kt, BASE + 38], [px, BASE + 10]], P.perno);
  chiudi();
}
