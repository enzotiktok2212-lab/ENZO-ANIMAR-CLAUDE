// EXGLAS — reparto propio (invierno del norte de Alemania). Nadie se parece al vídeo de referencia.
// Tim (yo, ≈22): sobrecamisa de pana color óxido abierta sobre sudadera gris jaspeada con capucha, bufanda mostaza, vaqueros negros, botas marrones.
// Lena (≈22): abrigo acolchado burdeos con cuello alto, bufanda de punto crema con flecos, vaqueros claros, botas camel; melena castaña real.
// Herr Brandt (≈78): gorra plana de tweed, chaqueta de pana marrón con coderas, chaleco de rombos, gafas, bigote blanco, bastón.
// Kowalski-Zwillinge (≈9): idénticos, chubasquero amarillo con botones de trenca, gorro de lana rojo con pompón, botas de agua verdes.
// Friseur Enzo: camisa negra remangada, delantal de cuero, bigote negro engominado, pelo peinado hacia atrás.
// Dönermann Murat: camisa blanca, delantal granate, gorra negra, barba corta.
// Oma Hilde: rebeca lila de punto con broche, falda gris, delantal de flores, moño blanco, gafas en cadena.
// Mats (mejor amigo): chaleco acolchado naranja sobre sudadera turquesa, gorro beanie negro, rizos.
// Bürgermeister Krüger: traje azul noche, cadena de alcalde dorada (Amtskette), pajarita, raya al lado gris.
// Mama von Lena: jersey azul celeste de cuello vuelto, melena corta castaña, pendientes.
import { THREE, mat, box, cyl, sphere, canvasTex, RNG } from './engine.js';
import { mk, hairS, glasses, mustache } from './props.js';
import { flatCap } from './cast.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const knitT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 2; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 6); c.lineTo(x + 8, y); c.stroke(); } }, true);
const cordT = a => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 4) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, 0, 1.5, h); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 2, 0, 1, h); } }, true);
const heather = a => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(7); for (let i = 0; i < 700; i++) { c.fillStyle = r() > .5 ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.12)'; c.fillRect(r() * w, r() * h, 2, 1); } }, true);
const diamond = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { c.beginPath(); c.moveTo(x + 8, y); c.lineTo(x + 16, y + 8); c.lineTo(x + 8, y + 16); c.lineTo(x, y + 8); c.fill(); } }, true);
const quilt = a => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { const g = c.createLinearGradient(0, y, 0, y + 16); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); c.fillStyle = g; c.fillRect(0, y, w, 16); } }, true);
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });

// bufanda: vuelta al cuello + caída delante (flecos)
const scarf = (col, fr = true) => sp => { const m = mat(col, { roughness: 1, map: knitT(hex(col), 'rgba(0,0,0,.18)') }); const r = new THREE.Mesh(new THREE.TorusGeometry(.66, .22, 8, 20), m); r.rotation.x = Math.PI / 2; r.position.set(0, 2.06, .02); r.scale.set(1, 1.1, .9); sp.add(r);
  const t = box(.42, 1.3, .2, m, .08, sp, .4, 1.45, .62); t.rotation.z = .08; if (fr) for (let k = 0; k < 4; k++) box(.06, .22, .06, m, .01, sp, .26 + k * .09, .72, .62); };
// sobrecamisa de pana abierta sobre sudadera con capucha
const timTop = sp => { const h = M(heather('#8a8e96'), .95); box(2.06, 2.04, 1.1, h, .14, sp, 0, 1.0, -.02); const hd = box(1.6, .62, .62, h, .24, sp, 0, 2.0, -.58); hd.rotation.x = .3; for (const s of [-1, 1]) cyl(.035, .035, .7, mat(0xf2f2f2), 6, sp, s * .2, 1.5, .6);
  const c = M(cordT('#a8502a'), .9); for (const s of [-1, 1]) { box(.66, 2.1, 1.16, c, .1, sp, s * .74, 1.0, 0); box(.5, .44, .08, c, .03, sp, s * .74, 1.5, .62); box(.06, .06, .04, mat(0x3a2a1a), 0, sp, s * .74, 1.7, .66); const col = box(.5, .3, .6, c, .08, sp, s * .55, 2.06, .3); col.rotation.z = s * .5; } box(2.12, 2.1, .5, c, .1, sp, 0, 1.0, -.34);
  for (let k = 0; k < 4; k++) sphere(.06, mat(0xe8dcc0), sp, .42, .4 + k * .45, .62, 6, 4); };
const lenaTop = sp => { const q = M(quilt('#7a1a2e'), .55); box(2.16, 2.12, 1.18, q, .2, sp, 0, 1.0, 0); cyl(.68, .72, .55, q, 20, sp, 0, 2.15, 0); box(.06, 2.0, .06, mat(0xd8b040, { metalness: .9 }), 0, sp, 0, 1.0, .62);
  for (const s of [-1, 1]) box(.5, .06, .06, mat(0xd8b040, { metalness: .9 }), 0, sp, s * .55, .8, .62); };
const brandtTop = sp => { const v = M(diamond('#3a4a6a', '#c8a040')); box(2.04, 2.0, 1.08, v, .12, sp, 0, 1.0, 0); box(.5, .9, .06, mat(0xf4f0e4), .02, sp, 0, 1.6, .55); box(.16, .7, .05, mat(0x6a1a1a), .02, sp, 0, 1.55, .59);
  const c = M(cordT('#6a4a2a')); for (const s of [-1, 1]) { box(.62, 2.1, 1.16, c, .1, sp, s * .76, 1.0, 0); const l = box(.4, 1.0, .1, c, .05, sp, s * .52, 1.6, .6); l.rotation.z = s * .3; } box(2.14, 2.1, .5, c, .1, sp, 0, 1.0, -.34); };
const twinTop = sp => { const y = mat(0xffd21a, { roughness: .3 }); box(2.16, 2.12, 1.18, y, .2, sp, 0, 1.0, 0); for (let k = 0; k < 3; k++) { box(.36, .12, .1, mat(0x6a4a1a), .04, sp, .28, .5 + k * .5, .62); box(.06, .3, .06, mat(0xf4e8c8), 0, sp, .28, .5 + k * .5, .66); } box(2.2, .3, 1.22, y, .1, sp, 0, .04, 0); };
const friseurTop = sp => { box(2.04, 2.02, 1.08, mat(0x18181c, { roughness: .6 }), .12, sp, 0, 1.0, 0); const a = mat(0x6a3a1a, { roughness: .45 }); box(1.7, 1.6, .1, a, .04, sp, 0, .8, .58); for (const s of [-1, 1]) box(.1, .9, .06, a, .02, sp, s * .55, 1.85, .57); for (const x of [-.5, 0, .5]) box(.08, .6, .08, mat(0xc8ccd4, { metalness: .9 }), .02, sp, x, 1.3, .66); };
const doenerTop = sp => { box(2.04, 2.02, 1.08, mat(0xf4f4f0, { roughness: .7 }), .12, sp, 0, 1.0, 0); const a = mat(0x7a1a22, { roughness: .7 }); box(1.7, 1.5, .1, a, .04, sp, 0, .75, .58); for (const s of [-1, 1]) box(.1, .8, .06, a, .02, sp, s * .55, 1.9, .57); };
const omaTop = sp => { const k = M(knitT('#9a7ac8', 'rgba(255,255,255,.2)'), 1); box(2.1, 2.06, 1.14, k, .16, sp, 0, 1.0, 0); box(.5, 1.9, .06, mat(0xf4f0f8), .02, sp, 0, 1.0, .58); for (let q = 0; q < 4; q++) sphere(.07, mat(0xf4f0e8), sp, .32, .4 + q * .42, .62, 6, 4);
  const br = sphere(.14, mat(0xd8b040, { metalness: .9, roughness: .2 }), sp, -.5, 1.65, .62, 8, 6); };
const matsTop = sp => { box(2.06, 2.04, 1.1, mat(0x1aa8a8, { roughness: .9 }), .14, sp, 0, 1.0, -.02); const hd = box(1.6, .62, .62, mat(0x1aa8a8, { roughness: .9 }), .24, sp, 0, 2.0, -.58); hd.rotation.x = .3;
  const q = M(quilt('#f0701a'), .5); for (const s of [-1, 1]) box(.7, 1.95, 1.18, q, .12, sp, s * .72, 1.0, 0); box(2.16, 1.95, .5, q, .1, sp, 0, 1.0, -.36); box(.05, 1.85, .05, mat(0xc8c8c8, { metalness: .8 }), 0, sp, .38, 1.0, .62); };
const mayorTop = sp => { const j = mat(0x14203a, { roughness: .45 }); box(2.08, 2.06, 1.1, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); for (const s of [-1, 1]) { const l = box(.42, 1.1, .08, j, .04, sp, s * .42, 1.55, .58); l.rotation.z = s * .32; }
  const bw = mat(0xb81a2a, { roughness: .5 }); for (const s of [-1, 1]) { const b = box(.3, .24, .1, bw, .06, sp, s * .17, 1.98, .62); b.rotation.z = s * .4; }
  const g = mat(0xe9c23a, { metalness: .9, roughness: .2, emissive: 0x5a4000, emissiveIntensity: .2 }); for (let i = 0; i < 13; i++) { const a = Math.PI + i / 12 * Math.PI; box(.2, .15, .08, g, .03, sp, Math.cos(a) * .74, 1.95 + Math.sin(a) * .7, .6); } const md = cyl(.34, .34, .08, g, 18, sp, 0, 1.18, .64); md.rotation.x = Math.PI / 2; };
const mamaTop = sp => { const k = M(knitT('#7ab0d8', 'rgba(255,255,255,.22)'), 1); box(2.1, 2.06, 1.14, k, .16, sp, 0, 1.0, 0); cyl(.66, .7, .5, k, 18, sp, 0, 2.12, 0); };
// piernas: botas (caña alta) — cubren espinilla
const boots = col => o => { for (const lg of [o.lL, o.lR]) if (lg?.kn) { const b = box(.98, 1.25, 1.0, mat(col, { roughness: .55 }), .14, lg.kn, 0, -1.25, .02); box(1.0, .18, 1.02, mat(0x2a1a10), .05, lg.kn, 0, -.65, .02); } };
const pompom = (col, cuff) => o => { const m = M(knitT(hex(col), 'rgba(255,255,255,.2)'), 1); const b = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 10, 0, 6.283, 0, 1.4), m); b.position.y = 1.0; b.scale.set(1.04, .85, 1.04); o.head.add(b); cyl(.78, .78, .32, mat(cuff, { roughness: 1 }), 20, o.head, 0, 1.05, 0); sphere(.3, mat(0xffffff, { roughness: 1 }), o.head, 0, 1.75, 0, 10, 8); };
const beanie = col => o => { const m = M(knitT(hex(col), 'rgba(255,255,255,.12)'), 1); const b = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 10, 0, 6.283, 0, 1.3), m); b.position.y = 1.05; b.scale.set(1.04, .78, 1.04); o.head.add(b); cyl(.78, .78, .36, m, 20, o.head, 0, 1.1, 0); };
const blackCap = o => { const m = mat(0x1a1a1a, { roughness: .6 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.72, 24, 10, 0, 6.283, 0, 1.3), m); c.position.y = 1.08; c.scale.y = .7; o.head.add(c); const b = box(1.0, .08, .7, m, .03, o.head, 0, 1.12, .75); b.rotation.x = -.15; };
const beard = col => o => { const m = mat(col, { roughness: 1 }); box(1.3, .55, .3, m, .14, o.head, 0, .22, .6); for (const s of [-1, 1]) box(.3, .6, .7, m, .1, o.head, s * .58, .45, .3); box(.8, .14, .12, m, .05, o.head, 0, .52, .72); };
const earrings = (col = 0xe9c23a) => o => { for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.1, .025, 6, 14), mat(col, { metalness: .9, roughness: .2 })); r.position.set(s * .7, .22, .05); r.rotation.y = Math.PI / 2; o.head.add(r); } };
const cane = o => { if (!o.aR?.hand) return; const c = cyl(.07, .07, 4.2, mat(0x3a2414, { roughness: .4 }), 8, o.aR.hand, 0, -2, .1); const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .07, 6, 12, Math.PI), mat(0x3a2414)); h.position.set(.3, 0, .1); o.aR.hand.add(h); o.props = o.props || {}; o.props.cane = c; };

export function makeTim(scene) { return mk(scene, S({ seed: 7101, scale: .95, skin: 0xf0c4a2, shirt: 0x8a8e96, shirt2: 0xa8502a, cuffs: 0xa8502a, pants: 0x1e1e24, shoes: 0x6a4224, sole: 0x2a1a10, hair: 0x5a3a20, hairBuild: () => {},
  torsoDetail: timTop, face: { iris: '#5a7a4a', browColor: '#4a2e18', blush: .3 } }), [boots(0x6a4224), o => scarf(0xe8b020)(o.spine)]); }
export function makeLenaX(scene) { return mk(scene, S({ seed: 7102, scale: .9, skin: 0xf6cdb0, shirt: 0x7a1a2e, shirt2: 0x7a1a2e, cuffs: 0x5a1020, pants: 0x9ab8d8, shoes: 0xc8925a, sole: 0x5a3a20, hair: 0x5a3018, hairBuild: () => {},
  torsoDetail: lenaTop, face: { iris: '#5a3a1a', browColor: '#4a2410', blush: .6, freckles: 1, lips: '#d05a6a' } }), [boots(0xc8925a), o => scarf(0xf4ead8)(o.spine), earrings()]); }
export function makeBrandt(scene) { return mk(scene, S({ seed: 7103, scale: .94, skin: 0xf0c0a0, shirt: 0x3a4a6a, shirt2: 0x6a4a2a, cuffs: 0x5a3a1a, pants: 0x5a5048, shoes: 0x2a1a10, hair: 0xe8e8e8, hairBuild: hairS(0xe8e8e8, 'bald'),
  torsoDetail: brandtTop, face: { iris: '#4a6a8a', browColor: '#e0e0e0', blush: .5 } }), [o => mustache(o.head, 0xf0f0f0), o => glasses(o.head), o => flatCap(o.head, 0x6b5a48), cane]); }
export function makeTwin(scene, i) { return mk(scene, S({ seed: 7110 + i, scale: .7, skin: 0xf6d0b4, shirt: 0xffd21a, shirt2: 0xffd21a, cuffs: 0xe8b800, pants: 0x3a5a8a, shoes: 0x2a8a3a, sole: 0x1a5a1a, hair: 0xe8c070, hairBuild: hairS(0xe8c070, 'plain'),
  torsoDetail: twinTop, face: { iris: '#3a7ab8', browColor: '#c8a050', blush: .6, freckles: 1 } }), [boots(0x2a8a3a), pompom(0xd8202a, 0xb81a1a)]); }
export function makeFriseur(scene) { return mk(scene, S({ seed: 7104, scale: 1.0, skin: 0xd8a07a, shirt: 0x18181c, shirt2: 0x18181c, cuffs: 0x18181c, pants: 0x2a2a30, shoes: 0x111111, hair: 0x111111, hairBuild: hairS(0x111111, 'plain'),
  torsoDetail: friseurTop, face: { iris: '#3a2a1a', browColor: '#111111', blush: .2 } }), [o => mustache(o.head, 0x111111)]); }
export function makeDoener(scene) { return mk(scene, S({ seed: 7105, scale: 1.02, skin: 0xc8946a, shirt: 0xf4f4f0, shirt2: 0xf4f4f0, cuffs: 0xe8e8e0, pants: 0x2a2a30, shoes: 0x1a1a1a, hair: 0x1a1008, hairBuild: hairS(0x1a1008, 'buzz'),
  torsoDetail: doenerTop, face: { iris: '#3a2a1a', browColor: '#1a1008', blush: .2 } }), [beard(0x1a1008), blackCap]); }
export function makeOmaX(scene) { return mk(scene, S({ seed: 7106, scale: .84, skin: 0xf4d0b8, shirt: 0x9a7ac8, shirt2: 0x9a7ac8, cuffs: 0x7a5aa8, pants: 0x6a6a76, shoes: 0x5a3a2a, hair: 0xf4f4f4, hairBuild: hairS(0xf4f4f4, 'bun'),
  skirt: 0x6a6a76, apron: 0xf8e0e8, apronBow: 0xf8e0e8, torsoDetail: omaTop, face: { iris: '#5a7a9a', browColor: '#d8d8d8', blush: .6, lips: '#c8606a' } }), [o => glasses(o.head)]); }
export function makeMatsX(scene) { return mk(scene, S({ seed: 7107, scale: .96, skin: 0xb07850, shirt: 0x1aa8a8, shirt2: 0x1aa8a8, cuffs: 0x168a8a, pants: 0x3a3e48, shoes: 0xf4f4f4, sole: 0xf05a1a, hair: 0x1a1008, hairBuild: () => {},
  torsoDetail: matsTop, face: { iris: '#3a2a1a', browColor: '#1a1008', blush: .2 } }), [beanie(0x1a1a1e)]); }
export function makeKrueger(scene) { return mk(scene, S({ seed: 7108, scale: 1.04, skin: 0xf0bc98, shirt: 0x14203a, shirt2: 0x14203a, cuffs: 0xffffff, pants: 0x14203a, shoes: 0x111111, hair: 0xa8a8a8, hairBuild: hairS(0xa8a8a8, 'plain'),
  torsoDetail: mayorTop, face: { iris: '#4a5a7a', browColor: '#9a9a9a', blush: .45 } }), [o => glasses(o.head)]); }
export function makeMamaL(scene) { return mk(scene, S({ seed: 7109, scale: .92, skin: 0xf4c8aa, shirt: 0x7ab0d8, shirt2: 0x7ab0d8, cuffs: 0x5a90b8, pants: 0x3a3a4a, shoes: 0x3a2a1a, hair: 0x6a3a1a, hairBuild: () => {},
  torsoDetail: mamaTop, face: { iris: '#5a3a1a', browColor: '#4a2410', blush: .5, lips: '#c8505a' } }), [earrings(0xd8dce4)]); }
