// Cover lotto 13: figura conclusiva (ultimo fotogramma della scena, senza scritte) → PNG con fondo; il titolo lo aggiunge cover.py
import { chromium } from 'playwright-core';
import { spawn } from 'child_process';
const out = process.argv[2] || '/tmp';
const srv = spawn('npx', ['http-server', '-p', '8794', '-s', '.'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 2500));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const v of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  await p.goto(`http://localhost:8794/prove/lotto14/video/index.html?v=${v}`); await p.waitForFunction('window.READY');
  await p.evaluate(() => { window.render(window.DUR - 0.04); document.querySelectorAll('text, clipPath').forEach(e => e.remove()); });
  await p.screenshot({ path: `${out}/figura${v}.png` });
}
await b.close(); srv.kill();
