// DRAUSSEN — mundo propio: «Sonnenfeld», barrio de casas de madera de colores con porche (parecido al original, no igual:
// otros colores, tejados de pizarra, persianas enrollables alemanas, buzones amarillos, setos, farolas de forja),
// el Spielplatz con la Wippe, y atrezo (gato, cochecito con bebé, walkie-talkie, Milka, globos de corazón, calendario…).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex } from './props.js';
import { FONT } from './sets.js';

const PI = Math.PI;
const rep = (t, a, b) => { t.repeat.set(a, b); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.4) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };

// ---------- texturas ----------
const sidingT = (a, seed = 1) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(seed);
  for (let y = 0; y < h; y += 16) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, y + 13, w, 3); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(0, y, w, 2); for (let k = 0; k < 3; k++) { c.fillStyle = `rgba(0,0,0,${(r() * .06).toFixed(3)})`; c.fillRect(r() * w, y + 2, 40 + r() * 80, 11); } } }, true);
const shingleT = (a, b) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(7);
  for (let y = 0; y < h; y += 20) for (let x = (y / 20) % 2 ? -16 : 0; x < w; x += 32) { c.fillStyle = r() > .5 ? a : b; c.fillRect(x + 1, y + 1, 30, 18); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y + 17, 32, 3); } }, true);
const brickT = () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d8d0c4'; c.fillRect(0, 0, w, h); const r = RNG(3); for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < w; x += 32) { c.fillStyle = ['#9a4a34', '#a85a3e', '#8a3e2c', '#b0644a'][Math.floor(r() * 4)]; c.fillRect(x + 1, y + 1, 30, 14); } }, true);
const asphaltT = () => noiseTex('#3a3d44', ['#34373e', '#41444c', '#2e3138', '#4a4d55'], 9000, 2, 1);
const grassT = () => noiseTex('#3f8a3a', ['#367a32', '#4a9a42', '#3a8236', '#55a44a'], 7000, 2, 1);
const pavT = () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#c8c4bc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let k = 0; k <= 4; k++) { c.beginPath(); c.moveTo(0, k * 32); c.lineTo(w, k * 32); c.stroke(); c.beginPath(); c.moveTo(k * 32, 0); c.lineTo(k * 32, h); c.stroke(); } }, true);
const slatT = (a) => canvasTex(64, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, y + 6, w, 2); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, y, w, 1); } }, true);

// colores de fachada (más pastel y cálidos que el original; ninguno repetido seguido)
const WALL = ['#e8b04a', '#d8564a', '#6a9ad8', '#8ac8a8', '#f2a6b8', '#f2e2b8', '#9a86c8', '#e88a4a', '#a8c86a', '#5ab0c0'];
const TRIM = 0xfaf6ee;
const ROOF = [['#3a3e4a', '#2e323c'], ['#5a3a2e', '#4a2e24'], ['#2e4a3e', '#243c32'], ['#4a4a52', '#3a3a42']];
const SHUT = [0x2a4a7a, 0x1e5a3a, 0x7a2a2a, 0x2a2a32, 0xffffff, 0x3a6a8a];
const DOORC = [0xc8302a, 0x2a5aa8, 0x2a7a4a, 0xf4c83a, 0x6a3a8a, 0x1a1a22, 0xf4f4f4];

// prisma triangular (hastial) de ancho w, alto h, fondo d (centrado en x, base en y = 0)
function gable(w, h, d, m) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); geo.translate(0, 0, -d / 2); return new THREE.Mesh(geo, m); }

// ventana: marco blanco, cristal con luz cálida (emisivo) y cruz, contraventanas y PERSIANA ENROLLABLE (roll: 0 = arriba, 1 = bajada)
function fenster(p, x, y, z, ww, wh, shutCol, light, rolls, lights, o = {}) { const f = G(p, x, y, z); const tm = mat(TRIM, { roughness: .5 });
  const gl = new THREE.MeshStandardMaterial({ color: light ? 0xffd48a : 0x2a3a5a, emissive: light ? 0xffa850 : 0x101830, emissiveIntensity: light ? 1.25 : .3, roughness: .2, metalness: .1 }); const pane = plane(ww, wh, gl, f, 0, 0, .06, 0); lights.push(pane);
  // cortinas dentro (silueta) para dar profundidad
  for (const s of [-1, 1]) plane(ww * .22, wh, mat(light ? 0xfff0d8 : 0x3a4a6a, { roughness: 1, emissive: light ? 0xffb870 : 0, emissiveIntensity: light ? .5 : 0 }), f, s * ww * .39, 0, .08, 0);
  box(ww + .7, .45, .55, tm, .05, f, 0, -wh / 2 - .1, .25); box(ww + .5, .35, .4, tm, .05, f, 0, wh / 2 + .1, .2); for (const s of [-1, 1]) box(.35, wh + .3, .4, tm, .03, f, s * (ww / 2 + .05), 0, .2); box(ww, .2, .2, tm, .02, f, 0, 0, .15); box(.2, wh, .2, tm, .02, f, 0, 0, .15);
  if (shutCol != null) for (const s of [-1, 1]) { const sh = box(ww * .42, wh + .2, .2, mat(0xffffff, { map: rep(slatT('#' + shutCol.toString(16).padStart(6, '0')), 1, 1), roughness: .6 }), .04, f, s * (ww / 2 + ww * .26), 0, .2); }
  // persiana: caja arriba + lamas que bajan (escala y desde arriba)
  const box_ = box(ww + .5, .7, .7, tm, .1, f, 0, wh / 2 + .6, .3); const R = G(f, 0, wh / 2 + .25, .18); const slat = box(ww - .1, 1, .12, mat(0xffffff, { map: rep(slatT('#d8d4cc'), 1, Math.max(1, wh / 2)), roughness: .55 }), 0, R, 0, -.5, 0); R.scale.y = .001; R.userData.wh = wh; R.visible = false; rolls.push(R);
  if (o.box) box(ww + .4, .6, 1.1, mat(0x7a4a2a, { roughness: .8 }), .05, f, 0, -wh / 2 - .6, .7), [-1, 0, 1].forEach(k => sphere(.35, mat([0xe8202a, 0xffd23f, 0xff6ab0][(k + 2) % 3], { roughness: .7 }), f, k * ww * .3, -wh / 2 - .1, .8, 8, 6));
  return f; }
export function setRoll(R, k) { R.visible = k > .01; R.scale.y = Math.max(.001, k * R.userData.wh); }

// casa de madera con porche. Frente mirando +z (en local). Devuelve {g, door (pivote), inner, rolls, lights, lamp, front (Vector3 local del felpudo)}
export function vHaus(parent, ci, o = {}) { const lite = !!o.lite; const r = RNG(ci * 13 + 5); const wid = o.wid ?? 18 + (ci % 3) * 2, d = 16, floors = o.floors ?? (ci % 4 === 2 ? 1 : 2), fh = 7.4, base = 1.2, Hh = floors * fh;
  const g = G(parent); const wc = WALL[ci % WALL.length], wm = mat(0xffffff, { map: rep(sidingT(wc, ci), wid / 8, Hh / 8), roughness: .75 }), tm = mat(TRIM, { roughness: .5 });
  const [ra, rb] = ROOF[ci % ROOF.length]; const rm = mat(0xffffff, { map: rep(shingleT(ra, rb), wid / 6, 3), roughness: .8 });
  box(wid + .6, base, d + .6, mat(0xffffff, { map: rep(brickT(), wid / 4, 1), roughness: .9 }), .05, g, 0, base / 2, 0);
  box(wid, Hh, d, wm, .05, g, 0, base + Hh / 2, 0);
  // esquineras y cornisa blancas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.6, Hh, .6, tm, .05, g, sx * wid / 2, base + Hh / 2, sz * d / 2);
  box(wid + 1, .6, d + 1, tm, .05, g, 0, base + Hh + .3, 0); if (floors > 1) box(wid + .2, .35, d + .2, tm, .04, g, 0, base + fh, 0);
  // tejado a dos aguas con la cumbrera a lo largo de z (hastial al frente, como en el original) + ventana redonda del desván
  const rh = wid * .42, top = base + Hh + .6; const gb = gable(wid, rh, d, wm); gb.position.y = top; g.add(gb);
  const sl = Math.hypot(wid / 2, rh), ang = Math.atan2(rh, wid / 2); for (const s of [-1, 1]) { const rs = box(sl + 1.2, .5, d + 2.4, rm, .08, g, s * wid / 4, top + rh / 2 + .3, 0); rs.rotation.z = -s * ang; }
  box(.7, .7, d + 2.6, mat(ra), .1, g, 0, top + rh + .45, 0);
  for (const s of [-1, 1]) { const tr = box(sl + 1.1, .35, .35, tm, .03, g, s * wid / 4, top + rh / 2 + .1, d / 2 + 1.2); tr.rotation.z = -s * ang; }
  const LIGHTS = [], ROLLS = [];
  { const rw = G(g, 0, top + rh * .42, d / 2 + .05); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, .22, 8, 24), tm); ring.position.z = .1; rw.add(ring); const c = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffb850, emissiveIntensity: r() < .6 ? 1.3 : .2, roughness: .3 })); c.position.z = .06; rw.add(c); LIGHTS.push(c); }
  // chimenea
  if (!lite || ci % 2) box(2, 6, 2, mat(0xffffff, { map: rep(brickT(), 1, 2), roughness: .9 }), .05, g, wid * .28, top + rh * .5 + 2, -d * .15);
  // ventanas: planta baja a la derecha de la puerta (2) y arriba (2–3); también en los laterales
  const sc = SHUT[ci % SHUT.length]; const DX = -wid * .2;
  const lit = () => r() < .78;
  fenster(g, wid * .22, base + 3.8, d / 2, 4.2, 4.4, sc, lit(), ROLLS, LIGHTS, { box: ci % 3 === 0 });
  if (floors > 1) for (const x of (wid > 19 ? [-wid * .3, 0, wid * .3] : [-wid * .24, wid * .24])) fenster(g, x, base + fh + 3.6, d / 2, 3.6, 4.2, sc, lit(), ROLLS, LIGHTS, { box: ci % 2 === 1 });
  if (!lite) for (const s of [-1, 1]) { const f = fenster(g, s * wid / 2, base + 3.8, -1, 3.4, 3.8, null, lit(), ROLLS, LIGHTS); f.rotation.y = s * PI / 2; if (floors > 1) { const f2 = fenster(g, s * wid / 2, base + fh + 3.6, -1, 3.4, 3.8, null, lit(), ROLLS, LIGHTS); f2.rotation.y = s * PI / 2; } }
  // puerta con bisagra (pivote a la izquierda); hueco con luz cálida detrás
  const inner = plane(3.4, 6.2, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.45, .95), toneMapped: false }), g, DX, base + 3.1, d / 2 + .03, 0);
  for (const s of [-1, 1]) box(.5, 7, .6, tm, .05, g, DX + s * 2.05, base + 3.5, d / 2 + .15); box(4.6, .6, .6, tm, .05, g, DX, base + 7.1, d / 2 + .15);
  const door = G(g, DX - 1.7, base, d / 2 + .2); const dc = DOORC[(ci * 3 + 1) % DOORC.length]; const dm = mat(dc, { roughness: .4 });
  box(3.4, 6.4, .3, dm, .05, door, 1.7, 3.2, 0); for (const yy of [1.7, 4.6]) box(2.4, 2.2, .1, mat(dc, { roughness: .4, emissive: 0x000000 }), .04, door, 1.7, yy, .2);
  plane(1.6, .8, glowM(0xffd08a, 1.1), door, 1.7, 5.9, .17, 0); const knob = G(door, 3.0, 3.1, .3); sphere(.2, mat(0xd9a531, { metalness: .85, roughness: .25 }), knob, 0, 0, 0, 10, 8); box(.7, .14, .14, mat(0xd9a531, { metalness: .85, roughness: .25 }), .04, knob, -.28, 0, .14);
  // porche: tarima, columnas, barandilla, techo, escalones, lámpara, felpudo, macetas
  const pw = Math.min(wid * .7, 14), pd = 5, pc = DX + 1.6; const pm = mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#8a5a36' : '#9a6a40'; c.fillRect(i * 8, 0, 8, h); } }), pw / 3, 1), roughness: .7 });
  box(pw, .5, pd, pm, .05, g, pc, base - .05, d / 2 + pd / 2);
  if (!lite) { for (const x of [-pw / 2 + .4, pw / 2 - .4]) box(.6, 6.6, .6, tm, .05, g, pc + x, base + 3.3, d / 2 + pd - .4);
    box(pw + .8, .5, pd + .8, tm, .05, g, pc, base + 6.8, d / 2 + pd / 2); const pr = box(pw + 1, .3, pd + 1.6, mat(ra, { roughness: .8 }), .05, g, pc, base + 7.2, d / 2 + pd / 2 + .2); pr.rotation.x = -.12;
    for (const s of [-1, 1]) { const rx = s < 0 ? pc - pw / 2 + .4 : pc + pw / 2 - .4; box(.3, .3, pd - .6, tm, .02, g, rx, base + 2.5, d / 2 + pd / 2); for (let k = 0; k < 6; k++) box(.18, 2.1, .18, tm, .01, g, rx, base + 1.3, d / 2 + .6 + k * (pd - 1.2) / 5); }
    for (const x of [-pw / 2 + 2.2, pw / 2 - 2.2]) { if (Math.abs(x - (DX - pc)) < 2.2) continue; box(Math.max(1, pw / 2 - 3.4), .3, .3, tm, .02, g, pc + x + (x < 0 ? -1 : 1) * .2, base + 2.5, d / 2 + pd - .4); }
    for (let k = 0; k < 3; k++) box(4.2, .4, 1.1, pm, .03, g, DX, base - .45 - k * .38 + .2 - .2, d / 2 + pd + .5 + k * 1.05);
    plane(2.6, 1.6, mat(0x8a4a2a, { roughness: 1 }), g, DX, base + .22, d / 2 + 1.6);
    for (const x of [DX + 3, DX - 3]) { const pot = G(g, x, base + .2, d / 2 + pd - 1); cyl(.6, .45, 1, mat(0xb85a2a, { roughness: .7 }), 10, pot, 0, .5, 0); sphere(.85, mat(0x2f7a3a, { roughness: .9 }), pot, 0, 1.5, 0, 8, 6); for (let j = 0; j < 4; j++) sphere(.22, mat([0xe8202a, 0xffd23f, 0xff6ab0, 0xffffff][j]), pot, Math.cos(j * 1.6) * .6, 1.9, Math.sin(j * 1.6) * .6, 6, 4); }
    // mecedora o banco en el porche
    if (ci % 3 === 1) { const b = G(g, pc + pw / 2 - 2.4, base + .2, d / 2 + 2.2); box(3.2, .3, 1.3, tm, .05, b, 0, 1.4, 0); box(3.2, 1.6, .25, tm, .05, b, 0, 2.3, -.6); for (const s of [-1, 1]) box(.25, 1.4, 1.2, tm, .03, b, s * 1.5, .7, 0); }
  }
  const lamp = sphere(.42, glowM(0xffe0a0, 2.4), g, DX + 2.8, base + 5.6, d / 2 + .6, 10, 8); lamp.castShadow = false; box(.25, .7, .25, mat(0x1a1a1e), .04, g, DX + 2.8, base + 6.2, d / 2 + .4);
  // número de casa
  const nr = textPlane(1.4, .8, 84, 48, (c, w, h) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `700 36px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(o.nr ?? (ci * 2 + 1)), w / 2, h / 2 + 2); }); nr.position.set(DX + 2.8, base + 4.6, d / 2 + .06); g.add(nr);
  // hueco de la gatera en la puerta (solo si o.flap)
  return { g, door, inner, rolls: ROLLS, lights: LIGHTS, lamp, wid, d, base, DX, pd, front: new THREE.Vector3(DX, base, d / 2 + pd + 2.5) }; }

// farola de forja con farolillo cálido
export function laterneV(parent, x, z) { const g = G(parent, x, 0, z); const k = mat(0x1e2026, { metalness: .6, roughness: .4 }); cyl(.22, .32, 10, k, 8, g, 0, 5, 0); cyl(.5, .6, .6, k, 8, g, 0, .3, 0);
  const arm = box(2.4, .2, .2, k, .04, g, 1.1, 10, 0); const lb = G(g, 2.2, 9.2, 0); box(1, .2, 1, k, .04, lb, 0, .8, 0); const L = box(.8, 1.1, .8, glowM(0xffd890, 2.2), .1, lb, 0, .1, 0); L.castShadow = false; g.userData.bulb = L; g.userData.head = lb; return g; }
// buzón amarillo (alemán), cubo de basura, seto, arbusto con flores, árbol de copa redonda
const mailbox = (p, x, z, ry) => { const g = G(p, x, 0, z); g.rotation.y = ry; cyl(.12, .12, 3, mat(0x4a4a52), 6, g, 0, 1.5, 0); box(1.4, 1, .9, mat(0xffc81a, { roughness: .4 }), .2, g, 0, 3.2, 0); box(.9, .12, .1, mat(0x1a1a1a), .02, g, 0, 3.4, .46); return g; };
const bin = (p, x, z, col) => { const g = G(p, x, 0, z); box(1.8, 2.8, 1.8, mat(col, { roughness: .5 }), .2, g, 0, 1.4, 0); box(2, .3, 2, mat(col, { roughness: .5 }), .1, g, 0, 2.95, 0); for (const s of [-1, 1]) { const w = cyl(.3, .3, .2, mat(0x1a1a1a), 10, g, s * .7, .3, -.95); w.rotation.z = PI / 2; } return g; };
const hedge = (p, x, z, l, ry = 0) => { const h = box(l, 2, 1.6, mat(0x2e6a2e, { roughness: .95 }), .6, p, x, 1, z); h.rotation.y = ry; return h; };
export function baum(p, x, z, s = 1, col = 0x3a7a34) { const g = G(p, x, 0, z); g.scale.setScalar(s); cyl(.5, .7, 7, mat(0x6a4224, { roughness: .9 }), 8, g, 0, 3.5, 0); const r = RNG(Math.floor(x * 7 + z)); for (let k = 0; k < 6; k++) sphere(2.4 + r() * 1.2, mat(col, { roughness: .95, flatShading: true }), g, (r() - .5) * 3.4, 8 + r() * 3, (r() - .5) * 3.4, 7, 5); return g; }
const bush = (p, x, z, col = 0x2f7a3a) => { const g = G(p, x, 0, z); sphere(1.2, mat(col, { roughness: .95, flatShading: true }), g, 0, .9, 0, 7, 5); sphere(.9, mat(col, { roughness: .95, flatShading: true }), g, .9, .7, .2, 7, 5); for (let j = 0; j < 4; j++) sphere(.2, mat([0xe8202a, 0xffd23f, 0xff6ab0, 0xffffff][j]), g, Math.cos(j * 1.6) * 1, 1.5, Math.sin(j * 1.6) * 1, 6, 4); return g; };
const car = (p, x, z, ry, col) => { const g = G(p, x, 0, z); g.rotation.y = ry; const m = mat(col, { roughness: .3, metalness: .4 }), gl = mat(0x1a2a3a, { roughness: .1, metalness: .6 }); box(4.2, 1.6, 9, m, .5, g, 0, 1.6, 0); box(3.8, 1.4, 4.6, m, .4, g, 0, 3, -.4); box(3.9, 1.1, 4.4, gl, .3, g, 0, 3.05, -.4); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const w = cyl(.85, .85, .6, mat(0x1a1a1a), 14, g, sx * 2, .85, sz * 3); w.rotation.z = PI / 2; } for (const s of [-1, 1]) box(.8, .4, .1, glowM(0xfff0c0, .4), .05, g, s * 1.4, 1.9, 4.5); return g; };

// ---------- SONNENFELD (X): calle de asfalto a lo largo de z (x ∈ ±10), aceras x ∈ ±[10, 14], césped hasta las casas;
// casas con la fachada en x = ±(24 + d/2)… (frente a x = ±24 mirando a la calle). Hueco en la izquierda (z ∈ [-150, -96]) para el Spielplatz.
// Calles paralelas detrás (x = ±80, ±136) con casas «lite» para los planos aéreos.
export function sonnenfeld(scene, X = 0) { const g = G(scene, X); const r = RNG(31);
  plane(3000, 3000, mat(0xffffff, { map: rep(grassT(), 300, 300), roughness: 1 }), g, 0, -.05, -100);
  const street = (x) => { plane(20, 520, mat(0xffffff, { map: rep(asphaltT(), 4, 100), roughness: .75, metalness: .05 }), g, x, .02, -100);
    for (let z = 150; z > -360; z -= 12) plane(.5, 5, mat(0xf4f0e0, { roughness: .6 }), g, x, .04, z);
    for (const s of [-1, 1]) { box(.8, .5, 520, mat(0xb8b4ac, { roughness: .8 }), .05, g, x + s * 10.2, .25, -100); plane(3.6, 520, mat(0xffffff, { map: rep(pavT(), 1, 140), roughness: .8 }), g, x + s * 12.4, .3, -100); } };
  street(0); for (const x of [-80, 80, -136, 136]) street(x);
  // cruces
  for (const z of [140, -340]) plane(300, 20, mat(0xffffff, { map: rep(asphaltT(), 60, 4), roughness: .75 }), g, 0, .03, z);
  const HOUSES = [], LAMPS = [], ROLLS = [], LIGHTS = [], LAMPP = [], FURN = [];
  const parkZ = [-150, -96];
  let ci = 0;
  for (const side of [-1, 1]) { let z = 128; let k = side > 0 ? 5 : 0;
    while (z > -330) { const wid = 18 + ((k * 7) % 3) * 2; const zc = z - wid / 2;
      if (side < 0 && zc - wid / 2 < parkZ[1] + 3 && zc + wid / 2 > parkZ[0] - 3) { z -= wid + 7; k++; continue; }
      const h = vHaus(g, k, { wid, nr: side < 0 ? 2 * HOUSES.length + 2 : 2 * HOUSES.length + 1 }); h.g.position.set(side * (24 + h.d / 2), 0, zc); h.g.rotation.y = side < 0 ? PI / 2 : -PI / 2; h.side = side; h.zc = zc; h.doorZ = side < 0 ? zc - h.DX : zc + h.DX; HOUSES.push(h); ROLLS.push(...h.rolls); LIGHTS.push(...h.lights); LAMPP.push(h.lamp);
      // camino de losas, buzón, cubos, setos, arbustos, coche en la entrada
      const fx = side * 24, dz = zc + side * 0 - (side < 0 ? -h.DX : h.DX); const wx = side * 14.2;
      plane(2.6, 1, mat(0xffffff, { map: rep(pavT(), 1, 1), roughness: .8 }), g, 0, 0, 0).visible = false;
      const path = plane(Math.abs(fx - wx) - h.pd, 3, mat(0xffffff, { map: rep(pavT(), 3, 1), roughness: .8 }), g, (fx + wx) / 2 - side * h.pd / 2, .06, side < 0 ? zc - h.DX : zc + h.DX);
      FURN.push(mailbox(g, side * 15, (side < 0 ? zc - h.DX : zc + h.DX) + 3, side < 0 ? PI / 2 : -PI / 2));
      if (k % 2 === 0) FURN.push(bin(g, side * 15.5, zc + side * (wid / 2 - 2), [0x3a4a3a, 0x4a4a52, 0x2a4a7a][k % 3]));
      FURN.push(hedge(g, side * 16.2, zc + (side < 0 ? -1 : 1) * (wid * .3), wid * .3, 0));
      for (const q of [-1, 1]) FURN.push(bush(g, side * 22.6, zc + q * (wid * .38), [0x2f7a3a, 0x3a8a2a, 0x2a6a3a][k % 3]));
      if (k % 3 === 1) FURN.push(car(g, side * 19, zc + (side < 0 ? 1 : -1) * (wid / 2 + 3.5) * 0 + (side < 0 ? -1 : 1) * (wid / 2 - 3), side < 0 ? PI / 2 : -PI / 2, [0xd8323a, 0x2a5aa8, 0xf4f4f4, 0x2a2a2a][k % 4]));
      if (k % 2 === 1) FURN.push(baum(g, side * 18.5, z + 2.5, .9 + r() * .3, [0x3a7a34, 0x4a8a3a, 0x2e6a2e][k % 3]));
      z -= wid + 7; k++; ci++; }
  }
  for (let z = 120; z > -330; z -= 30) for (const s of [-1, 1]) { const l = laterneV(g, s * 11, z + (s > 0 ? 15 : 0)); l.rotation.y = s > 0 ? PI : 0; LAMPS.push(l); }
  // calles de detrás: casas lite (de espaldas a nuestra calle) + árboles
  const BACK = [];
  for (const [sx, side] of [[-80, 1], [-80, -1], [80, 1], [80, -1], [-136, 1], [136, -1]]) { let z = 128, k = Math.abs(sx) + (side > 0 ? 3 : 0);
    while (z > -330) { const wid = 18 + (k % 3) * 2, zc = z - wid / 2; if (sx === -80 && side > 0 && zc - wid / 2 < parkZ[1] + 3 && zc + wid / 2 > parkZ[0] - 3) { z -= wid + 8; k++; continue; } const h = vHaus(g, k, { wid, lite: true }); h.g.position.set(sx + side * (24 + h.d / 2), 0, zc); h.g.rotation.y = side < 0 ? PI / 2 : -PI / 2; BACK.push(h); LIGHTS.push(...h.lights); if (k % 2) baum(g, sx + side * 18, z + 3, 1); z -= wid + 8; k++; } }
  for (let k = 0; k < 120; k++) { const x = (r() - .5) * 600, z = 200 - r() * 600; if (Math.abs(x) < 160) continue; baum(g, x, z, 1 + r() * .6, [0x2e5a2e, 0x3a6a34, 0x2a5030][k % 3]); }
  // casas lejanas en el horizonte (bloques con tejado, luces) para que no quede «monte» vacío
  for (let k = 0; k < 70; k++) { const x = (r() - .5) * 900, z = -380 - r() * 500; const hg = G(g, x, 0, z); const w = 14 + r() * 8, hh = 10 + r() * 10; box(w, hh, 14, mat(new THREE.Color(WALL[k % WALL.length]).multiplyScalar(.7).getHex(), { roughness: .9 }), .05, hg, 0, hh / 2, 0); const gb = gable(w, w * .4, 15, mat(0x3a3e4a, { roughness: .9 })); gb.position.y = hh; hg.add(gb); for (let j = 0; j < 3; j++) plane(2, 2.6, glowM(0xffb860, r() < .7 ? 1.2 : .1), hg, -w / 3 + j * w / 3, hh * .55, 7.05, 0); }
  return { g: shade(g), HOUSES, LAMPS, ROLLS, LIGHTS, LAMPP, BACK, parkZ, FURN }; }

// ---------- SPIELPLATZ (en el hueco izquierdo de Sonnenfeld, centro en (-40, -123)): Wippe, Rutsche, Schaukel, Sandkasten, Bänke, Zaun ----------
export function spielplatz(parent, cx = -40, cz = -123) { const g = G(parent, cx, 0, cz);
  plane(46, 50, mat(0xffffff, { map: rep(noiseTex('#c87a4a', ['#b86a3e', '#d48a56', '#a85e36'], 4000, 3, 1), 8, 8), roughness: 1 }), g, 0, .07, 0);
  const fm = mat(0xf4f4f4, { roughness: .5 }); for (let z = -24; z <= 24; z += 2) { if (Math.abs(z) < 3) continue; box(.25, 2.4, .25, fm, .02, g, 23, 1.2, z); } box(.25, .25, 48, fm, .02, g, 23, 2.2, 0); box(.25, .25, 48, fm, .02, g, 23, 1, 0);
  // Wippe (balancín) a lo largo de z: pivote WIPPE (rotation.x), asientos en ±5,5
  const W = G(g, 8, 0, 4); const yel = mat(0xffd23f, { roughness: .4 }), red = mat(0xe8323a, { roughness: .4 }), blu = mat(0x2a6ad8, { roughness: .4 });
  box(1.2, 2, 1.2, red, .2, W, 0, 1, 0); const WP = G(W, 0, 2.1, 0); box(.9, .4, 13, yel, .15, WP, 0, 0, 0); for (const s of [-1, 1]) { box(1.6, .3, 1.8, blu, .1, WP, 0, .35, s * 5.6); const hd = G(WP, 0, .3, s * 4.4); cyl(.1, .1, 1.6, red, 6, hd, -.6, .8, 0); cyl(.1, .1, 1.6, red, 6, hd, .6, .8, 0); const bar = cyl(.1, .1, 1.4, red, 6, hd, 0, 1.6, 0); bar.rotation.z = PI / 2; }
  // Rutsche (tobogán) con escalera y torre
  const R = G(g, -8, 0, -10); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.5, 7, .5, red, .05, R, sx * 2.2, 3.5, sz * 2.2); box(5, .4, 5, mat(0x8a5a36), .05, R, 0, 5, 0); const roof = gable(5.6, 2, 5.6, blu); roof.position.y = 7; R.add(roof);
  const sl = box(2.8, .3, 11, mat(0x2ab86a, { roughness: .3 }), .1, R, 0, 2.7, 7.4); sl.rotation.x = .45; for (const s of [-1, 1]) { const rr = box(.3, .8, 11, mat(0x2ab86a, { roughness: .3 }), .1, R, s * 1.4, 3.2, 7.4); rr.rotation.x = .45; }
  for (let k = 0; k < 6; k++) box(2.4, .2, .4, yel, .02, R, 0, .7 + k * .8, -2.6 - k * .05);
  // Schaukel (columpio)
  const S_ = G(g, -10, 0, 12); for (const s of [-1, 1]) { const a = box(.4, 9, .4, blu, .05, S_, s * 5, 4.3, 1.4); a.rotation.x = .17; const b = box(.4, 9, .4, blu, .05, S_, s * 5, 4.3, -1.4); b.rotation.x = -.17; } const tb = cyl(.25, .25, 10.6, blu, 8, S_, 0, 8.7, 0); tb.rotation.z = PI / 2;
  const SW = []; for (const x of [-2.4, 2.4]) { const p = G(S_, x, 8.6, 0); for (const s of [-1, 1]) cyl(.05, .05, 6, mat(0x8a8a92, { metalness: .8 }), 4, p, s * .8, -3, 0); box(2, .25, 1, red, .05, p, 0, -6, 0); SW.push(p); }
  // Sandkasten y bancos
  const sb = G(g, 10, 0, -14); for (const [x, z, w, d] of [[0, -4, 9, .7], [0, 4, 9, .7], [-4.2, 0, .7, 8.6], [4.2, 0, .7, 8.6]]) box(w, 1, d, mat(0x9a6a3a), .1, sb, x, .5, z); plane(8, 8, mat(0xffffff, { map: rep(noiseTex('#e8d49a', ['#dcc488', '#f0dca8'], 2000, 2, 1), 2, 2), roughness: 1 }), sb, 0, .6, 0);
  sphere(.8, mat(0xe8323a), sb, -1.4, .9, 1.2, 10, 8); box(1.2, .8, .9, mat(0x2a6ad8), .1, sb, 1.6, 1, -1);
  for (const z of [-18, 18]) { const b = G(g, 19, 0, z); b.rotation.y = -PI / 2; for (let k = 0; k < 3; k++) box(5, .2, .5, mat(0x8a5a36), .02, b, 0, 1.6, -.6 + k * .6); box(5, .2, .5, mat(0x8a5a36), .02, b, 0, 2.6, -1); for (const s of [-1, 1]) box(.3, 1.6, 1.6, mat(0x2a2a2e), .02, b, s * 2.2, .8, -.2); }
  const LP = []; for (const [x, z] of [[18, -22], [18, 22], [-18, 0]]) { const l = laterneV(g, x, z); l.rotation.y = PI; LP.push(l); }
  baum(g, -16, -20, 1.2); baum(g, -16, 22, 1.1); baum(g, 0, -23, 1); bush(g, 20, -6); bush(g, 20, 8);
  return { g: shade(g), WP, W, R, S: S_, SW, LP, c: new THREE.Vector3(cx, 0, cz) }; }

// ---------- atrezo ----------
// gato atigrado naranja gordo (Kater) o gris (otra gata). userData: head, tail, set(mode 'calm'|'bored'|'shock'), walk(T)
export function katze(parent, col = '#e88a2a', str = '#b85a12', s = 1) { const g = G(parent); g.scale.setScalar(s); const tt = canvasTex(64, 64, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = str; for (let i = 0; i < 5; i++) c.fillRect(0, i * 13 + 3, w, 5); }, true);
  const f = mat(0xffffff, { map: tt, roughness: .85 }), wh = mat(0xfff4e8, { roughness: .85 });
  const body = G(g, 0, 1.35, 0); box(1.6, 1.3, 2.9, f, .5, body, 0, 0, 0); box(1.2, .5, 2.2, wh, .3, body, 0, -.5, .1);
  const legs = []; for (const [x, z] of [[-.45, .95], [.45, .95], [-.45, -.95], [.45, -.95]]) { const l = G(g, x, 1.1, z); box(.42, 1.1, .42, f, .12, l, 0, -.55, 0); box(.46, .3, .5, wh, .1, l, 0, -1, .05); legs.push(l); }
  const head = G(g, 0, 2.25, 1.6); box(1.45, 1.2, 1.1, f, .4, head, 0, 0, 0); for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.32, .6, 4), f); e.position.set(sx * .45, .75, 0); e.rotation.y = PI / 4; head.add(e); }
  box(.7, .38, .3, wh, .12, head, 0, -.3, .5);
  const FACE = textPlane(1.3, 1.05, 130, 105, () => {}); FACE.position.set(0, .05, .57); head.add(FACE); FACE.userData.noOutline = true;
  const draw = m => { const cv = FACE.material.map.image, c = cv.getContext('2d'), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h);
    for (const sx of [-1, 1]) { const ex = w / 2 + sx * 30, ey = 38; c.fillStyle = '#c8e84a'; c.beginPath(); c.ellipse(ex, ey, 14, m === 'shock' ? 16 : 14, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.ellipse(ex, ey + (m === 'bored' ? 3 : 0), m === 'shock' ? 7 : 4, m === 'shock' ? 12 : 11, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 4, ey - 5, 3, 0, 7); c.fill();
      if (m === 'bored') { c.fillStyle = col; c.fillRect(ex - 16, ey - 18, 32, 17); c.strokeStyle = '#3a2210'; c.lineWidth = 3; c.beginPath(); c.moveTo(ex - 15, ey - 1); c.lineTo(ex + 15, ey - 1); c.stroke(); } }
    c.fillStyle = '#ff8aa8'; c.beginPath(); c.moveTo(w / 2 - 7, 60); c.lineTo(w / 2 + 7, 60); c.lineTo(w / 2, 67); c.fill(); c.strokeStyle = '#3a2210'; c.lineWidth = 3;
    if (m === 'shock') { c.fillStyle = '#5a1a1a'; c.beginPath(); c.ellipse(w / 2, 80, 9, 8, 0, 0, 7); c.fill(); } else if (m === 'bored') { c.beginPath(); c.moveTo(w / 2 - 10, 76); c.lineTo(w / 2 + 10, 76); c.stroke(); } else { c.beginPath(); c.arc(w / 2 - 7, 68, 7, 0, PI); c.arc(w / 2 + 7, 68, 7, 0, PI); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; for (const sx of [-1, 1]) for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(w / 2 + sx * 16, 64 + k * 4); c.lineTo(w / 2 + sx * 60, 60 + k * 9); c.stroke(); } FACE.material.map.needsUpdate = true; };
  const tail = G(g, 0, 1.7, -1.4); for (let k = 0; k < 6; k++) box(.32, .32, .6, f, .12, tail, 0, k * .22, -k * .42);
  let cur = null; g.userData = { head, tail, body, legs, set(m) { if (m !== cur) { cur = m; draw(m); } }, walk(T, sp = 1) { legs.forEach((l, i) => l.rotation.x = Math.sin(T * 9 * sp + (i % 2 ? PI : 0) + (i > 1 ? PI : 0)) * .5); body.position.y = 1.35 + Math.abs(Math.sin(T * 9 * sp)) * .06; tail.rotation.x = -.4 + Math.sin(T * 3) * .2; tail.rotation.y = Math.sin(T * 2.2) * .4; }, still(T) { legs.forEach(l => l.rotation.x = 0); body.position.y = 1.35; tail.rotation.x = -.5 + Math.sin(T * 2) * .1; tail.rotation.y = Math.sin(T * 1.4) * .5; } };
  g.userData.set('calm'); return shade(g); }

// cochecito con bebé (capota, ruedas que giran: userData.spin(a)), bebé con chupete y gorrito
export function kinderwagen(parent, col = 0x4ac8c8) { const g = G(parent); const m = mat(col, { roughness: .45 }), dk = mat(0x1a1a1e, { roughness: .5 }), wh = mat(0xf4f4f4, { roughness: .6 });
  const tub = G(g, 0, 2.6, 0); box(3.4, 1.8, 2.3, m, .6, tub, 0, 0, 0); box(3.1, .3, 2.0, wh, .1, tub, 0, .9, 0); const hood = new THREE.Mesh(new THREE.SphereGeometry(1.5, 18, 10, 0, PI, 0, PI / 2), m); hood.position.set(-.9, .8, 0); hood.rotation.z = PI / 2; tub.add(hood);
  for (let k = 0; k < 3; k++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(1.5, .06, 6, 16, PI), wh); rib.position.set(-.9 - k * .02, .8, 0); rib.rotation.set(0, PI / 2, 0); rib.rotation.z = 0; tub.add(rib); rib.visible = false; }
  const WH = []; for (const x of [-1.3, 1.3]) for (const z of [-1.2, 1.2]) { const w = G(g, x, .65, z); const t = cyl(.65, .65, .25, dk, 16, w, 0, 0, 0); t.rotation.x = PI / 2; const hub = cyl(.25, .25, .3, wh, 10, w, 0, 0, 0); hub.rotation.x = PI / 2; for (let k = 0; k < 3; k++) { const sp = box(.08, 1.1, .08, wh, 0, w, 0, 0, 0); sp.rotation.z = k * PI / 3; } WH.push(w); }
  for (const z of [-1.1, 1.1]) { const a = cyl(.07, .07, 2.6, dk, 6, g, .2, 1.4, z); a.rotation.z = .6; const b = cyl(.07, .07, 2.6, dk, 6, g, -.2, 1.4, z); b.rotation.z = -.6; }
  const hb = G(g, -2.3, 3.6, 0); for (const z of [-1.05, 1.05]) { const s = cyl(.07, .07, 2.4, dk, 6, hb, .4, -.4, z); s.rotation.z = -.5; } const hd = cyl(.12, .12, 2.3, mat(0xf4f4f4, { roughness: .4 }), 8, hb, -.1, .6, 0); hd.rotation.x = PI / 2;
  // bebé: cabeza grande con gorrito, manta, chupete
  const baby = G(tub, -.5, 1.25, 0); const skin = mat(0xf6d2b4, { roughness: .6 }); const bh = G(baby, 0, .2, 0); box(1.1, 1.0, 1.0, skin, .4, bh, 0, 0, 0); const cap_ = new THREE.Mesh(new THREE.SphereGeometry(.62, 16, 8, 0, PI * 2, 0, PI / 2), mat(0xffc8e0, { roughness: .9 })); cap_.position.y = .18; bh.add(cap_); sphere(.16, mat(0xffffff), bh, 0, .82, 0, 8, 6);
  const BF = textPlane(1, .9, 100, 90, () => {}); BF.position.set(0, -.05, .51); bh.add(BF); BF.userData.noOutline = true; bh.rotation.y = PI / 2;
  const drawB = m => { const c = BF.material.map.image.getContext('2d'); c.clearRect(0, 0, 100, 90); c.fillStyle = '#1a1a1a'; for (const sx of [-1, 1]) { if (m === 'sleep') { c.lineWidth = 4; c.strokeStyle = '#1a1a1a'; c.beginPath(); c.arc(50 + sx * 20, 34, 8, 0, PI); c.stroke(); } else { c.beginPath(); c.arc(50 + sx * 20, 36, 7, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(52 + sx * 20, 33, 2.5, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; } }
    c.fillStyle = 'rgba(255,120,140,.35)'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(50 + sx * 32, 52, 9, 0, 7); c.fill(); } BF.material.map.needsUpdate = true; };
  const paci = G(bh, 0, -.25, .55); const pr = new THREE.Mesh(new THREE.TorusGeometry(.18, .05, 6, 16), mat(0x2ad8a0, { roughness: .3 })); paci.add(pr); box(.34, .16, .1, mat(0x2ad8a0), .05, paci, 0, 0, -.04);
  box(2.2, .3, 1.8, mat(0xffffff, { map: canvasTex(32, 32, (c, w, h) => { c.fillStyle = '#fff4c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb8d8'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) c.fillRect(i * 8, j * 8, 8, 8); }), roughness: 1 }), .1, tub, -.2, .95, 0);
  let cur = null; g.userData = { WH, tub, baby: bh, set(m) { if (m !== cur) { cur = m; drawB(m); } }, spin(a) { WH.forEach(w => w.rotation.z = -a); } }; g.userData.set('awake'); return shade(g); }

// walkie-talkie
export function walkie(parent) { const g = G(parent); const k = mat(0xffc81a, { roughness: .4 }), dk = mat(0x1a1a1e, { roughness: .4 }); box(.9, 1.7, .5, k, .15, g, 0, 0, 0); box(.7, .5, .1, dk, .05, g, 0, .35, .27); for (let i = 0; i < 4; i++) box(.6, .06, .05, mat(0x3a3a3a), 0, g, 0, -.15 - i * .14, .27); cyl(.07, .07, 1.3, dk, 6, g, .28, 1.4, 0); const led = sphere(.08, glowM(0x3aff6a, 2), g, -.25, .72, .2, 6, 4); g.userData.led = led; return g; }
// tableta de Milka (morada, con el nombre)
export function milka(parent, open = false) { const g = G(parent); const p = textPlane(2.6, 1.3, 260, 130, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9a7ad8'); gr.addColorStop(1, '#6a4ab8'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `700 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Milka', w / 2, h / 2 + 4); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, h - 14, w, 4); });
  box(2.6, 1.3, .18, mat(0x7a5ac8, { roughness: .4 }), .04, g, 0, 0, 0); p.position.z = .1; g.add(p); if (open) { const ch = G(g, 1.6, 0, 0); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) box(.38, .38, .2, mat(0x5a3218, { roughness: .4 }), .06, ch, i * .42, -.42 + j * .42, 0); } return g; }
// mando de consola blanco/negro
export function pad(parent, col = 0xf4f4f8) { const g = G(parent); const m = mat(col, { roughness: .35 }); box(1.6, .5, .9, m, .2, g, 0, 0, 0); for (const s of [-1, 1]) { const h = box(.55, .45, 1.1, m, .2, g, s * .7, -.05, .35); h.rotation.y = s * .25; } box(.9, .1, .5, mat(0x1a1a22), .04, g, 0, .26, 0); for (const [x, c] of [[.45, 0x3ad8a0], [.62, 0xe84a5a], [.55, 0x4a8ae8]]) sphere(.07, mat(c), g, x, .27, -.1, 6, 4); const lb = box(.5, .04, .3, glowM(0x4a8ae8, 1.6), 0, g, 0, .1, -.46); return g; }
// globo de corazón con cuerda
export function herzBallon(parent, col = 0xe8203a) { const g = G(parent); const s = new THREE.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-1.6, .1, -.9, 1.2, 0, .5); s.bezierCurveTo(.9, 1.2, 1.6, .1, 0, -1); const geo = new THREE.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelThickness: .25, bevelSize: .2, bevelSegments: 3 }); geo.translate(0, 0, -.25); const h = new THREE.Mesh(geo, mat(col, { roughness: .2, metalness: .2 })); h.position.y = 6; g.add(h); cyl(.02, .02, 5.6, mat(0xffffff), 3, g, 0, 2.9, 0); g.userData.h = h; return g; }
// edredón doblado (Leon lo arrastra) y almohada
export function bettdecke(parent) { const g = G(parent); const t = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#6ac8f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { c.beginPath(); c.arc(i * 16 + 8, j * 16 + 8, 4, 0, 7); c.fill(); } }, true); const m = mat(0xffffff, { map: rep(t, 2, 2), roughness: 1 }); box(5, .6, 3.6, m, .3, g, 0, 0, 0); const k = box(2.6, .7, 1.6, mat(0xfff4e0, { roughness: 1 }), .35, g, -1, .55, 0); g.userData.pillow = k; return g; }
// hoja de calendario de pared (mes + días marcados)
export function kalender(parent, title, mark = [], col = '#d8323a') { return textPlane(4, 4.6, 400, 460, (c, w, h) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.fillRect(0, 0, w, 100); c.fillStyle = '#fff'; c.font = `700 62px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(title, w / 2, 54);
  c.fillStyle = '#2a2a32'; c.font = `700 30px ${FONT}`; for (let d = 1; d <= 30; d++) { const i = (d - 1) % 7, j = Math.floor((d - 1) / 7); const x = 40 + i * 53, y = 140 + j * 64; if (mark.includes(d)) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); c.fillStyle = '#fff'; } c.fillText(String(d), x, y + 2); c.fillStyle = '#2a2a32'; } }); }
// relojes digitales: muñeca y pared (pantalla dibujable)
export function uhr(parent, w = 2.4, h = 1.3) { const g = G(parent); box(w + .3, h + .3, .5, mat(0x1a1a22, { roughness: .3, metalness: .4 }), .2, g, 0, 0, 0); const cv = document.createElement('canvas'); cv.width = 240; cv.height = 130; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.z = .26; g.add(s); s.userData.noOutline = true; let key = '';
  g.userData.set = (txt, col = '#ff4a3a') => { if (key === txt + col) return; key = txt + col; const c = cv.getContext('2d'); c.fillStyle = '#0a0a12'; c.fillRect(0, 0, 240, 130); c.fillStyle = col; c.font = `700 92px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 120, 70); t.needsUpdate = true; }; g.userData.set('20:00'); return g; }
// llave en la cerradura (para «abschließen»): userData.turn(a)
export function schluessel(parent) { const g = G(parent); const k = mat(0xd9a531, { metalness: .9, roughness: .25 }); const rot = G(g); const ring = new THREE.Mesh(new THREE.TorusGeometry(.45, .14, 8, 20), k); ring.position.set(0, 0, .9); ring.rotation.y = PI / 2; rot.add(ring); box(.18, .18, .9, k, .04, rot, 0, 0, .35); box(1, 1.6, .2, mat(0xc8ccd4, { metalness: .85, roughness: .3 }), .1, g, 0, 0, -.1); g.userData.turn = a => rot.rotation.z = a; return g; }
// pastel de cumpleaños con velas (para la ventana de papá)
export function torte(parent) { const g = G(parent); cyl(1.6, 1.6, 1.2, mat(0xfff0f4, { roughness: .6 }), 20, g, 0, .6, 0); cyl(1.65, 1.65, .25, mat(0xff6aa8, { roughness: .5 }), 20, g, 0, 1.15, 0); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; cyl(.07, .07, .6, mat([0x4ad8f0, 0xffd23f, 0xff4a6a][k % 3]), 6, g, Math.cos(a) * 1, 1.6, Math.sin(a) * 1); const f = sphere(.1, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, .6), toneMapped: false }), g, Math.cos(a) * 1, 2, Math.sin(a) * 1, 6, 4); f.scale.y = 1.6; } return g; }
// pancarta de cumpleaños (letras en banderines)
export function wimpel(parent, text, w = 14) { const g = G(parent); const n = text.length; const cols = ['#e8323a', '#ffd23f', '#2a8ae8', '#3ac86a', '#f06aa8'];
  for (let i = 0; i < n; i++) { if (text[i] === ' ') continue; const p = textPlane(1, 1.4, 60, 84, (c, W_, H_) => { c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(0, 0); c.lineTo(W_, 0); c.lineTo(W_ / 2, H_); c.fill(); c.fillStyle = '#fff'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text[i], W_ / 2, H_ * .35); }); p.position.set(-w / 2 + (i + .5) * w / n, -Math.sin((i + .5) / n * PI) * .8, 0); g.add(p); }
  const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-w / 2, .7, 0), new THREE.Vector3(0, -.1, 0), new THREE.Vector3(w / 2, .7, 0)]), 16, .04, 4), mat(0xffffff)); g.add(cord); return g; }
