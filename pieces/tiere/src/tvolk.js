// TIERE — reparto propio (nada de la referencia). Animales del tamaño de un humano, articulados como los muñecos, con orejas, hocico, cola y pelaje.
// ICH (el espadachín): abrigo largo azul petróleo con ribetes plateados, bufanda roja, sombrero negro de ala ancha, pelo largo plateado, dos vainas cruzadas a la espalda.
// JONAS (el alumno): túnica verde hoja con cinturón de cuero, una espada al cinto, pecas, pelo rubio arena, siempre sonriendo.
// ZARA (la leona), el GRAN LOBO de ojos amarillos (cicatriz), lobos, águilas, serpientes, rinocerontes; antes de la guerra: osos panaderos, castores constructores, ovejas que tejen.
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex, RNG } from './engine.js';
import { mk, FONT } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
// pelaje: mechones finos sobre el color base (se tiñe con el color del material)
const FUR = {}; function furT(a, b, n = 1600, seed = 3) { const k = a + b + n; if (FUR[k]) return FUR[k]; const r = RNG(seed);
  return FUR[k] = canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 1.6; c.globalAlpha = .5; for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 4, y + 5 + r() * 6); c.stroke(); } }, [2, 2]); }
const furM = (col, dark, o = {}) => new THREE.MeshStandardMaterial({ color: 0xffffff, map: furT(col, dark, o.n, o.seed), roughness: .95 });
const scaleT = (a, b) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 3; for (let y = 0; y < h + 20; y += 18) for (let x = (y / 18 % 2) * 12; x < w + 20; x += 24) { c.beginPath(); c.arc(x, y, 12, 0, PI); c.stroke(); } }, [3, 3]);
// parche de hocico: trozo de cilindro entre la cabeza (r .66) y la cara (r .665)
function muzzle(o, col, o2 = {}) { const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = hex(col); c.beginPath(); c.ellipse(w / 2, h * (o2.y ?? .7), w * (o2.rx ?? .3), h * (o2.ry ?? .26), 0, 0, 7); c.fill();
    if (o2.chest) { c.beginPath(); c.ellipse(w / 2, h * .98, w * .22, h * .12, 0, 0, 7); c.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.663, .663, 1.0, 32, 1, true, -1.05, 2.1), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -1 })); m.position.y = .64; o.head.add(m); return m; }
const nose = (o, col = 0x2a1a14, y = .6, s = 1) => { const n = box(.3 * s, .18 * s, .14, mat(col, { roughness: .4 }), .07, o.head, 0, y, .69); return n; };
function earsRound(o, col, inner, s = 1) { for (const k of [-1, 1]) { const e = sphere(.26 * s, mat(col, { roughness: .9 }), o.head, k * .48, 1.32, -.05, 12, 8); e.scale.z = .45; sphere(.15 * s, mat(inner, { roughness: .9 }), o.head, k * .48, 1.32, .04, 10, 6).scale.z = .3; } }
function earsPoint(o, col, inner, s = 1) { for (const k of [-1, 1]) { const g = G(o.head, k * .4, 1.36, 0); g.rotation.z = -k * .22; const e = new THREE.Mesh(new THREE.ConeGeometry(.24 * s, .62 * s, 4), mat(col, { roughness: .9 })); e.rotation.y = PI / 4; e.scale.z = .5; g.add(e); const i_ = new THREE.Mesh(new THREE.ConeGeometry(.13 * s, .4 * s, 4), mat(inner)); i_.rotation.y = PI / 4; i_.scale.z = .3; i_.position.set(0, -.04, .06); g.add(i_); } }
// cola: cadena de 4 segmentos (se mueve con o.tailT(T, amp))
function tail(o, m, len = 2.2, r = .16, tuft = null, o2 = {}) { const segs = []; let p = G(o.hips, 0, o2.y ?? -.25, -.55); for (let i = 0; i < 4; i++) { const s = cyl(r * (1 - i * .15), r * (1 - (i + 1) * .15), len / 4, m, 8, p, 0, -len / 8, 0); segs.push(p); const n = G(p, 0, -len / 4, 0); p = n; }
  segs[0].rotation.x = o2.rx ?? 2.3; if (tuft) sphere(r * 1.9, tuft, p, 0, 0, 0, 10, 8).scale.y = 1.4;
  o.tailT = (T, a = 1, sp = 3) => { segs[0].rotation.z = Math.sin(T * sp) * .25 * a; for (let i = 1; i < 4; i++) { segs[i].rotation.x = -.18 + Math.sin(T * sp - i * .8) * .12 * a; segs[i].rotation.z = Math.sin(T * sp - i * .9) * .2 * a; } }; o.tailT(0); return segs; }
// ojos brillantes (lobos de noche): dos puntos emisivos delante de los ojos del kit
function glowEyes(o, col = 0xffd23a) { const g = G(o.head, 0, 0, 0); const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  for (const k of [-1, 1]) { const s = new THREE.Mesh(new THREE.CircleGeometry(.1, 14), m); s.position.set(k * .24, .82, .69); g.add(s); } g.visible = false; o.props.glow = g; o.props.glowM = m; return g; }
function claws(o, col = 0xf4f0e8) { const m = mat(col, { roughness: .3 }); o.props.claws = []; for (const hd of [o.aL.hand, o.aR.hand]) { const g = G(hd, 0, -.48, .1); for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.07, .34, 6), m); c.position.set(-.24 + i * .24, -.1, .1); c.rotation.x = PI; g.add(c); } o.props.claws.push(g); } }
const furBody = (m, belly, bellyY = .9) => sp => { box(2.12, 2.08, 1.14, m, .16, sp, 0, 1.02, 0); if (belly) box(1.2, 1.6, .06, belly, .2, sp, 0, bellyY, .57); };
// ---------- ICH: der Schwertkämpfer ----------
const ichCoat = sp => { const c = mat(0x1e4a5a, { roughness: .55 }), tr = mat(0xc8d0d8, { metalness: .8, roughness: .25 }); box(2.16, 2.1, 1.16, c, .14, sp, 0, 1.02, 0);
  box(.7, 1.9, .06, mat(0xe8e4dc), .02, sp, 0, 1.05, .59); for (const s of [-1, 1]) { const l = box(.36, 1.9, .07, c, .02, sp, s * .5, 1.05, .6); l.rotation.z = s * .14; box(.06, 1.9, .07, tr, .01, sp, s * .7, 1.05, .62); }
  for (let k = 0; k < 4; k++) sphere(.07, tr, sp, .42, .4 + k * .42, .64, 8, 6); box(2.2, .3, 1.2, mat(0x3a2414, { roughness: .6 }), .06, sp, 0, .18, 0); box(.42, .36, .1, tr, .04, sp, 0, .18, .62);
  // bufanda roja
  const sc = mat(0xc8202a, { roughness: .85 }); box(1.7, .42, 1.3, sc, .18, sp, 0, 2.05, 0); const tl = box(.42, 1.1, .14, sc, .08, sp, -.5, 1.55, .66); tl.rotation.z = .12;
  // dos vainas cruzadas a la espalda
  for (const s of [-1, 1]) { const v = G(sp, 0, 1.1, -.7); v.rotation.z = s * .62; cyl(.14, .16, 3.6, mat(0x1a1a1e, { roughness: .4 }), 10, v, 0, 0, 0); cyl(.17, .17, .2, tr, 10, v, 0, 1.5, 0); cyl(.17, .17, .2, tr, 10, v, 0, -1.4, 0); } };
export function makeIch(scene) { return fin(mk(scene, S({ seed: 7101, scale: 1.0, skin: 0xf2d0b6, shirt: 0x1e4a5a, shirt2: 0x1e4a5a, cuffs: 0xc8d0d8, pants: 0x22262e, skirt: 0x1e4a5a, shoes: 0x2a1a12, sole: 0x111111, hairBuild: NOHAIR,
  torsoDetail: ichCoat, face: { iris: '#5a8aa8', browColor: '#c8ccd4', blush: .15 } }), [o => { const g = G(o.head, 0, 1.22, 0); o.props.hat = g; const m = mat(0x18181c, { roughness: .6 });
    cyl(1.55, 1.55, .1, m, 28, g, 0, .05, 0); cyl(.82, .9, .85, m, 24, g, 0, .45, 0); cyl(.92, .92, .2, mat(0xb8c0c8, { metalness: .8, roughness: .25 }), 24, g, 0, .18, 0); g.rotation.x = -.08; }])); }
// ---------- JONAS ----------
const tunika = sp => { const t = mat(0x4aa84a, { roughness: .8 }); box(2.12, 2.08, 1.14, t, .14, sp, 0, 1.02, 0); box(2.16, .3, 1.18, mat(0x7a4a24, { roughness: .6 }), .06, sp, 0, .25, 0); box(.36, .3, .1, mat(0xd8b040, { metalness: .8, roughness: .3 }), .04, sp, 0, .25, .63);
  box(.7, .5, .06, mat(0x3a8a3a), .03, sp, 0, 1.85, .58); const s = G(sp, -1.05, .2, .2); s.rotation.z = .35; cyl(.12, .14, 2.6, mat(0x5a3a1a, { roughness: .5 }), 8, s, 0, -1.2, 0); };
export function makeJonas(scene) { return fin(mk(scene, S({ seed: 7102, scale: .92, skin: 0xf8d6bc, shirt: 0x4aa84a, shirt2: 0xf0e8d4, cuffs: 0x3a8a3a, pants: 0x6a5238, shoes: 0x5a3a1a, sole: 0x2a1a10, hairBuild: NOHAIR,
  torsoDetail: tunika, face: { iris: '#4a8a3a', browColor: '#b8904a', blush: .6, freckles: 1 } }))); }
// ---------- ZARA, la leona ----------
export function makeZara(scene) { const fm = furM('#c8904a', '#9a6428', { seed: 5 }), cream = furM('#f4dcae', '#d8b880', { seed: 6 });
  const o = fin(mk(scene, S({ seed: 7103, scale: 1.12, skin: 0xc8904a, shirt: 0xc8904a, shirt2: 0xc8904a, pants: 0xb88040, shoes: 0xb07838, sole: 0x8a5a2a, hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: sp => { furBody(fm, cream)(sp); const n = new THREE.Mesh(new THREE.TorusGeometry(.7, .06, 6, 20, PI), mat(0x6a3a1a)); n.rotation.z = PI; n.position.set(0, 1.95, .6); sp.add(n);
      for (let i = 0; i < 5; i++) { const a = PI + .4 + i * .58, t = new THREE.Mesh(new THREE.ConeGeometry(.07, .26, 6), mat(0xf4f0e0)); t.position.set(Math.cos(a) * .7, 1.95 + Math.sin(a) * .7 - .14, .62); t.rotation.z = PI; sp.add(t); } },
    face: { iris: '#e8a820', browColor: '#8a5a20', blush: .2 } }), [o => { for (const k of [-1, 1]) { const e = sphere(.2, mat(0xb07830, { roughness: .9 }), o.head, k * .52, 1.22, .02, 12, 8); e.scale.set(1, 1.1, .45); sphere(.11, mat(0x5a3418), o.head, k * .52, 1.22, .1, 8, 6).scale.z = .3; }
    for (let i = 0; i < 9; i++) { const a = -PI * .5 + (i / 8) * PI, x = Math.sin(a) * .68, y = .42 + Math.cos(a) * -.05 + (Math.abs(i - 4) / 4) * .5; const t = new THREE.Mesh(new THREE.ConeGeometry(.16, .5, 5), fm); t.position.set(x * 1.04, y, -.05 + Math.cos(a) * .12); t.rotation.z = -a * .9 + PI; o.head.add(t); }
    muzzle(o, 0xf8e4c0, { y: .72, rx: .34, ry: .26, chest: true }); box(.26, .15, .1, mat(0x7a3a30, { roughness: .35 }), .06, o.head, 0, .6, .68);
    for (const k of [-1, 1]) for (let j = 0; j < 3; j++) sphere(.025, mat(0x5a3418), o.head, k * (.16 + j * .07), .52 - j * .03, .668, 5, 4); tail(o, fm, 2.6, .15, mat(0x6a4020, { roughness: .95 })); claws(o); }]));
  o.headMesh = o.head; return o; }
// ---------- LÖWENBABYS (cuadrúpedos pequeños) ----------
export function loewenjunges(seed = 1) { const g = new THREE.Group(); const fm = furM('#e0b060', '#b88838', { seed: 9 + seed }), cr = mat(0xf8e4bc, { roughness: .9 });
  const body = sphere(.8, fm, g, 0, 1.0, 0, 16, 12); body.scale.set(.85, .8, 1.25); const head = G(g, 0, 1.6, .95); g.userData.head = head; sphere(.72, fm, head, 0, 0, 0, 16, 12);
  sphere(.36, cr, head, 0, -.2, .5, 12, 8).scale.set(1.2, .8, .7); box(.24, .14, .12, mat(0x8a4a3a, { roughness: .4 }), .06, head, 0, -.04, .76);
  for (const k of [-1, 1]) { sphere(.2, fm, head, k * .5, .52, -.05, 10, 6).scale.z = .5; const e = sphere(.12, mat(0x1a120c, { roughness: .1 }), head, k * .27, .14, .62, 10, 8); sphere(.04, mat(0xffffff), head, k * .27 + .03, .18, .72, 6, 4); }
  const legs = []; for (const [x, z] of [[-.38, .55], [.38, .55], [-.38, -.55], [.38, -.55]]) { const l = G(g, x, .75, z); cyl(.17, .2, .75, fm, 8, l, 0, -.38, 0); sphere(.22, cr, l, 0, -.72, .05, 8, 6); legs.push(l); }
  const t = G(g, 0, 1.1, -.95); t.rotation.x = -.9; cyl(.07, .05, 1.0, fm, 6, t, 0, .5, 0); sphere(.13, mat(0x8a5a2a), t, 0, 1.0, 0, 8, 6); g.userData.tail = t; g.userData.legs = legs;
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
// ---------- LOBOS ----------
function wolfAcc(o, col, inner, snoutC) { earsPoint(o, col, inner, 1.1); muzzle(o, 0xe8e8ec, { y: .78, rx: .26, ry: .2 });
  const sn = G(o.head, 0, .5, .62); box(.62, .4, .62, mat(snoutC, { roughness: .9 }), .14, sn, 0, 0, .2); box(.28, .16, .14, mat(0x111114, { roughness: .3 }), .06, sn, 0, .14, .52);
  const jaw = G(sn, 0, -.14, -.05); box(.52, .14, .56, mat(0xe8e8ec, { roughness: .9 }), .06, jaw, 0, -.07, .22); for (const k of [-1, 1]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.05, .16, 5), mat(0xffffff)); f.position.set(k * .18, .02, .46); jaw.add(f); }
  o.props.jaw = jaw; o.jaw = k => { jaw.rotation.x = .1 + k * .55; }; glowEyes(o); }
export function makeWolf(scene, i = 0, boss = false) { const cols = [['#6a6e78', '#3a3e48'], ['#8a8e96', '#4a4e58'], ['#4a4a52', '#22222a'], ['#9a8a7a', '#5a4a3a']][i % 4];
  const fm = furM(cols[0], cols[1], { seed: 20 + i }), c0 = parseInt(cols[0].slice(1), 16);
  const o = fin(mk(scene, S({ seed: 7200 + i, scale: boss ? 1.45 : 1.1 + (i % 3) * .07, skin: c0, shirt: c0, shirt2: c0, pants: c0, shoes: 0x2a2a30, sole: 0x111111, hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: sp => { furBody(fm, furM('#d8d8dc', '#a8a8b0', { seed: 30 }), 1.1)(sp); if (boss) { for (let k = 0; k < 3; k++) box(.08, .9, .05, mat(0xd0b0a8), .02, sp, -.4 + k * .16, 1.3, .6).rotation.z = .6; const pf = box(2.3, .5, 1.3, furM('#3a3a42', '#18181e', { seed: 33 }), .25, sp, 0, 1.95, 0); } },
    face: { iris: '#f0c020', browColor: '#2a2a2e', blush: 0 } }), [o => { wolfAcc(o, c0, 0xd8b0b0, c0); tail(o, fm, 2.2, .2, null, { rx: 2.6 }); claws(o, 0xd8d0c0); if (boss) { const sc = box(.06, .5, .05, mat(0x8a3a3a), .02, o.head, -.25, .9, .69); sc.rotation.z = .4; } }]));
  return o; }
// ---------- ADLER ----------
export function makeAdler(scene, i = 0) { const fm = furM('#6a4224', '#3a2210', { seed: 40 + i, n: 900 }), wh = furM('#f8f6f0', '#d8d4cc', { seed: 41 });
  const o = fin(mk(scene, S({ seed: 7300 + i, scale: 1.0 + (i % 2) * .08, skin: 0xf8f6f0, shirt: 0x6a4224, shirt2: 0x6a4224, pants: 0x5a3a1c, shoes: 0xf0c020, sole: 0xc89a10, hairBuild: NOHAIR, sleeveShort: false,
    torsoDetail: furBody(fm), face: { iris: '#f0c020', browColor: '#3a2210', blush: 0 } }), [o => { const b = G(o.head, 0, .52, .64); const bm = mat(0xf0b420, { roughness: .35 }); box(.42, .34, .5, bm, .1, b, 0, .05, .18); const tip = new THREE.Mesh(new THREE.ConeGeometry(.14, .4, 6), bm); tip.rotation.x = PI * .62; tip.position.set(0, -.12, .44); b.add(tip);
    o.props.wings = []; for (const [s, a] of [[-1, o.aL], [1, o.aR]]) { const w = G(a.sh, s * .45, -.4, -.2); for (let k = 0; k < 5; k++) { const f = box(.14, 2.4 - k * .25, .9, k % 2 ? fm : furM('#5a3618', '#2a1808', { seed: 44 }), .06, w, s * (.1 + k * .14), -1.0 - k * .15, -.2 - k * .05); f.rotation.x = .08 * k; } box(.2, .5, .7, wh, .05, w, s * .05, .1, -.1); o.props.wings.push(w); }
    const tl = G(o.hips, 0, -.4, -.6); for (let k = -2; k <= 2; k++) { const f = box(.24, .1, 1.3, wh, .04, tl, k * .2, 0, -.5); f.rotation.y = k * .16; } tl.rotation.x = .5; }]));
  return o; }
// ---------- SCHLANGEN ----------
export function makeSchlange(scene, i = 0) { const cols = [['#3a9a3a', '#1e5a1e'], ['#6a8a2a', '#3a5214'], ['#2a7a6a', '#14483a'], ['#8a7a2a', '#4a4014']][i % 4]; const sm = new THREE.MeshStandardMaterial({ color: 0xffffff, map: scaleT(cols[0], cols[1]), roughness: .4 }), c0 = parseInt(cols[0].slice(1), 16);
  const o = fin(mk(scene, S({ seed: 7400 + i, scale: 1.05, skin: c0, shirt: c0, shirt2: c0, pants: c0, shoes: c0, sole: parseInt(cols[1].slice(1), 16), hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: sp => { box(2.12, 2.08, 1.14, sm, .16, sp, 0, 1.02, 0); box(1.0, 1.9, .06, mat(0xe8d890, { roughness: .5 }), .1, sp, 0, 1.0, .58); for (let k = 0; k < 6; k++) box(.9, .04, .07, mat(0xb8a860), 0, sp, 0, .2 + k * .32, .6); },
    face: { iris: '#f0d020', browColor: '#1e3a1e', blush: 0 } }), [o => { const hd = G(o.head, 0, 1.18, .1); const hm = sm; const cap = sphere(.78, hm, hd, 0, 0, 0, 16, 10); cap.scale.set(1.05, .36, 1.2);
    const tg = G(o.head, 0, .32, .66); o.props.tongue = tg; const tm = mat(0xd8203a, { roughness: .4 }); box(.06, .04, .4, tm, .01, tg, 0, 0, .2); for (const k of [-1, 1]) { const f = box(.04, .04, .18, tm, .01, tg, k * .05, 0, .46); f.rotation.y = k * .4; } tg.scale.z = 0;
    tail(o, sm, 3.4, .32, null, { y: -1.0, rx: 2.9 }); }]));
  return o; }
// ---------- NASHÖRNER ----------
export function makeNashorn(scene, i = 0) { const fm = furM('#8a8a90', '#5a5a62', { seed: 50 + i, n: 500 }), plate = mat(0x6a6a72, { roughness: .6 });
  const o = fin(mk(scene, S({ seed: 7500 + i, scale: 1.75, skin: 0x8a8a90, shirt: 0x8a8a90, shirt2: 0x8a8a90, pants: 0x7a7a80, shoes: 0x4a4a50, sole: 0x2a2a30, hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: sp => { furBody(fm)(sp); for (let k = 0; k < 3; k++) box(2.3, .5, 1.3, plate, .2, sp, 0, .5 + k * .62, 0); box(2.6, .6, 1.5, plate, .25, sp, 0, 2.0, -.05); }, face: { iris: '#2a1a10', browColor: '#3a3a42', blush: 0 } }),
    [o => { earsPoint(o, 0x8a8a90, 0xb89a9a, .8); const h = G(o.head, 0, .52, .66); const hm = mat(0xe8dcc0, { roughness: .45 }); const h1 = new THREE.Mesh(new THREE.ConeGeometry(.15, .55, 10), hm); h1.position.set(0, .1, .3); h1.rotation.x = .5; h.add(h1);
      box(.9, .42, .4, mat(0x9a9aa0, { roughness: .9 }), .18, o.head, 0, .36, .6); }]));
  return o; }
// ---------- antes de la guerra: Bären (panaderos), Biber (constructores), Schafe (tejen) ----------
export function makeBaer(scene, i = 0) { const fm = furM('#7a4a24', '#4a2a10', { seed: 60 + i }), ap = mat(0xfafafa, { roughness: .8 });
  const o = fin(mk(scene, S({ seed: 7600 + i, scale: 1.3, skin: 0x7a4a24, shirt: 0x7a4a24, shirt2: 0x7a4a24, pants: 0x6a3a1a, shoes: 0x4a2a10, sole: 0x2a1a08, hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: sp => { furBody(fm)(sp); box(1.7, 1.9, .08, ap, .06, sp, 0, .9, .6); box(.9, .6, .1, mat(0xf0b030), .04, sp, 0, .7, .66); }, face: { iris: '#2a1a0a', browColor: '#3a2010', blush: .3 } }),
    [o => { earsRound(o, 0x7a4a24, 0xc8a080); muzzle(o, 0xd8b088, { y: .74, rx: .3, ry: .24 }); nose(o, 0x1a120c, .62); const ht = G(o.head, 0, 1.25, 0); cyl(.68, .62, .3, ap, 18, ht, 0, .1, 0); const top = sphere(.85, ap, ht, 0, .7, 0, 14, 10); top.scale.y = .6; }]));
  return o; }
export function makeBiber(scene, i = 0) { const fm = furM('#8a5a30', '#5a3416', { seed: 70 + i });
  const o = fin(mk(scene, S({ seed: 7700 + i, scale: .95, skin: 0x8a5a30, shirt: 0xf08a20, shirt2: 0x8a5a30, pants: 0x3a5a8a, shoes: 0x3a2a1a, sole: 0x1a1a1a, hairBuild: NOHAIR,
    torsoDetail: sp => { box(2.12, 2.08, 1.14, mat(0xf08a20, { roughness: .7 }), .14, sp, 0, 1.02, 0); for (const s of [-1, 1]) box(.2, 2.08, .06, mat(0xf4f4f0, { emissive: 0x888888, emissiveIntensity: .3 }), .02, sp, s * .55, 1.02, .58); },
    face: { iris: '#2a1a0a', browColor: '#3a2010', blush: .3 } }), [o => { earsRound(o, 0x8a5a30, 0xc89a70, .7); muzzle(o, 0xc89a70, { y: .74 }); nose(o, 0x1a120c, .64, .8); for (const k of [-1, 1]) box(.16, .26, .06, mat(0xfff8e8, { roughness: .3 }), .03, o.head, k * .09, .36, .68);
    const hh = G(o.head, 0, 1.2, 0); const hm = mat(0xffd23f, { roughness: .4 }); const d = new THREE.Mesh(new THREE.SphereGeometry(.75, 16, 8, 0, PI * 2, 0, PI / 2), hm); d.position.y = .05; hh.add(d); cyl(.85, .85, .06, hm, 18, hh, 0, .05, .1);
    const t = G(o.hips, 0, -.6, -.6); t.rotation.x = 1.2; box(.9, .16, 1.6, mat(0x4a3020, { roughness: .6 }), .3, t, 0, 0, -.8); }]));
  return o; }
export function makeSchaf(scene, i = 0) { const wool = new THREE.MeshStandardMaterial({ color: 0xffffff, map: canvasTex(256, 256, (c, w, h) => { const r = RNG(80 + i); c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); for (let k = 0; k < 500; k++) { c.fillStyle = r() > .5 ? '#ffffff' : '#ddd6c8'; c.beginPath(); c.arc(r() * w, r() * h, 4 + r() * 7, 0, 7); c.fill(); } }, [2, 2]), roughness: 1 });
  const pull = [0xd83a5a, 0x3a7ad8, 0x8a4ad8][i % 3];
  const o = fin(mk(scene, S({ seed: 7800 + i, scale: 1.0, skin: 0x3a3238, shirt: pull, shirt2: 0xf4f0e6, pants: 0xf4f0e6, shoes: 0x2a2228, sole: 0x111111, hairBuild: NOHAIR,
    torsoDetail: sp => { const pm = mat(pull, { roughness: .95 }); box(2.12, 2.08, 1.14, pm, .16, sp, 0, 1.02, 0); for (let k = 0; k < 6; k++) box(2.16, .08, 1.18, mat(0xffffff, { roughness: .9 }), .02, sp, 0, .3 + k * .3, 0); },
    face: { iris: '#2a1a0a', browColor: '#1a1418', blush: .5 } }), [o => { const g = G(o.head, 0, 1.15, -.05); const r = RNG(90 + i); for (let k = 0; k < 11; k++) { const a = k / 11 * PI * 2; sphere(.32 + r() * .08, wool, g, Math.cos(a) * .55, .05 + r() * .2, Math.sin(a) * .5 - .05, 10, 8); } sphere(.45, wool, g, 0, .3, 0, 10, 8);
    for (const k of [-1, 1]) { const e = box(.5, .2, .26, mat(0x3a3238), .08, o.head, k * .78, .8, 0); e.rotation.z = k * .5; } }]));
  return o; }
