// ---------- ayudas de esta pieza (hase) ----------
const strasse_ = (n = false, env) => { if (n) night(); else day(env); use('ST'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const yell = L => Math.sin(L.T * 30) > -.3 ? 'talk_wide' : 'o';
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const frage = (L, txt, t0 = 0, c = ich, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
// conejo: pone, orejas vivas, cola que tiembla, respira
function hase(c, L, x, y, z, ry = 0, o = {}) { put(c, x, y, z, ry); orejas(c, L.T, o.ears || 'idle', 1); if (c.props.tail) c.props.tail.position.x = Math.sin(L.T * 9) * .06; const b = 1 + Math.sin(L.T * 3.2 + c.seed) * .015; c.spine.scale.set(b, b, b); boca(c, o.boca ?? 0, L); return c; }
// boca del conejo: 0 cerrada, 1 abierta del todo (el diente baja con el labio de arriba)
function boca(c, k, L) { const m = c.props.boca; if (!m) return; m.visible = k > .02; m.scale.set(1, Math.max(.01, k), 1); if (c.props.diente) c.props.diente.position.y = .31 + k * .06; }
// saltito de conejo (fase continua): altura h, f saltos/s
const hop = (c, L, base = 0, h = .7, f = 2.2, o = {}) => { const p = (L.T * f + (o.ph ?? 0)) % 1, y = Math.sin(p * PI) * h; c.root.position.y = base + y; act(c, L, [[0, { lLx: -y * .8, lRx: -y * .8, lLk: y * .9, lRk: y * .9, aLx: .4 + y * .6, aRx: .4 + y * .6, crouch: p > .9 || p < .1 ? .12 : 0 }]]); return y; };
// rayos de velocidad (2D) del grito y del susto
function rayos(L, k = 1, col = '255,255,255') { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2 + r() * .05, r0 = 300 + r() * 220, r1 = r0 + 260 + r() * 500; c.strokeStyle = `rgba(${col},${(.22 + r() * .35) * k})`; c.lineWidth = 4 + r() * 10; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
// «PATRICK!»: el conejo se estira, orejas de punta, boca enorme, temblor, rayos y golpe de cámara
function grita(c, L, o = {}) { const e = clamp(L.lt / .12); orejas(c, L.T, 'up', 1); c.root.position.y += Math.abs(Math.sin(L.T * 40)) * .08;
  act(c, L, [[0, { lean: -.08, headX: -.32, aLx: -.3, aRx: -.3, aLz: .35, aRz: .35, aLe: .2, aRe: .2, crouch: .08 }], [.08, { lean: -.22, headX: -.42, aLx: -.6, aRx: -.6, aLz: .7, aRz: .7, sx: .1 }]]);
  cara(c, L.T, { eyes: 'squint', mouth: 'talk_wide', expr: 'angry', noBlink: true }); boca(c, .95 + Math.sin(L.T * 26) * .12, L); if (o.rayos !== false) rayos(L, e); SHAKE = Math.max(SHAKE, .5 * (1 - clamp(L.lt / .6))); }
// cámara frontal a la cara de un conejo (más cerca que onFace: su cabeza es pequeña)
function caraHase(c, d, dy = 0, side = 0, fov = 40, k = 0, d2 = null) { onFace(c, d, dy, side, fov, k, d2); }
// conejos de relleno: siempre distintos
const H_ = i => HASEN[i % HASEN.length];
// nuestra puerta / la casa abandonada
const UNS = V(0, 0, -9), SPUKP = V(0, 0, 9), FENSTER = () => wpos(ST.SPUK.WG);
const openDoor = (d, k) => { d.rotation.y = lerp(0, -1.9, easeOut(clamp(k))); };
// el cuarto de noche
function szNacht(moon = 30, lamp = 0) { inside(.18, 6); use('SZ'); lp(0, SX - 7, 8, -9, moon, 0x9ab8ff, 26); if (lamp) lp(1, SX + 6.5, 5.6, -8.4, lamp, 0xffc070, 16); }
// confeti / chispas
const funk = (L, p, t0 = 0, n = 30) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray ? p.toArray() : p, { size: 1.4 }); };
// gente de la familia a la mesa (sentados)
function familieAmTisch(L, o = {}) { inside(1, 34); use('EZ'); const s = [[mama, -3, 3.8, PI], [papa, 1.5, 3.8, PI], [ich, -1.5, -3.8, 0], [OLD[1], 3, -3.8, 0]];
  for (const [c, dx, dz, ry] of s) { sit(c, EZX + dx, 2.4, dz * .95, ry, L, { aLx: .6, aRx: .7, aLe: 1.2, aRe: 1.0 }); } return s; }
// luz de relleno sobre la fachada de la casa abandonada (atardecer cálido / luna fría)
const spukFill = (n = false) => { if (n) { lp(2, 0, 9, 4, 120, 0x9ab8ff, 30); lp(3, 6, 4, 7, 60, 0x7a9aff, 18); } else { lp(2, 0, 9, 4, 140, 0xffc890, 30); lp(3, 6, 4, 7, 70, 0xffa060, 20); } };
// acostado boca arriba con la cabeza sobre la almohada (zHead) y la manta por encima del cuerpo
function acostado(c, x, y, zHead, L) { put(c, x, 0, 0, 0); act(c, L, [[0, { aLx: .1, aRx: .1 }]]); const h = hp(c).y; c.root.rotation.x = -PI / 2; c.root.position.set(x, y, zHead + h); SZ.duv.position.y = 3.7; return c; }
// salón sin la mesa (para planos de grupo de pie)
const sinTisch = () => { EZ.T.visible = false; EZ.CH.forEach(c => c.visible = false); };
