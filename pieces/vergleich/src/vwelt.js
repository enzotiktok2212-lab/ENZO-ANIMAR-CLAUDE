// VERGLEICH — la ciudad partida: a la izquierda (x < 0) Alemania, a la derecha (x > 0) Austria.
// Muro de cristal en x = 0 (z ∈ [-96, 70]) con Schlagbaum y Zollhaus en z = 24; banderas ondeando a cada lado del muro,
// banderines nacionales en las fachadas, contenedores de reciclaje y puesto de currywurst (DE), café con terraza (AT).
// Otros escenarios: Autobahn, Kaffeehaus vienés, estadio de Córdoba, cuarto de Max, sala de control y sala del mapa.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, txt } from './props.js';
import { FONT } from './sets.js';
import { pine, mountains, alpHaus, laterne, kirche } from './nsets.js';
import { tree, bench } from './props.js';

const rep = (t, a, b) => { t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
const plane = (w, d, m, p, x, y, z, rx = -Math.PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = (a = '#4e9a3a') => noiseTex(a, ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);

// ---------- banderas ----------
export const FLAGS = [];
const FLAGTEX = {};
export function flagTex(kind) { if (FLAGTEX[kind]) return FLAGTEX[kind];
  const t = canvasTex(300, 180, (c, w, h) => { const cols = kind === 'de' ? ['#111111', '#dd0000', '#ffce00'] : ['#c8102e', '#ffffff', '#c8102e'];
    cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); });
    // pliegues suaves (sombra) para que la tela se lea como tela
    const g = c.createLinearGradient(0, 0, w, 0); for (let k = 0; k <= 6; k++) g.addColorStop(k / 6, k % 2 ? 'rgba(0,0,0,.10)' : 'rgba(255,255,255,.06)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  return FLAGTEX[kind] = t; }
// bandera en mástil: tela con 20×10 segmentos que ondea con el viento (updFlags(T))
export function flag(parent, kind, x, z, o = {}) { const { h = 16, fw = 7, fh = 4.2, ry = 0, y = 0 } = o; const g = G(parent, x, y, z); g.rotation.y = ry;
  const pm = mat(0xdcdfe4, { metalness: .8, roughness: .25 }); cyl(.16, .22, h, pm, 10, g, 0, h / 2, 0); sphere(.32, mat(0xd8b040, { metalness: .9, roughness: .2 }), g, 0, h + .25, 0, 10, 8); cyl(.5, .6, .4, mat(0x8a8a90), 10, g, 0, .2, 0);
  const geo = new THREE.PlaneGeometry(fw, fh, 20, 10); geo.translate(fw / 2 + .16, 0, 0); const base = geo.attributes.position.array.slice();
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(kind), side: THREE.DoubleSide, roughness: .85 })); cloth.position.y = h - fh / 2 - .2; cloth.castShadow = true; g.add(cloth);
  FLAGS.push({ geo, base, fw, ph: x * .37 + z * .21, amp: o.amp ?? 1 }); g.userData.cloth = cloth; return g; }
export function updFlags(T, wind = 1) { for (const f of FLAGS) { if (!f.geo) continue; const p = f.geo.attributes.position.array, b = f.base;
  for (let i = 0; i < p.length; i += 3) { const x = b[i], u = Math.max(0, x / f.fw); const a = (Math.sin(x * 1.25 - T * 6.5 * wind + f.ph) * .55 + Math.sin(x * 2.3 - T * 9 + f.ph * 2 + b[i + 1] * .8) * .18) * u * f.amp * wind;
    p[i] = x - Math.abs(a) * .12; p[i + 1] = b[i + 1] - u * u * .35 * (1.2 - wind * .6) + Math.sin(x * 1.7 - T * 5 + f.ph) * .08 * u; p[i + 2] = a; }
  f.geo.attributes.position.needsUpdate = true; f.geo.computeVertexNormals(); } }
// guirnalda de banderines con los colores del país entre a y b
export function bunting(parent, a, b, kind, n = 18, sag = 1.6) { const g = G(parent); const cols = kind === 'de' ? [0x111111, 0xdd0000, 0xffce00] : [0xc8102e, 0xffffff, 0xc8102e, 0xffffff];
  const pt = k => new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k);
  const line = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => pt(i / 11))), 24, .04, 4, false); g.add(new THREE.Mesh(line, mat(0x3a3a3a)));
  const tri = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.55, 0, 0), new THREE.Vector3(.55, 0, 0), new THREE.Vector3(0, -1.3, 0)]); tri.computeVertexNormals();
  for (let i = 1; i < n; i++) { const k = i / n, p = pt(k); const m = new THREE.Mesh(tri, new THREE.MeshStandardMaterial({ color: cols[i % cols.length], side: THREE.DoubleSide, roughness: .8 })); m.position.copy(p); m.lookAt(p.x + (b[2] - a[2]), p.y, p.z - (b[0] - a[0])); g.add(m); }
  return g; }

// ---------- carteles ----------
export function sign(text, w, h, bg, fg, border, fs = .6) { return textPlane(w, h, Math.round(w * 40), Math.round(h * 40), (c, W, H) => { c.fillStyle = border; c.beginPath(); c.roundRect(0, 0, W, H, H * .16); c.fill(); c.fillStyle = bg; c.beginPath(); c.roundRect(W * .02 + 4, H * .08, W - W * .04 - 8, H * .84, H * .12); c.fill();
  c.fillStyle = fg; let s = H * fs; c.font = `700 ${s}px ${FONT}`; while (c.measureText(text).width > W * .9) { s -= 2; c.font = `700 ${s}px ${FONT}`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + 2); }); }

// ---------- muro de cristal, barrera y aduana ----------
function glaswand(g, z0, z1, H = 20) { const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: .3, roughness: .04, metalness: .1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
  const st = mat(0x9aa2ae, { metalness: .85, roughness: .3 }), con = mat(0xc8c4bc, { roughness: .9 });
  box(2.2, 1.6, z1 - z0, con, .1, g, 0, .8, (z0 + z1) / 2);   // zócalo de hormigón
  for (let z = z0; z <= z1 + .01; z += 8) { if (z === 8 || z === 16 || z === 24) continue; box(.7, H, .7, st, .08, g, 0, H / 2 + 1.6, z); box(1.2, .5, 1.2, st, .05, g, 0, H + 1.85, z); }
  for (let z = z0; z < z1; z += 8) { if (Math.abs(z + 4 - 24) < 8) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(8, H), glass); p.rotation.y = Math.PI / 2; p.position.set(0, H / 2 + 1.6, z + 4); p.renderOrder = 2; g.add(p);
    // reflejo diagonal del cielo en cada panel
    const rf = new THREE.Mesh(new THREE.PlaneGeometry(1.2, H * .9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide })); rf.rotation.set(0, Math.PI / 2, .35); rf.position.set(.05, H / 2 + 1.6, z + 2.6); g.add(rf); }
  box(.5, .5, z1 - z0, st, .05, g, 0, H + 1.6, (z0 + z1) / 2); box(.4, .35, z1 - z0, st, .05, g, 0, H * .5 + 1.6, (z0 + z1) / 2);
  // alambre de espino arriba
  for (let z = z0; z < z1; z += 1.2) { const r = new THREE.Mesh(new THREE.TorusGeometry(.5, .04, 4, 10), st); r.position.set(0, H + 2.35, z); r.rotation.y = Math.PI / 2; g.add(r); }
  return glass; }
export function schlagbaum(parent, x, z, len = 14) { const g = G(parent, x, 0, z); const rw = canvasTex(256, 16, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d8102a'; c.fillRect(i * w / 8, 0, w / 8 + 1, h); } });
  box(1.4, 4.4, 1.4, mat(0xd8102a, { roughness: .6 }), .15, g, 0, 2.2, 0); box(1.6, .6, 1.6, mat(0xffffff), .1, g, 0, 3.6, 0); const arm = G(g, 0, 3.8, 0); const bar = box(.5, .5, len, mat(0xffffff, { map: rw, roughness: .5 }), .1, arm, 0, 0, len / 2 + .4);
  const sg = sign('HALT', 2.2, 1.1, '#ffffff', '#d8102a', '#d8102a', .66); sg.position.set(.27, 0, len * .55); sg.rotation.y = Math.PI / 2; arm.add(sg); const sg2 = sg.clone(); sg2.position.x = -.27; sg2.rotation.y = -Math.PI / 2; arm.add(sg2);
  box(.8, 3.8, .8, mat(0xd8102a), .1, g, 0, 1.9, len + .6); g.userData.arm = arm; return g; }
export function zollhaus(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const wall = mat(0xf2eee4, { roughness: .9 }), dk = mat(0x2a3440, { roughness: .5 });
  box(14, 9, 11, wall, .15, g, 0, 4.5, 0); const rf = box(16, .9, 13, mat(0x3a4250, { roughness: .6 }), .1, g, 0, 9.4, 0); box(15, .5, 12, mat(0x0a3a6a), .05, g, 0, 8.6, 0);
  for (const s of [-1, 1]) { const w = box(4, 3.4, .3, new THREE.MeshPhysicalMaterial({ color: 0x8ab8d8, roughness: .1, metalness: .2, transparent: true, opacity: .7 }), .05, g, s * 3.8, 5, 5.55); box(4.4, .3, .5, dk, .05, g, s * 3.8, 3.2, 5.6); }
  box(2.6, 5.6, .3, mat(0x2a4a6a, { roughness: .5 }), .05, g, 0, 2.8, 5.55); sphere(.16, mat(0xd8b040, { metalness: .9 }), g, .9, 2.8, 5.75, 8, 6);
  const s = sign('ZOLL · DOUANE', 10, 1.6, '#0a3a6a', '#ffffff', '#ffd23f', .6); s.position.set(0, 7.6, 5.72); g.add(s);
  const lamp = cyl(.3, .3, .5, glowM(0xffe8a0, 1.4), 10, g, 0, 6.4, 5.9); lamp.rotation.x = Math.PI / 2;
  box(.3, 12, .3, mat(0x9aa2ae, { metalness: .8 }), .05, g, 5.8, 15, -3); const cam = G(g, 5.8, 20.6, -3); box(1.6, .8, .8, mat(0xf4f4f4), .2, cam, 0, 0, .6); cyl(.3, .3, .3, mat(0x111111), 10, cam, 0, 0, 1.15).rotation.x = Math.PI / 2; sphere(.1, glowM(0xff2020, 3), cam, .5, .3, 1.0, 6, 4);
  return shade(g); }

// ---------- contenedores, currywurst, café ----------
const TONNEN = [['GELB', 0xf2c81a], ['PAPIER', 0x1a5ad8], ['BIO', 0x7a4a22], ['REST', 0x2a2a2e], ['WEISSGLAS', 0xf0f0f0], ['GRÜNGLAS', 0x2a8a3a], ['BRAUNGLAS', 0x8a4a1a]];
export function tonne(parent, i, x, z, ry = 0) { const [lab, col] = TONNEN[i]; const g = G(parent, x, 0, z); g.rotation.y = ry; const m = mat(col, { roughness: .55 });
  box(2.6, 3.6, 2.6, m, .2, g, 0, 2.0, 0); box(2.8, .3, 2.8, m, .1, g, 0, .2, 0); for (const s of [-1, 1]) { const wl = cyl(.4, .4, .3, mat(0x1a1a1a), 12, g, s * .9, .4, -1.3); wl.rotation.z = Math.PI / 2; }
  const lid = G(g, 0, 3.8, -1.3); box(2.8, .3, 2.9, mat(col, { roughness: .5 }), .12, lid, 0, .15, 1.35); box(1, .2, .3, mat(0x3a3a3a), .05, lid, 0, .2, 2.85); g.userData.lid = lid;
  const p = textPlane(2.2, .8, 176, 64, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 10); c.fill(); txt(c, lab, w / 2, h / 2 + 2, lab.length > 6 ? 26 : 34, '#1a1a1a'); }); p.position.set(0, 2.9, 1.32); g.add(p);
  const ic = textPlane(.9, .9, 64, 64, (c, w, h) => { c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.beginPath(); for (let k = 0; k < 3; k++) { const a = k / 3 * 6.283 - 1.57; c.moveTo(w / 2 + Math.cos(a) * 22, h / 2 + Math.sin(a) * 22); c.arc(w / 2, h / 2, 22, a, a + 1.6); } c.stroke(); }); ic.position.set(0, 1.7, 1.32); g.add(ic);
  return shade(g); }
export function tonnenReihe(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; return { g, T: TONNEN.map((_, i) => tonne(g, i, (i - 3) * 3.2, 0, 0)) }; }
export function imbiss(parent, x, z, ry = 0) { const g = G(parent, x, 0, z); g.rotation.y = ry; const wd = mat(0xf4f0e6, { roughness: .7 }), rd = mat(0xd81a2a, { roughness: .6 });
  box(12, 7, 6, wd, .2, g, 0, 3.5, -1); box(12.4, 1.2, 6.4, rd, .1, g, 0, .6, -1); box(13, .6, 8.6, rd, .1, g, 0, 7.3, .1);
  const awn = canvasTex(256, 32, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d81a2a'; c.fillRect(i * w / 12, 0, w / 12 + 1, h); } });
  const a = box(13, .2, 3.4, mat(0xffffff, { map: awn }), .02, g, 0, 6.6, 3.6); a.rotation.x = -.35;
  box(12, .5, 2, mat(0xc8ccd2, { metalness: .7, roughness: .3 }), .05, g, 0, 3.6, 2.4); box(11.6, 3.4, .3, mat(0xb8bcc4, { metalness: .6 }), .05, g, 0, 1.8, 2.0);
  const s = sign('CURRYWURST', 11, 1.8, '#ffd23f', '#d81a2a', '#d81a2a', .7); s.position.set(0, 8.7, 4.42); g.add(s);
  const menu = textPlane(4, 3, 200, 150, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); c.textAlign = 'left'; const L = [['CURRYWURST', '3,50 €'], ['MIT POMMES', '5,90 €'], ['BRATWURST', '3,20 €'], ['FRÜHSTÜCK?', 'JA!']]; L.forEach(([a, b], i) => { c.fillStyle = '#ffffff'; c.font = `700 19px ${FONT}`; c.fillText(a, 10, 30 + i * 34); c.fillStyle = '#ffd23f'; c.textAlign = 'right'; c.fillText(b, w - 10, 30 + i * 34); c.textAlign = 'left'; }); });
  menu.position.set(-3.6, 5.2, 2.02); g.add(menu);
  // grill con salchichas
  box(4, .3, 1.6, mat(0x2a2a2a, { metalness: .6 }), .05, g, 2.4, 3.95, 2.3); for (let k = 0; k < 5; k++) { const w = cyl(.22, .22, 1.3, mat(0xb8582a, { roughness: .4 }), 10, g, 1 + k * .7, 4.25, 2.3); w.rotation.x = Math.PI / 2; }
  return shade(g); }
// bandeja de cartón con currywurst cortada y salsa
export function currywurst(parent) { const g = G(parent); const tr = mat(0xf4f0e6, { roughness: .9 }); box(2.2, .14, 1.1, tr, .04, g, 0, 0, 0); for (const [x, z, w, d] of [[0, .52, 2.2, .1], [0, -.52, 2.2, .1], [1.08, 0, .1, 1.1], [-1.08, 0, .1, 1.1]]) box(w, .3, d, tr, .02, g, x, .14, z);
  for (let k = 0; k < 7; k++) { const s = cyl(.22, .22, .2, mat(0xa8502a, { roughness: .5 }), 12, g, -.8 + k * .27, .22, Math.sin(k) * .08); s.rotation.z = Math.PI / 2; }
  const sauce = box(1.9, .08, .8, mat(0xd8401a, { roughness: .2 }), .3, g, 0, .32, 0); for (let k = 0; k < 14; k++) sphere(.04, mat(0xc8902a), g, -.8 + (k % 7) * .27, .38, (k > 6 ? .2 : -.2), 5, 4);
  const fk = box(.08, .04, .8, mat(0xd8202a), .02, g, .7, .45, .1); fk.rotation.y = .6; return g; }
export function redbull(parent) { const g = G(parent); const t = canvasTex(384, 128, (c, w, h) => { const half = w / 3; c.fillStyle = '#1a3a8a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { const o = i * half; c.fillStyle = '#c8ccd4'; c.fillRect(o + half * .5, 0, half * .5, h); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(o + half * .75, h * .42, 16, 0, 7); c.fill(); c.fillStyle = '#ffd23f'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.fillText('RED BULL', o + half * .3, h * .72); } });
  cyl(.42, .42, 1.6, new THREE.MeshStandardMaterial({ map: t, metalness: .7, roughness: .3 }), 24, g, 0, .8, 0); cyl(.38, .42, .1, mat(0xc8ccd4, { metalness: .9, roughness: .2 }), 24, g, 0, 1.65, 0); box(.24, .04, .14, mat(0xd8dce4, { metalness: .9 }), .02, g, .1, 1.71, 0); return g; }
export function manner(parent) { const g = G(parent); const t = canvasTex(256, 96, (c, w, h) => { c.fillStyle = '#f29ab8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(w * .18, h * .2, w * .64, h * .6, 12); c.fill(); c.fillStyle = '#d81a5a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MANNER', w / 2, h / 2 + 2); });
  box(2.4, .9, 1.1, new THREE.MeshStandardMaterial({ map: t, roughness: .6 }), .06, g, 0, .45, 0); // waffeln asomando
  for (let k = 0; k < 4; k++) { const w = box(.5, .7, .9, mat(0xe8b870, { roughness: .8 }), .05, g, 1.0 + k * .02, 1.1, -.3 + k * .2); w.rotation.z = -.2 - k * .05; for (let l = 0; l < 3; l++) box(.52, .08, .92, mat(0x6a3a1a), .01, w, 0, -.2 + l * .2, 0); } return g; }
export function tasse(parent) { const g = G(parent); const p = mat(0xffffff, { roughness: .25 }); cyl(.9, .7, .08, p, 24, g, 0, .04, 0); cyl(.5, .38, .8, p, 20, g, 0, .48, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.2, .06, 6, 12, Math.PI), p); h.position.set(.52, .5, 0); h.rotation.z = -Math.PI / 2; g.add(h); cyl(.46, .46, .05, mat(0xe8d8b8, { roughness: .9 }), 20, g, 0, .86, 0); sphere(.12, mat(0x8a5a2a), g, 0, .9, 0, 8, 6).scale.y = .3; return g; }

// ---------- coche (berlina alemana azul oscuro con riñones) ----------
export function bmw(parent) { const g = G(parent); const body = mat(0x0e2a5a, { metalness: .85, roughness: .22 }), glass = new THREE.MeshPhysicalMaterial({ color: 0x1a2a3a, roughness: .05, metalness: .3, clearcoat: 1 }), chrome = mat(0xd8dce4, { metalness: 1, roughness: .15 }), dk = mat(0x111114, { roughness: .6 });
  box(5, 1.5, 11, body, .5, g, 0, 1.4, 0); const cab = box(4.4, 1.5, 5.6, body, .6, g, 0, 2.7, -.6); box(4.2, 1.2, 5.2, glass, .5, g, 0, 2.75, -.6);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const w = cyl(1, 1, .8, dk, 18, g, sx * 2.35, 1, sz * 3.6); w.rotation.z = Math.PI / 2; const r = cyl(.6, .6, .82, chrome, 12, g, sx * 2.38, 1, sz * 3.6); r.rotation.z = Math.PI / 2; }
  for (const s of [-1, 1]) { box(.9, .9, .2, dk, .2, g, s * .55, 1.55, 5.52); for (let k = 0; k < 4; k++) box(.05, .8, .05, chrome, .01, g, s * .55 - .3 + k * .2, 1.55, 5.63); box(1.3, .4, .2, glowM(0xf4f8ff, 2.2), .1, g, s * 1.75, 1.75, 5.5); box(1.3, .4, .2, glowM(0xd81a1a, 1.8), .1, g, s * 1.75, 1.75, -5.5); }
  const pl = textPlane(1.8, .45, 144, 36, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a3a9a'; c.fillRect(0, 0, 16, h); txt(c, 'M · BW 2026', w / 2 + 8, h / 2 + 2, 22, '#111'); }); pl.position.set(0, .9, 5.62); g.add(pl);
  const logo = textPlane(.8, .8, 64, 64, (c, w, h) => { c.fillStyle = '#111'; c.beginPath(); c.arc(32, 32, 31, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(32, 32, 22, 0, 7); c.fill(); c.fillStyle = '#1a6ad8'; for (const [a0] of [[0], [Math.PI]]) { c.beginPath(); c.moveTo(32, 32); c.arc(32, 32, 22, a0 - Math.PI / 2, a0); c.fill(); } c.fillStyle = '#fff'; c.font = `700 11px ${FONT}`; c.textAlign = 'center'; c.fillText('BMW', 32, 10); });
  logo.position.set(0, 2.25, 5.3); logo.rotation.x = -.5; g.add(logo); return shade(g); }

// ---------- la ciudad partida ----------
export function grenzstadt(scene, X = 0) { const g = G(scene, X);
  plane(2400, 2400, mat(0xffffff, { roughness: 1, map: rep(grassT(), 160, 160) }), g, 0, -.04, 0);
  const cob = c => noiseTex(c, ['#9a9284', '#b8b0a2', '#a49c8e', '#8e877a'], 6000, 3, 1); const plaza = plane(100, 170, mat(0xffffff, { roughness: .85, map: rep(cob('#a8a092'), 24, 40) }), g, 0, .02, -12);
  const asph = rep(noiseTex('#5a5e66', ['#4e525a', '#666a72'], 2000, 2, 1), 2, 60); plane(16, 600, mat(0xffffff, { roughness: .9, map: asph }), g, -20, .03, 380);
  const HS = { de: [], at: [] }; let ci = 0;
  const SHOPDE = { 1: 'BÄCKEREI', 3: 'APOTHEKE', 5: 'BIERSTUBE' }, SHOPAT = { 0: 'KAFFEEHAUS', 2: 'KONDITOREI', 4: 'TRAFIK', 6: 'HEURIGER' };
  let k = 0; for (let z = 60; z > -86;) { const wid = 15 + (ci * 7) % 5; HS.de.push(alpHaus(g, -52, z - wid / 2, wid, 2 + ci % 2, ci, Math.PI / 2, { shop: SHOPDE[k] ?? null })); z -= wid + .5; ci++; k++; }
  k = 0; for (let z = 60; z > -86;) { const wid = 15 + (ci * 5) % 5; HS.at.push(alpHaus(g, 52, z - wid / 2, wid, 2 + ci % 2, ci, -Math.PI / 2, { shop: SHOPAT[k] ?? null })); z -= wid + .5; ci++; k++; }
  for (const s of [-1, 1]) for (let q = 0; q < 2; q++) { alpHaus(g, s * (22 + q * 17), -104, 16, 2 + (ci % 2), ci, 0); ci++; alpHaus(g, s * (22 + q * 17), 84, 16, 2 + (ci % 2), ci, Math.PI); ci++; }
  for (let q = 0; q < 14; q++) { const a = q / 14 * 6.283; alpHaus(g, Math.cos(a) * 160, Math.sin(a) * 160 - 20, 16, 2, ci++, -a - Math.PI / 2); }
  mountains(g, 0, -40, 640, 4);
  // muro, barrera, aduana
  const GLASS = glaswand(g, -96, 72); const SB = schlagbaum(g, 0, 16.6, 14); const ZH = zollhaus(g, 12, 24, -Math.PI / 2);
  // banderas a lo largo del muro (DE a la izquierda, AT a la derecha) y en las fachadas
  const FL = []; for (let z = -84; z <= 60; z += 24) { FL.push(flag(g, "de", -8, z, { h: 15, ry: Math.PI })); FL.push(flag(g, "at", 8, z + 12, { h: 15 })); }
  for (const H of HS.de) { const p = H.position; flag(g, 'de', p.x + 9.5, p.z + 3, { h: 4, fw: 3.4, fh: 2, y: 11, ry: Math.PI / 2 - .3, amp: .7 }); }
  for (const H of HS.at) { const p = H.position; flag(g, 'at', p.x - 9.5, p.z - 3, { h: 4, fw: 3.4, fh: 2, y: 11, ry: -Math.PI / 2 - .3, amp: .7 }); }
  const BUNT = []; for (let z = -70; z <= 50; z += 20) { const a = bunting(g, [-43, 12, z], [-6, 18, z + 6], 'de', 16), b = bunting(g, [6, 18, z + 6], [43, 12, z], 'at', 16); a.userData.z = b.userData.z = z; BUNT.push(a, b); }
  // carteles grandes de cada país junto a la barrera
  const SDE = sign('DEUTSCHLAND', 12, 2.4, '#111111', '#ffce00', '#dd0000', .62), SAT = sign('ÖSTERREICH', 12, 2.4, '#ffffff', '#c8102e', '#c8102e', .62);
  for (const [s, x] of [[SDE, -8], [SAT, 8]]) { const gg = G(g, x, 0, 34); for (const q of [-1, 1]) cyl(.2, .2, 12, mat(0x9aa2ae, { metalness: .8 }), 8, gg, q * 5, 6, 0); s.position.set(0, 11, .2); gg.add(s); }
  const VB = sign('ÜBERQUEREN STRENG VERBOTEN', 16, 2, '#d8102a', '#ffffff', '#ffffff', .55); VB.position.set(0, 18.5, 24.2); g.add(VB);
  const VI = textPlane(3.4, 2.4, 170, 120, (c, w, h) => { c.fillStyle = '#f4e01a'; c.beginPath(); c.roundRect(0, 0, w, h, 14); c.fill(); c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, 34); txt(c, 'VIGNETTE', w / 2, 19, 26, '#ffffff'); txt(c, '2026', w / 2, 76, 52, '#1a1a1a'); }); VI.position.set(1.3, 5.6, 30); VI.rotation.y = Math.PI / 2; g.add(VI);
  // lado alemán: contenedores y currywurst; lado austriaco: terraza del café con sombrillas
  const TR = tonnenReihe(g, -30, -6, Math.PI / 2); const IMB = imbiss(g, -32, 30, Math.PI / 2);
  for (let q = 0; q < 3; q++) { const tz = -40 + q * 11; cyl(1.6, 1.6, .2, mat(0xf4f0e8), 16, g, 36, 3.4, tz); cyl(.15, .15, 3.4, mat(0x2a2a2a), 6, g, 36, 1.7, tz); const um = new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.6, 12), mat(q % 2 ? 0xffffff : 0xc8102e, { roughness: .8 })); um.position.set(36, 8.2, tz); g.add(um); cyl(.1, .1, 8, mat(0xdddddd), 6, g, 36, 4, tz); }
  for (const [x, z] of [[-36, 50], [36, 50], [-36, -50], [36, -50], [-18, -20], [18, -20]]) laterne(g, x, z);
  for (const [x, z] of [[-30, 56], [30, 56], [-22, -74], [22, -74]]) tree(g, x, z, 1.1);
  for (let q = 0; q < 2; q++) { bench(g, -40, -30 + q * 14, Math.PI / 2); bench(g, 40, 6 + q * 14, -Math.PI / 2); }
  // pantallas gigantes (una por lado, mirando a la plaza)
  const SCR = []; for (const s of [-1, 1]) { const sg = G(g, s * 24, 0, -46); sg.rotation.y = s * -.35; for (const q of [-1, 1]) cyl(.5, .6, 22, mat(0x3a3e48, { metalness: .6 }), 10, sg, q * 10, 11, -.6); box(22, 12.6, 1.2, mat(0x1a1c22, { metalness: .5, roughness: .4 }), .2, sg, 0, 17, -.6);
    const cv = document.createElement('canvas'); cv.width = 800; cv.height = 450; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(20.6, 11.6), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.set(0, 17, .02); sg.add(m); SCR.push({ g: sg, cv, tx, m }); }
  return { g: shade(g), HS, GLASS, SB, ZH, TR, IMB, SCR, FL, BUNT, VI }; }

// ---------- Autobahn ----------
export function autobahn(scene, X) { const g = G(scene, X); plane(3000, 3000, mat(0xffffff, { roughness: 1, map: rep(grassT('#5aa444'), 200, 200) }), g, 0, -.05, 0);
  const lane = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#4a4e56'; c.fillRect(0, 0, w, h); const r = RNG(2); for (let i = 0; i < 3000; i++) { c.fillStyle = r() > .5 ? '#555a62' : '#42464e'; c.fillRect(r() * w, r() * h, 2, 2); } c.fillStyle = '#f4f4f4'; c.fillRect(6, 0, 8, h); c.fillRect(w - 14, 0, 8, h); for (let y = 0; y < h; y += 128) { c.fillRect(w / 3 - 4, y, 8, 64); c.fillRect(2 * w / 3 - 4, y, 8, 64); } });
  lane.wrapS = lane.wrapT = THREE.RepeatWrapping; lane.repeat.set(1, 40); const road = plane(30, 1600, mat(0xffffff, { map: lane, roughness: .8 }), g, 0, .03, 0);
  const road2 = plane(30, 1600, mat(0xffffff, { map: lane, roughness: .8 }), g, -36, .03, 0);
  box(2, 1.2, 1600, mat(0xc8c4bc, { roughness: .9 }), .1, g, -18, .6, 0); for (const x of [16, -54]) { box(.3, .8, 1600, mat(0xb8bcc4, { metalness: .8, roughness: .3 }), .05, g, x, 1.4, 0); for (let z = -800; z < 800; z += 8) box(.3, 1.4, .3, mat(0x9a9ea6, { metalness: .6 }), .02, g, x, .7, z); }
  // pórtico con carteles azules y señal de fin de límite
  const por = G(g, 0, 0, -60); for (const s of [-1, 1]) cyl(.5, .5, 16, mat(0x9aa2ae, { metalness: .7 }), 8, por, s * 17, 8, 0); box(36, 1, 1, mat(0x9aa2ae, { metalness: .7 }), .1, por, 0, 16, 0);
  const s1 = sign('AUTOBAHN · MÜNCHEN 42', 16, 3.6, '#1a4ab8', '#ffffff', '#ffffff', .4); s1.position.set(-6, 13, .6); por.add(s1);
  const nolim = textPlane(5, 5, 200, 200, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.stroke(); c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 6, 0, 7); c.clip(); for (let k = -5; k <= 5; k++) { c.lineWidth = 6; c.beginPath(); c.moveTo(w * .1 + k * 14, h * .9); c.lineTo(w * .9 + k * 14, h * .1); c.stroke(); } c.restore(); });
  nolim.position.set(9, 13, .6); por.add(nolim);
  for (let z = -700; z < 700; z += 36) { pine(g, 30 + (z * 7 % 20), z, 1.4 + (z % 3) * .2); pine(g, -70 - (z * 3 % 18), z + 10, 1.5); }
  mountains(g, 0, -200, 700, 7); return shade(g); }

// ---------- Kaffeehaus vienés ----------
function room(parent, X, w, d, h, wall, floor, ceil = 0xf4f0e8) { const g = G(parent, X); box(w, .4, d, floor, 0, g, 0, -.2, 0); box(w, h, .4, wall, 0, g, 0, h / 2, -d / 2); for (const s of [-1, 1]) box(.4, h, d, wall, 0, g, s * w / 2, h / 2, 0); box(w, .4, d, mat(ceil, { roughness: .9 }), 0, g, 0, h, 0); return g; }
export function kaffeehaus(scene, X) { const floor = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#1a1a1a' : '#f0ece4'; c.fillRect(x * 32, y * 32, 32, 32); } });
  const g = room(scene, X, 40, 30, 18, mat(0xf2e6cc, { roughness: .8 }), mat(0xffffff, { map: rep(floor, 6, 5), roughness: .35 }));
  const wd = mat(0x5a2e16, { roughness: .45 }); box(40, 6, .5, wd, .05, g, 0, 3, -14.6); for (const s of [-1, 1]) box(.5, 6, 30, wd, .05, g, s * 19.6, 3, 0);
  for (let k = -2; k <= 2; k++) { const m = box(5, 6, .2, new THREE.MeshStandardMaterial({ color: 0xd8e4ec, metalness: .9, roughness: .08 }), .05, g, k * 7.5, 11, -14.7); box(5.6, 6.6, .15, mat(0xc8a040, { metalness: .9, roughness: .3 }), .05, g, k * 7.5, 11, -14.78); }
  for (const x of [-10, 0, 10]) { const ch = G(g, x, 15.5, 0); sphere(1.2, glowM(0xfff0c8, 1.2), ch, 0, 0, 0, 12, 8); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; cyl(.06, .06, 2, mat(0xd8b040, { metalness: .9 }), 4, ch, Math.cos(a) * 1.6, -.4, Math.sin(a) * 1.6); sphere(.3, glowM(0xfff4d8, 2), ch, Math.cos(a) * 1.6, .7, Math.sin(a) * 1.6, 8, 6); } cyl(.05, .05, 2.4, mat(0xd8b040), 4, ch, 0, 1.6, 0); }
  const TABLES = []; for (const [x, z] of [[-9, -4], [0, -6], [9, -4], [-9, 6], [9, 6]]) { const t = G(g, x, 0, z); cyl(1.8, 1.8, .25, mat(0xf4f2ee, { roughness: .2 }), 24, t, 0, 4.1, 0); cyl(.2, .2, 4, mat(0x2a2a2a, { metalness: .5 }), 8, t, 0, 2, 0); cyl(1, 1, .2, mat(0x2a2a2a, { metalness: .5 }), 12, t, 0, .1, 0);
    for (const s of [-1, 1]) { const c = G(t, s * 3, 0, 0); c.rotation.y = s * Math.PI / 2; cyl(1, 1, .2, wd, 14, c, 0, 2.6, 0); for (const q of [-1, 1]) for (const r of [-1, 1]) cyl(.08, .08, 2.6, wd, 4, c, q * .6, 1.3, r * .6); const bk = new THREE.Mesh(new THREE.TorusGeometry(.9, .09, 6, 16, Math.PI), wd); bk.position.set(0, 3.6, -.8); c.add(bk); } TABLES.push(t); }
  // vitrina de tartas y barra
  const vit = G(g, 12, 0, 11); box(12, 4, 3, wd, .1, vit, 0, 2, 0); box(12, 2.6, 3, new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: .25, roughness: .05 }), .05, vit, 0, 5.3, 0);
  for (let k = 0; k < 5; k++) { const c = cyl(.9, .9, 1.1, mat([0x6a3a1a, 0xf4e0c8, 0xd8202a, 0xf29ab8, 0x8a5a2a][k], { roughness: .6 }), 16, vit, -4.6 + k * 2.3, 4.6, 0); cyl(.95, .95, .15, mat(0xffffff), 16, vit, -4.6 + k * 2.3, 5.2, 0); }
  const s = sign('CAFÉ WIEN · SEIT 1873', 14, 2, '#5a2e16', '#ffd890', '#c8a040', .55); s.position.set(0, 16.4, -14.3); g.add(s);
  const fl1 = flag(g, 'at', -17, -12, { h: 12, fw: 4.4, fh: 2.6, amp: .25 });
  return { g: shade(g), TABLES }; }

// ---------- estadio (Córdoba 1978) ----------
export function stadion(scene, X) { const g = G(scene, X); const gt = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#3a9a3a' : '#46aa44'; c.fillRect(0, i * h / 8, w, h / 8); } }); plane(160, 110, mat(0xffffff, { map: rep(gt, 1, 3), roughness: .9 }), g, 0, .02, 0);
  const lm = mat(0xffffff); box(.4, .05, 100, lm, 0, g, 0, .06, 0); const cc = new THREE.Mesh(new THREE.TorusGeometry(10, .2, 4, 48), lm); cc.rotation.x = Math.PI / 2; cc.position.y = .06; g.add(cc); for (const s of [-1, 1]) { box(.4, .05, 100, lm, 0, g, s * 70, .06, 0); box(140, .05, .4, lm, 0, g, 0, .06, s * 50); }
  for (const s of [-1, 1]) { const gl = G(g, s * 68, 0, 0); for (const q of [-1, 1]) cyl(.3, .3, 8, lm, 8, gl, 0, 4, q * 8); const cb = cyl(.3, .3, 16, lm, 8, gl, 0, 8, 0); cb.rotation.x = Math.PI / 2; }
  // tribunas con público de colores (instanciado)
  const n = 2600, geo = new THREE.BoxGeometry(1.3, 2, 1.1), IM = new THREE.InstancedMesh(geo, mat(0xffffff, { roughness: .8 }), n); const o = new THREE.Object3D(), col = new THREE.Color(); const r = RNG(5); let i = 0;
  for (const side of [-1, 1]) for (let row = 0; row < 13; row++) for (let q = 0; q < 100 && i < n; q++) { o.position.set(-75 + q * 1.5, 2 + row * 2.2, side * (62 + row * 2.4)); o.updateMatrix(); IM.setMatrixAt(i, o.matrix); col.set(side < 0 ? (r() > .5 ? '#c8102e' : '#ffffff') : ([' #111111', '#dd0000', '#ffce00'][Math.floor(r() * 3)].trim())); IM.setColorAt(i++, col); }
  IM.count = i; g.add(IM); for (const side of [-1, 1]) for (let row = 0; row < 13; row++) box(160, 1, 2.4, mat(0x8a8e96, { roughness: .9 }), 0, g, 0, .5 + row * 2.2, side * (62 + row * 2.4));
  const SB = G(g, 0, 0, -100); for (const q of [-1, 1]) cyl(.8, .8, 34, mat(0x3a3e48), 8, SB, q * 16, 17, 0); box(38, 14, 2, mat(0x111216), .2, SB, 0, 34, 0);
  const sc = textPlane(36, 12.4, 900, 310, (c, w, h) => { c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.font = `700 34px ${FONT}`; c.textAlign = 'center'; c.fillText('WM 1978 · CÓRDOBA', w / 2, 46); c.font = `700 52px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('ÖSTERREICH', w * .27, 130); c.fillText('DEUTSCHLAND', w * .73, 130);
    c.fillStyle = '#ff3a3a'; c.font = `700 150px ${FONT}`; c.fillText('3', w * .27, 270); c.fillText('2', w * .73, 270); c.fillStyle = '#ffffff'; c.fillText(':', w / 2, 262); }); sc.position.set(0, 34, 1.05); SB.add(sc);
  flag(g, 'at', -40, -58, { h: 18 }); flag(g, 'de', 40, -58, { h: 18 }); flag(g, 'at', -20, -58, { h: 18 }); flag(g, 'de', 20, -58, { h: 18 });
  for (const [x, z] of [[-80, -55], [80, -55], [-80, 55], [80, 55]]) { cyl(.8, 1, 40, mat(0x8a8e96, { metalness: .6 }), 8, g, x, 20, z); box(10, 6, 1, glowM(0xfff8e0, 1.4), .1, g, x, 42, z); }
  return { g: shade(g) }; }

// ---------- sala de control (Zollhaus por dentro) y sala del mapa ----------
export function kontrollraum(scene, X) { const g = room(scene, X, 50, 36, 22, mat(0x1a2232, { roughness: .7 }), mat(0x2a3040, { roughness: .4 }), 0x141a26);
  box(50, 22, .4, mat(0x1a2232, { roughness: .7 }), 0, g, 0, 11, 18);   // pared delantera (los primeros planos miran hacia aquí)
  const MON = []; const COLS = 7, ROWS = 4; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 150; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const x = (c - (COLS - 1) / 2) * 6.4, y = 4.2 + r * 4.1; box(6.2, 3.9, .6, mat(0x0a0a0c, { metalness: .5 }), .1, g, x, y, -17.4); const m = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.5), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.set(x, y, -17.08); g.add(m); MON.push({ cv, tx, m, i: r * COLS + c }); }
  const desk = G(g, 0, 0, -9); box(36, 3.4, 5, mat(0x2a3446, { metalness: .4, roughness: .4 }), .2, desk, 0, 1.7, 0); box(36, .3, 5.4, mat(0x3a4a62, { metalness: .5 }), .05, desk, 0, 3.5, 0);
  for (let k = -3; k <= 3; k++) { box(3, .2, 1.4, mat(0x111114), .05, desk, k * 5, 3.75, 1); for (let l = 0; l < 6; l++) box(.3, .1, .3, glowM([0xff3a3a, 0x3aff6a, 0xffd23f][l % 3], 2), .02, desk, k * 5 - 1 + l * .4, 3.85, -1); }
  for (const x of [-12, 0, 12]) { const ch = G(g, x, 0, -4); box(2.6, .5, 2.6, mat(0x1a1a1e), .2, ch, 0, 2.4, 0); box(2.6, 3, .4, mat(0x1a1a1e), .2, ch, 0, 4, 1.2); cyl(.2, .2, 2.2, mat(0x5a5a62, { metalness: .8 }), 6, ch, 0, 1.1, 0); }
  const red = []; for (const x of [-18, 18]) { const l = box(1.6, .8, .8, glowM(0xff2020, .2), .2, g, x, 20, -17); red.push(l); }
  // puertas blindadas a los lados con luz de cerrojo
  const DOORS = []; for (const s of [-1, 1]) { const d = G(g, s * 24.7, 0, 6); d.rotation.y = -s * Math.PI / 2; box(8, 12, .6, mat(0x5a626e, { metalness: .8, roughness: .35 }), .1, d, 0, 6, 0); for (let k = 0; k < 4; k++) box(7, .2, .7, mat(0x3a424e, { metalness: .8 }), .02, d, 0, 2 + k * 3, 0); const lk = box(1, 1, .3, glowM(0x3aff6a, 2), .1, d, 3, 6, .45); DOORS.push({ d, lk }); }
  const ceil = []; for (let k = -1; k <= 1; k++) ceil.push(box(14, .3, 1.6, glowM(0xd8e8ff, 1.2), .05, g, k * 16, 21.7, 0));
  return { g: shade(g), MON, red, DOORS, ceil }; }
export function kartenraum(scene, X) { const g = room(scene, X, 46, 34, 24, mat(0x0e1626, { roughness: .6 }), mat(0x1a2232, { roughness: .3 }), 0x0a0e18);
  box(46, 24, .4, mat(0x0e1626, { roughness: .6 }), 0, g, 0, 12, 17);
  const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 720; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; box(38, 22, .8, mat(0x0a0a0e, { metalness: .5 }), .2, g, 0, 12.5, -16.6); const m = new THREE.Mesh(new THREE.PlaneGeometry(36.4, 20.5), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.set(0, 12.5, -16.15); g.add(m);
  const SPK = []; for (const s of [-1, 1]) { const sp = G(g, s * 21, 20, -14); box(3, 4, 2, mat(0x1a1a1e), .3, sp, 0, 0, 0); for (let k = 0; k < 3; k++) cyl(.7 - k * .2, .7 - k * .2, .1, mat(0x3a3a42), 16, sp, 0, -.5 + k * 0, 1.05).rotation.x = Math.PI / 2; const led = sphere(.25, glowM(0xff2020, .2), sp, 0, 1.4, 1.05, 8, 6); SPK.push({ sp, led }); }
  box(30, 3, 6, mat(0x1e2838, { metalness: .4 }), .3, g, 0, 1.5, 0); for (let k = 0; k < 30; k++) box(.4, .1, .4, glowM([0x3ab8ff, 0x3aff9a][k % 2], 1.6), .02, g, -13 + k * .9, 3.06, (k % 3 - 1) * 1.6);
  const DOORS = []; for (const s of [-1, 1]) { const d = G(g, s * 22.7, 0, 4); d.rotation.y = -s * Math.PI / 2; box(8, 12, .6, mat(0x5a626e, { metalness: .8, roughness: .35 }), .1, d, 0, 6, 0); const lk = box(1, 1, .3, glowM(0x3aff6a, 2), .1, d, 3, 6, .45); DOORS.push({ d, lk }); }
  return { g: shade(g), cv, tx, m, SPK, DOORS }; }

// ---------- cuarto de Max (lado austriaco) ----------
export function maxZimmer(scene, X) { const wp = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e8eef4'; c.fillRect(0, 0, w, h); c.fillStyle = '#d6dee8'; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 14, h); });
  const g = room(scene, X, 30, 22, 17, mat(0xffffff, { map: rep(wp, 4, 2) }), mat(0xffffff, { map: rep(noiseTex('#b08a5a', ['#9a744a', '#c09a6a'], 1200, 3, 1), 4, 4), roughness: .7 }));
  const bed = G(g, -8, 0, -6); box(7, 2, 11, mat(0x6a4a2a), .2, bed, 0, 1, 0); box(6.6, 1, 10.6, mat(0xf4f4f4), .3, bed, 0, 2.4, 0); box(6.6, .6, 6, mat(0xc8102e), .3, bed, 0, 3, 2); box(4, 1, 2, mat(0xffffff), .4, bed, 0, 3.2, -4);
  const desk = G(g, 8, 0, -9); box(9, .4, 4, mat(0xf4f0e8), .05, desk, 0, 4.2, 0); for (const s of [-1, 1]) box(.4, 4.2, 4, mat(0xf4f0e8), .02, desk, s * 4.3, 2.1, 0);
  // póster de fútbol y banderas: una austriaca grande y una alemana pequeña (es alemán pero vive aquí)
  const fa = textPlane(8, 5, 300, 188, (c, w, h) => { ['#c8102e', '#ffffff', '#c8102e'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }); fa.position.set(-4, 11, -10.75); g.add(fa);
  const fd = textPlane(3, 1.9, 150, 95, (c, w, h) => { ['#111', '#dd0000', '#ffce00'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }); fd.position.set(7, 11.6, -10.75); g.add(fd);
  const ball = G(g, 2, 0, 2); return { g: shade(g), ball }; }
