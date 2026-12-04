// HASE — mundo propio: HASELBACH, barrio de casas de ladrillo del norte (Klinker rojo, marrón y blanco encalado, porches blancos con columnas,
// ventanas de cuarterones blancas, jardines delanteros con setos y vallas de madera, buzones, cubos de basura de colores alemanes),
// calle de asfalto con línea discontinua, aceras de baldosa; enfrente LA CASA ABANDONADA (madera gris podrida, ventanas tapiadas con tablas,
// la ventana de arriba con cortina que se enciende). Además: FRIEDHOF (cementerio con conejos sobre las tumbas), BINGOSAAL (letrero de bombillas),
// ESSZIMMER (cena de domingo), SCHLAFZIMMER (noche), EINWOHNERMELDEAMT (mostrador y número de espera), POLIZEIWACHE (fachada) y la escalera Hailo.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { pbrMat } from '../recursos/recursos.js';
import { WINM, WINM2, LAMPM, glowM, shade } from './uwelt.js';
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const FX = 1500, BX = 2500, EX = 3500, SX = 4500, AMX = 5500;
let M_ = null;
export async function cargarHase() {
  const P = (n, r, o) => pbrMat(n, r, o);
  const [brick, brick2, wbrick, roof, roof2, asph, pave, grass, wood, plank, plank2, door, parq, carpet, plaster, gravel, stone, floorT, woodT] = await Promise.all([
    P('red_brick', 3, { normal: 1 }), P('medieval_red_brick', 3, { color: 0xb8907a }), P('whitewashed_brick', 3), P('roof_slates_02', 3), P('clay_roof_tiles', 3, { color: 0xc87a5a }),
    P('worn_asphalt', 30, { normal: .5 }), P('square_pavers', 30), P('leafy_grass', 14), P('wood_plank_wall', 2), P('weathered_planks', 2, { color: 0x9a948a }), P('weathered_planks', 1, { color: 0x8a6a4a }),
    P('rough_pine_door', 1), P('herringbone_parquet', 6), P('dirty_carpet', 4, { color: 0x8a3a4a }), P('beige_wall_001', 3), P('gravel_road', 10), P('rock_wall_08', 1, { color: 0x9a9aa2 }), P('floor_tiles_06', 8), P('wood_table', 2)]);
  M_ = { brick, brick2, wbrick, roof, roof2, asph, pave, grass, wood, plank, plank2, door, parq, carpet, plaster, gravel, stone, floorT, woodT }; return M_; }
const WHITE = () => mat(0xf6f4ee, { roughness: .6 });
const tint = (m, c) => { const n = m.clone(); n.color.setHex(c); return n; };
function sign(text, w, h, bg = '#1a3a8a', fg = '#fff', o = {}) { return textPlane(w, h, Math.round(w * 64), Math.round(h * 64), (c, cw, ch) => { c.fillStyle = bg; c.fillRect(0, 0, cw, ch); if (o.border) { c.strokeStyle = o.border; c.lineWidth = ch * .08; c.strokeRect(ch * .06, ch * .06, cw - ch * .12, ch - ch * .12); }
  c.fillStyle = fg; c.font = `700 ${ch * (o.fs ?? .55)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const lines = text.split('\n'); lines.forEach((t, i) => c.fillText(t, cw / 2, ch / 2 + (i - (lines.length - 1) / 2) * ch * (o.fs ?? .55) * 1.1)); }, .1); }

// ---------- ventana de cuarterones ----------
function fenster(p, x, y, z, o = {}) { const g = G(p, x, y, z); const ww = o.w ?? 2.2, wh = o.h ?? 2.6, fr = WHITE();
  box(ww + .5, .3, .7, mat(0xe8e2d4, { roughness: .7 }), .05, g, 0, -wh / 2 - .2, .3);          // alféizar
  box(ww + .3, wh + .3, .25, fr, .04, g, 0, 0, .05); box(ww, wh, .2, o.dim ? WINM2 : WINM, 0, g, 0, 0, .1);
  box(.1, wh, .1, fr, 0, g, 0, 0, .22); box(ww, .1, .1, fr, 0, g, 0, wh * .15, .22); box(ww, .1, .1, fr, 0, g, 0, -wh * .2, .22);
  if (o.curtain) for (const s of [-1, 1]) box(ww * .28, wh * .92, .06, mat(o.curtain, { roughness: 1 }), .02, g, s * ww * .36, 0, .15);
  if (o.flowers) { box(ww, .45, .55, mat(0x5a3a2a), .08, g, 0, -wh / 2 - .05, .55); const r = RNG(x * 7 + y); for (let i = 0; i < 8; i++) sphere(.18, mat([0xe8203a, 0xffffff, 0xff7ab0, 0xffb020][i % 4], { roughness: .7 }), g, -ww / 2 + .2 + i * ww / 8, -wh / 2 + .3 + r() * .15, .65, 6, 5); }
  return g; }
// ---------- casa de ladrillo con porche (fachada mira a +z en local) ----------
function klinkerHaus(p, x, z, ry, o) { const g = G(p, x, 0, z); g.rotation.y = ry; const w = o.w ?? 16, h = o.h ?? 12, d = 12;
  const wall = o.wm; box(w, h, d, wall, .05, g, 0, h / 2, -d / 2);
  box(w + .4, .5, d + .4, mat(0x4a4448, { roughness: .9 }), .05, g, 0, .25, -d / 2);            // zócalo
  box(w + .3, .35, .5, WHITE(), .05, g, 0, h * .52, .1);                                         // cornisa entre plantas
  // tejado a dos aguas (aleros)
  const rf = o.rm, rh = o.rh ?? 6, sl = Math.hypot(d / 2 + 1.2, rh), an = Math.atan2(rh, d / 2 + 1.2); for (const s of [-1, 1]) { const r = box(w + 1.4, .45, sl, rf, .1, g, 0, h + rh / 2, -d / 2 + s * (d / 4 + .3)); r.rotation.x = s * an; }
  const gab = new THREE.Shape(); gab.moveTo(-d / 2, 0); gab.lineTo(0, rh); gab.lineTo(d / 2, 0); gab.lineTo(-d / 2, 0);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(gab), wall); m.position.set(s * w / 2, h, -d / 2); m.rotation.y = PI / 2 * s; g.add(m); }
  box(1.2, 3, 1.2, o.wm, .05, g, w * .3, h + rh * .7, -d * .6); box(1.5, .3, 1.5, mat(0x3a3a3a), .05, g, w * .3, h + rh * .7 + 1.6, -d * .6);  // chimenea
  // ventanas
  const cols = o.cols ?? [-w * .3, w * .3]; for (const cx of cols) { fenster(g, cx, h * .3, 0, { curtain: o.cur, flowers: o.flw }); fenster(g, cx, h * .76, 0, { dim: 1, curtain: o.cur }); }
  if (o.mid) fenster(g, 0, h * .76, 0, { w: 1.6, h: 2, dim: 1 });
  // puerta con porche blanco de columnas y escalones
  const dg = G(g, o.dx ?? 0, 0, 0); box(2.6, 4.4, .3, WHITE(), .05, dg, 0, 2.6, .05); const door = G(dg, -1.05, .5, .22); box(2.1, 3.9, .2, tint(M_.door, o.door ?? 0xb8282a), .04, door, 1.05, 1.95, 0); sphere(.13, mat(0xd8b040, { metalness: 1, roughness: .25 }), door, 1.8, 1.9, .16, 8, 6);
  box(.9, .7, .05, WINM2, 0, door, 1.05, 3.1, .12); dg.userData.door = door;
  box(5.2, .3, 3.2, WHITE(), .05, dg, 0, 5.4, 1.6); for (const s of [-1, 1]) cyl(.18, .2, 5, WHITE(), 10, dg, s * 2.2, 2.9, 2.9);
  box(4.4, .4, 3.2, mat(0xb8b0a4), .05, dg, 0, .2, 1.6); box(3.4, .4, 1.2, mat(0xb8b0a4), .05, dg, 0, -.05, 3.6);
  const lamp = sphere(.3, LAMPM, dg, 1.7, 4.4, .45, 10, 8); g.userData.door = door;
  // hausnummer
  const hn = sign(String(o.nr ?? 7), .8, .8, '#1a2a4a', '#fff', { fs: .7 }); hn.position.set(-1.9, 4.2, .25); dg.add(hn);
  return shade(g); }
// ---------- jardín delantero ----------
function vorgarten(p, x, z, ry, seed, o = {}) { const g = G(p, x, 0, z); g.rotation.y = ry; const r = RNG(seed);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(16, 5), M_.grass); gr.rotation.x = -PI / 2; gr.position.set(0, .04, 0); gr.receiveShadow = true; g.add(gr);
  box(3, .1, 5, mat(0xc8c0b0, { roughness: .9 }), .02, g, o.dx ?? 0, .06, 0);                       // camino
  // valla blanca de estacas (con hueco en el camino)
  const pk = WHITE(); for (let i = -7.6; i <= 7.6; i += .55) { if (Math.abs(i - (o.dx ?? 0)) < 1.6) continue; box(.22, 1.4, .12, pk, .03, g, i, .7, 2.4); const t = new THREE.Mesh(new THREE.ConeGeometry(.16, .3, 4), pk); t.position.set(i, 1.55, 2.4); t.rotation.y = PI / 4; g.add(t); }
  for (const yy of [.45, 1.1]) { box(7.6 - 1.6 - .2, .14, .08, pk, 0, g, -(7.6 + 1.6) / 2 + (o.dx ?? 0) / 2, yy, 2.32); box(7.6 - 1.6 - .2, .14, .08, pk, 0, g, (7.6 + 1.6) / 2 + (o.dx ?? 0) / 2, yy, 2.32); }
  // seto, arbusto con flores, buzón, cubos
  for (let i = 0; i < 6; i++) { const b = sphere(.9 + r() * .4, mat(0x3a7a32, { roughness: .95 }), g, -7 + i * .7 + (i > 2 ? 9.5 : 0), .8, -1.5 + r() * .5, 10, 8); b.scale.y = .8; if (i % 2) sphere(.18, mat(0xff5a8a), g, b.position.x + .3, 1.5, b.position.z + .7, 6, 5); }
  const mb = G(g, (o.dx ?? 0) + 2.2, 0, 2.1); cyl(.08, .08, 2.4, mat(0x2a2a2a), 6, mb, 0, 1.2, 0); box(.8, .7, 1.1, mat(o.mbc ?? 0x2a5ad8, { roughness: .4, metalness: .2 }), .2, mb, 0, 2.6, 0); box(.5, .1, .1, mat(0xf4f4f4), 0, mb, 0, 2.75, .57); mb.traverse(o => { if (o.isMesh) o.userData.estorbo = true; });
  const bins = [0x3a3a42, 0x2a5ad8, 0x6a4a2a, 0xf8d020]; for (let i = 0; i < 2; i++) { const b = G(g, -6 + i * 1.5, 0, 1.3); box(1.2, 2, 1.2, mat(bins[(seed + i) % 4], { roughness: .55 }), .12, b, 0, 1, 0); box(1.3, .2, 1.35, mat(bins[(seed + i) % 4], { roughness: .5 }), .08, b, 0, 2.05, -.05); for (const s of [-1, 1]) cyl(.22, .22, .15, mat(0x1a1a1a), 10, b, s * .5, .22, -.6).rotation.z = PI / 2; }
  return shade(g); }
function baum(p, x, z, s = 1, seed = 1) { const g = G(p, x, 0, z); const r = RNG(seed); cyl(.35 * s, .5 * s, 5 * s, M_.wood ? mat(0x6a4a30, { roughness: 1 }) : mat(0x6a4a30), 8, g, 0, 2.5 * s, 0);
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry((1.8 + r() * 1) * s, 1), mat([0x3a8a3a, 0x4a9a3a, 0x2f7a34][i % 3], { roughness: .9, flatShading: true })); b.position.set((r() - .5) * 3 * s, (5.5 + r() * 2.5) * s, (r() - .5) * 3 * s); g.add(b); }
  return shade(g); }
function laterne(p, x, z, ry = 0) { const g = G(p, x, 0, z); g.rotation.y = ry; const m = mat(0x2a3a3a, { roughness: .4, metalness: .6 }); cyl(.18, .26, 9, m, 10, g, 0, 4.5, 0); const arm = box(2.2, .16, .16, m, .02, g, .9, 9, 0);
  box(1.1, .3, .7, m, .1, g, 1.9, 8.85, 0); const l = box(.8, .14, .5, LAMPM, .02, g, 1.9, 8.66, 0); g.userData.lamp = l; g.userData.estorbo = true; g.traverse(o => { if (o.isMesh) o.userData.estorbo = true; }); return g; }
// ---------- la escalera Hailo ----------
export function hailo() { const g = new THREE.Group(); const al = mat(0xd8dce2, { metalness: .9, roughness: .3 }), bl = mat(0x1a5ad8, { roughness: .4 });
  for (const s of [-1, 1]) { box(.22, 12, .45, al, .05, g, s * 1, 6, 0); box(.3, .5, .6, mat(0x1a1a1a), .1, g, s * 1, .25, 0); }
  for (let i = 0; i < 14; i++) cyl(.09, .09, 2, al, 8, g, 0, .7 + i * .82, 0).rotation.z = PI / 2;
  const lb = sign('HAILO', .9, .4, '#1a5ad8', '#fff', { fs: .62 }); lb.position.set(-1, 3.4, .24); g.add(lb); box(.24, .5, .47, bl, .05, g, 1, 3.4, 0);
  return shade(g); }
// ---------- STRASSE (HASELBACH): calle a lo largo de x; nuestra acera z < 0 (casas en z = -12 mirando a +z); enfrente z > 0 la casa abandonada en x = 0 ----------
export function strasse(scene) { const g = G(scene); const LAMPS = [];
  const road = new THREE.Mesh(new THREE.PlaneGeometry(320, 9), M_.asph); road.rotation.x = -PI / 2; road.receiveShadow = true; g.add(road);
  for (let x = -150; x < 150; x += 6) box(3, .02, .3, mat(0xf8d020, { roughness: .6 }), 0, g, x, .02, 0);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(320, 3.2), M_.pave); sw.rotation.x = -PI / 2; sw.position.set(0, .18, s * 6.1); sw.receiveShadow = true; g.add(sw); box(320, .3, .35, mat(0xa8a49c), .02, g, 0, .1, s * 4.6); }
  const grassF = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), M_.grass); grassF.rotation.x = -PI / 2; grassF.position.y = -.02; g.add(grassF);
  // nuestra fila (z = -12)
  const WM = [M_.brick, M_.brick2, M_.wbrick, tint(M_.brick, 0xd89878)], RM = [M_.roof, M_.roof2];
  const HS = {};
  [-54, -36, -18, 0, 18, 36, 54].forEach((x, i) => { const own = x === 0; const h = klinkerHaus(g, x, -12.5, 0, { wm: own ? M_.brick : WM[(i + 1) % 4], rm: RM[i % 2], nr: 3 + i * 2, door: own ? 0xb8282a : [0x2a5a3a, 0x2a3a6a, 0xf4f4f4, 0x6a2a2a][i % 4], cur: own ? 0xe8d8a8 : [0xf4f4f4, 0xd8e8f4, 0xf4d8d8][i % 3], flw: own || i % 2, mid: i % 3 === 1 });
    vorgarten(g, x, -9.8, 0, i + 2, { mbc: [0x2a5ad8, 0xf8d020, 0xd82a2a][i % 3] }); if (own) HS.unser = h; });
  // enfrente (z = +12.5, miran a -z): vecinos y LA CASA ABANDONADA en x = 0
  [-54, -36, -18, 18, 36, 54].forEach((x, i) => { klinkerHaus(g, x, 12.5, PI, { wm: WM[i % 4], rm: RM[(i + 1) % 2], nr: 4 + i * 2, door: [0x2a3a6a, 0x6a2a2a, 0x2a5a3a][i % 3], cur: 0xf4f4f4, flw: i % 2 }); vorgarten(g, x, 9.8, PI, i + 9, { mbc: [0xd82a2a, 0x2a5ad8][i % 2] }); });
  const SPUK = spukhaus(g, 0, 12.5);
  for (let x = -63; x <= 63; x += 18) { LAMPS.push(laterne(g, x, -5, PI)); }
  for (const [x, z, s] of [[-27, -9, 1.1], [27, -9, 1], [-9, 9.5, 1.05], [45, 9.5, 1.1], [-45, 9.3, .95], [63, -9, 1]]) baum(g, x, z, s, x | 0);
  // al fondo: más tejados y árboles (que no quede vacío)
  for (let i = 0; i < 16; i++) { const x = -150 + i * 20; klinkerHaus(g, x, -38, 0, { wm: WM[i % 4], rm: RM[i % 2], nr: 40 + i, h: 11 }); klinkerHaus(g, x + 10, 40, PI, { wm: WM[(i + 2) % 4], rm: RM[(i + 1) % 2], nr: 80 + i, h: 11 }); }
  for (let i = 0; i < 20; i++) baum(g, -140 + i * 15, -26 - (i % 3) * 2, 1.3, i + 50);
  return { g, LAMPS, HS, SPUK }; }
// ---------- la casa abandonada ----------
function spukhaus(p, x, z) { const g = G(p, x, 0, z); g.rotation.y = PI; const w = 15, h = 13, d = 12; const pl = M_.plank;
  box(w, h, d, pl, .05, g, 0, h / 2, -d / 2); box(w + .4, .6, d + .4, mat(0x3a3634), .05, g, 0, .3, -d / 2);
  const rm = tint(M_.roof, 0x6a6470); for (const s of [-1, 1]) { const r = box(w + 1.4, .45, 9.6, rm, .1, g, 0, h + 3.5, -d / 2 + s * 3.2); r.rotation.x = s * .86; }
  const gab = new THREE.Shape(); gab.moveTo(-d / 2, 0); gab.lineTo(0, 7); gab.lineTo(d / 2, 0); gab.lineTo(-d / 2, 0); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(gab), pl); m.position.set(s * w / 2, h, -d / 2); m.rotation.y = PI / 2 * s; g.add(m); }
  // porche hundido y valla rota
  box(w * .7, .3, 3, M_.plank2, .02, g, 0, .5, 1.5).rotation.z = .04; for (const s of [-1, 1]) { const po = cyl(.2, .2, 5.2, M_.plank2, 8, g, s * 4.5, 2.8, 2.8); po.rotation.z = s * .05; po.userData.estorbo = true; }
  box(w * .72, .3, 3.3, M_.plank2, .04, g, 0, 5.4, 1.5).rotation.z = -.05;
  const board = (pg, x0, y0, wi, he, seed) => { const r = RNG(seed); for (let i = 0; i < 3; i++) { const b = box(wi + .9, .42, .14, M_.plank2, .02, pg, x0, y0 + (i - 1) * he * .32, .4); b.rotation.z = (r() - .5) * .5; } };
  const darkWin = mat(0x0a0a10, { roughness: .2 });
  for (const [cx, cy] of [[-4.2, 3.6], [4.2, 3.6], [4.2, 9.6]]) { box(2.6, 3, .2, darkWin, 0, g, cx, cy, .08); box(3, 3.4, .16, mat(0x5a5650), .02, g, cx, cy, .02); board(g, cx, cy, 2.6, 3, cx * 10 + cy); }
  // LA VENTANA (arriba a la izquierda): cristal que se enciende, cortina por dentro que se cierra, tablas con hueco
  const WG = G(g, -4.2, 9.6, 0); box(3, 3.4, .16, mat(0x5a5650), .02, WG, 0, 0, .02);
  const glow = new THREE.MeshStandardMaterial({ color: 0x0a0a10, emissive: 0xffb050, emissiveIntensity: 0, roughness: .3 }); const pane = box(2.6, 3, .1, glow, 0, WG, 0, 0, .04);
  const cur = box(1.35, 3, .06, mat(0x7a1a2a, { roughness: 1 }), .02, WG, -.65, 0, .1); const cur2 = box(1.35, 3, .06, mat(0x7a1a2a, { roughness: 1 }), .02, WG, .65, 0, .1); cur.scale.x = .25; cur.position.x = -1.1; cur2.scale.x = .25; cur2.position.x = 1.1;
  for (const [yy, r] of [[1, .3], [-1.05, -.25]]) box(3.4, .42, .14, M_.plank2, .02, WG, 0, yy, .32).rotation.z = r;
  const sill = box(3.4, .3, .9, M_.plank2, .02, WG, 0, -1.75, .45);
  // puerta tapiada con X
  box(2.4, 4.4, .2, mat(0x2a2220), .02, g, 0, 2.6, .05); for (const s of [-1, 1]) box(5, .45, .14, M_.plank2, .02, g, 0, 2.6, .22).rotation.z = s * 1.05;
  // jardín salvaje: hierba alta, valla torcida, árbol seco, cartel
  const r = RNG(77); for (let i = 0; i < 40; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.25, 1.2 + r() * 1.2, 4), mat(0x5a6a2a, { roughness: 1 })); t.position.set(-7.5 + r() * 15, .6, 2.5 + r() * 2.5); t.rotation.z = (r() - .5) * .5; g.add(t); }
  for (let i = -7.4; i <= 7.4; i += .6) { if (r() < .15) continue; const b = box(.2, 1.3, .1, M_.plank2, .02, g, i, .65, 5.1); b.rotation.z = (r() - .5) * .4; }
  const tree = G(g, 6.5, 0, 3.5); const tw = mat(0x3a3028, { roughness: 1 }); cyl(.3, .5, 7, tw, 7, tree, 0, 3.5, 0); for (let i = 0; i < 5; i++) { const b = cyl(.08, .16, 3, tw, 5, tree, 0, 5 + i * .5, 0); b.rotation.z = (i % 2 ? 1 : -1) * (.7 + i * .1); b.position.x = (i % 2 ? -1 : 1) * .9; }
  const sg = sign('BETRETEN\nVERBOTEN', 2.4, 1.3, '#e8e0c8', '#8a1a1a', { fs: .34, border: '#8a1a1a' }); sg.position.set(-5.5, 1.8, 5.2); sg.rotation.z = .08; g.add(sg); cyl(.08, .08, 1.6, M_.plank2, 5, g, -5.5, .8, 5.15);
  return { g: shade(g), WG, glow, cur, cur2, pane }; }
export function spukLicht(S, on, curtain = 0) { S.glow.emissiveIntensity = on ? 2.2 : 0; S.glow.color.setHex(on ? 0x6a4a20 : 0x0a0a10); const k = .25 + curtain * .75; S.cur.scale.x = k; S.cur2.scale.x = k; S.cur.position.x = -1.1 + (k - .25) / .75 * .45; S.cur2.position.x = 1.1 - (k - .25) / .75 * .45; }

// ---------- FRIEDHOF (x = FX): grava, tumbas en filas mirando a +z, setos, capilla al fondo, verja ----------
export function friedhof(scene) { const g = G(scene, FX); const r = RNG(9);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 160), M_.grass); gr.rotation.x = -PI / 2; g.add(gr);
  for (const z of [-2, 8.5, 19]) { const pa = new THREE.Mesh(new THREE.PlaneGeometry(80, 3), M_.gravel); pa.rotation.x = -PI / 2; pa.position.set(0, .03, z); g.add(pa); }
  const GR = []; const stoneC = [0x8a8a92, 0x5a5a62, 0x9a8a7a, 0x3a3a42, 0xb8b4ac];
  for (let row = 0; row < 5; row++) for (let i = -5; i <= 5; i++) { const x = i * 5.6 + (row % 2) * 1.2, z = -6 - row * 7; const sg = G(g, x, 0, z); const c = stoneC[(i + 7 + row) % 5]; const t = (i + row) % 3;
    const st = tint(M_.stone, c); if (t === 0) { box(2.6, 3.2, .5, st, .2, sg, 0, 1.6, -1.6); } else if (t === 1) { box(2.4, 2.6, .5, st, .1, sg, 0, 1.3, -1.6); const cap = cyl(1.2, 1.2, .5, st, 20, sg, 0, 2.6, -1.6); cap.rotation.x = PI / 2; } else { box(.5, 3.6, .5, st, .05, sg, 0, 1.8, -1.6); box(2, .5, .5, st, .05, sg, 0, 2.6, -1.6); }
    const pl = textPlane(1.8, .8, 128, 56, (cc, w, h) => { cc.fillStyle = '#e8e4d8'; cc.font = `700 ${h * .36}px ${FONT}`; cc.textAlign = 'center'; cc.fillText('RUHE IN', w / 2, h * .38); cc.fillText('FRIEDEN', w / 2, h * .78); }, .1); pl.position.set(0, t === 2 ? 1.6 : 1.5, -1.33); sg.add(pl);
    box(2.6, .4, 3.4, mat(0x5a4a3a, { roughness: 1 }), .1, sg, 0, .2, 0); for (let k = 0; k < 5; k++) sphere(.22, mat([0xe8203a, 0xffffff, 0xffd020, 0xb85ad8][(k + i) % 4]), sg, -.9 + k * .45, .55, .6 + (k % 2) * .5, 6, 5);
    const lc = G(sg, .9, .4, -1); cyl(.2, .2, .5, mat(0xc8202a, { roughness: .3, transparent: true, opacity: .85 }), 10, lc, 0, .25, 0); sphere(.08, glowM(0xffb040, 3), lc, 0, .6, 0, 6, 5);
    GR.push({ x: FX + x, z, top: t === 2 ? 3.6 : t === 1 ? 3.8 : 3.2, sg }); }
  for (const s of [-1, 1]) for (let z = 4; z > -48; z -= 2.2) { const b = sphere(1.4, mat(0x2a5a2a, { roughness: 1 }), g, s * 34, 1.2, z, 8, 6); b.scale.y = .9; }
  // verja delantera de hierro y portón
  const ir = mat(0x1a1a1e, { metalness: .6, roughness: .4 }); for (let x = -34; x <= 34; x += .7) { if (Math.abs(x) < 3) continue; cyl(.06, .06, 3, ir, 5, g, x, 1.5, 4.6); const t = new THREE.Mesh(new THREE.ConeGeometry(.12, .4, 4), ir); t.position.set(x, 3.1, 4.6); g.add(t); }
  box(68, .14, .1, ir, 0, g, 0, 2.6, 4.6); box(68, .14, .1, ir, 0, g, 0, .5, 4.6);
  // capilla
  const ch = G(g, 0, 0, -52); box(14, 11, 12, M_.wbrick, .05, ch, 0, 5.5, 0); for (const s of [-1, 1]) { const rf = box(10, .5, 13, M_.roof, .1, ch, s * 3.6, 13.4, 0); rf.rotation.z = s * -.78; }
  box(4, 8, 4, M_.wbrick, .05, ch, 0, 15, 2); const sp = new THREE.Mesh(new THREE.ConeGeometry(3, 7, 4), M_.roof); sp.position.set(0, 22.5, 2); sp.rotation.y = PI / 4; ch.add(sp); box(2.6, 4.4, .3, tint(M_.door, 0x6a3a1a), .05, ch, 0, 2.2, 6.1);
  for (const [x, z] of [[-26, -20], [24, -30], [-22, -44], [28, -8]]) baum(g, x, z, 1.4, x);
  return { g: shade(g), GR }; }

// ---------- BINGOSAAL (x = BX): sala lila, letrero BINGO de bombillas, tablero de números, bombo, mesas ----------
export function bingosaal(scene) { const g = G(scene, BX); const W_ = 40, D = 34, Hh = 16;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W_, D), M_.parq); fl.rotation.x = -PI / 2; fl.receiveShadow = true; g.add(fl);
  const wall = mat(0xb8a0d8, { roughness: .9 }), wain = mat(0x6a3a7a, { roughness: .6 });
  box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2);
  box(W_, 3, .5, wain, .05, g, 0, 1.5, -D / 2 + .3); for (const s of [-1, 1]) box(.5, 3, D, wain, .05, g, s * (W_ / 2 - .3), 1.5, 0); box(W_, .4, D, mat(0xf4eef8), 0, g, 0, Hh, 0);
  // letrero BINGO con bombillas
  const sg = G(g, 0, 11.5, -D / 2 + .5); box(26, 4.6, .6, mat(0x1a1a2a, { roughness: .4 }), .2, sg, 0, 0, 0);
  const L = textPlane(24, 4, 1536, 256, (c, w, h) => { c.font = `700 ${h * .85}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffd23f'; c.letterSpacing = '40px'; c.fillText('BINGO', w / 2, h * .55); }, .1); L.position.z = .32; sg.add(L); L.material.emissive = new THREE.Color(0xffb020); L.material.emissiveIntensity = .8;
  const BUL = []; for (let i = 0; i < 26; i++) for (const yy of [-2.1, 2.1]) BUL.push(sphere(.2, glowM([0xff4a6a, 0xffd23f, 0x4ad8ff, 0x7aff6a, 0xd86aff][i % 5], 2.2), sg, -12.5 + i, yy, .4, 8, 6));
  for (let i = 0; i < 4; i++) BUL.push(sphere(.2, glowM(0xffd23f, 2.2), sg, -12.5 - .1, -1.5 + i, .4, 8, 6), sphere(.2, glowM(0xffd23f, 2.2), sg, 12.5 + .1, -1.5 + i, .4, 8, 6));
  // tablero de números (75) en la pared izquierda
  const tb = textPlane(14, 6, 1120, 480, (c, w, h) => { c.fillStyle = '#20183a'; c.fillRect(0, 0, w, h); const r = RNG(4); for (let i = 0; i < 75; i++) { const cx = 40 + (i % 15) * 70, cy = 50 + Math.floor(i / 15) * 90, on = r() < .35; c.fillStyle = on ? '#ffd23f' : '#3a3058'; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill(); c.fillStyle = on ? '#20183a' : '#7a70a0'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), cx, cy + 2); } }, .1);
  tb.position.set(-W_ / 2 + .35, 8, -4); tb.rotation.y = PI / 2; g.add(tb); tb.material.emissive = new THREE.Color(0xffffff); tb.material.emissiveMap = tb.material.map; tb.material.emissiveIntensity = .5;
  // escenario con el bombo
  box(20, 1.2, 7, tint(M_.woodT, 0x8a5a3a), .1, g, 0, .6, -D / 2 + 3.6); const bomb = G(g, 4, 1.2, -D / 2 + 4); box(2.4, 2, 2, mat(0xd8b040, { metalness: .8, roughness: .3 }), .1, bomb, 0, 1, 0);
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 1), new THREE.MeshStandardMaterial({ color: 0xffe08a, metalness: 1, roughness: .2, wireframe: true })); cage.position.y = 3.6; bomb.add(cage); const BALLS = [];
  for (let i = 0; i < 10; i++) BALLS.push(sphere(.32, mat([0xff4a6a, 0xffd23f, 0x4ad8ff, 0x7aff6a, 0xffffff][i % 5], { roughness: .3 }), bomb, 0, 3.6, 0, 10, 8));
  const pod = G(g, -3, 1.2, -D / 2 + 4); box(2, 2.6, 1.4, tint(M_.woodT, 0x6a3a2a), .1, pod, 0, 1.3, 0); cyl(.06, .06, 1.2, mat(0x1a1a1a), 6, pod, 0, 3.2, .4).rotation.x = -.4;
  // mesas largas con cartones y rotuladores
  const TBL = []; for (const z of [-2, 6]) for (const x of [-11, 11]) { const t = G(g, x, 0, z); box(12, .3, 3.4, tint(M_.woodT, 0xc89a6a), .06, t, 0, 3.2, 0); for (const s of [-1, 1]) for (const xx of [-5.5, 5.5]) box(.3, 3.2, .3, mat(0x3a2a1a), .03, t, xx, 1.6, s * 1.4);
    for (let k = 0; k < 4; k++) { const card = textPlane(1.6, 1.6, 128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8203a'; c.lineWidth = 3; for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(i * w / 5, 0); c.lineTo(i * w / 5, h); c.moveTo(0, i * h / 5); c.lineTo(w, i * h / 5); c.stroke(); } const r = RNG(k * 3 + x); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(216,32,90,.75)'; c.beginPath(); c.arc((Math.floor(r() * 5) + .5) * w / 5, (Math.floor(r() * 5) + .5) * h / 5, 10, 0, 7); c.fill(); } }, .02);
      card.rotation.x = -PI / 2; card.position.set(-4.5 + k * 3, 3.37, 0); t.add(card); cyl(.12, .12, .7, mat([0xd8205a, 0x2a8ad8, 0x2ab84a][k % 3]), 8, t, -3.5 + k * 3, 3.6, .5).rotation.z = PI / 2; } TBL.push(t); }
  const ban = sign('BINGO-ABEND · JEDEN SONNTAG', 22, 1.6, '#d8205a', '#fff', { fs: .5 }); ban.position.set(0, 7.2, -D / 2 + .5); g.add(ban);
  for (let i = 0; i < 4; i++) { const l = G(g, -12 + i * 8, Hh - .3, 0); cyl(.04, .04, 1.5, mat(0x222222), 4, l, 0, -.75, 0); sphere(.6, glowM(0xfff0d0, 1.4), l, 0, -1.6, 0, 12, 8); }
  return { g: shade(g), BUL, BALLS, cage, TBL, W: W_, D }; }

// ---------- ESSZIMMER (x = EX): mesa de domingo (asado, patatas, lombarda), aparador, lámpara de techo, ventana ----------
export function esszimmer(scene) { const g = G(scene, EX); const W_ = 30, D = 24, Hh = 14;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W_, D), M_.parq); fl.rotation.x = -PI / 2; g.add(fl);
  const wp = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e8d8b8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(160,110,70,.25)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 32 + (j % 2) * 16, j * 32, 6, 0, 7); c.fill(); } }, [6, 3]);
  const wall = new THREE.MeshStandardMaterial({ map: wp, roughness: .9 }); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2); box(W_, .4, D, mat(0xf8f4ec), 0, g, 0, Hh, 0);
  box(W_, 3.4, .5, tint(M_.woodT, 0x7a4a2a), .05, g, 0, 1.7, -D / 2 + .3);
  fenster(g, 8, 7, -D / 2 + .25, { w: 4, h: 4.4, curtain: 0xc8a060 });
  const ab = G(g, -8, 0, -D / 2 + 1.6); box(8, 5, 2.4, tint(M_.woodT, 0x6a3a1a), .1, ab, 0, 2.5, 0); for (let i = 0; i < 5; i++) cyl(.5, .5, .1, mat(0xf4f4f4), 16, ab, -3 + i * 1.5, 5.6, -.5).rotation.x = PI / 2 - .2;
  const fr = textPlane(3, 2.2, 192, 140, (c, w, h) => { c.fillStyle = '#c8a050'; c.fillRect(0, 0, w, h); c.fillStyle = '#8ac0e8'; c.fillRect(12, 12, w - 24, h - 24); c.fillStyle = '#3a8a3a'; c.fillRect(12, h * .62, w - 24, h * .38 - 12); c.fillStyle = '#fff'; c.beginPath(); c.arc(w * .3, h * .3, 14, 0, 7); c.fill(); }, .05); fr.position.set(-8, 9, -D / 2 + .25); g.add(fr);
  const T = G(g, 0, 0, 0); box(12, .35, 6, tint(M_.woodT, 0x8a5a32), .08, T, 0, 3.4, 0); box(12.4, .05, 6.4, mat(0xf8f4ec, { roughness: 1 }), 0, T, 0, 3.6, 0); for (const sx of [-5.4, 5.4]) for (const sz of [-2.6, 2.6]) box(.4, 3.4, .4, mat(0x5a3a1a), .05, T, sx, 1.7, sz);
  const dish = (x, z, col, kind) => { const d = G(T, x, 3.65, z); cyl(1.1, .9, .2, mat(0xf8f8f8, { roughness: .2 }), 20, d, 0, .1, 0); if (kind === 'braten') { const b = sphere(.8, mat(0x7a3a1a, { roughness: .6 }), d, 0, .45, 0, 12, 8); b.scale.set(1.3, .6, .9); } else for (let i = 0; i < 6; i++) sphere(.28, mat(col, { roughness: .7 }), d, Math.cos(i) * .5, .35, Math.sin(i) * .5, 8, 6); };
  dish(0, 0, 0, 'braten'); dish(-3, .6, 0xf0d070); dish(3, .6, 0x6a1a4a); for (const x of [-4.5, -1.5, 1.5, 4.5]) for (const s of [-1, 1]) { cyl(.75, .7, .08, mat(0xf8f8f8, { roughness: .2 }), 18, T, x, 3.7, s * 2.1); cyl(.2, .14, .7, new THREE.MeshStandardMaterial({ color: 0xd8ecf8, transparent: true, opacity: .5, roughness: .05 }), 10, T, x + .8, 4.0, s * 1.6); }
  const chair = (x, z, ry) => { const c = G(g, x, 0, z); c.rotation.y = ry; box(2, .3, 2, tint(M_.woodT, 0x6a3a1a), .05, c, 0, 2.4, 0); box(2, 3, .3, tint(M_.woodT, 0x6a3a1a), .05, c, 0, 3.9, -.9); for (const sx of [-.8, .8]) for (const sz of [-.8, .8]) box(.25, 2.4, .25, mat(0x4a2a12), .03, c, sx, 1.2, sz); return c; };
  const CH = [chair(-6.5, 0, PI / 2), chair(6.5, 0, -PI / 2), chair(-3, 3.8, PI), chair(1.5, 3.8, PI), chair(-1.5, -3.8, 0), chair(3, -3.8, 0)];
  const lamp = G(g, 0, Hh, 0); cyl(.04, .04, 3, mat(0x222222), 4, lamp, 0, -1.5, 0); const sh_ = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.2, 20, 1, true), mat(0xe8c890, { side: THREE.DoubleSide, roughness: .8 })); sh_.position.y = -3.4; lamp.add(sh_); sphere(.4, glowM(0xfff0c8, 2), lamp, 0, -3.6, 0, 10, 8);
  return { g: shade(g), T, CH }; }

// ---------- SCHLAFZIMMER (x = SX): de noche, cama con edredón azul, mesilla, ventana con luna, póster ----------
export function schlafzimmer(scene) { const g = G(scene, SX); const W_ = 26, D = 24, Hh = 13;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W_, D), tint(M_.parq, 0x9a8a7a)); fl.rotation.x = -PI / 2; g.add(fl);
  const wall = mat(0x3a5a8a, { roughness: .9 }); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, D / 2); box(W_, .4, D, mat(0xd8d8e8), 0, g, 0, Hh, 0);
  const B = G(g, 0, 0, -4); box(8, 1.6, 12, tint(M_.woodT, 0x6a4a2a), .1, B, 0, .8, 0); box(8.4, 5, .6, tint(M_.woodT, 0x6a4a2a), .2, B, 0, 2.5, -6); box(8.4, 2.4, .6, tint(M_.woodT, 0x6a4a2a), .2, B, 0, 1.2, 6);
  box(7.6, 1, 11.4, mat(0xf4f4f8), .2, B, 0, 2.1, 0); const duv = box(7.9, .9, 8.4, mat(0x2a4ad8, { roughness: 1 }), .35, B, 0, 2.9, 1.4); const pil = box(5, .9, 2.2, mat(0xf8f8ff), .4, B, 0, 3.0, -4.4);
  const n = G(g, 6.5, 0, -9); box(3, 3, 2.5, tint(M_.woodT, 0x8a6a4a), .1, n, 0, 1.5, 0); const lmp = G(n, 0, 3, 0); cyl(.3, .4, 1.2, mat(0xd8d0c0), 10, lmp, 0, .6, 0); const lh = new THREE.Mesh(new THREE.ConeGeometry(.9, .9, 14, 1, true), mat(0xf4e8c8, { side: THREE.DoubleSide })); lh.position.y = 1.6; lmp.add(lh);
  const clk = textPlane(1.8, .8, 160, 72, (c, w, h) => { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff3a3a'; c.font = `700 ${h * .7}px monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('4:00', w / 2, h / 2 + 2); }, .05); clk.position.set(-.6, 3.45, 1.0); n.add(clk); clk.material.emissive = new THREE.Color(0xff2a2a); clk.material.emissiveMap = clk.material.map; clk.material.emissiveIntensity = 1;
  const win = G(g, -7, 7, -D / 2 + .3); box(5.4, 5.4, .2, WHITE(), .05, win, 0, 0, 0); box(5, 5, .1, mat(0x0a1430, { emissive: 0x102050, emissiveIntensity: .6 }), 0, win, 0, 0, .1); sphere(.7, glowM(0xf8f0d0, 2), win, 1.2, 1.3, .15, 14, 10);
  const post = textPlane(3, 4, 150, 200, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8203a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.fillText('ROBO', w / 2, 60); c.fillStyle = '#2a4ad8'; c.fillRect(40, 80, 70, 90); }, .03); post.position.set(6, 8, -D / 2 + .25); g.add(post);
  return { g: shade(g), B, duv, pil, lmp }; }

// ---------- EINWOHNERMELDEAMT (x = AMX): mostrador, pantalla de número, monitor con la búsqueda, archivadores, sillas de espera ----------
export function amt(scene) { const g = G(scene, AMX); const W_ = 34, D = 26, Hh = 13;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W_, D), M_.floorT); fl.rotation.x = -PI / 2; g.add(fl);
  const wall = mat(0xd8e0d8, { roughness: .9 }); box(W_, Hh, .4, wall, 0, g, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) box(.4, Hh, D, wall, 0, g, s * W_ / 2, Hh / 2, 0); box(W_, .4, D, mat(0xf4f4f4), 0, g, 0, Hh, 0);
  for (let i = 0; i < 4; i++) box(4, .2, 1.6, glowM(0xf8f8ff, 1.2), 0, g, -12 + i * 8, Hh - .2, 0);
  const s = sign('EINWOHNERMELDEAMT', 18, 1.8, '#1a3a7a', '#fff', { fs: .55 }); s.position.set(0, 10.2, -D / 2 + .3); g.add(s);
  const counter = G(g, 0, 0, -4); box(18, 3.6, 2.2, tint(M_.woodT, 0xb89a72), .1, counter, 0, 1.8, 0); box(18.4, .3, 2.6, mat(0xe8e4dc), .05, counter, 0, 3.7, 0);
  const glass = box(18, 3.4, .1, new THREE.MeshStandardMaterial({ color: 0xd8f0ff, transparent: true, opacity: .18, roughness: .05 }), 0, counter, 0, 5.6, .4); glass.userData.noOutline = true;
  // monitor con la búsqueda (canvas dinámico: «PATRICK» y «0 TREFFER»)
  const mon = G(g, 3, 3.85, -4.3); box(4.2, 2.8, .3, mat(0x1a1a1e, { roughness: .4 }), .08, mon, 0, 1.8, 0); box(.4, .8, .4, mat(0x1a1a1e), .05, mon, 0, .4, 0);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 2.45), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0, 1.8, .17); mon.add(scr); scr.userData.noOutline = true;
  const screen = (q, k) => { const c = cv.getContext('2d'); c.fillStyle = '#eef3fa'; c.fillRect(0, 0, 512, 320); c.fillStyle = '#1a3a7a'; c.fillRect(0, 0, 512, 54); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.fillText('MELDEREGISTER', 20, 38);
    c.fillStyle = '#fff'; c.strokeStyle = '#8aa'; c.lineWidth = 3; c.fillRect(20, 80, 472, 64); c.strokeRect(20, 80, 472, 64); c.fillStyle = '#111'; c.font = `700 42px ${FONT}`; c.fillText(q, 36, 128);
    if (k > 0) { c.fillStyle = '#d8203a'; c.font = `700 58px ${FONT}`; c.textAlign = 'center'; c.fillText('0 TREFFER', 256, 245); c.textAlign = 'left'; } tex.needsUpdate = true; };
  const tk = textPlane(4, 2, 256, 128, (c, w, h) => { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff4a2a'; c.font = `700 ${h * .5}px monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Nr. 147', w / 2, h / 2); }, .05); tk.position.set(-10, 8.5, -D / 2 + .3); g.add(tk);
  for (let i = 0; i < 4; i++) { const cab = G(g, 10 + i * 0, 0, -D / 2 + 1.5); box(3, 6, 2, mat(0x9aa4ac, { metalness: .5, roughness: .4 }), .05, cab, -4 + i * 3.2 - 4, 3, 0); }
  for (let i = 0; i < 5; i++) { const c = G(g, -12 + i * 2.6, 0, 8); box(2.2, .3, 2, mat(0x2a6ad8), .1, c, 0, 2.2, 0); box(2.2, 2.2, .3, mat(0x2a6ad8), .1, c, 0, 3.3, .9); }
  const plant = G(g, 14, 0, 8); cyl(.9, .7, 1.8, mat(0xd8d0c0), 12, plant, 0, .9, 0); for (let i = 0; i < 8; i++) { const l = sphere(.8, mat(0x2a7a3a), plant, Math.cos(i) * .8, 2.6 + (i % 3) * .6, Math.sin(i) * .8, 8, 6); l.scale.set(.5, 1.4, .5); }
  return { g: shade(g), screen, mon }; }

// ---------- POLIZEIWACHE: fachada en la calle (x = 150 en STRASSE), coche patrulla azul y plata ----------
export function polizeiwache(p, x, z) { const g = G(p, x, 0, z); const w = 26, h = 12;
  box(w, h, 12, M_.wbrick, .05, g, 0, h / 2, -6); box(w + .4, .6, 12.4, mat(0x2a2a30), .05, g, 0, h + .3, -6);
  const s = sign('POLIZEI', 12, 2.4, '#1a4aa8', '#fff', { fs: .72 }); s.position.set(0, 9.4, .25); g.add(s); s.material.emissive = new THREE.Color(0x2a5ad8); s.material.emissiveIntensity = .35;
  for (const cx of [-9, 9]) fenster(g, cx, 4, 0, { w: 4, h: 3.4 }); box(5, 6, .3, new THREE.MeshStandardMaterial({ color: 0x9ab8d8, roughness: .1, metalness: .4 }), .05, g, 0, 3, .1); box(5.6, .6, .5, WHITE(), .05, g, 0, 6.3, .2);
  box(10, .4, 4, mat(0xb8b0a4), .05, g, 0, .2, 2);
  const car = G(g, 7, 0, 6); car.rotation.y = -.3; const sil = mat(0xe8ecf0, { metalness: .6, roughness: .3 }), bl = mat(0x1a4aa8, { metalness: .4, roughness: .3 });
  box(9, 2, 4.2, sil, .5, car, 0, 1.6, 0); box(5.2, 1.8, 3.8, new THREE.MeshStandardMaterial({ color: 0x223040, metalness: .5, roughness: .1 }), .4, car, -.4, 3.2, 0); box(9.02, .7, 4.22, bl, .1, car, 0, 1.4, 0);
  const lb = box(1.8, .4, 1, glowM(0x2a6aff, 2), .1, car, -.4, 4.25, 0); for (const sx of [-3, 3]) for (const sz of [-2, 2]) { const wh = cyl(.9, .9, .6, mat(0x1a1a1a), 16, car, sx, .9, sz); wh.rotation.x = PI / 2; }
  const pl = sign('POLIZEI', 4, .7, '#1a4aa8', '#fff', { fs: .62 }); pl.position.set(0, 1.5, 2.13); car.add(pl);
  return { g: shade(g), car, lb }; }

// ---------- la paloma Heinz ----------
export function taube() { const g = new THREE.Group(); const body = mat(0x8a909c, { roughness: .7 }), neck = new THREE.MeshStandardMaterial({ color: 0x3a8a6a, metalness: .5, roughness: .3, emissive: 0x2a1a4a, emissiveIntensity: .3 }), wing = mat(0x6a707c, { roughness: .8 });
  const b = sphere(1, body, g, 0, 1.6, 0, 18, 14); b.scale.set(.9, .85, 1.3); const tail = box(.9, .2, 1.4, mat(0x4a4e58), .1, g, 0, 1.6, -1.6); tail.rotation.x = -.3;
  for (const s of [-1, 1]) { const w = box(.3, 1.1, 1.8, wing, .25, g, s * .8, 1.7, -.2); w.rotation.x = .2; for (let k = 0; k < 2; k++) box(.32, .12, 1.4, mat(0x2a2e38), .03, g, s * .82, 1.4 + k * .3, -.5); }
  const H = new THREE.Group(); H.position.set(0, 2.4, .8); g.add(H); sphere(.55, neck, H, 0, -.2, -.1, 12, 10); sphere(.55, mat(0x9aa0ac, { roughness: .7 }), H, 0, .35, .05, 14, 12);
  for (const s of [-1, 1]) { sphere(.15, mat(0xff8a1a, { roughness: .3 }), H, s * .4, .5, .3, 8, 6); sphere(.07, mat(0x111111), H, s * .46, .52, .36, 6, 5); }
  const bk = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 6), mat(0x3a3436)); bk.rotation.x = PI / 2; bk.position.set(0, .35, .7); H.add(bk); sphere(.12, mat(0xf4f0f0), H, 0, .45, .5, 6, 5);
  const LG = []; for (const s of [-1, 1]) { const l = new THREE.Group(); l.position.set(s * .35, .9, .1); g.add(l); cyl(.07, .07, .9, mat(0xd86a7a), 6, l, 0, -.45, 0); box(.5, .08, .6, mat(0xd86a7a), .02, l, 0, -.88, .2); LG.push(l); }
  g.userData = { H, LG, b }; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
