// 10 · P5.1 · La salute di tasca tua. Schede D-P5.1-001..003 (Eurostat hlth_sha11_hf; ISTAT spese delle famiglie 2025).
import { P, rect, disc, mov, ph, lerp, raggio, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, chiusura, k, dur } from './lib4.js';
const FINE = 17.52; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'SPESA PER LA SALUTE', END);
  // 1. 22 € ogni 100 dalle famiglie, Italia; UE 15
  etichetta(t, 0.16, 'PAGATI DIRETTAMENTE DALLE FAMIGLIE · ITALIA', 6.5);
  numero(t, 0.16, '22 € su 100', 6.5);
  etichetta(t, 6.61, 'MEDIA UE', 8.9);
  numero(t, 7.95, '15 €', 8.9);
  const out1 = 8.9, sh = mov(ph(t, 6.61, 7.3));
  const S = lerp(600, 400, sh), y = 1300;
  { const kk = k(t, 0.3, out1, 0.6), s = S * kk; if (kk > 0) { rect(X, y - s, s, s, P.campo); const p = s * Math.sqrt(0.2228) * k(t, 1.2, 1e9, 0.5); rect(X + s - p, y - p, p, p, P.perno); } }
  { const kk = k(t, 6.8, out1, 0.6), s = 400 * kk, x = X + 440; if (kk > 0) { rect(x, y - s, s, s, P.campo); const p = s * Math.sqrt(0.1506) * k(t, 7.95, 1e9, 0.5); rect(x + s - p, y - p, p, p, P.perno); } }
  scritta(t, 6.8, X, y + 44, 22, 600, 'ITALIA', { out: out1, di: 0.3 });
  scritta(t, 7.0, X + 440, y + 44, 22, 600, 'UE', { out: out1, di: 0.3 });
  // 2. per una famiglia: 113 € al mese; metà medicinali, 57 € (cerchi: area = euro)
  etichetta(t, 9.02, 'PER UNA FAMIGLIA, AL MESE', 12.4);
  numero(t, 10.52, '113 €', 12.3);
  etichetta(t, 12.4, 'MEDICINALI', 15.9);
  numero(t, 12.4, 'metà', 14.3);
  numero(t, 14.4, '57 €', 15.9);
  const R = 300, cx = X + R + 120, cy = 1000;
  disc(cx, cy, R * k(t, 9.3, END, 0.6), P.perno);
  disc(cx, cy, R * Math.sqrt(56.7 / 113.18) * k(t, 12.6, END, 0.6), P.protagonista);
  chiusura(t, 16.0, ['Anche la salute', 'costa.'], END);
}
