// ---------------------------------------------------------------- the cover (not part of the timeline)
// The village square at golden hour; the four best surnames hang on carved boards around the title, each with its
// "meaning" tag: SILVA = SELVA, FERREIRA = FERRO, LOPES = FILHO DO LOBO, REIS ≠ REI. The Silva father pops out of a
// bush in the middle with a leaf on his head, the smith on one side and the wolf-hooded Lopes on the other.
// Title on top: "O QUE SEU SOBRENOME" / "QUERIA DIZER?" Calm sky on top and calm cobbles below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  // SAFE ZONES (TikTok): top ~240 px and bottom ~420 px are covered by the app UI / cut by the 3:4 profile grid
  // (1080x1440, y 240..1680); the right column x>940 holds the buttons. Everything that matters sits in y 280..1480.
  svSky('warm'); cbClouds(-80, 120, 600, 120, 'cov1'); cbClouds(620, 170, 520, 100, 'cov2');
  svHills(820);
  { const R = RNG('covrow'); let x = -220; while (x < W + 200) { const w = R.r(300, 400); svHouse(x, 1300, w, R.r(480, 580), { tile: R.f() > 0.5 }); x += w + 30; } }
  svCobbles(1300);
  // a warm sunburst behind the hero
  ctx.save(); ctx.translate(540, 1000); for (let i = 0; i < 18; i++) { ctx.rotate(TAU / 18); ctx.fillStyle = i % 2 ? 'rgba(255,224,140,0.22)' : 'rgba(255,200,110,0.10)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, -1400); ctx.lineTo(120, -1400); ctx.fill(); } ctx.restore();
  { const g = ctx.createRadialGradient(540, 1000, 40, 540, 1000, 620); g.addColorStop(0, 'rgba(255,236,170,0.75)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1400); }
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const w2 = ctx.createLinearGradient(0, 500, 0, 1900); w2.addColorStop(0, 'rgba(255,190,120,0.6)'); w2.addColorStop(1, 'rgba(90,50,30,0.35)'); ctx.fillStyle = w2; ctx.fillRect(0, 400, W, 1520); ctx.restore();
  // the cast, big: waist-up framing, faces in the safe middle
  svHuman(210, 1830, 0.98, P_(CAST.smith, { eyes: 'happy', mouth: 'grin', arms: ['hip', [2.3, 1.6]], hold: (hx, hy, A) => svHammer(hx, hy, forearmAng(A), 1.1) }));
  svHuman(850, 1830, 0.98, P_(CAST.lopes, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], flip: true }));
  svBush(540, 1650, 2.4, '#4f8f34', 'covb');
  const sd = svHuman(540, 1770, 1.1, P_(CAST.silvaDad, { eyes: 'wide', mouth: 'grin', arms: ['up', 'up'], blush: 0.6 }));
  leafOnHead(sd); sparkRing(sd.head[0], sd.head[1], sd.r * 2.0, 7, 18);
  svBush(330, 1800, 2.4, '#3f7f2c', 'covb2'); svBush(760, 1810, 2.5, '#468a30', 'covb3');
  for (const [lx, ly, r] of [[400, 1130, 1.2], [690, 1100, -1.1], [350, 1300, 0.4], [735, 1280, -0.5]]) { ctx.save(); ctx.translate(lx, ly); ctx.rotate(r); cbShape(cbP.ell(0, 0, 26, 12), '#6fb43a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  // the boards: SILVA big in the middle, FERREIRA and LOPES over their owners
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  board(540, 540, 'SILVA', '= SELVA', -0.03, 1.05);
  board(215, 760, 'FERREIRA', '= FERRO', -0.07, 0.78);
  board(850, 745, 'LOPES', '= FILHO DO LOBO', 0.06, 0.74);
  // title
  ctx.save(); ctx.translate(540, 395); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#7a4a2c'; ctx.beginPath(); ctx.roundRect(-500, -125, 1000, 230, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,231,168,0.7)'; ctx.beginPath(); ctx.roundRect(-472, -98, 944, 176, 32); ctx.stroke(); ctx.restore();
  ctx.font = `92px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE SEU SOBRENOME', -22, '#ffe7a8'], ['QUERIA DIZER?', 68, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 900 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2214'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  // the title plaque hangs on two ropes from the top of the frame
  for (const x of [120, 960]) cbLine([[x, 0], [x, 290]], { w: 7, c: '#5a3a26' });
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
