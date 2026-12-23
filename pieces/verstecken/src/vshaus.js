// VERSTECKEN — casas de entramado (base: LINDENBACH de «fenster»), árboles y vallas del pueblo HOHENTANN. Materiales PBR propios.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, V } from './engine.js';
import { FONT } from './props.js';
import { pbrMat } from '../recursos/recursos.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const PI = Math.PI;
export const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const shade = g => { g.traverse(o => { if (o.isMesh && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
export const glowM = (col, k = 1.6, o = {}) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, roughness: .5, ...o });
export const WINM = new THREE.MeshStandardMaterial({ color: 0x2a3a52, emissive: 0xffb860, emissiveIntensity: 0, roughness: .08, metalness: .35 });
export const WINM2 = new THREE.MeshStandardMaterial({ color: 0x2a3a52, emissive: 0xffd28a, emissiveIntensity: 0, roughness: .08, metalness: .35 });
export const LAMPM = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffc070, emissiveIntensity: .3, roughness: .3 });
export const IRON = mat(0x23262e, { roughness: .45, metalness: .6 });
export let M_ = null;
export const HELL = {};   // compensación de brillo por textura (las de Poly Haven son oscuras)
export const tint = (m, c) => { const n = m.clone(); n.color.setHex(c); { const h = m.userData.hell ?? 1; Array.isArray(h) ? n.color.setRGB(n.color.r * h[0], n.color.g * h[1], n.color.b * h[2]) : n.color.multiplyScalar(h); } n.userData = { ...m.userData }; return n; };
export async function cargar() { const P = (n, r, o) => pbrMat(n, r, o);
  const [plaster, beam, roof, cob, pave, grass, door, stone, plank, parq, wallp, dirt, field, tiles, brick, floral, forest, asph, table, sand] = await Promise.all([
    P('white_stucco', 2), P('medieval_wood', 1, { color: 0x5a3c2a }), P('clay_roof_tiles', 3, { color: 0xc8705a }), P('cobblestone_floor_08', 1, { color: 0xb8b4b0, roughness: 1, normal: 1.2 }), P('square_pavers', 1, { color: 0xc8c2b8, roughness: .7 }), P('leafy_grass', 1, { color: 0xc8d49a }),
    P('kitchen_wood', 1), P('stone_wall_04', 2), P('weathered_planks', 1, { color: 0xc89a6a }), P('herringbone_parquet', 5), P('painted_plaster_wall', 2, { color: 0xffffff }), P('park_dirt', 1), P('sparse_grass', 12), P('floor_tiles_06', 5),
    P('red_brick', 1), P('floral_jacquard', 5, { color: 0xffffff }), P('forest_ground_04', 1, { color: 0xd0b890 }), P('clean_asphalt', 1), P('wood_table', 1), P('coast_sand_01', 1)]);
  parq.roughnessMap = tiles.roughnessMap = null; parq.roughness = .82; tiles.roughness = .7; parq.normalScale.set(.35, .35);
  for (const [m, k] of [[plank, [2.1, 2.9, 4.2]], [wallp, 2.0], [brick, [1.35, 1.8, 2.0]], [dirt, 1.7], [sand, 1.2], [forest, 1.8], [table, [1.2, 1.5, 1.9]], [asph, 1.8], [grass, 1.15]]) { m.userData.hell = k; Array.isArray(k) ? m.color.setRGB(m.color.r * k[0], m.color.g * k[1], m.color.b * k[2]) : m.color.multiplyScalar(k); }
  return M_ = { plaster, beam, roof, cob, pave, grass, door, stone, plank, parq, wallp, dirt, field, tiles, brick, floral, forest, asph, table, sand }; }
// plano de suelo con UV en metros (la textura no se estira)
export function boden(p, m, x, z, w, d, y = 0, u = 8) { const ge = new THREE.PlaneGeometry(w, d); const a = ge.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * w / u, a.getY(i) * d / u); const o = new THREE.Mesh(ge, m); o.rotation.x = -PI / 2; o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; }
// caja con UV en metros
export function bx(w, h, d, m, p, x, y, z, u = 5) { const b = box(w, h, d, m, 0, p, x, y, z); b.geometry = b.geometry.clone(); const a = b.geometry.attributes.uv, n = b.geometry.attributes.normal, q = b.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); a.setXY(i, (nx > .5 ? q.getZ(i) : q.getX(i)) / u, (ny > .5 ? q.getZ(i) : q.getY(i)) / u); } return b; }
// une la geometría fija por material: miles de piezas de detalle → pocas llamadas de dibujo. userData.dyn = se mueve, no tocar
export function bake(g) { g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), B = new Map(), rm = [];
  const go = o => { if (o.userData.dyn) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && !o.material.transparent && !o.userData.noAO) { const m = o.material; const k = [m.type, m.map?.uuid, m.normalMap?.uuid, m.color?.getHexString(), m.roughness, m.metalness, m.emissive?.getHexString(), m.emissiveIntensity, m.emissiveMap?.uuid, m.side, m.alphaTest, m.vertexColors, [WINM, WINM2, LAMPM].includes(m) || m.userData.solo ? m.uuid : '', o.castShadow, o.receiveShadow].join('|');
      let ge = o.geometry.clone(); if (ge.index) ge = ge.toNonIndexed(); for (const a of Object.keys(ge.attributes)) if (!['position', 'normal', 'uv'].includes(a)) ge.deleteAttribute(a); if (!ge.attributes.uv) ge.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count * 2), 2)); if (!ge.attributes.normal) ge.computeVertexNormals();
      const mw = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld); ge.applyMatrix4(mw); if (mw.determinant() < 0) { const p = ge.attributes.position; for (const at of Object.values(ge.attributes)) { const n = at.itemSize, r = at.array; for (let i = 0; i < p.count; i += 3) for (let j = 0; j < n; j++) { const t = r[(i + 1) * n + j]; r[(i + 1) * n + j] = r[(i + 2) * n + j]; r[(i + 2) * n + j] = t; } } }
      if (!B.has(k)) B.set(k, { m, c: o.castShadow, r: o.receiveShadow, l: [] }); B.get(k).l.push(ge); rm.push(o); }
    o.children.forEach(go); }; g.children.forEach(go);
  for (const o of rm) { if (o.children.length) { o.geometry = new THREE.BufferGeometry(); o.visible = true; } else o.parent.remove(o); }
  for (const { m, c, r, l } of B.values()) { const o = new THREE.Mesh(l.length > 1 ? mergeGeometries(l) : l[0], m); o.castShadow = c; o.receiveShadow = r; g.add(o); l.length = 0; } return g; }
const WHITE = () => mat(0xf6f2ea, { roughness: .6 });
export function sign(text, w, h, bg, fg, o = {}) { return textPlane(w, h, Math.round(w * 64), Math.round(h * 64), (c, cw, ch) => { c.fillStyle = bg; c.fillRect(0, 0, cw, ch); if (o.border) { c.strokeStyle = o.border; c.lineWidth = ch * .08; c.strokeRect(ch * .06, ch * .06, cw - ch * .12, ch - ch * .12); }
  c.fillStyle = fg; c.font = `700 ${ch * (o.fs ?? .55)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch / 2); }, .1); }
export const PLASTERS = [0xf6d8a0, 0xe8a890, 0xf0e0b0, 0xd8e4ec, 0xb8d0b0, 0xe8c090, 0xc8d4ea];
const SHUT = [0x2a6a4a, 0x2a4a8a, 0x8a2a2a, 0x3a7a8a, 0x5a3a2a];
const FLOW = [0xe8203a, 0xff6a9a, 0xffffff, 0xff8a2a, 0xd82a8a];
// ---------- ventana con contraventanas y jardinera ----------
export function fenster(p, x, y, z, o = {}) { const g = G(p, x, y, z); const ww = o.w ?? 1.9, wh = o.h ?? 2.3, fr = WHITE();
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
export function zaun(p, x0, x1, z, o = {}) { const g = G(p); const pk = mat(o.col ?? 0x8a6a4a, { roughness: .8 }); for (let x = x0; x <= x1; x += .55) box(.26, 1.4, .1, pk, .03, g, x, .7, z); for (const yy of [.4, 1.05]) box(x1 - x0, .12, .08, pk, 0, g, (x0 + x1) / 2, yy, z - .08); return g; }
export { baum, tanne, busch, efeu, gras, AUTUMN, GRUEN } from './vsnatur.js';
