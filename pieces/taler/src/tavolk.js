// TALER — reparto (todos con ropa de invierno; pelo 3D de verdad con ponPelo)
// Tim (16, narrador): pelo castaño despeinado, parka verde oliva con capucha de borrego, bufanda mostaza, vaqueros, botas.
// Emma (9): pelo rubio, gorro de lana rosa con pompón, plumas rosa, leotardos, botas blancas.
// Mama: abrigo rojo burdeos largo con cinturón, pelo castaño recogido. Papa (Frank): barba, chaqueta de cuero marrón con cuello de borrego, jersey.
// Herr Krause (vecino de enfrente): mayor, barba gris, gorra de cazador, chaqueta de camuflaje.
// Frau Winter (vecina): pelo blanco, gafas, chal lila, delantal. Bürgermeister Graf: abrigo negro largo, bufanda roja, cadena de alcalde dorada, pelo engominado.
// Rudi Kessler: grande, calvo con barba pelirroja, chaqueta de leñador a cuadros verdes, gorro de lana.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const plaid = (a, b, c2 = null) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < 4; i++) { c.globalAlpha = .6; c.fillRect(i * 16, 0, 7, h); c.fillRect(0, i * 16, w, 7); } if (c2) { c.fillStyle = c2; c.globalAlpha = .5; for (let i = 0; i < 4; i++) { c.fillRect(i * 16 + 11, 0, 1, h); c.fillRect(0, i * 16 + 11, w, 1); } } c.globalAlpha = 1; }, true);
const knit = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 2; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 6); c.lineTo(x + 8, y); c.stroke(); } }, true);
const camo = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#5a6a3a'; c.fillRect(0, 0, w, h); const cols = ['#3a4a2a', '#7a7a4a', '#2a3020', '#6a5a3a']; let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 60; i++) { c.fillStyle = cols[i % 4]; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 14, 4 + r() * 8, r() * 3, 0, 7); c.fill(); } }, true);
const quilt = (a, b) => canvasTex(64, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, 16); g.addColorStop(0, a); g.addColorStop(.7, a); g.addColorStop(1, b); for (let y = 0; y < h; y += 16) { c.fillStyle = g; c.save(); c.translate(0, y); c.fillRect(0, 0, w, 16); c.restore(); } }, true);
const fur = mat(0xeee4d0, { roughness: 1 });
const zipper = (sp, col = 0x2a2a2a) => box(.08, 1.9, .06, mat(col, { metalness: .6, roughness: .3 }), .02, sp, 0, 1.0, .6);

// ---- prendas (torsoDetail: el torso mide ~2,1 × 2,06 × 1,14, centrado en y = 1) ----
const parka = sp => { const p = mat(0x5a6238, { roughness: .9 }); box(2.18, 2.1, 1.2, p, .18, sp, 0, 1.0, -.02); zipper(sp);
  for (const s of [-1, 1]) { box(.7, .55, .12, p, .08, sp, s * .55, .5, .62); box(.7, .12, .14, mat(0x4a5230), .03, sp, s * .55, .8, .63); }
  const hood = box(1.9, .55, .8, fur, .26, sp, 0, 2.0, -.35); box(2.24, .14, 1.24, mat(0x4a5230), .04, sp, 0, .02, 0);
  box(1.0, .4, .5, mat(0xd8a020, { roughness: 1 }), .18, sp, 0, 1.92, .42); box(.36, .9, .14, mat(0xd8a020, { roughness: 1 }), .1, sp, .4, 1.3, .62); };
const puffer = col => sp => { const t = M(quilt(hex(col), '#00000044'), .6); box(2.22, 2.12, 1.24, t, .3, sp, 0, 1.0, -.02); zipper(sp, 0xffffff); box(1.6, .5, .9, mat(col, { roughness: .6 }), .24, sp, 0, 1.95, -.05); };
const wintercoat = col => sp => { const c = mat(col, { roughness: .8 }); box(2.16, 2.1, 1.2, c, .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.95, 1.95, .12, c, .05, sp, s * .5, 1.0, .6);
  box(2.2, .26, 1.24, mat(0x2a1a14, { roughness: .4 }), .05, sp, 0, .45, 0); box(.4, .3, .1, mat(0xd8b040, { metalness: .8, roughness: .3 }), .03, sp, 0, .45, .64);
  for (const y of [1.5, 1.05]) for (const s of [-1, 1]) sphere(.09, mat(0x1a1010), sp, s * .32, y, .68, 6, 4); box(2.0, .4, .7, c, .18, sp, 0, 1.98, -.05); };
const leather = sp => { const l = mat(0x6a3a1e, { roughness: .45 }); box(2.18, 2.1, 1.2, l, .14, sp, 0, 1.0, -.02); box(.9, 1.7, .08, M(knit('#3a4a6a', 'rgba(255,255,255,.15)'), 1), .03, sp, 0, 1.05, .6);
  for (const s of [-1, 1]) box(.62, 1.9, .12, l, .05, sp, s * .7, 1.0, .6); box(2.1, .5, .9, fur, .24, sp, 0, 1.95, -.1); };
const camoJacket = sp => { const c = M(camo, .9); box(2.18, 2.1, 1.2, c, .14, sp, 0, 1.0, -.02); zipper(sp); for (const s of [-1, 1]) box(.7, .6, .14, c, .08, sp, s * .55, .55, .62);
  box(2.0, .4, .7, mat(0x4a3a22, { roughness: 1 }), .18, sp, 0, 1.98, -.05); box(1.6, .22, .12, mat(0xff6a1a, { roughness: .6 }), .04, sp, 0, 1.55, .64); };
const cardigan = sp => { box(2.12, 2.06, 1.16, M(knit('#8a5aa8', 'rgba(255,255,255,.16)'), 1), .14, sp, 0, 1.0, -.02); box(1.3, 1.4, .1, mat(0xf4f0e6, { roughness: .8 }), .04, sp, 0, .7, .6);
  for (let k = 0; k < 4; k++) sphere(.07, mat(0xd8b040, { metalness: .7 }), sp, .45, 1.7 - k * .35, .64, 6, 4); };
const mayorCoat = sp => { const b = mat(0x141418, { roughness: .55 }); box(2.18, 2.12, 1.2, b, .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.7, 1.6, .1, mat(0x1e1e24, { roughness: .4 }), .03, sp, s * .55, 1.35, .62);
  box(.8, 1.3, .06, mat(0xf4f4f4, { roughness: .5 }), .02, sp, 0, 1.5, .6); box(.22, 1.0, .08, mat(0x8a1020), .02, sp, 0, 1.45, .64);
  const sc = mat(0xb0182a, { roughness: .95 }); box(2.0, .4, .8, sc, .18, sp, 0, 1.98, -.02); box(.4, 1.2, .14, sc, .08, sp, -.55, 1.25, .66);
  const gold = mat(0xe8b830, { metalness: .9, roughness: .2, emissive: 0x3a2400, emissiveIntensity: .3 }); for (let k = 0; k < 11; k++) { const a = -1.1 + k * .22; sphere(.09, gold, sp, Math.sin(a) * .85, 1.95 - Math.cos(a) * .8 + .2, .62, 8, 6); }
  const med = cyl(.28, .28, .08, gold, 18, sp, 0, 1.05, .66); med.rotation.x = Math.PI / 2; };
const lumber = sp => { const t = M(plaid('#2a6a3a', '#10241a', '#e8e0c0'), .9); box(2.2, 2.12, 1.22, t, .14, sp, 0, 1.0, -.02); for (const y of [1.6, 1.2, .8, .4]) sphere(.08, mat(0x2a1a10), sp, 0, y, .66, 6, 4);
  for (const s of [-1, 1]) box(.6, .45, .1, t, .06, sp, s * .55, 1.45, .64); box(2.0, .4, .7, mat(0x10241a, { roughness: 1 }), .18, sp, 0, 1.98, -.05); };
const police = sp => { const b = mat(0x1e2a4a, { roughness: .7 }); box(2.18, 2.1, 1.2, b, .14, sp, 0, 1.0, -.02); box(2.2, .5, 1.22, mat(0xe8e8e8, { roughness: .5 }), .05, sp, 0, 1.35, 0);
  const pt = canvasTex(128, 32, (c, w, h) => { c.fillStyle = '#1e2a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = '700 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('POLIZEI', w / 2, h / 2 + 1); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .4), new THREE.MeshBasicMaterial({ map: pt })); p.position.set(0, .8, .62); sp.add(p); box(.3, .3, .08, mat(0xd8b040, { metalness: .8 }), .03, sp, .5, 1.75, .62); };
const guard = sp => { const b = mat(0x1a1a1e, { roughness: .6 }); box(2.18, 2.1, 1.2, b, .14, sp, 0, 1.0, -.02); zipper(sp, 0x5a5a5a); box(2.2, .26, 1.24, mat(0x0a0a0a, { roughness: .3 }), .04, sp, 0, .35, 0); box(.5, .14, .08, mat(0xd8d8d8), .02, sp, -.5, 1.7, .62); };

// gorros
const beanie = (col, pom = null) => o => { const m = M(knit(hex(col), 'rgba(255,255,255,.18)'), 1); const c = new THREE.Mesh(new THREE.SphereGeometry(.78, 20, 10, 0, 6.283, 0, 1.45), m); c.position.y = 1.0; c.scale.set(1.04, .95, 1.04); o.head.add(c); c.castShadow = true;
  cyl(.8, .8, .3, mat(col, { roughness: 1 }), 20, o.head, 0, .98, 0); if (pom != null) sphere(.28, mat(pom, { roughness: 1 }), o.head, 0, 1.78, 0, 10, 8); };
const hunterCap = o => { const m = M(camo, .9); const c = new THREE.Mesh(new THREE.SphereGeometry(.74, 20, 8, 0, 6.283, 0, 1.35), m); c.position.y = 1.08; c.scale.y = .7; o.head.add(c); const b = box(1.1, .08, .7, m, .03, o.head, 0, 1.1, .78); b.rotation.x = .12; for (const s of [-1, 1]) box(.12, .5, .55, M(camo, .9), .05, o.head, s * .72, .8, 0); };
const policeCap = o => { const b = mat(0x1e2a4a, { roughness: .5 }); cyl(.76, .72, .5, b, 20, o.head, 0, 1.28, 0); cyl(.8, .8, .1, mat(0xe8e8e8), 20, o.head, 0, 1.12, 0); const v = box(1.0, .08, .55, mat(0x0a0a0a, { roughness: .2 }), .02, o.head, 0, 1.05, .7); v.rotation.x = .2; box(.24, .2, .05, mat(0xd8b040, { metalness: .8 }), .02, o.head, 0, 1.32, .76); };
const beard = (col, full = true) => o => { const m = mat(col, { roughness: .95 }); box(1.24, full ? .62 : .4, .34, m, .16, o.head, 0, full ? .12 : .2, .58); for (const s of [-1, 1]) box(.24, .6, .9, m, .1, o.head, s * .62, .35, .2); mustache(o.head, col); };

export function makeTim(scene) { return mk(scene, S({ seed: 7301, scale: .96, skin: 0xf0c4a0, shirt: 0x5a6238, shirt2: 0x5a6238, cuffs: 0x4a5230, pants: 0x34507a, shoes: 0x5a3a22, sole: 0x2a1a10, hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'bald'),
  torsoDetail: parka, face: { iris: '#5a3a1a', browColor: '#4a2a12', blush: .35 } })); }
export function makeEmma(scene) { return mk(scene, S({ seed: 7302, scale: .74, skin: 0xf8d8c0, shirt: 0xf07aa8, shirt2: 0xf07aa8, cuffs: 0xffffff, pants: 0x6a3a8a, shoes: 0xf4f4f4, sole: 0xd8d8d8, hair: 0xe8c060, hairBuild: hairS(0xe8c060, 'bald'),
  torsoDetail: puffer(0xf07aa8), face: { iris: '#3a7ab8', browColor: '#c8a040', blush: .7, freckles: 1 } }), [beanie(0xffffff, 0xf07aa8)]); }
export function makeMama(scene) { return mk(scene, S({ seed: 7303, scale: 1.0, skin: 0xf0c0a0, shirt: 0x8a1a2a, shirt2: 0x8a1a2a, cuffs: 0x6a1420, pants: 0x2a2a34, shoes: 0x1a1a1a, hair: 0x5a3018, hairBuild: hairS(0x5a3018, 'bald'),
  skirt: 0x8a1a2a, torsoDetail: wintercoat(0x8a1a2a), face: { iris: '#4a7a4a', browColor: '#4a2a12', blush: .45, lips: '#b84050' } })); }
export function makePapa(scene) { return mk(scene, S({ seed: 7304, scale: 1.06, skin: 0xe8b48c, shirt: 0x6a3a1e, shirt2: 0x6a3a1e, cuffs: 0xeee4d0, pants: 0x2a3040, shoes: 0x3a2214, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'bald'),
  torsoDetail: leather, face: { iris: '#5a3a1a', browColor: '#2a1a10', blush: .3 } }), [beard(0x3a2414, false)]); }
export function makeKrause(scene) { return mk(scene, S({ seed: 7305, scale: 1.04, skin: 0xe8b898, shirt: 0x5a6a3a, shirt2: 0x5a6a3a, cuffs: 0x3a4a2a, pants: 0x3a3a30, shoes: 0x2a1a10, hair: 0xb8b8b8, hairBuild: hairS(0xb8b8b8, 'bald'),
  torsoDetail: camoJacket, face: { iris: '#6a7a8a', browColor: '#a8a8a8', blush: .5, bags: 1 } }), [beard(0xc0c0c0), hunterCap]); }
export function makeWinter(scene) { return mk(scene, S({ seed: 7306, scale: .92, skin: 0xf4d0b8, shirt: 0x8a5aa8, shirt2: 0x8a5aa8, cuffs: 0x7a4a98, pants: 0x4a4a5a, shoes: 0x3a2a2a, hair: 0xf0f0f4, hairBuild: hairS(0xf0f0f4, 'bald'),
  skirt: 0x5a4a6a, torsoDetail: cardigan, face: { iris: '#6a8aa8', browColor: '#d8d8d8', blush: .6, lips: '#c86070', bags: 1 } }), [o => glasses(o.head)]); }
export function makeGraf(scene) { return mk(scene, S({ seed: 7307, scale: 1.1, skin: 0xf0c8a8, shirt: 0x141418, shirt2: 0x141418, cuffs: 0x0a0a0c, pants: 0x141418, shoes: 0x050505, sole: 0x050505, hair: 0x1a1a1a, hairBuild: hairS(0x1a1a1a, 'bald'),
  torsoDetail: mayorCoat, face: { iris: '#3a5a7a', browColor: '#1a1a1a', blush: .2 } })); }
export function makeRudi(scene) { return mk(scene, S({ seed: 7308, scale: 1.12, skin: 0xf0bc98, shirt: 0x2a6a3a, shirt2: 0x2a6a3a, cuffs: 0x10241a, pants: 0x3a3428, shoes: 0x4a2a14, hair: 0xb8501a, hairBuild: hairS(0xb8501a, 'bald'),
  torsoDetail: lumber, face: { iris: '#4a6a3a', browColor: '#a8401a', blush: .55 } }), [beard(0xb8501a), beanie(0x3a3a3a)]); }
export function makePolizist(scene, i) { return mk(scene, S({ seed: 7310 + i, scale: 1.04, skin: [0xe8b898, 0xc68b5e, 0xf4d0b8][i % 3], shirt: 0x1e2a4a, shirt2: 0x1e2a4a, cuffs: 0x1e2a4a, pants: 0x1e2a4a, shoes: 0x0a0a0a, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'bald'),
  torsoDetail: police, face: { iris: '#4a5a6a', browColor: '#2a1a10', blush: .25 } }), [policeCap]); }
export function makeWache(scene, i) { return mk(scene, S({ seed: 7320 + i, scale: 1.12, skin: [0xc68b5e, 0xf0c4a2][i % 2], shirt: 0x1a1a1e, shirt2: 0x1a1a1e, cuffs: 0x1a1a1e, pants: 0x1a1a1e, shoes: 0x050505, hair: 0x111111, hairBuild: hairS(0x111111, 'bald'),
  torsoDetail: guard, face: { iris: '#2a2a2a', browColor: '#111111', blush: .15 } }), [beanie(0x111111)]); }
// pelo 3D: id y ajustes por personaje (se aplica en main con ponPelo)
export const HAIR = { tim: ['16878193624', { y: -.02 }], emma: ['12340233084', { y: -.12, tint: 0xfff0c0 }], mama: ['17266891295', { y: 0 }], papa: ['5435023554', { y: -.02, tint: 0x5a4030 }],
  graf: ['6580281577', { y: 0 }] };
