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
scene('rocha', { z1: 1.12, z2: 1.32, ty: 900 }, (p, lt) => {
  const sh = tSh(p);
  // anchors found in word order from the start of the voice (each phrase is its own beat in timeline.js, so the cut lands on its first word)
  const aw = (w, after) => { let k = 0; if (after) while (k < WORDS.length && _n(WORDS[k].w) !== _n(after)) k++; while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; return (k < WORDS.length ? WORDS[k].t0 : 999) - p.base; };
  const tRocha = aw('Rocha…'), tVoce = aw('você'), tCasa = aw('casa'), tCortB = aw('o', 'canteiro,'), tCort = aw('cortador'), tVila = aw('e', 'pedra…'), tQuB = aw('o', 'ouvia'), tNoiteB = aw('a', 'batia,'), tNoite = aw('noite'), tToda = aw('toda…'), tNa = aw('na'), tPedra = aw('pedra,');
  const beat = (t) => Math.abs(Math.sin((t + p.base) * 5.2));   // the rhythm of his hammer (on the global clock)
  const tb = (str, x, y, k, c = '#ffffff') => fx(() => bigText(str, x, y, 74, k, { color: c, rot: (x % 7 - 3) * 0.03 }));
  // «Se o seu sobrenome é Rocha…»: he carves the name, one letter per hammer blow
  if (lt < tVoce) {
    s3Workshop(lt, false);
    const tL = [0.25, 0.5, 0.75, 1.0, 1.25];
    s3Block(600, 1260, 470, 300, 'ROCHA', lt, tL);
    const last = tL.filter((t) => t <= lt).pop() ?? -1, ph = clamp((lt - last) / 0.25), ang = lt < tL[0] - 0.1 ? 2.6 : ph < 0.3 ? lerp(2.8, 1.5, ph / 0.3) : lerp(1.5, 2.8, (ph - 0.3) / 0.7);
    hum(230, 1330, 0.92, P_(C3.canteiro, { eyes: 'open', mouth: 'grin', brows: -0.2, lean: 0.12, arms: [[1.3, -0.3], [ang, -0.4]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1) }));
    tL.forEach((t, i) => { if (lt >= t) s3Chips(420 + i * 84, 1110, lt, t, 7); });
    focusAt(560, 1000, 180, 'bloco');
    sign('ROCHA', null, lt, tRocha - 0.1, { y: 290 });
    return;
  }
  // «você leva o nome da casa do canteiro»: his stone house, the carved ROCHA over the door, his wife at the window
  if (lt < tCortB) {
    svSky('day'); cbClouds(-100 + lt * 20, 150, 600, 110, 'rc1');
    svHills(880, { c1: '#a8d07a', c2: '#88b860' });
    svCobbles(1180);
    cbShape(cbP.poly([[120, 520], [540, 250], [960, 520]]), '#a04a32', { bb: [250, 520], shade: 10, lw: 6 });
    cbShape(cbP.rr(160, 500, 760, 690, 6), '#c8c0b0', { bb: [500, 1190], shade: 14, lw: 6 });
    ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { const x = 170 + c * 128 + (r % 2) * 64, y = 510 + r * 76; cbShape(cbP.rr(x, y, 118, 66, 12), '#b0a898', { flat: true, shade: 0, lw: 3 }); } ctx.restore();
    // the window with the wife waving inside
    cbShape(cbP.rr(220, 640, 240, 220, 8), '#ffe8b0', { flat: true, shade: 0, lw: 7 });
    ctx.save(); ctx.beginPath(); ctx.rect(220, 640, 240, 220); ctx.clip(); hum(340, 760 + 660 * 0.55, 0.55, P_(C3.canteiraW, { eyes: 'happy', mouth: 'smile', blush: true, arms: ['wave', 'hip'], noShadow: true })); ctx.restore();
    cbShape(cbP.rr(205, 850, 270, 26, 6), '#7a5a3a', { flat: true, shade: 0, lw: 5 }); cbLine([[340, 640], [340, 860]], { w: 6 });
    // the door and, over it, the stone with the name he just carved
    cbShape(cbP.rr(480, 880, 240, 310, [110, 110, 0, 0]), '#6a4228', { bb: [880, 1190], shade: 10, lw: 6 });
    const pop = EZ.back(clamp((lt - tVoce - 0.3) / 0.3));
    ctx.save(); ctx.translate(600, 800); ctx.scale(pop, pop); cbShape(cbP.rr(-140, -56, 280, 112, 10), '#d8d0c4', { bb: [-56, 56], shade: 8, lw: 6 }); cbText('ROCHA', 0, 28, 66, { color: '#5a5048', stroke: 0 }); ctx.restore();
    if (pop > 0.5) sparkRing(600, 800, 190, 8, 16);
    const g = hum(790, 1400, 0.9, P_(C3.canteiro, { eyes: 'happy', mouth: 'grin', arms: [[2.4, -0.3], 'hip'], flip: true })); focusAt(620, 820, 190, 'casa');
    fx(() => labelW('CASA DO CANTEIRO', 540, 640, 56, inK(lt, tCasa - 0.1, 0.25), '#ffffff'));
    return;
  }
  // «o cortador de pedra…»: in the quarry he splits a big block into neat bricks
  if (lt < tVila) {
    setQuarry(lt);
    const hitT = tCort + 0.45, k = clamp((lt - hitT) / 0.3), ang = lt < hitT ? lerp(1.6, 3.0, EZ.o3(clamp((lt - tCort + 0.05) / 0.3))) - (lt > hitT - 0.12 ? (lt - hitT + 0.12) / 0.12 * 1.6 : 0) : 1.4;
    if (k <= 0) cbShape(cbP.rr(470, G - 380, 420, 380, 12), '#c8bcac', { bb: [G - 380, G], shade: 14, lw: 6 });
    else for (let i = 0; i < 4; i++) { const cx = 470 + (i % 2) * 210, cy = G - 380 + Math.floor(i / 2) * 190, dx = ((i % 2) - 0.5) * 120 * EZ.o3(k), dy = (Math.floor(i / 2) - 0.5) * 30 * EZ.o3(k); cbShape(cbP.rr(cx + dx + 4, cy + dy + 4, 202, 182, 10), '#c8bcac', { bb: [cy + dy, cy + dy + 186], shade: 10, lw: 6 }); }
    if (k > 0) { s3Chips(680, G - 190, lt, hitT, 12); fx(() => bigText('CRACK!', 700, 640, 96, inK(lt, hitT, 0.2), { color: '#ffffff', rot: 0.08 })); }
    hum(290, G, 0.95, P_(C3.canteiro, { focus: 'can', eyes: k > 0 ? 'happy' : 'open', mouth: k > 0 ? 'grin' : 'flat', brows: -0.3, lean: lt < hitT ? 0.12 : 0, arms: [[ang, -0.3], [ang, 0.3]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1.25) }));
    fx(() => labelW('CORTADOR DE PEDRA', 540, 520, 56, inK(lt, tCort, 0.25), '#ffd23f'));
    focusAt(540, G - 470, 170, 'corte');
    return;
  }
  // «e a vila inteira ouvia»: night — the windows of the whole street light up one by one, a neighbour leans in each
  if (lt < tQuB) {
    svSky('night'); cbShape(cbP.ell(880, 220, 60, 60), '#fff6d0', { flat: true, shade: 0, lw: 4 }); cbGlow(880, 220, 260, '#fff6d0', 0.3);
    svCobbles(1180, { c1: '#5a5470', c2: '#3a3650' });
    const cast = [C3.vizNight, C3.chatty(0), C3.english, C3.vizNight2, C3.chatty(2), C3.chatty(3)];
    const houses = [[-40, '#c8bca4', '#7a3a2a'], [370, '#b8ad98', '#6a2a2a'], [760, '#d2c6ae', '#7a3a2a']];
    let wi = 0;
    houses.forEach(([hx, wall, roof]) => {
      cbShape(cbP.poly([[hx - 20, 470], [hx + 180, 330], [hx + 380, 470]]), roof, { bb: [330, 470], shade: 8, lw: 6 });
      cbShape(cbP.rr(hx, 460, 360, 730, 4), wall, { bb: [460, 1190], shade: 12, lw: 6 });
      cbShape(cbP.rr(hx + 120, 1000, 120, 190, [60, 60, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 });
      for (const wy of [570, 810]) { const wx = hx + 180, i = wi++, on = lt >= tVila + 0.1 + i * 0.17, k = EZ.back(clamp((lt - tVila - 0.1 - i * 0.17) / 0.25));
        cbShape(cbP.rr(wx - 120, wy - 100, 240, 210, 8), on ? '#ffd27a' : '#2a2e4a', { flat: true, shade: 0, lw: 6 });
        if (on) { cbGlow(wx, wy, 200, '#ffc867', 0.35); ctx.save(); ctx.beginPath(); ctx.rect(wx - 120, wy - 100, 240, 210); ctx.clip();
          hum(wx, wy + 15 + 660 * 0.56 + (1 - k) * 160, 0.56, P_(cast[i % cast.length], { eyes: i % 2 ? 'wide' : 'open', mouth: 'o', brows: 0.3, arms: i % 2 ? [[2.6, 2.3], 'down'] : ['down', [2.6, -2.3]], noShadow: true })); ctx.restore(); }
        cbShape(cbP.rr(wx - 134, wy + 106, 268, 24, 6), '#5a4a3a', { flat: true, shade: 0, lw: 4 }); }
    });
    ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.2)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore();
    if (beat(lt) > 0.7) { const n = Math.floor(lt * 5.2 / Math.PI); tb(['TOC!', 'TÃ!', 'POU!'][n % 3], 200 + (n % 3) * 340, 1000 + (n % 2) * 80, 1); }
    focusAt(540, 680, 200, 'rua');
    return;
  }
  // «o quanto ele batia»: HIS house at night — behind the lit curtain, the big shadows of him swinging the hammer and his
  // wife beside him; every bang shakes the house, dust falls from the roof, the chimney puffs, TOC! TÃ! POU!
  if (lt < tNoiteB) {
    const hitPh = mod((lt + p.base) * 5.2 / Math.PI, 1), hit = hitPh < 0.18, jo = hit ? 5 : 0;
    svSky('night'); cbShape(cbP.ell(170, 230, 60, 60), '#fff6d0', { flat: true, shade: 0, lw: 4 }); cbGlow(170, 230, 260, '#fff6d0', 0.3);
    svCobbles(1180, { c1: '#5a5470', c2: '#3a3650' });
    ctx.save(); ctx.translate(jo * (hit ? 1 : 0), 0);
    cbShape(cbP.rr(760, 250, 90, 200, 4), '#8a5a48', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.poly([[90, 520], [540, 260], [990, 520]]), '#7a3a2a', { bb: [260, 520], shade: 10, lw: 6 });
    cbShape(cbP.rr(130, 500, 820, 690, 6), '#b8b0a0', { bb: [500, 1190], shade: 14, lw: 6 });
    ctx.save(); ctx.globalAlpha = 0.3; for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) { const x = 140 + c * 116 + (r % 2) * 58, y = 510 + r * 76; cbShape(cbP.rr(x, y, 106, 66, 12), '#8a8478', { flat: true, shade: 0, lw: 3 }); } ctx.restore();
    // the big window: warm curtain, the shadow play, the frame, the sill
    const WX = 230, WY = 560, WW = 620, WH = 440;
    cbGlow(540, 780, 520, '#ffc867', 0.45);
    const cg = ctx.createLinearGradient(WX, 0, WX + WW, 0); for (let i = 0; i <= 10; i++) cg.addColorStop(i / 10, i % 2 ? '#ffd890' : '#ffe8b0');
    ctx.fillStyle = cg; ctx.fillRect(WX, WY, WW, WH);
    const ang = hitPh < 0.18 ? lerp(1.4, 1.2, hitPh / 0.18) : lerp(1.4, 3.0, EZ.o3((hitPh - 0.18) / 0.82));
    s3ShadowPlay(() => {
      ctx.save(); ctx.translate(540, 1150); ctx.scale(1.1, 1.1); ctx.translate(-540, -1150);   // shadows are bigger than the people
      hum(370, 1390, 0.95, P_(C3.canteiro, { eyes: 'open', mouth: 'grin', lean: hit ? 0.2 : 0.05, arms: [[1.3, -0.3], [ang, -0.4]], noShadow: true, hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1.1) }));
      hum(790, 1345, 0.88, P_(C3.canteiraW, { eyes: 'happy', mouth: 'grin', flip: true, arms: [hit ? [2.6, 0.3] : [2.2, 0.6], 'hip'], noShadow: true, jump: hit ? -10 : 0 }));
      ctx.restore();
    }, [WX, WY, WW, WH], 'rgba(60,30,16,0.9)', 5);
    cbShape(cbP.rr(WX, WY, WW, WH, 6), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 12 });
    cbLine([[WX + WW / 2, WY], [WX + WW / 2, WY + WH]], { w: 10 }); cbLine([[WX, WY + WH / 2], [WX + WW, WY + WH / 2]], { w: 8 });
    cbShape(cbP.rr(WX - 30, WY + WH - 6, WW + 60, 34, 8), '#7a5a3a', { flat: true, shade: 0, lw: 5 });
    for (const sd of [-1, 1]) cbShape(cbP.rr(sd < 0 ? WX - 110 : WX + WW + 10, WY - 10, 100, WH + 20, 6), '#3a5a7a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(470, 1060, 140, 130, [60, 60, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(420, 1012, 240, 56, 8), '#d8d0c4', { flat: true, shade: 0, lw: 5 }); cbText('ROCHA', 540, 1052, 40, { color: '#5a5048', stroke: 0 });
    ctx.restore();
    // dust off the roof and a puff from the chimney on each bang
    if (hit) { s3Chips(540, 300, lt, lt - hitPh * Math.PI / 5.2, 6, '#c8b8a8'); }
    for (let i = 0; i < 4; i++) { const u = mod((lt + p.base) * 5.2 / Math.PI + i / 4, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(805 + Math.sin(u * 5) * 20, 230 - u * 220, 30 + u * 40, 26 + u * 30), '#c8c4d0', { flat: true, shade: 0, line: false }); ctx.restore(); }
    ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.18)'; ctx.fillRect(-700, -700, W + 1400, H + 1400); ctx.restore();
    if (hit) tb(['TOC!', 'TÃ!', 'POU!'][Math.floor((lt + p.base) * 5.2 / Math.PI) % 3], 300 + (Math.floor((lt + p.base) * 5.2 / Math.PI) % 3) * 240, 470, 1);
    focusAt(540, 780, 200, 'janela');
    return;
  }
  // «a noite toda…»: a couple of neighbours in bed — every bang shakes the room; at «noite toda» the clock spins and dawn comes
  if (lt < tNa) {
    const night = clamp((lt - tNoite) / (tNa - tNoite)), hit = beat(lt) > 0.86, jo = hit ? -16 : 0, sky = night < 0.7 ? '#18203f' : '#f0a060';
    s3Wall('#3a4170', '#525c94', 1180); s3Floor(1180, '#6a5040', '#4a382c', { tiles: true });
    cbShape(cbP.rr(700, 280, 260, 300, 10), sky, { flat: true, shade: 0, lw: 7 });
    cbShape(cbP.ell(lerp(900, 760, night), lerp(360, 560, night), 40, 40), night < 0.7 ? '#fff4c8' : '#ffd050', { flat: true, shade: 0, lw: 4 });
    cbLine([[830, 280], [830, 580]], { w: 7 }); cbLine([[700, 430], [960, 430]], { w: 7 });
    const sw = hit ? 0.2 : Math.sin(lt * 7) * 0.08; ctx.save(); ctx.translate(250, 330); ctx.rotate(sw); cbLine([[0, -50], [0, 0]], { w: 4 }); cbShape(cbP.rr(-90, 0, 180, 130, 8), '#c8a24a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-70, 18, 140, 94, 4), '#7fc48a', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    const spin = lt > tNoite ? (lt - tNoite) * 14 : 0; cbClock(520, 400 + (hit ? 6 : 0), 0.55, 2 + spin, spin * 12 % 60);
    // the bed: headboard, pillows, the two of them sitting up, the blanket over their legs, bed legs on the floor
    cbShape(cbP.rr(110, 780 + jo, 860, 360, [60, 60, 0, 0]), '#8a5a36', { bb: [780, 1140], shade: 10, lw: 6 });
    for (const px of [330, 690]) cbShape(cbP.rr(px - 130, 900 + jo, 260, 110, 50), '#f6f0e2', { flat: true, shade: 0, lw: 5 });
    const late = lt >= tNoite - 0.1;
    const gh = hum(360, 900 + jo + 660 * 0.62, 0.62, P_(C3.vizNight2, { eyes: late ? 'closed' : 'wide', mouth: late ? 'frown' : 'o', red: 0.4, brows: -0.4, arms: late ? [[2.7, 2.2], [2.7, -2.2]] : ['down', 'down'], noShadow: true }));
    if (late) cbShape(cbP.rr(gh.head[0] - 110, gh.head[1] - gh.r * 1.5, 220, 80, 36), '#f6f0e2', { bb: [gh.head[1] - 120, gh.head[1] - 40], shade: 6, lw: 5 });
    hum(680, 905 + jo + 660 * 0.6, 0.6, P_(C3.vizNight, { eyes: 'wide', mouth: late ? 'frown' : 'o', red: 0.3, brows: 0.3, arms: ['down', 'down'], noShadow: true }));
    cbShape(cbP.rr(100, 1240 + jo, 880, 120, 10), '#8a5a36', { bb: [1240, 1360], shade: 8, lw: 6 });
    cbShape(cbP.rr(80, 1010 + jo, 920, 290, 50), '#6a7fd0', { bb: [1010, 1300], shade: 12, lw: 6 });
    for (let i = 0; i < 5; i++) cbLine([[160 + i * 180, 1040 + jo], [200 + i * 180, 1280 + jo]], { w: 4, c: 'rgba(255,255,255,0.25)' });
    for (const lx of [130, 950]) cbShape(cbP.rr(lx - 18, 1355 + jo, 36, 70 - jo, 4), '#6a4228', { flat: true, shade: 0, lw: 4 });
    focusAt(520, 880, 160, 'quarto');
    if (hit) tb(['TOC!', 'TÃ!', 'POU!'][Math.floor(lt * 5.2 / Math.PI) % 3], 540, 680, 1);
    if (night > 0.75) fx(() => bigText('A NOITE TODA!', 540, 820, 80, inK(lt, tToda, 0.25), { color: '#ffd23f', rot: -0.05 }));
    return;
  }
  // «na pedra, claro.»: his workshop at night — he is banging on the stone, his wife holds the lantern, both grin
  s3Workshop(lt, true);
  s3Block(600, 1280, 420, 280, '', lt, []);
  const ph = mod((lt - tNa) * 3.5, 1), ang = ph < 0.6 ? lerp(1.6, 2.8, ph / 0.6) : lerp(2.8, 1.6, (ph - 0.6) / 0.4);
  hum(260, 1330, 0.95, P_(C3.canteiro, { focus: 'can', eyes: 'happy', mouth: 'grin', arms: [[1.3, -0.3], [ang, -0.3]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1) }));
  if (ph < 0.15) s3Chips(480, 1000, lt, lt - ph / 3.5, 9);
  hum(900, 1340, 0.86, P_(C3.canteiraW, { focus: 'canw', eyes: 'happy', mouth: 'smile', blush: true, flip: true, arms: ['hip', 'hold'], hold: (hx, hy) => s3Lantern(hx - 20, hy - 60, 0.8, lt) }));
  fx(() => bigText('NA PEDRA!', 540, 700, 96, inK(lt, tPedra - 0.05, 0.25), { color: '#ffd23f', rot: -0.05 }));
  focusAt(560, 880, 170, 'oficina');
});
// ---- 2 PEDREIRA: Rocha = rochedo; cousin of the English «stone»… and of the Rolling Stones (a boulder rolls, the stonecutter runs)
scene('pedreira', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tStone = cue(p, 'Stone'), tRoll = cue(p, 'Rolling');
  setQuarry(lt);
  if (lt >= tRoll - 0.1) {   // «e dos Rolling Stones»: a huge boulder with sunglasses rolls down, guitar notes fly; the stonecutter runs from it
    const u = lt - tRoll + 0.1, bx = lerp(-300, 1300, clamp(u / 2.4)), rot = u * 5;
    hum(lerp(220, 1250, clamp(u / 2.0)), G, 0.85, P_(C3.canteiro, { focus: 'can', eyes: 'wide', mouth: 'shout', red: 0.4, walk: 2.6, run: true, arms: ['up', 'up'] }));
    s3Boulder(bx - 380, G - 260, 260, rot, { c: '#a89a8a', face: true });
    cbNotes(bx - 380, G - 600, lt, 6, '#ffd23f');
    for (let i = 0; i < 6; i++) { const q = mod(lt * 2 + i / 6, 1); ctx.save(); ctx.globalAlpha = 1 - q; cbShape(cbP.ell(bx - 600 - q * 200, G - 30 - q * 60, 40 + q * 50, 20 + q * 20), '#e8dcc0', { flat: true, shade: 0, line: false }); ctx.restore(); }
    fx(() => { bigText('ROLLING', 540, 640, 104, inK(lt, tRoll, 0.25), { color: '#ffffff', rot: -0.06 }); bigText('STONES', 540 + shake(lt, tRoll + 0.3, 8), 760, 116, inK(lt, tRoll + 0.3, 0.25), { color: '#ff5f6f', rot: 0.04 }); });
  } else if (S === 1) {   // the stonecutter climbs on top of the big rock and plants his hammer like a flag
    s3Boulder(540, G - 120, 420, 0, { c: '#b8aca0' });
    const up = EZ.o3(clamp(sh / 0.6));
    hum(540, G - 470 + (1 - up) * 300, 0.75, P_(C3.canteiro, { focus: 'can', eyes: 'happy', mouth: 'grin', arms: ['hip', [2.9, 0.1]], jump: -hitK(lt, p.st - p.base + 0.6, 0.3) * 40, hold: (hx, hy) => s3Hammer(hx, hy, Math.PI, 1) }));
    sign('ROCHA', '= ROCHEDO', lt, cue(p, 'Rocha') - 0.15);
  } else if (S === 3) {   // he swings the hammer down on a rock: CRACK, the two halves fall apart, a sparkle inside
    const hitT = 0.55, k = clamp((sh - hitT) / 0.35), ang = sh < hitT ? lerp(1.4, 3.0, EZ.o3(clamp(sh / 0.4))) - (sh > 0.4 ? (sh - 0.4) / 0.15 * 1.6 : 0) : 1.4;
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(620 + sd * EZ.o3(k) * 90, G + 10); ctx.rotate(sd * EZ.o3(k) * 0.35); ctx.beginPath(); ctx.rect(sd < 0 ? -400 : 0, -500, 400, 600); ctx.clip(); s3Boulder(0, 0, 200, 0, { c: '#b0a496' }); ctx.restore(); }
    if (k > 0) { cbGlow(620, G - 150, 200 * k, '#fff2a8', 0.7); sparkRing(620, G - 150, 120 + 60 * k, 8, 18); s3Chips(620, G - 200, lt, p.st - p.base + hitT, 10); }
    hum(300, G, 0.92, P_(C3.canteiro, { focus: 'can', eyes: k > 0 ? 'happy' : 'open', mouth: k > 0 ? 'grin' : 'flat', brows: -0.3, lean: sh < hitT ? 0.15 : 0, arms: [[ang, -0.3], [ang, 0.3]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1.1) }));
    if (k > 0) fx(() => bigText('CRACK!', 700, 760, 92, inK(lt, p.st - p.base + hitT, 0.2), { color: '#ffffff', rot: 0.08 }));
    sign('ROCHA', '= ROCHEDO', lt, cue(p, 'Rocha') - 0.15);
  } else {   // an English gentleman picks up a stone, polishes it with his handkerchief: «STONE!»; the stonecutter shakes his hand
    s3Boulder(540, G + 20, 140, 0, { c: '#b8aca0' });
    const g1 = hum(300, G, 0.88, P_(C3.english, { focus: 'eng', eyes: 'happy', mouth: 'o', arms: ['hip', [lerp(1.2, 2.5, EZ.o3(clamp(sh / 0.4))), -0.6]], hold: (hx, hy) => s3Boulder(hx + 10, hy - 30, 46, lt * 0.5) }));
    hum(790, G + 6, 0.9, P_(C3.canteiro, { focus: 'can', eyes: 'happy', mouth: 'grin', arms: [[1.6 + Math.sin(lt * 14) * 0.15, -0.2], 'hip'], flip: true }));
    if (lt > tStone - 0.1) say('STONE!', lt, tStone - 0.1, { x: 300, y: 520, tx: g1.head[0], ty: g1.head[1] - 60, size: 72 });
    sign('ROCHA', '= STONE', lt, cue(p, 'Rocha') - 0.15);
  }
});
// ---- 3 DIAS: looks like the most punctual family (stiff pose under the clock tower)… «filho do Diogo»… and they arrive late, running
scene('dias', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const S = sv3(p, 2), sh = tSh(p), tFilho = cue(p, 'filho'), tPont = cue(p, 'Pontualidade');
  setClockSquare(lt);
  if (lt >= tPont - 0.1) {   // «Pontualidade nenhuma incluída»: the clock hands spin, the family runs across the square, bread in mouth, dog behind
    const u = lt - tPont + 0.1, k = clamp(u / 2.2);
    [C3.diasDad, C3.diasMom, C3.diasKid, C3.diasKid2].forEach((c, i) => hum(lerp(-200, 1300, k) - i * 210, G + (i % 2) * 10, i > 1 ? 0.68 : 0.85, P_(c, { eyes: 'wide', mouth: i === 0 ? 'shout' : 'o', red: 0.3, walk: 2.8, run: true, arms: ['up', 'swing'] }))); focusAt(540, G - 300, 420, 'corre');
    cbPuppy(lerp(-200, 1300, k) - 900, G + 10, 0.7, lt, {});
    fx(() => cbStamp('ATRASADOS!', 540, 760, 76, clamp((u - 0.4) / 0.3), '#e0403a', -0.12));
  } else if (lt >= tFilho - 0.1 && S !== 1) {   // «filho do Diogo»: Diogo (dad) puts his hand on the kid's shoulder; tags DIOGO → DIAS with an arrow
    const g1 = hum(380, G, 0.95, P_(C3.diasDad, { focus: 'ddad', eyes: 'happy', mouth: 'grin', arms: ['hip', [1.1, -0.2]] }));
    const g2 = hum(700, G + 10, 0.72, P_(C3.diasKid, { focus: 'dkid', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hip'] }));
    const k1 = inK(lt, tFilho, 0.25), k2 = inK(lt, tFilho + 0.4, 0.25);
    fx(() => { labelW('DIOGO', 300, 600, 60, k1, '#ffffff'); labelW('→', 540, 640, 64, k2, '#ffd23f'); labelW('DIAS', 790, 700, 60, k2, '#ffd23f'); });
  } else if (S !== 1) {   // the family marches in perfect step across the square, the dad blows a whistle, TIC-TAC
    const step = mod(sh * 2.4, 1) < 0.5, x0 = lerp(900, 380, clamp(sh / 1.1));
    [[C3.diasDad, 0, 0.88], [C3.diasMom, 200, 0.82], [C3.diasKid, 370, 0.64], [C3.diasKid2, 500, 0.58]].forEach(([c, dx, sc], i) => hum(x0 + dx - 120, G + i * 4, sc, P_(c, { flip: true, eyes: 'open', mouth: i === 0 ? 'o' : 'flat', walk: 1.4, arms: i === 0 ? [[2.3, 0.6], 'swing'] : ['swing', 'swing'], jump: step ? -10 : 0 })));
    focusAt(540, G - 300, 420, 'marcha');
    fx(() => bigText(step ? 'TIC!' : 'TAC!', 540, 640, 84, 1, { color: '#ffffff', rot: step ? -0.08 : 0.08 }));
    sign('DIAS', null, lt, cue(p, 'Dias') - 0.15);
  } else {   // the family poses stiff and perfect for the town portrait; the dad checks his pocket watch, everyone nods
    const nod = Math.sin(lt * 4) > 0.7 ? 0.08 : 0;
    const cast = [[C3.diasDad, 330, 0.92], [C3.diasMom, 560, 0.86], [C3.diasKid, 760, 0.66], [C3.diasKid2, 900, 0.6]];
    cast.forEach(([c, x, s], i) => hum(x, G + i * 4, s, P_(c, { focus: i < 2 ? c.key : undefined, eyes: 'open', mouth: 'flat', lean: i === 0 ? nod : 0, arms: i === 0 ? ['hip', 'hold'] : ['cross', 'cross'], hold: i === 0 ? (hx, hy) => cbClock(hx + 10, hy - 30, 0.22, 9, 0) : undefined })));
    sign('DIAS', null, lt, cue(p, 'Dias') - 0.15);
    if (sh > 0.3) fx(() => labelW('MAIS PONTUAL', 540, 640, 54, inK(lt, p.st - p.base + 0.3, 0.25), '#ffffff', CB.line, -0.04));
  }
});
// ---- 4 VIEIRA: on the beach she lifts a huge scallop shell; two kids point and laugh
scene('vieira', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const S = sv3(p, 2), sh = tSh(p), tMas = cue(p, 'mas');
  setBeach(lt);
  if (S === 1) {
    const lift = EZ.o3(clamp(sh / 0.5));
    const g = hum(540, G, 0.95, P_(C3.vieira, { focus: 'vie', eyes: 'happy', mouth: 'grin', arms: [[lerp(0.4, 2.6, lift), -0.4], [lerp(0.4, 2.6, lift), 0.4]] }));
    s3Shell(540, g.head[1] - g.r * 2.4 + (1 - lift) * 300, 1.2, Math.sin(lt * 3) * 0.08); sparkRing(540, g.head[1] - g.r * 2.8, 220, 8, 18);
    sign('VIEIRA', '= CONCHA', lt, cue(p, 'Vieira') - 0.15);
  } else {   // «mas talvez não só»: the two kids laugh, then freeze — a "?" pops over her
    const laugh = lt < tMas;
    const gA = hum(250, G + 10, 0.66, P_(C3.kidA, { focus: 'ka', eyes: laugh ? 'closed' : 'wide', mouth: laugh ? 'grin' : 'o', arms: laugh ? ['point', [2.6, -2.4]] : ['down', 'down'], jump: laugh ? -Math.abs(Math.sin(lt * 12)) * 20 : 0 }));
    hum(460, G + 14, 0.62, P_(C3.kidB, { eyes: laugh ? 'closed' : 'wide', mouth: laugh ? 'grin' : 'o', arms: laugh ? [[2.6, 2.4], 'point'] : ['down', 'down'], jump: laugh ? -Math.abs(Math.sin(lt * 12 + 1)) * 20 : 0 }));
    const g = hum(820, G, 0.9, P_(C3.vieira, { focus: 'vie', eyes: laugh ? 'open' : 'happy', mouth: laugh ? 'frown' : 'smile', arms: ['hold', 'hip'], hold: (hx, hy) => s3Shell(hx, hy - 40, 0.5, 0.2) }));
    if (laugh) say('HAHA, CONCHA!', lt, p.st - p.base + 0.1, { x: 380, y: 560, tx: gA.head[0], ty: gA.head[1] - 60, size: 56 });
    else fx(() => rpBigQ(820, 640, 170 * inK(lt, tMas, 0.25), lt));
  }
});
// ---- 5 SANTIAGO: the scallop is the badge of Santiago — a knight on horseback raises his sword and shouts; the army charges
scene('santiago', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tEnt = cue(p, 'Então');
  if (lt >= tEnt - 0.1) {   // «Então não ri de um Vieira»: back on the beach, the kids bow; Vieira holds the shell like a shield, the knight behind her
    setBeach(lt);
    const bow = EZ.o3(clamp((lt - tEnt) / 0.4));
    hum(240, G + 10, 0.64, P_(C3.kidA, { eyes: 'wide', mouth: 'o', lean: 0.5 * bow, arms: ['down', 'down'], red: 0.3 }));
    hum(420, G + 14, 0.6, P_(C3.kidB, { eyes: 'wide', mouth: 'o', lean: 0.5 * bow, arms: ['down', 'down'], red: 0.3 }));
    const g = hum(760, G, 0.92, P_(C3.vieira, { focus: 'vie', eyes: 'happy', mouth: 'grin', arms: ['hip', 'hold'], hold: (hx, hy) => s3Shield(hx, hy - 30, 0.55, 0.1) }));
    ctx.save(); ctx.globalAlpha = 0.85; hum(940, G - 40, 1.05, P_(C3.knight, { eyes: 'open', mouth: 'flat', brows: -0.4, arms: ['cross', 'cross'], noShadow: true })); ctx.restore();
    fx(() => cbStamp('RESPEITA!', 540, 720, 80, clamp((lt - tEnt - 0.6) / 0.3), '#e0403a', -0.1));
    sign('VIEIRA', null, lt, tEnt - 0.2);
    return;
  }
  setBattle(lt);
  if (S === 1) {   // the knight on his horse raises the sword: «SANTIAGO!»
    rpHorse(540, G + 40, 1.0, lt, { saddle: true, walk: false });
    const raise = EZ.o3(clamp(sh / 0.4));
    const g = hum(520, G - 330, 0.78, P_(C3.knight, { focus: 'kni', eyes: 'open', mouth: 'shout', brows: -0.5, noShadow: true, arms: [[0.4, -1.4], [lerp(1.2, 3.0, raise), 0]], hold: (hx, hy) => s3Sword(hx, hy, Math.PI, 0.9) }));
    s3Shield(430, G - 560, 0.55, -0.15);
    if (raise > 0.95) sparkBurst(g.hand(1)[0], g.hand(1)[1] - 300, lt, p.st - p.base + 0.4);
    say('SANTIAGO!', lt, p.st - p.base + 0.35, { x: 540, y: 470, tx: g.head[0], ty: g.head[1] - 60, size: 78 });
    sign('SANTIAGO', '= CONCHA', lt, cue(p, 'Era') - 0.15);
  } else if (S === 2) {   // the knights charge toward the camera, shields with the red shell
    for (let i = 0; i < 4; i++) { const k = (i % 2) * 0.1, x = 160 + i * 250, y = G + 30 - (i % 2) * 60;
      hum(x, y, 0.72 + k, P_(C3.knight, { key: 'kn' + i, focus: i === 1 ? 'kni' : undefined, eyes: 'open', mouth: 'shout', brows: -0.5, walk: 2.4, run: true, arms: [[1.0, -1.2], [2.8, 0]], hold: (hx, hy) => s3Sword(hx, hy, Math.PI, 0.7) }));
      s3Shield(x - 60, y - 520 * (0.72 + k), 0.4, -0.1); }
    for (let i = 0; i < 5; i++) { const u = mod(lt * 1.5 + i / 5, 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); cbShape(cbP.ell(100 + i * 230, G + 40, 60 + u * 80, 24 + u * 20), '#e8d8b8', { flat: true, shade: 0, line: false }); ctx.restore(); }
    fx(() => bigText('AO ATAQUE!', 540, 700, 88, inK(lt, p.st - p.base + 0.2, 0.25), { color: '#ffd23f', rot: -0.05 }));
  } else {   // close on the shield: the red scallop shines
    const g = hum(540, G, 1.0, P_(C3.knight, { focus: 'kni', eyes: 'open', mouth: 'grin', brows: -0.3, arms: ['hold', [2.4, -0.4]], hold: (hx, hy) => s3Sword(hx, hy, Math.PI * 0.9, 0.9) }));
    s3Shield(g.head[0] - 40, g.head[1] + 330, 0.85, -0.05); sparkRing(g.head[0] - 40, g.head[1] + 330, 180, 8, 20);
  }
});
// ---- 6 SILVA + BARROS: the leafy family jumps out of the bushes, the muddy family climbs out of the clay pit, the photographer's flash
scene('silva', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tBar = cue(p, 'Barros'), tPoe = cue(p, 'Põe');
  setClayPit(lt);
  if (lt >= tPoe - 0.1) {   // «Põe os dois numa foto de família»: everyone squeezes together, the flash → the photo
    const u = lt - tPoe + 0.1;
    s3Mud(780, G + 30, 260, lt);
    const fam = [[C3.silva, 220, 0.86, 'leaf'], [C3.silvaW, 400, 0.8, 'leaf'], [C3.barros, 620, 0.86, 'mud'], [C3.barrosKid, 800, 0.62, 'mud']];
    fam.forEach(([c, x, s, kind], i) => { const g = hum(x, G + i * 3, s, P_(c, { focus: i === 0 || i === 2 ? c.key : undefined, eyes: 'happy', mouth: 'grin', arms: i % 2 ? ['wave', 'hip'] : ['hip', 'cheer'] })); kind === 'leaf' ? leafOn(g) : mudOn(g); });
    if (u > 0.8) { fx(() => { const k = clamp((u - 0.8) / 0.12); ctx.save(); ctx.fillStyle = `rgba(255,255,255,${(1 - k) * 0.9})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      if (u > 0.95) cbPolaroid(540, 840, 1.3 * EZ.back(clamp((u - 0.95) / 0.3)), -0.05, () => { ctx.fillStyle = '#a8c86a'; ctx.fillRect(-150, -150, 300, 300); [['#4f8a3a', -100], ['#7cc44a', -35], ['#a8643a', 35], ['#c8743a', 100]].forEach(([c, x]) => { cbShape(cbP.rr(x - 26, 20, 52, 130, 18), c, { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(x, -10, 30, 30), x < 0 ? CB.skin.tan : CB.skin.brown, { flat: true, shade: 0, lw: 3 }); }); }, {}); }); }
    else s3Camera(980, G + 10, 0.8, 0);
    fx(() => labelW('SILVA + BARROS', 540, 620, 56, inK(lt, tPoe + 0.2, 0.25), '#ffd23f'));
  } else if (lt >= tBar - 0.1) {   // «Barros quer dizer barro»: the Barros dad rises out of the clay pit; the kid slips in — SPLASH
    s3Mud(540, G + 40, 420, lt);
    const up = EZ.o3(clamp((lt - tBar) / 0.5));
    const g = hum(420, G + 40 + (1 - up) * 420, 0.92, P_(C3.barros, { focus: 'bar', eyes: 'closed', mouth: 'grin', arms: ['cheer', 'cheer'], noShadow: true })); mudOn(g);
    s3Mud(540, G + 40, 420, lt);
    const slip = lt - tBar - 0.7; if (slip > 0) { const gk = hum(760, G + Math.min(1, slip / 0.4) * 160, 0.62, P_(C3.barrosKid, { eyes: 'wide', mouth: 'shout', lean: -0.4, arms: ['up', 'up'], noShadow: true })); mudOn(gk, clamp(slip / 0.4)); s3Splat(760, G + 40, lt, tBar + 1.05); }
    sign('BARROS', '= BARRO', lt, tBar - 0.15);
  } else {   // «Silva quer dizer mato»: the Silva family bursts out of the bushes, leaves flying
    const pop = EZ.back(clamp(sh / 0.35)), pop2 = EZ.back(clamp((sh - 0.25) / 0.35));
    const g1 = hum(380, G + 40 + (1 - pop) * 500, 0.92, P_(C3.silva, { focus: 'sil', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'] })); leafOn(g1);
    const g2 = hum(700, G + 40 + (1 - pop2) * 500, 0.84, P_(C3.silvaW, { eyes: 'happy', mouth: 'smile', arms: ['wave', 'hip'] })); leafOn(g2);
    for (let i = 0; i < 5; i++) svBush(-60 + i * 280, G + 90, 1.4, ['#4f8f34', '#3f7f2c', '#5f9f3a'][i % 3], 'fr' + i);
    s3Leaves(380, G - 500, lt, p.st - p.base); s3Leaves(700, G - 450, lt, p.st - p.base + 0.25);
    sign('SILVA', '= MATO', lt, cue(p, 'Silva') - 0.15);
  }
});
// ---- 7 TEIXEIRA: the friendly neighbour waters his hedge…
scene('teixeira', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const S = sv3(p, 2), sh = tSh(p);
  setYard(lt);
  const water = (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(0.3); cbShape(cbP.rr(-60, -40, 120, 90, 20), '#5bc0ff', { flat: true, shade: 0, lw: 4 }); cbLine([[60, -10], [150, -70]], { w: 14, c: '#5bc0ff' }); ctx.restore(); for (let i = 0; i < 6; i++) { const u = mod(lt * 2 + i / 6, 1); cbShape(cbP.ell(hx + 150 + u * 120, hy - 70 + u * u * 260, 7, 10), '#7fd0ff', { flat: true, shade: 0, lw: 2 }); } };
  if (S === 1) {
    s3Yew(820, G + 20, 0.42, lt, 1);
    hum(420, G, 0.92, P_(C3.teixeira, { focus: 'tei', eyes: 'happy', mouth: 'grin', arms: ['wave', [1.4, -0.5]], hold: water }));
    say('BOM DIA, VIZINHO!', lt, p.st - p.base + 0.2, { x: 420, y: 520, tx: 420, ty: 620, size: 54 });
  } else {   // he leans on the fence with a cup of coffee, waving
    for (let x = -200; x < W + 300; x += 60) cbShape(cbP.rr(x, G - 300, 26, 320, [12, 12, 0, 0]), '#f2ead8', { flat: true, shade: 0, lw: 3.5 });
    cbLine([[-200, G - 240], [W + 300, G - 240]], { w: 12, c: '#d8c8a8' });
    hum(540, G + 120, 1.05, P_(C3.teixeira, { focus: 'tei', eyes: 'happy', mouth: 'smile', arms: ['wave', 'hold'], hold: (hx, hy) => rpPot(hx + 10, hy + 30, 0.45, 0) }));
  }
  sign('TEIXEIRA', null, lt, cue(p, 'Teixeira') - 0.15);
});
// ---- 8 TEIXO: …but the name comes from the yew — the most poisonous tree in Europe (a crow eats a berry and faints, the skull sign)
scene('teixo', { z1: 0.92, z2: 1.15, ty: 880 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p);
  setYewForest(lt);
  s3Yew(S === 3 ? 760 : 540, G + 20, 0.95, lt, 1);
  if (S === 3) {   // a goat trots to the yew to nibble it — the shepherd grabs it by the horns and drags it back: «NÃO!»
    const pull = clamp((sh - 0.45) / 0.5), gx = lerp(lerp(200, 560, clamp(sh / 0.45)), 380, EZ.io(pull));
    ctx.save(); ctx.translate(gx, G); cbShape(cbP.ell(0, -110, 110, 70), '#f2ead8', { bb: [-180, -40], shade: 8 }); for (const lx of [-70, -30, 40, 80]) cbLine([[lx, -60], [lx + Math.sin(lt * 14 + lx) * 8, 0]], { w: 12, c: '#6a5a48' }); cbShape(cbP.ell(110, -180, 50, 44), '#f2ead8', { flat: true, shade: 0, lw: 5 }); cbLine([[90, -220], [70, -270]], { w: 9, c: '#8a7a68' }); cbLine([[120, -222], [130, -275]], { w: 9, c: '#8a7a68' }); cbShape(cbP.ell(122, -186, 6, 6), CB.line, { flat: true, shade: 0, line: false }); cbShape(cbP.poly([[140, -150], [150, -110], [126, -140]]), '#d8cbb4', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    hum(gx - 170, G, 0.82, P_(C3.farmer7, { key: 'past', focus: 'past', eyes: pull > 0 ? 'wide' : 'open', mouth: pull > 0 ? 'shout' : 'o', red: 0.3 * pull, lean: -0.3 * pull, arms: [[1.6, -0.2], [1.5, 0.2]] }));
    if (pull > 0) say('NÃO!', lt, p.st - p.base + 0.45, { x: 300, y: 560, tx: gx - 170, ty: 900, size: 72 });
    focusAt(540, G - 520, 300, 'goat');
  } else if (S === 1) {   // a crow pecks a red berry… X eyes, it falls off the branch
    const fall = clamp((sh - 0.5) / 0.4), bx = 760, by = G - 640 + EZ.i2(fall) * 640;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(fall * 2.8); cbShape(cbP.ell(0, 0, 60, 44), '#2b2b30', { bb: [-44, 44], shade: 6, lw: 4 }); cbShape(cbP.ell(48, -26, 30, 28), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[72, -30], [104, -22], [72, -14]]), '#ffb02e', { flat: true, shade: 0, lw: 3 });
    if (fall > 0) { ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; for (const d of [[-8, -8, 8, 8], [8, -8, -8, 8]]) { ctx.beginPath(); ctx.moveTo(52 + d[0], -30 + d[1]); ctx.lineTo(52 + d[2], -30 + d[3]); ctx.stroke(); } } else cbShape(cbP.ell(54, -30, 6, 6), '#ffffff', { flat: true, shade: 0, line: false });
    ctx.restore(); focusAt(640, G - 560, 260, 'yew');
    if (fall > 0) fx(() => bigText('X_X', 820, 640, 80, inK(lt, p.st - p.base + 0.5, 0.2), { color: '#ffffff' }));
  } else {   // the wooden skull sign: «VENENOSA»
    cbShape(cbP.rr(184, G - 420, 26, 440, 6), '#6a3a1e', { flat: true, shade: 0, lw: 3.5 });
    ctx.save(); ctx.translate(200, G - 470); ctx.rotate(-0.06 + Math.sin(lt * 3) * 0.03); cbShape(cbP.rr(-170, -110, 340, 220, 12), '#e8d8a8', { flat: true, shade: 0, lw: 5 }); cbSkull(0, -24, 0.55); cbText('VENENOSA', 0, 84, 44, { color: '#c4302a', stroke: 0 }); ctx.restore();
    focusAt(400, G - 500, 300, 'skull');
    fx(() => cbStamp('PERIGO!', 640, 760, 70, clamp((sh - 0.3) / 0.25), '#e0403a', 0.12));
  }
  sign('TEIXEIRA', '= TEIXO', lt, cue(p, 'teixo') - 0.2);
});
// ---- 9 ARCOS: the yew wood of the war bows — archers draw and loose, arrows hit the targets; then Teixeira in a hood, huge
scene('arcos', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tTem = cue(p, 'Tem');
  setRange(lt);
  if (lt >= tTem - 0.1) {   // «Tem sobrenome que é bem maior do que parece»: Teixeira, now an archer, grows huge (low angle), sparkles
    const nT = Math.max(0, Math.round((p.st - p.base - tTem) / 1.0)), ts = Math.max(tTem - 0.1, p.st - p.base);
    if (nT === 1) {   // he looses one arrow that splits the one already in the bull's-eye (sparks), the kids gasp
      for (const [r, c] of [[220, '#ffffff'], [170, '#e0403a'], [120, '#ffffff'], [70, '#e0403a'], [28, '#ffd23f']]) cbShape(cbP.ell(820, G - 520, r, r), c, { flat: true, shade: 0, lw: 6 });
      cbLine([[820, G - 300], [820, G + 20]], { w: 14, c: '#6a4a2a' });
      const fly = clamp((lt - ts - 0.3) / 0.25);
      hum(230, G, 0.86, P_(C3.teixeira, { focus: 'tei', hat: 'hood', hatC: '#2f5a2f', eyes: 'open', mouth: fly >= 1 ? 'grin' : 'flat', brows: -0.3, cloth: { type: 'tunic', color: '#3f6b3a', hood: '#2f5a2f', trim: '#c8a24a', belt: '#5a3a26' }, arms: [[1.55, 0], [1.45, fly > 0 ? -0.2 : -1.5]] }));
      s3Bow(440, G - 560, fly > 0 ? 0 : 1, 0.75);
      s3Arrow(lerp(500, 690, EZ.i2(fly)), G - 560 + fly * 40, 0.05, 0.9);
      if (fly >= 1) { sparkBurst(820, G - 520, lt, ts + 0.55); fx(() => bigText('NA MOSCA!', 540, 700, 90, inK(lt, ts + 0.6, 0.2), { color: '#ffd23f', rot: -0.05 })); }
      return;
    }
    if (nT >= 2) {   // low angle: he flexes with the bow over his head, the two kids look up open-mouthed
      const fl = Math.sin(lt * 6) * 0.15;
      hum(250, G + 20, 0.6, P_(C3.kidA, { eyes: 'wide', mouth: 'o', lean: -0.2, arms: [[2.6, 2.3], 'down'] }));
      hum(840, G + 20, 0.58, P_(C3.kidB, { eyes: 'wide', mouth: 'o', lean: -0.2, flip: true, arms: ['down', [2.6, -2.3]] }));
      const g2 = hum(540, G + 40, 1.15, P_(C3.teixeira, { focus: 'tei', hat: 'hood', hatC: '#2f5a2f', eyes: 'happy', mouth: 'grin', cloth: { type: 'tunic', color: '#3f6b3a', hood: '#2f5a2f', trim: '#c8a24a', belt: '#5a3a26' }, arms: [[2.9 + fl, 0.6], [2.9 - fl, -0.6]] }));
      s3Bow(540, g2.head[1] - g2.r * 2.2, 0, 0.8);
      sparkRing(g2.head[0], g2.head[1], 260, 10, 22);
      fx(() => bigText('BEM MAIOR!', 540, 640, 96, inK(lt, ts + 0.1, 0.25), { color: '#ffd23f', rot: -0.04 }));
      return;
    }
    const grow = EZ.back(clamp((lt - tTem) / 0.5));
    const g = hum(540, G + 40, 0.8 + 0.35 * grow, P_(C3.teixeira, { focus: 'tei', hat: 'hood', hatC: '#2f5a2f', eyes: 'open', mouth: 'grin', brows: -0.3, cloth: { type: 'tunic', color: '#3f6b3a', hood: '#2f5a2f', trim: '#c8a24a', belt: '#5a3a26' }, arms: [[1.5, 0], [1.3, -1.2]], hold: (hx, hy) => s3Bow(hx - 40, hy - 20, 0.6, 0.9) }));
    sparkRing(g.head[0], g.head[1], 240, 10, 22);
    fx(() => bigText('BEM MAIOR!', 540, 700, 96, inK(lt, tTem + 0.6, 0.25), { color: '#ffd23f', rot: -0.04 }));
    return;
  }
  if (S === 1 || S === 3) {   // three archers in a row draw the bows and loose together
    const ph = mod(sh * 1.2, 1), draw = ph < 0.6 ? EZ.io(ph / 0.6) : 0;
    for (let i = 0; i < 3; i++) { const x = 220 + i * 300 + (S === 3 ? 40 : 0);
      hum(x, G + i * 6, 0.82, P_(C3.archer(i), { focus: i === 1 ? 'arc1' : undefined, eyes: 'open', mouth: draw > 0.5 ? 'flat' : 'grin', brows: -0.3, arms: [[1.55, 0], [1.45, -1.3 * draw - 0.2]], hold: undefined }));
      s3Bow(x + 210, G - 560, draw, 0.75);
      if (ph > 0.6) s3Arrow(x + 300 + (ph - 0.6) * 2400, G - 560 - (ph - 0.6) * 300, -0.12, 0.8); }
    fx(() => bigText('ARCOS DE GUERRA', 540, 660, 66, inK(lt, cue(p, 'madeira') - 0.1, 0.25), { color: '#ffffff', rot: -0.03 }));
  } else {   // the target: three arrows thunk into the bull's-eye one after another
    focusAt(540, 820, 240, 'target');
    for (const [r, c] of [[300, '#ffffff'], [230, '#e0403a'], [160, '#ffffff'], [90, '#e0403a'], [36, '#ffd23f']]) cbShape(cbP.ell(540, 900, r, r), c, { flat: true, shade: 0, lw: 6 });
    for (let k = 0; k < 3; k++) { const t0 = 0.15 + k * 0.3; if (sh < t0) { s3Arrow(lerp(-300, 540, clamp((sh - t0 + 0.15) / 0.15)), 900 + k * 30 - 30, 0, 1); continue; } s3Arrow(540 - 150 + Math.sin((sh - t0) * 60) * 6 * Math.exp(-(sh - t0) * 8), 900 + k * 30 - 30, 0.04 * (k - 1), 1); sparkBurst(540, 900 + k * 30 - 30, lt, p.st - p.base + t0); }
  }
});
// ---- 10 CHAVES: not just the kid in the barrel — the lid pops, a kid peeks out…
scene('chaves', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const sh = tSh(p);
  setVillage(lt, { seed: 'ch3', sky: 'warm' });
  if (p.setup % 2 === 0) {   // he stands on the barrel holding up a giant golden key — «CHAVE?» — and shrugs
    s3Barrel(540, G + 20, 1.1, null); const lift = EZ.back(clamp(sh / 0.4));
    const g = hum(540, G - 360, 0.72, P_(C3.chavesKid, { focus: 'chk', eyes: 'happy', mouth: 'grin', arms: [[lerp(0.6, 2.8, lift), -0.2], sh > 0.6 ? 'shrug' : 'hip'], noShadow: true, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); ctx.rotate(-0.4); cbShape(cbP.ell(0, -90, 60, 60), '#ffd23f', { bb: [-150, -30], shade: 8 }); cbShape(cbP.ell(0, -90, 24, 24), '#c8a24a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-14, -40, 28, 200, 6), '#ffd23f', { bb: [-40, 160], shade: 6 }); cbShape(cbP.rr(14, 110, 50, 24, 4), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(14, 60, 36, 24, 4), '#ffd23f', { flat: true, shade: 0, lw: 4 }); ctx.restore(); sparkRing(hx, hy - 130, 120, 6, 14); } }));
    say('CHAVE?', lt, p.st - p.base + 0.3, { x: 780, y: 540, tx: g.head[0] + 40, ty: g.head[1] - 40, size: 64 });
    sign('CHAVES', null, lt, cue(p, 'Chaves') - 0.15); return;
  }
  const lid = EZ.back(clamp((sh - 0.2) / 0.35)), up = EZ.o3(clamp((sh - 0.3) / 0.4));
  focusAt(540, G - 560, 300, 'chk'); hum(540, G - 40 + (1 - up) * 380, 0.8, P_(C3.chavesKid, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], noShadow: true }));
  s3Barrel(540, G + 20, 1.1, null); ctx.save(); ctx.translate(540, G + 20); ctx.scale(1.1, 1.1); ctx.translate(320 * lid, -345 - 520 * lid); ctx.rotate(-2.4 * lid); cbShape(cbP.ell(0, 0, 132, 26), '#8a5a36', { flat: true, shade: 0, lw: 5 }); ctx.restore();
  if (lid > 0.9) fx(() => bigText('PLOC!', 800, 720, 80, inK(lt, p.st - p.base + 0.35, 0.2), { color: '#ffffff', rot: 0.1 }));
  sign('CHAVES', null, lt, cue(p, 'Chaves') - 0.15);
});
// ---- 11 TERMAS: …it comes from a Roman town of hot springs (Aquae Flaviae): bathers in the steaming pool, the emperors, the Colosseum
scene('termas', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tImp = cue(p, 'imperadores'), tCol = cue(p, 'Coliseu');
  if (lt >= tImp - 0.1) {   // the emperor (laurel crown) points proudly at the Colosseum; workers lift a block with a rope
    svSky('warm'); s3Colosseum(560, 1150, 1.15); s3Floor(1150, '#e0cca0', '#c8b080');
    const g = hum(260, G, 0.92, P_(C3.emperor, { focus: 'emp', eyes: 'happy', mouth: 'grin', arms: ['hip', [1.9, 0]] }));
    const lift = mod((lt - tImp) * 0.8, 1); cbLine([[860, 300], [860, 700 - lift * 300]], { w: 6, c: '#6a4a2a' }); cbShape(cbP.rr(800, 700 - lift * 300, 120, 90, 6), '#e2cfa8', { flat: true, shade: 0, lw: 4 });
    hum(760, G + 10, 0.66, P_(CAST.roman(1), { eyes: 'closed', mouth: 'frown', red: 0.4, arms: [[2.8, 0.1], [2.8, -0.1]] }));
    fx(() => labelW('COLISEU', 540, 640, 64, inK(lt, tCol - 0.1, 0.25), '#ffd23f'));
    sign('CHAVES', '= AQUAE FLAVIAE', lt, tImp - 0.2);
    return;
  }
  setBaths(lt, 1);
  s3Pool(G - 120, lt); s3Steam(540, G - 120, lt, 1000, 12, 0.6);
  if (S === 1 || S === 3) {   // three bathers sink into the hot water, sigh with pleasure; a rubber duck floats by
    for (let i = 0; i < 3; i++) { const x = 220 + i * 320 + (S === 3 ? -60 : 0), sink = Math.sin(lt * 1.5 + i) * 10;
      const g = hum(x, G + 300 + sink, 0.78, P_(C3.bather(i), { focus: i === 1 ? 'bat1' : undefined, eyes: 'closed', mouth: 'smile', blush: true, arms: i === 1 ? [[2.6, 2.4], [2.6, -2.4]] : ['up', 'wave'], noShadow: true }));}
    s3Pool(G - 60, lt, 'rgba(95,208,216,0.85)', 'rgba(42,159,184,0.95)');
    ctx.save(); ctx.translate(lerp(-100, 1200, mod(lt * 0.25, 1)), G - 70 + Math.sin(lt * 4) * 8); cbShape(cbP.ell(0, 0, 50, 32), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(30, -38, 26, 24), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[50, -40], [74, -34], [50, -28]]), '#ff9f43', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    fx(() => say('AAAH…', lt, p.st - p.base + 0.25, { x: 540, y: 560, tx: 540, ty: 760, size: 60 }));
    fx(() => labelW('ÁGUAS QUENTES', 540, 650, 58, inK(lt, cue(p, 'águas') - 0.1, 0.25), '#ff9f43', '#ffffff'));
  } else {   // a Roman dips his toe, jumps out — too hot! — steam explodes
    const jump = clamp((sh - 0.35) / 0.4);
    const g = hum(540, G - 120 - Math.sin(jump * Math.PI) * 260, 0.9, P_(C3.bather(2), { focus: 'bat2', eyes: jump > 0 ? 'wide' : 'open', mouth: jump > 0 ? 'shout' : 'o', red: jump > 0 ? 0.8 : 0.1, arms: jump > 0 ? ['up', 'up'] : ['hip', 'hip'], noShadow: true }));
    s3Pool(G - 60, lt, 'rgba(95,208,216,0.85)', 'rgba(42,159,184,0.95)');
    if (jump > 0) fx(() => bigText('QUENTE!', 540, 700, 96, inK(lt, p.st - p.base + 0.35, 0.2), { color: '#ff5f3f', rot: 0.06 }));
  }
});
// ---- 12 LEÃO: León was «Legio», the Roman legion — the legion marches past the milestone; the letters wear down: LEGIO → LEÃO; chatty villagers
scene('leao', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tGas = cue(p, 'gasta'), tFal = cue(p, 'falando');
  setRoad(lt);
  if (lt >= tFal - 0.3) {   // «de gente falando rápido»: four villagers chatter at high speed, bubbles overlap
    for (let i = 0; i < 4; i++) { const g = hum(170 + i * 250, G + (i % 2) * 14, 0.8, P_(C3.chatty(i), { focus: i === 1 || i === 2 ? 'ch' + i : undefined, eyes: 'happy', mouth: Math.sin(lt * 30 + i) > 0 ? 'o' : 'grin', arms: [Math.sin(lt * 9 + i) > 0 ? 'point' : 'shrug', 'hip'], jump: -Math.abs(Math.sin(lt * 14 + i)) * 10 })); }
    const words = ['LEGIO', 'LEGION', 'LEON', 'LEÃO']; for (let i = 0; i < 4; i++) say(words[i] + '!', lt, tFal - 0.3 + i * 0.12, { x: 200 + i * 230, y: 560 + (i % 2) * 120, tx: 170 + i * 250, ty: 820, size: 46 });
    fx(() => bigText('BLÁ BLÁ BLÁ', 540, 760, 70, inK(lt, tFal, 0.25), { color: '#ffffff', rot: -0.05 }));
  } else if (S === 2 || lt >= tGas - 0.1) {   // the milestone: the letters wear down with time
    const k = clamp((lt - (tGas - 0.4)) / 1.6), str = k < 0.25 ? 'LEGIO' : k < 0.5 ? 'LEGION' : k < 0.75 ? 'LEON' : 'LEÃO';
    s3Milestone(540, G + 20, 1.0, str, k); focusAt(540, G - 300, 260, 'ms');
    if (lt >= tGas - 0.1) { fx(() => { labelW('2000 ANOS', 540, 640, 60, inK(lt, tGas, 0.25), '#ffffff'); }); for (let i = 0; i < 6; i++) { const u = mod(lt * 0.9 + i / 6, 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); cbShape(cbP.ell(400 + i * 50, G - 300 - u * 200, 16, 12), '#e8dcc0', { flat: true, shade: 0, line: false }); ctx.restore(); } }
  } else if (S === 3) {   // the centurion hammers the camp sign into the ground — «LEGIO VII» — two soldiers salute stiffly
    const ph = mod(sh * 2.6, 1), down = ph < 0.3, sy = Math.floor(sh * 2.6) * 18;
    cbShape(cbP.rr(700, G - 520 + Math.min(sy, 60), 26, 520, 4), '#6a4a2a', { flat: true, shade: 0, lw: 4 }); ctx.save(); ctx.translate(713, G - 600 + Math.min(sy, 60)); ctx.rotate(0.03); cbShape(cbP.rr(-180, -80, 360, 140, 8), '#c4302a', { flat: true, shade: 0, lw: 5 }); cbText('LEGIO VII', 0, 0, 48, { color: '#ffd23f', stroke: 0 }); ctx.restore();
    hum(480, G, 0.9, P_(CAST.roman(0), { focus: 'cent', eyes: 'open', mouth: down ? 'shout' : 'flat', brows: -0.4, arms: [[down ? 1.3 : 2.9, -0.2], [down ? 1.3 : 2.9, 0.2]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.6, 1.1) }));
    if (down) fx(() => bigText('TUM!', 820, 700, 70, 1, { color: '#ffffff', rot: 0.08 }));
    for (const [x, i] of [[150, 1], [920, 2]]) hum(x, G + 10, 0.66, P_(CAST.roman(i), { eyes: 'open', mouth: 'flat', flip: x > 540, arms: [[2.6, 2.4], 'down'] }));
    sign('LEÃO', '= LEGIO', lt, cue(p, 'Leão') - 0.15);
  } else {   // the Roman legion marches along the road, standard «LEGIO VII»
    const off = mod(lt * 120, 260);
    for (let i = 0; i < 5; i++) { const x = -160 + i * 260 + off; hum(x, G + (i % 2) * 10, 0.74, P_(CAST.roman(i), { focus: i === 2 ? 'rom2' : undefined, eyes: 'open', mouth: 'flat', brows: -0.2, walk: 1.6, arms: ['swing', i === 2 ? [2.7, 0] : 'swing'], hold: i === 2 ? (hx, hy) => { cbLine([[hx, hy - 40], [hx, hy - 360]], { w: 10, c: '#6a4a2a' }); cbShape(cbP.rr(hx - 70, hy - 470, 140, 110, 6), '#c4302a', { flat: true, shade: 0, lw: 4 }); cbText('LEGIO', hx, hy - 424, 30, { color: '#ffd23f', stroke: 0 }); cbText('VII', hx, hy - 386, 30, { color: '#ffd23f', stroke: 0 }); } : undefined })); }
    sign('LEÃO', '= LEGIO', lt, cue(p, 'Leão') - 0.15);
  }
});
// ---- 13 RECEITA: the most feared «Leão» in Brazil doesn't even roar: the tax lion in a suit stamps the form; the taxpayer's money flies into his drawer
scene('receita', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 2), sh = tSh(p), tNem = cue(p, 'Nem'), tRec = cue(p, 'Receita');
  setOffice(lt);
  if (lt < tNem - 0.1) {   // «E o Leão mais temido do Brasil?»: the taxpayer opens the door — the lion behind the desk turns slowly; the taxpayer gulps
    s3Lion(700, G, 0.95, lt, { focus: true, eyes: 'open', mouth: 'smirk', glasses: true }); s3Desk(700, G + 60, 520, 1);
    hum(260, G + 10, 0.86, P_(C3.taxpayer, { focus: 'tax', eyes: 'wide', mouth: 'o', red: 0.2, arms: [[0.9, -1.6], [0.9, -1.6]] }));
    fx(() => bigText('GULP…', 300, 700, 64, inK(lt, p.st - p.base + 0.3, 0.2), { color: '#ffffff' }));
  } else if (S === 1 || lt < tRec) {   // «Nem ruge»: he just lifts the stamp, silent; slams it on the form
    s3Lion(620, G, 0.95, lt, { focus: true, eyes: 'closed', mouth: 'smirk', glasses: true, arm: EZ.o3(clamp((lt - tNem) / 0.3)) * (lt - tNem < 0.6 ? 1 : 0), hold: (hx, hy) => svStamp(hx, hy + 120, 0.8, 1) }); s3Desk(620, G + 60, 560, 1);
    s3Paper(560, G - 360, 0.9, -0.06, 'IMPOSTO', { stamp: 'PAGO', stampK: clamp((lt - tNem - 0.6) / 0.2), stampC: '#c4302a' });
    if (lt - tNem > 0.6) fx(() => bigText('PÁ!', 760, 760, 90, inK(lt, tNem + 0.6, 0.2), { color: '#ffd23f' }));
    fx(() => labelW('NEM RUGE', 540, 640, 60, inK(lt, tNem, 0.25), '#ffffff'));
  } else {   // «é o da Receita Federal»: the taxpayer's pockets turn out, notes fly into the lion's open drawer
    s3Lion(760, G, 0.9, lt, { focus: true, eyes: 'happy', mouth: 'smirk', glasses: true });
    hum(300, G + 10, 0.9, P_(C3.taxpayer, { focus: 'tax', eyes: 'closed', mouth: 'frown', red: 0.5, arms: ['shrug', 'shrug'] }));
    for (let i = 0; i < 8; i++) { const u = mod(lt * 1.6 + i / 8, 1); cbBill(lerp(300, 760, u), G - 500 - Math.sin(u * Math.PI) * 300, 0.6, u * 6 + i); }
    fx(() => labelW('RECEITA FEDERAL', 540, 640, 58, inK(lt, tRec - 0.1, 0.25), '#ffd23f'));
  }
  sign('LEÃO', null, lt, cue(p, 'Leão') - 0.15);
});
// ---- 14 FIDALGO: «Mas um nome ganha de todos»: the palace curtains open, spotlight… a tiny noble; «filho de algo» — the portrait of his dad; the noble ladder
scene('fidalgo', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 4), sh = tSh(p), tFid = cue(p, 'Fidalgo'), tFilho2 = cue(p, 'Filho'), tEra = cue(p, 'Era'), tImp = cue(p, 'imposto'), tVan = cue(p, 'vantagem');
  setPalace(lt);
  if (lt < tFid - 0.05) {   // drum roll: the red curtains pull apart, a spotlight finds the throne
    const op = EZ.io(clamp((lt - 0.2) / 0.9));
    s3Throne(540, G, 1.0); cbGlow(540, G - 400, 500, '#fff6c0', 0.4 * op);
    for (const sd of [-1, 1]) cbShape(cbP.rr(sd < 0 ? -700 : 540 + op * 900, -700, 1240 - op * 900 + (sd < 0 ? 0 : 0), H + 1400, 0), '#a81a2a', { flat: true, shade: 0, lw: 6 });
    focusAt(540, G - 500, 300, 'throne');
    fx(() => bigText('UM NOME…', 540, 680, 88, inK(lt, 0.4, 0.25), { color: '#ffd23f' }));
  } else if (lt < tEra - 0.05) {   // «Fidalgo: filho de algo. Filho de alguém.»: a tiny noble climbs onto the throne; the portrait of his dad lights up
    s3Throne(620, G, 1.0);
    ctx.save(); ctx.translate(250, 560); cbShape(cbP.rr(-150, -190, 300, 380, 12), '#c8a24a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-120, -160, 240, 320, 6), '#3a2a40', { flat: true, shade: 0, lw: 4 }); hum(0, 400, 0.42, P_(C3.king, { eyes: 'happy', mouth: 'smile', arms: ['hip', 'hip'], noShadow: true })); ctx.restore();
    if (lt >= tFilho2 - 0.1) { cbGlow(250, 560, 300, '#fff2a8', 0.5); fx(() => labelW('ALGUÉM', 250, 1180, 50, inK(lt, tFilho2, 0.25), '#ffffff')); }
    const g = hum(620, G - 260, 0.55, P_(C3.fidalgo, { focus: 'fid', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: -Math.abs(Math.sin(lt * 8)) * 20 }));
    sign('FIDALGO', '= FILHO DE ALGO', lt, tFid - 0.15);
  } else if (lt < tVan - 0.1 && Math.round((p.st - p.base - tEra) / 1.0) === 1) {   // the fidalgo jumps to reach the next step… bonks and falls back on his bottom; the count laughs
    for (let k = 0; k < 2; k++) cbShape(cbP.rr(160 + k * 420, G - k * 300, 520, 40 + k * 300, 6), '#e8c86a', { bb: [G - k * 300, G + 40], shade: 8, lw: 5 });
    hum(820, G - 300, 0.8, P_(C3.knight, { key: 'cde', focus: 'cde', eyes: 'closed', mouth: 'grin', arms: ['hip', [2.4, -2.2]] }));
    const ph = mod(sh * 1.3, 1), jy = ph < 0.45 ? -Math.sin(ph / 0.45 * Math.PI) * 260 : 0, sat = ph > 0.45;
    hum(380, G + jy, 0.62, P_(C3.fidalgo, { focus: 'fid', eyes: sat ? 'wide' : 'happy', mouth: sat ? 'o' : 'grin', red: sat ? 0.4 : 0, arms: sat ? ['up', 'up'] : [[2.9, 0.2], [2.9, -0.2]], lean: sat ? -0.25 : 0 }));
    if (sat) fx(() => bigText('TOIM!', 380, 700, 80, inK(lt, p.st - p.base + 0.45 / 1.3, 0.2), { color: '#ffffff', rot: -0.1 }));
    say('HAHAHA!', lt, p.st - p.base + 0.2, { x: 780, y: 560, tx: 820, ty: 780, size: 56 });
  } else if (lt < tVan - 0.1 && Math.round((p.st - p.base - tEra) / 1.0) >= 2) {   // the king, from the top of the stairs, looks for him with a spyglass: «ONDE?» — he is tiny, far below, waving
    s3Floor(G + 40, '#d8b85a', '#b8963a');
    const g = hum(360, G + 60, 1.05, P_(C3.king, { focus: 'king', eyes: 'open', mouth: 'o', lean: 0.25, arms: [[1.3, -0.5], 'hip'], hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(0.5); cbShape(cbP.rr(-20, -30, 200, 46, 10), '#c8a24a', { bb: [-30, 16], shade: 6 }); cbShape(cbP.rr(170, -38, 40, 62, 8), '#8a6a2a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }));
    ctx.save(); ctx.globalAlpha = 0.9; cbShape(cbP.ell(800, 1000, 130, 130), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(800, 1000, 124, 0, TAU); ctx.clip(); hum(800, 1090, 0.3, P_(C3.fidalgo, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: -Math.abs(Math.sin(lt * 9)) * 10 })); ctx.restore();
    say('ONDE?', lt, p.st - p.base + 0.15, { x: 360, y: 520, tx: g.head[0], ty: g.head[1] - 60, size: 66 });
    fx(() => labelW('O MAIS BAIXINHO', 540, 640, 56, 1, '#ffffff'));
  } else if (lt < tVan - 0.1) {   // «o nobre mais baixinho que existia»: the ladder of nobles — king on top, the fidalgo on the lowest step, waving
    for (let k = 0; k < 4; k++) cbShape(cbP.rr(140 + k * 200, G - k * 170, 260, 40 + k * 170, 6), '#e8c86a', { bb: [G - k * 170, G + 40], shade: 8, lw: 5 });
    hum(840, G - 510, 0.55, P_(C3.king, { eyes: 'open', mouth: 'flat', arms: ['cross', 'cross'] }));
    hum(640, G - 340, 0.5, P_(C3.english, { key: 'duq', eyes: 'open', mouth: 'flat', arms: ['hip', 'hip'] }));
    hum(440, G - 170, 0.48, P_(C3.knight, { key: 'cde', eyes: 'open', mouth: 'flat', arms: ['cross', 'cross'] }));
    const g = hum(250, G, 0.42, P_(C3.fidalgo, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: -Math.abs(Math.sin(lt * 9)) * 16 })); focusAt(540, G - 450, 300, 'esc');
    fx(() => labelW('O MAIS BAIXINHO', 540, 640, 56, inK(lt, tEra + 0.3, 0.25), '#ffffff'));
  } else {   // «a maior vantagem era não pagar imposto»: the tax collector unrolls the bill — the fidalgo shows «ISENTO», the collector storms off; coins rain
    const u = lt - tVan;
    const gc = hum(lerp(800, 1300, clamp((u - 1.4) / 0.6)), G, 0.86, P_(C3.collector, { focus: u < 1.4 ? 'col' : undefined, eyes: u > 1 ? 'wide' : 'open', mouth: u > 1 ? 'frown' : 'flat', walk: u > 1.4 ? 2 : 0, flip: u > 1.4, arms: ['hold', 'hip'], hold: (hx, hy) => s3Paper(hx - 30, hy - 60, 0.6, 0.1, 'IMPOSTO') }));
    const g = hum(330, G, 0.7, P_(C3.fidalgo, { focus: 'fid', eyes: 'happy', mouth: 'grin', arms: ['hip', [lerp(0.4, 1.9, EZ.o3(clamp((u - 0.3) / 0.3))), -0.2]], hold: (hx, hy) => s3Paper(hx + 40, hy - 80, 0.65, -0.1, 'FIDALGO', { stamp: 'ISENTO', stampK: clamp((u - 0.6) / 0.2) }) }));
    if (u > 1.4) cbCoinRain(lt, 14, 'fid', { x0: 100, x1: 700, s: 0.9 });
    fx(() => labelW('SEM IMPOSTO!', 540, 640, 64, inK(lt, tImp, 0.25), '#9be37a'));
  }
});
// ---- 15 SETE: in old Spain, seven sons = the same exemption — the farmer counts his boys 1…7 (they pop up), the collector tears the bill
scene('sete', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tSete = cue(p, 'sete'), tMen = cue(p, 'meninos'), tZero = cue(p, 'zero');
  setFarm(lt);
  if (lt >= tMen - 0.3) {   // «Sete meninos, zero imposto»: the seven boys jump and cheer, the collector rips the bill in two
    hum(180, G - 10, 0.86, P_(C3.farmer7, { focus: 'f7', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: -Math.abs(Math.sin(lt * 7)) * 30 }));
    for (let i = 0; i < 7; i++) hum(330 + i * 110, G + 30 + (i % 2) * 20, 0.46, P_(C3.boy(i), { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: -Math.abs(Math.sin(lt * 9 + i)) * 50 }));
    const rip = clamp((lt - tZero) / 0.3);
    hum(980, G, 0.8, P_(C3.collector, { eyes: 'wide', mouth: 'frown', arms: [[1.3 + rip * 0.6, 0.3], [1.3 + rip * 0.6, -0.3]], flip: true }));
    s3Paper(900 - rip * 50, G - 520, 0.55, -0.3 * rip, 'IMPOSTO'); if (rip > 0) s3Paper(900 + rip * 80, G - 500, 0.5, 0.4 * rip, '');
    fx(() => { bigText('7 MENINOS', 540, 640, 84, inK(lt, tMen - 0.2, 0.25), { color: '#ffffff', rot: -0.04 }); bigText('= 0 IMPOSTO', 540 + shake(lt, tZero, 8), 760, 84, inK(lt, tZero, 0.25), { color: '#9be37a', rot: 0.03 }); });
  } else if (S === 2) {   // the boys pop out of the haystacks and the barn window one after another, hay flying; the dad counts on his fingers
    const t0 = p.st - p.base;
    const spots = [[150, G + 40], [330, G + 60], [520, G + 40], [700, G + 60], [880, G + 40], [690, 840], [900, 840]];
    spots.forEach(([x, y], i) => { const k = EZ.back(clamp((lt - t0 - 0.05 - i * 0.12) / 0.25)); if (k > 0) hum(x, y + (1 - k) * 200 - k * 60, 0.44, P_(C3.boy(i), { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], noShadow: true }));
      if (y > 1000) { cbShape(cbP.smooth([[x - 110, y + 20], [x - 90, y - 90], [x, y - 130], [x + 90, y - 90], [x + 110, y + 20]]), '#e8c860', { bb: [y - 130, y + 20], shade: 10 }); if (k > 0 && k < 1) for (let j = 0; j < 6; j++) cbLine([[x + (j - 3) * 30, y - 130 - k * 80], [x + (j - 3) * 40, y - 150 - k * 120]], { w: 6, c: '#f2d870' }); } });
    focusAt(540, G - 250, 420, 'feno');
    fx(() => bigText(String(Math.min(7, Math.max(1, Math.floor((lt - t0 - 0.05) / 0.12) + 1))), 540, 660, 130, 1, { color: '#ffd23f' }));
    fx(() => labelW('ESPANHA ANTIGA', 540, 520, 50, 1, '#ffffff'));
  } else {   // the boys pop up one by one as the dad counts
    const t0 = Math.max(p.st - p.base, tSete - 0.6);
    hum(200, G - 10, 0.88, P_(C3.farmer7, { focus: 'f7', eyes: 'happy', mouth: 'o', arms: ['point', 'hip'] }));
    for (let i = 0; i < 7; i++) { const k = EZ.back(clamp((lt - t0 - i * 0.22) / 0.25)); if (k <= 0) continue; const x = 380 + i * 100; ctx.save(); ctx.translate(x, G + 30); ctx.scale(k, k); ctx.translate(-x, -G - 30); const g = hum(x, G + 30 + (i % 2) * 20, 0.44, P_(C3.boy(i), { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] })); ctx.restore(); fx(() => s3Count(i + 1, (x - 540) * 1 + 540, 700 + (i % 2) * 60, k * 0.9)); }
    fx(() => labelW('ESPANHA ANTIGA', 540, 620, 54, inK(lt, p.st - p.base + 0.1, 0.25), '#ffffff'));
  }
});
// ---- 16 PADRE: the most famous «fidalgo», Father Hidalgo, «should have had a big family» (a thought bubble of kids)… «but he was a priest» (poof, shrug)
scene('padre', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tFam = cue(p, 'família'), tMas = cue(p, 'Mas'), tEra = cue(p, 'Era'), tSem = cue(p, 'Sem');
  setChurchIn(lt);
  let eyes = 'happy', mouth = 'smile', arms = ['hold', 'hip'];
  if (lt >= tMas - 0.1) { eyes = 'open'; mouth = 'flat'; arms = ['shrug', 'shrug']; }
  if (S === 2) {   // he walks along the altar lighting the candles one by one with a long lighter
    const x = lerp(420, 700, clamp(sh / 1.0));
    for (let i = 0; i < 6; i++) { const cx = 160 + i * 150, lit = x > cx - 40; cbShape(cbP.rr(cx - 14, G - 330, 28, 120, 6), '#f6f0e2', { flat: true, shade: 0, lw: 4 }); if (lit) { cbGlow(cx, G - 350, 90, '#ffd27a', 0.6); cbShape(cbP.ell(cx, G - 352, 10, 18 + Math.sin(lt * 20 + i) * 3), '#ffb02e', { flat: true, shade: 0, lw: 3 }); } }
    cbShape(cbP.rr(80, G - 210, 920, 30, 6), '#8a5a36', { flat: true, shade: 0, lw: 5 });
    hum(x - 120, G + 40, 0.9, P_(C3.priest, { focus: 'pri', eyes, mouth, walk: lt < tMas ? 1.2 : 0, arms: [[1.9, 0], 'hip'], hold: (hx, hy) => { cbLine([[hx, hy], [hx + 140, hy - 170]], { w: 7, c: '#c8a24a' }); cbShape(cbP.ell(hx + 144, hy - 182, 7, 12), '#ffb02e', { flat: true, shade: 0, lw: 2 }); } }));
  } else if (S === 3) {   // dinner for one: a long table, ONE chair, ONE plate of soup; he slurps happily
    cbShape(cbP.rr(60, G - 300, 960, 40, 8), '#8a5a36', { bb: [G - 300, G - 260], shade: 6 }); for (const lx of [100, 980]) cbShape(cbP.rr(lx - 14, G - 260, 28, 300, 4), '#6a4228', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.ell(300, G - 312, 90, 22), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(300, G - 318, 60, 12), '#e8a040', { flat: true, shade: 0, lw: 3 });
    for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbLine([[290 + i * 14, G - 330 - u * 120], [300 + i * 14 + Math.sin(u * 6) * 14, G - 370 - u * 120]], { w: 6, c: '#ffffff' }); ctx.restore(); }
    for (let i = 0; i < 4; i++) cbShape(cbP.ell(560 + i * 120, G - 312, 50, 12), 'rgba(255,255,255,0.25)', { flat: true, shade: 0, lw: 2 });
    hum(300, G + 60, 0.86, P_(C3.priest, { focus: 'pri', eyes, mouth: lt < tMas ? 'o' : mouth, arms: [[1.2 + Math.abs(Math.sin(lt * 5)) * 0.5, -0.9], 'hip'], hold: (hx, hy) => cbLine([[hx, hy], [hx + 40, hy - 50]], { w: 7, c: '#c8c8d0' }) }));
    if (lt < tMas) fx(() => bigText('SLURP!', 700, 760, 72, inK(lt, p.st - p.base + 0.3, 0.2), { color: '#ffffff', rot: 0.06 }));
  } else {
  const g = hum(540, G, 0.92, P_(C3.priest, { focus: 'pri', eyes, mouth, arms, hold: arms[0] === 'hold' ? (hx, hy) => { cbShape(cbP.rr(hx - 50, hy - 70, 100, 130, 8), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbLine([[hx, hy - 50], [hx, hy + 30]], { w: 5, c: '#ffd23f' }); cbLine([[hx - 26, hy - 20], [hx + 26, hy - 20]], { w: 5, c: '#ffd23f' }); } : undefined }));
  }
  if (lt >= tFam - 0.3 && lt < tMas + 0.4) {   // the dream: a big family in a thought cloud — and then POOF
    const k = inK(lt, tFam - 0.3, 0.3), poof = clamp((lt - tMas) / 0.35);
    fx(() => { if (poof >= 1) return; ctx.save(); ctx.globalAlpha = 1 - poof; ctx.translate(540, 640); ctx.scale(k * (1 + poof * 0.4), k * (1 + poof * 0.4)); for (const [x, y, r] of [[-200, 0, 150], [0, -40, 190], [200, 0, 150], [0, 80, 170]]) cbShape(cbP.ell(x, y, r, r * 0.8), '#ffffff', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 7; i++) { const x = -240 + i * 80; cbShape(cbP.ell(x, 20 + (i % 2) * 20, 30, 30), [CB.skin.light, CB.skin.tan][i % 2], { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(x - 24, 50 + (i % 2) * 20, 48, 70, 14), ['#e0403a', '#2f6fb3', '#3f8f5a', '#e0a42a'][i % 4], { flat: true, shade: 0, lw: 3 }); } ctx.restore(); if (poof > 0) bigText('PUF!', 540, 640, 110, inK(lt, tMas, 0.2), { color: '#ffd23f' }); });
  }
  if (lt >= tSem - 0.1) { fx(() => { labelW('SEM MULHER', 540, 620, 56, inK(lt, tSem, 0.25), '#ffffff'); labelW('SEM FILHOS', 540, 720, 56, inK(lt, cue(p, 'sem', tSem + 0.3) , 0.25), '#ffffff'); }); }
  if (lt >= tEra - 0.1 && lt < tSem - 0.1) fx(() => cbStamp('PADRE', 540, 700, 80, clamp((lt - tEra) / 0.25), '#2b2b30', -0.1));
  sign('HIDALGO', '= FIDALGO', lt, cue(p, 'padre') - 0.15);
});
// ---- 17 SINO: 1810 — he rings the bell of a small church at night (DONG waves), the town wakes up and rises with torches and the flag
scene('sino', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tToc = cue(p, 'tocou'), tLev = cue(p, 'México');
  setTower(lt);
  if (lt >= tLev - 0.2) {   // «e o México inteiro se levantou»: the crowd surges with torches, hats and the green-white-red flag
    for (let i = 0; i < 7; i++) { const x = -40 + i * 190, y = G + 40 + (i % 2) * 30, up = EZ.back(clamp((lt - tLev + 0.2 - i * 0.08) / 0.3));
      hum(x, y + (1 - up) * 300, 0.62, P_(C3.rebel(i), { eyes: 'happy', mouth: 'shout', arms: ['cheer', [2.7, 0]], hold: i % 2 ? (hx, hy) => s3Torch(hx, hy, lt, i) : undefined })); }
    s3FlagMX(560, G - 520, 0.8, lt); focusAt(540, G - 420, 380, 'mx');
    fx(() => bigText('MÉXICO!', 540, 700, 104, inK(lt, tLev, 0.25), { color: '#ffffff', rot: -0.05 }));
  } else if (lt >= tToc - 0.2) {   // he pulls the rope with all his weight — the bell swings, DONG waves
    const sw = Math.sin((lt - tToc) * 7) * 0.45;
    s3Bell(540, 240, 1.1, sw); s3RingWaves(540, 450, lt, Math.floor((lt - tToc) * 7 / Math.PI) * Math.PI / 7 + tToc);
    cbLine([[540 + Math.sin(sw) * 200, 520], [540, G - 600 + Math.max(0, sw) * 140]], { w: 8, c: '#c8a87a' });
    hum(540, G + Math.max(0, sw) * 140, 0.9, P_(C3.priest, { focus: 'pri', eyes: 'closed', mouth: 'shout', red: 0.3, arms: [[2.9, 0], [2.9, 0]] }));
    fx(() => bigText('DONG!', 540 + shake(lt, tToc, 10), 760, 110, inK(lt, tToc + 0.1, 0.2), { color: '#ffd23f', rot: 0.05 }));
  } else {   // «Mas em 1810»: the year carved in light over the night tower
    focusAt(540, 560, 300, 'torre');
    fx(() => bigText('1810', 540, 720, 170, inK(lt, p.st - p.base + 0.1, 0.3), { color: '#ffd23f', rot: -0.03 }));
  }
});
// ---- 18 PAI: «O filho de alguém virou o pai de um país inteiro» — the crowd lifts the priest on their shoulders, fireworks
scene('pai', { z1: 0.92, z2: 1.15, ty: 880 }, (p, lt) => {
  const sh = tSh(p);
  setTower(lt); cbFireworks(lt, 'pai', { n: 5, y0: 160, y1: 520 });
  const S = sv3(p, 3);
  const labels = () => fx(() => { labelW('FILHO DE ALGUÉM', 540, 600, 50, inK(lt, cue(p, 'filho') - 0.1, 0.25), '#ffffff'); labelW('PAI DO MÉXICO', 540, 700, 60, inK(lt, cue(p, 'pai') - 0.1, 0.25), '#9be37a'); });
  if (S === 2) {   // a blanket toss: the crowd throws him up in the air, his hat flies off
    const ph = mod(sh * 1.4, 1), hy = -Math.sin(ph * Math.PI) * 520;
    cbShape(cbP.smooth([[120, G - 120], [540, G - 60 + (ph < 0.15 ? 40 : 0)], [960, G - 120], [960, G - 70], [540, G - 10], [120, G - 70]]), '#e8e2d0', { bb: [G - 120, G - 10], shade: 6 });
    for (let i = 0; i < 4; i++) hum(140 + i * 266, G + 80, 0.62, P_(C3.rebel(i + 1), { eyes: 'happy', mouth: 'shout', arms: [[1.9, 0.2], [1.9, -0.2]] }));
    hum(540, G - 160 + hy, 0.7, P_(C3.priest, { focus: 'pri', eyes: 'happy', mouth: 'shout', blush: true, arms: ['up', 'up'], noShadow: true }));
    fx(() => bigText('UPA!', 820, 560, 80, ph > 0.15 && ph < 0.6 ? 1 : 0, { color: '#ffd23f', rot: 0.1 }));
    labels(); return;
  }
  if (S === 3) {   // a huge banner with his portrait unrolls down the tower: «PAI DA PÁTRIA»; he points at it, surprised
    const un = EZ.o3(clamp(sh / 0.7));
    ctx.save(); ctx.beginPath(); ctx.rect(240, 140, 600, 820 * un); ctx.clip(); cbShape(cbP.rr(260, 150, 560, 800, 10), '#f2ead8', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.rr(260, 150, 180, 800, 0), '#2f8a4a', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(640, 150, 180, 800, 0), '#c4302a', { flat: true, shade: 0, line: false }); hum(540, 820, 0.6, P_(C3.priest, { eyes: 'happy', mouth: 'smile', arms: ['hip', 'hip'], noShadow: true })); ctx.restore();
    cbShape(cbP.rr(230, 130, 620, 30, 8), '#8a5a36', { flat: true, shade: 0, lw: 5 });
    hum(300, G + 40, 0.86, P_(C3.priest, { focus: 'pri', eyes: 'wide', mouth: 'o', arms: [[2.4, -0.3], 'hip'] }));
    hum(820, G + 40, 0.7, P_(C3.rebel(2), { eyes: 'happy', mouth: 'shout', arms: ['cheer', 'cheer'], jump: -Math.abs(Math.sin(lt * 8)) * 20 }));
    labels(); return;
  }
  for (let i = 0; i < 5; i++) hum(140 + i * 200, G + 60 + (i % 2) * 20, 0.66, P_(C3.rebel(i), { eyes: 'happy', mouth: 'shout', arms: ['cheer', 'cheer'], jump: -Math.abs(Math.sin(lt * 8 + i)) * 20 }));
  const bob = Math.sin(lt * 6) * 20;
  hum(540, G - 470 + bob, 0.78, P_(C3.priest, { focus: 'pri', eyes: 'happy', mouth: 'grin', blush: true, arms: ['cheer', 'wave'], noShadow: true }));
  labels();
});
// ---- 19 SETEMBRO: every September — the calendar flips (7 SETEMBRO for Brazil, 16 for Mexico) — the president rings the same bell from the balcony
scene('setembro', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const S = sv3(p, 3), sh = tSh(p), tNos = cue(p, 'nosso'), tPres = cue(p, 'presidente'), tSino = cue(p, 'sino', tPres);
  if (lt < tPres - 0.2) {   // the calendars: a Brazilian «7 SETEMBRO» (flag) and the Mexican «16 SETEMBRO»
    s3Wall('#2f9a5a', '#7fd09a', 1300); cbConfetti('set', 30);
    if (lt < tNos - 0.2) {   // the pages of the Mexican calendar fly off, day after day, until 16
      const d = Math.min(16, 1 + Math.floor((lt - (p.st - p.base)) * 14));
      svCalendarPage(540, 900, 1.3, 'SETEMBRO', String(d), 'MÉXICO', { c: '#2f8a4a', rot: -0.03 });
      for (let i = 0; i < 3; i++) { const u = mod(lt * 14 / 3 + i / 3, 1); if (d >= 16) break; ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(540 + u * 500, 900 - u * 400); ctx.rotate(u * 3); cbShape(cbP.rr(-120, -140, 240, 280, 10), '#fbf3df', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
      if (d >= 16) sparkRing(540, 900, 300, 10, 24);
      hum(250, G + 80, 0.62, P_(C3.rebel(1), { eyes: 'happy', mouth: d >= 16 ? 'shout' : 'o', arms: d >= 16 ? ['cheer', 'cheer'] : ['point', 'hip'] }));
      focusAt(540, 1000, 380, 'cal'); return;
    }
    // «no mesmo mês do nosso Sete de Setembro»: the two calendars, a Brazilian kid and a Mexican kid run in and high-five
    svCalendarPage(330, 820, 1.1, 'SETEMBRO', '16', 'MÉXICO', { c: '#2f8a4a', rot: -0.06 });
    if (lt >= tNos - 0.2) { const k = EZ.back(clamp((lt - tNos + 0.2) / 0.3)); ctx.save(); ctx.translate(760, 880); ctx.scale(k, k); svCalendarPage(0, 0, 1.1, 'SETEMBRO', '7', 'BRASIL', { c: '#e0a42a', rot: 0.07 }); ctx.restore(); cbFlagBR(820, 1300, 0.8); }
    const hf = clamp((lt - tNos - 0.2) / 0.5);
    hum(lerp(-120, 420, EZ.o3(hf)), G - 40, 0.6, P_(C3.kidA, { eyes: 'happy', mouth: 'grin', walk: hf < 1 ? 2.4 : 0, arms: [hf >= 1 ? [2.6, -0.2] : 'swing', 'hip'] }));
    hum(lerp(1200, 660, EZ.o3(hf)), G - 40, 0.6, P_(C3.rebel(3), { flip: true, eyes: 'happy', mouth: 'grin', walk: hf < 1 ? 2.4 : 0, arms: ['hip', hf >= 1 ? [2.6, 0.2] : 'swing'] }));
    if (hf >= 1) { sparkBurst(540, G - 380, lt, tNos + 0.7); fx(() => bigText('TOCA AQUI!', 540, 640, 76, inK(lt, tNos + 0.7, 0.2), { color: '#ffffff', rot: -0.05 })); }
    focusAt(540, 740, 250, 'cal');
  } else {   // the president on the balcony swings the bell, the crowd below cheers, fireworks
    setBalcony(lt);
    const sw = Math.sin((lt - tPres) * 6) * 0.4;
    if (S === 2) {   // from the square: the crowd in the foreground waves flags and hats, the balcony above
      s3Bell(540, 300, 0.6, sw); hum(540, 980, 0.6, P_(C3.president, { eyes: 'happy', mouth: 'shout', arms: [[2.8, 0.1], 'wave'] }));
      cbFireworks(lt, 'set2', { n: 4, y0: 120, y1: 400 });
      for (let i = 0; i < 6; i++) { const x = -20 + i * 220; hum(x, G + 260 + (i % 2) * 30, 0.8, P_(C3.rebel(i), { focus: i === 2 ? 'mul' : undefined, eyes: 'happy', mouth: 'shout', arms: ['cheer', [2.7, 0]], jump: -Math.abs(Math.sin(lt * 9 + i)) * 26, hold: i % 2 ? (hx, hy) => s3FlagMX(hx, hy, 0.35, lt) : undefined })); }
      fx(() => labelW('O MESMO SINO', 540, 640, 62, 1, '#ffd23f')); cbConfetti('pres2', 30); return;
    }
    s3Bell(540, 280, 0.85, sw); if (lt >= tSino - 0.3) s3RingWaves(540, 460, lt, tSino - 0.1);
    hum(540, 1150, 0.86, P_(C3.president, { focus: 'pres', eyes: 'happy', mouth: 'shout', arms: [[2.8, 0.1], 'wave'] }));
    s3FlagMX(880, 1150, 0.7, lt);
    cbLine([[540 + Math.sin(sw) * 160, 520], [560, 600]], { w: 7, c: '#c8a87a' });
    fx(() => labelW('O MESMO SINO', 540, 640, 62, inK(lt, tSino - 0.2, 0.25), '#ffd23f'));
    cbConfetti('pres', 30);
  }
});
