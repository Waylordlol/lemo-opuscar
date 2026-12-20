// 6 · BREVE · P9.3 · Conta l'anno in cui inizi a prelevare? Rubrica «E se…?», struttura B, leva orizzonte.
// Domanda unica: con gli stessi soldi e gli stessi prelievi, quanto cambia il capitale se si comincia nel 2000 o nel
// 2009? → dopo 3 anni 75.000 contro 118.000, dopo 10 anni 74.000 contro 163.000, dopo 16 anni quasi il triplo
// (93.274 contro 255.720). Scheda D-P9.3-001 (Damodaran histretSP: S&P 500 con dividendi 60%, titoli di Stato USA a
// 10 anni 40%, ribilanciato ogni anno, 100.000 $ iniziali, 5.000 $ prelevati a fine anno; calcoli/D-P9.3-001.py).
// Forme: due cerchi = capitale (area in scala: 100.000 $ = raggio 110 px), anello crema = fantasma dei 100.000 di
// partenza; triangolo = anni che passano sulla linea del tempo; quadratini sopra la linea = un prelievo l'anno
// (5.000 $, scala ridotta). Corsie: triangolo su y 1256–1282, nessuna scritta lì; anni sotto (y 1322).
import { P, disc, rect, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
import { num2, pic } from './lib13.js';
export const DUR = dur(30.88, 1.2);
const R0 = 110, rv = v => R0 * Math.sqrt(v / 100000);
const LX = 290, RX = 700, CY = 880, LY = 1250;
// [tempo, valore 2000, valore 2009, anno]
const K = [[0.08, 93274, 255720, 16], [7.44, 100000, 100000, 0], [17.36, 75372, 117901, 3], [21.36, 74155, 163146, 10], [25.6, 93274, 255720, 16]];
const tx = y => X + 60 + y / 16 * (W - 120);
export function scena(t) {
  etichetta(t, 0.08, 'DUE PENSIONATI · STESSO PORTAFOGLIO', 3.56);
  etichetta(t, 3.56, 'DOPO 16 ANNI', 7.44); numero(t, 5.40, 'quasi il triplo', 7.44);
  etichetta(t, 7.44, '60% AZIONI USA · 40% TITOLI DI STATO USA', 17.36);
  numero(t, 8.56, '100.000 $', 12.04); numero(t, 12.04, '5.000 $ l’anno', 17.36);
  etichetta(t, 17.36, 'DOPO 3 ANNI', 21.36); num2(t, 18.36, '75.000', '118.000', 21.36, 150, 19.84);
  etichetta(t, 21.36, 'DOPO 10 ANNI', 25.6); num2(t, 22.36, '74.000', '163.000', 25.6, 150, 23.84);
  etichetta(t, 25.6, 'PRELIEVI FISSI · RIBASSO ALL’INIZIO', 1e9);
  apri(t, 500, 950, { a: 25.6, b: DUR - 0.25, max: 0.05 });
  // valori correnti
  let a = K[0][1], b = K[0][2], y = 16;
  for (let j = 1; j < K.length; j++) if (t >= K[j][0]) { const g = mov(ph(t, K[j][0], K[j][0] + (j === 1 ? 0.9 : 2.2)));
    a = lerp(K[j - 1][1], K[j][1], g); b = lerp(K[j - 1][2], K[j][2], g); y = lerp(K[j - 1][3], K[j][3], g); }
  const g0 = mov(voce(t, 0.08, 1.6));
  const resp = 1 + 0.012 * Math.sin(t * 1.3);
  // fantasma dei 100.000 di partenza
  const kf = k(t, 7.44, 1e9, 0.6);
  if (kf > 0) { anello(LX, CY, R0 * kf, 3, P.crema); anello(RX, CY, R0 * kf, 3, P.crema); }
  disc(LX, CY, rv(a) * g0 * resp, P.campo);
  disc(RX, CY, rv(b) * g0 * resp, P.protagonista);
  // linea del tempo, triangolo dell'anno e un quadratino per ogni prelievo
  linea(t, 12.2, 13.0, tx(0), LY, tx(16), LY, 3, P.crema);
  const kt = k(t, 12.6, 1e9, 0.4), ty = t < 12.6 ? 0 : y;
  if (kt > 0) poly([[tx(ty) - 16, LY + 30], [tx(ty) + 16, LY + 30], [tx(ty), LY + 8]], P.perno);
  if (t >= 12.04) {
    const anni = t < 14.0 ? 1 : Math.floor(y + 1e-6);
    for (let i = 1; i <= Math.max(1, anni); i++) {
      const g = i === 1 ? mov(ph(t, 12.04, 12.9)) : 1, x = tx(i) - 15;
      // il primo prelievo scende dal cerchio alla linea
      const yy = lerp(CY - 15, LY - 36, g), xx = lerp((LX + RX) / 2 - 15, x, g);
      rect(xx, yy, 30, 30, P.perno);
    }
  }
  chiudi();
  pic(t, 1.2, LX, 1130, 'DAL 2000', { anchor: 'middle' });
  pic(t, 1.4, RX, 1130, 'DAL 2009', { anchor: 'middle' });
  pic(t, 12.8, tx(0), LY + 72, 'ANNO 0', { anchor: 'start', size: 18 });
  pic(t, 17.6, tx(3), LY + 72, '3', { anchor: 'middle', size: 18 });
  pic(t, 21.6, tx(10), LY + 72, '10', { anchor: 'middle', size: 18 });
  pic(t, 25.8, tx(16), LY + 72, '16', { anchor: 'middle', size: 18 });
}
