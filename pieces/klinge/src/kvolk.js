// KLINGE — reparto medieval.
// Held (yo, 16): pelo castaño rojizo despeinado (pelo 3D), túnica verde musgo con chaleco de cuero, cinturón con hebilla, pantalón beige, botas marrones.
// Freund (16): pelo rubio peinado (pelo 3D), túnica azul cielo con ribete plateado, capa corta azul marino.
// Ritter: armadura de placas plateada, sobrevesta azul con león dorado, yelmo con visera y penacho rojo.
// König: corona, barba blanca larga, manto rojo con armiño, cadena de oro. Altarwächter: túnica blanca con capucha y bordes dorados, barba gris.
// Wachen (guardia real): cota de malla, sobrevesta morada, casco de hierro, lanza. Volk/Jugend: túnicas, delantales, capuchas, gorros de lana medievales.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, mustache } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const weave = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if ((x + y) % 2) c.fillRect(x * 4, y * 4, 4, 1); }, true);
const mailT = () => canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#6a6e78'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8acb8'; c.lineWidth = 1.5; for (let y = 0; y < 10; y++) for (let x = 0; x < 9; x++) { c.beginPath(); c.arc(x * 7 + (y % 2) * 3.5, y * 7, 3, 0, Math.PI); c.stroke(); } }, true);
const steel = () => mat(0xd8dde6, { metalness: .9, roughness: .22 });
const gold = () => mat(0xe0b040, { metalness: .9, roughness: .22 });
const belt = (sp, col = 0x3a2414, buckle = 0xc8a040) => { box(2.14, .3, 1.16, mat(col, { roughness: .6 }), .06, sp, 0, .12, 0); box(.4, .34, .1, mat(buckle, { metalness: .8, roughness: .3 }), .03, sp, 0, .12, .6); };

// ---------- ropa ----------
const tunika = (col, trim, vest) => sp => { box(2.1, 2.08, 1.14, M(weave(hex(col), 'rgba(0,0,0,.12)')), .14, sp, 0, 1.0, -.02); box(2.2, .5, 1.24, M(weave(hex(col), 'rgba(0,0,0,.12)')), .14, sp, 0, -.1, 0);
  box(.9, .2, .1, mat(trim), .03, sp, 0, 1.95, .6); for (const y of [1.6, 1.2]) box(.16, .16, .06, mat(trim), .03, sp, 0, y, .6);
  if (vest) { for (const s of [-1, 1]) box(.72, 1.9, 1.2, mat(vest, { roughness: .55 }), .12, sp, s * .66, 1.05, 0); box(2.16, 1.9, .5, mat(vest, { roughness: .55 }), .12, sp, 0, 1.05, -.38); for (const y of [1.5, 1.0, .5]) box(.3, .08, .1, mat(0x1a120c), .02, sp, -.28, y, .62); }
  belt(sp); box(.6, .7, .3, mat(0x5a3a22, { roughness: .6 }), .1, sp, .8, -.2, .5); };
const capeT = (col) => sp => { box(2.4, 2.3, .2, mat(col, { roughness: .8 }), .08, sp, 0, .9, -.68); box(2.3, .4, 1.3, mat(col, { roughness: .8 }), .14, sp, 0, 1.92, -.05); sphere(.16, mat(0xd8dde6, { metalness: .9, roughness: .2 }), sp, -.7, 1.85, .62, 8, 6); };
const plate = (tabard, lion = true) => sp => { const st = steel(); box(2.2, 2.1, 1.24, st, .3, sp, 0, 1.02, -.02); box(1.6, 2.1, .1, mat(tabard, { roughness: .8 }), .03, sp, 0, .82, .64);
  if (lion) { box(.7, .7, .06, gold(), .1, sp, 0, 1.1, .7); box(.3, .3, .06, gold(), .05, sp, .2, 1.5, .7); }
  for (const s of [-1, 1]) { const p = box(1.3, .8, 1.4, st, .3, sp, s * 1.35, 1.9, 0); p.rotation.z = s * -.25; } box(2.3, .35, 1.3, mat(0x3a2414), .06, sp, 0, .1, 0); box(2.3, .9, 1.3, st, .2, sp, 0, -.35, 0); };
const robe = (col, trim, ermine) => sp => { box(2.3, 2.2, 1.34, mat(col, { roughness: .8 }), .2, sp, 0, 1.0, -.02); box(2.5, .9, 1.5, mat(col, { roughness: .8 }), .2, sp, 0, -.4, 0);
  if (ermine) { const w = M(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#fbfbf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; for (let i = 0; i < 12; i++) c.fillRect((i * 23) % w, (i * 37) % h, 3, 7); }, true), 1); box(2.7, .7, 1.6, w, .3, sp, 0, 2.0, 0); for (const s of [-1, 1]) box(.5, 2.2, .14, w, .06, sp, s * .5, 1.0, .66); }
  box(.4, 2.1, .1, mat(trim, { metalness: .6, roughness: .3 }), .02, sp, 0, 1.0, .68); };
const chainG = sp => { const c = new THREE.Mesh(new THREE.TorusGeometry(.66, .08, 8, 30, Math.PI), gold()); c.rotation.z = Math.PI; c.position.set(0, 1.9, .7); sp.add(c); sphere(.26, mat(0xd8203a, { roughness: .2 }), sp, 0, 1.24, .76, 10, 8); };
const apronT = (col, ap) => sp => { box(2.08, 2.04, 1.12, mat(col, { roughness: .85 }), .12, sp, 0, 1.0, -.02); box(1.6, 2.0, .1, mat(ap, { roughness: .9 }), .04, sp, 0, .8, .6); belt(sp, 0x4a3020, 0x8a6a40); };
const mailTabard = col => sp => { box(2.12, 2.06, 1.16, M(mailT(), .5), .14, sp, 0, 1.0, -.02); box(1.7, 2.1, .1, mat(col, { roughness: .8 }), .03, sp, 0, .8, .62); box(.6, .6, .06, gold(), .06, sp, 0, 1.2, .68); belt(sp); };

// ---------- cabeza ----------
const crownK = o => { const g = new THREE.Group(); g.position.y = 1.32; o.head.add(g); const gm = gold(); const r = new THREE.Mesh(new THREE.CylinderGeometry(.78, .74, .5, 20, 1, true), gm); r.material.side = THREE.DoubleSide; g.add(r);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; const t = new THREE.Mesh(new THREE.ConeGeometry(.16, .55, 4), gm); t.position.set(Math.cos(a) * .76, .45, Math.sin(a) * .76); g.add(t); sphere(.1, mat([0xd8203a, 0x2a6ad8, 0x1aa83a][i % 3], { roughness: .1 }), g, Math.cos(a) * .79, 0, Math.sin(a) * .79, 6, 4); }
  const v = sphere(.6, mat(0x8a1020, { roughness: .8 }), g, 0, .3, 0, 16, 10); v.scale.y = .6; o.props.crown = g; };
const beardL = (col) => o => { const m = mat(col, { roughness: .9 }); box(1.34, 1.0, .7, m, .3, o.head, 0, -.25, .3); for (const s of [-1, 1]) box(.26, .6, .7, m, .1, o.head, s * .62, .3, .25); box(.8, .8, .5, m, .25, o.head, 0, -.95, .3); mustache(o.head, col); };
const helmK = o => { const st = steel(); const g = new THREE.Group(); g.position.y = .66; o.head.add(g); box(1.56, 1.5, 1.44, st, .3, g, 0, .05, -.02); box(1.6, .2, 1.48, st, .06, g, 0, .8, 0);
  const v = new THREE.Group(); v.position.set(0, .1, .74); g.add(v); box(1.42, .7, .14, st, .1, v, 0, -.1, 0); for (let i = 0; i < 4; i++) box(1.2, .06, .16, mat(0x1a1a1e), .01, v, 0, .05 - i * .14, .02);
  for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.16, 1.3, 5), mat(0xd8202a, { roughness: .9 })); f.position.set(0, 1.4 + i * .02, -.2 - i * .16); f.rotation.x = -.6 - i * .15; g.add(f); } o.props.visor = v; };
const helmW = o => { const g = new THREE.Group(); g.position.y = 1.0; o.head.add(g); const st = mat(0x8a8e98, { metalness: .8, roughness: .35 }); const d = new THREE.Mesh(new THREE.SphereGeometry(.84, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), st); d.scale.y = .9; g.add(d); box(1.8, .1, 1.8, st, .04, g, 0, 0, 0); box(.14, .7, .1, st, .02, g, 0, -.3, .78); };
const hood = (col) => o => { const m = mat(col, { roughness: .95 }); const h = new THREE.Mesh(new THREE.SphereGeometry(.92, 18, 12, 0, Math.PI * 2, 0, Math.PI * .62), m); h.position.set(0, .82, -.12); h.scale.set(1, 1.05, 1.08); o.head.add(h); box(1.8, .5, 1.4, m, .2, o.head, 0, -.1, -.2); };
const filzhut = (col) => o => { const m = mat(col, { roughness: .9 }); cyl(.82, .78, .7, m, 16, o.head, 0, 1.42, 0); cyl(1.15, 1.15, .1, m, 18, o.head, 0, 1.1, 0); const f = box(.12, .9, .3, mat(0xd8202a), .04, o.head, .6, 1.6, -.1); f.rotation.z = -.4; };
const kopftuch = col => o => { const m = mat(col, { roughness: .9 }); const t = sphere(.82, m, o.head, 0, 1.0, -.08, 16, 10); t.scale.set(1, .75, 1.04); box(.4, .6, .2, m, .1, o.head, 0, .6, -.82); };

// ---------- personajes ----------
export const HAIR = { held: ['16878193624', { tint: 0xffb080, scale: 1.12 }], freund: ['12342594369', { scale: 1.1 }], maedchen: ['12340233084', { y: -.1 }] };
export function makeHeld(scene) { return mk(scene, S({ seed: 7101, scale: .92, skin: 0xf6d2b6, shirt: 0x3a6a2e, shirt2: 0x3a6a2e, cuffs: 0x2a4a20, pants: 0xc8b48a, shoes: 0x5a3418, sole: 0x2a1a10,
  hair: 0x8a3e1e, hairBuild: () => {}, torsoDetail: tunika(0x3a6a2e, 0xd8c08a, 0x6a4424), face: { iris: '#5a8a3a', browColor: '#7a3a1a', blush: .6, freckles: 1 } }), []); }
export function makeFreund(scene) { return mk(scene, S({ seed: 7102, scale: .94, skin: 0xf2c8a8, shirt: 0x4a8ad8, shirt2: 0x4a8ad8, cuffs: 0xd8dde6, pants: 0x2a3a5a, shoes: 0x3a2a1e, sole: 0x1a1210,
  hair: 0xf0d070, hairBuild: () => {}, torsoDetail: sp => { tunika(0x4a8ad8, 0xd8dde6)(sp); capeT(0x1a2a5a)(sp); }, face: { iris: '#3a6aa8', browColor: '#c8a050', blush: .4 } }), []); }
export function makeRitter(scene) { return mk(scene, S({ seed: 7103, scale: 1.12, skin: 0xe8b48c, shirt: 0xc8ccd6, shirt2: 0xc8ccd6, cuffs: 0x8a8e98, pants: 0xb8bcc6, shoes: 0x8a8e98, sole: 0x3a3a3e, gloves: 0x8a8e98,
  hair: 0x3a2414, hairBuild: hairS(0x3a2414, 'plain'), torsoDetail: plate(0x1a3a8a), face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .2 } }), [helmK]); }
export function makeKoenig(scene) { return mk(scene, S({ seed: 7104, scale: 1.18, skin: 0xf0c4a2, shirt: 0x9a1020, shirt2: 0x9a1020, cuffs: 0xfbfbf6, pants: 0x6a0a18, shoes: 0x2a1a10, hair: 0xf2f2f2, hairBuild: hairS(0xf2f2f2, 'plain'),
  torsoDetail: sp => { robe(0x9a1020, 0xe0b040, true)(sp); chainG(sp); }, face: { iris: '#4a6a8a', browColor: '#e8e8e8', blush: .5 } }), [crownK, beardL(0xf4f4f4)]); }
export function makeWaechter(scene) { return mk(scene, S({ seed: 7105, scale: 1.04, skin: 0xe8c0a0, shirt: 0xf4f0e8, shirt2: 0xf4f0e8, cuffs: 0xe0b040, pants: 0xf4f0e8, shoes: 0x8a6a40, hair: 0x9a9a9a, hairBuild: hairS(0x9a9a9a, 'bald'),
  torsoDetail: robe(0xf4f0e8, 0xe0b040, false), face: { iris: '#5a5a6a', browColor: '#8a8a8a', blush: .3 } }), [hood(0xf4f0e8), beardL(0xb8b8b8)]); }
export function makeWache(scene, i) { return mk(scene, S({ seed: 7200 + i, scale: 1.06, skin: [0xe8b48c, 0xc68b5e, 0xf0c4a2][i % 3], shirt: 0x6a6e78, shirt2: 0x6a6e78, cuffs: 0x4a2a6a, pants: 0x3a2a4a, shoes: 0x2a1a10,
  hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'plain'), torsoDetail: mailTabard(0x5a1a8a), face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .2 } }), [helmW]); }
// gente de la ciudad y jóvenes de 16 (variaciones de ropa, sombreros, peinados)
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a, 0xa8a8a8];
const HS = ['spiky', 'plain', 'fringe', 'swoop', 'curly', 'long', 'pony', 'bun'];
const TU = [0xb8402a, 0x2a6a8a, 0x8a6a2a, 0x5a2a6a, 0x2a7a4a, 0xc8a050, 0x6a3a2a, 0x3a4a6a, 0xa83a5a, 0x4a8a8a];
export function makeVolk(scene, i, young = false) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const skin = SK[r(1) % SK.length], hair = HC[(young ? r(2) % 6 : r(2) % 7)], st = HS[(i * 3 + 1) % HS.length];
  const tu = TU[(i * 3 + 1) % TU.length], tr = [0xd8c08a, 0xf4f0e8, 0x2a1a10, 0xe0b040][i % 4];
  const girl = st === 'long' || st === 'pony' || st === 'bun';
  const acc = young ? [[], [o => filzhut([0x5a3a22, 0x2a4a2a, 0x6a2a2a][i % 3])(o)], [], [hood([0x6a4a2a, 0x3a3a5a][i % 2])]][i % 4]
    : [[filzhut(0x4a3020)], [kopftuch([0xf4f0e8, 0xd8a040, 0x8a2a3a][i % 3])], [hood(0x5a4a3a)], [], [o => mustache(o.head, hair)], []][i % 6];
  const outfit = i % 5 === 2 && !young ? apronT(tu, 0xf4ece0) : tunika(tu, tr, i % 3 === 0 ? 0x6a4424 : null);
  return mk(scene, S({ seed: 7300 + i + (young ? 100 : 0), scale: young ? .86 + (i % 4) * .03 : .98 + (i % 3) * .05, skin, shirt: tu, shirt2: tu, cuffs: tr, pants: [0x5a4a3a, 0x3a3a4a, 0x6a5a3a, 0x2a2a32, 0x7a6a50][i % 5], shoes: [0x5a3a22, 0x2a1a10, 0x3a2a1e][i % 3],
    skirt: girl && i % 2 ? [0x6a2a4a, 0x2a4a6a, 0x5a6a2a][i % 3] : null, hair, hairBuild: hairS(hair, st), torsoDetail: outfit, face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: hex(hair), blush: .6, lips: girl ? '#c06a6a' : undefined } }), acc); }
