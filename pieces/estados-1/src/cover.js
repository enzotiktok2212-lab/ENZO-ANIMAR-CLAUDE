// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Times 1» v2 — professional thumbnail look: a night stadium BLURRED behind (depth), floodlight glow, warm rim light
// on the hero (the Palmeiras fan hugging the palm tree, big in front), the Grêmio granny with the baby and the Flamengo
// «Dutchman» smaller at the sides; real crests with one word each; title in Anton, italic, 3D extrusion and gradient.
// SAFE ZONES (TikTok): faces, tags and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvText(str, x, y, size, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.12, 1, 0, 0);
  ctx.font = `${size}px Anton, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const m = ctx.measureText(str).width, k = Math.min(1, (o.maxW || 940) / m); ctx.scale(k, k);
  const d = Math.round(size * 0.07);
  for (let i = d; i > 0; i--) { ctx.fillStyle = o.deep || '#0a1a10'; ctx.fillText(str, i * 0.6, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#06100a'; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.beginPath(); ctx.rect(-m, -size * 0.78, 2 * m, size * 0.2); ctx.clip(); ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function cvTag(x, y, k, word, c) {
  ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  cbShape(cbP.ell(0, 0, 70, 70), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke();
  t1LogoImg(k, 0, 0, 104);
  ctx.restore();
  cvText(word, x, y + 135, 66, ['#ffffff', '#dfe6ee'], { maxW: 300 });
}
function cvWord(x, y, word, c) { cvText(word, x, y, 72, ['#ffffff', '#dfe6ee'], { maxW: 330, deep: c }); }
function drawCover(cv, kind = 'card') {
  // «Estados 1» — the SOBRENOMES series look: title plaque on ropes, wooden boards «STATE / = WHO YOU ARE», a sharp
  // sunny scene, the cast big at the bottom DOING the thing: the carioca's Pinocchio nose grows, the mineiro hugs his
  // sock of money, the capixaba runs off with the sack and the neighbour's Wi-Fi. SAFE ZONES: y 280..1480, x < 940.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  // ---- Copacabana at golden hour: warm sky, low sun, Sugarloaf, waves, beach umbrellas, people, palms, the wavy calçadão
  s5Grad(['#ff8a5a', '#ffb878', '#ffe6b8']); s5Sun(800, 860, 85, 0.6, '#fff0a0'); s5Clouds(0.6, 300, 4, 0.8);
  cbRioMountains({}); svSea(1150);
  for (let k = 0; k < 6; k++) { ctx.globalAlpha = 0.55; cbLine([[ -40 + k * 210, 1175 + (k % 2) * 30], [60 + k * 210, 1175 + (k % 2) * 30]], { w: 5, c: '#ffffff' }); ctx.globalAlpha = 1; }
  s5Ground(1270, '#f6d49a', '#e8c082', {});
  const umb = (x, y, s, c1, c2) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [8, -260]], { w: 10, c: '#f2f2f2' });
    for (let i = 0; i < 6; i++) { const a0 = Math.PI + i * Math.PI / 6, a1 = a0 + Math.PI / 6; cbShape(() => { ctx.moveTo(8, -260); ctx.lineTo(8 + Math.cos(a0) * 190, -250 + Math.sin(a0) * 80); ctx.lineTo(8 + Math.cos(a1) * 190, -250 + Math.sin(a1) * 80); ctx.closePath(); }, i % 2 ? c1 : c2, { flat: true, shade: 0, lw: 4 }); }
    ctx.restore(); };
  umb(110, 1330, 0.8, '#e0302a', '#ffffff'); umb(380, 1310, 0.6, '#2a8ad8', '#ffd23f'); umb(700, 1315, 0.65, '#3cc46a', '#ffffff'); umb(990, 1335, 0.8, '#ff8a2a', '#ffd23f');
  // background people having fun (small, soft)
  { ctx.save(); ctx.globalAlpha = 0.9; const R = RNG('covx');
    [[250, 1340, 0], [470, 1330, 1], [610, 1345, 2], [830, 1335, 3]].forEach(([x, y, i]) => hum(x, y, 0.42, P_(extra(i + 4), { focus: null, eyes: 'happy', mouth: 'grin', arms: i % 2 ? ['up', 'up'] : ['wave', 'hip'], flip: i % 2 === 1, noShadow: true })));
    ctx.restore(); }
  cbFlagBR(180, 1080, 0.9);
  // the calçadão: white stone with the black waves
  { const y0 = 1640; ctx.fillStyle = '#f4efe6'; ctx.fillRect(0, y0, W, H - y0); ctx.strokeStyle = '#2b2b30'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = -40; x <= W + 40; x += 10) { const y = y0 + 50 + r * 75 + Math.sin(x / 70 + r * Math.PI) * 22; x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    cbLine([[0, y0], [W, y0]], { w: 8, c: '#c8b898' }); }
  cbPalm(20, 1660, 0.85, 0.6); cbPalm(1060, 1660, 0.85, 0.6, true);
  // warm light behind the hero
  { const g = ctx.createRadialGradient(540, 1200, 40, 540, 1200, 600); g.addColorStop(0, 'rgba(255,240,180,0.5)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, 1500); }
  // ---- left: the mineiro stuffs money into his sock, sweating, eyes to the side — «TÔ LISO!»
  const m = hum(185, 1900, 0.98, P_(E1.mg, { focus: null, eyes: 'open', mouth: 'wavy', brows: -0.5, look: 1, arms: ['hold', 'hold'], noShadow: true }));
  if (m && m.head) { e1Sock(m.head[0] + 10, m.head[1] + m.r * 3.4, 1.05, 0.15); cbSweat(m.head, m.r, 0.3); }
  // ---- right: the capixaba runs off with the neighbour's router (Wi-Fi still beaming) and the sack of money
  const e = hum(880, 1900, 0.98, P_(E1.es, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['hold', 'hold'], lean: 0.1, noShadow: true }));
  if (e && e.head) { e1Mask(e); const h = e.hand(1), h0 = e.hand(-1), cx = (h[0] + h0[0]) / 2, cy = (h[1] + h0[1]) / 2; e1Sack(e.head[0] - 10, e.head[1] + e.r * 6.2, 0.7); e1Router(cx, cy + 25, 0.8, 0.3); e1Wifi(cx + 10, cy - 30, 0.55, 0, 0.1); }
  // ---- the hero: the carioca, foam still in the hair, on the phone «TÔ CHEGANDO!» — and the nose grows
  const r = hum(540, 1840, 1.08, P_(E1.rj, { focus: null, eyes: 'wide', mouth: 'grin', arms: ['hip', [1.95, 2.35]], noShadow: true }));
  if (r && r.head) { e1Foam(r, 0.3); cbPhone(r.head[0] + r.r * 1.05, r.head[1] + r.r * 0.15, 0.4, { rot: 0.25 }); e1Nose(r, 0.6); sparkRing(r.head[0], r.head[1], r.r * 2.0, 7, 18); }
  // ---- speech bubbles (inside the safe zone)
  if (r && r.head) n3Bubble(r.head[0] + 230, r.head[1] - r.r * 0.95, 'TÔ CHEGANDO!', 1, { size: 50, tail: -1 });
  if (m && m.head) n3Bubble(240, m.head[1] - m.r * 1.6, 'TÔ LISO!', 1, { size: 46, tail: -1 });
  if (kind === 'wood') {
  // ---- the boards: CARIOCA big in the middle, MINEIRO and CAPIXABA over their owners
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  board(540, 600, 'CARIOCA', '= MENTIROSO', -0.03, 0.98);
  board(205, 800, 'MINEIRO', '= MÃO DE VACA', -0.07, 0.72);
  board(860, 770, 'CAPIXABA', '= LADRÃO', 0.06, 0.72);
  // ---- title plaque on ropes (the series' look)
  ctx.save(); ctx.translate(540, 395); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(40,20,10,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#7a4a2c'; ctx.beginPath(); ctx.roundRect(-500, -125, 1000, 230, 44); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,231,168,0.7)'; ctx.beginPath(); ctx.roundRect(-472, -98, 944, 176, 32); ctx.stroke(); ctx.restore();
  ctx.font = `92px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, c] of [['O QUE O SEU ESTADO', -22, '#ffe7a8'], ['DIZ SOBRE VOCÊ?', 68, '#ffd23f']]) { const w = ctx.measureText(str).width, k = Math.min(1, 900 / w); ctx.save(); ctx.scale(k, k); ctx.lineWidth = 16; ctx.strokeStyle = '#3a2214'; ctx.strokeText(str, 0, y / k); ctx.fillStyle = c; ctx.fillText(str, 0, y / k); ctx.restore(); }
  ctx.restore();
  for (const x of [120, 960]) cbLine([[x, 0], [x, 290]], { w: 7, c: '#5a3a26' });
  } else {
  // ---- «card» kind (the «VEIO DO XIXI?» look): yellow cards with a black outline, dark + red Lilita text, no wood
  const card = (x, y, rot, w, h, lines) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.textAlign = 'center';
    for (const [str, yy, size, col] of lines) { ctx.font = `${size}px Lilita, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, (w - 60) / m); ctx.save(); ctx.scale(k, k); ctx.fillStyle = col; ctx.fillText(str, 0, yy / k); ctx.restore(); }
    ctx.restore(); };
  card(540, 400, -0.025, 1000, 250, [['O QUE O SEU ESTADO', -30, 80, '#2b2b30'], ['DIZ SOBRE VOCÊ?', 78, 108, '#c4302a']]);
  card(540, 640, 0.02, 560, 170, [['CARIOCA', -12, 66, '#2b2b30'], ['= MENTIROSO', 58, 62, '#c4302a']]);
  card(205, 850, -0.06, 380, 150, [['MINEIRO', -10, 54, '#2b2b30'], ['= MÃO DE VACA', 50, 48, '#c4302a']]);
  card(865, 840, 0.06, 340, 150, [['CAPIXABA', -10, 54, '#2b2b30'], ['= LADRÃO', 50, 52, '#c4302a']]);
  }
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = async (kind) => { await window.FONT_READY; const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c, kind); return c.toDataURL('image/png'); };
