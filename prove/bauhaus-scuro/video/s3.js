// Video 3 · Quanto può durare un capitale (fire-eu-analysis, 100.000 scenari, dati 2000–2025)
import {P, Scena, io, rev, mov, usc, ph, lerp, lato, titoloCover} from './lib.js';
export const DURATA = 42.8;

const Q = lato(100000), QX = 84, QY = 680;          // 100.000 € = quadrato di ~304 px
const BAR_Y = 1250, BAR_H = 50;                      // 30 anni (campo)
const PITCH = 58, CELL = 46, GX = 84, GY = 650;      // 100 scenari
const ROSSI = 22, ROSSI_DOPO = 4;

export function scena(S, t) {
  S.griglia(t, 0.1, 10.0, [[84, 660, 924, 660], [84, 1000, 924, 1000], [388, 640, 388, 1240], [84, 640, 84, 1240]]);
  // ── aggancio: 100.000 € e il prelievo di 4.000 € l'anno, tutto in scala
  S.numero(t, 0.0, 20.3, 84, 530, '100.000 €');
  S.etichetta(t, 0.3, 10.2, 84, 330, 'Capitale di oggi');
  const q = io(t, 0.2, 20.3, 0.9); const lq = Q * q.k * (1 - q.x);
  S.rect(QX, QY + Q - lq, lq, lq, P.protagonista);
  // prelievo: esce dal capitale verso destra
  const lp = lato(4000);
  const pk = mov(ph(t, 2.2, 3.1)), px = io(t, 2.2, 20.3).x;
  if (t >= 2.2 && px < 1) { const s = lp * (1 - px); S.rect(lerp(QX + Q - lp, 460, pk), QY + Q - lp + (lp - s), s, s, P.perno); }
  S.etichetta(t, 2.6, 20.3, 460 + lp + 24, QY + Q - 34, '4.000 € l’anno', {size: 22, ls: 3});
  S.testo(t, 3.9, 20.3, 460 + lp + 24, QY + Q - 2, 24, 300, 'adeguati all’inflazione', {ls: 1});
  // 30 anni: fascia del tempo con una tacca per anno
  const fb = mov(ph(t, 4.85, 5.9));
  S.rect(84, BAR_Y, 840 * fb, BAR_H, P.campo);
  for (let i = 1; i < 30; i++) { const x = 84 + i * 28; if (x < 84 + 840 * fb) S.add(`<line x1="${x}" y1="${BAR_Y}" x2="${x}" y2="${BAR_Y + 14}" stroke="${P.suPieno}" stroke-width="2"/>`); }
  S.testo(t, 5.4, null, 900, BAR_Y + 38, 22, 600, '30 ANNI', {anchor: 'end', fill: P.suPieno, ls: 4});
  // ── lo studio
  S.etichetta(t, 11.6, 20.3, 84, 330, '100.000 scenari · dati 2000–2025');
  S.linea(t, 16.05, 20.2, QX + Q * 0.6, QY, QX + Q * 0.6, QY + Q, 3, P.suPieno, 0.6);
  S.testo(t, 16.4, 20.2, 84, QY + Q + 56, 30, 500, '6 su 10  <tspan font-weight="300">azioni mondiali</tspan>', {ls: 0});
  S.testo(t, 18.2, 20.2, 84, QY + Q + 100, 30, 500, '4 su 10  <tspan font-weight="300">titoli di Stato tedeschi</tspan>', {ls: 0});
  // ── 100 scenari: arriva in fondo / si esaurisce (forma = scenario)
  if (t >= 20.3 && t < 37.9) {
    const x = usc(ph(t, 37.4, 37.85));
    const via = usc(ph(t, 31.1, 31.7)), dentro = rev(ph(t, 31.8, 32.6));
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const rosso = i >= 100 - ROSSI;
      const a = rosso ? 23.5 + (i - 78) * 0.02 : 20.4 + r * 0.09 + c * 0.012;
      const k = rev(ph(t, a, a + 0.45));
      const X0 = GX + c * PITCH, Y0 = GY + r * PITCH;
      const salva = rosso && i < 100 - ROSSI_DOPO; // con 3.000 € questi scenari arrivano in fondo
      if (rosso && salva) {
        // il rosso esce cadendo, un protagonista prende il suo posto (un elemento non cambia colore)
        const s1 = CELL * k * (1 - via) * (1 - x);
        if (s1 > 0.2) S.rect(X0 + (CELL - s1) / 2, Y0 + via * 40, s1, s1, P.manca);
        const s2 = CELL * dentro * (1 - x);
        if (s2 > 0.2) S.rect(X0 + (CELL - s2) / 2, Y0 + (CELL - s2) / 2, s2, s2, P.protagonista);
      } else {
        const s = CELL * k * (1 - x);
        if (s > 0.2) S.rect(X0 + (CELL - s) / 2, Y0 + (CELL - s) / 2, s, s, rosso ? P.manca : P.protagonista);
      }
    }
  }
  S.etichetta(t, 20.5, 37.4, 84, 330, '1 quadrato = 1 scenario su 100');
  S.etichetta(t, 21.9, 37.4, 700, 690, 'Arriva in fondo', {size: 20, ls: 3});
  S.etichetta(t, 24.4, 37.4, 700, 1170, 'Si esaurisce prima', {size: 20, ls: 3});
  S.linea(t, 24.4, 37.3, 680, 1162, 640, 1162, 2, P.inchiostro, 0.4);
  S.numero(t, 23.5, 26.3, 84, 530, '22 su 100');
  S.testo(t, 23.7, 26.3, 84, 600, 34, 300, 'si esaurisce, prelievo 4.000 €', {ls: 1});
  // prelievo più basso: 3.000 € (quadrato più piccolo, stessa scala)
  const l3 = lato(3000);
  const k4 = io(t, 26.4, 28.3), k3 = io(t, 28.4, 37.3);
  if (t >= 26.4 && k4.x < 1) { const s = lp * k4.k * (1 - k4.x); S.rect(700, 760 + lp - s, s, s, P.perno); }
  S.etichetta(t, 26.5, 28.3, 700 + lp + 16, 760 + lp - 4, '4.000 €', {size: 20, ls: 2});
  if (t >= 28.4 && k3.x < 1) { const s = l3 * k3.k * (1 - k3.x); S.rect(700, 760 + lp - s, s, s, P.perno); }
  S.etichetta(t, 28.5, 37.3, 700 + lp + 16, 760 + lp - 4, '3.000 €', {size: 20, ls: 2});
  S.testo(t, 28.6, 37.3, 700, 760 + lp + 40, 22, 300, 'l’anno', {ls: 1});
  S.numero(t, 32.3, 37.4, 84, 530, '4 su 100');
  S.testo(t, 32.5, 37.4, 84, 600, 34, 300, 'si esaurisce, prelievo 3.000 €', {ls: 1});
  S.testo(t, 35.2, 37.4, 924, 330, 24, 600, 'REGOLA DEL 4%', {anchor: 'end', ls: 4});
  // ── rivelazione della scala: 1.000 € l'anno accanto al capitale
  const q2 = io(t, 37.7, null, 0.9); const l2 = Q * q2.k;
  if (t >= 37.7) S.rect(QX, QY + Q - l2, l2, l2, P.protagonista);
  const lm = lato(1000); const km = rev(ph(t, 38.3, 38.9));
  if (km > 0) S.rect(QX + Q + 40, QY + Q - lm * km, lm * km, lm * km, P.perno);
  S.numero(t, 37.55, null, 84, 530, '1.000 €');
  S.testo(t, 37.8, null, 84, 600, 34, 300, 'l’anno, tra un piano fragile e uno solido', {ls: 1});
  S.etichetta(t, 38.5, null, QX + Q + 40 + lm + 20, QY + Q - 6, '1.000 €', {size: 20, ls: 2});
  S.etichetta(t, 38.0, null, QX, QY + Q + 50, '100.000 €', {size: 20, ls: 2});
  S.testo(t, 10.3, null, 84, 1336, 20, 300, 'Simulazioni ipotetiche, senza tasse né costi. Non è una previsione.', {ls: 1});
}

export function cover(S) {
  const q = Q, x = 108, y = 760 - q;
  S.add(`<line x1="108" y1="${y + q / 2}" x2="972" y2="${y + q / 2}" stroke="${P.costruzione}" stroke-width="2"/><line x1="${x + q}" y1="200" x2="${x + q}" y2="840" stroke="${P.costruzione}" stroke-width="2"/>`);
  S.rect(x, y, q, q, P.protagonista);
  const lp = lato(4000); S.rect(x + q + 90, 760 - lp, lp, lp, P.perno);
  S.rect(108, 790, 864, 50, P.campo);
  for (let i = 1; i < 30; i++) { const xx = 108 + i * 28.8; S.add(`<line x1="${xx}" y1="790" x2="${xx}" y2="804" stroke="${P.suPieno}" stroke-width="2"/>`); }
  titoloCover(S, 'Quanto può durare', 'un capitale');
}
