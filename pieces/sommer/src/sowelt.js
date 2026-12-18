// SOMMER — mundo propio: Sonnenfeld, un pueblo alemán en un verano que dura cinco años.
// Schultor (X+0): Grundschule de ladrillo con reloj, verja de hierro cerrada con cadena, mesa con mantel de cuadros y DOS tarros:
//   izquierda «NICHT BEREIT», derecha «BEREIT» (piedras dentro: nivel ajustable), pizarra «SOMMER · JAHR 5», girasoles, toalla de rayas de cabina.
// Freibad (X+0): piscina con calles, agua animada, Sprungturm de 27 peldaños con trampolín, silla del socorrista sobre arena, kiosco «EIS»,
//   cartel «SPRINGEN VERBOTEN», sombrillas, toallas, tumbonas, valla, casas detrás.
// See (X+0): lago con olas que suben por la arena mojada, embarcadero con el barco «DANKE», las tres villas del heladero en la otra orilla.
// Klasse, Flur (buzón RÜCKGABE), Kaltenbrunn (nieve). Todo en grupos que se muestran con use().
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt, tree, bench } from './props.js';
import { giebelHaus, room } from './xwelt.js';
import { shade, glowM } from './vwelt.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#5aa83e', ['#4a9a34', '#68b44c', '#52a03a', '#74bc56', '#448c30', '#7cc45e'], 5200, 2, 1);
const sandT = (a = '#e8d4a0') => noiseTex(a, ['#dcc690', '#f0dcac', '#d4bc84', '#e4cc98'], 4200, 2, 1);
const stripesT = (cols, n = 8, vert = true) => canvasTex(128, 128, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; vert ? c.fillRect(i * w / n, 0, w / n + 1, h) : c.fillRect(0, i * h / n, w, h / n + 1); } });
const checkT = (a, b, n = 8) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); c.fillStyle = a; c.globalAlpha = .55; for (let i = 0; i < n; i++) { c.fillRect(i * w / n, 0, w / n / 2, h); c.fillRect(0, i * h / n, w, h / n / 2); } c.globalAlpha = 1; });
const label = (w, h, pw, ph, fn) => textPlane(w, h, pw, ph, fn);
export const UPD = [];   // funciones update(T) de agua, olas, banderas

// ---------- árboles cansados: copas enormes y cargadas, hojas que «cuelgan» ----------
const leafM = [0x3e8a2e, 0x4a9634, 0x579e3a, 0x6aa840].map(c => mat(c, { roughness: .9, flatShading: true }));
export const LEAVES = [];   // racimos de hojas que caen al final (se animan desde main)
export function muedeBaum(p, x, z, s = 1, seed = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed);
  cyl(.6, .9, 8, mat(0xffffff, { map: noiseTex('#6b4a2e', ['#5a3820', '#7a5030'], 600, 2, 1) }), 8, g, 0, 4, 0).rotation.z = (r() - .5) * .12;
  const crown_ = G(g, 0, 9, 0); crown_.userData.crown = true;
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + r(), d = 1.5 + r() * 2.2; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4 + r() * 1.3, 1), leafM[i % 4]); b.position.set(Math.cos(a) * d, (r() - .7) * 2.2, Math.sin(a) * d); b.scale.y = .85; b.castShadow = true; crown_.add(b); }
  // hojas que cuelgan hacia abajo (cansadas)
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + r(); const b = new THREE.Mesh(new THREE.ConeGeometry(.9, 2.6, 6), leafM[(i + 1) % 4]); b.rotation.x = PI; b.position.set(Math.cos(a) * 3.6, -2.4, Math.sin(a) * 3.6); crown_.add(b); }
  LEAVES.push(crown_); return g; }

// ---------- objetos ----------
// tarro de cristal con etiqueta y piedras dentro (nivel 0..1)
const jarLabel = t => canvasTex(512, 160, (c, w, h) => { c.fillStyle = '#f6ecd4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); c.font = '700 ' + (t.length > 7 ? 70 : 96) + 'px Cap, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a1a0e'; c.fillText(t, w / 2, h / 2 + 4); });
const pebbleM = [0x7a7672, 0x948e84, 0x5a5856, 0xa8a090, 0x86807a].map(c => mat(c, { roughness: .8, flatShading: true }));
export function stein(p) { const g = G(p); const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.32, 0), pebbleM[1]); m.scale.set(1.2, .75, 1); m.castShadow = true; g.add(m); return g; }
export function glas(p, text, x = 0, z = 0) { const g = G(p, x, 0, z); const R = 1.7, H = 3.6;
  const gm = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: .04, transparent: true, opacity: .26, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 32, 1, true), gm); body.position.y = H / 2; body.renderOrder = 3; g.add(body);
  const bot = cyl(R, R, .12, gm, 32, g, 0, .06, 0); bot.renderOrder = 3;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R * .96, .12, 8, 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .5 })); lip.rotation.x = PI / 2; lip.position.y = H; g.add(lip);
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.01, R * 1.01, 1.15, 32, 1, true, -1.0, 2.0), new THREE.MeshStandardMaterial({ map: jarLabel(text), roughness: .8, transparent: false })); lab.position.y = 2.3; g.add(lab);
  // piedras: 70 colocadas en capas; set(k) muestra las de abajo
  const PB = []; const r = RNG(text.length * 13 + 1); for (let i = 0; i < 120; i++) { const ly = Math.floor(i / 12), a = r() * 6.283, d = Math.sqrt(r()) * (R - .4); const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.24 + r() * .1, 0), pebbleM[i % 5]); m.scale.set(1.2, .7, 1); m.position.set(Math.cos(a) * d, .2 + ly * .26 + r() * .08, Math.sin(a) * d); m.rotation.set(r() * 3, r() * 3, r() * 3); g.add(m); PB.push(m); }
  g.set = k => PB.forEach((m, i) => m.visible = i < Math.round(k * PB.length)); g.set(0); g.body = body; g.R = R; g.H = H; return g; }
export function pizarra(p, x, y, z) { const g = G(p, x, y, z); const cv = document.createElement('canvas'); cv.width = 640; cv.height = 300; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  box(9.4, 4.6, .4, mat(0x7a4a2a, { roughness: .7 }), .1, g, 0, 0, 0); const s = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 3.9), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 })); s.position.z = .21; g.add(s);
  let last = ''; g.write = (a, b = '') => { const k = a + '|' + b; if (k === last) return; last = k; const c = cv.getContext('2d'); c.fillStyle = '#26382c'; c.fillRect(0, 0, 640, 300); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 30; c.beginPath(); c.moveTo(40, 60); c.lineTo(600, 90); c.stroke();
    c.font = '700 ' + (b ? 84 : 92) + 'px Cap, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f4f4ec'; c.fillText(a, 320, b ? 105 : 150); if (b) { c.fillStyle = '#ffe07a'; c.font = '700 96px Cap, sans-serif'; c.fillText(b, 320, 215); } tx.needsUpdate = true; };
  g.write('SOMMER', 'JAHR 5'); return g; }
// toalla de rayas colgada entre dos postes (cabina de votación)
export function vorhang(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const pm = mat(0xf4f4f4, { metalness: .4, roughness: .4 }); for (const s of [-1, 1]) cyl(.12, .12, 7, pm, 8, g, s * 3.2, 3.5, 0); cyl(.08, .08, 6.6, pm, 6, g, 0, 6.9, 0).rotation.z = PI / 2;
  const t = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 5.6, 12, 1), mat(0xffffff, { map: stripesT(['#2a6ad8', '#ffffff', '#ffd23f', '#ffffff'], 8), roughness: .9, side: THREE.DoubleSide })); const pos = t.geometry.attributes.position; for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 2.2) * .18); t.geometry.computeVertexNormals(); t.position.y = 4.0; t.castShadow = true; g.add(t); return g; }
export function sonnenblume(p, x, z, h = 6, s = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); cyl(.6, .45, 1.2, mat(0xb8582a, { roughness: .7 }), 10, g, 0, .6, 0); cyl(.08, .1, h, mat(0x3a8a2a), 6, g, 0, h / 2, 0);
  for (const [y, a] of [[h * .4, .6], [h * .6, -.8]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.6, 8, 6), mat(0x4a9a34)); l.scale.set(1.4, .2, .7); l.position.set(Math.cos(a) * .6, y, Math.sin(a) * .6); l.rotation.y = a; g.add(l); }
  const hd = G(g, 0, h, .2); hd.rotation.x = .35; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; const pt = new THREE.Mesh(new THREE.SphereGeometry(.42, 8, 6), mat(0xffc81a, { roughness: .6 })); pt.scale.set(.5, 1.3, .2); pt.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0); pt.rotation.z = a - PI / 2; hd.add(pt); } const ctr = cyl(.75, .75, .3, mat(0x5a3418, { roughness: 1 }), 16, hd, 0, 0, .05); ctr.rotation.x = PI / 2; return g; }
export function buch(p, title = 'TIERE IM WINTER', col = '#7a9ab8') { const g = G(p); const cov = canvasTex(256, 340, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, 0, w, h); // descolorido por el sol
    c.fillStyle = '#f4f8ff'; c.beginPath(); c.arc(w / 2, 205, 62, 0, 7); c.fill(); c.fillStyle = '#e8eef4'; c.beginPath(); c.arc(w / 2 - 34, 150, 22, 0, 7); c.arc(w / 2 + 34, 150, 22, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(w / 2 - 18, 195, 6, 0, 7); c.arc(w / 2 + 18, 195, 6, 0, 7); c.fill();
    c.font = '700 34px Cap, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#1a2a4a'; const ws = title.split(' '); if (ws.length > 2) { c.fillText(ws.slice(0, -2).join(' '), w / 2, 46); c.fillText(ws.slice(-2).join(' '), w / 2, 86); } else c.fillText(title, w / 2, 60);
    for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect((i * 53) % w, (i * 97) % h, 3, 3); } c.fillStyle = 'rgba(240,220,170,.28)'; c.fillRect(0, 0, w, h); });
  const cm = mat(0xffffff, { map: cov, roughness: .8 }), pm = mat(0xf8f0dc, { roughness: 1 }), sp = mat(0x5a7a98, { roughness: .8 });
  box(2.2, 2.9, 1.0, [pm, sp, pm, pm, cm, sp].map(m => m), .05, g, 0, 0, 0); return g; }
export function taschenlampe(p) { const g = G(p); cyl(.18, .22, 1.3, mat(0x2a2a30, { metalness: .5, roughness: .4 }), 10, g, 0, 0, 0).rotation.x = PI / 2; const lens = cyl(.28, .22, .3, glowM(0xfff4c8, 3), 12, g, 0, 0, .75); lens.rotation.x = PI / 2; return g; }
export function tasse(p, col = 0xd8282a) { const g = G(p); cyl(.42, .36, .85, mat(col, { roughness: .35 }), 16, g, 0, .42, 0); const k = new THREE.Mesh(new THREE.TorusGeometry(.24, .07, 6, 12), mat(col, { roughness: .35 })); k.position.set(.48, .45, 0); g.add(k); cyl(.37, .37, .04, mat(0x3a2010, { roughness: .2 }), 16, g, 0, .78, 0); return g; }
export function wassereis(p) { const g = G(p); const cols = [0xd8202a, 0xffffff, 0x2a6ad8]; for (let i = 0; i < 3; i++) cyl(.3 - i * .04, .34 - i * .04, .55, mat(cols[i], { roughness: .3 }), 12, g, 0, .3 + i * .5, 0); const tip = new THREE.Mesh(new THREE.ConeGeometry(.2, .4, 10), mat(0x2a6ad8, { roughness: .3 })); tip.position.y = 1.65; g.add(tip); box(.12, 1.0, .05, mat(0xe8c890), .02, g, 0, -.4, 0); return g; }
export function eisstiel(p) { return box(.14, 1.1, .04, mat(0xe8c890, { roughness: .8 }), .03, G(p), 0, 0, 0).parent; }
export function brotdose(p) { const g = G(p); box(1.8, .9, 1.2, mat(0x2ab86a, { roughness: .4 }), .2, g, 0, .45, 0); box(1.84, .14, 1.24, mat(0x1a8a4a), .05, g, 0, .92, 0); return g; }
export function stock(p) { const g = G(p); const s = cyl(.06, .09, 3.4, mat(0x8a5a32, { roughness: .9 }), 6, g, 0, 1.7, 0); s.rotation.z = .05; return g; }
export function handtuch(p, a = '#d8202a', b = '#ffffff') { const g = G(p); box(4.6, .08, 2.4, mat(0xffffff, { map: stripesT([a, b], 6), roughness: 1 }), .03, g, 0, .04, 0); return g; }
export function koffer(p) { const g = G(p); box(2.6, 1.8, 1.0, mat(0x8a2a2a, { roughness: .5 }), .15, g, 0, .9, 0); cyl(.08, .08, .9, mat(0x2a2a2a), 6, g, 0, 2.0, 0).rotation.z = PI / 2; return g; }
export function wespe(p) { const g = G(p); const b = sphere(.22, mat(0xffc81a, { roughness: .4 }), g, 0, 0, 0, 10, 8); b.scale.set(.8, .8, 1.4); for (const z of [-.1, .12]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.18, .05, 6, 12), mat(0x1a1a1a)); r.position.z = z; g.add(r); } sphere(.13, mat(0x1a1a1a), g, 0, .02, .32, 8, 6);
  const wm = new THREE.MeshBasicMaterial({ color: 0xeaf6ff, transparent: true, opacity: .6, side: THREE.DoubleSide }); g.wings = []; for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.5, .26), wm); w.position.set(s * .25, .18, 0); g.add(w); g.wings.push(w); } return g; }
export function sonnencreme(p) { const g = G(p); box(.8, 1.6, .45, mat(0xffd23f, { roughness: .35 }), .2, g, 0, .8, 0); cyl(.2, .2, .35, mat(0xff6a1a), 8, g, 0, 1.75, 0); const l = label(.7, .9, 140, 180, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); txt(c, 'SONNEN', w / 2, 30, 26, '#ff6a1a'); txt(c, 'CREME', w / 2, 58, 26, '#ff6a1a'); txt(c, 'Nicht', w / 2, 110, 26, '#1a1a1a'); txt(c, 'schlucken', w / 2, 140, 24, '#1a1a1a'); }); l.position.set(0, .8, .24); g.add(l); return g; }
// estatua del niño desconocido: sin cara, sobre pedestal, palitos de helado a sus pies
export function statue(p, x, z) { const g = G(p, x, 0, z); const st = mat(0xc8c4b8, { roughness: .85 }), st2 = mat(0xa8a49a, { roughness: .9 });
  box(5.4, 2.6, 5.4, st2, .2, g, 0, 1.3, 0); box(6, .4, 6, st, .1, g, 0, 2.7, 0); const pl = label(3.6, 1.1, 360, 110, (c, w, h) => { c.fillStyle = '#b8b0a0'; c.fillRect(0, 0, w, h); txt(c, 'DAS UNBEKANNTE KIND', w / 2, h / 2 + 2, 30, '#3a3428'); }); pl.position.set(0, 1.4, 2.72); g.add(pl);
  const k = G(g, 0, 2.9, 0); // niño estilizado: cuerpo de bloques, cabeza lisa sin cara
  box(1.9, 2.0, 1.0, st, .2, k, 0, 3.0, 0); for (const s of [-1, 1]) { box(.85, 2.0, .9, st, .15, k, s * .5, 1.0, 0); const a = box(.8, 1.9, .85, st, .15, k, s * 1.4, 2.9, 0); a.rotation.z = s * .12; }
  const h = sphere(.95, st, k, 0, 4.85, 0, 24, 16); h.scale.y = 1.05;
  const sticks = G(g, 0, 0, 3.4); const r = RNG(7); for (let i = 0; i < 22; i++) { const s = box(.14, 1.1, .04, mat(0xe8c890, { roughness: .8 }), .03, sticks, (r() - .5) * 4.6, .2, (r() - .2) * 1.2); s.rotation.set(PI / 2 + (r() - .5) * .3, 0, r() * 3); }
  for (let i = 0; i < 6; i++) { const f = sphere(.3, mat([0xff6a8a, 0xffd23f, 0xffffff][i % 3]), sticks, -2 + i * .8, .3, -.5, 8, 6); }
  return g; }
// stop con dibujo (mano), porque nadie sabe leer
export function stopBild(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; cyl(.16, .16, 8.4, mat(0x9a9ea6, { metalness: .7, roughness: .35 }), 8, g, 0, 4.2, 0);
  const s = label(3.4, 3.4, 256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.283; c.lineTo(w / 2 + Math.cos(a) * 126, h / 2 + Math.sin(a) * 126); } c.fill(); c.fillStyle = '#d8202a'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.283; c.lineTo(w / 2 + Math.cos(a) * 114, h / 2 + Math.sin(a) * 114); } c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(82, 110, 92, 96, 22); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(84 + i * 23, 52 + Math.abs(i - 1.5) * 9, 18, 70, 9); c.fill(); } c.beginPath(); c.roundRect(52, 118, 40, 18, 9); c.fill(); });
  s.position.set(0, 8.4, .2); g.add(s); const b = box(3.0, 3.0, .12, mat(0xd8d8d8, { metalness: .6 }), .02, g, 0, 8.4, .1); return g; }
// camión de helados «KÜHNE UND SÖHNE» (cartel cambiable: 'EIS' de lejos, nombre real de cerca)
export function eiswagen(p) { const g = G(p); const wh = mat(0xfaf6ee, { roughness: .4 }), pk = mat(0xff8ab0, { roughness: .4 });
  box(16, 7, 6.4, wh, .4, g, 0, 4.6, 0); box(5, 4.6, 6.4, wh, .4, g, 9.6, 3.4, 0); box(16.2, 1.4, 6.6, pk, .1, g, 0, 1.8, 0); box(4, 2.2, .2, mat(0x2a4058, { roughness: .1, metalness: .3 }), .05, g, 10.4, 4.6, 3.25);
  for (const x of [-5, 5, 9.6]) for (const s of [-1, 1]) { const w = cyl(1.3, 1.3, .9, mat(0x1a1a1a, { roughness: .8 }), 18, g, x, 1.3, s * 3.2); w.rotation.x = PI / 2; const hb = cyl(.6, .6, .95, mat(0xd8d8d8, { metalness: .8 }), 12, g, x, 1.3, s * 3.2); hb.rotation.x = PI / 2; }
  box(9, 3.2, .2, mat(0x2a2a30), .05, g, -1.5, 5.2, 3.22); const aw = box(10, .3, 2.6, mat(0xffffff, { map: stripesT(['#ff8ab0', '#ffffff'], 10) }), .05, g, -1.5, 7.2, 4.2); aw.rotation.x = .3;
  const sg = label(15, 2.2, 900, 132, (c, w, h) => { c.fillStyle = '#ff5a8a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'KÜHNE UND SÖHNE', w / 2, h / 2 + 4, 84, '#ffffff', '#a01a4a', 10); }); sg.position.set(0, 9.1, 3.3); g.add(sg);
  const cone = G(g, 0, 8.4, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.6, 16), mat(0xe0a860, { roughness: .7 })); c.rotation.x = PI; c.position.y = 1.4; cone.add(c); sphere(1.5, mat(0xff8ab0, { roughness: .5 }), cone, 0, 3.6, 0, 16, 12); sphere(1.3, mat(0xfff2d8, { roughness: .5 }), cone, 0, 5.2, 0, 16, 12);
  return g; }
// barco «DANKE»
export function boot(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const wh = mat(0xfafafa, { roughness: .3 });
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(4, 3, 18, 16, 1), wh); hull.rotation.z = PI / 2; hull.scale.set(1, 1, .55); hull.position.y = .6; g.add(hull); box(16, .4, 4.2, mat(0xc8a070, { roughness: .6 }), .1, g, 0, 2.4, 0);
  box(7, 3.2, 3.6, wh, .3, g, -1.5, 4.2, 0); box(6.6, 1.2, 3.7, mat(0x2a4058, { roughness: .1, metalness: .3 }), .05, g, -1.5, 4.8, 0); box(1.4, 2, .1, mat(0x1a3a6a), 0, g, -1.5, 6.6, 0);
  for (const s of [-1, 1]) { const n = label(7, 1.8, 420, 108, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, 'DANKE', w / 2, h / 2 + 4, 96, '#1a3a6a'); }); n.material.transparent = true; n.position.set(2, 1.2, s * 2.3); n.rotation.y = s > 0 ? 0 : PI; g.add(n); }
  return g; }
function villa(p, x, z, ry, col, M) { const g = G(p, x, 0, z); g.rotation.y = ry; box(22, 12, 14, mat(col, { roughness: .8 }), .2, g, 0, 6, 0); const roof = new THREE.Mesh(new THREE.ConeGeometry(15, 6, 4), M.roof); roof.rotation.y = PI / 4; roof.scale.set(1, 1, .7); roof.position.y = 15; g.add(roof);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { box(2.6, 3, .2, mat(0x2a4058, { roughness: .1, metalness: .3 }), .05, g, -7.5 + i * 5, 3.5 + j * 5.2, 7.05); box(3, .3, .5, mat(0xffffff), .05, g, -7.5 + i * 5, 1.9 + j * 5.2, 7.2); }
  box(4, 6, .3, mat(0x5a3418), .05, g, 0, 3, 7.1); for (const s of [-1, 1]) cyl(.5, .5, 7, mat(0xffffff), 10, g, s * 3, 3.5, 8.5); box(8, .6, 3.4, mat(0xffffff), .05, g, 0, 7.2, 8.5); return g; }

// ---------- SCHULTOR ----------
// Escuela en z = -30 (fachada a +z). Verja en z = -8 (x ∈ [-30, 30]), portón central x ∈ [-5, 5]. Mesa en (0, -4): tarros en x = ∓2.6 (izq NICHT BEREIT, der BEREIT).
// La cola de niños llega desde +z. Toalla-cabina en (9, -2). Pizarra en el portón (0, 7, -8.2).
export function schultor(scene, X, M) { const g = G(scene, X);
  plane(1600, 1600, mat(0xffffff, { roughness: 1, map: rep(grassT(), 120, 120) }), g, 0, -.04, 0);
  plane(140, 40, M.pavers, g, 0, .02, 10); plane(60, 22, M.cobble, g, 0, .03, -19);
  // escuela
  const sc = G(g, 0, 0, -36); const bm = M.brick[0]; box(70, 22, 14, bm, 0, sc, 0, 11, 0); box(71, 1.4, 15, M.stone, .05, sc, 0, .7, 0); box(72, 1, 15.4, mat(0xf2ece0), .05, sc, 0, 22.4, 0);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(.01, 9, 74, 4, 1), M.roof); roof.rotation.z = PI / 2; roof.rotation.x = PI / 4; roof.scale.set(1, 1, .9); roof.position.y = 26.5; sc.add(roof);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { if (i === 4 && j === 0) continue; const x = -30 + i * 7.5, y = 6 + j * 8.5; box(4, 5, .3, mat(0x2a4058, { roughness: .08, metalness: .35 }), .05, sc, x, y, 7.05); box(4.6, .4, .8, mat(0xf2ece0), .05, sc, x, y - 2.7, 7.2); box(4.4, .35, .4, mat(0xf2ece0), .05, sc, x, y + 2.6, 7.1); box(.25, 5, .35, mat(0xf2ece0), 0, sc, x, y, 7.2); }
  box(7, 9, .4, mat(0x5a2a1a, { roughness: .5 }), .1, sc, 0, 4.5, 7.1); const ar = box(8.6, 1.6, 1.2, mat(0xf2ece0), .1, sc, 0, 9.6, 7.3);
  const tit = label(20, 2.4, 1000, 120, (c, w, h) => { c.fillStyle = '#f2ece0'; c.fillRect(0, 0, w, h); txt(c, 'GRUNDSCHULE SONNENFELD', w / 2, h / 2 + 4, 78, '#5a2a1a'); }); tit.position.set(0, 12, 7.25); sc.add(tit);
  const clock = G(sc, 0, 18, 7.3); cyl(2.2, 2.2, .3, mat(0xffffff), 24, clock, 0, 0, 0).rotation.x = PI / 2; for (const [l, a] of [[1.3, .4], [1.8, 2.1]]) { const hnd = box(.14, l, .1, mat(0x1a1a1a), 0, clock, 0, 0, .2); hnd.geometry.translate(0, l / 2, 0); hnd.rotation.z = a; }
  // patio con rayuela
  const hop = label(4, 12, 128, 384, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; for (let i = 0; i < 6; i++) c.strokeRect(24, 6 + i * 62, 80, 58); c.font = '700 36px sans-serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 6; i++) c.fillText(String(6 - i), 64, 48 + i * 62); });
  hop.material.transparent = true; hop.rotation.x = -PI / 2; hop.position.set(-16, .06, -20); g.add(hop);
  // verja
  const iron = mat(0x1e2228, { metalness: .6, roughness: .45 }); for (let x = -34; x <= 34; x += 1.1) { if (Math.abs(x) < 5.2) continue; cyl(.08, .08, 7, iron, 6, g, x, 3.5, -8); const sp = new THREE.Mesh(new THREE.ConeGeometry(.16, .5, 6), iron); sp.position.set(x, 7.2, -8); g.add(sp); }
  for (const y of [1.2, 6.2]) { box(29, .2, .2, iron, 0, g, -19.5, y, -8); box(29, .2, .2, iron, 0, g, 19.5, y, -8); }
  for (const s of [-1, 1]) { box(1.8, 10, 1.8, bm, .1, g, s * 5.6, 5, -8); box(2.2, .6, 2.2, M.stone, .05, g, s * 5.6, 10.2, -8); sphere(.8, M.stone, g, s * 5.6, 11.2, -8, 12, 8); }
  const gate = G(g, 0, 0, -8); for (let x = -4.6; x <= 4.6; x += .7) { cyl(.07, .07, 8, iron, 6, gate, x, 4, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(.15, .45, 6), iron); sp.position.set(x, 8.2, 0); gate.add(sp); }
  for (const y of [1.2, 4, 7]) box(9.4, .22, .22, iron, 0, gate, 0, y, 0); const arc = new THREE.Mesh(new THREE.TorusGeometry(4.8, .14, 6, 30, PI), iron); arc.position.y = 7.4; arc.scale.y = .35; gate.add(arc);
  // cadena con candado
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 6, 10), mat(0x8a8e96, { metalness: .9, roughness: .3 })); l.position.set(-1.4 + i * .26, 4 + Math.sin(i / 11 * PI) * -.5, .25); l.rotation.y = i % 2 ? PI / 2 : 0; gate.add(l); } box(.7, .8, .3, mat(0xd8b040, { metalness: .9, roughness: .25 }), .1, gate, 0, 3.2, .3);
  const PZ = pizarra(g, -9.5, 5.2, -6.2); PZ.rotation.y = .35; for (const s of [-1, 1]) { const l = cyl(.14, .14, 6, mat(0x7a4a2a), 6, PZ, s * 3.8, -2.4, -.3); l.rotation.x = .12; }
  // mesa con mantel de cuadros y los dos tarros
  const tb = G(g, 0, 0, -4); const tc = mat(0xffffff, { map: rep(checkT('#d8282a', '#ffffff', 8), 2, 1), roughness: .9 }); box(10, .3, 4.6, tc, .05, tb, 0, 2.5, 0); box(10.2, 1.3, 4.8, tc, .05, tb, 0, 2.0, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.35, 2.4, .35, mat(0x8a5a32), .05, tb, sx * 4.5, 1.2, sz * 2);
  const JL = glas(tb, 'NICHT BEREIT', -2.6, 0), JR = glas(tb, 'BEREIT', 2.6, 0); JL.position.y = JR.position.y = 2.65; JL.scale.setScalar(.8); JR.scale.setScalar(.8);
  sonnenblume(g, -6.4, -6.6, 6.5, 1); sonnenblume(g, 8.5, -6, 7.2, 1.05); sonnenblume(g, -14.5, -6.6, 5.4, .9); bench(g, -13, 6.4, 0); bench(g, 13, 6.4, 0);
  const VH = vorhang(g, 11.5, -3, -.3);
  for (const [x, z, s] of [[-28, -16, 1.1], [26, -18, 1.2], [-44, 4, 1.3], [44, 6, 1.2], [-40, -30, 1.4], [42, -28, 1.3]]) muedeBaum(g, x, z, s, x * 3 + z);
  // calle y casas frente a la escuela (fondo de los contraplanos)
  plane(180, 14, mat(0x6a6a70, { roughness: .9 }), g, 0, .025, 30); let ci = 3; for (let x = -80; x < 80;) { const w = 13 + (ci * 5) % 6; giebelHaus(g, x + w / 2, 46, w, 2 + ci % 2, ci % 2 ? 'curve' : 'step', ci, PI, M); x += w + .3; ci++; }
  // nieve (diciembre): se activa con snow(true)
  const SN = G(g); plane(400, 400, mat(0xf4f8ff, { roughness: .9 }), SN, 0, .1, 0); box(10.4, .4, 4.9, mat(0xf8fbff, { roughness: .9 }), .2, SN, 0, 2.8, -4); for (const s of [-1, 1]) { box(2.4, .5, 2.4, mat(0xf8fbff), .2, SN, s * 5.6, 10.6, -8); } SN.visible = false;
  return { g: shade(g), JL, JR, PZ, gate, VH, SN, tb }; }

// ---------- FREIBAD ----------
// Piscina x ∈ [-26, 26], z ∈ [-13, 13] (agua y = -.4). Sprungturm en el lado norte (0, -21): escalera en z = -21 (peldaños 27, y 0.6..15.2), plataforma y = 15.6, trampolín hacia +z hasta z = -11.
// Bademeisterstuhl sobre arena en (34, 6) (el hueco de debajo: x 32..36, z 4..8). Kiosco en (-36, 20). Cartel SPRINGEN VERBOTEN en (18, 17) mirando -z, con banco de Emil debajo.
export function freibad(scene, X, M) { const g = G(scene, X);
  { const gm = mat(0xffffff, { roughness: 1, map: rep(grassT(), 60, 60) }); plane(1600, 780, gm, g, 0, -.04, -404); plane(1600, 780, gm, g, 0, -.04, 404); plane(774, 28, gm, g, -413, -.04, 0); plane(774, 28, gm, g, 413, -.04, 0); }
  const tileT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d8d4cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2efe8'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) c.fillRect(x * 32 + 1.5, y * 32 + 1.5, 29, 29); });
  const deck = mat(0xffffff, { map: rep(tileT, 22, 14), roughness: .55 }); const PW = 52, PD = 26;
  box(PW + 40, .4, 16.4, deck, 0, g, 0, -.2, -PD / 2 - .6 - 8.2); box(PW + 40, .4, 16.4, deck, 0, g, 0, -.2, PD / 2 + .6 + 8.2); for (const s of [-1, 1]) box(19.4, .4, PD + 1.2, deck, 0, g, s * (PW / 2 + .6 + 9.7), -.2, 0);
  // vaso
  const poolT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#4ab8e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#5cc6ea'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) c.fillRect(x * 16 + 1, y * 16 + 1, 14, 14); });
  const pm = mat(0xffffff, { map: rep(poolT, 10, 2), roughness: .4 }); box(PW, .3, PD, mat(0xffffff, { map: rep(poolT, 12, 6) }), 0, g, 0, -6, 0); for (const s of [-1, 1]) { box(PW, 6, .4, pm, 0, g, 0, -3, s * PD / 2); box(.4, 6, PD, pm, 0, g, s * PW / 2, -3, 0); }
  for (let k = 0; k < 5; k++) box(PW - 4, .05, .6, mat(0x1a3a8a), 0, g, 0, -5.8, -PD / 2 + (k + 1) * PD / 6);
  for (const s of [-1, 1]) { box(PW + 2.4, .5, 1.2, mat(0xf8f8f4, { roughness: .4 }), .1, g, 0, .1, s * (PD / 2 + .6)); box(1.2, .5, PD + 2.4, mat(0xf8f8f4, { roughness: .4 }), .1, g, s * (PW / 2 + .6), .1, 0); }
  // agua: textura animada de cáusticas
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const wt = new THREE.CanvasTexture(cv); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(5, 2.6); wt.colorSpace = THREE.SRGBColorSpace;
  const drawW = T => { const c = cv.getContext('2d'); const gr = c.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, '#36c4ec'); gr.addColorStop(1, '#22a8dc'); c.fillStyle = gr; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4; const r = RNG(3);
    for (let i = 0; i < 46; i++) { const x = r() * 256, y = r() * 256, ph = r() * 6.28; c.beginPath(); for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283; const rr = 9 + 4 * Math.sin(a * 3 + T * 1.6 + ph); c.lineTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr); } c.stroke(); } wt.needsUpdate = true; };
  drawW(0); const water = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD, 60, 30), new THREE.MeshPhysicalMaterial({ map: wt, roughness: .06, metalness: .05, transparent: true, opacity: .9, clearcoat: 1, clearcoatRoughness: .1, emissive: 0x0a6aa0, emissiveIntensity: .18 }));
  water.rotation.x = -PI / 2; water.position.y = -.45; water.userData.noOutline = true; water.receiveShadow = true; g.add(water); const wp = water.geometry.attributes.position, wb = Float32Array.from(wp.array);
  let lastT = -1; UPD.push(T => { if (!g.visible || Math.abs(T - lastT) < .01) return; lastT = T; if (Math.round(T * 30) % 2 === 0) drawW(T); wt.offset.set(T * .01, T * .006); for (let i = 0; i < wp.count; i++) { const x = wb[i * 3], y = wb[i * 3 + 1]; wp.setZ(i, Math.sin(x * .5 + T * 2) * .07 + Math.sin(y * .7 + T * 1.6) * .06); } wp.needsUpdate = true; });
  // corcheras
  for (let k = 1; k < 6; k++) { const z = -PD / 2 + k * PD / 6; for (let i = 0; i < 46; i++) sphere(.24, mat(i % 6 < 3 ? 0xd8202a : 0xffffff, { roughness: .4 }), g, -PW / 2 + .6 + i * (PW - 1.2) / 45, -.35, z, 8, 6); }
  // escaleras de la piscina
  for (const x of [-18, 18]) { const lad = G(g, x, 0, PD / 2 - .3); for (const s of [-1, 1]) { const tube = new THREE.Mesh(new THREE.TorusGeometry(1, .12, 8, 16, PI), mat(0xe8eef4, { metalness: .9, roughness: .2 })); tube.position.set(s * .9, .2, .6); tube.rotation.y = PI / 2; lad.add(tube); cyl(.12, .12, 4, mat(0xe8eef4, { metalness: .9, roughness: .2 }), 8, lad, s * .9, -1.8, -.4); } }
  // SPRUNGTURM: dos columnas blancas, 27 peldaños, plataforma con barandilla azul y trampolín
  const TW = G(g, 0, 0, -PD / 2 - 6); const wm = mat(0xf4f4f2, { roughness: .5 }), bl = mat(0x2a6ad8, { roughness: .45 }), mt = mat(0xd8dce2, { metalness: .8, roughness: .3 });
  for (const s of [-1, 1]) { box(.7, 16, .7, wm, .1, TW, s * 2.4, 8, -2); box(.7, 16, .7, wm, .1, TW, s * 2.4, 8, 2); box(.25, 15.6, .25, mt, .02, TW, s * 1.1, 7.8, -3.4); }
  for (let k = 0; k < 6; k++) { const y = 2 + k * 2.6; for (const s of [-1, 1]) { const d = box(.2, 3.6, .2, wm, 0, TW, s * 2.4, y, 0); d.rotation.x = k % 2 ? .9 : -.9; } }
  const RUNGS = []; for (let k = 0; k < 27; k++) { const r_ = box(2.4, .16, .3, mt, .03, TW, 0, .55 + k * .56, -3.4); RUNGS.push(r_); }
  box(6, .5, 5.4, bl, .1, TW, 0, 15.6, 0); for (const s of [-1, 1]) { box(.15, 2.4, 5.4, mt, 0, TW, s * 2.9, 16.9, 0); } box(6, .15, .15, mt, 0, TW, 0, 18, -2.7);
  const board = box(2.2, .3, 9, mat(0xfafafa, { roughness: .4 }), .1, TW, 0, 15.95, 6.5); box(2.2, .06, 9, mat(0x2a8ad8), 0, TW, 0, 16.12, 6.5);
  const tnum = label(3.4, 1.6, 200, 94, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); txt(c, '27', w / 2, h / 2 + 3, 74, '#ffffff'); }); tnum.position.set(0, 13.6, 2.42); TW.add(tnum);
  // gradas y gente: se colocan desde los planos. Silla del socorrista sobre arena
  plane(18, 14, mat(0xffffff, { map: rep(sandT(), 3, 3), roughness: 1 }), g, 38, .03, 6);
  const LG = G(g, 34, 0, 6); for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]]) { const l = cyl(.18, .18, 8, mat(0xfafafa), 8, LG, x, 4, z); l.rotation.z = x * -.025; l.rotation.x = z * .025; }
  for (const y of [2.6]) { box(3.8, .14, .14, mat(0xfafafa), 0, LG, 0, y, -1.8); box(.14, .14, 3.8, mat(0xfafafa), 0, LG, 1.8, y, 0); }
  box(4.2, .4, 4, mat(0xd8202a, { roughness: .5 }), .08, LG, 0, 8.1, 0); box(4.2, 3, .4, mat(0xd8202a, { roughness: .5 }), .08, LG, 0, 9.6, -1.9); for (let k = 0; k < 6; k++) box(1.6, .14, .24, mat(0xfafafa), 0, LG, 0, 1.2 + k * 1.2, 2.1);
  const um = G(LG, 0, 0, 0); cyl(.08, .08, 4, mat(0xfafafa), 6, um, 1.6, 10, -1.6); const uc = new THREE.Mesh(new THREE.ConeGeometry(3, 1.2, 12), mat(0xffffff, { map: stripesT(['#d8202a', '#ffffff'], 12) })); uc.position.set(1.6, 12.4, -1.6); um.add(uc);
  const crownSpot = G(g, 34, .25, 6); // donde queda la corona en la arena
  // kiosco
  const KI = G(g, -38, 0, 22); KI.rotation.y = .5; box(12, 7.4, 7, mat(0xfff2d8, { roughness: .7 }), .1, KI, 0, 3.7, 0); box(13, .7, 8.4, mat(0x2a8ad8), .1, KI, 0, 7.7, .4); const aw = box(12.4, .3, 3.2, mat(0xffffff, { map: stripesT(['#2a8ad8', '#ffffff'], 10) }), .05, KI, 0, 6.5, 4.6); aw.rotation.x = .3;
  box(10, 3, .2, mat(0x2a2a30), .02, KI, 0, 4.4, 3.52); box(11, .4, 1.6, mat(0xffffff), .05, KI, 0, 2.8, 4.2);
  const ks = label(10, 1.8, 600, 108, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); txt(c, 'EIS · KIOSK', w / 2, h / 2 + 3, 76, '#d8202a'); }); ks.position.set(0, 7.75, 4.62); KI.add(ks);
  const MENU = label(3.2, 4.2, 220, 290, (c, w, h) => { c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10); txt(c, 'EISKARTE', w / 2, 34, 30, '#ffd23f'); const L = [['Wassereis', '1,50 €'], ['Eis am Stiel', '2,00 €'], ['Softeis', '2,50 €'], ['Becher', '3,00 €']]; L.forEach(([a, b], i) => { c.textAlign = 'left'; c.font = '700 20px sans-serif'; c.fillStyle = '#ffffff'; c.fillText(a, 16, 88 + i * 50); c.textAlign = 'right'; c.fillStyle = '#ffd23f'; c.fillText(b, w - 16, 88 + i * 50); }); });
  MENU.position.set(4.6, 4.4, 3.64); KI.add(MENU);
  // cartel «SPRINGEN VERBOTEN» con banco debajo (sitio de Emil)
  const SV = G(g, 20, 0, 18); SV.rotation.y = PI; cyl(.16, .16, 9, mat(0x9a9ea6, { metalness: .7 }), 8, SV, 0, 4.5, 0);
  const svS = label(4.6, 3.6, 300, 234, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.save(); c.translate(w / 2, 92); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(-6, -46, 12, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = '#1a1a1a'; c.beginPath(); c.moveTo(-6, -32); c.lineTo(6, 2); c.lineTo(30, 20); c.moveTo(-6, -18); c.lineTo(-36, -30); c.stroke(); c.fillStyle = '#2a8ad8'; c.fillRect(-60, 36, 120, 14);
    c.strokeStyle = '#d8202a'; c.lineWidth = 14; c.beginPath(); c.arc(0, 0, 68, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-48, -48); c.lineTo(48, 48); c.stroke(); c.restore(); txt(c, 'SPRINGEN', w / 2, 188, 36, '#1a1a1a'); txt(c, 'VERBOTEN', w / 2, 220, 36, '#d8202a'); });
  svS.position.set(0, 8.4, .2); SV.add(svS); bench(SV, 0, 1.6, 0);
  // sombrillas, tumbonas y toallas (lado sur), gradas de hierba
  const umb = (x, z, a, b) => { const u = G(g, x, 0, z); cyl(.1, .1, 7, mat(0xe8e8e8), 6, u, 0, 3.5, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.4, 12), mat(0xffffff, { map: stripesT([a, b], 12) })); c.position.y = 7.2; c.castShadow = true; u.add(c); };
  for (let i = 0; i < 7; i++) { const x = -30 + i * 10; if (Math.abs(x - 20) < 4) continue; umb(x, 30, ['#ff5a85', '#2a6ad8', '#ffd23f', '#3ab86a'][i % 4], '#ffffff'); handtuch(g, ['#2a6ad8', '#ff5a85', '#3ab86a', '#ff8a2a'][i % 4], '#ffffff').position.set(x + 3, .05, 33); }
  for (let i = 0; i < 5; i++) { const x = -36 + i * 7; const t = box(2.2, .4, 5.2, mat(0xffffff, { map: stripesT(['#2ab86a', '#ffffff'], 6, false) }), .1, g, x, 1, -26); for (const s of [-1, 1]) box(.2, .8, .2, mat(0xe8e8e8), 0, g, x + s * .9, .4, -26); }
  // valla, árboles y casas detrás (fondo nunca vacío)
  for (let x = -70; x <= 70; x += 2) { box(.12, 3, .12, mat(0x2a8a4a), 0, g, x, 1.5, -40); box(.12, 3, .12, mat(0x2a8a4a), 0, g, x, 1.5, 46); } box(140, .15, .12, mat(0x2a8a4a), 0, g, 0, 2.8, -40); box(140, .15, .12, mat(0x2a8a4a), 0, g, 0, 2.8, 46);
  for (const [x, z, s] of [[-52, -30, 1.2], [-40, -46, 1.3], [50, -34, 1.2], [58, -12, 1.1], [-58, 10, 1.2], [56, 30, 1.3], [-50, 40, 1.1], [24, -48, 1.2], [-14, -50, 1.3]]) muedeBaum(g, x, z, s, x + z * 7);
  let ci = 1; for (let x = -90; x < 90;) { const w = 14 + (ci * 5) % 5; giebelHaus(g, x + w / 2, -64, w, 2 + ci % 2, ci % 2 ? 'curve' : 'step', ci, 0, M); x += w + .3; ci++; }
  for (let x = -90; x < 90;) { const w = 14 + (ci * 5) % 5; giebelHaus(g, x + w / 2, 72, w, 2 + ci % 2, ci % 2 ? 'curve' : 'step', ci, PI, M); x += w + .3; ci++; }
  for (const s of [-1, 1]) for (let z = -50; z < 70;) { const w = 14 + (ci * 3) % 5; giebelHaus(g, s * 84, z + w / 2, w, 2 + ci % 2, ci % 2 ? 'curve' : 'step', ci, -s * PI / 2, M); z += w + .3; ci++; }
  const fb = label(16, 3, 800, 150, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'FREIBAD SONNENFELD', w / 2, h / 2 + 4, 76, '#ffffff'); }); fb.position.set(-30, 9, -39.6); g.add(fb); for (const s of [-1, 1]) cyl(.3, .3, 10, mat(0xe8e8e8), 8, g, -30 + s * 7.5, 5, -39.8);
  return { g: shade(g), water, TW, RUNGS, board, LG, crownSpot, KI, MENU, SV, PW, PD }; }

// ---------- SEE (lago, día o noche): orilla en z = 0 (arena seca z > 6, mojada 0..6), agua z < 0. Embarcadero en (24, -?) con barco DANKE. Villas al otro lado (z = -160).
export function see(scene, X, M) { const g = G(scene, X);
  plane(1600, 800, mat(0xffffff, { roughness: 1, map: rep(grassT(), 80, 40) }), g, 0, -.05, 400);
  plane(300, 30, mat(0xffffff, { map: rep(sandT('#ecd8a4'), 30, 3), roughness: 1 }), g, 0, .02, 20);
  const wetM = new THREE.MeshPhysicalMaterial({ map: rep(sandT('#b89a68'), 30, 1), roughness: .25, clearcoat: .6 }); plane(300, 8, wetM, g, 0, .03, 3);
  // agua grande con oleaje (vértices) y textura
  const wtx = rep(canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#2a7ab0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; const r = RNG(5); for (let i = 0; i < 30; i++) { c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 4, x + 18, y); c.stroke(); } }, true), 60, 30);
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(1600, 400, 120, 40), new THREE.MeshPhysicalMaterial({ map: wtx, roughness: .08, metalness: .1, clearcoat: 1, transparent: true, opacity: .95 })); lake.rotation.x = -PI / 2; lake.position.set(0, -.2, -200); lake.userData.noOutline = true; g.add(lake);
  const lp = lake.geometry.attributes.position, lb = Float32Array.from(lp.array);
  // la ola que sube por la arena (lámina + espuma): k 0..1 = posición; la anima main con wave(k)
  const WV = G(g, 0, 0, 0); const sheet = new THREE.Mesh(new THREE.PlaneGeometry(60, 8, 40, 4), new THREE.MeshPhysicalMaterial({ color: 0x5aaad8, roughness: .05, transparent: true, opacity: .72, clearcoat: 1 })); sheet.rotation.x = -PI / 2; sheet.position.y = .12; WV.add(sheet);
  const foamT = canvasTex(256, 32, (c, w, h) => { c.clearRect(0, 0, w, h); const r = RNG(9); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,255,${.5 + r() * .5})`; c.beginPath(); c.arc(r() * w, h / 2 + (r() - .5) * h * .7, 2 + r() * 4, 0, 7); c.fill(); } }, true);
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(60, 1.4), new THREE.MeshBasicMaterial({ map: foamT, transparent: true, depthWrite: false })); foam.rotation.x = -PI / 2; foam.position.set(0, .16, 4); foam.userData.noAO = true; WV.add(foam);
  g.wave = (k, T) => { WV.visible = true; const reach = Math.sin(clamp01(k) * PI); sheet.scale.z = .2 + reach; sheet.position.z = -4 + reach * 4; foam.position.z = -2 + reach * 8.2; foam.material.opacity = .9; sheet.material.opacity = .45 + reach * .3; };
  let lastT = -1; UPD.push(T => { if (!g.visible || Math.abs(T - lastT) < .01) return; lastT = T; for (let i = 0; i < lp.count; i++) { const x = lb[i * 3], y = lb[i * 3 + 1]; lp.setZ(i, Math.sin(x * .05 + T * 1.3) * .35 + Math.sin(y * .08 + T * 1.7) * .3); } lp.needsUpdate = true; wtx.offset.set(T * .004, T * .01); });
  plane(1600, 300, mat(0xffffff, { roughness: 1, map: rep(grassT(), 80, 15) }), g, 0, .15, -290); plane(1600, 14, mat(0xffffff, { map: rep(sandT('#d8c490'), 80, 1), roughness: 1 }), g, 0, .1, -136);
  // embarcadero + barco
  const jt = G(g, 30, 0, 0); for (let k = 0; k < 14; k++) box(6, .3, 1.6, mat(0xa8865a, { roughness: .8 }), .05, jt, 0, .9, -2 - k * 1.8); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) cyl(.25, .25, 4, mat(0x6a4a2a), 6, jt, s * 2.8, -.6, -3 - k * 6);
  const BT = boot(g, 44, -14, PI / 2);
  // villas del heladero (3) al otro lado del lago, y pueblo
  const VIL = [villa(g, -60, -150, 0, 0xf4ecd8, M), villa(g, 0, -170, 0, 0xffe8c8, M), villa(g, 60, -150, 0, 0xe8f0f8, M)];
  let ci = 7; for (let x = -240; x < 240;) { const w = 15 + (ci * 3) % 5; if (Math.abs(x) > 100) giebelHaus(g, x + w / 2, -180 + Math.sin(x) * 8, w, 2 + ci % 2, ci % 2 ? 'curve' : 'step', ci, 0, M); x += w + .3; ci++; }
  for (const [x, z, s] of [[-40, 24, 1.3], [-62, 30, 1.2], [60, 26, 1.2], [80, 34, 1.4], [-90, 20, 1.1], [-100, -140, 1.6], [110, -150, 1.5]]) muedeBaum(g, x, z, s, x * 2 + z);
  return { g: shade(g), WV, sheet, foam, BT, VIL, lake }; }
const clamp01 = k => Math.max(0, Math.min(1, k));

// ---------- KLASSE: aula con 30 sillas mirando a la pizarra (pizarra en z = -14), mesas en filas (5 × 6), mesa de Emil (fila 2, col 3) con tarjeta «EMIL»
export function klasse(scene, X) { const wall = mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4ead0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ecdcb8'; c.fillRect(0, h * .7, w, h * .3); }), 6, 1), roughness: .9 });
  const g = room(scene, X, 46, 34, 16, wall, mat(0xffffff, { map: rep(noiseTex('#c8a070', ['#b89060', '#d8b080'], 1500, 3, 1), 6, 6), roughness: .6 }));
  box(46, 16, .4, wall, 0, g, 0, 8, 17); const bb = box(20, 7, .3, mat(0x26382c, { roughness: .9 }), .05, g, 0, 8.5, -16.7); box(21, .5, .8, mat(0x8a5a32), .05, g, 0, 4.8, -16.5);
  const bt = label(18, 6, 900, 300, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, 'Willkommen', w / 2, 90, 96, '#f4f4ec'); txt(c, 'in der Schule!', w / 2, 200, 96, '#ffe07a'); }); bt.material.transparent = true; bt.position.set(0, 8.6, -16.5); g.add(bt);
  for (let i = 0; i < 4; i++) { box(6, 8, .2, mat(0x2a4058, { roughness: .08, metalness: .3 }), .05, g, 22.8, 9, -10 + i * 8).rotation.y = PI / 2; box(5.8, 7.8, .1, glowM(0xfff4d8, 1.2), 0, g, 22.6, 9, -10 + i * 8).rotation.y = PI / 2; }
  const wd = mat(0xd8b080, { roughness: .6 }), mt = mat(0x5a8ad8, { metalness: .4, roughness: .4 }); const SEATS = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const x = -15 + c * 6, z = -8 + r * 5.2; const d = G(g, x, 0, z); box(4.4, .3, 2.6, wd, .05, d, 0, 3.4, 0); for (const sx of [-1, 1]) box(.2, 3.3, .2, mt, 0, d, sx * 2, 1.65, 0);
    const ch = G(d, 0, 0, 2.4); box(2.2, .25, 2.0, mt, .05, ch, 0, 2.1, 0); box(2.2, 2.2, .25, mt, .05, ch, 0, 3.3, .95); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.15, 2.1, .15, mat(0x3a3a42), 0, ch, sx * .9, 1.05, sz * .8); SEATS.push([x, z + 2.4]); }
  const NAME = label(2.4, .9, 240, 90, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a6ad8'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); txt(c, 'EMIL', w / 2, h / 2 + 3, 64, '#2a6ad8'); });
  const nm = G(g, -3, 3.55 + .45, -8 + 1 * 5.2 + .6); nm.add(NAME); NAME.rotation.x = -.5;
  for (let k = 0; k < 8; k++) { const p = label(3, 2.4, 150, 120, (c, w, h) => { c.fillStyle = ['#ffd8e0', '#d8f0ff', '#e8ffd8', '#fff4c8'][k % 4]; c.fillRect(0, 0, w, h); c.fillStyle = ['#d8202a', '#2a6ad8', '#2ab86a', '#ff8a2a'][k % 4]; c.beginPath(); c.arc(w / 2, h / 2, 30, 0, 7); c.fill(); }); p.position.set(-21 + k * 6, 12.6, -16.7); g.add(p); }
  return { g: shade(g), SEATS, NAME, nm }; }
// ---------- FLUR (pasillo de la escuela con biblioteca): buzón RÜCKGABE en la pared (0, 5, -8), mostrador de la bibliotecaria a la derecha
export function flurS(scene, X) { const g = room(scene, X, 40, 18, 15, mat(0xf2ead8, { roughness: .9 }), mat(0xffffff, { map: rep(checkT('#c8c0b0', '#e8e2d4', 8), 6, 3), roughness: .5 }));
  box(40, 15, .4, mat(0xf2ead8), 0, g, 0, 7.5, 9); box(40, 4, .5, mat(0x5a8ad8, { roughness: .7 }), 0, g, 0, 2, -8.8);
  const slot = G(g, -4, 5.4, -8.6); box(5, 3.2, .6, mat(0x8a5a32, { roughness: .5 }), .1, slot, 0, 0, 0); box(3.6, .5, .7, mat(0x1a1a1a), .02, slot, 0, .3, .05);
  const sl = label(4.6, 1, 300, 66, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); txt(c, 'RÜCKGABE', w / 2, h / 2 + 3, 50, '#5a2a1a'); }); sl.position.set(0, 1.2, .32); slot.add(sl);
  const desk = G(g, 9, 0, -3); box(10, 4, 3, mat(0x8a5a32, { roughness: .5 }), .1, desk, 0, 2, 0); box(10.4, .3, 3.4, mat(0x6a4020), .05, desk, 0, 4.1, 0);
  for (let k = 0; k < 3; k++) { const sh = G(g, 15 - k * 0, 0, -8.4); } const shelves = G(g, 13, 0, -8.2); for (let k = 0; k < 4; k++) { box(10, .3, 1.6, mat(0x8a5a32), .02, shelves, 0, 2 + k * 3, 0); for (let j = 0; j < 12; j++) box(.6, 2.2, 1.3, mat([0xd84a4a, 0x3a8ad8, 0xffd23f, 0x5ab84a, 0x8a4ad8, 0xf4f0e8][(j + k) % 6]), .05, shelves, -4.4 + j * .8, 3.3 + k * 3, 0); }
  const bs = label(8, 1.4, 500, 90, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); txt(c, 'BIBLIOTHEK', w / 2, h / 2 + 4, 64, '#ffffff'); }); bs.position.set(13, 13.6, -8.5); g.add(bs);
  return { g: shade(g), slot, desk }; }
// ---------- KALTENBRUNN: siempre febrero. Nieve, abetos, casas con tejados nevados. Casa de la tía en (0, -14).
export function kaltenbrunn(scene, X, M) { const g = G(scene, X); const sn = mat(0xf4f8ff, { roughness: .85 }); plane(1600, 1600, sn, g, 0, -.04, 0);
  const pine = (x, z, s) => { const p = G(g, x, 0, z); p.scale.setScalar(s); cyl(.4, .5, 3, mat(0x5a3a22), 6, p, 0, 1.5, 0); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(3.4 - k * .7, 3.4, 9), mat(0x2a5a3a, { roughness: .9 })); c.position.y = 3.6 + k * 2.1; c.castShadow = true; p.add(c); const s2 = new THREE.Mesh(new THREE.ConeGeometry(3.0 - k * .7, 1.2, 9), sn); s2.position.y = 4.9 + k * 2.1; p.add(s2); } };
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, d = 30 + (i * 37) % 60; pine(Math.cos(a) * d, Math.sin(a) * d - 20, 1 + (i % 3) * .3); }
  const H = G(g, 0, 0, -14); box(16, 10, 12, mat(0x8a5a3a, { roughness: .8 }), .2, H, 0, 5, 0); const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, 10, 17, 4, 1), sn); rf.rotation.z = PI / 2; rf.rotation.x = PI / 4; rf.scale.set(1, 1, .8); rf.position.y = 12.5; H.add(rf);
  for (const s of [-1, 1]) { box(3, 3, .3, glowM(0xffd890, 1.6), .05, H, s * 4.5, 5, 6.05); } box(3, 6, .3, mat(0x4a2a1a), .05, H, 0, 3, 6.05);
  const sg = label(10, 1.8, 600, 108, (c, w, h) => { c.fillStyle = '#f4f8ff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a4a6a'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); txt(c, 'KALTENBRUNN', w / 2, h / 2 + 4, 70, '#2a4a6a'); }); const sp = G(g, -12, 0, 4); cyl(.15, .15, 6, mat(0x5a5a62), 6, sp, 0, 3, 0); sg.position.set(0, 6, .1); sp.add(sg);
  return { g: shade(g) }; }
