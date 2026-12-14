// DIE LANGEN: cuelgan de una nube; cuerpo largo y fino hacia abajo, cabeza redonda con ojos grandes (párpados que se cierran),
// brazos larguísimos con manos de dedos largos. Variantes: 'normal', 'dick' (der Dicke), 'schlaefer' (gorro de dormir), 'herbert' (bigote).
// También: augenHimmel (miles de pares de ojos / estrellas, instanciados) y haengende (700 figuras colgando de hilos).
import { THREE, mat, box, cyl, sphere, RNG, lerp, clamp } from './engine.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const SKIN = { normal: 0x9e96c2, dick: 0x938cb8, schlaefer: 0xa49cc6, herbert: 0x988fbc };

function wolke(p, s = 1, seed = 1) { const r = RNG(seed); const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, emissive: 0xffffff, emissiveIntensity: .08 }); const g = G(p);
  for (let k = 0; k < 11; k++) { const a = k / 11 * PI * 2, d = k ? 7 + r() * 6 : 0; const sp = sphere((6 + r() * 5) * (k ? 1 : 1.4), m, g, Math.cos(a) * d * s, (r() * 3 + (k ? 0 : 3)) * s, Math.sin(a) * d * .7 * s, 14, 10); sp.scale.setScalar(s); sp.scale.y *= .7; sp.castShadow = false; sp.userData.noOutline = true; }
  return g; }

// arm: grupo en el hombro, colgando hacia -y; seg: largo de cada tramo
function brazo(p, x, y, m, len, s) { const sh = G(p, x, y, 0); const up = cyl(.9 * s, .7 * s, len, m, 10, sh, 0, -len / 2, 0); const el = G(sh, 0, -len, 0); sphere(.75 * s, m, el, 0, 0, 0, 10, 8);
  cyl(.7 * s, .55 * s, len, m, 10, el, 0, -len / 2, 0); const hand = G(el, 0, -len, 0); const pm = sphere(1.3 * s, m, hand, 0, -.6 * s, 0, 12, 10); pm.scale.set(1, 1.2, .6);
  const fingers = []; for (let k = 0; k < 4; k++) { const f = G(hand, (k - 1.5) * .55 * s, -1.6 * s, 0); const a = cyl(.22 * s, .16 * s, 3.2 * s, m, 6, f, 0, -1.6 * s, 0); const b = G(f, 0, -3.2 * s, 0); cyl(.16 * s, .08 * s, 2.6 * s, m, 6, b, 0, -1.3 * s, 0); f.rotation.z = (k - 1.5) * .12; fingers.push([f, b]); }
  const th = G(hand, 1.2 * s, -.8 * s, .3 * s); cyl(.22 * s, .12 * s, 2.4 * s, m, 6, th, 0, -1.2 * s, 0); th.rotation.z = .6;
  return { sh, el, hand, fingers, len }; }

export function makeLanger(scene, kind = 'normal', o = {}) {
  const root = G(scene), s = o.s ?? 1, col = SKIN[kind] ?? SKIN.normal, m = new THREE.MeshStandardMaterial({ color: col, roughness: .62, metalness: .02 });
  const fat = kind === 'dick' ? 1.6 : 1, Lb = (o.len ?? 26) * s;
  const cloud = wolke(root, 1.15 * s * (kind === 'dick' ? 1.2 : 1), (o.seed ?? 3));
  const body = G(root, 0, -2 * s, 0); const neck = cyl(1.6 * s * fat, 2.3 * s * fat, Lb, m, 14, body, 0, -Lb / 2, 0);
  const belly = sphere(3.2 * s * fat, m, body, 0, -Lb + 1 * s, 0, 16, 12); belly.scale.set(1, 1.15, .9);
  const headG = G(body, 0, -Lb - 5.4 * s * (kind === 'dick' ? 1.1 : 1), 0); const R = 5.4 * s * (kind === 'dick' ? 1.15 : 1);
  const head = sphere(R, m, headG, 0, 0, 0, 28, 22); head.scale.set(1, .96, .94);
  // ojos con párpados (superior e inferior), pupilas
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .25 }), black = new THREE.MeshStandardMaterial({ color: 0x0c0a12, roughness: .2 });
  const EYES = []; for (const sx of [-1, 1]) { const e = G(headG, sx * R * .4, R * .12, R * .8); const w = sphere(R * .27, white, e, 0, 0, 0, 18, 14); w.scale.set(1, 1.18, .55);
    const pu = sphere(R * .14, black, e, 0, -R * .02, R * .1, 14, 10); pu.scale.set(1, 1.15, .5); const gl = sphere(R * .045, white, pu, R * .05, R * .06, R * .1, 8, 6);
    const lidGeo = new THREE.SphereGeometry(R * .3, 18, 10, 0, PI * 2, 0, PI / 2); const up = new THREE.Mesh(lidGeo, m), lo = new THREE.Mesh(lidGeo, m); up.scale.set(1, 1.18, .62); lo.scale.set(1, 1.18, .62); lo.rotation.x = PI; e.add(up, lo);
    up.userData.noOutline = lo.userData.noOutline = true; EYES.push({ e, pu, up, lo }); }
  // boca (arco) y cejas
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(R * .22, R * .035, 6, 18, PI * .8), black); mouth.position.set(0, -R * .38, R * .9); mouth.rotation.z = PI + PI * .1; headG.add(mouth);
  const BROWS = [-1, 1].map(sx => { const b = box(R * .36, R * .07, R * .06, black, .02, headG, sx * R * .4, R * .52, R * .88); return b; });
  // brazos larguísimos: hombros justo encima de la cabeza
  const armLen = (o.arm ?? 17) * s; const aL = brazo(headG, -R * .95, R * .55, m, armLen, s), aR = brazo(headG, R * .95, R * .55, m, armLen, s);
  // accesorios
  if (kind === 'schlaefer') { const cap = G(headG, 0, R * .78, -R * .05); const c = new THREE.Mesh(new THREE.ConeGeometry(R * .85, R * 1.6, 18), new THREE.MeshStandardMaterial({ color: 0x3a5ab8, roughness: .8 })); c.position.y = R * .6; c.rotation.z = -.5; cap.add(c);
    for (const y of [.1, .5]) { const st = new THREE.Mesh(new THREE.TorusGeometry(R * (.8 - y * .5), R * .07, 6, 20), mat(0xf4f4f4)); st.rotation.x = PI / 2; st.position.set(-y * R * .5, y * R * 1.1, 0); cap.add(st); } sphere(R * .22, mat(0xf4f4f4), cap, -R * .75, R * 1.15, 0, 10, 8); }
  if (kind === 'herbert') { for (const sx of [-1, 1]) { const mu = sphere(R * .2, mat(0x2a1a14, { roughness: .8 }), headG, sx * R * .2, -R * .22, R * .93, 10, 8); mu.scale.set(1.6, .6, .6); mu.rotation.z = sx * .25; } }
  root.traverse(x => { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } });
  const L = { root, cloud, body, headG, head, EYES, mouth, BROWS, aL, aR, R, kind, s, m, Lb };
  return L; }

// estado del Langer en el instante T: { lid 0 abierto .. 1 cerrado, look:[x,y], sway, reachL/reachR: 0..1 (brazo hacia delante),
//   point: Vector3 (el brazo derecho apunta ahí), brow: -1 triste .. 1 enfado, smile }
export function langerAt(L, T, st = {}) { const sd = (L.kind.length * 1.3) + (st.seed ?? 0), sw = st.sway ?? 1;
  L.root.rotation.z = Math.sin(T * .7 + sd) * .03 * sw; L.root.rotation.x = Math.sin(T * .53 + sd * 2) * .025 * sw;
  L.headG.rotation.set(Math.sin(T * .9 + sd) * .05 * sw + (st.nod ?? 0), Math.sin(T * .6 + sd) * .08 * sw + (st.turn ?? 0), Math.sin(T * .8 + sd) * .05 * sw);
  const lid = clamp(st.lid ?? (L.kind === 'schlaefer' ? .55 : 0)), lk = st.look ?? [Math.sin(T * .4 + sd) * .3, 0];
  for (const E of L.EYES) { E.up.rotation.x = lerp(-1.55, 0, lid); E.lo.rotation.x = PI + lerp(1.4, 0, lid); E.pu.position.x = lk[0] * L.R * .1; E.pu.position.y = -L.R * .02 + lk[1] * L.R * .1; }
  const br = st.brow ?? 0; L.BROWS.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * br * .35; b.position.y = L.R * (.52 - Math.abs(br) * .04 - lid * .1); });
  L.mouth.scale.setScalar(st.smile ?? 1);
  const arm = (A, k, side) => { const ph = T * 1.1 + sd + side; A.sh.rotation.set(-(k * 1.2) + Math.sin(ph) * .06 * sw, 0, side * (.05 + Math.sin(ph * .8) * .03 * sw)); A.el.rotation.set(-(k * .4) + Math.sin(ph + 1) * .08 * sw, 0, 0);
    A.fingers.forEach(([f, b], i) => { b.rotation.x = .2 + Math.sin(T * 2 + i + side) * .12 * sw; }); };
  arm(L.aL, st.reachL ?? 0, -1); arm(L.aR, st.reachR ?? 0, 1);
  if (st.point) { L.root.updateMatrixWorld(true); const sh = L.aR.sh, wp = sh.getWorldPosition(new THREE.Vector3()), dir = st.point.clone().sub(wp).normalize();
    const pq = new THREE.Quaternion(); sh.parent.getWorldQuaternion(pq); dir.applyQuaternion(pq.invert()); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); sh.quaternion.copy(q); L.aR.el.rotation.set(0, 0, 0);
    L.aR.fingers.forEach(([f, b], i) => { f.rotation.x = i === 1 ? 0 : 1.2; b.rotation.x = i === 1 ? 0 : 1.4; }); }
}
export function placeLanger(L, x, y, z, ry = 0, s = 1) { L.root.visible = true; L.root.position.set(x, y, z); L.root.rotation.set(0, ry, 0); L.root.scale.setScalar(s); }
// punto de la cara (para encuadrar): devuelve Vector3 mundo
export const faceOf = L => { L.root.updateMatrixWorld(true); return L.headG.getWorldPosition(new THREE.Vector3()); };

// ---------- cielo de ojos / estrellas ----------
// n pares en una cúpula de radio R alrededor de un centro; mode: k 0 = estrellas (puntos), 1 = ojos abiertos; near 0..1 (se acercan)
export function augenHimmel(scene, n = 2600) { const g = G(scene); const r = RNG(77);
  const wg = new THREE.SphereGeometry(1, 10, 8), pg = new THREE.SphereGeometry(1, 8, 6);
  const W_ = new THREE.InstancedMesh(wg, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false }), n * 2), P_ = new THREE.InstancedMesh(pg, new THREE.MeshBasicMaterial({ color: 0x050308, fog: false }), n * 2);
  W_.userData.noOutline = P_.userData.noOutline = true; W_.frustumCulled = P_.frustumCulled = false; g.add(W_, P_);
  const D = []; for (let i = 0; i < n; i++) { const a = r() * PI * 2, el = .06 + Math.pow(r(), .8) * 1.45; D.push({ a, el, s: .8 + r() * .7, ph: r() * 6, blink: r() }); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  function set(T, k = 1, near = 0, center = new THREE.Vector3(), count = n, R0 = 420) { g.visible = true; const R = lerp(R0, R0 * .32, near); let j = 0;
    for (let i = 0; i < n; i++) { const d = D[i]; const on = i < count; const ce = Math.cos(Math.min(d.el, 1.45)), se = Math.sin(Math.min(d.el, 1.45)); const rr = R * (1 - near * .25 * Math.sin(T * .4 + d.ph) * 0);
      const pos = new THREE.Vector3(center.x + Math.cos(d.a) * ce * rr, center.y + se * rr * .62 + 18, center.z + Math.sin(d.a) * ce * rr);
      const toC = center.clone().sub(pos).normalize(); q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), toC); const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
      const bl = (Math.sin(T * 1.3 + d.ph * 3) > .985) ? .15 : 1; const es = d.s * (on ? 1 : 0) * R / 420 * 2.6;
      for (const sx of [-1, 1]) { p.copy(pos).addScaledVector(right, sx * es * 1.25 * k);
        sc.set(es * lerp(.45, 1, k), es * lerp(.45, 1.25, k) * (k > .5 ? bl : 1), es * .3); m4.compose(p, q, sc); W_.setMatrixAt(j, m4);
        const ps = k > .3 ? es * .5 * clamp((k - .3) / .4) : 0; sc.set(ps, ps * 1.2, ps * .3); p.addScaledVector(toC, es * .2); m4.compose(p, q, sc); P_.setMatrixAt(j, m4); j++; } }
    W_.instanceMatrix.needsUpdate = P_.instanceMatrix.needsUpdate = true; }
  g.visible = false; return { g, set }; }

// ---------- 700 figuras colgando de hilos ----------
export function haengende(scene, n = 700) { const g = G(scene); const r = RNG(55); const parts = [];
  const add = (w, h, d, x, y, z) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); parts.push(b); };
  add(1.32, 1.25, 1.2, 0, 4.75, 0); add(2, 2.05, 1.05, 0, 3.1, 0); for (const s of [-1, 1]) { add(.9, 2.2, .9, s * 1.47, 3.0, 0); add(.95, 2.05, 1, s * .5, 1.0, 0); }
  const geo = mergeGeometries(parts); const IM = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0x2a1e3e, roughness: .8 }), n); IM.frustumCulled = false;
  const str = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03, .03, 1, 3), new THREE.MeshBasicMaterial({ color: 0x6a5a8a }), n); str.frustumCulled = false; g.add(IM, str);
  const D = []; for (let i = 0; i < n; i++) D.push({ x: (r() - .5) * 520, z: -40 - r() * 420, y: 40 + r() * 120, ph: r() * 6, s: .8 + r() * .5 });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  function set(T, cx = 0, cz = 0) { g.visible = true; D.forEach((d, i) => { const sw = Math.sin(T * .8 + d.ph) * .08; q.setFromEuler(new THREE.Euler(0, d.ph, sw)); m4.compose(new THREE.Vector3(cx + d.x, d.y, cz + d.z), q, new THREE.Vector3(d.s, d.s, d.s)); IM.setMatrixAt(i, m4);
    const L = 220 - d.y; m4.compose(new THREE.Vector3(cx + d.x, d.y + 5.4 * d.s + L / 2, cz + d.z), new THREE.Quaternion(), new THREE.Vector3(1, L, 1)); str.setMatrixAt(i, m4); }); IM.instanceMatrix.needsUpdate = str.instanceMatrix.needsUpdate = true; }
  g.visible = false; return { g, set, IM }; }
