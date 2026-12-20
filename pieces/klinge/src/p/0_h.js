// ===== ayudas de KLINGE =====
const PUP0 = ST.PUP.map(d => [d.position.clone(), d.rotation.clone()]);
function stSet(o = {}) { use('ST'); ST.PUP.forEach((d, i) => { d.visible = true; d.position.copy(PUP0[i][0]); d.rotation.copy(PUP0[i][1]); }); if (o.night) night(o.fill ?? 30); else if (o.gold) golden(); else day(); if (!o.night) FILL.intensity = o.fill ?? 22; sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function waSet(o = {}) { use('WA'); if (o.night) night(o.fill ?? 26, { fog: .004 }); else forest(); sh(o.c ?? V(WAX, 0, 0), o.sh ?? 40); }
function keSet(o = {}) { use('KE'); dungeon(o.fill ?? 18); sh(o.c ?? V(KEX, 0, 0), o.sh ?? 40); }
// estatuas de piedra de los reyes antepasados (9 generaciones)
const STONE = mat(0xc8c2b4, { roughness: .85, flatShading: false });
const STAT = Array.from({ length: 3 }, () => { const k = makeKoenig(scene); k.root.traverse(m => { if (m.isMesh && m !== k.blob) m.material = STONE; }); k.setFace = () => {}; P_(k.root); k.root.visible = false; return k; });
function statue(k, x, z, ry, s = 1.6) { const r = k.root; r.visible = true; r.position.set(x, 3, z); r.rotation.set(0, ry, 0); r.scale.setScalar(s); applyPose(k, { aRx: 1.0, aRe: 1.2, aLx: .2 }); return r; }
const SOCK = Array.from({ length: 3 }, () => P_(box(5, 3, 5, M.stone2, .2, scene, 0, 0, 0)));
// muro de bloques que se derrumba (golpe del rey)
const WALLB = Array.from({ length: 24 }, (_, i) => P_(box(3.8, 2.4, 3, M.wall, .15, scene, 0, 0, 0)));
function muro(L, x, z, t0 = 99) { WALLB.forEach((b, i) => { const c = i % 6, r = Math.floor(i / 6), bx = x - 9.5 + c * 3.9 + (r % 2) * 1.9, by = 1.2 + r * 2.45; const t = L.lt - t0, R = RNG(i * 9 + 1);
  if (t <= 0) show(b, bx, by, z, 0, 1); else { const vx = (R() - .5) * 18, vz = -8 - R() * 14, vy = 6 + R() * 10; let y = by + vy * t - 16 * t * t; if (y < 1.2) y = 1.2; show(b, bx + vx * t, y, z + vz * t, 0, 1).rotation.set(R() * 6 * t, R() * 4 * t, R() * 5 * t); } }); }
// pancarta «16» sobre el altar
const BAN16 = P_(textPlane(16, 3.6, 960, 216, (c, w, h) => { c.fillStyle = '#5a1a7a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20); txt(c, '16. GEBURTSTAG', w / 2, h / 2 + 6, 120, '#ffd23f'); }, .25));
// espada de madera (el chico que se rinde)
const HOLZ = P_(espada({ kind: 'steel', len: 2.6 })); HOLZ.userData.bladeM.color.setHex(0xb88a52); HOLZ.userData.bladeM.metalness = 0; HOLZ.userData.bladeM.roughness = .8;
// persona con arma y su etiqueta ×N
function armed(c, sw, x, z, ry, L, pose = {}, rx = 1.3) { put(c, x, 0, z, ry); actuar(c, 0, [[0, { aRx: 1.2, aRe: .6, aLx: .2, ...pose }]], { T: L.T }); holdSw(sw, c, 'R', rx); return c; }
const ALT0 = V(0, 0, 0);
// rey en el trono
const kingSit = (L, pose = {}, expr = 'smug') => { sit(koenig, 0, ESTR.seat.y, -89, 0, L, { aRx: .55, aRe: .9, aLx: .5, aLe: .9, ...pose }); cara(koenig, L.T, { expr }); };
// guardias a los lados del estrado
const guards = L => [-1, 1].forEach((s, i) => { put(WACH[i], s * 9, 3, -82, 0); actuar(WACH[i], 0, [[0, { aRx: .2, aLx: .2 }]], { T: L.T }); cara(WACH[i], L.T + i, { expr: 'neutral' }); });
// cola de jóvenes delante del altar (z>13)
function cola(L, n = 6, from = 0, o = {}) { for (let i = 0; i < n; i++) { const c = JUNG[from + i]; const z = 18 + i * 3.6, x = Math.sin(i * 1.9) * 1.2; put(c, x, Math.abs(Math.sin(L.T * 6 + i)) * (o.hop ?? .1), z, PI + Math.sin(i) * .2); actuar(c, 0, [[0, o.pose ?? { aLx: .2, aRx: .2, headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: o.mouth }); } }
// ciudad viva: gente alrededor del altar mirando
const plazaCrowd = (L, n = 16, mode = 'idle', o = {}) => crowdAt(L, o.cx ?? 0, o.cz ?? 0, n, o.r0 ?? 18, o.r1 ?? 34, o.seed ?? 5, { mode, face: o.face ?? V(0, 4, 0), gap: o.gap ?? 1.0, list: o.list ?? VOLK, expr: o.expr });
// barra de vida de un monstruo (como en la referencia): nombre + barra
function hpbar(name, frac, col = '#3aff6a', k = 1) { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.4), w = 560, y = H * .17; c.save(); c.translate(W / 2, y); c.scale(s, s);
  c.fillStyle = 'rgba(16,18,30,.85)'; c.beginPath(); c.roundRect(-w / 2 - 20, -70, w + 40, 130, 18); c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke();
  c.font = '400 46px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(name, 0, -34);
  c.fillStyle = '#3a0a10'; c.beginPath(); c.roundRect(-w / 2, 0, w, 38, 10); c.fill(); const f = clamp(frac); c.fillStyle = f > .3 ? col : '#ff3a3a'; c.beginPath(); c.roundRect(-w / 2, 0, Math.max(10, w * f), 38, 10); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-w / 2 + 6, 4, Math.max(0, w * f - 12), 9); c.restore(); }); }
// puesto en el bosque: posición relativa al claro
const WP = (x, z) => V(WAX + x, 0, z);
// hoguera en el claro (noche de la transformación)
const FEUER = P_(new THREE.Group()); { for (let i = 0; i < 5; i++) { const l = cyl(.25, .25, 3, mat(0x5a3a22, { roughness: .9 }), 8, FEUER, 0, .3, 0); l.rotation.set(PI / 2, i * 1.25, 0); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; sphere(.5, mat(0x7a7670, { roughness: .9 }), FEUER, Math.cos(a) * 1.7, .2, Math.sin(a) * 1.7, 8, 6); }
  const fl = [0, 1, 2].map(i => { const c = new THREE.Mesh(new THREE.ConeGeometry(.7 - i * .18, 2 - i * .4, 7), glow([0xff6a1a, 0xffa030, 0xffe070][i], 2.6)); c.position.y = 1 + i * .2; c.userData.noAO = true; FEUER.add(c); return c; });
  const fL = new THREE.PointLight(0xff8a3a, 35, 22, 1.8); fL.position.y = 2; FEUER.add(fL); UPD.push(T => { fl.forEach((c, i) => c.scale.set(1 + Math.sin(T * 13 + i) * .12, 1 + Math.sin(T * 17 + i * 2) * .22, 1)); fL.intensity = 35 * (.85 + Math.sin(T * 11) * .15); }); }
// el dragón dentro del Kerker (escala .7, avanza a lo largo de -z → +z)
const DRS = .72; const drAt = (z, ry = 0) => { show(DR.g, KEX, 0, z, ry, DRS); return DR; };
// boca que habla (mandíbula siguiendo las palabras de un tramo)
const talkJaw = (T, a, b) => { const w = spoken(a, b).find(w => T >= w[0] && T < w[1]); return w ? .25 + Math.abs(Math.sin((T - w[0]) * 18)) * .35 : .08; };
// el Held con la espada negra (después de la transformación)
const blackSw = () => { HSW.userData.morph(1); return HSW; };
const swGlow = (L, k = 1) => { const m = swMid(HSW); RL.color.setHex(0xff2a2a); RL.intensity = 14 * k; RL.position.copy(m); };
// cámara sobre la cabeza del dragón: d = distancia delante del hocico, side = ángulo lateral, up = altura extra
function drCam(L, d, side = 0, up = 0, fov = 42, d2 = null, k = L.k) { DR.head.updateMatrixWorld(true); const h = DR.head.localToWorld(V(0, .5, 3)), f = DR.head.localToWorld(V(0, .5, 8)).sub(h).normalize(); f.y = 0; f.normalize();
  const dd = lerp(d, d2 ?? d * .92, easeInOut(k)), c = Math.cos(side), s = Math.sin(side), dir = V(f.x * c - f.z * s, 0, f.x * s + f.z * c); cam([h.x + dir.x * dd, h.y + up, h.z + dir.z * dd], [h.x, h.y - .5, h.z], fov); }
const firstWeapR = () => KE.WEAP.find(w => w.position.x > 0 && w.userData && w.userData.rm);
