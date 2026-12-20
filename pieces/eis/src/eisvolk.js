// EIS — reparto. Arriba: ropa de invierno, mejillas rojas de frío. Abajo («Geister»): piel azul pálida con un leve brillo frío, ropa desteñida gris-azul.
// Mats (yo, 11): parka verde bosque con capucha de piel, gorro naranja con pompón, manoplas rojas, bufanda mostaza, pelo castaño.
// Mein Freund (11, de abajo): piel azul pálida, pelo blanco-azulado de flequillo, sudadera gris-azul con una estrella desteñida, calcetines.
// Oma Hilde: abrigo lila, moño blanco, gafas, bufanda roja, bastón. Günther (de abajo): anciano azul pálido, chaqueta de punto gris-azul, bigote blanco.
// Herr Wamsler (Metzger): enorme barriga, delantal de rayas rojas, gorro de papel, bigote castaño. El Metzger de abajo: spindeldürr.
// Bürgermeister: abrigo negro, banda dorada, chistera (y gorro de dormir). Lehrerin: chaqueta de punto turquesa, moño castaño, gafas.
// Das Mädchen von oben: mono de nieve rojo, gorro blanco, trenzas rubias.
import { THREE, mat, box, cyl, sphere, canvasTex, outline } from './engine.js';
import { mk, hairS, glasses, mustache, topHat } from './props.js';
import { beanie, earmuffs, scarf } from './wevolk.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const quiltT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, i * 14 + 4); c.lineTo(w, i * 14 + 4); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 5; i++) c.fillRect(0, i * 14 + 6, w, 4); }, true);
const knitT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { c.beginPath(); c.moveTo(x * 8, y * 8); c.lineTo(x * 8 + 4, y * 8 + 8); c.lineTo(x * 8 + 8, y * 8); c.fill(); } }, true);
const stripesT = (a, b, n = 8) => canvasTex(64, 64, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * w / n, 0, w / n, h); } }, true);

// ---------- ropa ----------
const parka = (col, fur = 0xd8c8a8) => sp => { box(2.18, 2.1, 1.22, M(quiltT(hex(col), 'rgba(0,0,0,.28)'), .6), .22, sp, 0, 1.0, -.02); box(.1, 1.9, .06, mat(0x2a2a2a, { metalness: .5 }), .02, sp, 0, 1.0, .63);
  for (const s of [-1, 1]) box(.6, .5, .12, mat(col * 0 + 0x1a3a20, { roughness: .8 }), .05, sp, s * .55, .55, .62);
  const hood = new THREE.Mesh(new THREE.TorusGeometry(.78, .26, 8, 20, Math.PI * 1.3), mat(fur, { roughness: 1 })); hood.rotation.set(Math.PI / 2 - .25, 0, Math.PI * .85); hood.position.set(0, 2.05, -.25); sp.add(hood); };
const hoodieG = (col, print = '#c8d4e0') => sp => { box(2.1, 2.06, 1.12, M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); c.fillStyle = print; c.globalAlpha = .5; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - Math.PI / 2, r = k % 2 ? 7 : 16; c.lineTo(32 + Math.cos(a) * r, 30 + Math.sin(a) * r); } c.fill(); }), .9), .14, sp, 0, 1.0, -.02);
  box(1.3, .5, .1, mat(col, { roughness: .9 }), .08, sp, 0, .45, .56); const hd = box(1.7, .7, .7, mat(col, { roughness: .9 }), .3, sp, 0, 2.0, -.6); hd.rotation.x = .3; };
const woolCoat = col => sp => { box(2.14, 2.08, 1.18, mat(col, { roughness: .95 }), .14, sp, 0, 1.0, -.02); for (const y of [1.5, 1.0, .5]) sphere(.09, mat(0x1a1a1a), sp, 0, y, .62, 6, 4); box(2.2, .42, 1.24, mat(col, { roughness: 1 }), .14, sp, 0, 1.92, 0); };
const cardigan = (col, under = 0xf4ecd8) => sp => { box(2.08, 2.04, 1.12, mat(under, { roughness: .8 }), .12, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.82, 1.9, .14, M(knitT(hex(col), hex(col * 0 + 0x000000 | col))), .06, sp, s * .6, 1.0, .58); box(2.12, 1.9, .5, mat(col, { roughness: 1 }), .1, sp, 0, 1.0, -.35); for (const y of [1.5, 1.1, .7]) sphere(.08, mat(0xd8c8a0), sp, .25, y, .66, 6, 4); };
const apronStr = (belly = 0) => sp => { box(2.08, 2.04, 1.12, mat(0xfafafa, { roughness: .8 }), .12, sp, 0, 1.0, -.02);
  if (belly) { const b = sphere(1.55, mat(0xfafafa, { roughness: .8 }), sp, 0, .75, .55, 22, 16); b.scale.set(1.25 * belly, 1.0, 1.0); const ap = sphere(1.6, M(stripesT('#c81a2a', '#ffffff', 10), .8), sp, 0, .55, .72, 22, 16, 0); ap.scale.set(1.15 * belly, .95, .92); }
  else box(1.6, 1.9, .1, M(stripesT('#c81a2a', '#ffffff', 8), .8), .04, sp, 0, .9, .6); box(2.2, .14, 1.2, mat(0xc81a2a), .05, sp, 0, 1.75, 0); };
const snowsuit = (col, zip = 0xffffff) => sp => { box(2.16, 2.08, 1.2, M(quiltT(hex(col), 'rgba(0,0,0,.2)'), .5), .25, sp, 0, 1.0, -.02); box(.12, 1.9, .06, mat(zip), .02, sp, 0, 1.0, .62); };
const mayorCoat = sp => { box(2.14, 2.08, 1.18, mat(0x141418, { roughness: .6 }), .14, sp, 0, 1.0, -.02); const sash = box(.4, 2.6, .1, mat(0xf2c030, { metalness: .5, roughness: .3 }), .03, sp, 0, 1.0, .62); sash.rotation.z = .6;
  const ch = new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 6, 20, Math.PI), mat(0xf2c030, { metalness: .9, roughness: .2 })); ch.rotation.z = Math.PI; ch.position.set(0, 1.9, .64); sp.add(ch); sphere(.2, mat(0xf2c030, { metalness: .9, roughness: .2 }), sp, 0, 1.3, .7, 10, 8); };
const pajama = sp => { box(2.1, 2.06, 1.12, M(stripesT('#8ab8e8', '#f4f8ff', 8), .9), .14, sp, 0, 1.0, -.02); };

// ---------- accesorios ----------
const pompomBeanie = (col, col2 = 0xffffff) => o => { const m = M(knitT(hex(col), hex(col2))); const b = sphere(.8, m, o.head, 0, 1.12, -.04, 18, 10); b.scale.y = .82; box(1.64, .36, 1.52, mat(col, { roughness: 1 }), .15, o.head, 0, .92, -.04); sphere(.32, mat(col2, { roughness: 1 }), o.head, 0, 1.86, -.06, 10, 8); };
const paperHat = o => { const w = mat(0xffffff, { roughness: .8 }); const c = box(1.5, .7, 1.1, w, .05, o.head, 0, 1.45, 0); box(1.52, .14, 1.12, mat(0xc81a2a), .02, o.head, 0, 1.18, 0); };
const nightcap = o => { const g = new THREE.Group(); g.position.set(0, 1.12, -.05); o.head.add(g); const c = new THREE.Mesh(new THREE.ConeGeometry(.8, 2.2, 16), M(stripesT('#8ab8e8', '#ffffff', 6))); c.position.set(0, .8, -.4); c.rotation.x = -.6; g.add(c); sphere(.24, mat(0xffffff, { roughness: 1 }), g, 0, 1.5, -1.2, 10, 8); g.visible = false; o.props.cap = g; };
const hat = o => { const g = new THREE.Group(); o.head.add(g); topHat(g); o.props.hat = g; };
const braids = (col, bow = 0xff4a8a) => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) sphere(.22 - i * .02, m, o.head, s * .78, .55 - i * .38, -.28, 8, 6); sphere(.12, mat(bow), o.head, s * .78, -.55, -.28, 6, 4); } };
const bun = col => o => { sphere(.42, mat(col, { roughness: .6 }), o.head, 0, 1.42, -.4, 12, 8); };
const stick = o => { const s = cyl(.08, .08, 3.6, mat(0x5a3a22, { roughness: .7 }), 8, o.aR.hand, 0, -1.4, .3); const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 6, 10, Math.PI), mat(0x5a3a22)); h.position.set(0, .3, .3); o.aR.hand.add(h); o.props.stick = s; };
// brillo frío de los de abajo (se ve sobre todo bajo el hielo, en la oscuridad)
const glow = (o, k = .22, col = 0x6a9ac8) => o.root.traverse(m => { if (m.isMesh && m.material && m.material !== o.faceMat && m.material.emissive) { m.material = m.material.clone(); m.material.emissive = new THREE.Color(col); m.material.emissiveIntensity = k; } });
// cara de monstruo encima de la cara: cuencas negras hundidas con pupilas que brillan, boca negra dentada, venas oscuras
const EYEM = new THREE.MeshBasicMaterial({ color: 0x9ff4ff, toneMapped: false }), SOCK = new THREE.MeshBasicMaterial({ color: 0x05080e }), VEIN = new THREE.MeshBasicMaterial({ color: 0x2a3a52, transparent: true, opacity: .8 });
export function monsterFace(o, teeth = true) { const g = new THREE.Group(); g.position.set(0, .64, .612); o.head.add(g);
  for (const s of [-1, 1]) { const so = new THREE.Mesh(new THREE.CircleGeometry(.2, 16), SOCK); so.scale.set(1.05, 1.25, 1); so.position.set(s * .26, .12, .002); so.rotation.z = s * .25; g.add(so);
    const e = new THREE.Mesh(new THREE.CircleGeometry(.07, 12), EYEM); e.position.set(s * .25, .1, .006); g.add(e); const v = new THREE.Mesh(new THREE.PlaneGeometry(.04, .26), VEIN); v.position.set(s * .42, -.12, .003); v.rotation.z = s * .5; g.add(v); }
  const mo = new THREE.Mesh(new THREE.PlaneGeometry(.52, teeth ? .2 : .1), SOCK); mo.position.set(0, -.28, .002); g.add(mo);
  if (teeth) for (let i = 0; i < 6; i++) { const tt = new THREE.Mesh(new THREE.ConeGeometry(.035, .09, 3), new THREE.MeshBasicMaterial({ color: 0xe8eef0 })); tt.rotation.z = (i % 2 ? 0 : Math.PI); tt.position.set(-.21 + i * .084, i % 2 ? -.215 : -.345, .006); g.add(tt); }
  o.face.visible = false; o.props.monster = g; return g; }
const CLAW = mat(0x1a2230, { roughness: .4 });
export function geistShape(o, k = 1) { const t0 = o.spine.children[0]; t0.scale.set(.82, 1.12, .86); o.neck.position.y = 2.05 + .55 * k; cyl(.28, .34, .7 * k, o.head.children[0].material, 8, o.neck, 0, -.3 * k, 0);
  o.head.scale.set(.92, 1.22, .95); for (const a of [o.aL, o.aR]) { a.sh.scale.set(.78, 1.3, .8); a.el.scale.set(.85, 1.5, .85); for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.08, .55, 5), CLAW); c.position.set(-.25 + i * .25, -.62, .2); c.rotation.x = -.35; a.hand.add(c); } }
  for (const l of [o.lL, o.lR]) { l.hp.scale.set(.72, 1.08, .78); l.kn.scale.set(.75, 1, .8); } }
const longArms = o => { for (const a of [o.aL, o.aR]) { a.el.scale.y = 1.35; a.hand.scale.setScalar(1.25); } };
const rags = col => sp => { box(2.1, 2.06, 1.12, M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 8, h); c.lineTo(i * 8 + 4, h - 10 - (i * 7) % 14); c.lineTo(i * 8 + 8, h); c.fill(); } c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 6; i++) c.fillRect((i * 17) % w, (i * 23) % h, 9, 3); }), .95), .14, sp, 0, 1.0, -.02);
  for (let i = 0; i < 4; i++) { const f = box(.4, .5, .08, mat(col, { roughness: 1 }), .02, sp, -.75 + i * .5, -.18, .52); f.rotation.z = (i % 2 ? .3 : -.3); } };
const thin = o => { const t = o.spine.children[0]; t.scale.x = .62; for (const a of [o.aL, o.aR]) { a.sh.position.x *= .72; a.sh.scale.set(.72, 1.05, .8); } for (const l of [o.lL, o.lR]) { l.hp.position.x *= .7; l.hp.scale.set(.7, 1.05, .8); } o.head.scale.set(.9, 1.05, .9); };

// ---------- reparto ----------
export function makeMats(scene) { const o = mk(scene, S({ seed: 9901, scale: .82, skin: 0xf6d6c0, shirt: 0x2a6a3a, shirt2: 0x2a6a3a, cuffs: 0x1a4a28, pants: 0x3a3e4a, shoes: 0x5a3a22, sole: 0x2a1a10, gloves: 0xd8202a,
  hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'swoop'), torsoDetail: parka(0x2a6a3a), face: { iris: '#5a8a4a', browColor: '#5a321a', blush: 1.1, freckles: 1 } }), [pompomBeanie(0xff8a1a, 0xfff4e0)]); scarf(o, 0xf2b81a, 0xd8901a); return o; }
export function makeFreund(scene) { const o = mk(scene, S({ seed: 9902, scale: .82, skin: 0x96b0c6, shirt: 0x7a8ea8, shirt2: 0x7a8ea8, cuffs: 0x6a7e98, pants: 0x5a6a80, shoes: 0xdce4ee, sole: 0xb8c4d0,
  hair: 0xe4eef8, hairBuild: hairS(0xe4eef8, 'fringe'), torsoDetail: hoodieG(0x6a7e98), face: { iris: '#8ab0d0', browColor: '#c8d8e8', blush: .15 } }), []); glow(o, .08, 0x4a7aa8); monsterFace(o, false); geistShape(o, .7); outline(o.root, 4.2, 0x02060c); return o; }
export function makeHilde(scene) { return mk(scene, S({ seed: 9903, scale: .92, skin: 0xf4d0b8, shirt: 0x8a5aa8, shirt2: 0x8a5aa8, cuffs: 0x6a3a88, pants: 0x3a3a4a, shoes: 0x2a2a2a, hair: 0xeeeef2, hairBuild: hairS(0xeeeef2, 'plain'), skirt: 0x4a3a5a,
  torsoDetail: woolCoat(0x8a5aa8), face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .8, lips: '#b8606a' } }), [bun(0xeeeef2), o => glasses(o.head), o => scarf(o, 0xd8202a, 0xffffff), stick]); }
export function makeGuenther(scene) { const o = mk(scene, S({ seed: 9904, scale: .94, skin: 0x8ea8be, shirt: 0x6a7a90, shirt2: 0x6a7a90, cuffs: 0x5a6a80, pants: 0x4a5668, shoes: 0x3a4250, hair: 0xe8eef4, hairBuild: hairS(0xe8eef4, 'bald'),
  torsoDetail: cardigan(0x6a7a90, 0xc8d4e0), face: { iris: '#7a9ab8', browColor: '#e0e8f0', blush: .1 } }), [o => mustache(o.head, 0xe8eef4)]); glow(o, .07, 0x4a7aa8); monsterFace(o, true); geistShape(o, .8); outline(o.root, 4.2, 0x02060c); return o; }
export function makeWamsler(scene) { const o = mk(scene, S({ seed: 9905, scale: 1.12, skin: 0xf2b894, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xfafafa, pants: 0x3a3a4a, shoes: 0x1a1a1a, hair: 0x5a3a22, hairBuild: hairS(0x5a3a22, 'bald'),
  torsoDetail: apronStr(1.25), face: { iris: '#3a2a1a', browColor: '#4a2a14', blush: 1.2 } }), [paperHat, o => mustache(o.head, 0x5a3a22)]);
  for (const a of [o.aL, o.aR]) a.sh.position.x *= 1.32; for (const l of [o.lL, o.lR]) { l.hp.position.x *= 1.25; l.hp.scale.set(1.25, 1, 1.2); } return o; }
export function makeDuerr(scene) { const o = mk(scene, S({ seed: 9906, scale: 1.08, skin: 0x8ea8be, shirt: 0xd8e0ea, shirt2: 0xd8e0ea, cuffs: 0xd8e0ea, pants: 0x4a5668, shoes: 0x2a3240, hair: 0xb8c8d8, hairBuild: hairS(0xb8c8d8, 'bald'),
  torsoDetail: apronStr(0), face: { iris: '#7a9ab8', browColor: '#a8b8c8', blush: .05 } }), [paperHat, o => mustache(o.head, 0xb8c8d8)]); thin(o); glow(o, .07, 0x4a7aa8); monsterFace(o, true); o.neck.position.y += .4; outline(o.root, 4.2, 0x02060c); return o; }
export function makeMayor(scene) { return mk(scene, S({ seed: 9907, scale: 1.06, skin: 0xf0c0a0, shirt: 0x141418, shirt2: 0x141418, cuffs: 0x141418, pants: 0x141418, shoes: 0x0a0a0a, hair: 0xb8b8b8, hairBuild: hairS(0xb8b8b8, 'bald'),
  torsoDetail: mayorCoat, face: { iris: '#3a3a3a', browColor: '#9a9a9a', blush: .6 } }), [hat, nightcap, o => mustache(o.head, 0xd8d8d8)]); }
export function makeMayorPJ(scene) { const o = mk(scene, S({ seed: 9917, scale: 1.06, skin: 0xf0c0a0, shirt: 0x8ab8e8, shirt2: 0x8ab8e8, cuffs: 0xf4f8ff, pants: 0x8ab8e8, shoes: 0xf0c0a0, hair: 0xb8b8b8, hairBuild: hairS(0xb8b8b8, 'bald'),
  torsoDetail: pajama, face: { iris: '#3a3a3a', browColor: '#9a9a9a', blush: .6 } }), [nightcap, o => mustache(o.head, 0xd8d8d8)]); o.props.cap.visible = true; return o; }
export function makeLehrerin(scene) { return mk(scene, S({ seed: 9908, scale: .98, skin: 0xe8b894, shirt: 0xf4ecd8, shirt2: 0x1a9a9a, cuffs: 0x1a9a9a, pants: 0x3a3a4a, shoes: 0x3a2a2a, hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'plain'), skirt: 0x3a3a4a,
  torsoDetail: cardigan(0x1a9a9a), face: { iris: '#4a6a4a', browColor: '#4a2a14', blush: .4, lips: '#c06a6a' } }), [bun(0x6a3a1e), o => glasses(o.head)]); }
export function makeMaedchen(scene) { return mk(scene, S({ seed: 9909, scale: .64, skin: 0xf8dcc8, shirt: 0xd8202a, shirt2: 0xd8202a, cuffs: 0xd8202a, pants: 0xd8202a, shoes: 0x2a2a3a, gloves: 0xffffff,
  hair: 0xf0d070, hairBuild: hairS(0xf0d070, 'fringe'), torsoDetail: snowsuit(0xd8202a), face: { iris: '#3a7aa8', browColor: '#d8b050', blush: 1.1 } }), [braids(0xf0d070), pompomBeanie(0xffffff, 0xd8202a)]); }
// habitantes de abajo
const GSK = [0x8aa2b8, 0x96acc0, 0x7e98b0, 0x9ab0c4, 0x86a0b6];
const GCL = [0x6a7a90, 0x7a8698, 0x5a6a7e, 0x8a96a6, 0x6e7e94, 0x7c8ca2, 0x5e6e86];
const GHR = [0xe4eef8, 0xb8c8d8, 0x8a9aae, 0xd0dce8, 0x6a7a8e];
const GHS = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'bald'];
export function makeGeist(scene, i, pale = 0) { const skin = pale ? 0xdce8f4 : GSK[i % GSK.length], cl = pale ? 0x9aa8b8 : GCL[(i * 3 + 1) % GCL.length], hr = GHR[(i * 2 + 1) % GHR.length];
  const kid = i % 3 === 0; const o = mk(scene, S({ seed: 9950 + i, scale: kid ? .7 + (i % 4) * .04 : .94 + (i % 3) * .05, skin, shirt: cl, shirt2: cl, cuffs: cl, pants: GCL[(i + 4) % GCL.length], shoes: 0x3a4250, hair: hr, hairBuild: hairS(hr, GHS[i % GHS.length]),
    torsoDetail: rags(cl), face: { iris: '#8ab0d0', browColor: hex(hr), blush: .05 } }), [[], [], [o => mustache(o.head, hr)], [bun(hr)], [], []][i % 6]);
  glow(o, pale ? .2 : .07, 0x4a7aa8); monsterFace(o, true); geistShape(o); outline(o.root, 4.2, 0x02060c); return o; }
