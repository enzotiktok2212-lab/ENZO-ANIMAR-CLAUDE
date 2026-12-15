// =====================================================================
//  SE VOCÊ FOSSE… 4 — NEYMAR: the cast. He reads at once: a slim face, a wide white smile, a short groomed dark
//  beard + thin moustache, a DIAMOND STUD in each ear, a neck tattoo, and the hair of each era (the 2009 mohawk,
//  the 2014–2018 bleached top, the short dark fade of today). His identifier is the yellow nº 10 shirt.
//  Kits carry no real crests or logos: club colours only. Other real people are generic figures with a name card.
// =====================================================================
{
  const _front = hmHairFront, _back = cbHairBack;
  hmHairFront = function (x, y, r, h) {
    if (h.style !== 'ney' && h.style !== 'mohawk') return _front(x, y, r, h);
    const c = h.color, tip = h.tips || c, dk = cbTone(c, -0.35);
    // the faded sides: a thin dark shadow hugging the skull above the ears
    ctx.save(); ctx.globalAlpha = 0.55; cbShape(cbP.smooth([[x - r * 0.96, y - r * 0.1], [x - r * 0.95, y - r * 0.62], [x - r * 0.6, y - r * 0.98], [x + r * 0.6, y - r * 0.98], [x + r * 0.95, y - r * 0.62], [x + r * 0.96, y - r * 0.1],
      [x + r * 0.84, y - r * 0.3], [x + r * 0.7, y - r * 0.66], [x - r * 0.7, y - r * 0.66], [x - r * 0.84, y - r * 0.3]]), dk, { flat: true, shade: 0, lw: 0 }); ctx.restore();
    if (h.style === 'mohawk') {   // a tall central crest, spiky, the sides shaved
      cbShape(cbP.smooth([[x - r * 0.34, y - r * 0.82], [x - r * 0.36, y - r * 1.32], [x - r * 0.16, y - r * 1.78], [x + r * 0.08, y - r * 1.62], [x + r * 0.22, y - r * 1.86], [x + r * 0.38, y - r * 1.4], [x + r * 0.34, y - r * 0.82]]), c, { bb: [y - r * 1.86, y - r * 0.8], shade: 10 });
      ctx.save(); ctx.globalAlpha = 0.6; for (let k = 0; k < 4; k++) cbLine([[x - r * 0.24 + k * r * 0.16, y - r * 0.9], [x - r * 0.2 + k * r * 0.17, y - r * 1.55]], { w: 3, c: cbTone(c, 0.3) }); ctx.restore();
      return;
    }
    // the top: textured, swept up and a little to the side, longer at the front
    cbShape(cbP.smooth([[x - r * 0.86, y - r * 0.5], [x - r * 0.9, y - r * 0.92], [x - r * 0.52, y - r * 1.32], [x + r * 0.1, y - r * 1.46], [x + r * 0.7, y - r * 1.3], [x + r * 0.96, y - r * 0.86], [x + r * 0.84, y - r * 0.5],
      [x + r * 0.5, y - r * 0.74], [x, y - r * 0.78], [x - r * 0.5, y - r * 0.72]]), c, { bb: [y - r * 1.46, y - r * 0.5], shade: 10 });
    if (h.tips) cbShape(cbP.smooth([[x - r * 0.62, y - r * 1.06], [x - r * 0.46, y - r * 1.32], [x + r * 0.1, y - r * 1.46], [x + r * 0.7, y - r * 1.3], [x + r * 0.84, y - r * 1.0], [x + r * 0.3, y - r * 1.12]]), tip, { bb: [y - r * 1.46, y - r * 1.0], shade: 6, lw: 3 });
    ctx.save(); ctx.globalAlpha = 0.55; for (let k = 0; k < 5; k++) cbLine([[x - r * 0.6 + k * r * 0.3, y - r * 0.82], [x - r * 0.48 + k * r * 0.3, y - r * 1.12], [x - r * 0.3 + k * r * 0.3, y - r * 1.34]], { w: 3, c: k % 2 ? cbTone(tip, 0.3) : dk, curve: true }); ctx.restore();
  };
  cbHairBack = function (x, y, r, h) {
    if (h.style !== 'ney' && h.style !== 'mohawk') return _back(x, y, r, h);
  };
}
{
  const _head = cbHead;
  cbHead = function (x, y, r, P) {
    _head(x, y, r, P);
    if (!P.ney) return;
    const look = (P.look || 0) * r * 0.08, bc = P.beardC || '#1e1410';
    // a short groomed beard along the jaw + chin, a thin moustache (semi-transparent: stubble, not a mask)
    ctx.save(); ctx.globalAlpha = P.child ? 0 : 0.78;
    cbShape(cbP.smooth([[x - r * 0.9, y + r * 0.22], [x - r * 0.82, y + r * 0.6], [x - r * 0.46, y + r * 0.96], [x + look, y + r * 1.08], [x + r * 0.46, y + r * 0.96], [x + r * 0.82, y + r * 0.6], [x + r * 0.9, y + r * 0.22],
      [x + r * 0.74, y + r * 0.5], [x + r * 0.38 + look, y + r * 0.84], [x + look, y + r * 0.9], [x - r * 0.38 + look, y + r * 0.84], [x - r * 0.74, y + r * 0.5]]), bc, { flat: true, shade: 0, lw: 0 });
    cbShape(cbP.smooth([[x - r * 0.26 + look, y + r * 0.6], [x + look, y + r * 0.54], [x + r * 0.26 + look, y + r * 0.6], [x + look, y + r * 0.6]]), bc, { flat: true, shade: 0, lw: 0 });
    ctx.restore();
    // diamond studs, sparkling
    for (const sx of [-1, 1]) { const ex = x + sx * r * 0.95, ey = y + r * 0.26; cbShape(cbP.poly([[ex, ey - 9], [ex + 8, ey], [ex, ey + 9], [ex - 8, ey]]), '#eaf6ff', { flat: true, shade: 0, lw: 2.5 });
      if (mod(TT * 1.3 + sx * 0.3, 1) < 0.25) cbSparkle(ex + 6, ey - 8, 10); }
  };
}
// ---- the kits (no crests): the yellow nº 10, the clubs' colours, a tracksuit, a suit
{
  const _out = epOutfit;
  epOutfit = function (P, cl, g) {
    const { shY, SH, hipY, hem } = g;
    if (P.outfit !== 'kit') return _out(P, cl, g);
    const tr = cl.trim2 || '#1f8a4a';
    if (P.stripes) { ctx.save(); ctx.globalAlpha = 0.95; for (let k = -2; k <= 2; k++) cbShape(cbP.rr(k * SH * 0.4 - SH * 0.12, shY + 6, SH * 0.22, hem - shY - 14, 4), P.stripes, { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
    cbShape(() => { ctx.moveTo(-34, shY - 4); ctx.lineTo(0, shY + 40); ctx.lineTo(34, shY - 4); ctx.lineTo(42, shY + 4); ctx.lineTo(0, shY + 54); ctx.lineTo(-42, shY + 4); ctx.closePath(); }, tr, { flat: true, shade: 0, lw: 3 });
    ctx.save(); if (P.flip) ctx.scale(-1, 1);
    cbText(String(P.num ?? 10), 0, shY + 150, 92, { color: P.numC || tr, stroke: 6 }); ctx.restore();
    if (P.badgeDot !== false) cbShape(cbP.ell(-SH * 0.55, shY + 70, 16, 18), P.badgeDot || tr, { flat: true, shade: 0, lw: 3 });
  };
}
const NSK = '#c9875a';   // his skin
const NEY = { skin: NSK, male: true, ney: true, hair: { style: 'ney', color: '#1e1410' }, browC: '#1e1410', iris: '#3a2416', mouth: 'smile',
  cloth: { type: 'tunic', color: '#ffd23f', belt: false, trim: '#1f8a4a', trim2: '#1f8a4a' }, outfit: 'kit', num: 10, numC: '#1f8a4a', shorts: '#1f4fb0', boots: '#f2f2f0', key: 'ney', focus: 'ney' };
const NEY_BABY = { skin: NSK, male: true, child: true, hair: { style: 'short', color: '#1e1410' }, cloth: { type: 'tunic', color: '#f2f2ec', belt: false, trim: '#9ac8e8' }, pants: '#9ac8e8', boots: '#f2f2ec', key: 'baby', focus: 'baby' };
const NEY_KID = { skin: NSK, male: true, child: true, hair: { style: 'short', color: '#1e1410' }, cloth: { type: 'tunic', color: '#f2f2f0', belt: false, trim: '#1b1b20', trim2: '#1b1b20' }, outfit: 'kit', num: 10, numC: '#1b1b20', badgeDot: false, shorts: '#1b1b20', boots: '#1b1b20', key: 'kid', focus: 'kid' };
const NEY_SANTOS09 = { ...NEY, hair: { style: 'mohawk', color: '#1e1410' }, cloth: { type: 'tunic', color: '#f4f4f2', belt: false, trim: '#1b1b20', trim2: '#1b1b20' }, numC: '#1b1b20', badgeDot: '#1b1b20', shorts: '#f4f4f2', boots: '#1b1b20', num: 11, key: 's09' };
const NEY_BR14 = { ...NEY, hair: { style: 'ney', color: '#1e1410', tips: '#e8c86a' }, key: 'br14' };
const NEY_BARCA = { ...NEY, hair: { style: 'ney', color: '#1e1410', tips: '#e8c86a' }, cloth: { type: 'tunic', color: '#1f3f8a', belt: false, trim: '#a01e3a', trim2: '#e8c040' }, stripes: '#a01e3a', numC: '#e8c040', badgeDot: '#e8c040', num: 11, shorts: '#1f2f6a', boots: '#ff7a2a', key: 'bar' };
const NEY_PSG = { ...NEY, hair: { style: 'ney', color: '#1e1410', tips: '#f0e0a8' }, cloth: { type: 'tunic', color: '#1a2448', belt: false, trim: '#d0283a', trim2: '#d0283a' }, numC: '#ffffff', badgeDot: '#d0283a', num: 10, shorts: '#1a2448', boots: '#f4d23a', key: 'psg' };
const NEY_HILAL = { ...NEY, cloth: { type: 'tunic', color: '#1f5fd8', belt: false, trim: '#ffffff', trim2: '#ffffff' }, numC: '#ffffff', badgeDot: '#ffffff', shorts: '#1f5fd8', boots: '#ffffff', key: 'hil' };
const NEY_SANTOS = { ...NEY, cloth: { type: 'tunic', color: '#f4f4f2', belt: false, trim: '#1b1b20', trim2: '#1b1b20' }, numC: '#1b1b20', badgeDot: '#1b1b20', shorts: '#f4f4f2', boots: '#1b1b20', key: 'san' };
const NEY_RICH = { ...NEY, hair: { style: 'ney', color: '#1e1410', tips: '#f0e0a8' }, cloth: { type: 'tunic', color: '#16161c', belt: false }, outfit: 'suit', shirt: '#f4f4f0', tie: '#16161c', pants: '#16161c', boots: '#141418', shorts: undefined, key: 'rich' };
const NEY_CASUAL = { ...NEY, cloth: { type: 'tunic', color: '#1b1b20', belt: false, trim: '#3a3a44' }, outfit: undefined, pants: '#2a2f3a', shorts: undefined, boots: '#f4f4f2', key: 'cas' };
const N2 = (base, o) => P2(base, o);

const NPAI = { skin: '#c48558', hair: { style: 'short', color: '#2a1a12' }, beard: '#2a1a12', cloth: { type: 'tunic', color: '#3f6fae', belt: false, trim: '#ffffff' }, pants: '#3b3f52', boots: '#3a2a1e', hat: 'cap', hatC: '#1b1b20', key: 'npai', focus: 'npai' };
const NMAE = { skin: '#d79a6e', fem: true, hair: { style: 'long', color: '#2a1a12' }, cloth: { type: 'tunic', color: '#e0705a', belt: false, trim: '#ffffff' }, pants: '#3b3f52', boots: '#3a2a1e', key: 'nmae', focus: 'nmae' };
const DAVI = { skin: '#d9a275', male: true, child: true, hair: { style: 'short', color: '#2a1a12' }, cloth: { type: 'tunic', color: '#f4f4f2', belt: false, trim: '#1b1b20' }, pants: '#2a2f3a', boots: '#f4f4f2', key: 'davi', focus: 'davi' };
const DAVI_TEEN = { ...DAVI, child: false, cloth: { type: 'tunic', color: '#1b1b20', belt: false, trim: '#3a3a44' }, key: 'davit' };
const SCOUT = { skin: '#efc6a2', hair: { style: 'short', color: '#7a6a5a' }, cloth: { type: 'tunic', color: '#e8e0c8', belt: false, trim: '#8a7a5a' }, pants: '#5a6a80', boots: '#5a3a22', hat: 'straw', hatC: '#e8d8a0', key: 'scout', focus: 'scout' };
const RMADRID = { skin: '#f0cdb0', hair: { style: 'short', color: '#cfc9c4' }, cloth: { type: 'tunic', color: '#f4f4f2', belt: false, trim: '#7a3aa8' }, outfit: 'suit', shirt: '#ffffff', tie: '#7a3aa8', pants: '#2a2a30', boots: '#141418', key: 'rm', focus: 'rm' };
const SANTOS_DIR = { skin: '#e8b890', hair: { style: 'short', color: '#3a2a1e' }, glasses: true, cloth: { type: 'tunic', color: '#1b1b20', belt: false }, outfit: 'suit', shirt: '#f4f4f0', tie: '#f4f4f2', pants: '#1b1b20', boots: '#141418', key: 'sdir', focus: 'sdir' };
const MESSI = { skin: '#f0c9a2', hair: { style: 'short', color: '#4a3020' }, beard: '#4a3020', cloth: { type: 'tunic', color: '#1f3f8a', belt: false, trim: '#a01e3a', trim2: '#e8c040' }, outfit: 'kit', stripes: '#a01e3a', num: 10, numC: '#e8c040', badgeDot: '#e8c040', shorts: '#1f2f6a', boots: '#2a8ae0', key: 'messi' };
const SUAREZ = { skin: '#f0c9a2', hair: { style: 'messy', color: '#1b120c' }, cloth: { type: 'tunic', color: '#1f3f8a', belt: false, trim: '#a01e3a', trim2: '#e8c040' }, outfit: 'kit', stripes: '#a01e3a', num: 9, numC: '#e8c040', badgeDot: '#e8c040', shorts: '#1f2f6a', boots: '#f4f4f2', key: 'sua' };
const RIVAL = (i, col = '#1a2448', tr = '#d0283a') => ({ skin: ['#f0cdb0', '#8a5a3a', '#e2ad85', '#c98a5e'][i % 4], hair: { style: ['short', 'short', 'messy', 'curly'][i % 4], color: ['#3a2a1e', '#140c08', '#6a4a30', '#1b120c'][i % 4] }, cloth: { type: 'tunic', color: col, belt: false, trim: tr, trim2: tr }, outfit: 'kit', num: [4, 2, 5, 3][i % 4], numC: '#ffffff', badgeDot: tr, shorts: col, boots: '#f4f4f2', key: 'riv' + i });
const KEEPER_NO = { skin: '#f4d8c0', hair: { style: 'short', color: '#e0c07a' }, cloth: { type: 'tunic', color: '#3a3f48', belt: false, trim: '#a8e040', trim2: '#a8e040' }, outfit: 'kit', num: 1, numC: '#a8e040', badgeDot: '#a8e040', shorts: '#3a3f48', boots: '#a8e040', key: 'gk' };
const HAALAND = { skin: '#f6dcc6', hair: { style: 'long', color: '#e8cf8a' }, male: true, fem: false, cloth: { type: 'tunic', color: '#d4202e', belt: false, trim: '#1f3a8a', trim2: '#ffffff' }, outfit: 'kit', num: 9, numC: '#ffffff', badgeDot: '#1f3a8a', shorts: '#ffffff', boots: '#a8e040', key: 'haa', focus: 'haa' };
const CRO = (i) => ({ ...RIVAL(i, '#f4f4f2', '#d42a2a'), stripes: '#d42a2a', numC: '#1f3a8a', key: 'cro' + i });
const COLOMB = { ...RIVAL(1, '#ffd23f', '#1f3a8a'), numC: '#1f3a8a', num: 18, key: 'col' };
const ANCELOTTI = { skin: '#f0cdb0', hair: { style: 'short', color: '#e4e0da' }, cloth: { type: 'tunic', color: '#20242e', belt: false }, outfit: 'suit', shirt: '#f4f4f0', tie: '#1f3a8a', pants: '#20242e', boots: '#141418', key: 'anc', focus: 'anc' };
const SHEIKH = { skin: '#c48a5e', hair: { style: 'short', color: '#1b120c' }, beard: '#1b120c', cloth: { type: 'robe', color: '#f8f8f4', belt: false }, boots: '#8a6a4a', hat: 'kerchief', hatC: '#f4f4f0', key: 'sheikh', focus: 'sheikh' };
const QATARI = { ...SHEIKH, cloth: { type: 'robe', color: '#f4f2ee', belt: false }, hatC: '#f0ece4', key: 'qat', focus: 'qat' };
const LAWYER_N = (i) => ({ skin: ['#f0cdb0', '#e2ad85', '#c98a5e'][i % 3], hair: { style: ['short', 'bald', 'short'][i % 3], color: ['#3a2a1e', '#6a4a30', '#1b120c'][i % 3] }, glasses: i === 1, cloth: { type: 'tunic', color: ['#2a2a30', '#2b3550', '#3a3030'][i % 3], belt: false }, outfit: 'suit', tie: ['#5a6a8a', '#8a2a2a', '#2a6a4a'][i % 3], pants: '#22242c', boots: '#141418', key: 'nlaw' + i });
const FAN = (i, col = '#ffd23f') => ({ ...PEOPLE(i), cloth: { type: 'tunic', color: col, belt: false, trim: '#1f8a4a' }, key: 'fan' + i });
