// 1 · BREVE · I6.5 · Il cambio conta poco sui rendimenti? Rubrica «I numeri raccontano», struttura B, leva diversificazione.
// Domanda unica: quanto sposta il cambio euro-dollaro il risultato annuo della borsa USA per chi parte dall'euro?
// → oltre 5 punti in 17 anni su 26, oltre 10 in 11; nel 2003 28% contro 7%; nei decenni si compensa (×7,4 contro ×6,3).
// Scheda D-I6.5-002 (Damodaran S&P 500 con dividendi in dollari; BCE EXR USD/EUR di dicembre). Conteggi su scarti
// arrotondati a un decimale (2020: 10,0 punti).
// Forme: semicerchi sulla linea = rendimento dell'anno (area in scala, 2025 in dollari r 190); matrice di 26 cerchi = gli
// anni (pieno sabbia: scarto ≥5 punti; punto crema al centro: ≥10); barre = valore finale cumulato (larghezza in scala).
// Corsie: i semicerchi crescono sopra la linea y 1150 (nessuna scritta lì); scritte sotto la linea.
import { P, scritta, rect, disc, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello, semi } from './lib9.js';
export const DUR = dur(28.08, 1.2);
const G = [7.2, 4.9, 12.5, 21.8, 8.1, 16.2, 12.1, 11.1, 3.7, 4.3, 9.0, 3.3, 2.2, 5.7, 15.4, 11.7, 3.7, 14.7, 4.5, 2.5, 10.0, 10.7, 5.1, 4.4, 7.9, 13.6];
const LY = 1150, RS = v => 190 * Math.sqrt(v / 17.7);
const cxM = i => 116 + (i % 13) * 64.67, cyM = i => 740 + Math.floor(i / 13) * 80;
export function scena(t) {
  titolo(t, 'BORSA USA CON DIVIDENDI · CHI PARTE DALL’EURO', 1e9);
  etichetta(t, 0.16, 'BORSA USA NEL 2025', 9.44);
  numero(t, 0.16, '18% in dollari', 2.04); numero(t, 2.04, '4% in euro', 9.44);
  etichetta(t, 9.44, 'SCARTO TRA DOLLARI ED EURO · 2000–2025', 17.76);
  numero(t, 12.4, 'oltre 5 punti', 13.44); numero(t, 13.44, '17 anni su 26', 15.52);
  numero(t, 15.52, 'oltre 10 punti: 11 anni', 17.76);
  etichetta(t, 17.76, 'BORSA USA NEL 2003', 22.15); numero(t, 20.16, '28% contro 7%', 22.15);
  etichetta(t, 22.15, 'DAL 2000 AL 2025 · VALORE FINALE DI 1 INVESTITO', 1e9);
  // scritte sotto la linea (fuori dalla corsia dei semicerchi)
  scritta(t, 0.4, 300, 1200, 22, 600, 'IN DOLLARI', { anchor: 'middle', di: 0.3, out: 9.3 });
  scritta(t, 2.1, 700, 1200, 22, 600, 'IN EURO', { anchor: 'middle', di: 0.3, out: 9.3 });
  scritta(t, 18.0, 330, 1200, 22, 600, 'IN DOLLARI', { anchor: 'middle', di: 0.3, out: 21.9 });
  scritta(t, 18.0, 720, 1200, 22, 600, 'IN EURO', { anchor: 'middle', di: 0.3, out: 21.9 });

  apri(t, 504, 980, { a: 24.08, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.2, 1.0, X, LY, X + W, LY, 4, P.crema, 21.9, 22.4);
  // 2025: semicerchi che crescono con la voce
  const k1 = mov(voce(t, 0.16, 1.4)) * (1 - mov(ph(t, 9.1, 9.5))), k2 = mov(voce(t, 2.04, 2.9)) * (1 - mov(ph(t, 9.1, 9.5)));
  if (k1 > 0) semi(300, LY, RS(17.7) * k1, true, P.perno);
  if (k2 > 0) semi(700, LY, RS(4.1) * k2, true, P.protagonista);
  // 2003
  const k3 = mov(voce(t, 20.16, 20.9)) * (1 - mov(ph(t, 21.7, 22.1))), k4 = mov(voce(t, 21.28, 21.9)) * (1 - mov(ph(t, 21.8, 22.15)));
  if (k3 > 0) semi(330, LY, RS(28.4) * k3, true, P.perno);
  if (k4 > 0) semi(720, LY, RS(6.6) * k4, true, P.protagonista);
  // matrice degli anni
  for (let i = 0; i < 26; i++) {
    const kk = k(t, 9.6 + i * 0.05, 1e9, 0.35); if (kk <= 0) continue;
    anello(cxM(i), cyM(i), 27 * kk, 2, P.crema);
    const g = G[i];
    if (g >= 5) { const kf = mov(ph(t, 12.4 + i * 0.04, 12.8 + i * 0.04)); if (kf > 0) disc(cxM(i), cyM(i), 23 * kf, P.perno); }
    if (g >= 10) { const kd = mov(ph(t, 15.6 + i * 0.04, 16.0 + i * 0.04)); if (kd > 0) disc(cxM(i), cyM(i), 8 * kd, P.crema); }
  }
  // 2003 evidenziato
  const ke = k(t, 17.8, 22.1, 0.4); if (ke > 0) anello(cxM(3), cyM(3), lerp(27, 36, ke), 3, P.crema);
  // valore finale cumulato: barre (840 px = ×7,4 in dollari)
  const kb1 = mov(ph(t, 22.3, 23.6)), kb2 = mov(ph(t, 22.6, 23.9));
  if (kb1 > 0) rect(X, 1000, W * kb1, 64, P.perno);
  if (kb2 > 0) rect(X, 1090, W * 6.32 / 7.38 * kb2, 64, P.protagonista);
  scritta(t, 23.4, X + 20, 1044, 26, 600, 'IN DOLLARI · ×7,4', { di: 0.3, fill: P.suPieno });
  scritta(t, 23.7, X + 20, 1134, 26, 600, 'IN EURO · ×6,3', { di: 0.3, fill: P.suPieno });
  chiudi();
}
