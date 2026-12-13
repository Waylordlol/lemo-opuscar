// 3 · LUNGO · R4.1 + R4.3 + R4.5 · Quanto valgono oggi i soldi di ieri. Leva: inflazione.
// Schede (Eurostat prc_hicp_aind, Italia, medie annue 2015=100): D-R4.1-001 (cibo 104,2 → 135,1), D-R4.1-002 (generale 103,2 → 124,3),
// D-R4.1-003 (2025: cibo +3,0%, generale +1,7%), D-R4.3-001 (luce e gas 104,5 / 95,7 / 111,2 / 206,1 / 195,7 / 163,3 / 161,8),
// D-R4.3-002 (cibo 2022–2025 +16,3%), D-R4.5-001 (generale 2000 74,2 → 2025 124,3), D-R4.5-002 (1,02^20 = 1,486), D-R4.5-003 (100 × 74,2/124,3 = 59,7).
// Finale sul dato più forte («Cento euro di oggi comprano quanto sessanta euro del duemila»): dentro il quadrato da 100 € si completa quello da 60 e resta fermo.
import { P, rect, seg, scritta, rev, ph, mov, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, quad, bordo, dur } from './lib7.js';
export const DUR = dur(50.16, 2.0);
const YB = 1300;
export function scena(t) {
  titolo(t, 'PREZZI · ITALIA', 1e9);
  // —— blocco 1: dal 2019 al 2025 (colonne, 2019 = 100 → 400 px) ——
  etichetta(t, 0.08, 'CIBO · DAL 2019 AL 2025', 6.08);
  numero(t, 0.08, '2019 → 2025', 4.72);
  numero(t, 4.72, 'quasi un terzo', 8.8, 140);
  etichetta(t, 6.08, 'PREZZI IN GENERALE · STESSO PERIODO', 9.6);
  numero(t, 8.8, 'un quinto', 12.6);
  const U = 4, bw = 300, xc = X, xg = X + 400;
  const col = (x, a, tc, v, c, nome) => {
    const kk = k(t, a, 9.4, 0.5); if (kk <= 0) return;
    const h = (100 + (v - 100) * rev(ph(t, tc, tc + 1.2))) * U * kk;
    rect(x, YB - h, bw, h, c); scritta(t, a + 0.1, x, YB + 40, 22, 600, nome, { out: 9.4, di: 0.3 });
  };
  col(xc, 0.6, 3.92, 129.7, P.protagonista, 'CIBO');
  col(xg, 6.08, 6.5, 120.4, P.campo, 'PREZZI IN GENERALE');
  const kl = k(t, 1.2, 9.4, 0.6); if (kl > 0) seg(X - 20, YB - 400, X - 20 + (W + 20) * kl, YB - 400, 3, P.crema);
  scritta(t, 1.4, X + 760, YB - 420, 22, 600, '2019', { out: 9.4, di: 0.3 });
  // —— 2025 da solo: cibo +3,0%, generale +1,7% (barre, 3,0% = 840 px) ——
  etichetta(t, 9.6, 'SOLO NEL 2025', 15.6);
  numero(t, 12.6, '3 per cento', 13.73);
  numero(t, 13.73, 'quasi il doppio', 18.52, 140);
  [[3.0, 900, 9.8, P.protagonista, 'CIBO'], [1.7, 1060, 13.8, P.campo, 'IL RESTO']].forEach(([v, y, a, c, nome]) => {
    const kk = k(t, a, 15.5, 0.6); if (kk <= 0) return;
    rect(X, y, (W * v / 3.0) * kk, 90, c); scritta(t, a + 0.05, X, y - 18, 22, 600, nome, { out: 15.5, di: 0.3 });
  });
  // —— blocco 2: luce e gas e cibo, 2019 = 100 (linee, 80–200 → 1300–760) ——
  const xa = i => X + 40 + i * 125, ya = v => YB - (v - 80) * 4.5;
  const EN = [100, 91.6, 106.4, 197.2, 187.3, 156.3, 154.8], CI = [100, 101.4, 102.0, 111.5, 122.8, 125.9, 129.7];
  const OUT = 33.3;
  etichetta(t, 15.6, 'LUCE E GAS · 2019 = 100', 26.64);
  linea(t, 15.8, 16.6, X, ya(100), X + W, ya(100), 2, P.crema, OUT, OUT + 0.4);
  scritta(t, 16.0, X + W - 70, ya(100) + 36, 22, 600, '2019', { out: OUT, di: 0.3 });
  const tratto = (S, a, b, c, i0 = 0, i1 = 6) => { for (let i = i0; i < i1; i++) { const ta = a + (i - i0) * (b - a) / (i1 - i0), tb = ta + (b - a) / (i1 - i0); linea(t, ta, tb, xa(i), ya(S[i]), xa(i + 1), ya(S[i + 1]), 5, c, OUT, OUT + 0.4); } };
  tratto(EN, 16.2, 18.4, P.perno, 0, 3);
  numero(t, 18.52, 'quasi il doppio', 24.2, 140);
  tratto(EN, 21.1, 23.4, P.perno, 3, 6);
  const kg = rev(ph(t, 24.2, 24.9)) * (1 - rev(ph(t, OUT, OUT + 0.3))); if (kg > 0) rect(xa(6) - 12, ya(154.8), 24, (ya(100) - ya(154.8)) * kg, P.perno);
  numero(t, 24.2, 'più di metà sopra', 31.6, 130);
  etichetta(t, 26.64, 'CIBO · MAI SCESO DAL 2022', 33.28);
  tratto(CI, 26.8, 27.9, P.protagonista, 0, 3);
  tratto(CI, 27.9, 30.2, P.protagonista, 3, 6);
  numero(t, 31.6, '16 per cento in più', 34.88, 130);
  // —— blocco 3: il tempo lungo (quadrato = paniere; 100 = lato 380 px) ——
  etichetta(t, 33.28, 'INFLAZIONE AL 2% L’ANNO · ESEMPIO', 40.96);
  numero(t, 34.88, '2% l’anno', 39.88);
  const L0 = 380, x0 = X, y0 = YB - L0;
  const paniere = (a, tg, f, out, c) => {
    const kk = k(t, a, out, 0.5); if (kk <= 0) return;
    const l = L0 * Math.sqrt(1 + (f - 1) * mov(ph(t, tg, tg + 1.4)));
    rect(x0, YB - l * kk, l * kk, l * kk, c); bordo(x0, y0, L0, 4, P.crema);
  };
  paniere(33.6, 38.36, 1.486, 40.9, P.campo);
  scritta(t, 34.0, x0, YB + 40, 22, 600, 'OGGI', { out: 40.9, di: 0.3 });
  scritta(t, 38.4, x0 + L0 * Math.sqrt(1.486) + 30, YB - L0 * Math.sqrt(1.486) + 30, 22, 600, 'TRA 20 ANNI', { out: 40.9, di: 0.3 });
  numero(t, 39.88, 'quasi metà', 41.16);
  numero(t, 41.16, '2000 → 2025', 45.04);
  etichetta(t, 40.96, 'PREZZI IN ITALIA · DAL 2000 AL 2025', 46.16);
  paniere(41.0, 42.44, 1.675, 46.1, P.protagonista);
  scritta(t, 41.2, x0, YB + 40, 22, 600, '2000', { out: 46.1, di: 0.3 });
  scritta(t, 44.5, x0 + L0 * Math.sqrt(1.675) + 30, YB - L0 * Math.sqrt(1.675) + 30, 22, 600, '2025', { out: 46.1, di: 0.3 });
  numero(t, 45.04, 'due terzi', 46.16);
  numero(t, 46.16, '100 €', 48.32);
  // —— finale: 100 € di oggi comprano quanto 60 € del 2000 (area: 600 px = 100 €) ——
  etichetta(t, 46.16, '100 € DI OGGI · IN EURO DEL 2000', 1e9);
  const LF = 600, l6 = LF * Math.sqrt(74.2 / 124.3);
  const kf = k(t, 46.3, 1e9, 0.6); if (kf > 0) quad(X, YB - LF, LF, kf, P.manca);
  scritta(t, 46.5, X + LF + 24, YB - LF + 30, 22, 600, '100 €', { di: 0.3 });
  const ks = rev(ph(t, 48.32, 49.4)); if (ks > 0) rect(X, YB - l6 * ks, l6 * ks, l6 * ks, P.protagonista);
  numero(t, 48.32, '60 €', 1e9);
}
