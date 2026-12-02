// LILA (base: reparto de TANZ) — reparto propio, ropa moderna y detallada (distinto del original).
// Leo (11, yo): sudadera oversize verde salvia con gráfico, cargo negros con bolsillos, zapatillas chunky blancas con suela naranja, pelo castaño rizado con degradado.
// Opa Heinz: abuelo moderno — bomber burdeos con forro naranja, cuello vuelto crema, gorra plana de tweed, barba blanca, gafas, zapatillas blancas.
// Schiedsrichter Kalle (mayor): camiseta negra con hombros amarillo neón y escudo, pantalón corto negro, medias con raya, silbato, pelo blanco peinado hacia atrás.
// Zahnarzt Dr. Özkan: pijama turquesa + bata blanca abierta, gafas-lupa, gorro con estampado de dientes, mascarilla bajo la barbilla. Helferin: pijama rosa, moño.
// Metzger Bruno: camisa blanca, delantal de rayas rojas, gorro de papel, bigote. Dackel Otto: de pie como un muñeco, collar rojo con placa y pañuelo.
// Nachtschicht: chalecos reflectantes, cascos. Extras modernos: chaquetas puffer, gorros, sudaderas de colores, tote bags.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { mk, hairS, glasses, mustache, cap, shades } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const T = (w, h, f) => { const t = canvasTex(w, h, f, true); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ---------- piezas de ropa ----------
// sudadera oversize con gráfico en el pecho, bolsillo canguro, cordones y capucha caída
const oversize = (col, graphic, str = 0xffffff) => sp => { const j = mat(col, { roughness: .9 });
  box(2.22, 2.1, 1.2, j, .2, sp, 0, 1.0, -.02); box(1.4, .55, .12, j, .1, sp, 0, .42, .6); box(2.26, .28, 1.24, mat(col, { roughness: 1 }), .1, sp, 0, .02, 0);
  for (const s of [-1, 1]) { cyl(.045, .045, .8, mat(str), 6, sp, s * .24, 1.55, .63); sphere(.07, mat(0xd8d8d8, { metalness: .7 }), sp, s * .24, 1.12, .64, 8, 6); }
  const hd = box(1.7, .7, .7, j, .25, sp, 0, 2.0, -.6); hd.rotation.x = .3;
  if (graphic) { const p = textPlane(1.15, 1.0, 128, 112, graphic); p.position.set(0, 1.28, .61); sp.add(p); } };
const cargo = (o, col) => { const m = mat(col, { roughness: .85 }); for (const l of [o.lL, o.lR]) { const s = l === o.lL ? -1 : 1; box(.3, .5, .7, m, .08, l.hp, s * .52, -.62, .05); box(.32, .08, .72, mat(0x111111), .02, l.hp, s * .52, -.38, .05); box(1.0, .14, 1.02, mat(col, { roughness: 1 }), .05, l.kn, 0, -.62, 0); } };
const chunky = (o, col, sole) => { for (const l of [o.lL, o.lR]) { box(1.08, .5, 1.45, mat(col, { roughness: .45 }), .2, l.kn, 0, -.84, .16); box(1.12, .2, 1.5, mat(sole, { roughness: .5 }), .08, l.kn, 0, -1.04, .16); box(.6, .06, .5, mat(0xd8d8d8), .02, l.kn, 0, -.62, .7); } };
const bomber = (col, lining, inner) => sp => { const j = mat(col, { roughness: .45 });
  for (const s of [-1, 1]) box(.82, 2.0, 1.16, j, .14, sp, s * .62, 1.02, 0); box(2.1, 2.0, .5, j, .12, sp, 0, 1.02, -.34); box(.6, 2.0, .06, mat(inner, { roughness: .95 }), .02, sp, 0, 1.02, .56);
  box(2.2, .26, 1.24, mat(0x2a1a1e, { roughness: .95 }), .1, sp, 0, .08, 0); box(1.0, .34, 1.0, mat(inner, { roughness: .95 }), .14, sp, 0, 2.1, .1);
  for (const s of [-1, 1]) { box(.08, 1.6, .06, mat(lining), .01, sp, s * .3, 1.1, .6); box(.5, .14, .06, mat(0x2a1a1e), .02, sp, s * .62, .7, .6); }
  box(.04, 1.8, .05, mat(0xc8c8c8, { metalness: .85 }), .01, sp, .3, 1.0, .6); };
const flatCap = (o, col) => { const t = T(64, 64, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); const r = RNG(3); for (let i = 0; i < 500; i++) { c.fillStyle = r() < .5 ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.12)'; c.fillRect(r() * w, r() * h, 2, 1); } });
  const m = mat(0xffffff, { map: t, roughness: .95 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.74, 24, 10, 0, 6.283, 0, 1.3), m); c.position.set(0, 1.1, -.05); c.scale.set(1, .55, 1.05); c.rotation.x = .12; o.head.add(c);
  const b = box(1.15, .1, .6, m, .04, o.head, 0, 1.2, .62); b.rotation.x = .25; };
const beardW = col => o => { const m = mat(col, { roughness: .95 }); box(1.32, .55, .36, m, .18, o.head, 0, .26, .52); box(.9, .18, .14, m, .06, o.head, 0, .48, .66); for (const s of [-1, 1]) box(.22, .6, .8, m, .08, o.head, s * .62, .5, .1); };
const refKit = sp => { const j = mat(0x15151a, { roughness: .55 }), y = mat(0xd8ff1a, { roughness: .5, emissive: 0x3a4a00, emissiveIntensity: .25 });
  box(2.12, 2.06, 1.14, j, .14, sp, 0, 1.02, 0); for (const s of [-1, 1]) box(.7, .5, 1.18, y, .12, sp, s * .72, 1.86, 0); box(.9, .2, .1, y, .04, sp, 0, 2.0, .54);
  const badge = textPlane(.55, .62, 64, 72, (c, w, h) => { c.fillStyle = '#d8ff1a'; c.beginPath(); c.moveTo(4, 4); c.lineTo(60, 4); c.lineTo(60, 44); c.lineTo(32, 68); c.lineTo(4, 44); c.fill(); c.fillStyle = '#15151a'; c.font = '700 24px Cap'; c.textAlign = 'center'; c.fillText('SR', 32, 38); });
  badge.position.set(-.5, 1.5, .58); sp.add(badge); box(.04, .9, .04, mat(0xd8ff1a), 0, sp, .15, 1.6, .6);
  const wh = box(.32, .16, .2, mat(0xd8d8e0, { metalness: .9, roughness: .2 }), .05, sp, .15, 1.12, .64); wh.rotation.z = .3; };
const socks = (o, col, str) => { for (const l of [o.lL, o.lR]) { box(.98, .62, 1.0, mat(col, { roughness: .9 }), .08, l.kn, 0, -.4, 0); box(1.0, .1, 1.02, mat(str), .02, l.kn, 0, -.18, 0); } };
const coatOpen = (scrub) => sp => { const w = mat(0xf8f8f8, { roughness: .55 }); box(2.1, 2.04, 1.12, mat(scrub, { roughness: .85 }), .14, sp, 0, 1.02, 0);
  for (const s of [-1, 1]) { box(.72, 2.1, 1.2, w, .12, sp, s * .7, .98, 0); box(.4, .4, .06, w, .03, sp, s * .7, .55, .62); } box(2.14, 2.1, .4, w, .12, sp, 0, .98, -.42); box(2.2, 1.1, 1.26, w, .2, sp, 0, -.3, 0);
  const v = box(.6, .5, .06, mat(scrub), .02, sp, 0, 1.9, .57); v.rotation.z = Math.PI / 4;
  for (let k = 0; k < 2; k++) cyl(.05, .05, .5, mat([0x2a6ad8, 0xd8323a][k]), 6, sp, .55 + k * .14, 1.5, .64);
  const n = textPlane(.5, .18, 64, 24, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a6a8a'; c.font = '700 15px Cap'; c.fillText('Dr. Özkan', 3, 17); }); n.position.set(-.62, 1.55, .62); sp.add(n); };
const scrubCap = (o, col) => { const t = T(64, 64, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const X = x * 16 + (y % 2) * 8 + 4, Y = y * 16 + 4; c.fillRect(X, Y, 7, 6); c.fillRect(X, Y + 5, 2, 4); c.fillRect(X + 5, Y + 5, 2, 4); } });
  const c = new THREE.Mesh(new THREE.SphereGeometry(.75, 24, 10, 0, 6.283, 0, 1.4), mat(0xffffff, { map: t, roughness: .9 })); c.position.y = 1.0; c.scale.set(1, .7, 1); o.head.add(c); };
const loupes = o => { box(1.3, .08, .08, mat(0x1a1a1a), .02, o.head, 0, .86, .7); for (const s of [-1, 1]) { const l = cyl(.16, .12, .4, mat(0x2a2a30, { metalness: .6 }), 12, o.head, s * .27, .78, .86); l.rotation.x = Math.PI / 2; const g = cyl(.12, .12, .02, mat(0x9fd8ff, { roughness: .05, metalness: .3 }), 12, o.head, s * .27, .78, 1.07); g.rotation.x = Math.PI / 2; } };
const maskChin = o => { const m = box(1.0, .42, .2, mat(0x9fd8f0, { roughness: .9 }), .1, o.head, 0, .2, .64); for (const s of [-1, 1]) box(.06, .06, .9, mat(0xffffff), .01, o.head, s * .6, .45, .2); };
const apronStripe = sp => { const t = T(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8202a'; for (let i = 0; i < 8; i++) c.fillRect(i * 8, 0, 4, h); });
  box(2.1, 2.06, 1.12, mat(0xffffff, { roughness: .7 }), .14, sp, 0, 1.02, 0); box(1.8, 2.4, .08, mat(0xffffff, { map: t, roughness: .85 }), .03, sp, 0, .55, .6); box(2.16, .14, 1.16, mat(0xc8202a), .03, sp, 0, .9, 0); };
const paperHat = o => { const m = mat(0xffffff, { roughness: .9 }); box(1.4, .5, 1.3, m, .06, o.head, 0, 1.3, 0); box(1.3, .3, .06, mat(0xc8202a), .01, o.head, 0, 1.32, .66); };
const vest = (o, col = 0xff8a1a) => { const v = mat(col, { roughness: .55, emissive: col, emissiveIntensity: .15 }); box(2.18, 1.7, 1.2, v, .12, o.spine, 0, 1.1, 0); for (const y of [.6, 1.3]) box(2.22, .14, 1.24, mat(0xe8e8e8, { metalness: .7, roughness: .2 }), .02, o.spine, 0, y, 0); };
const helmet = (o, col = 0xffd23f) => { const m = mat(col, { roughness: .35 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.78, 20, 10, 0, 6.283, 0, 1.45), m); c.position.y = 1.05; c.scale.y = .72; o.head.add(c); box(1.7, .07, 1.7, m, .03, o.head, 0, 1.08, .1); };
const puffer = (col) => sp => { const j = mat(col, { roughness: .35 }); for (let k = 0; k < 5; k++) box(2.3, .44, 1.3, j, .2, sp, 0, .2 + k * .42, 0); box(1.1, .45, 1.1, j, .2, sp, 0, 2.15, .05); };
const puffArms = (o, col) => { const j = mat(col, { roughness: .35 }); for (const a of [o.aL, o.aR]) for (let k = 0; k < 2; k++) box(1.04, .5, 1.06, j, .2, a.sh, 0, -.25 - k * .48, 0); };
const beanie = (o, col) => { const m = mat(col, { roughness: 1 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 10, 0, 6.283, 0, 1.4), m); c.position.y = 1.02; c.scale.y = .8; o.head.add(c); box(1.5, .3, 1.42, m, .12, o.head, 0, 1.0, 0); };
const tote = (o, col) => { const g = new THREE.Group(); o.aR.sh.add(g); g.position.set(.6, -.9, 0); box(.12, 1.4, 1.1, mat(col, { roughness: 1 }), .04, g, 0, 0, 0); };

// ---------- personajes ----------
export function makeLeo(scene) {
  const gr = (c, w, h) => { c.fillStyle = '#9ab89a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.beginPath(); c.arc(64, 50, 28, 0, 7); c.stroke(); c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(64, 50, 12, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '700 20px Cap'; c.textAlign = 'center'; c.fillText('GROOVE', 64, 104); };
  const hair = 0x3a2416; const curls = h => { hairS(hair, 'curly')(h); const m = mat(hair, { roughness: .7 }); for (let i = 0; i < 7; i++) sphere(.22, m, h, -.55 + i * .18, 1.42 + (i % 2) * .08, .32, 8, 6); for (const s of [-1, 1]) box(.12, .5, .9, mat(0x2a1a10, { roughness: .9 }), .04, h, s * .68, .82, -.05); };
  const o = mk(scene, S({ seed: 8101, scale: .76, skin: 0xe8b896, shirt: 0x9ab89a, shirt2: 0x9ab89a, cuffs: 0x88a888, pants: 0x1e1e22, shoes: 0xf6f6f6, sole: 0xff7a2a, hair, hairBuild: curls,
    torsoDetail: oversize(0x9ab89a, gr), face: { iris: '#4a3018', browColor: '#2a1a10', blush: .35, freckles: 1 } }), [o => cargo(o, 0x1e1e22), o => chunky(o, 0xf6f6f6, 0xff7a2a)]);
  o.kit = 'kid'; return o; }
export function makeOpa(scene) {
  const o = mk(scene, S({ seed: 8102, scale: .98, skin: 0xf0c4a4, shirt: 0x7a1e2a, shirt2: 0x7a1e2a, cuffs: 0x2a1a1e, pants: 0x5a5c66, shoes: 0xf4f4f4, sole: 0xd8d8d8, hair: 0xeeeeee, hairBuild: hairS(0xeeeeee, 'bald'),
    torsoDetail: bomber(0x7a1e2a, 0xff8a1a, 0xf2e8d4), face: { iris: '#3a5a8a', browColor: '#e0e0e0', blush: .55, bags: 1 } }), [o => glasses(o.head), beardW(0xf4f4f4), o => flatCap(o, 0x8a7a62), o => chunky(o, 0xf4f4f4, 0xd8d8d8)]);
  o.kit = 'mustache'; return o; }
export function makeSchiri(scene) {
  const hb = h => { const m = mat(0xf0f0f0, { roughness: .6 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.72, 24, 12, 0, 6.283, 0, 1.2), m); c.position.y = 1.0; c.scale.set(1, .62, 1.06); h.add(c); const q = box(1.3, .4, 1.0, m, .18, h, 0, 1.36, -.12); q.rotation.x = -.2; for (const s of [-1, 1]) box(.2, .55, .7, m, .08, h, s * .66, .85, -.15); };
  const o = mk(scene, S({ seed: 8103, scale: .96, skin: 0xf2c2a0, shirt: 0x15151a, shirt2: 0x15151a, cuffs: 0xd8ff1a, pants: 0x15151a, shorts: true, socks: 0x15151a, shoes: 0x15151a, sole: 0xd8ff1a, hair: 0xf0f0f0, hairBuild: hb,
    torsoDetail: refKit, sleeveShort: true, face: { iris: '#3a4a5a', browColor: '#e8e8e8', blush: .5, bags: 1 } }), [o => mustache(o.head, 0xf0f0f0), o => socks(o, 0x15151a, 0xd8ff1a)]);
  o.kit = 'mustache'; return o; }
export function makeZahnarzt(scene) {
  const o = mk(scene, S({ seed: 8104, scale: .94, skin: 0xc8875a, shirt: 0x1aa8a0, shirt2: 0xf8f8f8, cuffs: 0xf8f8f8, pants: 0x1aa8a0, shoes: 0xf4f4f4, sole: 0x1aa8a0, hair: 0x15100c, hairBuild: hairS(0x15100c, 'buzz'),
    torsoDetail: coatOpen(0x1aa8a0), face: { iris: '#2a1a0a', browColor: '#15100c', blush: .2 } }), [o => scrubCap(o, 0x1aa8a0), loupes, maskChin, o => chunky(o, 0xf4f4f4, 0x1aa8a0)]);
  o.kit = 'hero'; return o; }
export function makeHelferin(scene) {
  const o = mk(scene, S({ seed: 8105, scale: .88, skin: 0xf4cdb0, shirt: 0xf47aa8, shirt2: 0xf47aa8, cuffs: 0xf47aa8, pants: 0xf47aa8, shoes: 0xf4f4f4, sole: 0xf47aa8, hair: 0xd8a040, hairBuild: hairS(0xd8a040, 'bun'),
    face: { iris: '#3a6a9a', browColor: '#b8803a', blush: .55 } }), [maskChin]);
  o.kit = 'girl'; return o; }
export function makeMetzger(scene) {
  const o = mk(scene, S({ seed: 8106, scale: 1.04, skin: 0xf0b898, shirt: 0xffffff, shirt2: 0xffffff, cuffs: 0xffffff, pants: 0x3a3a44, shoes: 0x1a1a1a, hair: 0x6a3a1a, hairBuild: hairS(0x6a3a1a, 'buzz'),
    torsoDetail: apronStripe, face: { iris: '#3a2a1a', browColor: '#4a2a10', blush: .6 } }), [o => mustache(o.head, 0x6a3a1a), paperHat]);
  o.kit = 'mustache'; return o; }
// Dackel Otto: muñeco con cabeza de perro (hocico largo, orejas caídas), patas marrón, collar rojo con placa y pañuelo de cuadros
export function makeDackel(scene) {
  const fur = 0xa85a24, dk = 0x5a2a10;
  const hb = h => { const f = mat(fur, { roughness: .85 }), d = mat(dk, { roughness: .9 });
    box(.9, .62, 1.5, f, .28, h, 0, .4, 1.0); box(.7, .2, 1.2, mat(0xe8b880, { roughness: .9 }), .08, h, 0, .14, 1.05); sphere(.24, mat(0x111111, { roughness: .2 }), h, 0, .62, 1.78, 12, 8);
    for (const s of [-1, 1]) { const e = box(.32, 1.6, .85, d, .16, h, s * .8, .3, -.05); e.rotation.z = s * .22; } box(1.3, .3, 1.2, f, .14, h, 0, 1.28, -.02);
    for (const s of [-1, 1]) box(.34, .1, .08, d, .02, h, s * .27, 1.02, .66); };
  const tors = sp => { box(2.04, 2.02, 1.08, mat(fur, { roughness: .85 }), .16, sp, 0, 1.02, 0); box(1.3, 1.4, .06, mat(0xe8b880, { roughness: .9 }), .04, sp, 0, .9, .55);
    const col = cyl(.82, .82, .25, mat(0xd8202a, { roughness: .4 }), 20, sp, 0, 2.05, 0); sphere(.14, mat(0xffd23f, { metalness: .9, roughness: .2 }), sp, 0, 1.82, .62, 10, 8);
    const t = T(64, 64, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 5, h); c.fillRect(0, i * 16, w, 5); } });
    const b = new THREE.Mesh(new THREE.ConeGeometry(.6, .9, 3), mat(0xffffff, { map: t, roughness: .9 })); b.position.set(0, 1.55, .5); b.rotation.set(Math.PI, 0, 0); b.scale.z = .3; sp.add(b);
    const tail = box(.24, .24, 1.1, mat(fur), .1, sp, 0, .2, -.8); tail.rotation.x = .6; sp.userData.tail = tail; };
  const o = mk(scene, S({ seed: 8107, scale: .62, skin: fur, shirt: fur, shirt2: fur, cuffs: fur, pants: fur, shoes: dk, sole: dk, hair: fur, hairBuild: hb, torsoDetail: tors, face: { iris: '#2a1608', browColor: '#3a1a08', blush: .2 } }));
  o.kit = 'kid'; o.tail = o.spine.userData.tail; return o; }
export function makeSchicht(scene, i) {
  const skins = [0xe8b090, 0x8a5a3a, 0xf4cdb0, 0xc89070], pants = [0x2a3a5a, 0x3a3a3a, 0x2a2a3a];
  const o = mk(scene, S({ seed: 8120 + i, scale: .96 + (i % 2) * .05, skin: skins[i % 4], shirt: 0x2a3a5a, shirt2: 0x2a3a5a, cuffs: 0x2a3a5a, pants: pants[i % 3], shoes: 0x3a2a1a, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'buzz'),
    face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .3 } }), [o => vest(o, i % 2 ? 0xd8ff1a : 0xff8a1a), o => helmet(o, i % 2 ? 0xffffff : 0xffd23f)]);
  o.kit = ['plain', 'mustache', 'hero', 'plain'][i % 4]; return o; }
// extras modernos (gente de la ciudad): puffer, gorros, sudaderas, totes, gafas de sol
const XS = [0xe8b090, 0xf4cdb0, 0x8a5a3a, 0xc89070, 0xf2c4a0, 0x6a4028, 0xffd8b8];
const XC = [0xe8a03a, 0x2a6ad8, 0xf4f4f4, 0x1a1a1a, 0xffd23f, 0x7a4ad8, 0x3ab88a, 0xe84a7a, 0x8a6a4a, 0x4ac8e8, 0xd8ff1a, 0x9ab89a];
const XH = [0x1a120c, 0x4a2a14, 0xd8a040, 0xb8541a, 0xe8e8e8, 0x2a1a3a];
export function makeLeute(scene, i) {
  const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97, col = XC[r(1) % XC.length], col2 = XC[(r(2) + 3) % XC.length], hair = XH[r(3) % XH.length];
  const style = ['curly', 'bun', 'fringe', 'swoop', 'long', 'spiky', 'pony', 'buzz'][i % 8];
  const kind = i % 4; const td = kind === 0 ? puffer(col) : kind === 1 ? oversize(col, null) : kind === 2 ? bomber(col, col2, 0xf4f4f4) : undefined;
  const acc = [o => chunky(o, [0xf6f6f6, 0x1a1a1a, 0xf4e8d4][i % 3], [0xff7a2a, 0xf6f6f6, 0x2a6ad8, 0xe84a7a][i % 4])];
  if (kind === 0) acc.push(o => puffArms(o, col)); if (i % 5 === 1) acc.push(o => beanie(o, col2)); if (i % 5 === 3) acc.push(o => shades(o.head)); if (i % 6 === 2) acc.push(o => tote(o, 0xf2e8d4)); if (i % 7 === 4) acc.push(o => cap(o.head, col2, 0xffffff)); if (i % 9 === 5) acc.push(o => glasses(o.head));
  const o = mk(scene, S({ seed: 8200 + i, scale: .84 + (i % 5) * .04, skin: XS[r(4) % XS.length], shirt: col, shirt2: col, cuffs: col, pants: [0x1e1e22, 0x3a4a6a, 0xc8b89a, 0x5a5a62, 0x2a3a2a][r(5) % 5], shoes: 0xf6f6f6, hair, hairBuild: hairS(hair, style), torsoDetail: td, sleeveShort: kind === 3,
    face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .35 } }), acc);
  o.kit = ['plain', 'girl', 'hero', 'kid', 'girl', 'mustache'][i % 6]; return o; }

// ================= LILA: reparto de Grauwald (nadie lleva rojo… salvo mi pelo y la gorra de Krämer) =================
// FINN (yo, 12): pelo ROJO intenso despeinado con mechones, pecas, sudadera oversize gris antracita con capucha (se puede subir), joggers negros cargo, zapatillas chunky blancas.
const finnHair = col => h => { const m = mat(col, { roughness: .55 }), m2 = mat(0xff5a2a, { roughness: .5 }); hairS(col, 'swoop')(h); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, s = new THREE.Mesh(new THREE.ConeGeometry(.22, .62, 5), i % 3 ? m : m2); s.position.set(Math.cos(a) * .48, 1.36, Math.sin(a) * .45); s.rotation.set(Math.sin(a) * .8, 0, -Math.cos(a) * .8); h.add(s); }
  for (let i = -2; i <= 2; i++) { const t = box(.3, .5, .3, i % 2 ? m2 : m, .1, h, i * .24, 1.16, .52); t.rotation.set(-.4, 0, i * .12); } for (const s of [-1, 1]) box(.14, .6, .7, m, .05, h, s * .68, .9, -.1); };
const hoodUp = (o, col) => { const m = mat(col, { roughness: .9 }); const g = new THREE.Group(); o.head.add(g); const c = new THREE.Mesh(new THREE.SphereGeometry(.92, 24, 14, Math.PI / 2 + .95, 2 * Math.PI - 1.9, 0, 2.0), m); m.side = THREE.DoubleSide; c.position.set(0, .82, -.12); c.scale.set(1.02, 1.12, 1.08); g.add(c);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.74, .13, 8, 24, Math.PI * 1.1), m); rim.position.set(0, .78, .5); rim.rotation.z = -Math.PI * .05; g.add(rim); g.visible = false; o.hood = g; };
export function makeFinn(scene) { const HC = 0xd8340e;
  const gr = (c, w, h) => { c.fillStyle = '#3a3e48'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8ecf2'; c.lineWidth = 5; c.beginPath(); c.moveTo(30, 80); c.lineTo(64, 24); c.lineTo(98, 80); c.closePath(); c.stroke(); c.fillStyle = '#9ad8f0'; c.beginPath(); c.arc(64, 62, 10, 0, 7); c.fill(); c.fillStyle = '#e8ecf2'; c.font = '700 18px Cap'; c.textAlign = 'center'; c.fillText('NORTH', 64, 104); };
  const o = mk(scene, S({ seed: 9101, scale: .78, skin: 0xf6d2bc, shirt: 0x3a3e48, shirt2: 0x3a3e48, cuffs: 0x30343c, pants: 0x18181c, shoes: 0xf6f6f6, sole: 0xd8dce4, hair: HC, hairBuild: finnHair(HC),
    torsoDetail: oversize(0x3a3e48, gr, 0xe8ecf2), face: { iris: '#2a7a4a', browColor: '#b8300e', blush: .45, freckles: 1 } }), [o => cargo(o, 0x18181c), o => chunky(o, 0xf6f6f6, 0x9ad8f0), o => hoodUp(o, 0x3a3e48)]);
  o.kit = 'hero'; o.hairCol = HC; o.hairMats = []; o.head.traverse(m => { if (m.isMesh && m.material.color && (m.material.color.getHex() === HC || m.material.color.getHex() === 0xff5a2a)) o.hairMats.push(m.material); });
  o.hairBase = o.hairMats.map(m => m.color.clone());
  // pinta el pelo: k 0 = rojo; col → otro color (barro marrón, tinte negro) con mezcla k
  o.paintHair = (col, k) => { const c = new THREE.Color(col); o.hairMats.forEach((m, i) => { m.color.copy(o.hairBase[i]).lerp(c, k); m.emissive?.setHex(0); }); };
  o.hairGlow = k => o.hairMats.forEach(m => { m.emissive.setHex(0xff2a08); m.emissiveIntensity = k; });
  return o; }
// JONAS (12, mi mejor amigo): puffer verde azulado, gorro de lana mostaza, gafas, vaqueros, zapatillas negras; casco de bici (opcional)
export function makeJonasR(scene) { const o = mk(scene, S({ seed: 9102, scale: .78, skin: 0xa86a44, shirt: 0x1f8a8a, shirt2: 0x1f8a8a, cuffs: 0x1f8a8a, pants: 0x2a3a5a, shoes: 0x1a1a1a, sole: 0xf4f4f4, hair: 0x15100c, hairBuild: hairS(0x15100c, 'curly'),
    torsoDetail: puffer(0x1f8a8a), face: { iris: '#2a1a0a', browColor: '#15100c', blush: .2 } }), [o => puffArms(o, 0x1f8a8a), o => beanie(o, 0xd8a020), o => glasses(o.head), o => chunky(o, 0x1a1a1a, 0xf4f4f4)]); o.kit = 'kid'; return o; }
// HERR KRÄMER (58): chaqueta acolchada azul marino, polo amarillo Ferrari debajo, gafas, bigote gris, barriga; la gorra roja va aparte (atrezo)
export function makeKraemer(scene) { const tors = sp => { bomber(0x1e2a4a, 0xffd200, 0xffd200)(sp); const b = sphere(1.0, mat(0x1e2a4a, { roughness: .45 }), sp, 0, .75, .1, 16, 12); b.scale.set(1.02, .8, .62); };
  const o = mk(scene, S({ seed: 9103, scale: 1.0, skin: 0xf0c4a4, shirt: 0x1e2a4a, shirt2: 0x1e2a4a, cuffs: 0x15151a, pants: 0x5a5c66, shoes: 0x3a2418, sole: 0x1a1a1a, hair: 0x9a9aa0, hairBuild: hairS(0x9a9aa0, 'buzz'),
    torsoDetail: tors, face: { iris: '#3a5a8a', browColor: '#8a8a90', blush: .6, bags: 1 } }), [o => glasses(o.head), o => mustache(o.head, 0x9a9aa0)]); o.kit = 'mustache'; return o; }
// BÜRGERMEISTERIN ROSWITHA? no: BÜRGERMEISTER HAGEDORN (60): traje gris marengo, cadena de alcalde dorada, pañuelo azul, pelo blanco peinado, gafas de media luna
export function makeMeister(scene) { const tors = sp => { const j = mat(0x3a3e48, { roughness: .5 }); box(2.1, 2.06, 1.12, j, .12, sp, 0, 1.02, 0); box(.6, 1.2, .06, mat(0xf4f4f4), .02, sp, 0, 1.4, .57); box(.24, .9, .06, mat(0x2a5ab8), .02, sp, 0, 1.35, .6);
    const ch = new THREE.Mesh(new THREE.TorusGeometry(.75, .07, 8, 30, Math.PI), mat(0xd9a531, { metalness: .9, roughness: .2 })); ch.position.set(0, 1.9, .55); ch.rotation.z = Math.PI; sp.add(ch); const md = cyl(.32, .32, .08, mat(0xd9a531, { metalness: .9, roughness: .2 }), 18, sp, 0, 1.05, .6); md.rotation.x = Math.PI / 2; };
  const o = mk(scene, S({ seed: 9104, scale: 1.02, skin: 0xf2c8aa, shirt: 0x3a3e48, shirt2: 0x3a3e48, cuffs: 0xf4f4f4, pants: 0x3a3e48, shoes: 0x15151a, hair: 0xf0f0f0, hairBuild: hairS(0xf0f0f0, 'swoop'), torsoDetail: tors, face: { iris: '#3a4a5a', browColor: '#e0e0e0', blush: .5, bags: 1 } }), [o => glasses(o.head)]); o.kit = 'mustache'; return o; }
// FRISEUR LUCA (35): camisa negra de manga corta, delantal de cuero marrón, tupé engominado negro, barba cuidada, tatuaje (manga), tijeras
export function makeFriseur(scene) { const tors = sp => { box(2.1, 2.06, 1.12, mat(0x15151a, { roughness: .6 }), .12, sp, 0, 1.02, 0); box(1.8, 2.3, .1, mat(0x6a4024, { roughness: .5 }), .04, sp, 0, .7, .58); for (const s of [-1, 1]) box(.12, 2, .06, mat(0x3a2414), .01, sp, s * .7, 1.5, .6); box(.5, .6, .08, mat(0x5a3418), .02, sp, .5, .5, .64); };
  const qf = h => { hairS(0x0c0c10, 'buzz')(h); const t = box(1.2, .5, 1.0, mat(0x0c0c10, { roughness: .3 }), .2, h, 0, 1.45, .2); t.rotation.x = -.25; };
  const o = mk(scene, S({ seed: 9105, scale: .98, skin: 0xd8a07a, shirt: 0x15151a, shirt2: 0x15151a, cuffs: 0x15151a, pants: 0x2a2a30, shoes: 0x3a2418, hair: 0x0c0c10, hairBuild: qf, torsoDetail: tors, sleeveShort: true, face: { iris: '#2a1a0a', browColor: '#0c0c10', blush: .2 } }), [beardW(0x15151a)]); o.kit = 'hero'; return o; }
export { oversize, cargo, chunky, bomber, flatCap, beardW, puffer, puffArms, beanie, tote, S };
