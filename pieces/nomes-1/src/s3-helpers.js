// =====================================================================
//  SCENES — «Sobrenomes 3» (remake of the @supposedlyhistory format: Herrera → … → Hidalgo and the bell).
//  Every surname lives in a NEW place (night street, quarry, clock square, beach, battlefield, clay pit, yew forest,
//  archery range, Roman baths, Roman road, tax office, palace hall, farmyard, church, bell tower, presidential balcony),
//  and every shot has a clear action timed on the words (cue). p.setup (1..n) changes the composition of each ~1.1 s shot.
// =====================================================================
const S3 = {};   // small helpers
const sv3 = (p, n) => ((p.setup - 1) % n) + 1;
const tSh = (p) => TT - p.st;   // time inside the shot
const pop3 = (sh, t0, d = 0.3) => EZ.back(clamp((sh - t0) / d));
const onWord = (p, lt, w, from = 0) => lt >= cue(p, w, from) - 0.05;

// ---------------------------------------------------------------- the cast
const C3 = {
  canteiro: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#7a8a9a', sleeve: CB.skin.tan, apron: '#6a5440', apronBib: true, trim: false }, hat: 'kerchief', hatC: '#c8c0b0', pants: '#4a4038', key: 'can' },
  canteiraW: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#b8443a', apron: '#f2e6c8', trim: '#f2e6c8', belt: '#6a4a2a' }, key: 'canw' },
  vizNight: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.grey }, cloth: { type: 'robe', color: '#f2ece0', trim: '#7fb0e0', belt: false }, hat: 'kerchief', hatC: '#7fb0e0', key: 'vzn' },
  vizNight2: { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, beard: CB.hair.grey, cloth: { type: 'robe', color: '#e8d8b0', trim: '#c4553a', belt: false }, key: 'vzn2' },
  english: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#2b3a6a', trim: '#e8c14a', cape: '#8a1a2a', belt: '#2b2b30' }, hat: 'cap', hatC: '#2b2b30', pants: '#e8e0d0', boots: '#2b2b30', key: 'eng' },
  diasDad: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#2b2b30', trim: '#e8c14a', belt: '#8a5a36', sash: '#e8c14a' }, pants: '#2b2b30', boots: '#2b2b30', key: 'ddad' },
  diasMom: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.brown }, cloth: { type: 'dress', color: '#6a3aa8', apron: false, trim: '#e8c14a', belt: '#2b2b30' }, key: 'dmom' },
  diasKid: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#2f6fb3', trim: '#ffffff' }, pants: '#2b2b30', key: 'dkid' },
  diasKid2: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.brown }, cloth: { type: 'dress', color: '#ff9fb5', trim: '#ffffff' }, key: 'dkid2' },
  vieira: { skin: CB.skin.tan, hair: { style: 'long', color: CB.hair.black }, cloth: { type: 'dress', color: '#2fa8c8', apron: '#f2e6c8', trim: '#ffffff' }, hat: 'straw', key: 'vie' },
  kidA: { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#e0a42a', trim: '#7a4a2c' }, pants: '#5a4a3a', key: 'ka' },
  kidB: { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#9be37a', trim: '#3f8f5a' }, pants: '#5a4a3a', key: 'kb' },
  knight: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'armor', under: '#f2ece0', cape: '#c4302a', belt: '#5a3a26' }, hat: 'helmet', pants: '#8a8e96', boots: '#5d5f66', key: 'kni' },
  silva: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, beard: CB.hair.brown, cloth: { type: 'tunic', color: '#4f8a3a', trim: '#e0a42a', pouch: true }, pants: '#6b5440', key: 'sil' },
  silvaW: { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, cloth: { type: 'dress', color: '#7cc44a', apron: '#f2e6c8', trim: '#f2e6c8' }, key: 'silw' },
  barros: { skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#a8643a', trim: '#5a3a26', sleeve: CB.skin.brown }, pants: '#5a3a26', key: 'bar' },
  barrosKid: { skin: CB.skin.brown, hair: { style: 'puffs', color: CB.hair.black, tie: '#ffd23f' }, cloth: { type: 'dress', color: '#c8743a', trim: '#ffd23f' }, key: 'bark' },
  photog: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, glasses: true, cloth: { type: 'tunic', color: '#3a4a7a', trim: '#e8c14a', belt: '#2b2b30' }, hat: 'cap', hatC: '#c4302a', pants: '#2b2b30', key: 'pho' },
  teixeira: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, cloth: { type: 'tunic', color: '#e8c14a', trim: '#7a4a2c' }, hat: 'straw', pants: '#4a5a6a', key: 'tei' },
  archer: (i) => ({ skin: [CB.skin.tan, CB.skin.light, CB.skin.brown][i % 3], hair: { style: 'short', color: CB.hair.brown }, beard: i % 2 ? CB.hair.brown : undefined, cloth: { type: 'tunic', color: ['#3f6b3a', '#4a5a7a', '#7a3a2a'][i % 3], hood: '#2f5a2f', trim: '#c8a24a', belt: '#5a3a26' }, hat: 'hood', hatC: ['#2f5a2f', '#2b3a5a', '#5a2a1a'][i % 3], pants: '#5a4a32', key: 'arc' + i }),
  chavesKid: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, cloth: { type: 'tunic', color: '#8fbf58', trim: '#5a7a2a' }, hat: 'straw', key: 'chk' },
  bather: (i) => ({ skin: [CB.skin.light, CB.skin.tan, CB.skin.brown][i % 3], hair: { style: ['short', 'curly', 'short'][i % 3], color: [CB.hair.black, CB.hair.brown, CB.hair.grey][i % 3] }, beard: i === 2 ? CB.hair.grey : undefined, cloth: { type: 'robe', color: '#f6f0e2', sash: ['#c4302a', '#2f6fb3', '#e0a42a'][i % 3], belt: false }, key: 'bat' + i }),
  emperor: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, cloth: { type: 'robe', color: '#f6f0e2', sash: '#6a3aa8', cape: '#6a3aa8', belt: '#e8c14a' }, hat: 'crown', key: 'emp' },
  chatty: (i) => ({ skin: [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark][i % 4], hair: { style: ['bun', 'short', 'long', 'curly'][i % 4], color: [CB.hair.black, CB.hair.brown, CB.hair.auburn, CB.hair.black][i % 4] }, cloth: { type: i % 2 ? 'tunic' : 'dress', color: ['#c4553a', '#3f8f5a', '#2f6fb3', '#e0a42a'][i % 4], apron: i % 2 ? undefined : '#f2e6c8', trim: '#f2e6c8' }, key: 'ch' + i }),
  taxpayer: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, cloth: { type: 'tunic', color: '#ffffff', trim: '#2f6fb3', belt: '#2b2b30' }, pants: '#2b3a6a', boots: '#2b2b30', key: 'tax' },
  fidalgo: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#6a3aa8', trim: '#e8c14a', cape: '#2f6fb3', belt: '#e8c14a' }, hat: 'cap', hatC: '#2b2b30', pants: '#e8e0d0', boots: '#2b2b30', key: 'fid' },
  king: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, cloth: { type: 'robe', color: '#c4302a', trim: '#e8c14a', cape: '#6a3aa8', belt: '#e8c14a' }, hat: 'crown', key: 'king' },
  collector: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, cloth: { type: 'robe', color: '#3a3a40', trim: '#c8c0b0', belt: '#2b2b30' }, hat: 'cap', hatC: '#2b2b30', key: 'col' },
  farmer7: { skin: CB.skin.tan, hair: { style: 'curly', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#b8843a', trim: '#5a3a26', pouch: true }, hat: 'straw', pants: '#6b5440', key: 'f7' },
  boy: (i) => ({ skin: [CB.skin.tan, CB.skin.light, CB.skin.brown][i % 3], hair: { style: ['messy', 'curly', 'short'][i % 3], color: [CB.hair.black, CB.hair.brown, CB.hair.black][i % 3] }, cloth: { type: 'tunic', color: ['#e0403a', '#2f6fb3', '#3f8f5a', '#e0a42a', '#6a3aa8', '#ff9fb5', '#5bc0ff'][i % 7], trim: '#ffffff' }, pants: '#5a4a3a', key: 'b' + i }),
  priest: { skin: CB.skin.light, hair: { style: 'bald', color: CB.hair.grey }, cloth: { type: 'robe', color: '#1e1e24', trim: '#ffffff', belt: false }, key: 'pri' },
  rebel: (i) => ({ skin: [CB.skin.tan, CB.skin.brown, CB.skin.light, CB.skin.dark][i % 4], hair: { style: ['short', 'curly', 'long', 'short'][i % 4], color: CB.hair.black }, beard: i % 2 ? CB.hair.black : undefined, cloth: { type: i === 2 ? 'dress' : 'tunic', color: ['#f2ece0', '#c4302a', '#3f8f5a', '#e8d8b0'][i % 4], trim: '#5a3a26', sash: ['#3f8f5a', '#ffffff', '#c4302a', '#3f8f5a'][i % 4] }, hat: i % 2 ? 'straw' : undefined, pants: '#e8e0d0', key: 'reb' + i }),
  president: { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, cloth: { type: 'robe', color: '#2b2b30', trim: '#ffffff', sash: '#3f8f5a', belt: false }, key: 'pres' },
};

// ---------------------------------------------------------------- props of this piece
function s3Hammer(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbShape(cbP.rr(-8, -10, 16, 190, 6), '#8a5a36', { bb: [-10, 180], shade: 3, lw: 3.5 }); cbShape(cbP.rr(-48, 160, 96, 54, 10), '#5d5f66', { bb: [160, 214], shade: 5, lw: 4 }); ctx.restore(); }
function s3Chips(x, y, lt, t0, n = 8, c = '#c8c0b0') { const u = lt - t0; if (u < 0 || u > 0.7) return; const R = RNG('ch' + Math.round(t0 * 10)); for (let i = 0; i < n; i++) { const a = -Math.PI * R.r(0.1, 0.9), v = R.r(260, 560); ctx.save(); ctx.translate(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 700 * u * u); ctx.rotate(u * 9 + i); ctx.globalAlpha = 1 - u / 0.7; cbShape(cbP.poly([[-10, -8], [12, -6], [8, 9], [-9, 7]]), c, { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function s3Boulder(x, y, r, rot = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); cbShape(cbP.smooth([[-r, 0.1 * r], [-0.8 * r, -0.7 * r], [-0.1 * r, -r], [0.7 * r, -0.75 * r], [r, 0], [0.75 * r, 0.75 * r], [-0.1 * r, r], [-0.8 * r, 0.7 * r]]), o.c || '#a8a29a', { bb: [-r, r], shade: 16, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = '#4a4440'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-0.4 * r, -0.4 * r); ctx.lineTo(-0.1 * r, -0.1 * r); ctx.lineTo(-0.2 * r, 0.3 * r); ctx.moveTo(0.3 * r, -0.5 * r); ctx.lineTo(0.45 * r, -0.2 * r); ctx.stroke(); ctx.restore();
  if (o.face) { ctx.save(); ctx.rotate(-rot); cbShape(cbP.rr(-0.55 * r, -0.35 * r, 0.5 * r, 0.25 * r, 0.1 * r), '#1e1e24', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(0.05 * r, -0.35 * r, 0.5 * r, 0.25 * r, 0.1 * r), '#1e1e24', { flat: true, shade: 0, lw: 4 }); cbLine([[-0.05 * r, -0.25 * r], [0.05 * r, -0.25 * r]], { w: 5 }); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, 0.15 * r, 0.3 * r, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function s3Lantern(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbGlow(0, 0, 260, '#ffc867', 0.55 + 0.08 * Math.sin(lt * 11)); cbShape(cbP.rr(-40, -60, 80, 110, 10), '#3a3a40', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-28, -48, 56, 86, 6), '#ffd27a', { flat: true, shade: 0, lw: 3 }); cbFlame(0, 20, 0.5, 1, Math.sin(lt * 7) * 0.2); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, -70, 26, Math.PI, 0); ctx.stroke(); ctx.restore(); }
function s3Shell(x, y, s, rot = 0, c = '#ffb48a') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(() => { ctx.moveTo(0, 60); for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; ctx.quadraticCurveTo(Math.cos(a - 0.2) * 130, -20 + Math.sin(a - 0.2) * 130, Math.cos(a) * 120, -20 + Math.sin(a) * 120); } ctx.closePath(); }, c, { bb: [-140, 60], shade: 10, lw: 5 });
  for (let i = 0; i <= 6; i++) { const a = Math.PI * 1.1 + i / 6 * Math.PI * 0.8; cbLine([[0, 55], [Math.cos(a) * 110, -20 + Math.sin(a) * 110]], { w: 4, c: 'rgba(120,60,40,0.55)' }); }
  cbShape(cbP.poly([[-40, 50], [40, 50], [26, 80], [-26, 80]]), cbTone(c, -0.15), { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function s3Shield(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.smooth([[-120, -150], [120, -150], [120, 10], [0, 160], [-120, 10]]), '#f6f0e2', { bb: [-150, 160], shade: 10, lw: 6 }); s3Shell(0, 0, 0.62, 0, '#e0403a'); ctx.restore(); }
function s3Sword(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbShape(cbP.rr(-12, -40, 24, 60, 6), '#5a3a26', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.rr(-50, 14, 100, 18, 6), '#c8a24a', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.poly([[-14, 32], [14, 32], [10, 330], [0, 360], [-10, 330]]), '#dfe3ea', { bb: [32, 360], shade: 6, lw: 4 }); ctx.restore(); }
function s3Banner(x, y, s, lt, c = '#c4302a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -620]], { w: 12, c: '#5a3a26' }); const f = (k) => Math.sin(lt * 5 + k) * 16; cbShape(() => { ctx.moveTo(6, -610); ctx.lineTo(220, -600 + f(1)); ctx.lineTo(180, -500 + f(2)); ctx.lineTo(220, -400 + f(3)); ctx.lineTo(6, -410); ctx.closePath(); }, c, { flat: true, shade: 0, lw: 5 }); s3Shell(105, -505, 0.42, 0, '#ffd23f'); ctx.restore(); }
function s3Bow(hx, hy, draw = 0, s = 1) { ctx.save(); ctx.translate(hx, hy); ctx.scale(s, s); ctx.lineWidth = 14; ctx.strokeStyle = '#6a3a1e'; ctx.beginPath(); ctx.arc(-260, 0, 300, -0.95, 0.95); ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#f2ece0'; const tx = Math.cos(0.95) * 300 - 260, ty = Math.sin(0.95) * 300; ctx.beginPath(); ctx.moveTo(tx, -ty); ctx.lineTo(-40 - draw * 160, 0); ctx.lineTo(tx, ty); ctx.stroke(); if (draw > 0.05) { cbLine([[-40 - draw * 160, 0], [120, 0]], { w: 6, c: '#8a5a36' }); cbShape(cbP.poly([[120, -14], [160, 0], [120, 14]]), '#5d5f66', { flat: true, shade: 0, lw: 3 }); } ctx.restore(); }
function s3Arrow(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbLine([[-140, 0], [100, 0]], { w: 7, c: '#8a5a36' }); cbShape(cbP.poly([[100, -15], [145, 0], [100, 15]]), '#5d5f66', { flat: true, shade: 0, lw: 3 }); for (const sd of [-1, 1]) cbShape(cbP.poly([[-140, 0], [-110, 0], [-130, sd * 22], [-150, sd * 22]]), '#e0403a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
function s3Yew(x, y, s, lt, berries = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-50, 0], [-36, -260], [36, -260], [50, 0]]), '#5a3a2a', { bb: [-260, 0], shade: 8 });
  for (let k = 0; k < 6; k++) { const yy = -220 - k * 130, ww = 360 - k * 50; cbShape(cbP.smooth([[-ww, yy + 60], [-ww * 0.6, yy - 70], [0, yy - 120], [ww * 0.6, yy - 70], [ww, yy + 60], [0, yy + 30]]), k % 2 ? '#1f4a2f' : '#245638', { bb: [yy - 120, yy + 60], shade: 10, lw: 5 }); }
  if (berries) { const R = RNG('yb'); for (let i = 0; i < 26; i++) { const bx = R.r(-300, 300), by = R.r(-900, -200); if (Math.abs(bx) > 340 + by * 0.2) continue; cbShape(cbP.ell(bx, by, 13, 13), '#e0203a', { flat: true, shade: 0, lw: 2.5 }); cbShape(cbP.ell(bx - 4, by - 4, 4, 4), '#ff9aa0', { flat: true, shade: 0, line: false }); } }
  ctx.restore(); }
function s3Barrel(x, y, s, lid = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 160, 22, 0.3); cbShape(cbP.smooth([[-130, -340], [-150, -170], [-130, 0], [130, 0], [150, -170], [130, -340]]), '#a8743f', { bb: [-340, 0], shade: 12, lw: 6 }); for (const yy of [-300, -60]) cbLine([[-138, yy], [0, yy + 14], [138, yy]], { w: 14, c: '#5d5f66', smooth: true }); for (let i = -2; i <= 2; i++) cbLine([[i * 52, -330], [i * 58, -10]], { w: 4, c: 'rgba(70,40,20,0.45)' });
  if (lid !== null) { ctx.save(); ctx.translate(-40 * lid, -345 - 140 * lid); ctx.rotate(-0.8 * lid); cbShape(cbP.ell(0, 0, 132, 26), '#8a5a36', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  ctx.restore(); }
function s3Colosseum(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#e2cfa8';
  cbShape(cbP.smooth([[-700, 0], [-680, -560], [0, -640], [560, -600], [600, -330], [700, 0]]), c, { bb: [-640, 0], shade: 14, lw: 6 });
  ctx.save(); ctx.beginPath(); cbP.smooth([[-700, 0], [-680, -560], [0, -640], [560, -600], [600, -330], [700, 0]])(); ctx.clip();
  for (let r = 0; r < 4; r++) { const yy = -120 - r * 140; for (let k = -6; k <= 6; k++) { const ax = k * 104; cbShape(cbP.rr(ax - 32, yy - 10, 64, r === 3 ? 50 : 96, [32, 32, 0, 0]), r === 3 ? cbTone(c, -0.1) : '#6a5a48', { flat: true, shade: 0, lw: 3.5 }); } cbLine([[-720, yy + 98], [720, yy + 98]], { w: 5, c: 'rgba(90,70,50,0.6)' }); }
  ctx.restore(); ctx.restore(); }
function s3Steam(x, y, lt, w = 600, n = 10, a = 0.55) { for (let i = 0; i < n; i++) { const u = mod(lt * 0.5 + i / n, 1); ctx.save(); ctx.globalAlpha = a * Math.sin(u * Math.PI); cbShape(cbP.ell(x - w / 2 + (i / n) * w + Math.sin(u * 4 + i) * 40, y - u * 420, 60 + u * 70, 40 + u * 40), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); } }
function s3Pool(y, lt, c1 = '#5fd0d8', c2 = '#2a9fb8') { const g = ctx.createLinearGradient(0, y, 0, y + 700); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-700, H + 600); for (let x = -700; x <= W + 700; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.018 + lt * 3) * 10); ctx.lineTo(W + 700, H + 600); ctx.closePath(); ctx.fill(); ctx.restore(); cbLine(Array.from({ length: 50 }, (_, k) => [-700 + k * 52, y + Math.sin((-700 + k * 52) * 0.018 + lt * 3) * 10]), { w: 6, c: 'rgba(255,255,255,0.85)' }); }
function s3Milestone(x, y, s, str, crack = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 200, 26, 0.35); cbShape(cbP.rr(-150, -560, 300, 560, [140, 140, 10, 10]), '#e8dcc0', { bb: [-560, 0], shade: 14, lw: 6 }); cbShape(cbP.rr(-190, -40, 380, 60, 8), '#d8cbb0', { flat: true, shade: 0, lw: 5 });
  ctx.save(); ctx.globalAlpha = 0.3; ctx.strokeStyle = '#6a5a48'; ctx.lineWidth = 4; for (let k = 0; k < crack * 6; k++) { ctx.beginPath(); ctx.moveTo(-120 + k * 50, -500 + k * 40); ctx.lineTo(-90 + k * 50, -440 + k * 40); ctx.lineTo(-110 + k * 50, -400 + k * 40); ctx.stroke(); } ctx.restore();
  const fs = Math.min(110, 250 / Math.max(1, str.length) * 1.9); cbText(str, 0, -300, fs, { color: '#7a6448', stroke: 0 }); cbText('MP · XII', 0, -170, 40, { color: '#9a8a6a', stroke: 0 }); ctx.restore(); }
function s3Lion(x, y, s, lt, o = {}) {   // a lion in a suit (the tax lion), standing
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 150, 24, 0.3);
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 50 - 26, -330, 52, 330, 18), '#2b2b30', { bb: [-330, 0], shade: 6, lw: 4.5 });
  cbShape(cbP.rr(-130, -700, 260, 400, 60), '#2b2b30', { bb: [-700, -300], shade: 10, lw: 5 });
  cbShape(cbP.poly([[-40, -700], [40, -700], [0, -560]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[-14, -680], [14, -680], [10, -560], [0, -540], [-10, -560]]), '#c4302a', { flat: true, shade: 0, lw: 3 });
  const arm = o.arm ?? 0; ctx.save(); ctx.translate(120, -660); ctx.rotate(-0.3 - arm * 1.6); cbShape(cbP.rr(-24, 0, 48, 260, 22), '#2b2b30', { bb: [0, 260], shade: 6, lw: 4.5 }); cbShape(cbP.ell(0, 270, 34, 34), '#e0a42a', { flat: true, shade: 0, lw: 4 }); if (o.hold) o.hold(0, 300); ctx.restore();
  ctx.save(); ctx.translate(-120, -660); ctx.rotate(0.3); cbShape(cbP.rr(-24, 0, 48, 260, 22), '#2b2b30', { bb: [0, 260], shade: 6, lw: 4.5 }); cbShape(cbP.ell(0, 270, 34, 34), '#e0a42a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  ctx.save(); ctx.translate(0, -840); ctx.rotate(Math.sin(lt * 2) * 0.05);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; cbShape(cbP.ell(Math.cos(a) * 140, Math.sin(a) * 140, 70, 60), i % 2 ? '#a8501e' : '#c8642a', { flat: true, shade: 0, lw: 4 }); }
  cbShape(cbP.ell(0, 0, 135, 125), '#e8a83a', { bb: [-125, 125], shade: 10, lw: 5 });
  for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * 100, -100, 34, 30), '#e8a83a', { flat: true, shade: 0, lw: 4 }); }
  const eyes = o.eyes || 'open'; for (const sd of [-1, 1]) { if (eyes === 'closed' || eyes === 'happy') { ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(sd * 48, -20, 18, eyes === 'happy' ? Math.PI + 0.3 : 0.3, eyes === 'happy' ? -0.3 : Math.PI - 0.3); ctx.stroke(); } else { cbShape(cbP.ell(sd * 48, -20, 16, 20), '#2b1f1c', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(sd * 44, -27, 5, 6), '#ffffff', { flat: true, shade: 0, line: false }); } }
  cbShape(cbP.ell(0, 40, 60, 46), '#f6e2b0', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[-20, 18], [20, 18], [0, 40]]), '#5a2a1a', { flat: true, shade: 0, lw: 3 });
  if (o.mouth === 'roar') cbShape(cbP.ell(0, 70, 34, 26), '#7a1a1a', { flat: true, shade: 0, lw: 4 }); else { ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.moveTo(-26, 62); ctx.quadraticCurveTo(0, o.mouth === 'smirk' ? 70 : 76, 26, 58); ctx.stroke(); }
  if (o.glasses) { ctx.lineWidth = 6; ctx.strokeStyle = CB.line; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 48, -20, 32, 0, TAU); ctx.stroke(); } cbLine([[-16, -20], [16, -20]], { w: 6 }); }
  ctx.restore(); if (globalThis.FOCUS && o.focus) focusAt(0, -840, 150, 'lion'); ctx.restore(); }
function s3Desk(x, y, w, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-w / 2, -330, w, 330, 10), '#7a4a2a', { bb: [-330, 0], shade: 10, lw: 5 }); cbShape(cbP.rr(-w / 2 - 20, -350, w + 40, 40, 8), '#a8643a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-w / 2 + 40, -270, w - 80, 70, 8), '#6a3a1e', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, -235, 14, 10), '#e8c14a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function s3Paper(x, y, s, rot, title, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-110, -150, 220, 300, 8), o.c || '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText(title, 0, -100, o.size || 34, { color: o.tc || '#c4302a', stroke: 0 }); for (let k = 0; k < 6; k++) cbLine([[-80, -50 + k * 30], [k % 3 === 2 ? 20 : 80, -50 + k * 30]], { w: 4, c: 'rgba(40,40,60,0.35)' }); if (o.stamp) cbStamp(o.stamp, 0, 80, 40, o.stampK ?? 1, o.stampC || '#3f8f5a', -0.2); ctx.restore(); }
function s3Throne(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-170, -720, 340, 720, [150, 150, 10, 10]), '#c8a24a', { bb: [-720, 0], shade: 12, lw: 6 }); cbShape(cbP.rr(-120, -640, 240, 420, [110, 110, 10, 10]), '#b8323a', { bb: [-640, -220], shade: 8, lw: 5 }); cbShape(cbP.rr(-200, -260, 400, 80, 14), '#c8a24a', { flat: true, shade: 0, lw: 5 }); cbStar(0, -660, 34, '#fff2a8'); ctx.restore(); }
function s3Candle(x, y, s, lt, seed = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-16, -130, 32, 130, 6), '#f6ecd0', { bb: [-130, 0], shade: 4, lw: 3.5 }); cbFlame(0, -132, 0.42, 1, Math.sin(lt * 6 + seed) * 0.25, seed); cbGlow(0, -160, 120, '#ffc867', 0.45); ctx.restore(); }
function s3Bell(x, y, s, swing = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(s, s); cbShape(cbP.rr(-26, -40, 52, 50, 10), '#5a3a26', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.smooth([[-60, 0], [-80, 120], [-150, 230], [150, 230], [80, 120], [60, 0]]), o.c || '#c8962a', { bb: [0, 230], shade: 14, lw: 6 }); cbShape(cbP.rr(-160, 220, 320, 30, 12), cbTone(o.c || '#c8962a', -0.15), { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(Math.sin(swing * 3) * 40, 260, 26, 26), '#5d5f66', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function s3RingWaves(x, y, lt, t0, n = 3, c = '#ffd23f') { for (let i = 0; i < n; i++) { const u = (lt - t0 - i * 0.12); if (u < 0 || u > 0.8) continue; ctx.save(); ctx.globalAlpha = 1 - u / 0.8; ctx.lineWidth = 10; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(x, y, 120 + u * 520, -2.6, -0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 120 + u * 520, 0.5, 2.6); ctx.stroke(); ctx.restore(); } }
function s3FlagMX(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -520]], { w: 12, c: '#5a3a26' }); const f = (u) => Math.sin(lt * 5 + u * 6) * 14 * u; for (const [k, c] of [[0, '#2f8a4a'], [1, '#ffffff'], [2, '#c4302a']]) cbShape(() => { const u0 = k / 3, u1 = (k + 1) / 3; ctx.moveTo(6 + u0 * 330, -510 + f(u0)); ctx.lineTo(6 + u1 * 330, -510 + f(u1)); ctx.lineTo(6 + u1 * 330, -290 + f(u1)); ctx.lineTo(6 + u0 * 330, -290 + f(u0)); ctx.closePath(); }, c, { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(171, -400 + f(0.5), 30, 30), '#a8743f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function s3Torch(hx, hy, lt, seed = 0) { cbShape(cbP.rr(-10, -20, 20, 160, 6), '#6a3a1e', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.translate(0, -20); cbFlame(0, 0, 0.6, 1, Math.sin(lt * 7 + seed) * 0.3, seed); ctx.restore(); cbGlow(0, -60, 180, '#ffb84a', 0.35); }
function s3Count(n, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 46, 46), '#ffd23f', { flat: true, shade: 0, lw: 5 }); cbText(String(n), 0, 20, 56, { color: CB.line, stroke: 0 }); ctx.restore(); }
function s3Wall(c1, c2, y = 1150) { const g = ctx.createLinearGradient(0, -400, 0, y); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, y + 700); }
function s3Floor(y, c1, c2, o = {}) { const g = ctx.createLinearGradient(0, y, 0, H + 300); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-700, y, W + 1400, H + 700); cbLine([[-700, y], [W + 700, y]], { w: 5 }); if (o.tiles) { ctx.save(); ctx.globalAlpha = 0.18; ctx.strokeStyle = '#2b2b30'; ctx.lineWidth = 3; for (let k = -12; k <= 12; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 60, y); ctx.lineTo(540 + k * 260, H + 300); ctx.stroke(); } for (let r = 1; r < 10; r++) { const yy = y + r * r * 9; ctx.beginPath(); ctx.moveTo(-700, yy); ctx.lineTo(W + 700, yy); ctx.stroke(); } ctx.restore(); } }
function s3Mud(x, y, w, lt) { cbShape(cbP.ell(x, y, w, w * 0.18), '#7a4a26', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 5; i++) { const u = mod(lt * 0.8 + i / 5, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x - w * 0.6 + i * w * 0.3, y - 6, 10 + u * 20, 5 + u * 8), '#9a6a3a', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }
function s3Splat(x, y, lt, t0, c = '#7a4a26') { const u = lt - t0; if (u < 0 || u > 0.6) return; const R = RNG('sp' + x); for (let i = 0; i < 10; i++) { const a = -Math.PI * R.r(0.05, 0.95), v = R.r(200, 480); ctx.save(); ctx.globalAlpha = 1 - u / 0.6; cbShape(cbP.ell(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 600 * u * u, 16, 12), c, { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function mudOn(g, k = 1) { const [hx, hy] = g.head; ctx.save(); ctx.globalAlpha = 0.85 * k; for (const [dx, dy, r] of [[-0.5, -0.6, 0.35], [0.4, 0.3, 0.28], [-0.2, 0.55, 0.22], [0.55, -0.4, 0.2]]) cbShape(cbP.ell(hx + dx * g.r, hy + dy * g.r, r * g.r, r * g.r * 0.8), '#7a4a26', { flat: true, shade: 0, line: false }); ctx.restore(); }
function leafOn(g) { const [hx, hy] = g.head; for (const [dx, rot, c] of [[-0.4, -0.5, '#6fb43a'], [0.35, 0.5, '#4f8f34'], [0, 0.1, '#8fcf4a']]) { ctx.save(); ctx.translate(hx + dx * g.r, hy - g.r * 0.95); ctx.rotate(rot); cbShape(cbP.ell(0, 0, g.r * 0.3, g.r * 0.13), c, { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
function s3Leaves(x, y, lt, t0, n = 12) { const u = lt - t0; if (u < 0 || u > 1) return; const R = RNG('lv' + x); for (let i = 0; i < n; i++) { const a = -Math.PI * R.r(0.05, 0.95), v = R.r(300, 650); ctx.save(); ctx.translate(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 500 * u * u); ctx.rotate(u * 8 + i); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(0, 0, 18, 9), i % 2 ? '#6fb43a' : '#4f8f34', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function s3Camera(x, y, s, flash = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const a of [-0.35, 0, 0.35]) cbLine([[0, -380], [Math.sin(a) * 260, 0]], { w: 10, c: '#6a4a2a' }); cbShape(cbP.rr(-130, -560, 260, 190, 16), '#5a3a26', { bb: [-560, -370], shade: 8, lw: 5 }); cbShape(cbP.rr(-110, -600, 120, 50, 8), '#3a2a1e', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-150, -470, 70, 70), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(-150, -470, 40, 40), '#5bc0ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); if (flash > 0) cbGlow(x - 150 * s, y - 470 * s, 900, '#ffffff', flash); }
function sparkBurst(x, y, lt, t0, c = '#ffd23f') { const u = lt - t0; if (u < 0 || u > 0.5) return; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.save(); ctx.globalAlpha = 1 - u / 0.5; cbLine([[x + Math.cos(a) * (60 + u * 300), y + Math.sin(a) * (60 + u * 300)], [x + Math.cos(a) * (100 + u * 420), y + Math.sin(a) * (100 + u * 420)]], { w: 10, c }); ctx.restore(); } }
// ---- backdrops
function setNightStreet(lt) {
  svSky('night'); cbGlow(860, 260, 300, '#fff6d0', 0.35); cbShape(cbP.ell(860, 260, 70, 70), '#fff6d0', { flat: true, shade: 0, lw: 4 });
  svCached('nst', -500, 100, W + 1000, 1300, () => { const R = RNG('ns'); let x = -480; while (x < W + 480) { const w = R.r(320, 420), h = R.r(520, 640); svHouse(x, 1150, w, h, { night: true, wall: R.pick(['#c8bca4', '#b8ad98', '#d2c6ae']), barra: '#6a5a48', roof: '#7a3a2a', shutter: '#3a4a5a' }); x += w + R.r(10, 30); } });
  svCobbles(1150, { c1: '#5a5470', c2: '#3a3650' });
  ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.25)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore();
}
function setQuarry(lt) {
  s3Wall('#ff9f6a', '#ffe2a8', 1200); cbGlow(260, 700, 500, '#fff2c0', 0.6);
  svCached('quarry', -600, 0, W + 1200, 1600, () => {
    cbShape(cbP.poly([[-600, 1200], [-500, 380], [-200, 300], [100, 420], [300, 360], [520, 520], [700, 480], [1000, 620], [1700, 560], [1700, 1200]]), '#b8a898', { bb: [300, 1200], shade: 18, lw: 6 });
    ctx.save(); ctx.globalAlpha = 0.3; ctx.strokeStyle = '#6a5a4a'; ctx.lineWidth = 6; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(-600, 600 + k * 90); ctx.lineTo(1700, 680 + k * 80); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 6; i++) s3Boulder(-200 + i * 300, 1180, 60 + (i % 3) * 25, i, { c: '#c8bcb0' });
  });
  s3Floor(1200, '#d8c8a8', '#b8a07a');
}
function setClockSquare(lt) {
  svSky('warm');
  svCached('clocksq', -600, -300, W + 1200, 1600, () => {
    // the clock tower
    cbShape(cbP.rr(380, -200, 320, 1360, 6), '#e8dcc4', { bb: [-200, 1160], shade: 14, lw: 6 }); cbShape(cbP.poly([[350, -200], [540, -460], [730, -200]]), '#c4553a', { bb: [-460, -200], shade: 10, lw: 6 });
    for (let k = 0; k < 3; k++) cbShape(cbP.rr(470, 500 + k * 200, 140, 120, [70, 70, 0, 0]), '#5a6a7a', { flat: true, shade: 0, lw: 4 });
    for (const [x, w] of [[-500, 420], [-60, 400], [760, 380], [1160, 400]]) svHouse(x, 1160, w, 520 + (x % 3) * 30, { tile: x > 0 });
  });
  cbClock(540, 160, 0.95, (TT * 0.8) % 12, (TT * 9.6) % 60, {});
  svCobbles(1160, { c1: '#e0d0b0', c2: '#c8b48c' });
}
function setBeach(lt) {
  svSky('day'); cbClouds(-100 + mod(lt * 20, 200), 180, 520, 110, 'bc1');
  svSea(760); for (let i = 0; i < 3; i++) { const u = mod(lt * 0.4 + i / 3, 1); cbLine([[-700, 1050 + u * 140], [W + 700, 1050 + u * 140]], { w: 6, c: `rgba(255,255,255,${0.7 * (1 - u)})` }); }
  const g = ctx.createLinearGradient(0, 1200, 0, H); g.addColorStop(0, '#f6dca0'); g.addColorStop(1, '#e8c47a'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-700, 1220); for (let x = -700; x <= W + 700; x += 40) ctx.lineTo(x, 1200 + Math.sin(x * 0.01 + lt * 1.5) * 16); ctx.lineTo(W + 700, H + 600); ctx.lineTo(-700, H + 600); ctx.closePath(); ctx.fill();
  const R = RNG('bsh'); for (let i = 0; i < 9; i++) s3Shell(R.r(-200, W + 200), R.r(1500, 1900), 0.22, R.r(-0.5, 0.5), R.pick(['#ffb48a', '#ffd0b0', '#f6e2c8']));
  cbPalm(-60, 1300, 1.1, lt); svCaravel(820, 820, 0.45, lt);
}
function setBattle(lt) {
  svSky('dusk'); cbGlow(540, 700, 700, '#ff9a6a', 0.45);
  svCached('battle', -600, 300, W + 1200, 1100, () => { svHills(800, { c1: '#b88a6a', c2: '#9a7458' }); rpCastle(820, 1000, 0.5, 0, '#c4302a'); });
  for (let i = 0; i < 5; i++) s3Banner(-160 + i * 340, 1150, 0.55, lt + i, i % 2 ? '#c4302a' : '#2f6fb3');
  s3Floor(1150, '#b8a070', '#8a7450');
  for (let i = 0; i < 5; i++) { const u = mod(lt * 0.6 + i / 5, 1); ctx.save(); ctx.globalAlpha = 0.35 * (1 - u); cbShape(cbP.ell(100 + i * 220, 1180 - u * 120, 90 + u * 80, 40 + u * 30), '#e8d8b8', { flat: true, shade: 0, line: false }); ctx.restore(); }
}
function setClayPit(lt) {
  svSky('day'); cbClouds(200 - mod(lt * 14, 220), 160, 460, 100, 'cp1');
  svCached('claypit', -600, 300, W + 1200, 1100, () => { svHills(760, { c1: '#a8c86a', c2: '#88aa58' }); for (let i = 0; i < 7; i++) svBush(-300 + i * 260, 1150, 1.2, ['#4f8f34', '#3f7f2c', '#5f9f3a'][i % 3], 'cp' + i); });
  s3Floor(1150, '#a8c86a', '#7fa850');
}
function setYewForest(lt) {
  s3Wall('#1a2a2a', '#3a4a3a', 1180);
  svCached('yewf', -600, -300, W + 1200, 1600, () => { for (let i = 0; i < 7; i++) s3Yew(-420 + i * 300, 1180, 0.55 + (i % 2) * 0.1, 0, 0); });
  ctx.save(); ctx.fillStyle = 'rgba(160,200,180,0.18)'; for (let i = 0; i < 4; i++) { const yy = 900 + i * 80 + Math.sin(lt + i) * 20; ctx.fillRect(-700, yy, W + 1400, 40); } ctx.restore();
  s3Floor(1180, '#3a4a30', '#2a3622');
}
function setRange(lt) {
  svSky('day');
  svCached('range', -600, 300, W + 1200, 1100, () => { svHills(760); for (let i = 0; i < 3; i++) { const x = 140 + i * 400; cbShape(cbP.rr(x - 16, 760, 32, 400, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 }); for (const [r, c] of [[150, '#ffffff'], [115, '#e0403a'], [80, '#ffffff'], [45, '#e0403a'], [18, '#ffd23f']]) cbShape(cbP.ell(x, 760, r, r), c, { flat: true, shade: 0, lw: 4 }); } });
  s3Floor(1160, '#8fc45a', '#6aa040');
}
function setYard(lt) {
  svSky('warm');
  svCached('yard', -600, 200, W + 1200, 1200, () => { svHills(720); svHouse(-100, 1150, 520, 560, { tile: true }); svHouse(620, 1150, 480, 520, {}); for (let x = -600; x < W + 600; x += 60) { cbShape(cbP.rr(x, 960, 26, 200, [12, 12, 0, 0]), '#e8d8b0', { flat: true, shade: 0, lw: 3.5 }); } cbLine([[-600, 1010], [W + 600, 1010]], { w: 10, c: '#c8b890' }); cbLine([[-600, 1100], [W + 600, 1100]], { w: 10, c: '#c8b890' }); });
  s3Floor(1150, '#a8d070', '#86b050');
}
function setBaths(lt, colo = 1) {
  svSky('warm');
  if (colo) s3Colosseum(540, 980, 0.9);
  svCached('baths', -600, 300, W + 1200, 1100, () => { for (let i = 0; i < 9; i++) { const x = -420 + i * 230; cbShape(cbP.rr(x - 30, 620, 60, 520, 4), '#f2ead8', { bb: [620, 1140], shade: 10, lw: 5 }); cbShape(cbP.rr(x - 46, 600, 92, 30, 4), '#e2d6be', { flat: true, shade: 0, lw: 4 }); } cbShape(cbP.rr(-600, 560, W + 1200, 50, 4), '#e2d6be', { flat: true, shade: 0, lw: 5 }); });
  s3Floor(1140, '#e8dcc4', '#d0c0a0', { tiles: true });
}
function setRoad(lt) {
  svSky('day'); cbClouds(mod(lt * 25, 300) - 150, 200, 520, 110, 'rd1');
  svCached('road', -600, 300, W + 1200, 1100, () => { svHills(760, { c1: '#d8c07a', c2: '#c8a860' }); for (let i = 0; i < 6; i++) { const x = -300 + i * 330; cbShape(cbP.poly([[x - 30, 1150], [x, 880], [x + 30, 1150]]), '#3f6a3a', { bb: [880, 1150], shade: 6, lw: 4 }); } });
  s3Floor(1150, '#e0c890', '#c8a868');
  ctx.save(); ctx.fillStyle = '#b8a888'; ctx.beginPath(); ctx.moveTo(380, 1150); ctx.lineTo(700, 1150); ctx.lineTo(1500, H + 300); ctx.lineTo(-420, H + 300); ctx.closePath(); ctx.fill(); ctx.restore();
  const R = RNG('rdc'); ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 50; i++) { const yy = R.r(1160, H), sp = (yy - 1150) / 800; ctx.fillStyle = '#6a5a48'; ctx.beginPath(); ctx.ellipse(540 + R.n(1) * 300 * (0.4 + sp), yy, 20 + sp * 30, 8 + sp * 10, 0, 0, TAU); ctx.fill(); } ctx.restore();
}
function setOffice(lt) {
  s3Wall('#dfe8ef', '#c8d4de', 1180);
  svCached('office', -600, -200, W + 1200, 1500, () => {
    cbShape(cbP.rr(-80, 200, 520, 620, 10), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-50, 230, 460, 560, 6), '#9fd4ff', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 3; k++) cbShape(cbP.rr(-30 + k * 150, 640 - k * 120, 110, 150 + k * 120, 4), '#6a8aa8', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(640, 260, 300, 200, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('IMPOSTO', 790, 340, 42, { color: '#c4302a', stroke: 0 }); cbText('DE RENDA', 790, 400, 42, { color: '#c4302a', stroke: 0 });
    for (let k = 0; k < 4; k++) cbShape(cbP.rr(700 + k * 70, 560, 56, 300, 6), ['#2f6fb3', '#e0a42a', '#3f8f5a', '#c4302a'][k], { flat: true, shade: 0, lw: 4 });
  });
  s3Floor(1180, '#b8a890', '#9a8a70', { tiles: true });
}
function setPalace(lt) {
  s3Wall('#7a2a3a', '#b8443a', 1180);
  svCached('palace', -600, -300, W + 1200, 1600, () => { for (let i = 0; i < 6; i++) { const x = -300 + i * 340; cbShape(cbP.rr(x - 44, -200, 88, 1380, 6), '#f2d68a', { bb: [-200, 1180], shade: 12, lw: 5 }); } for (let i = 0; i < 5; i++) { const x = -130 + i * 340; cbShape(cbP.rr(x - 90, 260, 180, 420, [90, 90, 6, 6]), '#5a1a2a', { flat: true, shade: 0, lw: 5 }); } });
  s3Floor(1180, '#c8962a', '#a87420');
  ctx.save(); ctx.fillStyle = '#c4302a'; ctx.beginPath(); ctx.moveTo(420, 1180); ctx.lineTo(660, 1180); ctx.lineTo(980, H + 300); ctx.lineTo(100, H + 300); ctx.closePath(); ctx.fill(); ctx.restore();
}
function setFarm(lt) {
  svSky('day'); cbClouds(-100 + mod(lt * 16, 200), 160, 520, 110, 'fm1');
  svCached('farm', -600, 300, W + 1200, 1100, () => { svHills(760, { c1: '#b8d07a', c2: '#98b860' }); cbShape(cbP.rr(560, 640, 520, 520, 6), '#c4553a', { bb: [640, 1160], shade: 12, lw: 6 }); cbShape(cbP.poly([[530, 650], [820, 420], [1110, 650]]), '#8a3a2a', { bb: [420, 650], shade: 8, lw: 6 }); cbShape(cbP.rr(720, 860, 200, 300, [100, 100, 0, 0]), '#5a2a1a', { flat: true, shade: 0, lw: 5 }); cbLine([[720, 860], [920, 1160]], { w: 8, c: '#f2ece0' }); cbLine([[920, 860], [720, 1160]], { w: 8, c: '#f2ece0' }); for (let k = 0; k < 4; k++) cbShape(cbP.ell(-300 + k * 200, 1120, 110, 60), '#e8c860', { bb: [1060, 1180], shade: 8, lw: 4 }); });
  s3Floor(1160, '#c8b070', '#a88a50');
}
function setChurchIn(lt) {
  s3Wall('#2a2240', '#4a3a5a', 1180);
  svCached('churchin', -600, -300, W + 1200, 1600, () => { cbShape(cbP.rr(320, -100, 440, 900, [220, 220, 0, 0]), '#3a2f52', { flat: true, shade: 0, lw: 6 }); for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) cbShape(cbP.rr(360 + j * 130, 40 + k * 170, 110, 150, [55, 55, 0, 0]), ['#c4302a', '#2f6fb3', '#e0a42a', '#3f8f5a'][(k + j) % 4], { flat: true, shade: 0, lw: 4 }); cbLine([[540, -60], [540, 760]], { w: 10, c: '#2a2240' }); for (const x of [-200, 1280]) cbShape(cbP.rr(x - 70, -300, 140, 1480, 6), '#5a4a6a', { bb: [-300, 1180], shade: 10, lw: 5 }); });
  cbGlow(540, 300, 500, '#ffd27a', 0.18 + 0.04 * Math.sin(lt * 3));
  s3Floor(1180, '#4a3a4a', '#2a2030', { tiles: true });
  for (let i = 0; i < 6; i++) s3Candle(-40 + i * 230 - (i > 2 ? -40 : 0), 1180 - (i % 2) * 40, 1.0, lt, i);
}
function setTower(lt) {
  svSky('night'); cbShape(cbP.ell(200, 250, 60, 60), '#fff6d0', { flat: true, shade: 0, lw: 4 }); cbGlow(200, 250, 260, '#fff6d0', 0.3);
  svCached('tower', -600, -500, W + 1200, 1800, () => { cbShape(cbP.rr(-500, 600, W + 1000, 560, 4), '#a8845a', { bb: [600, 1160], shade: 14, lw: 6 }); cbShape(cbP.rr(330, -420, 420, 1580, 4), '#b8946a', { bb: [-420, 1160], shade: 14, lw: 6 }); cbShape(cbP.rr(400, -260, 280, 360, [140, 140, 0, 0]), '#2a1a20', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[310, -420], [540, -640], [770, -420]]), '#8a5a3a', { bb: [-640, -420], shade: 10, lw: 6 }); cbLine([[540, -640], [540, -760]], { w: 12 }); cbLine([[490, -720], [590, -720]], { w: 12 }); for (let k = 0; k < 3; k++) cbShape(cbP.rr(-300 + k * 280, 760, 150, 240, [75, 75, 0, 0]), '#ffd27a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(430, 780, 220, 380, [110, 110, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 }); });
  svCobbles(1160, { c1: '#6a5a70', c2: '#4a3a50' });
}
function setBalcony(lt) {
  svSky('night'); cbFireworks(lt, 'bal', { n: 7, y0: 180, y1: 640 });
  svCached('balcony', -600, 300, W + 1200, 1100, () => { cbShape(cbP.rr(-600, 560, W + 1200, 640, 4), '#c8b090', { bb: [560, 1200], shade: 14, lw: 6 }); for (let i = 0; i < 6; i++) { const x = -360 + i * 340; cbShape(cbP.rr(x - 90, 640, 180, 520, [90, 90, 4, 4]), '#ffd27a', { flat: true, shade: 0, lw: 5 }); cbGlow(x, 880, 200, '#ffc867', 0.3); } });
  s3Floor(1200, '#a89070', '#8a7458');
  for (let x = -600; x < W + 600; x += 70) cbShape(cbP.rr(x, 1050, 30, 150, 10), '#e8dcc4', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-600, 1030, W + 1200, 34, 8), '#f2ead8', { flat: true, shade: 0, lw: 5 });
}

// ================================================================ the scenes
// ---- 1 ROCHA (hook) — the pictures follow the words, phrase by phrase:
//  «Se o seu sobrenome é Rocha…»          the stonecutter carves R-O-C-H-A into a stone block, letter by letter (his workshop, day)
//  «você leva o nome da casa do canteiro» his stone house; the carved stone now over the door; his wife waves from the window
//  «o cortador de pedra…»                  in the quarry he splits a big block into neat bricks: CRACK
//  «e a vila inteira ouvia»                night: the windows of the street light up one by one, a neighbour leans in each
//  «o quanto ele batia, a noite toda…»     a couple in bed: every bang shakes the room, the clock spins, the night turns into dawn
//  «na pedra, claro.»                      back in his workshop at night: he is banging… on the stone, his wife holds the lantern
function s3Workshop(lt, night) {
  s3Wall(night ? '#3a2c24' : '#b8875a', night ? '#5a4434' : '#e0b888', 1180);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.strokeStyle = '#3a2214'; ctx.lineWidth = 4; for (let x = -600; x < W + 600; x += 130) { ctx.beginPath(); ctx.moveTo(x, -700); ctx.lineTo(x, 1180); ctx.stroke(); } ctx.restore();
  // the window: blue sky by day, the moon at night
  cbShape(cbP.rr(700, 300, 260, 300, 10), night ? '#18203f' : '#8fd0ff', { flat: true, shade: 0, lw: 8 });
  if (night) cbShape(cbP.ell(860, 380, 40, 40), '#fff4c8', { flat: true, shade: 0, lw: 4 }); else { cbShape(cbP.ell(780, 500, 90, 40), '#ffffff', { flat: true, shade: 0, line: false }); cbGlow(830, 420, 200, '#fff6c0', 0.4); }
  cbLine([[830, 300], [830, 600]], { w: 8 }); cbLine([[700, 450], [960, 450]], { w: 8 });
  // the tool rack: chisels and mallets on pegs
  cbShape(cbP.rr(80, 380, 520, 34, 6), '#6a4228', { flat: true, shade: 0, lw: 5 });
  for (let i = 0; i < 5; i++) { const x = 130 + i * 105; ctx.save(); ctx.translate(x, 414); ctx.rotate(Math.sin(lt * 2 + i) * 0.03); if (i % 2) s3Hammer(0, 0, 0, 0.8); else { cbShape(cbP.rr(-8, 0, 16, 120, 4), '#8a5a36', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-6, 120, 12, 70, 2), '#b8c0c8', { flat: true, shade: 0, lw: 4 }); } ctx.restore(); }
  s3Floor(1180, night ? '#5a4a3a' : '#a8825a', night ? '#3a3028' : '#7a5a3a', { tiles: true });
  for (let i = 0; i < 9; i++) { const R = RNG('ws' + i); cbShape(cbP.ell(R.r(-100, 1180), R.r(1250, 1700), R.r(10, 24), R.r(6, 12)), '#d8d0c4', { flat: true, shade: 0, lw: 2 }); }   // stone dust on the floor
  if (night) { ctx.save(); ctx.fillStyle = 'rgba(15,10,30,0.35)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore(); }
}
function s3Block(x, y, w, h, letters, lt, tL) {   // a dressed stone block with letters carved in it (tL: time each letter appears)
  cbShape(cbP.rr(x - w / 2, y - h, w, h, 14), '#c8c0b4', { bb: [y - h, y], shade: 14, lw: 6 });
  cbShape(cbP.poly([[x - w / 2, y - h], [x - w / 2 + 40, y - h - 50], [x + w / 2 + 40, y - h - 50], [x + w / 2, y - h]]), '#ddd6cc', { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.poly([[x + w / 2, y - h], [x + w / 2 + 40, y - h - 50], [x + w / 2 + 40, y - 50], [x + w / 2, y]]), '#a8a094', { flat: true, shade: 0, lw: 6 });
  const n = letters.length, step = (w - 60) / n;
  for (let i = 0; i < n; i++) { if (lt < tL[i]) continue; const k = EZ.back(clamp((lt - tL[i]) / 0.15)); ctx.save(); ctx.translate(x - w / 2 + 30 + step * (i + 0.5), y - h / 2 + 34); ctx.scale(k, k); cbText(letters[i], 4, 4, 108, { color: 'rgba(80,70,60,0.55)', stroke: 0 }); cbText(letters[i], 0, 0, 108, { color: '#5a5048', stroke: 0 }); ctx.restore(); }
}
let shCv = null;
function s3ShadowPlay(draw, clipRect, col = 'rgba(45,24,14,0.88)', blur = 4) {   // draws real figures into a buffer, then pastes them as one soft shadow
  if (!shCv) shCv = document.createElement('canvas'); if (shCv.width !== W) { shCv.width = W; shCv.height = H; }
  const main = ctx, m = main.getTransform(), c = shCv.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(m);
  const keepF = globalThis.FOCUS; globalThis.FOCUS = null; ctx = c; try { draw(); } finally { ctx = main; globalThis.FOCUS = keepF; }
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.beginPath(); ctx.rect(...clipRect); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${blur}px)`; ctx.drawImage(shCv, 0, 0); ctx.restore();
}
// the stonecutter's house at night, as in the original hook: the big lit window with the two shadows (him swinging the
// hammer, her beside him), the ROCHA plaque, dust off the roof and a puff from the chimney on every bang; o.wake: the
// neighbours' windows on both sides light up one by one from that time (relative), a neighbour leaning in each.
function s3RochaHouse(lt, base, o = {}) {
  const T = lt + base, hitPh = mod(T * 5.2 / Math.PI, 1), hit = hitPh < 0.18, jo = hit ? (o.hard ? 9 : 5) : 0;
  svSky('night'); cbShape(cbP.ell(170, 230, 60, 60), '#fff6d0', { flat: true, shade: 0, lw: 4 }); cbGlow(170, 230, 260, '#fff6d0', 0.3);
  svCobbles(1180, { c1: '#5a5470', c2: '#3a3650' });
  // the neighbours' houses on both sides
  const cast = [C3.vizNight, C3.chatty(0), C3.english, C3.vizNight2, C3.chatty(2), C3.chatty(3)];
  let wi = 0;
  for (const [hx, wall, roof] of [[-600, '#c8bca4', '#6a2a2a'], [1000, '#d2c6ae', '#7a3a2a']]) {
    cbShape(cbP.poly([[hx - 20, 470], [hx + 340, 300], [hx + 700, 470]]), roof, { bb: [300, 470], shade: 8, lw: 6 });
    cbShape(cbP.rr(hx, 460, 680, 730, 4), wall, { bb: [460, 1190], shade: 12, lw: 6 });
    for (const wy of [600, 880]) for (const wx of [hx + 200, hx + 480]) {
      const i = wi++, t0 = (o.wake ?? 99) + 0.05 + [0, 3, 1, 4, 2, 5, 0, 3][i] * 0.16, on = lt >= t0, k = EZ.back(clamp((lt - t0) / 0.25));
      cbShape(cbP.rr(wx - 110, wy - 100, 220, 200, 8), on ? '#ffd27a' : '#262a46', { flat: true, shade: 0, lw: 6 });
      if (on) { cbGlow(wx, wy, 200, '#ffc867', 0.35); ctx.save(); ctx.beginPath(); ctx.rect(wx - 110, wy - 100, 220, 200); ctx.clip();
        hum(wx, wy + 10 + 660 * 0.56 + (1 - k) * 160, 0.56, P_(cast[i % cast.length], { eyes: i % 2 ? 'wide' : 'open', mouth: 'o', brows: 0.3, arms: i % 2 ? [[2.6, 2.3], 'down'] : ['down', [2.6, -2.3]], noShadow: true })); ctx.restore(); }
      cbShape(cbP.rr(wx - 124, wy + 96, 248, 24, 6), '#5a4a3a', { flat: true, shade: 0, lw: 4 });
    }
  }
  // HIS house
  ctx.save(); ctx.translate(hit ? jo : 0, hit ? -jo * 0.4 : 0);
  cbShape(cbP.rr(760, 250, 90, 200, 4), '#8a5a48', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.poly([[90, 520], [540, 260], [990, 520]]), '#7a3a2a', { bb: [260, 520], shade: 10, lw: 6 });
  cbShape(cbP.rr(130, 500, 820, 690, 6), '#b8b0a0', { bb: [500, 1190], shade: 14, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.3; for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) { const x = 140 + c * 116 + (r % 2) * 58, y = 510 + r * 76; cbShape(cbP.rr(x, y, 106, 66, 12), '#8a8478', { flat: true, shade: 0, lw: 3 }); } ctx.restore();
  const WX = 230, WY = 600, WW = 620, WH = 420;
  s3ShadowWindow(lt, base, WX, WY, WW, WH, 1.0);
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd < 0 ? WX - 100 : WX + WW + 8, WY - 10, 92, WH + 20, 6), '#3a5a7a', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(470, 1065, 140, 125, [60, 60, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 });
  // the plaque with the name, over the window
  ctx.save(); ctx.translate(540, 545); cbShape(cbP.rr(-170, -44, 340, 88, 8), '#d8d0c4', { bb: [-44, 44], shade: 6, lw: 5 }); cbText('ROCHA', 0, 22, 60, { color: '#5a5048', stroke: 0 }); ctx.restore();
  cbShape(cbP.ell(905, 760, 26, 34), '#ffd27a', { flat: true, shade: 0, lw: 4 }); cbGlow(905, 760, 140, '#ffc867', 0.5);   // the door lamp
  ctx.restore();
  if (hit) s3Chips(540, 300, lt, lt - hitPh * Math.PI / 5.2, 6, '#c8b8a8');
  for (let i = 0; i < 4; i++) { const u = mod(T * 5.2 / Math.PI + i / 4, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(805 + Math.sin(u * 5) * 20, 230 - u * 220, 30 + u * 40, 26 + u * 30), '#c8c4d0', { flat: true, shade: 0, line: false }); ctx.restore(); }
  ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.16)'; ctx.fillRect(-1400, -700, W + 2800, H + 1400); ctx.restore();
  return hit;
}
// the lit curtain with the two shadows — clear, crisp shapes: the light behind the curtain, the folds over the shadows
function s3ShadowWindow(lt, base, WX, WY, WW, WH, sc, close = false) {
  const T = lt + base, hitPh = mod(T * 5.2 / Math.PI, 1), hit = hitPh < 0.18;
  const cg = ctx.createRadialGradient(WX + WW / 2, WY + WH * 0.45, 20, WX + WW / 2, WY + WH * 0.45, Math.max(WW, WH) * 0.7);
  cg.addColorStop(0, '#fff2cc'); cg.addColorStop(0.6, '#ffd890'); cg.addColorStop(1, '#e8a85a');
  ctx.fillStyle = cg; ctx.fillRect(WX, WY, WW, WH); cbGlow(WX + WW / 2, WY + WH / 2, Math.max(WW, WH) * 0.8, '#ffc867', 0.4);
  ctx.save(); ctx.globalAlpha = 0.07; for (let x = WX + 30; x < WX + WW; x += 70) cbLine([[x, WY], [x + 8, WY + WH]], { w: 18, c: '#a86a30' }); ctx.restore();
  const ang = hit ? lerp(1.2, 1.05, hitPh / 0.18) : lerp(1.2, 3.05, EZ.o3((hitPh - 0.18) / 0.82));
  const k = WH / 420 * sc, cx = WX + WW / 2, by = WY + WH;   // the figures stand below the sill, their heads in the upper half
  s3ShadowPlay(() => {
    ctx.save(); ctx.translate(cx, by); ctx.scale(k, k);
    hum(-150, 400, 0.95, P_(C3.canteiro, { eyes: 'open', mouth: 'grin', lean: hit ? 0.22 : 0.04, arms: [[1.0, -0.2], [ang, -0.35]], noShadow: true, hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1.15) }));
    hum(175, 395, 0.86, P_(C3.canteiraW, { eyes: 'happy', mouth: 'grin', flip: true, arms: [hit ? [2.7, 0.2] : [2.3, 0.5], [0.4, 0.3]], noShadow: true, jump: hit ? -12 : 0 }));
    ctx.restore();
  }, [WX, WY, WW, WH], 'rgba(48,22,10,0.94)', 2);
  if (close) return hit;
  cbShape(cbP.rr(WX, WY, WW, WH, 6), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 12 });
  cbLine([[WX + WW / 2, WY], [WX + WW / 2, WY + WH]], { w: 9 }); cbLine([[WX, WY + WH / 2], [WX + WW, WY + WH / 2]], { w: 7 });
  cbShape(cbP.rr(WX - 30, WY + WH - 6, WW + 60, 34, 8), '#7a5a3a', { flat: true, shade: 0, lw: 5 });
  return hit;
}
