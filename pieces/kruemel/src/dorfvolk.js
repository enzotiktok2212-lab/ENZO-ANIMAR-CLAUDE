// FENSTER — reparto propio (nada de la referencia).
// Linus (≈10): camiseta de rayas mostaza y azul marino con un catalejo bordado, pantalón corto verde oliva, zapatillas rojas, reloj de pulsera, pelo castaño despeinado.
// Mama: blusa lila con delantal de cuadros rojos, falda, moño castaño oscuro — estricta (brazos cruzados).
// Hanna (≈10, la amiga): peto vaquero sobre camiseta rosa, coletas rubias, pulseras.
// Emil (≈5, su hermanito): sudadera verde de dinosaurio con pinchos amarillos y capucha, pantalón gris, botas de agua amarillas.
// Ben y Mila (amigos de la bici), vecinos de pueblo (Bäuerin, Förster, abuelos…).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, glasses, mustache, FONT } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const stripes = (a, b, n = 10) => canvasTex(128, 128, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(0, i * h / n, w, h / n + 1); } }, [1, 1]);
const check = (a, b, n = 8) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.globalAlpha = .55; for (let i = 0; i < n; i += 2) { c.fillRect(i * w / n, 0, w / n, h); c.fillRect(0, i * h / n, w, h / n); } }, [2, 2]);
// ---------- Linus ----------
const linusShirt = sp => { const t = stripes('#f0b428', '#1e2e5a', 10); box(2.12, 2.06, 1.14, new THREE.MeshStandardMaterial({ map: t, roughness: .85 }), .14, sp, 0, 1.02, 0);
  box(2.14, .22, 1.16, mat(0x1e2e5a, { roughness: .8 }), .06, sp, 0, 1.98, 0);
  const l = textPlane(.8, .8, 128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, 56, 0, 7); c.fill(); c.strokeStyle = '#1e2e5a'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#1e2e5a'; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(w / 2 + s * 20 - 13, h / 2 - 22, 26, 44, 10); c.fill(); } c.fillStyle = '#5ab8f0'; for (const s of [-1, 1]) { c.beginPath(); c.arc(w / 2 + s * 20, h / 2 - 12, 9, 0, 7); c.fill(); } }, .1);
  l.position.set(.45, 1.35, .58); sp.add(l); };
export function makeLinus(scene) { return fin(mk(scene, S({ seed: 6101, scale: .72, skin: 0xf6d2b4, shirt: 0xf0b428, shirt2: 0xf0b428, cuffs: 0x1e2e5a, pants: 0x5a6a3a, shoes: 0xd8323a, sole: 0xf4f4f4, hairBuild: NOHAIR, sleeveShort: true,
  torsoDetail: linusShirt, face: { iris: '#5a7a3a', browColor: '#4a2a14', blush: .55, freckles: 1 } }), [o => { const w = new THREE.Group(); o.aL.lo ? o.aL.lo.add(w) : null; }])); }
// ---------- Mama ----------
const mamaTop = sp => { box(2.14, 2.08, 1.16, mat(0xa88ad8, { roughness: .8 }), .14, sp, 0, 1.02, 0); const ap = new THREE.MeshStandardMaterial({ map: check('#d8323a', '#ffffff'), roughness: .9 });
  box(1.6, 1.4, .08, ap, .04, sp, 0, .55, .6); box(.9, .7, .08, ap, .04, sp, 0, 1.5, .6); for (const s of [-1, 1]) box(.12, .9, .06, ap, .02, sp, s * .42, 1.95, .55); box(.5, .3, .1, mat(0xf4f4f4), .03, sp, .4, .5, .66); };
export function makeMama(scene) { return fin(mk(scene, S({ seed: 6102, scale: .92, skin: 0xeec2a0, shirt: 0xa88ad8, shirt2: 0xa88ad8, cuffs: 0x8a6ab8, pants: 0x3a3a5a, skirt: 0x3a3a5a, shoes: 0x5a2a2a, hairBuild: NOHAIR,
  torsoDetail: mamaTop, face: { iris: '#3a5a7a', browColor: '#3a2010', blush: .45 } }), [o => { const b = sphere(.42, mat(0x3a2014, { roughness: .9 }), o.head, 0, 1.15, -.55, 12, 10); o.props.bun = b; }])); }
// ---------- Hanna ----------
const peto = sp => { box(2.12, 2.06, 1.14, mat(0xff8ab8, { roughness: .85 }), .14, sp, 0, 1.02, 0); const dn = mat(0x3a6ab8, { roughness: .9 }); for (const s of [-1, 1]) box(.32, 2.0, .06, dn, .02, sp, s * .55, 1.0, .58); box(1.35, .9, .08, dn, .04, sp, 0, .45, .58);
  box(.6, .4, .1, mat(0x2a5aa8), .03, sp, 0, .65, .64); for (const s of [-1, 1]) sphere(.09, mat(0xd8b040, { metalness: 1, roughness: .3 }), sp, s * .55, 1.6, .63, 8, 6); };
export function makeHanna(scene) { return fin(mk(scene, S({ seed: 6103, scale: .7, skin: 0xf8d8c0, shirt: 0xff8ab8, shirt2: 0xff8ab8, cuffs: 0xff8ab8, pants: 0x3a6ab8, shoes: 0xf4f4f4, sole: 0xff5a8a, hairBuild: NOHAIR, sleeveShort: true,
  torsoDetail: peto, face: { iris: '#3a7ab8', browColor: '#a87a3a', blush: .7 } }))); }
// ---------- Emil (dino) ----------
const dino = sp => { const gm = mat(0x3aa84a, { roughness: .9 }); box(2.14, 2.08, 1.16, gm, .18, sp, 0, 1.02, 0); box(1.2, 1.1, .08, mat(0xc8e878, { roughness: .9 }), .2, sp, 0, .8, .58);
  for (let k = 0; k < 4; k++) { const s_ = new THREE.Mesh(new THREE.ConeGeometry(.22, .55, 4), mat(0xffd23f, { roughness: .6 })); s_.position.set(0, 1.9 - k * .45, -.62); s_.rotation.x = -PI / 2 - .3; sp.add(s_); } };
export function makeEmil(scene) { return fin(mk(scene, S({ seed: 6104, scale: .52, skin: 0xfadcc4, shirt: 0x3aa84a, shirt2: 0x3aa84a, cuffs: 0x2a8a3a, pants: 0x8a8a94, shoes: 0xffd23f, sole: 0xe8b820, hairBuild: NOHAIR,
  torsoDetail: dino, face: { iris: '#4a7ab8', browColor: '#c8a050', blush: .8 } }), [o => { const h = new THREE.Group(); h.position.set(0, .2, -.75); o.head.add(h); const gm = mat(0x3aa84a, { roughness: .9 }); box(1.5, 1.6, .4, gm, .2, h, 0, 0, 0); for (let k = 0; k < 3; k++) { const s_ = new THREE.Mesh(new THREE.ConeGeometry(.2, .5, 4), mat(0xffd23f)); s_.position.set(0, .9 - k * .1, -.1 - k * .25); s_.rotation.x = -.5 - k * .4; h.add(s_); } o.props.hood = h; }])); }
// ---------- amigos y vecinos ----------
const tee = (col, n) => sp => { box(2.12, 2.06, 1.14, mat(col, { roughness: .85 }), .14, sp, 0, 1.02, 0); if (n != null) { const t = textPlane(.9, .9, 128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.font = `700 92px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), w / 2, h / 2 + 6); }, .1); t.position.set(0, 1.2, .58); sp.add(t); } };
export function makeBen(scene) { return fin(mk(scene, S({ seed: 6105, scale: .7, skin: 0xa86a42, shirt: 0xd8323a, shirt2: 0xd8323a, cuffs: 0xd8323a, pants: 0x1a1a22, shoes: 0xf4f4f4, sole: 0x1a1a1a, hairBuild: NOHAIR, sleeveShort: true, torsoDetail: tee(0xd8323a, 10), face: { iris: '#2a1a10', browColor: '#1a120c', blush: .3 } }))); }
export function makeMila(scene) { return fin(mk(scene, S({ seed: 6106, scale: .68, skin: 0xf4d0b0, shirt: 0x2ab8b8, shirt2: 0x2ab8b8, cuffs: 0x2ab8b8, pants: 0xf4f0e8, skirt: 0xffd23f, shoes: 0xff7ab0, sole: 0xffffff, hairBuild: NOHAIR, sleeveShort: true, torsoDetail: tee(0x2ab8b8), face: { iris: '#4a7a3a', browColor: '#6a3a1a', blush: .65 } }))); }
const jacke = (col, col2) => sp => { box(2.16, 2.1, 1.18, mat(col, { roughness: .8 }), .14, sp, 0, 1.02, 0); box(.1, 1.9, .06, mat(col2), .02, sp, 0, 1.0, .6); for (const s of [-1, 1]) box(.5, .5, .08, mat(col2), .04, sp, s * .5, .7, .6); };
export function makeFoerster(scene) { return fin(mk(scene, S({ seed: 6107, scale: 1.0, skin: 0xe0a882, shirt: 0x4a5a2a, shirt2: 0x4a5a2a, cuffs: 0x3a4a1a, pants: 0x5a4a2a, shoes: 0x3a2a1a, hairBuild: NOHAIR, torsoDetail: jacke(0x4a5a2a, 0x2a3a14), face: { iris: '#3a2410', browColor: '#e8e8e8', blush: .5, bags: .4 } }),
  [o => mustache(o.head, 0xe8e8ec), o => { const g = new THREE.Group(); g.position.set(0, 1.15, 0); o.head.add(g); const m = mat(0x3a4a2a, { roughness: .8 }); cyl(.85, .78, .5, m, 20, g, 0, .25, 0); cyl(1.2, 1.2, .08, m, 20, g, 0, .02, 0); box(.1, .5, .1, mat(0xd8a030), 0, g, .5, .5, .4).rotation.z = -.5; }])); }
export function makeBaeuerin(scene) { return fin(mk(scene, S({ seed: 6108, scale: .94, skin: 0xf0c4a0, shirt: 0x2a6ad8, shirt2: 0x2a6ad8, cuffs: 0x2a6ad8, pants: 0x2a3a5a, shoes: 0x3aa84a, hairBuild: NOHAIR, torsoDetail: sp => { box(2.14, 2.08, 1.16, new THREE.MeshStandardMaterial({ map: check('#2a6ad8', '#ffffff'), roughness: .9 }), .14, sp, 0, 1.02, 0); box(1.4, 1.6, .08, mat(0x3a4a6a), .04, sp, 0, .7, .6); }, face: { iris: '#5a7a3a', browColor: '#8a5a2a', blush: .7 } }))); }
export const PELO = { linus: '16878193624', mama: '4599157519', hanna: '12340233084', emil: '12342594369', ben: '115860934341949', mila: '2283903158', foerster: null, baeuerin: '3780589016' };
