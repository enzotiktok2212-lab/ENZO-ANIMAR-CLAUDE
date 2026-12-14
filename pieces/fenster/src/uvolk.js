// UHRMANN — reparto propio (nada de la referencia): ropa de verano moderna y detallada; caras del kit; pelo 3D.
// Ich (≈9, «das Kind, das immer fragt»): camiseta verde menta con un «?» grande, peto vaquero corto, zapatillas rojas, pulsera.
// Papa: camisa de lino azul a rayas remangada, chinos arena, reloj, barba corta, gafas de pasta.
// Der Uhrmann: muy alto (×1,55), frac largo color ciruela con botones de oro, chaleco dorado, chistera con cinta dorada, guantes blancos, piel pálida.
// Frau Albers (34): vestido de verano con flores, rebeca amarilla, melena castaña (blanca tras el Klick). Bäcker (mayor y joven), Onkel (camisa hawaiana),
// Verkäufer (traje gris), extras de verano y abuelos del Seniorenheim.
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, glasses, mustache } from './props.js';
import { FONT } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI;
const NOHAIR = () => {};
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const GOLD = () => new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 1, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .25 });
const stripes = (a, b, n = 10, v = true) => canvasTex(128, 128, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; if (v) c.fillRect(i * w / n, 0, w / n + 1, h); else c.fillRect(0, i * h / n, w, h / n + 1); } }, [2, 2]);
const flowers = (bg, cols) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = (i * 37) % w, y = (i * 53) % h; c.fillStyle = cols[i % cols.length]; for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; c.beginPath(); c.arc(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 0, 7); c.fill(); } c.fillStyle = '#ffe060'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } }, [2, 2]);
const hawaii = () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#1aa0b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const x = (i * 41) % w, y = (i * 29) % h; c.fillStyle = i % 2 ? '#ff6a3a' : '#ffe060'; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; c.ellipse(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, 3, a, 0, 7); } c.fill(); c.fillStyle = '#2a8a3a'; c.fillRect(x + 8, y - 12, 4, 14); } }, [2, 2]);

// ---------- Ich ----------
const fragShirt = sp => { const j = mat(0x7ad8b8, { roughness: .85 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01);
  const q = textPlane(1.1, 1.1, 128, 128, (c, w, h) => { c.fillStyle = '#ffd23f'; c.font = `700 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = '#1a4a3a'; c.strokeText('?', w / 2, h / 2 + 8); c.fillText('?', w / 2, h / 2 + 8); }, .1); q.position.set(0, 1.15, .58); sp.add(q);
  box(2.12, .2, 1.14, mat(0x4ab894, { roughness: .8 }), .06, sp, 0, 1.98, 0);
  // peto vaquero: tirantes y peto
  const dn = mat(0x3a6ab8, { roughness: .9 }); for (const s of [-1, 1]) box(.3, 2.0, .06, dn, .02, sp, s * .55, 1.0, .58); box(1.3, .7, .08, dn, .04, sp, 0, .35, .58); for (const s of [-1, 1]) sphere(.08, GOLD(), sp, s * .55, 1.55, .63, 8, 6); };
export function makeIch(scene) { const o = fin(mk(scene, S({ seed: 9911, scale: .72, skin: 0xf4cfb0, shirt: 0x7ad8b8, shirt2: 0x7ad8b8, cuffs: 0x4ab894, pants: 0x3a6ab8, shoes: 0xd8323a, sole: 0xf4f4f4, hairBuild: NOHAIR, sleeveShort: true,
  torsoDetail: fragShirt, face: { iris: '#5a8ac8', browColor: '#6a3a18', blush: .55, freckles: 1 } })));
  const pl = cyl(.36, .36, .14, mat(0xf06aa8, { roughness: .5 }), 12, o.aL.hand, 0, .55, 0); return o; }

// ---------- Papa ----------
const leinen = sp => { const t = stripes('#cfe0f4', '#f8fbff', 14); const j = new THREE.MeshStandardMaterial({ map: t, roughness: .8 }); box(2.12, 2.06, 1.14, j, .12, sp, 0, 1.02, 0);
  box(.5, 1.9, .06, mat(0xf8fbff), .02, sp, 0, 1.05, .58); for (let k = 0; k < 5; k++) sphere(.06, mat(0xf4f4f4), sp, 0, .3 + k * .38, .62, 6, 4);
  for (const s of [-1, 1]) { const col = box(.6, .3, .5, mat(0xf8fbff), .08, sp, s * .38, 2.02, .3); col.rotation.z = s * .4; } box(.36, .4, .06, mat(0xcfe0f4), .02, sp, -.55, 1.5, .6); };
export function makePapa(scene) { const o = fin(mk(scene, S({ seed: 9912, scale: .96, skin: 0xe8b894, shirt: 0xcfe0f4, shirt2: 0xcfe0f4, cuffs: 0xf8fbff, pants: 0xc8b48a, shoes: 0x6a4a2a, sole: 0xf4f4f4, hairBuild: NOHAIR,
  torsoDetail: leinen, face: { iris: '#5a3a1a', browColor: '#3a2414', blush: .35 } }), [o => glasses(o.head), o => { const b = box(1.2, .45, .35, mat(0x4a3020, { roughness: 1 }), .15, o.head, 0, .12, .58); }]));
  cyl(.22, .22, .2, mat(0x2a2a2e, { metalness: .8, roughness: .3 }), 12, o.aL.hand, 0, .6, 0); return o; }

// ---------- Der Uhrmann ----------
const frack = sp => { const j = mat(0x4a1a3a, { roughness: .5 }); box(2.16, 2.1, 1.16, j, .12, sp, 0, 1.02, -.02);
  const w = mat(0xe8b840, { roughness: .35, metalness: .5 }); box(1.0, 1.7, .08, w, .04, sp, 0, 1.0, .57); box(.5, .8, .06, mat(0xffffff), .02, sp, 0, 1.6, .6);
  const bow = box(.6, .22, .1, mat(0x1a0a14), .05, sp, 0, 1.85, .64); for (let k = 0; k < 4; k++) sphere(.08, GOLD(), sp, 0, .4 + k * .32, .63, 8, 6);
  for (const s of [-1, 1]) { const lap = box(.36, 1.3, .1, mat(0x3a0a2a, { roughness: .4 }), .04, sp, s * .7, 1.35, .6); lap.rotation.z = s * .25; }
  const tail = box(1.9, 2.0, .3, j, .1, sp, 0, -.6, -.5); tail.rotation.x = .08; };
const zylinder = o => { const g = new THREE.Group(); g.position.set(0, 1.18, 0); o.head.add(g); const m = mat(0x141018, { roughness: .45 });
  cyl(1.25, 1.25, .1, m, 28, g, 0, 0, 0); cyl(.82, .78, 2.2, m, 28, g, 0, 1.1, 0); cyl(.84, .84, .32, GOLD(), 28, g, 0, .3, 0); o.props.hut = g; };
export function makeUhrmann(scene) { const o = fin(mk(scene, S({ seed: 9913, scale: 1.55, skin: 0xe4dcd4, shirt: 0x4a1a3a, shirt2: 0x4a1a3a, cuffs: 0xffffff, pants: 0x2a0a20, shoes: 0x0a0a0e, sole: 0x0a0a0e, hairBuild: NOHAIR,
  torsoDetail: frack, face: { iris: '#e8b020', browColor: '#2a1a24', blush: 0 } }), [zylinder]));
  // guantes blancos
  for (const a of [o.aL, o.aR]) { const g = box(.62, .62, .62, mat(0xf8f8f8, { roughness: .6 }), .22, a.hand, 0, 0, 0); g.scale.setScalar(1.08); }
  return o; }

// ---------- Frau Albers ----------
const kleid = sp => { const t = flowers('#f4e8f0', ['#e85a7a', '#5aa8e8', '#f8c840']); const j = new THREE.MeshStandardMaterial({ map: t, roughness: .85 }); box(2.12, 2.06, 1.14, j, .14, sp, 0, 1.02, 0);
  const cg = mat(0xf8d040, { roughness: .9 }); for (const s of [-1, 1]) box(.6, 2.0, 1.18, cg, .12, sp, s * .78, 1.02, 0); box(.3, .3, .06, mat(0xffffff), .02, sp, 0, 1.7, .6); };
export function makeAlbers(scene) { return fin(mk(scene, S({ seed: 9914, scale: .9, skin: 0xf0c8a8, shirt: 0xf8d040, shirt2: 0xf8d040, cuffs: 0xe8b830, pants: 0xf4e8f0, skirt: 0xf0dce8, shoes: 0xe85a7a, sole: 0xf4f4f4, hairBuild: NOHAIR,
  torsoDetail: kleid, face: { iris: '#4a8a5a', browColor: '#6a3a18', blush: .5 } }))); }

// ---------- Bäcker (alt / jung) ----------
const baeckerTop = sp => { const j = mat(0xfafafa, { roughness: .8 }); box(2.12, 2.06, 1.14, j, .14, sp, 0, 1.02, 0); for (let k = 0; k < 3; k++) for (const s of [-1, 1]) sphere(.08, mat(0xd8d8dc), sp, s * .35, .6 + k * .45, .6, 6, 4);
  box(1.6, 1.4, .08, mat(0xe8d8c0, { roughness: .9 }), .04, sp, 0, .6, .6); const ch = box(2.0, .35, 1.2, mat(0x2a6ad8), .1, sp, 0, 1.92, .05); };
const toque = o => { const g = new THREE.Group(); g.position.set(0, 1.12, 0); o.head.add(g); const m = mat(0xffffff, { roughness: .9 }); cyl(.72, .72, .45, m, 20, g, 0, .2, 0); const t = sphere(.95, m, g, 0, .9, 0, 18, 12); t.scale.y = .7; };
export function makeBaecker(scene, jung = false) { return fin(mk(scene, S({ seed: jung ? 9916 : 9915, scale: .95, skin: 0xf2c4a2, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xfafafa, pants: 0x3a3a44, shoes: 0x2a2a2e, hairBuild: NOHAIR,
  torsoDetail: baeckerTop, face: { iris: '#5a6a8a', browColor: jung ? '#4a2a14' : '#e8e8ec', blush: .55, bags: jung ? 0 : .6 } }), [toque, o => mustache(o.head, jung ? 0x4a2a14 : 0xf4f4f6)])); }

// ---------- Onkel y Verkäufer ----------
const hawaiiTop = sp => { const j = new THREE.MeshStandardMaterial({ map: hawaii(), roughness: .8 }); box(2.16, 2.08, 1.18, j, .14, sp, 0, 1.02, 0); for (const s of [-1, 1]) { const c = box(.6, .3, .5, j, .08, sp, s * .38, 2.0, .32); c.rotation.z = s * .5; } };
export function makeOnkel(scene) { return fin(mk(scene, S({ seed: 9917, scale: 1.0, skin: 0xd8a07a, shirt: 0x1aa0b8, shirt2: 0x1aa0b8, cuffs: 0x1aa0b8, pants: 0xf0e8d8, shoes: 0x8a5a3a, sole: 0xf4f4f4, hairBuild: NOHAIR, sleeveShort: true,
  torsoDetail: hawaiiTop, face: { iris: '#3a2410', browColor: '#1a120c', blush: .45 } }), [o => { const m = mat(0x1a1a1e, { roughness: .2, metalness: .5 }); for (const s of [-1, 1]) box(.46, .3, .08, m, .06, o.head, s * .27, .8, .72); box(1.1, .07, .07, m, 0, o.head, 0, .88, .72); }])); }
const anzug = sp => { const j = mat(0x5a5e68, { roughness: .45 }); box(2.1, 2.06, 1.12, j, .12, sp, 0, 1.02, -.02); box(.6, 1.1, .06, mat(0xffffff), .02, sp, 0, 1.5, .55); box(.2, .95, .05, mat(0xc8a020), .02, sp, 0, 1.42, .58);
  for (const s of [-1, 1]) { const lap = box(.36, 1.1, .08, mat(0x4a4e58), .04, sp, s * .5, 1.45, .58); lap.rotation.z = s * .25; } };
export function makeVerkaeufer(scene) { return fin(mk(scene, S({ seed: 9918, scale: .96, skin: 0xf0c4a2, shirt: 0x5a5e68, shirt2: 0x5a5e68, cuffs: 0xffffff, pants: 0x5a5e68, shoes: 0x1a1a1a, hairBuild: NOHAIR,
  torsoDetail: anzug, face: { iris: '#3a5a7a', browColor: '#a88a40', blush: .35 } }))); }

// ---------- extras de verano ----------
const SK = [0xf2c4a0, 0xd8a07a, 0x8a5a3a, 0xf4cfb6, 0xc68b5e, 0xeab08a, 0x6a4028, 0xf0b088];
const SHC = [0xff6a5a, 0x2a8ad8, 0xf8d040, 0x3ac87a, 0xf07ab8, 0xf4f4f4, 0x8a5ad8, 0xff9a3a, 0x1ab0b0, 0xe8e0c8, 0xd84a2a, 0x5ab84a];
const PA = [0x2a4a7a, 0xe8dcc0, 0x4a6aa8, 0x6a6a72, 0xf4f4f4, 0x3a5a3a, 0x8aa8d8];
const polo = col => sp => { const j = mat(col, { roughness: .8 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01); for (const s of [-1, 1]) { const c = box(.55, .25, .45, mat(0xffffff), .06, sp, s * .36, 2.0, .32); c.rotation.z = s * .45; } box(.3, .6, .05, mat(0xffffff), .02, sp, 0, 1.75, .58); };
const tee = col => sp => { const j = mat(col, { roughness: .85 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01); const pr = textPlane(.9, .6, 96, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.globalAlpha = .9; c.beginPath(); c.arc(w / 2, h / 2 + 6, 22, PI, 0); c.fill(); c.fillRect(10, h / 2 + 8, w - 20, 5); c.fillRect(20, h / 2 + 18, w - 40, 5); }, .1); pr.position.set(0, 1.2, .58); sp.add(pr); };
const blumen = col => sp => { const t = flowers('#' + new THREE.Color(col).getHexString(), ['#ffffff', '#ffe060', '#ff5a7a']); box(2.12, 2.06, 1.14, new THREE.MeshStandardMaterial({ map: t, roughness: .85 }), .14, sp, 0, 1.02, 0); };
const hemd = col => sp => { const t = stripes('#' + new THREE.Color(col).getHexString(), '#f8f8f8', 12); box(2.12, 2.06, 1.14, new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), .12, sp, 0, 1.02, 0); box(.5, 1.9, .06, mat(0xf8f8f8), .02, sp, 0, 1.05, .58); };
const TOPS = [polo, tee, blumen, hemd];
export function makeVolk(scene, i, o = {}) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const sk = SK[r(1) % SK.length], col = SHC[(i * 5 + 2) % SHC.length], pa = PA[r(4) % PA.length];
  const acc = [[], [o => glasses(o.head)], [], [o => mustache(o.head, o.spec.old ? 0xf4f4f6 : 0x3a2214)], [], []][i % 6];
  const old = !!o.old; return fin(mk(scene, S({ seed: 7700 + i, old, scale: o.kid ? .62 : .88 + (i % 4) * .035, skin: sk, shirt: col, shirt2: col, cuffs: col, pants: pa, shoes: [0xf4f4f4, 0x1a1a1a, 0xd8323a, 0x2a6ad8, 0xf8d040][i % 5], hairBuild: NOHAIR, sleeveShort: !old && i % 3 !== 0,
    skirt: i % 5 === 2 ? pa : undefined, torsoDetail: TOPS[i % 4](col), face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a'][i % 3], browColor: old ? '#e8e8ec' : '#3a2214', blush: .35, bags: old ? .55 : 0 } }), acc)); }
// pelos 3D
export const PELO = { ich: '4829021752', papa: '5435023554', albers: '4599157519', onkel: '6580281577', verk: '3780589016' };
export const PELOS_EXTRA = ['12401269941', '2283903158', '8169113830', '12254154663', '10644617308', '17266891295', '15896152563', '12340233084', '16081537394', '9602709944'];

// ---------- Socke y las figuras de bloques del final ----------
export { };
