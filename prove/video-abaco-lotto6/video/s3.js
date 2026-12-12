// 3 · LUNGO · I1.1 + I1.3 + I12.2 · Borsa, titoli e case: la stessa regola. Leva: rischio (con rendimento, sempre storico).
// Schede D-I1.1-001 (Damodaran, S&P 500 con dividendi 1928–2025: 100 $ → 1.157.009 $), D-I1.1-002 (T-bond 10 anni: 100 $ → 7.718 $),
// D-I12.2-001 (case USA: 100 $ → 5.626 $), D-I1.2-001 (borsa in perdita 26 anni su 98), D-I1.3-002 (T-bond 20 su 98), D-I12.2-002 (case 15 su 98),
// D-I1.2-002 (borsa −43,84% nel 1931), D-I1.3-003 (T-bond −17,83% nel 2022), D-I12.2-002 (case −12,0% nel 2008).
// Chiusura: ricapitolo-ponte a tre tempi («Più crescita, più anni in perdita, cadute più profonde. La stessa regola per borsa, titoli e case.»).
import { P, rect, add, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, fit, titolo, etichetta, numero, k, dur } from './lib6.js';
export const DUR = dur(50.32);
const D = await (await fetch('./tre.json')).json();   // [anno, borsa, titoli, case] rendimenti annui 1928–2025
const C = [P.protagonista, P.perno, P.campo];
const FIN = [1157009, 7718, 5626];
// tre quadrati in scala (area = valore finale), allineati in basso
function quadrati(t, a, b, Lmax, yb, ks) {
  let x = X;
  FIN.forEach((v, i) => {
    const L = Lmax * Math.sqrt(v / FIN[0]), kk = ks[i] * k(t, a, b, 0.5); if (kk > 0) rect(x, yb - L * kk, L * kk, L * kk, C[i]);
    x += L + 22;
  });
}
export function scena(t) {
  titolo(t, 'BORSA, TITOLI, CASE · USA 1928–2025', 1e9);
  // —— blocco 1: quanto sono cresciuti 100 $ ——
  etichetta(t, 0.08, 'BORSA USA · CON I DIVIDENDI', 7.68);
  numero(t, 0.08, '100 $', 2.56);
  numero(t, 2.56, '1928', 6.2);
  numero(t, 6.2, 'più di 1 milione', 7.68, 140);
  const L = 660, YQ = 1310;
  const g = mov(ph(t, 6.2, 7.3));                        // 100 $ → 1,16 milioni: il quadrato cresce
  { const kk = k(t, 0.2, 15.8, 0.5); if (kk > 0) { const s = lerp(Math.max(10, L * Math.sqrt(100 / FIN[0])), L, g) * kk; rect(X, YQ - s, s, s, C[0]); } }
  scritta(t, 0.4, X + 30, YQ - 8, 22, 600, '100 $', { out: 6.0, di: 0.3 });
  etichetta(t, 7.68, 'TITOLI DI STATO USA A 10 ANNI', 13.2);
  numero(t, 11.52, '7.700 $', 13.2);
  etichetta(t, 13.2, 'CASE USA', 15.84);
  numero(t, 14.16, '5.600 $', 15.84);
  quadrati(t, 0, 15.8, L, YQ, [0, k(t, 11.52, 1e9, 0.4), k(t, 14.16, 1e9, 0.4)]);
  // —— blocco 2: gli anni in perdita (tre file di 98 anni) ——
  etichetta(t, 15.84, 'RENDIMENTO DI OGNI ANNO · 1928–2025', 19.76);
  const bw = W / 98, rows = [820, 1040, 1260], SC = 190;
  const dim = [mov(ph(t, 22.72, 23.3)), mov(ph(t, 25.36, 25.9)), mov(ph(t, 27.36, 27.9))];
  const nomi = ['BORSA', 'TITOLI DI STATO', 'CASE'];
  rows.forEach((y0, r) => {
    D.forEach((row, i) => {
      const v = row[r + 1], kk = k(t, 16.0 + r * 0.25 + i * 0.01, 32.0 + i * 0.002, 0.4); if (kk <= 0) return;
      const h = Math.max(2, Math.abs(v) * SC * kk), x = X + i * bw;
      const c = v < 0 ? P.manca : (dim[r] > 0.5 ? P.griglia : C[r]);
      rect(x, v < 0 ? y0 : y0 - h, bw - 2, h, c);
    });
    const kl = k(t, 16.0 + r * 0.25, 32.0, 0.5); if (kl > 0) rect(X, y0 - 1, W * kl, 2, P.crema);
    scritta(t, 16.2 + r * 0.25, X, y0 - 110, 22, 600, nomi[r], { out: 32.0, di: 0.3 });
  });
  etichetta(t, 19.76, 'ANNI CHIUSI IN PERDITA · SU 98', 32.8);
  numero(t, 22.72, '26 volte', 25.36);
  numero(t, 25.36, '20 volte', 27.36);
  numero(t, 27.36, '15', 28.31);
  numero(t, 28.31, 'in un anno solo', 32.8, 130);
  // —— blocco 3: l'anno peggiore (colonne verso il basso) ——
  const PEG = [[43.84, 33.64, '1931'], [17.83, 37.28, '2022'], [12.0, 40.56, '2008']];
  const cw = 240, gap = 60, Y0 = 820, U = 500 / 43.84;
  { const kl = k(t, 32.9, 43.4, 0.5); if (kl > 0) rect(X, Y0 - 1.5, W * kl, 3, P.crema); }
  PEG.forEach(([v, a, anno], i) => {
    const x = X + i * (cw + gap), kk = k(t, a, 43.4, 0.6); if (kk <= 0) return;
    rect(x, Y0, cw, v * U * kk, P.manca);
    scritta(t, a + 0.2, x, Y0 - 24, 22, 600, nomi[i], { out: 43.4, di: 0.3 });
    scritta(t, a + 0.3, x, Y0 + v * U + 50, 22, 600, anno, { out: 43.4, di: 0.3 });
  });
  etichetta(t, 32.8, 'ANNO PEGGIORE · BORSA', 37.28);
  numero(t, 34.0, '−44%', 37.28);
  etichetta(t, 37.28, 'ANNO PEGGIORE · TITOLI DI STATO', 40.56);
  numero(t, 38.48, '−18%', 40.56);
  etichetta(t, 40.56, 'ANNO PEGGIORE · CASE', 43.41);
  numero(t, 41.44, '−12%', 43.41);
  // —— chiusura: tornano i tre quadrati del primo blocco ——
  quadrati(t, 43.51, 1e9, 300, YQ, [1, 1, 1]);
  const R = ['Più crescita,', 'più anni in perdita,', 'cadute più profonde.', 'La stessa regola per', 'borsa, titoli e case.'];
  const s = Math.min(...R.map(r => fit(r, 84, 800))), lh = Math.round(s * 1.1);
  const tm = [43.51, 44.48, 45.88, 47.36, 47.48];
  R.forEach((r, i) => scritta(t, tm[i], X, 540 + i * lh + (i > 2 ? 16 : 0), s, 800, r, { di: 0.25 }));
}
