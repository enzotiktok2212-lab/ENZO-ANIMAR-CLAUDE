// FENSTER — mundo propio: LINDENBACH, pueblo alemán de entramado (Fachwerk) con aguilones a la calle, contraventanas de colores,
// jardineras con geranios, calle de adoquín, la Dorflinde con banco, el pozo, la iglesia al fondo y colinas con bosque.
// La casa de Linus (x = 0, z = -16, mira a +z) tiene LA VENTANA arriba en el centro, hueca, con su cuarto detrás (se ve a Linus dentro).
// Además: FREIBAD (FBX), BOLZPLATZ (BZX), el CUARTO de Linus (ZX, con la ventana al pueblo), el PASILLO con la puerta de casa (KX)
// y el FELD (FDX): granero rojo (Blender), valla de tablas con el AGUJERO, maizal (maíz de Blender instanciado), el camino secreto,
// la linde del bosque y el HOCHSITZ (Blender).
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { pbrMat } from '../recursos/recursos.js';
import { WINM, WINM2, LAMPM, glowM, shade, laterne, linde, bank } from './uwelt.js';
import { freibad as freibadA, bike } from './asets.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const FBX = 1500, BZX = 2500, ZX = 3500, KX = 4500, FDX = 5500;
let M_ = null; const GL = {};
const tint = (m, c) => { const n = m.clone(); n.color.setHex(c); return n; };
const loader = new GLTFLoader();
const glb = url => new Promise((ok, ko) => loader.load(url, g => ok(g.scene), undefined, ko));
export async function cargarDorf() {
  const P = (n, r, o) => pbrMat(n, r, o);
  const [plaster, beam, roof, cob, pave, grass, door, stone, plank, plankR, bark, parq, wallp, dirt, field, tiles] = await Promise.all([
    P('white_stucco', 2), P('medieval_wood', 1, { color: 0x6a4a34 }), P('clay_roof_tiles', 3, { color: 0xd8826a }), P('cobblestone_floor_08', 26), P('square_pavers', 30), P('leafy_grass', 18),
    P('rough_pine_door', 1), P('stone_wall_04', 2), P('weathered_planks', 1, { color: 0xb09070 }), P('weathered_planks', 1, { color: 0xc8a888 }), P('pine_bark', 1), P('herringbone_parquet', 5),
    P('painted_plaster_wall', 2, { color: 0xd8ecf4 }), P('park_dirt', 8), P('sparse_grass', 20), P('floor_tiles_06', 6)]);
  M_ = { plaster, beam, roof, cob, pave, grass, door, stone, plank, plankR, bark, parq, wallp, dirt, field, tiles };
  for (const k of ['hochsitz', 'scheune', 'mais', 'fernglas']) GL[k] = await glb(`./modelos/${k}.glb`);
  const kit = n => glb(`./recursos/roblox/kits/kaykit-furniture/${n}.gltf`);
  for (const n of ['bed_single_A', 'shelf_B_large_decorated', 'table_medium', 'chair_A_wood', 'rug_rectangle_stripes_A', 'lamp_table', 'cabinet_medium_decorated', 'pictureframe_large_A', 'book_set', 'pillow_A']) GL[n] = await kit(n);
  // materiales de los modelos de Blender → PBR (el color de vértice da el tono de cada tabla)
  const pbrFor = { corteza: [bark, 0xb8a088], tablas: [plank, 0xd8c0a0], techo_tablas: [plank, 0x8a7a6a], tablas_rojas: [plankR, 0xd04838], tejas: [roof, 0xd88a70], piedra: [stone, 0xd8d0c8], blanco: [null, 0xf4f0e8] };
  for (const k of ['hochsitz', 'scheune']) GL[k].traverse(o => { if (!o.isMesh) return; const n = o.material.name, p = pbrFor[n];
    if (p) { const m = p[0] ? p[0].clone() : mat(p[1], { roughness: .7 }); if (p[0]) m.color.setHex(p[1]); m.vertexColors = true; o.material = m; } else o.material.vertexColors = true; o.castShadow = o.receiveShadow = true; });
  GL.mais.traverse(o => { if (o.isMesh) { o.material.vertexColors = true; o.material.side = THREE.DoubleSide; o.material.roughness = .75; } });
  return M_; }
const WHITE = () => mat(0xf6f2ea, { roughness: .6 });
function sign(text, w, h, bg, fg, o = {}) { return textPlane(w, h, Math.round(w * 64), Math.round(h * 64), (c, cw, ch) => { c.fillStyle = bg; c.fillRect(0, 0, cw, ch); if (o.border) { c.strokeStyle = o.border; c.lineWidth = ch * .08; c.strokeRect(ch * .06, ch * .06, cw - ch * .12, ch - ch * .12); }
  c.fillStyle = fg; c.font = `700 ${ch * (o.fs ?? .55)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch / 2); }, .1); }
export const PLASTERS = [0xfff4dc, 0xf8dcd0, 0xfaf0c4, 0xf4f4ee, 0xdcecd8, 0xf0dcc0, 0xe4e8f4];
const SHUT = [0x2a6a4a, 0x2a4a8a, 0x8a2a2a, 0x3a7a8a, 0x5a3a2a];
const FLOW = [0xe8203a, 0xff6a9a, 0xffffff, 0xff8a2a, 0xd82a8a];
// ---------- ventana con contraventanas y jardinera ----------
function fenster(p, x, y, z, o = {}) { const g = G(p, x, y, z); const ww = o.w ?? 1.9, wh = o.h ?? 2.3, fr = WHITE();
  box(ww + .5, .25, .55, mat(0xd8d0c0, { roughness: .8 }), .04, g, 0, -wh / 2 - .15, .25);
  box(ww + .3, wh + .3, .2, fr, .03, g, 0, 0, .04); if (!o.hollow) box(ww, wh, .12, o.dim ? WINM2 : WINM, 0, g, 0, 0, .08);
  box(.1, wh, .1, fr, 0, g, 0, 0, .2); box(ww, .1, .1, fr, 0, g, 0, wh * .18, .2);
  if (o.shut != null) for (const s of [-1, 1]) { const sh = G(g, s * (ww / 2 + .15), 0, .12); const sm = mat(o.shut, { roughness: .55 }); box(ww * .52, wh + .1, .12, sm, .03, sh, s * ww * .26, 0, 0); for (let k = 0; k < 6; k++) box(ww * .44, .08, .06, tint(sm, new THREE.Color(o.shut).multiplyScalar(.75).getHex()), 0, sh, s * ww * .26, -wh * .4 + k * wh * .16, .08); }
  if (o.flowers !== false) { box(ww + .2, .5, .6, mat(0x7a4a2a, { roughness: .8 }), .06, g, 0, -wh / 2 - .05, .55); const r = RNG(Math.round(x * 7 + y * 3 + z));
    for (let i = 0; i < 9; i++) { const b = sphere(.2 + r() * .08, mat(0x3a7a2a, { roughness: .9 }), g, -ww / 2 + .15 + i * ww / 8.5, -wh / 2 + .3, .6 + (r() - .5) * .2, 6, 5); sphere(.15, mat(FLOW[(o.fc ?? i) % FLOW.length], { roughness: .6 }), g, b.position.x, -wh / 2 + .52 + r() * .12, .7, 6, 5); } }
  return g; }
// ---------- casa de entramado (aguilón a la calle: el frente mira a +z en local) ----------
export function fachwerk(p, x, z, ry, o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = o.w ?? 14, d = o.d ?? 13, h1 = 5.4, h2 = 5.0, rh = w * .62, ov = .35;
  const pm = tint(M_.plaster, o.pl ?? PLASTERS[0]), bm = M_.beam, F = d / 2;
  // planta baja (piedra abajo, enlucido) y planta alta un poco volada
  box(w + .3, 1.0, d + .3, M_.stone, .05, g, 0, .5, 0);
  const ownWin = o.own; // hueco de LA VENTANA
  if (!ownWin) { box(w, h1 - 1, d, pm, 0, g, 0, 1 + (h1 - 1) / 2, 0); box(w + ov * 2, h2, d + ov * 2, pm, 0, g, 0, h1 + h2 / 2, 0); }
  else { box(w, h1 - 1, d - .6, pm, 0, g, 0, 1 + (h1 - 1) / 2, -.3); box(w + ov * 2, h2, d + ov * 2 - 1, pm, 0, g, 0, h1 + h2 / 2, -.5);
    // fachada delantera de la planta alta con el hueco de la ventana (3,4 × 2,8), y el cuarto de Linus detrás (nicho cálido)
    const fz = F + ov - .25; const WW = 3.4, WH = 2.8, wy = h1 + h2 * .5; const fw = (w + ov * 2 - WW) / 2;
    for (const s of [-1, 1]) box(fw, h2, .5, pm, 0, g, s * (WW / 2 + fw / 2), h1 + h2 / 2, fz); box(WW, (h2 - WH) / 2, .5, pm, 0, g, 0, h1 + (h2 - WH) / 4, fz); box(WW, (h2 - WH) / 2, .5, pm, 0, g, 0, h1 + h2 - (h2 - WH) / 4, fz);
    const room = G(g, 0, h1, fz - 3.2); box(7, .2, 6, M_.parq, 0, room, 0, .1, 0); box(7, h2, .2, tint(M_.wallp, 0xd8e8f8), 0, room, 0, h2 / 2, -3); for (const s of [-1, 1]) box(.2, h2, 6, tint(M_.wallp, 0xd8e8f8), 0, room, s * 3.5, h2 / 2, 0);
    box(7, .2, 6, mat(0xf8f4ec), 0, room, 0, h2, 0); const pst = textPlane(1.6, 2.1, 128, 168, (c, cw, ch) => { c.fillStyle = '#2a3a8a'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(cw / 2, ch * .4, 34, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 22px ${FONT}`; c.textAlign = 'center'; c.fillText('ABENTEUER', cw / 2, ch * .85); }, .1); pst.position.set(-2, 3, -2.88); room.add(pst);
    const RL = new THREE.PointLight(0xffd8a8, 18, 14, 1.6); RL.position.set(0, 3.8, -.5); room.add(RL); g.userData.roomLight = RL; g.userData.room = room;
    const fr = WHITE(); box(WW + .3, .3, .7, fr, .04, g, 0, wy - WH / 2 - .1, fz + .2); box(WW + .3, .3, .5, fr, .04, g, 0, wy + WH / 2 + .1, fz + .1); for (const s of [-1, 1]) box(.3, WH + .4, .5, fr, .04, g, s * (WW / 2 + .1), wy, fz + .1);
    g.userData.mullion = box(.14, WH, .14, fr, 0, g, 0, wy, fz + .32);   // parteluz
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transmission: 0, transparent: true, opacity: .07, metalness: 0 })); glass.position.set(0, wy, fz + .3); glass.userData.noOutline = true; g.add(glass); g.userData.glass = glass;
    for (const s of [-1, 1]) { const sh = G(g, s * (WW / 2 + 1.05), wy, fz + .35); const sm = mat(0x2a6a4a, { roughness: .55 }); box(1.8, WH + .2, .12, sm, .03, sh, 0, 0, 0); for (let k = 0; k < 7; k++) box(1.5, .08, .06, mat(0x1e4e36), 0, sh, 0, -WH * .42 + k * WH * .14, .08); }
    const fb = G(g, 0, wy - WH / 2 - .2, fz + .75); box(WW + .3, .55, .6, mat(0x7a4a2a, { roughness: .8 }), .06, fb, 0, 0, 0); for (let i = 0; i < 10; i++) { sphere(.22, mat(0x3a7a2a, { roughness: .9 }), fb, -WW / 2 + .2 + i * WW / 9.5, .35, 0, 6, 5); sphere(.17, mat(FLOW[i % 2 ? 0 : 1], { roughness: .6 }), fb, -WW / 2 + .2 + i * WW / 9.5, .58, .12, 6, 5); }
    for (const s of [-1, 1]) { const c_ = box(.7, WH * .95, .08, mat(0xf4e8c8, { roughness: 1 }), .02, g, s * (WW / 2 - .45), wy, fz - .15); }
    g.userData.win = V(0, wy, fz); g.userData.winTop = V(0, wy, fz); }
  // vigas: solera, durmiente, cumbrera de planta, postes, riostras y cruces de San Andrés en el frente y los laterales
  const fz2 = F + ov + .02, sz = w / 2 + ov + .02;
  const beamF = (x0, y0, x1, y1, t = .34) => { const L = Math.hypot(x1 - x0, y1 - y0); const b = box(L + t * .5, t, .16, bm, .02, g, (x0 + x1) / 2, (y0 + y1) / 2, fz2); b.rotation.z = Math.atan2(y1 - y0, x1 - x0); return b; };
  const beamS = (s, z0, y0, z1, y1, t = .34) => { const L = Math.hypot(z1 - z0, y1 - y0); const b = box(.16, t, L + t * .5, bm, .02, g, s * sz, (y0 + y1) / 2, (z0 + z1) / 2); b.rotation.x = -Math.atan2(y1 - y0, z1 - z0); return b; };
  const W2 = w / 2 + ov; beamF(-W2, h1 + .15, W2, h1 + .15, .42); beamF(-W2, h1 + h2 - .1, W2, h1 + h2 - .1, .42); beamF(-W2, h1 + h2 * .25, W2, h1 + h2 * .25, .26);
  const cols = [-W2 + .15, -w * .27, -w * .1, w * .1, w * .27, W2 - .15]; for (const cx of cols) beamF(cx, h1, cx, h1 + h2, .32);
  // cruces bajo las ventanas de arriba y riostras en los extremos
  for (const [a, b] of [[cols[0], cols[1]], [cols[4], cols[5]]]) { beamF(a, h1 + .2, b, h1 + h2 - .2, .26); beamF(b, h1 + .2, a, h1 + h2 - .2, .26); }
  if (!ownWin) { beamF(cols[2], h1 + .2, cols[3], h1 + h2 * .25, .22); beamF(cols[3], h1 + .2, cols[2], h1 + h2 * .25, .22); }
  for (const s of [-1, 1]) { const Z2 = d / 2 + ov; beamS(s, -Z2, h1 + .15, Z2, h1 + .15, .42); beamS(s, -Z2, h1 + h2 - .1, Z2, h1 + h2 - .1, .42); for (let k = 0; k <= 4; k++) { const zz = -Z2 + .15 + k * (2 * Z2 - .3) / 4; beamS(s, zz, h1, zz, h1 + h2, .3); } beamS(s, -Z2 + .2, h1 + .2, -Z2 / 2, h1 + h2 - .2, .24); beamS(s, Z2 - .2, h1 + .2, Z2 / 2, h1 + h2 - .2, .24); }
  // aguilón con vigas
  const top = h1 + h2, gw = w / 2 + ov + .2; const sh = new THREE.Shape(); sh.moveTo(-gw, 0); sh.lineTo(gw, 0); sh.lineTo(0, rh); sh.closePath();
  for (const s of [-1, 1]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(sh), pm); gm.position.set(0, top, s * (d / 2 + ov)); if (s < 0) gm.rotation.y = PI; g.add(gm); }
  beamF(0, top, 0, top + rh - .4, .3); beamF(-gw * .5, top, -gw * .5, top + rh * .5, .28); beamF(gw * .5, top, gw * .5, top + rh * .5, .28); beamF(-gw * .5, top + .1, 0, top + rh * .5, .22); beamF(gw * .5, top + .1, 0, top + rh * .5, .22); beamF(-gw * .5, top + rh * .5, gw * .5, top + rh * .5, .26);
  fenster(g, 0, top + rh * .25, fz2 - .05, { w: 1.2, h: 1.4, dim: 1, flowers: false });
  // tejado (cumbrera a lo largo de z) con alero
  const sl = Math.hypot(gw + 1, rh), an = Math.atan2(rh, gw); for (const s of [-1, 1]) { const r = box(sl + .6, .4, d + ov * 2 + 2.2, M_.roof, .08, g, s * (gw + 1) / 2 - s * .3, top + rh / 2 - .1, 0); r.rotation.z = -s * an; }
  box(.7, .5, d + ov * 2 + 2.4, tint(M_.roof, 0xa85a48), .1, g, 0, top + rh + .05, 0);
  box(1.3, 3.2, 1.3, tint(M_.stone, 0xb87a5a), .05, g, w * .22, top + rh * .55, -d * .2); box(1.6, .3, 1.6, mat(0x3a3a3a), .04, g, w * .22, top + rh * .55 + 1.7, -d * .2);
  // ventanas
  const shut = o.shut ?? SHUT[(o.seed ?? 0) % SHUT.length];
  if (!ownWin) for (const cx of [-w * .185, w * .185]) fenster(g, cx, h1 + h2 * .55, fz2 + .02, { shut, fc: (o.seed ?? 0) + (cx > 0 ? 1 : 0), dim: 1 });
  else for (const cx of [-w * .36, w * .36]) fenster(g, cx, h1 + h2 * .55, fz2 + .02, { w: 1.3, shut: 0x2a6a4a, fc: 1, dim: 1 });
  for (const cx of [-w * .3, w * .28]) if (Math.abs(cx - (o.dx ?? 0)) > 2.5) fenster(g, cx, 3.2, F + .02, { shut, w: 1.7, h: 2.0, fc: (o.seed ?? 0) + 2 });
  for (const s of [-1, 1]) for (const zz of [-d * .25, d * .25]) { const f = fenster(g, s * (w / 2 + ov + .02), h1 + h2 * .55, zz, { shut, w: 1.6, h: 2, flowers: false, dim: 1 }); f.rotation.y = s * PI / 2; }
  // puerta (pivote para abrirla) con arco, escalón y farolillo; detrás un zaguán oscuro
  const dx = o.dx ?? 0; const dg = G(g, dx, 0, F); box(2.9, 4.3, .3, tint(M_.stone, 0xd8d0c4), .05, dg, 0, 3.1, .02); box(3.8, .4, 1.6, M_.stone, .05, dg, 0, .2, .9);
  const dark = box(2.3, 3.6, .4, mat(0x2a1e16, { roughness: 1 }), 0, dg, 0, 2.9, -.1); const door = G(dg, -1.15, 1.1, .18);
  box(2.3, 3.6, .18, tint(M_.door, o.doorC ?? [0x8a4a2a, 0x2a5a3a, 0x2a3a6a, 0x7a2a2a][(o.seed ?? 0) % 4]), .04, door, 1.15, 1.8, 0); sphere(.12, mat(0xd8b040, { metalness: 1, roughness: .25 }), door, 2.0, 1.8, .14, 8, 6);
  for (let k = 0; k < 2; k++) box(1.6, .1, .06, mat(0x2a1a10), 0, door, 1.15, 1 + k * 1.8, .12);
  const lamp = sphere(.28, LAMPM, dg, 1.9, 4.2, .4, 10, 8); g.userData.door = door; g.userData.doorPos = V(dx, 0, F + 1.5);
  // nº de casa
  const hn = sign(String(o.nr ?? 3), .7, .7, '#f4f0e6', '#2a3a6a', { fs: .62, border: '#2a3a6a' }); hn.position.set(dx + 1.9, 3.4, F + .08); g.add(hn);
  g.userData.H = top + rh; return shade(g); }
// ---------- jardín delantero con valla de madera, flores, bancal, bici ----------
function vorgarten(p, x, z, ry, seed, o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const r = RNG(seed); const W_ = o.w ?? 15;
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(W_, 5), M_.grass); gr.rotation.x = -PI / 2; gr.position.set(0, .05, 0); gr.receiveShadow = true; g.add(gr);
  box(2.6, .1, 5, tint(M_.pave, 0xd8ccb8), .02, g, o.dx ?? 0, .08, 0);
  const pk = mat([0xf4efe4, 0x8a6a4a, 0x5a8aa8][seed % 3], { roughness: .7 });
  for (let i = -W_ / 2 + .3; i <= W_ / 2 - .3; i += .5) { if (Math.abs(i - (o.dx ?? 0)) < 1.5) continue; box(.24, 1.3, .1, pk, .03, g, i, .65, 2.4); }
  for (const yy of [.4, 1.0]) for (const s of [-1, 1]) box(W_ / 2 - 1.5, .12, .08, pk, 0, g, s * (W_ / 4 + .75) + (o.dx ?? 0) * 0, yy, 2.32);
  for (let i = 0; i < 12; i++) { const fx = (i < 6 ? -W_ / 2 + 1 : 1.8) + (i % 6) * (W_ / 2 - 2.6) / 6, fz = -1.5 + r() * 2.6; sphere(.5 + r() * .25, mat([0x3a7a32, 0x4a8a3a][i % 2], { roughness: .95 }), g, fx, .45, fz, 8, 6).scale.y = .7; for (let k = 0; k < 3; k++) sphere(.16, mat(FLOW[(i + k + seed) % FLOW.length], { roughness: .6 }), g, fx + (r() - .5) * .7, .8, fz + (r() - .5) * .7, 6, 5); }
  if (seed % 3 === 1) { const b = bike(g, [0x2ab86a, 0xd8323a, 0x2a6ad8][seed % 3], .5); b.position.set(W_ / 2 - 2.5, 0, 1.9); b.rotation.y = PI / 2; }
  return shade(g); }
function zaun(p, x0, x1, z, o = {}) { const g = G(p); const pk = mat(o.col ?? 0x8a6a4a, { roughness: .8 }); for (let x = x0; x <= x1; x += .55) box(.26, 1.4, .1, pk, .03, g, x, .7, z); for (const yy of [.4, 1.05]) box(x1 - x0, .12, .08, pk, 0, g, (x0 + x1) / 2, yy, z - .08); return g; }
function baum(p, x, z, s = 1, seed = 1, col) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); const bark = mat(0x5a4632, { roughness: 1 }); cyl(.45, .65, 6, bark, 9, g, 0, 3, 0);
  const lc = col ?? [0x3f8a32, 0x4f9a3a, 0x357a2c, 0x5aa840]; for (let i = 0; i < 8; i++) { const a = r() * PI * 2, dd = r() * 2.2; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8 + r() * 1.1, 2), mat(lc[i % lc.length], { roughness: .9 })); b.position.set(Math.cos(a) * dd, 6.8 + r() * 3, Math.sin(a) * dd); g.add(b); } return shade(g); }
function tanne(p, x, z, s = 1, seed = 1) { const g = G(p, x, 0, z); g.scale.setScalar(s); const r = RNG(seed); cyl(.35, .5, 3, mat(0x4a3424, { roughness: 1 }), 7, g, 0, 1.5, 0);
  for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(3.2 - k * .55, 3.4, 9), mat([0x1f4a2a, 0x2a5a32, 0x234e2c][k % 3], { roughness: .95 })); c.position.y = 3 + k * 2.1; c.rotation.y = r() * 3; g.add(c); } return g; }
function brunnen(p, x, z) { const g = G(p, x, 0, z); cyl(2.6, 2.8, 1.6, M_.stone, 14, g, 0, .8, 0); const w = cyl(2.3, 2.3, .1, mat(0x3a6a8a, { roughness: .05, metalness: .2 }), 14, g, 0, 1.4, 0); w.userData.noOutline = true;
  for (const s of [-1, 1]) box(.4, 5.6, .4, M_.beam, .05, g, s * 2.2, 3, 0); box(5, .4, .5, M_.beam, .05, g, 0, 5.6, 0); const rf = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2, 4), M_.roof); rf.rotation.y = PI / 4; rf.position.y = 6.8; g.add(rf);
  cyl(.15, .15, 3.6, M_.beam, 6, g, 0, 4.8, 0).rotation.z = PI / 2; const eimer = cyl(.45, .35, .7, mat(0x6a5a4a, { roughness: .6, metalness: .5 }), 10, g, 0, 3.4, 0); return shade(g); }
function kirchturm(p, x, z) { const g = G(p, x, 0, z); const st = tint(M_.plaster, 0xf4efe0); box(12, 30, 12, st, 0, g, 0, 15, 0); for (const s of [-1, 1]) box(.3, 30, 12.2, M_.beam, 0, g, s * 6, 15, 0); box(12.6, .8, 12.6, mat(0xe8e0d0), .05, g, 0, 30.4, 0);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(8.6, 20, 4), mat(0x4a8a7a, { roughness: .45, metalness: .4 })); sp.rotation.y = PI / 4; sp.position.y = 41; g.add(sp); cyl(.15, .15, 4, mat(0xd8b040, { metalness: 1 }), 6, g, 0, 52.5, 0);
  const uhr = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), mat(0xf8f2dc, { roughness: .4 })); uhr.position.set(0, 24, 6.05); g.add(uhr); box(.2, 1.8, .1, mat(0x1a1a1a), 0, g, 0, 24.7, 6.15); box(1.4, .2, .1, mat(0x1a1a1a), 0, g, .6, 24, 6.15);
  box(24, 18, 34, st, 0, g, 0, 9, -23); for (const s of [-1, 1]) { const r = box(15, .5, 36, M_.roof, .05, g, s * 6.5, 21, -23); r.rotation.z = -s * .72; } return shade(g); }
// ---------- LINDENBACH (x = 0): calle de adoquín a lo largo de x; casas de entramado a ambos lados (las nuestras en z = -16 mirando a +z) ----------
export function dorf(scene) { const g = G(scene); const LAMPS = [], HS = {};
  const road = new THREE.Mesh(new THREE.PlaneGeometry(360, 10), M_.cob); road.rotation.x = -PI / 2; road.receiveShadow = true; g.add(road);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(360, 3), M_.pave); sw.rotation.x = -PI / 2; sw.position.set(0, .15, s * 6.5); sw.receiveShadow = true; g.add(sw); box(360, .25, .3, mat(0xb0aca4), .02, g, 0, .1, s * 5.05); }
  const gf = new THREE.Mesh(new THREE.PlaneGeometry(700, 500), M_.grass); gf.rotation.x = -PI / 2; gf.position.y = -.03; gf.receiveShadow = true; g.add(gf);
  const xs = [-64, -48, -32, -16, 0, 16, 32, 48, 64];
  xs.forEach((x, i) => { const own = x === 0; const h = fachwerk(g, x, -16, 0, { pl: own ? 0xfff2d4 : PLASTERS[(i + 2) % PLASTERS.length], seed: i, nr: 2 + i * 2, own, doorC: own ? 0x2a5a3a : undefined, dx: own ? -4.2 : 0 });
    vorgarten(g, x, -7.5 - 2.5, 0, i + 3, { dx: own ? -4.2 : 0 }); if (own) HS.unser = h; });
  xs.forEach((x, i) => { if (x === 0) { brunnen(g, 2, 16); linde(g, -6, 17, 1.25, 7); bank(g, -6, 12.5, PI); return; } const h = fachwerk(g, x, 16, PI, { pl: PLASTERS[(i + 5) % PLASTERS.length], seed: i + 4, nr: 1 + i * 2 }); vorgarten(g, x, 10, PI, i + 11);
    if (x === 16) HS.hanna = h; });
  for (let x = -72; x <= 72; x += 18) { LAMPS.push(laterne(g, x + 9, -5.6, 0)); LAMPS.push(laterne(g, x, 5.6, PI)); }
  for (const l of LAMPS) l.traverse(o => { if (o.isMesh) o.userData.estorbo = true; });
  kirchturm(g, 40, -70);
  // segunda y tercera fila de tejados, árboles y colinas con bosque al fondo (que nunca quede vacío)
  for (let i = 0; i < 14; i++) { const x = -130 + i * 20 + (i % 2) * 6; fachwerk(g, x, -44 - (i % 3) * 4, 0, { pl: PLASTERS[i % PLASTERS.length], seed: i + 20, nr: 30 + i, w: 12 + (i % 3) * 2 }); fachwerk(g, x + 8, 44 + (i % 2) * 5, PI, { pl: PLASTERS[(i + 3) % PLASTERS.length], seed: i + 40, nr: 60 + i, w: 12 + (i % 2) * 2 }); }
  for (let i = 0; i < 26; i++) baum(g, -150 + i * 12 + (i % 3) * 3, -28 - (i % 4) * 2, 1 + (i % 3) * .15, i + 5);
  for (let i = 0; i < 26; i++) baum(g, -146 + i * 12, 28 + (i % 4) * 2, 1 + (i % 2) * .2, i + 60);
  for (let i = 0; i < 70; i++) { const r = RNG(i + 300); tanne(g, -220 + i * 6.5 + r() * 4, -110 - r() * 60, 1.4 + r() * .9, i); tanne(g, -220 + i * 6.5 + r() * 4, 100 + r() * 60, 1.4 + r() * .9, i + 99); }
  const hill = (x, z, r, h) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, PI * 2, 0, PI / 2), M_.field); m.scale.y = h / r; m.position.set(x, -1, z); m.receiveShadow = true; g.add(m); };
  hill(-120, -190, 120, 40); hill(80, -210, 140, 55); hill(220, -160, 110, 35); hill(-60, 200, 130, 40);
  // bicis aparcadas y cosas de pueblo
  for (const [x, z, c] of [[-24, 7.6, 0xffd23f], [26, -7.6, 0x2a6ad8]]) { const b = bike(g, c, .52); b.position.set(x, 0, z); b.rotation.y = PI / 2; }
  return { g: shade(g), LAMPS, HS }; }
// ---------- FREIBAD ----------
export function freibad(scene) { const F = freibadA(scene, FBX); F.g.traverse(o => { if (o.material && o.material.map && o.isMesh && o.geometry.parameters && o.geometry.parameters.width === 14 && o.geometry.parameters.height === 3) {
    o.material.map = canvasTex(700, 150, (c, w, h) => { c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.font = `700 76px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FREIBAD LINDENBACH', w / 2, h / 2 + 4); }); } }); return F; }
// ---------- BOLZPLATZ ----------
export function bolzplatz(scene) { const g = G(scene, BZX); const gr = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), M_.grass); gr.rotation.x = -PI / 2; gr.receiveShadow = true; g.add(gr);
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(56, 34), new THREE.MeshStandardMaterial({ map: canvasTex(512, 320, (c, w, h) => { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#4aa83a' : '#3e9a30'; c.fillRect(i * w / 10, 0, w / 10 + 1, h); } c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.moveTo(w / 2, 6); c.lineTo(w / 2, h - 6); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 45, 0, 7); c.stroke(); for (const s of [0, 1]) c.strokeRect(s ? w - 76 : 6, h / 2 - 70, 70, 140); }), roughness: .95 }));
  pitch.rotation.x = -PI / 2; pitch.position.y = .04; pitch.receiveShadow = true; g.add(pitch);
  const tor = (x, s) => { const t = G(g, x, 0, 0); const wm = mat(0xffffff, { roughness: .4 }); for (const z of [-4, 4]) cyl(.18, .18, 5, wm, 8, t, 0, 2.5, z); const cb = cyl(.18, .18, 8.4, wm, 8, t, 0, 5, 0); cb.rotation.x = PI / 2;
    const net = new THREE.Mesh(new THREE.PlaneGeometry(8, 5, 16, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: .7 })); net.rotation.y = s * PI / 2; net.position.set(s * 2.2, 2.5, 0); net.userData.noOutline = true; t.add(net);
    for (const z of [-4, 4]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 5, 5, 10), net.material); sd.position.set(s * 1.1, 2.5, z); t.add(sd); } t.userData.net = net; return t; };
  const T1 = tor(-28, -1), T2 = tor(28, 1);
  // valla de malla alrededor, banquillo, árboles y casas del pueblo detrás
  const fm = new THREE.MeshStandardMaterial({ color: 0x2a6a3a, wireframe: true, transparent: true, opacity: .5 }); for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(64, 4, 64, 4), fm); f.position.set(0, 2, s * 20); g.add(f); f.userData.noOutline = true; }
  for (let x = -32; x <= 32; x += 4) for (const s of [-1, 1]) cyl(.08, .08, 4.2, mat(0x2a6a3a), 6, g, x, 2.1, s * 20);
  bank(g, -10, -17.5, 0); bank(g, 10, -17.5, 0);
  for (let i = 0; i < 10; i++) { fachwerk(g, -90 + i * 20, -52 - (i % 2) * 6, 0, { pl: PLASTERS[i % PLASTERS.length], seed: i + 70, nr: 90 + i, w: 13 }); }
  for (let i = 0; i < 16; i++) baum(g, -80 + i * 11, -30 - (i % 3) * 3, 1.05, i + 140);
  for (let i = 0; i < 16; i++) baum(g, -80 + i * 11, 30 + (i % 3) * 3, 1.05, i + 180);
  const ball = G(g, 0, 0, 0); { const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; for (let i = 0; i < 12; i++) { const x = (i % 6) * w / 6 + (i < 6 ? 0 : w / 12), y = i < 6 ? h * .3 : h * .72; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; c.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); } c.fill(); } }); const b = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), new THREE.MeshStandardMaterial({ map: t, roughness: .4 })); b.castShadow = true; ball.add(b); }
  return { g: shade(g), T1, T2 }; }
export function fussball() { const g = new THREE.Group(); const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; for (let i = 0; i < 12; i++) { const x = (i % 6) * w / 6 + (i < 6 ? 0 : w / 12), y = i < 6 ? h * .3 : h * .72; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; c.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); } c.fill(); } });
  const b = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), new THREE.MeshStandardMaterial({ map: t, roughness: .4 })); b.castShadow = true; g.add(b); return g; }
// ---------- CUARTO de Linus (ZX): la ventana en la pared del fondo (z = -11) da al pueblo (casas reales fuera) ----------
export function zimmer(scene) { const g = G(scene, ZX); const W_ = 26, D = 22, Hh = 13; const wall = tint(M_.wallp, 0xcfe4f4);
  box(W_, .4, D, M_.parq, 0, g, 0, -.2, 0); box(W_, .4, D, mat(0xf8f4ec), 0, g, 0, Hh, 0); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2);
  // pared de la ventana con hueco (6 × 5,4) en el centro, a 3,4 del suelo
  const WW = 6, WH = 5.4, wy = 3.4 + WH / 2, fz = -D / 2; const sw = (W_ - WW) / 2;
  for (const s of [-1, 1]) box(sw, Hh, .4, wall, 0, g, s * (WW / 2 + sw / 2), Hh / 2, fz); box(WW, 3.4, .4, wall, 0, g, 0, 1.7, fz); box(WW, Hh - 3.4 - WH, .4, wall, 0, g, 0, Hh - (Hh - 3.4 - WH) / 2, fz);
  const fr = WHITE(); box(WW + .6, .4, 1.4, fr, .05, g, 0, 3.3, fz + .5); box(WW + .4, .3, .5, fr, .04, g, 0, wy + WH / 2 + .1, fz); for (const s of [-1, 1]) box(.3, WH, .5, fr, .04, g, s * (WW / 2 + .1), wy, fz); box(.2, WH, .2, fr, 0, g, 0, wy, fz); box(WW, .2, .2, fr, 0, g, 0, wy + WH * .2, fz);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .12 })); glass.position.set(0, wy, fz + .05); glass.userData.noOutline = true; g.add(glass);
  for (const s of [-1, 1]) { const c = box(1.8, Hh - 1.4, .2, mat(0x5a9ad8, { roughness: 1 }), .05, g, s * (WW / 2 + 1.3), (Hh - 1.4) / 2 + .7, fz + .6); cyl(.08, .08, WW + 6, mat(0xd8c8a8), 6, g, 0, Hh - .5, fz + .6).rotation.z = PI / 2; }
  // fuera: calle del pueblo vista desde arriba (casas, árboles, la linde del bosque, colinas)
  const out = G(g, 0, -6, fz - 4); const og = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), M_.grass); og.rotation.x = -PI / 2; og.position.set(0, 0, -150); out.add(og);
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(400, 9), M_.cob); rd.rotation.x = -PI / 2; rd.position.set(0, .05, -14); out.add(rd);
  for (let i = 0; i < 8; i++) fachwerk(out, -56 + i * 16, -32, 0, { pl: PLASTERS[(i + 1) % PLASTERS.length], seed: i + 50, nr: 11 + i * 2 });
  for (let i = 0; i < 8; i++) baum(out, -60 + i * 17, -6, 1.1, i + 90);
  for (let i = 0; i < 30; i++) tanne(out, -120 + i * 8, -80 - (i % 4) * 7, 1.6, i + 200);
  const kt = kirchturm(out, 46, -66); out.userData.estorbo = false; g.userData.out = out;
  // muebles (KayKit, escala ×2,6): cama, estantería (con los prismáticos), mesa con lámpara, silla, alfombra, cómoda, cuadro
  const K = (n, x, z, ry = 0, s = 2.6, y = 0) => { const o = GL[n].clone(true); o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); g.add(o); return o; };
  const bed = K('bed_single_A', -9.6, -3.4, PI / 2); K('pillow_A', -10.8, -3.4, PI / 2, 2.6, 1.3);
  const shelf = K('shelf_B_large_decorated', 11.6, -2, -PI / 2); const desk = K('table_medium', 8.4, 6.4, 0); K('chair_A_wood', 8.4, 9.0, PI); K('lamp_table', 10.2, 6.0, 0, 2.6, 2.6);
  K('rug_rectangle_stripes_A', 0, 1.5, 0, 3.4); K('cabinet_medium_decorated', -10.8, 7, PI / 2); K('pictureframe_large_A', -12.75, 7.4, PI / 2, 2.6, 6.4);
  const RL = new THREE.PointLight(0xfff0d8, 30, 40, 1.4); RL.position.set(0, 11, 2); g.add(RL); g.userData.light = RL;
  return { g: shade(g), WIN: V(ZX, wy, fz), out, shelf, bed, desk, wy, fz }; }
// ---------- PASILLO (KX): la puerta de casa al fondo (z = -9), percha, cómoda, alfombra, escalera ----------
export function flur(scene) { const g = G(scene, KX); const W_ = 20, D = 20, Hh = 12; const wall = tint(M_.wallp, 0xf4ecd8);
  box(W_, .4, D, M_.tiles, 0, g, 0, -.2, 0); box(W_, .4, D, mat(0xf8f4ec), 0, g, 0, Hh, 0); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2);
  const fz = -D / 2; const DW = 3.4, DH = 6.6; const sw = (W_ - DW) / 2; for (const s of [-1, 1]) box(sw, Hh, .4, wall, 0, g, s * (DW / 2 + sw / 2), Hh / 2, fz); box(DW, Hh - DH, .4, wall, 0, g, 0, DH + (Hh - DH) / 2, fz);
  const fr = WHITE(); for (const s of [-1, 1]) box(.35, DH, .6, fr, .04, g, s * (DW / 2 + .1), DH / 2, fz); box(DW + .6, .35, .6, fr, .04, g, 0, DH, fz);
  const door = G(g, -DW / 2, 0, fz + .1); box(DW, DH, .3, tint(M_.door, 0x2a5a3a), .04, door, DW / 2, DH / 2, 0); sphere(.18, mat(0xd8b040, { metalness: 1, roughness: .25 }), door, DW - .4, 3.2, .25, 8, 6);
  const pane = box(1.4, 1.6, .1, WINM2, 0, door, DW / 2, 5, .16);
  const key = G(door, DW - .5, 3.6, .3); box(.5, .7, .1, mat(0xc8a030, { metalness: 1, roughness: .3 }), .05, key, 0, 0, 0);
  // fuera de la puerta: calle de día/noche (se ve al abrir)
  const outF = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), M_.cob); outF.rotation.x = -PI / 2; outF.position.set(0, -.15, fz - 20); g.add(outF);
  const ob = fachwerk(g, 0, fz - 30, 0, { pl: PLASTERS[2], seed: 77, nr: 9 }); laterne(g, 4, fz - 8, 0);
  // percha con chaquetas, cómoda con plato de llaves, espejo, alfombra, escalera al lado
  const hook = G(g, -7, 7, fz + .3); box(5, .3, .3, mat(0x6a4a2a), .05, hook, 0, 0, 0); for (let k = 0; k < 3; k++) { const c = box(1.4, 3.2, .6, mat([0xd8323a, 0x2a6ad8, 0xffd23f][k], { roughness: .9 }), .2, hook, -1.6 + k * 1.6, -1.8, .2); }
  const kom = G(g, 6.4, 0, fz + 1.4); box(4.4, 3, 2, mat(0xf4f0e8, { roughness: .6 }), .1, kom, 0, 1.5, 0); for (let k = 0; k < 2; k++) box(4, 1.2, .1, mat(0xe8e2d4), .04, kom, 0, .8 + k * 1.4, 1.02); const mir = box(3, 4, .2, mat(0xc8d8e8, { roughness: .05, metalness: .9 }), .1, g, 6.4, 6.6, fz + .4);
  const rug = box(5, .06, 12, mat(0xb83a3a, { roughness: 1 }), 0, g, 0, .05, 0);
  for (let k = 0; k < 10; k++) box(4, .5 + k * .9, 1.3, M_.parq, .05, g, -7.6, (.5 + k * .9) / 2, 4 + k * -1.1);
  const L = new THREE.PointLight(0xffe8c8, 26, 30, 1.4); L.position.set(0, 10.5, 0); g.add(L);
  return { g: shade(g), door, fz, DW, DH }; }
// ---------- FELD (FDX): granero, valla con agujero, maizal con el camino secreto, linde del bosque y Hochsitz ----------
export function feld(scene) { const g = G(scene, FDX); const r = RNG(77);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), M_.grass); gr.rotation.x = -PI / 2; gr.receiveShadow = true; g.add(gr);
  const earth = new THREE.Mesh(new THREE.PlaneGeometry(130, 80), M_.dirt); earth.rotation.x = -PI / 2; earth.position.set(0, .03, -62); earth.receiveShadow = true; g.add(earth);
  // granero (frente a +z) a la izquierda; el camino de tierra de la granja
  const SC = GL.scheune.clone(true); SC.position.set(-16, 0, -4); SC.rotation.y = .25; g.add(SC);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(6, 60), M_.dirt); path.rotation.x = -PI / 2; path.position.set(-14, .04, 24); g.add(path);
  for (const [x, z] of [[-30, 10], [-26, 18], [6, 14]]) { const hb = cyl(1.6, 1.6, 2.6, mat(0xe8c868, { roughness: 1 }), 18, g, x, 1.6, z); hb.rotation.z = PI / 2; hb.rotation.y = r() * 3; }
  // valla de tablas detrás del granero (z = -18) con EL AGUJERO en x = 6 (dos tablas rotas y una caída)
  const fence = G(g, 0, 0, -18); const pl = M_.plank; const HOLE = 6;
  for (let x = -60; x <= 60; x += .62) { const dx = x - HOLE; if (Math.abs(dx) < .95) continue; const hgt = Math.abs(dx) < 1.7 ? 2.2 + r() * .4 : 3.2 + r() * .25; const b = box(.56, hgt, .14, pl, .03, fence, x, hgt / 2, 0); b.rotation.z = (r() - .5) * .03; }
  for (const yy of [.8, 2.6]) { box(HOLE - 1 + 60, .22, .12, pl, .02, fence, (-60 + HOLE - 1) / 2, yy, -.14); box(59 - HOLE, .22, .12, pl, .02, fence, (HOLE + 1 + 60) / 2, yy, -.14); }
  const broke = box(.56, 1.2, .14, pl, .03, fence, HOLE + .3, .2, .5); broke.rotation.set(-1.45, 0, .3);
  for (let x = -60; x <= 60; x += 6) box(.36, 3.6, .36, pl, .04, fence, x, 1.8, -.25);
  // maizal (instanciado): filas desde z = -22 hasta z = -100, con el camino secreto que sale del agujero en diagonal hacia el Hochsitz
  const HS = V(14, 0, -112); const seg = (x, z) => { const ax = HOLE, az = -20, bx = HS.x, bz = HS.z + 8; const t = clampT(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)); return Math.hypot(x - (ax + (bx - ax) * t), z - (az + (bz - az) * t)); };
  const MS = []; for (let z = -24; z > -100; z -= 2.4) for (let x = -62; x < 62; x += 2.1) { const jx = x + (r() - .5) * .9, jz = z + (r() - .5) * .8; if (seg(jx, jz) < 2.6) continue; MS.push([jx, jz, .85 + r() * .35, r() * 6.28]); }
  const meshes = []; GL.mais.traverse(o => { if (o.isMesh) meshes.push(o); }); const dummy = new THREE.Object3D(); const CORN = [];
  for (const m of meshes) { const im = new THREE.InstancedMesh(m.geometry, m.material, MS.length); MS.forEach(([x, z, s, a], i) => { dummy.position.set(x, 0, z); dummy.rotation.set(0, a, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); im.castShadow = true; im.receiveShadow = true; im.userData.noOutline = true; g.add(im); CORN.push(im); }
  // unas plantas sueltas (no instanciadas) a los lados del camino, para que se aparten al pasar Linus
  const LOOSE = []; for (let k = 0; k < 18; k++) { const t = k / 17, x = HOLE + (HS.x - HOLE) * t, z = -24 + (HS.z + 8 + 24) * t; for (const s of [-1, 1]) { const p = GL.mais.clone(true); p.position.set(x + s * 2.4, 0, z + (r() - .5)); p.rotation.y = r() * 6; p.scale.setScalar(.95 + r() * .2); p.traverse(o => { if (o.isMesh) o.castShadow = true; o.userData.noOutline = true; }); g.add(p); LOOSE.push(p); } }
  // linde del bosque (abetos densos) y el Hochsitz
  for (let i = 0; i < 90; i++) { const x = -140 + i * 3.2 + r() * 2, z = -122 - r() * 70; if (Math.abs(x - HS.x) < 9 && z > -130) continue; tanne(g, x, z, 1.5 + r() * 1.2, i + 400); }
  for (let i = 0; i < 12; i++) baum(g, -120 + i * 22, -116 - r() * 6, 1.2, i + 600, [0x2f6a2a, 0x3a7a32, 0x2a5a26]);
  const HO = GL.hochsitz.clone(true); HO.position.copy(HS); HO.rotation.y = -.2; g.add(HO);
  // casas del pueblo detrás (hacia +z) y la iglesia
  for (let i = 0; i < 6; i++) fachwerk(g, -70 + i * 26, 58 + (i % 2) * 6, PI, { pl: PLASTERS[i % PLASTERS.length], seed: i + 120, nr: 70 + i, w: 13 });
  kirchturm(g, 60, 90).rotation.y = PI;
  return { g: shade(g), SC, HO, HS, HOLE, LOOSE, CORN, fence }; }
const clampT = t => Math.max(0, Math.min(1, t));
// ---------- atrezo ----------
export function fernglas() { const o = GL.fernglas.clone(true); o.traverse(m => { if (m.isMesh) m.castShadow = true; }); const g = new THREE.Group(); o.rotation.x = -PI / 2; o.scale.setScalar(.75); g.add(o); return g; }
export function taschenlampe() { const g = new THREE.Group(); cyl(.16, .2, 1.3, mat(0x1a1a1e, { roughness: .4, metalness: .5 }), 10, g, 0, 0, 0).rotation.x = PI / 2; cyl(.28, .2, .35, mat(0xd8d8de, { metalness: .9, roughness: .2 }), 12, g, 0, 0, .8).rotation.x = PI / 2;
  const lens = cyl(.24, .24, .05, glowM(0xfff6d8, 3), 12, g, 0, 0, .98); lens.rotation.x = PI / 2; return g; }
export function dinoMuetze() { const g = new THREE.Group(); const gm = mat(0x3aa84a, { roughness: .8 }); const c = sphere(1.05, gm, g, 0, 0, 0, 16, 10); c.scale.y = .55; box(1.3, .12, .9, gm, .05, g, 0, -.1, .9);
  for (let k = 0; k < 4; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.22, .5, 4), mat(0xffd23f)); sp.position.set(0, .55 - k * .08, -.3 + k * -.25); sp.rotation.x = -.4 - k * .3; g.add(sp); } return g; }
export function kuscheltier() { const g = new THREE.Group(); const m = mat(0x3aa84a, { roughness: 1 }); sphere(.7, m, g, 0, .7, 0, 12, 10).scale.set(1, .8, 1.3); sphere(.45, m, g, 0, 1.2, .8, 10, 8); for (const s of [-1, 1]) sphere(.08, mat(0x1a1a1a), g, s * .18, 1.35, 1.18, 6, 5); for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.15, .35, 4), mat(0xffd23f)); sp.position.set(0, 1.3 - k * .15, .2 - k * .4); g.add(sp); } return g; }
export function spielzeugKiste() { const g = new THREE.Group(); box(3.4, 2, 2.2, mat(0xd8323a, { roughness: .6 }), .15, g, 0, 1, 0); box(3.6, .3, 2.4, mat(0xffd23f, { roughness: .6 }), .1, g, 0, 2.1, 0); const t = textPlane(2.4, .8, 192, 64, (c, w, h) => { c.fillStyle = '#fff'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SPIELZEUG', w / 2, h / 2 + 2); }, .1); t.position.set(0, 1.1, 1.12); g.add(t); return g; }
export const SPIELZEUG = () => [0xd8323a, 0x2a6ad8, 0xffd23f, 0x3aa84a, 0xff7ab0, 0x8a5ad8].map((c, i) => { const g = new THREE.Group(); if (i % 3 === 0) box(.7, .7, .7, mat(c, { roughness: .5 }), .1, g, 0, 0, 0); else if (i % 3 === 1) sphere(.45, mat(c, { roughness: .4 }), g, 0, 0, 0, 12, 10); else { box(1.1, .3, .5, mat(c), .05, g, 0, 0, 0); for (const s of [-1, 1]) cyl(.18, .18, .6, mat(0x1a1a1a), 10, g, s * .35, -.18, 0).rotation.x = PI / 2; } g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; });
export function laternePlain(p, x, z, ry) { return laterne(p, x, z, ry); }
export { tanne, baum, kirchturm, brunnen, vorgarten, zaun, sign };
export const getM = () => M_;
