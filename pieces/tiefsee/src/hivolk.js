// HIRTE — reparto humano.
// Mats (yo): la mascota del canal (sudadera lima, gorra azul noche) — makeIch de lvolk.js.
// Jonas (mejor amigo): pelo rubio despeinado, cazadora vaquera sobre camiseta naranja, bufanda roja.
// Mama: melena castaña con flequillo, jersey de punto color frambuesa, falda azul.
// Papa: gafas, barba corta oscura, camisa de cuadros verde, chaleco acolchado.
// Herr Krämer (Metzger): calvo con bigote, delantal blanco con rayas azules manchado, gorro de papel.
// Der alte Junge: el último que saltó al pozo negro: muy flaco y pálido, pelo blanco largo, ropa de paja y arpillera.
// Emma (vecina, 11): coletas pelirrojas con lazos amarillos, vestido azul claro.
import { THREE, mat, box, cyl, sphere, canvasTex, RNG } from './engine.js';
import { mk, hairS, glasses, mustache } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const plaid = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < 4; i++) { c.globalAlpha = .55; c.fillRect(i * 16, 0, 6, h); c.fillRect(0, i * 16, w, 6); } c.globalAlpha = 1; }, true);
const knit = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 2; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 6); c.lineTo(x + 8, y); c.stroke(); } }, true);
const burlap = () => canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#b8a070'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(90,70,40,.5)'; for (let i = 0; i < w; i += 3) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } }, true);

const denimJacket = sp => { const d = mat(0x4a6aa8, { roughness: .8 }); box(2.1, 2.06, 1.14, mat(0xf08a2a, { roughness: .8 }), .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) { box(.82, 1.95, .1, d, .05, sp, s * .6, 1.0, .58); box(.5, .35, .08, d, .04, sp, s * .6, 1.4, .64); }
  const sc = mat(0xd82a2a, { roughness: .9 }); const r = new THREE.Mesh(new THREE.TorusGeometry(.75, .22, 8, 16), sc); r.rotation.x = PI2; r.position.y = 1.95; sp.add(r); box(.4, 1.0, .2, sc, .1, sp, .35, 1.3, .62); };
const PI2 = Math.PI / 2;
const sweater = col => sp => { box(2.1, 2.06, 1.14, M(knit(col, 'rgba(255,255,255,.18)'), 1), .16, sp, 0, 1.0, 0); box(2.14, .3, 1.18, mat(col, { roughness: 1 }), .1, sp, 0, 1.95, 0); };
const flannel = sp => { box(2.08, 2.04, 1.12, M(plaid('#2a7a4a', '#1a3a2a')), .12, sp, 0, 1.0, -.02); const v = mat(0x2a3a5a, { roughness: .55 }); for (const s of [-1, 1]) box(.8, 1.9, .14, v, .06, sp, s * .62, 1.0, .58); box(2.12, .4, 1.16, v, .1, sp, 0, .25, 0); };
const butcher = sp => { box(2.08, 2.04, 1.1, mat(0xf4f4f4, { roughness: .8 }), .12, sp, 0, 1.0, -.02); const ap = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a5ad8'; for (let x = 0; x < w; x += 12) c.fillRect(x, 0, 4, h); c.fillStyle = 'rgba(160,30,30,.55)'; c.beginPath(); c.arc(20, 40, 8, 0, 7); c.arc(44, 22, 5, 0, 7); c.fill(); }, true); box(1.7, 1.9, .1, M(ap, .8), .04, sp, 0, .9, .58); };
const strawClothes = sp => { box(1.86, 2.0, 1.0, M(burlap(), 1), .12, sp, 0, 1.0, 0); const st = mat(0xd8b04a, { roughness: 1 }); for (let k = 0; k < 10; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.07, .6, 4), st); t.position.set(-.8 + k * .18, .0, .52); t.rotation.x = Math.PI; sp.add(t); } };
const dress = sp => { box(2.04, 2.04, 1.1, mat(0x8ac8f0, { roughness: .8 }), .14, sp, 0, 1.0, -.02); box(2.08, .3, 1.14, mat(0xffffff), .1, sp, 0, 1.92, 0); };
const paperHat = o => { const m = mat(0xffffff, { roughness: .9 }); box(1.4, .6, 1.3, m, .05, o.head, 0, 1.45, 0); };
const pigtails = col => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { const p = sphere(.36, m, o.head, s * .92, .62, -.2, 10, 8); p.scale.y = 1.6; sphere(.16, mat(0xffd23f), o.head, s * .86, 1.04, -.2, 8, 6); } };
const longWhite = o => { const m = mat(0xf2f2f4, { roughness: .7 }); box(1.5, 1.6, .5, m, .2, o.head, 0, .5, -.55); for (const s of [-1, 1]) box(.3, 1.5, 1.0, m, .12, o.head, s * .72, .4, -.1); };
const beard = col => o => { const m = mat(col, { roughness: .9 }); box(1.24, .5, .3, m, .14, o.head, 0, .18, .6); mustache(o.head, col); };

export function makeJonas(scene) { return mk(scene, S({ seed: 4101, scale: .88, skin: 0xf4c8a8, shirt: 0x4a6aa8, shirt2: 0x4a6aa8, cuffs: 0x3a5a98, pants: 0x2a2e3a, shoes: 0xf4f4f4, sole: 0xd82a2a, hair: 0xf2d060, hairBuild: hairS(0xf2d060, 'spiky'),
  torsoDetail: denimJacket, face: { iris: '#3a6aa8', browColor: '#c8a040', blush: .45, freckles: 1 } })); }
export function makeMama(scene) { return mk(scene, S({ seed: 4102, scale: 1.0, skin: 0xf0c0a0, shirt: 0xc8325a, shirt2: 0xc8325a, cuffs: 0xa82a4a, pants: 0x2a3a6a, shoes: 0x3a2a2a, hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'long'),
  skirt: 0x2a3a6a, torsoDetail: sweater('#c8325a'), face: { iris: '#4a7a4a', browColor: '#5a321a', blush: .5, lips: '#c8505a' } })); }
export function makePapa(scene) { return mk(scene, S({ seed: 4103, scale: 1.05, skin: 0xe8b48c, shirt: 0x2a7a4a, shirt2: 0x2a7a4a, cuffs: 0x1a3a2a, pants: 0x3a3e48, shoes: 0x2a1a10, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'plain'),
  torsoDetail: flannel, face: { iris: '#5a3a1a', browColor: '#2a1a10', blush: .35 } }), [o => glasses(o.head), beard(0x2a1a10)]); }
export function makeKraemer(scene) { return mk(scene, S({ seed: 4104, scale: 1.08, skin: 0xf4c0a0, shirt: 0xf4f4f4, shirt2: 0xf4f4f4, cuffs: 0xf4f4f4, pants: 0x3a3e48, shoes: 0x1a1a1a, hair: 0x8a6a4a, hairBuild: hairS(0x8a6a4a, 'bald'),
  torsoDetail: butcher, face: { iris: '#4a5a7a', browColor: '#6a4a2a', blush: .7 } }), [o => mustache(o.head, 0x6a4a2a), paperHat]); }
export function makeAlt(scene) { const o = mk(scene, S({ seed: 4105, scale: .86, skin: 0xe8e0dc, shirt: 0xb8a070, shirt2: 0xb8a070, cuffs: 0x8a7040, pants: 0x6a5a3a, shoes: 0x3a2a1a, hair: 0xf2f2f4, hairBuild: hairS(0xf2f2f4, 'swoop'), sleeveShort: true,
  torsoDetail: strawClothes, face: { iris: '#8a9aa8', browColor: '#e8e8e8', blush: 0 } }), [longWhite]);
  o.spine.scale.x = .82; for (const a of [o.aL, o.aR]) a.sh.scale.set(.7, 1, .7); for (const l of [o.lL, o.lR]) if (l?.hp) l.hp.scale.set(.75, 1, .75); return o; }
export function makeEmma(scene) { return mk(scene, S({ seed: 4106, scale: .84, skin: 0xf8d4bc, shirt: 0x8ac8f0, shirt2: 0x8ac8f0, cuffs: 0xffffff, pants: 0x8ac8f0, shoes: 0xffd23f, hair: 0xd8602a, hairBuild: hairS(0xd8602a, 'plain'), sleeveShort: true,
  skirt: 0x8ac8f0, torsoDetail: dress, face: { iris: '#3a7a5a', browColor: '#b8501a', blush: .6, freckles: 1 } }), [pigtails(0xd8602a)]); }
