// TANZ — escenarios propios: Talstadt (la ciudad del valle donde baila «ES», gigante entre casas pequeñas), Metzgerei Bruno,
// Friedhof soleado (parque-cementerio con ciudad detrás), cartel TANZPLAN, cartel WESTSTADT torcido, huellas gigantes y ventana de Opa.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { tree, bench, lamp, fountain } from './props.js';
import { townhouse } from './gort.js';
import { kirche, pine, mountains } from './nsets.js';

const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const T = (w, h, f, rep) => { const t = canvasTex(w, h, f, true); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.repeat.set(...rep); return t; };
const plane = (w, d, m, p, x, y, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
const grassT = (a = '#58b848', b = '#4aa03c') => T(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(7); for (let i = 0; i < 2600; i++) { c.fillStyle = r() < .5 ? b : 'rgba(170,230,120,.5)'; c.fillRect(r() * w, r() * h, 2, 3 + r() * 3); } });
const asphT = () => T(256, 256, (c, w, h) => { c.fillStyle = '#5a5c62'; c.fillRect(0, 0, w, h); const r = RNG(3); for (let i = 0; i < 3000; i++) { c.fillStyle = r() < .5 ? 'rgba(0,0,0,.15)' : 'rgba(255,255,255,.08)'; c.fillRect(r() * w, r() * h, 2, 2); } });

// ---------- Talstadt: ciudad grande en un valle, montañas alrededor; ES cabe de pie entre las casas (las casas le llegan a los tobillos) ----------
export function talstadt(scene, X) { const g = G(scene, X); const r = RNG(41);
  const gm = mat(0xffffff, { map: grassT(), roughness: 1 }); gm.map.wrapS = gm.map.wrapT = THREE.RepeatWrapping; gm.map.repeat.set(300, 300); plane(6000, 6000, gm, g, 0, -.05, 0);
  const am = mat(0xffffff, { map: asphT(), roughness: .9 }); am.map.wrapS = am.map.wrapT = THREE.RepeatWrapping;
  // calles en cuadrícula cada 90
  for (let i = -5; i <= 5; i++) { const s1 = plane(1000, 16, am, g, 0, .02, i * 90); const s2 = plane(16, 1000, am, g, i * 90, .03, 0); s2.rotation.z = 0; }
  const HOUSES = []; const free = (x, z) => Math.hypot(x, z + 0) > 70 && !(x < -240 && z > -230 && z < 190);   // plaza central libre; la Weststadt, arrasada  // plaza central libre (ahí se pone ES)
  for (let bx = -5; bx < 5; bx++) for (let bz = -5; bz < 5; bz++) { const cx = bx * 90 + 45, cz = bz * 90 + 45; if (Math.hypot(cx, cz) > 470) continue;
    for (let k = 0; k < 4; k++) { const sx = k % 2 ? 1 : -1, sz = k < 2 ? 1 : -1; const x = cx + sx * 18, z = cz + sz * 18; if (!free(x, z)) continue; if (r() < .12) { tree(g, x, z, 2.2 + r()); continue; }
      const h = townhouse(g, x, z, 16 + Math.floor(r() * 3) * 4, 1 + Math.floor(r() * 3), Math.floor(r() * 8), sz > 0 ? 0 : Math.PI); HOUSES.push(h); } }
  kirche(g, 135, -135, .4);
  for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 480 + r() * 300; pine(g, Math.cos(a) * d, Math.sin(a) * d, 3 + r() * 3); }
  mountains(g, 0, 0, 1300, 6);
  // plaza central: adoquín claro, fuente y bancos (la gente baila aquí)
  const pz = mat(0xffffff, { map: T(128, 128, (c, w, h) => { c.fillStyle = '#d8cfc0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b8ae9e'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) c.strokeRect(i * 16 + (j % 2) * 8, j * 16, 16, 16); }), roughness: .9 }); pz.map.wrapS = pz.map.wrapT = THREE.RepeatWrapping; pz.map.repeat.set(20, 20);
  const pl = new THREE.Mesh(new THREE.CircleGeometry(70, 48), pz); pl.rotation.x = -Math.PI / 2; pl.position.y = .04; pl.receiveShadow = true; g.add(pl);
  fountain(g, 40, 40);
  // huellas gigantes en la Weststadt (x < -250): hoyos de tierra con escombros
  const FOOT = G(g); const dirt = mat(0x7a5a3a, { roughness: 1 }), rub = [mat(0xc8b8a0), mat(0xb8403a), mat(0x8a8a90)];
  for (let i = 0; i < 4; i++) { const fx = -330 + (i % 2) * 70, fz = -160 + i * 95; const f = G(FOOT, fx, 0, fz); f.rotation.y = .3;
    const pad = new THREE.Mesh(new THREE.CircleGeometry(1, 40), dirt); pad.rotation.x = -Math.PI / 2; pad.scale.set(26, 42, 1); pad.position.y = .15; f.add(pad);
    for (let t = 0; t < 3; t++) { const toe = new THREE.Mesh(new THREE.CircleGeometry(1, 24), dirt); toe.rotation.x = -Math.PI / 2; toe.scale.set(8, 11, 1); toe.position.set(-18 + t * 18, .16, -48); f.add(toe); }
    for (let k = 0; k < 26; k++) { const a = r() * 6.283, d = 30 + r() * 25; const b = box(2 + r() * 5, 1 + r() * 3, 2 + r() * 5, rub[k % 3], .2, f, Math.cos(a) * d, .8, Math.sin(a) * d * 1.3); b.rotation.set(r(), r() * 3, r()); } }
  g.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  return { g, HOUSES, FOOT }; }

// ---------- Metzgerei Bruno: azulejo blanco y rojo, mostrador con vitrina, embutidos colgando, ventana grande al fondo (por ahí mira ES) ----------
export function metzgerei(scene, X) { const g = G(scene, X);
  const tile = T(128, 128, (c, w, h) => { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8d4c8'; c.lineWidth = 2; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } }, [10, 4]);
  const wm = mat(0xffffff, { map: tile, roughness: .4 }), red = mat(0xc8202a, { roughness: .5 });
  const fl = mat(0xffffff, { map: T(128, 128, (c, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 2 ? '#2a2a30' : '#e8e4dc'; c.fillRect(i * 16, j * 16, 16, 16); } }, [12, 10]), roughness: .5 });
  box(60, .4, 44, fl, 0, g, 0, -.2, 0); box(60, 26, .6, wm, 0, g, 0, 13, -22); for (const s of [-1, 1]) box(.6, 26, 44, wm, 0, g, s * 30, 13, 0); box(60, .6, 44, mat(0xf4f0e8), 0, g, 0, 26, 0);
  box(60, 1.2, .8, red, .1, g, 0, 8, -21.6); for (const s of [-1, 1]) box(.8, 1.2, 44, red, .1, g, s * 29.6, 8, 0);
  // ventana grande en la pared del fondo (hueco) con marco y cartel
  const WIN = G(g, 0, 15, -22); box(22, 1, 1.4, mat(0x3a2414), .1, WIN, 0, -6, 0); box(22, 1, 1.4, mat(0x3a2414), .1, WIN, 0, 6, 0); for (const s of [-1, 0, 1]) box(1, 12, 1.4, mat(0x3a2414), .1, WIN, s * 10.5, 0, 0);
  box(22, 12, .1, new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .12, roughness: .05, transmission: .0 }), 0, WIN, 0, 0, .2);
  // hueco real en la pared: se rehace la pared en trozos alrededor de la ventana
  g.children.filter(o => o.isMesh && o.position.z === -22 && o.geometry.parameters?.height === 26).forEach(o => o.visible = false);
  box(60, 9, .6, wm, 0, g, 0, 4.5, -22); box(60, 5, .6, wm, 0, g, 0, 23.5, -22); for (const s of [-1, 1]) box(19, 12, .6, wm, 0, g, s * 20.5, 15, -22);
  const sign = textPlane(20, 3.2, 512, 82, (c, w, h) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '700 54px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('METZGEREI BRUNO', w / 2, h / 2 + 3); });
  sign.position.set(0, 23.2, -21.4); g.add(sign);
  // mostrador con vitrina y carnes, báscula, caja
  box(34, 3.6, 5, mat(0xf4f4f4, { roughness: .3 }), .2, g, 0, 1.8, 4); box(34, .5, 5.4, mat(0x8a8a92, { metalness: .8, roughness: .3 }), .05, g, 0, 3.8, 4);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: .25, roughness: .02 }); const gl = box(33, 2, .2, glass, 0, g, 0, 4.9, 6.4); gl.rotation.x = -.35; gl.userData.noOutline = true; gl.visible = false;
  const meats = [0xc83a3a, 0xe86a6a, 0xd85a4a, 0xa82a2a, 0xf4a0a0];
  for (let i = 0; i < 9; i++) { const m = box(2.8, .7, 2.2, mat(meats[i % 5], { roughness: .55 }), .3, g, -14 + i * 3.5, 4.4, 4.3); for (let k = 0; k < 3; k++) cyl(.35, .35, 2.2, mat(0xb8603a, { roughness: .5 }), 10, g, -14.6 + i * 3.5 + k * .5, 5.1, 3.5).rotation.z = Math.PI / 2; }
  const sc = G(g, 13, 4.0, 3); box(3, .6, 2.4, mat(0xe8e8e8, { metalness: .4 }), .1, sc, 0, .3, 0); box(2.2, 1.6, .3, mat(0x1a1a1a), .05, sc, 0, 1.4, -.8); const disp = textPlane(1.8, .8, 96, 40, (c, w, h) => { c.fillStyle = '#103a10'; c.fillRect(0, 0, w, h); c.fillStyle = '#8aff8a'; c.font = '700 26px monospace'; c.fillText('1,49 €', 6, 28); }, .8); disp.position.set(0, 1.4, -.62); sc.add(disp);
  // embutidos colgando de una barra
  cyl(.15, .15, 40, mat(0x8a8a92, { metalness: .9 }), 8, g, 0, 18, -12).rotation.z = Math.PI / 2;
  for (let i = 0; i < 16; i++) { const x = -18 + i * 2.4, l = 2.2 + (i % 3) * .8; cyl(.04, .04, 1.2, mat(0xe8e0c8), 4, g, x, 17.3, -12); const s = cyl(.45, .4, l, mat([0x8a3a2a, 0xb8603a, 0x6a2a1a][i % 3], { roughness: .45 }), 10, g, x, 16.6 - l / 2, -12); }
  // estanterías laterales con tarros y un póster de cerdito sonriente
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { box(1.2, .3, 16, mat(0x9a6a3a), .05, g, s * 28.8, 6 + j * 4, -6); for (let k = 0; k < 6; k++) cyl(.8, .8, 2, mat([0xffd23f, 0xe86a3a, 0x8ac84a][(k + j) % 3], { roughness: .3 }), 10, g, s * 28.6, 7.2 + j * 4, -12 + k * 2.4); }
  const L = new THREE.PointLight(0xfff0dc, 180, 70, 1.2); L.position.set(0, 22, 4); g.add(L);
  for (const x of [-15, 0, 15]) { cyl(1.6, 2.4, 1.2, mat(0x2a2a2a), 16, g, x, 24.4, 4); const b = sphere(.8, new THREE.MeshBasicMaterial({ color: 0xfff4d8 }), g, x, 23.6, 4, 10, 8); b.userData.noOutline = true; }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, WIN }; }

// ---------- Friedhof: parque-cementerio soleado, lápidas, cipreses, valla negra, paraguas negros, ataúd con flores; la ciudad detrás ----------
export function friedhof(scene, X) { const g = G(scene, X); const r = RNG(17);
  const gm = mat(0xffffff, { map: grassT('#62b84e', '#52a440'), roughness: 1 }); gm.map.wrapS = gm.map.wrapT = THREE.RepeatWrapping; gm.map.repeat.set(80, 80); plane(1200, 1200, gm, g, 0, -.05, 0);
  const path = mat(0xffffff, { map: T(64, 64, (c, w, h) => { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); const q = RNG(2); for (let i = 0; i < 400; i++) { c.fillStyle = q() < .5 ? '#c4b490' : '#e8dcc0'; c.fillRect(q() * w, q() * h, 2, 2); } }, [2, 30]), roughness: 1 }); plane(8, 200, path, g, 0, .02, -20);
  const stone = [mat(0x9a9aa2, { roughness: .8 }), mat(0x6a6a72, { roughness: .7 }), mat(0xb8b0a4, { roughness: .9 })];
  const GRAVES = [];
  for (let i = -5; i <= 5; i++) for (let j = 0; j < 7; j++) { if (Math.abs(i) < 1) continue; const x = i * 9 + (r() - .5) * 1.5, z = -30 - j * 12; const gg = G(g, x, 0, z);
    const kind = (i * 7 + j) % 4; if (kind === 0) { box(.7, 5, .7, stone[1], .1, gg, 0, 2.5, 0); box(3, .7, .7, stone[1], .1, gg, 0, 3.6, 0); } else if (kind === 1) { box(3.2, 4, .8, stone[0], .5, gg, 0, 2, 0); } else { box(3, 3.4, .7, stone[2], .2, gg, 0, 1.7, 0); sphere(1.5, stone[2], gg, 0, 3.4, 0, 14, 8).scale.z = .45; }
    box(3.4, .5, 5, mat(0x4a7a3a, { roughness: 1 }), .2, gg, 0, .25, 2.8); for (let k = 0; k < 4; k++) sphere(.3, mat([0xff6a8a, 0xffd23f, 0xffffff, 0xd84a4a][k]), gg, -1 + k * .7, .7, 2 + (k % 2), 8, 6); GRAVES.push(gg); }
  // cipreses y árboles
  for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1, x = s * (60 + r() * 40), z = 10 - i * 14; const c = G(g, x, 0, z); cyl(.6, .8, 3, mat(0x5a3a22), 6, c, 0, 1.5, 0); const cone = new THREE.Mesh(new THREE.ConeGeometry(3, 16, 10), mat(0x2a5a2a, { roughness: .9 })); cone.position.y = 10; c.add(cone); }
  for (let i = 0; i < 8; i++) tree(g, (i % 2 ? 1 : -1) * (35 + r() * 20), -130 - r() * 40, 2.2);
  // valla negra y puerta con arco
  const iron = mat(0x1a1a1e, { metalness: .6, roughness: .4 });
  for (const s of [-1, 1]) { box(110, .4, .4, iron, 0, g, s * 61, 6, 25); box(110, .4, .4, iron, 0, g, s * 61, 1, 25); for (let k = 0; k < 70; k++) { cyl(.12, .12, 7, iron, 6, g, s * (8 + k * 1.6), 3.5, 25); } }
  for (const s of [-1, 1]) box(1.6, 12, 1.6, mat(0x8a8a92), .2, g, s * 7, 6, 25);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(7, .35, 8, 40, Math.PI), iron); arch.position.set(0, 12, 25); g.add(arch);
  const fs = textPlane(9, 1.6, 360, 64, (c, w, h) => { c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8c070'; c.font = '700 44px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FRIEDHOF', w / 2, h / 2 + 2); }); fs.position.set(0, 16.5, 25.3); g.add(fs);
  // tumba de Opa: lápida «HEINZ», ataúd de madera con flores y su gorra, foto
  const OPA = G(g, 0, 0, -10); const wood = mat(0x7a4a24, { roughness: .45 });
  const tomb = box(4.4, 5.2, .9, stone[0], .5, OPA, 0, 2.6, -4); const ins = textPlane(3.6, 3, 192, 160, (c, w, h) => { c.fillStyle = '#9a9aa2'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2a30'; c.textAlign = 'center'; c.font = '700 44px Cap'; c.fillText('HEINZ', w / 2, 54); c.font = '700 26px Cap'; c.fillText('1948 – 2026', w / 2, 96); c.font = '700 30px Cap'; c.fillText('♪ ♫ ♪', w / 2, 140); }); ins.position.set(0, 2.9, -3.52); OPA.add(ins);
  const COFFIN = G(OPA, 0, 0, 3); box(7, 1.8, 3, wood, .3, COFFIN, 0, 2.4, 0); box(7.2, .5, 3.2, mat(0x5a3418), .2, COFFIN, 0, 3.5, 0); for (const s of [-1, 1]) for (const z of [-1, 1]) box(.4, 1.5, .4, mat(0xd9a531, { metalness: .8, roughness: .3 }), .1, COFFIN, s * 2.6, .75, z * 1.2);
  for (let k = 0; k < 10; k++) sphere(.42, mat([0xffffff, 0xffd23f, 0xff6a8a, 0xff8a3a][k % 4], { roughness: .6 }), COFFIN, -2.5 + k * .55, 4.0, Math.sin(k * 2) * .6, 10, 8);
  const cap = G(COFFIN, 2.2, 3.9, .3); const cm = mat(0x8a7a62, { roughness: .95 }); const cc = new THREE.Mesh(new THREE.SphereGeometry(.8, 20, 8, 0, 6.283, 0, 1.3), cm); cc.scale.set(1, .5, 1.05); cap.add(cc); box(1.2, .1, .6, cm, .04, cap, 0, .2, .7);
  const photo = textPlane(1.8, 2.2, 90, 110, (c, w, h) => { c.fillStyle = '#d9a531'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2e8d4'; c.fillRect(6, 6, w - 12, h - 12); c.fillStyle = '#7a1e2a'; c.fillRect(20, 60, 50, 44); c.fillStyle = '#f0c4a4'; c.beginPath(); c.arc(45, 44, 18, 0, 7); c.fill(); c.fillStyle = '#8a7a62'; c.fillRect(25, 22, 40, 10); c.fillStyle = '#fff'; c.fillRect(30, 50, 30, 10); });
  const ph = G(OPA, -4.6, 0, 3); box(.2, 4, .2, mat(0x3a2414), 0, ph, 0, 2, 0); photo.position.set(0, 4.6, .1); ph.add(photo);
  // bancos en filas (como en el original) y paraguas negros (sol)
  const BENCHES = []; for (let row = 0; row < 3; row++) for (const s of [-1, 1]) { const b = G(g, s * 10, 0, 10 + row * 7); for (let k = 0; k < 2; k++) box(12, .4, 1.2, wood, .1, b, 0, 2.4, k * 1.3 - .6); box(12, 2, .3, wood, .1, b, 0, 3.6, .9); for (const x of [-5, 5]) box(.4, 2.4, 2.4, mat(0x3a2414), .1, b, x, 1.2, 0); BENCHES.push(b); }
  const UMB = []; for (let i = 0; i < 6; i++) { const u = G(g, (i % 2 ? 1 : -1) * (18 + (i >> 1) * 7), 0, -2 + (i >> 1) * 6); cyl(.12, .12, 7, iron, 6, u, 0, 3.5, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(4.5, 1.6, 10), mat(0x15151a, { roughness: .5 })); c.position.y = 7.4; u.add(c); UMB.push(u); }
  // la ciudad detrás (por encima de la valla del fondo): casas pequeñas lejanas
  for (let i = 0; i < 14; i++) townhouse(g, -260 + i * 40, -330 - (i % 3) * 30, 20, 2 + (i % 3), i, 0);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, OPA, COFFIN, GRAVES, BENCHES, UMB }; }

// ---------- cartel TANZPLAN (5 horas con turnos) ----------
export function tanzplan(parent) { const g = G(parent); const wood = mat(0x7a4a24, { roughness: .6 });
  for (const s of [-1, 1]) box(.6, 14, .6, wood, .1, g, s * 5.4, 7, 0);
  const t = textPlane(11, 9, 440, 360, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a8a5a'; c.fillRect(0, 0, w, 70); c.fillStyle = '#fff'; c.font = '700 50px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TANZPLAN', w / 2, 38);
    const L = [['05:00', 'BÄCKER'], ['08:00', 'SCHULE'], ['12:00', 'ALLE'], ['20:00', 'FEUERWEHR'], ['02:00', 'NACHTSCHICHT']]; c.font = '700 34px Cap'; L.forEach(([a, b], i) => { c.fillStyle = '#c8202a'; c.textAlign = 'left'; c.fillText(a, 26, 112 + i * 54); c.fillStyle = '#2a2a30'; c.fillText(b, 170, 112 + i * 54); }); });
  t.position.set(0, 9.5, .35); g.add(t); box(11.6, 9.6, .5, wood, .1, g, 0, 9.5, 0); box(12.4, 1, 1.4, mat(0x9a3a2a), .1, g, 0, 14.4, 0);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
// ---------- cartel WESTSTADT torcido ----------
export function weststadtSchild(parent) { const g = G(parent); const p = cyl(.25, .25, 10, mat(0x8a8a92, { metalness: .7 }), 8, g, 0, 5, 0); g.rotation.z = .35;
  const t = textPlane(9, 2.4, 360, 96, (c, w, h) => { c.fillStyle = '#f4d21a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#1a1a1a'; c.font = '700 60px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('WESTSTADT', w / 2, h / 2 + 4); });
  t.position.set(0, 9.4, .2); g.add(t); box(9.2, 2.6, .2, mat(0x1a1a1a), .02, g, 0, 9.4, 0); return g; }
