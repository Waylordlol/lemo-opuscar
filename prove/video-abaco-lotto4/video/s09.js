// 09 · I5.3 · Il consulente che non hai scelto. Schede D-I5.3-001..003 (Consob, Rapporto 2024, servizi di consulenza).
import { P, disc, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, griglia100, semidisco, dur } from './lib4.js';
const FINE = 16.48; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'INVESTITORI ITALIANI · CONSOB 2024', END);
  etichetta(t, 0.08, 'DECIDONO CON UN CONSULENTE O LA BANCA', 5.3);
  numero(t, 0.08, '40 su 100', 5.3);
  griglia100(t, 720, 0.2, 5.3, [{ da: 0, a: 40, c: P.campo, t0: 1.0, dt: 0.03 }]);
  // dei 40: cerchio grande = chi decide con qualcuno; area = quota
  const R = 300, cx = X + R + 120, cy = 1040;
  const kk = k(t, 5.5, END, 0.6);
  if (kk > 0) disc(cx, cy, R * kk, P.campo);
  etichetta(t, 5.44, 'DI LORO, CON UN CONTRATTO FIRMATO', 10.0);
  numero(t, 5.96, '12 su 100', 10.0);
  { const r = R * Math.sqrt(0.12) * k(t, 6.0, END, 0.5); disc(cx + R * kk * 0.45, cy - R * kk * 0.45, r * kk, P.protagonista); }
  etichetta(t, 10.14, 'PERSONA ASSEGNATA, NON SCELTA', 14.9);
  numero(t, 10.24, 'quasi 1 su 2', 14.9);
  { const r = R * kk * mov(ph(t, 10.5, 11.3)); if (r > 0) semidisco(cx, cy, r, P.perno); }
  chiusura(t, 15.04, ['Conta chi', 'hai accanto.'], END);
}
