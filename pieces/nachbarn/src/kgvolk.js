// KÖNIGIN — reparto propio (distinto del original: Noah pasa a ser Elias).
// Elias (yo, ≈12): uniforme escolar azul marino con escudo dorado, corbata roja, pelo castaño con tupé de lado.
// Papa: camisa azul claro, delantal rosa con volante, bigote, barriga de trillizos (o.belly para el bamboleo).
// Mama: traje de chaqueta burdeos con falda, blusa blanca, melena caoba, pendientes de perla; maletín.
// la Reina: vestido marfil con ribete dorado, capa roja con armiño, collar de perlas, moño rubio y corona; cetro (o.cetro).
// guardias de la reina (mujeres): casaca roja con botones dorados, cinturón blanco, casco dorado con penacho; lanza (o.speer).
// la Präsidentin (traje blanco con banda dorada), Polizistinnen (uniforme azul con gorra), la Milliardärin (vestido dorado, gafas, estola),
// el bisabuelo (König Elias I.: igual que Elias de mayor, bigote, uniforme con banda roja, capa y corona), chicos con traje, chicas de uniforme, damas, padres embarazados.
import { THREE, mat, box, cyl, sphere } from './engine.js';
import { mk, hairS, glasses, shades, suit, cap, mustache } from './props.js';
import { crown, scepter, speer } from './kgwelt.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const fin = o => { o.root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const GOLDM = () => mat(0xffc83a, { metalness: .9, roughness: .18, emissive: 0x3a2400, emissiveIntensity: .2 });
const crest = sp => { box(.34, .4, .05, GOLDM(), .05, sp, .55, 1.62, .6); };
const tupe = col => h => { hairS(col, 'swoop')(h); const m = mat(col, { roughness: .55 }); const q = box(.9, .32, .5, m, .14, h, .15, 1.5, .45); q.rotation.set(-.5, 0, -.2); for (let k = 0; k < 3; k++) { const t = box(.26, .4, .24, m, .08, h, -.35 + k * .22, 1.18, .55); t.rotation.set(-.4, 0, .2); } };
const kronenKopf = (s = .55, y = 1.46) => o => { const c = crown(o.head, s); c.position.y = y; o.krone = c; };
const perlen = (y = 1.95, n = 13) => sp => { for (let k = 0; k < n; k++) { const a = Math.PI * (k / (n - 1)); sphere(.09, mat(0xfaf6ee, { roughness: .2, metalness: .1 }), sp, Math.cos(a) * .55, y - Math.sin(a) * .4, .6, 8, 6); } };
// barriga de embarazo: esfera delante del torso con el color de la camisa (o.belly)
const bauch = (col, r = 1.2, apron = null) => o => { const b = new THREE.Group(); b.position.set(0, .8, .5); o.spine.add(b); const m = sphere(r, mat(col, { roughness: .7 }), b, 0, 0, .1, 22, 16); m.scale.set(1.0, .95, .85);
  if (apron) { const a = new THREE.Mesh(new THREE.SphereGeometry(r * 1.03, 22, 16, Math.PI / 2 - .85, 1.7, .55, 1.6), mat(apron, { roughness: .8 })); a.position.set(0, -.05, .1); a.scale.set(1.0, .95, .85); b.add(a); } o.belly = b; };
const schuerze = (col = 0xff8ab8, trim = 0xffffff) => sp => { box(1.7, 1.9, .08, mat(col, { roughness: .8 }), .05, sp, 0, .9, .58); box(1.8, .16, .1, mat(trim), .02, sp, 0, -.02, .6); for (const s of [-1, 1]) { const st = box(.14, 1.1, .06, mat(col), .02, sp, s * .5, 1.75, .6); st.rotation.z = s * .3; } };
const kostuem = (col, blouse) => sp => { const j = mat(col, { roughness: .5 }); box(2.08, 2.06, 1.1, j, .12, sp, 0, 1.02, -.02); box(.62, 1.0, .06, mat(blouse), .02, sp, 0, 1.55, .55);
  for (const s of [-1, 1]) { const l = box(.36, 1.1, .06, mat(col, { roughness: .4 }), .02, sp, s * .38, 1.5, .58); l.rotation.z = s * .38; } for (let k = 0; k < 2; k++) sphere(.08, GOLDM(), sp, 0, .45 + k * .4, .6, 8, 6); };
const ohrringe = o => { for (const s of [-1, 1]) sphere(.12, mat(0xfaf6ee, { roughness: .15 }), o.head, s * .74, .55, .1, 8, 6); };
const banda = (col, txtCol = null) => sp => { const b = box(.42, 2.8, .06, mat(col, { roughness: .4, metalness: col === 0xe8b830 ? .6 : 0 }), .02, sp, 0, 1.05, .6); b.rotation.z = -.62; };

export const makeElias = scene => fin(mk(scene, S({ seed: 9701, scale: .9, skin: 0xf2c6a2, shirt: 0x1e2a4a, shirt2: 0x1e2a4a, cuffs: 0xf4f4f4, pants: 0x6a6a74, shoes: 0x2a1a10, sole: 0x1a1a1a, hair: 0x5a3418, hairBuild: tupe(0x5a3418),
  torsoDetail: sp => { suit(0x1e2a4a, 0xffffff, 0xc81e2a)(sp); crest(sp); }, face: { iris: '#3a6a8a', browColor: '#5a3418', blush: .4 } })));
export const makePapa = scene => fin(mk(scene, S({ seed: 9702, scale: 1.04, skin: 0xeab48e, shirt: 0x7ab8e8, shirt2: 0x7ab8e8, cuffs: 0x7ab8e8, pants: 0x3a4a6a, shoes: 0x4a2a1a, hair: 0x3a2214, hairBuild: hairS(0x3a2214, 'fringe'),
  torsoDetail: schuerze(), face: { iris: '#4a3a1a', browColor: '#3a2214', blush: .3 } }), [o => mustache(o.head, 0x3a2214), bauch(0x7ab8e8, 1.3, 0xff8ab8)]));
export const makeMama = scene => fin(mk(scene, S({ seed: 9703, scale: .96, skin: 0xf4d0b4, shirt: 0x7a1a3a, shirt2: 0x7a1a3a, cuffs: 0xf4f4f4, pants: 0xf4d0b4, skirt: 0x7a1a3a, shoes: 0x1a1a1a, sole: 0xc81e2a, hair: 0x8a2a14, hairBuild: hairS(0x8a2a14, 'long'),
  torsoDetail: kostuem(0x7a1a3a, 0xffffff), face: { iris: '#3a6a4a', browColor: '#6a2010', blush: .45, lips: '#c8324a' } }), [ohrringe]));
export const makeKoenigin = scene => fin(mk(scene, S({ seed: 9704, scale: 1.06, skin: 0xf6d6c0, shirt: 0xf8f2e6, shirt2: 0xf8f2e6, cuffs: 0xe8b830, pants: 0xf8f2e6, skirt: 0xf4ead8, shoes: 0xe8b830, sole: 0xe8b830, hair: 0xf0d080, hairBuild: hairS(0xf0d080, 'bun'),
  torsoDetail: sp => { box(2.1, .3, 1.12, GOLDM(), .05, sp, 0, .1, 0); box(.2, 2, .06, GOLDM(), .02, sp, 0, 1, .55); perlen()(sp);
    const cape = box(2.6, 4.4, .2, mat(0xb8142a, { roughness: .85 }), .1, sp, 0, -.1, -.72); const erm = box(2.7, .5, 1.3, mat(0xfaf8f4, { roughness: 1 }), .2, sp, 0, 2.0, -.1); for (let k = 0; k < 7; k++) box(.1, .18, .05, mat(0x111111), 0, sp, -1.1 + k * .37, 2.0, .56); },
  face: { iris: '#3a6aa8', browColor: '#c8a050', blush: .5, lips: '#d8324a' } }), [kronenKopf(.56, 1.4), ohrringe, o => { const sc = scepter(o.aR.hand, .5); sc.position.set(0, -.3, .3); sc.rotation.x = Math.PI / 2; o.cetro = sc; }]));
export const makeWache = (scene, i) => fin(mk(scene, S({ seed: 9720 + i, scale: 1.02, skin: [0xf2c6a2, 0xc68b5e, 0x8a5a3a, 0xf4d0b4][i % 4], shirt: 0xc81e2a, shirt2: 0xc81e2a, cuffs: 0xe8b830, pants: 0x1a1a24, shoes: 0x0a0a0a, hair: [0x1a120c, 0x6a3a1a, 0xe0b850][i % 3], hairBuild: hairS([0x1a120c, 0x6a3a1a, 0xe0b850][i % 3], 'pony'),
  torsoDetail: sp => { box(2.12, .3, 1.14, mat(0xffffff), .05, sp, 0, .25, 0); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) sphere(.08, GOLDM(), sp, s * .3, .6 + k * .38, .56, 8, 6); for (const s of [-1, 1]) box(.7, .2, 1.1, GOLDM(), .05, sp, s * .78, 2.02, 0); },
  face: { iris: '#3a2a1a', blush: .3, brows: .5 } }), [o => { const m = GOLDM(); const h = new THREE.Mesh(new THREE.SphereGeometry(.82, 20, 12, 0, Math.PI * 2, 0, 1.5), m); h.position.y = 1.0; h.scale.set(1, .85, 1); o.head.add(h); box(1.7, .12, .4, m, .04, o.head, 0, 1.0, .65); const p = sphere(.32, mat(0xc81e2a, { roughness: 1 }), o.head, 0, 1.9, -.2, 10, 8); p.scale.set(.7, 1.6, 1.2); },
  o => { const s = speer(o.aR.hand, .7); s.position.set(0, -.3, .1); s.rotation.x = Math.PI / 2; o.speer = s; }]));
export const makePraesidentin = scene => fin(mk(scene, S({ seed: 9705, scale: 1.0, skin: 0xc68b5e, shirt: 0xf8f8f4, shirt2: 0xf8f8f4, cuffs: 0xe8b830, pants: 0xf8f8f4, shoes: 0xe8b830, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'bun'),
  torsoDetail: sp => { kostuem(0xf8f8f4, 0x1a2a6a)(sp); banda(0xe8b830)(sp); }, face: { iris: '#2a1a10', browColor: '#1a120c', blush: .35, lips: '#a8243a' } }), [ohrringe]));
export const makePolizistin = (scene, i) => fin(mk(scene, S({ seed: 9706 + i, scale: .98, skin: [0xf4d0b4, 0x8a5a3a][i % 2], shirt: 0x1e3a7a, shirt2: 0x1e3a7a, cuffs: 0x1e3a7a, pants: 0x1a2440, shoes: 0x0a0a0a, hair: [0xe0b850, 0x1a120c][i % 2], hairBuild: hairS([0xe0b850, 0x1a120c][i % 2], 'pony'),
  torsoDetail: sp => { box(2.12, .28, 1.14, mat(0x1a1a1a), .05, sp, 0, .2, 0); box(.4, .5, .05, GOLDM(), .05, sp, -.5, 1.55, .58); const t = new THREE.Mesh(new THREE.PlaneGeometry(.9, .26), new THREE.MeshBasicMaterial({ color: 0xffffff })); t.position.set(.45, 1.55, .58); sp.add(t); },
  face: { iris: '#3a6a8a', blush: .35, brows: .4 } }), [o => cap(o.head, 0x1e3a7a, 0xe8b830)]));
export const makeMilliardaerin = scene => fin(mk(scene, S({ seed: 9708, scale: 1.0, skin: 0xf4d0b4, shirt: 0xe8b830, shirt2: 0xe8b830, cuffs: 0xe8b830, pants: 0xf4d0b4, skirt: 0xe8b830, sleeveShort: true, shoes: 0xc81e2a, hair: 0xf8e4a8, hairBuild: hairS(0xf8e4a8, 'long'),
  torsoDetail: sp => { box(2.1, 2.06, 1.1, mat(0xe8b830, { metalness: .7, roughness: .25 }), .12, sp, 0, 1.02, 0); perlen(1.98, 15)(sp); const st = box(2.8, .6, 1.4, mat(0xfaf8f4, { roughness: 1 }), .25, sp, 0, 2.0, 0); }, face: { iris: '#3a6aa8', blush: .45, lips: '#d8324a' } }), [o => shades(o.head, 0x111111, 0xe8b830), ohrringe]));
export const makeUropa = scene => fin(mk(scene, S({ seed: 9709, scale: 1.05, skin: 0xf2c6a2, shirt: 0x1e2a4a, shirt2: 0x1e2a4a, cuffs: 0xe8b830, pants: 0x1e2a4a, shoes: 0x1a1a1a, hair: 0x5a3418, hairBuild: tupe(0x5a3418),
  torsoDetail: sp => { suit(0x1e2a4a, 0xffffff, 0xc81e2a)(sp); banda(0xc81e2a)(sp); for (const s of [-1, 1]) box(.7, .2, 1.1, GOLDM(), .05, sp, s * .78, 2.02, 0); box(2.6, 4.2, .2, mat(0xb8142a, { roughness: .85 }), .1, sp, 0, -.1, -.72); },
  face: { iris: '#3a6a8a', browColor: '#5a3418', blush: .3 } }), [o => mustache(o.head, 0x5a3418), kronenKopf(.58, 1.48)]));
// chicos con traje (palacio y clase): colores, pelo y piel distintos
const JSU = [0x1e2a4a, 0x3a3e48, 0x1a1a22, 0x5a1a2a, 0x1e4a3a, 0x2a3a6a, 0x4a3a2a, 0x2a2a3a];
const JHC = [0x1a120c, 0x6a3a1a, 0xe0b850, 0xb8441a, 0x3a2214, 0x8a5a2a];
const JHS = ['fringe', 'swoop', 'spiky', 'curly', 'fringe', 'swoop'];
const JSK = [0xf2c4a0, 0xd8a07a, 0x8a5a3a, 0xf4cfb6, 0xc68b5e, 0xeab08a, 0x6a4028];
export const makeJunge = (scene, i) => { const su = JSU[i % JSU.length], hc = JHC[(i * 5 + 1) % JHC.length], sk = JSK[(i * 3 + 2) % JSK.length];
  return fin(mk(scene, S({ seed: 9740 + i, scale: .86 + (i % 3) * .03, skin: sk, shirt: su, shirt2: su, cuffs: 0xffffff, pants: su, shoes: 0x1a1a1a, hair: hc, hairBuild: hairS(hc, JHS[i % JHS.length]),
    torsoDetail: suit(su, 0xffffff, [0xc81e2a, 0x2a6ad8, 0xe8b830, 0x1a1a1a][i % 4]), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hc), blush: .35 } }), i % 5 === 3 ? [o => glasses(o.head)] : [])); };
// chicas de uniforme (falda de cuadros, chaqueta azul, lazo)
const MHC = [0xe0b850, 0x1a120c, 0x8a2a14, 0x6a3a1a, 0x3a2214];
export const makeMaedchen = (scene, i) => { const hc = MHC[i % MHC.length], sk = JSK[(i * 2 + 1) % JSK.length];
  return fin(mk(scene, S({ seed: 9790 + i, scale: .84 + (i % 3) * .03, skin: sk, shirt: 0x2a3a7a, shirt2: 0x2a3a7a, cuffs: 0xffffff, pants: sk, skirt: [0xc81e2a, 0x2a6a4a, 0x7a3ad8][i % 3], shoes: 0x1a1a1a, hair: hc, hairBuild: hairS(hc, ['long', 'pony', 'bun', 'long', 'pony'][i % 5]),
    torsoDetail: sp => { suit(0x2a3a7a, 0xffffff, null)(sp); crest(sp); const b = box(.5, .24, .08, mat(0xc81e2a), .05, sp, 0, 1.92, .6); }, face: { iris: ['#3a6a8a', '#3a2410', '#4a7a4a'][i % 3], browColor: hex(hc), blush: .55, lips: '#d8526a' } }), i % 4 === 1 ? [o => glasses(o.head)] : [])); };
// damas del palacio (vestidos de colores) y padres embarazados del pueblo
export const makeDame = (scene, i) => { const c = [0x7a3ad8, 0x2a8ad8, 0x2ab86a, 0xff6a9a, 0xe8b830, 0x1aa0a0][i % 6], hc = MHC[(i + 2) % MHC.length], sk = JSK[(i * 3) % JSK.length];
  return fin(mk(scene, S({ seed: 9810 + i, scale: .98, skin: sk, shirt: c, shirt2: c, cuffs: c, pants: sk, skirt: c, sleeveShort: i % 2 === 0, shoes: c, hair: hc, hairBuild: hairS(hc, ['bun', 'long', 'pony'][i % 3]),
    torsoDetail: perlen(), face: { iris: '#3a6a8a', browColor: hex(hc), blush: .5, lips: '#c8324a' } }), [ohrringe])); };
export const makeVater = (scene, i) => { const c = [0x9ad0a0, 0xf4d080, 0xc8a8f0, 0xa8d8f4][i % 4], hc = JHC[(i + 3) % JHC.length], sk = JSK[(i * 2 + 3) % JSK.length];
  return fin(mk(scene, S({ seed: 9830 + i, scale: 1.0, skin: sk, shirt: c, shirt2: c, cuffs: c, pants: [0x3a4a6a, 0x5a4a3a, 0x2a2a34][i % 3], shoes: 0x4a2a1a, hair: hc, hairBuild: hairS(hc, ['fringe', 'bald', 'curly', 'swoop'][i % 4]),
    torsoDetail: schuerze([0xffffff, 0xff8ab8, 0x7ad0ff, 0xffd23f][i % 4], 0xc81e2a), face: { iris: '#4a3a1a', browColor: hex(hc), blush: .3 } }), [bauch(c, 1.15 + (i % 2) * .15), ...(i % 2 ? [o => mustache(o.head, hc)] : [])])); };
export const makePostbotin = scene => fin(mk(scene, S({ seed: 9850, scale: .98, skin: 0xf0c4a2, shirt: 0xffcc1a, shirt2: 0xffcc1a, cuffs: 0x1a1a1a, pants: 0x2a3a5a, shoes: 0x1a1a1a, hair: 0x6a3a1a, hairBuild: hairS(0x6a3a1a, 'pony'),
  torsoDetail: sp => { box(1.2, .3, .05, mat(0x1a1a1a), .02, sp, 0, 1.3, .57); }, face: { iris: '#3a2410', blush: .4 } }), [o => cap(o.head, 0xffcc1a, 0x1a1a1a)]));
