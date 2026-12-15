// 4 · BREVE · I13.1 · L'oro è più tranquillo della borsa? Rubrica «Falsi miti», struttura B.
// Domanda unica: l'oro è stato più tranquillo della borsa? Scheda D-I13.1-001 (Damodaran 1972–2025): anni in perdita
// oro 19 su 54, borsa USA 11 su 54; anno peggiore oro −32,6% (1981), borsa −36,6% (2008).
// Forme (repertorio 15/12): un semicerchio per anno su tre linee per bene; sopra la linea gli anni in guadagno, sotto
// (rosa) quelli in perdita, nelle posizioni vere. Ogni semicerchio uguale = un anno (conteggio). Nell'anno peggiore il
// semicerchio cresce con l'area in scala della perdita (raggio 12·√|%|). Marcatori: disco sabbia (oro), quadrato verde (borsa).
import { P, scritta, rect, disc, mov, ph, lerp, seg } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, semi } from './lib9.js';
export const DUR = dur(23.04, 1.2);
const ORO = [48.8,73.0,66.1,-24.8,-4.1,22.6,37.0,126.5,15.2,-32.6,15.6,-16.8,-19.4,6.0,19.0,24.5,-15.3,-2.8,-3.1,-8.6,-5.7,17.7,-2.2,1.0,-4.6,-21.4,-0.8,0.9,-5.4,0.7,25.6,19.9,4.6,17.8,23.2,31.9,4.3,25.0,29.2,12.0,5.7,-27.6,0.1,-12.1,8.1,12.7,-0.9,19.1,24.2,-3.8,0.5,13.3,26.0,66.2];
const BOR = [18.8,-14.3,-25.9,37.0,23.8,-7.0,6.5,18.5,31.7,-4.7,20.4,22.3,6.1,31.2,18.5,5.8,16.5,31.5,-3.1,30.2,7.5,10.0,1.3,37.2,22.7,33.1,28.3,20.9,-9.0,-11.8,-22.0,28.4,10.7,4.8,15.6,5.5,-36.6,25.9,14.8,2.1,15.9,32.1,13.5,1.4,11.8,21.6,-4.2,31.2,18.0,28.5,-18.0,26.1,24.9,17.7];
const r0 = 19, step = 44, xs = X + 72;                 // 18 anni per linea
const BL = [{ R: ORO, y: 760, c: P.perno, t0: 0.08, t1: 2.4, peg: 9, tp: 13.44, te: 15.44 },
            { R: BOR, y: 1060, c: P.protagonista, t0: 8.48, t1: 11.92, peg: 36, tp: 15.52, te: 17.6 }];
function blocco(t, b, fine) {
  const ke = k(t, b.t0, 1e9, 0.4); if (ke <= 0) return;
  for (let row = 0; row < 3; row++) {
    const y = b.y + row * 86;
    seg(xs - 30, y, lerp(xs - 30, xs + 17 * step + 30, mov(ph(t, b.t0, b.t0 + 0.8))), y, 2, P.crema);
    for (let j = 0; j < 18; j++) {
      const i = row * 18 + j, p = b.R[i], kk = mov(ph(t, b.t0 + i * (b.t1 - b.t0) / 60, b.t0 + i * (b.t1 - b.t0) / 60 + 0.35));
      if (kk <= 0) continue;
      let rr = r0 * kk;
      if (i === b.peg) rr = lerp(rr, 12 * Math.sqrt(Math.abs(p)), mov(voce(t, b.tp, b.te)) * (1 - mov(ph(t, 18.2, 19.6))));
      else if (p >= 0) rr *= 1 - 0.35 * mov(ph(t, 12.3, 13.3)) * (1 - mov(ph(t, 18.2, 19.6)));
      semi(xs + j * step, y, rr, p >= 0, p >= 0 ? b.c : P.manca);
    }
  }
}
export function scena(t) {
  titolo(t, 'ORO E BORSA USA · DAL 1972 AL 2025', 1e9);
  etichetta(t, 0.08, "ANNI IN PERDITA DELL'ORO", 5.04);
  etichetta(t, 5.04, 'PREZZO LIBERO DAGLI ANNI SETTANTA', 8.48);
  numero(t, 0.08, '19 su 54', 11.0);
  etichetta(t, 8.48, 'ANNI IN PERDITA DELLA BORSA USA', 12.217);
  numero(t, 11.0, '11 su 54', 13.44);
  etichetta(t, 12.217, "L'ANNO PEGGIORE", 17.674);
  numero(t, 13.44, 'oro −33%', 15.52);
  numero(t, 15.52, 'borsa −37%', 17.674);
  etichetta(t, 17.674, 'SOTTO LA LINEA: GLI ANNI IN PERDITA', 1e9);
  scritta(t, 0.3, xs - 30, 692, 22, 600, 'ORO', { di: 0.3 });
  scritta(t, 8.7, xs - 30, 992, 22, 600, 'BORSA USA', { di: 0.3 });
  apri(t, 504, 980, { a: 17.674, b: DUR - 0.25, max: 0.05 });
  disc(X + 14, 760, 14 * k(t, 0.2), P.perno);
  const kq = 26 * k(t, 8.6); rect(X + 14 - kq / 2, 1060 - kq / 2, kq, kq, P.protagonista);
  BL.forEach(b => blocco(t, b));
  chiudi();
}
