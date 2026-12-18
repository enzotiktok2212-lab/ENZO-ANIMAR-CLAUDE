// BALLON — mundo propio: globos con cuerda atados a la muñeca, nudo de dos cuerdas, Kirmes con Kettenkarussell,
// casa con garaje (tejado para las estrellas fugaces), Seifenkiste, atrezo (tijeras de costura, caja de mudanza, lupa, pinzas, aceite).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree } from './props.js';
import { FONT } from './sets.js';
import { giebelHaus, stand, lichter, LITWIN } from './xwelt.js';
import { shade, glowM } from './vwelt.js';
import { laterne } from './nsets.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- globos ----------
// material de látex: brillo de barniz, algo translúcido
const latex = col => new THREE.MeshPhysicalMaterial({ color: col, roughness: .22, metalness: 0, clearcoat: 1, clearcoatRoughness: .12, sheen: .4, sheenColor: new THREE.Color(0xffffff), transmission: .08, thickness: .5 });
export function ballonMesh(col, size = 1) { const g = new THREE.Group(); const m = latex(col);
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 22), m); b.scale.set(1, 1.18, 1); b.position.y = 1.18; b.castShadow = true; g.add(b);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.16, .32, 10), m); tip.rotation.x = PI; tip.position.y = .05; g.add(tip);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.12, .05, 6, 12), m); ring.rotation.x = PI / 2; ring.position.y = -.1; g.add(ring);
  // reflejo (brillo) para que se lea como globo
  const hl = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 })); hl.position.set(-.42, 1.7, .62); hl.scale.set(1, 1.6, .4); hl.userData.noAO = true; g.add(hl);
  g.scale.setScalar(size); g.userData.size = size; g.userData.body = b; return g; }
const strM = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: .7 });
// cuerda: tubo que se rehace cada fotograma entre dos puntos, con caída y balanceo
export function cuerda(parent, col = 0xf4f0e6) { const m = col === 0xf4f0e6 ? strM : new THREE.MeshStandardMaterial({ color: col, roughness: .7 });
  const me = new THREE.Mesh(new THREE.BufferGeometry(), m); me.castShadow = true; parent.add(me); me.frustumCulled = false;
  me.set = (a, b, sag = .3, sway = 0, r = .045) => { const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(V(a.x + (b.x - a.x) * k + Math.sin(k * PI) * sway, a.y + (b.y - a.y) * k - Math.sin(k * PI) * sag, a.z + (b.z - a.z) * k + Math.sin(k * PI) * sway * .5)); }
    me.geometry.dispose(); me.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, r, 5, false); };
  return me; }
// nudo: dos «torus knots» entrelazados con los colores de las dos cuerdas; k = cuánto queda del nudo (1 entero → 0 casi deshecho)
export function knoten(parent, colA = 0xf06a6a, colB = 0xffd84a) { const g = new THREE.Group(); parent.add(g);
  const a = new THREE.Mesh(new THREE.TorusKnotGeometry(.5, .13, 90, 8, 2, 3), new THREE.MeshStandardMaterial({ color: colA, roughness: .7 }));
  const b = new THREE.Mesh(new THREE.TorusKnotGeometry(.5, .13, 90, 8, 3, 2), new THREE.MeshStandardMaterial({ color: colB, roughness: .7 })); b.rotation.set(.6, .4, 0);
  const c = new THREE.Mesh(new THREE.TorusKnotGeometry(.36, .1, 70, 8, 2, 5), new THREE.MeshStandardMaterial({ color: colA, roughness: .7 })); c.rotation.set(0, 1.2, .5);
  for (const m of [a, b, c]) { m.castShadow = true; g.add(m); }
  g.userData.parts = [a, b, c]; g.setK = k => { c.visible = k > .45; b.scale.setScalar(.55 + .45 * k); a.scale.setScalar(.6 + .4 * k); }; return g; }

// ---------- Kirmes (feria): Kettenkarussell en el centro, puestos, noria, guirnaldas, casas de fondo ----------
export function kirmes(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, mat(0xffffff, { roughness: 1, map: rep(grassT(), 160, 160) }), g, 0, -.04, 0);
  plane(160, 160, mat(0xffffff, { map: rep(noiseTex('#c8b48a', ['#b8a47a', '#d8c49a', '#a8946a'], 4000, 2, 1), 30, 30), roughness: 1 }), g, 0, .02, 0);
  // Kettenkarussell
  const KK = G(g, 0, 0, 0); const red = mat(0xd8202a, { roughness: .4 }), gold = mat(0xe8b830, { metalness: .8, roughness: .25 }), wh = mat(0xf8f4ec, { roughness: .5 });
  cyl(9, 10, 1.2, mat(0x5a3a22, { roughness: .7 }), 32, KK, 0, .6, 0); cyl(9.4, 9.4, .25, gold, 32, KK, 0, 1.3, 0);
  const mast = cyl(1.3, 1.6, 15, mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { for (let y = -h; y < h * 2; y += 16) { c.fillStyle = '#d8202a'; c.fillRect(0, y, w, 8); c.fillStyle = '#ffffff'; c.fillRect(0, y + 8, w, 8); } }), 1, 3), roughness: .4 }), 20, KK, 0, 7.5, 0);
  const TOP = G(KK, 0, 15, 0); // gira
  const tex = canvasTex(256, 64, (c, w, h) => { for (let k = 0; k < 16; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#d8202a'; c.fillRect(k * w / 16, 0, w / 16 + 1, h); } c.fillStyle = '#e8b830'; c.fillRect(0, h - 10, w, 10); });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(12, 5, 32, 1, true), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, side: THREE.DoubleSide })); roof.position.y = 3.5; TOP.add(roof);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 1.6, 32, 1, true), new THREE.MeshStandardMaterial({ map: rep(tex, 2, 1), roughness: .5, side: THREE.DoubleSide })); skirt.position.y = .6; TOP.add(skirt);
  sphere(1.1, gold, TOP, 0, 6.4, 0, 12, 10); cyl(.15, .15, 3, gold, 6, TOP, 0, 7.8, 0);
  const bm = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd890, emissiveIntensity: .8, roughness: .3 }); for (let k = 0; k < 32; k++) { const a = k / 32 * 2 * PI; sphere(.25, bm, TOP, Math.cos(a) * 12.1, -.2, Math.sin(a) * 12.1, 6, 5); }
  // sillas colgantes: 16 posiciones alrededor; cadenas y asiento (cada una con su grupo que se orienta según el giro)
  const SEATS = []; const chainM = mat(0xc8ccd4, { metalness: .85, roughness: .3 });
  const seatCols = [0x3a8ad8, 0xffd23f, 0x5ad86a, 0xff6aa0];
  for (let k = 0; k < 16; k++) { const s = G(TOP, 0, 0, 0); const sw = G(s, 0, 0, 0); // sw: péndulo
    const L = 11; for (const dx of [-.7, .7]) { const ch = cyl(.05, .05, L, chainM, 4, sw, dx, -L / 2, 0); }
    const seat = G(sw, 0, -L, 0); box(1.8, .25, 1.6, mat(seatCols[k % 4], { roughness: .35 }), .1, seat, 0, 0, 0); box(1.8, 1.6, .2, mat(seatCols[k % 4], { roughness: .35 }), .1, seat, 0, .8, -.75); box(1.9, .15, .15, chainM, .02, seat, 0, .9, .8);
    s.userData = { a: k / 16 * 2 * PI }; SEATS.push({ s, sw, seat, L }); }
  // pose del carrusel: ang = giro, phi = ángulo de salida de las sillas (0 quieto … 1 rad girando rápido)
  // pose del carrusel: ang = giro (las sillas avanzan hacia +a), phi = ángulo de salida de las sillas (0 quieto … ~1 rad girando rápido)
  // cada silla: grupo s en el borde (x local = radial hacia fuera, z local = sentido de la marcha); sw = péndulo que sale hacia fuera
  const pose = (ang, phi) => { TOP.rotation.y = -ang; for (const S of SEATS) { const a = S.s.userData.a; S.s.position.set(Math.cos(a) * 10.4, 0, Math.sin(a) * 10.4); S.s.rotation.set(0, -a, 0); S.sw.rotation.set(0, 0, phi); } };
  // puestos y atracciones de fondo
  const ST = [stand(g, -26, -18, .6, '#d81a2a', 0), stand(g, 26, -20, -.6, '#1a6ad8', 1), stand(g, -30, 14, 1.4, '#1a8a4a', 2), stand(g, 30, 16, -1.6, '#d8a020', 1), stand(g, 0, -34, 0, '#8a3ad8', 0)];
  // noria
  const RR = G(g, -14, 0, -70); const rm = mat(0xf4f4f4, { metalness: .5, roughness: .4 }); for (const s of [-1, 1]) { const l = cyl(.6, .6, 34, rm, 8, RR, s * 9, 15, -3); l.rotation.z = s * .28; const l2 = cyl(.6, .6, 34, rm, 8, RR, s * 9, 15, 3); l2.rotation.z = s * .28; }
  const WHEEL = G(RR, 0, 30, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(24, .5, 8, 64), rm); WHEEL.add(ring); for (let k = 0; k < 16; k++) { const a = k / 16 * 2 * PI; const sp = cyl(.25, .25, 24, rm, 4, WHEEL, Math.cos(a) * 12, Math.sin(a) * 12, 0); sp.rotation.z = a + PI / 2; const gd = G(WHEEL, Math.cos(a) * 24, Math.sin(a) * 24, 0); box(3.4, 3, 3, mat(seatCols[k % 4], { roughness: .4 }), .2, gd, 0, -2.4, 0); }
  for (let k = 0; k < 48; k++) { const a = k / 48 * 2 * PI; sphere(.3, bm, WHEEL, Math.cos(a) * 24, Math.sin(a) * 24, .6, 6, 5); }
  // casas del pueblo detrás (nunca monte vacío)
  let ci = 3; for (let q = 0; q < 22; q++) { const a = q / 22 * 2 * PI, rr = 96 + (q % 3) * 16; giebelHaus(g, Math.sin(a) * rr, Math.cos(a) * rr, 15, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + PI, M); }
  for (const [x, z] of [[-40, 30], [40, 32], [-44, -30], [44, -34]]) laterne(g, x, z);
  for (const [x, z] of [[-52, 8], [54, -4], [-20, 48], [22, 50]]) tree(g, x, z, 1.1);
  for (let q = 0; q < 4; q++) g.add(lichter(g, [-40, 16, -40 + q * 24], [40, 16, -36 + q * 24], 30, 3));
  const sign = textPlane(18, 3.6, 720, 144, (c, w, h) => { c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8b830'; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'KETTENKARUSSELL', w / 2, h / 2 + 4, 84, '#ffffff'); });
  sign.position.set(0, 2.2, 12.3); sign.material.emissive = new THREE.Color(0xffffff); sign.material.emissiveMap = sign.material.map; sign.material.emissiveIntensity = .25; TOP.add(sign);
  return { g: shade(g), KK, TOP, SEATS, pose, WHEEL, ST }; }

// ---------- casa de Paul por fuera: casa, garaje con tejado plano, calle en cuesta (Seifenkiste) ----------
export function paulsHaus(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, mat(0xffffff, { map: rep(grassT(), 160, 160) }), g, 0, -.04, 0);
  plane(40, 30, M.pavers, g, 6, .02, 10);
  const H = giebelHaus(g, -6, -8, 22, 2, 'curve', 1, 0, M);
  // garaje (tejado plano a 9 de alto; z frontal = 8)
  const GA = G(g, 20, 0, -6); box(16, 9, 16, mat(0xf0e8dc, { roughness: .85 }), .1, GA, 0, 4.5, 0); box(16.8, .6, 16.8, mat(0x6a6a70, { roughness: .8 }), .05, GA, 0, 9.3, 0);
  const door = box(11, 6.5, .3, mat(0xd8dcd0, { roughness: .5 }), .05, GA, 0, 3.3, 8.05); for (let k = 0; k < 6; k++) box(11, .1, .1, mat(0xb8bcb0), 0, GA, 0, 1 + k * 1, 8.25);
  // calle en cuesta con casas (para la Seifenkiste): rampa larga hacia -x
  const ST = G(g, 0, 0, 40); const road = plane(300, 16, M.asph || mat(0x4a4a50, { roughness: .9 }), ST, -120, .05, 0);
  for (let k = 0; k < 9; k++) giebelHaus(g, -30 - k * 22, 56, 18, 2, k % 2 ? 'step' : 'curve', k + 5, PI, M);
  for (let k = 0; k < 6; k++) giebelHaus(g, -40 - k * 26, 22, 20, 2, k % 2 ? 'curve' : 'step', k + 1, 0, M);
  for (const [x, z] of [[-20, 30], [-70, 30], [-120, 30], [8, 30]]) laterne(g, x, z);
  for (const [x, z] of [[34, 14], [36, -24], [-26, 12]]) tree(g, x, z, 1.1);
  // ciudad de fondo
  let ci = 7; for (let q = 0; q < 18; q++) { const a = q / 18 * 2 * PI, rr = 150 + (q % 3) * 20; giebelHaus(g, Math.sin(a) * rr, Math.cos(a) * rr, 16, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + PI, M); }
  return { g: shade(g), GA, H }; }

// ---------- pasillo con la puerta del baño ----------
export function flur(scene, X) { const g = G(scene, X); const wall = mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#e8eef4'; c.fillRect(0, 0, w, h); c.fillStyle = '#dce4ec'; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 6, h); }), 5, 2), roughness: .9 });
  box(30, .4, 20, mat(0xffffff, { map: rep(noiseTex('#a8784a', ['#946640', '#b8885a'], 1400, 3, 1), 4, 3), roughness: .6 }), 0, g, 0, -.2, 0);
  box(30, 16, .4, wall, 0, g, 0, 8, -10); for (const s of [-1, 1]) box(.4, 16, 20, wall, 0, g, s * 15, 8, 0); box(30, .4, 20, mat(0xf4f0e8), 0, g, 0, 16, 0);
  const D = G(g, 0, 0, -9.7); box(6, 11, .4, mat(0xf8f8f4, { roughness: .4 }), .05, D, 0, 5.5, 0); sphere(.3, mat(0xd8b040, { metalness: .9, roughness: .2 }), D, 2.2, 5.4, .4, 10, 8);
  const pl = textPlane(2.6, 1.2, 130, 60, (c, w, h) => { c.fillStyle = '#3a8ad8'; c.fillRect(0, 0, w, h); txt(c, 'BAD', w / 2, h / 2 + 2, 40, '#ffffff'); }); pl.position.set(0, 8.6, .25); D.add(pl);
  for (const s of [-1, 1]) { const f = textPlane(3, 4, 150, 200, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = s < 0 ? '#5ab8e8' : '#e88a5a'; c.fillRect(14, 14, w - 28, h - 28); }); f.position.set(s * 9, 8, -9.75); g.add(f); }
  return { g: shade(g), D }; }

// ---------- atrezo ----------
export function schere(parent, s = 1, col = 0xd8202a) { const g = G(parent); g.scale.setScalar(s); const st = mat(0xe8ecf4, { metalness: .55, roughness: .28 }), pl = mat(col, { roughness: .35 });
  const mkHalf = side => { const h = G(g); const bl = new THREE.Mesh(new THREE.BoxGeometry(.18, 3.2, .06), st); bl.position.set(0, 1.7, 0); h.add(bl); const tip = new THREE.Mesh(new THREE.ConeGeometry(.1, .5, 4), st); tip.position.set(0, 3.5, 0); h.add(tip);
    const r = new THREE.Mesh(new THREE.TorusGeometry(.42, .12, 8, 18), pl); r.position.set(side * .25, -.6, 0); r.scale.y = side > 0 ? 1.3 : 1; h.add(r); return h; };
  const A = mkHalf(1), B = mkHalf(-1); sphere(.13, st, g, 0, .1, .06, 8, 6);
  g.open = k => { A.rotation.z = -k * .35; B.rotation.z = k * .35; }; g.open(0); return g; }
export function karton(parent, text = 'MÜNCHEN') { const g = G(parent); const c = mat(0xc8965a, { roughness: .9 }); box(3.2, 2.4, 2.4, c, .05, g, 0, 1.2, 0); box(3.22, .1, .6, mat(0xd8b880, { roughness: .6 }), 0, g, 0, 2.42, 0);
  const t = textPlane(2.6, .9, 260, 90, (cx, w, h) => { cx.fillStyle = 'rgba(0,0,0,0)'; txt(cx, text, w / 2, h / 2 + 2, 46, '#1a1a1a'); }); t.material.transparent = true; t.position.set(0, 1.3, 1.22); g.add(t); return g; }
export function lupe(parent) { const g = G(parent); const r = new THREE.Mesh(new THREE.TorusGeometry(.7, .1, 8, 24), mat(0x2a2a2a, { metalness: .6 })); g.add(r); const gl = new THREE.Mesh(new THREE.CircleGeometry(.68, 24), new THREE.MeshPhysicalMaterial({ color: 0xd8f0ff, roughness: .02, transparent: true, opacity: .35 })); g.add(gl);
  const h = cyl(.12, .14, 1.4, mat(0x6a3a1a, { roughness: .5 }), 8, g, 0, -1.4, 0); return g; }
export function pinzette(parent) { const g = G(parent); const st = mat(0xd8dce4, { metalness: .9, roughness: .2 }); for (const s of [-1, 1]) { const b = box(.08, 1.6, .04, st, 0, g, s * .1, 0, 0); b.rotation.z = s * .06; } return g; }
export function oelFlasche(parent) { const g = G(parent); const gl = new THREE.MeshPhysicalMaterial({ color: 0xe8c84a, roughness: .05, transparent: true, opacity: .75 }); cyl(.45, .45, 1.8, gl, 14, g, 0, .9, 0); cyl(.18, .4, .5, gl, 14, g, 0, 2.05, 0); cyl(.15, .15, .3, mat(0x1a6a2a), 10, g, 0, 2.45, 0);
  const l = textPlane(.9, .6, 90, 60, (c, w, h) => { c.fillStyle = '#f8f0d8'; c.fillRect(0, 0, w, h); txt(c, 'ÖL', w / 2, h / 2 + 2, 30, '#2a6a2a'); }); l.position.set(0, .9, .46); g.add(l); return g; }
export function luftmatratze(parent, col = 0x3a8ad8) { const g = G(parent); const m = mat(col, { roughness: .35 }); for (let k = 0; k < 6; k++) { const t = cyl(.7, .7, 5, m, 12, g, -2.5 + k * 1.0, .7, 0); t.rotation.x = PI / 2; } box(6.2, .5, 5, m, .2, g, 0, .35, 0); box(3.6, .8, 1.4, mat(0xffffff, { roughness: .8 }), .3, g, 0, 1.5, -1.9); return g; }
export function seifenkiste(parent, col = 0xd8202a) { const g = G(parent); const wd = mat(0xc8964a, { roughness: .7 }); box(3.2, 1.4, 7, wd, .1, g, 0, 1.4, 0); box(3.3, .2, 7.1, mat(col, { roughness: .4 }), .05, g, 0, 2.15, 0);
  const tx = textPlane(2.4, 1.1, 120, 60, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, 26, 0, 7); c.fill(); txt(c, '1', w / 2, h / 2 + 2, 40, '#1a1a1a'); }); tx.position.set(1.66, 1.5, 0); tx.rotation.y = PI / 2; g.add(tx);
  const W_ = []; for (const [x, z] of [[-1.9, -2.6], [1.9, -2.6], [-1.9, 2.6], [1.9, 2.6]]) { const w = cyl(.8, .8, .4, mat(0x1a1a1a, { roughness: .8 }), 16, g, x, .8, z); w.rotation.z = PI / 2; cyl(.4, .4, .42, mat(0xd8d8d8, { metalness: .6 }), 12, g, x, .8, z).rotation.z = PI / 2; W_.push(w); }
  const sw = new THREE.Mesh(new THREE.TorusGeometry(.6, .1, 6, 16), mat(0x1a1a1a)); sw.position.set(0, 2.6, 2.2); sw.rotation.x = -.6; g.add(sw); return g; }
export function kinderwagen(parent) { const g = G(parent); const m = mat(0x3a6ad8, { roughness: .5 }); box(3, 1.8, 4.4, m, .5, g, 0, 2.6, 0); const hood = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 10, 0, PI, 0, PI / 2), m); hood.rotation.y = -PI / 2; hood.position.set(0, 3.4, -1.2); hood.scale.set(1, 1, 1.2); g.add(hood);
  for (const [x, z] of [[-1.4, -1.6], [1.4, -1.6], [-1.4, 1.6], [1.4, 1.6]]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.6, .12, 6, 16), mat(0x1a1a1a)); w.position.set(x, .7, z); w.rotation.y = PI / 2; g.add(w); }
  const h = cyl(.08, .08, 3, mat(0xd8d8d8, { metalness: .7 }), 6, g, 0, 4.2, 2.6); h.rotation.x = .6; return g; }
// señal de carretera «MÜNCHEN 700 km»
export function wegweiser(parent) { const g = G(parent); cyl(.2, .2, 9, mat(0x8a8e96, { metalness: .7 }), 8, g, 0, 4.5, 0); const s = textPlane(9, 2.6, 450, 130, (c, w, h) => { c.fillStyle = '#f2c81a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#1a1a1a'; c.beginPath(); c.moveTo(w - 40, h / 2); c.lineTo(w - 80, 26); c.lineTo(w - 80, h - 26); c.fill(); txt(c, 'München  700 km', w / 2 - 30, h / 2 + 4, 60, '#1a1a1a'); }); s.position.set(0, 8.4, .25); g.add(s); return g; }
export function kalender(parent, text = 'SAMSTAG') { const g = G(parent); const p = textPlane(3, 3.6, 150, 180, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 50); txt(c, 'JULI', w / 2, 27, 32, '#ffffff'); txt(c, text, w / 2, 100, 30, '#1a1a1a'); c.strokeStyle = '#d8202a'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, 100, 62, 0, 7); c.stroke(); }); g.add(p); return g; }
