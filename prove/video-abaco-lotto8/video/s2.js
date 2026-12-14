// 2 · BREVE · I2.5 · Anche le obbligazioni hanno i loro crolli. Leva: rischio. Voce v2 (contesto a voce + chiusura).
// Schede D-I2.5-001 (BCE YC, spot 10 anni AAA area euro: −0,30% dic. 2021, 2,17% dic. 2022)
// e D-I2.5-002 [C] (titolo senza cedola a 10 anni: prezzo da circa 103 a circa 82, circa −20%).
// Scala dichiarata: rendimento 1% = 120 px; prezzo 100 = barra di 520 px.
// Chiusura («Affidabile e stabile non sono sinonimi…»): la figura si risolve in una sola barra del prezzo, con il quinto
// perso, e una linea crema che oscilla sopra (il prezzo che cambia ogni giorno); il tracciato rallenta e si ferma.
import { P, rect, seg, poly, scritta, rev, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur } from './lib8.js';
export const DUR = dur(25.68, 1.0);
const R0 = 20.0;
export function scena(t) {
  titolo(t, 'TITOLI DI STATO AAA · 10 ANNI', 1e9);
  // —— afferma: a fine 2021 rendevano sotto zero ——
  etichetta(t, 0.15, 'I TITOLI DI STATO PIÙ SOLIDI D\'EUROPA', 6.36);
  numero(t, 0.24, 'fine 2021', 7.04);
  const y0 = 1060, U = 120, xa = X + 80, xb = X + W - 80, fuori = 14.3;
  const kz = rev(ph(t, 0.5, 1.3)) * (1 - rev(ph(t, fuori, fuori + 0.4)));
  if (kz > 0) seg(X, y0, X + W * kz, y0, 3, P.crema);
  scritta(t, 1.0, X + W - 60, y0 - 16, 22, 600, '0%', { out: fuori, di: 0.3 });
  scritta(t, 1.6, xa - 40, y0 + 90, 22, 600, 'DIC 2021', { out: fuori, di: 0.3 });
  const kt = k(t, 4.8, fuori, 0.4), xt = X + W / 2, yt = y0 + 200;
  if (kt > 0) poly([[xt - 50 * kt, yt], [xt + 50 * kt, yt], [xt, yt - 86 * kt]], P.perno);
  scritta(t, 5.0, xt + 80, yt - 10, 22, 600, 'SCADENZA 10 ANNI', { out: fuori, di: 0.3 });
  etichetta(t, 6.36, 'RENDIMENTO A 10 ANNI', 8.48);
  const kd = k(t, 7.04, fuori, 0.5), ya = y0 + 0.30 * U;
  if (kd > 0) rect(xa - 18 * kd, ya - 18 * kd, 36 * kd, 36 * kd, P.manca);
  numero(t, 7.04, 'sotto 0', 8.48);
  // —— complica: un anno dopo più del 2% ——
  etichetta(t, 8.48, 'UN ANNO DOPO', 14.56);
  scritta(t, 9.96, xb - 60, y0 + 90, 22, 600, 'DIC 2022', { out: fuori, di: 0.3 });
  const yb = y0 - 2.17 * U, kl = rev(ph(t, 10.0, 12.8)) * (1 - rev(ph(t, fuori, fuori + 0.4)));
  if (kl > 0) seg(xa, ya, lerp(xa, xb, kl), lerp(ya, yb, kl), 5, P.crema);
  const kp = k(t, 12.8, fuori, 0.4);
  if (kp > 0) rect(xb - 18 * kp, yb - 18 * kp, 36 * kp, 36 * kp, P.protagonista);
  numero(t, 12.88, 'più del 2%', 14.56);
  // —— rivela: quindi il prezzo di mercato è sceso di circa un quinto ——
  etichetta(t, 14.56, 'IL PREZZO DI MERCATO', 18.56);
  const YB = 1340, H = 520, bw = 300, x1 = X + 60, x2c = X + 60 + bw + 120;
  const m = mov(ph(t, R0, 21.6));                       // chiusura: la seconda barra va al centro, la prima si ritira
  const k1 = k(t, 14.7, R0, 0.5); if (k1 > 0) rect(x1, YB - H * k1, bw, H * k1, P.campo);
  scritta(t, 14.8, x1, YB + 44, 22, 600, 'PRIMA', { out: R0, di: 0.3 });
  const x2 = lerp(x2c, (1080 - bw) / 2, m);
  const k2 = k(t, 15.36, 1e9, 0.5); if (k2 > 0) rect(x2, YB - H * k2, bw, H * k2, P.protagonista);
  scritta(t, 15.46, x2c, YB + 44, 22, 600, 'UN ANNO DOPO', { out: R0, di: 0.3 });
  const km = rev(ph(t, 16.45, 17.1));
  if (km > 0) rect(x2, YB - H, bw, H * 0.2 * km, P.manca);
  const kg = rev(ph(t, 17.1, 17.6)); if (kg > 0) seg(x2, YB - H * 0.8, x2 + bw * kg, YB - H * 0.8, 5, P.fondo);
  numero(t, 17.84, 'un quinto', R0);
  etichetta(t, 18.56, 'IN UN ANNO SOLO', R0);
  // —— chiusura: il prezzo cambia ogni giorno (linea che oscilla sopra la barra, sempre più lenta) ——
  etichetta(t, R0, 'ANCHE IL TITOLO PIÙ SOLIDO', 1e9);
  const n = 16, ym = YB - H - 90, amp = [0, -40, 22, -18, 46, -10, 30, -34, 12, -26, 38, -6, 20, -30, 8, -14, 0];
  const kz2 = rev(ph(t, 21.0, 25.4));                   // tracciato che rallenta (curva di rivelazione)
  const pts = amp.map((a, i) => [X + (W * i) / n, ym + a]);
  const tot = kz2 * n;
  for (let i = 0; i < n; i++) {
    const f = Math.max(0, Math.min(1, tot - i)); if (f <= 0) break;
    const [ax, ay] = pts[i], [bx2, by2] = pts[i + 1];
    seg(ax, ay, lerp(ax, bx2, f), lerp(ay, by2, f), 5, P.crema);
  }
  scritta(t, 22.84, X, ym - 90, 22, 600, 'CAMBIA PREZZO OGNI GIORNO', { di: 0.3 });
}
