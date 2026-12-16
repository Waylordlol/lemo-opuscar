// 6 · BREVE · R2.2 · La casa pesa allo stesso modo su tutti? Rubrica «I numeri raccontano», struttura A, leva margine.
// Domanda unica: in Italia, nel 2025, quanti spendono per la casa oltre il 40% del reddito, per quinto di reddito?
// → 1 su 1.000 nel quinto più ricco, 3 su 1.000, 1 su 100, 3 su 100, 1 su 5 nel quinto più povero.
// Scheda D-R2.2-001 (Eurostat ilc_lvho07b, housing cost overburden rate per quintile, Italia 2025: 0,1 · 0,3 · 1,2 ·
// 3,0 · 20,6%; totale 5,0%).
// Forme: cinque cerchi = cinque quinti (contorno crema), spicchio sabbia = quota oltre il 40% (angolo in scala, ruota
// piano); area campo = la quota che sale dal più ricco al più povero (14 px per punto). Nessun elemento corre.
import { P, scritta, poly, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello, spicchio } from './lib9.js';
export const DUR = dur(24.0, 1.2);
const Q = [0.1, 0.3, 1.2, 3.0, 20.6], TQ = [[0.08, 0.9], [10.72, 11.4], [12.88, 13.5], [14.80, 15.4], [17.60, 18.4]];
const CX = [168, 336, 504, 672, 840], CY = 860, R = 74, BASE = 1300, HQ = q => q * 14;
export function scena(t) {
  titolo(t, 'ITALIA · 2025 · SPESE DI CASA OLTRE IL 40% DEL REDDITO', 1e9);
  etichetta(t, 0.08, 'QUINTO CON I REDDITI PIÙ ALTI', 9.76); numero(t, 0.08, '1 su 1.000', 9.76);
  etichetta(t, 9.76, 'QUINTO SUBITO SOTTO', 12.13); numero(t, 10.72, '3 su 1.000', 12.13);
  etichetta(t, 12.13, 'QUINTO DI MEZZO', 14.16); numero(t, 12.88, '1 su 100', 14.16);
  etichetta(t, 14.16, 'SECONDO QUINTO DAL BASSO', 16.08); numero(t, 14.80, '3 su 100', 16.08);
  etichetta(t, 16.08, 'QUINTO CON I REDDITI PIÙ BASSI', 19.03); numero(t, 17.60, '1 su 5', 19.03);
  etichetta(t, 19.03, 'PERSONE, PER QUINTO DI REDDITO · EUROSTAT', 1e9);
  apri(t, 504, 1000, { a: 19.03, b: DUR - 0.25, max: 0.05 });
  for (let i = 0; i < 5; i++) {
    const kk = k(t, TQ[i][0] - (i ? 0.5 : 0), 1e9, 0.45); if (kk <= 0) continue;
    anello(CX[i], CY, R * kk, 3, P.crema);
    const rot = -Math.PI / 2 + 0.25 * Math.sin(t * 0.6 + i), a = Math.PI * 2 * Q[i] / 100 * mov(voce(t, TQ[i][0], TQ[i][1]));
    // minimo visibile: uno spicchio di almeno 1 grado per le quote piccolissime
    if (a > 0) spicchio(CX[i], CY, (R - 3) * kk, rot, rot + Math.max(a, 0.02 * mov(voce(t, TQ[i][0], TQ[i][1]))), P.perno);
  }
  // conclusione: l'area che sale verso chi guadagna meno (altezza = quota, 14 px per punto)
  const ka = mov(ph(t, 19.2, 20.8));
  if (ka > 0) poly([[CX[0], BASE], ...CX.map((x, i) => [x, BASE - HQ(Q[i]) * ka]), [CX[4], BASE]], P.campo);
  chiudi();
  scritta(t, 0.5, CX[0], 982, 21, 600, 'PIÙ ALTI', { anchor: 'middle', di: 0.3 });
  scritta(t, 17.7, CX[4], 982, 21, 600, 'PIÙ BASSI', { anchor: 'middle', di: 0.3 });
}
