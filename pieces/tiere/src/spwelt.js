// SPUREN — mundo propio: huellas que brillan por colores (azul humanos, verde animales, blanco muertos, rojo «ellos»),
// Friedhof de noche con niebla, la gasolinera vieja, las vías del tren, la fábrica, el pinar (Kiefernwald) con el tronco caído,
// y las criaturas (los padres estirados: brazos hasta el suelo, piernas larguísimas, ojos rojos).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { pine } from './nsets.js';
import { txt } from './props.js';

const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const plane = (w, h, m, p, x, y, z, rx = -Math.PI / 2) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.rotation.x = rx; o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
export const glow = (c, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
const noise = (base, dots, n = 900, s = 256, seed = 3) => canvasTex(s, s, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = RNG(seed); for (let i = 0; i < n; i++) { c.fillStyle = dots[i % dots.length]; c.globalAlpha = .25 + r() * .5; const z = 1 + r() * 4; c.fillRect(r() * w, r() * h, z, z); } c.globalAlpha = 1; });
const rep = (t, a, b) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); t.anisotropy = 8; return t; };

// ---------- HUELLAS ----------
export const SPC = { blau: [.25, .85, 1.0], gruen: [.3, 1.0, .35], weiss: [.95, .98, 1.0], rot: [1.0, .1, .06] };
const RADT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
function shoeGeo() { const s = new THREE.Shape(); s.moveTo(0, -.5); s.bezierCurveTo(.21, -.5, .22, -.2, .15, -.08); s.bezierCurveTo(.12, .02, .24, .14, .23, .34); s.bezierCurveTo(.22, .56, -.22, .56, -.23, .34); s.bezierCurveTo(-.24, .14, -.12, .02, -.15, -.08); s.bezierCurveTo(-.22, -.2, -.21, -.5, 0, -.5);
  const g = new THREE.ShapeGeometry(s, 12); g.rotateX(-Math.PI / 2); return g; }
function pawGeo() { const parts = []; const pad = new THREE.CircleGeometry(.17, 18); parts.push(pad); for (const [x, y] of [[-.19, .2], [-.07, .3], [.07, .3], [.19, .2]]) { const t = new THREE.CircleGeometry(.07, 12); t.translate(x, y, 0); parts.push(t); }
  let pos = [], idx = [], off = 0; for (const g of parts) { const p = g.attributes.position.array; for (const v of p) pos.push(v); for (const i of g.index.array) idx.push(i + off); off += p.length / 3; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.rotateX(-Math.PI / 2); return g; }
// sistema de huellas: un pool instanciado por forma (zapato/pata) + halos aditivos. Se rellena en cada plano.
export function spurenSys(scene, N = 1400) {
  const mk = (geo) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 }), N); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); m.count = 0; m.frustumCulled = false; m.renderOrder = 3; m.userData.noOutline = true; scene.add(m); return m; };
  const shoe = mk(shoeGeo()), paw = mk(pawGeo());
  const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: RADT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), N * 2);
  halo.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 2 * 3), 3); halo.count = 0; halo.frustumCulled = false; halo.renderOrder = 2; halo.userData.noOutline = true; scene.add(halo);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
  const sys = { shoe, paw, halo, list: [shoe, paw, halo],
    clear() { shoe.count = paw.count = halo.count = 0; },
    // una huella suelta en (x, y, z) con giro ry, color (nombre o [r,g,b]), escala s, intensidad k (0..1 aparece), forma kind
    one(x, y, z, ry, col = 'blau', s = 1, k = 1, kind = 'shoe', hk = 1) { if (k <= 0) return; const m = kind === 'paw' ? paw : shoe; if (m.count >= N) return; const c = Array.isArray(col) ? col : SPC[col]; const it = 2.2 * k;
      E.set(0, ry, 0); Q.setFromEuler(E); P.set(x, y + .05, z); S.set(s * 1.25, 1, s * 1.25); M4.compose(P, Q, S); m.setMatrixAt(m.count, M4); C.setRGB(c[0] * it, c[1] * it, c[2] * it); m.setColorAt(m.count, C); m.count++;
      if (halo.count < N * 2) { P.set(x, y + .03, z); S.set(s * 2.6, 1, s * 3.2); M4.compose(P, Q, S); halo.setMatrixAt(halo.count, M4); const hh = .55 * k * hk; C.setRGB(c[0] * hh, c[1] * hh, c[2] * hh); halo.setColorAt(halo.count, C); halo.count++; } },
    // rastro a lo largo de una polilínea pts [[x,z],…]: paso stride, separación lateral side, escala s (número o función u→s),
    // reveal 0..1 (cuántas se ven, con fundido), fade: las más viejas se apagan; t: tiempo (parpadeo suave)
    trail(pts, o = {}) { const { col = 'blau', kind = 'shoe', stride = 1.5, side = .42, y = 0, reveal = 1, t = 0, seed = 1, hk = 1, flick = .12 } = o; const r = RNG(seed);
      let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
      const n = Math.max(1, Math.floor(L / stride)); let si = 0, acc = 0;
      for (let i = 0; i <= n; i++) { const u = i / n, d = u * L; while (si < seg.length - 1 && acc + seg[si] < d) { acc += seg[si]; si++; } const f = seg[si] ? (d - acc) / seg[si] : 0; const a = pts[si], b = pts[si + 1] || a;
        const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f, ry = Math.atan2(b[0] - a[0], b[1] - a[1]); const sd = (i % 2 ? 1 : -1) * side * (typeof o.s === 'function' ? o.s(u) : (o.s ?? 1));
        const k = Math.min(1, Math.max(0, (reveal - u) * n / 2.5 + 1)) * (o.fade ? Math.min(1, .25 + u * 1.2) : 1) * (1 - flick + flick * Math.sin(t * 6 + i * 1.7));
        const sc = typeof o.s === 'function' ? o.s(u) : (o.s ?? 1);
        sys.one(x + Math.cos(ry) * sd, y, z - Math.sin(ry) * sd, ry + (r() - .5) * .14, col, sc, reveal >= 1 ? k : (u <= reveal ? k : 0), kind, hk); } },
    commit() { for (const m of [shoe, paw, halo]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.visible = m.count > 0; } } };
  return sys;
}

// ---------- FRIEDHOF (X): suelo de hierba oscura, caminos de grava, tumbas y cruces, verja de hierro, capilla, árboles pelados ----------
export function friedhof(scene, X) { const g = G(scene, X); const r = RNG(31);
  plane(600, 600, mat(0xffffff, { roughness: 1, map: rep(noise('#2c4a32', ['#22382a', '#3a5a3e', '#1a2a1e']), 80, 80) }), g, 0, 0, 0);
  const path = mat(0xffffff, { roughness: .9, map: rep(noise('#8a8478', ['#6a645a', '#a8a294', '#5a554c'], 1400), 4, 30) }); plane(7, 140, path, g, 0, .03, -30); plane(80, 6, path, g, 0, .04, -18);
  const st = [mat(0x8a8e98, { roughness: .8 }), mat(0x6a6e78, { roughness: .8 }), mat(0x9a9488, { roughness: .85 })]; const moss = mat(0x4a6a3a, { roughness: 1 });
  const GR = [];
  for (let row = 0; row < 7; row++) for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const x = s * (8 + k * 7 + (row % 2) * 2.5), z = 14 - row * 11 + r() * 2; const t = G(g, x, 0, z); t.rotation.y = (r() - .5) * .2; t.rotation.z = (r() - .5) * .08; const m = st[(row + k) % 3];
    const ty = (k + row * 3) % 4; if (ty === 0) { box(.7, 5.2, .6, m, .05, t, 0, 2.6, 0); box(3, .7, .6, m, .05, t, 0, 3.8, 0); } else if (ty === 1) { box(3.2, 4.2, .8, m, .5, t, 0, 2.1, 0); sphere(1.6, m, t, 0, 4.2, 0, 12, 8).scale.set(1, .6, .5); } else if (ty === 2) { box(3.6, 3, .9, m, .2, t, 0, 1.5, 0); box(3.8, .4, 1.1, m, .1, t, 0, 3.1, 0); } else { box(2.4, 2.4, .7, m, .3, t, 0, 1.2, 0); }
    box(3.6, .5, 6, mat(0x3a3028, { roughness: 1 }), .1, t, 0, .25, 3.4); box(3.4, .2, .4, moss, .05, t, 0, .5, .45); GR.push(t); }
  // verja de hierro y portón
  const iron = mat(0x1a1c22, { roughness: .5, metalness: .6 });
  for (let x = -60; x <= 60; x += 1.2) { if (Math.abs(x) < 5) continue; cyl(.08, .08, 5, iron, 5, g, x, 2.5, 26); sphere(.16, iron, g, x, 5.1, 26, 6, 4); } box(120, .2, .2, iron, 0, g, 0, 4.2, 26); box(120, .2, .2, iron, 0, g, 0, 1.2, 26);
  for (const s of [-1, 1]) { box(1.6, 7, 1.6, mat(0x6a645a), .1, g, s * 5.4, 3.5, 26); sphere(.9, mat(0x6a645a), g, s * 5.4, 7.6, 26, 10, 8); }
  // capilla al fondo
  const CH = G(g, 0, 0, -70); box(16, 13, 18, mat(0xd8d2c4, { roughness: .9 }), .2, CH, 0, 6.5, 0); const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, 12.5, 8, 4, 1, false, Math.PI / 4), mat(0x3a3a48, { roughness: .7 })); rf.scale.z = 1.15; rf.position.y = 17; CH.add(rf);
  box(5, 26, 5, mat(0xd8d2c4), .2, CH, 0, 13, 10); const sp = new THREE.Mesh(new THREE.ConeGeometry(3.8, 10, 4), mat(0x3a3a48)); sp.position.set(0, 31, 10); sp.rotation.y = Math.PI / 4; CH.add(sp); box(.3, 3, .3, mat(0xffd860), .05, CH, 0, 37.5, 10); box(1.8, .3, .3, mat(0xffd860), .05, CH, 0, 37.8, 10);
  for (const x of [-4.5, 4.5]) plane(2.2, 4.8, glow(0xffc070, 1.2), CH, x, 6, 9.06, 0); plane(3, 5.5, glow(0xffb050, .9), CH, 0, 4, 12.56, 0);
  // árboles pelados y faroles de tumba (velas)
  const bark = mat(0x2a2220, { roughness: 1 });
  for (let i = 0; i < 10; i++) { const x = (i % 2 ? 1 : -1) * (36 + r() * 16), z = 10 - i * 9; const t = G(g, x, 0, z); cyl(.5, .9, 12, bark, 6, t, 0, 6, 0); for (let k = 0; k < 5; k++) { const b = cyl(.12, .3, 6, bark, 5, t, 0, 8 + k * 1.2, 0); b.rotation.z = (k % 2 ? 1 : -1) * (.6 + r() * .4); b.rotation.y = r() * 6; b.position.x += Math.sin(b.rotation.z) * -3; } }
  const CAND = []; for (let i = 0; i < 10; i++) { const t = GR[(i * 5) % GR.length]; const c = sphere(.18, glow(0xffb050, 3), t, 1.2, .9, 2.2, 8, 6); c.scale.y = 1.6; cyl(.25, .25, .6, mat(0xb8202a), 8, t, 1.2, .5, 2.2); CAND.push(c); }
  return { g, GR, CH, CAND };
}

// ---------- RAND (X): la gasolinera vieja (abandonada, un tubo que parpadea), las vías del tren con cruce, la fábrica ----------
// Calle de asfalto a lo largo de z. Gasolinera en z ≈ 0 (lado -x), vías cruzando en z = -60, fábrica en z ≈ -160 (lado +x).
export function rand(scene, X) { const g = G(scene, X); const r = RNG(77);
  plane(1200, 1200, mat(0xffffff, { roughness: 1, map: rep(noise('#3a4a30', ['#2a3a24', '#4a5a3a', '#5a5a42']), 120, 120) }), g, 0, 0, 0);
  const asph = mat(0xffffff, { roughness: .45, metalness: .1, map: rep(noise('#2a2c30', ['#1e2024', '#3a3c42', '#26282c'], 1600), 4, 60) }); plane(16, 600, asph, g, 0, .03, -100);
  for (let z = 180; z > -380; z -= 10) box(.4, .02, 4, mat(0xd8d4c8), 0, g, 0, .06, z);
  // GASOLINERA (TANKSTELLE): techo con tubos, 2 surtidores, tienda con escaparate roto y cartel
  const T = G(g, -22, 0, 0); const conc = mat(0x8a8a86, { roughness: .9 }); plane(34, 30, conc, T, 0, .05, 0);
  for (const [x, z] of [[-10, -8], [10, -8], [-10, 8], [10, 8]]) { box(1, 9, 1, mat(0xd8d4cc), .1, T, x, 4.5, z); }
  box(26, 1.6, 22, mat(0xe8e2d4, { roughness: .6 }), .1, T, 0, 9.6, 0); box(26.4, .6, 22.4, mat(0xb8202a, { roughness: .5 }), .05, T, 0, 10.1, 0);
  const TUBES = []; for (const x of [-6, 0, 6]) { const tb = box(1.2, .2, 18, glow(0xd8f0ff, 1.2), .05, T, x, 8.7, 0); TUBES.push(tb); }
  for (const x of [-5, 5]) { const p = G(T, x, 0, 0); box(2, 4.4, 1.4, mat(0xc8c2b4, { roughness: .6 }), .3, p, 0, 2.2, 0); box(1.6, 1.2, .1, mat(0x1a1a22, { roughness: .2 }), .05, p, 0, 3.2, .72); const h = cyl(.08, .08, 2.4, mat(0x1a1a1a), 6, p, 1.1, 2, .3); h.rotation.z = .3; box(2.2, .5, 1.6, mat(0xb8202a), .1, p, 0, 4.6, 0); box(3, .5, 2.4, conc, .1, p, 0, .25, 0); }
  const shop = G(T, 0, 0, -22); box(22, 9, 12, mat(0xd8d0bc, { roughness: .9 }), .2, shop, 0, 4.5, 0); plane(14, 5, mat(0x0c1218, { roughness: .15, metalness: .4 }), shop, 0, 3.6, 6.03, 0);
  for (let k = 0; k < 7; k++) { const p = box(.8 + r() * 1.4, .06, .8 + r(), mat(0x6a7a88, { roughness: .2 }), 0, T, -4 + r() * 8, .07, -14 + r() * 3); p.rotation.y = r() * 3; }
  const sgn = textPlane(14, 2.6, 560, 104, (c, w, h) => { c.fillStyle = '#e8e2d4'; c.fillRect(0, 0, w, h); txt(c, 'TANKSTELLE', w / 2, h / 2 + 4, 64, '#b8202a'); }); sgn.position.set(0, 10.4, 6.1); shop.add(sgn);
  for (let k = 0; k < 3; k++) box(2.2, .4, .2, mat(0x5a3a22), .05, shop, -8 + k * 8, 1.4, 6.2).rotation.z = (r() - .5) * .5;   // tablas clavadas
  // poste con precio apagado
  const pole = G(T, 15, 0, 10); box(1, 16, 1, mat(0x5a5a5e), .1, pole, 0, 8, 0); box(6, 7, 1.2, mat(0xe8e2d4), .2, pole, 0, 16, 0); const pr = textPlane(5, 5.6, 200, 224, (c, w, h) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, w, h); txt(c, '1,89', w / 2, 60, 58, '#3a3a3a'); txt(c, '1,79', w / 2, 160, 58, '#3a3a3a'); }); pr.position.set(0, 15.6, .62); pole.add(pr);
  // maleza
  for (let k = 0; k < 40; k++) sphere(.6 + r() * 1.2, mat(r() < .5 ? 0x3a5a2a : 0x4a6a32, { roughness: 1 }), g, -40 + r() * 80 + (r() < .5 ? -30 : 30), .2, -40 + r() * 80, 7, 5).scale.y = .6;
  // VÍAS (BAHNGLEISE) cruzando a lo largo de x en z = -60: balasto, traviesas, carriles; cruz de San Andrés y señal roja
  const GL = G(g, 0, 0, -60); plane(600, 8, mat(0xffffff, { roughness: 1, map: rep(noise('#6a6258', ['#4a443c', '#8a8274', '#5a5248'], 2400), 60, 1) }), GL, 0, .1, 0);
  for (let x = -300; x <= 300; x += 1.6) box(.6, .25, 5.4, mat(0x4a3424, { roughness: 1 }), .02, GL, x, .25, 0);
  for (const z of [-1.5, 1.5]) box(600, .35, .25, mat(0x8a8e98, { roughness: .3, metalness: .8 }), .02, GL, 0, .55, z);
  const sig = G(GL, 9, 0, 6); box(.4, 7, .4, mat(0xf0ece4), .05, sig, 0, 3.5, 0); for (const s of [-1, 1]) { const b = box(5, .7, .15, mat(0xf0ece4), .05, sig, 0, 6.5, .2); b.rotation.z = s * .7; } for (const s of [-1, 1]) { const b = box(4.6, .35, .17, mat(0xd8202a), .02, sig, 0, 6.5, .22); b.rotation.z = s * .7; }
  const RED = sphere(.45, glow(0xff2a1a, 3), sig, 0, 4.4, .4, 10, 8);
  // FÁBRICA en z ≈ -160 (lado +x): naves con dientes de sierra, chimeneas, cartel
  const F = G(g, 40, 0, -170); const brick = mat(0xffffff, { roughness: .9, map: rep(canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#8a3a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a2418'; for (let y = 0; y < h; y += 16) { c.fillRect(0, y, w, 2); for (let x = (y / 16 % 2) * 16; x < w; x += 32) c.fillRect(x, y, 2, 16); } }), 6, 3) });
  box(50, 18, 40, brick, .2, F, 0, 9, 0); for (let k = 0; k < 5; k++) { const s = box(10, 1, 41, mat(0x4a4a52), .1, F, -20 + k * 10, 20.5, 0); s.rotation.z = .5; }
  for (const [x, h] of [[-14, 48], [12, 40]]) { cyl(2.2, 3, h, brick, 12, F, x, h / 2, -10); cyl(2.6, 2.6, 1.2, mat(0x3a3a3a), 12, F, x, h, -10); }
  for (let k = 0; k < 6; k++) plane(4.4, 3.6, glow(0xffd080, k % 2 ? .8 : .1), F, -20 + k * 8, 10, 20.06, 0);
  const fs = textPlane(20, 3.4, 600, 102, (c, w, h) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, w, h); txt(c, 'FABRIK', w / 2, h / 2 + 4, 70, '#f0e6c8'); }); fs.position.set(0, 15.2, 20.1); F.add(fs);
  // farolas viejas a lo largo de la carretera
  const LAMPS = []; for (let z = 60; z > -260; z -= 40) { const l = G(g, 10, 0, z); box(.4, 11, .4, mat(0x2a2c30, { metalness: .5 }), .05, l, 0, 5.5, 0); box(2.6, .3, .5, mat(0x2a2c30), .05, l, -1.2, 11, 0); const b = box(1.2, .3, .7, glow(0xffc070, 2.4), .05, l, -2.2, 10.8, 0); l.userData.bulb = b; LAMPS.push(l); }
  // pinos de fondo y bosque al final de la carretera
  for (let k = 0; k < 120; k++) { const a = r() * 6.283, d = 90 + r() * 200; pine(g, Math.cos(a) * d, Math.sin(a) * d - 120, 1.8 + r() * 1.6, r() < .5 ? 0x1a4a2a : 0x22522e); }
  return { g, T, TUBES, GL, RED, F, LAMPS, sig };
}

// ---------- KIEFERNWALD (X): pinar de noche. Claro en (0, -40) donde se transforman; camino de tierra desde z = 60; tronco caído en (−6, 6) ----------
export function kiefernwald(scene, X) { const g = G(scene, X); const r = RNG(99);
  plane(900, 900, mat(0xffffff, { roughness: 1, map: rep(noise('#3a3426', ['#2a2418', '#4a4030', '#2e3a22', '#5a4a30'], 1800), 90, 90) }), g, 0, 0, 0);
  const dirt = mat(0xffffff, { roughness: 1, map: rep(noise('#5a4a34', ['#4a3a28', '#6a5a40'], 1400), 2, 20) }); plane(8, 160, dirt, g, 0, .03, 10); const cl = new THREE.Mesh(new THREE.CircleGeometry(22, 32), dirt); cl.rotation.x = -Math.PI / 2; cl.position.set(0, .04, -40); cl.receiveShadow = true; g.add(cl);
  const bark = mat(0x4a3424, { roughness: 1 }), bark2 = mat(0x6a4a30, { roughness: 1 }); const nd = [mat(0x1e4a2a, { roughness: .95 }), mat(0x24542e, { roughness: .95 }), mat(0x1a3e24, { roughness: .95 })];
  const TREES = [];
  // pino alto: tronco largo desnudo + copa arriba (Kiefer)
  const kiefer = (x, z, s) => { const t = G(g, x, 0, z); t.scale.setScalar(s); cyl(.45, .7, 22, r() < .5 ? bark : bark2, 7, t, 0, 11, 0); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(4.2 - k * .7, 5.2, 7), nd[k % 3]); c.position.y = 19 + k * 2.6; c.castShadow = true; t.add(c); } t.rotation.y = r() * 6; TREES.push(t); return t; };
  for (let k = 0; k < 340; k++) { const x = (r() - .5) * 360, z = 120 - r() * 360; if (Math.abs(x) < 7 && z > -20) continue; if (Math.hypot(x, z + 40) < 24) continue; kiefer(x, z, .8 + r() * .5); }
  // helechos y arbustos
  for (let k = 0; k < 160; k++) { const x = (r() - .5) * 160, z = 80 - r() * 200; if (Math.abs(x) < 5 && z > -18) continue; if (Math.hypot(x, z + 40) < 20) continue; const b = sphere(.8 + r() * 1.2, nd[k % 3], g, x, .3, z, 7, 5); b.scale.y = .55; }
  // piedras
  for (let k = 0; k < 30; k++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + r() * 1.4, 0), mat(0x6a6a70, { roughness: 1, flatShading: true })); s.position.set((r() - .5) * 120, .3, 60 - r() * 160); s.rotation.set(r(), r(), r()); s.castShadow = s.receiveShadow = true; g.add(s); }
  // TRONCO CAÍDO (Baumstamm) junto al claro, en (−6, -14), a lo largo de x
  const LOG = G(g, -2, 0, -14); const lg = cyl(1.5, 1.7, 16, bark, 12, LOG, 0, 1.4, 0); lg.rotation.z = Math.PI / 2; const ring = cyl(1.4, 1.4, .1, mat(0xc8a070, { roughness: 1 }), 12, LOG, 8.05, 1.4, 0); ring.rotation.z = Math.PI / 2;
  for (let k = 0; k < 5; k++) { const b = cyl(.15, .3, 3, bark, 5, LOG, -6 + k * 3, 2.6, (k % 2 ? .6 : -.6)); b.rotation.x = (k % 2 ? 1 : -1) * .8; } for (let k = 0; k < 8; k++) sphere(.5, mat(0x3a6a2a), LOG, -7 + k * 2, 2.8, 0, 6, 4).scale.y = .4;
  // ramas secas en el suelo (la que pisa)
  const BRANCH = G(g, -6, 0, -8); { const b = cyl(.12, .18, 3.2, bark2, 5, BRANCH, 0, .2, 0); b.rotation.z = Math.PI / 2; const b2 = cyl(.08, .1, 1.2, bark2, 4, BRANCH, .6, .3, .4); b2.rotation.set(0, .8, 1.3); }
  // luciérnagas / ojos en el fondo (opcional)
  return { g, TREES, LOG, BRANCH, CL: V(0, 0, -40) };
}

// ---------- CRIATURA: estira a un personaje (k 0..1): brazos hasta el suelo, piernas larguísimas, cuerpo enorme, ojos rojos ----------
// Devuelve la altura de cadera para applyPose (hipY). Usar con actuar(..., { extra }) o applyPose directamente.
export function eyesRojos(ch) { if (ch.userData_eyes) return ch.userData_eyes; const gm = glow(0xff1206, 1.6); const hs = ch.spec.headScale || 1; const e = [];
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.3 * hs, .14 * hs, .05), gm); m.position.set(s * .26 * hs, .74 * hs, .63 * hs); m.visible = false; m.userData.noOutline = true; ch.head.add(m); e.push(m); }
  const l = new THREE.PointLight(0xff2010, 0, 14, 1.6); l.position.set(0, .7 * hs, 1.4 * hs); ch.head.add(l); ch.userData_eyes = { e, l }; return ch.userData_eyes; }
export function kreatur(ch, k, eyes = k, ka = k, kl = k) { const L = 1 + kl * 5.2, A = 1 + ka * 6.2, B = 1 + k * .7; const E = eyesRojos(ch);
  for (const leg of [ch.lL, ch.lR]) { leg.hp.scale.set(1 - kl * .35, L, 1 - kl * .35); leg.shoe.scale.y = 1 / L; }
  for (const arm of [ch.aL, ch.aR]) { arm.sh.scale.set(1 - ka * .35, A, 1 - ka * .35); arm.hand.scale.set(1 / (1 - ka * .35), 1 / A, 1 / (1 - ka * .35)); }
  ch.spine.scale.set(B, 1 + k * .25, B); ch.head.scale.setScalar(1 + k * .1);
  for (const m of E.e) m.visible = eyes > .05; E.l.intensity = eyes * 10;
  return 2.05 * L; }
export function unKreatur(ch) { for (const leg of [ch.lL, ch.lR]) { leg.hp.scale.set(1, 1, 1); leg.shoe.scale.y = 1; } for (const arm of [ch.aL, ch.aR]) { arm.sh.scale.set(1, 1, 1); arm.hand.scale.set(1, 1, 1); } ch.spine.scale.set(1, 1, 1); ch.head.scale.setScalar(1); if (ch.userData_eyes) { ch.userData_eyes.e.forEach(m => m.visible = false); ch.userData_eyes.l.intensity = 0; } }

// ---------- atrezo ----------
// móvil con linterna encendida (el flash del móvil): devuelve grupo con spot
export function handyLampe() { const g = new THREE.Group(); box(.9, 1.7, .12, mat(0x1a1a22, { roughness: .3, metalness: .4 }), .1, g, 0, 0, 0); const led = sphere(.09, glow(0xffffff, 4), g, .25, .62, -.08, 8, 6);
  const sp = new THREE.SpotLight(0xf4f8ff, 0, 60, .42, .55, 1.3); sp.position.set(.25, .62, -.1); sp.target.position.set(.25, .62, -10); g.add(sp, sp.target);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 10, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: .07, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); cone.rotation.x = Math.PI / 2; cone.position.set(.25, .62, -5.1); cone.userData.noOutline = true; g.add(cone);
  g.userData = { sp, cone, led }; return g; }
// cartel de la regla (dibujo infantil en la nevera): huellas rojas + «LAUF!»
export function regelZettel() { return textPlane(3, 3.6, 300, 360, (c, w, h) => { c.fillStyle = '#fbf6e8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8202a'; c.lineWidth = 6; txt(c, 'ROTE SPUREN', w / 2, 46, 34, '#d8202a'); for (let k = 0; k < 4; k++) { c.fillStyle = '#e8302a'; c.beginPath(); c.ellipse(90 + (k % 2) * 60, 110 + k * 45, 18, 30, 0, 0, 7); c.fill(); } txt(c, '= LAUF!', w / 2 + 50, 220, 40, '#1a1a22'); txt(c, 'NIEMALS', w / 2, 290, 40, '#1a1a22'); txt(c, 'FOLGEN!', w / 2, 330, 40, '#1a1a22'); }); }
// reloj de pared redondo (para «Punt ein Uhr»): set(h, m)
export function wanduhr() { const g = new THREE.Group(); const cv = document.createElement('canvas'); cv.width = cv.height = 256; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const f = new THREE.Mesh(new THREE.CircleGeometry(2, 48), new THREE.MeshStandardMaterial({ map: t, roughness: .4 })); f.position.z = .21; g.add(f); const rim = new THREE.Mesh(new THREE.TorusGeometry(2.05, .18, 8, 48), mat(0x2a2a30, { metalness: .5, roughness: .3 })); rim.position.z = .2; g.add(rim); cyl(2, 2, .4, mat(0xf4f0e8), 32, g, 0, 0, 0).rotation.x = Math.PI / 2;
  g.userData.set = (h, m) => { const c = cv.getContext('2d'); c.fillStyle = '#f8f4ea'; c.fillRect(0, 0, 256, 256); c.translate(128, 128); for (let i = 0; i < 12; i++) { c.save(); c.rotate(i / 12 * 6.283); c.fillStyle = '#1a1a22'; c.fillRect(-4, -118, 8, i % 3 ? 16 : 26); c.restore(); }
    const hand = (a, l, w, col) => { c.save(); c.rotate(a); c.fillStyle = col; c.fillRect(-w / 2, -l, w, l + 12); c.restore(); }; hand((h % 12 + m / 60) / 12 * 6.283, 62, 12, '#1a1a22'); hand(m / 60 * 6.283, 96, 8, '#1a1a22'); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill(); c.setTransform(1, 0, 0, 1, 0, 0); t.needsUpdate = true; };
  g.userData.set(1, 0); return g; }
