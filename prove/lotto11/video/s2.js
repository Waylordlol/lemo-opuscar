// 2 · BREVE · P4.1 · Un punto di tasso fa poca differenza? Rubrica «Il costo invisibile», struttura B.
// Domanda unica: quanto cambiano gli interessi di uno stesso mutuo con i tassi medi italiani di anni diversi? → da
// 131.000 € (2008, 5,69%) a 26.000 € (2020, 1,32%): cinque volte. Scheda D-P4.1-001 (BCE MIR, calcolo): 150.000 € in
// 25 anni, rata costante; 2012 4,02% → 88.000; 2016 2,19% → 45.000.
// Forme: quadrato verde = il mutuo (150.000 € = 330 × 330 px); sopra, rettangolo sabbia largo uguale = gli interessi
// (stessa scala: 1 px di altezza = 454,5 €). A ogni anno il rettangolo si abbassa e lascia il fantasma (contorno crema);
// alla fine cinque fette da 26.000 € riempiono il fantasma del 2008. Disco crema = il tasso (area in scala), a destra;
// la sua corsia (x 700–900, y 720–900) è libera da scritte: i tassi stanno sotto, a y 1000.
import { P, scritta, rect, disc, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
export const DUR = dur(25.28, 1.2);
const L = 330, QX = 150, QY = 1330 - L, HI = v => v / 150000 * L;
const INT = [131469, 88024, 44924, 26191], TASSO = [5.69, 4.02, 2.19, 1.32];
const TI = [[0.08, 2.44], [10.587, 11.77], [13.093, 14.49], [15.76, 16.966]];
const DX = 800, DY = 810, DR = r => 80 * Math.sqrt(r / 5.69);
export function scena(t) {
  titolo(t, 'MUTUO DI 150.000 € IN 25 ANNI', 1e9);
  etichetta(t, 0.08, 'INTERESSI · TASSO MEDIO ITALIANO DEL 2008', 8.8); numero(t, 0.08, '131.000 €', 3.6);
  numero(t, 3.6, '150.000 € di mutuo', 8.8);
  etichetta(t, 8.8, 'INTERESSI · TASSO MEDIO DEL 2012', 11.84); numero(t, 8.8, '88.000 €', 11.84);
  etichetta(t, 11.84, 'INTERESSI · TASSO MEDIO DEL 2016', 14.56); numero(t, 11.84, '45.000 €', 14.56);
  etichetta(t, 14.56, 'INTERESSI · TASSO MEDIO DEL 2020', 17.04); numero(t, 14.56, '26.000 €', 17.04);
  etichetta(t, 17.04, 'PIÙ DI 4 PUNTI DI TASSO', 20.8);  numero(t, 18.96, '5 volte', 20.8);
  etichetta(t, 20.8, 'VERDE: IL MUTUO · SABBIA: GLI INTERESSI', 1e9);

  apri(t, 504, 1050, { a: 20.8, b: DUR - 0.25, max: 0.05 });
  // il mutuo: quadrato che si costruisce mentre la voce dice «centocinquantamila»
  const kq = mov(voce(t, 3.0, 4.7));
  if (kq > 0) rect(QX, QY + L * (1 - kq), L, L * kq, P.protagonista);
  // interessi: il rettangolo sale con la voce, poi si abbassa anno dopo anno lasciando i fantasmi
  let h = HI(INT[0]) * mov(voce(t, TI[0][0], TI[0][1] + 0.4));
  for (let i = 1; i < 4; i++) h = lerp(h, HI(INT[i]), mov(voce(t, TI[i][0], TI[i][1])));
  const base = QY - 6;                                   // gli interessi stanno sopra il mutuo, con 6 px di respiro
  for (let i = 0; i < 3; i++) if (t > TI[i + 1][0]) bordoR(QX, base - HI(INT[i]), L, HI(INT[i]), 3, P.crema);
  if (h > 0.5) rect(QX, base - h, L, h, P.perno);
  // cinque volte: le copie della fetta del 2020 riempiono il fantasma del 2008 (fette da 57,6 px = 26.191 €; 5 × 57,6 ≈ 289 px = 131.469 €)
  for (let j = 1; j < 5; j++) {
    const kk = mov(ph(t, 17.2 + j * 0.45, 17.6 + j * 0.45)); if (kk <= 0) continue;
    const hj = HI(INT[3]);
    rect(QX, base - hj * (j + 1) + hj * (1 - kk), L, hj * kk - 3, P.perno);
  }
  // il tasso: disco con area in scala, si restringe anno dopo anno; sotto, il tasso medio dell'anno
  const kd = k(t, 6.4, 1e9, 0.45);
  let r = DR(TASSO[0]);
  for (let i = 1; i < 4; i++) r = lerp(r, DR(TASSO[i]), mov(ph(t, TI[i][0] - 1.6, TI[i][0] - 0.4)));
  if (kd > 0) disc(DX, DY, r * kd, P.crema);
  const TT = [['5,7%', 6.4, 9.0], ['4,0%', 9.0, 12.0], ['2,2%', 12.0, 14.7], ['1,3%', 14.7, 1e9]];
  TT.forEach(([s, a, b]) => scritta(t, a, DX, 1000, 34, 800, s, { anchor: 'middle', out: b - 0.4, di: 0.3 }));
  scritta(t, 6.6, DX, 1050, 20, 600, 'TASSO MEDIO', { anchor: 'middle', di: 0.3 });
  chiudi();
}
