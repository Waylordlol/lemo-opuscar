// 8 · BREVE · R10.1 · Si esce di casa tardi ovunque? Rubrica «I numeri raccontano», struttura B, leva tappe della vita.
// Domanda unica: a che età i giovani lasciano la casa dei genitori, in Italia e altrove? → Italia 30 anni (30,2), media
// UE 26 (26,3), Germania 24 (24,1), Finlandia 21 (21,3): 9 anni prima. Scheda D-R10.1-002 (Eurostat yth_demo_030).
// Forme: linea dell'età (57 px per anno, da 18 a 32); triangoli = i Paesi che avanzano sulla linea fino alla loro età
// (il triangolo è il tempo); arco crema = i 9 anni tra Finlandia e Italia; sulla conclusione dal triangolo italiano parte
// un cerchio (la prima casa propria e il suo bilancio) che rotola più avanti sulla linea. Corsie: triangoli e cerchio su
// y 930–1000 (nessuna scritta); arco sopra (fino a y 740); nomi dei Paesi sotto la linea (y 1050), età sotto (y 1110).
import { P, disc, poly, mov, ph, lerp, linea, add } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(20.64, 1.2);
const LY = 1000, ax = a => 104 + (a - 18) * 57;
const C = [ // nome, età, tempo, colore
  { n: 'ITALIA', e: 30.2, a: 0.08, c: P.protagonista }, { n: 'UE', e: 26.3, a: 8.08, c: P.campo },
  { n: 'GERMANIA', e: 24.1, a: 10.0, c: P.campo }, { n: 'FINLANDIA', e: 21.3, a: 12.16, c: P.secondario },
];
export function scena(t) {
  numero(t, 0.08, '30 anni', 6.94);
  etichetta(t, 1.16, 'ITALIA · 2025 · ETÀ MEDIA', 6.94);
  etichetta(t, 6.94, 'ETÀ MEDIA DI USCITA · 2025', 14.4);
  numero(t, 8.08, '26', 9.12); numero(t, 10.0, '24', 11.12); numero(t, 12.16, '21', 12.96); numero(t, 12.96, '9 anni prima', 14.4);
  etichetta(t, 14.4, 'ITALIA · DOPO L’USCITA', 1e9);
  apri(t, 520, 960, { a: 14.4, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.2, 1.1, 104, LY, X + W, LY, 3, P.crema);
  C.forEach((c, i) => {
    const kx = i === 0 ? mov(ph(t, 0.08, 1.4)) : mov(ph(t, c.a - 0.8, c.a + 0.4)), ke = k(t, i === 0 ? 0.08 : c.a - 0.8, 1e9, 0.3);
    if (ke <= 0) return;
    const x = lerp(ax(18), ax(c.e), kx), h = 70 * ke;
    poly([[x - 36, LY - 2], [x + 36, LY - 2], [x, LY - 2 - h]], c.c);
  });
  // arco dei 9 anni tra Finlandia e Italia
  const ka = mov(ph(t, 12.96, 14.0));
  if (ka > 0) {
    const x0 = ax(21.3), x1 = ax(30.2), r = (x1 - x0) / 2, cx = x0 + r, a = Math.PI * ka;
    add(`<path d="M${x0.toFixed(2)},${(LY - 80).toFixed(2)} A${r.toFixed(2)},${(r * 0.55).toFixed(2)} 0 0 1 ${(cx - r * Math.cos(a)).toFixed(2)},${(LY - 80 - r * 0.55 * Math.sin(a)).toFixed(2)}" fill="none" stroke="${P.crema}" stroke-width="3"/>`);
  }
  // la prima casa propria: un cerchio parte dal triangolo italiano e rotola più avanti
  const kc = mov(ph(t, 15.84, 17.6));
  if (kc > 0) disc(lerp(ax(30.2), ax(31.6), kc), LY - 34, 32 * k(t, 15.84, 1e9, 0.4), P.perno);
  chiudi();
  C.forEach((c, i) => pic(t, i === 0 ? 1.2 : c.a, ax(c.e), LY + 50, c.n, { anchor: 'middle', size: 19 }));
  [18, 20, 25, 30].forEach((a, i) => pic(t, 0.6 + i * 0.1, ax(a), LY + 110, String(a), { anchor: 'middle', size: 18 }));
}
