// 03 · P2.1 · La pensione e lo stipendio. Schede D-P2.1-001..003 (OCSE Pensions at a Glance, PRR Italia; Eurostat ilc_pnp3 2025).
import { P, rect, disc, mov, ph, lerp, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, bordo, dur } from './lib4.js';
const FINE = 18.24; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'PENSIONE · ITALIA', END);
  // 1–2. 70% lordo, 79% netto (quadrato vuoto = ultimo stipendio; area = quota)
  etichetta(t, 0.16, 'PENSIONE / ULTIMO STIPENDIO · LORDO', 2.9);
  etichetta(t, 3.0, 'UNA VITA DI LAVORO · REDDITO MEDIO', 7.0);
  etichetta(t, 7.04, 'AL NETTO DELLE TASSE', 9.4);
  numero(t, 0.16, '70%', 8.2);
  numero(t, 8.32, '79%', 9.4);
  const S = 560, yb = 1320;
  { const kk = k(t, 0.3, 9.4, 0.5); if (kk > 0) bordo(X, yb - S * kk, S * kk, 3, P.crema); }
  { const f = lerp(0.706, 0.79, mov(ph(t, 8.32, 9.0))), kk = k(t, 1.0, 9.4, 0.7), q = S * Math.sqrt(f) * kk; rect(X, yb - q, q, q, P.protagonista); }
  scritta(t, 1.4, X + S + 24, yb - S + 24, 22, 600, 'STIPENDIO', { out: 9.4, di: 0.3 });
  // 3. pensionato / lavoratore 50–59: 8 € su 10; UE 6 €
  etichetta(t, 9.52, 'PENSIONATI 65–74 / LAVORATORI 50–59', 16.2);
  numero(t, 11.2, '8 € su 10', 15.2);
  numero(t, 15.36, '6 € in Europa', 16.2);
  const r = 38, step = 84;
  for (let row = 0; row < 2; row++) for (let i = 0; i < 10; i++) {
    const cx = X + r + i * step, cy = row ? 1180 : 920;
    const kk = k(t, (row ? 14.48 : 9.6) + i * 0.03, 16.2, 0.35); if (kk <= 0) continue;
    disc(cx, cy, r * kk, P.griglia);
    const n = row ? 6 : 8, tm = row ? 15.36 : 11.2;
    if (i < n) disc(cx, cy, r * kk * k(t, tm + i * 0.06, 1e9, 0.3), row ? P.perno : P.protagonista);
  }
  scritta(t, 9.7, X, 850, 22, 600, 'ITALIA', { out: 16.2, di: 0.3 });
  scritta(t, 14.6, X, 1110, 22, 600, 'UE', { out: 16.2, di: 0.3 });
  chiusura(t, 16.35, ['Previsto,', 'non promesso.'], END);
}
