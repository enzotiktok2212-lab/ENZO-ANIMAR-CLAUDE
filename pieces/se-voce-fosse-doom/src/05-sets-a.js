// ===================== set helpers =====================
// stone wall of blocks inside a rect, with per-block colour, mortar and shading
function stoneWall(x, y, w, h, o = {}) {
  const bw = o.bw || 120, bh = o.bh || 62, base = o.c || '#4a4a52', r = RNG(o.seed || 9);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = shade(base, -0.45); ctx.fillRect(x, y, w, h);
  for (let j = 0, yy = y; yy < y + h; j++, yy += bh) {
    const off = (j % 2) * bw * 0.5;
    for (let xx = x - off; xx < x + w; xx += bw) {
      const k = (r() - 0.5) * 0.18, c = shade(base, k), ww = bw - 5, hh = bh - 5;
      ctx.fillStyle = lg(xx, yy, xx, yy + hh, [[0, shade(c, 0.08)], [1, shade(c, -0.14)]]);
      rrect(xx + 2, yy + 2, ww, hh, 5); ctx.fill();
      // chips & highlights
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(xx + 4, yy + 3, ww - 6, 3);
      if (r() < 0.3) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ell(xx + r() * ww, yy + r() * hh, 6 + r() * 10, 3 + r() * 5); ctx.fill(); }
    }
  }
  ctx.restore();
}
function pillar(x, y0, y1, w, c = '#5a5a62') {
  ctx.fillStyle = lg(x - w / 2, 0, x + w / 2, 0, [[0, shade(c, -0.55)], [0.3, shade(c, 0.12)], [0.45, shade(c, 0.22)], [0.75, shade(c, -0.25)], [1, shade(c, -0.6)]]);
  ctx.fillRect(x - w / 2, y0, w, y1 - y0);
  // flutes
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 3; for (let k = 1; k < 6; k++) { const xx = x - w / 2 + (w * k) / 6; ctx.beginPath(); ctx.moveTo(xx, y0 + 40); ctx.lineTo(xx, y1 - 40); ctx.stroke(); }
  // capital & base
  for (const [yy, hh] of [[y0, 46], [y1 - 46, 46]]) { ctx.fillStyle = lg(x - w * 0.7, 0, x + w * 0.7, 0, [[0, shade(c, -0.5)], [0.4, shade(c, 0.2)], [1, shade(c, -0.55)]]); ctx.fillRect(x - w * 0.65, yy, w * 1.3, hh); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - w * 0.65, yy + hh - 6, w * 1.3, 6); }
}
function gothicArch(x, y, w, h, fill) {   // pointed arch opening (top at y, sill at y+h)
  ctx.beginPath(); ctx.moveTo(x - w / 2, y + h); ctx.lineTo(x - w / 2, y + w * 0.55); ctx.quadraticCurveTo(x - w / 2, y + w * 0.05, x, y); ctx.quadraticCurveTo(x + w / 2, y + w * 0.05, x + w / 2, y + w * 0.55); ctx.lineTo(x + w / 2, y + h); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function banner(x, y, w, h, c = '#2f7a3c', emblem = 'doom', seed = 1) {
  const sw = noise1(T * 0.8, seed) * 8;
  const pts = [[x - w / 2, y], [x + w / 2, y], [x + w / 2 + sw * 0.4, y + h * 0.92], [x + sw, y + h], [x - w / 2 + sw * 0.4, y + h * 0.92]];
  mat(pts, c, 'cloth', { lw: 2.5, ao: true, tex: () => {
    for (let k = 1; k < 4; k++) { const xx = x - w / 2 + (w * k) / 4; ctx.fillStyle = lg(xx - 14, 0, xx + 14, 0, [[0, 'rgba(0,0,0,0)'], [0.5, 'rgba(0,0,0,0.22)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(xx - 14, y, 28, h); }
    // gold trim
    ctx.strokeStyle = '#c9a13a'; ctx.lineWidth = 6; P(pts); ctx.stroke();
    if (emblem === 'doom') {  // Latverian crest: a gold ring with a stylised mask
      const cx = x + sw * 0.3, cy = y + h * 0.42, R = w * 0.26;
      ctx.strokeStyle = '#d9b14a'; ctx.lineWidth = 7; ell(cx, cy, R, R); ctx.stroke();
      ctx.fillStyle = '#d9b14a'; P([[cx - R * 0.45, cy - R * 0.5], [cx + R * 0.45, cy - R * 0.5], [cx + R * 0.38, cy + R * 0.35], [cx, cy + R * 0.6], [cx - R * 0.38, cy + R * 0.35]]); ctx.fill();
      ctx.fillStyle = shade(c, -0.4); ctx.fillRect(cx - R * 0.32, cy - R * 0.18, R * 0.24, R * 0.1); ctx.fillRect(cx + R * 0.08, cy - R * 0.18, R * 0.24, R * 0.1); ctx.fillRect(cx - R * 0.2, cy + R * 0.2, R * 0.4, R * 0.06);
    }
  } });
  ctx.fillStyle = '#2b2018'; ctx.fillRect(x - w / 2 - 14, y - 10, w + 28, 14);
}
function sconce(x, y, seed) { ctx.fillStyle = '#2a2420'; ctx.fillRect(x - 6, y, 12, 60); ctx.fillStyle = '#3a2f26'; P([[x - 24, y - 6], [x + 24, y - 6], [x + 14, y + 14], [x - 14, y + 14]]); ctx.fill(); flame(x, y - 4, 0.9, seed); }
// perspective floor of tiles toward a vanishing point
function tileFloor(yH, vx, c1 = '#3a3438', c2 = '#2a2629', o = {}) {
  ctx.fillStyle = lg(0, yH, 0, H, [[0, shade(c1, -0.3)], [1, c1]]); ctx.fillRect(-400, yH, W + 800, H - yH + 400);
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(vx + i * 12, yH); ctx.lineTo(vx + i * 260, H + 300); ctx.stroke(); }
  for (let k = 1; k < 14; k++) { const yy = yH + Math.pow(k / 13, 2.1) * (H + 300 - yH); ctx.beginPath(); ctx.moveTo(-400, yy); ctx.lineTo(W + 400, yy); ctx.stroke(); }
  ctx.restore();
  // glossy reflection band
  if (o.gloss) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg(0, yH, 0, H, [[0, rgba(o.gloss, 0.18)], [0.5, rgba(o.gloss, 0.05)], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-400, yH, W + 800, H); ctx.restore(); }
}

// ===================== SETS =====================
// Each set draws the world (camera already applied) and sets LIGHT. They return the floor y for the cast.
const SETS = {};
SETS.throne = (o = {}) => {
  setLight({ key: [-0.55, -0.85], keyC: '#ffd9a0', rim: [0.85, -0.5], rimC: '#7fb8ff', amb: '#5d6680', ambK: 0.38 });
  const yH = 1180;
  ctx.fillStyle = '#121218'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  stoneWall(-500, -200, W + 1000, yH + 200, { c: '#4b4c56', seed: 4 });
  // tall windows with moonlight
  for (const x of [120, 960]) { gothicArch(x, 160, 170, 620, lg(0, 160, 0, 780, [[0, '#7fa6d6'], [1, '#2a3e60']])); ctx.strokeStyle = '#1b1a20'; ctx.lineWidth = 10; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, 200); ctx.lineTo(x, 780); ctx.moveTo(x - 85, 480); ctx.lineTo(x + 85, 480); ctx.lineWidth = 7; ctx.stroke(); }
  // back arch with the throne dais
  gothicArch(540, 210, 520, 970, lg(0, 200, 0, 1180, [[0, '#1a1c24'], [1, '#0d0d12']]));
  ctx.strokeStyle = '#2a2a33'; ctx.lineWidth = 30; ctx.stroke();
  pillar(230, 120, yH + 20, 90); pillar(850, 120, yH + 20, 90);
  banner(370, 250, 150, 520, DOOM.green, 'doom', 1); banner(710, 250, 150, 520, DOOM.green, 'doom', 2);
  sconce(300, 720, 1); sconce(780, 720, 2);
  tileFloor(yH, 540, '#3a3640', '#2a2630', { gloss: '#9fb8ff' });
  // red carpet toward the throne
  ctx.fillStyle = lg(0, yH, 0, H, [[0, '#4a0f14'], [1, '#8a1a22']]); P([[470, yH], [610, yH], [880, H + 300], [200, H + 300]]); ctx.fill();
  ctx.strokeStyle = '#c9a13a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(482, yH); ctx.lineTo(230, H + 300); ctx.moveTo(598, yH); ctx.lineTo(850, H + 300); ctx.stroke();
  if (o.throne !== false) throneChair(540, yH + 30, 1);
  shaft(120, 300, 170, 360, 1700, 520, '#a9c8ff', 0.16); shaft(960, 300, 170, 720, 1700, 520, '#a9c8ff', 0.16);
  fog(yH + 60, 220, '#8090b0', 0.12, 2);
  return 1540;
};
function throneChair(x, y, k = 1) {
  const s = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // stepped dais
  for (let i = 0; i < 3; i++) mat([[-260 + i * 30, -i * 30], [260 - i * 30, -i * 30], [250 - i * 30, -i * 30 - 30], [-250 + i * 30, -i * 30 - 30]], '#4a4650', 'metal', { lw: 2, spec: false });
  const back = [[-120, -90], [-130, -560], [-70, -640], [0, -680], [70, -640], [130, -560], [120, -90]];
  mat(back, '#3e3a44', 'metal', { lw: 3, smooth: 0.3, tex: () => { ctx.fillStyle = lg(0, -640, 0, -90, [[0, '#1f5e2c'], [1, '#123d1d']]); P([[-80, -110], [-86, -520], [0, -600], [86, -520], [80, -110]]); ctx.fill(); } });
  ctx.fillStyle = '#c9a13a'; for (const [xx, yy] of [[-120, -560], [120, -560], [0, -680]]) { ell(xx, yy, 14, 14); ctx.fill(); }
  mat([[-170, -90], [170, -90], [175, -240], [-175, -240]], '#4a4650', 'metal', { lw: 3, spec: false });
  mat([[-200, -240], [-150, -240], [-150, -360], [-200, -360]], '#57525c', 'metal', { lw: 3 }); mat([[200, -240], [150, -240], [150, -360], [200, -360]], '#57525c', 'metal', { lw: 3 });
  ctx.restore();
}
