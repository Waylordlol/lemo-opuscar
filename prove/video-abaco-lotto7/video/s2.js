// 2 · MEDIO · I11.2 + I11.3 · Dove tengono la ricchezza gli italiani. Leva: diversificazione.
// Schede D-I11.2-001 (BCE DWA, 2° trim. 2026: depositi 23,5% delle attività finanziarie IT; DE 35,1%, ES 36,5%, FR 29,6%; metà meno ricca IT 78%),
// D-I11.3-001 (casa: quinto di mezzo 155.850 €, quinto più ricco 627.700 €), D-I11.3-002 (depositi quinto di mezzo 26.920 €; rapporto 5,79).
// Scala dichiarata: area = importo; blocco 2a lato 520 px = 627.700 €; blocco 2b lato 540 px = 155.850 €; finale: striscia di 5,79 quadrati da 132 px.
// Finale sul dato più forte («Quasi sei euro di casa per ogni euro sul conto»): la striscia della casa si completa accanto al quadrato del conto e resta ferma.
import { P, rect, seg, scritta, rev, ph, mov, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, bordo, dur } from './lib7.js';
export const DUR = dur(32.72, 2.0);
const barra = (t, y, v, a, tc, out, nome, c = P.protagonista) => {
  const kk = k(t, a, out, 0.45); if (kk <= 0) return;
  const w = W * kk, kc = rev(ph(t, tc, tc + 0.7));
  rect(X, y, w, 70, P.griglia); rect(X, y, w * v * kc, 70, c);
  scritta(t, a + 0.05, X, y - 18, 22, 600, nome, { out, di: 0.3 });
};
export function scena(t) {
  titolo(t, 'RICCHEZZA DELLE FAMIGLIE', 1e9);
  // —— blocco 1: quanta parte dei risparmi finanziari è su conti e depositi ——
  etichetta(t, 0.16, 'RISPARMI FINANZIARI DELLE FAMIGLIE', 3.68);
  numero(t, 0.16, 'meno di un quarto', 6.88, 130);
  etichetta(t, 3.68, 'SU CONTI E DEPOSITI · ITALIA', 10.47);
  barra(t, 780, 0.235, 0.6, 3.92, 15.2, 'ITALIA');
  numero(t, 6.88, 'più di un terzo', 8.8, 130);
  barra(t, 920, 0.351, 5.72, 5.9, 10.3, 'GERMANIA', P.campo);
  barra(t, 1060, 0.365, 6.2, 6.4, 10.3, 'SPAGNA', P.campo);
  numero(t, 8.8, 'quasi 3 su 10', 10.47, 130);
  barra(t, 1200, 0.296, 8.2, 8.4, 10.3, 'FRANCIA', P.campo);
  etichetta(t, 10.47, 'METÀ MENO RICCA · SU CONTI E DEPOSITI', 15.28);
  barra(t, 1000, 0.78, 10.8, 13.6, 15.2, 'ITALIA · METÀ MENO RICCA');
  numero(t, 13.16, 'quasi 8 su 10', 19.2, 130);
  // —— blocco 2a: la casa (area = importo, 520 px = 627.700 €) ——
  etichetta(t, 15.28, 'FAMIGLIA A METÀ CLASSIFICA · CASA', 21.12);
  const A = 520 / Math.sqrt(627700), l3 = A * Math.sqrt(155850), yb = 1290;
  const k3 = k(t, 15.8, 24.56, 0.6);
  numero(t, 19.2, '156.000 €', 22.96);
  etichetta(t, 21.12, 'QUINTO PIÙ RICCO · CASA', 24.56);
  const k5 = k(t, 22.3, 24.56, 0.7);
  if (k3 > 0) quad(X, yb - l3, l3, k3, P.perno);
  if (k5 > 0) quad(X + l3 + 30, yb - 520, 520, k5, P.perno);
  numero(t, 22.96, '630.000 €', 24.8);
  // —— blocco 2b: cambio di scala, casa e conto della famiglia a metà classifica (540 px = 155.850 €) ——
  etichetta(t, 24.56, 'FAMIGLIA A METÀ CLASSIFICA', 29.36);
  const B = 540 / Math.sqrt(155850), lc = B * Math.sqrt(26920);
  const kz = mov(ph(t, 24.6, 25.4)), lz = lerp(l3, 540, kz), kb = k(t, 24.6, 29.5, 0.01) * (t >= 24.6 ? 1 : 0);
  if (kb > 0) quad(X, yb - lz, lz, kb, P.perno);
  scritta(t, 25.0, X, yb + 40, 22, 600, 'CASA', { out: 29.5, di: 0.3 });
  const kc = k(t, 27.68, 29.5, 0.5);
  if (kc > 0) quad(X + 580, yb - lc, lc, kc, P.protagonista);
  scritta(t, 27.8, X + 580, yb + 40, 22, 600, 'CONTI', { out: 29.5, di: 0.3 });
  numero(t, 27.68, '27.000 €', 29.84);
  // —— finale: quasi 6 euro di casa per ogni euro sul conto (striscia di 5,79 quadrati = casa, 1 quadrato = conto) ——
  etichetta(t, 29.84, 'EURO DI CASA PER OGNI EURO SUL CONTO', 1e9);
  numero(t, 29.84, 'quasi 6 a 1', 1e9);
  const u = 132, ys = 880, r = 155850 / 26920;
  for (let i = 0; i < 6; i++) {
    const kk = rev(ph(t, 30.1 + i * 0.22, 30.5 + i * 0.22)); if (kk <= 0) continue;
    const w = Math.min(1, r - i) * u; rect(X + i * u, ys, w * kk, u, P.perno);
    if (i > 0) seg(X + i * u, ys, X + i * u, ys + u * kk, 4, P.fondo);
  }
  scritta(t, 30.2, X, ys + u + 40, 22, 600, 'CASA', { di: 0.3 });
  const kd = k(t, 31.6, 1e9, 0.5); if (kd > 0) quad(X, ys + u + 90, u, kd, P.protagonista);
  scritta(t, 31.7, X, ys + 2 * u + 130, 22, 600, 'CONTO', { di: 0.3 });
}
