// HASE — reparto propio. Conejos (los muertos que vuelven): cuerpo de bloques de pelo con barriga clara, orejas largas con interior rosa
// que se mueven, cola de pompón, nariz rosa, bigotes y dientecitos. Bernd-Hase: gris con bigote castaño grande y cejas gruñonas.
// Oma-Hase: blanca con gafas redondas y collar de perlas. Familia: Ich (sudadera roja con un conejito), Mama (rebeca mostaza), Papa (camisa de cuadros),
// Bernd en vida (camisa de franela verde, gorra, bigote), Polizist (uniforme azul de la policía alemana), Beamtin (rebeca, gafas, moño), niños.
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, glasses, mustache, FONT } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const check = (a, b, n = 8) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.globalAlpha = .55; for (let i = 0; i < n; i += 2) { c.fillRect(i * w / n, 0, w / n, h); c.fillRect(0, i * h / n, w, h / n); } c.globalAlpha = .25; c.fillStyle = '#000'; for (let i = 0; i < n; i++) c.fillRect(i * w / n + w / n / 2 - 1, 0, 2, h); }, [2, 2]);

// ---------- conejos ----------
const G0 = (p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export function makeHase(scene, o = {}) { const fur = o.fur ?? 0x8a8a94, belly = o.belly ?? 0xe8e4e0, inner = 0xf4a0b4;
  const furM = mat(fur, { roughness: .95 });
  const tors = sp => { box(2.04, 2.02, 1.08, furM, .3, sp, 0, 1.02, 0); const bl = box(1.3, 1.5, .1, mat(belly, { roughness: 1 }), .05, sp, 0, .95, .54); bl.scale.z = 1;
    const tail = sphere(.55, mat(belly, { roughness: 1 }), sp, 0, .3, -.7, 12, 10); tail.userData.tail = 1;
    if (o.pearls) for (let i = 0; i < 11; i++) { const a = -PI * .45 + i / 10 * PI * .9; sphere(.09, mat(0xfaf6ee, { roughness: .15, metalness: .2 }), sp, Math.sin(a) * .62, 1.95 - Math.cos(a) * .25, .44 + Math.cos(a) * .12, 8, 6); } };
  const c = fin(mk(scene, S({ seed: o.seed ?? 3300, scale: o.scale ?? .8, skin: fur, shirt: fur, shirt2: fur, cuffs: undefined, pants: fur, shoes: o.feet ?? belly, sole: inner, hairBuild: NOHAIR, sleeveShort: true,
    torsoDetail: tors, face: { iris: o.iris ?? '#1a1a1a', browColor: o.brow ?? '#3a3a3a', blush: .6 } }), [h => {
    const H = h.head; const ears = [];
    for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * .36, 1.2, -.05); H.add(e); const ou = box(.5, 2.2, .3, furM, .2, e, 0, 1.05, 0); const inn = box(.3, 1.8, .06, mat(inner, { roughness: .9 }), .1, e, 0, 1.05, .15); e.rotation.z = s * -.12; ears.push(e); }
    const nose = sphere(.13, mat(0xf07a94, { roughness: .35 }), H, 0, .58, .69, 10, 8); nose.scale.set(1.3, .9, .8);
    for (const s of [-1, 1]) for (const k of [-1, 1]) { const w = box(.7, .025, .025, mat(0x2a2a2a), 0, H, s * .55, .52 + k * .06, .66); w.rotation.z = s * k * .15; }
    const mo = G0(H, 0, .4, .655); const bk = box(.62, .5, .05, mat(0x4a0a16, { roughness: .6 }), .12, mo, 0, -.25, 0); box(.4, .14, .03, mat(0xe8607a, { roughness: .5 }), .06, mo, 0, -.42, .02); mo.scale.y = .01; mo.visible = false;
    const th = box(.24, .18, .05, mat(0xffffff, { roughness: .3 }), .02, H, 0, .31, .665); h.props.boca = mo; h.props.diente = th;
    if (o.stache) { for (const s of [-1, 1]) { const m = box(.62, .2, .16, mat(o.stache, { roughness: .9 }), .08, H, s * .3, .44, .68); m.rotation.z = s * -.22; } }
    if (o.glasses) glasses(H);
    h.props.ears = ears; }]));
  c.isHase = true; c.root.traverse(m => { if (m.userData && m.userData.tail) c.props.tail = m; }); return c; }
// orejas vivas: caídas (sad), de punta (shock/grito), una doblada (grumpy), aleteo
export function orejas(c, T, modo = 'idle', k = 1) { const E = c.props.ears; if (!E) return; for (let i = 0; i < 2; i++) { const s = i ? 1 : -1, e = E[i]; let x = Math.sin(T * 2.1 + i) * .06, z = s * -.12 + Math.sin(T * 1.7 + i * 2) * .05;
  if (modo === 'up') { x = -.08 + Math.sin(T * 30 + i) * .05 * k; z = s * -.05; } else if (modo === 'down') { x = -1.2; z = s * -.4; } else if (modo === 'grumpy') { x = i ? -1.4 : -.1; z = s * -.2; } else if (modo === 'flap') { x = Math.sin(T * 14 + i * 1.3) * .5; z = s * (-.3 + Math.sin(T * 9) * .2); } else if (modo === 'back') { x = -.9; z = s * -.15; }
  e.rotation.x = x; e.rotation.z = z; } }
export const BUNNY_FUR = [0xb8875a, 0xe8d8c0, 0x4a4040, 0xd8a878, 0xf4f2ee, 0x8a6a4a, 0xc8c0b8, 0x6a6a74];

// ---------- personas ----------
const hoodie = (col, logo) => sp => { box(2.12, 2.08, 1.14, mat(col, { roughness: .9 }), .16, sp, 0, 1.02, 0); box(1.4, .5, .5, mat(col, { roughness: .9 }), .2, sp, 0, 1.9, -.5);
  for (const s of [-1, 1]) cyl(.04, .04, .7, mat(0xf4f4f4), 5, sp, s * .25, 1.55, .6);
  if (logo) { const l = textPlane(1.2, 1.2, 128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(w / 2, h * .62, 28, 30, 0, 0, 7); c.fill(); c.ellipse(w * .42, h * .3, 8, 26, -.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(w * .58, h * .3, 8, 26, .2, 0, 7); c.fill(); c.fillStyle = col === 0xd8323a ? '#d8323a' : '#333'; c.beginPath(); c.arc(w * .44, h * .6, 4, 0, 7); c.arc(w * .56, h * .6, 4, 0, 7); c.fill(); }, .1); l.position.set(0, 1.1, .59); sp.add(l); } };
export function makeIch(scene) { return fin(mk(scene, S({ seed: 5101, scale: .72, skin: 0xf4cfb0, shirt: 0xd8323a, shirt2: 0xd8323a, cuffs: 0xb8202a, pants: 0x2a3a5a, shoes: 0xf4f4f4, sole: 0x2a2a2a, hairBuild: NOHAIR,
  torsoDetail: hoodie(0xd8323a, true), face: { iris: '#4a7a3a', browColor: '#3a2010', blush: .55, freckles: 1 } }))); }
const strick = col => sp => { box(2.14, 2.08, 1.16, mat(col, { roughness: 1 }), .14, sp, 0, 1.02, 0); box(.9, 1.9, .06, mat(0xf4ece0), .02, sp, 0, 1.0, .59); for (let k = 0; k < 5; k++) sphere(.07, mat(0x6a4a2a), sp, .52, .3 + k * .38, .62, 6, 4); for (const s of [-1, 1]) box(.42, 1.9, .08, mat(col, { roughness: 1 }), .03, sp, s * .32, 1.0, .6); };
export function makeMama(scene) { return fin(mk(scene, S({ seed: 5102, scale: .9, skin: 0xf0c8a8, shirt: 0xd8a030, shirt2: 0xd8a030, cuffs: 0xc89020, pants: 0x3a4a6a, shoes: 0x6a3a2a, hairBuild: NOHAIR, torsoDetail: strick(0xd8a030), face: { iris: '#3a6a8a', browColor: '#5a3018', blush: .5 } }))); }
const kariert = (a, b) => sp => { box(2.14, 2.08, 1.16, new THREE.MeshStandardMaterial({ map: check(a, b), roughness: .9 }), .14, sp, 0, 1.02, 0); box(.12, 1.9, .06, mat(0xf4f4f4), .02, sp, 0, 1.0, .6); for (const s of [-1, 1]) { const c = box(.55, .3, .45, new THREE.MeshStandardMaterial({ map: check(a, b) }), .08, sp, s * .36, 2.0, .32); c.rotation.z = s * .45; } for (const s of [-1, 1]) box(.42, .42, .06, new THREE.MeshStandardMaterial({ map: check(a, b) }), .03, sp, s * .55, 1.5, .6); };
export function makePapa(scene) { return fin(mk(scene, S({ seed: 5103, scale: .96, skin: 0xe0a882, shirt: 0x2a4a8a, shirt2: 0x2a4a8a, cuffs: 0x1a3a6a, pants: 0x6a5a4a, shoes: 0x3a2a1a, hairBuild: NOHAIR, torsoDetail: kariert('#2a4a8a', '#d8d8e8'), face: { iris: '#4a3018', browColor: '#2a1a10', blush: .35 } }), [o => box(1.2, .42, .35, mat(0x3a2414, { roughness: 1 }), .15, o.head, 0, .12, .58)])); }
const cap = col => o => { const g = new THREE.Group(); g.position.set(0, 1.12, 0); o.head.add(g); const m = mat(col, { roughness: .7 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.74, 24, 12, 0, PI * 2, 0, PI / 2), m); c.scale.y = .7; g.add(c); box(1.1, .1, .8, m, .05, g, 0, .02, .85); o.props.cap = g; };
export function makeBernd(scene) { return fin(mk(scene, S({ seed: 5104, scale: 1.0, skin: 0xe4b08a, shirt: 0x3a7a3a, shirt2: 0x3a7a3a, cuffs: 0x2a5a2a, pants: 0x4a3a2a, shoes: 0x2a1a10, hairBuild: NOHAIR, torsoDetail: kariert('#3a7a3a', '#1a3a1a'), face: { iris: '#3a2410', browColor: '#5a3018', blush: .45 } }),
  [o => { for (const s of [-1, 1]) { const m = box(.62, .2, .16, mat(0x6a3a1a, { roughness: .9 }), .08, o.head, s * .3, .44, .7); m.rotation.z = s * -.22; } }, cap(0xd8a020)])); }
const uniform = sp => { box(2.14, 2.08, 1.16, mat(0x1a2e5a, { roughness: .6 }), .14, sp, 0, 1.02, 0); box(.1, 1.9, .06, mat(0x0e1a3a), .02, sp, 0, 1.0, .59); for (let k = 0; k < 4; k++) sphere(.07, mat(0xd8d8de, { metalness: .9, roughness: .2 }), sp, .16, .35 + k * .42, .62, 6, 4);
  const st = textPlane(1.0, .3, 128, 40, (c, w, h) => { c.fillStyle = '#d8dce8'; c.font = `700 ${h * .8}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('POLIZEI', w / 2, h / 2); }, .1); st.position.set(-.5, 1.6, .6); sp.add(st);
  const bk = textPlane(1.8, .5, 200, 56, (c, w, h) => { c.fillStyle = '#d8dce8'; c.font = `700 ${h * .8}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('POLIZEI', w / 2, h / 2); }, .1); bk.position.set(0, 1.4, -.59); bk.rotation.y = PI; sp.add(bk);
  const star = sphere(.15, mat(0xd8b040, { metalness: 1, roughness: .3 }), sp, .55, 1.6, .6, 6, 4); };
const polCap = o => { const g = new THREE.Group(); g.position.set(0, 1.15, 0); o.head.add(g); const m = mat(0x1a2e5a, { roughness: .5 }); cyl(.78, .7, .5, m, 24, g, 0, .25, 0); cyl(.84, .84, .12, m, 24, g, 0, .55, .05); box(1.1, .08, .6, mat(0x0a0a0e, { roughness: .2 }), .04, g, 0, .05, .8); box(.3, .3, .05, mat(0xd8b040, { metalness: 1 }), .02, g, 0, .35, .74); };
export function makePolizist(scene) { return fin(mk(scene, S({ seed: 5105, scale: 1.0, skin: 0xc68b5e, shirt: 0x1a2e5a, shirt2: 0x1a2e5a, cuffs: 0x0e1a3a, pants: 0x1a2e5a, shoes: 0x0a0a0a, hairBuild: NOHAIR, torsoDetail: uniform, face: { iris: '#2a1a10', browColor: '#1a120c', blush: .3 } }), [polCap])); }
export function makeBeamtin(scene) { return fin(mk(scene, S({ seed: 5106, scale: .92, skin: 0xf4d0b4, shirt: 0x8a5a9a, shirt2: 0x8a5a9a, cuffs: 0x6a3a7a, pants: 0x3a3a44, shoes: 0x2a1a1a, hairBuild: NOHAIR, torsoDetail: strick(0x8a5a9a), face: { iris: '#5a6a3a', browColor: '#8a8a8e', blush: .4 } }), [o => glasses(o.head)])); }
// cartero: camiseta amarilla de Deutsche Post con la bocina, pantalón azul, gorra amarilla y bolsa
const post = sp => { box(2.14, 2.08, 1.16, mat(0xffcc00, { roughness: .8 }), .14, sp, 0, 1.02, 0); const l = textPlane(.9, .9, 96, 96, (c, w, h) => { c.strokeStyle = '#1a1a1a'; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, h / 2, 32, 0, 7); c.stroke(); c.fillStyle = '#1a1a1a'; c.fillRect(w / 2 - 24, h / 2 - 6, 30, 12); c.beginPath(); c.moveTo(w / 2 + 6, h / 2 - 14); c.lineTo(w / 2 + 26, h / 2 - 22); c.lineTo(w / 2 + 26, h / 2 + 22); c.lineTo(w / 2 + 6, h / 2 + 14); c.fill(); }, .1); l.position.set(-.5, 1.4, .6); sp.add(l);
  const strap = box(.25, 2.6, .1, mat(0x3a2a1a), .03, sp, 0, 1.1, .6); strap.rotation.z = .7; };
export function makePostbote(scene) { const o = fin(mk(scene, S({ seed: 5107, scale: .98, skin: 0xb8784a, shirt: 0xffcc00, shirt2: 0xffcc00, cuffs: 0xe8b800, pants: 0x1e3a7a, shoes: 0x1a1a1a, hairBuild: NOHAIR, sleeveShort: true, torsoDetail: post, face: { iris: '#2a1a10', browColor: '#1a120c', blush: .3 } }), [cap(0xffcc00)]));
  const bag = new THREE.Group(); o.spine.add(bag); bag.position.set(-1.3, .3, .2); box(.6, 1.4, 1.6, mat(0xffcc00, { roughness: .7 }), .15, bag, 0, 0, 0); box(.64, .5, 1.64, mat(0x1a1a1a), .1, bag, 0, .6, 0); o.props.bag = bag; return o; }
export const PELO = { ich: '4829021752', mama: '4599157519', papa: '5435023554', beamtin: '3780589016', kid1: '12401269941', kid2: '8169113830' };
