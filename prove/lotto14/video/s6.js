// 6 · MEDIO · P6.2 · Si ritrova lavoro in pochi mesi? Rubrica «Quanto ti serve?», struttura B, leva protezione.
// Domanda unica: da quanto tempo cerca lavoro chi è disoccupato, in Italia e in media UE? → Italia 2025: più di 1 su 2
// da oltre un anno; da più di 3 mesi 8 su 10, più di 6 quasi 7, più di 2 anni 3 su 10; UE: più di 6 mesi meno di 5 su
// 10, più di un anno 3, più di due meno di 2. Scheda D-P6.2-003 (Eurostat lfsa_ugad, durata nota).
// Forme: anelli concentrici = quote dei disoccupati (area in scala: cerchio crema di raggio 180 = tutti i disoccupati),
// dal più largo (più di 3 mesi) al più stretto (più di 2 anni); triangolo sabbia = soglia di tempo sulla linea dei mesi.
// Corsie: il triangolo corre su y 1226–1252 da x 124 a 884, nessuna scritta lì; mesi sotto (y 1300); nomi dei cerchi
// sotto i cerchi (y 1110).
import { P, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(30.8, 1.2);
const R = 180, CY = 880, IX = 280, UX = 734, LY = 1255;
const r = q => R * Math.sqrt(q / 100);
const COL = [P.campo, P.protagonista, P.perno, P.secondario];
// [quota, tempo di entrata] per soglia: 3, 6, 12, 24 mesi
const IT = [[81.2, 7.65], [68.1, 10.32], [52.8, 0.08], [30.1, 12.72]];
const UE = [[65.7, 1e9], [48.4, 18.32], [31.8, 21.36], [16.5, 23.12]];
const mx = m => X + 40 + Math.log2(m / 1.5) / 4 * (W - 120);   // 3 → 6 → 12 → 24 a passi uguali
const SOGLIE = [[0.08, 12], [7.65, 3], [10.32, 6], [12.72, 24], [18.32, 6], [21.36, 12], [23.12, 24], [25.28, 24]];
export function scena(t) {
  numero(t, 0.08, 'più di 1 su 2', 7.65);
  etichetta(t, 1.6, 'DISOCCUPATI · ITALIA · 2025', 15.36);
  numero(t, 8.88, '8 su 10', 10.32); numero(t, 11.41, 'quasi 7 su 10', 12.72); numero(t, 14.0, '3 su 10', 15.36);
  etichetta(t, 15.36, 'DISOCCUPATI · MEDIA UE · 2025', 25.28);
  numero(t, 19.52, 'meno di 5 su 10', 21.36); numero(t, 22.83, '3 su 10', 23.12); numero(t, 24.16, 'meno di 2 su 10', 25.28);
  etichetta(t, 25.28, 'CERCHIO CREMA = TUTTI I DISOCCUPATI', 1e9);
  apri(t, 507, 950, { a: 25.28, b: DUR - 0.25, max: 0.05 });
  const ki = k(t, 0.2, 1e9, 0.6), ku = k(t, 15.36, 1e9, 0.6);
  anello(IX, CY, R * ki, 3, P.crema);
  if (ku > 0) anello(UX, CY, R * ku, 3, P.crema);
  for (let j = 0; j < 4; j++) {
    const gi = j === 2 ? mov(ph(t, 0.08, 1.4)) : mov(ph(t, IT[j][1], IT[j][1] + 0.9));
    if (gi > 0) disc(IX, CY, r(IT[j][0]) * gi, COL[j]);
    const gu = j === 0 ? mov(ph(t, 15.6, 16.6)) : mov(ph(t, UE[j][1], UE[j][1] + 0.9));
    if (gu > 0) disc(UX, CY, r(UE[j][0]) * gu, COL[j]);
  }
  // linea dei mesi e triangolo della soglia
  linea(t, 7.4, 8.2, X + 20, LY, X + W - 60, LY, 3, P.crema);
  let m = 12, i = 0; for (let j = 0; j < SOGLIE.length; j++) if (t >= SOGLIE[j][0]) i = j;
  m = i ? lerp(SOGLIE[i - 1][1], SOGLIE[i][1], mov(ph(t, SOGLIE[i][0], SOGLIE[i][0] + 0.7))) : 12;
  const kt = k(t, 7.65, 1e9, 0.4);
  if (kt > 0) { const x = mx(m); poly([[x - 16, LY - 4], [x + 16, LY - 4], [x, LY - 30 * kt]], P.perno); }
  chiudi();
  pic(t, 0.6, IX, CY + R + 50, 'ITALIA', { anchor: 'middle', size: 20 });
  pic(t, 15.6, UX, CY + R + 50, 'MEDIA UE', { anchor: 'middle', size: 20 });
  [[3, 7.9], [6, 8.0], [12, 8.1], [24, 8.2]].forEach(([mm, a]) => pic(t, a, mx(mm), LY + 45, mm + ' MESI', { anchor: 'middle', size: 18 }));
}
