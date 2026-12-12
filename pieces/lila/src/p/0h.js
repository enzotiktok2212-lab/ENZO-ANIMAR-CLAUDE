// ---------- ayudas de LILA (rojo) ----------
const SW = .32;   // altura de la acera
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, aLz: .08 + Math.sin(L.T * 1.7 + ch.seed) * .04, aRz: .08 + Math.sin(L.T * 1.5 + ch.seed) * .04, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const P = (L, ...keys) => keys;   // azúcar para listas de poses
// el WÄCHTER: posición, rumbo, velocidad (avanza v·sp por segundo), y pose
const WS = .8;
function wach(L, x, z, ry, o = {}) { WA.root.visible = true; const sp = o.sp ?? 0, d = sp * (L.lt + (o.t0 ?? 0)); WA.root.position.set(x + Math.sin(ry) * d, o.y ?? 0, z + Math.cos(ry) * d); WA.root.rotation.set(0, ry, 0); WA.root.scale.setScalar(o.s ?? WS);
  WA.set(L.T, { v: o.v ?? (sp > 6 ? 2 : sp > 0 ? 1 : 0), ...o }); return WA; }
const wHead = () => { WA.head.updateMatrixWorld(true); return WA.head.localToWorld(V(0, 1.4, .8)); };
const wHand = (s = 1) => { const A = s > 0 ? WA.aR : WA.aL; A.wr.updateMatrixWorld(true); return A.wr.localToWorld(V(0, -1.6, 0)); };
// la BESTIE: emerge del pozo (y), rumbo, pose
function bestie(L, x, y, z, ry, o = {}) { BE.root.visible = true; BE.root.position.set(x, y, z); BE.root.rotation.set(0, ry, 0); BE.root.scale.setScalar(o.s ?? 1); BE.set(L.T, o); BE.ROOTS.visible = o.roots ?? false; return BE; }
// mi pelo: rojo con brillo; barro; tinte negro
const hair = (k = 0) => ich.hairGlow(k);
const hoodOn = (on = true) => { ich.hood.visible = on; ich.head.children.forEach(o => { if (o !== ich.hood && ich.hairMats.includes(o.material)) o.visible = !on; }); };
// gorra y olla en la cabeza
function kappeAuf(ch) { attach(KAPPE, ch.head, [0, 1.02, .02], [0, 0, 0], 1.02); }
function topfAuf(ch, tilt = 0) { attach(TOPF, ch.head, [0, 1.85, 0], [PI + tilt, 0, 0], .95); }
// móvil con linterna en la mano derecha
function handy(ch, on = 1) { attach(HANDY, ch.aR.hand, [0, -.45, .3], [-PI / 2, 0, 0], .9); HANDY.userData.sp.intensity = on * 320; HANDY.userData.cone.visible = on > 0; HANDY.userData.led.visible = on > 0; }
const HANDP = { aRx: 1.45, aRe: .25, aRz: .05 };
// pop de una etiqueta 3D con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
const pop2 = (kind, text, x, y, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge(kind, text, x, y, (L.lt - t0) / .3, 1, sc); };
// recuerdo (sepia suave)
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// anillos que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xff6040) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
// lluvia de billetes (2D) + monedas
const BILL = (() => { const c = document.createElement('canvas'); c.width = 180; c.height = 90; const x = c.getContext('2d'); x.fillStyle = '#8ac07a'; x.fillRect(0, 0, 180, 90); x.strokeStyle = '#3a6a3a'; x.lineWidth = 6; x.strokeRect(6, 6, 168, 78); x.fillStyle = '#3a6a3a'; x.font = '700 44px Cap'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('€', 90, 46); x.beginPath(); x.arc(30, 45, 14, 0, 7); x.arc(150, 45, 14, 0, 7); x.fill(); return c; })();
function geld(L, t0 = 0, n = 26) { const t = L.lt - t0; if (t < 0) return; FX2D.push(c => { const r = RNG(77); for (let i = 0; i < n; i++) { const x = r() * W, sp = 500 + r() * 500, y = -120 + (t - r() * .3) * sp, a = Math.sin(t * 4 + i) * .6 + i; if (y < -100 || y > H + 100) continue; c.save(); c.translate(x + Math.sin(t * 3 + i) * 40, y); c.rotate(a); c.scale(1, .55 + .45 * Math.abs(Math.cos(t * 5 + i))); c.drawImage(BILL, -60, -30, 120, 60); c.restore(); } }); }
// sacudida del suelo (temblor) — piedras que saltan
function beben(L, cx, cz, k = 1, n = 10) { SHAKE = Math.max(SHAKE, .6 * k); STONES.forEach((s, i) => { if (i >= n) return; const r = RNG(i * 7 + 1), ph = (L.T * 2.3 + r()) % 1; s.visible = true; s.position.set(cx + (r() - .5) * 26, Math.abs(Math.sin(ph * PI)) * 3 * k, cz + (r() - .5) * 26); s.rotation.set(ph * 6, r() * 6, ph * 3); s.scale.setScalar(.4 + r() * .5); }); }
// salpicadura (agua o barro) desde c
function splash(c, T0, T, list = SPL, n = 12, s = 1) { const t = T - T0; if (t < 0 || t > 1.4) return; list.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 11 + 5), a = r() * 6.283, v = (2 + r() * 4) * s, up = (5 + r() * 5) * s; d.visible = true; d.position.set(c.x + Math.cos(a) * v * t, c.y + up * t - 9.8 * t * t, c.z + Math.sin(a) * v * t); d.scale.setScalar(s * (.7 + r() * .6)); }); }
// la luz roja del pozo
function brunnenGlow(k = 1, L = null) { GW.BR.GL.material.opacity = .9 * k; lp(3, 0, 3, 0, 90 * k * (L ? .85 + .15 * Math.sin(L.T * 6) : 1), 0xff2a10, 70); }
// grietas animadas: crecen de R0 a R1 en el plano
const crecer = (L, x, z, R0, R1, e = easeInOut) => grietas(x, z, lerp(R0, R1, e(L.k)));
// mirar a cámara
const faceCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// gente en la calle mirando al monstruo (de pie, quietos y asustados)
function gentio(L, x0, x1, z0, z1, n, seed, o = {}) { crowdBox(L, x0, x1, z0, z1, n, seed, { mode: o.mode || 'look', expr: o.expr || 'worried', ...o }); }
// un brazo de la pose 'wave' (saludo) por tiempo
const waveP = (T, side = 'R') => side === 'R' ? { aRx: 2.7, aRz: .3 + Math.sin(T * 10) * .35, aRe: .5 } : { aLx: 2.7, aLz: .3 + Math.sin(T * 10) * .35, aLe: .5 };
// casas de la Hauptstraße: x de la fachada
const FAC = 17.5, MYX = -17.5;
const SH_baecker = () => GW.SHOPS.baecker.position;
