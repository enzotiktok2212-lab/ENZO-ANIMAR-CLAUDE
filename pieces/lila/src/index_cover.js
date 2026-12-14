// LILA (ROT) — «In dieser Stadt kann das Monster nur eine einzige Farbe sehen: Rot.» Grauwald de noche, el Wächter, el Brunnen, grietas rojas, la Bestie.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen } from './ebwelt.js';
import { grauwald, meinZimmer, salon, amtszimmer, schacht, crackify, CRK, HAUPT, MYZ, glowM, dose, kiste, bake, auto } from './rwelt.js';
import { makeWaechter, makeBestie, ferrariKappe, kochtopf, fahrrad, tropfen } from './rmonster.js';
import { makeFinn, makeJonasR, makeKraemer, makeMeister, makeFriseur, makeLeute } from './rvolk.js';
import { handyLampe } from './spwelt.js';
import { phoneProp } from './props.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 222.2, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of (window.__SPL || [])) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
console.log('t0', performance.now()|0); const ENVS = skyEnvs(renderer); console.log('envs', performance.now()|0); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const SKY = skyDome(); scene.add(SKY);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.castShadow = true; const SMS = +(QS.get('sm') ?? 4096); sun.shadow.mapSize.set(SMS, SMS); sun.shadow.bias = -.0002; sun.shadow.normalBias = .08; sun.shadow.radius = 1.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const LP = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffb060, 0, 60, 1.6); scene.add(l); return l; });
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
// ---------- escenarios ----------
// GRAUWALD (x = 0): plaza (0,0) con el Brunnen; Rathaus z = -86; Hauptstraße x ∈ ±11, z 70..470 (casas en x = ±17.5); mi casa (oeste) z = MYZ; Stadtrand z ≈ 474.
// Interiores: mi cuarto (ZX), salón (FX), despacho del Rathaus (AX), el pozo por dentro (SX).
const ZX = 4000, FX = 5000, AX = 6000, SX = 7000;
const GW = grauwald(scene); const MZ = meinZimmer(scene, ZX), SA = salon(scene, FX), AM = amtszimmer(scene, AX), SC = schacht(scene, SX);
console.log('sets', performance.now()|0);
for (const s of [GW.g, MZ.g, SA.g, AM.g]) crackify(s);
for (const o of [...GW.CARS, GW.TRUCK]) o.userData.p0 = [o.position.clone(), o.rotation.y];
const REGEN = regen(scene, 1800); REGEN.visible = false;
const SETS = { GW: GW.g, MZ: MZ.g, SA: SA.g, AM: AM.g, SC: SC.g };
for (const k in SETS) outline(SETS[k], OS);
const hW = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
// ---------- reparto ----------
const ich = makeFinn(scene), jonas = makeJonasR(scene), kraemer = makeKraemer(scene), meister = makeMeister(scene), friseur = makeFriseur(scene);
kitFace(ich, 'hero'); kitFace(jonas, 'kid'); kitFace(kraemer, 'mustache'); kitFace(meister, 'mustache'); kitFace(friseur, 'hero');
const EX = Array.from({ length: 34 }, (_, i) => { const c = makeLeute(scene, i); kitFace(c, c.kit || ['plain', 'hero', 'kid', 'girl', 'mustache', 'girl'][i % 6]); return c; });
console.log('cast', performance.now()|0); const MAIN = [ich, jonas, kraemer, meister, friseur];
const POOL = [...MAIN, ...EX]; const NB = EX;
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// el Wächter y la Bestie
const WA = makeWaechter(scene), BE = makeBestie(scene); outline(WA.root, OC); outline(BE.root, OC);
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PHONE = P_(phoneProp(scene)); PHONE.scale.setScalar(1.3);
const HANDY = P_(handyLampe());
const KAPPE = P_(ferrariKappe(scene)), TOPF = P_(kochtopf(scene)), BIKE = P_(fahrrad(scene)), DRIP = P_(tropfen(scene, 12));
const DOSEN = Array.from({ length: 6 }, () => P_(dose(scene, 1))); const KISTE = P_(kiste(scene));
const SCISS = P_(new THREE.Group()); { const m = mat(0xc8ccd4, { metalness: .9, roughness: .2 }); for (const s of [-1, 1]) { const b = box(.12, 1.4, .06, m, .02, SCISS, 0, .7, 0); b.rotation.z = s * .25; const r = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 6, 12), mat(0x1a1a1e)); r.position.set(s * .3, -.2, 0); SCISS.add(r); } }
const BRUSH = P_(new THREE.Group()); { box(.2, 1.4, .2, mat(0x1a1a1e), .05, BRUSH, 0, .7, 0); box(.6, .5, .3, mat(0x08080c), .1, BRUSH, 0, 1.6, 0); }
const SHARDS = Array.from({ length: 10 }, (_, i) => P_(box(.6 + (i % 3) * .3, .5 + (i % 2) * .4, .06, mat(0xbfd8f0, { transparent: true, opacity: .7, roughness: .02, metalness: .4 }), .01, null, 0, 0, 0)));
const STONES = Array.from({ length: 14 }, (_, i) => P_(box(1.4, 1, 1.2, mat(0x6a6a70, { roughness: .9 }), .2, null, 0, 0, 0)));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8d4cc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SPL = Array.from({ length: 16 }, () => P_(sphere(.22, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 8, 6)));
const MUDS = Array.from({ length: 12 }, () => P_(sphere(.3, mat(0x4a3420, { roughness: .4 }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .08, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;
const RINGS = Array.from({ length: 4 }, () => { const r = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .1, 6, 48), new THREE.MeshBasicMaterial({ color: 0xff6040, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }))); r.userData.noOutline = true; return r; });
const BEAM = P_(new THREE.Mesh(new THREE.CylinderGeometry(.2, 3.2, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: .18, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }))); BEAM.userData.noOutline = true;
const ZZZ = P_(new THREE.Group());
const ROTAUTO = P_(auto(scene, 0xd8101a)); ROTAUTO.scale.set(1, .85, 1.05);
const APFEL = P_(new THREE.Group()); { sphere(.55, mat(0xd8101a, { roughness: .25 }), APFEL, 0, 0, 0, 18, 14).scale.y = .9; cyl(.05, .05, .4, mat(0x4a2a10), 5, APFEL, 0, .55, 0); const lf = sphere(.2, mat(0x3a8a2a), APFEL, .18, .62, 0, 8, 6); lf.scale.set(1.4, .3, .7); }
// ---------- ambiente ----------
const AIR = aire(scene, 300);
let MODE = 'day', SKYK = 'day';
function setSky(k, sunI = 3) { SKYK = k; applySky(SKY.material, k); const s = SKIES[k]; SUND.set(...s[3]).normalize(); sun.color.setRGB(...s[4]); sun.intensity = sunI; if (HQ) { scene.environment = ENVS[k]; scene.environmentIntensity = 1; }
  scene.fog.color.setRGB(...s[2]); }
function day(k = 'day') { MODE = 'day'; setSky(k, k === 'noon' ? 3.4 : 3.1); renderer.toneMappingExposure = 1.0; hemi.intensity = .9; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.72, .6, .44); rim.intensity = 1.2; rim.color.setRGB(1, .94, .84);
  scene.fog.density = .00028; bloom.strength = .12; bloom.threshold = .95; FILL.intensity = 0; }
function dawn() { day('dawn'); sun.intensity = 2.6; hemi.intensity = .7; hemi.color.setRGB(.9, .74, .8); rim.color.setRGB(1, .62, .4); scene.fog.density = .0005; bloom.strength = .2; bloom.threshold = .88; }
function dusk() { day('dusk'); sun.intensity = 2.4; hemi.intensity = .65; hemi.color.setRGB(.9, .7, .8); rim.color.setRGB(1, .55, .35); scene.fog.density = .0005; bloom.strength = .22; bloom.threshold = .86; }
function storm() { day('storm'); sun.intensity = 1.8; hemi.intensity = 1.0; scene.fog.density = .00045; }
function night(fill = 30) { MODE = 'night'; setSky('night', .7); renderer.toneMappingExposure = 1.05; hemi.intensity = .5; hemi.color.setRGB(.45, .6, 1); hemi.groundColor.setRGB(.16, .16, .26); rim.intensity = 1.0; rim.color.setRGB(.7, .82, 1);
  scene.fog.density = .0012; bloom.strength = .38; bloom.threshold = .7; FILL.intensity = fill; FILL.color.setRGB(1, .86, .7); }
function inside(h = 1.0, fill = 40) { MODE = 'in'; setSky('day', 0); if (HQ) { scene.environment = ROOMENV; scene.environmentIntensity = .35; } renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .5; bloom.strength = .2; bloom.threshold = .88; scene.fog.density = .0001; FILL.intensity = fill; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.blob.scale.setScalar(1); c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; if (c.hood) c.hood.visible = false; }
  ich.paintHair(0x000000, 0); ich.hairGlow(0); ich.head.children.forEach(o => o.visible = true); ich.hood.visible = false;
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  WA.root.visible = false; WA.root.scale.setScalar(1); WA.root.rotation.set(0, 0, 0); BE.root.visible = false; BE.root.scale.setScalar(1); BE.root.rotation.set(0, 0, 0);
  REGEN.visible = false; SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; PHONE.userData.scr.material.emissiveIntensity = .75; HANDY.userData.sp.intensity = 0; HANDY.userData.cone.visible = false;
  GW.BR.GL.material.opacity = 0; GW.BR.bucket.position.y = 3.6; GW.MYW.userData.curt.forEach((c, i) => c.position.x = (i ? 1 : -1) * 2.6); MZ.DL.rotation.y = 0; MZ.DR.rotation.y = 0; AM.DOOR.rotation.y = 0; SC.EYES.scale.setScalar(1); SC.EL.intensity = 0; SC.eyes.forEach(e => e.scale.set(1.3, .5, .6));
  for (const o of [...GW.CARS, GW.TRUCK]) { o.position.copy(o.userData.p0[0]); o.rotation.y = o.userData.p0[1]; } GW.AMP.forEach(a => { a.userData.lights[1].material.emissiveIntensity = 1.6; a.userData.lights[2].material.emissiveIntensity = 2.2; }); CRK.uR.value = 0; CRK.uC.value.set(0, 0); CRK.uTint.value = 1; CRK.uGlow.value = 2.2; GW.RH.drawClock(0, 0);
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.12); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .3; day(); }
const HIDDEN = [];
// oculta el mobiliario de la calle (farolas, postes, árboles) cerca de (x, z) en el lado de la cámara (z0..z1)
function clearNear(x, r, z0 = 8, z1 = 20) { for (const o of GW.g.children) { const p = o.position; if (Math.abs(p.x - x) < r && p.z > z0 && p.z < z1 && o.visible) { o.visible = false; HIDDEN.push(o); } } }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
const hp = ch => { ch.root.updateMatrixWorld(true); return ch.head.getWorldPosition(V(0, 0, 0)); };
const wpos = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .45 + dy, h.z + fz * d - fx * side], [h.x, h.y - .4, h.z], fov); }
const proj = v => { camera.updateMatrixWorld(); const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
function ojos(expr, T, sd) { const n = Math.sin(T * .9 + sd) * .55 + Math.sin(T * 2.3 + sd * 2.1) * .45;
  switch (expr) {
    case 'neutral': case 'talk': case undefined: return n > .25 ? 'half' : n < -.55 ? (sd % 2 ? 'side_l' : 'side_r') : 'normal';
    case 'sad': return n > -.1 ? 'worried' : 'down';
    case 'cry': return 'cry';
    case 'happy': case 'smile': case 'relief': case 'joy': return n > -.3 ? 'happy' : 'half';
    case 'warm': return n > .1 ? 'happy' : 'normal';
    case 'worried': return n > .45 ? 'side_l' : n < -.45 ? 'down' : 'worried';
    case 'shock': case 'gasp': return n > -.2 ? 'wide' : 'scared';
    case 'determined': return n > .5 ? 'squint' : 'angry';
    case 'angry': case 'shout': return n > .55 ? 'squint' : 'angry';
    case 'confused': return n > 0 ? 'squint' : 'side_r';
    case 'tired': return n > -.4 ? 'half' : 'closed';
    case 'sus': case 'smug': return n > .2 ? 'squint' : 'half';
    default: return null; } }
function cara(ch, T, f = {}) { const s = { ...f }; if (!s.eyes && !s.noBlink) { const b = eyesAlive(T, ch.seed, 'normal'); const o = ojos(s.expr, T, ch.seed); if (b === 'closed' && s.expr !== 'cry') s.eyes = 'closed'; else if (o) s.eyes = o; } delete s.noBlink; ch.setFace(s); }
const spoken = (a, b) => WORDS.filter(w => w[0] >= a - .01 && w[0] < b);
const talk = (ch, T, a, b, expr = 'talk', extra = {}) => cara(ch, T, { expr, mouth: kitLips(T, spoken(a, b)) || (expr === 'warm' || expr === 'happy' ? 'smile' : 'flat'), ...extra });
const grin = (ch, T, ex = {}) => cara(ch, T, { expr: 'grin', eyes: 'happy', mouth: 'grin', ...ex });
const laughF = (ch, T) => cara(ch, T, { eyes: 'happy', mouth: Math.sin(T * 22) > 0 ? 'laugh' : 'open_smile' });
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
// notas musicales que salen de un punto (las conchas cantan)
const arc = (a, b, h, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k));
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const climbP = (T, i) => { const p = Math.sin(T * 8 + i); return { aLx: 2.6 + p * .4, aRx: 2.6 - p * .4, aLe: .6 + Math.max(0, p) * .8, aRe: .6 + Math.max(0, -p) * .8, lLx: .9 + p * .5, lRx: .9 - p * .5, lLk: 1 + p * .5, lRk: 1 - p * .5, lean: .05 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// ---------- gente ----------
const CR = NB;
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
// fila/zona rectangular (x0..x1, z0..z1) con modo; útil para el paseo y el fondo marino
function crowdBox(L, x0, x1, z0, z1, n, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { x = lerp(x0, x1, (i + r()) / list.length); z = lerp(z0, z1, r()); tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4)); placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = typeof o.ry === 'function' ? o.ry(i) : o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'shock' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'look') { actuar(c, 0, [[0, { headX: -.15, aLx: .2, aRx: .2, headY: Math.sin(L.T * .7 + i) * .15 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: o.mouth || (i % 3 ? 'smile' : 'o') }); }
  else if (m === 'dig') { const j = Math.sin(L.T * 5 + i); actuar(c, 0, [[0, { crouch: .45, lean: .5, aLx: 1.2 + j * .3, aRx: 1.2 - j * .3, aLe: .6, aRe: .6, headX: .3 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'smile' }); }
  else if (m === 'climb') { actuar(c, 0, [[0, climbP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || 'determined', mouth: 'o' }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
function lp(i, x, y, z, k = 40, col = 0xffb060, d = 60) { const l = LP[i]; l.position.set(x, y, z); l.intensity = k; l.color.setHex(col); l.distance = d; }
function sky_(t, fill) { if (t === 'night') night(fill ?? 26); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else if (t === 'storm') storm(); else day(t); }
// Grauwald de noche (luz de luna azul, farolas cálidas, niebla). o.day: la mañana (gris-azul, amanecer)
function stadtS(L, o = {}) { use('GW'); if (o.t === 'dawn') { dawn(); scene.fog.density = .0011; } else if (o.t === 'day') { day('noon'); scene.fog.density = .0006; } else { night(o.fill ?? 28); scene.fog.density = o.fog ?? .0019; scene.fog.color.setRGB(.06, .08, .16); hemi.intensity = .62; }
  const lit = !o.t || o.t === 'night'; GW.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = lit ? 2.4 : .3); CRK.uTime.value = L.T;
  POST.push(() => { const c = camera.position, t = CAMT, dx = t.x - c.x, dz = t.z - c.z, L2 = dx * dx + dz * dz || 1; for (const l of GW.LAMPS) { const p = l.position; const u = clamp(((p.x - c.x) * dx + (p.z - c.z) * dz) / L2); const d = Math.hypot(c.x + dx * u - p.x, c.z + dz * u - p.z); if (d < 2.6 && u < 1 && l.visible) { l.visible = false; HIDDEN.push(l); } } }); }
// grietas: centro (x, z), radio R (Infinity = todo el pueblo)
function grietas(x, z, R, tint = 1, glow = 2.2) { CRK.uC.value.set(x, z); CRK.uR.value = R; CRK.uTint.value = tint; CRK.uGlow.value = glow; }
function zimmerS(L, o = {}) { use('MZ'); inside(o.h ?? .4, o.fill ?? 16); FILL.color.setRGB(1, .82, .62); lp(0, ZX + 7, 9, -9, 26, 0xffc870, 22); lp(1, ZX - 2, 9, -14, 22, 0x7a9aff, 30); scene.fog.density = .0001; }
function salonS(L) { use('SA'); inside(.95, 36); FILL.color.setRGB(1, .95, .9); lp(0, FX, 13, -8, 40, 0xfff0e0, 30); }
function amtS(L, o = {}) { use('AM'); inside(o.h ?? .32, o.fill ?? 12); FILL.color.setRGB(1, .84, .66); lp(0, AX, 13, 0, o.lamp ?? 30, 0xffc070, 30); lp(1, AX - 6, 10, -16, 18, 0x6a8aff, 26); CRK.uTime.value = L.T; }
function schachtS(L) { use('SC'); SC.eyes.forEach(e => e.scale.set(1.3, .5, .03)); inside(.15, 4); SKY.visible = false; scene.fog.density = .004; scene.fog.color.setRGB(0, 0, 0); }
// ---------- capa 2D ----------
const BAD_ = []; const badge = (kind, text, x, y, k, a = 1, sc = 1) => BAD_.push({ kind, text, x, y, s: spring(clamp(k) * 1.6) * sc, a, on: k > 0 });
const badge3 = (kind, text, w3, k, sc = 1) => BAD_.push({ kind, text, w3, s: spring(clamp(k) * 1.6) * sc, a: 1, on: k > 0 });
const bubble = (ch, text, k, dy = 2.4) => BAD_.push({ kind: 'bubble', text, w3: hp(ch).add(V(0, dy * (ch.spec.scale || 1) + .6, 0)), s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
function drawBadge(b) {
  if (!b.on) return; if (b.w3) { const [x, y, z] = proj(b.w3); if (z >= 1) return; if (x < -60 || x > W + 60) return; b.x = clamp(x, 200, W - 200); b.y = clamp(y, 150, H * .64); } if (b.s <= .01 || b.a <= 0) return;
  const c = octx; c.save(); c.globalAlpha = b.a; c.translate(b.x, b.y); c.scale(b.s * U, b.s * U); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (['big', 'red', 'num', 'green', 'gold', 'cyan'].includes(b.kind)) { c.font = `700 ${b.kind === 'num' ? 74 : 92}px ${FONT}`; const tw = c.measureText(b.text).width; if (tw > 600) { const k = 600 / tw; c.scale(k, k); }
    c.lineWidth = 22; c.strokeStyle = b.kind === 'red' ? '#4a0008' : b.kind === 'green' ? '#04300e' : b.kind === 'gold' ? '#3a2400' : b.kind === 'cyan' ? '#03283a' : '#0e1226'; c.strokeText(b.text, 0, 0); const g = c.createLinearGradient(0, -50, 0, 50);
    if (b.kind === 'red') { g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, '#d6202f'); } else if (b.kind === 'green') { g.addColorStop(0, '#8aff9a'); g.addColorStop(1, '#1ab84a'); } else if (b.kind === 'gold') { g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#f0a820'); } else if (b.kind === 'cyan') { g.addColorStop(0, '#d8ffff'); g.addColorStop(1, '#2ad8f0'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe07a'); } c.fillStyle = g; c.fillText(b.text, 0, 0); }
  else if (b.kind === 'tag') { c.font = `700 50px ${FONT}`; const w = c.measureText(b.text).width + 60; c.fillStyle = '#0e1226'; c.beginPath(); c.roundRect(-w / 2, -40, w, 80, 40); c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffd23f'; c.stroke(); c.fillStyle = '#fff'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'bubble') { c.font = `700 42px ${FONT}`; const w = Math.max(160, c.measureText(b.text).width + 60); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.beginPath(); c.roundRect(-w / 2, -44, w, 88, 36); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18, 42); c.lineTo(10, 42); c.lineTo(-24, 78); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#1a1a1a'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'q') { c.font = `700 120px ${FONT}`; c.lineWidth = 18; c.strokeStyle = '#0e1226'; c.strokeText(b.text || '?', 0, 0); c.fillStyle = '#ffd23f'; c.fillText(b.text || '?', 0, 0); }
  else if (b.kind === 'heart') { c.fillStyle = '#ff3a5a'; c.strokeStyle = '#4a0010'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.stroke(); }
  c.restore(); }
const KEY = /^(Stadt|Monster|Farbe|Rot|roten|Autos|Ampeln|Dächer|Coca-Cola|silberne|Dosen|kistenweise|Mitternacht|leer|ich|knallroten|Haaren|holen|Fenster|Kleiderschrank|Kochtopf|Krämer|Ferrari-Kappe|89|Euro|Maranello|Faust|Brunnen|Marktplatz|anfassen|sieben|glühen|Risse|Hauswände|rot|eins|halbe|schreiend|jeden|Bürgermeister|letzte|Schuld|Einzige|Friseur|teuerste|120|Schwarz|zwei|Gesicht|Rathaus|Boden|atmete|Jonas|Cube-Fahrrad|schnellsten|Scheibe|Samsung|Taschenlampe|Grund|riesige|Augen|beben|Bestie|Kirchturm|nie|Wurzeln|Sinn|jagt|schläft|gelähmt|Spur|Mich|Kapuze|Hauptstraße|hinterher|Schlammpfütze|braun|verloren|Häusern|Regentonne|leuchtete|stürmte|allerletzten|Wucht|Tiefe|totenstill|Farbe|winkte|zurück|versteckt)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- ayudas de LILA (rojo) ----------
const SW = .32;   // altura de la acera
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, aLz: .08 + Math.sin(L.T * 1.7 + ch.seed) * .04, aRz: .08 + Math.sin(L.T * 1.5 + ch.seed) * .04, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const P = (L, ...keys) => keys;   // azúcar para listas de poses
// el WÄCHTER: posición, rumbo, velocidad (avanza v·sp por segundo), y pose
const WS = .8;
function wach(L, x, z, ry, o = {}) { WA.root.visible = true; const sp = o.sp ?? 0, d = sp * (L.lt + (o.t0 ?? 0)); WA.root.position.set(x + Math.sin(ry) * d, o.y ?? 0, z + Math.cos(ry) * d); WA.root.rotation.set(0, ry, 0); WA.root.scale.setScalar(o.s ?? WS);
  WA.set(L.T, { v: o.v ?? (sp > 6 ? 2 : sp > 0 ? 1 : 0), ...o }); return WA; }
const wHead = () => { WA.head.updateMatrixWorld(true); return WA.head.localToWorld(V(0, 1.4, .8)); };
const wHand = (s = 1) => { const A = s > 0 ? WA.aR : WA.aL; A.wr.updateMatrixWorld(true); return A.wr.localToWorld(V(0, -1.6, 0)); };
// la BESTIE: emerge del pozo (y), rumbo, pose
function bestie(L, x, y, z, ry, o = {}) { BE.root.visible = true; BE.root.position.set(x, y, z); BE.root.rotation.set(0, ry, 0); BE.root.scale.setScalar(o.s ?? 1); BE.set(L.T, o); BE.ROOTS.visible = o.roots ?? false; return BE; }
// mi pelo: rojo con brillo; barro; tinte negro
const hair = (k = 0) => ich.hairGlow(k);
const hoodOn = (on = true) => { ich.hood.visible = on; ich.head.children.forEach(o => { if (o !== ich.hood && ich.hairMats.includes(o.material)) o.visible = !on; }); };
// gorra y olla en la cabeza
function kappeAuf(ch) { attach(KAPPE, ch.head, [0, 1.02, .02], [0, 0, 0], 1.02); }
function topfAuf(ch, tilt = 0) { attach(TOPF, ch.head, [0, 1.85, 0], [PI + tilt, 0, 0], .95); }
// móvil con linterna en la mano derecha
function handy(ch, on = 1) { attach(HANDY, ch.aR.hand, [0, -.45, .3], [-PI / 2, 0, 0], .9); HANDY.userData.sp.intensity = on * 320; HANDY.userData.cone.visible = on > 0; HANDY.userData.led.visible = on > 0; }
const HANDP = { aRx: 1.45, aRe: .25, aRz: .05 };
// pop de una etiqueta 3D con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
const pop2 = (kind, text, x, y, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge(kind, text, x, y, (L.lt - t0) / .3, 1, sc); };
// recuerdo (sepia suave)
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// anillos que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xff6040) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
// lluvia de billetes (2D) + monedas
const BILL = (() => { const c = document.createElement('canvas'); c.width = 180; c.height = 90; const x = c.getContext('2d'); x.fillStyle = '#8ac07a'; x.fillRect(0, 0, 180, 90); x.strokeStyle = '#3a6a3a'; x.lineWidth = 6; x.strokeRect(6, 6, 168, 78); x.fillStyle = '#3a6a3a'; x.font = '700 44px Cap'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('€', 90, 46); x.beginPath(); x.arc(30, 45, 14, 0, 7); x.arc(150, 45, 14, 0, 7); x.fill(); return c; })();
function geld(L, t0 = 0, n = 26) { const t = L.lt - t0; if (t < 0) return; FX2D.push(c => { const r = RNG(77); for (let i = 0; i < n; i++) { const x = r() * W, sp = 500 + r() * 500, y = -120 + (t - r() * .3) * sp, a = Math.sin(t * 4 + i) * .6 + i; if (y < -100 || y > H + 100) continue; c.save(); c.translate(x + Math.sin(t * 3 + i) * 40, y); c.rotate(a); c.scale(1, .55 + .45 * Math.abs(Math.cos(t * 5 + i))); c.drawImage(BILL, -60, -30, 120, 60); c.restore(); } }); }
// sacudida del suelo (temblor) — piedras que saltan
function beben(L, cx, cz, k = 1, n = 10) { SHAKE = Math.max(SHAKE, .6 * k); STONES.forEach((s, i) => { if (i >= n) return; const r = RNG(i * 7 + 1), ph = (L.T * 2.3 + r()) % 1; s.visible = true; s.position.set(cx + (r() - .5) * 26, Math.abs(Math.sin(ph * PI)) * 3 * k, cz + (r() - .5) * 26); s.rotation.set(ph * 6, r() * 6, ph * 3); s.scale.setScalar(.4 + r() * .5); }); }
// salpicadura (agua o barro) desde c
function splash(c, T0, T, list = SPL, n = 12, s = 1) { const t = T - T0; if (t < 0 || t > 1.4) return; list.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 11 + 5), a = r() * 6.283, v = (2 + r() * 4) * s, up = (5 + r() * 5) * s; d.visible = true; d.position.set(c.x + Math.cos(a) * v * t, c.y + up * t - 9.8 * t * t, c.z + Math.sin(a) * v * t); d.scale.setScalar(s * (.7 + r() * .6)); }); }
// la luz roja del pozo
function brunnenGlow(k = 1, L = null) { GW.BR.GL.material.opacity = .9 * k; lp(3, 0, 3, 0, 90 * k * (L ? .85 + .15 * Math.sin(L.T * 6) : 1), 0xff2a10, 70); }
// grietas animadas: crecen de R0 a R1 en el plano
const crecer = (L, x, z, R0, R1, e = easeInOut) => grietas(x, z, lerp(R0, R1, e(L.k)));
// mirar a cámara
const faceCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// gente en la calle mirando al monstruo (de pie, quietos y asustados)
function gentio(L, x0, x1, z0, z1, n, seed, o = {}) { crowdBox(L, x0, x1, z0, z1, n, seed, { mode: o.mode || 'look', expr: o.expr || 'worried', ...o }); }
// un brazo de la pose 'wave' (saludo) por tiempo
const waveP = (T, side = 'R') => side === 'R' ? { aRx: 2.7, aRz: .3 + Math.sin(T * 10) * .35, aRe: .5 } : { aLx: 2.7, aLz: .3 + Math.sin(T * 10) * .35, aLe: .5 };
// casas de la Hauptstraße: x de la fachada
const FAC = 17.5, MYX = -17.5;
const SH_baecker = () => GW.SHOPS.baecker.position;
// ---------- A: gancho y la regla (0 – 34 s) ----------
// 1 «In dieser Stadt»: GANCHO. La Hauptstraße de noche: el Wächter avanza hacia cámara por el centro; la gente se queda quieta a los lados;
// a un hombre se le cae una manzana ROJA y la garra la atrapa al vuelo → la regla se entiende en 1 s. Golpe de zoom + zoom lento.
shot(0, 'Z', 'hook', L => { stadtS(L); const z0 = 236; wach(L, 0, z0, 0, { sp: 3.2, aR: [1.2 * clamp((L.lt - .35) / .3), .25, .6, .4 + .5 * clamp((L.lt - .6) / .2)], headX: .35, headY: -.1 });
  gentio(L, -10, -6, 250, 268, 4, 3, { ry: () => PI / 2 + .3 }); gentio(L, 6, 10, 250, 268, 4, 5, { ry: () => -PI / 2 - .3, from: 4 });
  const a = clamp((L.lt - .1) / .5); const ap = V(2.4, lerp(5.2, 1.5, a * a) + (L.lt > .75 ? 9 : 0), 248); const AP = APFEL; AP.visible = true; AP.position.copy(L.lt > .75 ? wHand(1) : ap); AP.scale.setScalar(1.3);
  pose(kraemer, 5.2, 0, 251, -PI / 2 - .5, L, { aRx: .6 - a * .4, aRe: .4, headX: .2 + a * .2 }, 'shock', { mouth: 'o' });
  const p = WA.root.position; cm([0, 13, p.z + 44, 0, 8, p.z, 54], [0, 10, p.z + 30, 0, 8.5, p.z + 2, 48], L.k); sh(V(0, 0, p.z + 10), 40); },
  [[0, 'whoosh_up', .6], [.1, 'wind', .4], [.2, 'steps', .5], [.8, 'hand_glass', .5]]);
// 2 «kann das Monster»: contrapicado del Wächter: la cabeza gira despacio, los ojos rojos se encienden más
shot(0.98, 'C', null, L => { stadtS(L); wach(L, 0, 250, PI * .02, { headY: lerp(.5, -.15, easeInOut(L.k)), headX: .25, aL: [.15, .3, .5], aR: [.2, .25, .6], eyes: 1 + L.k * .5 });
  const h = wHead(); cm([h.x - 2, h.y - 8, h.z + 14, h.x, h.y - 1, h.z, 46], [h.x - 1, h.y - 7, h.z + 11, h.x, h.y - .6, h.z, 42], L.k); sh(V(0, 0, 250), 30); }, [[.05, 'growl', .4], [.4, 'creepy_ting', .5]]);
// 3 «nur eine einzige Farbe»: primerísimo plano de los ojos rojos (todo lo demás oscuro); destello rojo
shot(1.98, 'F', null, L => { stadtS(L); wach(L, 0, 250, 0, { headY: Math.sin(L.T * 2) * .08, headX: .1, eyes: 1.4 }); const h = wHead(); cm([h.x + .6, h.y - .4, h.z + 10, h.x, h.y - .2, h.z, 34], [h.x + .4, h.y - .3, h.z + 8, h.x, h.y - .2, h.z, 32], L.k); DARK = .1; sh(h, 14); }, [[.1, 'hum_low', .5]]);
// 4 «sehen:»: la calle vista desde arriba del Wächter: todo gris-azul, la gente quieta
shot(3.13, 'W', null, L => { stadtS(L); wach(L, 0, 230, 0, { headX: .5 }); gentio(L, -10, 10, 246, 280, 9, 8, { expr: 'shock' }); BW = .55; const h = wHead(); cm([h.x + 2, h.y + 7, h.z - 16, 0, 0, 262, 56], [h.x + 2, h.y + 6, h.z - 13, 0, 0, 264, 52], L.k); }, [[0, 'whoosh_down', .5]]);
// 5 «Rot.»: golpe: la manzana roja en la garra, que se cierra; ROT
shot(3.65, 'I', 'punch', L => { stadtS(L); wach(L, 0, 250, 0, { aR: [1.5, .3, 1.1, .2 + .9 * easeOut(clamp(L.lt / .35)), 0], headX: .45, eyes: 1.5 }); const hd = wHand(1); const AP = APFEL; AP.visible = true; AP.position.copy(hd).add(V(0, .3, .4)); AP.scale.setScalar(1.0);
  cm([hd.x + 4, hd.y + 1.5, hd.z + 11, hd.x, hd.y - .5, hd.z, 40], [hd.x + 3.4, hd.y + 1.2, hd.z + 9.4, hd.x, hd.y - .5, hd.z, 38], L.k); pop2('red', 'ROT', W / 2, H * .2, L, .05, 1.2); sh(hd, 14); }, [[0, 'impact', .7], [.05, 'magic_hit', .5]]);
// 6 «Deshalb gibt es bei uns keine roten Autos,»: coches azules, blancos y plateados pasan por la Hauptstraße de día
shot(4.31, 'S', null, L => { stadtS(L, { t: 'dawn' }); const z = 140 + L.lt * 14; GW.CARS[0].position.set(-6, 0, z); GW.CARS[1].position.set(6, 0, 214 - L.lt * 16);
  walk(EX[0], L, -14, 150, 0, 2.2, 0, { expr: 'happy' }); walk(EX[1], L, 14, 175, PI, 2.2, 1); cm([-1, 4.5, z + 22, -4, 2.4, z, 46], [1, 4.2, z + 20, -4, 2.4, z + 3, 44], L.k); pop2('big', 'KEINE ROTEN AUTOS', W / 2, H * .17, L, .15, .62); },
  [[0, 'car_pass', .6], [.6, 'car', .4]]);
// 7 «keine roten Ampeln»: el semáforo: amarillo → verde; arriba, la luz tapada con una X
shot(6.51, 'R', null, L => { stadtS(L, { t: 'dawn' }); const A = GW.AMP[0]; const on = L.lt > .45; A.userData.lights[1].material.emissiveIntensity = on ? .1 : 2.2; A.userData.lights[2].material.emissiveIntensity = on ? 2.6 : .1;
  cm([7, 9.5, 131, 12, 10.4, 120.5, 40], [7.8, 10, 129, 12, 10.6, 120.6, 36], L.k); pop2('big', 'KEINE ROTEN AMPELN', W / 2, H * .17, L, .1, .6); }, [[.45, 'click_metal', .6], [.05, 'tick', .4]]);
// 8 «und keine roten Dächer.»: dron sobre los tejados de pizarra gris-azul; humo de chimeneas
shot(7.69, 'F', null, L => { stadtS(L, { t: 'dawn' }); cm([-60, 70, 180, 0, 18, 250, 54], [-40, 58, 205, 0, 16, 265, 50], L.k); pop2('big', 'KEINE ROTEN DÄCHER', W / 2, H * .17, L, .1, .6); }, [[0, 'wind', .5], [.2, 'birds', .4]]);
// 9 «Sogar Coca-Cola liefert hier»: llega el camión plateado de Coca-Cola y el repartidor baja una caja
shot(8.96, 'W', null, L => { stadtS(L, { t: 'dawn' }); const T_ = GW.TRUCK; const k = easeOut(clamp(L.k * 1.4)); T_.position.set(7.2, 0, lerp(150, 118, k));
  const d = walk(EX[2], L, 13, 122, PI * .9, .8, 0, { pose: { aLx: 1.2, aRx: 1.2, aLe: 1.4, aRe: 1.4 }, expr: 'happy', mouth: 'smile' }); attach(KISTE, d.root, [0, 4.3, 1.6], [0, 0, 0], .85);
  cm([-6, 5, 92, 8, 4, 122, 48], [-4.5, 4.4, 96, 9, 4, 121, 44], L.k); }, [[0, 'car', .6], [.6, 'steam', .4], [.9, 'cup_rattle', .4]]);
// 10 «nur silberne Dosen.»: la lata plateada gira en primer plano, destello metálico
shot(10.41, 'Z', null, L => { stadtS(L, { t: 'dawn' }); const D = DOSEN[0]; show(D, 14, 3.6, 112, L.T * 2.2, 2.4); lp(0, 18, 8, 118, 50, 0xfff4e8, 26); cm([15, 5.6, 125, 14, 4.6, 112, 34], [15, 5.4, 123, 14, 4.6, 112, 32], L.k); pop2('big', 'SILBER', W / 2, H * .2, L, .45, .8); }, [[.15, 'sparkle', .6], [.5, 'can_open', .5]]);
// 11 «Und trotzdem kaufen wir sie kistenweise,»: cola de vecinos sacando cajas del camión, apilándolas en carretillas
shot(11.81, 'S', null, L => { stadtS(L, { t: 'dawn' }); GW.TRUCK.position.set(7.2, 0, 118);
  for (let i = 0; i < 4; i++) { const c = walk(EX[3 + i], L, 13.5, 124 + i * 5, PI * .02, -.6, i, { pose: { aLx: 1.2, aRx: 1.2, aLe: 1.4, aRe: 1.4 }, expr: 'happy', mouth: i % 2 ? 'smile' : 'open_smile' }); if (i < 1) attach(KISTE, c.root, [0, 4.3, 1.6], [0, 0, 0], .85); }
  cm([2, 7, 152, 13, 3, 126, 46], [3, 6.4, 147, 13, 3, 127, 44], L.k); pop2('gold', 'KISTENWEISE', W / 2, H * .17, L, .5, .7); }, [[0, 'cup_rattle', .5], [.5, 'steps', .4], [1, 'cup_rattle', .4]]);
// 12 «weil sie einfach am besten schmeckt.»: Herr Krämer abre una lata, bebe y suspira de gusto
shot(13.75, 'P', null, L => { stadtS(L, { t: 'dawn' }); const c = pose(kraemer, 14, 0, 140, -PI / 2 - .4, L, [[0, { aRx: 1.0, aRe: 1.6, aLx: .2 }], [.3, { aRx: 2.0, aRe: 2.0, headX: -.35, aLx: .3, aLz: .4 }]], 'happy', { eyes: L.lt > .5 ? 'happy' : undefined, mouth: L.lt > .9 ? 'open_smile' : 'o' });
  attach(DOSEN[1], c.aR.hand, [0, -.6, .2], [0, 0, 0], .9); onFace(c, 8.5, .6, 1.4, 40, L.k, 7.5); if (L.lt > .9) pop3('green', 'AAAH!', hp(c).add(V(0, 2.4, 0)), L, .9, .6); }, [[.1, 'can_open', .6], [.4, 'gulp', .6], [.9, 'sigh', .5]]);
// 13 «Denn jede Nacht um Mitternacht»: la torre del Rathaus: las agujas llegan a las 12 y suenan las campanas
shot(15.23, 'B', 'slow', L => { stadtS(L); GW.RH.drawClock(11 + clamp(L.k * 1.6), clamp(L.k * 1.6) >= 1 ? 0 : 59 * clamp(L.k * 1.6)); const c = GW.RH.clockPos; cm([c.x + 4, c.y - 10, c.z + 34, c.x, c.y - 1, c.z, 40], [c.x + 2, c.y - 6, c.z + 20, c.x, c.y - .5, c.z, 36], L.k); pop2('big', '00:00', W / 2, H * .17, L, .9, .8); }, [[.1, 'clock_tick', .5], [.9, 'bells', .7]]);
// 14 «läuft das Monster durch unsere Straße,»: el Wächter camina hacia cámara por la Hauptstraße; la cámara retrocede a ras de suelo
shot(16.71, 'W', null, L => { stadtS(L); const p = wach(L, 0, 300, 0, { sp: 3.4 }).root.position; cm([4, 2.2, p.z + 26, 0, 9, p.z, 50], [4.5, 2, p.z + 22, 0, 9.5, p.z, 48], L.k, x => x); sh(V(0, 0, p.z + 8), 40); }, [[.1, 'steps', .6], [.8, 'cloth', .4]]);
// 15 «und für seine Augen»: por encima del hombro del Wächter: la calle con la gente
shot(18.67, 'R', null, L => { stadtS(L); wach(L, 0, 304, 0, { sp: 2, headY: Math.sin(L.T * 1.5) * .3 }); gentio(L, -10, 10, 320, 346, 8, 11, { expr: 'shock' }); const h = wHead(); cm([h.x - 4, h.y + 2, h.z - 6, 0, 3, h.z + 20, 50], [h.x - 3, h.y + 1.6, h.z - 4.5, 0, 3, h.z + 22, 48], L.k); }, [[0, 'whoosh', .4], [.4, 'heartbeat', .4]]);
// 16 «ist sie komplett leer.»: el Wächter pasa ENTRE la gente sin mirarla; cenital; LEER
shot(19.75, 'F', null, L => { stadtS(L); const p = wach(L, 0, 322, 0, { sp: 2.6 }).root.position; gentio(L, -9, -4, 322, 344, 4, 13, { ry: () => PI / 2, expr: 'shock' }); gentio(L, 4, 9, 322, 344, 4, 17, { ry: () => -PI / 2, from: 4, expr: 'shock' });
  cm([0, 38, p.z + 12, 0, 0, p.z + 8, 50], [0, 34, p.z + 10, 0, 0, p.z + 9, 48], L.k); pop2('big', 'LEER', W / 2, H * .17, L, .4, .8); sh(V(0, 0, p.z + 8), 30); }, [[.1, 'steps', .5], [.5, 'pop', .4]]);
// 17 «Nur ein Mensch fällt ihm auf:»: el Wächter se para en seco y gira la cabeza hacia una casa (mi casa)
shot(20.93, 'C', null, L => { stadtS(L); wach(L, -2, MYZ + 6, PI, { headY: lerp(0, -1.2, easeOut(clamp(L.k * 2))), headX: .2, eyes: 1 + L.k * .6 }); const h = wHead(); cm([h.x + 12, h.y - 6, h.z - 10, h.x, h.y - 2, h.z, 46], [h.x + 9, h.y - 5, h.z - 8, h.x, h.y - 1.5, h.z, 42], L.k); }, [[.05, 'freeze', .5], [.3, 'creepy_ting', .5]]);
// 18 «ich.»: golpe: YO en mi ventana, el pelo rojo encendido, cara de susto
shot(22.66, 'I', 'punch', L => { stadtS(L); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4); const c = pose(ich, -19.8, 0, MYZ + 3.3, PI / 2, L, { aLx: .6, aLe: 1.6, aRx: .6, aRe: 1.6, headX: -.05 }, 'shock', { mouth: 'o' }); hair(.5); lp(0, -16, 8, MYZ + 2.4, 30, 0xffc880, 16);
  cm([-3, 6.6, MYZ + 5.6, -19.8, 6, MYZ + 3.3, 28], [-5, 6.6, MYZ + 5.2, -19.8, 6, MYZ + 3.3, 25], L.k); pop2('red', 'ICH', W / 2, H * .17, L, .1, 1); }, [[0, 'impact', .7], [.1, 'gasp', .6]]);
// 19 «Weil ich mit knallroten Haaren»: primer plano de mi pelo: me lo revuelvo, brilla como fuego
shot(23.11, 'Z', null, L => { zimmerS(L); const c = pose(ich, ZX, 0, -2, 0, L, [[0, { aRx: 2.7, aRe: 1.5, aRz: .1, headX: .15 }], [.5, { aRx: 2.9, aRe: 1.2, aRz: -.1, headX: -.1 }]], 'sad', { mouth: 'flat' }); hair(.35 + .2 * Math.sin(L.T * 6));
  const h = hp(c); cm([h.x + 1.5, h.y + 3.2, h.z + 5.4, h.x, h.y + 1.2, h.z, 40], [h.x + 1, h.y + 2.6, h.z + 4.4, h.x, h.y + 1.1, h.z, 38], L.k); pop2('red', 'KNALLROT', W / 2, H * .16, L, .3, .8); }, [[.1, 'cloth', .5], [.6, 'brush', .4]]);
// 20 «geboren wurde,»: recuerdo: yo bebé en la cuna con un mechón rojo, mamá sonríe
shot(24.55, 'F', null, L => { zimmerS(L, { h: .9, fill: 30 }); recuerdo(1); const b = put(ich, ZX - 3, 1.2, 2, 0); b.root.scale.setScalar(.36); b.blob.visible = false; actuar(b, L.lt, [[0, { lLx: 1.5, lRx: 1.5, lLk: 1.4, lRk: 1.4, aLx: 1 + Math.sin(L.T * 5) * .3, aRx: 1 - Math.sin(L.T * 5) * .3, aLe: 1, aRe: 1 }]], { T: L.T, weight: false }); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); hair(.3);
  const crib = KISTE; KISTE.visible = false; const m = pose(EX[7], ZX + 1.5, 0, -1.5, -PI / 4, L, { aLx: 1.2, aLe: 1.2, aRx: 1.2, aRe: 1.2, lean: .2, headX: .3 }, 'warm', { mouth: 'smile' });
  cm([ZX - 3, 5.4, 8.6, ZX - 3, 2.6, 2, 40], [ZX - 3, 5, 7.2, ZX - 3, 2.6, 2, 38], L.k); pop2('tag', 'TAG 1', W / 2, H * .16, L, .2); }, [[.1, 'baby_gasp', .5], [.4, 'lullaby', .4]]);
// 21 «und keine Farbe der Welt hält darauf.»: me echo tinte de tres botes: el color resbala y el rojo vuelve
shot(25.45, 'S', null, L => { salonS(L); const c = pose(ich, FX + 7, 0, 3, 0, L, [[0, { aRx: 2.4, aRe: 1.2, aLx: .4 }], [.6, { aRx: .4, aLx: 2.4, aLe: 1.2 }]], 'confused', { mouth: 'frown' }); const k = clamp(L.k * 1.5); ich.paintHair(0x1a1a1a, 1 - k); attach(BRUSH, c.aR.hand, [0, -.6, .3], [-1, 0, 0], 1);
  DRIP.visible = true; const h = hp(c); DRIP.userData.D.forEach((d, i) => { const t = (L.T * 1.2 + i * .13) % 1; d.position.set(h.x + Math.sin(i * 2.3) * .7, h.y + 1.6 - t * 2.6, h.z + .62 + Math.cos(i) * .05); d.scale.set(.5, .8, .5); });
  cm([h.x + 2, h.y + 1.2, h.z + 7, h.x, h.y + .6, h.z, 40], [h.x + 1.4, h.y + 1, h.z + 5.6, h.x, h.y + .6, h.z, 38], L.k); ['SCHWARZ', 'BLOND', 'BRAUN'].forEach((t, i) => pop2('tag', t + ' ✗', W * (.2 + i * .3), H * .14, L, .1 + i * .35, .7)); }, [[.1, 'drip', .5], [.5, 'drip', .5], [.9, 'sad_tone', .4]]);
// 22 «Bis letzte Woche dachte ich,»: yo en la cama tapado hasta los ojos; en la ventana, la silueta del Wächter
shot(27.17, 'G', null, L => { zimmerS(L, { h: .25, fill: 8 }); const c = put(ich, ZX - 9.5, 3.2, -4.2, 0); c.root.rotation.x = -PI / 2 + .25; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 2, aRe: 2 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock', mouth: 'frown' }); shiver && shiver(c, L.T, .03);
  wach(L, ZX + 2, -22, 0, { s: .62, headX: .1, eyes: 1.2, y: -4 }); cm([ZX - 2, 9, 8, ZX - 7, 4, -6, 50], [ZX - 3, 8.4, 6, ZX - 7, 4, -6, 48], L.k); }, [[0, 'glitch', .4], [.3, 'heartbeat', .6]]);
// 23 «es will mich holen.»: la garra del Wächter rasca el cristal (desde fuera, la ventana de mi cuarto)
shot(28.85, 'C', null, L => { stadtS(L); wach(L, -9, MYZ + 2.4, -PI / 2, { aR: [1.2 + Math.sin(L.T * 4) * .1, .1, .5, .9], headX: .5, lean: .3 }); const w = V(-17.5, 6, MYZ + 2.4); lp(0, -19, 7, MYZ + 2.4, 20, 0xffc880, 14);
  cm([5, 7, MYZ + 22, -14, 7, MYZ + 2.4, 44], [4, 7, MYZ + 19, -14, 7, MYZ + 2.4, 42], L.k); }, [[.1, 'glass_rattle', .6], [.5, 'metal_creak', .4]]);
// 24 «Heute weiß ich,»: hoy: yo tranquilo, sonrisa leve, de día en la plaza (zoom lento)
shot(29.80, 'F', 'slow', L => { stadtS(L, { t: 'dawn' }); const c = pose(ich, 0, 0, 24, 0, L, { headY: .1, aLz: .1, aRz: .1 }, 'warm', { mouth: 'smirk' }); onFace(c, 6, .4, 0, 40, L.k, 4.2); }, [[.2, 'piano_note', .5]]);
// 25 «warum es jede Nacht»: noche: el Wächter baja por la calle hacia mi casa
shot(31.02, 'W', null, L => { stadtS(L); const p = wach(L, 2, MYZ - 30, 0, { sp: 3 }).root.position; cm([-12, 4, p.z + 30, 0, 8, p.z, 48], [-11, 4, p.z + 26, 0, 8, p.z + 2, 46], L.k); }, [[.1, 'steps', .5]]);
// 26 «ausgerechnet vor meinem Fenster stehen bleibt.»: el Wächter se agacha delante de mi ventana iluminada y mira dentro
shot(32.34, 'R', null, L => { stadtS(L); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: lerp(.1, .45, easeInOut(L.k)), headX: lerp(.1, .55, L.k), aL: [.3, .3, .4], aR: [.3, .2, .4] }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16);
  cm([10, 5, MYZ + 22, -12, 8, MYZ + 2, 50], [8, 5, MYZ + 18, -12, 8, MYZ + 2, 46], L.k); pop3('tag', 'MEIN FENSTER', V(-17.5, 11, MYZ + 2.4), L, .3, .7); }, [[.1, 'freeze', .4], [.6, 'breath', .5]]);
// ---------- B: el armario, Herr Krämer y el pozo prohibido (34 – 59 s) ----------
// 27 «Damals habe ich mich jede Nacht»: recuerdo azul: abro el Kleiderschrank y me meto dentro
shot(34.08, 'S', null, L => { zimmerS(L, { h: .3, fill: 10 }); const o = easeOut(clamp(L.k * 2)); MZ.DL.rotation.y = -o * 1.6; MZ.DR.rotation.y = o * 1.6;
  const c = walk(ich, L, ZX + 2, 3.5, PI / 2 + .3, 2.4, 0, { expr: 'worried', mouth: 'frown' }); hoodOn(true);
  cm([ZX - 6, 8, 12, ZX + 7, 5, -1, 48], [ZX - 4.5, 7.4, 10, ZX + 7.5, 5, -1, 46], L.k); }, [[0, 'wood_creak', .6], [.5, 'steps', .4]]);
// 28 «im Kleiderschrank versteckt,»: dentro del armario: las puertas se cierran y sólo entra una raya de luz
shot(35.42, 'B', null, L => { zimmerS(L, { h: .2, fill: 6 }); const o = 1 - easeInOut(clamp(L.k * 1.6)); MZ.DL.rotation.y = -o * 1.3; MZ.DR.rotation.y = o * 1.3;
  const c = pose(ich, ZX + 11.4 - 1.9, .6, -1, -PI / 2, L, { aLx: .5, aLe: 1.8, aRx: .5, aRe: 1.8, crouch: .4, headX: .1 }, 'worried', { mouth: 'frown' });
  lp(0, ZX + 9, 6, -1, 10 + o * 20, 0xffc870, 10); cm([ZX + 4, 6, -1, ZX + 9.5, 4.6, -1, 46], [ZX + 5, 5.8, -1, ZX + 9.5, 4.4, -1, 42], L.k); }, [[.4, 'door_open', .5], [.9, 'lid_click', .5]]);
// 29 «mit einem Kochtopf über dem Kopf.»: golpe cómico: dentro del armario, yo con la olla en la cabeza, temblando, los ojos asoman
shot(36.83, 'C', 'punch', L => { zimmerS(L, { h: .15, fill: 4 }); const c = pose(ich, ZX + 9.5, .6, -1, -PI / 2, L, { aLx: .9, aLe: 1.6, aRx: .9, aRe: 1.6, crouch: .4, headX: -.05 + Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'frown' }); topfAuf(c, .1);
  lp(0, ZX + 7, 5, -1, 16, 0xffc870, 8); onFace(c, 3.2, .1, .3, 40, L.k, 2.8); pop2('tag', 'KOCHTOPF', W / 2, H * .17, L, .2); }, [[0, 'boing_metal', .6], [.3, 'shiver', .5]]);
// 30 «Denn ich wusste,»: recuerdo: Herr Krämer pasea por la calle de noche, silbando, con su gorra roja
shot(38.41, 'W', null, L => { stadtS(L); recuerdo(.5); const c = walk(kraemer, L, 4, 190, 0, 2.2, 0, { expr: 'happy', mouth: 'o' }); kappeAuf(c); const p = c.root.position;
  cm([p.x - 6, 5, p.z + 14, p.x, 3.6, p.z, 46], [p.x - 5, 4.8, p.z + 12, p.x, 3.6, p.z + 1, 44], L.k); pop3('tag', 'HERR KRÄMER', hp(c).add(V(0, 2.6, 0)), L, .2, .7); }, [[0, 'whistle', .5], [.3, 'steps', .4]]);
// 31 «was mit Herrn Krämer passiert war.»: ¡clang! una farola parpadea encima de él; él no se da cuenta
shot(39.05, 'F', null, L => { stadtS(L); recuerdo(.5); const c = walk(kraemer, L, 4, 192, -.2, 2.2, 0, { expr: 'happy', mouth: 'smile' }); kappeAuf(c); onBody(c, 9, .5, .2, 40, L.k, 7.5); }, [[.2, 'hum', .4]]);
// 32 «Er hatte vergessen,»: primer plano de la gorra roja de Ferrari brillando en la noche gris
shot(40.54, 'Z', null, L => { stadtS(L); recuerdo(.4); const c = pose(kraemer, 4, 0, 196, .3, L, { headX: -.1, headY: Math.sin(L.T * 2) * .2 }, 'happy', { mouth: 'smile' }); kappeAuf(c); const h = hp(c).add(V(0, 1.2, 0));
  cm([h.x + 1.2, h.y + .9, h.z + 4.2, h.x, h.y - .1, h.z, 38], [h.x + .9, h.y + .7, h.z + 3.4, h.x, h.y - .2, h.z, 36], L.k); }, [[0, 'whoosh_soft', .4]]);
// 33 «seine rote Ferrari-Kappe abzunehmen.»: la gorra: escudo amarillo; FERRARI-KAPPE
shot(41.42, 'I', null, L => { stadtS(L); const c = pose(kraemer, 4, 0, 196, -.2, L, { headX: .1 }, 'happy', { mouth: 'smile' }); kappeAuf(c); const h = hp(c).add(V(0, 1.6, .3)); cm([h.x - 1.4, h.y + .2, h.z + 3.2, h.x, h.y - .3, h.z, 34], [h.x - 1, h.y + .1, h.z + 2.8, h.x, h.y - .3, h.z, 32], L.k); pop2('red', 'FERRARI-KAPPE', W / 2, H * .16, L, .15, .72); }, [[.1, 'pop', .5]]);
// 34 «Die hatte er sich für 89 Euro»: recuerdo soleado: Krämer en una tienda de Maranello, paga en el mostrador; 89 € + caja + billetes
shot(43.16, 'F', null, L => { stadtS(L, { t: 'day' }); BW = 0; TINT = 'rgba(255,200,120,.06)'; const c = pose(kraemer, -40, 0, 30, PI / 2, L, [[0, { aRx: 1.3, aRe: .4 }], [.5, { aRx: .4, aLx: 1.6, aLe: .6 }]], 'happy', { mouth: 'open_smile' }); kappeAuf(c);
  const s = pose(EX[8], -33, 0, 30, -PI / 2, L, { aLx: 1.2, aLe: .8 }, 'happy', { mouth: 'smile' }); show(KISTE, -36.5, 3, 30, 0, .01);
  cm([-36.5, 6.4, 44, -36.5, 4.6, 30, 46], [-36.5, 6, 41, -36.5, 4.6, 30, 44], L.k); pop2('gold', '89 €', W / 2, H * .2, L, .55, 1.1); geld(L, .6); pop2('tag', 'MARANELLO', W / 2, H * .12, L, .05, .7); }, [[.55, 'cash_reg', .8], [.6, 'money_rain', .5]]);
// 35 «direkt in Maranello gekauft.»: Krämer se hace un selfie con la gorra delante de un deportivo ROJO italiano (en Italia sí hay rojo)
shot(44.90, 'R', null, L => { stadtS(L, { t: 'day' }); show(ROTAUTO, -6, 0, 140, -.6);
  const c = pose(kraemer, 0, 0, 150, -PI * .1, L, { aRx: 2.3, aRe: .8, aRz: .3, aLx: 2.6, aLz: .5, aLe: .4 + Math.sin(L.T * 9) * .3, headY: .2 }, 'happy', { mouth: 'open_smile' }); kappeAuf(c); attach(PHONE, c.aR.hand, [0, -.5, .3], [-.3, 0, 0], .6);
  cm([3, 6, 166, -2, 4, 146, 46], [2.4, 5.6, 163, -2, 4, 146, 44], L.k); }, [[.2, 'click_metal', .5], [.6, 'flash', .5]]);
// 36 «Das Monster riss sie ihm vom Kopf,»: noche: la garra larguísima baja por detrás y le arranca la gorra; la gorra vuela a la mano
shot(46.66, 'G', null, L => { stadtS(L); const k = easeInOut(clamp(L.k * 1.2)); wach(L, 4, 186, 0, { aR: [lerp(.6, 1.9, k), .1, lerp(1.2, .3, k), lerp(.2, 1, clamp((L.k - .5) * 3))], lean: .3, headX: .5 });
  const c = pose(kraemer, 4, 0, 196, 0, L, { headX: -.2 * k, aLx: .3, aRx: .3, crouch: k * .2 }, 'shock', { mouth: 'o' }); if (L.k < .55) kappeAuf(c); else { const hd = wHand(1); show(KAPPE, hd.x, hd.y - .4, hd.z, L.T * 4, 1.02); }
  cm([-6, 5, 214, 4, 9, 194, 50], [-5, 5, 211, 4, 9.6, 194, 48], L.k); }, [[.3, 'rip', .7], [.5, 'whoosh', .5]]);
// 37 «zerdrückte sie in seiner Faust»: primer plano del puño que se cierra: chispas rojas, la gorra aplastada
shot(48.51, 'C', 'punch', L => { stadtS(L); const k = easeIn(clamp(L.lt / .45)); wach(L, 4, 186, 0, { aR: [1.6, .1, 1.3, .2 + k * 1.1], lean: .3, headX: .4 }); const hd = wHand(1); show(KAPPE, hd.x, hd.y - .3, hd.z + .2, 0, 1 - k * .55); KAPPE.scale.y = 1 - k * .8;
  cm([hd.x + 3, hd.y + 1, hd.z + 5, hd.x, hd.y - .4, hd.z, 36], [hd.x + 2.4, hd.y + .8, hd.z + 4.2, hd.x, hd.y - .4, hd.z, 34], L.k); if (L.lt > .4) rings(hd, L.T, 3, .5, 0xff4020); }, [[0, 'impact', .7], [.35, 'crash_wood', .6]]);
// 38 «und ging weiter.»: el Wächter sigue andando, alto, tranquilo; deja caer la gorra aplastada
shot(49.89, 'W', null, L => { stadtS(L); const p = wach(L, 2, 190, 0, { sp: 3 }).root.position; show(KAPPE, 3, .2, 196, .4, 1); KAPPE.scale.y = .25; pose(kraemer, 6.5, 0, 197, -.4, L, { aLx: .4, aRx: .4, aLe: .9, aRe: .9 }, 'shock', { mouth: 'o' });
  cm([-10, 3, p.z + 26, 2, 7, p.z, 48], [-9, 3, p.z + 23, 2, 7, p.z + 2, 46], L.k); }, [[.1, 'steps', .5], [.5, 'thud', .3]]);
// 39 «Herrn Krämer selbst»: Krämer congelado, sudando, mira al frente; el Wächter pasa a su lado
shot(50.78, 'S', null, L => { stadtS(L); const c = pose(kraemer, 6.5, 0, 197, -.3, L, { aLx: .5, aRx: .5, aLe: 1.1, aRe: 1.1, headX: Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'grimace' }); sweat(c, L.T); wach(L, 1, 200 + L.lt * 3, 0, { sp: 0, v: 1 });
  onFace(c, 5, .3, -.5, 40, L.k, 4.2); }, [[0, 'heartbeat', .5], [.6, 'gulp', .5]]);
// 40 «hat es nicht einmal angesehen.»: desde arriba: el Wächter se aleja sin girar la cabeza; Krámer se desploma sentado
shot(51.87, 'F', null, L => { stadtS(L); const c = pose(kraemer, 6.5, 0, 197, -.3, L, [[0, { aLx: .5, aRx: .5 }], [.3, { crouch: .9, lean: .3, aLx: .8, aRx: .8, headX: .3 }]], 'tired', { mouth: 'o' }); const p = wach(L, 1, 205, 0, { sp: 3 }).root.position;
  cm([-14, 22, 180, 3, 2, 202, 50], [-12, 20, 182, 3, 2, 204, 48], L.k); pop2('big', 'NICHT EINMAL ANGESEHEN', W / 2, H * .16, L, .3, .55); }, [[.3, 'sigh', .5]]);
// 41 «Woher es kommt, weiß keiner.»: el Wächter se pierde en la niebla al fondo de la calle; «?»
shot(53.21, 'R', 'slow', L => { stadtS(L, { fog: .004 }); const p = wach(L, 0, 380, 0, { sp: 3 }).root.position; cm([0, 6, 330, 0, 8, 420, 46], [0, 6, 338, 0, 8, 420, 44], L.k); if (L.lt > .3) badge('q', '?', W / 2, H * .3, (L.lt - .3) / .3); }, [[.2, 'wind', .5]]);
// 42 «Wir wissen nur eins:»: Jonas y yo de día, asomados tras una esquina, miramos hacia la plaza
shot(54.61, 'S', null, L => { stadtS(L, { t: 'dawn' }); const j = pose(jonas, -6, 0, 78, -PI * .9, L, { lean: .2, headX: .1, aLx: .5, aLe: 1 }, 'worried'); const c = pose(ich, -2.5, 0, 77, -PI * .92, L, { lean: .15, aRx: 1.4, aRe: .2 }, 'serious');
  cm([-4, 6, 66, -4, 3.8, 79, 44], [-4, 5.6, 67.5, -4, 3.8, 79, 42], L.k); }, [[.1, 'whisper', .5]]);
// 43 «Den alten Brunnen»: grúa sobre la plaza hasta el viejo pozo con su tejadillo
shot(56.02, 'Z', null, L => { stadtS(L, { t: 'dawn' }); gentio(L, -30, 30, -30, 40, 10, 21, { mode: 'walk' }); cm([20, 40, 60, 0, 3, 0, 50], [14, 22, 34, 0, 4, 0, 46], L.k); pop3('tag', 'DER ALTE BRUNNEN', V(0, 14, 0), L, .3, .8); }, [[0, 'whoosh_down', .5], [.2, 'birds', .4]]);
// 44 «auf dem Marktplatz»: el Marktplatz entero: Rathaus, Kirchturm, el pozo en el centro con su cadena
shot(56.92, 'W', null, L => { stadtS(L, { t: 'dawn' }); gentio(L, -40, 40, -40, 30, 12, 23, { mode: 'walk' }); cm([-30, 14, 74, 0, 10, -40, 50], [-24, 14, 70, 0, 10, -40, 48], L.k); pop2('big', 'MARKTPLATZ', W / 2, H * .16, L, .15, .7); }, [[0, 'city_amb', .4]]);
// 45 «darf niemand anfassen.»: un niño alarga la mano hacia la cadena… su madre tira de él; cartel BETRETEN VERBOTEN
shot(57.54, 'C', null, L => { stadtS(L, { t: 'dawn' }); const k = easeInOut(clamp(L.k * 1.6)); const kid = pose(EX[9], 0, 0, 11.2 + k * 1.6, PI, L, { aRx: lerp(1.6, .4, k), aRe: .2 }, 'shock', { mouth: 'o' }); kid.root.scale.setScalar(.6);
  const m = pose(EX[10], 3.8, 0, 13.6, PI + .5, L, { aLx: 1.4, aLz: -.3, aLe: .4, lean: -.1 }, 'angry', { mouth: 'shout' }); cm([5, 4, 25, 0, 3, 9.6, 44], [4.2, 3.8, 23, 0, 3, 9.6, 42], L.k); pop2('red', 'NIEMALS ANFASSEN!', W / 2, H * .16, L, .3, .6); }, [[.2, 'chain_rattle', .6], [.5, 'shout_m', .4]]);
// ---------- C: el pozo brilla, las grietas, el pueblo me culpa (59 – 108 s) ----------
// 46 «Doch gestern um sieben Uhr früh»: amanecer en la plaza: el reloj marca las 7; el panadero sube la persiana; 07:00
shot(59.00, 'F', null, L => { stadtS(L, { t: 'dawn' }); GW.RH.drawClock(7, 0); const b = SH_baecker(); const c = pose(EX[11], b.x - 6, 0, b.z + 3, -PI / 2 - .3, L, { aRx: 2.6 - L.k * .6, aLx: 2.6 - L.k * .6, aRe: .3, aLe: .3, headX: -.2 }, 'tired', { eyes: 'half', mouth: 'yawn' });
  const cp = GW.RH.clockPos; cm([30, 10, 40, cp.x, cp.y - 6, cp.z, 48], [26, 10, 34, cp.x, cp.y - 5, cp.z, 46], L.k); pop2('big', '07:00', W / 2, H * .16, L, .1, .85); }, [[0, 'rooster', .5], [.3, 'bells7', .6], [.6, 'yawn_big', .4]]);
// 47 «fing genau dieser Brunnen»: la gente pasa junto al pozo… y del agua sale un resplandor rojo
shot(60.52, 'Z', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(clamp(L.k * 1.5), L); crowdAt(L, 0, 0, 7, 9, 15, 31, { mode: 'walk' }); cm([10, 9, 22, 0, 2.6, 0, 46], [8, 8, 18, 0, 2.6, 0, 44], L.k); }, [[0, 'hum_low', .5], [.6, 'power_on', .5]]);
// 48 «an zu glühen.»: dentro del pozo, el agua hierve en rojo; la gente se gira asustada (zoom lento)
shot(61.54, 'R', 'slow', L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crowdAt(L, 0, 0, 7, 9, 13, 33, { mode: 'shock', face: V(0, 2, 0) }); cm([0, 13, 9, 0, 0, 0, 52], [0, 10.5, 6.5, 0, 0, 0, 50], L.k); }, [[.1, 'steam', .5], [.4, 'gasp', .5]]);
// 49 «Rote Risse krochen»: a ras de suelo: las grietas salen del pie del pozo y avanzan hacia cámara
shot(62.99, 'C', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 4, 16); cm([7, 1.8, 26, 0, 1, 6, 44], [6, 1.6, 24, 0, .8, 8, 42], L.k); }, [[0, 'glass_crack', .7], [.4, 'rubble', .4]]);
// 50 «aus ihm heraus,»: plano alto: las grietas rojas se abren en estrella desde el pozo
shot(63.99, 'F', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 14, 28); crowdAt(L, 0, 0, 8, 16, 22, 35, { mode: 'shock', face: V(0, 2, 0) }); cm([0, 48, 14, 0, 0, 0, 50], [0, 44, 12, 0, 0, 0, 48], L.k); }, [[0, 'glass_crack', .6], [.5, 'crowd_run', .4]]);
// 51 «über das Pflaster»: las grietas corren bajo los pies de la gente, que salta
shot(64.87, 'W', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 26, 40); for (let i = 0; i < 4; i++) { const c = put(EX[12 + i], -9 + i * 6, Math.abs(Math.sin(L.T * 7 + i)) * 1.6, 32 + (i % 2) * 3, PI + (i - 1.5) * .2); actuar(c, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lLk: .8, lRk: .8, lLx: .5, lRx: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); }
  cm([0, 3, 50, 0, 2, 30, 46], [0, 2.8, 47, 0, 2, 30, 44], L.k); }, [[0, 'run_cobble', .5], [.4, 'scream_girl', .4]]);
// 52 «und die Hauswände hinauf.»: la grieta trepa por la fachada de una casa (la cámara sube con ella)
shot(65.67, 'S', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); grietas(72, 10, 6 + L.k * 30); cm([40, 4, 14, 75, 6, 10, 46], [40, 18, 14, 75, 22, 10, 46], L.k); }, [[0, 'glass_crack', .6], [.4, 'wood_creak', .5]]);
// 53 «Und jedes Haus, das sie berührten,»: la grieta llega a una casa pastel… y la tiñe de rojo (desde la calle)
shot(67.16, 'G', null, L => { stadtS(L, { t: 'dawn' }); grietas(0, 80 + L.k * 30, 12 + L.k * 22, clamp(L.k * 1.5)); cm([8, 5, 128, -17, 8, 98, 48], [7, 5, 124, -17, 8, 98, 46], L.k); }, [[0, 'house_pop', .5], [.5, 'glass_crack', .5]]);
// 54 «färbte sich rot.»: dron: fila de casas que se vuelven rojas una tras otra hacia el horizonte
shot(68.86, 'F', null, L => { stadtS(L, { t: 'dawn' }); grietas(0, 0, 60 + L.k * 120); cm([40, 60, 210, 0, 0, 80, 50], [36, 58, 200, 0, 0, 70, 48], L.k); pop2('red', 'ROT', W / 2, H * .17, L, .3, 1); }, [[0, 'house_pop', .5], [.4, 'house_pop', .4], [.8, 'house_pop', .4]]);
// 55 «Um eins»: el reloj del Rathaus marca la una
shot(69.78, 'I', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 200); GW.RH.drawClock(1, 0); const cp = GW.RH.clockPos; cm([cp.x - 3, cp.y - 3, cp.z + 14, cp.x, cp.y, cp.z, 36], [cp.x - 2.4, cp.y - 2.6, cp.z + 11, cp.x, cp.y, cp.z, 34], L.k); pop2('big', '13:00', W / 2, H * .16, L, .1, .85); }, [[.05, 'bell_far', .6]]);
// 56 «war schon die halbe Stadt rot,»: vista aérea de día: medio pueblo rojo (la plaza y la mitad de la Hauptstraße), el resto pastel; HALBE STADT
shot(70.48, 'W', 'slow', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); cm([-120, 150, 300, 0, 0, 160, 54], [-108, 140, 284, 0, 0, 160, 52], L.k); pop2('red', 'HALBE STADT', W / 2, H * .16, L, .3, .8); }, [[0, 'wind', .5]]);
// 57 «und die Leute rannten»: las puertas se abren y la gente sale corriendo a la calle roja
shot(71.48, 'S', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); for (let i = 0; i < 7; i++) run(EX[14 + i], L, (i % 2 ? 6 : -6) + Math.sin(i) * 2, 110 + i * 6, PI - (i % 2 ? .3 : -.3), 7, i, { expr: 'shock' }); cm([0, 5, 86, 0, 3, 120, 48], [0, 5, 90, 0, 3, 124, 46], L.k); }, [[0, 'crowd_run', .7], [.2, 'door_open', .5]]);
// 58 «schreiend auf die Straße.»: primer plano: una señora grita con las manos en la cara
shot(72.44, 'C', 'punch', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = run(EX[21], L, -2, 104, PI, 3, 1, { pose: { aLx: 2.4, aRx: 2.4, aLe: 2.4, aRe: 2.4 }, expr: 'shock', mouth: 'shout' }); run(EX[22], L, 5, 110, PI - .2, 5, 2); onFace(c, 5, .5, .6, 40, L.k, 4.2); }, [[0, 'scream_girl', .7], [.3, 'crowd_run', .5]]);
// 59 «Denn wird die ganze Stadt rot,»: imagen: todo Grauwald rojo de noche desde lo alto del Kirchturm
shot(73.75, 'R', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); cm([60, 92, -96, 0, 0, 160, 54], [56, 88, -90, 0, 0, 170, 52], L.k); pop2('red', 'GANZE STADT', W / 2, H * .16, L, .2, .8); }, [[0, 'braam_short', .6], [.2, 'hum_low', .5]]);
// 60 «dann sieht das Monster»: el Wächter levanta la cabeza en la calle roja: sus ojos se encienden
shot(75.39, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); wach(L, 0, 200, PI, { headX: lerp(.5, -.15, easeOut(L.k)), eyes: 1 + L.k, aL: [.3, .4, .5], aR: [.3, .4, .5] }); const h = wHead(); cm([h.x - 3, h.y - 8, h.z - 14, h.x, h.y - 1, h.z, 44], [h.x - 2.4, h.y - 7, h.z - 12, h.x, h.y - 1, h.z, 42], L.k); }, [[.1, 'growl', .6], [.5, 'creepy_ting', .5]]);
// 61 «jeden von uns.»: el Wächter se cierne sobre un grupo de vecinos que miran hacia arriba, aterrados (zoom lento)
shot(76.02, 'Z', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); wach(L, 0, 184, 0, { lean: .45, headX: .7, aL: [1.2, .5, .6, .8], aR: [1.2, .5, .6, .8] }); crowdAt(L, 0, 196, 9, 3, 8, 41, { mode: 'shock', face: V(0, 16, 184), gap: .6 });
  cm([0, 3, 218, 0, 9, 190, 52], [0, 3, 212, 0, 9, 190, 50], L.k); pop2('big', 'JEDEN', W / 2, H * .16, L, .3, .85); }, [[.1, 'heartbeat', .6]]);
// 62 «Der Bürgermeister rechnete nach:»: el alcalde en la escalinata del Rathaus con una calculadora, sudando; la gente debajo
shot(77.28, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(meister, 0, 2, -81, 0, L, { aLx: 1.2, aLe: 1.6, aRx: 1.1, aRe: 1.5 + Math.sin(L.T * 14) * .15, headX: .35 }, 'worried', { mouth: 'flat' }); sweat(c, L.T); attach(PHONE, c.aL.hand, [0, -.6, .3], [-.8, 0, 0], .75);
  crowdAt(L, 0, -81, 8, 7, 12, 43, { mode: 'look', expr: 'worried', face: V(0, 4, -81), gap: 1.6 }); onBody(c, 12, .15, .1, 42, L.k, 10, .1, 3.6); pop3('tag', 'BÜRGERMEISTER', hp(c).add(V(0, 2.6, 0)), L, .2, .7); }, [[.1, 'button', .5], [.4, 'button', .5], [.7, 'button', .5]]);
// 63 «Um Mitternacht würden»: la pantalla de la calculadora: «00:00» y una cuenta atrás
shot(78.82, 'I', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(meister, 0, 2, -81, 0, L, { aLx: 1.4, aLe: 1.8, headX: .4 }, 'shock', { mouth: 'o' }); attach(PHONE, c.aL.hand, [0, -.6, .3], [-.8, 0, 0], .75); PHONE.userData.scr.material.emissiveIntensity = 1.4;
  const p = wpos(PHONE); cm([p.x + .4, p.y + 2.2, p.z + 3.2, p.x, p.y, p.z, 40], [p.x + .3, p.y + 1.8, p.z + 2.6, p.x, p.y, p.z, 38], L.k); pop2('big', 'BIS 00:00', W / 2, H * .2, L, .1, .9); }, [[.1, 'tick_down', .6]]);
// 64 «die Risse das letzte Haus erreichen.»: dron: las grietas avanzan por la Hauptstraße hacia la última casa del Stadtrand
shot(79.68, 'S', null, L => { stadtS(L); grietas(0, 0, 300 + L.k * 60, 1, 2.6); cm([30, 50, 300, 0, 0, 460, 50], [26, 46, 330, 0, 0, 464, 48], L.k); pop3('tag', 'LETZTES HAUS', V(-17.5, 26, 455), L, .3, .8); }, [[0, 'glass_crack', .5], [.5, 'tick', .5]]);
// 65 «Dann drehten sich alle Köpfe»: la multitud en la plaza gira la cabeza a la vez hacia cámara (hacia mí)
shot(81.26, 'C', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const k = easeOut(clamp(L.k * 2)); crowdBox(L, -12, 12, 8, 22, 12, 45, { mode: 'look', expr: k > .5 ? 'angry' : 'neutral', ry: i => lerp(PI, 0, k) + (i % 2 ? .1 : -.1) });
  cm([0, 5.4, 40, 0, 3.8, 14, 46], [0, 5.2, 37, 0, 3.8, 14, 44], L.k); }, [[.1, 'whoosh_soft', .5], [.3, 'freeze', .4]]);
// 66 «zu mir.»: yo en el centro, la capucha puesta, los mechones rojos asoman; todos me miran (zoom lento)
shot(82.49, 'Z', 'slow', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(ich, 0, 0, 30, PI, L, { aLx: .3, aRx: .3, aLe: .6, aRe: .6, headX: .05 }, 'worried', { mouth: 'frown' }); hoodOn(true); onFace(c, 5.4, .3, 0, 40, L.k, 3.6); }, [[.1, 'heartbeat', .6]]);
// 67 «Einer brüllte:»: un vecino con chaqueta amarilla da un paso al frente y me señala
shot(83.52, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(EX[4], -2, 0, 20, PI * .05, L, [[0, { aRx: .3 }], [.2, { aRx: 1.6, aRz: .1, aRe: .1, lean: .15, lLx: .4 }]], 'angry', { mouth: 'shout' }); crowdBox(L, -10, 10, 12, 18, 8, 47, { mode: 'look', expr: 'angry', ry: () => 0, from: 3 });
  onFace(c, 7, .6, -1, 42, L.k, 6); }, [[.2, 'shout_m', .6]]);
// 68 «Das ist seine Schuld!»: golpe: el dedo y la cara gritando, saliva
shot(84.37, 'C', 'punch', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(EX[4], -2, 0, 21, PI * .05, L, { aRx: 1.65, aRz: .05, aRe: 0, lean: .2, headX: -.1 }, 'angry', { mouth: Math.sin(L.T * 18) > 0 ? 'shout' : 'teeth' }); onFace(c, 3.6, .3, .3, 38, L.k, 3); pop2('red', 'SEINE SCHULD!', W / 2, H * .16, L, .15, .85); }, [[0, 'shout_m', .7]]);
// 69 «Er ist der Einzige,»: corro: todos me señalan; yo en el centro encogido
shot(85.60, 'R', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(ich, 0, 0, 30, 0, L, { aLx: .7, aRx: .7, aLe: 1.7, aRe: 1.7, crouch: .2, headX: .25 }, 'sad', { mouth: 'frown' }); hoodOn(true);
  crowdAt(L, 0, 30, 12, 6, 9, 49, { mode: 'point', expr: 'angry', face: V(0, 3, 30), full: true }); cm([0, 22 - L.k * 2, 40, 0, 2, 30, 48], [6, 20, 38, 0, 2, 30, 46], L.k); }, [[.1, 'crowd_run', .3], [.3, 'shout_m', .4]]);
// 70 «zu dem es jemals gekommen ist!»: recuerdo: el Wächter, cada noche, se paraba delante de MI ventana (no de otras)
shot(86.56, 'G', null, L => { stadtS(L); recuerdo(.6); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .35, headX: .5 }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16); cm([8, 10, MYZ + 30, -12, 7, MYZ, 50], [7, 9.4, MYZ + 26, -12, 7, MYZ, 48], L.k); pop2('tag', 'NUR BEI MIR', W / 2, H * .16, L, .3, .8); }, [[0, 'glitch', .5], [.3, 'creepy_ting', .4]]);
// 71 «Also schleppten sie mich»: dos hombres me arrastran de los brazos por la plaza; mis pies se arrastran
shot(88.24, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const x = -20 - L.lt * 5; const c = put(ich, x, .2, 16, -PI / 2); c.root.rotation.z = .2; actuar(c, 0, [[0, { aLx: .4, aLz: 1.3, aRx: .4, aRz: 1.3, lLx: -.5, lRx: -.3, lean: -.3, headX: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'shout' }); hoodOn(false); hair(.2);
  walk(EX[23], L, -20, 18.6, -PI / 2, 5, 0, { pose: { aRx: .6, aRz: -.4 }, expr: 'angry' }); walk(EX[24], L, -20, 13.4, -PI / 2, 5, 1, { pose: { aLx: .6, aLz: -.4 }, expr: 'angry' });
  cm([x - 18, 5, 26, x - 2, 3.4, 16, 48], [x - 16, 5, 24, x - 3, 3.4, 16, 46], L.k, x_ => x_); }, [[0, 'tug', .5], [.3, 'run_cobble', .4], [.6, 'shout_m', .3]]);
// 72 «zum Friseur.»: la fachada del Salon Schnittgut: me meten dentro; la campanilla de la puerta
shot(89.16, 'F', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const f = GW.SHOPS.friseur.position; const x = f.x + 8 - L.k * 4; const c = put(ich, x, .2, f.z + 3, -PI / 2); actuar(c, 0, [[0, { aLx: .4, aLz: 1.2, aRx: .4, aRz: 1.2, lean: -.2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); hair(.2);
  cm([f.x + 26, 7, f.z + 10, f.x, 6, f.z, 46], [f.x + 24, 7, f.z + 8, f.x, 6, f.z, 44], L.k); pop2('tag', 'FRISEUR', W / 2, H * .16, L, .2, .8); }, [[.3, 'door_bell', .6]]);
// 73 «Der nahm seine teuerste Farbe,»: el peluquero saca el bote negro de lujo de la estantería; la lista de precios
shot(90.08, 'S', null, L => { salonS(L); const c = pose(friseur, FX - 6, 0, -8, PI * .9, L, [[0, { aRx: 2.4, aRe: .4 }], [.5, { aRx: 1.1, aRe: 1.3, headY: .3 }]], 'smug', { mouth: 'smirk' }); attach(BRUSH, c.aR.hand, [0, -.6, .3], [-1.2, 0, 0], 1.3);
  sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(ich, L.T, { expr: 'worried', mouth: 'frown' }); cm([FX - 4, 7.5, 5, FX - 6, 5.5, -8, 46], [FX - 4.2, 7.3, 4, FX - 6, 5.5, -8, 44], L.k); pop2('gold', 'DIE TEUERSTE', W / 2, H * .16, L, .3, .7); }, [[.1, 'glass_rattle', .5], [.5, 'pour', .5]]);
// 74 «120 Euro»: la lista de precios: «Schwarz 120 €»; caja registradora + lluvia de billetes
shot(91.83, 'I', 'punch', L => { salonS(L); cm([FX - 1, 8.6, -3, FX - 15.7, 8.4, -3, 34], [FX - 2.4, 8.6, -3, FX - 15.7, 8.4, -3, 32], L.k); pop2('gold', '120 €', W / 2, H * .22, L, .05, 1.2); geld(L, .1); }, [[0, 'cash_reg', .8], [.1, 'money_rain', .6]]);
// 75 «für Schwarz.»: me pinta el pelo de negro con la brocha: el rojo desaparece
shot(93.09, 'R', null, L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(c, L.T, { expr: 'worried', mouth: 'frown' }); ich.paintHair(0x101014, easeInOut(clamp(L.k * 1.3)));
  const f = pose(friseur, FX + 1.6, 0, -.6, PI + .6, L, { aRx: 2.2 + Math.sin(L.T * 12) * .2, aRe: 1.2, aRz: -.3, aLx: .8, aLe: 1.2 }, 'smug', { mouth: 'smile' }); attach(BRUSH, f.aR.hand, [0, -.6, .3], [-1.2, 0, 0], 1.2);
  cm([FX + 1.5, 8.6, -10, FX, 6.6, -3.2, 40], [FX + 1.2, 8.4, -9.2, FX, 6.6, -3.2, 38], L.k); }, [[.1, 'brush', .6], [.6, 'brush', .5]]);
// 76 «Aber nach zwei Minuten»: un reloj de arena / temporizador «2:00»; los dos nos miramos en el espejo
shot(94.05, 'B', null, L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(c, L.T, { expr: 'smile', mouth: 'smile' }); ich.paintHair(0x101014, 1); pose(friseur, FX + 2.4, 0, -1, PI + .3, L, { aRx: .9, aRe: 1.6, aLx: .9, aLe: 1.6 }, 'smug', { mouth: 'smile' });
  cm([FX - 2.5, 7.6, -9.6, FX + .5, 6.2, -2, 44], [FX - 2.2, 7.4, -9.2, FX + .5, 6.2, -2, 42], L.k); pop2('big', '2 MINUTEN', W / 2, H * .16, L, .1, .8); }, [[.1, 'clock_tick', .6]]);
// 77 «lief sie mir einfach übers Gesicht.»: el tinte negro chorrea por mi cara; el rojo vuelve a brillar; el peluquero suelta la brocha
shot(94.92, 'C', 'punch', L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .4, aRx: .4, headX: -.1 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); ich.paintHair(0x101014, 1 - easeOut(clamp(L.k * 1.4))); hair(L.k * .4);
  DRIP.visible = true; const h = hp(c); DRIP.userData.D.forEach((d, i) => { const t = (L.T * 1.1 + i * .09) % 1; d.position.set(h.x + Math.sin(i * 2.3) * .55, h.y + 1.4 - t * 2.4, h.z - .64 - Math.cos(i) * .05); d.scale.set(.35, .6, .35); });
  pose(friseur, FX + 2.4, 0, -1, PI + .3, L, { aRx: .8, aLx: .8, aLe: 1.9, aRe: 1.9, lean: -.1 }, 'shock', { mouth: 'o' }); onFace(c, 3.6, .2, .4, 40, L.k, 3); }, [[0, 'drip', .6], [.3, 'drip', .5], [.6, 'gasp', .5]]);
// 78 «Deshalb sperrten sie mich»: me empujan dentro del despacho del Rathaus; la puerta se cierra de golpe
shot(96.66, 'S', null, L => { amtS(L, { h: .5, fill: 20 }); const o = 1 - easeIn(clamp(L.k * 1.6)); AM.DOOR.rotation.y = o * 1.4; const c = put(ich, AX + 6 - L.k * 3, 0, 2, -PI / 2 - .4); actuar(c, 0, [[0, { lean: .35, aLx: 1.2, aRx: 1.2, lLx: .5, lRx: -.3 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); hair(.2);
  cm([AX - 10, 9, 14, AX + 5, 4, 1, 48], [AX - 9, 8.6, 12.6, AX + 5, 4, 1, 46], L.k); }, [[.6, 'slam', .7], [.8, 'keys', .5]]);
// 79 «bis Mitternacht ins Rathaus.»: fuera: el Rathaus con el reloj en las 11 de la noche, la plaza roja vacía
shot(97.60, 'Z', null, L => { stadtS(L); grietas(0, 0, 330, 1, 2.6); GW.RH.drawClock(23, 5 + L.k * 3); cm([-24, 8, 30, 0, 14, -86, 50], [-20, 8, 24, 0, 15, -86, 48], L.k); pop2('big', 'BIS 00:00', W / 2, H * .16, L, .3, .8); }, [[.1, 'wind', .5], [.5, 'owl', .4]]);
// 80 «Dort hörte ich in der Nacht»: solo en el despacho, sentado contra la pared; levanto la cabeza
shot(99.09, 'F', null, L => { amtS(L); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.8, aRe: 1.8, headX: lerp(.4, -.1, easeOut(L.k)) }); cara(c, L.T, { expr: 'worried', mouth: 'flat' }); onFace(c, 5.6, .6, -1, 42, L.k, 4.6); }, [[.2, 'clock_tick', .4], [.7, 'creak', .5]]);
// 81 «etwas unter dem Boden.»: los tablones del suelo crujen; anillos de sonido salen del suelo
shot(100.24, 'R', null, L => { amtS(L); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: .6, aRx: .6, headX: .45, headY: .3 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); rings(V(AX, .4, 0), L.T, 3, .9); cm([AX + 4, 5, 9, AX - 2, 1, -2, 46], [AX + 3, 4.6, 8, AX - 2, 1, -2, 44], L.k); }, [[0, 'wood_creak', .6], [.5, 'growl', .4]]);
// 82 «Die roten Risse hatten das Rathaus erreicht,»: las grietas rojas entran por debajo de la puerta y trepan por las paredes
shot(101.48, 'W', null, L => { amtS(L); crecer(L, AX + 12, 6, 8, 26); cm([AX - 4, 6, 12, AX + 8, 2, 2, 48], [AX - 3, 5.6, 10, AX + 8, 2, 2, 46], L.k); }, [[0, 'glass_crack', .7], [.5, 'rubble', .4]]);
// 83 «erreicht,»: dron dentro: el suelo del despacho entero cubierto de venas rojas que laten
shot(102.44, 'G', null, L => { amtS(L, { lamp: 14 }); grietas(AX + 10, 6, 24 + L.k * 10, .55, 2.4); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.8, aRe: 1.8 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cm([AX + 2, 15, 6, AX - 6, 0, -4, 54], [AX + 1.6, 14.4, 5, AX - 6, 0, -4, 52], L.k); }, [[0, 'hum_low', .5]]);
// 84 «und in ihnen bewegte sich etwas.»: a ras de suelo: dentro de las grietas, una sombra se desliza (la luz se mueve)
shot(103.42, 'Z', 'slow', L => { amtS(L, { lamp: 10 }); grietas(AX + 10, 6, 40, .55, 1.8 + 1.4 * Math.max(0, Math.sin(L.T * 3))); lp(2, AX - 4 + L.k * 8, -.5, 0, 60, 0xff2010, 8); cm([AX - 5, .8, 5, AX + 2, 0, -1, 40], [AX - 4, .7, 4, AX + 2, 0, -1, 38], L.k); }, [[.1, 'crawl', .6], [.6, 'growl', .4]]);
// 85 «Ich legte mein Ohr auf die Dielen.»: me tumbo de lado en el suelo y pego la oreja
shot(105.57, 'S', null, L => { amtS(L, { lamp: 12 }); grietas(AX + 10, 6, 40, .55, 2); const k = easeInOut(clamp(L.k * 1.5)); const c = put(ich, AX - 1, lerp(0, .75, k), -1, 0); c.root.rotation.z = lerp(0, PI / 2, k); c.blob.visible = false; actuar(c, 0, [[0, { aLx: .4 * k, aRx: 1.2 * k, aLe: .6, aRe: 1.4 * k, headZ: -.2 * k }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'worried', mouth: 'flat' });
  cm([AX - 1.5, 4.6, 9, AX - 3, 1.2, -1, 42], [AX - 2, 4.2, 8, AX - 3.2, 1, -1, 40], L.k); }, [[.1, 'cloth', .5], [.5, 'wood_creak', .4]]);
// 86 «Und es atmete.»: el suelo sube y baja con la respiración; las grietas laten; mis ojos se abren mucho (zoom lento + golpe)
shot(107.27, 'C', 'slow', L => { amtS(L, { lamp: 10 }); const br = .5 + .5 * Math.sin(L.T * 3.2); grietas(AX + 10, 6, 40, .55, 1.4 + br * 2.6); AM.g.children[0].position.y = -.2 + br * .25; POST.push(() => AM.g.children[0].position.y = -.2);
  const c = put(ich, AX - 1, .75 + br * .25, -1, 0); c.root.rotation.z = PI / 2; c.blob.visible = false; actuar(c, 0, [[0, { aLx: .4, aRx: 1.2, aLe: .6, aRe: 1.4, headZ: -.2 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  const h = hp(c); cm([h.x + 1, h.y + 2.4, h.z + 7.4, h.x, h.y + .2, h.z, 38], [h.x + .8, h.y + 2, h.z + 6.2, h.x, h.y + .2, h.z, 36], L.k); pop2('red', 'ES ATMETE', W / 2, H * .16, L, .3, .8); }, [[0, 'breath', .8], [.5, 'breath', .7]]);
// ---------- D: Jonas, el pozo, la Bestie y la verdad (108 – 155 s) ----------
const BS = 2.6;   // escala de la Bestie en la plaza
// pedaleo: Jonas encima de la bici (bici en x, z, rumbo ry)
function radfahren(L, x, z, ry, sp = 14, o = {}) { const d = sp * L.lt; const X = x + Math.sin(ry) * d, Z = z + Math.cos(ry) * d; show(BIKE, X, 0, Z, ry, 1.15); BIKE.rotation.z = o.lean ?? Math.sin(L.T * 2) * .05; BIKE.userData.W.forEach(w => w.rotation.x = -L.T * sp * .7); BIKE.userData.ped.rotation.x = -L.T * 9;
  const c = put(jonas, X - Math.sin(ry) * .6, 1.2, Z - Math.cos(ry) * .6, ry); c.blob.visible = false; const p = Math.sin(L.T * 9); actuar(c, 0, [[0, { lean: .55, aLx: 1.5, aRx: 1.5, aLe: .3, aRe: .3, lLx: 1.2 + p * .5, lRx: 1.2 - p * .5, lLk: 1.3 - p * .4, lRk: 1.3 + p * .4, hipY: 1.9, headX: -.4 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: o.expr || 'determined', mouth: o.mouth || 'grin' }); return c; }
// 87 «Zum Glück kam»: la Hauptstraße roja de noche: una luz de bici aparece al fondo y se acerca rapidísimo
shot(108.35, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); radfahren(L, 3, 200, PI, 16); lp(0, 3, 4, 200 - 16 * L.lt + 4, 30, 0xfff0c0, 20); cm([0, 4, 150, 3, 3, 190, 46], [0, 4, 152, 3, 3, 186, 44], L.k); }, [[0, 'wheels', .6], [.4, 'whoosh', .4]]);
// 88 «mein bester Freund Jonas»: travelling lateral junto a Jonas pedaleando de pie, con su gorro mostaza; JONAS
shot(109.22, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 180, PI, 14); const p = c.root.position; cm([p.x + 12, 5.5, p.z - 3, p.x, 3.6, p.z, 44], [p.x + 11, 5.3, p.z - 4, p.x, 3.6, p.z - 1, 42], L.k, x => x); pop3('tag', 'JONAS', hp(c).add(V(0, 2.6, 0)), L, .2, .8); }, [[0, 'wheels', .6], [.5, 'bell_far', .4]]);
// 89 «auf seinem Cube-Fahrrad,»: primer plano del cuadro verde lima de la bici con CUBE; las ruedas giran, chispas del pavimento
shot(110.33, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 160, PI, 3); const b = BIKE.position; cm([b.x + 7, 2.6, b.z + 1.5, b.x, 2.6, b.z, 40], [b.x + 6.4, 2.5, b.z + 1.2, b.x, 2.6, b.z, 38], L.k); pop2('green', 'CUBE', W / 2, H * .16, L, .2, .9); }, [[0, 'zip', .5], [.3, 'wheels', .6]]);
// 90 «dem schnellsten der ganzen Stadt.»: la bici pasa como un rayo junto a cámara; derrapa; estelas
shot(111.60, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 130, PI, 30, { lean: -.25 }); cm([-2, 2, 92, 3, 3, 112, 50], [-2, 2, 94, 3, 3, 106, 48], L.k); pop2('green', 'DAS SCHNELLSTE', W / 2, H * .16, L, .2, .7); FX2D.push(c_ => { c_.strokeStyle = 'rgba(255,255,255,.35)'; c_.lineWidth = 6; for (let i = 0; i < 8; i++) { const y = H * (.3 + i * .05); c_.beginPath(); c_.moveTo(W * .1, y); c_.lineTo(W * .45, y); c_.stroke(); } }); }, [[0, 'whoosh', .7], [.4, 'wheels', .5]]);
// 91 «Er schlug die Scheibe ein,»: desde dentro del despacho: la ventana con barrotes revienta en mil cristales; Jonas asoma con un adoquín
shot(113.32, 'G', 'punch', L => { amtS(L, { lamp: 14 }); grietas(AX + 10, 6, 40, 1, 2); const k = clamp(L.lt / .6); SHARDS.forEach((s, i) => { const r = RNG(i * 3 + 1); s.visible = true; s.position.set(AX - 6 + (r() - .5) * 5 + (r() - .5) * k * 4, 10 + (r() - .5) * 5 - k * k * 6, -13 + k * (3 + r() * 6)); s.rotation.set(k * 6 * r(), k * 5, k * 3); });
  const c = pose(jonas, AX - 6, 7.2, -16, 0, L, { aRx: 2.2, aRe: .6 }, 'determined', { mouth: 'grin' }); const ich_ = pose(ich, AX - 3, 0, -6, -PI * .85, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o' }); hair(.25);
  cm([AX + 2, 8, 6, AX - 6, 9, -13, 46], [AX + 1.4, 8, 4.6, AX - 6, 9, -13, 44], L.k); }, [[0, 'glass_break', .8], [.1, 'impact', .6]]);
// 92 «und wir rasten zum Brunnen.»: los dos corremos por la plaza roja hacia el pozo que brilla
shot(114.46, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); brunnenGlow(1, L); run(ich, L, -6, -50, PI * .9, 9, 0, { expr: 'determined', mouth: 'flat' }); run(jonas, L, -10, -52, PI * .9, 9, 2, { expr: 'shock' }); hair(.3); const p = ich.root.position;
  cm([p.x + 6, 3.4, p.z + 18, p.x - 2, 3, p.z - 2, 48], [p.x + 5, 3.2, p.z + 15, p.x - 2, 3, p.z - 4, 46], L.k); }, [[0, 'run_cobble', .7], [.5, 'run_cobble', .6]]);
// 93 «Ich leuchtete»: asomado al borde del pozo: enciendo la linterna del móvil
shot(116.03, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); brunnenGlow(.4, L); const c = pose(ich, 0, 0, 5.6, PI, L, { lean: .5, ...HANDP, aRx: 1.1, aLx: .8, aLe: .4, headX: .5 }, 'worried', { mouth: 'flat' }); handy(c, L.lt > .3 ? 1 : 0); pose(jonas, 3.2, 0, 6, PI + .6, L, { lean: .35, headX: .4, aLx: .6, aRx: .6 }, 'worried');
  cm([3, 5, -9, 0, 4.5, 5.6, 44], [2.6, 4.8, -8, 0, 4.5, 5.6, 42], L.k); }, [[.3, 'switch', .7]]);
// 94 «mit meinem Samsung hinunter.»: primer plano del móvil Samsung con la linterna como un foco; SAMSUNG
shot(116.97, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = pose(ich, 0, 0, 5.6, PI, L, { lean: .5, ...HANDP, aRx: 1.1, headX: .5 }, 'worried'); handy(c, 1); const p = wpos(HANDY); BEAM.visible = true; BEAM.position.copy(p).add(V(0, -5, -.3)); BEAM.scale.set(.5, 10, .5);
  cm([p.x + 2, p.y + 1.5, p.z - 4, p.x, p.y, p.z, 40], [p.x + 1.8, p.y + 1.3, p.z - 3.4, p.x, p.y, p.z, 38], L.k); pop2('cyan', 'SAMSUNG', W / 2, H * .16, L, .15, .85); }, [[.1, 'sparkle', .5]]);
// 95 «Die Taschenlampe ist so stark,»: el haz de luz blanca baja por el pozo como un láser; las piedras brillan
shot(118.03, 'F', null, L => { schachtS(L); lp(0, SX, -10 - L.k * 40, 0, 220, 0xfff4e0, 70); cm([SX + 1, 3, 0, SX, -40, 0, 56], [SX + .8, 0, 0, SX, -60, 0, 54], L.k); pop2('big', 'SO STARK', W / 2, H * .16, L, .3, .8); }, [[0, 'whoosh_down', .5], [.3, 'hum', .4]]);
// 96 «dass man bis auf den Grund sieht.»: el foco llega al agua del fondo: quieta, negra… (zoom lento)
shot(119.65, 'R', 'slow', L => { schachtS(L); lp(0, SX, -96, 0, 220, 0xfff4e0, 40); cm([SX + .5, -70, .5, SX, -110, 0, 46], [SX + .3, -84, .3, SX, -110, 0, 44], L.k); pop2('tag', 'BIS AUF DEN GRUND', W / 2, H * .16, L, .3, .7); }, [[.1, 'water_bloop', .5], [.5, 'drip', .4]]);
// 97 «Und dort unten öffneten sich»: en el fondo, dos rendijas rojas se abren poco a poco
shot(121.31, 'B', null, L => { schachtS(L); lp(0, SX, -96, 0, 120, 0xfff4e0, 40); const k = easeInOut(clamp(L.k * 1.2)); SC.eyes.forEach(e => e.scale.set(1.3, .5, .03 + k * .6)); SC.EL.intensity = 60 * k; cm([SX + .4, -88, .4, SX, -110, 0, 44], [SX + .3, -92, .3, SX, -110, 0, 42], L.k); }, [[.1, 'creepy_ting', .6], [.6, 'growl', .5]]);
// 98 «zwei riesige rote Augen.»: golpe: los dos ojos ENORMES abiertos, pupilas de rendija; la luz roja sube por el pozo
shot(122.77, 'C', 'slow', L => { schachtS(L); SC.eyes.forEach(e => e.scale.set(1.4, .5, .7)); SC.EL.intensity = 90; SC.EYES.scale.setScalar(1 + L.k * .3); cm([SX + .3, -97, .3, SX, -110, 0, 40], [SX + .2, -101, .2, SX, -110, 0, 36], L.k); pop2('red', 'ZWEI ROTE AUGEN', W / 2, H * .16, L, .2, .8); }, [[0, 'braam_short', .7], [.3, 'heartbeat', .6]]);
// 99 «Sofort fing der Boden»: arriba: Jonas y yo saltamos hacia atrás; el pozo escupe luz roja
shot(124.87, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.4, L); beben(L, 0, 8, 1); run(ich, L, 0, 7, 0, 4, 0, { expr: 'shock', mouth: 'shout' }); run(jonas, L, 3, 8, .2, 4, 2); cm([0, 4, 30, 0, 3, 8, 46], [0, 4, 27, 0, 3, 8, 44], L.k); }, [[0, 'rubble', .6], [.2, 'machine_shake', .5]]);
// 100 «an zu beben.»: plano general: toda la plaza tiembla, las farolas se balancean, cae polvo de las fachadas
shot(125.71, 'G', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.4, L); beben(L, 0, 0, 1.4, 14); SHAKE = 1; dust(V(0, 0, 0), L.t0, L.T, 18, 2); cm([30, 20, 60, 0, 6, 0, 52], [28, 18, 56, 0, 6, 0, 50], L.k); }, [[0, 'collapse', .6], [.4, 'rubble', .6]]);
// 101 «Eine gewaltige rote»: del pozo salen dos cuernos retorcidos gigantes, rompiendo el tejadillo
shot(126.82, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.5, L); beben(L, 0, 0, 1, 12); bestie(L, 0, lerp(-110, -80, easeOut(L.k)), 0, 0, { s: BS, headX: -.3 }); cm([0, 6, 70, 0, 18, 0, 50], [0, 6, 64, 0, 22, 0, 50], L.k); }, [[0, 'crash_wood', .7], [.3, 'growl', .7]]);
// 102 «Bestie»: contrapicado: la cabeza de la Bestie emerge, ojos amarillos-rojos, boca abierta (zoom lento)
shot(128.16, 'C', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -62 + L.k * 6, 0, 0, { s: BS, jaw: .5, headX: -.2 }); beben(L, 0, 0, .8, 10); cm([0, 4, 62, 0, 30, 0, 54], [0, 4, 58, 0, 34, 0, 52], L.k); pop2('red', 'BESTIE', W / 2, H * .16, L, .3, 1); }, [[0, 'wave_roar', .8]]);
// 103 «schob ihre Krallen aus dem Brunnen,»: una garra gigante se agarra al borde de la plaza y hunde los adoquines
shot(128.64, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const k = easeOut(clamp(L.k * 1.4)); bestie(L, 0, -60, 0, 0, { s: BS, aR: [lerp(1.2, 2.2, k), .8, lerp(1.4, .4, k), .6 + k * .6], aL: [1.6, .7, .8, .9], jaw: .4 }); beben(L, 20, 10, 1, 10);
  cm([-6, 8, 66, 22, 8, 8, 52], [-5, 8, 62, 22, 8, 8, 50], L.k); }, [[.3, 'rubble', .7], [.5, 'impact', .6]]);
// 104 «größer als der Kirchturm.»: plano general: la Bestie más alta que el Kirchturm; nosotros diminutos
shot(130.37, 'F', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -40 + L.k * 4, 0, 0, { s: BS * 1.15, aR: [2.4, .9, .5, .8], aL: [2.2, .9, .6, .8], jaw: .45, headX: -.1 }); run(ich, L, -4, 150, 0, 5, 0); run(jonas, L, 0, 152, 0, 5, 1);
  cm([0, 10, 232, 10, 55, -20, 52], [0, 10, 224, 10, 57, -20, 50], L.k); pop3('tag', 'KIRCHTURM', V(58, 100, -92), L, .4, .7); }, [[0, 'braam', .6], [.2, 'wave_roar', .6]]);
// 105 «Da wurde mir klar:»: mi cara iluminada en rojo desde abajo, los ojos se abren poco a poco (zoom lento)
shot(132.02, 'B', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, PI + .2, L, { headX: -.35, aLx: .3, aRx: .3 }, 'shock', { mouth: 'o' }); hair(.3); lp(0, -4, 1, 26, 40, 0xff3010, 14); onFace(c, 5, -.2, .3, 40, L.k, 3.6); }, [[.1, 'heartbeat', .6]]);
// 106 «Das waren nie Risse.»: primer plano de una grieta que late en el adoquín
shot(133.33, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2 + 1.2 * Math.max(0, Math.sin(L.T * 4))); cm([10, 2.6, 40, 8, 0, 34, 40], [10, 2.2, 39, 8, 0, 34, 38], L.k); pop2('big', 'KEINE RISSE', W / 2, H * .16, L, .2, .8); }, [[0, 'hum_low', .5]]);
// 107 «Das waren ihre Wurzeln.»: corte: bajo la plaza (rayos X): las raíces de la Bestie salen en todas direcciones
shot(134.71, 'G', null, L => { stadtS(L); grietas(0, 0, 1e5, .6, 1.4); bestie(L, 0, -40, 0, 0, { s: BS * 1.1, roots: true, jaw: .3 }); GW.plaza.visible = false; GW.street.visible = false; POST.push(() => { GW.plaza.visible = true; GW.street.visible = true; });
  cm([0, 40, 150, 0, -20, 0, 56], [0, 36, 140, 0, -20, 0, 54], L.k); pop2('red', 'WURZELN', W / 2, H * .16, L, .2, 1); }, [[0, 'glitch', .6], [.3, 'crawl', .5]]);
// 108 «Sie hatte sie durch die ganze Stadt»: vista aérea: las venas rojas convergen todas hacia el pozo
shot(136.03, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3.2); bestie(L, 0, -50, 0, 0, { s: BS, aR: [2.2, .9, .5, .8], aL: [2.2, .9, .6, .8] }); cm([0, 260, 220, 0, 0, 80, 54], [0, 240, 200, 0, 0, 60, 52], L.k); }, [[0, 'wind', .5], [.3, 'hum_low', .4]]);
// 109 «gezogen,»: las raíces tiran: los adoquines se levantan en líneas hacia el pozo
shot(137.08, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); beben(L, 0, 40, 1, 14); bestie(L, 0, -50, 0, 0, { s: BS, aR: [2.2, .9, .5, .8], aL: [2.2, .9, .6, .8] }); cm([0, 4, 110, 0, 4, 40, 46], [0, 4, 104, 0, 4, 40, 44], L.k); }, [[0, 'rubble', .6], [.4, 'metal_creak', .5]]);
// 110 «um sich daran nach oben zu ziehen.»: la Bestie tira con los dos brazos y sube un poco más, con esfuerzo
shot(138.36, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, lerp(-48, -40, easeOut(L.k)), 0, 0, { s: BS, aR: [lerp(2.6, 1.6, L.k), 1, .3, 1], aL: [lerp(2.6, 1.6, L.k), 1, .3, 1], jaw: .6, headX: .2 }); beben(L, 0, 0, 1, 12);
  cm([0, 10, 190, 0, 45, 0, 54], [0, 10, 182, 0, 47, 0, 52], L.k); }, [[0, 'wave_roar', .6], [.5, 'rubble', .5]]);
// 111 «Und plötzlich ergab alles»: yo bajo el resplandor rojo: miro hacia el Wächter lejano; los ojos se mueven, pensando
shot(139.99, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, -.3, L, { headY: Math.sin(L.T * 3) * .3, aRx: 1.1, aRe: 1.8, aRz: -.4 }, 'confused', { mouth: 'flat' }); hair(.3); onFace(c, 4.6, .3, -.6, 40, L.k, 4); }, [[.2, 'tick', .5]]);
// 112 «einen Sinn.»: golpe: mis ojos se iluminan; entiendo
shot(140.97, 'Z', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, -.3, L, { headX: -.1, aRx: .3 }, 'shock', { eyes: 'wide', mouth: 'o' }); hair(.4); onFace(c, 3.4, .2, 0, 38, L.k, 3); pop2('gold', 'SINN!', W / 2, H * .16, L, .1, .9); }, [[0, 'magic_hit', .6]]);
// 113 «Unser Monster sieht nur Rot,»: el Wächter en el Stadtrand, sus ojos rojos enfocan
shot(142.21, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 0, 470, PI, { headY: Math.sin(L.T * 2) * .1, eyes: 1.3 }); const h = wHead(); cm([h.x + 4, h.y - 3, h.z - 12, h.x, h.y - 1, h.z, 42], [h.x + 3, h.y - 2.6, h.z - 10, h.x, h.y - 1, h.z, 40], L.k); }, [[.1, 'creepy_ting', .5]]);
// 114 «weil Rot die Farbe von dem ist,»: los ojos rojos del Wächter y los de la Bestie, cara a cara (montaje: plano partido)
shot(143.99, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); bestie(L, 0, -40, 0, PI * .02, { s: BS, jaw: .3 }); wach(L, 0, 120, PI, { s: 1.5, eyes: 1.4, headX: -.2 }); cm([16, 14, 150, 0, 40, 0, 52], [14, 14, 146, 0, 42, 0, 50], L.k); }, [[0, 'braam_short', .5]]);
// 115 «was es jagt.»: el Wächter levanta la garra hacia la Bestie, como un cazador
shot(145.72, 'C', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); bestie(L, 0, -40, 0, 0, { s: BS, jaw: .4 }); wach(L, 0, 110, PI, { s: 1.5, aR: [1.6, .2, .2, .9], lean: .2, eyes: 1.5 }); const h = wHead(); cm([h.x + 6, h.y - 2, h.z + 14, h.x, h.y + 4, h.z - 40, 50], [h.x + 5, h.y - 2, h.z + 12, h.x, h.y + 6, h.z - 40, 48], L.k); pop2('red', 'ES JAGT', W / 2, H * .16, L, .2, .9); }, [[.1, 'growl', .5]]);
// 116 «Es war nie hinter uns her.»: recuerdo cálido: el Wächter pasa junto a una familia en la calle; ni los mira
shot(146.55, 'R', null, L => { stadtS(L); recuerdo(.7); wach(L, 0, 200, 0, { sp: 2.4 }); pose(EX[25], -6, 0, 216, PI / 2, L, { aLx: .4, aRx: .6 }, 'worried'); pose(EX[26], -6, 0, 219, PI / 2, L, { aRx: .8 }, 'worried'); const k = pose(EX[27], -4.6, 0, 217.4, PI / 2, L, {}, 'worried'); k.root.scale.setScalar(.6);
  cm([14, 6, 236, -3, 5, 214, 48], [13, 6, 233, -3, 5, 214, 46], L.k); }, [[0, 'steps', .5], [.4, 'lullaby', .3]]);
// 117 «Jede Nacht kontrollierte es,»: recuerdo: el Wächter, de noche, se inclina sobre el pozo y mira dentro
shot(148.09, 'F', null, L => { stadtS(L); recuerdo(.7); wach(L, 0, 10, PI, { lean: .55, headX: .7, aL: [.6, .4, .6], aR: [.6, .4, .6] }); cm([16, 10, 26, 0, 6, 0, 46], [14, 9.6, 22, 0, 6, 0, 44], L.k); }, [[.2, 'breath', .5]]);
// 118 «ob die Bestie noch schläft.»: abajo, en el fondo, la Bestie duerme: ojos cerrados, respira (zzz)
shot(149.71, 'S', null, L => { schachtS(L); recuerdo(.5); SC.eyes.forEach(e => e.scale.set(1.3, .5, .03)); SC.EL.intensity = 8; lp(0, SX, -100, 0, 40, 0x8090c0, 30); cm([SX + .4, -94, .4, SX, -110, 0, 44], [SX + .3, -96, .3, SX, -110, 0, 42], L.k); if (L.lt > .2) badge('tag', 'Z z z', W / 2, H * .3, (L.lt - .2) / .3); }, [[.1, 'snore', .5]]);
// 119 «Und vor meinem Fenster blieb es stehen,»: recuerdo: el Wächter se agacha ante mi ventana; dentro, yo con la olla en la cabeza
shot(151.12, 'W', null, L => { stadtS(L); recuerdo(.5); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .4, headX: .55 }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16); const c = pose(ich, -20.2, 0, MYZ + 3.4, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock'); topfAuf(c);
  cm([6, 7, MYZ + 24, -15, 7, MYZ + 3, 46], [5, 7, MYZ + 21, -15, 7, MYZ + 3, 44], L.k); }, [[.1, 'freeze', .4]]);
// 120 «um sicherzugehen,»: desde dentro de mi cuarto, por el cristal: los ojos rojos se acercan; yo de espaldas con la olla (zoom lento)
shot(152.96, 'B', 'slow', L => { stadtS(L); recuerdo(.4); wach(L, -9.4, MYZ + 2.4, -PI / 2, { y: -5.5, lean: .3, headX: .25, eyes: 1.4 }); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4); const c = pose(ich, -21, 0, MYZ + 3.8, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: Math.sin(L.T * 30) * .02 }, 'shock'); topfAuf(c);
  cm([-24.5, 5.6, MYZ + 4.2, -10, 7, MYZ + 2.6, 50], [-23.6, 5.8, MYZ + 3.8, -10, 7.2, MYZ + 2.6, 46], L.k); }, [[.2, 'heartbeat', .5]]);
// 121 «dass ich nicht die Bestie bin.»: el Wächter asiente despacio, se incorpora y se va; ICH ≠ BESTIE
shot(153.94, 'F', null, L => { stadtS(L); recuerdo(.4); wach(L, -8.5, MYZ + 2.4, -PI / 2 + L.k * .6, { lean: lerp(.4, 0, L.k), headX: .3 + Math.sin(L.T * 4) * .12 }); cm([4, 6, MYZ - 8, -12, 9, MYZ + 2, 48], [3, 6, MYZ - 6, -12, 9, MYZ + 2, 46], L.k); pop2('big', 'ICH ≠ BESTIE', W / 2, H * .16, L, .2, .75); }, [[.2, 'piano_note', .5]]);
// ---------- E: el cebo, la persecución y el final (155 – 222,2 s) ----------
// 122 «Aber jetzt war alles rot,»: vista enorme desde lo alto: Grauwald entero rojo, la Bestie en la plaza
shot(155.35, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -44, 0, 0, { s: BS, aR: [2, .9, .5, .8], aL: [2, .9, .6, .8], jaw: .3 }); cm([0, 70, 330, 0, 30, 0, 52], [0, 66, 320, 0, 30, 0, 50], L.k); pop2('red', 'ALLES ROT', W / 2, H * .16, L, .2, .9); }, [[0, 'wind', .5], [.3, 'hum_low', .4]]);
// 123 «und unser Monster»: el Wächter en el Stadtrand, junto al cartel de Grauwald
shot(156.83, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 2, 476, PI, { headY: Math.sin(L.T * 9) * .25, eyes: 1.2 }); cm([7, 4, 440, 2, 9, 476, 48], [6.5, 4, 444, 2, 9, 476, 46], L.k); }, [[.1, 'wind', .5]]);
// 124 «stand wie gelähmt am Stadtrand.»: primer plano: tiembla, la cabeza da tirones, los jirones quietos (gelähmt)
shot(157.78, 'G', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 2, 476, PI, { headY: Math.sin(L.T * 23) * .12, headX: Math.sin(L.T * 17) * .06, aL: [.1, .2, .3, .9], aR: [.1, .2, .3, .9], wind: -.1 }); const h = wHead(); cm([h.x - 3, h.y - 2, h.z - 9, h.x, h.y - .6, h.z, 40], [h.x - 2.4, h.y - 1.8, h.z - 7.6, h.x, h.y - .6, h.z, 38], L.k); pop2('big', 'GELÄHMT', W / 2, H * .16, L, .3, .85); }, [[.1, 'freeze', .5], [.4, 'glitch', .4]]);
// 125 «Es sah überall Rot»: el Wächter gira la cabeza a un lado y otro: todo rojo, todo brilla igual (BW + tinte rojo)
shot(159.66, 'R', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3.2); wach(L, 2, 470, PI, { headY: Math.sin(L.T * 5) * .9, eyes: 1.4 }); TINT = 'rgba(255,0,0,.18)'; const h = wHead(); cm([h.x + 2, h.y + 4, h.z + 8, h.x + Math.sin(L.T * 5) * 10, 4, h.z - 60, 60], [h.x + 2, h.y + 4, h.z + 7, h.x + Math.sin(L.T * 5) * 10, 4, h.z - 60, 58], L.k); }, [[0, 'whoosh', .5], [.5, 'whoosh', .4]]);
// 126 «und fand die echte Bestie nicht mehr.»: desde lejos: la Bestie en la plaza; el Wächter, pequeño en la otra punta, sin moverse
shot(160.82, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); bestie(L, 0, -44, 0, 0, { s: BS, jaw: .4, aR: [2, .9, .5, .8] }); wach(L, 2, 470, PI, { headY: Math.sin(L.T * 4) * .6 }); cm([0, 30, 560, 0, 20, 200, 46], [0, 30, 554, 0, 20, 200, 44], L.k); if (L.lt > .3) badge('q', '?', W / 2, H * .3, (L.lt - .3) / .3); }, [[.2, 'growl', .4]]);
// 127 «Es brauchte eine einzige rote Spur,»: yo en medio de la Hauptstraña, quieto, decidido; la capucha puesta (zoom lento)
shot(162.56, 'Z', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = pose(ich, 0, 0, 300, 0, L, { aLx: .1, aRx: .1, aLz: .2, aRz: .2 }, 'determined', { mouth: 'flat' }); hoodOn(true); cm([0, 4.6, 284, 0, 4, 304, 46], [0, 4.4, 290, 0, 4, 304, 42], L.k); }, [[.1, 'heartbeat', .5]]);
// 128 «rote Spur,»: recuerdo/imagen: un rastro rojo que brilla en el suelo hasta mis pies
shot(163.89, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, .7, 1.4); const c = pose(ich, 0, 0, 300, PI, L, { headX: .3 }, 'determined'); hoodOn(true); onBody(c, 9, 0, .35, 44, L.k, 8); pop2('red', 'ROTE SPUR', W / 2, H * .16, L, .2, .8); }, [[.1, 'sparkle', .5]]);
// 129 «der es folgen konnte.»: el Wächter en el borde, mirando a todos lados (desde detrás de él, la calle infinita roja)
shot(164.69, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 2, 476, PI, { headY: Math.sin(L.T * 4) * .5 }); cm([4, 18, 494, 0, 4, 400, 50], [4, 17, 492, 0, 4, 396, 48], L.k); }, [[.1, 'wind', .5]]);
// 130 «Mich.»: golpe: mi cara decidida, ojos entornados
shot(165.79, 'C', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = pose(ich, 0, 0, 300, PI, L, { headX: -.05 }, 'determined', { eyes: 'squint', mouth: 'flat' }); hoodOn(true); onFace(c, 3.4, .1, 0, 38, L.k, 3); pop2('red', 'MICH.', W / 2, H * .16, L, .05, 1.1); }, [[0, 'impact', .7], [.05, 'braam_short', .5]]);
// 131 «Ich riss mir die Kapuze vom Kopf»: me arranco la capucha: el pelo rojo estalla en luz (cámara lenta)
shot(166.35, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const k = clamp(L.k * 2); const c = pose(ich, 0, 0, 300, PI, L, { aRx: lerp(2.9, 1.4, k), aRe: lerp(1.6, .3, k), aRz: lerp(0, -.6, k), headX: -.15 }, 'determined', { mouth: 'flat' }); hoodOn(L.k < .35); if (L.k >= .35) hair(1.2 * (1 - (L.k - .35))); onFace(c, 4.4, .6, .8, 40, L.k, 3.8); if (L.k > .35) rings(hp(c).add(V(0, 1.4, 0)), L.T, 3, .5); }, [[.35, 'whoosh_up', .6], [.4, 'magic_hit', .6]]);
// 132 «und rannte die Hauptstraße hinunter,»: corro por la Hauptstraße hacia el Stadtrand; dejo un brillo rojo
shot(167.83, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = run(ich, L, 0, 330, 0, 10, 0, { expr: 'determined', mouth: 'flat' }); hair(.6); const p = c.root.position; cm([4, 6, p.z - 18, 0, 4, p.z + 20, 50], [4, 5.6, p.z - 16, 0, 4, p.z + 22, 48], L.k, x => x); }, [[0, 'run_cobble', .7], [.5, 'run_cobble', .6]]);
// 133 «direkt auf es zu.»: desde detrás del Wächter: yo corro hacia él, diminuto, con el pelo encendido
shot(169.61, 'R', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 0, 468, PI, { headY: .1 }); const c = run(ich, L, 0, 420, 0, 10, 1, { expr: 'determined' }); hair(.7); cm([4, 22, 492, 0, 3, 430, 46], [4, 21, 490, 0, 3, 434, 44], L.k); }, [[0, 'run_cobble', .6]]);
// 134 «Sein Kopf schnellte zu mir herum,»: la cabeza del Wächter gira de golpe hacia cámara; los ojos se clavan
shot(170.84, 'C', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 0, 468, PI, { headY: lerp(1.2, 0, easeOut(clamp(L.lt / .2))), eyes: 1.6, headX: .1 }); const h = wHead(); cm([h.x + 1, h.y - .6, h.z - 10, h.x, h.y - .6, h.z, 38], [h.x + .8, h.y - .6, h.z - 8.6, h.x, h.y - .6, h.z, 36], L.k); }, [[0, 'whoosh', .6], [.1, 'creepy_ting', .6]]);
// 135 «und es jagte mir hinterher.»: el Wächter echa a correr, los jirones vuelan hacia atrás
shot(172.28, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const p = wach(L, 0, 462, PI, { sp: 14, lean: .35, aL: [-.6, .4, .2, .9], aR: [-.6, .4, .2, .9], wind: .4 }).root.position; cm([-10, 4, p.z - 30, 0, 9, p.z, 50], [-9, 4, p.z - 32, 0, 9, p.z - 6, 48], L.k); }, [[0, 'steps', .7], [.3, 'cloth', .6]]);
// 136 «Ich machte kehrt»: derrapo, me doy la vuelta (chispas, polvo)
shot(173.83, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const k = easeInOut(clamp(L.k * 1.3)); const c = pose(ich, 0, 0, 440, lerp(0, PI, k), L, { lean: -.3 + k * .5, lLx: .6, lRx: -.4, aLx: 1, aRx: -.5, aLz: .6, aRz: .6, crouch: .3 }, 'shock', { mouth: 'o' }); hair(.6); dust(V(0, 0, 440), L.t0, L.T, 10, .6); onBody(c, 10, .9, .2, 44, L.k, 9); }, [[0, 'tug', .5], [.2, 'whoosh_soft', .4]]);
// 137 «und sprintete zurück zum Brunnen,»: sprint hacia cámara; detrás, el Wächter se acerca a zancadas
shot(174.69, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = run(ich, L, 0, 430, PI, 11, 0, { expr: 'shock', mouth: 'shout' }); hair(.6); const p = c.root.position; wach(L, 0, p.z + 26, PI, { sp: 2, lean: .35, aL: [1.1, .3, .4, .8], aR: [1.1, .3, .4, .8], v: 2, wind: .4 });
  cm([3, 5, p.z - 16, 0, 6, p.z + 10, 50], [3, 5, p.z - 14, 0, 6, p.z + 10, 48], L.k, x => x); }, [[0, 'run_cobble', .7], [.3, 'heartbeat', .5]]);
// 138 «das Monster dicht hinter mir.»: a ras de suelo: la garra pasa rozándome la cabeza
shot(176.25, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = run(ich, L, 0, 412, PI, 11, 1, { expr: 'shock', mouth: 'shout' }); hair(.6); const p = c.root.position; wach(L, 0, p.z + 13, PI, { lean: .5, aR: [1.9, .1, .2, 1], aL: [1.2, .3, .4, .8], v: 2, wind: .4 });
  cm([5, 2, p.z - 9, 0, 6, p.z + 5, 52], [5, 2, p.z - 8, 0, 6, p.z + 5, 50], L.k, x => x); }, [[0, 'whoosh', .6], [.3, 'growl', .5]]);
// 139 «Doch auf halbem Weg»: la calle: delante, un charco de barro marrón (la cámara baja hacia él)
shot(177.83, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = run(ich, L, -2, 392, PI, 11, 0, { expr: 'shock' }); hair(.6); cm([2, 4, 368, -2, .5, 381, 44], [2, 3.4, 370, -2, .5, 381, 42], L.k); pop3('tag', 'SCHLAMM', V(-2, 3, 380), L, .2, .7); }, [[0, 'run_cobble', .6]]);
// 140 «rutschte ich aus»: mi pie resbala, salgo volando hacia delante (cámara lenta)
shot(178.63, 'R', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const k = easeOut(clamp(L.k)); const c = put(ich, -2, 1.8 * Math.sin(k * PI) + .3, 386 - k * 4, PI); c.root.rotation.x = -k * 1.2; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6, lLx: -.6, lRx: .4, lLk: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'shout' }); hair(.6); c.blob.visible = false;
  cm([13, 5, 374, -2, 1.6, 384, 52], [12.4, 5, 375, -2, 1.6, 383, 50], L.k); }, [[0, 'whoosh', .5], [.2, 'gasp', .6]]);
// 141 «und landete mit dem Gesicht»: ¡plaf! de cara en el charco: salpicadura de barro
shot(179.45, 'C', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = put(ich, -2, .7, 380.5, PI); c.root.rotation.x = -PI / 2 + .1; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock' }); ich.paintHair(0x5a3a20, clamp(L.lt / .3));
  splash(V(-2, .5, 379), L.t0, L.T, MUDS, 12, 1); cm([4, 3, 372, -2, .6, 380, 44], [3.5, 2.8, 373, -2, .6, 380, 42], L.k); }, [[0, 'splash', .8], [.1, 'thud', .6]]);
// 142 «in einer Schlammpfütze.»: dron: yo tumbado en el barro, inmóvil
shot(180.71, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = put(ich, -2, .7, 380.5, PI); c.root.rotation.x = -PI / 2 + .1; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); ich.paintHair(0x5a3a20, 1); cm([-2, 18, 386, -2, 0, 380, 46], [-2, 16, 385, -2, 0, 380, 44], L.k); pop2('tag', 'SCHLAMMPFÜTZE', W / 2, H * .16, L, .2, .8); }, [[.2, 'water_slosh', .5]]);
// 143 «Meine Haare waren braun vor Schlamm,»: levanto la cabeza: el pelo marrón de barro, goteando
shot(181.96, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const c = put(ich, -2, .9, 380.5, PI); c.root.rotation.x = -PI / 2 + .55; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: 1.4, aRe: 1.4, headX: -.6 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'worried', mouth: 'frown' }); ich.paintHair(0x5a3a20, 1);
  const h = hp(c); MUDS.forEach((d, i) => { const t = (L.T * 1.2 + i * .13) % 1; d.visible = true; d.position.set(h.x + Math.sin(i * 2.3) * .6, h.y + .8 - t * 1.6, h.z - .3); d.scale.setScalar(.45); }); onFace(c, 4, .2, .3, 40, L.k, 3.4); pop2('tag', 'BRAUN', W / 2, H * .16, L, .3, .8); }, [[.1, 'drip', .5], [.6, 'drip', .4]]);
// 144 «und das Monster blieb stehen.»: el Wächter se frena en seco justo encima de mí
shot(183.69, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const k = easeOut(clamp(L.k * 1.6)); wach(L, -1, 392 - k * 3, PI, { lean: .4 * (1 - k), wind: .4 * (1 - k), aL: [.4, .3, .4], aR: [.4, .3, .4] }); const c = put(ich, -2, .7, 380.5, PI); c.root.rotation.x = -PI / 2 + .1; c.blob.visible = false; ich.paintHair(0x5a3a20, 1);
  cm([16, 4, 372, -1, 8, 386, 50], [15, 4, 374, -1, 8, 386, 48], L.k); }, [[0, 'tug', .5], [.2, 'freeze', .5]]);
// 145 «Es hatte mich verloren.»: el Wächter gira la cabeza a todos lados; yo, a sus pies, aguanto la respiración
shot(185.30, 'G', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, -1, 389, PI, { headY: Math.sin(L.T * 4) * .9, headX: .3, eyes: 1.2 }); const c = put(ich, -2, .9, 380.5, PI); c.root.rotation.x = -PI / 2 + .3; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, headX: -.3 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock', mouth: 'flat' }); ich.paintHair(0x5a3a20, 1);
  cm([6, 2.4, 373, -1, 9, 388, 50], [6, 2.4, 374, -1, 10, 388, 50], L.k); if (L.lt > .3) badge('q', '?', W * .62, H * .24, (L.lt - .3) / .3); }, [[.1, 'breath', .5], [.5, 'whoosh_soft', .4]]);
// 146 «Währenddessen war die Bestie schon halb draußen»: la Bestie fuera hasta la cintura, ruge
shot(186.41, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -30, 0, PI * .05, { s: BS, jaw: .8, headX: -.25, aR: [2.2, .9, .5, .8], aL: [2.4, 1, .4, .8] }); beben(L, 0, 0, 1, 12); cm([0, 14, 200, 0, 50, 0, 54], [0, 14, 192, 0, 52, 0, 52], L.k); pop2('red', 'HALB DRAUSSEN', W / 2, H * .16, L, .3, .8); }, [[0, 'wave_roar', .8]]);
// 147 «und griff nach den ersten Häusern.»: la garra gigante agarra el tejado de una casa de la plaza: tejas y piedras caen
shot(188.39, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -30, 0, -.5, { s: BS, aL: [lerp(1.6, 2.6, easeOut(L.k)), 1.4, .3, lerp(.3, 1.2, L.k)], aR: [2, .9, .5, .8], jaw: .6 }); beben(L, -60, 10, 1.2, 14); dust(V(-66, 20, 0), L.t0 + .3, L.T, 14, 3);
  cm([-20, 10, 60, -62, 24, 0, 52], [-18, 10, 56, -62, 26, 0, 50], L.k); }, [[.3, 'collapse', .7], [.5, 'rubble', .6]]);
// 148 «Ich steckte den Kopf»: corro a la Regentonne junto a la Bäckerei
shot(190.01, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const t = GW.TONNE.position; const c = run(ich, L, t.x - 14, t.z + 4, PI / 2 - .2, 9, 0, { expr: 'determined' }); ich.paintHair(0x5a3a20, 1); cm([t.x - 12, 5, t.z + 18, t.x - 3, 3, t.z, 48], [t.x - 11, 5, t.z + 16, t.x - 3, 3, t.z, 46], L.k); pop3('tag', 'REGENTONNE', V(t.x, 7, t.z), L, .2, .7); }, [[0, 'run_cobble', .6]]);
// 149 «in die Regentonne vom Bäcker»: ¡splash! meto la cabeza en el barril
shot(191.12, 'C', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const t = GW.TONNE.position; const c = pose(ich, t.x - 2.6, 0, t.z, PI / 2, L, { lean: 1.25, aLx: 1.3, aRx: 1.3, aLz: .7, aRz: .7, aLe: .4, aRe: .4, lLx: -.2 }, 'determined'); ich.paintHair(0x5a3a20, 1);
  splash(V(t.x, 3.6, t.z), L.t0, L.T, SPL, 14, 1); cm([t.x - 3, 8, t.z + 12, t.x - 1.5, 3, t.z, 44], [t.x - 3, 7.6, t.z + 11, t.x - 1.5, 3, t.z, 42], L.k); }, [[0, 'splash', .8]]);
// 150 «und schrubbte,»: dentro del barril (bajo el agua): mis manos frotan el pelo, nubes de barro
shot(192.12, 'P', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const t = GW.TONNE.position; const c = pose(ich, t.x - 2.6, 0, t.z, PI / 2, L, { lean: 1.25, aLx: 2.2, aRx: 2.2, aLe: 1.6 + Math.sin(L.T * 24) * .4, aRe: 1.6 - Math.sin(L.T * 24) * .4, aLz: .4, aRz: .4 }, 'determined'); ich.paintHair(0x5a3a20, 1 - L.k * .5);
  splash(V(t.x, 3.6, t.z), L.t0 + (L.lt % .4), L.T, SPL, 10, .6); cm([t.x - 3, 8, t.z - 12, t.x - 1.5, 3, t.z, 44], [t.x - 3, 7.6, t.z - 11, t.x - 1.5, 3, t.z, 42], L.k); }, [[0, 'water_slosh', .7], [.4, 'brush', .5]]);
// 151 «so schnell ich konnte,»: ráfaga: más frote, gotas por todas partes (cámara en mano)
shot(192.76, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const t = GW.TONNE.position; pose(ich, t.x - 2.6, 0, t.z, PI / 2, L, { lean: 1.15, aLx: 2.4, aRx: 2.4, aLe: 1.6 + Math.sin(L.T * 30) * .5, aRe: 1.6 - Math.sin(L.T * 30) * .5 }, 'determined'); ich.paintHair(0x5a3a20, .5 - L.k * .4); SHAKE = .5;
  splash(V(t.x - 1, 4, t.z), L.t0 + (L.lt % .3), L.T, SPL, 14, .8); cm([t.x - 4, 9, t.z + 10, t.x - 1.5, 3.4, t.z, 42], [t.x - 4, 8.6, t.z + 9, t.x - 1.5, 3.4, t.z, 40], L.k); }, [[0, 'water_slosh', .6], [.4, 'water_slosh', .5]]);
// 152 «bis das Rot wieder leuchtete.»: saco la cabeza de golpe: el pelo rojo brilla como fuego, el agua salta en abanico (cámara lenta)
shot(193.90, 'F', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const t = GW.TONNE.position; const k = easeOut(clamp(L.k * 2.2)); const c = pose(ich, t.x - 2.6, 0, t.z, PI / 2 - .3, L, { lean: lerp(1.1, -.25, k), aLx: .4, aRx: .4, headX: lerp(.5, -.3, k) }, 'determined', { mouth: 'flat' }); hair(1.4 * k);
  splash(hp(c).add(V(0, 1, 0)), L.t0 + .1, L.T, SPL, 16, 1.2); onFace(c, 5, .4, -.6, 40, L.k, 4); pop2('red', 'ROT!', W / 2, H * .16, L, .3, 1); }, [[.1, 'water_rush', .7], [.3, 'magic_hit', .6]]);
// 153 «Sofort entdeckte mich das Monster»: los ojos del Wächter se encienden al máximo; gira hacia mí
shot(195.44, 'I', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 10, 120, PI * .8, { headY: lerp(-.8, .3, easeOut(clamp(L.lt / .3))), eyes: 1.8 }); const h = wHead(); cm([h.x + 4, h.y - 1.4, h.z - 11, h.x, h.y - .6, h.z, 38], [h.x + 3.6, h.y - 1.4, h.z - 10, h.x, h.y - .6, h.z, 36], L.k); }, [[0, 'creepy_ting', .7], [.1, 'whoosh', .5]]);
// 154 «und stürmte los.»: el Wächter carga a cuatro zancadas por la plaza hacia cámara
shot(196.90, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); const p = wach(L, 10, 96, PI * .8 + PI, { sp: 16, lean: .45, aL: [-.7, .4, .2, .9], aR: [-.7, .4, .2, .9], wind: .5 }).root.position; dust(V(p.x, 0, p.z), L.t0, L.T, 10, 1);
  cm([p.x - 14, 4, p.z - 30, p.x, 9, p.z, 52], [p.x - 13, 4, p.z - 28, p.x, 9, p.z, 50], L.k); }, [[0, 'steps', .8], [.4, 'cloth', .6]]);
// 155 «Ich rannte bis an den Brunnenrand»: corro hacia el pozo; detrás de él, la Bestie enorme
shot(198.16, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); bestie(L, 0, -30, 0, 0, { s: BS, jaw: .5, aR: [2.2, .9, .5, .8], aL: [2.2, .9, .5, .8] }); const c = run(ich, L, 30, 40, -PI * .75, 12, 0, { expr: 'determined' }); hair(1); const p = c.root.position;
  cm([p.x + 12, 4, p.z + 18, 0, 20, 0, 54], [p.x + 10, 4, p.z + 15, 0, 22, 0, 52], L.k, x => x); }, [[0, 'run_cobble', .7], [.4, 'growl', .5]]);
// 156 «und sprang»: salto de lado: me lanzo en plancha (cámara lenta)
shot(199.66, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); const k = easeOut(clamp(L.k)); const c = put(ich, 12 + k * 6, .3 + Math.sin(k * PI) * 3, 16 + k * 2, PI / 2); c.root.rotation.z = -k * 1.2; actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, lLx: -.3, lRx: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'shout' }); hair(1); c.blob.visible = false;
  cm([16, 4, 33, 16.5, 3, 17, 42], [16.5, 4, 32, 17, 3, 17, 40], L.k); }, [[0, 'jump', .6], [.4, 'whoosh', .5]]);
// 157 «in der allerletzten Sekunde zur Seite.»: el Wächter pasa a toda velocidad por donde yo estaba; su garra roza mis zapatillas
shot(200.48, 'G', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); const p = wach(L, 30, 34, -PI * .7, { sp: 18, lean: .5, aR: [1.6, .3, .2, 1], aL: [-.6, .4, .2, .9], wind: .5 }).root.position; const c = put(ich, 20, .6, 18, PI / 2); c.root.rotation.z = -1.3; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); hair(1);
  cm([30, 3, 6, 18, 3, 20, 50], [29, 3, 7, 16, 4, 20, 48], L.k); }, [[0, 'whoosh', .7], [.4, 'heartbeat', .5]]);
// 158 «Unser Monster krachte»: el Wächter se estrella contra el pecho de la Bestie: destello
shot(202.22, 'F', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -30, 0, .2, { s: BS, jaw: .9, lean: -.25, headX: -.4, aR: [1.4, 1.2, 1, 1], aL: [1.4, 1.2, 1, 1] }); wach(L, 6, 16, -PI * .85, { s: 1.6, lean: .8, aL: [2.6, .3, .2, 1], aR: [2.6, .3, .2, 1], wind: .6, y: 6 });
  grade.uniforms.flash.value = Math.max(0, .9 - L.lt * 2.2); rings(V(4, 20, 8), L.T, 4, 2.2, 0xffd080); cm([40, 8, 70, 4, 22, 6, 54], [36, 8, 64, 4, 24, 6, 52], L.k); }, [[0, 'explosion', .8], [.05, 'impact', .8]]);
// 159 «mit voller Wucht»: onda expansiva: polvo, adoquines volando, la gente de los balcones se agacha
shot(203.28, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -32, 0, .3, { s: BS, jaw: .9, lean: -.35, headX: -.5 }); wach(L, 4, 10, -PI * .85, { s: 1.6, lean: .8, aL: [2.4, .6, .4, 1], aR: [2.4, .6, .4, 1], y: 10 }); beben(L, 0, 20, 1.6, 14); dust(V(0, 2, 10), L.t0, L.T, 20, 4); SHAKE = 1;
  cm([0, 8, 110, 0, 25, 0, 54], [0, 8, 104, 0, 25, 0, 52], L.k); pop2('big', 'WUMMS!', W / 2, H * .16, L, .05, 1); }, [[0, 'collapse', .7], [.2, 'rubble', .6]]);
// 160 «in die Bestie»: los dos cuerpos enganchados, la garra del Wächter clavada en el cuello de la Bestie
shot(204.16, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -34, 0, .3, { s: BS, jaw: 1, lean: -.4, headX: -.5, aR: [2.2, 1, .4, 1] }); wach(L, 3, 12, -PI * .85, { s: 1.6, lean: .9, aL: [2.8, .2, .2, 1.2], aR: [2.6, .5, .3, 1.2], y: 14 }); const h = wHead(); cm([h.x + 20, h.y - 4, h.z + 26, h.x, h.y, h.z, 50], [h.x + 18, h.y - 4, h.z + 23, h.x, h.y, h.z, 48], L.k); }, [[0, 'growl', .7], [.4, 'wave_roar', .6]]);
// 161 «und riss sie mit sich»: se hunden juntos en el pozo (los dos bajan)
shot(204.80, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const k = easeIn(clamp(L.k)); bestie(L, 0, -34 - k * 40, 0, .3, { s: BS, jaw: 1, lean: -.4, headX: -.6, aR: [2.8, 1, .2, .3], aL: [2.8, 1, .2, .3] }); wach(L, 3, 12, -PI * .85, { s: 1.6, lean: .9, aL: [2.8, .2, .2, 1.2], aR: [2.6, .5, .3, 1.2], y: 14 - k * 46 }); beben(L, 0, 0, 1.2, 14);
  cm([0, 12, 120, 0, 20 - k * 10, 0, 52], [0, 12, 114, 0, 16 - k * 10, 0, 50], L.k); }, [[0, 'wave_roar', .7], [.4, 'collapse', .6]]);
// 162 «in die Tiefe.»: dentro del pozo, desde abajo: los dos cuerpos caen hacia la oscuridad
shot(205.50, 'R', null, L => { schachtS(L); lp(0, SX, -30, 0, 80, 0xff4020, 60); const k = easeIn(clamp(L.k)); bestie(L, SX, -60 - k * 40, 0, 0, { s: .55, jaw: 1 }); wach(L, SX + 1.5, -40 - k * 46, 0, { s: .5, lean: .9, aL: [2.6, .2, .2, 1], aR: [2.6, .5, .3, 1] }); cm([SX + .4, -6, .4, SX, -80, 0, 56], [SX + .3, -8, .3, SX, -90, 0, 54], L.k); pop2('big', 'IN DIE TIEFE', W / 2, H * .16, L, .3, .8); }, [[0, 'whoosh_down', .8], [.6, 'water_rush', .5]]);
// 163 «Der Marktplatz bebte.»: la plaza tiembla una última vez; el pozo escupe polvo rojo; los tejados vibran
shot(206.62, 'C', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3 * (1 - L.k * .5)); brunnenGlow(1 - L.k, L); beben(L, 0, 0, 1.8 * (1 - L.k), 14); dust(V(0, 3, 0), L.t0, L.T, 22, 3); cm([24, 12, 50, 0, 4, 0, 50], [22, 12, 46, 0, 4, 0, 48], L.k); }, [[0, 'explosion', .7], [.3, 'rubble', .5]]);
// 164 «Dann war es totenstill.»: todo quieto: yo tirado en el suelo, el polvo se posa, una sola farola parpadea (zoom lento)
shot(208.01, 'B', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, .9, 1.2); const c = put(ich, 20, .6, 18, PI / 2); c.root.rotation.z = -1.3; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, headX: -.2 }]], { T: L.T }); cara(c, L.T, { expr: 'tired', mouth: 'o' }); hair(.3); const jj = pose(jonas, 28, 0, 30, -PI * .8, L, { aLx: .4, aRx: .4 }, 'shock');
  cm([8, 10, 44, 18, 1, 18, 46], [10, 8, 38, 18, 1, 18, 42], L.k); pop2('tag', 'TOTENSTILL', W / 2, H * .16, L, .4, .8); }, [[.1, 'silence_tick', .6], [.6, 'cricket', .5]]);
// 165 «Und ein Haus nach dem anderen»: las grietas se retiran calle arriba: las casas recuperan sus colores pastel
shot(209.64, 'W', null, L => { stadtS(L); grietas(0, 0, lerp(420, 80, easeInOut(L.k)), 1, 2.2); cm([30, 40, 260, 0, 6, 120, 52], [26, 36, 240, 0, 6, 110, 50], L.k); }, [[0, 'sparkle', .5], [.4, 'house_pop', .4], [.8, 'house_pop', .4]]);
// 166 «bekam seine alte Farbe zurück.»: la plaza: lo último rojo se apaga en el pozo; la gente se asoma a las ventanas
shot(211.02, 'F', null, L => { stadtS(L); grietas(0, 0, lerp(80, 0, easeInOut(L.k)), 1, 2); crowdAt(L, 0, 0, 10, 20, 28, 61, { mode: 'cheer' }); cm([0, 22, 60, 0, 4, 0, 50], [0, 18, 52, 0, 4, 0, 48], L.k); }, [[0, 'sparkle', .5], [.4, 'cheer', .5]]);
// 167 «In der nächsten Nacht»: la noche siguiente: la Hauptstraße normal, pastel, con luces y guirnaldas
shot(212.91, 'B', null, L => { stadtS(L); cm([0, 26, 150, 0, 8, 300, 52], [0, 22, 160, 0, 8, 300, 50], L.k); pop2('tag', 'NÄCHSTE NACHT', W / 2, H * .16, L, .2, .8); }, [[0, 'crickets', .5], [.4, 'bells', .4]]);
// 168 «kam das Monster wieder durch unsere Straße»: el Wächter camina tranquilo por la calle (sin prisa, los jirones ondean suave)
shot(213.77, 'S', null, L => { stadtS(L); const p = wach(L, 1, MYZ - 30, 0, { sp: 3 }).root.position; cm([10, 4, p.z + 26, 0, 8, p.z, 48], [9, 4, p.z + 24, 0, 8, p.z + 2, 46], L.k); }, [[0, 'steps', .5]]);
// 169 «und blieb vor meinem Fenster stehen,»: se para delante de mi ventana, como siempre
shot(215.69, 'R', null, L => { stadtS(L); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: lerp(0, .35, easeInOut(L.k)), headX: .4 }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16); cm([8, 6, MYZ + 22, -12, 8, MYZ + 2, 50], [7, 6, MYZ + 19, -12, 8, MYZ + 2, 48], L.k); }, [[.3, 'breath', .4]]);
// 170 «wie immer.»: los ojos rojos asomando al cristal (desde dentro)
shot(217.54, 'Z', null, L => { stadtS(L); wach(L, -9.4, MYZ + 2.4, -PI / 2, { y: -5.5, lean: .3, headX: .25, eyes: 1.1 }); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4); cm([-24.5, 5.8, MYZ + 4, -10, 7.4, MYZ + 2.6, 46], [-24, 5.8, MYZ + 3.8, -10, 7.6, MYZ + 2.6, 44], L.k); }, [[0, 'tick', .4]]);
// 171 «Aber diesmal habe ich mich nicht versteckt.»: yo de pie junto a la ventana, sin olla, abriendo las cortinas
shot(217.90, 'F', null, L => { zimmerS(L, { h: .5, fill: 18 }); const k = easeInOut(clamp(L.k * 1.5)); MZ.CURT[0].position.x = -4 - k * 1.5; MZ.CURT[1].position.x = 4 + k * 1.5; const c = pose(ich, ZX, 0, -8, PI, L, { aLx: 1.6, aRx: 1.6, aLz: lerp(.2, .9, k), aRz: lerp(.2, .9, k), aLe: .3, aRe: .3 }, 'determined', { mouth: 'smile' }); hair(.2);
  cm([ZX + 3, 7.6, 4, ZX, 6.4, -8, 46], [ZX + 2.4, 7.4, 2.6, ZX, 6.4, -8, 44], L.k); }, [[.1, 'cloth', .6]]);
// 172 «nicht versteckt.»: el armario abierto y vacío, la olla en el suelo
shot(218.80, 'I', null, L => { zimmerS(L, { h: .5, fill: 18 }); MZ.DL.rotation.y = -1.5; MZ.DR.rotation.y = 1.5; show(TOPF, ZX + 8, .8, 2, .4, 1); TOPF.rotation.z = 1.4; cm([ZX - 2, 7, 8, ZX + 10, 5, -1, 46], [ZX - 1, 6.6, 6.6, ZX + 10, 5, -1, 44], L.k); pop2('tag', 'NICHT VERSTECKT', W / 2, H * .16, L, .2, .8); }, [[.1, 'boing_metal', .4]]);
// 173 «Ich winkte,»: desde fuera, a través del cristal: yo saludo con la mano, sonriendo
shot(220.17, 'S', null, L => { stadtS(L); lp(0, -19, 7, MYZ + 2.4, 30, 0xffc880, 16); const c = pose(ich, -20.2, 0, MYZ + 3.7, PI / 2, L, { ...waveP(L.T) }, 'happy', { mouth: 'open_smile' }); hair(.3); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4);
  cm([-9, 6.6, MYZ + 4.6, -19.8, 6.2, MYZ + 2.4, 40], [-9.8, 6.6, MYZ + 3.2, -19.8, 6.2, MYZ + 2.4, 38], L.k); }, [[.1, 'cloth', .4]]);
// 174 «und es winkte zurück.»: el Wächter levanta su mano larguísima y me devuelve el saludo; sus ojos, suaves (final, zoom lento)
shot(220.69, 'B', 'slow', L => { stadtS(L); lp(0, -19, 7, MYZ + 2.4, 30, 0xffc880, 16); wach(L, -8.5, MYZ + 2.4, -PI / 2 + .3, { lean: .25, headX: .3, headZ: .2, aR: [2.6, .5 + Math.sin(L.T * 6) * .35, .4, .2], eyes: .9 }); const c = pose(ich, -20.2, 0, MYZ + 2.4, PI / 2, L, { ...waveP(L.T) }, 'happy', { mouth: 'open_smile' }); hair(.3); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4);
  cm([14, 4, MYZ + 22, -10, 10, MYZ + 2, 50], [12, 4, MYZ + 19, -10, 10, MYZ + 2, 48], L.k); DARK = clamp((L.lt - 1.1) / .4) * .9; }, [[.1, 'piano_note', .6], [.5, 'lullaby', .4]]);


// ---------- transiciones, sonidos, render ----------
S.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8, P: 5, G: 5 };
const CUES = [];
// cada tipo de transición con sus sonidos propios (claros, por encima de los efectos de ambiente)
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'], P: ['splash', 'water_whoosh', 'splash'], G: ['glitch', 'whoosh', 'glitch'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .8, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .7 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; s.fn(L); while (POST.length) POST.shift()();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sharp.value = +(QS.get('sharp') ?? .55); grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .38); bloom.strength = Math.min(bloom.strength, BLOOMMAX); ao.enabled = QS.get('ao') !== '0'; }
  if (BW > 0) { grade.uniforms.sat.value *= 1 - BW; grade.uniforms.sharp.value += BW * .6; }
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .82, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (s.zoom === 'hook') { const e1 = clamp(lt / .2), e2 = clamp((lt - .2) / Math.max(.3, d - .2)); camera.fov *= lerp(.5, 1, easeOut(e1)) * lerp(1, .8, easeInOut(e2)); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .62, e2); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.2; grade.uniforms.vig.value = .5; grade.uniforms.sat.value = 1.3; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  sh(SHC ?? camera.position.clone().addScaledVector(dir, Math.min(60, Math.max(14, camera.position.distanceTo(CAMT)))), SHR);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); CRK.uTime.value = T;
  sun.castShadow = sun.intensity >= .45; SKY.position.copy(camera.position); SKY.material.uniforms.time.value = T;
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0016 * clamp((40 - fd) / 24 + .25); bokeh.uniforms.maxblur.value = .012; bokeh.enabled = HQ && QS.get('dof') !== '0' && DOF > 0; }
  composer.render(); BLUR = 0; SHR = 70; SHC = null;
}
let BLUR = 0;
function renderAt(T) {
  const i = shotAt(T), s = S[i]; let tr = null, a = 0, ph = 0; const fO = (s.t1 - T) * FPS, fI = (T - s.t0) * FPS;
  if (s.tr && fO < TRW[s.tr] && i + 1 < S.length) { tr = s.tr; a = 1 - fO / TRW[s.tr]; ph = -1; } else if (i > 0 && S[i - 1].tr && fI < TRW[S[i - 1].tr]) { tr = S[i - 1].tr; a = 1 - fI / TRW[S[i - 1].tr]; ph = 1; }
  renderShot(i, T, tr, a);
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.translate(W / 2, H / 2); const a2 = a * a;
  if (tr === 'W') octx.translate(ph * a2 * W * .45, 0); if (tr === 'S') octx.translate(0, ph * a2 * H * .35);
  if (tr === 'Z') { const sc = ph < 0 ? 1 + a2 * .6 : 1 + a2 * .35; octx.scale(sc, sc); octx.filter = `blur(${(a * 8).toFixed(1)}px)`; }
  if (tr === 'R') { octx.rotate((ph < 0 ? 1 : -1) * a2 * .55); octx.scale(1 + a2 * .3, 1 + a2 * .3); octx.filter = `blur(${(a * 7).toFixed(1)}px)`; }
  if (tr === 'C' && ph > 0) { const sc = 1 + a * .22; octx.scale(sc, sc); }
  if (tr === 'I') { octx.beginPath(); octx.arc(0, 0, Math.max(1, (1 - a2) * H * .62), 0, 7); octx.clip(); }
  if (tr === 'P') { octx.filter = `blur(${(a * 10).toFixed(1)}px) saturate(${1 + a}) hue-rotate(${(a * 25).toFixed(0)}deg)`; const sc = 1 + a2 * .15; octx.scale(sc, sc); }
  if (tr === 'G') { const r = RNG(Math.floor(T * FPS)); octx.translate((r() - .5) * a * 120, 0); }
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  if (tr === 'G' && a > .2) { const r = RNG(Math.floor(T * FPS) + 7); for (let k = 0; k < 6; k++) { const y = (r() - .5) * H, h = 20 + r() * 80; octx.drawImage(renderer.domElement, 0, (y + H / 2) * renderer.domElement.height / H, renderer.domElement.width, h * renderer.domElement.height / H, -W / 2 + (r() - .5) * 200 * a, y, W, h); } }
  octx.restore(); octx.filter = 'none';
  if (tr === 'P') { const g = octx.createLinearGradient(0, H * (1 - a * 1.4), 0, H); g.addColorStop(0, 'rgba(120,200,220,0)'); g.addColorStop(1, `rgba(200,240,255,${(a * .7).toFixed(3)})`); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
console.log('ready', performance.now()|0); window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, applyPose, hp, ich, cam, renderer, composer, bloom, sun, grade, scene, camera, GW, WA, BE, CRK };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la Hauptstraße de noche: el Wächter se inclina sobre mí; yo en el centro con el pelo rojo encendido; la gente gris alrededor. «ES SIEHT NUR» / «ROT»
// 2: mi ventana iluminada: el Wächter agachado mirando dentro; yo con la olla en la cabeza. «JEDE NACHT» / «VOR MEINEM FENSTER»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .2; bloom.threshold = .8; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: .6, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { stadtS(L); const Z = 300; wach(L, 0, Z - 9, 0, { lean: .5, headX: .75, aL: [1.3, .5, .7, .9], aR: [1.3, .5, .7, .9], eyes: 1.5 });
    const m = pose(ich, 0, 0, Z, PI, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.25 }, 'shock', { eyes: 'wide', mouth: 'o', noBlink: 1 }); hair(1.2); m.root.rotation.y = 0;
    gentio(L, -9, -4, Z - 4, Z + 14, 4, 91, { ry: () => PI / 2 + .3, expr: 'shock', mode: 'shock' }); gentio(L, 4, 9, Z - 4, Z + 14, 4, 93, { ry: () => -PI / 2 - .3, expr: 'shock', mode: 'shock', from: 4 }); BW = .55;
    lp(0, 0, 6, Z + 6, 30, 0xffc880, 14); cam([0, 4.6, Z + 13], [0, 9.6, Z - 4], 62); sh(V(0, 0, Z), 30); finishCover();
    strokeTxt('ES SIEHT NUR', W / 2, H * .145, 118, 'Lucky', ['#ffffff', '#d8e8ff'], '#0a1430', 26, -.02); strokeTxt('ROT', W / 2, H * .235, 200, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 40, -.03);
    const hd = proj(hp(m).add(V(0, 1.1, 0))); ringMark(hd[0], hd[1], 120, 95);
    strokeTxt('…UND ICH BIN ROT', W / 2, H * .87, 92, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02);
  } else { stadtS(L); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .45, headX: .55, eyes: 1.5, aR: [1.1, .1, .5, .9] }); lp(0, -19, 7, MYZ + 2.4, 34, 0xffc880, 16); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4);
    const m = pose(ich, -20.2, 0, MYZ + 3.4, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock', { eyes: 'wide', mouth: 'o', noBlink: 1 }); topfAuf(m); hair(.6);
    cam([-3, 6.4, MYZ + 12], [-15.5, 7.4, MYZ + 2.8], 50); sh(V(-12, 0, MYZ + 2), 30); finishCover();
    strokeTxt('JEDE NACHT', W / 2, H * .16, 150, 'Lucky', ['#ffffff', '#d8e8ff'], '#0a1430', 30, -.02); strokeTxt('VOR MEINEM FENSTER', W / 2, H * .245, 104, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 26, -.02);
    const hd = proj(hp(m).add(V(0, .9, 0))); ringMark(hd[0], hd[1], 110, 90); strokeTxt('WARUM?!', W / 2, H * .87, 130, 'Lucky', ['#ffe07a', '#ffb020'], '#3a2400', 28, -.02); } };

// ---------- ayudas de esta pieza (lila) ----------

