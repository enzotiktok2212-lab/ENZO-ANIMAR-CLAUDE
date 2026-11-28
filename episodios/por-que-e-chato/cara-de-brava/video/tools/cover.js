const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 2700 } });
  for (const [f, name] of [['v', 'portada-vertical-1440x2560.png'], ['s', 'portada-cuadrada-1440x1440.png']]) {
    await p.goto(`http://127.0.0.1:${process.argv[2]}/cover.html?f=${f}`); await p.waitForFunction('window.DONE === true', null, { timeout: 30000 });
    const data = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
    require('fs').writeFileSync('out/' + name, Buffer.from(data.split(',')[1], 'base64'));
  }
  await b.close();
})();
