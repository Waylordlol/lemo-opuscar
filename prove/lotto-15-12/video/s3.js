// 3 · BREVE · I4.3 · E se smettessi di risparmiare a quarant'anni? Rubrica «E se…?», struttura B (risultato in apertura).
// Leva: orizzonte. Domanda unica: conta di più quanto versi o quando cominci? Scheda D-I4.3-001 [C]: 200 € al mese
// dai 25 ai 40 anni (36.000 € versati) → 130.870 € a 65 anni; dai 40 ai 65 (60.000 €) → 102.103 € (4% annuo ipotetico;
// sotto il 3% vince chi versa di più: in caption).
// Scala del brand: 140.000 € = quadrato di 360 px: 36.000 € = 183 px, 60.000 € = 236 px, 130.870 € = 348 px, 102.103 € = 307 px.
// Colori: verde pieno = versato, campo = crescita. Movimento: i contorni dei due risultati si tracciano subito (B), poi
// dentro crescono i versati con la voce, poi la crescita riempie i quadrati (mossa forte: il primo); la figura si
// risolve con una linea sotto ogni quadrato lunga quanto gli anni in cui i soldi hanno lavorato. Mai fermo.
import { P, rect, scritta, rev, mov, ph, lerp, linea, lato } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, k, dur, apri, chiudi, voce, traccia, bordo } from './lib9.js';
export const DUR = dur(26.08, 1.2);
const B = 1250;
const A = { x: X, v: lato(36000), f: lato(130870) }, C = { x: 540, v: lato(60000), f: lato(102103) };
const PX = A.f / 40;                                       // anni di lavoro dei soldi: 40 anni = lato del primo quadrato
export function scena(t) {
  titolo(t, 'RISPARMIARE · TEMPO', 1e9);
  etichetta(t, 0.08, 'DAI 25 AI 40 ANNI, POI STOP', 5.36);
  numero(t, 1.08, '200 € al mese', 8.0);
  etichetta(t, 5.36, 'A 65 ANNI PUÒ AVERE PIÙ DI CHI VERSA', 10.08);
  numero(t, 8.0, 'dai 40 ai 65 anni', 11.12);
  etichetta(t, 10.08, 'VERSATI IN TUTTO', 14.56);
  numero(t, 11.12, '36.000 €', 13.4);
  numero(t, 13.4, '60.000 €', 15.72);
  etichetta(t, 14.56, 'MA CON UN RENDIMENTO IPOTETICO', 17.12);
  numero(t, 15.72, "4% l'anno", 18.4);
  etichetta(t, 17.12, 'A 65 ANNI IL PRIMO ARRIVA A', 19.96);
  numero(t, 18.4, 'circa 130.000 €', 20.72);
  etichetta(t, 19.96, 'IL SECONDO A', 22.24);
  numero(t, 20.72, 'poco più di 100.000 €', 22.24, 130);
  etichetta(t, 22.24, 'I SOLDI VERSATI PRESTO', 23.6);
  etichetta(t, 23.6, 'HANNO AVUTO PIÙ ANNI PER CRESCERE', 1e9);
  numero(t, 24.24, '40 anni contro 25', 1e9, 120);

  apri(t, 456, 1050, { a: 26.08, b: DUR - 0.25, max: 0.05 });
  for (const [Q, lab, a0, b0, va, vb, fa, fb] of [
    [A, 'DAI 25 AI 40', 0.4, 4.16, 11.12, 11.84, 18.0, 19.3],
    [C, 'DAI 40 AI 65', 8.0, 9.6, 13.4, 14.48, 20.6, 21.7]]) {
    // il risultato a 65 anni: contorno tracciato in apertura (B), poi la crescita lo riempie
    const kf = mov(ph(t, fa, fb));
    if (kf > 0) { const s = lerp(Q.v, Q.f, kf); rect(Q.x, B - s, s, s, P.campo); }
    const kv = rev(voce(t, va, vb));
    if (kv > 0) rect(Q.x, B - Q.v * kv, Q.v * kv, Q.v * kv, P.protagonista);
    traccia(t, a0, b0, Q.x, B - Q.f, Q.f, Q.f, 3, P.crema);
    if (t > b0) bordo(Q.x, B - Q.f, Q.f, 3, P.crema);
    scritta(t, a0, Q.x, B - Q.f - 22, 22, 600, lab, { di: 0.3 });
  }
  scritta(t, 11.6, A.x + 12, B - 14, 22, 600, 'VERSATO', { di: 0.3, fill: P.suPieno, out: 22.0 });
  scritta(t, 18.6, A.x + 12, B - A.f + 36, 22, 600, 'CRESCITA', { di: 0.3, fill: P.suPieno, out: 22.0 });
  // —— la figura si risolve: sotto ogni quadrato, gli anni in cui i soldi hanno lavorato (primo versamento → 65) ——
  linea(t, 22.6, 24.0, A.x, B + 18, A.x + 40 * PX, B + 18, 5, P.perno);
  linea(t, 22.9, 24.3, C.x, B + 18, C.x + 25 * PX, B + 18, 5, P.perno);
  scritta(t, 24.0, A.x, B + 62, 22, 600, '40 ANNI', { di: 0.3 });
  scritta(t, 24.3, C.x, B + 62, 22, 600, '25 ANNI', { di: 0.3 });
  chiudi();
}
