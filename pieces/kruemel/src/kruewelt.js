// KRÜMEL — escenarios y atrezo propios.
// STUBE (x = STX): salón de Opa y Oma: sofá de terciopelo verde con cojines, sillón de Opa, tele con «Liebe in Venedig» (serie), mesita con tapete,
//   alfombra persa, estantería con figuritas, ventana con visillos y geranios, lámpara de pie, reloj de cuco.
// NEST (x = NX): pradera alta entre DOS montañas enormes (nieve en la cima) y cordillera alrededor; el NIDO gigante de ramas (Ø 44) con migas de pan
//   y mantas; nubes bajas. VILLA (x = VX): villa blanca del alcalde con columnas, escalinata, verja dorada, fuente con estatua, setos y farolas.
// Atrezo: carta (sobre con corazón), taza de café con humo, móvil con chat, migas de pan (InstancedMesh), migas sueltas, el monstruo con cabeza de paloma.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { mountains, pine } from './nsets.js';
import { shade, glowM } from './uwelt.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// modelos de Blender (blender/modelos.py → modelos/*.glb)
const GL = {}; const loader = new GLTFLoader();
export async function cargarModelos() { for (const k of ['monstruo', 'nido', 'villa', 'deportivo']) GL[k] = await new Promise((ok, ko) => loader.load(`./modelos/${k}.glb`, g => ok(g.scene), undefined, ko));
  for (const k in GL) GL[k].traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; const m = o.material; if (m) { m.vertexColors = !!o.geometry.attributes.color; m.needsUpdate = true; } } }); }
const glClone = k => GL[k].clone(true);
const PI = Math.PI;
export const STX = 6500, NX = 7500, VX = 8500;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };

// ---------- STUBE ----------
export function stube(scene) { const g = G(scene, STX); const W_ = 30, D = 24, Hh = 13;
  const parq = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ['#a8703a', '#9a6432', '#b47a42', '#8e5a2c'][(i + j * 3) % 4]; c.fillRect(j * 64 + (i % 2) * 32, i * 32, 64, 32); c.strokeStyle = 'rgba(0,0,0,.25)'; c.strokeRect(j * 64 + (i % 2) * 32, i * 32, 64, 32); } }, [5, 4]);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W_, D), new THREE.MeshStandardMaterial({ map: parq, roughness: .55 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; g.add(fl);
  const wp = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f2dcc8'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(200,120,110,.18)'; c.fillRect(x, 0, 12, h); } c.fillStyle = 'rgba(190,90,90,.35)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 32 + 22, j * 32 + (i % 2) * 16, 4, 0, 7); c.fill(); } }, [5, 2]);
  const wall = new THREE.MeshStandardMaterial({ map: wp, roughness: .9 }); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2); box(W_, .4, D, mat(0xfaf6ee), 0, g, 0, Hh, 0);
  box(W_, .6, .5, mat(0x7a4a2a, { roughness: .6 }), .05, g, 0, .3, -D / 2 + .3); box(W_, 4, .3, mat(0xe8d0b8, { roughness: .8 }), .05, g, 0, 2, -D / 2 + .25);
  // alfombra persa
  const rug = canvasTex(256, 192, (c, w, h) => { c.fillStyle = '#8a1a24'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8c870'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); c.strokeStyle = '#1a3a6a'; c.lineWidth = 5; c.strokeRect(24, 24, w - 48, h - 48);
    c.fillStyle = '#e8c870'; c.beginPath(); c.moveTo(w / 2, 40); c.lineTo(w - 60, h / 2); c.lineTo(w / 2, h - 40); c.lineTo(60, h / 2); c.fill(); c.fillStyle = '#1a3a6a'; c.beginPath(); c.arc(w / 2, h / 2, 22, 0, 7); c.fill(); });
  const r = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), new THREE.MeshStandardMaterial({ map: rug, roughness: 1 })); r.rotation.x = -PI / 2; r.position.set(0, .03, 1); r.receiveShadow = true; g.add(r);
  // sofá (mira a -z, hacia la tele): centro (0, 0, 6)
  const velvet = mat(0x2a7a5a, { roughness: .85 }); const SO = G(g, 0, 0, 6); box(12, 2.2, 4, velvet, .4, SO, 0, 1.4, 0); box(12, 3.6, 1.2, velvet, .5, SO, 0, 3.2, 1.6); for (const s of [-1, 1]) box(1.4, 3, 4.2, velvet, .5, SO, s * 6, 2.0, 0);
  for (const s of [-1, 1]) box(5.4, .8, 3.4, mat(0x348a68, { roughness: .9 }), .35, SO, s * 2.8, 2.9, -.2); for (const [x, c] of [[-4.6, 0xe8b830], [4.4, 0xd84a5a]]) { const k = box(1.8, 1.8, .7, mat(c, { roughness: .95 }), .3, SO, x, 4, .8); k.rotation.z = x > 0 ? .3 : -.3; }
  for (const sx of [-5.4, 5.4]) for (const sz of [-1.6, 1.6]) cyl(.18, .12, .5, mat(0x3a2410), 6, SO, sx, .25, sz);
  // sillón de Opa a la izquierda (mira a +x / hacia la tele en diagonal)
  const AR = G(g, -9.5, 0, 3); AR.rotation.y = -.6 + PI; const leath = mat(0x7a3a1a, { roughness: .5 }); box(4.4, 2.2, 4, leath, .4, AR, 0, 1.4, 0); box(4.4, 4.4, 1, leath, .45, AR, 0, 3.4, 1.6); for (const s of [-1, 1]) box(.9, 3, 4, leath, .4, AR, s * 2.2, 2.0, 0);
  // mesita con tapete
  const T = G(g, 0, 0, 1.2); box(6, .3, 3, mat(0x6a3a1a, { roughness: .4 }), .08, T, 0, 2.2, 0); for (const sx of [-2.6, 2.6]) for (const sz of [-1.2, 1.2]) cyl(.14, .1, 2.1, mat(0x4a2410), 6, T, sx, 1.05, sz);
  const dl = cyl(1.3, 1.3, .03, mat(0xfaf6f0, { roughness: 1 }), 24, T, 0, 2.37, 0); const vase = cyl(.35, .25, 1.2, mat(0x2a6ab8, { roughness: .2 }), 12, T, -1.6, 2.95, 0); for (let i = 0; i < 5; i++) sphere(.28, mat([0xd8203a, 0xffd23f, 0xff8ab8][i % 3]), T, -1.6 + Math.cos(i) * .35, 3.8 + (i % 2) * .3, Math.sin(i) * .35, 8, 6);
  for (let i = 0; i < 6; i++) sphere(.2, mat(0x8a5a2a, { roughness: .8 }), T, 1.2 + (i % 3) * .4, 2.5, -.3 + Math.floor(i / 3) * .5, 6, 5);
  // TELE (mueble + pantalla con la serie) contra la pared del fondo
  const TV = G(g, 0, 0, -D / 2 + 1.6); box(10, 2.6, 2.2, mat(0x5a3418, { roughness: .5 }), .1, TV, 0, 1.3, 0); box(8.4, 4.8, .5, mat(0x141418, { roughness: .3 }), .15, TV, 0, 5.3, -.2);
  const SER = canvasTex(512, 288, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff9a6a'); gr.addColorStop(1, '#8a2a6a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1a3a'; c.fillRect(0, h * .7, w, h * .3);
    for (const [x, col] of [[w * .36, '#f4c8a8'], [w * .64, '#e8b48c']]) { c.fillStyle = col; c.fillRect(x - 34, h * .28, 68, 74); c.fillStyle = x < w / 2 ? '#d8203a' : '#1a1a2a'; c.fillRect(x - 46, h * .54, 92, 110); c.fillStyle = '#111'; c.fillRect(x - 18, h * .38, 9, 12); c.fillRect(x + 9, h * .38, 9, 12); }
    c.fillStyle = '#ff3a6a'; c.beginPath(); const hx = w / 2, hy = h * .22; c.moveTo(hx, hy + 24); c.bezierCurveTo(hx - 50, hy - 10, hx - 26, hy - 44, hx, hy - 16); c.bezierCurveTo(hx + 26, hy - 44, hx + 50, hy - 10, hx, hy + 24); c.fill();
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, h - 44, w, 44); c.fillStyle = '#fff'; c.font = `700 28px ${FONT}`; c.textAlign = 'center'; c.fillText('LIEBE IN VENEDIG · Folge 4.381', w / 2, h - 14); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 4.3), new THREE.MeshStandardMaterial({ map: SER, emissive: 0xffffff, emissiveMap: SER, emissiveIntensity: .9, roughness: .3 })); scr.position.set(0, 5.3, .07); TV.add(scr); scr.userData.noOutline = true;
  const OFF = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 4.3), mat(0x0a0a0e, { roughness: .2, metalness: .3 })); OFF.position.set(0, 5.3, .08); OFF.visible = false; TV.add(OFF);
  // estantería con figuritas y reloj de cuco
  const SH = G(g, 11, 0, -D / 2 + 1.2); box(6, 10, 2, mat(0x6a3a1a, { roughness: .6 }), .1, SH, 0, 5, 0); for (let k = 1; k < 4; k++) box(5.6, .2, 1.8, mat(0x5a2a12), 0, SH, 0, k * 2.5, .1);
  const rr = RNG(5); for (let k = 1; k < 4; k++) for (let i = 0; i < 4; i++) { const c_ = [0xd8203a, 0x2a6ab8, 0xffd23f, 0xf4f4f4, 0x3aa84a][Math.floor(rr() * 5)]; if (rr() < .5) box(.5, 1.6, 1.2, mat(c_), .05, SH, -2.2 + i * .6, k * 2.5 + .9, .2); else sphere(.4, mat(c_, { roughness: .3 }), SH, -2 + i * 1.2, k * 2.5 + .5, .2, 10, 8); }
  const CK = G(g, -6, 8.4, -D / 2 + .3); box(2, 2.6, .6, mat(0x5a2a12), .1, CK, 0, 0, 0); const rf = box(2.6, .3, .9, mat(0x3a1a0a), .05, CK, 0, 1.5, 0); rf.rotation.z = .3; const rf2 = box(2.6, .3, .9, mat(0x3a1a0a), .05, CK, 0, 1.5, 0); rf2.rotation.z = -.3;
  const cf = cyl(.65, .65, .05, mat(0xfaf6ea), 20, CK, 0, 0, .33); cf.rotation.x = PI / 2; for (const s of [-1, 1]) cyl(.05, .05, 2.4, mat(0x2a2a2a), 4, CK, s * .4, -2.6, 0); for (const s of [-1, 1]) cyl(.18, .18, .7, mat(0xd8b040, { metalness: 1 }), 8, CK, s * .4, -3.9, 0);
  // ventana con visillos y geranios (pared izquierda)
  const WI = G(g, -W_ / 2 + .25, 6.5, -4); WI.rotation.y = PI / 2; box(6, 5.6, .2, mat(0xffffff), .05, WI, 0, 0, 0); const sky = box(5.4, 5, .1, mat(0xbfe4ff, { emissive: 0x9fd0ff, emissiveIntensity: .7 }), 0, WI, 0, 0, .1);
  for (const s of [-1, 1]) { const v = box(1.6, 5.4, .08, new THREE.MeshStandardMaterial({ color: 0xfaf6f0, transparent: true, opacity: .8, roughness: 1 }), .02, WI, s * 2.2, 0, .3); } box(6.4, .4, 1.4, mat(0xffffff), .05, WI, 0, -2.9, .6);
  for (let i = 0; i < 5; i++) { sphere(.35, mat(0x3a8a3a), WI, -2 + i, -2.4, .7, 8, 6); sphere(.25, mat(0xd8203a), WI, -2 + i, -2.0, .8, 8, 6); }
  // lámpara de pie
  const LA = G(g, 8.5, 0, 6.5); cyl(.8, .8, .2, mat(0xd8b040, { metalness: .8 }), 16, LA, 0, .1, 0); cyl(.08, .08, 7, mat(0xd8b040, { metalness: .8 }), 6, LA, 0, 3.6, 0); const ls = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.4, 1.6, 16, 1, true), mat(0xf4dcb0, { side: THREE.DoubleSide, emissive: 0xffd8a0, emissiveIntensity: .5 })); ls.position.y = 7.4; LA.add(ls);
  // cuadro de boda
  const fr = textPlane(3.4, 2.6, 200, 150, (c, w, h) => { c.fillStyle = '#c8a050'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8dcc8'; c.fillRect(14, 14, w - 28, h - 28); c.fillStyle = '#1a1a2a'; c.fillRect(w * .3, h * .4, 34, 60); c.fillStyle = '#ffffff'; c.fillRect(w * .55, h * .4, 40, 60); c.fillStyle = '#f4c8a8'; c.fillRect(w * .3 + 6, h * .22, 22, 22); c.fillRect(w * .55 + 9, h * .22, 22, 22); }, .05); fr.position.set(5, 8.6, -D / 2 + .25); g.add(fr);
  return { g: shade(g), SO, AR, T, TV, scr, OFF, W: W_, D }; }

// ---------- NEST: entre dos montañas ----------
export function nestSet(scene) { const g = G(scene, NX); const r = RNG(31);
  const grassT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5aa84a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2400; i++) { c.fillStyle = ['#4a9a3a', '#6ab85a', '#3a8a32', '#7ac86a'][i % 4]; c.fillRect(Math.random() * w, Math.random() * h, 2, 5); } }, [40, 40]);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(900, 64), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; g.add(gr);
  mountains(g, 0, 0, 520, 7);
  // las DOS montañas gigantes que flanquean el nido (al fondo, -z)
  const rock = [mat(0x7c8aa0, { roughness: 1, flatShading: true }), mat(0x6a7890, { roughness: 1, flatShading: true })], snow = mat(0xf6f8ff, { roughness: .8, flatShading: true });
  const PEAK = []; for (const s of [-1, 1]) { const hgt = 360, rad = 130; const m = new THREE.Mesh(new THREE.ConeGeometry(rad, hgt, 8, 1), rock[s > 0 ? 1 : 0]); m.position.set(s * 120, hgt / 2 - 20, -230); m.rotation.y = s; g.add(m);
    const sn = new THREE.Mesh(new THREE.ConeGeometry(rad * .36, hgt * .36, 8, 1), snow); sn.position.set(s * 120, hgt - 20 - hgt * .18 + 2, -230); sn.rotation.y = s; g.add(sn); PEAK.push(m); }
  for (let i = 0; i < 40; i++) { const a = r() * 6.283, d = 80 + r() * 120; pine(g, Math.cos(a) * d, Math.sin(a) * d - 40, 2 + r() * 1.5, r() < .5 ? 0x235a32 : 0x2e6e3c); }
  for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 30 + r() * 60; const f = sphere(.35, mat([0xffffff, 0xffd23f, 0xff8ab8, 0xa878e8][i % 4]), g, Math.cos(a) * d, .3, Math.sin(a) * d, 6, 5); }
  const N = G(g, 0, 0, 0); N.add(glClone('nido')); const CR = [], loaf = N;
  return { g: shade(g), N, PEAK, CR, loaf }; }
function clamp01(x) { return Math.max(0, Math.min(1, x)); }

// ---------- VILLA del alcalde ----------
export function villa(scene) { const g = G(scene, VX); const r = RNG(77);
  const gT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5ab84a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { c.fillStyle = ['#4aa83a', '#6ac85a', '#3a9832'][i % 3]; c.fillRect(Math.random() * w, Math.random() * h, 2, 4); } }, [30, 30]);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: gT, roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; g.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(8, 44), mat(0xe8dcc8, { roughness: .9 })); path.rotation.x = -PI / 2; path.position.set(0, .03, 4); g.add(path);
  const H_ = glClone('villa'); H_.position.set(0, 0, -12); g.add(H_); const DO = new THREE.Group(); DO.position.set(0, 0, -11.6); g.add(DO); const DOORL = G(DO, -1.25, 0, 0), DOORR = G(DO, 1.25, 0, 0);
  const wh = mat(0xf8f6f0, { roughness: .6 });
  // verja dorada y setos
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 1, roughness: .25, emissive: 0x6a4a00, emissiveIntensity: .2 });
  for (const s of [-1, 1]) { for (let i = 0; i < 26; i++) { cyl(.12, .12, 5, gold, 6, g, s * (5 + i * 1.3), 2.5, 26); const tip = new THREE.Mesh(new THREE.ConeGeometry(.25, .6, 6), gold); tip.position.set(s * (5 + i * 1.3), 5.2, 26); g.add(tip); } box(34, .3, .3, gold, 0, g, s * 22, 4.2, 26); box(34, .3, .3, gold, 0, g, s * 22, 1, 26); cyl(.9, .9, 7, wh, 12, g, s * 4.5, 3.5, 26); sphere(1.1, gold, g, s * 4.5, 7.6, 26, 12, 10); }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) box(5, 3.4, 3.4, mat(0x2a7a3a, { roughness: 1 }), .8, g, s * (8 + i * 5.2), 1.7, 21);
  // fuente con estatua dorada del alcalde (pedestal)
  const FU = G(g, 0, 0, 10); cyl(6, 6.4, 1.6, mat(0xe8e4dc), 24, FU, 0, .8, 0); const wa = cyl(5.5, 5.5, .2, mat(0x5ab8e8, { roughness: .05, metalness: .2 }), 24, FU, 0, 1.4, 0); cyl(1, 1.4, 4, mat(0xe8e4dc), 12, FU, 0, 3, 0);
  const ST = G(FU, 0, 5, 0); box(1.6, 2.4, 1, gold, .2, ST, 0, 1.2, 0); sphere(.7, gold, ST, 0, 3, 0, 10, 8); cyl(.6, .62, 1.2, gold, 12, ST, 0, 4, 0);
  // farolas de jardín y árboles en bola
  for (const s of [-1, 1]) for (const z of [-2, 16]) { cyl(.15, .2, 7, mat(0x1a1a1e, { metalness: .6 }), 6, g, s * 7, 3.5, z); sphere(.6, glowM(0xfff0c8, 1.4), g, s * 7, 7.3, z, 10, 8); }
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, x = s * (30 + r() * 40), z = -40 + r() * 60; cyl(.6, .8, 5, mat(0x5a3a22), 6, g, x, 2.5, z); sphere(4 + r() * 2, mat(0x3a8a3a, { roughness: 1 }), g, x, 8, z, 10, 8); }
  // ciudad de fondo (tejados) para que no quede vacío
  for (let i = 0; i < 18; i++) { const x = -110 + i * 13, z = -70 - (i % 3) * 8, hgt = 14 + (i * 7) % 12; box(11, hgt, 10, mat([0xf4a46a, 0x8ad8c0, 0xf8d878, 0xa8c8f0, 0xf0a0b0][i % 5], { roughness: .9 }), .2, g, x, hgt / 2, z); const rf_ = new THREE.Mesh(new THREE.ConeGeometry(8.5, 6, 4), mat(0xb8402a, { roughness: .8 })); rf_.rotation.y = PI / 4; rf_.scale.z = .7; rf_.position.set(x, hgt + 3, z); g.add(rf_); }
  return { g: shade(g), H: H_, DO, DOORL, DOORR, FU, ST, door: V(VX, 0, -11.2) }; }

// ---------- atrezo ----------
export function brief(col = 0xfaf6ee, heart = true) { const g = new THREE.Group(); box(1.6, 1.05, .06, mat(col, { roughness: .9 }), .02, g, 0, 0, 0);
  const t = textPlane(1.5, 1.0, 150, 100, (c, w, h) => { c.fillStyle = '#faf6ee'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8bca8'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(w / 2, h * .58); c.lineTo(w, 0); c.stroke();
    if (heart) { c.fillStyle = '#d8203a'; const x = w / 2, y = h * .6; c.beginPath(); c.moveTo(x, y + 14); c.bezierCurveTo(x - 26, y - 4, x - 14, y - 24, x, y - 9); c.bezierCurveTo(x + 14, y - 24, x + 26, y - 4, x, y + 14); c.fill(); } }, .01); t.position.z = .04; g.add(t);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
// carta rota: dos mitades
export function briefHalf(side = 1) { const g = new THREE.Group(); const t = textPlane(.8, 1.05, 80, 104, (c, w, h) => { c.fillStyle = '#faf6ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8203a'; const x = side > 0 ? 0 : w, y = h * .6; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); c.strokeStyle = '#a89c88'; c.lineWidth = 2; c.beginPath(); c.moveTo(side > 0 ? 0 : w, 0); for (let y_ = 0; y_ < h; y_ += 10) c.lineTo((side > 0 ? 0 : w) + (y_ / 10 % 2 ? 6 : -6) * side, y_); c.stroke(); }, .01);
  g.add(t); return g; }
export function tasse() { const g = new THREE.Group(); const cm = mat(0xffffff, { roughness: .15 }); cyl(.45, .38, .9, cm, 18, g, 0, .45, 0); const k = cyl(.4, .4, .02, mat(0x4a2a12, { roughness: .2 }), 16, g, 0, .85, 0);
  const h = new THREE.Mesh(new THREE.TorusGeometry(.24, .07, 6, 12), cm); h.position.set(.5, .48, 0); g.add(h); box(.3, .25, .02, mat(0xd8203a), .02, g, 0, .5, .45);
  const pl = cyl(.75, .7, .07, cm, 20, g, 0, .03, 0); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
// móvil: pantalla con chat (step 0: «Hallo?» «???» ... sin respuesta; 1: + «Gute Nacht ❤» de Lea; 2: + mi respuesta al instante)
export function handyTex(step = 0) { return canvasTex(300, 560, (c, w, h) => { c.fillStyle = '#ece5dd'; c.fillRect(0, 0, w, h); c.fillStyle = '#075e54'; c.fillRect(0, 0, w, 70); c.fillStyle = '#ff8ab8'; c.beginPath(); c.arc(40, 36, 20, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 24px ${FONT}`; c.textBaseline = 'middle'; c.fillText('Lea ❤', 72, 30); c.font = `400 15px sans-serif`; c.fillText('zuletzt online vor 9 Tagen', 72, 52);
  const msg = (txt, me, y, t) => { c.font = `700 20px ${FONT}`; const tw = c.measureText(txt).width + 28; const x = me ? w - tw - 12 : 12; c.fillStyle = me ? '#dcf8c6' : '#ffffff'; c.beginPath(); c.roundRect(x, y, tw, 40, 10); c.fill(); c.fillStyle = '#111'; c.fillText(txt, x + 14, y + 21); c.fillStyle = '#7a8a7a'; c.font = '400 11px sans-serif'; c.fillText(t, x + tw - 34, y + 34); };
  let y = 86; for (const [t, d] of [['Hallo? 😊', 'Tag 1'], ['???', 'Tag 3'], ['Vermisst du mich?', 'Tag 5'], ['Hallo 🥺', 'Tag 8']]) { msg(t, true, y, d); y += 52; }
  if (step >= 1) { msg('Gute Nacht ❤', false, y + 10, '23:58'); y += 62; } if (step >= 2) { msg('GUTE NACHT!!! ❤❤❤', true, y, '23:58'); } }); }
export function handy() { const g = new THREE.Group(); box(1.5, 2.8, .16, mat(0x1a1a1e, { roughness: .2, metalness: .4 }), .12, g, 0, 0, 0); const tex = [0, 1, 2].map(handyTex);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.55), new THREE.MeshStandardMaterial({ map: tex[0], emissive: 0xffffff, emissiveMap: tex[0], emissiveIntensity: .85, roughness: .3 })); s.position.z = .09; s.userData.noOutline = true; g.add(s);
  g.userData = { s, tex, set(k) { s.material.map = s.material.emissiveMap = tex[k]; } }; return g; }
// migas de pan: pool instanciado (cada una una cajita irregular)
export function kruemelPool(scene, n = 200) { const geo = new THREE.BoxGeometry(1, 1, 1); const im = new THREE.InstancedMesh(geo, mat(0xffffff, { roughness: .9 }), n); im.castShadow = true; im.frustumCulled = false; scene.add(im); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), r = RNG(3);
  const SC = Array.from({ length: n }, () => [.38 + r() * .3, .26 + r() * .18, .34 + r() * .26, r() * 6, r() * 6]); const col = new THREE.Color();
  for (let i = 0; i < n; i++) im.setColorAt(i, col.setHex(i % 4 ? 0xf0d498 : 0xb8782a));
  return { im, hide() { im.count = 0; }, set(list, s = 1) { im.count = Math.min(n, list.length); list.slice(0, n).forEach((p, i) => { const k = SC[i]; e.set(k[3] + p[3] * 0, k[4], 0); q.setFromEuler(e); m4.compose(V(p[0], p[1], p[2]), q, V(k[0] * s, k[1] * s, k[2] * s)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; } }; }
// el MONSTRUO con cabeza de paloma: cuerpo grande y rechoncho de plumas gris azuladas, cuello tornasol, cabeza de paloma, alas enormes y patas rosas.
export function monster() { const g = new THREE.Group(); const m = glClone('monstruo'); g.add(m); const n = k => m.getObjectByName(k);
  const WG = [n('ala_L'), n('ala_R')]; WG[0].userData.s = 1; WG[1].userData.s = -1; const LG = [n('pata_L'), n('pata_R')]; const H = n('cabeza'), BOW = n('pajarita');
  for (const w of WG) w.userData.r0 = w.rotation.clone(); H.userData.p0 = H.position.clone();
  g.userData = { H, WG, LG, BOW, B: n('cuerpo'), EY: [] }; return g; }
export const glCar = () => glClone('deportivo');
