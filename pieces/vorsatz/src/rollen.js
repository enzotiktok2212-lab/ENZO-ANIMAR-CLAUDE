// rollen.js — reparto de «vorsatz» (Nochevieja, calle nevada y cocina)
// Papá, 43: jersey nórdico burdeos con copos y renos, pantalón de pana mostaza, gafas redondas, bigote negro enorme y gorro de fiesta dorado de cartón. Es lo único que queda de él.
// Mamá, 41: melena cobriza con moño y cucharas de madera, vestido esmeralda de lunares, delantal crema con una olla bordada, pendientes de perla.
// Uwe, el vecino: redondo, calvo, bigote rubio; bata de felpa celeste de estrellas sobre pijama de rayas, zapatillas de conejo y cadena con «U».
// Ich (11): peto vaquero, jersey arcoíris, coletas castañas con pompones y serpentina de papel al cuello.
// Bodo: plumífero violeta, gorro de lana lima, guantes naranja — el primero que desaparece, a mitad de un mordisco.
// Vecinos NB: los de siempre, todos abrigados y con un brillo de Año Nuevo (bufanda, gorro de cartón o gafas 2027 no: nada con fecha).
import { THREE, clamp, lerp, V, canvasTex, RNG } from './engine.js';
import { G, teil, kugel, rohr, dreh, figur, stoff, muster, MU, lack, leder, haarStil } from './figur.js';
import { haeng } from './leben.js';
import { band, kapuze, latzhose, rock, weste, bart, dutt, brille, schnurrbart, zopf, fliege, schuerze, macheNachbar } from './leute.js';
import { wollmuetze } from './blume.js';
import { strickM, cordM } from './strick.js';
import { schal, naht, tasche, druck, ausschnitt } from './besetzung.js';
const PI = Math.PI, GOL = () => lack(0xf0b93a, .22, .85), SIL = () => lack(0xdfe4ec, .2, .9);
const knopf = (p, x, y, z, r, m) => { const k = dreh(p, [[0, .035], [r * .72, .035], [r, .012], [r, -.02], [0, -.02]], m, x, y, z, 18); k.rotation.x = PI / 2; for (const s of [-1, 1]) kugel(k, r * .13, lack(0x3a2410, .6), s * r * .28, .036, 0, 1, .4, 1, 6); return k; };
const senkel = (f, c) => { for (const l of [f.lL, f.lR]) for (let i = 0; i < 3; i++) { const a = teil(l.an, .5, .05, .07, lack(c, .6), 0, .085 - i * .02, .16 + i * .13, { r: .02, m: 2 }); a.rotation.z = (i % 2 ? 1 : -1) * .16; } };
const flick = (p, x, y, z, w, h, m, c, rz = 0, ry = 0) => { const g = G(p, x, y, z); g.rotation.set(0, ry, rz); teil(g, w, h, .05, m, 0, 0, 0, { r: .022, m: 4, falten: .012 }); for (let i = 0; i <= 5; i++) { const u = i / 5 * 2 - 1, a = w / 2 - .05, b = h / 2 - .05; for (const [X, Y, r] of [[u * a, b + .03, 0], [u * a, -b - .03, 0], [a + .03, u * b, 1], [-a - .03, u * b, 1]]) teil(g, r ? .1 : .026, r ? .026 : .1, .03, lack(c, .8), X, Y, .022, { r: .01, m: 1 }); } return g; };

// ---------- guante suelto (escaparate de la tienda de guantes) ----------
export const handschuhG = (c, o = {}) => { const g = G(null), m = o.m ?? strickM(c, 1.3), b = o.b ?? strickM(o.c2 ?? c, 1.7); teil(g, .62, .72, .3, m, 0, .36, 0, { r: .14, m: 5, falten: .02 }); for (let i = 0; i < 4; i++) teil(g, .15, .46 - Math.abs(i - 1.4) * .06, .2, m, -.235 + i * .157, .86, 0, { r: .07, m: 4 }); const d = teil(g, .16, .42, .2, m, .4, .46, 0, { r: .07, m: 4 }); d.rotation.z = -.6; teil(g, .7, .3, .36, b, 0, -.06, 0, { r: .09, m: 5 }); return g; };
// ---------- plumífero, botas ----------
const puffer = (f, c, o = {}) => {
  const m = stoff(c, 'denim', { fein: 1.5 }), b = f.brust, L = o.lang ?? 4;
  for (let i = 0; i < L; i++) teil(b, 2.24 + (i % 2) * .05, .55, 1.36, m, 0, 1.2 - i * .47, 0, { r: .23, m: 6, falten: .022, seed: i + 1 });
  for (const A of [f.aL, f.aR]) { for (let i = 0; i < 3; i++) teil(A.sh, 1.06, .48, 1.1, m, 0, -.02 - i * .39, 0, { r: .2, m: 5, falten: .02, seed: i }); for (let i = 0; i < 2; i++) teil(A.el, 1.02, .46, 1.06, m, 0, -.14 - i * .38, 0, { r: .19, m: 5, falten: .02, seed: i + 4 }); teil(A.el, .92, .16, .96, stoff(o.c2 ?? c, 'strick'), 0, -.7, 0, { r: .07, m: 4 }); }
  teil(b, .11, 1.9, .08, lack(o.zip ?? 0xf0f0f0, .3, .3), 0, .42, .69, { r: .03, m: 2 }); for (let i = 0; i < 12; i++) teil(b, .16, .05, .05, SIL(), 0, 1.22 - i * .15, .72, { r: .015, m: 1 }); { const q = haeng(f, G(b, 0, .98, .74), .08, .5); teil(q, .1, .22, .05, SIL(), 0, -.1, 0, { r: .02 }); teil(q, .1, .16, .06, stoff(o.pas ?? 0xffc83a), 0, -.26, 0, { r: .03 }); }
  for (const s of [-1, 1]) { const q = teil(b, .5, .07, .06, lack(o.zip ?? 0xf0f0f0, .3, .3), s * .62, .08, .69, { r: .02, m: 2 }); q.rotation.z = s * .5; naht(b, [[s * .36, .22, .7], [s * .86, -.06, .7]], o.pas ?? 0xffc83a); }
  if (o.hood) { const k = teil(b, 1.5, .62, .6, m, 0, 1.4, -.6, { r: .26, m: 6, falten: .03 }); k.rotation.x = .3; const p = stoff(o.pelz ?? 0xfff2dc, 'fleece', { fein: 2 }); for (let i = 0; i < 15; i++) { const a = -PI * .02 - i / 14 * PI * .96; kugel(b, .17, p, Math.cos(a) * .82, 1.56 + (i % 2) * .05, Math.sin(a) * .74 - .1, 1, .9, 1, 8); } }
  if (o.abz) druck(f, .52, .52, o.abz, .86, .715, b).position.x = -.56; return m;
};
const stiefel = (f, c, c2) => { for (const l of [f.lL, f.lR]) { teil(l.kn, 1.0, .62, 1.02, leder(c), 0, -.5, 0, { r: .14, m: 5, falten: .02 }); teil(l.kn, 1.12, .24, 1.14, stoff(c2, 'fleece', { fein: 2 }), 0, -.18, 0, { r: .11, m: 5 }); for (let i = 0; i < 3; i++) rohr(l.kn, [[-.24, -.4 - i * .14, .53], [.24, -.46 - i * .14, .53]], .03, stoff(c2), 3, 5); } };

// gorro de fiesta de cartón (suelto o puesto)
export const partyhutG = (c1, c2, po = 0xffe27a) => { const g = G(null), t = canvasTex(512, 512, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); c.fillStyle = c2; for (let i = -2; i < 10; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 32, 0); c.lineTo(i * 64 + 160, h); c.lineTo(i * 64 + 128, h); c.fill(); } c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc((i * 197) % w, (i * 331) % h, 7 + i % 5, 0, 7); c.fill(); } }); const m = new THREE.MeshStandardMaterial({ map: t, roughness: .28, metalness: .45 }); const e = new THREE.Mesh(new THREE.ConeGeometry(.56, 1.25, 44, 1, true), m); m.side = THREE.DoubleSide; e.position.y = .62; e.castShadow = true; g.add(e); for (let i = 0; i < 20; i++) kugel(g, .075, lack(po, .4, .3), Math.cos(i * .3142) * .56, .03, Math.sin(i * .3142) * .56, 1, 1, 1, 8); for (let i = 0; i < 14; i++) { const k = teil(g, .07, .42, .07, lack(po, .35, .5), 0, 1.28, 0, { r: .03, m: 1 }); k.rotation.set(i * 1.1, i * 2.3, i * .7); } return g; };
const setzHut = (f, h, x = .22, rz = -.16) => { const g = G(f.head, x, (1.22) * f.hs, -.02); g.rotation.z = rz; h.scale.setScalar(1.12); g.add(h); rohr(g, [[-.5, .02, .1], [-.62 - x, -.6, .1], [-.3 - x, -1.3, .2]], .012, lack(0xffffff, .5), 10, 5); return f.hut = g; };
const nordisch = (a, b, c3) => (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const q = w / 32, P = (x, y, k) => { c.fillStyle = k; c.fillRect(x * q, y * q, q + .5, q + .5); }; for (let x = 0; x < 32; x++) { P(x, 1, b); if (x % 2) P(x, 2, b); if (x % 4 === 0) { P(x, 4, c3); P((x + 1) % 32, 5, c3); P((x + 31) % 32, 5, c3); } P(x, 7, b); } for (const X of [8, 24]) for (let i = -5; i <= 5; i++) { P(X + i, 15, b); P(X, 15 + i, b); if (Math.abs(i) < 5) { P(X + i, 15 + i, b); P(X + i, 15 - i, b); } if (Math.abs(i) === 3) for (const d of [-1, 1]) { P(X + i, 15 + d, b); P(X + d, 15 + i, b); } } for (let x = 0; x < 32; x++) { P(x, 23, b); if ((x >> 1) % 2) P(x, 25, c3); if (x % 4 < 2) P(x, 26, b); P(x, 28, b); } };
// ---------- Papá ----------
export function machePapa(sc) {
  const j = stoff(0xffffff, 'strick', { map: muster('strick', nordisch('#8c1c34', '#fff1dc', '#f0b030')), rep: .62 }), bu = strickM(0x6c1226, 1.6), h = cordM ? cordM(0xc8942e) : stoff(0xc8942e, 'denim');
  const f = figur(sc, { seed: 211, scale: 1.05, hs: 1.06, haut: 0xe2ad84, hautCss: '#e2ad84', innen: 0xc07a5c, oben: j, unten: h, paspel: bu, buend: bu, kragen: 0, knopf: 0, tasche: 0, schuh: ['haus', 0x3f5a8a, 0xf4ead8], gesicht: { iris: '#5a3a1c', braue: '#1a1210', sommer: 0 }, pelo: ['10644617308', { scale: 1.06 }], kappe: 0x1c1412 }); haarStil(f, 0x1c1412, { spitze: 0x4a342a, glanz: .7 });
  teil(f.brust, 2.1, 1.92, 1.2, j, 0, .55, 0, { r: .27, m: 7, falten: .026 }); ausschnitt(f, bu); teil(f.spine, 2.16, .3, 1.22, bu, 0, .0, 0, { r: .12, m: 5, falten: .02 }); schnurrbart(f, 0x1c1412); brille(f, 0xd8a030);
  for (const A of [f.aL, f.aR]) teil(A.el, .97, .26, 1.0, bu, 0, -.66, 0, { r: .1, m: 5, falten: .02 }); setzHut(f, partyhutG('#f2b21e', '#d8263e')); f.ges.sp.mundG = 1.1; f.breite = 3.6; return f;
}
// ---------- Mamá ----------
export function macheMama(sc) {
  const p = stoff(0xffffff, 'jersey', { map: muster('jersey', MU.punkt('#0f7a5c', '#f8f4e0', 11)), rep: .7 }), u = stoff(0x3a2a4a, 'denim'), cr = stoff(0xfff2d8, 'fleece', { fein: 2.4 });
  const f = figur(sc, { seed: 221, scale: .98, hs: 1.06, haut: 0xf6d2b6, hautCss: '#f6d2b6', innen: 0xe89a84, oben: p, unten: u, paspel: cr, buend: cr, kragen: 0, knopf: 0, tasche: 0, schuh: ['haus', 0xd84a6a, 0xfff0e0], gesicht: { iris: '#3a8a5a', braue: '#8a3c1a', wimpern: 2, lippen: '#d2384e', sommer: 8 }, pelo: ['15896152563', { scale: 1.12 }], kappe: 0xb04a1e }); haarStil(f, 0x9c3410, { spitze: 0xd8702a, glanz: .6 });
  ausschnitt(f, cr); rock(f, p, 1.5, { weit: .24, band: cr, fa: 10 }); schuerze(f, cr, (c, w) => { c.clearRect(0, 0, w, w); c.fillStyle = '#d2384e'; c.beginPath(); c.roundRect(w * .2, w * .44, w * .6, w * .38, 30); c.fill(); c.fillRect(w * .12, w * .48, w * .76, w * .07); c.fillStyle = '#fff'; c.beginPath(); c.arc(w * .38, w * .62, w * .06, 0, 7); c.fill(); c.strokeStyle = '#0f7a5c'; c.lineWidth = w * .035; c.lineCap = 'round'; for (const x of [.34, .5, .66]) { c.beginPath(); c.moveTo(w * x, w * .38); c.bezierCurveTo(w * (x - .07), w * .28, w * (x + .07), w * .2, w * x, w * .1); c.stroke(); } });
  for (const s of [-1, 1]) kugel(f.head, .085, lack(0xfff8f0, .12), s * .72 * f.hs, .36 * f.hs, .02, 1, 1, 1, 14); for (let i = 0; i < 13; i++) { const a = -.95 + i * .158; kugel(f.brust, .062, lack(0xfff8f0, .12), Math.sin(a) * .52, 1.30 - Math.cos(a) * .26, .60 - Math.abs(a) * .14, 1, 1, 1, 10); }
  for (const A of [f.aL, f.aR]) teil(A.el, .97, .24, 1.0, cr, 0, -.62, 0, { r: .1, m: 5, falten: .02 }); f.breite = 3.6; return f;
}
// ---------- Uwe ----------
const sterne = (c, w, h) => { c.fillStyle = '#7cc4e8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const x = (i * 197 + 40) % w, y = (i * 149 + 50) % h, r = 20 + i % 3 * 7; for (const [X, Y] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { c.fillStyle = i % 3 ? '#ffffff' : '#ffd94a'; c.beginPath(); for (let k = 0; k < 10; k++) { const q = k % 2 ? r * .45 : r, a = k * PI / 5 - PI / 2 + i; c.lineTo(x + X + Math.cos(a) * q, y + Y + Math.sin(a) * q); } c.fill(); } } };
export function macheUwe(sc) {
  const b = stoff(0xffffff, 'fleece', { map: muster('fleece', sterne), rep: .5 }), py = stoff(0xffffff, 'jersey', { map: muster('jersey', MU.streif('#fff6ec', '#e0526a', 6)), rep: .7 }), w = stoff(0xffffff, 'fleece', { fein: 2 });
  const f = figur(sc, { seed: 231, scale: 1.0, hs: 1.1, haut: 0xf6c4a4, hautCss: '#f6c4a4', innen: 0xe8907a, oben: b, unten: py, paspel: w, buend: w, kragen: 0, knopf: 0, tasche: 0, schuh: ['hase', 0xffffff, 0xf59ab0], gesicht: { iris: '#3a7ab8', braue: '#c8963a' }, pelo: null });
  teil(f.brust, 2.3, 1.9, 1.36, b, 0, .5, .03, { r: .34, m: 7, falten: .03 }); teil(f.spine, 2.42, 1.0, 1.52, b, 0, .22, .04, { r: .42, m: 7, falten: .03 }); for (const s of [-1, 1]) { const q = teil(f.brust, .44, 1.75, .18, w, s * .40, .56, .72, { r: .08, m: 6, falten: .02 }); q.rotation.z = -s * .2; } teil(f.brust, .56, 1.1, .1, py, 0, 1.0, .68, { r: .04, m: 4 });
  rock(f, b, 1.45, { weit: .30, fa: 7, band: b }); const gu = stoff(0xffc93a, 'fleece', { fein: 2 }); teil(f.spine, 2.5, .26, 1.62, gu, 0, .1, .04, { r: .1, m: 5, falten: .02 }); { const k = G(f.spine, .3, .1, .9); teil(k, .34, .3, .2, gu, 0, 0, 0, { r: .09 }); for (const s of [-1, 1]) { const q = haeng(f, G(k, s * .1, -.05, .04), .08, .8); teil(q, .17, .6, .1, gu, 0, -.3, 0, { r: .05 }); } }
  for (const s of [-1, 1]) { const g = G(f.head, s * .62 * f.hs, .78 * f.hs, -.12); for (let i = 0; i < 5; i++) kugel(g, .17, stoff(0xd8a040, 'fleece', { fein: 3 }), s * .05, -.24 + i * .1, -.12 * i + .1, .7, 1, 1, 10); } for (let i = 0; i < 3; i++) rohr(f.head, [[-.02 + i * .03, 1.27 * f.hs, .02], [.05 + i * .07, 1.45 * f.hs, .04], [.22 + i * .08, 1.48 * f.hs, .1]], .018, lack(0xd8a040, .6), 8, 5);
  schnurrbart(f, 0xd8a040); rohr(f.brust, [[-.34, 1.44, .5], [0, .98, .79], [.34, 1.44, .5]], .035, GOL(), 16, 6); { const g = G(f.brust, 0, .92, .82); teil(g, .3, .3, .06, GOL(), 0, 0, 0, { r: .06 }); }
  for (const A of [f.aL, f.aR]) teil(A.el, 1.02, .34, 1.05, w, 0, -.6, 0, { r: .13, m: 5, falten: .02 }); f.breite = 4; return f;
}
// ---------- Ich (11 años) ----------
export function macheIch(sc) {
  const r = stoff(0xffffff, 'strick', { map: muster('strick', (c, w, h) => { ['#f0555a', '#ffb03a', '#ffe25a', '#5ac87a', '#4aa8f0', '#a878e0'].forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * h / 6, w, h / 6 + 1); }); }), rep: .7 }), d = stoff(0x3a62a8, 'denim');
  const f = figur(sc, { seed: 241, scale: .72, hs: 1.24, haut: 0xf2c4a0, hautCss: '#f2c4a0', innen: 0xe09078, oben: r, unten: d, paspel: stoff(0xfff0d0), buend: strickM(0xa878e0, 1.5), kragen: 0, knopf: 0, tasche: 0, schuh: ['haus', 0xffc83a, 0xffffff], gesicht: { iris: '#7a4a1c', braue: '#4a2a16', wimpern: 1.3, sommer: 6 }, pelo: ['8273742858', { scale: 1.08 }], kappe: 0x5a3218 }); haarStil(f, 0x5a3218, { spitze: 0x9a6030, glanz: .8 });
  latzhose(f, d); for (const s of [-1, 1]) zopf(f, 0x5a3218, s, 0xffc83a); setzHut(f, partyhutG('#4aa8f0', '#ffe25a', 0xff6a9a), -.1, .12); f.hut.scale.setScalar(.9); f.breite = 2.8; return f;
}
// ---------- Bodo ----------
export function macheBodo(sc) {
  const f = figur(sc, { seed: 251, scale: 1.0, hs: 1.04, haut: 0xc48a60, hautCss: '#c48a60', innen: 0x9a5c40, oben: stoff(0x7a3ac0, 'denim'), unten: stoff(0x2f3648, 'denim'), paspel: stoff(0xffffff), kragen: 0, knopf: 0, tasche: 0, schuh: ['schuh', 0xe08a2a], gesicht: { iris: '#3a2414', braue: '#17100c' }, pelo: ['11268431947', { scale: 1.02 }], kappe: 0x17100c });
  puffer(f, 0x7a3ac0, { c2: 0x4a1f80, pas: 0xffc83a, zip: 0xffc83a }); schal(f, 0xffc83a, 0xffffff, .8); f.mz = wollmuetze(f, 0xa8d82a, { c2: 0x7aa818, pc: 0xffffff, pc2: 0xe8ffc0 }); stiefel(f, 0xd8862a, 0xfff2dc); return f;
}
// ---------- vecinos ----------
const HF_ = [0xe8503a, 0x3a9ad8, 0xf0b52e, 0x4ab06a, 0xb05ac8, 0x1fa9a4, 0xe87a9a, 0x8a5cd8], HU = [['#ff4a6a', '#ffffff'], ['#3ab0f0', '#ffe25a'], ['#58c84a', '#ffffff'], ['#b060f0', '#ffd23a']];
export function macheBuerger(sc, i) { const f = macheNachbar(sc, i * 3 + 2, { kurz: false, shorts: null }); puffer(f, HF_[(i * 3 + 1) % 8], { c2: HF_[(i * 5 + 4) % 8], pas: 0xffffff }); schal(f, HF_[(i * 3 + 6) % 8], 0xfff0c8, .8); if (i % 3 === 0) wollmuetze(f, HF_[(i + 2) % 8]); else if (i % 3 === 1) setzHut(f, partyhutG(...HU[i % 4]), .1 - (i % 2) * .2, -.1 + (i % 2) * .2); stiefel(f, 0x6a4a34, HF_[(i * 3 + 6) % 8]); return f; }
// todo visible otra vez antes de cada plano
export const ganz = c => { if (c.hut) c.hut.visible = true; if (c.mz) c.mz.visible = true; };
