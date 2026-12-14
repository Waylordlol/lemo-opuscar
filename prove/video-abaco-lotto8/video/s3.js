// 3 · BREVE · P1.4 · Le previsioni delle famiglie sul proprio reddito. Leva: obiettivo. Voce v2 (contesto a voce + chiusura).
// Schede D-R5.5-001 (BCE CES C3210, ott. 2026: 34,3% si aspetta un reddito più alto), D-P1.4-001 (CES C3220: aumento atteso, mediana 0)
// e D-P1.4-002 (CES C1120: inflazione attesa a 12 mesi, mediana 4,9% → metà si aspetta quasi il 5% o più).
// Scala dichiarata: 1% = 150 px (4,9% = 735 px).
// Voce v3 dopo il controllo di verità (14/12): «metà … non si aspettava nessun aumento», chiusura «…con quello che si guadagna si compra meno.»
// Chiusura: la figura si risolve in un quadrato crema (gli stessi euro,
// contorno che non cambia) pieno di verde (ciò che comprano); la barra dei prezzi entra e ne occupa il 4,9%, in rosa.
import { P, add, rect, seg, scritta, rev, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, dur } from './lib8.js';
export const DUR = dur(20.0, 1.0);
const R0 = 15.2;
export function scena(t) {
  titolo(t, 'FAMIGLIE ITALIANE · TRA UN ANNO', 1e9);
  // —— afferma: in Italia, a ottobre, una famiglia su tre si aspettava di guadagnare di più ——
  etichetta(t, 0.08, 'IN ITALIA, A OTTOBRE', 3.04);
  numero(t, 1.84, '1 su 3', 6.28);
  const s = 240, g = 60, y = 860;
  for (let i = 0; i < 3; i++) {
    const kk = k(t, 0.3 + i * 0.12, 5.8 + (2 - i) * 0.05, 0.4); if (kk <= 0) continue;
    quad(X + i * (s + g), y, s, kk, P.griglia);
    if (i === 0) { const kc = rev(ph(t, 2.64, 3.0)); if (kc > 0) quad(X, y, s, kk * kc, P.protagonista); }
  }
  etichetta(t, 3.04, 'SI ASPETTAVA DI GUADAGNARE DI PIÙ', 5.84);
  scritta(t, 3.5, X, y + s + 44, 22, 600, 'PIÙ REDDITO', { out: 5.8, di: 0.3 });
  // —— complica: per metà l'aumento atteso era zero ——
  etichetta(t, 5.84, 'AUMENTO DI REDDITO ATTESO', 9.2);
  numero(t, 6.28, 'metà', 8.4);
  const yh = 800, hh = 300, kh = k(t, 6.2, 9.1, 0.5), km = k(t, 6.7, 9.1, 0.5);
  if (kh > 0) rect(X, yh, W * kh, hh, P.griglia);
  if (km > 0) rect(X, yh, (W / 2 - 6) * km, hh, P.manca);
  scritta(t, 6.9, X, yh + hh + 44, 22, 600, 'METÀ DELLE FAMIGLIE', { out: 9.1, di: 0.3 });
  numero(t, 8.4, 'nessuno', 12.76);
  // —— rivela: e non è tutto, metà si aspettava prezzi più alti di quasi il 5% o più ——
  etichetta(t, 9.2, 'E NON È TUTTO', 10.56);
  const U = 150, y1 = 860, y2 = 1120, h = 200;
  const ka = rev(ph(t, 9.3, 10.0)) * (1 - rev(ph(t, R0, R0 + 0.4)));
  if (ka > 0) seg(X, y1 - 20, X, y1 - 20 + (y2 + h + 40 - y1) * ka, 3, P.crema);
  scritta(t, 9.7, X + 30, y1 + h / 2 + 8, 22, 600, 'AUMENTO ATTESO · NESSUNO', { out: R0, di: 0.3 });
  etichetta(t, 10.56, 'PREZZI ATTESI TRA UN ANNO', R0);
  scritta(t, 11.85, X, y2 + h + 44, 22, 600, 'PREZZI ATTESI', { out: R0, di: 0.3 });
  numero(t, 12.76, 'quasi 5%', R0);
  // —— chiusura: la figura si risolve ——
  const S = 480, qx = (1080 - S) / 2, qy = 840, st = S * 0.049;
  const kp = rev(ph(t, 11.8, 13.4)), m = mov(ph(t, 16.8, 18.6));
  // barra dei prezzi: dalla sua posizione alla striscia rosa dentro il quadrato (stessa scala: 4,9% del lato)
  const bx = lerp(X, qx + S - st, m), byy = lerp(y2, qy, m), bw = lerp(4.9 * U * kp, st, m), bh = lerp(h, S, m);
  const ko = rev(ph(t, R0 + 0.2, R0 + 1.2));                      // contorno crema: gli stessi euro
  const kf = rev(ph(t, R0 + 0.6, R0 + 1.4));                      // dentro, quello che comprano
  if (kf > 0) rect(qx, qy + S * (1 - kf), S - (S === 0 ? 0 : st * m), S * kf, P.protagonista);
  if (kp > 0) rect(bx, byy, bw, bh, P.manca);
  if (ko > 0) { const o = 3; seg(qx, qy, qx + S * ko, qy, o, P.crema); seg(qx + S, qy, qx + S, qy + S * ko, o, P.crema);
    seg(qx + S, qy + S, qx + S - S * ko, qy + S, o, P.crema); seg(qx, qy + S, qx, qy + S - S * ko, o, P.crema); }
  etichetta(t, R0 + 0.3, 'STESSO REDDITO', 1e9);
  scritta(t, 18.0, qx, qy + S + 44, 22, 600, 'COMPRA MENO', { di: 0.3 });
}
