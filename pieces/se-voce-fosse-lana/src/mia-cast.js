// =====================================================================
//  SE VOCÊ FOSSE… 1 — the cast, her glasses, the film set and the energy lists (hit words) of the Mia piece.
//  Characters are svHuman (src/s5-body.js) in modern clothes: a tunic with no belt reads as a shirt / top.
// =====================================================================
const MSK = '#e8b38b';   // her skin
const MIA = { skin: MSK, fem: true, curvy: true, hair: { style: 'long', side: true, color: '#24160f' }, cloth: { type: 'top', color: '#2f78d6', trim: '#1f5fb0' }, shorts: '#9a9ea6', boots: '#f6f4ef', specs: true, boldBrows: true, iris: '#5a3a22', lip: '#b8616a', key: 'mia', focus: 'mia' };
const MIA_HOOD = { ...MIA };
const MIA_KID = { skin: MSK, fem: true, child: true, hair: { style: 'long', side: true, color: '#24160f' }, cloth: { type: 'dress', color: '#2f4f8a', trim: '#ffffff', belt: false }, boots: '#2b2b30', boldBrows: true, key: 'kid', focus: 'kid' };
const MIA_TEEN = { ...MIA, cloth: { type: 'top', color: '#2f78d6', trim: '#1f5fb0' }, key: 'teen' };
const MIA_RED = { ...MIA, key: 'miar' };
const MIA_WORK = { ...MIA, key: 'miaw' };
const PAI_M = { skin: '#d9a072', hair: { style: 'short', color: '#1f1612' }, beard: '#1f1612', cloth: { type: 'tunic', color: '#5d7ea6', belt: '#3a2a1e', trim: false }, pants: '#3a3f52', boots: '#3a2a1e', key: 'dad', focus: 'dad' };
const MAE_M = { skin: '#e2ad85', hair: { style: 'bun', color: '#1f1612' }, cloth: { type: 'dress', color: '#b5524f', trim: '#e8c14a', belt: false }, key: 'mom', focus: 'mom' };
const HUSB = { skin: '#f0c7a4', hair: { style: 'short', color: '#5a3a26' }, cloth: { type: 'tunic', color: '#26324a', belt: false, trim: '#ffffff' }, pants: '#26324a', boots: '#1b1b20', key: 'hus', focus: 'hus' };
const CHEF = { skin: '#f3cfb0', hair: { style: 'short', color: '#e0b04a' }, beard: '#e0b04a', cloth: { type: 'tunic', color: '#f7f7f2', belt: false, trim: '#d0d6dc' }, pants: '#2b2f3a', boots: '#1b1b20', chefHat: true, key: 'chef', focus: 'chef' };
const BOSS = { skin: '#eec9a8', hair: { style: 'short', color: '#cfc9c4' }, cloth: { type: 'tunic', color: '#2d3a52', belt: false, trim: '#b8322c' }, pants: '#2d3a52', boots: '#1b1b20', specs: 'thin', key: 'boss', focus: 'boss' };
const TEACH = { skin: '#efc7a5', hair: { style: 'bun', color: '#5a3b2a' }, cloth: { type: 'dress', color: '#5f8a73', trim: '#ffffff', belt: false }, specs: 'thin', key: 'tea' };
const HOST = { skin: '#f0c9a8', hair: { style: 'short', color: '#cfc9c4' }, cloth: { type: 'tunic', color: '#1f2638', belt: false, trim: '#c4302a' }, pants: '#1f2638', boots: '#1b1b20', key: 'host', focus: 'host' };
const EXEC = (i) => ({ skin: ['#f0c9a8', '#c98a5e'][i % 2], hair: { style: 'short', color: ['#3a2a20', '#1b1512'][i % 2] }, cloth: { type: 'tunic', color: ['#22283a', '#3a2228'][i % 2], belt: false, trim: '#c4302a' }, pants: '#22283a', boots: '#1b1b20', key: 'ex' + i });
const KIDS_M = (i) => ({ child: true, skin: [CB.skin.light, CB.skin.brown, CB.skin.dark, CB.skin.tan][i % 4], hair: { style: ['messy', 'curly', 'short', 'bun'][i % 4], color: [CB.hair.blond, CB.hair.black, CB.hair.black, CB.hair.auburn][i % 4] },
  cloth: { type: i % 4 === 3 ? 'dress' : 'tunic', color: ['#5bc0ff', '#9be37a', '#ffb02e', '#ff9fb5'][i % 4], belt: false, trim: '#ffffff' }, pants: '#3b4a6a', key: 'k' + i });
const PEOPLE = (i) => ({ skin: [CB.skin.light, CB.skin.brown, CB.skin.tan, CB.skin.dark, CB.skin.light][i % 5], hair: { style: ['short', 'long', 'curly', 'bun', 'messy'][i % 5], color: [CB.hair.brown, CB.hair.black, CB.hair.black, CB.hair.grey, CB.hair.auburn][i % 5] },
  cloth: { type: i % 2 ? 'dress' : 'tunic', color: ['#4f7fc2', '#c4553a', '#3f8f5a', '#8a5aa8', '#e0a42a'][i % 5], belt: false, trim: '#ffffff' }, pants: '#3b3f52', key: 'pp' + i });
// the film crew of the hook: five people all in one dark brown
const CREW = (i) => ({ skin: ['#5e3c2a', '#563726', '#62402c', '#5a3a28', '#5e3d2b'][i], hair: { style: ['short', 'curly', 'bun', 'short', 'messy'][i], color: '#1b120c' },
  cloth: { type: i === 2 ? 'dress' : 'tunic', color: ['#22252c', '#f2f2f0', '#c4302a', '#3f6fae', '#2f6b4a'][i], belt: false, trim: ['#3a3f48', '#d0d4da', '#8a1f1a', '#2a4f86', '#1f4a32'][i] },
  pants: ['#3a4a6a', '#2b2b30', '#2b2b30', '#4a5a7a', '#2b2b30'][i], boots: ['#f2f2f0', '#1b1b20', '#1b1b20', '#f2f2f0', '#7a4a2a'][i], hat: i === 0 ? 'cap' : null, hatC: '#c4302a', key: 'crew' + i });
const P2 = (base, o = {}) => ({ ...base, ...o, cloth: { ...base.cloth, ...(o.cloth || {}) } });

// her trademark: thick black rectangular frames (drawn inside the head's transform, after the face)
function miaSpecs(x, y, r, P) {
  const look = (P.look || 0) * r * 0.08, ey = y + r * 0.08, ex = r * 0.37, thin = P.specs === 'thin';
  const w = r * (thin ? 0.46 : 0.58), h = r * (thin ? 0.38 : 0.46), lw = thin ? 3.5 : Math.max(4, r * 0.085);
  ctx.save();
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look;
    ctx.beginPath(); ctx.roundRect(cx - w / 2, ey - h / 2, w, h, r * 0.1);
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
    ctx.lineWidth = lw + 2.5; ctx.strokeStyle = CB.line; ctx.stroke();
    ctx.lineWidth = lw; ctx.strokeStyle = thin ? '#8a6a4a' : '#121212'; ctx.stroke();
    if (!thin) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - w * 0.28, ey - h * 0.26); ctx.lineTo(cx - w * 0.05, ey - h * 0.26); ctx.stroke(); ctx.restore(); }
  }
  cbLine([[x - ex + w / 2 + look, ey - h * 0.15], [x + ex - w / 2 + look, ey - h * 0.15]], { w: thin ? 3.5 : lw * 0.8, c: thin ? '#8a6a4a' : '#121212' });
  for (const sx of [-1, 1]) cbLine([[x + sx * (ex + w / 2) + look, ey - h * 0.2], [x + sx * r * 0.97, ey - h * 0.32]], { w: thin ? 3.5 : lw * 0.8, c: thin ? '#8a6a4a' : '#121212' });
  ctx.restore();
}
function chefToque(x, y, r) {
  ctx.save(); ctx.translate(x, y - r * 0.82);
  cbShape(cbP.multi(cbP.ell(-r * 0.42, -r * 0.55, r * 0.42, r * 0.38), cbP.ell(r * 0.05, -r * 0.75, r * 0.5, r * 0.45), cbP.ell(r * 0.48, -r * 0.5, r * 0.4, r * 0.36)), '#ffffff', { bb: [-r * 1.2, 0], shade: 8, outer: true });
  cbShape(cbP.rr(-r * 0.78, -r * 0.28, r * 1.56, r * 0.42, 10), '#f4f4f0', { bb: [-r * 0.3, r * 0.14], shade: 5 });
  ctx.restore();
}
// MIA characters always need specs:true; the body hook reads P.specs. (svHuman passes P through to svHat)

// ---- the energy lists for src/n3-energy.js: [word, strength 1..3, nth occurrence inside the action]
const MIA_HITS = {
  hook: [['vida', 2], ['fosse', 1], ['Mia', 3], ['Khalifa', 2]], nasce: [['nasce', 2], ['1993', 3]], beirute: [['Beirute', 3], ['Líbano', 1]], chama: [['Sarah', 2], ['Chamoun', 3]],
  familia: [['católica', 2], ['conservadora', 3]], escola: [['francês', 2]], medo: [['medo', 2], ['conflito', 3], ['sul', 2]],
  partida: [['sete', 2], ['larga', 2], ['tudo', 3]], viagem: [['Estados', 2], ['Maryland', 3]], idioma: [['idioma', 2]], nova: [['nova', 2], ['estrangeira', 3]],
  casamento: [['18', 2], ['casa', 3]], texas: [['Texas', 2], ['História', 2]], garconete: [['contas', 1], ['garçonete', 2], ['bar', 3]], errada: [['errada', 3]],
  miami: [['21', 2], ['Miami', 3]], oferta: [['oferece', 2], ['adulta', 3]], aceita: [['aceita', 3]], nomeia: [['Mia', 2], ['cachorra', 2], ['Khalifa', 2], ['rapper', 3]],
  erro: [['erro', 3], ['ninguém', 2]], buscado: [['dois', 2], ['buscado', 3]], video: [['vídeo', 2], ['tudo', 3]], veu: [['véu', 3]], revolta: [['Líbano', 2], ['revoltada', 3]],
  ameacas: [['extremista', 2], ['ameaças', 3]], afasta: [['afasta', 3], ['público', 2]], seguranca: [['medo', 2], ['segurança', 3]], sai: [['três', 2], ['sai', 3]],
  total: [['12', 3]], seguem: [['seguindo', 3]], sites: [['milhões', 3], ['nada', 3]], escritorio: [['22', 2], ['advocacia', 2], ['contadora', 2]], colegas: [['reconhecem', 3], ['constrangedor', 2]],
  divorcio: [['divorcia', 3]], esportes: [['espera', 2], ['comentarista', 3]], chef: [['noiva', 3], ['chef', 2]], entrevista: [['entrevista', 2], ['verdade', 3]],
  verdade: [['nova', 2], ['presa', 3], ['pertence', 3]], peticao: [['milhão', 3], ['apagar', 3]], terra: [['pior', 3]], explosao: [['explosão', 3], ['Beirute', 2]],
  oculos: [['óculos', 3], ['Cruz', 2]], ofertas: [['cem', 3]], doa: [['cai', 2], ['doa', 3], ['bolso', 2]], separa: [['separa', 3]], opiniao: [['opinião', 2], ['conflito', 2]],
  contratos: [['empresas', 2], ['rompem', 3]], falam: [['todo', 2]], joias: [['segue', 3], ['joias', 2]], paris: [['33', 2], ['desfila', 3], ['Paris', 3]],
  menina: [['fugiu', 2], ['três', 2], ['inteira', 3]], fim: [['sozinha', 2], ['nome', 3]],
};
const MIA_NO_ENTRY = { hook: 1, beirute: 1, viagem: 1, buscado: 1, sites: 1, explosao: 1, fim: 1 };   // these stage their own arrivals (maps, screens)

