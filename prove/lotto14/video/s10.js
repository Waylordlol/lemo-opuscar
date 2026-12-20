// 10 · BREVE · R10.3 · Le pensioni valgono sempre meno? Rubrica «Falsi miti», struttura B, leva tappe della vita.
// Domanda unica: quanti euro di pensione ci sono ogni 100 di stipendio, e come è cambiato? → Italia, pensione mediana
// 65–74 anni su reddito da lavoro mediano 50–59: 2025 80; 2010 54; 2015 67; 2020 71. Scheda D-R10.3-001 (Eurostat
// ilc_pnp3). Conclusione (precisazione): misura chi è già in pensione; chi lavora oggi ci arriverà con regole diverse.
// Forme: quadrato crema (contorno) = 100 € di stipendio (lato 400); quadrato verde = pensione (area in scala), appoggiato
// in basso a sinistra; contorni sottili = fantasmi degli anni già detti; triangolo sabbia = anno sulla linea del tempo;
// sulla conclusione un cerchio (chi lavora oggi) parte dal quadrato e rotola oltre il 2025. Corsie: triangolo e cerchio su
// y 1215–1262 (nessuna scritta); anni sotto la linea (y 1310).
import { P, rect, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, bordoR } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(21.28, 1.2);
const S = 400, SX = 340, SY = 770, LY = 1262, yx = y => 164 + (y - 2010) * 40;
const K = [[0.08, 0.80, 2025], [9.32, 0.54, 2010], [11.72, 0.67, 2015], [14.28, 0.71, 2020], [17.0, 0.80, 2025]];
export function scena(t) {
  numero(t, 0.08, '80 € ogni 100', 9.12);
  etichetta(t, 0.08, 'PENSIONE OGNI 100 € DI STIPENDIO', 3.6);
  etichetta(t, 3.6, 'ITALIA · 2025', 9.12);
  etichetta(t, 9.12, 'ITALIA · 2010', 11.52); numero(t, 10.27, '54', 11.52);
  etichetta(t, 11.52, 'ITALIA · 2015', 14.08); numero(t, 12.96, '67', 14.08);
  etichetta(t, 14.08, 'ITALIA · 2020', 16.56); numero(t, 15.36, '71', 16.56);
  etichetta(t, 16.56, 'PENSIONE A 65–74 ANNI · STIPENDIO A 50–59', 1e9);
  apri(t, 540, 1000, { a: 16.56, b: DUR - 0.25, max: 0.05 });
  // stipendio: contorno del quadrato da 100 €
  const ks = k(t, 0.08, 1e9, 0.6);
  bordoR(SX + S * (1 - ks) / 2, SY + S * (1 - ks) / 2, S * ks, S * ks, 4, P.crema);
  // pensione: quadrato in scala, cambia da un anno all'altro
  let i = 0; for (let j = 0; j < K.length; j++) if (t >= K[j][0]) i = j;
  const r = i === 0 ? K[0][1] * mov(ph(t, 0.08, 1.4)) : lerp(K[i - 1][1], K[i][1], mov(ph(t, K[i][0] - 0.3, K[i][0] + 0.9)));
  const q = S * Math.sqrt(r);
  // fantasmi degli anni già detti (dal 2010 in poi)
  K.slice(1, 4).forEach(([a, v], j) => { if (t > a + 1.2 && i > j + 1) { const g = S * Math.sqrt(v); bordoR(SX, SY + S - g, g, g, 2, P.griglia.replace('0.14', '0.5')); } });
  rect(SX, SY + S - q, q, q, P.protagonista);
  // linea del tempo e triangolo dell'anno
  linea(t, 9.2, 10.0, yx(2010) - 20, LY, yx(2025) + 140, LY, 3, P.crema);
  const ya = i === 0 ? 2025 : lerp(K[i - 1][2], K[i][2], mov(ph(t, K[i][0] - 0.3, K[i][0] + 0.9)));
  const kt = k(t, 9.3, 1e9, 0.4);
  if (kt > 0) poly([[yx(ya) - 16, LY - 2], [yx(ya) + 16, LY - 2], [yx(ya), LY - 2 - 28 * kt]], P.perno);
  // chi lavora oggi: un cerchio che parte dal quadrato e rotola oltre il 2025
  const kc = mov(ph(t, 18.56, 20.6));
  if (kc > 0) disc(lerp(SX + S - 30, yx(2025) + 110, kc), lerp(SY + S - 30, LY - 30, kc), 28 * k(t, 18.56, 1e9, 0.4), P.campo);
  chiudi();
  [2010, 2015, 2020, 2025].forEach((y, j) => pic(t, 9.4 + j * 0.1, yx(y), LY + 48, String(y), { anchor: 'middle', size: 18 }));
}
