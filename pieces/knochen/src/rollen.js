// rollen.js — reparto de «knochen» (Brasil, hoy; el hueso que da la fuerza)
// Eu, 18, narrador: piel morena, rizos castaños, sudadera naranja quemado con parche y cremallera, vaquero remendado, zapatillas verdes. Versión hospital: camisón verde agua.
// Enrico, 18, hijo de la mujer nueva: tupé cobrizo, chaqueta universitaria blanca y violeta con «E», cadena de oro, pecas. Versión hospital.
// Pai, 52: traje crema, chaleco, corbata vino, bigote negro de puntas. Madrasta, 44: rubia platino, vestido esmeralda, estola, pendientes de oro.
// Irmã, 22: muy fuerte, coleta con mechón turquesa, top y mallas violeta, guantes. Vô Tião (Sebastião), 76: piel oscura, barba y pelo blancos, boina, camisa de cuadros, tirantes, manta; silla de ruedas.
// Dona Neide, la vecina del cóccix: rulos rosas, bata de flores. Doutora: gorro y mascarilla verde azulado, gafas. Caramelo: el perro callejero.
import { THREE, clamp, lerp, V, canvasTex, RNG } from './engine.js';
import { G, teil, kugel, rohr, dreh, figur, stoff, muster, MU, lack, leder, haarStil } from './figur.js';
import { haeng } from './leben.js';
import { band, kapuze, latzhose, rock, weste, bart, dutt, brille, schnurrbart, zopf, fliege, schuerze, traeger, macheNachbar } from './leute.js';
import { strickM, cordM } from './strick.js';
import { rizos, naht, tasche, druck, ausschnitt } from './besetzung.js';
const PI = Math.PI, GOL = () => lack(0xf4c238, .18, .9), SIL = () => lack(0xdfe4ec, .2, .9);
export const ganz = c => {};
const gola = (ch, m, y = 1.46) => { const e = new THREE.Mesh(new THREE.TorusGeometry(.42, .075, 10, 34), m); e.rotation.x = PI / 2 - .16; e.scale.set(1.12, .94, 1); e.position.set(0, y, .03); e.castShadow = true; ch.brust.add(e); return e; };
const brinco = (f, m, r = .15) => { for (const s of [-1, 1]) { const g = haeng(f, G(f.head, s * .74 * f.hs, .42 * f.hs, 0), .06, .9), e = new THREE.Mesh(new THREE.TorusGeometry(r, .034, 8, 24), m); e.position.y = -.18; e.rotation.y = PI / 2; e.castShadow = true; g.add(e); } };
const crespo = (f, a, o = {}) => { const hs = f.hs, m = stoff(a, 'fleece', { fein: 2.4 }), r = RNG(o.seed ?? 7), k = o.k ?? 1; r(); for (let j = 0; j < 6; j++) { const n = [18, 17, 15, 12, 8, 3][j], y = [.70, .90, 1.08, 1.24, 1.36, 1.44][j], R = [.67, .70, .66, .54, .34, .12][j]; for (let i = 0; i < n; i++) { const w = i / n * 6.283 + j * .37; if (j < 2 && Math.cos(w) > [.05, .52][j]) continue; if (o.seit && j > 2) continue; const q = kugel(f.head, (.155 + r() * .04) * hs * (j < 2 ? .82 : k), m, Math.sin(w) * R * hs, (y + (r() - .5) * .05 + (j > 1 ? (k - 1) * .22 : 0)) * hs, Math.cos(w) * R * hs, 1, .95, 1, 10); q.rotation.y = w; } } f.oben = .3 + (k - 1) * .6; };
const flores = P => (c, w, h) => { c.fillStyle = P[0]; c.fillRect(0, 0, w, h); for (const [x, y, k] of [[100, 110, 1], [350, 80, 2], [230, 270, 3], [80, 400, 2], [410, 370, 1], [440, 220, 3]]) { c.fillStyle = P[k]; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + Math.cos(i * 1.047) * 34, y + Math.sin(i * 1.047) * 34, 30, 18, i * 1.047, 0, 7); c.fill(); } c.fillStyle = P[4]; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); } };
// camisón de hospital: falda recta y lunarcitos, atado atrás
const camisola = (f, m) => { rock(f, m, 1.5, { weit: .10, band: m, fa: 7 }); ausschnitt(f, stoff(0xffffff)); for (const A of [f.aL, f.aR]) teil(A.sh, 1.02, .2, 1.05, stoff(0xffffff), 0, -.94, 0, { r: .08, m: 4 }); };
const camT = (a, b) => stoff(0xffffff, 'jersey', { map: muster('jersey', MU.punkt(a, b, 24)), rep: .7 });
const EU = { scale: .96, hs: 1.12, haut: 0xb07448, hautCss: '#b07448', innen: 0x8c5436, pelo: null, kappe: 0x2e1a10 };
const euKopf = f => { const e = rizos(f, { seed: 9, n: 250, lang: 1.0 }); e.material = lack(0x4a2a18, .52); f.oben = .42; };
// ---------- eu ----------
export function macheEu(sc) {
  const o = stoff(0xe06a24, 'fleece', { fein: 2 }), d = stoff(0x3a5f96, 'denim'), br = strickM(0xb84a14, 1.6), w = stoff(0xf4ead8, 'jersey');
  const f = figur(sc, { ...EU, seed: 1401, oben: o, unten: d, paspel: br, buend: br, kragen: 0, knopf: 0, tasche: 0, schuh: ['turn', 0x1f8a5a, 0xffffff], gesicht: { iris: '#7a4a1c', braue: '#22120a', wimpern: .8 } }); euKopf(f);
  teil(f.brust, 2.12, 1.86, 1.2, o, 0, .58, 0, { r: .27, m: 7, falten: .03 }); teil(f.spine, 2.16, .34, 1.2, br, 0, .02, 0, { r: .12, m: 5, falten: .02 }); kapuze(f, o, 0xf4ead8);
  teil(f.brust, .1, 1.8, .07, SIL(), 0, .52, .62, { r: .025, m: 2 }); { const q = haeng(f, G(f.brust, 0, 1.14, .67), .08, .5); teil(q, .1, .24, .05, SIL(), 0, -.1, 0, { r: .02 }); } for (const s of [-1, 1]) { const p = teil(f.brust, .62, .6, .1, o, s * .52, .1, .60, { r: .05, m: 5, falten: .012 }); naht(f.brust, [[s * .26, .36, .66], [s * .78, .24, .66]], 0xffd8a8); }
  // parche cosido en el codo y en la rodilla: la ropa de él siempre es la heredada
  { const p = teil(f.aL.el, .5, .5, .08, stoff(0x2f7f86, 'denim'), 0, -.12, .44, { r: .03, m: 3 }); p.rotation.z = .12; const k = teil(f.lR.kn, .6, .5, .07, stoff(0xd8a43a, 'denim'), 0, -.02, .47, { r: .03, m: 3 }); k.rotation.z = -.1; for (let i = 0; i < 4; i++) teil(f.lR.kn, .03, .12, .03, lack(0xfff0d0, .7), -.24 + i * .16, .24, .5, { r: .01, m: 1 }); }
  f.breite = 3.5; return f;
}
export function macheEuH(sc) { const m = camT('#a8dcd0', '#5fae9e'); const f = figur(sc, { ...EU, seed: 1402, oben: m, unten: stoff(0xb07448), kurz: true, paspel: stoff(0xffffff), kragen: 0, knopf: 0, tasche: 0, schuh: ['bar', 0xffffff], gesicht: { iris: '#7a4a1c', braue: '#22120a', wimpern: .8 } }); euKopf(f); f.lL.hp.traverse(o => { }); camisola(f, m); return f; }
// ---------- Enrico ----------
const EN = { scale: 1.02, hs: 1.06, haut: 0xf4cdae, hautCss: '#f4cdae', innen: 0xe89a80, pelo: ['12342594369', { scale: 1.08, tint: 0xc8541c }], kappe: 0x9a3c12 };
export function macheEnrico(sc) {
  const w = stoff(0xf6f2ea, 'fleece', { fein: 2 }), v = leder(0x6a2ac0), t = stoff(0x1c1a26, 'jersey'), ri = strickM(0x6a2ac0, 1.7), h = stoff(0x23222e, 'denim');
  const f = figur(sc, { ...EN, seed: 1411, oben: v, unten: h, paspel: ri, buend: ri, kragen: 0, knopf: 0, tasche: 0, schuh: ['turn', 0xffffff, 0x6a2ac0], gesicht: { iris: '#3f9a5a', braue: '#a8461a', sommer: 9 } });
  teil(f.brust, 1.2, 1.9, .2, t, 0, .55, .52, { r: .06, m: 4 }); weste(f, w, { rand: ri }); teil(f.spine, 2.2, .34, 1.24, ri, 0, .02, 0, { r: .12, m: 5, falten: .02 }); gola(f, ri, 1.44);
  druck(f, .74, .8, (c, W) => { c.clearRect(0, 0, W, W); c.font = `400 ${W * .98}px Lilita`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = W * .1; c.strokeStyle = '#f4c238'; c.strokeText('E', W / 2, W * .54); c.fillStyle = '#6a2ac0'; c.fillText('E', W / 2, W * .54); }, .82, .69, f.brust).position.x = .62;
  { const c = new THREE.Mesh(new THREE.TorusGeometry(.44, .045, 8, 44), GOL()); c.rotation.x = PI / 2 - .55; c.position.set(0, 1.28, .3); f.brust.add(c); const q = haeng(f, G(f.brust, 0, 1.02, .68), .07, .8); const e = teil(q, .24, .3, .06, GOL(), 0, -.14, .04, { r: .04 }); } f.breite = 3.7; return f;
}
export function macheEnricoH(sc) { const m = camT('#d4c8f4', '#8a6ad0'); const f = figur(sc, { ...EN, seed: 1412, oben: m, unten: stoff(0xf4cdae), kurz: true, paspel: stoff(0xffffff), kragen: 0, knopf: 0, tasche: 0, schuh: ['bar', 0xffffff], gesicht: { iris: '#3f9a5a', braue: '#a8461a', sommer: 9 } }); camisola(f, m); return f; }
// ---------- pai ----------
export function machePai(sc) {
  const cr = stoff(0xe6d6b4, 'denim'), ch = stoff(0xffffff, 'denim', { map: muster('denim', MU.streif('#7a6a4a', '#8a7a58', 10)), rep: .5 }), w = stoff(0xffffff), vi = stoff(0x8c1630, 'samt');
  const f = figur(sc, { seed: 1421, scale: 1.1, hs: 1.02, haut: 0xd8a078, hautCss: '#d8a078', innen: 0xb87858, oben: cr, unten: cr, paspel: cr, buend: w, kragen: 0, knopf: 0, tasche: 0, schuh: ['schuh', 0x5a2c16], gesicht: { iris: '#3a2414', braue: '#14100e' }, pelo: ['10644617308', { scale: 1.06, tint: 0x3a3230 }], kappe: 0x16110f });
  teil(f.brust, 2.3, 1.9, 1.2, cr, 0, .58, -.02, { r: .3, m: 7, falten: .02 }); teil(f.brust, 1.3, 1.7, .16, ch, 0, .5, .56, { r: .05, m: 4 }); { const s = new THREE.Shape(); s.moveTo(-.44, .62); s.lineTo(.44, .62); s.lineTo(0, -.5); s.closePath(); const e = new THREE.Mesh(new THREE.ShapeGeometry(s), w); e.position.set(0, .84, .652); f.brust.add(e); }
  teil(f.brust, .26, .22, .12, vi, 0, 1.28, .68, { r: .06, m: 4 }); { const q = haeng(f, G(f.brust, 0, 1.2, .70), .06, .25); const e = teil(q, .3, .84, .06, vi, 0, -.44, 0, { r: .03, m: 4 }); } for (const s of [-1, 1]) { const q = teil(f.brust, .5, 1.5, .12, cr, s * .74, .72, .60, { r: .05, m: 5, falten: .01 }); q.rotation.z = -s * .2; const k = teil(f.brust, .56, .34, .1, w, s * .28, 1.38, .56, { r: .04 }); k.rotation.set(-.12, s * .12, s * .5); teil(f.spine, .8, 1.1, .1, cr, s * .68, .06, .60, { r: .04, m: 5, falten: .015 }); }
  for (let i = 0; i < 4; i++) kugel(f.brust, .045, GOL(), 0, .22 - i * .24, .67, 1, 1, .5, 10); rohr(f.brust, [[.06, .1, .68], [.3, -.1, .7], [.56, .12, .68]], .02, GOL(), 14, 6); teil(f.brust, .3, .14, .05, stoff(0x8c1630, 'samt'), -.72, .96, .68, { r: .02 });
  schnurrbart(f, 0x17110e, 'zwirbel'); for (const A of [f.aL, f.aR]) teil(A.el, .97, .62, 1.0, cr, 0, -.3, 0, { r: .17, m: 5, falten: .02 }); { const u = teil(f.aL.el, .99, .12, 1.02, GOL(), 0, -.72, 0, { r: .04 }); } f.ges.sp.mundG = 1.1; f.breite = 3.8; return f;
}
// ---------- madrasta ----------
export function macheMadrasta(sc) {
  const e = stoff(0x0f8a5a, 'samt'), pe = stoff(0xfff4e6, 'fleece', { fein: 3 });
  const f = figur(sc, { seed: 1431, scale: 1.0, hs: 1.05, haut: 0xf6d6bc, hautCss: '#f6d6bc', innen: 0xe8a088, oben: e, unten: e, paspel: e, buend: GOL(), kragen: 0, knopf: 0, tasche: 0, schuh: ['schuh', 0xc8a030], gesicht: { iris: '#3a7ab0', braue: '#b8904a', wimpern: 2.2, lippen: '#c8203a' }, pelo: ['12340233084', { scale: 1.12, tint: 0xfff0c8 }], kappe: 0xe8d49a });
  ausschnitt(f, e); rock(f, e, 1.9, { weit: .16, band: GOL(), fa: 8 }); brinco(f, GOL(), .24); for (let i = 0; i < 11; i++) { const a = -1.6 + i * .32; kugel(f.brust, .26, pe, Math.sin(a) * 1.18, 1.36 - Math.cos(a) * .22, Math.cos(a) * .56 - .04, 1.1, .9, 1, 10); } kugel(f.brust, .13, lack(0xe02848, .05), 0, 1.0, .78, 1, 1.1, .6, 14); dreh(f.brust, [[.15, 0], [.18, .03], [.15, .06]], GOL(), 0, 1.0, .72, 18).rotation.x = PI / 2; f.breite = 3.6; return f;
}
// ---------- irmã ----------
export function macheIrma(sc) {
  const v = stoff(0x8a2ac8, 'jersey'), k = stoff(0x1f1c30, 'jersey'), te = stoff(0x18c0b8, 'jersey');
  const f = figur(sc, { seed: 1441, scale: 1.12, hs: .98, haut: 0xc98a5e, hautCss: '#c98a5e', innen: 0xa06844, oben: v, unten: k, kurz: true, paspel: te, kragen: 0, knopf: 0, tasche: 0, schuh: ['turn', 0x18c0b8, 0xffffff], gesicht: { iris: '#2a8a80', braue: '#1a100c', wimpern: 1.5, lippen: '#a84048' }, pelo: ['10644617308', { scale: 1.0, tint: 0x2e1c14 }], kappe: 0x17100c });
  teil(f.brust, 2.3, 1.2, 1.2, v, 0, .9, 0, { r: .3, m: 7, falten: .016 }); ausschnitt(f, te); for (const A of [f.aL, f.aR]) { teil(A.sh, 1.12, 1.0, 1.12, f.neck.children[0].material, 0, -.5, 0, { r: .36, m: 6 }); teil(A.sh, 1.14, .46, 1.16, v, 0, -.05, 0, { r: .2, m: 5 }); teil(A.el, .98, .5, 1.0, te, 0, -.5, 0, { r: .12, m: 5, falten: .02 }); } for (const l of [f.lL, f.lR]) for (const s of [-1, 1]) teil(l.hp, .06, 1.1, .4, te, s * .47, -.5, 0, { r: .02 }); teil(f.spine, 2.14, .3, 1.2, te, 0, .04, 0, { r: .1, m: 5 });
  druck(f, 1.1, .7, (c, W) => { c.clearRect(0, 0, W, W); c.strokeStyle = '#18c0b8'; c.lineWidth = W * .13; c.lineJoin = 'round'; c.beginPath(); c.moveTo(W * .58, W * .04); c.lineTo(W * .26, W * .56); c.lineTo(W * .54, W * .5); c.lineTo(W * .4, W * .96); c.stroke(); }, .8, .62, f.brust);
  { const q = haeng(f, G(f.head, 0, 1.26 * f.hs, -.5 * f.hs), .1, 1.2), m = stoff(0x2a1810, 'strick', { fein: 1.8 }), m2 = stoff(0x18c0b8, 'strick', { fein: 1.8 }); kugel(q, .24, te, 0, 0, 0, 1, 1, 1, 12); for (let i = 0; i < 8; i++) { kugel(q, .25 - i * .012, i % 3 === 1 ? m2 : m, Math.sin(i * 1.4) * .05, .1 - i * .26, -.24 - Math.sin(i * .42) * .22, 1, 1.15, 1, 12); } } f.breite = 4.1; return f;
}
// ---------- vô Tião ----------
export function macheVo(sc) {
  const x = stoff(0xffffff, 'fleece', { map: muster('fleece', MU.karo('#2f7f4e', '#1c4f34', '#f4e8c8', 3)), rep: .5 }), c = cordM ? cordM(0x8a6236) : stoff(0x8a6236, 'denim'), b = stoff(0x6a4a30, 'denim', { fein: 2 });
  const f = figur(sc, { seed: 1451, scale: .98, hs: 1.08, haut: 0x7e4c30, hautCss: '#7e4c30', innen: 0x5e3420, oben: x, unten: c, paspel: x, buend: x, schuh: ['haus', 0x9a3a2a, 0xf4e4c8], tasche: 0, gesicht: { iris: '#4a2a14', braue: '#f4f0e8' }, pelo: null });
  crespo(f, 0xf8f4ec, { seed: 4, k: .8, seit: 1 }); bart(f, 0xf8f4ec); traeger(f, leder(0x5a3018)); brille(f, 0xd8a030);
  { const hs = f.hs, g = G(f.head, 0, 1.0 * hs, -.02); g.rotation.x = -.05; dreh(g, [[.72, -.06], [.76, .06], [.80, .2], [.70, .36], [.4, .44], [0, .46]].map(q => [q[0] * hs, q[1] * hs]), b, 0, 0, 0, 44).scale.z = 1.05; teil(g, 1.05 * hs, .09, .5 * hs, b, 0, -.0, .78 * hs, { r: .045, m: 5 }).rotation.x = .12; kugel(g, .08, b, 0, .47 * hs, 0); f.oben = .3; } f.breite = 3.6; return f;
}
// ---------- dona Neide ----------
export function macheNeide(sc) {
  const v = stoff(0xffffff, 'fleece', { map: muster('fleece', flores(['#3aa0d8', '#ffffff', '#ffe25a', '#ff8ab0', '#ff7a1e'])), rep: .5 }), r = lack(0xff7ab8, .35);
  const f = figur(sc, { seed: 1461, scale: .94, hs: 1.12, haut: 0xe8b48c, hautCss: '#e8b48c', innen: 0xc88468, oben: v, unten: stoff(0xe8b48c), kurz: true, paspel: stoff(0xffffff), kragen: 0, knopf: 0, tasche: 0, schuh: ['flip', 0xff4a8a, 0xffffff], gesicht: { iris: '#4a6a2a', braue: '#7a3a1a', wimpern: 1.6, lippen: '#e03a5a' }, pelo: null });
  teil(f.brust, 2.4, 1.8, 1.4, v, 0, .5, .02, { r: .36, m: 7, falten: .02 }); teil(f.spine, 2.6, 1.1, 1.66, v, 0, .2, 0, { r: .46, m: 7, falten: .02 }); rock(f, v, 1.5, { weit: .34, band: v, fa: 8 }); ausschnitt(f, stoff(0xffffff));
  { const hs = f.hs, h = stoff(0x8a4422, 'strick', { fein: 2 }); dreh(f.head, [[.70, .78], [.72, 1.0], [.66, 1.2], [.5, 1.34], [0, 1.4]].map(q => [q[0] * hs, q[1] * hs]), h, 0, 0, -.06 * hs, 34); for (const [n, y, R, a0] of [[7, .98, .70, 2.0], [6, 1.24, .56, 2.3], [3, 1.42, .2, 0]]) for (let i = 0; i < n; i++) { const a = n === 3 ? i * 2.09 : a0 - PI + .55 + i / (n - 1) * 5.2 * 1; const q = G(f.head, Math.sin(a) * R * hs, y * hs, (Math.cos(a) * R - .05) * hs); q.rotation.y = a; const z = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .46, 16), r); z.rotation.z = PI / 2; z.castShadow = true; q.add(z); for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.165, .03, 6, 16), lack(0xffffff, .4)); t.rotation.y = PI / 2; t.position.x = s * .2; q.add(t); } } f.oben = .45; } f.breite = 4; return f;
}
// ---------- doutora ----------
export function macheDoutora(sc) {
  const w = stoff(0xffffff, 'denim'), t = stoff(0x1f9a94, 'jersey');
  const f = figur(sc, { seed: 1471, scale: .98, hs: 1.04, haut: 0x9a6240, hautCss: '#9a6240', innen: 0x764628, oben: w, unten: t, paspel: w, buend: w, kragen: 0, knopf: 0, tasche: 0, schuh: ['turn', 0xffffff, 0x1f9a94], gesicht: { iris: '#4a2a14', braue: '#17100c', wimpern: 1.6 }, pelo: null });
  teil(f.brust, .96, 1.7, .1, t, 0, .6, .54, { r: .04, m: 4 }); weste(f, w, { rand: w }); rock(f, w, 1.1, { weit: .12, band: w, fa: 6 }); { const hs = f.hs; dreh(f.head, [[.72, .84], [.78, .98], [.78, 1.2], [.6, 1.4], [0, 1.48]].map(q => [q[0] * hs, q[1] * hs]), t, 0, 0, -.03, 36); teil(f.head, 1.02 * hs, .56 * hs, .3, stoff(0x8fdcd4), 0, .3 * hs, .62 * hs, { r: .12, m: 5, falten: .02 }); f.oben = .3; } brille(f, 0x18c0b8); { const q = haeng(f, G(f.brust, 0, 1.3, .66), .08, .5); rohr(q, [[-.44, .1, -.06], [-.3, -.5, .06], [0, -.7, .08], [.3, -.5, .06], [.44, .1, -.06]], .05, lack(0x22303a, .4), 20, 8); kugel(q, .13, SIL(), 0, -.78, .1, 1, 1, .5, 14); } return f;
}
// ---------- caramelo, o vira-lata ----------
export function macheCaramelo(sc) {
  const root = G(sc), w = stoff(0xd08a42, 'fleece', { fein: 2.4 }), d = stoff(0xf4dcb4, 'fleece', { fein: 2.4 }), n = stoff(0x9a5a26, 'fleece', { fein: 2.4 }), k = lack(0x120c0a, .15), body = G(root, 0, 1.35, 0);
  teil(body, .84, .84, 1.9, w, 0, 0, 0, { r: .36, m: 7, falten: .02 }); teil(body, .6, .5, 1.3, d, 0, -.22, .2, { r: .22, m: 5 }); teil(body, .8, .9, .8, w, 0, .06, .66, { r: .36, m: 6, falten: .02 });
  const ha = G(body, 0, .34, .84), ko = G(ha, 0, .52, .24); teil(ha, .5, .7, .56, w, 0, .18, .06, { r: .22, m: 4 }).rotation.x = .4; teil(ko, .88, .8, .84, w, 0, .12, 0, { r: .34, m: 6, falten: .012 }); teil(ko, .5, .4, .66, d, 0, -.06, .56, { r: .17, m: 5 }); kugel(ko, .14, k, 0, .08, .9, 1.2, .9, .8, 14); const zu = G(ko, 0, -.24, .62); teil(zu, .2, .05, .4, lack(0xf07888, .4), 0, 0, .14, { r: .02 });
  const EY = [-1, 1].map(s => { const e = G(ko, s * .24, .22, .40); kugel(e, .125, lack(0xffffff, .12), 0, 0, 0, 1, 1.1, .6, 16); kugel(e, .095, lack(0x5a3010, .1), 0, 0, .035, 1, 1.05, .6, 14); kugel(e, .06, k, 0, 0, .065, 1, 1, .6, 12); kugel(e, .028, new THREE.MeshBasicMaterial({ color: 0xffffff }), .035, .045, .1, 1, 1, .6, 8); return e; }); for (const s of [-1, 1]) kugel(ko, .07, n, s * .24, .44, .36, 1.5, .5, .6, 8);
  const OH = [-1, 1].map(s => { const o = G(ko, s * .34, .46, -.06); teil(o, .32, .5, .12, n, 0, .2, 0, { r: .055, m: 4, zu: .6 }); const p = teil(o, .26, .3, .1, n, s * .02, .42, .12, { r: .045, m: 4 }); p.rotation.x = .9; return o; });
  const hal = new THREE.Mesh(new THREE.TorusGeometry(.36, .07, 10, 28), stoff(0xe8303a, 'denim')); hal.position.set(0, .18, .1); hal.rotation.x = 1.2; hal.castShadow = true; ha.add(hal); { const t = kugel(ha, .11, lack(0xf4c238, .25, .7), 0, .0, .46, 1, 1, .4, 14); }
  const BE = []; for (const z of [.62, -.62]) for (const s of [-1, 1]) { const a = G(body, s * .28, -.2, z); teil(a, .32, .6, .38, w, 0, -.2, 0, { r: .14, m: 4 }); const b = G(a, 0, -.48, 0); teil(b, .25, .56, .28, w, 0, -.2, 0, { r: .1, m: 3 }); teil(b, .3, .18, .44, d, 0, -.52, .07, { r: .08, m: 3 }); BE.push([a, b, s]); } const SW = []; let q = G(body, 0, .3, -.9); q.rotation.x = .7; for (let i = 0; i < 6; i++) { kugel(q, .14 - i * .008, i > 4 ? d : w, 0, 0, -.07, 1, 1, 1.3, 10); SW.push(q); q = G(q, 0, 0, -.18); }
  const D = { root, body, ha, ko, EY, OH, BE, SW, zu, hoehe: 3.0, h: 2.8, spec: { scale: 1 }, head: ko, hs: .62, breite: 2.4, seed: 3 };
  D.leb = (T, o = {}) => { const v = o.v ?? 0, w_ = o.wedel ?? 1, g = o.gang ?? T * 2.4, si = o.sitz ?? 0, W_ = g * 6.283; body.position.y = 1.35 + Math.abs(Math.sin(W_)) * .1 * v - si * .22; body.rotation.set(-si * .62, 0, Math.sin(W_) * .05 * v + Math.sin(T * 17) * .03 * w_); BE.forEach(([a, b], i) => { const ph = W_ + [0, PI, PI, 0][i], s = Math.sin(ph); a.rotation.x = s * .8 * v + (i > 1 ? -1.0 * si : .62 * si); b.rotation.x = Math.max(0, -Math.cos(ph)) * .8 * v + (i > 1 ? 1.62 * si : 0); }); SW.forEach((q, i) => { q.rotation.y = Math.sin(T * 17 - i * .5) * .4 * w_; if (i) q.rotation.x = -.26 + Math.sin(T * 5 - i) * .05; }); const K = o.kopf ?? [0, 0, 0]; ha.rotation.set(-.05 + Math.sin(T * 2.6) * .04 + K[0] * .4 + si * .5, K[1] * .4, 0); ko.rotation.set(K[0] * .6 + .06 + Math.sin(T * 3.1) * .05 + si * .1, K[1] * .6 + Math.sin(T * 1.3) * .1, K[2] + Math.sin(T * 1.9) * .06); OH.forEach((q, i) => { const s = i ? 1 : -1; q.rotation.z = -s * (.28 + Math.abs(Math.sin(W_)) * .3 * v + Math.sin(T * 3 + i) * .06); }); const bl = (T * .43) % 1 < .04 ? .1 : 1; EY.forEach(e => e.scale.set(1, bl, 1)); zu.rotation.x = .25 + Math.sin(T * 14) * .18; zu.scale.z = .85 + Math.sin(T * 14) * .15; zu.visible = o.zunge !== 0; }; D.leb(0); root.userData.D = D; return D;
}
export const macheVizinho = (sc, i) => macheNachbar(sc, [41, 42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 12, 20][i % 14]);
