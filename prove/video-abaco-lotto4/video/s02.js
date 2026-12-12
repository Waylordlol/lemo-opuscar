// 02 · R1.1 · Chi riesce a mettere da parte. Schede D-R1.1-001..003 (ISTAT 2025; Banca d'Italia IBF 2022; Eurostat tec00131 2025).
import { P, rect, mov, ph, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, quad, griglia100, dur } from './lib4.js';
const FINE = 18.08; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'RISPARMIO DELLE FAMIGLIE · ITALIA', END);
  // 1. 48 famiglie su 100 non riescono a risparmiare
  etichetta(t, 0.08, 'NON RIESCONO A RISPARMIARE', 4.4);
  numero(t, 0.08, '48 su 100', 4.4);
  griglia100(t, 720, 0.2, 4.4, [{ da: 0, a: 48, c: P.manca, t0: 1.2, dt: 0.025 }]);
  // 2. più povere 7 su 10, più ricche meno di 3
  const s = 76, g = 8;
  etichetta(t, 4.51, 'LE FAMIGLIE PIÙ POVERE · RISPARMIO ZERO', 8.6);
  numero(t, 5.92, '7 su 10', 8.6);
  etichetta(t, 8.67, 'LE PIÙ RICCHE · RISPARMIO ZERO', 10.8);
  numero(t, 9.76, 'meno di 3', 10.8);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) {
    const a0 = r ? 8.7 : 4.6, x = X + i * (s + g), y = 800 + r * 260;
    const kk = k(t, a0 + i * 0.03, 10.8 + i * 0.01, 0.35); if (kk <= 0) continue;
    quad(x, y, s, kk, P.protagonista);
    const n = r ? 2.8 : 7, tm = r ? 9.76 : 5.92;
    if (i < Math.ceil(n)) { const f = Math.min(1, n - i), kc = k(t, tm + i * 0.08, 1e9, 0.3); quad(x, y, s, kk * kc * Math.sqrt(f), P.manca); }
  }
  scritta(t, 4.7, X, 780, 22, 600, 'PIÙ POVERE', { out: 10.8, di: 0.3 });
  scritta(t, 8.8, X, 1040, 22, 600, 'PIÙ RICCHE', { out: 10.8, di: 0.3 });
  // 3. risparmio su 100 € di reddito: Italia 11, UE 14 (quadrati: area = euro)
  etichetta(t, 10.88, 'RISPARMIO OGNI 100 € DI REDDITO · 2025', 16.3);
  numero(t, 12.72, '11 €', 14.5);
  numero(t, 15.28, '14 € in Europa', 16.3);
  const S = 600, yb = 1300;
  { const kk = k(t, 11.0, 16.3, 0.5); if (kk > 0) { const q = S * kk; rect(X, yb - q, q, q, P.griglia); } }
  { const kk = k(t, 12.72, 16.3, 0.5), q = S * Math.sqrt(0.11) * kk; rect(X, yb - q, q, q, P.protagonista); }
  { const kk = k(t, 15.28, 16.3, 0.5), q = S * Math.sqrt(0.14) * kk; rect(X + 300, yb - q, q, q, P.perno); }
  scritta(t, 13.0, X, yb + 40, 22, 600, 'ITALIA', { out: 16.3, di: 0.3 });
  scritta(t, 15.4, X + 300, yb + 40, 22, 600, 'UE', { out: 16.3, di: 0.3 });
  chiusura(t, 16.48, ['Prima viene', 'il margine.'], END);
}
