// KÖNIGIN — mundo propio. Base: helpers y pueblo de namen (Rufingen) convertido en Kronstadt con el KÖNIGSPALAST.
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex, RNG, V, lerp, clamp } from './engine.js';
import { FONT } from './sets.js';
import { giebelHaus, laterne, bunting, bank, bake, PAVE, GRASS, WOOD, BRICK, BRICK2, TILE } from './ebwelt.js';
const PI = Math.PI;
const shadow = (o, c = true, r = true) => { o.traverse(m => { if (m.isMesh) { m.castShadow = c; m.receiveShadow = r; } }); return o; };
const keep = o => { o.userData.keep = true; return o; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const glowM = (col, k = 1.5) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .4 });
const GOLD = () => mat(0xffc83a, { metalness: .92, roughness: .16, emissive: 0x4a2c00, emissiveIntensity: .25 });
const whiteM = mat(0xf4f2ec, { roughness: .5 });
function plane(w, h, m, p, x, y, z, rx = -PI / 2) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.rotation.x = rx; q.position.set(x, y, z); q.receiveShadow = true; q.userData.noOutline = true; p.add(q); return q; }
const rep = (t, a, b) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); c.needsUpdate = true; return c; };
function txt(c, s, x, y, size, fill, stroke, lw) { c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); }
export function sign(w, h, text, bg, fg, em = .6, size = 0.7) { return textPlane(w, h, Math.round(w * 64), Math.round(h * 64), (c, W, H) => { c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, W, H, H * .2); c.fill(); txt(c, text, W / 2, H / 2 + 3, H * size, fg); }, em); }
// lienzo dinámico (marcadores, pantallas)
export function dynPlane(w, h, pw, ph, em = 1) { const c = document.createElement('canvas'); c.width = pw; c.height = ph; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: em, roughness: .4 })); m.userData.noOutline = true; m.userData.keep = true;
  m.userData.draw = f => { const x = c.getContext('2d'); f(x, pw, ph); t.needsUpdate = true; }; return m; }
const euroFmt = n => n.toLocaleString('de-DE') + ' €';
// ventana con marco blanco, cristal que refleja y jardinera opcional
function ventana(p, x, y, z, w = 2.2, h = 3.2, o = {}) { const g = G(p, x, y, z); box(w + .5, h + .5, .3, whiteM, .05, g, 0, 0, 0);
  box(w, h, .2, new THREE.MeshStandardMaterial({ color: o.lit ? 0xffe0a0 : 0x6a8aa8, emissive: o.lit ? 0xffb050 : 0x000000, emissiveIntensity: o.lit ? 1.4 : 0, roughness: .05, metalness: .5 }), 0, g, 0, 0, .1);
  box(.12, h, .26, whiteM, 0, g, 0, 0, .14); box(w, .12, .26, whiteM, 0, g, 0, h * .15, .14);
  if (o.box) { box(w + .4, .6, .8, mat(0x8a5a2a, { roughness: .8 }), .05, g, 0, -h / 2 - .3, .5); for (let k = 0; k < 5; k++) sphere(.32, mat([0xd8202a, 0xff5a8a, 0xffd23f][k % 3], { roughness: .7 }), g, -w / 2 + .2 + k * w / 4.4, -h / 2 + .2, .6, 8, 6); }
  return g; }
// árbol (tilo) con copa de varias esferas
export function baum(p, x, z, s = 1, seed = 1) { const r = RNG(seed), t = G(p, x, 0, z); t.scale.setScalar(s); cyl(.5, .8, 8, mat(0x5a4030, { roughness: 1 }), 7, t, 0, 4, 0);
  for (let j = 0; j < 6; j++) sphere(2.6 + r() * 1.6, mat([0x3a6a2a, 0x4a7a32, 0x2e5a26, 0x5a8a3a][j % 4], { roughness: .95 }), t, (r() - .5) * 4, 9 + r() * 4, (r() - .5) * 4, 10, 8); return shadow(t); }
function hecke(p, x, z, w, d = 2.4, h = 3) { box(w, h, d, mat(0x2e5a26, { roughness: 1 }), .6, p, x, h / 2, z); }
function blumen(p, x, z, w, d, n = 30, seed = 3) { const r = RNG(seed); box(w, .6, d, mat(0x5a3a22, { roughness: 1 }), .1, p, x, .3, z); for (let k = 0; k < n; k++) sphere(.34 + r() * .2, mat([0xd8202a, 0xff5a8a, 0xffd23f, 0xffffff, 0x9a5ad8][k % 5], { roughness: .7 }), p, x + (r() - .5) * w * .9, .8 + r() * .3, z + (r() - .5) * d * .8, 8, 6); }
function brunnen(p, x, z) { const g = G(p, x, 0, z); const st = mat(0xc8c0b0, { roughness: .8 }); cyl(9, 9.6, 2, st, 32, g, 0, 1, 0); const w = cyl(8.4, 8.4, .2, new THREE.MeshStandardMaterial({ color: 0x3a7a9a, roughness: .05, metalness: .3 }), 32, g, 0, 1.9, 0); w.userData.noOutline = true;
  cyl(1.2, 1.6, 6, st, 12, g, 0, 3, 0); cyl(3.4, 2.2, .8, st, 20, g, 0, 6.2, 0); sphere(1, GOLD(), g, 0, 7.4, 0, 16, 12); return shadow(g); }
export function kronstadt(scene) { const g = G(scene); const r = RNG(41);
  plane(3000, 3000, new THREE.MeshStandardMaterial({ map: rep(GRASS, 260, 260), roughness: .95 }), g, 0, -.05, 0);
  plane(150, 420, new THREE.MeshStandardMaterial({ map: rep(PAVE, 12, 34), roughness: .85 }), g, 0, .02, 60);
  plane(26, 900, new THREE.MeshStandardMaterial({ color: 0x4a4a50, roughness: .7 }), g, 0, .03, 600);
  // casas alrededor de la plaza
  const shops = { 1: 'BÄCKEREI', 3: 'EISCAFÉ', 6: 'BLUMEN', 8: 'MODE', 10: 'APOTHEKE' };
  for (let k = 0; k < 12; k++) { const z = -30 + k * 21; for (const s of [-1, 1]) { const i = k * 2 + (s > 0);
    const h = giebelHaus(g, s * 54, z, { w: 18, d: 16, fl: 2 + (i % 3 === 0), seed: i + 3, ry: -s * PI / 2, shop: s < 0 ? shops[k] : shops[k + 1], rose: i % 4 === 1, bench: i % 5 === 2, plaster: i % 4 === 3 ? [0xf4e8c8, 0xe8f0f4, 0xf4d8c8][i % 3] : null, tile2: i % 3 === 0, lit: 0 }); } }
  for (let k = 0; k < 16; k++) for (const s of [-1, 1]) giebelHaus(g, s * 92, -60 + k * 22, { w: 18, d: 16, fl: 3, seed: k * 2 + (s > 0) + 60, ry: -s * PI / 2, tile2: k % 2 === 0, plaster: k % 5 === 1 ? 0xf0e4c8 : null });
  for (let k = 0; k < 14; k++) giebelHaus(g, -150 + k * 23, -130, { w: 18, d: 16, fl: 3, seed: k + 100, tile2: k % 3 === 1 });
  for (let k = 0; k < 10; k++) for (const s of [-1, 1]) giebelHaus(g, s * 54, 260 + k * 24, { w: 18, d: 16, fl: 2 + (k % 2), seed: k * 3 + (s > 0) + 140, ry: -s * PI / 2, tile2: k % 2 === 1 });
  // iglesia al fondo (dimensión) y colinas
  { const ch = G(g, 70, 0, -210); const bm = new THREE.MeshStandardMaterial({ map: BRICK, roughness: .9 }); box(22, 22, 44, bm, .1, ch, 0, 11, 0); box(12, 56, 12, bm, .1, ch, 0, 28, 24); const sp = new THREE.Mesh(new THREE.ConeGeometry(9, 32, 4), mat(0x3a6a5a, { roughness: .5, metalness: .3 })); sp.rotation.y = PI / 4; sp.position.set(0, 72, 24); ch.add(sp); shadow(ch); }
  for (let k = 0; k < 9; k++) { const hill = sphere(160 + r() * 120, mat([0x4a7a3a, 0x3e6a32, 0x5a8a42][k % 3], { roughness: 1 }), g, -900 + k * 230, -120, -900 - r() * 300, 16, 10); hill.scale.y = .5; hill.userData.noOutline = true; }
  for (let k = 0; k < 40; k++) baum(g, (r() < .5 ? -1 : 1) * (120 + r() * 300), -200 + r() * 700, .9 + r() * .5, k + 7);
  // fuente, farolas, árboles de la plaza, bancos, banderines, flores
  // (wolke: sin fuente, tapaba la plaza)
  const LAMPS = []; for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const l = laterne(g, s * 32, -24 + k * 26, 0); l.userData.keep = true; LAMPS.push(l); }
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) baum(g, s * 38, -14 + k * 40, .8, k * 2 + (s > 0) + 300);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) bank(g, s * 26, 0, 8 + k * 30, -s * PI / 2);
  for (let k = 0; k < 8; k++) bunting(g, V(-32, 12.5, -24 + k * 26), V(32, 12.5, -24 + k * 26), 2.4);
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) blumen(g, s * 18, 46 + k * 30, 6, 3, 14, k * 2 + (s > 0));
  // NAMENSBANK: edificio neoclásico con columnas, frontón, cúpula dorada y marcador LED gigante
  const nb = G(g, 0, 0, -66); const stone = mat(0xf2eadc, { roughness: .7 });
  box(76, 30, 34, stone, .2, nb, 0, 15, 0); box(80, 2, 38, stone, .1, nb, 0, 1, 1); for (let k = 0; k < 4; k++) box(64 - k * 3, 1, 6, stone, .05, nb, 0, .5 + k, 19 + k * 1.6 - 6);
  for (let k = 0; k < 8; k++) { const x = -31.5 + k * 9; cyl(1.6, 1.8, 26, mat(0xf8f4ec, { roughness: .5 }), 18, nb, x, 15, 18); cyl(2.4, 2.4, 1.2, GOLD(), 18, nb, x, 28.6, 18); cyl(2.4, 2.4, 1.2, stone, 18, nb, x, 2.6, 18); }
  box(76, 3, 8, stone, .1, nb, 0, 30.5, 18); { const sh = new THREE.Shape(); sh.moveTo(-38, 0); sh.lineTo(38, 0); sh.lineTo(0, 12); sh.closePath(); const pd = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }), stone); pd.position.set(0, 32, 16); nb.add(pd); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16, 0, PI * 2, 0, PI / 2), GOLD()); dome.position.set(0, 30, -2); nb.add(dome); cyl(1, 1, 6, GOLD(), 10, nb, 0, 44, -2); sphere(1.6, GOLD(), nb, 0, 48, -2, 14, 10);
  const nbSign = textPlane(40, 4.6, 1600, 184, (c, w, h) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'KÖNIGSPALAST', w / 2, h / 2 + 8, 110, '#ffd23f'); }, .4); nbSign.position.set(0, 35.2, 19.2); nb.add(nbSign);
  box(14, 16, .6, mat(0x3a2a1a, { roughness: .5 }), .1, nb, 0, 8, 17.4); for (const s of [-1, 1]) box(6.6, 15, .3, mat(0x5a3a1a, { roughness: .4 }), .05, nb, s * 3.5, 7.6, 17.8);
  const BOARD = dynPlane(28, 18.7, 1200, 800, 1.1); BOARD.position.set(0, 17, 20.6); nb.add(BOARD); box(29.4, 20.1, .6, mat(0x1a1a22, { metalness: .5 }), .1, nb, 0, 17, 20.2);
  for (let k = 0; k < 2; k++) for (const s of [-1, 1]) { const fl = G(nb, s * 44, 0, 20 + k * 8); cyl(.2, .2, 18, mat(0xd8d8d8, { metalness: .6 }), 8, fl, 0, 9, 0); const f = box(4, 2.6, .1, mat([0x1a1a1a, 0xd8202a, 0xffd23f][(k + (s > 0)) % 3]), 0, fl, 2, 16.4, 0); }
  shadow(g); bake(g);
  KRONE(nb); return { g, LAMPS, BOARD, NB: nb }; }
