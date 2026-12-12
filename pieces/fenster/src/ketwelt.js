// KETTE — mundo: cielo sin suelo, la cadena de 1.200 personas colgando de la raíz de una isla flotante, mar de niebla, y (al final) la pradera.
// Coordenadas: la persona n (1..1200) cuelga en P[n]; la 1 agarra la raíz en y≈0; la 1.200 está abajo del todo (y≈-5000).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { rock } from './ebwelt.js';
const PI = Math.PI;
const noOut = o => { o.traverse(m => m.userData.noOutline = true); return o; };

// ---------- cielos propios ----------
export function addSkies(SKIES) {
  // malva-rosa (la mañana de la cadena), [top, mid, hor, sunDir, sunCol, cloud, cCol, cShade, haze]
  SKIES.rosa = [[.22, .2, .52], [.74, .52, .74], [1, .8, .74], [.35, .18, -1], [1, .78, .62], .68, [1, .92, .94], [.62, .5, .72], .38];
  SKIES.lila = [[.14, .12, .4], [.5, .36, .66], [.92, .66, .74], [-.3, .12, -1], [1, .66, .58], .6, [.96, .84, .92], [.48, .38, .62], .42];
  SKIES.nacht = [[.02, .03, .12], [.08, .08, .26], [.22, .2, .42], [.3, .5, -.6], [.6, .66, 1], .3, [.34, .34, .54], [.1, .1, .2], .2];
  SKIES.klar = [[.08, .3, .8], [.36, .62, .96], [.86, .92, 1], [-.35, .62, -.7], [1, .97, .9], .55, [1, 1, 1], [.6, .66, .78], .12];
}

// ---------- la cadena ----------
export const N = 1200;
const SH = 1.47, SHY = 3.87, ARM = 2.25;           // hombro (x, y) y largo del brazo (sin escala)
export function chainLayout(scaleOf = n => .9) {
  const P = [], U = [], S = [], A = [];             // posición, lado del brazo de arriba (−1 izq, 1 der), escala, ángulos
  const dz = 1.8;
  P[1] = V(0, 0, 0); U[1] = 1; S[1] = scaleOf(1);
  for (let n = 2; n <= N; n++) {
    S[n] = scaleOf(n); U[n] = -U[n - 1];
    const sA = S[n - 1], s = S[n];
    const x = P[n - 1].x + U[n] * SH * (sA - s), z = P[n - 1].z + dz;   // el de arriba siempre detrás (no tapa la cara del de abajo)
    const reach = ARM * (sA + s) * .96, ddz = P[n - 1].z - z, dy = Math.sqrt(Math.max(1, reach * reach - ddz * ddz));
    // mi hombro de arriba a dy por debajo del hombro de abajo del de arriba
    const y = P[n - 1].y + SHY * sA - dy - SHY * s;
    P[n] = V(x, y, z);
  }
  // ángulos de brazo (rotación x del hombro): arriba hacia el de arriba, abajo hacia el de abajo
  for (let n = 1; n <= N; n++) {
    let up = PI, dn = 0;
    if (n > 1) { const vz = P[n - 1].z - P[n].z, vy = (P[n - 1].y + SHY * S[n - 1]) - (P[n].y + SHY * S[n]); up = Math.atan2(vz, -vy); }
    if (n < N) { const vz = P[n + 1].z - P[n].z, vy = (P[n + 1].y + SHY * S[n + 1]) - (P[n].y + SHY * S[n]); dn = Math.atan2(vz, -vy); }
    A[n] = { up, dn };
  }
  return { P, U, S, A };
}
// pose de colgado: brazo U[n] arriba, el otro abajo (agarrando al de abajo), piernas sueltas que se balancean
export function hangPose(C, n, T, o = {}) {
  const up = C.A[n].up, dn = n < N && !o.libre ? C.A[n].dn : (o.dnFree ?? .12), sw = Math.sin(T * 1.3 + n * .7);
  const p = { lLx: .12 + sw * .08, lRx: .05 - sw * .08, lLk: .18, lRk: .12, headY: Math.sin(T * .7 + n) * .25, headX: o.headX ?? -.12, lean: .03 };
  if (C.U[n] > 0) { p.aRx = up; p.aRz = .04; p.aRe = .05; p.aLx = dn; p.aLz = .04; p.aLe = .08; }
  else { p.aLx = up; p.aLz = .04; p.aLe = .05; p.aRx = dn; p.aRz = .04; p.aRe = .08; }
  return p;
}

// figuras lejanas (InstancedMesh): torso, cabeza, piernas y brazo arriba, en colores
export function chainFar(scene, C) {
  const g = new THREE.Group(); scene.add(g); const r = RNG(77);
  const SH_ = [0xd84a3a, 0x3a6ad8, 0xf6c83a, 0x3ab86a, 0xe87ab0, 0x8a5ad8, 0xff8a3a, 0x2ab8c8, 0xf4f4f4, 0x6a4a2a, 0x1a2a4a, 0xc83a6a];
  const SK_ = [0xf6d2b8, 0xe8b890, 0xc8905a, 0x8a5a3a, 0xf0c8a0];
  const PA_ = [0x2a3a6a, 0x3a3a44, 0x6a4a2a, 0x1a1a22, 0x4a6a8a];
  const mk = (geo, cols) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .7 }), N + 1); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(m); return m; };
  const torso = mk(new THREE.BoxGeometry(2, 2.05, 1.05)), head = mk(new THREE.BoxGeometry(1.32, 1.25, 1.2)), legs = mk(new THREE.BoxGeometry(1.95, 2.0, 1.0)), armU = mk(new THREE.BoxGeometry(.9, 2.3, .9)), armD = mk(new THREE.BoxGeometry(.9, 2.3, .9));
  const hair = mk(new THREE.BoxGeometry(1.4, .5, 1.3));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), Sc = new THREE.Vector3(), Pp = new THREE.Vector3();
  const cols = []; for (let n = 1; n <= N; n++) cols[n] = { s: SH_[Math.floor(r() * SH_.length)], k: SK_[Math.floor(r() * SK_.length)], p: PA_[Math.floor(r() * PA_.length)], h: [0x2a1a10, 0x6a3a1a, 0xd8b060, 0x111111, 0x9a9aa0, 0xa8401a][Math.floor(r() * 6)] };
  const C3 = new THREE.Color();
  function setAll(hideA = 0, hideB = -1, T = 0) {
    for (let n = 1; n <= N; n++) {
      const s = C.S[n], p = C.P[n], hide = n >= hideA && n <= hideB, k = hide ? 0 : s, sw = Math.sin(T * 1.3 + n * .7) * .03;
      const put = (mesh, x, y, z, rx = 0, rz = 0) => { E.set(rx, 0, rz); Q.setFromEuler(E); Sc.set(k, k, k); Pp.set(p.x + x * s, p.y + y * s, p.z + z * s); M.compose(Pp, Q, Sc); mesh.setMatrixAt(n, M); };
      put(torso, 0, 3.07, 0, 0, sw); put(head, 0, 4.76, 0); put(hair, 0, 5.4, 0); put(legs, 0, 1.0, .1, .1);
      const u = C.U[n]; put(armU, u * SH, SHY + 1.1, 0, PI - C.A[n].up); put(armD, -u * SH, SHY - 1.1, 0, -C.A[n].dn);
    }
    for (const m of [torso, head, legs, armU, armD, hair]) m.instanceMatrix.needsUpdate = true;
  }
  for (let n = 1; n <= N; n++) { const c = cols[n]; torso.setColorAt(n, C3.setHex(c.s)); armU.setColorAt(n, C3.setHex(c.s)); armD.setColorAt(n, C3.setHex(c.s)); head.setColorAt(n, C3.setHex(c.k)); legs.setColorAt(n, C3.setHex(c.p)); hair.setColorAt(n, C3.setHex(c.h)); }
  for (const m of [torso, head, legs, armU, armD, hair]) { m.setMatrixAt(0, new THREE.Matrix4().makeScale(0, 0, 0)); m.instanceColor.needsUpdate = true; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; }
  setAll(); noOut(g);
  return { g, setAll };
}

// ---------- la isla flotante con el árbol y sus raíces (arriba de la cadena) ----------
export function insel(scene, top) {
  const g = new THREE.Group(); g.position.copy(top); scene.add(g);
  const earth = mat(0x6a4630, { roughness: .95 }), grass = mat(0x5a9a3a, { roughness: .9 }), bark = mat(0x5a3a22, { roughness: .9 });
  // roca: cono invertido de piedras
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, r = 16 + (i % 3) * 4; rock(g, Math.cos(a) * r, 10 - (i % 4) * 2, Math.sin(a) * r, 9 + (i % 3) * 2, 0x7a6a5a, i + 3); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + .3, r = 8 + (i % 2) * 4; rock(g, Math.cos(a) * r, -2 - (i % 3) * 3, Math.sin(a) * r, 8 + (i % 2) * 2, 0x6a5a4a, i + 30); }
  rock(g, 0, -12, 0, 8, 0x5a4a3a, 61);
  const top_ = cyl(26, 22, 6, earth, 40, g, 0, 16, 0); const gr = cyl(26.5, 26.5, 1.4, grass, 40, g, 0, 19.4, 0);
  // árbol enorme
  const tr = cyl(4.5, 6.5, 40, bark, 18, g, 0, 40, 0);
  const crown = new THREE.Group(); crown.position.set(0, 62, 0); g.add(crown);
  const LC = [0x4a8a32, 0x5aa03a, 0x3a7a2a, 0x6ab042, 0xe87aa0];
  for (let i = 0; i < 26; i++) { const r = RNG(i + 9), a = r() * PI * 2, d = r() * 20, y = r() * 14 - 4; const b = sphere(7 + r() * 6, mat(LC[i % 5 === 4 ? 4 : i % 4], { roughness: .85 }), crown, Math.cos(a) * d, y, Math.sin(a) * d, 14, 10); b.scale.y = .8; }
  // raíces colgando (tubos curvos) — la 0 es la que agarra el número 1
  const roots = [], RM = mat(0x4a2e1a, { roughness: .9 });
  for (let i = 0; i < 16; i++) {
    const r = RNG(i * 3 + 1), a = i ? r() * PI * 2 : -PI / 2, d = i ? 4 + r() * 14 : 2.0, len = i ? 14 + r() * 26 : 30;
    const p0 = V(Math.cos(a) * d, 0, Math.sin(a) * d), p1 = V(Math.cos(a) * d * .6 + (r() - .5) * 4, -len * .5, Math.sin(a) * d * .6 + (r() - .5) * 4), p2 = i ? V(p1.x + (r() - .5) * 6, -len, p1.z + (r() - .5) * 6) : V(0 - top.x + 1.47 * .9, -top.y + SHY * .9 + ARM * .9 + 1.4, 0 - top.z);
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]); const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, i ? .9 - r() * .4 : 1.0, 8), RM); tube.castShadow = true; tube.userData.root0 = !i; g.add(tube); roots.push(curve);
    for (let k = 0; k < 3; k++) { const q = curve.getPoint(.4 + k * .2), b = V(q.x + (r() - .5) * 6, q.y - 3 - r() * 4, q.z + (r() - .5) * 6); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([q, q.clone().lerp(b, .5).add(V(0, 1, 0)), b]), 8, .3, 6), RM)); }
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, roots };
}

// ---------- mar de niebla (debajo de la cadena) ----------
export function nebelMeer(scene, y, tex) {
  const g = new THREE.Group(); scene.add(g); const r = RNG(5); const items = [];
  for (let i = 0; i < 160; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 900, m = new THREE.SpriteMaterial({ map: tex, color: i % 3 ? 0xf4e8f0 : 0xd8c8e0, transparent: true, opacity: .9, depthWrite: false, fog: false });
    const s = new THREE.Sprite(m); const sz = 120 + r() * 160; s.scale.set(sz * 1.6, sz * .3, 1); s.position.set(Math.cos(a) * d, y - 12 + (r() - .5) * 10, Math.sin(a) * d); s.userData.noOutline = true; g.add(s); items.push(s); }
  // capa plana que tapa del todo lo de abajo
  const t = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(244,232,240,1)'); gr.addColorStop(.75, 'rgba(236,222,234,1)'); gr.addColorStop(1, 'rgba(236,222,234,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const plano = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, color: 0xffffff })); plano.rotation.x = -PI / 2; plano.position.y = y - 6; g.add(plano); plano.userData.noOutline = true;
  return { g, sprites: items, plano, tint(hex) { items.forEach((s, i) => s.material.color.setHex(i % 3 ? hex : new THREE.Color(hex).multiplyScalar(.85).getHex())); plano.material.color.setHex(hex); } };
}

// ---------- la pradera (debajo de la niebla) ----------
export function wiese(scene, y, pbrGrass) {
  const g = new THREE.Group(); g.position.y = y; scene.add(g);
  const gm = new THREE.MeshStandardMaterial({ color: 0x9ad070, roughness: 1, ...(pbrGrass || {}) });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), gm); ground.rotation.x = -PI / 2; ground.receiveShadow = true; g.add(ground);
  // matas de hierba y flores (instanciadas)
  const r = RNG(41), nb = 9000; const blade = new THREE.ConeGeometry(.12, 1.1, 3); blade.translate(0, .55, 0);
  const bl = new THREE.InstancedMesh(blade, mat(0x5aa03a, { roughness: .8 }), nb); const M = new THREE.Matrix4(), C = new THREE.Color();
  for (let i = 0; i < nb; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 160; M.makeRotationFromEuler(new THREE.Euler((r() - .5) * .5, r() * 6, (r() - .5) * .5)); M.scale(V(1, .6 + r() * 1.2, 1)); M.setPosition(Math.cos(a) * d, 0, Math.sin(a) * d); bl.setMatrixAt(i, M); bl.setColorAt(i, C.setHSL(.24 + r() * .08, .55, .3 + r() * .2)); }
  g.add(bl);
  const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(.28, 6, 4), new THREE.MeshStandardMaterial({ roughness: .6 }), 1400); const FC = [0xffffff, 0xffd23f, 0xff7ab0, 0xb07aff, 0xff5a4a];
  for (let i = 0; i < 1400; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 150; M.makeTranslation(Math.cos(a) * d, .9 + r() * .4, Math.sin(a) * d); fl.setMatrixAt(i, M); fl.setColorAt(i, C.setHex(FC[i % 5])); }
  g.add(fl);
  // árboles lejanos
  const trunk = mat(0x5a3a22), leaf = [0x4a8a32, 0x5aa03a, 0x3a7a2a];
  for (let i = 0; i < 40; i++) { const a = r() * PI * 2, d = 180 + r() * 400, t = new THREE.Group(); t.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); g.add(t); const s = 3 + r() * 3; cyl(.8 * s, 1.1 * s, 6 * s, trunk, 8, t, 0, 3 * s, 0); sphere(4.5 * s, mat(leaf[i % 3], { roughness: .85 }), t, 0, 8 * s, 0, 12, 8); }
  noOut(g); g.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  return { g };
}

// ---------- atrezo ----------
export function akkordeon() { const g = new THREE.Group(); const red = mat(0xc8202a, { roughness: .35, metalness: .1 }), wh = mat(0xf4f0e8, { roughness: .4 }), bk = mat(0x1a1a1a, { roughness: .4 });
  box(1.2, 2.6, 2.2, red, .15, g, -1.6, 0, 0); box(1.2, 2.6, 2.2, red, .15, g, 1.6, 0, 0);
  for (let k = 0; k < 7; k++) box(.26, 2.5, 2.1, k % 2 ? mat(0x1a1a1a) : mat(0xf0e8d8), .05, g, -.8 + k * .27, 0, 0);
  for (let k = 0; k < 9; k++) box(.36, .22, .3, k % 2 ? bk : wh, .03, g, -2.25, -1 + k * .25, .9);
  for (let k = 0; k < 12; k++) sphere(.1, mat(0xf4f0e8), g, 2.25, -1 + (k % 6) * .4, -.4 + Math.floor(k / 6) * .5, 6, 4);
  box(4.6, .14, .3, mat(0xd9a531, { metalness: .8, roughness: .2 }), .03, g, 0, 1.36, .9); return g; }
export function rolex() { const g = new THREE.Group(); const gold = mat(0xe0b040, { metalness: .95, roughness: .18 }), steel = mat(0xc8ccd4, { metalness: .95, roughness: .15 });
  const c = cyl(.9, .9, .4, gold, 32, g, 0, 0, 0); c.rotation.x = PI / 2;
  const face = new THREE.Mesh(new THREE.CircleGeometry(.72, 40), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, '#1e6a4a'); gr.addColorStop(1, '#0a3a26'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f4e8c0'; for (let k = 0; k < 12; k++) { const a = k / 12 * PI * 2; x.save(); x.translate(w / 2 + Math.sin(a) * 100, h / 2 - Math.cos(a) * 100); x.rotate(a); x.fillRect(-5, -14, 10, 28); x.restore(); }
    x.strokeStyle = '#f4e8c0'; x.lineWidth = 8; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + 50, h / 2 - 40); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 - 20, h / 2 - 85); x.stroke();
    x.fillStyle = '#f4e8c0'; x.font = '700 22px sans-serif'; x.textAlign = 'center'; x.fillText('♛', w / 2, h / 2 - 40); }), roughness: .2, metalness: .2 })); face.position.z = .21; g.add(face);
  const bez = new THREE.Mesh(new THREE.TorusGeometry(.8, .1, 8, 40), gold); bez.position.z = .2; g.add(bez);
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) box(.9, .34, .28, k % 2 ? gold : steel, .06, g, 0, s * (1.05 + k * .36), -.05);
  return g; }
export function foto(i) { const r = RNG(i * 7 + 3); const t = canvasTex(160, 190, (c, w, h) => { c.fillStyle = '#f8f4ec'; c.fillRect(0, 0, w, h); const gr = c.createLinearGradient(0, 0, 0, 150); gr.addColorStop(0, ['#9ac8f0', '#f0c890', '#c8a0d8'][i % 3]); gr.addColorStop(1, ['#6aa86a', '#d88a5a', '#8a6ab0'][i % 3]); c.fillStyle = gr; c.fillRect(12, 12, w - 24, 140);
    c.fillStyle = '#f0c8a8'; c.beginPath(); c.arc(w / 2, 70, 22, 0, 7); c.fill(); c.fillStyle = ['#c8c8d0', '#6a3a1a', '#2a1a10'][i % 3]; c.fillRect(w / 2 - 24, 44, 48, 14); c.fillStyle = ['#d84a6a', '#3a6ad8', '#e8a030'][i % 3]; c.fillRect(w / 2 - 30, 94, 60, 60);
    c.fillStyle = '#3a2a1a'; c.font = 'italic 16px serif'; c.textAlign = 'center'; c.fillText(['Anna 1961', 'Für immer', 'Unser Tag'][i % 3], w / 2, 176); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.9), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .6 })); m.userData.noOutline = true; return m; }
// escalera de cuerda (al final): desde la cadena hasta la pradera
export function leiter(h = 60) { const g = new THREE.Group(); const rope = mat(0xb8905a, { roughness: .95 }), wood = mat(0x8a5a32, { roughness: .8 });
  for (const s of [-1, 1]) cyl(.15, .15, h, rope, 6, g, s * 1.4, -h / 2, 0); for (let k = 0; k < h / 1.6; k++) box(3.0, .25, .4, wood, .05, g, 0, -k * 1.6 - .8, 0); return g; }
// estrellas para la noche (puntos lejanos)
export function sterne(scene) { const n = 1600, pos = new Float32Array(n * 3), r = RNG(3); for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * PI * 2, s = Math.sqrt(1 - u * u); pos.set([Math.cos(a) * s * 9000, Math.abs(u) * 9000 - 1200, Math.sin(a) * s * 9000], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xe8ecff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: .9, depthWrite: false })); p.frustumCulled = false; p.renderOrder = -9; p.userData.noAO = true; p.userData.noOutline = true; scene.add(p); return p; }
