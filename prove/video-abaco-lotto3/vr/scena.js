// Video R · Tasso zero e Taeg (R5.7). t = secondi della voce. Esempio ipotetico: 1.200 € in 12 rate da 100 €, TAN 0%,
// istruttoria 50 €, incasso rata 2 € × 12. Totale 1.274 €; TAEG ≈ 12,3% (calcolo ABACO, scheda D-R5.7-001).
// Scala del video: 1 € = 196 px² (una rata da 100 € = quadrato di 140 px). Quadrato = importo che pesa; perno = costo che si aggiunge.
import { P, rect, linea, scritta, rev, mov, usc, ph, lerp } from '/prove/video-abaco-lotto3/lib/abaco.js';
export const DUR = 43.7;
const FINE = 42.7;

const C = 140, G = 20, GX = 84, GY = 660, side = e => Math.sqrt(e * 196);
const S50 = side(50), S2 = side(2), S74 = side(74);
const RX = 924 - S74;              // colonna dei costi, a destra

export function scena(t) {
  // gap tra le rate: chiuso (un solo oggetto), si apre alle «dodici rate», si richiude nella cornice finale
  const gap = G * mov(ph(t, 3.24, 4.2)) * (1 - mov(ph(t, 39.28, 40.2)));
  const out = usc(ph(t, FINE, FINE + 0.5));
  linea(t, 0.0, 0.7, 84, GY + 3 * C + 2 * G + 2, 924, GY + 3 * C + 2 * G + 2, 2, P.griglia, FINE, FINE + 0.6);

  // —— le dodici rate da 100 € ——
  for (let i = 0; i < 12; i++) {
    const cx = i % 4, cy = Math.floor(i / 4), k = rev(ph(t, 0.16 + i * 0.03, 0.8 + i * 0.03));
    const s = C * k * (1 - out); if (s <= 0) continue;
    const x = GX + cx * (C + gap), y = GY + cy * (C + gap);
    rect(x, y + C - s, C, s, P.protagonista);
    // incasso della rata: 2 € nell'angolo di ogni rata, uno per mese
    const a = 21.76 + i * 0.1, k2 = rev(ph(t, a, a + 0.4)), m = mov(ph(t, 26.5 + i * 0.02, 27.4 + i * 0.02));
    if (k2 > 0 && out < 1) {
      const s2 = S2 * k2 * (1 - out), x0 = x + C - s2, y0 = y + C - s2;
      // alla svolta i dodici costi raggiungono l'istruttoria, a destra, e diventano un solo quadrato da 74 €
      const xd = RX + S74 / 2 - s2 / 2, yd = GY + S74 / 2 - s2 / 2;
      if (m < 1) rect(lerp(x0, xd, m), lerp(y0, yd, m), s2, s2, P.perno);
    }
  }
  // —— istruttoria: 50 € ——
  { const k = rev(ph(t, 19.0, 19.6)), u = mov(ph(t, 27.2, 27.7)), f = mov(ph(t, 39.28, 40.2));
    const s = lerp(S50, S74, u) * k * (1 - out);
    // cornice: i costi si attaccano al telefono, che torna un solo oggetto da 1.274 €
    const x = lerp(RX + S74 - lerp(S50, S74, u), GX + 4 * C, f), y = lerp(GY + S74, GY + 3 * C, f);
    rect(x, y - s, lerp(S50, S74, u) * (1 - out), s, P.perno); }
  scritta(t, 18.04, 924, GY + S74 + 40, 22, 600, 'ISTRUTTORIA', { out: 26.3, anchor: 'end' });
  scritta(t, 19.0, 924, GY + S74 + 84, 36, 500, '50 €', { out: 26.3, anchor: 'end' });
  scritta(t, 20.28, 924, GY + S74 + 150, 22, 600, 'INCASSO RATA', { out: 26.3, anchor: 'end' });
  scritta(t, 21.76, 924, GY + S74 + 194, 36, 500, '2 € × 12', { out: 26.3, anchor: 'end' });
  scritta(t, 27.6, 924, GY + S74 + 40, 22, 600, 'COSTI · 74 €', { out: 39.2, anchor: 'end' });

  // —— testi ——
  scritta(t, 1.76, 84, 340, 28, 600, 'UN TELEFONO NUOVO', { out: 5.0 });
  scritta(t, 0.16, 84, 520, 110, 800, '1.200 €', { out: 27.3 });
  scritta(t, 4.16, 84, GY + 3 * C + 2 * G + 52, 26, 600, '12 RATE DA 100 €', { out: 11.2 });
  scritta(t, 5.16, 84, 340, 28, 600, 'TASSO ZERO', { out: 15.1 });
  scritta(t, 6.12, 84, 384, 22, 600, 'SCRITTO IN GRANDE', { out: 15.1 });
  [['DIVANI', 13.04], ['TELEFONI', 13.68], ['LAVATRICI', 14.24]].forEach(([w, a], i) =>
    scritta(t, a, 84 + i * 230, GY + 3 * C + 2 * G + 52, 26, 600, w, { out: 15.1 }));
  scritta(t, 15.24, 84, 340, 28, 600, 'IL CONTRATTO, RIGA PER RIGA', { out: 24.0 });
  scritta(t, 24.12, 84, 340, 28, 600, 'IL TASSO ZERO NON LE CONTA', { out: 36.5 });
  scritta(t, 26.48, 84, 384, 22, 600, 'IN TUTTO RESTITUISCI', { out: 29.8 });
  scritta(t, 27.6, 84, 520, 110, 800, '1.274 €', { out: FINE });
  scritta(t, 29.92, 84, 384, 22, 600, 'COME TASSO ANNUO', { out: 36.5 });
  scritta(t, 31.6, 84, 600, 44, 500, 'circa 12% l’anno', { out: FINE });
  scritta(t, 35.72, 470, 600, 22, 600, 'TAEG', { out: FINE });
  // —— cornice: il tasso dice il costo del denaro, il Taeg il costo del telefono ——
  scritta(t, 36.8, 84, 340, 28, 600, 'TASSO: IL COSTO DEL DENARO', { out: FINE });
  scritta(t, 39.28, 84, 384, 22, 600, 'TAEG: IL COSTO DEL TUO TELEFONO', { out: FINE });
}
