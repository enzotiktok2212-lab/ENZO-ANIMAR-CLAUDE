// TIEFSEE — mundo propio, parte 1: Korallenheim (ciudad bajo el mar), criaturas, vehículos y objetos.
// Set KO (x = 0, fondo marino a y = 0; la ciudad hacia -z, la casa de Jonas en +z):
//   casa de Jonas (cocina con ventana redonda hacia la ciudad) en (0, 0, 150); túnel de cristal transitable a lo largo de x en z = 70 (suelo y = 1.2);
//   cúpula principal con torres y Rathaus en (0, 0, -60); Algenfarm (-120, 0, 20); Fußballplatz (120, 0, 10); Spielplatz (75, 0, 105);
//   Hauptschacht (toma de agua con compuertas) en (0, 0, -205) mirando a -z; Wasserwerk al lado; farolas a lo largo de los caminos.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V, lerp, clamp } from './engine.js';
import { txt, skyscraper } from './props.js';
import { rock, koralle, bake } from './ebwelt.js';

const PI = Math.PI;
export const UPD = [];
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const noAO = o => { o.traverse(m => { m.userData.noAO = true; m.userData.noOutline = true; }); return o; };
const glow = (c, i = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .4 });
export const glassM = (op = .16, col = 0xcff4ff) => new THREE.MeshPhysicalMaterial({ color: col, roughness: .04, metalness: 0, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, clearcoat: 1, envMapIntensity: 1.6 });
const steel = mat(0xe8eef2, { metalness: .55, roughness: .3 });
const steelD = mat(0x5a6a78, { metalness: .6, roughness: .35 });
export const label = (w, h, text, o = {}) => { const pw = Math.round(w * 64), ph = Math.round(h * 64);
  const p = textPlane(w, h, pw, ph, (c, W, H) => { c.fillStyle = o.bg ?? '#0e2a3a'; c.beginPath(); c.roundRect(0, 0, W, H, H * .18); c.fill(); if (o.border !== 0) { c.strokeStyle = o.border ?? '#5ae8ff'; c.lineWidth = H * .07; c.beginPath(); c.roundRect(H * .05, H * .05, W - H * .1, H - H * .1, H * .15); c.stroke(); }
    const lines = String(text).split('\n'); const fs = o.size ?? Math.min(H * .62 / lines.length, W * 1.6 / Math.max(...lines.map(l => l.length))); lines.forEach((l, i) => txt(c, l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * fs * 1.05, fs, o.fg ?? '#ffffff')); }, o.glow ?? .9);
  p.userData.noOutline = true; return p; };

// ---------- texturas ----------
// cáusticas: red de líneas brillantes (suma de senos deformados); se mueven en dos capas
export const CAUST = (() => { const S = 256, t = canvasTex(S, S, c => { const im = c.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S * PI * 2, v = y / S * PI * 2;
  const a = Math.sin(u * 3 + Math.sin(v * 2) * 1.3) + Math.sin(v * 3 + Math.sin(u * 2 + 1) * 1.4) + Math.sin((u + v) * 2 + Math.sin(u * 4) * .8);
  const k = Math.pow(clamp(1 - Math.abs(a) / 1.1), 4); const i = (y * S + x) * 4; im.data[i] = 200 * k; im.data[i + 1] = 245 * k; im.data[i + 2] = 255 * k; im.data[i + 3] = 255; } c.putImageData(im, 0, 0); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
const sandT = canvasTex(512, 512, (c, w, h) => { const r = RNG(41); c.fillStyle = '#c9bf9a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = 150 + r() * 70; c.fillStyle = `rgba(${v},${v - 6},${v - 34},${.25 + r() * .4})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
  c.strokeStyle = 'rgba(120,110,80,.18)'; c.lineWidth = 3; for (let y = 0; y < h; y += 22) { c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * .05 + y) * 5); c.stroke(); } });
sandT.wrapS = sandT.wrapT = THREE.RepeatWrapping;
// ventanas iluminadas de las torres
const winT = (seed, base = '#1a3a52', lit = '#ffe7a8') => { const t = canvasTex(128, 256, (c, w, h) => { const r = RNG(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 16) for (let x = 6; x < w; x += 15) { const on = r() < .55; c.fillStyle = on ? (r() < .2 ? '#9ae8ff' : lit) : '#0e2232'; c.fillRect(x, y, 9, 10); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------- piezas de la ciudad ----------
// cúpula de cristal con costillas de acero, anillo de base con luces
export function kuppel(p, x, z, r, o = {}) { const g = G(p, x, 0, z);
  const d = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, 0, PI * 2, 0, PI / 2), glassM(o.op ?? .14)); d.renderOrder = 5; d.userData.noOutline = true; d.userData.noAO = true; g.add(d);
  const rib = new THREE.MeshStandardMaterial({ color: 0xe8f4fa, metalness: .6, roughness: .25 });
  for (let i = 0; i < 12; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .32, 6, 40, PI), rib); t.rotation.y = i / 12 * PI; g.add(t); }
  for (const k of [.35, .65, .88]) { const a = Math.asin(k); const t = new THREE.Mesh(new THREE.TorusGeometry(r * Math.cos(a), .28, 6, 64), rib); t.rotation.x = PI / 2; t.position.y = r * k; g.add(t); }
  const base = new THREE.Mesh(new THREE.TorusGeometry(r, 1.4, 10, 80), mat(0x8aa0ae, { metalness: .5, roughness: .4 })); base.rotation.x = PI / 2; base.position.y = .6; g.add(base);
  for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; sphere(.55, glow(o.light ?? 0x7af0ff, 2.2), g, Math.cos(a) * (r + 1.2), 1.4, Math.sin(a) * (r + 1.2), 8, 6); }
  g.glass = d; return g; }
// tubo de cristal entre a y b (radio r); con suelo si walk
export function tunnel(p, a, b, r = 7, o = {}) { const g = G(p); const dir = b.clone().sub(a), L = dir.length(), mid = a.clone().add(b).multiplyScalar(.5);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 40, 1, true), glassM(.13)); t.renderOrder = 5; t.userData.noOutline = true; t.userData.noAO = true;
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); t.quaternion.copy(q); t.position.copy(mid); g.add(t);
  const rib = mat(0xe8f4fa, { metalness: .6, roughness: .25 });
  for (let k = 0; k <= L; k += 8) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .3, 6, 32), rib); ring.position.copy(a).addScaledVector(dir.clone().normalize(), k); ring.quaternion.copy(q); ring.rotateX(PI / 2); g.add(ring); }
  if (o.walk) { const n = dir.clone().normalize(); const fl = box(L, .5, r * 1.5, mat(0xd8dde2, { roughness: .5 }), .1, g, mid.x, a.y - r + 1.0, mid.z); fl.rotation.y = -Math.atan2(n.z, n.x);
    for (let k = 4; k < L; k += 10) { const pp = a.clone().addScaledVector(n, k); for (const s of [-1, 1]) { const off = V(-n.z, 0, n.x).multiplyScalar(s * r * .68); sphere(.3, glow(0x7af0ff, 2), g, pp.x + off.x, a.y - r + 1.4, pp.z + off.z, 8, 6); } }
    const st = box(L, .12, .8, glow(0x2ad8ff, .9), 0, g, mid.x, a.y - r + 1.27, mid.z); st.rotation.y = fl.rotation.y; }
  return g; }
// farola submarina (poste con esfera luminosa): lista global para encender/apagar
export const LAMPS = [];
export function laterne(p, x, z, h = 9) { const g = G(p, x, 0, z); cyl(.22, .32, h, steelD, 8, g, 0, h / 2, 0); const b = sphere(.9, glow(0xbff4ff, 2.4), g, 0, h + .5, 0, 14, 10); b.userData.noAO = true; cyl(1.0, .4, .5, steelD, 10, g, 0, h + 1.3, 0); LAMPS.push(b); return g; }
export function setLamps(on) { for (const b of LAMPS) b.material.emissiveIntensity = on ? 2.4 : 0; }
// alga larga (cinta que se mece)
const KELP = []; const kelpM = [0x3a7a2a, 0x5a8a24, 0x4a6a1a, 0x6a9a30].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .7, side: THREE.DoubleSide }));
export function kelp(p, x, z, h = 18, seed = 1) { const r = RNG(seed), g = G(p, x, 0, z); for (let i = 0; i < 4; i++) { const geo = new THREE.PlaneGeometry(1.2 + r() * .6, h * (.6 + r() * .5), 1, 10); geo.translate(0, geo.parameters.height / 2, 0);
  const m = new THREE.Mesh(geo, kelpM[i % 4]); m.position.set((r() - .5) * 3, 0, (r() - .5) * 3); m.rotation.y = r() * 3; m.userData.noOutline = true; m.userData.base = geo.attributes.position.array.slice(); m.userData.ph = r() * 6; g.add(m); KELP.push(m); } return g; }
UPD.push(T => { for (const m of KELP) { if (!m.parent?.parent?.visible && !m.parent?.visible) continue; const a = m.geometry.attributes.position, b = m.userData.base; for (let i = 0; i < a.count; i++) { const y = b[i * 3 + 1]; a.array[i * 3] = b[i * 3] + Math.sin(T * 1.3 + y * .18 + m.userData.ph) * y * .05; a.array[i * 3 + 2] = b[i * 3 + 2] + Math.cos(T * 1.1 + y * .15 + m.userData.ph) * y * .03; } a.needsUpdate = true; } });
// rayos de luz desde la superficie
export function godRays(p, cx, cz, n = 8, seed = 3) { const r = RNG(seed), g = G(p); const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { a: { value: .07 } },
  vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: 'uniform float a; varying vec2 vU; void main(){ float e = smoothstep(0.,.35,vU.x)*smoothstep(1.,.65,vU.x); gl_FragColor = vec4(.75,.95,1., a*e*pow(vU.y,1.6)); }' });
  for (let i = 0; i < n; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(10 + r() * 14, 260), m); c.position.set(cx + (r() - .5) * 220, 120, cz + (r() - .5) * 220); c.rotation.set(0, r() * PI, .18 + r() * .1); c.userData.noAO = true; c.userData.noOutline = true; g.add(c); }
  g.mat = m; return g; }
// torre de la ciudad: caja con ventanas iluminadas + remate
function turm(p, x, z, w, h, d, seed, col = 0xffffff) { const m = new THREE.MeshStandardMaterial({ color: col, map: winT(seed), emissive: 0xffffff, emissiveMap: winT(seed), emissiveIntensity: .55, roughness: .3, metalness: .2 }); m.map.repeat.set(w / 10, h / 18); m.emissiveMap.repeat.copy(m.map.repeat);
  box(w, h, d, m, .3, p, x, h / 2, z); box(w + 1, .8, d + 1, steel, .1, p, x, h + .4, z); cyl(.2, .2, 6, steelD, 6, p, x, h + 3.5, z); sphere(.5, glow(0xff3a3a, 2.4), p, x, h + 6.6, z, 8, 6); }

// ---------- KORALLENHEIM ----------
export function korallenheim(scene, X, XM) { const g = G(scene, X); const r = RNG(7);
  // fondo de arena + cáusticas en dos capas
  const sm = new THREE.MeshStandardMaterial({ color: 0xc8d4c8, map: sandT, roughness: .95 }); sandT.repeat.set(60, 60); plane(2400, 2400, sm, g, 0, 0, 0);
  for (let k = 0; k < 2; k++) { const t = CAUST.clone(); t.needsUpdate = true; t.repeat.set(26 + k * 9, 26 + k * 9); const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    const c = plane(1400, 1400, m, g, 0, .06 + k * .02, 0); c.userData.noAO = true; c.renderOrder = 1; UPD.push(T => { t.offset.set(T * (.012 + k * .007), T * (.009 - k * .014)); }); }
  // cúpula principal: torres, Rathaus con reloj y la torre KORALLENHEIM
  const D1 = kuppel(g, 0, -60, 62); const C1 = G(g, 0, 0, -60);
  plane(120, 120, mat(0xd8dde2, { roughness: .6 }), C1, 0, .15, 0);
  [[-24, -18, 12, 44, 12], [22, -20, 14, 50, 12], [-8, -34, 10, 38, 10], [34, 4, 10, 30, 10], [-36, 6, 10, 32, 10], [10, -40, 12, 42, 10], [-22, 26, 9, 22, 9], [28, 28, 9, 20, 9]].forEach(([x, z, w, h, d], i) => turm(C1, x, z, w, h, d, 30 + i, [0xffffff, 0xd8f0ff, 0xfff0e0][i % 3]));
  // Rathaus (más bajo, con torre del reloj)
  const RH = G(C1, 0, 0, 12); const wh = mat(0xf4f0e6, { roughness: .6 }), roofR = mat(0x2a8a8a, { metalness: .4, roughness: .4 });
  box(26, 12, 12, wh, .2, RH, 0, 6, 0); box(28, 1, 14, roofR, .1, RH, 0, 12.5, 0); box(7, 16, 7, wh, .2, RH, 0, 20, 0); const cl = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), mat(0xffffff, { emissive: 0xfff0c0, emissiveIntensity: .6 })); cl.position.set(0, 22, 3.6); RH.add(cl);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(5, 7, 4), roofR); cone.position.y = 31.5; cone.rotation.y = PI / 4; RH.add(cone);
  for (let i = 0; i < 6; i++) box(2.2, 4, .3, mat(0x9ac8e8, { emissive: 0xffd890, emissiveIntensity: .5 }), .05, RH, -10 + i * 4, 6, 6.1);
  const RHL = label(14, 2.4, 'RATHAUS', { bg: '#f4f0e6', fg: '#2a6a6a', border: '#2a8a8a', glow: .2 }); RHL.position.set(0, 10.2, 6.2); RH.add(RHL);
  // torre señal KORALLENHEIM (sobresale de la cúpula)
  const ST = G(g, 46, 0, -112); turm(ST, 0, 0, 12, 72, 12, 77, 0xe8f8ff); const SL = label(26, 5, 'KORALLENHEIM', { bg: '#0a2a3a', fg: '#7af0ff', glow: 1.4 }); SL.position.set(0, 78, 0); ST.add(SL);
  // Algenfarm: tanques altos con algas, luces de cultivo moradas
  const D2 = kuppel(g, -120, 20, 38, { light: 0x9aff7a }); const C2 = G(g, -120, 0, 20); plane(76, 76, mat(0x6a7a5a, { roughness: .8 }), C2, 0, .15, 0);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = -18 + i * 9, z = -9 + j * 9; const tk = cyl(2.6, 2.6, 16, glassM(.22, 0xb8ffd8), 18, C2, x, 8, z); tk.userData.noOutline = true; tk.renderOrder = 4;
    const k = kelp(C2, x, z, 15, i * 3 + j); k.scale.setScalar(.6); cyl(2.9, 2.9, 1, steelD, 18, C2, x, .5, z); cyl(2.9, 2.9, .6, steelD, 18, C2, x, 16.2, z); }
  for (let i = 0; i < 4; i++) box(40, .4, 1.2, glow(0xd86aff, 2.0), .1, C2, 0, 22, -12 + i * 8);
  const AL = label(18, 3, 'ALGENFARM', { bg: '#1a3a1a', fg: '#9aff7a', border: '#9aff7a' }); AL.position.set(0, 26, 0); C2.add(AL);
  // Fußballplatz con césped de verdad y sol artificial
  const D3 = kuppel(g, 120, 10, 36, { light: 0xfff0a0 }); const C3 = G(g, 120, 0, 10);
  const fieldT = canvasTex(512, 340, (c, w, h) => { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#4aa83a' : '#58b444'; c.fillRect(i * w / 10, 0, w / 10 + 1, h); } c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.strokeRect(14, 14, w - 28, h - 28); c.beginPath(); c.moveTo(w / 2, 14); c.lineTo(w / 2, h - 14); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 46, 0, 7); c.stroke(); c.strokeRect(14, h / 2 - 70, 60, 140); c.strokeRect(w - 74, h / 2 - 70, 60, 140); });
  plane(60, 40, mat(0xffffff, { map: fieldT, roughness: .9 }), C3, 0, .2, 0);
  for (const s of [-1, 1]) { const gl = G(C3, s * 28, 0, 0); for (const z of [-5, 5]) cyl(.25, .25, 5, mat(0xffffff), 8, gl, 0, 2.5, z); const cb = cyl(.25, .25, 10, mat(0xffffff), 8, gl, 0, 5, 0); cb.rotation.x = PI / 2; }
  const SUN = sphere(4, new THREE.MeshBasicMaterial({ color: 0xfff6d0 }), C3, 0, 30, 0, 24, 16); SUN.userData.noAO = true; SUN.material.toneMapped = false;
  // Spielplatz-Kuppel: tobogán, columpios, tiovivo, arenero
  const D4 = kuppel(g, 75, 105, 24, { light: 0xff9ad8 }); const C4 = G(g, 75, 0, 105); plane(46, 46, mat(0xe8a070, { roughness: .9 }), C4, 0, .15, 0);
  const SPM = [0xff4a6a, 0xffd23f, 0x2a8ad8, 0x3ab86a];
  { const sl = G(C4, -7, 0, -4); for (const s of [-1, 1]) for (const z of [-1, 1]) cyl(.2, .2, 7, mat(SPM[2]), 8, sl, s * 1.2, 3.5, z * 1.2); box(3, .3, 3, mat(SPM[1]), .1, sl, 0, 7, 0); const ch = box(2.2, .2, 10, mat(SPM[0]), .1, sl, 0, 3.6, 5.6); ch.rotation.x = .62; }
  { const sw = G(C4, 6, 0, -4); for (const s of [-1, 1]) { const a = cyl(.25, .25, 9, mat(SPM[3]), 8, sw, s * 4.5, 4, 0); a.rotation.z = s * .12; } const top = cyl(.25, .25, 10, mat(SPM[3]), 8, sw, 0, 8.4, 0); top.rotation.z = PI / 2; for (const x of [-2, 2]) { for (const z of [-.6, .6]) cyl(.04, .04, 6, steel, 4, sw, x, 5.4, z); box(1.6, .2, 1.4, mat(SPM[0]), .05, sw, x, 2.4, 0); } }
  { const ca = G(C4, 0, 0, 7); cyl(4, 4, .4, mat(SPM[1]), 24, ca, 0, .6, 0); cyl(.3, .3, 4, steel, 8, ca, 0, 2.4, 0); for (let i = 0; i < 4; i++) { const a = i * PI / 2; box(.2, 2, 3.4, mat(SPM[i]), .05, ca, Math.cos(a) * 2, 1.8, Math.sin(a) * 2).rotation.y = -a; } C4.CAR = ca; }
  const SPL = label(16, 3, 'SPIELPLATZ', { bg: '#ffffff', fg: '#ff4a8a', border: '#ff9ad8', glow: .4 }); SPL.position.set(0, 18, 0); C4.add(SPL);
  // túnel de cristal transitable (z = 70) y otros tubos decorativos
  const T1 = tunnel(g, V(-130, 7.5, 70), V(130, 7.5, 70), 7.5, { walk: true });
  tunnel(g, V(-84, 6, 8), V(-60, 6, -40), 5); tunnel(g, V(86, 6, 4), V(60, 6, -40), 5); tunnel(g, V(40, 5, 70), V(64, 5, 88), 4.5);
  // estación de medida de Mira en el túnel (sonda fuera del cristal con cable)
  const MS = G(g, -20, 0, 70); box(3, 3.6, 1.6, steelD, .2, MS, 0, 3, -5.4); const scr = box(2.4, 1.6, .1, glow(0x2ad8ff, .8), .05, MS, 0, 3.8, -4.55); scr.userData.noAO = true;
  cyl(.12, .12, 8, mat(0xffd23f), 6, MS, 0, 6, -9).rotation.x = PI / 2; cyl(.5, .5, 2.6, steel, 10, MS, 0, 6, -13.6).rotation.x = PI / 2; sphere(.4, glow(0xff3a3a, 2), MS, 0, 6, -15, 8, 6);
  // casa de Jonas: casa-cápsula con la cocina y la ventana redonda hacia la ciudad
  const H = korallenHaus(g, 0, 150);
  // Hauptschacht (boca enorme con rejilla y compuertas) y Wasserwerk
  const HS = G(g, 0, 0, -215); const conc = mat(0xb8c4c8, { roughness: .7 });
  box(46, 44, 26, conc, .6, HS, 0, 22, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(15, 2.4, 16, 48), steel); ring.position.set(0, 22, -13.4); HS.add(ring);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(14.2, 48), mat(0x02080c, { roughness: 1 })); hole.position.set(0, 22, -13.2); hole.rotation.y = PI; HS.add(hole);
  const FAN = G(HS, 0, 22, -11.5); for (let i = 0; i < 6; i++) { const b = box(1.6, 12, .5, steelD, .2, FAN, 0, 0, 0); b.geometry = b.geometry.clone(); b.geometry.translate(0, 6, 0); b.rotation.z = i / 6 * PI * 2; b.rotation.y = .4; } cyl(2.4, 2.4, 2, steel, 16, FAN, 0, 0, 0).rotation.x = PI / 2;
  for (let i = -6; i <= 6; i++) { const bar = box(.5, Math.sqrt(Math.max(0, 196 - (i * 2.2) ** 2)) * 2, .5, steel, .1, HS, i * 2.2, 22, -13.8); bar.userData.noOutline = false; }
  const GATE = [-1, 1].map(s => { const h = new THREE.Mesh(new THREE.CircleGeometry(16, 40, s > 0 ? -PI / 2 : PI / 2, PI), mat(0xffc81a, { metalness: .5, roughness: .4, side: THREE.DoubleSide })); h.rotation.y = PI; h.position.set(0, 22, -14.6); HS.add(h);
    const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 30), mat(0x1a1a1a, { side: THREE.DoubleSide })); st.rotation.y = PI; st.position.set(s * 3, 0, -.02); h.add(st); return h; });
  const setGate = k => { GATE[0].position.x = lerp(-34, 0, k); GATE[1].position.x = lerp(34, 0, k); }; setGate(0);
  const HSL = label(24, 4, 'HAUPTSCHACHT', { bg: '#0a2a3a', fg: '#ffffff' }); HSL.position.set(0, 41, -13.5); HSL.rotation.y = PI; HS.add(HSL);
  for (const s of [-1, 1]) { const pp = cyl(4, 4, 140, steel, 20, HS, s * 16, 6, 70); pp.rotation.x = PI / 2; }
  const WW = G(g, -60, 0, -200); box(30, 18, 24, mat(0xd8e0e4, { roughness: .6 }), .5, WW, 0, 9, 0); for (let i = 0; i < 5; i++) box(3, 3, .3, glow(0x9ae8ff, .6), .05, WW, -11 + i * 5.5, 12, 12.1);
  const WWL = label(18, 3, 'WASSERWERK', { bg: '#0a2a3a' }); WWL.position.set(0, 20, 12.2); WW.add(WWL); cyl(3, 3, 26, steel, 16, WW, 10, 13, -4);
  UPD.push(T => { FAN.rotation.z = T * (FAN.userData.speed ?? 3); });
  // farolas por los caminos, rocas, corales, algas, rayos de luz
  for (let i = 0; i < 14; i++) laterne(g, -120 + i * 18.5, 56); for (let i = 0; i < 8; i++) laterne(g, -16 + (i % 2) * 32, 112 - Math.floor(i / 2) * 22);
  for (let i = 0; i < 10; i++) laterne(g, -50 + i * 11, -140);
  const deco = G(g); for (let i = 0; i < 70; i++) { const a = r() * PI * 2, d = 90 + r() * 260; const x = Math.cos(a) * d, z = Math.sin(a) * d + 20; if (Math.abs(x) < 30 && z > 120 && z < 175) continue; if (Math.abs(z - 70) < 10) continue; rock(deco, x, 0, z, 2 + r() * 5, [0x7a7464, 0x8a8270, 0x6a6a5e][i % 3], 300 + i); }
  for (let i = 0; i < 26; i++) { const a = r() * PI * 2, d = 70 + r() * 200; const x = Math.cos(a) * d, z = Math.sin(a) * d + 30; if (Math.abs(z - 70) < 12) continue; koralle(deco, x, z, .9 + r() * .9, 500 + i, .25); }
  bake(deco);
  for (let i = 0; i < 60; i++) { const a = r() * PI * 2, d = 50 + r() * 260; const x = Math.cos(a) * d, z = Math.sin(a) * d + 40; if (Math.abs(z - 70) < 12 || (Math.abs(x) < 26 && z > 125 && z < 178)) continue; kelp(g, x, z, 14 + r() * 16, 800 + i); }
  // corales y algas al pie de la ventana de la cocina
  koralle(g, -14, 118, 1.1, 61, .3); koralle(g, 16, 122, 1.0, 62, .3); kelp(g, -22, 126, 20, 63); kelp(g, 24, 128, 22, 64); kelp(g, 8, 112, 16, 65);
  const GR = godRays(g, 0, 0, 14);
  const st = CAUST.clone(); st.needsUpdate = true; st.repeat.set(10, 10); const SURF = plane(3000, 3000, new THREE.MeshBasicMaterial({ color: 0x9ae8ff, map: st, transparent: true, opacity: .45, side: THREE.DoubleSide, fog: true }), g, 0, 262, 0, PI / 2); SURF.userData.noAO = true; UPD.push(T => st.offset.set(T * .02, T * .015));
  return { g, D1, D2, D3, D4, C1, C2, C3, C4, T1, H, HS, setGate, FAN, WW, GR, SUN, MS, RH }; }

// casa-cápsula de Jonas: por fuera paneles blancos/turquesa con remaches y techo abombado; por dentro cocina cálida.
// La ventana redonda (r 5.2, centro y 8) mira a -z (hacia la ciudad). Interior: x ∈ [-15, 15], z ∈ [-11, 11] (local), techo y 15.
export function korallenHaus(p, x, z) { const g = G(p, x, 0, z); const W = 30, D = 22, Hh = 15;
  const ext = new THREE.MeshStandardMaterial({ color: 0xf2f6f6, roughness: .45, metalness: .15 }), inn = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f6e6c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#efd8b0'; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 14, h); }) });
  inn.map.wrapS = inn.map.wrapT = THREE.RepeatWrapping; inn.map.repeat.set(6, 2);
  // pared de la ventana (con agujero redondo)
  const sh = new THREE.Shape(); sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(W / 2, Hh); sh.lineTo(-W / 2, Hh); sh.lineTo(-W / 2, 0); const hp = new THREE.Path(); hp.absarc(0, 8, 5.2, 0, PI * 2, true); sh.holes.push(hp);
  const wg = new THREE.ExtrudeGeometry(sh, { depth: .8, bevelEnabled: false }); const wall = new THREE.Mesh(wg, [inn, ext]); wall.position.set(0, 0, -D / 2 - .8); g.add(wall);
  // las otras paredes, suelo y techo (gruesos: por fuera paneles, por dentro papel pintado)
  for (const s of [-1, 1]) { box(.8, Hh, D + 1.6, ext, 0, g, s * (W / 2 + .4), Hh / 2, 0); box(.1, Hh, D, inn, 0, g, s * (W / 2 - .05), Hh / 2, 0); }
  box(W + 1.6, Hh, .8, ext, 0, g, 0, Hh / 2, D / 2 + .4); box(W, Hh, .1, inn, 0, g, 0, Hh / 2, D / 2 - .05);
  const floorM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .6, map: canvasTex(256, 256, (c, w, h) => { const r = RNG(3); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 128) { const v = 150 + r() * 40; c.fillStyle = `rgb(${v + 40},${v + 10},${v - 30})`; c.fillRect(x + (y / 32 % 2) * 64, y, 126, 30); } }) });
  floorM.map.wrapS = floorM.map.wrapT = THREE.RepeatWrapping; floorM.map.repeat.set(4, 3); box(W + 1.6, .6, D + 1.6, floorM, 0, g, 0, -.3, 0);
  box(W + 1.6, .8, D + 1.6, ext, 0, g, 0, Hh + .4, 0); const dome = new THREE.Mesh(new THREE.SphereGeometry(19, 32, 12, 0, PI * 2, 0, PI / 2), ext); dome.scale.set(.9, .32, .65); dome.position.y = Hh + .6; g.add(dome);
  // remaches y franjas turquesa por fuera
  const tq = mat(0x16a3a8, { roughness: .4 }); box(W + 1.8, 1.2, .2, tq, .05, g, 0, 2, -D / 2 - 1.0); box(W + 1.8, 1.2, .2, tq, .05, g, 0, 2, D / 2 + .9);
  for (let i = 0; i < 16; i++) { sphere(.18, steel, g, -W / 2 + 1 + i * 1.9, Hh - 1, -D / 2 - .85, 6, 4); }
  // marco de la ventana (por fuera y por dentro) y cristal
  for (const zz of [-D / 2 - .85, -D / 2 + .05]) { const fr = new THREE.Mesh(new THREE.TorusGeometry(5.4, .55, 12, 40), mat(0xffc81a, { metalness: .6, roughness: .3 })); fr.position.set(0, 8, zz); g.add(fr); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; sphere(.2, steel, g, Math.cos(a) * 5.4, 8 + Math.sin(a) * 5.4, zz + (zz < -D / 2 ? -.45 : .45), 6, 4); } }
  const gl = new THREE.Mesh(new THREE.CircleGeometry(5.2, 40), glassM(.08)); gl.position.set(0, 8, -D / 2 - .4); g.add(gl);
  // luz de la casa por fuera (la ventana brilla) — la pone main con una PointLight
  // cocina: encimera con fregadero, nevera, armarios, mesa redonda, sillas, lámpara colgante, plantas, dibujos de medusas de Lotte, banco bajo la ventana
  const wood = mat(0xc8935a, { roughness: .7 }), wht = mat(0xeef2ee, { roughness: .4 }), red = mat(0xd84a3a, { roughness: .5 });
  // encimera con fregadero a lo largo de la pared izquierda (x = -13.4), armarios encima, nevera en la esquina del fondo
  box(3.2, 4, 12, wht, .1, g, -13.4, 2, 2); box(3.6, .3, 12.4, mat(0x4a5a62, { roughness: .3 }), .05, g, -13.4, 4.15, 2); box(2, .3, 2.6, mat(0x8a9aa2, { metalness: .8, roughness: .2 }), .05, g, -13.4, 4.2, 0);
  for (let i = 0; i < 4; i++) box(1.6, 3, 3, mat([0x2ab8b8, 0xeef2ee][i % 2], { roughness: .4 }), .1, g, -14.1, 10.5, -3 + i * 3.1);
  box(3.6, 11, 4, mat(0xd8e2e8, { metalness: .3, roughness: .3 }), .3, g, -12.8, 5.5, 8.6); box(.3, 3, .2, steel, .05, g, -11, 7, 6.5);
  // mesa redonda a la derecha (x 8, z 2) con lámpara encima, tres sillas
  const tisch = G(g, 8, 0, 2); cyl(3.8, 3.8, .4, wood, 32, tisch, 0, 4.2, 0); cyl(.5, 1.2, 4, wood, 12, tisch, 0, 2, 0);
  const stuhl = (x, z, ry) => { const s = G(g, x, 0, z); s.rotation.y = ry; box(2.2, .3, 2.2, red, .1, s, 0, 2.6, 0); for (const a of [-.9, .9]) for (const b of [-.9, .9]) cyl(.12, .12, 2.6, wood, 6, s, a, 1.3, b); box(2.2, 2.4, .3, red, .1, s, 0, 4, -1); return s; };
  stuhl(8, 6.2, PI); stuhl(12.4, 2, -PI / 2); stuhl(3.6, 2, PI / 2);
  const lamp = G(g, 8, Hh, 2); cyl(.05, .05, 4.6, mat(0x2a2a2a), 4, lamp, 0, -2.3, 0); const sh2 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.2, 20, 1, true), mat(0xffc81a, { side: THREE.DoubleSide, roughness: .5 })); sh2.position.y = -5; lamp.add(sh2); sphere(.45, glow(0xfff0c0, 2.0), lamp, 0, -5.3, 0, 10, 8);
  // banco acolchado bajo la ventana (asiento y = 3.2) con cojines a los lados
  box(14, 2.4, 3.6, wood, .2, g, 0, 1.2, -D / 2 + 1.9); box(14, .8, 3.4, mat(0x2a7ad8, { roughness: .9 }), .3, g, 0, 2.8, -D / 2 + 1.9); for (const [i, x] of [[0, -5.6], [1, 5.6]]) box(2.4, 2.2, .9, mat([0xffd23f, 0x2ad8c8][i], { roughness: 1 }), .4, g, x, 4.2, -D / 2 + .9).rotation.x = -.2;
  // dibujos de medusas de Lotte en la pared del fondo (detrás de su silla)
  for (let i = 0; i < 6; i++) { const d = textPlane(2.4, 3, 160, 200, (c, w, h) => { c.fillStyle = '#fffef6'; c.fillRect(0, 0, w, h); const col = ['#ff4ab0', '#2ad8c8', '#8a5aff', '#ffb02a', '#4ab8ff', '#ff6a4a'][i];
    c.fillStyle = col; c.beginPath(); c.arc(w / 2, h * .38, 46, PI, 0); c.fill(); c.strokeStyle = col; c.lineWidth = 5; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(w / 2 - 36 + k * 18, h * .38); for (let y = 0; y < 90; y += 10) c.lineTo(w / 2 - 36 + k * 18 + Math.sin(y * .12 + k) * 7, h * .38 + y); c.stroke(); }
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(w / 2 - 14, h * .3, 5, 0, 7); c.arc(w / 2 + 14, h * .3, 5, 0, 7); c.fill(); }); d.position.set(2 + (i % 3) * 3.6, 7.5 + Math.floor(i / 3) * 3.6, D / 2 - .2); d.rotation.y = PI; d.rotation.z = (i % 2 ? .06 : -.05); g.add(d); }
  for (const [x, zz] of [[-12.5, -8.5], [12.5, -8.5]]) { cyl(1, .8, 1.8, mat(0xd8784a), 12, g, x, .9, zz); for (let k = 0; k < 6; k++) { const l = sphere(.9, mat(0x3a9a4a, { roughness: .8 }), g, x + Math.sin(k) * .6, 2.6 + k * .4, zz + Math.cos(k) * .6, 8, 6); l.scale.set(.6, 1.4, .3); l.rotation.y = k; } }
  const fr = G(g, 10.6, 4.4, -.4); cyl(1.1, .8, .5, mat(0xf4f4f4), 16, fr, 0, .25, 0); for (let k = 0; k < 4; k++) sphere(.4, mat([0xd8202a, 0xffd23f, 0x3ab86a, 0xff8a2a][k]), fr, Math.cos(k * 1.6) * .55, .7, Math.sin(k * 1.6) * .55, 10, 8);
  g.W = W; g.D = D; g.Hh = Hh; g.tisch = tisch; return g; }

// ---------- criaturas ----------
// raya gigante (Rochen): cuerpo plano, aletas que ondulan, cola larga
export function rochen(p, s = 1) { const g = G(p); g.scale.setScalar(s); const top = mat(0x2a3a4a, { roughness: .5 }), bot = mat(0xeef0f0, { roughness: .6 });
  const body = sphere(2.2, top, g, 0, 0, 0, 24, 12); body.scale.set(1, .28, 1.5); const belly = sphere(2.1, bot, g, 0, -.12, 0, 24, 12); belly.scale.set(.95, .2, 1.4);
  const wings = [-1, 1].map(sd => { const w = G(g, sd * 1.6, 0, .2); const sh = new THREE.Shape(); sh.moveTo(0, -2.2); sh.quadraticCurveTo(5.5 * sd, -1.2, 7.2 * sd, 1.6); sh.quadraticCurveTo(3 * sd, 1.4, 0, 2.6); sh.lineTo(0, -2.2);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: true, bevelSize: .15, bevelThickness: .12, bevelSegments: 2 }), top); m.rotation.x = PI / 2; m.position.y = .15; w.add(m); return w; });
  for (const sd of [-1, 1]) { const h = cyl(.25, .4, 1.4, top, 8, g, sd * .9, 0, 3.2); h.rotation.x = PI / 2; sphere(.18, mat(0x0a0a0a, { roughness: .2 }), g, sd * 1.3, .3, 2.4, 8, 6); }
  const tail = cyl(.04, .2, 7, top, 6, g, 0, 0, -6.4); tail.rotation.x = PI / 2;
  g.swim = T => { const a = Math.sin(T * 2.4) * .45; wings[0].rotation.z = -a; wings[1].rotation.z = a; tail.rotation.y = Math.sin(T * 2.4 - 1) * .15; }; g.swim(0); return g; }
// tortuga marina
export function schildkroete(p, s = 1) { const g = G(p); g.scale.setScalar(s); const shell = sphere(1.8, mat(0x6a5a2a, { roughness: .6 }), g, 0, .2, 0, 18, 10); shell.scale.set(1, .42, 1.25);
  const pat = mat(0x8a7a3a, { roughness: .6 }); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; const pl = sphere(.55, pat, g, Math.cos(a) * .9, .7, Math.sin(a) * 1.1, 8, 6); pl.scale.y = .3; }
  const sk = mat(0x7aa070, { roughness: .7 }); const head = sphere(.6, sk, g, 0, .1, 2.3, 12, 8); head.scale.set(.85, .75, 1.1); for (const sd of [-1, 1]) sphere(.12, mat(0x0a0a0a), g, sd * .35, .3, 2.75, 6, 4);
  const fl = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => { const f = G(g, sx * 1.5, 0, sz * .9); const m = sphere(.9, sk, f, sx * .8, 0, 0, 10, 6); m.scale.set(1.3, .18, .5); return [f, sx, sz]; });
  g.swim = T => { for (const [f, sx, sz] of fl) f.rotation.z = sx * Math.sin(T * 3 + (sz > 0 ? 0 : 1.5)) * .5; }; g.swim(0); return g; }
// medusa luminosa (Leuchtqualle): campana translúcida brillante y tentáculos
const QM = [0xff5ac8, 0x5ae8ff, 0xb07aff, 0xffb05a, 0x7affc8];
export function qualle(p, i = 0, s = 1) { const g = G(p); g.scale.setScalar(s); const c = QM[i % QM.length];
  const bell = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.6, transparent: true, opacity: .78, roughness: .2, side: THREE.DoubleSide, depthWrite: false })); bell.scale.set(1, .8, 1); g.add(bell);
  const core = sphere(.45, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), g, 0, .25, 0, 10, 8); core.userData.noAO = true;
  const tm = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: .8 }); const T_ = [];
  for (let k = 0; k < 7; k++) { const a = k / 7 * PI * 2, pts = []; for (let j = 0; j <= 12; j++) pts.push(V(Math.cos(a) * .7, -j * .3, Math.sin(a) * .7)); const geo = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(geo, tm); g.add(l); T_.push([l, a]); }
  g.traverse(o => { o.userData.noAO = true; o.userData.noOutline = true; o.castShadow = false; });
  g.pulse = (T, ph = 0) => { const k = Math.sin(T * 3 + ph); bell.scale.set(1 + k * .1, .8 - k * .12, 1 + k * .1); for (const [l, a] of T_) { const pa = l.geometry.attributes.position; for (let j = 0; j <= 12; j++) { pa.setXYZ(j, Math.cos(a) * (.7 - j * .02) + Math.sin(T * 2 + j * .5 + a) * j * .03, -j * .3, Math.sin(a) * (.7 - j * .02) + Math.cos(T * 2 + j * .5) * j * .03); } pa.needsUpdate = true; } };
  g.pulse(0); return g; }
// bancos de peces (InstancedMesh): school.set(center, T, {n, r, speed, flee})
export function fischSchwarm(scene, n = 160) { const geo = (() => { const b = new THREE.SphereGeometry(.42, 10, 6); b.scale(.5, .9, 1.6); const t = new THREE.ConeGeometry(.42, .7, 4); t.rotateX(-PI / 2); t.scale(.18, 1, 1); t.translate(0, 0, -.9); const P = [b, t].map(x => x.toNonIndexed()); const pos = new Float32Array(P[0].attributes.position.count * 3 + P[1].attributes.position.count * 3); pos.set(P[0].attributes.position.array); pos.set(P[1].attributes.position.array, P[0].attributes.position.array.length); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; })();
  const m =new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .3, metalness: .4 }); const im = new THREE.InstancedMesh(geo, m, n); im.frustumCulled = false; im.userData.noOutline = true;
  const cols = [0xc8dce8, 0x9ab8d0, 0xffd23f, 0xe8f0f8, 0x7ab0d8, 0xc8dce8, 0xff9a3a]; const cc = new THREE.Color(); for (let i = 0; i < n; i++) { im.setColorAt(i, cc.setHex(cols[i % cols.length])); }
  scene.add(im); const d = new THREE.Object3D(); im.visible = false;
  im.set = (c, T, o = {}) => { im.visible = true; const r = RNG(o.seed ?? 5), R = o.r ?? 14, N = Math.min(n, o.n ?? n); for (let i = 0; i < n; i++) { if (i >= N) { d.position.set(0, -999, 0); d.scale.setScalar(.001); d.updateMatrix(); im.setMatrixAt(i, d.matrix); continue; }
      const a0 = r() * PI * 2, rr = R * (.3 + r() * .7), h = (r() - .5) * R * .5, sp = (o.speed ?? .5) * (.8 + r() * .4) * (o.dir ?? 1); const a = a0 + T * sp;
      let x = c.x + Math.cos(a) * rr, y = c.y + h + Math.sin(T * 1.3 + i) * .4, z = c.z + Math.sin(a) * rr * .7;
      if (o.flee) { const f = o.flee; x += f.x * (o.fk ?? 0) * (1 + r()); y += f.y * (o.fk ?? 0) * (1 + r()); z += f.z * (o.fk ?? 0) * (1 + r()); }
      d.position.set(x, y, z); const tx = -Math.sin(a) * Math.sign(sp), tz = Math.cos(a) * .7 * Math.sign(sp); d.lookAt(x + (o.flee ? o.flee.x : tx), y, z + (o.flee ? o.flee.z : tz)); d.scale.setScalar((o.s ?? 1) * (.7 + r() * .6)); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.instanceMatrix.needsUpdate = true; };
  return im; }

// ---------- vehículos ----------
// Schulbus: submarino amarillo con ventanillas y niños dentro (siluetas), faros con cono de luz
export function schulbus(p) { const g = G(p); const y = new THREE.MeshPhysicalMaterial({ color: 0xffc81a, roughness: .35, clearcoat: .8 });
  const b = cyl(3.2, 3.2, 18, y, 28, g, 0, 0, 0); b.rotation.x = PI / 2; for (const s of [-1, 1]) { const e = sphere(3.2, y, g, 0, 0, s * 9, 28, 16); e.scale.z = s > 0 ? .9 : .7; }
  box(.1, 1.4, 16, mat(0x1a1a1a), 0, g, 3.2, .4, 0); box(.1, 1.4, 16, mat(0x1a1a1a), 0, g, -3.2, .4, 0);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const w = cyl(.9, .9, .3, glow(0xfff0c0, .9), 16, g, s * 3.15, .9, -6.5 + i * 2.6); w.rotation.z = PI / 2; const f = sphere(.45, mat([0xf2c8a8, 0x8a5a3a, 0xe8b48c][i % 3]), g, s * 2.7, .95, -6.5 + i * 2.6, 8, 6); }
  const fin = box(.4, 3.4, 4, y, .2, g, 0, 3.6, -7); fin.rotation.x = -.3; const prop = G(g, 0, 0, -12.2); for (let i = 0; i < 4; i++) { const bl = box(.4, 2.6, .2, steelD, .1, prop, 0, 1.3, 0); bl.geometry = bl.geometry.clone(); bl.rotation.z = i * PI / 2; }
  for (const s of [-1, 1]) sphere(.6, glow(0xffffff, 3), g, s * 1.6, -.6, 11.6, 10, 8);
  const L = label(9, 1.8, 'SCHULBUS', { bg: '#1a1a1a', fg: '#ffc81a', border: 0 }); L.position.set(3.25, -.9, 0); L.rotation.y = PI / 2; g.add(L); const L2 = L.clone(); L2.position.x = -3.25; L2.rotation.y = -PI / 2; g.add(L2);
  g.spin = T => { prop.rotation.z = T * 12; }; return g; }
// U-Boot-Taxi: cabina esférica de cristal, casco de color, cartel TAXI
export function taxi(p, col = 0xff4a6a) { const g = G(p); const c = new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .9 });
  const hull = sphere(2.6, c, g, 0, -.4, -1, 24, 14); hull.scale.set(1, .7, 1.5); const cab = sphere(2.0, glassM(.3), g, 0, .7, 1, 20, 12); cab.renderOrder = 4;
  const T = label(3, 1, 'TAXI', { bg: '#ffd23f', fg: '#1a1a1a', border: 0, glow: 1.2 }); T.position.set(0, 2.4, -.6); g.add(T);
  for (const s of [-1, 1]) { const t = cyl(.6, .6, 2, steelD, 12, g, s * 2.6, -.6, -1.6); t.rotation.x = PI / 2; }
  sphere(.4, glow(0xffffff, 3), g, 0, -.6, 2.6, 8, 6); return g; }
// Unterwasser-Drohne del panadero con bolsa de Brötchen
export function drohne(p) { const g = G(p); box(2.4, .8, 2.4, mat(0xf4f4f4, { roughness: .3 }), .3, g, 0, 0, 0); const PR = [];
  for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) { cyl(.8, .8, .3, glassM(.25), 16, g, x, .1, z); const pr = box(1.4, .06, .2, steelD, 0, g, x, .1, z); PR.push(pr); }
  const bag = G(g, 0, -2.2, 0); box(1.6, 2, 1.1, mat(0xd8b480, { roughness: .9 }), .1, bag, 0, 0, 0); for (let i = 0; i < 3; i++) { const b = sphere(.42, mat(0xc87a2a, { roughness: .6 }), bag, -.4 + i * .4, 1.1, 0, 10, 8); b.scale.y = .7; }
  const L = label(1.5, .5, 'BÄCKER', { bg: '#ffffff', fg: '#c84a2a', border: 0, glow: .3 }); L.position.set(0, 0, .56); bag.add(L); cyl(.03, .03, 1.2, mat(0x2a2a2a), 4, g, 0, -.9, 0);
  sphere(.2, glow(0x3aff6a, 3), g, 0, .3, 1.25, 6, 4); g.spin = T => PR.forEach((p_, i) => p_.rotation.y = T * 20 + i); return g; }
// robot de buceo con forma de atún (Tauchroboter): cuerpo plateado-azul, aleta, ojo-cámara, focos
export function thunRobo(p) { const g = G(p); const m = new THREE.MeshStandardMaterial({ color: 0x8aa8c8, metalness: .7, roughness: .3 });
  const b = sphere(1.6, m, g, 0, 0, 0, 22, 12); b.scale.set(.75, .8, 2.2); const dark = mat(0x2a3a5a, { metalness: .6, roughness: .3 }); const back = sphere(1.55, dark, g, 0, .25, -.1, 22, 12); back.scale.set(.6, .6, 2.1);
  const tail = G(g, 0, 0, -3.4); const tf = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.6, 3), mat(0xffd23f, { metalness: .4 })); tf.rotation.x = -PI / 2; tf.scale.x = .15; tail.add(tf);
  const fin = new THREE.Mesh(new THREE.ConeGeometry(.6, 1.4, 3), mat(0xffd23f, { metalness: .4 })); fin.position.set(0, 1.3, -.6); fin.scale.z = .2; g.add(fin);
  const eye = sphere(.42, mat(0x0a0a1a, { roughness: .05, metalness: .3 }), g, 0, .1, 3.35, 14, 10); sphere(.18, glow(0xff3a3a, 3), g, 0, .1, 3.7, 8, 6);
  for (const s of [-1, 1]) sphere(.28, glow(0xffffff, 3.5), g, s * .7, -.4, 3.0, 8, 6);
  g.swim = T => { tail.rotation.y = Math.sin(T * 8) * .4; }; g.eye = eye; return g; }
// Reparatur-U-Boot con brazo articulado (Greifarm) y dedos de acero
export function reparaturBoot(p) { const g = G(p); const o = new THREE.MeshPhysicalMaterial({ color: 0xff7a1a, roughness: .35, clearcoat: .7 });
  const hull = cyl(4, 4, 16, o, 28, g, 0, 0, 0); hull.rotation.x = PI / 2; sphere(4, o, g, 0, 0, -8, 28, 14).scale.z = .6; const nose = sphere(4, glassM(.35), g, 0, 0, 8, 28, 14); nose.scale.z = .9; nose.renderOrder = 4;
  box(3, 2.2, 6, o, .4, g, 0, 4, -2); box(10, .5, 2.4, mat(0x2a2a2a), .1, g, 0, -3.6, -2); for (const s of [-1, 1]) { const th = cyl(1.3, 1.3, 3.6, steelD, 16, g, s * 4.8, -1, -5); th.rotation.x = PI / 2; }
  for (const s of [-1, 1]) sphere(.7, glow(0xffffff, 3.5), g, s * 2.6, 2.4, 7.6, 10, 8);
  const L = label(8, 1.4, 'KORALLE 1', { bg: '#1a1a1a', fg: '#ffffff', border: 0 }); L.position.set(4.05, .6, -1); L.rotation.y = PI / 2; g.add(L);
  // brazo: hombro bajo la proa, dos segmentos y pinza de tres dedos
  const sh = G(g, 0, -2.6, 6.4); const a1 = G(sh); box(1, 1, 6, steel, .3, a1, 0, 0, 3); const el = G(a1, 0, 0, 6); box(.9, .9, 5, steel, .3, el, 0, 0, 2.5); const wr = G(el, 0, 0, 5); cyl(.8, .8, .8, steelD, 12, wr, 0, 0, 0).rotation.x = PI / 2;
  const F = [0, 1, 2].map(i => { const f = G(wr); f.rotation.z = i / 3 * PI * 2; const s1 = G(f, 0, .6, .3); box(.3, .3, 1.8, steelD, .1, s1, 0, 0, .9); return s1; });
  g.arm = (reach = 0, lift = 0, grip = 0) => { a1.rotation.x = .9 - reach * .8 - lift * .4; el.rotation.x = -.9 + reach * .6; wr.rotation.x = .2 - reach * .2; for (const f of F) f.rotation.x = -.5 + grip * .55; };
  g.arm(0, 0, 0); g.wr = wr; return g; }

// ---------- objetos de mano ----------
export function tablet(p, drawFn = null) { const g = G(p); box(2.4, 1.6, .12, mat(0x1a1a1a, { roughness: .3 }), .1, g, 0, 0, 0); const cv = document.createElement('canvas'); cv.width = 600; cv.height = 400; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.45), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); s.position.z = .07; g.add(s); s.userData.noAO = true; let last = '';
  g.draw = (key, fn) => { if (key === last) return; last = key; const c = cv.getContext('2d'); fn(c, 600, 400); tx.needsUpdate = true; }; g.cv = cv; return g; }
export function skizzenbuch(p) { const g = G(p); box(2.2, .14, 1.6, mat(0x2ad8c8, { roughness: .8 }), .05, g, 0, 0, 0);
  const pg = textPlane(2, 1.4, 200, 140, (c, w, h) => { c.fillStyle = '#fffef6'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff4ab0'; c.beginPath(); c.arc(w / 2, h * .42, 34, PI, 0); c.fill(); c.strokeStyle = '#ff4ab0'; c.lineWidth = 4; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(w / 2 - 26 + k * 13, h * .42); for (let y = 0; y < 50; y += 8) c.lineTo(w / 2 - 26 + k * 13 + Math.sin(y * .2 + k) * 5, h * .42 + y); c.stroke(); } }); pg.rotation.x = -PI / 2; pg.position.y = .08; g.add(pg);
  const pen = cyl(.06, .06, 1.4, mat(0x8a5aff), 6, g, .9, .2, .2); pen.rotation.z = PI / 2; g.pen = pen; return g; }
export function funk(p) { const g = G(p); box(.8, 1.8, .5, mat(0x2a2a2a, { roughness: .5 }), .12, g, 0, 0, 0); cyl(.06, .06, 1.2, mat(0x1a1a1a), 6, g, .25, 1.4, 0); sphere(.12, glow(0x3aff6a, 3), g, -.2, .75, .26, 6, 4); return g; }
export function rucksack(p, col = 0xd8202a) { const g = G(p); box(1.5, 1.7, .8, mat(col, { roughness: .8 }), .3, g, 0, 0, 0); box(1.2, .6, .25, mat(0x2a2a2a, { roughness: .8 }), .1, g, 0, -.4, .45); return g; }
export function rollstuhl(p) { const g = G(p); const fr = mat(0x8a9aa8, { metalness: .7, roughness: .3 }); box(2.4, .4, 2.2, mat(0x2a4a8a), .1, g, 0, 2.0, 0); box(2.4, 2.4, .3, mat(0x2a4a8a), .1, g, 0, 3.4, -1.1);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(1.4, .12, 8, 24), mat(0x1a1a1a)); w.rotation.y = PI / 2; w.position.set(s * 1.45, 1.4, -.2); g.add(w); cyl(.4, .4, .2, mat(0x1a1a1a), 10, g, s * 1.0, .4, 1.1).rotation.z = PI / 2; cyl(.08, .08, 2.6, fr, 6, g, s * 1.2, 3.6, -1.3); }
  const h = cyl(.08, .08, 2.6, fr, 6, g, 0, 4.9, -1.5); h.rotation.z = PI / 2; g.wheels = g.children.filter(o => o.geometry?.type === 'TorusGeometry'); return g; }
