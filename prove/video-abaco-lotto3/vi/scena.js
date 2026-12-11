// Video I · L'oro e i prezzi (I22.11). t = secondi della voce.
// Dati: oro in dollari (World Bank Pink Sheet via datahub core/gold-prices), prezzi USA (BLS CPI-U via datahub core/cpi-us), 1960–ott 2026.
// Cerchio = valore dell'oro (si muove); quadrato = prezzi (pesano); triangolo = tempo.
import { P, add, rect, disc, poly, linea, scritta, rev, mov, usc, ph, lerp } from '/prove/video-abaco-lotto3/lib/abaco.js';
export const DUR = 49.1;
const FINE = 48.4;

const vuoto = (x, y, s, w, c) => add(`<rect x="${(x + w / 2).toFixed(2)}" y="${(y + w / 2).toFixed(2)}" width="${(s - w).toFixed(2)}" height="${(s - w).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`);
const anello = (cx, cy, r, w, c) => { if (r > w) add(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(r - w / 2).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`); };

// —— griglia dei dieci periodi di 10 anni: 6 l'oro sopra i prezzi, 4 sotto (260 su 681 finestre mensili, 1960–2026) ——
const GS = 132, GG = 18, GX = 84, GY = 930;
const cella = i => [GX + (i % 5) * (GS + GG), GY + Math.floor(i / 5) * (GS + GG)];
function griglia(t, a, b, sopra, sotto, colSotto) {
  for (let i = 0; i < 10; i++) {
    const [x, y] = cella(i), k = rev(ph(t, a + i * 0.06, a + i * 0.06 + 0.5)), q = usc(ph(t, b, b + 0.45));
    if (k <= 0 || q >= 1) continue;
    const s = GS * k * (1 - q), o = (GS - s) / 2;
    vuoto(x + o, y + o, s, 2, P.crema);
    const pieno = i < 6 ? sopra : sotto;
    if (pieno !== null) { const kk = rev(ph(t, pieno + (i < 6 ? i : i - 6) * 0.12, pieno + (i < 6 ? i : i - 6) * 0.12 + 0.5)) * (1 - q);
      const sp = s * kk; rect(x + (GS - sp) / 2, y + (GS - sp) / 2, sp, sp, i < 6 ? P.protagonista : colSotto); }
  }
}

export function scena(t) {
  // —— aggancio: i prezzi salgono; l'oro sale con loro? ——
  const BY = 1100;
  linea(t, 0.0, 0.7, 84, BY, 924, BY, 2, P.griglia, 6.6, 7.2);
  { const k = mov(ph(t, 0.08, 1.6)), q = usc(ph(t, 6.6, 7.0)), s = lerp(150, 300, k) * (1 - q);
    if (rev(ph(t, 0.08, 0.6)) > 0 && q < 1) vuoto(84, BY - s, s, 5, P.crema); }
  scritta(t, 0.32, 84, BY + 56, 26, 600, 'PREZZI', { out: 6.6 });
  { const k = rev(ph(t, 1.68, 2.3)), g = mov(ph(t, 2.16, 3.1)), q = usc(ph(t, 6.6, 7.0)), r = lerp(75, 150, g) * k * (1 - q);
    disc(924 - 150, BY - r, r, P.protagonista); }
  scritta(t, 1.68, 924, BY + 56, 26, 600, 'ORO', { out: 6.6, anchor: 'end' });
  scritta(t, 2.68, 84, 520, 120, 800, 'sale con loro?', { out: 6.6 });
  scritta(t, 5.2, 84, 340, 28, 600, 'PER DIFENDERE I RISPARMI', { out: 6.6 });

  // —— dal 1960: la linea del tempo e una finestra di 10 anni che scorre ——
  const TY = 760, xa = y => 84 + (y - 1960) / (2026 - 1960) * 840;
  scritta(t, 6.84, 84, 340, 28, 600, 'ORO IN DOLLARI · DAL 1960', { out: 17.5 });
  scritta(t, 10.24, 84, 384, 22, 600, 'CONTRO I PREZZI AMERICANI', { out: 17.5 });
  linea(t, 7.0, 8.0, 84, TY, 924, TY, 2, P.crema, 17.4, 18.0);
  for (const y of [1960, 1980, 2000, 2026]) {
    linea(t, 7.6, 8.0, xa(y), TY - 14, xa(y), TY, 2, P.crema, 17.4, 17.8);
    scritta(t, 7.8, xa(y), TY - 26, 22, 600, String(y), { out: 17.4, anchor: y === 1960 ? 'start' : y === 2026 ? 'end' : 'middle' });
  }
  { const k = rev(ph(t, 11.84, 12.3)), s = mov(ph(t, 12.2, 13.7)), q = usc(ph(t, 17.4, 17.8));
    if (k > 0 && q < 1) { const x0 = lerp(xa(1960), xa(2016), s); rect(x0, TY + 12, (xa(1970) - xa(1960)) * k * (1 - q), 18, P.perno); } }
  scritta(t, 11.84, 84, TY + 76, 26, 600, '10 ANNI QUALSIASI', { out: 17.4 });
  scritta(t, 14.0, 84, 600, 130, 800, '6 su 10', { out: 17.4 });
  griglia(t, 13.76, 17.4, 14.0, null, null);
  scritta(t, 15.28, 84, GY + 2 * GS + GG + 64, 26, 600, 'L’ORO CRESCE PIÙ DEI PREZZI', { out: 17.4 });

  // —— un caso buono: 2001 → 2011, più di quattro volte (in potere d'acquisto) ——
  { const cy = 900, cx = 360, r0 = 72, k = rev(ph(t, 18.56, 19.1)), g = mov(ph(t, 21.44, 22.4)), q = usc(ph(t, 22.9, 23.3));
    const r = lerp(r0, r0 * Math.sqrt(4.48), g) * k * (1 - q); disc(cx, cy, r, P.protagonista); }
  scritta(t, 17.72, 84, 340, 28, 600, 'CHI HA COMPRATO NEL 2001', { out: 22.9 });
  scritta(t, 19.52, 84, 384, 22, 600, 'DIECI ANNI DOPO · TOLTA L’INFLAZIONE', { out: 22.9 });
  scritta(t, 21.44, 84, 600, 110, 800, 'più di 4 volte', { out: 22.9 });

  // —— la svolta: conta da dove parti ——
  scritta(t, 23.28, 84, 340, 28, 600, 'CONTA DA DOVE PARTI', { out: 37.0 });
  const CX = 504, CY = 860, R = 230;
  scritta(t, 25.36, 84, 384, 22, 600, 'GENNAIO 1980 · UN’ONCIA', { out: 29.9 });
  scritta(t, 27.92, 84, 560, 130, 800, '675 $', { out: 29.9 });
  { const k = rev(ph(t, 25.36, 26.2)), q = usc(ph(t, 37.0, 37.4)), sh = mov(ph(t, 32.36, 33.6));
    // la sola mossa forte: in 21 anni l'oncia perde più di quattro quinti del suo potere d'acquisto; il disco intero resta come «manca»
    if (k > 0 && q < 1) {
      disc(CX, CY, R * k * (1 - q), sh > 0 ? P.manca : P.protagonista);
      if (sh > 0) disc(CX, CY, lerp(R, R * Math.sqrt(0.169), sh) * (1 - q), P.protagonista);
    } }
  scritta(t, 30.04, 84, 384, 22, 600, 'APRILE 2001 · TOLTA L’INFLAZIONE', { out: 37.0 });
  scritta(t, 33.12, 84, 560, 130, 800, 'meno di 1/5', { out: 37.0 });
  // il tempo per tornare in pari: 45 anni (gen 1980 → feb 2025)
  { const L = 45 * 840 / 46 * mov(ph(t, 34.96, 36.2)), q = usc(ph(t, 37.0, 37.4)), y = 1320;
    if (L > 0 && q < 1) { const Lq = L * (1 - q); poly([[84, y], [84 + Lq, y], [84 + Lq, y - (20 + 0.1 * Lq)]], P.perno); } }
  scritta(t, 35.48, 84, 1200, 34, 500, '45 anni · 1980 → 2025', { out: 37.0 });

  // —— chiusura sul picco: 4 casi su 10 ——
  scritta(t, 37.08, 84, 340, 28, 600, 'DOPO 10 ANNI QUALSIASI', { out: FINE });
  scritta(t, 37.88, 84, 600, 130, 800, '4 su 10', { out: FINE });
  griglia(t, 37.3, FINE, null, 37.88, P.manca);
  scritta(t, 40.48, 84, GY + 2 * GS + GG + 64, 26, 600, 'L’ORO VALE MENO DEI PREZZI', { out: FINE });
  scritta(t, 46.36, 84, 760, 60, 800, 'un’ipotesi, non una certezza', { out: FINE });
}
