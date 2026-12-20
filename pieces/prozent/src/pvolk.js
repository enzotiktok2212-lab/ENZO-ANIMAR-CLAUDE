// PROZENT — reparto. Academia de los poderes de la ciudad (uniforme verde bosque con ribete dorado y escudo del roble).
// Yo (16): pelo castaño despeinado (3D), cara de sueño, americana verde abierta sobre sudadera gris con capucha, corbata floja, zapatillas blancas.
// Falk (17, hijo del director): pelo platino peinado hacia atrás, chaqueta de campeón burdeos y negra con llama bordada, cadena, botas negras.
// Direktor (el más fuerte de la ciudad): alto, pelo gris peinado de raya, barba corta, abrigo largo verde negro con charreteras y botones dorados.
// Schwester (6): coletas pelirrojas, chubasquero amarillo, leotardos de rayas, zapatos rosas con luz.
// Riese (2,10 m): rapado, camiseta de tirantes blanca del equipo, muñequeras; Eismädchen: melena blanca-azul, capa celeste con escarcha.
// Alumnos: uniforme verde (chicos pantalón, chicas falda de cuadros), pelos, pieles, gafas y mochilas distintas.
import { THREE, mat, box, cyl, sphere, canvasTex } from './engine.js';
import { mk, hairS, glasses, mustache, headphones, cap } from './props.js';

const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const M = (t, r = .85) => mat(0xffffff, { map: t, roughness: r });
export const GREEN = 0x1f4a32, GREEN2 = 0x153424, GOLD = 0xe8b830, BURG = 0x7a1424;
const gold = () => mat(GOLD, { metalness: .85, roughness: .25, emissive: 0x3a2800, emissiveIntensity: .25 });
const tweedT = (a, b) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = Math.random() < .5 ? b : 'rgba(255,255,255,.05)'; c.fillRect(Math.random() * w, Math.random() * h, 2, 1); } }, true);
const plaidT = (a, b, l) => canvasTex(64, 64, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 6, h); c.fillRect(0, i * 16, w, 6); } c.fillStyle = l; for (let i = 0; i < 4; i++) { c.fillRect(i * 16 + 10, 0, 1, h); c.fillRect(0, i * 16 + 10, w, 1); } }, true);
// escudo de la academia: roble dorado sobre verde
export const crestT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(14, 10); c.lineTo(114, 10); c.lineTo(114, 64); c.quadraticCurveTo(114, 108, 64, 122); c.quadraticCurveTo(14, 108, 14, 64); c.closePath(); c.fill(); c.fillStyle = '#1f4a32'; c.beginPath(); c.moveTo(24, 20); c.lineTo(104, 20); c.lineTo(104, 64); c.quadraticCurveTo(104, 100, 64, 112); c.quadraticCurveTo(24, 100, 24, 64); c.closePath(); c.fill();
  c.fillStyle = '#e8b830'; c.fillRect(60, 60, 8, 34); for (const [x, y, r] of [[64, 50, 20], [46, 58, 14], [82, 58, 14], [54, 40, 12], [74, 40, 12]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
const crest = (sp, x, y, z, s = .5) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshStandardMaterial({ map: crestT, transparent: true, roughness: .5 })); p.position.set(x, y, z); sp.add(p); return p; };

// americana de la academia: cuerpo, solapas con ribete dorado, botones, escudo en el pecho, bolsillos; open = abierta (se ve la sudadera)
export const blazer = (col = GREEN, inner = 0xf4f4f4, tie = BURG, o = {}) => sp => { const j = mat(0xffffff, { map: tweedT(hex(col), 'rgba(0,0,0,.18)'), roughness: .8 }), tr = gold();
  if (o.open) { for (const s of [-1, 1]) box(.74, 2.04, 1.14, j, .1, sp, s * .67, 1.0, -.01); box(2.08, 2.04, .5, j, .1, sp, 0, 1.0, -.33); box(.66, 2.0, .1, mat(inner, { roughness: .9 }), .04, sp, 0, 1.0, .5); }
  else { box(2.08, 2.06, 1.12, j, .12, sp, 0, 1.0, -.02); box(.62, 1.0, .06, mat(inner), .02, sp, 0, 1.55, .55); if (tie) { box(.22, .86, .05, mat(tie, { roughness: .6 }), .02, sp, 0, 1.45, .58); box(.3, .2, .06, mat(tie), .02, sp, 0, 1.92, .58); } for (let i = 0; i < 2; i++) sphere(.08, tr, sp, .26, .55 + i * .38, .58, 8, 6); }
  for (const s of [-1, 1]) { const l = box(.3, 1.25, .07, j, .02, sp, s * .42, 1.45, .58); l.rotation.z = s * .36; const e = box(.05, 1.25, .08, tr, .01, sp, s * .55, 1.45, .6); e.rotation.z = s * .36; box(.55, .05, .3, tr, .01, sp, s * .55, .55, .56); }
  crest(sp, -.55, 1.62, .6, .42); box(2.1, .06, 1.14, tr, .01, sp, 0, .02, -.02); };
// sudadera bajo la americana: capucha caída por detrás
const hood = col => sp => { const hd = box(1.5, .5, .55, mat(col, { roughness: .95 }), .2, sp, 0, 2.05, -.6); hd.rotation.x = .35; for (const s of [-1, 1]) cyl(.04, .04, .6, mat(0xffffff), 6, sp, s * .18, 1.62, .6); };
// chaqueta de campeón: burdeos con mangas negras (shirt2), llama bordada, ribete dorado, cuello alto
const champJacket = sp => { const j = mat(BURG, { roughness: .55 }); box(2.1, 2.06, 1.14, j, .12, sp, 0, 1.0, -.02); box(1.7, .35, 1.2, mat(0x1a1a1e, { roughness: .5 }), .12, sp, 0, 2.02, -.02); box(.06, 1.9, .05, gold(), .01, sp, 0, 1.0, .58);
  const fl = canvasTex(64, 64, (c, w, h) => { c.clearRect(0, 0, w, h); const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#ffd23f'); g.addColorStop(.6, '#ff6a1a'); g.addColorStop(1, '#ff2a1a'); c.fillStyle = g; c.beginPath(); c.moveTo(32, 4); c.quadraticCurveTo(52, 26, 44, 44); c.quadraticCurveTo(54, 36, 50, 24); c.quadraticCurveTo(62, 46, 46, 60); c.lineTo(18, 60); c.quadraticCurveTo(2, 46, 14, 24); c.quadraticCurveTo(12, 38, 22, 42); c.quadraticCurveTo(14, 22, 32, 4); c.fill(); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(.75, .75), new THREE.MeshStandardMaterial({ map: fl, transparent: true, emissive: 0xff4a1a, emissiveIntensity: .25 })); p.position.set(-.55, 1.45, .6); sp.add(p);
  const c2 = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 8, 26, Math.PI), gold()); c2.rotation.z = Math.PI; c2.position.set(0, 1.9, .6); sp.add(c2); };
// abrigo largo del director: verde casi negro, charreteras doradas, doble fila de botones, faldón hasta las rodillas
const directorCoat = sp => { const j = mat(0xffffff, { map: tweedT('#14241a', 'rgba(255,255,255,.05)'), roughness: .7 }), tr = gold(); box(2.2, 2.1, 1.18, j, .12, sp, 0, 1.0, -.02); const sk = box(2.3, 1.6, 1.24, j, .12, sp, 0, -.75, -.02); sk.userData.coat = 1;
  for (const s of [-1, 1]) { box(.75, .14, .9, tr, .05, sp, s * .72, 2.06, 0); for (let i = 0; i < 4; i++) sphere(.09, tr, sp, s * .34, .3 + i * .42, .62, 8, 6); for (let i = 0; i < 5; i++) box(.06, .2, .06, tr, .01, sp, s * (.5 + i * .08), 1.96, .38); }
  box(.66, .7, .06, mat(0xf4f0e8), .02, sp, 0, 1.7, .6); box(.2, .6, .05, mat(0x14241a), .01, sp, 0, 1.6, .62); crest(sp, .58, 1.5, .63, .38); box(2.24, .1, 1.2, tr, .01, sp, 0, -1.5, -.02); };
const raincoat = col => sp => { const j = new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .8 }); box(2.08, 2.1, 1.14, j, .16, sp, 0, .98, -.02); for (let i = 0; i < 3; i++) box(.3, .1, .06, mat(0xffffff), .02, sp, .12, .4 + i * .5, .6); const hd = box(1.6, .5, .6, j, .2, sp, 0, 2.0, -.6); hd.rotation.x = .3; box(2.1, .3, 1.16, j, .1, sp, 0, -.1, -.02); };
const tankTop = col => sp => { box(1.7, 2.0, 1.06, mat(col, { roughness: .8 }), .12, sp, 0, 1.0, -.02); const t = canvasTex(64, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1f4a32'; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillText('99', 32, 46); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.MeshStandardMaterial({ map: t, transparent: true })); p.position.set(0, 1.2, .55); sp.add(p); };
const iceCape = sp => { const m = new THREE.MeshPhysicalMaterial({ color: 0x9ad8ff, roughness: .2, clearcoat: 1, transmission: .1 }); box(2.08, 2.06, 1.12, mat(0xe8f6ff, { roughness: .5 }), .12, sp, 0, 1.0, -.02); const c = box(2.4, 2.8, .2, m, .1, sp, 0, .3, -.7); c.rotation.x = .08;
  for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.OctahedronGeometry(.18), mat(0xffffff, { emissive: 0x8ad8ff, emissiveIntensity: .6 })); k.position.set(-.8 + i * .32, 2.0, .5); sp.add(k); } };
const bag = (col) => o => { const b = box(1.3, 1.5, .5, mat(col, { roughness: .8 }), .2, o.spine, 0, 1.0, -.85); box(1.1, .6, .1, mat(col * 0 + 0x2a2a2a, { roughness: .6 }), .05, o.spine, 0, .7, -1.12); o.props.bag = b; };
const pigtails = (col, bow) => o => { for (const s of [-1, 1]) { const p = sphere(.32, mat(col, { roughness: .6 }), o.head, s * .86, .7, -.2, 10, 8); p.scale.set(1, 1.6, 1); sphere(.16, mat(bow), o.head, s * .74, .98, -.2, 8, 6); } };
const beard = col => o => { const b = box(1.3, .5, .5, mat(col, { roughness: .9 }), .2, o.head, 0, -.05, .48); b.scale.set(1, 1, .6); box(.7, .16, .1, mat(col, { roughness: .9 }), .05, o.head, 0, .32, .66); };
const wristbands = col => o => { for (const a of [o.aL, o.aR]) { if (!a?.hand) continue; const w = cyl(.3, .3, .3, mat(col, { roughness: .9 }), 12, a.hand, 0, .3, 0); w.userData.band = 1; } };
const shoeLights = o => { for (const l of [o.lL, o.lR]) { if (!l?.kn) continue; box(.95, .1, 1.2, mat(0xff6ad8, { emissive: 0xff4ad8, emissiveIntensity: 1.2 }), .02, l.kn, 0, -.98, .05); } };

export const HAIRP = { ich: ['12254154663', { tint: 0x9a6a44, y: 0 }], falk: ['12342594369', { tint: 0xfff4d0, y: 0 }], dir: ['3780589016', { tint: 0x9a9aa0, y: 0 }], schw: ['12340233084', { tint: 0xff9a5a, y: -.1 }], eis: ['14855174896', { tint: 0xd8f0ff, y: 0 }] };
export const HAIRIDS = ['12254154663', '12342594369', '3780589016', '12340233084', '14855174896', '12401269941', '4829021752', '5435023554', '4599157519', '8273742858', '12342594369', '10644617308', '11268431947', '16878193624', '8169113830', '2283903158', '15896152563', '115860934341949', '6580281577'];

export function makeIch(scene) { return mk(scene, S({ seed: 7001, scale: .9, skin: 0xf2c8a8, shirt: 0x8a8e96, shirt2: GREEN, cuffs: GREEN2, pants: 0x2a2e36, shoes: 0xf4f4f4, sole: 0xd8d8d8, hair: 0x9a6a44, hairBuild: () => {},
  torsoDetail: s => { blazer(GREEN, 0x8a8e96, null, { open: true })(s); hood(0x8a8e96)(s); const t = box(.2, .7, .05, mat(BURG), .02, s, .1, 1.3, .62); t.rotation.z = .25; }, face: { iris: '#5a8a4a', browColor: '#6a4a2a', blush: .35 } }), [bag(0x3a4a5a)]); }
export function makeFalk(scene) { return mk(scene, S({ seed: 7002, scale: .98, skin: 0xf6d6c0, shirt: BURG, shirt2: 0x1a1a1e, cuffs: GOLD, pants: 0x1a1a1e, shoes: 0x0e0e10, sole: 0x2a2a2a, hair: 0xfff0c8, hairBuild: () => {},
  torsoDetail: champJacket, face: { iris: '#4a8ad8', browColor: '#d8c8a0', blush: .2 } }), []); }
export function makeDirektor(scene) { return mk(scene, S({ seed: 7003, scale: 1.24, skin: 0xe8b894, shirt: 0x14241a, shirt2: 0x14241a, cuffs: GOLD, pants: 0x101a14, shoes: 0x0a0a0a, sole: 0x0a0a0a, gloves: 0x1a1a1a, hair: 0x9a9aa0, hairBuild: () => {},
  torsoDetail: directorCoat, face: { iris: '#6a8a9a', browColor: '#7a7a80', blush: .25, brows: .6 } }), [beard(0x8a8a90)]); }
export function makeSchwester(scene) { return mk(scene, S({ seed: 7004, scale: .58, skin: 0xfadcc8, shirt: 0xffd23f, shirt2: 0xffd23f, cuffs: 0xffc020, pants: 0xff8ab8, shoes: 0xff6aa0, sole: 0xffffff, hair: 0xff9a5a, hairBuild: () => {},
  torsoDetail: raincoat(0xffd23f), face: { iris: '#4a8a4a', browColor: '#d8743a', blush: 1.1, freckles: 1 } }), [pigtails(0xe8783a, 0x2ad8a0), shoeLights]); }
export function makeRiese(scene) { return mk(scene, S({ seed: 7005, scale: 1.42, skin: 0xc68b5e, shirt: 0xf4f4f4, shirt2: 0xc68b5e, cuffs: 0xc68b5e, pants: 0x2a3a2a, shoes: 0x1a1a1a, sleeveShort: true, hair: 0x1a120c, hairBuild: hairS(0x1a120c, 'bald'),
  torsoDetail: tankTop(0xf4f4f4), face: { iris: '#2a1a0c', browColor: '#1a120c', blush: .2, brows: .7 } }), [wristbands(GREEN)]); }
export function makeEis(scene) { return mk(scene, S({ seed: 7006, scale: .86, skin: 0xf8e4dc, shirt: 0xe8f6ff, shirt2: 0xbfe6ff, cuffs: 0x8ad8ff, pants: 0x2a4a6a, shoes: 0xe8f6ff, skirt: 0x8ad8ff, hair: 0xd8f0ff, hairBuild: () => {},
  torsoDetail: iceCape, face: { iris: '#4ac8ff', browColor: '#b8d8f0', blush: .4, lips: '#a8c0e0' } }), []); }
export function makeLehrer(scene) { return mk(scene, S({ seed: 7007, scale: 1.04, skin: 0xd8a07a, shirt: 0xf4f4f4, shirt2: 0x2a6ad8, cuffs: 0x2a6ad8, pants: 0x2a2a3a, shoes: 0x1a1a1a, hair: 0x3a2a1a, hairBuild: hairS(0x3a2a1a, 'bald'),
  torsoDetail: s => { box(2.08, 2.06, 1.12, mat(0x2a6ad8, { roughness: .8 }), .12, s, 0, 1.0, -.02); box(.06, 1.9, .05, mat(0xffffff), .01, s, -.4, 1.0, .58); box(.06, 1.9, .05, mat(0xffffff), .01, s, .4, 1.0, .58); const w = cyl(.14, .14, .05, mat(0xd8d8d8, { metalness: .8 }), 12, s, 0, 1.3, .62); w.rotation.x = Math.PI / 2; }, face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .4 } }), [o => mustache(o.head, 0x3a2a1a)]); }
export function makeKoechin(scene) { return mk(scene, S({ seed: 7008, scale: 1.0, skin: 0xf0c4a4, shirt: 0xfafafa, shirt2: 0xfafafa, cuffs: 0xfafafa, pants: 0x3a3a4a, shoes: 0xfafafa, hair: 0x5a3a2a, hairBuild: hairS(0x5a3a2a, 'plain'),
  torsoDetail: s => { box(2.08, 2.06, 1.12, mat(0xfafafa), .12, s, 0, 1.0, -.02); box(1.7, 1.6, .06, mat(0x2a8a5a), .02, s, 0, .7, .56); }, face: { iris: '#3a5a3a', browColor: '#4a2a1a', blush: .7, lips: '#c06a6a' } }), [o => { const h = box(1.5, .5, 1.4, mat(0xffffff), .2, o.head, 0, 1.15, 0); }]); }
// alumnos: chicos con pantalón, chicas con falda de cuadros; pelo 3D variado (ponPelo en main.js), gafas, mochilas, cascos de música
const SK = [0xf6d0b4, 0xe8b48c, 0xc68b5e, 0x8a5a3a, 0xf8dcc8, 0xd8a07a, 0x6a4028];
const HC = [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a, 0xd8d8d8];
const STY = ['spiky', 'plain', 'fringe', 'swoop', 'long', 'curly', 'bun', 'pony'];
export function makeSchueler(scene, i) { const r = k => (i * 7 + k * 13 + Math.floor(i / 3) * 5) % 97; const skin = SK[r(1) % SK.length], hair = HC[r(2) % HC.length], girl = i % 2 === 1;
  const tie = [BURG, GOLD, 0x2a3a6a][i % 3], vest = i % 5 === 3;
  const o = mk(scene, S({ seed: 7100 + i, scale: .84 + (i % 5) * .035, skin, shirt: vest ? 0xf4f4f4 : GREEN, shirt2: vest ? 0xf4f4f4 : GREEN, cuffs: vest ? 0xf4f4f4 : GREEN2, pants: girl ? 0x2a2e36 : [0x2a2e36, 0x3a3e46, 0x24282e][i % 3], skirt: girl ? 0x1f3a2a : undefined,
    shoes: [0x1a1a1a, 0xf4f4f4, 0x5a3a22, 0x1a1a1a][i % 4], sole: 0xd8d8d8, hair, hairBuild: i % 3 !== 2 ? () => {} : hairS(hair, STY[i % STY.length]), sleeveShort: vest,
    torsoDetail: vest ? s => { box(2.0, 1.7, 1.1, mat(0xffffff, { map: plaidT('#1f4a32', '#e8b830', '#ffffff'), roughness: .9 }), .1, s, 0, .85, 0); box(.22, .86, .05, mat(tie), .02, s, 0, 1.6, .58); } : blazer(GREEN, 0xf4f4f4, tie),
    face: { iris: ['#3a2410', '#3a6a8a', '#4a7a4a', '#5a3a1a'][i % 4], browColor: hex(hair), blush: .5, freckles: i % 6 === 0 ? 1 : 0 } }),
    [[], [o => glasses(o.head)], [bag([0x2a6ad8, 0xd8202a, 0xffd23f, 0x2a2a2a][i % 4])], [], [o => headphones(o.head, [0xffffff, 0x2a2a2a][i % 2])], [o => cap(o.head, GREEN, GOLD)], [], [bag(0x8a5aff)]][i % 8]);
  return o; }
// yo con 5 años (recuerdo): camiseta de rayas verde, peto vaquero, el mismo pelo castaño
export function makeIchKlein(scene) { return mk(scene, S({ seed: 7009, scale: .56, skin: 0xf6d0b4, shirt: 0x3ab86a, shirt2: 0x3ab86a, cuffs: 0x2a9a5a, pants: 0x3a5a9a, shoes: 0xd8202a, sole: 0xffffff, sleeveShort: true, hair: 0x9a6a44, hairBuild: () => {},
  torsoDetail: s => { box(2.04, 2.02, 1.1, mat(0xffffff, { map: canvasTex(32, 32, (c, w, h) => { c.fillStyle = '#3ab86a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) c.fillRect(0, i * 8, w, 3); }, true), roughness: .9 }), .12, s, 0, 1.0, -.02); box(1.5, 1.2, 1.16, mat(0x3a5a9a), .1, s, 0, .5, 0); for (const k of [-1, 1]) box(.2, 1.4, .1, mat(0x3a5a9a), .02, s, k * .5, 1.5, .58); }, face: { iris: '#5a8a4a', browColor: '#6a4a2a', blush: 1 } }), []); }
