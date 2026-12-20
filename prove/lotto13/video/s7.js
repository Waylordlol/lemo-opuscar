// 7 · BREVE · I9.8 · Uscire dalla borsa d'estate conviene? Rubrica «Falsi miti», struttura A, leva comportamento.
// Domanda unica: chi esce dalla borsa da maggio a ottobre quanto ha, rispetto a chi resta? → dal 2000 poco meno di
// due terzi (62,6%), dal 1975 meno della metà (47,7%), dal 1927 meno di un quarto (22,9%); maggio–ottobre in rialzo
// 71 anni su 99. Scheda D-I9.8-001 (Kenneth French, Fama/French 3 Factors mensili: Mkt−RF + RF; fuori = T-bill a
// 1 mese; fino a dicembre 2025; calcoli/D-I9.8-001.py).
// Forme: dieci cerchi = dieci estati (pieni = in rialzo); cerchio dell'anno con lo spicchio maggio–ottobre; cerchi
// concentrici = capitale finale (area in scala: esterno = chi resta, interno = chi esce); triangolo = anno di
// partenza sulla linea 1927–2025. Corsie: triangolo su y 1256–1282, anni sotto (y 1322); nessuna scritta sui cerchi.
import { P, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, anello, spicchio } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(27.6, 1.2);
const CX = 504, CY = 900, RB = 210, LY = 1250, TAU = Math.PI * 2;
const ty = y => X + 60 + (y - 1927) / (2025 - 1927) * (W - 120);
const Q = [[10.44, 0.626, 2000], [16.69, 0.477, 1975], [19.44, 0.229, 1927]];
export function scena(t) {
  etichetta(t, 0.16, 'BORSA USA · DA MAGGIO A OTTOBRE', 6.88); numero(t, 0.16, '7 estati su 10', 6.88);
  pic(t, 5.12, X, 1180, 'ANNI DAL 1927 AL 2025', { out: 6.88 });
  etichetta(t, 6.88, 'FUORI DA MAGGIO A OTTOBRE', 10.44);
  etichetta(t, 10.44, 'DAL 2000 · CAPITALE DI CHI ESCE', 16.69); numero(t, 14.08, 'poco meno di 2/3', 16.69);
  etichetta(t, 16.69, 'DAL 1975', 19.44); numero(t, 18.24, 'meno della metà', 19.44);
  etichetta(t, 19.44, 'DAL 1927', 21.92); numero(t, 20.68, 'meno di 1/4', 21.92);
  etichetta(t, 21.92, 'MESI SALTATI · GUADAGNI SALTATI', 1e9);
  apri(t, CX, CY, { a: 21.92, b: DUR - 0.25, max: 0.05 });
  // 1) dieci estati: sette pinte, tre vuote
  const kout = 1 - mov(ph(t, 6.88, 7.6));
  if (kout > 0) for (let i = 0; i < 10; i++) {
    const x = 168 + (i % 5) * 168, y = 820 + Math.floor(i / 5) * 170;
    const g = mov(ph(t, 0.16 + i * 0.14, 0.56 + i * 0.14)) * kout;
    const dx = (CX - x) * (1 - kout), dy = (CY - y) * (1 - kout);
    if (i < 7) disc(x + dx, y + dy, 62 * g, P.protagonista); else anello(x + dx, y + dy, 62 * g, 3, P.crema);
  }
  // 2) l'anno: cerchio intero, poi lo spicchio maggio–ottobre esce
  const kc = mov(ph(t, 6.95, 7.9));
  const kq = t < 10.44 ? 0 : mov(ph(t, 10.44, 11.3));
  if (kc > 0) {
    disc(CX, CY, RB * kc, P.campo);
    const ks = mov(ph(t, 8.32, 9.3)) * (1 - kq), a0 = -Math.PI / 2 + TAU * 4 / 12;
    if (ks > 0) {
      spicchio(CX, CY, RB * kc, a0, a0 + TAU / 2 * ks, '#0F2929');
      anello(CX, CY, RB * kc, 3, P.crema);
    }
    // ritorno a novembre: un piccolo spicchio sabbia sul confine
    const kn = mov(ph(t, 9.28, 9.9)) * (1 - kq);
    if (kn > 0) spicchio(CX, CY, RB * kc, a0 + TAU / 2, a0 + TAU / 2 + TAU / 12 * kn, P.perno);
  }
  // 3) capitale finale: interno = chi esce (area in scala rispetto a chi resta)
  if (t >= 10.44) {
    let s = 0, y0 = 2025;
    for (let j = 0; j < Q.length; j++) if (t >= Q[j][0]) { const g = mov(voce(t, Q[j][0] + (j ? 0 : 1.0), Q[j][0] + (j ? 1.6 : 4.2)));
      s = lerp(j ? Q[j - 1][1] : 0, Q[j][1], g); y0 = lerp(j ? Q[j - 1][2] : 2025, Q[j][2], mov(ph(t, Q[j][0], Q[j][0] + 1.0))); }
    disc(CX, CY, RB * Math.sqrt(s) * kq * (1 + 0.01 * Math.sin(t * 1.7)), P.perno);
    linea(t, 10.6, 11.4, ty(1927), LY, ty(2025), LY, 3, P.crema);
    const kt = k(t, 11.0, 1e9, 0.4), xx = ty(y0);
    if (kt > 0) { poly([[xx - 16, LY + 30], [xx + 16, LY + 30], [xx, LY + 8]], P.perno); linea(t, 11.0, 11.4, xx, LY, ty(2025), LY, 7, P.perno); }
  }
  chiudi();
  if (t >= 10.44) {
    pic(t, 11.2, X, 1170, 'ESTERNO · CHI È RIMASTO');
    pic(t, 11.4, X + W, 1170, 'INTERNO · CHI È USCITO', { anchor: 'end' });
    pic(t, 11.2, ty(1927), LY + 72, '1927', { anchor: 'middle', size: 18 });
    pic(t, 16.9, ty(1975), LY + 72, '1975', { anchor: 'middle', size: 18 });
    pic(t, 11.2, ty(2000), LY + 72, '2000', { anchor: 'middle', size: 18 });
    pic(t, 11.2, ty(2025), LY + 72, '2025', { anchor: 'end', size: 18 });
  }
}
