// ---------- ayudas de esta pieza (spuren) ----------
const SW = .3;   // altura de la acera (Stadt)
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// rastro detrás de un personaje que camina: de (pos − dir·len) hasta sus pies
function trailBehind(c, L, col = 'blau', o = {}) { const p = c.root.position, a = c.root.rotation.y, s = c.spec.scale || 1, len = o.len ?? 16;
  SP.trail([[p.x - Math.sin(a) * len, p.z - Math.cos(a) * len], [p.x - Math.sin(a) * .5 * s, p.z - Math.cos(a) * .5 * s]], { col, t: L.T, seed: (c.seed || 3) % 97, y: o.y ?? 0, stride: o.stride ?? 1.25 * s, side: .5 * s, s: .95 * s, kind: o.kind, fade: o.fade ?? true }); }
// caminante con rastro
function walker(c, L, x, z, ry, col = 'blau', o = {}) { walk(c, L, x, z, ry, o.sp ?? 2.4, o.i ?? 0, o); trailBehind(c, L, col, o); return c; }
// perro salchicha caminando (con rastro verde de patas)
function dog(d, L, x, z, ry, sp = 2.6, o = {}) { const dd = sp * L.lt; d.visible = true; d.position.set(x + Math.sin(ry) * dd, (o.y ?? 0) + Math.abs(Math.sin(L.T * 16)) * .08, z + Math.cos(ry) * dd); d.rotation.set(0, ry, 0); d.scale.setScalar(o.s ?? 1); d.userData.set(false, L.T);
  const p = d.position, len = o.len ?? 12; SP.trail([[p.x - Math.sin(ry) * len, p.z - Math.cos(ry) * len], [p.x - Math.sin(ry) * 1.6, p.z - Math.cos(ry) * 1.6]], { col: 'gruen', kind: 'paw', t: L.T, seed: 7, y: o.y ?? 0, stride: .8, side: .3, s: .9, fade: true }); return d; }
function katze(c, L, x, z, ry, sp = 2.2, o = {}) { const dd = sp * L.lt; c.visible = true; c.position.set(x + Math.sin(ry) * dd, (o.y ?? 0) + Math.abs(Math.sin(L.T * 14)) * .06, z + Math.cos(ry) * dd); c.rotation.set(0, ry, 0); c.scale.setScalar(o.s ?? 1); c.userData.tail.rotation.y = Math.sin(L.T * 4) * .4;
  if (o.trail !== false) { const p = c.position, len = o.len ?? 10; SP.trail([[p.x - Math.sin(ry) * len, p.z - Math.cos(ry) * len], [p.x - Math.sin(ry) * 1.2, p.z - Math.cos(ry) * 1.2]], { col: 'gruen', kind: 'paw', t: L.T, seed: 9, y: o.y ?? 0, stride: .75, side: .28, s: .8, fade: true }); } return c; }
// móvil con linterna en la mano derecha (brazo levantado hacia delante)
function handy(ch, on = 1) { attach(HANDY, ch.aR.hand, [0, -.45, .3], [-PI / 2, 0, 0], .9); HANDY.userData.sp.intensity = on * 260; HANDY.userData.cone.visible = on > 0; HANDY.userData.led.visible = on > 0; }
const HANDP = { aRx: 1.45, aRe: .25, aRz: .05 };
// luz de color sobre un rastro (para que el brillo tiña a los personajes y el suelo)
function glowAt(i, x, y, z, col = 'blau', k = 30, d = 22) { const c = SPC[col]; lp(i, x, y, z, k, new THREE.Color(c[0], c[1], c[2]).getHex(), d); }
// pop de una etiqueta en el mundo (sobre un punto 3D) con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
// recuerdo (sepia suave)
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// tumbado en la cama (cabeza hacia -z) y sentarse de golpe
function lie(ch, x, zP, top = 4.15, L = null, p = {}) { const s = ch.spec.scale || 1; put(ch, x, top + .55 * s, zP + 4.6 * s, 0); ch.root.rotation.x = -PI / 2; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12, ...p }]], { T: L ? L.T : 0, weight: false }); return ch; }
function sitUp(ch, x, zP, k, L, p = {}) { const s = ch.spec.scale || 1; lie(ch, x, zP, 4.15, L); const e = easeOut(clamp(k)); ch.root.rotation.x = -PI / 2 + e * PI / 2; ch.root.position.y = lerp(4.15 + .55 * s, sitY(ch, 3.9), e); ch.root.position.z = lerp(zP + 4.6 * s, zP + 1.4, e); if (e > .4) actuar(ch, L.lt, [[0, { lLx: 1.5 * e, lRx: 1.5 * e, ...p }]], { T: L.T, weight: false }); }
// criatura: k 0..1 (estirado), con pose de cuatro patas (brazos al suelo) y cabeza
function bestia(ch, L, x, z, ry, k, o = {}) { put(ch, x, 0, z, ry); const ka = o.ka ?? k, kl = o.kl ?? k; const hip = kreatur(ch, k, o.eyes ?? k, ka, kl); const w = Math.sin(L.T * (o.walk ?? 0) * 3);
  applyPose(ch, { hipY: hip, lean: ka * .85 + (o.lean ?? 0), aLx: ka * .55 + w * .25 * (o.walk ? 1 : 0), aRx: k * .55 - w * .25 * (o.walk ? 1 : 0), aLz: k * .25, aRz: k * .25, lLx: -k * .25 - w * .2, lRx: -k * .25 + w * .2, headX: -ka * .9 + (o.headX ?? 0), headY: o.headY ?? 0, ...(o.pose || {}) });
  cara(ch, L.T, { expr: k > .3 ? 'angry' : (o.expr || 'neutral'), eyes: k > .3 ? 'squint' : undefined, mouth: o.mouth ?? (k > .3 ? 'grimace' : undefined) }); ch.blob.scale.setScalar(1 + k * 2); return ch; }
// la casa de la familia (Mondtal): puerta y punto delante
const doorP = () => { const p = hW(MD.pv); return p; };
// anillos de sonido que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
