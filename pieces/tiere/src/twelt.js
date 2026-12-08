// TIERE — escenarios propios.
// STADT (x = 0): LINDENBACH de fenster como la ciudad de antes (y la que ocupan los animales).
// BRÜCKE (BRX): río con un puente de piedra a medio construir, andamios y troncos (los castores).
// MAUER (MAX): la gran muralla de piedra (z = -24, 28 de alto, almenas, torres, portón) y, delante (+z), el campamento humano:
//   tiendas, hoguera, el patio de entrenamiento con muñecos de paja, armero, estandartes. Detrás de la muralla (-z), el bosque.
// STEINBRUCH (SBX): cantera vieja de noche: paredes de roca en herradura, grava, hierba alta, matorrales, la luna, el KRAN oxidado
//   y la guarida (cueva bajo un saliente) con los cachorros.
// WALD (WAX): sendero del bosque de noche entre la muralla y la cantera.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { rock, RUST } from './ebwelt.js';
import { getM, fachwerk, tanne, baum, PLASTERS, sign } from './dorfwelt.js';
import { shade, glowM, laterne } from './uwelt.js';
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (p, w, d, m, x = 0, y = 0, z = 0) => { const g = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); g.rotation.x = -PI / 2; g.position.set(x, y, z); g.receiveShadow = true; p.add(g); return g; };
export const BRX = 6500, MAX = 7500, SBX = 8500, WAX = 9500;
// ---------- hierba alta instanciada (briznas en cruz) ----------
export function hierba(p, cx, cz, rx, rz, n = 3000, o = {}) { const r = RNG(o.seed ?? 5); const geo = new THREE.PlaneGeometry(.22, 1, 1, 2); geo.translate(0, .5, 0); const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); pos.setX(i, pos.getX(i) * (1 - y * .85)); pos.setZ(i, y * y * .25); } geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ color: o.col ?? 0x4a7a2a, roughness: .9, side: THREE.DoubleSide }); const im = new THREE.InstancedMesh(geo, m, n); const d = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { let x, z; do { x = (r() - .5) * 2; z = (r() - .5) * 2; } while (x * x + z * z > 1); d.position.set(cx + x * rx, 0, cz + z * rz); d.rotation.set(0, r() * PI * 2, (r() - .5) * .3); const h = (o.h ?? 2.2) * (.55 + r() * .7); d.scale.set(1 + r(), h, 1); d.updateMatrix(); im.setMatrixAt(i, d.matrix);
    c.setHSL(.22 + r() * .07, .45 + r() * .2, (o.l ?? .28) + r() * .12); im.setColorAt(i, c); }
  im.userData.noOutline = true; im.castShadow = false; im.receiveShadow = true; p.add(im); return im; }
const busch = (p, x, z, s = 1, seed = 1, col = 0x2f5a26) => { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1 + r() * .6, 1), mat([col, 0x3a6a2e, 0x274e20][i % 3], { roughness: .95 })); b.position.set((r() - .5) * 2.6, .9 + r() * 1.1, (r() - .5) * 2); g.add(b); } return shade(g); };
// ---------- STADT: carteles de la ciudad de antes (se ponen en el plano) ----------
export function ladenSchild(text, bg = '#f0b030', fg = '#3a1a08') { const g = new THREE.Group(); const t = sign(text, 7, 1.4, bg, fg, { border: fg, fs: .6 }); g.add(t); box(7.4, 1.7, .2, mat(0x5a3a1a, { roughness: .6 }), .04, g, 0, 0, -.12); return g; }
// mostrador de Honigkuchen (bandeja con pasteles dorados y tarros de miel)
export function honigStand() { const g = new THREE.Group(); const w = getM().beam; box(6, 2.6, 2.4, w, .1, g, 0, 1.3, 0); box(6.4, .2, 2.8, mat(0xf4ecd8), .05, g, 0, 2.7, 0);
  const cake = mat(0xd89030, { roughness: .5 }), icing = mat(0xfff0c0, { roughness: .4 });
  for (let i = 0; i < 6; i++) { const x = -2.2 + i * .9; const c = cyl(.38, .42, .36, cake, 14, g, x, 2.98, -.3); cyl(.3, .36, .06, icing, 14, g, x, 3.18, -.3); }
  for (let i = 0; i < 3; i++) { const j = cyl(.32, .32, .7, mat(0xf0a818, { roughness: .1, transparent: true, opacity: .85 }), 12, g, -1.8 + i * 1.8, 3.15, .6); cyl(.34, .34, .14, mat(0xd8323a), 12, g, -1.8 + i * 1.8, 3.55, .6); }
  return shade(g); }
export function honigkuchen() { const g = new THREE.Group(); cyl(.5, .55, .42, mat(0xd89030, { roughness: .5 }), 16, g, 0, 0, 0); cyl(.42, .48, .08, mat(0xfff0c0, { roughness: .4 }), 16, g, 0, .24, 0); for (let i = 0; i < 5; i++) sphere(.06, mat(0xd8323a), g, Math.cos(i * 1.26) * .25, .3, Math.sin(i * 1.26) * .25, 6, 4); return g; }
export function strickzeug() { const g = new THREE.Group(); const y = mat(0xd83a5a, { roughness: 1 }); const k = sphere(.5, y, g, 0, 0, 0, 12, 10); for (const s of [-1, 1]) { const n = cyl(.04, .04, 1.6, mat(0xd8c8a0, { roughness: .3 }), 6, g, s * .2, .6, .1); n.rotation.z = s * .5; }
  box(1.1, .8, .14, new THREE.MeshStandardMaterial({ color: 0xffffff, map: canvasTex(64, 64, (c, w, h) => { for (let yy = 0; yy < h; yy += 8) { c.fillStyle = (yy / 8) % 2 ? '#d83a5a' : '#f4f0e6'; c.fillRect(0, yy, w, 8); } }), roughness: 1 }), .06, g, 0, -.6, .1); return g; }
export function baumstamm(len = 6, r = .55) { const g = new THREE.Group(); const m = getM().bark; const c = cyl(r, r, len, m, 12, g, 0, 0, 0); c.rotation.z = PI / 2; for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(r * .96, 14), mat(0xd8b080, { roughness: .8 })); e.position.x = s * len / 2 + s * .01; e.rotation.y = s * PI / 2; g.add(e); } return shade(g); }
// ---------- BRÜCKE ----------
export function bruecke(scene) { const g = G(scene, BRX); const M = getM(); const r = RNG(31);
  plane(g, 500, 400, M.grass, 0, -.02, 0); const water = new THREE.Mesh(new THREE.PlaneGeometry(500, 26), new THREE.MeshStandardMaterial({ color: 0x2a6a8a, roughness: .08, metalness: .25 })); water.rotation.x = -PI / 2; water.position.y = -1.4; g.add(water); water.userData.noOutline = true;
  for (const s of [-1, 1]) { const bank = box(500, 3, 4, M.stone, .1, g, 0, -.6, s * 14); }
  // puente de piedra: dos arcos terminados (x < 0) y el tercero con andamio y cimbra de madera (x > 0)
  const B = G(g, 0, 0, 0); box(36, 1.4, 7, M.stone, .1, B, -6, 2.4, 0); for (const x of [-18, -6]) { box(2.6, 5, 7.2, M.stone, .1, B, x + 6, -.2, 0); }
  box(14, 1.4, 7, M.stone, .1, B, -16, 2.4, 0); for (let x = -23; x <= 11; x += 1.6) box(.5, 1.1, .5, M.stone, .05, B, x, 3.6, 3.2), box(.5, 1.1, .5, M.stone, .05, B, x, 3.6, -3.2);
  // andamio + cimbra
  const wd = M.plank; for (let x = 13; x <= 25; x += 3) for (const z of [-4, 4]) box(.3, 9, .3, wd, .04, g, x, 3, z); for (const y of [2.5, 5.5]) for (const z of [-4, 4]) box(13, .25, .4, wd, .04, g, 19, y, z); for (let x = 13; x <= 25; x += 1) box(.9, .14, 8.6, wd, .02, g, x, 5.65, 0);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(5, .4, 6, 16, PI), wd); arc.position.set(19, -1.2, 0); g.add(arc);
  // piedras sueltas, troncos apilados y una grúa de madera de mano
  for (let i = 0; i < 8; i++) box(1.2, .9, .9, M.stone, .1, g, 14 + (i % 4) * 1.4, .45 + Math.floor(i / 4) * .9, 9);
  for (let i = 0; i < 5; i++) { const t = baumstamm(7, .5); t.position.set(-4 + (i % 3) * .2, .5 + Math.floor(i / 3) * 1, 10 + (i % 3) * 1.05); g.add(t); }
  // casas en las dos orillas y árboles
  for (let i = 0; i < 6; i++) { fachwerk(g, -60 + i * 22, -36, 0, { pl: PLASTERS[i % PLASTERS.length], seed: i + 200, nr: 100 + i, w: 13 }); fachwerk(g, -50 + i * 22, 38, PI, { pl: PLASTERS[(i + 3) % PLASTERS.length], seed: i + 220, nr: 120 + i, w: 13 }); }
  for (let i = 0; i < 14; i++) baum(g, -80 + i * 12, 20 + (i % 2) * 3, 1 + r() * .3, i + 700);
  return { g: shade(g), water }; }
// ---------- MAUER + Lager ----------
export function mauer(scene) { const g = G(scene, MAX); const M = getM(); const r = RNG(41); const WZ = -24, WH = 28;
  const st = M.stone.clone(); st.color.setHex(0xb8b0a4);
  plane(g, 600, 500, M.grass, 0, -.02, 0); plane(g, 80, 40, M.dirt, 0, .02, 6);
  // muralla (con almenas) y torres
  box(400, WH, 8, st, .1, g, 0, WH / 2, WZ); for (let x = -198; x <= 198; x += 4) box(2.2, 2.2, 8.4, st, .1, g, x, WH + 1.1, WZ);
  box(400, .5, 9, M.stone, .05, g, 0, WH + .1, WZ); for (const x of [-60, 60, -150, 150]) { const t = cyl(9, 10, WH + 12, st, 16, g, x, (WH + 12) / 2, WZ); const c = new THREE.Mesh(new THREE.ConeGeometry(11, 10, 16), M.roof); c.position.set(x, WH + 17, WZ); g.add(c); }
  // portón cerrado de madera con herrajes
  const gate = G(g, 0, 0, WZ + 4.1); box(14, 16, .8, M.door, .1, gate, 0, 8, 0); for (const y of [3, 8, 13]) box(14.2, .5, .3, mat(0x2a2a2e, { metalness: .7, roughness: .4 }), .05, gate, 0, y, .5); box(17, 19, 1, st, .1, g, 0, 9.5, WZ + 3.6);
  // escalera de mano apoyada en la muralla
  const lad = G(g, 24, 0, WZ + 4.6); lad.rotation.x = -.12; for (const s of [-1, 1]) box(.3, WH + 2, .3, M.plank, .04, lad, s * 1.1, (WH + 2) / 2, 0); for (let y = 1; y < WH + 1; y += 1.2) box(2.2, .18, .2, M.plank, .02, lad, 0, y, 0);
  // campamento: tiendas, hoguera, armero, estandartes
  const tent = (x, z, ry, col) => { const t = G(g, x, 0, z); t.rotation.y = ry; const c = mat(col, { roughness: .9, side: THREE.DoubleSide }); const m = new THREE.Mesh(new THREE.ConeGeometry(5, 6.5, 6, 1, true), c); m.position.y = 3.25; t.add(m); cyl(.12, .12, 7.6, M.plank, 6, t, 0, 3.8, 0); const f = box(1.6, 1, .05, mat(0xc8202a), 0, t, .8, 7.2, 0); return t; };
  [[-30, 10, 0, 0xf0e8d4], [-42, 18, .5, 0xe8d8b8], [-24, 26, 1, 0xf0e8d4], [34, 14, .3, 0xe8d8b8], [44, 24, .8, 0xd8c8a8], [-50, 4, .2, 0xe8d8b8], [52, 4, 1.2, 0xf0e8d4]].forEach(a => tent(...a));
  const FIRE = G(g, -10, 0, 18); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; rock(FIRE, Math.cos(a) * 1.6, .2, Math.sin(a) * 1.6, .45, 0x7a7068, i + 3); } for (let i = 0; i < 4; i++) { const l = cyl(.18, .2, 2.4, M.bark, 6, FIRE, 0, .4, 0); l.rotation.set(1.2, i * .8, 0); }
  // patio de entrenamiento: arena, valla baja, muñecos de paja
  const YARD = G(g, 14, 0, 4); plane(YARD, 30, 22, M.dirt, 0, .04, 0); for (let x = -15; x <= 15; x += 3) { box(.3, 1.6, .3, M.plank, .03, YARD, x, .8, 11); } box(30, .2, .2, M.plank, .02, YARD, 0, 1.3, 11);
  const DUMMIES = []; for (let i = 0; i < 6; i++) { const d = strohpuppe(); d.position.set(-10 + i * 4, 0, -4 + (i % 2) * 5); YARD.add(d); DUMMIES.push(d); }
  const RACK = G(g, 30, 0, -10); box(6, .3, .3, M.plank, .03, RACK, 0, 3, 0); for (const s of [-1, 1]) box(.3, 3.4, .3, M.plank, .03, RACK, s * 3, 1.7, 0); for (let i = 0; i < 5; i++) { const sw = schwert(); sw.position.set(-2.4 + i * 1.2, 1.6, .25); sw.rotation.z = .05; RACK.add(sw); }
  for (const x of [-20, 20]) { cyl(.14, .14, 12, M.plank, 6, g, x, 6, WZ + 6); const b = box(3, 5, .06, mat(0x1e4a5a, { roughness: .8 }), 0, g, x + 1.6, 9.6, WZ + 6); }
  // detrás de la muralla: copas de abetos que asoman
  for (let i = 0; i < 60; i++) tanne(g, -200 + i * 7 + r() * 3, WZ - 18 - r() * 40, 1.6 + r(), i + 800);
  for (let i = 0; i < 10; i++) baum(g, -90 + i * 18, 40 + r() * 6, 1.2, i + 900);
  return { g: shade(g), WZ, WH, gate, lad, FIRE, YARD, DUMMIES, RACK }; }
export function strohpuppe() { const g = new THREE.Group(); const st = new THREE.MeshStandardMaterial({ color: 0xffffff, map: canvasTex(64, 64, (c, w, h) => { const r = RNG(5); c.fillStyle = '#d8b860'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a88a30'; for (let i = 0; i < 120; i++) { const x = r() * w; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (r() - .5) * 6, h); c.stroke(); } }, [1, 2]), roughness: 1 });
  cyl(.18, .18, 5.6, getM().plank, 6, g, 0, 2.8, 0); cyl(1, .9, 2.4, st, 10, g, 0, 3.2, 0); sphere(.85, st, g, 0, 5.1, 0, 10, 8); const a = cyl(.36, .36, 3.6, st, 8, g, 0, 4, 0); a.rotation.z = PI / 2;
  for (const y of [2.3, 4]) cyl(1.02, 1.02, .18, mat(0x8a5a2a), 10, g, 0, y, 0); g.userData.top = g.children[2]; return shade(g); }
// ---------- espada (empuñadura en el origen, hoja hacia +y) ----------
export function schwert(o = {}) { const g = new THREE.Group(); const L = o.len ?? 3.6; const steel = new THREE.MeshStandardMaterial({ color: 0xe8eef4, metalness: 1, roughness: .12, emissive: o.glow ?? 0x000000, emissiveIntensity: .4 });
  const bl = new THREE.Shape(); bl.moveTo(-.12, 0); bl.lineTo(.12, 0); bl.lineTo(.1, L - .35); bl.lineTo(0, L); bl.lineTo(-.1, L - .35); bl.closePath(); const bg = new THREE.ExtrudeGeometry(bl, { depth: .05, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 1 }); bg.translate(0, 0, -.025);
  const b = new THREE.Mesh(bg, steel); b.position.y = .45; g.add(b); g.userData.blade = b;
  box(.8, .14, .3, mat(o.guard ?? 0xc8a040, { metalness: .9, roughness: .25 }), .04, g, 0, .4, 0); cyl(.1, .1, .9, mat(o.grip ?? 0x2a1a12, { roughness: .6 }), 8, g, 0, -.1, 0); sphere(.14, mat(o.guard ?? 0xc8a040, { metalness: .9, roughness: .25 }), g, 0, -.58, 0, 8, 6);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
// ---------- STEINBRUCH (noche) ----------
export function steinbruch(scene) { const g = G(scene, SBX); const M = getM(); const r = RNG(51);
  const grav = M.dirt.clone(); grav.color.setHex(0x9a948a); plane(g, 600, 500, grav, 0, -.02, 0);
  // paredes de roca en herradura (abierta hacia +z) en tres capas
  for (let i = 0; i < 46; i++) { const a = PI * (.08 + i / 45 * .84), R = 62 + r() * 8; const rr = rock(g, Math.cos(a) * R * 1.2, 6 + r() * 6, -Math.sin(a) * R + 8, 12 + r() * 9, [0xc8c0b0, 0xb4ac9e, 0xd8d0c0][i % 3], i + 11); rr.scale.y *= 2.1; }
  for (let i = 0; i < 30; i++) { const a = PI * (.1 + i / 29 * .8), R = 90; const rr = rock(g, Math.cos(a) * R * 1.3, 14, -Math.sin(a) * R, 18, 0xb4ac9e, i + 61); rr.scale.y *= 2.4; }
  // bloques cortados y escombros
  for (let i = 0; i < 26; i++) { const b = box(2 + r() * 3, 1.2 + r() * 2, 2 + r() * 2.5, M.stone, .15, g, (r() - .5) * 90, .8, -30 + r() * 50); b.rotation.y = r() * 3; b.position.y = b.geometry.parameters.height / 2; }
  // hierba alta en manchas y matorrales (de ahí salen los animales)
  const GRASS = [hierba(g, 0, 10, 46, 26, 4200, { seed: 3, h: 1.1, l: .34 }), hierba(g, -36, -22, 16, 12, 1600, { seed: 4, h: 2.4, l: .3 }), hierba(g, 36, -20, 16, 12, 1600, { seed: 6, h: 2.4, l: .3 })];
  const BUSH = []; for (let i = 0; i < 18; i++) { const a = PI * (.1 + i / 17 * .8); BUSH.push(busch(g, Math.cos(a) * 42, -Math.sin(a) * 34 + 6, 1.3 + r() * .6, i + 3)); }
  // el KRAN: torre de celosía oxidada (x = 30, z = -24), pluma hacia -x, gancho con cadena
  const KR = G(g, 30, 0, -24); const rust = new THREE.MeshStandardMaterial({ color: 0xc87a3a, map: RUST, roughness: .7, metalness: .4 }); const KH = 34;
  for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) box(.3, KH, .3, rust, .02, KR, x, KH / 2, z);
  for (let y = 2; y < KH; y += 2.6) { for (const z of [-1.4, 1.4]) { const d = box(.14, 3.9, .14, rust, 0, KR, 0, y, z); d.rotation.z = .8 * ((y / 2.6) % 2 ? 1 : -1); } for (const x of [-1.4, 1.4]) { const d = box(.14, 3.9, .14, rust, 0, KR, x, y, 0); d.rotation.x = .8 * ((y / 2.6) % 2 ? 1 : -1); } }
  box(4, 3, 4, rust, .1, KR, 0, KH + 1.5, 0); box(4.4, .4, 4.4, mat(0x3a3a3e, { metalness: .6 }), .02, KR, 0, KH, 0);
  const JIB = G(KR, 0, KH + 3, 0); for (const z of [-.8, .8]) { box(30, .26, .26, rust, .02, JIB, -12, 0, z); box(30, .26, .26, rust, .02, JIB, -12, 1.6, 0); } for (let x = -26; x < 3; x += 2) { const d = box(.12, 1.9, .12, rust, 0, JIB, x, .8, 0); d.rotation.z = .6; }
  box(8, .3, .3, rust, .02, JIB, 6, 0, 0); box(3, 2.4, 2.4, mat(0x5a5a60, { roughness: .5, metalness: .6 }), .1, JIB, 9, -.6, 0);
  const CH = G(JIB, -22, 0, 0); for (let k = 0; k < 18; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.2, .05, 4, 8), mat(0x5a4a3a, { metalness: .8, roughness: .4 })); l.position.y = -k * .45; l.rotation.y = k % 2 * PI / 2; CH.add(l); }
  const hook = new THREE.Mesh(new THREE.TorusGeometry(.5, .14, 6, 12, PI * 1.4), mat(0x5a4a3a, { metalness: .8 })); hook.position.y = -8.4; CH.add(hook);
  // la guarida: saliente de roca a la izquierda (x = -26, z = -26) con hueco oscuro, paja y hojas dentro
  const DEN = G(g, -26, 0, -26); const ov = rock(DEN, 0, 10, -4, 10, 0xb4ac9e, 99); ov.scale.set(13, 4, 8); rock(DEN, -9, 4, -1, 7, 0xc0b8a8, 98).scale.y *= 1.5; rock(DEN, 9, 4, -1, 7, 0xc0b8a8, 97).scale.y *= 1.5; rock(DEN, 0, 6, -10, 12, 0xa8a090, 96);
  const nest = cyl(4.5, 5, .6, mat(0xb89a50, { roughness: 1 }), 18, DEN, 0, .3, 1.5); const dark = box(14, 7, .3, mat(0x0a0a0e, { roughness: 1 }), 0, DEN, 0, 3.5, -4); dark.userData.noOutline = true; dark.castShadow = false; dark.receiveShadow = false;
  // luna grande con halo (fuera del grupo de sombras)
  const MOON = G(g, -120, 150, -420); const mm = new THREE.Mesh(new THREE.SphereGeometry(22, 32, 20), new THREE.MeshBasicMaterial({ color: 0xf4f0dc, fog: false })); MOON.add(mm); mm.userData.noOutline = true;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c, w, h) => { const q = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); q.addColorStop(0, 'rgba(240,240,220,.7)'); q.addColorStop(.3, 'rgba(180,200,240,.25)'); q.addColorStop(1, 'rgba(120,150,220,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, fog: false }));
  halo.scale.setScalar(150); MOON.add(halo); halo.userData.noOutline = true;
  shade(g); dark.castShadow = false; return { g, KR, JIB, KH, CH, hook, DEN, nest, MOON, GRASS, BUSH, KRX: 30, KRZ: -24 }; }
// ---------- WALD (noche): sendero entre abetos ----------
export function wald(scene) { const g = G(scene, WAX); const M = getM(); const r = RNG(61); plane(g, 500, 500, M.grass, 0, -.02, 0); plane(g, 8, 300, M.dirt, 0, .03, 0);
  for (let i = 0; i < 160; i++) { const s = r() > .5 ? 1 : -1, x = s * (7 + r() * 70), z = 140 - i * 2 + r() * 2; tanne(g, x, z, 1.4 + r() * 1.2, i + 1000); }
  hierba(g, -14, 0, 8, 140, 2600, { seed: 8, h: 1.6 }); hierba(g, 14, 0, 8, 140, 2600, { seed: 9, h: 1.6 });
  for (let i = 0; i < 20; i++) busch(g, (r() > .5 ? 1 : -1) * (6 + r() * 4), 130 - i * 13, .9 + r() * .4, i + 40);
  return { g: shade(g) }; }
