// TIEFSEE — mundo propio, parte 2.
// SF Oberfläche (superficie gris de ceniza): mar gris, ruinas en la costa, volcán que escupe ceniza, monstruos voladores, bote salvavidas.
// CY Canyon: cauce del cañón (x ∈ [-45, 45]) con arrecife; repisa alta (y 70, z < -170) por la que baja el río negro y cae en cascada en z ≈ -168;
//   Station Kaltstrom en la orilla este (centro x 95, z -290): compuerta redonda al oeste (enterrada en rocas), motor en el tejado (lado este), escotilla al este;
//   tubería «grande como una casa» hacia la ciudad (x 95, z -270 → +140), pilares caídos, Abfalltank; Felsenkamm (x ≈ 155) con la Spalte en z -290; Walfelsen al este (x 215).
// CR Kontrollraum (pantalla gigante, consolas, ventanas al mar, alarmas, contadores de aire), AR Archiv (mesa con el mapa viejo), SA Sauerstoffwerk, HG Hangar.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V, lerp, clamp } from './engine.js';
import { txt } from './props.js';
import { rock, koralle, bake, meer } from './ebwelt.js';
import { UPD, glassM, label, kelp, qualle, CAUST } from './tiwelt.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const glow = (c, i = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .4 });
const steel = mat(0xe8eef2, { metalness: .55, roughness: .3 }), steelD = mat(0x5a6a78, { metalness: .6, roughness: .35 });
const FONTN = 'Cap, sans-serif';

// ---------- pantallas (canvas que se redibuja por clave) ----------
export function screen(p, w, h, pw = 640, ph = null, o = {}) { ph ??= Math.round(pw * h / w); const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); s.userData.noAO = true; s.userData.noOutline = true; p.add(s);
  if (o.frame !== 0) { const f = box(w + .8, h + .8, .5, mat(0x1a1e26, { roughness: .4, metalness: .4 }), .2, p, 0, 0, -.3); s.frameMesh = f; }
  let last = ''; s.draw = (key, fn) => { if (key === last) return; last = key; const c = cv.getContext('2d'); c.save(); fn(c, pw, ph); c.restore(); tx.needsUpdate = true; }; s.cv = cv; return s; }
// fondo de interfaz: rejilla azul oscura con cabecera
export function ui(c, w, h, title, col = '#2ad8ff', bg = '#06121e') { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(42,216,255,.08)'; c.lineWidth = 1; for (let x = 0; x < w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  if (title) { c.fillStyle = col; c.fillRect(0, 0, w, h * .11); c.fillStyle = bg; c.font = `700 ${h * .07}px ${FONTN}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(title, w * .03, h * .057); c.textAlign = 'right'; c.fillText('KORALLENHEIM · LEBENSERHALTUNG', w * .97, h * .057); } }
export function bigNum(c, w, h, n, sub, col = '#ffd23f', o = {}) { ui(c, w, h, o.title ?? 'NOTLUFT', col); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * (o.size ?? .5)}px ${FONTN}`; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 30; c.fillText(String(n), w / 2, h * .53); c.shadowBlur = 0;
  c.font = `700 ${h * .09}px ${FONTN}`; c.fillStyle = '#ffffff'; c.fillText(sub, w / 2, h * .88); }
// mapa viejo de la zona (papel o pantalla): ciudad, cañón, Felsenkamm, Station Kaltstrom, Walfelsen, Spalte, tubería, escotilla con mancha de cacao
export function karte(c, w, h, st = {}) { const paper = st.screen ? null : true; const ink = paper ? '#3a2a1a' : '#9ae8ff', s = w / 1000;
  if (paper) { const g = c.createRadialGradient(w / 2, h / 2, w * .1, w / 2, h / 2, w * .75); g.addColorStop(0, '#f2e2b8'); g.addColorStop(1, '#c8a46a'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = RNG(4); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(90,60,20,${r() * .08})`; c.beginPath(); c.arc(r() * w, r() * h, r() * 14 * s, 0, 7); c.fill(); } }
  else ui(c, w, h, st.title ?? 'KARTE · KÜSTENCANYON');
  c.lineJoin = c.lineCap = 'round'; c.save(); { const k = Math.min(1, (h / 920) / s); if (k < 1) { c.translate(w * (1 - k) / 2, 0); c.scale(k, k); } }
  // cañón (banda sinuosa que baja de arriba hacia la ciudad)
  c.strokeStyle = paper ? 'rgba(60,40,20,.35)' : 'rgba(42,216,255,.25)'; c.lineWidth = 90 * s; c.beginPath(); c.moveTo(380 * s, 0); c.bezierCurveTo(340 * s, 200 * s, 470 * s, 300 * s, 400 * s, 470 * s); c.bezierCurveTo(350 * s, 560 * s, 300 * s, 600 * s, 260 * s, h); c.stroke();
  if (st.tide) { c.strokeStyle = 'rgba(10,10,14,.85)'; c.lineWidth = 70 * s; c.beginPath(); c.moveTo(380 * s, 0); c.bezierCurveTo(340 * s, 200 * s, 470 * s, 300 * s, 400 * s, 470 * s * Math.min(1, st.tide * 1.4)); c.stroke(); }
  // Felsenkamm (dientes) a la derecha del cañón
  c.strokeStyle = ink; c.lineWidth = 6 * s; c.beginPath(); for (let y = 60; y < 520; y += 26) { c.lineTo(640 * s + (y % 52 ? 18 : -10) * s, y * s); } c.stroke();
  c.fillStyle = ink; c.font = `700 ${30 * s}px ${FONTN}`; c.textAlign = 'center'; c.fillText('FELSENKAMM', 660 * s, 560 * s);
  c.fillText('KÜSTENCANYON', 300 * s, 110 * s);
  // ciudad abajo a la izquierda
  for (const [x, y, r] of [[200, 820, 60], [110, 760, 36], [300, 770, 34]]) { c.strokeStyle = ink; c.lineWidth = 5 * s; c.beginPath(); c.arc(x * s, y * s, r * s, PI, 0); c.stroke(); c.beginPath(); c.moveTo((x - r) * s, y * s); c.lineTo((x + r) * s, y * s); c.stroke(); }
  c.fillText('KORALLENHEIM', 200 * s, 880 * s);
  // estación
  c.fillStyle = paper ? '#5a3a1a' : '#2ad8ff'; c.fillRect(520 * s, 300 * s, 80 * s, 60 * s); c.fillStyle = ink; c.font = `700 ${26 * s}px ${FONTN}`; c.fillText('STATION', 560 * s, 280 * s); c.fillText('KALTSTROM', 560 * s, 385 * s);
  // tubería vieja hacia la ciudad
  c.setLineDash(st.pipe ? [] : [14 * s, 10 * s]); c.strokeStyle = st.pipe ? (paper ? '#c8202a' : '#ffd23f') : ink; c.lineWidth = (st.pipe ? 12 : 6) * s; c.beginPath(); c.moveTo(560 * s, 360 * s); c.bezierCurveTo(560 * s, 560 * s, 420 * s, 700 * s, 240 * s, 780 * s); c.stroke(); c.setLineDash([]);
  // Walfelsen (ballena) a la derecha
  c.fillStyle = paper ? '#6a5a4a' : '#5ae8ff'; c.beginPath(); c.ellipse(830 * s, 330 * s, 80 * s, 34 * s, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(905 * s, 330 * s); c.lineTo(960 * s, 290 * s); c.lineTo(950 * s, 370 * s); c.closePath(); c.fill();
  c.fillStyle = paper ? '#f2e2b8' : '#06121e'; c.beginPath(); c.arc(780 * s, 322 * s, 6 * s, 0, 7); c.fill(); c.fillStyle = ink; c.font = `700 ${26 * s}px ${FONTN}`; c.fillText('WALFELSEN', 830 * s, 400 * s);
  // grieta (Spalte) del Walfelsen hasta detrás de la estación
  if (st.crack) { const k = st.crack; c.strokeStyle = paper ? '#c8202a' : '#ff4a6a'; c.lineWidth = 8 * s; c.beginPath(); const P = [[750, 335], [700, 320], [660, 345], [630, 325], [605, 330]]; const n = Math.max(1, Math.floor(k * (P.length - 1)) + 1); c.moveTo(P[0][0] * s, P[0][1] * s); for (let i = 1; i <= Math.min(P.length - 1, n); i++) c.lineTo(P[i][0] * s, P[i][1] * s); c.stroke();
    c.font = `700 ${24 * s}px ${FONTN}`; c.fillStyle = c.strokeStyle; c.fillText('SPALTE', 690 * s, 300 * s); }
  // escotilla diminuta bajo una mancha de cacao
  c.fillStyle = 'rgba(110,62,26,.55)'; c.beginPath(); c.ellipse(610 * s, 345 * s, 30 * s, 24 * s, .4, 0, 7); c.fill(); c.strokeStyle = 'rgba(110,62,26,.7)'; c.lineWidth = 3 * s; c.beginPath(); c.ellipse(612 * s, 343 * s, 33 * s, 27 * s, .4, 0, 7); c.stroke();
  c.strokeStyle = st.hatch ? '#c8202a' : ink; c.lineWidth = (st.hatch ? 5 : 2.5) * s; c.strokeRect(603 * s, 338 * s, 12 * s, 12 * s); if (st.hatch) { c.beginPath(); c.arc(609 * s, 344 * s, 34 * s, 0, 7); c.stroke(); c.font = `700 ${22 * s}px ${FONTN}`; c.fillStyle = '#c8202a'; c.fillText('WARTUNGSLUKE', 600 * s, 420 * s); }
  // rutas del submarino
  if (st.route1) { c.strokeStyle = '#ff7a1a'; c.lineWidth = 7 * s; c.setLineDash([16 * s, 10 * s]); c.beginPath(); c.moveTo(250 * s, 760 * s); c.bezierCurveTo(330 * s, 600 * s, 420 * s, 480 * s, 515 * s, 335 * s); c.stroke(); c.setLineDash([]); }
  if (st.route2) { c.strokeStyle = '#3aff8a'; c.lineWidth = 7 * s; c.setLineDash([16 * s, 10 * s]); c.beginPath(); c.moveTo(250 * s, 760 * s); c.bezierCurveTo(600 * s, 760 * s, 900 * s, 560 * s, 760 * s, 340 * s); c.lineTo(615 * s, 332 * s); c.stroke(); c.setLineDash([]); }
  c.restore(); if (paper) { c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 3; c.strokeRect(14, 14, w - 28, h - 28); c.font = `700 ${22 * s}px ${FONTN}`; c.fillStyle = '#5a3a1a'; c.textAlign = 'right'; c.fillText('VERMESSUNG 1986', w - 30 * s, h - 30 * s); } }

// ---------- monstruo volador ----------
export function flugmonster(p, s = 1) { const g = G(p); g.scale.setScalar(s); const skin = mat(0x3a332e, { roughness: .8 }), dark = mat(0x1e1a18, { roughness: .7 }), memb = new THREE.MeshStandardMaterial({ color: 0x4a3a34, roughness: .9, side: THREE.DoubleSide });
  const body = sphere(3, skin, g, 0, 0, 0, 20, 12); body.scale.set(.9, .8, 2.0); const neck = G(g, 0, .8, 5); for (let i = 0; i < 4; i++) sphere(1.3 - i * .12, skin, neck, 0, i * .5, i * 1.6, 12, 8);
  const head = G(neck, 0, 2.2, 7); const sk = sphere(1.4, skin, head, 0, 0, 0, 14, 10); sk.scale.set(.9, .8, 1.6); const jaw = G(head, 0, -.5, .4); const jm = box(1.6, .5, 2.6, dark, .2, jaw, 0, 0, 1.3);
  for (const sd of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.4, 6), dark); h.position.set(sd * .7, .9, -1.2); h.rotation.x = -1.1; head.add(h); sphere(.22, glow(0xffa020, 2.5), head, sd * .75, .35, 1.4, 8, 6); }
  for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 4), mat(0xf4f0e0)); t.rotation.x = PI; t.position.set(-.6 + i * .24, -.35, 2.3); head.add(t); }
  const tail = G(g, 0, 0, -5); for (let i = 0; i < 7; i++) sphere(1.1 - i * .14, skin, tail, 0, -i * .2, -i * 1.6, 10, 8); const spike = new THREE.Mesh(new THREE.ConeGeometry(.6, 2, 4), dark); spike.rotation.x = -PI / 2; spike.position.set(0, -1.4, -12); tail.add(spike);
  const wings = [-1, 1].map(sd => { const w = G(g, sd * 2.2, 1.2, 1); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(26 * sd, 6); sh.lineTo(24 * sd, -4); sh.quadraticCurveTo(18 * sd, -2, 15 * sd, -9); sh.quadraticCurveTo(10 * sd, -4, 7 * sd, -10); sh.quadraticCurveTo(4 * sd, -5, 0, -6); sh.lineTo(0, 0);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), memb); m.rotation.x = -PI / 2; w.add(m);
    for (const [x, z] of [[26, 6], [15, -9], [7, -10]]) { const dir = V(x * sd, 0, -z), L = dir.length(); const bn = cyl(.18, .35, L, dark, 6, w); bn.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); bn.position.set(x * sd / 2, .1, -z / 2); }
    return w; });
  const legs = [-1, 1].map(sd => { const l = G(g, sd * 1.4, -1.8, -1); const a = cyl(.4, .3, 3, skin, 8, l, 0, -1.5, 0); for (let k = -1; k <= 1; k++) { const cl = new THREE.Mesh(new THREE.ConeGeometry(.15, 1.1, 5), dark); cl.position.set(k * .35, -3.2, .4); cl.rotation.x = 1.9; l.add(cl); } return l; });
  g.flap = (T, k = 1) => { const a = Math.sin(T * 3.2) * .55 * k; wings[0].rotation.z = a; wings[1].rotation.z = -a; g.children[0].position.y = -a * .6; neck.rotation.x = Math.sin(T * 1.6) * .1; tail.rotation.y = Math.sin(T * 1.4) * .2; };
  g.bite = k => { jaw.rotation.x = .1 + k * .7; }; g.grab = k => legs.forEach(l => l.rotation.x = -.4 - k * .6); g.flap(0); g.bite(0); g.grab(0);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
export function rettungsboot(p) { const g = G(p); const o = new THREE.MeshPhysicalMaterial({ color: 0xff6a1a, roughness: .4, clearcoat: .5 });
  const h = sphere(3, o, g, 0, 0, 0, 22, 12); h.scale.set(1, .5, 2.2); const top = cyl(2.6, 2.8, 1.6, mat(0xf4f4f4), 20, g, 0, 1.2, 0); top.scale.z = 2; for (let i = 0; i < 4; i++) cyl(.5, .5, .2, mat(0x2a3a4a), 12, g, 2.6, 1.2, -3 + i * 2).rotation.z = PI / 2;
  const L = label(5, 1, 'RETTUNGSBOOT', { bg: '#ff6a1a', fg: '#ffffff', border: 0, glow: .2 }); L.position.set(3.05, 0, 0); L.rotation.y = PI / 2; g.add(L); return g; }
export function vulkan(p, x, z) { const g = G(p, x, 0, z); const vm = new THREE.MeshStandardMaterial({ color: 0x3a3430, roughness: .95, flatShading: true }); const geo = new THREE.ConeGeometry(160, 190, 28, 6, true); const pa = geo.attributes.position; const r = RNG(9); for (let i = 0; i < pa.count; i++) { if (pa.getY(i) > 90) continue; pa.setX(i, pa.getX(i) * (.9 + r() * .2)); pa.setZ(i, pa.getZ(i) * (.9 + r() * .2)); } geo.computeVertexNormals();
  const c = new THREE.Mesh(geo, vm); c.position.y = 95; g.add(c); const crater = sphere(22, glow(0xff5a1a, 2.2), g, 0, 186, 0, 16, 8); crater.scale.y = .25; crater.userData.noAO = true;
  for (let i = 0; i < 5; i++) { const lv = cyl(2.4, 4, 90, glow(0xff4a10, 1.6), 6, g, Math.cos(i * 1.3) * 40, 140, Math.sin(i * 1.3) * 40); lv.rotation.z = Math.cos(i * 1.3) * .6; lv.rotation.x = -Math.sin(i * 1.3) * .6; }
  // pluma de ceniza (InstancedMesh de esferas oscuras que suben y se abren)
  const N = 90, im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x2a2624, roughness: 1, transparent: true, opacity: .92 }), N); im.userData.noOutline = true; g.add(im); const d = new THREE.Object3D();
  g.plume = T => { const rr = RNG(12); for (let i = 0; i < N; i++) { const k = (T * .06 + rr()) % 1; d.position.set((rr() - .5) * 60 * k + k * 120, 190 + k * 420, (rr() - .5) * 60 * k); d.scale.setScalar(14 + k * 70 * (.6 + rr() * .6)); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } im.instanceMatrix.needsUpdate = true; }; g.plume(0); return g; }
export function oberflaeche(scene, X) { const g = G(scene, X); const r = RNG(5);
  const sea = meer(g, -150, 4000); sea.material = sea.material.clone(); sea.material.color.setHex(0x3a4a50); sea.position.z = 0; sea.position.y = 0;
  const ground = mat(0x5a5652, { roughness: 1 }); box(4000, 8, 600, ground, 0, g, 0, -2, -620);
  // ruinas de la costa: torres grises rotas, inclinadas, sin cristales
  const rm = [0x6a6a6a, 0x7a7670, 0x5a5a5e].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .95, map: canvasTex(64, 128, (cc, w, h) => { cc.fillStyle = '#888'; cc.fillRect(0, 0, w, h); cc.fillStyle = '#1a1a1a'; for (let y = 6; y < h; y += 14) for (let x = 6; x < w; x += 14) if (Math.random() < .85) cc.fillRect(x, y, 7, 8); }) }));
  for (let i = 0; i < 46; i++) { const x = -700 + i * 32 + (r() - .5) * 20, z = -380 - r() * 260, w = 18 + r() * 20, h = 50 + r() * 150; const b = box(w, h, w * (.8 + r() * .4), rm[i % 3], 0, g, x, h / 2 - 4, z); b.material = rm[i % 3].clone(); b.material.map = rm[i % 3].map.clone(); b.material.map.needsUpdate = true; b.material.map.repeat.set(w / 12, h / 24); b.material.map.wrapS = b.material.map.wrapT = THREE.RepeatWrapping;
    b.rotation.z = (r() - .5) * .12; b.rotation.y = (r() - .5) * .3; if (r() < .5) { const t = box(w * .7, 12, w * .6, rm[(i + 1) % 3], 0, g, x + (r() - .5) * 6, h - 4 + 4, z); t.rotation.set((r() - .5) * .6, r(), (r() - .5) * .6); } }
  for (let i = 0; i < 30; i++) rock(g, -500 + r() * 1000, 0, -200 - r() * 150, 4 + r() * 10, 0x4a4640, 900 + i);
  const V_ = vulkan(g, 320, -760);
  for (let i = 0; i < 26; i++) { const pu = new THREE.Mesh(new THREE.CircleGeometry(4 + r() * 9, 18), new THREE.MeshStandardMaterial({ color: 0x5aff3a, emissive: 0x3ad81a, emissiveIntensity: .9, roughness: .1 })); pu.rotation.x = -PI / 2; pu.position.set(-300 + r() * 600, 2.1, -330 - r() * 120); pu.scale.y = .6 + r() * .6; g.add(pu); pu.userData.noAO = true; }
  for (let i = 0; i < 20; i++) { const t = new THREE.Group(); t.position.set(-260 + r() * 520, 2, -320 - r() * 100); g.add(t); const tm = mat(0x2a2420, { roughness: 1 }); cyl(.5, .9, 12, tm, 6, t, 0, 6, 0).rotation.z = (r() - .5) * .3; for (let k = 0; k < 3; k++) { const b = cyl(.15, .3, 6, tm, 5, t, 0, 8 + k * 1.5, 0); b.rotation.z = (k % 2 ? 1 : -1) * (.7 + r() * .4); b.position.x = (k % 2 ? 1 : -1) * 2; } }
  // boya/bote cerca de la cámara
  return { g, sea, V: V_ }; }

// ---------- cañón, estación y Walfelsen ----------
const RUSTT = (() => { const t = canvasTex(256, 256, (c, w, h) => { const r = RNG(31); c.fillStyle = '#7a4a2a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(${120 + r() * 80},${60 + r() * 40},${20 + r() * 20},${.2 + r() * .5})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 9, 0, 7); c.fill(); }
  for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(40,60,50,${.2 + r() * .3})`; c.fillRect(r() * w, r() * h, 2, 6 + r() * 20); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
export const BLACKT = (() => { const t = canvasTex(256, 512, (c, w, h) => { const r = RNG(77); c.fillStyle = '#050608'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = r() * w, y = r() * h, l = 20 + r() * 120; const v = 30 + r() * 110; c.strokeStyle = `rgba(${v},${v + 6},${v + 14},${.35 + r() * .5})`; c.lineWidth = 1 + r() * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 6, y + l); c.stroke(); }
  const gm = c.createLinearGradient(0, 0, w, 0); gm.addColorStop(0, 'rgba(0,0,0,0)'); gm.addColorStop(.12, 'rgba(0,0,0,1)'); gm.addColorStop(.88, 'rgba(0,0,0,1)'); gm.addColorStop(1, 'rgba(0,0,0,0)'); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const ALPHAX = canvasTex(64, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#000'); g.addColorStop(.15, '#fff'); g.addColorStop(.85, '#fff'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.06, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
// nube de lodo negro (InstancedMesh): mud.set(center, radius, k, T)
export function schlamm(scene, n = 140) { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: 1, transparent: true, opacity: .93, depthWrite: true }), n); im.frustumCulled = false; im.userData.noOutline = true; scene.add(im); const d = new THREE.Object3D(); im.visible = false;
  im.set = (c, R, k, T, o = {}) => { im.visible = true; const r = RNG(o.seed ?? 3); for (let i = 0; i < n; i++) { const a = r() * PI * 2, b = (r() - .3) * PI * .5, rr = R * Math.cbrt(r()) * (.4 + k * .6); const roll = T * (o.roll ?? .6) + r() * 6;
      d.position.set(c.x + Math.cos(a) * Math.cos(b) * rr * (o.sx ?? 1), c.y + Math.max(-.2, Math.sin(b)) * rr * (o.sy ?? .55) + Math.sin(roll) * R * .04, c.z + Math.sin(a) * Math.cos(b) * rr * (o.sz ?? 1)); d.scale.setScalar(R * (.18 + r() * .22) * (.5 + k * .5)); d.rotation.set(roll, roll * .7, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
    im.instanceMatrix.needsUpdate = true; }; return im; }
export function canyon(scene, X) { const g = G(scene, X); const r = RNG(19);
  const fl = new THREE.MeshStandardMaterial({ color: 0x9aa4a0, roughness: .95, map: canvasTex(256, 256, (c, w, h) => { const rr = RNG(2); c.fillStyle = '#8a8670'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { const v = 90 + rr() * 80; c.fillStyle = `rgba(${v},${v},${v - 20},.5)`; c.fillRect(rr() * w, rr() * h, 2, 2); } }) }); fl.map.wrapS = fl.map.wrapT = THREE.RepeatWrapping; fl.map.repeat.set(50, 50);
  plane(1600, 1600, fl, g, 0, 0, -200);
  { const t = CAUST.clone(); t.needsUpdate = true; t.repeat.set(30, 30); const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false }); const c = plane(1600, 1600, m, g, 0, .08, -200); c.userData.noAO = true; UPD.push(T => t.offset.set(T * .01, T * .008)); }
  const RK = G(g); const RC = [0x8a8a84, 0x9a9488, 0x7a7670];
  // paredes del cauce
  for (let z = 160; z > -480; z -= 16) for (const s of [-1, 1]) { if (s > 0 && z < -205 && z > -380) continue; const rr = rock(RK, s * (52 + r() * 10), 10 + r() * 20, z, 14 + r() * 10, RC[Math.floor(r() * 3)], 1000 + Math.floor(z) * 3 + s); rr.scale.y *= 2.6; rr.scale.x *= .8; }
  // repisa alta y acantilado de la cascada
  box(100, 70, 340, new THREE.MeshStandardMaterial({ color: 0xa8aaa4, roughness: .95 }), 0, RK, 0, 35, -340);
  for (let x = -44; x <= 44; x += 11) { const rr = rock(RK, x, 50 + r() * 14, -172, 9 + r() * 4, RC[1], 1500 + x); rr.scale.z *= .7; }
  // río negro arriba y cascada
  const rt = BLACKT.clone(); rt.needsUpdate = true; rt.repeat.set(2, 4); const rv = new THREE.Mesh(new THREE.PlaneGeometry(84, 330), new THREE.MeshStandardMaterial({ map: rt, color: 0x2a2e34, roughness: .2, transparent: true, alphaMap: ALPHAX, depthWrite: false })); rv.rotation.x = -PI / 2; rv.position.set(0, 70.6, -340); g.add(rv); rv.userData.noAO = true;
  const wt = BLACKT.clone(); wt.needsUpdate = true; wt.repeat.set(2, 1.5); const wg = new THREE.PlaneGeometry(80, 74, 20, 24); const pa = wg.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i); pa.setZ(i, Math.pow((37 - y) / 74, 2) * 16 + Math.sin(pa.getX(i) * .2) * 1.2); } wg.computeVertexNormals();
  const WF = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ map: wt, color: 0x5e6874, roughness: .1, metalness: .2, transparent: true, alphaMap: ALPHAX, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2 })); WF.position.set(0, 36, -166); g.add(WF); WF.userData.noAO = true; WF.renderOrder = 6;
  UPD.push(T => { wt.offset.y = T * .55; rt.offset.y = -T * .25; });
  // arrecife con corales, algas (delante de la cascada, en el cauce)
  for (let i = 0; i < 14; i++) koralle(RK, (r() - .5) * 70, 120 - r() * 240, .8 + r() * .7, 1700 + i, .3);
  for (let i = 0; i < 24; i++) rock(RK, (r() - .5) * 80, 0, 140 - r() * 280, 1.5 + r() * 4, RC[i % 3], 1800 + i);
  // Station Kaltstrom
  const STN = G(g, 95, 0, -290); const conc = new THREE.MeshStandardMaterial({ color: 0x8a9090, roughness: .9, map: RUSTT.clone() }); conc.map.repeat.set(3, 2); conc.map.needsUpdate = true;
  box(50, 30, 40, conc, .5, STN, 0, 15, 0); box(52, 2, 42, mat(0x5a6262, { roughness: .8 }), .2, STN, 0, 30.6, 0);
  const SL = label(26, 3.6, 'STATION KALTSTROM', { bg: '#3a3428', fg: '#c8b88a', border: '#7a6a4a', glow: .15 }); SL.position.set(0, 24, 20.1); STN.add(SL);
  // compuerta (oeste) enterrada en rocas
  const GT = G(STN, -25.3, 12, 0); GT.rotation.y = -PI / 2; const ring = new THREE.Mesh(new THREE.TorusGeometry(10, 1.6, 12, 40), new THREE.MeshStandardMaterial({ color: 0x7a5a3a, map: RUSTT, metalness: .5, roughness: .7 })); GT.add(ring);
  const door = G(GT); const dd = cyl(9.4, 9.4, 1.2, new THREE.MeshStandardMaterial({ color: 0x9a6a3a, map: RUSTT, metalness: .5, roughness: .6 }), 32, door, 0, 0, 0); dd.rotation.x = PI / 2; for (let i = 0; i < 4; i++) box(18, 1, .6, steelD, .2, door, 0, 0, .7).rotation.z = i * PI / 4;
  const TL = label(8, 1.8, 'TOR 1', { bg: '#3a3428', fg: '#ffd23f', border: 0, glow: .3 }); TL.position.set(0, 12.5, .5); GT.add(TL);
  const PILE = G(g); for (let i = 0; i < 22; i++) rock(PILE, 62 - r() * 16, r() * 14, -290 + (r() - .5) * 28, 4 + r() * 5, RC[i % 3], 2000 + i);
  // motor de la compuerta en el tejado (lado este): carcasa, engranaje gigante y eje
  const MOT = G(STN, 14, 31.4, 0); box(12, 7, 10, new THREE.MeshStandardMaterial({ color: 0x8a6a3a, map: RUSTT, metalness: .4, roughness: .7 }), .4, MOT, 0, 3.5, 0);
  const gear = G(MOT, 0, 6, 5.4); const gw = cyl(4.4, 4.4, 1, new THREE.MeshStandardMaterial({ color: 0x7a5a3a, map: RUSTT, metalness: .6, roughness: .5 }), 20, gear, 0, 0, 0); gw.rotation.x = PI / 2; for (let i = 0; i < 14; i++) { const t = box(1.1, 1.4, 1, steelD, .1, gear, 0, 0, 0); const a = i / 14 * PI * 2; t.position.set(Math.cos(a) * 4.8, Math.sin(a) * 4.8, 0); t.rotation.z = a; }
  const ML = label(8, 1.4, 'TORMOTOR', { bg: '#3a3428', fg: '#ffd23f', border: 0, glow: .3 }); ML.position.set(0, 3.5, 5.05); MOT.add(ML);
  // escotilla de mantenimiento (este)
  const HT = G(STN, 25.3, 6, 6); HT.rotation.y = PI / 2; box(6, 6, .8, mat(0x6a7a6a, { metalness: .5, roughness: .5 }), .3, HT, 0, 0, 0); const wh = new THREE.Mesh(new THREE.TorusGeometry(1.4, .25, 8, 20), steel); wh.position.z = .6; HT.add(wh);
  const HL = label(6, 1.2, 'WARTUNG', { bg: '#3a3428', fg: '#ffffff', border: 0, glow: .3 }); HL.position.set(0, 4, .45); HT.add(HL);
  // tubería «grande como una casa» con mejillones y algas
  const PIPE = G(g, 95, 9, -110); const pm = new THREE.MeshStandardMaterial({ color: 0x9a6a3a, map: RUSTT.clone(), metalness: .4, roughness: .7 }); pm.map.repeat.set(8, 2); pm.map.needsUpdate = true;
  const pp = cyl(9, 9, 330, pm, 36, PIPE, 0, 0, -10); pp.rotation.x = PI / 2; for (let k = -160; k < 160; k += 22) { const rg = new THREE.Mesh(new THREE.TorusGeometry(9.4, .8, 8, 36), pm); rg.position.z = k; PIPE.add(rg); }
  const mus = mat(0x1a2440, { roughness: .4, metalness: .3 }); for (let i = 0; i < 160; i++) { const a = r() * PI * 1.2 - .1, z = (r() - .5) * 320; const m_ = sphere(.6, mus, PIPE, Math.cos(a) * 9.1, Math.sin(a) * 9.1, z, 6, 4); m_.scale.set(.6, .6, 1.2); }
  for (let i = 0; i < 40; i++) { const a = r() * PI * .9 + .1, z = (r() - .5) * 300; const k = kelp(PIPE, Math.cos(a) * 9, Math.sin(a) * 9, 5 + r() * 5, 2100 + i); k.scale.setScalar(.5); }
  for (let i = 0; i < 10; i++) { const s = 2 + r() * 3; const sp = sphere(s, mat([0xff8a3a, 0xf06a1a, 0xffb05a][i % 3], { roughness: .9 }), PIPE, (r() - .5) * 8, 8 + s * .4, (r() - .5) * 280, 8, 6); sp.scale.y = .6; }
  // pilares caídos
  for (let i = 0; i < 5; i++) { const pl = cyl(1.6, 1.6, 28, conc, 10, g, 40 + i * 12, 4 + i % 2 * 3, -230 - i * 9); pl.rotation.set(.2 * i, r(), 1.2 + r() * .3); }
  // Abfalltank
  const TK = G(g, 120, 0, -345); cyl(9, 9, 22, new THREE.MeshStandardMaterial({ color: 0x5a7a5a, map: RUSTT, metalness: .3, roughness: .7 }), 28, TK, 0, 11, 0); cyl(9.4, 9.4, 1, steelD, 28, TK, 0, 22, 0);
  const AL = label(12, 2, 'ABFALLTANK', { bg: '#2a3428', fg: '#ffffff', border: 0, glow: .3 }); AL.position.set(0, 14, 9.1); TK.add(AL);
  // Felsenkamm con la Spalte (z -290) y el Walfelsen al este
  for (let z = -140; z > -440; z -= 13) { if (Math.abs(z + 290) < 8) continue; const rr = rock(RK, 158 + r() * 8, 22 + r() * 10, z, 15 + r() * 6, RC[Math.floor(r() * 3)], 2400 + Math.floor(-z)); rr.scale.y *= 2.3; }
  const SP = G(g, 158, 0, -290); const spg = new THREE.Mesh(new THREE.PlaneGeometry(10, 50), new THREE.MeshBasicMaterial({ color: 0x5af0ff, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false })); spg.position.set(0, 25, 0); spg.rotation.y = PI / 2; spg.userData.noAO = true; SP.add(spg);
  const WAL = G(g, 222, 0, -292); const wm = new THREE.MeshStandardMaterial({ color: 0x6a6e72, roughness: .9, flatShading: true });
  const wb = sphere(14, wm, WAL, 0, 9, 0, 22, 14); wb.scale.set(2.4, .9, 1); const wh2 = sphere(12, wm, WAL, -24, 8, 0, 20, 12); wh2.scale.set(1.2, .9, .95);
  const fluke = G(WAL, 32, 12, 0); for (const s of [-1, 1]) { const f = sphere(7, wm, fluke, 6, 4, s * 7, 12, 8); f.scale.set(1, .3, .9); f.rotation.x = s * .4; }
  const eyeW = sphere(1.6, mat(0x1a1e22, { roughness: .4 }), WAL, -30, 11, 9.5, 10, 8); const mouth = box(20, .8, 1, mat(0x2a2e32), .3, WAL, -30, 4, 8.5); mouth.rotation.z = .12;
  for (let i = 0; i < 8; i++) koralle(WAL, -10 + r() * 30, (r() - .5) * 14, .35, 2500 + i, .35).position.y = 16 + r() * 4;
  const WL = label(10, 2, 'WALFELSEN', { bg: '#0a2a3a', fg: '#9ae8ff', border: 0, glow: .5 }); WL.position.set(-8, 26, 0); WL.visible = false; WAL.add(WL);
  // agua fría y clara que sale de la grieta (brillo azul), medusas alrededor
  const SPRING = G(g, 196, 0, -290); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(4 + i * 3, 34, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x7af8ff, transparent: true, opacity: .1 - i * .02, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); b.rotation.z = PI / 2; b.position.set(-8, 14 + i, 0); b.userData.noAO = true; SPRING.add(b); }
  bake(RK); bake(PILE);
  return { g, RK, WF, STN, GT, door, PILE, MOT, gear, HT, PIPE, TK, SP, WAL, SPRING, WL }; }

// ---------- interiores ----------
const room = (p, X, w, d, h, wall, floor, ceil) => { const g = G(p, X); box(w, .4, d, floor, 0, g, 0, -.2, 0); box(w, h, .4, wall, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wall, 0, g, s * w / 2, h / 2, 0); box(w, .4, d, ceil, 0, g, 0, h, 0); box(w, h, .4, wall, 0, g, 0, h / 2, d / 2); return g; };
// sala de control de la central de aguas
export function kontrollraum(scene, X) { const W = 84, D = 52, Hh = 24; const g = room(scene, X, W, D, Hh, mat(0x16222e, { roughness: .7 }), new THREE.MeshStandardMaterial({ color: 0x1e2a36, roughness: .35, metalness: .3 }), mat(0x0e1620, { roughness: .9 }));
  g.children.at(-1).visible = false;   // pared frontal oculta (cámara)
  const BIG = G(g, 0, 13, -D / 2 + .7); const big = screen(BIG, 46, 16.5, 1280); g.BIG = big;
  for (const s of [-1, 1]) { const P = G(g, s * (W / 2 - .7), 15, -6); P.rotation.y = -s * PI / 2; const sc = screen(P, 16, 7, 640); if (s < 0) g.AIRL = sc; else g.AIRR = sc; }
  // ventanas laterales al mar
  const seaT = canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a6a9a'); gr.addColorStop(1, '#03142a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = RNG(3); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,${200 + r() * 55},${120 + r() * 80},${.5 + r() * .5})`; c.fillRect(r() * w, h * .55 + r() * h * .4, 3, 3); } c.strokeStyle = 'rgba(200,240,255,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(w * .3, h * .95, 90, PI, 0); c.stroke(); c.beginPath(); c.arc(w * .72, h * .98, 60, PI, 0); c.stroke(); });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const wi = new THREE.Mesh(new THREE.PlaneGeometry(11, 9), new THREE.MeshBasicMaterial({ map: seaT })); wi.position.set(s * (W / 2 - .3), 13, 6 + i * 13 - 12); wi.rotation.y = -s * PI / 2; wi.userData.noAO = true; g.add(wi); box(.6, 9.8, 11.8, mat(0x2a3a48, { metalness: .5 }), .2, g, s * (W / 2 - .4), 13, 6 + i * 13 - 12).scale.set(1, 1, 1); }
  // consolas: 3 filas mirando a la pantalla gigante
  const MON = []; const dash = (c, w, h, i) => { ui(c, w, h, null); const r = RNG(i + 3); c.strokeStyle = ['#2ad8ff', '#3aff8a', '#ffd23f'][i % 3]; c.lineWidth = 3; c.beginPath(); for (let x = 0; x < w; x += 8) c.lineTo(x, h * .6 + Math.sin(x * .05 + i) * h * .2 * r()); c.stroke(); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(42,216,255,.6)'; c.fillRect(10 + k * 40, h * .2, 30, h * .15 * (1 + r())); } };
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) { const x = [-23, -9, 9, 23][i], z = -8 + row * 9; const d_ = G(g, x, 0, z); box(11, 3.4, 3.6, mat(0x2a3644, { roughness: .4, metalness: .4 }), .3, d_, 0, 1.7, 0); box(11.4, .3, 4, mat(0x3a4a5a, { roughness: .3 }), .1, d_, 0, 3.5, 0);
    for (const s of [-1, 1]) { const M_ = G(d_, s * 2.6, 5.4, -1.2); M_.rotation.x = -.15; const sc = screen(M_, 4.4, 2.6, 220); sc.draw('d' + row + i + s, (c, w, h) => dash(c, w, h, row * 10 + i * 2 + s)); MON.push(sc); }
    const ch = G(g, x, 0, z + 3.6); cyl(1.2, 1.2, .4, mat(0x1a1a1a), 12, ch, 0, 2.8, 0); box(2.4, 2.6, .4, mat(0x1a1a1a), .2, ch, 0, 4.2, .9); cyl(.15, .15, 2.6, steelD, 6, ch, 0, 1.4, 0); }
  // mesa de mando de Brandt
  const CMD = G(g, 24, 0, 20); CMD.rotation.y = -.5; box(16, 4, 5, mat(0x2a3644, { roughness: .4, metalness: .4 }), .4, CMD, 0, 2, 0); box(16.4, .3, 5.4, mat(0x4a5a6a, { roughness: .3 }), .1, CMD, 0, 4.1, 0); const mic = cyl(.06, .06, 2, mat(0x1a1a1a), 6, CMD, 3, 5.1, -1); mic.rotation.x = .4; sphere(.25, mat(0x1a1a1a), CMD, 3, 6, -.6, 8, 6);
  const CM = G(CMD, -3, 6, -1.4); CM.rotation.x = -.2; g.CMDS = screen(CM, 6, 3.4, 300);
  // luces del techo (tiras) y alarmas rojas giratorias
  const LIGHTS = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const l = box(3, .3, 30, glow(0xdff4ff, 1.4), .1, g, s * (10 + i * 7) * .9, Hh - .5, 0); l.userData.noAO = true; LIGHTS.push(l); }
  const ALARM = []; for (const [x, z] of [[-30, -18], [30, -18], [-30, 14], [30, 14]]) { const a = G(g, x, Hh - 1.4, z); cyl(.9, .9, 1.2, glow(0xff2a1a, 0), 12, a, 0, 0, 0); const cone = new THREE.Mesh(new THREE.ConeGeometry(4, 14, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); cone.position.set(4, 0, 0); cone.rotation.z = PI / 2; cone.userData.noAO = true; a.add(cone); ALARM.push(a); }
  g.alarm = (on, T = 0) => ALARM.forEach((a, i) => { a.children[0].material.emissiveIntensity = on ? 3 : 0; a.children[1].material.opacity = on ? .22 : 0; a.rotation.y = T * 5 + i; });
  g.lights = k => LIGHTS.forEach(l => l.material.emissiveIntensity = 1.4 * k);
  g.MON = MON; g.W = W; g.D = D; g.Hh = Hh; return g; }
// archivo de la ciudad: estanterías con planos enrollados, mesa con el mapa viejo
export function archiv(scene, X) { const W = 44, D = 34, Hh = 16; const wood = mat(0x8a5a32, { roughness: .7 }); const g = room(scene, X, W, D, Hh, mat(0x5a4a3a, { roughness: .9 }), new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: .7 }), mat(0x3a2a1a));
  g.children.at(-1).visible = false; const r = RNG(8);
  for (const [x, z, ry] of [[-21.4, -6, PI / 2], [21.4, -6, -PI / 2], [-12, -16.4, 0], [12, -16.4, 0], [0, -16.4, 0]]) { const sh = G(g, x, 0, z); sh.rotation.y = ry; box(10, 14, 2.6, wood, .1, sh, 0, 7, 0);
    for (let y = 1.4; y < 14; y += 3) { box(9.6, .3, 2.6, wood, .05, sh, 0, y - 1.2, .1); for (let k = 0; k < 9; k++) { if (r() < .5) { const ro = cyl(.42, .42, 2.4, mat([0xf2e2b8, 0xe8d4a0, 0xd8f0ff][k % 3], { roughness: .9 }), 10, sh, -4.2 + k * 1.05, y - .6, .3); ro.rotation.x = PI / 2; } else box(.8, 2.2, 2, mat([0x2a4a8a, 0x8a2a2a, 0x2a6a4a, 0x6a5a2a][k % 4], { roughness: .8 }), .05, sh, -4.2 + k * 1.05, y - .1, .3); } } }
  const T_ = G(g, 0, 0, 2); box(22, .6, 14, wood, .2, T_, 0, 2.7, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(.4, .4, 2.6, wood, 8, T_, a * 10, 1.3, b * 6);
  const MAP = screen(T_, 18, 11, 1000, 610, { frame: 0 }); MAP.rotation.x = -PI / 2; MAP.position.y = 3.05; MAP.material = new THREE.MeshStandardMaterial({ map: MAP.material.map, roughness: .9 }); g.MAP = MAP;
  const lamp = G(T_, 8, 3.0, -5); cyl(.8, 1, .3, mat(0x2a5a3a), 12, lamp, 0, .15, 0); const arm = cyl(.1, .1, 5, mat(0xc8a040, { metalness: .7 }), 6, lamp, 0, 2.5, 0); arm.rotation.z = .3; const sh2 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.4, 14, 1, true), mat(0x2a5a3a, { side: THREE.DoubleSide })); sh2.position.set(-1.2, 5, 0); sh2.rotation.z = .8; lamp.add(sh2); sphere(.4, glow(0xfff0b0, 3), lamp, -1.4, 4.6, 0, 8, 6);
  const mug = G(T_, -7, 3.0, 3.5); cyl(.6, .55, 1.2, mat(0xd8202a, { roughness: .4 }), 14, mug, 0, .6, 0); const hd = new THREE.Mesh(new THREE.TorusGeometry(.4, .1, 6, 12), mat(0xd8202a)); hd.position.set(.7, .6, 0); mug.add(hd); cyl(.5, .5, .1, mat(0x5a2a10), 12, mug, 0, 1.15, 0);
  for (let i = 0; i < 4; i++) { const ro = cyl(.4, .4, 6, mat(0xf2e2b8, { roughness: .9 }), 10, T_, -9 + i * .9, 3.4, -5.5); ro.rotation.z = PI / 2; ro.rotation.y = (r() - .5) * .4; }
  const AL = label(12, 2.4, 'STADTARCHIV', { bg: '#3a2a1a', fg: '#f2d890', border: '#c8a040', glow: .3 }); AL.position.set(0, 14.4, -16.1); g.add(AL);
  g.W = W; g.D = D; return g; }
// planta de oxígeno: tanques de cristal con burbujas, ventiladores, tuberías, luces de estado
export function sauerstoffwerk(scene, X) { const W = 76, D = 46, Hh = 22; const g = room(scene, X, W, D, Hh, mat(0xc8d4dc, { roughness: .6 }), new THREE.MeshStandardMaterial({ color: 0x5a6a74, roughness: .5, metalness: .3 }), mat(0x8a9aa4)); g.children.at(-1).visible = false;
  const TANKS = [], STAT = [], FANS = [];
  for (let row = 0; row < 2; row++) for (let i = 0; i < 5; i++) { const x = -26 + i * 13, z = -12 + row * 16; const t = cyl(3.4, 3.4, 15, glassM(.2, 0xd8f4ff), 24, g, x, 9.5, z); t.renderOrder = 4; t.userData.noOutline = true; cyl(3.8, 3.8, 2, steelD, 24, g, x, 1, z); cyl(3.8, 3.8, 1.4, steelD, 24, g, x, 17.6, z);
    const fill = cyl(3.1, 3.1, 14, new THREE.MeshStandardMaterial({ color: 0x9ae8ff, emissive: 0x2ab8e8, emissiveIntensity: .5, transparent: true, opacity: .3, depthWrite: false }), 20, g, x, 9.2, z); fill.userData.noAO = true; fill.userData.noOutline = true;
    const L = label(3.4, 1.6, 'O₂', { bg: '#0a2a3a', fg: '#ffffff', border: 0, glow: .8 }); L.position.set(x, 4.6, z + 3.85); g.add(L); const st = sphere(.6, glow(0x3aff6a, 3), g, x + 2.4, 4.6, z + 3.5, 8, 6); STAT.push(st); TANKS.push({ x, z, fill }); }
  const N = 260, bub = new THREE.InstancedMesh(new THREE.SphereGeometry(.22, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xbff4ff, emissiveIntensity: .7, transparent: true, opacity: .8 }), N); bub.userData.noOutline = true; bub.userData.noAO = true; g.add(bub); const d = new THREE.Object3D();
  for (let i = 0; i < 4; i++) { const f = G(g, -30 + i * 20, 17, -D / 2 + 1.5); cyl(5, 5, 1.6, steelD, 28, f, 0, 0, 0).rotation.x = PI / 2; const bl = G(f, 0, 0, .9); for (let k = 0; k < 5; k++) { const b = box(1.2, 4.4, .2, steel, .1, bl, 0, 2.2, 0); b.geometry = b.geometry.clone(); b.geometry.translate(0, 0, 0); const pv = G(bl); pv.rotation.z = k / 5 * PI * 2; pv.add(b); } FANS.push(bl); }
  for (let i = 0; i < 3; i++) { const pp = cyl(1.2, 1.2, W - 4, steel, 14, g, 0, 20 - i * 1.4, -8 + i * 8); pp.rotation.z = PI / 2; }
  const SL = label(20, 3, 'SAUERSTOFFWERK', { bg: '#0a2a3a', fg: '#9ae8ff' }); SL.position.set(0, 12, -D / 2 + .4); g.add(SL);
  const LIGHTS = []; for (let i = 0; i < 6; i++) { const l = box(2.4, .3, 36, glow(0xeaf8ff, 1.4), .1, g, -30 + i * 12, Hh - .5, 0); LIGHTS.push(l); }
  let RUN = 1; g.run = k => { RUN = k; STAT.forEach(s => { s.material.color.setHex(k > .5 ? 0x3aff6a : 0xff2a1a); s.material.emissive.copy(s.material.color); }); TANKS.forEach(t => t.fill.material.emissiveIntensity = .15 + .35 * k); };
  g.lights = k => LIGHTS.forEach(l => l.material.emissiveIntensity = 1.4 * k);
  g.tick = T => { const r = RNG(4); for (let i = 0; i < N; i++) { const t = TANKS[i % TANKS.length]; const k = (T * (.3 + r() * .3) * RUN + r()) % 1; const vis = RUN > .05 || k < .1; d.position.set(t.x + (r() - .5) * 4.4, 2.6 + k * 13.5, t.z + (r() - .5) * 4.4); d.scale.setScalar(vis ? .6 + r() * .9 : .001); d.updateMatrix(); bub.setMatrixAt(i, d.matrix); } bub.instanceMatrix.needsUpdate = true; FANS.forEach((f, i) => f.rotation.z = T * 6 * RUN + i); };
  g.run(1); g.W = W; g.D = D; return g; }
// hangar con la piscina lunar (moonpool), grúa, cajas, carteles
export function hangar(scene, X) { const W = 90, D = 56, Hh = 28; const g = room(scene, X, W, D, Hh, mat(0x6a7a86, { roughness: .6 }), new THREE.MeshStandardMaterial({ color: 0x4a545c, roughness: .6, metalness: .3 }), mat(0x2a3440)); g.children.at(-1).visible = false;
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ color: 0x0a5a7a, emissive: 0x0a4a6a, emissiveIntensity: .8, roughness: .05, metalness: .2 })); pool.rotation.x = -PI / 2; pool.position.set(0, .1, -4); g.add(pool); pool.userData.noAO = true;
  { const t = CAUST.clone(); t.needsUpdate = true; t.repeat.set(4, 2); const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }); const c = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), m); c.rotation.x = -PI / 2; c.position.set(0, .14, -4); c.userData.noAO = true; g.add(c); UPD.push(T => t.offset.set(T * .05, T * .03)); }
  const yb = mat(0xffd23f, { roughness: .5 }); for (const s of [-1, 1]) box(40.8, .5, .8, yb, .1, g, 0, .2, -4 + s * 10.4); for (const s of [-1, 1]) box(.8, .5, 21.6, yb, .1, g, s * 20.4, .2, -4);
  for (const s of [-1, 1]) { cyl(.8, .8, Hh, steelD, 10, g, s * 30, Hh / 2, -4); } box(62, 2, 2, mat(0xffc81a, { metalness: .4 }), .2, g, 0, Hh - 3, -4); const hook = G(g, 0, Hh - 4, -4); cyl(.08, .08, 8, mat(0x2a2a2a), 4, hook, 0, -4, 0); g.hook = hook;
  const r = RNG(6); for (let i = 0; i < 14; i++) { const x = -40 + (i % 5) * 4 + (i > 9 ? 70 : 0), z = 14 + Math.floor(i / 5) * 4; box(3.6, 3.6, 3.6, mat([0x8a6a3a, 0x3a6a8a, 0xd86a2a][i % 3], { roughness: .7 }), .2, g, x, 1.8 + (i % 2) * 3.6, z); }
  const HL = label(18, 3.2, 'HANGAR 2', { bg: '#1a1a1a', fg: '#ffd23f', border: '#ffd23f', glow: .5 }); HL.position.set(0, 20, -D / 2 + .4); g.add(HL);
  for (let i = 0; i < 6; i++) { const l = box(2.4, .3, 40, glow(0xf4f8ff, 1.3), .1, g, -36 + i * 14.4, Hh - .5, 0); l.userData.noAO = true; }
  for (let i = 0; i < 6; i++) sphere(.5, glow(0xff9a1a, 2.5), g, -35 + i * 14, 6, -D / 2 + .6, 8, 6);
  g.W = W; g.D = D; return g; }
export { qualle };
