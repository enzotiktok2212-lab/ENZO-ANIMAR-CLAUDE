// GRAF ZWÖLF — villano original. Porcelana negra con grietas doradas y un solo ojo; el otro es una esfera de reloj parada.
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
  const pr = [[0, -.1], [.3, -.08], [.52, .04], [.66, .26], [.72, .6], [.71, .95], [.6, 1.2], [.36, 1.34], [0, 1.38]].map(p => new THREE.Vector2(...p));
  const casco = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 64), BLACK); g.add(casco);
  // el dibujo se proyecta de frente sobre la porcelana, así sigue la curva
  const dib = brillo => canvasTex(CW, CH, c => { if (!brillo) { c.fillStyle = '#141118'; c.fillRect(0, 0, CW, CH); } else { c.fillStyle = '#000'; c.fillRect(0, 0, CW, CH); }
    const oro = '#ffc23c'; grietas(c, oro, 1); reloj(c, 320, 345, 140, oro);
    c.save(); c.translate(700, 350); c.rotate(.14); c.scale(1.5, 1.5); if (!brillo) { c.fillStyle = '#050407'; c.beginPath(); c.ellipse(0, 0, 118, 66, 0, 0, 7); c.fill(); }
    const gr = c.createRadialGradient(0, 0, 4, 0, 0, 56); gr.addColorStop(0, '#fff6d0'); gr.addColorStop(.35, '#ffb52a'); gr.addColorStop(1, '#8a1408'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill(); c.fillStyle = '#120608'; c.beginPath(); c.ellipse(0, 0, 10, 38, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#141118'; c.beginPath(); c.moveTo(540, 215); c.lineTo(880, 285); c.lineTo(880, 230); c.lineTo(540, 180); c.fill();   // párpado pesado
    c.strokeStyle = oro; c.lineWidth = 9; c.beginPath(); c.moveTo(545, 235); c.lineTo(870, 300); c.stroke();
    c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(410, 610); c.quadraticCurveTo(520, 634, 640, 588); c.stroke(); });
  const geo = new THREE.LatheGeometry(new THREE.SplineCurve(pr.map(p => new THREE.Vector2(p.x + .008, p.y))).getPoints(40), 48, -1.05, 2.1), pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 1.3 + .5, (pos.getY(i) - .08) / 1.15);
  const fm = P(0xffffff, { map: dib(0), emissive: 0xffffff, emissiveMap: dib(1), emissiveIntensity: .85, roughness: .16, clearcoat: 1, clearcoatRoughness: .06 }), f = new THREE.Mesh(geo, fm); f.userData.noOutline = true; g.add(f); o.props.maskMat = fm;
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
