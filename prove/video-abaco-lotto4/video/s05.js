// 05 · R2.1 · Il conto del mese. Schede D-R2.1-001..003 (ISTAT, spese delle famiglie 2025).
import { P, rect, seg, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, bordo, dur } from './lib4.js';
const FINE = 19.04; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'SPESA DELLE FAMIGLIE · ITALIA 2025', END);
  etichetta(t, 0.16, 'SPESA MEDIA AL MESE · UNA FAMIGLIA', 5.8);
  numero(t, 0.16, '2.782 €', 5.8);
  const S = 600, y = 720, a = S * 1000.8 / 2782.36, b = S * 552.06 / 2782.36;
  const kk = k(t, 0.4, END, 0.7), Sk = S * kk;
  if (kk > 0) rect(X, y + S - Sk, Sk, Sk, P.campo);
  // 1. casa: più di un terzo, 1.000 €
  etichetta(t, 5.91, 'CASA', 8.9);
  numero(t, 6.36, 'più di 1/3', 7.7);
  numero(t, 7.84, '1.000 €', 8.9);
  { const w = a * mov(ph(t, 6.36, 7.1)); if (kk > 0 && w > 0) rect(X, y, w, S, P.protagonista); }
  // 2. metà è un affitto che non si paga (affitto figurativo, ISTAT)
  etichetta(t, 9.0, 'AFFITTO FIGURATIVO · CHI HA CASA DI PROPRIETÀ', 13.6);
  numero(t, 9.0, 'metà', 13.6);
  { const h = S * 501.67 / 1000.8 * mov(ph(t, 9.4, 10.2)); if (h > 0) { rect(X, y + S - h, a, h, P.fondo);
      // bordo rettangolare crema: la quota che non si paga
      seg(X + 1.5, y + S - h, X + 1.5, y + S, 3, P.crema); seg(X + a - 1.5, y + S - h, X + a - 1.5, y + S, 3, P.crema);
      seg(X, y + S - 1.5, X + a, y + S - 1.5, 3, P.crema); seg(X, y + S - h, X + a, y + S - h, 3, P.crema); } }
  // 3. alimentari e bevande 550 €
  etichetta(t, 13.76, 'ALIMENTARI E BEVANDE', 17.1);
  numero(t, 15.2, '550 €', 17.1);
  { const w = b * mov(ph(t, 14.0, 14.8)); if (w > 0) { rect(X + a, y, w, S, P.perno); seg(X + a + w, y, X + a + w, y + S, 3, P.fondo); } }
  scritta(t, 6.5, X, y + S + 50, 22, 600, 'CASA', { out: END, di: 0.3 });
  scritta(t, 14.2, X + a + 12, y + S + 50, 22, 600, 'CIBO', { out: END, di: 0.3 });
  chiusura(t, 17.28, ['La media', 'non è la tua.'], END);
}
