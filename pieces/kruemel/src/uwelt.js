// UHRMANN — mundo propio: SONNWEILER, pueblecito BARROCO de verano (estilo nuevo en el canal: ni entramado, ni hanseático, ni alpino).
// Casas estrechas de 3–4 plantas con FRONTONES CURVOS (Schweifgiebel con volutas, frontón de arco, frontón escalonado con remate),
// enlucido en pasteles saturados (albaricoque, menta, rosa, mantequilla, azul cielo, lila), marcos y cornisas de estuco blanco,
// pilastras, ventanas con guardapolvos en arco, jardineras con geranios, contraventanas verdes, tejados de teja roja, puertas de madera
// con arco y farolillo, tiendas con toldos a rayas. Farolas de hierro con farol de cuatro cristales, tilos, guirnaldas de bombillas.
// Sets: STRASSE (x = 0; calle a lo largo de x, fachadas de atrás en z = -11 mirando a +z, de delante en z = +11 mirando a -z),
// MARKT (x = MX: Rathaus con torre del reloj y cúpula de cobre, fuente, Bäckerei, Seniorenheim + Bolzplatz), GARTEN (barbacoa),
// AUTOHAUS (el Porsche). Atrezo: taschenuhr, katze (Socke), zettel, goldbarren, grill, bratwurst, spinat, zahnbürste, heft, funken.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { pbr } from '../recursos/recursos.js';
const PI = Math.PI;
export const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6, o = {}) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5, ...o });
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const MX = 400, GX = 800, AX = 1100;
// ventanas: un material compartido para «luz encendida» (de noche brillan, de día cristal oscuro con reflejo)
export const WINM = new THREE.MeshStandardMaterial({ color: 0x2a3a52, emissive: 0xffb860, emissiveIntensity: 0, roughness: .08, metalness: .35 });
export const WINM2 = new THREE.MeshStandardMaterial({ color: 0x2a3a52, emissive: 0xffd28a, emissiveIntensity: 0, roughness: .08, metalness: .35 });
export const LAMPM = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffc070, emissiveIntensity: .3, roughness: .3 });
WINM.userData.nm = 1; WINM2.userData.nm = 2; LAMPM.userData.nm = 3;
let NMS = null;   // antiParpadeo clona materiales: los buscamos todos por userData.nm
export function nacht(on, scene) { if (!NMS && scene) { NMS = new Set(); scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) if (m && m.userData && m.userData.nm) NMS.add(m); }); }
  for (const m of NMS || [WINM, WINM2, LAMPM]) { const k = m.userData.nm; if (k === 1) { m.emissiveIntensity = on ? 1.4 : 0; m.color.setHex(on ? 0x6a4a2a : 0x2a3a52); } else if (k === 2) { m.emissiveIntensity = on ? .75 : 0; m.color.setHex(on ? 0x4a3a2a : 0x2a3a52); } else m.emissiveIntensity = on ? 2.8 : .3; } }

// ---------- materiales con PBR (se cargan una vez) ----------
let T_ = null;
export async function cargarPBR() {
  const [pl, roof, roof2, cob, pav, door, grass, wood, marble, stone] = await Promise.all([pbr('painted_plaster_wall', 1.2), pbr('red_slate_roof_tiles_01', 2), pbr('clay_roof_tiles_02', 2), pbr('cobblestone_square', 40, 6),
    pbr('square_pavers', 60, 3), pbr('rough_pine_door', 1), pbr('leafy_grass', 12), pbr('kitchen_wood', 2), pbr('marble_tiles', 8), pbr('plastered_stone_wall', 2)]);
  T_ = { pl, roof, roof2, cob, pav, door, grass, wood, marble, stone }; return T_;
}
const PM = new Map();
let PLN = null;
function plaster(col) { if (PM.has(col)) return PM.get(col); if (!PLN) { PLN = T_.pl.normalMap.clone(); PLN.repeat.set(3, 3); PLN.needsUpdate = true; }
  const m = new THREE.MeshStandardMaterial({ color: col, normalMap: PLN, roughness: .92 }); m.normalScale.set(.5, .5); PM.set(col, m); return m; }
const STUCK = () => plaster(0xfbf6ec);
const roofM = (k = 0) => { const t = k ? T_.roof2 : T_.roof; const m = new THREE.MeshStandardMaterial({ color: k ? 0xd8a080 : 0xc8705a, map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1 }); m.normalScale.set(.9, .9); return m; };
const doorM = col => { const t = T_.door; const m = new THREE.MeshStandardMaterial({ color: col, map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1 }); return m; };
const IRON = mat(0x1e1e24, { roughness: .45, metalness: .6 });
const GOLD = () => new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 1, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .25 });

// ---------- frontones ----------
function gableShape(type, w, gh) { const s = new THREE.Shape(), h = w / 2;
  if (type === 'schweif') { s.moveTo(-h, 0); s.bezierCurveTo(-h, gh * .32, -h * .5, gh * .22, -h * .5, gh * .48); s.lineTo(-h * .5, gh * .56); s.bezierCurveTo(-h * .5, gh * .8, -h * .22, gh * .7, -h * .22, gh * .9);
    s.absarc(0, gh * .9, h * .22, PI, 0, true); s.bezierCurveTo(h * .22, gh * .7, h * .5, gh * .8, h * .5, gh * .56); s.lineTo(h * .5, gh * .48); s.bezierCurveTo(h * .5, gh * .22, h, gh * .32, h, 0); s.lineTo(-h, 0); }
  else if (type === 'bogen') { s.moveTo(-h, 0); s.lineTo(-h, gh * .15); s.bezierCurveTo(-h, gh * 1.25, h, gh * 1.25, h, gh * .15); s.lineTo(h, 0); s.lineTo(-h, 0); }
  else if (type === 'stufen') { const st = [[-h, 0], [-h, gh * .28], [-h * .72, gh * .28], [-h * .72, gh * .55], [-h * .44, gh * .55], [-h * .44, gh * .8], [-h * .18, gh * .8], [-h * .18, gh], [h * .18, gh], [h * .18, gh * .8], [h * .44, gh * .8], [h * .44, gh * .55], [h * .72, gh * .55], [h * .72, gh * .28], [h, gh * .28], [h, 0]]; s.moveTo(...st[0]); for (const p of st.slice(1)) s.lineTo(...p); s.lineTo(-h, 0); }
  else { s.moveTo(-h, 0); s.lineTo(0, gh); s.lineTo(h, 0); s.lineTo(-h, 0); }
  return s; }
function extr(shape, d, m) { const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 1, curveSegments: 18 }); return new THREE.Mesh(g, m); }

// ---------- detalles de fachada ----------
const FLOWERS = [0xe8203a, 0xff5a7a, 0xf4f4f4, 0xffb020, 0xd83a8a];
function blumenkasten(p, x, y, z, w, seed) { const r = RNG(seed); box(w, .55, .7, mat(0x7a4a2a, { roughness: .9 }), .1, p, x, y, z); for (let i = 0; i < Math.round(w * 2.4); i++) { const c = FLOWERS[Math.floor(r() * FLOWERS.length)];
  sphere(.2 + r() * .12, mat(0x2a7a2a, { roughness: .9 }), p, x - w / 2 + .2 + r() * (w - .4), y + .35, z + (r() - .5) * .4, 6, 5); sphere(.14 + r() * .08, mat(c, { roughness: .7 }), p, x - w / 2 + .2 + r() * (w - .4), y + .55 + r() * .2, z + .1 + (r() - .5) * .4, 6, 5); } }
function fenster(p, x, y, o = {}) { const g = G(p, x, y, 0), st = STUCK(); const ww = o.w ?? 1.7, wh = o.h ?? 2.6;
  box(ww + .5, wh + .5, .3, st, .06, g, 0, 0, .12);                       // marco de estuco
  box(ww, wh, .2, o.dim ? WINM2 : WINM, 0, g, 0, 0, .2);                    // cristal (luz de noche)
  box(.1, wh, .08, mat(0xf8f4ec), 0, g, 0, 0, .32); box(ww, .1, .08, mat(0xf8f4ec), 0, g, 0, wh * .2, .32);   // parteluz
  box(ww + .9, .22, .6, st, .05, g, 0, -wh / 2 - .32, .3);                   // alféizar
  if (o.hood === 'bogen') { const a = new THREE.Mesh(new THREE.CylinderGeometry((ww + .9) / 2, (ww + .9) / 2, .4, 20, 1, false, -PI / 2, PI), st); a.rotation.x = PI / 2; a.scale.y = .9; a.position.set(0, wh / 2 + .3, .25); g.add(a); }
  else if (o.hood === 'dreieck') { const tri = extr(gableShape('dreieck', ww + 1, .7), .3, st); tri.position.set(0, wh / 2 + .3, .1); g.add(tri); }
  else box(ww + .8, .3, .5, st, .05, g, 0, wh / 2 + .4, .25);
  if (o.shutters) for (const s of [-1, 1]) { const sh = box(.85, wh, .12, mat(o.shutters, { roughness: .6 }), .03, g, s * (ww / 2 + .7), 0, .2); for (let k = 0; k < 6; k++) box(.75, .06, .05, mat(new THREE.Color(o.shutters).multiplyScalar(.75)), 0, sh, 0, -wh / 2 + .3 + k * (wh - .6) / 5, .08); }
  if (o.flowers) blumenkasten(g, 0, -wh / 2 - .1, .55, ww + .6, o.seed ?? 1);
  return g; }
export function haus(o = {}) { const g = new THREE.Group(); const w = o.w ?? 10, fl = o.fl ?? 3, FH = 4.3, G0 = 5, Hh = G0 + FH * (fl - 1) + .6, d = o.d ?? 16, gh = o.gh ?? w * .62;
  const wall = plaster(o.col ?? 0xf4b48a), st = STUCK(), acc = o.acc ? plaster(o.acc) : st, r = RNG(o.seed ?? 3);
  box(w, Hh, d, wall, .05, g, 0, Hh / 2, -d / 2);                                                              // cuerpo
  box(w + .3, 1.2, .4, plaster(o.sockel ?? 0xc8b49a), .04, g, 0, .6, .1);                                     // zócalo
  for (const s of [-1, 1]) box(.7, Hh - 1, .35, acc, .04, g, s * (w / 2 - .35), Hh / 2 + .5, .12);              // pilastras
  for (let f = 1; f < fl; f++) box(w + .5, .35, .6, st, .05, g, 0, G0 + FH * (f - 1) - .1, .25);               // impostas
  box(w + .8, .6, .9, st, .08, g, 0, Hh - .1, .3);                                                             // cornisa
  // planta baja: puerta con arco o tienda
  if (o.shop) { const sw = w - 3; box(sw, 3.2, .2, WINM, 0, g, -.8, 2.6, .12); box(sw + .4, .3, .5, st, 0, g, -.8, 4.35, .2); box(sw + .4, .3, .5, st, 0, g, -.8, 1.0, .2);
    const aw = textPlane(sw + .8, 1.4, 256, 64, (c, W_, H_) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#f8f4ec' : (o.awning ?? '#d8323a'); c.fillRect(i * W_ / 12, 0, W_ / 12 + 1, H_); } }); aw.rotation.x = -.7; aw.position.set(-.8, 4.7, .75); g.add(aw);
    const sg = textPlane(sw, 1.1, 512, 72, (c, W_, H_) => { c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, W_, H_); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.strokeRect(4, 4, W_ - 8, H_ - 8); c.font = `700 44px ${FONT}`; c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.shop, W_ / 2, H_ / 2 + 2); }, .35); sg.position.set(-.8, 5.75, .45); g.add(sg);
    const dr = G(g, w / 2 - 1.6, 0, .1); box(1.8, 3.4, .2, doorM(o.door ?? 0x6a3a1e), .04, dr, 0, 1.7, 0); }
  else { const dx = o.doorX ?? 0, dr = G(g, dx, 0, .05);
    box(2.9, 4.0, .4, st, .05, dr, 0, 2.0, .05); const ar = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, .4, 20, 1, false, -PI / 2, PI), st); ar.rotation.x = PI / 2; ar.position.set(0, 4.0, .05); dr.add(ar);
    box(2.2, 3.6, .3, mat(0x1a1410), 0, dr, 0, 1.8, -.05);
    const pv = G(dr, -1.05, 0, .12); pv.name = 'tuer'; box(2.1, 3.55, .22, doorM(o.door ?? 0x4a6a3a), .04, pv, 1.05, 1.78, 0); for (const yy of [1.0, 2.6]) box(1.6, 1.1, .08, doorM(new THREE.Color(o.door ?? 0x4a6a3a).multiplyScalar(.82).getHex()), .03, pv, 1.05, yy, .14);
    sphere(.12, GOLD(), pv, 1.85, 1.8, .2, 8, 6); g.userData.door = pv;
    box(3.6, .3, 1.6, plaster(0xb8a890), .04, dr, 0, .15, .8);                                                   // escalón
    const ll = G(dr, 1.9, 3.6, .5); box(.12, .12, .5, IRON, 0, ll, 0, 0, -.25); box(.5, .7, .5, LAMPM, .05, ll, 0, -.2, 0); box(.62, .12, .62, IRON, 0, ll, 0, .2, 0);
    const nr = textPlane(.7, .45, 64, 40, (c, W_, H_) => { c.fillStyle = '#2a4a8a'; c.fillRect(0, 0, W_, H_); c.fillStyle = '#fff'; c.font = `700 26px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(o.nr ?? 7), W_ / 2, H_ / 2 + 1); }, .1); nr.position.set(-1.9, 3.4, .32); dr.add(nr);
    for (const s of [-1, 1]) if (Math.abs(dx + s * (w * .3)) < w / 2 - 1.2) fenster(g, dx + s * Math.max(2.6, w * .3), 2.6, { w: 1.5, h: 2.2, hood: 'flat', dim: true }).position.z = .05; }
  // pisos: ventanas
  const nw = Math.max(2, Math.floor((w - 1.4) / 3.1)), sp = (w - 1.6) / nw;
  for (let f = 1; f < fl; f++) for (let i = 0; i < nw; i++) { const x = -w / 2 + .8 + sp * (i + .5); const hood = f === 1 ? (o.hood1 ?? 'bogen') : f === 2 ? 'dreieck' : 'flat';
    const fw = fenster(g, x, G0 + FH * (f - 1) + 2.0, { hood, shutters: o.shutters, flowers: f === 1 && (i + (o.seed ?? 0)) % 2 === 0, seed: (o.seed ?? 1) * 7 + i, dim: r() > .55 }); fw.position.z = .05; if (o.marks) o.marks.push({ f, i, x, y: G0 + FH * (f - 1) + 2.0, g: fw }); }
  // frontón + tejado
  const gt = o.gable ?? 'schweif'; const gb = extr(gableShape(gt, w, gh), .7, wall); gb.position.set(0, Hh + .2, -.6); g.add(gb);
  if (gt !== 'dreieck') { const trim = extr(gableShape(gt, w + .35, gh + .2), .3, st); trim.position.set(0, Hh + .05, -.75); trim.scale.set(1, 1, 1); g.add(trim); }
  const ocu = new THREE.Mesh(new THREE.CircleGeometry(.75, 20), WINM); ocu.position.set(0, Hh + .2 + gh * .45, .16); g.add(ocu); const ring = new THREE.Mesh(new THREE.TorusGeometry(.8, .16, 8, 22), st); ring.position.copy(ocu.position); g.add(ring);
  if (gt === 'schweif' || gt === 'stufen') { sphere(.4, st, g, 0, Hh + .2 + gh + .3, -.3, 10, 8); cyl(.12, .2, .5, st, 8, g, 0, Hh + .2 + gh, -.3); for (const s of [-1, 1]) { sphere(.32, st, g, s * w * .5, Hh + .35, -.3, 10, 8); } }
  const rs = new THREE.Shape(); rs.moveTo(-w / 2 - .2, 0); rs.lineTo(0, gh * .9); rs.lineTo(w / 2 + .2, 0); rs.lineTo(-w / 2 - .2, 0);
  const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: d - 1.2, bevelEnabled: false }), roofM(o.roof ?? 0)); rf.position.set(0, Hh, -d + .2); g.add(rf);
  // chimenea
  if (o.chimney !== false) { box(1.1, 2.6, 1.1, plaster(0xb87a5a), .04, g, w * .22, Hh + gh * .55, -d * .55); box(1.4, .3, 1.4, st, 0, g, w * .22, Hh + gh * .55 + 1.4, -d * .55); }
  g.userData.H = Hh + gh; return g; }

// ---------- mobiliario urbano ----------
export function laterne(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; cyl(.32, .45, .8, IRON, 10, g, 0, .4, 0); cyl(.14, .2, 6.6, IRON, 10, g, 0, 4, 0);
  for (let k = 0; k < 3; k++) cyl(.22, .22, .16, IRON, 10, g, 0, 1.4 + k * 2.1, 0);
  const top = G(g, 0, 7.6, 0); box(.9, .14, .9, IRON, .04, top, 0, -.55, 0); box(.7, 1.0, .7, LAMPM, .02, top, 0, 0, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.07, 1.1, .07, IRON, 0, top, sx * .36, 0, sz * .36);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(.75, .7, 4), IRON); roof.rotation.y = PI / 4; roof.position.y = .85; top.add(roof); sphere(.12, IRON, top, 0, 1.3, 0, 8, 6);
  g.userData.lamp = top; return g; }
export function linde(p, x, z, s = 1, seed = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); const bark = mat(0x5a4632, { roughness: 1 });
  cyl(.45, .7, 7, bark, 10, g, 0, 3.5, 0); const leaf = [0x3f8a32, 0x4f9a3a, 0x357a2c, 0x5aa840];
  for (let i = 0; i < 9; i++) { const a = r() * PI * 2, d = r() * 2.4; sphere(2.0 + r() * 1.2, mat(leaf[i % 4], { roughness: .95 }), g, Math.cos(a) * d, 8 + r() * 3.4, Math.sin(a) * d, 10, 8); }
  return g; }
export function lichterkette(p, a, b, sag = 1.6, n = 16, seed = 1) { const g = G(p); const r = RNG(seed); const cols = [0xfff0b0, 0xffc060, 0xff8a6a, 0xa8e0ff, 0xffe080];
  const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24; pts.push(V(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - Math.sin(k * PI) * sag, a.z + (b.z - a.z) * k)); }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .03, 4, false), mat(0x1a1a1a)); g.add(tube);
  for (let i = 1; i < n; i++) { const k = i / n; const m = new THREE.MeshStandardMaterial({ color: cols[i % 5], emissive: cols[i % 5], emissiveIntensity: 1.4, roughness: .4 }); m.userData.bulb = true;
    sphere(.16, m, g, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - Math.sin(k * PI) * sag - .2, a.z + (b.z - a.z) * k, 8, 6); }
  g.traverse(o => o.userData.noOutline = true); return g; }
export function bank(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = mat(0x3a7a4a, { roughness: .6 }); for (let i = 0; i < 3; i++) box(4.4, .14, .4, w, .04, g, 0, 1.4, -.5 + i * .45); for (let i = 0; i < 2; i++) box(4.4, .14, .3, w, .04, g, 0, 2.0 + i * .5, -.85);
  for (const s of [-1, 1]) { box(.15, 1.4, 1.4, IRON, 0, g, s * 1.9, .7, -.2); box(.15, 1.6, .15, IRON, 0, g, s * 1.9, 2.0, -.9); } return g; }
function hydrant(p, x, z) { const g = G(p, x, 0, z); const m = mat(0xc8202a, { roughness: .5 }); cyl(.35, .4, 1.6, m, 10, g, 0, .8, 0); sphere(.38, m, g, 0, 1.6, 0, 10, 6); for (const s of [-1, 1]) cyl(.15, .15, .4, m, 8, g, s * .4, 1.1, 0).rotation.z = PI / 2; return g; }
function fahrrad(p, x, z, ry, col) { const g = G(p, x, 0, z); g.rotation.y = ry; const m = mat(col, { roughness: .4, metalness: .3 }), t = mat(0x1a1a1a); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.9, .09, 6, 20), t); w.position.set(s * 1.4, .95, 0); g.add(w); }
  box(2.4, .12, .12, m, 0, g, 0, 1.6, 0).rotation.z = .2; box(.12, 1.2, .12, m, 0, g, -.4, 1.4, 0); box(.6, .14, .3, t, 0, g, -.45, 2.1, 0); box(.12, 1.3, .12, m, 0, g, 1.2, 1.6, 0); box(.12, .12, 1.2, t, 0, g, 1.25, 2.3, 0); return g; }
function blumenkuebel(p, x, z, seed) { const g = G(p, x, 0, z); cyl(.9, .7, 1.2, plaster(0xd8c8a8), 14, g, 0, .6, 0); blumenkasten(g, 0, 1.25, 0, 1.4, seed); return g; }

// ---------- STRASSE (x = 0): nuestra calle ----------
// casas de atrás (z = -11, miran a +z): ... ALBERS (x = -11) · UNSER HAUS (x = 0) · … ; de delante (z = +11, miran a -z).
export const HOUSE_COLS = [0xf4b07a, 0x9ad8c0, 0xf4a8b8, 0xf8d878, 0x9ac4ec, 0xc8a8e0, 0xf6c49a, 0xb8dca0, 0xf0907a, 0xe8e0a8];
export function strasse(scene) { const g = new THREE.Group(); scene.add(g); const LAMPS = [], HS = {}, marks = [];
  const road = new THREE.Mesh(new THREE.PlaneGeometry(400, 12), new THREE.MeshStandardMaterial({ map: T_.cob.map, normalMap: T_.cob.normalMap, roughnessMap: T_.cob.roughnessMap, color: 0xd8ccc0, roughness: 1 })); road.rotation.x = -PI / 2; road.receiveShadow = true; g.add(road);
  for (const s of [-1, 1]) { const pv = new THREE.Mesh(new THREE.PlaneGeometry(400, 5.4), new THREE.MeshStandardMaterial({ map: T_.pav.map, normalMap: T_.pav.normalMap, roughnessMap: T_.pav.roughnessMap, color: 0xf0e6da, roughness: 1 })); pv.rotation.x = -PI / 2; pv.position.set(0, .2, s * 8.7); pv.receiveShadow = true; g.add(pv);
    box(400, .3, .4, plaster(0xc8bcae), 0, g, 0, .1, s * 6); }
  // casas
  const W_ = [10, 11, 9, 12, 10, 9, 11, 10, 12, 9, 10, 11, 9, 10, 12, 10, 11, 9, 10, 11];
  const GAB = ['schweif', 'bogen', 'stufen', 'schweif', 'bogen', 'dreieck', 'schweif', 'stufen', 'bogen', 'schweif'];
  const SHOPS = { 3: 'EISCAFÉ VENEZIA', 7: 'BLUMEN', 12: 'APOTHEKE', 16: 'BUCHHANDLUNG' };
  // nuestra casa (albaricoque) en x ∈ [-5,5; 5,5] y la de Frau Albers (menta) en [-16,5; -5,5], ambas atrás
  const SPEC = { unser: { w: 11, col: 0xf4a46a, gable: 'schweif', fl: 3, door: 0x2a6a5a, nr: 12, shutters: 0x2a6a4a, acc: 0xfbe8d0 }, albers: { w: 11, col: 0x8ad8c0, gable: 'bogen', fl: 3, door: 0xb83a4a, nr: 10, shutters: 0xf4f4f4, hood1: 'dreieck' } };
  for (const side of [-1, 1]) { let x = side < 0 ? -149.5 : -150, i = side > 0 ? 3 : 0; while (x < 150) { let w = W_[i % W_.length]; let col = HOUSE_COLS[(i * 3 + (side > 0 ? 5 : 0)) % HOUSE_COLS.length], gable = GAB[(i * 7 + (side > 0 ? 3 : 0)) % GAB.length], shop = SHOPS[i % 20], o = {};
      if (side < 0 && x >= -16.6 && x < -16.4) { o = SPEC.albers; shop = null; } else if (side < 0 && x >= -5.6 && x < -5.4) { o = SPEC.unser; shop = null; }
      else if (side < 0 && x < -16.5 && x + w > -16.5) w = -16.5 - x;
      const ww = o.w ?? w, cxx = x + ww / 2;
      const h = haus({ w: ww, col, gable, fl: 3 + (i % 3 === 0 ? 1 : 0), seed: i * 13 + (side > 0 ? 5 : 1), shop, shutters: i % 3 === 1 ? 0x2a6a4a : i % 3 === 2 ? 0x3a5a9a : null, roof: i % 2, nr: 2 + i * 2, awning: ['#d8323a', '#2a8a5a', '#2a6ad8', '#e8902a'][i % 4], marks, ...o });
      h.position.set(cxx, 0, side * 11.2); h.rotation.y = side < 0 ? 0 : PI; g.add(h);
      if (o === SPEC.unser) HS.unser = h; if (o === SPEC.albers) HS.albers = h;
      x += ww; i++; } }
  // farolas, tilos, bancos, guirnaldas
  for (let x = -144; x <= 144; x += 18) { if (x !== 0) { const l = laterne(g, x, -7.4); LAMPS.push(l); } const l2 = laterne(g, x + 9, 7.4, PI); LAMPS.push(l2); }
  for (let x = -135; x <= 135; x += 36) { linde(g, x, -9.3, .62, x); linde(g, x + 18, 9.3, .62, x + 7); }
  for (let x = -126; x <= 126; x += 18) g.add(lichterkette(g, V(x, 10, -7.4), V(x + 9, 10, 7.4), 1.4, 14, x));
  bank(g, -27, -8.6, 0); bank(g, 22, 8.6, PI); hydrant(g, 5.5, -7); fahrrad(g, -4.6, -8.3, 0, 0xd8323a); fahrrad(g, 31, 8.2, PI, 0x2a8ad8); for (const x of [-34, 13, 40]) blumenkuebel(g, x, -8.2, x); for (const x of [-20, 27]) blumenkuebel(g, x, 8.2, x);
  // fondo: torre de la iglesia al final de la calle (x = -175) y al otro lado (x = 175) la torre del Rathaus pequeña
  for (const s of [-1, 1]) { const t = G(g, s * 175, 0, 0); box(14, 38, 14, plaster(s < 0 ? 0xf4e0b0 : 0xe8c8a8), .1, t, 0, 19, 0); box(15, 1, 15, STUCK(), 0, t, 0, 38.5, 0); cyl(5.5, 7, 6, plaster(0xf8ecd0), 12, t, 0, 42, 0); const dome = sphere(5.6, mat(0x5ab89a, { roughness: .45, metalness: .5 }), t, 0, 46, 0, 16, 12); dome.scale.y = 1.3; cyl(.4, 1.4, 6, mat(0x5ab89a, { metalness: .5, roughness: .4 }), 10, t, 0, 52, 0); sphere(.8, GOLD(), t, 0, 55.5, 0, 10, 8);
    const cf = uhrBlatt(5.2); cf.position.set(0, 30, -s * 7.1 * -1); cf.rotation.y = s < 0 ? PI / 2 : -PI / 2; cf.position.set(-s * 7.15, 30, 0); t.add(cf); }
  // fila de tejados detrás (para que nunca se vea vacío)
  for (const side of [-1, 1]) for (let x = -170; x < 170; x += 13) { const h = haus({ w: 12, col: HOUSE_COLS[Math.abs(Math.round(x / 13) * 5 + (side > 0 ? 2 : 0)) % 10], fl: 4, gable: GAB[Math.abs(Math.round(x / 13)) % GAB.length], seed: Math.abs(x) + 3, chimney: true, roof: (x / 13 | 0) % 2 & 1 });
    h.position.set(x, 1, side * 34); h.rotation.y = side < 0 ? 0 : PI; h.scale.setScalar(1.1); g.add(h); }
  // la Laterne del Uhrmann (delante, enfrente de nuestra casa)
  const UL = LAMPS.reduce((b, l) => Math.abs(l.position.x - 9) < Math.abs(b.position.x - 9) && l.position.z > 0 ? l : b, LAMPS[1]);
  shade(g); return { g, LAMPS, HS, UL, marks }; }

// esfera de reloj (números romanos) para torres y la Taschenuhr
export function uhrBlatt(r, o = {}) { const g = new THREE.Group(); const t = canvasTex(512, 512, (c, w, h) => { c.fillStyle = o.bg ?? '#fbf6e6'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); c.strokeStyle = o.ring ?? '#b8901a'; c.lineWidth = 22; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 12, 0, 7); c.stroke();
  c.fillStyle = o.ink ?? '#1a1a24'; c.font = `700 52px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; c.save(); c.translate(w / 2 + Math.sin(a) * 190, h / 2 - Math.cos(a) * 190); c.rotate(a); c.fillText(R[i], 0, 0); c.restore(); }
  for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2; c.fillRect(w / 2 + Math.sin(a) * 232 - 2, h / 2 - Math.cos(a) * 232 - 2, i % 5 ? 4 : 8, i % 5 ? 4 : 8); } });
  const f = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshStandardMaterial({ map: t, roughness: .5, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: o.glow ?? .15 })); g.add(f);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, r * .07, 8, 40), GOLD()); g.add(rim);
  const hm = mat(o.ink ? 0x1a1a24 : 0x1a1a24, { roughness: .4, metalness: .5 });
  const H_ = G(g, 0, 0, .05), M_ = G(g, 0, 0, .09); box(r * .08, r * .5, .04, hm, 0, H_, 0, r * .22, 0); box(r * .05, r * .78, .04, hm, 0, M_, 0, r * .36, 0); sphere(r * .07, GOLD(), g, 0, 0, .12, 10, 8);
  g.userData.H = H_; g.userData.M = M_; g.traverse(m => m.userData.noOutline = true); return g; }

// ---------- MARKT (x = MX) ----------
export function markt(scene) { const g = new THREE.Group(); g.position.x = MX; scene.add(g); const LAMPS = [];
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), new THREE.MeshStandardMaterial({ map: T_.cob.map, normalMap: T_.cob.normalMap, roughnessMap: T_.cob.roughnessMap, color: 0xe0d4c4, roughness: 1 })); fl.material.map = fl.material.map.clone(); fl.material.map.repeat.set(30, 30); fl.material.map.needsUpdate = true;
  fl.rotation.x = -PI / 2; fl.receiveShadow = true; g.add(fl);
  // Rathaus al norte (z = -40) con torre del reloj
  const R = G(g, 0, 0, -40); box(46, 20, 18, plaster(0xf4d8a0), .1, R, 0, 10, -9); for (let i = 0; i < 9; i++) for (let f = 0; f < 2; f++) fenster(R, -20 + i * 5, 6 + f * 8, { hood: f ? 'dreieck' : 'bogen', w: 1.8, h: 3, flowers: f === 0 && i % 2 === 0, seed: i }).position.z = .05;
  box(47, 1, 19.6, STUCK(), 0, R, 0, 20.4, -9); const rs = new THREE.Shape(); rs.moveTo(-24, 0); rs.lineTo(0, 9); rs.lineTo(24, 0); rs.lineTo(-24, 0); const rr = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 18, bevelEnabled: false }), roofM(0)); rr.position.set(0, 20.8, -18.2); R.add(rr);
  const T = G(R, 0, 0, 2); box(12, 44, 12, plaster(0xf8e4b8), .1, T, 0, 22, 0); for (const y of [14, 30, 44]) box(13, .8, 13, STUCK(), 0, T, 0, y, 0); cyl(5, 6.4, 6, plaster(0xfbf0d8), 12, T, 0, 47, 0);
  const dome = sphere(5.2, mat(0x5ab89a, { roughness: .45, metalness: .5 }), T, 0, 52, 0, 18, 12); dome.scale.y = 1.35; cyl(.4, 1.4, 6, mat(0x5ab89a, { metalness: .5, roughness: .4 }), 10, T, 0, 58, 0); sphere(1, GOLD(), T, 0, 62, 0, 12, 10);
  const CL = uhrBlatt(4.6, { glow: .3 }); CL.position.set(0, 37, 6.12); T.add(CL);
  const RS = textPlane(20, 2.2, 640, 72, (c, w, h) => { c.fillStyle = '#fbf0d8'; c.fillRect(0, 0, w, h); c.font = `700 52px ${FONT}`; c.fillStyle = '#6a4a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RATHAUS SONNWEILER', w / 2, h / 2 + 2); }); RS.position.set(0, 17.6, .2); R.add(RS);
  { const dr = G(R, 0, 0, .1); box(6, 7, .4, STUCK(), .05, dr, 0, 3.5, 0); box(4.6, 6, .3, doorM(0x5a3a1a), .04, dr, 0, 3, .15); }
  // fuente en el centro
  const F = G(g, 0, 0, 0); cyl(9, 9.4, 1.6, plaster(0xd8ccb8), 28, F, 0, .8, 0); cyl(8.2, 8.2, .3, new THREE.MeshStandardMaterial({ color: 0x4a9ac8, roughness: .05, metalness: .3, transparent: true, opacity: .85 }), 28, F, 0, 1.5, 0); cyl(1, 1.4, 5, STUCK(), 12, F, 0, 3, 0); cyl(3, 1.2, .8, STUCK(), 16, F, 0, 5.6, 0); sphere(.9, GOLD(), F, 0, 6.6, 0, 12, 10);
  // Bäckerei al este (x = +44, mira a -x) y Seniorenheim al oeste (x = -50, mira a +x)
  const B = haus({ w: 16, col: 0xf8d878, gable: 'schweif', fl: 3, shop: 'BÄCKEREI SONNTAG', awning: '#c8541e', seed: 41 }); B.position.set(44, 0, 6); B.rotation.y = -PI / 2; g.add(B);
  const B2 = haus({ w: 11, col: 0xf4a8b8, gable: 'bogen', fl: 3, seed: 42, shop: 'CAFÉ' }); B2.position.set(44, 0, -12); B2.rotation.y = -PI / 2; g.add(B2);
  const B3 = haus({ w: 12, col: 0x9ac4ec, gable: 'stufen', fl: 4, seed: 43 }); B3.position.set(44, 0, 24); B3.rotation.y = -PI / 2; g.add(B3);
  const H = G(g, -52, 0, 4); H.rotation.y = PI / 2; box(40, 15, 16, plaster(0xe8e0c8), .1, H, 0, 7.5, -8); for (let i = 0; i < 8; i++) for (let f = 0; f < 2; f++) fenster(H, -17 + i * 4.9, 4.4 + f * 6.2, { hood: 'flat', w: 1.8, h: 2.6, flowers: true, seed: i + f * 9, shutters: 0x2a6a4a }).position.z = .05;
  box(41, 1, 17, STUCK(), 0, H, 0, 15.4, -8); const hr = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 16, bevelEnabled: false }), roofM(1)); hr.scale.set(.86, .8, 1); hr.position.set(0, 15.8, -16.2); H.add(hr);
  const HS = textPlane(22, 2.4, 700, 76, (c, w, h) => { c.fillStyle = '#2a5a3a'; c.fillRect(0, 0, w, h); c.font = `700 50px ${FONT}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SENIORENHEIM LINDENHOF', w / 2, h / 2 + 2); }); HS.position.set(0, 13.4, .3); H.add(HS);
  { const dr = G(H, 0, 0, .1); box(6, 5, .3, WINM, 0, dr, 0, 2.6, 0); box(7, .5, 2.4, STUCK(), 0, dr, 0, 5.4, .9); }
  // Bolzplatz delante del Seniorenheim (x ∈ [-46, -18], z ∈ [-4, 30])
  const BZ = G(g, -32, .03, 14); const gr = new THREE.Mesh(new THREE.PlaneGeometry(26, 30), new THREE.MeshStandardMaterial({ map: T_.grass.map, normalMap: T_.grass.normalMap, color: 0x8ad070, roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; BZ.add(gr);
  const wl = mat(0xffffff, { roughness: .6 }); box(26, .02, .3, wl, 0, BZ, 0, .03, 0); const cc = new THREE.Mesh(new THREE.RingGeometry(3.6, 3.9, 32), wl); cc.rotation.x = -PI / 2; cc.position.y = .04; BZ.add(cc);
  for (const s of [-1, 1]) { const tor = G(BZ, 0, 0, s * 14); for (const sx of [-1, 1]) cyl(.15, .15, 3.4, wl, 8, tor, sx * 3.6, 1.7, 0); const cb = cyl(.15, .15, 7.4, wl, 8, tor, 0, 3.4, 0); cb.rotation.z = PI / 2; }
  // tilos, farolas, bancos, casas de relleno al sur y al fondo
  for (const [x, z] of [[-30, -22], [24, -24], [30, 34], [-12, 40], [18, 40]]) linde(g, x, z, .8, x * 3 + z);
  for (const [x, z] of [[-14, -14], [14, -14], [14, 16], [-14, 16], [30, 2], [-22, -6]]) LAMPS.push(laterne(g, x, z));
  bank(g, -10, -24, 0); bank(g, 10, -24, 0); bank(g, -40, -2, PI / 2);
  for (let x = -60; x <= 60; x += 13) { const h = haus({ w: 12, col: HOUSE_COLS[Math.abs(x / 13 | 0) % 10], fl: 3 + (Math.abs(x) % 2), gable: ['schweif', 'bogen', 'stufen'][Math.abs(x / 13 | 0) % 3], seed: x + 99 }); h.position.set(x, 0, 62); h.rotation.y = PI; g.add(h); }
  for (let z = -60; z <= 60; z += 14) { const h = haus({ w: 13, col: HOUSE_COLS[Math.abs(z / 14 | 0) * 3 % 10], fl: 4, gable: 'schweif', seed: z + 77 }); h.position.set(-88, 0, z); h.rotation.y = PI / 2; g.add(h); const h2 = haus({ w: 13, col: HOUSE_COLS[(Math.abs(z / 14 | 0) * 3 + 4) % 10], fl: 4, gable: 'bogen', seed: z + 66 }); h2.position.set(70, 0, z + 60); h2.rotation.y = -PI / 2; g.add(h2); }
  for (let x = -14; x <= 14; x += 14) g.add(lichterkette(g, V(x - 14, 11, -14), V(x, 11, 16), 2, 16, x + 50));
  shade(g); return { g, CL, LAMPS, BZ: V(MX - 32, 0, 14), BAECK: V(MX + 44, 0, 6), HEIM: V(MX - 52, 0, 4) }; }

// ---------- GARTEN (x = GX): la barbacoa ----------
export function grill(p) { const g = G(p); const bl = mat(0x1a1a1e, { roughness: .35, metalness: .5 }); const k = sphere(1.6, bl, g, 0, 3.2, 0, 18, 10); k.scale.y = .6; for (let i = 0; i < 3; i++) { const l = cyl(.08, .08, 3, bl, 6, g, Math.cos(i * 2.1) * .9, 1.4, Math.sin(i * 2.1) * .9); l.rotation.z = Math.cos(i * 2.1) * .2; l.rotation.x = -Math.sin(i * 2.1) * .2; }
  cyl(1.55, 1.55, .08, mat(0x8a8a90, { metalness: .8, roughness: .3 }), 22, g, 0, 3.55, 0); const coal = cyl(1.4, 1.4, .1, glowM(0xff5a1a, 1.4), 18, g, 0, 3.4, 0);
  const W = []; for (let i = 0; i < 5; i++) { const w = cyl(.2, .2, 1.8, mat(0xb85a2a, { roughness: .5 }), 10, g, -.8 + i * .4, 3.72, 0); w.rotation.x = PI / 2; W.push(w); for (let k = 0; k < 3; k++) box(.05, .42, .05, mat(0x3a1a0a), 0, w, 0, -.6 + k * .6, .18); }
  g.userData.W = W; return g; }
export function garten(scene) { const g = new THREE.Group(); g.position.x = GX; scene.add(g);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ map: T_.grass.map, normalMap: T_.grass.normalMap, color: 0xa8d888, roughness: 1 })); gr.rotation.x = -PI / 2; gr.receiveShadow = true; g.add(gr);
  const h = haus({ w: 18, col: 0xf6c49a, gable: 'schweif', fl: 3, seed: 5 }); h.position.set(0, 0, -16); g.add(h);
  // terraza de madera, mesa con mantel y bancos, sombrilla
  const wd = new THREE.MeshStandardMaterial({ map: T_.wood.map, normalMap: T_.wood.normalMap, color: 0xd8b088, roughness: 1 }); box(26, .3, 10, wd, 0, g, 0, .15, -11);
  const tb = G(g, -6, 0, 2); box(9, .3, 3.6, wd, .05, tb, 0, 3, 0); box(9.2, .05, 3.8, mat(0xffffff, { map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8323a'; for (let i = 0; i < 8; i += 2) c.fillRect(i * 8, 0, 8, h); c.globalAlpha = .5; for (let i = 0; i < 8; i += 2) c.fillRect(0, i * 8, w, 8); }) }), 0, tb, 0, 3.17, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.3, 3, .3, wd, 0, tb, sx * 4, 1.5, sz * 1.5); for (const sz of [-1, 1]) box(9, .3, 1.2, wd, 0, tb, 0, 1.8, sz * 2.9);
  for (let i = 0; i < 4; i++) { cyl(.6, .5, .1, mat(0xffffff, { roughness: .3 }), 14, tb, -3 + i * 2, 3.25, -.6 + (i % 2) * 1.2); }
  const sm = G(g, -6, 0, 2); cyl(.1, .1, 8, mat(0xf4f4f4), 8, sm, 0, 4, 0); const sch = new THREE.Mesh(new THREE.ConeGeometry(5.5, 1.6, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0xf4f4f4, side: THREE.DoubleSide, map: canvasTex(128, 16, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f4f4f4' : '#2a8a5a'; c.fillRect(i * 16, 0, 16, h); } }) })); sch.position.y = 8.4; sm.add(sch);
  const GR = grill(g); GR.position.set(8, 0, 2);
  // seto, valla, flores, guirnaldas
  for (let x = -40; x <= 40; x += 4) { const s = sphere(2.4, mat(0x3a7a2a, { roughness: 1 }), g, x, 2, 26, 8, 6); s.scale.y = .9; }
  for (let z = -8; z <= 24; z += 4) { for (const sx of [-1, 1]) { const s = sphere(2.4, mat(0x3a7a2a, { roughness: 1 }), g, sx * 30, 2, z, 8, 6); s.scale.y = .9; } }
  g.add(lichterkette(g, V(-12, 9, -8), V(14, 9, -8), 1.2, 16, 4)); g.add(lichterkette(g, V(-12, 9, -8), V(-12, 8, 18), 1, 12, 5));
  for (const [x, z] of [[-22, 20], [20, 22], [24, -4]]) linde(g, x, z, .7, x);
  for (const [x, z] of [[-14, 12], [14, 14], [0, 18]]) blumenkuebel(g, x, z, x + z);
  for (let x = -60; x <= 60; x += 15) { const hh = haus({ w: 14, col: HOUSE_COLS[Math.abs(x / 15 | 0) % 10], fl: 3, gable: ['bogen', 'schweif', 'stufen'][Math.abs(x / 15 | 0) % 3], seed: x + 31 }); hh.position.set(x, 0, 50); hh.rotation.y = PI; g.add(hh); }
  shade(g); return { g, GR }; }

// ---------- AUTOHAUS (x = AX): el Porsche ----------
export function sportwagen(col = 0xc8ccd2, o = {}) { const g = new THREE.Group(); const b = new THREE.MeshPhysicalMaterial({ color: col, metalness: .6, roughness: .25, clearcoat: 1, clearcoatRoughness: .08 }), dk = mat(0x141418, { roughness: .5 }), gl = new THREE.MeshPhysicalMaterial({ color: 0x18222e, metalness: .3, roughness: .04, clearcoat: 1 });
  // silueta lateral de deportivo clásico (capó bajo, techo en caída, culata redonda), extruida a lo ancho
  const p = new THREE.Shape(); if (o.cabrio) { p.moveTo(-5.3, .55); p.lineTo(5.0, .55); p.bezierCurveTo(5.5, .6, 5.6, 1.3, 5.2, 1.55); p.bezierCurveTo(4.0, 1.85, 2.4, 1.9, 1.3, 2.0); p.lineTo(-4.4, 2.05); p.bezierCurveTo(-5.0, 2.0, -5.6, 1.2, -5.3, .55); } else { p.moveTo(-5.3, .55); p.lineTo(5.0, .55); p.bezierCurveTo(5.5, .6, 5.6, 1.3, 5.2, 1.55); p.bezierCurveTo(4.0, 1.85, 2.4, 1.9, 1.3, 2.05);
  p.bezierCurveTo(.6, 3.0, -.4, 3.15, -1.3, 3.0); p.bezierCurveTo(-2.8, 2.7, -4.6, 2.2, -5.3, 1.6); p.bezierCurveTo(-5.6, 1.2, -5.5, .7, -5.3, .55); }
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(p, { depth: 4.4, bevelEnabled: true, bevelThickness: .35, bevelSize: .3, bevelSegments: 4, curveSegments: 20 }), b); body.rotation.y = -PI / 2; body.position.x = 2.2; g.add(body);
  const w = new THREE.Shape(); w.moveTo(1.15, 2.1); w.bezierCurveTo(.55, 2.85, -.35, 2.98, -1.2, 2.86); w.bezierCurveTo(-2.3, 2.62, -3.4, 2.3, -3.9, 2.0); w.lineTo(1.15, 2.1);
  if (!o.cabrio) { const win = new THREE.Mesh(new THREE.ExtrudeGeometry(w, { depth: 4.0, bevelEnabled: true, bevelThickness: .4, bevelSize: .12, bevelSegments: 2, curveSegments: 16 }), gl); win.rotation.y = -PI / 2; win.position.x = 2.0; g.add(win); }
  for (const sx of [-1, 1]) { const hl = sphere(.5, glowM(0xfff6e0, 1.6), g, sx * 1.55, 1.55, 5.15, 16, 12); hl.scale.z = .45; box(1.3, .22, .2, glowM(0xd8101a, 1.1), .06, g, sx * 1.35, 1.75, -5.55);
    for (const sz of [-1, 1]) { const wh = cyl(.95, .95, .7, dk, 20, g, sx * 2.3, .95, sz * 3.35); wh.rotation.z = PI / 2; const rim = cyl(.6, .6, .74, mat(0xd8d8de, { metalness: 1, roughness: .2 }), 5, g, sx * 2.32, .95, sz * 3.35); rim.rotation.z = PI / 2; } }
  if (o.cabrio) { const sm = mat(0x7a2a1a, { roughness: .6 }); for (const sx of [-1, 1]) { box(1.6, .5, 1.8, sm, .2, g, sx * .95, 2.0, -.6); box(1.6, 1.7, .5, sm, .2, g, sx * .95, 2.8, -1.6); } const ws = box(4.2, 1.2, .1, gl, .05, g, 0, 2.6, 1.4); ws.rotation.x = -.5; box(4.4, .12, .14, mat(0xd8d8de, { metalness: 1, roughness: .2 }), .04, g, 0, 3.2, 1.1); cyl(.5, .5, .1, mat(0x1a1a1a), 16, g, -.9, 2.7, .7).rotation.x = -1.1; }
  box(3.4, .2, .3, mat(0x2a2a2e), .05, g, 0, .85, 5.3); box(2.6, .12, .6, b, .05, g, 0, 2.05, -5.0);   // rejilla y alerón
  const plate = textPlane(1.8, .45, 140, 34, (c, w_, h) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w_, h); c.fillStyle = '#1a4ab8'; c.fillRect(0, 0, 12, h); c.fillStyle = '#111'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('S·W 911', w_ / 2 + 6, h / 2 + 1); }); plate.position.set(0, 1.05, 5.62); g.add(plate);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
export function autohaus(scene) { const g = new THREE.Group(); g.position.x = AX; scene.add(g);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshStandardMaterial({ map: T_.marble.map, normalMap: T_.marble.normalMap, color: 0xf4f4f6, roughness: .25, metalness: .1 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; g.add(fl);
  const wall = mat(0xf4f4f6, { roughness: .5 }); box(90, 22, 1, wall, 0, g, 0, 11, -24); box(1, 22, 50, wall, 0, g, -45, 11, 0); box(1, 22, 50, wall, 0, g, 45, 11, 0); box(90, 1, 50, mat(0xe8e8ea), 0, g, 0, 22, 0);
  const sg = textPlane(30, 4, 900, 120, (c, w, h) => { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.font = `700 84px ${FONT}`; c.fillStyle = '#e8c860'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PORSCHE ZENTRUM', w / 2, h / 2 + 4); }, .5); sg.position.set(0, 15, -23.4); g.add(sg);
  for (let i = -3; i <= 3; i++) { const l = box(6, .3, 2, glowM(0xffffff, 1.6), 0, g, i * 12, 21.6, -4); l.userData.noOutline = true; }
  const P = sportwagen(0xd8dce2); P.position.set(0, 0, -6); P.rotation.y = .5; g.add(P); const tr = cyl(9, 9, .3, mat(0x2a2a30, { roughness: .2, metalness: .6 }), 40, g, 0, .15, -6);
  const P2 = sportwagen(0xe8c020); P2.position.set(-26, 0, -12); P2.rotation.y = .9; g.add(P2); const P3 = sportwagen(0x1a1a1e); P3.position.set(26, 0, -12); P3.rotation.y = -.9; g.add(P3);
  for (const x of [-38, 38]) { const pl = G(g, x, 0, 8); cyl(1.4, 1.2, 2.6, mat(0xf4f4f4), 12, pl, 0, 1.3, 0); sphere(2.2, mat(0x3a8a3a, { roughness: 1 }), pl, 0, 4, 0, 10, 8); }
  shade(g); return { g, P, tr }; }

// ---------- atrezo ----------
export function taschenuhr() { const g = new THREE.Group(); const gold = GOLD();
  const caseM = cyl(1, 1, .36, gold, 40, g, 0, 0, 0); caseM.rotation.x = PI / 2;
  const face = uhrBlatt(.86, { glow: .25 }); face.position.z = .19; g.add(face);
  const crown = cyl(.18, .18, .3, gold, 12, g, 0, 1.12, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(.3, .07, 8, 18), gold); ring.position.set(0, 1.45, 0); g.add(ring);
  const lidP = G(g, -1, 0, .2); const lid = cyl(1, 1, .14, gold, 40, lidP, 1, 0, .04); lid.rotation.x = PI / 2; const eng = new THREE.Mesh(new THREE.RingGeometry(.4, .8, 32), new THREE.MeshStandardMaterial({ color: 0xffd860, metalness: 1, roughness: .35 })); eng.position.set(1, 0, .12); lidP.add(eng);
  // cadena
  const pts = []; for (let i = 0; i <= 16; i++) { const k = i / 16; pts.push(V(Math.sin(k * PI) * .9, 1.5 + k * 2.4, -Math.sin(k * PI * 2) * .2)); }
  const ch = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .05, 6, false), gold); g.add(ch);
  g.userData.lid = lidP; g.userData.face = face; g.traverse(m => m.userData.noOutline = true); return g; }
export function katze() { const g = new THREE.Group(); const fur = mat(0x5a5a62, { roughness: .95 }), wh = mat(0xf4f4f4, { roughness: .95 }), pink = mat(0xf0a0b0);
  const body = box(1.6, 1.2, 2.6, fur, .45, g, 0, 1.15, 0); box(1.2, .9, 1.4, wh, .35, g, 0, .95, .7);
  const head = G(g, 0, 2.0, 1.45); box(1.4, 1.15, 1.15, fur, .45, head, 0, 0, 0); box(.9, .5, .3, wh, .2, head, 0, -.25, .5);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.3, .55, 4), fur); e.position.set(s * .42, .7, 0); e.rotation.y = PI / 4; head.add(e); const ei = new THREE.Mesh(new THREE.ConeGeometry(.16, .35, 4), pink); ei.position.set(s * .42, .68, .1); ei.rotation.y = PI / 4; head.add(ei);
    const eye = sphere(.15, mat(0x9ad040, { roughness: .2, emissive: 0x2a4a00, emissiveIntensity: .3 }), head, s * .3, .12, .58, 10, 8); const pu = box(.06, .22, .05, mat(0x111111), 0, head, s * .3, .12, .72);
    for (let k = 0; k < 2; k++) { const w = box(.6, .025, .025, mat(0xffffff), 0, head, s * .6, -.2 - k * .1, .55); w.rotation.z = s * (.1 - k * .2); } }
  sphere(.09, pink, head, 0, -.08, .62, 8, 6);
  const legs = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = G(g, sx * .5, .7, sz * .85); box(.42, .8, .42, fur, .15, l, 0, -.3, 0); box(.46, .3, .5, wh, .12, l, 0, -.62, .04); legs.push(l); }
  const tail = []; let par = G(g, 0, 1.4, -1.3); for (let i = 0; i < 6; i++) { const s = G(par, 0, 0, i ? -.38 : 0); box(.26, .26, .42, i > 4 ? wh : fur, .12, s, 0, 0, -.2); tail.push(s); par = s; }
  g.userData = { head, tail, legs, body }; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
export function zettel(text = 'NEIN') { return textPlane(1.4, 1.1, 256, 200, (c, w, h) => { c.fillStyle = '#fff6a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8c868'; for (let y = 40; y < h; y += 34) { c.beginPath(); c.moveTo(10, y); c.lineTo(w - 10, y); c.stroke(); }
  c.fillStyle = '#c81a2a'; c.font = `700 86px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(w / 2, h / 2 + 6); c.rotate(-.08); c.fillText(text, 0, 0); c.restore(); c.strokeStyle = '#c81a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(40, h - 32); c.lineTo(w - 40, h - 40); c.stroke(); }); }
export function goldbarren() { const g = new THREE.Group(); const m = GOLD(); const shp = new THREE.Shape(); shp.moveTo(-1, 0); shp.lineTo(1, 0); shp.lineTo(.8, .6); shp.lineTo(-.8, .6); shp.lineTo(-1, 0);
  const geo = new THREE.ExtrudeGeometry(shp, { depth: 1.0, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 1 }); const b = new THREE.Mesh(geo, m); b.position.z = -.5; g.add(b);
  const st = textPlane(.9, .3, 128, 40, (c, w, h) => { c.fillStyle = '#e8b830'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a5a10'; c.font = `700 26px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NEIN', w / 2, h / 2 + 1); }); st.rotation.x = -PI / 2 + .32; st.position.set(0, .63, 0); g.add(st); g.traverse(o => o.userData.noOutline = true); return g; }
export function teller(food = 'spinat') { const g = new THREE.Group(); cyl(1.3, 1.1, .16, mat(0xffffff, { roughness: .2 }), 24, g, 0, .08, 0);
  if (food === 'spinat') { for (let i = 0; i < 9; i++) { const s = sphere(.38, mat(i % 2 ? 0x2a6a1a : 0x3a7a22, { roughness: .6 }), g, Math.cos(i * 1.7) * .45, .3, Math.sin(i * 1.7) * .45, 8, 6); s.scale.y = .5; } }
  else { for (let i = 0; i < 2; i++) { const w = cyl(.2, .2, 1.4, mat(0xb85a2a, { roughness: .5 }), 10, g, -.25 + i * .5, .3, 0); w.rotation.x = PI / 2; } sphere(.3, mat(0xe8c020), g, .6, .25, .5, 8, 6).scale.y = .4; }
  return g; }
export function zahnbuerste() { const g = new THREE.Group(); box(.18, 2.0, .14, mat(0x2ab8e8, { roughness: .3 }), .06, g, 0, 0, 0); box(.22, .5, .2, mat(0xf4f4f4, { roughness: .8 }), .04, g, 0, .9, .12); box(.18, .3, .12, mat(0x7ad8ff), .04, g, 0, .9, .26); return g; }
export function heft() { const g = new THREE.Group(); const t = canvasTex(256, 180, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9ac4ec'; for (let y = 20; y < h; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.fillStyle = '#2a3a8a'; c.font = '700 26px serif'; c.fillText('7 × 8 = ?', 20, 44); c.fillText('12 : 4 = ?', 20, 80); c.fillText('9 + 15 = ?', 20, 116); c.strokeStyle = '#d82a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke(); });
  const p = new THREE.Mesh(new THREE.BoxGeometry(2.6, .1, 1.8), [mat(0x2a6ad8), mat(0x2a6ad8), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), mat(0x2a6ad8), mat(0x2a6ad8), mat(0x2a6ad8)]); g.add(p); return g; }
export function dusche() { const g = new THREE.Group(); const ch = mat(0xd8d8de, { metalness: 1, roughness: .15 }); cyl(.08, .08, 9, ch, 8, g, 0, 4.5, 0); const hd = cyl(.8, .5, .3, ch, 18, g, 0, 9, .9); hd.rotation.x = .5; box(.1, .1, 1, ch, 0, g, 0, 9, .4);
  const tr = new THREE.Mesh(new THREE.PlaneGeometry(6, 9), new THREE.MeshStandardMaterial({ color: 0xbfe4f4, transparent: true, opacity: .18, roughness: 0, metalness: .4, side: THREE.DoubleSide })); tr.position.set(0, 4.5, 3); tr.userData.noOutline = true; g.add(tr); return g; }
// la cifra NEIN sobre la cabeza (se dibuja en 2D en main.js); aquí solo el halo dorado de las chispas
export function funkenPool(scene, n = 160) { const tex = canvasTex(64, 64, (c, w, h) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,250,210,1)'); g.addColorStop(.3, 'rgba(255,214,80,.9)'); g.addColorStop(1, 'rgba(255,170,20,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const S = Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.visible = false; s.userData.noOutline = true; scene.add(s); return s; });
  return { S, hide() { for (const s of S) s.visible = false; },
    // chispas que vuelan de a → b en arco (k0 = retraso), t en segundos desde el inicio
    arc(i0, n, a, b, t, o = {}) { const r = RNG(o.seed ?? 7); for (let i = 0; i < n; i++) { const s = S[i0 + i]; if (!s) break; const d = r() * (o.spread ?? .8), v = .6 + r() * .6, k = (t - d) * v; const ox = (r() - .5) * (o.w ?? 3), oy = (r() - .5) * (o.w ?? 3) * .6, oz = (r() - .5) * (o.w ?? 3);
        if (k < 0 || k > 1.15) continue; const kk = Math.min(1, k); s.visible = true; s.position.set(a.x + (b.x - a.x) * kk + ox * Math.sin(kk * PI), a.y + (b.y - a.y) * kk + (o.h ?? 6) * Math.sin(kk * PI) + oy, a.z + (b.z - a.z) * kk + oz * Math.sin(kk * PI)); const sc = (o.size ?? .9) * (.6 + r() * .6) * (k > 1 ? (1.15 - k) / .15 : 1); s.scale.set(sc, sc, 1); } },
    // nube de chispas que rodea un punto (lluvia dorada que cae)
    halo(i0, n, c, t, o = {}) { const r = RNG(o.seed ?? 3); for (let i = 0; i < n; i++) { const s = S[i0 + i]; if (!s) break; const a = r() * PI * 2, rr = (o.r ?? 2) * (.4 + r() * .6), ph = (t * (o.speed ?? .5) + r()) % 1; s.visible = true;
        s.position.set(c.x + Math.cos(a + t * .8) * rr, c.y + (o.h ?? 4) * (1 - ph), c.z + Math.sin(a + t * .8) * rr); const sc = (o.size ?? .5) * (.5 + r() * .7) * Math.sin(PI * ph); s.scale.set(sc, sc, 1); } } }; }
