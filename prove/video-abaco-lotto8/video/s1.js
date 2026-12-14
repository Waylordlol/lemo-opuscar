// 1 · BREVE · R8.1 · Un debito al 10% e un conto allo 0,3%. Leva: debito.
// Schede D-I4.4-002 (BCE MIR, conti a vista famiglie 0,26%), D-R8.1-001 (BCE MIR, TAEG credito al consumo 10,84%, ott. 2026),
// D-R8.1-002 [C] (10.000 € per un anno: 26 € contro 1.084 €).
// Scala dichiarata (solo questo video): 1.084 € = quadrato di 560 px; area proporzionale all'importo (26 € = 86 px).
// Finale sul dato più forte («più di mille euro di interessi»): il quadrato rosa resta fermo accanto al quadratino verde.
import { P, rect, seg, scritta, rev, ph } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, dur } from './lib8.js';
export const DUR = dur(14.8, 1.5);
const L = 560, l = L * Math.sqrt(26 / 1084), YB = 1340;
export function scena(t) {
  titolo(t, 'CONTO E PRESTITO · ITALIA', 1e9);
  // —— afferma: 10.000 € sul conto rendono 26 € in un anno ——
  etichetta(t, 0.16, 'SUL CONTO DI UNA FAMIGLIA', 3.44);
  numero(t, 0.16, '10.000 €', 3.92);
  const yb = 720, hb = 180;
  const kb = k(t, 0.4, 11.3, 0.6);
  if (kb > 0) rect(X, yb, W * kb, hb, P.campo);
  scritta(t, 0.6, X, yb + hb + 44, 22, 600, '10.000 €', { out: 11.0, di: 0.3 });
  // un anno: la linea del tempo si traccia sotto il conto
  const ka = rev(ph(t, 2.6, 3.4)) * (1 - rev(ph(t, 11.0, 11.4)));
  if (ka > 0) seg(X, yb + hb + 80, X + W * ka, yb + hb + 80, 3, P.crema);
  scritta(t, 2.9, X + W - 110, yb + hb + 44, 22, 600, '1 ANNO', { out: 11.0, di: 0.3 });
  etichetta(t, 3.44, 'RENDONO IN UN ANNO', 5.42);
  numero(t, 3.92, '26 €', 5.42);
  quad(X + L + 40, YB - l, l, k(t, 3.92, 1e9, 0.4), P.protagonista);
  scritta(t, 4.1, X + L + 40, YB + 44, 22, 600, 'IL CONTO RENDE', { di: 0.3 });
  // —— complica: gli stessi 10.000 € in prestito costano quasi l'11% ——
  etichetta(t, 5.42, 'GLI STESSI 10.000 € IN PRESTITO', 11.28);
  numero(t, 6.08, '10.000 €', 9.4);
  const kp = rev(ph(t, 7.5, 8.1)) * (1 - rev(ph(t, 11.0, 11.4)));
  if (kp > 0) { seg(X, yb - 2, X + W * kp, yb - 2, 5, P.crema); }
  numero(t, 9.4, 'quasi 11%', 11.28);
  const fs = 0.1084 * W, ks = k(t, 9.7, 12.9, 0.5);
  if (ks > 0) rect(X + W - fs, yb, fs, hb * ks, P.manca);
  // —— rivela: in un anno più di mille euro di interessi ——
  etichetta(t, 11.28, 'IN UN ANNO, DI INTERESSI', 1e9);
  const kq = k(t, 12.9, 1e9, 0.7);
  quad(X, YB - L, L, 0, P.manca);
  if (kq > 0) rect(X, YB - L * kq, L, L * kq, P.manca);
  scritta(t, 13.0, X, YB + 44, 22, 600, 'IL PRESTITO COSTA', { di: 0.3 });
  numero(t, 13.28, 'più di 1.000 €', 1e9);
}
