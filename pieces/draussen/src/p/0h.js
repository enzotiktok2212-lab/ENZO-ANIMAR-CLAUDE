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
// altura del suelo delante de una casa según lo lejos que se esté de la puerta (porche 0–3,2; escalones 3,2–6,4; césped)
const floorY = out => out < 3.2 ? 1.45 : out < 6.4 ? 1.45 * (1 - (out - 3.2) / 3.2) : 0;
function atDoor2(ch, h, L, out, p = {}, expr = 'neutral', ex = {}, ry = null, dz = 0) { const q = doorPt(h, out); return pose(ch, q.x, floorY(out), q.z + dz, ry ?? outRy(h), L, p, expr, ex); }
// punto delante de la puerta en el mundo (out hacia la calle) a altura y
const dP = (h, out = 0, y = 0, dz = 0) => { const q = doorPt(h, out); return V(q.x, y, q.z + dz); };
// cámara frontal a una casa: dist hacia la calle, lateral dz, altura y; mirando a dP(h, out, ty)
function camHouse(h, k, a, b, e = easeInOut) { const f = (o) => { const q = doorPt(h, o[0]); const p = doorPt(h, o[0] + o[1]); return [p.x, o[2], p.z + o[3], q.x, o[4], q.z + (o[5] ?? 0), o[6] ?? 44]; }; cm(f(a), f(b), k, e); }
// hojas cayendo alrededor de c
function leaves(c, T, n = 40, R = 14) { LEAVES.forEach((l, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); const y = 16 - ((T * (1.6 + r() * 1.2) + r() * 16) % 16); l.visible = true; l.position.set(c.x + (r() - .5) * R * 2 + Math.sin(T * 1.5 + i) * 1.2, c.y + y, c.z + (r() - .5) * R * 2); l.rotation.set(T * 2 + i, T * 1.3 + i * 2, T + i); }); }
function lluvia(c, T, r = 30, h = 40) { REGEN.visible = true; REGEN.userData.set(c, T, { r, h }); }
// relámpago: destello en los instantes dados (tiempo local)
function blitz(L, ts) { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .25) { grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, (d < .06 ? .9 : .5 * (1 - d / .25))); hemi.intensity += 1.2 * (1 - d / .25); } } }
// pantalla de la tele (canvas TVC): 'netflix' (película de miedo) o 'ps' (carreras)
function tvDraw(kind, T) { const c = TVC.getContext('2d'), w = TVC.width, h = TVC.height;
  if (kind === 'netflix') { c.fillStyle = '#0a0606'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(w * .5, h * .55, 10, w * .5, h * .55, w * .6); g.addColorStop(0, '#5a1010'); g.addColorStop(1, '#0a0202'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#000'; const s = 1 + Math.sin(T * 3) * .03; c.beginPath(); c.ellipse(w * .5, h * .62, 70 * s, 95 * s, 0, 0, 7); c.fill(); for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(w * .5 + sx * 40, h * .4); c.lineTo(w * .5 + sx * 75, h * .18); c.lineTo(w * .5 + sx * 25, h * .36); c.fill(); }
    c.fillStyle = '#ffec3a'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(w * .5 + sx * 24, h * .5, 12, 7, sx * .3, 0, 7); c.fill(); } c.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(w * .5 - 36 + k * 14, h * .66); c.lineTo(w * .5 - 29 + k * 14, h * .74); c.lineTo(w * .5 - 22 + k * 14, h * .66); c.fill(); }
    c.fillStyle = '#e50914'; c.font = `700 50px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText('NETFLIX', w / 2, 12); }
  else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a8ae8'); g.addColorStop(.5, '#bfe2ff'); g.addColorStop(.5, '#4a4a52'); g.addColorStop(1, '#2a2a30'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { const y = h * .5 + ((T * 260 + k * 60) % (h * .5)); c.fillRect(w / 2 - 4, y, 8, 26); }
    c.fillStyle = '#e8203a'; c.fillRect(w / 2 - 40 + Math.sin(T * 3) * 30, h * .72, 80, 44); c.fillStyle = '#1a1a1a'; c.fillRect(w / 2 - 34 + Math.sin(T * 3) * 30, h * .72 + 8, 68, 14);
    c.fillStyle = '#2a6ad8'; c.fillRect(w / 2 + 60 + Math.sin(T * 2.2) * 40, h * .62, 60, 34);
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, w, 64); c.fillStyle = '#fff'; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PlayStation', w / 2, 34); }
  TVT.needsUpdate = true; }
// sofá del Wohnzimmer: asiento y ≈ 1,6, en (WZX + x, 3,2) mirando -z (hacia la tele)
const SOFA = (x) => V(WZX + x, 0, 3.4);
// tumbado boca arriba en el balancín (cabeza hacia +z): Leon con el edredón
function lieOnWippe(ch, L, tilt) { const w = hW(SP.WP); SP.WP.rotation.x = tilt; const s = ch.spec.scale || 1; put(ch, w.x, w.y + .55 + .5 * s, w.z + 2.6, 0); ch.root.rotation.x = -PI / 2 - tilt; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12 }]], { T: L.T, weight: false }); return ch; }
// pensar sin taparse la cara: rascarse la cabeza / dedo en la sien
const PENSAR = { aRx: 2.55, aRz: .55, aRe: 1.75, aLx: .5, aLz: -.2, aLe: 1.1, headZ: .16, headX: -.12 };
const PENSAR2 = { aLx: 2.55, aLz: .55, aLe: 1.75, aRx: .5, aRz: -.2, aRe: 1.1, headZ: -.16, headX: -.12 };
// pasillo de casa (FL): un niño ante la puerta de los padres, con la mano en el picaporte; cámara junto a la bisagra mirándole a la cara
function anDerTuer(ch, L, reach = 1, o = {}) { const z = o.z ?? -27.3; const c = pose(ch, FLX + 1.9, 0, z, PI + .75, L, { aRx: lerp(.4, 1.5, reach), aRe: lerp(.3, .25, reach), aRz: lerp(.1, -.05, reach), lean: .08 * reach, headY: o.headY ?? .35, ...(o.pose || {}) }, o.expr || 'determined', o.ex || { mouth: 'flat' }); if (c.teddy) c.teddy.visible = false; return c; }
function flCam(L, ch, d0 = 1, d1 = .85, dy = 0) { const h = hp(ch); const a = V(FLX - 4.6, h.y + .9 + dy, -28.9), b = V(h.x - .3, h.y - .5, h.z); b.y -= .2; const p0 = b.clone().lerp(a, d0), p1 = b.clone().lerp(a, d1); cm([p0.x, p0.y, p0.z, b.x, b.y, b.z, 50], [p1.x, p1.y, p1.z, b.x, b.y, b.z, 48], L.k); sh(V(FLX, 0, -27), 12); }

// objeto sujeto en la mano (en el mundo), de cara a la cámara (se coloca en POST, cuando la cámara ya está puesta)
function enMano(obj, hand, s = .8, dy = -.5) { obj.visible = true; obj.scale.setScalar(s); POST.push(() => { const p = wpos(hand); obj.position.set(p.x, p.y + dy, p.z); obj.lookAt(camera.position.x, p.y + dy, camera.position.z); }); }
