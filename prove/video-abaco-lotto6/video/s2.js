// 2 · MEDIO · P5.5 + P5.3 · Quanto dura la tappa dei figli. Leva: tappe della vita.
// Schede D-P5.5-001 (Eurostat lfso_25care06, genitori 18–64 senza servizi per l'infanzia 46,4%, 2025), D-P5.5-002 (Eurostat lfso_25care12, motivo costo, figlio <3 anni 18,5%),
// D-P5.5-003 (Eurostat ilc_mdes04, famiglie con figli che non reggono una spesa imprevista 27,1%, 2025),
// D-P5.3-003 (Eurostat yth_demo_030, età di uscita da casa IT 30,2 · UE 26,3, 2025), D-P5.3-001 (25–34 anni con i genitori 50,7%),
// D-P5.3-002 (disoccupazione 15–24 anni 21,8%, ott 2026).
// Chiusura: ricapitolo-ponte («Dal nido ai trent'anni. In Italia la tappa dei figli dura più che in Europa.»).
import { P, rect, disc, poly, add, mov, ph, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, fit, titolo, etichetta, numero, k, quad, griglia100, dur } from './lib6.js';
export const DUR = dur(36.0);
const PXY = W / 32, YB = 1300, HT = 420;          // età: 32 anni = 840 px
const hOf = a => HT * a / 32;
const tri = (x, yb, w, h, c) => { if (w > 0.5 && h > 0.5) poly([[x, yb], [x + w, yb], [x, yb - h]], c); };
const triB = (x, yb, w, h, c, lw = 4) => { if (w > 2) add(`<polygon points="${x},${yb} ${(x + w).toFixed(2)},${yb} ${x},${(yb - h).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${lw}" stroke-linejoin="miter"/>`); };
// triangolo dell'età troncato a [a0, a1]: la fascia del nido (0–3 anni)
const fascia = (a0, a1, c, kk) => { const x0 = X + a0 * PXY, x1 = X + a1 * PXY, T = 30.2, h0 = hOf(T) * (1 - a0 / T) * kk, h1 = hOf(T) * (1 - a1 / T) * kk;
  poly([[x0, YB], [x1, YB], [x1, YB - h1], [x0, YB - h0]], c); };
export function scena(t) {
  titolo(t, 'TAPPE DELLA VITA · FIGLI', 1e9);
  // —— blocco 1: i primi anni ——
  etichetta(t, 0.08, 'GENITORI · NESSUN SERVIZIO PER L’INFANZIA', 5.68);
  numero(t, 0.08, '46 su 100', 7.39);
  griglia100(t, 700, 0.1, 5.6, [{ da: 0, a: 46, c: P.perno, t0: 0.35, dt: 0.02 }]);
  etichetta(t, 5.68, 'FIGLIO SOTTO I 3 ANNI · MOTIVO: IL COSTO', 10.16);
  numero(t, 7.39, 'quasi 1 su 5', 10.44);
  { const s = 150, g = 22.5;
    for (let i = 0; i < 5; i++) { const x = X + i * (s + g), y = 900; const kk = k(t, 5.75 + i * 0.05, 10.1, 0.35); if (kk <= 0) continue;
      quad(x, y, s, kk, P.griglia); if (i === 0) { const kc = k(t, 7.39, 1e9, 0.4); rect(x, y + s * (1 - 0.925 * kc * kk), s * kk, s * 0.925 * kc * kk, P.manca); } } }
  etichetta(t, 10.16, 'FAMIGLIE CON FIGLI · NON REGGONO UNA SPESA IMPREVISTA', 14.96);
  numero(t, 10.44, '27 su 100', 14.96);
  griglia100(t, 700, 10.2, 14.9, [{ da: 0, a: 27, c: P.manca, t0: 10.5, dt: 0.02 }]);
  // —— ponte: la tappa non finisce con l'asilo ——
  etichetta(t, 14.96, 'ETÀ DEI FIGLI', 17.2);
  numero(t, 16.35, 'dopo l’asilo', 18.72);
  const kT = k(t, 15.0, 21.6, 0.8);
  if (kT > 0) { tri(X, YB, 30.2 * PXY * kT, hOf(30.2) * kT, P.protagonista); fascia(0, 3, P.perno, kT); }
  // —— blocco 2: uscire di casa ——
  etichetta(t, 17.2, 'ETÀ MEDIA DI USCITA DA CASA · 2025', 21.69);
  numero(t, 18.72, '30 anni', 20.68);
  numero(t, 20.68, 'Europa 26', 21.69);
  { const kk = k(t, 19.84, 21.6, 0.5); if (kk > 0) triB(X, YB, 26.3 * PXY * kk, hOf(26.3) * kk, P.crema); }
  scritta(t, 15.4, X, YB + 44, 22, 600, '0', { out: 21.6, di: 0.3 });
  scritta(t, 18.8, X + 30.2 * PXY, YB + 44, 22, 600, '30', { out: 21.6, di: 0.3, anchor: 'end' });
  scritta(t, 20.0, X + 26.3 * PXY, YB + 44, 22, 600, '26', { out: 21.6, di: 0.3, anchor: 'end' });
  scritta(t, 15.6, X + 3 * PXY + 12, YB - 40, 22, 600, 'NIDO', { out: 17.1, di: 0.3 });
  // 25–34 anni: la metà vive con i genitori (quadrato diviso a metà)
  etichetta(t, 21.74, '25–34 ANNI · VIVE CON I GENITORI', 26.37);
  numero(t, 24.08, 'la metà', 26.37);
  { const S = 520, x = X, y = 1300 - S, kk = k(t, 21.8, 26.3, 0.5); if (kk > 0) { quad(x, y, S, kk, P.griglia);
      const kc = mov(ph(t, 24.08, 24.7)); if (kc > 0) rect(x + (S - S * kk) / 2, y + (S - S * kk) / 2, S * kk * 0.507 * kc, S * kk, P.perno); } }
  // giovani 15–24 anni: più di 1 su 5 non trova lavoro (5 dischi)
  etichetta(t, 26.4, 'GIOVANI 15–24 ANNI CHE CERCANO LAVORO', 30.8);
  numero(t, 28.32, 'più di 1 su 5', 30.8);
  { const r = 70, step = 172.5;
    for (let i = 0; i < 5; i++) { const cx = X + r + i * step, cy = 1000, kk = k(t, 26.5 + i * 0.05, 30.8, 0.35); if (kk <= 0) continue;
      disc(cx, cy, r * kk, P.griglia); if (i === 0) disc(cx, cy, r * kk * k(t, 28.32, 1e9, 0.4), P.manca);
      if (i === 1) disc(cx, cy, r * Math.sqrt(0.09) * kk * k(t, 28.9, 1e9, 0.4), P.manca); } }   // 21,8% = 1,09 dischi su 5
  // —— chiusura: torna la fascia del nido, dentro tutta la tappa (IT pieno, UE contorno) ——
  { const kk = k(t, 30.88, 1e9, 0.8); if (kk > 0) { tri(X, YB, 30.2 * PXY * kk, hOf(30.2) * kk, P.protagonista); fascia(0, 3, P.perno, kk);
      const ke = k(t, 32.8, 1e9, 0.5); if (ke > 0) triB(X, YB, 26.3 * PXY * ke, hOf(26.3) * ke, P.crema); } }
  scritta(t, 31.2, X, YB + 44, 22, 600, 'NIDO → 30 ANNI', { di: 0.3 });
  const R = ['Dal nido ai trent’anni.', 'In Italia la tappa dei figli', 'dura più che in Europa.'];
  const s = Math.min(...R.map(r => fit(r, 96, 800)));
  scritta(t, 30.88, X, 560, s, 800, R[0], { di: 0.25 });
  scritta(t, 32.8, X, 560 + Math.round(s * 1.1), s, 800, R[1], { di: 0.25 });
  scritta(t, 32.92, X, 560 + 2 * Math.round(s * 1.1), s, 800, R[2], { di: 0.25 });
}
