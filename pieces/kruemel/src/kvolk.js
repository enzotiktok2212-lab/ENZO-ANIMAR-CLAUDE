// KRÜMEL — reparto propio (nada de la referencia).
// Ich, «die Taube» (≈15): sudadera gris paloma con capucha de paloma (pico naranja, ojos, cresta verde tornasol), pantalón vaquero, zapatillas blancas.
// Der Postbote (Herr Brandt): camisa amarilla mostaza de manga corta con galón azul, gorra azul, cartera de cuero cruzada, pantalón azul marino, bigote.
// Sein Schwarm (Frau Wilma): abrigo rojo cereza con botones dorados, boina blanca, melena negra, bolso.
// Opa (Heinz): chaleco de punto verde botella sobre camisa blanca, pajarita, gafas, pelo blanco.
// Oma (Gerda): rebeca lila con broche, falda gris, moño blanco, gafas de leer colgando.
// Der Bürgermeister (Herr Gierig): chistera negra con cinta roja, levita negra, banda roja BÜRGERMEISTER, bigote enroscado, cadena de oro.
// Die Freundin (Lea): sudadera rosa, coleta castaña (solo en la foto del móvil y al final).
import { THREE, mat, box, cyl, sphere, textPlane, canvasTex } from './engine.js';
import { mk, glasses, mustache, FONT } from './props.js';
const hex = c => '#' + c.toString(16).padStart(6, '0');
const S = o => ({ noBelt: true, ...o, skinCss: hex(o.skin) });
const PI = Math.PI, NOHAIR = () => {};
const fin = o => { o.root.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; };
const GOLD = () => new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 1, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .25 });
const knit = (a, b) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; c.lineWidth = 3; for (let x = 0; x < w; x += 10) for (let y = 0; y < h; y += 12) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 5, y + 8); c.lineTo(x + 10, y); c.stroke(); } }, [2, 2]);
// ---------- Ich (die Taube) ----------
const taubHoodie = sp => { const j = mat(0x9aa2b0, { roughness: .85 }); box(2.1, 2.06, 1.12, j, .16, sp, 0, 1.02, -.01);
  box(1.4, .55, .1, mat(0x8a92a0, { roughness: .9 }), .08, sp, 0, .45, .57);
  // pechera tornasolada (verde-violeta) como el cuello de una paloma
  const iri = new THREE.MeshStandardMaterial({ color: 0x3a9a7a, metalness: .55, roughness: .3, emissive: 0x3a1a5a, emissiveIntensity: .25 }); box(1.5, .5, .08, iri, .1, sp, 0, 1.8, .57);
  for (const s of [-1, 1]) cyl(.04, .04, .7, mat(0xffffff), 6, sp, s * .24, 1.45, .6);
  // alitas cosidas a la espalda
  for (const s of [-1, 1]) { const w = box(.25, 1.3, .9, mat(0x7a828e, { roughness: .9 }), .2, sp, s * .7, 1.2, -.8); w.rotation.z = s * .25; for (let k = 0; k < 2; k++) box(.27, .14, .8, mat(0x2a2e38), .03, sp, s * (.72 + k * .04), .8 + k * .3, -.82); } };
export function makeIch(scene) { const o = fin(mk(scene, S({ seed: 7701, scale: .82, skin: 0xf4cfb0, shirt: 0x9aa2b0, shirt2: 0x9aa2b0, cuffs: 0x7a828e, pants: 0x3a5a9a, shoes: 0xf4f4f4, sole: 0xd8d8d8, hairBuild: NOHAIR,
  torsoDetail: taubHoodie, face: { iris: '#6a4a2a', browColor: '#3a2414', blush: .6, freckles: 1 } })));
  // capucha de paloma sobre la cabeza: pico, ojos naranjas, mechón verde
  const h = new THREE.Group(); h.position.set(0, .85, -.12); h.scale.setScalar(.92); o.head.add(h); const hm = mat(0x9aa2b0, { roughness: .85 });
  const cap = box(1.55, 1.0, 1.55, hm, .35, h, 0, .55, -.05); const brim = box(1.6, .25, .3, mat(0x8a92a0), .1, h, 0, .1, .68);
  const bk = new THREE.Mesh(new THREE.ConeGeometry(.2, .6, 8), mat(0xffa030, { roughness: .4 })); bk.rotation.x = PI / 2; bk.position.set(0, .7, .95); h.add(bk);
  for (const s of [-1, 1]) { sphere(.2, mat(0xff8a1a, { roughness: .3 }), h, s * .42, .85, .72, 10, 8); sphere(.09, mat(0x111111), h, s * .44, .87, .88, 8, 6); }
  sphere(.28, new THREE.MeshStandardMaterial({ color: 0x3a9a7a, metalness: .5, roughness: .3 }), h, 0, 1.15, -.1, 10, 8).scale.set(1, .6, 1.6);
  o.props.hood = h; return o; }
// ---------- Postbote ----------
const postShirt = sp => { const j = mat(0xf2b81a, { roughness: .8 }); box(2.1, 2.06, 1.12, j, .14, sp, 0, 1.02, -.01); box(2.12, .16, 1.14, mat(0x1a3a8a), .04, sp, 0, .25, 0);
  const l = textPlane(.8, .45, 128, 72, (c, w, h) => { c.fillStyle = '#1a3a8a'; c.font = `700 34px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('POST', w / 2, h / 2); }, .02); l.position.set(.45, 1.45, .58); sp.add(l);
  const st = box(.18, 2.6, .06, mat(0x6a3a1a, { roughness: .7 }), .02, sp, 0, 1.0, .6); st.rotation.z = .7; };
export function makePostbote(scene) { const o = fin(mk(scene, S({ seed: 7702, scale: 1.0, skin: 0xe8b48c, shirt: 0xf2b81a, shirt2: 0xf2b81a, cuffs: 0xe0a810, pants: 0x1a2a5a, shoes: 0x1a1a1a, hairBuild: NOHAIR, sleeveShort: true,
  torsoDetail: postShirt, face: { iris: '#3a2410', browColor: '#3a2414', blush: .35 } })), [o2 => mustache(o2.head, 0x3a2414)]);
  const g = new THREE.Group(); g.position.set(0, 1.12, 0); o.head.add(g); const bl = mat(0x1a3a8a, { roughness: .6 }); cyl(.82, .82, .55, bl, 20, g, 0, .28, 0); box(1.2, .1, .7, mat(0x0e1a4a), .05, g, 0, .05, .8); box(.5, .3, .05, mat(0xf2b81a), .02, g, 0, .3, .82);
  // cartera de cuero en la cadera derecha
  const bag = new THREE.Group(); bag.position.set(-1.25, .3, .1); o.spine.add(bag); box(.5, 1.3, 1.5, mat(0x7a4a1a, { roughness: .7 }), .15, bag, 0, 0, 0); box(.52, .6, 1.52, mat(0x5a3410, { roughness: .7 }), .12, bag, 0, .4, 0);
  for (let i = 0; i < 4; i++) box(.06, .7, .9, mat(0xf8f4ec), 0, bag, .12 - i * .06, .75, 0); o.props.bag = bag; return o; }
// ---------- Schwarm ----------
const mantel = sp => { const j = mat(0xc81a2a, { roughness: .6 }); box(2.14, 2.1, 1.16, j, .16, sp, 0, 1.02, 0); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) sphere(.08, GOLD(), sp, s * .25, 1.5 - i * .45, .6, 8, 6); box(.9, .3, .08, mat(0xa81020), .02, sp, 0, 1.9, .58); };
export function makeSchwarm(scene) { const o = fin(mk(scene, S({ seed: 7703, scale: .94, skin: 0xf8d8c0, shirt: 0xc81a2a, shirt2: 0xc81a2a, cuffs: 0xa81020, pants: 0x1a1a22, skirt: 0xc81a2a, shoes: 0x1a1a1a, hairBuild: NOHAIR,
  torsoDetail: mantel, face: { iris: '#2a5a3a', browColor: '#1a1010', blush: .6, lipstick: '#d8203a' } })));
  const g = new THREE.Group(); g.position.set(0, 1.25, -.05); o.head.add(g); const b = cyl(.9, .95, .3, mat(0xf8f4f0, { roughness: .95 }), 20, g, .15, 0, 0); b.rotation.z = -.2; sphere(.12, mat(0xf8f4f0), g, .2, .2, 0, 8, 6); return o; }
// ---------- Opa ----------
const opaWeste = sp => { box(2.1, 2.06, 1.12, mat(0xf8f8f4, { roughness: .8 }), .14, sp, 0, 1.02, -.01); const wm = new THREE.MeshStandardMaterial({ map: knit('#2a6a3a', '#1a4a28'), roughness: .95 });
  for (const s of [-1, 1]) box(.82, 1.7, 1.14, wm, .1, sp, s * .62, .9, 0); box(2.1, .7, 1.14, wm, .1, sp, 0, .35, 0); for (let i = 0; i < 4; i++) sphere(.07, mat(0x5a3a1a), sp, .18, 1.5 - i * .35, .6, 6, 5);
  const bt = new THREE.Group(); bt.position.set(0, 1.92, .6); sp.add(bt); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(.2, .35, 4), mat(0xd8203a)); w.rotation.z = s * PI / 2; w.position.x = s * .18; bt.add(w); } sphere(.08, mat(0xa81020), bt, 0, 0, 0, 6, 5); };
export function makeOpa(scene) { const o = fin(mk(scene, S({ seed: 7704, scale: .92, skin: 0xeec0a0, shirt: 0xf8f8f4, shirt2: 0xf8f8f4, cuffs: 0xe8e8e4, pants: 0x6a5a4a, shoes: 0x3a2414, hairBuild: NOHAIR,
  torsoDetail: opaWeste, face: { iris: '#4a6a8a', browColor: '#f0f0f0', blush: .4, wrinkles: 1 } })), [o2 => glasses(o2.head), o2 => mustache(o2.head, 0xf4f4f4)]); return o; }
// ---------- Oma ----------
const omaJacke = sp => { const wm = new THREE.MeshStandardMaterial({ map: knit('#a878c8', '#8a58a8'), roughness: .95 }); box(2.14, 2.08, 1.16, wm, .16, sp, 0, 1.02, 0); box(.5, 1.8, .06, mat(0xf4ecf8), .02, sp, 0, 1.0, .58);
  const br = cyl(.22, .22, .08, GOLD(), 12, sp, .55, 1.6, .62); br.rotation.x = PI / 2; sphere(.1, mat(0x3ab8a8, { metalness: .3, roughness: .2 }), sp, .55, 1.6, .67, 8, 6);
  const ch = new THREE.Mesh(new THREE.TorusGeometry(.45, .025, 4, 24, PI), mat(0xd8b040, { metalness: 1 })); ch.rotation.z = PI; ch.position.set(0, 1.9, .6); sp.add(ch); };
export function makeOma(scene) { const o = fin(mk(scene, S({ seed: 7705, scale: .86, skin: 0xf4cfb6, shirt: 0xa878c8, shirt2: 0xa878c8, cuffs: 0x8a58a8, pants: 0x6a6a72, skirt: 0x6a6a72, shoes: 0x5a2a3a, hairBuild: NOHAIR,
  torsoDetail: omaJacke, face: { iris: '#5a7a9a', browColor: '#e8e8e8', blush: .5, wrinkles: 1 } })), [o2 => glasses(o2.head)]);
  const b = sphere(.45, mat(0xf2f2f4, { roughness: .9 }), o.head, 0, 1.2, -.5, 12, 10); o.props.bun = b; return o; }
// ---------- Bürgermeister ----------
const levita = sp => { const j = mat(0x15151a, { roughness: .45 }); box(2.12, 2.08, 1.14, j, .12, sp, 0, 1.02, -.01); box(.6, 1.0, .06, mat(0xffffff), .02, sp, 0, 1.55, .58); box(.24, .7, .05, mat(0xc81a2a), .02, sp, 0, 1.5, .61);
  const sash = new THREE.Group(); sash.position.set(0, 1.05, .6); sash.rotation.z = -.75; sp.add(sash); box(.62, 3.0, .07, mat(0xd8203a, { roughness: .5 }), .02, sash, 0, 0, 0);
  const t = textPlane(.5, 2.6, 64, 340, (c, w, h) => { c.translate(w / 2, h / 2); c.rotate(PI / 2); c.fillStyle = '#ffe9a0'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BÜRGERMEISTER', 0, 2); }, .02); t.position.z = .05; sash.add(t);
  const ch = new THREE.Mesh(new THREE.TorusGeometry(.55, .06, 6, 24, PI), GOLD()); ch.rotation.z = PI; ch.position.set(-.45, 1.0, .62); sp.add(ch); };
export function makeBuergermeister(scene) { const o = fin(mk(scene, S({ seed: 7706, scale: 1.06, skin: 0xf2c8a8, shirt: 0x15151a, shirt2: 0x15151a, cuffs: 0x0e0e12, pants: 0x15151a, shoes: 0x0a0a0a, hairBuild: NOHAIR,
  torsoDetail: levita, face: { iris: '#3a2a1a', browColor: '#2a1a10', blush: .3 } })));
  const m = mat(0x101014, { roughness: .35 }); cyl(1.05, 1.05, .1, m, 32, o.head, 0, 1.3, 0); const top = cyl(.7, .74, 1.6, m, 28, o.head, 0, 2.1, 0); cyl(.75, .75, .28, mat(0xc81a2a), 28, o.head, 0, 1.5, 0);
  // bigote enroscado
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.2, .07, 6, 14, PI * 1.3), mat(0x2a1a10, { roughness: .8 })); t.position.set(s * .32, .1, .62); t.rotation.set(0, 0, s > 0 ? -.4 : PI + .4); o.head.add(t); }
  o.props.hat = top; return o; }
// ---------- Freundin ----------
export function makeLea(scene) { return fin(mk(scene, S({ seed: 7707, scale: .8, skin: 0xf8d4b8, shirt: 0xff8ab8, shirt2: 0xff8ab8, cuffs: 0xe86a98, pants: 0x2a2a4a, shoes: 0xf4f4f4, hairBuild: NOHAIR,
  torsoDetail: sp => { box(2.12, 2.06, 1.14, mat(0xff8ab8, { roughness: .9 }), .16, sp, 0, 1.02, 0); box(1.3, .5, .1, mat(0xe86a98), .08, sp, 0, .45, .57); }, face: { iris: '#5a3a1a', browColor: '#5a3014', blush: .7 } }))); }
export const PELO = { ich: '16878193624', schwarm: '12340233084', opa: null, oma: null, lea: '4599157519', post: null, bm: null };
