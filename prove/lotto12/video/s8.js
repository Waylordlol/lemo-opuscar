// 8 · BREVE · I2.2 · Un anno buono in borsa è un anno tranquillo? Rubrica «Falsi miti», struttura A, leva rischio.
// Domanda unica: quanto scende la borsa USA durante gli anni che poi chiudono in guadagno? → 2020: −34% a marzo, +24% a
// dicembre; dal 1950, 1 su 10 era sceso di oltre il 20%, 4 su 10 di oltre il 10%, 9 su 10 di almeno il 5%.
// Scheda D-I2.2-001 (Kenneth French, rendimento giornaliero del mercato USA, 1950–2025: 60 anni in guadagno su 76;
// calo massimo dentro l'anno dal massimo precedente), calcolo calcoli/i22.py.
// Forme: piano inclinato = il percorso del 2020 (discesa sabbia, risalita verde; 8 px per punto); dieci cerchi verdi =
// dieci anni chiusi in guadagno; sotto ciascuno un triangolo rovesciato = il calo durante l'anno (12 px per punto).
// Corsie: i triangoli scendono nella fascia y 900–1290 sotto la linea, senza scritte.
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce } from './lib9.js';
export const DUR = dur(25.44, 1.2);
const LY = 900, CXs = i => 126 + i * 84;
// calo tipico di ciascuno dei dieci anni (in scala): 1 oltre il 20, 3 tra 10 e 20, 5 tra 5 e 10, 1 sotto il 5
const D = [24, 15, 13, 11, 8.5, 7.5, 7, 6, 5.5, 3], TD = i => (i === 0 ? 13.2 : i <= 3 ? 15.9 + i * 0.12 : 18.4 + (i - 4) * 0.1);
export function scena(t) {
  titolo(t, 'BORSA USA', 1e9);
  etichetta(t, 0.16, '2020 · DAL MASSIMO DI FEBBRAIO', 2.29); numero(t, 0.16, '−34% a marzo', 2.29);
  etichetta(t, 2.29, '2020 · TUTTO L’ANNO', 6.56); numero(t, 2.29, '+24% a dicembre', 6.56);
  etichetta(t, 8.11, 'ANNI CHIUSI IN GUADAGNO, DAL 1950', 12.35);
  etichetta(t, 12.35, 'SCESI DURANTE L’ANNO DI OLTRE IL 20%', 14.64);
  numero(t, 9.68, '1 su 10', 14.64);
  etichetta(t, 14.64, 'SCESI DI OLTRE IL 10%', 17.28); numero(t, 14.64, '4 su 10', 17.28);
  etichetta(t, 17.28, 'SCESI DI ALMENO IL 5%', 19.92); numero(t, 17.28, '9 su 10', 19.92);
  etichetta(t, 19.92, '60 ANNI IN GUADAGNO SU 76 · DAL 1950 AL 2025', 1e9);
  apri(t, 504, 1000, { a: 19.92, b: DUR - 0.25, max: 0.05 });
  // 2020: discesa e risalita (piano inclinato), 8 px per punto, poi esce
  const ex = 1 - mov(ph(t, 7.4, 8.0));
  if (ex > 0) {
    const y0 = 820, xm = X + 0.35 * W, kd = mov(voce(t, 0.16, 1.8)), ku = mov(voce(t, 2.29, 3.6));
    const ym = y0 + 34 * 8 * kd;
    if (kd > 0) poly([[X, y0], [lerp(X, xm, kd), y0], [lerp(X, xm, kd), ym]].map(p => [p[0], lerp(1300, p[1], ex)]), P.perno);
    if (ku > 0) { const xe = lerp(xm, X + W, ku), ye = lerp(ym, y0 - 24 * 8, ku); poly([[xm, ym], [xe, ye], [xe, ym]].map(p => [p[0], lerp(1300, p[1], ex)]), P.protagonista); }
  }
  linea(t, 8.3, 9.2, X, LY, X + W, LY, 4, P.crema);
  for (let i = 0; i < 10; i++) {
    const kk = k(t, 9.68 + i * 0.07, 1e9, 0.35); if (kk <= 0) continue;
    disc(CXs(i), LY - 40, 30 * kk, P.protagonista);
    const kd = mov(ph(t, TD(i), TD(i) + 0.6)); if (kd <= 0) continue;
    poly([[CXs(i) - 32, LY + 4], [CXs(i) + 32, LY + 4], [CXs(i), LY + 4 + D[i] * 12 * kd]], P.perno);
  }
  chiudi();
}
