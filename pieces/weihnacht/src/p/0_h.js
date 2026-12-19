// ===== ayudas de WEIHNACHT =====
const PIs = PI;
function stSet(o = {}) { use('ST'); if (o.night) night(o.fill ?? 40); else if (o.day) day(); else dusk(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function rbSet(o = {}) { use('RB'); if (o.night) night(o.fill ?? 40); else if (o.dusk) dusk(); else { day(); scene.fog.density = .0008; renderer.toneMappingExposure = .86; } sh(o.c ?? V(RBX, 20, 0), o.sh ?? 80); }
function kuSet(o = {}) { use('KU'); inside(o.h ?? 1, o.fill ?? 50, 'fire'); FILL.color.setRGB(1, .86, .68); sh(V(KUX, 0, 0), 26); }
function ziSet(o = {}) { use('ZI'); inside(o.h ?? .8, o.fill ?? 36, 'room'); if (o.night) { hemi.intensity = .5; FILL.intensity = 22; FILL.color.setRGB(.6, .7, 1); } sh(V(ZIX, 0, 0), 26); }
function flSet(o = {}) { use('FL'); inside(1, 45, 'school'); sh(V(FLX, 0, 0), 26); }
function fwSet(o = {}) { use('FW'); o.night ? night() : dusk(); sh(o.c ?? V(FWX, 0, -15), 50); }
function fbSet(o = {}) { use('FB'); summer(); sh(o.c ?? V(FBX, 0, 0), 40); }
function summerSt(o = {}) { use('ST'); summer(); season('s'); sh(o.c ?? V(0, 0, 0), 50); }
// posición local de la Krippe → mundo
const KR = { x: -36, z: 22, ry: PI / 2 - .25 }; const kp = (lx, ly, lz) => { const c = Math.cos(KR.ry), s = Math.sin(KR.ry); return V(KR.x + lx * c + lz * s, ly, KR.z - lx * s + lz * c); };
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
// un objeto en la mano (se coloca después de posar al personaje)
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); }); return o; };
// niño que cuelga su bola en el gran árbol: ángulo a alrededor del árbol (0 = delante, +z), sube el brazo en t0
function hanger(c, a, L, i, o = {}) { const r = o.r ?? 14.4, x = Math.sin(a) * r, z = Math.cos(a) * r; put(c, x, 0, z, a + PI); const up = clamp((L.lt - (o.t0 ?? .15)) / .35);
  actuar(c, 0, [[0, { aRx: lerp(.5, o.hi ?? 2.0, easeOut(up)), aRz: .12, aRe: .3, aLx: .35, aLe: .5, headX: -.3, lean: .05 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: o.mouth ?? 'smile' }); if (o.ball) inHand(o.ball, c, 'R', [0, -.6, 0], o.bs ?? 1); return c; }
// gente alrededor del árbol mirando hacia arriba
function treeCrowd(L, n, from = 0, o = {}) { crowdAt(L, 0, 0, n, o.r0 ?? 17, o.r1 ?? 30, from + 3, { list: o.list ?? KIDS, from, face: V(0, 8, 0), mode: o.mode ?? 'idle', expr: o.expr, gap: o.gap ?? 1.0 }); }
// Papá Noel dormido en el balcón del Rathaus, roncando
function santaSleep(L, o = {}) { lie(santa, BALKP.x, BALKP.y + .9, BALKP.z, o.ry ?? PI / 2, L, { aLx: .3, aRx: 2.4, aRe: 1.4, lLx: .1, lRx: -.1 }); sleepF(santa, L.T); const k = (L.T * .8) % 1; badge3('q', 'Z', hp(santa).add(V(.6 + k * 2, 2 + k * 3, 0)), 1, .6 + k * .4); }
// Zz y notas musicales
const notes = (p, L, n = 3) => { for (let i = 0; i < n; i++) { const k = (L.T * .7 + i / n) % 1; badge3('q', '♪', p.clone().add(V(Math.sin(i * 2 + L.T) * 1.5, k * 4, 0)), 1, .7 + k * .3); } };
// fuegos artificiales: bursts = [[t0, x, y, z, escala, color]]
const _fd = new THREE.Object3D(), _fc = new THREE.Color(); const FWCOL = [0xffd23f, 0xff3a4a, 0x4aff7a, 0x4ac8ff, 0xff7aff, 0xffffff];
function fw(L, bursts, o = {}) { let n = SPARK.count; const r = RNG(o.seed ?? 5);
  for (const [t0, x, y, z, s = 1, ci = 0] of bursts) { const t = L.lt - t0; if (t < 0 || t > 2.4) continue; _fc.setHex(FWCOL[ci % 6]);
    for (let i = 0; i < 110 && n < 900; i++, n++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), v = (13 + r() * 5) * s, k = 1 - Math.exp(-t * 2.4);
      _fd.position.set(x + Math.sin(b) * Math.cos(a) * v * k, y + Math.cos(b) * v * k - 3.5 * t * t, z + Math.sin(b) * Math.sin(a) * v * k); _fd.scale.setScalar(Math.max(.01, 1 - t / 2.4) * 1.1 * s * (.6 + r() * .6)); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
    if (s > .3) FWL.intensity = Math.max(FWL.intensity, 900 * Math.max(0, 1 - t * .8)); FWL.color.setHex(FWCOL[ci % 6]); FWL.position.set(x, y, z); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = n > 0; }
// estela de un cohete que sube de a a b entre t0 y t1
function trail(L, a, b, t0, t1) { let n = SPARK.count; const k = clamp((L.lt - t0) / (t1 - t0)); if (L.lt < t0 || k >= 1) return; const p = a.clone().lerp(b, easeOut(k)); _fc.setHex(0xffd890);
  for (let i = 0; i < 30 && n < 900; i++, n++) { const q = i / 30; _fd.position.copy(p).add(V(Math.sin(i * 7.1) * .3, -q * 6, Math.cos(i * 5.3) * .3)); _fd.scale.setScalar((1 - q) * .8); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = true; return p; }
// aliento visible en el frío (vaho) delante de la cara
function breath(c, L, slot = 0) { const h = hp(c), s = c.spec.scale || 1, a = c.root.rotation.y; for (let i = 0; i < 2; i++) { const k = (L.T * .9 + i * .5) % 1, b = BREATH[slot * 2 + i]; b.visible = true; b.position.set(h.x + Math.sin(a) * (1 + k * 2) * s, h.y + (.4 + k * .6) * s, h.z + Math.cos(a) * (1 + k * 2) * s); b.scale.setScalar((.4 + k * 1.2) * s); b.material.opacity = .35 * (1 - k); } }
// lluvia de monedas/€ (2D) para el panadero rico y la fábrica
function coins(L, n = 8, t0 = 0) { for (let i = 0; i < n; i++) { const k = clamp((L.lt - t0 - i * .07) / .5); if (k > 0) badge('gold', '€', W * (.15 + (i * .37) % .7), H * (.08 + (1 - k) * .06) - k * H * .02, k, 1 - clamp((L.lt - t0 - i * .07 - .7) / .3), .7); } }
// regalos que caen y rebotan (física sencilla) sobre el punto c
function giftRain(c, L, t0 = 0, n = 10) { GESCH.slice(0, n).forEach((g, i) => { const r = RNG(i * 11 + 3); const t = L.lt - t0 - i * .06; if (t < 0) return; const x = c.x + (r() - .5) * 6, z = c.z + (r() - .5) * 4, y0 = 12 + r() * 6; let y = y0 - 40 * t * t; if (y < 0) { const tt = Math.sqrt(y0 / 40), o = t - tt; y = Math.max(0, Math.sin(o * 10) * 1.6 * Math.exp(-o * 5)); }
  show(g, x, y, z, i + t * (y > .1 ? 4 : 0), .7 + r() * .5); }); }
// la cámara a la altura de la bola de Theo (rama más baja)
const LOWP = () => wpos(BAUM.LOW.g);
