// 3 · BREVE · P1.4 · Le previsioni delle famiglie sul proprio reddito. Leva: obiettivo.
// Schede D-R5.5-001 (BCE CES C3210, ott. 2026: 34,3% si aspetta un reddito più alto), D-P1.4-001 (CES C3220: aumento atteso, mediana 0)
// e D-P1.4-002 (CES C1120: inflazione attesa a 12 mesi, mediana 4,9%).
// Scala dichiarata: 1% = 150 px (4,9% = 735 px).
// Finale sul dato più forte («prezzi più alti di quasi il cinque per cento»): lo zero del reddito contro la barra dei prezzi, fermi.
import { P, rect, seg, scritta, rev, ph } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, dur } from './lib8.js';
export const DUR = dur(14.56, 1.5);
export function scena(t) {
  titolo(t, 'FAMIGLIE ITALIANE · TRA UN ANNO', 1e9);
  // —— afferma: una famiglia su tre si aspetta di guadagnare di più ——
  etichetta(t, 0.08, 'FAMIGLIE ITALIANE', 1.76);
  numero(t, 0.08, '1 su 3', 4.72);
  const s = 240, g = 60, y = 860;
  for (let i = 0; i < 3; i++) {
    const kk = k(t, 0.3 + i * 0.12, 4.6 + (2 - i) * 0.05, 0.4); if (kk <= 0) continue;
    quad(X + i * (s + g), y, s, kk, P.griglia);
    if (i === 0) { const kc = rev(ph(t, 1.44, 1.8)); if (kc > 0) quad(X, y, s, kk * kc, P.protagonista); }
  }
  etichetta(t, 1.76, 'SI ASPETTA DI GUADAGNARE DI PIÙ', 4.72);
  scritta(t, 2.3, X, y + s + 44, 22, 600, 'PIÙ REDDITO', { out: 4.6, di: 0.3 });
  // —— complica: metà non si aspetta nessun aumento ——
  etichetta(t, 4.72, 'NON SI ASPETTA NESSUN AUMENTO', 8.88);
  numero(t, 4.88, 'metà', 8.08);
  const yh = 800, hh = 300, kh = k(t, 4.9, 8.8, 0.5), km = k(t, 5.4, 8.8, 0.5);
  if (kh > 0) rect(X, yh, W * kh, hh, P.griglia);
  if (km > 0) rect(X, yh, (W / 2 - 6) * km, hh, P.manca);
  scritta(t, 5.6, X, yh + hh + 44, 22, 600, 'METÀ DELLE FAMIGLIE', { out: 8.8, di: 0.3 });
  numero(t, 8.08, 'zero', 12.88);
  // —— rivela: e non è tutto, prezzi più alti di quasi il 5% ——
  etichetta(t, 8.88, 'E NON È TUTTO', 10.28);
  const U = 150, y1 = 860, y2 = 1120, h = 200;
  // linea dello zero (verticale) e reddito atteso fermo sullo zero
  const ka = rev(ph(t, 9.0, 9.7)); if (ka > 0) seg(X, y1 - 20, X, y1 - 20 + (y2 + h + 20 - y1 + 20) * ka, 3, P.crema);
  scritta(t, 9.4, X + 30, y1 + h / 2 + 8, 22, 600, 'REDDITO ATTESO · 0', { di: 0.3 });
  etichetta(t, 10.28, 'PREZZI ATTESI TRA UN ANNO', 1e9);
  const kp = rev(ph(t, 11.9, 13.4)); if (kp > 0) rect(X, y2, 4.9 * U * kp, h, P.manca);
  scritta(t, 11.95, X, y2 + h + 44, 22, 600, 'PREZZI ATTESI', { di: 0.3 });
  numero(t, 12.88, 'quasi 5%', 1e9);
}
