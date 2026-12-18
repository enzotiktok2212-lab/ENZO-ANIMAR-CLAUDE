// SOMMER — reparto.
// Emil (yo, 10): piel muy clara con mejillas rosas (se quema a la sombra), sombrero de paja con cinta azul, camiseta de rayas rojas y blancas,
//   pantalón corto beige, chanclas, y SIEMPRE manguitos naranjas (Schwimmflügel) en los dos brazos.
// Leon Kaiser (12): moreno de sol, sin camiseta, bañador rojo con franja blanca, corona dorada de cartón con piedras, pelo castaño revuelto.
// Mama (de Emil): cansada, ojeras, coleta, bata de cuadros azul, siempre con una taza de café. Fritzi (5): coletas rubias, bañador amarillo de lunares.
// Herr Kühne (heladero): gorro blanco de heladero, chaqueta blanca con botones, bigote, gafas de sol. Bibliothekarin: moño gris, chaqueta lila, gafas.
// Tante (Kaltenbrunn): abrigo, gorro de lana. Niños de la piscina: bañadores y camisetas de colores (makeKind).
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, shades, cap } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const stripesT = (a, b, n = 6, vert = false) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < n; i++) vert ? c.fillRect(i * w / n, 0, w / n / 2, h) : c.fillRect(0, i * h / n, w, h / n / 2); }, true);
const plaid = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < 4; i++) { c.globalAlpha = .5; c.fillRect(i * 16, 0, 6, h); c.fillRect(0, i * 16, w, 6); } c.globalAlpha = 1; }, true);
const dots = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.beginPath(); c.arc(x * 16 + (y % 2) * 8 + 4, y * 16 + 8, 3.5, 0, 7); c.fill(); } }, true);

// ---------- accesorios ----------
// manguitos naranjas en los dos brazos (en el hombro: giran con el brazo). Texto pequeño (se lee de cerca: KEIN RETTUNGSGERÄT)
const floatT = canvasTex(256, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffa040'); g.addColorStop(.5, '#ff7a14'); g.addColorStop(1, '#e85a08'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 8, w, 6); c.fillStyle = '#ffffff'; c.font = '700 15px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KEIN RETTUNGSGERÄT', w * .25, h * .62); c.fillText('KEIN RETTUNGSGERÄT', w * .75, h * .62); });
export function floats(ch) { const m = new THREE.MeshPhysicalMaterial({ map: floatT, roughness: .25, clearcoat: .8, clearcoatRoughness: .2 }); const out = [];
  for (const a of [ch.aL, ch.aR]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.66, .34, 16, 28), m); t.rotation.x = Math.PI / 2; t.position.set(0, -.5, 0); t.castShadow = true; a.sh.add(t);
    const v = cyl(.07, .07, .22, mat(0xffffff), 6, a.sh, 0, -.5, .98); v.rotation.x = Math.PI / 2; out.push(t); }
  ch.props.floats = out; return out; }
// sombrero de paja de ala ancha con cinta azul
export function sunHat(h, band = 0x2a5ad8) { const straw = M(canvasTex(64, 64, (c, w, hh) => { c.fillStyle = '#e8c878'; c.fillRect(0, 0, w, hh); c.strokeStyle = 'rgba(150,110,40,.45)'; c.lineWidth = 2; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(0, i * 4); c.lineTo(w, i * 4 + 2); c.stroke(); } for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 4, 0); c.lineTo(i * 4 + 2, hh); c.stroke(); } }, true), .9);
  const g = new THREE.Group(); g.position.set(0, 1.32, -.02); h.add(g); const brim = cyl(1.65, 1.7, .1, straw, 32, g, 0, 0, 0); brim.scale.z = .96; cyl(.82, .9, .75, straw, 24, g, 0, .42, 0); cyl(.92, .92, .24, mat(band, { roughness: .6 }), 24, g, 0, .14, 0); sphere(.82, straw, g, 0, .78, 0, 20, 10).scale.y = .3; return g; }
// corona dorada con piedras
export function crown(h) { const g = new THREE.Group(); g.position.set(0, 1.4, 0); h.add(g); const gold = new THREE.MeshStandardMaterial({ color: 0xf2c030, metalness: .85, roughness: .28 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(.8, .78, .42, 24, 1, true), gold); band.material.side = THREE.DoubleSide; g.add(band);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; const p = new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 4), gold); p.position.set(Math.cos(a) * .79, .46, Math.sin(a) * .79); g.add(p); sphere(.09, gold, g, Math.cos(a) * .79, .78, Math.sin(a) * .79, 8, 6); }
  for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * 6.283; sphere(.11, mat([0xd8202a, 0x2a6ad8, 0x2ab86a][i % 3], { roughness: .15, metalness: .2 }), g, Math.cos(a) * .82, .02, Math.sin(a) * .82, 8, 6); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
const icecap = o => { const g = new THREE.Group(); g.position.set(0, 1.25, 0); o.head.add(g); cyl(.78, .74, .7, mat(0xffffff, { roughness: .7 }), 20, g, 0, .3, 0); box(1.5, .1, .5, mat(0xd8202a), .04, g, 0, .7, 0); };
const beanie = col => o => { const m = mat(col, { roughness: 1 }); const b = sphere(.78, m, o.head, 0, 1.12, -.04, 16, 10); b.scale.y = .78; box(1.62, .34, 1.5, mat(0xffffff, { roughness: 1 }), .14, o.head, 0, .92, -.04); sphere(.24, mat(0xffffff, { roughness: 1 }), o.head, 0, 1.78, -.05, 8, 6); };
const ponyTail = col => o => { const m = mat(col, { roughness: .6 }); const p = sphere(.38, m, o.head, 0, 1.0, -.78, 10, 8); p.scale.set(.8, 1.3, .8); sphere(.13, mat(0x2a6ad8), o.head, 0, 1.15, -.62, 6, 4); };
const pigtails = (col, bow) => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { const p = sphere(.32, m, o.head, s * .86, .9, -.2, 10, 8); p.scale.set(.8, 1.4, .8); sphere(.14, mat(bow), o.head, s * .76, 1.12, -.18, 6, 4); } };
const bun = col => o => { sphere(.42, mat(col, { roughness: .6 }), o.head, 0, 1.42, -.4, 12, 8); };

// ---------- ropa ----------
const tshirtStripes = sp => { box(2.08, 2.04, 1.12, M(stripesT('#f4f0e8', '#d8282a', 5)), .14, sp, 0, 1.0, -.02); box(1.0, .18, .1, mat(0xd8282a), .04, sp, 0, 1.92, .58); };
const trunks = col => sp => { box(2.1, .56, 1.16, mat(col, { roughness: .6 }), .12, sp, 0, .26, 0); for (const s of [-1, 1]) box(.1, .5, 1.18, mat(0xffffff), .02, sp, s * 1.0, .28, 0); };
const bathrobe = sp => { box(2.12, 2.06, 1.16, M(plaid('#6a8ac8', '#2a3a6a')), .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.9, 1.9, .12, M(plaid('#6a8ac8', '#2a3a6a')), .05, sp, s * .46, 1.0, .6); box(2.16, .22, 1.2, mat(0x2a3a6a), .05, sp, 0, .62, 0); };
const icejacket = sp => { box(2.12, 2.06, 1.16, mat(0xfafafa, { roughness: .6 }), .14, sp, 0, 1.0, -.02); for (const y of [1.55, 1.15, .75]) for (const s of [-1, 1]) sphere(.08, mat(0xd8202a), sp, s * .35, y, .62, 6, 4); box(2.14, .2, 1.18, mat(0xd8202a), .04, sp, 0, 1.92, 0); };
const cardigan = sp => { box(2.08, 2.04, 1.12, mat(0xf4ecd8, { roughness: .8 }), .12, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.82, 1.9, .14, mat(0x7a4a9a, { roughness: 1 }), .06, sp, s * .6, 1.0, .58); box(2.12, 1.9, .5, mat(0x7a4a9a, { roughness: 1 }), .1, sp, 0, 1.0, -.35); };
const coat = col => sp => { box(2.14, 2.08, 1.18, mat(col, { roughness: .9 }), .14, sp, 0, 1.0, -.02); for (const y of [1.5, 1.0, .5]) sphere(.09, mat(0x2a2a2a), sp, 0, y, .62, 6, 4); box(2.2, .4, 1.24, mat(0xf4f0e8, { roughness: 1 }), .14, sp, 0, 1.92, 0); };
const swimsuit = sp => { box(2.08, 2.04, 1.12, M(dots('#ffd23f', '#ffffff')), .14, sp, 0, 1.0, -.02); };

export function makeEmil(scene) { const o = mk(scene, S({ seed: 9101, scale: .8, skin: 0xfadcc8, shirt: 0xf4f0e8, shirt2: 0xd8282a, cuffs: 0xd8282a, pants: 0xd8c49a, shoes: 0x2a8ad8, sole: 0xffffff, shorts: true, sleeveShort: true,
  hair: 0xc88a4a, hairBuild: hairS(0xc88a4a, 'plain'), torsoDetail: tshirtStripes, face: { iris: '#3a6a9a', browColor: '#b07a3a', blush: .95, freckles: 1 } }), [o => { o.props.hat = sunHat(o.head); }]); floats(o); return o; }
export function makeLeon(scene) { return mk(scene, S({ seed: 9102, scale: .92, skin: 0xc8875a, shirt: 0xc8875a, shirt2: 0xc8875a, cuffs: 0xc8875a, pants: 0xd8202a, shoes: 0xffffff, sole: 0x2a2a2a, shorts: true, sleeveShort: true,
  hair: 0x5a3418, hairBuild: hairS(0x5a3418, 'swoop'), torsoDetail: trunks(0xd8202a), face: { iris: '#5a3a1a', browColor: '#3a2210', blush: .3 } }), [o => { o.props.crown = crown(o.head); }]); }
export function makeMama(scene) { return mk(scene, S({ seed: 9103, scale: 1.0, skin: 0xf0c4a4, shirt: 0x6a8ac8, shirt2: 0x6a8ac8, cuffs: 0x2a3a6a, pants: 0x3a3a52, shoes: 0xd8a0b0, hair: 0x7a4a2a, hairBuild: hairS(0x7a4a2a, 'plain'),
  torsoDetail: bathrobe, face: { iris: '#4a7a4a', browColor: '#5a321a', blush: .25, lips: '#c06a6a' } }), [ponyTail(0x7a4a2a)]); }
export function makeFritzi(scene) { return mk(scene, S({ seed: 9104, scale: .62, skin: 0xf8dcc8, shirt: 0xffd23f, shirt2: 0xffd23f, cuffs: 0xffd23f, pants: 0xffd23f, shoes: 0xff6aa0, shorts: true, sleeveShort: true,
  hair: 0xf0d070, hairBuild: hairS(0xf0d070, 'fringe'), torsoDetail: swimsuit, face: { iris: '#3a7aa8', browColor: '#d8b050', blush: .85 } }), [pigtails(0xf0d070, 0xff4a8a)]); }
export function makeKuehne(scene) { return mk(scene, S({ seed: 9105, scale: 1.08, skin: 0xf0b890, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xd8202a, pants: 0x2a2a3a, shoes: 0x1a1a1a, hair: 0x3a2a1a, hairBuild: hairS(0x3a2a1a, 'bald'),
  torsoDetail: icejacket, face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .55 } }), [icecap, o => mustache(o.head, 0x3a2a1a)]); }
export function makeBiblio(scene) { return mk(scene, S({ seed: 9106, scale: .98, skin: 0xf4d0b8, shirt: 0xf4ecd8, shirt2: 0x7a4a9a, cuffs: 0x7a4a9a, pants: 0x4a4a5a, shoes: 0x3a2a2a, hair: 0xb8b8c0, hairBuild: hairS(0xb8b8c0, 'plain'), skirt: 0x4a4a5a,
  torsoDetail: cardigan, face: { iris: '#5a6a7a', browColor: '#a0a0a8', blush: .4, lips: '#b8606a' } }), [bun(0xb8b8c0), o => glasses(o.head)]); }
export function makeTante(scene) { return mk(scene, S({ seed: 9107, scale: 1.02, skin: 0xf0c8b0, shirt: 0x2a5a4a, shirt2: 0x2a5a4a, cuffs: 0x2a5a4a, pants: 0x2a2a32, shoes: 0x3a2a1a, hair: 0x5a3a2a, hairBuild: hairS(0x5a3a2a, 'long'),
  torsoDetail: coat(0x2a5a4a), face: { iris: '#3a5a6a', browColor: '#4a2a1a', blush: .7, lips: '#c8505a' } }), [beanie(0xd8282a)]); }
// padres cansados (cocina) y niños de la ciudad (piscina, cola del colegio)
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a];
const HS = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'plain'];
const SW = [0x2a8ad8, 0xff5a85, 0x3ab86a, 0xffd23f, 0x8a5aff, 0xff8a2a, 0x2ad8c8, 0xd8202a];
export function makeKind(scene, i) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const skin = SK[r(1) % SK.length], hair = HC[r(2) % HC.length], st = HS[(i * 3 + 1) % HS.length];
  const sw = SW[(i * 5 + 2) % SW.length], swim = i % 3 !== 0; const sh = swim ? (i % 2 ? skin : sw) : SW[(i * 3 + 5) % SW.length];
  const acc = [[], [o => cap(o.head, SW[(i + 4) % SW.length], 0xffffff)], [], [o => shades(o.head)], [pigtails(hair, SW[(i + 1) % SW.length])], []][i % 6];
  return mk(scene, S({ seed: 9300 + i, scale: .66 + (i % 5) * .05, skin, shirt: sh, shirt2: sh, cuffs: sh, pants: swim ? sw : [0x3a5a8a, 0xd8c49a, 0x2a2a32][i % 3], shoes: [0xf4f4f4, 0x2a6ad8, 0xd8323a, 0xffd23f][i % 4], shorts: true, sleeveShort: true,
    hair, hairBuild: hairS(hair, st), torsoDetail: swim && sh === skin ? trunks(sw) : swim ? swimsuitC(sw) : undefined, face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .6 } }), acc); }
const swimsuitC = col => sp => { box(2.08, 2.04, 1.12, M(dots(hex(col), '#ffffff')), .14, sp, 0, 1.0, -.02); };
export function makeElter(scene, i) { const skin = SK[(i * 5 + 1) % SK.length], hair = HC[(i * 3 + 2) % HC.length]; const sh = [0x8a9ab8, 0xc8a090, 0x9ab890, 0xb8a0c8, 0xa8a8a0, 0xd8c098][i % 6];
  return mk(scene, S({ seed: 9400 + i, scale: .98 + (i % 3) * .04, skin, shirt: sh, shirt2: sh, cuffs: sh, pants: [0x3a3a4a, 0x4a3a2a, 0x2a3a5a][i % 3], shoes: 0x2a2a2a, hair, hairBuild: hairS(hair, ['plain', 'long', 'swoop', 'bald', 'plain', 'long'][i % 6]),
    torsoDetail: i % 2 ? bathrobe : undefined, face: { iris: '#4a4a4a', browColor: hex(hair), blush: .2 } }), [[], [o => glasses(o.head)], [o => mustache(o.head, hair)], []][i % 4]); }
export const HAIR = { leon: ['16878193624', { y: -.04, tint: 0x8a5a3a }], mama: ['17266891295', { y: 0 }], fritzi: ['12340233084', { y: -.12, tint: 0xfff0c0 }], tante: ['5435023554', { y: -.02, tint: 0x8a5a4a }] };
