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
  if (o.desks !== false) L25(1.0, () => { for (const dx of [40, 660]) { cbShape(cbP.rr(dx, FEET - 40, 380, 44, 12), '#e8b47a', { bb: [FEET - 40, FEET + 4], shade: 6 }); cbShape(cbP.rr(dx + 8, FEET + 4, 364, 12, 4), '#c08a5a', { flat: true, shade: 0, lw: 3 }); for (const lx of [dx + 30, dx + 330]) cbShape(cbP.rr(lx, FEET + 16, 20, 150, 6), '#7a8aa0', { bb: [FEET, FEET + 160], shade: 3 }); } });
  // foreground: a blurred desk corner with pencils and an apple
  L25(1.6, () => { cbShape(cbP.poly([[-200, H - 230], [420, H - 300], [460, H + 100], [-200, H + 100]]), '#e8b47a', { bb: [H - 300, H], shade: 10 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(60 + i * 40, H - 360, 22, 150, 8), ['#ffd23f', '#5bc0ff', '#ff8f86'][i], { bb: [H - 360, H - 210], shade: 4 }); cbShape(cbP.ell(1000, H - 250, 90, 84), '#e0403a', { bb: [H - 334, H - 166], shade: 10 }); }, 10, 'clsFg');
}
