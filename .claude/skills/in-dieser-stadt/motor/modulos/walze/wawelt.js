// WALZE — mundo propio: el valle por el que corre el pueblo (camino de tierra, campos, vallas, árboles, montañas bajas al fondo),
// la WALZE de piedra (cilindro gigante que rueda hacia +z; por fuera roca, en la cara lateral la espiral de capas de suelo enrollado),
// el corte de capas con casas, jardines, árboles y bancos dentro, casas sobre ruedas tiradas por caballos, camas con ruedas,
// el carro del panadero (aquí: boda) y los letreros de la escuela, la cabra de la Oma con la manzana en la caña, el Porsche descapotable de los ricos,
// la cámara de la tele, el móvil con el vídeo, el árbol gigante, la casa natal de la Oma y el manzano.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree, bench } from './props.js';
import { FONT } from './sets.js';
import { pbrMat } from '../recursos/recursos.js';

const PI = Math.PI;
export const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const shadowAll = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glow = (c, k = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .4 });
const WOOD = mat(0x8a5a32, { roughness: .8 }), WOOD2 = mat(0x6a4224, { roughness: .85 }), DARK = mat(0x2a1a12, { roughness: .8 }), IRON = mat(0x2a2a30, { metalness: .6, roughness: .4 });
export const UPD3 = [];   // animaciones que dependen de T (humo, banderas)

// ---------- materiales del mundo ----------
export async function weltMats() {
  return { grass: await pbrMat('leafy_grass', 260, { color: 0xa8e078 }), road: await pbrMat('park_dirt', 1, { color: 0xe8d0a8 }), rock: await pbrMat('mossy_rock', 1, { color: 0xc8c4bc }),
    rockW: await pbrMat('mossy_rock', 1, { color: 0xffffff }), dirt: await pbrMat('dirt', 1, { color: 0xb08a64 }), roof: await pbrMat('clay_roof_tiles', 2), roofG: await pbrMat('grey_roof_tiles', 2),
    plaster: await pbrMat('white_stucco', 2), planks: await pbrMat('weathered_planks', 2), cobble: await pbrMat('cobblestone_floor_08', 30), brick: await pbrMat('red_brick', 2, { color: 0xe0b8a8 }) }; }
const clone = (m, rx, ry, col) => { const c = m.clone(); for (const k of ['map', 'normalMap', 'roughnessMap']) if (c[k]) { c[k] = c[k].clone(); c[k].needsUpdate = true; c[k].wrapS = c[k].wrapT = THREE.RepeatWrapping; c[k].repeat.set(rx, ry); } if (col != null) c.color.setHex(col); return c; };

// ---------- casita de entramado (para el pueblo antiguo, las capas y la calle desenrollada) ----------
const PAST = [0xf4ecd8, 0xf2d27a, 0xf0b8a0, 0xd8e8c8, 0xe8d8f0, 0xfff4e0];
export function haus(p, x, z, ry, ci, M, o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = o.w ?? 12, d = o.d ?? 10, h = o.h ?? 9;
  const wall = clone(M.plaster, 1, 1, PAST[ci % PAST.length]); box(w, h, d, wall, .1, g, 0, h / 2, 0); box(w + .4, 1.2, d + .4, mat(0x9a948c, { roughness: .9 }), .05, g, 0, .6, 0);
  // entramado: vigas oscuras horizontales, verticales y diagonales en la fachada (+z) y en los lados
  for (const fz of [d / 2 + .06]) { for (const yy of [1.3, h * .5, h - .3]) box(w, .42, .14, DARK, .02, g, 0, yy, fz); for (let i = 0; i <= 4; i++) box(.42, h - 1, .14, DARK, .02, g, -w / 2 + .2 + i * (w - .4) / 4, h / 2 + .3, fz);
    for (const s of [-1, 1]) { const b = box(.36, h * .62, .12, DARK, .02, g, s * w * .38, h * .27 + 1, fz + .01); b.rotation.z = s * .55; } }
  // tejado a dos aguas con tejas reales + chimenea
  const roofM = clone(ci % 3 === 2 ? M.roofG : M.roof, 2, 2); const rh = w * .42;
  const geo = new THREE.BufferGeometry(); const hw = w / 2 + .8, hd = d / 2 + .8;
  const v = [-hw, 0, -hd, hw, 0, -hd, 0, rh, -hd, -hw, 0, hd, hw, 0, hd, 0, rh, hd];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex([0, 2, 1, 3, 4, 5, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 4]); geo.computeVertexNormals();
  const uv = [0, 0, 1, 0, .5, 1, 0, 0, 1, 0, .5, 1]; geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const gable = new THREE.Mesh(geo, wall); gable.position.y = h; g.add(gable);
  for (const s of [-1, 1]) { const len = Math.hypot(hw, rh) + .4; const r = box(len, .5, d + 2, roofM, .05, g, s * hw / 2, h + rh / 2 + .1, 0); r.rotation.z = -s * Math.atan2(rh, hw); }
  box(1.4, 4, 1.4, clone(M.brick, 1, 1), .05, g, w * .25, h + rh * .7, -d * .15);
  // ventanas con contraventanas, jardinera y puerta con farol
  const shut = mat([0x2a6a4a, 0x3a5a8a, 0x8a2a2a, 0x1a1a1a][ci % 4], { roughness: .6 });
  for (const [wx, wy] of [[-w * .28, h * .72], [w * .28, h * .72], [-w * .28, h * .28 + .5]]) { box(2.2, 2.4, .3, mat(0xf8f6f0), .05, g, wx, wy, d / 2 + .1); const gl = box(1.8, 2.0, .2, new THREE.MeshPhysicalMaterial({ color: 0x2a4058, roughness: .06, metalness: .3, clearcoat: 1 }), .02, g, wx, wy, d / 2 + .2);
    for (const s of [-1, 1]) box(1, 2.4, .16, shut, .03, g, wx + s * 1.6, wy, d / 2 + .2); box(2.4, .5, .7, mat(0x6a3a1e), .05, g, wx, wy - 1.45, d / 2 + .5); for (let j = 0; j < 4; j++) sphere(.3, mat([0xe8202a, 0xffd23f, 0xff6aa0, 0xffffff][(j + ci) % 4], { roughness: .7 }), g, wx - .75 + j * .5, wy - 1.05, d / 2 + .6, 8, 6); }
  const door = box(2.4, 4.4, .3, mat(0x6a3a1e, { roughness: .6 }), .1, g, w * .26, 2.8, d / 2 + .12); g.door = door;
  box(3, .3, .8, DARK, .05, g, w * .26, 5.2, d / 2 + .4);
  if (o.name) { const t = textPlane(4.6, 1.2, 460, 120, (c, W, H) => { c.fillStyle = '#5a3418'; c.beginPath(); c.roundRect(0, 0, W, H, 18); c.fill(); c.strokeStyle = '#e8c070'; c.lineWidth = 8; c.strokeRect(10, 10, W - 20, H - 20); txt(c, o.name, W / 2, H / 2 + 4, 74, '#ffe8a0'); }); t.position.set(w * .26, 6.2, d / 2 + .4); g.add(t); g.nameplate = t; }
  sphere(.4, glow(0xffd890, .6), g, w * .26 + 1.8, 4.8, d / 2 + .6, 8, 6);
  // jardín delantero con valla blanca y flores
  if (o.garden !== false) { for (let i = 0; i < 9; i++) { box(.3, 1.6, .3, mat(0xffffff), .05, g, -w / 2 + i * w / 8, .8, d / 2 + 5); } box(w, .2, .2, mat(0xffffff), .02, g, 0, 1.3, d / 2 + 5); box(w, .2, .2, mat(0xffffff), .02, g, 0, .6, d / 2 + 5);
    for (let i = 0; i < 8; i++) { const fx = -w / 2 + 1 + i * (w - 2) / 7; cyl(.06, .06, .9, mat(0x2a7a2a), 4, g, fx, .45, d / 2 + 3.5); sphere(.32, mat([0xff3a6a, 0xffd23f, 0x9a5aff, 0xffffff][(i + ci) % 4], { roughness: .7 }), g, fx, 1, d / 2 + 3.5, 8, 6); } }
  return shadowAll(g); }

// ---------- la WALZE ----------
// cilindro de radio R y largo L con el eje en x; g.position.z = posición del contacto; set(z) la hace rodar (ángulo = z/R)
export function walze(p, M, R = 150, L = 1500) { const g = G(p); const rot = G(g, 0, R, 0); g.R = R; g.L = L;
  const rock = clone(M.rockW, 16, 24, 0xc8d4f0); rock.emissive = new THREE.Color(0x3a3836); rock.emissiveIntensity = 1; rock.roughness = 1; const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 96, 6), rock); body.rotation.z = PI / 2; body.castShadow = true; body.receiveShadow = true; rot.add(body);
  // franjas de tierra y hierba asomando por fuera (la capa de fuera es la cara de abajo del suelo enrollado)
  // piedras que sobresalen (en una salta Paul)
  const r = RNG(7); const KN = [];
  for (let i = 0; i < 140; i++) { const a = r() * PI * 2, x = (r() - .5) * L * .96, s = 2 + r() * 7; const k = box(s * 1.6, s, s * 1.3, clone(M.rock, 1, 1, 0xa8a094), s * .3, rot, x, Math.cos(a) * (R + s * .3), Math.sin(a) * (R + s * .3)); k.rotation.x = a; KN.push(k); }
  // caras laterales: espiral de capas (roca, tierra, hierba) con siluetas de casas y árboles atrapados
  const cap = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#5a4a3a'; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h / 2; const turns = 13;
    for (let k = 0; k < 2400; k++) { const t = k / 2400, a = t * turns * PI * 2, rr = 20 + t * (w / 2 - 24); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      c.fillStyle = '#7a6a58'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.fillStyle = '#4a8a2a'; c.beginPath(); c.arc(cx + Math.cos(a) * (rr + 9), cy + Math.sin(a) * (rr + 9), 4, 0, 7); c.fill();
      c.fillStyle = '#3a2e24'; c.beginPath(); c.arc(cx + Math.cos(a) * (rr - 11), cy + Math.sin(a) * (rr - 11), 3, 0, 7); c.fill(); }
    const rr2 = RNG(3); for (let k = 0; k < 70; k++) { const t = .15 + rr2() * .8, a = t * turns * PI * 2, rr = 20 + t * (w / 2 - 24); const x = cx + Math.cos(a) * (rr + 2), y = cy + Math.sin(a) * (rr + 2); c.save(); c.translate(x, y); c.rotate(a + PI / 2);
      if (k % 3) { c.fillStyle = ['#f2d27a', '#f0b8a0', '#f4ecd8', '#d8e8c8'][k % 4]; c.fillRect(-7, -9, 14, 9); c.fillStyle = '#a8402a'; c.beginPath(); c.moveTo(-9, -9); c.lineTo(0, -16); c.lineTo(9, -9); c.fill(); c.fillStyle = '#2a4058'; c.fillRect(-4, -7, 3, 3); }
      else { c.fillStyle = '#5a3a1e'; c.fillRect(-1.5, -8, 3, 8); c.fillStyle = '#3a7a2a'; c.beginPath(); c.arc(0, -11, 6, 0, 7); c.fill(); } c.restore(); }
    const gr = c.createRadialGradient(cx, cy, 0, cx, cy, w / 2); gr.addColorStop(0, 'rgba(0,0,0,.25)'); gr.addColorStop(.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.CircleGeometry(R + .3, 96), new THREE.MeshStandardMaterial({ map: cap, roughness: .95 })); d.position.x = s * (L / 2 + .2); d.rotation.y = s * PI / 2; rot.add(d); }
  // polvo/rocas que caen delante del contacto se animan en main (dust/piedras)
  g.rot = rot; g.KN = KN; g.set = (z, ang = null) => { g.position.z = z; rot.rotation.x = ang ?? z / R; }; return g; }

// ---------- el valle ----------
export function tal(scene, X, M) { const g = G(scene, X);
  const grass = plane(4000, 4000, clone(M.grass, 260, 260), g, 0, -.04, 0);
  const road = plane(26, 4000, clone(M.road, 3, 300), g, 0, .03, 0); road.material.polygonOffset = true; road.material.polygonOffsetFactor = -1;
  // roca desnuda detrás de la Walze (allí ya no queda suelo)
  const bare = plane(4000, 2000, clone(M.rock, 120, 60), g, 0, .08, -1000); bare.material.polygonOffset = true; bare.material.polygonOffsetFactor = -3;
  // vallas a los lados del camino, árboles, balas de paja, flores
  const r = RNG(21); const deco = G(g);
  for (let z = -1400; z < 1600; z += 9) for (const s of [-1, 1]) { box(.5, 2.6, .5, WOOD2, .08, deco, s * 17, 1.3, z); box(.3, .32, 9.2, WOOD, .05, deco, s * 17, 2.0, z + 4.5); box(.3, .32, 9.2, WOOD, .05, deco, s * 17, 1.1, z + 4.5); }
  for (let i = 0; i < 160; i++) { const s = r() < .5 ? -1 : 1, x = s * (40 + r() * 600), z = -1400 + r() * 3000; tree(deco, x, z, 1.4 + r() * 1.6); }
  for (let i = 0; i < 60; i++) { const s = r() < .5 ? -1 : 1, x = s * (26 + r() * 200), z = -1400 + r() * 3000; const b = cyl(2.2, 2.2, 3, mat(0xe8c870, { roughness: 1, map: rep(noiseTex('#e0c070', ['#c8a850', '#f0d890'], 900, 1, 1), 2, 1) }), 16, deco, x, 2.2, z); b.rotation.z = PI / 2; }
  for (let i = 0; i < 400; i++) { const s = r() < .5 ? -1 : 1, x = s * (18.5 + r() * 40), z = -1400 + r() * 3000; sphere(.35 + r() * .2, mat([0xff3a6a, 0xffd23f, 0x9a5aff, 0xffffff, 0xff8a2a][i % 5], { roughness: .8 }), deco, x, .35, z, 6, 4); }
  // montañas bajas al fondo (más bajas que la Walze) con nieve en la cima
  for (let i = 0; i < 26; i++) { const a = -1.2 + i / 25 * 2.4 + PI, d = 1500 + (i % 3) * 300; const hgt = 150 + (i * 37 % 90); const m = new THREE.Mesh(new THREE.ConeGeometry(260 + (i % 4) * 60, hgt, 7), mat(i % 2 ? 0x5a7a4a : 0x6a8a5a, { roughness: 1, flatShading: true })); m.position.set(Math.sin(a) * d, hgt / 2 - 4, Math.cos(a) * d); g.add(m);
    const cp = new THREE.Mesh(new THREE.ConeGeometry((260 + (i % 4) * 60) * .28, hgt * .28, 7), mat(0xf4f8ff, { roughness: .8, flatShading: true })); cp.position.set(m.position.x, hgt * .86 - 4, m.position.z); g.add(cp); }
  for (let i = 0; i < 18; i++) { const a = (i % 2 ? 1 : -1) * (PI / 2 + (i * .13)), d = 1300 + (i % 3) * 200; const hgt = 120 + (i * 29 % 70); const m = new THREE.Mesh(new THREE.ConeGeometry(300, hgt, 7), mat(0x5a7a4a, { roughness: 1, flatShading: true })); m.position.set(Math.sin(a) * d, hgt / 2 - 4, Math.cos(a) * d + (i - 9) * 120); g.add(m); }
  // cobertizo + valla que la Walze aplasta (plano 4)
  const squash = G(g, 0, 0, 0); haus(squash, -30, 0, PI / 2, 3, M, { w: 10, d: 8, h: 7, garden: false }); for (let i = 0; i < 8; i++) box(.4, 2.4, .4, WOOD2, .05, squash, -18 + i * 3, 1.2, 10); box(24, .3, .3, WOOD, .03, squash, -7.5, 1.8, 10);
  const bridge = G(g, 0, 0, 0); { box(14, 1.2, 30, WOOD, .1, bridge, 0, 1.2, 0); for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) box(.4, 2.6, .4, WOOD2, .05, bridge, s * 6.6, 2.8, -14 + i * 4.6); box(.3, .3, 30, WOOD, .03, bridge, s * 6.6, 3.8, 0); } const water = plane(80, 30, new THREE.MeshPhysicalMaterial({ color: 0x3a7ab8, roughness: .1, metalness: .2, transmission: 0, clearcoat: 1 }), bridge, 0, .3, 0); water.rotation.z = PI / 2; }
  return { g: shadowAll(g), bare, squash, bridge, deco, road }; }

// ---------- corte de capas: el suelo enrollado visto de lado ----------
// bandas horizontales de roca y tierra con huecos donde quedan casas, jardines, árboles, bancos y farolas; frente en z = 0, la cámara pasa de lado (x)
export function schichten(scene, X, M) { const g = G(scene, X); const r = RNG(41);
  const soil = clone(M.dirt, 30, 2), stone = clone(M.rock, 30, 2), grassTop = mat(0x4a8a2a, { roughness: 1 });
  const bands = [[0, 6, stone], [16, 6, soil], [32, 7, stone], [49, 6, soil], [65, 8, stone], [83, 5, soil], [98, 40, stone]];
  for (const [y, h, m] of bands) { box(600, h, 40, m, 0, g, 0, y + h / 2, -14); box(600, .8, 30, grassTop, .1, g, 0, y + h + .4, -12); }
  // huecos: interiores oscuros con lo que quedó atrapado
  const gaps = [[6, 10], [22, 10], [39, 10], [55, 10], [73, 10], [88, 10]];
  for (const [gy, gh] of gaps) { box(600, gh, 1, mat(0x14100c, { roughness: 1 }), 0, g, 0, gy + gh / 2, -32);
    for (let x = -280; x < 280; x += 16 + r() * 14) { const k = Math.floor(r() * 7), sub = G(g, x, gy + .4, -18);
      if (k < 2) { haus(sub, 0, 0, 0, Math.floor(r() * 6), M, { w: 9, d: 7, h: 5.2, garden: false }).scale.setScalar(.9); }
      else if (k === 2) tree(sub, 0, 0, .7 + r() * .2);
      else if (k === 3) { bench(sub, 0, 0, 0); bench(sub, 5, 0, 0); }
      else if (k === 4) { for (let i = 0; i < 5; i++) box(.3, 1.6, .3, mat(0xffffff), .05, sub, i * 1.6, .8, 2); box(7, .2, .2, mat(0xffffff), .02, sub, 3.2, 1.2, 2); for (let i = 0; i < 6; i++) sphere(.35, mat([0xff3a6a, 0xffd23f, 0x9a5aff][i % 3]), sub, i * 1.2, .4, 1, 8, 6); }
      else if (k === 5) { cyl(.18, .24, 7, IRON, 8, sub, 0, 3.5, 0); sphere(.6, glow(0xffd890, 1.2), sub, 0, 7.2, 0, 10, 8); }
      else { for (let i = 0; i < 2; i++) { const ch = G(sub, i * 2.4, 0, 0); for (const [a, b] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) box(.18, 1.6, .18, WOOD, .03, ch, a, .8, b); box(1.6, .2, 1.6, WOOD, .03, ch, 0, 1.6, 0); box(1.6, 1.6, .2, WOOD, .03, ch, 0, 2.4, -.7); } } } }
  return { g: shadowAll(g) }; }

// ---------- carros, camas, animales ----------
export function rad(p, x, y, z, rr = 1.6, m = WOOD2) { const w = G(p, x, y, z); const t = new THREE.Mesh(new THREE.TorusGeometry(rr, .22, 6, 20), m); t.rotation.y = PI / 2; w.add(t); for (let i = 0; i < 6; i++) { const s = box(.16, rr * 2, .16, m, .02, w, 0, 0, 0); s.rotation.x = i / 6 * PI; } const hub = cyl(.32, .32, .5, IRON, 10, w, 0, 0, 0); hub.rotation.z = PI / 2; return w; }
// cama con ruedas y asa para empujar (los vecinos la empujan por turnos)
export function bettRad(p, ci = 0) { const g = G(p); const quilt = [0xd8202a, 0x2a6ad8, 0xffd23f, 0x3ab86a, 0xff6aa0, 0x8a5aff][ci % 6];
  box(4.6, .6, 8.4, WOOD, .1, g, 0, 2.0, 0); box(4.4, .9, 8, mat(0xf4f0e8, { roughness: .9 }), .3, g, 0, 2.7, 0);
  box(4.8, 3.4, .5, WOOD, .15, g, 0, 3.1, -4.2); box(4.8, 2.0, .5, WOOD, .15, g, 0, 2.4, 4.2);
  const qT = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#' + quilt.toString(16).padStart(6, '0'); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2) c.fillRect(x * 16, y * 16, 16, 16); }, true);
  const q = box(4.5, .5, 5.6, mat(0xffffff, { map: qT, roughness: .95 }), .25, g, 0, 3.3, 1.1); g.quilt = q; const pil = box(3, .7, 1.6, mat(0xffffff, { roughness: 1 }), .35, g, 0, 3.4, -3.1); g.pillow = pil;
  // asa para empujar y ruedas
  for (const s of [-1, 1]) cyl(.12, .12, 2.6, IRON, 6, g, s * 2, 3.9, 4.9).rotation.x = .5; const hnd = cyl(.14, .14, 4.2, IRON, 6, g, 0, 5.0, 5.5); hnd.rotation.z = PI / 2;
  g.wheels = []; for (const [x, z] of [[-2.5, -3.2], [2.5, -3.2], [-2.5, 3.2], [2.5, 3.2]]) g.wheels.push(rad(g, x, 1.2, z, 1.1, IRON));
  g.lamp = sphere(.35, glow(0xffd890, 0), g, 2.2, 5.2, -4.3, 8, 6); cyl(.06, .06, 1.6, IRON, 4, g, 2.2, 4.4, -4.3);
  return shadowAll(g); }
// caballo de bloques (patas articuladas para trotar)
export function pferd(p, col = 0x8a5a32, mane = 0x2a1a10) { const g = G(p); const m = mat(col, { roughness: .8 }), mn = mat(mane, { roughness: .9 }), hoof = mat(0x1a1a1a);
  const body = G(g, 0, 4.2, 0); box(3, 2.8, 7, m, .6, body, 0, 0, 0);
  const neck = G(body, 0, .8, 3.2); const nk = box(1.8, 4, 1.8, m, .4, neck, 0, 1.6, .6); nk.rotation.x = .45; box(.5, 3.8, 1.6, mn, .1, neck, 0, 2, -.2).rotation.x = .45;
  const head = G(neck, 0, 3.4, 1.8); box(1.6, 1.6, 3.2, m, .4, head, 0, 0, .6); box(1.5, 1, 1.2, mat(col * 1 === col ? 0x5a3a22 : col), .3, head, 0, -.4, 2.1); for (const s of [-1, 1]) { sphere(.18, mat(0x0a0a0a), head, s * .8, .3, .9, 8, 6); box(.35, .9, .3, m, .1, head, s * .5, 1.1, -.4); }
  box(.5, 1.4, .5, mn, .1, head, 0, 1, -.6);
  const tail = G(body, 0, .8, -3.4); const tl = box(.6, 3.4, .6, mn, .2, tail, 0, -1.6, -.4); tl.rotation.x = -.3;
  g.legs = []; for (const [x, z] of [[-1, 2.6], [1, 2.6], [-1, -2.6], [1, -2.6]]) { const l = G(body, x, -1, z); box(.8, 3.2, .8, m, .2, l, 0, -1.6, 0); box(.9, .5, .9, hoof, .1, l, 0, -3.1, .05); g.legs.push(l); }
  g.body = body; g.head = head; g.neck = neck; g.tail = tail; return shadowAll(g); }
export function trab(a, T, sp = 1, k = 1) { const ph = T * 9 * sp; a.legs.forEach((l, i) => { l.rotation.x = Math.sin(ph + (i === 0 || i === 3 ? 0 : PI)) * .55 * k; }); a.body.position.y = (a.bodyY ?? a.body.position.y); if (a.bodyY == null) a.bodyY = a.body.position.y; a.body.position.y = a.bodyY + Math.abs(Math.sin(ph)) * .35 * k; a.neck.rotation.x = Math.sin(ph * 2) * .06 * k; a.tail.rotation.x = Math.sin(ph) * .2; }
// cabra de la Oma con silla, y una caña con una manzana colgando delante de su nariz
export function ziege(p) { const g = G(p); const m = mat(0xf4f0e8, { roughness: 1 }), m2 = mat(0x9a8a7a, { roughness: .9 }), hoof = mat(0x2a2a2a);
  const body = G(g, 0, 3.0, 0); box(2.4, 2.2, 4.6, m, .6, body, 0, 0, 0);
  const neck = G(body, 0, .6, 2.1); box(1.2, 2.4, 1.2, m, .3, neck, 0, 1.0, .3).rotation.x = .3;
  const head = G(neck, 0, 2.3, .9); box(1.3, 1.3, 2, m, .4, head, 0, 0, .4); box(1, .8, .9, m2, .2, head, 0, -.3, 1.3);
  for (const s of [-1, 1]) { sphere(.15, mat(0x0a0a0a), head, s * .66, .2, .8, 8, 6); const hn = box(.25, 1.4, .25, m2, .08, head, s * .4, .9, -.3); hn.rotation.x = -.6; hn.rotation.z = s * -.2; const ear = box(.9, .3, .4, m, .1, head, s * .9, .3, -.1); ear.rotation.z = s * -.3; }
  box(.35, .9, .3, mat(0xffffff, { roughness: 1 }), .1, head, 0, -1.0, 1.0);
  g.legs = []; for (const [x, z] of [[-.8, 1.6], [.8, 1.6], [-.8, -1.6], [.8, -1.6]]) { const l = G(body, x, -.8, z); box(.6, 2.3, .6, m, .15, l, 0, -1.1, 0); box(.66, .4, .66, hoof, .08, l, 0, -2.2, 0); g.legs.push(l); }
  const tail = G(body, 0, .8, -2.3); box(.4, .9, .3, m, .1, tail, 0, .2, -.2);
  // silla roja con manta y la caña con la manzana
  box(2.7, .4, 2.4, mat(0xc81a2a, { roughness: .7 }), .1, body, 0, 1.3, 0); box(2.8, 1.2, 2.6, mat(0x2a6ad8, { roughness: 1 }), .1, body, 0, .7, 0);
  const rod = G(body, .9, 1.5, -.4); const st = cyl(.08, .1, 7, WOOD2, 6, rod, 0, 2.3, 2.2); st.rotation.x = 1.05; const line = cyl(.02, .02, 1.6, mat(0xffffff), 4, rod, 0, 4.0, 5.2); g.apple = G(rod, 0, 3.2, 5.2);
  const ap = sphere(.5, new THREE.MeshPhysicalMaterial({ color: 0xd8202a, roughness: .25, clearcoat: 1 }), g.apple, 0, 0, 0, 14, 10); cyl(.05, .05, .4, WOOD2, 4, g.apple, 0, .55, 0); box(.4, .1, .25, mat(0x3a9a2a), .03, g.apple, .2, .6, 0);
  g.body = body; g.head = head; g.neck = neck; g.tail = tail; g.rod = rod; return shadowAll(g); }
// casa sobre ruedas (la ciudad que no puede quedarse quieta)
export function rollhaus(p, ci, M) { const g = G(p); box(14, 1, 12, WOOD, .1, g, 0, 3.4, 0); const h = haus(g, 0, -.5, 0, ci, M, { w: 11, d: 9, h: 7.5, garden: false }); h.position.y = 3.9; g.wheels = [];
  for (const [x, z] of [[-7.2, -4], [7.2, -4], [-7.2, 4], [7.2, 4]]) g.wheels.push(rad(g, x, 2.4, z, 2.4)); const dr = box(.4, .4, 8, WOOD2, .05, g, 0, 3.0, 9); for (const s of [-1, 1]) box(.3, .3, 9, WOOD2, .04, g, s * 2, 3.4, 10); return shadowAll(g); }
// boda: arco de flores sobre ruedas
export function hochzeitsBogen(p) { const g = G(p); const fl = [0xffffff, 0xff9ab8, 0xffd8e8, 0xff6a9a]; const a = new THREE.Mesh(new THREE.TorusGeometry(6, .5, 8, 30, PI), mat(0xffffff)); a.position.y = 4; g.add(a);
  for (let i = 0; i < 40; i++) { const t = i / 39 * PI; sphere(.6, mat(fl[i % 4], { roughness: .8 }), g, Math.cos(t) * 6, 4 + Math.sin(t) * 6, (i % 2 - .5) * .6, 8, 6); } for (const s of [-1, 1]) box(.6, 4, .6, mat(0xffffff), .1, g, s * 6, 2, 0); return shadowAll(g); }
export function strauss(p) { const g = G(p); const fl = [0xffffff, 0xff9ab8, 0xff3a6a, 0xffd8e8]; cyl(.18, .1, 1.2, mat(0x2a7a2a), 6, g, 0, -.5, 0); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; sphere(.32, mat(fl[i % 4], { roughness: .8 }), g, Math.cos(a) * .35 * (i % 2 ? 1 : .5), .25 + (i % 3) * .08, Math.sin(a) * .35 * (i % 2 ? 1 : .5), 8, 6); } box(.5, .2, .5, mat(0xffffff), .05, g, 0, -.2, 0); return shadowAll(g); }
// letrero de la escuela al borde del camino
export function schulSchild(p, text, sub = '') { const g = G(p); for (const s of [-1, 1]) box(.4, 7, .4, WOOD2, .05, g, s * 2.6, 3.5, 0);
  const t = textPlane(6.4, 3.6, 640, 360, (c, w, h) => { c.fillStyle = '#6a4224'; c.fillRect(0, 0, w, h); c.fillStyle = '#1e3a2a'; c.fillRect(20, 20, w - 40, h - 40); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 30; c.beginPath(); c.moveTo(60, 100); c.lineTo(500, 60); c.stroke(); c.font = `700 ${text.length > 9 ? 110 : 140}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f4f4ec'; c.fillText(text, w / 2, sub ? h * .42 : h / 2); if (sub) { c.font = `700 52px ${FONT}`; c.fillStyle = '#ffd23f'; c.fillText(sub, w / 2, h * .78); } });
  t.position.set(0, 5.3, .22); g.add(t); box(6.8, 4, .3, WOOD, .1, g, 0, 5.3, 0); return shadowAll(g); }
// Porsche descapotable rojo de los ricos (dos asientos de cuero claro, parabrisas bajo, llantas brillantes)
export function cabrio(p, col = 0xc8101a) { const g = G(p); const paint = new THREE.MeshPhysicalMaterial({ color: col, roughness: .16, metalness: .5, clearcoat: 1, clearcoatRoughness: .04 }), dk = mat(0x111114, { roughness: .45 }), chrome = mat(0xe8ecf2, { metalness: 1, roughness: .12 }), leather = mat(0xe8d4b0, { roughness: .6 });
  const lo = box(5.2, 1.3, 11, paint, .6, g, 0, 1.6, 0); const hood = sphere(1, paint, g, 0, 2.1, 3.0, 24, 14); hood.scale.set(2.55, .62, 2.9); const rear = sphere(1, paint, g, 0, 2.1, -3.2, 24, 14); rear.scale.set(2.55, .7, 2.6);
  for (const s of [-1, 1]) { const fen = sphere(1, paint, g, s * 2.1, 1.9, 3.3, 16, 10); fen.scale.set(.85, .8, 1.6); const fr = sphere(1, paint, g, s * 2.1, 1.95, -3.3, 16, 10); fr.scale.set(.9, .85, 1.7); }
  box(4.4, .9, 4, dk, .3, g, 0, 2.2, -.4); for (const s of [-1, 1]) { box(1.7, .6, 1.8, leather, .25, g, s * 1.05, 2.5, -.6); box(1.7, 2, .5, leather, .25, g, s * 1.05, 3.4, -1.5); sphere(.55, leather, g, s * 1.05, 4.5, -1.6, 10, 8); }
  const ws = box(4.6, 1.3, .12, new THREE.MeshPhysicalMaterial({ color: 0x9ad8ff, roughness: .04, transparent: true, opacity: .35, metalness: .2 }), .05, g, 0, 3.1, 1.5); ws.rotation.x = -.45; box(4.7, .14, .2, chrome, .03, g, 0, 3.7, 1.2);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(.6, .1, 6, 18), dk); sw.position.set(-1.05, 3.0, .7); sw.rotation.x = -.9; g.add(sw);
  g.wheels = []; for (const [x, z] of [[-2.35, 3.3], [2.35, 3.3], [-2.35, -3.3], [2.35, -3.3]]) { const w = G(g, x, 1.05, z); const t = cyl(1.05, 1.05, .9, dk, 20, w, 0, 0, 0); t.rotation.z = PI / 2; const rm = cyl(.66, .66, .92, chrome, 5, w, 0, 0, 0); rm.rotation.z = PI / 2; g.wheels.push(w); }
  for (const s of [-1, 1]) { const hl = sphere(.42, glow(0xfff8e0, .8), g, s * 1.6, 2.1, 5.35, 12, 8); hl.scale.z = .45; box(1.4, .22, .1, glow(0xff2a2a, .9), .05, g, s * 1.4, 2.2, -5.5); }
  box(2.4, .5, .1, chrome, .05, g, 0, 1.3, 5.52); return shadowAll(g); }
export function tasse(p, col = 0xffffff) { const g = G(p); cyl(.32, .26, .6, mat(col, { roughness: .3 }), 14, g, 0, .3, 0); cyl(.29, .29, .05, mat(0x4a2a14), 14, g, 0, .56, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 6, 12), mat(col)); h.position.set(.36, .32, 0); g.add(h); return shadowAll(g); }
// cámara de la tele en trípode con la reportera
export function tvKamera(p) { const g = G(p); for (let i = 0; i < 3; i++) { const l = cyl(.08, .08, 5, IRON, 6, g, 0, 2.4, 0); l.rotation.z = .3; l.rotation.y = i / 3 * PI * 2; l.position.set(Math.sin(i / 3 * PI * 2) * .7, 2.4, Math.cos(i / 3 * PI * 2) * .7); }
  const c = G(g, 0, 5, 0); box(1.4, 1.6, 3.2, mat(0x1a1a1e, { metalness: .3, roughness: .4 }), .2, c, 0, 0, 0); const lens = cyl(.55, .65, 1.4, mat(0x0a0a0a, { metalness: .5, roughness: .2 }), 16, c, 0, 0, 2.2); lens.rotation.x = PI / 2;
  sphere(.4, new THREE.MeshPhysicalMaterial({ color: 0x3a5a8a, roughness: .02, metalness: .8 }), c, 0, 0, 2.9, 12, 8).scale.z = .3; sphere(.16, glow(0xff1a1a, 2), c, .5, .9, 1.4, 8, 6);
  const t = textPlane(1.2, .6, 120, 60, (x, w, h) => { x.fillStyle = '#d81a2a'; x.fillRect(0, 0, w, h); txt(x, 'TV', w / 2, h / 2 + 2, 44, '#fff'); }); t.position.set(.72, .2, 0); t.rotation.y = PI / 2; c.add(t); g.head = c; return shadowAll(g); }
export function mikro(p) { const g = G(p); cyl(.12, .1, 1.4, mat(0x1a1a1e), 8, g, 0, 0, 0); sphere(.3, mat(0x3a3a3a, { roughness: .9 }), g, 0, .8, 0, 10, 8); box(.5, .4, .3, mat(0xd81a2a), .05, g, 0, .4, 0); return shadowAll(g); }
// pantallas: móvil con el vídeo (40 Mio.) y la tele con las noticias
export function screenTex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return { t, c, w, h, draw: (k, T) => { draw(c, w, h, k, T); t.needsUpdate = true; } }; }
export function handy(p) { const g = G(p); box(1.1, 2.1, .16, mat(0x14141a, { metalness: .6, roughness: .25 }), .14, g, 0, 0, 0);
  const S = screenTex(300, 580, (c, w, h, k, T) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#87c8ff'); gr.addColorStop(.55, '#c8e8a0'); gr.addColorStop(1, '#5a9a3a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#6a6460'; c.beginPath(); c.arc(w * .5, h * .5 - 40, 150, PI, 2 * PI); c.fill(); c.fillStyle = '#b8a888'; c.fillRect(0, h * .5 - 40, w, 140);
    for (let i = 0; i < 9; i++) { const x = 20 + i * 32 + Math.sin(T * 9 + i) * 3, y = h * .5 + 40 + (i % 3) * 18; c.fillStyle = ['#d8202a', '#2a6ad8', '#ffd23f', '#3ab86a'][i % 4]; c.fillRect(x, y - 16, 12, 16); c.fillStyle = '#f0c8a0'; c.fillRect(x + 1, y - 26, 10, 10); }
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h - 120, w, 120); c.font = `700 26px ${FONT}`; c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText('@dasrennendedorf', 16, h - 82); c.font = `700 20px ${FONT}`; c.fillText('Wie lange noch?? 😂', 16, h - 50);
    c.textAlign = 'center'; c.fillStyle = '#ff2a5a'; c.font = `700 46px ${FONT}`; c.fillText('♥', w - 34, h * .42); c.fillStyle = '#fff'; c.font = `700 24px ${FONT}`; c.fillText(k > 0 ? (Math.round(lerp0(0, 40, k) * 10) / 10).toFixed(1).replace('.', ',') + ' Mio.' : '0', w - 40, h * .42 + 34);
    c.fillText('▶ ' + Math.round(lerp0(0, 40, k)) + ' Mio.', w * .5, 40); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.98, 1.9), new THREE.MeshBasicMaterial({ map: S.t, toneMapped: false })); m.position.z = .09; g.add(m); g.S = S; return shadowAll(g); }
const lerp0 = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));
export function fernseher(p) { const g = G(p); box(9, 5.4, .5, mat(0x111114, { metalness: .5, roughness: .3 }), .2, g, 0, 0, 0); box(2, 2.4, 1.4, mat(0x111114), .1, g, 0, -3.6, 0); box(4, .3, 2.4, mat(0x111114), .1, g, 0, -4.8, 0);
  const S = screenTex(640, 360, (c, w, h, k, T) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9ad0f8'); gr.addColorStop(.5, '#d8ecc0'); gr.addColorStop(1, '#6aa04a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7a746c'; c.beginPath(); c.arc(w * .5, h * .62, 200, PI, 2 * PI); c.fill(); c.fillStyle = '#c8b898'; c.fillRect(0, h * .62, w, h);
    for (let i = 0; i < 16; i++) { const x = 30 + i * 38, y = h * .78; c.fillStyle = ['#d8202a', '#2a6ad8', '#ffd23f', '#3ab86a', '#ff6aa0'][i % 5]; c.fillRect(x, y - 22, 16, 22); c.fillStyle = '#f0c8a0'; c.fillRect(x + 2, y - 36, 12, 12); }
    c.fillStyle = '#c8101a'; c.fillRect(0, h - 92, w, 54); c.fillStyle = '#fff'; c.fillRect(0, h - 38, w, 38); c.font = `700 34px ${FONT}`; c.textAlign = 'left'; c.fillStyle = '#fff'; c.fillText('DAS DORF, DAS NICHT MEHR RENNT', 16, h - 56);
    c.fillStyle = '#1a1a1a'; c.font = `700 22px ${FONT}`; c.fillText('NACHRICHTEN  •  LIVE  •  ' + (Math.floor(T) % 2 ? '●' : '○'), 16, h - 12); c.fillStyle = '#c8101a'; c.fillRect(w - 110, 16, 94, 40); c.fillStyle = '#fff'; c.font = `700 26px ${FONT}`; c.fillText('LIVE', w - 96, 45); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.9), new THREE.MeshBasicMaterial({ map: S.t, toneMapped: false })); m.position.z = .27; g.add(m); g.S = S; return shadowAll(g); }
// el árbol gigante (nadie sabe cómo se llama) y el manzano pequeño de la Oma
export function riesenbaum(p) { const g = G(p); const bark = mat(0x5a3a22, { roughness: 1, map: rep(noiseTex('#5a3a22', ['#4a2e1a', '#6a4628', '#3a2414'], 1800, 1, 1), 2, 4) });
  cyl(5, 8, 40, bark, 14, g, 0, 20, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, b = cyl(1.4, 3, 26, bark, 8, g, Math.cos(a) * 8, 44, Math.sin(a) * 8); b.rotation.z = Math.cos(a) * .6; b.rotation.x = -Math.sin(a) * .6; const r0 = cyl(1, 3, 10, bark, 8, g, Math.cos(a) * 8, 2, Math.sin(a) * 8); r0.rotation.z = -Math.cos(a) * .9; r0.rotation.x = Math.sin(a) * .9; }
  const lv = [0x2f7a2e, 0x3a8a34, 0x2a6a28, 0x4a9a3a]; const r = RNG(5); for (let i = 0; i < 46; i++) { const a = r() * PI * 2, d = r() * 30, y = 50 + r() * 26 - d * .3; const s = sphere(9 + r() * 7, mat(lv[i % 4], { roughness: 1 }), g, Math.cos(a) * d, y, Math.sin(a) * d, 12, 8); s.scale.y = .75; }
  return shadowAll(g); }
export function apfelbaum(p, s = 1) { const g = G(p); cyl(.25, .35, 4, mat(0x6a4628, { roughness: 1 }), 8, g, 0, 2, 0); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; sphere(1.1, mat([0x3a8a34, 0x4a9a3a][i % 2], { roughness: 1 }), g, Math.cos(a) * 1.1, 4.4 + (i % 2) * .5, Math.sin(a) * 1.1, 10, 8); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .4; sphere(.28, new THREE.MeshPhysicalMaterial({ color: 0xd8202a, roughness: .3, clearcoat: 1 }), g, Math.cos(a) * 1.9, 4.1 + (i % 3) * .5, Math.sin(a) * 1.9, 10, 8); }
  cyl(1.4, 1.6, .3, mat(0x4a3020, { roughness: 1 }), 16, g, 0, .15, 0); const st = cyl(.08, .08, 3.6, WOOD, 6, g, .7, 1.8, 0); g.scale.setScalar(s); return shadowAll(g); }
export function spaten(p) { const g = G(p); cyl(.1, .1, 4, WOOD, 6, g, 0, 2, 0); box(.8, .3, .2, WOOD, .05, g, 0, 4, 0); box(1, 1.3, .08, mat(0xa8acb4, { metalness: .8, roughness: .3 }), .05, g, 0, -.5, 0); return shadowAll(g); }
export function giesskanne(p) { const g = G(p); const m = mat(0x2a8a5a, { metalness: .4, roughness: .4 }); cyl(.6, .7, 1.2, m, 14, g, 0, .6, 0); const s = cyl(.08, .14, 1.6, m, 8, g, 0, .9, .9); s.rotation.x = -1; const h = new THREE.Mesh(new THREE.TorusGeometry(.45, .08, 6, 12, PI), m); h.position.set(0, 1.2, -.2); h.rotation.y = PI / 2; g.add(h); return shadowAll(g); }
// zimmer con cama sin ruedas (el final)
export function zimmerEnd(scene, X, M) { const g = G(scene, X); box(30, .4, 30, clone(M.planks, 3, 3, 0xd8b890), 0, g, 0, -.2, 0); const wall = mat(0xf4e8d0, { roughness: .9 }); box(30, 16, .4, wall, 0, g, 0, 8, -15); for (const s of [-1, 1]) box(.4, 16, 30, wall, 0, g, s * 15, 8, 0);
  for (let i = 0; i < 12; i++) box(.2, 16, .5, mat(0xe8d8b8), 0, g, -14 + i * 2.6, 8, -14.8);
  const win = G(g, 6, 9, -14.7); box(6, 6, .3, mat(0xffffff), .1, win, 0, 0, 0); const gl = box(5.2, 5.2, .2, new THREE.MeshBasicMaterial({ color: 0x1a2a5a }), 0, win, 0, 0, .1); for (let i = 0; i < 14; i++) sphere(.06, new THREE.MeshBasicMaterial({ color: 0xffffff }), win, -2.4 + (i * 1.7) % 4.8, -2.2 + (i * 2.3) % 4.4, .22, 4, 4);
  box(.2, 5.2, .2, mat(0xffffff), 0, win, 0, 0, .25); box(5.2, .2, .2, mat(0xffffff), 0, win, 0, 0, .25);
  const bed = G(g, -4, 0, -6); box(6, 1.6, 10, WOOD, .2, bed, 0, .8, 0); box(5.8, 1, 9.6, mat(0xf4f0e8), .3, bed, 0, 2, 0); box(6.2, 4.4, .6, WOOD, .2, bed, 0, 2.2, -5); box(5.8, .6, 6.4, mat(0x2a6ad8, { roughness: 1 }), .3, bed, 0, 2.6, 1.4); box(3.6, .8, 1.8, mat(0xffffff, { roughness: 1 }), .4, bed, 0, 2.7, -3.6);
  box(3, 3, 3, WOOD2, .1, g, 3, 1.5, -11); sphere(.6, glow(0xffd890, .9), g, 3, 3.8, -11, 10, 8); cyl(.7, 1, 1.2, mat(0xf0e0c0, { roughness: .8, transparent: true, opacity: .9 }), 12, g, 3, 4.2, -11);
  g.bed = bed; return { g: shadowAll(g), bed }; }
