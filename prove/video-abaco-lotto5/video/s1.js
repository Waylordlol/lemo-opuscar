// 1 · BREVE · I4.4 · Il raddoppio dipende dal tasso. Leva: rendimento. Schede D-I4.4-001 (Damodaran 1928–2025, 10,02% geometrico),
// D-I4.4-002 (BCE MIR, depositi a vista famiglie IT, 0,26% ott 2026), D-I4.4-003 [C] (raddoppio: 7,27 e 266,9 anni).
import { P, disc, poly, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, chiusura, k } from './lib5.js';
const FINE = 20.48; export const DUR = Math.round((0.25 + FINE + 1.4) * 30) / 30;
const tri = (x, yb, w, h, c) => { if (w > 0.5) poly([[x, yb], [x + w, yb], [x, yb - h]], c); };
export function scena(t) {
  titolo(t, 'RENDIMENTO · IERI E OGGI', 1e9);
  // 1. 10% l'anno: cerchio (rendimento) che cresce; area = tasso
  etichetta(t, 0.16, 'BORSA USA · MEDIA ANNUA 1928–2025', 6.5);
  numero(t, 0.16, '10%', 6.5);
  const R = 250, r = R * Math.sqrt(0.26 / 10), cy = 960;
  { const kk = k(t, 0.2, 11.0, 0.7); disc(X + R, cy, R * kk, P.protagonista); }
  scritta(t, 1.0, X, cy + R + 60, 22, 600, 'BORSA', { out: 11.0, di: 0.3 });
  // 2. 0,26%: lo stesso cerchio in scala, accanto
  etichetta(t, 6.56, 'CONTO CORRENTE · OTTOBRE 2026', 11.0);
  numero(t, 6.56, '0,26%', 11.0);
  { const kk = k(t, 8.8, 11.0, 0.5); disc(X + 2 * R + 80 + r, cy + R - r, r * kk, P.perno); }
  scritta(t, 9.0, X + 2 * R + 80, cy + R + 60, 22, 600, 'CONTO', { out: 11.0, di: 0.3 });
  // 3. raddoppio: il tempo è un triangolo; 267 anni = tutta la larghezza, 7 anni ≈ 22 px
  etichetta(t, 11.03, 'ANNI PER RADDOPPIARE IL CAPITALE', 1e9 - 1);
  numero(t, 13.9, '7 anni', 15.1);
  numero(t, 16.0, '267 anni', 17.6);
  const kpx = W / 266.9, yb1 = 960, yb2 = 1290, H = 240;
  { const kk = k(t, 13.6, 1e9, 0.5); tri(X, yb1, 7.27 * kpx * kk, H * kk, P.protagonista); }
  scritta(t, 13.9, X + 60, yb1, 30, 600, 'AL 10%', { out: 1e9, di: 0.3 });
  { const f = mov(ph(t, 15.9, 17.6)); tri(X, yb2, 266.9 * kpx * f, H * Math.min(1, f * 6), P.perno); }
  scritta(t, 15.9, X, yb2 + 50, 30, 600, 'ALLO 0,26%', { out: 1e9, di: 0.3 });
  // chiusura (sentenza) sulla figura ferma
  chiusura(t, 17.76, ['Il tempo moltiplica', 'il rendimento.'], 1e9);
}
