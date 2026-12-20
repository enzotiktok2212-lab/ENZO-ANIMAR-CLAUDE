// PROZENT — mundo. La Akademie es un castillo sobre la colina de la ciudad (torres con tejados de pizarra, almenas, estandartes verdes y dorados),
// con su arena de torneos dorada (gradas llenas, palco VIP del director), el gimnasio de entrenamiento (con el Kraftmesser), la Mensa de las lámparas
// de anillo, el patio de arcadas con el Schwarzes Brett, y el pasillo de muros de ladrillo que Falk atraviesa. El Feuerdrache: escamas de basalto
// con grietas de lava, alas con membrana y venas, cuernos, dientes, ojos ardientes; fuego de verdad (partículas + luz).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V, clamp, lerp, easeOut, easeInOut } from './engine.js';
import { txt } from './props.js';
import { pbrMat } from '../recursos/recursos.js';
import { crestT, GREEN, GOLD, BURG } from './pvolk.js';

const PI = Math.PI;
export const UPD = [];
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const gold = () => mat(GOLD, { metalness: .85, roughness: .25, emissive: 0x3a2800, emissiveIntensity: .2 });
const plane = (w, h, m, p, x, y, z, rx = -PI / 2) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.rotation.x = rx; o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
const shade = g => { g.traverse(o => { if (o.isMesh && !o.userData.noShadow) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const crestM = () => new THREE.MeshStandardMaterial({ map: crestT, transparent: true, roughness: .4, metalness: .3 });

// estandarte que ondea: verde con ribete dorado y escudo (se anima con UPD)
const banT = canvasTex(128, 256, (c, w, h) => { c.fillStyle = '#1f4a32'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8b830'; c.fillRect(0, 0, 8, h); c.fillRect(w - 8, 0, 8, h); c.fillRect(0, 0, w, 10);
  c.beginPath(); c.moveTo(0, h - 40); c.lineTo(w / 2, h); c.lineTo(w, h - 40); c.lineTo(w, h); c.lineTo(0, h); c.fill(); c.drawImage(crestT.image, 24, 70, 80, 80); });
export function banner(p, x, y, z, ry = 0, s = 1) { const geo = new THREE.PlaneGeometry(4 * s, 8 * s, 4, 10); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: banT, side: THREE.DoubleSide, roughness: .8, alphaTest: .5 }));
  const b = G(p, x, y, z); b.rotation.y = ry; m.position.y = -4 * s; b.add(m); cyl(.12, .12, 4.6 * s, gold(), 8, b, 0, 0, 0).rotation.z = PI / 2;
  const P = geo.attributes.position, base = P.array.slice(); UPD.push(T => { if (!b.visible) return; for (let i = 0; i < P.count; i++) { const yy = base[i * 3 + 1], k = (4 * s - yy) / (8 * s); P.array[i * 3 + 2] = Math.sin(T * 2.4 + yy * .5 + x * .1) * .35 * k; } P.needsUpdate = true; }); return b; }
// bandera en el mástil de una torre
function flag(p, x, y, z, s = 1) { cyl(.15, .15, 8 * s, mat(0x2a2a2a, { metalness: .6 }), 6, p, x, y + 4 * s, z); const geo = new THREE.PlaneGeometry(5 * s, 3 * s, 8, 3); geo.translate(2.5 * s, 0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#1f4a32'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8b830'; c.fillRect(0, h / 2 - 6, w, 12); c.drawImage(crestT.image, 8, 8, 48, 48); }), side: THREE.DoubleSide, roughness: .8 })); m.position.set(x, y + 6.8 * s, z); p.add(m);
  const P = geo.attributes.position, base = P.array.slice(); UPD.push(T => { if (!m.visible) return; for (let i = 0; i < P.count; i++) { const xx = base[i * 3]; P.array[i * 3 + 2] = Math.sin(T * 5 + xx * .9) * .4 * xx / (5 * s); } P.needsUpdate = true; }); }

// ================= textura de lava para el dragón =================
// placas de escamas (Voronoi) separadas por costuras de lava: map = basalto con relieve, em = brillo solo en las costuras
const lavaCv = (glow) => canvasTex(256, 256, (c, w, h) => { const r = RNG(31), P = Array.from({ length: 70 }, () => [r() * w, r() * h, .7 + r() * .3]); const im = c.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let d1 = 1e9, d2 = 1e9, k1 = 0; for (let i = 0; i < P.length; i++) { for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const dx = x - P[i][0] - ox, dy = y - P[i][1] - oy, dd = dx * dx + dy * dy; if (dd < d1) { d2 = d1; d1 = dd; k1 = i; } else if (dd < d2) d2 = dd; } }
    const e = Math.sqrt(d2) - Math.sqrt(d1), j = (y * w + x) * 4; const seam = clamp(1 - e / 3.2), bev = clamp(e / 10);
    if (glow) { const g = seam * seam; d[j] = 255 * g; d[j + 1] = 170 * g; d[j + 2] = 40 * g; }
    else { const v = (28 + bev * 44 * P[k1][2] + (1 - bev) * 10) * (1 - seam * .6); d[j] = v * 1.25; d[j + 1] = v * .72; d[j + 2] = v * .6; } d[j + 3] = 255; }
  c.putImageData(im, 0, 0); }, true);
let LAVA = null; const lava = () => LAVA ??= { map: lavaCv(false), em: lavaCv(true) };

// ================= FEUERDRACHE =================
export function drache(scene) { const g = G(scene); const L = lava();
  const sc = new THREE.MeshStandardMaterial({ map: L.map, emissiveMap: L.em, emissive: 0xff5a10, emissiveIntensity: 1.6, roughness: .5, metalness: .2 }); sc.map.repeat.set(2, 2); sc.emissiveMap.repeat.set(2, 2);
  const belly = new THREE.MeshStandardMaterial({ color: 0x8a5040, roughness: .45, emissive: 0xff4a00, emissiveIntensity: .12, map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#8a4a30'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a160c'; for (let i = 0; i < 8; i++) c.fillRect(0, i * 8, w, 2); }, true) });
  const horn = mat(0x2a2018, { roughness: .4 }), claw = mat(0xe8dcc0, { roughness: .35 }), eye = mat(0xffe050, { emissive: 0xffc020, emissiveIntensity: 3 });
  const spikeM = mat(0x1a0e0a, { roughness: .35, emissive: 0xff5a10, emissiveIntensity: .25 });
  const body = G(g, 0, 10, 0);
  // torso: pecho ancho, vientre, caderas (varias piezas redondeadas que se solapan)
  const chest = box(15, 12, 15, sc, 5, body, 0, 2.5, 6); const torso = box(13, 10, 16, sc, 4.4, body, 0, 1.2, -6); const hip = box(11, 9, 10, sc, 4, body, 0, .4, -15); for (const s2 of [-1, 1]) box(5, 7, 7, sc, 2.4, body, s2 * 6.4, 3.2, 8);
  box(10, 3, 28, belly, 1.4, body, 0, -4, -3);
  for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(1.1 - i * .03, 3.6 - i * .1, 5), spikeM); s.position.set(0, 6.6 - Math.abs(i - 4) * .12, 12 - i * 2.4); s.rotation.x = -.35; body.add(s); }
  // cuello: 10 segmentos (curva en S que se anima)
  const neck = []; let par = G(body, 0, 4, 12); for (let i = 0; i < 10; i++) { const n = G(par, 0, 0, i ? 2.6 : 0); const r = 3.6 - i * .2; box(r * 1.7, r * 1.7, 3.4, sc, r * .7, n, 0, 0, 1.4); box(r * 1.1, r * .6, 3, belly, .3, n, 0, -r * .75, 1.4);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(.6, 2.4, 5), spikeM); sp.position.set(0, r * .85, 1.2); sp.rotation.x = -.5; n.add(sp); neck.push(n); par = n; }
  // cabeza: cráneo, hocico, arcos de las cejas, cuernos curvos, ojos que arden, fosas nasales, mandíbula con dientes y lengua, boca que brilla
  const head = G(par, 0, 0, 3); head.scale.setScalar(1.25); box(6.6, 5, 7, sc, 2.2, head, 0, .6, 1.6); box(4.8, 3.2, 7, sc, 1.4, head, 0, .2, 7);
  for (const s of [-1, 1]) { const br = box(2.4, 1, 3.4, sc, .4, head, s * 2.2, 3.2, 2.6); br.rotation.z = s * .3; sphere(.75, eye, head, s * 2.45, 2.2, 3.6, 12, 8); sphere(.32, mat(0x1a0800), head, s * 2.7, 2.2, 3.95, 8, 6);
    let hp = G(head, s * 2, 3.3, -.8); hp.rotation.set(-.6, 0, s * .35); for (let k = 0; k < 5; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(.75 - k * .13, 1.9, 7), horn); h.position.y = .9; hp.add(h); const n2 = G(hp, 0, 1.6, 0); n2.rotation.x = -.32; hp = n2; }
    for (let k = 0; k < 3; k++) { const fr = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.8, 4), spikeM); fr.position.set(s * 3.2, 1 - k * .9, -.6 - k * .4); fr.rotation.z = -s * 1.2; head.add(fr); }
    sphere(.3, mat(0x0a0402), head, s * 1.2, .9, 10.5, 8, 6); }
  const jaw = G(head, 0, -1.2, 1.5); box(4.4, 1.4, 8, sc, .6, jaw, 0, -.6, 3.6); box(3.4, .4, 7, mat(0x5a0e0a, { emissive: 0xff3a00, emissiveIntensity: .5, roughness: .3 }), .2, jaw, 0, .2, 3.6);
  const mouthGlow = new THREE.PointLight(0xff7a20, 0, 30, 1.6); mouthGlow.position.set(0, .6, 7); head.add(mouthGlow);
  for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.ConeGeometry(.22, .9, 5), claw); t.position.set(s * (1.9 - k * .05), .5, 1 + k * .75); jaw.add(t); const t2 = t.clone(); t2.rotation.x = PI; t2.position.set(s * (2.1 - k * .05), -1.1, 4.5 + k * .62); head.add(t2); }
  // alas: hueso del brazo, 4 dedos y membrana (geometría de triángulos con venas brillantes)
  const memT = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#6a1a0a'); gr.addColorStop(1, '#c84a14'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffb040'; c.lineWidth = 2; const r = RNG(4); for (let i = 0; i < 24; i++) { let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); } });
  const memM = new THREE.MeshStandardMaterial({ map: memT, emissiveMap: memT, emissive: 0xff6a20, emissiveIntensity: .55, side: THREE.DoubleSide, transparent: true, opacity: .93, roughness: .6 });
  const wings = []; for (const s of [-1, 1]) { const w = G(body, s * 5.6, 4.5, 6); const arm = cyl(.9, .7, 16, sc, 8, w, s * 8, 0, 0); arm.rotation.z = PI / 2;
    const tip = V(s * 16, 0, 0), fingers = [[s * 30, 4, -6], [s * 28, -2, -14], [s * 22, -6, -20], [s * 14, -6, -22]];
    for (const f of fingers) { const d = V(...f).sub(tip), L2 = d.length(); const b = cyl(.45, .2, L2, sc, 6, w, 0, 0, 0); b.position.copy(tip).addScaledVector(d, .5); b.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); const cl = new THREE.Mesh(new THREE.ConeGeometry(.4, 1.6, 6), claw); cl.position.set(...f); w.add(cl); }
    const pts = [V(0, 0, 0), tip, ...fingers.map(f => V(...f)), V(0, -4, -14)]; const idx = []; for (let k = 1; k < pts.length - 1; k++) idx.push(0, k, k + 1);
    const geo = new THREE.BufferGeometry(); geo.setFromPoints(pts); geo.setIndex(idx); geo.computeVertexNormals(); const uv = []; for (const p of pts) uv.push(Math.abs(p.x) / 30, (p.z + 22) / 26); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const mem = new THREE.Mesh(geo, memM); w.add(mem); wings.push(w); }
  // patas con garras y cola con púas
  const legs = []; for (const [x, z] of [[-6.4, 8], [6.4, 8], [-5.6, -14], [5.6, -14]]) { const l = G(body, x, -1.5, z); const th = box(5, 7, 6, sc, 2.2, l, 0, -2.2, 0); const sh = G(l, 0, -4.6, .6); box(3.4, 4.6, 3.6, sc, 1.3, sh, 0, -1.6, .6); const ft = box(4.4, 1.6, 5.4, sc, .7, sh, 0, -3.6, 1.8);
    for (let k = -1; k <= 1; k++) { const c2 = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.6, 6), claw); c2.position.set(k * 1.3, -4, 4.8); c2.rotation.x = PI / 2.2; sh.add(c2); } legs.push({ l, sh }); }
  const tail = []; par = G(body, 0, 0, -19); for (let i = 0; i < 16; i++) { const t = G(par, 0, 0, i ? -2.5 : 0); const r = 3.2 - i * .17; box(r * 1.6, r * 1.5, 3.2, sc, r * .6, t, 0, 0, -1.4); const sp = new THREE.Mesh(new THREE.ConeGeometry(.5, 2, 5), spikeM); sp.position.set(0, r * .8, -1.2); sp.rotation.x = .4; t.add(sp); tail.push(t); par = t; }
  const tailFire = sphere(1.2, new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: .85, toneMapped: false }), par, 0, 0, -3, 10, 8);
  const glowL = new THREE.PointLight(0xff6a20, 0, 90, 1.4); glowL.position.set(0, 10, 0); body.add(glowL);
  shade(g); g.traverse(o => { if (o.isMesh && o.material === memM) o.castShadow = true; });
  // pose: neck = [yaw, pitch(+arriba)], jaw 0..1, flap fase, roar, step
  g.userData.set = (T, o = {}) => { const yaw = o.yaw ?? 0, pit = o.pitch ?? 0, fl = o.flap ?? Math.sin(T * 2.2) * .25, br = Math.sin(T * 1.6);
    body.position.y = 10 + br * .4 + (o.rise ?? 0); body.rotation.x = -(o.rear ?? 0) * .5; chest.scale.setScalar(1 + br * .015);
    neck.forEach((n, i) => { const k = i / 9; n.rotation.x = -(pit * .12) + (i < 3 ? -.34 : .075) + Math.sin(T * 1.3 - i * .4) * .03 + (o.lunge ?? 0) * (i < 5 ? .12 : -.1); n.rotation.y = yaw * .1 + Math.sin(T * .9 - i * .3) * .02; });
    head.rotation.x = (o.headX ?? 0) + .1; jaw.rotation.x = (o.jaw ?? (.08 + Math.max(0, Math.sin(T * .8)) * .06)) * .9; mouthGlow.intensity = 30 * (o.jaw ?? 0) + 6;
    wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.z = s * (fl * (o.spread ?? 1) - .1); w.rotation.y = s * (.25 - (o.spread ?? 1) * .2); w.scale.setScalar(o.fold ? .55 : 1); });
    tail.forEach((t, i) => { t.rotation.y = Math.sin(T * 1.7 - i * .35) * .09; t.rotation.x = .04 + (i < 3 ? .06 : -.012); }); tailFire.scale.setScalar(1 + Math.sin(T * 20) * .2);
    legs.forEach((l, i) => { const ph = Math.sin((o.walk ?? 0) * 6 + i * PI); l.l.rotation.x = (o.walk ? ph * .3 : 0); l.sh.rotation.x = o.walk ? Math.max(0, -ph) * .4 : 0; });
    sc.emissiveIntensity = (o.glow ?? 1.6) * (1 + Math.sin(T * 3) * .15); glowL.intensity = (o.light ?? 60); };
  g.userData.mouth = () => { head.updateMatrixWorld(true); return head.localToWorld(V(0, -.2, 11)); };
  g.userData.mouthDir = () => { head.updateMatrixWorld(true); const a = head.localToWorld(V(0, -.2, 11)), b = head.localToWorld(V(0, -1.2, 20)); return b.sub(a).normalize(); };
  g.userData.headW = () => { head.updateMatrixWorld(true); return head.localToWorld(V(0, 1, 3)); };
  g.userData.set(0); return g; }

// ================= fuego (aliento del dragón, bolas de fuego) =================
export function fuego(scene, n = 420) { const geo = new THREE.IcosahedronGeometry(1, 1); const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const I = new THREE.InstancedMesh(geo, m, n); I.frustumCulled = false; I.userData.noAO = true; I.count = 0; scene.add(I); const L = new THREE.PointLight(0xff8a30, 0, 140, 1.3); scene.add(L);
  const D = new THREE.Object3D(), C = new THREE.Color(), cols = [0xfff2b0, 0xffd040, 0xff8a20, 0xff4a10, 0x8a1a08];
  // stream: chorro desde p en dirección d, de duración len (s) y edad t; reach = alcance
  I.userData.stream = (p, d, t, o = {}) => { const reach = o.reach ?? 50, k0 = I.count, N = o.n ?? 220, r = RNG(o.seed ?? 3); const side = V(-d.z, 0, d.x).normalize(), up = new THREE.Vector3().crossVectors(side, d);
    for (let i = 0; i < N && I.count < n; i++) { const life = .55, ph = ((i / N) + t / life) % 1; if (t < ph * life) continue; const a = r() * 6.283, sp = .06 + ph * (o.spread ?? .32), dist = ph * reach;
      D.position.copy(p).addScaledVector(d, dist).addScaledVector(side, Math.cos(a) * sp * dist).addScaledVector(up, Math.sin(a) * sp * dist + ph * ph * (o.rise ?? 6)); D.scale.setScalar((.6 + ph * 3.8) * (o.size ?? 1) * (.7 + r() * .6)); D.updateMatrix(); I.setMatrixAt(I.count, D.matrix);
      I.setColorAt(I.count, C.setHex(cols[Math.min(4, Math.floor(ph * 4.6 + r() * .6 + .4))]).multiplyScalar((1 - ph * .55) * .5)); I.count++; }
    L.position.copy(p).addScaledVector(d, reach * .4); L.intensity = Math.max(L.intensity, (o.light ?? 260)); I.instanceMatrix.needsUpdate = true; if (I.instanceColor) I.instanceColor.needsUpdate = true; return I.count - k0; };
  // ball: bola de fuego en p con radio rad (núcleo blanco, capas naranjas que laten)
  I.userData.ball = (p, rad, T, o = {}) => { const r = RNG(o.seed ?? 9); for (let i = 0; i < (o.n ?? 40) && I.count < n; i++) { const a = r() * 6.283, b = r() * 3.14, k = r(); const rr = rad * (.2 + k * .9) * (1 + Math.sin(T * 18 + i) * .1);
      D.position.set(p.x + Math.cos(a) * Math.sin(b) * rr, p.y + Math.cos(b) * rr + k * rad * .4, p.z + Math.sin(a) * Math.sin(b) * rr); D.scale.setScalar(rad * (.5 - k * .25)); D.updateMatrix(); I.setMatrixAt(I.count, D.matrix); I.setColorAt(I.count, C.setHex(cols[Math.min(3, Math.floor(k * 4 + .5))]).multiplyScalar(.38)); I.count++; }
    L.position.copy(p); L.intensity = Math.max(L.intensity, o.light ?? 45); I.instanceMatrix.needsUpdate = true; if (I.instanceColor) I.instanceColor.needsUpdate = true; };
  I.userData.reset = () => { I.count = 0; L.intensity = 0; };
  return I; }

// ================= humo (después del ataque del dragón) =================
export function humo(scene, n = 60) { const t = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(235,228,220,1)'); g.addColorStop(.55, 'rgba(200,192,184,.7)'); g.addColorStop(1, 'rgba(160,150,140,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const grp = G(scene); const S = Array.from({ length: n }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: .9, color: i % 3 ? 0xd8d0c8 : 0xb8aea4 })); grp.add(s); return s; });
  grp.userData.set = (c, k, T, o = {}) => { grp.visible = true; const r = RNG(5); S.forEach((s, i) => { const a = r() * 6.283, d = r() * (o.r ?? 18) * (.4 + k * .8), h = r() * (o.h ?? 14); s.position.set(c.x + Math.cos(a) * d + Math.sin(T * .3 + i) * .6, c.y + h * (.3 + k * .7), c.z + Math.sin(a) * d); s.scale.setScalar((6 + r() * 8) * (o.s ?? 1) * (.6 + k * .7)); s.material.opacity = (o.a ?? .92) * (1 - (o.clear ?? 0)) * (r() * .3 + .7); s.material.rotation = i + T * .1; }); };
  grp.visible = false; return grp; }

// ================= aura dorada (2 %, 5 %, 50 %) y onda expansiva =================
export function aura(scene) { const g = G(scene); const t = canvasTex(64, 256, (c, w, h) => { const gr = c.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(255,240,170,.95)'); gr.addColorStop(.5, 'rgba(255,190,40,.55)'); gr.addColorStop(1, 'rgba(255,160,20,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const M2 = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
  const fl = Array.from({ length: 22 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 9), M2); const a = i / 22 * 6.283; p.position.set(Math.cos(a) * 2.6, 4.5, Math.sin(a) * 2.6); p.rotation.y = -a + PI / 2; g.add(p); return p; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(.8, 1.4, 48), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending })); ring.rotation.x = -PI / 2; ring.position.y = .2; g.add(ring);
  const sparks = Array.from({ length: 40 }, () => { const s = sphere(.12, new THREE.MeshBasicMaterial({ color: 0xfff0a0, toneMapped: false }), g, 0, 0, 0, 6, 4); return s; });
  const L = new THREE.PointLight(0xffc860, 0, 50, 1.4); L.position.y = 4; g.add(L); g.traverse(o => o.userData.noAO = true);
  g.userData.set = (p, T, k = 1, o = {}) => { g.visible = true; g.position.copy(p); const s = (o.s ?? 1); g.scale.setScalar(s);
    const cd = o.cam ? clamp((o.cam.distanceTo(p) - 7 * s) / (5 * s)) : 1; fl.forEach((f, i) => { const h = 1 + Math.sin(T * 9 + i * 1.7) * .35 + (o.big ? .8 : 0); f.visible = cd > .02; f.scale.set(1, h * k, 1); f.position.y = 4.5 * h * k; f.material.opacity = .3 * k * cd; });
    const w = ((T * 1.5) % 1); ring.scale.setScalar(1 + w * (o.wave ?? 8)); ring.material.opacity = (1 - w) * k * .45;
    sparks.forEach((sp, i) => { const r = RNG(i * 7 + 1), ph = (T * (.6 + r() * .6) + r()) % 1, a = r() * 6.283; sp.position.set(Math.cos(a) * (1.5 + r() * 2), ph * 11, Math.sin(a) * (1.5 + r() * 2)); sp.scale.setScalar((1 - ph) * k * 1.5); }); L.intensity = 22 * k * (o.big ? 1.6 : 1); };
  g.visible = false; return g; }

// escudo de energía (hexágonos azules) que el dragón se come de un bocado
export function schild(scene) { const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = 'rgba(80,200,255,.18)'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(170,240,255,.95)'; c.lineWidth = 3; const R = 18; for (let y = 0; y < 10; y++) for (let x = 0; x < 9; x++) { const cx = x * R * 1.75 + (y % 2) * R * .87, cy = y * R * 1.5; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + .52; c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); } c.closePath(); c.stroke(); } });
  const m = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16, 0, PI * 2, 0, PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); m.userData.noAO = true; scene.add(m);
  const pieces = Array.from({ length: 18 }, (_, i) => { const p = new THREE.Mesh(new THREE.CircleGeometry(.8, 6), m.material); scene.add(p); p.userData.noAO = true; return p; });
  m.userData.set = (p, T, bite = 0) => { m.visible = bite < .5; m.position.copy(p); m.scale.setScalar(1 + Math.sin(T * 6) * .02); m.material.opacity = 1;
    pieces.forEach((q, i) => { q.visible = bite > .5; if (!q.visible) return; const r = RNG(i * 3 + 2), t = bite - .5, a = r() * 6.283; q.position.set(p.x + Math.cos(a) * (3 + t * 30 * r()), p.y + 3 + t * 16 * r() - t * t * 30, p.z + Math.sin(a) * (3 + t * 30 * r())); q.rotation.set(T * 5 + i, T * 3 + i, 0); }); };
  m.userData.hide = () => { m.visible = false; pieces.forEach(q => q.visible = false); }; m.userData.hide(); return m; }

// lanza de hielo
export function eisspeer(scene) { const g = G(scene); const m = new THREE.MeshPhysicalMaterial({ color: 0xbfeaff, roughness: .05, transmission: .5, thickness: 1, emissive: 0x4ac8ff, emissiveIntensity: .6 });
  const s = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), m); s.scale.set(.5, .5, 5); g.add(s); for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.OctahedronGeometry(.3), m); k.position.set(Math.sin(i) * .4, Math.cos(i) * .4, -2 + i * .7); g.add(k); }
  g.traverse(o => o.castShadow = true); g.visible = false; return g; }

// el cartel de la hermana: dibujo infantil «LOS BRUDA!» (Bruder mal escrito), monigotes, corazón, «#1»; modos 'ok', 'torn' (dos mitades), 'taped' (con celo)
const signDraw = (c, w, h) => { c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, w, h); c.lineCap = 'round'; c.lineJoin = 'round'; const col = ['#e8202a', '#ff8a1a', '#ffc81a', '#2ab84a', '#2a8ae8', '#8a4ae8'];
  c.font = 'bold 96px Comic Sans MS, Chalkboard, sans-serif'; c.textAlign = 'center'; [...'LOS'].forEach((ch, i) => { c.fillStyle = col[i]; c.save(); c.translate(160 + i * 76, 120); c.rotate((i - 1) * .08); c.fillText(ch, 0, 0); c.restore(); });
  [...'BRUDA!'].forEach((ch, i) => { c.fillStyle = col[(i + 2) % 6]; c.save(); c.translate(70 + i * 76, 240); c.rotate(Math.sin(i * 2) * .12); c.fillText(ch, 0, 0); c.restore(); });
  c.fillStyle = '#ff3a6a'; c.beginPath(); c.moveTo(440, 130); c.bezierCurveTo(380, 80, 420, 30, 440, 66); c.bezierCurveTo(460, 30, 500, 80, 440, 130); c.fill();
  c.lineWidth = 6; c.strokeStyle = '#2a6ae8'; c.beginPath(); c.arc(120, 320, 18, 0, 7); c.moveTo(120, 338); c.lineTo(120, 390); c.moveTo(90, 355); c.lineTo(150, 355); c.moveTo(120, 390); c.lineTo(96, 430); c.moveTo(120, 390); c.lineTo(144, 430); c.stroke();
  c.strokeStyle = '#e83a8a'; c.beginPath(); c.arc(200, 350, 12, 0, 7); c.moveTo(200, 362); c.lineTo(200, 398); c.moveTo(180, 375); c.lineTo(220, 375); c.moveTo(200, 398); c.lineTo(186, 424); c.moveTo(200, 398); c.lineTo(214, 424); c.stroke();
  c.fillStyle = '#2ab84a'; c.font = 'bold 64px Comic Sans MS, sans-serif'; c.fillText('#1', 380, 400); c.fillStyle = '#ffc81a'; for (const [x, y] of [[300, 330], [470, 300], [60, 60]]) { c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - PI / 2, r = k % 2 ? 9 : 22; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } };
export function plakat(scene) { const g = G(scene); const tex = canvasTex(512, 460, signDraw); const W2 = 4.4, H2 = 4;
  const mk = (u0, u1) => { const geo = new THREE.PlaneGeometry(W2 * (u1 - u0), H2); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, u0 + uv.getX(i) * (u1 - u0)); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: .9 })); m.position.x = (u0 + u1 - 1) / 2 * W2; const bk = new THREE.Mesh(geo, mat(0xc8a878, { roughness: 1 })); bk.rotation.y = PI; bk.position.z = -.01; m.add(bk); return m; };
  const full = mk(0, 1), L2 = G(g), R2 = G(g); L2.add(mk(0, .5)); R2.add(mk(.5, 1)); g.add(full); const stick = cyl(.12, .12, 5, mat(0xc89a5a, { roughness: .8 }), 6, g, 0, -3.6, -.1);
  const tape = G(g); for (const [y, r] of [[1.2, .1], [0, -.08], [-1.2, .14], [.6, -.2], [-.6, .05]]) { const t = box(.7, .3, .02, new THREE.MeshStandardMaterial({ color: 0xf4f0d8, transparent: true, opacity: .75, roughness: .3 }), 0, tape, 0, y, .03); t.rotation.z = r; }
  g.userData.mode = (m, k = 0) => { full.visible = m === 'ok' || m === 'taped'; L2.visible = R2.visible = m === 'torn'; tape.visible = m === 'taped'; L2.position.set(-k * 1.2, -k * 1.4, 0); L2.rotation.z = k * .5; R2.position.set(k * 1.4, -k * 2, 0); R2.rotation.z = -k * .7; stick.visible = m !== 'torn'; };
  g.userData.mode('ok'); g.traverse(o => o.castShadow = true); g.visible = false; return g; }

// bandeja de la Mensa: plato con escalope y patatas, manzana, cartón de leche; 'spill' esparce la comida con gravedad
export function tablett(scene) { const g = G(scene); box(3.6, .16, 2.4, mat(0x2a8a6a, { roughness: .4 }), .1, g, 0, 0, 0); const pl = cyl(.8, .7, .1, mat(0xfafafa, { roughness: .2 }), 24, g, -.5, .14, 0);
  const food = [box(.9, .14, .6, mat(0xc8842a, { roughness: .8 }), .1, g, -.6, .26, .1)]; for (let i = 0; i < 9; i++) { const f = box(.12, .12, .6, mat(0xf2c84a, { roughness: .7 }), .03, g, -.2 + (i % 3) * .14, .3, -.3 + Math.floor(i / 3) * .1); f.rotation.y = i; food.push(f); }
  food.push(sphere(.32, mat(0xd8202a, { roughness: .3 }), g, 1, .42, -.5, 12, 8)); const mk = box(.45, .8, .45, mat(0xffffff, { map: canvasTex(32, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a6ad8'; c.fillRect(0, 26, w, 18); }) }), .05, g, 1.1, .5, .5); food.push(mk, pl);
  const base = food.map(f => f.position.clone()); g.userData.spill = k => food.forEach((f, i) => { const r = RNG(i + 3); f.position.set(base[i].x + (r() - .5) * 7 * k, base[i].y + 2.5 * k * (1 - k) * 4 - (k > .6 ? (k - .6) * 3 : 0), base[i].z + (r() - .5) * 5 * k); f.rotation.set(k * 6 * r(), k * 4, k * 5 * r()); });
  g.traverse(o => o.castShadow = true); g.visible = false; return g; }
export function brezel(scene) { const g = G(scene); const m = mat(0x9a4a1a, { roughness: .5 }); for (const [x, s] of [[-.5, 1], [.5, -1]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.55, .2, 8, 20), m); t.position.x = x; g.add(t); } const b = new THREE.Mesh(new THREE.TorusGeometry(1.1, .22, 8, 20, PI), m); b.position.y = -.2; b.rotation.z = PI; g.add(b);
  for (let i = 0; i < 12; i++) sphere(.05, mat(0xffffff), g, Math.sin(i) * .9, Math.cos(i * 1.3) * .5, .2, 4, 3); g.traverse(o => o.castShadow = true); g.visible = false; return g; }
export function kerze(scene) { const g = G(scene); cyl(.18, .18, 1.6, mat(0x5ac8ff, { map: canvasTex(16, 64, (c, w, h) => { c.fillStyle = '#5ac8ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) c.fillRect(0, i * 12, w, 5); }) }), 10, g, 0, .8, 0);
  const f = sphere(.18, new THREE.MeshBasicMaterial({ color: 0xffc040, toneMapped: false }), g, 0, 1.85, 0, 8, 6); f.scale.y = 1.8; g.userData.flame = f; g.visible = false; return g; }

// ================= ARENA DE TORNEOS =================
export async function arena(scene, X) { const g = G(scene, X); const R = 20, RS = 34;
  const tiles = await pbrMat('marble_tiles', 6, { color: 0xf4ead8, roughness: .5 }), sand = await pbrMat('coast_sand_01', 30, { color: 0xf0d8a8 }), brick = await pbrMat('red_brick', 10, { color: 0xe8c0a8 }), stone = await pbrMat('stone_wall_04', 8, { color: 0xe8e0d0 }), seatW = await pbrMat('oak_wood_planks', 8, { color: 0xc89a6a });
  plane(1600, 1600, sand, g, 0, -.05, 0);
  // ring: losas de mármol, ribete dorado, escudo grande en el centro, borde azul-verde
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(R, R + .6, 1.2, 72), tiles); ring.position.y = .6; ring.receiveShadow = true; g.add(ring);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, .28, 8, 96), gold()); rim.rotation.x = PI / 2; rim.position.y = 1.22; g.add(rim);
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(R - 3, .12, 6, 96), gold()); rim2.rotation.x = PI / 2; rim2.position.y = 1.22; g.add(rim2);
  const c0 = new THREE.Mesh(new THREE.CircleGeometry(5.5, 6), crestM()); c0.rotation.x = -PI / 2; c0.position.y = 1.23; g.add(c0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; box(.25, .04, 3, gold(), 0, g, Math.cos(a) * (R - 1.5), 1.22, Math.sin(a) * (R - 1.5)).rotation.y = -a; }
  // muro de la arena: ladrillo con remate de piedra, estandartes y antorchas
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(RS, RS, 8, 96, 1, true), brick); wall.material.side = THREE.DoubleSide; wall.position.y = 4; g.add(wall);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(RS, .7, 6, 96), stone); cap.rotation.x = PI / 2; cap.position.y = 8.2; g.add(cap);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + .1; if (Math.abs(Math.sin(a) + 1) < .15) continue; banner(g, Math.cos(a) * (RS - .5), 7.6, Math.sin(a) * (RS - .5), -a - PI / 2, .7); }
  // gradas: 14 filas de piedra con bancos de madera hasta r ≈ 80
  const rows = []; for (let i = 0; i < 14; i++) { const r = RS + 2 + i * 3.2, y = 8.6 + i * 1.7; const st = new THREE.Mesh(new THREE.CylinderGeometry(r + 3.2, r + 3.2, 1.7, 96, 1, true), stone); st.material.side = THREE.DoubleSide; st.position.y = y - .85; g.add(st);
    const tr = new THREE.Mesh(new THREE.RingGeometry(r, r + 3.2, 96), stone); tr.rotation.x = -PI / 2; tr.position.y = y; tr.receiveShadow = true; g.add(tr);
    const bn = new THREE.Mesh(new THREE.TorusGeometry(r + 1.2, .35, 4, 96), seatW); bn.rotation.x = PI / 2; bn.position.y = y + 1; bn.scale.z = .6; g.add(bn); rows.push([r + 1.2, y + .1]); }
  // fachada exterior con arcos, mástiles con banderas y focos
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(84, 84, 40, 96, 1, true), stone); outer.material.side = THREE.DoubleSide; outer.position.y = 20; g.add(outer);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; const ar = box(5, 9, 1, mat(0x1a1410), .2, g, Math.cos(a) * 83.4, 32, Math.sin(a) * 83.4); ar.rotation.y = -a + PI / 2; if (i % 3 === 0) flag(g, Math.cos(a) * 84, 40, Math.sin(a) * 84, 1.2); }
  const LUZ = []; for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + PI / 4; const x = Math.cos(a) * 86, z = Math.sin(a) * 86; cyl(1, 1.4, 64, mat(0x3a3a3e, { metalness: .7 }), 8, g, x, 32, z); const hd = box(10, 6, 2, mat(0x2a2a2e), .3, g, x, 66, z); hd.lookAt(X, 0, 0);
    for (let k = 0; k < 6; k++) { const b = sphere(.7, mat(0xffffff, { emissive: 0xfff4d8, emissiveIntensity: 0 }), hd, -3.5 + (k % 3) * 3.5, -1 + Math.floor(k / 3) * 2.4, 1.1, 8, 6); LUZ.push(b); } const sl = new THREE.SpotLight(0xfff0d8, 0, 260, .5, .6, 1); sl.position.set(x, 66, z); sl.target.position.set(0, 0, 0); g.add(sl, sl.target); LUZ.push(sl); }
  // palco VIP del director (al norte): balcón saliente de madera oscura, cristal, terciopelo rojo, escudo dorado enorme encima
  const vip = G(g, 0, 0, -(RS + 14)); const dark = mat(0x2a1a12, { roughness: .45 }), vel = mat(0x8a1420, { roughness: .9 });
  box(22, 1, 10, dark, .2, vip, 0, 20, 2); box(22, 12, .8, dark, .2, vip, 0, 26, -3); box(.8, 12, 10, dark, .2, vip, -11, 26, 2); box(.8, 12, 10, dark, .2, vip, 11, 26, 2); box(23, 1, 11, dark, .2, vip, 0, 32.4, 2);
  box(22, 3, .4, gold(), .05, vip, 0, 21.8, 7); const gl = box(22, 4, .2, new THREE.MeshPhysicalMaterial({ color: 0xc8e0ff, roughness: .05, transmission: .7, transparent: true, opacity: .3 }), 0, vip, 0, 25.2, 7.1); gl.userData.noAO = true;
  for (let i = 0; i < 5; i++) { const x = -8 + i * 4; box(2.6, 1, 2.4, vel, .3, vip, x, 21.6, 2); box(2.6, 3, .7, vel, .3, vip, x, 23, .9); } const throne = G(vip, 0, 20.5, 1.5); box(3.6, 1.4, 3, vel, .4, throne, 0, 1.2, 0); box(3.8, 6, .8, vel, .4, throne, 0, 4, -1.4); box(4.2, .5, 1, gold(), .1, throne, 0, 7.2, -1.4);
  const bc = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), crestM()); bc.position.set(0, 38, 1); vip.add(bc); box(10, 10, .5, gold(), .3, vip, 0, 38, .6);
  const vipL = new THREE.PointLight(0xffd8a0, 0, 30, 1.5); vipL.position.set(0, 29, 3); vip.add(vipL);
  for (const s of [-1, 1]) banner(vip, s * 9, 32, 7.4, 0, .8);
  // puesto de salchichas junto al ring (aquí cae el gigante)
  const wurst = G(g, 24, 0, 14); { const wd = mat(0xc84a2a, { roughness: .7 }); box(6, 3.4, 3.4, wd, .2, wurst, 0, 1.7, 0); box(6.6, .3, 4, mat(0xfafafa), .1, wurst, 0, 3.5, 0); const awn = canvasTex(64, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d8202a'; c.fillRect(i * 8, 0, 8, h); } });
    const aw = box(7, .2, 4.6, mat(0xffffff, { map: awn }), .05, wurst, 0, 6.6, .6); aw.rotation.x = .25; for (const s of [-1, 1]) cyl(.12, .12, 3.4, mat(0x8a8a8a, { metalness: .6 }), 6, wurst, s * 3.2, 5, 2.2);
    const sg = textPlane(5, 1.2, 400, 96, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); txt(c, 'WÜRSTCHEN', w / 2, h / 2 + 4, 62, '#8a1a12'); }); sg.position.set(0, 5, 2.4); wurst.add(sg);
    for (let i = 0; i < 6; i++) { const w2 = cyl(.22, .22, 1.6, mat(0xb8582a, { roughness: .4 }), 8, wurst, -2 + i * .8, 3.75, .5); w2.rotation.z = PI / 2; } }
  // público instanciado para las filas lejanas (alumnos con uniforme verde); las cercanas se llenan con personajes de verdad (main.js)
  const N = 1500, cr = crowdInst(g, N); const seats = []; const r0 = RNG(11);
  for (let i = 0; i < 14; i++) { const [r, y] = rows[i], n = Math.floor(6.283 * r / 2.7); for (let k = 0; k < n; k++) { const a = k / n * 6.283; if (Math.abs(a - 4.712) < .32) continue; if (r0() < .04) continue; seats.push([Math.cos(a) * r, y, Math.sin(a) * r, a, i]); } }
  seats.length = Math.min(seats.length, N); cr.place(seats);
  shade(g); ring.castShadow = false;
  return { g, R, RS, rows, cr, vip, VIPP: V(X, 21.2, -(RS + 14) + 1.5), wurst, setLights: k => { LUZ.forEach(l => { if (l.isSpotLight) l.intensity = k * 700; else l.material.emissiveIntensity = k * 2.2; }); vipL.intensity = k ? 60 : 30; } }; }
// público sencillo instanciado (solo para filas lejanas): cuerpo con americana verde, cabeza con cara, pelo, brazos que se levantan
export function crowdInst(p, n) { const g = G(p); const fT = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.fillRect(16, 24, 8, 12); c.fillRect(40, 24, 8, 12); c.fillRect(22, 46, 20, 4); });
  const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1.9, 2.2, 1.2), mat(0xffffff, { roughness: .8 }), n), head = new THREE.InstancedMesh(new THREE.BoxGeometry(1.25, 1.25, 1.2), new THREE.MeshStandardMaterial({ color: 0xffffff, map: fT, roughness: .6 }), n),
    hair = new THREE.InstancedMesh(new THREE.BoxGeometry(1.35, .5, 1.3), mat(0xffffff, { roughness: .7 }), n), arm = new THREE.InstancedMesh(new THREE.BoxGeometry(.55, 1.9, .55), mat(0xffffff, { roughness: .8 }), n * 2);
  const C = new THREE.Color(), sk = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8], hc = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a], bc = [0x1f4a32, 0x1f4a32, 0x245a3c, 0xf4f4f4, 0x1f4a32, 0x7a1424];
  for (let i = 0; i < n; i++) { body.setColorAt(i, C.setHex(bc[(i * 7) % 6])); head.setColorAt(i, C.setHex(sk[(i * 3) % 5])); hair.setColorAt(i, C.setHex(hc[(i * 11) % 5])); arm.setColorAt(i * 2, C.setHex(bc[(i * 7) % 6])); arm.setColorAt(i * 2 + 1, C.setHex(bc[(i * 7) % 6])); }
  [body, head, hair, arm].forEach(m => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; g.add(m); }); let S = [];
  const D = new THREE.Object3D(), Q = new THREE.Object3D();
  const set = (T = 0, mode = 'sit', skip = null) => { S.forEach(([x, y, z, a], i) => { const hid = skip && skip.has(i); const ry = -a - PI / 2, j = mode === 'cheer' ? Math.abs(Math.sin(T * 7 + i * 1.7)) : mode === 'chant' ? Math.max(0, Math.sin(T * 6.5)) : 0, up = mode === 'cheer' || mode === 'chant' ? 1 : 0, sh = mode === 'shock' ? 1 : 0;
      const by = y + 1.3 + j * .5 + up * .3; D.position.set(x, by, z); D.rotation.set(0, ry, 0); D.scale.setScalar(hid ? 0 : 1); D.updateMatrix(); body.setMatrixAt(i, D.matrix);
      D.position.set(x, by + 1.75, z); D.rotation.set(sh * -.2, ry + Math.sin(T * .7 + i) * .15, 0); D.updateMatrix(); head.setMatrixAt(i, D.matrix); D.position.y += .75; D.updateMatrix(); hair.setMatrixAt(i, D.matrix);
      for (const s of [-1, 1]) { Q.position.set(x, by + .5, z); Q.rotation.set(0, ry, 0); Q.translateX(s * 1.25); Q.translateY(up ? .8 : 0); Q.rotateZ(s * (up ? 2.7 - j * .3 : sh ? 2.0 : .1)); Q.translateY(up ? .6 : -.3); Q.scale.setScalar(hid ? 0 : 1); Q.updateMatrix(); arm.setMatrixAt(i * 2 + (s > 0), Q.matrix); } });
    [body, head, hair, arm].forEach(m => m.instanceMatrix.needsUpdate = true); };
  return { g, place: s => { S = s; body.count = head.count = hair.count = s.length; arm.count = s.length * 2; set(0); }, set, seats: () => S }; }

// ================= muros de ladrillo que Falk atraviesa (3 paredes, agujeros con escombros que vuelan) =================
export async function mauern(scene, X) { const g = G(scene, X); const brick = await pbrMat('red_brick', 1, { color: 0xe0b8a0 }), sand = await pbrMat('coast_sand_01', 40, { color: 0xf0d8a8 }), stone = await pbrMat('stone_wall_04', 2, { color: 0xe8e0d0 });
  plane(800, 800, sand, g, 0, -.05, 0); const walls = [], CW = 2, CH = 1.2, NX = 22, NY = 14;
  for (let w = 0; w < 3; w++) { const x = w * 34; const I = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, CH * .96, CW * .98), brick, NX * NY); I.castShadow = I.receiveShadow = true; const D = new THREE.Object3D(); const base = [];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const z = -NX * CW / 2 + i * CW + (j % 2) * CW / 2, y = CH / 2 + j * CH; D.position.set(x, y, z); D.rotation.set(0, 0, 0); D.scale.setScalar(1); D.updateMatrix(); I.setMatrixAt(j * NX + i, D.matrix); base.push([x, y, z]); } g.add(I);
    box(2.4, 1, NX * CW + 2, stone, .2, g, x, NY * CH + .5, 0); if (w === 0) for (let k = -1; k <= 1; k += 2) banner(g, x + 1.2, NY * CH - .5, k * 12, PI / 2, .8);
    walls.push({ I, base, x }); }
  const deb = Array.from({ length: 90 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, 1.6), brick); m.castShadow = true; g.add(m); m.visible = false; return m; });
  const DST = humo(g, 30);
  // romper: hole[w] = {z, y, t} → oculta los ladrillos del agujero y lanza escombros (gravedad + rebote) t segundos después
  const D = new THREE.Object3D(); g.userData.set = (holes, T) => { let di = 0; deb.forEach(d => d.visible = false);
    walls.forEach((w, wi) => { const h = holes[wi]; for (let k = 0; k < w.base.length; k++) { const [x, y, z] = w.base[k]; const out = h && h.t >= 0 && Math.hypot(z - h.z, y - h.y) < (h.r ?? 4); D.position.set(x, y, z); D.scale.setScalar(out ? 0 : 1); D.rotation.set(0, 0, 0); D.updateMatrix(); w.I.setMatrixAt(k, D.matrix); } w.I.instanceMatrix.needsUpdate = true;
      if (h && h.t >= 0) for (let k = 0; k < 30 && di < deb.length; k++) { const r = RNG(wi * 50 + k), t = Math.min(h.t, 2.5), a = r() * 6.283, sp = 6 + r() * 14; const d = deb[di++]; d.visible = true; let y = h.y + Math.sin(a) * 2 + (4 + r() * 8) * t - 14 * t * t; const vx = 18 + r() * 20;
        if (y < .45) y = .45 + Math.abs(Math.sin(t * 9)) * .3 * Math.max(0, 1 - t); d.position.set(w.x + vx * Math.min(t, .7) + 2 * t, y, h.z + Math.cos(a) * sp * Math.min(t, .8) * .6); d.rotation.set(t * (3 + r() * 6), t * 4 * r(), t * 5); d.scale.setScalar(.5 + r() * .7); } }); };
  g.userData.set([], 0); shade(g); return { g, walls, DST, CH, NY }; }

// ================= GIMNASIO DE ENTRENAMIENTO (combate de entrenamiento, bola de fuego, Kraftmesser) =================
export async function halle(scene, X) { const g = G(scene, X); const floor = await pbrMat('herringbone_parquet', 14, { color: 0xe8c89a, roughness: .45 }), brick = await pbrMat('brick_wall_09', 8, { color: 0xd8b8a0 }), wood = await pbrMat('oak_wood_planks', 4);
  plane(80, 60, floor, g, 0, 0, 0); for (const [w, d, x, z, ry] of [[80, 26, 0, -30, 0], [80, 26, 0, 30, PI], [60, 26, -40, 0, PI / 2], [60, 26, 40, 0, -PI / 2]]) { const p = plane(w, d, brick, g, x, 13, z, 0); p.rotation.y = ry; }
  plane(80, 60, mat(0xe8e2d8, { roughness: .9 }), g, 0, 26, 0, PI / 2);
  for (let i = -3; i <= 3; i++) box(.8, 1.6, 60, wood, .1, g, i * 11, 25, 0);   // vigas del techo
  // ventanales altos con luz que entra (rayos)
  for (let i = 0; i < 5; i++) { const x = -28 + i * 14; const f = box(8, 9, .4, mat(0xffffff, { emissive: 0xfff4d8, emissiveIntensity: 1.4 }), .1, g, x, 18, -29.7); for (let k = -1; k <= 1; k++) box(.3, 9, .5, mat(0x3a2a1a), 0, g, x + k * 2.7, 18, -29.5); box(8, .3, .5, mat(0x3a2a1a), 0, g, x, 18, -29.5);
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(8, 40), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); ray.position.set(x + 6, 10, -18); ray.rotation.set(-.9, 0, -.3); ray.userData.noAO = true; ray.userData.noShadow = true; g.add(ray); }
  // tapiz de combate: círculo verde con ribete dorado y escudo
  const mt = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, .3, 64), mat(0x1f4a32, { roughness: .7 })); mt.position.y = .15; g.add(mt); const rr = new THREE.Mesh(new THREE.TorusGeometry(11, .2, 6, 64), gold()); rr.rotation.x = PI / 2; rr.position.y = .32; g.add(rr);
  const c0 = new THREE.Mesh(new THREE.CircleGeometry(3.4, 6), crestM()); c0.rotation.x = -PI / 2; c0.position.y = .31; g.add(c0);
  // canasta, espalderas, bancos, colchonetas, banderines, marcador
  const hoop = G(g, 0, 0, 28); box(.6, 20, .6, mat(0x2a2a2e, { metalness: .5 }), .1, hoop, 0, 10, .5); box(7, 4.4, .3, mat(0xffffff, { roughness: .3 }), .1, hoop, 0, 18, -1.4); const rim2 = new THREE.Mesh(new THREE.TorusGeometry(1, .08, 6, 20), mat(0xff5a1a)); rim2.rotation.x = PI / 2; rim2.position.set(0, 16.5, -2.6); hoop.add(rim2);
  for (let i = 0; i < 7; i++) { box(.3, 14, .3, wood, .05, g, -39.4, 7, -14 + i * 1.6); } for (let k = 0; k < 14; k++) box(.3, .3, 11, wood, .05, g, -39.2, 1 + k * .95, -9.2);
  for (let i = 0; i < 3; i++) box(14, 1.4, 2.4, wood, .2, g, -14 + i * 14, .7, 22); for (let i = 0; i < 4; i++) box(6, .8, 3.6, mat(0x2a6ad8, { roughness: .8 }), .3, g, 34, .4 + i * .8, -20);
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(.9, 1.6, 3), mat([0x1f4a32, 0xe8b830][i % 2])); p.rotation.set(PI, 0, PI / 2); p.position.set(-32 + i * 8, 22 - Math.sin(i / 8 * PI) * 2, -29); g.add(p); }
  const sb = textPlane(14, 3.2, 700, 160, (c, w, h) => { c.fillStyle = '#1f4a32'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8b830'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'AKADEMIE DER KRÄFTE', w / 2, h / 2 + 4, 66, '#e8b830'); }); sb.position.set(0, 21, 29.5); sb.rotation.y = PI; g.add(sb);
  // Kraftmesser: columna con pantalla de dígitos y almohadilla; set(valor, explota k)
  const km = G(g, 22, 0, -10); box(4, 14, 3, mat(0xd8202a, { roughness: .35, metalness: .3 }), .4, km, 0, 7, 0); box(4.4, 1, 3.4, gold(), .1, km, 0, .5, 0); box(4.4, 1, 3.4, gold(), .1, km, 0, 14, 0);
  const pad = cyl(1.4, 1.4, .8, mat(0x1a1a1a, { roughness: .6 }), 20, km, 0, 6, 1.8); pad.rotation.x = PI / 2; const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, .15, 8, 24), mat(0xffd23f, { metalness: .8 })); ring2.position.set(0, 6, 2.2); km.add(ring2);
  let kv = -1; const disp = textPlane(3.4, 2, 256, 150, () => {}); disp.position.set(0, 11, 1.55); km.add(disp); const dctx = disp.material.map.image.getContext('2d');
  const shards = Array.from({ length: 16 }, () => { const s = box(.6, .4, .1, mat(0x2a2a2a, { emissive: 0xff3a20, emissiveIntensity: .6 }), 0, km, 0, 11, 1.6); s.visible = false; return s; });
  const kmL = new THREE.PointLight(0xffa040, 0, 40, 1.5); kmL.position.set(0, 11, 4); km.add(kmL);
  km.userData.set = (v, boom = 0, T = 0) => { const s = boom > 0 ? 'ERR' : String(Math.round(v)).padStart(3, '0'); if (s !== kv) { kv = s; dctx.fillStyle = '#0a0a0a'; dctx.fillRect(0, 0, 256, 150); dctx.font = 'bold 110px monospace'; dctx.textAlign = 'center'; dctx.textBaseline = 'middle'; dctx.fillStyle = boom ? '#ff3a20' : '#ffd23f'; dctx.shadowColor = dctx.fillStyle; dctx.shadowBlur = 20; dctx.fillText(s, 128, 80); dctx.shadowBlur = 0; disp.material.map.needsUpdate = true; }
    disp.visible = boom < .05; shards.forEach((p, i) => { p.visible = boom > 0; if (!p.visible) return; const r = RNG(i + 1), t = boom; p.position.set((r() - .5) * 2 + (r() - .5) * 18 * t, 11 + (r() - .2) * 12 * t - 9 * t * t, 1.6 + 10 * t * r()); p.rotation.set(t * 9 * r(), t * 7, t * 5); }); kmL.intensity = boom > 0 ? 400 * Math.max(0, 1 - boom * 2) : 0; };
  km.userData.set(0); shade(g); return { g, km, pad, MATC: V(X, .3, 0) }; }

// ================= MENSA =================
export async function mensa(scene, X) { const g = G(scene, X); const fl = await pbrMat('patterned_terracotta_tiling', 12, { color: 0xf0e0d0 }), wall = await pbrMat('white_stucco', 6, { color: 0xf4ead8 }), wood = await pbrMat('wood_table', 4), beam = await pbrMat('medieval_wood', 3);
  plane(90, 60, fl, g, 0, 0, 0); for (const [w, d, x, z, ry] of [[90, 30, 0, -30, 0], [90, 30, 0, 30, PI], [60, 30, -45, 0, PI / 2], [60, 30, 45, 0, -PI / 2]]) { const p = plane(w, d, wall, g, x, 15, z, 0); p.rotation.y = ry; }
  plane(90, 60, mat(0x6a4a30, { roughness: .8 }), g, 0, 30, 0, PI / 2); for (let i = -4; i <= 4; i++) box(1.4, 2, 60, beam, .2, g, i * 10, 29, 0); box(2, 30, 1.6, beam, .2, g, -44, 15, 0);
  for (let i = 0; i < 6; i++) { const x = -37 + i * 15; const w2 = new THREE.Mesh(new THREE.PlaneGeometry(7, 14), new THREE.MeshStandardMaterial({ color: 0xfff4dc, emissive: 0xfff0cc, emissiveIntensity: 1.5 })); w2.position.set(x, 13, -29.8); g.add(w2); const arch = new THREE.Mesh(new THREE.CircleGeometry(3.5, 20, 0, PI), w2.material); arch.position.set(x, 20, -29.8); g.add(arch);
    for (let k = -1; k <= 1; k++) box(.3, 14, .4, mat(0x3a2a1a), 0, g, x + k * 2.3, 13, -29.6); box(7.4, .5, 1.4, mat(0xe8e0d0), .1, g, x, 6, -29.3); }
  // mesas largas, bancos, lámparas de anillo con bombillas
  const tables = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const x = -18 + c * 36, z = -10 + r * 18; box(30, .6, 5, wood, .1, g, x, 4.2, z); for (const s of [-1, 1]) for (const e of [-1, 1]) box(.6, 4, .6, beam, .1, g, x + e * 13, 2, z + s * 1.8); for (const s of [-1, 1]) box(30, .5, 2, wood, .1, g, x, 2.4, z + s * 4.2); tables.push([x, z]); }
  for (let i = 0; i < 4; i++) { const [x, z] = tables[i]; const L2 = G(g, x, 22, z); const t = new THREE.Mesh(new THREE.TorusGeometry(4.5, .25, 8, 40), mat(0x2a1a10, { metalness: .4 })); t.rotation.x = PI / 2; L2.add(t);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; sphere(.4, mat(0xffffff, { emissive: 0xffd8a0, emissiveIntensity: 3 }), L2, Math.cos(a) * 4.5, .5, Math.sin(a) * 4.5, 8, 6); } for (let k = 0; k < 3; k++) { const ch = cyl(.05, .05, 8, mat(0x1a1a1a), 4, L2, Math.cos(k * 2.1) * 2.2, 4, Math.sin(k * 2.1) * 2.2); ch.rotation.z = Math.cos(k * 2.1) * .5; } }
  // mostrador con bandejas, vapor, platos
  box(40, 4.6, 4, mat(0xd8d8dc, { metalness: .6, roughness: .3 }), .2, g, 0, 2.3, 24); box(40, .4, 5, mat(0x8a5a3a), .1, g, 0, 4.8, 24); for (let i = 0; i < 8; i++) { box(3.6, .6, 2.6, mat(0xc8c8cc, { metalness: .7, roughness: .2 }), .1, g, -16 + i * 4.6, 5.2, 24); box(3.2, .3, 2.2, mat([0xc8842a, 0xf2c84a, 0x4aa83a, 0xd8602a][i % 4], { roughness: .8 }), .1, g, -16 + i * 4.6, 5.5, 24); }
  // platos y vasos en las mesas
  for (const [x, z] of tables) for (let k = 0; k < 6; k++) { cyl(.8, .7, .1, mat(0xfafafa, { roughness: .2 }), 16, g, x - 11 + k * 4.4, 4.55, z + (k % 2 ? 1.2 : -1.2)); cyl(.3, .25, .9, new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: .8, roughness: .05 }), 10, g, x - 9.6 + k * 4.4, 5, z + (k % 2 ? 1.6 : -1.6)); }
  for (const s of [-1, 1]) banner(g, s * 30, 26, 29.4, PI, 1);
  shade(g); return { g, tables }; }

// ================= PATIO DE ARCADAS (la hermana, el Schwarzes Brett) =================
export async function hof(scene, X) { const g = G(scene, X); const fl = await pbrMat('cobblestone_floor_08', 16, { color: 0xe8e0d4 }), wall = await pbrMat('plastered_stone_wall', 6, { color: 0xf0e4d0 }), stone = await pbrMat('stone_wall_04', 4, { color: 0xe0d8c8 }), grass = await pbrMat('leafy_grass', 6);
  plane(200, 200, fl, g, 0, 0, 0); const B = 32;
  // tres alas con arcadas (dos pisos), tejado de pizarra
  const roof = await pbrMat('roof_slates_02', 8, { color: 0x9aa0b0 });
  for (const [x, z, ry] of [[0, -B, 0], [-B, 0, PI / 2], [B, 0, -PI / 2]]) { const w = G(g, x, 0, z); w.rotation.y = ry; box(70, 30, 6, wall, .2, w, 0, 15, -3); const rf = box(72, 2, 12, roof, .2, w, 0, 31.5, -2); rf.rotation.x = -.35;
    for (let i = 0; i < 7; i++) { const ax = -30 + i * 10; box(1.8, 11, 1.8, stone, .2, w, ax - 5, 5.5, 1); const a = new THREE.Mesh(new THREE.TorusGeometry(4, .9, 6, 16, PI), stone); a.position.set(ax, 11, 1); w.add(a); box(8, 11, .3, mat(0x2a2018), 0, w, ax, 5.5, -.2);
      const win = box(3.4, 6, .3, mat(0xfff0c8, { emissive: 0xffd890, emissiveIntensity: .6 }), .1, w, ax, 20, .1); const ac = new THREE.Mesh(new THREE.CircleGeometry(1.7, 12, 0, PI), win.material); ac.position.set(ax, 23, .3); w.add(ac); box(4.2, .5, 1.2, stone, .1, w, ax, 16.8, .5); } box(70, 1.2, 2.4, stone, .1, w, 0, 13, 0.6);
    for (let i = 0; i < 3; i++) banner(w, -20 + i * 20, 28, .5, 0, 1); }
  // hiedra en las esquinas, fuente central, árboles, bancos, farolas
  const ivyM = mat(0x2a6a2a, { roughness: .9 }); const r = RNG(8); for (let i = 0; i < 220; i++) { const s = r() < .5 ? -1 : 1; const l = sphere(.7 + r() * .6, ivyM, g, s * (B - .5 - r() * 2), r() * 22, -B + 1 + r() * 10, 6, 4); l.scale.set(.5, 1, 1); }
  const ft = G(g, 0, 0, 4); const bw = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.4, 2, 32), stone); bw.position.y = 1; ft.add(bw); const wt = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, .2, 32), new THREE.MeshPhysicalMaterial({ color: 0x4a9ab8, roughness: .05, transmission: .2 })); wt.position.y = 1.8; ft.add(wt);
  cyl(1, 1.4, 6, stone, 12, ft, 0, 4, 0); const top = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 1.2, 1, 16), stone); top.position.y = 7.4; ft.add(top); const oak = G(ft, 0, 8, 0); cyl(.3, .4, 2.4, gold(), 8, oak, 0, 1.2, 0); sphere(1.4, gold(), oak, 0, 3, 0, 12, 8);
  const drops = Array.from({ length: 24 }, (_, i) => sphere(.12, new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, roughness: .05, transmission: .5 }), ft, 0, 0, 0, 6, 4)); UPD.push(T => drops.forEach((d, i) => { const k = (T * .9 + i / 24) % 1, a = i / 24 * 6.283; d.position.set(Math.cos(a) * (2.4 + k * 3.5), 7.8 + k * 2.6 - k * k * 8, Math.sin(a) * (2.4 + k * 3.5)); }));
  for (const [x, z] of [[-20, 18], [20, 18], [-22, -14], [22, -14]]) { const t = G(g, x, 0, z); cyl(.8, 1.1, 9, mat(0x5a3a22, { roughness: 1 }), 8, t, 0, 4.5, 0); for (let k = 0; k < 7; k++) sphere(3.4 + (k % 3), mat([0x3a8a3a, 0x4a9a3a, 0x2a7a32][k % 3], { roughness: .9 }), t, Math.sin(k * 2.4) * 2.6, 11 + Math.cos(k * 1.7) * 2, Math.cos(k * 2.4) * 2.6, 10, 8); const gp = plane(9, 9, grass, t, 0, .04, 0); gp.scale.setScalar(.9); }
  for (const [x, z, ry] of [[-12, 16, 0], [12, 16, 0]]) { const b = G(g, x, 0, z); b.rotation.y = ry; box(7, .4, 2, mat(0x8a5a3a), .1, b, 0, 2.2, 0); box(7, 2, .3, mat(0x8a5a3a), .1, b, 0, 3.6, -.9); for (const s of [-1, 1]) box(.3, 2.2, 2, mat(0x2a2a2a, { metalness: .6 }), .05, b, s * 3.2, 1.1, 0); }
  // Schwarzes Brett: tablón de corcho con papeles, el más grande con las cuotas
  const sb = G(g, -B + 3.2, 0, 14); sb.rotation.y = PI / 2; box(12, 8, .5, mat(0x3a2a1a), .2, sb, 0, 7, 0); box(11, 7, .3, mat(0xc89a5a, { roughness: 1 }), .1, sb, 0, 7, .3); for (const s of [-1, 1]) box(.5, 4, .5, mat(0x3a2a1a), .1, sb, s * 5, 2, 0);
  const papers = []; const rr = RNG(3); for (let i = 0; i < 8; i++) { const p = box(1.8 + rr(), 2.2, .05, mat([0xffffff, 0xfff6a0, 0xa8d8ff, 0xffc8d8][i % 4], { roughness: .9 }), 0, sb, -4.2 + (i % 4) * 2.6, 8.6 - Math.floor(i / 4) * 3.4, .5); p.rotation.z = (rr() - .5) * .2; papers.push(p); }
  const odds = textPlane(5.2, 3.8, 520, 380, (c, w, h) => { c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 70); txt(c, 'WETTQUOTEN', w / 2, 38, 52, '#ffffff'); txt(c, 'FINALE', w / 2, 112, 44, '#1a1a1a');
    txt(c, 'FALK', 130, 210, 64, '#7a1424'); txt(c, 'GLÜCKSPILZ', 390, 210, 46, '#1f4a32'); txt(c, '1', 130, 310, 110, '#1a1a1a'); txt(c, ':', 260, 300, 90, '#1a1a1a'); txt(c, '50', 390, 310, 110, '#d8202a'); }); odds.position.set(0, 7.4, .62); sb.add(odds);
  sphere(.15, mat(0xd8202a), sb, -2.4, 9.1, .6, 6, 4); sphere(.15, mat(0xd8202a), sb, 2.4, 9.1, .6, 6, 4);
  shade(g); return { g, sb, SBP: V(X - B + 3.8, 7.4, 14), B }; }

// ================= CASTILLO DE LA ACADEMIA (exterior) sobre la colina, con la ciudad abajo =================
export async function burg(scene, X) { const g = G(scene, X); const stone = await pbrMat('stone_wall_04', 10, { color: 0xe8dcc8 }), stone2 = await pbrMat('mossy_brick', 6, { color: 0xd8d0c0 }), roof = await pbrMat('roof_slates_02', 6, { color: 0x7a8aa8 }), grass = await pbrMat('leafy_grass', 80), path = await pbrMat('cobblestone_pavement', 8, { color: 0xe0d8c8 });
  grass.color.setHex(0x8ac070); plane(3000, 3000, grass, g, 0, -.05, 0);
  // colina: varios montículos suaves
  for (const [x, z, r, h] of [[0, -40, 140, 26], [-90, 40, 80, 10], [110, 20, 90, 12]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 16, 0, PI * 2, 0, PI / 2), grass); m.scale.y = h / r; m.position.set(x, -.5, z); m.receiveShadow = true; g.add(m); }
  const C = G(g, 0, 25, -60);
  // torreón central con almenas y ventanas encendidas
  box(60, 44, 40, stone, .4, C, 0, 22, 0); battl(C, 0, 44, 0, 60, 40, stone);
  const winM = mat(0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 1.4 }); for (let f = 0; f < 3; f++) for (let i = 0; i < 6; i++) { const w = box(3, 6, .4, winM, .1, C, -22.5 + i * 9, 10 + f * 12, 20.1); const a = new THREE.Mesh(new THREE.CircleGeometry(1.5, 12, 0, PI), winM); a.position.set(-22.5 + i * 9, 13 + f * 12, 20.35); C.add(a); box(3.8, .5, 1, stone, .1, C, -22.5 + i * 9, 6.8 + f * 12, 20.4); }
  // puerta grande de madera con escudo dorado
  box(12, 16, 2, stone2, .3, C, 0, 8, 20.5); box(8, 12, .6, mat(0x5a3a1e, { roughness: .8 }), .1, C, 0, 6, 21.4); const ga = new THREE.Mesh(new THREE.CircleGeometry(4, 16, 0, PI), mat(0x5a3a1e)); ga.position.set(0, 12, 21.5); C.add(ga); const bc = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), crestM()); bc.position.set(0, 23, 20.6); C.add(bc);
  // cuatro torres redondas con tejados cónicos y banderas + una torre alta
  for (const [x, z, r, h] of [[-34, 22, 7, 56], [34, 22, 7, 56], [-34, -22, 7.5, 62], [34, -22, 7.5, 62], [12, -6, 6, 82]]) { const t = cyl(r, r + .6, h, stone, 24, C, x, h / 2, z); battlR(C, x, h, z, r + 1, stone); const cn = new THREE.Mesh(new THREE.ConeGeometry(r + 1.8, r * 2.6, 24), roof); cn.position.set(x, h + 2.4 + r * 1.3, z); C.add(cn); flag(C, x, h + 2.4 + r * 2.6, z, 1);
    for (let k = 0; k < 4; k++) { const a = k * PI / 2 + .4; const w = box(1.6, 3.6, .4, winM, .1, C, x + Math.cos(a) * (r + .05), h * .55 + k * 3, z + Math.sin(a) * (r + .05)); w.rotation.y = -a + PI / 2; } }
  for (let i = 0; i < 4; i++) banner(C, -18 + i * 12, 40, 20.6, 0, 1.6);
  // camino con escalones y faroles; murallas
  const road = plane(14, 140, path, g, 0, .1, 40); road.rotation.z = 0; for (let i = 0; i < 12; i++) { const x = (i % 2 ? 1 : -1) * 9, z = 100 - i * 11; cyl(.3, .4, 8, mat(0x1a1a1a, { metalness: .6 }), 8, g, x, 4 + Math.max(0, 25 - (z + 30) * .2) * 0, z); sphere(.9, mat(0xffe8b0, { emissive: 0xffc870, emissiveIntensity: 2 }), g, x, 8.4, z, 10, 8); }
  for (const s of [-1, 1]) { box(4, 12, 90, stone2, .3, g, s * 46, 31, -40); battl(g, s * 46, 37, -40, 4, 90, stone2); }
  // árboles en la colina y casas de la ciudad abajo (tejados rojos) para profundidad
  const r = RNG(21); for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 70 + r() * 160; const x = Math.cos(a) * d, z = Math.sin(a) * d - 20; if (Math.abs(x) < 20 && z > 0) continue; const t = G(g, x, 0, z); cyl(.7, 1, 8, mat(0x5a3a22), 6, t, 0, 4, 0); const k = new THREE.Mesh(new THREE.ConeGeometry(5 + r() * 2, 16 + r() * 6, 8), mat([0x2a6a32, 0x3a7a3a, 0x2a5a2a][i % 3], { roughness: .9 })); k.position.y = 14; t.add(k); }
  const rt = await pbrMat('clay_roof_tiles', 2), pl = [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 }));
  for (let i = 0; i < 50; i++) { const x = -260 + (i % 10) * 52 + r() * 10, z = 170 + Math.floor(i / 10) * 40 + r() * 10; if (Math.abs(x) < 26) continue; const h = G(g, x, 0, z); h.rotation.y = (r() - .5) * .4; box(20, 16, 16, pl[i % 6], .2, h, 0, 8, 0); const rf = new THREE.Mesh(new THREE.ConeGeometry(15, 10, 4), rt); rf.rotation.y = PI / 4; rf.position.y = 21; rf.scale.set(1, 1, .8); h.add(rf);
    for (let k = 0; k < 3; k++) box(2.4, 3, .3, mat(0x3a4a5a, { roughness: .2 }), .05, h, -6 + k * 6, 9, 8.1); }
  shade(g); return { g, C, GATE: V(X, 25, -60 + 22) }; }
function battl(p, x, y, z, w, d, m) { const n = Math.floor(w / 3), k = Math.floor(d / 3); for (let i = 0; i <= n; i++) for (const s of [-1, 1]) box(1.6, 2.4, 1.6, m, .1, p, x - w / 2 + i * w / n, y + 1.2, z + s * d / 2); for (let i = 0; i <= k; i++) for (const s of [-1, 1]) box(1.6, 2.4, 1.6, m, .1, p, x + s * w / 2, y + 1.2, z - d / 2 + i * d / k); }
function battlR(p, x, y, z, r, m) { box(0, 0, 0, m, 0, p, 0, 0, 0); const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.4, 24), m); ring.position.set(x, y + .7, z); p.add(ring); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; box(1.4, 2, 1.4, m, .1, p, x + Math.cos(a) * r, y + 2.4, z + Math.sin(a) * r); } }

// ================= KIRCHE con la torre torcida (en la plaza de la ciudad) =================
export async function kirche(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const stone = await pbrMat('stone_wall_04', 6, { color: 0xe8dcc8 }), roof = await pbrMat('red_slate_roof_tiles_01', 4), cu = mat(0x6ab0a0, { roughness: .5, metalness: .4 });
  box(26, 22, 50, stone, .3, g, 0, 11, -30); const rf = new THREE.Mesh(new THREE.ConeGeometry(22, 16, 4), roof); rf.rotation.y = PI / 4; rf.scale.set(1, 1, 2.1); rf.position.set(0, 30, -30); g.add(rf);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const w = box(.4, 10, 4, mat(0x5a7ab8, { emissive: 0x3a5a9a, emissiveIntensity: .4, roughness: .2 }), .1, g, s * 13.1, 12, -44 + i * 9); }
  // torre: pivote en la base (se inclina y cae)
  const piv = G(g, 0, 0, 0); box(14, 60, 14, stone, .3, piv, 0, 30, 0); for (let f = 0; f < 3; f++) box(15, 1, 15, stone, .1, piv, 0, 14 + f * 18, 0);
  for (const s of [-1, 1]) for (const a of [0, 1]) { const o = box(a ? .4 : 3.4, 7, a ? 3.4 : .4, mat(0x1a1410), .1, piv, a ? s * 7.05 : 0, 50, a ? 0 : s * 7.05); }
  const clk = G(piv, 0, 40, 7.2); const cf = new THREE.Mesh(new THREE.CircleGeometry(3.6, 32), mat(0xfafaf0)); clk.add(cf); const cr = new THREE.Mesh(new THREE.TorusGeometry(3.6, .3, 6, 32), gold()); clk.add(cr); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; box(.25, .7, .1, mat(0x1a1a1a), 0, clk, Math.sin(a) * 3, Math.cos(a) * 3, .1); }
  const h1 = box(.3, 2.6, .1, mat(0x1a1a1a), 0, clk, 0, 1.2, .2); const h2 = box(.3, 1.8, .1, mat(0x1a1a1a), 0, clk, .6, .4, .2); h2.rotation.z = -1;
  const sp = new THREE.Mesh(new THREE.ConeGeometry(9, 30, 8), cu); sp.position.y = 75; piv.add(sp); cyl(.2, .2, 6, gold(), 6, piv, 0, 93, 0); box(2.6, .3, .3, gold(), 0, piv, 0, 94, 0);
  shade(g); g.userData.tilt = (a, side = 1) => { piv.rotation.z = -a * side; }; g.userData.tilt(.12); return g; }
