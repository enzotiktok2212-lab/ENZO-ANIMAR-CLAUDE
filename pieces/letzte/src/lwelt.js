// LETZTE — mundo propio: «In dieser Welt bist du die letzte Frau.»
// Sets (cada uno en su X): STADT (x = 0, calle alemana con tranvía, farolas con Flugblätter, patrullas, parada), HOF (patio trasero y vías),
// ZENTRUM (edificio con focos), GLOBUS (la Tierra en el espacio), WALD (bosque con la Jagdhütte de noche, luna), y los interiores:
// Zimmer (dormitorio), Bad (lavabo y espejo), Bahn (interior del tranvía), Hütte (cabaña: Kamin, Dosen, Radio, cama), Studio (radio).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V, lerp, clamp } from './engine.js';
import { FONT } from './sets.js';
import { giebelHaus, laterne, schild, bake, rock, PAVE, BRICK, BRICK2, WOOD, GRASS, ROCKT } from './ebwelt.js';
import { pine } from './nsets.js';
import { screen } from './props.js';

const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6, o = {}) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5, ...o });
const keep = o => { o.userData.keep = true; return o; };
const ground = (p, w, d, m, x = 0, y = 0, z = 0) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = -PI / 2; me.position.set(x, y, z); me.receiveShadow = true; me.userData.noOutline = true; p.add(me); return me; };
const rep = (t, a, b) => { const c = t.clone(); c.repeat.set(a, b); c.needsUpdate = true; return c; };
// asfalto con grietas y manchas
export const ASPH = (() => { const t = canvasTex(512, 512, (c, w, h) => { const r = RNG(23); c.fillStyle = '#3a3a3e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = 40 + r() * 50; c.fillStyle = `rgb(${v},${v},${v + 4})`; c.fillRect(r() * w, r() * h, 2, 2); }
  c.strokeStyle = 'rgba(20,20,22,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 14; i++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
  for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(10,10,12,.25)'; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 40, 10 + r() * 20, r() * 3, 0, 7); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; })();
// adoquín de acera gris
const GEHWEG = (() => { const t = canvasTex(512, 512, (c, w, h) => { const r = RNG(29); c.fillStyle = '#6a6a6a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { const v = 140 + r() * 40; c.fillStyle = `rgb(${v},${v},${v - 4})`; c.fillRect(x + 2, y + 2, 60, 60); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; })();
// cartel «GESUCHT» (Flugblatt): silueta de mujer con interrogante, BELOHNUNG
export function flugTex() { return canvasTex(256, 360, (c, w, h) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, 60); c.fillStyle = '#fff'; c.font = `700 42px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GESUCHT', w / 2, 32);
  c.fillStyle = '#2a2a32'; c.beginPath(); c.arc(w / 2, 130, 44, 0, 7); c.fill(); c.beginPath(); c.moveTo(w / 2 - 70, 250); c.quadraticCurveTo(w / 2, 150, w / 2 + 70, 250); c.fill(); c.fillRect(w / 2 - 50, 120, 20, 90); c.fillRect(w / 2 + 30, 120, 20, 90);
  c.fillStyle = '#ffd23f'; c.font = `700 70px ${FONT}`; c.fillText('?', w / 2, 130); c.fillStyle = '#1a1a22'; c.font = `700 34px ${FONT}`; c.fillText('BELOHNUNG', w / 2, 290); c.font = `700 22px ${FONT}`; c.fillText('FÜR JEDEN HINWEIS', w / 2, 326); }); }
const FLUG = flugTex();
// farola moderna con Flugblatt pegado
function lampe(p, x, z, ry = 0, flyer = true) { const g = G(p, x, 0, z); g.rotation.y = ry; const k = mat(0x2a2e34, { metalness: .6, roughness: .35 });
  cyl(.22, .3, 14, k, 10, g, 0, 7, 0); const arm = box(4, .25, .3, k, .05, g, 1.8, 13.8, 0); const hd = box(2.4, .4, 1, k, .1, g, 3.6, 13.6, 0);
  const lm = box(2, .12, .8, new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0xffe0a0, emissiveIntensity: .2 }), 0, g, 3.6, 13.38, 0); g.userData.lamp = lm;
  if (flyer) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.5), new THREE.MeshStandardMaterial({ map: FLUG, roughness: .8, side: THREE.DoubleSide })); f.position.set(0, 5.6, .34); f.rotation.z = (RNG(x * 3 + z)() - .5) * .12; g.add(f);
    const f2 = f.clone(); f2.position.z = -.34; f2.rotation.y = PI; g.add(f2); }
  return g; }
// tranvía (exterior) largo, amarillo-crema; ventanas iluminadas por dentro
export function strassenbahn(parent) { const g = G(parent); const body = mat(0xf2d23a, { roughness: .35, metalness: .15 }), crema = mat(0xf4f0e4, { roughness: .4 }), dk = mat(0x1a1e26, { roughness: .1, metalness: .5 }), win = glowM(0xffe6b0, .9);
  for (let k = 0; k < 3; k++) { const s = G(g, 0, 0, -k * 15); box(4.6, 5.2, 14.4, body, .5, s, 0, 3.6, 0); box(4.64, 1.2, 14.44, crema, .1, s, 0, 1.6, 0); box(4.7, .5, 14.5, mat(0x2a2a30), .1, s, 0, 6.2, 0);
    for (let j = 0; j < 4; j++) for (const sx of [-1, 1]) box(.1, 2.2, 2.6, win, .05, s, sx * 2.32, 4.2, -5.4 + j * 3.6); }
  box(4.2, 2.4, .2, dk, .4, g, 0, 4.3, 7.25); const nr = textPlane(2.6, .8, 256, 80, (c, w, h) => { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb030'; c.font = `700 56px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7  ZENTRUM', w / 2, h / 2 + 2); }, 1.6); nr.position.set(0, 5.8, 7.25); g.add(nr);
  for (const s of [-1, 1]) { const l = sphere(.3, glowM(0xfff8e0, 4, { toneMapped: false }), g, s * 1.5, 2.2, 7.25, 10, 8); }
  const pan = G(g, 0, 6.4, -15); box(.15, 2.5, .15, mat(0x2a2a30), 0, pan, 0, 1.2, 0); const b = box(3, .12, .12, mat(0x2a2a30), 0, pan, 0, 2.5, 0); b.rotation.z = .2;
  return shade(g); }
// la calle (x = 0): asfalto a lo largo de x, z ∈ [-12, 12]; raíles en z = ±3; aceras z ∈ ±[12, 20]; fachadas en z = -20 (miran a +z) y z = +20 (miran a -z)
export function stadt(scene) { const g = G(scene); const r = RNG(91);
  ground(g, 1600, 24, new THREE.MeshStandardMaterial({ map: rep(ASPH, 120, 2), roughness: .82, envMapIntensity: .8 }), 0, 0, 0);
  for (const s of [-1, 1]) { ground(g, 1600, 8, new THREE.MeshStandardMaterial({ map: rep(GEHWEG, 200, 1), roughness: .85 }), 0, .3, s * 16); box(1600, .3, .6, mat(0x9a9a96, { roughness: .8 }), 0, g, 0, .15, s * 12); }
  ground(g, 3000, 3000, new THREE.MeshStandardMaterial({ map: rep(PAVE, 300, 300), color: 0x9a9690, roughness: .9 }), 0, -.05, 0);
  // raíles
  const rail = mat(0xb8bcc4, { metalness: .9, roughness: .25 }); for (const z of [-3, 3]) for (const d of [-.75, .75]) box(1600, .14, .22, rail, 0, g, 0, .07, z + d);
  // catenaria
  for (let x = -400; x <= 400; x += 40) { for (const s of [-1, 1]) cyl(.18, .2, 13, mat(0x3a3e44, { metalness: .5 }), 8, g, x, 6.5, s * 12.6); box(.12, .12, 25, mat(0x3a3e44), 0, g, x, 12.6, 0); }
  for (const z of [-3, 3]) box(800, .05, .05, mat(0x222222), 0, g, 0, 12.2, z);
  // casas: fachada alemana de entramado/Altbau
  const pl = [0xf4e8c8, 0xe8d0b0, 0xd8e4ec, 0xf0d8c8, 0xe0e8d0, 0xf4f0e4, 0xe8c8a8, 0xd0d8e8];
  const shops = { 4: 'BÄCKEREI', 8: 'APOTHEKE', 11: 'KIOSK', 15: 'CAFÉ', 19: 'BLUMEN', 23: 'FRISEUR' };
  for (let k = 0; k < 28; k++) { const x = -330 + k * 24 + (r() - .5) * 3, w = 19 + r() * 4;
    giebelHaus(g, x, -28, { w, d: 16, fl: 3 + (r() < .4), seed: k, shop: shops[k], plaster: k % 3 ? pl[k % pl.length] : null, tile2: k % 2 === 0, step: k % 4 === 1, rose: k % 5 === 2, lit: true });
    giebelHaus(g, x + 11, 28, { w, d: 16, fl: 3 + (r() < .4), seed: k + 50, ry: PI, shop: shops[(k + 6) % 28], plaster: k % 3 !== 1 ? pl[(k + 3) % pl.length] : null, tile2: k % 2 === 1, step: k % 4 === 3, lit: true }); }
  // fondo: tejados y torre de iglesia
  for (let k = 0; k < 24; k++) giebelHaus(g, -320 + k * 28, -70, { w: 24, d: 16, fl: 4, seed: k + 100, plaster: pl[k % pl.length], tile2: k % 2 === 0, lit: true });
  { const ch = G(g, 40, 0, -130); const bm = new THREE.MeshStandardMaterial({ map: BRICK, roughness: .9 }); box(14, 70, 14, bm, .1, ch, 0, 35, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(11, 36, 4), mat(0x3a6a5a, { roughness: .5, metalness: .3 })); sp.rotation.y = PI / 4; sp.position.y = 88; ch.add(sp);
    const cl = textPlane(7, 7, 128, 128, (c, w, h) => { c.fillStyle = '#f4f0e4'; c.beginPath(); c.arc(w / 2, h / 2, 60, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, 22); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 34, h / 2); c.stroke(); }); cl.position.set(0, 58, 7.1); ch.add(cl); }
  // farolas con Flugblätter, papeleras, bancos, árboles en alcorques, bicis
  const LAMPS = []; for (let x = -300; x <= 300; x += 26) { LAMPS.push(keep(lampe(g, x, -13.6, 0))); LAMPS.push(keep(lampe(g, x + 13, 13.6, PI))); }
  for (let x = -290; x <= 290; x += 52) { for (const s of [-1, 1]) { const t = G(g, x + s * 6, 0, s * 18.5); cyl(.4, .55, 6, mat(0x5a4030), 6, t, 0, 3, 0); for (let j = 0; j < 5; j++) sphere(2.2 + r() * 1.2, mat([0x3a6a2a, 0x4a7a32, 0x2e5a26][j % 3], { roughness: .9 }), t, (r() - .5) * 3, 7 + r() * 3, (r() - .5) * 3, 10, 8); box(3, .4, 3, mat(0x5a4a3a), .05, t, 0, .35, 0); } }
  for (let x = -280; x <= 280; x += 70) { const b = G(g, x + 20, 0, -17.6); cyl(.6, .5, 2, mat(0xd86a1a, { roughness: .5 }), 12, b, 0, 1.6, 0); cyl(.1, .1, 1.6, mat(0x3a3a3a), 6, b, 0, .4, 0); }
  // parada «HALTESTELLE» en x = 60 (lado norte): marquesina de cristal con banco y cartel H
  const HS = G(g, 60, 0, -15.6); box(10, .3, 3.6, mat(0x3a3e44, { metalness: .5 }), .05, HS, 0, 7, 0); for (const s of [-1, 1]) box(.25, 7, .25, mat(0x3a3e44, { metalness: .5 }), 0, HS, s * 4.8, 3.5, -1.5);
  box(9.6, 5.6, .1, new THREE.MeshStandardMaterial({ color: 0xcfe8f0, transparent: true, opacity: .25, roughness: .05 }), 0, HS, 0, 3.6, -1.6); box(6, .4, 1.2, mat(0x6a6a72), .05, HS, 0, 1.8, -.9);
  const hsg = textPlane(2.2, 2.2, 128, 128, (c, w, h) => { c.fillStyle = '#ffd21a'; c.beginPath(); c.arc(w / 2, h / 2, 60, 0, 7); c.fill(); c.strokeStyle = '#1a7a3a'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#1a7a3a'; c.font = `700 80px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', w / 2, h / 2 + 4); }); hsg.position.set(6, 8.6, 0); HS.add(hsg); cyl(.12, .12, 9, mat(0x3a3e44), 6, HS, 6, 4.5, -.2);
  // control policial en x = -60: vallas rojiblancas y conos
  const SPERRE = G(g, -60, 0, 0); for (let k = 0; k < 4; k++) { const b = G(SPERRE, -6 + k * 4, 0, 8 - k * 5); for (let j = 0; j < 3; j++) box(3.6, .5, .2, mat(j % 2 ? 0xf4f4f4 : 0xd8202a), .05, b, 0, 1.2 + j * .7, 0); for (const s of [-1, 1]) box(.2, 2.8, .2, mat(0x3a3a3a), 0, b, s * 1.6, 1.4, 0); }
  for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.5, 12), mat(k % 2 ? 0xff6a10 : 0xf4f4f4)); c.position.set(-66 + k * 2.4, .75, -9); g.add(c); }
  g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); shade(g); bake(g);
  return { g, LAMPS, HS, SPERRE }; }

// patio trasero (X): callejón de ladrillo con cubos, tendederos, charcos; al fondo (z = -80) las vías del tren con valla
export function hof(scene, X) { const g = G(scene, X); const r = RNG(41);
  ground(g, 60, 200, new THREE.MeshStandardMaterial({ map: rep(PAVE, 8, 26), color: 0x8a8480, roughness: .7, envMapIntensity: 1.2 }), 0, 0, -40);
  const bm = new THREE.MeshStandardMaterial({ map: rep(BRICK2, 6, 3), roughness: .9 }), bm2 = new THREE.MeshStandardMaterial({ map: rep(BRICK, 6, 3), roughness: .9 });
  for (const s of [-1, 1]) { box(2, 30, 120, s < 0 ? bm : bm2, 0, g, s * 12, 15, -30); for (let k = 0; k < 8; k++) for (let j = 0; j < 3; j++) { const lit = r() < .35; box(.3, 3, 2.4, lit ? glowM(0xffcf8a, 1.4) : mat(0x2a3440, { roughness: .2, metalness: .3 }), 0, g, s * 10.9, 8 + j * 7, 20 - k * 13); box(.5, .3, 3, mat(0xe8e4dc), 0, g, s * 10.8, 6.3 + j * 7, 20 - k * 13); } }
  // tendederos con ropa
  for (let k = 0; k < 3; k++) { const z = -6 - k * 24, y = 17 + k; box(22, .05, .05, mat(0xdddddd), 0, g, 0, y, z); for (let j = 0; j < 7; j++) { const c = [0xd8202a, 0xf4f4f4, 0x2a6ad8, 0xffd23f, 0x2a9a5a, 0xff8ac0, 0x6a4a2a][(j + k) % 7]; box(1.6, 2 + r(), .05, mat(c, { roughness: .9, side: THREE.DoubleSide }), 0, g, -9 + j * 3, y - 1.2, z); } }
  // cubos de basura, palés, bici vieja, cajas
  for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, z = 10 - k * 14; const b = G(g, s * 8.4, 0, z); box(3, 4, 3, mat([0x2a5a8a, 0x3a3a3a, 0x8a6a1a, 0x2a7a3a][k % 4], { roughness: .5 }), .2, b, 0, 2, 0); box(3.2, .3, 3.2, mat(0x2a2a2a), .1, b, 0, 4.1, 0); }
  for (let k = 0; k < 4; k++) box(4, 1, 3, new THREE.MeshStandardMaterial({ map: WOOD, color: 0xb08a5a }), .05, g, (k % 2 ? 6 : -6), .5 + Math.floor(k / 2), -50 + (k % 2) * 3);
  // charcos que reflejan
  for (let k = 0; k < 7; k++) { const p = new THREE.Mesh(new THREE.CircleGeometry(2 + r() * 2, 20), new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: .02, metalness: .9 })); p.rotation.x = -PI / 2; p.scale.y = .6; p.position.set((r() - .5) * 12, .03, 4 - k * 14); p.userData.noOutline = true; g.add(p); }
  // al fondo: valla y vías
  for (let k = 0; k < 16; k++) cyl(.1, .1, 5, mat(0x5a5e64, { metalness: .5 }), 6, g, -22 + k * 3, 2.5, -86); for (const y of [1, 4.6]) box(48, .1, .1, mat(0x5a5e64), 0, g, 0, y, -86);
  ground(g, 400, 30, new THREE.MeshStandardMaterial({ color: 0x5a5048, roughness: 1 }), 0, .02, -104); const rail = mat(0xb8bcc4, { metalness: .9, roughness: .25 });
  for (const z of [-98, -110]) { for (const d of [-.75, .75]) box(400, .25, .25, rail, 0, g, 0, .4, z + d); for (let x = -200; x < 200; x += 2.5) box(.8, .2, 3, new THREE.MeshStandardMaterial({ map: WOOD, color: 0x6a5040 }), 0, g, x, .15, z); }
  for (let k = 0; k < 30; k++) rock(g, -200 + r() * 400, 0, -96 - r() * 18, .3 + r() * .3, 0x8a8278, k + 400);
  g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); shade(g); bake(g); return { g }; }

// el Zentrum (X): edificio institucional moderno con columnas, gran cartel ZENTRUM, escalinata, focos, vallas y coches
export function zentrum(scene, X) { const g = G(scene, X); ground(g, 600, 600, new THREE.MeshStandardMaterial({ map: rep(PAVE, 60, 60), color: 0xb0aca4, roughness: .8 }), 0, 0, 0);
  const wm = mat(0xe8e4dc, { roughness: .6 }), gl = new THREE.MeshStandardMaterial({ color: 0x8ab0c8, roughness: .05, metalness: .6, envMapIntensity: 1.5 });
  box(120, 50, 40, wm, .2, g, 0, 25, -60); for (let k = 0; k < 9; k++) cyl(1.6, 1.8, 30, wm, 16, g, -48 + k * 12, 15, -38); box(120, 4, 6, wm, .2, g, 0, 31, -38);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 14; k++) box(5, 6, .3, glowM(0xffe8c0, .5 + ((j * 14 + k) % 3) * .4), 0, g, -52 + k * 8, 36 + j * 9 - 18 * (j === 0), -39.8);
  for (let k = 0; k < 8; k++) box(110 - k * 6, 1, 3, wm, .05, g, 0, .5 + k * .9, -32 + k * 2.4);
  const sg = textPlane(56, 8, 1024, 146, (c, w, h) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = `700 110px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ZENTRUM', w / 2, h / 2 + 6); }, .6); sg.position.set(0, 44, -35); g.add(sg);
  for (const s of [-1, 1]) { const fl = textPlane(6, 22, 64, 220, (c, w, h) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(w * .4, 0, w * .2, h); }); fl.position.set(s * 70, 30, -39.6); g.add(fl); cyl(.3, .3, 40, mat(0xd8d8d8, { metalness: .7 }), 8, g, s * 70, 20, -37); }
  for (let k = 0; k < 8; k++) { const b = G(g, -42 + k * 12, 0, -8); for (let j = 0; j < 3; j++) box(5, .5, .3, mat(j % 2 ? 0xf4f4f4 : 0xd8202a), .05, b, 0, 1.2 + j * .8, 0); for (const s of [-1, 1]) box(.3, 3, .3, mat(0x3a3a3a), 0, b, s * 2.2, 1.5, 0); }
  for (let k = 0; k < 4; k++) { const t = G(g, -80 + k * 52, 0, 30); for (let j = 0; j < 5; j++) sphere(3 + j * .2, mat([0x3a6a2a, 0x2e5a26][j % 2], { roughness: .9 }), t, (j - 2) * 1.5, 8 + (j % 2) * 2, 0, 10, 8); cyl(.5, .7, 7, mat(0x5a4030), 6, t, 0, 3.5, 0); }
  for (let k = 0; k < 30; k++) giebelHaus(g, -360 + k * 26, -140, { w: 22, d: 16, fl: 4, seed: k + 300, plaster: [0xf4e8c8, 0xe8d0b0, 0xd8e4ec, 0xf0d8c8][k % 4], lit: true });
  g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); shade(g); bake(g); return { g }; }

// la Tierra en el espacio (X): esfera con continentes, nubes y luces; estrellas alrededor. PUNKTE: lucecitas (mujeres) que se apagan
export function globus(scene, X) { const g = G(scene, X, 0, 0); const R = 40;
  const N = (s => { const r = RNG(s), P = Array.from({ length: 64 }, () => [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1, r()]); return (x, y, z) => P.reduce((a, p) => a + Math.max(0, 1 - Math.hypot(x - p[0], y - p[1], z - p[2]) * 2.4) * p[3], 0); })(5);
  const tex = canvasTex(1024, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const lo = i / w * PI * 2, la = (j / h - .5) * PI, x = Math.cos(la) * Math.cos(lo), y = Math.sin(la), z = Math.cos(la) * Math.sin(lo);
      const n = N(x, y, z) + Math.sin(x * 9 + z * 7) * .05; const k = (j * w + i) * 4; const land = n > .42, ice = Math.abs(y) > .86;
      let R_ = 18, G_ = 60, B_ = 140; if (land) { const m = Math.min(1, (n - .42) * 3); R_ = lerp(70, 120, m); G_ = lerp(130, 110, m); B_ = lerp(60, 60, m); } if (ice) { R_ = 230; G_ = 238; B_ = 245; }
      im.data[k] = R_; im.data[k + 1] = G_; im.data[k + 2] = B_; im.data[k + 3] = 255; } c.putImageData(im, 0, 0); });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: .7, metalness: 0 })); g.add(earth);
  const clT = canvasTex(1024, 512, (c, w, h) => { const r = RNG(9); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${.08 + r() * .22})`; c.beginPath(); c.ellipse(r() * w, h * .1 + r() * h * .8, 10 + r() * 40, 3 + r() * 8, (r() - .5) * .4, 0, 7); c.fill(); } });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(R * 1.015, 64, 48), new THREE.MeshStandardMaterial({ map: clT, transparent: true, depthWrite: false, roughness: 1 })); g.add(clouds);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.08, 64, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 n; void main(){ float k = pow(0.75 - dot(n, vec3(0,0,1.)), 3.); gl_FragColor = vec4(.35,.6,1.,1.)*k; }' })); g.add(atm);
  // estrellas
  const sp = new Float32Array(3000 * 3), r = RNG(3); for (let i = 0; i < 3000; i++) { const v = V(r() - .5, r() - .5, r() - .5).normalize().multiplyScalar(800 + r() * 400); sp.set([v.x, v.y, v.z], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false })); g.add(stars);
  // puntos sobre la tierra (InstancedMesh): rosas/rojos; el ÚLTIMO (índice 0) amarillo
  const n = 900, pm = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), dots = new THREE.InstancedMesh(new THREE.SphereGeometry(.35, 6, 4), pm, n); const P = [];
  for (let i = 0; i < n; i++) { let v; do { v = V(r() - .5, r() - .5, r() - .5).normalize(); } while (N(v.x, v.y, v.z) < .42 && i > 0); P.push(v.multiplyScalar(R * 1.005)); }
  P[0] = V(.25, .55, .8).normalize().multiplyScalar(R * 1.006);   // Greta: frente a la cámara
  const col = new THREE.Color(); const m4 = new THREE.Matrix4(); dots.userData.set = (k) => { for (let i = 0; i < n; i++) { const alive = i === 0 || (i / n) > k; const s = alive ? (i === 0 ? 2.6 : 1) : 0.001; m4.makeScale(s, s, s).setPosition(P[i]); dots.setMatrixAt(i, m4); dots.setColorAt(i, col.setHex(i === 0 ? 0xffe03a : 0xff3a6a)); } dots.instanceMatrix.needsUpdate = true; dots.instanceColor.needsUpdate = true; };
  dots.userData.set(0); dots.frustumCulled = false; dots.userData.noOutline = true; earth.add(dots); g.userData = { earth, clouds, dots, R, P0: P[0] };
  [earth, clouds, atm, stars].forEach(o => o.userData.noOutline = true); return g; }

// bosque nocturno (X): suelo de hierba y agujas, pinos, la Jagdhütte (cara a +z, puerta en z = 6), luna grande, cartel de kilómetros
export function wald(scene, X) { const g = G(scene, X); const r = RNG(61);
  ground(g, 2400, 2400, new THREE.MeshStandardMaterial({ map: rep(GRASS, 300, 300), color: 0x8a9a7a, roughness: .95 }), 0, 0, 0);
  const H_ = G(g, 0, 0, 0); const logM = new THREE.MeshStandardMaterial({ map: WOOD, color: 0x8a6040, roughness: .9 });
  for (let k = 0; k < 10; k++) { for (const z of [-8, 8]) { const l = cyl(.6, .6, 22, logM, 10, H_, 0, .6 + k * 1.15, z); l.rotation.z = PI / 2; } for (const x of [-10.4, 10.4]) { const l = cyl(.6, .6, 17, logM, 10, H_, x, .6 + k * 1.15, 0); l.rotation.x = PI / 2; } }
  const roof = new THREE.MeshStandardMaterial({ map: WOOD, color: 0x4a3a2a, roughness: .9 }); for (const s of [-1, 1]) { const rf = box(13.5, .6, 20, roof, .1, H_, s * 6, 14.2, 0); rf.rotation.z = -s * .58; }
  const gb = new THREE.Shape(); gb.moveTo(-11, 0); gb.lineTo(11, 0); gb.lineTo(0, 7); gb.closePath(); for (const z of [-8.4, 7.8]) { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(gb, { depth: .6, bevelEnabled: false }), logM); m.position.set(0, 11.4, z); H_.add(m); }
  box(3.6, 7, .4, new THREE.MeshStandardMaterial({ map: WOOD, color: 0x5a3a22 }), .05, H_, 3, 3.5, 8.8); const win = box(3, 3, .3, glowM(0xffb060, 1.8), .05, H_, -5, 6, 8.8); box(3.6, .4, .6, logM, 0, H_, -5, 4.3, 9);
  const chm = new THREE.MeshStandardMaterial({ map: rep(ROCKT, 1, 3), color: 0x8a8278, roughness: .95 }); box(3, 20, 3, chm, .1, H_, 8, 10, -3); g.userData.window = win;
  for (let k = 0; k < 6; k++) box(1.4, 1.4, 4, logM, .1, H_, -9 + (k % 3) * 1.5, .7 + Math.floor(k / 3) * 1.4, 11);
  // pinos alrededor (claro delante)
  for (let k = 0; k < 220; k++) { const a = r() * PI * 2, d = 40 + r() * 400; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > 0 && Math.abs(x) < 40 && z < 200) continue; pine(g, x, z, 3 + r() * 3.5, [0x1e4a2a, 0x2a5a32, 0x183e24][k % 3]); }
  for (let k = 0; k < 30; k++) rock(g, (r() - .5) * 120, 0, (r() - .5) * 120, .6 + r() * 1.6, 0x7a7468, k + 600);
  // cartel «STADT 35 km»
  const SG = schild(g, ['STADT', '35 km'], 22, 6, 40, -.4, 8, 5, { bg: '#f4f4f4', ink: '#1a1a1a', frame: 0xd8d8d8 }); keep(SG);
  // luna grande con halo
  const moon = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 24), new THREE.MeshBasicMaterial({ color: 0xfff8e8, fog: false })); moon.position.set(-300, 420, -1500); g.add(moon); moon.userData.noOutline = true;
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(520, 520), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,248,220,.6)'); gr.addColorStop(.3, 'rgba(200,210,255,.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); halo.position.copy(moon.position).add(V(0, 0, 10)); g.add(halo); halo.userData.noOutline = true; g.userData.moon = [moon, halo];
  // humo de la chimenea (esferas)
  g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); shade(g); moon.castShadow = false; halo.castShadow = false; return { g, hut: H_, win }; }

// ---------- interiores ----------
const roomG = (scene, X, w, d, h, wall, floor, ceil = 0xf4f0e8) => { const g = G(scene, X); box(w, .4, d, floor, 0, g, 0, -.2, 0); box(w, h, .4, wall, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wall, 0, g, s * w / 2, h / 2, 0); box(w, .4, d, mat(ceil, { roughness: .9 }), 0, g, 0, h + .2, 0);
  const fw = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wall.clone()); fw.material.side = THREE.FrontSide; fw.rotation.y = PI; fw.position.set(0, h / 2, d / 2 - .2); fw.userData.noOutline = true; g.add(fw); return g; };
const wallp = (a, b, n = 32) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let x = 0; x < w; x += n) { c.globalAlpha = .5; c.fillRect(x, 0, n * .35, h); } c.globalAlpha = 1; });
const tiles = (a, b, n = 8) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = a; c.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3); } });
// ventana con vista de ciudad (amanecer o noche)
const cityView = (night) => canvasTex(512, 400, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); if (night) { gr.addColorStop(0, '#081028'); gr.addColorStop(1, '#2a3a6a'); } else { gr.addColorStop(0, '#5a7ac8'); gr.addColorStop(.6, '#f0a878'); gr.addColorStop(1, '#ffd8a0'); } c.fillStyle = gr; c.fillRect(0, 0, w, h);
  const r = RNG(night ? 7 : 8); for (let k = 0; k < 16; k++) { const x = k * 34 - 10, bw = 30 + r() * 10, bh = 80 + r() * 160; c.fillStyle = night ? '#141a2a' : '#7a6a8a'; c.fillRect(x, h - bh, bw, bh); c.beginPath(); c.moveTo(x, h - bh); c.lineTo(x + bw / 2, h - bh - 20); c.lineTo(x + bw, h - bh); c.fill();
    for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) if (r() < (night ? .4 : .15)) { c.fillStyle = '#ffd890'; c.fillRect(x + 4 + i * 9, h - bh + 10 + j * 18, 5, 8); } }
  if (night) { c.fillStyle = '#fff'; for (let k = 0; k < 60; k++) c.fillRect(r() * w, r() * h * .5, 1.5, 1.5); } });
function fenster(p, x, y, z, ry, tex, w = 9, h = 8, cur = 0x6a2a3a) { const g = G(p, x, y, z); g.rotation.y = ry; const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); v.userData.noOutline = true; g.add(v);
  const f = mat(0xf4f2ec, { roughness: .5 }); box(w + .8, .5, .6, f, .05, g, 0, h / 2, .2); box(w + 1.6, .5, 1.4, f, .05, g, 0, -h / 2, .5); box(.5, h, .6, f, .05, g, -w / 2, 0, .2); box(.5, h, .6, f, .05, g, w / 2, 0, .2); box(.3, h, .4, f, 0, g, 0, 0, .2);
  for (const s of [-1, 1]) { const c = box(2.4, h + 2, .3, mat(cur, { roughness: 1 }), .3, g, s * (w / 2 + 1.4), .2, .8); for (let k = 0; k < 4; k++) box(.1, h + 2, .32, mat(0x000000, { transparent: true, opacity: .15 }), 0, c, -.9 + k * .6, 0, .02); }
  return g; }
// dormitorio de Greta (X): cama en (0, 0, -4) con cabecero en z = -11, mesilla con lámpara y móvil, ventana en la pared izquierda, póster, escritorio
export function zimmer(scene, X) { const g = roomG(scene, X, 34, 28, 17, mat(0xffffff, { map: rep(wallp('#e8d8e8', '#dccadc'), 5, 2), roughness: .9 }), new THREE.MeshStandardMaterial({ map: rep(WOOD, 3, 3), color: 0xd8b088, roughness: .6 }));
  const bed = G(g, 0, 0, -4); box(13, 2.2, 14, mat(0xf4f0e8, { roughness: .5 }), .2, bed, 0, 1.1, 0); box(13.4, 7, 1, mat(0xf4f0e8), .3, bed, 0, 3.5, -7); box(12.6, 1.4, 13.4, mat(0xffffff), .4, bed, 0, 2.9, 0);
  for (const s of [-1, 1]) box(5, .8, 2.6, mat(0xffffff), .35, bed, s * 3.2, 3.9, -5.2);
  const quilt = box(13.2, .8, 9, mat(0xffffff, { map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f4c8d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 * 16; x < w; x += 32) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } }), roughness: 1 }), .35, bed, 0, 3.8, 2.4);
  const ns = G(g, 9.5, 0, -9); box(4, 4, 3.4, mat(0xf4f0e8, { roughness: .6 }), .15, ns, 0, 2, 0); const lamp = G(ns, -.8, 4, 0); cyl(.5, .6, .3, mat(0xd8a020, { metalness: .7 }), 10, lamp, 0, .15, 0); cyl(.06, .06, 1.6, mat(0xd8a020, { metalness: .7 }), 6, lamp, 0, 1, 0); cyl(.6, 1.1, 1.3, glowM(0xfff0c8, .6), 12, lamp, 0, 2.2, 0);
  const W = fenster(g, -16.7, 9, -2, PI / 2, cityView(false), 9, 8, 0x8a3a5a);
  const pst = textPlane(6, 8.4, 192, 270, (c, w, h) => { c.fillStyle = '#1a1a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff8ac0'; c.beginPath(); c.arc(w / 2, h * .4, 60, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('BERLIN', w / 2, h - 40); }); pst.position.set(-8, 10, -13.75); g.add(pst);
  const desk = G(g, 11, 0, 6); box(9, .5, 5, new THREE.MeshStandardMaterial({ map: WOOD, color: 0xf4e8d8 }), .05, desk, 0, 6, 0); for (const s of [-1, 1]) box(.4, 6, 4.6, mat(0xf4f0e8), 0, desk, s * 4.2, 3, 0); box(3, 4, .3, mat(0x2a2a32), .05, desk, 0, 8.6, -1.8);
  for (let k = 0; k < 6; k++) box(.6, 2 + (k % 3) * .4, 1.6, mat([0xc8202a, 0x2a6ad8, 0xffd23f, 0x2a9a5a, 0xf4f4f4, 0x8a4ad8][k], { roughness: .7 }), .05, desk, -3.4 + k * .7, 7.2, 1.2);
  const rug = cyl(7, 7, .1, mat(0xd8c0e8, { roughness: 1 }), 30, g, 0, .05, 6);
  const plant = G(g, -13, 0, 10); cyl(1.2, .9, 2.4, mat(0xd86a3a), 12, plant, 0, 1.2, 0); for (let k = 0; k < 7; k++) { const l = sphere(1, mat(0x3a8a3a, { roughness: .8 }), plant, Math.cos(k) * 1, 3 + k * .3, Math.sin(k) * 1, 8, 6); l.scale.set(.5, 1.4, .5); }
  const ceilL = new THREE.PointLight(0xffe8d0, 50, 60, 1.4); ceilL.position.set(0, 15, 0); g.add(ceilL);
  return { g: shade(g), bed, quilt, ns, W }; }
// baño (X): lavabo en (0, 0, -10) bajo un espejo grande (el espejo es una «ventana» a una copia del baño: el reflejo se pone en z = -20 - z)
export function bad(scene, X) { const g = roomG(scene, X, 30, 22, 16, mat(0xffffff, { map: rep(tiles('#e8f0f0', '#b8c8c8', 10), 4, 2), roughness: .3 }), mat(0xffffff, { map: rep(tiles('#3a4a5a', '#2a3440', 6), 5, 4), roughness: .25 }));
  { const back = g.children[1]; g.remove(back); const wm0 = back.material; box(30, 5.2, .4, wm0, 0, g, 0, 2.6, -11); box(30, 3.2, .4, wm0, 0, g, 0, 14.4, -11); for (const s of [-1, 1]) box(10, 7.6, .4, wm0, 0, g, s * 10, 9, -11);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(10, 7.6), new THREE.MeshStandardMaterial({ color: 0xcfe8f0, transparent: true, opacity: .08, roughness: 0, metalness: 1 })); gl.position.set(0, 9, -10.95); gl.userData.noOutline = true; g.add(gl); }
  const sink = G(g, 0, 0, -9.6); box(10, .8, 4, mat(0xf4f4f8, { roughness: .15 }), .3, sink, 0, 4.6, 0); const bowl = cyl(2.2, 1.6, 1, mat(0xffffff, { roughness: .1 }), 24, sink, 0, 4.7, .3); box(8, 4.4, 3.6, mat(0x8a6a4a), .1, sink, 0, 2.2, -.2);
  const tap = G(sink, 0, 5.2, -1.4); cyl(.15, .15, 1.2, mat(0xd8dce0, { metalness: 1, roughness: .1 }), 8, tap, 0, .6, 0); const sp = box(.25, .25, 1.2, mat(0xd8dce0, { metalness: 1, roughness: .1 }), .1, tap, 0, 1.2, .5);
  const hairPile = G(sink, 0, 5.1, .3); g.userData.hairPile = hairPile;
  // espejo: marco + hueco; detrás un baño espejado (pared negra + iluminado) donde va el «reflejo»
  const fr = G(g, 0, 9, -10.9); for (const [w, h, x, y] of [[10.6, .5, 0, 3.8], [10.6, .5, 0, -3.8], [.5, 8, -5.1, 0], [.5, 8, 5.1, 0]]) box(w, h, .4, mat(0xd8d0c0, { metalness: .6, roughness: .3 }), .05, fr, x, y, 0);
  g.userData.mirror = { x: 0, y: 9, z: -10.9, w: 10, h: 7.6 };
  // pared del fondo con hueco (cuatro piezas) para el espejo
  const wm = mat(0xffffff, { map: rep(tiles('#e8f0f0', '#b8c8c8', 10), 4, 2), roughness: .3 });
  // reflejo: cuarto copia detrás (z < -11)
  const ref = G(g, 0, 0, -22); box(30, .4, 22, mat(0xffffff, { map: rep(tiles('#3a4a5a', '#2a3440', 6), 5, 4), roughness: .25 }), 0, ref, 0, -.2, 0); box(30, 16, .4, wm, 0, ref, 0, 8, -11); for (const s of [-1, 1]) box(.4, 16, 22, wm, 0, ref, s * 15, 8, 0);
  const rl = new THREE.PointLight(0xfff4e8, 30, 40, 1.4); rl.position.set(0, 14, -4); ref.add(rl);
  const towel = box(3, 5, .4, mat(0x2a8a9a, { roughness: 1 }), .3, g, 12, 9, -10.6); const shelf = box(4, .3, 1.6, mat(0xf4f4f4), .05, g, -9, 10, -10.4); for (let k = 0; k < 3; k++) cyl(.4, .4, 1.6, mat([0xff8ac0, 0x8ad8ff, 0xffffff][k], { roughness: .3 }), 10, g, -10.2 + k * 1.2, 11, -10.4);
  const lampB = new THREE.PointLight(0xfff4e8, 45, 50, 1.4); lampB.position.set(0, 15, -2); g.add(lampB); box(8, .4, .6, glowM(0xffffff, 2), .1, g, 0, 16.6, -10.6);
  return { g: shade(g), sink, ref, hairPile }; }
// interior del tranvía (X): pasillo a lo largo de z; asientos enfrentados en x = ±3.4; ventanas en x = ±5.2 con luces de ciudad que pasan
export function bahn(scene, X) { const g = G(scene, X); const L = 60;
  box(11, .4, L, mat(0x4a4a52, { roughness: .6 }), 0, g, 0, -.2, 0); box(11, .4, L, mat(0xf0ece4), 0, g, 0, 10, 0);
  for (const s of [-1, 1]) { box(.4, 2.6, L, mat(0xf2d23a, { roughness: .4 }), 0, g, s * 5.4, 1.3, 0); box(.4, 2.4, L, mat(0xf2d23a, { roughness: .4 }), 0, g, s * 5.4, 9, 0); }
  box(11, 10, .4, mat(0xf2d23a), 0, g, 0, 5, -L / 2); box(11, 10, .4, mat(0xf2d23a), 0, g, 0, 5, L / 2);
  // ventanas: plano con luces que se desplazan (offset de la textura)
  const vt = canvasTex(1024, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1024'); gr.addColorStop(1, '#1a2a4a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = RNG(4);
    for (let k = 0; k < 40; k++) { const x = r() * w, bw = 20 + r() * 50, bh = 60 + r() * 150; c.fillStyle = '#10141e'; c.fillRect(x, h - bh, bw, bh); for (let j = 0; j < 10; j++) if (r() < .35) { c.fillStyle = r() < .5 ? '#ffd890' : '#a8d0ff'; c.fillRect(x + 4 + r() * (bw - 10), h - bh + 6 + j * 14, 5, 7); } }
    for (let k = 0; k < 14; k++) { const x = r() * w; const gg = c.createRadialGradient(x, 60, 0, x, 60, 40); gg.addColorStop(0, 'rgba(255,220,150,.9)'); gg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = gg; c.fillRect(x - 40, 20, 80, 80); } });
  vt.wrapS = THREE.RepeatWrapping; vt.repeat.set(2, 1);
  for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(L, 5.4), new THREE.MeshBasicMaterial({ map: vt })); v.position.set(s * 5.5, 5.3, 0); v.rotation.y = -s * PI / 2; v.userData.noOutline = true; g.add(v);
    for (let k = 0; k <= 10; k++) box(.3, 5.6, .5, mat(0x2a2a30, { metalness: .5 }), 0, g, s * 5.2, 5.3, -L / 2 + k * L / 10); }
  g.userData.vt = vt;
  // asientos (pares enfrentados), barras amarillas, asideros
  const seat = mat(0x2a4a8a, { roughness: .9 }), seatPat = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#2a3a7a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8b830'; for (let i = 0; i < 6; i++) c.fillRect(i * 11, 0, 3, h); c.fillStyle = '#d8402a'; for (let i = 0; i < 6; i++) c.fillRect(0, i * 11 + 5, w, 2); });
  const sm = new THREE.MeshStandardMaterial({ map: seatPat, roughness: .95 });
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { if (s > 0 && (k === 2 || k === 1)) continue; const z = -22 + k * 11; for (const d of [-1, 1]) { const sg = G(g, s * 3.4, 0, z + d * 2.6); sg.rotation.y = d > 0 ? PI : 0; box(3.6, .7, 2.6, sm, .2, sg, 0, 3.1, 0); box(3.6, 3.6, .6, sm, .2, sg, 0, 5, -1.3); box(.6, 2.8, .6, mat(0x5a5a62, { metalness: .6 }), .05, sg, 0, 1.4, 0); } }
  const bar = mat(0xffd21a, { roughness: .3, metalness: .3 }); for (let k = 0; k < 6; k++) for (const s of [-1, 1]) cyl(.12, .12, 10, bar, 8, g, s * 1.6, 5, -25 + k * 10); for (const s of [-1, 1]) { const b = cyl(.1, .1, L, bar, 8, g, s * 1.6, 9.2, 0); b.rotation.x = PI / 2; }
  for (let k = 0; k < 12; k++) for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .05, 6, 12), mat(0xf4f4f4)); h.position.set(s * 1.6, 8.3, -26 + k * 4.6); g.add(h); }
  for (let k = 0; k < 6; k++) box(1.6, .2, 4, glowM(0xffffff, 1.6), .1, g, 0, 9.8, -25 + k * 10);
  const lb = new THREE.PointLight(0xf0f4ff, 40, 40, 1.4); lb.position.set(0, 9, 0); g.add(lb); const lb2 = lb.clone(); lb2.position.z = -20; g.add(lb2); const lb3 = lb.clone(); lb3.position.z = 20; g.add(lb3);
  // pantalla «Nächste Haltestelle»
  const scr = screen(5, 1, 512, 102, 1.3); scr.position.set(0, 8.6, -L / 2 + .3); g.add(scr); scr.userData.draw('h', (c, w, h) => { c.fillStyle = '#0a0a10'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb030'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NÄCHSTE HALTESTELLE', w / 2, h / 2 + 2); });
  // puertas
  for (const z of [-12, 12]) box(.3, 8, 4, mat(0x9a9aa2, { metalness: .5, roughness: .3 }), .05, g, 5.35, 4, z);
  return { g: shade(g), vt }; }
// la cabaña por dentro (X): Kamin en (-10, 0, -12), mesa en (4, 0, -4) con latas, radio antigua sobre la mesa, catre en (11, 0, 6), ventana con luna en la pared izquierda
export function huette(scene, X) { const g = G(scene, X); const logM = new THREE.MeshStandardMaterial({ map: WOOD, color: 0xa87a50, roughness: .9 });
  box(34, .4, 30, new THREE.MeshStandardMaterial({ map: rep(WOOD, 3, 3), color: 0x8a6040, roughness: .8 }), 0, g, 0, -.2, 0);
  for (let k = 0; k < 13; k++) { const y = .6 + k * 1.2; const l = cyl(.6, .6, 34, logM, 10, g, 0, y, -15); l.rotation.z = PI / 2; for (const s of [-1, 1]) { const l2 = cyl(.6, .6, 30, logM, 10, g, s * 17, y, 0); l2.rotation.x = PI / 2; } }
  { const fw = new THREE.Mesh(new THREE.PlaneGeometry(34, 16), new THREE.MeshStandardMaterial({ map: rep(WOOD, 4, 2), color: 0xa87a50, roughness: .9 })); fw.rotation.y = PI; fw.position.set(0, 8, 14.8); fw.userData.noOutline = true; g.add(fw); }
  for (const s of [-1, 1]) { const rf = box(19, .6, 31, new THREE.MeshStandardMaterial({ map: WOOD, color: 0x6a4a30 }), .05, g, s * 8.4, 18.5, 0); rf.rotation.z = -s * .5; } for (let k = 0; k < 4; k++) { const b = cyl(.5, .5, 34, logM, 8, g, 0, 15.5, -12 + k * 8); b.rotation.z = PI / 2; }
  // Kamin de piedra con fuego
  const K = G(g, -10, 0, -13); const st = new THREE.MeshStandardMaterial({ map: rep(ROCKT, 1, 1), color: 0x9a9088, roughness: .95 }); box(9, 9, 3, st, .3, K, 0, 4.5, 0); box(5, 4.5, 2, mat(0x120c08), .1, K, 0, 2.6, .8); box(10, .8, 4, new THREE.MeshStandardMaterial({ map: WOOD, color: 0x5a3a22 }), .05, K, 0, 9.2, .4); box(4, 9, 2.6, st, .2, K, 0, 13.5, -.2);
  for (let k = 0; k < 3; k++) { const l = cyl(.35, .35, 3.4, mat(0x4a2a14), 8, K, 0, 1 + k * .3, .9 + (k % 2) * .4); l.rotation.z = PI / 2; l.rotation.y = (k - 1) * .5; }
  const fl = []; for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.6 - k * .08, 2 - k * .2, 8), new THREE.MeshStandardMaterial({ color: 0xffb040, emissive: [0xff7a10, 0xff9a20, 0xffc040, 0xff6a00][k], emissiveIntensity: 4, transparent: true, opacity: .9, toneMapped: false })); f.position.set(-1.2 + k * .8, 2.2, 1.4); f.userData.noOutline = true; K.add(f); fl.push(f); }
  const fire = new THREE.PointLight(0xff8a30, 160, 45, 1.5); fire.position.set(-10, 4, -9); g.add(fire); g.userData.fire = { fl, light: fire };
  // mesa, silla, latas, radio
  const T = G(g, 4, 0, -4); const tm = new THREE.MeshStandardMaterial({ map: WOOD, color: 0x8a5a30, roughness: .8 }); box(10, .6, 6, tm, .05, T, 0, 6, 0); for (const sx of [-4.4, 4.4]) for (const sz of [-2.4, 2.4]) box(.6, 6, .6, tm, 0, T, sx, 3, sz);
  const DOSEN = []; for (let k = 0; k < 5; k++) { const d = G(T, -3.6 + k * 1.3, 6.3, 1.6 - (k % 2) * .8); cyl(.5, .5, 1.3, mat(0xc8ccd4, { metalness: .9, roughness: .3 }), 14, d, 0, .65, 0); const lb = cyl(.52, .52, .8, mat([0xc8202a, 0x2a6ad8, 0x2a9a5a, 0xffd23f, 0xd86a1a][k], { roughness: .5 }), 14, d, 0, .65, 0); DOSEN.push(d); }
  const R = G(T, 2.4, 6.3, -1.2); const rb = new THREE.MeshStandardMaterial({ map: WOOD, color: 0x6a3a1a, roughness: .5 }); box(4.4, 2.8, 2, rb, .3, R, 0, 1.4, 0); const grill = box(1.8, 1.8, .1, mat(0xd8c8a0, { roughness: 1 }), .1, R, -1, 1.5, 1.02);
  for (let k = 0; k < 6; k++) box(1.6, .06, .05, mat(0x5a4a2a), 0, R, -1, .8 + k * .28, 1.08); const dial = box(1.6, .9, .1, glowM(0xffd890, 1.2), .05, R, 1.1, 1.9, 1.02); g.userData.dial = dial;
  for (const s of [0, 1]) { const kn = cyl(.28, .28, .3, mat(0x2a1a0e), 12, R, .6 + s * 1.1, .8, 1.1); kn.rotation.x = PI / 2; } const ant = cyl(.04, .04, 4, mat(0xc0c0c0, { metalness: 1 }), 4, R, 1.8, 4.3, 0); ant.rotation.z = -.4; g.userData.radio = R;
  const chair = G(g, 4, 0, 1.6); box(3, .4, 3, tm, .05, chair, 0, 3.6, 0); box(3, 4, .4, tm, .05, chair, 0, 5.6, 1.3); for (const sx of [-1.3, 1.3]) for (const sz of [-1.3, 1.3]) box(.3, 3.6, .3, tm, 0, chair, sx, 1.8, sz);
  // catre con manta
  const B = G(g, 11, 0, 6); box(7, 2.4, 14, tm, .05, B, 0, 1.2, 0); box(6.6, 1, 13.4, mat(0xe8e0d0), .3, B, 0, 2.8, 0); const blanket = box(6.8, .6, 9, mat(0xffffff, { map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#8a2a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a1a1a'; c.lineWidth = 6; for (let i = 0; i < w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } }), roughness: 1 }), .2, B, 0, 3.4, 2); box(4, .8, 2, mat(0xf4f0e8), .3, B, 0, 3.6, -5.4); g.userData.bed = B;
  // ventana con la luna; puerta en la pared derecha (x = 16.6, z = -6)
  const W = fenster(g, -16.6, 9, 4, PI / 2, canvasTex(256, 220, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060a1e'); gr.addColorStop(1, '#1a2a50'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#fffbe8'; c.beginPath(); c.arc(w * .65, h * .3, 22, 0, 7); c.fill(); const r = RNG(2); for (let k = 0; k < 40; k++) c.fillRect(r() * w, r() * h * .6, 1.4, 1.4); c.fillStyle = '#081410'; for (let k = 0; k < 10; k++) { c.beginPath(); c.moveTo(k * 28 - 10, h); c.lineTo(k * 28 + 4, h - 70 - r() * 40); c.lineTo(k * 28 + 18, h); c.fill(); } }), 6, 6, 0x5a4a2a);
  const D = G(g, 16.6, 0, -6); D.rotation.y = -PI / 2; const door = box(6, 12, .5, new THREE.MeshStandardMaterial({ map: WOOD, color: 0x5a3a22, roughness: .8 }), .05, D, 0, 6, 0); for (let k = 0; k < 3; k++) box(6.2, .4, .6, mat(0x2a1a0e), 0, D, 0, 2 + k * 4, .1); sphere(.3, mat(0x8a8a8a, { metalness: .9 }), D, -2.2, 6, .4, 8, 6); g.userData.door = D;
  // detalles: hacha, leña, linterna, mochila, mapa
  for (let k = 0; k < 8; k++) { const l = cyl(.4, .4, 3, mat(0x6a4a2a), 8, g, -14 + (k % 4) * .9, .5 + Math.floor(k / 4) * .8, -6); l.rotation.x = PI / 2; }
  const map_ = textPlane(6, 4.4, 256, 188, (c, w, h) => { c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a7ab8'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 120); c.bezierCurveTo(80, 90, 150, 150, w, 110); c.stroke(); c.fillStyle = '#5a8a3a'; for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(20 + k * 17, 40 + (k % 3) * 12, 9, 0, 7); c.fill(); } c.fillStyle = '#c8202a'; c.beginPath(); c.arc(w * .7, 70, 8, 0, 7); c.fill(); }); map_.position.set(4, 11, -14.6); g.add(map_);
  const lant = G(g, 10, 6.6, -14); box(.9, 1.4, .9, glowM(0xffc060, 2), .1, lant, 0, 0, 0); const ll = new THREE.PointLight(0xffb060, 25, 30, 1.6); ll.position.set(10, 8, -12); g.add(ll);
  const amb = new THREE.PointLight(0xffa860, 30, 60, 1.4); amb.position.set(4, 12, 4); g.add(amb);
  return { g: shade(g), DOSEN, R, door: D, bed: B, fire: g.userData.fire }; }
// estudio de radio (X): mesa con micrófono, cartel ON AIR rojo, paneles de espuma, dos guardias detrás
export function studio(scene, X) { const g = roomG(scene, X, 30, 24, 15, mat(0xffffff, { map: rep(canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#2a2a32'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { c.fillStyle = (x + y) / 16 % 2 ? '#34343e' : '#24242c'; c.fillRect(x + 1, y + 1, 14, 14); } }), 6, 3), roughness: 1 }), mat(0x2a2a30, { roughness: .8 }));
  const D = G(g, 0, 0, -2); box(14, .6, 6, mat(0x3a3a44, { roughness: .4 }), .1, D, 0, 6, 0); box(14, 6, .4, mat(0x2a2a32), 0, D, 0, 3, 2.6);
  const mic = G(D, 0, 6.3, 1); cyl(.1, .1, 3, mat(0x1a1a1a, { metalness: .8 }), 6, mic, 0, 1.5, 0); const head = cyl(.5, .5, 1.6, mat(0x2a2a30, { metalness: .7, roughness: .3 }), 14, mic, 0, 3.4, .4); head.rotation.x = .5;
  const mixer = box(5, .4, 2.6, mat(0x1a1a22), .05, D, -4, 6.5, -.5); for (let k = 0; k < 10; k++) box(.2, .5, .3, glowM([0x2aff6a, 0xffd23f, 0xff3a3a][k % 3], 1.2), 0, D, -6 + k * .45, 6.9, -.5);
  const onair = textPlane(6, 2, 256, 86, (c, w, h) => { c.fillStyle = '#1a0004'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff2a3a'; c.font = `700 62px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ON AIR', w / 2, h / 2 + 3); }, 2.4); onair.position.set(0, 12.5, -11.7); g.add(onair);
  const flagZ = textPlane(10, 3, 512, 154, (c, w, h) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `700 90px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ZENTRUM', w / 2, h / 2 + 5); }); flagZ.position.set(0, 9, -11.7); g.add(flagZ);
  const L1 = new THREE.PointLight(0xffe8d0, 45, 40, 1.4); L1.position.set(0, 13, 4); g.add(L1); const L2 = new THREE.PointLight(0xff3a4a, 18, 30, 1.6); L2.position.set(0, 12, -9); g.add(L2);
  return { g: shade(g), D }; }
