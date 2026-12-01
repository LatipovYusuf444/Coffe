// Renders selected timestamps to PNG for review: node video/preview.cjs <outDir> t1 t2 ...
const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()));
  await p.goto('http://127.0.0.1:4330/video/stage.html');
  await p.waitForFunction(() => window.__ready, null, { timeout: 120000 });
  for (const t of ts) {
    const s = Date.now();
    await p.evaluate((t) => window.renderFrame(+t), t);
    await p.screenshot({ path: `${out}/t${t}.jpg`, type: 'jpeg', quality: 85 });
    console.log(t, Date.now() - s, 'ms');
  }
  await b.close();
})();
