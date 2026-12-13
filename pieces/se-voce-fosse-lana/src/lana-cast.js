// =====================================================================
//  SE VOCÊ FOSSE… 2 — LANA RHOADES: the cast. Lana reads at once: long dark-brown hair parted in the middle, thick dark
//  brows, big brown eyes, full lips, gold hoops, a PINK top with light jeans and the gold «LANA» nameplate necklace.
// =====================================================================
const LSK = '#f3cdb0';
const LANA = { skin: LSK, fem: true, curvy: 1.6, hair: { style: 'long', side: true, color: '#3a2216' }, cloth: { type: 'top', color: '#ff4f9a', trim: '#e0307c' }, pants: '#8fb4dc', boots: '#ffffff',
  boldBrows: true, iris: '#5a3420', lip: '#c9606e', hoops: true, necklace: 'LANA', key: 'lana', focus: 'lana' };
const LANA_KID = { skin: LSK, fem: true, child: true, hair: { style: 'long', side: true, color: '#4a2c1a' }, cloth: { type: 'dress', color: '#f7a8c8', trim: '#ffffff', belt: false }, boots: '#ffffff', boldBrows: true, iris: '#5a3420', key: 'kid', focus: 'kid' };
const LANA_TEEN = { ...LANA, curvy: false, hoops: false, necklace: null, cloth: { type: 'tunic', color: '#2b2f3a', trim: '#4a5060', belt: false, hood: '#22252e' }, pants: '#2a2d36', boots: '#1b1b20', key: 'teen', focus: 'teen' };
const LANA_JAIL = { ...LANA_TEEN, cloth: { type: 'tunic', color: '#e8772e', trim: '#c85a1a', belt: false }, pants: '#e8772e', boots: '#f4f4f0', key: 'jail' };
const LANA_WAIT = { ...LANA, necklace: null, hoops: false, cloth: { type: 'tunic', color: '#2a2d36', belt: false, trim: '#ffffff', apron: '#ffffff' }, pants: '#2a2d36', boots: '#1b1b20', key: 'wait' };
const LANA_GYM = { ...LANA_KID, child: false, curvy: false, fem: true, cloth: { type: 'top', color: '#7a3fd0', trim: '#ffd23f' }, pants: '#7a3fd0', boots: '#ffffff', key: 'gym', focus: 'gym' };
const LANA_CHEER = { ...LANA_GYM, cloth: { type: 'dress', color: '#e0303a', trim: '#ffffff', belt: false }, key: 'cheer' };
const LANA_STAR = { ...LANA, cloth: { type: 'dress', color: '#ff2f86', trim: '#ffd1e6', belt: false }, boots: '#ff2f86', key: 'star' };
const LANA_MOM = { ...LANA, cloth: { type: 'tunic', color: '#ffb6d3', belt: false, trim: '#ffffff' }, pants: '#d8d4cc', key: 'lmom' };
const LANA_BOSS = { ...LANA, cloth: { type: 'tunic', color: '#1f1f26', belt: false, trim: '#ff4f9a' }, pants: '#1f1f26', boots: '#1b1b20', key: 'lboss' };
const LANA_AI = { ...LANA, tint: ['#5fd8ff', 0.35], key: 'ai', focus: 'ai' };   // the AI twin: 19 again, a cyan tint
const MOM_L = { skin: '#f0c9a8', fem: true, hair: { style: 'bun', color: '#6a4a30' }, cloth: { type: 'tunic', color: '#6f8fb0', belt: false, trim: '#ffffff' }, pants: '#3b4258', boots: '#3a2a1e', key: 'mom', focus: 'mom' };
const SIS = { skin: '#f0c9a8', fem: true, child: true, hair: { style: 'curly', color: '#c48a3a' }, cloth: { type: 'dress', color: '#ffd23f', trim: '#ffffff', belt: false }, boots: '#ffffff', key: 'sis', focus: 'sis' };
const GANG = (i) => ({ skin: ['#c98a5e', '#f0c9a8', '#7a4a30', '#e2ad85'][i % 4], hair: { style: ['short', 'messy', 'short', 'curly'][i % 4], color: '#1b120c' }, cloth: { type: 'tunic', color: ['#1f2230', '#30222a', '#22302a', '#2a2a2a'][i % 4], belt: false, trim: '#e0403a', hood: ['#2a2e40', '#40303a', '#304038', '#3a3a3a'][i % 4] }, pants: '#22242c', boots: '#f2f2f0', hat: i === 1 ? 'cap' : null, hatC: '#e0403a', key: 'g' + i });
const AGENT = { skin: '#eec9a8', hair: { style: 'short', color: '#2a1a12' }, cloth: { type: 'tunic', color: '#23262f', belt: false, trim: '#c8a03a' }, pants: '#23262f', boots: '#141418', specs: 'thin', key: 'agent', focus: 'agent' };
const JOHNNY = { skin: '#eab48c', hair: { style: 'bald', color: '#3a2418' }, beard: '#3a2418', cloth: { type: 'tunic', color: '#f4f4f2', belt: false, trim: '#2a6ab8' }, pants: '#2b3a5a', boots: '#1b1b20', curvy: false, key: 'johnny', focus: 'johnny' };
const DOC = { skin: '#c98a5e', hair: { style: 'short', color: '#1b1512' }, cloth: { type: 'tunic', color: '#ffffff', belt: false, trim: '#5fb0d8' }, pants: '#5fb0d8', boots: '#f4f4f0', specs: 'thin', key: 'doc', focus: 'doc' };
const MIKE = { skin: '#f0c9a8', hair: { style: 'short', color: '#6a4a30' }, beard: '#6a4a30', cloth: { type: 'tunic', color: '#2a2d36', belt: false, trim: '#ffffff' }, pants: '#2a2d36', boots: '#f4f4f0', hat: 'cap', hatC: '#1b1b20', key: 'mike', focus: 'mike' };
const LOGAN = { skin: '#f3cfb0', hair: { style: 'short', color: '#e8c87a' }, cloth: { type: 'tunic', color: '#4a8fe0', belt: false, trim: '#ffffff' }, pants: '#2b2f3a', boots: '#f4f4f0', key: 'logan', focus: 'logan' };
const HOOPER = { skin: '#6a4028', hair: { style: 'short', color: '#140c08' }, cloth: { type: 'tunic', color: '#7a3fd0', belt: false, trim: '#ffd23f' }, pants: '#7a3fd0', boots: '#f4f4f0', key: 'hooper' };
const BUYER = (i) => ({ ...PEOPLE(i), arms: ['up', 'point'], key: 'b' + i });
const CROWD = (i) => ({ ...PEOPLE(i + 2), key: 'c' + i });

// ---- energy lists for src/n3-energy.js: [word, strength 1..3, nth occurrence inside the action]
const LANA_HITS = {
  hook: [['vida', 2], ['fosse', 1], ['Lana', 3], ['Rhoades', 2]], nasce: [['nasce', 2], ['seis', 3]], chicago: [['Chicago', 3], ['Unidos', 2]], amara: [['Amara', 2], ['Maple', 3]],
  mae: [['sozinha', 3]], irma: [['atenção', 2], ['irmã', 3]], invisivel: [['invisível', 3]], ginastica: [['vista', 2], ['ginástica', 3]], torcida: [['líder', 2], ['torcida', 3]],
  gangue: [['dezesseis', 2], ['gangue', 3]], presa: [['ano', 2], ['presa', 3], ['juvenil', 2]], grades: [['Dezesseis', 2], ['grades', 3]], garconete: [['garçonete', 2], ['contas', 2]],
  mais: [['mais', 2], ['Muito', 3]], losangeles: [['dezenove', 2], ['Angeles', 3]], industria: [['entra', 2], ['adulta', 3]], novonome: [['Lana', 3], ['Rhoades', 2]],
  rapido: [['rápido', 2], ['demais', 3]], estudio: [['famoso', 2], ['mundo', 3]], johnny: [['careca', 3], ['Johnny', 3], ['Sins', 2]], penthouse: [['Penthouse', 3], ['mês', 2]],
  premio: [['prêmio', 3], ['revelação', 2]], bastidores: [['câmeras', 2], ['história', 3]], agente: [['agente', 2], ['tudo', 3]], medico: [['médico', 2], ['folgar', 3]],
  pesadas: [['empurra', 3], ['pesadas', 2]], desmorona: [['sim', 2], ['desmoronando', 3]], oitomeses: [['oito', 3], ['meses', 2]], filmes: [['duzentos', 3], ['filmes', 2]],
  sai: [['sai', 3], ['vez', 3]], cruel: [['cruel', 3]], buscada: [['buscada', 3], ['mundo', 2]], miak: [['Mia', 3], ['Khalifa', 2]], denovo: [['novo', 2], ['novo', 3, 1]],
  quanto: [['quanto', 2], ['isso', 2]], nada: [['Nada', 3]], dozemil: [['doze', 3], ['mil', 2]], centavo: [['nunca', 2], ['centavo', 3]], direitos: [['seus', 2], ['apagar', 3]],
  logan: [['Logan', 3], ['amigo', 2]], apaixonam: [['apaixonam', 3], ['milhões', 2]], podcast: [['podcast', 3]], termino: [['termina', 3], ['vídeo', 2]],
  catorze: [['catorze', 3], ['dólares', 2]], balanca: [['Mais', 3], ['inteira', 2]], milo: [['filho', 3], ['Milo', 2]], pai: [['basquete', 2], ['aparecer', 3]],
  sozinha: [['sozinha', 3]], igual: [['Igualzinho', 2], ['mãe', 3]], escandalo: [['escândalo', 3]], nft: [['NFTs', 2], ['milhão', 3], ['meio', 2]], abandonado: [['abandonado', 3]],
  compradores: [['acusam', 3], ['dinheiro', 2]], twitter: [['nega', 2], ['Twitter', 3]], proibida: [['espera', 2], ['proibida', 3]], logovoce: [['Logo', 2], ['você', 3]],
  celibato: [['buscada', 2], ['celibato', 3]], implora: [['implorando', 2], ['quatrocentos', 3]], diretora: [['diretora', 2], ['OnlyFans', 3]], estranha: [['trinta', 2], ['estranha', 3]],
  ia: [['cópia', 2], ['artificial', 3]], virtual: [['virtual', 2], ['dezenove', 3]], conversa: [['fãs', 2], ['dia', 3]], milhao: [['milhão', 3], ['falar', 2]],
  menina: [['invisível', 2], ['inteira', 3]], fim: [['trinta', 2], ['dezenove', 3]],
};
const LANA_NO_ENTRY = { hook: 1, chicago: 1, losangeles: 1, buscada: 1, miak: 1, nada: 1, nft: 1, ia: 1, fim: 1, oitomeses: 1, dozemil: 1, direitos: 1, catorze: 1 };
