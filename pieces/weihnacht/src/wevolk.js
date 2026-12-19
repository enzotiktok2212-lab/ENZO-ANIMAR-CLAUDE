// WEIHNACHT — reparto (ropa de invierno, mucho detalle).
// Theo (yo, 9): piel clara con mejillas rojas de frío, casco de bici ROSA (él cree que es gris) con rejillas y visera, chaqueta acolchada azul petróleo
//   con cremallera, bufanda de rayas, manoplas, pantalón de nieve gris, botas. Pelo castaño claro asomando bajo el casco.
// Jonte Graf (12): corona de oro de verdad (sin gorro nunca), pelo negro revuelto, abrigo rojo oscuro abierto con camiseta, UNA bufanda verde larga.
// Mama: abrigo de lana color ciruela, coleta, ojeras, taza de té. Lotta (5): mono de nieve amarillo, gorro con pompón, coletas.
// Weihnachtsmann: grande y gordo, traje rojo con piel blanca, cinturón negro con hebilla de oro, barba blanca enorme, gorro con pompón.
// Bürgermeister: abrigo negro con banda dorada y cadena de alcalde, chistera. Onkel (Sonnhausen): camisa hawaiana, gafas de sol, maleta.
// Bibliothekarin: moño gris, gafas, chaqueta lila. Herr Fröhlich: delantal del Glühweinstand, gorro de Papá Noel, bigote.
// Lebkuchenbäcker: gorro de panadero, delantal. Feuerwerksfabrikant: chaqueta naranja con chispas, gafas protectoras en la frente.
// Niños y padres: gorros de lana, orejeras, bufandas, chaquetas acolchadas de colores (makeKind / makeElter).
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, shades, topHat } from './props.js';
import { crown } from './sovolk.js';
export { crown };

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const stripesT = (a, b, n = 6, vert = false) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < n; i++) vert ? c.fillRect(i * w / n, 0, w / n / 2, h) : c.fillRect(0, i * h / n, w, h / n / 2); }, true);
const quiltT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, i * 14 + 4); c.lineTo(w, i * 14 + 4); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 5; i++) c.fillRect(0, i * 14 + 6, w, 4); }, true);
const knitT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { c.beginPath(); c.moveTo(x * 8, y * 8); c.lineTo(x * 8 + 4, y * 8 + 8); c.lineTo(x * 8 + 8, y * 8); c.fill(); } }, true);
const fur = () => mat(0xfbfbf8, { roughness: 1 });

// ---------- accesorios ----------
// casco de bici rosa: cúpula con 5 rejillas oscuras, visera, correa bajo la barbilla
export function bikeHelmet(h, col = 0xff7ab8) { const g = new THREE.Group(); g.position.set(0, 1.18, -.04); h.add(g); const sh = new THREE.MeshPhysicalMaterial({ color: col, roughness: .28, clearcoat: 1, clearcoatRoughness: .15 });
  const d = new THREE.Mesh(new THREE.SphereGeometry(.92, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), sh); d.scale.set(1, .82, 1.12); g.add(d);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.9, .07, 6, 32), mat(0xffffff, { roughness: .4 })); rim.rotation.x = Math.PI / 2; rim.scale.set(1, 1.12, 1); g.add(rim);
  for (let i = 0; i < 5; i++) { const v = box(.12, .1, 1.5, mat(0x2a1a26, { roughness: .6 }), .04, g, (i - 2) * .3, .66 - Math.abs(i - 2) * .08, 0); v.rotation.z = (i - 2) * .22; }
  const vis = box(1.1, .08, .5, sh, .04, g, 0, .1, 1.02); vis.rotation.x = -.25;
  for (const s of [-1, 1]) { const st = box(.06, 1.0, .06, mat(0x1a1a1a), 0, g, s * .78, -.45, .25); st.rotation.z = s * .1; }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
// gorro de lana con vuelta y pompón
export const beanie = (col, col2 = 0xffffff) => o => { const m = M(knitT(hex(col), hex(col2))); const b = sphere(.8, m, o.head, 0, 1.12, -.04, 18, 10); b.scale.y = .8; box(1.64, .36, 1.52, mat(col2, { roughness: 1 }), .15, o.head, 0, .92, -.04); sphere(.26, mat(col2, { roughness: 1 }), o.head, 0, 1.8, -.06, 10, 8); };
export const earmuffs = col => o => { const b = new THREE.Mesh(new THREE.TorusGeometry(.8, .06, 6, 20, Math.PI), mat(0x2a2a2a)); b.position.y = .75; o.head.add(b); for (const s of [-1, 1]) sphere(.3, mat(col, { roughness: 1 }), o.head, s * .82, .7, 0, 10, 8); };
// bufanda alrededor del cuello con dos puntas colgando
export function scarf(o, a = 0xd8202a, b = 0xffffff, long = false) { const m = M(stripesT(hex(a), hex(b), 6, true), 1); const r = new THREE.Mesh(new THREE.TorusGeometry(.62, .22, 8, 20), m); r.rotation.x = Math.PI / 2; r.position.set(0, 2.05, 0); o.spine.add(r);
  const e = box(.5, long ? 1.8 : 1.1, .14, m, .06, o.spine, .32, long ? 1.2 : 1.5, .62); e.rotation.z = -.1; const e2 = box(.46, long ? 1.4 : .8, .14, m, .06, o.spine, -.1, long ? 1.4 : 1.6, .66); e2.rotation.z = .15; o.props.scarf = [r, e, e2]; return r; }
const pigtails = (col, bow) => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { const p = sphere(.32, m, o.head, s * .86, .8, -.2, 10, 8); p.scale.set(.8, 1.4, .8); sphere(.14, mat(bow), o.head, s * .76, 1.02, -.18, 6, 4); } };
const ponyTail = col => o => { const m = mat(col, { roughness: .6 }); const p = sphere(.38, m, o.head, 0, 1.0, -.78, 10, 8); p.scale.set(.8, 1.3, .8); };
const bun = col => o => { sphere(.42, mat(col, { roughness: .6 }), o.head, 0, 1.42, -.4, 12, 8); };
// barba de Papá Noel (grande, por delante de la cara baja) y gorro rojo caído con pompón
export function santaBeard(o) { const w = fur(); const g = new THREE.Group(); o.head.add(g); const b = sphere(.86, w, g, 0, -.35, .4, 18, 12); b.scale.set(1.02, .9, .6); for (const s of [-1, 1]) { const m = sphere(.3, w, g, s * .3, .36, .74, 10, 8); m.scale.set(1.2, .45, .5); }
  sphere(.5, w, g, 0, -.95, .3, 12, 8).scale.set(.9, 1, .6); o.props.beard = g; return g; }
export function santaHat(o) { const r = mat(0xc8101e, { roughness: .7 }); const g = new THREE.Group(); g.position.set(0, 1.12, -.05); o.head.add(g); const c = new THREE.Mesh(new THREE.ConeGeometry(.82, 1.9, 18), r); c.position.set(0, .7, -.45); c.rotation.x = -.7; g.add(c);
  const brim = new THREE.Mesh(new THREE.TorusGeometry(.8, .22, 8, 24), fur()); brim.rotation.x = Math.PI / 2; g.add(brim); sphere(.26, fur(), g, 0, 1.2, -1.2, 10, 8); o.props.santaHat = g; return g; }
const goggleBand = o => { const g = new THREE.Group(); g.position.y = 1.15; o.head.add(g); const s = new THREE.Mesh(new THREE.TorusGeometry(.8, .06, 6, 24), mat(0x2a2a2a)); s.rotation.x = Math.PI / 2 - .2; g.add(s); for (const x of [-.32, .32]) cyl(.22, .22, .18, new THREE.MeshPhysicalMaterial({ color: 0x9ad8ff, roughness: .05, transparent: true, opacity: .7 }), 14, g, x, .05, .78).rotation.x = Math.PI / 2; };
const bakerHat = o => { const w = mat(0xffffff, { roughness: .7 }); cyl(.78, .76, .5, w, 20, o.head, 0, 1.3, 0); const t = sphere(.9, w, o.head, 0, 1.85, 0, 16, 10); t.scale.y = .55; };
const sunglassesUp = o => shades(o.head);

// ---------- ropa ----------
const puffer = (col, zip = 0xd8d8d8) => sp => { box(2.16, 2.08, 1.2, M(quiltT(hex(col), 'rgba(0,0,0,.25)'), .55), .2, sp, 0, 1.0, -.02); box(.1, 1.9, .06, mat(zip, { metalness: .6, roughness: .3 }), .02, sp, 0, 1.0, .62); box(.22, .3, .08, mat(zip, { metalness: .7 }), .03, sp, 0, 1.7, .66); };
const openCoat = (col, inner) => sp => { const j = mat(col, { roughness: .8 }); for (const s of [-1, 1]) box(.74, 2.06, 1.18, j, .12, sp, s * .7, 1.0, -.02); box(.7, 2.0, 1.06, mat(inner, { roughness: .8 }), .1, sp, 0, 1.0, -.06); for (const s of [-1, 1]) box(.3, 1.2, .1, j, .04, sp, s * .5, 1.5, .6); };
const woolCoat = col => sp => { box(2.14, 2.08, 1.18, mat(col, { roughness: .95 }), .14, sp, 0, 1.0, -.02); for (const y of [1.5, 1.0, .5]) sphere(.09, mat(0x1a1a1a), sp, 0, y, .62, 6, 4); box(2.2, .42, 1.24, mat(col, { roughness: 1 }), .14, sp, 0, 1.92, 0); };
const snowsuit = col => sp => { box(2.16, 2.08, 1.2, M(quiltT(hex(col), 'rgba(0,0,0,.2)'), .5), .25, sp, 0, 1.0, -.02); box(.12, 1.9, .06, mat(0xff4a8a), .02, sp, 0, 1.0, .62); };
const santaSuit = sp => { const r = mat(0xc8101e, { roughness: .6 }); const b = box(2.5, 2.2, 1.7, r, .5, sp, 0, 1.0, .1); for (const y of [1.6, 1.0]) sphere(.11, mat(0x1a1a1a), sp, 0, y, 1.0, 6, 4); box(2.56, .4, 1.76, mat(0x1a1a1a, { roughness: .4 }), .15, sp, 0, .55, .1); box(.6, .5, .1, mat(0xf2c030, { metalness: .9, roughness: .2 }), .05, sp, 0, .55, 1.0); box(.36, .3, .12, mat(0x1a1a1a), .02, sp, 0, .55, 1.04); box(.4, 2.0, .1, fur(), .05, sp, 0, 1.1, .98); box(2.56, .36, 1.76, fur(), .15, sp, 0, -.05, .1); };
const mayorCoat = sp => { box(2.14, 2.08, 1.18, mat(0x141418, { roughness: .6 }), .14, sp, 0, 1.0, -.02); const sash = box(.4, 2.6, .1, mat(0xf2c030, { metalness: .5, roughness: .3 }), .03, sp, 0, 1.0, .62); sash.rotation.z = .6;
  const ch = new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 6, 20, Math.PI), mat(0xf2c030, { metalness: .9, roughness: .2 })); ch.rotation.z = Math.PI; ch.position.set(0, 1.9, .64); sp.add(ch); sphere(.2, mat(0xf2c030, { metalness: .9, roughness: .2 }), sp, 0, 1.3, .7, 10, 8); };
const hawaii = sp => { box(2.08, 2.04, 1.12, M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#2ab8c8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c.fillStyle = ['#ff5a85', '#ffd23f', '#ffffff'][i % 3]; const x = (i * 23) % w, y = (i * 37) % h; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + Math.cos(k * 1.25) * 4, y + Math.sin(k * 1.25) * 4, 4, 2, k * 1.25, 0, 7); c.fill(); } } }, true)), .14, sp, 0, 1.0, -.02); };
const cardigan = sp => { box(2.08, 2.04, 1.12, mat(0xf4ecd8, { roughness: .8 }), .12, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.82, 1.9, .14, mat(0x7a4a9a, { roughness: 1 }), .06, sp, s * .6, 1.0, .58); box(2.12, 1.9, .5, mat(0x7a4a9a, { roughness: 1 }), .1, sp, 0, 1.0, -.35); };
const apron = (col, txtc) => sp => { box(2.08, 2.04, 1.12, mat(col, { roughness: .8 }), .12, sp, 0, 1.0, -.02); box(1.7, 1.9, .1, mat(txtc, { roughness: .8 }), .04, sp, 0, .9, .6); };
const sparkJacket = sp => { box(2.14, 2.06, 1.16, M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ff7a1a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { c.fillStyle = ['#ffe04a', '#ffffff', '#d8202a'][i % 3]; const x = (i * 29) % w, y = (i * 17) % h; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, r = k % 2 ? 2 : 6; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } }, true)), .14, sp, 0, 1.0, -.02); };

export function makeTheo(scene) { const o = mk(scene, S({ seed: 9601, scale: .8, skin: 0xfadcc8, shirt: 0x1a6a7a, shirt2: 0x1a6a7a, cuffs: 0x0e4a56, pants: 0x6a6e78, shoes: 0x5a3a22, sole: 0x2a1a10, gloves: 0xd8202a,
  hair: 0xb07a4a, hairBuild: hairS(0xb07a4a, 'fringe'), torsoDetail: puffer(0x1a7a8a), face: { iris: '#4a7aa8', browColor: '#9a6a3a', blush: 1, freckles: 1 } }), [o => { o.props.helmet = bikeHelmet(o.head); }]); scarf(o, 0xffd23f, 0x2a6ad8); return o; }
export function makeJonte(scene) { const o = mk(scene, S({ seed: 9602, scale: .94, skin: 0xe8b48c, shirt: 0x7a1420, shirt2: 0x7a1420, cuffs: 0x5a0a14, pants: 0x2a2a34, shoes: 0x1a1a1a, sole: 0x0a0a0a,
  hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'spiky'), torsoDetail: openCoat(0x7a1420, 0xf4f0e8), face: { iris: '#4a2a14', browColor: '#1a120c', blush: .5 } }), [o => { o.props.crown = crown(o.head); }]); scarf(o, 0x1a8a3a, 0x0e5a26, true); return o; }
export function makeMama(scene) { return mk(scene, S({ seed: 9603, scale: 1.0, skin: 0xf0c4a4, shirt: 0x6a2a5a, shirt2: 0x6a2a5a, cuffs: 0x4a1a3e, pants: 0x2a2a3a, shoes: 0x3a2a2a, hair: 0x7a4a2a, hairBuild: hairS(0x7a4a2a, 'plain'),
  torsoDetail: woolCoat(0x6a2a5a), face: { iris: '#4a7a4a', browColor: '#5a321a', blush: .25, lips: '#c06a6a' } }), [ponyTail(0x7a4a2a)]); }
export function makeOma(scene) { return mk(scene, S({ seed: 9604, scale: .92, skin: 0xf4d0b8, shirt: 0x8a2a2a, shirt2: 0x8a2a2a, cuffs: 0x6a1a1a, pants: 0x3a3a4a, shoes: 0x2a2a2a, hair: 0xe8e8ec, hairBuild: hairS(0xe8e8ec, 'plain'), skirt: 0x3a3a4a,
  torsoDetail: sp => { box(2.08, 2.04, 1.12, M(knitT('#8a2a2a', '#f4ecd8')), .12, sp, 0, 1.0, -.02); }, face: { iris: '#5a6a7a', browColor: '#c8c8cc', blush: .6, lips: '#b8606a' } }), [bun(0xe8e8ec), o => glasses(o.head)]); }
export function makeLotta(scene) { return mk(scene, S({ seed: 9605, scale: .62, skin: 0xf8dcc8, shirt: 0xffd23f, shirt2: 0xffd23f, cuffs: 0xffd23f, pants: 0xffd23f, shoes: 0xff6aa0, gloves: 0xff6aa0,
  hair: 0xf0d070, hairBuild: hairS(0xf0d070, 'fringe'), torsoDetail: snowsuit(0xffd23f), face: { iris: '#3a7aa8', browColor: '#d8b050', blush: 1 } }), [pigtails(0xf0d070, 0xff4a8a), beanie(0xff6aa0)]); }
export function makeSanta(scene) { const o = mk(scene, S({ seed: 9606, scale: 1.22, skin: 0xf6c8a8, shirt: 0xc8101e, shirt2: 0xc8101e, cuffs: 0xfbfbf8, pants: 0xc8101e, shoes: 0x141414, sole: 0x0a0a0a, gloves: 0x1a1a1a,
  hair: 0xfbfbf8, hairBuild: hairS(0xfbfbf8, 'plain'), torsoDetail: santaSuit, face: { iris: '#3a6aa8', browColor: '#ffffff', blush: 1.2 } }), []); santaBeard(o); santaHat(o); return o; }
// Papá Noel de vacaciones: barriga al aire, bañador rosa de flores, gafas de sol, la misma barba
const trunksF = sp => { box(2.5, 2.2, 1.7, mat(0xf6c8a8, { roughness: .7 }), .6, sp, 0, 1.0, .1); box(2.56, .9, 1.76, M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ff4a8a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = ['#ffd23f', '#ffffff'][i % 2]; c.beginPath(); c.arc((i * 23) % w, (i * 37) % h, 6, 0, 7); c.fill(); } }, true), .6), .2, sp, 0, -.05, .1); };
export function makeSantaSun(scene) { const o = mk(scene, S({ seed: 9613, scale: 1.22, skin: 0xf6c8a8, shirt: 0xf6c8a8, shirt2: 0xf6c8a8, cuffs: 0xf6c8a8, pants: 0xff4a8a, shoes: 0xf6c8a8, sole: 0xd8a888, shorts: true, sleeveShort: true,
  hair: 0xfbfbf8, hairBuild: hairS(0xfbfbf8, 'plain'), torsoDetail: trunksF, face: { iris: '#3a6aa8', browColor: '#ffffff', blush: 1.4 } }), [o => shades(o.head)]); santaBeard(o); return o; }
export function makeMayor(scene) { return mk(scene, S({ seed: 9607, scale: 1.06, skin: 0xf0c0a0, shirt: 0x141418, shirt2: 0x141418, cuffs: 0x141418, pants: 0x141418, shoes: 0x0a0a0a, hair: 0xb8b8b8, hairBuild: hairS(0xb8b8b8, 'bald'),
  torsoDetail: mayorCoat, face: { iris: '#3a3a3a', browColor: '#9a9a9a', blush: .6 } }), [o => topHat(o.head), o => mustache(o.head, 0xd8d8d8)]); }
export function makeOnkel(scene) { return mk(scene, S({ seed: 9608, scale: 1.04, skin: 0xd8945e, shirt: 0x2ab8c8, shirt2: 0x2ab8c8, cuffs: 0x2ab8c8, pants: 0xe8dcc0, shoes: 0x8a5a2a, shorts: true, sleeveShort: true, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'swoop'),
  torsoDetail: hawaii, face: { iris: '#3a2410', browColor: '#2a1a10', blush: .5 } }), [sunglassesUp]); }
export function makeBiblio(scene) { return mk(scene, S({ seed: 9609, scale: .98, skin: 0xf4d0b8, shirt: 0xf4ecd8, shirt2: 0x7a4a9a, cuffs: 0x7a4a9a, pants: 0x4a4a5a, shoes: 0x3a2a2a, hair: 0xb8b8c0, hairBuild: hairS(0xb8b8c0, 'plain'), skirt: 0x4a4a5a,
  torsoDetail: cardigan, face: { iris: '#5a6a7a', browColor: '#a0a0a8', blush: .4, lips: '#b8606a' } }), [bun(0xb8b8c0), o => glasses(o.head)]); }
export function makeFroehlich(scene) { const o = mk(scene, S({ seed: 9610, scale: 1.1, skin: 0xf0b890, shirt: 0x2a5a3a, shirt2: 0x2a5a3a, cuffs: 0x2a5a3a, pants: 0x2a2a3a, shoes: 0x1a1a1a, hair: 0x5a3a2a, hairBuild: hairS(0x5a3a2a, 'bald'),
  torsoDetail: apron(0x2a5a3a, 0x8a1a2a), face: { iris: '#3a2a1a', browColor: '#3a2a1a', blush: .9 } }), [o => mustache(o.head, 0x5a3a2a)]); santaHat(o); return o; }
export function makeBaecker(scene) { return mk(scene, S({ seed: 9611, scale: 1.06, skin: 0xe8b48c, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xfafafa, pants: 0x3a3a4a, shoes: 0x1a1a1a, hair: 0x3a2a1a, hairBuild: hairS(0x3a2a1a, 'bald'),
  torsoDetail: apron(0xfafafa, 0x8a5a2a), face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .7 } }), [bakerHat]); }
export function makeFabrikant(scene) { return mk(scene, S({ seed: 9612, scale: 1.02, skin: 0xc68b5e, shirt: 0xff7a1a, shirt2: 0xff7a1a, cuffs: 0x2a2a2a, pants: 0x2a2a34, shoes: 0x1a1a1a, hair: 0x1a1a1a, hairBuild: hairS(0x1a1a1a, 'spiky'),
  torsoDetail: sparkJacket, face: { iris: '#2a1a10', browColor: '#1a1a1a', blush: .3 } }), [goggleBand]); }
// niños y padres del pueblo en invierno
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a];
const HS = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'plain'];
const JK = [0x2a8ad8, 0xff5a85, 0x3ab86a, 0xffd23f, 0x8a5aff, 0xff8a2a, 0x2ad8c8, 0xd8202a, 0x1a3a8a, 0xf4f4f4];
export function makeKind(scene, i) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const skin = SK[r(1) % SK.length], hair = HC[r(2) % HC.length], st = HS[(i * 3 + 1) % HS.length];
  const jk = JK[(i * 3 + 1) % JK.length], hat = JK[(i * 5 + 4) % JK.length];
  const acc = [[beanie(hat)], [earmuffs(hat)], [beanie(hat, 0xd8202a)], [], [pigtails(hair, hat), beanie(hat)], [beanie(hat, JK[(i + 2) % JK.length])]][i % 6];
  const o = mk(scene, S({ seed: 9700 + i, scale: .64 + (i % 5) * .06, skin, shirt: jk, shirt2: jk, cuffs: jk, pants: [0x3a3a4a, 0x2a3a5a, 0x5a4a3a, 0x2a2a32][i % 4], shoes: [0x5a3a22, 0x1a1a1a, 0xd8202a, 0x2a4a8a][i % 4], gloves: hat,
    hair, hairBuild: hairS(hair, st), torsoDetail: puffer(jk), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .9 } }), acc);
  if (i % 2 === 0) scarf(o, JK[(i + 3) % JK.length], 0xffffff); return o; }
export function makeElter(scene, i) { const skin = SK[(i * 5 + 1) % SK.length], hair = HC[(i * 3 + 2) % HC.length]; const sh = [0x5a6a8a, 0x8a5a4a, 0x4a6a4a, 0x6a4a7a, 0x5a5a5a, 0x8a7a5a][i % 6];
  return mk(scene, S({ seed: 9800 + i, scale: .98 + (i % 3) * .04, skin, shirt: sh, shirt2: sh, cuffs: sh, pants: [0x3a3a4a, 0x4a3a2a, 0x2a3a5a][i % 3], shoes: 0x2a2a2a, hair, hairBuild: hairS(hair, ['plain', 'long', 'swoop', 'bald', 'plain', 'long'][i % 6]),
    torsoDetail: woolCoat(sh), face: { iris: '#4a4a4a', browColor: hex(hair), blush: .5 } }), [[beanie(0x8a2a2a)], [o => glasses(o.head)], [o => mustache(o.head, hair)], [earmuffs(0xf4f4f4)]][i % 4]); }
export const HAIR = { mama: ['17266891295', { y: 0 }], lotta: ['12340233084', { y: -.12, tint: 0xfff0c0 }] };
