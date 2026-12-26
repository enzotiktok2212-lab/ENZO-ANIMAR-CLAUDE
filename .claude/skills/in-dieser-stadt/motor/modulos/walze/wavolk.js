// WALZE — reparto (verano en el valle, todos con ropa para correr; mucho detalle en ropa y accesorios).
// Paul (yo, 10): el más lento del pueblo; redondito, gafas redondas, camiseta naranja con rayas y un «8» del dorsal torcido, pantalón corto azul,
//   calcetines altos, zapatillas rojas gastadas, polvo gris en la espalda y la nuca. Pelo castaño despeinado (3D).
// Oma Greta: moño gris, gafas, chaqueta lila de punto, falda larga verde oscuro, sombrero de paja con una flor; monta la cabra.
// Lotta (10): vestido amarillo de lunares blancos, coletas rubias (3D), zapatillas rosas, pulsera de la amistad.
// Tante Jana (novia): vestido blanco con falda larga, velo y corona de flores; zapatillas blancas para correr.
// Mirko (novio): traje negro, camisa blanca, pajarita roja, flor en la solapa, zapatillas de correr.
// Frau Kreide (maestra): blusa verde, falda marrón, gafas, moño pelirrojo, tiza y brocha.
// Herr y Frau Goldmann (los ricos): polo blanco con botones de oro, gafas de sol, reloj de oro / vestido rosa, pamela enorme, collar de perlas.
// Reporterin (chaqueta azul, melena rubia) y Kameramann (camiseta negra, gorra hacia atrás, auriculares).
// Bernd (el que se ríe): grandote, camiseta de tirantes, cinta en la frente, bigote.
// Läufer: cada uno con camiseta deportiva distinta, pantalón corto, cinta, gorra o visera, piel y pelo variados.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, shades, cap, headphones } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const stripesT = (a, b, n = 6, vert = false) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < n; i++) vert ? c.fillRect(i * w / n, 0, w / n / 2, h) : c.fillRect(0, i * h / n, w, h / n / 2); }, true);
const dotsT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.beginPath(); c.arc(x * 16 + (y % 2) * 8 + 4, y * 16 + 8, 3, 0, 7); c.fill(); } }, true);
const knitT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { c.beginPath(); c.moveTo(x * 8, y * 8); c.lineTo(x * 8 + 4, y * 8 + 8); c.lineTo(x * 8 + 8, y * 8); c.fill(); } }, true);

// ---------- accesorios ----------
const strawHat = (flower = 0xff3a6a) => o => { const m = mat(0xe8c870, { roughness: 1, map: stripesT('#e8c870', '#d0b050', 8) }); cyl(1.5, 1.5, .1, m, 24, o.head, 0, 1.22, -.04); const c = cyl(.75, .82, .6, m, 20, o.head, 0, 1.5, -.04); cyl(.84, .84, .18, mat(0x2a6ad8), 20, o.head, 0, 1.32, -.04); sphere(.24, mat(flower, { roughness: .7 }), o.head, .7, 1.4, .3, 8, 6); };
const sunHatBig = o => { const m = mat(0xffe0ec, { roughness: .9 }); cyl(2.2, 2.2, .1, m, 28, o.head, 0, 1.28, -.04); cyl(.78, .86, .7, m, 20, o.head, 0, 1.6, -.04); cyl(.88, .88, .22, mat(0xff4a8a), 20, o.head, 0, 1.36, -.04); };
const veil = o => { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .55, side: THREE.DoubleSide, roughness: .9, depthWrite: false })); v.position.set(0, -.2, -.85); v.rotation.x = .12; o.head.add(v); o.props.veil = v;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; sphere(.17, mat([0xffffff, 0xff9ab8, 0xffd8e8][i % 3], { roughness: .7 }), o.head, Math.cos(a) * .7, 1.28, Math.sin(a) * .66 - .04, 8, 6); } };
const headband = col => o => { box(1.42, .24, 1.3, mat(col, { roughness: .8 }), .08, o.head, 0, 1.0, 0); };
const pearls = sp => { for (let i = 0; i < 11; i++) { const a = -1.2 + i * .24; sphere(.09, mat(0xfff8f0, { roughness: .2, metalness: .2 }), sp, Math.sin(a) * .7, 1.95 - Math.cos(a) * .25, .56 + Math.cos(a) * .05, 6, 4); } };
const backCap = (col) => o => { cap(o.head, col); o.head.children[o.head.children.length - 1].rotation.y = Math.PI; };
// ---------- ropa ----------
const tee = (col, o = {}) => sp => { box(2.08, 2.06, 1.12, o.map ? M(o.map, .8) : mat(col, { roughness: .8 }), .12, sp, 0, 1.0, -.02); if (o.num) { box(1.0, .8, .05, mat(0xffffff), .04, sp, .15, 1.15, .58).rotation.z = -.12; } if (o.dust) for (const [x, y] of [[-.4, 1.4], [.3, .7], [.1, 1.8]]) { const d = box(.7, .5, .04, mat(0x9a948c, { roughness: 1, transparent: true, opacity: .55 }), .1, sp, x, y, -.6); } };
const dress = (map, col) => sp => { box(2.08, 2.06, 1.12, map ? M(map, .8) : mat(col, { roughness: .8 }), .12, sp, 0, 1.0, -.02); box(2.2, .3, 1.2, mat(0xffffff, { roughness: .8 }), .05, sp, 0, 1.95, 0); };
const suitT = (col, shirt, tie) => sp => { box(2.12, 2.08, 1.16, mat(col, { roughness: .5 }), .12, sp, 0, 1.0, -.02); box(.7, 1.5, .06, mat(shirt), .02, sp, 0, 1.3, .6); box(.5, .26, .1, mat(tie, { roughness: .5 }), .04, sp, 0, 1.9, .64); for (const s of [-1, 1]) { const l = box(.36, 1.3, .08, mat(col, { roughness: .4 }), .03, sp, s * .34, 1.4, .62); l.rotation.z = s * .3; } sphere(.18, mat(0xffffff, { roughness: .8 }), sp, -.6, 1.6, .64, 8, 6); };
const blazer = (col, inner) => sp => { box(2.12, 2.06, 1.14, mat(col, { roughness: .6 }), .12, sp, 0, 1.0, -.02); box(.8, 1.6, .06, mat(inner), .02, sp, 0, 1.3, .6); for (const y of [1.0, .5]) sphere(.08, mat(0xf2c030, { metalness: .9 }), sp, .25, y, .62, 6, 4); };
const polo = (col) => sp => { box(2.08, 2.06, 1.12, mat(col, { roughness: .6 }), .12, sp, 0, 1.0, -.02); box(1.0, .3, 1.16, mat(col), .08, sp, 0, 1.95, 0); for (const y of [1.75, 1.5]) sphere(.08, mat(0xf2c030, { metalness: .95, roughness: .15 }), sp, 0, y, .6, 6, 4); };
const tank = col => sp => { box(1.6, 2.06, 1.12, mat(col, { roughness: .8 }), .12, sp, 0, 1.0, -.02); };
const cardiganL = sp => { box(2.08, 2.04, 1.12, mat(0xf4ecd8, { roughness: .8 }), .12, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.82, 1.9, .14, M(knitT('#8a5aaa', '#7a4a9a'), 1), .06, sp, s * .6, 1.0, .58); box(2.12, 1.9, .5, M(knitT('#8a5aaa', '#7a4a9a'), 1), .1, sp, 0, 1.0, -.35); };
const ponyTail = col => o => { const m = mat(col, { roughness: .6 }); const p = sphere(.38, m, o.head, 0, 1.0, -.78, 10, 8); p.scale.set(.8, 1.3, .8); };
const bun = col => o => { sphere(.42, mat(col, { roughness: .6 }), o.head, 0, 1.42, -.4, 12, 8); };

export function makePaul(scene) { return mk(scene, S({ seed: 7701, scale: .8, headScale: 1.04, skin: 0xfadcc8, shirt: 0xff7a1a, shirt2: 0xff7a1a, cuffs: 0xffffff, pants: 0x2a4a9a, shorts: true, socks: 0xffffff, shoes: 0xd8202a, sole: 0xffffff,
  hair: 0x7a4a2a, hairBuild: () => {}, torsoDetail: tee(0xff7a1a, { map: stripesT('#ff7a1a', '#ffd23f', 5), num: true, dust: true }), face: { iris: '#4a7aa8', browColor: '#6a3a1a', blush: 1, freckles: 1 } }), [o => glasses(o.head)]); }
export function makeOma(scene) { return mk(scene, S({ seed: 7702, scale: .9, skin: 0xf4d0b8, shirt: 0xf4ecd8, shirt2: 0x8a5aaa, cuffs: 0x7a4a9a, pants: 0x2a4a3a, shoes: 0x5a3a2a, hair: 0xe8e8ec, hairBuild: hairS(0xe8e8ec, 'plain'), skirt: 0x2a4a3a,
  torsoDetail: cardiganL, face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .7, lips: '#b8606a' } }), [bun(0xe8e8ec), o => glasses(o.head), strawHat()]); }
export function makeLotta(scene) { return mk(scene, S({ seed: 7703, scale: .76, skin: 0xf8dcc8, shirt: 0xffd23f, shirt2: 0xf8dcc8, sleeveShort: true, cuffs: 0xffd23f, pants: 0xffd23f, shorts: true, socks: 0xffffff, shoes: 0xff6aa0, skirt: 0xffd23f,
  hair: 0xf0d070, hairBuild: () => {}, torsoDetail: dress(dotsT('#ffd23f', '#ffffff')), face: { iris: '#3a7aa8', browColor: '#d8b050', blush: 1 } }), []); }
export function makeTante(scene) { return mk(scene, S({ seed: 7704, scale: .98, skin: 0xf0c4a4, shirt: 0xffffff, shirt2: 0xf0c4a4, sleeveShort: true, cuffs: 0xffffff, pants: 0xffffff, shoes: 0xffffff, skirt: 0xfafafa,
  hair: 0x7a4a2a, hairBuild: () => {}, torsoDetail: dress(null, 0xffffff), face: { iris: '#4a7a4a', browColor: '#5a321a', blush: .8, lips: '#d0606a' } }), [veil]); }
export function makeMirko(scene) { return mk(scene, S({ seed: 7705, scale: 1.02, skin: 0xe8b48c, shirt: 0x141418, shirt2: 0x141418, cuffs: 0xffffff, pants: 0x141418, shoes: 0xffffff, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'swoop'),
  torsoDetail: suitT(0x141418, 0xffffff, 0xd81a2a), face: { iris: '#3a2410', browColor: '#2a1a10', blush: .5 } }), []); }
export function makeLehrerin(scene) { return mk(scene, S({ seed: 7706, scale: .98, skin: 0xf4d0b8, shirt: 0x2a8a5a, shirt2: 0x2a8a5a, cuffs: 0xffffff, pants: 0x6a4a2a, shoes: 0x3a2a1a, skirt: 0x6a4a2a, hair: 0xc8541a, hairBuild: hairS(0xc8541a, 'plain'),
  torsoDetail: blazer(0x2a8a5a, 0xffffff), face: { iris: '#3a7a4a', browColor: '#a8441a', blush: .6, freckles: 1, lips: '#c0606a' } }), [bun(0xc8541a), o => glasses(o.head)]); }
export function makeReich(scene) { return mk(scene, S({ seed: 7707, scale: 1.04, skin: 0xf0b890, shirt: 0xffffff, shirt2: 0xffffff, sleeveShort: true, cuffs: 0xffffff, pants: 0xe8dcc0, shoes: 0x8a5a2a, hair: 0xd8d8d8, hairBuild: hairS(0xd8d8d8, 'swoop'),
  torsoDetail: polo(0xffffff), face: { iris: '#3a5a7a', browColor: '#b8b8b8', blush: .9 } }), [o => shades(o.head)]); }
export function makeReiche(scene) { return mk(scene, S({ seed: 7708, scale: .98, skin: 0xf4d0b8, shirt: 0xff6aa0, shirt2: 0xf4d0b8, sleeveShort: true, cuffs: 0xff6aa0, pants: 0xff6aa0, shoes: 0xffffff, skirt: 0xff6aa0, hair: 0xf0d070, hairBuild: hairS(0xf0d070, 'long'),
  torsoDetail: sp => { dress(null, 0xff6aa0)(sp); pearls(sp); }, face: { iris: '#3a7aa8', browColor: '#c8a050', blush: .8, lips: '#e0406a' } }), [sunHatBig, o => shades(o.head, 0x2a1a1a, 0xf2c030)]); }
export function makeReporterin(scene) { return mk(scene, S({ seed: 7709, scale: .98, skin: 0xe8b48c, shirt: 0x1a4ab8, shirt2: 0x1a4ab8, cuffs: 0x1a4ab8, pants: 0x1a1a2a, shoes: 0x1a1a1a, hair: 0xf0d070, hairBuild: () => {},
  torsoDetail: blazer(0x1a4ab8, 0xffffff), face: { iris: '#3a6a8a', browColor: '#b89040', blush: .5, lips: '#c8506a' } }), []); }
export function makeKameramann(scene) { return mk(scene, S({ seed: 7710, scale: 1.02, skin: 0xc68b5e, shirt: 0x1a1a1e, shirt2: 0x1a1a1e, sleeveShort: true, cuffs: 0x1a1a1e, pants: 0x3a4a5a, shoes: 0x2a2a2a, hair: 0x1a1a1a, hairBuild: hairS(0x1a1a1a, 'plain'),
  torsoDetail: tee(0x1a1a1e), face: { iris: '#2a1a10', browColor: '#1a1a1a', blush: .3 } }), [backCap(0xd81a2a), o => headphones(o.head, 0x2a2a2a)]); }
export function makeBernd(scene) { return mk(scene, S({ seed: 7711, scale: 1.12, skin: 0xe8a878, shirt: 0x2ab8c8, shirt2: 0xe8a878, sleeveShort: true, cuffs: 0x2ab8c8, pants: 0x3a3a4a, shorts: true, socks: 0xffffff, shoes: 0x1a1a1a, hair: 0x3a2a1a, hairBuild: hairS(0x3a2a1a, 'bald'),
  torsoDetail: tank(0x2ab8c8), face: { iris: '#3a2a1a', browColor: '#3a2a1a', blush: .9 } }), [headband(0xff3a3a), o => mustache(o.head, 0x3a2a1a)]); }
// corredores del pueblo
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a, 0xd8d8d8];
const HS = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'plain', 'curly', 'pony', 'bun'];
const JK = [0x2a8ad8, 0xff5a85, 0x3ab86a, 0xffd23f, 0x8a5aff, 0xff8a2a, 0x2ad8c8, 0xd8202a, 0x1a3a8a, 0xf4f4f4, 0x9ae04a, 0xff4ad8];
export function makeLaeufer(scene, i, kid = false) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const skin = SK[r(1) % SK.length], hair = HC[r(2) % HC.length], st = HS[(i * 5 + 2) % HS.length];
  const sh = JK[(i * 3 + 1) % JK.length], sh2 = JK[(i * 7 + 5) % JK.length]; const map = [null, stripesT(hex(sh), hex(sh2), 5), null, stripesT(hex(sh), '#ffffff', 4, true), dotsT(hex(sh), hex(sh2))][i % 5];
  const acc = [[headband(sh2)], [o => cap(o.head, sh2)], [], [o => glasses(o.head)], [backCap(sh2)], [headband(0xffffff)], [o => shades(o.head)], []][i % 8];
  return mk(scene, S({ seed: 7800 + i, scale: kid ? .62 + (i % 4) * .05 : .94 + (i % 4) * .05, skin, shirt: sh, shirt2: i % 3 ? skin : sh, sleeveShort: i % 3 !== 0, cuffs: sh2, pants: [0x2a2a3a, 0x3a5a9a, 0x5a4a3a, 0x1a1a1a, 0xd8d8d8][i % 5], shorts: i % 4 !== 3, socks: [0xffffff, sh2, 0xffffff, null][i % 4],
    shoes: [0xffffff, 0xd8202a, 0x2a6ad8, 0xffd23f, 0x1a1a1a][i % 5], sole: 0xf4f4f4, skirt: (i % 7 === 2) ? sh : undefined,
    hair, hairBuild: hairS(hair, st), torsoDetail: tee(sh, { map }), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .8, freckles: i % 5 === 0 ? 1 : 0 } }), acc); }
export const HAIR = { paul: ['12254154663', { y: 0, tint: 0xc89070 }], lotta: ['12340233084', { y: -.12, tint: 0xfff0c0 }], tante: ['17266891295', { y: 0 }], reporterin: ['3780589016', { y: -.05 }] };
