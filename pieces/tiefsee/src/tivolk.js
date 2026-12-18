// TIEFSEE — reparto de Korallenheim.
// Jonas (yo, 15): sudadera turquesa con rayas amarillas en las mangas y un pez linterna bordado, vaqueros oscuros, zapatillas blancas y naranjas, pelo castaño revuelto.
// Lotte (8): impermeable amarillo con capucha, mallas rosas, botas rojas, coletas pelirrojas, pecas; siempre con su cuaderno de dibujo de medusas.
// Mira (15): piel oscura, pelo rizado y voluminoso, gafas redondas, chaqueta lila con chapa de la escuela, tablet.
// Doktor Brandt (jefa de la central de aguas): moño gris, bata blanca con cuello azul, auriculares con micro, gafas.
// Papa (granja de algas): barba castaña, peto verde, gorra, botas de goma amarillas.
// Kapitän Hollmann: barba blanca, gorra de capitán azul marino, mono naranja de piloto.
// Tripulación (monos naranjas y cascos), vecinos con ropa de abrigo de colores, niños, profesoras y abuelas.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, cap, headphones } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const stripesT = (a, b, n = 6, vert = false) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < n; i++) vert ? c.fillRect(i * w / n, 0, w / n / 2, h) : c.fillRect(0, i * h / n, w, h / n / 2); }, true);

// ---------- ropa ----------
// sudadera turquesa con bolsillo canguro, cordones y un pez linterna bordado en el pecho
const fishT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#16a3a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(60, 60, 26, 16, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(84, 60); c.lineTo(104, 46); c.lineTo(104, 74); c.closePath(); c.fill();
  c.fillStyle = '#0e1a2a'; c.beginPath(); c.arc(46, 56, 4, 0, 7); c.fill(); c.strokeStyle = '#ffd23f'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 44); c.quadraticCurveTo(40, 22, 30, 26); c.stroke(); c.fillStyle = '#fff6a0'; c.beginPath(); c.arc(30, 26, 6, 0, 7); c.fill(); });
const hoodie = sp => { box(2.12, 2.06, 1.16, mat(0x16a3a8, { roughness: .9 }), .16, sp, 0, 1.0, -.02); const f = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), M(fishT)); f.position.set(-.45, 1.4, .6); sp.add(f);
  box(1.3, .62, .1, mat(0x128a8e, { roughness: .9 }), .06, sp, 0, .45, .6); for (const s of [-1, 1]) cyl(.035, .035, .55, mat(0xffffff), 6, sp, s * .22, 1.62, .62); box(1.7, .42, 1.2, mat(0x128a8e, { roughness: .9 }), .14, sp, 0, 1.95, -.2); };
const raincoat = sp => { box(2.14, 2.1, 1.18, new THREE.MeshPhysicalMaterial({ color: 0xffcf1a, roughness: .25, clearcoat: .7 }), .16, sp, 0, 1.0, -.02); for (const y of [1.55, 1.1, .65]) cyl(.1, .1, .08, mat(0xd8202a), 10, sp, .1, y, .62).rotation.x = Math.PI / 2;
  const h = new THREE.Mesh(new THREE.SphereGeometry(.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xffcf1a, roughness: .25, clearcoat: .7, side: THREE.DoubleSide })); h.rotation.x = -1.9; h.position.set(0, 1.95, -.55); h.scale.set(1, .8, .7); sp.add(h); };
const jacketL = sp => { box(2.12, 2.06, 1.16, mat(0x8a4ad8, { roughness: .7 }), .16, sp, 0, 1.0, -.02); box(.12, 1.9, .1, mat(0xd8d8e8, { metalness: .6, roughness: .3 }), .02, sp, 0, 1.0, .6);
  cyl(.2, .2, .06, mat(0xffd23f), 14, sp, .6, 1.55, .62).rotation.x = Math.PI / 2; box(2.2, .3, 1.22, mat(0x6a2ab8), .08, sp, 0, 1.9, 0); };
const labcoat = sp => { box(2.16, 2.08, 1.2, mat(0xf8f8f4, { roughness: .6 }), .16, sp, 0, 1.0, -.02); for (const s of [-1, 1]) { const l = box(.55, 1.2, .1, mat(0x2a6ad8, { roughness: .6 }), .04, sp, s * .38, 1.5, .62); l.rotation.z = s * .25; }
  box(.5, .35, .08, mat(0xeaeaea), .02, sp, .6, .9, .64); cyl(.04, .04, .4, mat(0x1a4ad8), 6, sp, .55, 1.05, .66); cyl(.04, .04, .4, mat(0xd8202a), 6, sp, .68, 1.05, .66);
  const id = new THREE.Mesh(new THREE.PlaneGeometry(.4, .52), M(canvasTex(64, 84, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a6ad8'; c.fillRect(0, 0, w, 18); c.fillStyle = '#8aa8c8'; c.fillRect(16, 26, 32, 30); c.fillStyle = '#333'; c.fillRect(10, 64, 44, 6); }))); id.position.set(-.55, 1.35, .64); sp.add(id); };
const overalls = sp => { box(2.1, 2.04, 1.14, mat(0xe8e0cc, { roughness: .9 }), .14, sp, 0, 1.0, -.02); box(1.5, 1.3, .1, mat(0x2a8a4a, { roughness: .8 }), .06, sp, 0, .75, .6); for (const s of [-1, 1]) box(.26, 1.0, .1, mat(0x2a8a4a, { roughness: .8 }), .03, sp, s * .55, 1.55, .6);
  box(2.14, .7, 1.18, mat(0x2a8a4a, { roughness: .8 }), .1, sp, 0, .3, 0); for (const s of [-1, 1]) sphere(.09, mat(0xd8c040, { metalness: .7, roughness: .3 }), sp, s * .55, 1.98, .66, 8, 6); };
const pilot = col => sp => { box(2.14, 2.08, 1.18, mat(col, { roughness: .75 }), .16, sp, 0, 1.0, -.02); box(.1, 1.9, .1, mat(0x3a3a3a), .02, sp, 0, 1.0, .62);
  box(.62, .4, .08, mat(0x1a2a4a), .02, sp, -.55, 1.45, .63); for (const y of [.7, 1.25]) box(2.18, .12, 1.22, mat(0xd8e0e8, { metalness: .5, roughness: .2, emissive: 0x303030 }), .02, sp, 0, y, 0); };
const sweater = (a, b) => sp => { box(2.1, 2.04, 1.14, M(stripesT(hex(a), hex(b), 5)), .14, sp, 0, 1.0, -.02); box(1.1, .24, .1, mat(b), .04, sp, 0, 1.92, .58); };
const parka = col => sp => { box(2.2, 2.1, 1.22, mat(col, { roughness: .8 }), .18, sp, 0, 1.0, -.02); box(.1, 1.9, .1, mat(0x2a2a2a), .02, sp, 0, 1.0, .64); box(2.0, .5, 1.3, mat(0xd8cbb0, { roughness: 1 }), .2, sp, 0, 1.95, -.05);
  for (const s of [-1, 1]) box(.6, .5, .1, mat(col, { roughness: .8 }), .04, sp, s * .5, .55, .64); };
const cardigan = (col = 0x9a6aa8) => sp => { box(2.08, 2.04, 1.12, mat(0xf4ecd8, { roughness: .8 }), .12, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.82, 1.9, .14, mat(col, { roughness: 1 }), .06, sp, s * .6, 1.0, .58); box(2.12, 1.9, .5, mat(col, { roughness: 1 }), .1, sp, 0, 1.0, -.35); };

// ---------- accesorios ----------
const pigtails = (col, bow) => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { const p = sphere(.36, m, o.head, s * .92, .85, -.15, 10, 8); p.scale.set(.8, 1.5, .8); sphere(.15, mat(bow), o.head, s * .8, 1.1, -.15, 6, 4); } };
const bun = col => o => { sphere(.46, mat(col, { roughness: .6 }), o.head, 0, 1.42, -.42, 12, 8); };
const beard = col => o => { const m = mat(col, { roughness: 1 }); box(1.5, .7, .5, m, .25, o.head, 0, -.42, .5); box(1.66, .5, .9, m, .2, o.head, 0, -.15, .1); box(.9, .2, .2, m, .08, o.head, 0, -.02, .72); };
const capitan = o => { const g = new THREE.Group(); g.position.set(0, 1.25, 0); o.head.add(g); cyl(.86, .8, .52, mat(0x1a2440, { roughness: .6 }), 24, g, 0, .26, 0); cyl(1.0, .96, .2, mat(0xf4f4f4, { roughness: .6 }), 24, g, 0, .62, -.05);
  box(1.2, .08, .7, mat(0x0a0a0a, { roughness: .2 }), .03, g, 0, .02, .74).rotation.x = .25; box(.5, .26, .06, mat(0xf0c030, { metalness: .8, roughness: .3 }), .02, g, 0, .32, .82); box(1.6, .06, .06, mat(0xf0c030, { metalness: .8, roughness: .3 }), 0, g, 0, .08, .8); };
const hardhat = col => o => { const g = new THREE.Group(); g.position.set(0, 1.18, 0); o.head.add(g); const d = new THREE.Mesh(new THREE.SphereGeometry(.92, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .6 })); g.add(d);
  cyl(1.08, 1.08, .08, d.material, 24, g, 0, .02, .08); box(.2, .5, 1.8, d.material, .06, g, 0, .55, 0); sphere(.14, mat(0xffffff, { emissive: 0xfff4c0, emissiveIntensity: 1.2 }), g, 0, .45, .86, 8, 6); };
const headset = o => { const m = mat(0x1a1a1a, { roughness: .4 }); const b = new THREE.Mesh(new THREE.TorusGeometry(.95, .07, 6, 20, Math.PI), m); b.position.set(0, .75, 0); o.head.add(b); for (const s of [-1, 1]) cyl(.28, .28, .2, m, 14, o.head, s * .95, .7, 0).rotation.z = Math.PI / 2;
  const arm = cyl(.035, .035, .9, m, 6, o.head, .78, .35, .45); arm.rotation.x = 1.2; arm.rotation.z = -.5; sphere(.09, mat(0x3a3a3a), o.head, .5, .1, .82, 8, 6); };
const beanieH = col => o => { const b = sphere(.82, mat(col, { roughness: 1 }), o.head, 0, 1.1, -.04, 16, 10); b.scale.y = .78; box(1.66, .34, 1.52, mat(0xf4f4f4, { roughness: 1 }), .14, o.head, 0, .9, -.04); sphere(.24, mat(0xf4f4f4, { roughness: 1 }), o.head, 0, 1.74, -.05, 8, 6); };
const backpack = col => o => { const g = new THREE.Group(); o.spine?.add?.(g); if (!o.spine) return; g.position.set(0, 1.0, -.8); box(1.5, 1.6, .7, mat(col, { roughness: .8 }), .2, g, 0, 0, 0); box(1.2, .6, .2, mat(0x2a2a2a), .1, g, 0, -.4, -.4); };

// ---------- protagonistas ----------
export const HAIR = { jonas: ['12401269941', { tint: 0x7a4a2a, y: -.02 }], mira: ['4829021752', { tint: 0x3a2418, y: .02, scale: 1.18 }], papa: ['5435023554', { tint: 0x8a5a3a }], lotte: ['12340233084', { tint: 0xf08a3a, y: -.1 }] };
export function makeJonas(scene) { return mk(scene, S({ seed: 7101, scale: .9, skin: 0xf2c8a8, shirt: 0x16a3a8, shirt2: 0x16a3a8, cuffs: 0xffd23f, pants: 0x2a3a5a, shoes: 0xf4f4f4, sole: 0xff7a1a,
  hair: 0x7a4a2a, hairBuild: () => {}, torsoDetail: hoodie, face: { iris: '#3a6a4a', browColor: '#5a3418', blush: .35 } }), []); }
export function makeLotte(scene) { return mk(scene, S({ seed: 7102, scale: .64, skin: 0xfad8c4, shirt: 0xffcf1a, shirt2: 0xffcf1a, cuffs: 0xffcf1a, pants: 0xff7ab0, shoes: 0xd8202a, sole: 0x8a1010,
  hair: 0xe0742a, hairBuild: hairS(0xe0742a, 'fringe'), torsoDetail: raincoat, face: { iris: '#3a7aa8', browColor: '#c86020', blush: .9, freckles: 1 } }), [pigtails(0xe0742a, 0x2ad8c8)]); }
export function makeMira(scene) { return mk(scene, S({ seed: 7103, scale: .88, skin: 0x7a4a30, shirt: 0x8a4ad8, shirt2: 0x8a4ad8, cuffs: 0x6a2ab8, pants: 0x2a2a3a, shoes: 0xffd23f, sole: 0xffffff,
  hair: 0x2a1a10, hairBuild: () => {}, torsoDetail: jacketL, face: { iris: '#2a1a10', browColor: '#1a0e08', blush: .2, lips: '#8a3a3a' } }), [o => glasses(o.head)]); }
export function makeBrandt(scene) { return mk(scene, S({ seed: 7104, scale: 1.0, skin: 0xf0c8ac, shirt: 0xf8f8f4, shirt2: 0xf8f8f4, cuffs: 0x2a6ad8, pants: 0x2a3448, shoes: 0x1a1a1a,
  hair: 0xb8b8c0, hairBuild: hairS(0xb8b8c0, 'plain'), torsoDetail: labcoat, face: { iris: '#4a6a8a', browColor: '#8a8a90', blush: .2, lips: '#b0585a' } }), [bun(0xb8b8c0), o => glasses(o.head), headset]); }
export function makePapa(scene) { return mk(scene, S({ seed: 7105, scale: 1.06, skin: 0xe8b890, shirt: 0xe8e0cc, shirt2: 0x2a8a4a, cuffs: 0xe8e0cc, pants: 0x2a8a4a, shoes: 0xffcf1a, sole: 0x8a6a10,
  hair: 0x6a4024, hairBuild: () => {}, torsoDetail: overalls, face: { iris: '#3a6a4a', browColor: '#5a3418', blush: .35 } }), [beard(0x6a4024), o => cap(o.head, 0x2a8a4a, 0xffffff)]); }
export function makeHollmann(scene) { return mk(scene, S({ seed: 7106, scale: 1.04, skin: 0xe8b090, shirt: 0xff7a1a, shirt2: 0xff7a1a, cuffs: 0x3a3a3a, pants: 0xff7a1a, shoes: 0x2a2a2a,
  hair: 0xf0f0f0, hairBuild: hairS(0xf0f0f0, 'bald'), torsoDetail: pilot(0xff7a1a), face: { iris: '#3a5a7a', browColor: '#e8e8e8', blush: .5 } }), [beard(0xf4f4f4), capitan]); }

// ---------- extras ----------
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a, 0x6a4028];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a, 0xb8b8b8];
const HS = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'plain', 'swoop'];
const COL = [0x2a8ad8, 0xff5a85, 0x3ab86a, 0xffd23f, 0x8a5aff, 0xff8a2a, 0x2ad8c8, 0xd8202a, 0x1a4a8a, 0xe8e0c8];
// vecinos (adultos) con parkas, jerséis y chaquetas de colores
export function makeBuerger(scene, i) { const skin = SK[(i * 5 + 1) % SK.length], hair = HC[(i * 3 + 2) % 6], c1 = COL[(i * 3 + 1) % COL.length], c2 = COL[(i * 7 + 4) % COL.length];
  const top = [parka(c1), sweater(c1, c2), cardigan(c1), undefined][i % 4];
  return mk(scene, S({ seed: 7400 + i, scale: .96 + (i % 4) * .04, skin, shirt: c1, shirt2: c1, cuffs: c2, pants: [0x2a3a5a, 0x3a3a4a, 0x4a3a2a, 0x5a5a62][i % 4], shoes: [0x2a2a2a, 0x8a5a2a, 0xf4f4f4][i % 3],
    skirt: i % 5 === 1 ? c2 : undefined, hair, hairBuild: hairS(hair, ['plain', 'long', 'swoop', 'bald', 'spiky', 'long'][i % 6]), torsoDetail: top, face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .25 } }),
    [[], [o => glasses(o.head)], [o => mustache(o.head, hair)], [beanieH(c2)], [], [o => cap(o.head, c2, 0xffffff)]][i % 6]); }
// niños con abrigos y gorros
export function makeKid(scene, i) { const skin = SK[(i * 7 + 3) % SK.length], hair = HC[(i * 5 + 1) % 6], c1 = COL[(i * 5 + 2) % COL.length], c2 = COL[(i * 3 + 7) % COL.length];
  return mk(scene, S({ seed: 7500 + i, scale: .62 + (i % 5) * .05, skin, shirt: c1, shirt2: c1, cuffs: c2, pants: [0x2a3a5a, 0xd8c49a, 0x2a2a32, 0xff7ab0][i % 4], shoes: [0xf4f4f4, 0x2a6ad8, 0xd8323a, 0xffd23f][i % 4],
    hair, hairBuild: hairS(hair, HS[(i * 3 + 1) % HS.length]), torsoDetail: [parka(c1), sweater(c1, c2), undefined][i % 3], face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .6 } }),
    [[], [o => cap(o.head, c2, 0xffffff)], [pigtails(hair, c2)], [beanieH(c2)], []][i % 5]); }
// tripulación: monos naranjas o azules, casco de obra con linterna
export function makeCrew(scene, i) { const skin = SK[(i * 3 + 2) % SK.length], col = [0xff7a1a, 0x2a6ad8, 0xff7a1a, 0xffd23f][i % 4];
  return mk(scene, S({ seed: 7600 + i, scale: 1.0, skin, shirt: col, shirt2: col, cuffs: 0x3a3a3a, pants: col, shoes: 0x2a2a2a, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'bald'), torsoDetail: pilot(col), face: { iris: '#3a2410', browColor: '#2a1a10', blush: .3 } }),
    [hardhat([0xffd23f, 0xf4f4f4, 0xff3a2a][i % 3])]); }
// profesoras / técnicos de la sala de control
export function makeTech(scene, i) { const skin = SK[(i * 5 + 4) % SK.length], hair = HC[(i * 3) % 6], col = [0x1a4a8a, 0x3a5a6a, 0x2a6a8a][i % 3];
  return mk(scene, S({ seed: 7700 + i, scale: 1.0, skin, shirt: col, shirt2: col, cuffs: 0xd8e0e8, pants: 0x2a2a32, shoes: 0x1a1a1a, hair, hairBuild: hairS(hair, ['plain', 'long', 'swoop', 'spiky'][i % 4]), torsoDetail: pilot(col), face: { iris: '#3a2410', browColor: hex(hair), blush: .25 } }),
    [headset, ...(i % 2 ? [o => glasses(o.head)] : [])]); }
// abuelas (van en silla de ruedas en la evacuación)
export function makeOma(scene, i) { const skin = SK[(i * 2) % 5], col = [0x9a6aa8, 0xd87a8a, 0x6a9ab8][i % 3];
  return mk(scene, S({ seed: 7800 + i, scale: .92, skin, shirt: 0xf4ecd8, shirt2: col, cuffs: col, pants: 0x4a4a5a, shoes: 0x3a2a2a, hair: 0xe0e0e4, hairBuild: hairS(0xe0e0e4, 'plain'), skirt: 0x5a4a6a,
    torsoDetail: cardigan(col), face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .5, lips: '#b8606a' } }), [bun(0xe0e0e4), o => glasses(o.head)]); }
export { backpack };
