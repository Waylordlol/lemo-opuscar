// Video 3 · Quanto può durare un capitale. t = secondi della voce. Scala del brand: 140.000 € = 360 px di lato.
import { P, add, rect, disc, poly, linea, scritta, rev, mov, usc, ph, lerp, lato, raggio } from '/prove/video-abaco-a/lib/abaco.js';
export const DUR = 42.8;

const HY = 1150, S = lato(100000), SX = 84, SY = HY - S;     // capitale: quadrato di 304 px
const R4 = raggio(4000), R3 = raggio(3000), R1 = raggio(1000);
const GX = 486, GY = 566, GP = 44;                               // 100 scenari
const cella = n => [GX + (n % 10) * GP, GY + Math.floor(n / 10) * GP];

export function scena(t) {
  linea(t, 0.0, 0.9, 84, HY, 924, HY, 2, P.griglia, 41.2, 41.9);

  // —— aggancio: centomila euro, quattromila l'anno ——
  scritta(t, 0.05, 84, 560, 150, 800, '100.000 €', { out: 10.15 });
  scritta(t, 0.4, 84, 340, 28, 600, 'CAPITALE DI OGGI', { out: 10.15 });
  const ink = mov(ph(t, 0.1, 1.0));
  const split = mov(ph(t, 16.55, 17.2)), W6 = S * 0.6, GAP = 12 * split;
  if (ink > 0) { const x = lerp(-420, SX, ink); rect(x, SY, W6, S, P.campo); rect(x + W6 + GAP, SY, S - W6, S, P.campo); }
  linea(t, 16.0, 16.5, SX + W6, SY - 30, SX + W6, HY + 30, 2, P.crema, 16.55, 17.0);

  // il prelievo di 4.000 € (cerchio: si muove)
  { const k = mov(ph(t, 1.82, 2.6)), q = usc(ph(t, 10.15, 10.5));
    if (k > 0 && q < 1) disc(lerp(SX + S - R4, 470, k), SY + R4, R4 * (1 - q), P.protagonista); }
  scritta(t, 2.23, 524, SY + R4 + 14, 40, 500, '4.000 € l’anno', { out: 10.15 });
  scritta(t, 3.3, 524, SY + R4 - 40, 22, 600, 'ADEGUATI ALL’INFLAZIONE', { out: 10.15 });
  // trent'anni: il tempo
  { const k = rev(ph(t, 4.83, 5.6)), q = usc(ph(t, 10.15, 10.6)); const L = 324, h = 81;
    if (k > 0 && q < 1) poly([[924 - L * k * (1 - q), HY], [924, HY], [924, HY - h * k * (1 - q)]], P.perno); }
  scritta(t, 5.41, 924, HY + 50, 24, 600, '30 ANNI', { anchor: 'end', out: 10.15 });

  // —— lo studio ——
  scritta(t, 10.31, 84, 340, 28, 600, 'UNO STUDIO', { out: 20.1 });
  scritta(t, 11.6, 84, 520, 100, 800, '100.000 scenari', { out: 20.1 });
  scritta(t, 13.1, 84, 384, 26, 600, 'DATI EUROPEI 2000–2025', { out: 20.1 });
  scritta(t, 16.55, SX, SY - 28, 22, 600, '6 SU 10 · AZIONI MONDIALI', { out: 20.1 });
  scritta(t, 18.16, SX + W6 + 12, HY + 50, 22, 600, '4 SU 10 · TITOLI DI STATO TEDESCHI', { out: 20.1 });

  // —— 100 scenari: 78 arrivano in fondo, 22 si esauriscono ——
  scritta(t, 20.3, 84, 340, 28, 600, 'SCENARI SU 100', { out: 41.2 });
  for (let n = 0; n < 100; n++) {
    const [x, y] = cella(n);
    if (n < 78) { const a = 20.4 + n * 0.022, k = rev(ph(t, a, a + 0.4)), q = usc(ph(t, 41.2, 41.6)); if (k > 0) disc(x, y, 16 * k * (1 - q), P.protagonista); }
    else {
      const a = 23.48 + (n - 78) * 0.03, k = rev(ph(t, a, a + 0.4));
      const via = n < 96 ? usc(ph(t, 30.9 + (n - 78) * 0.05, 31.3 + (n - 78) * 0.05)) : usc(ph(t, 41.2, 41.6));
      if (k > 0 && via < 1) disc(x, y, 16 * k * (1 - via), P.manca);
      if (n < 96) { const b = 31.8 + (n - 78) * 0.03, k2 = rev(ph(t, b, b + 0.4)), q = usc(ph(t, 41.2, 41.6)); if (k2 > 0) disc(x, y, 16 * k2 * (1 - q), P.protagonista); }
    }
  }
  // confine tra chi arriva e chi si esaurisce (gradino nella griglia)
  const confine = (n, a, b, c, d) => {
    const col = n % 10, row = Math.floor(n / 10), h = GP / 2;
    const xL = GX - h, xR = GX + 9 * GP + h, xc = GX + col * GP - h, yTop = GY + row * GP - h, yBot = yTop + GP;
    linea(t, a, b, xL, yBot, xc, yBot, 2, P.crema, c, d);
    linea(t, a, b, xc, yBot, xc, yTop, 2, P.crema, c, d);
    linea(t, a, b, xc, yTop, xR, yTop, 2, P.crema, c, d);
  };
  confine(78, 23.2, 23.8, 30.6, 31.1);
  confine(96, 32.0, 32.6, 41.2, 41.8);
  scritta(t, 23.9, 84, 520, 130, 800, '22 su 100', { out: 30.0 });

  // —— si abbassa il prelievo: 3.000 € ——
  const C4 = [84 + R4, 700], C3 = [84 + R4, 790];
  const cutK = mov(ph(t, 38.1, 38.9)), P1 = [290, 612];
  { const k = rev(ph(t, 26.3, 26.9)), q = usc(ph(t, 41.2, 41.6));
    if (k > 0) { disc(C4[0], C4[1], R4 * k * (1 - q), P.protagonista);
      if (cutK > 0) disc(C4[0] + R4 - R1 - 2, C4[1], R1 * (1 - q), P.fondo); } }
  scritta(t, 26.5, 84 + 2 * R4 + 22, 714, 36, 500, '4.000 €', { out: 41.2 });
  { const k = rev(ph(t, 28.39, 29.0)), q = usc(ph(t, 41.2, 41.6)); if (k > 0) disc(C3[0], C3[1], R3 * k * (1 - q), P.protagonista); }
  scritta(t, 28.39, 84 + 2 * R4 + 22, 804, 36, 500, '3.000 €', { out: 41.2 });
  scritta(t, 32.35, 84, 520, 130, 800, '4 su 100', { out: 33.6 });

  // —— il nome, per ultimo ——
  scritta(t, 33.8, 84, 384, 26, 600, 'NEGLI STATI UNITI', { out: 41.2 });
  scritta(t, 35.22, 84, 520, 110, 800, 'Regola del 4%', { out: 41.2 });

  // —— chiusura: mille euro l'anno (la mossa forte: compasso, taglio, tangenti) ——
  { const cx = C4[0] + R4 - R1 - 2, cy = C4[1], rr = R1 + 5, k = mov(ph(t, 37.43, 38.0)), q = usc(ph(t, 38.9, 39.2));
    if (k > 0 && q < 1) { const c = 2 * Math.PI * rr; add(`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${P.crema}" stroke-width="2" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - k)}" transform="rotate(-90 ${cx} ${cy})"/>`); }
    if (cutK > 0) { const q2 = usc(ph(t, 41.2, 41.6)); const px = lerp(cx, P1[0], cutK), py = lerp(cy, P1[1], cutK);
      disc(px, py, R1 * (1 - q2), P.protagonista);
      linea(t, 38.9, 39.4, cx, cy - R1, P1[0], P1[1] - R1, 2, P.crema, 41.2, 41.7);
      linea(t, 39.0, 39.5, cx, cy + R1, P1[0], P1[1] + R1, 2, P.crema, 41.2, 41.7); } }
  scritta(t, 38.3, P1[0] + R1 + 16, P1[1] + 4, 36, 500, '1.000 €', { out: 41.2 });
  scritta(t, 38.5, P1[0] + R1 + 16, P1[1] + 36, 20, 600, 'L’ANNO', { out: 41.2 });
}
