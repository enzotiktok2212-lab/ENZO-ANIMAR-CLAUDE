// =====================================================================
//  SE VOCÊ FOSSE… 4 — NEYMAR: the places. Every stadium is a different one (sky, stands, crowd colours, roof,
//  floodlights, scoreboard), never two in a row; plus the mountain road in the rain, the maternity, the beach of
//  São Vicente, a TV room, the boardroom in Paris, the desert palace, the tunnel. World: feet on G (1400).
// =====================================================================
const NY_LW0 = -700, NY_LW1 = 1780;
// a stadium bowl. o: sky [3 colours], crowd [colours], stand '#..', roof, night, lights, board (scoreboard text),
// score, clock, ads [colours], flags (fn), tent (Qatar roof), rain, small (Vila Belmiro), confetti
function setStadium(lt, o = {}) {
  const night = o.night !== false, sky = o.sky || (night ? ['#060a1c', '#101a3c', '#23305e'] : ['#7cc4f4', '#a8d8f6', '#dceffa']);
  s5Grad(sky, -900, 700); if (night) s5Stars(40, 0.5); else s5Clouds(lt, 60, 4, 0.8);
  const top = o.small ? 360 : 180, rows = o.small ? 3 : 5, bandH = o.small ? 150 : 150;
  // the roof edge (or the Qatar tent stripes)
  if (o.tent) { for (let k = -6; k < 16; k++) cbShape(cbP.poly([[k * 120 - 40, top - 260], [k * 120 + 80, top - 260], [k * 120 + 100, top + 10], [k * 120 - 60, top + 10]]), k % 2 ? '#7a1a2a' : '#f4ece0', { flat: true, shade: 0, lw: 3 }); }
  else if (!o.small) { cbShape(cbP.smooth([[NY_LW0, top - 60], [540, top - 150], [NY_LW1, top - 60], [NY_LW1, top + 10], [540, top - 80], [NY_LW0, top + 10]]), o.roof || '#c8ccd4', { bb: [top - 150, top + 10], shade: 6, lw: 5 });
    for (let x = -500; x < 1700; x += 160) { ctx.save(); ctx.globalAlpha = night ? 0.9 : 0.5; cbShape(cbP.ell(x, top - 40 - (1 - Math.abs(x - 540) / 1300) * 70, 18, 10), '#fffbe0', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }
  // the stands: curved bands of crowd, each a different shade, the crowd bobbing (dots = heads + shirts)
  const crowd = o.crowd || ['#ffd23f', '#1f8a4a', '#ffffff', '#1f4fb0'];
  for (let r = 0; r < rows; r++) {
    const y = top + r * bandH, sag = 40 + r * 10;
    ctx.save(); cbShape(cbP.smooth([[NY_LW0, y], [540, y + sag], [NY_LW1, y], [NY_LW1, y + bandH], [540, y + bandH + sag], [NY_LW0, y + bandH]]), cbTone(o.stand || '#3a4256', r * 0.05 - 0.1), { flat: true, shade: 0, lw: 3 }); ctx.restore();
    const R = RNG('cr' + r + (o.seed || '')); for (let x = NY_LW0 + 20; x < NY_LW1; x += 34) { const k = (x - 540) / 1240, yy = y + sag * (1 - k * k) + 30 + R.r(0, bandH - 60), j = Math.abs(Math.sin(lt * (4 + R.r(0, 3)) + x)) * (o.calm ? 2 : 9);
      const c = crowd[Math.floor(R.r(0, crowd.length))]; ctx.fillStyle = c; ctx.fillRect(x + R.r(-6, 6), yy - j, 22, 20); ctx.fillStyle = cbMix(c, '#2a1a12', 0.75); ctx.beginPath(); ctx.arc(x + 11, yy - j - 8, 9, 0, TAU); ctx.fill();
      if (o.flash && R.r(0, 1) < 0.03 && mod(lt * 3 + x, 1) < 0.1) cbGlow(x + 11, yy - j, 30, '#ffffff', 0.9); }
  }
  if (o.flags) o.flags(top);
  // floodlight towers
  if (o.lights !== false) for (const x of [-80, 1160]) { cbLine([[x, top - 300], [x, top + 300]], { w: 16, c: '#4a5060' }); cbShape(cbP.rr(x - 110, top - 400, 220, 120, 10), '#3a3f48', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 6; i++) cbShape(cbP.ell(x - 74 + (i % 3) * 74, top - 370 + (i / 3 | 0) * 56, 28, 20), '#fffbe0', { flat: true, shade: 0, lw: 3 }); if (night) { cbGlow(x, top - 340, 300, '#fff6d0', 0.5); cbRays(x, top - 340, 900, 1700, x < 500 ? -0.35 : 0.35, 0.1); } }
  // the scoreboard
  if (o.board) { const bx = 540, by = o.small ? 230 : top - 230; cbShape(cbP.rr(bx - 230, by - 80, 460, 160, 14), '#14141a', { flat: true, shade: 0, lw: 6 }); cbText(o.board, bx, by + 18, 58, { color: o.boardC || '#ffb02e', stroke: 0 });
    if (o.clock) cbText(o.clock, bx, by + 66, 30, { color: '#ff4a3a', stroke: 0 }); }
  // the ad boards (plain LED colours, no brands) and the pitch
  const ay = 1040; const ads = o.ads || ['#1f4fb0', '#e0403a', '#1f8a4a', '#ffd23f'];
  for (let k = 0; k < 14; k++) { const x = NY_LW0 + k * 180 - mod(lt * 40, 180); cbShape(cbP.rr(x, ay - 70, 176, 70, 4), ads[k % ads.length], { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.globalAlpha = 0.5; cbLine([[x + 20, ay - 35], [x + 156, ay - 35]], { w: 10, c: '#ffffff' }); ctx.restore(); }
  for (let i = 0; i < 9; i++) { const y0 = ay + i * i * 9 + i * 20, y1 = ay + (i + 1) * (i + 1) * 9 + (i + 1) * 20; ctx.fillStyle = i % 2 ? (o.grass2 || '#3a9a4e') : (o.grass || '#44ad5a'); ctx.fillRect(-900, y0, W + 1800, y1 - y0 + 2); }
  ctx.fillStyle = o.grass || '#44ad5a'; ctx.fillRect(-900, ay + 81 * 9 + 180, W + 1800, 1600);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-900, ay + 70); ctx.lineTo(W + 900, ay + 70); ctx.stroke(); ctx.restore();
  if (night) { epPool(540, 1400, 700, 200, 'rgba(255,250,220,0.18)'); }
  if (o.rain) cbRainH(lt, 70, 0.6);
  if (o.confetti) cbConfetti('cf' + Math.floor(lt * 2), 50, -200);
}
// a goal (posts, net) for close-ups; side = -1 left / +1 right of the frame; k = net bulge (ball in)
function nyGoal(x, y, s, k = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.55; for (let i = -6; i <= 6; i++) cbLine([[i * 60, -380], [i * 64 + (Math.abs(i) < 3 ? 0 : 0), 0 + k * 30 * (1 - Math.abs(i) / 7)]], { w: 2, c: '#ffffff' }); for (let j = 0; j < 7; j++) cbLine([[-380, -360 + j * 56], [0, -380 + j * 56 + k * 40], [380, -360 + j * 56]], { w: 2, c: '#ffffff', curve: true }); ctx.restore();
  cbShape(cbP.rr(-400, -400, 22, 400, 8), '#f4f4f2', { bb: [-400, 0], shade: 4, lw: 4 }); cbShape(cbP.rr(378, -400, 22, 400, 8), '#f4f4f2', { bb: [-400, 0], shade: 4, lw: 4 }); cbShape(cbP.rr(-400, -410, 800, 22, 8), '#f4f4f2', { flat: true, shade: 0, lw: 4 });
  ctx.restore(); }
// a keeper diving the wrong way (u 0..1)
function nyKeeper(x, y, s, u, P = RIVAL(0, '#2a2a30', '#ffd23f')) { ctx.save(); ctx.translate(x + u * 260, y - Math.sin(u * Math.PI) * 120); ctx.rotate(u * 1.2); hum(0, 0, s, P2(P, { arms: ['up', 'up'], focus: null, mouth: 'o', eyes: 'wide', noShadow: true })); ctx.restore(); }
// ---- the mountain road at night in the rain (Serra do Mar): wet asphalt, guard rail, wipers of headlights, fog
function setSerra(lt, o = {}) {
  s5Grad(['#0a0e1a', '#1a2234', '#2a3448'], -900, 900);
  for (const [y, c, a] of [[520, '#1a2a26', 0.9], [700, '#14221e', 1]]) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-900, y + 900); for (let x = -900; x <= 2000; x += 80) ctx.lineTo(x, y - 160 * Math.abs(Math.sin(x * 0.004 + y)) - 60); ctx.lineTo(2000, y + 900); ctx.closePath(); ctx.fill(); ctx.restore(); }
  for (let k = 0; k < 18; k++) { const R = RNG('tr' + k), x = R.r(-600, 1700), y = R.r(760, 980); cbShape(cbP.poly([[x, y - 160], [x + 50, y], [x - 50, y]]), '#0e1a14', { flat: true, shade: 0, lw: 0, line: false }); }
  s5Haze(1000, 300, '#8aa0b8', 0.35);
  // the road curving down, the white line, the guard rail
  cbShape(cbP.poly([[-900, 1100], [2000, 980], [2000, 1800], [-900, 2200]]), '#23262e', { flat: true, shade: 0, lw: 0 });
  ctx.save(); ctx.setLineDash([60, 50]); ctx.lineDashOffset = -lt * 300; cbLine([[-900, 1500], [2000, 1280]], { w: 10, c: '#f4e8a0' }); ctx.restore();
  for (let x = -900; x < 2000; x += 120) cbLine([[x, 1100 - (x + 900) * 0.04], [x, 1160 - (x + 900) * 0.04]], { w: 8, c: '#9aa2ae' }); cbLine([[-900, 1110], [2000, 990]], { w: 14, c: '#b8c0cc' });
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffeec0'; for (let k = 0; k < 6; k++) ctx.fillRect(-900 + k * 520 - mod(lt * 200, 520), 1560 - k * 40, 260, 6); ctx.restore();
  cbRainH(lt, 110, 0.9); if (o.flash) flashOver(o.flash[0], o.flash[1], 0.2, 0.6, '200,220,255');
}
// ---- the beach of São Vicente at golden hour: wet sand, a kids' match with sandal goalposts
function setSaoVicente(lt) {
  s5Grad(['#ff9a5a', '#ffc98a', '#ffe8c4'], -900, 900); s5Sun(880, 560, 130, lt, '#fff0b8');
  ctx.fillStyle = '#2a6a7a'; ctx.beginPath(); ctx.moveTo(-900, 760); for (let x = -900; x <= 2000; x += 60) ctx.lineTo(x, 720 - 90 * Math.abs(Math.sin(x * 0.003))); ctx.lineTo(2000, 900); ctx.lineTo(-900, 900); ctx.fill();   // Ilha Porchat / hills
  cbSea(900, 200); s5Haze(900, 120, '#fff0d0', 0.4);
  s5Ground(1100, '#f2d4a0', '#e2b878', {}); ctx.save(); ctx.globalAlpha = 0.5; for (let k = 0; k < 4; k++) cbLine([[-900, 1110 + k * 14 + Math.sin(lt * 2 + k) * 6], [2000, 1110 + k * 14 + Math.sin(lt * 2 + k) * 6]], { w: 3, c: '#ffffff' }); ctx.restore();
  for (const x of [-60, 140, 940, 1140]) { cbShape(cbP.rr(x, 1330, 60, 24, 10), ['#2a6ae0', '#ffd23f'][x > 500 ? 1 : 0], { flat: true, shade: 0, lw: 3 }); }   // sandals as goalposts
  for (let k = 0; k < 3; k++) cbPalm(-300 + k * 1900 * 0.5 + (k === 1 ? 900 : 0), 1120, 0.9, lt);
}
// ---- a small TV room at night, the TV glow
function setTVRoom(lt, o = {}) {
  lRoom('#3a3448', '#5a4636', { pattern: 'panel', fy: 1260 }); ctx.save(); ctx.fillStyle = 'rgba(8,6,20,0.45)'; ctx.fillRect(-900, -900, 2900, 3400); ctx.restore();
  epWindow(-80, 260, 260, 320, skyNight, { shaft: false });
  cbShape(cbP.rr(160, 1060, 760, 200, 30), '#7a3a3a', { bb: [1060, 1260], shade: 8 }); cbShape(cbP.rr(140, 940, 800, 160, 40), '#8a4444', { bb: [940, 1100], shade: 8 });
  cbGlow(540, 600, 700, o.glow || '#7ab8ff', 0.35);
}
// ---- a boardroom high over Paris at night: glass wall, the Eiffel tower lit, a long table
function setParisBoard(lt) {
  s5Grad(['#0c1024', '#1a2048', '#3a3060'], -900, 900); s5Stars(30, 0.6);
  for (let k = 0; k < 16; k++) { const R = RNG('pb' + k), x = -600 + k * 160, h = R.r(200, 520); cbShape(cbP.rr(x, 1000 - h, 140, h, 0), '#1a1e34', { flat: true, shade: 0, lw: 0, line: false }); for (let w = 0; w < h / 60; w++) if (R.r(0, 1) < 0.6) cbShape(cbP.rr(x + 20 + (w % 3) * 40, 1000 - h + 30 + Math.floor(w / 3) * 60, 22, 26, 2), '#ffd88a', { flat: true, shade: 0, lw: 0, line: false }); }
  ctx.save(); n4Eiffel(780, 1000, 1.6); ctx.restore(); if (mod(lt, 1) < 0.5) for (let i = 0; i < 10; i++) cbSparkle(700 + RNG('ef' + i).r(0, 160), 560 + RNG('eg' + i).r(0, 420), 10);
  for (let x = -600; x < 1800; x += 360) cbLine([[x, -900], [x, 1240]], { w: 14, c: '#2a2e40' });
  s5Ground(1240, '#2a2424', '#1a1414', {}); cbShape(cbP.rr(-200, 1160, 1480, 90, 20), '#3a2a22', { bb: [1160, 1250], shade: 8 });
}
// ---- a desert palace at dusk: dunes, a gold dome, palms, lanterns
function setDesertPalace(lt) {
  s5Grad(['#3a1a4a', '#c8603a', '#f4b060'], -900, 900); s5Sun(540, 780, 140, lt, '#ffd89a');
  n3Dunes(900, lt);
  cbShape(cbP.rr(-200, 560, 1480, 520, 0), '#f0dcb8', { bb: [560, 1080], shade: 8 }); for (let k = 0; k < 8; k++) { cbShape(cbP.smooth([[-140 + k * 180, 1080], [-140 + k * 180, 760], [-80 + k * 180, 680], [-20 + k * 180, 760], [-20 + k * 180, 1080]]), '#5a3a2a', { bb: [680, 1080], shade: 4 }); cbGlow(-80 + k * 180, 900, 70, '#ffcf6a', 0.5); }
  cbShape(cbP.smooth([[380, 560], [400, 380], [540, 280], [680, 380], [700, 560]]), '#e8b830', { bb: [280, 560], shade: 10 }); cbLine([[540, 280], [540, 200]], { w: 8, c: '#e8b830' }); cbSparkle(560 + Math.sin(lt * 3) * 20, 330, 18);
  for (const x of [-120, 1200]) cbPalm(x, 1180, 1.1, lt);
  s5Ground(1180, '#e8c890', '#d4a868', {}); epGrade('#c86a3a', 0.12, 0.4);
}
// ---- the stadium tunnel: concrete, a light at the end, the pitch glow
function setTunnel(lt) {
  s5Grad(['#1a1c22', '#24262e'], -900, 1400);
  cbShape(cbP.smooth([[140, 1240], [140, 520], [540, 300], [940, 520], [940, 1240]]), '#e8f0ff', { flat: true, shade: 0, lw: 6 }); cbGlow(540, 800, 520, '#dfffe8', 0.6);
  ctx.fillStyle = '#44ad5a'; ctx.fillRect(140, 1120, 800, 120);
  for (let k = 0; k < 6; k++) cbLine([[-900, -200 + k * 260], [140, 520 + k * 120]], { w: 4, c: 'rgba(255,255,255,0.08)' });
  s5Ground(1240, '#3a3c44', '#22242a', {}); epPool(540, 1280, 400, 80, 'rgba(220,255,230,0.3)');
}
// ---- the maternity: a soft room, a window with morning, the crib
function setMaternity(lt) { lRoom('#f4e8ec', '#d8c8b8', { pattern: 'tiles', fy: 1240 }); epWindow(640, 240, 320, 360, skyDay, { ang: -0.4 }); for (let i = 0; i < 3; i++) cbBalloon(150 + i * 90, 420 + Math.sin(lt * 2 + i) * 14, ['#9ac8e8', '#ffffff', '#9ac8e8'][i], 0.9); }
// ---- a phone message (a big chat bubble on a dark phone screen)
function nyPhoneChat(x, y, s, name, msg, k, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.04);
  cbShape(cbP.rr(-260, -480, 520, 960, 60), '#141418', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-236, -440, 472, 880, 40), '#eae4dc', { flat: true, shade: 0, lw: 0 });
  cbShape(cbP.rr(-236, -440, 472, 110, [40, 40, 0, 0]), '#1f8a6a', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.ell(-170, -385, 34, 34), '#d9a275', { flat: true, shade: 0, lw: 3 }); cbText(name, 10, -372, 38, { color: '#ffffff', stroke: 0 });
  if (k > 0) { const u = EZ.back(clamp(k)); ctx.save(); ctx.translate(-30, -120); ctx.scale(u, u); const lines = msg.split('|'); const h = lines.length * 62 + 50;
    cbShape(cbP.rr(-180, -40, 400, h, 26), '#ffffff', { flat: true, shade: 0, lw: 4 }); lines.forEach((l, i) => cbText(l, 20, 20 + i * 62, 44, { color: '#1b1b20', stroke: 0 })); ctx.restore(); }
  else { for (let i = 0; i < 3; i++) cbShape(cbP.ell(-120 + i * 40, -80 + Math.sin(lt * 10 + i) * 6, 12, 12), '#8a8a90', { flat: true, shade: 0, lw: 0 }); }
  ctx.restore(); }
// ---- the World Cup–like trophy silhouette (a generic gold cup, not the real one) on a pedestal
function nyCup(x, y, s, lt, empty = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-150, 120, 300, 260, 12), '#2a2a30', { bb: [120, 380], shade: 8 });
  if (empty) { ctx.save(); ctx.setLineDash([16, 14]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,220,120,0.8)'; ctx.beginPath(); ctx.moveTo(-60, 120); ctx.bezierCurveTo(-120, -40, -40, -260, 0, -300); ctx.bezierCurveTo(40, -260, 120, -40, 60, 120); ctx.stroke(); ctx.restore(); }
  else { cbShape(cbP.smooth([[-60, 120], [-90, 40], [-40, -100], [-90, -220], [0, -320], [90, -220], [40, -100], [90, 40], [60, 120]]), '#f2c440', { bb: [-320, 120], shade: 12 }); cbShape(cbP.ell(0, -240, 70, 70), '#f6d870', { bb: [-310, -170], shade: 6 }); cbSparkle(40 + Math.sin(lt * 4) * 10, -260, 20); }
  ctx.restore(); }
// ---- an X-ray panel (a spine or a knee) with a red crack
function nyXray(x, y, s, kind, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.03);
  cbShape(cbP.rr(-260, -360, 520, 720, 20), '#0c1824', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.globalAlpha = 0.85;
  if (kind === 'spine') { for (let i = 0; i < 9; i++) cbShape(cbP.rr(-60, -300 + i * 68, 120, 52, 18), '#cfe4f4', { flat: true, shade: 0, lw: 3 }); }
  else { cbShape(cbP.rr(-50, -320, 100, 300, 40), '#cfe4f4', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(-46, 20, 92, 300, 40), '#cfe4f4', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(0, 0, 70, 40), '#cfe4f4', { flat: true, shade: 0, lw: 3 }); }
  ctx.restore(); if (k > 0) { const yy = kind === 'spine' ? -300 + 4 * 68 + 26 : 0; cbGlow(0, yy, 120 * k, '#ff3a3a', 0.6); cbLine([[-70, yy - 10], [-20, yy + 12], [10, yy - 14], [70, yy + 10]], { w: 9, c: '#ff3a3a' }); }
  ctx.restore(); }
