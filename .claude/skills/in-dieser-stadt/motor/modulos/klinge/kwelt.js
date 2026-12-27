// KLINGE — mundo propio: Schwertburg, ciudad amurallada medieval.
// ST (X=0): plaza empedrada con el ALTAR de las armas en el centro (círculo de runas que brilla), casas de entramado con planta alta voladiza,
//   castillo al fondo (muralla almenada, dos torres redondas con tejado azul, torre del homenaje con estandartes morado-dorados y la espada de oro gigante),
//   estrado real con trono y alfombra roja, puestos de armas, patio de entrenamiento con muñecos y el PEÑASCO, pozo, barriles, faroles, banderines.
// WA (X=3000): bosque de hoja con claro, camino de tierra, helechos, setas, rocas, rayos de sol; de noche luciérnagas y luna. Molino viejo al borde.
// KE (X=6000): Kerker bajo el molino: sala larga de piedra, armas antiguas colgadas con runas rojas, antorchas, columnas, alfombra roja raída.
// Monstruos: Schleim, Steinwolf, Felsgolem. Drache legendario (bloques azul noche con vetas rojas que brillan). Espadas: rostig→schwarz con runas, legendaria azul, del caballero, del rey.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, clamp, lerp } from './engine.js';
import { noiseTex, txt } from './props.js';

export const UPD = [];
export const LIT = [];       // ventanas que se encienden de noche
export const RUNEM = [];     // materiales de runas rojas (se encienden con la transformación)
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
export const glow = (c, k = 1.6) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .4 });
const shade = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const cone = (r, h, m, p, x, y, z, seg = 8) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m); c.position.set(x, y, z); p.add(c); return c; };

// ---------- texturas ----------
const plasterT = (base) => noiseTex(base, ['#f6efe0', '#ece2cc', '#e4d8c0', '#f2e8d4'], 900, 3, 1);
const stoneT = () => canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#7a7670'; c.fillRect(0, 0, w, h); const r = RNG(7);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 5; x++) { const v = 150 + r() * 50 | 0; c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.fillRect(x * 52 + (y % 2) * 26 + 2, y * 32 + 2, 48, 28); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x * 52 + (y % 2) * 26 + 2, y * 32 + 24, 48, 6); } }, true);
const bannerT = (a, b) => canvasTex(128, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 40, w, 10);
  c.beginPath(); c.moveTo(w / 2, 60); c.lineTo(w / 2 + 14, 150); c.lineTo(w / 2 - 14, 150); c.fill(); c.fillRect(w / 2 - 32, 140, 64, 12); c.fillRect(w / 2 - 6, 150, 12, 36); c.beginPath(); c.arc(w / 2, 192, 10, 0, 7); c.fill(); });
export const runeT = canvasTex(256, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineCap = 'round'; const r = RNG(31);
  for (let i = 0; i < 9; i++) { const x = 14 + i * 27; c.beginPath(); c.moveTo(x, 12); c.lineTo(x + (r() - .5) * 10, 52); if (r() > .4) { c.moveTo(x - 8, 20 + r() * 20); c.lineTo(x + 8, 28 + r() * 16); } if (r() > .5) { c.moveTo(x, 30); c.lineTo(x + 9, 18); } c.stroke(); } });

// ---------- casa de entramado (planta alta voladiza, vigas oscuras, tejado empinado de tejas) ----------
const FW_COL = ['#f4ead6', '#f0dcb8', '#e8d4c4', '#f6e8c8', '#e4e0d0', '#f2d8c0'];
export function fachwerk(p, x, z, w, ry, i, M) { const g = G(p, x, 0, z); g.rotation.y = ry; const r = RNG(i * 13 + 5); const d = 12, f1 = 7, f2 = 6.4;
  const pl = mat(0xffffff, { map: rep(plasterT(FW_COL[i % FW_COL.length]), 1, 1), roughness: .9 }); const beam = mat([0x3a2416, 0x4a2c1a, 0x2e1e14][i % 3], { roughness: .8 });
  box(w, 1.4, d, M.stone, .05, g, 0, .7, 0); box(w, f1, d, pl, .05, g, 0, 1.4 + f1 / 2, 0);
  const up = G(g, 0, 1.4 + f1, .8); box(w + .6, f2, d + 1.4, pl, .05, up, 0, f2 / 2, 0);
  // vigas: horizontales, verticales y diagonales
  for (const [gg, hh, y0, zz] of [[g, f1, 1.4, d / 2 + .06], [up, f2, 0, (d + 1.4) / 2 + .06]]) { const ww = gg === g ? w : w + .6;
    box(ww, .45, .3, beam, .02, gg, 0, y0 + .2, zz); box(ww, .45, .3, beam, .02, gg, 0, y0 + hh - .2, zz);
    const n = Math.max(3, Math.round(ww / 3.2)); for (let k = 0; k <= n; k++) box(.42, hh, .3, beam, .02, gg, -ww / 2 + .2 + k * (ww - .4) / n, y0 + hh / 2, zz);
    for (let k = 0; k < n; k += 2) { const dx = (ww - .4) / n, b = box(.34, Math.hypot(dx, hh) * .9, .26, beam, .02, gg, -ww / 2 + .2 + (k + .5) * dx, y0 + hh / 2, zz + .02); b.rotation.z = Math.atan2(dx, hh) * (k % 4 ? 1 : -1); } }
  // ventanas con contraventanas y jardineras
  const win = new THREE.MeshStandardMaterial({ color: 0x2a3a4a, emissive: 0xffb860, emissiveIntensity: 0, roughness: .2, metalness: .3 }); LIT.push(win);
  const shut = mat([0x2a6a3a, 0x8a2a1e, 0x2a4a8a, 0x6a4a2a][i % 4], { roughness: .7 });
  const nW = Math.max(1, Math.floor(w / 5));
  for (let k = 0; k < nW; k++) { const wx = -w / 2 + (k + .5) * w / nW;
    for (const [gg, yy, zz] of [[up, f2 * .5, (d + 1.4) / 2 + .1]]) { box(1.9, 2.4, .2, win, .05, gg, wx, yy, zz); box(2.3, .25, .4, beam, .03, gg, wx, yy - 1.3, zz + .1); for (const s of [-1, 1]) box(.9, 2.5, .15, shut, .04, gg, wx + s * 1.45, yy, zz + .05);
      const fb = box(2.2, .6, .7, mat(0x6a3a1e), .1, gg, wx, yy - 1.6, zz + .4); for (let q = 0; q < 4; q++) sphere(.32, mat([0xd8203a, 0xffd23f, 0xff6aa0, 0xf4f4f4][(q + i) % 4], { roughness: .7 }), gg, wx - .75 + q * .5, yy - 1.15, zz + .5, 8, 6); } }
  // puerta / tienda en planta baja
  const door = box(2.6, 4.6, .3, mat(0x5a3418, { roughness: .7 }), .1, g, (r() - .5) * (w - 5), 3.7, d / 2 + .1); box(2.9, .4, .5, beam, .05, g, door.position.x, 6.1, d / 2 + .15);
  if (nW > 1) { box(2.4, 2.4, .2, win, .05, g, -door.position.x * .6 + (door.position.x > 0 ? -2 : 2), 4.6, d / 2 + .1); }
  // tejado empinado (dos aguas, con la cumbrera hacia la plaza) + chimenea
  const rh = 8 + (i % 3) * 1.4, roof = new THREE.Mesh(new THREE.CylinderGeometry(0, 1, 1, 4, 1), M.roof); roof.rotation.y = PI / 4; roof.scale.set((w + 1.6) * .71, rh, (d + 2.6) * .71); roof.position.set(0, f2 + rh / 2, -.2); up.add(roof);
  if (i % 2) { box(1.3, 4, 1.3, M.brick, .05, up, w * .25, f2 + rh * .6, -2); }
  // letrero colgante de herrero/posada en algunas
  if (i % 3 === 0) { const sg = G(g, w / 2 - 1, 7.4, d / 2 + .5); box(.2, .2, 2.4, mat(0x1a1a1a, { metalness: .6 }), .02, sg, 0, 0, 1.2); const t = textPlane(2.2, 1.6, 220, 160, (c, W, H) => { c.fillStyle = '#6a3a1e'; c.fillRect(0, 0, W, H); c.strokeStyle = '#ffd23f'; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12); txt(c, ['⚔', '🍺', '🛡', '⚒'][i % 4], W / 2, H / 2 + 4, 90, '#ffd23f'); }); t.position.set(0, -1.1, 2.2); t.rotation.y = PI / 2; sg.add(t); }
  return shade(g); }

// ---------- castillo ----------
function zinnen(p, w, y, z, m) { const n = Math.floor(w / 3); box(w, .6, 2.8, m, .05, p, 0, y + .3, z); for (let k = 0; k < n; k++) if (k % 2 === 0) { box(2.6, 2.6, 2.4, m, .12, p, -w / 2 + 1.5 + k * 3, y + 1.9, z); } }
const slit = (p, x, y, z, ry = 0) => { const s = box(.5, 2.6, .6, mat(0x0a0a10, { roughness: 1 }), .05, p, x, y, z); s.rotation.y = ry; return s; };
function turm(p, x, z, r, h, M, roofCol = 0x2a4a9a) { const g = G(p, x, 0, z); const st = M.wall, st2 = M.stone2;
  cyl(r * 1.22, r * 1.32, 3, st2, 24, g, 0, 1.5, 0); cyl(r, r * 1.08, h, st, 24, g, 0, h / 2, 0);
  for (let y = 8; y < h - 2; y += 9) cyl(r * 1.06, r * 1.06, .6, st2, 24, g, 0, y, 0);
  // matacanes (ménsulas) bajo el parapeto
  for (let k = 0; k < 16; k++) { const a = k / 16 * 2 * PI; const c = box(1, 1.6, 1.4, st2, .1, g, Math.cos(a) * r * 1.08, h - .6, Math.sin(a) * r * 1.08); c.rotation.y = -a; }
  cyl(r * 1.2, r * 1.2, 1.6, st, 24, g, 0, h + .8, 0);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * PI; box(1.8, 2.2, 1.2, st, .12, g, Math.cos(a) * r * 1.14, h + 2.6, Math.sin(a) * r * 1.14).rotation.y = -a; }
  // ventanas: aspilleras y ventanas encendidas con marco
  for (let k = 0; k < 6; k++) { const a = k * 1.05 + .3, y = 6 + k * (h - 10) / 6; const wx = Math.cos(a) * r * 1.0, wz = Math.sin(a) * r * 1.0; if (k % 2) slit(g, wx, y, wz, -a + PI / 2); else { const w = box(1.3, 2.4, .5, glow(0xffc070, 0), .1, g, wx, y, wz); w.rotation.y = -a + PI / 2; LIT.push(w.material); const f = box(1.8, .4, .7, st2, .05, g, wx * 1.02, y + 1.4, wz * 1.02); f.rotation.y = -a + PI / 2; } }
  const roofM = new THREE.MeshStandardMaterial({ map: M.roof.map, normalMap: M.roof.normalMap, color: roofCol, roughness: .55, metalness: .15 });
  const rf = cone(r * 1.42, r * 2.9, roofM, g, 0, h + 1.6 + r * 1.45, 0, 24); rf.castShadow = true; cyl(r * 1.44, r * 1.44, .4, mat(0xe0b040, { metalness: .8, roughness: .3 }), 24, g, 0, h + 1.7, 0);
  const dm = G(g, 0, h + 3 + r * .6, r * .9); box(1.6, 1.8, 1.4, st, .1, dm, 0, 0, 0); const dw = box(.9, 1.1, .2, glow(0xffc070, 0), .05, dm, 0, 0, .72); LIT.push(dw.material); cone(1.2, 1.4, roofM, dm, 0, 1.5, 0, 4).rotation.y = PI / 4;
  const top = h + 1.6 + r * 2.9; sphere(.5, mat(0xe0b040, { metalness: .9, roughness: .2 }), g, 0, top + .2, 0, 10, 8);
  const fl = G(g, 0, top, 0); cyl(.12, .12, 5, mat(0x2a2a2a), 6, fl, 0, 2.5, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2, 8, 1), new THREE.MeshStandardMaterial({ map: bannerT('#6a2a9a', '#ffd23f'), side: THREE.DoubleSide })); f.position.set(1.9, 4, 0); fl.add(f);
  const fp = f.geometry.attributes.position, fx = Float32Array.from(fp.array); UPD.push(T => { for (let i = 0; i < fp.count; i++) { const u = fx[i * 3] + 1.8; fp.setZ(i, Math.sin(T * 5 + u * 1.6 + x) * .25 * u / 3.6); } fp.needsUpdate = true; });
  // hiedra en la base
  for (let k = 0; k < 5; k++) { const a = k * 1.3 + x * .1; const iv = box(2.2 + (k % 2), 4 + k % 3 * 2, .4, mat([0x2e6a2a, 0x3a7a30, 0x2a5a26][k % 3], { roughness: 1 }), .3, g, Math.cos(a) * r * 1.04, 3 + k % 2, Math.sin(a) * r * 1.04); iv.rotation.y = -a + PI / 2; }
  return g; }
const ivy = (p, x, y, z, w, h, ry = 0) => { const g = G(p, x, y, z); g.rotation.y = ry; const r = RNG(Math.abs(x * 7 + z) | 0); for (let k = 0; k < 14; k++) { const b = box(.8 + r() * 1.6, .8 + r() * 1.6, .3, mat([0x2e6a2a, 0x3a7a30, 0x2a5a26, 0x4a8a34][k % 4], { roughness: 1 }), .25, g, (r() - .5) * w, r() * h, r() * .2); b.rotation.z = r(); } return g; };
function torbogen(p, x, z, w, h, M) { const g = G(p, x, 0, z); const st2 = M.stone2; const dk = mat(0x0a0806, { roughness: 1 });
  box(w, h, 1, dk, .1, g, 0, h / 2, 0); const arc = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 1, 20, 1, false, 0, PI), dk); arc.rotation.set(PI / 2, 0, PI / 2); arc.position.y = h; g.add(arc);
  for (let k = 0; k < 9; k++) { const a = k / 8 * PI; const v = box(1.6, 1.4, 1.6, st2, .1, g, Math.cos(a) * (w / 2 + .7), h + Math.sin(a) * (w / 2 + .7), .3); v.rotation.z = a - PI / 2; }
  for (const s of [-1, 1]) box(1.6, h, 1.6, st2, .1, g, s * (w / 2 + .7), h / 2, .3); return g; }
export function burg(p, z, M) { const g = G(p, 0, 0, z); const st = M.wall, st2 = M.stone2;
  // muralla: zócalo, contrafuertes, camino de ronda con almenas, aspilleras, hiedra
  box(176, 3, 8, st2, .1, g, 0, 1.5, .6); box(170, 18, 6, st, .1, g, 0, 9, 0); zinnen(g, 170, 18, 1.8, st); zinnen(g, 170, 18, -1.8, st);
  box(170, .8, 7, st2, .05, g, 0, 14, .6);
  for (let x = -77; x <= 77; x += 14) { if (Math.abs(x) < 16) continue; box(3, 16, 3, st2, .1, g, x, 8, 3.6); cone(2.2, 2, st2, g, x, 16.6, 3.6, 4).rotation.y = PI / 4; slit(g, x + 7, 9, 3.05); }
  for (const x of [-60, -28, 28, 60]) ivy(g, x, 3, 3.1, 8, 10);
  for (const x of [-85, -42, 42, 85]) turm(g, x, 0, 6.5, 26, M);
  // puerta: dos torres cuadradas, arco de piedra, rastrillo, antorchas, escudo del rey
  for (const s of [-1, 1]) { const t = G(g, s * 12, 0, 2); box(9, 28, 10, st, .15, t, 0, 14, 0); zinnen(t, 9, 28, 4.2, st); zinnen(t, 9, 28, -4.2, st); for (const y of [12, 20]) { const w = box(1.4, 2.6, .5, glow(0xffc070, 0), .1, t, 0, y, 5.05); LIT.push(w.material); } slit(t, s * -2, 7, 5.05);
    const tc = G(t, s * -5.2, 9, 5.6); box(.3, 1.4, .3, mat(0x3a2414), .05, tc, 0, 0, 0); cyl(.5, .3, .6, mat(0x2a2a2e, { metalness: .7 }), 8, tc, 0, .9, 0); const fl = cone(.5, 1.5, glow(0xff8a2a, 2.6), tc, 0, 1.9, 0, 7); fl.userData.noAO = true; UPD.push(T => fl.scale.set(1, 1 + Math.sin(T * 17 + s) * .2, 1)); }
  torbogen(g, 0, 3.4, 13, 11, M); for (let i = 0; i < 6; i++) box(.4, 14, .4, mat(0x2a2a2e, { metalness: .7, roughness: .4 }), .05, g, -5.5 + i * 2.2, 9, 4); for (let i = 0; i < 4; i++) box(13, .4, .4, mat(0x2a2a2e, { metalness: .7 }), .05, g, 0, 6 + i * 3.4, 4.1);
  const crest = schild(0x5a1a8a); crest.scale.setScalar(2.4); crest.position.set(0, 21, 4.4); g.add(crest);
  // torre del homenaje: contrafuertes, ventanas góticas con luz, balcón, tejado a cuatro aguas, torrecillas, estandartes, espada de oro
  const k = G(g, 0, 0, -30); box(50, 3, 34, st2, .1, k, 0, 1.5, 0); box(46, 44, 30, st, .1, k, 0, 22, 0); zinnen(k, 46, 44, 13.8, st); for (const y of [12, 26, 38]) box(47, .7, 31, st2, .05, k, 0, y, 0);
  for (const x of [-18, -6, 6, 18]) { box(2.6, 40, 2.4, st2, .1, k, x, 20, 15.6); }
  const roofM = new THREE.MeshStandardMaterial({ map: M.roof.map, normalMap: M.roof.normalMap, color: 0x5a3a8a, roughness: .55 });
  const hr = new THREE.Mesh(new THREE.CylinderGeometry(0, 1, 1, 4), roofM); hr.rotation.y = PI / 4; hr.scale.set(30, 14, 20); hr.position.set(0, 52, 0); k.add(hr);
  for (const [x, zz] of [[-23, 15], [23, 15], [-23, -15], [23, -15]]) turm(k, x, zz, 4.6, 50, M, 0x5a3a8a);
  box(18, 14, 1, mat(0x2a1a10), .2, k, 0, 7, 15.2); torbogen(k, 0, 15.1, 9, 8, M);
  for (const r of [0, 1]) for (const x of [-12, 0, 12]) { const y = 19 + r * 13; const w = box(2.6, 4.6, .6, glow(0xffc070, 0), .1, k, x, y, 15.1); LIT.push(w.material); const a = cone(1.9, 2, st2, k, x, y + 3.2, 15.2, 4); a.rotation.y = PI / 4; a.scale.z = .3; box(3.2, .5, 1.2, st2, .05, k, x, y - 2.5, 15.4); }
  const bal = G(k, 0, 30, 16); box(12, .8, 4, st2, .1, bal, 0, 0, 1.2); for (let i = 0; i < 7; i++) cyl(.25, .25, 2.4, st2, 8, bal, -5.4 + i * 1.8, 1.2, 3); box(12, .5, .6, st2, .05, bal, 0, 2.5, 3);
  for (const x of [-16, 16]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(6, 18), new THREE.MeshStandardMaterial({ map: bannerT('#6a1a8a', '#ffd23f'), side: THREE.DoubleSide, roughness: .8 })); b.position.set(x, 28, 15.4); k.add(b); }
  ivy(k, -20, 3, 15.4, 6, 12); ivy(k, 21, 3, 15.4, 5, 9);
  // espada de oro gigante clavada sobre el tejado (símbolo del rey) con halo
  const S = espadaRey(1); S.scale.setScalar(7); S.position.set(0, 56, 2); S.rotation.x = PI; S.position.y = 88; k.add(S); g.userData.sword = S;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,230,140,.9)'); gr.addColorStop(.4, 'rgba(255,200,80,.25)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(26, 26, 1); halo.position.set(0, 76, 2); k.add(halo); g.userData.halo = halo;
  return shade(g); }

// ---------- altar de las armas (centro de la plaza) ----------
export function altar(p, x, z, M) { const g = G(p, x, 0, z); const st = M.stone2, dk = mat(0x3a3a44, { roughness: .6 });
  cyl(12, 12.6, 1, st, 36, g, 0, .5, 0); cyl(9.5, 10, 1, st, 36, g, 0, 1.5, 0); box(6, 3.2, 4, dk, .3, g, 0, 3.6, 0); box(7, .6, 5, st, .2, g, 0, 5.4, 0);
  // círculo de runas en el suelo del altar (brilla en azul o se apaga)
  const ringM = new THREE.MeshBasicMaterial({ color: 0x4ad8ff, transparent: true, opacity: .9, map: canvasTex(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h / 2, w * .46, 0, 7); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(w / 2, h / 2, w * .38, 0, 7); c.stroke();
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; c.save(); c.translate(w / 2 + Math.cos(a) * w * .42, h / 2 + Math.sin(a) * h * .42); c.rotate(a + PI / 2); c.font = '700 34px serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊ'[i], 0, 12); c.restore(); }
    c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; c.lineTo(w / 2 + Math.cos(a) * w * .36, h / 2 + Math.sin(a) * h * .36); } c.closePath(); c.stroke(); }), depthWrite: false, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(19, 19), ringM); ring.rotation.x = -PI / 2; ring.position.y = 2.03; ring.userData.noAO = true; g.add(ring);
  // columna de luz (cuando entrega un arma)
  const beamM = new THREE.MeshBasicMaterial({ color: 0x6ae8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 60, 24, 1, true), beamM); beam.position.set(0, 35, -.4); beam.userData.noAO = true; g.add(beam);
  const L = new THREE.PointLight(0x6ae8ff, 0, 60, 1.4); L.position.set(0, 8, 0); g.add(L);
  // cuatro pebeteros con fuego
  const fire = []; for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; const b = G(g, Math.cos(a) * 10.8, 1, Math.sin(a) * 10.8); cyl(.5, .7, 3, dk, 10, b, 0, 1.5, 0); cyl(1.2, .6, .8, mat(0x2a2a2e, { metalness: .7 }), 12, b, 0, 3.3, 0);
    const fl = cone(.8, 2.2, glow(0xff8a2a, 2.4), b, 0, 4.6, 0, 8); fl.userData.noAO = true; fire.push(fl); }
  UPD.push(T => fire.forEach((f, i) => { f.scale.set(1 + Math.sin(T * 13 + i) * .12, 1 + Math.sin(T * 17 + i * 2) * .2, 1); }));
  const A = { g, ring, ringM, beam, beamM, L, top: new THREE.Vector3(x, 5.8, z),
    set(mode, k = 1, T = 0) { // 'idle' | 'blue' | 'flicker' | 'off'
      if (mode === 'idle') { ringM.opacity = .55 + Math.sin(T * 2) * .1; ringM.color.setHex(0x4ad8ff); beamM.opacity = 0; L.intensity = 0; }
      if (mode === 'blue') { ringM.opacity = 1; ringM.color.setHex(0x6ae8ff); beamM.opacity = .28 * k; L.intensity = 900 * k; L.color.setHex(0x6ae8ff); }
      if (mode === 'flicker') { const on = Math.sin(T * 40) > 0 && k < .7; ringM.opacity = on ? .7 : .08; ringM.color.setHex(0x8aa8c0); beamM.opacity = on ? .15 : 0; L.intensity = on ? 600 : 0; }
      if (mode === 'off') { ringM.opacity = .06; ringM.color.setHex(0x607080); beamM.opacity = 0; L.intensity = 0; } } };
  A.set('idle'); return A; }

// ---------- estrado real con trono ----------
export function estrado(p, x, z, M) { const g = G(p, x, 0, z); const st = M.stone2, gold = mat(0xe0b040, { metalness: .9, roughness: .22 }), vel = mat(0x8a1020, { roughness: .85 });
  box(26, 3, 14, st, .2, g, 0, 1.5, 0); for (let i = 0; i < 4; i++) box(10, .75, 1.6, st, .05, g, 0, .375 + i * .75, 7.8 + (3 - i) * 1.5 - 1.5);
  const carpet = box(6, .1, 60, vel, .02, g, 0, .06, 34); carpet.position.y = .05; box(6, .1, 14, vel, .02, g, 0, 3.05, 0);
  const th = G(g, 0, 3, -3); box(5, 2.6, 4, gold, .2, th, 0, 1.3, 0); box(4.2, .7, 3.6, vel, .3, th, 0, 2.9, .2); box(5, 8, 1, gold, .2, th, 0, 5.4, -1.8); box(3.8, 6.4, .3, vel, .2, th, 0, 5.6, -1.2);
  for (const s of [-2.5, 2.5]) { box(.8, 1.8, 3.6, gold, .2, th, s, 3.8, 0); sphere(.5, gold, th, s, 5, 1.6, 10, 8); } sphere(.7, glow(0xd8203a, .6), th, 0, 9.6, -1.8, 12, 10);
  for (const s of [-1, 1]) { const pl = G(g, s * 11, 3, -4); cyl(.9, 1, 10, st, 12, pl, 0, 5, 0); const b = new THREE.Mesh(new THREE.PlaneGeometry(3, 8), new THREE.MeshStandardMaterial({ map: bannerT('#6a1a8a', '#ffd23f'), side: THREE.DoubleSide })); b.position.set(0, 6, .95); pl.add(b); }
  return { g: shade(g), seat: new THREE.Vector3(x, 3 + 3.25, z - 3) }; }

// ---------- atrezo de ciudad ----------
export function puesto(p, x, z, ry, col, kind = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const wd = mat(0x7a4a26, { roughness: .8 });
  box(9, 3, 4, wd, .1, g, 0, 1.5, 0); for (const sx of [-4.2, 4.2]) for (const sz of [-1.8, 1.8]) box(.3, 7, .3, wd, .02, g, sx, 3.5, sz);
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.2), new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f4ecd8' : col; c.fillRect(i * 16, 0, 16, h); } }), side: THREE.DoubleSide, roughness: .8 }));
  aw.rotation.x = -PI / 2 + .35; aw.position.set(0, 7.2, .3); g.add(aw);
  if (kind === 0) for (let i = 0; i < 5; i++) { const s = espada({ kind: 'steel' }); s.scale.setScalar(.7); s.position.set(-3.2 + i * 1.6, 3.2, -1.4); s.rotation.z = .2; g.add(s); }
  if (kind === 1) for (let i = 0; i < 3; i++) { const sh = schild([0x2a4a9a, 0x9a1a2a, 0x1a7a3a][i]); sh.position.set(-3 + i * 3, 4.6, -1.6); g.add(sh); }
  if (kind === 2) for (let i = 0; i < 9; i++) sphere(.55, mat([0xd8203a, 0xffa020, 0x8ad830][i % 3], { roughness: .5 }), g, -3.4 + (i % 5) * 1.6, 3.4, -.8 + Math.floor(i / 5) * 1.2, 10, 8);
  return shade(g); }
export function schild(col) { const g = G(null); const m = mat(col, { roughness: .5 }); const s = box(2.2, 2.8, .3, m, .3, g, 0, 0, 0); box(.5, 2.4, .35, mat(0xe0b040, { metalness: .8, roughness: .3 }), .1, g, 0, 0, .05); box(1.8, .5, .35, mat(0xe0b040, { metalness: .8, roughness: .3 }), .1, g, 0, .3, .05); return shade(g); }
export function fass(p, x, z, s = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); cyl(1.2, 1.2, 2.8, mat(0x8a5a2e, { roughness: .8 }), 14, g, 0, 1.4, 0); for (const y of [.5, 2.3]) cyl(1.26, 1.26, .2, mat(0x3a3a3e, { metalness: .6 }), 14, g, 0, y, 0); return shade(g); }
export function kiste(p, x, z, s = 1, ry = 0) { const g = G(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = ry; box(2.2, 2.2, 2.2, mat(0xa87a46, { roughness: .8 }), .1, g, 0, 1.1, 0); for (const y of [.25, 1.95]) box(2.3, .3, 2.3, mat(0x6a4422), .05, g, 0, y, 0); return shade(g); }
export function laterne(p, x, z) { const g = G(p, x, 0, z); const ir = mat(0x1a1a1e, { metalness: .6, roughness: .4 }); cyl(.2, .3, 9, ir, 8, g, 0, 4.5, 0); box(1.2, 1.6, 1.2, ir, .1, g, 0, 9.6, 0);
  const l = box(.9, 1.2, .9, glow(0xffc070, .3), .1, g, 0, 9.6, 0); LIT.push(l.material); cone(.95, .8, ir, g, 0, 10.8, 0, 4).rotation.y = PI / 4; return shade(g); }
export function brunnen(p, x, z, M) { const g = G(p, x, 0, z); cyl(3, 3.2, 2.4, M.stone2, 18, g, 0, 1.2, 0); cyl(2.6, 2.6, .2, mat(0x2a6a8a, { roughness: .1, metalness: .3 }), 18, g, 0, 2.1, 0);
  for (const s of [-1, 1]) box(.4, 6, .4, mat(0x5a3a22), .05, g, s * 2.6, 4, 0); const rf = new THREE.Mesh(new THREE.CylinderGeometry(0, 1, 1, 4), mat(0x8a3a1e, { roughness: .7 })); rf.rotation.y = PI / 4; rf.scale.set(4.4, 2.6, 2.6); rf.position.y = 8.2; g.add(rf); return shade(g); }
export function puppe(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; cyl(.25, .25, 6, mat(0x6a4422), 8, g, 0, 3, 0); const b = box(1.8, 2.4, 1.2, mat(0xd8c080, { roughness: 1 }), .3, g, 0, 4.4, 0); box(2.8, .3, .3, mat(0x6a4422), .05, g, 0, 5, 0);
  sphere(.8, mat(0xd8c080, { roughness: 1 }), g, 0, 6.3, 0, 10, 8); const t = box(1, 1, .1, mat(0xd8202a), .05, g, 0, 4.6, .62); return shade(g); }
// el peñasco del patio de entrenamiento (se parte en dos con split)
export function fels(p, x, z, M) { const g = G(p, x, 0, z); const m = mat(0x8a8680, { roughness: .9, map: rep(stoneT(), 1, 1) });
  const A = G(g), B = G(g); const geo = new THREE.DodecahedronGeometry(3.4, 0); const a = new THREE.Mesh(geo, m); a.scale.set(.9, 1.25, 1); a.position.set(-1.1, 3.4, 0); A.add(a); const b = new THREE.Mesh(geo, m); b.scale.set(.9, 1.2, 1); b.position.set(1.2, 3.3, .2); b.rotation.y = 1.2; B.add(b);
  for (let i = 0; i < 4; i++) box(.3, .6, .1, mat(0x5a5650), .05, g, -.5 + i * .3, 2 + i * 1.2, 2.6).rotation.z = .4;   // marcas de golpes anteriores
  const crack = box(.2, 7.4, 3.8, glow(0xff3a2a, 0), .05, g, 0, 3.6, 0); crack.visible = false;
  const F = { g: shade(g), A, B, crack, split(k) { A.position.x = -k * 2.2; A.rotation.z = k * .32; B.position.x = k * 2.2; B.rotation.z = -k * .32; crack.visible = k > 0 && k < .4; crack.material.emissiveIntensity = 3 * (1 - k / .4); } }; F.split(0); return F; }

// ---------- la ciudad ----------
export async function burgstadt(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, M.grass, g, 0, -.04, 0); const plaza = plane(170, 190, M.cobble, g, 0, .02, -10);
  const ring = new THREE.Mesh(new THREE.RingGeometry(12.5, 17, 48), M.pavers); ring.rotation.x = -PI / 2; ring.position.y = .035; ring.receiveShadow = true; g.add(ring);
  const ALT = altar(g, 0, 0, M); const BURG = burg(g, -104, M); const ESTR = estrado(g, 0, -86, M);
  // casas de entramado a los dos lados y detrás (plaza abierta hacia +z)
  let ci = 0; const H = [];
  for (const [x0, ry] of [[-74, PI / 2], [74, -PI / 2]]) for (let z = 62; z > -84;) { const w = 12 + (ci * 7) % 5; H.push(fachwerk(g, x0, z - w / 2, w, ry, ci, M)); z -= w + .3; ci++; }
  for (let x = -70; x < 70;) { const w = 12 + (ci * 5) % 5; H.push(fachwerk(g, x + w / 2, 80, w, PI, ci, M)); x += w + .3; ci++; }
  // ciudad de fondo para que nunca se vea monte vacío (tejados y torres detrás de las casas y de la muralla)
  for (let q = 0; q < 34; q++) { const a = q / 34 * 2 * PI, rr = 125 + (q % 3) * 20; const x = Math.sin(a) * rr, z = Math.cos(a) * rr - 10; if (z < -95 && Math.abs(x) < 95) continue; H.push(fachwerk(g, x, z, 13, a + PI, ci++, M)); }
  for (const [x, z] of [[-150, -170], [160, -150], [-190, 40]]) { const t = turm(g, x, z, 7, 46, M, 0x2a4a9a); }
  // colinas y montañas lejanas con nieve (como fondo de cielo)
  for (let i = 0; i < 14; i++) { const a = -PI * .2 + i / 13 * PI * 1.4 - PI / 2 - PI * .5, r = 700 + (i % 3) * 120; const m = cone(160 + (i % 4) * 50, 220 + (i % 3) * 90, mat(0x7a8aa0, { roughness: 1 }), g, Math.cos(a) * r, 60, Math.sin(a) * r, 6); cone(60 + (i % 4) * 20, 70, mat(0xf4f8ff, { roughness: 1 }), m, 0, 90 + (i % 3) * 40, 0, 6); m.userData.noAO = true; }
  // puestos, patio de entrenamiento, pozo, barriles, faroles, banderines
  const PU = [puesto(g, 40, 30, -.6, '#d8202a', 0), puesto(g, 46, 6, -1.2, '#2a4ad8', 1), puesto(g, -44, 32, .7, '#1a8a3a', 2), puesto(g, -48, -8, 1.3, '#d8a020', 0)];
  const PUP = [puppe(g, 34, -40, -.4), puppe(g, 42, -46, -.8), puppe(g, 26, -48, -.2)]; const FELS = fels(g, 36, -60, M);
  const BR = brunnen(g, -30, -30, M);
  for (const [x, z, s] of [[-58, 20, 1], [-56, 24, .9], [58, -20, 1], [56, 48, 1.1], [-60, -56, 1], [20, 60, .9]]) fass(g, x, z, s);
  for (const [x, z, s, r] of [[-54, 16, 1, .2], [60, -26, .9, .5], [52, 52, 1, 1], [-24, 62, .8, .3]]) kiste(g, x, z, s, r);
  for (const [x, z] of [[-26, 40], [26, 40], [-26, -50], [26, -24], [-56, 0], [56, 20], [0, 60]]) laterne(g, x, z);
  const FLAGS = []; for (const z of [-40, -10, 22, 50]) { const n = 18; for (let i = 0; i < n; i++) { const k = i / (n - 1), x = -70 + k * 140, y = 17 - Math.sin(k * PI) * 3.2; const f = new THREE.Mesh(new THREE.ConeGeometry(.8, 1.6, 3), mat([0x6a2a9a, 0xffd23f, 0xd8202a, 0xf4f4f4][i % 4], { roughness: .8 })); f.rotation.x = PI; f.position.set(x, y - .8, z + k * 4); f.userData.noAO = true; g.add(f); FLAGS.push(f); } }
  return { g: shade(g), plaza, ALT, BURG, ESTR, H, PU, PUP, FELS, BR }; }

// ---------- bosque + molino ----------
const LEAF = [0x3a9a3a, 0x4aaa3a, 0x2e8a34, 0x5ab844, 0x6ac04a];
export function laubbaum(p, x, z, s = 1, seed = 1) { const r = RNG(seed), g = G(p, x, 0, z); g.scale.setScalar(s); const bark = mat(0x5a3a24, { roughness: 1 });
  box(1.6, 12, 1.6, bark, .2, g, 0, 6, 0); for (let k = 0; k < 3; k++) { const b = box(.7, 4, .7, bark, .1, g, (r() - .5) * 2, 9 + k * 1.4, (r() - .5) * 2); b.rotation.set((r() - .5) * 1.2, 0, (r() - .5) * 1.2); }
  const n = 6 + (r() * 4 | 0); for (let k = 0; k < n; k++) { const sz = 4 + r() * 3.4, lm = mat(LEAF[(seed + k) % LEAF.length], { roughness: .9 }); const b = box(sz, sz * .8, sz, lm, .5, g, (r() - .5) * 7, 12 + r() * 6, (r() - .5) * 7); b.rotation.y = r() * PI; }
  return shade(g); }
export function kiefer(p, x, z, s = 1, seed = 1) { const r = RNG(seed), g = G(p, x, 0, z); g.scale.setScalar(s); box(1, 6, 1, mat(0x4a3020, { roughness: 1 }), .1, g, 0, 3, 0);
  for (let k = 0; k < 4; k++) { const c = cone(4.6 - k * .95, 4.4, mat(0x1e5a32, { roughness: .95 }), g, 0, 5 + k * 3, 0, 6); c.rotation.y = r() * 3; } return shade(g); }
export function fliegenpilz(p, x, z, s = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); cyl(.3, .4, 1.2, mat(0xf4f0e0), 8, g, 0, .6, 0); const c = new THREE.Mesh(new THREE.SphereGeometry(.9, 12, 8, 0, 2 * PI, 0, PI / 2), mat(0xd8202a, { roughness: .5 })); c.position.y = 1.1; g.add(c); for (let i = 0; i < 5; i++) sphere(.12, mat(0xffffff), g, Math.cos(i * 1.3) * .5, 1.6, Math.sin(i * 1.3) * .5, 6, 4); return shade(g); }
export function muehle(p, x, z, M) { const g = G(p, x, 0, z); const st = M.stone2, wd = mat(0x6a4a2e, { roughness: .8 });
  cyl(7, 8.4, 14, st, 14, g, 0, 7, 0); cyl(6.4, 7, 9, mat(0xffffff, { map: rep(plasterT('#e8dcc4'), 2, 1), roughness: .9 }), 14, g, 0, 18.5, 0); cone(8, 8, mat(0x5a3a2a, { roughness: .8 }), g, 0, 27, 0, 14);
  box(3, 5, .6, mat(0x2a1a10), .1, g, 0, 2.5, 8.1); const w = box(1.6, 2, .5, glow(0xffb860, 0), .1, g, 0, 18, 6.8); LIT.push(w.material);
  const hub = G(g, 0, 21, 7.6); const bl = G(hub); for (let i = 0; i < 4; i++) { const a = G(bl); a.rotation.z = i * PI / 2; box(.6, 18, .5, wd, .05, a, 0, 9, 0); for (let k = 0; k < 7; k++) box(3.2, .2, .2, wd, .02, a, 1.8, 3 + k * 2.2, 0); box(3, 15, .1, mat(0xe8dcc4, { roughness: 1, transparent: true, opacity: .85 }), .02, a, 1.8, 10, -.1); }
  UPD.push(T => { bl.rotation.z = T * .35; }); cyl(1, 1, 1.4, wd, 10, hub, 0, 0, 0).rotation.x = PI / 2;
  return shade(g); }
// agujero del suelo hundido (junto al molino)
export function loch(p, x, z) { const g = G(p, x, 0, z); const dk = new THREE.Mesh(new THREE.CircleGeometry(5, 20), new THREE.MeshBasicMaterial({ color: 0x050505 })); dk.rotation.x = -PI / 2; dk.position.y = .08; g.add(dk);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; const b = box(1.6 + (i % 3) * .5, .8, 1.2, mat(0x5a4632, { roughness: 1 }), .2, g, Math.cos(a) * 5.4, .3, Math.sin(a) * 5.4); b.rotation.set((i % 2) * .3, -a, .2); } g.visible = false; return shade(g); }
export async function wald(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, M.forest, g, 0, -.04, 0); const path = plane(14, 400, M.dirt, g, 0, .03, -100); path.rotation.z = .12;
  const r = RNG(81);
  // claro en el centro (r < 26 libre), árboles alrededor en varias capas
  for (let i = 0; i < 150; i++) { const a = r() * 2 * PI, d = 30 + r() * 150; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x - z * .12) < 10 && z < 0) continue; (i % 4 ? laubbaum : kiefer)(g, x, z, .9 + r() * .7, i + 3); }
  for (let i = 0; i < 70; i++) { const a = r() * 2 * PI, d = 12 + r() * 60; const x = Math.cos(a) * d, z = Math.sin(a) * d; const f = G(g, x, 0, z); for (let k = 0; k < 5; k++) { const l = box(.5, .1, 2.4, mat(0x3a8a2e, { roughness: .9 }), .04, f, 0, .8, 0); l.rotation.set(-.6, k * 1.25, 0); l.position.set(Math.sin(k * 1.25) * .9, .6, Math.cos(k * 1.25) * .9); } }
  for (let i = 0; i < 18; i++) { const a = r() * 2 * PI, d = 16 + r() * 50; fliegenpilz(g, Math.cos(a) * d, Math.sin(a) * d, .7 + r() * .6); }
  for (let i = 0; i < 26; i++) { const a = r() * 2 * PI, d = 18 + r() * 80; const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + r() * 2.4, 0), M.rock); rk.position.set(Math.cos(a) * d, .8, Math.sin(a) * d); rk.scale.y = .7; rk.rotation.set(r(), r(), r()); g.add(rk); }
  // rayos de sol entre los árboles
  const RAYS = []; for (let i = 0; i < 6; i++) { const m = new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }); const ry = new THREE.Mesh(new THREE.PlaneGeometry(5, 90), m); ry.position.set(-30 + i * 12, 40, -20 + (i % 3) * 10); ry.rotation.set(0, .4, -.5); ry.userData.noAO = true; g.add(ry); RAYS.push(ry); }
  const MU = muehle(g, 34, -46, M); const LOCH = loch(g, 26, -30);
  return { g: shade(g), RAYS, MU, LOCH, MUP: new THREE.Vector3(X + 34, 0, -46) }; }

// ---------- Kerker ----------
export async function kerker(scene, X, M) { const g = G(scene, X); const wall = M.dungeon, fl = M.dungeonFloor;
  plane(60, 200, fl, g, 0, 0, -60); plane(60, 200, mat(0x0e0e14, { roughness: 1 }), g, 0, 30, -60, PI / 2);
  for (const s of [-1, 1]) { box(2, 30, 200, wall, .05, g, s * 30, 15, -60); }
  box(60, 30, 2, wall, .05, g, 0, 15, -160); box(60, 30, 2, wall, .05, g, 0, 15, 40);
  const carpet = box(9, .1, 180, mat(0x6a0e18, { roughness: .9 }), .02, g, 0, .06, -60); for (const s of [-1, 1]) box(.6, .12, 180, mat(0xc8a040, { metalness: .6, roughness: .4 }), .02, g, s * 4.5, .07, -60);
  const COL = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const c = G(g, s * 18, 0, 20 - i * 20); box(4.4, 30, 4.4, wall, .2, c, 0, 15, 0); box(5.4, 1.4, 5.4, M.stone2, .2, c, 0, .7, 0); box(5.4, 1.4, 5.4, M.stone2, .2, c, 0, 29, 0); COL.push(c); }
  // antorchas en las columnas
  const TORCH = [], TL = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const t = G(g, s * 15.6, 9, 20 - i * 20); box(.3, 1.6, .3, mat(0x3a2414), .05, t, 0, 0, 0); cyl(.5, .3, .6, mat(0x2a2a2e, { metalness: .7 }), 8, t, 0, .9, 0); const f = cone(.55, 1.6, glow(0xff8a2a, 3), t, 0, 1.9, 0, 7); f.userData.noAO = true; TORCH.push(f);
    if (i % 2 === 0) { const L = new THREE.PointLight(0xff9a40, 220, 34, 1.6); L.position.set(s * 14.6, 11, 20 - i * 20); g.add(L); TL.push(L); } }
  UPD.push(T => { TORCH.forEach((f, i) => { f.scale.set(1 + Math.sin(T * 13 + i) * .14, 1 + Math.sin(T * 19 + i * 3) * .24, 1); }); TL.forEach((l, i) => l.intensity = l.userData.base * (.85 + Math.sin(T * 11 + i) * .1 + Math.sin(T * 23 + i * 2) * .05)); });
  TL.forEach(l => l.userData.base = 220);
  // armas antiguas colgadas en las paredes, cada una con runas rojas
  const WEAP = []; for (let i = 0; i < 18; i++) for (const s of [-1, 1]) { const z = 28 - i * 10; if (Math.abs(((z - 20) % 20 + 20) % 20) < 4) continue; const kind = ['sword', 'axe', 'spear', 'sword'][(i + (s > 0 ? 1 : 0)) % 4];
    const w = kind === 'sword' ? espada({ kind: 'ancient' }) : kind === 'axe' ? axt() : speer(); w.scale.setScalar(kind === 'spear' ? 1.4 : 1.6); w.position.set(s * 28.8, 10 + (i % 2) * 6, z); w.rotation.set(0, s * PI / 2 * -1 + (s > 0 ? PI : 0), (i % 3 - 1) * .35); g.add(w); WEAP.push(w);
    const sh = schild([0x3a1a1a, 0x1a1a3a, 0x2a2a2a][i % 3]); sh.position.set(s * 28.9, 22, z); sh.rotation.y = -s * PI / 2; sh.scale.setScalar(1.3); g.add(sh); }
  // fondo: oscuridad y escombros; luz roja que se enciende con los ojos del dragón
  const RED = new THREE.PointLight(0xff2a2a, 0, 70, 1.8); RED.position.set(0, 14, -130); g.add(RED);
  for (let i = 0; i < 30; i++) { const r = RNG(i + 5); const b = box(1 + r() * 2, .6 + r(), 1 + r() * 2, M.stone2, .2, g, (r() - .5) * 50, .4, 30 - r() * 180); b.rotation.y = r() * 3; }
  // el agujero del techo por el que cae (rayo de luna)
  const hole = new THREE.Mesh(new THREE.CircleGeometry(4, 16), new THREE.MeshBasicMaterial({ color: 0x8aa0d8, toneMapped: false })); hole.rotation.x = PI / 2; hole.position.set(0, 29.9, 22); g.add(hole);
  const moonM = new THREE.MeshBasicMaterial({ color: 0xaac0ff, transparent: true, opacity: .06, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  const moonBeam = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.6, 30, 20, 1, true), moonM); moonBeam.position.set(0, 15, 22); moonBeam.userData.noAO = true; moonBeam.visible = false; g.add(moonBeam);
  return { g: shade(g), WEAP, RED, TL, moonBeam }; }

// ---------- espadas y armas ----------
const RUST = () => mat(0xffffff, { map: noiseTex('#8a8a86', ['#b8642a', '#6a3a22', '#d87a2a', '#9a9a96', '#7a7a76', '#c86a1a', '#5a3020'], 2400, 4, 1), roughness: .85, metalness: .45 });
export function espada(o = {}) { const g = new THREE.Group(); const L = o.len ?? 3.6, kind = o.kind ?? 'steel';
  const bladeM = kind === 'rust' ? RUST() : kind === 'legend' ? new THREE.MeshStandardMaterial({ color: 0xbaf4ff, emissive: 0x4ad8ff, emissiveIntensity: 1.2, metalness: .6, roughness: .15 })
    : kind === 'ancient' ? mat(0x4a4a52, { metalness: .8, roughness: .35 }) : kind === 'gold' ? mat(0xffd860, { metalness: 1, roughness: .15, emissive: 0x6a4a00, emissiveIntensity: .5 }) : mat(0xeef2f8, { metalness: .75, roughness: .22 });
  const pts = kind === 'rust' ? [[-.24, 0], [.24, 0], [.23, L * .3], [.15, L * .34], [.23, L * .4], [.21, L - .5], [0, L - .1], [-.18, L - .55], [-.21, L * .6], [-.13, L * .56], [-.23, L * .5]] : [[-.24, 0], [.24, 0], [.21, L - .55], [0, L], [-.21, L - .55]];
  const sh = new THREE.Shape(); sh.moveTo(...pts[0]); pts.slice(1).forEach(q => sh.lineTo(...q)); sh.closePath();
  const bg = new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 1 }); bg.translate(0, 0, -.03);
  const blade = new THREE.Mesh(bg, bladeM); blade.position.y = .45; g.add(blade);
  const gm = kind === 'gold' || kind === 'legend' ? mat(0xe0b040, { metalness: .9, roughness: .22 }) : kind === 'rust' ? mat(0x5a3a22, { metalness: .4, roughness: .7 }) : kind === 'ancient' ? mat(0x2a2a2e, { metalness: .7, roughness: .4 }) : mat(0xc8a040, { metalness: .9, roughness: .25 });
  const guard = box(kind === 'gold' ? 1.6 : 1.2, .22, .38, gm, .05, g, 0, .42, 0); cyl(.11, .11, 1, mat(kind === 'rust' ? 0x4a2e1a : 0x2a1a12, { roughness: .7 }), 8, g, 0, -.12, 0); sphere(.16, gm, g, 0, -.66, 0, 8, 6);
  if (kind === 'gold' || kind === 'legend') { sphere(.14, glow(kind === 'gold' ? 0xd8203a : 0x4ad8ff, 1.2), g, 0, .42, .2, 8, 6); }
  // runas rojas sobre la hoja (para 'ancient' siempre visibles; para 'rust' se encienden al transformarse)
  const rm = new THREE.MeshBasicMaterial({ map: runeT, color: 0xff2a2a, transparent: true, opacity: kind === 'ancient' ? 1 : 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const rune = new THREE.Mesh(new THREE.PlaneGeometry(.3, L * .7), rm); rune.position.set(0, .45 + L * .42, .072); const rune2 = rune.clone(); rune2.position.z = -.072; rune2.rotation.y = PI;
  const rt = runeT.clone(); rt.needsUpdate = true; rt.center.set(.5, .5); rt.rotation = PI / 2; rm.map = rt; g.add(rune, rune2); rune.userData.noAO = rune2.userData.noAO = true; RUNEM.push(rm);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData = { blade, bladeM, rm, kind, L, guard,
    // transformación de la oxidada: k 0 = óxido, 1 = negra con runas
    morph(k) { if (kind !== 'rust') return; const c0 = new THREE.Color(0xffffff), c1 = new THREE.Color(0x15151a); bladeM.color.copy(c0).lerp(c1, clamp(k * 1.4)); bladeM.metalness = lerp(.35, .85, k); bladeM.roughness = lerp(.9, .25, k); rm.opacity = clamp((k - .55) / .35); },
    glowK(k) { if (kind === 'legend') bladeM.emissiveIntensity = 1.2 * k; } };
  return g; }
export function espadaRey(s = 1) { const g = espada({ kind: 'gold', len: 4.4 }); g.scale.setScalar(s); return g; }
export function axt() { const g = new THREE.Group(); cyl(.1, .1, 3.4, mat(0x3a2414), 8, g, 0, 0, 0); const h = new THREE.Shape(); h.moveTo(0, 0); h.quadraticCurveTo(1.2, .2, 1.3, 1); h.lineTo(1.3, -1); h.quadraticCurveTo(1.2, -.2, 0, -.4); h.closePath();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(h, { depth: .1, bevelEnabled: false }), mat(0x4a4a52, { metalness: .8, roughness: .35 })); m.position.set(.1, 1.3, -.05); g.add(m);
  const rm = new THREE.MeshBasicMaterial({ map: runeT, color: 0xff2a2a, transparent: true, depthWrite: false, toneMapped: false }); const r = new THREE.Mesh(new THREE.PlaneGeometry(.8, .25), rm); r.position.set(.8, 1.3, .07); g.add(r); return g; }
export function speer() { const g = new THREE.Group(); cyl(.08, .08, 5, mat(0x3a2414), 8, g, 0, 0, 0); const t = cone(.25, 1.2, mat(0x4a4a52, { metalness: .8, roughness: .35 }), g, 0, 3.1, 0, 4);
  const rm = new THREE.MeshBasicMaterial({ map: runeT, color: 0xff2a2a, transparent: true, depthWrite: false, toneMapped: false }); const r = new THREE.Mesh(new THREE.PlaneGeometry(.15, 1.4), rm); r.position.set(0, 1.6, .09); g.add(r); return g; }

// ---------- monstruos ----------
const faceM = (draw) => new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, draw), transparent: true });
const rockG = (r, m, p, x, y, z, sx = 1, sy = 1, sz = 1, seed = 1) => { const R = RNG(seed); const k = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), m); k.position.set(x, y, z); k.scale.set(sx, sy, sz); k.rotation.set(R() * 3, R() * 3, R() * 3); p.add(k); return k; };
// Schleim: gelatina translúcida con núcleo, burbujas que suben, brillo, charco en la base, gotas colgando, hoja pegada encima
export function schleim(p, s = 1) { const g = G(p); g.scale.setScalar(s); const body = G(g);
  const m = new THREE.MeshPhysicalMaterial({ color: 0x5ae84a, roughness: .08, transmission: .45, thickness: 2.4, ior: 1.3, transparent: true, opacity: .9, clearcoat: 1, clearcoatRoughness: .05, attenuationColor: new THREE.Color(0x1a8a1a), attenuationDistance: 2.5 });
  const b = box(3.4, 2.7, 3.4, m, 1.2, body, 0, 1.35, 0);
  const core = sphere(.75, mat(0x2a9a2a, { roughness: .3, emissive: 0x1a5a1a, emissiveIntensity: .3 }), body, 0, 1.1, -.2, 14, 10);
  const BUB = []; for (let i = 0; i < 9; i++) { const bb = sphere(.12 + (i % 3) * .06, new THREE.MeshPhysicalMaterial({ color: 0xc8ffb8, roughness: 0, transparent: true, opacity: .6 }), body, 0, 0, 0, 8, 6); BUB.push(bb); }
  const hl = sphere(.5, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 }), body, -.9, 2.3, 1.2, 10, 8); hl.scale.set(1.4, .5, .3); hl.rotation.z = .4;
  const pud = sphere(1, m, g, 0, .08, 0, 18, 8); pud.scale.set(2.2, .12, 2.2);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI + .3; const d = sphere(.3, m, body, Math.cos(a) * 1.6, .3, Math.sin(a) * 1.6, 8, 6); d.scale.y = 1.4; }
  const leaf = box(.9, .06, .5, mat(0x8ac83a, { roughness: .7 }), .05, body, .5, 2.72, .2); leaf.rotation.set(.2, .6, .1);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.5), faceM((c, w, h) => { for (const x of [36, 92]) { c.fillStyle = '#0a1a0a'; c.beginPath(); c.ellipse(x, 50, 15, 20, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 5, 42, 6, 0, 7); c.fill(); c.beginPath(); c.arc(x - 5, 58, 3, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,120,140,.5)'; for (const x of [22, 106]) { c.beginPath(); c.ellipse(x, 74, 10, 6, 0, 0, 7); c.fill(); } c.lineWidth = 7; c.strokeStyle = '#0a1a0a'; c.beginPath(); c.arc(64, 80, 12, .2, PI - .2); c.stroke(); }));
  f.position.set(0, 1.55, 1.72); body.add(f);
  const HP = { g: shade(g), body, mat: m, set(T, o = {}) { const sq = o.squash ?? Math.sin(T * 7) * .08; body.scale.set(1 + sq, 1 - sq, 1 + sq); body.position.y = Math.max(0, o.hop ?? 0); m.opacity = o.fade ?? .9; pud.scale.set(2.2 + sq * 2, .12, 2.2 + sq * 2);
    BUB.forEach((bb, i) => { const k = (T * (.3 + i * .05) + i * .37) % 1; bb.position.set(Math.sin(i * 2.3) * 1.1, .4 + k * 2, Math.cos(i * 1.7) * 1.1); bb.scale.setScalar(1 - k * .5); }); } }; HP.set(0); return HP; }
// Steinwolf: placas de roca sobre el cuerpo, melena de púas de piedra, grietas azules que brillan, musgo, patas articuladas con garras, mandíbula
export function steinwolf(p, s = 1) { const g = G(p); g.scale.setScalar(s); const st = mat(0x8e8c90, { roughness: .82, flatShading: true }), st2 = mat(0x6a686e, { roughness: .88, flatShading: true }), dk = mat(0x3a3a40, { roughness: .9 }), moss = mat(0x4a7a32, { roughness: 1 }), eye = glow(0x6ae8ff, 3), crack = glow(0x4ac8ff, 2.2), claw = mat(0xe8e4da, { roughness: .4 });
  const body = G(g, 0, 3.4, 0); box(3, 2.6, 5.8, st2, .4, body, 0, 0, 0);
  for (let i = 0; i < 9; i++) rockG(1.2 + (i % 3) * .3, st, body, (i % 3 - 1) * 1.1, 1.2 + (i % 2) * .3, 2.4 - Math.floor(i / 3) * 2.2, 1.1, .7, 1.2, i + 3);
  for (let i = 0; i < 7; i++) { const c = cone(.5, 2 - i * .15, st, body, 0, 1.8, 2.2 - i * .7, 5); c.rotation.x = -.7; }   // melena/cresta
  for (let i = 0; i < 5; i++) box(.16, .9 + (i % 2) * .5, .1, crack, .03, body, (i % 2 ? 1 : -1) * 1.52, -.2 + (i % 3) * .3, 2 - i * 1).rotation.x = .4 * (i % 2 ? 1 : -1);
  for (let i = 0; i < 3; i++) box(1.2, .3, 1.4, moss, .2, body, (i - 1) * .9, 1.6, -1.6 + i * .8);
  const head = G(body, 0, 1.1, 3.2); rockG(1.25, st, head, 0, .1, 0, 1.15, .85, 1.1, 91); box(2.2, .5, 1.2, st2, .2, head, 0, .75, .6);
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.05, 2.6, 4, 1), st); snout.rotation.set(PI / 2, PI / 4, 0); snout.scale.set(1, 1, .75); snout.position.set(0, -.25, 1.9); head.add(snout); sphere(.2, dk, head, 0, -.05, 3.2, 6, 4);
  for (const s2 of [-1, 1]) { rockG(.6, st2, head, s2 * .95, -.3, .5, 1, .8, 1, 92 + s2); }
  const jaw = G(head, 0, -.75, .6); const jw = new THREE.Mesh(new THREE.CylinderGeometry(.25, .8, 2.2, 4, 1), st2); jw.rotation.set(PI / 2, PI / 4, 0); jw.scale.set(1, 1, .4); jw.position.set(0, 0, 1.1); jaw.add(jw);
  for (let k = 0; k < 3; k++) for (const s2 of [-1, 1]) { cone(.09, .38, claw, jaw, s2 * (.45 - k * .12), .22, .7 + k * .55, 4); const t = cone(.1, .42, claw, head, s2 * (.5 - k * .12), -.62, 1.2 + k * .55, 4); t.rotation.x = PI; }
  for (const s2 of [-1, 1]) { const ear = cone(.42, 1.4, st, head, s2 * .7, 1.25, -.4, 4); ear.rotation.set(-.25, 0, -s2 * .25); const e = box(.55, .2, .12, eye, .02, head, s2 * .62, .35, .98); e.rotation.set(0, s2 * .45, s2 * -.25); }
  const EL = new THREE.PointLight(0x6ae8ff, 3, 5, 2); EL.position.set(0, .3, 1.8); head.add(EL);
  const legs = []; for (const [x, z] of [[-1.1, 2], [1.1, 2], [-1.1, -2], [1.1, -2]]) { const l = G(body, x, -.8, z); box(1, 1.8, 1.1, st, .2, l, 0, -.8, 0); const kn = G(l, 0, -1.7, 0); box(.8, 1.4, .8, st2, .15, kn, 0, -.6, 0); box(1, .5, 1.3, st, .15, kn, 0, -1.3, .2); for (let k = 0; k < 3; k++) { const c = cone(.12, .45, claw, kn, -.3 + k * .3, -1.4, .95, 4); c.rotation.x = PI / 2; } l.userData.kn = kn; legs.push(l); }
  const tail = G(body, 0, .8, -2.9); for (let k = 0; k < 4; k++) rockG(.6 - k * .1, st, tail, 0, -k * .2, -k * .9, 1, 1, 1.3, k + 30);
  const W = { g: shade(g), body, head, jaw, legs, tail, run(T, v = 1) { legs.forEach((l, i) => { const ph = T * 14 + (i % 2 ? PI : 0) + (i > 1 ? PI / 2 : 0); l.rotation.x = Math.sin(ph) * .7 * v; l.userData.kn.rotation.x = Math.max(0, -Math.cos(ph)) * .8 * v; }); body.position.y = 3.4 + Math.abs(Math.sin(T * 14)) * .3 * v; tail.rotation.y = Math.sin(T * 9) * .4; head.rotation.x = Math.sin(T * 14) * .05 * v; },
    snarl(T, k = 1) { head.rotation.x = -.15 * k + Math.sin(T * 20) * .03; jaw.rotation.x = (.35 + Math.sin(T * 18) * .08) * k; }, die(k) { g.rotation.z = k * PI / 2; g.position.y = 0; } }; return W; }
// Felsgolem: racimo de rocas con musgo y cristales, grietas de lava, núcleo que brilla, puños enormes
export function felsgolem(p, s = 1) { const g = G(p); g.scale.setScalar(s); const st = mat(0x8a8478, { roughness: .9, flatShading: true }), st2 = mat(0x6e6a62, { roughness: .9, flatShading: true }), lava = glow(0xffa020, 1.4), moss = mat(0x4a7a2e, { roughness: 1 }), cry = new THREE.MeshStandardMaterial({ color: 0x8af0ff, emissive: 0x3ab8d8, emissiveIntensity: 1.2, roughness: .1, metalness: .2, flatShading: true });
  const hips = G(g, 0, 5, 0), torso = G(hips, 0, 2, 0);
  for (let i = 0; i < 7; i++) rockG(2.4 + (i % 3) * .5, i % 2 ? st : st2, torso, (i % 3 - 1) * 2.4, 1.6 + Math.floor(i / 3) * 2.2, (i % 2 - .5) * 1.4, 1.1, .9, .9, i + 11);
  const core = sphere(1.1, glow(0xff8a1a, 1.1), torso, 0, 3, 1.9, 12, 10); const CL = new THREE.PointLight(0xff8a2a, 30, 12, 2); CL.position.set(0, 3, 3); torso.add(CL);
  for (let i = 0; i < 7; i++) box(.3, 1.6 + i % 3, .1, lava, .05, torso, -3 + i, 2 + (i % 3) * 1.2, 2.3 - Math.abs(i - 3) * .25).rotation.z = (i - 3) * .35;
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(.6 + (i % 2) * .4, 0), cry); c.position.set((i % 2 ? 1 : -1) * (2 + i * .4), 6 + (i % 2), -1 - i * .3); c.scale.y = 2; c.rotation.z = (i % 2 ? -1 : 1) * .5; torso.add(c); }
  for (const s2 of [-1, 1]) box(3, .6, 2.6, moss, .3, torso, s2 * 3.6, 6.5, 0);
  const head = G(torso, 0, 7.4, .8); rockG(1.8, st2, head, 0, 0, 0, 1, .8, .9, 77); box(2.6, .6, .8, st, .2, head, 0, .7, 1.1); for (const s2 of [-1, 1]) box(.6, .35, .1, lava, .02, head, s2 * .65, .15, 1.45);
  const arms = [-1, 1].map(s2 => { const a = G(torso, s2 * 4.8, 5.4, 0); rockG(2, st, a, 0, 0, 0, 1, 1, 1, s2 + 40); rockG(1.4, st2, a, 0, -2.6, 0, 1, 1.3, 1, s2 + 41); rockG(1.2, st, a, 0, -4.6, 0, 1, 1.2, 1, s2 + 42); const f = G(a, 0, -6.4, 0); rockG(1.8, st2, f, 0, 0, 0, 1.1, 1, 1.1, s2 + 43); box(.2, 1.4, .1, lava, .02, f, 0, 0, 1.7); return a; });
  const legs = [-1, 1].map(s2 => { const l = G(hips, s2 * 2, 0, 0); rockG(1.6, st2, l, 0, -1.2, 0, 1, 1.2, 1, s2 + 50); rockG(1.6, st, l, 0, -3.6, .2, 1.1, 1, 1.2, s2 + 51); return l; });
  const GO = { g: shade(g), hips, torso, head, arms, legs, core, smash(k) { arms.forEach(a => a.rotation.x = -lerp(0, 2.6, Math.sin(clamp(k) * PI))); torso.rotation.x = Math.sin(clamp(k) * PI) * .3; },
    walk(T) { legs.forEach((l, i) => l.rotation.x = Math.sin(T * 4 + i * PI) * .4); arms.forEach((a, i) => a.rotation.x = Math.sin(T * 4 + i * PI + PI) * .3); hips.position.y = 5 + Math.abs(Math.sin(T * 4)) * .3; },
    crumble(k) { torso.rotation.z = k * .4; head.position.y = 7.4 - k * 9; head.rotation.x = k * 2; arms.forEach((a, i) => { a.position.y = 5.4 - k * 8; a.rotation.z = (i ? 1 : -1) * k; }); hips.position.y = 5 - k * 3.5; core.material.emissiveIntensity = 1.1 * (1 - k); CL.intensity = 30 * (1 - k); } }; return GO; }

// ---------- el dragón ----------
// azul noche con placas, vetas rojas que brillan, ojos rojos con pupila de rendija, cuernos curvos, alas con huesos y membrana, garras, cola con punta de hoja
export function drache(p, s = 1) { const g = G(p); g.scale.setScalar(s);
  const sk = mat(0x1c2c6e, { roughness: .4, metalness: .3 }), sk2 = mat(0x111a44, { roughness: .45, metalness: .25 }), sc = mat(0x26388a, { roughness: .35, metalness: .35 }), red = glow(0xff1a2a, 2.6), spk = mat(0xeeeef2, { roughness: .35 }), belly = mat(0x4a5aa8, { roughness: .5 }), dk = mat(0x05060c, { roughness: .6 });
  const body = G(g, 0, 10, 0); box(12, 9, 16, sk, 1.2, body, 0, 0, 0); box(10, 7, 6, sk, 1, body, 0, .4, 8); box(9, 7, 6, sk, 1, body, 0, -.2, -8);
  for (let i = 0; i < 7; i++) box(8.4 - Math.abs(i - 3) * .4, 1.2, 2.4, belly, .4, body, 0, -4.4, 8 - i * 2.6);
  for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const pl = box(.5, 1.6, 2.8, sc, .2, body, sx * (6.05 - r * .1), 2.6 - r * 2.2, 7 - i * 2.8 + r * .9); pl.rotation.x = .35; }
  for (const sx of [-1, 1]) { box(.4, .4, 16, red, .1, body, sx * 6.2, -1.4, 0); for (let i = 0; i < 4; i++) box(.3, 3, .3, red, .05, body, sx * 6.25, .4, 6 - i * 4).rotation.x = .5; }
  for (let i = 0; i < 4; i++) box(.4, .3, 14, red, .1, body, -2.4 + i * 1.6, 4.6, 0);
  for (let i = 0; i < 8; i++) { const c = cone(1.1 - i * .05, 3 - i * .1, spk, body, 0, 5.8, 9 - i * 2.6, 4); c.rotation.x = -.35; }
  const legs = []; for (const [x, z] of [[-5.4, 6.5], [5.4, 6.5], [-5.4, -6.5], [5.4, -6.5]]) { const l = G(body, x, -3, z); box(4, 5, 4.6, sk, .8, l, 0, -1.6, 0); const sh = G(l, 0, -4, 0); box(3, 4, 3, sk2, .6, sh, 0, -1.4, -.4); box(3.8, 1.5, 4.8, sk, .5, sh, 0, -3.4, .8);
    for (let k = 0; k < 3; k++) { const c = cone(.4, 1.6, spk, sh, -1.2 + k * 1.2, -3.6, 3.6, 4); c.rotation.x = PI / 2 + .3; } box(.3, 3, .3, red, .05, l, x > 0 ? 2.05 : -2.05, -1.6, 0); legs.push(l); }
  const wings = [-1, 1].map(sx => { const w = G(body, sx * 5.6, 4, 3); const arm = G(w); box(10, 1, 1, sk2, .4, arm, sx * 5, 0, 0); const fore = G(arm, sx * 10, 0, 0); box(1, 1, 1, spk, .2, fore, 0, 0, 0); const fm = new THREE.MeshStandardMaterial({ color: 0x1a1240, roughness: .7, side: THREE.DoubleSide, emissive: 0x3a0a14, emissiveIntensity: .25 });
    for (let k = 0; k < 4; k++) { const a = (-.6 + k * .45); const L = 14 - k * 2.4; const bone = box(L, .5, .5, sk2, .2, fore, sx * Math.cos(a) * L / 2, 0, -Math.sin(a) * L / 2 * -1); bone.rotation.y = sx * a; }
    const sh = new THREE.Shape(); sh.moveTo(-sx * 10, 0); [[0, 0], [sx * 12, 7], [sx * 11, -2], [sx * 9, -7], [sx * 5, -9], [0, -9.5], [-sx * 6, -6], [-sx * 10, -2]].forEach(q => sh.lineTo(...q)); sh.closePath();
    const mem = new THREE.Mesh(new THREE.ShapeGeometry(sh), fm); mem.rotation.x = -PI / 2; mem.position.y = -.1; fore.add(mem); for (let k = 0; k < 3; k++) { const v = box(.25, .1, 8, red, .03, fore, sx * (3 + k * 3), .05, -3); v.rotation.y = sx * (.3 - k * .25); }
    w.rotation.z = sx * -1.05; w.rotation.y = sx * .4; w.userData.fore = fore; return w; });
  const tail = []; let prev = body; for (let i = 0; i < 10; i++) { const t = G(prev, 0, i ? -.15 : -.5, i ? -3 : -10.5); const sz = 5.4 - i * .44; box(sz, sz * .8, 3.6, sk, sz * .15, t, 0, 0, -1.5); box(sz * .2, .3, 3, red, .05, t, 0, sz * .42, -1.5); cone(.7 - i * .04, 1.8 - i * .1, spk, t, 0, sz * .5, -1.5, 4).rotation.x = -.3; tail.push(t); prev = t; }
  { const tip = new THREE.Shape(); tip.moveTo(0, 0); tip.lineTo(1.6, 1.4); tip.lineTo(0, 4); tip.lineTo(-1.6, 1.4); tip.closePath(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(tip, { depth: .3, bevelEnabled: false }), red); m.rotation.x = -PI / 2; m.position.set(0, 0, -3); prev.add(m); }
  const neck = []; prev = body; for (let i = 0; i < 7; i++) { const n = G(prev, 0, i ? 1.9 : 2.6, i ? 1.1 : 10); const w = 7 - i * .3; box(w, w * .86, 3.4, sk, w * .18, n, 0, 1, .6); box(w * .76, .9, 2.6, belly, .3, n, 0, -.6 + 1 - w * .43 + .3, 1.4); box(.4, .3, 2.6, red, .05, n, 0, w * .43 + 1.05, .6); cone(.6, 2 - i * .06, spk, n, 0, w * .43 + 1.6, 0, 4).rotation.x = -.5; neck.push(n); prev = n; }
  const head = G(prev, 0, 2.2, 2); head.scale.setScalar(1.25); box(6.4, 4.6, 6.2, sk, 1, head, 0, 0, 0); box(5, 2.6, 6.4, sk, .8, head, 0, .2, 5.4); box(5.4, 1, 2.4, sk2, .4, head, 0, 2.4, 1.8);
  for (const sx of [-1, 1]) { box(.8, .5, .6, dk, .1, head, sx * 1.2, 1, 8.5);  box(1.4, 3, 3, sk2, .4, head, sx * 3.3, -.6, 1).rotation.y = sx * .2; for (let k = 0; k < 3; k++) { const f = cone(.5, 2.4, spk, head, sx * 3.4, .6 - k * 1.1, -2.6, 4); f.rotation.set(-1.2, 0, sx * -.6); } }
  const eyes = []; for (const sx of [-1, 1]) { const e = box(1.6, 1, .4, red, .15, head, sx * 2.2, 1.4, 3.12); eyes.push(e); box(.22, .85, .1, dk, .02, e, 0, 0, .22); box(2, .6, .8, sk2, .15, head, sx * 2.2, 2.1, 3); }
  for (const sx of [-1, 1]) { const h0 = G(head, sx * 2.2, 2.6, -1.4); h0.rotation.set(-.9, 0, sx * -.35); let pp = h0; for (let k = 0; k < 4; k++) { const sg = G(pp, 0, k ? 1.2 : 0, 0); cyl(.55 - k * .12, .7 - k * .12, 1.4, spk, 7, sg, 0, .6, 0); sg.rotation.x = k ? .3 : 0; pp = sg; } }
  for (let k = 0; k < 4; k++) box(.3, .3, 3, red, .05, head, -1.8 + k * 1.2, 2.95, .4);
  const jaw = G(head, 0, -1.7, 1.2); box(4.8, 1.4, 7.6, sk2, .5, jaw, 0, -.4, 3.4); box(4, .3, 6.8, mat(0xa82a3a, { roughness: .6 }), .1, jaw, 0, .35, 3.2); const tongue = box(1.4, .4, 5, mat(0xd84a5a, { roughness: .5 }), .2, jaw, 0, .5, 3);
  for (let k = 0; k < 7; k++) for (const sx of [-1, 1]) { cone(.24, .9 + (k === 1 ? .8 : 0), spk, jaw, sx * 2, .8, 1 + k * 1.05, 4); const t = cone(.24, .9 + (k === 1 ? .8 : 0), spk, head, sx * 2.1, -1.25, 3.2 + k * .85, 4); t.rotation.x = PI; }
  const throat = new THREE.PointLight(0xff3a1a, 0, 30, 1.5); throat.position.set(0, -1, 4); head.add(throat);
  const EYL = new THREE.PointLight(0xff2a2a, 0, 26, 1.6); EYL.position.set(0, 1.4, 6); head.add(EYL);
  const D = { g: shade(g), body, neck, head, jaw, eyes, legs, wings, tail, red, throat,
    // lower 0..1 baja la cabeza; open 0..1 abre la mandíbula; look = giro; raise = la levanta; wing 0..1 abre las alas; glow intensidad de las vetas; wide = ojos muy abiertos
    pose(T, o = {}) { const low = o.lower ?? 0, raise = o.raise ?? 0, br = Math.sin(T * 1.6) * .03;
      neck.forEach((n, i) => { n.rotation.x = (i < 3 ? lerp(-.06 + br, .26, low) - raise * .08 : lerp(.11, .28, low)); n.rotation.y = (o.look ?? 0) / 9 + Math.sin(T * .8 + i * .4) * .015; });
      head.rotation.x = lerp(-.15, -1.6, low) - raise * .15; jaw.rotation.x = lerp(.06, .8, o.open ?? 0) + Math.sin(T * 1.6) * .02;
      tail.forEach((t, i) => t.rotation.y = Math.sin(T * 1.4 - i * .5) * .1); wings.forEach((w, i) => { const sx = i ? 1 : -1; w.rotation.z = sx * lerp(-1.05, .2, o.wing ?? 0) + Math.sin(T * 2 + i) * .03; w.userData.fore.rotation.y = sx * lerp(-2.4, 0, o.wing ?? 0); });
      body.position.y = 10 + br * 6; const gk = (o.glow ?? 1.7) * (.85 + Math.sin(T * 3) * .15); red.emissiveIntensity = gk; eyes.forEach(e => e.scale.set(1, o.wide ? 1.6 : 1, 1)); EYL.intensity = (o.eyeL ?? 1) * 22; throat.intensity = (o.open ?? 0) * 60; },
    walk(T, v = 1) { legs.forEach((l, i) => l.rotation.x = Math.sin(T * 3 + (i === 0 || i === 3 ? 0 : PI)) * .35 * v); },
    eyeP() { head.updateMatrixWorld(true); return head.localToWorld(new THREE.Vector3(0, 1.4, 3.4)); }, snoutP() { head.updateMatrixWorld(true); return head.localToWorld(new THREE.Vector3(0, 0, 8)); } }; D.pose(0); return D; }
