// ---------- ayudas de esta pieza (himmel) ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
// gesto de roblox-shorts encima de la pose de reposo (con anticipación y rebote): ges(ch, x, z, ry, L, 'senalar', t0, expr)
function ges(ch, x, y, z, ry, L, name, t0 = 0, expr = 'neutral', ex = {}, base = {}) { put(ch, x, y, z, ry); const b = { headY: Math.sin(L.T * .9 + ch.seed) * .08, ...base }; ponGesto(ch, name, L.lt - t0, b); cara(ch, L.T, { expr, ...ex }); return ch; }
// señalar hacia arriba (al cielo) con el brazo derecho
const UPP = { aRx: 2.75, aRz: .12, aRe: .05, aLx: .25, headX: -.55, lean: -.12 };
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
// un Langer colgando sobre (x, z), con la cara a altura y; st: estado (lid, look, point…)
function lang(Lg, L, x, y, z, ry = 0, s = 1, st = {}) { const topY = y + (Lg.Lb + 5.4 * Lg.s + 2) * s; placeLanger(Lg, x, topY, z, ry, s); langerAt(Lg, L.T, st); return Lg; }
// cierre de párpados entre t0 y t0 + d (0 → 1)
const lidK = (L, t0, d = .35) => easeInOut(clamp((L.lt - t0) / d));
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
function lila(a = 1) { TINT = `rgba(70,20,110,${(.22 * a).toFixed(3)})`; }
// mirar arriba (cabeza hacia atrás)
const LOOKUP = { headX: -.62, lean: -.1, aLx: .15, aRx: .15 };
// Fernglas (prismáticos) en las manos
function fernglas(ch) { const g = KAMERA; attach(g, ch.aR.hand, [ -.9, -.3, .6], [0, 0, 0], .8); }
// lluvia alrededor de la cámara
function regenAn(L, c, r = 22, h = 40) { REGEN.visible = true; REGEN.userData.set(c, L.T, { r, h }); }
// la lona rota de la Gasse (z = 185): 0 = casi entera, 1 = con agujero
function rotaLona(i) { RIPL.forEach(l => { l.visible = false; HIDDEN.push(l); }); RIP[i].visible = true; }
function lie(ch, x, zP, top = 4.15, L = null, p = {}) { const s = ch.spec.scale || 1; put(ch, x, top + .55 * s, zP + 4.6 * s, 0); ch.root.rotation.x = -PI / 2; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12, ...p }]], { T: L ? L.T : 0, weight: false }); return ch; }
