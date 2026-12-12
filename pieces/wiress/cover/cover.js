// Cover for the Wiress short, in the layout of the channel's thumbnails: small label, a huge yellow name,
// a red banner with the hook, and the world below — here more detailed and with Wiress on her rock.
// usage: node cover.js <abs path to pieces/wiress/index.html> <out.png>
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + process.argv[2]); await p.waitForFunction(() => window.TIMELINE);
  const font = 'file://' + path.join(__dirname, 'Anton-Regular.ttf');
  await p.evaluate(async (font) => { const f = new FontFace('Anton', `url(${font})`); await f.load(); document.fonts.add(f); await document.fonts.ready; }, font);
  const url = await p.evaluate(() => {
    const cv = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }), off = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 });
    ctx = off.getContext('2d'); TT = 3.2; F = Math.round(TT * FPS); DEFER = []; KR_LIGHT = null;
    const HZ = 1560;
    const world = () => {
      // night-violet sky like the thumbnail, a pale moon low behind the spires
      const g = ctx.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#1c1a3c'); g.addColorStop(0.45, '#2c2758'); g.addColorStop(0.8, '#4b3f78'); g.addColorStop(1, '#6d5a92');
      ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, HZ + 200);
      krStars('cov', 160, 1300);
      krGlow(560, 1300, 700, 'rgba(200,190,255,0.35)'); ctx.fillStyle = '#efeaff'; ctx.beginPath(); ctx.arc(560, 1300, 70, 0, TAU); ctx.fill(); krLight(1000, 650, 'rgba(230,225,255,0.8)');
      // far ridge, then the crystal spires (lavender facets, bright tips)
      krFacets(krRidge(-200, 1300, HZ, 180, 'covr', 9), '#544a86', 'covr', { cell: 90, edges: false, lit: 0.25, dark: 0.2 });
      const SP = [[90, 300, 520, -10], [250, 220, 760, 15], [430, 170, 560, 0], [800, 240, 820, -20], [975, 200, 600, 10], [660, 130, 420, 5], [-20, 160, 380, 0], [1100, 170, 460, 0]];
      SP.forEach((q) => { q[2] *= 0.72; }); SP.sort((a, b) => a[2] - b[2]).forEach(([x, w, h, l], i) => {
        krFacets(krSpire(x, HZ, w, h, l), ['#7d70bb', '#9c90d6', '#6a5ea8'][i % 3], 'cs' + i, { cell: 60, lit: 0.45, dark: 0.35, glint: 2, vgrad: 0.25 });
      });
      for (const [x, w, h, l] of SP) krStar(x + l, HZ - h, h > 450 ? 60 : 40, 'rgba(255,255,255,0.95)');
      haze(HZ, 200, 'rgba(190,180,240,', 0.35);
      // the rock and Wiress, sitting at its tip, looking out
      ledge(-300, 640, 1440, 'covl', 30);
      wiress(585, 1440, 260, { ...krSit(TT), head: 0.12 }, { anchor: 'hip', color: '#0b0a16', rim: 'rgba(235,228,255,0.95)' });
    };
    world(); lake(HZ, world, 0.6);
    // a soft glow on her (rim light from the moon)
    krGlow(585, 1330, 260, 'rgba(220,210,255,0.25)');
    // grade + bloom
    const c = cv.getContext('2d'); c.filter = 'contrast(1.08) saturate(1.15)'; c.drawImage(off, 0, 0); c.filter = 'none';
    const sm = Object.assign(document.createElement('canvas'), { width: 270, height: 480 }), s2 = sm.getContext('2d');
    s2.filter = 'brightness(0.75) contrast(2.4) blur(7px)'; s2.drawImage(cv, 0, 0, 270, 480);
    c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.4; c.drawImage(sm, 0, 0, 1080, 1920); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    // keep the top dark and flat for the title
    const tg = c.createLinearGradient(0, 0, 0, 1050); tg.addColorStop(0, 'rgba(18,16,40,0.92)'); tg.addColorStop(0.75, 'rgba(18,16,40,0.55)'); tg.addColorStop(1, 'rgba(18,16,40,0)'); c.fillStyle = tg; c.fillRect(0, 0, 1080, 1050);
    // the title block (left aligned, like the channel's thumbnails)
    const X = 80;
    c.font = '700 34px ' + KR_MONO; c.fillStyle = '#ffffff'; if ('letterSpacing' in c) c.letterSpacing = '6px'; c.textAlign = 'left'; c.fillText('SIEGERIN AUS DISTRIKT 3', X, 300);
    if ('letterSpacing' in c) c.letterSpacing = '0px';
    c.save(); c.font = '400 330px Anton'; c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#f5c542'; c.fillText('WIRESS', X - 8, 640); c.restore();
    // red banner, two lines of black condensed type
    c.save(); c.translate(X, 690); c.rotate(-0.012);
    c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.font = '400 88px Anton'; c.fillStyle = '#e9483b'; c.fillRect(0, 0, Math.max(c.measureText('WIE SIE DIE 49.').width, c.measureText('HUNGERSPIELE GEWANN').width) + 56, 210); c.shadowColor = 'transparent';
    c.font = '400 88px Anton'; const bw = Math.max(c.measureText('WIE SIE DIE 49.').width, c.measureText('HUNGERSPIELE GEWANN').width) + 56; c.fillStyle = '#e9483b'; c.fillRect(0, 0, bw, 210); c.fillStyle = '#141018'; c.fillText('WIE SIE DIE 49.', 26, 96); c.fillText('HUNGERSPIELE GEWANN', 26, 190);
    c.restore();
    return cv.toDataURL('image/png');
  });
  require('fs').writeFileSync(process.argv[3], Buffer.from(url.split(',')[1], 'base64')); await b.close();
})();
