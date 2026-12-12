// GOLDBERG — mundo propio: «Frittenhausen», pueblo de entramado al pie de un BERG gigante hecho de miles de Papa Fritas.
// Pueblo (X = 0): calle «Frittenstraße» a lo largo de z (x ∈ [-20, 20]) de z = 130 a z = -170; casas a x = ±30. Plaza y arco de entrada en z ≈ -190.
// El Berg: cono en (0, 0, BZ) radio BR, alto BH, cubierto con textura de montón de patatas + patatas 3D instanciadas.
// Café con terraza (izq., z ≈ 30), tienda de sal «SALZ» (der., z ≈ -40), parada de autobús (der., z ≈ 70).
// Ladera (X = 4000): terraza de patatas donde subo (suelo plano y = 0, la montaña sube hacia -z).
// Gipfel (X = 7000): cumbre redonda; la Papa Frita dorada en (0, CY, 0); abajo, a lo lejos, el pueblo en miniatura.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, tree, bench } from './props.js';
import { FONT } from './sets.js';
import { giebelHaus } from './xwelt.js';
import { shade, glowM, laterne, mountains } from './nsets.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
export const BZ = -470, BR = 270, BH = 300;   // el Berg

// ---------- textura de montón de patatas (para la piel del cono y de lejos) ----------
export const heapT = (() => { let T = null; return () => T ??= canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#8a5a26'; c.fillRect(0, 0, w, h); const r = RNG(31);
  for (let i = 0; i < 520; i++) { const x = r() * w, y = r() * h, rx = 14 + r() * 12, ry = rx * (.7 + r() * .2), a = r() * PI, l = 34 + r() * 20;
    for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const g = c.createRadialGradient(x + dx - rx * .3, y + dy - ry * .4, 1, x + dx, y + dy, rx * 1.1); g.addColorStop(0, `hsl(38,72%,${l + 18}%)`); g.addColorStop(.7, `hsl(33,62%,${l}%)`); g.addColorStop(1, `hsl(28,55%,${l - 18}%)`);
      c.fillStyle = g; c.beginPath(); c.ellipse(x + dx, y + dy, rx, ry, a, 0, 7); c.fill();
      if (r() < .55) { c.fillStyle = '#fff'; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + dx + s * rx * .32, y + dy - ry * .1, 2.6, 0, 7); c.fill(); } c.fillStyle = '#2a1406'; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + dx + s * rx * .32, y + dy - ry * .05, 1.4, 0, 7); c.fill(); } } } }
  }, true); })();
const potSkin = (() => { let T = null; return () => T ??= canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#e2ae62'; c.fillRect(0, 0, w, h); const r = RNG(5); for (let i = 0; i < 140; i++) { c.fillStyle = r() > .5 ? 'rgba(150,95,40,.45)' : 'rgba(255,230,170,.35)'; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); c.fill(); } }, true); })();
const faceT = (() => { let T = null; return () => T ??= canvasTex(128, 64, (c, w, h) => { c.clearRect(0, 0, w, h); for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(w / 2 + s * 26, 26, 15, 18, 0, 0, 7); c.fill(); c.fillStyle = '#3a1c08'; c.beginPath(); c.arc(w / 2 + s * 24, 30, 9, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2 + s * 21, 26, 3, 0, 7); c.fill(); }
  c.strokeStyle = '#5a1808'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(w / 2, 40, 13, .3, PI - .3); c.stroke(); c.fillStyle = 'rgba(255,120,140,.5)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(w / 2 + s * 46, 46, 9, 5, 0, 0, 7); c.fill(); } }); })();

// ---------- patatas 3D instanciadas (montones): cuerpo + cara + brotes ----------
// list: [[x, y, z, ry, s], ...] en coordenadas locales del grupo; anim por fotograma con upd(T, mode)
export function potHeap(parent, list, seed = 1) { const g = G(parent); const n = list.length; const r = RNG(seed);
  const body = new THREE.InstancedMesh(new THREE.SphereGeometry(1.5, 12, 9), new THREE.MeshStandardMaterial({ color: 0xffffff, map: potSkin(), roughness: .72 }), n);
  const face = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.0, 1.0), new THREE.MeshStandardMaterial({ map: faceT(), transparent: true, alphaTest: .4, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }), n);
  const spr = new THREE.InstancedMesh(new THREE.ConeGeometry(.16, .55, 5), new THREE.MeshStandardMaterial({ color: 0x8ad04a, roughness: .6 }), n);
  const col = new THREE.Color(); const P = list.map((q, i) => ({ q, ph: r() * 6.283, tone: .82 + r() * .3 }));
  P.forEach((p, i) => { col.setRGB(p.tone, p.tone * (.92 + r() * .08), p.tone * (.85 + r() * .1)); body.setColorAt(i, col); });
  for (const m of [body, face, spr]) { m.castShadow = m !== face; m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
  const o = new THREE.Object3D(), l = new THREE.Object3D(), M4 = new THREE.Matrix4();
  g.userData.upd = (T = 0, mode = 'bob') => { P.forEach((p, i) => { const [x, y, z, ry, s] = p.q; const ph = p.ph + T * (mode === 'dance' ? 6.6 : 2.2); const by = mode === 'still' ? 0 : Math.abs(Math.sin(ph)) * (mode === 'dance' ? .55 : .12) * s; const rz = mode === 'dance' ? Math.sin(ph) * .2 : Math.sin(ph * .5) * .04;
      o.position.set(x, y + by, z); o.rotation.set(0, ry, rz); o.scale.setScalar(s); o.updateMatrix();
      l.position.set(0, 1.55, 0); l.rotation.set(0, 0, 0); l.scale.set(1, 1.15, .9); l.updateMatrix(); body.setMatrixAt(i, M4.multiplyMatrices(o.matrix, l.matrix));
      l.position.set(0, 1.9, 1.37); l.scale.set(1, 1, 1); l.updateMatrix(); face.setMatrixAt(i, M4.multiplyMatrices(o.matrix, l.matrix));
      l.position.set(0, 3.25, 0); l.rotation.set(0, 0, Math.sin(ph) * .2); l.updateMatrix(); spr.setMatrixAt(i, M4.multiplyMatrices(o.matrix, l.matrix)); });
    body.instanceMatrix.needsUpdate = face.instanceMatrix.needsUpdate = spr.instanceMatrix.needsUpdate = true; };
  g.userData.upd(0); return g; }

// ---------- carteles ----------
export function schild(text, w, h, bg = '#1d2238', fg = '#ffffff', border = '#ffd23f', fs = .62) { return textPlane(w, h, Math.round(w * 60), Math.round(h * 60), (c, W, H) => { c.fillStyle = bg; c.beginPath(); c.roundRect(4, 4, W - 8, H - 8, H * .2); c.fill(); c.lineWidth = H * .08; c.strokeStyle = border; c.stroke();
  c.fillStyle = fg; let f = H * fs; c.font = `700 ${f}px ${FONT}`; while (c.measureText(text).width > W * .88) { f *= .92; c.font = `700 ${f}px ${FONT}`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + f * .04); }); }

// ---------- el Berg: cono con piel de montón + patatas 3D en la cara delantera ----------
function berg(par) { const g = G(par, 0, 0, BZ);
  const geo = new THREE.ConeGeometry(BR, BH, 96, 24, true); const pos = geo.attributes.position, r = RNG(8);
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y > BH / 2 - 2) continue; const k = 1 + (Math.sin(pos.getX(i) * .08) * Math.cos(pos.getZ(i) * .07) + (r() - .5)) * .03; pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); }
  geo.computeVertexNormals(); const skin = mat(0xffffff, { map: rep(heapT(), 26, 12), roughness: .85 }); const cone = new THREE.Mesh(geo, skin); cone.position.y = BH / 2; cone.receiveShadow = true; cone.castShadow = true; g.add(cone);
  // patatas 3D sobre la superficie (solo el lado que mira al pueblo, +z) para dar relieve
  const L = []; const r2 = RNG(9);
  for (let i = 0; i < 3400; i++) { const hk = Math.pow(r2(), .8), a = (r2() - .5) * 2.6, rr = BR * (1 - hk) - 1.2, y = BH * hk; L.push([Math.sin(a) * rr, y - 1.4, Math.cos(a) * rr, a + (r2() - .5) * .8, 1.6 + r2() * 1.2]); }
  const HP = potHeap(g, L, 4);
  // cima brillante (destello dorado)
  const tip = G(g, 0, BH + 2, 0); const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: 0xffe070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.setScalar(40); tip.add(glow);
  return { g, HP, glow, cone }; }
export const glowT = (() => { let T = null; return () => T ??= canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(.25, 'rgba(255,220,90,.7)'); g.addColorStop(1, 'rgba(255,200,40,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }); })();
// rayos de luz (estrella de 8 puntas) para el brillo de la dorada
export const raysT = (() => { let T = null; return () => T ??= canvasTex(256, 256, (c, w, h) => { c.translate(w / 2, h / 2); for (let i = 0; i < 12; i++) { c.rotate(PI / 6); const g = c.createLinearGradient(0, 0, w / 2, 0); g.addColorStop(0, 'rgba(255,250,200,.95)'); g.addColorStop(1, 'rgba(255,210,60,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -(i % 2 ? 5 : 9)); c.lineTo(w / 2, 0); c.lineTo(0, i % 2 ? 5 : 9); c.fill(); } }); })();

// ---------- autobús amarillo (frente a +z) ----------
export function bus(par) { const g = G(par); const y = mat(0xf2c21a, { roughness: .35, metalness: .2 }), dk = mat(0x1a1d24, { roughness: .3 }), gl = new THREE.MeshPhysicalMaterial({ color: 0x9cc8e8, roughness: .05, transparent: true, opacity: .35, clearcoat: 1 });
  box(9, 1.6, 30, dk, .3, g, 0, 1.6, 0); box(9.2, 5, 30, y, .5, g, 0, 4.7, 0); box(9.2, 3.2, 30.2, gl, .2, g, 0, 8.6, 0); box(9.2, .9, 30, y, .3, g, 0, 10.6, 0);
  for (const z of [-11, -3.6, 3.8, 11.2]) for (const s of [-1, 1]) box(.3, 3.3, .5, y, 0, g, s * 4.6, 8.6, z);
  box(8.6, 3.6, .3, gl, .1, g, 0, 8.2, 15.1); box(9.4, .4, .4, mat(0xdddddd, { metalness: .8 }), .1, g, 0, 2.2, 15.2);
  for (const s of [-1, 1]) sphere(.5, glowM(0xfff4d0, 1.2), g, s * 3.4, 3.2, 15.2, 10, 8);
  const lt = schild('LINIE 7 · ZUM BERG', 7.6, 1.2, '#1a1a1a', '#ffb81a', '#1a1a1a'); lt.position.set(0, 10.6, 15.2); g.add(lt);
  for (const z of [-9, 9]) for (const s of [-1, 1]) { const w = cyl(1.6, 1.6, 1.2, mat(0x1a1a1a, { roughness: .8 }), 18, g, s * 4.4, 1.6, z); w.rotation.z = PI / 2; const h = cyl(.8, .8, 1.3, mat(0xc8c8c8, { metalness: .8 }), 12, g, s * 4.45, 1.6, z); h.rotation.z = PI / 2; }
  // asientos dentro
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { box(2.6, .5, 2.2, mat(0x2a5ad8, { roughness: .7 }), .1, g, s * 2.6, 4.8, -10 + i * 4); box(2.6, 2.4, .4, mat(0x2a5ad8, { roughness: .7 }), .1, g, s * 2.6, 6.1, -11 + i * 4); }
  return g; }

// ---------- mesa de café con sombrilla ----------
export function cafeTisch(par, x, z, col) { const g = G(par, x, 0, z); cyl(1.8, 1.8, .2, mat(0xf4f4f0, { roughness: .4 }), 20, g, 0, 3.0, 0); cyl(.15, .15, 3, mat(0x3a3a3a, { metalness: .6 }), 8, g, 0, 1.5, 0); cyl(.9, .9, .1, mat(0x3a3a3a, { metalness: .6 }), 12, g, 0, .05, 0);
  cyl(.1, .1, 9, mat(0xeeeeee), 6, g, 0, 4.5, 0); const u = new THREE.Mesh(new THREE.ConeGeometry(5, 1.8, 10, 1, true), mat(col, { roughness: .8, side: THREE.DoubleSide })); u.position.y = 9; g.add(u);
  return g; }
// taza de cacao con espuma (y vapor opcional desde main)
export function tasse(par, s = 1) { const g = G(par); g.scale.setScalar(s); cyl(.5, .42, .9, mat(0xf8f6f0, { roughness: .3 }), 16, g, 0, .45, 0); cyl(.44, .44, .05, mat(0x6a3a1a, { roughness: .4 }), 16, g, 0, .84, 0); sphere(.2, mat(0xfff8f0, { roughness: .9 }), g, .1, .9, 0, 8, 6);
  const h = new THREE.Mesh(new THREE.TorusGeometry(.25, .07, 6, 12, PI), mat(0xf8f6f0)); h.position.set(.52, .5, 0); h.rotation.z = -PI / 2; g.add(h); return g; }

// ---------- jardinera de ventana (de noche duermen patatas pequeñas dentro) ----------
export function fensterKasten(par) { const g = G(par); const wall = mat(0x6a5a78, { roughness: .9 }); box(16, 14, 1, wall, 0, g, 0, 7, -1);
  box(7, 8.4, .5, mat(0xf8f6f0, { roughness: .5 }), .1, g, 0, 8.4, -.4); box(6.2, 7.6, .3, glowM(0x2a3a7a, .6), 0, g, 0, 8.4, -.3); box(.3, 7.6, .4, mat(0xf8f6f0), 0, g, 0, 8.4, -.1); box(6.2, .3, .4, mat(0xf8f6f0), 0, g, 0, 9.4, -.1);
  for (const s of [-1, 1]) box(2.8, 8.2, .3, mat(0x2a6a4a, { roughness: .6 }), .05, g, s * 5.1, 8.4, -.3);
  box(8.4, 1.8, 2.6, mat(0x8a4a22, { roughness: .8 }), .15, g, 0, 3.6, .9); box(7.8, .3, 2.0, mat(0x4a2a12, { roughness: 1 }), 0, g, 0, 4.45, .9);
  for (let i = 0; i < 9; i++) { const x = -3.6 + i * .9; const st = cyl(.06, .06, 1.2, mat(0x3a8a3a), 4, g, x, 5, .2 + (i % 2) * 1.4); sphere(.3, mat([0xe8202a, 0xff6aa0, 0xffd23f][i % 3], { roughness: .7 }), g, x, 5.6, .2 + (i % 2) * 1.4, 8, 6); }
  box(9.4, .4, 3, mat(0xe8e0d0), .05, g, 0, 2.6, .9); return g; }

// ---------- saco de sal gigante (tan alto como yo) ----------
export function salzSack(par, s = 1) { const g = G(par); g.scale.setScalar(s); const sk = mat(0xf4efe4, { map: rep(noiseTex('#f4efe4', ['#e8e0cc', '#fbf8f0', '#ddd4c0'], 900, 2, 1), 1, 1), roughness: .95 });
  const b = sphere(1.6, sk, g, 0, 1.9, 0, 18, 14); b.scale.set(1, 1.35, .82); const n = cyl(.55, 1.0, 1.1, sk, 14, g, 0, 4.0, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(.6, .12, 6, 16), mat(0xc8382a)); t.rotation.x = PI / 2; t.position.y = 3.9; g.add(t);
  for (let i = 0; i < 6; i++) { const e = cyl(.12, .3, .6, sk, 6, g, Math.cos(i) * .4, 4.7, Math.sin(i) * .4); e.rotation.z = Math.cos(i) * .5; }
  const lb = schild('SALZ', 2.4, 1.2, '#ffffff', '#1a5ad8', '#1a5ad8', .7); lb.position.set(0, 2.1, 1.33); g.add(lb); return g; }
// botella de ketchup Heinz (cristal, tapón blanco, etiqueta en forma de piedra angular)
export function ketchup(par, s = 1) { const g = G(par); g.scale.setScalar(s); const red = new THREE.MeshPhysicalMaterial({ color: 0xb4120e, roughness: .15, clearcoat: 1, transmission: 0, metalness: 0 });
  const pts = [[0, 0], [.95, 0], [1.0, .2], [1.0, 2.6], [.85, 3.3], [.45, 4.2], [.38, 4.9], [0, 4.9]].map(([x, y]) => new THREE.Vector2(x, y)); const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), red); b.castShadow = true; g.add(b);
  cyl(.42, .42, .55, mat(0xf8f8f8, { roughness: .4 }), 18, g, 0, 5.15, 0);
  const lb = textPlane(1.7, 1.5, 170, 150, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(w * .1, h * .08); c.lineTo(w * .9, h * .08); c.lineTo(w * .98, h * .5); c.lineTo(w * .5, h * .98); c.lineTo(w * .02, h * .5); c.closePath(); c.fill(); c.strokeStyle = '#1a6a2a'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#1a1a1a'; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; c.fillText('KETCHUP', w / 2, h * .42); c.fillStyle = '#c8121a'; c.font = `700 24px ${FONT}`; c.fillText('TOMATE', w / 2, h * .62); });
  lb.position.set(0, 1.9, 1.02); g.add(lb); return g; }
// saco de dinero con «$»
export function geldSack(par, s = 1) { const g = G(par); g.scale.setScalar(s); const m = mat(0xc8a060, { roughness: .9 }); const b = sphere(1.3, m, g, 0, 1.3, 0, 16, 12); b.scale.set(1, 1.05, .9); cyl(.35, .6, .7, m, 10, g, 0, 2.6, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 6, 14), mat(0xd8b040, { metalness: .8, roughness: .3 })); t.rotation.x = PI / 2; t.position.y = 2.45; g.add(t);
  const lb = textPlane(1.2, 1.2, 80, 80, (c, w, h) => { c.fillStyle = '#1a6a2a'; c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', w / 2, h / 2 + 3); }); lb.position.set(0, 1.3, 1.18); g.add(lb); return g; }

// ================= el pueblo =================
export function frittenhausen(scene, M) { const g = G(scene);
  plane(3000, 3000, mat(0xffffff, { roughness: 1, map: rep(grassT(), 200, 200) }), g, 0, -.05, 0);
  plane(40, 330, M.cobble, g, 0, .02, -20); for (const s of [-1, 1]) plane(6, 330, M.pavers, g, s * 23, .05, -20);
  for (const s of [-1, 1]) box(.5, .5, 330, M.stone, .05, g, s * 20.2, .2, -20);
  // casas a ambos lados (fachadas a la calle)
  const H = []; let ci = 0;
  for (const [x0, ry] of [[-34, PI / 2], [34, -PI / 2]]) { for (let z = 130; z > -165;) { const wid = 13 + (ci * 7) % 6; H.push(giebelHaus(g, x0, z - wid / 2, wid, 2 + (ci % 3 === 0 ? 1 : 0), ci % 2 ? 'curve' : 'step', ci + 1, ry, M)); z -= wid + .3; ci++; } }
  // pueblo de fondo (tejados alrededor) para que nunca se vea vacío
  for (let q = 0; q < 34; q++) { const a = q / 34 * 6.283, rr = 110 + (q % 3) * 26; const x = Math.sin(a) * rr, z = Math.cos(a) * rr * 1.3 - 20; if (z < -200) continue; H.push(giebelHaus(g, x, z, 15, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + PI, M)); }
  // café «Café Knolle» con terraza (izq.)
  const CAFE = G(g, -14, 0, 30); { const sg = schild('CAFÉ KNOLLE', 11, 1.8, '#5a2a12', '#ffe8c0', '#e8a040'); sg.position.set(-6.8, 10, 0); sg.rotation.y = PI / 2; CAFE.add(sg);
    CAFE.userData.T = [[0, -6], [0, 6], [6, 0]].map(([x, z], i) => cafeTisch(CAFE, x, z, [0xd82a2a, 0x2a8a4a, 0xf2a43c][i])); }
  // tienda de sal (der.)
  const SALZ = G(g, 14, 0, -40); { const sg = schild('SALZ & GEWÜRZE', 12, 1.8, '#1a5ad8', '#ffffff', '#ffffff'); sg.position.set(6.8, 10, 0); sg.rotation.y = -PI / 2; SALZ.add(sg);
    for (let i = 0; i < 6; i++) { const sk = salzSack(SALZ, .55 + (i % 3) * .08); sk.position.set(3 + (i % 2) * 2.4, 0, -6 + i * 2.2); } }
  // parada de autobús (der.)
  const HALT = G(g, 16, 0, 72); { cyl(.15, .15, 7, mat(0x3a3a3a, { metalness: .6 }), 8, HALT, 0, 3.5, 0); const hs = textPlane(2, 2, 100, 100, (c, w, h) => { c.fillStyle = '#ffd200'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill(); c.strokeStyle = '#1a8a3a'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#1a8a3a'; c.font = `700 60px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', w / 2, h / 2 + 3); }); hs.position.set(0, 7.2, 0); HALT.add(hs);
    box(8, .3, 3, mat(0x3a3a3a, { metalness: .5 }), .05, HALT, 0, 6, -1.5); box(8, 4.5, .2, new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: .05, transparent: true, opacity: .3 }), 0, HALT, 0, 3.6, -3); bench(HALT, 0, -2, 0); }
  // farolas, árboles en maceta, bancos y banderines amarillos (la «fiesta de la patata» de siempre)
  for (let z = 110; z > -160; z -= 34) for (const s of [-1, 1]) laterne(g, s * 18.5, z + (s > 0 ? 12 : 0));
  for (const [x, z] of [[-17, 90], [17, 10], [-17, -60], [17, -110], [-17, -130]]) { const t = G(g, x, 0, z); cyl(1.8, 2, 1.4, mat(0x8a8a90, { roughness: .8 }), 12, t, 0, .7, 0); tree(t, 0, 0, .8); }
  for (const z of [100, 60, 0, -60, -120]) { const bt = bunting(g, [-22, 15, z], [22, 15, z + 4], 18); }
  // plaza y arco de entrada al Berg
  const plaza = plane(120, 60, M.cobble, g, 0, .03, -195);
  const TOR = G(g, 0, 0, -205); { const st = mat(0x8a6a4a, { roughness: .8 }); for (const s of [-1, 1]) box(3, 18, 3, st, .3, TOR, s * 14, 9, 0); box(34, 3, 3.4, st, .3, TOR, 0, 18.5, 0);
    const sg = schild('PAPA-FRITA-BERG', 28, 4.2, '#2a1406', '#ffd23f', '#ffd23f', .66); sg.position.set(0, 18.5, 1.8); TOR.add(sg); }
  const B = berg(g);
  mountains(g, 0, -300, 1100, 5);
  return { g: shade(g), H, CAFE, SALZ, HALT, TOR, B }; }
export function bunting(par, a, b, n, sag = 2) { const g = G(par); const p = k => new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * PI) * sag, a[2] + (b[2] - a[2]) * k);
  const cur = new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => p(i / 15))); g.add(new THREE.Mesh(new THREE.TubeGeometry(cur, 30, .06, 5), mat(0xf4f0e8)));
  const sh = new THREE.Shape(); sh.moveTo(-.8, 0); sh.lineTo(.8, 0); sh.lineTo(0, -1.9); sh.closePath(); const geo = new THREE.ShapeGeometry(sh);
  for (let i = 0; i < n; i++) { const q = p((i + .5) / n); const f = new THREE.Mesh(geo, mat([0xffd23f, 0xd8282a, 0xf6f0e0][i % 3], { roughness: .7, side: THREE.DoubleSide })); f.position.copy(q); f.lookAt(q.x + (b[2] - a[2]), q.y, q.z - (b[0] - a[0])); g.add(f); }
  return g; }

// ================= la ladera (terraza de patatas) =================
// suelo plano y = 0 de montón de patatas con un sendero (x ≈ 0) que sube hacia -z; detrás, la pared del Berg; delante, el vacío y el pueblo abajo.
export function ladera(scene, X) { const g = G(scene, X);
  const ground = plane(400, 400, mat(0xffffff, { map: rep(heapT(), 30, 30), roughness: .9 }), g, 0, 0, 0);
  const path = plane(6, 400, mat(0xffffff, { map: rep(noiseTex('#a8824e', ['#8a683a', '#c09a62', '#9a7444'], 1600, 2, 1), 1, 40), roughness: 1 }), g, 0, .04, 0);
  const L = []; const r = RNG(12);
  for (let i = 0; i < 2600; i++) { const x = (r() - .5) * 150, z = 60 - r() * 190; if (Math.abs(x) < 4.5) continue; L.push([x, -.6 + r() * .4, z, (r() - .5) * 1.4, 1.05 + r() * .5]); }
  const HP = potHeap(g, L, 6);
  // la pared del Berg subiendo detrás (cono enorme cuyo borde pasa por z = -130)
  const w = new THREE.Mesh(new THREE.ConeGeometry(420, 520, 80, 1, true), mat(0xffffff, { map: rep(heapT(), 40, 16), roughness: .88 })); w.position.set(0, 260 - 140, -130 - 420 * .55); g.add(w);
  const L2 = []; for (let i = 0; i < 1500; i++) { const hk = r() * .32, a = (r() - .5) * .9; const rr = 420 * (1 - (hk + .27)) , y = 520 * (hk + .27) - 140; L2.push([Math.sin(a) * rr, y - 1.2, -130 - 420 * .55 + Math.cos(a) * rr, a, 1.6 + r()]); }
  const HP2 = potHeap(g, L2, 7);
  // abajo, a lo lejos, el pueblo en miniatura
  const low = G(g, 0, -260, 380); plane(3000, 3000, mat(0xffffff, { map: rep(grassT(), 120, 120), roughness: 1 }), low, 0, 0, 0); miniTown(low, 0, 0, 1.6);
  return { g: shade(g), HP, HP2 }; }

// ================= la cumbre =================
export const CY = 0;
export function gipfel(scene, X) { const g = G(scene, X);
  // cúpula de patatas: suelo casi plano arriba, cae a los lados
  const dome = new THREE.Mesh(new THREE.SphereGeometry(160, 64, 32, 0, 6.283, 0, .55), mat(0xffffff, { map: rep(heapT(), 30, 10), roughness: .88 })); dome.position.y = -160 + .2; dome.receiveShadow = true; g.add(dome);
  const ground = new THREE.Mesh(new THREE.ConeGeometry(700, 900, 64, 1, true), mat(0xffffff, { map: rep(heapT(), 60, 20), roughness: .9 })); ground.position.y = -40 - 450 + 30; g.add(ground);
  const L = []; const r = RNG(21);
  for (let i = 0; i < 2600; i++) { const a = r() * 6.283, d = 5 + Math.pow(r(), .7) * 70; if (d < 26 && a > .15 && a < 2.45) continue; if (Math.hypot(Math.cos(a) * d - 14, Math.sin(a) * d + 30) < 5.5) continue; const y = -160 + Math.sqrt(Math.max(0, 160 * 160 - d * d)); L.push([Math.cos(a) * d, y - .5, Math.sin(a) * d, Math.atan2(Math.cos(a), Math.sin(a)) + (r() - .5) * 1.2, 1.1 + r() * .5]); }
  const HP = potHeap(g, L, 9);
  // pedestal natural de patatas bajo la dorada
  const low = G(g, 0, -420, 0); plane(4000, 4000, mat(0xffffff, { map: rep(grassT(), 140, 140), roughness: 1 }), low, 0, 0, 0); miniTown(low, 0, 700, 2.2);
  return { g: shade(g), HP }; }

// pueblo en miniatura muy abajo (casitas instanciadas de colores)
export function miniTown(par, x0, z0, s = 1) { const n = 260, r = RNG(3); const geo = new THREE.BoxGeometry(1, 1, 1); const wall = new THREE.InstancedMesh(geo, mat(0xffffff, { roughness: .9 }), n), roof = new THREE.InstancedMesh(new THREE.ConeGeometry(.8, .7, 4), mat(0xffffff, { roughness: .8 }), n);
  const o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 30 + r() * 240; const x = x0 + Math.cos(a) * d * s, z = z0 + Math.sin(a) * d * .7 * s, w = (6 + r() * 5) * s, h = (6 + r() * 6) * s;
    o.position.set(x, h / 2, z); o.scale.set(w, h, w * .8); o.rotation.set(0, r() * 3, 0); o.updateMatrix(); wall.setMatrixAt(i, o.matrix); c.setHex([0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0][i % 6]); wall.setColorAt(i, c);
    o.position.y = h + w * .3; o.scale.set(w * 1.05, w * .6, w * .85); o.rotation.y += PI / 4; o.updateMatrix(); roof.setMatrixAt(i, o.matrix); c.setHex([0xb8402a, 0x8a3020, 0x5aa08a][i % 3]); roof.setColorAt(i, c); }
  par.add(wall, roof); }
