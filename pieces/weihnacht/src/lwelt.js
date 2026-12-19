// LINIE — mundo propio: la «Lindenstraße», calle de pueblo con una LÍNEA ROJA pintada por el medio.
// Izquierda (x < 0): el lado de los conejos (casas en tonos naranja/rosa, guirnaldas naranjas, puesto de zanahorias, campo de zanahorias detrás).
// Derecha (x > 0): el lado de las patatas (casas amarillas, guirnaldas amarillas y rojas, la Pommesbude, campo de patatas detrás).
// Al fondo, sobre la línea, MI CASA: mitad zanahoria (naranja) y mitad patata (amarilla), la línea sube por la fachada y el tejado.
// Interiores: mi cuarto (la cama partida por la línea). Detrás de mi casa: jardín donde se muda el vecino nuevo.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree, bench } from './props.js';
import { FONT } from './sets.js';
import { giebelHaus, LITWIN } from './xwelt.js';
import { shade, glowM, laterne } from './nsets.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
const soilT = () => noiseTex('#6a4a2a', ['#5a3a1e', '#7a5634', '#4e321a', '#8a6440'], 4200, 2, 1);
const glassM = () => new THREE.MeshPhysicalMaterial({ color: 0x2a4058, roughness: .06, metalness: .35, clearcoat: 1 });

// ---------- línea roja (pintura sobre adoquín, con borde blanco fino) ----------
const lineT = () => canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#e8141e'; c.fillRect(0, 0, w, h); const r = RNG(4); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${r() > .5 ? '255,90,90' : '120,0,0'},${.15 + r() * .2})`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 1 + r() * 3); } c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h); }, true);

// ---------- guirnalda de banderines entre a y b ----------
function bunting(par, a, b, n, cols, sag = 2.5) { const g = G(par); const p = k => new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * PI) * sag, a[2] + (b[2] - a[2]) * k);
  const pts = Array.from({ length: 24 }, (_, i) => p(i / 23)); const cur = new THREE.CatmullRomCurve3(pts); const rope = new THREE.Mesh(new THREE.TubeGeometry(cur, 40, .06, 5), mat(0xf4f0e8)); g.add(rope);
  const sh = new THREE.Shape(); sh.moveTo(-.9, 0); sh.lineTo(.9, 0); sh.lineTo(0, -2.1); sh.closePath(); const geo = new THREE.ShapeGeometry(sh);
  for (let i = 0; i < n; i++) { const k = (i + .5) / n, q = p(k); const f = new THREE.Mesh(geo, mat(cols(k, i), { roughness: .7, side: THREE.DoubleSide })); f.position.copy(q); f.lookAt(q.x + (b[2] - a[2]), q.y, q.z - (b[0] - a[0])); f.rotation.z += Math.sin(i * 2.1) * .06; g.add(f); }
  return g; }

// ---------- mi casa: mitad zanahoria / mitad patata, sobre la línea (centro en x = 0, fachada a +z) ----------
function meinHaus(par, x, z, M) { const g = G(par, x, 0, z); const wid = 30, d = 18, h = 18, fz = d / 2;
  const L = mat(0xf08a3a, { roughness: .85 }), R = mat(0xf6d04a, { roughness: .85 });
  box(wid / 2, h, d, L, 0, g, -wid / 4, h / 2, 0);
  // mitad derecha hueca (se ve por dentro cuando cae la pared): fachada, fondo, techo, suelo y muebles
  { const IN = mat(0xfff0b8, { roughness: .9 }); box(wid / 2, h, .6, R, 0, g, wid / 4, h / 2, fz - .3); box(wid / 2, h, .6, IN, 0, g, wid / 4, h / 2, -fz + .3); box(wid / 2, .6, d, R, 0, g, wid / 4, h - .3, 0); box(.4, h, d, IN, 0, g, .2, h / 2, 0);
    box(wid / 2 - .6, .3, d - 1.2, mat(0xb08458, { roughness: .7 }), 0, g, wid / 4, 1.5, 0); box(wid / 2 - .6, .2, d - 1.2, IN, 0, g, wid / 4, 9.2, 0);
    box(5, 2.2, 2.4, mat(0xd82a2a, { roughness: .8 }), .2, g, 8, 2.7, -6.5); box(5, 2.4, .8, mat(0xd82a2a, { roughness: .8 }), .2, g, 8, 4.4, -7.6); box(3, .3, 2, mat(0x8a5a32), .05, g, 8, 3.2, -2.4);
    box(3.6, 2.4, .3, mat(0x1a1a1a, { roughness: .3 }), .05, g, 8, 6.5, -8.5); box(.3, 3, .3, mat(0x8a5a32), 0, g, 11.5, 3, -2); box(4, 1.6, 1.6, mat(0xf6d04a), .1, g, 4, 2.3, 4); }
  box(wid + .4, 1.4, d + .4, mat(0xa8a49c, { roughness: .85 }), .05, g, 0, .7, 0);
  // tejado a dos aguas, mitad teja roja y mitad marrón; la línea roja lo cruza
  const roofG = G(g, 0, h, 0); for (const s of [-1, 1]) { const rf = box(wid / 2 + .8, .7, d * .72, s < 0 ? M.roof : mat(0x8a5a32, { roughness: .7 }), .05, roofG, s * (wid / 4 + .2), 0, 0); }
  const r1 = box(wid + 1.6, .7, d * .72, M.roof, .05, roofG, 0, 0, d * .3); r1.rotation.x = -.62; r1.position.y = 3.6; const r2 = r1.clone(); r2.rotation.x = .62; r2.position.z = -d * .3; roofG.add(r2); roofG.children.slice(0, 2).forEach(m => m.visible = false);
  // gablete (triángulo) a dos colores
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(s * wid / 2, 0); sh.lineTo(0, 6.4); sh.closePath(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .4, bevelEnabled: false }), s < 0 ? L : R); m.position.set(0, h, fz - .4); g.add(m); const m2 = m.clone(); m2.position.z = -fz; g.add(m2); }
  box(2.2, 7, 2.2, mat(0x9a4a3a), .1, g, -7, h + 5, -3); box(2.6, .5, 2.6, mat(0x6a3a2a), .05, g, -7, h + 8.6, -3);
  // la línea sube por la fachada y cruza el tejado
  const LM = mat(0xffffff, { map: lineT(), roughness: .6 }); box(1.6, h + 6.4, .08, LM, 0, g, 0, (h + 6.4) / 2, fz + .05);
  // puerta en el centro (dividida) y ventanas: izq. (naranja) con zanahorias en la jardinera, der. (amarilla) con patatas
  const door = G(g, 0, 0, fz + .1); box(4.2, 7.4, .4, mat(0x6a3a1e, { roughness: .6 }), .1, door, 0, 3.7, 0); box(1.6, 7.4, .42, LM, 0, door, 0, 3.7, .02); sphere(.2, mat(0xd8b040, { metalness: .9 }), door, 1.4, 3.6, .3, 8, 6);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.4, .35, 6, 16, PI), mat(0xf4f0e8)); arch.position.set(0, 7.4, fz + .2); g.add(arch);
  box(5, .6, 3, mat(0xa8a49c), .05, g, 0, .3, fz + 1.6); const mat_ = box(3.4, .06, 1.8, mat(0x8a5a32, { roughness: 1 }), 0, g, 0, .64, fz + 1.8);
  const win = (wx, wy, side) => { const w = G(g, wx, wy, fz + .12); box(4.6, 5.4, .3, mat(0xf8f6f0, { roughness: .5 }), .06, w, 0, 0, 0); const gl = box(3.9, 4.7, .2, glassM(), .02, w, 0, 0, .1); const lit = new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffc870, emissiveIntensity: 0, roughness: .3 }); box(3.86, 4.66, .1, lit, 0, w, 0, 0, .02); LITWIN.push(lit);
    box(.16, 4.7, .14, mat(0xf8f6f0), 0, w, 0, 0, .25); box(3.9, .16, .14, mat(0xf8f6f0), 0, w, 0, .6, .25); for (const s of [-1, 1]) box(1.8, 5.2, .2, mat(side < 0 ? 0x2a6a3a : 0xc8402a, { roughness: .6 }), .04, w, s * 3.3, 0, .2);
    box(5.2, .8, 1.2, mat(0x6a4224), .1, w, 0, -3.1, .6);
    if (side < 0) for (let j = 0; j < 6; j++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.1, 8), mat(0xf07a1a, { roughness: .6 })); c.position.set(-2 + j * .8, -2.3, .7); c.rotation.z = PI + (j % 2 ? .2 : -.2); w.add(c); for (let q = 0; q < 3; q++) { const l = cyl(.03, .06, .8, mat(0x3a9a3a), 4, w, -2 + j * .8 + (q - 1) * .12, -1.6 + .1, .7); l.rotation.z = (q - 1) * .4; } }
    else for (let j = 0; j < 5; j++) { const p = sphere(.38, mat(0xd8a858, { roughness: .8 }), w, -1.8 + j * .9, -2.5, .7, 10, 8); p.scale.set(1.2, .85, 1); sphere(.3, mat(0x4aa83a), w, -1.8 + j * .9, -2.0, .5, 8, 6); }
    return { w, gl }; };
  const WL = win(-8.5, 5.6, -1), WR = win(8.5, 5.6, 1), WL2 = win(-8.5, 13.4, -1), WR2 = win(8.5, 13.4, 1);
  // pared derecha (lado patata) como panel aparte que puede caer hacia +x
  const wallR = G(g, wid / 2, 0, 0); box(.6, h, d, R, 0, wallR, .3, h / 2, 0); for (const zz of [-4, 4]) { box(.2, 4.4, 3.4, mat(0xf8f6f0), .05, wallR, .62, 8, zz); box(.2, 3.8, 2.8, glassM(), 0, wallR, .7, 8, zz); }
  // letrero de la casa
  const nm = textPlane(6, 1.4, 300, 70, (c, w, hh) => { c.fillStyle = '#f8f0e0'; c.beginPath(); c.roundRect(0, 0, w, hh, 14); c.fill(); c.fillStyle = '#2a2a2a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LINDENSTR. 50', w / 2, hh / 2 + 2); }); nm.position.set(5.6, 9.6, fz + .2); g.add(nm);
  return { g: shade(g), WL, WR, WL2, WR2, wallR, door, roofG, fz, wid }; }

// ---------- campos ----------
function karottenFeld(par, x0, x1, z0, z1) { const g = G(par); plane(x1 - x0, z1 - z0, mat(0xffffff, { map: rep(soilT(), (x1 - x0) / 20, (z1 - z0) / 20), roughness: 1 }), g, (x0 + x1) / 2, .01, (z0 + z1) / 2);
  const pts = []; for (let x = x0 + 3; x < x1 - 2; x += 4.2) for (let z = z0 + 2; z < z1 - 2; z += 3.2) pts.push([x + Math.sin(z) * .3, z]);
  const n = pts.length, top = new THREE.InstancedMesh(new THREE.ConeGeometry(.55, 1.4, 8), mat(0xf07a1a, { roughness: .6 }), n), lf = new THREE.InstancedMesh(new THREE.ConeGeometry(.7, 2.2, 6), mat(0x3a9a3a, { roughness: .7 }), n); const o = new THREE.Object3D();
  pts.forEach(([x, z], i) => { o.position.set(x, .35, z); o.rotation.set(PI, 0, 0); o.scale.setScalar(1); o.updateMatrix(); top.setMatrixAt(i, o.matrix); o.position.set(x, 1.6, z); o.rotation.set(0, i, Math.sin(i) * .2); o.updateMatrix(); lf.setMatrixAt(i, o.matrix); });
  top.castShadow = lf.castShadow = true; g.add(top, lf); return g; }
function kartoffelFeld(par, x0, x1, z0, z1) { const g = G(par); plane(x1 - x0, z1 - z0, mat(0xffffff, { map: rep(soilT(), (x1 - x0) / 20, (z1 - z0) / 20), roughness: 1 }), g, (x0 + x1) / 2, .01, (z0 + z1) / 2);
  const rows = []; for (let x = x0 + 3; x < x1 - 2; x += 5) rows.push(x); const pts = []; for (const x of rows) for (let z = z0 + 2; z < z1 - 2; z += 3.4) pts.push([x, z]);
  const n = pts.length, mound = new THREE.InstancedMesh(new THREE.SphereGeometry(1.2, 10, 6), mat(0x7a5634, { roughness: 1 }), n), bush = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.2, 1), mat(0x4aa83a, { roughness: .8 }), n), fl = new THREE.InstancedMesh(new THREE.SphereGeometry(.22, 6, 4), mat(0xf8f0ff, { roughness: .6 }), n); const o = new THREE.Object3D();
  pts.forEach(([x, z], i) => { o.position.set(x, 0, z); o.rotation.set(0, 0, 0); o.scale.set(1.3, .45, 1.2); o.updateMatrix(); mound.setMatrixAt(i, o.matrix); o.position.set(x, 1.3, z); o.rotation.set(0, i, 0); o.scale.set(1, .8, 1); o.updateMatrix(); bush.setMatrixAt(i, o.matrix); o.position.set(x + .4, 2.3, z + .3); o.scale.setScalar(1); o.updateMatrix(); fl.setMatrixAt(i, o.matrix); });
  mound.castShadow = bush.castShadow = true; g.add(mound, bush, fl); return g; }
// colinas verdes de fondo
function huegel(par, x, z, r, h, col = 0x5aa846) { const m = sphere(r, mat(col, { roughness: 1 }), par, x, -r * (1 - h), z, 32, 16); m.receiveShadow = true; return m; }

// ---------- puestos ----------
function stand(par, x, z, ry, title, col, kind) { const g = G(par, x, 0, z); g.rotation.y = ry; const wd = mat(0x8a5a32, { roughness: .8 });
  box(8, 3.2, 3.2, wd, .1, g, 0, 1.6, 0); for (const s of [-1, 1]) cyl(.15, .15, 7, wd, 6, g, s * 3.8, 3.5, -1.4);
  const awT = canvasTex(256, 32, (c, w, h) => { for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : col; c.fillRect(k * w / 10, 0, w / 10 + 1, h); } }); const aw = box(9, .2, 4.4, mat(0xffffff, { map: awT, roughness: .8 }), .02, g, 0, 7, .2); aw.rotation.x = .3;
  const s = textPlane(7, 1.4, 350, 70, (c, w, h) => { c.fillStyle = col; c.beginPath(); c.roundRect(0, 0, w, h, 14); c.fill(); c.fillStyle = '#fff'; c.font = `700 46px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(title, w / 2, h / 2 + 2); }); s.position.set(0, 4.6, 1.62); g.add(s);
  if (kind === 'karotte') for (let i = 0; i < 14; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.25, 1.2, 8), mat(0xf07a1a, { roughness: .6 })); c.position.set(-3.2 + (i % 7) * 1.05, 3.5, -.6 + (i / 7 | 0) * .9); c.rotation.z = PI / 2; c.rotation.y = .3; g.add(c); }
  else { for (let i = 0; i < 6; i++) { const cn = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.3, 10, 1, true), mat(0xd82a2a, { side: THREE.DoubleSide })); cn.position.set(-3 + i * 1.2, 3.9, 0); cn.rotation.x = PI; g.add(cn); for (let q = 0; q < 6; q++) { const f = box(.14, .9, .14, mat(0xf8d040, { roughness: .6 }), .02, g, -3 + i * 1.2 + (q % 3 - 1) * .16, 4.6, (q / 3 | 0) * .16 - .08); f.rotation.z = (q - 2.5) * .08; } } }
  return g; }

// =====================================================================================================
// LA CALLE. Calle a lo largo de z (x ∈ [-22, 22]), línea en x = 0 de z = 130 a mi casa (z = -150). Casas izq. en x = -36 (fachada a +x), der. en x = 36.
// Gigantes: Petryk detrás de las casas izq. (-105, -55); Papa Frita detrás de las der. (105, -55). Jardín trasero de mi casa z ∈ [-170, -215].
// =====================================================================================================
export async function lindenstrasse(scene, X, M) { const g = G(scene, X);
  plane(3000, 3000, mat(0xffffff, { roughness: 1, map: rep(grassT(), 200, 200) }), g, 0, -.04, 0);
  plane(44, 300, M.cobble, g, 0, .02, -10);
  for (const s of [-1, 1]) { plane(8, 300, M.pavers, g, s * 26, .05, -10); box(.6, .5, 300, mat(0xc8c4bc), .05, g, s * 22, .25, -10); }
  const LINE = G(g); const LM = mat(0xffffff, { map: rep(lineT(), 1, 60), roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }); plane(1.6, 290, LM, LINE, 0, .06, -5); plane(1.6, 600, mat(0xffffff, { map: rep(lineT(), 1, 120), roughness: .8 }), LINE, 0, .03, -470);
  // casas de los dos lados (izq. naranjas/rosas, der. amarillas/cremas)
  const ML = { ...M, plaster: [0xf4a070, 0xf8c8b0, 0xf0905a, 0xf4b8c8, 0xf8d8b8, 0xe87a4a].map(c => mat(c, { roughness: .85 })) }, MR = { ...M, plaster: [0xf6d860, 0xf8e8a8, 0xf2c23a, 0xf8f0d0, 0xe8c070, 0xf4dc80].map(c => mat(c, { roughness: .85 })) };
  const H = []; let ci = 0;
  for (const [x0, ry, MM] of [[-36, PI / 2, ML], [36, -PI / 2, MR]]) { for (let z = 128; z > -132;) { const wid = 13 + (ci * 7) % 6; H.push(giebelHaus(g, x0, z - wid / 2, wid, 2 + (ci % 3 === 0 ? 1 : 0), 'curve', ci + 1, ry, MM)); z -= wid + 1.4; ci++; } }
  // vecinos de mi casa al fondo y pueblo detrás (tejados)
  for (const s of [-1, 1]) H.push(giebelHaus(g, s * 34, -152, 14, 2, 'curve', 3 + (s > 0 ? 4 : 0), 0, s < 0 ? ML : MR));
  const HAUS = meinHaus(g, 0, -150, M);
  // campos detrás de las casas: zanahorias (izq.) y patatas (der.)
  karottenFeld(g, -230, -50, -260, 140); kartoffelFeld(g, 50, 230, -260, 140);
  for (const [x, z, r, h] of [[-420, -380, 260, .32], [-80, -620, 320, .28], [300, -520, 300, .3], [520, -120, 240, .34], [-560, 60, 230, .3], [80, -900, 420, .26], [-260, 380, 220, .3], [320, 360, 220, .3]]) huegel(g, x, z, r, h, [0x5aa846, 0x4e9a3a, 0x62b04c][(x + z) & 1 ? 0 : 2]);
  const r = RNG(12); for (let i = 0; i < 80; i++) { const a = r() * 6.283, d = 250 + r() * 220; tree(g, Math.cos(a) * d, Math.sin(a) * d - 60, 1.6 + r() * 1.2); }
  for (const [x, z] of [[-50, 60], [-52, -20], [-48, -100], [50, 70], [54, -10], [48, -95], [-14, -205], [16, -210]]) tree(g, x, z, 1.4);
  // farolas y bancos
  for (let z = 110; z > -130; z -= 40) for (const s of [-1, 1]) laterne(g, s * 24, z + (s > 0 ? 20 : 0));
  bench(g, -27, 30, PI / 2); bench(g, 27, -30, -PI / 2);
  // puestos: zanahorias (izq.) y Pommesbude (der.)
  stand(g, -26.5, 64, PI / 2, 'KAROTTEN', '#f07a1a', 'karotte'); stand(g, 26.5, 52, -PI / 2, 'POMMES', '#d82a2a', 'pommes');
  // guirnaldas: mitad izq. naranja/blanca, mitad der. amarilla/roja
  const BUNT = []; for (const z of [100, 60, 20, -20, -60, -100]) BUNT.push(bunting(g, [-28, 19, z], [28, 19, z + 4], 22, (k, i) => k < .5 ? [0xf07a1a, 0xffffff, 0xf4a8c0][i % 3] : [0xf6d02a, 0xd82a2a, 0xffffff][i % 3], 2.4));
  // carteles en las farolas: «PETRYK!» a la izq. y «PAPA FRITA» a la der.
  const BAN = []; for (const [x, z, t, c] of [[-24, 90, 'PETRYK!', '#f07a1a'], [-24, 10, 'PETRYK!', '#f07a1a'], [24, 50, 'PAPA FRITA', '#e8b020'], [24, -30, 'PAPA FRITA', '#e8b020']]) { const b = textPlane(3.2, 7, 160, 350, (cc, w, h) => { cc.fillStyle = c; cc.fillRect(0, 0, w, h); cc.fillStyle = '#ffffff'; cc.font = `700 46px ${FONT}`; cc.textAlign = 'center'; cc.save(); cc.translate(w / 2, h / 2); cc.rotate(-PI / 2); cc.textBaseline = 'middle'; cc.fillText(t, 0, 2); cc.restore(); }); b.position.set(x + (x < 0 ? 1.0 : -1.0), 9, z); b.rotation.y = x < 0 ? PI / 2 : -PI / 2; g.add(b); BAN.push(b); }
  // jardín trasero de mi casa (para el vecino nuevo): valla, césped, cajas de mudanza, furgoneta
  const HOF = G(g, 0, 0, -190); for (let i = -6; i <= 6; i++) { box(.4, 3, .4, mat(0xf4f0e8), .05, HOF, i * 3.4, 1.5, -24); } box(41, .3, .3, mat(0xf4f0e8), 0, HOF, 0, 2.6, -24); box(41, .3, .3, mat(0xf4f0e8), 0, HOF, 0, 1.2, -24);
  const VAN = G(HOF, 16, 0, -6); { const vm = mat(0xf4f4f4, { roughness: .4 }); box(7.5, 7, 15, vm, .5, VAN, 0, 4.4, 0); box(7.3, 4.6, 4.8, vm, .6, VAN, 0, 3.4, 9.2); box(6.8, 2.2, .2, glassM(), .1, VAN, 0, 4.6, 11.6); for (const s of [-1, 1]) for (const zz of [-4.5, 8]) { const w = cyl(1.3, 1.3, 1, mat(0x1a1a1e), 16, VAN, s * 3.6, 1.3, zz); w.rotation.z = PI / 2; }
    const lab = textPlane(12, 3, 600, 150, (c, w, h) => { c.fillStyle = '#3a2a6a'; c.font = `700 80px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('UMZUG', w / 2, h / 2); }); lab.position.set(3.8, 5, 0); lab.rotation.y = PI / 2; VAN.add(lab); }
  const BOX = []; for (let i = 0; i < 7; i++) { const b = box(2.4 + (i % 2) * .6, 2 + (i % 3) * .4, 2.4, mat(0xc8945a, { roughness: .9 }), .06, HOF, -10 + (i % 4) * 3, 1 + (i > 3 ? 2.2 : 0), -4 + (i % 3)); box(2.5 + (i % 2) * .6, .1, .5, mat(0xd8c8a0), 0, b, 0, 1.02 + (i % 3) * .2, 0); BOX.push(b); }
  return { g: shade(g), LINE, HAUS, H, BUNT, BAN, HOF, VAN, BOX }; }

// =====================================================================================================
// MI CUARTO: la línea cruza el suelo, la cama y la pared; izq. papel naranja con zanahorias, der. amarillo con patatas fritas.
// Cama centrada en (0, 0, -6) a lo largo de z (cabecero contra la pared z = -13). Ventana izq. (-9, 9, -13) y der. (9, 9, -13).
// =====================================================================================================
export function zimmerLinie(scene, X) { const g = G(scene, X); const w = 36, d = 28, h = 17;
  const wallL = canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#f8b070'; c.fillRect(0, 0, W, H); c.fillStyle = '#f08a3a'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 32 + (y % 2) * 16 + 10, cy = y * 32 + 12; c.save(); c.translate(cx, cy); c.rotate(.5); c.beginPath(); c.moveTo(-3, -8); c.lineTo(3, -8); c.lineTo(0, 10); c.closePath(); c.fill(); c.fillStyle = '#3a9a3a'; c.fillRect(-2, -14, 4, 6); c.fillStyle = '#f08a3a'; c.restore(); } });
  const wallR = canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#f8e070'; c.fillRect(0, 0, W, H); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 32 + (y % 2) * 16 + 10, cy = y * 32 + 12; c.fillStyle = '#d82a2a'; c.fillRect(cx - 5, cy, 10, 9); c.fillStyle = '#f2b81a'; for (let k = 0; k < 4; k++) c.fillRect(cx - 5 + k * 3, cy - 8 + (k % 2) * 2, 2, 9); } });
  const fl = mat(0xffffff, { map: rep(noiseTex('#b08458', ['#9a7048', '#c09468', '#a87c50'], 1800, 2, 1), 4, 3), roughness: .7 });
  box(w, .4, d, fl, 0, g, 0, -.2, 0); box(w, .4, d, mat(0xf8f4ec), 0, g, 0, h, 0);
  for (const s of [-1, 1]) { box(w / 2, h, .4, mat(0xffffff, { map: rep(s < 0 ? wallL : wallR, 3, 2), roughness: .9 }), 0, g, s * w / 4, h / 2, -d / 2); box(.4, h, d, mat(0xffffff, { map: rep(s < 0 ? wallL : wallR, 4, 2), roughness: .9 }), 0, g, s * w / 2, h / 2, 0); }
  const LM = mat(0xe8141e, { roughness: .6 }); box(1.4, .06, d, LM, 0, g, 0, .03, 0); box(1.4, h, .1, LM, 0, g, 0, h / 2, -d / 2 + .25);
  // cama partida: edredón mitad naranja (zanahorias) y mitad amarillo, la línea encima
  const bed = G(g, 0, 0, -6); const wd = mat(0x8a5a32, { roughness: .6 }); box(9, 2, 14, wd, .2, bed, 0, 1, 0); box(9, 5.4, .8, wd, .2, bed, 0, 2.7, -7); box(8.6, 1.4, 13.2, mat(0xf8f8f8), .3, bed, 0, 2.6, .2);
  for (const s of [-1, 1]) { box(4.3, .7, 9, mat(s < 0 ? 0xf08a3a : 0xf6d04a, { roughness: .9 }), .25, bed, s * 2.15, 3.5, 2.2); const pl = box(3.6, 1.0, 2.2, mat(0xffffff, { roughness: .9 }), .4, bed, s * 2.1, 3.6, -5); }
  box(1.0, .74, 9.1, LM, .05, bed, 0, 3.52, 2.2);
  // mesillas: izq. lámpara con peluche conejo, der. lámpara y cono de patatas fritas
  for (const s of [-1, 1]) { box(3, 3.2, 3, wd, .1, g, s * 7.5, 1.6, -11); cyl(.3, .5, 2, mat(0xd8d0c0), 10, g, s * 7.5, 4.2, -11); const sh = cyl(.9, 1.3, 1.4, mat(s < 0 ? 0xf0a060 : 0xf8e080, { emissive: s < 0 ? 0x6a3010 : 0x6a5010, emissiveIntensity: .4 }), 14, g, s * 7.5, 5.6, -11); }
  // ventanas a cada lado de la línea
  const WIN = [-1, 1].map(s => { const wg = G(g, s * 9, 9.5, -d / 2 + .25); box(5.4, 6.2, .3, mat(0xf8f6f0), .06, wg, 0, 0, 0); const sky = box(4.6, 5.4, .2, mat(0x9ccaf0, { emissive: 0x6aa0d8, emissiveIntensity: .5 }), 0, wg, 0, 0, .05); box(.16, 5.4, .2, mat(0xf8f6f0), 0, wg, 0, 0, .2); box(4.6, .16, .2, mat(0xf8f6f0), 0, wg, 0, .5, .2); return { wg, sky }; });
  // posters
  const pst = (x, t, bg, fg) => { const p = textPlane(5, 6.6, 250, 330, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `700 48px ${FONT}`; c.textAlign = 'center'; c.fillText(t, w / 2, h - 40); c.beginPath(); c.arc(w / 2, h / 2 - 30, 70, 0, 7); c.fill(); }); p.position.set(x, 9.5, -d / 2 + .3); g.add(p); return p; };
  pst(-15, 'PETRYK!', '#ffffff', '#f07a1a'); pst(15, 'PAPA FRITA', '#ffffff', '#e8b020');
  box(10, .3, 7, mat(0x3a8ad8, { roughness: 1 }), .1, g, -12, .15, 5); box(10, .3, 7, mat(0xd82a2a, { roughness: 1 }), .1, g, 12, .15, 5);
  return { g: shade(g), bed, WIN }; }
