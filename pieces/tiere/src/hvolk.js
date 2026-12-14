// HIMMEL — reparto propio (distinto de la referencia):
// Ich (≈11): gorro de punto gris con borla, pelo rubio despeinado (pelo 3D), sudadera azul petróleo con una nube blanca, vaqueros, zapatillas blancas.
// Lotte (7): vestido amarillo con flores blancas, coletas castañas, COLLAR CON ESTRELLA dorada (el que le regalé), zapatos rojos.
// Oma: moño gris, gafas redondas, rebeca morada con botones, falda marrón, broche.
// Bürgermeister Brandt: traje azul marino, AMTSKETTE dorada, calvo con patillas grises, gafas, pajarita roja.
// Herbert (panadero): gorro blanco de panadero, delantal blanco con harina, bigote negro, brazos fuertes.
import { THREE, mat, box, cyl, sphere, textPlane } from './engine.js';
import { mk, hairS, glasses, mustache, hoodie } from './props.js';
import { strickmuetze } from './ebvolk.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const PI = Math.PI;

const wolkenHoodie = sp => { hoodie(0x1f6a86, 0xf4f4f4)(sp); const l = textPlane(.9, .6, 120, 80, (c, w, h) => { c.fillStyle = '#ffffff'; for (const [x, y, r] of [[30, 50, 22], [58, 38, 28], [88, 50, 22], [60, 56, 20]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }, .1); l.position.set(0, 1.35, .59); sp.add(l); };
export function makeIch(scene) { return fin(mk(scene, S({ seed: 9801, scale: .74, skin: 0xf4cfb0, shirt: 0x1f6a86, shirt2: 0x1f6a86, cuffs: 0x16506a, pants: 0x3a5a8a, shoes: 0xf4f4f4, sole: 0x2a2a2a, hair: 0xd8b060, hairBuild: hairS(0xd8b060, 'fringe'),
  torsoDetail: wolkenHoodie, face: { iris: '#3a7ab8', browColor: '#a8803a', blush: .45, freckles: 1 } }), [o => { o.props.muetze = strickmuetze(o.head, 0x8a8e96, 0xe8e8ec); }])); }

const sternKette = o => { const g = new THREE.Group(); g.position.set(0, 1.92, .56); o.spine.add(g); const ch = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 6, 30, PI), mat(0xffd23f, { metalness: .9, roughness: .2 })); ch.rotation.z = PI; g.add(ch);
  const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2, r = k % 2 ? .1 : .24; sh[k ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
  const st = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: .85, roughness: .2, emissive: 0x7a5a00, emissiveIntensity: .35 }));
  st.position.set(0, -.55, .02); g.add(st); o.props.kette = g; o.props.stern = st; };
const kleid = sp => { const k = new THREE.MeshStandardMaterial({ map: textPlane(1, 1, 128, 128, (c, w, h) => { c.fillStyle = '#f6c83a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { const x = (i * 37) % w, y = (i * 53) % h; c.fillStyle = '#ffffff'; for (let p = 0; p < 5; p++) { const a = p / 5 * PI * 2; c.beginPath(); c.arc(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 0, 7); c.fill(); } c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } }).material.map, roughness: .8 });
  box(2.08, 2.06, 1.1, k, .14, sp, 0, 1.02, 0); box(.7, .3, .1, mat(0xffffff), .05, sp, 0, 2.0, .56); };
export function makeLotte(scene) { const o = fin(mk(scene, S({ seed: 9802, scale: .56, skin: 0xf6d2b8, shirt: 0xf6c83a, shirt2: 0xf6d2b8, sleeveShort: true, cuffs: 0xf6c83a, pants: 0xf6d2b8, shorts: true, socks: 0xffffff, shoes: 0xd8323a, sole: 0x6a1a1a,
  skirt: 0xf6c83a, hair: 0x7a4a24, hairBuild: hairS(0x7a4a24, 'pony'), torsoDetail: kleid, face: { iris: '#5a3a1a', browColor: '#6a3a1a', blush: .6 } }), [sternKette]));
  const hm = mat(0x7a4a24, { roughness: .6 }); for (const s of [-1, 1]) { const t = sphere(.42, hm, o.head, s * .9, .85, -.1, 10, 8); t.scale.set(.8, 1.3, .8); box(.3, .3, .3, mat(0xd8323a), .1, o.head, s * .78, 1.25, -.05); } return o; }
const rebeca = sp => { const j = mat(0x6a3a8a, { roughness: .9 }); box(2.12, 2.06, 1.14, j, .16, sp, 0, 1.02, 0); box(.5, 1.9, .06, mat(0xe8dcc8), .02, sp, 0, 1.1, .58); for (let k = 0; k < 4; k++) sphere(.08, mat(0xd9a531, { metalness: .8 }), sp, .32, .5 + k * .42, .6, 8, 6);
  const br = sphere(.16, mat(0x3ab8a8, { metalness: .6, roughness: .2 }), sp, -.55, 1.6, .6, 10, 8); br.scale.z = .5; };
export function makeOma(scene) { return fin(mk(scene, S({ seed: 9803, scale: .84, skin: 0xeec4a4, shirt: 0x6a3a8a, shirt2: 0x6a3a8a, cuffs: 0x5a2a7a, pants: 0x6a4a2a, skirt: 0x6a4a2a, shoes: 0x3a2a1a, hair: 0xcfcfd4, hairBuild: hairS(0xcfcfd4, 'bun'),
  torsoDetail: rebeca, face: { iris: '#6a8aa8', browColor: '#b8b8c0', blush: .5, bags: .25 } }), [o => glasses(o.head)])); }
const amtskette = sp => { const j = mat(0x1a2440, { roughness: .45 }); box(2.1, 2.06, 1.12, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); box(.5, .22, .08, mat(0xd8202a), .03, sp, 0, 1.95, .6);
  const c = new THREE.Mesh(new THREE.TorusGeometry(.78, .09, 8, 36, PI), mat(0xffd23f, { metalness: .9, roughness: .15, emissive: 0x5a4000, emissiveIntensity: .25 })); c.rotation.z = PI; c.position.set(0, 2.0, .6); sp.add(c);
  for (let k = 0; k < 9; k++) { const a = PI + k / 8 * PI; sphere(.12, mat(0xffd23f, { metalness: .9, roughness: .15 }), sp, Math.cos(a) * .78, 2.0 + Math.sin(a) * .78, .64, 8, 6); }
  const med = cyl(.32, .32, .1, mat(0xffd23f, { metalness: .9, roughness: .15, emissive: 0x5a4000, emissiveIntensity: .3 }), 20, sp, 0, 1.12, .66); med.rotation.x = PI / 2; };
export function makeBuergermeister(scene) { return fin(mk(scene, S({ seed: 9804, scale: 1.0, skin: 0xe8b890, shirt: 0x1a2440, shirt2: 0x1a2440, cuffs: 0x121a30, pants: 0x1a2440, shoes: 0x14141a, hair: 0x9a9aa0, hairBuild: hairS(0x9a9aa0, 'bald'),
  torsoDetail: amtskette, face: { iris: '#4a5a6a', browColor: '#8a8a90', blush: .45 } }), [o => glasses(o.head), o => mustache(o.head, 0x9a9aa0)])); }
const baecker = sp => { box(2.1, 2.06, 1.12, mat(0xf8f6f0, { roughness: .7 }), .14, sp, 0, 1.02, 0); box(1.7, 1.9, .08, mat(0xffffff, { roughness: .9 }), .02, sp, 0, .8, .58); for (let k = 0; k < 6; k++) { const f = sphere(.12, mat(0xf4f0e0, { roughness: 1 }), sp, -.5 + k * .2, .5 + (k % 3) * .3, .63, 6, 4); f.scale.z = .3; } };
export function makeHerbert(scene) { return fin(mk(scene, S({ seed: 9805, scale: 1.05, skin: 0xf0c098, shirt: 0xf8f6f0, shirt2: 0xf0c098, sleeveShort: true, cuffs: 0xf8f6f0, pants: 0x3a3a44, shoes: 0x1a1a1a, hair: 0x2a1a14, hairBuild: hairS(0x2a1a14, 'fringe'),
  torsoDetail: baecker, face: { iris: '#3a2a1a', browColor: '#2a1a14', blush: .55 } }), [o => mustache(o.head, 0x2a1a14), o => { const g = new THREE.Group(); g.position.set(0, 1.3, 0); o.head.add(g); cyl(.78, .7, .5, mat(0xffffff, { roughness: .9 }), 16, g, 0, 0, 0); for (let k = 0; k < 5; k++) sphere(.5, mat(0xffffff, { roughness: .9 }), g, Math.cos(k * 1.26) * .45, .6, Math.sin(k * 1.26) * .45, 10, 8); }])); }
