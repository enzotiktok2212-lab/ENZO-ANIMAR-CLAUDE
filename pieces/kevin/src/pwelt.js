// PATRICK — mundo propio: Patricksdorf (pueblo alemán de casas con jardín delantero lleno de girasoles), la escuela, la celda,
// el Standesamt, girasoles (llenos o comidos), huellas de pezuña, el macho cabrío Patrick (normal o gigante) y el autobús.
// Coordenadas del pueblo (x = 0): calle principal a lo largo de z (asfalto |x| < 7, aceras 7–11), jardines delanteros |x| 11–26 con valla en |x| = 11.4,
//   casas con la fachada hacia la calle en x = ±36 (z = -40 … 420, cada 26); plaza al norte (z ∈ [-170, -50]) con fuente en (0, -110), Rathaus en z = -190,
//   escuela al oeste de la plaza (x = -70, z = -110, fachada a +x), Polizei al este (x = 70, z = -110, fachada a -x). Casa de Huss: oeste, z = 120 (azul claro).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex, RNG, V, lerp, clamp } from './engine.js';
import { FONT } from './props.js';
import { giebelHaus, laterne, bank, schild, bunting, bake, GRASS, PAVE, WOOD, BRICK } from './ebwelt.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const PI = Math.PI;
const shadow = (o, c = true, r = true) => { o.traverse(m => { if (m.isMesh) { m.castShadow = c; m.receiveShadow = r; } }); return o; };
const keep = o => { o.userData.keep = true; return o; };
const txt = (c, s, x, y, size, col, o = {}) => { c.font = `700 ${size}px ${o.font ?? FONT}`; c.textAlign = o.align ?? 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.lw ?? size * .2; c.strokeStyle = o.stroke; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); };
export const HOUSES_Z = Array.from({ length: 18 }, (_, k) => -40 + k * 26);
export const HUSS_Z = 116;
const ASPH = (() => { const t = canvasTex(512, 512, (c, w, h) => { const r = RNG(41); c.fillStyle = '#4a4c54'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16000; i++) { const g = 60 + r() * 40 | 0; c.fillStyle = `rgba(${g},${g},${g + 6},.5)`; c.fillRect(r() * w, r() * h, 2, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const SOIL = (() => { const t = canvasTex(256, 256, (c, w, h) => { const r = RNG(43); c.fillStyle = '#5a3c24'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const g = r(); c.fillStyle = g < .5 ? 'rgba(40,24,12,.5)' : 'rgba(120,88,56,.45)'; c.fillRect(r() * w, r() * h, 3, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();

// ---------- girasoles ----------
// geometrías: cabeza (pétalos + centro) mirando a +z, tallo con dos hojas; tocón comido (tallo corto mordido, hoja caída)
const GEO = (() => {
  const petals = []; for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, p = new THREE.ConeGeometry(.32, 1.25, 4); p.rotateZ(-PI / 2); p.translate(.95, 0, 0); p.rotateZ(a); p.scale(1, 1, .25); petals.push(p.toNonIndexed()); }
  for (let i = 0; i < 18; i++) { const a = (i + .5) / 18 * PI * 2, p = new THREE.ConeGeometry(.28, 1.05, 4); p.rotateZ(-PI / 2); p.translate(.9, 0, -.08); p.rotateZ(a); p.scale(1, 1, .25); petals.push(p.toNonIndexed()); }
  const pet = mergeGeometries(petals.map(g => { g.deleteAttribute('uv'); return g; })); pet.computeVertexNormals();
  const ctr = new THREE.CylinderGeometry(.82, .82, .32, 20); ctr.rotateX(PI / 2); ctr.translate(0, 0, .08);
  const stem = new THREE.CylinderGeometry(.11, .14, 1, 6); stem.translate(0, .5, 0);
  const leafs = []; for (const [y, s] of [[.38, 1], [.62, -1]]) { const l = new THREE.SphereGeometry(.5, 8, 4); l.scale(1.1, .12, .6); l.rotateZ(s * .5); l.translate(s * .55, y, 0); leafs.push(l.toNonIndexed()); }
  const leaf = mergeGeometries(leafs.map(g => { g.deleteAttribute('uv'); return g; }));
  return { pet, ctr, stem, leaf }; })();
const SM = { pet: mat(0xffc81a, { roughness: .6, emissive: 0x4a3000, emissiveIntensity: .25 }), ctr: mat(0x4a2a10, { roughness: .95 }), stem: mat(0x3a8a2a, { roughness: .8 }), leaf: mat(0x4aa03a, { roughness: .7, side: THREE.DoubleSide }) };
// un girasol suelto (atrezo): altura h, cabeza mirando a +z
export function sonnenblume(parent, h = 7, s = 1) { const g = new THREE.Group(); parent && parent.add(g); g.scale.setScalar(s);
  const st = new THREE.Mesh(GEO.stem, SM.stem); st.scale.set(1.3, h, 1.3); g.add(st); const lf = new THREE.Mesh(GEO.leaf, SM.leaf); lf.scale.set(1.4, h, 1.4); g.add(lf);
  const hd = new THREE.Group(); hd.position.set(0, h, .2); hd.rotation.x = -.25; g.add(hd); hd.add(new THREE.Mesh(GEO.pet, SM.pet), new THREE.Mesh(GEO.ctr, SM.ctr)); g.userData.head = hd; return shadow(g); }
// campo instanciado de girasoles en una lista de rectángulos [x0, x1, z0, z1, mirando (ry)]; .full / .eaten / .set(mode)
function sonnenFeld(parent, rects, seed = 3, dens = 1) { const r = RNG(seed), pts = [];
  for (const [x0, x1, z0, z1, ry] of rects) { const nx = Math.max(1, Math.round((x1 - x0) / 2.3 * dens)), nz = Math.max(1, Math.round((z1 - z0) / 2.3 * dens));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) pts.push([lerp(x0, x1, (i + .5) / nx) + (r() - .5) * .9, lerp(z0, z1, (j + .5) / nz) + (r() - .5) * .9, 6 + r() * 3, ry + (r() - .5) * .6, r()]); }
  const n = pts.length, mk = (geo, m) => { const im = new THREE.InstancedMesh(geo, m, n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.userData.noOutline = true; parent.add(keep(im)); return im; };
  const stem = mk(GEO.stem, SM.stem), leaf = mk(GEO.leaf, SM.leaf), pet = mk(GEO.pet, SM.pet), ctr = mk(GEO.ctr, SM.ctr), stump = mk(GEO.stem, mat(0x6a7a2a, { roughness: .9 })), fallen = mk(GEO.leaf, mat(0x7a7a2a, { roughness: .9, side: THREE.DoubleSide }));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Sc = new THREE.Vector3();
  pts.forEach(([x, z, h, ry, q], i) => { E.set(0, ry, 0); Q.setFromEuler(E); P.set(x, 0, z); Sc.set(1.3, h, 1.3); M.compose(P, Q, Sc); stem.setMatrixAt(i, M); Sc.set(1.4, h, 1.4); M.compose(P, Q, Sc); leaf.setMatrixAt(i, M);
    E.set(-.3 + (q - .5) * .3, ry, (q - .5) * .2, 'YXZ'); Q.setFromEuler(E); P.set(x, h, z); Sc.set(1, 1, 1); M.compose(P, Q, Sc); pet.setMatrixAt(i, M); ctr.setMatrixAt(i, M);
    E.set((q - .5) * .4, ry, (q - .5) * .5); Q.setFromEuler(E); P.set(x, 0, z); Sc.set(1.3, 1.2 + q * 1.4, 1.3); M.compose(P, Q, Sc); stump.setMatrixAt(i, M);
    E.set(0, ry + q * 3, 0); Q.setFromEuler(E); P.set(x + (q - .5) * 1.4, -.25, z + .6); Sc.set(1.2, .5, 1.2); M.compose(P, Q, Sc); fallen.setMatrixAt(i, M); });
  const o = { full: [stem, leaf, pet, ctr], eaten: [stump, fallen], n, set(mode) { for (const m of o.full) m.visible = mode === 'full'; for (const m of o.eaten) m.visible = mode === 'eaten'; } }; o.set('full'); return o; }
// huellas de pezuña (pares de medias lunas) a lo largo de una línea
function hufSpur(parent, x0, z0, x1, z1, n = 30, s = 1) { const g = new THREE.Group(); parent.add(keep(g)); const m = mat(0x2a1a0e, { roughness: 1 }); const a = Math.atan2(x1 - x0, z1 - z0);
  for (let i = 0; i < n; i++) { const k = i / n, x = lerp(x0, x1, k) + (i % 2 ? .7 : -.7) * s, z = lerp(z0, z1, k); for (const d of [-1, 1]) { const h = new THREE.Mesh(new THREE.CircleGeometry(.36 * s, 10, 0, PI), m); h.rotation.set(-PI / 2, 0, a + PI / 2 + d * .1); h.position.set(x + d * .2 * s * Math.cos(a), .26, z - d * .2 * s * Math.sin(a)); h.scale.set(1, 1.5, 1); g.add(h); } }
  return g; }
// ---------- vallas, buzones, setos ----------
function zaun(parent, x, z0, z1, col = 0xf4f2ec) { const m = mat(col, { roughness: .6 }); const g = new THREE.Group(); parent.add(g);
  for (let z = z0; z <= z1; z += 1.1) box(.4, 2.6, .5, m, .05, g, x, 1.3, z); for (const y of [.9, 2.0]) box(.25, .3, z1 - z0, m, .02, g, x, y, (z0 + z1) / 2); return g; }
function hecke(parent, x, z, w, d, h = 3) { const g = new THREE.Group(); parent.add(g); box(w, h, d, mat(0x2e6a26, { roughness: 1 }), .6, g, x, h / 2, z); for (let k = 0; k < Math.round(w * d / 6); k++) sphere(.9, mat([0x3a7a2e, 0x2a5a22][k % 2], { roughness: 1 }), g, x + (Math.sin(k * 7.1) * .45) * w, h - .2, z + (Math.cos(k * 3.3) * .45) * d, 8, 6); return g; }
function baum(parent, x, z, s = 1, seed = 1) { const r = RNG(seed), t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); parent.add(t); cyl(.5, .8, 8, mat(0x5a4030, { roughness: .9 }), 7, t, 0, 4, 0);
  for (let j = 0; j < 6; j++) sphere(3 + r() * 1.6, mat([0x3a7a2a, 0x4a8a32, 0x2e6a26][j % 3], { roughness: .9 }), t, (r() - .5) * 4, 9 + r() * 3.5, (r() - .5) * 4, 10, 8); return shadow(t); }
function auto(parent, x, z, ry, col) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); const b = mat(col, { roughness: .25, metalness: .4 }), gl = mat(0x1a2430, { roughness: .1, metalness: .5 });
  box(4.4, 1.6, 9, b, .5, g, 0, 1.5, 0); box(3.9, 1.4, 4.6, gl, .5, g, 0, 2.9, -.4); box(4.0, .3, 4.7, b, .15, g, 0, 3.6, -.4); for (const zz of [-2.9, 2.9]) for (const s of [-1, 1]) { const w = cyl(.8, .8, .6, mat(0x111114), 14, g, s * 2.05, .8, zz); w.rotation.z = PI / 2; cyl(.4, .4, .64, mat(0xc0c4cc, { metalness: .8 }), 10, g, s * 2.07, .8, zz).rotation.z = PI / 2; }
  for (const s of [-1, 1]) { box(1, .4, .2, mat(0xfff4d8, { emissive: 0xfff4d8, emissiveIntensity: .5 }), .1, g, s * 1.4, 1.8, 4.5); box(1, .4, .2, mat(0xd8202a, { emissive: 0x8a0000, emissiveIntensity: .4 }), .1, g, s * 1.5, 1.8, -4.5); } return shadow(g); }
function briefkasten(parent, x, z, ry, name) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); cyl(.15, .15, 3.4, mat(0x3a3a3a), 6, g, 0, 1.7, 0); box(1.6, 1.2, 1.1, mat(0xd8b020, { roughness: .4 }), .2, g, 0, 3.8, 0);
  const t = textPlane(1.4, .5, 224, 80, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, name, w / 2, h / 2 + 2, name.length > 6 ? 40 : 52, '#1a1a2a'); }); t.position.set(0, 3.8, .57); g.add(t); return shadow(g); }

// ---------- el pueblo ----------
export function patricksdorf(scene) { const g = new THREE.Group(); scene.add(g); const r = RNG(91);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshStandardMaterial({ map: GRASS, roughness: .95 })); GRASS.repeat.set(220, 220); gr.rotation.x = -PI / 2; gr.position.y = -.02; gr.receiveShadow = true; gr.userData.noOutline = true; g.add(gr);
  const a = ASPH; a.repeat.set(2, 120); const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 1000), new THREE.MeshStandardMaterial({ map: a, roughness: .9 })); road.rotation.x = -PI / 2; road.position.set(0, .03, 300); road.receiveShadow = true; road.userData.noOutline = true; g.add(road);
  for (let z = -40; z < 800; z += 9) box(.32, .04, 4.4, mat(0xf4f4f4), 0, g, 0, .07, z);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1000), new THREE.MeshStandardMaterial({ map: PAVE, color: 0xd8d0c8, roughness: .85 })); PAVE.repeat.set(1, 200); sw.rotation.x = -PI / 2; sw.position.set(s * 9.2, .2, 300); sw.receiveShadow = true; sw.userData.noOutline = true; g.add(sw); box(.5, .4, 1000, mat(0xb8b0a8), .05, g, s * 7.1, .2, 300); }
  // plaza adoquinada
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(150, 130), new THREE.MeshStandardMaterial({ map: PAVE.clone(), color: 0xe8dcc8, roughness: .85 })); pl.material.map.repeat.set(30, 26); pl.material.map.needsUpdate = true; pl.rotation.x = -PI / 2; pl.position.set(0, .06, -110); pl.receiveShadow = true; pl.userData.noOutline = true; g.add(pl);
  // fuente
  { const f = new THREE.Group(); f.position.set(0, 0, -110); g.add(f); const st = mat(0xc8c0b0, { roughness: .8 }); cyl(9, 9.4, 2, st, 32, f, 0, 1, 0); cyl(8.2, 8.2, .3, mat(0x3a8ab8, { roughness: .05, metalness: .3 }), 32, f, 0, 1.9, 0); cyl(1, 1.4, 6, st, 12, f, 0, 4, 0); cyl(3.2, 2.4, .8, st, 20, f, 0, 7, 0); sphere(1, mat(0xd8b040, { metalness: .8, roughness: .3 }), f, 0, 8.6, 0, 12, 8);
    for (let k = 0; k < 8; k++) { const a2 = k / 8 * PI * 2; sphere(.4, mat(0x9ad8ff, { transparent: true, opacity: .6, roughness: .1 }), f, Math.cos(a2) * 2.6, 6.4, Math.sin(a2) * 2.6, 8, 6); } shadow(f); }
  // casas a ambos lados de la calle, con jardín delantero (valla, camino, girasoles) y buzón «PATRICK»
  const rects = [], husR = [];
  HOUSES_Z.forEach((z, k) => { for (const s of [-1, 1]) { const huss = s < 0 && z === HUSS_Z, seed = k * 2 + (s > 0);
    const h = giebelHaus(g, s * 36, z, { w: 17 + (seed % 3) * 1.5, d: 15, fl: 2 + (seed % 3 === 1), seed, ry: -s * PI / 2, reet: false, rose: seed % 4 === 1, plaster: huss ? 0xa8d0f0 : [null, 0xf4f0e4, null, 0xf2d8a8, 0xe8c8c8, null, 0xd8e8c8][seed % 7], tile2: seed % 3 === 0, shut: huss ? 0xffffff : undefined, door: huss ? 0xff7a1a : undefined });
    zaun(g, s * 11.4, z - 12, z - 1.8); zaun(g, s * 11.4, z + 1.8, z + 12); hecke(g, s * 18.5, z + 12.6, 14, 1.4, 2.4);
    const path = box(10.5, .12, 3.4, mat(0xc8bca8, { roughness: .9 }), .02, g, s * 17, .08, z); path.receiveShadow = true;
    const bed = box(13, .2, 9.4, new THREE.MeshStandardMaterial({ map: SOIL, roughness: 1 }), .1, g, s * 18.6, .1, z - 7); bed.receiveShadow = true; box(13, .2, 9.4, new THREE.MeshStandardMaterial({ map: SOIL, roughness: 1 }), .1, g, s * 18.6, .1, z + 7).receiveShadow = true;
    const fr = -s * PI / 2 + (s > 0 ? 0 : 0); const R = [[s * 12.8, s * 24.6, z - 11, z - 3], [s * 12.8, s * 24.6, z + 3, z + 11]].map(([x0, x1, z0, z1]) => [Math.min(x0, x1), Math.max(x0, x1), z0, z1, -s * PI / 2 * 0 + (s > 0 ? -PI / 2 : PI / 2)]);
    if (huss) husR.push(...R); else rects.push(...R);
    briefkasten(g, s * 12.2, z + 2.4, -s * PI / 2, huss ? 'HUSS' : 'PATRICK');
    if (k % 3 === 1 && !huss) auto(g, s * 4.6, z + 6, 0, [0xd8202a, 0x2a6ad8, 0xf4f4f4, 0x2a2a2a, 0xffd23f][k % 5]); } });
  // los girasoles miran hacia la calle: en el lado oeste (x < 0) a +x, en el este a -x
  const FELD = sonnenFeld(g, rects, 5), FELDH = sonnenFeld(g, husR, 9);
  // farolas y árboles en las aceras
  const LAMPS = []; for (let z = -30; z < 470; z += 40) for (const s of [-1, 1]) { const l = laterne(g, s * 9.8, z + (s > 0 ? 20 : 0)); keep(l); LAMPS.push(l); }
  for (let z = -10; z < 470; z += 52) baum(g, -8.6 - .4, z + 12, .75, z), baum(g, 9, z + 38, .75, z + 3);
  // plaza: Rathaus al norte, escuela al oeste, Polizei al este; banderines, bancos, maceteros con girasoles
  { const rh = giebelHaus(g, 0, -192, { w: 40, d: 22, fl: 3, seed: 7, plaster: 0xf4e4c4, shop: 'RATHAUS', awning: 0x2a6a3a }); const tw = new THREE.Group(); tw.position.set(0, 0, -196); g.add(tw); box(9, 46, 9, mat(0xf4e4c4, { roughness: .85 }), .1, tw, 0, 23, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(7, 14, 4), mat(0x3a6a5a, { roughness: .5, metalness: .3 })); sp.rotation.y = PI / 4; sp.position.y = 53; tw.add(sp);
    const ck = textPlane(6, 6, 256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, 120, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = '#1a1a2a'; c.stroke(); for (let i = 0; i < 12; i++) { const a2 = i / 12 * PI * 2; c.fillStyle = '#1a1a2a'; c.fillRect(w / 2 + Math.cos(a2) * 98 - 5, h / 2 + Math.sin(a2) * 98 - 5, 10, 10); } c.lineWidth = 10; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h / 2 - 80); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 56, h / 2 + 10); c.stroke(); }); ck.position.set(0, 38, 4.6); tw.add(ck); shadow(tw); }
  const SCHULE = new THREE.Group(); SCHULE.position.set(-74, 0, -110); SCHULE.rotation.y = PI / 2; g.add(SCHULE); { const wm = mat(0xf2c87a, { roughness: .85 }); box(60, 20, 24, wm, .2, SCHULE, 0, 10, 0); box(61, 1, 25, mat(0xd8d0c0), .1, SCHULE, 0, 20.5, 0); const rf = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 26), mat(0x8a3a2a, { roughness: .7 })); rf.position.y = 21.5; SCHULE.add(rf);
    for (let f = 0; f < 2; f++) for (let k = 0; k < 8; k++) { if (f === 0 && (k === 3 || k === 4)) continue; box(4.4, 5, .3, mat(0x2a3a4a, { roughness: .15, metalness: .4 }), .05, SCHULE, -26 + k * 7.4, 5 + f * 9, 12.1); box(5, .5, .7, mat(0xf4f4f4), .04, SCHULE, -26 + k * 7.4, 2.3 + f * 9, 12.3); }
    box(9, 8, .4, mat(0x2a6ad8, { roughness: .4 }), .1, SCHULE, 0, 4, 12.2); const sg = textPlane(24, 4, 960, 160, (c, w, h) => { c.fillStyle = '#1a3a6a'; c.fillRect(0, 0, w, h); txt(c, 'PATRICK-GRUNDSCHULE', w / 2, h / 2 + 4, 104, '#ffffff'); }); sg.position.set(0, 16.4, 12.3); SCHULE.add(sg);
    for (const s of [-1, 1]) { cyl(.2, .2, 16, mat(0xd8d8d8, { metalness: .7 }), 8, SCHULE, s * 36, 8, 18); } const fl = textPlane(4, 2.6, 64, 42, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h / 3); c.fillStyle = '#d8202a'; c.fillRect(0, h / 3, w, h / 3); c.fillStyle = '#ffce1a'; c.fillRect(0, h * 2 / 3, w, h / 3); }); fl.position.set(-36 + 2.1, 14.6, 18); SCHULE.add(fl); shadow(SCHULE); }
  const WACHE = new THREE.Group(); WACHE.position.set(74, 0, -110); WACHE.rotation.y = -PI / 2; g.add(WACHE); { const wm = mat(0xe8eef4, { roughness: .8 }); box(40, 16, 20, wm, .2, WACHE, 0, 8, 0); box(41, 3, 21, mat(0x1a4aa8, { roughness: .5 }), .1, WACHE, 0, 15, 0);
    for (let k = 0; k < 5; k++) if (k !== 2) box(4.4, 5, .3, mat(0x2a3a4a, { roughness: .15, metalness: .4 }), .05, WACHE, -14 + k * 7, 6, 10.1); box(6, 8, .4, mat(0x1a2a4a, { roughness: .3 }), .1, WACHE, 0, 4, 10.2);
    const sg = textPlane(18, 3, 720, 120, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, 'POLIZEI', w / 2, h / 2 + 4, 96, '#1a4aa8'); }); sg.position.set(0, 11, 10.3); WACHE.add(sg); const bl = box(1.2, 1, 1.2, new THREE.MeshStandardMaterial({ color: 0x2a6aff, emissive: 0x2a5aff, emissiveIntensity: 2 }), .1, WACHE, 6, 9, 10.6); shadow(WACHE); }
  // ortsschild amarillo a la entrada (sur)
  const ORT = new THREE.Group(); ORT.position.set(-10, 0, 470); ORT.rotation.y = 0; g.add(ORT); for (const s of [-1, 1]) cyl(.2, .2, 9, mat(0xc8c8c8, { metalness: .6 }), 8, ORT, s * 4.4, 4.5, 0);
  { const t = textPlane(11, 6, 660, 360, (c, w, h) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 16; c.strokeRect(14, 14, w - 28, h - 28); txt(c, 'Patricksdorf', w / 2, h * .42, 116, '#1a1a1a'); txt(c, 'Landkreis Patrick', w / 2, h * .74, 52, '#1a1a1a'); }); t.position.set(0, 7, .2); ORT.add(t); box(11.4, 6.4, .3, mat(0xffd21a), .05, ORT, 0, 7, 0); shadow(ORT); }
  for (let k = 0; k < 6; k++) bank(g, -30 + k * 12, 0, -60 - (k % 2) * 100, k % 2 ? 0 : PI);
  bunting(g, V(-40, 14, -60), V(40, 14, -60), 2.6, 22); bunting(g, V(-40, 14, -160), V(40, 14, -160), 2.6, 22); for (const x of [-40, 40]) for (const z of [-60, -160]) cyl(.25, .25, 14, mat(0xf4f4f4), 6, g, x, 7, z);
  for (const [x, z] of [[-30, -80], [30, -80], [-30, -140], [30, -140]]) { box(4, 2, 4, mat(0x9a7a5a, { roughness: .9 }), .2, g, x, 1, z); }
  const POTS = sonnenFeld(g, [[-32, -28, -82, -78, 0], [28, 32, -82, -78, 0], [-32, -28, -142, -138, 0], [28, 32, -142, -138, 0]], 13, 1.4);
  for (const [x, z] of [[-50, -70], [50, -70], [-50, -150], [50, -150], [-100, 20], [100, 60], [-110, 200], [110, 260], [-100, 380], [96, 420]]) baum(g, x, z, 1.1, x + z);
  // segunda fila de casas detrás (fondo lleno, nunca «monte»)
  for (let k = 0; k < 24; k++) for (const s of [-1, 1]) giebelHaus(g, s * (78 + (k % 2) * 6), -60 + k * 24, { w: 16, d: 14, fl: 2 + (k % 3 === 0), seed: k + 60 + (s > 0) * 30, ry: -s * PI / 2, tile2: k % 2 === 0, plaster: k % 4 === 1 ? 0xf4f0e4 : null });
  for (let k = 0; k < 14; k++) giebelHaus(g, -150 + k * 23, -260, { w: 18, d: 14, fl: 3, seed: k + 120, tile2: k % 3 === 1 });
  // colinas suaves muy al fondo
  for (const [x, z, rr] of [[-500, -700, 300], [200, -800, 380], [600, -500, 260], [-700, 300, 320], [700, 500, 340], [0, 1200, 400]]) { const h = sphere(rr, mat(0x5a9a3a, { roughness: 1 }), g, x, -rr * .62, z, 32, 16); h.receiveShadow = true; }
  // las huellas de pezuña por los jardines comidos (visibles solo con .spur)
  const SPUR = new THREE.Group(); g.add(keep(SPUR)); hufSpur(SPUR, -15, 40, -15, 200, 60, 1.7); hufSpur(SPUR, 15, 200, 15, 60, 60, 1.7); hufSpur(SPUR, -2, 200, -2, -40, 70, 1.1); SPUR.visible = false;
  g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); gr.castShadow = false; bake(g);
  return { g, FELD, FELDH, POTS, LAMPS, SPUR, SCHULE, WACHE, ORT }; }

// ---------- interiores (x lejanas) ----------
function room(scene, X, w, h, d, wallM, floorM) { const g = new THREE.Group(); g.position.x = X; scene.add(g); box(w, .4, d, floorM, 0, g, 0, -.2, 0); box(w, h, 1, wallM, 0, g, 0, h / 2, -d / 2); box(1, h, d, wallM, 0, g, -w / 2, h / 2, 0); box(1, h, d, wallM, 0, g, w / 2, h / 2, 0); box(w, 1, d, mat(0xf4f0e8), 0, g, 0, h, 0); return g; }
// aula: pizarra «MATHE-ARBEIT», 4×3 pupitres, ventanas a la izquierda, mesa de la profe
export function klasse(scene, X) { const g = room(scene, X, 70, 30, 56, new THREE.MeshStandardMaterial({ color: 0xf2e4c4, roughness: .85 }), new THREE.MeshStandardMaterial({ map: WOOD, color: 0xd8b890, roughness: .6 }));
  box(70, 9, .6, mat(0x5a8a6a, { roughness: .8 }), 0, g, 0, 4.5, -27.6); { const fw = mat(0xf2e4c4, { roughness: .85 }); box(70, 30, 1, fw, 0, g, 0, 15, 28); box(70, 9, .6, mat(0x5a8a6a, { roughness: .8 }), 0, g, 0, 4.5, 27.4); box(7, 13, .6, mat(0x8a5a32, { roughness: .6 }), .1, g, 24, 6.5, 27.4);
    const pl = textPlane(14, 9, 560, 360, (c, w, h) => { c.fillStyle = '#fff8e0'; c.fillRect(0, 0, w, h); txt(c, 'UNSERE KLASSE', w / 2, 50, 54, '#2a4aa8'); for (let i = 0; i < 15; i++) { c.fillStyle = ['#ff8a8a', '#8ad8ff', '#ffe07a', '#9ae89a'][i % 4]; c.fillRect(30 + (i % 5) * 104, 100 + Math.floor(i / 5) * 84, 92, 74); txt(c, 'Patrick', 76 + (i % 5) * 104, 137 + Math.floor(i / 5) * 84, 22, '#1a1a2a'); } }); pl.position.set(-6, 17, 27.3); pl.rotation.y = PI; g.add(pl); }
  const tafel = textPlane(30, 11, 1200, 440, (c, w, h) => { c.fillStyle = '#24463a'; c.fillRect(0, 0, w, h); c.globalAlpha = .1; for (let i = 0; i < 40; i++) { c.fillStyle = '#ffffff'; c.fillRect(Math.random() * w, Math.random() * h, 120, 8); } c.globalAlpha = 1; txt(c, 'MATHE-ARBEIT', w / 2, 90, 96, '#ffffff'); txt(c, '7 × 8 = ?     12 + 29 = ?', w / 2, 230, 72, '#f4f0e0'); txt(c, 'Name: ____________', w / 2, 350, 64, '#ffe07a'); });
  tafel.position.set(0, 16, -27.3); g.add(tafel); box(32, 13, .5, mat(0x6a4a2a), .1, g, 0, 16, -27.7); box(30, .5, 1.2, mat(0x6a4a2a), .05, g, 0, 10.2, -27);
  for (let k = 0; k < 4; k++) { const vw = textPlane(9, 12, 180, 240, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6aaaf0'); gr.addColorStop(.7, '#cfe8ff'); gr.addColorStop(.71, '#5aa04a'); gr.addColorStop(1, '#3a7a2a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd21a'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(20 + i * 36, h * .72, 10, 0, 7); c.fill(); } }, .8); vw.position.set(-34.4, 15, -18 + k * 13); vw.rotation.y = PI / 2; g.add(vw); box(.6, 13, 10, mat(0xf4f4f4), 0, g, -34.6, 15, -18 + k * 13).material.transparent = false; }
  const plank = new THREE.MeshStandardMaterial({ map: WOOD, color: 0xe8c898, roughness: .6 }), metal = mat(0x2a6aa8, { metalness: .5, roughness: .4 }); const DESKS = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const d = new THREE.Group(); d.position.set(-21 + i * 14, 0, -8 + j * 12); g.add(d); box(8, .5, 5, plank, .05, d, 0, 5.2, 0); for (const sx of [-3.6, 3.6]) for (const sz of [-2, 2]) cyl(.15, .15, 5, metal, 6, d, sx, 2.6, sz);
    const ch = new THREE.Group(); ch.position.set(0, 0, 4.6); d.add(ch); box(4, .4, 3.4, plank, .05, ch, 0, 3.2, 0); box(4, 3.4, .4, plank, .05, ch, 0, 5, 1.6); for (const sx of [-1.7, 1.7]) for (const sz of [-1.4, 1.4]) cyl(.12, .12, 3.2, metal, 6, ch, sx, 1.6, sz); DESKS.push(d); }
  const LD = new THREE.Group(); LD.position.set(16, 0, -20); g.add(LD); box(12, .6, 6, plank, .05, LD, 0, 6, 0); box(12, 5.6, .5, plank, .05, LD, 0, 3, 2.8); sphere(.9, mat(0xd8202a, { roughness: .3 }), LD, -3.5, 7.2, 0, 12, 8);
  for (let k = 0; k < 8; k++) box(.5, 1.2 + (k % 3) * .3, 1.6, mat([0xd8202a, 0x2a6ad8, 0xffd23f, 0x2ab86a][k % 4]), .05, LD, 2 + k * .55, 6.9, 0);
  const pst = textPlane(10, 6, 400, 240, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, 'KLASSE 4b', w / 2, 50, 52, '#d8202a'); for (let i = 0; i < 12; i++) txt(c, 'Patrick', 70 + (i % 3) * 130, 100 + Math.floor(i / 3) * 36, 28, '#1a1a2a'); }); pst.position.set(34.4, 16, -6); pst.rotation.y = -PI / 2; g.add(pst);
  const lamp = new THREE.PointLight(0xfff4e0, 60, 90, 1.3); lamp.position.set(0, 26, 0); g.add(lamp);
  return { g: shadow(g), DESKS, LD }; }
// celda: barrotes al frente (z = +9), litera, váter, ventanuco con rejas, palotes «43» en la pared
export function zelle(scene, X) { const g = room(scene, X, 26, 22, 20, new THREE.MeshStandardMaterial({ color: 0xb8bcc4, roughness: .9 }), new THREE.MeshStandardMaterial({ color: 0x8a8e96, roughness: .9 }));
  const BARS = new THREE.Group(); BARS.position.set(0, 0, 9.4); g.add(BARS); const bm = mat(0x4a4e56, { metalness: .8, roughness: .35 }); for (let x = -12.6; x <= 12.6; x += 1.4) cyl(.16, .16, 22, bm, 8, BARS, x, 11, 0); for (const y of [.4, 8, 21.6]) box(26, .5, .5, bm, .05, BARS, 0, y, 0);
  const bed = new THREE.Group(); bed.position.set(-8, 0, -4); g.add(bed); box(6, .5, 13, mat(0x5a5e66, { metalness: .5 }), .05, bed, 0, 3.4, 0); box(5.6, .9, 12.4, mat(0xd8d8e8), .3, bed, 0, 4.1, 0); box(5.4, 1, 3, mat(0xffffff), .4, bed, 0, 4.8, -4.6); box(5.8, .9, 7, mat(0x6a7a9a), .2, bed, 0, 4.4, 2.5); for (const sx of [-2.6, 2.6]) for (const sz of [-6, 6]) cyl(.16, .16, 3.4, mat(0x5a5e66), 6, bed, sx, 1.7, sz);
  const wc = new THREE.Group(); wc.position.set(9, 0, -6); g.add(wc); cyl(1.2, .9, 2.4, mat(0xe8eef4, { metalness: .6, roughness: .2 }), 16, wc, 0, 1.2, 0); box(2.2, 2.6, .8, mat(0xe8eef4, { metalness: .6, roughness: .2 }), .2, wc, 0, 3, -1.2);
  const win = textPlane(4, 3, 120, 90, (c, w, h) => { c.fillStyle = '#9ad0ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a4e56'; for (let x = 10; x < w; x += 24) c.fillRect(x, 0, 8, h); }, 1.2); win.position.set(4, 15, -9.4); g.add(win);
  const STR = textPlane(9, 4, 540, 240, (c, w, h) => { c.strokeStyle = '#2a2a2a'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 43; i++) { const gi = Math.floor(i / 5), k = i % 5, bx = 18 + (gi % 5) * 104, by = 20 + Math.floor(gi / 5) * 110; if (k < 4) { c.beginPath(); c.moveTo(bx + k * 18, by); c.lineTo(bx + k * 18 + 3, by + 80); c.stroke(); } else { c.beginPath(); c.moveTo(bx - 8, by + 70); c.lineTo(bx + 70, by + 10); c.stroke(); } } });
  STR.position.set(-3, 12, -9.4); g.add(STR);
  const lamp = new THREE.PointLight(0xe8f0ff, 40, 60, 1.3); lamp.position.set(0, 19, 2); g.add(lamp);
  return { g: shadow(g), BARS, bed }; }
// Standesamt: mostrador, cartel, formulario «NAMENSÄNDERUNG», sello
export function amt(scene, X) { const g = room(scene, X, 50, 26, 40, new THREE.MeshStandardMaterial({ color: 0xe8ecd8, roughness: .85 }), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, map: WOOD, roughness: .6 }));
  const T = new THREE.Group(); T.position.set(0, 0, -6); g.add(T); box(26, 6, 4, mat(0x6a4a2a, { roughness: .6 }), .1, T, 0, 3, 0); box(27, .5, 5, mat(0xe8dcc8, { roughness: .4 }), .05, T, 0, 6.2, 0);
  const sg = schild(g, ['STANDESAMT'], 0, 18, -19.3, 0, 20, 4, { posts: false, bg: '#1a3a6a', ink: '#ffffff', frame: 0xc8a050 });
  const ad = textPlane(6, 8, 240, 320, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffce1a'; c.fillRect(0, 0, w, 40); txt(c, 'DEUTSCHLAND', w / 2, 20, 26, '#1a1a1a'); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(w / 2, 150, 60, 0, 7); c.fill(); txt(c, 'P', w / 2, 152, 80, '#ffffff'); txt(c, 'Alle heißen', w / 2, 250, 30, '#1a1a1a'); txt(c, 'PATRICK', w / 2, 290, 40, '#d8202a'); }); ad.position.set(-16, 14, -19.4); g.add(ad);
  const FORM = textPlane(3.4, 4.6, 340, 460, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); txt(c, 'NAMENSÄNDERUNG', w / 2, 40, 30, '#1a1a2a'); c.fillStyle = '#c8c8c8'; for (let i = 0; i < 6; i++) c.fillRect(30, 90 + i * 40, w - 60, 3); txt(c, 'Alter Name:', 30, 110, 26, '#1a1a2a', { align: 'left' }); txt(c, 'Huss', 190, 110, 34, '#2a4aa8', { align: 'left', font: 'Georgia, serif' });
    txt(c, 'Neuer Name:', 30, 200, 26, '#1a1a2a', { align: 'left' }); txt(c, 'PATRICK', 200, 200, 38, '#2a4aa8', { align: 'left', font: 'Georgia, serif' }); });
  FORM.rotation.x = -PI / 2; FORM.position.set(0, 6.5, -5); g.add(keep(FORM));
  const STAMP = textPlane(2.4, 2.4, 240, 240, (c, w, h) => { c.strokeStyle = '#1aa04a'; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, h / 2, 100, 0, 7); c.stroke(); c.save(); c.translate(w / 2, h / 2); c.rotate(-.3); txt(c, 'GENEHMIGT', 0, 0, 40, '#1aa04a'); c.restore(); }); STAMP.material.transparent = true; STAMP.rotation.x = -PI / 2; STAMP.position.set(.4, 6.53, -4.4); g.add(keep(STAMP));
  const lamp = new THREE.PointLight(0xfff4e0, 50, 80, 1.3); lamp.position.set(0, 22, 4); g.add(lamp);
  return { g: shadow(g), FORM, STAMP }; }

// ---------- atrezo ----------
// hoja de examen: nombre y nota (1 verde / 6 roja)
const TESTC = {};
export function testblatt(name, note) { const k = name + note; if (!TESTC[k]) TESTC[k] = textPlane(3.2, 4.4, 320, 440, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8c8e8'; c.lineWidth = 2; for (let y = 120; y < h; y += 26) { c.beginPath(); c.moveTo(16, y); c.lineTo(w - 16, y); c.stroke(); }
  txt(c, 'MATHE-ARBEIT', w / 2, 30, 26, '#1a1a2a'); txt(c, 'Name:', 24, 76, 26, '#1a1a2a', { align: 'left' }); txt(c, name, 110, 74, 42, '#2a4aa8', { align: 'left', font: 'Georgia, serif' });
  const good = note === '1'; c.strokeStyle = good ? '#1aa04a' : '#d8202a'; c.lineWidth = 9; c.beginPath(); c.arc(w * .62, 290, 92, 0, 7); c.stroke(); txt(c, note, w * .62, 296, 150, good ? '#1aa04a' : '#d8202a', { font: 'Georgia, serif' }); txt(c, good ? 'Super!' : 'Oje…', w * .3, 410, 34, good ? '#1aa04a' : '#d8202a', { font: 'Georgia, serif' }); }, .25);
  const p = TESTC[k].clone(); p.material = p.material.clone(); p.material.side = THREE.DoubleSide; p.userData.noOutline = true; return p; }
// el macho cabrío Patrick: cuerpo, 4 patas articuladas, cuello, cabeza con cuernos, barba, collar con chapa «PATRICK»; .set(T, {run, chew, look, mouth})
export function ziegenbock(scene) { const g = new THREE.Group(); scene.add(g); const fur = mat(0xf4ecdc, { roughness: .95 }), brn = mat(0x8a5a32, { roughness: .95 }), hn = mat(0x6a5a48, { roughness: .6 }), hoof = mat(0x2a2220, { roughness: .6 });
  const body = new THREE.Group(); body.position.y = 4.2; g.add(body); box(3.4, 3.2, 6.4, fur, 1.2, body, 0, 0, 0); box(3.5, 1.2, 3, brn, .5, body, 0, 1.2, -1.2); box(1.6, 1.2, 1.4, brn, .5, body, 0, 1, 3.1);
  const tail = new THREE.Group(); tail.position.set(0, 1, -3.2); body.add(tail); box(.6, 1.4, .5, brn, .25, tail, 0, .5, -.2).rotation.x = -.6;
  const legs = []; for (const [x, z] of [[-1.1, 2.3], [1.1, 2.3], [-1.1, -2.3], [1.1, -2.3]]) { const hip = new THREE.Group(); hip.position.set(x, -1, z); body.add(hip); box(.9, 2.2, 1, fur, .35, hip, 0, -1, 0); const kn = new THREE.Group(); kn.position.y = -2.1; hip.add(kn); box(.6, 1.6, .6, fur, .2, kn, 0, -.8, 0); box(.7, .5, .8, hoof, .15, kn, 0, -1.7, .05); legs.push({ hip, kn }); }
  const neck = new THREE.Group(); neck.position.set(0, .9, 2.8); body.add(neck); const nk = box(1.6, 3, 1.6, fur, .6, neck, 0, 1.2, .5); nk.rotation.x = .5;
  const head = new THREE.Group(); head.position.set(0, 2.9, 1.3); neck.add(head); box(1.8, 1.8, 2, fur, .7, head, 0, 0, 0); box(1.3, 1.1, 1.6, fur, .45, head, 0, -.4, 1.3); box(1.2, .3, .3, mat(0x3a2a2a), .1, head, 0, -.25, 2.1);
  const jaw = new THREE.Group(); jaw.position.set(0, -.9, .8); head.add(jaw); box(1.1, .4, 1.4, fur, .2, jaw, 0, 0, .3); const beard = box(.6, 1.6, .5, mat(0xe8e0d0, { roughness: 1 }), .25, jaw, 0, -.8, .5);
  for (const s of [-1, 1]) { const e = box(1.4, .4, .7, fur, .2, head, s * 1.2, .5, -.2); e.rotation.z = s * -.4; sphere(.28, mat(0xffffff, { roughness: .2 }), head, s * .7, .35, .8, 10, 8); const pu = box(.34, .14, .1, mat(0x1a1a1a), .04, head, s * .72, .37, 1.06); g.userData['pu' + s] = pu;
    const horn = new THREE.Mesh(new THREE.TorusGeometry(.9, .22, 8, 16, PI * 1.1), hn); horn.position.set(s * .5, 1.1, -.6); horn.rotation.set(0, PI / 2, PI * .55); horn.scale.z = s; head.add(horn); }
  const col = new THREE.Mesh(new THREE.TorusGeometry(1.0, .16, 8, 20), mat(0xd8202a, { roughness: .4 })); col.rotation.x = PI / 2 - .5; col.position.set(0, 1.7, .85); neck.add(col);
  const chapa = textPlane(1.5, .9, 200, 120, (c, w, h) => { c.fillStyle = '#e8c040'; c.beginPath(); c.roundRect(0, 0, w, h, 26); c.fill(); txt(c, 'PATRICK', w / 2, h / 2 + 2, 46, '#3a2400'); }); chapa.position.set(0, .95, 2.25); chapa.rotation.x = -.25; neck.add(chapa); chapa.userData.noOutline = true;
  shadow(g); g.userData = { ...g.userData, body, legs, neck, head, jaw, tail, chapa };
  g.userData.set = (T, o = {}) => { const run = o.run ?? 0, f = T * (o.freq ?? 9); legs.forEach((l, i) => { const ph = f + (i === 0 || i === 3 ? 0 : PI); l.hip.rotation.x = Math.sin(ph) * .75 * run; l.kn.rotation.x = (Math.max(0, Math.sin(ph + 1.2)) * .9) * run; });
    body.position.y = 4.2 + Math.abs(Math.sin(f)) * .5 * run; body.rotation.x = Math.sin(f * 2) * .04 * run; neck.rotation.x = (o.look ?? 0) + Math.sin(f) * .08 * run; jaw.rotation.x = o.mouth ?? (o.chew ? (Math.sin(T * 10) * .5 + .5) * .3 : 0); jaw.position.x = o.chew ? Math.sin(T * 5) * .15 : 0; tail.rotation.x = Math.sin(T * 14) * .4; head.rotation.y = o.turn ?? 0; };
  g.userData.set(0); return g; }
// autobús urbano amarillo (largo 40)
export function bus(scene) { const g = new THREE.Group(); scene.add(g); const y = mat(0xffc81a, { roughness: .3, metalness: .2 }), gl = mat(0x1a2a36, { roughness: .08, metalness: .5 });
  box(10, 11, 40, y, .8, g, 0, 7, 0); box(10.1, 4, 38, gl, .2, g, 0, 8.6, 0); box(9.8, 5.6, .3, gl, .1, g, 0, 8.6, 20.05); box(10.2, 1.2, 40.2, mat(0x1a1a1a), .1, g, 0, 2, 0);
  for (const z of [-13, 13]) for (const s of [-1, 1]) { const w = cyl(2, 2, 1.4, mat(0x111114), 18, g, s * 4.8, 2, z); w.rotation.z = PI / 2; cyl(1, 1, 1.46, mat(0xc0c4cc, { metalness: .8 }), 12, g, s * 4.8, 2, z).rotation.z = PI / 2; }
  const t = textPlane(8, 1.4, 640, 112, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); txt(c, '7  PATRICKSDORF', w / 2, h / 2 + 3, 80, '#ffb020'); }); t.position.set(0, 11.6, 20.1); g.add(t);
  for (const s of [-1, 1]) box(1.6, .7, .3, mat(0xffffff, { emissive: 0xfff4d8, emissiveIntensity: .6 }), .1, g, s * 3.6, 3.6, 20.05); return shadow(g); }
// megáfono
export function megafon(parent) { const g = new THREE.Group(); parent && parent.add(g); const c = new THREE.Mesh(new THREE.CylinderGeometry(.9, .3, 2, 16, 1, true), mat(0xf4f4f4, { side: THREE.DoubleSide, roughness: .4 })); c.rotation.x = PI / 2; c.position.z = 1; g.add(c); cyl(.32, .32, .8, mat(0xd8202a), 10, g, 0, 0, -.2).rotation.x = PI / 2; box(.3, .9, .4, mat(0x2a2a2a), .1, g, 0, -.5, -.1); return g; }
// ventana rota con agujero y balón
export function kaputtFenster(parent) { const g = new THREE.Group(); parent && parent.add(g); const wf = mat(0xf4f2ec, { roughness: .5 });
  box(7, 9, .6, wf, .1, g, 0, 0, 0); const gl = textPlane(6, 8, 300, 400, (c, w, h) => { c.fillStyle = '#7aa8c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2a3a'; c.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, rr = 60 + (i % 2) * 40; c.lineTo(w * .5 + Math.cos(a) * rr, h * .45 + Math.sin(a) * rr); } c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2 + .2; c.beginPath(); c.moveTo(w * .5 + Math.cos(a) * 70, h * .45 + Math.sin(a) * 70); c.lineTo(w * .5 + Math.cos(a) * 260, h * .45 + Math.sin(a) * 260); c.stroke(); } }, .2);
  gl.position.z = .35; g.add(gl); box(.3, 8, .4, wf, 0, g, 0, 0, .4); box(6, .3, .4, wf, 0, g, 0, 1.4, .4);
  const ball = new THREE.Group(); ball.position.set(1, -6.2, 3); g.add(ball); sphere(1, mat(0xffffff, { roughness: .5 }), ball, 0, 0, 0, 16, 12); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; sphere(.32, mat(0x1a1a1a), ball, Math.cos(a) * .8, Math.sin(a) * .8, .45, 6, 4); }
  for (let i = 0; i < 10; i++) { const sh = new THREE.Mesh(new THREE.TetrahedronGeometry(.3 + (i % 3) * .1), mat(0xa8d8f0, { roughness: .05, metalness: .3, transparent: true, opacity: .8 })); sh.position.set(-2 + i * .5, -7.1, 2 + (i % 3)); sh.rotation.set(i, i * 2, 0); g.add(sh); }
  g.userData.ball = ball; return shadow(g); }
// candado abierto y cadena en el suelo (el patinete robado)
export function kette(parent) { const g = new THREE.Group(); parent && parent.add(g); const m = mat(0xb8bcc4, { metalness: .9, roughness: .3 }); for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 6, 12), m); l.position.set(-2 + i * .45, .15, Math.sin(i) * .3); l.rotation.set(PI / 2, i % 2 ? PI / 2 : 0, 0); g.add(l); }
  box(.9, 1, .5, mat(0xd8a020, { metalness: .8, roughness: .3 }), .1, g, 2.4, .5, 0); const sb = new THREE.Mesh(new THREE.TorusGeometry(.35, .1, 6, 12, PI), m); sb.position.set(2.7, 1.2, 0); sb.rotation.z = .5; g.add(sb);
  const s = textPlane(3.6, 2, 216, 120, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, 'MEIN', w / 2, 36, 40, '#1a1a2a'); txt(c, 'ROLLER!', w / 2, 84, 46, '#d8202a'); }); s.position.set(0, 4.4, 0); g.add(s); cyl(.12, .12, 4, mat(0x6a4a2a), 6, g, 0, 2, -.1); return shadow(g); }
// bombilla (la idea)
export function birne(parent) { const g = new THREE.Group(); parent && parent.add(g); sphere(1, new THREE.MeshStandardMaterial({ color: 0xfff4b0, emissive: 0xffd84a, emissiveIntensity: 3, roughness: .2, toneMapped: false }), g, 0, 1, 0, 18, 14); cyl(.5, .5, .8, mat(0xb8bcc4, { metalness: .8 }), 12, g, 0, -.1, 0); return g; }
// valla de la policía
export function absperrung(parent, w = 10) { const g = new THREE.Group(); parent && parent.add(g); const t = textPlane(w, 1.2, 600, 72, (c, ww, hh) => { for (let x = -hh; x < ww; x += 60) { c.fillStyle = (x / 60) % 2 ? '#ffffff' : '#d8202a'; c.beginPath(); c.moveTo(x, hh); c.lineTo(x + 30, 0); c.lineTo(x + 60, 0); c.lineTo(x + 30, hh); c.fill(); } txt(c, 'POLIZEI', ww / 2, hh / 2 + 2, 50, '#1a1a2a'); }); t.position.y = 3.6; g.add(t);
  for (const s of [-1, 1]) box(.4, 4, 2, mat(0xf4f4f4), .05, g, s * (w / 2 - .5), 2, 0); return shadow(g); }
