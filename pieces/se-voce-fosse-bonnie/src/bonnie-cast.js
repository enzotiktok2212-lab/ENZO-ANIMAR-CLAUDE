// =====================================================================
//  SE VOCÊ FOSSE… 4 — BONNIE BLUE: the cast. Bonnie reads at once (from the user's two reference photos, redrawn in
//  the series style): long wavy BLONDE hair with lighter streaks, big round BLUE eyes, thick brows, a high-neck
//  sleeveless ROYAL-BLUE SEQUIN top that sparkles, black jeans. The crowd of her stunts: everyday clothes and blue
//  balaclavas (as in her famous selfie), always fully dressed. Nothing explicit anywhere in this piece.
// =====================================================================
const BSK = '#f4d2bc';
const BB_HAIR = { style: 'long', side: true, color: '#e8cd8a' };
const BB = { skin: BSK, fem: true, curvy: 1.25, hair: BB_HAIR, boldBrows: true, iris: '#2f9be8', lip: '#d07a7a', sequins: true, outfit: 'none',
  cloth: { type: 'top', color: '#2f63d8', trim: '#5f8ff0' }, pants: '#22242c', boots: '#141418', key: 'bb', focus: 'bb' };
const B2 = (o) => P2(BB, o);
const BB_KID = { skin: BSK, fem: true, child: true, hair: { style: 'long', side: true, color: '#f0d690' }, iris: '#2f9be8', cloth: { type: 'tunic', color: '#9fd0ff', trim: '#ffffff', belt: false }, pants: '#5a6a80', boots: '#ffffff', key: 'kid', focus: 'kid' };
const BB_TEEN = { ...BB, curvy: false, sequins: false, cloth: { type: 'tunic', color: '#2a3a6a', trim: '#ffffff', belt: false }, pants: '#3a3f4a', boots: '#1b1b20', key: 'teen', focus: 'teen' };
const BB_NHS = { ...BB, sequins: false, cloth: { type: 'tunic', color: '#1f3a6a', belt: false }, outfit: 'blazer', shirt: '#ffffff', badge: 'NHS', pants: '#1f3a6a', key: 'nhs' };
const BB_BRIDE = { ...BB, sequins: false, cloth: { type: 'dress', color: '#ffffff', trim: '#e8eef8', belt: false }, boots: '#ffffff', key: 'bride' };
const BB_HOME = { ...BB, sequins: false, cloth: { type: 'tunic', color: '#9fc4f0', belt: false, trim: '#ffffff' }, pants: '#5a6a80', key: 'home' };
const BB_JAIL = { ...BB, sequins: false, cloth: { type: 'tunic', color: '#e8772e', belt: false }, outfit: 'jumpsuit', number: 'BALI', pants: '#e8772e', boots: '#f4f4f0', key: 'jail' };
const BB_MOM = { ...BB, sequins: false, cloth: { type: 'tunic', color: '#8fc4ff', belt: false, trim: '#ffffff' }, pants: '#d8d4cc', key: 'mom' };
const BB_BELLY = { ...BB, belly: true, key: 'belly' };
const HUSB_B = { skin: '#f0c9a8', hair: { style: 'short', color: '#7a5a3a' }, cloth: { type: 'tunic', color: '#3f6f9a', belt: false, trim: '#ffffff' }, pants: '#2b2f3a', boots: '#1b1b20', key: 'husb', focus: 'husb' };
const HUSB_TEEN = { ...HUSB_B, cloth: { type: 'tunic', color: '#2a3a6a', trim: '#ffffff', belt: false }, key: 'bf' };
const MOM_B = { skin: '#f0c9a8', fem: true, hair: { style: 'bun', color: '#b8905a' }, cloth: { type: 'tunic', color: '#e08aa8', belt: false, trim: '#ffffff', apron: '#2a2a30' }, pants: '#3b4258', boots: '#3a2a1e', key: 'mom', focus: 'mom' };
// the stunt crowd: everyday tees, the blue balaclava
const TEE = ['#9aa0a8', '#2a2a30', '#f2f2ee', '#6a7050', '#bfe0d8', '#d8c8b0'];
const MASKED = (i) => ({ skin: [CB.skin.light, CB.skin.brown, CB.skin.tan, CB.skin.dark, CB.skin.light, CB.skin.tan][i % 6], hair: { style: 'short', color: '#1b120c' },
  cloth: { type: 'tunic', color: TEE[i % 6], belt: false, trim: cbTone(TEE[i % 6], -0.1) }, pants: ['#3b4a6a', '#2a2a30', '#5a5a60'][i % 3], boots: '#1b1b20', hat: 'balaclava', mshades: i % 4 === 1, key: 'm' + i });
const COP_B = (i) => ({ skin: ['#b8835a', '#8a5a3a'][i % 2], hair: { style: 'short', color: '#140c08' }, cloth: { type: 'tunic', color: '#6a6a5a', belt: '#1b1b20' }, outfit: 'uniform', pants: '#4a4a3e', boots: '#141418', hat: 'cap', hatC: '#4a4a3e', key: 'cop' + i });
const FAN = (i) => ({ ...PEOPLE(i), key: 'f' + i });

// ---- the balaclava (hat 'balaclava'): a blue knit hood over the whole head, an eye slit and a mouth hole
{
  const _hat = svHat;
  svHat = function (kind, x, y, r, P) {
    if (kind !== 'balaclava') return _hat(kind, x, y, r, P);
    const c = P.hatC || '#1f4fd8';
    ctx.save();
    cbShape(cbP.smooth([[x - r * 1.04, y + r * 0.9], [x - r * 1.1, y - r * 0.2], [x - r * 0.8, y - r * 1.0], [x, y - r * 1.18], [x + r * 0.8, y - r * 1.0], [x + r * 1.1, y - r * 0.2], [x + r * 1.04, y + r * 0.9], [x, y + r * 1.12]]), c, { bb: [y - r * 1.18, y + r * 1.1], shade: 10 });
    ctx.globalAlpha = 0.25; for (let k = 0; k < 5; k++) cbLine([[x - r * 0.8 + k * r * 0.4, y - r * 0.95], [x - r * 0.85 + k * r * 0.42, y + r * 0.9]], { w: 3, c: cbTone(c, -0.35) }); ctx.globalAlpha = 1;
    cbShape(cbP.rr(x - r * 0.72, y - r * 0.12, r * 1.44, r * 0.42, r * 0.2), P.skin || CB.skin.tan, { flat: true, shade: 0, lw: 4 });   // the eye slit
    if (P.mshades) cbShape(cbP.rr(x - r * 0.7, y - r * 0.1, r * 1.4, r * 0.34, r * 0.14), '#141418', { flat: true, shade: 0, lw: 3 });
    else for (const sd of [-1, 1]) { cbShape(cbP.ell(x + sd * r * 0.32, y + r * 0.09, r * 0.1, r * 0.12), '#2a1c14', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.ell(x + sd * r * 0.29, y + r * 0.05, r * 0.035, r * 0.035), '#ffffff', { flat: true, shade: 0, lw: 0 }); }
    cbShape(cbP.ell(x, y + r * 0.62, r * 0.17, r * 0.12), '#3a1a1a', { flat: true, shade: 0, lw: 3 });   // the mouth hole
    ctx.restore();
  };
}
// ---- the sequin top: sparkling dots over the torso; a pregnancy belly (P.belly)
{
  const _out = epOutfit;
  epOutfit = function (P, cl, g) {
    _out(P, cl, g);
    const { shY, SH, hipY } = g;
    if (P.sequins) { ctx.save(); const R = RNG('seq'); for (let i = 0; i < 46; i++) { const x = R.r(-SH + 12, SH - 12), y = R.r(shY - 10, hipY - 30), tw = 0.35 + 0.65 * Math.abs(Math.sin(TT * 5 + i * 1.7));
      ctx.globalAlpha = tw; ctx.fillStyle = i % 3 ? '#a8d0ff' : '#ffffff'; ctx.beginPath(); ctx.arc(x, y, 3.2 + (i % 3), 0, TAU); ctx.fill(); }
      ctx.globalAlpha = 1; for (let k = 0; k < 3; k++) { const a = mod(TT * 0.9 + k / 3, 1); if (a < 0.18) cbSparkle(-SH * 0.5 + k * SH * 0.5, shY + 40 + k * 50, 14 * Math.sin(a / 0.18 * Math.PI)); } ctx.restore(); }
    if (P.belly) cbShape(cbP.ell(SH * 0.15, hipY - 90, SH * 0.95, 95), cl.color, { bb: [hipY - 185, hipY], shade: 10 });
  };
}

// ---- energy lists for src/n3-energy.js: [word, strength 1..3]
const BONNIE_HITS = {
  hook: [['vida', 2], ['Bonnie', 3], ['Blue', 2]], h1057: [['mil', 3], ['homens', 2], ['dia', 3]], hbali: [['presa', 3], ['Bali', 2]], hmilhao: [['milhão', 3], ['mês', 2]],
  hdesafio: [['desafios', 2], ['mudou', 3], ['sempre', 2]], nasce: [['nasce', 2], ['Inglaterra', 3]], tia: [['Tia', 3]], normal: [['normal', 2], ['Escola', 2], ['Namorado', 3]],
  nhs: [['dezoito', 2], ['NHS', 3], ['cinco', 2]], casa: [['Casa', 3], ['Austrália', 3]], salario: [['nunca', 3], ['rica', 2]], conta: [['noite', 2], ['conta', 3]],
  onlyfans: [['OnlyFans', 3], ['Bonnie', 3]], segredo: [['segredo', 2], ['bonita', 2], ['polêmica', 3]], regra: [['simples', 2], ['absurdo', 3], ['odeia', 3]],
  schoolies: [['Schoolies', 3], ['dezoito', 2]], explode: [['explode', 3], ['petição', 2], ['visto', 3]], fiji: [['Fiji', 2], ['expulsa', 3]],
  nome: [['Resultado', 2], ['nome', 3]], aquecimento: [['aquecimento', 3]], londres: [['Janeiro', 2], ['Londres', 3]], vagas: [['vagas', 2], ['internet', 2]],
  fila: [['fila', 3], ['Doze', 2], ['conta', 2]], lembra: [['Lembra', 2], ['aqui', 2], ['Mil', 3]], prova: [['prova', 2], ['desmente', 2], ['explode', 3]],
  parar: [['parar', 3]], zoo: [['zoológico', 3], ['vidro', 2], ['quatro', 2], ['dois', 3]], banida: [['chega', 2], ['bane', 3], ['sempre', 3]], site: [['site', 2]],
  filme: [['Channel', 2], ['filme', 3], ['acaba', 3]], van: [['van', 3], ['calouros', 2], ['proíbem', 3], ['cancelam', 2], ['lucra', 3]],
  bali: [['Bali', 3], ['erro', 3]], cadeia: [['cadeia', 3], ['polícia', 2], ['quinze', 3]], multa: [['final', 2], ['doze', 3], ['trinta', 3]],
  ultimo: [['último', 2], ['desafio', 3]], quatrocentos: [['Quatrocentos', 3], ['proteção', 2], ['Engravidar', 3]], barriga: [['barriga', 2], ['silicone', 3], ['atenção', 2]],
  hospital: [['agosto', 2], ['William', 3], ['bebê', 3], ['sempre', 3]], pai: [['pai', 3], ['sabe', 2]], menina: [['menina', 2], ['escritório', 2]], fim: [['mãe', 2], ['milionária', 3], ['desafio', 3]],
};
const BONNIE_NO_ENTRY = { hook: 1, h1057: 1, hbali: 1, hmilhao: 1, hdesafio: 1, nasce: 1, londres: 1, schoolies: 1, fiji: 1, bali: 1, lembra: 1, zoo: 1 };
