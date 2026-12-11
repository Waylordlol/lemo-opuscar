// Video 2 · Un conto non è un piano. t = secondi della voce.
// Scala: un solo importo (9.000 €), inquadrato 3,5× rispetto alla scala del brand (140.000 € = 360 px): lato 320 px.
import { P, rect, disc, poly, linea, scritta, rev, mov, usc, ph, lerp, lato } from '/prove/video-abaco-a/lib/abaco.js';
export const DUR = 47.0;

const Z = 3.5, S = lato(9000) * Z;           // ≈ 320 px
const SX = 84, SY = 760;                      // quadrato: il saldo (pesa, resta)
const RIGHE = [800, 880, 960, 1040];           // quattro compiti, quattro tempi
const PXA = 40;                                // 1 anno = 40 px

export function scena(t) {
  // —— griglia di costruzione ——
  linea(t, 0.0, 0.8, 84, SY, 924, SY, 2, P.griglia, 1.4, 2.2);
  linea(t, 0.1, 0.9, 84, SY + S, 924, SY + S, 2, P.griglia, 1.5, 2.3);
  linea(t, 0.2, 1.0, SX + S, 680, SX + S, 1160, 2, P.griglia, 1.6, 2.4);

  // —— aggancio: novemila euro ——
  scritta(t, 0.05, 84, 520, 170, 800, '9.000 €', { out: 9.3 });
  scritta(t, 1.4, 84, 340, 28, 600, 'DEPOSITO TIPICO', { out: 9.3 });
  scritta(t, 3.3, 84, 384, 26, 600, 'FAMIGLIE DELL’AREA EURO', { out: 9.3 });

  // il quadrato, con il buco del taglio e le quattro fasce della risoluzione
  const ink = mov(ph(t, 0.15, 1.1));
  const cut = mov(ph(t, 29.7, 30.5)) * (1 - mov(ph(t, 35.0, 35.8)));     // il pezzo esce e poi rientra
  const split = mov(ph(t, 36.2, 36.9));                                     // quattro fasce
  const sx = lerp(-400, SX, ink);
  if (ink > 0) {
    const BW = 160, BH = 160, bx = SX + S - BW, by = SY + S - BH;           // pezzo tagliato: angolo in basso a destra
    const gap = 6 * split;
    for (let i = 0; i < 4; i++) {
      const y0 = SY + i * S / 4 + (i ? gap / 2 : 0), y1 = SY + (i + 1) * S / 4 - (i < 3 ? gap / 2 : 0);
      // la parte destra in basso è il pezzo: si disegna a parte
      const ya = Math.max(y0, by), yb = y1;
      if (cut > 0 && yb > ya) { rect(sx, y0, S - BW, y1 - y0, P.campo); if (by > y0) rect(sx + S - BW, y0, BW, Math.min(y1, by) - y0, P.campo); }
      else rect(sx, y0, S, y1 - y0, P.campo);
    }
    if (cut > 0) { const px = lerp(bx, 520, cut), py = lerp(by, 1120, cut);
      rect(px, py, BW, BH, P.campo);
      linea(t, 30.5, 31.1, bx + BW, by, 520 + BW, 1120, 2, P.crema, 34.9, 35.4);
      linea(t, 30.6, 31.2, bx, by + BH, 520, 1120 + BH, 2, P.crema, 34.9, 35.4); }
  }
  scritta(t, 36.6, 84, SY + S + 46, 20, 600, 'PROPORZIONI DI ESEMPIO', { out: 44.0 });

  // —— quasi tutte le famiglie hanno un deposito: 99 su 100 ——
  for (let n = 0; n < 99; n++) {
    const c = n % 10, r = Math.floor(n / 10), a = 6.95 + n * 0.012;
    const k = rev(ph(t, a, a + 0.4)), q = usc(ph(t, 9.3 + c * 0.02, 9.7 + c * 0.02)); if (k <= 0 || q >= 1) continue;
    const s = 24 * k * (1 - q);
    rect(604 + c * 32 + (24 - s) / 2, SY + r * 32 + (24 - s) / 2, s, s, P.protagonista);
  }
  scritta(t, 7.0, 604, 720, 64, 800, '99 su 100', { out: 9.3 });

  // —— il punto di vista, subito ——
  scritta(t, 10.75, 84, 500, 150, 800, '1 conto', { out: 13.45 });
  scritta(t, 11.6, 84, 572, 46, 300, 'che fa tutto', { out: 13.45, ls: 2 });

  // —— guardaci dentro: quattro compiti, quattro tempi ——
  const auto = 1 - mov(ph(t, 31.65, 32.4)) * (1 - mov(ph(t, 35.2, 35.9)));
  const futuro = 1 - mov(ph(t, 32.74, 33.5)) * (1 - mov(ph(t, 35.3, 36.0)));
  const R0 = SX + S;
  linea(t, 14.86, 15.3, R0, RIGHE[0], R0 + 16, RIGHE[0], 5, P.crema);
  { const k = rev(ph(t, 16.29, 16.9)), m = mov(ph(t, 29.4, 30.3)) * (1 - mov(ph(t, 35.0, 35.8)));
    const x = lerp(R0 + 16, 690, m), y = lerp(RIGHE[1] + 20, 1280, m);
    if (k > 0) poly([[x, y], [x + 44 * k, y], [x, y - 44 * k]], P.perno); }
  { const k = mov(ph(t, 18.13, 18.8)); if (k > 0) { const L = 3 * PXA, a = R0 + L * (1 - auto); seg5(a, RIGHE[2], R0 + L * k, RIGHE[2]); } }
  { const k = mov(ph(t, 20.42, 21.6)); if (k > 0) { const a = lerp(R0, 720, 1 - futuro); seg5(a, RIGHE[3], R0 + (1080 - R0 + 40) * k, RIGHE[3]); } }
  scritta(t, 15.0, R0 + 40, RIGHE[0] + 10, 24, 600, 'SPESA DEL MESE', { out: 36.87 });
  scritta(t, 16.5, R0 + 72, RIGHE[1] + 10, 24, 600, 'CALDAIA', { out: 37.83 });
  scritta(t, 18.4, R0 + 3 * PXA + 24, RIGHE[2] + 10, 24, 600, 'AUTO TRA 3 ANNI', { out: 38.84 });
  scritta(t, 20.6, R0 + 40, RIGHE[3] - 22, 24, 600, 'PENSIONE', { out: 40.0 });
  scritta(t, 37.17, R0 + 40, RIGHE[0] + 10, 24, 600, 'QUOTIDIANO', { out: 44.0 });
  scritta(t, 38.13, R0 + 72, RIGHE[1] + 10, 24, 600, 'EMERGENZA', { out: 44.0 });
  scritta(t, 39.14, R0 + 3 * PXA + 24, RIGHE[2] + 10, 24, 600, 'SPESE PREVISTE', { out: 44.0 });
  scritta(t, 40.3, R0 + 40, RIGHE[3] - 22, 24, 600, 'LUNGO TERMINE', { out: 44.0 });

  scritta(t, 21.6, 84, 520, 110, 800, '4 compiti', { out: 25.4 });
  scritta(t, 24.16, 84, 650, 110, 800, '1 saldo', { out: 25.4 });

  // —— ogni prelievo sembra uguale ——
  [26.0, 26.4, 26.8].forEach((a, i) => {
    const k = mov(ph(t, a, a + 0.6)), q = usc(ph(t, 35.0, 35.4)); if (k <= 0 || q >= 1) return;
    disc(130 + i * 70, lerp(SY + S - 20, 1180, k), 18 * (1 - q), P.protagonista);
  });

  // —— cornice: gli stessi novemila euro, un piano ——
  scritta(t, 42.1, 84, 520, 170, 800, '9.000 €', { out: 99 });
  scritta(t, 44.5, 84, 340, 28, 600, 'UN PIANO', { out: 99 });

  function seg5(x1, y1, x2, y2) { if (x2 - x1 > 0.5) rect(x1, y1 - 2.5, x2 - x1, 5, P.crema); }
}
