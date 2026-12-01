// ---------- ayudas de esta pieza ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// HUSS: la casa tiembla (h = casa {g}), amt 0..1; sacudida visible pero sin atravesar el suelo
function shakeHouse(h, T, amt = 1) { const g = h.g || h; g.position.y = Math.abs(Math.sin(T * 26)) * .45 * amt; g.rotation.z = Math.sin(T * 31) * .016 * amt; g.rotation.x = Math.sin(T * 23 + 1) * .008 * amt; g.scale.set(1 + Math.sin(T * 29) * .006 * amt, 1 + Math.abs(Math.sin(T * 26)) * .012 * amt, 1); }
// intensidad del HUSS en T: 1 durante un tramo de HUSS (con caída de 0,25 s), 0 fuera
const HUSSW = WORDS.filter(w => /HUSS/.test(w[2]));
const HB = []; for (const w of HUSSW) { if (HB.length && w[0] - HB[HB.length - 1][1] < .9) HB[HB.length - 1][1] = w[1]; else HB.push([w[0], w[1]]); }
function hussAmt(T) { for (const [a, b] of HB) { if (T >= a - .05 && T <= b + .25) return T > b ? 1 - (T - b) / .25 : 1; } return 0; }
// golpe por cada HUSS (pico en la palabra) para el temblor de cámara
function hussHit(L, amt = 1) { for (const w of HUSSW) { const d = L.T - w[0]; if (d >= 0 && d < .16) SHAKE = Math.max(SHAKE, amt * (1 - d / .16)); } }
// HUSS! en pantalla: una etiqueta por palabra HUSS ya dicha en el plano, en posiciones alternas
function hussFX(L, o = {}) { const ws = HUSSW.filter(w => w[0] >= L.t0 - .01 && w[0] < L.t1); const P = o.pos || [[.3, .2], [.7, .28], [.34, .36], [.66, .17], [.5, .12]];
  ws.forEach((w, i) => { const k = (L.T - w[0]) / .4; if (k < 0) return; const [x, y] = P[(i + (o.off || 0)) % P.length]; badge(i % 2 ? 'gold' : 'red', 'HUSS!', x * W, y * H, k, clamp(1.6 - k * .5), (o.sc ?? 1.1) * (1 + i * .05)); }); }
// anillos de sonido que se expanden desde c
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
function zzz(c, T) { for (let i = 0; i < 3; i++) { const k = (T * .7 + i / 3) % 1; badge('cyan', 'z', 0, 0, 1, 1 - k, .45 + k * .4); const b = BAD_[BAD_.length - 1]; b.w3 = c.clone().add(V(.6 + k * 1.6 + i * .2, k * 3, 0)); } }
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
function recuerdo(a = 1) { BW = .5 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// tiempo de una palabra (primera aparición desde t)
const wt = (re, from = 0) => { const w = WORDS.find(x => x[0] >= from - .01 && re.test(x[2])); return w ? w[0] : from; };
// casas: abre/cierra la puerta (k 0..1), persianas (k 0..1) de una casa
const doorOpen = (h, k) => { h.door.rotation.y = -easeOut(clamp(k)) * 1.7; };
const rollH = (h, k) => h.rolls.forEach((r, i) => setRoll(r, clamp(k * 1.3 - (i % 3) * .15)));
// pone a un personaje en el felpudo de una casa mirando a la calle (o hacia dentro si inward)
function atDoor(ch, h, L, out = 0, p = {}, expr = 'neutral', ex = {}, inward = false, dz = 0) { const q = doorPt(h, out); return pose(ch, q.x, q.y + .3, q.z + dz, outRy(h) + (inward ? PI : 0), L, p, expr, ex); }
