// KETTE — reparto propio (distinto de la referencia). Caras del kit (las de siempre); pelo 3D nuevo; ropa moderna y detallada.
// Ich (≈9): sudadera naranja óxido con cremallera y cordones, parche de estrella, pantalón cargo caqui con bolsillos, zapatillas blancas y rojas.
// Mama: jersey largo verde menta de punto trenzado, bufanda mostaza, colgante, falda gris, botas marrones, melena negra larga.
// Der Alte (Nr. 1): calvo, barba blanca enorme, cejas pobladas, abrigo marrón con coderas y bufanda gris.
// Akkordeon-Mann (chaleco y boina), Rolex-Mann (traje azul marino), Foto-Opa (rebeca gris, gorra plana, gafas),
// Frau 900 (abrigo morado, pañuelo), Mann 500 (barba pelirroja, chaqueta verde de trabajo).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, cap } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI;
const NOHAIR = () => {};
// textura de punto (jersey trenzado)
const knit = (base, dark) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = dark; c.lineWidth = 3; for (let x = 8; x < w; x += 16) for (let y = 0; y < h; y += 12) { c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x, y + 8); c.lineTo(x + 5, y); c.stroke(); } }, [2, 2]);
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };

const zipHoodie = sp => { const j = mat(0xc8541e, { roughness: .85 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01); box(.08, 1.9, .05, mat(0xd8d8dc, { metalness: .7, roughness: .3 }), .01, sp, 0, 1.0, .57);
  box(1.4, .5, .1, j, .08, sp, 0, .42, .57); for (const s of [-1, 1]) { cyl(.04, .04, .8, mat(0xf4f4f4), 6, sp, s * .26, 1.55, .6); sphere(.07, mat(0xf4f4f4), sp, s * .26, 1.12, .6, 6, 4); }
  const hd = box(1.7, .6, .7, j, .22, sp, 0, 2.0, -.55); hd.rotation.x = .3;
  const st = textPlane(.5, .5, 64, 64, (c, w, h) => { c.fillStyle = '#ffd23f'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2, r = k % 2 ? 12 : 28; c.lineTo(w / 2 + Math.sin(a) * r, h / 2 - Math.cos(a) * r); } c.fill(); c.strokeStyle = '#7a3a10'; c.lineWidth = 3; c.stroke(); }, .1); st.position.set(-.55, 1.5, .6); sp.add(st);
  box(2.12, .22, 1.14, mat(0x9a3a12, { roughness: .8 }), .06, sp, 0, .1, 0); };
const cargo = o => { for (const l of [o.lL, o.lR]) { box(.36, .44, .12, mat(0x8a7a52, { roughness: .9 }), .04, l.hp, l === o.lL ? -.52 : .52, -.55, .1).rotation.y = l === o.lL ? -PI / 2 : PI / 2; } };
export function makeIch(scene) { return fin(mk(scene, S({ seed: 9901, scale: .74, skin: 0xf2caa8, shirt: 0xc8541e, shirt2: 0xc8541e, cuffs: 0x9a3a12, pants: 0xa8966a, shoes: 0xf4f4f4, sole: 0xd8323a, hairBuild: NOHAIR,
  torsoDetail: zipHoodie, face: { iris: '#4a8a5a', browColor: '#5a3418', blush: .5, freckles: 1 } }), [cargo])); }

const mamaTop = sp => { const k = new THREE.MeshStandardMaterial({ map: knit('#7ac8b0', '#5aa890'), roughness: .9 }); box(2.12, 2.06, 1.14, k, .16, sp, 0, 1.02, 0);
  const sc = mat(0xe0a830, { roughness: .9 }); const s1 = box(2.0, .5, 1.25, sc, .2, sp, 0, 2.02, .05); const s2 = box(.5, 1.0, .2, sc, .1, sp, .5, 1.45, .66); s2.rotation.z = .15;
  const p = sphere(.14, mat(0xffd23f, { metalness: .9, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .3 }), sp, -.3, 1.3, .62, 10, 8); };
export function makeMama(scene) { return fin(mk(scene, S({ seed: 9902, scale: .9, skin: 0xe8b894, shirt: 0x7ac8b0, shirt2: 0x7ac8b0, cuffs: 0x5aa890, pants: 0x6a6a74, skirt: 0x6a6a74, shoes: 0x7a4a2a, sole: 0x3a2a1a, hairBuild: NOHAIR,
  torsoDetail: mamaTop, face: { iris: '#5a3a1a', browColor: '#1a120c', blush: .5 } }))); }

const mantel = (col, scarf) => sp => { const j = mat(col, { roughness: .85 }); box(2.16, 2.1, 1.16, j, .14, sp, 0, 1.0, 0); for (const s of [-1, 1]) { box(.26, .26, .05, mat(0xd9c8a8), .04, sp, s * .3, .5 + (s + 1) * .35, .6); }
  for (let k = 0; k < 4; k++) sphere(.08, mat(0x2a1a10), sp, .25, .4 + k * .45, .6, 6, 4); if (scarf) box(2.0, .5, 1.25, mat(scarf, { roughness: .95 }), .2, sp, 0, 2.0, .04); };
const bart = (col, len = 1.3) => o => { const b = box(1.3, len, .5, mat(col, { roughness: 1 }), .25, o.head, 0, .2 - len / 2 + .3, .55); for (let k = 0; k < 5; k++) sphere(.3, mat(col, { roughness: 1 }), o.head, -.5 + k * .25, .2 - len + .45, .62, 8, 6);
  for (const s of [-1, 1]) box(.42, .14, .14, mat(col, { roughness: 1 }), .05, o.head, s * .3, 1.0, .62); };
export function makeAlter(scene) { return fin(mk(scene, S({ seed: 9903, scale: .92, skin: 0xeec4a4, shirt: 0x7a5a3a, shirt2: 0x7a5a3a, cuffs: 0x6a4a2a, pants: 0x4a3a2a, shoes: 0x2a1a10, hair: 0xe8e8ec, hairBuild: hairS(0xe8e8ec, 'bald'),
  torsoDetail: mantel(0x7a5a3a, 0x8a8e96), face: { iris: '#6a8aa8', browColor: '#e8e8ec', blush: .55, bags: .45 } }), [bart(0xf4f4f6, 1.5)])); }
const weste = sp => { box(2.1, 2.06, 1.12, mat(0xf4f0e6, { roughness: .7 }), .14, sp, 0, 1.02, 0); const v = mat(0x3a2a4a, { roughness: .5 }); for (const s of [-1, 1]) box(.8, 1.9, 1.16, v, .1, sp, s * .62, 1.0, 0); box(2.12, 1.9, .5, v, .1, sp, 0, 1.0, -.34); box(.2, .6, .05, mat(0xc8202a), .02, sp, 0, 1.7, .58); };
export function makeAkk(scene) { return fin(mk(scene, S({ seed: 9904, scale: .94, skin: 0xd8a07a, shirt: 0xf4f0e6, shirt2: 0xf4f0e6, cuffs: 0xf4f0e6, pants: 0x2a2a34, shoes: 0x1a1a1a, hairBuild: NOHAIR,
  torsoDetail: weste, face: { iris: '#3a2410', browColor: '#2a1a10', blush: .35 } }), [o => mustache(o.head, 0x2a1a10), o => { const b = cyl(.85, .85, .22, mat(0x1a1a24, { roughness: .8 }), 20, o.head, .05, 1.36, 0); b.rotation.z = .12; sphere(.12, mat(0x1a1a24), o.head, .05, 1.5, 0, 6, 4); }])); }
const anzug = sp => { const j = mat(0x1a2a4a, { roughness: .45 }); box(2.1, 2.06, 1.12, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); box(.2, .9, .05, mat(0x8a1a2a), .02, sp, 0, 1.45, .58); box(.36, .14, .05, mat(0xffffff), .01, sp, -.6, 1.6, .57); };
export function makeRolexMann(scene) { const o = fin(mk(scene, S({ seed: 9905, scale: .96, skin: 0xf0c4a2, shirt: 0x1a2a4a, shirt2: 0x1a2a4a, cuffs: 0xffffff, pants: 0x1a2a4a, shoes: 0x3a2214, hairBuild: NOHAIR,
  torsoDetail: anzug, face: { iris: '#3a5a7a', browColor: '#6a6a70', blush: .4 } })));
  const w = cyl(.5, .5, .3, mat(0xe0b040, { metalness: .95, roughness: .18 }), 18, o.aL.hand, 0, .15, 0); o.props.uhr = w; return o; }
const rebeca = sp => { const j = new THREE.MeshStandardMaterial({ map: knit('#8a8e96', '#6a6e76'), roughness: .9 }); box(2.12, 2.06, 1.14, j, .16, sp, 0, 1.02, 0); box(.5, 1.9, .06, mat(0xf4f0e6), .02, sp, 0, 1.1, .58); for (let k = 0; k < 4; k++) sphere(.08, mat(0x5a3a1a), sp, .32, .5 + k * .42, .6, 8, 6); };
export function makeFotoOpa(scene) { return fin(mk(scene, S({ seed: 9906, scale: .9, skin: 0xf0c8a8, shirt: 0x8a8e96, shirt2: 0x8a8e96, cuffs: 0x6a6e76, pants: 0x5a4a3a, shoes: 0x2a1a10, hair: 0xc8c8cc, hairBuild: hairS(0xc8c8cc, 'bald'),
  torsoDetail: rebeca, face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .5, bags: .35 } }), [o => glasses(o.head), o => { const g = new THREE.Group(); g.position.set(0, 1.25, .1); o.head.add(g); const m = mat(0x6a5a4a, { roughness: .95 }); const c = cyl(.75, .78, .3, m, 20, g, 0, 0, 0); box(1.3, .1, .7, m, .05, g, 0, -.1, .6); }])); }
export function makeFrau900(scene) { return fin(mk(scene, S({ seed: 9907, scale: .88, skin: 0xc8905a, shirt: 0x6a3a8a, shirt2: 0x6a3a8a, cuffs: 0x4a2a6a, pants: 0x2a2a34, skirt: 0x2a2a34, shoes: 0x1a1a1a, hairBuild: NOHAIR,
  torsoDetail: mantel(0x6a3a8a, 0xe8c840), face: { iris: '#3a2410', browColor: '#2a1a10', blush: .45 } }), [o => { const m = mat(0xe8603a, { roughness: .9 }); box(1.55, .7, 1.45, m, .3, o.head, 0, 1.15, -.05); box(1.5, 1.2, .3, m, .15, o.head, 0, .6, -.62); }])); }
const arbeit = sp => { const j = mat(0x3a6a3a, { roughness: .8 }); box(2.12, 2.06, 1.14, j, .14, sp, 0, 1.02, 0); for (const s of [-1, 1]) box(.6, .5, .08, mat(0x2a5a2a), .04, sp, s * .55, 1.5, .58); box(.08, 1.9, .05, mat(0xc8c8c8, { metalness: .6 }), .01, sp, 0, 1.0, .58); };
export function makeMann500(scene) { return fin(mk(scene, S({ seed: 9908, scale: .96, skin: 0xf2c4a0, shirt: 0x3a6a3a, shirt2: 0x3a6a3a, cuffs: 0x2a5a2a, pants: 0x3a3a44, shoes: 0x5a3a1a, hairBuild: NOHAIR,
  torsoDetail: arbeit, face: { iris: '#4a7a4a', browColor: '#b8441a', blush: .55 } }), [bart(0xc8541e, 1.0)])); }

// extras de la cadena: ropa variada y moderna, pelo 3D (se pone en main con ponPelo)
const SK = [0xf2c4a0, 0xd8a07a, 0x8a5a3a, 0xf4cfb6, 0xc68b5e, 0xeab08a, 0x6a4028, 0xf0b088];
const SHC = [0xd8323a, 0x2a6ad8, 0xf6c83a, 0x2ab86a, 0xe87ab0, 0xf4f4f4, 0x6a3ad8, 0xff8a3a, 0x1aa0a0, 0x8a8e96, 0xc8541e, 0x3a8a4a];
const PA = [0x2a3a5a, 0x1a1a24, 0xc8b48a, 0x4a6aa8, 0x6a6a72, 0x3a4a3a];
const TOPS = [c => hoodieZ(c), c => anzugC(c), c => jackeC(c), c => strick(c)];
const hoodieZ = col => sp => { const j = mat(col, { roughness: .85 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01); box(1.3, .5, .1, j, .08, sp, 0, .45, .57); for (const s of [-1, 1]) cyl(.04, .04, .7, mat(0xf4f4f4), 6, sp, s * .22, 1.6, .58); const hd = box(1.6, .6, .6, j, .2, sp, 0, 2.0, -.55); hd.rotation.x = .3; };
const anzugC = col => sp => { box(2.1, 2.06, 1.12, mat(col, { roughness: .45 }), .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); };
const jackeC = col => sp => { const j = mat(col, { roughness: .6 }); box(2.12, 2.06, 1.14, j, .12, sp, 0, 1.02, 0); box(.6, 2.0, .06, mat(0xf4f4f4), .02, sp, 0, 1.02, .56); box(.06, 1.8, .05, mat(0xc8c8c8, { metalness: .8 }), .01, sp, .36, 1.0, .58); };
const strick = col => sp => { const c = new THREE.Color(col); const k = new THREE.MeshStandardMaterial({ map: knit('#' + c.getHexString(), '#' + c.clone().multiplyScalar(.75).getHexString()), roughness: .9 }); box(2.12, 2.06, 1.14, k, .16, sp, 0, 1.02, 0); };
export function makeVolk(scene, i) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const sk = SK[r(1) % SK.length], col = SHC[(i * 5 + 2) % SHC.length], pa = PA[r(4) % PA.length];
  const acc = [[], [o => glasses(o.head)], [], [o => mustache(o.head, 0x3a2214)], [], []][i % 6];
  return fin(mk(scene, S({ seed: 7300 + i, scale: .86 + (i % 4) * .04, skin: sk, shirt: col, shirt2: col, cuffs: col, pants: pa, shoes: [0xf4f4f4, 0x1a1a1a, 0xd8323a, 0x2a6ad8][i % 4], hairBuild: NOHAIR, sleeveShort: i % 5 === 0,
    skirt: i % 7 === 3 ? pa : undefined, torsoDetail: TOPS[i % 4](col), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: '#3a2214', blush: .35 } }), acc)); }
// pelos 3D para el reparto
export const PELO = { ich: '16878193624', mama: '8273742858', akk: '11268431947', rolex: '3780589016', frau: null, mann500: '12254154663' };
export const PELOS_EXTRA = ['12401269941', '4829021752', '5435023554', '4599157519', '10644617308', '2283903158', '16081537394', '15896152563', '8169113830', '6580281577', '17266891295', '115860934341949'];
