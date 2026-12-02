// HIMMEL — WOLKENAU: pueblo de colores donde está prohibido mirar al cielo. Todas las calles bajo PLANEN (lonas verde oliva
// tensadas entre postes), plaza del mercado con lonas, Hochsitz del HIMMELSWÄCHTER, Bäckerei Herbert, Rathaus, Spielplatz con
// tejado de lona, nuestra casa con jardín abierto. Montañas verdes low-poly alrededor (como un pueblo de los Alpes).
//   GASSE (0,0): calle a lo largo de z (x ∈ ±11), casas a x = ±17,5 de z = -40 a 300; lonas a y ≈ 17 cada 14 m.
//   MARKT (MKX = 1500): plaza 140×140, lonas en cuadrícula a y ≈ 22; Hochsitz (−22, 10); Bäckerei al este; Rathaus al norte.
//   SPIEL (SPX = 3000): parque infantil (columpios, tobogán, arenero) bajo una lona grande.
//   HAUS (HSX = 4500): nuestra casa (frente z = 0 mirando +z), jardín delante (z 0..40) SIN lona; calle con lona detrás del jardín.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, lerp } from './engine.js';
import { FONT } from './props.js';
import { haus, gaslaterne, lichterkette, auto, rathaus, glowM } from './rwelt.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; if (p) p.add(g); return g; };
const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const T = (w, h, f, r = true) => { const t = canvasTex(w, h, f, r); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rep = (t, a, b) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const plane = (w, h, m, p, x, y, z, rx = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.x = rx; p.add(o); return o; };
const tx = (c, s, x, y, size, fill, stroke, lw = 0) => { c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); };
export const MKX = 1500, SPX = 3000, HSX = 4500;

// ---------- texturas ----------
const CANVAS = (base = '#7d8a5a', seed = 3) => T(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = RNG(seed);
  for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${.03 + r() * .04})`; c.fillRect(0, y, w, 1); } for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(255,255,255,${.02 + r() * .03})`; c.fillRect(x, 0, 1, h); }
  for (let i = 0; i < 14; i++) { const g = c.createRadialGradient(r() * w, r() * h, 2, r() * w, r() * h, 40 + r() * 60); g.addColorStop(0, 'rgba(40,40,20,.12)'); g.addColorStop(1, 'rgba(40,40,20,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  c.fillStyle = 'rgba(30,35,20,.35)'; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5); c.fillStyle = 'rgba(220,220,190,.5)'; for (let x = 12; x < w; x += 32) { c.beginPath(); c.arc(x, 8, 3, 0, 7); c.fill(); c.beginPath(); c.arc(x, h - 8, 3, 0, 7); c.fill(); } });
const COBBLE = T(512, 512, (c, w, h) => { c.fillStyle = '#8a7a6a'; c.fillRect(0, 0, w, h); const r = RNG(3);
  for (let y = 0; y < h; y += 20) for (let x = (y / 20) % 2 ? 0 : 13; x < w; x += 26) { const g = 150 + r() * 50 | 0; c.fillStyle = `rgb(${g},${g - 14 | 0},${g - 30 | 0})`; c.beginPath(); c.roundRect(x + 2, y + 2, 22 + r() * 2, 16, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x + 5, y + 4, 11, 3); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + 3, y + 15, 20, 3); } });
const PAVER = T(256, 256, (c, w, h) => { c.fillStyle = '#c8c0b4'; c.fillRect(0, 0, w, h); const r = RNG(5); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const g = 200 + r() * 30 | 0; c.fillStyle = `rgb(${g},${g - 8},${g - 18})`; c.fillRect(x + 1, y + 1, 30, 30); } });
const ASPH = T(512, 512, (c, w, h) => { c.fillStyle = '#4a4a50'; c.fillRect(0, 0, w, h); const r = RNG(23); for (let i = 0; i < 9000; i++) { const g = 60 + r() * 50 | 0; c.fillStyle = `rgba(${g},${g},${g + 4},.5)`; c.fillRect(r() * w, r() * h, 2, 2); } });
const GRASS = T(512, 512, (c, w, h) => { c.fillStyle = '#5c9a3e'; c.fillRect(0, 0, w, h); const r = RNG(19); for (let i = 0; i < 12000; i++) { const g = r(); c.fillStyle = g < .5 ? `rgba(40,90,30,${.2 + r() * .3})` : `rgba(150,200,90,${.15 + r() * .25})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 3 + r() * 5); } });
const WOODT = T(256, 256, (c, w, h) => { const r = RNG(13); for (let x = 0; x < w; x += 32) { const b = 130 + r() * 40 | 0; c.fillStyle = `rgb(${b},${b * .68 | 0},${b * .42 | 0})`; c.fillRect(x, 0, 32, h); for (let k = 0; k < 18; k++) { c.fillStyle = 'rgba(30,15,5,.16)'; c.fillRect(x + r() * 32, r() * h, 1, 20 + r() * 50); } c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x, 0, 2, h); } });
const MM = {};
function M() { if (MM.ok) return MM; MM.ok = 1;
  MM.tarp = [['#7d8a5a', 3], ['#6f7d50', 5], ['#8a9264', 7], ['#76845a', 9]].map(([c, s]) => new THREE.MeshStandardMaterial({ map: rep(CANVAS(c, s), 2, 2), roughness: .92, side: THREE.DoubleSide }));
  MM.pole = mat(0x3a3e3a, { metalness: .55, roughness: .45 }); MM.rope = mat(0xd8ccb0, { roughness: .9 }); MM.wood = new THREE.MeshStandardMaterial({ map: rep(WOODT, 1, 1), roughness: .8 });
  MM.grass = new THREE.MeshStandardMaterial({ map: rep(GRASS, 30, 30), roughness: 1 }); MM.leaf = [0x3f8a34, 0x4c9a3a, 0x5aa844, 0x2f7a30].map(c => mat(c, { roughness: .9 }));
  MM.flower = [0xff6a8a, 0xffd23f, 0xf4f4f4, 0xb48ae8, 0xff8a3a, 0x6ab0ff].map(c => mat(c, { roughness: .7 }));
  return MM; }

// ---------- lona (Plane) ----------
// w × d (x × z), sag (cuánto cuelga en el centro), hole: { x, z, r } agujero rasgado (normalizado -0.5..0.5) → alphaTest
export function plane_(p, x, y, z, w, d, o = {}) { const m = M(); const seg = [Math.max(8, w / 2 | 0), Math.max(6, d / 2 | 0)];
  const geo = new THREE.PlaneGeometry(w, d, seg[0], seg[1]); geo.rotateX(-PI / 2); const pos = geo.attributes.position, sag = o.sag ?? 1.4, r = RNG(o.seed ?? 1);
  for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) / w, v = pos.getZ(i) / d; pos.setY(i, -sag * Math.cos(u * PI) * Math.cos(v * PI) + Math.sin(u * 17 + v * 5) * .08 + Math.sin(v * 13) * .06); }
  geo.computeVertexNormals(); let mt = m.tarp[(o.ci ?? 0) % m.tarp.length];
  if (o.hole) { const ht = T(256, 256, (c, W_, H_) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W_, H_); c.fillStyle = '#000'; const cx = (o.hole.x + .5) * W_, cz = (o.hole.z + .5) * H_, R = o.hole.r * W_; c.beginPath();
      for (let k = 0; k <= 24; k++) { const a = k / 24 * PI * 2, rr = R * (.65 + .5 * Math.abs(Math.sin(k * 2.7))); c.lineTo(cx + Math.cos(a) * rr, cz + Math.sin(a) * rr * .8); } c.fill(); }, false);
    mt = mt.clone(); mt.alphaMap = ht; mt.alphaTest = .5; mt.transparent = false; }
  const me = new THREE.Mesh(geo, mt); me.position.set(x, y, z); me.castShadow = true; me.receiveShadow = true; me.userData.noOutline = true; p.add(me);
  // colgajos rasgados alrededor del agujero
  if (o.hole) { for (let k = 0; k < 7; k++) { const a = k / 7 * PI * 2; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.2), mt.clone()); f.material.alphaMap = null; f.material.alphaTest = 0;
      f.position.set(x + o.hole.x * w + Math.cos(a) * o.hole.r * w * .95, y - sag * .4 - 1.4, z + o.hole.z * d + Math.sin(a) * o.hole.r * w * .75); f.rotation.set(.2, a, (k % 2 - .5) * .4); f.userData.noOutline = true; p.add(f); } }
  return me; }
// fila de postes + lonas sobre una calle a lo largo de z: x ∈ [x0, x1], de z0 a z1, cada `step`; devuelve las lonas
export function lonasCalle(p, x0, x1, z0, z1, y = 17, step = 14, o = {}) { const m = M(); const L = []; let i = 0;
  for (let z = z0; z < z1; z += step, i++) { const zc = z + step / 2; if (o.skip?.(zc)) continue; L.push(plane_(p, (x0 + x1) / 2, y, zc, x1 - x0 + 1.2, step - .7, { ci: i, seed: i + 3, sag: 1.2 + (i % 3) * .3, hole: o.hole?.(zc) }));
    for (const x of [x0, x1]) { cyl(.2, .26, y + .6, m.pole, 8, p, x, (y + .6) / 2, z); sphere(.32, m.pole, p, x, y + .7, z, 8, 6); } }
  for (const x of [x0, x1]) { const rope = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, z1 - z0, 4), m.rope); rope.rotation.x = PI / 2; rope.position.set(x, y + .4, (z0 + z1) / 2); p.add(rope); }
  return L; }
// cuadrícula de lonas (plaza): devuelve [{ me, x, z }] para poder quitarlas/caerlas en la fiesta
export function lonasPlaza(p, cx, cz, nx, nz, s = 22, y = 22) { const m = M(); const out = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = cx + (i - (nx - 1) / 2) * s, z = cz + (j - (nz - 1) / 2) * s; const grp = G(p, x, 0, z);
    const me = plane_(grp, 0, y, 0, s - .8, s - .8, { ci: i + j, seed: i * 7 + j * 3, sag: 1.6 }); out.push({ me, g: grp, x, z }); }
  const P = G(p); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = cx + (i - nx / 2) * s, z = cz + (j - nz / 2) * s; cyl(.22, .3, y + .6, m.pole, 8, P, x, (y + .6) / 2, z); sphere(.34, m.pole, P, x, y + .7, z, 8, 6); }
  out.poles = P; return out; }

// ---------- piezas ----------
export function verbotsschild(p, x, z, ry = 0, s = 1) { const g = G(p, x, 0, z, ry); g.scale.setScalar(s); for (const sx of [-3.2, 3.2]) cyl(.16, .18, 9, mat(0x2a2a2e, { metalness: .5 }), 8, g, sx, 4.5, 0);
  const t = textPlane(8.2, 3.6, 640, 280, (c, w, h) => { c.fillStyle = '#a8222a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4e8d0'; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24); tx(c, 'IN DEN HIMMEL', w / 2, 100, 74, '#f4e8d0'); tx(c, 'SCHAUEN VERBOTEN', w / 2, 190, 64, '#f4e8d0'); }, .25);
  t.position.set(0, 7.4, .15); g.add(t); box(8.6, 4, .2, mat(0x5a1418), .05, g, 0, 7.4, 0); return shade(g); }
export function berge(p, cx, cz, R = 700, n = 18, seed = 3) { const r = RNG(seed); const cols = [0x5a9a4a, 0x4a8a44, 0x6aa850, 0x7a9a6a];
  for (let k = 0; k < n; k++) { const a = k / n * PI * 2 + r() * .2, RR = R + r() * 260, hgt = 160 + r() * 200; const mt = new THREE.Mesh(new THREE.ConeGeometry(150 + r() * 120, hgt, 5 + (k % 3)), mat(cols[k % 4], { roughness: 1, flatShading: true })); mt.position.set(cx + Math.cos(a) * RR, hgt / 2 - 10, cz + Math.sin(a) * RR); mt.rotation.y = r() * 3; p.add(mt);
    if (hgt > 280) { const sn = new THREE.Mesh(new THREE.ConeGeometry(48, 60, 5 + (k % 3)), mat(0xf4f6fa, { roughness: .8, flatShading: true })); sn.position.set(mt.position.x, hgt - 38, mt.position.z); sn.rotation.y = mt.rotation.y; p.add(sn); } } }
export function baum(p, x, z, s = 1, seed = 1) { const m = M(); const r = RNG(seed); const t = G(p, x, 0, z); t.scale.setScalar(s); cyl(.6, .9, 8, mat(0x6a4a2a, { roughness: 1 }), 8, t, 0, 4, 0);
  for (let k = 0; k < 7; k++) { const a = k * 2.3; sphere(2.8 + r() * 1.2, m.leaf[k % 4], t, Math.cos(a) * 2.2, 9 + (k % 3) * 1.4, Math.sin(a) * 2.2, 9, 7); } return t; }
export function blumen(p, cx, cz, rx, rz, n = 60, seed = 4) { const m = M(); const r = RNG(seed); const g = G(p);
  for (let i = 0; i < n; i++) { const x = cx + (r() - .5) * rx, z = cz + (r() - .5) * rz; cyl(.06, .06, 1, m.leaf[0], 4, g, x, .5, z); sphere(.32 + r() * .2, m.flower[i % m.flower.length], g, x, 1.1, z, 7, 5); } return g; }
export function bank(p, x, z, ry = 0) { const m = M(); const b = G(p, x, 0, z, ry); box(6, .3, 1.6, m.wood, .05, b, 0, 1.9, 0); box(6, 1.4, .3, m.wood, .05, b, 0, 2.9, -.7); for (const s of [-1, 1]) box(.3, 1.9, 1.6, mat(0x2a2a2e), .03, b, s * 2.6, .95, 0); return b; }
// Hochsitz del Himmelswächter: silla alta de madera con escalera y cartel
export function hochsitz(p, x, z, ry = 0) { const m = M(); const g = G(p, x, 0, z, ry); const H_ = 7;
  for (const sx of [-1.8, 1.8]) for (const sz of [-1.6, 1.6]) { const l = box(.4, H_, .4, m.wood, .05, g, sx, H_ / 2, sz); l.rotation.z = -sx * .04; }
  for (const y of [2, 4.5]) { box(4, .3, .3, m.wood, .03, g, 0, y, 1.6); box(4, .3, .3, m.wood, .03, g, 0, y, -1.6); }
  for (let k = 0; k < 6; k++) box(3.2, .2, .5, m.wood, .03, g, 0, .8 + k * 1.05, 2.2 + k * .02);
  box(4.4, .4, 4, m.wood, .06, g, 0, H_, 0); box(4.4, 3.6, .4, m.wood, .06, g, 0, H_ + 1.8, -1.8); for (const s of [-1, 1]) box(.4, 1.6, 3.6, m.wood, .05, g, s * 2, H_ + 1, 0);
  const sg = textPlane(6.6, 1.8, 560, 152, (c, w, h) => { c.fillStyle = '#1e3a6a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); tx(c, 'HIMMELSWÄCHTER', w / 2, h / 2 + 4, 62, '#ffffff'); }, .3);
  sg.position.set(0, 3.2, 2.45); g.add(sg); box(6.8, 2, .15, mat(0x0e1e3a), .04, g, 0, 3.2, 2.35); g.userData.seat = new THREE.Vector3(0, H_ + .2, 0); return shade(g); }
// carro de la fiesta: mesa con comida
export function festtisch(p, x, z, ry = 0, seed = 1) { const g = G(p, x, 0, z, ry); const r = RNG(seed); box(10, .4, 3.4, mat(0xf4f0e8), .05, g, 0, 3.4, 0); box(10.4, .1, 3.8, mat(0xd8323a, { roughness: .9 }), .02, g, 0, 3.62, 0);
  for (const sx of [-4.4, 4.4]) for (const sz of [-1.3, 1.3]) cyl(.15, .15, 3.4, mat(0x6a4a2a), 6, g, sx, 1.7, sz);
  for (let k = 0; k < 6; k++) { const px = -4 + k * 1.6; cyl(.7, .6, .2, mat(0xffffff, { roughness: .3 }), 14, g, px, 3.75, 0); const food = [0xd8a040, 0xb85a2a, 0xf4d0a0, 0x7aba4a, 0xe8c070, 0x9a4a2a][k];
    if (k % 3 === 0) { cyl(.9, .9, .9, mat(0xffe0e8), 16, g, px, 4.3, 0); cyl(.95, .95, .15, mat(0xff8aa8), 16, g, px, 4.8, 0); } else sphere(.45, mat(food, { roughness: .7 }), g, px + (r() - .5) * .2, 4.05, 0, 9, 7).scale.y = .6; }
  for (let k = 0; k < 4; k++) cyl(.22, .18, .7, mat([0xf4f4f4, 0x6ab0ff, 0xffd23f, 0xff6a8a][k], { roughness: .3 }), 8, g, -3 + k * 2, 3.95, 1.1);
  for (const s of [-1, 1]) { box(9, .3, 1.2, mat(0x8a5a2a), .04, g, 0, 2.1, s * 2.6); for (const sx of [-4, 4]) box(.25, 2.1, .25, mat(0x6a4a2a), 0, g, sx, 1.05, s * 2.6); } return shade(g); }
export function ballon(p, x, y, z, col) { const g = G(p, x, 0, z); const b = sphere(1.1, mat(col, { roughness: .25, metalness: .05 }), g, 0, y, 0, 14, 12); b.scale.y = 1.2; const str = cyl(.02, .02, y - 1, mat(0xf4f4f4), 3, g, 0, (y - 1) / 2, 0); str.castShadow = false; return g; }
export function buehne(p, x, z, ry = 0) { const g = G(p, x, 0, z, ry); box(26, 2.4, 12, mat(0x7a4a2a, { map: rep(WOODT, 4, 2) }), .1, g, 0, 1.2, 0); for (let k = 0; k < 3; k++) box(6, .5, 1.6, mat(0x5a3a1a), .05, g, 0, .25 + k * .8, 6.8 + k * .0 - k * .8);
  const ban = textPlane(24, 4.4, 1100, 200, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a1a6a'); gr.addColorStop(1, '#1a0e3a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
    for (let i = 0; i < 30; i++) { c.fillStyle = '#fff6c0'; c.beginPath(); c.arc((i * 137) % w, (i * 71) % h, 3, 0, 7); c.fill(); } tx(c, 'NACHT DES HIMMELS', w / 2, h / 2 + 6, 120, '#ffd23f', '#1a0e3a', 10); }, .5);
  ban.position.set(0, 14, -5.5); g.add(ban); for (const s of [-1, 1]) cyl(.3, .3, 15, mat(0x2a2a2e), 8, g, s * 12.4, 7.5, -5.6);
  const mic = G(g, 0, 2.4, 1); cyl(.08, .1, 4.4, mat(0x1a1a1e, { metalness: .6 }), 6, mic, 0, 2.2, 0); sphere(.32, mat(0x2a2a2e, { metalness: .5 }), mic, 0, 4.5, .2, 10, 8);
  for (const s of [-1, 1]) { box(2.4, 4, 2.2, mat(0x15151a), .15, g, s * 10, 4.4, 1); cyl(.7, .7, .1, mat(0x3a3a40), 16, g, s * 10, 5, 2.12).rotation.x = PI / 2; }
  g.userData.mic = mic; return shade(g); }

// ---------- la GASSE (calle principal bajo lonas) ----------
export function gasse(scene) { const g = G(scene); const m = M(); const r = RNG(31);
  plane(3000, 3000, m.grass, g, 0, -.05, 0, -PI / 2);
  plane(22, 380, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 3, 52), roughness: .75, color: 0xffffff }), g, 0, .03, 130, -PI / 2);
  for (const s of [-1, 1]) { plane(7, 380, new THREE.MeshStandardMaterial({ map: rep(PAVER, 2, 100), roughness: .8 }), g, s * 14.5, .32, 130, -PI / 2); box(.6, .34, 380, mat(0xb8b0a4), .03, g, s * 11.3, .17, 130); }
  const HOUSES = []; let ci = 0, nr = 1;
  for (const side of [-1, 1]) { let z = -55; while (z < 310) { const w = 12 + (ci * 7) % 6, zc = z + w / 2;
      const shop = side > 0 && Math.abs(zc - 60) < 8 ? { name: 'METZGEREI', bg: '#7a1a1a', fg: '#fff2e0', aw: '#b8242a' } : side < 0 && Math.abs(zc - 130) < 8 ? { name: 'BLUMEN LIESEL', bg: '#2a5a3a', fg: '#f4ffe8', aw: '#4a9a5a' } : side > 0 && Math.abs(zc - 190) < 8 ? { name: 'EIS CAFÉ', bg: '#e86a8a', fg: '#fff', aw: '#f4a0b8' } : null;
      const h = haus(g, side * 17.5, zc, side < 0 ? PI / 2 : -PI / 2, { w, fl: 3 + (ci % 3 === 0) - (ci % 5 === 2), ci, seed: ci * 17 + 3, nr: nr++, shop, balcony: ci % 4 === 1, litP: .12 }); HOUSES.push(h); z = zc + w / 2 + .3; ci++; } }
  const LONAS = lonasCalle(g, -11, 11, -60, 300, 17, 14);
  const LAMPS = []; for (let z = -40; z < 300; z += 28) for (const s of [-1, 1]) LAMPS.push(gaslaterne(g, s * 12.6, z + (s > 0 ? 14 : 0), 10));
  for (let z = -30; z < 300; z += 42) lichterkette(g, new THREE.Vector3(-12, 14, z), new THREE.Vector3(12, 14, z + 6), 1.6, 18);
  const SCHILD = verbotsschild(g, 9, 18, -.25);
  for (const [z, s] of [[40, 1], [110, -1], [170, 1], [240, -1]]) bank(g, s * 13.4, z, s > 0 ? -PI / 2 : PI / 2);
  for (const z of [20, 88, 150, 214, 270]) { const t = G(g, (z % 2 ? -1 : 1) * 13.2, 0, z); cyl(1, .9, 1.6, mat(0x8a8a90), 10, t, 0, .8, 0); sphere(1.6, m.leaf[z % 4], t, 0, 2.4, 0, 9, 7); }
  const CARS = [[0x2a5ab8, -8.2, 70, 0], [0xf2f2f4, 8.2, 136, PI], [0xd8a020, -8.2, 220, 0]].map(([c, x, z, ry]) => { const a = auto(g, c); a.position.set(x, 0, z); a.rotation.y = ry; return a; });
  berge(g, 0, 130, 760, 20, 5);
  for (let k = 0; k < 40; k++) baum(g, (k % 2 ? -1 : 1) * (60 + (k * 37) % 120), -80 + k * 11, 1 + (k % 3) * .2, k);
  shade(g); for (const l of LONAS) { l.receiveShadow = true; }
  return { g, HOUSES, LONAS, LAMPS, SCHILD, CARS }; }

// ---------- MARKTPLATZ ----------
export function markt(scene) { const g = G(scene, MKX); const m = M(); const r = RNG(41);
  plane(3000, 3000, m.grass, g, 0, -.05, 0, -PI / 2);
  plane(150, 150, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 16, 16), roughness: .75 }), g, 0, .02, 0, -PI / 2);
  // anillo de adoquín claro (dibujo de la plaza)
  for (const R_ of [14, 30]) { const ring = new THREE.Mesh(new THREE.RingGeometry(R_, R_ + 1.2, 64), mat(0xe8dcc8, { roughness: .8 })); ring.rotation.x = -PI / 2; ring.position.y = .05; g.add(ring); }
  const HOUSES = []; let ci = 3, nr = 20; const SHOPS = {};
  { let z = 70; while (z > -70) { const w = 12 + (ci * 7) % 6, zc = z - w / 2; const shop = Math.abs(zc - 10) < 7 ? { name: 'SCHUHE MÜLLER', bg: '#24384e', aw: '#3a5a8a' } : null; HOUSES.push(haus(g, -75, zc, PI / 2, { w, fl: 3 + (ci % 3 === 0), ci, seed: ci * 17 + 3, nr: nr++, shop, litP: .12 })); z -= w + .3; ci++; } }
  { let z = -70; while (z < 70) { const w = 12 + (ci * 5) % 6, zc = z + w / 2; const shop = Math.abs(zc - 14) < 7 ? { name: 'BÄCKEREI HERBERT', bg: '#5a3a1a', fg: '#ffe0a0', aw: '#d89a4a' } : Math.abs(zc + 30) < 7 ? { name: 'APOTHEKE', bg: '#1a5a3a', fg: '#e8fff0', aw: '#2a8a5a' } : null;
      const h = haus(g, 75, zc, -PI / 2, { w, fl: 3 + (ci % 3 === 0), ci, seed: ci * 13 + 5, nr: nr++, shop, balcony: ci % 4 === 2, litP: .12 }); if (shop?.name.startsWith('BÄCK')) SHOPS.baecker = h; HOUSES.push(h); z += w + .3; ci++; } }
  for (const s of [-1, 1]) { let x = s * 4; while (Math.abs(x) < 76) { const w = 12 + (ci * 5) % 6, xc = x + s * w / 2; HOUSES.push(haus(g, xc, 75, PI, { w, fl: 3 + (ci % 2), ci, seed: ci * 11 + 1, nr: nr++, litP: .12 })); x += s * (w + .3); ci++; } }
  const RH = rathaus(g, 0, -86);
  const LONAS = lonasPlaza(g, 0, 0, 6, 6, 23, 22);
  const SITZ = hochsitz(g, -22, 8, .35);
  const LAMPS = []; for (const [x, z] of [[-34, -34], [34, -34], [-34, 34], [34, 34], [0, 40], [-50, 0], [50, 0]]) LAMPS.push(gaslaterne(g, x, z, 12));
  for (const [x, z, ry] of [[-30, 20, PI / 2], [30, -10, -PI / 2], [10, 44, PI]]) bank(g, x, z, ry);
  const TREES = [[-48, -48], [48, -48], [-48, 48], [48, 48]].map(([x, z], i) => baum(g, x, z, 1.05, i + 3));
  berge(g, 0, 0, 720, 20, 9);
  // la fiesta (se enciende con FEST.visible)
  const FEST = G(g); const BUEHNE = buehne(FEST, 0, -52); const TISCHE = []; for (let i = 0; i < 6; i++) TISCHE.push(festtisch(FEST, (i % 3 - 1) * 26, 28 + Math.floor(i / 3) * 14, 0, i));
  for (let k = 0; k < 4; k++) lichterkette(FEST, new THREE.Vector3(-70, 16, -40 + k * 26), new THREE.Vector3(70, 16, -34 + k * 26), 3, 40);
  const BALL = []; for (let k = 0; k < 14; k++) BALL.push(ballon(FEST, -40 + (k * 37) % 80, 7 + (k % 3), -44 + (k * 23) % 30, [0xff4a6a, 0xffd23f, 0x4ab0ff, 0x8ad84a, 0xb48ae8][k % 5]));
  FEST.visible = false; shade(g); shade(FEST);
  return { g, HOUSES, SHOPS, RH, LONAS, SITZ, LAMPS, TREES, FEST, BUEHNE, TISCHE, BALL }; }

// ---------- SPIELPLATZ (con tejado) ----------
export function spielplatz(scene) { const g = G(scene, SPX); const m = M();
  plane(3000, 3000, m.grass, g, 0, -.05, 0, -PI / 2); const sand = new THREE.Mesh(new THREE.CircleGeometry(9, 28), mat(0xe8d49a, { roughness: 1 })); sand.rotation.x = -PI / 2; sand.position.set(12, .06, 4); g.add(sand);
  box(19, .8, .8, m.wood, .05, g, 12, .4, -5); box(19, .8, .8, m.wood, .05, g, 12, .4, 13); box(.8, .8, 18, m.wood, .05, g, 2.6, .4, 4); box(.8, .8, 18, m.wood, .05, g, 21.4, .4, 4);
  const SCH = G(g, -12, 0, -2); const red = mat(0xd8323a, { metalness: .3, roughness: .4 }); for (const s of [-1, 1]) { const a = box(.4, 10, .4, red, .05, SCH, s * 7, 5, -1.6); a.rotation.x = .15; const b = box(.4, 10, .4, red, .05, SCH, s * 7, 5, 1.6); b.rotation.x = -.15; } box(14.6, .4, .4, red, .05, SCH, 0, 9.8, 0);
  const SWINGS = []; for (const sx of [-3.2, 3.2]) { const sw = G(SCH, sx, 9.6, 0); for (const s of [-.8, .8]) cyl(.04, .04, 6.6, m.rope, 4, sw, s, -3.3, 0); box(2, .25, .9, mat(0x2a2a30), .05, sw, 0, -6.6, 0); SWINGS.push(sw); }
  const RUT = G(g, 10, 0, -16, -.4); box(3, 7, 3, mat(0x3a8ad8), .1, RUT, 0, 3.5, -4); for (let k = 0; k < 6; k++) box(2.4, .2, .5, mat(0xffd23f), .03, RUT, 0, .8 + k * 1.1, -2.2);
  const sl = box(2.4, .3, 11, mat(0xffd23f, { roughness: .3 }), .1, RUT, 0, 3.6, -9.2); sl.rotation.x = .62; for (const s of [-1, 1]) { const w = box(.2, .8, 11, mat(0xffd23f), .05, RUT, s * 1.2, 3.9, -9.2); w.rotation.x = .62; }
  const DACH = plane_(g, 0, 16, 0, 64, 52, { ci: 1, seed: 11, sag: 2 }); for (const x of [-32, 0, 32]) for (const z of [-26, 26]) cyl(.25, .3, 16.6, m.pole, 8, g, x, 8.3, z);
  blumen(g, -2, 20, 40, 6, 70, 5); for (const [x, z] of [[-30, 30], [30, 30], [-34, -20]]) baum(g, x, z, 1, x);
  box(80, 3, .4, mat(0xf4f0e8), .05, g, 0, 1.5, -40); for (let k = -40; k <= 40; k += 2) box(.4, 3.6, .4, mat(0xf4f0e8), .03, g, k, 1.8, -40);
  for (let k = 0; k < 8; k++) { const h = haus(g, -100 + k * 15, -70, 0, { w: 13, fl: 2 + (k % 2), ci: k + 5, seed: k * 9 + 2, litP: .1 }); }
  berge(g, 0, 0, 700, 18, 13); bank(g, -24, 12, PI / 2);
  shade(g); return { g, SWINGS, SCH, RUT, DACH }; }

// ---------- nuestra casa con jardín ----------
export function unserHaus(scene) { const g = G(scene, HSX); const m = M();
  plane(3000, 3000, m.grass, g, 0, -.05, 0, -PI / 2);
  const H = haus(g, 0, 0, 0, { w: 16, fl: 2, ci: 4, seed: 77, nr: 12, style: 'eave', doorX: 0, litP: .6 });
  for (const [x, ci] of [[-30, 2], [30, 7], [-60, 9], [60, 1]]) haus(g, x, -2, 0, { w: 15, fl: 2 + (ci % 2), ci, seed: ci * 5 + 1, litP: .4 });
  // jardín: camino de losas, césped, flores, valla blanca con puerta, columpio de neumático no; bancos
  for (let k = 0; k < 9; k++) { const st = box(2.6, .2, 1.8, mat(0xd8d0c4, { roughness: .9 }), .2, g, (k % 2 - .5) * .6, .1, 4 + k * 3.6); st.receiveShadow = true; }
  const VALLA = G(g, 0, 0, 36); const wf = mat(0xf8f6f0, { roughness: .6 }); for (let x = -26; x <= 26; x += 1.6) { if (Math.abs(x) < 2.4) continue; box(.5, 3, .3, wf, .05, VALLA, x, 1.5, 0); } for (const y of [1, 2.4]) { box(23.6, .3, .2, wf, .02, VALLA, -14.2, y, 0); box(23.6, .3, .2, wf, .02, VALLA, 14.2, y, 0); }
  for (const s of [-1, 1]) blumen(g, s * 12, 20, 14, 22, 80, s > 0 ? 6 : 7);
  const BEET = G(g); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) sphere(1.4, m.leaf[k % 4], BEET, s * 6.4, 1, 1.6 + k * 2.4, 9, 7);
  bank(g, -10, 10, PI / 2); baum(g, 18, 10, 1.1, 4); baum(g, -20, 26, .9, 8);
  // la calle detrás de la valla (a lo largo de x, z = 48) con lonas encima
  plane(300, 22, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 40, 3), roughness: .75 }), g, 0, .03, 48, -PI / 2);
  const LONAS = lonasCalle(G(g, 0, 0, 48, PI / 2), -11, 11, -150, 150, 17, 14);
  berge(g, 0, 0, 720, 20, 17);
  shade(g); return { g, H, VALLA, LONAS }; }

// ---------- dibujos ----------
export function mondBild() { return textPlane(4.4, 3.4, 440, 340, (c, w, h) => { c.fillStyle = '#16205a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = '#ffe27a'; const x = (i * 97) % w, y = (i * 53) % h; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2, rr = k % 2 ? 4 : 10; c.lineTo(x + Math.sin(a) * rr, y - Math.cos(a) * rr); } c.fill(); }
  c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(w / 2, h / 2 - 10, 100, 0, 7); c.fill(); c.strokeStyle = '#c8a028'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#e8c848'; for (const [x, y, r_] of [[-30, -30, 18], [36, 10, 14], [-10, 40, 10]]) { c.beginPath(); c.arc(w / 2 + x, h / 2 - 10 + y, r_, 0, 7); c.fill(); }
  c.fillStyle = '#3a2a10'; c.beginPath(); c.arc(w / 2 - 28, h / 2 - 22, 8, 0, 7); c.arc(w / 2 + 28, h / 2 - 22, 8, 0, 7); c.fill(); c.strokeStyle = '#3a2a10'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h / 2 - 4, 30, .2, PI - .2); c.stroke();
  tx(c, 'DER MOND (für Lotte)', w / 2, h - 28, 34, '#ffffff'); }, .15); }
export function grauBild(seed = 1) { return textPlane(3.2, 2.4, 320, 240, (c, w, h) => { const r = RNG(seed); c.fillStyle = '#f8f6f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a8a90'; for (let i = 0; i < 400; i++) c.fillRect(r() * w, r() * h * .5, 6, 3);
  c.fillStyle = '#5cb84a'; c.fillRect(0, h * .62, w, h * .38); c.fillStyle = '#e8743a'; c.fillRect(40, h * .4, 70, 60); c.fillStyle = '#c8302a'; c.beginPath(); c.moveTo(30, h * .4); c.lineTo(75, h * .22); c.lineTo(120, h * .4); c.fill();
  c.strokeStyle = '#222'; c.lineWidth = 3; for (const x of [190, 240]) { c.beginPath(); c.arc(x, h * .5, 10, 0, 7); c.moveTo(x, h * .55); c.lineTo(x, h * .75); c.moveTo(x - 14, h * .62); c.lineTo(x + 14, h * .62); c.moveTo(x, h * .75); c.lineTo(x - 10, h * .9); c.moveTo(x, h * .75); c.lineTo(x + 10, h * .9); c.stroke(); }
  tx(c, 'DER HIMMEL', w / 2, 30, 30, '#333'); }, .1); }
