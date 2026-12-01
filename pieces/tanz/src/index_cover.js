// TANZ — «In dieser Stadt tanzt jeder.» ES (gigante de un ojo) copia los bailes; si se aburre, come. Leo (11) rompe la promesa a Opa y baila el quinto baile.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen, schild } from './ebwelt.js';
import { stadt } from './lwelt.js';
import { stadion, goal, football } from './hsets.js';
import { zahnarzt } from './fsets.js';
import { opaStube } from './ebwelt.js';
import { talstadt, metzgerei, friedhof, tanzplan, weststadtSchild } from './tsets.js';
import { makeLeo, makeOpa, makeSchiri, makeZahnarzt, makeHelferin, makeMetzger, makeDackel, makeSchicht, makeLeute } from './tvolk.js';
import { makeMonster } from './tmonster.js';
import { tanzen, dancePose, DANCE_LEN } from './tbaile.js';
import { phoneProp, screen, washer } from './props.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words-final.json')).json();
const DUR = window.__TESTDUR ?? 90.9, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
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
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS_ = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
// ---------- escenarios ----------
// STADT (x = 0, lwelt): calle a lo largo de x, z ∈ [-12, 12], aceras ±[12, 20], fachadas z = ±20.
// TALSTADT (TX): ciudad del valle en cuadrícula de 90, plaza central libre (radio 70) donde ES se pone de pie; huellas en la Weststadt (x ≈ TX-330).
// STADION (SDX), METZGEREI (MZX, ventana al fondo z = -22), ZAHNARZT (ZAX), STUBE de Opa (OSX), FRIEDHOF (FHX: tumba de Opa en z ≈ -10, bancos z 10..24, puerta z = 25).
const TX = 20000, SDX = 12000, MZX = 30000, ZAX = 32000, OSX = 34000, FHX = 36000;
const ST = stadt(scene), TS = talstadt(scene, TX), SD = stadion(scene, SDX), MZ = metzgerei(scene, MZX), ZA = zahnarzt(scene, ZAX), OS = opaStube(scene, OSX), FH = friedhof(scene, FHX);
console.log('sets', performance.now()|0);
const REGEN = { visible: false };
const SETS = { ST: ST.g, TS: TS.g, SD: SD.g, MZ: MZ.g, ZA: ZA.g, OS: OS.g ?? OS, FH: FH.g };
for (const k in SETS) outline(SETS[k], OS_);
const hW = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
// ---------- reparto ----------
const leo = makeLeo(scene), opa = makeOpa(scene), schiri = makeSchiri(scene), arzt = makeZahnarzt(scene), helf = makeHelferin(scene), bruno = makeMetzger(scene), otto = makeDackel(scene);
const SCH = Array.from({ length: 4 }, (_, i) => makeSchicht(scene, i));
const EX = Array.from({ length: 34 }, (_, i) => makeLeute(scene, i));
const MAIN = [leo, opa, schiri, arzt, helf, bruno, otto];
[...MAIN, ...SCH, ...EX].forEach(c => kitFace(c, c.kit));
const NB = EX; const POOL = [...MAIN, ...SCH, ...EX];
POOL.forEach(c => outline(c.root, OC));
const ES = makeMonster(scene, { scale: 1 }); outline(ES.root, OC * .8); ES.root.visible = false;
console.log('cast', performance.now()|0);
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PLAN = P_(tanzplan(scene)), WEST = P_(weststadtSchild(scene));
const BALL = P_(football(null));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xf4ecdc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const NOTES = Array.from({ length: 10 }, (_, i) => P_(textPlane(1.6, 1.6, 64, 64, (c, w, h) => { c.fillStyle = ['#ffd23f', '#ff6a8a', '#4ac8e8'][i % 3]; c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.font = '700 54px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText(i % 2 ? '♪' : '♫', 32, 34); c.fillText(i % 2 ? '♪' : '♫', 32, 34); })));
NOTES.forEach(n => { n.material.side = THREE.DoubleSide; n.userData.noOutline = true; });
const DRILL = P_(new THREE.Group()); { cyl(.35, .3, 3, mat(0xf4f4f4, { metalness: .5, roughness: .3 }), 12, DRILL, 0, 0, 0).rotation.z = Math.PI / 2; cyl(.08, .04, 1, mat(0xc8c8d0, { metalness: .9 }), 8, DRILL, 1.9, -.3, 0); cyl(.12, .12, 3, mat(0x1a1a1a), 8, DRILL, -2.6, 0, 0).rotation.z = Math.PI / 2; }
const MONI = P_(new THREE.Group()); { box(5, 3.6, .6, mat(0x2a2a30), .2, MONI, 0, 0, 0); const sc_ = textPlane(4.4, 3, 220, 150, (c, w, h) => { c.fillStyle = '#04140a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3aff7a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 90); c.lineTo(60, 90); c.lineTo(80, 30); c.lineTo(100, 130); c.lineTo(120, 90); c.lineTo(220, 90); c.stroke(); c.fillStyle = '#3aff7a'; c.font = '700 40px Cap'; c.fillText('72', 160, 44); }, 1.2); sc_.position.z = .32; MONI.add(sc_); }
const PINKY = null;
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.hips.rotation.set(0, 0, 0); c.spine.rotation.z = 0; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; for (const l of ST.LAMPS) l.userData.lamp.material.emissiveIntensity = .2;
  ES.root.visible = false; ES.root.position.set(0, 0, 0); ES.root.rotation.set(0, 0, 0); ES.root.scale.setScalar(1); ES.face({}); for (const h of TS.HOUSES) { h.position.y = 0; h.rotation.x = h.rotation.z = 0; }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.12); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 0; BW = 0; BLOOMMAX = .24; day(); }
const HIDDEN = [];
// oculta el mobiliario de la calle (farolas, postes, árboles) cerca de (x, z) en el lado de la cámara (z0..z1)
const CEN = new Map(); const cen = o => { let c = CEN.get(o); if (!c) { const b = new THREE.Box3().setFromObject(o); c = b.getCenter(V(0, 0, 0)); c.big = b.max.x - b.min.x > 50 || b.max.z - b.min.z > 50; CEN.set(o, c); } return c; };
function clearNear(x, r, z0 = 8, z1 = 20) { for (const o of ST.g.children) { const p = cen(o); if (p.big) continue; if (Math.abs(p.x - x) < r && p.z > z0 && p.z < z1 && o.visible) { o.visible = false; HIDDEN.push(o); } } }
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
// escenarios por plano. t: 'day' | 'noon' | 'dawn' | 'dusk' | 'night' | 'storm'
function sky_(t, fill) { if (t === 'night') night(fill ?? 26); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else if (t === 'storm') storm(); else day(t); }
function strasse(L, t = 'day', o = {}) { use('ST'); sky_(t, o.fill); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = 3); }
function talS(L, t = 'day') { use('TS'); sky_(t); scene.fog.density = t === 'night' ? .0008 : .00022; }
function stadionS(L, t = 'day') { use('SD'); sky_(t, 20); }
function metzS(L) { use('MZ'); inside(.6, 16); }
function zahnS(L) { use('ZA'); inside(.55, 14); ZA.LL.visible = false; }
function stubeS(L) { use('OS'); inside(.8, 30); FILL.color.setRGB(1, .86, .66); }
function friedS(L, t = 'day') { use('FH'); sky_(t); scene.fog.density = .0006; }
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
const KEY = /^(Stadt|tanzt|jeder|ES|Hunger|langweilig|irgendjemand|Tag|Nacht|Schiedsrichter|Elfmeter|Metzger|Song|Zahnärzte|Bohren|Weststadt|Dackel|Opa|vier|Tänze|fünften|niemals|versprechen|Freitag|gestorben|Nachtschicht|leid|Moment|Niemand|gegähnt|Versprechen|Fuß|stehen|nie|nachgemacht|Tal|näher|tanzen|Tanz)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- ayudas de esta pieza ----------
const SW = .3;   // altura de la acera (Stadt)
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * L.lt; put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
// bailar: name ∈ savage | zahnarzt | dackel | rightfoot | gigante ; t0 = cuándo empezó ese baile (para que el paso siga el compás de la canción)
function dz(ch, name, L, t0 = 0, o = {}) { tanzen(ch, name, L.T - t0 + (o.off ?? 0), o); cara(ch, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile', eyes: o.eyes }); return ch; }
function dput(ch, x, y, z, ry, name, L, t0 = 0, o = {}) { put(ch, x, y, z, ry); return dz(ch, name, L, t0, o); }
// la multitud baila: cada uno con su baile y su desfase (nadie igual al de al lado)
const DN = ['savage', 'zahnarzt', 'dackel', 'rightfoot'];
function crowdDance(L, list, pts, o = {}) { list.forEach((c, i) => { if (i >= pts.length) return; const [x, z, ry] = pts[i]; dput(c, x, o.y ?? 0, z, ry ?? 0, o.name || DN[(i * 3 + 1) % 4], L, 0, { off: i * .61, tempo: .9 + (i % 3) * .07, expr: o.expr, mouth: o.mouth }); }); }
// rejilla de puntos (x0..x1, z0..z1) mirando a la cámara
function grid(x0, x1, z0, z1, nx, nz, ry = 0, jit = .6, seed = 3) { const r = RNG(seed), P = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) P.push([lerp(x0, x1, nx > 1 ? i / (nx - 1) : .5) + (r() - .5) * jit * 2 + (j % 2) * .8, lerp(z0, z1, nz > 1 ? j / (nz - 1) : .5) + (r() - .5) * jit, ry + (r() - .5) * .3]); return P; }
// ES (el gigante): pos, escala (1 = 13 de alto), giro; name/tt = baile y su tiempo; face = { jaw, tongue, pupil, look, blink }
function giant(x, y, z, s, ry, name, tt, face = {}, o = {}) { const M = ES; M.root.visible = true; M.root.position.set(x, y, z); M.root.rotation.set(0, ry, 0); M.root.scale.setScalar(s);
  if (name) tanzen(M, name, tt, o); else { M.pose({ hipY: M.hipY, ...(o.pose || {}) }); M.jiggle(tt ?? 0, {}); } M.face({ jaw: .15, ...face }); return M; }
// centro de ES en el mundo (para centrar la cámara)
const gc = () => { ES.root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(ES.root).getCenter(V(0, 0, 0)); };
const eyeW = () => { ES.root.updateMatrixWorld(true); return ES.eye.getWorldPosition(V(0, 0, 0)); };
// coloca a ES para que su ojo quede exactamente en `target`
function eyeAt(target, s, ry = 0, face = {}, pose = {}) { giant(0, 0, 0, s, ry, null, 0, face, { pose }); const e = eyeW(); ES.root.position.add(target.clone().sub(e)); return ES; }
// el suelo tiembla: casas que saltan un poco y polvo
function quake(L, c, amp = 1) { SHAKE = Math.max(SHAKE, .6 * amp); dust(c, L.T - (L.lt % .5), L.T, 12, 3 * amp); }
// notas musicales que salen de alguien
function notes(c, T, n = 5, s = 1) { for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1, nt = NOTES[i]; nt.visible = true; nt.position.set(c.x + Math.sin(i * 2.3 + T) * 2.5 * s, c.y + k * 6 * s, c.z + Math.cos(i * 1.7) * 1.5 * s); nt.scale.setScalar(s * (k < .15 ? k / .15 : k > .8 ? (1 - k) / .2 : 1)); nt.lookAt(camera.position); } }
// sillón del dentista
const DCHAIR = P_(new THREE.Group()); { const w = mat(0x3ab8c8, { roughness: .4 }), m = mat(0xe8e8ec, { metalness: .6, roughness: .3 }); cyl(1.2, 1.6, 2.4, m, 16, DCHAIR, 0, 1.2, 0); box(3.4, .9, 6, w, .4, DCHAIR, 0, 3, .6); const bk = box(3.4, 5, .9, w, .4, DCHAIR, 0, 5.2, -2.6); bk.rotation.x = -.55; box(2, 1, 1, w, .4, DCHAIR, 0, 7.4, -3.8); box(3, .6, 3, w, .3, DCHAIR, 0, 2.3, 4.6); }
// gorra de Opa (para que Leo se la ponga)
const OCAP = P_(new THREE.Group()); { const cm_ = mat(0x8a7a62, { roughness: .95 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 8, 0, 6.283, 0, 1.3), cm_); c.scale.set(1, .52, 1.06); c.position.y = 0; OCAP.add(c); const b = box(1.15, .1, .6, cm_, .04, OCAP, 0, .1, .66); b.rotation.x = .25; }
// ---------- a: gancho, la regla, el TANZPLAN, el árbitro (0 – 22,5 s) ----------
// 1 «In dieser Stadt»: GANCHO. Calle llena de gente bailando; por encima de los tejados asoma ES y copia el baile. Golpe de zoom.
shot(0, 'Z', 'hook', L => { strasse(L, 'day'); const X0 = 40; clearNear(X0, 24, -21, 21);
  crowdDance(L, EX.slice(0, 14), grid(X0 - 11, X0 + 11, -9, 5, 5, 3, 0, .9, 4).concat([[X0 - 6, -15, .2], [X0 + 6, -15, -.2]]).map(([x, z, r], i) => [x, z < -12 ? z : z, r]), {});
  giant(X0 + 2, -22, -55, 5.6, 0, 'savage', L.T + .4, { jaw: .3, pupil: 1.1 });
  cm([X0, 7, 16, X0, 24, -60, 68], [X0, 6.8, 14, X0, 26, -60, 64], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'city_amb', .5], [.05, 'crowd_murmur', .4], [.3, 'boot_stomp', .5]]);
// 2 (canción) ES en la plaza del valle: salta con los brazos arriba; casas pequeñitas a sus pies
shot(0.87, 'W', null, L => { talS(L); const M = giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .35, pupil: 1.15 }); const c = gc();
  crowdDance(L, EX.slice(0, 8), grid(TX - 22, TX + 22, 95, 110, 4, 2, 0, 1, 5).map(([x, z, r]) => [x, z, r]), {});
  cm([TX + 40, 95, 330, c.x, c.y - 10, c.z, 50], [TX + 30, 85, 295, c.x, c.y - 6, c.z, 48], L.k); sh(V(TX, 0, 60), 160); if (L.lt > .25 && L.lt < .45) quake(L, V(TX, 2, 40), 2); },
  [[0, 'boom', .5], [.3, 'impact', .5], [.6, 'rumble_far', .4]]);
// 3 (canción) sentadilla de rana con las manos juntas arriba; las casas tiemblan (contrapicado desde una calle)
shot(2.0, 'Z', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .4, pupil: 1.2 }); const c = gc();
  for (const h of TS.HOUSES) if (Math.hypot(h.position.x, h.position.z) < 160) h.position.y = Math.abs(Math.sin(L.T * 30 + h.position.x)) * .5;
  cm([TX - 120, 60, 230, c.x, c.y, c.z, 50], [TX - 105, 52, 205, c.x, c.y + 2, c.z, 48], L.k); quake(L, V(TX, 2, 40), 1.5); sh(V(TX, 0, 40), 160); },
  [[0, 'thump', .6], [.4, 'rubble', .4]]);
// 4 (canción) se tira a cuatro patas DE LADO, pierna estirada atrás, y mueve la cadera (perreo) — de perfil
shot(3.0, 'R', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .3, tongue: true, pupil: 1.1 }); const c = gc();
  cm([c.x + 6, 70, 280, c.x, c.y - 4, c.z, 46], [c.x + 2, 64, 255, c.x, c.y - 4, c.z, 44], L.k); sh(V(TX, 0, 30), 160); },
  [[0, 'whoosh_down', .5], [.2, 'thud', .5]]);
// 5 (canción) perreo desde abajo, con tejados en primer plano
shot(3.8, 'C', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .45, tongue: true, pupil: 1.2 }); const c = gc();
  cm([TX + 190, 55, 190, c.x, c.y, c.z, 46], [TX + 170, 50, 170, c.x, c.y, c.z, 44], L.k); sh(V(TX + 40, 0, 40), 160); quake(L, V(TX + 60, 2, 60), 1); },
  [[0, 'impact_soft', .5]]);
// 6 «tanzt jeder.»: en la parada del bus un señor con maletín baila; los que esperan también
shot(4.57, 'S', null, L => { strasse(L, 'day'); const X0 = 120; clearNear(X0, 24, -21, 21);
  dput(EX[3], X0, SW, -15, 0, 'savage', L, 0, { off: 1.3, expr: 'happy' }); crowdDance(L, EX.slice(16, 20), [[X0 - 5, -17.5, .3], [X0 + 5, -17.5, -.3], [X0 - 8, -14, .4], [X0 + 8, -14.5, -.4]], { y: SW });
  const p = EX[3].root.position; cm([p.x + 2, 5.6, p.z + 14, p.x, 3.6, p.z, 46], [p.x - 1, 5.2, p.z + 11, p.x, 3.8, p.z, 44], L.k); sh(V(X0, 0, -15), 26); },
  [[0, 'city_day', .4], [.3, 'steps', .3], [.9, 'car_pass', .3]]);
// 7 «Und zwar so viel,»: la calle entera baila, plano alto
shot(5.98, 'W', null, L => { strasse(L, 'day'); const X0 = 200; clearNear(X0, 24, -21, 21);
  crowdDance(L, EX.slice(0, 22), grid(X0 - 12, X0 + 12, -10, 10, 6, 4, 0, 1, 7), {});
  cm([X0 - 4, 16, 16, X0, 1, -4, 56], [X0 + 4, 15, 15, X0, 1, -4, 54], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'crowd_murmur', .4], [.4, 'footsteps_group', .4]]);
// 8 «dass sogar ES uns nachmacht.»: una chica baila delante; detrás de los tejados ES hace EXACTAMENTE el mismo paso
shot(7.1, 'I', 'slow', L => { strasse(L, 'day'); const X0 = 260; clearNear(X0, 24, -21, 21); const t = L.T - 7.1;
  dput(EX[1], X0 - 2, 0, 6, .25, 'savage', L, 7.1, { expr: 'happy' });
  giant(X0 + 6, 0, -100, 7.5, -.1, 'savage', t * .95, { jaw: .2, pupil: 1.3 });
  cm([X0 - 4, 5, 16, X0 + 1, 20, -50, 62], [X0 - 3, 5.2, 14.5, X0 + 1, 22, -50, 60], L.k); sh(V(X0, 0, 0), 40); },
  [[.1, 'mystery_tone', .5]]);
// 9 «Denn wenn ihm langweilig wird,»: el ojo enorme se cierra a medias, aburrido, por encima de los tejados
shot(8.71, 'F', null, L => { talS(L); const k = clamp(L.lt / .9); const M = giant(TX, 0, -10, 9, 0, null, L.T, { jaw: .05, pupil: .9, blink: lerp(.1, .55, k), look: [0, -.3] }, { pose: { headX: .15, headZ: .12, aLx: .2, aRx: .2, aLz: .15, aRz: .15 } }); const e = eyeW();
  cm([e.x + 4, e.y - 6, e.z + 75, e.x, e.y - 3, e.z, 40], [e.x + 2, e.y - 5, e.z + 62, e.x, e.y - 3, e.z, 38], L.k); sh(V(TX, 0, 40), 120); },
  [[0, 'yawn_low', .5], [.5, 'clock_tick', .4]]);
// 10 «bekommt es Hunger.»: abre la boca de dientes de sierra; sale la lengua; la cámara se acerca de golpe
shot(9.81, 'C', 'punch', L => { talS(L); const k = clamp(L.lt / .5); giant(TX, 0, -10, 9, 0, null, L.T, { jaw: lerp(.1, 1, easeOut(k)), tongue: k > .4, pupil: lerp(1, .55, k), look: [0, -.4] }, { pose: { headX: -.1, aLx: .5, aRx: .5, aLe: .8, aRe: .8 } });
  const m = ES.jaw.getWorldPosition(V(0, 0, 0)); cm([m.x + 5, m.y + 2, m.z + 75, m.x, m.y + 4, m.z, 44], [m.x + 3, m.y + 2, m.z + 55, m.x, m.y + 4, m.z, 40], L.k); sh(V(TX, 0, 40), 120); },
  [[0, 'growl', .7], [.4, 'stomach', .5], [.9, 'gulp', .4]]);
// 11 «Deshalb tanzt hier immer irgendjemand.»: plaza del valle, el cartel TANZPLAN; un panadero baila al lado mirando el reloj
shot(11.52, 'S', null, L => { talS(L); const P = V(TX + 10, 0, 30); show(PLAN, P.x, 0, P.z, -.2, 1);
  dput(EX[4], P.x + 7, 0, P.z + 3, -.4, 'dackel', L, 11.52, { expr: 'happy' }); dput(EX[9], P.x - 7, 0, P.z + 4, .4, 'zahnarzt', L, 11.52, { off: .8 });
  cm([P.x - 3, 10, P.z + 30, P.x, 9, P.z, 48], [P.x - 1, 10, P.z + 24, P.x, 9, P.z, 46], L.k); sh(P, 40); },
  [[0, 'clock_tick', .5], [.5, 'pencil', .3]]);
// 12 «irgendjemand.» primer plano del TANZPLAN: las horas aparecen una a una
shot(12.6, 'Z', 'punch', L => { talS(L); const P = V(TX + 10, 0, 30); show(PLAN, P.x, 0, P.z, -.2, 1);
  dput(EX[4], P.x + 7, 0, P.z + 3, -.4, 'dackel', L, 11.52, { expr: 'happy' });
  const t = V(P.x + Math.sin(-.2) * .3, 9.3, P.z + .3); cm([t.x + 1.5, t.y + .4, t.z + 14, t.x, t.y, t.z, 40], [t.x + .5, t.y + .2, t.z + 11, t.x, t.y, t.z, 38], L.k); sh(P, 30);
  ['05:00', '08:00', '12:00', '20:00', '02:00'].forEach((h, i) => { if (L.lt > i * .16) badge('num', h, W * (.3 + (i % 2) * .4), H * (.2 + i * .05), (L.lt - i * .16) / .2, 1, .55); }); },
  [[0, 'stamp', .5], [.16, 'pop', .4], [.32, 'pop', .4], [.48, 'pop', .4], [.64, 'pop', .4]]);
// 13 «Den ganzen Tag.»: mediodía en la plaza con la fuente; todos bailan al sol
shot(13.59, 'W', null, L => { talS(L, 'noon'); const C = V(TX + 40, 0, 40);
  crowdDance(L, EX.slice(0, 18), grid(C.x - 22, C.x + 6, C.z + 6, C.z + 22, 6, 3, -.4, 1.2, 9), {});
  cm([C.x - 30, 14, C.z + 50, C.x - 8, 4, C.z + 10, 50], [C.x - 22, 13, C.z + 46, C.x - 8, 4, C.z + 10, 48], L.k); sh(C, 50); },
  [[0, 'fountain', .5], [.2, 'birds', .4], [.4, 'kids_laugh', .3]]);
// 14 «Und die ganze Nacht.»: de noche la Nachtschicht baila bajo las farolas; detrás, el ojo de ES brilla sobre los tejados
shot(14.45, 'B', null, L => { strasse(L, 'night'); const X0 = 320; clearNear(X0, 24, -21, 21);
  crowdDance(L, SCH, [[X0 - 5, 2, .2], [X0 - 1.5, -1, 0], [X0 + 2, 1.5, -.1], [X0 + 5.5, -1.5, -.25]], { name: 'savage' });
  giant(X0 + 4, 0, -80, 8.5, 0, 'savage', L.T, { jaw: .2, pupil: 1.4 }); ES.eye.children[0].material.emissiveIntensity = 1.6;
  POST.push(() => { ES.eye.children[0].material.emissiveIntensity = .35; });
  cm([X0, 5.5, 16, X0 + 2, 34, -50, 62], [X0, 5.8, 14, X0 + 2, 36, -50, 60], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'crickets', .5], [.2, 'owl', .4], [.6, 'wind_night', .3]]);
// 15 «Sogar der Schiedsrichter.»: estadio; primer plano del árbitro con el silbato en la boca
shot(16.02, 'R', null, L => { stadionS(L, 'day'); const R = V(SDX + 3, 0, -20); pose(schiri, R.x, 0, R.z, -.1, L, { aRx: 2.0, aRz: -.4, aRe: 2.1, aLx: .2, aLz: .15, headX: -.05 }, 'determined', { mouth: 'o' });
  crowdDance(L, EX.slice(20, 24), [[SDX - 30, -6, 1.2], [SDX - 33, 0, 1.2], [SDX - 36, 6, 1.2], [SDX - 30, 8, 1.2]], { y: 3 });
  onFace(schiri, 6, 0, .4, 40, L.k, 4.6); sh(R, 30); },
  [[0, 'crowd_murmur', .5], [.3, 'whistle', .6]]);
// 16 «Mitten im Elfmeter.»: el balón en el punto de penalti; el delantero coge carrerilla… y el árbitro ya mueve la cadera
shot(17.56, 'C', 'punch', L => { stadionS(L, 'day'); const k = clamp(L.lt / .9); show(BALL, SDX, .8, -24, 0, 1.6);
  walk(EX[5], L, SDX + 4, -10, PI + .3, 3.2, 1, { expr: 'determined' }); dput(schiri, SDX - 5, 0, -18, .6, 'savage', L, 17.56, { expr: 'happy', off: 0 });
  pose(EX[6], SDX, 0, -34, 0, L, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, crouch: .4, lLk: .5, lRk: .5 }, 'determined');
  cm([SDX + 10, 3, -6, SDX - 1, 2, -26, 46], [SDX + 7, 2.6, -10, SDX - 1, 2, -26, 44], L.k); sh(V(SDX, 0, -22), 30); },
  [[0, 'whistle_inno', .5], [.2, 'run_grass', .4]]);
// 17 (canción «savage») el árbitro baila delante de la portería: de frente
shot(18.56, 'G', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' }); show(BALL, SDX - 3, .8, -24, 0, 1.6);
  pose(EX[6], SDX, 0, -34, 0, L, { aLx: .3, aRx: .3, aLz: .3, aRz: .3 }, 'confused', { mouth: 'o' });
  onBody(schiri, 9, 0, .1, 42, L.k, 7.6, .2, 2.7); sh(R, 30); }, []);
// 18 (canción) vuelta lateral: el delantero se rasca la cabeza y el portero se pone a bailar también
shot(19.8, 'S', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' }); show(BALL, SDX - 3, .8, -24, 0, 1.6);
  pose(EX[5], SDX + 7, 0, -14, -2.4, L, 'hands_head', 'confused', { mouth: 'o' }); dput(EX[6], SDX - 1, 0, -33, 0, 'dackel', L, 19.8, { expr: 'happy' });
  onBody(schiri, 11, -.7, .14, 44, L.k, 10, -.35, 2.7); sh(R, 30); }, []);
// 19 (canción) plano abierto: la grada entera baila con él
shot(21.0, 'W', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' });
  crowdDance(L, EX.slice(8, 26), grid(SDX - 42, SDX - 27, -16, 16, 3, 6, 1.4, .6, 11).map(([x, z, r], i) => [x, z, r]), { y: 0 });
  dput(EX[6], SDX - 1, 0, -33, 0, 'dackel', L, 19.8, { expr: 'happy' });
  cm([SDX + 28, 14, 10, SDX - 6, 3, -20, 50], [SDX + 24, 12, 4, SDX - 6, 3, -20, 48], L.k); sh(V(SDX - 10, 0, -15), 50); }, []);
// ---------- b: el Metzger, los dentistas, la Weststadt y el Dackel (22,5 – 44 s) ----------
// 20 «Denn letztes Jahr hat der Metzger»: Bruno baila detrás del mostrador cortando salchichas al ritmo; una clienta baila también
shot(22.52, 'W', null, L => { metzS(L); dput(bruno, MZX, 0, 10, 0, 'savage', L, 20.0, { expr: 'happy' }); dput(EX[2], MZX - 7, 0, 12, .3, 'dackel', L, 21);
  cm([MZX + 3, 7, 21, MZX, 4.5, 8, 50], [MZX + 2, 6.8, 19.5, MZX, 4.5, 8, 48], L.k); sh(V(MZX, 0, 0), 30); },
  [[0, 'counter_fast', .4], [.3, 'cash_reg', .4]]);
// 21 «einen einzigen Song lang aufgehört.»: se para, se seca el sudor y se apoya en el mostrador, rendido
shot(23.8, 'S', null, L => { metzS(L); const b = pose(bruno, MZX, 0, 10, 0, L, [[0, { aRx: 2.0, aRz: -.4, aRe: 2.2, aLx: .3 }], [.6, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .35, headX: .3 }]], 'tired', { mouth: 'o' }); sweat(b, L.T, 2);
  badge('gold', '1 SONG', W / 2, H * .22, L.lt / .3, 1, .9); notes(hp(b).add(V(0, 2, 0)), L.T, 3, .6);
  onFace(bruno, 6.5, .5, -.8, 42, L.k, 5.2); sh(V(MZX, 0, 0), 30); },
  [[0, 'sigh', .6], [.4, 'record_scratch', .5]]);
// 22 «aufgehört.»: plano medio, él sentado en un taburete abanicándose; detrás, la ventana del fondo… vacía
shot(24.9, 'Z', null, L => { metzS(L); sit(bruno, MZX + 1, 3.2, 9, 0, L, { aRx: 1.6, aRz: -.3, aRe: 1.4 + Math.sin(L.T * 14) * .4, aLx: .2, headX: .1 }); cara(bruno, L.T, { expr: 'tired', eyes: 'half', mouth: 'flat' });
  cm([MZX + 3, 8, 21, MZX, 7, -6, 50], [MZX + 2, 8, 19.5, MZX, 7.5, -6, 48], L.k); sh(V(MZX, 0, -6), 30); },
  [[0, 'cloth', .4], [.5, 'clock_tick', .5]]);
// 23 «Und prompt wurde ihm langweilig.»: golpe: el OJO de ES llena la ventana detrás de Bruno; él se gira aterrado
shot(25.93, 'C', 'punch', L => { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: .8, blink: .45, look: [0, -.2] });
  pose(bruno, MZX + 1, 0, 9, -.2, L, 'shock', 'shock', { mouth: 'grimace' });
  cm([MZX + 2, 7, 21, MZX, 10, -20, 56], [MZX + 1, 7.2, 19.5, MZX, 10.5, -20, 54], L.k); sh(V(MZX, 0, -6), 34); },
  [[0, 'braam_short', .6], [.3, 'gasp_old', .6]]);
// 24 «langweilig.»: zoom lento al ojo aburrido: el párpado baja, la pupila se encoge
shot(26.91, 'F', 'slow', L => { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: lerp(.8, .45, L.k), blink: lerp(.45, .6, L.k), look: [0, -.2] });
  cm([MZX, 14, 6, MZX, 15, -26, 46], [MZX, 14.6, -6, MZX, 15, -26, 44], L.k); sh(V(MZX, 0, -10), 30); },
  [[0, 'heartbeat', .5]]);
// 25 «Darum tanzen sogar die Zahnärzte.»: consulta; el dentista con sus gafas-lupa sonríe y empieza a mover los hombros
shot(27.82, 'I', null, L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); const c = dput(arzt, ZAX + 3, 0, 4, -.5, 'zahnarzt', L, 27.82, { expr: 'happy', tempo: .7 });
  onFace(arzt, 6, .3, .6, 42, L.k, 5); sh(V(ZAX, 0, 0), 26); },
  [[0, 'room_tone', .4], [.3, 'servo', .4]]);
// 26 «Zahnärzte.»: el paciente en el sillón, la ayudante con la bandeja; los dos dentistas mueven la cadera
shot(28.9, 'S', null, L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); sit(EX[13], ZAX - .6, 3.4, -.6, -.4, L, { lean: -.5, headX: -.2, aLx: .15, aRx: .15, aLz: .25, aRz: .25 }); cara(EX[13], L.T, { expr: 'worried', mouth: 'o' });
  dput(arzt, ZAX + 3.6, 0, 4, -.9, 'zahnarzt', L, 27.82, { expr: 'happy' }); dput(helf, ZAX - 5, 0, 4, .7, 'zahnarzt', L, 28.2, { expr: 'happy' }); show(MONI, ZAX - 6, 9, -8, .5);
  cm([ZAX + 2, 8, 16, ZAX + .5, 4.5, 2, 56], [ZAX + 1.5, 7.8, 15, ZAX + .5, 4.5, 2, 54], L.k); sh(V(ZAX, 0, 0), 26); },
  [[0, 'beep', .3], [.5, 'beep', .3]]);
// 27 «Mitten beim Bohren.»: primer plano: el taladro zumba junto a la boca abierta del paciente, que mira con ojos como platos
shot(29.86, 'Z', 'punch', L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); const p = sit(EX[13], ZAX - .6, 3.4, -.6, -.4, L, { lean: -.5, headX: -.2, aLx: .15, aRx: .15, aLz: .25, aRz: .25 }); cara(EX[13], L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  const a = pose(arzt, ZAX + 3.2, 0, 2.4, -1.1, L, { aRx: 1.4, aRz: -.4, aRe: .9, lean: .3, headX: .3 }, 'happy', { mouth: 'smile' }); attach(DRILL, a.aR.hand, [0, -.5, .3], [0, PI / 2, 0], 1); DRILL.rotation.z = Math.sin(L.T * 60) * .02;
  const h = hp(EX[13]); cm([h.x - 1, h.y + 4, h.z + 12, h.x + 2.4, h.y + .5, h.z, 48], [h.x - .6, h.y + 3.6, h.z + 10.5, h.x + 2.4, h.y + .5, h.z, 46], L.k); sh(V(ZAX, 0, 0), 20); },
  [[0, 'drill', .6], [.2, 'gasp', .5]]);
// 28 (canción) el dentista baila de frente con el taladro en la mano; la ayudante detrás
shot(31.08, 'R', null, L => { zahnS(L); show(DCHAIR, ZAX - 6, 0, -4, .4); const c = dput(arzt, ZAX + 1, 0, 2, 0, 'zahnarzt', L, 31.08, { expr: 'happy' });
  dput(helf, ZAX - 5, 0, -3, .2, 'zahnarzt', L, 31.08, { off: .4 }); onBody(arzt, 10, 0, .1, 44, L.k, 8.6, .15, 2.7); sh(V(ZAX, 0, 0), 26); }, []);
// 29 (canción) de lado: el monitor marca 72 y el paciente mueve la cabeza al ritmo
shot(32.4, 'G', null, L => { zahnS(L); show(DCHAIR, ZAX - 6, 0, -4, .4); sit(EX[13], ZAX - 6.6, 3.4, -4.6, .4, L, { lean: -.5, headX: -.2 + Math.sin(L.T * 10) * .15, headZ: Math.sin(L.T * 5) * .2, aLx: .6, aRx: .6 }); cara(EX[13], L.T, { expr: 'happy', mouth: 'smile' });
  dput(arzt, ZAX + 1, 0, 2, -.3, 'zahnarzt', L, 31.08, { expr: 'happy' }); show(MONI, ZAX - 11, 8, -9, .6);
  onBody(arzt, 12, -.9, .16, 46, L.k, 11, -.6, 2.4); sh(V(ZAX - 3, 0, 0), 26); }, []);
// 30 (canción) contrapicado: dentista y ayudante bailando juntos
shot(33.7, 'W', null, L => { zahnS(L); dput(arzt, ZAX + 2.5, 0, 1, -.25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(helf, ZAX - 2.5, 0, 1, .25, 'zahnarzt', L, 31.08, { expr: 'happy' });
  cm([ZAX, 2.2, 12, ZAX, 5, 0, 52], [ZAX, 2.6, 10.5, ZAX, 5, 0, 50], L.k); sh(V(ZAX, 0, 0), 26); }, []);
// 31 (canción) el paciente se levanta y se une al baile
shot(35.0, 'S', null, L => { zahnS(L); dput(arzt, ZAX + 3.5, 0, 1, -.25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(helf, ZAX - 3.5, 0, 1, .25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(EX[13], ZAX, 0, 3, 0, 'savage', L, 35.0, { expr: 'happy' });
  cm([ZAX - 3, 8, 14, ZAX, 4, 0, 50], [ZAX + 2, 8, 12.5, ZAX, 4, 0, 48], L.k); sh(V(ZAX, 0, 0), 26); }, []);
// 32 «Früher hatten wir nämlich mal eine Weststadt.»: el cartel WESTSTADT torcido entre escombros
shot(36.29, 'F', null, L => { talS(L); const P = V(TX - 300, 0, 60); show(WEST, P.x, 0, P.z, .3, 1.3);
  cm([P.x + 6, 9, P.z + 22, P.x, 11, P.z, 46], [P.x + 3, 10, P.z + 17, P.x, 11.5, P.z, 44], L.k); sh(P, 40); },
  [[0, 'wind', .5], [.3, 'metal_creak', .5]]);
// 33 «Weststadt.»: desde el aire: donde había casas solo quedan HUELLAS gigantes
shot(37.3, 'Z', 'slow', L => { talS(L); const P = V(TX - 300, 0, -20);
  cm([P.x + 80, 260, P.z + 220, P.x, 0, P.z - 10, 50], [P.x + 60, 220, P.z + 170, P.x, 0, P.z - 10, 48], L.k); sh(P, 260); },
  [[0, 'wind_howl', .4]]);
// 34 «Und sogar der Dackel tanzt.»: en la acera, el Dackel Otto (con pañuelo) mira a cámara y menea el rabo
shot(38.44, 'I', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); pose(otto, X0, SW, -15, 0, L, { aLx: .4, aRx: .4, headZ: Math.sin(L.T * 3) * .15 }, 'happy', { mouth: 'open_smile' }); otto.tail.rotation.y = Math.sin(L.T * 16) * .6;
  walk(EX[7], L, X0 + 8, -17, -PI / 2, 1, 2, { expr: 'happy' });
  cm([X0 + 1, 4.5, -3, X0, 2.6, -15, 44], [X0 + .5, 4.2, -5, X0, 2.6, -15, 42], L.k); sh(V(X0, 0, -15), 26); },
  [[0, 'bark', .5], [.6, 'city_day', .4]]);
// 35 (canción) Otto baila en la acera, de frente
shot(39.97, 'W', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, 0, 'dackel', L, 39.97, { expr: 'happy' });
  cm([X0 - 1, 4.6, 0, X0, 2.5, -15, 46], [X0 + 1, 4.4, -2, X0, 2.5, -15, 44], L.k); sh(V(X0, 0, -15), 26); }, []);
// 36 (canción) la dueña y los que pasan se ponen a bailar con él
shot(41.3, 'S', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, 0, 'dackel', L, 39.97, { expr: 'happy' });
  crowdDance(L, [EX[7], EX[13], EX[14]], [[X0 - 4.5, -16.5, .3], [X0 + 4.5, -16.5, -.3], [X0 + 7, -13.5, -.5]], { y: SW, name: 'dackel' });
  cm([X0 + 1, 7, 6, X0, 3, -15, 50], [X0 - 1, 6.5, 3, X0, 3, -15, 48], L.k); sh(V(X0, 0, -15), 30); }, []);
// 37 (canción) contrapicado de Otto con el rabo a toda velocidad
shot(42.6, 'R', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, .2, 'dackel', L, 39.97, { expr: 'happy' });
  const p = otto.root.position; cm([p.x + 2.4, 1.4, p.z + 7, p.x, 3, p.z, 50], [p.x + 1.6, 1.6, p.z + 6, p.x, 3, p.z, 48], L.k); sh(V(X0, 0, -15), 20); }, []);
// ---------- c: Opa y los cuatro bailes, la promesa, el funeral, ES bosteza (44 – 67,6 s) ----------
// 38 «Opa hat mir»: el salón de Opa; él baila con su gorra y Leo lo mira con los ojos brillantes
shot(44.02, 'W', null, L => { stubeS(L); dput(opa, OSX - 1.5, 0, 2, .25, 'savage', L, 44.02, { expr: 'happy' }); pose(leo, OSX + 1.7, 0, 3.4, -.5, L, { aLx: .3, aRx: .3, headX: -.1 }, 'happy', { mouth: 'open_smile' });
  cm([OSX, 5.2, 17, OSX, 3.4, 2, 46], [OSX, 5, 15.5, OSX, 3.4, 2, 44], L.k); sh(V(OSX, 0, 0), 30); },
  [[0, 'room_tone', .4], [.3, 'laugh_old', .4]]);
// 39 «alle vier Tänze beigebracht.»: los dos bailan a la vez; aparecen 1, 2, 3, 4
shot(45.1, 'S', null, L => { stubeS(L); dput(opa, OSX - 1.6, 0, 2, .3, ['savage', 'zahnarzt', 'dackel', 'rightfoot'][Math.min(3, Math.floor(L.lt / .37))], L, 45.1, { expr: 'happy' });
  dput(leo, OSX + 1.6, 0, 2, -.3, ['savage', 'zahnarzt', 'dackel', 'rightfoot'][Math.min(3, Math.floor(L.lt / .37))], L, 45.1, { expr: 'happy', off: .1 });
  for (let i = 0; i < 4; i++) if (L.lt > i * .35) badge('num', String(i + 1), W * (.2 + i * .2), H * .2, (L.lt - i * .35) / .2, 1, .8);
  cm([OSX, 5.2, 17, OSX, 3.4, 2, 46], [OSX, 5, 15.5, OSX, 3.4, 2, 44], L.k); sh(V(OSX, 0, 0), 30); },
  [[0, 'pop', .5], [.35, 'pop', .5], [.7, 'pop', .5], [1.05, 'pop', .5]]);
// 40 «Und dazu einen fünften.»: Opa se agacha y se lo susurra al oído; un «5» dorado brilla entre los dos
shot(46.56, 'I', null, L => { stubeS(L); pose(opa, OSX - 1.6, 0, 3, .9, L, { lean: .25, aRx: 1.9, aRz: -.5, aRe: 2.0, headX: .1 }, 'warm', { mouth: 'o' }); pose(leo, OSX + 1.6, 0, 3, -.9, L, { headZ: -.15 }, 'shock', { mouth: 'o' });
  badge('gold', '5', W / 2, H * .3, L.lt / .3, 1, 1.4);
  cm([OSX, 5.8, 15, OSX, 4.4, 3, 46], [OSX, 5.6, 13.5, OSX, 4.4, 3, 44], L.k); sh(V(OSX, 0, 0), 24); },
  [[0, 'whisper', .6], [.2, 'sparkle', .5]]);
// 41 «Aber den durfte ES niemals sehen.»: al atardecer, sobre los tejados, ES gira la cabeza hacia cámara: el ojo brilla
shot(47.92, 'C', 'punch', L => { talS(L, 'dusk'); const k = clamp(L.lt / .8); giant(TX, 0, -10, 9, 0, null, L.T, { jaw: .1, pupil: lerp(1, .6, k), look: [lerp(-.6, 0, k), 0] }, { pose: { headY: lerp(.7, 0, easeOut(k)), aLx: .2, aRx: .2, aLz: .2, aRz: .2 } });
  ES.eye.children[0].material.emissiveIntensity = 1.2; POST.push(() => { ES.eye.children[0].material.emissiveIntensity = .35; });
  const e = eyeW(); cm([e.x + 6, e.y - 18, e.z + 120, e.x, e.y - 6, e.z, 40], [e.x + 4, e.y - 14, e.z + 96, e.x, e.y - 5, e.z, 38], L.k); sh(V(TX, 0, 40), 160); },
  [[0, 'braam_short', .6], [.3, 'creepy_ting', .5]]);
// 42 «sehen.»: Opa se lleva el dedo a los labios: «PSST!»
shot(49.0, 'F', null, L => { stubeS(L); pose(opa, OSX, 0, 3, 0, L, { aRx: 1.5, aRz: -.55, aRe: 2.05, headX: .05 }, 'sus', { mouth: 'o' }); bubble(opa, 'PSST!', L.lt / .3, 1.8);
  onFace(opa, 5.5, .3, .5, 42, L.k, 4.6); sh(V(OSX, 0, 0), 24); },
  [[0, 'shh', .6]]);
// 43 «Das musste ich ihm versprechen.»: primerísimo plano: el meñique de Leo engancha el de Opa
shot(50.14, 'Z', null, L => { stubeS(L); pose(opa, OSX - 1.7, 0, 3, PI / 2, L, { aRx: 1.25, aRz: -.15, aRe: .5, headX: .2 }, 'warm', { mouth: 'smile' }); pose(leo, OSX + 1.7, 0, 3, -PI / 2, L, { aLx: 1.35, aLz: -.1, aLe: .4, headX: -.2 }, 'determined', { mouth: 'flat' });
  const a = wpos(opa.aR.hand), b = wpos(leo.aL.hand), c = a.clone().lerp(b, .5); cm([c.x + .3, c.y + 1.4, c.z + 5.6, c.x, c.y + .2, c.z, 42], [c.x + .2, c.y + 1.2, c.z + 4.4, c.x, c.y + .2, c.z, 40], L.k); sh(c, 16); },
  [[.2, 'hug', .5], [.6, 'sparkle', .4]]);
// 44 «Doch dann, an einem Freitag,»: puerta del cementerio; gente de negro entra; cartel FREITAG
shot(51.49, 'B', null, L => { friedS(L, 'day'); const G0 = V(FHX, 0, 25); crowdBox(L, FHX - 8, FHX + 8, 30, 44, 6, 3, { list: EX.slice(0, 6), mode: 'walk', dir: PI, ry: PI, speed: 2, expr: 'sad' });
  badge('tag', 'FREITAG', W / 2, H * .18, L.lt / .3, 1, 1);
  cm([FHX + 4, 7, 60, FHX, 9, 22, 50], [FHX + 2, 7, 54, FHX, 9, 22, 48], L.k); sh(G0, 40); },
  [[0, 'bell_far', .6], [.4, 'gravel_steps', .4]]);
// 45 «ist Opa gestorben.»: Leo, solo, delante del ataúd con la gorra de Opa; cae una lágrima
shot(52.9, 'S', null, L => { friedS(L, 'day'); const l = pose(leo, FHX + .5, 0, 1, PI, L, { headX: .3, aLx: .1, aRx: .1 }, 'cry', { mouth: 'flat' }); tears(l, L.T, 0);
  cm([FHX + 1.2, 5.4, -6, FHX + .5, 4, 1, 44], [FHX + 1, 5.2, -4.8, FHX + .5, 4, 1, 42], L.k); sh(V(FHX, 0, -4), 24); },
  [[0, 'sad_tone', .6], [.5, 'sniff', .5]]);
// 46 «Die ganze Stadt kam.»: plano general: el cementerio lleno de gente con paraguas negros al sol
shot(54.51, 'W', null, L => { friedS(L, 'day'); pose(leo, FHX + .5, 0, 1, PI, L, { headX: .3 }, 'sad');
  crowdBox(L, FHX - 22, FHX + 22, 6, 26, 24, 5, { list: EX.slice(0, 24), mode: 'look', face: V(FHX, 3, -7), expr: 'sad', mouth: 'flat' });
  cm([FHX + 8, 22, -26, FHX, 2, 12, 52], [FHX + 5, 20, -22, FHX, 2, 12, 50], L.k); sh(V(FHX, 0, 10), 50); },
  [[0, 'crowd_murmur', .4], [.4, 'birds', .3]]);
// 47 «Sogar die Nachtschicht.»: los de la Nachtschicht, con casco en la mano y chaleco reflectante
shot(55.82, 'R', null, L => { friedS(L, 'day'); SCH.forEach((c, i) => pose(c, FHX - 6 + i * 4, 0, 14 + (i % 2), PI + (i - 1.5) * .1, L, { aRx: .9, aRz: -.5, aRe: 1.6, headX: .2 }, 'sad', { mouth: 'flat' }));
  cm([FHX - 1, 6, 2, FHX, 4.5, 15, 50], [FHX, 5.6, 4, FHX, 4.5, 15, 48], L.k); sh(V(FHX, 0, 14), 24); },
  [[0, 'radio_chatter', .3], [.5, 'sigh', .4]]);
// 48 «Das mit deinem Opa tut mir so leid.»: una vecina le pone la mano en el hombro a Leo
shot(56.96, 'S', null, L => { friedS(L, 'day'); const w = pose(EX[1], FHX - 1.4, 0, 2.6, PI - .35, L, { aLx: 1.4, aLz: -.6, aLe: .4, headX: .2 }, 'sad', { mouth: kitLips(L.T, spoken(56.9, 58.7)) || 'flat' });
  pose(leo, FHX + 1.2, 0, 1.6, PI + .3, L, { headX: .25 }, 'sad', { mouth: 'flat' });
  cm([FHX, 5.6, -10, FHX, 4.2, 2, 46], [FHX, 5.4, -8.5, FHX, 4.2, 2, 44], L.k); sh(V(FHX, 0, 2), 24); },
  [[0, 'cloth', .4]]);
// 49 «Moment mal.»: golpe: la cara de Leo se queda helada
shot(58.91, 'C', 'punch', L => { friedS(L, 'day'); pose(leo, FHX + .8, 0, 1.6, PI, L, { headX: -.05, aLx: .4, aRx: .4 }, 'shock', { eyes: 'wide', mouth: 'o' });
  const h = hp(leo); cm([h.x + .6, h.y + 1, h.z - 5.2, h.x, h.y + .5, h.z, 40], [h.x + .4, h.y + .9, h.z - 4.2, h.x, h.y + .5, h.z, 38], L.k); sh(V(FHX, 0, 2), 20); },
  [[0, 'freeze', .6], [.1, 'heartbeat', .5]]);
// 50 «Wer tanzt gerade?»: plano alto: NADIE baila; todos quietos, cabizbajos
shot(59.69, 'W', null, L => { friedS(L, 'day'); pose(leo, FHX + .5, 0, 1, PI + Math.sin(L.T * 4) * .6, L, { headX: -.1 }, 'shock', { mouth: 'o' });
  crowdBox(L, FHX - 22, FHX + 22, 6, 26, 24, 5, { list: EX.slice(0, 24), mode: 'still', face: V(FHX, 3, -7), expr: 'sad', mouth: 'flat' });
  cm([FHX, 30, -24, FHX, 0, 12, 52], [FHX, 28, -20, FHX, 0, 12, 50], L.k); sh(V(FHX, 0, 10), 50); },
  [[0, 'silence_tick', .6], [.5, 'wind_soft', .4]]);
// 51 «Niemand.»: zoom lento: detrás de la ciudad, ES se levanta. El ojo apunta al cementerio
shot(60.71, 'Z', 'slow', L => { friedS(L, 'day'); const k = easeOut(clamp(L.lt / .7)); giant(FHX, lerp(-80, 0, k), -470, 12, 0, null, L.T, { jaw: .15, pupil: .7 }, { pose: { aLx: .2, aRx: .2, aLz: .3, aRz: .3, headX: .15 } });
  cm([FHX, 6, 40, FHX, 60, -400, 50], [FHX, 5.5, 34, FHX, 66, -400, 46], L.k); sh(V(FHX, 0, 0), 60); },
  [[0, 'rumble_far', .6]]);
// 52 «Also haben wir sofort alle vier Tänze probiert.»: pánico: todo el cementerio baila a la vez, entre los bancos
shot(61.44, 'G', null, L => { friedS(L, 'day'); crowdDance(L, EX.slice(0, 20), grid(FHX - 16, FHX + 16, 8, 24, 5, 4, PI, 1, 13).map(([x, z, r]) => [x, z, PI + (r - PI) * .3]), { expr: 'shock', mouth: 'grimace' });
  dput(leo, FHX, 0, 3, PI, 'savage', L, 61.44, { expr: 'worried', mouth: 'o' });
  cm([FHX + 3, 9, -6, FHX, 3, 14, 52], [FHX - 1, 8.5, -3, FHX, 3, 14, 50], L.k); sh(V(FHX, 0, 12), 40); },
  [[0, 'footsteps_group', .5], [.3, 'crowd_gasp', .4]]);
// 53 «probiert.»: más cerca, la Nachtschicht y los vecinos bailando muertos de miedo; ES mira al fondo
shot(62.6, 'S', null, L => { friedS(L, 'day'); crowdDance(L, [...SCH, EX[1], EX[3]], [[FHX - 7, 12, PI], [FHX - 3, 13, PI], [FHX + 1, 12, PI], [FHX + 5, 13, PI], [FHX - 5, 17, PI], [FHX + 3, 17, PI]], { expr: 'worried', mouth: 'grimace' });
  giant(FHX - 40, 0, -470, 12, .1, null, L.T, { jaw: .1, pupil: .6, blink: .3 }, { pose: { aLx: .2, aRx: .2, aLz: .3, aRz: .3 } });
  cm([FHX, 4.5, 2, FHX - 6, 20, -200, 52], [FHX + 1, 4.8, 4, FHX - 6, 22, -200, 50], L.k); sh(V(FHX, 0, 12), 40); },
  [[0, 'boot_stomp', .4]]);
// 54 «Aber ES hat nur gegähnt.»: el gran bostezo de ES (boca abierta del todo, ojo medio cerrado)
shot(64.05, 'C', 'punch', L => { friedS(L, 'day'); const k = Math.sin(clamp(L.lt / 1.4) * PI); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: k, tongue: k > .5, pupil: .7, blink: .2 + k * .5 }, { pose: { aLx: 2.6 * k, aLz: .6, aLe: .6, aRx: .3, aRz: .3, headX: -.25 * k } });
  const e = eyeW(); cm([e.x, e.y - 40, e.z + 300, e.x, e.y - 14, e.z, 30], [e.x, e.y - 36, e.z + 260, e.x, e.y - 14, e.z, 28], L.k); sh(V(FHX, 0, -400), 200); },
  [[0, 'yawn_epic', .8]]);
// 55 «Deshalb habe ich mein Versprechen gebrochen.»: Leo, serio, coge la gorra de Opa del ataúd y se la pone
shot(65.66, 'I', null, L => { friedS(L, 'day'); const k = clamp(L.lt / .9); const l = pose(leo, FHX + .6, 0, -3, 0, L, [[0, { aRx: 2.6, aRz: .2, aRe: 1.4 }], [.9, { aRx: .3, headX: -.05 }]], 'determined', { mouth: 'flat' });
  attach(OCAP, l.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  onFace(leo, 5.2, .2, .3, 42, L.k, 4.4); sh(V(FHX, 0, -3), 20); },
  [[0, 'cloth', .5], [.6, 'braam_short', .5]]);
// 56 «gebrochen.»: Leo da un paso al frente en el camino; la gente se aparta
shot(66.5, 'F', null, L => { friedS(L, 'day'); walk(leo, L, FHX, 6, 0, 2.2, 0, { expr: 'determined' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 14, FHX - 3, 12, 22, 5, 7, { list: EX.slice(0, 5), mode: 'look', face: V(FHX, 3, 8), expr: 'worried' }); crowdBox(L, FHX + 3, FHX + 14, 12, 22, 5, 8, { list: EX.slice(5, 10), mode: 'look', face: V(FHX, 3, 8), expr: 'worried' });
  cm([FHX + 2, 5, 24, FHX, 4, 8, 46], [FHX + 1, 4.8, 21, FHX, 4, 9, 44], L.k); sh(V(FHX, 0, 10), 30); },
  [[0, 'steps', .5], [.3, 'tension_low', .5]]);
// ---------- d: el quinto baile, ES lo copia, se acerca y quiere bailar con nosotros (67,6 – 90,9 s) ----------
// 57 «Rechter Fuß vor.»: primer plano de las zapatillas de Leo: el pie derecho da el primer paso del quinto baile
shot(67.64, 'Z', 'punch', L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'determined', mouth: 'flat' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  const p = leo.root.position; cm([p.x + 2.2, 1.2, p.z + 6, p.x, .9, p.z + .4, 44], [p.x + 1.6, 1.1, p.z + 5, p.x, .9, p.z + .4, 42], L.k); sh(p, 16); },
  [[0, 'boot_stomp', .5]]);
// 58 (canción «right foot creep») Leo baila el quinto baile entre la gente del funeral, que lo mira boquiabierta
shot(68.54, 'W', null, L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'determined', mouth: 'smile' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 12, FHX + 12, 0, 5, 8, 9, { list: EX.slice(0, 8), mode: 'shock', face: V(FHX, 3, 8) });
  cm([FHX - 2, 5.5, 24, FHX, 3.2, 8, 46], [FHX + 1, 5.2, 22, FHX, 3.2, 8, 44], L.k); sh(V(FHX, 0, 8), 24); }, []);
// 59 (canción) más cerca: las gafas con los dedos, sonríe con la gorra de Opa
shot(69.8, 'S', null, L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'happy', mouth: 'open_smile' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 10, FHX + 10, 0, 4, 6, 10, { list: EX.slice(8, 14), mode: 'shock', face: V(FHX, 3, 8) });
  cm([FHX + 3, 4.6, 19, FHX, 3.4, 8, 44], [FHX + 1.5, 4.4, 17.5, FHX, 3.4, 8, 42], L.k); sh(V(FHX, 0, 8), 20); }, []);
// 60 «Und plötzlich blieb ES stehen.»: ES, que iba a pisar, se queda congelado con el pie en el aire
shot(71.16, 'C', 'punch', L => { friedS(L, 'day'); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .2, pupil: 1.2 }, { pose: { lRx: .9, lRk: .9, aLx: .6, aLz: .5, aLe: .6, aRx: .4, aRz: .6, lean: -.1 } });
  pose(leo, FHX + 2.2, 0, 9, .3, L, { aLx: .3, aRx: .3, headX: -.25 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([FHX + 2, 3, 16, FHX, 40, -300, 52], [FHX + 2, 3.2, 14, FHX, 44, -300, 50], L.k); sh(V(FHX, 0, 8), 40); },
  [[0, 'freeze', .7], [.2, 'silence_tick', .5]]);
// 61 «Denn diesen Tanz hatte es noch nie gesehen.»: zoom lento al ojo: la pupila se dilata, enorme
shot(72.89, 'Z', 'slow', L => { friedS(L, 'day'); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .1, pupil: lerp(1, 2.2, easeInOut(L.k)) }, { pose: { aLx: .3, aRx: .3, aLz: .4, aRz: .4, headX: .2 } });
  const e = eyeW(); cm([e.x, e.y - 4, e.z + 90, e.x, e.y, e.z, 34], [e.x, e.y - 2, e.z + 55, e.x, e.y, e.z, 30], L.k); sh(V(FHX, 0, -400), 200); },
  [[0, 'heartbeat', .6]]);
// 62 «gesehen.»: ladea la cabeza, curioso, como un perrito
shot(74.0, 'I', null, L => { friedS(L, 'day'); const k = easeInOut(clamp(L.lt / 1)); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .25, pupil: 1.8, look: [0, .2] }, { pose: { headZ: .45 * k, headX: .1, aLx: .3, aRx: .3, aLz: .4, aRz: .4, tilt: .08 * k } });
  const c = gc(); cm([c.x + 40, c.y - 10, c.z + 280, c.x, c.y + 30, c.z, 40], [c.x + 30, c.y - 6, c.z + 250, c.x, c.y + 32, c.z, 38], L.k); sh(V(FHX, 0, -400), 200); },
  [[.2, 'question_ding', .5]]);
// 63 «Und dann hat es mich nachgemacht.»: ES empieza el quinto baile: pie derecho… en el valle, con Leo bailando delante
shot(75.59, 'W', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'rightfoot', (L.T - 75.59) * .8, { jaw: .3, pupil: 1.4 }); const c = gc();
  cm([TX + 30, 85, 300, c.x, c.y - 6, c.z, 48], [TX + 22, 80, 280, c.x, c.y - 4, c.z, 46], L.k); sh(V(TX, 0, 40), 160); quake(L, V(TX, 2, 40), .8); },
  [[0, 'boom', .5], [.6, 'thump', .5]]);
// 64 (canción «savage») ES baila feliz sobre la ciudad, con la lengua fuera
shot(77.42, 'R', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 }); const c = gc();
  cm([c.x + 10, 70, 290, c.x, c.y, c.z, 48], [c.x + 4, 64, 265, c.x, c.y, c.z, 46], L.k); sh(V(TX, 0, 40), 160); }, []);
// 65 (canción) contrapicado desde una calle: casitas a sus pies
shot(78.6, 'G', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 }); const c = gc();
  cm([TX, 12, 230, c.x, c.y + 10, c.z, 56], [TX, 10, 215, c.x, c.y + 12, c.z, 54], L.k); sh(V(TX, 0, 120), 160); quake(L, V(TX, 2, 150), .6); }, []);
// 66 (canción) la gente de la plaza baila con él y le aplaude
shot(79.8, 'S', null, L => { talS(L); giant(TX, 0, -40, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 });
  crowdDance(L, EX.slice(0, 16), grid(TX - 16, TX + 16, 50, 66, 5, 3, 0, 1.2, 15), { name: 'savage', expr: 'happy' });
  cm([TX, 8, 86, TX, 40, -40, 58], [TX, 8.5, 80, TX, 44, -40, 56], L.k); sh(V(TX, 0, 50), 80); }, []);
// 67 «Bisher hat es uns nämlich immer nur aus dem Tal nachgemacht.»: desde la colina, el pueblo baila; muy al fondo, ES copia en el valle
shot(81.14, 'W', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'zahnarzt', L.T - 81.14, { jaw: .2, pupil: 1.1 });
  crowdDance(L, EX.slice(0, 10), grid(TX - 6, TX + 6, 380, 390, 4, 3, 0, .6, 17), { name: 'zahnarzt' });
  cm([TX + 2, 14, 412, TX, 22, 0, 48], [TX + 1, 14, 406, TX, 26, 0, 46], L.k); sh(V(TX, 0, 380), 40); },
  [[0, 'wind', .4], [.5, 'birds', .3]]);
// 68 «aus dem Tal nachgemacht.»: más cerca de la gente; ES, pequeño y lejano, hace lo mismo
shot(82.6, 'F', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'zahnarzt', L.T - 81.14, { jaw: .2, pupil: 1.1 });
  crowdDance(L, EX.slice(0, 10), grid(TX - 6, TX + 6, 380, 390, 4, 3, 0, .6, 17), { name: 'zahnarzt' });
  cm([TX - 4, 6, 404, TX + 1, 16, 0, 50], [TX - 3, 6.5, 401, TX + 1, 18, 0, 48], L.k); sh(V(TX, 0, 380), 30); }, []);
// 69 «Aber für den fünften Tanz kam es näher.»: ¡PUM! un pie gigante aterriza en mitad de la calle del pueblo
shot(84.28, 'C', 'punch', L => { strasse(L, 'day'); const X0 = 230; clearNear(X0, 40, -21, 21); const k = clamp(L.lt / .25);
  giant(X0, lerp(30, 0, easeIn(k)), -2, 6, 0, null, L.T, { jaw: .3, pupil: 1.3 }, { pose: { aLx: .4, aRx: .4, aLz: .4, aRz: .4 } });
  crowdBox(L, X0 - 40, X0 - 20, -8, 8, 6, 19, { list: EX.slice(0, 6), mode: 'shock', face: V(X0, 3, -2) });
  if (L.lt > .25) quake(L, V(X0, 1, 0), 2);
  cm([X0 - 75, 6, 8, X0, 26, -2, 52], [X0 - 68, 6, 7, X0, 28, -2, 50], L.k); sh(V(X0 - 30, 0, 0), 70); },
  [[.2, 'boom', .9], [.25, 'rubble', .6], [.3, 'crowd_gasp', .5]]);
// 70 «kam es näher.»: ES se asoma por encima de los tejados y baja el ojo hacia la calle
shot(85.5, 'Z', 'slow', L => { strasse(L, 'day'); const X0 = 290; clearNear(X0, 30, -21, 21); giant(X0, 0, -58, 6.5, 0, null, L.T, { jaw: .2, pupil: 1.6, look: [0, -.5] }, { pose: { lean: .25 + .35 * easeInOut(L.k), headX: -.5, aLx: 1.0, aRx: 1.0, aLz: .6, aRz: .6, aLe: .4, aRe: .4 } });
  pose(leo, X0, 0, 8, PI + .2, L, { headX: -.5 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([X0 + 2, 3, 16, X0, 44, -50, 64], [X0 + 1.5, 3, 15, X0, 42, -50, 60], L.k); sh(V(X0, 0, -10), 60); },
  [[0, 'riser', .5], [.4, 'growl', .4]]);
// 71 «In dieser Stadt tanzt jeder.»: desde arriba: toda la calle baila… y ES, enorme, baila detrás de los tejados
shot(86.64, 'W', null, L => { strasse(L, 'day'); const X0 = -230; clearNear(X0, 30, -21, 21);
  crowdDance(L, EX.slice(0, 24), grid(X0 - 14, X0 + 14, -10, 10, 6, 4, 0, 1.2, 21), {});
  giant(X0 + 4, 0, -70, 7, 0, 'savage', L.T - 86.64, { jaw: .45, tongue: true, pupil: 1.3 });
  cm([X0, 44, 16, X0 + 2, 6, -36, 58], [X0, 42, 14, X0 + 2, 8, -36, 56], L.k); sh(V(X0, 0, -10), 70); },
  [[0, 'crowd_murmur', .4], [.4, 'cheer', .4]]);
// 72 «Und jetzt will ES mit uns tanzen.»: ES se inclina sobre los tejados y baja la mano hacia Leo, como invitándole a bailar
shot(88.6, 'Z', 'slow', L => { strasse(L, 'day'); const X0 = -280; clearNear(X0, 30, -21, 21); const k = easeInOut(clamp(L.lt / 1.6));
  giant(X0, 0, -52, 6, 0, null, L.T, { jaw: .35, pupil: 1.6, look: [0, -.5] }, { pose: { lean: .55, headX: -.6, aRx: lerp(.8, 1.7, k), aRz: .05, aRe: .1, aLx: .5, aLz: .5, aLe: .4 } });
  pose(leo, X0 + 1, 0, 8, PI + .2, L, { headX: -.5, aRx: lerp(.2, 1.5, k), aRe: .2 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([X0 + 4, 2.6, 17, X0, 36, -40, 66], [X0 + 3, 2.6, 16, X0, 34, -40, 62], L.k); sh(V(X0, 0, -10), 60); },
  [[0, 'riser', .6], [.8, 'magic_hit', .5], [1.8, 'braam', .6]]);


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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25);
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
window.DBG = { THREE, applyPose, hp, leo, bruno, ES, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, TS, FH };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: el valle: ES gigante con los brazos arriba entre casitas; la plaza llena de gente bailando; círculo rojo en ES. «WER AUFHÖRT ZU TANZEN…» / «WIRD GEFRESSEN»
// 2: la carnicería: el OJO de ES llena la ventana; Bruno, aterrado, sigue bailando. «NUR 1 SONG PAUSE…»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { talS(L, 'day'); giant(TX, 0, -10, 9, 0, 'gigante', .25, { jaw: .55, tongue: true, pupil: 1.3 });
    crowdDance(L, EX.slice(0, 20), grid(TX - 30, TX + 30, 40, 66, 6, 3, 0, 1.5, 7), {});
    const c = gc(); cam([TX + 10, 70, 290, c.x, c.y - 4, c.z], [c.x, c.y - 4, c.z], 46); cam([TX + 10, 70, 290], [c.x, c.y - 4, c.z], 46);
    finishCover(); const e = proj(eyeW()); ringMark(e[0], e[1] + 10, 150, 165);
    strokeTxt('WER AUFHÖRT', W / 2, 300, 120, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03); strokeTxt('ZU TANZEN…', W / 2, 430, 120, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03);
    strokeTxt('WIRD GEFRESSEN!', W / 2, 1560, 110, 'Lucky', ['#ff6a6a', '#d6202f'], '#3a0008', 24, .02); }
  else { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: .7, blink: .3, look: [0, -.2] }); dput(bruno, MZX + .5, 0, 7, -.15, 'savage', L, 0, { off: .9, expr: 'shock', mouth: 'grimace', eyes: 'wide' }); sweat(bruno, T, 2);
    ES.eye.children[0].material.emissiveIntensity = 1.0; cam([MZX + 1.5, 6.5, 21], [MZX, 9.5, -16], 62);
    finishCover(); ES.eye.children[0].material.emissiveIntensity = .35; const e = proj(eyeW()); ringMark(e[0], e[1], 190, 140);
    strokeTxt('NUR 1 SONG', W / 2, 280, 130, 'Lucky', ['#ffffff', '#ffe46a'], '#0e1226', 26, -.03); strokeTxt('PAUSE…', W / 2, 410, 130, 'Lucky', ['#ff6a6a', '#d6202f'], '#3a0008', 26, -.03); }
};

