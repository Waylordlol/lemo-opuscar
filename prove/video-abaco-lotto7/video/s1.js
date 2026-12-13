// 1 · BREVE · P11.3 · Quanto pesa la salute sul bilancio. Leva: protezione.
// Schede D-P11.3-002 (Eurostat hlth_dm040, 2025: spesa imprevista non sostenibile 39,9% con limitazioni gravi, 22,7% senza)
// e D-P11.3-001 (hlth_dm060, 2025: fine mese con grande difficoltà 18,6% contro 6,1%, rapporto 3,05).
// Finale sul dato più forte («Il triplo di chi non ha limitazioni»): la barra si divide in tre parti uguali e resta ferma.
import { P, rect, seg, scritta, rev, ph } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, dur } from './lib7.js';
export const DUR = dur(16.64, 1.5);
export function scena(t) {
  titolo(t, 'SALUTE E BILANCIO · ITALIA', 1e9);
  // —— 1. aggancio: 4 su 10 con limitazioni gravi non reggono una spesa imprevista ——
  etichetta(t, 0.08, 'CON UNA LIMITAZIONE GRAVE DI SALUTE', 3.68);
  numero(t, 0.08, '4 su 10', 7.68);
  etichetta(t, 3.68, 'NON REGGEREBBERO UNA SPESA IMPREVISTA', 6.2);
  const s = 70, g = 14, x0 = X + (W - (10 * s + 9 * g)) / 2;
  const fila = (y, a, n, tc, out, nome, an) => {
    scritta(t, an, X, y - 28, 22, 600, nome, { out, di: 0.3 });
    for (let i = 0; i < 10; i++) {
      const kk = k(t, a + i * 0.04, out + (9 - i) * 0.02, 0.35); if (kk <= 0) continue;
      const kc = i < n ? rev(ph(t, tc + i * 0.08, tc + i * 0.08 + 0.3)) : 0;
      quad(x0 + i * (s + g), y, s, kk, P.protagonista);
      if (kc > 0) quad(x0 + i * (s + g), y, s, kk * kc, P.manca);
    }
  };
  fila(800, 0.9, 4, 3.84, 9.6, 'LIMITAZIONI GRAVI', 0.9);
  // —— 2. senza limitazioni, poco più di 2 su 10 ——
  etichetta(t, 6.2, 'SENZA LIMITAZIONI', 9.68);
  numero(t, 7.68, '2 su 10', 9.68);
  fila(1000, 6.3, 2, 8.4, 9.6, 'NESSUNA LIMITAZIONE', 6.3);
  // —— 3. climax: a fine mese con grande difficoltà quasi 1 su 5, il triplo ——
  etichetta(t, 9.68, 'A FINE MESE CON GRANDE DIFFICOLTÀ', 1e9);
  numero(t, 12.6, '1 su 5', 14.4);
  const yb = 1300, U = 520 / 18.6, bw = 300, xa = X + 60, xb = X + 60 + bw + 120;
  const ka = k(t, 10.0, 1e9, 0.5), kb = k(t, 12.6, 1e9, 0.7);
  rect(xa, yb - 6.1 * U * ka, bw, 6.1 * U * ka, P.protagonista);
  scritta(t, 10.1, xa, yb + 40, 22, 600, 'NESSUNA LIMITAZIONE', { di: 0.3 });
  rect(xb, yb - 18.6 * U * kb, bw, 18.6 * U * kb, P.manca);
  scritta(t, 12.7, xb, yb + 40, 22, 600, 'LIMITAZIONI GRAVI', { di: 0.3 });
  // «il triplo»: la barra piccola si ripete tre volte dentro la grande (linee crema che si tracciano)
  const h3 = 18.6 * U / 3;
  [1, 2].forEach(j => { const kk = rev(ph(t, 14.8 + j * 0.15, 15.3 + j * 0.15)); if (kk > 0) seg(xb, yb - j * h3, xb + bw * kk, yb - j * h3, 5, P.fondo); });
  const kg = rev(ph(t, 14.8, 15.4)); if (kg > 0) seg(xa + bw, yb - 6.1 * U, xa + bw + 120 * kg, yb - 6.1 * U, 3, P.crema);
  numero(t, 14.4, 'il triplo', 1e9);
}
