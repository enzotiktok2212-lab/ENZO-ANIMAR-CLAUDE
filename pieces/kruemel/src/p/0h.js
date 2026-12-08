// ---------- ayudas de esta pieza (kruemel) ----------
const stadt_ = (n = false, env) => { if (n) night(); else day(env); use("U"); };
const haus_ = (n = false) => { if (n) night(); else day(); use('H'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
const frage = (L, txt, t0 = 0, c = ich, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
// objeto en la mano derecha (o izquierda)
const enMano = (obj, c, p = [0, -1.0, .3], r = [0, 0, 0], s = 1, left = false) => attach(obj, (left ? c.aL : c.aR).hand, p, r, s);
// migas: lluvia/puñado de migas que caen en el suelo alrededor de p (k: 0–1 progreso)
function migas(L, p, n = 30, t0 = 0, o = {}) { const t = L.lt - t0; if (t < 0) return; const r = RNG(o.seed ?? 7); const list = []; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = r() * (o.r ?? 1.2), y0 = (o.h ?? 3) + r() * 1.5, td = Math.sqrt(2 * y0 / 14) * (.8 + r() * .4), q = Math.min(t, td);
  list.push([p.x + Math.cos(a) * d * (.3 + q / td), Math.max(.12, p.y + y0 - 7 * q * q), p.z + Math.sin(a) * d * (.3 + q / td)]); } KR.set(list, o.s ?? 1); }
// migas quietas en el suelo (alfombra de migas)
function suelo(p, n = 60, R = 4, seed = 3, s = 1) { const r = RNG(seed); const list = []; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R; list.push([p.x + Math.cos(a) * d, p.y + .12, p.z + Math.sin(a) * d]); } KR.set(list, s); }
// el monstruo: aleteo (k: intensidad), cabeza que mira, patas colgando al volar
function monstruo(L, x, y, z, ry, s = 1, o = {}) { const m = show(MON, x, y, z, ry, s); const u = m.userData; const f = o.flap ?? 1; u.WG.forEach(w => { w.rotation.set(w.userData.r0.x - f * .2, w.userData.r0.y, w.userData.r0.z + w.userData.s * ((Math.sin(L.T * (o.fs ?? 9)) * .5 + .5) * f * 1.3)); });
  u.H.rotation.set(o.hx ?? Math.sin(L.T * 2.3) * .08, o.hy ?? Math.sin(L.T * 1.1) * .25, 0); u.H.position.copy(u.H.userData.p0); u.H.position.z += Math.max(0, Math.sin(L.T * (o.peck ?? 0))) * .8; u.LG.forEach((l, i) => l.rotation.x = o.fly ? .5 + Math.sin(L.T * 3 + i) * .1 : 0);
  u.BOW.visible = !!o.bow; return m; }
// la tele de la Oma encendida / apagada
const tele = (on = true) => { ST.scr.visible = on; ST.OFF.visible = !on; };
const villa_ = (n = false) => { if (n) night(); else day(); use('VI'); };
const nest_ = () => { day('misty_pines'); use('NE'); };
const stube_ = (h = 1, f = 30) => { inside(h, f); use('ST'); };
const markt_ = (n = false) => { if (n) night(); else day(); use('M'); };
const schlaf_ = () => { inside(.25, 4); SZ.lmp.visible = true; use('SZ'); MODE = 'night'; renderer.toneMappingExposure = .8; };
const sitz = (c, x, seatY, z, ry, L, pose = {}) => sit(c, x, seatY, z, ry, L, pose);
// mirada hacia un punto
const mira = (c, p) => { c.root.rotation.y = faceTo(c.root.position, p); };
// poses
const PICK = (L, i = 0, ph = 0) => { const k = (Math.sin(L.T * 4 + i + ph) * .5 + .5); return { crouch: .25 + k * .25, lean: .35 + k * .35, aRx: .9 + k * .8, aRe: .3, aLx: .4, headX: .3 + k * .2 }; };
const UP2 = { aLx: 2.8, aRx: 2.8, aLz: .45, aRz: .45, aLe: .3, aRe: .3 };
const OFFER = { aRx: 1.45, aRe: .25, aRz: -.05, aLx: .2 };
const HOLD2 = { aLx: 1.2, aRx: 1.2, aLe: 1.1, aRe: 1.1, aLz: -.15, aRz: -.15 };
const hug = (L, i = 0) => ({ aLx: 1.4, aRx: 1.4, aLz: -.9, aRz: -.9, aLe: 1.3, aRe: 1.3, lean: .1 + Math.sin(L.T * 3 + i) * .03 });
// corazones que suben sobre la cabeza
function herz(c, L, t0 = 0, n = 2) { if (!at(L, t0)) return; const h = hp(c), s = c.spec.scale || 1; for (let i = 0; i < n; i++) { const k = ((L.lt - t0) * .8 + i / n) % 1; badge3('heart', '', h.clone().add(V((i - (n - 1) / 2) * 1.2 * s, (1.6 + k * 2.2) * s, 0)), Math.min(1, (L.lt - t0) * 3), .35 * (1 - k * .5)); } }
// «puf»: desaparecer con polvo y chispas (k0 = tiempo local)
function puf(c, L, t0) { if (L.lt >= t0) { c.root.visible = false; dust(c.root.position, t0 + L.t0, L.T, 18, 1.4); funkenAt(c.root.position.clone().add(V(0, 2.5, 0)), L, t0); } }
const funkenAt = (p, L, t0 = 0) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray(), { size: 1.6 }); };
// caras rápidas
const happy = (c, L) => cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
const shock = (c, L) => cara(c, L.T, { expr: 'shock', mouth: 'o' });
