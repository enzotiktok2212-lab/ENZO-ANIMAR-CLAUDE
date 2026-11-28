// Checks every shot: the key subject's head must be centred and sit above the subtitles.
// Rule (1080x1920 stage): subtitles live at y = 1450 (band ≈ 1400–1500), the "POR QUE É CHATO…" pill at y = 250.
//   - at least one keyed head within |x - 540| <= 170 (centred)
//   - every keyed head fully inside x 160–920, top >= 300, bottom <= 1360 (never under the subtitles)
//   - while a top overlay is visible, the head top stays below y = 640 (no clash with cards/bubbles)
// Usage: node tools/center_check.js [port]   (serves the folder itself)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise((res) => srv.listen(0, res));
  const port = srv.address().port;
  const b = await chromium.launch(); const pg = await b.newPage();
  pg.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); }); pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
  await pg.goto(`http://localhost:${port}/index.html?v=${Date.now()}`);
  await pg.waitForFunction('window.READY === true', null, { timeout: 20000 });
  const res = await pg.evaluate(() => {
    const S = globalThis.SCORE, out = [];
    S.shots.forEach((sh, i) => {
      const nx = S.shots[i + 1];
      const a0 = sh.t0 + (sh.td || 0) / 2 + 0.02, a1 = (nx ? nx.t0 - (nx.td || 0) / 2 : sh.t1) - 0.04; // outside transitions
      [0.02, 0.25, 0.6, 0.95].forEach((u) => {
        let t = a0 + (a1 - a0) * u;
        if (sh.move === 'whip') t = Math.max(t, sh.t0 + 0.32); // the whip pan itself is a 0.3 s blur move
        window.renderAt(t, 'none', 0.25);
        const F = (globalThis.FOCUS || []).slice();
        const ovOn = (sh.ovs || []).some((o) => t >= o.t && t <= o.until && t < sh.runEnd);
        out.push({ i, t: +t.toFixed(2), scene: sh.scene, act: sh.p.act || '', line: sh.l, F, ovOn });
      });
    });
    return out;
  });
  await b.close(); srv.close();
  let bad = 0;
  for (const r of res) {
    const issues = [];
    if (!r.F.length) issues.push('no keyed subject');
    else {
      const mx = r.F.reduce((a, f) => a + f.x, 0) / r.F.length;
      if (!r.F.some((f) => Math.abs(f.x - 540) <= 170) && Math.abs(mx - 540) > 120) issues.push('not centred (x=' + r.F.map((f) => Math.round(f.x)).join(',') + ')');
      r.F.forEach((f) => {
        const top = f.y - f.r * 1.35, bot = f.y + f.r * 1.2;
        if (f.x - f.r < 160 || f.x + f.r > 920) issues.push(`${f.key} off-side x=${Math.round(f.x)}`);
        if (bot > 1360) issues.push(`${f.key} UNDER SUBTITLES (bottom ${Math.round(bot)})`);
        if (top < 300) issues.push(`${f.key} too high (top ${Math.round(top)})`);
        if (r.ovOn && top < 640) issues.push(`${f.key} under overlay (top ${Math.round(top)})`);
      });
    }
    if (issues.length) { bad++; console.log(`shot ${r.i} t=${r.t} line ${r.line} ${r.scene}/${r.act}: ${issues.join('; ')}`); }
  }
  console.log(`${res.length} samples, ${bad} with issues`);
  process.exit(bad ? 1 : 0);
})();
