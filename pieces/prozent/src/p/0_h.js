// ===== ayudas de PROZENT =====
// escenarios: arena (tarde dorada o crepúsculo con focos), muros, gimnasio, Mensa, patio, castillo, ciudad, cuarto
function arSet(o = {}) { use('AR'); if (o.dusk) dusk(o); else gold(o); sh(o.c ?? V(ARX, 0, 0), o.sh ?? 46); }
function wbSet(o = {}) { use('WB'); if (o.dusk) dusk(o); else gold(o); sh(o.c ?? V(WBX + 30, 0, 0), o.sh ?? 60); }
function haSet(o = {}) { use('HA'); inside(o.h ?? 1, o.fill ?? 45, 'gym'); FILL.color.setRGB(1, .94, .84); sh(o.c ?? V(HAX, 0, 0), 40); }
function meSet(o = {}) { use('ME'); inside(o.h ?? 1, o.fill ?? 50, 'mensa'); FILL.color.setRGB(1, .88, .7); sh(o.c ?? V(MEX, 0, 0), 46); }
function hoSet(o = {}) { use('HO'); if (o.night) night(o.fill ?? 30); else if (o.gold) gold({ env: 'hof' }); else day({ env: 'hof' }); sh(o.c ?? V(HOX, 0, 0), o.sh ?? 50); }
function bgSet(o = {}) { use('BG'); if (o.gold) gold(); else if (o.dusk) dusk(); else day({ env: 'day' }); sh(o.c ?? V(BGX, 30, -40), o.sh ?? 120); }
function stSet(o = {}) { use('ST'); if (o.gold) gold({ env: 'town' }); else if (o.dusk) dusk(); else day(); sh(o.c ?? V(STX, 0, 0), o.sh ?? 60); }
function ziSet(o = {}) { use('ZI'); if (o.day) { inside(1, 40, 'room'); FILL.color.setRGB(1, .94, .86); } else { inside(.22, 9, 'room'); hemi.color.setRGB(.5, .6, 1); FILL.color.setRGB(.6, .7, 1); renderer.toneMappingExposure = .78; scene.environmentIntensity = .15; } sh(V(ZIX, 0, 0), 26); }
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1, r = null) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); if (r) o.rotation.set(...r); }); return o; };
// gradas: personajes de verdad sentados en las filas cercanas a la cámara (ang = ángulo del sector, por defecto el de la cámara); el público instanciado se oculta ahí
function stands(L, o = {}) { POST.push(() => { const seats = AR.cr.seats(); const vx = CAMT.x - camera.position.x, vz = CAMT.z - camera.position.z; const ang = Math.atan2(vz, vx); const w = o.w ?? .32, rows = o.rows ?? 4;
  const pick = []; const skip = new Set(); seats.forEach((s, i) => { if (o.clear && Math.hypot(ARX + s[0] - o.clear[0].x, s[2] - o.clear[0].z) < o.clear[1]) { skip.add(i); return; } if (s[4] >= rows) return; let d = Math.atan2(Math.sin(s[3] - ang), Math.cos(s[3] - ang)); if (Math.abs(d) < w) pick.push([i, Math.abs(d) + s[4] * .02]); }); pick.sort((a, b) => a[1] - b[1]);
  const list = (o.list || SCH).filter(c => !c.root.visible); const n = Math.min(list.length, pick.length, o.n ?? 40);
  for (let k = 0; k < n; k++) { const [i] = pick[k]; const [x, y, z, a] = seats[i]; skip.add(i); const c = list[k]; const ry = Math.atan2(-x, -z) + Math.sin(k * 7.1) * .12; const m = typeof o.mode === 'function' ? o.mode(k) : (o.mode ?? 'sit');
    seatGuy(c, ARX + x, y, z, ry, L, k, m, o); }
  AR.cr.set(L.T, o.far ?? (o.mode === 'cheer' ? 'cheer' : o.mode === 'shock' ? 'shock' : o.mode === 'chant' ? 'chant' : 'sit'), skip); }); }
function seatGuy(c, x, y, z, ry, L, i, m, o = {}) { const T = L.T + i * .37, seat = y + 1.2;
  if (m === 'cheer' || m === 'chant' || m === 'stand') { put(c, x, y + .05, z, ry); const j = m === 'chant' ? Math.max(0, Math.sin(L.T * 6.5)) : Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y += (m === 'stand' ? 0 : j * .4);
    actuar(c, 0, [[0, m === 'stand' ? { aLx: .2, aRx: .2, headY: Math.sin(L.T + i) * .2 } : m === 'chant' ? { aRx: 2.6 + j * .3, aRz: .2, aRe: .4, aLx: .4 } : { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }]], { T: L.T }); m === 'stand' ? cara(c, T, { expr: o.expr ?? 'neutral' }) : laughF(c, T); return; }
  sit(c, x, seat, z, ry, L, m === 'shock' ? { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 } : m === 'point' ? { aRx: 1.6, aRe: .1, aLx: .4, lean: -.05 } : m === 'cover' ? { aLx: 2.4, aRx: 2.4, aLz: .3, aRz: .3, aLe: 2.4, aRe: 2.4, headX: .2 } : m === 'laugh' ? { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6, lean: .12 + Math.sin(L.T * 12 + i) * .05 } : { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 });
  if (m === 'shock') cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); else if (m === 'cover') cara(c, T, { expr: 'shock', eyes: 'closed', mouth: 'grimace' }); else if (m === 'laugh') laughF(c, T); else if (m === 'point') cara(c, T, { expr: 'shock', mouth: 'o' }); else cara(c, T, { expr: o.expr ?? 'neutral', mouth: o.mouth }); }
// porcentaje grande dorado (como en el original) con pop
const pct = (txt_, k, y = H * .2, kind = 'gold', sc = 1.5) => badge(kind, txt_, W / 2, y, k, 1, sc);
// el yo dando un toque con el dedo (brazo estirado, índice fuera); k = 0..1 del golpe
const flickP = (k = 1, side = 'R') => side === 'R' ? { aRx: lerp(.6, 1.6, k), aRz: -.05, aRe: lerp(1.4, .05, k), aLx: .2, aLe: .3, lean: -.03 } : { aLx: lerp(.6, 1.6, k), aLz: -.05, aLe: lerp(1.4, .05, k), aRx: .2, aRe: .3, lean: -.03 };
// relajado, manos en los bolsillos, un poco de lado, cara de sueño
const lazyP = { aLx: -.15, aRx: -.15, aLz: .12, aRz: .12, aLe: .5, aRe: .5, headZ: .06, lean: -.02 };
const sleepy = (c, T, ex = {}) => cara(c, T, { expr: 'tired', mouth: 'flat', ...ex });
// estrellitas/chispas doradas alrededor de un punto (impactos con %)
function sparks(p, L, t0 = 0, n = 60, s = 1) { const t = L.lt - t0; if (t < 0 || t > 1) return; const D = new THREE.Object3D(); for (let i = 0; i < n && SPARK.count < 900; i++) { const r = RNG(i * 3 + 1), a = r() * 6.283, b = r() * 3.14, v = (6 + r() * 12) * s; D.position.set(p.x + Math.cos(a) * Math.sin(b) * v * t, p.y + Math.cos(b) * v * t - 6 * t * t, p.z + Math.sin(a) * Math.sin(b) * v * t); D.scale.setScalar((1 - t) * .5 * s); D.updateMatrix(); SPARK.setMatrixAt(SPARK.count++, D.matrix); } SPARK.instanceMatrix.needsUpdate = true; }
// lluvia de monedas que caen y rebotan (física sencilla)
function coins(c, L, t0 = 0, n = 20) { const t = L.lt - t0; if (t < 0) return; COINS.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 5 + 2), a = r() * 6.283, v = 3 + r() * 5; let y = c.y + 6 + r() * 4 - 18 * t * t + 6 * t; if (y < .2) y = .2 + Math.abs(Math.sin(t * 10 + i)) * .5 * Math.max(0, 1.4 - t); m.visible = true; m.position.set(c.x + Math.cos(a) * v * Math.min(t, 1), y, c.z + Math.sin(a) * v * Math.min(t, 1)); m.rotation.set(t * 9 + i, 0, t * 6); }); }
// dragón: colocar y posar
function dra(x, y, z, ry, L, o = {}) { DRA.visible = true; DRA.position.set(x, y, z); DRA.rotation.set(0, ry, 0); DRA.scale.setScalar(o.s ?? 1); DRA.userData.set(L.T, o); return DRA; }
// aliento de fuego desde la boca del dragón (t = segundos desde que empieza)
function breath(L, t0 = 0, o = {}) { const t = L.lt - t0; if (t < 0) return; POST.push(() => { FIRE.userData.stream(DRA.userData.mouth(), o.dir ?? DRA.userData.mouthDir(), t, o); }); }
