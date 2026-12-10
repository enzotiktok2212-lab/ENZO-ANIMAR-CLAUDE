// STREAK — reparto propio (nada del original).
// ICH (≈14, narrador): pijama-mono de zorro naranja con barriga blanca, capucha con orejas puntiagudas y cola; pelo castaño que asoma.
// FREUND «TIM» (≈14): cazadora vaquera sobre camiseta blanca, pantalón negro, zapatillas blancas, pelo negro despeinado, funda del móvil amarilla.
// OMA: rebeca rosa, falda gris, moño blanco, gafas. OPA: chaleco de punto marrón, camisa de cuadros, pelo gris, gafas, bigote.
// MILLIONÄR: traje azul marino con chaleco, cadena de oro, gafas de sol, pelo engominado. Animales: papagayo Rudi (verde, pecho amarillo) y el perro del vecino (beagle).
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, glasses, mustache, shades } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const fabric = (base, line, n = 14) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.globalAlpha = .18; c.lineWidth = 1; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(0, i * h / n); c.lineTo(w, i * h / n + 6); c.stroke(); } }, [1, 1]);
const fm = (col, line = '#000000', r = .85) => new THREE.MeshStandardMaterial({ color: 0xffffff, map: fabric(hex(col), line), roughness: r });

// ---------- ICH: mono de zorro ----------
const ORA = 0xe8762a, WHT = 0xfaf4ea;
const foxTorso = sp => { const o = fm(ORA, '#8a3a0a', 18), w = mat(WHT, { roughness: .95 }); box(2.14, 2.08, 1.16, o, .18, sp, 0, 1.02, 0); box(1.2, 1.7, .08, w, .3, sp, 0, .95, .58);
  box(.06, 1.9, .05, mat(0x8a3a0a), .01, sp, 0, 1.0, .63); for (let k = 0; k < 4; k++) sphere(.06, mat(0x6a2a0a), sp, .18, .4 + k * .4, .63, 6, 4); };
const foxHood = h => { const o = mat(ORA, { roughness: .95 }), w = mat(WHT, { roughness: .95 }), dk = mat(0x3a1a0a, { roughness: .9 });
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.84, 24, 14, 0, 6.283, 0, 1.6), o); cap.position.y = .78; cap.scale.set(1.02, .92, 1); h.add(cap);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.7, .14, 10, 28), w); rim.position.set(0, .68, .38); rim.scale.set(1, 1.05, 1); h.add(rim);
  for (const s of [-1, 1]) { const e = G(h, s * .5, 1.55, -.05); e.rotation.z = -s * .25; const c = new THREE.Mesh(new THREE.ConeGeometry(.34, .8, 4), o); c.rotation.y = PI / 4; c.scale.z = .5; e.add(c); const i_ = new THREE.Mesh(new THREE.ConeGeometry(.2, .5, 4), w); i_.rotation.y = PI / 4; i_.scale.z = .3; i_.position.set(0, -.08, .09); e.add(i_); const tip = new THREE.Mesh(new THREE.ConeGeometry(.12, .22, 4), dk); tip.rotation.y = PI / 4; tip.position.y = .32; tip.scale.z = .5; e.add(tip); }
  // flequillo castaño bajo la capucha
  for (let i = -2; i <= 2; i++) { const t = box(.28, .4, .24, mat(0x7a4a22, { roughness: .7 }), .1, h, i * .22, 1.12, .55); t.rotation.set(-.4, 0, i * .12); } };
export function makeIch(scene) { const o = fin(mk(scene, S({ seed: 9201, scale: .9, skin: 0xf4cfb0, shirt: ORA, shirt2: ORA, cuffs: WHT, pants: ORA, shoes: WHT, sole: 0x8a3a0a, hairBuild: foxHood,
  torsoDetail: foxTorso, face: { iris: '#3a5a2a', browColor: '#7a4a22', blush: .45, freckles: 1 } }), []));
  // cola: 4 segmentos, punta blanca; o.tailT(T) la mueve
  const segs = []; let p = G(o.hips, 0, -.1, -.6); const tm = mat(ORA, { roughness: .95 }); for (let i = 0; i < 4; i++) { const r = .32 - i * .04; sphere(r, i === 3 ? mat(WHT, { roughness: .95 }) : tm, p, 0, -.35, 0, 10, 8).scale.y = 1.5; segs.push(p); p = G(p, 0, -.55, 0); }
  segs[0].rotation.x = 2.2; o.tailT = (T, a = 1) => { for (let i = 0; i < 4; i++) { segs[i].rotation.z = Math.sin(T * 3 - i * .7) * .22 * a; if (i) segs[i].rotation.x = -.2 + Math.sin(T * 2.4 - i) * .1 * a; } }; o.tailT(0); return o; }

// ---------- FREUND TIM ----------
const denim = sp => { const j = fm(0x4a6a9a, '#1a2a4a', 24), w = mat(0xf8f8f4, { roughness: .85 }); box(2.12, 2.08, 1.14, w, .16, sp, 0, 1.02, 0);
  for (const s of [-1, 1]) { box(.78, 2.06, 1.18, j, .14, sp, s * .68, 1.02, 0); box(.5, .4, .06, j, .04, sp, s * .62, 1.5, .62); sphere(.06, mat(0xc8a040, { metalness: .9 }), sp, s * .62, 1.62, .66, 6, 4); for (let k = 0; k < 3; k++) sphere(.06, mat(0xc8a040, { metalness: .9 }), sp, s * .36, .5 + k * .5, .62, 6, 4); }
  box(2.18, .55, 1.24, j, .2, sp, 0, 2.0, -.05); box(.9, .9, .05, mat(0xd8202a, { roughness: .8 }), .1, sp, 0, 1.2, .58); };
export function makeFreund(scene) { return fin(mk(scene, S({ seed: 9202, scale: .9, skin: 0xe8b890, shirt: 0x4a6a9a, shirt2: 0x4a6a9a, cuffs: 0x3a5a8a, pants: 0x1e1e24, shoes: 0xf4f4f4, sole: 0x111111, hairBuild: NOHAIR,
  torsoDetail: denim, face: { iris: '#3a2410', browColor: '#141010', blush: .3 } }), [])); }

// ---------- OMA / OPA ----------
const cardigan = (col, line) => sp => { const c = fm(col, line, 22); box(2.14, 2.08, 1.16, c, .18, sp, 0, 1.02, 0); box(.7, 1.9, .06, mat(0xf8f4ee), .02, sp, 0, 1.05, .6); for (let k = 0; k < 5; k++) sphere(.07, mat(0xf4f0e8, { roughness: .3 }), sp, .3, .4 + k * .35, .64, 8, 6); for (const s of [-1, 1]) box(.5, .4, .06, c, .04, sp, s * .6, .5, .6); };
export function makeOma(scene) { return fin(mk(scene, S({ seed: 9203, scale: .86, skin: 0xf4d0b8, shirt: 0xe88aa8, shirt2: 0xe88aa8, cuffs: 0xe88aa8, pants: 0x8a8a90, skirt: 0x8a8a90, shoes: 0x5a3a2a, sole: 0x2a1a10, hair: 0xf0f0f0,
  hairBuild: h => { const m = mat(0xf0f0f0, { roughness: .8 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.72, 24, 12, 0, 6.283, 0, 1.3), m); c.position.y = .98; c.scale.set(1, .66, 1); h.add(c); sphere(.4, m, h, 0, 1.5, -.25, 14, 10); for (let k = 0; k < 8; k++) sphere(.22, m, h, Math.cos(k) * .62, .9, Math.sin(k) * .55 - .1, 8, 6); },
  torsoDetail: cardigan(0xe88aa8, '#a84a6a'), face: { iris: '#4a6a9a', browColor: '#d8d8d8', blush: .55, lips: '#c8506a' } }), [o => glasses(o.head)])); }
export function makeOpa(scene) { return fin(mk(scene, S({ seed: 9204, scale: .95, skin: 0xf0c4a4, shirt: 0x8a5a32, shirt2: 0x8a5a32, cuffs: 0xd8c8a8, pants: 0x5a5a60, shoes: 0x3a2412, sole: 0x111111, hair: 0xb8b8b8,
  hairBuild: h => { const m = mat(0xc8c8c8, { roughness: .9 }); for (const s of [-1, 1]) box(.26, .55, 1.0, m, .1, h, s * .66, .82, -.1); box(1.3, .45, .3, m, .12, h, 0, .85, -.6); },
  torsoDetail: cardigan(0x8a5a32, '#3a2410'), face: { iris: '#4a3a2a', browColor: '#c8c8c8', blush: .4 } }), [o => glasses(o.head), o => mustache(o.head, 0xd8d8d8)])); }

// ---------- MILLIONÄR ----------
const suit = sp => { const s = fm(0x1a2a4a, '#0a1020', 20); box(2.14, 2.08, 1.16, mat(0xf8f8f4), .16, sp, 0, 1.02, 0); for (const k of [-1, 1]) { const l = box(.8, 2.06, 1.2, s, .12, sp, k * .66, 1.0, 0); const lp = box(.3, 1.0, .08, s, .04, sp, k * .36, 1.55, .62); lp.rotation.z = k * .3; }
  box(.24, 1.2, .07, mat(0xd8202a), .03, sp, 0, 1.3, .62); const ch = new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 6, 20, PI), mat(0xffd23f, { metalness: .95, roughness: .15 })); ch.position.set(0, 1.9, .55); ch.rotation.z = PI; sp.add(ch); box(.35, .25, .06, mat(0xf8f8f4), .02, sp, -.62, 1.6, .62); };
export function makeMillionaer(scene) { return fin(mk(scene, S({ seed: 9205, scale: 1.0, skin: 0xc68b5e, shirt: 0x1a2a4a, shirt2: 0x1a2a4a, cuffs: 0xf8f8f4, pants: 0x1a2a4a, shoes: 0x2a1a10, sole: 0x111111, hair: 0x141010,
  hairBuild: h => { const m = mat(0x141010, { roughness: .3, metalness: .2 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.71, 24, 12, 0, 6.283, 0, 1.2), m); c.position.y = 1.0; c.scale.set(1, .6, 1); h.add(c); const t = box(1.2, .35, .8, m, .18, h, .05, 1.38, .25); t.rotation.z = -.15; },
  torsoDetail: suit, face: { iris: '#3a2410', browColor: '#141010', blush: .2 } }), [o => shades(o.head, 0x111111, 0xd8b040)])); }

// ---------- animales ----------
// papagayo: cuerpo verde, pecho amarillo, alas que aletean (o.flap(T)), cola larga, pico curvo; patas en y = 0
export function makeRudi(scene) { const root = new THREE.Group(); scene.add(root); const gr = mat(0x2aa84a, { roughness: .6 }), ye = mat(0xf2d21a, { roughness: .6 }), rd = mat(0xe8302a, { roughness: .6 }), bk = mat(0x1a1a1e);
  const body = G(root, 0, 1.6, 0); const b = sphere(.9, gr, body, 0, 0, 0, 18, 14); b.scale.set(.85, 1.25, .85); const ch = sphere(.7, ye, body, 0, -.1, .3, 16, 12); ch.scale.set(.8, 1.1, .6);
  const head = G(body, 0, 1.25, .1); sphere(.62, gr, head, 0, 0, 0, 18, 14); sphere(.36, rd, head, 0, .32, -.1, 12, 10); const beak = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 10), mat(0x2a2a30, { roughness: .3 })); beak.rotation.x = PI / 2 + .5; beak.position.set(0, -.1, .62); head.add(beak);
  for (const s of [-1, 1]) { sphere(.16, mat(0xffffff), head, s * .3, .1, .46, 10, 8); sphere(.09, bk, head, s * .32, .1, .56, 8, 6); }
  const wings = []; for (const s of [-1, 1]) { const w = G(body, s * .72, .3, 0); const wm = sphere(.7, gr, w, s * .1, -.4, 0, 12, 10); wm.scale.set(.25, 1.1, .7); const tip = sphere(.4, mat(0x2a5ad8, { roughness: .6 }), w, s * .12, -1.1, -.1, 10, 8); tip.scale.set(.2, 1, .6); wings.push(w); }
  const tail = G(body, 0, -1, -.5); const t = box(.4, 1.8, .1, mat(0x2a5ad8), .1, tail, 0, -.8, 0); tail.rotation.x = .5;
  for (const s of [-1, 1]) { cyl(.06, .06, .5, mat(0x5a5a60), 6, root, s * .25, .3, 0); box(.3, .06, .3, mat(0x5a5a60), .02, root, s * .25, .05, .1); }
  const o = { root, head, body, wings, seed: 31, spec: { scale: 1 }, setFace: () => {}, flap: (T, a = 1) => { wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (.2 + Math.abs(Math.sin(T * 14)) * .9 * a)); }, bob: T => { head.rotation.z = Math.sin(T * 3) * .2; head.rotation.x = Math.sin(T * 2.2) * .15; } };
  root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; }
// beagle: cuerpo, cabeza con orejas caídas, cola (o.wag(T)), patas
export function makeHund(scene) { const root = new THREE.Group(); scene.add(root); const br = mat(0xb8743a, { roughness: .85 }), wh = mat(0xf8f4ec, { roughness: .9 }), bk = mat(0x2a1a12, { roughness: .8 });
  const body = G(root, 0, 2.2, 0); box(1.8, 1.7, 3.6, br, .7, body, 0, 0, 0); box(1.4, 1.0, 3.0, wh, .5, body, 0, -.5, .1); box(1.84, .9, 1.6, bk, .4, body, 0, .45, -.4);
  const head = G(body, 0, 1.1, 1.9); box(1.6, 1.5, 1.5, br, .6, head, 0, .2, 0); box(.9, .8, 1.0, wh, .35, head, 0, -.2, .8); sphere(.2, bk, head, 0, .1, 1.32, 10, 8); box(.3, 1, .6, wh, .1, head, 0, .7, .5);
  for (const s of [-1, 1]) { const e = box(.3, 1.3, .9, mat(0x7a4a22, { roughness: .9 }), .15, head, s * .9, -.1, -.1); e.rotation.z = s * .15; sphere(.16, mat(0xffffff), head, s * .38, .45, .76, 10, 8); sphere(.1, bk, head, s * .4, .45, .86, 8, 6); }
  const tail = G(body, 0, .5, -1.8); cyl(.15, .2, 1.4, br, 8, tail, 0, .6, 0); sphere(.2, wh, tail, 0, 1.3, 0, 8, 6); tail.rotation.x = -.5;
  const legs = []; for (const [x, z] of [[-.6, 1.2], [.6, 1.2], [-.6, -1.2], [.6, -1.2]]) { const l = G(root, x, 1.6, z); box(.5, 1.6, .5, br, .2, l, 0, -.8, 0); box(.55, .3, .7, wh, .1, l, 0, -1.5, .1); legs.push(l); }
  const o = { root, head, body, tail, legs, seed: 41, spec: { scale: 1 }, setFace: () => {}, wag: (T, a = 1) => { tail.rotation.z = Math.sin(T * 16) * .6 * a; }, bob: T => { head.rotation.z = Math.sin(T * 2.5) * .15; } };
  root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; }

export const PELO = { freund: '16081537394' };
