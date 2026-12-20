// Controllo sovrapposizioni (15/12/2026, Gianluca): per ogni fotogramma campionato confronta gli ingombri delle scritte
// con quelli delle forme piccole che si muovono (poligoni, cerchi) e con le altre scritte. Uso:
//   node prove/test-comandi/sovrapposizioni.mjs <cartella della scena> [?v=1] [passo s]
import { chromium } from 'playwright-core';
import { spawn } from 'child_process';
const [dir, q = '?v=1', passo = '0.1'] = process.argv.slice(2);
const srv = spawn('npx', ['http-server', '-p', '8792', '-s', '.'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 2500));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(`http://localhost:8792/${dir}/index.html${q}`); await p.waitForFunction('window.READY');
const res = await p.evaluate(passo => {
  const out = [], D = window.DUR;
  const box = e => e.getBoundingClientRect();
  const inter = (a, c) => Math.max(0, Math.min(a.right, c.right) - Math.max(a.left, c.left)) * Math.max(0, Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top));
  for (let t = 0; t < D; t += passo) {
    window.render(t);
    const testi = [...document.querySelectorAll('text')].filter(e => e.getAttribute('y') < 1400) // fuori i sottotitoli
      .map(e => { // ingombro reale: la parte visibile dentro la fessura (clipPath) e senza l'interlinea della font
        const r = box(e), fs = +e.getAttribute('font-size'), cp = e.getAttribute('clip-path');
        let top = Math.max(r.top, +e.getAttribute('y') - fs * 0.76), bottom = Math.min(r.bottom, +e.getAttribute('y') + fs * 0.22);
        if (cp) { const c = document.querySelector(cp.slice(4, -1) + ' rect'); top = Math.max(top, +c.getAttribute('y')); bottom = Math.min(bottom, +c.getAttribute('y') + +c.getAttribute('height')); }
        return { s: e.textContent, r: { left: r.left, right: r.right, top, bottom, width: bottom > top ? r.width : 0 } };
      }).filter(x => x.r.width > 1);
    const forme = [...document.querySelectorAll('polygon, circle')].map(e => ({ s: e.tagName, r: box(e) })).filter(x => x.r.width > 1);
    for (const a of testi) {
      for (const f of forme) if (inter(a.r, f.r) > 4) out.push(`${t.toFixed(1)} s · «${a.s}» × ${f.s}`);
      for (const c of testi) if (a !== c && a.s < c.s && inter(a.r, c.r) > 4) out.push(`${t.toFixed(1)} s · «${a.s}» × «${c.s}»`);
    }
  }
  return out;
}, Number(passo));
await b.close(); srv.kill();
console.log(res.length ? res.join('\n') : 'nessuna sovrapposizione');
