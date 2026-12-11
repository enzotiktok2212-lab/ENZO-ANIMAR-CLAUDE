// =====================================================================
//  SCENES — «Sobrenomes» curto (remake of the @mud.and.crowns format): one action per surname, a "NOME #n" badge on
//  top (render.js drawTag), the hanging sign with "= significado", 2–4 shots per name (p.setup changes the
//  composition), every shot with its own camera move (timeline.js).
// =====================================================================
const BADGE = {};   // scene -> number shown in the "NOME #n" badge

// ---- small props of this piece
function rpStink(x, y, lt, n = 3, c = '#8fc04a') { for (let i = 0; i < n; i++) { const u = mod(lt * 0.8 + i / n, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85; const pts = []; for (let k = 0; k < 7; k++) pts.push([x + (i - (n - 1) / 2) * 60 + Math.sin(k * 1.3 + lt * 4 + i) * 16, y - u * 220 - k * 22]); cbLine(pts, { w: 9, c }); ctx.restore(); } }
function rpTub(x, y, s, liquid = '#e8d24a', lt = 0) {   // wooden tub with a yellow liquid
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 330, 34, 0.35);
  cbShape(cbP.ell(0, -230, 300, 54), liquid, { flat: true, shade: 0, lw: 6 });
  for (let i = 0; i < 4; i++) { const bx = -200 + i * 130 + Math.sin(lt * 3 + i) * 10; cbShape(cbP.ell(bx, -232, 14, 8), 'rgba(255,255,255,0.6)', { flat: true, shade: 0, line: false }); }
  cbShape(() => { ctx.moveTo(-300, -230); ctx.lineTo(-270, 0); ctx.quadraticCurveTo(0, 30, 270, 0); ctx.lineTo(300, -230); ctx.quadraticCurveTo(0, -180, -300, -230); }, '#a8743f', { bb: [-230, 20], shade: 12, lw: 6 });
  for (let i = -3; i <= 3; i++) cbLine([[i * 80, -200 + Math.abs(i) * 2], [i * 74, 14 - Math.abs(i) * 2]], { w: 4, c: 'rgba(70,40,20,0.45)' });
  for (const yy of [-170, -50]) cbLine([[-292, yy], [0, yy + 40], [292, yy]], { w: 12, c: '#5d5f66', smooth: true });
  ctx.restore();
}
function rpBucket(x, y, s, c = '#e8d24a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 100, 16, 0.3); cbShape(cbP.poly([[-80, -150], [80, -150], [64, 0], [-64, 0]]), '#9a6a3a', { bb: [-150, 0], shade: 8 }); cbShape(cbP.ell(0, -150, 80, 18), c, { flat: true, shade: 0, lw: 4 }); for (const yy of [-120, -30]) cbLine([[-76, yy], [76, yy]], { w: 8, c: '#5d5f66' }); ctx.restore(); }
function rpPot(x, y, s, tilt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(tilt); cbShape(cbP.rr(-60, -90, 120, 100, 30), '#e8e4dc', { bb: [-90, 10], shade: 8 }); cbShape(cbP.ell(0, -90, 66, 16), '#d8d2c6', { flat: true, shade: 0, lw: 4 }); ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(70, -45, 26, -1.4, 1.4); ctx.stroke(); ctx.restore(); ctx.restore(); }
function rpPour(x0, y0, x1, y1, u, c = '#f0d84a') { if (u <= 0) return; const pts = []; for (let k = 0; k <= 12; k++) { const v = k / 12 * u; pts.push([lerp(x0, x1, v), y0 + (y1 - y0) * v * v]); } cbLine(pts, { w: 22, c }); cbLine(pts, { w: 8, c: 'rgba(255,255,255,0.5)' }); }
function rpArrowTag(str, x, y, k, rot = -0.1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, 56) + 70; cbShape(cbP.poly([[-w / 2 - 50, 0], [-w / 2, -50], [w / 2, -50], [w / 2, 50], [-w / 2, 50]]), '#ffd23f', { flat: true, shade: 0, lw: 7 }); cbText(str, 20, 20, 56, { color: '#e0403a' }); ctx.restore(); }
function rpHalo(x, y, r, lt) { ctx.save(); ctx.translate(x, y - Math.sin(lt * 3) * 6); cbGlow(0, 0, r * 2.2, '#fff2a8', 0.45); ctx.lineWidth = 12; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.3, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.restore(); }
function rpFruitTree(x, y, s, fruit, seed, leaf = '#5f9a3a') {   // a round tree with fruit: 'pear' | 'olive' | 'berry' | 'acorn'
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.poly([[-34, 0], [-22, -300], [22, -300], [34, 0]]), '#7a5a3a', { bb: [-300, 0], shade: 8 });
  const R = RNG('ft' + seed);
  for (const [bx, by, br] of [[-150, -380, 150], [150, -390, 150], [0, -500, 190], [-60, -330, 130], [80, -320, 130]]) cbShape(cbP.ell(bx, by, br, br * 0.85), leaf, { bb: [by - br, by + br], shade: 14, lw: 5 });
  for (let i = 0; i < 14; i++) { const fx = R.r(-240, 240), fy = R.r(-620, -300);
    if (fruit === 'pear') { cbShape(cbP.smooth([[fx, fy - 30], [fx + 16, fy - 6], [fx + 22, fy + 22], [fx, fy + 32], [fx - 22, fy + 22], [fx - 16, fy - 6]]), '#c8d84a', { bb: [fy - 30, fy + 32], shade: 6, lw: 3.5 }); }
    else if (fruit === 'olive') cbShape(cbP.ell(fx, fy, 13, 18), i % 2 ? '#4a3a5a' : '#7a8a3a', { flat: true, shade: 0, lw: 3 });
    else if (fruit === 'berry') cbShape(cbP.ell(fx, fy, 16, 20), i % 3 ? '#5a2a5a' : '#c4302a', { flat: true, shade: 0, lw: 3 });
    else cbShape(cbP.ell(fx, fy, 14, 18), '#a8743f', { flat: true, shade: 0, lw: 3 }); }
  ctx.restore();
}
function rpOilJar(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 110, 20, 0.3); cbShape(cbP.smooth([[-40, -260], [-60, -200], [-110, -110], [-100, -10], [100, -10], [110, -110], [60, -200], [40, -260]]), '#c8743a', { bb: [-260, 0], shade: 14 }); cbShape(cbP.ell(0, -262, 48, 14), '#8a4a2a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-70, -150, 140, 70, 10), '#f6ead0', { flat: true, shade: 0, lw: 4 }); cbText('AZEITE', 0, -105, 34, { color: '#3f6b2a', stroke: 0 }); ctx.restore(); cbSparkle(x + 80 * s, y - 230 * s, 24 + 8 * Math.sin(lt * 7)); }
function rpCastle(x, y, s, lt, flag = '#2f6fb3') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const stone = '#d8cfbf';
  cbShape(cbP.rr(-320, -380, 640, 380, 4), stone, { bb: [-380, 0], shade: 12, lw: 6 });
  for (const tx of [-360, 260]) { cbShape(cbP.rr(tx, -560, 100, 560, 4), stone, { bb: [-560, 0], shade: 12, lw: 6 }); for (let k = 0; k < 3; k++) cbShape(cbP.rr(tx + k * 36 - 4, -600, 28, 44, 3), stone, { flat: true, shade: 0, lw: 4 }); }
  for (let k = 0; k < 9; k++) cbShape(cbP.rr(-310 + k * 72, -420, 44, 44, 3), stone, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-90, -220, 180, 220, [90, 90, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 });
  for (const tx of [-310, 310]) { cbLine([[tx, -600], [tx, -760]], { w: 8, c: CB.line }); const f = Math.sin(lt * 6 + tx) * 14; cbShape(cbP.poly([[tx, -760], [tx + 130, -735 + f], [tx, -700]]), flag, { flat: true, shade: 0, lw: 5 }); }
  ctx.restore();
}
function rpThistle(x, y, s, seed) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [Math.sin(seed) * 8, -140]], { w: 9, c: '#5f8f34' }); for (const sd of [-1, 1]) cbShape(cbP.poly([[0, -50], [sd * 70, -90], [sd * 40, -70], [sd * 80, -50], [sd * 30, -40]]), '#6f9f3a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(0, -150, 30, 26), '#7aa84a', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 9; i++) cbLine([[-24 + i * 6, -170], [-30 + i * 7.5, -215]], { w: 6, c: '#b06ad8' }); ctx.restore(); }
function rpHorse(x, y, s, lt, o = {}) {   // a simple brown horse, facing right (flip with o.flip)
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 220, 26, 0.3);
  const c = o.c || '#a8642f', st = Math.sin(lt * 6) * (o.walk ? 0.25 : 0);
  for (const [lx, ph] of [[-150, 0], [-100, 1], [110, 1], [160, 0]]) { ctx.save(); ctx.translate(lx, -230); ctx.rotate((ph ? 1 : -1) * st); cbShape(cbP.rr(-17, 0, 34, 232, 12), c, { bb: [0, 232], shade: 6, lw: 4.5 }); cbShape(cbP.rr(-19, 206, 38, 26, 6), '#3a2e2a', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
  cbShape(cbP.ell(0, -300, 220, 105), c, { bb: [-405, -195], shade: 12, lw: 5.5 });
  cbShape(cbP.smooth([[-220, -320], [-275, -240], [-262, -235], [-210, -300]]), '#4a2e1a', { flat: true, shade: 0, lw: 4 });   // tail
  ctx.save(); ctx.translate(170, -360); ctx.rotate(-0.55 + Math.sin(lt * 2) * 0.04);
  cbShape(cbP.rr(-40, -210, 90, 230, 36), c, { bb: [-210, 20], shade: 8, lw: 5 });
  cbShape(cbP.rr(-20, -260, 190, 90, 40), c, { bb: [-260, -170], shade: 8, lw: 5 });   // head
  cbShape(cbP.poly([[-10, -250], [0, -300], [24, -252]]), c, { flat: true, shade: 0, lw: 4 });
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(60, -230, 9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(150, -200, 6, 0, TAU); ctx.fill();
  for (let i = 0; i < 6; i++) cbShape(cbP.ell(-46, -190 + i * 34, 20, 24), '#4a2e1a', { flat: true, shade: 0, lw: 3 });   // mane
  if (o.strap) { cbLine([[-20, -200], [150, -200]], { w: 12, c: '#5a3a1e' }); cbLine([[120, -260], [120, -170]], { w: 12, c: '#5a3a1e' }); }
  ctx.restore();
  if (o.saddle) { cbShape(cbP.rr(-80, -420, 160, 60, 20), '#7a3a1e', { flat: true, shade: 0, lw: 4 }); cbLine([[-30, -370], [-30, -200]], { w: 14, c: '#5a3a1e' }); cbLine([[40, -370], [40, -200]], { w: 14, c: '#5a3a1e' }); }
  ctx.restore();
}
function rpStrap(x, y, len, ang, c = '#7a4a22') { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); cbShape(cbP.rr(0, -14, len, 28, 10), c, { flat: true, shade: 0, lw: 4 }); for (let k = 1; k < len / 50; k++) { ctx.fillStyle = 'rgba(255,230,180,0.6)'; ctx.fillRect(k * 50, -4, 14, 3); } cbShape(cbP.rr(len - 10, -22, 34, 44, 6), '#c8c0b0', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function rpWater(y, lt, c = 'rgba(80,150,200,0.85)') { ctx.save(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-700, H + 400); for (let x = -700; x <= W + 700; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + lt * 4) * 14); ctx.lineTo(W + 700, H + 400); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -700; x <= W + 700; x += 30) { const yy = y + Math.sin(x * 0.02 + lt * 4) * 14; x === -700 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore(); }
function rpPlanet(x, y, r, lt) { cbGlow(x, y, r * 2.4, '#ff7a4a', 0.4); cbShape(cbP.ell(x, y, r, r), '#d8542f', { bb: [y - r, y + r], shade: 16, lw: 6 }); for (const [dx, dy, rr] of [[-0.3, -0.2, 0.18], [0.35, 0.25, 0.14], [0.05, 0.45, 0.1]]) cbShape(cbP.ell(x + dx * r, y + dy * r, rr * r, rr * r * 0.8), '#b8401f', { flat: true, shade: 0, lw: 3 }); }
function rpTable(x, y, w, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const lx of [-w / 2 + 40, w / 2 - 40]) cbShape(cbP.rr(lx - 18, -200, 36, 200, 6), '#7a4a22', { bb: [-200, 0], shade: 5, lw: 4 }); cbShape(cbP.rr(-w / 2, -230, w, 50, 10), '#a8642f', { bb: [-230, -180], shade: 8, lw: 5 }); cbShape(cbP.rr(-w / 2 + 10, -244, w - 20, 22, 8), '#f2e6c8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function rpFood(x, y, i) { if (i % 4 === 0) { cbShape(cbP.ell(x, y, 70, 22), '#e8e4dc', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x, y - 26, 50, 34), '#c8743a', { bb: [y - 60, y + 8], shade: 8 }); } else if (i % 4 === 1) { for (let k = 0; k < 5; k++) cbShape(cbP.ell(x - 40 + k * 20, y - 20 - (k % 2) * 16, 18, 18), ['#e0403a', '#ffd23f', '#7cc44a'][k % 3], { flat: true, shade: 0, lw: 3 }); } else if (i % 4 === 2) { cbShape(cbP.rr(x - 26, y - 110, 52, 110, 14), '#3f8f5a', { bb: [y - 110, y], shade: 6 }); cbShape(cbP.rr(x - 10, y - 140, 20, 34, 4), '#3f8f5a', { flat: true, shade: 0, lw: 3 }); } else { cbShape(cbP.ell(x, y - 30, 64, 40), '#e8b85a', { bb: [y - 70, y + 10], shade: 8 }); cbLine([[x - 40, y - 40], [x + 40, y - 30]], { w: 4, c: '#a8742a' }); } }
function rpFlagES(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -360]], { w: 10, c: CB.line }); const f = (k) => Math.sin(lt * 5 + k) * 12; cbShape(() => { ctx.moveTo(0, -360); ctx.lineTo(240, -350 + f(1)); ctx.lineTo(240, -190 + f(1)); ctx.lineTo(0, -200); ctx.closePath(); }, '#c4302a', { flat: true, shade: 0, lw: 5 }); cbShape(() => { ctx.moveTo(0, -320); ctx.lineTo(240, -310 + f(1)); ctx.lineTo(240, -232 + f(1)); ctx.lineTo(0, -240); ctx.closePath(); }, '#ffd23f', { flat: true, shade: 0, lw: 0, line: false }); ctx.restore(); }
function rpCondo(x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); cbShape(cbP.rr(-260, -520, 520, 520, 8), '#f6f0e8', { bb: [-520, 0], shade: 12, lw: 6 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cbShape(cbP.rr(-220 + c * 115, -490 + r * 115, 80, 80, 6), '#7fd0ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-230, -640, 460, 100, 16), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbText('RESIDENCIAL', 0, -600, 40, { color: '#ffd23f', stroke: 0 }); cbText('COSTA', 0, -556, 46, { color: '#ffffff', stroke: 0 }); ctx.restore(); }
function rpBigQ(x, y, size, lt) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 4) * 0.1); cbText('?', 0, size * 0.36, size, { color: '#ffd23f', stroke: size * 0.14 }); ctx.restore(); }
function rpBook(x, y, s, ang) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(ang); cbShape(cbP.rr(-70, -50, 140, 100, 8), '#b8323a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-60, -44, 120, 88, 4), '#f6ead0', { flat: true, shade: 0, lw: 3 }); cbLine([[0, -44], [0, 44]], { w: 4 }); ctx.restore(); }

// ---- the cast of this piece
const RC = {
  smith: CAST.smith,
  smith2: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.auburn }, beard: CB.hair.auburn, cloth: { type: 'tunic', color: '#6a7a8a', apron: '#5a3a26', apronBib: true, trim: false }, pants: '#4a3a30', key: 'ferraz' },
  smith3: { skin: CB.skin.tan, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#b8843a', apron: '#4a3a30', apronBib: true, trim: false }, hat: 'kerchief', hatC: '#c4302a', pants: '#4a3a30', key: 'caldeira' },
  neighbor: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.brown }, cloth: { type: 'dress', color: '#3f6fb3', apron: '#f2e6c8', trim: '#f2e6c8' }, hat: 'kerchief', hatC: '#f2e6c8', key: 'viz' },
  saintKid: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#f2ece0', trim: '#ffd23f' }, pants: '#5a4a3a', key: 'santos' },
  mom: CAST.mother,
  farmer: { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#e8c14a', pouch: true }, hat: 'straw', pants: '#6b5440', key: 'oli' },
  farmerW: { skin: CB.skin.tan, hair: { style: 'long', color: CB.hair.black }, cloth: { type: 'dress', color: '#c4553a', apron: '#f2e6c8', trim: '#e8c14a' }, hat: 'kerchief', hatC: '#e8c14a', key: 'oliw' },
  noble: CAST.noble,
  lord: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, cloth: { type: 'robe', color: '#6a3aa8', trim: '#e8c14a', cape: '#c4302a', belt: '#e8c14a' }, hat: 'crown', pants: '#e8e0d0', key: 'lord' },
  pereira: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#c8d84a', trim: '#5a7a2a' }, pants: '#5a4a3a', key: 'per' },
  pereiraW: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#8fbf58', apron: '#ffffff', trim: '#ffffff' }, key: 'perw' },
  carvalho: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#7a5a3a', trim: '#c8a24a' }, pants: '#4a3a30', key: 'car' },
  moreira: { skin: CB.skin.dark, hair: { style: 'puffs', color: CB.hair.black, tie: '#b06ad8' }, cloth: { type: 'dress', color: '#7a2a6a', apron: '#f2e6c8', trim: '#f2e6c8' }, key: 'mor' },
  doctor: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, cloth: { type: 'robe', color: '#2b2b30', trim: '#ffffff', belt: false }, key: 'doc' },
  peasant: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#b8843a', trim: '#5a3a26' }, pants: '#5a4a3a', key: 'card' },
  saddler: { skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#4a5a7a', apron: '#7a4a22', apronBib: true, trim: false }, pants: '#4a3a30', key: 'cor' },
  costa: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, cloth: { type: 'tunic', color: '#2f9fd0', trim: '#ffffff' }, pants: '#e8e0d0', key: 'costa' },
  rodrigues: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#c4302a', trim: '#ffd23f', sash: '#ffd23f' }, pants: '#2b2b30', key: 'rod' },
  alvaro: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#2f6fb3', trim: '#ffffff', cape: '#e0a42a' }, key: 'alv' },
  alves: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#7fc0ff', trim: '#ffffff' }, key: 'alves' },
  scholar: CAST.scholar,
  ribeiro: { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#e0a42a' }, pants: '#5a4a3a', key: 'rib' },
  gomes: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#e0a42a', trim: '#7a4a2c', sleeve: CB.skin.tan }, pants: '#4a3a30', key: 'gom' },
  gomesKid: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#7a4a2c', sleeve: CB.skin.tan }, pants: '#4a3a30', key: 'gomk' },
  roman: CAST.roman(0),
  arab: { skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'robe', color: '#f2ece0', sash: '#2f6fb3', belt: '#e0a42a' }, hat: 'kerchief', hatC: '#ffffff', key: 'arab' },
  almeida: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.black }, cloth: { type: 'dress', color: '#2f6fb3', apron: '#f2e6c8', trim: '#e8c14a' }, key: 'alm' },
};

// ---- a smithy backdrop (new: darker, with a water barrel and a chimney)
function setSmithy(lt, seed = 's') {
  svCached('rp-smithy', -900, -700, W + 1800, 3200, () => {
    cbShape(cbP.rr(-900, -700, W + 1800, 1900, 0), '#8a7a6a', { flat: true, shade: 0, line: false });
    const R = RNG('rps'); ctx.save(); ctx.strokeStyle = 'rgba(40,30,25,0.35)'; ctx.lineWidth = 4; for (let r = -8; r < 14; r++) for (let c = -6; c < 14; c++) { ctx.beginPath(); ctx.roundRect(c * 150 + (r % 2) * 75 + R.n(8), 20 + r * 86, 140, 78, 14); ctx.stroke(); } ctx.restore();
    cbShape(cbP.rr(-60, 260, 360, 420, 10), '#3a4a5a', { flat: true, shade: 0, lw: 6 }); for (let k = 0; k < 3; k++) cbLine([[-60 + k * 120, 260], [-60 + k * 120, 680]], { w: 6 }); cbLine([[-60, 470], [300, 470]], { w: 6 });
    for (let i = 0; i < 7; i++) { const tx = 620 + i * 64; cbLine([[tx, 300], [tx, 470 + (i % 3) * 30]], { w: 10, c: '#4a4e57' }); cbShape(cbP.rr(tx - 16, 450 + (i % 3) * 30, 32, 40, 6), '#4a4e57', { flat: true, shade: 0, lw: 3 }); }
    for (let i = 0; i < 4; i++) cbShape(cbP.ell(700 + i * 90, 640, 34, 40), '#6a6e76', { flat: true, shade: 0, lw: 4 });   // horseshoes
    cbShape(cbP.rr(-900, 1150, W + 1800, 1350, 0), '#5a4a3a', { flat: true, shade: 0, lw: 5 });
  });
  cbGlow(150, 1000, 520, '#ff8a2a', 0.28 + 0.08 * Math.sin(lt * 9));
  svForge(150, 1160, lt);
}

// ---------------------------------------------------------------- 1 FERREIRA (hook): the smith stands INSIDE a big tub of pee and cools the red-hot
// iron in it. Clear actions on the words: «Ferreira» he pulls the glowing iron out of the forge; «antepassados» he lifts it
// over the tub; «esfriado» he plunges it in (steam cloud, bubbles, he flinches); «xixi» the neighbour empties her chamber pot
// into the tub — "ECA!" + the arrow "XIXI!".
function rpTubFront(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(() => { ctx.moveTo(-300, -230); ctx.lineTo(-270, 0); ctx.quadraticCurveTo(0, 30, 270, 0); ctx.lineTo(300, -230); ctx.quadraticCurveTo(0, -180, -300, -230); }, '#a8743f', { bb: [-230, 20], shade: 12, lw: 6 });
  for (let i = -3; i <= 3; i++) cbLine([[i * 80, -200 + Math.abs(i) * 2], [i * 74, 14 - Math.abs(i) * 2]], { w: 4, c: 'rgba(70,40,20,0.45)' });
  for (const yy of [-170, -50]) cbLine([[-292, yy], [0, yy + 40], [292, yy]], { w: 12, c: '#5d5f66', smooth: true });
  ctx.restore(); }
function rpTongs(hx, hy, ang, glow) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); cbShape(cbP.rr(-7, 0, 14, 250, 6), '#3a3a40', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(4, 10, 10, 230, 5), '#4a4e57', { flat: true, shade: 0, lw: 2 });
  const c = glow > 0.5 ? '#ff6a2a' : glow > 0.05 ? '#c8502a' : '#4a4e57'; if (glow > 0.05) cbGlow(0, 290, 120, '#ff8a2a', 0.5 * glow); cbShape(cbP.rr(-16, 230, 32, 130, 8), c, { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
function rpSteam(x, y, lt, k) { if (k <= 0) return; for (let i = 0; i < 9; i++) { const u = mod(lt * 1.1 + i / 9, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.85 * k; cbShape(cbP.ell(x + Math.sin(i * 2.3 + lt) * 90 * (0.5 + u), y - u * 520, 60 + u * 90, 44 + u * 60), '#f4f4f4', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
BADGE.ferreira = 1;
scene('ferreira', { z1: 0.92, z2: 1.12, ty: 860 }, (p, lt) => {
  const tF = cue(p, 'Ferreira'), tA = cue(p, 'antepassados'), tE = cue(p, 'esfriado'), tX = cue(p, 'xixi'), tP = tX - 0.75;
  setSmithy(lt);
  const TX = 520, TY = G + 60, TS = 1.0;
  rpTub(TX, TY, TS, '#e8d24a', lt);   // the tub (its liquid surface and back) …
  // the smith, waist-deep in the tub
  let arms, ang, glow, eyes = 'open', mouth = 'flat', red = 0.1, jump = 0;
  if (lt < tF) { arms = ['hip', [1.2, -0.3]]; ang = 1.2; glow = 1; mouth = 'grin'; }                                  // waiting, tongs in the forge
  else if (lt < tA) { const u = EZ.o3(clamp((lt - tF) / 0.5)); arms = ['hip', [lerp(1.3, 1.9, u), -0.4]]; ang = lerp(1.3, 2.4, u); glow = 1; mouth = 'grin'; eyes = 'happy'; }   // pulls it out of the forge
  else if (lt < tE) { const u = EZ.o3(clamp((lt - tA) / 0.5)); arms = ['up', [lerp(1.9, 2.8, u), -0.2]]; ang = lerp(2.4, 3.1, u); glow = 1; eyes = 'wide'; mouth = 'o'; }       // lifts it over the tub
  else { const u = EZ.i3(clamp((lt - tE) / 0.3)); arms = ['up', [lerp(2.8, 1.0, u), -0.3]]; ang = lerp(3.1, 0.25, u); glow = 1 - clamp((lt - tE - 0.3) / 0.8); eyes = 'closed'; mouth = 'grin'; red = 0.3; jump = hitK(lt, tE + 0.3, 0.3) * 40; }   // plunges it in
  if (lt > tX - 0.05) { eyes = 'wide'; mouth = 'shout'; red = 0.5; arms = ['up', 'up']; jump = hitK(lt, tX, 0.35) * 60; }
  const g = hum(TX, TY - 120, 1.0, P_(RC.smith, { focus: 'smith', eyes, mouth, red, arms, jump, noShadow: true, brows: lt > tX ? -0.2 : 0.4,
    hold: lt > tX - 0.05 ? undefined : (hx, hy) => rpTongs(hx, hy, ang, glow) }));
  rpTubFront(TX, TY, TS);   // … and its front, over his legs
  if (lt < tF + 0.4) svSparks(200, 1000, lt, Math.floor(lt * 3) / 3, 10, 3);
  if (lt > tE + 0.25) { rpSteam(TX + 190, TY - 240, lt, 1 - clamp((lt - tE - 1.6) / 0.8)); for (let i = 0; i < 6; i++) { const u = mod(lt * 2 + i / 6, 1); cbShape(cbP.ell(TX - 200 + i * 80, TY - 236 - u * 20, 10 + u * 8, 7 + u * 6), 'rgba(255,255,255,0.75)', { flat: true, shade: 0, lw: 2 }); } }
  if (lt > tE + 0.3 && lt < tX) fx(() => bigText('TSSSS!', 820, 820, 84, inK(lt, tE + 0.3, 0.2), { color: '#ffffff', rot: 0.08 }));
  rpStink(TX, TY - 300, lt, 3);
  if (lt > tP - 0.5) {   // the neighbour comes in and empties her chamber pot into the tub
    const walk = clamp((lt - tP + 0.5) / 0.5), pour = clamp((lt - tP) / 0.45);
    const gn = hum(lerp(1180, 880, EZ.o3(walk)), G + 10, 0.9, P_(RC.neighbor, { focus: walk > 0.9 ? 'viz' : undefined, eyes: 'happy', mouth: 'grin', walk: walk < 1 ? 1.4 : 0, arms: [[-0.9 - pour * 0.7, -0.6], 'hip'] }));
    rpPot(gn.head[0] - 150, gn.head[1] + 150, 0.8, -0.4 - pour * 1.2);
    rpPour(gn.head[0] - 200, gn.head[1] + 140, TX + 180, TY - 240, pour);
  }
  if (lt > tX - 0.05) { say('ECA!', lt, tX - 0.05, { x: 250, y: 760, tx: g.head[0] - 70, ty: g.head[1] - 20, size: 90 }); fx(() => rpArrowTag('XIXI!', 330, 1180, 1.35 * inK(lt, tX, 0.25), -0.12)); }
  sign('FERREIRA', '= FERRO', lt, tF - 0.1);
});
// ---------------------------------------------------------------- 2 FERRAZ e CALDEIRA: the same stinky job — three smiths around the stinking bucket
BADGE.ferraz = 2;
scene('ferraz', { z1: 0.92, z2: 1.2, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setSmithy(lt);
  const pop = (t0) => EZ.back(clamp((sh - t0) / 0.3));
  if (S !== 2) {
    rpBucket(540, G + 60, 1.0); rpStink(540, G - 120, lt, 3);
    const ks = S === 1 ? [pop(0), pop(0.3), pop(0.6)] : [1, 1, 1];
    const cast = [[RC.smith2, 260], [RC.smith, 540], [RC.smith3, 820]];
    cast.forEach(([c, x], i) => { if (ks[i] <= 0) return; ctx.save(); ctx.translate(x, G); ctx.scale(ks[i], ks[i]); ctx.translate(-x, -G);
      hum(x, G - 20, 0.8, P_(c, { focus: c.key, eyes: 'closed', mouth: 'frown', red: 0.3, arms: [i === 1 ? 'hip' : [2.5, -2.3], 'hold'] })); ctx.restore(); });
    if (S === 1) for (const [x, i] of [[260, 0], [820, 2]]) if (ks[i] > 0.9) fx(() => sparkRing(x, G - 350, 110, 8, 18));
  } else {   // close: Ferraz and Caldeira pinch their noses, stink lines
    hum(380, G, 1.0, P_(RC.smith2, { focus: 'ferraz', eyes: 'closed', mouth: 'frown', red: 0.35, arms: [[2.6, -2.4], 'hip'] }));
    hum(720, G + 10, 0.96, P_(RC.smith3, { focus: 'caldeira', eyes: 'wide', mouth: 'o', arms: ['hip', [-2.6, 2.4]] }));
    rpStink(540, G - 300, lt, 4);
  }
  sign('FERRAZ', null, lt, cue(p, 'Ferraz') - 0.1, { dx: -270, y: 330, w: 380 });
  sign('CALDEIRA', null, lt, cue(p, 'Caldeira') - 0.1, { dx: 260, y: 400, w: 400 });
  if (lt > cue(p, 'fedido') - 0.1) fx(() => bigText('FEDIDO!', 540 + shake(lt, cue(p, 'fedido'), 6), 1240, 96, inK(lt, cue(p, 'fedido') - 0.1, 0.2), { color: '#9fd84a', rot: -0.05 }));
});
// ---------------------------------------------------------------- 3 SANTOS: nothing saintly — just born on All Saints' Day
BADGE.santos = 3;
scene('santos', { z1: 0.95, z2: 1.25, ty: 880, closeKey: 'santos' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setVillage(lt, { seed: 'st' });
  if (S === 1) {   // a kid with a halo… pulling a cat's tail / stealing bread
    const g = hum(540, G, 0.95, P_(RC.saintKid, { focus: 'santos', eyes: 'happy', mouth: 'grin', arms: ['hold', 'hip'], hold: (hx, hy) => { cbShape(cbP.ell(hx + 20, hy, 60, 36), '#e8b85a', { bb: [hy - 36, hy + 36], shade: 8 }); } }));
    rpHalo(g.head[0], g.head[1] - g.r * 1.5, g.r * 0.9, lt);
    hum(880, G + 10, 0.85, P_(CAST.scribe, { key: 'baker', eyes: 'wide', mouth: 'shout', red: 0.4, arms: ['point', 'up'] }));
    if (lt > cue(p, 'Nada') - 0.1) fx(() => svBigX(g.head[0], g.head[1] - g.r * 1.5, 150, inK(lt, cue(p, 'Nada') - 0.1, 0.25)));
  } else if (S === 2) {   // the calendar page: 1 NOVEMBRO, Dia de Todos os Santos
    svCalendarPage(540, 980, 1.25, 'NOVEMBRO', '1', 'TODOS OS SANTOS', { c: '#2f6fb3', circle: clamp(sh / 0.6) }); focusAt(540, 980, 220, 'cal');
    for (let i = 0; i < 5; i++) rpHalo(180 + i * 180, 640 + Math.sin(lt * 3 + i) * 20, 60, lt + i);
  } else {   // the baby is born, the mother shows him; the kid gets the stamp SANTOS
    const g = hum(440, G, 0.95, P_(RC.mom, { focus: 'mae', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], hold: (hx, hy) => { cbShape(cbP.ell(hx + 30, hy - 10, 70, 46), '#f2ece0', { bb: [hy - 56, hy + 36], shade: 6 }); cbShape(cbP.ell(hx + 60, hy - 30, 30, 28), CB.skin.tan, { flat: true, shade: 0, lw: 3.5 }); } }));
    svCalendarPage(800, G - 260, 0.7, 'NOV', '1', null, { c: '#2f6fb3', rot: 0.08 });
    rpHalo(g.head[0] + 70, g.head[1] + 60, 40, lt);
  }
  sign('SANTOS', '= DIA DE TODOS OS SANTOS', lt, cue(p, 'Santos') - 0.1);
});
// ---------------------------------------------------------------- 4 OLIVEIRA: the family of the olive trees… and of olive oil
BADGE.oliveira = 4;
function setGrove(lt, seed, fruit = 'olive', leaf = '#7a9a5a') {
  setHill(lt, { seed });
  svCached('grove-' + seed, -500, 300, W + 1000, 1000, () => { for (let i = 0; i < 6; i++) rpFruitTree(-380 + i * 340, 1160, 0.55, fruit, seed + i, leaf); });
}
scene('oliveira', { z1: 0.95, z2: 1.25, ty: 870 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setGrove(lt, 'ol');
  if (S === 1) {   // the family between the olive trees, olives falling on their heads
    rpFruitTree(160, G - 60, 0.85, 'olive', 'o1', '#7a9a5a'); rpFruitTree(930, G - 60, 0.85, 'olive', 'o2', '#7a9a5a');
    const g1 = hum(420, G, 0.92, P_(RC.farmer, { focus: 'oli', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
    const g2 = hum(660, G + 10, 0.86, P_(RC.farmerW, { focus: 'oliw', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'] }));
    for (const [g, ph] of [[g1, 0], [g2, 0.5]]) { const u = mod(lt * 1.4 + ph, 1); cbShape(cbP.ell(g.head[0] + 10, g.head[1] - g.r * 3 + u * g.r * 2, 14, 19), '#4a3a5a', { flat: true, shade: 0, lw: 3 }); }
  } else if (S === 2) {   // picking olives into a basket
    rpFruitTree(540, G - 80, 1.0, 'olive', 'o3', '#7a9a5a');
    hum(400, G, 0.95, P_(RC.farmerW, { focus: 'oliw', eyes: 'open', mouth: 'smile', arms: ['up', 'hold'] }));
    cbShape(cbP.ell(700, G - 60, 120, 60), '#c8a24a', { bb: [G - 120, G], shade: 8 }); for (let i = 0; i < 8; i++) cbShape(cbP.ell(630 + i * 20, G - 100 - (i % 2) * 10, 13, 17), '#4a3a5a', { flat: true, shade: 0, lw: 3 });
  } else {   // … and the olive oil: a big jar shines
    const ta = cue(p, 'azeite');
    hum(380, G, 0.95, P_(RC.farmer, { focus: 'oli', eyes: lt > ta ? 'wide' : 'happy', mouth: lt > ta ? 'o' : 'grin', arms: ['point', 'hip'] }));
    rpOilJar(720, G + 10, inK(lt, ta - 0.2, 0.3) * 1.3, lt);
  }
  sign('OLIVEIRA', '= OLIVEIRAS', lt, cue(p, 'Oliveira') - 0.1);
});
// ---------------------------------------------------------------- 5 SOUZA: from the name of a river… to one of the most powerful families of Portugal
BADGE.souza = 5;
scene('souza', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  if (S === 1) {   // the river Sousa
    svSky('day'); cbClouds(-100 + mod(lt * 20, 200), 150, 560, 120, 'sz');
    svCached('sz-hills', -500, 300, W + 1000, 900, () => svHills(760));
    svRiver(1080, 900, lt, 0.2);
    cbShape(cbP.rr(-700, 1250, W + 1400, 700, 0), '#8fbf58', { flat: true, shade: 0, lw: 5 });
    svPostSign(260, G, 'RIO SOUSA', null, inK(lt, 0.1, 0.3));
    hum(700, G + 20, 0.9, P_(RC.farmer, { key: 'sz1', focus: 'sz1', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'], hat: 'straw' }));
  } else if (S === 2) {   // the castle with the banners
    svSky('day'); svCached('sz-hills2', -500, 300, W + 1000, 900, () => svHills(820));
    cbShape(cbP.rr(-700, 1150, W + 1400, 900, 0), '#8fbf58', { flat: true, shade: 0, lw: 5 });
    rpCastle(540, 1180, 1.05 + 0.05 * sh, lt, '#2f6fb3'); focusAt(540, 900, 260, 'castle');
    fx(() => sparkRing(540, 760, 380, 10, 22));
  } else {   // the Souza noble, proud, with his cape
    setVillage(lt, { seed: 'sz' });
    hum(540, G, 1.0, P_(RC.noble, { focus: 'noble', eyes: 'open', mouth: 'smile', brows: -0.4, arms: ['hip', 'hip'], key: 'souzaN' }));
    hum(220, G + 20, 0.78, P_(RC.peasant, { key: 'bow1', eyes: 'closed', mouth: 'flat', arms: ['down', 'down'] }));
    hum(860, G + 20, 0.78, P_(RC.farmerW, { key: 'bow2', eyes: 'closed', mouth: 'flat', arms: ['down', 'down'] }));
  }
  sign('SOUZA', S === 1 ? '= RIO SOUSA' : '= FAMÍLIA PODEROSA', lt, cue(p, 'Souza') - 0.1);
});
// ---------------------------------------------------------------- 6 BEZERRA: at first it was the female calf
BADGE.bezerra = 6;
function rpBow(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sd of [-1, 1]) cbShape(cbP.poly([[0, 0], [sd * 60, -36], [sd * 60, 36]]), '#ff6fa8', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, 0, 18, 18), '#ff3f88', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
scene('bezerra', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: 'bz' + S });
  svCached('rp-fence', -400, 900, W + 800, 500, () => { for (let x = -380; x < W + 400; x += 140) cbShape(cbP.rr(x, 1010, 26, 160, 6), '#a8743f', { bb: [1010, 1170], shade: 3, lw: 4 }); for (const y of [1040, 1110]) cbShape(cbP.rr(-400, y, W + 800, 22, 6), '#b8844a', { flat: true, shade: 0, lw: 4 }); });
  const tf = cue(p, 'fêmea');
  if (S === 1) {
    svCalf(560, G + 20, 1.0, lt, { moo: mod(lt, 1.2) < 0.4 }); focusAt(560, G - 200, 160, 'calf');
    hum(250, G, 0.9, P_(CAST.bezerra, { key: 'bzv', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }));
  } else {
    const k = inK(lt, tf - 0.25, 0.3);
    svCalf(540, G + 20, 1.15, lt, { moo: false }); focusAt(540, G - 220, 170, 'calf');
    if (k > 0) { rpBow(540 + 150, G - 330, k * 1.1); for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbHeart ? cbHeart(540 + (i - 1) * 140, G - 450 - u * 200, 26) : cbSparkle(540 + (i - 1) * 140, G - 450 - u * 200, 26); ctx.restore(); } }
    if (lt > tf - 0.1) fx(() => bigText('♀', 860, 900, 150, inK(lt, tf - 0.1, 0.25), { color: '#ff6fa8' }));
  }
  sign('BEZERRA', lt > tf - 0.2 ? '= A BEZERRA (FÊMEA)' : '= BEZERRO?', lt, cue(p, 'Bezerra') - 0.1);
});
// ---------------------------------------------------------------- 7 PEREIRA: they didn't even own the pear tree — they just lived next to it
BADGE.pereira = 7;
scene('pereira', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setGrove(lt, 'pe', 'pear', '#6faa3a');
  if (S === 1) {   // the Pereira couple under the pear tree, eating pears
    rpFruitTree(540, G - 120, 1.05, 'pear', 'p1', '#6faa3a');
    hum(380, G, 0.92, P_(RC.pereira, { focus: 'per', eyes: 'happy', mouth: 'grin', arms: ['hold', 'hip'], hold: (hx, hy) => cbShape(cbP.smooth([[hx, hy - 34], [hx + 18, hy - 8], [hx + 24, hy + 22], [hx, hy + 34], [hx - 24, hy + 22], [hx - 18, hy - 8]]), '#c8d84a', { bb: [hy - 34, hy + 34], shade: 6, lw: 3.5 }) }));
    hum(700, G + 10, 0.88, P_(RC.pereiraW, { focus: 'perw', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hip'] }));
  } else if (S === 2) {   // the lord, owner of the land, shows the deed: "MEU"
    rpFruitTree(760, G - 120, 0.95, 'pear', 'p1', '#6faa3a');
    hum(560, G, 1.0, P_(RC.lord, { focus: 'lord', eyes: 'open', mouth: 'frown', brows: 0.8, red: 0.3, arms: ['point', 'hold'], hold: (hx, hy) => svScroll(hx + 40, hy - 40, 150, 110, 1, () => cbText('MEU', 0, 12, 40, { color: '#c4302a', stroke: 0 })) }));
    hum(220, G + 20, 0.8, P_(RC.pereira, { key: 'per2', eyes: 'wide', mouth: 'o', arms: ['shrug', 'shrug'] }));
  } else {   // they point at their tiny house next to the tree
    svHouse(640, G - 20, 300, 420, { barra: '#c8d84a' });
    rpFruitTree(300, G - 80, 0.9, 'pear', 'p4', '#6faa3a');
    hum(520, G + 30, 0.9, P_(RC.pereira, { focus: 'per', eyes: 'happy', mouth: 'grin', arms: ['point', 'hip'] }));
    hum(380, G + 40, 0.86, P_(RC.pereiraW, { focus: 'perw', eyes: 'happy', mouth: 'smile', arms: ['hip', 'point'] }));
    if (lt > cue(p, 'lado') - 0.2) label('A GENTE MORA ALI', 540, 1220, 50, inK(lt, cue(p, 'lado') - 0.2), '#ffd23f');
  }
  sign('PEREIRA', '= PEREIRA (A ÁRVORE)', lt, cue(p, 'Pereira') - 0.1);
});
// ---------------------------------------------------------------- 8 CARVALHO e MOREIRA: same thing — the oak and the mulberry tree
BADGE.carvalho = 8;
scene('carvalho', { z1: 0.92, z2: 1.2, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  setHill(lt, { seed: 'cm' + S });
  if (S === 1) {
    rpFruitTree(270, G - 60, 0.85, 'acorn', 'c1', '#3f7f2c'); rpFruitTree(810, G - 60, 0.85, 'berry', 'm1', '#5f9a3a');
    hum(270, G + 20, 0.82, P_(RC.carvalho, { focus: 'car', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
    hum(810, G + 20, 0.82, P_(RC.moreira, { focus: 'mor', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] }));
  } else {
    rpFruitTree(540, G - 120, 1.0, 'berry', 'm2', '#5f9a3a');
    hum(400, G, 0.92, P_(RC.carvalho, { focus: 'car', eyes: 'open', mouth: 'flat', arms: ['shrug', 'shrug'] }));
    hum(690, G + 10, 0.9, P_(RC.moreira, { focus: 'mor', eyes: 'open', mouth: 'flat', arms: ['shrug', 'shrug'] }));
    if (lt > cue(p, 'Mesma') - 0.1) fx(() => bigText('MESMA COISA', 540, 1230, 86, inK(lt, cue(p, 'Mesma') - 0.1, 0.25), { color: '#ffffff', rot: -0.03 }));
  }
  sign('CARVALHO', null, lt, cue(p, 'Carvalho') - 0.1, { dx: -260, y: 330, w: 380 });
  sign('MOREIRA', null, lt, cue(p, 'Moreira') - 0.1, { dx: 260, y: 400, w: 380 });
});
// ---------------------------------------------------------------- 9 CARDOSO: sounds like a doctor's name… it was a field full of thorns
BADGE.cardoso = 9;
scene('cardoso', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, tm = cue(p, 'mas');
  if (S === 1 || lt < tm - 0.1) {   // the doctor's office plaque "DR. CARDOSO" + the doctor
    setVillage(lt, { seed: 'cd' });
    cbShape(cbP.rr(620, 700, 380, 160, 14), '#d8c08a', { bb: [700, 860], shade: 8, lw: 6 }); cbText('DR. CARDOSO', 810, 795, 46, { color: CB.line, stroke: 0 });
    hum(420, G, 0.98, P_(RC.doctor, { focus: 'doc', eyes: 'open', mouth: 'smile', brows: -0.3, arms: ['hip', 'point'] }));
    if (lt > cue(p, 'doutor') + 0.1) fx(() => svBigX(810, 780, 220, inK(lt, cue(p, 'doutor') + 0.1, 0.25)));
  } else {   // a peasant hopping across a field of thistles
    setHill(lt, { seed: 'cd2' });
    const R = RNG('th'); for (let i = 0; i < 16; i++) rpThistle(R.r(-200, 1280), G - 180 + (i % 4) * 40, 0.9, i);
    const jump = Math.abs(Math.sin(lt * 7)) * 120;
    hum(540, G, 0.95, P_(RC.peasant, { focus: 'card', eyes: 'wide', mouth: 'shout', red: 0.5, arms: ['up', 'up'], jump }));
    for (let i = 0; i < 6; i++) rpThistle(80 + i * 190, G + 120, 1.1, i + 20);
    if (lt > cue(p, 'espinho') - 0.1) say('AI! AI!', lt, cue(p, 'espinho') - 0.1, { x: 820, y: 700, tx: 640, ty: 820, size: 64 });
  }
  sign('CARDOSO', lt > tm ? '= CHEIO DE ESPINHO' : '= DOUTOR?', lt, cue(p, 'Cardoso') - 0.1);
});
// ---------------------------------------------------------------- 10 CORREIA: made the leather straps for the lord's horses
BADGE.correia = 10;
scene('correia', { z1: 0.92, z2: 1.2, ty: 880, closeKey: 'cor' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svCached('rp-stable', -500, 0, W + 1000, 1800, () => {
    svSky('day');
    cbShape(cbP.rr(-500, 260, W + 1000, 900, 0), '#a8743f', { flat: true, shade: 0, lw: 5 }); for (let x = -480; x < W + 500; x += 90) cbLine([[x, 260], [x, 1160]], { w: 4, c: 'rgba(70,40,20,0.4)' });
    cbShape(cbP.poly([[-500, 260], [540, 60], [W + 500, 260]]), '#8a3a2a', { flat: true, shade: 0, lw: 6 });
    for (let i = 0; i < 8; i++) rpStrap(-200 + i * 170, 420 + (i % 2) * 40, 200, 1.45, i % 2 ? '#7a4a22' : '#5a3a1e');
    cbShape(cbP.rr(-500, 1150, W + 1000, 650, 0), '#c8a870', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 6; i++) cbShape(cbP.rr(-300 + i * 300, 1150, 160, 90, 10), '#e8c14a', { flat: true, shade: 0, lw: 4 });   // hay
  });
  if (S === 1) {   // the saddler cutting a strap at the bench
    hum(420, G, 0.98, P_(RC.saddler, { focus: 'cor', eyes: 'open', mouth: 'smile', arms: ['hold', [0.9 + Math.sin(lt * 8) * 0.2, -0.4]], hold: (hx, hy) => rpStrap(hx - 60, hy, 280, 0.05) }));
    cbShape(cbP.rr(560, G - 280, 420, 60, 10), '#7a4a22', { bb: [G - 280, G - 220], shade: 6 }); for (const lx of [600, 940]) cbShape(cbP.rr(lx - 14, G - 220, 28, 220, 6), '#5a3a1e', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 4; i++) rpStrap(600 + i * 80, G - 300, 120, -0.3 + i * 0.2);
  } else if (S === 2) {   // he puts the bridle on the lord's horse
    rpHorse(560, G + 20, 0.85, lt, { strap: true, saddle: true });
    hum(330, G, 0.95, P_(RC.saddler, { focus: 'cor', eyes: 'happy', mouth: 'grin', arms: ['point', 'hip'] }));
  } else {   // the lord rides away, the saddler proud
    const x = lerp(520, 760, EZ.io(clamp(sh / 1.2)));
    rpHorse(x, G + 20, 0.9, lt, { strap: true, saddle: true, walk: true });
    hum(x - 10, G - 330, 0.72, P_(RC.lord, { key: 'rider', focus: 'rider', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'], noShadow: true }));
    hum(200, G + 20, 0.82, P_(RC.saddler, { key: 'cor2', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
  }
  sign('CORREIA', '= CORREIA DE COURO', lt, cue(p, 'Correia') - 0.1);
});
// ---------------------------------------------------------------- 11 COSTA: from the hillside… to the name of a beach condo
BADGE.costa = 11;
scene('costa', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, tv = cue(p, 'virou');
  if (lt < tv - 0.1) {   // the little house up on the steep hill, the Costa climbing with a bucket
    svSky('day'); cbClouds(-100 + mod(lt * 20, 200), 150, 560, 120, 'cs');
    cbShape(cbP.poly([[-700, H + 200], [-700, 1500], [200, 1150], [700, 760], [1000, 620], [W + 700, 600], [W + 700, H + 200]]), '#8fbf58', { bb: [600, H], shade: 14, lw: 6 });
    svHouse(780, 640, 260, 360, { barra: '#2f9fd0' });
    const u = mod(sh * 0.3, 1), cx = lerp(220, 560, u), cy = lerp(1290, 990, u);
    hum(cx, cy, 0.85, P_(RC.costa, { focus: 'costa', eyes: 'closed', mouth: 'o', red: 0.5, walk: 1.4, arms: ['hold', 'swing'], hold: (hx, hy) => rpBucket(hx, hy + 120, 0.45, '#7fd0ff') }));
    if (S === 1) fx(() => bigText('UFA!', 300, 820, 80, inK(lt, 0.2, 0.25), { color: '#ffffff', rot: -0.08 }));
  } else {   // the beach, a luxury condo "RESIDENCIAL COSTA"
    setBeach(lt);
    rpCondo(700, G - 60, 0.9, inK(lt, tv - 0.1, 0.35));
    hum(330, G + 20, 0.92, P_(RC.costa, { focus: 'costa', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], glasses: true }));
    fx(() => sparkRing(700, G - 400, 320, 8, 20));
  }
  sign('COSTA', '= ENCOSTA (MORRO)', lt, cue(p, 'Costa') - 0.1);
});
// ---------------------------------------------------------------- 12 RODRIGUES = RODRÍGUEZ: half Spanish
BADGE.rodrigues = 12;
scene('rodrigues', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, tz = cue(p, 'Rodríguez'), te = cue(p, 'espanhol');
  setVillage(lt, { seed: 'rd' });
  if (S === 1) {
    hum(540, G, 1.0, P_(RC.rodrigues, { focus: 'rod', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] }));
  } else {
    rpFlagES(200, G - 40, 1.1, lt);
    const ole = lt > te - 0.1;
    hum(560, G, 1.0, P_(RC.rodrigues, { focus: 'rod', eyes: ole ? 'happy' : 'wide', mouth: ole ? 'shout' : 'o', arms: ole ? ['up', 'up'] : ['shrug', 'shrug'], jump: ole ? hop(sh, 2.5, 30) : 0 }));
    if (ole) fx(() => bigText('¡OLÉ!', 820, 820, 100, inK(lt, te - 0.1, 0.25), { color: '#ffd23f', rot: 0.08 }));
  }
  const flip = lt > tz - 0.05;
  sign(flip ? 'RODRÍGUEZ' : 'RODRIGUES', flip ? '= MEIO ESPANHOL' : '= FILHO DO RODRIGO', lt, cue(p, 'Rodrigues') - 0.1, { seed: flip ? 3 : 1 });
  flashOver(lt, tz - 0.05, 0.2, 0.6);
});
// ---------------------------------------------------------------- 13 ALVES: son of Álvaro… and nobody knows what Álvaro means
BADGE.alves = 13;
scene('alves', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, tn = cue(p, 'ninguém');
  if (lt < tn - 0.1) {   // father Álvaro and son Alves, matching poses
    setVillage(lt, { seed: 'al' });
    hum(390, G, 1.0, P_(RC.alvaro, { focus: 'alv', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }));
    hum(720, G + 20, 0.72, P_(RC.alves, { focus: 'alves', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'], jump: hop(sh, 2, 25) }));
    label('ÁLVARO', 390, 640, 46, inK(lt, cue(p, 'Álvaro') - 0.1), '#ffffff');
  } else {   // two scholars arguing over books, a giant "?"
    svCached('rp-library', -500, 0, W + 1000, 1800, () => { cbShape(cbP.rr(-500, 0, W + 1000, 1200, 0), '#e8d8b8', { flat: true, shade: 0, line: false }); for (let r = 0; r < 4; r++) { cbShape(cbP.rr(-500, 260 + r * 200, W + 1000, 24, 0), '#7a4a22', { flat: true, shade: 0, lw: 4 }); const R = RNG('lib' + r); for (let x = -480; x < W + 480; x += R.r(34, 60)) cbShape(cbP.rr(x, 160 + r * 200, 30, 100, 3), R.pick(['#b8323a', '#2f6fb3', '#3f8f5a', '#e0a42a']), { flat: true, shade: 0, lw: 3 }); } cbShape(cbP.rr(-500, 1150, W + 1000, 650, 0), '#a87a4a', { flat: true, shade: 0, lw: 5 }); });
    hum(330, G, 0.95, P_(RC.scholar, { focus: 'sch', eyes: 'wide', mouth: 'shout', red: 0.4, arms: ['point', 'hold'], hold: (hx, hy) => rpBook(hx, hy, 0.8, -0.3) }));
    hum(760, G, 0.95, P_(CAST.scribe, { focus: 'scribe', eyes: 'open', mouth: 'shout', red: 0.4, brows: 0.8, arms: ['hold', 'point'], hold: (hx, hy) => rpBook(hx, hy, 0.8, 0.3) }));
    fx(() => rpBigQ(540, 760, 220 * inK(lt, tn - 0.1, 0.3), lt));
  }
  sign('ALVES', '= FILHO DO ÁLVARO', lt, cue(p, 'Alves') - 0.1);
});
// ---------------------------------------------------------------- 14 RIBEIRO: first to have water… and first to flood
BADGE.ribeiro = 14;
scene('ribeiro', { z1: 0.95, z2: 1.25, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, ta = cue(p, 'alagar');
  setHill(lt, { seed: 'rb' });
  svHouse(560, 1180, 330, 440, { barra: '#3f8f5a' });
  const rise = clamp((lt - ta + 0.5) / 0.9);
  if (S === 1 || lt < ta - 0.5) {   // a happy morning at the stream: water in the bucket
    svRiver(1300, 700, lt, 0);
    hum(380, G - 40, 0.92, P_(RC.ribeiro, { focus: 'rib', eyes: 'happy', mouth: 'grin', arms: ['hold', 'wave'], hold: (hx, hy) => rpBucket(hx, hy + 120, 0.45, '#7fd0ff') }));
  } else {   // the stream rises: the family on the roof
    rpWater(lerp(1320, 1020, EZ.o3(rise)), lt);
    hum(720, 790, 0.78, P_(RC.ribeiro, { focus: 'rib', eyes: 'wide', mouth: 'shout', red: 0.3, arms: ['up', 'up'], noShadow: true }));
    cbShape(cbP.rr(200 + Math.sin(lt * 2) * 30, lerp(1290, 990, EZ.o3(rise)) - 30, 140, 40, 14), '#a8743f', { flat: true, shade: 0, lw: 4 });   // a floating plank
    if (lt > ta) say('SOCORRO!', lt, ta, { x: 420, y: 560, tx: 640, ty: 700, size: 60 });
  }
  sign('RIBEIRO', '= RIACHO', lt, cue(p, 'Ribeiro') - 0.1);
});
// ---------------------------------------------------------------- 15 GOMES: meant… man
BADGE.gomes = 15;
scene('gomes', { z1: 0.95, z2: 1.25, ty: 880, closeKey: 'gom' }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, th = cue(p, 'homem');
  setVillage(lt, { seed: 'gm' });
  const flex = lt > th - 0.1;
  hum(S === 2 ? 540 : 430, G, S === 2 ? 1.05 : 1.0, P_(RC.gomes, { focus: 'gom', eyes: flex ? 'happy' : 'open', mouth: flex ? 'grin' : 'smile', brows: -0.4, arms: flex ? [[2.4, 2.2], [-2.4, -2.2]] : ['hip', 'hip'] }));
  if (S !== 2) hum(760, G + 20, 0.66, P_(RC.gomesKid, { focus: 'gomk', eyes: 'happy', mouth: 'grin', arms: flex ? [[2.4, 2.2], [-2.4, -2.2]] : ['hip', 'hip'], jump: hop(sh, 2, 20) }));
  if (flex) { fx(() => bigText('HOMEM', 540, 1230, 110, inK(lt, th - 0.1, 0.25), { color: '#ffd23f', rot: -0.04 })); fx(() => sparkRing(540, 900, 330, 8, 22)); }
  sign('GOMES', '= HOMEM', lt, cue(p, 'Gomes') - 0.1);
});
// ---------------------------------------------------------------- 16 MARTINS: from Mars, the god of war
BADGE.martins = 16;
scene('martins', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st, tg = cue(p, 'guerra');
  const sk = ctx.createLinearGradient(0, -300, 0, 1300); sk.addColorStop(0, '#3a1a2a'); sk.addColorStop(1, '#d8542f'); ctx.fillStyle = sk; ctx.fillRect(-700, -400, W + 1400, 1700);
  rpPlanet(S === 1 ? 540 : 820, S === 1 ? 760 : 560, S === 1 ? 260 : 170, lt);
  cbShape(cbP.rr(-700, 1200, W + 1400, 800, 0), '#5a2a22', { flat: true, shade: 0, lw: 5 });
  if (S !== 1) {
    hum(480, G, 1.05, P_(RC.roman, { key: 'mars', focus: 'mars', eyes: 'open', mouth: lt > tg ? 'shout' : 'frown', brows: 0.8, arms: ['up', 'hold'], hold: (hx, hy) => svSpear(hx, hy + 40, 0.05, 1.2) }));
    if (lt > tg - 0.05) { flashOver(lt, tg - 0.05, 0.2, 0.7); fx(() => bigText('GUERRA!', 540 + shake(lt, tg, 8), 1240, 110, inK(lt, tg - 0.05, 0.2), { color: '#ff6a3a' })); }
  } else focusAt(540, 760, 260, 'mars');
  sign('MARTINS', '= MARTE', lt, cue(p, 'Martins') - 0.1);
});
// ---------------------------------------------------------------- 17 ALMEIDA: it's Arabic ("the table")
BADGE.almeida = 17;
scene('almeida', { z1: 0.95, z2: 1.2, ty: 880 }, (p, lt) => {
  const S = p.setup, sh = TT - p.st;
  svSky('warm');
  svCached('rp-arab', -500, 300, W + 1000, 1500, () => {
    for (let i = 0; i < 5; i++) { const x = -300 + i * 320; cbShape(cbP.rr(x, 640, 260, 560, 0), '#f2e3c4', { bb: [640, 1200], shade: 10, lw: 5 }); cbShape(cbP.rr(x + 70, 900, 120, 300, [60, 60, 0, 0]), '#2f6fb3', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(x + 130, 640, 90, 70), '#e8c14a', { bb: [570, 710], shade: 8 }); }
    cbShape(cbP.rr(-500, 1150, W + 1000, 700, 0), '#d8b87a', { flat: true, shade: 0, lw: 5 });
  });
  rpTable(540, G - 40, 860, 1);
  for (let i = 0; i < 6; i++) { const k = S === 1 ? EZ.back(clamp((sh - i * 0.12) / 0.3)) : 1; if (k > 0) { ctx.save(); ctx.translate(200 + i * 135, G - 285); ctx.scale(k, k); rpFood(0, 0, i); ctx.restore(); } }
  hum(S === 2 ? 540 : 300, G - 300, 0.8, P_(RC.arab, { focus: 'arab', eyes: 'happy', mouth: 'grin', arms: ['wave', 'point'], noShadow: true }));
  if (S !== 2) hum(780, G - 300, 0.76, P_(RC.almeida, { focus: 'alm', eyes: 'happy', mouth: 'smile', arms: ['hold', 'wave'], noShadow: true }));
  sign('ALMEIDA', '= A MESA (ÁRABE)', lt, cue(p, 'Almeida') - 0.1);
});
// ---------------------------------------------------------------- 18 SILVA (close): the most common of all… means "woods"
BADGE.silvaFim = 18;
scene('silvaFim', { z1: 0.95, z2: 1.3, ty: 820 }, (p, lt) => {
  setForest(lt);
  const S = p.setup, sh = TT - p.st, tm = cue(p, 'mato');
  if (S === 1) {   // a crowd counter: "Nº 1 DO BRASIL"
    svBush(150, G - 10, 1.1, '#4f8f34', 'b1'); svBush(950, G - 20, 1.2, '#4f8f34', 'b2');
    hum(540, G, 1.0, P_(CAST.silvaDad, { focus: 'sd', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'] }));
    fx(() => label('Nº 1 DO BRASIL', 540, 1230, 56, inK(lt, cue(p, 'comum') - 0.1), '#ffd23f'));
  } else {   // the whole family bursts out of the bushes, leaves on their heads
    const pop = EZ.back(clamp((lt - tm + 0.3) / 0.35));
    for (const [x, c, s] of [[330, CAST.silvaDad, 0.92], [560, CAST.silvaMom, 0.86], [770, CAST.silvaKid, 0.62]]) {
      const g = hum(x, G + (1 - pop) * 400, s, P_(c, { focus: c.key, eyes: 'happy', mouth: 'grin', arms: ['wave', 'cheer'] })); leafOnHead(g);
    }
    leafBurst(540, G - 400, lt, tm - 0.3, 18);
    for (const [bx, s] of [[200, 1.4], [880, 1.5], [540, 1.3]]) svBush(bx, G + 110, s, '#3f7f2c', 'sf' + bx);
    if (lt > tm - 0.05) fx(() => bigText('MATO!', 540 + shake(lt, tm, 6), 1240, 120, inK(lt, tm - 0.05, 0.2), { color: '#9fd84a' }));
  }
  svForeground('silvaFim');
  sign('SILVA', '= MATO (SELVA)', lt, cue(p, 'Silva') - 0.1);
});
