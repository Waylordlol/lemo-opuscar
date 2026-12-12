// 04 · I12.1 · La casa non sale da sola. Schede D-I12.1-001..003 (Eurostat prc_hpi_a 2015=100; OCSE prezzi reali delle case).
import { P, rect, seg, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, dur } from './lib4.js';
const FINE = 18.96; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'PREZZI DELLE CASE', END);
  const base = 1320, kh = 3.6, bw = 260;
  const barra = (x, h, kk, c) => { const q = h * kh * kk; rect(x, base - q, bw, q, c); };
  // 1. Italia 2010 → oggi: un po' meno (118 → 116)
  etichetta(t, 0.08, 'UNA CASA IN ITALIA · INDICE DEI PREZZI', 5.6);
  numero(t, 1.73, '2010', 4.3);
  numero(t, 4.40, 'un po’ meno', 5.6);
  barra(X, 118.1, k(t, 0.3, 5.6, 0.6), P.campo);
  barra(X + bw + 60, 116.2, k(t, 2.7, 5.6, 0.6), P.protagonista);
  scritta(t, 0.5, X, base + 40, 22, 600, '2010', { out: 5.6, di: 0.3 });
  scritta(t, 2.8, X + bw + 60, base + 40, 22, 600, 'OGGI', { out: 5.6, di: 0.3 });
  // 2. dal 2015: UE +62%, Italia +16% (linea crema = livello 2015)
  etichetta(t, 5.74, 'DAL 2015 · PREZZI DELLE CASE', 11.9);
  numero(t, 8.12, '+62% in Europa', 10.9);
  numero(t, 11.12, '+16% in Italia', 11.9);
  { const kk = k(t, 5.9, END, 0.6); if (kk > 0) seg(X, base - 100 * kh, X + (2 * bw + 60) * kk, base - 100 * kh, 3, P.crema); }
  scritta(t, 6.1, X + 2 * bw + 84, base - 100 * kh + 8, 22, 600, '2015', { out: END, di: 0.3 });
  { const kk = k(t, 5.9, 11.9, 0.4), h = lerp(100, 161.9, mov(ph(t, 8.12, 9.0))); barra(X, h, kk, P.perno); }
  scritta(t, 8.2, X, base + 40, 22, 600, 'UE', { out: 11.9, di: 0.3 });
  // 3. Italia, tolta l'inflazione: 5% meno (116 nominale → 95 reale)
  { const kk = k(t, 6.0, END, 0.4), h = lerp(lerp(100, 116.2, mov(ph(t, 11.12, 11.8))), 94.6, mov(ph(t, 14.64, 15.4)));
    const x = lerp(X + bw + 60, X, mov(ph(t, 11.9, 12.5))); barra(x, h, kk, P.protagonista);
    scritta(t, 8.2, X + bw + 60, base + 40, 22, 600, 'ITALIA', { out: 11.9, di: 0.3 }); }
  etichetta(t, 12.0, 'ITALIA · TOLTA L’INFLAZIONE', 17.1);
  numero(t, 14.64, '−5%', 17.1);
  chiusura(t, 17.28, ['Anche il mattone', 'oscilla.'], END);
}
