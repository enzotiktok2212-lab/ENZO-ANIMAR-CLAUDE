// VERGLEICH — reparto propio.
// Max (yo, ≈14): alemán criado en el lado austriaco. Sudadera blanco roto con una franja roja-blanca-roja en el pecho,
//   chaleco acolchado verde oliva, vaqueros oscuros con el bajo vuelto, zapatillas blancas con suela roja; pelo castaño despeinado (malla real).
// Jonas (≈14): alemán. Chaqueta de chándal negra con ribete negro-rojo-dorado en las mangas, camiseta blanca, pantalón gris,
//   zapatillas negras; gorra roja hacia atrás sobre pelo rubio.
// Herr Krause (DE): el vecino que separa la basura: polo azul marino, chaleco reflectante, bigote, gafas.
// Frau Gruber (AT): la señora del «Grüß Gott»: chaqueta de punto verde con botones de hueso, blusa, moño gris, Dirndl.
// Wachmann (AT/DE): guardias de la frontera con gorra de plato y chaleco.
import { THREE, mat, box, cyl, sphere, textPlane } from './engine.js';
import { mk, hairS, glasses, mustache, cap } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
// sudadera con franja austriaca y chaleco acolchado
const maxTop = sp => { const w = mat(0xf2efe6, { roughness: .9 }); box(2.1, 2.06, 1.12, w, .16, sp, 0, 1.0, 0); const hd = box(1.6, .6, .6, w, .2, sp, 0, 2.0, -.55); hd.rotation.x = .3;
  ['#c8102e', '#ffffff', '#c8102e'].forEach((c, i) => box(.9, .12, .06, mat(parseInt(c.slice(1), 16), { roughness: .7 }), .02, sp, -.45, 1.62 - i * .12, .58));
  const v = mat(0x5a6a3a, { roughness: .55 }); for (const s of [-1, 1]) { box(.66, 1.9, 1.16, v, .12, sp, s * .7, 1.0, 0); for (let k = 0; k < 5; k++) box(.66, .05, 1.18, mat(0x4a5a2e), .01, sp, s * .7, .3 + k * .36, 0); } box(2.12, 1.9, .5, v, .1, sp, 0, 1.0, -.34);
  box(.05, 1.8, .05, mat(0xc8c8c8, { metalness: .8 }), .01, sp, .38, 1.0, .6); for (const s of [-1, 1]) cyl(.04, .04, .6, mat(0xf4f4f4), 6, sp, s * .2, 1.55, .6); };
const jonasTop = sp => { const j = mat(0x15161a, { roughness: .6 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, 0); box(.6, 2.0, .06, mat(0xffffff), .02, sp, 0, 1.02, .57); box(.06, 1.9, .05, mat(0xc8c8c8, { metalness: .8 }), .01, sp, .34, 1.0, .6);
  for (const s of [-1, 1]) { const c = box(.62, .26, .5, j, .08, sp, s * .5, 2.02, .38); c.rotation.z = s * .5; }
  const fl = textPlane(.5, .3, 50, 30, (c, w, h) => { ['#111', '#dd0000', '#ffce00'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }); fl.position.set(-.6, 1.55, .59); sp.add(fl); };
const sleeveStripe = cols => o => { for (const arm of [o.aL, o.aR]) { if (!arm?.sh) continue; cols.forEach((c, i) => { const b = box(.1, 1.6, .1, mat(c, { roughness: .6 }), .02, arm.sh, .52, -1.0, -.1 + i * .1); }); } };
export function makeMaxK(scene) { return mk(scene, S({ seed: 9101, scale: .92, skin: 0xf4cdb0, shirt: 0xf2efe6, shirt2: 0xf2efe6, cuffs: 0xf2efe6, pants: 0x2a3a5a, shoes: 0xf4f4f4, sole: 0xc8102e, hair: 0x6a4224, hairBuild: () => {},
  torsoDetail: maxTop, face: { iris: '#4a6a8a', browColor: '#5a3418', blush: .4, freckles: 1 } }), [o => { for (const lg of [o.lL, o.lR]) if (lg?.kn) box(1.0, .3, 1.0, mat(0x3a4a6a), .1, lg.kn, 0, -1.55, 0); }]); }
export function makeJonas(scene) { return mk(scene, S({ seed: 9102, scale: .93, skin: 0xf2c6a2, shirt: 0x15161a, shirt2: 0x15161a, cuffs: 0xffce00, pants: 0x6a6e76, shoes: 0x1a1a1e, sole: 0xf4f4f4, hair: 0xe8c070, hairBuild: () => {},
  torsoDetail: jonasTop, face: { iris: '#3a7ab8', browColor: '#c8a050', blush: .35 } }), [sleeveStripe([0x111111, 0xdd0000, 0xffce00])]); }
export function makeKrause(scene) { return mk(scene, S({ seed: 9103, scale: 1.0, skin: 0xe8b898, shirt: 0x1a2a4a, shirt2: 0x1a2a4a, cuffs: 0x1a2a4a, pants: 0x4a4e56, shoes: 0x2a2a2a, hair: 0x8a8a8a, hairBuild: hairS(0x8a8a8a, 'plain'),
  torsoDetail: sp => { box(2.1, 2.06, 1.12, mat(0x1a2a4a, { roughness: .8 }), .14, sp, 0, 1.02, 0); const v = mat(0xf2ff3a, { roughness: .5, emissive: 0x3a4000, emissiveIntensity: .3 }); for (const s of [-1, 1]) box(.7, 1.8, 1.16, v, .1, sp, s * .7, 1.0, 0); box(2.14, .2, 1.18, mat(0xd8dce4, { metalness: .6 }), .02, sp, 0, .7, 0); },
  face: { iris: '#4a5a6a', browColor: '#6a6a6a', blush: .3 } }), [o => { mustache(o.head, 0x8a8a8a); glasses(o.head); }]); }
export function makeGruber(scene) { return mk(scene, S({ seed: 9104, scale: .9, skin: 0xf4d4bc, shirt: 0x2a6a3a, shirt2: 0xffffff, cuffs: 0xffffff, pants: 0xf4d4bc, shoes: 0x2a1a10, hair: 0xb8b8bc, hairBuild: hairS(0xb8b8bc, 'bun'), sleeveShort: false,
  skirt: 0x8a1a2a, apron: 0xf4e8d0, apronBow: 0xf4e8d0, torsoDetail: sp => { box(2.1, 2.06, 1.12, mat(0x2a6a3a, { roughness: 1 }), .16, sp, 0, 1.02, 0); box(.5, 1.9, .06, mat(0xffffff), .02, sp, 0, 1.02, .57); for (let k = 0; k < 4; k++) sphere(.08, mat(0xe8dcc0), sp, .32, .5 + k * .4, .6, 8, 6); },
  face: { iris: '#5a6a4a', browColor: '#9a9a9a', blush: .55, lips: '#c8505a' } }), [o => glasses(o.head)]); }
export function makeWache(scene, i) { const de = i % 2 === 0; return mk(scene, S({ seed: 9110 + i, scale: 1.04, skin: [0xe8b898, 0xc68b5e][i % 2], shirt: de ? 0x2a4a3a : 0x3a4a6a, shirt2: de ? 0x2a4a3a : 0x3a4a6a, cuffs: 0x1a1a1a, pants: 0x1a1a22, shoes: 0x111111, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'buzz'),
  torsoDetail: sp => { box(2.1, 2.06, 1.12, mat(de ? 0x2a4a3a : 0x3a4a6a, { roughness: .7 }), .14, sp, 0, 1.02, 0); box(2.14, .3, 1.18, mat(0x1a1a1a), .02, sp, 0, .2, 0); const b = textPlane(.6, .4, 60, 40, (c, w, h) => { const cols = de ? ['#111', '#dd0000', '#ffce00'] : ['#c8102e', '#fff', '#c8102e']; cols.forEach((col, k) => { c.fillStyle = col; c.fillRect(0, k * h / 3, w, h / 3 + 1); }); }); b.position.set(-.55, 1.6, .58); sp.add(b); },
  face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .2 } }), [o => { const m = mat(de ? 0x1a3a2a : 0x2a3a5a, { roughness: .5 }); cyl(.82, .78, .5, m, 20, o.head, 0, 1.32, 0); box(1.2, .1, .7, mat(0x111111, { roughness: .3 }), .05, o.head, 0, 1.08, .55); box(.4, .3, .05, mat(0xd8b040, { metalness: .9 }), .02, o.head, 0, 1.4, .8); }]); }
