// Video 1 · Il tempo cambia il rischio (Shiller, finestre mensili 1871–2023)
import {P, Scena, io, rev, mov, usc, ph, lerp, titoloCover} from './lib.js';
export const DURATA = 42.6;

// Fascia del tempo (campo) e triangolo dell'attesa: area del triangolo proporzionale agli anni
const BAR_Y = 1220, BAR_H = 60;
const triLato = (anni) => 38 * Math.sqrt(anni);
// fila di 10 partenze
const ROW_Y = 760, CELL = 72, GAP = 12, BASE_Y = ROW_Y + CELL + 14, DROP = CELL + 30;
const cx = (i) => 84 + i * (CELL + GAP);
// griglia delle partenze a 20 anni: 1.590 finestre (gen 1871 → giu 2003), in ordine cronologico
const N20 = 1590, COLS = 58, PITCH = 14.4, CS = 11.6, GX = 84, GY = 636;
const PERDITA = (1901 - 1871) * 12 + 5; // giugno 1901 → giugno 1921

function fila(S, t, a, b, perse, cadI) {
  // riempimento della fila: (10 - perse) protagonisti, perse in «manca» che scendono sotto la linea dello zero
  if (t < a) return;
  const k = rev(ph(t, a, a + 0.7)), x = b == null ? 0 : usc(ph(t, b, b + 0.45));
  if (x >= 1) return;
  for (let i = 0; i < 10; i++) {
    const kk = rev(ph(t, a + i * 0.04, a + i * 0.04 + 0.5));
    const s = CELL * kk * (1 - x);
    const perso = i >= 10 - perse;
    const dy = perso ? DROP * mov(ph(t, cadI, cadI + 0.7)) : 0;
    const c = perso ? P.manca : P.protagonista;
    S.rect(cx(i) + (CELL - s) / 2, ROW_Y + dy + (CELL - s) / 2, s, s, c);
  }
}

export function scena(S, t) {
  // griglia di costruzione: si traccia all'inizio e si ritira
  S.griglia(t, 0.1, 10.6, [[84, 640, 924, 640], [84, 1160, 924, 1160], [84, 640, 84, 1340], [504, 640, 504, 1340], [924, 640, 924, 1340]]);
  // fascia del tempo (campo, una sola grande area)
  const fb = mov(ph(t, 0.4, 1.4));
  S.rect(84, BAR_Y, 840 * fb, BAR_H, P.campo);
  // triangolo = tempo dell'attesa (perno). Compare a «una cosa sola», cresce con l'attesa
  const g1 = rev(ph(t, 6.5, 7.3));
  const g10 = mov(ph(t, 22.0, 23.0)), g20 = mov(ph(t, 26.3, 27.4));
  let L = triLato(1) * g1;
  L = lerp(L, triLato(10), g10); L = lerp(L, triLato(20), g20);
  if (L > 0) S.tri([[84, BAR_Y], [84 + L, BAR_Y], [84, BAR_Y - L]], P.perno);
  S.etichetta(t, 16.3, 21.8, 84 + triLato(1) + 24, BAR_Y - 14, '1 anno di attesa');
  S.etichetta(t, 23.3, 26.0, 84 + triLato(10) + 24, BAR_Y - 14, '10 anni di attesa');
  S.etichetta(t, 26.3, 35.2, 84 + triLato(20) + 24, BAR_Y - 14, '20 anni di attesa');
  S.etichetta(t, 35.6, null, 84 + triLato(20) + 24, BAR_Y - 14, 'orizzonte temporale');
  S.testo(t, 1.0, null, 900, BAR_Y + 42, 22, 600, 'TEMPO', {anchor: 'end', fill: P.suPieno, ls: 4});

  // ── aggancio: 150 anni
  S.etichetta(t, 0.0, 11.2, 84, 330, 'Borsa americana, al netto dell’inflazione');
  S.numero(t, 0.05, 5.45, 84, 530, '150 anni');
  S.testo(t, 0.3, 5.45, 84, 600, 34, 300, 'quante volte chi l’ha tenuta ha perso?', {ls: 1});
  S.testo(t, 6.0, 11.2, 84, 500, 64, 500, 'Dipende da una cosa sola.', {ls: -1});

  // ── 1 anno: fila di 10 partenze
  S.etichetta(t, 11.6, 25.9, 84, 330, 'Una partenza ogni mese dal 1871');
  // caselle vuote (costruzione) e linea dello zero
  for (let i = 0; i < 10; i++) S.linea(t, 11.7 + i * 0.05, 25.9, cx(i), ROW_Y + CELL, cx(i) + CELL, ROW_Y + CELL, 2, P.inchiostro, 0.5);
  S.linea(t, 12.4, 25.9, 84, BASE_Y, 924, BASE_Y, 5, P.inchiostro, 0.9);
  S.testo(t, 12.6, 25.9, 924, BASE_Y + 42, 22, 600, 'SOTTO = IN PERDITA', {anchor: 'end', ls: 4});
  fila(S, t, 19.1, 21.8, 3, 20.85);
  S.numero(t, 19.45, 21.8, 84, 530, '3 su 10');
  S.testo(t, 19.7, 21.8, 84, 600, 34, 300, 'dopo 1 anno, sotto', {ls: 1});
  fila(S, t, 24.25, 25.95, 1, 25.15);
  S.numero(t, 24.6, 25.95, 84, 530, '1 su 10');
  S.testo(t, 24.8, 25.95, 84, 600, 34, 300, 'dopo 10 anni, sotto', {ls: 1});

  // ── svolta: 20 anni, oltre 1.500 partenze, una sola sotto (mossa forte: la griglia delle partenze)
  if (t >= 28.0) {
    const x = usc(ph(t, 37.7, 38.3));
    for (let i = 0; i < N20; i++) {
      const r = Math.floor(i / COLS), c = i % COLS;
      const a = 28.0 + (r * 0.045) + c * 0.004;
      const k = rev(ph(t, a, a + 0.45));
      const s = CS * k * (1 - x);
      if (s <= 0.2) continue;
      const X = GX + c * PITCH + (CS - s) / 2, Y = GY + r * PITCH + (CS - s) / 2;
      S.rect(X, Y, s, s, i === PERDITA ? P.manca : P.protagonista);
    }
  }
  S.etichetta(t, 28.0, 37.7, 84, 330, 'Partenze, 20 anni di attesa');
  const pr = Math.floor(PERDITA / COLS), pc = PERDITA % COLS;
  const px = GX + pc * PITCH + CS / 2, py = GY + pr * PITCH;
  // cornice di costruzione intorno all'unica partenza finita sotto
  if (t >= 30.4 && t < 37.8) { const k = rev(ph(t, 30.4, 31.0)), x = usc(ph(t, 37.3, 37.75)); const m = 9 * k * (1 - x); if (m > 0.5) S.rectO(px - CS / 2 - m, py - m, CS + 2 * m, CS + 2 * m, P.inchiostro, 2); }
  S.numero(t, 30.3, 35.2, 84, 530, '1');
  S.testo(t, 30.45, 35.2, 220, 530, 40, 300, 'sola sotto, su oltre 1.500', {ls: 1});
  S.linea(t, 30.6, 35.1, px, 556, px, py - 10, 2, P.inchiostro, 0.5);
  // nome tecnico per ultimo
  S.testo(t, 35.5, null, 84, 520, 76, 500, 'Orizzonte temporale', {ls: -2});
  S.testo(t, 39.5, null, 84, 600, 38, 300, 'Chiediti quando ti servono.', {ls: 1});
  // limiti a schermo: riga piccola
  S.testo(t, 11.8, null, 84, 1332, 20, 300, 'Dati Shiller 1871–2023. È successo, non è una previsione.', {ls: 1});
}

export function cover(S) {
  const pitch = 13.4, cs = 10.8, cols = 58, gx = (1080 - cols * pitch) / 2 + (pitch - cs) / 2, gy = 250;
  for (let i = 0; i < N20; i++) { const r = Math.floor(i / cols), c = i % cols; S.rect(gx + c * pitch, gy + r * pitch, cs, cs, i === PERDITA ? P.manca : P.protagonista); }
  const r = Math.floor(PERDITA / cols), c = PERDITA % cols; S.rectO(gx + c * pitch - 8, gy + r * pitch - 8, cs + 16, cs + 16, P.inchiostro, 2);
  S.add(`<line x1="108" y1="${gy - 40}" x2="972" y2="${gy - 40}" stroke="${P.costruzione}" stroke-width="2"/>`);
  S.rect(108, 860, 864, 50, P.campo);
  const L = triLato(20); S.tri([[108, 860], [108 + L, 860], [108, 860 - L]], P.perno);
  titoloCover(S, 'La domanda giusta', 'prima di investire');
}
