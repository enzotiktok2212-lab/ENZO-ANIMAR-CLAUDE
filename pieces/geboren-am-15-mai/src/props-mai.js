// =====================================================================
//  "Geboren am 15. Mai" — its OWN cast and sets (nothing reused from the März / Februar / Januar looks):
//  the heroine Maja (brown skin, a big black bun with a rapeseed-yellow band, sky blue + coral), Mama Sophie
//  (blond waves), Papa Malik (beard, teal), Tante Heike (plum bob, round glasses — the whisperer), the sceptic
//  Opa Günther, the astrologer Luna, the "early May" kids, Maja's friends at 8 (Emre, Lotte), Fiete the landlord
//  at the Ostsee, the summer kids in the jam (Ben, Lea), the tired friends at 36 (Jonas with the baby, Sarah,
//  Kemal), the winter kids in the comments. May everywhere: apple blossom, lily of the valley, rapeseed fields,
//  the Maibaum, the Baltic Sea in May sun.
// =====================================================================
const MAI = '#3d9be9', MAI2 = '#1f6fc0', SKY = '#8fd0ff', RAPS = '#ffd43b', CORAL = '#ff6b5a', BLOSS = '#ffc4d6', LEAF = '#5cbf5a';
const MAJA_AGE = { 0: 'small', 8: 'kid', 28: 'adult', 36: 'adult', 42: 'adult' };
// a little Taurus patch (♉) for her hoodie
const STIER_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 21, 21), '#fff8e8', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.lineWidth = 4.5; ctx.strokeStyle = CORAL; ctx.beginPath(); ctx.arc(px, py + 5, 8, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(px, py - 9, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore(); };
const MAJA = (age, o = {}) => ({ age: MAJA_AGE[age] || 'kid', skin: CB.skin.brown, hair: { style: 'bun', color: '#1d1412' }, headband: RAPS, lashes: true, iris: '#3a2416', focus: 'maja',
  top: age >= 28 ? { type: 'jacket', color: CORAL, inner: '#fff8e8' } : { type: 'hoodie', color: MAI, patch: STIER_PATCH },
  pants: age >= 28 ? '#2f4a7a' : '#ff9f8a', shoes: age >= 28 ? '#ffffff' : RAPS, earrings: age >= 28 ? RAPS : undefined, glasses: age >= 42 ? '#c8783a' : undefined, key: 'maja' + age, ...o });
const SOPHIE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'wavy', color: '#e8c060' }, lashes: true, iris: '#4a7aaa', earrings: SKY, top: { type: 'gown', color: '#fff0b8' }, key: 'sophie', focus: 'sophie', ...o });
const MALIK = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'short', color: '#1d1412' }, beard: '#1d1412', iris: '#2a1a10', top: { type: 'cardigan', color: '#2fb0a0', inner: '#ffffff' }, pants: '#3a4560', shoes: '#5a3a2a', key: 'malik', focus: 'malik', ...o });
const HEIKE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bob', color: '#8a2a5a' }, glasses: '#8a2a5a', lashes: true, iris: '#5a3a5a', earrings: '#ff9fc8', top: { type: 'cardigan', color: '#d94a8a', inner: '#ffe0ec' }, pants: '#4a3a5a', key: 'heike', focus: 'heike', ...o });
const GUENTHER = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bald', color: '#b0a8a0' }, mustache: '#b0a8a0', brows: 1, iris: '#5a6a7a', top: { type: 'cardigan', color: '#6a7a8a', inner: '#e0d8c8' }, pants: '#4a4a52', key: 'guenther', focus: 'guenther', ...o });
const LUNA = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'long', color: '#5a2a8a' }, lashes: true, iris: '#6a3a9a', earrings: RAPS, top: { type: 'dress', color: '#2a2a6a' }, key: 'luna', focus: 'luna', ...o });
const MAIKID = (i, o = {}) => ({ age: 'kid', pants: '#3a4a6a', ...[
  { skin: CB.skin.light, hair: { style: 'messy', color: '#c8783a' }, freckles: true, top: { type: 'tee', color: '#ff9fc8' } },
  { skin: CB.skin.tan, hair: { style: 'ponytail', color: '#3a2214', tie: RAPS }, lashes: true, top: { type: 'dress', color: '#9be37a' } },
][i % 2], key: 'maikid' + i, ...o });
const FRIEND8 = (i, o = {}) => ({ age: 'kid', pants: '#34405e', ...[
  { skin: CB.skin.tan, hair: { style: 'curly', color: '#2a1a14' }, top: { type: 'tee', color: RAPS } },          // Emre
  { skin: CB.skin.light, hair: { style: 'braids', color: '#e8c060' }, lashes: true, top: { type: 'hoodie', color: '#ff7a59' } },   // Lotte
  { skin: CB.skin.dark, hair: { style: 'afro', color: '#1d1412' }, top: { type: 'tee', color: '#5bc0ff' } },
][i % 3], key: 'fr' + i, ...o });
const FIETE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bald', color: '#f4f4f4' }, beard: '#f4f4f4', cap: '#1f3a6a', iris: '#3a6a9a', top: { type: 'shirt', color: '#ffffff' }, pants: '#1f3a6a', key: 'fiete', focus: 'fiete', ...o });
const SUMMER = (i, o = {}) => ({ age: 'adult', ...[
  { skin: CB.skin.light, hair: { style: 'messy', color: '#e8c060' }, glasses: '#1d1412', top: { type: 'tee', color: '#ff9f43' } },   // Ben
  { skin: CB.skin.tan, hair: { style: 'ponytail', color: '#3a2214', tie: '#ff5f8f' }, lashes: true, top: { type: 'tee', color: '#ff5f8f' } },   // Lea
][i % 2], key: 'sum' + i, ...o });
const GRILLPAL = (i, o = {}) => ({ age: 'adult', pants: '#34405e', ...[
  { skin: CB.skin.light, hair: { style: 'messy', color: '#6a4a2a' }, beard: '#6a4a2a', top: { type: 'hoodie', color: '#8a9ab0' } },   // Jonas (with the baby)
  { skin: CB.skin.brown, hair: { style: 'curly', color: '#2a1a14' }, lashes: true, earrings: '#ffffff', top: { type: 'shirt', color: '#b48cf0' } },   // Sarah
  { skin: CB.skin.tan, hair: { style: 'short', color: '#1d1412' }, glasses: '#3a3f4a', top: { type: 'jacket', color: '#3a7a5a', inner: '#ffffff' } },   // Kemal
][i % 3], key: 'gp' + i, ...o });
const majaBaby = (x, y, s, o = {}) => cbBaby(x, y, s, { blanket: o.blanket || '#cfe8ff', skin: CB.skin.brown, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', bow: o.bow ?? RAPS });

// ---------------------------------------------------------------- props
// lily of the valley: an arching stem with little white bells
function cbMaiglocke(x, y, s, k = 1, seed = 0) {
  if (k <= 0) return; const g = EZ.back(clamp(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(s * g, s * g); ctx.rotate(Math.sin(TT * 2 + seed) * 0.06);
  cbShape(cbP.smooth([[-6, 0], [-46, -70], [-30, -150], [-4, -60]]), '#4fae5a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.smooth([[6, 0], [50, -60], [36, -140], [4, -50]]), '#5cbf5a', { flat: true, shade: 0, lw: 3 });
  ctx.lineWidth = 5; ctx.strokeStyle = '#3f8a46'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -150, 70, -160); ctx.stroke();
  for (let i = 0; i < 5; i++) { const u = 0.35 + i * 0.15, bx = 10 + 60 * u * u * 1.4, by = -150 * u - 10 * (1 - u); ctx.save(); ctx.translate(bx, by + 14); ctx.rotate(Math.sin(TT * 3 + i) * 0.15);
    cbShape(cbP.smooth([[-11, -12], [11, -12], [13, 6], [8, 12], [0, 8], [-8, 12], [-13, 6]]), '#ffffff', { bb: [-12, 12], shade: 6, lw: 3 }); ctx.restore(); }
  ctx.restore();
}
// an apple-blossom branch (pink-white blossoms) across the frame
function cbBlossomBranch(x, y, s, lt, flip = 1, seed = 'bb') {
  const R = RNG(seed); ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); ctx.rotate(Math.sin(lt * 1.2) * 0.02);
  ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = '#6a4a34'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(200, -40, 420, 30); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(200, -20); ctx.quadraticCurveTo(260, -110, 330, -130); ctx.stroke(); ctx.beginPath(); ctx.moveTo(300, 10); ctx.quadraticCurveTo(340, 90, 400, 110); ctx.stroke();
  for (let i = 0; i < 16; i++) { const t = R.r(0, 1), bx = 60 + t * 360 + R.r(-30, 30), by = -20 + R.r(-110, 120);
    if (R.r(0, 1) < 0.35) cbShape(cbP.ell(bx, by, 22, 12, R.r(0, 3)), '#6ac86a', { flat: true, shade: 0, lw: 2.5 });
    else { ctx.save(); ctx.translate(bx, by); ctx.rotate(R.r(0, 3) + Math.sin(lt * 2 + i) * 0.1); for (let p = 0; p < 5; p++) { const a = p / 5 * TAU; cbShape(cbP.ell(Math.cos(a) * 13, Math.sin(a) * 13, 12, 10, a), i % 3 ? '#ffffff' : BLOSS, { flat: true, shade: 0, lw: 2 }); } cbShape(cbP.ell(0, 0, 6, 6), RAPS, { flat: true, shade: 0, line: false }); ctx.restore(); } }
  ctx.restore();
}
// a little bull head (Taurus): horns, nose ring, a stubborn frown
function cbStier(x, y, s, lt = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  for (const sx of [-1, 1]) cbShape(cbP.smooth([[sx * 60, -40], [sx * 120, -70], [sx * 150, -130], [sx * 130, -60], [sx * 80, -20]]), '#fff4dc', { bb: [-130, -20], shade: 6, lw: 4 });
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 92, -14, 34, 20, sx * 0.4), '#9a5a3a', { bb: [-34, 6], shade: 5, lw: 4 });
  cbShape(cbP.smooth([[-70, -60], [70, -60], [80, 20], [50, 90], [-50, 90], [-80, 20]]), '#b8703f', { bb: [-60, 90], shade: 10, lw: 5 });
  cbShape(cbP.ell(0, 66, 56, 34), '#f0b898', { bb: [32, 100], shade: 6, lw: 4 });
  for (const sx of [-1, 1]) { cbShape(cbP.ell(sx * 20, 66, 8, 10), '#5a2a1a', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(sx * 30, -8, 11, 13), '#2a1a14', { flat: true, shade: 0, line: false }); ln25([[sx * 46, -34], [sx * 14, -22]], 6, '#3a1e12'); }
  if (o.steam) for (const sx of [-1, 1]) { const u = mod(lt * 1.8, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(sx * (40 + u * 60), 70 - u * 40, 14 + u * 20, 10 + u * 12), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  ctx.lineWidth = 7; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, 96, 18, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.restore();
}
// a Maibaum: a blue-white striped pole, a green wreath with ribbons fluttering
function cbMaibaum(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-16, -900, 32, 900, 10), '#ffffff', { bb: [-900, 0], shade: 6, lw: 4 });
  ctx.save(); ctx.beginPath(); ctx.rect(-16, -900, 32, 900); ctx.clip(); ctx.fillStyle = MAI; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(-20, -900 + i * 60); ctx.lineTo(20, -930 + i * 60); ctx.lineTo(20, -900 + i * 60); ctx.lineTo(-20, -870 + i * 60); ctx.fill(); } ctx.restore();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3; const ex = Math.cos(a) * 120, sw = Math.sin(lt * 3 + i) * 18; ctx.lineWidth = 9; ctx.strokeStyle = [CORAL, RAPS, MAI, '#ff9fc8', '#9be37a', '#ffffff'][i]; ctx.beginPath(); ctx.moveTo(0, -760); ctx.quadraticCurveTo(ex * 0.6 + sw, -640, ex + sw * 1.5, -470); ctx.stroke(); }
  cbShape(cbP.ell(0, -760, 130, 34), '#3f9a4a', { bb: [-794, -726], shade: 8, lw: 4 });
  for (let i = 0; i < 10; i++) cbShape(cbP.ell(-110 + i * 24, -756 + (i % 2) * 10, 10, 10), ['#ff9fc8', RAPS, '#ffffff'][i % 3], { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.ell(0, -910, 26, 26), RAPS, { bb: [-936, -884], shade: 6, lw: 4 });
  ctx.restore();
}
// a Strandkorb: wicker basket chair with a striped hood
function cbStrandkorb(x, y, s, c = MAI, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-150, -170, 300, 170, 16), '#e8c890', { bb: [-170, 0], shade: 8, lw: 5 });
  for (let i = 0; i < 6; i++) ln25([[-140, -150 + i * 26], [140, -150 + i * 26]], 2.5, '#c8a060');
  cbShape(cbP.smooth([[-160, -170], [-170, -360], [-80, -420], [80, -420], [170, -360], [160, -170]]), '#f0dcb0', { bb: [-420, -170], shade: 8, lw: 5 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(-130, -180); ctx.lineTo(-135, -350); ctx.quadraticCurveTo(0, -400, 135, -350); ctx.lineTo(130, -180); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : c; ctx.fillRect(-140 + i * 36, -420, 36, 260); } ctx.restore();
  ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.moveTo(-130, -180); ctx.lineTo(-135, -350); ctx.quadraticCurveTo(0, -400, 135, -350); ctx.lineTo(130, -180); ctx.stroke();
  if (o.seat !== false) cbShape(cbP.rr(-130, -110, 260, 34, 10), c, { bb: [-110, -76], shade: 5, lw: 4 });
  ctx.restore();
}
// a seagull (flying when fly)
function cbGull(x, y, s, lt, seed = 0) { const f = Math.sin(lt * 9 + seed); ctx.save(); ctx.translate(x + Math.sin(lt * 0.7 + seed) * 60, y + Math.sin(lt * 1.3 + seed) * 20); ctx.scale(s, s);
  for (const sx of [-1, 1]) cbShape(cbP.smooth([[0, 0], [sx * 40, -20 - f * 18], [sx * 80, -6 - f * 26], [sx * 40, 6]]), '#ffffff', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.ell(0, 4, 18, 12), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[14, 2], [28, 6], [14, 10]]), RAPS, { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
// a blue German Autobahn sign "A7"
function cbAutobahnSign(x, y, s, txt = 'A7') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-14, 0, 28, 260, 6), '#9aa4b0', { bb: [0, 260], shade: 5 }); cbShape(cbP.rr(-130, -110, 260, 120, 18), '#1f5fc0', { bb: [-110, 10], shade: 5, lw: 6 });
  ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-118, -98, 236, 96, 12); ctx.stroke();
  cbText(txt, 0, -28, 70, { color: '#ffffff', stroke: 0 }); ctx.restore(); }
// a phone showing a poll: q = question lines, yes/no shares 0..1 (animated by k)
function cbPollPhone(x, y, s, k, yes, no, votes, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-230, -420, 460, 840, 60), '#1d1d2a', { bb: [-420, 420], shade: 6, lw: 7 });
  ctx.fillStyle = '#f6f4f0'; ctx.beginPath(); ctx.roundRect(-204, -380, 408, 760, 40); ctx.fill();
  cbShape(cbP.rr(-204, -380, 408, 90, [40, 40, 0, 0]), CORAL, { flat: true, shade: 0, line: false }); cbText(o.head || 'HEISSE DEBATTE', 0, -320, 34, { color: '#ffffff', stroke: 0 });
  (o.q || ['Mit über 35 noch', 'Geburtstag feiern?']).forEach((l, i) => cbText(l, 0, -210 + i * 52, 40, { color: CB.line, stroke: 0 }));
  [['JA', yes, '#5cbf5a'], ['NEIN', no, CORAL]].forEach(([l, v, c], i) => { const yy = -40 + i * 130; ctx.fillStyle = '#e6e2dc'; ctx.beginPath(); ctx.roundRect(-170, yy, 340, 96, 22); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-170, yy, Math.max(30, 340 * v * k), 96, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(-170, yy, 340, 96, 22); ctx.stroke();
    cbText(l + '  ' + Math.round(v * k * 100) + ' %', 0, yy + 64, 40, { color: CB.line, stroke: 0 }); });
  cbText(Math.round(votes * k).toLocaleString('de-DE') + ' Stimmen', 0, 300, 32, { color: '#7a7a86', stroke: 0 });
  ctx.restore();
}
// a phone with comments (faces + short lines); angry winter kids
function cbCommentPhone(x, y, s, lt, items, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-230, -420, 460, 840, 60), '#1d1d2a', { bb: [-420, 420], shade: 6, lw: 7 });
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-204, -380, 408, 760, 40); ctx.fill();
  cbShape(cbP.rr(-204, -380, 408, 80, [40, 40, 0, 0]), MAI2, { flat: true, shade: 0, line: false }); cbText('KOMMENTARE 2,1 K', 0, -326, 30, { color: '#ffffff', stroke: 0 });
  items.forEach((it, i) => { const u = clamp(k * items.length - i); if (u <= 0) return; const yy = -240 + i * 150; ctx.save(); ctx.globalAlpha = u; ctx.translate(30 * (1 - u), yy);
    cbHead(-140, 0, 44, { skin: it.skin, hair: { style: it.hair || 'short', color: it.hc || '#3a2a20' }, eyes: 'open', brows: 1.2, mouth: 'shout', red: 0.4, key: 'cm' + i });
    cbBeanie(-140, -10, 44, 0, it.cap || '#3f7fd9');
    ctx.fillStyle = '#eef2f8'; ctx.beginPath(); ctx.roundRect(-80, -50, 270, 100, 24); ctx.fill(); cbText(it.t, 55, 12, it.t.length > 12 ? 30 : 38, { color: it.c || CB.line, stroke: 0 }); ctx.restore(); });
  ctx.restore();
}
// a kettle barbecue with sausages and smoke
function cbGrill(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) ln25([[sx * 60, -60], [sx * 110, 120]], 10, '#2a2a30');
  cbShape(cbP.smooth([[-170, -150], [170, -150], [140, -60], [0, -20], [-140, -60]]), '#2a2a34', { bb: [-150, -20], shade: 8, lw: 5 });
  ln25([[-170, -150], [170, -150]], 6, '#9aa0aa');
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-105 + i * 70, -166); ctx.rotate(0.1 * Math.sin(lt * 2 + i)); cbShape(cbP.rr(-28, -12, 56, 24, 12), i % 2 ? '#c8502a' : '#b8603a', { bb: [-12, 12], shade: 6, lw: 3 }); ln25([[-14, -4], [-6, 4]], 3, '#5a2010'); ln25([[6, -4], [14, 4]], 3, '#5a2010'); ctx.restore(); }
  cbGlow(0, -150, 200, '#ff8a3a', 0.35 + 0.1 * Math.sin(lt * 7));
  for (let i = 0; i < 5; i++) { const u = mod(lt * 0.5 + i / 5, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(Math.sin(u * 5 + i) * 40, -200 - u * 330, 30 + u * 50, 24 + u * 40), '#f4f0ec', { flat: true, shade: 0, line: false }); ctx.restore(); }
  ctx.restore();
}
// a crystal ball on a gold stand
function cbCrystalBall(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-80, 0], [80, 0], [60, -40], [-60, -40]]), '#d8a83a', { bb: [-40, 0], shade: 6, lw: 4 });
  const g = ctx.createRadialGradient(-30, -140, 10, 0, -110, 110); g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#c8b0ff'); g.addColorStop(1, '#6a3ac8');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -110, 100, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke();
  for (let i = 0; i < 4; i++) cbSparkle(Math.cos(lt * 2 + i * 1.6) * 50, -110 + Math.sin(lt * 3 + i) * 40, 10 + 4 * Math.sin(lt * 6 + i), '#ffffff');
  cbGlow(0, -110, 220, '#b48cf0', 0.35); ctx.restore(); }
// a simplified outline of Germany (1 = ~640 px tall), split in two halves when split > 0
const DE_PTS = [[-0.15,-0.49],[-0.045,-0.465],[0.045,-0.413],[0.159,-0.426],[0.305,-0.348],[0.321,-0.271],[0.337,-0.181],[0.354,-0.09],[0.37,0.013],[0.313,0.026],[0.134,0.116],[0.167,0.168],[0.272,0.31],[0.207,0.374],[0.207,0.477],[0.142,0.452],[0.037,0.477],[-0.069,0.477],[-0.15,0.465],[-0.232,0.465],[-0.232,0.374],[-0.183,0.284],[-0.329,0.232],[-0.345,0.142],[-0.362,0.052],[-0.37,0.026],[-0.297,-0.09],[-0.28,-0.155],[-0.28,-0.271],[-0.256,-0.323],[-0.199,-0.31],[-0.15,-0.348],[-0.118,-0.413]];
function cbGermany(x, y, s, split = 0, cL = '#c8ccd4', cR = '#b48cf0') {
  for (const side of [-1, 1]) { ctx.save(); ctx.translate(x + side * split * 60, y); ctx.scale(s * 640, s * 640); ctx.beginPath(); ctx.rect(side < 0 ? -1 : 0, -1, 1, 2); ctx.clip();
    ctx.beginPath(); DE_PTS.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = side < 0 ? cL : cR; ctx.fill(); ctx.lineWidth = 7 / (s * 640); ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); }
}
// a snow shovel / a red Dispo card / a heat thermometer — the three things a 42-year-old May kid doesn't need
function iconShovel(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.3); cbShape(cbP.rr(-8, -90, 16, 130, 6), '#a8743a', { bb: [-90, 40], shade: 5, lw: 3 }); cbShape(cbP.smooth([[-50, 30], [50, 30], [44, 90], [-44, 90]]), '#e0403a', { bb: [30, 90], shade: 6, lw: 4 }); for (let i = 0; i < 3; i++) cbShape(cbP.ell(-20 + i * 20, 24 - (i % 2) * 8, 18, 12), '#ffffff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
function iconDispo(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.12); cbShape(cbP.rr(-80, -52, 160, 104, 14), '#e0403a', { bb: [-52, 52], shade: 6, lw: 4 }); ctx.fillStyle = '#ffd23f'; ctx.fillRect(-56, -20, 34, 26); cbText('−2.400 €', 10, 34, 22, { color: '#ffffff', stroke: 0 }); ctx.restore(); }
function iconHeat(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-18, -80, 36, 130, 18), '#ffffff', { bb: [-80, 50], shade: 5, lw: 4 }); cbShape(cbP.rr(-9, -64, 18, 110, 9), '#e0403a', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(0, 56, 30, 30), '#e0403a', { bb: [26, 86], shade: 6, lw: 4 }); cbText('35°', 56, -20, 34, { color: '#e0403a', stroke: 6 }); ctx.restore(); }
// a four-leaf clover medal
function cbClover(x, y, s, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 2) * 0.1);
  cbLine([[0, 20], [10, 110]], { w: 10, c: '#3f9a4a' });
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2 + Math.PI / 4); cbShape(cbP.multi(cbP.ell(-18, -40, 28, 34, -0.5), cbP.ell(18, -40, 28, 34, 0.5)), '#4cc05a', { bb: [-74, -6], shade: 6, lw: 4 }); ctx.restore(); }
  ctx.restore(); }
// a little German calendar page for May with the 15th highlighted (and an optional crossed-out Muttertag)
function cbMaiCal(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-330, -300, 660, 600, 30), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-330, -300, 660, 120, [30, 30, 0, 0]), o.head || MAI, { flat: true, shade: 0, lw: 7 }); cbText('MAI', 0, -214, 70, { color: '#ffffff', stroke: 0 });
  const d0 = 4;   // May starts on a Friday (offset in a Mo–So week)
  ['MO', 'DI', 'MI', 'DO', 'FR', 'SA', 'SO'].forEach((d, i) => cbText(d, -270 + i * 90, -140, 26, { color: '#8a96a6', stroke: 0 }));
  for (let n = 1; n <= 31; n++) { const c = (n - 1 + d0) % 7, r = Math.floor((n - 1 + d0) / 7), cx = -270 + c * 90, cy = -80 + r * 76;
    const hi = n === 15, md = n === 10 && o.muttertag;
    if (hi) { const k = o.k15 ?? 1; ctx.save(); ctx.translate(cx, cy - 12); ctx.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); cbShape(cbP.ell(0, 0, 40, 36), RAPS, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
    if (md) { cbShape(cbP.ell(cx, cy - 12, 40, 34), '#ffc4d6', { flat: true, shade: 0, lw: 4 }); }
    cbText(String(n), cx, cy, hi ? 40 : 32, { color: c === 6 ? CORAL : CB.line, stroke: 0 });
    if (md && o.cross) { const k = clamp(o.cross); ctx.save(); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.moveTo(cx - 34, cy - 44); ctx.lineTo(cx - 34 + 68 * k, cy - 44 + 64 * k); ctx.stroke(); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.beginPath(); ctx.moveTo(cx + 34, cy - 44); ctx.lineTo(cx + 34 - 68 * k2, cy - 44 + 64 * k2); ctx.stroke(); } ctx.restore(); }
    if (hi && o.crown) { ctx.save(); ctx.translate(cx, cy - 70); ctx.scale(o.crown, o.crown); cbShape(cbP.poly([[-30, 10], [-34, -24], [-14, -6], [0, -32], [14, -6], [34, -24], [30, 10]]), '#ffc93a', { bb: [-32, 10], shade: 6, lw: 4 }); ctx.restore(); } }
  if (o.muttertag) cbText('MUTTERTAG', -100, 268, 30, { color: '#d94a8a', stroke: 0 });
  ctx.restore();
}
// a rapeseed field strip (yellow rows to the horizon)
function cbRaps(y0, y1, lt, seed = 'raps') { const R = RNG(seed); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#ffe066'); g.addColorStop(1, '#f2c21a'); ctx.fillStyle = g; ctx.fillRect(-400, y0, W + 800, y1 - y0);
  for (let i = 0; i < 70; i++) { const yy = y0 + (y1 - y0) * Math.pow(R.r(0, 1), 1.6), sc = 0.4 + (yy - y0) / (y1 - y0); ctx.fillStyle = i % 3 ? '#ffd21a' : '#fff07a'; ctx.beginPath(); ctx.ellipse(R.r(-40, W + 40) + Math.sin(lt * 1.5 + i) * 4, yy, 26 * sc, 12 * sc, 0, 0, TAU); ctx.fill(); } }
// a fluffy white cloud
function cbCloudW(x, y, s, lt = 0) { ctx.save(); ctx.translate(x + Math.sin(lt * 0.3) * 20, y); ctx.scale(s, s); cbShape(cbP.multi(cbP.ell(-60, 0, 70, 46), cbP.ell(10, -26, 80, 60), cbP.ell(80, 4, 66, 44), cbP.ell(0, 20, 120, 36)), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }

// ---------------------------------------------------------------- sets (each action has its own)
const skyG = (c1 = '#7cc4ff', c2 = '#d8f0ff', y1 = FLOOR) => fillG(c1, c2, -400, y1);
function setMaiDelivery(lt) {   // the delivery room on a May morning: sky-blue walls, the window full of apple blossom
  L25(0.25, () => { fillG('#dceeff', '#c4e0f8'); cbWindow(520, 150, 460, 520, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7cc4ff'); g.addColorStop(1, '#e8f8ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); cbSun(x + w - 110, y + 110, 52, lt); cbRaps(y + h * 0.7, y + h, lt, 'dw'); cbBlossomBranch(x - 40, y + 160, 0.9, lt, 1, 'dlb'); }, { cross: true, frame: '#ffffff' });
    cbShape(cbP.rr(90, 230, 200, 150, 14), '#2f3a4a', { bb: [230, 380], shade: 6, lw: 6 }); cbLine([[110, 320], [150, 320], [170, 270], [190, 350], [210, 300], [270, 300]], { w: 5, c: '#ff9fc8' }); }, 3, 'mdl');
  floorG('#bcd8ee', '#a4c4e0'); cbGlow(760, 420, 560, '#fff2c0', 0.45); vignette25(0.22);
}
function setMaiBedroom(lt) {   // the recovery room: yellow walls, a vase of lily of the valley, the window open, curtains moving
  cbRoom('#fff6d8', '#c8a88a', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(600, 190, 380, 420, (x, y, w, h) => { ctx.fillStyle = '#9fd8ff'; ctx.fillRect(x, y, w, h); cbCloudW(x + 120, y + 100, 0.6, lt); ctx.fillStyle = '#7ccf6a'; ctx.fillRect(x, y + h - 90, w, 90); cbBlossomBranch(x + w + 30, y + 60, 0.7, lt, -1, 'mbb'); }, { cross: true, frame: '#ffffff' });
  for (const sx of [600, 980]) { ctx.save(); ctx.translate(sx, 180); ctx.rotate(Math.sin(lt * 1.6 + sx) * 0.04); cbShape(cbP.smooth([[-40, 0], [40, 0], [30 + Math.sin(lt * 2) * 10, 460], [-50, 460]]), '#ffd0dc', { bb: [0, 460], shade: 6, lw: 4 }); ctx.restore(); }
  cbShape(cbP.rr(110, FLOOR - 120, 260, 120, 12), '#e8b878', { bb: [FLOOR - 120, FLOOR], shade: 8 });
  cbShape(cbP.smooth([[200, FLOOR - 120], [280, FLOOR - 120], [270, FLOOR - 220], [210, FLOOR - 220]]), '#8fd0ff', { bb: [FLOOR - 220, FLOOR - 120], shade: 6, lw: 4 });
  for (let i = 0; i < 3; i++) cbMaiglocke(215 + i * 22, FLOOR - 210, 0.7, 1, i);
  cbLightWash(800, 300, 1000, 'fff0c0', 0.3);
}
function setHospHall(lt) {   // the hospital corridor towards the sunny exit doors
  L25(0.2, () => { fillG('#e6f0f6', '#d2e2ec'); const o = 0.5;
    cbShape(cbP.rr(330, 200, 420, FLOOR - 200, 12), '#bfe6ff', { bb: [200, FLOOR], shade: 4, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(330, 200, 420, FLOOR - 200); ctx.clip(); skyG('#8fd0ff', '#e8f8ff', FLOOR); cbRaps(760, FLOOR, lt, 'hh'); cbSun(640, 330, 60, lt); ctx.restore();
    cbShape(cbP.rr(330, 200, 210 * (1 - o), FLOOR - 200, 4), 'rgba(220,240,255,0.5)', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(750 - 210 * (1 - o), 200, 210 * (1 - o), FLOOR - 200, 4), 'rgba(220,240,255,0.5)', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(420, 120, 240, 60, 12), '#3fae5e', { flat: true, shade: 0, lw: 5 }); cbText('AUSGANG', 540, 164, 38, { color: '#ffffff', stroke: 0 });
    for (const x of [140, 940]) { cbShape(cbP.rr(x - 70, 260, 140, 180, 10), '#ffffff', { bb: [260, 440], shade: 5 }); cbShape(cbP.rr(x - 56, 274, 112, 152, 6), [BLOSS, '#bfe6ff'][x > 500 ? 1 : 0], { flat: true, shade: 0, lw: 3 }); cbMaiglocke(x - 10, 420, 0.5, 1, x); } }, 2, 'hh');
  floorG('#d8e4ec', '#c0d0dc'); cbGlow(540, 600, 700, '#fff2c0', 0.5);
}
function setPubNight(lt) {   // the sceptics' Kneipe: dark wood, a lamp, beer glasses, the night window
  L25(0.25, () => { fillG('#4a3024', '#3a241a'); cbWindow(620, 170, 340, 360, (x, y, w, h) => { ctx.fillStyle = '#1a2040'; ctx.fillRect(x, y, w, h); for (let i = 0; i < 14; i++) cbSparkle(x + 20 + (i * 73) % (w - 40), y + 20 + (i * 47) % (h - 40), 6 + (i % 3) * 3, '#fff6c2'); }, { cross: true, frame: '#6a4a30' });
    cbShape(cbP.rr(100, 220, 360, 220, 12), '#2a1a12', { bb: [220, 440], shade: 5, lw: 6 }); cbText('STAMMTISCH', 280, 345, 44, { color: '#ffe0a8', stroke: 0 }); }, 2, 'pub');
  cbShape(cbP.ell(540, 80, 140, 40), '#ffe7a8', { flat: true, shade: 0, lw: 4 }); cbGlow(540, 260, 700, '#ffc86a', 0.45);
  floorG('#5a3a26', '#3a2418'); cbShape(cbP.rr(80, FLOOR + 40, 920, 50, 14), '#8a5a34', { bb: [FLOOR + 40, FLOOR + 90], shade: 8 });
}
function setAstroTent(lt) {   // the astrologer's tent: purple drapes, stars, candles
  fillG('#2a1a4a', '#3e2a6a', -400, H);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 230; cbShape(cbP.smooth([[x, -40], [x + 230, -40], [x + 200 + Math.sin(lt + i) * 8, 1200], [x + 30, 1200]]), i % 2 ? '#5a3a8a' : '#4a2a7a', { bb: [-40, 1200], shade: 10, lw: 4 }); }
  bokeh25('ast', 20, ['255,230,160', '200,170,255'], 0.35, 6, 22);
  for (let i = 0; i < 12; i++) cbStar(80 + (i * 97) % 920, 120 + (i * 131) % 600, 10 + (i % 3) * 6, '#ffe9a8');
  for (const x of [130, 950]) { cbShape(cbP.rr(x - 18, FLOOR - 40, 36, 90, 8), '#fff4dc', { bb: [FLOOR - 40, FLOOR + 50], shade: 4, lw: 3 }); cbFlame(x, FLOOR - 50, 1, 1, 0, x); cbGlow(x, FLOOR - 60, 200, '#ffc86a', 0.5); }
  floorG('#3a2056', '#24143a', FLOOR + 40);
}
function setKitchenCal(lt) {   // the family kitchen: a big calendar on the wall, morning light
  cbRoom('#e8f4ff', '#b89a7a', FLOOR, { pattern: 'tiles', floorPattern: 'checker', tileFrom: FLOOR * 0.75 });
  cbShape(cbP.rr(40, FLOOR - 50, 1000, 50, 12), '#d8a878', { bb: [FLOOR - 50, FLOOR], shade: 6 });
  for (let i = 0; i < 3; i++) cbShape(cbP.rr(80 + i * 330, 60, 260, 120, 10), '#ffffff', { bb: [60, 180], shade: 5 });
  cbLightWash(900, 200, 1000, 'fff0c0', 0.3);
}
function setBrunchCafe(lt) {   // the packed Muttertag brunch: hearts banner, flowers, crowded tables
  L25(0.25, () => { fillG('#ffe4ec', '#ffd0dc'); cbBunting(-20, 140, W + 40, 'party');
    cbShape(cbP.rr(150, 200, 780, 130, 16), '#d94a8a', { bb: [200, 330], shade: 6, lw: 6 }); cbText('MUTTERTAGS-BRUNCH', 540, 285, 54, { color: '#ffffff', stroke: 0 });
    for (let i = 0; i < 5; i++) { const x = 100 + i * 220; cbShape(cbP.rr(x - 62, 590 + (i % 2) * 30, 124, 120, 50), ['#ff9fc8', '#5bc0ff', RAPS, '#9be37a', '#b48cf0'][i], { bb: [590, 710], shade: 8, lw: 4 }); cbHead(x, 560 + (i % 2) * 30, 46, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark][i % 4], hair: { style: ['bob', 'short', 'long', 'curly', 'bun'][i], color: ['#e8c060', '#3a2a20', '#7a4a24', '#1d1412', '#b84a2a'][i] }, eyes: i % 2 ? 'happy' : 'open', mouth: i % 2 ? 'shout' : 'o', key: 'bg' + i }); } cbShape(cbP.rr(-40, 650, W + 80, 120, 10), '#c8784a', { bb: [600, 720], shade: 8, lw: 5 }); for (let i = 0; i < 5; i++) cbShape(cbP.ell(100 + i * 220, 650, 50, 14), '#ffffff', { flat: true, shade: 0, lw: 3 }); }, 3, 'brn');
  floorG('#c8906a', '#a87050');
  cbTable(FLOOR + 60, 60, 1020, '#ffffff', '#ffc4d6');
}
function setMaiPark(lt) {   // the park on 15 May: the Maibaum, a picnic, rapeseed on the horizon, deep blue sky
  L25(0.15, () => { skyG('#5ab4ff', '#cdeeff', 760); cbCloudW(220, 230, 0.8, lt); cbCloudW(820, 320, 0.6, lt + 2); cbRaps(700, 820, lt, 'pk'); }, 3, 'pk1');
  L25(0.4, () => { ctx.fillStyle = '#6ccf5a'; ctx.fillRect(-400, 800, W + 800, 500); cbMaibaum(880, 1060, 0.95, lt); for (let i = 0; i < 3; i++) cbLeafTree(60 + i * 140, 930, 0.8, lt, i === 1); }, 1, 'pk2');
  floorG('#7ad86a', '#5cbf4a', FLOOR); for (let i = 0; i < 9; i++) cbFlower(60 + i * 120, FLOOR + 60 + (i % 2) * 40, 0.5, [RAPS, '#ffffff', BLOSS][i % 3], 1, i);
}
function setSlideCafe(lt) {   // outside the café: the line of brunch guests, a long playground slide past it
  L25(0.2, () => { skyG('#7cc4ff', '#e0f4ff', 900); cbHouse(300, 1000, 0.9, { wall: '#ffd8e4', roof: '#3a6aa8' }); cbCloudW(780, 260, 0.7, lt); }, 2, 'sc');
  floorG('#8ad07a', '#6ab85a'); cbShape(cbP.rr(-400, FLOOR + 80, W + 800, 60, 0), '#d8c8b0', { flat: true, shade: 0, line: false });
}
function setOstseeTown(lt) {   // a Baltic seaside resort in May: white villas, the pier, a sign "OSTSEEBAD", no crowds yet
  L25(0.15, () => { skyG('#4aa8ff', '#d8f0ff', 720); cbCloudW(260, 220, 0.7, lt); ctx.fillStyle = '#3a8ad8'; ctx.fillRect(-400, 640, W + 800, 140); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) ctx.fillRect(80 + i * 120 + Math.sin(lt + i) * 10, 690 + (i % 3) * 20, 40, 4);
    cbShape(cbP.rr(560, 640, 520, 24, 4), '#c8a070', { bb: [640, 664], shade: 4 }); for (let i = 0; i < 6; i++) cbShape(cbP.rr(580 + i * 90, 664, 10, 80, 2), '#a8805a', { flat: true, shade: 0, lw: 2 }); }, 3, 'ot1');
  L25(0.45, () => { for (let i = 0; i < 3; i++) { const x = 120 + i * 300; cbShape(cbP.rr(x - 120, 700, 240, 300, 6), '#ffffff', { bb: [700, 1000], shade: 6, lw: 5 }); cbShape(cbP.poly([[x - 140, 710], [x, 600], [x + 140, 710]]), ['#3a6aa8', '#c84a3a', '#3a8a6a'][i], { bb: [600, 710], shade: 6, lw: 5 });
    for (const dx of [-60, 60]) { cbShape(cbP.rr(x + dx - 34, 770, 68, 90, 4), '#bfe6ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x + dx - 34, 900, 68, 60, 4), '#bfe6ff', { flat: true, shade: 0, lw: 4 }); } } }, 1, 'ot2');
  floorG('#f0dcae', '#e6c890'); for (let i = 0; i < 2; i++) cbGull(300 + i * 400, 420 + i * 60, 0.9, lt, i * 2);
}
function setFewo(lt) {   // the holiday flat: a white house with blue shutters, roses, a price board on the gate
  L25(0.2, () => { skyG('#6abcff', '#e6f6ff', 900); cbCloudW(840, 220, 0.6, lt); }, 2, 'fw1');
  cbShape(cbP.rr(120, 330, 840, FLOOR - 330, 6), '#ffffff', { bb: [330, FLOOR], shade: 6, lw: 6 }); cbShape(cbP.poly([[90, 350], [540, 120], [990, 350]]), '#3a4a6a', { bb: [120, 350], shade: 8, lw: 6 });
  for (const x of [250, 830]) { cbShape(cbP.rr(x - 80, 430, 160, 180, 6), '#bfe6ff', { flat: true, shade: 0, lw: 5 }); for (const sx of [-1, 1]) cbShape(cbP.rr(x + sx * 110 - 26, 420, 52, 200, 6), MAI, { bb: [420, 620], shade: 5, lw: 4 }); }
  cbShape(cbP.rr(470, 700, 140, FLOOR - 700, 8), MAI2, { bb: [700, FLOOR], shade: 6, lw: 5 });
  for (let i = 0; i < 6; i++) cbShape(cbP.ell(140 + i * 160 + (i > 2 ? 120 : 0), FLOOR - 20, 60, 50), '#4a9a4a', { bb: [FLOOR - 70, FLOOR + 30], shade: 6 });
  for (let i = 0; i < 8; i++) cbShape(cbP.ell(110 + i * 120 + (i > 3 ? 90 : 0), FLOOR - 40 + (i % 2) * 20, 14, 14), '#ff6b8a', { flat: true, shade: 0, lw: 2.5 });
  floorG('#e6d6b8', '#d4c0a0');
}
function setOstseeBeach(lt) {   // the beach in May: a row of striped Strandkörbe, almost empty, the sea sparkling
  L25(0.15, () => { skyG('#3ea0ff', '#cfeeff', 760); cbSun(860, 220, 70, lt); cbCloudW(240, 260, 0.6, lt); const g = ctx.createLinearGradient(0, 700, 0, 900); g.addColorStop(0, '#2a7ad0'); g.addColorStop(1, '#5ab8e8'); ctx.fillStyle = g; ctx.fillRect(-400, 700, W + 800, 220);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 24; i++) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(mod(i * 97 + lt * 30, W + 200) - 100, 720 + (i * 37) % 180, 30, 4); } ctx.restore();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); for (let x = -400; x < W + 400; x += 40) { ctx.ellipse(x, 918 + Math.sin(lt * 2 + x * 0.02) * 6, 30, 10, 0, 0, TAU); } ctx.fill(); }, 2, 'ob1');
  L25(0.5, () => { const g = ctx.createLinearGradient(0, 900, 0, H); g.addColorStop(0, '#f6e2b0'); g.addColorStop(1, '#e8c888'); ctx.fillStyle = g; ctx.fillRect(-400, 920, W + 800, H); for (let i = 0; i < 3; i++) cbStrandkorb(-40 + i * 260 + (i > 1 ? 560 : 0), 1010 + (i % 2) * 20, 0.5, [MAI, CORAL, '#3fae5e'][i]); }, 1, 'ob2');
  for (let i = 0; i < 3; i++) cbGull(200 + i * 330, 380 + (i % 2) * 80, 0.8, lt, i * 1.7);
}
function setStauA7(lt) {   // the A7 in July heat: lanes of cars standing still to the horizon, a blue Autobahn sign
  L25(0.15, () => { skyG('#ffcf7a', '#fff2c8', 760); cbSun(840, 220, 90, lt); ctx.fillStyle = '#c8b070'; ctx.fillRect(-400, 700, W + 800, 140); }, 2, 'st1');
  ctx.fillStyle = '#5a5e66'; ctx.fillRect(-400, 820, W + 800, H); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) { ctx.fillRect(-60 + i * 120, 1000, 70, 10); ctx.fillRect(-60 + i * 120, 1210, 70, 12); }
  L25(0.4, () => { for (let i = 0; i < 6; i++) cbCar(-40 + i * 230, 960, 0.34, 0, { c: ['#c84a3a', '#3a6aa8', '#e8e8e8', '#3fae5e', RAPS, '#8a5ad8'][i] }); }, 1, 'st2');
  cbAutobahnSign(170, 640, 0.8, 'A7');
  for (let i = 0; i < 6; i++) { const u = mod(lt * 0.6 + i / 6, 1); ctx.save(); ctx.globalAlpha = 0.25 * (1 - u); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x < W; x += 40) ctx.lineTo(x, 860 - u * 120 + Math.sin(x * 0.03 + lt * 4) * 8); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#ff9a3a'; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore();
}
function setPhoneDesk(lt) {   // evening sofa: a cosy living room, the phone in hand (the poll)
  L25(0.25, () => { fillG('#2a3a5a', '#3a4a6a'); cbFairyLights(150, lt); cbWindow(80, 240, 300, 320, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ff9a7a'); g.addColorStop(1, '#ffd08a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }, { cross: true, frame: '#ffffff' }); }, 3, 'pd');
  floorG('#4a3a4a', '#3a2a3a'); cbGlow(540, 900, 700, '#8fd0ff', 0.25);
}
function setGardenEvening(lt) {   // the back garden at golden hour: fence, string lights, a blossoming tree, 23 degrees
  L25(0.15, () => { skyG('#ffb46a', '#ffe8b8', 900); cbSun(820, 360, 80, lt); }, 3, 'ge1');
  L25(0.4, () => { cbFence(820); cbBlossomBranch(-60, 200, 1.1, lt, 1, 'geb'); cbFairyLights(260, lt); }, 1, 'ge2');
  floorG('#7ad06a', '#5ab84a'); cbLightWash(820, 360, 1200, 'ffd8a0', 0.35);
}
function setSurveyBoard(lt) {   // a bright study room: a whiteboard with the survey
  cbRoom('#eef6ff', '#a8b4c0', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbShape(cbP.rr(60, 140, 960, 700, 20), '#ffffff', { bb: [140, 840], shade: 6, lw: 7 });
}
function setSnowyBack(lt) {   // a grey snowy window behind the angry winter commenters
  fillG('#8a96aa', '#c8d0de', -400, H); cbSnow(lt, 60, 'wc');
}
function setRapsHammock(lt) {   // 42: a hammock between two blossoming apple trees over a rapeseed field
  L25(0.15, () => { skyG('#4aa8ff', '#d8f2ff', 760); cbCloudW(300, 240, 0.7, lt); cbRaps(700, 900, lt, 'rh'); }, 2, 'rh1');
  L25(0.45, () => { for (const x of [60, 1020]) { cbShape(cbP.rr(x - 24, 500, 48, 520, 14), '#7a5236', { bb: [500, 1020], shade: 8 }); for (let i = 0; i < 9; i++) cbShape(cbP.ell(x + Math.cos(i * 0.7) * 150, 470 + Math.sin(i * 1.3) * 90, 90, 70), i % 3 ? '#ffd8e4' : '#ffffff', { bb: [380, 560], shade: 6, lw: 4 }); } }, 1, 'rh2');
  floorG('#7ad06a', '#5cbf4a', FLOOR - 40);
}
function setGoldMai(lt) { setRadial('#fff0a8', '#ffd36a', { cy: 900 }); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + lt * 0.25; ctx.fillStyle = 'rgba(255,255,230,0.22)'; ctx.beginPath(); ctx.moveTo(540, 900); ctx.arc(540, 900, 1600, a, a + 0.12); ctx.fill(); } ctx.restore(); }
// the Klapperstorch: white body, black wing tips, red beak and legs; wings flap with lt; o.bundle draws the baby in a cloth from the beak
function cbStork(x, y, s, lt, o = {}) {
  const f = Math.sin(lt * (o.flap || 11));
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0);
  for (const k of [0, 1]) { ctx.save(); ctx.translate(10 + k * 20, -24); ctx.rotate(-0.5 - f * (k ? 0.75 : 0.6) - (k ? 0.1 : 0));
    cbShape(cbP.smooth([[0, -18], [90, -34], [190, -22], [230, 0], [190, 22], [90, 30], [0, 18]]), k ? '#ffffff' : '#e8eef4', { bb: [-34, 30], shade: 6, lw: 5 });
    cbShape(cbP.smooth([[150, -26], [230, 0], [150, 24], [170, 0]]), '#1d1d2a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  cbShape(cbP.ell(0, 0, 120, 52, -0.08), '#ffffff', { bb: [-52, 52], shade: 8, lw: 5 });
  cbShape(cbP.smooth([[90, -20], [140, -60], [170, -80], [190, -70], [150, -30], [110, 10]]), '#ffffff', { bb: [-80, 10], shade: 5, lw: 5 });
  cbShape(cbP.ell(190, -80, 30, 26), '#ffffff', { bb: [-106, -54], shade: 5, lw: 5 }); cbShape(cbP.ell(198, -86, 6, 6), '#1d1d2a', { flat: true, shade: 0, line: false });
  cbShape(cbP.poly([[214, -88], [330, -66], [214, -70]]), '#ff5a3a', { flat: true, shade: 0, lw: 4 });
  for (const dy of [0, 14]) ln25([[-90, 20 + dy * 0.2], [-210, 40 + dy]], 7, '#ff5a3a');
  cbShape(cbP.smooth([[-110, -10], [-170, 10], [-110, 20]]), '#1d1d2a', { flat: true, shade: 0, lw: 3 });
  if (o.bundle) { const sw = Math.sin(lt * 4) * 0.25; ctx.save(); ctx.translate(300, -70); ctx.rotate(sw);
    ln25([[-20, 0], [-60, 110]], 5, '#ffffff'); ln25([[20, 0], [60, 110]], 5, '#ffffff');
    ctx.scale(o.flip ? -1 : 1, 1); o.bundle(0, 190); ctx.restore(); }
  ctx.restore();
}
// a pram (Kinderwagen) with the hood up
function cbPram(x, y, s, lt, c = MAI, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const wx of [-110, 110]) { ctx.save(); ctx.translate(wx, 60); ctx.rotate(lt * 8); cbShape(cbP.ell(0, 0, 46, 46), '#3a3f4a', { bb: [-46, 46], shade: 5, lw: 5 }); ln25([[-36, 0], [36, 0]], 4, '#9aa0aa'); ln25([[0, -36], [0, 36]], 4, '#9aa0aa'); ctx.restore(); }
  cbShape(cbP.smooth([[-170, -110], [160, -110], [150, 10], [-150, 10]]), c, { bb: [-110, 10], shade: 8, lw: 5 });
  if (fn) fn(-10, -110);
  cbShape(cbP.smooth([[-170, -110], [-180, -240], [-60, -280], [10, -110]]), cbTone(c, -0.12), { bb: [-280, -110], shade: 8, lw: 5 });
  ln25([[160, -110], [230, -230]], 8, '#3a3f4a'); ln25([[200, -230], [260, -230]], 12, '#3a3f4a');
  ctx.restore(); }
// a round leafy deciduous tree (optionally in blossom)
function cbLeafTree(x, y, s, lt, bloss = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 1.3 + x) * 0.015);
  cbShape(cbP.rr(-20, -180, 40, 180, 10), '#7a5236', { bb: [-180, 0], shade: 6, lw: 4 });
  cbShape(cbP.multi(cbP.ell(-70, -220, 90, 80), cbP.ell(60, -230, 95, 85), cbP.ell(0, -310, 110, 90), cbP.ell(0, -200, 120, 70)), bloss ? '#ffd8e4' : '#4cae4c', { bb: [-400, -130], shade: 10, lw: 5 });
  if (bloss) for (let i = 0; i < 9; i++) cbShape(cbP.ell(-90 + (i * 47) % 180, -330 + (i * 61) % 170, 10, 10), '#ffffff', { flat: true, shade: 0, lw: 2 });
  ctx.restore(); }
