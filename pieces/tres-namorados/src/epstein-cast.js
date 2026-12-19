// =====================================================================
//  SE VOCÊ FOSSE… 3 — JEFFREY EPSTEIN: the cast. Epstein reads at once: thick silver-white hair combed back with a
//  side part and a high wave, DARK brows under the white hair, narrow eyes, a square jaw, a tan, a smug half smile,
//  an open-collar light-blue shirt + jeans (or a navy sweater on the island). Younger: the same hair, dark brown.
//  Real people other than him are generic figures with a name card (no likeness); no victim is ever drawn near him.
// =====================================================================
// ---- the swept-back hair (style 'swept'): volume on top, a side part on his right, the wave combed back
{
  const _front = hmHairFront, _back = cbHairBack;
  hmHairFront = function (x, y, r, h) {
    if (h.style !== 'swept') return _front(x, y, r, h);
    const c = h.color, dk = cbTone(c, -0.32), hi = cbTone(c, 0.28), bb = [y - r * 1.8, y];
    // the mass: a high crown, temples down to the ears, a hairline that recedes a little at the corners
    cbShape(cbP.smooth([[x + r * 0.95, y - r * 0.12], [x + r * 1.07, y - r * 0.62], [x + r * 0.92, y - r * 1.25], [x + r * 0.45, y - r * 1.5], [x - r * 0.25, y - r * 1.58],
      [x - r * 0.9, y - r * 1.3], [x - r * 1.08, y - r * 0.7], [x - r * 0.98, y - r * 0.12], [x - r * 0.86, y - r * 0.38], [x - r * 0.66, y - r * 0.66],
      [x - r * 0.22, y - r * 0.8], [x + r * 0.3, y - r * 0.8], [x + r * 0.72, y - r * 0.64], [x + r * 0.87, y - r * 0.4]]), c, { bb, shade: 12 });
    // the wave: a rolled front lock lifting off the part (his left side of the picture) and combed back to the right
    cbShape(cbP.smooth([[x - r * 0.5, y - r * 0.78], [x - r * 0.56, y - r * 1.15], [x - r * 0.22, y - r * 1.48], [x + r * 0.42, y - r * 1.44], [x + r * 0.9, y - r * 1.08],
      [x + r * 0.84, y - r * 0.74], [x + r * 0.5, y - r * 0.86], [x + r * 0.02, y - r * 0.92]]), cbTone(c, 0.1), { bb: [y - r * 1.42, y - r * 0.74], shade: 8, lw: 3.5 });
    ctx.save(); ctx.lineCap = 'round';
    ctx.globalAlpha = 0.7; cbLine([[x - r * 0.52, y - r * 0.8], [x - r * 0.6, y - r * 1.1], [x - r * 0.5, y - r * 1.38]], { w: 4, c: dk, curve: true });   // the side part
    ctx.globalAlpha = 0.5; for (let k = 0; k < 4; k++) cbLine([[x - r * (0.35 - k * 0.27), y - r * (0.92 - k * 0.01)], [x - r * (0.1 - k * 0.27), y - r * (1.22 - k * 0.04)], [x + r * (0.25 + k * 0.2), y - r * (1.36 - k * 0.12)]], { w: 2.8, c: dk, curve: true });
    ctx.globalAlpha = 0.6; for (let k = 0; k < 3; k++) cbLine([[x - r * (0.25 - k * 0.28), y - r * (1.12 + k * 0.02)], [x + r * (0.1 + k * 0.26), y - r * (1.32 - k * 0.06)]], { w: 3.2, c: hi, curve: true });
    // temples: the hair runs down to the ears (no sideburn blocks)
    ctx.globalAlpha = 0.45; for (const sd of [-1, 1]) cbLine([[x + sd * r * 0.9, y - r * 0.55], [x + sd * r * 0.95, y - r * 0.25]], { w: 3, c: dk, curve: true });
    ctx.restore();
  };
  cbHairBack = function (x, y, r, h) {
    if (h.style !== 'swept') return _back(x, y, r, h);
    const o = h.oval || [1, 1]; ctx.save(); ctx.translate(x, y); ctx.scale(o[0], o[1]); ctx.translate(-x, -y);
    cbShape(cbP.smooth([[x - r * 1.0, y + r * 0.1], [x - r * 1.08, y - r * 0.6], [x - r * 0.65, y - r * 1.32], [x + r * 0.3, y - r * 1.48], [x + r * 1.02, y - r * 1.0], [x + r * 1.1, y - r * 0.2], [x + r * 1.0, y + r * 0.45], [x, y + r * 0.62]]), cbTone(h.color, -0.1), { bb: [y - r * 1.4, y + r * 0.6], shade: 10 });
    ctx.restore();
  };
}
// ---- an oval, longer head (P.oval = [sx, sy]) + his lines: nasolabial folds, a long chin, a straight nose, bags, crow's feet
{
  const _head = cbHead;
  cbHead = function (x, y, r, P) {
    if (!P.oval) return _head(x, y, r, P);
    ctx.save(); ctx.translate(x, y); ctx.scale(P.oval[0], P.oval[1]); ctx.translate(-x, -y);
    _head(x, y, r, P);
    const sk = cbTone(P.skin || CB.skin.tan, -0.45), look = (P.look || 0) * r * 0.08, a = P.old ? 0.34 : 0.2;
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      cbLine([[x + look + sd * r * 0.16, y + r * 0.5], [x + look + sd * r * 0.25, y + r * 0.62], [x + look + sd * r * 0.27, y + r * 0.74]], { w: 3, c: sk, curve: true });   // nasolabial folds
      cbLine([[x + sd * r * 0.27 + look, y + r * 0.3], [x + sd * r * 0.38 + look, y + r * 0.34], [x + sd * r * 0.5 + look, y + r * 0.3]], { w: 2.5, c: sk, curve: true });   // bags under the eyes
      if (P.old) for (let k = 0; k < 2; k++) cbLine([[x + sd * r * 0.6, y + r * (0.06 + k * 0.08)], [x + sd * r * 0.72, y + r * (0.02 + k * 0.12)]], { w: 2.2, c: sk });   // crow's feet
    }
    cbLine([[x + look - r * 0.08, y + r * 0.98], [x + look, y + r * 1.01], [x + look + r * 0.08, y + r * 0.98]], { w: 2.6, c: sk, curve: true });   // the chin
    cbLine([[x + look + r * 0.02, y - r * 0.02], [x + look + r * 0.06, y + r * 0.3]], { w: 2.6, c: sk });   // the bridge of the nose
    if (P.old) for (let k = 0; k < 2; k++) cbLine([[x - r * 0.3, y - r * (0.42 + k * 0.1)], [x, y - r * (0.45 + k * 0.1)], [x + r * 0.3, y - r * (0.42 + k * 0.1)]], { w: 2.2, c: sk, curve: true });   // forehead
    ctx.restore();
    ctx.restore();
  };
}
// ---- clothes drawn over the torso: an open-collar shirt, a blazer, a suit with a tie, a sweater, a jumpsuit, a uniform
function epOutfit(P, cl, g) {
  const { shY, SH, hipY, waistY, hem, neckY } = g, o = P.outfit, sc = P.shirt || '#f4f6fa';
  const txt = (str, x, y, size, opt) => { ctx.save(); ctx.translate(x, y); if (P.flip) ctx.scale(-1, 1); cbText(str, 0, 0, size, opt); ctx.restore(); };
  const placket = (col) => { ctx.save(); ctx.globalAlpha = 0.5; cbLine([[2, shY + 46], [2, hem - 14]], { w: 3, c: cbTone(col, -0.4) }); ctx.restore(); for (let k = 0; k < 4; k++) cbShape(cbP.ell(10, shY + 70 + k * 52, 4.5, 4.5), cbTone(col, 0.25), { flat: true, shade: 0, lw: 2 }); };
  const collar = (col) => { for (const sd of [-1, 1]) cbShape(cbP.poly([[sd * 8, shY + 44], [sd * 38, shY - 8], [sd * 52, shY + 4], [sd * 34, shY + 40]]), cbTone(col, 0.06), { bb: [shY - 8, shY + 44], shade: 4, lw: 3.5 }); };
  if (o === 'shirt') { placket(cl.color); collar(cl.color);
    if (P.pocket !== false) { cbShape(cbP.rr(-SH + 30, shY + 70, 40, 44, 5), cbTone(cl.color, -0.04), { flat: true, shade: 0, lw: 3 }); } }
  else if (o === 'sweater') {   // a navy crew-neck sweater with the shirt collar showing
    for (const sd of [-1, 1]) cbShape(cbP.poly([[sd * 6, shY + 26], [sd * 30, shY - 6], [sd * 44, shY + 6], [sd * 26, shY + 30]]), sc, { bb: [shY - 6, shY + 30], shade: 3, lw: 3 });
    cbShape(() => { ctx.moveTo(-40, shY - 4); ctx.quadraticCurveTo(0, shY + 40, 40, shY - 4); ctx.lineTo(46, shY + 6); ctx.quadraticCurveTo(0, shY + 54, -46, shY + 6); ctx.closePath(); }, cbTone(cl.color, -0.12), { flat: true, shade: 0, lw: 3.5 });
    ctx.save(); ctx.globalAlpha = 0.35; for (let k = 0; k < 3; k++) cbLine([[-SH + 20, hem - 24 - k * 9], [SH - 20, hem - 24 - k * 9]], { w: 2.5, c: cbTone(cl.color, 0.3) }); ctx.restore(); }
  else if (o === 'blazer' || o === 'suit') {   // the shirt in the V, a tie (suit), lapels
    const vy = waistY - 18;
    cbShape(cbP.poly([[-30, shY - 2], [30, shY - 2], [8, vy], [-8, vy]]), sc, { bb: [shY, vy], shade: 4, lw: 3.5 });
    collar(sc);
    if (o === 'suit' || P.tie) { const tc = P.tie || '#b8323a';
      cbShape(cbP.poly([[-12, shY + 30], [12, shY + 30], [8, shY + 50], [-8, shY + 50]]), cbTone(tc, -0.1), { flat: true, shade: 0, lw: 3 });
      cbShape(cbP.poly([[-9, shY + 50], [9, shY + 50], [16, vy - 6], [0, vy + 16], [-16, vy - 6]]), tc, { bb: [shY + 50, vy + 16], shade: 5, lw: 3.5 });
      ctx.save(); ctx.globalAlpha = 0.35; for (let k = 0; k < 4; k++) cbLine([[-12, shY + 80 + k * 34], [12, shY + 66 + k * 34]], { w: 3, c: cbTone(tc, 0.4) }); ctx.restore(); }
    for (const sd of [-1, 1]) cbShape(cbP.poly([[sd * 30, shY - 4], [sd * (SH - 8), shY + 10], [sd * 52, shY + 70], [sd * 10, vy + 4]]), cbTone(cl.color, 0.1), { bb: [shY, vy], shade: 6, lw: 3.5 });
    for (let k = 0; k < 2; k++) cbShape(cbP.ell(-14, vy + 34 + k * 46, 6, 6), cbTone(cl.color, -0.3), { flat: true, shade: 0, lw: 2 });
    if (P.pocketSq) cbShape(cbP.poly([[SH - 52, shY + 84], [SH - 22, shY + 80], [SH - 28, shY + 70], [SH - 44, shY + 66]]), P.pocketSq, { flat: true, shade: 0, lw: 2.5 });
    if (P.badge) { cbShape(cbP.rr(-SH + 22, shY + 92, 46, 28, 5), '#f4f4f0', { flat: true, shade: 0, lw: 3 }); txt(P.badge, -SH + 45, shY + 112, 15, { color: '#1b1b20', stroke: 0 }); } }
  else if (o === 'jumpsuit') { placket(cl.color); collar(cl.color);
    if (P.number) txt(P.number, -SH * 0.42, shY + 110, 26, { color: '#1b1b20', stroke: 0 }); }
  else if (o === 'uniform') { placket(cl.color); collar(cl.color);
    cbShape(cbP.poly([[-SH + 26, shY + 66], [-SH + 56, shY + 62], [-SH + 58, shY + 96], [-SH + 41, shY + 108], [-SH + 24, shY + 96]]), '#e8c14a', { bb: [shY + 62, shY + 108], shade: 4, lw: 3 }); }
  else if (o === 'fbi') { cbShape(cbP.rr(-SH + 10, shY + 14, (SH - 10) * 2, hipY - shY - 50, 18), '#1d2733', { bb: [shY, hipY], shade: 8, lw: 4 });
    txt('FBI', 0, shY + 120, 62, { color: '#f2d24a', stroke: 6 }); }
}

const ESK = '#e2a777';   // a tan
const OV = [0.88, 1.14];
const EP = { skin: ESK, male: true, oval: OV, old: true, hair: { style: 'swept', color: '#dcd8d1', oval: OV }, browC: '#2e2219', iris: '#5c4a38', mouth: 'smirk', narrow: true,
  cloth: { type: 'tunic', color: '#a9c8ec', belt: '#2a2016', tucked: true }, outfit: 'shirt', pants: '#3e5c8a', boots: '#5a3a22', key: 'ep', focus: 'ep' };
const EP_KID = { skin: ESK, male: true, child: true, oval: [0.92, 1.06], hair: { style: 'swept', color: '#3a281c', oval: [0.92, 1.06] }, browC: '#2a1c14', iris: '#5c4a38',
  cloth: { type: 'tunic', color: '#e0b040', belt: false, trim: '#ffffff' }, pants: '#5a6a80', boots: '#3a2a1e', key: 'kid', focus: 'kid' };
const EP_YOUNG = { ...EP, old: false, hair: { style: 'swept', color: '#3b291d', oval: OV }, browC: '#2a1c14', cloth: { type: 'tunic', color: '#8a6748', belt: false }, outfit: 'blazer', shirt: '#f1e6cc', pants: '#5a4a3a', key: 'young' };
const EP_BANK = { ...EP, old: false, hair: { style: 'swept', color: '#4a3a2e', oval: OV }, browC: '#2a1c14', cloth: { type: 'tunic', color: '#28324a', belt: false }, outfit: 'suit', shirt: '#f4f6fa', tie: '#b8323a', pants: '#28324a', boots: '#141418', key: 'bank' };
const EP_RICH = { ...EP, cloth: { type: 'tunic', color: '#1c2233', belt: false }, outfit: 'suit', shirt: '#eef2f8', tie: '#6a8ac8', pocketSq: '#f4f4f0', pants: '#1c2233', boots: '#141418', key: 'rich' };
const EP_ISLAND = { ...EP, cloth: { type: 'tunic', color: '#1f2b47', belt: false }, outfit: 'sweater', shirt: '#f4f6fa', key: 'isl' };
const EP_JAIL = { ...EP, mouth: 'flat', cloth: { type: 'tunic', color: '#e8772e', belt: false }, outfit: 'jumpsuit', number: '76318-054', pants: '#e8772e', boots: '#f4f4f0', key: 'jail' };
const E2 = (o) => P2(EP, o);

// ---- the others: generic figures + a name card
const DAD_E = { skin: '#efc6a2', hair: { style: 'short', color: '#4a3a2c' }, cloth: { type: 'tunic', color: '#5f7a4a', belt: false, trim: '#3e5232', apron: '#7a5a3a' }, pants: '#4a4f3a', boots: '#3a2a1e', hat: 'cap', hatC: '#3e5232', key: 'dad', focus: 'dad' };
const BARR_D = { skin: '#f0cfb2', hair: { style: 'short', color: '#9a9690' }, glasses: true, cloth: { type: 'tunic', color: '#4a3a30', belt: false }, outfit: 'suit', tie: '#2a4a7a', pants: '#3a302a', boots: '#1b1b20', key: 'dbarr', focus: 'dbarr' };
const BARR_W = { skin: '#f2d0b4', hair: { style: 'bald', color: '#a8a39c' }, glasses: true, cloth: { type: 'tunic', color: '#20242e', belt: false }, outfit: 'suit', tie: '#5a6a8a', pants: '#20242e', boots: '#141418', key: 'wbarr', focus: 'wbarr' };
const BANKER = { skin: '#f0cdb0', hair: { style: 'short', color: '#cfcac2' }, glasses: true, cloth: { type: 'tunic', color: '#2a2a30', belt: false }, outfit: 'suit', tie: '#d8b040', pants: '#2a2a30', boots: '#141418', key: 'banker', focus: 'banker' };
const WEXNER = { skin: '#f1cfb4', hair: { style: 'bald', color: '#bdb8b0' }, glasses: true, cloth: { type: 'tunic', color: '#3a3a44', belt: false }, outfit: 'suit', tie: '#e0306a', pants: '#3a3a44', boots: '#141418', key: 'wex', focus: 'wex' };
const CLINTON = { skin: '#f3c9ae', red: 0.15, hair: { style: 'short', color: '#e8e6e2' }, cloth: { type: 'tunic', color: '#23304e', belt: false }, outfit: 'suit', tie: '#2f6fd0', pants: '#23304e', boots: '#141418', key: 'clinton', focus: 'clinton' };
const TRUMP = { skin: '#f0b98a', hair: { style: 'messy', color: '#eecb7a' }, cloth: { type: 'tunic', color: '#1d2438', belt: false }, outfit: 'suit', tie: '#d42a2a', pants: '#1d2438', boots: '#141418', key: 'trump', focus: 'trump' };
const ANDREW = { skin: '#f2cdb2', hair: { style: 'short', color: '#5a4a3c' }, cloth: { type: 'tunic', color: '#2b2f3a', belt: false }, outfit: 'suit', tie: '#7a2a4a', pocketSq: '#f4f4f0', pants: '#2b2f3a', boots: '#141418', key: 'andrew', focus: 'andrew' };
const GATES = { skin: '#f3d2b8', hair: { style: 'messy', color: '#9a7a5a' }, glasses: true, cloth: { type: 'tunic', color: '#6a7f9a', belt: false }, outfit: 'sweater', shirt: '#f4f6fa', pants: '#4a4a50', boots: '#1b1b20', key: 'gates', focus: 'gates' };
const MAXWELL = { skin: '#f1d0b6', fem: true, hair: { style: 'bun', color: '#1e1612' }, lip: '#b8404c', cloth: { type: 'tunic', color: '#1b1b22', belt: false, trim: '#d8b040' }, pants: '#1b1b22', boots: '#141418', key: 'max', focus: 'max' };
const MOM_E = { skin: '#efc8a6', fem: true, hair: { style: 'long', color: '#7a5434' }, cloth: { type: 'tunic', color: '#7a9cc0', belt: false, trim: '#ffffff' }, pants: '#3b4258', boots: '#3a2a1e', key: 'mom', focus: 'mom' };
const VIRGINIA = { skin: '#f3d2b6', fem: true, hair: { style: 'long', color: '#c89a5a' }, cloth: { type: 'tunic', color: '#e8e0d4', belt: false, trim: '#c8b8a4' }, pants: '#5a6a80', boots: '#3a2a1e', key: 'vir', focus: 'vir' };   // only as an adult
const AGENT_F = (i) => ({ skin: ['#e8bf9a', '#8a5a3a', '#f0cdb0', '#c98a5e'][i % 4], hair: { style: ['short', 'short', 'bun', 'short'][i % 4], color: ['#2a1a12', '#140c08', '#4a2a18', '#1b120c'][i % 4] }, fem: i % 4 === 2, cloth: { type: 'tunic', color: '#2a3140', belt: false }, outfit: 'fbi', pants: '#22262e', boots: '#141418', key: 'fbi' + i });
const GUARD_E = (i) => ({ skin: ['#c98a5e', '#f0c9a8'][i % 2], hair: { style: 'short', color: '#1b120c' }, fem: i % 2 === 1, cloth: { type: 'tunic', color: '#5a6a8a', belt: '#1b1b20' }, outfit: 'uniform', pants: '#22283a', boots: '#141418', key: 'guard' + i });
const JUDGE_E = { skin: '#c98a5e', hair: { style: 'short', color: '#d8d4cc' }, glasses: true, cloth: { type: 'robe', color: '#15151a', belt: false }, boots: '#141418', key: 'judge', focus: 'judge' };
const LAWYER = (i) => ({ skin: ['#f0cdb0', '#e2ad85', '#f3d2b8'][i % 3], hair: { style: ['short', 'messy', 'short'][i % 3], color: ['#3a2a1e', '#6a4a30', '#1b120c'][i % 3] }, cloth: { type: 'tunic', color: ['#2a2a30', '#2b3550', '#3a3030'][i % 3], belt: false }, outfit: 'suit', tie: ['#5a6a8a', '#8a2a2a', '#2a6a4a'][i % 3], pants: '#22242c', boots: '#141418', key: 'law' + i });
const RICHGUEST = (i) => ({ ...PEOPLE(i), cloth: { type: 'tunic', color: ['#22283a', '#3a2a30', '#2a3a30', '#30303a'][i % 4], belt: false }, outfit: 'suit', tie: ['#d8b040', '#b8323a', '#2f6fd0', '#6a3a8a'][i % 4], pants: '#22242c', boots: '#141418', key: 'rg' + i });
