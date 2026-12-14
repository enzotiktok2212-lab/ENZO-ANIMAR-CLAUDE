// KÖNIGIN — mundo propio. Base: helpers y pueblo de namen (Rufingen) convertido en Kronstadt con el KÖNIGSPALAST.
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex, RNG, V, lerp, clamp } from './engine.js';
import { FONT } from './sets.js';
import { giebelHaus, laterne, bunting, bank, bake, PAVE, GRASS, WOOD, BRICK, BRICK2, TILE } from './ebwelt.js';
const PI = Math.PI;
const shadow = (o, c = true, r = true) => { o.traverse(m => { if (m.isMesh) { m.castShadow = c; m.receiveShadow = r; } }); return o; };
const keep = o => { o.userData.keep = true; return o; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const glowM = (col, k = 1.5) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .4 });
const GOLD = () => mat(0xffc83a, { metalness: .92, roughness: .16, emissive: 0x4a2c00, emissiveIntensity: .25 });
const whiteM = mat(0xf4f2ec, { roughness: .5 });
function plane(w, h, m, p, x, y, z, rx = -PI / 2) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.rotation.x = rx; q.position.set(x, y, z); q.receiveShadow = true; q.userData.noOutline = true; p.add(q); return q; }
const rep = (t, a, b) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); c.needsUpdate = true; return c; };
function txt(c, s, x, y, size, fill, stroke, lw) { c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); }
export function sign(w, h, text, bg, fg, em = .6, size = 0.7) { return textPlane(w, h, Math.round(w * 64), Math.round(h * 64), (c, W, H) => { c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, W, H, H * .2); c.fill(); txt(c, text, W / 2, H / 2 + 3, H * size, fg); }, em); }
// lienzo dinámico (marcadores, pantallas)
export function dynPlane(w, h, pw, ph, em = 1) { const c = document.createElement('canvas'); c.width = pw; c.height = ph; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: em, roughness: .4 })); m.userData.noOutline = true; m.userData.keep = true;
  m.userData.draw = f => { const x = c.getContext('2d'); f(x, pw, ph); t.needsUpdate = true; }; return m; }
const euroFmt = n => n.toLocaleString('de-DE') + ' €';
// ventana con marco blanco, cristal que refleja y jardinera opcional
function ventana(p, x, y, z, w = 2.2, h = 3.2, o = {}) { const g = G(p, x, y, z); box(w + .5, h + .5, .3, whiteM, .05, g, 0, 0, 0);
  box(w, h, .2, new THREE.MeshStandardMaterial({ color: o.lit ? 0xffe0a0 : 0x6a8aa8, emissive: o.lit ? 0xffb050 : 0x000000, emissiveIntensity: o.lit ? 1.4 : 0, roughness: .05, metalness: .5 }), 0, g, 0, 0, .1);
  box(.12, h, .26, whiteM, 0, g, 0, 0, .14); box(w, .12, .26, whiteM, 0, g, 0, h * .15, .14);
  if (o.box) { box(w + .4, .6, .8, mat(0x8a5a2a, { roughness: .8 }), .05, g, 0, -h / 2 - .3, .5); for (let k = 0; k < 5; k++) sphere(.32, mat([0xd8202a, 0xff5a8a, 0xffd23f][k % 3], { roughness: .7 }), g, -w / 2 + .2 + k * w / 4.4, -h / 2 + .2, .6, 8, 6); }
  return g; }
// árbol (tilo) con copa de varias esferas
export function baum(p, x, z, s = 1, seed = 1) { const r = RNG(seed), t = G(p, x, 0, z); t.scale.setScalar(s); cyl(.5, .8, 8, mat(0x5a4030, { roughness: 1 }), 7, t, 0, 4, 0);
  for (let j = 0; j < 6; j++) sphere(2.6 + r() * 1.6, mat([0x3a6a2a, 0x4a7a32, 0x2e5a26, 0x5a8a3a][j % 4], { roughness: .95 }), t, (r() - .5) * 4, 9 + r() * 4, (r() - .5) * 4, 10, 8); return shadow(t); }
function hecke(p, x, z, w, d = 2.4, h = 3) { box(w, h, d, mat(0x2e5a26, { roughness: 1 }), .6, p, x, h / 2, z); }
function blumen(p, x, z, w, d, n = 30, seed = 3) { const r = RNG(seed); box(w, .6, d, mat(0x5a3a22, { roughness: 1 }), .1, p, x, .3, z); for (let k = 0; k < n; k++) sphere(.34 + r() * .2, mat([0xd8202a, 0xff5a8a, 0xffd23f, 0xffffff, 0x9a5ad8][k % 5], { roughness: .7 }), p, x + (r() - .5) * w * .9, .8 + r() * .3, z + (r() - .5) * d * .8, 8, 6); }
function brunnen(p, x, z) { const g = G(p, x, 0, z); const st = mat(0xc8c0b0, { roughness: .8 }); cyl(9, 9.6, 2, st, 32, g, 0, 1, 0); const w = cyl(8.4, 8.4, .2, new THREE.MeshStandardMaterial({ color: 0x3a7a9a, roughness: .05, metalness: .3 }), 32, g, 0, 1.9, 0); w.userData.noOutline = true;
  cyl(1.2, 1.6, 6, st, 12, g, 0, 3, 0); cyl(3.4, 2.2, .8, st, 20, g, 0, 6.2, 0); sphere(1, GOLD(), g, 0, 7.4, 0, 16, 12); return shadow(g); }
export function kronstadt(scene) { const g = G(scene); const r = RNG(41);
  plane(3000, 3000, new THREE.MeshStandardMaterial({ map: rep(GRASS, 260, 260), roughness: .95 }), g, 0, -.05, 0);
  plane(150, 420, new THREE.MeshStandardMaterial({ map: rep(PAVE, 12, 34), roughness: .85 }), g, 0, .02, 60);
  plane(26, 900, new THREE.MeshStandardMaterial({ color: 0x4a4a50, roughness: .7 }), g, 0, .03, 600);
  // casas alrededor de la plaza
  const shops = { 1: 'BÄCKEREI', 3: 'EISCAFÉ', 6: 'BLUMEN', 8: 'MODE', 10: 'APOTHEKE' };
  for (let k = 0; k < 12; k++) { const z = -30 + k * 21; for (const s of [-1, 1]) { const i = k * 2 + (s > 0);
    const h = giebelHaus(g, s * 54, z, { w: 18, d: 16, fl: 2 + (i % 3 === 0), seed: i + 3, ry: -s * PI / 2, shop: s < 0 ? shops[k] : shops[k + 1], rose: i % 4 === 1, bench: i % 5 === 2, plaster: i % 4 === 3 ? [0xf4e8c8, 0xe8f0f4, 0xf4d8c8][i % 3] : null, tile2: i % 3 === 0, lit: 0 }); } }
  for (let k = 0; k < 16; k++) for (const s of [-1, 1]) giebelHaus(g, s * 92, -60 + k * 22, { w: 18, d: 16, fl: 3, seed: k * 2 + (s > 0) + 60, ry: -s * PI / 2, tile2: k % 2 === 0, plaster: k % 5 === 1 ? 0xf0e4c8 : null });
  for (let k = 0; k < 14; k++) giebelHaus(g, -150 + k * 23, -130, { w: 18, d: 16, fl: 3, seed: k + 100, tile2: k % 3 === 1 });
  for (let k = 0; k < 10; k++) for (const s of [-1, 1]) giebelHaus(g, s * 54, 260 + k * 24, { w: 18, d: 16, fl: 2 + (k % 2), seed: k * 3 + (s > 0) + 140, ry: -s * PI / 2, tile2: k % 2 === 1 });
  // iglesia al fondo (dimensión) y colinas
  { const ch = G(g, 70, 0, -210); const bm = new THREE.MeshStandardMaterial({ map: BRICK, roughness: .9 }); box(22, 22, 44, bm, .1, ch, 0, 11, 0); box(12, 56, 12, bm, .1, ch, 0, 28, 24); const sp = new THREE.Mesh(new THREE.ConeGeometry(9, 32, 4), mat(0x3a6a5a, { roughness: .5, metalness: .3 })); sp.rotation.y = PI / 4; sp.position.set(0, 72, 24); ch.add(sp); shadow(ch); }
  for (let k = 0; k < 9; k++) { const hill = sphere(160 + r() * 120, mat([0x4a7a3a, 0x3e6a32, 0x5a8a42][k % 3], { roughness: 1 }), g, -900 + k * 230, -120, -900 - r() * 300, 16, 10); hill.scale.y = .5; hill.userData.noOutline = true; }
  for (let k = 0; k < 40; k++) baum(g, (r() < .5 ? -1 : 1) * (120 + r() * 300), -200 + r() * 700, .9 + r() * .5, k + 7);
  // fuente, farolas, árboles de la plaza, bancos, banderines, flores
  // (wolke: sin fuente, tapaba la plaza)
  const LAMPS = []; for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const l = laterne(g, s * 32, -24 + k * 26, 0); l.userData.keep = true; LAMPS.push(l); }
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) baum(g, s * 38, -14 + k * 40, .8, k * 2 + (s > 0) + 300);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) bank(g, s * 26, 0, 8 + k * 30, -s * PI / 2);
  for (const z of [-30, 110, 160]) bunting(g, V(-32, 13.5, z), V(32, 13.5, z), 2.4); // banderines solo donde no tapan
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) blumen(g, s * 18, 46 + k * 30, 6, 3, 14, k * 2 + (s > 0));
  // NAMENSBANK: edificio neoclásico con columnas, frontón, cúpula dorada y marcador LED gigante
  const nb = G(g, 0, 0, -66); const stone = mat(0xf2eadc, { roughness: .7 });
  box(76, 30, 34, stone, .2, nb, 0, 15, 0); box(80, 2, 38, stone, .1, nb, 0, 1, 1); for (let k = 0; k < 4; k++) box(64 - k * 3, 1, 6, stone, .05, nb, 0, .5 + k, 19 + k * 1.6 - 6);
  for (let k = 0; k < 8; k++) { const x = -31.5 + k * 9; cyl(1.6, 1.8, 26, mat(0xf8f4ec, { roughness: .5 }), 18, nb, x, 15, 18); cyl(2.4, 2.4, 1.2, GOLD(), 18, nb, x, 28.6, 18); cyl(2.4, 2.4, 1.2, stone, 18, nb, x, 2.6, 18); }
  box(76, 3, 8, stone, .1, nb, 0, 30.5, 18); { const sh = new THREE.Shape(); sh.moveTo(-38, 0); sh.lineTo(38, 0); sh.lineTo(0, 12); sh.closePath(); const pd = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }), stone); pd.position.set(0, 32, 16); nb.add(pd); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16, 0, PI * 2, 0, PI / 2), GOLD()); dome.position.set(0, 30, -2); nb.add(dome); cyl(1, 1, 6, GOLD(), 10, nb, 0, 44, -2); sphere(1.6, GOLD(), nb, 0, 48, -2, 14, 10);
  const nbSign = textPlane(40, 4.6, 1600, 184, (c, w, h) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'KÖNIGSPALAST', w / 2, h / 2 + 8, 110, '#ffd23f'); }, .4); nbSign.position.set(0, 35.2, 19.2); nb.add(nbSign);
  box(14, 16, .6, mat(0x3a2a1a, { roughness: .5 }), .1, nb, 0, 8, 17.4); for (const s of [-1, 1]) box(6.6, 15, .3, mat(0x5a3a1a, { roughness: .4 }), .05, nb, s * 3.5, 7.6, 17.8);
  const BOARD = dynPlane(28, 18.7, 1200, 800, 1.1); BOARD.position.set(0, 17, 20.6); nb.add(BOARD); box(29.4, 20.1, .6, mat(0x1a1a22, { metalness: .5 }), .1, nb, 0, 17, 20.2);
  for (let k = 0; k < 2; k++) for (const s of [-1, 1]) { const fl = G(nb, s * 44, 0, 20 + k * 8); cyl(.2, .2, 18, mat(0xd8d8d8, { metalness: .6 }), 8, fl, 0, 9, 0); const f = box(4, 2.6, .1, mat([0x1a1a1a, 0xd8202a, 0xffd23f][(k + (s > 0)) % 3]), 0, fl, 2, 16.4, 0); }
  shadow(g); bake(g);
  KRONE(nb); return { g, LAMPS, BOARD, NB: nb }; }

// =====================================================================================================
// KÖNIGIN — palacio, sala del trono, escalera secreta, mundo subterráneo y atrezo
// =====================================================================================================
const GEM = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .08, metalness: .2 });
// corona: aro dorado con puntas, piedras de colores y bolitas; s = escala (en la cabeza de un personaje: s ≈ .55, y ≈ 1.45)
export function crown(parent, s = 1, o = {}) { const g = G(parent); g.scale.setScalar(s); const gm = GOLD();
  cyl(1.05, 1.0, .5, gm, 24, g, 0, .25, 0); cyl(1.08, 1.08, .12, gm, 24, g, 0, .02, 0);
  for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2, t = new THREE.Mesh(new THREE.ConeGeometry(.24, k % 2 ? .7 : 1.05, 4), gm); t.position.set(Math.sin(a) * .98, .5 + (k % 2 ? .35 : .52), Math.cos(a) * .98); g.add(t);
    sphere(.12, gm, g, Math.sin(a) * .98, k % 2 ? 1.25 : 1.6, Math.cos(a) * .98, 8, 6); sphere(.16, GEM([0xd8203a, 0x2a8ad8, 0x2ab86a, 0xe86ad8][k % 4]), g, Math.sin(a) * 1.06, .26, Math.cos(a) * 1.06, 10, 8); }
  if (o.big) { const c = sphere(.36, GEM(0xd8203a), g, 0, .75, 1.04, 12, 10); c.scale.z = .5; }
  return shadow(g); }
// cetro: vara dorada con anillos, bola de rubí y cruz pequeña
export function scepter(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const gm = GOLD(); cyl(.12, .14, 4.2, gm, 10, g, 0, 2.1, 0);
  for (const y of [.6, 2.2, 3.8]) cyl(.22, .22, .18, gm, 12, g, 0, y, 0); sphere(.5, GEM(0xd8203a), g, 0, 4.6, 0, 16, 12); cyl(.35, .35, .12, gm, 14, g, 0, 4.18, 0); box(.12, .6, .12, gm, .02, g, 0, 5.3, 0); box(.4, .12, .12, gm, .02, g, 0, 5.35, 0); return shadow(g); }
// lanza de la guardia: asta de madera, punta de acero y borla roja
export function speer(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); cyl(.09, .09, 7, mat(0x6a4224, { roughness: .6 }), 8, g, 0, 3.5, 0);
  const t = new THREE.Mesh(new THREE.ConeGeometry(.28, 1.2, 4), mat(0xd8dce4, { metalness: .9, roughness: .18 })); t.position.y = 7.6; g.add(t); cyl(.22, .22, .2, GOLD(), 8, g, 0, 6.95, 0); sphere(.3, mat(0xc81e2a, { roughness: .9 }), g, 0, 6.6, 0, 8, 6); return shadow(g); }
// Polaroid: marco blanco con la foto del bisabuelo en el trono (dibujada; colores vivos)
export const POLAT = canvasTex(360, 430, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); const x0 = 24, y0 = 24, pw = w - 48, ph = 312;
  const bg = c.createLinearGradient(0, y0, 0, y0 + ph); bg.addColorStop(0, '#7a1a2a'); bg.addColorStop(1, '#3a0a14'); c.fillStyle = bg; c.fillRect(x0, y0, pw, ph);
  c.fillStyle = '#e8b830'; for (let i = 0; i < 6; i++) c.fillRect(x0 + 10 + i * 54, y0, 8, ph);   // columnas doradas
  c.fillStyle = '#c81e2a'; c.fillRect(x0 + pw / 2 - 40, y0 + ph - 60, 80, 60);
  const cx = x0 + pw / 2, cy = y0 + 70;   // trono
  c.fillStyle = '#f0c030'; c.fillRect(cx - 70, cy - 30, 140, 240); c.fillStyle = '#b81830'; c.fillRect(cx - 52, cy - 12, 104, 200);
  // rey (bloques): cabeza, corona, traje azul marino con banda roja, capa
  c.fillStyle = '#c81e2a'; c.fillRect(cx - 62, cy + 60, 124, 150); c.fillStyle = '#1e2a4a'; c.fillRect(cx - 42, cy + 70, 84, 92); c.fillStyle = '#d8203a'; c.save(); c.translate(cx, cy + 110); c.rotate(-.6); c.fillRect(-60, -7, 120, 14); c.restore();
  c.fillStyle = '#2a2a34'; c.fillRect(cx - 38, cy + 160, 30, 60); c.fillRect(cx + 8, cy + 160, 30, 60);
  c.fillStyle = '#f0c4a0'; c.fillRect(cx - 30, cy + 8, 60, 58); c.fillStyle = '#5a3418'; c.fillRect(cx - 32, cy + 2, 64, 16);
  c.fillStyle = '#1a1a1a'; c.fillRect(cx - 16, cy + 28, 7, 9); c.fillRect(cx + 9, cy + 28, 7, 9); c.fillStyle = '#5a3418'; c.fillRect(cx - 16, cy + 44, 32, 7);
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(cx - 30, cy + 2); for (let k = 0; k <= 4; k++) { c.lineTo(cx - 30 + k * 15, cy - (k % 2 ? 6 : 22)); } c.lineTo(cx + 30, cy + 2); c.closePath(); c.fill();
  c.fillStyle = '#d8203a'; c.beginPath(); c.arc(cx, cy - 4, 4, 0, 7); c.fill();
  const v = c.createRadialGradient(cx, y0 + ph / 2, 60, cx, y0 + ph / 2, 230); v.addColorStop(0, 'rgba(255,240,200,0)'); v.addColorStop(1, 'rgba(60,20,0,.35)'); c.fillStyle = v; c.fillRect(x0, y0, pw, ph);
  c.fillStyle = '#4a4a5a'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('König Elias I. — 1925', w / 2, y0 + ph + 52); });
export function polaroid(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.15), new THREE.MeshStandardMaterial({ map: POLAT, roughness: .5, side: THREE.DoubleSide })); p.userData.noOutline = true; g.add(p); box(1.84, 2.19, .03, mat(0xf4f2ea), .01, g, 0, 0, -.03); return g; }
// carta dorada del palacio (sobre con sello de cera con corona) y la hoja abierta
const BRIEFT = canvasTex(400, 280, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#fff0a8'); gr.addColorStop(.5, '#f0c040'); gr.addColorStop(1, '#c89418'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#a87a10'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(w / 2, h * .55); c.lineTo(w, 0); c.stroke(); c.strokeRect(4, 4, w - 8, h - 8);
  c.fillStyle = '#b8142a'; c.beginPath(); c.arc(w / 2, h * .55, 46, 0, 7); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(w / 2 - 26, h * .55 + 14); for (let k = 0; k <= 4; k++) c.lineTo(w / 2 - 26 + k * 13, h * .55 - (k % 2 ? 4 : 20)); c.lineTo(w / 2 + 26, h * .55 + 14); c.closePath(); c.fill(); });
export function goldBrief(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.68), new THREE.MeshStandardMaterial({ map: BRIEFT, roughness: .25, metalness: .35, emissive: 0x3a2a00, emissiveIntensity: .25, side: THREE.DoubleSide })); p.userData.noOutline = true; g.add(p); return g; }
export const BRIEFTXT = canvasTex(420, 560, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8a820'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20); c.lineWidth = 3; c.strokeRect(26, 26, w - 52, h - 52);
  c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(w / 2 - 50, 120); for (let k = 0; k <= 4; k++) c.lineTo(w / 2 - 50 + k * 25, 120 - (k % 2 ? 20 : 54)); c.lineTo(w / 2 + 50, 120); c.closePath(); c.fill();
  const t = (s, y, sz, col = '#2a1a0a') => { c.fillStyle = col; c.font = `700 ${sz}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, w / 2, y); };
  t('KÖNIGLICHER PALAST', 160, 30, '#8a6a10'); t('PFLICHT!', 222, 50, '#c81e2a'); t('EHEFRAU-', 292, 46); t('ZUTEILUNG', 344, 46); t('MORGEN', 418, 40, '#1a3a8a'); t('9:00 UHR', 470, 50, '#1a3a8a');
  c.fillStyle = '#b8142a'; c.beginPath(); c.arc(w - 80, h - 70, 30, 0, 7); c.fill(); });
export function briefOffen(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.8), new THREE.MeshStandardMaterial({ map: BRIEFTXT, roughness: .7, side: THREE.DoubleSide })); p.userData.noOutline = true; g.add(p); return g; }
// Thermomix: base blanca con pantalla (texto dinámico), vaso de acero con tapa y rueda
export function thermomix(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const wh = mat(0xf4f4f2, { roughness: .25 }), st = mat(0xd8dce2, { metalness: .9, roughness: .15 });
  box(2.6, 1.6, 2.6, wh, .3, g, 0, .8, 0); box(2.4, .5, 1.2, wh, .2, g, 0, .5, 1.4); const scr = dynPlane(.9, .5, 180, 100, 1.1); scr.position.set(-.35, .68, 2.02); scr.rotation.x = -.5; g.add(scr);
  const knob = cyl(.28, .28, .16, mat(0x2a2a30, { roughness: .4 }), 18, g, .6, .66, 2.0); knob.rotation.x = PI / 2 - .5; cyl(.95, .8, 2.1, st, 24, g, 0, 2.65, 0); cyl(1.0, 1.0, .22, mat(0x9aa0a8, { metalness: .8, roughness: .2 }), 24, g, 0, 3.75, 0);
  const lid = cyl(.3, .3, .3, wh, 12, g, 0, 3.95, 0); const hd = box(.3, 1.4, .4, wh, .1, g, 1.05, 2.7, 0); g.userData = { scr, lid, knob }; return shadow(g); }
// monitor de ecografía con tres bebés
export const ECOT = canvasTex(400, 300, (c, w, h) => { c.fillStyle = '#05060a'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.moveTo(w / 2, 20); c.arc(w / 2, 20, 270, .55, PI - .55); c.closePath(); c.clip();
  const g = c.createRadialGradient(w / 2, 20, 20, w / 2, 20, 270); g.addColorStop(0, '#3a3a3a'); g.addColorStop(1, '#141414'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = RNG(5); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,255,255,${r() * .12})`; c.fillRect(r() * w, r() * h, 2, 2); }
  for (const [x, y] of [[120, 150], [205, 210], [290, 150]]) { c.fillStyle = '#0a0a0a'; c.beginPath(); c.ellipse(x, y, 58, 50, 0, 0, 7); c.fill(); c.fillStyle = '#d8d8d0'; c.beginPath(); c.arc(x - 10, y - 12, 22, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + 14, y + 12, 26, 18, .5, 0, 7); c.fill(); c.fillRect(x - 30, y + 14, 16, 6); }
  c.restore(); c.fillStyle = '#7ae0ff'; c.font = `700 22px ${FONT}`; c.textAlign = 'left'; c.fillText('PAPA • 32. WOCHE', 14, h - 16); });
export function ultraschall(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); cyl(.15, .15, 6, mat(0xc8ccd4, { metalness: .7 }), 8, g, 0, 3, 0); cyl(1.2, 1.2, .2, mat(0x8a8e96, { metalness: .6 }), 16, g, 0, .1, 0);
  box(5.4, 4.2, .5, mat(0xe8eaee, { roughness: .3 }), .2, g, 0, 7.6, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 3.6), new THREE.MeshStandardMaterial({ map: ECOT, emissive: 0xffffff, emissiveMap: ECOT, emissiveIntensity: .9, roughness: .3 })); p.position.set(0, 7.6, .27); p.userData.noOutline = true; g.add(p); return shadow(g); }
// atril con corona y micro; banner arriba (texto)
export function atril(parent, text = 'PRÄSIDENTIN') { const g = G(parent); const wd = mat(0x6a2a1a, { roughness: .45 }); box(3.4, 4.2, 2.2, wd, .15, g, 0, 2.1, 0); const t = box(4, .3, 2.6, wd, .1, g, 0, 4.35, 0); t.rotation.x = -.15;
  const em = textPlane(2.4, 2.4, 160, 160, (c, w, h) => { c.fillStyle = '#1a2a6a'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, 7); c.fill(); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + k * PI / 5, r = k % 2 ? 22 : 52; c.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } c.closePath(); c.fill(); }); em.position.set(0, 2.5, 1.12); g.add(em);
  const mic = G(g, 0, 4.4, .6); cyl(.04, .04, 1.4, mat(0x2a2a30, { metalness: .6 }), 6, mic, 0, .6, 0).rotation.x = -.5; sphere(.18, mat(0x1a1a1e, { roughness: .6 }), mic, 0, 1.2, .35, 10, 8);
  return shadow(g); }
export function banner(text, w = 24, h = 4.4, bg = '#1a2a6a', fg = '#ffd23f') { return textPlane(w, h, Math.round(w * 60), Math.round(h * 60), (c, W_, H_) => { c.fillStyle = bg; c.fillRect(0, 0, W_, H_); c.strokeStyle = fg; c.lineWidth = 10; c.strokeRect(8, 8, W_ - 16, H_ - 16);
  c.fillStyle = '#c81e2a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40 + i * 18, H_ / 2); c.lineTo(52 + i * 18, H_ / 2 - 14); c.lineTo(64 + i * 18, H_ / 2); c.fill(); }
  txt(c, text, W_ / 2, H_ / 2 + 4, H_ * .52, fg, '#0a0a20', 10); }, .25); }
// cochecito de bebé (capota, cesto, ruedas, asa)
export function kinderwagen2(parent, col = 0x2a6ad8) { const g = G(parent); const m = mat(col, { roughness: .5 }), dk = mat(0x1a1a1e, { roughness: .5 });
  box(3.2, 1.6, 2.2, m, .5, g, 0, 2.4, 0); const hood = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 10, 0, PI, 0, PI / 2), m); hood.position.set(-1.0, 3.1, 0); hood.rotation.z = PI / 2; hood.scale.set(1, 1, 1.0); g.add(hood);
  for (const x of [-1.2, 1.2]) for (const z of [-1, 1]) { const w = cyl(.55, .55, .25, dk, 14, g, x, .55, z * 1.1); w.rotation.x = PI / 2; } cyl(.06, .06, 2.6, dk, 6, g, 1.6, 3.2, 0).rotation.z = .5; const hdl = cyl(.08, .08, 2.2, dk, 6, g, 2.2, 4.3, 0); hdl.rotation.x = PI / 2; return shadow(g); }
// pañal, sartén con tortita, fregona, portátil con gráfica que sube
export function windel(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); box(1.6, .35, 1.2, mat(0xffffff, { roughness: .9 }), .15, g, 0, 0, 0); for (const x of [-.75, .75]) box(.3, .1, .5, mat(0x7ad0ff), .04, g, x, .1, .3); sphere(.18, mat(0xffe08a), g, -.2, .2, .1, 8, 6); return g; }
export function pfanne(parent) { const g = G(parent); cyl(1.2, 1.0, .25, mat(0x2a2a30, { metalness: .6, roughness: .3 }), 20, g, 0, 0, 0); const h = box(.25, .18, 2.2, mat(0x1a1a1e), .06, g, 0, .05, 2.2); const pc = cyl(.85, .85, .14, mat(0xe8b060, { roughness: .8 }), 18, null, 0, 0, 0); g.add(pc); pc.position.y = .2; g.userData.pc = pc; return shadow(g); }
export function mopp(parent) { const g = G(parent); cyl(.08, .08, 6, mat(0x2a6ad8, { roughness: .4 }), 8, g, 0, 3, 0); for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2; const f = box(.14, 1.1, .14, mat(0xf0ece0, { roughness: 1 }), .05, g, Math.cos(a) * .35, .45, Math.sin(a) * .35); f.rotation.set(Math.sin(a) * .4, 0, -Math.cos(a) * .4); } return shadow(g); }
export function laptop(parent, draw) { const g = G(parent); box(2.8, .14, 1.9, mat(0xc8ccd4, { metalness: .8, roughness: .25 }), .05, g, 0, .07, 0); const sc = G(g, 0, .1, -.92); sc.rotation.x = -.25; box(2.8, 1.9, .1, mat(0xc8ccd4, { metalness: .8, roughness: .25 }), .05, sc, 0, .95, 0);
  const p = dynPlane(2.6, 1.7, 260, 170, 1.0); p.position.set(0, .95, .06); sc.add(p); if (draw) p.userData.draw(draw); g.userData.scr = p; return shadow(g); }
// cuadro (retrato) con marco dorado y dibujo
export function retrato(parent, w, h, draw) { const g = G(parent); box(w + 1, h + 1, .4, GOLD(), .1, g, 0, 0, 0); const p = textPlane(w, h, Math.round(w * 40), Math.round(h * 40), draw, .1); p.position.z = .22; g.add(p); return g; }
const portraitQ = (skin, hair, dress, seed) => (c, w, h) => { const bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#3a1a2a'); bg.addColorStop(1, '#1a0a14'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.fillStyle = dress; c.fillRect(w * .2, h * .55, w * .6, h * .45); c.fillStyle = '#f4f0e8'; c.fillRect(w * .42, h * .55, w * .16, h * .12); c.fillStyle = hair; c.fillRect(w * .28, h * .2, w * .44, h * .4); c.fillStyle = skin; c.fillRect(w * .33, h * .26, w * .34, h * .28);
  c.fillStyle = '#1a1a1a'; c.fillRect(w * .4, h * .36, w * .05, h * .04); c.fillRect(w * .55, h * .36, w * .05, h * .04); c.fillStyle = '#c84a5a'; c.fillRect(w * .45, h * .46, w * .1, h * .025);
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(w * .3, h * .22); for (let k = 0; k <= 4; k++) c.lineTo(w * .3 + k * w * .1, h * (k % 2 ? .16 : .08)); c.lineTo(w * .7, h * .22); c.closePath(); c.fill(); };
const portraitK = (seed) => (c, w, h) => { const bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#2a2418'); bg.addColorStop(1, '#14100a'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.fillStyle = '#1e2a4a'; c.fillRect(w * .2, h * .55, w * .6, h * .45); c.fillStyle = '#c81e2a'; c.fillRect(w * .2, h * .6, w * .6, h * .05); c.fillStyle = ['#f0c4a0', '#e8b898', '#c68b5e'][seed % 3]; c.fillRect(w * .33, h * .26, w * .34, h * .28);
  c.fillStyle = '#4a2a14'; c.fillRect(w * .31, h * .22, w * .38, h * .07); c.fillStyle = '#1a1a1a'; c.fillRect(w * .4, h * .36, w * .05, h * .04); c.fillRect(w * .55, h * .36, w * .05, h * .04); c.fillStyle = '#4a2a14'; c.fillRect(w * .42, h * .45, w * .16, h * .03);
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(w * .3, h * .22); for (let k = 0; k <= 4; k++) c.lineTo(w * .3 + k * w * .1, h * (k % 2 ? .16 : .08)); c.lineTo(w * .7, h * .22); c.closePath(); c.fill(); };
// trono: marco dorado, terciopelo rojo, respaldo alto con corona, reposabrazos; mira a +z; asiento a y = 3.6
export function thron(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const gm = GOLD(), vel = mat(0xb8142a, { roughness: .85 });
  box(6, 3.2, 5, gm, .3, g, 0, 1.6, 0); box(5, .8, 4.4, vel, .35, g, 0, 3.6, .2); box(6, 10, 1.2, gm, .3, g, 0, 7.2, -2.1); box(4.6, 8.4, .4, vel, .3, g, 0, 7.4, -1.4);
  for (const x of [-2.9, 2.9]) { box(.9, 2.2, 4.6, gm, .25, g, x, 4.6, 0); sphere(.6, gm, g, x, 5.9, 2.2, 12, 10); cyl(.5, .5, 1.4, gm, 10, g, x, 12.6, -2.1); sphere(.55, GEM(0xd8203a), g, x, 13.5, -2.1, 12, 10); }
  const cr = crown(g, 1.7); cr.position.set(0, 12.2, -2.1); return shadow(g); }
// sala del trono (X): alfombra roja a lo largo de z (z ∈ [-76, 40]); estrado al fondo (z ∈ [-100, -74], y = 3) con el trono en z = -86 sobre una losa que se desliza a -z
// y deja ver la escalera secreta (hueco x ∈ [-4, 4], z ∈ [-90, -80]); puertas en z = 46; columnas en x = ±22; lámparas de araña en x = 0.
export function thronsaal(scene, X) { const g = G(scene, X); const r = RNG(77);
  const marble = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#f2ece0' : '#e2d6c0'; c.fillRect(i * 64, j * 64, 64, 64); } c.strokeStyle = 'rgba(160,140,110,.25)'; c.lineWidth = 2; const rr = RNG(3); for (let k = 0; k < 18; k++) { c.beginPath(); c.moveTo(rr() * w, rr() * h); c.bezierCurveTo(rr() * w, rr() * h, rr() * w, rr() * h, rr() * w, rr() * h); c.stroke(); } });
  const flM = new THREE.MeshStandardMaterial({ map: rep(marble, 14, 34), roughness: .22, metalness: .05 });
  // suelo con hueco bajo el estrado
  plane(64, 122, flM, g, 0, 0, -15); plane(64, 30, flM, g, 0, 3.02, -89).visible = false;
  const carpetT = canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#b8142a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8b830'; c.fillRect(0, 0, 6, h); c.fillRect(w - 6, 0, 6, h); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < h; i += 8) c.fillRect(0, i, w, 2); });
  const cp = plane(10, 116, new THREE.MeshStandardMaterial({ map: rep(carpetT, 1, 12), roughness: .95 }), g, 0, .06, -18);
  // paredes
  const wallT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#eadcc0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ddcca8'; for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 * 32; x < w; x += 64) c.fillRect(x, y, 62, 30); });
  const wM = new THREE.MeshStandardMaterial({ map: rep(wallT, 10, 5), roughness: .8 });
  for (const s of [-1, 1]) { box(1, 40, 150, wM, 0, g, s * 32.5, 20, -28); box(1.6, 1.2, 150, GOLD(), .05, g, s * 31.8, 27, -28); box(1.6, 1.2, 150, GOLD(), .05, g, s * 31.8, 2, -28); }
  box(66, 40, 1, wM, 0, g, 0, 20, -103.5); box(66, 1, 150, mat(0x5a5230, { roughness: .8 }), 0, g, 0, 40, -28);
  for (let k = 0; k < 13; k++) box(64, 1.2, 1.4, GOLD(), .05, g, 0, 39.2, -98 + k * 12);
  // pared de las puertas (z = 46) con hueco y dos hojas que se abren; luz de día detrás
  for (const s of [-1, 1]) box(26, 40, 1, wM, 0, g, s * 19.5, 20, 46.5); box(14, 22, 1, wM, 0, g, 0, 29, 46.5);
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9ac8f0'); g.addColorStop(.6, '#dcecf8'); g.addColorStop(.62, '#c8bca8'); g.addColorStop(1, '#a89c88'); c.fillStyle = g; c.fillRect(0, 0, w, h); }), emissive: 0xffffff, emissiveMap: null, emissiveIntensity: .0, roughness: 1 })); outside.material.emissiveMap = outside.material.map; outside.material.emissiveIntensity = .55; outside.position.set(0, 10, 52); outside.rotation.y = PI; outside.userData.noOutline = true; g.add(outside);
  const DOORS = []; for (const s of [-1, 1]) { const p = G(g, s * 7, 0, 46.2); const d = box(7, 18, .8, mat(0x7a4a24, { roughness: .5 }), .1, p, -s * 3.5, 9, 0); for (let k = 0; k < 3; k++) box(5, 4.4, .3, mat(0x5a3418, { roughness: .5 }), .1, p, -s * 3.5, 3.4 + k * 5.6, -.5); sphere(.4, GOLD(), p, -s * 6.2, 9, -.6, 10, 8); DOORS.push(p); }
  // columnas
  for (let k = 0; k < 11; k++) for (const s of [-1, 1]) { const z = -70 + k * 11; const c = G(g, s * 22, 0, z); cyl(1.7, 1.9, 34, mat(0xf8f4ec, { roughness: .4 }), 20, c, 0, 17, 0); cyl(2.6, 2.6, 1.4, GOLD(), 20, c, 0, 34.5, 0); cyl(2.4, 2.6, 1.2, mat(0xf0e8d8), 20, c, 0, .6, 0); box(5, 1, 5, GOLD(), .1, c, 0, 35.6, 0); }
  // ventanas altas con luz
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const z = -64 + k * 20; const wn = new THREE.Mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshStandardMaterial({ color: 0xcfe6ff, emissive: 0xbcdcff, emissiveIntensity: .8 })); wn.position.set(s * 31.9, 28, z); wn.rotation.y = -s * PI / 2; wn.userData.noOutline = true; g.add(wn); box(.6, 11, 7, GOLD(), .05, g, s * 32, 28, z).scale.x = .5; }
  // estandartes rojos con corona y retratos de reinas
  const bannerT = canvasTex(128, 320, (c, w, h) => { c.fillStyle = '#a8102a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8b830'; c.fillRect(0, 0, w, 14); c.beginPath(); c.moveTo(0, h - 40); c.lineTo(w / 2, h); c.lineTo(w, h - 40); c.lineTo(w, h - 54); c.lineTo(w / 2, h - 14); c.lineTo(0, h - 54); c.fill(); c.beginPath(); c.moveTo(30, 150); for (let k = 0; k <= 4; k++) c.lineTo(30 + k * 17, 150 - (k % 2 ? 14 : 42)); c.lineTo(98, 150); c.closePath(); c.fill(); c.fillRect(30, 150, 68, 14); });
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const z = -54 + k * 20; const b = new THREE.Mesh(new THREE.PlaneGeometry(5, 12.5), new THREE.MeshStandardMaterial({ map: bannerT, roughness: .9, side: THREE.DoubleSide })); b.position.set(s * 31.7, 15, z + 10); b.rotation.y = -s * PI / 2; b.userData.noOutline = true; g.add(b); }
  const QS = [['#f0c4a0', '#e8c060', '#7a1a8a'], ['#c68b5e', '#1a1a1a', '#1a5a8a'], ['#f4d0b8', '#b85a2a', '#1a7a4a']];
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const p = retrato(g, 6, 8, portraitQ(...QS[(k + (s > 0)) % 3], k)); p.position.set(s * 31.6, 16, -84 + k * 6 - (k ? 0 : 0) + 0); p.rotation.y = -s * PI / 2; p.position.z = -88 + k * 6.6; }
  // gran estandarte detrás del trono
  { const b = new THREE.Mesh(new THREE.PlaneGeometry(16, 30), new THREE.MeshStandardMaterial({ map: bannerT, roughness: .9 })); b.position.set(0, 21, -102.9); b.userData.noOutline = true; g.add(b); box(18, 1, 1, GOLD(), .1, g, 0, 36.4, -102.6); }
  // estrado (y = 3) con escalones; hueco del pasadizo x ∈ [-4, 4], z ∈ [-90, -80]
  const st = mat(0xf2ece0, { roughness: .3 }), rd = new THREE.MeshStandardMaterial({ map: rep(carpetT, 1, 2), roughness: .95 });
  for (let k = 0; k < 3; k++) { box(34 - k * 2, 1, 2.2, st, .05, g, 0, .5 + k, -73.9 - k * 2.2); box(10, .06, 2.2, rd, 0, g, 0, 1.03 + k, -73.9 - k * 2.2); }
  const top = 2.5, zt0 = -80.5, zt1 = -103;   // plataforma de y = 0 a 3 entre z = -80.5 y -103, con hueco
  box(30, 3, 2.4 + .1, st, .05, g, 0, 1.5, -79.3); // borde delantero (z -78.1 a -80.5)
  box(13, 3, 22.5, st, .05, g, -10.5, 1.5, -91.75); box(13, 3, 22.5, st, .05, g, 10.5, 1.5, -91.75); const BACK = box(8, 3, 12.5, st, .05, g, 0, 1.5, -96.75);
  for (const s of [-1, 1]) box(1, .2, 22, GOLD(), .02, g, s * 4.3, 3.05, -91.5);
  const SLAB = G(g, 0, 0, -85.25); box(8, 3, 9.5, st, .05, SLAB, 0, 1.5, 0); box(8, .08, 9.5, rd, 0, SLAB, 0, 3.04, 0); const TH = thron(SLAB, .9); TH.position.set(0, 3, -1.2);
  // pasadizo: pozo con paredes de piedra y escalera que baja hacia -z, antorchas
  const stoneT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#6a5a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a4a3a'; for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 * 20; x < w; x += 40) c.fillRect(x + 1, y + 1, 37, 21); });
  const sM = new THREE.MeshStandardMaterial({ map: rep(stoneT, 2, 6), roughness: .95 });
  for (const s of [-1, 1]) box(.6, 46, 40, sM, 0, g, s * 4.3, -20, -100); box(8, 46, .6, sM, 0, g, 0, -20, -80.2);
  for (let k = 0; k < 24; k++) box(8, 1.1, 1.7, mat(0x8a7a64, { roughness: .9 }), .05, g, 0, 2.4 - (k + 1) * 1.1, -81.2 - k * 1.6);
  { const c = box(8.6, .8, 26.7, sM, 0, g, 0, -13, -114); c.rotation.x = -.6; }   // techo inclinado del pasadizo (bajo el estrado)
    const glowT = canvasTex(64, 64, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,150,40,0)'); gr.addColorStop(1, 'rgba(255,170,60,1)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(8, 16), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false })); glow.position.set(0, -20, -112); g.add(glow); glow.userData.noOutline = true;
  const TORCH = []; for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const t = G(g, s * 3.8, -1 - k * 6, -84 - k * 8.5); box(.3, 1.2, .3, mat(0x4a3220), .05, t, 0, 0, 0); const f = sphere(.35, glowM(0xff8a2a, 3), t, 0, .9, 0, 8, 6); f.scale.y = 1.6; TORCH.push(f); }
  // lámparas de araña
  const CHAND = []; for (let k = 0; k < 6; k++) { const c = G(g, 0, 31, -66 + k * 20); cyl(.08, .08, 8, GOLD(), 6, c, 0, 4, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, .22, 8, 32), GOLD()); ring.rotation.x = PI / 2; c.add(ring); const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, .18, 8, 24), GOLD()); ring2.rotation.x = PI / 2; ring2.position.y = 1.4; c.add(ring2);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; cyl(.12, .12, .7, mat(0xfff8e8), 6, c, Math.cos(a) * 3.4, .5, Math.sin(a) * 3.4); sphere(.22, glowM(0xffd890, 2.2), c, Math.cos(a) * 3.4, 1.05, Math.sin(a) * 3.4, 8, 6); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; sphere(.2, glowM(0xffd890, 2.2), c, Math.cos(a) * 1.8, 1.9, Math.sin(a) * 1.8, 8, 6); } sphere(.5, mat(0xe8f4ff, { roughness: .05, metalness: .3, transparent: true, opacity: .8 }), c, 0, -.6, 0, 12, 10); CHAND.push(c); }
  // macetas con plantas y jarrones junto a las columnas
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const v = G(g, s * 27, 0, -60 + k * 22); cyl(1.2, .9, 2.4, mat(0x1a4a8a, { roughness: .3 }), 14, v, 0, 1.2, 0); for (let i = 0; i < 6; i++) sphere(1 + r() * .4, mat([0x2e6a26, 0x3a7a2e][i % 2], { roughness: .9 }), v, (r() - .5) * 1.6, 3 + r() * 1.4, (r() - .5) * 1.6, 8, 6); }
  shadow(g); return { g, SLAB, TH, DOORS, CHAND, TORCH, glow, outside, BACK }; }
// mundo subterráneo (X): túnel de piedra con antorchas (z de 0 a -60) y cámara redonda (centro (0, 0, -95), radio 30) con la estatua gigante de un rey,
// retratos de reyes, trono viejo con polvo y telarañas, coronas por el suelo y una lápida «DIE WAHRE GESCHICHTE».
export function unterwelt(scene, X) { const g = G(scene, X); const r = RNG(91);
  const stoneT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#5a4c3e'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a5a48'; for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 * 20; x < w; x += 40) c.fillRect(x + 1, y + 1, 37, 21); const rr = RNG(4); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(0,0,0,${rr() * .2})`; c.fillRect(rr() * w, rr() * h, 3, 3); } });
  const sM = new THREE.MeshStandardMaterial({ map: rep(stoneT, 6, 3), roughness: .95 }), fM = new THREE.MeshStandardMaterial({ map: rep(stoneT, 4, 20), roughness: .95 });
  plane(12, 70, fM, g, 0, 0, -30); for (const s of [-1, 1]) box(1, 14, 70, sM, 0, g, s * 6.5, 7, -30); box(14, 1, 70, sM, 0, g, 0, 14, -30);
  box(14, 14, 1, sM, 0, g, 0, 7, 4.5); for (let s = 0; s < 4; s++) box(12, 1, 1.4, mat(0x7a6a58, { roughness: .9 }), .05, g, 0, .5 + s, 3.4 - s * .0 - s * 1.2 + 0); // fondo del túnel: muro y escalones
  for (let k = 0; k < 10; k++) box(14, 1.2, 1.2, mat(0x4a3a2a, { roughness: .9 }), .05, g, 0, 13.4, -2 - k * 7);
  const TORCH = []; for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const t = G(g, s * 5.8, 7, -6 - k * 12); box(.4, 1.6, .4, mat(0x4a3220), .05, t, 0, 0, 0); const f = sphere(.4, glowM(0xff8a2a, 3), t, 0, 1.1, 0, 8, 6); f.scale.y = 1.6; TORCH.push(f); }
  // cámara
  const ch = G(g, 0, 0, -95); const cyl0 = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 46, 40, 1, true), new THREE.MeshStandardMaterial({ map: rep(stoneT, 16, 5), roughness: .95, side: THREE.BackSide })); cyl0.position.y = 23; ch.add(cyl0);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 40), new THREE.MeshStandardMaterial({ map: rep(stoneT, 10, 10), roughness: .9 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; ch.add(fl); fl.userData.noOutline = true;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(30, 40, 12, 0, PI * 2, 0, PI / 2), new THREE.MeshStandardMaterial({ map: rep(stoneT, 16, 4), roughness: .95, side: THREE.BackSide })); dome.position.y = 46; ch.add(dome);
  const KS = G(ch, 0, 0, -16); cyl(7, 8, 4, mat(0x7a6a58, { roughness: .8 }), 20, KS, 0, 2, 0);   // pedestal; la estatua del rey se añade en el reparto (dorada)
  const tafel = textPlane(10, 4, 600, 240, (c, w, h) => { c.fillStyle = '#4a4036'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8a040'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'DIE WAHRE', w / 2, 80, 70, '#f0c040'); txt(c, 'GESCHICHTE', w / 2, 170, 70, '#f0c040'); }, .2); tafel.position.set(0, 2.2, -11.9); ch.add(tafel);
  for (let k = 0; k < 8; k++) { const a = PI + (k - 3.5) * .3; const p = retrato(ch, 5, 7, portraitK(k)); p.position.set(Math.sin(a) * 29.2, 14, Math.cos(a) * 29.2 - 0); p.lookAt(0, 14, 0); p.position.z += 0; }
  for (let k = 0; k < 12; k++) { const c = crown(ch, .7 + r() * .3); c.position.set((r() - .5) * 30, .1, -2 + (r() - .5) * 20); c.rotation.set(r() * .5, r() * 6, r() * .4); }
  const oldT = thron(ch, .8); oldT.position.set(14, 0, -6); oldT.rotation.y = -.7; oldT.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.multiplyScalar(.55); } });
  for (let k = 1; k < 10; k++) { const a = k / 10 * PI * 2; const t = G(ch, Math.sin(a) * 28.5, 9, Math.cos(a) * 28.5); box(.5, 2, .5, mat(0x4a3220), .05, t, 0, 0, 0); const f = sphere(.5, glowM(0xff8a2a, 3), t, 0, 1.4, 0, 8, 6); f.scale.y = 1.6; TORCH.push(f); }
  shadow(g); return { g, TORCH, CH: ch, KS }; }
// estatua: convierte un personaje en estatua dorada (material dorado para todo menos lo que ya brilla)
export function goldify(ch, col = 0xffc83a) { const gm = mat(col, { metalness: .9, roughness: .2, emissive: 0x3a2400, emissiveIntensity: .2 }); ch.root.traverse(m => { if (m.isMesh && !(m.material && m.material.isMeshBasicMaterial)) m.material = gm; }); ch.setFace = () => {}; return ch; }
// remate del palacio: corona dorada sobre la cúpula y banderas rojas
function KRONE(nb) { const c = crown(nb, 4.2, { big: true }); c.position.set(0, 47, -2); for (const s of [-1, 1]) { const f = G(nb, s * 30, 30, 10); cyl(.2, .2, 12, mat(0xd8d8d8, { metalness: .6 }), 8, f, 0, 6, 0); const fl = box(5, 3.2, .1, mat(0xc81e2a), 0, f, 2.6, 10.2, 0); } }
// la reina dorada de la plaza: pedestal; la estatua (personaje dorado) se pone encima en el reparto
export function sockel(parent, x, z) { const g = G(parent, x, 0, z); cyl(6, 6.6, 2, mat(0xe8e0d0, { roughness: .5 }), 28, g, 0, 1, 0); box(7, 6, 7, mat(0xf2ece0, { roughness: .5 }), .2, g, 0, 5, 0); cyl(5, 5, .6, GOLD(), 24, g, 0, 8.3, 0);
  const pl = textPlane(5.6, 1.6, 280, 80, (c, w, h) => { c.fillStyle = '#c89418'; c.fillRect(0, 0, w, h); txt(c, 'KÖNIGIN', w / 2, h / 2 + 3, 50, '#3a2400'); }, .2); pl.position.set(0, 5.4, 3.52); g.add(pl); return shadow(g); }
