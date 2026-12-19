// GOLDBERG — reparto humano.
// Ich: la mascota del canal (sudadera lima) con mochila de excursión roja.
// Der Alte (Opa Kuno): buscador de 31 años: barba blanca larguísima, sombrero de explorador caqui, chaleco con bolsillos, bastón.
// Sucherin Jale: buscadora con gorro de lana mostaza, chaqueta cortavientos turquesa, prismáticos al cuello.
// Salzverkäufer Herr Pökel: delantal azul de rayas, bigote, gorra de marinero.
import { THREE, mat, box, cyl, sphere, canvasTex, RNG } from './engine.js';
import { mk, hairS, mustache, glasses } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const stripes = (a, b, n = 8) => canvasTex(64, 64, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * w / n, 0, w / n + 1, h); } }, true);
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });

// mochila de excursión (se pega al torso)
export function rucksack(ch, col = 0xd8322a) { const g = new THREE.Group(); const m = mat(col, { roughness: .75 }), dk = mat(0x2a2a2a, { roughness: .6 });
  box(1.7, 2.1, .9, m, .3, g, 0, 1.1, -1.0); box(1.3, .8, .4, m, .15, g, 0, .6, -1.5); box(1.8, .5, .9, mat(0x2a5a3a), .2, g, 0, 2.4, -1.0);
  for (const s of [-1, 1]) box(.22, 2.1, .14, dk, .05, g, s * .6, 1.1, .58); cyl(.4, .4, 1.9, mat(0x3a7a4a, { roughness: .8 }), 12, g, 0, 2.55, -1.0).rotation.z = Math.PI / 2;
  ch.spine?.add?.(g) ?? ch.torso?.add(g); return g; }
const vest = sp => { const k = mat(0xb8a070, { roughness: .9 }); box(2.12, 2.04, 1.14, mat(0xe8e0c8, { roughness: .8 }), .14, sp, 0, 1.0, 0); for (const s of [-1, 1]) { box(.86, 1.9, .1, k, .05, sp, s * .58, 1.0, .58); box(.5, .45, .08, k, .04, sp, s * .58, .7, .64); box(.5, .4, .08, k, .04, sp, s * .58, 1.45, .64); } };
const beard = col => o => { const m = mat(col, { roughness: .9 }); const b = box(1.1, 1.6, .5, m, .25, o.head, 0, -.15, .55); const t = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.4, 10), m); t.rotation.x = Math.PI; t.position.set(0, -1.4, .6); o.head.add(t); mustache(o.head, col); };
const explorer = o => { const m = mat(0xb8a070, { roughness: .85 }); cyl(1.25, 1.25, .1, m, 24, o.head, 0, 1.1, 0); const c = cyl(.68, .72, .6, m, 20, o.head, 0, 1.42, 0); cyl(.74, .74, .16, mat(0x5a3a1a), 20, o.head, 0, 1.2, 0); };
const beanie = col => o => { const m = mat(col, { roughness: 1 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 10, 0, 6.283, 0, 1.4), m); c.position.y = .95; o.head.add(c); cyl(.78, .78, .3, m, 20, o.head, 0, 1.0, 0); sphere(.22, m, o.head, 0, 1.75, 0, 10, 8); };
const windbreaker = sp => { const j = mat(0x1ab8b0, { roughness: .45 }); box(2.1, 2.06, 1.14, j, .16, sp, 0, 1.0, -.02); box(.08, 1.9, .06, mat(0x1a1a1a), 0, sp, 0, 1.0, .6); box(2.12, .3, 1.16, mat(0x1a3a5a), .1, sp, 0, 1.75, 0);
  // prismáticos colgando
  for (const s of [-1, 1]) { const b = cyl(.2, .2, .6, mat(0x1a1a1a, { roughness: .4 }), 10, sp, s * .24, 1.25, .78); b.rotation.x = Math.PI / 2; } };
const apron = sp => { box(2.08, 2.04, 1.1, mat(0xf4f4f4, { roughness: .8 }), .12, sp, 0, 1.0, -.02); box(1.7, 1.9, .1, M(stripes('#2a5ad8', '#ffffff', 10), .8), .04, sp, 0, .9, .58); box(.7, .4, .08, mat(0x2a5ad8), .02, sp, 0, .7, .64); };
const sailorCap = o => { const m = mat(0x1d2238, { roughness: .6 }); cyl(.8, .74, .45, m, 22, o.head, 0, 1.25, 0); cyl(.82, .82, .12, mat(0xffffff), 22, o.head, 0, 1.08, 0); const v = box(1.0, .08, .55, mat(0x111111, { roughness: .3 }), .04, o.head, 0, 1.06, .7); v.rotation.x = .2; };

export function makeAlter(scene) { return mk(scene, S({ seed: 3101, scale: .9, skin: 0xe8b898, shirt: 0xe8e0c8, shirt2: 0xe8e0c8, cuffs: 0xb8a070, pants: 0x6a5a3a, shoes: 0x4a2a1a, hair: 0xf2f2f2, hairBuild: hairS(0xf2f2f2, 'plain'),
  torsoDetail: vest, face: { iris: '#4a6a8a', browColor: '#e8e8e8', blush: .5 } }), [beard(0xf4f4f4), explorer, o => glasses(o.head)]); }
export function makeJale(scene) { return mk(scene, S({ seed: 3102, scale: .9, skin: 0xa86a42, shirt: 0x1ab8b0, shirt2: 0x1ab8b0, cuffs: 0x1a3a5a, pants: 0x2a2e3a, shoes: 0xf2a43c, sole: 0xffffff, hair: 0x1a0e08, hairBuild: hairS(0x1a0e08, 'long'),
  torsoDetail: windbreaker, face: { iris: '#3a2210', browColor: '#1a0e08', blush: .4, lips: '#b8504a' } }), [beanie(0xe8b020)]); }
export function makePoekel(scene) { return mk(scene, S({ seed: 3103, scale: 1.0, skin: 0xf4c8a8, shirt: 0xf4f4f4, shirt2: 0xf4f4f4, cuffs: 0x2a5ad8, pants: 0x2a3446, shoes: 0x1a1a1a, hair: 0x8a5a2a, hairBuild: hairS(0x8a5a2a, 'plain'),
  torsoDetail: apron, face: { iris: '#4a6a3a', browColor: '#6a4a2a', blush: .55 } }), [o => mustache(o.head, 0x8a5a2a), sailorCap]); }
// pala de buscador (para extras)
export function schaufel(par) { const g = new THREE.Group(); par.add(g); cyl(.09, .09, 4.2, mat(0xb07a45, { roughness: .8 }), 6, g, 0, 0, 0); const b = box(.9, 1.1, .08, mat(0x9aa4ae, { metalness: .8, roughness: .3 }), .05, g, 0, -2.5, 0); return g; }
