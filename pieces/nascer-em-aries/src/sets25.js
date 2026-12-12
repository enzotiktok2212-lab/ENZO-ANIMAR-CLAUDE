// =====================================================================
//  SETS 2.5D for "Nascer em Áries": every set is built in depth layers — a far layer (blurred, hazy, moving less
//  with the camera), the subject plane, and blurred foreground occluders (moving more) — with window light shafts,
//  floating dust and soft contact shadows.
// =====================================================================
// a pink ipê tree (far, soft)
function ipe25(x, y, s, c = '#ff9cc2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-14, 0], [-10, -120], [-40, -190], [-6, -150], [0, -220], [10, -150], [44, -196], [12, -118], [14, 0]]), '#7a5236', { bb: [-220, 0], shade: 5 });
  const blobs = []; for (const [dx, dy, r] of [[-90, -200, 70], [-20, -250, 85], [70, -210, 72], [0, -170, 70], [-60, -150, 55], [60, -150, 55]]) blobs.push(cbP.ell(dx, dy, r, r * 0.82));
  cbShape(cbP.multi(...blobs), c, { bb: [-330, -100], shade: 12, outer: true });
  ctx.save(); ctx.fillStyle = cbTone(c, 0.4); const R = RNG('ipe' + x); for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(R.r(-140, 140), R.r(-310, -120), R.r(4, 9), 0, TAU); ctx.fill(); } ctx.restore();
  ctx.restore();
}
// a potted plant (foreground occluder)
function plant25(x, y, s, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32 + Math.sin(lt * 1.5 + i) * 0.03; ctx.save(); ctx.rotate(a + Math.PI / 2); cbShape(cbP.smooth([[0, 0], [-34, -120], [0, -230], [34, -120]]), i % 2 ? '#4f9a58' : '#62b06a', { bb: [-230, 0], shade: 6 }); ln25([[0, -10], [0, -210]], 3, '#3d7a46'); ctx.restore(); }
  cbShape(cbP.poly([[-90, -10], [90, -10], [70, 140], [-70, 140]]), '#e08a5b', { bb: [-10, 140], shade: 9 });
  cbShape(cbP.rr(-100, -24, 200, 30, 10), '#f09a6b', { bb: [-24, 6], shade: 4 });
  ctx.restore();
}
function curtain25(x, y, w, h, c, side = 1, lt = 0) {
  const sw = Math.sin(lt * 1.2) * 8;
  cbShape(cbP.smooth([[x, y], [x + w, y], [x + w + sw, y + h * 0.5], [x + w * 0.7 + sw, y + h], [x - 10, y + h], [x - 6, y + h * 0.5]]), c, { bb: [y, y + h], shade: 12 });
  for (let i = 1; i < 4; i++) ln25([[x + i * w / 4, y + 10], [x + i * w / 4 + sw * 0.5, y + h - 20]], 3, cbTone(c, -0.18), { curve: true });
}
// ---------------------------------------------------------------- the spring maternity
function setMaternity25(lt, o = {}) {
  // far: the wall, the big window onto a garden of pink ipês, light shafts
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#f4ece0'); g.addColorStop(1, '#e8dccb'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    ctx.fillStyle = 'rgba(200,180,160,0.25)'; for (let x = -400; x < W + 400; x += 120) ctx.fillRect(x, -400, 4, FLOOR + 400);
    cbWindow(120, 160, 840, 560, (x, y, w, h) => {
      const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#8fd0ff'); g2.addColorStop(1, '#e8f7ff'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h);
      cbShape(cbP.ell(x + w * 0.82, y + h * 0.2, 46, 46), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(x + w * 0.82, y + h * 0.2, 160, '#fff1a8', 0.6);
      cbClouds(x - 40, y + 30, w + 80, 120, 'mat');
      ctx.fillStyle = '#9fd88a'; ctx.fillRect(x, y + h * 0.72, w, h * 0.3);
      ipe25(x + 150, y + h * 0.95, 0.85); ipe25(x + 470, y + h, 1.05, '#ff8ab8'); ipe25(x + 760, y + h * 0.95, 0.8, '#ffb0d0');
    }, { cross: true, frame: '#fffaf2' });
    curtain25(70, 120, 170, 680, '#ffb3a8', -1, lt); curtain25(840, 120, 170, 680, '#ffb3a8', 1, lt);
    cbShape(cbP.rr(60, 100, 960, 30, 12), '#d8c0a8', { bb: [100, 130], shade: 4 });
    // a framed footprints poster + a heart garland
    cbShape(cbP.rr(-150, 300, 180, 230, 10), '#fffaf2', { bb: [300, 530], shade: 6 });
    // floor
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#d9b893'); fg.addColorStop(1, '#c49a72'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    ctx.strokeStyle = 'rgba(120,80,50,0.25)'; ctx.lineWidth = 3; for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 40, FLOOR); ctx.lineTo(540 + i * 160, H); ctx.stroke(); }
    cbShape(cbP.rr(-400, FLOOR - 26, W + 800, 30, 4), '#fffaf2', { flat: true, shade: 0, lw: 3 });
    haze25(0, FLOOR, 0.18);
  }, 3.5, 'matFar');
  shafts25(560, 160, 0.42, 4, 0.2);
  if (o.bunting !== false) for (let i = 0; i < 9; i++) { const x = 140 + i * 100, y = 790 + Math.sin(i * 0.7) * 16; cbHeart(x, y + Math.sin(lt * 2 + i) * 4, 16, i % 2 ? '#ff8fa8' : '#ffd23f'); }
  dust25(100, 200, 880, 900, lt, 28, 'mat');
  // foreground: a blurred plant bottom-left and a bottle of flowers bottom-right
  L25(1.5, () => { plant25(-30, H - 260, 1.4, lt); cbShape(cbP.rr(960, H - 420, 120, 260, 30), '#bfe3ff', { bb: [H - 420, H - 160], shade: 8, alpha: 0.85 }); for (let i = 0; i < 3; i++) cbShape(cbP.ell(990 + i * 30, H - 470 - i * 20, 34, 30), ['#ff8fa8', '#ffd23f', '#ff9f43'][i], { bb: [H - 520, H - 430], shade: 5 }); }, 9, 'matFg');
}
// ---------------------------------------------------------------- the classroom (o.board: lines for the chalkboard)
function setClass25(lt, o = {}) {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#fbf1dc'); g.addColorStop(1, '#f0dfc0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.rr(-400, FLOOR - 300, W + 800, 300, 0), '#cfe3d0', { flat: true, shade: 0, lw: 0, line: false });   // wainscot
    cbShape(cbP.rr(-400, FLOOR - 304, W + 800, 14, 4), '#a8c8ac', { flat: true, shade: 0, lw: 2 });
    // windows on the left wall with trees
    for (const wx of [-330, 1020]) cbWindow(wx, 180, 300, 420, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#8fd0ff'); g2.addColorStop(1, '#e8f7ff'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h); ipe25(x + w * 0.5, y + h + 40, 0.8, '#ffd23f'); }, { cross: true });
    // the alphabet banner + a world map + a shelf with a globe and books
    const AB = 'ABCDEFGHIJ'; for (let i = 0; i < 10; i++) { cbShape(cbP.rr(70 + i * 96, 90, 80, 90, 10), ['#ff8f86', '#ffd23f', '#9be37a', '#5bc0ff', '#b89cff'][i % 5], { bb: [90, 180], shade: 4, lw: 3 }); cbText(AB[i], 110 + i * 96, 158, 54, { color: '#fff', stroke: 6 }); }
    // the chalkboard
    cbShape(cbP.rr(150, 260, 780, 420, 20), '#8a6143', { bb: [260, 680], shade: 10 });
    cbShape(cbP.rr(172, 282, 736, 376, 10), '#2f5d4a', { bb: [282, 658], shade: 0 });
    ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(400, 420, 220, 90, -0.3, 0, TAU); ctx.fill(); ctx.restore();   // chalk smudge
    cbShape(cbP.rr(150, 676, 780, 22, 8), '#a57a55', { bb: [676, 698], shade: 3 });
    for (const [cx, c] of [[300, '#ffffff'], [340, '#ffd23f'], [380, '#ff8fb0']]) cbShape(cbP.rr(cx, 668, 30, 10, 4), c, { flat: true, shade: 0, lw: 2 });
    if (o.zodiac) { ctx.save(); ctx.globalAlpha = 0.7; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[540 + Math.cos(a) * 70, 470 + Math.sin(a) * 70], [540 + Math.cos(a) * 120, 470 + Math.sin(a) * 120]], { w: 5, c: '#f4f1e6' }); } ctx.restore(); }
    cbClock(960, 230, 0.32, 10, 10, {});
    // back row of desks (far, small)
    for (const dx of [80, 420, 760]) { cbShape(cbP.rr(dx, FLOOR - 70, 240, 26, 8), '#e0a86a', { bb: [FLOOR - 70, FLOOR - 44], shade: 4 }); for (const lx of [dx + 20, dx + 200]) cbShape(cbP.rr(lx, FLOOR - 44, 14, 70, 4), '#8a6143', { flat: true, shade: 0, lw: 2 }); }
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#d9a978'); fg.addColorStop(1, '#c08a5a'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR + 20, W + 800, H);
    ctx.strokeStyle = 'rgba(120,70,40,0.22)'; ctx.lineWidth = 3; for (let y = FLOOR + 60; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
    haze25(0, FLOOR, 0.12);
  }, 3, 'clsFar');
  shafts25(-200, 180, 0.55, 3, 0.18);
  dust25(0, 200, W, 900, lt, 22, 'cls');
  if (o.desks === true) L25(1.0, () => { for (const dx of [40, 660]) { cbShape(cbP.rr(dx, FEET - 40, 380, 44, 12), '#e8b47a', { bb: [FEET - 40, FEET + 4], shade: 6 }); cbShape(cbP.rr(dx + 8, FEET + 4, 364, 12, 4), '#c08a5a', { flat: true, shade: 0, lw: 3 }); for (const lx of [dx + 30, dx + 330]) cbShape(cbP.rr(lx, FEET + 16, 20, 150, 6), '#7a8aa0', { bb: [FEET, FEET + 160], shade: 3 }); } });
  // foreground: a blurred desk corner with pencils and an apple
  L25(1.6, () => { cbShape(cbP.poly([[-200, H - 230], [420, H - 300], [460, H + 100], [-200, H + 100]]), '#e8b47a', { bb: [H - 300, H], shade: 10 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(60 + i * 40, H - 360, 22, 150, 8), ['#ffd23f', '#5bc0ff', '#ff8f86'][i], { bb: [H - 360, H - 210], shade: 4 }); cbShape(cbP.ell(1000, H - 250, 90, 84), '#e0403a', { bb: [H - 334, H - 166], shade: 10 }); }, 10, 'clsFg');
}

// =====================================================================
//  The rest of the sets in layers (these override the older flat versions: same names, declared later).
// =====================================================================
function bokeh25(seed, n, cols, a = 0.35, rmin = 30, rmax = 110) {
  const R = RNG('bk' + seed); ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const x = R.r(-200, W + 200), y = R.r(-100, H + 100), r = R.r(rmin, rmax), c = cols[i % cols.length];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(0.7, `rgba(${c},${a * 0.6})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + Math.sin(TT * 0.6 + i) * 14, y + Math.cos(TT * 0.5 + i) * 10, r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function vignette25(a = 0.35) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(30,15,40,0)'); g.addColorStop(1, `rgba(30,15,40,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };

// a graphic card with depth: gradient, blurred bokeh far, drifting little glyphs, vignette
function setCard(c) {
  L25(0.2, () => {
    const g = ctx.createRadialGradient(540, 760, 100, 540, 900, 1300); g.addColorStop(0, cbTone(c, 0.22)); g.addColorStop(1, cbTone(c, -0.14)); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    bokeh25(c, 14, ['255,255,255', hex2rgb(cbTone(c, 0.3)), '255,220,160'], 0.4, 60, 160);
  }, 6, 'cardFar');
  const R = RNG('glyph' + c); ctx.save(); ctx.globalAlpha = 0.28;
  for (let i = 0; i < 12; i++) { const x = R.r(0, W), y = mod(R.r(0, H) - TT * R.r(10, 30), H + 200) - 100, s = R.r(0.14, 0.26);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(TT + i) * 0.3); if (i % 3) cbStar(0, 0, 18 + s * 40, '#ffffff'); else cbAriesGlyph(0, 0, s, '#ffffff', 5); ctx.restore(); }
  ctx.restore();
  vignette25(0.28);
}
function setRadial(c1, c2, o = {}) {
  L25(0.2, () => { fillAll(c1); ctx.save(); ctx.translate(540, o.cy ?? 900); ctx.rotate(TT * 0.25);
    ctx.fillStyle = c2; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2400, i / 16 * TAU, (i + 0.5) / 16 * TAU); ctx.fill(); } ctx.restore();
    bokeh25(c1, 12, ['255,255,255', '255,230,170'], 0.5, 50, 140); }, 5, 'radFar');
  cbGlow(540, o.cy ?? 900, 700, '#ffffff', 0.35);
  vignette25(0.22);
}
// night: a bedroom wall with a window onto the city, a warm lamp
function setDark(c1 = '#1d2350', c2 = '#2f3a6e') {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbWindow(300, 170, 480, 420, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#0e1230'); g2.addColorStop(1, '#2a2f66'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h);
      cbShape(cbP.ell(x + w * 0.75, y + h * 0.25, 40, 40), '#fff3c4', { flat: true, shade: 0, line: false }); cbGlow(x + w * 0.75, y + h * 0.25, 120, '#fff3c4', 0.5);
      const R = RNG('city'); for (let i = 0; i < 9; i++) { const bx = x + i * 56, bh = R.r(90, 220); ctx.fillStyle = '#151a3e'; ctx.fillRect(bx, y + h - bh, 50, bh); ctx.fillStyle = '#ffd77a'; for (let j = 0; j < 6; j++) if (R.r(0, 1) > 0.5) ctx.fillRect(bx + 8 + (j % 2) * 20, y + h - bh + 14 + Math.floor(j / 2) * 34, 12, 16); } }, { cross: true, frame: '#3a4478' });
    cbShape(cbP.rr(-100, 420, 220, 160, 10), '#3a4478', { bb: [420, 580], shade: 6 }); cbShape(cbP.rr(-84, 436, 188, 128, 6), '#ff8fa8', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(900, 380, 260, 30, 6), '#4a5488', { bb: [380, 410], shade: 3 }); for (let i = 0; i < 4; i++) cbShape(cbP.rr(920 + i * 34, 290 + (i % 2) * 14, 28, 90 - (i % 2) * 14, 4), ['#e0403a', '#5bc0ff', '#ffd23f', '#9be37a'][i], { bb: [290, 380], shade: 3 });
    ctx.fillStyle = cbTone(c2, -0.25); ctx.fillRect(-400, FLOOR, W + 800, H);
  }, 3.5, 'darkFar');
  cbGlow(120, 760, 520, '#ffb86b', 0.35);
  cbLightWash(200, 700, 1100, 'ffb86b', 0.22);
  vignette25(0.4);
}
// a living room: couch, shelf, window light, rug
function setHome(o = {}) {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#ffe8d4'); g.addColorStop(1, '#f6d2b6'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbWindow(640, 200, 380, 380, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#9fd8ff'); g2.addColorStop(1, '#eaf8ff'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h); cbClouds(x, y, w, h * 0.6, 'ho'); ipe25(x + w * 0.5, y + h + 30, 0.7, '#9be37a'); }, { cross: true });
    curtain25(600, 170, 110, 480, '#7fb6a4', -1, TT); curtain25(950, 170, 110, 480, '#7fb6a4', 1, TT);
    for (const [fx, fy, c] of [[60, 260, '#ffd23f'], [240, 300, '#ff8fa8'], [120, 470, '#5bc0ff']]) { cbShape(cbP.rr(fx, fy, 140, 120, 8), '#8a6143', { bb: [fy, fy + 120], shade: 4 }); cbShape(cbP.rr(fx + 12, fy + 12, 116, 96, 4), c, { flat: true, shade: 0, lw: 2 }); }
    // couch behind
    cbShape(cbP.rr(40, FLOOR - 260, 1000, 200, 60), '#e0705a', { bb: [FLOOR - 260, FLOOR - 60], shade: 10 });
    cbShape(cbP.rr(0, FLOOR - 160, 1080, 160, 40), '#d0604c', { bb: [FLOOR - 160, FLOOR], shade: 10 });
    for (const cx of [200, 880]) cbShape(cbP.rr(cx - 80, FLOOR - 230, 160, 120, 30), cx < 540 ? '#ffd23f' : '#7fb6a4', { bb: [FLOOR - 230, FLOOR - 110], shade: 6 });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#d0a27a'); fg.addColorStop(1, '#b8875e'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    haze25(0, FLOOR, 0.14);
  }, 3.5, 'homeFar');
  cbShape(cbP.ell(540, FEET + 60, 520, 90), '#7fb6a4', { bb: [FEET - 30, FEET + 150], shade: 6 });
  shafts25(560, 200, 0.4, 3, 0.18);
  dust25(100, 200, 880, 900, TT, 18, 'home');
  L25(1.6, () => { plant25(1060, H - 200, 1.3, TT); }, 9, 'homeFg');
}
// an open office: windows on a skyline, desks with monitors, plants
function setOffice(lt, o = {}) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#eef3f8'); g.addColorStop(1, '#dfe7f0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (let i = 0; i < 4; i++) cbWindow(-160 + i * 360, 160, 300, 560, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#8fd0ff'); g2.addColorStop(1, '#e6f6ff'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h);
      const R = RNG('sky' + i); for (let j = 0; j < 4; j++) { const bh = R.r(160, 380); ctx.fillStyle = cbMix('#9aaecb', '#e6f6ff', R.r(0, 0.4)); ctx.fillRect(x + j * 78, y + h - bh, 66, bh); ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 8; k++) ctx.fillRect(x + j * 78 + 10 + (k % 2) * 26, y + h - bh + 16 + Math.floor(k / 2) * 40, 16, 20); } }, { frame: '#c8d2de' });
    for (const dx of [-60, 380, 820]) { cbShape(cbP.rr(dx, FLOOR - 90, 320, 24, 6), '#f2f2f2', { bb: [FLOOR - 90, FLOOR - 66], shade: 4 }); cbShape(cbP.rr(dx + 100, FLOOR - 210, 140, 100, 8), '#2f3540', { bb: [FLOOR - 210, FLOOR - 110], shade: 4 }); cbShape(cbP.rr(dx + 110, FLOOR - 200, 120, 80, 4), '#7fd0ff', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.rr(dx + 160, FLOOR - 112, 20, 24, 2), '#2f3540', { flat: true, shade: 0, lw: 2 }); }
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#b8c2cc'); fg.addColorStop(1, '#9aa6b2'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    ctx.strokeStyle = 'rgba(80,90,110,0.18)'; ctx.lineWidth = 3; for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 50, FLOOR); ctx.lineTo(540 + i * 180, H); ctx.stroke(); }
    haze25(0, FLOOR, 0.16, '240,248,255');
  }, 3.5, 'offFar');
  shafts25(-100, 160, 0.35, 4, 0.14);
  L25(1.6, () => { plant25(-60, H - 200, 1.3, lt); }, 9, 'offFg');
  vignette25(0.18);
}
// a rainy street: far houses in the mist, wet street with reflections, big blurred drops on the lens
function setRainy(o = {}) {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#6f7c94'); g.addColorStop(1, '#aab6c6'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    const cols = ['#ffb4c8', '#9fe3cf', '#ffe08a', '#b89cff', '#ff9f80'];
    for (let i = 0; i < 6; i++) { const x = -300 + i * 300, h = 380 + (i % 2) * 90, c = cbMix(cols[i % 5], '#8e98aa', 0.4);
      cbShape(cbP.rr(x, FLOOR - h, 270, h, 6), c, { bb: [FLOOR - h, FLOOR], shade: 10 });
      cbShape(cbP.poly([[x - 20, FLOOR - h + 4], [x + 135, FLOOR - h - 100], [x + 290, FLOOR - h + 4]]), cbMix('#c0614a', '#8e98aa', 0.35), { bb: [FLOOR - h - 100, FLOOR - h], shade: 8 });
      cbWindow(x + 70, FLOOR - h + 80, 120, 110, (wx, wy, ww, wh) => { ctx.fillStyle = i % 2 ? '#ffe7a8' : '#cfe0f0'; ctx.fillRect(wx, wy, ww, wh); }, { cross: true }); }
    haze25(FLOOR - 500, FLOOR, 0.35, '200,210,225');
    const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#5f6b7c'); sg.addColorStop(1, '#7a8698'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR, W + 800, H + 400);
    ctx.save(); ctx.globalAlpha = 0.22; for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#ffe7a8', '#cfe0f0'][i % 2]; ctx.fillRect(-160 + i * 300, FLOOR + 30, 120, 500); } ctx.restore();   // reflections of the windows
  }, 3, 'rainFar');
  cbDrops(0, W, FEET + 60, TT, 10, 'st');
  L25(1.8, () => { const R = RNG('lens'); for (let i = 0; i < 7; i++) { const x = R.r(0, W), y = R.r(0, H); const edge = x < 200 || x > 880 || y < 300 || y > 1500; if (!edge) continue; ctx.save(); ctx.globalAlpha = 0.35; const g = ctx.createRadialGradient(x - 8, y - 8, 0, x, y, 40); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(200,220,255,0.1)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R.r(20, 44), 0, TAU); ctx.fill(); ctx.restore(); } }, 4, 'rainFg');
  vignette25(0.32);
}
// the road trip: far hazy ranges, mid hills with trees, the road, blurred grass in front
function setRoad(lt) {
  L25(0.1, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#6cc4ff'); g.addColorStop(1, '#e6f7ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.ell(860, 330, 80, 80), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(860, 330, 260, '#fff1a8', 0.6);
    for (const [mx, mh, c] of [[0, 560, '#a9c9d8'], [420, 700, '#9dbfd0'], [880, 600, '#a9c9d8']]) cbShape(cbP.smooth([[mx - 500, FLOOR], [mx - 120, FLOOR - mh * 0.8], [mx, FLOOR - mh], [mx + 140, FLOOR - mh * 0.85], [mx + 500, FLOOR]]), c, { bb: [FLOOR - mh, FLOOR], shade: 6, lw: 3 });
    haze25(FLOOR - 400, FLOOR, 0.4, '235,248,255');
  }, 4, 'roadFar');
  cbClouds(-100 - mod(lt * 40, 300), 220, W + 500, 300, 'road');
  L25(0.6, () => {
    cbShape(cbP.smooth([[-400, FLOOR + 40], [100, FLOOR - 120], [500, FLOOR - 40], [900, FLOOR - 150], [1500, FLOOR + 20], [1500, H], [-400, H]]), '#7fbf6a', { bb: [FLOOR - 150, FLOOR + 200], shade: 10 });
    const R = RNG('trees'); for (let i = 0; i < 8; i++) { const x = -200 + i * 200 + R.r(-40, 40), y = FLOOR - 60 + R.r(-40, 20); cbShape(cbP.rr(x - 8, y - 20, 16, 60, 4), '#6b4a32', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.ell(x, y - 60, 50, 60), i % 2 ? '#4f9a58' : '#5fae62', { bb: [y - 120, y], shade: 8 }); }
  }, 1.5, 'roadMid');
  ctx.fillStyle = '#8fd07a'; ctx.fillRect(-400, FLOOR + 60, W + 800, H);
  const rg = ctx.createLinearGradient(0, FEET + 100, 0, FEET + 380); rg.addColorStop(0, '#5c6470'); rg.addColorStop(1, '#4a525e'); ctx.fillStyle = rg; ctx.fillRect(-400, FEET + 100, W + 800, 280);
  ctx.fillStyle = '#ffffff'; for (let x = -mod(lt * 600, 220) - 200; x < W + 300; x += 220) ctx.fillRect(x, FEET + 230, 120, 18);
  L25(1.7, () => { for (const bx of [-60, 1000]) for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.18; ln25([[bx + i * 12, H + 40], [bx + i * 12 + Math.cos(a) * 340, H + 40 + Math.sin(a) * 340]], 20, i % 2 ? '#4f9a58' : '#62b06a'); } }, 8, 'roadFg');
}
// the summit at sunrise: layered ranges in the haze, the hero's peak at (540, 880)
function setMountain(lt, k = 1) {
  L25(0.05, () => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ff9f8a'); g.addColorStop(0.45, '#ffd0a0'); g.addColorStop(1, '#ffeacc'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    cbShape(cbP.ell(540, 640, 170, 170), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(540, 640, 520, '#fff1a8', 0.7);
  }, 0, 'mtSky');
  cbClouds(-100, 280, W + 200, 300, 'mt');
  L25(0.2, () => { for (const [y0, c, seed] of [[980, '#e8a49a', 'r1'], [1080, '#c98a94', 'r2']]) { const R = RNG(seed), P = [[-400, H + 200], [-400, y0]]; for (let x = -400; x <= 1500; x += 120) P.push([x, y0 - R.r(0, 200)]); P.push([1500, H + 200]); cbShape(cbP.poly(P), c, { flat: true, shade: 0, lw: 0, line: false }); } haze25(900, 1300, 0.45, '255,230,210'); }, 5, 'mtFar');
  cbShape(cbP.poly([[-400, H + 200], [540, 880], [1480, H + 200]]), '#6aa36a', { bb: [880, H], shade: 14 });
  ctx.save(); ctx.globalAlpha = 0.35; cbShape(cbP.poly([[540, 880], [1480, H + 200], [900, H + 200]]), '#3f7a4a', { flat: true, shade: 0, lw: 0, line: false }); ctx.restore();   // the shadow side
  cbShape(cbP.poly([[430, 1020], [540, 880], [650, 1020], [600, 990], [560, 1030], [510, 985]]), '#ffffff', { flat: true, shade: 0, lw: 5 });
  cbLightWash(540, 640, 1200, 'ffd0a0', 0.25);
}
// the night sky: milky way, twinkling stars, distant hills with a town glow, blurred grass in front
function setNightSky(lt, o = {}) {
  L25(0.05, () => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1230'); g.addColorStop(0.6, '#262a5e'); g.addColorStop(1, '#3a3270'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.5); const mg = ctx.createLinearGradient(0, -260, 0, 260); mg.addColorStop(0, 'rgba(180,170,255,0)'); mg.addColorStop(0.5, 'rgba(200,190,255,0.22)'); mg.addColorStop(1, 'rgba(180,170,255,0)'); ctx.fillStyle = mg; ctx.fillRect(-1400, -260, 2800, 520); ctx.restore();
  }, 0, 'nsSky');
  const R = RNG('stars-aries'); for (let i = 0; i < 170; i++) { const x = R.r(-150, W + 150), y = R.r(-150, FLOOR + 120), r = R.r(1.2, 4.2), tw = 0.5 + 0.5 * Math.sin(lt * R.r(1, 4) + i); ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * tw; ctx.fillStyle = i % 9 ? '#ffffff' : '#ffe2a8'; ctx.beginPath(); ctx.arc(x - CAM25.dx * 0.5, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
  if (o.ground !== false) {
    L25(0.3, () => { cbGlow(780, FLOOR + 20, 380, '#ffb86b', 0.35); cbShape(cbP.smooth([[-400, FLOOR + 60], [100, FLOOR - 40], [500, FLOOR + 30], [900, FLOOR - 60], [1500, FLOOR + 40], [1500, H + 300], [-400, H + 300]]), '#232650', { flat: true, shade: 0, lw: 0, line: false });
      ctx.fillStyle = '#ffd77a'; const Q = RNG('town'); for (let i = 0; i < 24; i++) ctx.fillRect(620 + Q.r(0, 320), FLOOR - 10 + Q.r(0, 50), 6, 6); }, 3, 'nsFar');
    cbShape(cbP.smooth([[-400, FLOOR + 140], [200, FLOOR + 70], [600, FLOOR + 110], [1000, FLOOR + 50], [1500, FLOOR + 120], [1500, H + 300], [-400, H + 300]]), o.spring ? '#4f9a58' : '#2d4a3c', { bb: [FLOOR, H], shade: 8 });
    L25(1.7, () => { for (const bx of [-80, 1010]) for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.16; ln25([[bx + i * 12, H + 40], [bx + i * 12 + Math.cos(a) * 300, H + 40 + Math.sin(a) * 300]], 18, o.spring ? '#3f7a46' : '#1d2c2a'); } }, 8, 'nsFg');
  }
}
