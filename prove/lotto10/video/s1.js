// 1 · MEDIO · I3.2 · Quanto spesso la borsa ti lascia più povero? Rubrica «I numeri raccontano», struttura A.
// Domanda unica: quante volte la borsa USA ha fatto perdere potere d'acquisto, a seconda di quanto si aspetta?
// Scheda D-I3.2-001 (Shiller 1871–2024, finestre mensili): 1 anno 30,8% · 5 anni 18,9% · 10 anni 11,2% · 15 anni 4,4% · 20 anni 1 su 1.605 · 30 anni 0.
// Forme (repertorio 15/12): disco rosa = quota in perdita (area in scala, 30,8% = raggio 290 px); a ogni orizzonte il disco
// si restringe e lascia il suo «fantasma» (anello crema); la linea del tempo con il triangolo che avanza (corsia y 1296–1330,
// nessuna scritta lì: i numeri degli anni stanno sopra la linea). Alla fine restano gli anelli e la croce del compasso.
import { P, scritta, mov, ph, lerp, poly, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello, croce } from './lib9.js';
import { disc } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = dur(32.72, 1.2);
const CX = 504, CY = 930, R = 290, r = p => R * Math.sqrt(p / 30.8);
const Q = [30.8, 18.9, 11.2, 4.4, 0.06, 0];
const ANNI = [1, 5, 10, 15, 20, 30];
const T0 = [0.08, 13.12, 15.84, 17.893, 20.96, 26.72];          // quando la voce dice la quota di ogni orizzonte
const TE = [1.48, 14.6, 16.81, 19.61, 22.05, 26.97];
const TL = 1288, xa = y => X + 20 + (W - 40) * y / 30;            // linea del tempo: 0–30 anni
export function scena(t) {
  titolo(t, 'BORSA USA · DAL 1871 AL 2024', 1e9);
  etichetta(t, 0.08, 'DOPO 1 ANNO', 4.4);
  etichetta(t, 4.4, "IN PERDITA, TOLTA L'INFLAZIONE", 12.0);
  numero(t, 0.08, '3 su 10', 13.12);
  etichetta(t, 12.0, 'DOPO 5 ANNI', 14.88);  numero(t, 13.12, 'quasi 2 su 10', 15.84);
  etichetta(t, 14.88, 'DOPO 10 ANNI', 16.88); numero(t, 15.84, '1 su 10', 17.893);
  etichetta(t, 16.88, 'DOPO 15 ANNI', 19.68); numero(t, 17.893, '4 su 100', 20.96);
  etichetta(t, 19.68, 'DOPO 20 ANNI', 25.2);  numero(t, 20.96, '1 volta sola', 25.2);
  scritta(t, 22.6, X + W, 1236, 22, 600, 'GIUGNO 1901 → GIUGNO 1921', { out: 25.0, di: 0.3, anchor: 'end' });
  etichetta(t, 25.2, 'DOPO 30 ANNI', 1e9);    numero(t, 26.72, 'mai', 1e9);

  // linea del tempo e scala degli anni (sopra la linea, fuori dalla corsia del triangolo)
  linea(t, 1.68, 3.6, X + 20, TL, X + W - 20, TL, 5, P.crema);
  ANNI.forEach((a, i) => { linea(t, 2.0 + i * 0.2, 2.4 + i * 0.2, xa(a), TL - 14, xa(a), TL, 3, P.crema);
    scritta(t, 2.2 + i * 0.2, xa(a), TL - 24, 22, 600, a === 30 ? '30 ANNI' : String(a), { di: 0.3, anchor: a === 30 ? 'end' : 'middle' }); });
  // il triangolo del tempo avanza fino all'orizzonte detto
  let pos = 0; for (let i = 0; i < 6; i++) pos = lerp(pos, ANNI[i], mov(ph(t, (i ? T0[i] - 1.1 : 4.4), (i ? T0[i] - 0.1 : 8.4))));
  const kt = k(t, 1.9, 1e9, 0.4), tx = xa(pos);
  if (kt > 0) poly([[tx - 16 * kt, TL + 42], [tx + 16 * kt, TL + 42], [tx, TL + 12]], P.perno);

  apri(t, CX, CY, { a: 27.04, b: DUR - 0.25, max: 0.06 });
  // fantasmi: ogni disco lasciato diventa un anello crema
  for (let i = 0; i < 5; i++) if (t > T0[i + 1]) anello(CX, CY, r(Q[i]), 3, P.crema);
  // il disco della quota in perdita: cresce con la voce, poi si restringe a ogni orizzonte
  let rr = r(Q[0]) * mov(voce(t, T0[0], TE[0] + 0.4));
  for (let i = 1; i < 6; i++) rr = lerp(rr, r(Q[i]), mov(voce(t, T0[i], TE[i] + 0.2)));
  if (rr > 0.5) disc(CX, CY, rr, P.manca);
  if (t > 25.6) croce(CX, CY, P.crema, 14 * k(t, 25.6, 1e9, 0.4));
  chiudi();
}
