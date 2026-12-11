// Video A · Gli abbonamenti visti insieme (R14.4). t = secondi della voce. Esempio ipotetico: cinque costi mensili, 80 € in tutto.
// Scala del video: 1 € = 500 px² (area = cifra). Dopo la svolta la scala si riduce di 5 volte in lato (25 in area), dichiarata a schermo.
import { P, add, rect, linea, scritta, rev, mov, usc, ph, lerp } from '/prove/video-abaco-lotto2/lib/abaco.js';
export const DUR = 42.5;
const FINE = 41.5;

const BY = 1160, side = e => Math.sqrt(e * 500);
const COSTI = [[15, 'STREAMING', 0.069], [11, 'MUSICA', 1.36], [3, 'SPAZIO ONLINE', 2.32], [10, 'APP', 3.12], [41, 'PALESTRA', 3.92]];
const ETI = [15.68, 16.32, 16.88, 18.0, 18.64];
const LS = COSTI.map(c => side(c[0]));
const GAP0 = (840 - LS.reduce((a, b) => a + b)) / 4;
const S80 = side(80);              // 200 px: un mese
const Z = 0.2;                     // riduzione di scala alla svolta (lato)

export function scena(t) {
  linea(t, 0.0, 0.8, 84, BY, 924, BY, 2, P.griglia, FINE, FINE + 0.6);
  scritta(t, 0.07, 84, 340, 28, 600, 'OGNI MESE', { out: 22.2 });

  // —— cinque costi, uno alla volta, lontani tra loro ——
  const join = mov(ph(t, 19.7, 20.6)), merge = mov(ph(t, 20.8, 21.4));
  let x = 84;
  COSTI.forEach(([e, lab, a], i) => {
    const s = LS[i], k = rev(ph(t, a, a + 0.5)), q = usc(ph(t, 20.75, 21.0));
    const gx = lerp(x, 84 + LS.slice(0, i).reduce((p, v) => p + v, 0), join);
    if (k > 0 && q < 1) rect(gx, BY - s * k, s, s * k, P.protagonista);
    scritta(t, a + 0.15, gx, BY + 46, 34, 500, `${e} €`, { out: 19.6 });
    scritta(t, ETI[i], gx, BY - s - 18 - (i === 2 ? 64 : 0), 18, 600, lab, { out: 19.6 });
    x += s + GAP0;
  });

  // —— in fila: 80 € al mese ——
  scritta(t, 20.8, 84, 520, 110, 800, '80 € al mese', { out: 22.2 });
  // —— un anno: 12 mesi da 80 € (griglia 4 × 3) ——
  scritta(t, 22.36, 84, 340, 28, 600, 'OGNI ANNO', { out: 27.0 });
  scritta(t, 22.8, 84, 520, 110, 800, '960 € l’anno', { out: 27.0 });
  const zoom = mov(ph(t, 27.1, 28.3)), sc = lerp(1, Z, zoom);
  const qEnd = usc(ph(t, FINE, FINE + 0.4));
  for (let m = 0; m < 12; m++) {
    const col = m % 4, row = Math.floor(m / 4), a = m === 0 ? 20.95 : 22.8 + m * 0.07;
    const k = rev(ph(t, a, a + 0.45)); if (k <= 0 || qEnd >= 1) continue;
    const c = S80 * sc, xx = 84 + col * c, yy = BY - (row + 1) * c;
    rect(xx, yy + c * (1 - k), c, c * k * (1 - qEnd), P.protagonista);
  }
  // linee dei mesi (costruzione)
  { const c = S80 * sc, k = mov(ph(t, 23.7, 24.2)), q = usc(ph(t, 28.3, 28.6));
    if (k > 0 && q < 1) { for (let i = 1; i < 4; i++) linea(t, 23.7, 24.2, 84 + i * c, BY, 84 + i * c, BY - 3 * c, 2, P.fondo, 27.0, 27.1);
      for (let j = 1; j < 3; j++) linea(t, 23.7, 24.2, 84, BY - j * c, 84 + 4 * c, BY - j * c, 2, P.fondo, 27.0, 27.1); } }

  // —— la svolta: il tempo. Dieci anni, un rettangolo per anno (scala ridotta) ——
  scritta(t, 28.0, 84, 384, 20, 600, 'SCALA RIDOTTA · 1 RETTANGOLO = 1 ANNO', { out: FINE });
  scritta(t, 29.28, 84, 340, 28, 600, 'IN 10 ANNI', { out: FINE });
  scritta(t, 30.48, 84, 520, 130, 800, '9.600 €', { out: FINE });
  const bw = 4 * S80 * Z, bh = 3 * S80 * Z, g = 10;
  for (let y = 1; y < 10; y++) {
    const col = y % 5, row = Math.floor(y / 5), a = 29.4 + y * 0.2, k = rev(ph(t, a, a + 0.45));
    if (k <= 0 || qEnd >= 1) continue;
    const xx = 84 + col * (bw + g), yy = BY - (row + 1) * bh - row * g;
    rect(xx, yy + bh * (1 - k), bw, bh * k * (1 - qEnd), P.protagonista);
  }
  scritta(t, 29.6, 84, BY + 46, 22, 600, 'ANNO 1', { out: 37.2 });
  scritta(t, 31.3, 84 + 4 * (bw + g), BY - 2 * bh - g - 30, 22, 600, 'ANNO 10', { out: FINE });

  // —— chiusura sul picco: il singolo costo contro la somma ——
  { const s = side(15) * Z, k = rev(ph(t, 37.4, 37.9)), q = usc(ph(t, FINE, FINE + 0.4));
    if (k > 0 && q < 1) { rect(84, BY - s, s, s, P.perno); }
    scritta(t, 37.5, 84 + 24, BY + 46, 22, 600, '15 € · UN MESE', { out: 38.95 }); }
  { const W = 5 * bw + 4 * g, H = 2 * bh + g, x0 = 84, y0 = BY - H - 14, x1 = 84 + W, y1 = BY;
    linea(t, 39.0, 39.5, x0, y0, x1, y0, 5, P.crema, FINE, FINE + 0.4);
    linea(t, 39.1, 39.6, x1, y0, x1, y1, 5, P.crema, FINE, FINE + 0.4);
    linea(t, 39.2, 39.7, x1, y1, x0, y1, 5, P.crema, FINE, FINE + 0.4);
    linea(t, 39.3, 39.8, x0, y1, x0, y0, 5, P.crema, FINE, FINE + 0.4); }
}
