// 5 · BREVE · R1.5 · Con i figli il margine si stringe? Rubrica «I numeri raccontano», struttura A.
// Domanda unica: con i figli, quanto si restringe il margine della famiglia? Schede D-R1.5-002 (ISTAT 2025: non riescono
// a risparmiare 47,6% senza figli minorenni, 54,7% con 3 o più) e D-R1.5-001 (Eurostat ilc_mdes04 2025: non reggono una
// spesa imprevista coppie senza figli 20,7%, con 3+ figli 36,7%, genitori soli 42,5%).
// Forme (repertorio 15/12): griglia di 100 cerchi (una famiglia ciascuno, conteggio); poi tre archi pieni (semicerchi)
// sulla linea di base con l'area in scala delle quote (42,5% = raggio 140 px). La griglia si ritira in un punto mentre
// nascono gli archi. Nessun elemento in movimento attraversa le scritte: le etichette degli archi stanno sopra la cima.
import { P, scritta, disc, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, semi } from './lib9.js';
export const DUR = dur(26.16, 1.2);
const G0 = 680, S = 62, RC = 24, gx = X + (W - 9 * S) / 2;       // griglia 10×10
const BASE = 1250, rA = p => 140 * Math.sqrt(p / 42.5);
const ARCHI = [{ p: 20.7, a: 15.0, b: 16.0, txt: 'COPPIE SENZA FIGLI' }, { p: 36.7, a: 17.173, b: 18.2, txt: 'CON 3 O PIÙ FIGLI' }, { p: 42.5, a: 20.88, b: 21.86, txt: 'GENITORI SOLI' }];
export function scena(t) {
  titolo(t, 'FAMIGLIE ITALIANE · 2025', 1e9);
  etichetta(t, 0.073, 'NON RIESCONO A RISPARMIARE', 2.16);
  etichetta(t, 2.16, 'FAMIGLIE SENZA FIGLI MINORENNI', 8.88);
  numero(t, 0.073, '48 su 100', 10.88);
  etichetta(t, 8.88, 'CON 3 O PIÙ FIGLI MINORENNI', 12.16);
  numero(t, 10.88, '55 su 100', 15.0);
  etichetta(t, 12.16, 'NON REGGONO UNA SPESA IMPREVISTA', 1e9);
  numero(t, 15.0, '21 su 100', 17.173);
  numero(t, 17.173, '37 su 100', 20.88);
  numero(t, 20.88, '43 su 100', 1e9);
  apri(t, 504, 980, { a: 22.0, b: DUR - 0.25, max: 0.05 });
  // griglia: 48 accese (rosa) con la voce, poi 7 in più; si ritira verso il centro quando entra la spesa imprevista
  const via = mov(ph(t, 12.3, 13.6));
  for (let i = 0; i < 100; i++) {
    const kk = k(t, 0.1 + i * 0.008, 1e9, 0.35) * (1 - via); if (kk <= 0) continue;
    const x = gx + (i % 10) * S, y = G0 + Math.floor(i / 10) * S;
    const cx = lerp(x, 504, via), cy = lerp(y, 960, via);
    disc(cx, cy, RC * kk, P.griglia);
    const on = i < 48 ? mov(voce(t, 0.073 + i * 0.03, 0.073 + i * 0.03 + 0.3)) : i < 55 ? mov(voce(t, 10.88 + (i - 48) * 0.12, 11.2 + (i - 48) * 0.12)) : 0;
    if (on > 0) disc(cx, cy, RC * kk * on, P.manca);
  }
  // tre archi sulla linea di base, area in scala delle quote
  linea(t, 12.6, 13.8, X, BASE, X + W, BASE, 5, P.crema);
  let x = X + 14;
  ARCHI.forEach(A => { const R = rA(A.p); const kk = mov(voce(t, A.a, A.b + 0.3));
    if (kk > 0) semi(x + R, BASE, R * kk, true, P.manca);
    scritta(t, A.a, x + R, BASE - R - 22, 20, 600, A.txt, { anchor: 'middle', di: 0.3 });
    x += 2 * R + 40; });
  chiudi();
}
