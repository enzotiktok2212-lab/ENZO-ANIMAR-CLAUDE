// EIS — mundo: una ciudad sobre un lago helado. Bajo el hielo, otra ciudad (los «Geister»), y bajo ella, otra más.
// Hielo transparente con escarcha, arañazos de patines y grietas; la grieta con forma de Herr Wamsler; dibujos en el vaho (Käsekästchen, «LICHT»);
// la Schneekanone de 12 m con chorro de nieve; el Bootshaus con el agujero y su tapa de hierro; el Kirchturm con campanario;
// el «cielo» de hielo visto desde abajo (nubes pintadas que no se mueven, juntas del patrón) con la misma grieta y el agujero del taladro.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, clamp, lerp, easeOut } from './engine.js';
import { FONT, txt } from './props.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
export const UPDE = [];   // update(T) de partículas y texturas vivas

// ---------- texturas ----------
// escarcha + arañazos de patines + microgrietas (tileable)
export const frostT = (seed = 3, base = 'rgba(210,236,255,1)', k = 1) => canvasTex(512, 512, (c, w, h) => { const r = RNG(seed);
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 90; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(255,255,255,${(.18 + r() * .2) * k})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
  c.lineCap = 'round'; for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(255,255,255,${(.25 + r() * .35) * k})`; c.lineWidth = .6 + r() * 1.4; const x = r() * w, y = r() * h, a = r() * 6.28, L = 60 + r() * 220; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + .3) * L * .5, y + Math.sin(a + .3) * L * .5, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
  for (let i = 0; i < 14; i++) { let x = r() * w, y = r() * h; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (r() - .5) * 50; y += (r() - .5) * 50; c.lineTo(x, y); } c.stroke(); }
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,255,255,${r() * .5})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } }, true);
// grieta en forma de hombre gordo (cabeza, barriga enorme, brazos en alto de celebración, piernas) con grietas que salen hacia fuera
export const crackT = (seed = 7, col = 'rgba(255,255,255,.95)', dark = 'rgba(20,50,80,.75)') => canvasTex(1024, 1024, (c, w, h) => { c.clearRect(0, 0, w, h); const r = RNG(seed);
  const path = []; const add = (x, y) => path.push([x * w, y * h]);
  // contorno: cabeza → brazo izq arriba → barriga → pierna izq → entre piernas → pierna der → barriga → brazo der → cabeza
  const P = [[.5, .12], [.56, .13], [.6, .18], [.59, .24], [.66, .24], [.74, .14], [.8, .1], [.79, .17], [.72, .3], [.78, .38], [.82, .5], [.8, .62], [.72, .72], [.66, .76], [.66, .9], [.6, .92], [.56, .8], [.5, .78],
    [.44, .8], [.4, .92], [.34, .9], [.34, .76], [.28, .72], [.2, .62], [.18, .5], [.22, .38], [.28, .3], [.21, .17], [.2, .1], [.26, .14], [.34, .24], [.41, .24], [.4, .18], [.44, .13]];
  for (const [x, y] of P) add(x, y);
  const jag = (a, b, n = 6, j = 9) => { const o = []; for (let k = 0; k <= n; k++) { const q = k / n; o.push([a[0] + (b[0] - a[0]) * q + (k && k < n ? (r() - .5) * j : 0), a[1] + (b[1] - a[1]) * q + (k && k < n ? (r() - .5) * j : 0)]); } return o; };
  const pts = []; for (let i = 0; i < path.length; i++) pts.push(...jag(path[i], path[(i + 1) % path.length]));
  for (const [lw, st] of [[13, dark], [5, col], [2, 'rgba(255,255,255,1)']]) { c.strokeStyle = st; c.lineWidth = lw; c.lineJoin = 'miter'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.stroke(); }
  // grietas radiales desde el contorno hacia fuera
  for (let i = 0; i < 26; i++) { const [x0, y0] = path[(i * 7) % path.length]; let x = x0, y = y0; const a = Math.atan2(y0 - h * .5, x0 - w * .5) + (r() - .5) * .6; const L = 40 + r() * 130;
    for (const [lw, st] of [[7, dark], [2.4, col]]) { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, y0); let px = x0, py = y0; const rr = RNG(i * 13 + seed); for (let k = 1; k <= 5; k++) { px = x0 + Math.cos(a + (rr() - .5) * .5) * L * k / 5; py = y0 + Math.sin(a + (rr() - .5) * .5) * L * k / 5; c.lineTo(px, py); } c.stroke(); } }
  // interior más blanco (hielo astillado)
  c.globalAlpha = .16; c.fillStyle = '#ffffff'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill(); c.globalAlpha = 1; });
// nubes pintadas: el «cielo» de la ciudad visto desde abajo; con juntas de baldosa que se notan (el patrón se repite)
export const skyCeilT = (seams = 1) => { const t = canvasTex(512, 512, (c, w, h) => { const r = RNG(31); c.fillStyle = '#9aa2ac'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 110; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rr); const v = 170 + r() * 60 | 0; g.addColorStop(0, `rgba(${v},${v + 4},${v + 10},.55)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); c.fillStyle = g; c.beginPath(); c.arc(x + dx, y + dy, rr, 0, 7); c.fill(); } }
  for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 60; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(110,118,130,.35)'); g.addColorStop(1, 'rgba(110,118,130,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
  if (seams) { c.strokeStyle = 'rgba(60,66,78,.85)'; c.lineWidth = 7; c.strokeRect(1, 1, w - 2, h - 2); c.strokeStyle = 'rgba(230,236,242,.35)'; c.lineWidth = 1; c.strokeRect(4, 4, w - 8, h - 8); } }, true); return t; };
// manchas de vaho (niebla de aliento) + dibujo encima: modo 'kk' (Käsekästchen 5×5), 'licht' (texto)
export function fogPad(parent, w = 6, o = {}) { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6 }));
  m.rotation.x = -PI / 2; m.userData.noAO = true; m.renderOrder = 3; parent.add(m);
  // fog: 0..1 cantidad de vaho; draw: 0..1 progreso del dibujo
  m.set = (fog, draw = 0, mode = 'kk', flip = false) => { const c = cv.getContext('2d'), W = 512; c.clearRect(0, 0, W, W); if (fog <= 0) { t.needsUpdate = true; return; }
    const r = RNG(5); for (let i = 0; i < 26; i++) { const x = W / 2 + (r() - .5) * 220, y = W / 2 + (r() - .5) * 220, rr = 90 + r() * 120; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(240,248,255,${.34 * fog})`); g.addColorStop(1, 'rgba(240,248,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
    c.save(); if (flip) { c.translate(W, 0); c.scale(-1, 1); }
    c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineJoin = 'round';
    if (mode === 'kk') { const n = 5, s = 62, x0 = W / 2 - s * 2, y0 = W / 2 - s * 2; c.fillStyle = '#000'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.beginPath(); c.arc(x0 + x * s, y0 + y * s, 7, 0, 7); c.fill(); }
      // líneas en orden (las de él más rápidas): 24 trazos
      const L = []; for (let y = 0; y < n; y++) for (let x = 0; x < n - 1; x++) L.push([x, y, x + 1, y]); for (let x = 0; x < n; x++) for (let y = 0; y < n - 1; y++) L.push([x, y, x, y + 1]);
      const ord = L.map((l, i) => [l, RNG(i * 7 + 3)()]).sort((a, b) => a[1] - b[1]).map(a => a[0]); const N = Math.floor(ord.length * clamp(draw));
      c.lineWidth = 11; for (let i = 0; i < N; i++) { const [a, b, cc, d] = ord[i]; c.beginPath(); c.moveTo(x0 + a * s, y0 + b * s); c.lineTo(x0 + cc * s, y0 + d * s); c.stroke(); }
      // casillas ganadas por él (iniciales «G» espejadas cuando es suya)
      if (o.wins !== false) { c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; const won = Math.floor(clamp((draw - .55) / .45) * 9); for (let i = 0; i < won; i++) { const x = i % 4, y = Math.floor(i / 4); c.fillText(i % 3 === 2 ? 'M' : 'F', x0 + x * s + s / 2, y0 + y * s + s / 2); } } }
    else { c.font = `700 ${o.size ?? 150}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; const s = o.text ?? 'LICHT'; const n = Math.ceil(s.length * clamp(draw)); c.strokeStyle = '#000'; c.fillStyle = '#000';
      const full = c.measureText(s).width; let x = W / 2 - full / 2; for (let i = 0; i < n; i++) { const ch = s[i]; const cw = c.measureText(ch).width; c.fillText(ch, x + cw / 2, W / 2); x += cw; } }
    c.restore(); t.needsUpdate = true; };
  m.set(0); return m; }

// ---------- hielo ----------
// hielo transparente visto desde arriba (y desde abajo es el «cielo» de los de abajo)
export function iceMat(o = {}) { const t = frostT(o.seed ?? 3, o.base ?? 'rgba(170,215,245,.06)', o.fk ?? .3); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.rep ?? 40, o.rep ?? 40);
  return new THREE.MeshPhysicalMaterial({ color: o.color ?? 0xe4f4ff, map: t, transparent: true, opacity: o.opacity ?? 1, roughness: o.rough ?? .18, metalness: 0, clearcoat: o.cc ?? .5, clearcoatRoughness: .1, side: o.side ?? THREE.FrontSide, depthWrite: false, envMapIntensity: o.env ?? .55 }); }
// capa oscura justo debajo del hielo: da profundidad azul a lo de abajo (solo se ve desde arriba)
export function murk(parent, w = 2400, y = -9, op = .38, col = 0x0a2238) { const m = plane(w, w, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.FrontSide }), parent, 0, y, 0); m.receiveShadow = false; m.userData.noAO = true; return m; }
// tinte de «nunca vieron el sol»: materiales desaturados y azulados, más oscuros
export function tintUnder(root, k = .62, dark = .7, col = 0x7d98ba) { const C = new THREE.Color(col); const done = new Map();
  root.traverse(o => { if (!o.isMesh || !o.material || o.userData.keepMat) return; const ms = Array.isArray(o.material) ? o.material : [o.material];
    const nm = ms.map(m => { if (done.has(m)) return done.get(m); const n = m.clone(); if (n.color) { n.color.lerp(C, k).multiplyScalar(dark); } if (n.emissive && n.emissiveIntensity) n.emissiveIntensity *= .25; done.set(m, n); return n; });
    o.material = Array.isArray(o.material) ? nm : nm[0]; }); }

// ---------- Metzgerei Wamsler (fachada con toldo a rayas y escaparate de salchichas) ----------
export function metzgerei(parent, x, z, ry, name = 'METZGEREI WAMSLER') { const g = G(parent, x, 0, z); g.rotation.y = ry;
  const awn = new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#c81a2a'; c.fillRect(i * w / 8, 0, w / 8, h); } }), roughness: .8, side: THREE.DoubleSide });
  const a = box(12, .3, 4, awn, .05, g, 0, 8.6, 2.2); a.rotation.x = .32; for (let i = 0; i < 12; i++) { const f = box(1, .9, .1, awn, 0, g, -5.5 + i, 7.85, 4.15); f.rotation.x = .1; }
  const s = textPlane(12, 1.9, 960, 150, (c, w, h) => { c.fillStyle = '#7a0e18'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f2c030'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, name, w / 2, h / 2 + 4, 78, '#ffffff'); }); s.position.set(0, 10.3, .35); g.add(s);
  box(9, 4.6, .3, new THREE.MeshPhysicalMaterial({ color: 0xcfe6f2, roughness: .05, transparent: true, opacity: .35 }), .02, g, 0, 4.2, .4);
  for (let i = 0; i < 7; i++) { const sau = cyl(.22, .22, 2.4, mat(0xb84a32, { roughness: .5 }), 8, g, -3.6 + i * 1.2, 5.2, .1); sau.rotation.z = .12 * (i % 2 ? 1 : -1); }
  box(9, .8, 1.4, mat(0xf4f0e8, { roughness: .4 }), .1, g, 0, 2.4, -.2); for (let i = 0; i < 5; i++) { const h_ = sphere(.6, mat(0xd8826a, { roughness: .5 }), g, -3 + i * 1.5, 3.1, -.2, 10, 8); h_.scale.set(1.3, .7, 1); }
  const pig = sphere(.9, mat(0xffa8b8, { roughness: .5 }), g, 5.2, 11.6, .6, 14, 10); pig.scale.set(1.3, 1, .6); for (const s2 of [-1, 1]) sphere(.24, mat(0xffa8b8), g, 5.2 + s2 * .6, 12.4, .6, 6, 4); cyl(.3, .3, .2, mat(0xff8aa0), 10, g, 6.4, 11.6, .6).rotation.z = PI / 2;
  return g; }

// ---------- Schneekanone de 12 m ----------
export function schneekanone(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const yel = mat(0xffc81a, { roughness: .35, metalness: .2 }), dk = mat(0x2a2e36, { roughness: .4, metalness: .6 }), wh = mat(0xf4f4f4, { roughness: .4 });
  box(16, 2.6, 9, dk, .3, g, 0, 2.4, 0); for (const sx of [-5.5, 5.5]) for (const sz of [-4.8, 4.8]) { const w = cyl(1.7, 1.7, 1.4, mat(0x141414, { roughness: .8 }), 18, g, sx, 1.7, sz); w.rotation.x = PI / 2; cyl(.8, .8, 1.5, mat(0xb8bcc4, { metalness: .8 }), 12, g, sx, 1.7, sz).rotation.x = PI / 2; }
  // torre de celosía
  const T = G(g, 0, 3.7, 0); const H_ = 34; for (const sx of [-2.2, 2.2]) for (const sz of [-2.2, 2.2]) box(.5, H_, .5, yel, .05, T, sx, H_ / 2, sz);
  for (let y = 2; y < H_; y += 4) { for (const s of [-1, 1]) { const d = box(.25, 6.2, .25, yel, 0, T, s * 2.2, y + 2, 0); d.rotation.x = s * .78; const d2 = box(.25, 6.2, .25, yel, 0, T, 0, y + 2, s * 2.2); d2.rotation.z = s * .78; } box(4.9, .3, .3, yel, 0, T, 0, y, 2.2); box(4.9, .3, .3, yel, 0, T, 0, y, -2.2); }
  // cañón: cuerpo, rejilla del ventilador, anillo de toberas
  const B = G(T, 0, H_ + 1.5, 0); B.rotation.x = -.42; const body = cyl(4.2, 3.6, 12, yel, 32, B, 0, 0, 0); body.rotation.x = PI / 2; const lip_ = new THREE.Mesh(new THREE.TorusGeometry(3.7, .45, 10, 40), dk); lip_.position.z = 6; B.add(lip_);
  const grill = cyl(4.1, 4.1, .3, mat(0x1a1a1e, { metalness: .7, roughness: .4 }), 32, B, 0, 0, -6.1); grill.rotation.x = PI / 2; for (let i = 0; i < 8; i++) { const sp = box(.18, 8, .2, mat(0x9aa0aa, { metalness: .8 }), 0, B, 0, 0, -6.3); sp.rotation.z = i * PI / 8; }
  const FAN = G(B, 0, 0, -5.4); for (let i = 0; i < 5; i++) { const b = box(1.1, 3.4, .14, wh, .05, FAN, 0, 1.8, 0); b.rotation.z = 0; const piv = G(FAN); piv.rotation.z = i * PI * 2 / 5; piv.add(b); b.rotation.y = .5; }
  for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; cyl(.16, .16, .6, dk, 6, B, Math.cos(a) * 3.7, Math.sin(a) * 3.7, 6.4).rotation.x = PI / 2; }
  for (const s of [-1, 1]) { const st = box(.9, .9, 10, mat(0x1a1a1e), .1, B, s * 4.1, -1.2, 0); }
  const s12 = textPlane(5, 2.2, 400, 176, (c, w, h) => { c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffc81a'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12); txt(c, '12 M', w / 2, h / 2 + 6, 110, '#ffc81a'); }); s12.position.set(0, 2.4, 4.56); g.add(s12);
  const warn = textPlane(9, 1.4, 720, 112, (c, w, h) => { for (let i = 0; i < 18; i++) { c.fillStyle = i % 2 ? '#1a1a1a' : '#ffc81a'; c.beginPath(); c.moveTo(i * 44, 0); c.lineTo(i * 44 + 44, 0); c.lineTo(i * 44, h); c.lineTo(i * 44 - 44, h); c.fill(); } }); warn.position.set(0, 1.2, 4.56); g.add(warn);
  // chorro de nieve: partículas instanciadas (salen de la boca, caen con gravedad)
  const N = 700; const P = new THREE.InstancedMesh(new THREE.SphereGeometry(.45, 6, 4), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: .25 }), N); P.frustumCulled = false; P.userData.noAO = true; P.count = 0; parent.add(P);
  const d = new THREE.Object3D(), mouth = new THREE.Vector3(), dir = new THREE.Vector3();
  const spray = (T, k = 1, reach = 1) => { g.updateMatrixWorld(true); B.localToWorld(mouth.set(0, 0, 6.5)); dir.set(0, 0, 1).transformDirection(B.matrixWorld); let n = 0; const r = RNG(9);
    for (let i = 0; i < N * k; i++) { const ph = (r() + T * (.6 + r() * .2)) % 1, tt = ph * 2.6 * reach; const sp = 26 + r() * 10, sx = (r() - .5) * 7, sy = (r() - .5) * 5;
      d.position.set(mouth.x + (dir.x * sp + sx * Math.cos(ry)) * tt, mouth.y + (dir.y * sp + sy) * tt - 9 * tt * tt, mouth.z + (dir.z * sp - sx * Math.sin(ry)) * tt); if (d.position.y < 0) continue;
      d.scale.setScalar(.5 + ph * 2.4); d.updateMatrix(); P.setMatrixAt(n++, d.matrix); }
    P.count = n; P.instanceMatrix.needsUpdate = true; P.visible = n > 0; FAN.rotation.z = T * 25; };
  return { g, B, FAN, P, spray }; }

// ---------- Bootshaus (cobertizo de barcas con el agujero en el hielo y la tapa de hierro) ----------
export function bootshaus(parent, x, z, ry = 0, inner = true) { const g = G(parent, x, 0, z); g.rotation.y = ry;
  const wood = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#6a3e22'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#7a4a2a' : '#5e361c'; c.fillRect(0, i * 16, w, 15); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, i * 16 + 15, w, 1); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(30,15,5,.3)'; c.fillRect(Math.random() * w, Math.random() * h, 8, 1); } }, true), roughness: .85 });
  wood.map.wrapS = wood.map.wrapT = THREE.RepeatWrapping; wood.map.repeat.set(4, 2);
  const W_ = 30, D = 26, Hh = 13; box(W_, Hh, .6, wood, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.6, Hh, D, wood, 0, g, s * W_ / 2, Hh / 2, 0);
  for (const s of [-1, 1]) box(W_ / 2 - 5, Hh, .6, wood, 0, g, s * (W_ / 4 + 2.5), Hh / 2, D / 2);   // frente con portón abierto en el centro
  box(10, 3, .6, wood, 0, g, 0, Hh - 1.5, D / 2);
  const roofM = mat(0x4a3a32, { roughness: .8 }); for (const s of [-1, 1]) { const r = box(W_ / 2 + 2.6, .6, D + 3, roofM, .05, g, s * W_ / 4.2, Hh + 3.4, 0); r.rotation.z = -s * .48; const sn = box(W_ / 2 + 2.4, .5, D + 2.6, mat(0xf8fbff, { roughness: .95 }), .2, g, s * W_ / 4.2, Hh + 3.85, 0); sn.rotation.z = -s * .48; }
  for (const s of [-1, 1]) { const tri = new THREE.Mesh(new THREE.ConeGeometry(W_ / 2 * 1.06, 7, 3, 1), wood); tri.rotation.set(s > 0 ? 0 : 0, 0, 0); }
  const sign = textPlane(10, 2, 800, 160, (c, w, h) => { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2210'; c.lineWidth = 8; c.strokeRect(5, 5, w - 10, h - 10); txt(c, 'BOOTSHAUS', w / 2, h / 2 + 4, 100, '#3a2210'); }); sign.position.set(0, Hh + 1.2, D / 2 + .4); g.add(sign);
  const ice = plane(W_ - 1, D - 1, mat(0xc8e2f2, { roughness: .2, map: (() => { const t = frostT(11); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; })() }), g, 0, .03, 0);
  // agujero redondo con borde de hielo partido, agua negra-azul abajo, tapa de hierro con bisagra
  const hole = G(g, 0, 0, -2); const rim = new THREE.Mesh(new THREE.TorusGeometry(3.1, .45, 10, 32), mat(0xe8f6ff, { roughness: .15 })); rim.rotation.x = PI / 2; rim.position.y = .1; rim.scale.z = .5; hole.add(rim);
  const dark = new THREE.Mesh(new THREE.CircleGeometry(3, 32), new THREE.MeshBasicMaterial({ color: 0x041018 })); dark.rotation.x = -PI / 2; dark.position.y = .06; hole.add(dark);
  const LID = G(hole, 0, .2, -3.1); const iron = mat(0x2a2c30, { metalness: .85, roughness: .45 }), rust = mat(0x6a3a22, { roughness: .9 }); const disc = cyl(3.3, 3.3, .35, iron, 36, LID, 0, 0, 3.1);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; sphere(.16, iron, LID, Math.cos(a) * 2.9, .2, 3.1 + Math.sin(a) * 2.9, 6, 4); } for (let i = 0; i < 6; i++) { const r_ = sphere(.5 + (i % 3) * .2, rust, LID, Math.cos(i * 2.1) * 2, .12, 3.1 + Math.sin(i * 1.7) * 2, 8, 6); r_.scale.y = .15; }
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.7, .14, 8, 16, PI), iron); handle.position.set(0, .2, 5.6); LID.add(handle); for (const s of [-1, 1]) cyl(.3, .3, 1, iron, 10, LID, s * 1.2, 0, 0).rotation.z = PI / 2;
  const t127 = textPlane(2.6, .9, 260, 90, (c, w, h) => { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h); txt(c, 'ANNO 1899', w / 2, h / 2, 54, '#b8b0a0'); }); t127.rotation.x = -PI / 2; t127.position.set(0, .2, 3.1); LID.add(t127);
  if (inner) { // atrezo: barca boca abajo, remos, cuerdas, farol
    const boat = G(g, -9, 0, -6); const bm = mat(0x2a5a8a, { roughness: .6 }); const hull = sphere(3, bm, boat, 0, .9, 0, 18, 10); hull.scale.set(.7, .4, 2); box(4, .3, 11, mat(0xf4f0e4), .1, boat, 0, 1.9, 0);
    for (let i = 0; i < 2; i++) { const o = G(g, 11 + i * 1.2, 0, -10); box(.3, 8, .3, mat(0x9a6a3a), .05, o, 0, 4, 0); box(.9, 2, .18, mat(0x9a6a3a), .05, o, 0, 7.6, 0); o.rotation.z = .12; }
    for (let i = 0; i < 3; i++) { const c_ = new THREE.Mesh(new THREE.TorusGeometry(1 - i * .18, .16, 6, 20), mat(0xc8a870, { roughness: 1 })); c_.rotation.x = PI / 2; c_.position.set(10, .2 + i * .3, 6); g.add(c_); }
    const lan = G(g, 8, 9, -12.4); box(.8, 1.4, .8, mat(0x1a1a1a, { metalness: .6 }), .1, lan, 0, 0, 0); box(.6, 1, .6, new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb050, emissiveIntensity: 2.2 }), .05, lan, 0, 0, 0); }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return { g, LID, hole, dark }; }

// ---------- Kirchturm: torre alta con campanario abierto y plataforma arriba ----------
export function kirchturm(parent, x, z, M, h = 78) { const g = G(parent, x, 0, z); const st = M.stone, st2 = mat(0x8e8a82, { roughness: .9 });
  box(16, h, 16, M.brick[1], 0, g, 0, h / 2, 0); for (let y = 10; y < h - 10; y += 14) for (const s of [[0, 8.1, 0], [8.1, 0, PI / 2], [0, -8.1, PI], [-8.1, 0, -PI / 2]]) { const wn = box(2.6, 6, .4, mat(0x1a2030, { roughness: .2 }), .3, g, s[0], y, s[1]); wn.rotation.y = s[2]; }
  for (const [px, pz, ry] of [[0, 8.2, 0], [8.2, 0, PI / 2], [-8.2, 0, -PI / 2], [0, -8.2, PI]]) { const c = G(g, px, h - 18, pz); c.rotation.y = ry; cyl(3.4, 3.4, .5, mat(0xf4f0e4, { roughness: .4 }), 32, c, 0, 0, 0).rotation.x = PI / 2; const r = new THREE.Mesh(new THREE.TorusGeometry(3.5, .3, 8, 32), mat(0xd9a531, { metalness: .9, roughness: .25 })); r.position.z = .2; c.add(r);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; box(.16, .5, .1, mat(0x1a1a1a), 0, c, Math.sin(a) * 2.8, Math.cos(a) * 2.8, .3).rotation.z = -a; } const hh = box(.22, 2, .12, mat(0x1a1a1a), 0, c, 0, 1, .4); const mm = box(.18, 2.7, .12, mat(0x1a1a1a), 0, c, .9, .9, .42); mm.rotation.z = -.9; }
  // campanario: 4 pilares, campana, plataforma con barandilla de piedra
  const top = G(g, 0, h, 0); box(17.6, 1, 17.6, st, .1, top, 0, .5, 0); box(17, .5, 17, mat(0xf8fbff, { roughness: .95 }), .2, top, 0, 1.2, 0);
  for (const [sx, sz] of [[-7.6, -7.6], [7.6, -7.6], [-7.6, 7.6], [7.6, 7.6]]) box(2.2, 2.2, 2.2, st2, .1, top, sx, 2.1, sz);
  for (const s of [-1, 1]) { box(15, 1.6, 1.2, st2, .1, top, 0, 1.8, s * 7.8); box(1.2, 1.6, 15, st2, .1, top, s * 7.8, 1.8, 0); }
  const frame = G(top, 0, 1, -3.4); for (const s of [-1, 1]) box(.6, 7, .6, mat(0x5a3a22), .05, frame, s * 2.6, 3.5, 0); box(6, .6, .8, mat(0x5a3a22), .05, frame, 0, 7, 0);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(.9, 2.2, 3.2, 24, 1, true), mat(0xb8862a, { metalness: .9, roughness: .3, side: THREE.DoubleSide })); bell.position.set(0, 5, 0); frame.add(bell); sphere(.9, mat(0xb8862a, { metalness: .9, roughness: .3 }), frame, 0, 6.5, 0, 14, 10).scale.y = .6; sphere(.4, mat(0x3a2a1a, { metalness: .7 }), frame, 0, 3.6, 0, 10, 8);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return { g, top, bell, H: h }; }

// ---------- el «cielo» de hielo: techo con nubes pintadas, la grieta del hombre gordo y el agujero del taladro ----------
export function himmelDecke(parent, y = 170, o = {}) { const g = G(parent, 0, y, 0); const t = skyCeilT(1); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 36);
  // agujero: alphaMap con un círculo transparente en (hx, hz)
  const S_ = 2400, hx = o.hx ?? -30, hz = o.hz ?? -110, R = o.R ?? 6;
  const aCv = document.createElement('canvas'); aCv.width = aCv.height = 2048; const aT = new THREE.CanvasTexture(aCv);
  const setHole = r => { const c = aCv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 2048, 2048); if (r > 0) { const px = (hx / S_ + .5) * 2048, py = (.5 - hz / S_) * 2048, pr = r / S_ * 2048; c.fillStyle = '#000'; c.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, rr = pr * (1 + Math.sin(i * 7.3) * .12); c.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } c.fill(); } aT.needsUpdate = true; };
  setHole(0);
  const m = new THREE.MeshStandardMaterial({ map: t, alphaMap: aT, alphaTest: .5, roughness: 1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: .42, emissiveMap: t, color: 0x9098a2 });
  const ceil = plane(S_, S_, m, g, 0, 0, 0, PI / 2); ceil.receiveShadow = false; ceil.userData.noAO = true;
  // grieta del hombre gordo (mismo dibujo que la de la plaza), cerca del agujero
  const cr = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: crackT(7, 'rgba(240,244,250,.95)', 'rgba(40,44,54,.8)'), transparent: true, depthWrite: false, side: THREE.DoubleSide })); cr.rotation.x = PI / 2; cr.position.set(o.cx ?? hx + 26, -.3, o.cz ?? hz - 4); cr.userData.noAO = true; g.add(cr);
  // arriba: cielo azul brillante (solo se ve por el agujero) y el borde de hielo del agujero
  const blue = plane(900, 900, new THREE.MeshBasicMaterial({ color: 0x4ab4ff, toneMapped: false }), g, hx, 140, hz, PI / 2); blue.userData.noAO = true;
  const above = plane(S_, S_, mat(0xf4f8ff, { roughness: .9, side: THREE.DoubleSide }), g, 0, 1.2, 0, PI / 2); above.material = above.material.clone(); above.material.alphaMap = aT; above.material.alphaTest = .5;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, .9, 8, 30), mat(0xe8f6ff, { roughness: .1 })); rim.rotation.x = PI / 2; rim.position.set(hx, .5, hz); rim.visible = false; g.add(rim);
  // rayos de luz que bajan por el agujero (cono aditivo)
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(R * .9, R * 3.2, y - 76, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: .0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  beam.position.set(hx, -(y - 76) / 2, hz); beam.userData.noAO = true; g.add(beam);
  // taladro de pesca en hielo (barrena espiral) que asoma por abajo
  const DR = G(g, hx, 0, hz); const steel = mat(0xc8ccd4, { metalness: .9, roughness: .25 }); cyl(.35, .35, 12, steel, 10, DR, 0, 4, 0); for (let i = 0; i < 14; i++) { const fl = box(2.4, .18, .9, steel, .05, DR, 0, -1 + i * .55, 0); fl.rotation.y = i * .6; fl.rotation.z = .25; } const tip = new THREE.Mesh(new THREE.ConeGeometry(.9, 1.6, 10), steel); tip.rotation.x = PI; tip.position.y = -1.8; DR.add(tip); DR.visible = false;
  return { g, ceil, cr, blue, above, rim, beam, DR, setHole, hx, hz, R, Y: y }; }

// ---------- habitación (con suelo de hielo opcional) ----------
export function zimmer(parent, X, Y, o = {}) { const g = G(parent, X, Y, 0); const w = o.w ?? 30, d = o.d ?? 22, h = o.h ?? 15;
  const wallT = canvasTex(64, 64, (c, W, H) => { c.fillStyle = o.wall ?? '#d8e6f4'; c.fillRect(0, 0, W, H); c.fillStyle = o.wall2 ?? '#c6d8ec'; for (let x = 0; x < W; x += 16) c.fillRect(x, 0, 5, H); }, true); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(5, 2);
  const wm = mat(0xffffff, { map: wallT, roughness: .9 }); box(w, h, .4, wm, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wm, 0, g, s * w / 2, h / 2, 0);
  box(w, .4, d, mat(o.ceilCol ?? 0xf4f0e8, { roughness: .95 }), 0, g, 0, h + .2, 0);
  const floor = o.ice ? plane(w, d, iceMat({ rep: 3, opacity: o.iceOp ?? .5, seed: o.seed ?? 4 }), g, 0, .02, 0) : box(w, .4, d, mat(0x9a6a42, { roughness: .7 }), 0, g, 0, -.2, 0);
  if (o.ice) { const ub = plane(w, d, iceMat({ rep: 3, side: THREE.BackSide, base: 'rgba(190,210,228,.3)', fk: .8, env: .2, cc: 0 }), g, 0, .0, 0); ub.userData.noAO = true; g.userData.under = ub; }
  if (o.ice) { const fr = mat(0x5a4a3a, { roughness: .7 }); for (const s of [-1, 1]) { box(w, .5, .8, fr, 0, g, 0, .1, s * d / 2); box(.8, .5, d, fr, 0, g, s * w / 2, .1, 0); } }
  // cama, mesilla, silla, escritorio, estantería, ventana con nieve, póster
  const bed = G(g, o.bedX ?? -8, 0, -4); const wood = mat(0x8a5a32, { roughness: .7 }); for (const sx of [-3.2, 3.2]) for (const sz of [-6, 6]) box(.6, 3, .6, wood, .05, bed, sx, 1.5, sz); box(7, .6, 13, wood, .05, bed, 0, 2.8, 0); box(7.2, 4.4, .6, wood, .1, bed, 0, 3.8, -6.5);
  box(6.6, 1, 12.4, mat(0xf4f4f4, { roughness: .9 }), .3, bed, 0, 3.6, 0); const duv = box(6.8, .8, 8.6, mat(o.duvet ?? 0x2a6ad8, { roughness: .9 }), .35, bed, 0, 4.2, 1.8); box(4.4, .9, 2.4, mat(0xffffff, { roughness: .9 }), .4, bed, 0, 4.4, -4.6);
  const chair = G(g, o.chairX ?? 9, 0, -6); for (const sx of [-1.2, 1.2]) for (const sz of [-1.2, 1.2]) box(.3, 3, .3, wood, .03, chair, sx, 1.5, sz); box(3, .4, 3, wood, .05, chair, 0, 3.1, 0); box(3, 3.6, .3, wood, .05, chair, 0, 4.9, -1.35);
  const desk = G(g, 9, 0, -9.4); box(8, .5, 3.4, wood, .05, desk, 0, 4.6, 0); for (const sx of [-3.6, 3.6]) box(.4, 4.4, 3, wood, .03, desk, sx, 2.3, 0); box(1, 1.4, 1, mat(0xffd23f), .1, desk, -2.5, 5.5, 0);
  const win_ = G(g, -1, 8.5, -d / 2 + .25); box(7, 6, .2, new THREE.MeshStandardMaterial({ color: 0xbfd8ee, emissive: 0xaecbe6, emissiveIntensity: o.night ? .15 : .9, roughness: .2 }), .02, win_, 0, 0, 0); box(7.6, .4, .5, mat(0xffffff), .05, win_, 0, 3.1, .1); box(7.6, .4, .5, mat(0xffffff), .05, win_, 0, -3.1, .1); box(.3, 6, .4, mat(0xffffff), 0, win_, 0, 0, .1); box(7, .9, .3, mat(0xfbfdff), .3, win_, 0, -2.7, .25);
  if (o.poster) { const p = textPlane(4, 5.4, 300, 400, o.poster); p.position.set(w / 2 - .25, 9, 2); p.rotation.y = -PI / 2; g.add(p); }
  const rug = o.ice ? null : plane(10, 7, mat(0xd84a4a, { roughness: 1 }), g, 0, .05, 3);
  g.traverse(m => { if (m.isMesh && m !== floor) { m.castShadow = true; m.receiveShadow = true; } }); return { g, floor, bed, duv, chair, desk, w, d, h }; }

// ---------- montón de nieve (escalable) y capa de nieve plana ----------
const snowM = () => mat(0xfbfdff, { roughness: .95 });
export function schneehaufen(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const m = snowM(); const r = RNG(17); for (let i = 0; i < 7; i++) { const b = sphere(1.2 + r() * .9, m, g, (r() - .5) * 2.6, .2, (r() - .5) * 2.2, 14, 10); b.scale.y = .55; } g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
export function schneeDecke(parent, w, d) { const t = canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#f6f9ff'; c.fillRect(0, 0, W, H); const r = RNG(3); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${200 + r() * 40 | 0},${215 + r() * 30 | 0},255,${r() * .35})`; c.beginPath(); c.arc(r() * W, r() * H, 2 + r() * 8, 0, 7); c.fill(); } }, true); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 10, d / 10);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, .5, d, 1, 1, 1), mat(0xffffff, { map: t, roughness: .95 })); m.position.y = .25; m.receiveShadow = true; m.castShadow = true; parent.add(m); return m; }

// ---------- atrezo ----------
export function schaufel(p) { const g = G(p); cyl(.12, .12, 5, mat(0x8a5a32, { roughness: .8 }), 8, g, 0, 2.5, 0); box(1.2, .25, .25, mat(0x1a1a1a), .05, g, 0, 5, 0); const b = box(2, .12, 2.4, mat(0xd8202a, { roughness: .4 }), .1, g, 0, -.1, .8); b.rotation.x = .35; return g; }
export function angel(p) { const g = G(p); const r = cyl(.06, .1, 9, mat(0x1a1a1a, { roughness: .3 }), 8, g, 0, 4.5, 0); const reel = cyl(.4, .4, .4, mat(0xd8202a, { metalness: .5 }), 12, g, .4, 1.6, 0); reel.rotation.z = PI / 2;
  const line = cyl(.015, .015, 6, new THREE.MeshBasicMaterial({ color: 0xffffff }), 4, g, 0, 6, 0); line.position.set(0, 6, 0); line.rotation.z = .2; return g; }
export function eisbohrer(p) { const g = G(p); const st = mat(0xc8ccd4, { metalness: .9, roughness: .25 }); cyl(.2, .2, 6, st, 8, g, 0, 3, 0); for (let i = 0; i < 6; i++) { const fl = box(1.2, .1, .5, st, .03, g, 0, .6 + i * .45, 0); fl.rotation.y = i * .7; fl.rotation.z = .25; } box(3, .3, .3, mat(0xd8202a), .1, g, 0, 6, 0); return g; }
export function decke(p, col = '#7a2a3a') { const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,230,180,.6)'; c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, i * 24 + 8); c.lineTo(w, i * 24 + 8); c.stroke(); c.beginPath(); c.moveTo(i * 24 + 8, 0); c.lineTo(i * 24 + 8, h); c.stroke(); } }, true);
  const g = G(p); const m = mat(0xffffff, { map: t, roughness: 1, side: THREE.DoubleSide }); const c_ = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.55, 2.4, 20, 1, true, -2.3, 4.6), m); c_.position.y = .2; c_.rotation.y = Math.PI; g.add(c_); const top = new THREE.Mesh(new THREE.TorusGeometry(1.1, .3, 8, 20), m); top.rotation.x = Math.PI / 2; top.position.y = 1.35; g.add(top); return g; }
export function entchen(p) { const g = G(p); const y = new THREE.MeshStandardMaterial({ color: 0xffd83a, emissive: 0xffc81a, emissiveIntensity: 1.6, roughness: .4 }); const b = sphere(.8, y, g, 0, .7, 0, 16, 12); b.scale.set(1, .8, 1.2); sphere(.5, y, g, 0, 1.5, .5, 14, 10); const bk = box(.5, .18, .4, mat(0xff8a1a, { emissive: 0xff6a00, emissiveIntensity: .8 }), .08, g, 0, 1.42, 1.0);
  for (const s of [-1, 1]) sphere(.08, mat(0x1a1a1a), g, s * .22, 1.65, .92, 6, 4); box(1.4, .2, 1.4, mat(0xf4f4f4), .1, g, 0, .05, 0); const L = new THREE.PointLight(0xffd070, 0, 22, 1.6); L.position.set(0, 1.4, .3); g.add(L); g.userData.L = L; return g; }
export function postkarte(p, blue = true, stamp = false) { const pl = textPlane(3.2, 2.1, 320, 210, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h * .7); if (blue) { g.addColorStop(0, '#2a8ae8'); g.addColorStop(1, '#a8dcff'); } else { g.addColorStop(0, '#8a929c'); g.addColorStop(1, '#c8ccd2'); } c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(70, 60, 24, 0, 7); c.arc(100, 52, 30, 0, 7); c.arc(130, 62, 22, 0, 7); c.fill(); c.fillStyle = '#ffe680'; c.beginPath(); c.arc(250, 48, 22, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) { c.fillStyle = ['#e8c090', '#f0e0c0', '#d8a878'][i % 3]; c.fillRect(20 + i * 48, 120, 40, 60); c.fillStyle = '#b8402a'; c.beginPath(); c.moveTo(16 + i * 48, 122); c.lineTo(40 + i * 48, 100); c.lineTo(64 + i * 48, 122); c.fill(); }
  c.fillStyle = '#e8f4ff'; c.fillRect(0, 180, w, 30); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
  if (stamp) { c.save(); c.translate(w / 2, h / 2); c.rotate(-.25); c.strokeStyle = '#d8202a'; c.lineWidth = 7; c.strokeRect(-130, -32, 260, 64); txt(c, 'DRUCKFEHLER', 0, 4, 44, '#d8202a'); c.restore(); } }); p.add(pl); return pl; }
export function badewanne(p) { const g = G(p); const wh = mat(0xfafafa, { roughness: .2 }); const t = sphere(3, wh, g, 0, 2.2, 0, 24, 14); t.scale.set(1.2, .7, 2.1); box(7.4, 1.6, 12.8, wh, .8, g, 0, 1, 0).visible = false;
  for (const sx of [-1.8, 1.8]) for (const sz of [-4.5, 4.5]) { const f = sphere(.4, mat(0xd8b040, { metalness: .9, roughness: .3 }), g, sx, .3, sz, 8, 6); }
  const foam = G(g, 0, 3.4, 0); for (let i = 0; i < 26; i++) { const r = RNG(i + 3); sphere(.6 + r() * .6, mat(0xffffff, { roughness: .9 }), foam, (r() - .5) * 5, r() * .6, (r() - .5) * 9, 10, 8); }
  const tap = G(g, 0, 4, -6.2); cyl(.2, .2, 1.6, mat(0xd8dce4, { metalness: .9, roughness: .2 }), 8, tap, 0, 0, 0); const sp_ = cyl(.16, .16, 1.4, mat(0xd8dce4, { metalness: .9 }), 8, tap, 0, .8, .6); sp_.rotation.x = PI / 2; return g; }
export function fussball(p) { const g = G(p); const b = sphere(.7, new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; for (let i = 0; i < 8; i++) { const x = (i * 37) % w, y = (i * 23) % h; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; c.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8); } c.fill(); } }), roughness: .4 }), g, 0, 0, 0, 18, 12); return g; }
export function tafel(p, draw) { const pl = textPlane(16, 7, 800, 350, draw); p.add(pl); return pl; }

// ---------- decorado de la plaza (arriba): mucho detalle sin tapar el centro ----------
// casetas de pesca en hielo con chimenea humeante, alquiler de patines, puesto de castañas con brasero, trineos, muñeco de nieve, bancos, cajas, bidones con fuego, bicis
const woodT = (a = '#7a4a2a', b = '#5e361c') => { const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? a : b; c.fillRect(0, i * 16, w, 15); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, i * 16 + 15, w, 1); } }, true); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export function huette(p, x, z, ry, col = '#8a3a2a', name = '', o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const wd = mat(0xffffff, { map: woodT(col, '#4a2a1a'), roughness: .85 }), sn = mat(0xfbfdff, { roughness: .95 });
  const w = o.w ?? 7, d = o.d ?? 6, h = o.h ?? 6; box(w, h, d, wd, .1, g, 0, h / 2, 0); for (const s of [-1, 1]) { const r = box(w / 2 + 1.2, .3, d + 1.2, mat(0x3a2a22), .05, g, s * w / 4.3, h + 1.1, 0); r.rotation.z = -s * .55; const r2 = box(w / 2 + 1.1, .35, d + 1.1, sn, .15, g, s * w / 4.3, h + 1.38, 0); r2.rotation.z = -s * .55; }
  for (const s of [-1, 1]) { const tri = new THREE.Mesh(new THREE.CylinderGeometry(0, w / 2 + .3, 2.2, 3, 1), wd); tri.rotation.set(Math.PI / 2, 0, 0); tri.scale.set(1, 1, .01); }
  box(1.8, 3.6, .2, mat(0x3a2210), .05, g, w * .2, 1.8, d / 2 + .05); box(1.4, 1.4, .2, new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb050, emissiveIntensity: 1.4 }), .05, g, -w * .22, 3.6, d / 2 + .05);
  const ch = box(.8, 2.4, .8, mat(0x5a5a5e, { metalness: .4 }), .05, g, -w * .3, h + 2, -d * .2);
  if (name) { const s = textPlane(w * .9, 1.2, 640, 110, (c, W, H) => { c.fillStyle = '#f4ead0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#3a2210'; c.lineWidth = 6; c.strokeRect(4, 4, W - 8, H - 8); txt(c, name, W / 2, H / 2 + 3, 70, '#3a2210'); }); s.position.set(0, h + .05, d / 2 + .12); g.add(s); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; }
export function brasero(p, x, z) { const g = G(p, x, 0, z); cyl(1, .9, 2.4, mat(0x3a3a3e, { metalness: .6, roughness: .5 }), 14, g, 0, 1.2, 0); const f = sphere(.8, new THREE.MeshStandardMaterial({ color: 0xff8a2a, emissive: 0xff6a10, emissiveIntensity: 2.4 }), g, 0, 2.6, 0, 10, 8); f.scale.y = .7;
  const L = new THREE.PointLight(0xff9a4a, 90, 30, 1.6); L.position.y = 4; g.add(L); g.userData.L = L; for (let i = 0; i < 3; i++) { const lg = box(.3, .3, 1.8, mat(0x4a2a1a), .05, g, 0, 2.4, 0); lg.rotation.y = i; } return g; }
export function bank(p, x, z, ry) { const g = G(p, x, 0, z); g.rotation.y = ry; const wd = mat(0x6a4a2a, { roughness: .7 }), ir = mat(0x1a1a1e, { metalness: .6 }); for (let i = 0; i < 3; i++) box(6, .25, .5, wd, .05, g, 0, 2.2, -.5 + i * .55); for (let i = 0; i < 3; i++) box(6, .5, .2, wd, .05, g, 0, 3 + i * .6, -.9); for (const s of [-2.6, 2.6]) { box(.25, 2.2, 1.6, ir, .05, g, s, 1.1, -.2); box(.25, 2.2, .25, ir, 0, g, s, 3.4, -.95); } box(5.6, .3, .2, sn_(), .1, g, 0, 2.45, 0); return g; }
const sn_ = () => mat(0xfbfdff, { roughness: .95 });
export function schneemannE(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const s = sn_(); sphere(2, s, g, 0, 1.8, 0, 18, 12); sphere(1.4, s, g, 0, 4.6, 0, 16, 12); sphere(1, s, g, 0, 6.6, 0, 14, 10); const n = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.2, 8), mat(0xff7a1a)); n.rotation.x = Math.PI / 2; n.position.set(0, 6.6, 1.4); g.add(n);
  for (const sx of [-.35, .35]) sphere(.12, mat(0x111111), g, sx, 6.95, .9, 6, 4); for (let i = 0; i < 3; i++) sphere(.14, mat(0x111111), g, 0, 4.2 + i * .45, 1.38 - i * .06, 6, 4); cyl(.7, .7, .2, mat(0x1a1a1a), 14, g, 0, 7.5, 0); cyl(.5, .5, 1.1, mat(0x1a1a1a), 14, g, 0, 8.1, 0);
  for (const s of [-1, 1]) { const a = cyl(.06, .08, 3, mat(0x5a3a22), 5, g, s * 2.2, 4.8, 0); a.rotation.z = s * 1.0; } const sc = new THREE.Mesh(new THREE.TorusGeometry(1.05, .3, 8, 16), mat(0xd8202a, { roughness: 1 })); sc.rotation.x = Math.PI / 2; sc.position.y = 5.7; g.add(sc); return g; }
export function bidon(p, x, z) { const g = G(p, x, 0, z); cyl(.9, .9, 2.6, mat([0x2a5a8a, 0x8a2a2a, 0x3a6a3a][Math.abs(x | 0) % 3], { metalness: .5, roughness: .5 }), 14, g, 0, 1.3, 0); for (const y of [.5, 2.1]) cyl(.93, .93, .14, mat(0x1a1a1a, { metalness: .6 }), 14, g, 0, y, 0); sphere(.9, sn_(), g, 0, 2.6, 0, 12, 6).scale.y = .25; return g; }
export function laternePost(p, x, z, col = 0xffd890, k = 1.6) { const g = G(p, x, 0, z); const ir = mat(0x1a1c22, { metalness: .6, roughness: .4 }); cyl(.2, .3, 11, ir, 10, g, 0, 5.5, 0); box(1.3, 1.6, 1.3, ir, .1, g, 0, 11.4, 0); box(1, 1.2, 1, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k }), .05, g, 0, 11.4, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(1.1, .8, 4), ir); c.rotation.y = Math.PI / 4; c.position.y = 12.6; g.add(c); sphere(.6, sn_(), g, 0, 13, 0, 8, 6).scale.y = .4; return g; }
export function platzDeko(g, lower = false) { const D = new THREE.Group(); g.add(D);
  // casetas de pesca a los lados del Rathaus y en las esquinas; alquiler de patines y castañas
  huette(D, -46, -56, .4, lower ? '#4a5868' : '#8a3a2a', lower ? '' : 'SCHLITTSCHUHE'); huette(D, 46, -56, -.4, lower ? '#4a5868' : '#2a5a8a', lower ? '' : 'HEISSE MARONEN');
  huette(D, -50, 44, PI * .85, lower ? '#4a5868' : '#5a7a3a', '', { w: 5, d: 5, h: 5 }); huette(D, 50, 46, -PI * .85, lower ? '#4a5868' : '#8a6a2a', '', { w: 5, d: 5, h: 5 });
  if (!lower) { const b1 = brasero(D, 38, -46), b2 = brasero(D, -38, -46); D.userData.fires = [b1, b2]; schneemannE(D, -26, -44, .4); }
  for (const [x, z, r] of [[-40, 6, PI / 2], [40, -4, -PI / 2], [-30, 44, PI], [30, 44, PI]]) bank(D, x, z, r);
  for (const [x, z] of [[-52, -30], [52, -28], [-54, 24], [54, 30], [44, -60], [-44, -62]]) bidon(D, x, z);
  for (const [x, z] of [[-30, -60], [30, -60], [-56, -6], [56, -10], [-56, 40], [56, 40]]) laternePost(D, x, z, lower ? 0x9ad8ff : 0xffd890, lower ? 2.2 : 1.6);
  D.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return D; }
