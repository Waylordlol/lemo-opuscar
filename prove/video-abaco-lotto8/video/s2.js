// 2 · BREVE · I2.5 · Anche le obbligazioni hanno i loro crolli. Leva: rischio.
// Schede D-I2.5-001 (BCE YC, spot 10 anni AAA area euro: −0,30% dic. 2021, 2,17% dic. 2022)
// e D-I2.5-002 [C] (titolo senza cedola a 10 anni: prezzo da circa 103 a circa 82, circa −20%).
// Scala dichiarata: rendimento 1% = 120 px; prezzo 100 = barra di 520 px.
// Finale sul dato più forte («circa un quinto, in un anno solo»): la barra accorciata resta ferma.
import { P, rect, seg, poly, scritta, rev, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur } from './lib8.js';
export const DUR = dur(16.08, 1.5);
export function scena(t) {
  titolo(t, 'TITOLI DI STATO AAA · 10 ANNI', 1e9);
  // —— afferma: a fine 2021 rendevano meno di zero ——
  etichetta(t, 0.08, 'I TITOLI DI STATO PIÙ SOLIDI D\'EUROPA', 5.68);
  numero(t, 0.24, 'fine 2021', 6.28);
  const y0 = 1060, U = 120, xa = X + 80, xb = X + W - 80, fuori = 11.6;
  const kz = rev(ph(t, 0.5, 1.3)) * (1 - rev(ph(t, fuori, fuori + 0.4)));
  if (kz > 0) seg(X, y0, X + W * kz, y0, 3, P.crema);
  scritta(t, 1.0, X + W - 60, y0 - 16, 22, 600, '0%', { out: fuori, di: 0.3 });
  // dicembre 2021: il punto scende sotto lo zero
  scritta(t, 2.3, xa - 40, y0 + 90, 22, 600, 'DIC 2021', { out: fuori, di: 0.3 });
  // dieci anni: il triangolo del tempo (scadenza)
  const kt = k(t, 4.72, fuori, 0.4), xt = X + W / 2, yt = y0 + 200;
  if (kt > 0) poly([[xt - 50 * kt, yt], [xt + 50 * kt, yt], [xt, yt - 86 * kt]], P.perno);
  scritta(t, 4.9, xt + 80, yt - 10, 22, 600, 'SCADENZA 10 ANNI', { out: fuori, di: 0.3 });
  const kd = k(t, 5.7, fuori, 0.5), ya = y0 + 0.30 * U;
  if (kd > 0) { rect(xa - 18 * kd, ya - 18 * kd, 36 * kd, 36 * kd, P.manca); }
  numero(t, 6.28, 'meno di 0', 7.68);
  etichetta(t, 5.68, 'RENDIMENTO A 10 ANNI', 7.68);
  // —— complica: un anno dopo più del 2% ——
  etichetta(t, 7.68, 'UN ANNO DOPO', 11.76);
  scritta(t, 8.0, xb - 60, y0 + 90, 22, 600, 'DIC 2022', { out: fuori, di: 0.3 });
  const yb = y0 - 2.17 * U, kl = rev(ph(t, 8.2, 10.4)) * (1 - rev(ph(t, fuori, fuori + 0.4)));
  if (kl > 0) seg(xa, ya, lerp(xa, xb, kl), lerp(ya, yb, kl), 5, P.crema);
  const kp = k(t, 10.3, fuori, 0.4);
  if (kp > 0) rect(xb - 18 * kp, yb - 18 * kp, 36 * kp, 36 * kp, P.protagonista);
  numero(t, 10.2, 'più del 2%', 11.76);
  // —— rivela: quindi il prezzo è sceso di circa un quinto ——
  etichetta(t, 11.76, 'QUINDI IL LORO PREZZO', 15.28);
  const YB = 1340, H = 520, bw = 300, x1 = X + 60, x2 = x1 + bw + 120;
  const k1 = k(t, 12.0, 1e9, 0.5); if (k1 > 0) rect(x1, YB - H * k1, bw, H * k1, P.campo);
  scritta(t, 12.1, x1, YB + 44, 22, 600, 'PRIMA', { di: 0.3 });
  const k2 = k(t, 12.56, 1e9, 0.5); if (k2 > 0) rect(x2, YB - H * k2, bw, H * k2, P.protagonista);
  scritta(t, 12.66, x2, YB + 44, 22, 600, 'UN ANNO DOPO', { di: 0.3 });
  // «sceso»: la parte alta della seconda barra diventa ciò che manca (un quinto)
  const km = rev(ph(t, 13.2, 13.9));
  if (km > 0) { rect(x2, YB - H, bw, H * 0.2 * km, P.fondo); rect(x2, YB - H, bw, H * 0.2 * km, P.manca); }
  const kg = rev(ph(t, 13.9, 14.4)); if (kg > 0) seg(x2, YB - H * 0.8, x2 + bw * kg, YB - H * 0.8, 5, P.fondo);
  numero(t, 13.92, 'un quinto', 1e9);
  etichetta(t, 15.28, 'IN UN ANNO SOLO', 1e9);
}
