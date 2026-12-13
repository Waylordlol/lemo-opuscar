// 1 · BREVE · R1.2 · Quanto mettono da parte gli italiani. Leva: margine.
// Schede D-R1.2-001 (Eurostat nasa_10_ki: tasso di risparmio lordo famiglie IT 22,31% 1995 → 10,80% 2025), D-R1.2-002 (DE 18,79%, FR 17,91%, 2025).
// Chiusura: ritorno all'aggancio («Da ventidue a undici. Il margine si è dimezzato.»).
import { P, rect, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, fit, titolo, etichetta, numero, k, griglia100, dur } from './lib6.js';
export const DUR = dur(19.12);
export function scena(t) {
  titolo(t, 'RISPARMIO · ITALIA', 1e9);
  // —— 1. aggancio: 11 € su 100 ——
  etichetta(t, 0.08, 'RISPARMIO DELLE FAMIGLIE SU 100 € DI REDDITO', 2.64);
  numero(t, 0.08, '11 € su 100', 5.16);
  etichetta(t, 2.64, 'MESSI DA PARTE · FAMIGLIE ITALIANE', 6.64);
  numero(t, 5.16, '2025', 6.88);
  // —— 2. nel 1995 erano 22: la metà ——
  etichetta(t, 6.64, 'STESSO DATO · TRENT’ANNI FA', 9.68);
  numero(t, 6.88, '1995', 8.84);
  numero(t, 8.84, '22 € su 100', 10.72);
  etichetta(t, 9.68, 'DAL 1995 AL 2025', 11.6);
  numero(t, 10.72, 'la metà', 11.6);
  griglia100(t, 700, 0.1, 11.5, [
    { da: 0, a: 11, c: P.protagonista, t0: 0.3, dt: 0.05 },
    { da: 11, a: 22, c: P.perno, t0: 8.84, dt: 0.03 },
    { da: 11, a: 22, c: P.manca, t0: 10.72, dt: 0.02 },
  ]);
  // —— 3. Germania 19, Francia 18: tre colonne in scala ——
  etichetta(t, 11.6, 'RISPARMIO SU 100 € DI REDDITO · 2025', 15.3);
  numero(t, 12.61, '19', 14.24);
  numero(t, 14.24, '18', 15.3);
  const bw = 240, gap = 60, yb = 1300, U = 560 / 22.31;
  const col = [['ITALIA', 10.80, 11.6, P.protagonista, '11'], ['GERMANIA', 18.79, 12.61, P.campo, '19'], ['FRANCIA', 17.91, 13.68, P.campo, '18']];
  col.forEach(([nome, v, a, c, txt], i) => {
    const kk = k(t, a, 15.3, 0.5); if (kk <= 0) return;
    const x = X + i * (bw + gap), h = v * U * kk;
    rect(x, yb - h, bw, h, c);
    scritta(t, a + 0.1, x, yb - v * U - 24, 44, 800, txt, { out: 15.3, di: 0.3 });
    scritta(t, a + 0.05, x, yb + 40, 22, 600, nome, { out: 15.3, di: 0.3 });
  });
  // —— chiusura: torna la griglia dell'aggancio, 22 → 11 ——
  griglia100(t, 700, 15.36, 1e9, [
    { da: 0, a: 11, c: P.protagonista, t0: 15.52, dt: 0.02 },
    { da: 11, a: 22, c: P.manca, t0: 16.52, dt: 0.02 },
  ]);
  const R = ['Da 22 a 11.', 'Il margine si è dimezzato.'];
  const s = Math.min(...R.map(r => fit(r, 96, 800)));
  scritta(t, 15.36, X, 560, s, 800, R[0], { di: 0.25 });
  scritta(t, 17.36, X, 560 + Math.round(s * 1.1), s, 800, R[1], { di: 0.25 });
}
