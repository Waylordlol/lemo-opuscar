// 1 · BREVE · R8.1 · Un debito al 10% e un conto allo 0,3%. Leva: debito. Voce v2 (contesto a voce + chiusura).
// Schede D-I4.4-002 (BCE MIR, conti a vista famiglie 0,26%), D-R8.1-001 (BCE MIR, TAEG credito al consumo 10,84%, ott. 2026),
// D-R8.1-002 [C] (10.000 € per un anno: 26 € contro 1.084 €).
// Scala dichiarata (solo questo video): 1.084 € = quadrato di 560 px; area proporzionale all'importo (26 € = 86 px).
// Voce v3 dopo il controllo di verità (14/12): «se per un anno non si restituisce nulla», chiusura «Con questi tassi medi, avere soldi sul conto e un prestito da ripagare costa.»
// Chiusura: la figura si risolve in una bilancia, il quadrato degli interessi
// da una parte e quello del conto dall'altra (stessa scala ridotta a 0,64), la trave pende piano verso gli interessi.
import { P, add, rect, seg, poly, scritta, rev, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, dur } from './lib8.js';
export const DUR = dur(22.24, 1.0);
const L = 560, l = L * Math.sqrt(26 / 1084), YB = 1340, R0 = 17.0;
export function scena(t) {
  titolo(t, 'CONTO E PRESTITO · ITALIA', 1e9);
  // —— afferma: ai tassi di ottobre, 10.000 € sul conto rendono 26 € in un anno ——
  etichetta(t, 0.08, 'AI TASSI MEDI DI OTTOBRE', 2.48);
  etichetta(t, 2.48, 'SUL CONTO DI UNA FAMIGLIA', 4.64);
  numero(t, 2.48, '10.000 €', 5.12);
  const yb = 720, hb = 180, kb = k(t, 0.4, 13.3, 0.6);
  if (kb > 0) rect(X, yb, W * kb, hb, P.campo);
  scritta(t, 0.7, X, yb + hb + 44, 22, 600, '10.000 €', { out: 13.0, di: 0.3 });
  const ka = rev(ph(t, 5.9, 6.6)) * (1 - rev(ph(t, 13.0, 13.4)));
  if (ka > 0) seg(X, yb + hb + 80, X + W * ka, yb + hb + 80, 3, P.crema);
  scritta(t, 6.1, X + W - 110, yb + hb + 44, 22, 600, '1 ANNO', { out: 13.0, di: 0.3 });
  etichetta(t, 4.64, 'RENDONO IN UN ANNO', 7.12);
  numero(t, 5.12, '26 €', 7.76);
  scritta(t, 5.3, X + L + 40, YB + 44, 22, 600, 'IL CONTO RENDE', { out: R0, di: 0.3 });
  // —— complica: gli stessi 10.000 € in prestito costano in media quasi l'11% ——
  etichetta(t, 7.12, 'GLI STESSI 10.000 € IN PRESTITO', 10.8);
  numero(t, 7.76, '10.000 €', 11.52);
  const kp = rev(ph(t, 9.28, 9.9)) * (1 - rev(ph(t, 13.0, 13.4)));
  if (kp > 0) seg(X, yb - 2, X + W * kp, yb - 2, 5, P.crema);
  etichetta(t, 10.8, 'COSTANO IN MEDIA', 13.36);
  numero(t, 11.52, 'quasi 11%', 13.36);
  const fs = 0.1084 * W, ks = k(t, 11.9, 15.24, 0.5);
  if (ks > 0) rect(X + W - fs, yb, fs, hb * ks, P.manca);
  // —— rivela: in un anno più di mille euro di interessi ——
  etichetta(t, 13.36, 'INTERESSI, UN ANNO SENZA RESTITUIRE NULLA', R0);
  numero(t, 15.24, 'più di 1.000 €', R0);
  scritta(t, 15.4, X, YB + 44, 22, 600, 'IL PRESTITO COSTA', { out: R0, di: 0.3 });
  // —— chiusura: la figura si risolve (bilancia) ——
  etichetta(t, R0, 'UN CONTO E UN PRESTITO INSIEME', 1e9);
  const m = mov(ph(t, R0, 19.2));                 // i quadrati salgono sulla trave
  const kq = k(t, 15.24, 1e9, 0.7), kc = k(t, 5.12, 1e9, 0.4);
  const s = lerp(1, 0.643, m), cx = 504, cy = 1150, hl = 400;
  const kt = rev(ph(t, 17.6, 18.6)), ang = -7 * rev(ph(t, 19.3, 22.4));   // la trave pende piano verso gli interessi
  const Lb = L * s, lb = l * s;
  // posizioni: da quelle dei dati a quelle sulla trave (coordinate prima della rotazione)
  const bx = lerp(X, cx - hl + 20, m), by = lerp(YB - L, cy - Lb, m);
  const sx = lerp(X + L + 40, cx + hl - 20 - lb, m), sy = lerp(YB - l, cy - lb, m);
  if (kt > 0) poly([[cx - 60 * kt, cy + 110], [cx + 60 * kt, cy + 110], [cx, cy + 6]], P.perno);
  add(`<g transform="rotate(${ang.toFixed(3)} ${cx} ${cy})">`);
  if (kt > 0) rect(cx - hl * kt, cy, 2 * hl * kt, 6, P.crema);
  if (kq > 0) rect(bx, by + Lb * (1 - kq), Lb, Lb * kq, P.manca);
  if (kc > 0) quad(sx, sy, lb, kc, P.protagonista);
  add('</g>');
  scritta(t, 19.6, cx - hl + 20, cy + 190, 22, 600, 'COSTA DI PIÙ', { di: 0.3 });
  scritta(t, 21.0, cx + hl - 190, cy + 190, 22, 600, 'RENDE MENO', { di: 0.3 });
}
