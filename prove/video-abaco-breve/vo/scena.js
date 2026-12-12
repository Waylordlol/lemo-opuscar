// Prova formato breve · L'oro e i prezzi (I22.11, scheda D-I22.11-001). t = secondi della voce.
// Tre dati sullo stesso filo, un cambio visivo ogni 2–3 secondi. Cerchio = valore dell'oro; triangolo = tempo.
import { P, add, rect, disc, poly, linea, scritta, rev, mov, usc, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = 19.5;
const FINE = 18.75;

const vuoto = (x, y, s, w, c) => add(`<rect x="${(x + w / 2).toFixed(2)}" y="${(y + w / 2).toFixed(2)}" width="${(s - w).toFixed(2)}" height="${(s - w).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`);
const GS = 140, GG = 20, GX = 84, GY = 860;
const cella = i => [GX + (i % 5) * (GS + GG), GY + Math.floor(i / 5) * (GS + GG)];
const F = { di: 0.3 };   // scritte più rapide del formato lungo

export function scena(t) {
  // —— 1. gennaio 1980: un'oncia, 675 dollari ——
  scritta(t, 0.08, 84, 340, 28, 600, 'L’ORO E I PREZZI', { out: FINE, ...F });
  scritta(t, 0.64, 84, 560, 160, 800, '1980', { out: 3.0, ...F });
  scritta(t, 3.16, 84, 560, 160, 800, '675 $', { out: 5.1, ...F });
  scritta(t, 2.08, 84, 384, 22, 600, 'GENNAIO · UN’ONCIA', { out: 5.1, ...F });
  const CX = 504, CY = 960, R = 250;
  { const k = rev(ph(t, 0.64, 1.2)), q = usc(ph(t, 8.6, 8.9)), sh = mov(ph(t, 7.2, 8.2));
    if (k > 0 && q < 1) {
      disc(CX, CY, R * k * (1 - q), sh > 0 ? P.manca : P.protagonista);
      if (sh > 0) disc(CX, CY, lerp(R, R * Math.sqrt(0.169), sh) * (1 - q), P.protagonista);
    } }
  // —— 2. 21 anni dopo, tolta l'inflazione: meno di un quinto (la mossa forte) ——
  scritta(t, 5.2, 84, 384, 22, 600, '2001 · TOLTA L’INFLAZIONE', { out: 8.7, ...F });
  scritta(t, 5.2, 84, 560, 160, 800, '21 anni', { out: 7.9, ...F });
  scritta(t, 8.0, 84, 560, 130, 800, 'meno di 1/5', { out: 8.7, di: 0.2 });
  // —— 3. 45 anni per tornare in pari ——
  { const L = 45 * 840 / 46 * mov(ph(t, 8.9, 10.4)), q = usc(ph(t, 11.3, 11.6)), y = 1180;
    if (L > 0 && q < 1) { const Lq = L * (1 - q); poly([[84, y], [84 + Lq, y], [84 + Lq, y - (20 + 0.2 * Lq)]], P.perno); } }
  scritta(t, 8.75, 84, 384, 22, 600, 'PER TORNARE IN PARI', { out: 11.3, ...F });
  scritta(t, 10.04, 84, 560, 160, 800, '45 anni', { out: 11.3, ...F });
  scritta(t, 10.3, 84, 1240, 26, 600, '1980 → 2025', { out: 11.3, ...F });
  // —— 4. su 10 anni qualsiasi: 4 su 10 l'oro perde contro i prezzi ——
  scritta(t, 11.76, 84, 384, 22, 600, 'SU 10 ANNI QUALSIASI · DAL 1960', { out: FINE, ...F });
  for (let i = 0; i < 10; i++) {
    const [x, y] = cella(i), k = rev(ph(t, 11.6 + i * 0.04, 12.0 + i * 0.04)), q = usc(ph(t, FINE, FINE + 0.4));
    if (k <= 0 || q >= 1) continue;
    const s = GS * k * (1 - q), o = (GS - s) / 2; vuoto(x + o, y + o, s, 2, P.crema);
    if (i >= 6) { const kk = rev(ph(t, 14.48 + (i - 6) * 0.1, 14.8 + (i - 6) * 0.1)) * (1 - q), sp = s * kk;
      rect(x + (GS - sp) / 2, y + (GS - sp) / 2, sp, sp, P.manca); }
  }
  scritta(t, 12.96, 84, GY + 2 * GS + GG + 60, 26, 600, 'L’ORO PERDE CONTRO I PREZZI', { out: FINE, ...F });
  scritta(t, 14.48, 84, 560, 160, 800, '4 su 10', { out: 17.3, ...F });
  // —— chiusura ——
  scritta(t, 17.44, 84, 560, 130, 800, 'non sempre', { out: FINE, di: 0.25 });
}
