// ---------- ayudas de esta pieza (tiere) ----------
const stadt_ = (env) => { day(env); use('D'); };
const lager_ = () => { day('farm_field'); use('MA'); };
const nachtLager_ = () => { mond(6); use('MA'); };
const bruch_ = (f = 5) => { mond(f); use('SB'); };
const wald_ = () => { mond(5); use('WA'); };
const brueck_ = () => { day('farm_field'); use('BR'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
function rayos(L, k = 1) { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2 + r() * .05, r0 = 320 + r() * 200, r1 = r0 + 240 + r() * 460; c.strokeStyle = `rgba(255,255,255,${(.2 + r() * .3) * k})`; c.lineWidth = 4 + r() * 8; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
function anillo(p, k, r = 120) { FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.strokeStyle = '#ff2a3a'; c.lineWidth = 14; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 10; c.beginPath(); c.arc(x, y, r * U, -PI / 2, -PI / 2 + PI * 2 * clamp(k)); c.stroke(); c.restore(); }); }
// coordenadas del mundo de cada escenario
const MW = (x, z) => [MAX + x, z], SBW = (x, z) => [SBX + x, z];
// espadas en las manos: modo 'up' (en guardia, hojas hacia delante y arriba), 'down' (bajadas), 'back' (envainadas: no se ven)
function espadas(c, m = 'up', n = 2) { if (m === 'back') return; const r = m === 'up' ? [-PI / 2 + .35, 0, 0] : m === 'low' ? [-PI / 2 - .5, 0, 0] : [0, 0, 0];
  attach(SW[0], c.aR.hand, [0, -.5, .15], r, 1); if (n > 1) attach(SW[1], c.aL.hand, [0, -.5, .15], r, 1); }
const jonasSchwert = (c, m = 'up') => attach(SW[2], c.aR.hand, [0, -.5, .15], m === 'up' ? [-PI / 2 + .35, 0, 0] : [0, 0, 0], 1);
// pose de guardia con dos espadas (fase para respirar)
const GUARD = T => ({ aRx: 1.3, aRz: -.15, aRe: .7, aLx: 1.0, aLz: .25, aLe: 1.2, lLx: .35, lRx: -.3, lLk: .3, lRk: .2, crouch: .12 + Math.sin(T * 2) * .02, lean: .08 });
// tajo con dos brazos: fase 0..1 (arriba → abajo cruzando)
const CUT = k => ({ aRx: lerp(2.9, .6, k), aRz: lerp(.3, -.5, k), aRe: .2, aLx: lerp(2.6, .9, k), aLz: lerp(-.2, .6, k), aLe: .3, twist: lerp(-.4, .5, k), lean: lerp(-.1, .3, k), lLx: .5, lRx: -.4, lLk: .4, crouch: lerp(0, .25, k) });
// mandíbula del lobo al hablar, ojos que brillan, cola
const knurr = (c, L, a, b) => { const m = kitLips(L.T, spoken(a, b)); if (c.jaw) c.jaw(m === 'talk_wide' ? 1 : m === 'talk' ? .6 : m === 'o' ? .4 : .05); };
const glow = (c, on = true) => { if (c.props.glow) c.props.glow.visible = on; };
const zunge = (c, L) => { if (c.props.tongue) c.props.tongue.scale.z = Math.max(0, Math.sin(L.T * 9 + c.seed)) * 1.2; };
// animales amenazando (encorvados, garras delante)
const PROWL = (T, i = 0) => ({ crouch: .3, lean: .35, aLx: 1.3 + Math.sin(T * 3 + i) * .2, aRx: 1.3 - Math.sin(T * 3 + i) * .2, aLz: .3, aRz: .3, aLe: .6, aRe: .6, headX: -.25, lLx: .4, lRx: -.2, lLk: .5, lRk: .3 });
function bestie(c, L, x, z, ry, i = 0, o = {}) { put(c, x, 0, z, ry); act(c, L, [[0, o.pose ? o.pose(L.T, i) : PROWL(L.T, i)]]); cara(c, L.T, { expr: o.expr ?? 'angry', mouth: o.mouth ?? (Math.sin(L.T * 4 + i) > 0 ? 'grimace' : 'o') }); if (o.glow !== false && MODE === 'night') glow(c); zunge(c, L); return c; }
// cachorros: respiran, mueven la cola y la cabeza
function junge(L, cx, y, cz, ry = 0, o = {}) { CUBS.forEach((c, i) => { const a = ry + (i - 1) * .5; show(c, cx + Math.sin(a) * (o.r ?? 1.6) + (i - 1) * 1.4, y, cz + Math.cos(a) * .3 + (i === 1 ? .6 : 0), ry + (i - 1) * .3, o.s ?? 1); c.scale.y *= 1 + Math.sin(L.T * 3 + i) * .03;
  c.userData.head.rotation.set(Math.sin(L.T * 1.5 + i) * .1 - (o.up ?? 0), Math.sin(L.T * .8 + i * 2) * .3, Math.sin(L.T * 1.2 + i) * .12); c.userData.tail.rotation.z = Math.sin(L.T * 5 + i) * .6; }); }
// soldados del campamento (extras humanos con espada)
function soldat(c, L, x, z, ry, i = 0, m = 'train') { put(c, x, 0, z, ry); if (m === 'train') { const k = (L.T * 1.3 + i * .37) % 1; act(c, L, [[0, k < .5 ? { aRx: lerp(2.6, .7, k * 2), aRe: .3, lean: .15, lLx: .3, lRx: -.3 } : { aRx: lerp(.7, 2.6, (k - .5) * 2), aRe: .3, lLx: .3, lRx: -.3 }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); }
  else crowdGuy(c, x, z, L, i, { mode: m, ry }); return c; }
const tailAll = T => { for (const c of POOL) if (c.root.visible && c.tailT && !c._tail) c.tailT(T, 1); };
