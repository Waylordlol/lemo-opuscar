// Video C · Un desiderio non è un obiettivo (P1.1). t = secondi della voce. Esempio ipotetico: anticipo di 40.000 € in 72 o 48 mesi, senza rendimenti.
// Scala del video: 2,5 volte quella del brand (40.000 € = quadrato di 481 px). Nel finale le due rate si ingrandiscono 4 volte, dichiarato a schermo.
import { P, rect, poly, linea, scritta, rev, mov, usc, ph, lerp, lato } from '/prove/video-abaco-lotto2/lib/abaco.js';
export const DUR = 40.9;
const FINE = 40.0;

const K = 2.5, S = lato(40000) * K, X0 = 84, BY = 1160, TOP = BY - S;   // 481 px
const CW = S / 12;                                                    // un mese in larghezza: 12 mesi per riga
const PXY = S / 6;                                                    // un anno sulla linea del tempo = una riga a 6 anni
const RX = 620;                                                       // zona destra: le rate
const qF = t => usc(ph(t, FINE, FINE + 0.4));

export function scena(t) {
  // —— il desiderio: una casa disegnata, solo contorno ——
  const L = (a, b, x1, y1, x2, y2, out = FINE) => linea(t, a, b, x1, y1, x2, y2, 2, P.crema, out, out + 0.4);
  L(0.07, 0.7, X0, BY, X0 + S, BY);
  L(0.3, 0.9, X0 + S, BY, X0 + S, TOP, 13.7);
  L(0.5, 1.1, X0 + S, TOP, X0, TOP, 13.7);
  L(0.7, 1.3, X0, TOP, X0, BY, 13.7);
  L(1.0, 1.6, X0, TOP, X0 + S / 2, TOP - 200, 6.3);
  L(1.2, 1.8, X0 + S / 2, TOP - 200, X0 + S, TOP, 6.3);
  scritta(t, 3.68, 84, 340, 28, 600, 'UN DESIDERIO', { out: 6.25 });

  // —— un obiettivo: quanto e quando ——
  scritta(t, 6.32, 84, 340, 28, 600, 'UN OBIETTIVO', { out: 23.4 });
  scritta(t, 8.28, X0 + S + 30, TOP + 30, 26, 600, 'QUANTO', { out: 13.7 });
  scritta(t, 9.2, X0 + S + 30, BY + 120, 26, 600, 'QUANDO', { out: 16.2 });

  // —— 40.000 € di anticipo (protagonista, quadrato = pesa) ——
  { const k = rev(ph(t, 13.8, 14.7)), q = qF(t); if (k > 0 && q < 1) rect(X0, BY - S * k, S, S * k * (1 - q), P.protagonista); }
  scritta(t, 14.4, 84, 384, 22, 600, 'ANTICIPO DELLA CASA', { out: FINE });
  scritta(t, 14.92, 84, 520, 120, 800, '40.000 €', { out: 17.25 });

  // —— il tempo: 6 anni, una riga del quadrato per anno ——
  const anni = lerp(6, 4, mov(ph(t, 27.3, 28.3)));
  { const k = mov(ph(t, 16.3, 17.2)), q = qF(t), Lt = 6 * PXY * k * (1 - q), y = BY + 110, h = 20 + 0.1 * 6 * PXY;
    if (Lt > 0) {
      const persi = (6 - anni) * PXY;                         // gli anni che passano prima di iniziare: solo contorno
      const hx = x => h * (x - X0) / (6 * PXY);
      if (persi > 0) { linea(t, 23.6, 24.2, X0, y, X0 + persi, y, 2, P.crema, FINE, FINE + 0.4);
        linea(t, 23.6, 24.2, X0, y, X0 + persi, y - hx(X0 + persi), 2, P.crema, FINE, FINE + 0.4); }
      const xs = X0 + persi, xe = X0 + Lt;
      if (xe > xs) poly([[xs, y], [xe, y], [xe, y - hx(xe)], [xs, y - hx(xs)]], P.perno);
    } }
  scritta(t, 16.32, X0 + 6 * PXY + 20, BY + 108, 30, 500, '6 anni', { out: 27.2 });
  scritta(t, 27.28, X0 + 6 * PXY + 20, BY + 108, 30, 500, 'tra 2 anni', { out: FINE });

  // —— i mesi: 72 celle (12 × 6), poi 48 (12 × 4) ——
  { const kV = mov(ph(t, 17.3, 18.0)), q = qF(t);
    if (kV > 0 && q < 1) {
      for (let i = 1; i < 12; i++) linea(t, 17.3 + i * 0.02, 17.9 + i * 0.02, X0 + i * CW, BY, X0 + i * CW, TOP, 2, P.fondo, FINE, FINE + 0.4);
      const rows = lerp(6, 4, mov(ph(t, 28.8, 29.8)));
      for (let j = 1; j < 6; j++) { const yy = BY - j * S / rows; if (yy > TOP + 1) linea(t, 17.5 + j * 0.04, 18.1 + j * 0.04, X0, yy, X0 + S, yy, 2, P.fondo, FINE, FINE + 0.4); }
    } }
  scritta(t, 17.32, 84, 520, 120, 800, '72 mesi', { out: 23.4 });
  scritta(t, 28.8, 84, 520, 120, 800, '48 mesi', { out: 31.7 });

  // —— una rata si stacca dal quadrato: circa 550 € e circa 830 € ——
  const Z = lerp(1, 4, mov(ph(t, 34.0, 35.2)));
  const rata = (a, h, x) => {
    const k = mov(ph(t, a, a + 0.8)), q = qF(t); if (k <= 0 || q >= 1) return;
    const w = CW * Z, hh = h * Z * (1 - q);
    const sx = lerp(X0, x, k), sy = lerp(BY, BY, k);
    rect(sx, sy - hh, w, hh, P.protagonista);
    return { sx, sy, w, hh };
  };
  const h550 = S / 6, h830 = S / 4;
  const r1 = rata(19.04, h550, RX);
  scritta(t, 19.6, RX, BY - h550 - 24, 26, 500, 'circa 550 €', { out: 33.9 });
  const xr2 = lerp(RX + 170, RX + CW * 4 + 8, mov(ph(t, 34.0, 35.2)));
  const r2 = rata(31.84, h830, xr2);
  scritta(t, 32.2, 924, BY - h830 - 24, 26, 500, 'circa 830 €', { out: 33.9, anchor: 'end' });
  // la metà in più (perno) sopra la quota uguale
  if (r2) { const k = mov(ph(t, 36.2, 36.9)); if (k > 0) rect(r2.sx, r2.sy - r2.hh, r2.w, (r2.hh - h550 * Z * (1 - qF(t))) * k, P.perno); }
  scritta(t, 35.2, RX, BY - h550 * 4 - 24, 30, 500, '550 €', { out: FINE });
  scritta(t, 35.2, RX + CW * 4 + 8, BY - h830 * 4 - 24, 30, 500, '830 €', { out: FINE });
  scritta(t, 36.9, RX + CW * 4 + 8, BY - h830 * 4 + 40, 22, 600, '+ LA METÀ', { out: FINE, fill: P.fondo });
  scritta(t, 34.6, RX, 384, 20, 600, 'UNA RATA · INGRANDITA 4 VOLTE', { out: FINE });
  scritta(t, 33.84, 84, 340, 28, 600, 'STESSA CASA · STESSO ANTICIPO', { out: FINE });
}
