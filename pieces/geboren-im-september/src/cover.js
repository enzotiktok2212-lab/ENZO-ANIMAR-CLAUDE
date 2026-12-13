// ---------------------------------------------------------------- the cover (not part of the timeline)
// Carnival night in a colourful colonial street (Pelourinho feel): fireworks, fairy lights and a crowd in soft focus,
// Duda (20) in front with a rim light, two sale bags and a party hat; the friends a step behind. The title is
// extruded 3D lettering with a red ribbon. The top 300 px and the bottom ~420 px stay calm for TikTok's UI.
function cv3D(str, x, y, size, o = {}) {   // extruded lettering: side layers, dark outline, gradient face, shine
  ctx.save(); ctx.font = `900 ${size}px ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const w = ctx.measureText(str).width, sc = Math.min(1, (o.maxW || 960) / w); ctx.translate(x, y); ctx.scale(sc, sc);
  const d = o.depth ?? Math.round(size * 0.09);
  ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,0,0,0)'; ctx.shadowBlur = 60; ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, d * 0.5, d); ctx.restore();
  for (let i = d; i >= 1; i--) { ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, i * 0.5, i); ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, i * 0.5, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); (o.face || [['0', '#fff6c8'], ['0.55', '#ffd23f'], ['1', '#ff9f43']]).forEach(([k, c]) => g.addColorStop(+k, c));
  ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-w, -size, w * 2, size * 0.42); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function cvHouse(x, y, w, h, c, trim, R) {   // a colonial facade: bottom-left (x, y)
  cbShape(cbP.rr(x, y - h, w, h, 6), c, { bb: [y - h, y], shade: 8, lw: 5 });
  cbShape(cbP.rr(x - 8, y - h - 22, w + 16, 26, 6), trim, { flat: true, shade: 0, lw: 5 });
  const cols = Math.max(2, Math.round(w / 90)), rows = Math.max(2, Math.floor((h - 40) / 120)), cw = w / cols;
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const wx = x + cw * k + cw * 0.22, wy = y - h + 40 + r * 120, ww = cw * 0.56, wh = 78, lit = R.r(0, 1) < 0.65;
    if (lit) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(wx + ww / 2, wy + wh / 2, 70, '#ffc46a', 0.35); ctx.restore(); }
    cbShape(cbP.rr(wx - 6, wy - 6, ww + 12, wh + 12, ww / 2), trim, { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(wx, wy, ww, wh, ww / 2.4), lit ? '#ffd88a' : '#3b2b5e', { flat: true, shade: 0, lw: 3 });
    if (r > 0 && k % 2 === 0) { ctx.fillStyle = CB.line; ctx.fillRect(wx - 14, wy + wh + 4, ww + 28, 6); for (let j = 0; j <= 5; j++) ctx.fillRect(wx - 12 + j * (ww + 24) / 5, wy + wh - 22, 4, 26); }
  }
}
function drawCover(cv) {
  // A cosy Christmas living room at night, seen in September's joke: Jonas (9) in Papa's huge ugly sweater, shocked,
  // holding a Lebkuchenherz; Papa behind him laughing; the tree and fairy lights in soft focus; a "SEP 9" badge.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.62, HZ = 1180;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#13204a'); g.addColorStop(0.45, '#2c3f7a'); g.addColorStop(0.8, '#6a4a6a'); g.addColorStop(1, '#2a1a2a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  L25(0.2, () => {
    cbWindow(620, 260, 420, 520, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#0d1634'); g2.addColorStop(1, '#30447a'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x, y + h - 70, w, 70); }, { cross: true, frame: '#f4ead8' });
    cbTree(250, HZ + 40, 1.25, lt);
    cbShape(cbP.rr(-40, HZ - 10, W + 80, H - HZ + 10, 0), '#5e4434', { flat: true, shade: 0, lw: 0, line: false });
  }, 4, 'cvroom');
  cbSnow(lt, 50, 'cv');
  L25(0.4, () => { cbFairyLights(820, lt); cbFairyLights(300, lt); }, 1.5, 'cvlights');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(250, 900, 460, '#ffd77a', 0.5); cbGlow(540, 1100, 520, '#ff8a6a', 0.35); ctx.restore();
  // Papa a step behind, laughing
  L25(0.85, () => personAt(820, 1400, 0.95, PAPA_S({ eyes: 'closed', mouth: 'grin', arms: ['hip', 'wave'], look: -0.5, key: 'cvpapa' })), 1.5, 'cvpapa');
  // the hero with a rim light
  ctx.save(); ctx.fillStyle = 'rgba(20,10,30,0.4)'; ctx.beginPath(); ctx.ellipse(520, 1403, 210, 32, 0, 0, TAU); ctx.fill(); ctx.restore();
  const b = personAt(520, 1400, 1.12, JS(9, { top: XMAS(), eyes: 'wide', mouth: 'o', brows: 0.6, arms: ['front', 'front'], noShadow: true,
    hold: (x, shY) => cbLebkuchenHerz(0, shY + 170, 0.75, 0, 'HAPPY BIRTHDAY') }));
  sparkRing(b.head[0], b.head[1], b.r * 2.1, 8, 20);
  ctx.save(); ctx.translate(150, 1060); ctx.rotate(-0.14); cbSepBadge(0, 0, 1.1, {}); ctx.restore();
  L25(1.4, () => { const R = RNG('fgs'); for (let i = 0; i < 12; i++) cbFlake(i % 2 ? R.r(0, 180) : R.r(900, 1080), R.r(820, 1440), R.r(18, 34)); }, 6, 'cvfg');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 700, W, 800); ctx.clip(); bokeh25('cvs', 14, ['255,210,120', '255,120,100', '150,200,255'], 0.22, 20, 70); ctx.restore();
  const bg = ctx.createLinearGradient(0, 1480, 0, H); bg.addColorStop(0, 'rgba(26,15,30,0)'); bg.addColorStop(0.45, 'rgba(26,15,30,0.78)'); bg.addColorStop(1, 'rgba(26,15,30,0.95)'); ctx.fillStyle = bg; ctx.fillRect(0, 1480, W, H - 1480);
  const tg = ctx.createLinearGradient(0, 0, 0, 320); tg.addColorStop(0, 'rgba(10,15,40,0.85)'); tg.addColorStop(1, 'rgba(10,15,40,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 320);
  // the title: a white kicker, SEPTEMBER in big icy-blue 3D letters, a red ribbon
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 520, 520, '#7fb0ff', 0.4); ctx.restore();
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.03); ctx.translate(-540, 0);
  cv3D('WARUM ES BLÖD IST,', 540, 410, 78, { face: [['0', '#ffffff'], ['1', '#dfe8ff']], side: '#1f3f8a', maxW: 820 });
  cv3D('IM SEPTEMBER', 540, 575, 150, { face: [['0', '#ffffff'], ['0.5', '#a8d0ff'], ['1', '#4f8fff']], side: '#1a2f6a', glow: 'rgba(120,170,255,0.7)', maxW: 980 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 680); ctx.rotate(0.02);
  for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * 300, -30], [sx * 410, -30], [sx * 375, 10], [sx * 410, 50], [sx * 300, 50]]), '#8a1f22', { flat: true, shade: 0, lw: 6 });
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#d8322c'; ctx.beginPath(); ctx.roundRect(-330, -52, 660, 96, 14); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('GEBOREN ZU SEIN', 0, 18, 58, { color: '#fff', stroke: 10 });
  ctx.restore();
  for (const [x, y, r] of [[95, 560, 16], [985, 540, 18], [140, 760, 12], [950, 780, 14]]) cbSparkle(x, y, r);
  vignette25(0.3);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
