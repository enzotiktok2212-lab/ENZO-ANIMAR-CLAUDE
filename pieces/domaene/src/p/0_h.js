// ===== ayudas de DOMAENE =====
let dN = 0, rN = 0, bN = 0; const lin = k => k;
// A(n, i): segundo en que empieza la palabra i de la frase n (tiempos.txt)
const SATZ = {}; for (const w of WORDS) (SATZ[w[3]] ??= []).push(w[0]); const A = (n, i = 0) => { const s = SATZ[n]; if (!s || s[i] == null) throw new Error(`A(${n},${i})`); return Math.max(0, +(s[i] - .02).toFixed(3)); };
const ROT = [1.5, .42, .12], CYA = [.2, 1.1, 1.5], ROS = [1.5, .42, 1.05], GOL = [1.5, 1, .25], VIO = [.75, .4, 1.5], GRU = [.4, 1.4, .5], ORA = [1.5, .7, .15], WEI = [1.3, 1.3, 1.4], BLA = [.25, .6, 1.6];
const PO = (k, x = 0, y = 0, z = 0) => V(X[k] + x, y, z);
// ort: enciende un escenario con su luz y centra la sombra en (x, z)
function ort(k, l, x = 0, z = 0, s = 16, o = {}) { use(k); licht(l, o); sh(PO(k, x, 3, z), s); return X[k]; }
// cámara relativa al origen del escenario: [x,y,z, tx,ty,tz, fov]
const kam = (L, k, a, b = a, e = lin) => { const o = q => [q[0] + X[k], q[1], q[2], q[3] + X[k], q[4], q[5], q[6] ?? 46]; cm(o(a), o(b), L.k, e); };
const cf = (c, L, f) => f.talk ? talk(c, L.T, L.t0 - .1, L.t1, f.talk, f.x ?? {}) : cara(c, L.T, f);
const steh = (L, k, c, x, y, z, ry, pose, f = { expr: 'neutral' }) => { put(c, X[k] + x, y, z, ry); actuar(c, L.lt, Array.isArray(pose) ? pose : [[0, pose]], { T: L.T }); cf(c, L, f); return c; };
const gehe = (L, k, c, x, z, ry, v = 4, f = { expr: 'neutral' }, o = {}) => { caminar(c, L.lt + .4, { x: X[k] + x - Math.sin(ry) * v * .4, z: z - Math.cos(ry) * v * .4, ry, speed: v, y: o.y ?? 0, accel: .01, T: L.T, run: o.run, extra: o.extra }); cf(c, L, f); return c; };
const setz = (L, k, c, x, seat, z, ry, pose = {}, f = { expr: 'neutral' }) => { sit(c, X[k] + x, seat, z, ry, L, pose); cf(c, L, f); return c; };
const inHand = (o, c, side = 'R', d = [0, 0, 0], r = [0, 0, 0], s = 1) => POST.push(() => { c.root.updateMatrixWorld(true); const h = (side === 'L' ? c.aL : c.aR).hand.localToWorld(V(0, -.3, .3)); o.visible = true; o.position.copy(h).add(V(...d)); o.rotation.set(...r); o.scale.setScalar(s); });
const top_ = (t, L, k0 = .15, kind = 'big', y = .15) => badge(kind, t, W / 2, H * y, clamp((L.lt - k0) / .3));
const dome = (k, x, y, z, r, a, b = a, op = 1, o = {}) => DOME[dN++ % 12].set(X[k] + x, y, z, r, a, b, op, o);
const ring = (k, x, y, z, r, c, op = 1, q = 1) => RING[rN++ % 5].set(X[k] + x, y, z, r, c, op, q);
const blitz = (sd, a, b, w, col) => BOLT[bN++ % 4].set(sd, a, b, w, col);
function augen(c, col, k = 1, s = 1.1) { if (k <= 0) return; c.root.updateMatrixWorld(true); const sc = c.spec.scale || 1; for (const x of [-.2, .2]) { const e = EYEG[eyeN++]; if (!e) return; const p = c.head.localToWorld(V(x, .8, .86)); e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); const q = s * sc * k * .62; e.scale.set(q, q, 1); e.material.rotation = .2; } }
function funke(p, col, s) { const e = EYEG[eyeN++]; if (!e || s <= 0) return; e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); e.scale.set(s, s, 1); }
function schock(p, r, col, op = 1, i = 0) { const o = SCHOCK[i]; if (r <= 0 || op <= 0) return; o.visible = true; o.position.copy(p); o.scale.setScalar(r); o.material.uniforms.col.value.set(...col); o.material.uniforms.op.value = op; }
// esquirlas: estallido desde p, t segundos después; m: 0 naranja 1 cian 2 rosa 3 cristal
function splitter(p, t, m = 0, n = 60, v = 9, s = .7, r0 = 1) { if (t < 0) return; SHARD.forEach((o, i) => { if (i >= n) return; const r = RNG(i * 17 + 3); const a = r() * 6.283, u = r(), w = v * (.4 + r()); o.visible = true; o.material = SHM[Array.isArray(m) ? m[i % m.length] : m]; let y = p.y + u * r0 + u * w * t - 9 * t * t; if (y < .2) y = .2; const q0 = r0 * Math.sqrt(1 - u * u) + w * t; o.position.set(p.x + Math.cos(a) * q0, y, p.z + Math.sin(a) * q0); o.rotation.set(t * 8 * r() + i, t * 7 * r(), i); const q = s * (.35 + r() * .9); o.scale.set(q, q * .7, q * .14); }); }
function risse(k, col = '255,255,255', cy0 = .36) { if (k <= 0) return; FX2D.push(c => { const r = RNG(77), cx = W * .5, cy = H * cy0; c.save(); c.lineCap = c.lineJoin = 'round'; c.shadowColor = `rgba(${col},1)`; c.shadowBlur = 26; for (let i = 0; i < 13; i++) { let a = i / 13 * 6.283 + r() * .3, x = cx, y = cy; const n = 9; c.strokeStyle = `rgba(${col},.95)`; for (let j = 0; j < n; j++) { if (j / n > k) break; const l = 95 + r() * 90; a += (r() - .5) * .9; const nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; c.lineWidth = Math.max(2, 13 - j * 1.3); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); if (r() < .6) { const b = a + (r() < .5 ? 1 : -1) * .9, m = 60 + r() * 110; c.lineWidth = 4; c.beginPath(); c.moveTo(nx, ny); c.lineTo(nx + Math.cos(b) * m, ny + Math.sin(b) * m); c.stroke(); } x = nx; y = ny; } } c.restore(); }); }
function speed(k, col = '255,255,255', n = 46) { FX2D.push(c => { const r = RNG(Math.floor(k * 9) + 5); c.save(); c.translate(W / 2, H * .4); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 560 + r() * 260, l = 700; c.rotate(a); c.fillStyle = `rgba(${col},${.16 + r() * .3})`; c.beginPath(); c.moveTo(d, 0); c.lineTo(d + l, -5 - r() * 9); c.lineTo(d + l, 5 + r() * 9); c.fill(); c.rotate(-a); } c.restore(); }); }
// manos juntas y apertura (expansión de dominio)
const HAND = { aLx: 1.42, aRx: 1.42, aLz: -.6, aRz: -.6, aLe: .42, aRe: .42, headX: .04 }, AUF = { aLx: .7, aRx: .7, aLz: 1.35, aRz: 1.35, aLe: .15, aRe: .15, lean: -.1, headX: -.1 };
const KREUZ = { aLx: .72, aRx: .8, aLz: -.42, aRz: -.42, aLe: 1.15, aRe: 1.15, lean: -.05 }, HUEFTE = { aLx: .1, aRx: .1, aLz: .75, aRz: .75, aLe: 1.5, aRe: 1.5, lean: -.04 }, FRONT = { aRx: 1.58, aRz: -.12, aRe: .05, aLz: .15, aLe: .3 };
const zorn = T => ({ ...GEST.fists, aLx: 1 + Math.sin(T * 23) * .07, aRx: 1 + Math.sin(T * 21) * .07 }); const tanz = (T, i = 0) => { const b = T * 7.2, s = Math.sin(b), c = Math.sin(b / 2); return { aLx: 1.5 + s * 1.2, aRx: 1.5 - s * 1.2, aLz: .35, aRz: .35, aLe: .9, aRe: .9, sx: c * .34, twist: c * .32, headZ: -c * .16, lLx: Math.max(0, s) * .7, lRx: Math.max(0, -s) * .7, lLk: Math.max(0, s) * 1.1, lRk: Math.max(0, -s) * 1.1, crouch: Math.abs(s) * .1, lean: .04 }; };
const zitter = (c, L, a = 1) => { const s = shiver(L.T, a); c.root.position.x += s.sx; c.head.rotation.z += s.headZ; };
// alumnado de fondo: lista [x, z, ry, modo]
const leute = (L, k, l, o = {}) => l.forEach(([x, z, ry, m, e], i) => { const c = PUB[(i + (o.from ?? 0)) % 24]; crowdGuy(c, X[k] + x, z, L, i, { ry, jit: 0, mode: m, expr: e, y: o.y, seat: o.seat, speed: o.speed }); });
const laub = (L, k) => {}; const P2 = (k, x, y, z) => V(X[k] + x, y, z);
const klo = (i, x, y, z, s = 1) => { const o = KLOSS[i % 60]; o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
const schein = (k, x, z, col, i = 90, y = 9) => k1(V(X[k] + x, y, z), col, i), schein2 = (k, x, z, col, i = 90, y = 9) => k2(V(X[k] + x, y, z), col, i);
