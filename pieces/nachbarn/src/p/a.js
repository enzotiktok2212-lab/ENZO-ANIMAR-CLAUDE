// ---------- a: ayudas, atrezo, gancho y familia (0 – 31 s) ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); FACES.push(ch); return ch; }
const WAVE = (T, i = 0) => ({ aRx: 2.7, aRz: .35 + Math.sin(T * 12 + i) * .35, aRe: .5, aLx: .2, headY: 0 });
const SHOUT = { aRx: 1.2, aRz: .5, aRe: 1.9, aLx: 1.2, aLz: .5, aLe: 1.9, lean: -.08, headX: -.18 };
const LAUGH = (T) => ({ lean: -.12 + Math.sin(T * 14) * .04, aLx: .9, aLz: .3, aLe: 1.6, aRx: 1.5, aRz: -.1, aRe: .1, headX: -.2 + Math.sin(T * 14) * .05 });
const POINT = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .3 };
const FIST = T => ({ aRx: 2.9, aRz: .1, aRe: .2 + Math.abs(Math.sin(T * 9)) * .5, aLx: .3, lean: -.06 });
const BELLY = { aLx: .7, aRx: .7, aLz: -.35, aRz: -.35, aLe: 1.3, aRe: 1.3 };
const top = (t, k, kind = 'big', y = .13, sc = 1) => badge(kind, t, W / 2, H * y, k, 1, sc);
const castSh = g => { g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; };
// la barriga se bambolea (patadas de los trillizos / al correr)
const wob = (ch, T, a = .05, f = 9) => { if (!ch.belly) return; const k = Math.sin(T * f); ch.belly.scale.set(1 + k * a, 1 - k * a * .8, 1 + k * a * .6); };
// alcance: busca la pose del brazo que lleva la mano a tgt (V) y devuelve la distancia que falta
function reach(ch, tgt, base = {}, side = 'R', e = .3) { const hand = side === 'R' ? ch.aR.hand : ch.aL.hand; let best = null;
  for (let ax = 0; ax <= 3.01; ax += .1) for (let az = -1; az <= 1.01; az += .1) { const p = { ...base, [`a${side}x`]: ax, [`a${side}z`]: az, [`a${side}e`]: e }; applyPose(ch, p); ch.root.updateMatrixWorld(true); const d = hand.getWorldPosition(V(0, 0, 0)).distanceTo(tgt); if (!best || d < best.d) best = { d, p }; }
  applyPose(ch, best.p); return best; }
const handW = (ch, side = 'R') => { ch.root.updateMatrixWorld(true); return (side === 'R' ? ch.aR.hand : ch.aL.hand).getWorldPosition(V(0, 0, 0)); };
// ---------- atrezo de nachbarn ----------
const CARS = [0x2a6ad8, 0xd8202a, 0xf4f4f4, 0x2ab86a, 0x1a1a24, 0xffc81a].map(c => P_(autoAlarm(null, c)));
const BALL = P_((() => { const g = new THREE.Group(); football(g, .62); return g; })());
const PILLOW = P_(box(2.2, .7, 1.4, mat(0xffd23f, { roughness: 1 }), .3, null, 0, 0, 0));
const PHONE = P_(new THREE.Group()); { box(1.6, 3, .2, mat(0x1a1a1e, { roughness: .3, metalness: .5 }), .2, PHONE, 0, 0, 0); const s = dynPlane(1.44, 2.7, 288, 540, 1.1); s.position.z = .11; PHONE.add(s); PHONE.userData.scr = s; }
function phoneQuake(k) { PHONE.userData.scr.userData.draw((c, w, h) => { c.fillStyle = Math.floor(k * 8) % 2 ? '#d8202a' : '#ff3a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 120px ${FONT}`; c.fillText('⚠', w / 2, h * .25);
  c.font = `700 52px ${FONT}`; c.fillText('ERDBEBEN', w / 2, h * .5); c.fillText('WARNUNG', w / 2, h * .6); c.font = `700 34px ${FONT}`; c.fillText('Stärke 9,7', w / 2, h * .76); c.fillText('Rosenweg', w / 2, h * .84); }); }
const BEDS = Array.from({ length: 5 }, () => P_(new THREE.Group())); BEDS.forEach((b, i) => { box(4.4, .9, 8, mat(0x8a5a2a, { roughness: .7 }), .1, b, 0, .8, 0); box(4.2, .7, 7.6, mat([0xf4f4f4, 0xffd0dc][i % 2]), .25, b, 0, 1.5, 0); box(4.4, 3, .5, mat(0x8a5a2a), .1, b, 0, 1.8, -3.9); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.4, .8, .4, mat(0x6a4a2a), .05, b, sx * 2, .4, sz * 3.6); b.userData.mid = b.children[0]; });
const CHAIN = P_(new THREE.Group()); { const m = mat(0x9a9aa2, { metalness: .9, roughness: .25 }); for (const s of [-1, 1]) for (let k = 0; k < 14; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.32, .09, 6, 12), m); r.position.set(0, -4 + k * .58 * (s > 0 ? 1 : 1), s * (-3.4 + k * .5)); r.rotation.set(k % 2 ? PI / 2 : 0, 0, s * .6); CHAIN.add(r); }
  const lk = new THREE.Group(); box(1.6, 1.4, .6, mat(0xffc83a, { metalness: .9, roughness: .2 }), .15, lk, 0, 0, 0); const sh = new THREE.Mesh(new THREE.TorusGeometry(.55, .14, 8, 16, PI), m); sh.position.y = .7; lk.add(sh); lk.position.set(0, -1, 0); CHAIN.add(lk); CHAIN.userData.lock = lk; }
const VEIL = P_(new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.6, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .75, side: THREE.DoubleSide, roughness: .6 })));
const CANS = P_(new THREE.Group()); for (let k = 0; k < 4; k++) { const c = cyl(.3, .3, .7, mat(0xd8d8dc, { metalness: .8, roughness: .3 }), 10, CANS, (k - 1.5) * .9, 0, -k * .8); c.rotation.x = PI / 2; }
const TRUCK = P_((() => { const g = new THREE.Group(); fireTruck(g); return g; })());
const PADDLE = P_(new THREE.Group()); { const p = cyl(.9, .9, .15, mat(0xd8202a, { roughness: .5 }), 18, PADDLE, 0, 1.2, 0); p.rotation.x = PI / 2; box(.3, 1.2, .2, mat(0x8a5a2a), .05, PADDLE, 0, 0, 0); }
const HEARTS = Array.from({ length: 10 }, () => P_(new THREE.Mesh(new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(0, -.5); s.bezierCurveTo(-1, .2, -.5, .9, 0, .4); s.bezierCurveTo(.5, .9, 1, .2, 0, -.5); return s; })()), new THREE.MeshBasicMaterial({ color: 0xff3a6a, side: THREE.DoubleSide, toneMapped: false }))));
HEARTS.forEach(h => h.userData.noOutline = true);
// corazones que suben de un punto (amor)
function hearts(c, T, n = 6, s = 1) { for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1, h = HEARTS[i]; h.visible = true; h.position.set(c.x + Math.sin(i * 2.4 + T) * 1.6 * s, c.y + k * 4 * s, c.z + Math.cos(i * 1.7) * .8 * s); h.scale.setScalar((.5 + .5 * Math.sin(k * PI)) * s); h.lookAt(camera.position); } }
// ondas «HUSS» (2D) desde un punto 3D: anillos y letras que tiemblan
function hussWave(p3, T, a = 1, txt = 'HUSS!') { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.strokeStyle = `rgba(255,90,140,${.8 * a})`; c.lineWidth = 10; for (let i = 0; i < 3; i++) { const q = (T * 2.2 + i / 3) % 1; c.globalAlpha = (1 - q) * a; c.beginPath(); c.arc(x, y, 60 + q * 380, 0, 7); c.stroke(); } c.restore(); });
  const r = RNG(Math.floor(T * 12)); badge3('red', txt, p3.clone().add(V((r() - .5) * .8, 2.5 + (r() - .5) * .6, 0)), 1, .9 + r() * .2); }
// la casa rosa tiembla (sacudida de cámara + ventanas que laten)
function quake(L, a = 1) { SHAKE = Math.max(SHAKE, a * (.5 + .5 * Math.abs(Math.sin(L.T * 30)))); }
// coches aparcados en la calle (alarmas parpadeando si on)
function parked(on, T) { [[6.5, -16, 0], [6.5, 6, 1], [-6.5, 30, 2], [6.5, 40, 3], [-6.5, -40, 4], [6.5, 64, 5]].forEach(([x, z, i]) => { show(CARS[i], x, 0, z, x > 0 ? PI : 0); CARS[i].userData.blink(on && Math.sin(T * 14 + i) > 0); }); }
// los enanitos bailan (saltan y giran)
function zwergTanz(T, a = 1) { ST.ZW.forEach((z, i) => { const b = z.userData.base; z.position.set(b.x, b.y + Math.abs(Math.sin(T * 8 + i)) * .9 * a, b.z); z.rotation.set(Math.sin(T * 9 + i) * .25 * a, z.userData.ry + Math.sin(T * 5 + i) * .6 * a, Math.sin(T * 7 + i * 2) * .2 * a); }); ST.BK.forEach((bk, i) => bk.rotation.z = Math.sin(T * 10 + i) * .15 * a); }
// HUSS de la casa: brillo + sacudida + onda
const NH = V(-24, 9.8, 24);     // centro de la fachada rosa (alto)
// mesa del café en el jardín rosa (taza, platos, tarta)
const TABLE = P_(new THREE.Group()); { cyl(2.6, 2.6, .2, mat(0xffffff, { roughness: .3 }), 24, TABLE, 0, 3, 0); cyl(.2, .3, 3, mat(0xd8d8dc, { metalness: .6 }), 8, TABLE, 0, 1.5, 0); cyl(1.2, 1.2, .1, mat(0xd8d8dc, { metalness: .6 }), 16, TABLE, 0, .05, 0);
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.75, .6, 24, 1, true), mat(0xffd0dc, { roughness: 1, side: THREE.DoubleSide })); cl.position.y = 2.75; TABLE.add(cl);
  const ck = new THREE.Group(); cake(ck, 0, .9); ck.position.set(0, 3.1, 0); TABLE.add(ck); TABLE.userData.cake = ck; TABLE.userData.cups = [];
  for (const [x, z] of [[-1.5, .8], [1.5, .8], [0, -1.6]]) { const c = new THREE.Group(); cyl(.5, .5, .06, mat(0xffffff), 16, c, 0, .03, 0); cyl(.34, .28, .55, mat(0xffffff, { roughness: .2 }), 14, c, 0, .33, 0); cyl(.3, .3, .02, mat(0x5a3014), 14, c, 0, .58, 0); c.position.set(x, 3.1, z); TABLE.add(c); c.userData.p = c.position.clone(); TABLE.userData.cups.push(c); }
  for (const s of [-1, 1]) { const ch = new THREE.Group(); box(2, .3, 2, mat(0xffffff), .1, ch, 0, 2, 0); box(2, 2.4, .3, mat(0xffffff), .1, ch, 0, 3.2, -.9); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(.1, .1, 2, mat(0xffffff), 6, ch, a * .8, 1, b * .8); ch.position.set(s * 3.6, 0, 0); ch.rotation.y = -s * PI / 2; TABLE.add(ch); } }
// sacudida del café: tazas y tarta saltan
function tableShake(T, a = 1) { TABLE.userData.cups.forEach((c, i) => { const j = Math.max(0, Math.sin(T * 24 + i * 2)); c.position.set(c.userData.p.x + Math.sin(T * 31 + i) * .05 * a, c.userData.p.y + j * .35 * a, c.userData.p.z); c.rotation.set(Math.sin(T * 27 + i) * .15 * a, 0, Math.sin(T * 23 + i) * .2 * a); });
  const k = TABLE.userData.cake; k.position.y = 3.1 + Math.max(0, Math.sin(T * 22)) * .2 * a; k.rotation.z = Math.sin(T * 19) * .06 * a; }
// cara roja (alcalde, vecino): tiñe solo los materiales de piel de la cabeza
function redden(ch, k) { ch.head.traverse(m => { if (!m.isMesh || !m.material || !m.material.color) return; if (m.userData.rc === undefined) { const c = m.material.color.getHex(), s = ch.spec.skin; m.userData.rc = c === s; if (m.userData.rc) { m.material = m.material.clone(); m.userData.c0 = m.material.color.clone(); } } if (!m.userData.rc) return;
  m.material.color.copy(m.userData.c0).lerp(new THREE.Color(0xff2a1a), k * .8); if (m.material.emissive) { m.material.emissive.setRGB(.5 * k, 0, 0); } }); }
RS.push(() => { redden(mayor, 0); redden(er, 0); });
// objeto delante de la cámara (pantalla del móvil, candado…): f = distancia, dx/dy desplazamiento en pantalla
function front(o, d = 6, dx = 0, dy = 0, sc = 1) { POST.push(() => { const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const side = V(-dir.z, 0, dir.x).normalize(); const q = camera.position.clone().addScaledVector(dir, d).addScaledVector(side, dx).add(V(0, dy, 0)); o.visible = true; o.position.copy(q); o.scale.setScalar(sc); o.lookAt(camera.position); }); }
// subir la escalera del Treppenhaus: posición en el peldaño s (0..16, continuo)
const stepP = s => [THX, .75 * (clamp(s, 0, 16) + (s > 0 ? 1 : 0)) * (s >= 16 ? 0 : 1) + (s >= 16 ? 12 : 0), -clamp(s, 0, 16) - .5];
const TRANS = ['W', 'Z', 'F', 'S', 'R', 'I', 'C', 'G'];
// montaña de cartas, periódicos y paquetes delante de la puerta rosa
const MAIL = P_(new THREE.Group()); { const r = RNG(4); for (let i = 0; i < 26; i++) { const p = i % 3 === 0 ? box(1.2 + r() * .6, .8 + r() * .5, 1 + r() * .5, mat(0xc89a5a, { roughness: .9 }), .05, MAIL, 0, 0, 0) : box(1, .08, .7, mat([0xffffff, 0xf4f0d8, 0xd8e8f4][i % 3], { roughness: .9 }), .01, MAIL, 0, 0, 0); p.position.set((r() - .5) * 2.4, .3 + r() * 1.4 * (i / 26), (r() - .5) * 4); p.rotation.set((r() - .5) * .4, r() * 3, (r() - .5) * .4); } }
// tumbado boca arriba en mi cama (cabeza hacia el cabecero, -x); k = 1 tumbado, 0 sentado (mirando a +x); bounce = salto
function enCama(ch, k = 1, bounce = 0) { put(ch, KZX - 5.4 - 1.4 * (1 - k), 3.15 - .3 * (1 - k) + bounce, -7.4, 0); ch.root.rotation.order = 'YXZ'; ch.root.rotation.set(-PI / 2 * k, PI / 2, 0); ch.blob.visible = false; }
