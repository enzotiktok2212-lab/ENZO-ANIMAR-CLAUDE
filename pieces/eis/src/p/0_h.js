// ===== ayudas de EIS =====
// escenarios
function stSet(o = {}) { use('ST'); if (o.under !== false) use('UT'); if (o.night) night(o.fill ?? 40); else if (o.dusk) dusk(); else day(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function utSet(o = {}) { use('UT', 'ST'); under(o); sh(o.c ?? V(0, UY, 0), o.sh ?? 50); }
function ziSet(o = {}) { use('ZI', 'ZU'); if (o.deep) use('ZD'); inside(o.h ?? .9, o.fill ?? 38, 'room'); if (o.night) { hemi.intensity = .5; FILL.intensity = 22; FILL.color.setRGB(.7, .8, 1); } sh(V(ZIX, 0, 0), 26); }
function zuSet(o = {}) { use('ZU', 'ZI'); if (o.deep !== false) use('ZD'); under({ fd: .004, fill: 30, ...o }); sh(V(ZIX, -18, 0), 26); }
function mbSet(o = {}) { use('MB'); inside(.25, 6, 'room'); ENTE.userData.L.intensity = 60; hemi.color.setRGB(.5, .56, .9); sh(V(MBX, 0, 0), 26); }
function baSet(o = {}) { use('BA', 'ZU'); inside(1.05, 40, 'room'); sh(V(BAX, 0, 0), 26); }
function klSet(o = {}) { use('KL'); inside(1.1, 45, 'school'); sh(V(KLX, 0, 0), 30); }
function kuSet(o = {}) { use('KU'); inside(1, 50, 'fire'); FILL.color.setRGB(1, .88, .72); sh(V(KUX, 0, 0), 26); }
function bhSet(o = {}) { use('BH'); if (o.night) { night(o.fill ?? 30); } else day(); sh(V(BHX, 0, 0), 30); }
const PIs = PI;
// Geister bajo el hielo, tumbados boca arriba, manos contra el hielo; cx/cz centro, n, separación; list = GEIST
function unterEis(L, cx, cz, n, o = {}) { const list = (o.list || GEIST).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(o.seed ?? 3); const sp = o.sp ?? 5.2, cols = o.cols ?? Math.ceil(Math.sqrt(n));
  list.forEach((c, i) => { const gx = i % cols - (cols - 1) / 2, gz = Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2; const x = cx + gx * sp + (r() - .5) * sp * .5, z = cz + gz * sp * 1.25 + (r() - .5) * sp * .4; const s = c.spec.scale || 1;
    const push = Math.sin(L.T * 2.2 + i * 1.3); const y = (o.y ?? -.2) - (3.4 + (o.deep ?? 0) + r() * (o.var ?? 1.2)) * s - Math.max(0, push) * .25;
    lie(c, x, y, z, (o.ry ?? 0) + (r() - .5) * .6, L, { aLx: 2.9 + push * .05, aRx: 2.9 - push * .05, aLz: .25, aRz: .25, aLe: .05, aRe: .05, headX: -.1, lLx: .1, lRx: -.1 }); c.blob.visible = false;
    cara(c, L.T + i, { expr: o.expr ?? (i % 3 ? 'sad' : 'neutral'), mouth: o.mouth ?? (Math.sin(L.T * 1.7 + i) > .3 ? 'o' : 'flat') }); }); }
// Geister de pie (en su ciudad), brazos hacia arriba o hacia delante
function geistStand(c, x, y, z, ry, L, i = 0, o = {}) { put(c, x, y, z, ry); const up = o.up ?? 1, sw = Math.sin(L.T * 1.6 + i) * .08;
  actuar(c, 0, [[0, { aLx: lerp(.2, 2.9, up) + sw, aRx: lerp(.2, 2.9, up) - sw, aLz: .2, aRz: .2, aLe: .05, aRe: .05, headX: o.headX ?? -.35, lean: -.04 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'sad', mouth: o.mouth ?? (Math.sin(L.T * 2 + i) > .2 ? 'o' : 'flat') }); return c; }
// gente del pueblo (arriba) caminando sobre el hielo
function iceCrowd(L, cx, cz, n, r0, r1, seed = 1, o = {}) { crowdAt(L, cx, cz, n, r0, r1, seed, { list: [...KIDS, ...ELT], ...o }); }
// objeto en la mano
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1, r = null) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); if (r) o.rotation.set(...r); }); return o; };
// aliento visible en el frío
function breath(c, L, slot = 0) { const h = hp(c), s = c.spec.scale || 1, a = c.root.rotation.y; for (let i = 0; i < 2; i++) { const k = (L.T * .9 + i * .5) % 1, b = BREATH[slot * 2 + i]; b.visible = true; b.position.set(h.x + Math.sin(a) * (1 + k * 2) * s, h.y + (.4 + k * .6) * s, h.z + Math.cos(a) * (1 + k * 2) * s); b.scale.setScalar((.4 + k * 1.2) * s); b.material.opacity = .35 * (1 - k); } }
// esquirlas de hielo que saltan (física: parábola y rebote)
function shards(c, L, t0 = 0, n = 16, s = 1) { ICESH.slice(0, n).forEach((p, i) => { const r = RNG(i * 7 + 2), t = L.lt - t0; if (t < 0) return; const a = r() * 6.283, v = (4 + r() * 6) * s, vy = 6 + r() * 6; let y = c.y + vy * t - 14 * t * t; if (y < c.y) { const tb = vy / 7; y = c.y + Math.max(0, Math.sin((t - tb) * 9) * .5 * Math.exp(-(t - tb) * 4)); }
  show(p, c.x + Math.cos(a) * v * Math.min(t, 1), y, c.z + Math.sin(a) * v * Math.min(t, 1), a + t * 8, .8 + r() * .6); p.rotation.x = t * 6 * r(); }); }
// golpe en el hielo: anillo de luz fría donde se oye el «toc» (pulso)
function knockFx(p, L, times) { let k = 0; for (const t of times) { const d = L.lt - t; if (d >= 0 && d < .35) k = Math.max(k, 1 - d / .35); } KNOCK.position.copy(p).add(V(0, 1.5, 0)); KNOCK.intensity = 260 * k; }
// la cámara mira hacia abajo a través del hielo
const downCam = (x, y, z, tx, tz, fov = 46, ty = -6) => cam([x, y, z], [tx, ty, tz], fov);
// cubre la plaza de nieve hasta la franja n (0..9, fracción)
function snowUpTo(n, L) { STREIF.forEach((s, i) => { const k = clamp(n - i); s.visible = k > 0; s.scale.set(1, 1, Math.max(.001, k)); s.position.z = 58 - i * 19 + 9.5 * (1 - k); }); if (n >= 9) GROUND.material = SNOWGM; }
const SNOWGM = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(160, 160); return t; })(), roughness: .92 });
// Herr Wamsler con su barriga (rebote de barriga al moverse)
function bellyBounce(c, L, k = 1) { c.spine.children[1] && (c.spine.children[1].scale.y = 1 + Math.sin(L.T * 14) * .04 * k); }
// cámara delante de la cara de alguien tumbado (sigue la dirección cuello→cabeza)
function faceCamLying(c, d = 3.4, up = .7, k = 0, fov = 42) { c.root.updateMatrixWorld(true); const h = hp(c), r = c.root.position.clone(); const dir = h.clone().sub(r); dir.y = 0; dir.normalize(); const p = h.clone().addScaledVector(dir, d * (1 - .1 * k)); p.y += up; cam([p.x, p.y, p.z], [h.x, h.y - .2, h.z], fov); }
