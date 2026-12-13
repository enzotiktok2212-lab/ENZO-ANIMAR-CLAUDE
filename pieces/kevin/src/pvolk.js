// PATRICK — reparto propio (nadie se parece al vídeo de referencia).
// Huss (yo, 11): pelo negro rizado, camiseta naranja con «HUSS» en el pecho, vaqueros, zapatillas blancas con suela verde, tiritas en las rodillas no: pecas.
// Todos los demás llevan una pegatina blanca «PATRICK» en el pecho (en esta ciudad todos se llaman así).
// Mama: melena castaña larga, blusa rosa, falda azul. Papa: barba corta, gafas, polo gris con cuello azul, delantal de barbacoa.
// Frau Lindner (profe): moño gris, gafas, rebeca morada. Oma Grete: moño blanco, gafas redondas, rebeca lila con broche.
// Herr Bauer (el del patinete): gorra plana, chaleco de cuadros. Frau Kowalski (la de la cena): pelo rojo, delantal de flores.
// Der Rufer: chaval con gorra verde y sudadera verde. Policías (de gcast) con gorra; el jefe con bigote y megáfono.
import { THREE, mat, box, cyl, sphere, textPlane } from './engine.js';
import { mk, hairS, glasses, mustache, cap } from './props.js';
import { FONT } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const fin = o => { o.root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
// pegatina «PATRICK» (o lo que sea) en el pecho; o.props.tag
const TAGC = new Map();
function tagPlane(text, bg = '#ffffff', ink = '#d8202a') { const k = text + bg + ink; if (!TAGC.has(k)) TAGC.set(k, textPlane(1.5, .58, 300, 116, (c, w, h) => { c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, w, h, 18); c.fill(); c.fillStyle = ink; c.fillRect(0, 0, w, 26); c.fillStyle = '#ffffff'; c.font = `700 18px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HALLO, ICH BIN', w / 2, 14);
  c.fillStyle = '#1a1a2a'; c.font = `700 ${text.length > 6 ? 54 : 62}px ${FONT}`; c.fillText(text, w / 2, 74); }));
  const p = TAGC.get(k).clone(); p.userData.noOutline = true; return p; }
export function nameTag(o, text = 'PATRICK') { const p = tagPlane(text); p.position.set(.42, 1.42, .6); p.rotation.z = -.06; o.spine.add(p); o.props.tag = p; return o; }
// letras grandes en la camiseta (Huss)
function shirtText(o, text, col = '#ffffff') { const p = textPlane(1.8, .7, 360, 140, (c, w, h) => { c.fillStyle = col; c.strokeStyle = '#1a1a2a'; c.lineWidth = 10; c.font = `700 104px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText(text, w / 2, h / 2 + 6); c.fillText(text, w / 2, h / 2 + 6); });
  p.position.set(0, 1.2, .6); p.userData.noOutline = true; o.spine.add(p); return p; }
const tee = col => sp => { box(2.1, 2.06, 1.12, mat(col, { roughness: .8 }), .14, sp, 0, 1.02, 0); box(.9, .22, .1, mat(col * 0 + 0xffffff, { roughness: .8 }), .05, sp, 0, 2.0, .52); };
const polo = (col, kragen) => sp => { box(2.1, 2.06, 1.12, mat(col, { roughness: .8 }), .14, sp, 0, 1.02, 0); for (const s of [-1, 1]) { const c = box(.6, .24, .5, mat(kragen), .08, sp, s * .42, 2.02, .4); c.rotation.z = s * .45; } for (let k = 0; k < 2; k++) sphere(.06, mat(0xffffff), sp, 0, 1.6 + k * .2, .58, 6, 4); };
const cardigan = (col, inner) => sp => { box(2.1, 2.06, 1.12, mat(inner, { roughness: .8 }), .14, sp, 0, 1.02, 0); const j = mat(col, { roughness: .95 }); for (const s of [-1, 1]) box(.72, 2.04, 1.16, j, .12, sp, s * .68, 1.02, 0); box(2.12, 2.04, .5, j, .12, sp, 0, 1.02, -.34); for (let k = 0; k < 4; k++) sphere(.07, mat(0xf4e8c8), sp, .34, .4 + k * .45, .6, 6, 4); };
const apron = (col, base, flowers) => sp => { box(2.1, 2.06, 1.12, mat(base, { roughness: .8 }), .14, sp, 0, 1.02, 0); box(1.5, 1.9, .08, mat(col, { roughness: .8 }), .03, sp, 0, .9, .58); if (flowers) for (let k = 0; k < 7; k++) sphere(.1, mat([0xffd23f, 0xffffff, 0xd8202a][k % 3]), sp, -.5 + (k % 3) * .5, .3 + Math.floor(k / 3) * .55, .64, 6, 4); };
const karoWeste = (a, b, shirt) => sp => { box(2.1, 2.06, 1.12, mat(shirt, { roughness: .8 }), .14, sp, 0, 1.02, 0); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) box(.64, .32, 1.16, mat((i + (s > 0)) % 2 ? a : b, { roughness: .9 }), 0, sp, s * .66, .2 + i * .33, 0); };
const flatCap = col => o => { const g = new THREE.Group(); g.position.set(0, 1.18, 0); o.head.add(g); const c = sphere(.86, mat(col, { roughness: .95 }), g, 0, 0, -.05, 16, 8); c.scale.set(1.04, .42, 1.1); const v = box(1.3, .1, .7, mat(col, { roughness: .95 }), .05, g, 0, -.05, .75); v.rotation.x = .2; };
const brosche = o => { sphere(.12, mat(0xd8b040, { metalness: .8, roughness: .3 }), o.spine, -.5, 1.7, .62, 8, 6); };
const ohrringe = col => o => { for (const s of [-1, 1]) sphere(.1, mat(col, { metalness: .8, roughness: .3 }), o.head, s * .72, .15, .05, 8, 6); };

export function makeHuss(scene) { const o = fin(mk(scene, S({ seed: 9901, scale: .78, skin: 0xd8a07a, shirt: 0xff7a1a, shirt2: 0xd8a07a, cuffs: 0xd8a07a, pants: 0x3a5a9a, shoes: 0xf4f4f4, sole: 0x2ab86a, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'curly'), sleeveShort: true,
  torsoDetail: tee(0xff7a1a), face: { iris: '#3a2410', browColor: '#1a120c', blush: .35, freckles: 1 } })));
  o.props.huss = shirtText(o, 'HUSS'); o.props.pat = shirtText(o, 'PATRICK'); o.props.pat.scale.set(.9, .9, 1); o.props.pat.visible = false; return o; }
export function makeMama(scene) { return nameTag(fin(mk(scene, S({ seed: 9902, scale: .9, skin: 0xd8a07a, shirt: 0xff8ac0, shirt2: 0xff8ac0, cuffs: 0xff8ac0, pants: 0x2a4a8a, skirt: 0x2a4a8a, shoes: 0xd8202a, hair: 0x4a2a14, hairBuild: hairS(0x4a2a14, 'long'),
  torsoDetail: tee(0xff8ac0), face: { iris: '#3a2410', browColor: '#3a2010', blush: .5, lashes: 1 } }), [ohrringe(0xd8b040)]))); }
export function makePapa(scene) { return nameTag(fin(mk(scene, S({ seed: 9903, scale: 1.0, skin: 0xd8a07a, shirt: 0x8a8e96, shirt2: 0x8a8e96, cuffs: 0x2a4a8a, pants: 0x3a3a48, shoes: 0x6a4a30, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'fringe'),
  torsoDetail: sp => { polo(0x8a8e96, 0x2a4a8a)(sp); box(1.5, 1.6, .08, mat(0x1a2a4a, { roughness: .8 }), .03, sp, 0, .8, .58); }, face: { iris: '#3a2410', browColor: '#1a120c', blush: .25 } }), [o => glasses(o.head), o => { box(1.2, .45, .4, mat(0x1a120c, { roughness: .95 }), .2, o.head, 0, -.62, .5); }]))); }
export function makeLehrerin(scene) { return nameTag(fin(mk(scene, S({ seed: 9904, scale: .95, skin: 0xf4cfb6, shirt: 0x7a3ab8, shirt2: 0x7a3ab8, cuffs: 0x7a3ab8, pants: 0x3a3a48, skirt: 0x3a3a48, shoes: 0x2a1a1a, hair: 0xa8a8a8, hairBuild: hairS(0xa8a8a8, 'bun'),
  torsoDetail: cardigan(0x7a3ab8, 0xf4f0e4), face: { iris: '#3a6a8a', browColor: '#8a8a8a', blush: .35 } }), [o => glasses(o.head)]))); }
export function makeOma(scene) { return nameTag(fin(mk(scene, S({ seed: 9905, scale: .82, skin: 0xf4cfb6, shirt: 0xb89ad8, shirt2: 0xb89ad8, cuffs: 0xb89ad8, pants: 0x5a5a6a, skirt: 0x5a5a6a, shoes: 0x3a2a2a, hair: 0xf4f4f4, hairBuild: hairS(0xf4f4f4, 'bun'),
  torsoDetail: cardigan(0xb89ad8, 0xffffff), face: { iris: '#4a7a9a', browColor: '#d8d8d8', blush: .55, bags: .2 } }), [o => glasses(o.head), brosche]))); }
export function makeBauer(scene) { return nameTag(fin(mk(scene, S({ seed: 9906, scale: 1.0, skin: 0xeab08a, shirt: 0xf4f0e4, shirt2: 0xf4f0e4, cuffs: 0xf4f0e4, pants: 0x4a3a2a, shoes: 0x3a2a1a, hair: 0x8a5a2a, hairBuild: hairS(0x8a5a2a, 'bald'),
  torsoDetail: karoWeste(0x8a2a1a, 0xc8a050, 0xf4f0e4), face: { iris: '#4a3a1a', browColor: '#6a4a2a', blush: .4 } }), [flatCap(0x5a4a3a), o => mustache(o.head, 0x8a5a2a)]))); }
export function makeKowalski(scene) { return nameTag(fin(mk(scene, S({ seed: 9907, scale: .92, skin: 0xf6d2b4, shirt: 0x2aa0a0, shirt2: 0x2aa0a0, cuffs: 0x2aa0a0, pants: 0x2a3a5a, shoes: 0xf4f4f4, hair: 0xc8441a, hairBuild: hairS(0xc8441a, 'pony'),
  torsoDetail: apron(0xffe8a0, 0x2aa0a0, true), face: { iris: '#3a7a4a', browColor: '#a8341a', blush: .55, freckles: 1 } }), [ohrringe(0xf4f4f4)]))); }
export function makeRufer(scene) { return nameTag(fin(mk(scene, S({ seed: 9908, scale: .86, skin: 0x8a5a3a, shirt: 0x2ab86a, shirt2: 0x2ab86a, cuffs: 0x2ab86a, pants: 0x1a1a24, shoes: 0xd8202a, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'fringe'),
  torsoDetail: tee(0x2ab86a), face: { iris: '#2a1a10', browColor: '#1a120c', blush: .2 } }), [o => cap(o.head, 0x1a6a3a, 0xffffff)]))); }
// niños del pueblo (para los 312 que vienen corriendo): todos distintos
const KS = [0xf2c4a0, 0xd8a07a, 0x8a5a3a, 0xf4cfb6, 0xc68b5e, 0xeab08a, 0x6a4028, 0xf0b088];
const KH = [0x1a120c, 0x6a3a1a, 0xe0b850, 0xb8441a, 0x3a2214, 0xd8c8a0, 0x8a5a2a];
const KHS = ['fringe', 'pony', 'curly', 'spiky', 'swoop', 'long', 'bun'];
const KC = [0xd8323a, 0x2a6ad8, 0xffd23f, 0x2ab86a, 0xff8ad0, 0x6a3ad8, 0xff8a3a, 0x1aa0a0, 0xe86a9a, 0x3a8a4a, 0xf4f4f4];
export function makeKind(scene, i) { const hair = KH[(i * 3) % KH.length], col = KC[(i * 5 + 1) % KC.length];
  const acc = [[], [o => cap(o.head, KC[(i + 3) % KC.length], 0xffffff)], [], [o => glasses(o.head)], []][i % 5];
  return nameTag(fin(mk(scene, S({ seed: 9950 + i, scale: .7 + (i % 4) * .03, skin: KS[(i * 7) % KS.length], shirt: col, shirt2: col, cuffs: col, pants: [0x2a3a5a, 0x1a1a24, 0x4a6aa8, 0x6a6a72, 0xc8b48a][i % 5], shoes: [0xf4f4f4, 0xd8202a, 0x2a6ad8, 0x1a1a1a][i % 4], hair, hairBuild: hairS(hair, KHS[i % KHS.length]), sleeveShort: i % 2 === 0,
    torsoDetail: i % 3 === 2 ? sp => { box(2.1, 2.06, 1.12, mat(col, { roughness: .85 }), .14, sp, 0, 1.0, 0); for (let k = 0; k < 3; k++) box(2.12, .22, 1.14, mat(0xffffff, { roughness: .85 }), 0, sp, 0, .5 + k * .5, 0); } : tee(col), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .45, freckles: i % 4 === 1 ? 1 : 0 } }), acc))); }
