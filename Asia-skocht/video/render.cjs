// Renders all frames of stage.html in parallel workers.
// node video/render.cjs <framesDir> [fps=30] [workers=4]
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const [dir, fpsArg, wArg] = process.argv.slice(2);
const FPS = +(fpsArg || 30), W = +(wArg || 4), DURATION = 30, TOTAL = DURATION * FPS;
fs.mkdirSync(dir, { recursive: true });
async function worker(k) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('ERR', k, e.message));
  await p.goto('http://127.0.0.1:4330/video/stage.html');
  await p.waitForFunction(() => window.__ready, null, { timeout: 120000 });
  for (let f = k; f < TOTAL; f += W) {
    const file = `${dir}/f${String(f).padStart(4, '0')}.jpg`;
    if (fs.existsSync(file)) continue;
    await p.evaluate((t) => window.renderFrame(t), f / FPS);
    await p.screenshot({ path: file, type: 'jpeg', quality: 95 });
    if (f % 60 === k) console.log('frame', f);
  }
  await b.close();
}
(async () => { const s = Date.now(); await Promise.all([...Array(W).keys()].map(worker)); console.log('done', ((Date.now() - s) / 1000).toFixed(0), 's'); })();
