// PAPATANZ — mundo propio: «Tanzhausen», pueblo de entramado al pie de un HÜGEL verde; arriba, la cueva de Papa Frita.
// Pueblo (X = 0): calle a lo largo de z (x ∈ [-20, 20]) de z = 130 a z = -170; casas a x = ±34. Plaza con fuente y escenario en z ≈ -195.
// El Hügel: cúpula verde en (0, 0, HZ), radio HR, alto HH; un sendero de tierra sube en zigzag hasta la cueva de la cima.
// Ladera (X = 4000): sendero de tierra que sube hacia -z por la hierba; abajo, el pueblo.  Cima (X = 7000): boca de la cueva entre rocas.
// Cueva por dentro (X = 10000): Papa Frita gigante y flaca en (0, 0, -6); un agujero en el techo por donde salen volando los euros.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, tree, bench } from './props.js';
import { FONT } from './sets.js';
import { giebelHaus } from './xwelt.js';
import { shade, glowM, laterne, mountains } from './nsets.js';
import { cafeTisch, bunting, miniTown, schild } from './gwelt.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
const dirtT = () => noiseTex('#c8843e', ['#b06e30', '#d8964e', '#a86a2e', '#e0a060'], 2400, 2, 1);
export const HZ = -470, HR = 260, HH = 120;

// ---------- billetes de euro (5 colores: 5 gris, 10 rojo, 20 azul, 50 naranja, 100 verde) ----------
const EURC = [['#b8c0c8', '#5a6470', '5'], ['#f08a8a', '#a8282a', '10'], ['#8ab4f0', '#2a4aa8', '20'], ['#f4b46a', '#b0621a', '50'], ['#8ad08a', '#2a7a3a', '100']];
export const euroT = (() => { const T = []; return i => T[i] ??= canvasTex(160, 80, (c, w, h) => { const [bg, fg, v] = EURC[i % 5]; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8);
  c.fillStyle = fg; c.globalAlpha = .35; c.beginPath(); c.arc(w * .3, h / 2, 22, 0, 7); c.fill(); c.globalAlpha = 1; c.font = `700 34px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', w * .3, h / 2 + 2); c.font = `700 30px ${FONT}`; c.fillText(v, w * .72, h / 2 + 2);
  for (let k = 0; k < 6; k++) { c.fillRect(w * .55 + k * 9, 10, 4, 6); } }); })();
// textura de montón de billetes (para el suelo de dinero, el mar y los montones)
export const geldT = (() => { let T = null; return () => T ??= canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#7ab07a'; c.fillRect(0, 0, w, h); const r = RNG(17);
  for (let i = 0; i < 520; i++) { const [bg, fg] = EURC[Math.floor(r() * 5)]; c.save(); c.translate(r() * w, r() * h); c.rotate(r() * PI); c.fillStyle = bg; c.fillRect(-26, -13, 52, 26); c.strokeStyle = fg; c.lineWidth = 2; c.strokeRect(-24, -11, 48, 22); c.fillStyle = fg; c.font = `700 14px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', -10, 1); c.restore(); }
  c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 300; i++) c.fillRect(r() * w, r() * h, 3, 3); }); })();
export function geldBoden(par, w, d, rep_ = 20) { const m = mat(0xffffff, { map: rep(geldT(), rep_, rep_ * d / w), roughness: .85 }); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 40, 40), m); p.rotation.x = -PI / 2; p.receiveShadow = true;
  const pos = p.geometry.attributes.position, r = RNG(3); for (let i = 0; i < pos.count; i++) pos.setZ(i, (Math.sin(pos.getX(i) * .3) * Math.cos(pos.getY(i) * .27) + r() * .6) * .35); p.geometry.computeVertexNormals(); par.add(p); return p; }
// montón de billetes (cúpula irregular)
export function geldHaufen(par, r0 = 3, h = 2.2) { const geo = new THREE.SphereGeometry(r0, 28, 14, 0, 6.283, 0, PI / 2); const pos = geo.attributes.position, r = RNG(5); for (let i = 0; i < pos.count; i++) { const k = 1 + (r() - .5) * .1; pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); pos.setY(i, pos.getY(i) * h / r0); } geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat(0xffffff, { map: rep(geldT(), 3, 2), roughness: .85 })); m.castShadow = m.receiveShadow = true; par.add(m); return m; }

// ---------- globo aerostático del cartero (cesta, llama, franjas amarillas y azules, «POST») ----------
export function ballon(par) { const g = G(par); const stripeT = canvasTex(512, 256, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#ffd21a' : '#1e3a9a'; c.fillRect(i * w / 12, 0, w / 12 + 1, h); } c.fillStyle = '#fff'; c.font = `700 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const x of [.25, .75]) { c.fillStyle = '#d8202f'; c.beginPath(); c.roundRect(w * x - 100, h * .5 - 44, 200, 88, 20); c.fill(); c.fillStyle = '#fff'; c.fillText('POST', w * x, h * .5 + 4); } });
  const geo = new THREE.SphereGeometry(6, 40, 24); const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < 0) { const k = 1 + y / 6 * .55; pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); } } geo.computeVertexNormals();
  const env = new THREE.Mesh(geo, mat(0xffffff, { map: stripeT, roughness: .55 })); env.position.y = 14; env.scale.y = 1.15; env.castShadow = true; g.add(env);
  const wick = mat(0x9a6a3a, { map: rep(noiseTex('#9a6a3a', ['#7a4e26', '#b8844a'], 900, 2, 1), 2, 1), roughness: .9 }); box(3.2, 2.4, 3.2, wick, .2, g, 0, 1.2, 0); box(3.4, .3, 3.4, mat(0x5a3a1a), .05, g, 0, 2.45, 0);
  for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) { const r_ = cyl(.06, .06, 6.5, mat(0x3a2a1a), 4, g, x * .9, 5.6, z * .9); r_.rotation.z = -x * .07; r_.rotation.x = z * .07; }
  const fl = sphere(.6, glowM(0xffa040, 3), g, 0, 6.4, 0, 10, 8); fl.scale.y = 1.8; g.userData.flame = fl;
  // sacas de cartas colgando de la cesta
  for (const s of [-1, 1]) { const b = sphere(.7, mat(0xffd21a, { roughness: .8 }), g, s * 1.9, 1.2, 0, 10, 8); b.scale.y = 1.2; }
  return g; }

// ---------- el pueblo ----------
export function tanzhausen(scene, M) { const g = G(scene);
  plane(3000, 3000, mat(0xffffff, { roughness: 1, map: rep(grassT(), 200, 200) }), g, 0, -.05, 0);
  plane(40, 330, M.cobble, g, 0, .02, -20); for (const s of [-1, 1]) plane(6, 330, M.pavers, g, s * 23, .05, -20);
  for (const s of [-1, 1]) box(.5, .5, 330, M.stone, .05, g, s * 20.2, .2, -20);
  const H = []; let ci = 0;
  for (const [x0, ry] of [[-34, PI / 2], [34, -PI / 2]]) { for (let z = 130; z > -165;) { const wid = 13 + (ci * 7) % 6; H.push({ g: giebelHaus(g, x0, z - wid / 2, wid, 2 + (ci % 3 === 0 ? 1 : 0), ci % 2 ? 'curve' : 'step', ci + 1, ry, M), x: x0, z: z - wid / 2, ry, wid }); z -= wid + .3; ci++; } }
  for (let q = 0; q < 34; q++) { const a = q / 34 * 6.283, rr = 110 + (q % 3) * 26; const x = Math.sin(a) * rr, z = Math.cos(a) * rr * 1.3 - 20; if (z < -200) continue; giebelHaus(g, x, z, 15, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + PI, M); }
  // 7 carteles «OMAS BÄCKEREI» (se ven solo cuando la abuela es rica)
  const BAK = G(g); BAK.visible = false; const bakS = schild('OMAS BÄCKEREI', 10, 2, '#f4e0b0', '#8a3a12', '#d8902a', .6);
  H.slice(0, 14).filter((_, i) => i % 2 === 0).slice(0, 7).forEach(h => { const s = bakS.clone(); const dx = h.ry > 0 ? 1 : -1; s.position.set(h.x + dx * 8.3, 9.2, h.z); s.rotation.y = h.ry; BAK.add(s); });
  // café con terraza (izq.)
  const CAFE = G(g, -14, 0, 30); { const sg = schild('CAFÉ TANZ', 10, 1.8, '#5a2a12', '#ffe8c0', '#e8a040'); sg.position.set(-6.8, 10, 0); sg.rotation.y = PI / 2; CAFE.add(sg); [[0, -6], [0, 6], [6, 0]].forEach(([x, z], i) => cafeTisch(CAFE, x, z, [0xd82a2a, 0x2a8a4a, 0xf2a43c][i])); }
  for (let z = 110; z > -160; z -= 34) for (const s of [-1, 1]) laterne(g, s * 18.5, z + (s > 0 ? 12 : 0));
  for (const [x, z] of [[-17, 90], [17, 10], [-17, -60], [17, -110], [-17, -130]]) { const t = G(g, x, 0, z); cyl(1.8, 2, 1.4, mat(0x8a8a90, { roughness: .8 }), 12, t, 0, .7, 0); tree(t, 0, 0, .8); }
  for (const z of [100, 60, 0, -60, -120]) bunting(g, [-22, 15, z], [22, 15, z + 4], 18);
  // plaza al final de la calle
  plane(120, 60, M.cobble, g, 0, .03, -195);
  // el Hügel verde con su sendero y la cueva arriba
  const HU = huegel(g);
  mountains(g, 0, -300, 1100, 5);
  // suelo de dinero (altura variable) y lluvia (desde main)
  const GB = geldBoden(g, 46, 340, 30); GB.position.set(0, .3, -20); GB.visible = false;
  return { g: shade(g), H, CAFE, BAK, HU, GB }; }

// cúpula verde con sendero en zigzag y cueva en la cima
function huegel(par) { const g = G(par, 0, 0, HZ);
  const geo = new THREE.SphereGeometry(HR, 96, 32, 0, 6.283, 0, PI / 2); const pos = geo.attributes.position, r = RNG(4);
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); pos.setY(i, y * HH / HR + Math.sin(pos.getX(i) * .05) * Math.cos(pos.getZ(i) * .04) * 4 * (y / HR)); } geo.computeVertexNormals();
  const dome = new THREE.Mesh(geo, mat(0xffffff, { map: rep(grassT(), 60, 30), roughness: .95 })); dome.receiveShadow = true; dome.castShadow = true; g.add(dome);
  // sendero: tubo plano de tierra que sube en zigzag por la cara delantera (+z)
  const pts = []; for (let i = 0; i <= 60; i++) { const k = i / 60, rr = HR * (1 - k * .97), a = Math.sin(k * PI * 3.2) * .35; const x = Math.sin(a) * rr, z = Math.cos(a) * rr, y = Math.sqrt(Math.max(0, 1 - (rr / HR) ** 2)) * HH + .6; pts.push(new THREE.Vector3(x, y, z)); }
  const cur = new THREE.CatmullRomCurve3(pts); const path = new THREE.Mesh(new THREE.TubeGeometry(cur, 200, 3.2, 6), mat(0xffffff, { map: rep(dirtT(), 40, 1), roughness: 1 })); path.scale.y = .25; path.position.y = .5; path.receiveShadow = true; g.add(path);
  // árboles por la ladera
  for (let i = 0; i < 40; i++) { const a = (r() - .5) * 2.8, rr = HR * (.25 + r() * .7); const x = Math.sin(a) * rr, z = Math.cos(a) * rr, y = Math.sqrt(Math.max(0, 1 - (rr / HR) ** 2)) * HH; if (Math.abs(a - Math.sin((1 - rr / HR) / .97 * PI * 3.2) * .35) < .12) continue; tree(G(g, x, y - 1, z), 0, 0, 1.2 + r()); }
  // cima: rocas y la boca oscura de la cueva
  const top = G(g, 0, HH - 1, 0); const rock = mat(0x8a8070, { map: rep(noiseTex('#8a8070', ['#6a6258', '#a8a090', '#7a7266'], 1600, 2, 1), 2, 2), roughness: .95 });
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; if (Math.abs(Math.sin(a / 2)) < .2) continue; const s = sphere(6 + r() * 5, rock, top, Math.sin(a) * 14, 4 + r() * 4, Math.cos(a) * 14 - 4, 10, 8); s.scale.y = .8; s.castShadow = true; }
  const mouth = sphere(9, mat(0x0a0606, { roughness: 1 }), top, 0, 3, 9.5, 18, 12); mouth.scale.set(1, .9, .35);
  const beam = G(top, 0, 10, -4); g.userData.beam = beam;
  return { g, top, path: cur }; }

// ---------- la ladera (sendero que sube por la hierba) ----------
export function ladera2(scene, X) { const g = G(scene, X);
  plane(600, 600, mat(0xffffff, { map: rep(grassT(), 50, 50), roughness: .95 }), g, 0, 0, 0);
  const pathM = mat(0xffffff, { map: rep(dirtT(), 1, 40), roughness: 1 }); plane(7, 400, pathM, g, 0, .04, -60);
  const r = RNG(12); for (let i = 0; i < 70; i++) { const x = (r() < .5 ? -1 : 1) * (8 + r() * 60), z = 40 - r() * 220; tree(G(g, x, 0, z), 0, 0, .9 + r() * .8); }
  for (let i = 0; i < 40; i++) { const x = (r() < .5 ? -1 : 1) * (5 + r() * 20), z = 30 - r() * 160; sphere(.6 + r() * .9, mat([0xff6a8a, 0xffd23f, 0xffffff, 0xb07ad8][i % 4], { roughness: .7 }), g, x, .3, z, 8, 6); }
  // la colina sigue subiendo detrás (la cima con rocas)
  const back = new THREE.Mesh(new THREE.SphereGeometry(300, 64, 24, 0, 6.283, 0, PI / 2), mat(0xffffff, { map: rep(grassT(), 40, 20), roughness: .95 })); back.scale.y = .45; back.position.set(0, -20, -420); g.add(back);
  // abajo, a lo lejos, el pueblo en miniatura
  const low = G(g, 0, -180, 420); plane(3000, 3000, mat(0xffffff, { map: rep(grassT(), 120, 120), roughness: 1 }), low, 0, 0, 0); miniTown(low, 0, 0, 1.6);
  return { g: shade(g) }; }

// ---------- la cima: rocas y la boca de la cueva (la boca mira a +z) ----------
export function gipfel2(scene, X) { const g = G(scene, X);
  plane(400, 400, mat(0xffffff, { map: rep(grassT(), 40, 40), roughness: .95 }), g, 0, 0, 0);
  const rock = mat(0x8a8070, { map: rep(noiseTex('#8a8070', ['#6a6258', '#a8a090', '#7a7266'], 1600, 2, 1), 2, 2), roughness: .95 }); const r = RNG(31);
  for (let i = 0; i < 18; i++) { const a = -1.9 + i / 17 * 3.8 + PI; const s = sphere(4 + r() * 3.5, rock, g, Math.sin(a) * 11, 3 + r() * 3, Math.cos(a) * 9 - 8, 12, 9); s.scale.set(1, .85, 1); s.castShadow = true; }
  for (let i = 0; i < 6; i++) { const s = sphere(4.5, rock, g, -9 + i * 3.6, 10.5 + Math.sin(i) * .8, -4, 12, 9); s.scale.set(1, .6, 1); s.castShadow = true; }
  const mouth = sphere(7, mat(0x0a0606, { roughness: 1 }), g, 0, 4, -4.5, 18, 12); mouth.scale.set(1, 1, .3);
  plane(7, 60, mat(0xffffff, { map: rep(dirtT(), 1, 8), roughness: 1 }), g, 0, .05, 26);
  for (let i = 0; i < 30; i++) { const x = (r() - .5) * 120, z = 30 + r() * 60; if (Math.abs(x) < 6) continue; sphere(.5 + r() * .7, mat([0xff6a8a, 0xffd23f, 0xffffff][i % 3], { roughness: .7 }), g, x, .3, z, 8, 6); }
  const low = G(g, 0, -200, 0); plane(4000, 4000, mat(0xffffff, { map: rep(grassT(), 140, 140), roughness: 1 }), low, 0, 0, 0); miniTown(low, 0, 600, 2.2);
  return { g: shade(g) }; }

// ---------- la cueva por dentro: vacía (sin cama, sin kétchup); agujero en el techo ----------
export function hoehle2(scene, X) { const g = G(scene, X);
  const rockT = rep(noiseTex('#7a6a5a', ['#5a4c40', '#8a7a68', '#6a5a4c', '#9a8a76'], 3000, 4, 1), 5, 3);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(22, 40, 24, 0, 6.283, 0, PI / 2), mat(0xffffff, { map: rockT, roughness: .95, side: THREE.BackSide })); shell.scale.set(1.1, .72, 1); shell.receiveShadow = true; g.add(shell);
  const pos = shell.geometry.attributes.position, r = RNG(41); for (let i = 0; i < pos.count; i++) { const k = 1 + (r() - .5) * .08; pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); } shell.geometry.computeVertexNormals();
  plane(60, 60, mat(0xffffff, { map: rep(dirtT(), 6, 6), roughness: 1 }), g, 0, .02, 0);
  // la entrada (luz de día) detrás de la cámara, en +z
  // marcas vacías: la huella de la cama y una estantería de kétchup vacía
  const bedMark = plane(9, 5, mat(0x5a4030, { roughness: 1, transparent: true, opacity: .55 }), g, 10, .05, -6); bedMark.rotation.z = .3;
  const sh = G(g, -12, 0, -9); sh.rotation.y = .6; { const wd = mat(0x7a5232, { roughness: .8 }); for (const y of [2.5, 5, 7.5]) box(7, .3, 2, wd, .05, sh, 0, y, 0); for (const s of [-1, 1]) box(.3, 8, 2, wd, .05, sh, s * 3.4, 4, 0);
    const lbl = schild('KETCHUP', 5, 1.1, '#b4120e', '#ffffff', '#ffffff', .62); lbl.position.set(0, 8.6, 1.05); sh.add(lbl); }
  // agujero en el techo con luz
  const hole = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), new THREE.MeshBasicMaterial({ color: 0xcfe8ff })); hole.rotation.x = PI / 2; hole.position.set(0, 15.7, -6); g.add(hole);
  const beamM = new THREE.MeshBasicMaterial({ color: 0xfff4d0, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending }); const beam = new THREE.Mesh(new THREE.CylinderGeometry(3, 5, 16, 24, 1, true), beamM); beam.position.set(0, 8, -6); g.add(beam);
  // piedrecitas y raíces
  for (let i = 0; i < 26; i++) { const a = r() * 6.283, d = 8 + r() * 12; sphere(.3 + r() * .7, mat(0x6a5a4a, { roughness: 1 }), g, Math.cos(a) * d, .2, Math.sin(a) * d - 4, 8, 6); }
  const lamp = new THREE.PointLight(0xffd8a0, 0, 60, 1.4); lamp.position.set(0, 12, 4); g.add(lamp);
  return { g: shade(g), hole, beam, lamp, shelf: sh, bedMark }; }

// ---------- salero dorado, almohada y kétchup (lo que vendió) ----------
export function salzstreuer(par, s = 1) { const g = G(par); g.scale.setScalar(s); const gm = new THREE.MeshStandardMaterial({ color: 0xf4b41a, metalness: .75, roughness: .2, emissive: 0x7a4a00, emissiveIntensity: .35 });
  const b = cyl(.55, .7, 1.8, gm, 20, g, 0, .9, 0); const t = sphere(.56, gm, g, 0, 1.8, 0, 16, 10); t.scale.y = .6; for (let i = 0; i < 5; i++) sphere(.07, mat(0x2a1a00), g, Math.cos(i * 1.256) * .25, 2.12, Math.sin(i * 1.256) * .25, 6, 4); return g; }
export function kissen(par, s = 1, geld = false) { const g = G(par); g.scale.setScalar(s); const m = geld ? mat(0xffffff, { map: rep(geldT(), 1, 1), roughness: .8 }) : mat(0xf4a0c0, { roughness: .9 }); const p = sphere(1.6, m, g, 0, .6, 0, 20, 12); p.scale.set(1.3, .42, .9); p.castShadow = true; return g; }
