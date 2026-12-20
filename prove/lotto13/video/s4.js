// 4 · BREVE · I6.6 · Il settore che vince un decennio vince anche il successivo? Rubrica «I numeri raccontano»,
// struttura B, leva diversificazione. Domanda unica: dove finisce, nel decennio dopo, il settore primo in borsa USA?
// → energia 1ª negli anni 2000, 12ª negli anni 2010; salute 1ª anni '60 → 10ª; tecnologia 1ª anni '90 → 11ª;
// dal 1930 il primo non è mai rimasto primo (0 su 8). Scheda D-I6.6-001 (Kenneth French, 12 Industry Portfolios,
// rendimenti annui ponderati per capitalizzazione, cumulati per decennio; calcoli/D-I6.6-001.py).
// Forme: due colonne di 12 quadrati = le posizioni (1 in alto); un cerchio = il settore, scende lungo una linea
// inclinata dalla prima posizione alla posizione del decennio dopo; triangolo rosa sul posto «primo» rimasto vuoto.
// Corsie: i cerchi corrono tra le colonne (x 330–750, y 690–1290), nessuna scritta lì; titoli delle colonne sopra.
import { P, scritta, disc, poly, mov, ph, lerp, linea, seg } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, bordo, quad } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(27.04, 1.2);
const LXc = 300, RXc = 780, Y1 = 720, DY = 50, yr = r => Y1 + (r - 1) * DY, Q = 30;
const S = [ // posizione dopo, colore, tempo di partenza (parola «Ultimo», «decima», «undicesima»), arrivo
  { r: 12, c: P.perno, a: 2.56, b: 4.0 },
  { r: 10, c: P.campo, a: 10.24, b: 11.6 },
  { r: 11, c: P.protagonista, a: 15.16, b: 16.6 },
];
const ALL = [4, 5, 2, 10, 10, 9, 11, 12];   // posizione nel decennio dopo del primo, decenni 1930–2000
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'BORSA USA · 12 SETTORI · RENDIMENTO PER DECENNIO', { di: 0.3 });
  etichetta(t, 0.08, 'ENERGIA · ANNI 2000', 2.56); numero(t, 0.08, '1° su 12', 2.56);
  etichetta(t, 2.56, 'ENERGIA · ANNI 2010', 7.52); numero(t, 2.56, '12° su 12', 7.52);
  etichetta(t, 7.52, 'SALUTE · 1ª NEGLI ANNI ’60', 12.24); numero(t, 10.24, '10ª negli anni ’70', 12.24);
  etichetta(t, 12.24, 'TECNOLOGIA · 1ª NEGLI ANNI ’90', 17.28); numero(t, 15.16, '11ª negli anni 2000', 17.28);
  etichetta(t, 17.28, 'PRIMI RIMASTI PRIMI, DAL 1930', 22.8); numero(t, 19.6, '0 su 8', 22.8);
  etichetta(t, 22.8, 'UNA CLASSIFICA RACCONTA IL PASSATO', 1e9);
  apri(t, 540, 1000, { a: 22.8, b: DUR - 0.25, max: 0.05 });
  // colonne delle posizioni
  for (let r = 1; r <= 12; r++) for (const [cx, d] of [[LXc, 0], [RXc, 0.3]]) {
    const kk = k(t, 0.2 + d + r * 0.03, 1e9, 0.35); if (kk <= 0) continue;
    bordo(cx - Q / 2, yr(r) - Q / 2, Q, 2, P.crema);
  }
  // le otto linee di tutti i decenni (da «Dal millenovecentotrenta»)
  ALL.forEach((r, i) => linea(t, 17.5 + i * 0.12, 18.3 + i * 0.12, LXc + Q / 2 + 4, yr(1), RXc - Q / 2 - 4, yr(r), 2, P.crema));
  // il posto «primo» del decennio dopo resta vuoto: triangolo rosa che lo indica (da «mai»)
  const km = k(t, 20.64, 1e9, 0.4);
  if (km > 0) poly([[RXc + 34, yr(1)], [RXc + 34 + 36 * km, yr(1) - 20 * km], [RXc + 34 + 36 * km, yr(1) + 20 * km]], P.manca);
  // i tre settori: la linea si traccia e il cerchio scende
  S.forEach((s, i) => {
    const kk = k(t, i === 0 ? 0.08 : s.a - 1.8, 1e9, 0.4); if (kk <= 0) return;
    const g = mov(ph(t, s.a, s.b));
    const x = lerp(LXc, RXc, g), y = lerp(yr(1), yr(s.r), g);
    if (g > 0) seg(LXc + Q / 2 + 4, yr(1), lerp(LXc + Q / 2 + 4, RXc - Q / 2 - 4, g), lerp(yr(1), yr(s.r), g), 5, s.c);
    disc(x, y, 19 * kk, s.c);
  });
  chiudi();
  pic(t, 0.4, LXc, 670, 'UN DECENNIO', { anchor: 'middle' });
  pic(t, 0.7, RXc, 670, 'QUELLO DOPO', { anchor: 'middle' });
  pic(t, 0.5, LXc - 40, yr(1) + 8, '1°', { anchor: 'end' }); pic(t, 0.5, LXc - 40, yr(12) + 8, '12°', { anchor: 'end' });
}
