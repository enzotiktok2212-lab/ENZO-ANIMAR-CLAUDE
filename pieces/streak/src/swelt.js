// STREAK — escenarios propios.
// FUNKENSTADT (x = 0): ciudad alemana moderna con casco antiguo: plaza de baldosas (z ∈ [-60, 60]) entre adosados de entramado (x = ±56),
//   FRISEUR (adosado oeste nº 2), STADTBANK con columnas al norte (z = -84, mirando +z), PARQUE al sur (z = 90…150) con fuente, bancos y
//   castaños, rascacielos al fondo. WOHNSTRASSE (z = 330): calle de casas unifamiliares; casa del amigo en (0, 330) mirando +z
//   (puerta en (0, 342), escalera de 3 peldaños), vecino con jardín y valla en (40, 330).
// WOHNZIMMER (X): salón de los abuelos (sofá azul en z = -8 mirando +z, mesita, alfombra, lámpara de pie, ventana de tarde).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree, bench } from './props.js';
import { brunnen, laterne, pine } from './nsets.js';
import { townhouse } from './gort.js';
import { glass } from './pech.js';
import { PB } from './vwelt.js';
const PI = Math.PI;
const rep = (t, a, b) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const shade = g => { g.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const plane = (w, d, m, p, x, y, z) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = -PI / 2; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const glowM = (col, k = 2) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .3 });
const signT = (w, h, draw) => textPlane(w, h, Math.round(w * 48), Math.round(h * 48), draw);
const sidingT = (a, b) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { c.fillStyle = b; c.fillRect(0, y + 13, w, 3); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, y, w, 2); } }, true);
const roofT = (a, b) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 12) for (let x = (y / 12) % 2 ? -8 : 0; x < w; x += 16) { c.fillStyle = a; c.fillRect(x + 1, y + 1, 14, 10); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 1, y + 9, 14, 2); } }, true);

// ---------- casa unifamiliar: tablas horizontales, contraventanas, porche con columnas, escalera, puerta que se abre (userData.door) ----------
export function einfamilienhaus(parent, x, z, ry = 0, o = {}) { const g = G(parent, x, 0, z); g.rotation.y = ry; const wid = 26, d = 20, h1 = 9, h2 = 8;
  const wall = mat(0xffffff, { map: rep(sidingT(o.wall || '#f4f4f0', o.line || '#d8d8d0'), 4, 2), roughness: .8 }), trim = mat(0xffffff, { roughness: .6 }), sh = mat(o.shutter || 0xf2c21a, { roughness: .6 });
  box(wid, h1 + h2, d, wall, .1, g, 0, (h1 + h2) / 2 + 1.2, 0); box(wid + .8, 1.2, d + .8, mat(0xb8b4ac, { roughness: .9 }), .05, g, 0, .6, 0); box(wid + .6, .5, d + .6, trim, .05, g, 0, h1 + 1.2, 0);
  // tejado a dos aguas (cumbrera paralela a la fachada)
  const rs = new THREE.Shape(); rs.moveTo(-d / 2 - 2, 0); rs.lineTo(0, 9); rs.lineTo(d / 2 + 2, 0); rs.lineTo(-d / 2 - 2, 0);
  const rt = roofT(...(o.roof || ['#c8402a', '#8a2a1e'])); const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: wid + 3, bevelEnabled: false }), mat(0xffffff, { map: rt, roughness: .7 })); roof.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * .1; }); roof.rotation.y = PI / 2; roof.position.set(-(wid + 3) / 2, h1 + h2 + 1.2, 0); g.add(roof);
  for (const s of [-1, 1]) { const gab = new THREE.Mesh(new THREE.ShapeGeometry((() => { const q = new THREE.Shape(); q.moveTo(-d / 2, 0); q.lineTo(0, 8); q.lineTo(d / 2, 0); return q; })()), wall); gab.rotation.y = s * PI / 2; gab.position.set(s * wid / 2, h1 + h2 + 1.2, 0); g.add(gab); }
  box(2, 6, 2, mat(0xa84a3a, { roughness: .8 }), .1, g, wid * .3, h1 + h2 + 6, -3);
  const front = d / 2 + .05; const win = (wx, wy, ww = 4.4, wh = 5) => { box(ww, wh, .3, glass(), .05, g, wx, wy, front); box(ww + .6, .4, .5, trim, .05, g, wx, wy + wh / 2 + .2, front + .1); box(ww + .8, .4, .8, trim, .05, g, wx, wy - wh / 2 - .2, front + .2); box(.25, wh, .35, trim, 0, g, wx, wy, front + .05); box(ww, .25, .35, trim, 0, g, wx, wy, front + .05); for (const s of [-1, 1]) box(1.6, wh + .2, .25, sh, .05, g, wx + s * (ww / 2 + 1), wy, front + .1); };
  win(-8, 5.6); win(8, 5.6); win(-8, 14); win(0, 14); win(8, 14);
  // porche
  box(9, .4, 5, trim, .05, g, 0, 9.4, front + 2.6); for (const s of [-1, 1]) cyl(.35, .35, 7.4, trim, 10, g, s * 3.8, 5.6, front + 4.6);
  for (let k = 0; k < 3; k++) box(7 - k * .4, .7, 2.2 - k * .5, mat(0xd8d4cc, { roughness: .8 }), .05, g, 0, .35 + k * .7, front + 5.6 - k * .7); box(8, .5, 4, mat(0xd8d4cc, { roughness: .8 }), .05, g, 0, 1.95, front + 2.3);
  box(4.6, 7.2, .2, trim, .05, g, 0, 5.8, front); const door = G(g, -1.9, 2.2, front + .15); box(3.8, 6.6, .3, mat(o.door || 0x2a7a4a, { roughness: .45 }), .1, door, 1.9, 3.3, 0); sphere(.18, mat(0xd8b040, { metalness: .9, roughness: .2 }), door, 3.2, 3.3, .25, 8, 6); box(2.6, 1.6, .1, glass(), .05, door, 1.9, 5.4, .1);
  const dark = box(3.7, 6.5, .1, mat(0x1a1612), 0, g, 0, 5.45, front - .02); g.userData.door = door; g.userData.front = front;
  for (const s of [-1, 1]) sphere(.4, glowM(0xffe8b0, 1.2), g, s * 2.8, 8.2, front + .4, 10, 8);
  // valla blanca, buzón, arbustos
  const fw = mat(0xffffff, { roughness: .6 }); for (const s of [-1, 1]) { for (let k = 0; k < 12; k++) { const p = box(.5, 3, .25, fw, .05, g, s * (5 + k * 1.2), 1.5, front + 12); } box(14.4, .35, .2, fw, .02, g, s * 11.6, 2.1, front + 12.1); box(14.4, .35, .2, fw, .02, g, s * 11.6, 1, front + 12.1); }
  const mb = G(g, 7, 0, front + 13.5); cyl(.15, .15, 3, mat(0x3a3a40), 6, mb, 0, 1.5, 0); box(1, 1, 1.6, mat(o.mail || 0x2a4a8a, { roughness: .4 }), .3, mb, 0, 3.4, 0);
  for (const [bx, bz] of [[-9, front + 2], [9, front + 2], [-4.6, front + 6], [4.6, front + 6]]) { sphere(1.6, mat(0x3a9a3a, { roughness: .9 }), g, bx, 1.3, bz, 10, 8).scale.y = .8; }
  plane(6, 12, mat(0xd8d4cc, { roughness: .9 }), g, 0, .05, front + 12);
  return shade(g); }

function bankHaus(parent, x, z) { const g = G(parent, x, 0, z); const st = mat(0xf2ece0, { roughness: .7 }), dk = mat(0x1a3a6a, { roughness: .5 });
  box(50, 26, 22, st, .2, g, 0, 13, 0); box(54, 2, 25, st, .2, g, 0, 27, 0); const tri = new THREE.Shape(); tri.moveTo(-24, 0); tri.lineTo(0, 7); tri.lineTo(24, 0); const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 2, bevelEnabled: false }), st); ped.position.set(0, 28, 12); g.add(ped);
  for (let k = 0; k < 6; k++) { const cx = -20 + k * 8; cyl(1.1, 1.2, 20, st, 16, g, cx, 11, 14); box(2.8, .8, 2.8, st, .05, g, cx, 21.4, 14); box(2.8, .8, 2.8, st, .05, g, cx, .9, 14); }
  for (let k = 0; k < 4; k++) box(44 - k * 2, .8, 3, mat(0xd8d2c4), .05, g, 0, .4 + k * .8 - .4, 17.6 - k * 1.2);
  box(48, 2.4, 1, st, .05, g, 0, 22.8, 15.2); const s = signT(30, 3, (c, w, h) => { c.fillStyle = '#f2ece0'; c.fillRect(0, 0, w, h); txt(c, 'STADTBANK', w / 2, h / 2 + 4, 110, '#1a3a6a'); }); s.position.set(0, 24.4, 15.8); g.add(s);
  box(8, 13, .5, mat(0x1a1a1e), .05, g, 0, 6.5, 11.2); for (const s2 of [-1, 1]) box(3.8, 12, .3, glass(), .05, g, s2 * 2, 6.5, 11.5);
  for (const s2 of [-1, 1]) for (let k = 0; k < 2; k++) box(5, 7, .3, glass(), .05, g, s2 * (12 + k * 8), 13, 11.2);
  return shade(g); }

export function stadt(scene, o = {}) { const g = G(scene); const R = RNG(17);
  plane(2600, 2600, PB.hierba, g, 0, -.05, 0);
  plane(84, 150, PB.pflaster, g, 0, .02, -6); plane(14, 700, PB.asfalto, g, -40, .03, 100); plane(14, 700, PB.asfalto, g, 40, .03, 100);
  const mk_ = mat(0xf4f4f4, { roughness: .6 }); for (const s of [-1, 1]) for (let z = -240; z < 440; z += 9) box(.4, .02, 4.5, mk_, 0, g, s * 40, .06, z);
  // adosados del casco antiguo
  let ci = 0; for (const s of [-1, 1]) for (let z = 66; z > -80;) { const wid = 16 + (ci * 7) % 6; townhouse(g, s * 62, z - wid / 2, wid, 2 + ci % 2, ci, -s * PI / 2, { shop: s < 0 ? ['CAFÉ', null, 'FRISEUR', null, 'BLUMEN', null, 'HANDYLADEN'][ci] || null : ['BÄCKEREI', null, 'KIOSK', null, 'APOTHEKE', null, 'EIS'][ci - 7] || null, bg: '#ff4a8a', fg: '#ffffff' }); z -= wid + .6; ci++; }
  for (let x = -120; x >= -300; x -= 24) for (let z = -160; z < 200; z += 28) { if (R() < .3) continue; townhouse(g, x, z, 16, 2 + (R() * 3 | 0), ci++, PI / 2); }
  for (let x = 120; x <= 300; x += 24) for (let z = -160; z < 200; z += 28) { if (R() < .3) continue; townhouse(g, x, z, 16, 2 + (R() * 3 | 0), ci++, -PI / 2); }
  bankHaus(g, 0, -96);
  // skyline lejana
  for (let k = 0; k < 9; k++) { const hh = 70 + R() * 90; const tw = box(26, hh, 26, mat(0xffffff, { map: rep(canvasTex(64, 128, (c, w, h) => { c.fillStyle = ['#8ab0d8', '#9ac8e8', '#7aa0c8'][k % 3]; c.fillRect(0, 0, w, h); c.fillStyle = '#d8ecff'; for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 10) c.fillRect(x, y, 6, 5); }), 2, Math.round(hh / 30)), roughness: .25, metalness: .3 }), .2, g, -260 + k * 65, hh / 2, -330 - (k % 3) * 40); }
  // parque
  plane(90, 70, PB.hierba, g, 0, .03, 118); const path = mat(0xffffff, { map: rep(noiseTex('#d8c8a0', ['#c8b890', '#e4d6b2'], 2000, 2, 1), 4, 10), roughness: 1 }); plane(10, 70, path, g, 0, .05, 118); plane(90, 8, path, g, 0, .05, 118);
  brunnen(g, 0, 118); for (const [x, z] of [[-30, 96], [30, 96], [-34, 140], [34, 140], [-14, 150], [16, 150]]) tree(g, x, z, 1.2);
  for (const [x, z, r] of [[-10, 104, PI / 2], [10, 104, -PI / 2], [-10, 132, PI / 2], [10, 132, -PI / 2]]) bench(g, x, z, r);
  for (const z of [-50, -10, 30, 80, 150]) { laterne(g, -30, z); laterne(g, 30, z); }
  for (const [x, z] of [[-22, -40], [22, -40], [-22, 40], [22, 40]]) { cyl(2.2, 2.4, 1.6, mat(0xb8b4ac), 14, g, x, .8, z); sphere(1.8, mat(0x3a9a3a, { roughness: .9 }), g, x, 2.4, z, 10, 8); for (let k = 0; k < 6; k++) sphere(.35, mat([0xff4a8a, 0xffd23f, 0xe8202a][k % 3]), g, x + Math.cos(k) * 1.6, 3.2, z + Math.sin(k) * 1.6, 6, 4); }
  // Wohnstraße: casa del amigo y del vecino
  plane(300, 16, PB.asfalto, g, 0, .03, 372); plane(300, 6, PB.acera, g, 0, .04, 361);
  const FREUND = einfamilienhaus(g, 0, 330, 0, { wall: '#f4f4f0', shutter: 0xf2c21a, door: 0x2a7a4a, roof: ['#c8402a', '#8a2a1e'] });
  const NACHBAR = einfamilienhaus(g, 44, 330, 0, { wall: '#dceaf8', line: '#b8cce0', shutter: 0x2a5a9a, door: 0x8a2a2a, roof: ['#4a5a6a', '#2a3a4a'], mail: 0xd8202a });
  einfamilienhaus(g, -44, 330, 0, { wall: '#f8ecd8', line: '#e0d0b4', shutter: 0x3a7a3a, door: 0x3a4a8a, roof: ['#8a5a3a', '#6a3a22'] });
  einfamilienhaus(g, -88, 330, 0, { wall: '#f4dcdc', shutter: 0xffffff, door: 0x2a2a30 }); einfamilienhaus(g, 88, 330, 0, { wall: '#e8f4e0', shutter: 0x8a4a2a, door: 0x2a5a8a });
  for (let k = 0; k < 8; k++) tree(g, -130 + k * 38, 390, 1.0);
  for (let k = 0; k < 20; k++) pine(g, -400 + k * 42, 470 + (k % 3) * 20, 1.6);
  return { g: shade(g), FREUND, NACHBAR }; }

// ---------- WOHNZIMMER de los abuelos ----------
export function wohnzimmer(scene, X) { const g = G(scene, X); const W_ = 34, D = 28, Hh = 16;
  const wp = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f4e8d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8d8b8'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 16 + 8, j * 16 + 8, 3, 0, 7); c.fill(); } });
  const wall = mat(0xffffff, { map: rep(wp, 6, 3), roughness: .9 }); plane(W_, D, PB.parquet, g, 0, 0, 0); const ceil = plane(W_, D, mat(0xfaf8f2), g, 0, Hh, 0); ceil.rotation.x = PI / 2;
  box(W_, Hh, 1, wall, 0, g, 0, Hh / 2, -D / 2); box(1, Hh, D, wall, 0, g, -W_ / 2, Hh / 2, 0); box(1, Hh, D, wall, 0, g, W_ / 2, Hh / 2, 0); box(W_, 1.6, 1.2, mat(0x8a5a32), .05, g, 0, .8, -D / 2 + .1);
  // sofá azul (asiento a y = 2.6, en z = -8)
  const SOFA = G(g, 0, 0, -9); const bl = mat(0x2a5ab8, { roughness: .85 }); box(16, 2.2, 6, bl, .4, SOFA, 0, 1.4, 0); box(16, 4.4, 1.8, bl, .5, SOFA, 0, 4, -2.4); for (const s of [-1, 1]) box(1.8, 3.6, 6, bl, .5, SOFA, s * 8.4, 2.4, 0); for (const s of [-1, 1]) box(7.2, 1, 5, mat(0x3a6ac8, { roughness: .85 }), .4, SOFA, s * 3.8, 2.8, .3);
  for (const s of [-1, 1]) { const ku = box(2.2, 2.2, .8, mat(s < 0 ? 0xf2c21a : 0xe8505b, { roughness: .9 }), .4, SOFA, s * 6, 4.2, -1.3); ku.rotation.z = s * .2; }
  // mesita con galletas y alfombra
  box(8, .4, 4, mat(0x8a5a32, { roughness: .5 }), .1, g, 0, 2.6, 0); for (const s of [-1, 1]) for (const t of [-1, 1]) box(.4, 2.4, .4, mat(0x6a4224), .05, g, s * 3.6, 1.2, t * 1.6);
  cyl(1.2, 1.1, .2, mat(0xf4f4f4), 20, g, 1.5, 2.9, 0); for (let k = 0; k < 5; k++) cyl(.4, .4, .15, mat(0xc8904a), 12, g, 1.2 + (k % 3) * .4, 3.05 + (k / 3 | 0) * .15, -.2 + (k % 2) * .3);
  const rug = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f4f0f0' : '#e88aa8'; c.fillRect(i * 16, 0, 16, h); } c.strokeStyle = '#c8406a'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); }); plane(18, 12, mat(0xffffff, { map: rug, roughness: 1 }), g, 0, .05, 1);
  // lámpara de pie, planta, cuadros, ventana de tarde, reloj
  const LAMP = G(g, 11, 0, -10); cyl(1, 1.2, .3, mat(0x2a2a30), 14, LAMP, 0, .15, 0); cyl(.12, .12, 10, mat(0x2a2a30), 8, LAMP, 0, 5, 0); cyl(1.2, 1.8, 2, mat(0xf8f0e0, { emissive: 0xffd8a0, emissiveIntensity: .8, roughness: .8 }), 16, LAMP, 0, 10.6, 0);
  const PL = G(g, -12, 0, -10); cyl(1.2, 1, 2.4, mat(0xc8704a), 12, PL, 0, 1.2, 0); for (let k = 0; k < 7; k++) { const l = sphere(1.1, mat(0x3a8a3a, { roughness: .8 }), PL, Math.cos(k) * .9, 3.4 + (k % 3) * .7, Math.sin(k) * .9, 8, 6); l.scale.set(.6, 1.2, .6); }
  for (const [x, y, c1] of [[-6, 10, '#7ab8e8'], [0, 11, '#e8b87a'], [6, 10, '#8ad87a']]) { const p = signT(4, 3, (c, w, h) => { c.fillStyle = '#8a5a32'; c.fillRect(0, 0, w, h); c.fillStyle = c1; c.fillRect(12, 12, w - 24, h - 24); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2 + 10, 22, 0, 7); c.fill(); }); p.position.set(x, y, -D / 2 + .6); g.add(p); }
  const WIN = box(7, 6, .2, new THREE.MeshBasicMaterial({ color: 0xffb070 }), 0, g, W_ / 2 - .6, 9, -2); WIN.rotation.y = PI / 2; for (const [w, h, y, z] of [[.4, 6.6, 9, -5.5], [.4, 6.6, 9, 1.5], [.4, .5, 12.2, -2], [.4, .5, 5.8, -2]]) box(w, h, w === .4 && h === .5 ? 7.4 : .5, mat(0xffffff), .05, g, W_ / 2 - .7, y, z);
  const TV = G(g, 0, 0, 12); box(10, .3, 3, mat(0x6a4224), .05, TV, 0, 3, 0); box(9, 5.4, .4, mat(0x111114), .1, TV, 0, 6.2, 0);
  return { g: shade(g), SOFA, LAMP, WIN }; }
