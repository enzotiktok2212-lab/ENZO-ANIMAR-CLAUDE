// VERGLEICH — mundo propio: GRENZSTADT, una ciudad partida por un muro de cristal (x = 0).
// Lado alemán (x < 0): casas de entramado y adosados con tejado de pizarra, calle de asfalto, siete contenedores de reciclaje,
//   Imbiss de Currywurst, BMW aparcado, bandera negra-roja-oro. Lado austriaco (x > 0): casas alpinas pintadas, plaza adoquinada,
//   Kaffeehaus con terraza (sombrillas rojas y blancas), iglesia de cúpula bulbosa, montañas nevadas, bandera roja-blanca-roja.
// En el muro: Schlagbaum doble con garita y el Zollhaus (aduana) montado sobre el muro.
// Otros escenarios: AUTOBAHN, ESTADIO (Córdoba 1978), ZOLLRAUM (sala secreta de cámaras con mapa gigante) y la oficina de la aduana.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree, bench } from './props.js';
import { alpHaus, kirche, brunnen, laterne, mountains, pine } from './nsets.js';
import { townhouse } from './gort.js';
import { glass } from './pech.js';
import { pbrMat } from '../recursos/recursos.js';
export const FONT = 'Cap, sans-serif';
const PI = Math.PI;
const rep = (t, a, b) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const plane = (w, d, m, p, x, y, z) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = -PI / 2; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
export const glowM = (col, k = 2) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .3 });
const grassT = (a = '#4e9a3a') => noiseTex(a, ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);

// materiales PBR (se cargan una vez con cargarWelt())
const PB = {};
export async function cargarWelt() {
  const L = [['asfalto', 'clean_asphalt', 30], ['pflaster', 'square_pavers', 40], ['adoquin', 'cobblestone_square', 46], ['acera', 'herringbone_pavement', 20], ['hierba', 'leafy_grass', 160],
    ['hormigon', 'grey_plaster', 6], ['ladrillo', 'red_brick', 2], ['autobahn', 'worn_asphalt', 40], ['metal', 'metal_plate', 2], ['suelo', 'floor_tiles_06', 10], ['parquet', 'herringbone_parquet', 6]];
  await Promise.all(L.map(async ([k, n, r]) => { PB[k] = await pbrMat(n, r, { normal: .7 }); }));
  PB.asfalto.color.setRGB(.78, .78, .8); PB.autobahn.color.setRGB(.72, .72, .74); PB.hierba.color.setRGB(.82, .95, .72); PB.adoquin.color.setRGB(1, .96, .9);
}

// ---------- texturas de rótulos ----------
const signT = (w, h, draw) => textPlane(w, h, Math.round(w * 48), Math.round(h * 48), draw);
function warnSign(text, sub = null, w = 7, h = 3.4, bg = '#d8202a') { return signT(w, h, (c, W_, H_) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W_, H_); c.fillStyle = bg; c.fillRect(8, 8, W_ - 16, H_ - 16);
  txt(c, text, W_ / 2, sub ? H_ * .4 : H_ / 2 + 4, Math.min(H_ * .42, W_ * 1.5 / text.length), '#ffffff'); if (sub) txt(c, sub, W_ / 2, H_ * .75, H_ * .2, '#ffe0e0'); }); }

// ---------- banderas que ondean (plano subdividido; update(T) mueve los vértices) ----------
export const FLAGS = [];
function flagTex(kind) { return canvasTex(256, 160, (c, w, h) => { if (kind === 'DE') { ['#141414', '#dd1c1c', '#ffce00'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }
  else { ['#ed2939', '#ffffff', '#ed2939'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }
  const g = c.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, i % 2 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.05)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }); }
export function flag(parent, kind, x, y, z, ry = 0, w = 12, h = 7.5, pole = true) {
  const g = G(parent, x, 0, z); g.rotation.y = ry; const pm = mat(0xdcdce2, { metalness: .85, roughness: .25 });
  if (pole) { cyl(.22, .3, y + h / 2 + 1.5, pm, 12, g, 0, (y + h / 2 + 1.5) / 2, 0); sphere(.5, mat(0xd8b040, { metalness: .9, roughness: .2 }), g, 0, y + h / 2 + 1.8, 0, 12, 8); cyl(1.2, 1.4, .6, mat(0x9a9aa0), 14, g, 0, .3, 0); }
  const geo = new THREE.PlaneGeometry(w, h, 24, 10); geo.translate(w / 2 + .25, 0, 0); const base = geo.attributes.position.array.slice();
  const cl = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(kind), side: THREE.DoubleSide, roughness: .85 })); cl.position.y = y; cl.castShadow = true; g.add(cl);
  const f = { g, cl, update(T, amp = 1) { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const u = (base[i] - .25) / w, yy = base[i + 1]; const ph = base[i] * .55 - T * 5.2 + yy * .12;
      p[i] = base[i] - u * u * .6 * amp; p[i + 2] = (Math.sin(ph) * .9 + Math.sin(ph * 1.9 + 1.3) * .35) * u * amp; p[i + 1] = yy - u * u * .5 * amp + Math.sin(ph * .7) * .15 * u * amp; }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); } };
  f.update(0); FLAGS.push(f); return f; }

// ---------- contenedores de basura (7 colores, con rótulo y tapa) ----------
export const TONNEN = [['GELB', 0xf2c81a, 'VERPACKUNG'], ['BLAU', 0x2a5ad8, 'PAPIER'], ['BRAUN', 0x7a4a24, 'BIO'], ['SCHWARZ', 0x2a2a30, 'REST'], ['GRÜN', 0x2a9a4a, 'GRÜNGLAS'], ['WEISS', 0xf0f0ea, 'WEISSGLAS'], ['ROT', 0xc8202a, 'BATTERIEN']];
export function tonne(parent, i, x = 0, z = 0, ry = 0) { const [, col, lab] = TONNEN[i]; const g = G(parent, x, 0, z); g.rotation.y = ry; const m = mat(col, { roughness: .45 }), k = mat(0x1a1a1e, { roughness: .6 });
  box(2.4, 3.6, 2.4, m, .25, g, 0, 2.1, 0); for (let k2 = 0; k2 < 4; k2++) box(2.46, .12, 2.46, mat(col, { roughness: .4 }), .03, g, 0, 1 + k2 * .8, 0);
  const lid = G(g, 0, 3.9, -1.2); box(2.6, .35, 2.6, mat(col, { roughness: .35 }), .12, lid, 0, 0, 1.2); box(.8, .2, .3, k, .05, lid, 0, .05, 2.5); g.userData.lid = lid;
  for (const s of [-1, 1]) { const wh = cyl(.42, .42, .3, k, 12, g, s * .9, .42, -1.2); wh.rotation.z = PI / 2; }
  const l = signT(1.9, 1.1, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 10); c.fill(); txt(c, lab, w / 2, h / 2 + 2, Math.min(34, 260 / lab.length), '#1a1a1a'); }); l.position.set(0, 2.6, 1.23); g.add(l);
  return shade(g); }

// ---------- BMW (berlina azul metalizado: riñones, faros, llantas) ----------
export function bmw(parent, col = 0x1a3a7a) { const g = new THREE.Group(); parent.add(g); const b = new THREE.MeshPhysicalMaterial({ color: col, metalness: .6, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 }), k = mat(0x111114, { roughness: .4 }), ch = mat(0xd8dce4, { metalness: .95, roughness: .15 });
  box(5.2, 1.5, 11.6, b, .6, g, 0, 1.35, 0); box(4.6, .4, 3, b, .3, g, 0, 2.1, 3.6); const cab = box(4.4, 1.5, 5.2, glass(), .5, g, 0, 2.75, -.9); box(4.5, .22, 5, b, .1, g, 0, 3.5, -.9);
  for (const s of [-1, 1]) { box(.1, 1.2, 5, b, .04, g, s * 2.22, 2.75, -.9); }
  // riñones
  for (const s of [-1, 1]) { const kd = box(.85, .75, .12, ch, .3, g, s * .5, 1.55, 5.82); box(.7, .6, .14, k, .25, g, s * .5, 1.55, 5.84); for (let i = 0; i < 4; i++) box(.06, .58, .16, ch, .01, g, s * .5 - .24 + i * .16, 1.55, 5.86); }
  for (const s of [-1, 1]) { box(1.3, .4, .1, glowM(0xf4f8ff, 1.4), .15, g, s * 1.75, 1.75, 5.8); box(1.2, .35, .1, glowM(0xff2a2a, 1.2), .1, g, s * 1.8, 1.8, -5.82); }
  box(5.3, .35, .2, ch, .05, g, 0, .85, 5.85); box(5.3, .35, .2, k, .05, g, 0, .85, -5.85);
  const plate = signT(1.9, .45, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a3aa8'; c.fillRect(0, 0, 12, h); txt(c, 'M-AX 2025', w / 2 + 6, h / 2 + 1, 15, '#111'); }); plate.position.set(0, .9, 5.97); g.add(plate);
  const W_ = []; for (const [x, z] of [[-2.5, 3.8], [2.5, 3.8], [-2.5, -3.8], [2.5, -3.8]]) { const w = G(g, x, .95, z); const t = cyl(.95, .95, .7, k, 18, w, 0, 0, 0); t.rotation.z = PI / 2; const r = cyl(.62, .62, .72, ch, 10, w, 0, 0, 0); r.rotation.z = PI / 2; for (let i = 0; i < 5; i++) { const sp = box(.08, 1.05, .14, ch, .02, w, Math.sign(x) * .38, 0, 0); sp.rotation.x = i / 5 * PI; } W_.push(w); }
  g.userData.wheels = W_; g.userData.spin = a => W_.forEach(w => w.rotation.x = a);
  // pegatina de la Vignette (parabrisas)
  const vg = signT(.7, .5, (c, w, h) => { c.fillStyle = '#ff6ad8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = `700 16px ${FONT}`; c.textAlign = 'center'; c.fillText('VIGNETTE', w / 2, 15); c.font = `700 14px ${FONT}`; c.fillText('2025', w / 2, 32); }); vg.position.set(1.3, 3.05, 1.76); vg.rotation.x = -.62; vg.visible = false; g.add(vg); g.userData.vig = vg;
  return shade(g); }

// ---------- Schlagbaum (barrera roja y blanca con contrapeso y garita) ----------
export function schlagbaum(parent, x, z, ry = 0, len = 12) { const g = G(parent, x, 0, z); g.rotation.y = ry; const st = canvasTex(256, 16, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d8202a'; c.fillRect(i * 32, 0, 32, h); } });
  box(1.4, 3.4, 1.4, mat(0xd8202a, { roughness: .5 }), .15, g, 0, 1.7, 0); box(1.6, .3, 1.6, mat(0xf4f4f4), .05, g, 0, 3.45, 0);
  const arm = G(g, 0, 3.1, 0); const bar = new THREE.Mesh(new THREE.BoxGeometry(len, .55, .55), mat(0xffffff, { map: st, roughness: .4 })); bar.position.x = len / 2 + .6; bar.castShadow = true; arm.add(bar);
  box(1.6, 1.0, .8, mat(0x3a3a40), .1, arm, -1.2, 0, 0); sphere(.32, glowM(0xff2a2a, 2.2), arm, len + .3, .4, 0, 10, 8); g.userData.arm = arm; g.userData.set = a => { arm.rotation.z = a; };
  cyl(.25, .25, 2.4, mat(0x3a3a40), 8, g, len + .6, 1.2, 0); box(.8, .3, .8, mat(0x3a3a40), .05, g, len + .6, 2.45, 0);
  return shade(g); }

// ---------- muro de cristal ----------
function glassWall(parent, z0, z1, h = 30) { const g = G(parent); const post = mat(0x2a3a5a, { metalness: .7, roughness: .3 }), cap = mat(0xe8eef4, { metalness: .8, roughness: .2 });
  const ref = canvasTex(256, 512, (c, w, h_) => { const gr = c.createLinearGradient(0, 0, 0, h_); gr.addColorStop(0, 'rgba(220,240,255,.55)'); gr.addColorStop(1, 'rgba(160,200,230,.2)'); c.fillStyle = gr; c.fillRect(0, 0, w, h_);
    c.fillStyle = 'rgba(255,255,255,.55)'; c.save(); c.rotate(-.5); c.fillRect(-40, 160, 600, 22); c.fillRect(-40, 205, 600, 7); c.fillRect(-40, 420, 600, 14); c.restore(); });
  const gm = new THREE.MeshStandardMaterial({ color: 0xffffff, map: ref, transparent: true, opacity: .42, roughness: .05, metalness: .2, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.4 });
  const PANELS = [];
  for (let z = z0; z < z1; z += 10) { const zc = z + 5; if (zc > -7 && zc < 7) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(10, h - 1.6), gm); p.rotation.y = PI / 2; p.position.set(0, 1.6 + (h - 1.6) / 2, zc); p.renderOrder = 2; g.add(p); PANELS.push(p); }
  for (let z = z0; z <= z1; z += 10) { box(.9, h + .6, .9, post, .1, g, 0, (h + .6) / 2, z); box(1.3, .5, 1.3, cap, .1, g, 0, h + .7, z); }
  for (const s of [-1, 1]) box(1.2, 1.6, z1 - z0, mat(0xffffff, { map: rep(noiseTex('#b8b8b4', ['#a8a8a4', '#c4c4c0'], 900, 3, 1), (z1 - z0) / 8, 1), roughness: .9 }), .1, g, 0, .8, (z0 + z1) / 2).visible = s > 0;
  box(.6, .6, z1 - z0, post, .05, g, 0, h, (z0 + z1) / 2); box(.4, .4, z1 - z0, post, .05, g, 0, h * .5, (z0 + z1) / 2);
  // pinchos de alambre arriba
  const wire = mat(0x8a8a90, { metalness: .9, roughness: .3 }); for (let z = z0; z < z1; z += 2.5) { const s = box(.08, 1.4, .08, wire, 0, g, 0, h + 1.2, z); s.rotation.x = (z % 5 ? .4 : -.4); }
  return { g, PANELS, gm }; }

// ---------- Zollhaus (aduana sobre el muro) ----------
function zollhaus(parent, z) { const g = G(parent, 0, 0, z); const w = mat(0xf2f0ea, { roughness: .85 }), dk = mat(0x2a3a5a, { metalness: .5, roughness: .4 });
  box(18, 11, 14, w, .2, g, 0, 5.5, 0); box(19, 1, 15, dk, .1, g, 0, 11.4, 0); box(14, 2.6, 10, w, .2, g, 0, 13.2, 0); box(15, .6, 11, dk, .05, g, 0, 14.8, 0);
  const st = canvasTex(256, 32, (c, w_, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d8202a'; c.fillRect(i * 16, 0, 16, h); } }); box(18.2, .9, 14.2, mat(0xffffff, { map: st }), 0, g, 0, 9.6, 0);
  for (const sx of [-1, 1]) { const fz = 0; const door = box(.3, 6, 3.6, mat(0x3a4a6a, { roughness: .5 }), .1, g, sx * 9.1, 3, 3); for (const zz of [-3.4, 0]) { box(.25, 3.2, 3, glass(), .05, g, sx * 9.1, 5.6, zz - 1.2); box(.4, .3, 3.3, w, .05, g, sx * 9.2, 3.9, zz - 1.2); }
    const zs = signT(8, 2, (c, W_, H_) => { c.fillStyle = '#1a3a7a'; c.fillRect(0, 0, W_, H_); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.strokeRect(6, 6, W_ - 12, H_ - 12); txt(c, 'ZOLL · DOUANE', W_ / 2, H_ / 2 + 3, 54, '#ffffff'); }); zs.position.set(sx * 9.25, 8.2, 0); zs.rotation.y = sx * PI / 2; g.add(zs);
    for (let k = 0; k < 2; k++) { const lp = sphere(.35, glowM(0xffe8b0, 1.6), g, sx * 9.4, 6.6, -5 + k * 10, 10, 8); } }
  // antenas, cámaras y focos en el tejado
  for (const [x, zz] of [[-5, -3], [5, 3]]) { cyl(.1, .1, 4, mat(0x8a8a90, { metalness: .8 }), 6, g, x, 17, zz); }
  const CAMS = []; for (const [x, zz, ry] of [[-6.6, 5, -PI / 2], [6.6, 5, PI / 2], [-6.6, -5, -PI / 2], [6.6, -5, PI / 2]]) { const c = G(g, x, 14, zz); c.rotation.y = ry; box(.7, .7, 1.6, mat(0xf4f4f4, { roughness: .4 }), .2, c, 0, 0, .6); sphere(.22, glowM(0xff2020, 2), c, 0, .2, 1.45, 8, 6); CAMS.push(c); }
  return { g, CAMS }; }

// ---------- Imbiss de Currywurst ----------
function imbiss(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const wd = mat(0xf4f0e6, { roughness: .7 }), rd = mat(0xd8202a, { roughness: .5 });
  box(12, 7, 7, wd, .3, g, 0, 3.5, 0); box(12.6, .5, 8.6, rd, .1, g, 0, 7.3, .6); const aw = canvasTex(256, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d8202a'; c.fillRect(i * 16, 0, 16, h); } }); const a = box(12.4, .2, 3.4, mat(0xffffff, { map: aw }), 0, g, 0, 6.4, 4.6); a.rotation.x = .3;
  box(10.8, 2.8, .3, mat(0x2a2a30), .05, g, 0, 4.4, 3.52); box(12.4, .5, 1.8, mat(0xc8ccd4, { metalness: .8, roughness: .25 }), .05, g, 0, 3.0, 4.2);
  const s = signT(11, 1.8, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); txt(c, 'CURRYWURST · POMMES', w / 2, h / 2 + 3, 54, '#c8202a'); }); s.position.set(0, 8.6, 3.95); g.add(s);
  const menu = signT(3.4, 2.4, (c, w, h) => { c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, w, h); txt(c, 'CURRYWURST', w / 2, 30, 22, '#ffd23f'); txt(c, 'MIT POMMES', w / 2, 62, 20, '#ffffff'); txt(c, '4,50 €', w / 2, 96, 30, '#ff6a4a'); }); menu.position.set(-3.8, 4.4, 3.7); g.add(menu);
  for (const [xx, zz] of [[-3, 7.5], [3.5, 8]]) { cyl(.12, .12, 3.8, mat(0x8a8a90, { metalness: .8 }), 8, g, xx, 1.9, zz); cyl(1.1, 1.1, .12, mat(0xf4f4f4), 18, g, xx, 3.85, zz); }
  return shade(g); }

// ---------- Kaffeehaus (fachada con letrero dorado y terraza) ----------
function kaffeehaus(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const f = mat(0xf6e8c8, { roughness: .8 }), dk = mat(0x5a2a18, { roughness: .5 });
  box(26, 18, 16, f, .2, g, 0, 9, 0); box(27, 1, 17, mat(0xffffff), .1, g, 0, 18.2, 0); box(27, 1, 17, mat(0xffffff), .1, g, 0, 7.2, 0);
  for (let i = 0; i < 3; i++) { box(6, 5.6, .3, glass(), .05, g, -8.5 + i * 8.5, 3.4, 8.05); box(6.6, .4, .5, dk, .05, g, -8.5 + i * 8.5, 6.4, 8.1); }
  for (let i = 0; i < 4; i++) { box(3.2, 5, .3, glass(), .05, g, -9.6 + i * 6.4, 12.4, 8.05); box(3.8, .5, 1, mat(0xffffff), .05, g, -9.6 + i * 6.4, 9.6, 8.3); }
  const s = signT(16, 2.4, (c, w, h) => { c.fillStyle = '#3a1a0e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8c060'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'CAFÉ CENTRAL', w / 2, h / 2 + 4, 70, '#f0c860'); }); s.position.set(0, 8.4, 8.4); g.add(s);
  const aw = canvasTex(256, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f4ecd8' : '#7a1a1a'; c.fillRect(i * 16, 0, 16, h); } }); const a = box(26, .25, 4.4, mat(0xffffff, { map: aw }), 0, g, 0, 6.8, 10.3); a.rotation.x = .28;
  // tejado mansarda
  const r = new THREE.Mesh(new THREE.CylinderGeometry(9, 15, 5, 4, 1), mat(0x4a5a6a, { roughness: .6 })); r.rotation.y = PI / 4; r.scale.set(1.25, 1, .78); r.position.y = 21.2; g.add(r);
  return shade(g); }
// mesa de café con silla, taza y (opcional) Manner
export function cafeTisch(parent, x, z) { const g = G(parent, x, 0, z); const mb = mat(0xf4f4ee, { roughness: .2, metalness: .1 }), fe = mat(0x1a1a1e, { metalness: .6, roughness: .4 });
  cyl(1.7, 1.7, .16, mb, 24, g, 0, 3.2, 0); cyl(.14, .14, 3.1, fe, 8, g, 0, 1.6, 0); cyl(1, 1, .1, fe, 14, g, 0, .05, 0); return shade(g); }

// ---------- la ciudad ----------
export function grenzstadt(scene) { const g = G(scene); const R = RNG(11);
  plane(2600, 2600, PB.hierba, g, 0, -.05, 0);
  // lado alemán: plaza de baldosas grises, calle de asfalto con marcas y acera
  plane(34, 300, PB.pflaster, g, -17, .02, 0); plane(14, 300, PB.asfalto, g, -41, .03, 0); plane(10, 300, PB.acera, g, -53, .04, 0);
  const mk_ = mat(0xf4f4f4, { roughness: .6 }); for (let z = -145; z < 150; z += 9) box(.4, .02, 4.5, mk_, 0, g, -41, .06, z);
  // lado austriaco: plaza adoquinada
  plane(54, 300, PB.adoquin, g, 27, .02, 0);
  // carretera de la frontera (cruza el muro en z = 0) con el Schlagbaum
  plane(108, 14, PB.asfalto, g, 0, .035, 0); for (let x = -50; x < 54; x += 8) box(4, .02, .4, mk_, 0, g, x, .07, 0);
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) box(1.6, .03, 12, mk_, 0, g, s * (10 + k * 2.2), .07, 0);
  const W = glassWall(g, -260, 260);
  // portón de cristal (cerrado) en el cruce
  const gate = G(g); { const gm = W.gm; const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), gm); p.rotation.y = PI / 2; p.position.set(0, 5, 0); p.renderOrder = 2; gate.add(p); box(.6, .6, 14, mat(0x2a3a5a, { metalness: .7 }), .05, gate, 0, 10, 0); }
  const SB1 = schlagbaum(g, -4, 7.5, 0, 9), SB2 = schlagbaum(g, 4, -7.5, PI, 9);
  // garitas
  for (const s of [-1, 1]) { const gh = G(g, s * 9, 0, s * 12); box(4, 6.4, 4, mat(0xf4f4f4, { roughness: .7 }), .2, gh, 0, 3.2, 0); box(4.6, .5, 4.6, mat(s < 0 ? 0x141414 : 0xd8202a), .1, gh, 0, 6.6, 0); box(3.4, 2.2, .2, glass(), .05, gh, 0, 4.2, -s * 2.05); }
  const Z = zollhaus(g, -26);
  // carteles de prohibido en el muro
  const SIGNS = []; for (const [z, s] of [[-50, -1], [-50, 1], [22, -1], [22, 1], [60, -1], [60, 1], [110, -1], [110, 1], [-90, 1], [-90, -1]]) { const ws = warnSign('DURCHGANG VERBOTEN', 'STRENG VERBOTEN!'); ws.position.set(s * .5, 6.6, z); ws.rotation.y = s * PI / 2; g.add(ws); SIGNS.push(ws); }
  { const gs = signT(9, 2.6, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.fillRect(10, 10, w - 20, h - 20); txt(c, 'STAATSGRENZE', w / 2, h / 2 + 3, 62, '#ffd23f'); }); gs.position.set(-1, 12.5, 7.6); gs.rotation.y = -PI / 2; g.add(gs); const gs2 = gs.clone(); gs2.position.set(1, 12.5, -7.6); gs2.rotation.y = PI / 2; g.add(gs2); }
  // banderas grandes junto al muro
  const FDE = flag(g, 'DE', -12, 25, 20, 0, 13, 8), FAT = flag(g, 'AT', 12, 25, 20, PI, 13, 8);
  const FDE2 = flag(g, 'DE', -26, 21, -62, 0, 11, 7), FAT2 = flag(g, 'AT', 30, 21, -62, PI, 11, 7);
  // --- casas alemanas (x < 0): adosados de entramado mirando a +x
  const HD = []; let ci = 0; for (let z = 140; z > -150;) { const wid = 16 + (ci * 7) % 6; HD.push(townhouse(g, -68, z - wid / 2, wid, 2 + ci % 2, ci, PI / 2, { shop: ['BÄCKEREI', null, 'APOTHEKE', null, 'METZGEREI', null, 'BUCHHANDLUNG', null, null, 'SPARKASSE'][ci] || null })); z -= wid + .6; ci++; }
  for (let x = -110; x >= -260; x -= 22) for (let z = -160; z < 170; z += 26) { if (R() < .25) continue; townhouse(g, x + (R() - .5) * 6, z, 16, 2 + (R() * 3 | 0), ci++, PI / 2); }
  // --- casas austriacas (x > 0): alpinas pintadas mirando a -x
  const HA = []; for (let z = 140; z > -150;) { const wid = 16 + (ci * 5) % 5; HA.push(alpHaus(g, 70, z - wid / 2, wid, 2 + ci % 2, ci, -PI / 2, { shop: ['KONDITOREI', null, 'TRAFIK', null, 'GASTHAUS', null, 'BÄCKER', null, 'APOTHEKE'][ci % 9] || null })); z -= wid + .6; ci++; }
  for (let x = 110; x <= 220; x += 24) for (let z = -160; z < 170; z += 28) { if (R() < .3) continue; alpHaus(g, x + (R() - .5) * 6, z, 16, 2 + (R() * 2 | 0), ci++, -PI / 2); }
  kirche(g, 150, -190, -PI / 2); mountains(g, 300, 0, 900, 5);
  for (let k = 0; k < 18; k++) pine(g, 240 + R() * 120, -260 + k * 30, 1.4 + R(), 0x2a5a32);
  // fondo alemán: torres de oficinas lejanas y molinos de viento
  for (let k = 0; k < 6; k++) { const tw = box(24, 60 + R() * 60, 24, mat(0xffffff, { map: rep(canvasTex(64, 128, (c, w, h) => { c.fillStyle = '#8aa0b8'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8dcf0'; for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 10) c.fillRect(x, y, 6, 5); }), 2, 4), roughness: .3, metalness: .3 }), .2, g, -330 - k * 40, 0, -200 + k * 80); tw.position.y = tw.geometry.parameters.height / 2; }
  // Kaffeehaus y terraza (lado austriaco)
  kaffeehaus(g, 50, -42, -PI / 2); const TISCHE = []; for (const [x, z] of [[30, -54], [30, -42], [30, -30], [22, -48], [22, -36]]) TISCHE.push(cafeTisch(g, x, z));
  for (const [x, z] of [[26, -48], [26, -34]]) { cyl(.14, .14, 8, mat(0xdddddd), 6, g, x, 4, z); const um = new THREE.Mesh(new THREE.ConeGeometry(5, 1.8, 14), mat(0xf4ecd8, { roughness: .8 })); um.position.set(x, 8.6, z); g.add(um); const um2 = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, .5, 14, 1, true), mat(0x7a1a1a, { side: THREE.DoubleSide })); um2.position.set(x, 7.6, z); g.add(um2); }
  brunnen(g, 34, 40);
  // Imbiss, contenedores y BMW aparcado (lado alemán)
  imbiss(g, -26, -46, PI / 2);
  const TON = TONNEN.map((_, i) => tonne(g, i, -24, 26 + i * 3.1, PI / 2));
  // farolas, árboles, bancos
  for (const z of [-110, -70, -30, 30, 70, 110]) { laterne(g, -30, z); laterne(g, 22, z); }
  for (const z of [-130, -90, 50, 90, 130]) { tree(g, -50, z, 1.1); tree(g, 58, z + 10, 1.0); }
  for (const z of [-80, 80]) { bench(g, -20, z, PI / 2); bench(g, 18, z, -PI / 2); }
  // pantallas gigantes en fachadas (se dibujan desde main: SCR[k].draw)
  return { g: shade(g), W, Z, SB1, SB2, FDE, FAT, FDE2, FAT2, HD, HA, TON, TISCHE, SIGNS, gate }; }

// ---------- AUTOBAHN ----------
export function autobahn(scene, X) { const g = G(scene, X); const R = RNG(5);
  plane(1600, 1600, PB.hierba, g, 0, -.05, 0); plane(46, 1600, PB.autobahn, g, 0, .02, 0); plane(4, 1600, mat(0x5a8a3a), g, 0, .04, 0);
  const mk_ = mat(0xf4f4f4, { roughness: .6 }); for (const s of [-1, 1]) { box(.5, .02, 1600, mk_, 0, g, s * 2.6, .06, 0); box(.5, .02, 1600, mk_, 0, g, s * 22, .06, 0); for (const l of [9, 15.5]) for (let z = -800; z < 800; z += 18) box(.4, .02, 7, mk_, 0, g, s * l, .06, z); }
  const rail = mat(0xc8ccd4, { metalness: .85, roughness: .3 }); for (const s of [-1, 1]) for (const xx of [2.2, 23.5]) { box(.3, .7, 1600, rail, .05, g, s * xx, 1.6, 0); for (let z = -800; z < 800; z += 8) box(.3, 1.8, .3, rail, 0, g, s * xx, .9, z); }
  // pórtico con señal azul y señal de fin de límite
  const por = G(g, 0, 0, -120); for (const s of [-1, 1]) box(.8, 16, .8, rail, .05, por, s * 25, 8, 0); box(51, 1, 1, rail, .05, por, 0, 15.6, 0);
  const bs = signT(20, 7, (c, w, h) => { c.fillStyle = '#1a4ab8'; c.beginPath(); c.roundRect(0, 0, w, h, 24); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.beginPath(); c.roundRect(10, 10, w - 20, h - 20, 18); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(40, 50, 150, 90, 12); c.fill(); txt(c, 'A 7', 115, 97, 60, '#1a4ab8'); txt(c, 'HAMBURG', 600, 95, 90, '#ffffff'); txt(c, 'KASSEL  ·  ULM', 600, 235, 70, '#ffffff'); }); bs.position.set(-11, 12, .6); por.add(bs);
  const nl = signT(6, 6, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.stroke(); c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 14, 0, 7); c.clip(); c.translate(w / 2, h / 2); c.rotate(-.8); for (let i = -5; i <= 5; i++) { c.fillStyle = '#1a1a1a'; c.fillRect(i * 18 - 3, -h, 6, h * 2); } c.restore(); });
  nl.position.set(13, 11.6, .6); por.add(nl); const lim = G(g, 28, 0, -40); cyl(.25, .25, 12, rail, 8, lim, 0, 6, 0); const nl2 = nl.clone(); nl2.scale.setScalar(.8); nl2.position.set(0, 12, .3); lim.add(nl2);
  const as = signT(6, 3, (c, w, h) => { c.fillStyle = '#1a4ab8'; c.fillRect(0, 0, w, h); txt(c, 'AUTOBAHN', w / 2, h / 2 + 3, 52, '#ffffff'); }); as.position.set(0, 8.6, .3); lim.add(as);
  for (let k = 0; k < 70; k++) { const s = R() < .5 ? -1 : 1; pine(g, s * (40 + R() * 160), -800 + k * 23, 1.2 + R() * .8, [0x2a5a32, 0x3a6a3a, 0x2a4a2a][k % 3]); }
  for (let k = 0; k < 6; k++) { const w = G(g, -260 + k * 100, 0, -500 - (k % 2) * 160); cyl(1.2, 2, 70, mat(0xf4f4f4), 12, w, 0, 35, 0); const hub = G(w, 0, 70, 2); for (let b = 0; b < 3; b++) { const bl = box(2.4, 30, .6, mat(0xf4f4f4), .3, hub, 0, 15, 0); bl.geometry.translate(0, 0, 0); const p = G(hub); p.rotation.z = b * 2.094; p.add(bl); } w.userData.hub = hub; w.name = 'wind'; }
  mountains(g, 0, -700, 900, 8);
  return { g: shade(g) }; }

// ---------- ESTADIO (Córdoba 1978): campo, porterías, gradas llenas (instanciadas), marcador gigante ----------
export function stadion(scene, X) { const g = G(scene, X); const R = RNG(8);
  plane(900, 900, PB.hierba, g, 0, -.06, 0);
  const pt = canvasTex(256, 512, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#3a9a3a' : '#46aa44'; c.fillRect(0, i * h / 12, w, h / 12); } c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.strokeRect(10, 10, w - 20, h - 20); c.beginPath(); c.moveTo(10, h / 2); c.lineTo(w - 10, h / 2); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 40, 0, 7); c.stroke(); c.strokeRect(w / 2 - 70, 10, 140, 70); c.strokeRect(w / 2 - 70, h - 80, 140, 70); });
  plane(120, 200, mat(0xffffff, { map: pt, roughness: .9 }), g, 0, .02, 0);
  const goal = z => { const p = G(g, 0, 0, z); const w = mat(0xffffff, { roughness: .4 }); for (const s of [-1, 1]) cyl(.35, .35, 8, w, 10, p, s * 12, 4, 0); const cb = cyl(.35, .35, 24.6, w, 10, p, 0, 8, 0); cb.rotation.z = PI / 2;
    const net = new THREE.Mesh(new THREE.BoxGeometry(24, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: .5 })); net.position.set(0, 4, -Math.sign(z) * -3); net.position.z = Math.sign(z) * 3; p.add(net); return p; };
  const G1 = goal(-100), G2 = goal(100);
  // gradas con público instanciado
  const st = mat(0x8a8a90, { roughness: .9 }); const seatGeo = new THREE.BoxGeometry(1.6, 2.4, 1.2); const n = 2400; const IM = new THREE.InstancedMesh(seatGeo, new THREE.MeshStandardMaterial({ roughness: .8 }), n); const o = new THREE.Object3D(); const col = new THREE.Color(); let i = 0;
  for (const s of [-1, 1]) { for (let r = 0; r < 14; r++) { box(4, 2, 220, st, 0, g, s * (72 + r * 4), 1 + r * 2, 0); } }
  for (const s of [-1, 1]) for (let r = 0; r < 14 && i < n; r++) for (let z = -100; z < 100 && i < n; z += 2.4) { o.position.set(s * (72 + r * 4), 3.2 + r * 2, z + (r % 2) * 1.2); o.rotation.y = -s * PI / 2; o.updateMatrix(); IM.setMatrixAt(i, o.matrix); col.setHSL(R(), .5 + R() * .3, .35 + R() * .3); if (R() < .25) col.set(R() < .5 ? 0xed2939 : 0xffffff); IM.setColorAt(i, col); i++; }
  IM.count = i; g.add(IM);
  // marcador gigante (pantalla dinámica en main)
  const mb = G(g, 0, 0, -130); for (const s of [-1, 1]) box(1.6, 30, 1.6, mat(0x2a2a30, { metalness: .6 }), .1, mb, s * 22, 15, 0); box(48, 18, 2, mat(0x1a1a1e), .2, mb, 0, 30, 0);
  // focos de estadio
  for (const [x, z] of [[-90, -110], [90, -110], [-90, 110], [90, 110]]) { const t = G(g, x, 0, z); box(2, 60, 2, mat(0x8a8a90, { metalness: .8 }), .1, t, 0, 30, 0); box(10, 6, 1.5, glowM(0xfff4d8, 1.2), .2, t, 0, 62, 0); t.lookAt(0, 0, 0); }
  return { g: shade(g), G1, G2, MB: mb }; }

// ---------- ZOLLRAUM: sala secreta de vigilancia (oscura, azul, muro de monitores, mapa gigante, puertas blindadas, altavoces) ----------
export function zollraum(scene, X) { const g = G(scene, X); const W_ = 56, D = 44, Hh = 22;
  const wall = mat(0x16223a, { roughness: .7, metalness: .2 }); const fl = PB.suelo.clone(); fl.color.setRGB(.28, .34, .48);
  plane(W_, D, fl, g, 0, 0, 0); const ceil = plane(W_, D, mat(0x0e1626, { roughness: .9 }), g, 0, Hh, 0); ceil.rotation.x = PI / 2;
  box(W_, Hh, 1, wall, 0, g, 0, Hh / 2, -D / 2); box(1, Hh, D, wall, 0, g, -W_ / 2, Hh / 2, 0); box(1, Hh, D, wall, 0, g, W_ / 2, Hh / 2, 0); box(W_, Hh, 1, wall, 0, g, 0, Hh / 2, D / 2 + .5);
  // paneles y nervios en paredes
  for (let x = -W_ / 2 + 4; x < W_ / 2; x += 8) box(.6, Hh, .6, mat(0x223456, { metalness: .5, roughness: .4 }), .05, g, x, Hh / 2, -D / 2 + .6);
  // tiras de luz en el techo
  const LIGHTS = []; for (const z of [-12, 0, 12]) { const l = box(30, .3, 1.2, glowM(0xcfe6ff, 1.4), .1, g, 0, Hh - .3, z); LIGHTS.push(l); }
  // muro de monitores (4 filas × 7) a la izquierda y derecha + mapa gigante al fondo
  const MON = []; const frame = mat(0x0a0e18, { metalness: .5, roughness: .4 });
  for (const s of [-1, 1]) for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const m = G(g, s * (W_ / 2 - 1.2), 3.4 + r * 4.4, -14 + c * 6.4); m.rotation.y = -s * PI / 2; box(6, 4.2, .5, frame, .1, m, 0, 0, -.2); MON.push(m); }
  const MAP = G(g, 0, 12, -D / 2 + 1.2); box(40, 18, .6, frame, .2, MAP, 0, 0, -.3);
  // mesa de control
  const desk = G(g, 0, 0, -8); box(30, 3.4, 5, mat(0x2a3448, { metalness: .4, roughness: .4 }), .3, desk, 0, 1.7, 0); box(30, .3, 5.4, mat(0x10141e), .05, desk, 0, 3.5, 0);
  for (let k = 0; k < 6; k++) { const kb = box(3, .2, 1.2, mat(0x1a1a22), .05, desk, -12 + k * 4.8, 3.7, 1); for (let b = 0; b < 3; b++) sphere(.2, glowM([0x3aff6a, 0xff3a3a, 0xffd23a][b], 2), desk, -12.8 + k * 4.8 + b * .8, 3.75, -1.2, 8, 6); }
  const CHAIR = G(g, 4, 0, -3); cyl(.2, .2, 2.2, mat(0x2a2a30, { metalness: .6 }), 8, CHAIR, 0, 1.1, 0); box(2.4, .5, 2.4, mat(0x1a1a1e, { roughness: .6 }), .2, CHAIR, 0, 2.4, 0); box(2.4, 3, .4, mat(0x1a1a1e, { roughness: .6 }), .2, CHAIR, 0, 4, -1.1);
  // puertas blindadas (2) con luz de estado y pestillos
  const DOORS = []; for (const x of [-16, 16]) { const d = G(g, x, 0, D / 2); box(10, 14, 1.6, mat(0x3a4458, { metalness: .7, roughness: .3 }), .1, d, 0, 7, -.2); const leaf = G(d); box(8.4, 12.6, 1, mat(0x8a94a8, { metalness: .85, roughness: .25 }), .1, leaf, 0, 6.3, -.4);
    for (let k = 0; k < 5; k++) box(7.6, .2, .3, mat(0x5a6478, { metalness: .9 }), .02, leaf, 0, 1.6 + k * 2.4, -.95); const wh = new THREE.Mesh(new THREE.TorusGeometry(1.2, .2, 8, 24), mat(0xc8ccd4, { metalness: .95, roughness: .2 })); wh.position.set(0, 6.5, -1.05); leaf.add(wh);
    const bolts = []; for (let k = 0; k < 3; k++) { const b = box(1.6, .5, .5, mat(0xd8dce4, { metalness: .95, roughness: .15 }), .1, d, 5.2, 3 + k * 4, -.6); bolts.push(b); }
    const led = sphere(.4, glowM(0x3aff6a, 2.4), d, 0, 14.6, -1.1, 10, 8); DOORS.push({ d, leaf, bolts, led, wh }); }
  // altavoces en el techo con luz roja
  const SPK = []; for (const [x, z] of [[-14, -4], [14, -4], [0, 10]]) { const s = G(g, x, Hh - 1.4, z); cyl(1.4, 1.1, 1.4, mat(0x2a2a30, { metalness: .5, roughness: .4 }), 18, s, 0, 0, 0); const grill = cyl(1.2, 1.2, .1, mat(0x0a0a0e), 18, s, 0, -.72, 0); for (let k = 0; k < 4; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.3 + k * .25, .04, 6, 24), mat(0x5a5a60, { metalness: .8 })); r.rotation.x = PI / 2; r.position.y = -.8; s.add(r); }
    const L = sphere(.35, glowM(0xff2020, 3), s, 1.5, -.2, 0, 10, 8); SPK.push({ s, L }); }
  // balizas de alarma
  const BEACON = []; for (const [x, z] of [[-W_ / 2 + 1.5, -18], [W_ / 2 - 1.5, -18], [-W_ / 2 + 1.5, 16], [W_ / 2 - 1.5, 16]]) { const b = G(g, x, Hh - 2.4, z); cyl(.7, .7, .6, mat(0x2a2a30), 12, b, 0, -.6, 0); const dome = sphere(.8, new THREE.MeshStandardMaterial({ color: 0xff1a1a, emissive: 0xff1a1a, emissiveIntensity: 0, roughness: .2, transparent: true, opacity: .9 }), b, 0, 0, 0, 14, 10); BEACON.push(dome); }
  const RED = new THREE.PointLight(0xff2020, 0, 90, 1.4); RED.position.set(0, Hh - 4, 4); g.add(RED);
  const BLUE = new THREE.PointLight(0x4a8aff, 30, 80, 1.6); BLUE.position.set(0, 10, -12); g.add(BLUE);
  // cables por el suelo
  for (let k = 0; k < 6; k++) { const c = cyl(.18, .18, 30, mat(0x0a0a0e), 6, g, -10 + k * 4, .18, 4); c.rotation.x = PI / 2; }
  return { g: shade(g), MON, MAP, DOORS, SPK, BEACON, RED, BLUE, LIGHTS, CHAIR, W: W_, D, H: Hh }; }

// ---------- oficina de la aduana (archivadores, mostrador con sellos, estantería que se abre y deja ver la luz azul) ----------
export function zollbuero(scene, X) { const g = G(scene, X); const W_ = 40, D = 30, Hh = 18;
  const wall = mat(0xe8e4d4, { roughness: .9 }); plane(W_, D, PB.parquet, g, 0, 0, 0); const ceil = plane(W_, D, mat(0xf4f4f0), g, 0, Hh, 0); ceil.rotation.x = PI / 2;
  box(W_, Hh, 1, wall, 0, g, 0, Hh / 2, -D / 2); box(1, Hh, D, wall, 0, g, -W_ / 2, Hh / 2, 0); box(1, Hh, D, wall, 0, g, W_ / 2, Hh / 2, 0); box(W_, 2.4, 1.1, mat(0x5a6a5a, { roughness: .8 }), 0, g, 0, 1.2, -D / 2 + .1);
  // mostrador
  box(18, 4, 3, mat(0x6a4a2a, { roughness: .6 }), .2, g, -4, 2, 2); box(18.6, .4, 3.6, mat(0x3a2414), .05, g, -4, 4.2, 2);
  for (let k = 0; k < 3; k++) { cyl(.3, .4, .6, mat(0x1a1a1e), 10, g, -9 + k * 2, 4.7, 2); }
  const st = signT(10, 2, (c, w, h) => { c.fillStyle = '#1a3a7a'; c.fillRect(0, 0, w, h); txt(c, 'ZOLLAMT', w / 2, h / 2 + 3, 64, '#ffffff'); }); st.position.set(-4, 13, -D / 2 + .6); g.add(st);
  // archivadores
  for (let k = 0; k < 4; k++) { const f = G(g, -18, 0, -10 + k * 4.4); box(3, 8, 4, mat(0x8a929a, { metalness: .6, roughness: .4 }), .1, f, 0, 4, 0); for (let d = 0; d < 4; d++) { box(.2, 1.6, 3.4, mat(0x6a727a, { metalness: .6 }), .05, f, 1.55, 1.2 + d * 2, 0); box(.3, .25, 1, mat(0xd8dce4, { metalness: .9 }), .02, f, 1.7, 1.6 + d * 2, 0); } }
  // estantería secreta (se desliza a la derecha): detrás, pasillo con luz azul
  const SH = G(g, 10, 0, -D / 2 + 1.4); const wd = mat(0x6a4224, { roughness: .7 }); box(10, 15, 2, wd, .1, SH, 0, 7.5, 0); for (let k = 0; k < 5; k++) { box(9.4, .4, 2.2, mat(0x5a3418), .02, SH, 0, 1 + k * 3.2, .1); for (let b = 0; b < 12; b++) { const bb = box(.6, 2.2 - (b % 3) * .3, 1.6, mat([0x8a2a2a, 0x2a4a8a, 0x2a6a3a, 0xc8a040, 0x5a3a6a][(b + k) % 5], { roughness: .7 }), .05, SH, -4.2 + b * .72, 2.3 + k * 3.2 - (b % 3) * .15, .3); } }
  const hole = G(g, 10, 0, -D / 2 - .1); box(8.6, 14, .4, glowM(0x3a7aff, 1.8), 0, hole, 0, 7, -.4); const BL = new THREE.PointLight(0x4a8aff, 0, 50, 1.4); BL.position.set(10, 7, -D / 2 + 3); g.add(BL);
  // lámpara, póster de la frontera, reloj
  const po = signT(6, 4, (c, w, h) => { c.fillStyle = '#f4f0e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.fillRect(20, 30, 120, 20); c.fillStyle = '#dd1c1c'; c.fillRect(20, 50, 120, 20); c.fillStyle = '#ffce00'; c.fillRect(20, 70, 120, 20); c.fillStyle = '#ed2939'; c.fillRect(150, 30, 120, 20); c.fillStyle = '#ffffff'; c.fillRect(150, 50, 120, 20); c.fillStyle = '#ed2939'; c.fillRect(150, 70, 120, 20); txt(c, 'GRENZE', w / 2, 140, 40, '#1a1a1a'); txt(c, 'BITTE HALTEN', w / 2, 172, 22, '#c8202a'); });
  po.position.set(-12, 9, -D / 2 + .6); g.add(po);
  return { g: shade(g), SH, BL, hole }; }

// ---------- Kinderzimmer (dormitorio de Max): cama, escritorio, póster de fútbol, ventana, cuna (de bebé) ----------
export function kinderzimmer(scene, X) { const g = G(scene, X); const W_ = 30, D = 24, Hh = 16;
  const wp = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#cfe4f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#b8d4ec'; for (let i = 0; i < 8; i++) c.fillRect(i * 16, 0, 6, h); }); const wall = mat(0xffffff, { map: rep(wp, 6, 2), roughness: .9 });
  plane(W_, D, PB.parquet, g, 0, 0, 0); const ceil = plane(W_, D, mat(0xf8f8f4), g, 0, Hh, 0); ceil.rotation.x = PI / 2;
  box(W_, Hh, 1, wall, 0, g, 0, Hh / 2, -D / 2); box(1, Hh, D, wall, 0, g, -W_ / 2, Hh / 2, 0); box(1, Hh, D, wall, 0, g, W_ / 2, Hh / 2, 0);
  // ventana con cielo (cambia día/noche desde main: WIN.material)
  const WIN = box(8, 6, .2, new THREE.MeshBasicMaterial({ color: 0x9ad0ff }), 0, g, 6, 9, -D / 2 + .6); for (const [w, h, x, y] of [[8.6, .5, 6, 12.2], [8.6, .5, 6, 5.8], [.5, 6.6, 1.8, 9], [.5, 6.6, 10.2, 9], [.3, 6, 6, 9]]) box(w, h, .4, mat(0xffffff), .05, g, x, y, -D / 2 + .8);
  // cama
  const BED = G(g, -8, 0, -4); box(7, 2.2, 12, mat(0x6a4a2a, { roughness: .6 }), .2, BED, 0, 1.1, 0); box(6.6, 1, 11.4, mat(0xf4f4f4, { roughness: .9 }), .3, BED, 0, 2.6, 0); const BL = box(6.8, .7, 8, mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ed2939'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.fillRect(0, 22, w, 20); }), 2, 2), roughness: .9 }), .3, BED, 0, 3.2, 1.6); box(4.4, 1, 2.4, mat(0xffffff), .4, BED, 0, 3.4, -4.2); box(7, 5, .6, mat(0x6a4a2a), .2, BED, 0, 2.5, -6);
  // escritorio con lámpara y balón
  box(8, .4, 4, mat(0xf4f0e8), .1, g, 8, 4, -8); for (const s of [-1, 1]) box(.4, 4, 3.6, mat(0xf4f0e8), .05, g, 8 + s * 3.6, 2, -8);
  const pos = signT(5, 6.6, (c, w, h) => { c.fillStyle = '#1a6a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.strokeRect(16, 16, w - 32, h - 32); c.beginPath(); c.arc(w / 2, h / 2, 40, 0, 7); c.stroke(); txt(c, 'FUSSBALL', w / 2, h - 40, 34, '#ffd23f'); }); pos.position.set(-8, 10, -D / 2 + .6); g.add(pos);
  // cuna (bebé) — visible solo en el plano de la infancia
  const CRIB = G(g, 6, 0, 0); { const wd = mat(0xf4efe4, { roughness: .6 }); box(6, .4, 4, wd, .1, CRIB, 0, 2.6, 0); for (const s of [-1, 1]) { box(6, .3, .3, wd, .05, CRIB, 0, 5.4, s * 2); box(.3, .3, 4, wd, .05, CRIB, s * 3, 5.4, 0); for (let k = 0; k < 9; k++) box(.18, 2.8, .18, wd, 0, CRIB, -2.6 + k * .65, 4, s * 2); for (const t of [-1, 1]) box(.4, 5.6, .4, wd, .05, CRIB, s * 3, 2.8, t * 2); }
    box(5.6, .6, 3.6, mat(0xf8f0f8), .2, CRIB, 0, 3, 0); const fl = flagTex('AT'); const blk = box(4, .4, 2.6, mat(0xffffff, { map: fl, roughness: .9 }), .2, CRIB, .4, 3.4, 0); }
  return { g: shade(g), WIN, BED, BL, CRIB }; }
