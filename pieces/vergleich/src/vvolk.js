// VERGLEICH — reparto propio (nada de la referencia).
// MAX (≈14, el narrador, alemán criado en el lado austriaco): pelo rubio despeinado, chaqueta acolchada verde oliva abierta sobre
//   sudadera crema con capucha, vaqueros claros con dobladillo, zapatillas rojas; una chapa austriaca en la chaqueta.
// JONAS (≈14, alemán): pelo negro revuelto, gafas redondas, cortavientos amarillo con franja negra y vivos rojos, pantalón de chándal negro, zapatillas blancas.
// HERR GRÜNDLICH (vecino alemán de la basura): camisa blanca de manga corta con corbata, bermudas beige, calcetines blancos con sandalias, gafas, bigote.
// RASER (conductor del BMW): polo negro, gafas de sol, pelo engominado. IMBISS-WIRT: delantal blanco, gorra roja.
// OPA FRANZ (austriaco gruñón): Janker gris con ribetes verdes, sombrero tirolés, bigote blanco. HERR OBER (camarero vienés): chaleco negro, pajarita.
// Extras: alemanes con ropa de calle (ecast) y austriacos con Tracht (bvolk).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, glasses, mustache, cap, shades } from './props.js';
import { tyroleanHat } from './cast.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const fabric = (base, line, n = 14) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.globalAlpha = .18; c.lineWidth = 1; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(0, i * h / n); c.lineTo(w, i * h / n + 6); c.stroke(); } }, [1, 1]);
const fm = (col, line = '#000000', r = .85) => new THREE.MeshStandardMaterial({ color: 0xffffff, map: fabric(hex(col), line), roughness: r });

// ---------- MAX ----------
const maxTorso = sp => { const hood = fm(0xefe4cc, '#8a7a5a'), jk = mat(0x5a6a3a, { roughness: .6 });
  box(2.1, 2.06, 1.12, hood, .16, sp, 0, 1.02, 0);
  for (const s of [-1, 1]) { const p = box(.74, 2.0, 1.18, jk, .14, sp, s * .7, 1.02, 0); for (let k = 0; k < 4; k++) box(.76, .06, 1.2, mat(0x4a5a2e, { roughness: .6 }), .01, sp, s * .7, .35 + k * .45, 0); box(.05, 1.9, .05, mat(0xc8a040, { metalness: .8 }), .01, sp, s * .34, 1.0, .6); }
  box(2.18, .5, 1.24, jk, .2, sp, 0, 2.0, -.05); const hd = box(1.5, .55, .5, hood, .2, sp, 0, 2.05, -.6); hd.rotation.x = .35;
  for (const s of [-1, 1]) { cyl(.04, .04, .6, mat(0xe8702a), 6, sp, s * .2, 1.6, .6); sphere(.06, mat(0xe8702a), sp, s * .2, 1.28, .6, 6, 4); }
  box(1.1, .45, .08, hood, .06, sp, 0, .45, .58);
  const pin = textPlane(.32, .32, 32, 32, (c, w, h) => { c.fillStyle = '#ed2939'; c.beginPath(); c.arc(w / 2, h / 2, 15, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(2, h / 2 - 5, w - 4, 10); }); pin.position.set(-.72, 1.6, .62); sp.add(pin); };
export function makeMax(scene) { return fin(mk(scene, S({ seed: 9101, scale: .9, skin: 0xf6d2b4, shirt: 0x5a6a3a, shirt2: 0x5a6a3a, cuffs: 0xefe4cc, pants: 0x8ab4dc, shoes: 0xd8262a, sole: 0xf4f4f4, hairBuild: NOHAIR,
  torsoDetail: maxTorso, face: { iris: '#3a7ab8', browColor: '#b88a3a', blush: .35, freckles: 1 } }), [o => { for (const leg of [o.lL, o.lR]) box(1.02, .26, 1.02, mat(0x9ac0e4), .1, leg.kn, 0, -1.7, 0); }])); }

// ---------- JONAS ----------
const jonasTorso = sp => { const y = mat(0xf2c21a, { roughness: .45 }), k = mat(0x18181c, { roughness: .6 }), r = mat(0xd8202a, { roughness: .5 });
  box(2.12, 2.08, 1.14, y, .16, sp, 0, 1.02, 0); box(2.14, .5, 1.16, k, .1, sp, 0, 1.25, 0); box(2.15, .08, 1.17, r, .02, sp, 0, .98, 0); box(2.15, .08, 1.17, r, .02, sp, 0, 1.52, 0);
  box(.06, 1.9, .05, mat(0x2a2a2e), .01, sp, 0, 1.0, .59); box(1.4, .5, 1.3, y, .2, sp, 0, 2.08, 0); box(.8, .5, .1, mat(0x1a1a1e), .05, sp, .5, .5, .58); };
export function makeJonas(scene) { return fin(mk(scene, S({ seed: 9102, scale: .9, skin: 0xf2c8a6, shirt: 0xf2c21a, shirt2: 0xf2c21a, cuffs: 0x18181c, pants: 0x1e1e24, shoes: 0xf4f4f4, sole: 0xd8202a, hairBuild: NOHAIR,
  torsoDetail: jonasTorso, face: { iris: '#5a3a1a', browColor: '#1a1210', blush: .3 } }), [o => glasses(o.head), o => { for (const leg of [o.lL, o.lR]) box(.08, 2.2, .08, mat(0xf4f4f4), 0, leg.kn, .52, -.6, 0); }])); }

// ---------- HERR GRÜNDLICH ----------
const shirtTie = (col = 0xf8f8f4, tie = 0x2a3a6a) => sp => { box(2.1, 2.06, 1.12, fm(col, '#a8b0c0'), .16, sp, 0, 1.02, 0); const t = box(.3, 1.5, .08, mat(tie, { roughness: .5 }), .05, sp, 0, 1.1, .6); box(.4, .3, .1, mat(tie), .05, sp, 0, 1.85, .6);
  for (const s of [-1, 1]) { const c = box(.5, .25, .1, mat(col), .04, sp, s * .3, 2.0, .58); c.rotation.z = s * .4; } box(.5, .4, .06, mat(col), .03, sp, .55, 1.45, .58); cyl(.05, .05, .4, mat(0x1a4ab8), 6, sp, .5, 1.55, .62); };
export function makeGruendlich(scene) { return fin(mk(scene, S({ seed: 9103, scale: 1.0, skin: 0xf0c4a0, shirt: 0xf8f8f4, shirt2: 0xf8f8f4, cuffs: 0xf8f8f4, pants: 0xd8c8a0, shoes: 0x6a4224, sole: 0x3a2412, hair: 0x6a5a4a, sleeveShort: true,
  hairBuild: h => { const m = mat(0x6a5a4a, { roughness: .9 }); for (const s of [-1, 1]) box(.24, .55, 1.0, m, .1, h, s * .66, .85, -.1); box(1.3, .45, .3, m, .12, h, 0, .85, -.6); },
  torsoDetail: shirtTie(), face: { iris: '#4a6a8a', browColor: '#5a4a3a', blush: .4 } }), [o => glasses(o.head), o => mustache(o.head, 0x6a5a4a), o => { for (const leg of [o.lL, o.lR]) box(1.0, .9, 1.0, mat(0xffffff, { roughness: .9 }), .2, leg.kn, 0, -1.55, 0); }])); }

// ---------- RASER (BMW) ----------
const polo = sp => { box(2.1, 2.06, 1.12, fm(0x18181e, '#3a3a44'), .16, sp, 0, 1.02, 0); for (const s of [-1, 1]) { const c = box(.55, .3, .12, mat(0x18181e), .05, sp, s * .3, 2.0, .58); c.rotation.z = s * .35; } for (let k = 0; k < 2; k++) sphere(.05, mat(0xffffff), sp, 0, 1.7 - k * .25, .6, 6, 4); box(.3, .2, .06, mat(0x2a6ad8), .02, sp, .55, 1.6, .58); };
export function makeRaser(scene) { return fin(mk(scene, S({ seed: 9104, scale: 1.0, skin: 0xe8b890, shirt: 0x18181e, shirt2: 0x18181e, cuffs: 0x18181e, pants: 0x3a4a6a, shoes: 0xf4f4f4, sole: 0x111111, hair: 0x2a1a10, sleeveShort: true,
  hairBuild: h => { const m = mat(0x2a1a10, { roughness: .3, metalness: .2 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.71, 24, 12, 0, 6.283, 0, 1.2), m); c.position.y = 1.0; c.scale.set(1, .6, 1); h.add(c); const t = box(1.25, .35, .9, m, .18, h, 0, 1.36, .2); t.rotation.x = -.25; },
  torsoDetail: polo, face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .2 } }), [o => shades(o.head)])); }

// ---------- IMBISS-WIRT ----------
const apronT = sp => { box(2.1, 2.06, 1.12, fm(0xd8202a, '#7a1010'), .16, sp, 0, 1.02, 0); box(1.8, 1.9, .08, mat(0xf8f8f4, { roughness: .9 }), .1, sp, 0, .8, .6); box(2.16, .14, 1.18, mat(0xf8f8f4), .02, sp, 0, .9, 0); };
export function makeWirt(scene) { return fin(mk(scene, S({ seed: 9105, scale: 1.05, skin: 0xd8a07a, shirt: 0xd8202a, shirt2: 0xd8202a, cuffs: 0xd8202a, pants: 0x2a2a30, shoes: 0x1a1a1a, sole: 0x111111, hair: 0x1a120c, sleeveShort: true,
  hairBuild: h => {}, torsoDetail: apronT, face: { iris: '#3a2410', browColor: '#1a120c', blush: .3 } }), [o => cap(o.head, 0xd8202a, 0xffffff), o => mustache(o.head, 0x1a120c)])); }

// ---------- OPA FRANZ ----------
const janker = sp => { const gj = fm(0x8a8a84, '#4a4a44', 20), gr = mat(0x2a6a3a, { roughness: .7 }); box(2.16, 2.08, 1.16, gj, .16, sp, 0, 1.02, 0); box(.7, 1.9, .06, mat(0xf4f0e8), .02, sp, 0, 1.05, .59);
  for (const s of [-1, 1]) { const l = box(.3, 1.9, .08, gr, .02, sp, s * .4, 1.05, .61); for (let k = 0; k < 4; k++) sphere(.08, mat(0xa8a090, { metalness: .6 }), sp, s * .55, .5 + k * .4, .64, 8, 6); } box(2.2, .12, 1.2, gr, .02, sp, 0, .08, 0); };
export function makeFranz(scene) { return fin(mk(scene, S({ seed: 9106, scale: .98, skin: 0xf0c0a0, shirt: 0x8a8a84, shirt2: 0x8a8a84, cuffs: 0x2a6a3a, pants: 0x5a3a22, shoes: 0x3a2412, sole: 0x111111, hair: 0xe8e8e8,
  hairBuild: h => { const m = mat(0xe8e8e8, { roughness: .9 }); for (const s of [-1, 1]) box(.24, .5, 1.0, m, .1, h, s * .66, .8, -.1); }, torsoDetail: janker, face: { iris: '#4a6a8a', browColor: '#d8d8d8', blush: .5 } }),
  [o => tyroleanHat(o.head, 0x3a4a2e, 1.24), o => mustache(o.head, 0xf4f4f4)])); }

// ---------- HERR OBER (camarero vienés) ----------
const ober = sp => { box(2.1, 2.06, 1.12, mat(0xf8f8f4, { roughness: .8 }), .16, sp, 0, 1.02, 0); const v = mat(0x111114, { roughness: .5 }); for (const s of [-1, 1]) { const p = box(.8, 1.9, 1.16, v, .1, sp, s * .66, .98, 0); } box(2.12, .6, 1.16, v, .1, sp, 0, .35, 0);
  const bt = G(sp, 0, 1.95, .62); for (const s of [-1, 1]) { const w = box(.3, .24, .08, mat(0x111114), .05, bt, s * .17, 0, 0); w.rotation.z = s * .3; } sphere(.07, mat(0x111114), bt, 0, 0, .02, 6, 4); for (let k = 0; k < 3; k++) sphere(.05, mat(0xd8b040, { metalness: .9 }), sp, .32, .5 + k * .35, .62, 6, 4); };
export function makeOber(scene) { return fin(mk(scene, S({ seed: 9107, scale: 1.0, skin: 0xf2c8a8, shirt: 0xf8f8f4, shirt2: 0xf8f8f4, cuffs: 0xf8f8f4, pants: 0x111114, shoes: 0x0a0a0a, sole: 0x111111, hair: 0x3a2a1e,
  hairBuild: h => { const m = mat(0x3a2a1e, { roughness: .35, metalness: .1 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.71, 24, 12, 0, 6.283, 0, 1.2), m); c.position.y = 1.02; c.scale.set(1, .58, 1); h.add(c); },
  torsoDetail: ober, face: { iris: '#4a3a2a', browColor: '#3a2a1e', blush: .35 } }), [o => mustache(o.head, 0x3a2a1e)])); }

// ---------- ZÖLLNER (guardia de frontera): uniforme verde oscuro, gorra de plato, cinturón con radio ----------
const zoll = sp => { const u = fm(0x3a4a3a, '#1a2a1a'), b = mat(0x1a1a1a, { roughness: .5 }); box(2.14, 2.08, 1.14, u, .16, sp, 0, 1.02, 0); box(2.18, .28, 1.2, b, .05, sp, 0, .3, 0); box(.35, .28, .1, mat(0xc8ccd4, { metalness: .9 }), .03, sp, 0, .3, .62);
  for (const s of [-1, 1]) { box(.6, .45, .08, u, .05, sp, s * .5, 1.5, .58); box(.7, .16, 1.0, mat(0xd8b040, { metalness: .8 }), .02, sp, s * .8, 2.02, 0); } box(.45, .7, .3, mat(0x1a1a1e), .05, sp, -.9, .9, .4); cyl(.05, .05, .5, mat(0x1a1a1e), 6, sp, -.9, 1.45, .45);
  const badge = textPlane(.5, .3, 60, 36, (c, w, h) => { c.fillStyle = '#d8b040'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.font = '700 18px Cap'; c.textAlign = 'center'; c.fillText('ZOLL', w / 2, 25); }); badge.position.set(.5, 1.75, .63); sp.add(badge); };
const tellerMuetze = (o, col = 0x3a4a3a) => { const g = G(o.head, 0, 1.2, 0); cyl(.82, .72, .5, mat(col, { roughness: .6 }), 24, g, 0, .1, 0); cyl(.95, .95, .14, mat(col, { roughness: .6 }), 24, g, 0, .4, -.05); const v = box(1.2, .1, .6, mat(0x111114, { roughness: .2 }), .05, g, 0, -.12, .6); v.rotation.x = .25; box(.4, .3, .05, mat(0xd8b040, { metalness: .9 }), .02, g, 0, .15, .72); };
export function makeZoellner(scene, i = 0) { const L = [[0xeab08a, 0x3a2410], [0xc68b5e, 0x101010], [0xf4c8a8, 0xd8a840]][i % 3];
  return fin(mk(scene, S({ seed: 9110 + i, scale: 1.02, skin: L[0], shirt: 0x3a4a3a, shirt2: 0x3a4a3a, cuffs: 0x3a4a3a, pants: 0x2a3a2a, shoes: 0x0a0a0a, sole: 0x111111, hair: L[1], hairBuild: h => { const m = mat(L[1], { roughness: .9 }); for (const s of [-1, 1]) box(.24, .4, .9, m, .1, h, s * .66, .9, -.1); },
    torsoDetail: zoll, face: { iris: '#3a2a1a', browColor: hex(L[1]), blush: .25 } }), [o => tellerMuetze(o), o => { if (i % 2) mustache(o.head, L[1]); }])); }

// ---------- BABY MAX (en la cuna) ----------
export function makeBaby(scene) { return fin(mk(scene, S({ seed: 9120, scale: .45, headScale: 1.35, skin: 0xf8d8c0, shirt: 0xf4e8f0, shirt2: 0xf4e8f0, cuffs: 0xf4e8f0, pants: 0xf4e8f0, shoes: 0xf4e8f0, sole: 0xf4e8f0, hair: 0xe8c880,
  hairBuild: h => { const m = mat(0xe8c880, { roughness: .9 }); const t = box(.3, .3, .3, m, .14, h, 0, 1.35, .2); t.rotation.z = .4; }, face: { iris: '#3a7ab8', browColor: '#e8c880', blush: .7 } }), [])); }

export const PELO = { max: '12342594369', jonas: '16081537394', raser: null };
export const PELOS_EXTRA = ['12401269941', '2283903158', '8169113830', '12254154663', '10644617308', '17266891295', '15896152563', '12340233084', '5435023554', '4599157519'];
