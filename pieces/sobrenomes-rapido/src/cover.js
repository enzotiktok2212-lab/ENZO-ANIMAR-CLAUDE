// ---------------------------------------------------------------- the cover (not part of the timeline)
// The village square at golden hour; the four best surnames hang on carved boards around the title, each with its
// "meaning" tag: SILVA = SELVA, FERREIRA = FERRO, LOPES = FILHO DO LOBO, REIS ≠ REI. The Silva father pops out of a
// bush in the middle with a leaf on his head, the smith on one side and the wolf-hooded Lopes on the other.
// Title on top: "O QUE SEU SOBRENOME" / "QUERIA DIZER?" Calm sky on top and calm cobbles below for TikTok's UI.
function drawCover(cv) {
  // Same grammar as the long video's cover (big waist-up cast, carved boards with their "= meaning" tag, warm light, a
  // title on top) but its own look: the village at sunset, a parchment scroll title "O QUE SEU SOBRENOME ESCONDE?",
  // Ferreira in the middle in his tub of pee holding the red-hot tongs (steam + "XIXI!"), the Santos kid with a halo on
  // one side and Rodrigues with the Spanish flag on the other. SAFE ZONES: all that matters in y 280..1480, x < 940.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  // sunset sky + village
  const sk = ctx.createLinearGradient(0, 0, 0, 1300); sk.addColorStop(0, '#5a3a8a'); sk.addColorStop(0.45, '#e86a5a'); sk.addColorStop(1, '#ffc27a'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H);
  cbGlow(540, 1050, 700, '#ffe08a', 0.55);
  ctx.save(); ctx.translate(540, 1080); for (let i = 0; i < 22; i++) { ctx.rotate(TAU / 22); ctx.fillStyle = i % 2 ? 'rgba(255,230,160,0.20)' : 'rgba(255,200,120,0.07)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, -1500); ctx.lineTo(110, -1500); ctx.fill(); } ctx.restore();
  svHills(900, { c1: '#b8687a', c2: '#8a5a7a' });
  { const R = RNG('cov2row'); let x = -260; while (x < W + 200) { const w = R.r(280, 380); svHouse(x, 1330, w, R.r(440, 540), { tile: R.f() > 0.4 }); x += w + 26; } }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,120,140,0.35)'; ctx.fillRect(0, 700, W, 700); ctx.restore();
  svCobbles(1330);
  // side characters (waist-up, big)
  const kid = svHuman(190, 1880, 1.0, P_(RC.saintKid, { eyes: 'happy', mouth: 'grin', arms: ['hold', 'hip'], hold: (hx, hy) => cbShape(cbP.ell(hx + 20, hy, 64, 38), '#e8b85a', { bb: [hy - 38, hy + 38], shade: 8 }) }));
  rpHalo(kid.head[0], kid.head[1] - kid.r * 1.45, kid.r * 0.85, 0.4);
  rpFlagES(1010, 1500, 1.0, 0.4);
  svHuman(880, 1880, 1.0, P_(RC.rodrigues, { eyes: 'happy', mouth: 'shout', arms: ['up', 'hip'], flip: true }));
  // Ferreira in the middle, in the tub, red-hot tongs up, steam
  rpTub(540, 1770, 1.0, '#e8d24a', 0.4);
  const g = svHuman(540, 1730, 0.95, P_(RC.smith, { eyes: 'wide', mouth: 'shout', red: 0.45, brows: -0.2, arms: ['up', [2.2, -0.5]], noShadow: true, hold: (hx, hy) => rpTongs(hx, hy, 2.3, 1) }));
  rpTubFront(540, 1770, 1.0);
  rpStink(540, 1500, 0.6, 3);
  sparkRing(g.head[0], g.head[1], g.r * 2.1, 7, 18);
  rpArrowTag('XIXI!', 300, 1460, 1.05, -0.1);
  // the boards with their meanings, on ropes
  const board = (x, y, name, sub, rot, k) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); for (const sx of [-1, 1]) cbLine([[sx * 120, -700], [sx * 120, -70]], { w: 7, c: '#3a2a2a' }); svBoard(name, sub, Math.max(380, cbTextW(sub, 46) + 110), 180, {}, 0); ctx.restore(); };
  board(205, 770, 'SANTOS', '≠ SANTO', -0.06, 0.7);
  board(870, 760, 'RODRIGUES', '= MEIO ESPANHOL', 0.05, 0.66);
  board(540, 700, 'FERREIRA', '= XIXI?!', -0.02, 0.95);
  // title: a parchment scroll with a wax seal
  ctx.save(); ctx.translate(540, 410); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(40,20,30,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  for (const sx of [-1, 1]) { ctx.fillStyle = '#e8d2a0'; ctx.beginPath(); ctx.ellipse(sx * 480, 0, 40, 140, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#fbf0d4'; ctx.beginPath(); ctx.roundRect(-480, -130, 960, 260, 18); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 480, 0, 40, 140, 0, 0, TAU); ctx.fillStyle = '#e8d2a0'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx * 480, 0, 16, 120, 0, 0, TAU); ctx.lineWidth = 4; ctx.stroke(); ctx.lineWidth = 8; }
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size, col, stroke] of [['O QUE SEU SOBRENOME', -28, 70, '#3a2214', 0], ['ESCONDE?', 92, 132, '#c4302a', 0]]) {
    ctx.font = `700 ${size}px Montserrat, Lilita, ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 880 / m);
    ctx.save(); ctx.scale(k, k); ctx.fillStyle = col; ctx.fillText(str, 0, y / k); ctx.restore(); }
  // wax seal
  ctx.save(); ctx.translate(400, 100); ctx.rotate(0.2); cbShape(cbP.ell(0, 0, 58, 54), '#b8232a', { bb: [-54, 54], shade: 10, lw: 6 }); cbShape(cbP.ell(0, 0, 38, 36), '#d8343a', { flat: true, shade: 0, lw: 3 }); cbText('?', 0, 20, 56, { color: '#ffd8c0', stroke: 0 }); ctx.restore();
  ctx.restore();
  for (const x of [120, 960]) cbLine([[x, 0], [x, 290]], { w: 7, c: '#3a2a2a' });
  const v = ctx.createRadialGradient(540, 960, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(30,10,30,0)'); v.addColorStop(1, 'rgba(30,10,30,0.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
