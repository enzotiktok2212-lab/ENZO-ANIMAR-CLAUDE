// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 4» (same layout as Nomes 3) — built on the Silva cover (the viral one), not on Nomes 2: ONE scene, no slices. The desert camp at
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
  n4Well(150, 1290, 0.7); s4Camel(820, 1260, 0.55, 0.6);
  // the dragon rises over the far dune on the right, breathing a little fire up at the sky
  
  { const g = ctx.createRadialGradient(540, 1000, 40, 540, 1000, 640); g.addColorStop(0, 'rgba(255,236,170,0.7)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1400); }
  cvDuneFront(1500, '#e8b06a', 'a');
  // ---- the cast, big, waist-up
  // Marcelo (left): the god of war, tiny, standing on his palm
  const mc = hum(185, 1860, 1.06, P_(N4.marcelo, { focus: null, eyes: 'happy', mouth: 'grin', brows: -0.3, lean: 0.04, arms: [[1.3, 0.2], 'hip'], noShadow: true }));
  if (mc && mc.head) hum(mc.head[0] + 150, mc.head[1] + 260, 0.2, P_(C2.mars, { focus: null, eyes: 'open', mouth: 'shout', arms: ['hold', [2.8, 0.2]], noShadow: true, hold: (hx, hy) => s5Spear(hx, hy, -0.15, 1.2) }));
  // Guilherme (right): the giant helmet over his head, arms flailing
  const gu = hum(900, 1860, 1.04, P_({ ...N4.guilherme, hat: null }, { focus: null, eyes: 'happy', mouth: 'grin', lean: -0.08, flip: true, arms: [[2.4, 0.5], [2.2, 0.3]], noShadow: true }));
  if (gu && gu.head) n4Helm(gu.head[0], gu.head[1] - 10, gu.r * 1.15, 0.6);
  cvDuneFront(1690, '#d89448', 'b');
  // José (middle, in front): the coloured robe, the VENDIDO tag on his chest, a shocked face
  const ma = hum(540, 1900, 1.12, P_(N4.jose, { focus: null, eyes: 'wide', mouth: 'o', brows: 0.5, arms: ['up', 'up'], noShadow: true }));
  if (ma && ma.head) { n4SoldTag(ma.head[0] + 120, ma.head[1] + 230, 1.5, 1, 'VENDIDO', 0.1); sparkRing(ma.head[0], ma.head[1], ma.r * 2.1, 7, 18); }
  // motion ticks by the fist and sweat drop on Juliana
  for (const [a, b, c, d] of [[330, 760, 290, 730], [320, 820, 275, 815], [350, 700, 320, 660]]) cbLine([[a, b], [c, d]], { w: 7, c: '#ffffff' });
  if (false) cbShape(cbP.poly([[ju.head[0] + ju.r * 1.0, ju.head[1] - ju.r * 0.7], [ju.head[0] + ju.r * 1.2, ju.head[1] - ju.r * 0.2], [ju.head[0] + ju.r * 0.85, ju.head[1] - ju.r * 0.25]]), '#9fe0ff', { flat: true, shade: 0, lw: 4 });
  // a few grains of blown sand
  { const R = RNG('sand'); ctx.fillStyle = 'rgba(255,240,200,0.75)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(R.r(0, W), R.r(1100, 1800), R.r(2, 5), 0, TAU); ctx.fill(); } }
  // ---- the boards: MARIA big in the middle, the two others over their owners
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  for (const [x, y] of [[400, 0], [680, 0]]) cbLine([[x, 510], [x, 605]], { w: 7, c: '#5a3a26' });
  board(540, 600, 'JOSÉ', '= VENDIDO', 0, 1.08);
  board(200, 870, 'MARCELO', '= MARQUINHOS', -0.06, 0.66);
  board(840, 870, 'GUILHERME', '= CAPACETE', 0.05, 0.64);
  // ---- title plaque, level and centred on x = 540
  ctx.save(); ctx.translate(540, 400);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#2f5a8a'; ctx.beginPath(); ctx.roundRect(-440, -120, 880, 240, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.roundRect(-412, -92, 824, 184, 32); ctx.stroke(); ctx.restore();
  ctx.font = `104px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE O SEU NOME', -14, '#ffffff'], ['QUERIA DIZER?', 86, '#ffd23f']]) { const m = ctx.measureText(str).width, k = Math.min(1, 790 / m); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 18; ctx.strokeStyle = '#14243a'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  for (const x of [170, 910]) cbLine([[x, 0], [x, 282]], { w: 7, c: '#5a3a26' });
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
