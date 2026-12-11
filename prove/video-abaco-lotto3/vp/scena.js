// Video P · Una cifra sola non basta (P3.7). t = secondi della voce.
// Dati: Shiller (jamesplease/stock-market-data, realTotalReturnPrice, gen 1871–giu 2023): 100 al mese per 240 mesi,
// 1.590 finestre mensili. Campo = minimo e massimo del valore a ogni mese tra tutte le finestre; riga = 7% l'anno ipotetico.
// Quadrati alla scala del brand (140.000 € = 360 px): versati, peggiore, 7%, migliore.
import { P, add, rect, poly, linea, scritta, rev, mov, usc, ph, lerp, lato } from '/prove/video-abaco-lotto3/lib/abaco.js';
export const DUR = 50.3;
const FINE = 49.3;

const CAMPO = [[0,0,0,0],[6,419,615,920],[12,698,1258,2023],[18,928,1922,3169],[24,1132,2616,3965],[30,1314,3339,5109],[36,1475,4075,6714],[42,1651,4817,8546],[48,1869,5590,10420],[54,2120,6382,12562],[60,2414,7240,14922],[66,2765,8103,17628],[72,3156,8998,20568],[78,3591,9926,23499],[84,4058,10863,26339],[90,4569,11846,29472],[96,5164,12824,33429],[102,5814,13836,37868],[108,6527,14876,42449],[114,7090,15972,46972],[120,7476,16979,50860],[126,7853,18019,54533],[132,8230,19227,58604],[138,8663,20450,62656],[144,9154,21747,66646],[150,9721,23099,69820],[156,10355,24250,72566],[162,10979,25747,75318],[168,11558,27428,78035],[174,12215,29073,81165],[180,12777,30614,84602],[186,13229,32234,87875],[192,13718,34197,91148],[198,14303,36025,94376],[204,14965,38162,97326],[210,15634,40070,100280],[216,16215,42125,103366],[222,16762,44311,107320],[228,17317,46472,113397],[234,17878,48695,120355],[240,18492,51210,127225]];   // [mese, minimo, mediana, massimo]
const f7 = k => { let s = 0; for (let j = 0; j < k; j++) s += 100 * Math.pow(1.07, (k - j) / 12); return s; };
const X0 = 84, X1 = 924, Y0 = 1240, KY = 780 / 130000;
const xm = m => X0 + m / 240 * (X1 - X0), yv = v => Y0 - v * KY;
const vuoto = (x, y, s, w, c) => add(`<rect x="${(x + w / 2).toFixed(2)}" y="${(y + w / 2).toFixed(2)}" width="${(s - w).toFixed(2)}" height="${(s - w).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`);
const tratto = (pts, w, c) => add(`<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`);

const S24 = lato(24000), S185 = lato(18492), S51 = lato(51041), S127 = lato(127225);

export function scena(t) {
  // —— aggancio: 100 € al mese per 20 anni, 24.000 € versati (venti strisce, una per anno) ——
  { const q = usc(ph(t, 12.7, 13.1)), BY = 1100;
    for (let a = 0; a < 20; a++) { const k = rev(ph(t, 1.6 + a * 0.05, 2.1 + a * 0.05)) * (1 - q);
      if (k > 0) rect(X0 + a * S24 / 20, BY - S24 * k, S24 / 20 + 0.3, S24 * k, P.protagonista); }
    const k2 = rev(ph(t, 4.84, 5.4)) * (1 - q); if (k2 > 0) vuoto(X0 + S24 + 60, BY - S51 * k2, S51 * k2, 2, P.crema);
  }
  scritta(t, 0.08, 84, 340, 28, 600, '100 € AL MESE · 20 ANNI', { out: 12.7 });
  scritta(t, 2.76, 84, 560, 120, 800, '24.000 €', { out: 12.7 });
  scritta(t, 4.0, 84, 1156, 22, 600, 'VERSATI', { out: 12.7 });
  scritta(t, 4.84, X0 + S24 + 60, 1156, 22, 600, 'QUANTO AVRAI?', { out: 12.7 });
  scritta(t, 6.32, 84, 384, 22, 600, 'UNA CIFRA SOLA NON PUÒ DIRTELO', { out: 12.7 });

  // —— il calcolo comune: 7% l'anno, ipotetico, oltre l'inflazione ——
  const gq = [43.2, 43.8];
  linea(t, 13.0, 13.8, X0, Y0, X1, Y0, 2, P.crema, ...gq);
  for (const [m, l] of [[0, '0'], [120, '10 ANNI'], [240, '20 ANNI']]) {
    linea(t, 13.4, 13.8, xm(m), Y0, xm(m), Y0 + 14, 2, P.crema, 34.0, 34.3);
    scritta(t, 13.6, xm(m), Y0 + 44, 22, 600, l, { out: 34.0, anchor: m === 0 ? 'start' : m === 240 ? 'end' : 'middle' });
  }
  linea(t, 13.6, 14.6, X0, Y0, X1, yv(24000), 2, P.griglia, ...gq);              // versati
  scritta(t, 12.96, 84, 340, 28, 600, 'IL CALCOLO PIÙ COMUNE', { out: 24.7 });
  scritta(t, 16.48, 84, 384, 22, 600, '7% L’ANNO · IPOTETICO · OLTRE L’INFLAZIONE', { out: 24.7 });
  { const k = mov(ph(t, 16.48, 19.2)), q = mov(ph(t, ...gq)); if (k > 0 && q < 1) {
      const pts = []; for (let m = 0; m <= 240 * k + 0.001; m += 6) pts.push([xm(m), yv(f7(m))]);
      const p0 = Math.floor(pts.length * q); tratto(pts.slice(p0), 5, P.crema); } }
  scritta(t, 20.36, 84, 560, 110, 800, 'circa 51.000 €', { out: 24.7 });

  // —— la svolta: 1.590 percorsi veri di vent'anni (la sola mossa forte: il campo si apre attorno alla riga) ——
  scritta(t, 24.8, 84, 340, 28, 600, 'BORSA USA · DAL 1871', { out: 43.2 });
  scritta(t, 28.48, 84, 560, 90, 800, '1.590 percorsi', { out: 38.4 });
  { const k = mov(ph(t, 28.6, 30.6)), q = usc(ph(t, ...gq)); if (k > 0 && q < 1) {
      const top = CAMPO.map(([m, lo, md, hi]) => [xm(m), yv(lerp(f7(m), hi, k))]);
      const bot = CAMPO.map(([m, lo, md, hi]) => [xm(m), yv(lerp(f7(m), lo, k))]).reverse();
      const sq = 1 - q; poly([...top, ...bot].map(([x, y]) => [x, Y0 - (Y0 - y) * sq]), P.campo);
      const pts = []; for (let m = 0; m <= 240; m += 6) pts.push([xm(m), Y0 - (Y0 - yv(f7(m))) * sq]); tratto(pts, 5, P.crema); } }
  scritta(t, 32.28, X1, 452, 40, 500, '127.000 €', { out: 43.2, anchor: 'end' });
  scritta(t, 31.4, X1, 400, 22, 600, 'IL MIGLIORE', { out: 43.2, anchor: 'end' });
  scritta(t, 35.08, X1, 1306, 40, 500, '18.500 €', { out: 43.2, anchor: 'end' });
  scritta(t, 34.36, 84, 1300, 22, 600, 'IL PEGGIORE', { out: 37.0 });
  { const k = rev(ph(t, 37.0, 37.5)) * (1 - usc(ph(t, ...gq))); rect(X1 - 14, yv(24000), 14, (yv(18492) - yv(24000)) * k, P.manca); }
  scritta(t, 37.1, 84, 1300, 22, 600, 'IL PEGGIORE · MENO DEI VERSATI', { out: 43.2 });
  scritta(t, 40.72, 84, 560, 90, 800, 'metà dei casi', { out: 43.2 });
  scritta(t, 42.16, 84, 620, 26, 600, 'SOTTO LA RIGA', { out: 43.2 });

  // —— ritorno alla scala dell'inizio: i versati, il peggiore, la riga, il migliore ——
  const BY = 1180, xA = 84, xB = xA + S24 + 60, xC = xB + S51 + 60;
  { const k = rev(ph(t, 43.9, 44.6)), q = usc(ph(t, FINE, FINE + 0.5)), s = k * (1 - q); if (s > 0) {
      const kb = mov(ph(t, 46.56, 47.4));
      vuoto(xA, BY - S24 * s, S24 * s, 2, P.crema);
      rect(xA, BY - S185 * s, S185 * s, S185 * s, P.protagonista);
      if (kb > 0) { rect(xA, BY - S24 * s, S24 * s, (S24 - S185) * s * kb, P.manca); rect(xA + S185 * s, BY - S185 * s, (S24 - S185) * s * kb, S185 * s, P.manca); }
      vuoto(xB, BY - S51 * s, S51 * s, 2, P.crema);
      vuoto(xC, BY - S127 * s, S127 * s, 2, P.crema); } }
  scritta(t, 44.0, xA, BY + 44, 22, 600, 'PEGGIORE', { out: FINE });
  scritta(t, 44.0, xA, BY + 90, 34, 500, '18.500 €', { out: FINE });
  scritta(t, 44.15, xB, BY + 44, 22, 600, 'RIGA 7%', { out: FINE });
  scritta(t, 44.15, xB, BY + 90, 34, 500, '51.000 €', { out: FINE });
  scritta(t, 44.3, xC, BY + 44, 22, 600, 'MIGLIORE', { out: FINE });
  scritta(t, 44.3, xC, BY + 90, 34, 500, '127.000 €', { out: FINE });
  scritta(t, 43.28, 84, 340, 28, 600, 'UN PIANO NON PARTE DA QUANTO AVRAI', { out: FINE });
  scritta(t, 45.76, 84, 384, 22, 600, 'PARTE DA QUANTO TI BASTA NEL CASO PEGGIORE', { out: FINE });
}
