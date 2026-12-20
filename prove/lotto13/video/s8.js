// 8 · BREVE · R4.7 · I prezzi salgono tutti insieme? Rubrica «I numeri raccontano», struttura B, leva inflazione.
// Domanda unica: dal 2000 al 2025 in Italia i prezzi sono saliti tutti come la media? → telefono −25%, vestiti +29%,
// media +68%, ristoranti e bar +91%, acqua di casa +260%. Scheda D-R4.7-001 (Eurostat prc_hicp_aind, indici annui
// HICP Italia, 2015 = 100: CP0830, CP0312, CP00, CP1111, CP0441; calcoli/D-R4.7-001.py).
// Forme: barre = variazione dei prezzi (1,5 px per punto, sopra o sotto la linea dello zero); triangoli = verso;
// linea sabbia = la media, con il cerchio che la percorre. Corsie: il cerchio corre sulla linea della media
// (y ≈ 1048), le etichette stanno sotto la linea dello zero.
import { P, disc, rect, poly, mov, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce } from './lib9.js';
import { pic } from './lib13.js';
import { scritta } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = dur(23.12, 1.2);
const Z = 1150, PX = 1.5, BW = 150;
// voce, valore, tempo etichetta, tempo numero, x
const B = [
  { n: 'TELEFONO', v: -25, a: 0.15, b: 1.44, x: 110 },
  { n: 'VESTITI', v: 29, a: 9.2, b: 10.92, x: 315 },
  { n: 'RISTORANTI', n2: 'E BAR', v: 91, a: 15.36, b: 16.8, x: 520 },
  { n: 'ACQUA', n2: 'DI CASA', v: 260, a: 3.28, b: 4.32, x: 725 },
];
const MY = Z - 68 * PX;
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'ITALIA · PREZZI DAL 2000 AL 2025', { di: 0.3 });
  etichetta(t, 0.15, 'TARIFFE DEL TELEFONO', 3.28); numero(t, 1.44, '−25%', 3.28);
  etichetta(t, 3.28, 'ACQUA DI CASA', 9.2); numero(t, 4.32, '+260%', 9.2);
  etichetta(t, 9.2, 'VESTITI', 12.16); numero(t, 10.92, '+29%', 12.16);
  etichetta(t, 12.16, 'MEDIA DI TUTTI I PREZZI', 15.36); numero(t, 13.88, '+68%', 15.36);
  etichetta(t, 15.36, 'RISTORANTI E BAR', 18.08); numero(t, 16.8, '+91%', 18.08);
  etichetta(t, 18.08, 'STESSA MEDIA · CARRELLI DIVERSI', 1e9);
  apri(t, 504, 1000, { a: 18.08, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.1, 0.8, X, Z, X + W, Z, 3, P.crema);
  for (const b of B) {
    const g = mov(voce(t, b.b, b.b + 1.1)) * (1 + 0.015 * Math.sin(t * 1.4 + b.x));
    const h = Math.abs(b.v) * PX * g, up = b.v > 0;
    const kb = k(t, b.a, 1e9, 0.35);
    if (kb <= 0) continue;
    const c = up ? P.protagonista : P.campo;
    if (up) rect(b.x, Z - h - 2, BW, h + 2 * kb, c); else rect(b.x, Z + 2, BW, h, c);
    // triangolo del verso, sopra (o sotto) la barra
    const cx = b.x + BW / 2, tk = mov(voce(t, b.b + 0.4, b.b + 1.0));
    if (tk > 0) { const s = 22 * tk;
      if (up) poly([[cx - s, Z - h - 14], [cx + s, Z - h - 14], [cx, Z - h - 14 - 1.4 * s]], P.perno);
      else poly([[cx - s, Z + h + 14], [cx + s, Z + h + 14], [cx, Z + h + 14 + 1.4 * s]], P.perno); }
  }
  // la media: linea sabbia a +68 con il cerchio che la percorre
  const km = mov(voce(t, 13.88, 14.8));
  if (km > 0) {
    linea(t, 13.88, 14.8, X, MY, X + W, MY, 4, P.perno);
    const u = (Math.sin((t - 13.88) * 0.9 - Math.PI / 2) + 1) / 2;
    disc(X + 20 + u * (W - 40), MY, 18 * km, P.perno);
  }
  chiudi();
  for (const b of B) {
    pic(t, b.a + 0.1, b.x + BW / 2, Z + 114, b.n, { anchor: 'middle', size: 19 });
    if (b.n2) pic(t, b.a + 0.2, b.x + BW / 2, Z + 142, b.n2, { anchor: 'middle', size: 19 });
  }
  pic(t, 14.2, X, MY - 26, 'MEDIA', { size: 19 });
}
