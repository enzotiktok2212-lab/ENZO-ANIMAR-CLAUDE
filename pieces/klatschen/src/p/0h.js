// ---------- ayudas de esta pieza ----------
const SW = .3;   // altura de la acera (Stadt)
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
// tiptoe (de puntillas, lento, brazos encogidos)
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// linterna en la mano derecha de ch, apuntando hacia delante (brazo levantado)
function torch(ch, on = 1, aim = 0) { if (!on) { LAMPE.visible = false; return; } attach(LAMPE, ch.aR.hand, [0, -.55, .25], [PI / 2 - .15 + aim, 0, 0], .55); LAMPE.userData.spot.intensity = on * 380; LAMPE.userData.cone.visible = on > 0; LAMPE.userData.lens.visible = true; }
// la casa tiembla (KLATSCH): h = casa (grupo), amt 0..1
function shakeHouse(h, T, amt = 1) { h.position.y = Math.abs(Math.sin(T * 26)) * .35 * amt; h.rotation.z = Math.sin(T * 31) * .012 * amt; h.rotation.x = Math.sin(T * 23 + 1) * .006 * amt; }
// anillos de sonido que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
// KLATSCH en pantalla: una etiqueta por palabra KLATSCH ya dicha en [a, b), en posiciones alternas, con pop
function klatschFX(L, a, b, o = {}) { const ws = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] >= a - .01 && w[0] < b); const P = o.pos || [[.3, .22], [.7, .3], [.32, .4], [.68, .2], [.5, .14]];
  ws.forEach((w, i) => { const k = (L.T - w[0]) / .5; if (k < 0) return; const [x, y] = P[i % P.length]; badge(i % 2 ? 'gold' : 'red', 'KLATSCH!', x * W, y * H, k, clamp(1.6 - k * .5), (o.sc ?? 1.05) * (1 + i * .06)); }); }
// latido de pantalla en cada KLATSCH (sacudida corta de cámara)
function klatschHit(L, a, b, amt = 1) { for (const w of WORDS) { if (!/KLATSCH/.test(w[2]) || w[0] < a - .01 || w[0] >= b) continue; const d = L.T - w[0]; if (d >= 0 && d < .16) SHAKE = Math.max(SHAKE, amt * (1 - d / .16)); } }
// zzz flotando sobre un punto (dormir)
function zzz(c, T) { for (let i = 0; i < 3; i++) { const k = (T * .7 + i / 3) % 1; badge('cyan', 'z', 0, 0, 1, 1 - k, .45 + k * .4); const b = BAD_[BAD_.length - 1]; b.w3 = c.clone().add(V(.6 + k * 1.6 + i * .2, k * 3, 0)); } }
// pop de una etiqueta en el mundo (sobre un punto 3D) con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
// flash sepia/b&n (recuerdo)
function recuerdo(a = 1) { BW = .85 * a; TINT = `rgba(120,80,30,${(.16 * a).toFixed(3)})`; }
// tumbado en la cama (cabeza hacia -z): como en schlafwandler
function lie(ch, x, zP, top = 4.15, L = null, p = {}) { const s = ch.spec.scale || 1; put(ch, x, top + .55 * s, zP + 4.6 * s, 0); ch.root.rotation.x = -PI / 2; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12, ...p }]], { T: L ? L.T : 0, weight: false }); return ch; }
// sentado en la cama (incorporado de golpe): k 0 = tumbado, 1 = sentado
function sitUp(ch, x, zP, k, L, p = {}) { const s = ch.spec.scale || 1; lie(ch, x, zP, 4.15, L); const e = easeOut(clamp(k)); ch.root.rotation.x = -PI / 2 + e * PI / 2; ch.root.position.y = lerp(4.15 + .55 * s, sitY(ch, 3.9), e); ch.root.position.z = lerp(zP + 4.6 * s, zP + 1.4, e); if (e > .4) actuar(ch, L.lt, [[0, { lLx: 1.5 * e, lRx: 1.5 * e, ...p }]], { T: L.T, weight: false }); }
