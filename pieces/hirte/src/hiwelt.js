// HIRTE — mundo propio: «Krähenfeld», plaza del mercado al anochecer de un pueblo de entramado.
// En el centro, entre dos pozos (el DORADO con música y luz; el NEGRO, mudo, con niebla fría), está DER HIRTE:
// un espantapájaros gigante con abrigo remendado, cabeza de saco cosida, sombrero de ala ancha, dos nidos de cuervo
// por ojos (con algo que brilla dentro), manos de paja con dedos largos, cayado de pastor y un silbato de hueso.
// Plaza (X = 0): Hirte en (0, 0, -8) mirando a +z; pozo dorado en (-13, 0, 8); pozo negro en (13, 0, 8). Rathaus z = -80.
// Otros escenarios en X lejanas (ver main.js): Metzgerei, casa de Mats, cuartos, baño, la cámara de paja (dentro del Hirte), el túnel negro.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG } from './engine.js';
import { noiseTex, tree, bench } from './props.js';
import { FONT } from './sets.js';
import { giebelHaus, rathausX, stand, lichter, room, LITWIN } from './xwelt.js';
import { shade, sign } from './vwelt.js';
import { laterne, kirche, mountains } from './nsets.js';

const PI = Math.PI;
const rep = (t, a, b) => { t = t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const plane = (w, d, m, p, x, y, z, rx = -PI / 2) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); me.rotation.x = rx; me.position.set(x, y, z); me.receiveShadow = true; p.add(me); return me; };
const grassT = () => noiseTex('#4e9a3a', ['#3f8a30', '#5aa846', '#477f32', '#62a84c', '#386f2a', '#6fb055'], 5200, 2, 1);
export const glowM = (col, k = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5 });
const glassM = () => new THREE.MeshPhysicalMaterial({ color: 0x2a4058, roughness: .06, metalness: .35, clearcoat: 1 });
export const HX = 0, HZ = -8, GWX = -13, BWX = 13, WZ = 8;   // Hirte y pozos

// ---------- texturas ----------
const burlapT = (a = '#b89a62', b = '#8a6e40') => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 1.4; for (let i = 0; i < w; i += 4) { c.globalAlpha = .55; c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } c.globalAlpha = 1; const r = RNG(7); for (let k = 0; k < 90; k++) { c.fillStyle = r() > .5 ? 'rgba(60,40,10,.18)' : 'rgba(255,240,200,.15)'; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } }, true);
const sackT = () => canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#a89068'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7a6440'; c.lineWidth = 1.3; c.globalAlpha = .5; for (let i = 0; i < w; i += 4) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } c.globalAlpha = 1;
  const r = RNG(13); for (let k = 0; k < 14; k++) { const x = r() * w, y = r() * h, rr = 8 + r() * 26; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(60,18,10,.75)'); g.addColorStop(1, 'rgba(60,18,10,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
  for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(70,20,10,.6)'; c.lineWidth = 3 + r() * 3; const x = r() * w; c.beginPath(); c.moveTo(x, h * .55); c.lineTo(x + (r() - .5) * 10, h * .55 + 30 + r() * 50); c.stroke(); }
  c.strokeStyle = '#2a1a0a'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(w * .5, 0); c.lineTo(w * .52, h); c.stroke(); c.setLineDash([]); }, true);
const strawT = () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d8b04a'; c.fillRect(0, 0, w, h); const r = RNG(9); for (let k = 0; k < 260; k++) { c.strokeStyle = ['#f2d26a', '#b88a2a', '#e8c25a', '#9a7020', '#fff0a0'][k % 5]; c.lineWidth = 1 + r() * 2; const x = r() * w, y = r() * h, a = -1.2 + r() * .5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); c.stroke(); } }, true);
const coatT = () => canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#4a3a2e'; c.fillRect(0, 0, w, h); const r = RNG(3); for (let k = 0; k < 900; k++) { c.fillStyle = r() > .5 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.05)'; c.fillRect(r() * w, r() * h, 3, 1); }
  // remiendos cosidos
  for (const [x, y, s, col] of [[40, 60, 46, '#7a2a22'], [170, 150, 54, '#2a4a6a'], [90, 190, 40, '#6a6a2a'], [200, 40, 36, '#8a5a2a']]) { c.fillStyle = col; c.fillRect(x, y, s, s * .8); c.strokeStyle = '#e8d8a8'; c.setLineDash([5, 4]); c.lineWidth = 2; c.strokeRect(x + 3, y + 3, s - 6, s * .8 - 6); c.setLineDash([]); } }, true);
const woodT = () => noiseTex('#6a4a2a', ['#5a3c20', '#7a5634', '#4a301a'], 1600, 3, 1);
const twigT = () => canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#3a2612'; c.fillRect(0, 0, w, h); const r = RNG(5); for (let k = 0; k < 160; k++) { c.strokeStyle = ['#6a4a26', '#4a321a', '#8a6236', '#2a1a0a'][k % 4]; c.lineWidth = 2 + r() * 3; const x = r() * w, y = r() * h, a = r() * 6.28; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 34, y + Math.sin(a) * 34); c.stroke(); } }, true);
const stoneT = (a = '#a8a49a') => noiseTex(a, ['#8e8a80', '#bcb8ae', '#98948a'], 1400, 6, 1);

// ---------- DER HIRTE (≈ 44 de alto; un humano mide ≈ 4,4) ----------
// Pivotes animables: root (todo), body (balanceo), head, armL/armR {sh, el, hand, fingers[]}, crook (en la mano izquierda), whistle (al cuello o en la mano derecha).
export function hirte(parent) { const root = G(parent); const body = G(root);
  const burlap = mat(0xffffff, { map: rep(burlapT(), 2, 2), roughness: .95 }), straw = mat(0xffffff, { map: rep(strawT(), 1, 2), roughness: .9 }), coat = mat(0xffffff, { map: coatT(), roughness: .9 });
  const pants = mat(0xffffff, { map: rep(burlapT('#5a5a6a', '#3a3a4a'), 2, 3), roughness: .95 }), rope = mat(0x8a6a3a, { roughness: .9 }), hatM = mat(0x2e2620, { roughness: .85 });
  // piernas de tela rellenas de paja, con mechones en los tobillos y botas viejas
  const legs = [];
  for (const s of [-1, 1]) { const lg = G(body, s * 3.2, 17, 0); const th = cyl(2.1, 1.8, 9, pants, 10, lg, 0, -4.5, 0); const kn = G(lg, 0, -9, 0); cyl(1.8, 1.6, 8, pants, 10, kn, 0, -4, 0);
    for (let k = 0; k < 9; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.28, 2.2, 4), straw); const a = k / 9 * 6.28; t.position.set(Math.cos(a) * 1.5, -8.4, Math.sin(a) * 1.5); t.rotation.set(Math.sin(a) * .6, 0, -Math.cos(a) * .6); kn.add(t); }
    const bt = box(3.6, 1.8, 5, mat(0x2a1e14, { roughness: .7 }), .6, kn, 0, -8.6, .7); legs.push({ lg, kn }); }
  // torso: abrigo largo remendado, cinturón de cuerda, paja saliendo del cuello y los puños
  const torso = G(body, 0, 17, 0);
  const tc = cyl(5.6, 6.6, 15, coat, 12, torso, 0, 7, 0); tc.scale.z = .62;
  const tail = cyl(6.6, 7.4, 5, coat, 12, torso, 0, -1.2, 0); tail.scale.z = .62;
  cyl(6.0, 6.0, .7, rope, 14, torso, 0, 2.4, 0).scale.z = .66;
  for (let k = 0; k < 16; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.35, 3.2, 4), straw); const a = k / 16 * 6.28; t.position.set(Math.cos(a) * 4.4, 15.2, Math.sin(a) * 2.8); t.rotation.set(-Math.sin(a) * .5, 0, Math.cos(a) * .5); torso.add(t); }
  // botones de hueso
  for (let k = 0; k < 3; k++) { const b = cyl(.45, .45, .3, mat(0xe8e0c8), 10, torso, 0, 5 + k * 3.2, 3.9); b.rotation.x = PI / 2; }
  // brazos: palo transversal vestido con mangas, manos de paja con 5 dedos largos
  const arm = s => { const sh = G(torso, s * 6.4, 13, 0); cyl(1.6, 1.4, 9, coat, 10, sh, 0, -4.5, 0);
    const el = G(sh, 0, -9, 0); cyl(1.4, 1.2, 8, coat, 10, el, 0, -4, 0);
    const hand = G(el, 0, -8.4, 0); const palm = sphere(1.3, straw, hand, 0, -.6, 0, 10, 8); palm.scale.set(1.2, 1, .7);
    for (let k = 0; k < 10; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.6, 4), straw); const a = k / 10 * 6.28; t.position.set(Math.cos(a) * 1.1, .4, Math.sin(a) * 1.1); t.rotation.set(Math.sin(a) * .4, 0, -Math.cos(a) * .4); hand.add(t); }
    const fingers = []; for (let f = 0; f < 5; f++) { const fg = G(hand, (f - 2) * .55, -1.4, .2); const seg = new THREE.Mesh(new THREE.ConeGeometry(.3, 7.4, 5), straw); seg.position.y = -3.7; seg.rotation.x = PI; fg.add(seg); sphere(.32, mat(0x7a5a2a, { roughness: .9 }), fg, 0, -2.6, 0, 6, 5); const tip = new THREE.Mesh(new THREE.ConeGeometry(.12, 1.4, 4), mat(0x2a1a0a)); tip.position.y = -7.6; tip.rotation.x = PI; fg.add(tip); fg.rotation.z = (f - 2) * .12 * s; fingers.push(fg); }
    return { sh, el, hand, fingers }; };
  const armL = arm(-1), armR = arm(1);
  // cabeza: saco de arpillera atado con cuerda, boca cosida, nariz de nudo, sombrero de ala ancha caído
  const neck = G(torso, 0, 15.4, 0); const head = G(neck, 0, 0, 0);
  const sackM = mat(0xffffff, { map: sackT(), roughness: .95 }); const sack = sphere(4.8, sackM, head, 0, 4.6, 0, 22, 16); sack.scale.set(1, 1.08, .95);
  cyl(2.6, 3.1, 1.2, rope, 12, head, 0, .7, 0);
  for (let k = 0; k < 14; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.3, 2.6, 4), straw); const a = k / 14 * 6.28; t.position.set(Math.cos(a) * 2.6, .2, Math.sin(a) * 2.6); t.rotation.set(-Math.sin(a) * .9, 0, Math.cos(a) * .9); head.add(t); }
  // boca cosida (una costura curva con puntadas en cruz)
  const mouth = G(head, 0, 3.0, 4.25); const mline = new THREE.Mesh(new THREE.TorusGeometry(3.0, .16, 6, 30, PI * .8), mat(0x120a06)); mline.rotation.z = PI + PI * .1; mline.scale.y = .55; mouth.add(mline);
  const gap = new THREE.Mesh(new THREE.CircleGeometry(1, 24), mat(0x050203, { roughness: 1 })); gap.scale.set(2.6, .01, 1); gap.position.set(0, -1.25, .1); mouth.add(gap);
  for (let k = 0; k < 11; k++) { const a = PI * 1.1 + k / 10 * PI * .8, x = Math.cos(a) * 3.0, y = Math.sin(a) * 3.0 * .55; const st = box(.13, 1.3, .13, mat(0x1a0e08), .02, mouth, x, y, .12); st.rotation.z = (k % 2 ? .35 : -.35); }
  mouth.rotation.set(-.2, 0, .07);
  const nose = sphere(.7, mat(0xa07a42, { roughness: .9 }), head, 0, 4.2, 4.6, 10, 8);
  // ojos: dos nidos de cuervo (ramitas entrelazadas) y dentro algo que brilla
  const twig = mat(0xffffff, { map: rep(twigT(), 2, 1), roughness: 1 }); const nests = [], glints = [];
  for (const s of [-1, 1]) { const n = G(head, s * 2.0, 5.6, 3.9); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, .55, 8, 18), twig); n.add(ring);
    for (let k = 0; k < 10; k++) { const tw = cyl(.08, .08, 2.6, mat(0x4a301a), 4, n, 0, 0, 0); const a = k / 10 * 6.28; tw.position.set(Math.cos(a) * 1.3, Math.sin(a) * 1.3, .2); tw.rotation.z = a + .9; }
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20), mat(0x0a0604, { roughness: 1 })); hole.position.z = .1; n.add(hole);
    const gl = sphere(.34, glowM(0xffd23f, 3.2), n, s * .1, -.1, .35, 10, 8); glints.push(gl); n.rotation.y = s * .18; nests.push(n); }
  // sombrero de ala ancha, caído y agujereado, con una pluma negra en la cinta
  const hat = G(head, 0, 8.6, 0); hat.rotation.set(-.12, 0, .1);
  const brim = cyl(8.4, 8.6, .5, hatM, 26, hat, 0, 0, 0); brim.scale.z = .95; const crown = cyl(3.6, 4.4, 4.6, hatM, 18, hat, 0, 2.4, 0); crown.rotation.z = .08;
  cyl(4.46, 4.46, .8, mat(0x6a1a14, { roughness: .8 }), 18, hat, 0, .7, 0);
  const plume = G(hat, 3.6, 1.6, .8); const pf = new THREE.Mesh(new THREE.ConeGeometry(.6, 5, 4), mat(0x111114, { roughness: .6 })); pf.scale.z = .25; pf.position.y = 2.5; plume.add(pf); plume.rotation.z = -.5;
  // cayado de pastor (en la mano izquierda)
  const crook = G(parent); const wood = mat(0x6a4a2a, { roughness: .8 }); cyl(.4, .45, 40, wood, 8, crook, 0, 0, 0); const hk = new THREE.Mesh(new THREE.TorusGeometry(2.4, .4, 8, 18, PI * 1.2), wood); hk.position.set(2.4, 20, 0); hk.rotation.z = -PI * .1; crook.add(hk);
  // silbato de hueso colgado de una cuerda
  const whistle = G(parent); const bone = mat(0xf0e6cc, { roughness: .5 }); const wb = cyl(.45, .55, 3.2, bone, 10, whistle, 0, 0, 0); wb.rotation.z = PI / 2; for (const s of [-1, 1]) sphere(.62, bone, whistle, s * 1.7, 0, 0, 10, 8); box(.5, .3, .3, mat(0x2a1a0a), .05, whistle, -.4, .45, 0);
  // un cuervo sobre el sombrero
  const crow = G(hat, -3.6, .3, 1.2); const cm_ = mat(0x141418, { roughness: .5 }); const cb = sphere(.9, cm_, crow, 0, .9, 0, 10, 8); cb.scale.set(.8, 1, 1.3); sphere(.55, cm_, crow, 0, 1.8, .7, 10, 8); const bk = new THREE.Mesh(new THREE.ConeGeometry(.2, .8, 6), mat(0x3a3a3a)); bk.rotation.x = PI / 2; bk.position.set(0, 1.75, 1.5); crow.add(bk); sphere(.1, glowM(0xffd23f, 1.4), crow, .25, 1.95, 1.05, 6, 4); sphere(.1, glowM(0xffd23f, 1.4), crow, -.25, 1.95, 1.05, 6, 4);
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); crook.traverse(o => { if (o.isMesh) o.castShadow = true; }); whistle.traverse(o => { if (o.isMesh) o.castShadow = true; });
  // jirones del abrigo colgando
  const rag = mat(0xffffff, { map: coatT(), roughness: .95, side: THREE.DoubleSide }); for (let k = 0; k < 22; k++) { const a = k / 22 * 6.28; const st = new THREE.Mesh(new THREE.PlaneGeometry(.9 + (k % 3) * .4, 3 + (k * 7 % 5)), rag); st.position.set(Math.sin(a) * 6.9, -3.6 - (k * 7 % 5) / 2, Math.cos(a) * 4.4); st.rotation.y = a; torso.add(st); }
  const H = { gap, root, body, torso, head, neck, legs, armL, armR, crook, whistle, nests, glints, hat, mouth, crow };
  // pose: valores en radianes; armX = levantar hacia delante, armZ = abrir hacia fuera, el = doblar codo, grab 0..1 = cerrar dedos
  H.pose = (T, p = {}) => { const r = Math.sin(T * 1.3) * .02 + (p.rustle ? Math.sin(T * 30) * .025 * p.rustle : 0);
    body.rotation.set(p.lean ?? 0, p.twist ?? 0, r); head.rotation.set((p.headX ?? 0) + Math.sin(T * .7) * .03, (p.headY ?? 0) + Math.sin(T * .5) * .05, (p.headZ ?? .06) + (p.rustle ? Math.sin(T * 26) * .04 * p.rustle : 0));
    for (const [A, s, k] of [[armL, -1, 'L'], [armR, 1, 'R']]) { A.sh.rotation.set(-(p['a' + k + 'x'] ?? .1), 0, s * (p['a' + k + 'z'] ?? .18)); A.el.rotation.set(-(p['a' + k + 'e'] ?? .15), 0, 0); const gr = p['grab' + k] ?? .2; A.fingers.forEach((f, i) => f.rotation.x = gr * 1.3 + Math.sin(T * 2 + i) * .05); }
    legs.forEach((l, i) => { l.lg.rotation.x = p['leg' + i] ?? 0; l.kn.rotation.x = p['knee' + i] ?? 0; });
    gap.scale.y = .01 + (p.jaw ?? 0) * 1.5; for (const g of glints) g.material.emissiveIntensity = (p.glow ?? 3.2) * (.85 + Math.sin(T * 5) * .15);
    root.updateMatrixWorld(true);
    // cayado en la mano izquierda (vertical) y silbato (en el pecho o en la mano derecha, junto a la boca)
    const hl = new THREE.Vector3(); armL.hand.getWorldPosition(hl); crook.position.copy(hl).add(new THREE.Vector3(0, -2 * root.scale.y, 0)); crook.scale.copy(root.scale); crook.rotation.set(0, root.rotation.y + PI / 2, -.06);
    if (p.blow) { const hr = new THREE.Vector3(); armR.hand.getWorldPosition(hr); const m = new THREE.Vector3(); mouth.getWorldPosition(m); whistle.position.copy(hr.lerp(m, .35)); whistle.rotation.set(0, root.rotation.y, .3); }
    else { const n = new THREE.Vector3(0, 10.5, 4.3).applyMatrix4(torso.matrixWorld); whistle.position.copy(n); whistle.rotation.set(0, root.rotation.y, Math.sin(T * 1.4) * .15); }
    whistle.scale.copy(root.scale); };
  H.show = v => { root.visible = crook.visible = whistle.visible = v; };
  return H; }

// ---------- pozos ----------
// tipo 'gold': piedra clara con aros dorados, agua dorada que brilla, columna de luz y guirnalda; tiene MAW (boca de dientes que sube).
// tipo 'black': piedra oscura con hiedra, agujero negro sin fondo, niebla fría.
export function brunnenP(parent, x, z, kind) { const g = G(parent, x, 0, z); const gold = kind === 'gold';
  const st = mat(0xffffff, { map: rep(stoneT(gold ? '#d8ccb0' : '#4a4a52'), 4, 1), roughness: .9 }), R = 4.6;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R + .3, 3.2, 28, 1, true), st); wall.material.side = THREE.DoubleSide; wall.position.y = 1.6; g.add(wall);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R, .55, 10, 32), gold ? mat(0xe8dcc0, { roughness: .6 }) : mat(0x2a2a30, { roughness: .8 })); lip.rotation.x = PI / 2; lip.position.y = 3.25; g.add(lip);
  if (gold) { for (const y of [1.0, 2.4]) { const r_ = new THREE.Mesh(new THREE.TorusGeometry(R + .32, .16, 8, 40), mat(0xf2c234, { metalness: .9, roughness: .25, emissive: 0x6a4a00, emissiveIntensity: .3 })); r_.rotation.x = PI / 2; r_.position.y = y; g.add(r_); } }
  else { for (let k = 0; k < 26; k++) { const a = k / 26 * 6.28, y = .4 + (k * 7 % 10) / 10 * 2.6; const lf = sphere(.42, mat([0x1e4a22, 0x2a5a2a, 0x163a1a][k % 3], { roughness: .9 }), g, Math.cos(a) * (R + .35), y, Math.sin(a) * (R + .35), 6, 4); lf.scale.set(1, .6, 1); } }
  // interior: agua dorada luminosa / negro sin fondo
  const surf = new THREE.Mesh(new THREE.CircleGeometry(R - .05, 32), gold ? glowM(0xffc83a, 1.6) : mat(0x020204, { roughness: 1 })); surf.rotation.x = -PI / 2; surf.position.y = gold ? 2.2 : .6; g.add(surf);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(R - .05, R - .05, 3, 28, 1, true), gold ? mat(0x8a6a30, { roughness: .7, side: THREE.BackSide }) : mat(0x050508, { roughness: 1, side: THREE.BackSide })); inner.position.y = 1.6; g.add(inner);
  // tejadito con manivela y cubo (los dos), placa
  const wd = mat(0x6a4a2a, { roughness: .8 }); for (const s of [-1, 1]) box(.5, 7.5, .5, wd, .05, g, s * (R + .2), 3.75, 0); const rf = box(2 * R + 3, .4, 5, mat(gold ? 0xb8302a : 0x2a2a34, { roughness: .7 }), .1, g, 0, 7.8, 0);
  for (const s of [-1, 1]) { const r2 = box(2 * R + 3, .3, 3.4, mat(gold ? 0xd84a3a : 0x34343e, { roughness: .7 }), .05, g, 0, 8.4, s * 1.3); r2.rotation.x = -s * .55; }
  const axle = cyl(.25, .25, 2 * R + 1, wd, 8, g, 0, 6.2, 0); axle.rotation.z = PI / 2; const bucket = cyl(.7, .55, 1.1, mat(0x8a5a2a, { roughness: .7 }), 10, g, 0, 4.6, 0); cyl(.04, .04, 1.4, mat(0x3a3a3a), 4, g, 0, 5.6, 0);
  const out = { g, surf, gold, R };
  if (gold) { // columna de luz cálida y destellos
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(R * .8, R * .95, 14, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd860, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 9; beam.userData.noAO = true; g.add(beam); out.beam = beam;
    // MAW: labios rojos oscuros que suben del brocal y dos coronas de dientes
    const maw = G(g, 0, 3.2, 0); const lipM = mat(0x5a0a12, { roughness: .45 }); const gum = new THREE.Mesh(new THREE.TorusGeometry(R + .2, 1.2, 12, 36), lipM); gum.rotation.x = PI / 2; maw.add(gum);
    const teeth = G(maw); const tm = mat(0xf4f0e0, { roughness: .35 }); for (let k = 0; k < 26; k++) { const a = k / 26 * 6.28; const t = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.6, 6), tm); t.position.set(Math.cos(a) * (R - .4), 1.2, Math.sin(a) * (R - .4)); t.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); teeth.add(t); }
    const throat = new THREE.Mesh(new THREE.CircleGeometry(R - .3, 32), mat(0x1a0206, { roughness: 1 })); throat.rotation.x = -PI / 2; throat.position.y = .2; maw.add(throat);
    const tongue = sphere(1.8, mat(0xb82a3a, { roughness: .4 }), maw, 0, .3, 0, 14, 10); tongue.scale.set(1.2, .35, 1.6);
    maw.visible = false; out.maw = maw; out.teeth = teeth;
    out.open = k => { maw.visible = k > 0; maw.scale.set(1 + k * .25, .2 + k * 1.4, 1 + k * .25); teeth.rotation.y = k * .3; surf.visible = k < .2; beam.visible = k < .2; }; }
  else { out.mist = []; for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc8d4e4, transparent: true, opacity: .14, depthWrite: false, roughness: 1 })); m.userData.noAO = true; g.add(m); out.mist.push(m); }
    out.update = T => out.mist.forEach((m, k) => { const a = k / 6 * 6.28 + T * .2; m.position.set(Math.cos(a) * 2.6, 3.4 + Math.sin(T * .7 + k) * .4, Math.sin(a) * 2.6); m.scale.setScalar(1 + Math.sin(T + k) * .2); }); out.open = () => {}; }
  g.traverse(o => { if (o.isMesh && !o.userData.noAO) { o.castShadow = true; o.receiveShadow = true; } });
  return out; }

// ---------- la plaza ----------
export function hirtPlatz(scene, X, M) { const g = G(scene, X);
  plane(2400, 2400, mat(0xffffff, { roughness: 1, map: rep(grassT(), 160, 160) }), g, 0, -.04, 0);
  plane(150, 170, M.cobble, g, 0, .02, -8);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0, 28, 48), M.pavers); ring.rotation.x = -PI / 2; ring.position.set(0, .035, 0); ring.receiveShadow = true; g.add(ring);
  const RH = rathausX(g, 0, -80, M);
  let ci = 0; const Hs = [];
  for (const [x0, ry] of [[-66, PI / 2], [66, -PI / 2]]) { for (let z = 44; z > -66;) { const wid = 13 + (ci * 7) % 6; Hs.push(giebelHaus(g, x0, z - wid / 2, wid, 2 + (ci % 3 === 0 ? 1 : 0), ci % 2 ? 'curve' : 'step', ci, ry, M)); z -= wid + .2; ci++; } }
  for (let x = -60; x < 60;) { const wid = 13 + (ci * 5) % 6; Hs.push(giebelHaus(g, x + wid / 2, 64, wid, 2 + (ci % 2), ci % 2 ? 'step' : 'curve', ci, PI, M)); x += wid + .2; ci++; }
  for (const s of [-1, 1]) for (let q = 0; q < 2; q++) Hs.push(giebelHaus(g, s * (40 + q * 15), -78, 14, 2, q ? 'curve' : 'step', ci++, 0, M));
  for (let q = 0; q < 26; q++) { const a = q / 26 * 6.283, rr = 120 + (q % 3) * 22; Hs.push(giebelHaus(g, Math.sin(a) * rr, Math.cos(a) * rr - 10, 16, 2 + q % 2, q % 2 ? 'curve' : 'step', ci++, a + PI, M)); }
  kirche(g, -110, -150, .4);
  mountains(g, 0, 0, 700, 7);
  for (const [x, z] of [[-48, 38], [48, 38], [-48, -40], [48, -40], [-30, -30], [30, -30], [24, 34], [-24, 34]]) laterne(g, x, z);
  for (const [x, z] of [[-50, 0], [50, -14], [-40, 44], [40, 44]]) { const t = G(g, x, 0, z); cyl(2.2, 2.4, 1.6, mat(0x8a8a90, { roughness: .8 }), 12, t, 0, .8, 0); tree(t, 0, 0, 1); }
  for (const x of [-34, 34]) bench(g, x, 36, PI);
  const ST = [stand(g, 38, 24, -.5, '#d81a2a', 0), stand(g, -40, 18, .9, '#1a6ad8', 1)];
  // pedestal redondo bajo el Hirte
  const ped = cyl(9, 10, 1.2, mat(0xffffff, { map: rep(stoneT(), 6, 1), roughness: .9 }), 32, g, HX, .6, HZ);
  const GW = brunnenP(g, GWX, WZ, 'gold'), BW = brunnenP(g, BWX, WZ, 'black');
  // fiesta: mesas con tarta, globos, guirnaldas, tarima de la Blaskapelle
  const FEST = G(g);
  for (const z of [-40, 30]) FEST.add(lichter(FEST, [-58, 19, z], [58, 19, z + 6], 30, 3));
  return { g: shade(g), RH, Hs, GW, BW, FEST, ST }; }

// ---------- fiesta ----------
export function torte(parent, s = 1) { const g = G(parent); g.scale.setScalar(s); const cr = mat(0xfff4ec, { roughness: .4 }), pk = mat(0xff8ab0, { roughness: .45 });
  cyl(2.6, 2.6, .12, mat(0xffffff, { roughness: .2 }), 28, g, 0, .06, 0);
  for (const [r, y, h] of [[2.2, .1, 1.4], [1.6, 1.5, 1.2], [1.0, 2.7, 1.0]]) { cyl(r, r, h, cr, 28, g, 0, y + h / 2, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(r, .16, 8, 28), pk); t.rotation.x = PI / 2; t.position.y = y + h; g.add(t); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; sphere(.16, mat(0xd8202a, { roughness: .3 }), g, Math.cos(a) * r * .8, y + h + .14, Math.sin(a) * r * .8, 8, 6); } }
  // velas «12»
  const cand = G(g, 0, 3.7, 0); for (const [x, c] of [[-.35, 0x3a8ad8], [.35, 0xffd23f]]) { cyl(.1, .1, .9, mat(c), 8, cand, x, .45, 0); const fl = sphere(.14, glowM(0xffa83a, 2.4), cand, x, 1.05, 0, 8, 6); fl.scale.y = 1.6; }
  const tag = textPlane(1.4, .8, 140, 80, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 14); c.fill(); c.strokeStyle = '#d8202a'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#d8202a'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('12', w / 2, h / 2 + 3); }); tag.position.set(0, 2.2, 1.65); g.add(tag);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
export function ballons(parent, n = 7, seed = 1) { const g = G(parent); const r = RNG(seed); const cols = [0xff3a5a, 0xffd23f, 0x3a9aff, 0x5ad86a, 0xff8a2a, 0xc86aff, 0xffffff];
  const B = []; for (let i = 0; i < n; i++) { const b = G(g, (r() - .5) * 2.4, 5 + r() * 2.4, (r() - .5) * 2.4); const s = sphere(.85, new THREE.MeshPhysicalMaterial({ color: cols[i % 7], roughness: .2, clearcoat: 1 }), b, 0, 0, 0, 16, 12); s.scale.y = 1.18; s.castShadow = true;
    const k = new THREE.Mesh(new THREE.ConeGeometry(.16, .3, 6), s.material); k.position.y = -1.05; k.rotation.x = PI; b.add(k);
    const str = cyl(.02, .02, b.position.y, mat(0xf4f4f4), 3, g, b.position.x / 2, b.position.y / 2, b.position.z / 2); str.lookAt(b.position.x, b.position.y, b.position.z); str.rotateX(PI / 2); B.push(b); }
  g.userData.upd = T => B.forEach((b, i) => { b.rotation.z = Math.sin(T * 1.3 + i) * .12; b.position.y += Math.sin(T * 1.7 + i * 2) * .004; }); return g; }
// instrumentos de viento para la Blaskapelle (se ponen en las manos)
export function tuba(parent) { const g = G(parent); const br = mat(0xe8b830, { metalness: .9, roughness: .22 }); const t = new THREE.Mesh(new THREE.TorusGeometry(.9, .32, 10, 20), br); g.add(t); const bell = cyl(1.1, .3, 1.8, br, 18, g, .5, 1.7, 0); bell.rotation.z = -.3; return g; }
export function trompete(parent) { const g = G(parent); const br = mat(0xf0c840, { metalness: .9, roughness: .2 }); const tb = cyl(.12, .12, 2.2, br, 8, g, 0, 0, 0); tb.rotation.x = PI / 2; const bell = cyl(.5, .12, .8, br, 16, g, 0, 0, 1.4); bell.rotation.x = PI / 2; for (let k = 0; k < 3; k++) cyl(.08, .08, .4, br, 6, g, (k - 1) * .2, .25, -.3); return g; }

// ---------- alas y pluma negra (para cualquier personaje) ----------
const featherT = () => canvasTex(64, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffffff'); g.addColorStop(.75, '#f0f2f8'); g.addColorStop(1, '#b8c0d0'); c.fillStyle = g; c.beginPath(); c.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,130,150,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(w / 2, 4); c.lineTo(w / 2, h - 4); c.stroke(); for (let y = 12; y < h - 8; y += 8) { c.beginPath(); c.moveTo(w / 2, y); c.lineTo(6, y + 10); c.moveTo(w / 2, y); c.lineTo(w - 6, y + 10); c.stroke(); } }, true);
let FT = null;
export function fluegel(ch, col = 0xffffff) { FT ??= featherT(); const fm = new THREE.MeshStandardMaterial({ map: FT, color: col, transparent: true, alphaTest: .4, side: THREE.DoubleSide, roughness: .8 });
  const root = G(ch.spine ?? ch.torso, 0, 1.45, -.6); const wings = [];
  for (const s of [-1, 1]) { const w = G(root, s * .5, 0, 0); const arm = G(w);
    for (let k = 0; k < 9; k++) { const len = 2.4 + (k < 5 ? k * .35 : (8 - k) * .3) + .6; const f = new THREE.Mesh(new THREE.PlaneGeometry(.9, len), fm); const a = -.25 + k * .2; f.position.set(s * (1.0 + k * .48), -.2 - Math.sin(a) * .6 + .6 - k * .12, -.05 * k); f.rotation.set(0, 0, s * (PI / 2 + .7 - k * .18)); f.castShadow = true; arm.add(f); }
    const cov = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), mat(col, { roughness: .8 })); cov.scale.set(2.2, .7, .35); cov.position.set(s * 1.8, .4, .05); arm.add(cov);
    wings.push({ w, s }); }
  root.visible = false;
  const W_ = { root, wings, flap: (T, amp = 1, speed = 9, fold = 0) => { root.visible = true; for (const { w, s } of wings) { const a = Math.sin(T * speed) * .55 * amp; w.rotation.set(.1, s * (.55 + fold * .9), s * (a + .15 - fold * .4)); } } };
  return W_; }
export function feder(ch, side = 'L') { const el = (side === 'L' ? ch.aL : ch.aR).el; const g = G(el, 0, -.78, .3); const m = mat(0x0c0c10, { roughness: .45, metalness: .15 });
  const band = cyl(.5, .5, .16, mat(0x1a1a1a, { roughness: .6 }), 14, g, 0, 0, -.3); band.scale.z = 1.02;
  const v = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.9, 4), m); v.scale.z = .25; v.position.set(0, .3, .25); v.rotation.set(-.3, 0, .5); g.add(v); const q = cyl(.03, .03, .6, mat(0x2a2a2a), 4, g, .18, -.5, .25); q.rotation.z = .5;
  g.visible = false; return g; }

// ---------- Metzgerei Krämer (X lejana): fachada con escaparate grande, interior con mostrador y embutidos ----------
export function metzgerei(scene, X, M) { const g = G(scene, X); plane(400, 400, M.cobble, g, 0, 0, 0);
  const h = giebelHaus(g, 0, -10, 26, 2, 'curve', 5, 0, M);
  // hueco de escaparate (se ve el interior) + cristal que se rompe (SHARDS en main)
  box(18, 7, .6, mat(0x1a1a1a), .1, g, -2, 4.2, -1.6); const glass = new THREE.Mesh(new THREE.PlaneGeometry(17, 6.4), new THREE.MeshPhysicalMaterial({ color: 0xcfe4f4, roughness: .05, transparent: true, opacity: .32, metalness: .1 })); glass.position.set(-2, 4.2, -1.2); g.add(glass);
  // interior (detrás del cristal)
  const inn = G(g, -2, 0, -6); box(17, 8, .3, mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#e8f0f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8d4dc'; c.fillRect(0, 0, w, 2); c.fillRect(0, 0, 2, h); }), 10, 4), roughness: .5 }), 0, inn, 0, 4, -3.4);
  box(14, 2.6, 2, mat(0xe8eef2, { metalness: .5, roughness: .3 }), .1, inn, 0, 1.3, 0); box(14, 1.2, 2, new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: .3, roughness: .05 }), .05, inn, 0, 3.2, 0);
  for (let k = 0; k < 7; k++) box(1.6, .5, 1.4, mat([0xc83a3a, 0xe87a6a, 0xb82a2a, 0xf4c8b8, 0xd85a4a, 0x9a2a2a, 0xe8a090][k], { roughness: .6 }), .15, inn, -5.4 + k * 1.8, 2.8, 0);
  for (let k = 0; k < 9; k++) { const s = cyl(.3, .3, 2.2, mat([0xa83a2a, 0x8a2a1e, 0xc85a3a][k % 3], { roughness: .5 }), 8, inn, -6 + k * 1.5, 6, -2); }
  cyl(.06, .06, 15, mat(0xc8ccd4, { metalness: .9 }), 6, inn, 0, 7.2, -2).rotation.z = PI / 2;
  const s = sign('METZGEREI KRÄMER', 16, 2, '#8a1a1a', '#ffffff', '#ffd23f', .55); s.position.set(-2, 8.4, -1.5); g.add(s);
  const aw = box(19, .2, 3, mat(0xffffff, { map: canvasTex(256, 32, (c, w, h) => { for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#b81a1a'; c.fillRect(k * w / 10, 0, w / 10 + 1, h); } }), roughness: .8 }), .02, g, -2, 7.6, -.1); aw.rotation.x = .35;
  for (const x of [-30, 30]) giebelHaus(g, x, -10, 26, 2, x < 0 ? 'step' : 'curve', x < 0 ? 2 : 7, 0, M);
  for (let k = 0; k < 6; k++) giebelHaus(g, -75 + k * 30, 40, 26, 2, k % 2 ? 'step' : 'curve', k + 9, PI, M);
  laterne(g, 12, 4); laterne(g, -16, 4);
  return { g: shade(g), glass }; }

// ---------- casa de Mats por fuera (fachada con ventana del cuarto arriba, garaje con el Porsche) ----------
export function matsHaus(scene, X, M) { const g = G(scene, X); plane(400, 400, mat(0xffffff, { map: rep(grassT(), 40, 40) }), g, 0, -.04, 0); plane(70, 34, M.pavers, g, 0, .02, 8);
  const h = giebelHaus(g, 0, -10, 24, 2, 'step', 0, 0, M);
  for (const x of [-16, 16]) { const t = G(g, x, 0, 6); tree(t, 0, 0, .9); }
  // valla blanca
  for (let k = 0; k < 16; k++) { const x = -22 + k * 3; if (Math.abs(x) < 3) continue; box(.4, 2.6, .3, mat(0xf8f8f4), .05, g, x, 1.3, 14); } box(46, .3, .3, mat(0xf8f8f4), .02, g, 0, 2.1, 14);
  for (let k = 0; k < 6; k++) giebelHaus(g, -90 + k * 36, -50, 28, 2, k % 2 ? 'step' : 'curve', k + 3, 0, M);
  laterne(g, -10, 12);
  return { g: shade(g) }; }
// Porsche-ish (deportivo genérico de líneas suaves; sin logos): carrocería roja brillante
export function sportwagen(parent, col = 0xc81a1a) { const g = G(parent); const p = new THREE.MeshPhysicalMaterial({ color: col, roughness: .18, metalness: .4, clearcoat: 1, clearcoatRoughness: .05 }), dk = mat(0x111114, { roughness: .4 }), gl = new THREE.MeshPhysicalMaterial({ color: 0x1a2430, roughness: .05, metalness: .5, clearcoat: 1 });
  const bd = box(4.4, 1.1, 9.4, p, .5, g, 0, 1.15, 0); const cab = sphere(1, p, g, 0, 1.75, -.6, 20, 14); cab.scale.set(1.95, .75, 3.0); const ws = sphere(1, gl, g, 0, 1.95, -.4, 20, 14); ws.scale.set(1.75, .62, 2.6);
  for (const [x, z] of [[-1.9, 2.9], [1.9, 2.9], [-1.9, -3.0], [1.9, -3.0]]) { const w = cyl(.9, .9, .7, dk, 18, g, x, .9, z); w.rotation.z = PI / 2; const rim = cyl(.55, .55, .72, mat(0xd8dce4, { metalness: .9, roughness: .2 }), 12, g, x, .9, z); rim.rotation.z = PI / 2; }
  for (const s of [-1, 1]) { const hl = sphere(.38, glowM(0xfff8e0, 1.2), g, s * 1.4, 1.35, 4.65, 10, 8); hl.scale.z = .5; box(1.2, .25, .1, glowM(0xff2a2a, 1.2), .05, g, s * 1.3, 1.45, -4.72); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }

// ---------- interiores ----------
// baño: azulejos, bañera con espuma, espejo
export function bad(scene, X) { const tiles = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d8eef4'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0dce6'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillRect(x * 32, y * 32, 32, 2); c.fillRect(x * 32, y * 32, 2, 32); } });
  const g = room(scene, X, 30, 24, 16, mat(0xffffff, { map: rep(tiles, 6, 3), roughness: .3 }), mat(0xffffff, { map: rep(canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a5a8a'; c.fillRect(0, 0, 32, 32); c.fillRect(32, 32, 32, 32); }), 8, 6), roughness: .3 }));
  box(30, 16, .4, mat(0xffffff, { map: rep(tiles, 6, 3) }), 0, g, 0, 8, 12);
  const tub = G(g, 0, 0, -7); const wm = mat(0xffffff, { roughness: .15 }); box(12, 3, 6, wm, .8, tub, 0, 1.5, 0); box(11, .4, 5, mat(0x9ad8f0, { roughness: .05, transparent: true, opacity: .85 }), .1, tub, 0, 2.6, 0);
  const foam = G(tub, 0, 2.9, 0); const fm = mat(0xffffff, { roughness: .9 }); const r = RNG(3); for (let k = 0; k < 40; k++) sphere(.4 + r() * .5, fm, foam, (r() - .5) * 10, r() * .5, (r() - .5) * 4, 8, 6);
  for (let k = 0; k < 4; k++) box(.5, .5, .5, mat(0xffd23f), .2, tub, -4 + k, 3.2, 2.6);
  const duck = G(tub, 3.5, 3.1, 1); sphere(.5, mat(0xffd23f, { roughness: .4 }), duck, 0, 0, 0, 10, 8); sphere(.32, mat(0xffd23f, { roughness: .4 }), duck, 0, .5, .3, 10, 8); const bk = new THREE.Mesh(new THREE.ConeGeometry(.12, .3, 6), mat(0xff8a1a)); bk.rotation.x = PI / 2; bk.position.set(0, .48, .65); duck.add(bk);
  const mi = box(6, 5, .2, new THREE.MeshStandardMaterial({ color: 0xc8d8e4, metalness: .5, roughness: .06, emissive: 0x8a9cab, emissiveIntensity: .4 }), .05, g, 9, 9, -11.6);
  box(5, .3, 1.4, wm, .05, g, 9, 5, -11); return { g: shade(g), tub, foam }; }
// cámara de paja DENTRO del Hirte: paredes de paja y tablas, dos ventanas redondas = los nidos-ojos (se ve la plaza), silla de mimbre, el silbato con mil plumas
export function strohKammer(scene, X) { const g = G(scene, X); const straw = mat(0xffffff, { map: rep(strawT(), 6, 3), roughness: .95 }), wood = mat(0xffffff, { map: rep(woodT(), 3, 3), roughness: .8 });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 18, 28, 1, true), straw); wall.material.side = THREE.BackSide; wall.position.y = 9; g.add(wall);
  box(30, .4, 30, wood, 0, g, 0, -.2, 0); const ceil = new THREE.Mesh(new THREE.CircleGeometry(14, 28), straw); ceil.rotation.x = PI / 2; ceil.position.y = 18; g.add(ceil);
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; const b = box(.7, 18, .7, wood, .05, g, Math.cos(a) * 13.4, 9, Math.sin(a) * 13.4); }
  // ventanas redondas (los ojos): marco de ramitas, cristal que deja ver el pueblo (plano luminoso que se cambia día/noche)
  const tw = mat(0xffffff, { map: rep(twigT(), 2, 1), roughness: 1 }); const WIN = [];
  for (const s of [-1, 1]) { const w = G(g, s * 4.2, 10, -13.2); const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, .7, 10, 22), tw); w.add(ring);
    const view = new THREE.Mesh(new THREE.CircleGeometry(2.4, 28), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w_, h_) => { const gr = c.createLinearGradient(0, 0, 0, h_); gr.addColorStop(0, '#1a2a6a'); gr.addColorStop(.6, '#5a4a8a'); gr.addColorStop(1, '#2a2a3a'); c.fillStyle = gr; c.fillRect(0, 0, w_, h_); for (let k = 0; k < 14; k++) { c.fillStyle = ['#ffd890', '#ffc870'][k % 2]; c.fillRect(20 + k * 16, 170 + (k * 7 % 30), 8, 10); } c.fillStyle = '#1a1a2a'; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(k * 34, 200); c.lineTo(k * 34 + 17, 160 + (k % 3) * 8); c.lineTo(k * 34 + 34, 200); c.fill(); } c.fillRect(0, 200, w_, 56); }), toneMapped: false })); view.position.z = .05; w.add(view);
    const gl = sphere(.3, glowM(0xffd23f, 2.6), w, 0, -1.6, .4, 8, 6); WIN.push({ w, view }); }
  // silla de mimbre
  const ch = G(g, 0, 0, -4); const wk = mat(0x9a7040, { roughness: .9 }); box(4, .5, 4, wk, .2, ch, 0, 3, 0); box(4, 5, .5, wk, .2, ch, 0, 5.6, -1.8); for (const a of [-1, 1]) for (const b of [-1, 1]) box(.4, 3, .4, wk, .05, ch, a * 1.7, 1.5, b * 1.7);
  // las mil plumas colgando de hilos del techo
  const FE = G(g); const fm = mat(0x0c0c10, { roughness: .5 }); const r = RNG(11); for (let k = 0; k < 160; k++) { const x = (r() - .5) * 22, z = (r() - .5) * 18 - 2, y = 9 + r() * 7.5; if (Math.hypot(x, z + 4) < 3.5) continue; cyl(.015, .015, 18 - y, mat(0x2a2a2a), 3, FE, x, y + (18 - y) / 2, z); const f = new THREE.Mesh(new THREE.ConeGeometry(.16, 1.1, 4), fm); f.scale.z = .3; f.position.set(x, y - .5, z); f.rotation.set(PI, r() * 3, (r() - .5) * .4); FE.add(f); }
  // farolillo
  const lamp = G(g, 6, 12, -2); cyl(.03, .03, 6, mat(0x2a2a2a), 3, lamp, 0, 3, 0); const lb = sphere(.6, glowM(0xffb84a, 2.2), lamp, 0, 0, 0, 10, 8); const pl = new THREE.PointLight(0xffb060, 60, 40, 1.6); lamp.add(pl);
  return { g: shade(g), WIN, chair: ch, FE, pl }; }
// túnel del pozo negro: tubo de piedra oscura con rendijas de luz amarilla (paja) al fondo
export function schacht(scene, X) { const g = G(scene, X); const st = mat(0xffffff, { map: rep(stoneT('#3a3a44'), 6, 16), roughness: 1, side: THREE.BackSide });
  const t = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 300, 24, 1, true), st); t.position.y = -150; g.add(t);
  const r = RNG(5); for (let k = 0; k < 40; k++) { const a = r() * 6.28, y = -r() * 290; const v = sphere(.5 + r() * .6, mat(0x1e3a22, { roughness: 1 }), g, Math.cos(a) * 5.7, y, Math.sin(a) * 5.7, 6, 4); v.scale.set(1, 2, 1); }
  // al fondo: paja dorada iluminada (dentro del Hirte)
  const bot = new THREE.Mesh(new THREE.CircleGeometry(6, 24), mat(0xffffff, { map: rep(strawT(), 2, 2), emissive: 0x6a4a10, emissiveIntensity: .8 })); bot.rotation.x = -PI / 2; bot.position.y = -295; g.add(bot);
  return { g }; }
