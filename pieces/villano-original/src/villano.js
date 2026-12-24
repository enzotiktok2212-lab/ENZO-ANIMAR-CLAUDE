// GRAF ZWÖLF — villano original. Máscara de acero gris en punta, sin boca, dos ojos de media luna, plumas de acero superpuestas, filigrana dorada y gema carmesí.
// Corona de agujas de reloj, abrigo blanco cruzado en diagonal con forro carmesí, cuello muy alto, hombreras de cristal roto, péndulo al cinturón.
import { THREE, mat, box, cyl, sphere, canvasTex, RNG } from './engine.js';
import { mk } from './props.js';
const PI = Math.PI, P = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, ...o });
export const GOLD = P(0xe9b23a, { metalness: .9, roughness: .24, clearcoat: .4 });
const WHITE = mat(0xf7f7fa, { roughness: .78 }), WHITE2 = mat(0xdfe0e8, { roughness: .82 }), RED = mat(0x9c1228, { roughness: .55, side: THREE.DoubleSide });
const BLACK = P(0x121016, { roughness: .16, clearcoat: 1, clearcoatRoughness: .06 });
const GLASS = P(0xc8203c, { roughness: .08, metalness: .1, clearcoat: 1, emissive: 0x7a0818, emissiveIntensity: .7, flatShading: true });
const CW = 1024, CH = 768;
const grietas = (c, col, w) => { const r = RNG(77); c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round';
  const rama = (x, y, a, n, g) => { for (let i = 0; i < n; i++) { const nx = x + Math.cos(a) * (26 + r() * 30), ny = y + Math.sin(a) * (26 + r() * 30); c.lineWidth = g * (1 - i / n * .75); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); if (r() < .34 && g > 4) rama(nx, ny, a + (r() < .5 ? -1 : 1) * (.6 + r() * .6), 3, g * .55); x = nx; y = ny; a += (r() - .5) * 1.1; } };
  rama(700, 40, 1.9, 9, 11 * w); rama(640, 330, 2.5, 6, 8 * w); rama(330, 760, -1.2, 5, 9 * w); rama(850, 520, 2.9, 5, 7 * w); rama(200, 120, .7, 4, 6 * w); };
const reloj = (c, x, y, R, col) => { c.strokeStyle = c.fillStyle = col; c.lineWidth = 11; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.lineWidth = i % 3 ? 6 : 12; c.beginPath(); c.moveTo(x + Math.sin(a) * R * .72, y - Math.cos(a) * R * .72); c.lineTo(x + Math.sin(a) * R * .88, y - Math.cos(a) * R * .88); c.stroke(); }
  c.lineWidth = 12; c.beginPath(); c.moveTo(x, y); c.lineTo(x - R * .12, y - R * .6); c.stroke(); c.lineWidth = 15; c.beginPath(); c.moveTo(x, y); c.lineTo(x - R * .3, y - R * .34); c.stroke(); c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); };
function mascara(o) {
  o.head.children.forEach(m => { m.visible = false; });
  const g = new THREE.Group(); o.head.add(g); o.props.mask = g;
  // cabeza cubierta por una malla negra; encima, la máscara de acero como pieza aparte
  const pr = [[0, -.02], [.3, 0], [.5, .1], [.61, .3], [.655, .6], [.65, .92], [.56, 1.14], [.34, 1.28], [0, 1.32]].map(p => new THREE.Vector2(...p));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 48), mat(0x17141c, { roughness: .9 })));
  const ACERO = { metalness: .82, roughness: .36, clearcoat: .25, clearcoatRoughness: .3 }, gs = (x, y, a, b) => Math.exp(-(x * x) / (a * a) - (y * y) / (b * b));
  const A = 1.2, half = y => A * Math.min(1, .3 + Math.pow(clamp01((y + .22) / .62), .75) * .72), clamp01 = k => Math.min(1, Math.max(0, k));
  // superficie: óvalo que acaba en punta en la barbilla, con nariz, ceja y pómulos en relieve
  const pt = (u, v, d = 0) => { const y = -.22 + v * 1.4, a = u * half(y), x0 = Math.sin(a); let r = .75 + d - .1 * Math.pow(clamp01((.3 - y) / .55), 2) - .06 * Math.pow(clamp01((y - .85) / .35), 2);
    r += .15 * gs(x0, y - .5, .1, .15) + .08 * gs(x0, y - .68, .07, .2) + .07 * gs(Math.abs(x0) - .42, y - .92, .3, .055) + .05 * gs(Math.abs(x0) - .5, y - .4, .16, .12) - .07 * gs(Math.abs(x0) - .42, y - .72, .2, .1) + .05 * gs(x0, y + .1, .14, .12);
    return new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r); };
  const dib = capa => canvasTex(CW, CH * 2, (c, w, h) => { const X = x => (x / 1.7 + .5) * w, Y = y => (1 - (y + .22) / 1.4) * h, oro = '#ffb52a';
    c.fillStyle = capa ? '#000' : '#a9adb5'; c.fillRect(0, 0, w, h);
    if (!capa) { const r = RNG(5); for (let i = 0; i < 900; i++) { c.strokeStyle = r() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(20,24,34,.08)'; c.lineWidth = 1 + r() * 2; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + r() * 150, y + (r() - .5) * 8); c.stroke(); }
      c.strokeStyle = '#4a4e58'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(X(-.62), Y(.34)); c.quadraticCurveTo(X(-.3), Y(.24), X(0), Y(.27)); c.quadraticCurveTo(X(.3), Y(.24), X(.62), Y(.34)); c.stroke(); }
    // ojo: media luna inclinada
    for (const s of [-1, 1]) { c.save(); c.translate(X(s * .3), Y(.7)); c.scale(s, 1); c.rotate(-.2); c.beginPath(); c.moveTo(-125, 25); c.quadraticCurveTo(10, -78, 150, -8); c.quadraticCurveTo(20, 74, -125, 25); c.closePath(); if (!capa) { c.fillStyle = '#08070a'; c.fill(); c.strokeStyle = '#3a3d46'; c.lineWidth = 9; c.stroke(); } c.clip();
    const q = c.createRadialGradient(12, 0, 4, 12, 0, 58); q.addColorStop(0, '#fff3c8'); q.addColorStop(.4, oro); q.addColorStop(1, '#7a1808'); c.fillStyle = q; c.beginPath(); c.arc(12, 0, 52, 0, 7); c.fill(); c.fillStyle = '#100406'; c.beginPath(); c.ellipse(12, 0, 10, 46, 0, 0, 7); c.fill(); c.restore(); }
    const vol = (x, y, R, d, n = 2.2) => { for (const s of [-1, 1]) { c.beginPath(); for (let i = 0; i <= 60; i++) { const k = i / 60, a = d + k * n * PI, r = R * (1 - k * .82); const px = X(s * (x + Math.cos(a) * r)), py = Y(y + Math.sin(a) * r); c[i ? 'lineTo' : 'moveTo'](px, py); } c.stroke(); } };
    for (const [col, lw, dx] of capa ? [['#5a3808', 5, 0]] : [['#3c4049', 11, .004], ['#e9b23a', 5, 0]]) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; vol(.2 + dx, .4, .075, 1.2); vol(.33 + dx, .33, .055, 2.6); vol(.1 + dx, .1, .075, 0); vol(.24 + dx, .17, .045, 2.2); vol(.09 + dx, 1.05, .05, 3.4);
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * .1), Y(.56)); c.quadraticCurveTo(X(s * .3), Y(.5), X(s * .56), Y(.66)); c.stroke(); } }
    // una sola grieta dorada, de la frente al ojo
    c.strokeStyle = capa ? '#e0901c' : oro; c.lineJoin = 'round'; c.lineWidth = 9; c.beginPath(); [[.12, 1.18], [.17, 1.08], [.11, 1.0], [.2, .92], [.17, .84]].forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); c.stroke(); });
  const N = 72, M = 72, PO = [], UV = [], IX = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const p = pt(i / N * 2 - 1, j / M); PO.push(p.x, p.y, p.z); UV.push(p.x / 1.7 + .5, j / M); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i; IX.push(p, p + 1, p + N + 1, p + 1, p + N + 2, p + N + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(PO, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setIndex(IX); geo.computeVertexNormals();
  const fm = P(0xffffff, { ...ACERO, side: THREE.DoubleSide, map: dib(0), emissive: 0xffffff, emissiveMap: dib(1), emissiveIntensity: 1 }), f = new THREE.Mesh(geo, fm); f.userData.noOutline = true; g.add(f); o.props.maskMat = fm;
  const ST = P(0x6f747e, { ...ACERO, roughness: .3 }), bd = []; for (let k = 0; k <= 30; k++) bd.push(pt(1, k / 30)); for (let k = 30; k >= 0; k--) bd.push(pt(-1, k / 30)); for (let k = 1; k < 8; k++) bd.push(pt(-1 + k / 4, 0)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bd, true), 160, .035, 8, true), ST));
  // plumas de acero superpuestas: abanico sobre las cejas y tres filas en las mejillas, con nervio dorado
  const pluma = (u, v, L, w, rot, m, alza) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(w, L * .35, w * .55, L * .75); sh.lineTo(0, L); sh.lineTo(-w * .55, L * .75); sh.quadraticCurveTo(-w, L * .35, 0, 0);
    const e = .012, a = pt(u, v), nx = pt(u + e, v).sub(pt(u - e, v)), ny = pt(u, v + e).sub(pt(u, v - e)), n = nx.clone().cross(ny).normalize(), q = new THREE.Group(); q.position.copy(a).addScaledVector(n, alza); q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(nx.clone().normalize(), n.clone().cross(nx).normalize(), n)); g.add(q);
    const h = new THREE.Group(); h.rotation.set(.12, 0, rot); q.add(h); const me = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .01, bevelSegments: 2 }), m); me.userData.noOutline = true; h.add(me);
    const ne = box(.01, L * .72, .012, GOLD, 0, h, 0, L * .46, .026); ne.userData.noOutline = true; for (const k of [.35, .5, .65]) for (const t of [-1, 1]) { const b = box(.006, w * .8, .008, ST, 0, h, t * w * .24, L * k, .024); b.rotation.z = -t * .8; b.userData.noOutline = true; } };
  const S2 = P(0x8d929c, { ...ACERO }), S3 = P(0xb4b8c0, { ...ACERO, roughness: .28 });
  for (const s of [-1, 1]) {
    for (let k = 0; k < 6; k++) pluma(s * (.16 + k * .125), .815 + k * .012, .2 + k * .022, .052, -s * (.25 + k * .17), k % 2 ? S2 : S3, .012 + k * .003);
    for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) pluma(s * (.93 - k * .15 - f * .03), .5 - f * .115 - k * .035, .19, .05, -s * (1.0 + f * .25), (f + k) % 2 ? S3 : S2, .012 + (2 - k) * .008);
  }
  // cresta central de la frente a la nariz y gema carmesí
  { const cr2 = []; for (let k = 0; k <= 12; k++) { const q = pt(0, .56 + k * .03); q.z += .012; cr2.push(q); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cr2), 40, .016, 8), GOLD)); const q = pt(0, .87), ge = new THREE.Mesh(new THREE.OctahedronGeometry(.075), GLASS); ge.scale.set(.75, 1.35, .6); ge.position.set(q.x, q.y, q.z + .035); g.add(ge); }
  // correas
  for (const y of [.42, .86]) { const c = new THREE.Mesh(new THREE.TorusGeometry(.67, .045, 8, 48, PI * 2 - 2.3), mat(0x5a2a22, { roughness: .7 })); c.rotation.set(PI / 2, 0, 1.15 - PI / 2 + PI); c.position.y = y; c.scale.z = 1.6; g.add(c); }
  // corona: aro + doce agujas, dos mucho más largas (la hora parada)
  const cr = new THREE.Group(); cr.position.y = 1.16; cr.rotation.x = -.1; g.add(cr); const aro = new THREE.Mesh(new THREE.TorusGeometry(.66, .075, 12, 48), GOLD); aro.rotation.x = PI / 2; cr.add(aro);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, L = i === 1 ? 1.75 : i === 10 ? 1.2 : .5 + (i % 2) * .22, h = new THREE.Group(); h.position.set(Math.sin(a) * .66, 0, Math.cos(a) * .66); h.rotation.set(Math.cos(a) * .24, a, 0, 'YXZ'); h.rotation.x = .24; cr.add(h);
    const s = new THREE.Shape(); s.moveTo(-.06, 0); s.lineTo(-.045, L * .55); s.lineTo(-.13, L * .68); s.lineTo(0, L); s.lineTo(.13, L * .68); s.lineTo(.045, L * .55); s.lineTo(.06, 0); h.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 }), GOLD)); }
}
const abrigo = sp => {
  box(2.16, 2.12, 1.2, WHITE, .16, sp, 0, 1.0, 0);
  const lap = box(.2, 2.35, .08, GOLD, .03, sp, .12, 1.02, .62); lap.rotation.z = -.36;           // cierre en diagonal
  const vu = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-.12, 1.98], [.92, 1.98], [.92, 1.2], [.52, 1.98]].map(p => new THREE.Vector2(...p)))), RED); vu.position.z = .635; sp.add(vu);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const b = cyl(.085, .085, .07, GOLD, 16, sp, .5 - i * .17 + s * .3 - .12, 1.75 - i * .42, .64); b.rotation.x = PI / 2; }
  box(2.24, .3, 1.28, mat(0x17141c, { roughness: .4 }), .08, sp, 0, .1, 0); const h = cyl(.24, .24, .1, GOLD, 24, sp, 0, .1, .68); h.rotation.x = PI / 2;
};
export function makeVillano(scene) {
  const o = mk(scene, { seed: 1212, scale: 1.12, noBelt: true, skin: 0x17141c, skinCss: '#17141c', shirt: 0xf7f7fa, shirt2: 0xf7f7fa, cuffs: 0xe9b23a, pants: 0x24202c, shoes: 0x17141c, sole: 0x9c1228, hair: 0x111111, hairBuild: () => {}, torsoDetail: abrigo });
  mascara(o);
  // faldones: cuatro paños que se abren por delante, forro carmesí
  const sk = new THREE.Group(); o.hips.add(sk); o.props.falda = sk;
  const pano = (a0, a1) => { const n = 14, V0 = [], I = [], U = []; for (let j = 0; j <= 8; j++) for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, k = j / 8, r = 1 + k * .42 + Math.sin(a * 9) * .05 * k; V0.push(Math.sin(a) * 1.13 * r, .1 - k * 1.95, Math.cos(a) * .74 * r); U.push(i / n, k); } for (let j = 0; j < 8; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i; I.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V0, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const f = new THREE.Mesh(g, mat(0xf7f7fa, { roughness: .78, side: THREE.FrontSide })), b = new THREE.Mesh(g, mat(0x9c1228, { roughness: .6, side: THREE.BackSide })); b.userData.noOutline = f.userData.noOutline = true; sk.add(f, b);
    const pts = []; for (let i = 0; i <= n; i++) pts.push(new THREE.Vector3(V0[(8 * (n + 1) + i) * 3], V0[(8 * (n + 1) + i) * 3 + 1], V0[(8 * (n + 1) + i) * 3 + 2])); sk.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .05, 8), GOLD)); };
  pano(.42, 1.75); pano(1.82, 3.1); pano(3.18, 4.46); pano(4.53, 5.86);
  // cuello alto abierto
  const cu = (r, m) => { const g = new THREE.CylinderGeometry(1.42 + r, .86 + r, 1.75, 40, 1, true, .85, PI * 2 - 1.7), c = new THREE.Mesh(g, m); c.position.set(0, 2.62, -.02); c.scale.z = .86; c.userData.noOutline = true; o.spine.add(c); return c; };
  cu(0, RED); cu(.05, WHITE); const bo = new THREE.Mesh(new THREE.TorusGeometry(1.445, .05, 8, 60, PI * 2 - 1.7), GOLD); bo.rotation.set(PI / 2, 0, 0); bo.scale.set(1, .86, 1); bo.rotation.z = PI / 2 - .85 - (PI * 2 - 1.7); bo.rotation.z = .85 - PI / 2 + PI; bo.visible = false; o.spine.add(bo);
  const P2 = []; for (let i = 0; i <= 40; i++) { const a = .85 + (PI * 2 - 1.7) * i / 40; P2.push(new THREE.Vector3(Math.sin(a) * 1.445, 3.495, Math.cos(a) * 1.445 * .86 - .02)); } o.spine.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2), 60, .05, 8), GOLD));
  // hombreras de cristal roto
  for (const [s, a] of [[-1, o.aL], [1, o.aR]]) { box(1.12, .3, 1.14, WHITE2, .12, a.sh, 0, .1, 0); [[.1, .62, 0, .2], [.36, .85, .22, .5], [.34, .5, -.26, .7], [-.12, .42, .28, -.1], [-.1, .5, -.3, .1]].forEach(([x, L, z, r], i) => { const c = new THREE.Mesh(new THREE.ConeGeometry(.2, L, 4 + i % 2), GLASS); c.position.set(s * x, .22 + L * .4, z); c.rotation.set(z * .9, i, -s * r); a.sh.add(c); }); }
  // péndulo
  const pe = new THREE.Group(); pe.position.set(-.62, .02, 1.02); o.hips.add(pe); cyl(.025, .025, .95, GOLD, 8, pe, 0, -.48, 0); const d = cyl(.24, .24, .07, GOLD, 28, pe, 0, -1.05, 0); d.rotation.x = PI / 2; const gm = cyl(.13, .13, .09, GLASS, 20, pe, 0, -1.05, .01); gm.rotation.x = PI / 2; o.props.pendulo = pe;
  o.root.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return o;
}
