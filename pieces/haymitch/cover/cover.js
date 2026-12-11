const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + process.argv[2]); await p.waitForFunction(() => window.TIMELINE); await p.evaluate(() => document.fonts.ready);
  const url = await p.evaluate(() => {
    const cv = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }), off = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 });
    ctx = off.getContext('2d'); TT = 79.35; F = Math.round(TT * FPS); DEFER = null; KR_LIGHT = null;
    // the world: Haymitch at the edge of the arena at dusk, the axe hitting the invisible wall
    ctx.save(); ctx.translate(540, 1150); ctx.scale(1.12, 1.12); ctx.translate(-540, -1150);
    edgeWorld(600, 1340, 'night', 'cov'); krGlow(560, 1250, 700, 'rgba(255,170,90,0.18)');
    krDome(820, 1340, 900, 430, 0.12);
    krFieldHit(820, 1040, 0.5, 1100, 'cov'); krFieldHit(820, 1040, 0.22, 700, 'cov2');
    for (let k = 6; k >= 1; k--) { ctx.globalAlpha = 0.1; axeShape(820 - k * 34, 1040 + k * 6, 1.25, 0.7 - k * 0.25, KR.cyan); } ctx.globalAlpha = 1;
    axeShape(820, 1040, 1.25, 0.7, KR.cyan);
    krStar(850, 1010, 70, '#ffffff');
    hay(500, 1340, 400, { pose: { lean: -0.12, armL: 0.5, armR: -0.9, elR: 0.4, legL: 0.15, legR: -0.25, kneeR: 0.3, head: -0.15 } });
    krMotes('cov', 70, 'rgba(255,240,220,0.8)');
    ctx.restore();
    // grade + bloom
    const c = cv.getContext('2d'); c.filter = 'contrast(1.1) saturate(1.15)'; c.drawImage(off, 0, 0); c.filter = 'none';
    const sm = Object.assign(document.createElement('canvas'), { width: 270, height: 480 }), s2 = sm.getContext('2d');
    s2.filter = 'brightness(0.75) contrast(2.4) blur(7px)'; s2.drawImage(cv, 0, 0, 270, 480);
    c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.45; c.drawImage(sm, 0, 0, 1080, 1920); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    ctx = c; krPost();
    // darken the top for the title
    const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 900);
    // title
    krText('HAYMITCH · 50. HUNGERSPIELE', 540, 330, 30, '#d5dae4', { font: KR_MONO, weight: 700, ls: 5 });
    krText('DIE ARENA', 540, 470, 132, KR.white, { stroke: 14, blur: 24 });
    krText('HATTE EINE', 540, 600, 132, KR.white, { stroke: 14, blur: 24 });
    krGlow(540, 700, 380, 'rgba(95,227,255,0.45)');
    krText('WAND', 540, 790, 220, KR.cyan, { stroke: 16, blur: 30 });
    krTag('SO GEWANN HAYMITCH', 540, 1480, KR.amber, 1, 40);
    return cv.toDataURL('image/png');
  });
  require('fs').writeFileSync(process.argv[3], Buffer.from(url.split(',')[1], 'base64')); await b.close();
})();
