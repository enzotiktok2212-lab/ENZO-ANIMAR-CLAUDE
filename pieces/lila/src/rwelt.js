// LILA (rojo) — GRAUWALD: pueblo nuevo de noche. Casas hanseáticas altas de gablete escalonado (Treppengiebel) y de alero con buhardillas,
// enlucido en tonos pastel apagados (crema, salvia, azul niebla, gris lavanda, ocre, blanco), tejados de PIZARRA, contraventanas verde/azul,
// jardineras con flores blancas, azules y amarillas (en Grauwald no hay nada rojo), farolas de gas, guirnaldas de luces, adoquín mojado.
// MARKTPLATZ (0,0): el Brunnen en el centro, Rathaus con torre del reloj al norte (z = -84), Kirche con Kirchturm al nordeste,
// Bäckerei (este, con la Regentonne) y Friseursalon (oeste). HAUPTSTRASSE sale hacia +z (x ∈ ±11, z 70..470) con casas a ambos lados;
// MI CASA en el lado oeste (z = 262), con mi cuarto en la planta baja (ventana a la calle). STADTRAND en z ≈ 470.
// Interiores en X lejanas: mi cuarto (con Kleiderschrank), salón de peluquería, despacho del Rathaus, pozo por dentro.
// GRIETAS: crackify() parchea los materiales del pueblo: venas rojas que brillan (voronoi 3D) dentro de un radio, y tinte rojo.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, lerp } from './engine.js';
import { FONT } from './props.js';
import { bake } from './ebwelt.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; if (p) p.add(g); return g; };
const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
const T = (w, h, f, r = true) => { const t = canvasTex(w, h, f, r); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rep = (t, a, b) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const plane = (w, h, m, p, x, y, z, rx = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.x = rx; p.add(o); return o; };
const tx = (c, s, x, y, size, fill, stroke, lw = 0, font = FONT) => { c.font = `700 ${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); };

// ---------- texturas ----------
const plaster = (base, seed = 1) => T(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = RNG(seed);
  for (let i = 0; i < 2600; i++) { const a = r(); c.fillStyle = a < .5 ? `rgba(0,0,0,${.02 + r() * .05})` : `rgba(255,255,255,${.03 + r() * .06})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  for (let i = 0; i < 6; i++) { const x = r() * w, g = c.createLinearGradient(x, 0, x, h); g.addColorStop(0, 'rgba(40,40,50,0)'); g.addColorStop(1, 'rgba(40,40,50,.09)'); c.fillStyle = g; c.fillRect(x, h * .4, 8 + r() * 18, h * .6); } });
const SLATE = T(256, 256, (c, w, h) => { c.fillStyle = '#2e3440'; c.fillRect(0, 0, w, h); const r = RNG(5);
  for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? -10 : 0; x < w; x += 20) { const g = 52 + r() * 26 | 0; c.fillStyle = `rgb(${g - 6},${g},${g + 12})`; c.beginPath(); c.roundRect(x + 1, y + 1, 18, 15, [0, 0, 6, 6]); c.fill(); c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(x + 3, y + 2, 12, 2); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 1, y + 14, 18, 2); } });
const COBBLE = T(512, 512, (c, w, h) => { c.fillStyle = '#3e3c40'; c.fillRect(0, 0, w, h); const r = RNG(3);
  for (let y = 0; y < h; y += 20) for (let x = (y / 20) % 2 ? 0 : 13; x < w; x += 26) { const g = 92 + r() * 46 | 0, b = r() * 14; c.fillStyle = `rgb(${g},${g - 4 + b * .2},${g + b})`; c.beginPath(); c.roundRect(x + 2, y + 2, 22 + r() * 2, 16, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x + 5, y + 4, 11, 3); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x + 3, y + 15, 20, 3); }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(20,24,34,.25)'; c.beginPath(); c.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 20, r() * 3, 0, 7); c.fill(); } });
const FLAG = T(256, 256, (c, w, h) => { c.fillStyle = '#7a7c84'; c.fillRect(0, 0, w, h); const r = RNG(9); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { const g = 120 + r() * 30 | 0; c.fillStyle = `rgb(${g},${g},${g + 6})`; c.fillRect(x + 2, y + 2, 60, 60); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x + 2, y + 56, 60, 6); } });
const STONE = T(256, 256, (c, w, h) => { c.fillStyle = '#5a5a60'; c.fillRect(0, 0, w, h); const r = RNG(11); for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 ? -24 : 0; x < w; x += 48) { const g = 110 + r() * 40 | 0; c.fillStyle = `rgb(${g},${g - 2},${g - 8})`; c.beginPath(); c.roundRect(x + 2, y + 2, 44, 28, 5); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 2, y + 25, 44, 5); c.fillStyle = 'rgba(70,110,60,.25)'; if (r() < .3) c.fillRect(x + 4, y + 20, 20 * r(), 8); } });
const WOODT = T(256, 256, (c, w, h) => { const r = RNG(13); for (let x = 0; x < w; x += 32) { const b = 90 + r() * 30 | 0; c.fillStyle = `rgb(${b},${b * .66 | 0},${b * .42 | 0})`; c.fillRect(x, 0, 32, h); for (let k = 0; k < 18; k++) { c.fillStyle = 'rgba(30,15,5,.18)'; c.fillRect(x + r() * 32, r() * h, 1, 20 + r() * 50); } c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, 0, 2, h); } });
const PLANK = T(256, 256, (c, w, h) => { const r = RNG(17); for (let y = 0; y < h; y += 32) { const b = 150 + r() * 30 | 0; c.fillStyle = `rgb(${b},${b * .7 | 0},${b * .45 | 0})`; c.fillRect(0, y, w, 32); for (let k = 0; k < 30; k++) { c.fillStyle = 'rgba(60,30,10,.15)'; c.fillRect(r() * w, y + r() * 32, 30 + r() * 60, 1); } c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, y, w, 2); c.fillRect((r() * w) | 0, y, 2, 32); } });
const curtainT = (col, lit) => T(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h * .45, 4, w / 2, h / 2, w * .7); g.addColorStop(0, lit ? '#ffe6a8' : '#2a3450'); g.addColorStop(1, lit ? '#e8a050' : '#141a2a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (lit) { c.fillStyle = 'rgba(120,70,30,.35)'; c.fillRect(w * .2, h * .55, w * .6, h * .45); c.fillStyle = 'rgba(80,50,20,.4)'; c.fillRect(w * .62, h * .3, w * .1, h * .3); }
  c.fillStyle = col; for (let i = 0; i < 6; i++) { c.globalAlpha = .9; c.fillRect(i < 3 ? i * 8 : w - 24 + (i - 3) * 8, 0, 7, h); } c.globalAlpha = 1; c.fillRect(0, 0, w, 10); }, false);

// materiales compartidos (para que bake una casas enteras)
const M = {};
const PCOLS = ['#e8dcc0', '#b8c8b0', '#a8bccc', '#c4bccc', '#d8c08a', '#eeeae2', '#9fb4a8', '#c8d0d8', '#d8ccb4', '#b4b0c4'];
const SHUT = [0x2a4a3a, 0x24384e, 0x3a4a5a, 0x2a3a2a, 0x4a4a5a, 0x1e3a4a];
function mats() { if (M.ok) return M; M.ok = 1;
  M.pl = PCOLS.map((c, i) => new THREE.MeshStandardMaterial({ map: rep(plaster(c, i + 1), 2, 2), roughness: .92 }));
  M.trim = mat(0xf2efe6, { roughness: .7 }); M.trimD = mat(0xd8d2c2, { roughness: .75 }); M.stone = new THREE.MeshStandardMaterial({ map: rep(STONE, 3, 1), roughness: .9 });
  M.slate = new THREE.MeshStandardMaterial({ map: rep(SLATE, 3, 3), roughness: .55, metalness: .1, color: 0xb8c0d0 });
  M.shut = SHUT.map(c => mat(c, { roughness: .6 })); M.iron = mat(0x1a1c22, { metalness: .6, roughness: .45 }); M.copper = mat(0x4a9a84, { roughness: .5, metalness: .3 });
  M.glassD = new THREE.MeshStandardMaterial({ color: 0x1a2438, roughness: .08, metalness: .6, emissive: 0x0a1020, emissiveIntensity: .5 });
  M.lit = [['#3a5a7a', 1], ['#6a6a3a', 1], ['#4a3a6a', 1], ['#2a5a4a', 1]].map(([c]) => new THREE.MeshStandardMaterial({ map: curtainT(c, true), emissive: 0xffffff, emissiveMap: curtainT(c, true), emissiveIntensity: 1.25, roughness: .3 }));
  M.dark = [new THREE.MeshStandardMaterial({ map: curtainT('#2a3a5a', false), roughness: .15, metalness: .4 })];
  M.flower = [0xf4f4f4, 0x6a8ae8, 0xffd23f, 0xb48ae8, 0x8ad8f0].map(c => mat(c, { roughness: .7 })); M.leaf = mat(0x2f6a34, { roughness: .9 }); M.leaf2 = mat(0x3f7a3a, { roughness: .9 });
  M.wood = new THREE.MeshStandardMaterial({ map: rep(WOODT, 1, 1), roughness: .8 }); M.lampG = glowM(0xffc878, 2.4); M.bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd890).multiplyScalar(2.2), toneMapped: false });
  M.doors = [0x2a4a3a, 0x24384e, 0x5a4a2a, 0x2a2a3a, 0x3a5a6a, 0x4a3a5a].map(c => mat(c, { roughness: .45 })); M.brass = mat(0xd9a531, { metalness: .85, roughness: .25 });
  return M; }

// ---------- piezas ----------
function windowW(g, x, y, z, w = 2.2, h = 3.4, o = {}) { const m = mats(); const glassM = o.glass ?? (o.lit ? m.lit[o.li % m.lit.length] : m.glassD);
  plane(w, h, glassM, g, x, y, z + .02); box(w + .5, .35, .35, m.trim, .04, g, x, y + h / 2 + .1, z + .12); box(w + .8, .3, .9, m.trim, .05, g, x, y - h / 2 - .12, z + .35);
  for (const s of [-1, 1]) box(.28, h, .3, m.trim, .03, g, x + s * (w / 2 + .1), y, z + .12); box(.16, h, .14, m.trim, .02, g, x, y, z + .1); box(w, .14, .14, m.trim, .02, g, x, y + h * .18, z + .1);
  if (o.shut != null) for (const s of [-1, 1]) { const sh = box(w * .55, h, .16, m.shut[o.shut], .04, g, x + s * (w * .5 + .55 + w * .27 * .0), y, z + .4); sh.position.x = x + s * (w / 2 + .35 + w * .27); for (let k = 0; k < 6; k++) box(w * .45, .06, .05, m.trimD, 0, g, sh.position.x, y - h / 2 + .35 + k * h / 6.2, z + .5); }
  if (o.box) { box(w + .6, .7, .9, m.wood, .08, g, x, y - h / 2 - .55, z + .7); const r = RNG((x * 13 + y * 7 + z) | 0); for (let k = 0; k < 6; k++) { sphere(.42, k % 2 ? m.leaf : m.leaf2, g, x - w / 2 + .1 + k * (w / 5), y - h / 2 - .05, z + .75, 7, 5); sphere(.22, m.flower[(o.fc + k) % m.flower.length], g, x - w / 2 + .3 + k * (w / 5.4), y - h / 2 + .25 + r() * .2, z + .95, 6, 4); } } }
function doorW(g, x, z, o = {}) { const m = mats(); const d = box(3, 5.6, .3, m.doors[o.dc ?? 0], .06, g, x, 3.1, z + .05); for (const yy of [1.8, 4.2]) box(2.3, 1.7, .08, m.trimD, .03, g, x, yy, z + .25);
  box(3.8, .4, .5, m.trim, .05, g, x, 6.2, z + .2); for (const s of [-1, 1]) box(.4, 6.2, .5, m.trim, .05, g, x + s * 1.75, 3.1, z + .2);
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, .2, 16, 1, false, -PI / 2, PI), m.lit[(o.dc ?? 0) % 4]); arch.rotation.x = PI / 2; arch.position.set(x, 6.4, z + .05); g.add(arch);
  sphere(.16, m.brass, g, x + 1, 3, z + .35, 8, 6); box(4.4, .3, 1.6, m.stone, .05, g, x, .15, z + .8); box(4, .3, 1, m.stone, .05, g, x, .45, z + .5);
  if (o.lamp !== false) { const L = G(g, x + 2.6, 6.6, z + .6); box(.12, .12, .9, m.iron, .02, L, 0, 0, -.2); box(.8, 1.1, .8, m.lampG, .1, L, 0, -.5, .3); const cp = new THREE.Mesh(new THREE.ConeGeometry(.7, .5, 4), m.iron); cp.position.set(0, .2, .3); cp.rotation.y = PI / 4; L.add(cp); }
  return d; }

// casa: frente en z = 0 mirando +z; ancho w, plantas fl; estilos: 'step' (gablete escalonado), 'eave' (alero con buhardillas)
export function haus(parent, x, z, ry, o = {}) { const m = mats(); const g = G(parent, x, 0, z, ry); const r = RNG(o.seed ?? 7);
  const w = o.w ?? 14, fl = o.fl ?? 3, D = 16, H0 = 8, FH = 6.4, H = H0 + FH * (fl - 1), pm = m.pl[(o.ci ?? 0) % m.pl.length];
  box(w, H, D, pm, 0, g, 0, H / 2, -D / 2); box(w + .4, 1.3, D + .3, m.stone, .05, g, 0, .65, -D / 2 + .1);
  for (let f = 1; f < fl; f++) box(w + .5, .4, .7, m.trim, .05, g, 0, H0 + FH * (f - 1) - .3, .25);
  box(w + .8, .7, 1.2, m.trim, .08, g, 0, H + .1, .3); for (const s of [-1, 1]) box(.7, H - 1.3, .45, m.trimD, .03, g, s * (w / 2 - .35), H / 2 + .6, .15);
  // planta baja: tienda o puerta + ventanas
  const shut = o.shut ?? (r() * SHUT.length | 0), lit = (k) => r() < (o.litP ?? .55), li = (o.ci ?? 0) % 4;
  if (o.shop) { const sw = w - 6; plane(sw, 4.6, m.lit[(li + 1) % 4], g, -1.6, 3.3, .03); box(sw + .4, .4, .4, m.trim, .04, g, -1.6, 5.75, .15); box(.3, 4.6, .3, m.trim, .03, g, -1.6, 3.3, .12); box(sw + .6, .5, .9, m.trim, .05, g, -1.6, .95, .4);
    doorW(g, w / 2 - 2.4, 0, { dc: o.dc ?? li, lamp: false });
    const sg = textPlane(w - 1, 1.6, 640, 104, (c, W_, H_) => { c.fillStyle = o.shop.bg || '#1e2a3a'; c.fillRect(0, 0, W_, H_); c.strokeStyle = '#d9b860'; c.lineWidth = 6; c.strokeRect(5, 5, W_ - 10, H_ - 10); tx(c, o.shop.name, W_ / 2, H_ / 2 + 4, 62, o.shop.fg || '#f4e2b0'); }, .35); sg.position.set(0, 7.1, .45); g.add(sg);
    const aw = T(64, 64, (c, W_, H_) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f2eee4' : (o.shop.aw || '#2a5a6a'); c.fillRect(i * 8, 0, 8, H_); } });
    const awn = box(w - 2, .2, 3.2, new THREE.MeshStandardMaterial({ map: aw, roughness: .85 }), .05, g, 0, 5.9, 1.7); awn.rotation.x = .32; for (let k = 0; k < Math.floor(w - 2); k++) box(.9, .5, .08, k % 2 ? M.trim : new THREE.MeshStandardMaterial({ map: aw }), .02, g, -w / 2 + 1.5 + k, 5.25, 3.25); }
  else { const dx = o.doorX ?? (r() < .5 ? -w / 2 + 2.8 : w / 2 - 2.8); doorW(g, dx, 0, { dc: o.dc ?? (r() * 6 | 0) }); const nW = Math.max(1, Math.floor((w - 5) / 4.4));
    for (let i = 0; i < nW; i++) { const wx = dx < 0 ? -w / 2 + 5.6 + i * ((w - 6.4) / nW) : -w / 2 + 2.6 + i * ((w - 6.4) / nW); if (o.skipGround?.includes(i)) continue; windowW(g, wx, 4.2, 0, 2.2, 3.2, { lit: lit(), li: li + i, shut: (i + shut) % 2 ? shut : null, box: r() < .5, fc: i }); } }
  // plantas superiores
  const nW = Math.max(2, Math.round(w / 4.4)), bw = w / nW, erker = o.erker ?? (w > 15 && r() < .5);
  for (let f = 1; f < fl; f++) for (let i = 0; i < nW; i++) { const wx = -w / 2 + bw * (i + .5), wy = H0 + FH * (f - 1) + 3.1; if (erker && f <= 2 && i === Math.floor(nW / 2)) continue;
    windowW(g, wx, wy, 0, 2.2, 3.4, { lit: lit(), li: li + i + f, shut: (f + i) % 3 === 0 ? null : shut, box: f === 1 && r() < .55, fc: i + f }); }
  if (erker && fl >= 3) { const i = Math.floor(nW / 2), wx = -w / 2 + bw * (i + .5), ey = H0 + FH - .2; const E = G(g, wx, ey, 0); box(4.6, FH * 2 - 1, 2.4, pm, .1, E, 0, 0, 1.2); box(5.2, .5, 3, m.trim, .06, E, 0, -FH + .3, 1.3); box(5.2, .6, 3, m.slate, .06, E, 0, FH - .1, 1.3);
    windowW(E, 0, -FH / 2 + .4, 2.42, 2.6, 3.4, { lit: true, li: li + 2 }); windowW(E, 0, FH / 2 - .4, 2.42, 2.6, 3.4, { lit: lit(), li: li + 3 }); }
  if (o.balcony && fl >= 3) { const by = H0 + FH * 1 - .3; box(w * .5, .35, 2.4, m.stone, .05, g, 0, by, 1.2); for (let k = 0; k <= 12; k++) box(.08, 1.6, .08, m.iron, 0, g, -w * .25 + k * w * .5 / 12, by + .9, 2.3); box(w * .5, .12, .14, m.iron, 0, g, 0, by + 1.7, 2.3);
    for (let k = 0; k < 4; k++) { cyl(.5, .4, .8, mat(0x8a8a90), 8, g, -w * .2 + k * w * .13, by + .6, 1.3); sphere(.7, m.leaf, g, -w * .2 + k * w * .13, by + 1.3, 1.3, 7, 5); sphere(.25, m.flower[k % 5], g, -w * .2 + k * w * .13 + .2, by + 1.7, 1.6, 6, 4); } }
  // tejado
  const style = o.style ?? (r() < .6 ? 'step' : 'eave'), GH = w * .5;
  if (style === 'step') { const n = 6; for (let i = 0; i < n; i++) { const ww = w * (1 - (i + .5) / n) + 1.2, y = H + .45 + i * GH / n + GH / n / 2; for (const zz of [.05, -D + .05]) { box(ww, GH / n + .02, 1.1, pm, 0, g, 0, y, zz - .5); box(ww + .4, .3, 1.3, m.trim, .03, g, 0, y + GH / n / 2, zz - .5); } }
    box(1.2, 1.6, 1.4, m.trim, .1, g, 0, H + GH + 1.1, -.45); sphere(.5, m.trim, g, 0, H + GH + 2.1, -.45, 10, 8);
    const a = Math.atan2(GH, w / 2), L = Math.hypot(GH, w / 2); for (const s of [-1, 1]) { const rf = box(L + .4, .5, D - 1.2, m.slate, .05, g, s * w / 4, H + GH / 2 + .5, -D / 2); rf.rotation.z = -s * a; }
    windowW(g, 0, H + GH * .35, .1, 1.8, 2.6, { lit: lit(), li: li + 1 }); }
  else { const a = .62, L = (D / 2) / Math.cos(a); for (const s of [-1, 1]) { const rf = box(w + 1.4, .5, L + 1.2, m.slate, .05, g, 0, H + Math.tan(a) * D / 4 + .2, -D / 2 + s * D / 4); rf.rotation.x = s * a; }
    for (const s of [-1, 1]) { const tri = new THREE.Mesh(new THREE.CylinderGeometry(.01, D / 2 / Math.cos(PI / 6) * 1.0, .4, 3), pm); }
    const ridge = Math.tan(a) * D / 2; for (const s of [-1, 1]) { const gw = new THREE.Shape(); gw.moveTo(-D / 2, 0); gw.lineTo(D / 2, 0); gw.lineTo(0, ridge); const gm = new THREE.Mesh(new THREE.ShapeGeometry(gw), pm); gm.position.set(s * w / 2, H, -D / 2); gm.rotation.y = PI / 2 * s; g.add(gm); }
    const nd = Math.max(1, Math.floor(w / 6)); for (let i = 0; i < nd; i++) { const dx = -w / 2 + (i + .5) * w / nd; const Dm = G(g, dx, H + 1.6, -2.2); box(3, 3.2, 3.4, pm, .05, Dm, 0, 0, 0); const rr = box(3.8, .4, 4, m.slate, .04, Dm, 0, 2, -.1); rr.rotation.x = -.1; windowW(Dm, 0, 0, 1.72, 1.7, 2.2, { lit: lit(), li: li + i }); } }
  // chimenea, canalón, número, hiedra
  const cx = (r() - .5) * w * .5; box(1.6, 5, 1.6, m.stone, .05, g, cx, H + GH * .8, -D * .6); box(2, .4, 2, m.trim, .05, g, cx, H + GH * .8 + 2.6, -D * .6);
  cyl(.18, .18, H, m.iron, 6, g, (r() < .5 ? -1 : 1) * (w / 2 - .2), H / 2, .5);
  if (r() < .35) { const iv = G(g, (r() - .5) * w * .6, 0, .3); for (let k = 0; k < 26; k++) { const s = sphere(.7 + r() * .6, k % 2 ? m.leaf : m.leaf2, iv, (r() - .5) * 4, 1 + r() * H * .55, 0, 6, 4); s.scale.z = .35; } }
  const nr = textPlane(1.1, .8, 66, 48, (c, W_, H_) => { c.fillStyle = '#1e3050'; c.fillRect(0, 0, W_, H_); c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(3, 3, W_ - 6, H_ - 6); tx(c, String(o.nr ?? (r() * 60 | 0) + 1), W_ / 2, H_ / 2 + 2, 30, '#fff'); }, .3); nr.position.set(-w / 2 + 1.2, 7, .35); g.add(nr);
  g.userData = { w, H, D, GH }; return g; }

// farola de gas ornamentada
export function gaslaterne(p, x, z, h = 12) { const m = mats(); const g = G(p, x, 0, z); cyl(.55, .75, 1.2, m.iron, 10, g, 0, .6, 0); cyl(.22, .3, h, m.iron, 8, g, 0, h / 2, 0); for (const y of [2, h * .55]) cyl(.4, .4, .3, m.iron, 10, g, 0, y, 0);
  const L = G(g, 0, h, 0); const glassL = box(1.2, 1.7, 1.2, m.lampG, .08, L, 0, 1, 0); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(.1, 1.8, .1, m.iron, 0, L, sx * .6, 1, sz * .6);
  const cp = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1, 4), m.iron); cp.position.y = 2.3; cp.rotation.y = PI / 4; L.add(cp); sphere(.2, m.iron, L, 0, 2.9, 0, 6, 4); g.userData.lamp = glassL; return g; }
// guirnalda de bombillas entre a y b (Vector3)
export function lichterkette(p, a, b, sag = 2.4, n = 22) { const m = mats(); const g = G(p); const pts = []; for (let i = 0; i <= n; i++) { const k = i / n; pts.push(new THREE.Vector3(lerp(a.x, b.x, k), lerp(a.y, b.y, k) - Math.sin(k * PI) * sag, lerp(a.z, b.z, k))); }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, .04, 4), m.iron); g.add(tube); for (let i = 1; i < n; i++) { const s = sphere(.2, m.bulb, g, pts[i].x, pts[i].y - .25, pts[i].z, 6, 4); s.castShadow = false; } return g; }
// coche (nunca rojo en Grauwald)
export function auto(p, col = 0x2a5ab8) { const g = G(p); const b = mat(col, { roughness: .25, metalness: .45 }), dk = mat(0x15161a), gl = mat(0x1a2a3a, { roughness: .05, metalness: .7 });
  box(5, 1.7, 10.4, b, .5, g, 0, 1.5, 0); box(4.4, 1.6, 5.4, b, .5, g, 0, 3, -.6); for (const s of [-1, 1]) { const wi = box(.1, 1.2, 4.6, gl, .02, g, s * 2.22, 3.05, -.6); } box(4, 1.2, .1, gl, .02, g, 0, 3.1, 2.12); box(4, 1.2, .1, gl, .02, g, 0, 3.1, -3.32);
  for (const [x, z] of [[-2.3, 3.3], [2.3, 3.3], [-2.3, -3.3], [2.3, -3.3]]) { const w = cyl(.95, .95, .7, dk, 16, g, x, .95, z); w.rotation.z = PI / 2; const hc = cyl(.5, .5, .72, mat(0xc8ccd4, { metalness: .9, roughness: .2 }), 12, g, x, .95, z); hc.rotation.z = PI / 2; }
  for (const x of [-1.6, 1.6]) box(1.1, .5, .1, glowM(0xfff4d8, 1.2), .05, g, x, 1.9, 5.22); for (const x of [-1.7, 1.7]) box(1.1, .4, .1, mat(0xffa020, { emissive: 0x803000, emissiveIntensity: .6 }), .05, g, x, 1.9, -5.22);
  box(1.6, .5, .08, mat(0xf4f4f4), .02, g, 0, 1.2, 5.25); return shade(g); }
// semáforo de Grauwald: solo AMARILLO y VERDE (la luz de arriba está tapada con una placa)
export function ampel(p, x, z, ry = 0) { const m = mats(); const g = G(p, x, 0, z, ry); cyl(.25, .3, 11, m.iron, 8, g, 0, 5.5, 0); box(1.4, 4.4, 1.2, mat(0x1a1c20, { roughness: .5 }), .2, g, 0, 10, .4);
  const lights = [[0x8a8a90, 0, 11.3], [0xffb020, 1.6, 10], [0x3ad88a, 2.2, 8.7]].map(([c, k, y]) => { const s = cyl(.45, .45, .2, k ? glowM(c, k) : mat(0x3a3e48, { roughness: .4 }), 16, g, 0, y, 1.05); s.rotation.x = PI / 2; return s; });
  box(1.1, .35, .5, mat(0x1a1c20), .05, g, 0, 11.75, 1.1); const pl = textPlane(1, 1, 64, 64, (c, w, h) => { c.fillStyle = '#5a6070'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(12, 12); c.lineTo(52, 52); c.moveTo(52, 12); c.lineTo(12, 52); c.stroke(); }); pl.position.set(0, 11.3, 1.17); pl.scale.setScalar(.85); g.add(pl);
  g.userData.lights = lights; return shade(g); }
// camión de reparto de Coca-Cola: plateado, con cajas de latas plateadas
export function laster(p) { const g = G(p); const sil = mat(0xd8dce4, { roughness: .2, metalness: .85 }), dk = mat(0x15161a), wh = mat(0xf4f4f6, { roughness: .3 });
  box(5.6, 4, 5.4, wh, .5, g, 0, 3.4, 8); box(5, 1.8, .1, mat(0x1a2a3a, { roughness: .05, metalness: .7 }), .02, g, 0, 4.4, 10.72); box(6.2, 7.6, 15, sil, .2, g, 0, 5.2, -3);
  const logo = textPlane(13.4, 4.2, 800, 250, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e8ecf2'); gr.addColorStop(1, '#a8b0bc'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.font = `italic 700 150px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1a1c22'; c.fillText('Coca-Cola', w / 2, h * .46); c.font = `700 40px ${FONT}`; c.fillText('SILBER-EDITION · GRAUWALD', w / 2, h * .86); }, .2);
  for (const s of [-1, 1]) { const l = logo.clone(); l.position.set(s * 3.12, 5.6, -3); l.rotation.y = s * PI / 2; g.add(l); }
  for (const [x, z] of [[-2.6, 7.5], [2.6, 7.5], [-2.6, -6], [2.6, -6], [-2.6, -1], [2.6, -1]]) { const w = cyl(1.1, 1.1, .9, dk, 16, g, x, 1.1, z); w.rotation.z = PI / 2; }
  for (const x of [-1.9, 1.9]) box(1.2, .6, .1, glowM(0xfff4d8, 1.4), .05, g, x, 2.4, 10.72); return shade(g); }
export function dose(p, s = 1) { const g = G(p); g.scale.setScalar(s); cyl(.32, .32, 1, mat(0xdfe4ec, { metalness: .95, roughness: .18 }), 16, g, 0, .5, 0); cyl(.28, .32, .12, mat(0xb8c0cc, { metalness: .95, roughness: .2 }), 16, g, 0, 1.04, 0);
  const lb = textPlane(.9, .5, 96, 48, (c, w, h) => { c.fillStyle = '#d4dae2'; c.fillRect(0, 0, w, h); c.font = 'italic 700 26px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1a1c22'; c.fillText('Coca-Cola', w / 2, h / 2); }, .1); lb.position.set(0, .55, .33); g.add(lb); return g; }
export function kiste(p) { const g = G(p); box(3, 1.4, 2, mat(0x5a6270, { roughness: .5 }), .12, g, 0, .7, 0); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const d = dose(g, .9); d.position.set(-1.05 + i * .7, .9, -.6 + j * .6); } return g; }

// ---------- el BRUNNEN (pozo viejo) ----------
export function brunnen(p, x, z) { const m = mats(); const g = G(p, x, 0, z); const R = 4.6;
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(R, R + .3, 3, 28, 1, true), new THREE.MeshStandardMaterial({ map: rep(STONE, 4, 1), roughness: .92, side: THREE.DoubleSide })); ring.position.y = 1.5; g.add(ring);
  const top = new THREE.Mesh(new THREE.TorusGeometry(R + .1, .45, 8, 32), new THREE.MeshStandardMaterial({ map: rep(STONE, 6, 1), roughness: .85 })); top.rotation.x = PI / 2; top.position.y = 3.05; g.add(top);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(R - .3, R - .3, 30, 24, 1, true), new THREE.MeshStandardMaterial({ map: rep(STONE, 4, 6), roughness: .95, side: THREE.BackSide, color: 0x6a6a70 })); inner.position.y = -12; g.add(inner);
  const deep = cyl(R - .3, R - .3, .1, new THREE.MeshStandardMaterial({ color: 0x05060a, roughness: 1 }), 24, g, 0, -26, 0);
  const water = cyl(R - .35, R - .35, .1, new THREE.MeshStandardMaterial({ color: 0x0a1420, roughness: .02, metalness: .8 }), 24, g, 0, .4, 0);
  const GL = cyl(R - .35, R - .35, .1, new THREE.MeshBasicMaterial({ color: 0xff2010, transparent: true, opacity: 0, toneMapped: false }), 24, g, 0, .5, 0); GL.userData.noOutline = true;
  for (const s of [-1, 1]) { box(.7, 8, .7, m.wood, .1, g, s * (R + .2), 5.8, 0); } const roof = G(g, 0, 10, 0); for (const s of [-1, 1]) { const rf = box(5.6, .35, 7.4, m.slate, .05, roof, s * 2.2, .9, 0); rf.rotation.z = -s * .62; } box(.4, .4, 7.4, m.wood, .05, roof, 0, 2.5, 0);
  const crank = cyl(.25, .25, 2 * R + 1, m.wood, 8, g, 0, 7.2, 0); crank.rotation.z = PI / 2; for (let k = 0; k < 6; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.38, .1, 6, 12), mat(0x8a7a5a)); t.position.set(-.8 + k * .3, 7.2, 0); t.rotation.y = PI / 2; g.add(t); }
  const hand = G(g, R + .9, 7.2, 0); box(.2, 1.6, .2, m.iron, 0, hand, 0, -.8, 0); box(.3, .3, 1, m.wood, .05, hand, 0, -1.6, .4);
  cyl(.04, .04, 3.2, mat(0x8a7a5a), 4, g, 0, 5.5, 0); const bucket = G(g, 0, 3.6, 0); cyl(.6, .45, 1, m.wood, 10, bucket, 0, 0, 0); const hb = new THREE.Mesh(new THREE.TorusGeometry(.55, .05, 4, 12, PI), m.iron); hb.position.y = .5; bucket.add(hb);
  // absperrung: postes con cadena y cartel BETRETEN VERBOTEN
  const POSTS = G(g); const N = 8, RR = R + 5; for (let i = 0; i < N; i++) { const a = i / N * PI * 2; cyl(.2, .24, 3.2, mat(0x2a2c34), 8, POSTS, Math.cos(a) * RR, 1.6, Math.sin(a) * RR); sphere(.3, mats().brass, POSTS, Math.cos(a) * RR, 3.3, Math.sin(a) * RR, 8, 6);
    const b = (i + 1) / N * PI * 2, A = new THREE.Vector3(Math.cos(a) * RR, 2.7, Math.sin(a) * RR), B = new THREE.Vector3(Math.cos(b) * RR, 2.7, Math.sin(b) * RR); const pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push(A.clone().lerp(B, t).add(new THREE.Vector3(0, -Math.sin(t * PI) * .5, 0))); } POSTS.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, .07, 4), mat(0xd8b040, { metalness: .7, roughness: .3 }))); }
  const SIGN = G(g, 0, 0, RR + .1); cyl(.12, .12, 4, m.iron, 6, SIGN, 0, 2, 0); const st = textPlane(4.4, 2.4, 352, 192, (c, w, h) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1e2a3a'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12); tx(c, 'BETRETEN', w / 2, 62, 58, '#1e2a3a'); tx(c, 'VERBOTEN', w / 2, 126, 58, '#1e2a3a'); tx(c, 'Stadt Grauwald', w / 2, 170, 22, '#4a5a6a'); }, .25); st.position.set(0, 4.2, .15); SIGN.add(st);
  return { g: shade(g), water, GL, bucket, crank, POSTS, SIGN, R }; }

// ---------- Rathaus con torre del reloj ----------
export function rathaus(p, x, z) { const m = mats(); const g = G(p, x, 0, z); const W_ = 64, H_ = 26, D = 22; const pm = new THREE.MeshStandardMaterial({ map: rep(plaster('#e6e0d2', 41), 4, 2), roughness: .9 });
  box(W_, H_, D, pm, 0, g, 0, H_ / 2, -D / 2); box(W_ + .6, 2.4, D + .6, m.stone, .05, g, 0, 1.2, -D / 2); box(W_ + 1.4, 1.2, D + 1.6, m.trim, .1, g, 0, H_ + .3, -D / 2);
  for (let i = 0; i < 9; i++) { const ax = -W_ / 2 + 4 + i * (W_ - 8) / 8; const ar = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, .6, 14, 1, false, -PI / 2, PI), m.trim); ar.rotation.x = PI / 2; ar.position.set(ax, 7.4, .2); g.add(ar); box(.9, 7.4, .9, m.trim, .05, g, ax - 2.6, 3.7, .3);
    windowW(g, ax, 4.4, 0, 3.4, 5.6, { lit: i % 3 !== 1, li: i }); windowW(g, ax, 13.2, 0, 2.6, 4.2, { lit: i % 2 === 0, li: i + 1, box: i % 2 === 1, fc: i }); windowW(g, ax, 20.4, 0, 2.6, 3.8, { lit: i % 4 === 0, li: i + 2 }); }
  box(W_ + .4, .5, 1, m.trim, .05, g, 0, 9.6, .4); box(W_ + .4, .5, 1, m.trim, .05, g, 0, 17, .4);
  const a = .5, L = (D / 2) / Math.cos(a) + 1; for (const s of [-1, 1]) { const rf = box(W_ + 2, .6, L, m.slate, .05, g, 0, H_ + Math.tan(a) * D / 4 + .8, -D / 2 + s * D / 4); rf.rotation.x = s * a; }
  for (let i = 0; i < 6; i++) { const Dm = G(g, -W_ / 2 + 8 + i * (W_ - 16) / 5, H_ + 2.4, -2.6); box(3.2, 3.4, 3, pm, .05, Dm); const rr = box(4, .4, 3.8, m.slate, .04, Dm, 0, 2.1, -.2); rr.rotation.x = -.1; windowW(Dm, 0, 0, 1.55, 1.6, 2.2, { lit: i % 2 === 0, li: i }); }
  // portal y escalinata
  for (let k = 0; k < 4; k++) box(16 - k * 1.2, .5, 3 - k * .5, m.stone, .05, g, 0, .25 + k * .5, 3 - k * .7); const pd = box(5, 7.6, .3, m.doors[1], .05, g, 0, 5.2, .1); box(6.4, .8, 1.2, m.trim, .05, g, 0, 9.4, .5);
  const sg = textPlane(14, 2, 840, 120, (c, w, h) => { c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b860'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); tx(c, 'RATHAUS GRAUWALD', w / 2, h / 2 + 4, 76, '#f2d890'); }, .3); sg.position.set(0, 10.8, .9); g.add(sg);
  // torre del reloj
  const TW = G(g, 0, H_, -D / 2); box(12, 22, 12, pm, 0, TW, 0, 11, 0); box(13, 1, 13, m.trim, .1, TW, 0, 22.4, 0); for (const s of [-1, 1]) for (const t of [-1, 1]) box(.8, 22, .8, m.trimD, .03, TW, s * 5.8, 11, t * 5.8);
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace;
  const drawClock = (hh, mm) => { const c = cv.getContext('2d'); c.clearRect(0, 0, 256, 256); c.fillStyle = '#f8f2dc'; c.beginPath(); c.arc(128, 128, 122, 0, 7); c.fill(); c.strokeStyle = '#d9b860'; c.lineWidth = 12; c.stroke(); c.fillStyle = '#1e2a3a';
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; c.save(); c.translate(128, 128); c.rotate(a); c.fillRect(-4, -110, 8, 22); c.restore(); } c.lineCap = 'round';
    const ha = ((hh % 12) + mm / 60) / 12 * PI * 2, ma = mm / 60 * PI * 2; c.lineWidth = 12; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(ha) * 60, 128 - Math.cos(ha) * 60); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(ma) * 92, 128 - Math.cos(ma) * 92); c.stroke(); ct.needsUpdate = true; };
  drawClock(0, 0); const cf = new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), new THREE.MeshStandardMaterial({ map: ct, emissive: 0xffe8b0, emissiveMap: ct, emissiveIntensity: .9, roughness: .4 })); cf.position.set(0, 14, 6.05); TW.add(cf);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(9, 16, 4), m.copper); sp.position.set(0, 30.6, 0); sp.rotation.y = PI / 4; TW.add(sp); cyl(.2, .2, 4, m.brass, 6, TW, 0, 40, 0); sphere(.6, m.brass, TW, 0, 39, 0, 10, 8);
  for (const s of [-1, 1]) { const f = G(g, s * 24, H_ + 1, 1); cyl(.15, .15, 9, m.iron, 6, f, 0, 4.5, 0); const fl = textPlane(4, 2.6, 96, 64, (c, w, h) => { c.fillStyle = '#2a5ab8'; c.fillRect(0, 0, w, h / 2); c.fillStyle = '#f4f2ec'; c.fillRect(0, h / 2, w, h / 2); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(w / 2, h / 2, 12, 0, 7); c.fill(); }); fl.position.set(2.1, 7.6, 0); f.add(fl); fl.material.side = THREE.DoubleSide; }
  return { g: shade(g), drawClock, clockPos: new THREE.Vector3(x, H_ + 14, z - D / 2 + 6.05) }; }
// Kirche con Kirchturm alto (aguja de cobre verde)
export function kirche(p, x, z, ry = 0) { const m = mats(); const g = G(p, x, 0, z, ry); const pm = new THREE.MeshStandardMaterial({ map: rep(STONE, 6, 4), roughness: .9, color: 0xc8c4bc });
  box(24, 22, 50, pm, 0, g, 0, 11, -25); const a = .78; for (const s of [-1, 1]) { const rf = box(.6, 18, 52, m.slate, .05, g, s * 6.4, 28, -25); rf.rotation.z = s * a; }
  const TW = G(g, 0, 0, 4); box(14, 58, 14, pm, 0, TW, 0, 29, 0); box(15, 1, 15, m.trim, .1, TW, 0, 58.4, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(9.6, 34, 8), m.copper); sp.position.y = 76; TW.add(sp);
  cyl(.2, .2, 6, m.brass, 6, TW, 0, 95, 0); box(3.4, .3, .3, m.brass, 0, TW, 0, 96, 0); for (const yy of [16, 34]) { const ar = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, .4, 14, 1, false, -PI / 2, PI), m.lit[1]); ar.rotation.x = PI / 2; ar.position.set(0, yy + 3, 7.05); TW.add(ar); plane(4, 6, m.lit[2], TW, 0, yy, 7.03); }
  const cf = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshStandardMaterial({ color: 0xf8f2dc, emissive: 0xffe8b0, emissiveIntensity: .7 })); cf.position.set(0, 48, 7.05); TW.add(cf);
  for (let k = 0; k < 5; k++) { plane(3, 10, m.lit[k % 4], g, 12.05, 10, -10 - k * 8); g.children[g.children.length - 1].rotation.y = PI / 2; }
  return { g: shade(g), top: new THREE.Vector3(x, 93, z + 4) }; }

// ---------- el pueblo ----------
export const HAUPT = { x0: -11, x1: 11, z0: 70, z1: 470 }, MYZ = 262;
export function grauwald(scene) { const m = mats(); const g = G(scene); const r = RNG(91);
  const grass = plane(3000, 3000, new THREE.MeshStandardMaterial({ color: 0x243a28, roughness: 1 }), g, 0, -.05, 0, -PI / 2);
  const plaza = plane(150, 150, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 14, 14), roughness: .34, metalness: .12, color: 0xc8c8d0 }), g, 0, .02, 0, -PI / 2);
  const street = plane(22, 420, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 2, 40), roughness: .3, metalness: .15, color: 0xc0c2cc }), g, 0, .03, 280, -PI / 2);
  for (const s of [-1, 1]) { plane(7, 420, new THREE.MeshStandardMaterial({ map: rep(FLAG, 1, 60), roughness: .6, color: 0xb0b0b8 }), g, s * 14.5, .32, 280, -PI / 2); box(.6, .34, 420, m.stone, .03, g, s * 11.3, .17, 280); }
  // charcos que reflejan
  const PUD = new THREE.MeshStandardMaterial({ color: 0x0c1220, roughness: .02, metalness: .9 }); for (let i = 0; i < 30; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(1 + r() * 2.4, 18), PUD); p.rotation.x = -PI / 2; p.scale.x = 1.4 + r(); const inPl = i < 12; p.position.set(inPl ? (r() - .5) * 120 : (r() - .5) * 18, .045, inPl ? (r() - .5) * 120 : 80 + r() * 380); if (Math.hypot(p.position.x, p.position.z) < 12) continue; g.add(p); }
  // Brunnen, Rathaus, Kirche
  const BR = brunnen(g, 0, 0); const RH = rathaus(g, 0, -86); const KI = kirche(g, 58, -96, -PI / 2 + .2);
  // casas de la plaza: oeste (x = -75, miran +x), este (x = 75, miran -x), sur (z = 75, miran -z) dejando la Hauptstraße
  const HOUSES = []; let ci = 0, nr = 1; const SHOPS = {};
  const row = (z0, z1, xf, ry, side, opts = {}) => { let z = z0; while (z > z1) { const w = 12 + (ci * 7) % 7; const zc = z - w / 2; const o = { w, fl: 3 + (ci % 3 === 0 ? 1 : 0) - (ci % 5 === 2 ? 1 : 0), ci, seed: ci * 17 + 3, nr: nr++, balcony: ci % 4 === 1, ...opts.each?.(zc, ci) };
      const h = haus(g, xf(zc), side ? zc : xf(zc), ry, o); HOUSES.push(h); z -= w + .3; ci++; } };
  // oeste de la plaza (casas a lo largo de z, en x = -75)
  { let z = 70; while (z > -74) { const w = 12 + (ci * 7) % 7, zc = z - w / 2; const shop = Math.abs(zc - 8) < 6 ? { name: 'SALON SCHNITTGUT', bg: '#1a1a22', fg: '#e8e8f0', aw: '#3a3a48' } : Math.abs(zc + 40) < 6 ? { name: 'BUCHHANDLUNG', bg: '#24384e', aw: '#24384e' } : null;
      const h = haus(g, -75, zc, PI / 2, { w, fl: 3 + (ci % 3 === 0) - (ci % 5 === 2), ci, seed: ci * 17 + 3, nr: nr++, shop, balcony: ci % 4 === 1 }); if (shop?.name.startsWith('SALON')) SHOPS.friseur = h; HOUSES.push(h); z -= w + .3; ci++; } }
  { let z = -74; while (z < 70) { const w = 12 + (ci * 5) % 7, zc = z + w / 2; const shop = Math.abs(zc - 28) < 6 ? { name: 'BÄCKEREI MEHLWERK', bg: '#3a2a1a', fg: '#ffe0a0', aw: '#c89a4a' } : Math.abs(zc + 20) < 6 ? { name: 'CAFÉ AM BRUNNEN', bg: '#2a3a2a', aw: '#2a5a3a' } : null;
      const h = haus(g, 75, zc, -PI / 2, { w, fl: 3 + (ci % 3 === 0) - (ci % 5 === 2), ci, seed: ci * 13 + 5, nr: nr++, shop, balcony: ci % 4 === 2 }); if (shop?.name.startsWith('BÄCK')) SHOPS.baecker = h; HOUSES.push(h); z += w + .3; ci++; } }
  for (const s of [-1, 1]) { let x = s * 18; while (Math.abs(x) < 76) { const w = 12 + (ci * 5) % 6, xc = x + s * w / 2; HOUSES.push(haus(g, xc, 75, PI, { w, fl: 3 + (ci % 2), ci, seed: ci * 11 + 1, nr: nr++ })); x += s * (w + .3); ci++; } }
  // Hauptstraße: casas a ambos lados (x = ±17.5), mi casa en z = MYZ (oeste)
  let MY = null; for (const side of [-1, 1]) { let z = 84; while (z < 460) { const w = 12 + (ci * 7) % 6; let zc = z + w / 2; const mine = side < 0 && Math.abs(zc - MYZ) < w / 2 + .1;
      if (mine) zc = MYZ; const o = { w: mine ? 16 : w, fl: mine ? 3 : 2 + (ci % 3 ? 1 : 0) + (ci % 7 === 3), ci: mine ? 1 : ci, seed: ci * 19 + 2, nr: nr++, balcony: ci % 5 === 2, style: mine ? 'eave' : undefined, doorX: mine ? 5.2 : undefined, skipGround: mine ? [0, 1, 2] : undefined };
      const h = haus(g, side * 17.5, zc, side < 0 ? PI / 2 : -PI / 2, o); HOUSES.push(h); if (mine) MY = h; z = zc + o.w / 2 + .3 + (r() < .2 ? 4 : 0); ci++; } }
  // mi ventana: hueco con cristal transparente y mi cuarto detrás (cama, lámpara, cortinas)
  const MYW = G(MY, -2.4, 0, 0); { const room = G(MYW, 0, 0, -4); const wall = new THREE.MeshStandardMaterial({ map: rep(plaster('#a8bcd8', 77), 2, 1), roughness: .9 }); box(9, 9, .3, wall, 0, room, 0, 4.5, -3.8); for (const s of [-1, 1]) box(.3, 9, 8, wall, 0, room, s * 4.5, 4.5, 0); box(9, .3, 8, new THREE.MeshStandardMaterial({ map: rep(PLANK, 2, 2) }), 0, room, 0, 1.2, 0); box(9, .3, 8, mat(0xe8e4dc), 0, room, 0, 8.9, 0);
    box(5, 1.4, 5, mat(0x5a4a3a), .1, room, -1.6, 2, -1.4); box(4.6, .8, 4.6, mat(0x3a6ad8, { roughness: .9 }), .2, room, -1.6, 3, -1.4); const pst = textPlane(2.4, 3, 80, 100, (c, w, h) => { c.fillStyle = '#12204a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(40, 40, 16, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(10, 70, 60, 6); }); pst.position.set(2, 5.6, -3.6); room.add(pst);
    const lampR = sphere(.5, glowM(0xffd090, 1.4), room, 3, 7.6, -2.4, 10, 8); const RL = new THREE.PointLight(0xffc880, 10, 14, 1.6); RL.position.set(1, 6, -1); room.add(RL); MYW.userData.light = RL;
    const fr = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: .6 }); box(6.6, .5, .6, fr, .05, MYW, 0, 8.5, .15); box(7, .5, 1.4, fr, .05, MYW, 0, 1.6, .5); for (const s of [-1, 1]) box(.5, 7, .6, fr, .05, MYW, s * 3.1, 5, .15); box(.2, 7, .3, fr, .02, MYW, 0, 5, .1);
    const gl = plane(6, 6.6, new THREE.MeshStandardMaterial({ color: 0x9ab8d8, transparent: true, opacity: .14, roughness: .02, metalness: .3, depthWrite: false }), MYW, 0, 5, .05); gl.userData.noOutline = true;
    const cm = new THREE.MeshStandardMaterial({ color: 0x4a5a8a, roughness: .95 }); const CURT = [-1, 1].map(s => { const c = G(MYW, s * 2.6, 5.1, -.4); for (let k = 0; k < 3; k++) box(.6, 6.6, .2, cm, .08, c, -s * k * .45, 0, (k % 2) * .1); return c; }); MYW.userData.curt = CURT; }
  // cortar el muro de mi casa donde va la ventana (MY: frente z=0; MYW en x = -2.4): tapa negra fuera → usamos un panel de fachada recortado
  { const w = MY.userData.w, H = MY.userData.H, wall = MY.children[0]; wall.visible = false; const pm = wall.material; const D = MY.userData.D;
    box(w, H - 8.8, D, pm, 0, MY, 0, 8.8 + (H - 8.8) / 2, -D / 2); box(w / 2 - 2.4 - 3.3, 7.4, D, pm, 0, MY, -w / 2 + (w / 2 - 2.4 - 3.3) / 2, 1.4 + 3.7, -D / 2); box(w / 2 + 2.4 - 3.3, 7.4, D, pm, 0, MY, 3.3 - 2.4 + (w / 2 + 2.4 - 3.3) / 2, 1.4 + 3.7, -D / 2);
    box(6.6, 1.4, D, pm, 0, MY, -2.4, .7, -D / 2); box(6.6, 7.4, D - 8, pm, 0, MY, -2.4, 5.1, -D / 2 - 4); }
  // farolas, guirnaldas, árboles, bancos, coches, semáforo, camión
  const LAMPS = []; for (let z = 92; z < 470; z += 30) for (const s of [-1, 1]) LAMPS.push(gaslaterne(g, s * 12.4, z + (s > 0 ? 15 : 0)));
  for (const [x, z] of [[-30, -30], [30, -30], [-30, 30], [30, 30], [-55, 0], [55, 0], [0, 52], [-20, -60], [20, -60]]) LAMPS.push(gaslaterne(g, x, z, 13));
  for (let z = 100; z < 460; z += 46) lichterkette(g, new THREE.Vector3(-17, 15, z), new THREE.Vector3(17, 15, z + 8));
  lichterkette(g, new THREE.Vector3(-74, 18, -30), new THREE.Vector3(74, 18, -26), 4, 40); lichterkette(g, new THREE.Vector3(-74, 18, 30), new THREE.Vector3(74, 18, 34), 4, 40);
  const linde = (x, z, s = 1) => { const t = G(g, x, 0, z); t.scale.setScalar(s); cyl(.6, .9, 9, mat(0x3a2e24, { roughness: 1 }), 8, t, 0, 4.5, 0); for (let k = 0; k < 9; k++) { const a = k * 2.4; sphere(3 + (k % 3) * .7, k % 2 ? m.leaf : m.leaf2, t, Math.cos(a) * 2.6, 10 + (k % 3) * 1.6, Math.sin(a) * 2.6, 9, 7); } box(3.4, .6, 3.4, m.iron, .05, t, 0, .3, 0); return t; };
  const TREES = [[-42, -40], [42, -40], [-42, 40], [42, 40], [-58, -55], [58, 55]].map(([x, z]) => linde(x, z, 1.1));
  for (const [x, z, ry] of [[-24, 0, PI / 2], [24, 0, -PI / 2], [0, -24, 0], [-40, 52, PI], [40, 52, PI]]) { const b = G(g, x, 0, z, ry); box(6, .3, 1.6, m.wood, .05, b, 0, 1.9, 0); box(6, 1.4, .3, m.wood, .05, b, 0, 2.9, -.7); for (const s of [-1, 1]) box(.3, 1.9, 1.6, m.iron, .03, b, s * 2.6, .95, 0); }
  const CARS = [[0x2a5ab8, -8.2, 150, 0], [0xf2f2f4, 8.2, 196, PI], [0x8a9098, -8.2, 318, 0], [0x2a6a4a, 8.2, 360, PI], [0x1a2a4a, -8.2, 404, 0]].map(([c, x, z, ry]) => { const a = auto(g, c); a.position.set(x, 0, z); a.rotation.y = ry; return a; });
  const AMP = [ampel(g, 12, 120, -PI / 2 + .3), ampel(g, -12, 300, PI / 2 + .3)];
  const TRUCK = laster(g); TRUCK.position.set(7.2, 0, 118); TRUCK.rotation.y = PI; const CRATES = [[13.6, 112], [15.2, 115.6], [13.8, 119], [14.6, 112, 1.4]].map(([x, z, y]) => { const k = kiste(g); k.position.set(x, y ?? .35, z); k.rotation.y = .3 * (x % 2); return k; });
  // Regentonne junto a la Bäckerei
  const bk = SHOPS.baecker; const TONNE = G(g, 66, 0, (bk?.position.z ?? 28) - 7.6); { const st = new THREE.MeshStandardMaterial({ map: rep(WOODT, 2, 1), roughness: .8 }); cyl(1.7, 1.5, 3.6, st, 18, TONNE, 0, 1.8, 0); for (const y of [.6, 1.8, 3]) cyl(1.75, 1.75, .2, m.iron, 18, TONNE, 0, y, 0); const wt = cyl(1.5, 1.5, .1, new THREE.MeshStandardMaterial({ color: 0x1a2a38, roughness: .02, metalness: .7 }), 18, TONNE, 0, 3.45, 0); TONNE.userData.water = wt; const dp = cyl(.15, .15, 16, m.iron, 6, TONNE, .9, 11, -.8); }
  // Schlammpfütze (z = 380): charco de barro
  const MUD = G(g, -2, .05, 380); { const mm = new THREE.MeshStandardMaterial({ color: 0x4a3420, roughness: .25, metalness: .1 }); const c = new THREE.Mesh(new THREE.CircleGeometry(4.6, 24), mm); c.rotation.x = -PI / 2; c.scale.set(1.5, 1, 1); MUD.add(c); for (let k = 0; k < 9; k++) { const b = sphere(.6 + (k % 3) * .3, mat(0x5a4028, { roughness: .9 }), MUD, Math.cos(k) * 6, 0, Math.sin(k * 1.7) * 3.4, 8, 5); b.scale.y = .25; } }
  // Stadtrand: el cartel del pueblo y campos oscuros
  const ORT = G(g, 12, 0, 474, -.3); for (const x of [-2.6, 2.6]) cyl(.12, .12, 6, m.iron, 6, ORT, x, 3, 0); const ot = textPlane(6.6, 2.6, 400, 158, (c, w, h) => { c.fillStyle = '#f2c23a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#111'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); tx(c, 'Grauwald', w / 2, h * .42, 76, '#111'); tx(c, 'Landkreis Nebelheim', w / 2, h * .76, 26, '#111'); }); ot.position.set(0, 5.4, .1); ORT.add(ot);
  const road = plane(22, 900, new THREE.MeshStandardMaterial({ map: rep(COBBLE, 2, 80), roughness: .4, color: 0x9a9aa4 }), g, 0, .025, 920, -PI / 2);
  for (let k = 0; k < 60; k++) { const s = k % 2 ? 1 : -1, z = 490 + k * 14; const t = G(g, s * (30 + (k * 37) % 40), 0, z); cyl(.5, .8, 6, mat(0x2a2018), 6, t, 0, 3, 0); for (let j = 0; j < 4; j++) { const c = new THREE.Mesh(new THREE.ConeGeometry(4.4 - j * .9, 5, 8), mat(0x1a3424, { roughness: 1 })); c.position.y = 6 + j * 3.2; t.add(c); } }
  // montañas lejanas y siluetas
  for (let k = 0; k < 22; k++) { const a = k / 22 * PI * 2, R = 1100 + (k % 3) * 160; const mt = new THREE.Mesh(new THREE.SphereGeometry(260 + (k % 4) * 60, 18, 10, 0, PI * 2, 0, PI / 2), mat(0x1a2a24, { roughness: 1 })); mt.scale.y = .32 + (k % 3) * .08; mt.position.set(Math.cos(a) * R, -10, Math.sin(a) * R); g.add(mt); }
  shade(g);
  return { g, BR, RH, KI, HOUSES, MY, MYW, LAMPS, CARS, AMP, TRUCK, CRATES, TONNE, MUD, ORT, SHOPS, TREES, plaza, street }; }

// ---------- interiores ----------
const room = (scene, X, w, d, h, wall, floor, ceil = mat(0xece8de)) => { const g = G(scene, X); box(w, .4, d, floor, 0, g, 0, -.2, 0); box(w, h, .4, wall, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wall, 0, g, s * w / 2, h / 2, 0); box(w, .4, d, ceil, 0, g, 0, h + .2, 0); return g; };
// mi cuarto (X): ventana a la calle en la pared del fondo (z = -12), cama a la izquierda, KLEIDERSCHRANK a la derecha (puertas con bisagra), escritorio
export function meinZimmer(scene, X) { const m = mats(); const wall = new THREE.MeshStandardMaterial({ map: rep(plaster('#a8bcd8', 77), 4, 2), roughness: .9 });
  const g = room(scene, X, 30, 24, 15, wall, new THREE.MeshStandardMaterial({ map: rep(PLANK, 4, 4), roughness: .6 })); box(30, 1, .6, mat(0xf2efe6), .05, g, 0, .5, -11.7);
  // ventana con la calle de noche detrás
  const vt = T(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a5a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; const r = RNG(4); for (let i = 0; i < 80; i++) c.fillRect(r() * w, r() * h * .5, 2, 2);
    for (let i = 0; i < 5; i++) { c.fillStyle = ['#1e2838', '#24303e', '#1a2232'][i % 3]; const x = i * 110 - 20; c.fillRect(x, h * .38, 100, h * .62); c.beginPath(); c.moveTo(x, h * .38); c.lineTo(x + 50, h * .26); c.lineTo(x + 100, h * .38); c.fill(); c.fillStyle = '#ffc870'; for (let k = 0; k < 4; k++) if (r() < .6) c.fillRect(x + 14 + (k % 2) * 44, h * .45 + Math.floor(k / 2) * 70, 24, 34); }
    c.fillStyle = '#ffd890'; c.beginPath(); c.arc(w * .5, h * .6, 10, 0, 7); c.fill(); c.fillStyle = '#3a3e48'; c.fillRect(w * .5 - 3, h * .6, 6, h * .4); }, false);
  const WIN = G(g, 0, 7, -11.8); plane(9, 7, new THREE.MeshBasicMaterial({ map: vt }), WIN, 0, 0, -.1); const fr = mat(0xf2efe6, { roughness: .6 }); for (const [w, h, x, y] of [[10, .6, 0, 3.8], [10, .6, 0, -3.8], [.6, 8, -4.8, 0], [.6, 8, 4.8, 0], [.3, 7, 0, 0]]) box(w, h, .8, fr, .05, WIN, x, y, .2); box(10.6, .5, 2, fr, .05, WIN, 0, -4.1, .8);
  const cm = new THREE.MeshStandardMaterial({ color: 0x4a5a8a, roughness: .95 }); const CURT = [-1, 1].map(s => { const c = G(WIN, s * 4, 0, .9); for (let k = 0; k < 4; k++) box(.7, 8.4, .25, cm, .1, c, -s * k * .55, 0, (k % 2) * .12); return c; });
  // cama
  const bed = G(g, -9.5, 0, -2); box(8, 2, 14, mat(0x6a5038, { roughness: .6 }), .15, bed, 0, 1, 0); box(8.2, 5.6, .8, mat(0x6a5038), .2, bed, 0, 2.8, -7); box(7.6, 1.3, 13.4, mat(0xf2f2f6, { roughness: .9 }), .4, bed, 0, 2.6, .1); box(5, .7, 2.4, mat(0xffffff, { roughness: .9 }), .3, bed, 0, 3.5, -5.2);
  const qt = T(128, 128, (c, w, h) => { c.fillStyle = '#2a3a6a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc((i * 37) % w, (i * 53) % h, 8, 0, 7); c.stroke(); } }); box(8, .7, 9, new THREE.MeshStandardMaterial({ map: qt, roughness: .95 }), .3, bed, 0, 3.5, 2.4);
  // Kleiderschrank (x = 9, pegado a la pared derecha, puertas mirando a -x)
  const KS = G(g, 11.4, 0, -1, -PI / 2); const wd = new THREE.MeshStandardMaterial({ map: rep(WOODT, 1, 2), roughness: .7, color: 0xd8c0a0 }); box(9, 13, .4, wd, .05, KS, 0, 6.5, -3.8); for (const s of [-1, 1]) box(.4, 13, 4, wd, .05, KS, s * 4.5, 6.5, -1.9); box(9.4, .5, 4.4, wd, .05, KS, 0, 13.2, -1.9); box(9, .4, 4, wd, .05, KS, 0, .6, -1.9);
  const rod = cyl(.1, .1, 8.6, m.iron, 6, KS, 0, 11, -2); rod.rotation.z = PI / 2; for (let k = 0; k < 6; k++) { const hc = G(KS, -3.4 + k * 1.3, 11, -2); box(1.1, 5 + (k % 2), .9, mat([0x3a4a6a, 0x5a5a5a, 0x2a4a3a, 0xd8c8a0, 0x1a1a2a, 0x8a9ab8][k], { roughness: .9 }), .2, hc, 0, -3, 0); }
  const DL = G(KS, -4.3, 0, 0), DR = G(KS, 4.3, 0, 0); box(4.3, 12.2, .3, wd, .05, DL, 2.15, 6.6, 0); box(4.3, 12.2, .3, wd, .05, DR, -2.15, 6.6, 0); for (const [d, s] of [[DL, 1], [DR, -1]]) { sphere(.2, m.brass, d, s * 3.8, 6.6, .25, 8, 6); box(3.4, 5, .08, mat(0xc8b090), .02, d, s * 2.15, 9.4, .18); box(3.4, 5, .08, mat(0xc8b090), .02, d, s * 2.15, 3.6, .18); }
  // escritorio y lámpara
  const desk = G(g, 7, 0, -9.4); box(8, .4, 3.6, wd, .05, desk, 0, 4.4, 0); for (const s of [-1, 1]) box(.4, 4.4, 3.4, wd, .03, desk, s * 3.7, 2.2, 0); const lmp = sphere(.6, glowM(0xffd090, 1.6), desk, -2.6, 6.4, -.6, 10, 8); cyl(.08, .08, 2, m.iron, 6, desk, -2.6, 5.4, -.6);
  const pos = textPlane(4, 5, 120, 150, (c, w, h) => { c.fillStyle = '#1a1a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8ecf2'; c.font = '700 22px Cap'; c.textAlign = 'center'; c.fillText('SKATE', w / 2, 30); c.fillStyle = '#4ac8e8'; c.fillRect(20, 60, 80, 14); c.beginPath(); c.arc(32, 82, 8, 0, 7); c.arc(88, 82, 8, 0, 7); c.fill(); }); pos.position.set(-14.7, 9, 3); pos.rotation.y = PI / 2; g.add(pos);
  return { g: shade(g), WIN, CURT, KS, DL, DR, bed }; }
// salón de peluquería (X): sillón frente a un espejo grande (pared z = -10), lavacabezas, estantería con botes, lista de precios «Schwarz 120 €»
export function salon(scene, X) { const m = mats(); const wall = new THREE.MeshStandardMaterial({ map: rep(plaster('#e8e4e0', 55), 4, 2), roughness: .85 });
  const fl = T(128, 128, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#1a1a1e' : '#e8e8ec'; c.fillRect(x * 16, y * 16, 16, 16); } });
  const g = room(scene, X, 32, 24, 15, wall, new THREE.MeshStandardMaterial({ map: rep(fl, 4, 3), roughness: .3 }));
  const MIR = plane(12, 7, new THREE.MeshStandardMaterial({ color: 0x9ab0c8, roughness: .02, metalness: .95 }), g, 0, 8, -11.75); box(12.8, 7.8, .3, m.brass, .1, g, 0, 8, -11.85); for (let k = 0; k < 6; k++) sphere(.3, m.bulb, g, -6 + k * 2.4, 12.2, -11.5, 8, 6);
  box(14, .5, 2.4, mat(0x1a1a22), .05, g, 0, 4.2, -10.6); for (let k = 0; k < 9; k++) cyl(.3, .3, .9 + (k % 3) * .3, mat([0x2a4a6a, 0xf4f4f4, 0x1a1a1a, 0xd8b040, 0x8ab8d8][k % 5], { roughness: .3 }), 10, g, -5 + k * 1.2, 4.9 + (k % 3) * .15, -10.6);
  const CH = G(g, 0, 0, -3); cyl(1.6, 1.8, .4, mat(0xc8ccd4, { metalness: .9, roughness: .2 }), 18, CH, 0, .2, 0); cyl(.4, .4, 2.2, mat(0xc8ccd4, { metalness: .9 }), 10, CH, 0, 1.3, 0); box(4.2, 1, 4, mat(0x1a1a22, { roughness: .4 }), .4, CH, 0, 2.9, 0); box(4.2, 5, 1, mat(0x1a1a22, { roughness: .4 }), .4, CH, 0, 5.6, 1.7); for (const s of [-1, 1]) box(.7, .6, 3.6, mat(0x1a1a22), .2, CH, s * 2.2, 4, 0);
  const pl = textPlane(5, 6.4, 250, 320, (c, w, h) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b860'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); tx(c, 'PREISE', w / 2, 40, 36, '#f2d890');
    [['Schnitt', '25 €'], ['Waschen', '12 €'], ['Blond', '85 €'], ['Schwarz', '120 €'], ['Bart', '15 €']].forEach(([a, b], i) => { c.font = `700 26px ${FONT}`; c.textAlign = 'left'; c.fillStyle = i === 3 ? '#ffffff' : '#c8c8d0'; c.fillText(a, 22, 96 + i * 44); c.textAlign = 'right'; c.fillText(b, w - 22, 96 + i * 44); }); }, .4); pl.position.set(-15.7, 8.6, -3); pl.rotation.y = PI / 2; g.add(pl);
  const BOWL = G(g); cyl(.9, .6, .7, mat(0x1a1a1a, { roughness: .3 }), 14, BOWL, 0, .35, 0); cyl(.8, .8, .05, mat(0x050505, { roughness: .1 }), 14, BOWL, 0, .68, 0); box(.15, .15, 1.8, mat(0x2a2a2a), .03, BOWL, .4, .9, .4).rotation.x = -.6;
  const pole = G(g, 14.5, 7, -8); cyl(.6, .6, 4, new THREE.MeshStandardMaterial({ map: T(64, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#2a5ab8' : '#f4f4f4'; c.fillRect(0, i * 8, w, 8); } }), roughness: .3 }), 14, pole, 0, 0, 0);
  return { g: shade(g), CH, BOWL, MIR }; }
// despacho del Rathaus (X): suelo de tablones (por donde suben las grietas), mesa grande, banderas, retrato, ventana alta con barrotes, puerta
export function amtszimmer(scene, X) { const m = mats(); const wall = new THREE.MeshStandardMaterial({ map: rep(T(128, 128, (c, w, h) => { c.fillStyle = '#2a3a4a'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 8; i++) c.fillRect(i * 16, 0, 6, h); }), 6, 2), roughness: .9 });
  const g = room(scene, X, 34, 28, 17, wall, new THREE.MeshStandardMaterial({ map: rep(PLANK, 5, 5), roughness: .55 })); box(34, 5, .5, new THREE.MeshStandardMaterial({ map: rep(WOODT, 6, 1), roughness: .7 }), .05, g, 0, 2.5, -13.7);
  const WIN = G(g, -6, 10, -13.8); plane(6, 6, new THREE.MeshBasicMaterial({ color: 0x0e1a34 }), WIN, 0, 0, -.1); for (let k = 0; k < 5; k++) box(.2, 6, .3, m.iron, 0, WIN, -2.4 + k * 1.2, 0, .1); const fr = mat(0xd8d2c2); for (const [w, h, x, y] of [[7, .5, 0, 3.2], [7, .5, 0, -3.2], [.5, 7, -3.3, 0], [.5, 7, 3.3, 0]]) box(w, h, .6, fr, .05, WIN, x, y, .1);
  const D = G(g, 10, 0, 4); const DOOR = G(D, 0, 0, 0); box(.4, 10, 5.6, m.doors[0], .05, DOOR, 0, 5, -2.8);
  const desk = G(g, 4, 0, -6); box(12, .6, 5, new THREE.MeshStandardMaterial({ map: rep(WOODT, 2, 1), roughness: .5, color: 0x8a6a4a }), .1, desk, 0, 4.4, 0); box(11.6, 4.2, .4, new THREE.MeshStandardMaterial({ map: rep(WOODT, 2, 1), color: 0x7a5a3a }), .05, desk, 0, 2.2, 2.3);
  box(3.4, .4, 2.4, mat(0x2a6a4a, { roughness: .9 }), .05, desk, -2, 4.9, 0); for (let k = 0; k < 4; k++) box(2.2, .3, 3, mat(0xf4f0e4), .02, desk, 3 + (k % 2) * .2, 4.9 + k * .3, .2);
  const port = textPlane(5, 6, 150, 180, (c, w, h) => { c.fillStyle = '#5a4a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2a3a'; c.fillRect(12, 12, w - 24, h - 24); c.fillStyle = '#f0c4a2'; c.fillRect(50, 40, 50, 56); c.fillStyle = '#1a1a1a'; c.fillRect(40, 20, 70, 26); c.fillStyle = '#2a2a4a'; c.fillRect(30, 100, 90, 70); c.fillStyle = '#d9b860'; c.fillRect(64, 104, 22, 50); }); port.position.set(6, 10.5, -13.4); g.add(port);
  for (const s of [-1, 1]) { const f = G(g, 4 + s * 9, 0, -12); cyl(.15, .15, 12, m.brass, 6, f, 0, 6, 0); const fl = textPlane(3.6, 4.4, 72, 88, (c, w, h) => { c.fillStyle = '#2a5ab8'; c.fillRect(0, 0, w, h / 2); c.fillStyle = '#f4f2ec'; c.fillRect(0, h / 2, w, h / 2); }); fl.position.set(1.8, 9, 0); fl.material.side = THREE.DoubleSide; f.add(fl); }
  const chair = G(g, 4, 0, -9.6); box(3.4, .6, 3.4, mat(0x3a2418), .2, chair, 0, 3, 0); box(3.4, 5, .6, mat(0x3a2418), .2, chair, 0, 5.6, -1.4); for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) box(.4, 3, .4, mat(0x2a1a10), 0, chair, x, 1.5, z);
  const lamp = G(g, 0, 15, 0); cyl(.05, .05, 2, m.iron, 4, lamp, 0, 0, 0); const LB = cyl(1.4, .3, 1, glowM(0xffd090, 1.2), 12, lamp, 0, -1.2, 0);
  return { g: shade(g), DOOR, WIN, desk }; }
// el pozo por dentro (X): tubo de piedra mirando hacia abajo; ojos rojos en el fondo
export function schacht(scene, X) { const g = G(scene, X); const tube = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 120, 28, 1, true), new THREE.MeshStandardMaterial({ map: rep(STONE, 5, 14), roughness: .95, side: THREE.BackSide, color: 0x8a8a90 })); tube.position.y = -60; g.add(tube);
  const water = cyl(5.9, 5.9, .2, new THREE.MeshStandardMaterial({ color: 0x050a10, roughness: .02, metalness: .9 }), 28, g, 0, -110, 0);
  const EYES = G(g, 0, -108, 0); const em = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a10).multiplyScalar(4), toneMapped: false }); const eyes = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), em); e.position.set(s * 2.1, 0, 0); e.scale.set(1.3, .5, .6); EYES.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: 0x140000 })); p.position.set(0, .7, 0); p.scale.set(.16, .5, .8); e.add(p); return e; });
  const EL = new THREE.PointLight(0xff2010, 0, 60, 1.4); EL.position.set(0, -100, 0); g.add(EL);
  return { g: shade(g), EYES, eyes, EL, water }; }

// ---------- GRIETAS ROJAS (parche de materiales) ----------
export const CRK = { uC: { value: new THREE.Vector2(0, 0) }, uR: { value: 0 }, uTint: { value: 1 }, uGlow: { value: 2.2 }, uTime: { value: 0 }, uScale: { value: .11 } };
const CRK_FN = `
uniform vec2 uC; uniform float uR, uTint, uGlow, uTime, uScale; varying vec3 vWP;
vec3 crkH(vec3 p){ p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453); }
float crkE(vec3 x){ vec3 n = floor(x), f = fract(x); float d1 = 8., d2 = 8.; for(int k=-1;k<=1;k++) for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec3 g = vec3(float(i),float(j),float(k)); vec3 r = g + crkH(n+g) - f; float d = dot(r,r); if(d<d1){ d2=d1; d1=d; } else if(d<d2) d2=d; } return sqrt(d2)-sqrt(d1); }
`;
export function crackify(root) { const seen = new Set(); root.traverse(o => { if (!o.isMesh || !o.material || Array.isArray(o.material)) return; const m = o.material; if (seen.has(m) || !(m.isMeshStandardMaterial) || m.userData.noCrack) return; seen.add(m);
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, CRK);
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = CRK_FN + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  { float dd = length(vWP.xz - uC); float wob = sin(vWP.x*.11 + vWP.z*.07)*5. + sin(vWP.z*.23 - vWP.x*.05)*3.; float mk = 1.0 - smoothstep(uR - 8.0, uR, dd + wob);
    if (mk > 0.001) { vec3 q = vWP * uScale; float e1 = crkE(q), e2 = crkE(q * 3.1 + 7.3); float cr = (1.0 - smoothstep(0.0, 0.045, e1)) + (1.0 - smoothstep(0.0, 0.03, e2)) * .45;
      float lum = dot(diffuseColor.rgb, vec3(.3,.55,.15)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lum*1.25+.06, lum*.2, lum*.17), mk * uTint);
      float pulse = .75 + .25*sin(uTime*3.0 + e1*30.0 + vWP.y*.3); float front = exp(-abs(dd + wob - uR + 3.0) * .35) * step(uR, 9000.0);
      totalEmissiveRadiance += vec3(1.0, .07, .03) * (cr * mk * uGlow * pulse + front * cr * 2.0); } }`); };
  m.customProgramCacheKey = () => 'crk1'; m.needsUpdate = true; }); }
// la grieta como objeto suelto (para el suelo del despacho): no hace falta, el despacho también se parchea.
export { bake, COBBLE, STONE, PLANK, plaster, T as texT, rep as repT };
