// Renders the covers (vertical 1440x2560 and square 1440x1440) into out/. Serves the folder itself on a free local port.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise((res) => srv.listen(0, '127.0.0.1', res));
  const port = srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 2700 } });
  p.on('pageerror', (e) => console.log('pageerror:', String(e)));
  for (const [f, name] of [['v', 'portada-vertical-1440x2560.png'], ['s', 'portada-cuadrada-1440x1440.png']]) {
    await p.goto(`http://127.0.0.1:${port}/cover.html?f=${f}`); await p.waitForFunction('window.DONE === true', null, { timeout: 30000 });
    const data = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
    fs.writeFileSync(path.join(ROOT, 'out', name), Buffer.from(data.split(',')[1], 'base64'));
  }
  await b.close(); srv.close();
})();
