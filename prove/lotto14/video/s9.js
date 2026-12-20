// 9 · BREVE · P10.2 · Il dentista è per tutti? Rubrica «Il costo invisibile», struttura A, leva protezione.
// Domanda unica: quanti rinunciano a una visita dal dentista che serve perché costa troppo, per reddito? → Italia 2025:
// redditi più alti meno di 1 su 100 (0,6%), a metà 2 (2,0%), redditi più bassi 6 (5,9%): 10 volte tanto.
// Scheda D-P10.2-003 (Eurostat hlth_silc_09, quinti di reddito; 4,1% e 1,5% nel secondo e quarto quinto, a schermo
// senza cifra).
// Forme: cinque colonne di 100 cerchi (5 × 20) = 100 persone per quinto di reddito, dal più basso (sinistra) al più alto;
// cerchi rosa = chi rinuncia (la parte decimale come spicchio: 0,6 = spicchio di 0,6 di cerchio); triangolo sabbia sopra
// la colonna di cui parla la voce; sulla conclusione i cerchi rosa si raccolgono in un unico cerchio per colonna (area in
// scala). Corsie: il triangolo corre su y 690–730, nessuna scritta lì; nomi dei quinti sotto (y 1330).
import { P, disc, poly, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, spicchio } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(20.64, 1.2);
const Q = [5.9, 4.1, 2.0, 1.5, 0.6], TQ = [14.6, 12.9, 12.0, 12.4, 9.08];
const CW = 130, GAP = (W - 5 * CW) / 4, C = 26, RC = 10, Y0 = 760, YB = Y0 + 20 * C;
const cx0 = i => X + i * (CW + GAP);
export function scena(t) {
  etichetta(t, 0.08, 'DENTISTA · RINUNCIA PERCHÉ COSTA TROPPO', 6.0);
  etichetta(t, 6.0, 'ITALIA · 2025 · OGNI 100 PERSONE', 16.8);
  numero(t, 9.08, 'meno di 1 su 100', 10.64); numero(t, 12.0, '2 su 100', 12.7); numero(t, 14.6, '6 su 100', 15.28);
  numero(t, 15.28, '10 volte tanto', 16.8);
  etichetta(t, 16.8, 'DAL REDDITO PIÙ BASSO AL PIÙ ALTO', 1e9);
  apri(t, 504, 1040, { a: 16.8, b: DUR - 0.25, max: 0.05 });
  const kr = mov(ph(t, 16.8, 18.4));   // conclusione: i cerchi rosa si raccolgono in uno solo
  for (let i = 0; i < 5; i++) {
    const g = mov(ph(t, TQ[i] - 0.3, TQ[i] + 0.9)), n = Q[i] * g;
    for (let j = 0; j < 100; j++) {
      const x = cx0(i) + (j % 5) * C + C / 2, y = YB - Math.floor(j / 5) * C - C / 2;
      const ke = k(t, 0.3 + i * 0.15 + j * 0.004, 1e9, 0.3); if (ke <= 0) continue;
      disc(x, y, RC * ke, 'rgba(244,242,239,0.14)');
      const f = Math.max(0, Math.min(1, n - j)) * (1 - kr);
      if (f > 0) spicchio(x, y, RC * ke, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * f, P.manca);
    }
    if (kr > 0) disc(cx0(i) + CW / 2, YB - C * 2, Math.sqrt(Q[i]) * RC * 1.6 * kr, P.manca);
  }
  // triangolo che indica il quinto di cui parla la voce
  const T = [[9.08, 4], [10.64, 2], [12.7, 0], [16.8, 0]];
  let p = 4, s = 0; for (let j = 0; j < T.length; j++) if (t >= T[j][0]) s = j;
  p = s ? lerp(T[s - 1][1], T[s][1], mov(ph(t, T[s][0], T[s][0] + 0.7))) : 4;
  const kt = k(t, 7.36, 16.8, 0.4);
  if (kt > 0) { const x = cx0(0) + CW / 2 + p * (CW + GAP); poly([[x - 18, 700], [x + 18, 700], [x, 700 + 28 * kt]], P.perno); }
  chiudi();
  ['PIÙ BASSI', '', 'A METÀ', '', 'PIÙ ALTI'].forEach((n, i) => { if (n) pic(t, 0.8 + i * 0.1, cx0(i) + CW / 2, YB + 50, n, { anchor: 'middle', size: 19 }); });
}
