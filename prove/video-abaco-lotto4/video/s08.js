// 08 · R4.2 · Quanto pesa la fine del mese. Schede D-R4.2-001..003 (Eurostat ilc_mdes09, Italia 2025).
import { P, rect, seg, mov, ph, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, chiusura, k, dur } from './lib4.js';
const FINE = 16.56; export const DUR = dur(FINE); const END = FINE + 0.45;
const PARTI = [[7.5, P.manca, 0.3, 'GRANDE'], [14.9, P.manca, 4.64, ''], [41.2, P.perno, 8.56, ''], [27.8, P.campo, 11.0, ''], [8.6, P.protagonista, 12.88, '']];
export function scena(t) {
  titolo(t, 'ARRIVARE A FINE MESE · ITALIA 2025', END);
  etichetta(t, 0.08, 'CON GRANDE DIFFICOLTÀ', 4.5);
  numero(t, 0.08, 'più di 7 su 100', 4.5);
  etichetta(t, 4.64, 'CON DIFFICOLTÀ', 6.5);
  numero(t, 4.64, '15 su 100', 6.5);
  etichetta(t, 6.64, 'CON QUALCHE DIFFICOLTÀ', 11.5);
  numero(t, 8.56, '41 su 100', 11.5);
  etichetta(t, 11.6, 'CON FACILITÀ', 14.5);
  numero(t, 12.88, 'meno di 9 su 100', 14.5);
  // barra delle famiglie, 100 = 840 px; ogni quota entra quando la voce la dice
  const y = 800, H = 380, q = k(t, -1, END, 0.01);
  { const kk = k(t, 0.2, END, 0.5); if (kk > 0) rect(X, y + H - 4, W * kk, 4, P.griglia); }
  let x = X;
  PARTI.forEach(([p, c, a], i) => { const w = W * p / 100, kk = mov(ph(t, a, a + 0.6)) * q;
    if (kk > 0) { const h = H * kk; rect(x, y + H - h, w, h, c); if (i) seg(x, y + H - h, x, y + H, 4, P.fondo); } x += w; });
  // la tensione: il gruppo più grande sta nel mezzo
  { const kk = k(t, 6.64, 11.5, 0.4), x0 = X + W * (7.5 + 14.9) / 100, w = W * 41.2 / 100;
    if (kk > 0) seg(x0, y - 30, x0 + w * kk, y - 30, 4, P.crema); }
  scritta(t, 0.5, X, y + H + 52, 22, 600, 'PIÙ DIFFICILE', { out: END, di: 0.3 });
  scritta(t, 0.5, X + W, y + H + 52, 22, 600, 'PIÙ FACILE', { out: END, di: 0.3, anchor: 'end' });
  chiusura(t, 14.64, ['Pochi arrivano', 'tranquilli.'], END);
}
