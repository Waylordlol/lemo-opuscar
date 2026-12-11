// Video 2 · Un conto non è un piano (BCE HFCS 2021)
import {P, Scena, io, rev, mov, usc, ph, lerp, lato, titoloCover} from './lib.js';
export const DURATA = 46.8;

const BX0 = 170, BX1 = 830, BY0 = 650, BY1 = 1310, MX = 500, MY = 980; // il saldo: un solo contenitore
const T0 = 170 * 170 / 2, A0 = 170 * 170, R0 = 250 * 110; // aree iniziali (triangolo, auto, pensione)
const PERSA_AUTO = 16800, PERSA_PENS = 9900;

function compiti(S, t) {
  if (t < 14.9) return;
    const r = mov(ph(t, 35.4, 36.6)); // riordino: ogni euro al suo compito
  const g1 = mov(ph(t, 31.3, 32.1)) * (1 - r), g2 = mov(ph(t, 32.7, 33.5)) * (1 - r);
  // quotidiano: cerchio (si muove ogni mese)
  const kc = rev(ph(t, 14.9, 15.6));
  const ccx = lerp(300, 335, r), ccy = lerp(790, 815, r);
  S.disco(ccx, ccy, 85 * kc, P.secondario);
  // emergenza: triangolo (imprevisto), cresce prendendo l'area degli altri
  const kt = rev(ph(t, 16.3, 17.0));
  const L = Math.sqrt(2 * (T0 + PERSA_AUTO * g1 + PERSA_PENS * g2)) * kt;
  const tx = lerp(BX1 - 5, 750, r), ty = lerp(BY0 + 5, 730, r);
  if (L > 0) S.tri([[tx, ty], [tx - L, ty], [tx, ty + L]], P.perno);
  // spese previste: quadrato (pesa, resta)
  const ka = rev(ph(t, 18.1, 18.8));
  const la = Math.sqrt(A0 - PERSA_AUTO * g1) * ka;
  const ax = lerp(210, 250, r), ay = lerp(1000, 1060, r);
  S.rect(ax, ay, la, la, P.protagonista);
  // lungo termine: campo, una sola grande area
  const kp = rev(ph(t, 20.6, 21.3));
  const pw = (R0 - PERSA_PENS * g2) / 110 * kp;
  const px = lerp(520, 540, r), py = lerp(1120, 1090, r);
  S.rect(px, py, pw, 110, P.campo);
  // etichette del contenitore unico
  S.testo(t, 15.0, 35.0, 300, 784, 18, 600, 'SPESA', {anchor: 'middle', fill: P.suPieno, ls: 3});
  S.testo(t, 15.0, 35.0, 300, 810, 18, 600, 'DEL MESE', {anchor: 'middle', fill: P.suPieno, ls: 3});
  S.testo(t, 16.4, 35.0, BX1 - 22, BY0 + 34, 18, 600, 'CALDAIA', {anchor: 'end', fill: P.suPieno, ls: 3});
  S.etichetta(t, 18.2, 35.0, 210, 988, 'Auto tra 3 anni', {size: 20, ls: 3});
  S.etichetta(t, 20.7, 35.0, 520, 1104, 'Pensione', {size: 20, ls: 3});
  // etichette del piano: il nome del compito arriva quando la voce lo dice
  S.testo(t, 37.15, null, 335, 822, 18, 600, 'QUOTIDIANO', {anchor: 'middle', fill: P.suPieno, ls: 3});
  S.etichetta(t, 38.1, null, 580, 940, 'Emergenza', {size: 20, ls: 3});
  S.etichetta(t, 39.1, null, 250, 1268, 'Spese previste', {size: 20, ls: 3});
  S.etichetta(t, 40.3, null, 540, 1238, 'Lungo termine', {size: 20, ls: 3});
}

export function scena(S, t) {
  S.griglia(t, 0.1, 6.3, [[84, 640, 924, 640], [84, 640, 84, 1300], [300, 640, 300, 1300]]);
  // ── aggancio: 9.000 € e il suo quadrato in scala (140.000 € = 360 px)
  S.numero(t, 0.0, 4.6, 84, 530, '9.000 €');
  S.etichetta(t, 1.3, 9.2, 84, 330, 'Deposito tipico di una famiglia, area euro');
  const q = io(t, 0.25, 4.6, 0.8); const lq = lato(9000) * q.k * (1 - q.x);
  S.rect(84, 680 + (lato(9000) - lq), lq, lq, P.protagonista);
  S.etichetta(t, 0.9, 4.6, 84 + lato(9000) + 28, 680 + 30, '9.000 € in scala', {size: 20, ls: 3});
  // ── 99 famiglie su 100
  if (t >= 4.85 && t < 9.9) {
    const x = usc(ph(t, 9.3, 9.8));
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const k = rev(ph(t, 4.85 + r * 0.12 + c * 0.015, 5.35 + r * 0.12 + c * 0.015));
      const s = 50 * k * (1 - x); const X = 84 + c * 62 + (50 - s) / 2, Y = 660 + r * 62 + (50 - s) / 2;
      if (i < 99) S.rect(X, Y, s, s, P.protagonista); else if (s > 4) S.rectO(X, Y, s, s, P.inchiostro, 2);
    }
  }
  S.numero(t, 7.0, 9.25, 84, 530, '99 su 100');
  S.testo(t, 7.3, 9.25, 84, 600, 34, 300, 'famiglie hanno un deposito', {ls: 1});
  S.etichetta(t, 5.0, 9.25, 744, 690, '1 quadrato', {size: 20, ls: 3});
  S.etichetta(t, 5.1, 9.25, 744, 720, '= 1 famiglia', {size: 20, ls: 3});
  // ── il punto di vista, detto subito
  S.etichetta(t, 9.3, 13.5, 84, 330, 'Il punto');
  S.testo(t, 10.3, 13.5, 84, 470, 58, 500, 'Un conto che deve fare tutto', {ls: -1});
  S.testo(t, 12.2, 13.5, 84, 545, 58, 500, 'non fa bene niente.', {ls: -1});
  // ── guardaci dentro: il saldo come un solo contenitore (linee 5 px)
  S.linea(t, 13.6, null, BX0, BY0 + 2.5, BX1, BY0 + 2.5, 5, P.inchiostro, 0.7);
  S.linea(t, 13.7, null, BX1 - 2.5, BY0, BX1 - 2.5, BY1, 5, P.inchiostro, 0.7);
  S.linea(t, 13.8, null, BX1, BY1 - 2.5, BX0, BY1 - 2.5, 5, P.inchiostro, 0.7);
  S.linea(t, 13.9, null, BX0 + 2.5, BY1, BX0 + 2.5, BY0, 5, P.inchiostro, 0.7);
  S.etichetta(t, 13.7, 41.0, 84, 330, 'Un solo saldo');
  compiti(S, t);
  S.numero(t, 21.6, 25.4, 84, 530, '4 compiti', {size: 170});
  S.testo(t, 24.15, 25.4, 84, 600, 34, 300, 'un solo saldo', {ls: 1});
  S.testo(t, 29.4, 34.9, 84, 520, 58, 500, 'Arriva l’imprevisto.', {ls: -1});
  // ── un compito per ogni euro: il contenitore si divide
  S.linea(t, 35.0, null, MX, BY0 + 5, MX, BY1 - 5, 3, P.inchiostro, 0.8);
  S.linea(t, 35.1, null, BX0 + 5, MY, BX1 - 5, MY, 3, P.inchiostro, 0.8);
  // ── ritorno all'inizio: gli stessi 9.000 €
  S.numero(t, 42.1, null, 84, 530, '9.000 €');
  S.testo(t, 44.5, null, 84, 600, 34, 300, 'un piano', {ls: 1});
  // righe piccole: fonte e limiti
  S.testo(t, 0.5, 13.4, 84, 1338, 20, 300, 'BCE, HFCS 2021. Valore mediano tra chi ha un deposito.', {ls: 1});
  S.testo(t, 15.0, null, 84, 1338, 20, 300, 'Proporzioni dei compiti di esempio.', {ls: 1});
}

export function cover(S) {
  // il piano finale: un contenitore diviso in quattro compiti (scala 0,9, centrato)
  S.add(`<g transform="translate(${540 - 500 * 0.9} ${170 - 650 * 0.9}) scale(0.9)">`);
  S.rectO(BX0, BY0, BX1 - BX0, BY1 - BY0, P.inchiostro, 5);
  S.add(`<line x1="${MX}" y1="${BY0 + 5}" x2="${MX}" y2="${BY1 - 5}" stroke="${P.inchiostro}" stroke-width="3"/><line x1="${BX0 + 5}" y1="${MY}" x2="${BX1 - 5}" y2="${MY}" stroke="${P.inchiostro}" stroke-width="3"/>`);
  S.disco(335, 815, 85, P.secondario);
  S.tri([[750, 730], [580, 730], [750, 900]], P.perno);
  S.rect(250, 1060, 170, 170, P.protagonista);
  S.rect(540, 1090, 250, 110, P.campo);
  S.add(`</g>`);
  titoloCover(S, 'Un conto non', 'è un piano');
}
