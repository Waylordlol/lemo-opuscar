// 01 · I1.2 · Un anno storto non è un'eccezione. Schede D-I1.2-001..003 (Damodaran, S&P 500 1928–2025, rendimento totale).
import { P, rect, lerp, mov, ph, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, quad, dur } from './lib4.js';
const FINE = 21.2; export const DUR = dur(FINE); const END = FINE + 0.45;
const NEG = new Set([1929,1930,1931,1932,1934,1937,1939,1940,1941,1946,1953,1957,1962,1966,1969,1973,1974,1977,1981,1990,2000,2001,2002,2008,2018,2022].map(y => y - 1928));
export function scena(t) {
  titolo(t, 'BORSA USA · S&P 500', END);
  // 1. 98 anni, 26 in perdita
  etichetta(t, 0.16, 'ANNI IN PERDITA · DAL 1928', 8.8);
  numero(t, 0.16, '26 su 98', 6.9);
  numero(t, 7.0, '1 su 4', 8.8);
  const C = 14, s = 60, g = 6, y0 = 760;
  for (let i = 0; i < 98; i++) {
    const x = X + (i % C) * s, y = y0 + Math.floor(i / C) * s;
    const kk = k(t, 0.3 + i * 0.012, 8.8 + i * 0.002, 0.35); if (kk <= 0) continue;
    quad(x, y, s - g, kk, P.protagonista);
    if (NEG.has(i)) { const kn = k(t, 2.3 + [...NEG].indexOf(i) * 0.07, 1e9, 0.3); quad(x, y, s - g, kk * kn, P.manca); }
  }
  scritta(t, 5.36, X, 1260, 26, 600, '1928 → 2025', { out: 8.8, di: 0.3 });
  // 2. l'anno peggiore: 100 → 56 (barra = un anno di borsa, 100 all'inizio)
  const L = 540, bh = 120;
  etichetta(t, 8.96, 'L’ANNO PEGGIORE', 13.9);
  numero(t, 9.28, '1931', 11.7);
  numero(t, 11.84, '−44%', 13.9);
  { const kk = k(t, 9.1, END, 0.5), w = L * kk, cut = mov(ph(t, 11.84, 12.9)), yb = lerp(880, 960, mov(ph(t, 13.8, 14.4)));
    if (kk > 0) { rect(X, yb, w * (1 - 0.44 * cut), bh, P.protagonista); rect(X + w * (1 - 0.44 * cut), yb, w * 0.44 * cut, bh, P.manca); }
    scritta(t, 14.0, X, yb - 24, 24, 600, '1931', { out: END, di: 0.3 }); }
  // 3. il migliore: 100 → 153
  etichetta(t, 14.0, 'IL MIGLIORE', 18.9);
  numero(t, 15.04, '1954', 16.9);
  numero(t, 17.0, '+53%', 18.9);
  { const kk = k(t, 15.0, END, 0.5), w = L * kk, gr = mov(ph(t, 17.0, 18.0)), yb = 1180;
    if (kk > 0) { rect(X, yb, w, bh, P.protagonista); rect(X + w, yb, w * 0.53 * gr, bh, P.campo); }
    scritta(t, 15.2, X, yb - 24, 24, 600, '1954', { out: END, di: 0.3 }); }
  // chiusura
  chiusura(t, 19.1, ['Stessa borsa.', 'Anni opposti.'], END);
}
