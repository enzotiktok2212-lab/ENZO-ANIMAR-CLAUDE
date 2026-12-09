// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 3» — built on the Silva cover (the viral one), not on Nomes 2: ONE scene, no slices. The desert camp at
// sunset; MARIA = REBELDE hangs big in the middle, JULIANA = BARBA and JORGE = LAVRADOR on the sides. Maria in front
// with a raised fist and a smirk, Juliana staring at her beard in a hand mirror, Jorge the farmer-knight swinging
// his hoe at the dragon that rises over the dune behind him. Title on a hanging plaque, Lilita, perfectly level.
// SAFE ZONES (TikTok): faces, boards and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvMirror(x, y, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  cbShape(cbP.rr(-10, -6, 20, 110, 8), '#8a5a36', { bb: [-6, 104], shade: 5 });
  cbShape(cbP.ell(0, -70, 62, 74), '#d4a82a', { bb: [-144, 4], shade: 6 });
  cbShape(cbP.ell(0, -70, 46, 58), '#cfeef6', { flat: true, shade: 0, lw: 4 });
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, -104); ctx.lineTo(-30, -78); ctx.stroke();
  ctx.restore();
}
function cvDuneFront(y, c, seed) {
  const R = RNG('dn' + seed); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-40, H + 20); ctx.lineTo(-40, y);
  for (let x = -40; x <= W + 40; x += 60) ctx.lineTo(x, y + Math.sin(x / 180 + R.r(0, 1)) * 40 + Math.sin(x / 70) * 6);
  ctx.lineTo(W + 40, H + 20); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
}
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  // ---- sky, sun, dunes, camp
  s5Grad(['#3a6ab0', '#f29a6a', '#ffd89a'], 0, 1300);
  s5Sun(540, 900, 150, 0.6, '#ffe08a');
  ctx.save(); ctx.translate(540, 950); for (let i = 0; i < 20; i++) { ctx.rotate(TAU / 20); ctx.fillStyle = i % 2 ? 'rgba(255,236,160,0.22)' : 'rgba(255,200,120,0.08)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-130, -1500); ctx.lineTo(130, -1500); ctx.fill(); } ctx.restore();
  n3Dunes(1200, 0.6);
  n3Tent(90, 1290, 0.95, '#c8a46a'); n3Tent(330, 1250, 0.6, '#c4553a', '#f2c27a'); n3Tent(760, 1240, 0.62, '#4a7ab0', '#e8dcc0');
  // the dragon rises over the far dune on the right, breathing a little fire up at the sky
  n3Dragon(1060, 1170, 0.74, 0.45, { flip: true, fire: 0.45 });
  { const g = ctx.createRadialGradient(540, 1000, 40, 540, 1000, 640); g.addColorStop(0, 'rgba(255,236,170,0.7)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1400); }
  cvDuneFront(1500, '#e8b06a', 'a');
  // ---- the cast, big, waist-up
  // Juliana (left): her own beard in the mirror, wide eyes, one hand on the chin
  const ju = hum(185, 1860, 1.06, P_(N3.juliana, { focus: null, eyes: 'wide', mouth: 'o', beard: HR.brown, brows: 0.7, lean: 0.04,
    arms: [[2.6, 1.9], [1.3, -1.7]], noShadow: true }));
  if (ju && ju.hand) { const [mx, my] = ju.hand(1); window.__mir = [mx, my, ju.hand(-1)]; cvMirror(mx - 10, my - 20, -0.35); }
  // Jorge (right): the farmer in armour, hoe swung back like a sword, shouting at the dragon
  const jo = hum(900, 1860, 1.04, P_(N3.jorgeK, { focus: null, eyes: 'happy', mouth: 'shout', brows: -0.7, lean: -0.08, flip: true,
    arms: ['hip', 'cheer'], hold: (hx, hy) => s4Hoe(hx, hy, 2.6, 1.1), noShadow: true }));
  cvDuneFront(1690, '#d89448', 'b');
  // Maria (middle, in front): fist in the air, the rebel smirk
  const ma = hum(540, 1900, 1.12, P_(N3.maria, { focus: null, eyes: 'happy', mouth: 'smirk', brows: -0.8, blush: 0.5,
    arms: ['up', 'hip'], noShadow: true }));
  if (ma && ma.head) sparkRing(ma.head[0], ma.head[1], ma.r * 2.1, 7, 18);
  // motion ticks by the fist and sweat drop on Juliana
  for (const [a, b, c, d] of [[330, 760, 290, 730], [320, 820, 275, 815], [350, 700, 320, 660]]) cbLine([[a, b], [c, d]], { w: 7, c: '#ffffff' });
  if (ju && ju.head) cbShape(cbP.poly([[ju.head[0] + ju.r * 1.0, ju.head[1] - ju.r * 0.7], [ju.head[0] + ju.r * 1.2, ju.head[1] - ju.r * 0.2], [ju.head[0] + ju.r * 0.85, ju.head[1] - ju.r * 0.25]]), '#9fe0ff', { flat: true, shade: 0, lw: 4 });
  // a few grains of blown sand
  { const R = RNG('sand'); ctx.fillStyle = 'rgba(255,240,200,0.75)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(R.r(0, W), R.r(1100, 1800), R.r(2, 5), 0, TAU); ctx.fill(); } }
  // ---- the boards: MARIA big in the middle, the two others over their owners
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  for (const [x, y] of [[400, 520], [680, 520]]) cbLine([[x, 470], [x, 545]], { w: 7, c: '#5a3a26' });
  board(540, 540, 'MARIA', '= REBELDE', 0, 1.08);
  board(205, 790, 'JULIANA', '= BARBA', -0.06, 0.76);
  board(860, 780, 'JORGE', '= LAVRADOR', 0.06, 0.74);
  // ---- title plaque, level and centred on x = 540
  ctx.save(); ctx.translate(540, 330);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#2f5a8a'; ctx.beginPath(); ctx.roundRect(-490, -120, 980, 240, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.roundRect(-462, -92, 924, 184, 32); ctx.stroke(); ctx.restore();
  ctx.font = `104px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE O SEU NOME', -14, '#ffffff'], ['QUERIA DIZER?', 86, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 880 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 18; ctx.strokeStyle = '#14243a'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  for (const x of [130, 950]) cbLine([[x, 0], [x, 212]], { w: 7, c: '#5a3a26' });
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
