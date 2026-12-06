// ---------------------------------------------------------------- the cover (not part of the timeline)
function drawCover(cv) {
  // «Sobrenomes 3»: the series layout (title plaque on ropes, meaning boards, the cast big at the bottom) but in a NEW
  // place — the royal hall (golden columns, red carpet, a throne) — and everyone DOING something: the fidalgo tears the
  // tax bill in two (ISENTO!), the stonecutter smashes a rock with his hammer (CRACK!), the tax lion roars in shock and
  // drops his stamp. SAFE ZONES (TikTok): what matters in y 280..1480, nothing important at x>940.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  ctx.save(); ctx.translate(0, 80); setPalace(0.4); ctx.restore();
  s3Throne(540, 1180, 0.9);
  // a golden spotlight behind the hero
  ctx.save(); ctx.translate(540, 1000); for (let i = 0; i < 18; i++) { ctx.rotate(TAU / 18); ctx.fillStyle = i % 2 ? 'rgba(255,230,150,0.22)' : 'rgba(255,210,120,0.08)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, -1400); ctx.lineTo(120, -1400); ctx.fill(); } ctx.restore();
  { const g = ctx.createRadialGradient(540, 1000, 40, 540, 1000, 620); g.addColorStop(0, 'rgba(255,236,170,0.6)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1400); }
  // the stonecutter (left) smashes a rock: the hammer comes down, chips fly
  s3Boulder(300, 1700, 170, 0.1, { c: '#b8aca0' });
  svHuman(170, 1880, 0.98, P_(C3.canteiro, { eyes: 'happy', mouth: 'shout', brows: -0.3, lean: 0.15, arms: [[1.5, -0.3], [1.35, -0.4]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 1.2, 1.15) }));
  { const R = RNG('covchips'); for (let i = 0; i < 12; i++) { const a = R.r(-2.8, -0.3), d = R.r(60, 220); cbShape(cbP.poly([[0, -12], [12, 0], [0, 12], [-10, 2]].map(([x, y]) => [x + 330 + Math.cos(a) * d, y + 1560 + Math.sin(a) * d])), '#d8d0c4', { flat: true, shade: 0, lw: 3 }); } }
  // the tax lion (right): roars in shock, his stamp falls, notes fly away
  s3Lion(880, 1930, 0.9, 0.4, { eyes: 'open', mouth: 'roar', glasses: true, arm: 1.3 });
  ctx.save(); ctx.translate(1010, 1430); ctx.rotate(0.9); svStamp(0, 0, 0.8, 1); ctx.restore();
  for (const [x, y, r] of [[780, 1380, 0.5], [960, 1000, -0.4]]) cbBill(x, y, 0.7, r);
  // the fidalgo (centre, on the throne steps) tears the bill in two — ISENTO!
  const fd = svHuman(540, 1800, 1.05, P_(C3.fidalgo, { eyes: 'happy', mouth: 'grin', blush: 0.5, arms: [[2.4, 0.5], [2.4, -0.5]] }));
  const [h0, h1] = [fd.hand(-1), fd.hand(1)];
  for (const h of [h0, h1]) { const sd = h[0] < 540 ? -1 : 1; ctx.save(); ctx.translate(h[0] - sd * 30, h[1] - 70); ctx.rotate(sd * 0.35); ctx.beginPath(); ctx.rect(sd < 0 ? -140 : 0, -160, 140, 320); ctx.clip(); s3Paper(0, 0, 0.75, 0, 'IMPOSTO', {}); ctx.restore(); for (let j = 0; j < 4; j++) cbLine([[h[0] - sd * 30 + (j % 2 ? 6 : -6), h[1] - 160 + j * 50], [h[0] - sd * 30 + (j % 2 ? -6 : 6), h[1] - 135 + j * 50]], { w: 4, c: '#c8c0b0' }); }
  sparkRing(fd.head[0], fd.head[1], fd.r * 2.0, 7, 18);
  ctx.save(); ctx.translate(540, 1400); ctx.rotate(-0.1); cbStamp('ISENTO!', 0, 0, 80, 1, '#2f8a4a', 0); ctx.restore();
  // the boards: FIDALGO big in the middle, ROCHA and LEÃO over their owners
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  board(540, 560, 'FIDALGO', '= FILHO DE ALGO', -0.03, 0.98);
  board(200, 790, 'ROCHA', '= ROCHEDO', -0.07, 0.74);
  board(840, 780, 'LEÃO', '= LEGIÃO', 0.06, 0.72);
  // title plaque on ropes (the series' look)
  ctx.save(); ctx.translate(540, 395); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#7a4a2c'; ctx.beginPath(); ctx.roundRect(-500, -125, 1000, 230, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,231,168,0.7)'; ctx.beginPath(); ctx.roundRect(-472, -98, 944, 176, 32); ctx.stroke(); ctx.restore();
  ctx.font = `92px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE SEU SOBRENOME', -22, '#ffe7a8'], ['QUERIA DIZER?', 68, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 900 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2214'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  for (const x of [120, 960]) cbLine([[x, 0], [x, 290]], { w: 7, c: '#5a3a26' });
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
