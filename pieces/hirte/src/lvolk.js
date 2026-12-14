// LINIE — reparto humano.
// Ich (yo): la mascota del canal (sudadera con capucha amarillo-lima, gorra azul noche, auriculares al cuello) — vive justo en la línea.
// Oma Gerda (lado de los conejos): rebeca naranja zanahoria de punto con broche de conejo, falda verde, moño blanco, gafas; lleva una zanahoria.
// Luca (mejor amigo, lado de las patatas): sombrero de pescador amarillo, camiseta a rayas rojas y blancas, peto vaquero, zapatillas rojas.
// Bürgermeister Wendt: chaqué gris marengo con faja tricolor, cadena de alcalde dorada, bigote, sombrero de copa.
// Postbote: el de `zcast` (amarillo y azul) con su cartera.
import { THREE, mat, box, cyl, sphere, canvasTex, RNG } from './engine.js';
import { mk, hairS, glasses, mustache, cap, headphones } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const knitT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 2; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 6); c.lineTo(x + 8, y); c.stroke(); } }, true);
const stripes = (a, b, n = 8) => canvasTex(64, 64, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(0, i * h / n, w, h / n + 1); } }, true);
const denim = a => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(3); for (let i = 0; i < 500; i++) { c.fillStyle = r() > .5 ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.12)'; c.fillRect(r() * w, r() * h, 3, 1); } }, true);
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });

// sudadera de la mascota con bolsillo canguro, cordones y logo
const hood = col => sp => { const j = mat(col, { roughness: .8 }); box(2.2, 2.12, 1.2, j, .2, sp, 0, 1.0, -.02); box(1.4, .55, .1, j, .1, sp, 0, .45, .62); for (const s of [-1, 1]) cyl(.05, .05, .8, mat(0x1a1a1a), 6, sp, s * .22, 1.55, .64); const hd = box(1.7, .62, .66, j, .24, sp, 0, 2.0, -.58); hd.rotation.x = .3;
  const logo = new THREE.Mesh(new THREE.CircleGeometry(.36, 24), mat(0x1d2238)); logo.position.set(0, 1.25, .62); sp.add(logo); const st = new THREE.Mesh(new THREE.CircleGeometry(.2, 5), mat(0xffffff)); st.position.set(0, 1.25, .63); sp.add(st); };
const omaTop = sp => { const k = M(knitT('#f0782a', 'rgba(255,255,255,.22)'), 1); box(2.12, 2.06, 1.14, k, .16, sp, 0, 1.0, 0); box(.46, 1.9, .06, mat(0xfff4e8), .02, sp, 0, 1.0, .58); for (let q = 0; q < 4; q++) sphere(.07, mat(0x5a3a1a), sp, .3, .4 + q * .42, .62, 6, 4);
  // broche de conejo dorado
  const g = mat(0xe8c24a, { metalness: .9, roughness: .25 }); sphere(.16, g, sp, -.55, 1.6, .63, 10, 8); for (const s of [-1, 1]) { const e = cyl(.04, .05, .3, g, 6, sp, -.55 + s * .07, 1.85, .63); e.rotation.z = -s * .2; } };
const lucaTop = sp => { const st = M(stripes('#e8323a', '#ffffff', 10), .8); box(2.06, 2.04, 1.1, st, .14, sp, 0, 1.0, -.02); const d = M(denim('#3a5a9a'), .8); box(1.5, 1.3, .12, d, .05, sp, 0, .65, .58); box(1.9, .5, 1.16, d, .1, sp, 0, .25, 0);
  for (const s of [-1, 1]) { box(.26, 1.4, .08, d, .03, sp, s * .6, 1.35, .6); sphere(.08, mat(0xd8b040, { metalness: .9 }), sp, s * .6, 1.3, .66, 6, 4); } box(.5, .4, .06, d, .02, sp, 0, .75, .66); };
const mayorTop = sp => { const j = mat(0x4a4e58, { roughness: .45 }); box(2.08, 2.06, 1.1, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); for (const s of [-1, 1]) { const l = box(.42, 1.1, .08, j, .04, sp, s * .42, 1.55, .58); l.rotation.z = s * .32; }
  // faja tricolor en diagonal y cadena de alcalde
  for (let i = 0; i < 3; i++) { const b = box(.24, 2.8, .06, mat([0x1a1a1a, 0xd8202a, 0xf2c21a][i], { roughness: .5 }), .02, sp, -.18 + i * .2, 1.0, .64 + i * .01); b.rotation.z = .65; }
  const g = mat(0xe9c23a, { metalness: .9, roughness: .2, emissive: 0x5a4000, emissiveIntensity: .2 }); for (let i = 0; i < 13; i++) { const a = Math.PI + i / 12 * Math.PI; box(.2, .15, .08, g, .03, sp, Math.cos(a) * .74, 1.95 + Math.sin(a) * .7, .62); } const md = cyl(.34, .34, .08, g, 18, sp, 0, 1.18, .68); md.rotation.x = Math.PI / 2; };
const bucketHat = col => o => { const m = mat(col, { roughness: .8 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(.62, .74, .55, 22), m); c.position.y = 1.32; o.head.add(c); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.18, .08, 24), m); b.position.y = 1.08; b.rotation.x = .08; o.head.add(b); };
const topHat = o => { const m = mat(0x1a1a1e, { roughness: .4 }); cyl(.62, .62, 1.3, m, 22, o.head, 0, 1.75, 0); cyl(1.0, 1.0, .08, m, 24, o.head, 0, 1.12, 0); cyl(.64, .64, .22, mat(0xd8202a), 22, o.head, 0, 1.25, 0); };
const sneakers = col => o => { for (const lg of [o.lL, o.lR]) if (lg?.kn) { box(1.0, .2, 1.18, mat(0xffffff, { roughness: .5 }), .06, lg.kn, 0, -1.92, .12); } };

export function makeIch(scene) { const o = mk(scene, S({ seed: 2025, scale: .95, skin: 0xe8b48c, shirt: 0xd8f000, shirt2: 0xd8f000, cuffs: 0x1d2238, pants: 0x2a3446, shoes: 0xffffff, sole: 0xd8323a, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'swoop'),
  torsoDetail: hood(0xd8f000), face: { iris: '#5a3a1a', browColor: '#2a1a10', blush: .35 } }), [o => cap(o.head, 0x1d2238, 0xd8f000), o => headphones(o.head, 0x1d2238)]);
  o.head.children.slice(-3).forEach(m => { m.position.y -= 1.0; m.position.z -= .12; }); return o; }
export function makeOmaG(scene) { return mk(scene, S({ seed: 2101, scale: .84, skin: 0xf4d0b8, shirt: 0xf0782a, shirt2: 0xf0782a, cuffs: 0xd8601a, pants: 0x3a7a4a, shoes: 0x5a3a2a, hair: 0xf4f4f4, hairBuild: hairS(0xf4f4f4, 'bun'),
  skirt: 0x3a7a4a, torsoDetail: omaTop, face: { iris: '#5a7a9a', browColor: '#d8d8d8', blush: .6, lips: '#c8606a' } }), [o => glasses(o.head)]); }
export function makeLuca(scene) { return mk(scene, S({ seed: 2102, scale: .95, skin: 0xc8946a, shirt: 0xe8323a, shirt2: 0xe8323a, cuffs: 0xffffff, pants: 0x3a5a9a, shoes: 0xe8323a, sole: 0xffffff, hair: 0x1a1008, hairBuild: hairS(0x1a1008, 'plain'), sleeveShort: true,
  torsoDetail: lucaTop, face: { iris: '#3a2a1a', browColor: '#1a1008', blush: .25 } }), [bucketHat(0xf6d02a)]); }
export function makeWendt(scene) { return mk(scene, S({ seed: 2103, scale: 1.04, skin: 0xf0bc98, shirt: 0x4a4e58, shirt2: 0x4a4e58, cuffs: 0xffffff, pants: 0x2a2c34, shoes: 0x111111, hair: 0x8a8a8a, hairBuild: hairS(0x8a8a8a, 'plain'),
  torsoDetail: mayorTop, face: { iris: '#4a5a7a', browColor: '#6a6a6a', blush: .45 } }), [o => mustache(o.head, 0x6a6a6a), topHat]); }
