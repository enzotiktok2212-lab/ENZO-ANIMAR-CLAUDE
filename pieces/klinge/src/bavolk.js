// BALLON — reparto.
// Paul (yo, 12): pelo castaño despeinado, sudadera azul con capucha y rayas blancas, vaqueros, zapatillas rojas. Globo ROJO.
// Ronja Falk (12): pelo naranja con dos trenzas y lazos verdes, chaqueta vaquera clara sobre camiseta verde, pecas. Globo AMARILLO.
// Mama (de Paul): melena castaña, jersey frambuesa. Papa: gafas, barba, camisa de cuadros.
// Frau Falk (madre de Ronja): media melena rubia, gabardina beige. Opa: calvo con pelo blanco a los lados, gafas, chaleco de punto.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
const PI2 = Math.PI / 2;
const plaid = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < 4; i++) { c.globalAlpha = .55; c.fillRect(i * 16, 0, 6, h); c.fillRect(0, i * 16, w, 6); } c.globalAlpha = 1; }, true);
const knit = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 2; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 6); c.lineTo(x + 8, y); c.stroke(); } }, true);
const hoodie = sp => { const b = mat(0x2a5ad8, { roughness: .85 }); box(2.1, 2.06, 1.14, b, .16, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.12, 2.0, 1.16, mat(0xffffff, { roughness: .8 }), .02, sp, s * .98, 1.0, 0);
  box(1.3, .6, .1, mat(0x2450c0, { roughness: .9 }), .05, sp, 0, .5, .6); const hood = box(1.6, .7, .7, b, .3, sp, 0, 1.95, -.5); for (const s of [-1, 1]) cyl(.04, .04, .7, mat(0xffffff), 4, sp, s * .3, 1.55, .6); };
const denimGreen = sp => { const d = mat(0x8ab0d8, { roughness: .8 }); box(2.1, 2.06, 1.14, mat(0x3ab86a, { roughness: .8 }), .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) { box(.82, 1.95, .1, d, .05, sp, s * .6, 1.0, .58); box(.5, .35, .08, d, .04, sp, s * .6, 1.4, .64); } box(2.12, .3, 1.16, d, .1, sp, 0, 1.92, 0); };
const sweater = col => sp => { box(2.1, 2.06, 1.14, M(knit(col, 'rgba(255,255,255,.18)'), 1), .16, sp, 0, 1.0, 0); box(2.14, .3, 1.18, mat(col, { roughness: 1 }), .1, sp, 0, 1.95, 0); };
const flannel = sp => { box(2.08, 2.04, 1.12, M(plaid('#c8322a', '#5a1a14')), .12, sp, 0, 1.0, -.02); };
const trench = sp => { const t = mat(0xd8c49a, { roughness: .8 }); box(2.12, 2.06, 1.16, t, .14, sp, 0, 1.0, -.02); for (const s of [-1, 1]) box(.9, 1.9, .12, t, .05, sp, s * .5, 1.0, .58); box(2.16, .25, 1.2, mat(0x8a6a3a), .05, sp, 0, .55, 0); for (const y of [1.4, 1.0]) for (const s of [-1, 1]) sphere(.08, mat(0x3a2a1a), sp, s * .3, y, .66, 6, 4); };
const vest = sp => { box(2.08, 2.04, 1.1, mat(0xf4f0e4, { roughness: .8 }), .12, sp, 0, 1.0, -.02); const v = M(knit('#6a8a4a', 'rgba(255,255,255,.15)'), 1); for (const s of [-1, 1]) box(.8, 1.9, .14, v, .06, sp, s * .62, 1.0, .58); box(2.12, 1.9, .5, v, .1, sp, 0, 1.0, -.35); };
const braids = (col, bow) => o => { const m = mat(col, { roughness: .6 }); for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const b = sphere(.2 - k * .015, m, o.head, s * .82, .55 - k * .33, -.25, 8, 6); b.scale.y = 1.25; } sphere(.15, mat(bow), o.head, s * .82, .62, -.2, 8, 6); } };
const bobHair = col => o => { const m = mat(col, { roughness: .55 }); box(1.55, 1.0, 1.45, m, .35, o.head, 0, .78, -.12); for (const s of [-1, 1]) box(.32, .9, 1.2, m, .14, o.head, s * .72, .4, -.06); };
const opaHair = o => { const m = mat(0xf2f2f4, { roughness: .8 }); for (const s of [-1, 1]) box(.24, .5, .9, m, .12, o.head, s * .7, .75, -.15); box(1.3, .4, .3, m, .14, o.head, 0, .75, -.62); };

export function makePaul(scene) { return mk(scene, S({ seed: 5101, scale: .9, skin: 0xf0c4a0, shirt: 0x2a5ad8, shirt2: 0x2a5ad8, cuffs: 0xffffff, pants: 0x3a5a8a, shoes: 0xd8202a, sole: 0xffffff, hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'spiky'),
  torsoDetail: hoodie, face: { iris: '#5a3a1a', browColor: '#4a2a12', blush: .45 } })); }
export function makeRonja(scene) { return mk(scene, S({ seed: 5102, scale: .86, skin: 0xf8d8c0, shirt: 0x3ab86a, shirt2: 0x8ab0d8, cuffs: 0x8ab0d8, pants: 0x2a2e48, shoes: 0xffffff, sole: 0x3ab86a, hair: 0xe0662a, hairBuild: hairS(0xe0662a, 'fringe'),
  torsoDetail: denimGreen, face: { iris: '#3a8a5a', browColor: '#c0501a', blush: .65, freckles: 1 } }), [braids(0xe0662a, 0x3ab86a)]); }
export function makeMamaP(scene) { return mk(scene, S({ seed: 5103, scale: 1.0, skin: 0xf0c0a0, shirt: 0xc8325a, shirt2: 0xc8325a, cuffs: 0xa82a4a, pants: 0x2a3a6a, shoes: 0x3a2a2a, hair: 0x6a3a1e, hairBuild: hairS(0x6a3a1e, 'long'),
  skirt: 0x2a3a6a, torsoDetail: sweater('#c8325a'), face: { iris: '#4a7a4a', browColor: '#5a321a', blush: .5, lips: '#c8505a' } })); }
export function makePapaP(scene) { return mk(scene, S({ seed: 5104, scale: 1.05, skin: 0xe8b48c, shirt: 0xc8322a, shirt2: 0xc8322a, cuffs: 0x5a1a14, pants: 0x3a3e48, shoes: 0x2a1a10, hair: 0x2a1a10, hairBuild: hairS(0x2a1a10, 'plain'),
  torsoDetail: flannel, face: { iris: '#5a3a1a', browColor: '#2a1a10', blush: .35 } }), [o => glasses(o.head), o => { const m = mat(0x2a1a10, { roughness: .9 }); box(1.24, .5, .3, m, .14, o.head, 0, .18, .6); mustache(o.head, 0x2a1a10); }]); }
export function makeFrauFalk(scene) { return mk(scene, S({ seed: 5105, scale: 1.0, skin: 0xf8d0b8, shirt: 0xd8c49a, shirt2: 0xd8c49a, cuffs: 0xc8b48a, pants: 0x3a3a4a, shoes: 0x5a2a1a, hair: 0xf0d070, hairBuild: hairS(0xf0d070, 'plain'),
  torsoDetail: trench, face: { iris: '#3a6a8a', browColor: '#c8a050', blush: .4, lips: '#d8606a' } }), [bobHair(0xf0d070)]); }
export function makeOpa(scene) { return mk(scene, S({ seed: 5106, scale: .95, skin: 0xf0c8b0, shirt: 0xf4f0e4, shirt2: 0xf4f0e4, cuffs: 0xf4f0e4, pants: 0x5a5a62, shoes: 0x3a2a1a, hair: 0xf2f2f4, hairBuild: hairS(0xf2f2f4, 'bald'),
  torsoDetail: vest, face: { iris: '#5a6a7a', browColor: '#e8e8e8', blush: .5 } }), [opaHair, o => glasses(o.head)]); }
export function makeBaby(scene) { return mk(scene, S({ seed: 5107, scale: .5, skin: 0xf8d8c4, shirt: 0xf8c8d8, shirt2: 0xf8c8d8, cuffs: 0xffffff, pants: 0xf8c8d8, shoes: 0xffffff, hair: 0xd8a060, hairBuild: hairS(0xd8a060, 'bald'),
  face: { iris: '#3a6a8a', browColor: '#d8a060', blush: .8 } })); }
