// EIS — reparto. Arriba: ropa de invierno, mejillas rojas de frío. Abajo («Geister»): piel azul pálida con un leve brillo frío, ropa desteñida gris-azul.
// Mats (yo, 11): parka verde bosque con capucha de piel, gorro naranja con pompón, manoplas rojas, bufanda mostaza, pelo castaño.
// Mein Freund (11, de abajo): piel azul pálida, pelo blanco-azulado de flequillo, sudadera gris-azul con una estrella desteñida, calcetines.
// Oma Hilde: abrigo lila, moño blanco, gafas, bufanda roja, bastón. Günther (de abajo): anciano azul pálido, chaqueta de punto gris-azul, bigote blanco.
// Herr Wamsler (Metzger): enorme barriga, delantal de rayas rojas, gorro de papel, bigote castaño. El Metzger de abajo: spindeldürr.
// Bürgermeister: abrigo negro, banda dorada, chistera (y gorro de dormir). Lehrerin: chaqueta de punto turquesa, moño castaño, gafas.
// Das Mädchen von oben: mono de nieve rojo, gorro blanco, trenzas rubias.
import { THREE, mat, box, cyl, sphere, canvasTex, outline, RNG } from './engine.js';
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
export function makeFreund(scene) { const o = mk(scene, S({ seed: 9902, scale: .84, skin: 0x9fb4c6, shirt: 0x6a7e98, pants: 0x5a6a80, shoes: 0xdce4ee, hair: 0xe4eef8, face: { blush: 0 } }), []);
  return geistBody(o, { skin: 0xa4b8ca, robe: 0x6a7e98, hair: 0xe4eef8, hairL: 1.1, hairN: 16, seed: 21, open: .15, robeH: 3.4, extra: (o, P) => { const st = new THREE.Mesh(new THREE.CircleGeometry(.35, 5), new THREE.MeshStandardMaterial({ color: 0xc8d4e0, roughness: .9, side: THREE.DoubleSide })); st.position.set(0, 1.25, .5); P.T.add(st); } }); }
export function makeHilde(scene) { return mk(scene, S({ seed: 9903, scale: .92, skin: 0xf4d0b8, shirt: 0x8a5aa8, shirt2: 0x8a5aa8, cuffs: 0x6a3a88, pants: 0x3a3a4a, shoes: 0x2a2a2a, hair: 0xeeeef2, hairBuild: hairS(0xeeeef2, 'plain'), skirt: 0x4a3a5a,
  torsoDetail: woolCoat(0x8a5aa8), face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .8, lips: '#b8606a' } }), [bun(0xeeeef2), o => glasses(o.head), o => scarf(o, 0xd8202a, 0xffffff), stick]); }
export function makeGuenther(scene) { const o = mk(scene, S({ seed: 9904, scale: .96, skin: 0x9fb4c6, shirt: 0x6a7a90, pants: 0x4a5668, shoes: 0x3a4250, hair: 0xe8eef4, face: { blush: 0 } }), []);
  return geistBody(o, { skin: 0x96acc0, robe: 0x7a6a5a, hair: 0xe8eef4, hairL: .8, hairN: 10, seed: 33, open: .25, extra: (o, P) => { for (const s of [-1, 1]) { const m = P.K(sphere(.16, new THREE.MeshStandardMaterial({ color: 0xe8eef4, roughness: .8 }), P.H, s * .16, .5, .66, 8, 6)); m.scale.set(1.6, .5, .6); } for (const y of [1.5, 1.1, .7]) P.K(sphere(.08, mat(0xd8c8a0), P.T, .2, y, .66, 6, 4)); } }); }
export function makeWamsler(scene) { const o = mk(scene, S({ seed: 9905, scale: 1.12, skin: 0xf2b894, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xfafafa, pants: 0x3a3a4a, shoes: 0x1a1a1a, hair: 0x5a3a22, hairBuild: hairS(0x5a3a22, 'bald'),
  torsoDetail: apronStr(1.25), face: { iris: '#3a2a1a', browColor: '#4a2a14', blush: 1.2 } }), [paperHat, o => mustache(o.head, 0x5a3a22)]);
  for (const a of [o.aL, o.aR]) a.sh.position.x *= 1.32; for (const l of [o.lL, o.lR]) { l.hp.position.x *= 1.25; l.hp.scale.set(1.25, 1, 1.2); } return o; }
export function makeDuerr(scene) { const o = mk(scene, S({ seed: 9906, scale: 1.12, skin: 0x9fb4c6, shirt: 0xd8e0ea, pants: 0x4a5668, shoes: 0x2a3240, hair: 0xb8c8d8, face: { blush: 0 } }), []);
  return geistBody(o, { skin: 0x9ab0c4, robe: 0xd0d8e0, hair: 0xb8c8d8, hairL: .7, hairN: 6, seed: 44, open: .3, extra: (o, P) => { const w = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: .8 }); const hat = P.K(box(1.3, .6, 1, w, .05, P.H, 0, 1.6, 0)); P.K(box(1.32, .12, 1.02, mat(0xc81a2a), .02, P.H, 0, 1.33, 0));
    const ap = P.K(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.4), new THREE.MeshStandardMaterial({ map: canvasTex(64, 64, (c, w2, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#a8323a'; c.fillRect(i * 8, 0, 8, h); } }), roughness: .9, side: THREE.DoubleSide }))); ap.position.set(0, .7, .52); P.T.add(ap); P.T.children.forEach(m => { if (m.geometry?.type === 'CylinderGeometry' && m.material === P.skin) m.scale.x = .7; }); } }); }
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
export function makeGeist(scene, i, pale = 0) { const kid = i % 3 === 0; const o = mk(scene, S({ seed: 9950 + i, scale: kid ? .74 + (i % 4) * .04 : .96 + (i % 3) * .05, skin: 0x9fb4c6, shirt: 0x55657a, pants: 0x4a5668, shoes: 0x3a4250, hair: 0xc8d0d8, face: { blush: 0 } }), []);
  const robes = [0x55657a, 0x4a5a6e, 0x606e80, 0x3e4c60, 0x5a6878, 0x4e5e72], hairs = [0xc8d0d8, 0x9aa8b8, 0x6a7888, 0xe0e8ee, 0x7a8898];
  return geistBody(o, { skin: pale ? 0xd4e0ea : [0x9fb4c6, 0x94aabe, 0xa8bccc, 0x8ea4b8][i % 4], robe: pale ? 0x8a98a8 : robes[i % robes.length], hair: hairs[i % hairs.length], hairL: kid ? 1.2 : 1.5 + (i % 3) * .4, hairN: 8 + (i % 4) * 3, seed: i + 3, open: .2 + (i % 3) * .15, eye: pale ? 0xffffff : 0xa8f8ff }); }

// ---------- Geist orgánico (sustituye las cajas del muñeco por formas de hueso y piel) ----------
// cráneo alargado con mandíbula, cuencas hundidas con pupilas que brillan, nariz de calavera, boca con dientes, pómulos marcados, mechones largos;
// cuello y brazos huesudos con codos y nudillos, dedos largos con garras, costillas que asoman por la túnica rota; la túnica cuelga y se deshace en jirones (sin pies de bloque)
const capsule = (r, len, m, p, x = 0, y = 0, z = 0) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 12), m); c.position.set(x, y, z); p.add(c); return c; };
function robeGeo(rt, rb, h, seed = 1) { const g = new THREE.CylinderGeometry(rt, rb, h, 22, 8, true); const p = g.attributes.position; const r = RNG(seed);
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < -h / 2 + .01) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, y + (Math.sin(a * 7 + seed) * .5 + .5) * h * .28 + r() * .2); } else if (y < h * .2) { const k = (h * .2 - y) / h; p.setX(i, p.getX(i) * (1 + (r() - .5) * .18 * k)); p.setZ(i, p.getZ(i) * (1 + (r() - .5) * .18 * k)); } }
  g.computeVertexNormals(); return g; }
export function geistBody(o, opt = {}) { const sT = skinTex('#' + (opt.skin ?? 0x9fb4c6).toString(16).padStart(6, '0'), opt.seed ?? 3); const skin = new THREE.MeshStandardMaterial({ map: sT, bumpMap: sT, bumpScale: 2.2, roughness: .62, emissive: 0x1a3a5a, emissiveIntensity: .12 });
  const bone = new THREE.MeshStandardMaterial({ color: opt.bone ?? 0x8aa0b4, roughness: .6, emissive: 0x1a3048, emissiveIntensity: .12 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x05080d, roughness: .9 }), eyeM = new THREE.MeshBasicMaterial({ color: opt.eye ?? 0xa8f8ff, toneMapped: false }), teethM = new THREE.MeshStandardMaterial({ color: 0xd8dcd0, roughness: .4 });
  const cloth = new THREE.MeshStandardMaterial({ color: opt.robe ?? 0x55657a, roughness: .95, side: THREE.DoubleSide, map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 14; i++) c.fillRect((i * 13) % w, 0, 2, h); c.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc((i * 23) % w, (i * 37) % h, 3 + i % 3, 0, 7); c.fill(); } }, true) });
  const hairM = new THREE.MeshStandardMaterial({ color: opt.hair ?? 0xc8d0d8, roughness: .8 }), clawM = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: .3 });
  // fuera las cajas del muñeco
  o.root.traverse(m => { if (m.isMesh && m !== o.blob) m.visible = false; }); o.face.visible = false;
  const tag = []; const K = m => { tag.push(m); m.castShadow = true; return m; };
  // cabeza
  const H = new THREE.Group(); o.head.add(H); H.position.y = .1;
  const sk = K(new THREE.Mesh(skullGeo(), skin)); sk.position.y = .82; H.add(sk);
  for (const s of [-1, 1]) { const so = K(sphere(.16, dark, H, s * .24, .9, .5, 14, 10)); so.scale.set(1.1, 1.25, .6); so.rotation.z = s * .3; const ey = sphere(.07, eyeM, H, s * .24, .88, .6, 10, 8); tag.push(ey);
    const ear = K(new THREE.Mesh(new THREE.ConeGeometry(.16, .7, 8), skin)); ear.scale.z = .35; ear.position.set(s * .66, .98, -.05); ear.rotation.set(0, 0, -s * 1.15); H.add(ear); }
  for (const s of [-1, 1]) { const ns = K(sphere(.045, dark, H, s * .05, .66, .69, 8, 6)); ns.scale.set(1, 1.7, .6); }
  const jaw = K(new THREE.Mesh(jawGeo(), skin)); jaw.position.set(0, .3, .1); jaw.rotation.x = .18; H.add(jaw);
  const mo = K(sphere(.3, dark, H, 0, .36, .47, 16, 10)); mo.scale.set(1.05, .38 + (opt.open ?? .3), .4);
  const gum = K(new THREE.Mesh(new THREE.TorusGeometry(.3, .05, 6, 20), new THREE.MeshStandardMaterial({ color: 0x4a3a5e, roughness: .5 }))); gum.scale.set(1.05, .42 + (opt.open ?? .3), .4); gum.position.set(0, .36, .5); H.add(gum);
  for (let i = 0; i < 8; i++) { const t = K(new THREE.Mesh(new THREE.ConeGeometry(.035, .13, 4), teethM)); const up = i < 4; t.position.set(-.18 + (i % 4) * .12, up ? .45 : .25, .58); t.rotation.z = up ? Math.PI : 0; H.add(t); }
  // mechones largos y lacios desde la coronilla, por los lados y la nuca (nunca hacia arriba)
  for (let i = 0; i < (opt.hairN ?? 14); i++) { const a = Math.PI * .42 + (i / Math.max(1, (opt.hairN ?? 14) - 1)) * Math.PI * 1.16, L = (opt.hairL ?? 1.9) * (.7 + (i * 37 % 10) / 25), R = .6;
    const hg = new THREE.Group(); hg.position.set(Math.cos(a) * .6, 1.1, Math.sin(-a) * .58 - .06); H.add(hg); const h = K(cyl(.04, .012, L, hairM, 4, hg, 0, -L / 2, 0)); hg.rotation.set(Math.sin(-a) * .18, 0, -Math.cos(a) * .22); }
  // cuello y torso: columna, costillas, túnica rota
  K(capsule(.17, .55, bone, o.neck, 0, -.15, 0));
  const T = o.spine; const ch = K(cyl(.72, .44, 1.9, skin, 18, T, 0, 1.05, -.05)); ch.scale.z = .62;
  for (let i = 0; i < 4; i++) { const r = K(new THREE.Mesh(new THREE.TorusGeometry(.58 - i * .05, .05, 6, 18, Math.PI), bone)); r.rotation.set(0, 0, Math.PI); r.position.set(0, 1.62 - i * .26, .18); r.scale.z = .5; T.add(r); }
  const robe = K(new THREE.Mesh(robeGeo(.5, 1.4, opt.robeH ?? 4.1, opt.seed ?? 3), cloth)); robe.position.set(0, 2.15 - (opt.robeH ?? 4.1) / 2, -.04); robe.scale.set(1.2, 1, .7); T.add(robe); for (const s of [-1, 1]) { const sh_ = K(sphere(.5, cloth, T, s * .78, 1.78, -.04, 14, 10)); sh_.scale.set(1.1, .55, .8); }
  const col = K(new THREE.Mesh(new THREE.TorusGeometry(.42, .12, 8, 20), cloth)); col.rotation.x = Math.PI / 2; col.position.y = 2.05; T.add(col);
  // brazos: hueso largo, codo nudoso, mano con dedos largos y garras
  for (const a of [o.aL, o.aR]) { a.sh.scale.set(1, 1, 1); a.el.scale.set(1, 1, 1); a.hand.scale.set(1, 1, 1);
    K(sphere(.3, cloth, a.sh, 0, -.05, 0, 12, 10)); const up = K(capsule(.17, .95, skin, a.sh, 0, -.6, 0)); const sl = K(new THREE.Mesh(robeGeo(.34, .46, 1.1, 7), cloth)); sl.position.y = -.45; a.sh.add(sl);
    a.el.position.y = -1.22; K(sphere(.22, bone, a.el, 0, 0, 0, 12, 10)); K(capsule(.14, 1.05, skin, a.el, 0, -.62, 0));
    a.hand.position.y = -1.25; const palm = K(sphere(.22, skin, a.hand, 0, -.1, 0, 12, 10)); palm.scale.set(1, 1.15, .6);
    for (let f = 0; f < 4; f++) { const fg = new THREE.Group(); fg.position.set(-.15 + f * .1, -.25, .02); fg.rotation.set(-.25, 0, (f - 1.5) * .12); a.hand.add(fg); K(capsule(.045, .55 - Math.abs(f - 1.5) * .08, skin, fg, 0, -.32, 0)); const cl = K(new THREE.Mesh(new THREE.ConeGeometry(.045, .2, 5), clawM)); cl.position.y = -.68; cl.rotation.x = Math.PI; fg.add(cl); }
    const th = K(capsule(.05, .32, skin, a.hand, .2, -.15, .1)); th.rotation.z = .6; }
  // piernas finas (casi ocultas por la túnica) y pies huesudos
  for (const l of [o.lL, o.lR]) { l.hp.scale.set(1, 1, 1); l.kn.scale.set(1, 1, 1); K(capsule(.16, .8, skin, l.hp, 0, -.5, 0)); K(sphere(.18, bone, l.kn, 0, 0, 0, 10, 8)); K(capsule(.13, .75, skin, l.kn, 0, -.45, 0)); const ft = K(sphere(.2, skin, l.kn, 0, -.95, .2, 10, 8)); ft.scale.set(.9, .45, 1.6); }
  if (opt.extra) opt.extra(o, { H, T, skin, cloth, dark, K });
  outline(o.root, opt.ol ?? 3.6, 0x02060c); o.props.geist = { H, jaw, mo, eyeM }; return o; }

// ---------- cráneo esculpido (geometría deformada) y piel con manchas, venas, grietas y relieve ----------
const _h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y, z) { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi; const f = t => t * t * (3 - 2 * t); const u = f(xf), v = f(yf), w = f(zf); let r = 0;
  for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) for (let dz = 0; dz < 2; dz++) r += _h3(xi + dx, yi + dy, zi + dz) * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w); return r; }
const gauss = (n, c, s) => { const d = (n.x - c[0]) ** 2 + (n.y - c[1]) ** 2 + (n.z - c[2]) ** 2; return Math.exp(-d / (s * s)); };
let SKULLG = null, JAWG = null;
export function skullGeo() { if (SKULLG) return SKULLG; const g = new THREE.SphereGeometry(.7, 72, 54); const p = g.attributes.position, n = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { n.set(p.getX(i), p.getY(i), p.getZ(i)).normalize(); let r = 1;
    r += .085 * gauss(n, [0, .3, .92], .32) * (n.y > .12 ? 1 : .4);                       // arco de las cejas
    for (const s of [-1, 1]) { r -= .17 * gauss(n, [s * .36, .1, .9], .2);                  // cuencas
      r += .07 * gauss(n, [s * .6, -.12, .74], .2);                                             // pómulos
      r -= .1 * gauss(n, [s * .5, -.46, .7], .22);                                              // mejillas chupadas
      r -= .07 * gauss(n, [s * .9, .3, .2], .3); }                                              // sienes
    r -= .1 * gauss(n, [0, -.18, .98], .11);                                                     // hueco de la nariz
    r += .05 * gauss(n, [0, .9, -.2], .5);                                                       // bóveda alta
    r += (vnoise(n.x * 6, n.y * 6, n.z * 6) - .5) * .05 + (vnoise(n.x * 17, n.y * 17, n.z * 17) - .5) * .015;   // bultos
    p.setXYZ(i, n.x * .7 * r * .92, n.y * .7 * r * 1.2, n.z * .7 * r); }
  g.computeVertexNormals(); return SKULLG = g; }
export function jawGeo() { if (JAWG) return JAWG; const g = new THREE.SphereGeometry(.46, 48, 32); const p = g.attributes.position, n = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { n.set(p.getX(i), p.getY(i), p.getZ(i)).normalize(); let r = 1 + .08 * gauss(n, [0, -.6, .8], .35) - .08 * gauss(n, [0, .3, 1], .4); for (const s of [-1, 1]) r += .06 * gauss(n, [s * .8, -.4, .3], .3);
    r += (vnoise(n.x * 9, n.y * 9, n.z * 9) - .5) * .05; p.setXYZ(i, n.x * .46 * r * .84, n.y * .46 * r * .62, n.z * .46 * r * .9); } g.computeVertexNormals(); return JAWG = g; }
// piel: la cara cae en u≈0.25 (frente +z) en una esfera de three.js
const SKINC = {}; export function skinTex(base = '#9fb4c6', seed = 1) { const k = base + seed; if (SKINC[k]) return SKINC[k]; const W = 1024, H = 512; const r = RNG(seed * 7 + 1);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { const px = r() * W, py = r() * H, rr = 8 + r() * 46, d = r() > .5; const g = x.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, d ? 'rgba(40,60,85,.22)' : 'rgba(230,240,250,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, rr, 0, 7); x.fill(); }
  // ojeras y sombra alrededor de las cuencas, labios amoratados
  const fx = W * .25; for (const s of [-1, 1]) { const g = x.createRadialGradient(fx + s * 60, H * .42, 4, fx + s * 60, H * .42, 70); g.addColorStop(0, 'rgba(20,30,50,.75)'); g.addColorStop(1, 'rgba(20,30,50,0)'); x.fillStyle = g; x.fillRect(fx + s * 60 - 80, H * .42 - 80, 160, 160); }
  { const g = x.createRadialGradient(fx, H * .62, 4, fx, H * .62, 60); g.addColorStop(0, 'rgba(60,50,90,.55)'); g.addColorStop(1, 'rgba(60,50,90,0)'); x.fillStyle = g; x.fillRect(fx - 70, H * .62 - 70, 140, 140); }
  // venas oscuras ramificadas (sienes, frente, cuello)
  const vein = (x0, y0, a, L, w) => { if (w < .5 || L < 6) return; const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; x.strokeStyle = `rgba(30,50,90,${.25 + w * .1})`; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + (r() - .5) * L * .4, (y0 + y1) / 2 + (r() - .5) * L * .4, x1, y1); x.stroke();
    vein(x1, y1, a + (r() - .5) * 1.1, L * .72, w * .72); if (r() > .45) vein(x1, y1, a + (r() > .5 ? 1 : -1) * (.5 + r() * .6), L * .55, w * .6); };
  for (let i = 0; i < 9; i++) vein(fx + (r() > .5 ? 1 : -1) * (110 + r() * 80), H * (.2 + r() * .5), r() * 6.28, 30 + r() * 30, 3.2);
  for (let i = 0; i < 6; i++) vein(fx + (r() - .5) * 120, H * .15, Math.PI / 2 + (r() - .5), 26, 2.6);
  // arrugas en la frente y grietas de piel seca
  x.strokeStyle = 'rgba(40,55,75,.45)'; x.lineWidth = 2.2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(fx - 70, H * (.22 + i * .035)); x.bezierCurveTo(fx - 30, H * (.2 + i * .035), fx + 30, H * (.24 + i * .035), fx + 70, H * (.21 + i * .035)); x.stroke(); }
  x.strokeStyle = 'rgba(25,35,50,.55)'; x.lineWidth = 1.6; for (let i = 0; i < 16; i++) { let px = r() * W, py = r() * H; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (r() - .5) * 26; py += (r() - .5) * 26; x.lineTo(px, py); } x.stroke(); }
  for (let i = 0; i < 1500; i++) { x.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '20,30,45'},${r() * .12})`; x.fillRect(r() * W, r() * H, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return SKINC[k] = t; }
