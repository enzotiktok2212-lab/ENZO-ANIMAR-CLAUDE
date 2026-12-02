// LETZTE — reparto propio (distinto del vídeo de referencia).
// Greta (23): melena larga castaño-cobriza, jersey de punto verde salvia con cuello alto, vaqueros claros, zapatillas blancas, pendientes pequeños.
// Greta disfrazada: pelo corto con flequillo, parka verde oliva del hermano (dos tallas más grande, mangas largas), gorro de lana gris, capucha.
// Der Mann (tranvía): abrigo largo gris marengo, barba oscura recortada, gorra plana. Sprecher: traje azul, auriculares, gafas, sudor.
// Patrullas: uniforme azul oscuro con chaleco y gorra; hombres de la ciudad: todos hombres (en este mundo no quedan mujeres).
import { THREE, mat, box, cyl, sphere } from './engine.js';
const PI = Math.PI;
import { mk, hairS, glasses, cap, headphones } from './props.js';
import { strickmuetze } from './ebvolk.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const fin = o => { o.root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const strick = (col, neck = true) => sp => { const j = mat(col, { roughness: .95 }); box(2.12, 2.06, 1.14, j, .16, sp, 0, 1.02, 0); if (neck) cyl(.66, .7, .55, j, 16, sp, 0, 2.1, 0); for (let k = 0; k < 11; k++) box(.07, 1.8, .05, mat(0x000000, { transparent: true, opacity: .1 }), 0, sp, -.9 + k * .18, 1, .58); box(2.16, .3, 1.18, j, .1, sp, 0, .2, 0); };
// parka del hermano: muy ancha, larga, bolsillos, cremallera, capucha con borde de pelo
const parka = (col, hoodUp = false) => sp => { const j = mat(col, { roughness: .7 }); box(2.5, 2.5, 1.45, j, .25, sp, 0, .9, 0); box(.08, 2.2, .06, mat(0x2a2a1a), .02, sp, 0, 1, .74); for (const s of [-1, 1]) { box(.75, .6, .1, j, .08, sp, s * .65, .4, .76); box(.75, .12, .12, mat(0x3a3a22), .02, sp, s * .65, .7, .78); }
  box(2.54, .35, 1.5, j, .1, sp, 0, -.2, 0); const hd = box(1.9, .8, .9, j, .3, sp, 0, 2.1, -.6); hd.rotation.x = .35; sp.userData.hood = hd; };
const uniform = sp => { const j = mat(0x1a2a4a, { roughness: .6 }); box(2.12, 2.06, 1.14, j, .16, sp, 0, 1.02, 0); box(2.2, 1.4, 1.3, mat(0x14181e, { roughness: .5 }), .2, sp, 0, 1.2, 0); for (const s of [-1, 1]) box(.5, .6, .15, mat(0x0e1014), .05, sp, s * .55, .9, .66);
  box(.9, .3, .05, mat(0xf4f4f4), .02, sp, -.4, 1.75, .66); box(2.16, .3, 1.18, mat(0x0e1014), .05, sp, 0, .2, 0); };
const coat = col => sp => { const j = mat(col, { roughness: .8 }); box(2.2, 2.3, 1.2, j, .16, sp, 0, .92, 0); for (const s of [-1, 1]) { const l = box(.7, 1.4, .1, j, .05, sp, s * .38, 1.5, .62); l.rotation.z = s * -.35; } box(.5, .8, .08, mat(0xe8e8e8), .02, sp, 0, 1.8, .6); for (let k = 0; k < 3; k++) sphere(.08, mat(0x1a1a1a), sp, .25, .5 + k * .5, .62, 6, 4); };
const suitJ = (col, tie) => sp => { const j = mat(col, { roughness: .5 }); box(2.08, 2.06, 1.1, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xf4f4f4), .02, sp, 0, 1.5, .55); box(.2, .9, .05, mat(tie), .02, sp, 0, 1.4, .6); };
const flatcap = (head, col) => { const g = new THREE.Group(); g.position.set(0, 1.25, .05); head.add(g); const c = sphere(.8, mat(col, { roughness: .9 }), g, 0, 0, 0, 16, 8); c.scale.set(1, .4, 1.1); const v = box(1.2, .1, .7, mat(col, { roughness: .9 }), .05, g, 0, -.1, .7); v.rotation.x = .2; return g; };
const polCap = head => { const g = new THREE.Group(); g.position.set(0, 1.28, 0); head.add(g); cyl(.82, .78, .5, mat(0x1a2a4a, { roughness: .6 }), 20, g, 0, .1, 0); cyl(.9, .86, .12, mat(0x1a2a4a), 20, g, 0, .38, 0); const v = new THREE.Mesh(new THREE.CylinderGeometry(.86, .86, .08, 20, 1, false, -1.2, 2.4), mat(0x0a0a0a, { roughness: .2 })); v.position.set(0, -.1, .25); v.scale.z = 1.2; g.add(v); box(.4, .3, .05, mat(0xd8b040, { metalness: .8 }), .02, g, 0, .15, .8); };
const beard = (col, s = 1) => o => { box(1.25, .7 * s, .4, mat(col, { roughness: .95 }), .25, o.head, 0, -.45, .55); for (const k of [-1, 1]) box(.28, .7 * s, .45, mat(col, { roughness: .95 }), .12, o.head, k * .58, -.15, .45); };
// melena larga hasta media espalda (más larga que 'long')
const melena = col => o => { const m = mat(col, { roughness: .55 }); box(1.5, 2.2, .5, m, .25, o.head, 0, -.1, -.62); for (const s of [-1, 1]) box(.32, 1.9, .7, m, .15, o.head, s * .66, .05, -.1); box(1.3, .35, .3, m, .15, o.head, .15, 1.15, .55).rotation.z = -.2; for (const s of [-1, 1]) { const f = box(.34, 2.0, .34, m, .15, o.head, s * .62, -.45, .32); f.rotation.x = .12; } const bow = new THREE.Group(); bow.position.set(.5, 1.1, .2); o.head.add(bow); for (const s of [-1, 1]) { const b = box(.34, .26, .12, mat(0xff6a9a, { roughness: .5 }), .1, bow, s * .2, 0, 0); b.rotation.z = s * .3; } sphere(.1, mat(0xff6a9a), bow, 0, 0, .04, 8, 6); o.props.melena = true; };
const earrings = o => { for (const s of [-1, 1]) sphere(.1, mat(0xf0d070, { metalness: .9, roughness: .2 }), o.head, s * .74, .2, .1, 8, 6); };

export function makeGreta(scene) { return fin(mk(scene, S({ seed: 8101, scale: .9, skin: 0xf6d6c0, shirt: 0x7a9a7a, shirt2: 0x7a9a7a, cuffs: 0x6a8a6a, pants: 0x8aa8c8, shoes: 0xf4f4f4, sole: 0xd8d8d8, hair: 0xf0c860, hairBuild: hairS(0xf0c860, 'long'),
  torsoDetail: strick(0x7a9a7a), face: { iris: '#4a8a5a', browColor: '#b8903a', blush: .55, lashes: 1 } }), [melena(0xf0c860), earrings])); }
// Greta disfrazada: pelo corto, parka del hermano, gorro gris (la capucha se puede subir con o.props)
export function makeGretaM(scene, seed = 8102) { const o = fin(mk(scene, S({ seed, scale: .9, skin: 0xf6d6c0, shirt: 0x5a6a3a, shirt2: 0x5a6a3a, cuffs: 0x4a5a2a, pants: 0x2a2e38, shoes: 0x3a2a1a, sole: 0x1a1a1a, hair: 0xf0c860, hairBuild: hairS(0xf0c860, 'fringe'),
  torsoDetail: parka(0x5a6a3a), face: { iris: '#4a8a5a', browColor: '#b8903a', blush: .2 } }), [o => { o.props.muetze = strickmuetze(o.head, 0x5a5e66, 0x5a5e66); }]));
  // mangas largas: alarga los brazos con un manguito sobre las manos (se puede ocultar)
  o.props.cuffsL = cyl(.42, .48, 1.1, mat(0x5a6a3a, { roughness: .7 }), 12, o.aL.hand, 0, .35, 0); o.props.cuffsR = cyl(.42, .48, 1.1, mat(0x5a6a3a, { roughness: .7 }), 12, o.aR.hand, 0, .35, 0);
  o.props.cuffsL.visible = o.props.cuffsR.visible = false;
  const hood = new THREE.Mesh(new THREE.SphereGeometry(1.08, 24, 16, PI / 2 + .95, PI * 2 - 1.9, 0, PI * .72), mat(0x5a6a3a, { roughness: .7, side: THREE.DoubleSide })); hood.position.set(0, .72, -.12); hood.scale.set(1.02, 1.12, 1.05); o.head.add(hood);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.98, .1, 6, 24, PI * 1.2), mat(0x8a7a5a, { roughness: 1 })); rim.position.set(0, .8, .32); rim.rotation.set(-.25, 0, -PI * .1); hood.add(rim); rim.position.set(0, .05, .44);
  o.props.hood = hood; hood.visible = false; return o; }
export function makeFremder(scene) { return fin(mk(scene, S({ seed: 8103, scale: 1.02, skin: 0xe0b090, shirt: 0x4a4c52, shirt2: 0x4a4c52, cuffs: 0x3a3c42, pants: 0x2a2a2e, shoes: 0x1a1a1a, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'fringe'),
  torsoDetail: coat(0x4a4c52), face: { iris: '#5a6a7a', browColor: '#1a120a', blush: .1, brows: .7 } }), [beard(0x2a1a10, .8), o => flatcap(o.head, 0x5a4a3a)])); }
export function makeSprecher(scene) { return fin(mk(scene, S({ seed: 8104, scale: 1, skin: 0xf0c4a2, shirt: 0x1d3557, shirt2: 0x1d3557, pants: 0x1d3557, shoes: 0x111111, hair: 0x6a6a6a, hairBuild: hairS(0x6a6a6a, 'bald'),
  torsoDetail: suitJ(0x1d3557, 0xc8202a), face: { iris: '#3a5a7a', browColor: '#4a4a4a', blush: .3 } }), [o => glasses(o.head), o => headphones(o.head, 0x1a1a1a)])); }
export function makeWache(scene, i) { const sk = [0xe8b890, 0xc68b5e, 0xf0c4a2, 0x8a5a3a][i % 4]; return fin(mk(scene, S({ seed: 8200 + i, scale: 1.06, skin: sk, shirt: 0x1a2a4a, shirt2: 0x1a2a4a, cuffs: 0x14203a, pants: 0x1a2030, shoes: 0x0a0a0a, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'bald'),
  torsoDetail: uniform, face: { iris: '#3a2a1a', browColor: '#1a120c', brows: .6 } }), [o => polCap(o.head), ...(i % 3 === 1 ? [beard(0x2a1a10, .6)] : [])])); }
// hombres de la ciudad (todos distintos)
const MSK = [0xf2c4a0, 0xd8a07a, 0x8a5a3a, 0xf4cfb6, 0xc68b5e, 0xeab08a, 0x6a4028, 0xf0b088];
const MHC = [0x1a120c, 0x6a3a1a, 0xc8a050, 0x3a2214, 0xa0a0a0, 0x8a5a2a, 0x2a1a10, 0xd8c8a0];
const MHS = ['fringe', 'spiky', 'swoop', 'bald', 'curly', 'fringe', 'swoop', 'bald'];
const MCOL = [0x2a4a7a, 0x8a2a2a, 0x3a5a3a, 0x4a4a52, 0xc86a1a, 0x1a1a24, 0x6a4a8a, 0x2a7a8a, 0xb0a080, 0x5a3a22];
export function makeMann(scene, i) { const skin = MSK[(i * 3 + 1) % MSK.length], hair = MHC[(i * 5 + 2) % MHC.length], st = MHS[(i * 7 + 3) % MHS.length], col = MCOL[(i * 3) % MCOL.length], sc = .94 + (i % 4) * .04;
  const kind = i % 4; const torso = kind === 0 ? coat(col) : kind === 1 ? strick(col, i % 2 === 0) : kind === 2 ? suitJ(col, [0xc8202a, 0x2a2a6a, 0x2a6a3a][i % 3]) : parka(col);
  const acc = [[], [o => flatcap(o.head, [0x5a4a3a, 0x2a2a2a][i % 2])], [beard(hair, .8)], [o => glasses(o.head)], [o => cap(o.head, MCOL[(i + 4) % MCOL.length], 0xffffff)], [beard(hair, 1), o => glasses(o.head)], [o => strickmuetze(o.head, MCOL[(i + 2) % MCOL.length], 0xffffff)]][i % 7];
  return fin(mk(scene, S({ seed: 8300 + i, scale: sc, skin, shirt: col, shirt2: col, cuffs: col, pants: [0x2a3a5a, 0x1a1a24, 0xc8b48a, 0x4a6aa8, 0x6a6a72, 0x3a4a3a][i % 6], shoes: [0x1a1a1a, 0x5a3a1a, 0xf4f4f4, 0x2a2a3a][i % 4], hair, hairBuild: hairS(hair, st),
    torsoDetail: torso, face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .2, brows: .5 } }), acc)); }
