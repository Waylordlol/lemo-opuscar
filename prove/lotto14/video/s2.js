// 2 · BREVE · R7.6 · Le famiglie italiane sono le più indebitate? Rubrica «I numeri raccontano», struttura B, leva debito.
// Domanda unica: quanto debito hanno le famiglie per ogni 100 € di reddito? → Italia 56, Germania 73, Francia 91,
// Paesi Bassi 180 (più di 3 volte). Conclusione (contrasto): in Italia la casa è spesso di proprietà, per lo più senza
// mutuo. Schede D-R7.6-003 (Eurostat tec00104) e D-P4.2-001 (Eurostat, titolo di godimento).
// Forme: quadrato = 100 € di reddito (lato 300 px, area in scala); cerchio = debito (stessa scala: area = debito/100 ×
// area del quadrato); anello crema = fantasma del cerchio italiano; triangolo sabbia = tetto che trasforma il quadrato
// in casa sulla conclusione. Corsie: il cerchio cresce sul posto (centro 690, 930; raggio max 227): nessuna scritta
// tra y 700 e 1160 a destra; nomi dei Paesi sotto (y 1230).
import { P, rect, disc, poly, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(19.84, 1.2);
const S = 300, SX = 104, SY = 780, CX = 690, CY = 930;
const r = v => Math.sqrt(v / 100 * S * S / Math.PI);
const K = [ // tempo, valore, nome
  [0.08, 55.94, 'ITALIA'], [8.72, 72.52, 'GERMANIA'], [10.48, 91.05, 'FRANCIA'], [12.96, 180.14, 'PAESI BASSI'], [15.68, 55.94, 'ITALIA'],
];
export function scena(t) {
  etichetta(t, 0.08, 'DEBITO DELLE FAMIGLIE OGNI 100 € DI REDDITO', 3.84);
  etichetta(t, 3.84, 'ITALIA · 2025', 7.92);
  numero(t, 0.08, '56 € su 100', 7.92);
  etichetta(t, 7.92, 'GERMANIA', 9.68); numero(t, 8.72, '73', 9.68);
  etichetta(t, 9.68, 'FRANCIA', 11.52); numero(t, 10.48, '91', 11.52);
  etichetta(t, 11.52, 'PAESI BASSI', 15.68); numero(t, 12.96, '180', 14.16); numero(t, 14.16, 'più di 3 volte', 15.68);
  etichetta(t, 15.68, 'ITALIA · CASA E DEBITO', 1e9);
  apri(t, 520, 950, { a: 15.68, b: DUR - 0.25, max: 0.05 });
  // reddito: quadrato che cresce dal basso a sinistra
  const kq = mov(ph(t, 0.3, 1.3));
  rect(SX, SY + S * (1 - kq), S, S * kq, P.campo);
  // tetto: la casa (conclusione)
  const kt = mov(ph(t, 15.9, 16.9));
  if (kt > 0) poly([[SX - 10, SY], [SX + S + 10, SY], [SX + S / 2, SY - 150 * kt]], P.perno);
  // debito: cerchio che cambia raggio tra un Paese e l'altro
  let v = 0, i = 0;
  for (let j = 0; j < K.length; j++) if (t >= K[j][0]) i = j;
  if (i === 0) v = K[0][1] * mov(voce(t, 0.08, 1.4));
  else v = lerp(K[i - 1][1], K[i][1], mov(ph(t, K[i][0] - 0.2, K[i][0] + 0.8)));
  // sulla conclusione il cerchio si stacca dalla casa e si fa più piccolo («per lo più senza mutuo»)
  const ks = mov(ph(t, 18.08, 19.4)), cx = lerp(CX, CX + 70, ks), cy = lerp(CY, CY + 40, ks);
  disc(cx, cy, r(v) * (1 - 0.18 * ks), i === 3 ? P.manca : P.protagonista);
  const kf = k(t, 14.16, 15.68, 0.5);
  if (kf > 0) anello(CX, CY, r(55.94) * kf, 3, P.crema);
  chiudi();
  pic(t, 1.2, SX + S / 2, SY + S + 50, 'REDDITO', { anchor: 'middle', size: 20 });
  pic(t, 1.4, CX, 1230, 'DEBITO', { anchor: 'middle', size: 20 });
}
