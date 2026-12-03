// ---------------------------------------------------------------- the cover (not part of the timeline)
// The village square at golden hour; the four best surnames hang on carved boards around the title, each with its
// "meaning" tag: SILVA = SELVA, FERREIRA = FERRO, LOPES = FILHO DO LOBO, REIS ≠ REI. The Silva father pops out of a
// bush in the middle with a leaf on his head, the smith on one side and the wolf-hooded Lopes on the other.
// Title on top: "O QUE SEU SOBRENOME" / "QUERIA DIZER?" Calm sky on top and calm cobbles below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const lt = 0.6;
  svSky('warm'); cbClouds(-60, 150, 600, 130, 'cov1'); cbClouds(560, 260, 520, 110, 'cov2');
  svHills(760);
  { const R = RNG('covrow'); let x = -200; while (x < W + 200) { const w = R.r(300, 400); svHouse(x, 1240, w, R.r(460, 560), { tile: R.f() > 0.5 }); x += w + 30; } }
  svCobbles(1240);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const w2 = ctx.createLinearGradient(0, 500, 0, 1600); w2.addColorStop(0, 'rgba(255,190,120,0.7)'); w2.addColorStop(1, 'rgba(90,50,30,0.3)'); ctx.fillStyle = w2; ctx.fillRect(0, 400, W, 1300); ctx.restore();
  // the cast
  const sm = svHuman(210, 1780, 0.78, P_(CAST.smith, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'hold'], hold: (hx, hy, A) => svHammer(hx, hy, forearmAng(A), 0.9) })); void sm;
  const lp = svHuman(870, 1780, 0.78, P_(CAST.lopes, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] })); void lp;
  svBush(540, 1800, 1.8, '#4f8f34', 'covb');
  const sd = svHuman(540, 1790, 0.86, P_(CAST.silvaDad, { eyes: 'wide', mouth: 'grin', arms: ['wave', 'hip'], blush: 0.6 }));
  leafOnHead(sd); sparkRing(sd.head[0], sd.head[1], sd.r * 2.1, 7, 18);
  svBush(540, 1930, 2.3, '#3f7f2c', 'covb2');
  // the boards
  const board = (x, y, name, sub, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); svBoard(name, sub, Math.max(360, cbTextW(sub, 46) + 110), 190, {}, 0); ctx.restore(); };
  board(265, 590, 'SILVA', '= SELVA', -0.08); board(815, 575, 'LOPES', '= FILHO DO LOBO', 0.07);
  board(265, 900, 'FERREIRA', '= FERRO', 0.05); board(815, 885, 'REIS', '≠ REI', -0.06);
  // title
  ctx.save(); ctx.translate(540, 300); ctx.rotate(-0.03);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#7a4a2c'; ctx.beginPath(); ctx.roundRect(-480, -150, 960, 300, 50); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,231,168,0.7)'; ctx.beginPath(); ctx.roundRect(-450, -120, 900, 240, 36); ctx.stroke(); ctx.restore();
  ctx.font = `100px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE SEU SOBRENOME', -12, '#ffe7a8'], ['QUERIA DIZER?', 98, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 880 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2214'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  const v = ctx.createRadialGradient(540, 1100, 520, 540, 1100, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.3)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
