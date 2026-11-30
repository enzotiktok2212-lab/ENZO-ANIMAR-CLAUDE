// NACHBARN — «In dieser Stadt husst niemand lauter als unsere Nachbarn.» Los vecinos recién casados hacen HUSS cada noche;
// alarmas, terremoto, la familia (Papa «Respekt», cojinazo de Mama, Oma «junge Liebe»); yo creo que entrenan; 8 s contra 7 horas;
// 5 camas, el alcalde rojo, «für Tischtennis?», candado; la noche más fuerte (Gartenzwerge bailando); cojo el balón, subo y abro la puerta.
// Motor: el de koenigin/wolke/namen/ebbe/schutzengel (cielo con nubes, AO, supermuestreo, sombras 4096) — nítido, bloom bajo.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, giebelHaus } from './ebwelt.js';
import { euroCoin, dynPlane, sign } from './nwelt.js';
import { rosenweg, kinderzimmer, treppenhaus, autoAlarm, zwerg, glowM } from './nbwelt.js';
import { wohnzimmer } from './zsets.js';
import { fireTruck } from './gort.js';
import { football, cake } from './hsets.js';
import { makeHuss } from './hvolk.js';
import { makePapa, makeMama, makeOma, makeMayor, makeSie, makeEr } from './gvolk.js';
import { makeExtra } from './ecast.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 90.4, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 0;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
const ENVS = skyEnvs(renderer); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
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
// Rosenweg (x = 0): calle a lo largo de z; mi casa (-30, 0), casa rosa de los vecinos (-30, 24) con fachada en x = -23, puerta (-22.8, 0, 24).
// Kronstadt (KRX) como vista aérea de la ciudad. Interiores: Wohnzimmer (WZX: sofá z = 3.2 mirando a -z, tele en z = -9.6), Kinderzimmer (KZX), Treppenhaus (THX).
const KRX = -3000, WZX = 3000, KZX = 3600, THX = 4400;
const ST = rosenweg(scene, 0);
const TVC = document.createElement('canvas'); TVC.width = 640; TVC.height = 360; const TVT = new THREE.CanvasTexture(TVC); TVT.colorSpace = THREE.SRGBColorSpace;
const WZ = wohnzimmer(scene, WZX, TVT, '#f4d8a8', '#ecc890', 0x3a6ad8), KZ = kinderzimmer(scene, KZX), TH = treppenhaus(scene, THX);
{ const wm = mat(0xf4d8a8, { roughness: .9 }); const b = box(32, 14, .4, wm, 0, WZ.g, 0, 7, 11.2); b.castShadow = b.receiveShadow = true;
  const pic = textPlane(7, 4.6, 280, 184, (c, w, h) => { c.fillStyle = '#8a5a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#bfe0ff'; c.fillRect(14, 14, w - 28, h - 28); c.fillStyle = '#4aa84a'; c.fillRect(14, h * .62, w - 28, h * .38 - 14); c.fillStyle = '#f6b8cc'; c.fillRect(w * .3, h * .35, w * .4, h * .3); c.fillStyle = '#c83a2a'; c.beginPath(); c.moveTo(w * .26, h * .36); c.lineTo(w * .5, h * .16); c.lineTo(w * .74, h * .36); c.fill(); }, .15); pic.position.set(0, 8.4, 10.95); pic.rotation.y = PI; WZ.g.add(pic);
  const cl = new THREE.Group(); cyl(1.4, 1.4, .3, mat(0xffffff), 24, cl, 0, 0, 0).rotation.x = PI / 2; cl.position.set(-8, 9.5, 10.9); WZ.g.add(cl);
  const sh = box(5, 8, 1.4, mat(0x8a5a2a), .1, WZ.g, 9, 4, 10.3); }
const SETS = { ST: ST.g, WZ: WZ.g, KZ: KZ.g, TH: TH.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeHuss(scene), papa = makePapa(scene), mama = makeMama(scene), oma = makeOma(scene), er = makeEr(scene), sie = makeSie(scene), mayor = makeMayor(scene);
kitFace(ich, 'kid'); kitFace(papa, 'mustache'); kitFace(mama, 'girl'); kitFace(oma, 'girl'); kitFace(er, 'hero'); kitFace(sie, 'girl'); kitFace(mayor, 'mustache');
const EXS = Array.from({ length: 18 }, (_, i) => { const c = makeExtra(scene, i + 3); kitFace(c, ['girl', 'plain', 'kid', 'hero', 'girl', 'mustache', 'kid', 'plain'][i % 8]); return c; });
const MAIN = [ich, papa, mama, oma, er, sie, mayor];
const POOL = [...MAIN, ...EXS];
const CR = EXS;
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const COINS = Array.from({ length: 40 }, () => P_(euroCoin(scene, 1)));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8d0c4, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const CONF = Array.from({ length: 60 }, (_, i) => P_(new THREE.Mesh(new THREE.PlaneGeometry(.35, .5), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x3a7ad8, 0xff4a8a, 0x8ad84a][i % 5], side: THREE.DoubleSide }))));
const FACES = [];
function clearFaces() {}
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; if (c.belly) c.belly.scale.set(1, 1, 1); }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const l of ST.LAMPS) l.userData.lamp.material.emissiveIntensity = .15; ST.BW.material.emissiveIntensity = 0; ST.ZW.forEach(z => { z.position.copy(z.userData.base); z.rotation.set(0, z.userData.ry, 0); }); ST.BK.forEach(b => b.rotation.z = 0); TH.DOOR.rotation.y = 0; TH.LP.intensity = 0; TH.LA.intensity = 0; KZ.LL.intensity = 0; WZ.LL.intensity = 60;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0; resetSets();
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .3; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.16); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .62; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 0; BW = 0; BLOOMMAX = .16; day(); }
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
function tod(t = 'day', fill = 26) { if (t === 'night') night(fill); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else day(t); }
// la calle; o.huss = 0..1 brillo de las ventanas rosas (de noche)
function strasseS(L, t = 'day', o = {}) { use('ST'); tod(t); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = t === 'night' ? 2.6 : 1.6); ST.BW.material.emissiveIntensity = (o.huss ?? (t === 'night' ? .6 : 0)) * 2.4; }
// salón: o.tv = clave del dibujo de la tele; luz de la tele
function wohnS(L, o = {}) { use('WZ'); inside(o.h ?? .95, o.fill ?? 30); lp(0, WZX, 11, 4, 40, 0xffe0b0, 40); lp(1, WZX, 6, -6, 30, 0x9ac8ff, 30); tvDraw(o.tv ?? 'show', L.T, o.vol ?? 0); }
function kinderS(L, o = {}) { use('KZ'); inside(o.h ?? .7, o.fill ?? 22); KZ.LL.intensity = 70; lp(0, KZX - 9, 7, -8, 40, 0xffd8a0, 30); lp(1, KZX + 5, 9, -6, 25, 0x8ab0ff, 30); KZ.setClock(o.clock ?? '23:00'); }
function treppeS(L, o = {}) { use('TH'); inside(o.h ?? .55, o.fill ?? 18); TH.LA.intensity = 60; lp(0, THX, 10, 6, 30, 0xffd0b0, 40); }
let RS = []; function resetSets() { for (const f of RS) f(); }
let TVK = ''; function tvDraw(k, T, vol = 0) { const key = k + '|' + Math.round(vol * 10) + '|' + (k === 'vol' ? Math.floor(T * 8) : 0); if (key === TVK) return; TVK = key; const c = TVC.getContext('2d'), w = 640, h = 360;
  if (k === 'vol') { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a1a5a'); g.addColorStop(1, '#ff5a8a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(w / 2, h * .62, 70, PI, 0); c.fill();
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(60, 40, w - 120, 70); c.fillStyle = '#fff'; c.font = `700 46px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LAUTSTÄRKE', w / 2, 76);
    const n = 20, on = Math.round(vol * n); for (let i = 0; i < n; i++) { c.fillStyle = i < on ? (i > 15 ? '#ff3a3a' : '#5aff7a') : 'rgba(255,255,255,.25)'; const bh = 30 + i * 8; c.fillRect(60 + i * 26, 330 - bh, 20, bh); } }
  else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5ab0ff'); g.addColorStop(1, '#ffe0a0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#3aa84a'; c.fillRect(0, h * .72, w, h); c.fillStyle = '#ff8a2a'; c.beginPath(); c.arc(w * .3, h * .62, 60, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 40px ${FONT}`; c.textAlign = 'left'; c.fillText('KOCHSHOW', 30, 50); }
  TVT.needsUpdate = true; }
// ---------- física de monedas y balón ----------
// ráfaga de n monedas desde c (V) en T0: salen hacia arriba con dispersión, caen con gravedad y rebotan en el suelo (y0)
function coinBurst(c, T0, T, n = 8, slot = 0, o = {}) { const t = T - T0; if (t < 0 || t > (o.life ?? 1.6)) return; const g = 30, y0 = o.y0 ?? 0;
  for (let i = 0; i < n; i++) { const m = COINS[(slot + i) % COINS.length]; const r = RNG(i * 13 + slot * 7 + 1); const a = r() * PI * 2, sp = (o.spread ?? 3) * (.4 + r()), vy = (o.vy ?? 11) * (.7 + r() * .5);
    let y = c.y + vy * t - .5 * g * t * t, x = c.x + Math.cos(a) * sp * t, z = c.z + Math.sin(a) * sp * t; if (y < y0 + .1) { const tc = (vy + Math.sqrt(vy * vy + 2 * g * (c.y - y0))) / g, tb = t - tc; y = y0 + .1 + Math.max(0, vy * .35 * tb - .5 * g * tb * tb); }
    m.visible = true; m.position.set(x, y, z); m.rotation.set(t * 9 * (r() + .5), t * 6, 0); m.scale.setScalar(o.s ?? .8); } }
// moneda que vuela de un punto a otro (cobrar): arco
function coinFly(a, b, T0, T, n = 3, slot = 30, dur = .5) { for (let i = 0; i < n; i++) { const k = clamp((T - T0 - i * .1) / dur); if (k <= 0 || k >= 1) continue; const m = COINS[(slot + i) % COINS.length]; m.visible = true; m.position.copy(arc([a.x, a.y, a.z], [b.x, b.y, b.z], 2.5, easeInOut(k))); m.rotation.set(0, k * 12, 0); m.scale.setScalar(.75); } }
function confetti(c, T0, T, n = 60, h = 14) { const t = T - T0; if (t < 0) return; CONF.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); p.visible = true; p.position.set(c.x + (r() - .5) * 30 + Math.sin(T * 2 + i) * 1.2, c.y + h - ((t * (2 + r() * 2) + r() * h) % h), c.z + (r() - .5) * 20); p.rotation.set(T * 3 + i, T * 2 + i * .7, 0); }); }
// «+1 €» que sube y se desvanece sobre un punto 3D
function plus(w3, T0, T, text = '+1 €', kind = 'gold', sc = 1) { const t = T - T0; if (t < 0 || t > 1.1) return; BAD_.push({ kind, text, w3: w3.clone().add(V(0, t * 2.2, 0)), s: spring(clamp(t * 4) * 1.6) * sc * .8, a: 1 - clamp((t - .7) / .4), on: true }); }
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
const KEY = /^(Stadt|HUSS|Nachbarn|geheiratet|Nacht|Samstagmorgen|Autoalarmanlage|Erdbeben|Respekt|Kissen|Liebe|trainieren|acht|Sekunden|sieben|Stunden|strahlend|Oma|fünf|Betten|Bürgermeister|Feuerwehrauto|Hilfe|Tischtennis|eingeschlossen|Wortwörtlich|lauter|Gartenzwerge|Großes|Fußball|Treppe|Schlafzimmertür|mittrainieren)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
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
// ---------- b: gancho, la boda, cada noche, café, sábado, alarmas, terremoto, la familia (0 – 31,34 s) ----------
const stair = s => { s = clamp(s, 0, 16.5); return [THX, Math.min(12, .75 * (s + .6)), -s - .5]; };
const EARS = { aLx: 2.3, aRx: 2.3, aLz: -.25, aRz: -.25, aLe: 2.3, aRe: 2.3, headX: .1 };
// 1 «In dieser Stadt husst»: vista aérea de la ciudad que cae en picado sobre la casa rosa que tiembla; ondas HUSS
shot(0, 'C', 'hook', L => { strasseS(L, 'day', { huss: .4 }); parked(0, L.T); quake(L, .35); zwergTanz(L.T, .5);
  crowdBox(L, -13, -11, 10, 38, 6, 3, { mode: 'look', face: NH, expr: 'shock', mouth: 'o' });
  cm([60, 150, 110, -23, 4, 24, 50], [10, 16, 52, -23, 7, 24, 46], L.k, easeOut); hussWave(NH, L.T, .8); }, [[0, 'whoosh_down', .8], [.25, 'city_amb', .5], [.9, 'house_pop', .6]]);
// 2 «niemand lauter als unsere Nachbarn»: delante del jardín rosa, Papa, Oma y vecinos se tapan los oídos mirando la casa
shot(1.73, 'Z', null, L => { strasseS(L, 'day', { huss: .3 }); parked(0, L.T); quake(L, .2);
  pose(papa, -12.5, 0, 21, PI / 2 + .3, L, { ...EARS, headY: Math.sin(L.T * 3) * .15 }, 'angry', { mouth: 'grimace' }); pose(oma, -12, 0, 27, PI / 2 - .3, L, { ...EARS }, 'shock', { mouth: 'o' });
  crowdBox(L, -14, -12, 13, 35, 2, 5, { mode: 'shock', face: V(8, 4, 24), avoid: [[-12.5, 21], [-12, 27], [-13, 24]] });
  cm([10, 5, 24, -18, 6, 24, 46], [6, 5.5, 24, -18, 6.5, 24, 44], L.k); badge3('gold', 'UNSERE NACHBARN', V(-23, 14, 24), (L.lt - .9) * 4, .85); }, [[0, 'crowd_gasp', .6], [.6, 'groan', .5]]);
// 3 «HUSS! HUSS! HUSS!»: la casa rosa salta y tiembla; los enanitos brincan; golpe de zoom
shot(3.58, 'F', 'punch', L => { strasseS(L, 'day', { huss: 1 }); quake(L, 1); zwergTanz(L.T, 1); orb(L.k, V(-23, 8, 24), null, [30, PI / 2, .1, 46], [24, PI / 2 + .12, .08, 44]);
  hussWave(NH, L.T, 1); }, [[0, 'shake', .7], [.4, 'shake', .6], [.75, 'shake', .7]]);
// 4 «Denn sie haben gerade geheiratet,»: la pareja sale por la puerta: velo, confeti, latas atadas; vecinos aplauden
shot(4.75, 'I', null, L => { strasseS(L); const D = ST.NDOOR; const z = 24; parked(0, L.T);
  pose(er, -19.6, 0, z - 1.5, PI / 2, L, { aRx: 2.6, aRz: .3, aRe: .4, aLx: .9, aLz: -.5, aLe: 1.2 }, 'happy', { mouth: 'open_smile' }); pose(sie, -19.6, 0, z + 1.5, PI / 2, L, { aLx: 2.6, aLz: .3, aLe: .4, aRx: .9, aRz: -.5, aRe: 1.2 }, 'happy', { mouth: 'open_smile' });
  attach(VEIL, sie.head, [0, .6, -.5], [-.3, 0, 0], .8); confetti(V(-19, 0, 24), 4.75, L.T, 60, 12); hearts(V(-19.6, 5, 24), L.T, 8);
  crowdBox(L, -16, -14.5, 16, 32, 2, 7, { mode: 'clap', face: V(-19.6, 4, 24), avoid: [[-15, 21], [-15, 24], [-15, 27]] });
  orb(L.k, V(-19.6, 4.4, 24), null, [21, PI / 2, .14, 44], [18, PI / 2 - .1, .12, 42]); badge('gold', 'FRISCH VERHEIRATET', W / 2, H * .13, (L.lt - .55) * 4, 1, .85); }, [[0, 'confetti_pop', .8], [.2, 'applause', .6], [.5, 'church_bells', .5]]);
// 5 «und sie hussen jede einzelne»: de noche, las ventanas de arriba de la casa rosa laten; HUSS
shot(6.21, 'S', null, L => { strasseS(L, 'night', { huss: .7 + .3 * Math.sin(L.T * 12) }); parked(0, L.T); quake(L, .25);
  cm([6, 5, 16, -23, 9, 24, 44], [6, 5.4, 22, -23, 9.5, 24, 42], L.k); hussWave(V(-23, 9.8, 26), L.T, .7); }, [[0, 'night_crickets', .5], [.3, 'bed_creak', .6]]);
// 6 «Nacht.»: plano alto de la calle de noche: todo apagado, solo la casa rosa encendida y latiendo
shot(7.19, 'R', null, L => { strasseS(L, 'night', { huss: 1 }); cm([10, 50, -12, -23, 6, 24, 44], [8, 44, -4, -23, 7, 24, 42], L.k);
  badge('gold', 'JEDE EINZELNE NACHT', W / 2, H * .14, (L.lt - .1) * 4, 1, .8); hussWave(NH, L.T, .6); }, [[0, 'night_amb', .5], [.2, 'owl', .5]]);
// 7 «Manchmal sogar beim Kaffee»: tarde: la mesa del café en el jardín rosa; la pareja se levanta corriendo hacia casa
shot(8.32, 'W', null, L => { strasseS(L, 'dusk'); show(TABLE, -20.5, 0, 31, PI / 2); const k = clamp(L.lt / .7);
  pose(er, lerp(-20.5, -22.5, k), 0, lerp(27.4, 25, k), lerp(PI / 2, -PI / 2, k), L, { ...walkP(L.T, 0), aRx: 2, aRe: .4 }, 'happy', { mouth: 'grin' });
  pose(sie, lerp(-20.5, -22.6, k), 0, lerp(34.6, 23, k), lerp(PI, -PI / 2, k), L, { ...walkP(L.T, 2) }, 'happy', { mouth: 'grin' });
  cm([-7, 5.5, 28, -21, 3.6, 30, 44], [-8.5, 5.4, 28.6, -21, 3.6, 30, 42], L.k); }, [[0, 'cup', .7], [.3, 'chair_scrape', .6], [.55, 'door_close', .6]]);
// 8 «und Kuchen.»: las tazas y la tarta saltan sobre la mesa (la casa tiembla detrás)
shot(9.08, 'Z', null, L => { strasseS(L, 'dusk', { huss: .5 }); show(TABLE, -20.5, 0, 31, PI / 2); tableShake(L.T, 1); quake(L, .3);
  cm([-14, 6.4, 34, -20.5, 3.6, 31, 40], [-15, 5.6, 32.5, -20.5, 3.5, 31, 38], L.k); badge('gold', 'KAFFEE & KUCHEN', W / 2, H * .15, (L.lt - .1) * 4, 1, .8); }, [[0, 'cup_rattle', .8], [.4, 'porcelain', .6]]);
// 9 «Samstagmorgen?»: amanecer: yo en pijama en mis escalones, con el café de Papa, oigo y me giro hacia la casa rosa
shot(10.25, 'C', 'punch', L => { strasseS(L, 'dawn'); pose(ich, -19.4, 2.4, 1.5, PI / 2 + lerp(0, .9, clamp(L.lt * 3)), L, { aRx: .4, headY: .3 }, 'confused', { mouth: 'o' });
  orb(L.k, V(-19.4, 5.4, 1.5), null, [13, PI / 2 + .4, .1, 44], [11.5, PI / 2 + .5, .08, 42]); badge('gold', 'SAMSTAG · 7:00', W / 2, H * .12, (L.lt - .05) * 4, 1, .85); }, [[0, 'birds_morning', .7], [.1, 'rooster', .5]]);
// 10 «HUSS! HUSS! HUSS!»: la casa rosa al amanecer salta; los pájaros salen volando del tejado
shot(10.94, 'F', null, L => { strasseS(L, 'dawn', { huss: 1 }); quake(L, 1); zwergTanz(L.T, 1); orb(L.k, V(-23, 9, 24), null, [26, PI / 2 - .25, .12, 46], [21, PI / 2 - .3, .1, 44]); hussWave(NH, L.T, 1); }, [[0, 'shake', .7], [.4, 'shake', .7], [.76, 'shake', .7], [.1, 'birds', .5]]);
// 11 «Jedes Mal, wenn sie hussen,»: noche: travelling bajo por la acera entre coches aparcados hacia la casa rosa
shot(12.24, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); parked(0, L.T); cm([2, 3.2, -6, -18, 6, 24, 46], [2, 3.4, 4, -18, 6, 24, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'night_crickets', .5], [.4, 'bed_creak', .5]]);
// 12 «geht jede Autoalarmanlage»: primer plano de un coche: intermitentes naranjas, bota sobre la suspensión
shot(13.48, 'Z', 'punch', L => { strasseS(L, 'night'); parked(1, L.T); const c = CARS[1]; c.position.y = Math.abs(Math.sin(L.T * 14)) * .12; c.rotation.z = Math.sin(L.T * 13) * .02;
  cm([16, 4, 15, 6.5, 2.4, 6, 44], [14.5, 3.6, 13, 6.5, 2.2, 6, 42], L.k); badge('red', 'ALARM!', W / 2, H * .15, (L.lt - .1) * 4, 1, .9); }, [[0, 'car_horn', .7], [.1, 'alarm', .7]]);
// 13 «in der Straße los.»: plano alto de toda la calle: todos los coches parpadean
shot(14.93, 'S', null, L => { strasseS(L, 'night'); parked(1, L.T); cm([0, 26, -40, 0, 0, 30, 46], [0, 30, -48, 0, 0, 30, 44], L.k); hussWave(NH, L.T, .4); }, [[0, 'alarm_beep', .6], [.3, 'car_horn', .5], [.6, 'dog_bark', .5]]);
// 14 «Papas Handy denkt»: salón de noche: Papa en el sofá; el móvil vibra en su mano
shot(16.01, 'R', null, L => { wohnS(L, { h: .6, fill: 20 }); sit(papa, WZX - 1, 1.6, 3.2, PI, L, { aRx: 1.1, aRe: 1.4, aRz: -.2, aLx: .3, headX: .35 }); cara(papa, L.T, { expr: 'confused', mouth: 'flat' }); FACES.push(papa);
  phoneQuake(L.k); onBody(papa, 12, .2, .16, 44, L.k, 10.5, null, 2.6); front(PHONE, 6, .15, -.45, .42); }, [[0, 'phone_vibrate', .8]]);
// 15 «jede Nacht, es gibt ein Erdbeben.»: la pantalla del móvil: ERDBEBEN WARNUNG; detrás, la cara de susto de Papa
shot(16.81, 'C', 'punch', L => { wohnS(L, { h: .6, fill: 20 }); sit(papa, WZX - 1, 1.6, 3.2, PI, L, { ...GEST.phone_look, headX: .15 }); cara(papa, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(papa);
  phoneQuake(L.k * 4); onFace(papa, 5, -.4, 0, 42, L.k, 4.4); front(PHONE, 4.2, 0, -.55 + Math.sin(L.T * 40) * .03, .55); SHAKE = .4; }, [[0, 'warning', .8], [.6, 'rumble', .6], [1.2, 'phone_vibrate', .7]]);
// 16 «Mama hält mir die Ohren zu»: en el sofá, Mama me tapa los oídos; yo en medio, confundido
shot(18.68, 'I', null, L => { wohnS(L, { tv: 'show' }); sit(ich, WZX, 1.6, 3.2, PI, L, { aLx: .3, aRx: .3, headY: Math.sin(L.T * 2) * .2 }); cara(ich, L.T, { expr: 'confused', mouth: 'o' }); FACES.push(ich);
  sit(mama, WZX + 2.2, 1.6, 3.0, PI - .9, L, { aLx: 2.1, aLz: -.5, aLe: 1.1, aRx: 2.2, aRz: .3, aRe: 1.3, lean: .15 }); cara(mama, L.T, { expr: 'worried', mouth: 'grimace' }); FACES.push(mama);
  sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, {}); cara(papa, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(papa);
  cm([WZX + 1.6, 5.8, -9.4, WZX + 1.4, 3.8, 3.2, 48], [WZX + 1.5, 5.6, -8.4, WZX + 1.4, 3.8, 3.2, 46], L.k); }, [[0, 'cushion', .6], [.4, 'cloth_rustle', .5]]);
// 17 «und dreht den Fernseher richtig laut.»: la tele: barras de LAUTSTÄRKE que suben al máximo
shot(20.08, 'Z', null, L => { wohnS(L, { tv: 'vol', vol: lerp(.2, 1, easeOut(clamp(L.lt / 1.1))) }); cm([WZX + .5, 5.2, .6, WZX, 4.8, -9.6, 44], [WZX + .3, 5.2, -1.2, WZX, 4.8, -9.6, 42], L.k);
  badge('red', 'LAUT!', W / 2, H * .16, (L.lt - .9) * 4, 1, .9); }, [[0, 'button_beep', .6], [.2, 'beep_small', .5], [.4, 'beep_small', .5], [.6, 'beep_small', .5], [.9, 'crowd_tv', .6]]);
// 18 «Papa nickt nur und sagt:»: Papa asiente despacio con media sonrisa
shot(21.70, 'S', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, { headX: .15 + Math.sin(L.T * 4) * .18, aLx: .3, aRx: .3 }); cara(papa, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(papa);
  sit(ich, WZX, 1.6, 3.2, PI, L, { ...EARS }); cara(ich, L.T, { expr: 'confused', mouth: 'flat' }); onFace(papa, 7, -.3, -.6, 42, L.k, 6); }, [[0, 'nod', .6], [.8, 'hmm', .5]]);
// 19 «Respekt.»: Papa, pulgar arriba; RESPEKT
shot(23.60, 'F', 'punch', L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, headX: -.05 }); cara(papa, L.T, { expr: 'happy', mouth: 'grin', eyes: 'squint' }); FACES.push(papa);
  onFace(papa, 5.2, -.2, 0, 42, L.k, 4.6); top('RESPEKT', (L.lt - .02) * 4, 'gold', .14, 1.1); }, [[0, 'ding_good', .7]]);
// 20 «Mama haut ihm ein Kissen auf den Kopf.»: Mama le da con el cojín; Papa se encoge
shot(24.24, 'C', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); const k = clamp((L.lt - .35) / .25), hit = L.lt > .6;
  sit(mama, WZX - .2, 1.6, 3.2, PI + .9, L, { aRx: lerp(2.9, 1.2, k), aRz: .2, aRe: .2, lean: lerp(-.1, .25, k), aLx: .6 }); cara(mama, L.T, { expr: 'angry', mouth: 'grimace' }); FACES.push(mama);
  sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, hit ? { ...GEST.cower, lean: .3 } : { headX: .1 }); cara(papa, L.T, { expr: hit ? 'shock' : 'smug', mouth: hit ? 'o' : 'smirk', eyes: hit ? 'closed' : undefined }); FACES.push(papa);
  attach(PILLOW, mama.aR.hand, [0, -.9, 0], [0, 0, .3], 1); cm([WZX - .4, 5.6, -7.5, WZX - 1.6, 3.8, 3.2, 44], [WZX - .6, 5.4, -6.4, WZX - 1.6, 3.8, 3.2, 42], L.k); if (hit && L.lt < .9) SHAKE = .5; }, [[.15, 'whoosh_soft', .6], [.55, 'pillow', .9], [.62, 'ouch', .6]]);
// 21 «Oma lächelt und sagt:»: Oma en su sillón junto a la ventana del salón, con las agujas de punto, sonríe
shot(26.09, 'W', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(oma, WZX + 3, 1.6, 3.2, PI - .25, L, { aLx: .5 + Math.sin(L.T * 8) * .05, aRx: .5 - Math.sin(L.T * 8) * .05, aLe: 1.2, aRe: 1.2, aLz: -.3, aRz: -.3, headX: .15 + Math.sin(L.T * 2) * .05 }); sit(papa, WZX - 3, 1.6, 3.2, PI, L, { headX: .2 }); cara(papa, L.T, { expr: 'tired', mouth: 'flat' }); cara(oma, L.T, { expr: 'warm', mouth: 'smile' }); FACES.push(oma);
  onBody(oma, 12, 0, .08, 44, L.k, 10, null, 2.6); }, [[0, 'knit', .7], [.6, 'chuckle', .4]]);
// 22 «Ach, junge Liebe.»: primer plano de Oma; corazones que suben
shot(27.57, 'I', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(oma, WZX + 3, 1.6, 3.2, PI - .25, L, { aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2, aLz: -.3, aRz: -.3, headZ: Math.sin(L.T * 2) * .12 }); talk(oma, L.T, 27.5, 28.6, 'warm', { eyes: 'happy' }); FACES.push(oma);
  onFace(oma, 5, -.2, 0, 42, L.k, 4.4); hearts(hp(oma).add(V(0, 1, 0)), L.T, 7, .8); top('JUNGE LIEBE', (L.lt - .45) * 4, 'red', .13, .95); }, [[0, 'sparkle', .6], [.5, 'aah', .5]]);
// 23 «Ich verstehe das nicht.»: mi cuarto: me encojo de hombros con cara de no entender; «?»
shot(28.52, 'R', null, L => { kinderS(L, { h: .9, fill: 30, clock: '19:30' }); pose(ich, KZX + 2, 0, 0, -.2, L, { ...GEST.shrug, headZ: Math.sin(L.T * 3) * .15 }, 'confused', { mouth: 'flat' });
  onBody(ich, 13, -.1, .1, 44, L.k, 11.5, null, 2.8); badge3('q', '?', hp(ich).add(V(0, 3, 0)), (L.lt - .1) * 4); }, [[0, 'question', .6], [.5, 'hmm', .5]]);
// 24 «Ich glaube, die trainieren.»: me asomo a la ventana y miro la casa rosa; idea: «TRAINING?»
shot(30.09, 'Z', null, L => { kinderS(L, { h: .9, fill: 30, clock: '19:30' }); pose(ich, KZX + 5, 0, -8, -.25, L, { ...GEST.think }, 'sus', { mouth: 'smirk' });
  cm([KZX + 3.6, 5.2, 1.5, KZX + 5, 3.8, -8, 44], [KZX + 4, 5, .2, KZX + 5, 3.8, -8, 42], L.k); badge('gold', 'TRAINING?', W / 2, H * .17, (L.lt - .4) * 4, 1, 1); }, [[0, 'hmm', .5], [.4, 'ding_idea', .7]]);
// ---------- c: mi entrenamiento, 8 s contra 7 h, la mañana siguiente, las camas, el alcalde, «Tischtennis?», el candado (31,34 – 63,74 s) ----------
// 25 «Eines Nachts wollte ich»: de noche en mi cuarto (despertador 23:00): me ajusto la cinta y estiro los brazos
shot(31.34, 'S', null, L => { kinderS(L, { clock: '23:00' }); const s = Math.sin(L.T * 4); pose(ich, KZX + 1, 0, -1, -.15, L, { aLx: 2.8, aRx: 2.8, aLz: .2 + s * .2, aRz: .2 - s * .2, aLe: .4, aRe: .4, lean: -.05 + s * .05 }, 'determined', { mouth: 'flat' });
  onBody(ich, 13, -.15, .1, 44, L.k, 11.5, null, 2.9); }, [[0, 'stretch', .7], [.5, 'clock_tick', .5]]);
// 26 «so lange hussen wie sie.»: me pongo en posición, puños arriba, el despertador en primer término marca 23:00
shot(32.86, 'C', null, L => { kinderS(L, { clock: '23:00' }); pose(ich, KZX - 2, 0, -3, -PI / 2 + .35, L, { ...GEST.fists, crouch: .12 + Math.sin(L.T * 8) * .04 }, 'determined', { mouth: 'grimace' });
  cm([KZX - 8.5, 4.6, -3.5, KZX - 3, 3.4, -3, 40], [KZX - 8, 4.4, -2.6, KZX - 3, 3.4, -3, 38], L.k); }, [[0, 'inhale_deep', .7]]);
// 27 «HUSS! HUSS! HUSS!»: salto y grito HUSS con el balón botando
shot(33.80, 'F', 'punch', L => { kinderS(L, { clock: '23:00' }); const j = Math.abs(Math.sin(L.T * 8)); pose(ich, KZX + 1, j * 1.2, -1, -.1, L, { ...SHOUT, aLx: 2.6, aRx: 2.6, crouch: .1 * (1 - j) }, 'angry', { mouth: 'open' });
  show(BALL, KZX + 3.6, .62 + Math.abs(Math.sin(L.T * 7)) * 3, 1.5); onBody(ich, 12, -.1, .08, 44, L.k, 10.5, null, 2.8); hussWave(hp(ich), L.T, .9); }, [[0, 'kid_shout', .6], [.1, 'ball_bounce', .6], [.5, 'ball_bounce', .6], [.9, 'ball_bounce', .5]]);
// 28 «Ich habe acht Sekunden geschafft.»: caigo de espaldas en la cama, agotado; cronómetro 8 SEKUNDEN
shot(34.99, 'W', null, L => { kinderS(L, { clock: '23:00' }); enCama(ich, 1, (1 - easeOut(clamp(L.lt / .35))) * 1.2);
  actuar(ich, 0, [[0, { aLz: .9, aRz: .9, aLx: .2, aRx: .2, lLx: .2, lRx: -.1 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'tired', mouth: Math.sin(L.T * 10) > 0 ? 'o' : 'open', eyes: 'half' }); sweat(ich, L.T, 2); FACES.push(ich);
  cm([KZX - 3, 12, -2.5, KZX - 7, 3, -7.4, 44], [KZX - 3.5, 11, -3.4, KZX - 7, 3, -7.4, 42], L.k); top('8 SEKUNDEN', (L.lt - .3) * 4, 'gold', .14, 1); }, [[0, 'bed_creak', .8], [.2, 'breath_heavy', .7], [.4, 'stopwatch', .6]]);
// 29 «Sie sieben Stunden.»: la casa rosa de noche, zoom lento; el reloj gira de 23:00 a 06:00; 7 STUNDEN
shot(36.80, 'Z', 'slow', L => { strasseS(L, 'night', { huss: .7 + .3 * Math.sin(L.T * 14) }); parked(0, L.T); quake(L, .3); cm([8, 6, 24, -23, 8.5, 24, 46], [2, 7, 24, -23, 9, 24, 42], L.k);
  const h = Math.floor(lerp(23, 30, easeInOut(L.k))) % 24; top((h < 10 ? '0' : '') + h + ':00', 1, 'num', .1, 1); top('7 STUNDEN', (L.lt - .25) * 4, 'red', .2, 1.05); hussWave(NH, L.T, .6); }, [[0, 'clock_fast', .8]]);
// 30 «Am nächsten Morgen kam sie strahlend raus.»: mañana: ella sale dando saltitos, radiante, con destellos
shot(38.39, 'I', null, L => { strasseS(L, 'day'); parked(0, L.T); const j = Math.abs(Math.sin(L.T * 7)); pose(sie, -21.5 + L.lt * 1.2, j * .6, 24.5, PI / 2, L, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }, 'happy', { mouth: 'open_smile', eyes: 'happy' });
  orb(L.k, V(-20.5, 3.6, 24.5), null, [13, PI / 2 + .2, .1, 44], [11, PI / 2 + .1, .08, 42]); hearts(hp(sie).add(V(0, .8, 0)), L.T, 6, .8); top('STRAHLEND', (L.lt - .9) * 4, 'gold', .13, .9); }, [[0, 'door_open', .6], [.2, 'sparkle', .7], [.5, 'birds_morning', .5]]);
// 31 «Er kam raus und lief langsamer»: él sale encorvado, arrastrando los pies, con ojeras
shot(40.56, 'S', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(er, L, -21, 23.5, PI / 2 + .25, .45, 0, { expr: 'tired', mouth: 'flat', pose: { lean: .38, headX: .45, aLx: .1, aRx: .1, crouch: .18 } }); sweat(er, L.T, 2);
  onBody(er, 13, -.35, .08, 44, L.k, 11, null, 2.6); }, [[0, 'door_open', .5], [.2, 'groan', .6], [.4, 'footsteps_slow', .6]]);
// 32 «als Oma.»: en la acera, Oma con su bastón le adelanta tan tranquila
shot(41.68, 'R', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(er, L, -13.5, 20, 0, .45, 0, { expr: 'tired', mouth: 'flat', pose: { lean: .38, headX: .45, crouch: .18 } });
  walk(oma, L, -11.2, 17, 0, 3.2, 1, { expr: 'happy', mouth: 'smile', pose: { aRx: .6 } }); cm([2, 4.2, 20.2, -12.3, 3.2, 20.2, 44], [1, 4.2, 20.8, -12.3, 3.2, 20.8, 42], L.k); }, [[0, 'cane_tap', .6], [.35, 'cane_tap', .6], [.7, 'cane_tap', .6], [.5, 'chuckle', .4]]);
// 33 «Dieses Jahr haben sie schon fünf neue Betten»: delante de la casa rosa, cinco camas rotas apiladas (partidas por la mitad)
shot(42.95, 'C', null, L => { strasseS(L, 'day'); parked(0, L.T); BEDS.forEach((b, i) => { const k = clamp((L.lt - i * .14) * 5); show(b, -12 + (i % 2) * .6, (1 - easeOut(k)) * 8 + i * 1.4, 26 + (i % 2) * .4, .2 + i * .25); b.rotation.z = (i % 2 ? .1 : -.08); b.visible = k > 0; });
  cm([4, 7, 18, -12, 4, 26, 44], [2, 7.5, 20, -12, 4.5, 26, 42], L.k); top(String(Math.min(5, Math.floor(L.lt / .14) + 1)), 1, 'num', .13, 1.4); }, [[0, 'crash_wood', .7], [.14, 'thud', .5], [.28, 'thud', .5], [.42, 'thud', .5], [.56, 'crash_wood', .6]]);
// 34 «Betten gekauft.»: llega otra cama nueva en su caja a la puerta: FÜNF NEUE BETTEN
shot(44.35, 'Z', null, L => { strasseS(L, 'day'); parked(0, L.T); BEDS.forEach((b, i) => { show(b, -12 + (i % 2) * .6, i * 1.4, 26 + (i % 2) * .4, .2 + i * .25); b.rotation.z = (i % 2 ? .1 : -.08); });
  orb(L.k, V(-12, 4, 26), null, [17, PI / 2 + .6, .14, 44], [14, PI / 2 + .3, .1, 42]); top('5 NEUE BETTEN', (L.lt - .05) * 4, 'gold', .14, .95); }, [[0, 'cash_reg', .6], [.3, 'ding', .5]]);
// 35 «Der Bürgermeister klopfte an ihre Tür,»: el alcalde (cadena de oro) sube el camino del jardín rosa con paso firme
shot(45.62, 'W', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(mayor, L, -13, 24, -PI / 2, 4.2, 0, { expr: 'angry', mouth: 'grimace' }); FACES.push(mayor);
  cm([-2, 5, 20, -16, 4, 24, 44], [-4, 5, 21, -18, 4, 24, 42], L.k); }, [[0, 'footsteps', .7], [.4, 'grumble', .5]]);
// 36 «an ihre Tür,»: golpea la puerta blanca con corazones
shot(46.70, 'C', 'punch', L => { strasseS(L, 'day'); const kn = Math.sin(L.T * 18) > 0; pose(mayor, -20.6, 0, 23.4, -PI / 2, L, { ...GEST.knock, aRe: kn ? 1.9 : 1.3 }, 'angry', { mouth: 'grimace' });
  cm([-17.6, 5, 15.5, -20.8, 4, 23.4, 42], [-17.8, 4.9, 16.4, -20.8, 4, 23.4, 40], L.k); }, [[0, 'knock', .9], [.18, 'knock', .9], [.36, 'knock', .9]]);
// 37 «um sich zu beschweren.»: el alcalde, de frente, con el dedo levantado y un papel: BESCHWERDE
shot(47.32, 'R', null, L => { strasseS(L, 'day'); pose(mayor, -20.4, 0, 23.4, PI / 2 - .2, L, { aRx: 2.2, aRz: -.1, aRe: .6 + Math.sin(L.T * 12) * .3, aLx: 1.2, aLe: 1.3, headY: Math.sin(L.T * 6) * .15 }, 'angry', { mouth: Math.sin(L.T * 14) > 0 ? 'open' : 'grimace' });
  onFace(mayor, 6.5, -.2, .6, 42, L.k, 5.6); top('BESCHWERDE!', (L.lt - .1) * 4, 'red', .13, .95); }, [[0, 'shout_angry', .5], [.3, 'paper', .6]]);
// 38 «Er kam zurück,»: vuelve por el camino, con la cara roja como un tomate, mirando al suelo
shot(48.34, 'S', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(mayor, L, -19.5, 24, PI / 2, 3, 0, { expr: 'shock', mouth: 'o', pose: { headX: .3, aLx: .1, aRx: .1 } }); redden(mayor, easeOut(clamp(L.lt / .8))); sweat(mayor, L.T, 2); FACES.push(mayor);
  onBody(mayor, 13, .1, .1, 44, L.k, 11, null, 3); }, [[0, 'door_close', .6], [.3, 'gulp_nervous', .7]]);
// 39 «rot wie ein Feuerwehrauto.»: primer plano de su cara roja; detrás pasa un camión de bomberos rojo
shot(49.30, 'F', 'punch', L => { strasseS(L, 'day'); pose(mayor, -13, 0, 24, PI / 2 - .25, L, { headX: .15, aLx: .2, aRx: .2 }, 'shock', { mouth: 'grimace' }); redden(mayor, 1); sweat(mayor, L.T, 2);
  show(TRUCK, -3.5, 0, lerp(-50, 60, L.k), 0, 1.1); onFace(mayor, 6, -.2, 0, 42, L.k, 5.4); top('ROT WIE EIN FEUERWEHRAUTO', (L.lt - .45) * 4, 'red', .13, .8); }, [[0, 'siren', .5], [.3, 'truck', .5], [.5, 'honk', .4]]);
// 40 «Also fragte ich den Nachbarn,»: por la tarde, me acerco a la valla; él riega las flores del jardín rosa
shot(50.87, 'I', null, L => { strasseS(L, 'dusk'); pose(er, -20, 0, 28, PI / 2 + .5, L, { aRx: 1.2, aRe: .3, lean: .1, headX: .2 }, 'tired', { mouth: 'flat' }); walk(ich, L, -14, 23.4, -PI / 2 + .55, .9, 0, { expr: 'happy', mouth: 'smile' }); FACES.push(ich, er);
  cm([-4, 5, 20, -17, 3.6, 25.5, 44], [-5, 4.8, 20.6, -17, 3.6, 25.5, 42], L.k); }, [[0, 'birds_evening', .5], [.3, 'water_pour', .5], [.6, 'footsteps', .5]]);
// 41 «ob sie Hilfe brauchen.»: yo, de cerca, le ofrezco mi balón: «Hilfe?»
shot(52.31, 'R', null, L => { strasseS(L, 'dusk'); pose(ich, -15.6, 0, 26, -PI / 2 + .35, L, { aRx: 1.5, aRe: .3, aLx: 1.5, aLe: .3, aLz: -.2, aRz: -.2 }, 'happy', { mouth: 'open_smile' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.6, .5], [0, 0, 0], 1);
  cm([-20, 4.6, 24, -15.6, 3.9, 26, 42], [-19.6, 4.5, 24.2, -15.6, 3.9, 26, 40], L.k); bubble(ich, 'HILFE?', (L.lt - .1) * 4); }, [[0, 'pop', .6]]);
// 42 «Er wurde rot und sagte:»: él se pone rojo y suda
shot(53.11, 'W', null, L => { strasseS(L, 'dusk'); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aLx: .5, aRx: .5, aLz: -.2, aRz: -.2, aLe: 1.6, aRe: 1.6, headX: .1 }, 'shock', { mouth: 'grimace' }); redden(er, easeOut(clamp(L.lt / .6))); sweat(er, L.T, 2);
  onFace(er, 6.5, -.2, -.4, 42, L.k, 5.6); }, [[0, 'gulp_nervous', .7], [.4, 'sweat_drop', .5]]);
// 43 «„Nein danke, Kleiner.»: agita las manos: no, no
shot(54.65, 'C', null, L => { strasseS(L, 'dusk'); const s = Math.sin(L.T * 16); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aLx: 1.5, aRx: 1.5, aLz: .1 + s * .35, aRz: .1 - s * .35, aLe: 1.5, aRe: 1.5, lean: -.08 }, 'worried', { mouth: 'open' }); redden(er, 1); sweat(er, L.T, 2);
  talk(er, L.T, 54.6, 55.5, 'worried'); onFace(er, 6, -.2, 0, 42, L.k, 5.4); bubble(er, 'NEIN DANKE!', (L.lt - .05) * 4); }, [[0, 'whoosh_soft', .5], [.2, 'nervous_laugh', .5]]);
// 44 «Wir trainieren nur.“»: pulgar arriba nervioso, sonrisa forzada
shot(55.75, 'Z', null, L => { strasseS(L, 'dusk'); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, aLx: .2 }, 'happy', { mouth: 'grimace', eyes: 'happy' }); redden(er, 1); sweat(er, L.T, 2);
  onFace(er, 5.6, -.2, .3, 42, L.k, 5); bubble(er, 'WIR TRAINIEREN NUR', (L.lt - .05) * 5); }, [[0, 'gulp', .6]]);
// 45 «Trainieren wofür?»: me rasco la cabeza, confundido
shot(56.39, 'S', null, L => { strasseS(L, 'dusk'); pose(ich, -15.6, 0, 26, -PI / 2 + .35, L, { ...GEST.think, headZ: Math.sin(L.T * 3) * .15 }, 'confused', { mouth: 'flat' });
  cm([-20, 4.6, 24, -15.6, 3.9, 26, 42], [-19.7, 4.5, 24.6, -15.6, 3.9, 26, 40], L.k); badge3('q', '?', hp(ich).add(V(0, 2.6, 0)), (L.lt - .3) * 4); }, [[0, 'question', .6]]);
// 46 «Für Tischtennis?»: con una pala de ping-pong y el balón: TISCHTENNIS?
shot(57.69, 'F', 'punch', L => { strasseS(L, 'dusk'); pose(ich, -14.6, 0, 26, PI / 2 - .3, L, { aRx: 1.9, aRz: .2 + Math.sin(L.T * 10) * .4, aRe: .6, aLx: 1.4, aLe: .5 }, 'happy', { mouth: 'open_smile' });
  attach(PADDLE, ich.aR.hand, [0, -.9, .3], [0, 0, 0], 1); show(BALL, 0, 0, 0); attach(BALL, ich.aL.hand, [0, -.6, .5], [0, 0, 0], .7);
  onBody(ich, 11, .1, .08, 44, L.k, 9.5, null, 2.8); top('TISCHTENNIS?', (L.lt - .05) * 4, 'gold', .14, 1.05); }, [[0, 'paddle', .7], [.3, 'ball_bounce', .5]]);
// 47 «Die gehen nicht mal aus dem Haus.»: la casa rosa con las cortinas echadas; montaña de cartas y paquetes delante de la puerta
shot(58.57, 'W', null, L => { strasseS(L, 'day', { huss: .2 }); parked(0, L.T); cm([-6, 5, 16, -22, 4, 24, 44], [-8, 4.8, 18, -22, 4, 24, 42], L.k);
  show(MAIL, -21.2, 0, 24, PI / 2); badge('gold', 'NIE DRAUSSEN', W / 2, H * .14, (L.lt - .4) * 4, 1, .9); }, [[0, 'wind_soft', .5], [.4, 'paper', .5]]);
// 48 «Mama sagt,»: Mama en nuestros escalones con los brazos cruzados y sonrisa pícara
shot(59.95, 'I', null, L => { strasseS(L, 'day'); pose(mama, -20, 2.4, 1.6, PI / 2 + .3, L, { aLz: .9, aRz: .9, aLe: 1.7, aRe: 1.7, aLx: .25, aRx: .25, headZ: .12 }, 'sus', { mouth: 'smirk' }); talk(mama, L.T, 59.9, 61.3, 'smug');
  onBody(mama, 12, 0, .08, 44, L.k, 10, null, 3); }, [[0, 'hmm', .5]]);
// 49 «die haben sich da drin richtig eingeschlossen.»: la puerta rosa con cadenas y un gran candado; zoom lento
shot(61.38, 'R', 'slow', L => { strasseS(L, 'day'); show(CHAIN, -22.5, 4, 24, PI / 2); cm([-12, 5, 24, -22.6, 3.6, 24, 44], [-15, 4.6, 24, -22.6, 3.4, 24, 40], L.k); }, [[0, 'chain_rattle', .8], [.8, 'lock', .7]]);
// 50 «Wortwörtlich.»: primer plano del candado; WORTWÖRTLICH
shot(63.11, 'C', 'punch', L => { strasseS(L, 'day'); show(CHAIN, -22.5, 4, 24, PI / 2); cm([-17.5, 3.2, 24, -22.5, 3, 24, 40], [-18.2, 3.1, 24, -22.5, 3, 24, 38], L.k); top('WORTWÖRTLICH', (L.lt - .02) * 5, 'red', .14, 1); }, [[0, 'lock', .9]]);
// ---------- d: la noche más fuerte, los enanitos, mi decisión, el balón, la escalera y la puerta (63,74 – 90,4 s) ----------
// 51 «Letzte Nacht»: noche de tormenta lejana: plano alto de la calle; solo la casa rosa brilla
shot(63.74, 'W', null, L => { strasseS(L, 'night', { huss: .8 + .2 * Math.sin(L.T * 16) }); parked(0, L.T); cm([24, 30, 60, -23, 6, 24, 46], [20, 26, 52, -23, 7, 24, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'thunder_far', .6], [.3, 'night_wind', .5]]);
// 52 «war es lauter als je zuvor.»: zoom lento a la fachada rosa que vibra cada vez más
shot(64.76, 'Z', 'slow', L => { strasseS(L, 'night', { huss: 1 }); parked(0, L.T); quake(L, lerp(.2, .8, L.k)); zwergTanz(L.T, L.k * .6); cm([10, 5, 24, -23, 8.5, 24, 46], [0, 6.5, 24, -23, 9, 24, 42], L.k); hussWave(NH, L.T, .4 + .6 * L.k); }, [[0, 'rumble', .7]]);
// 53 «HUSS! HUSS! HUSS! HUSS!»: la casa rosa salta; ondas enormes; los coches parpadean
shot(66.55, 'F', 'punch', L => { strasseS(L, 'night', { huss: 1 }); parked(1, L.T); quake(L, 1.2); zwergTanz(L.T, 1); orb(L.k, V(-23, 8, 24), null, [30, PI / 2 + .25, .14, 46], [25, PI / 2 + .3, .12, 44]); hussWave(NH, L.T, 1); }, [[0, 'shake', .8], [.34, 'shake', .8], [.9, 'shake', .8], [1.32, 'shake', .8], [.2, 'alarm', .5]]);
// 54 «Immer wieder.»: en mi cama, reboto con cada sacudida; el despertador tiembla
shot(68.26, 'S', null, L => { kinderS(L, { clock: '03:12' }); const j = Math.abs(Math.sin(L.T * 9)); enCama(ich, 1, j * .6);
  actuar(ich, 0, [[0, { aLz: .5, aRz: .5, aLx: 1.6, aRx: 1.6, aLe: 1.6, aRe: 1.6 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(ich); SHAKE = .5;
  cm([KZX - 3, 12, -2.5, KZX - 7, 3.2, -7.4, 44], [KZX - 3.5, 11, -3.4, KZX - 7, 3.2, -7.4, 42], L.k); }, [[0, 'bed_creak', .8], [.4, 'bed_creak', .7], [.7, 'rumble', .5]]);
// 55 «Die ganze Straße hat gebebt.»: toda la calle tiembla: farolas, coches con alarma, polvo
shot(69.20, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); parked(1, L.T); quake(L, 1); zwergTanz(L.T, .8); cm([6, 9, -20, -6, 3, 30, 46], [6, 10, -14, -6, 3, 30, 44], L.k); dust(V(-3, 0, 20), 69.25, L.T, 14, 2); }, [[0, 'rumble', .8], [.3, 'alarm_beep', .5], [.8, 'glass_rattle', .5]]);
// 56 «Sogar die Gartenzwerge haben getanzt.»: los enanitos bailan en el jardín; los buzones se balancean
shot(70.97, 'Z', null, L => { strasseS(L, 'night', { huss: 1 }); quake(L, .3); zwergTanz(L.T, 1.2); cm([-11, 3, 16.5, -20.3, 1.4, 15.5, 40], [-12.5, 2.8, 16.5, -20.3, 1.4, 15.5, 36], L.k);
  top('GARTENZWERGE', (L.lt - .4) * 4, 'gold', .14, .95); }, [[0, 'party_horn', .4], [.2, 'boing', .6], [.6, 'boing', .5], [1.0, 'boing', .6], [1.4, 'boing', .5]]);
// 57 «Da wusste ich es:»: me incorporo en la cama de golpe: idea
shot(72.89, 'I', null, L => { kinderS(L, { clock: '03:13' }); const k = easeOut(clamp(L.lt / .3)); enCama(ich, 1 - k);
  actuar(ich, 0, [[0, { aLx: .4, aRx: .4, lLx: 1.5 * k, lRx: 1.5 * k, lLk: 1.4 * k, lRk: 1.4 * k }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(ich);
  cm([KZX + .5, 8, -5, KZX - 6.8, 5.6, -7.4, 42], [KZX - .3, 7.8, -5.4, KZX - 6.8, 5.6, -7.4, 40], L.k); badge3('q', '!', hp(ich).add(V(0, 2.4, 0)), (L.lt - .25) * 4); }, [[0, 'sheet_rustle', .7], [.3, 'ding_idea', .8]]);
// 58 «Die trainieren für etwas ganz Großes.»: primer plano decidido; zoom lento; ETWAS GANZ GROSSES
shot(73.94, 'C', 'slow', L => { kinderS(L, { clock: '03:13' }); enCama(ich, 0); actuar(ich, 0, [[0, { lLx: 1.5, lRx: 1.5, lLk: 1.4, lRk: 1.4, ...GEST.fists }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'determined', mouth: 'smirk' }); FACES.push(ich);
  onFace(ich, 5.6, .6, 0, 42, L.k, 4.6); top('ETWAS GANZ GROSSES', (L.lt - .9) * 4, 'gold', .13, .85); }, [[0, 'heartbeat', .6]]);
// 59 «Und in dieser Stadt hilft man seinen Nachbarn.»: de día, los vecinos se ayudan: llevan bolsas y una caja juntos; Oma recibe ayuda en la acera
shot(76.09, 'R', null, L => { strasseS(L, 'day'); walk(EXS[0], L, 11.5, -6, PI, 1.6, 0, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 } }); walk(EXS[1], L, 11.5, -2, PI, 1.6, 1, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 } });
  walk(oma, L, 13.5, 4, PI, 1.4, 2, { expr: 'warm', mouth: 'smile' }); walk(EXS[2], L, 14.6, 4.3, PI, 1.4, 3, { expr: 'happy', mouth: 'smile', pose: { aLx: .9, aLz: -.6, aLe: .4 } });
  cm([5, 6, -20, 12.5, 3.2, -2, 44], [5, 6, -18, 12.5, 3.2, -3, 42], L.k); top('HILFE', (L.lt - .3) * 4, 'green', .13, .9); }, [[0, 'street_amb', .6], [.4, 'footsteps', .5], [1, 'chuckle', .4]]);
// 60 «seinen Nachbarn.»: yo en mis escalones, de noche, me ajusto la cinta, decidido
shot(77.53, 'S', null, L => { strasseS(L, 'night', { huss: 1 }); pose(ich, -20, 2.4, 0, PI / 2 + .3, L, { aRx: 2.6, aRz: -.2, aRe: 2.2, aLx: .3, headX: -.05 }, 'determined', { mouth: 'flat' });
  onBody(ich, 11, 0, .1, 44, L.k, 9.5, null, 2.9); }, [[0, 'cloth', .6]]);
// 61 «Also schnappte ich mir meinen Fußball»: cojo el balón del suelo de un manotazo
shot(78.40, 'C', 'punch', L => { kinderS(L, { clock: '03:14' }); const k = easeOut(clamp(L.lt / .45)); pose(ich, KZX + 1, 0, 0, -.2, L, { crouch: .4 * (1 - k), lean: .4 * (1 - k), aRx: lerp(1.3, .9, k), aRe: .5, aLx: lerp(1.3, .9, k), aLe: .5 }, 'determined', { mouth: 'smirk' });
  const h = handW(ich, 'R').add(handW(ich, 'L')).multiplyScalar(.5); show(BALL, h.x, Math.max(.62, h.y - .1), h.z + .7); onBody(ich, 11, -.1, .08, 44, L.k, 9.5, null, 2.7); }, [[0, 'grab', .7], [.3, 'ball_catch', .7]]);
// 62 «und ging rüber.»: cruzo el jardín de noche hacia la casa rosa con el balón bajo el brazo
shot(79.72, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); walk(ich, L, -14, 10, 0, 4.2, 0, { expr: 'determined', mouth: 'flat', pose: { aRx: .5, aRe: 1.6, aRz: -.3 } }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  cm([-6, 5.5, 5, -14, 3.4, 11, 46], [-6, 5.5, 9, -14, 3.4, 14.5, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'footsteps_run', .6], [.3, 'night_crickets', .4]]);
// 63 «Die Haustür war offen.»: la puerta blanca de los vecinos se entreabre crujiendo; luz cálida dentro
shot(80.65, 'Z', null, L => { strasseS(L, 'night', { huss: 1 }); pose(ich, -18.6, 0, 24, -PI / 2, L, { aRx: .5, aRe: 1.6, aRz: -.3, headX: -.05 }, 'shock', { mouth: 'o' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  lp(0, -24, 3, 24, 60 * clamp(L.lt * 2), 0xffd8a0, 20); cm([-13, 5, 28, -21, 4, 24, 44], [-14, 4.8, 27, -21, 4, 24, 42], L.k); }, [[0, 'door_creak', .9]]);
// 64 «Ich ging die Treppe hoch.»: subo la escalera (desde arriba, de frente), cuadros de la boda en la pared
shot(81.75, 'S', null, L => { treppeS(L); const s = L.lt * 3.2; const [x, y, z] = stair(s); pose(ich, x, y, z, PI, L, { ...walkP(L.T, 0), aRx: .5, aRe: 1.6 }, 'determined', { mouth: 'flat' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  cm([THX + 1.5, y + 9, z - 11, THX, y + 3, z, 46], [THX + 1.5, y + 9, z - 10, THX, y + 3, z, 44], L.k); }, [[0, 'footsteps_wood', .7], [.5, 'creak', .5]]);
// 65 «HUSS! HUSS! HUSS!»: todo tiembla: los cuadros se tuercen, yo me agarro a la barandilla
shot(82.87, 'F', 'punch', L => { treppeS(L); const [x, y, z] = stair(4.5); pose(ich, x + 1.5, y, z, PI, L, { aRx: 1.4, aRz: -.6, aRe: .4, aLx: .5, aLe: 1.5 }, 'shock', { mouth: 'o', eyes: 'wide' }); show(BALL, 0, 0, 0); attach(BALL, ich.aL.hand, [0, -.4, .6], [0, 0, 0], 1); SHAKE = .9;
  cm([THX + 1.5, y + 10, z - 9, THX + 1.5, y + 3.4, z, 46], [THX + 1.3, y + 10, z - 8.2, THX + 1.5, y + 3.4, z, 44], L.k); hussWave(V(THX, 18, -26), L.T, .8); }, [[0, 'shake', .7], [.4, 'shake', .7], [.8, 'shake', .7], [.2, 'glass_rattle', .5]]);
// 66 «Immer lauter.»: subo más deprisa hacia la puerta del fondo
shot(84.34, 'C', null, L => { treppeS(L); const s = 9 + L.lt * 4.5; const [x, y, z] = stair(s); pose(ich, x, y, z, PI, L, { ...walkP(L.T * 1.4, 0), aRx: .5, aRe: 1.6 }, 'determined', { mouth: 'grimace' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); SHAKE = .4;
  cm([THX + 2, 10, 4, THX, y + 2, z, 46], [THX + 2, 12, 0, THX, y + 2.4, z, 44], L.k); hussWave(V(THX, 16, -26), L.T, .7); }, [[0, 'footsteps_wood', .8], [.6, 'heartbeat', .6]]);
// 67 «HUSS! HUSS! HUSS!»: la puerta del dormitorio tiembla en el marco; luz por las rendijas
shot(85.71, 'R', null, L => { treppeS(L); TH.DOOR.rotation.y = Math.sin(L.T * 40) * .02; TH.LP.intensity = 10; SHAKE = .7; cm([THX + .5, 17.5, -9, THX, 15.6, -26, 44], [THX + .5, 17.2, -11, THX, 15.6, -26, 42], L.k); hussWave(V(THX, 16, -26), L.T, 1); }, [[0, 'shake', .8], [.3, 'shake', .8], [.62, 'shake', .8], [.1, 'door', .5]]);
// 68 «Ich trat die Schlafzimmertür auf und rief:»: en el rellano, cojo carrerilla y doy una patada a la puerta (zoom lento)
shot(86.74, 'I', 'slow', L => { treppeS(L); const k = clamp((L.lt - .9) / .3); pose(ich, THX, 12, -22.5 + k * .4, PI, L, k > 0 ? { lRx: -1.6 * easeOut(k), lRk: .2, lean: -.2, aLx: .8, aLz: .4, aRx: .5, aRe: 1.6 } : { crouch: .15, aRx: .5, aRe: 1.6, aLx: .6 }, 'angry', { mouth: 'grimace' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); TH.DOOR.rotation.y = k > .6 ? .3 : 0; TH.LP.intensity = k > .6 ? 40 : 0;
  cm([THX + 5, 17, -14, THX, 15, -24, 46], [THX + 4, 16.5, -16, THX, 15, -24, 44], L.k); }, [[0, 'breath_heavy', .6], [1.15, 'kick', .9]]);
// 69 la puerta revienta hacia dentro: luz blanca que lo inunda todo
shot(88.10, 'F', 'punch', L => { treppeS(L); TH.DOOR.rotation.y = lerp(.3, 1.9, easeOut(clamp(L.lt / .3))); TH.LP.intensity = 120; pose(ich, THX, 12, -22, PI, L, { lRx: -.6, aLx: .8, aLz: .4, aRx: .5, aRe: 1.6 }, 'shock', { mouth: 'o' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); cm([THX + 2, 16, -14, THX, 15.5, -25, 46], [THX + 1.6, 16, -15, THX, 15.5, -25, 44], L.k); grade.uniforms.lift.value = .02; }, [[0, 'door_crash', 1], [.1, 'swoosh_up', .6]]);
// 70 «„Darf ich mittrainieren?“»: yo, iluminado por la luz, ojos brillantes, balón en alto
shot(88.77, 'C', 'punch', L => { treppeS(L); TH.DOOR.rotation.y = 1.9; TH.LP.intensity = 60; FILL.intensity = 30; pose(ich, THX, 12, -22.6, 0, L, { aRx: 2.7, aRz: .2, aRe: .3, aLx: .6, aLz: .2 }, 'happy', { mouth: 'open_smile', eyes: 'happy' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); onFace(ich, 6, -.2, 0, 42, L.k, 5.2); badge('gold', 'MITTRAINIEREN?', W / 2, H * .13, (L.lt - .35) * 4, 1, .95); }, [[0, 'shimmer', .7], [.35, 'ding_reveal', .7]]);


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
  clearFaces(); composer.render(); BLUR = 0; SHR = 70; SHC = null;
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
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.AUDIT = () => { const cs = [...new Set(FACES)].filter(c => c.root.visible); return { r: cs.map(c => { const [x, y, z] = proj(hp(c).add(V(0, .3, 0))); return [MAIN.includes(c) ? ['ich','papa','mama','oma','er','sie','mayor'][MAIN.indexOf(c)] : 'ex', +(x / W).toFixed(2), +(y / H).toFixed(2), +z.toFixed(2)]; }) }; };
window.DBG = { THREE, applyPose, hp, ich, papa, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, TH, KZ, WZ };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «Nachbarn»: de noche, la casa rosa brillando y temblando con ondas HUSS; delante, yo (HUSS) con el balón, alucinado; Papa y Oma tapándose los oídos a los lados; círculo rojo en la ventana.
// 2 «Mittrainieren?»: el rellano: la puerta del dormitorio abierta con luz blanca; yo de frente con el balón en alto y los ojos brillando.
function coverWord(c, t, x, y, size, font, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, (o.maxW || W * .9) / tw); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 12; c.lineWidth = o.lw || 20; c.strokeStyle = o.stroke || '#000'; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size * .8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function redCircle(c, x, y, rx, ry) { c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (const [lw, col] of [[30, '#ffffff'], [20, '#ff1a1a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath();
    for (let i = 0; i <= 120; i++) { const a = -1.9 + i / 120 * (6.283 + .5), w = 1 + Math.sin(a * 3 + 1) * .03 + (i > 100 ? (i - 100) * .004 : 0); const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.restore(); }
function coverShot(build) { COVER = { cam() {} }; const s = { t0: 50, t1: 51, tr: null, zoom: null, fn: build, sfx: [] }; S.push(s); FX2D.length = 0; renderShot(S.length - 1, 50.5, null, 0); S.pop(); COVER = null;
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); }
function vign(c, k = .6) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx;
  if (v === 0) { let WX_;
    coverShot(L => { strasseS(L, 'night', { huss: 1 }); DOF = 0; BLOOMMAX = .08;
      pose(ich, -13, 0, 24, PI / 2, L, { aRx: .5, aRe: 1.6, aRz: -.3, aLx: .9, aLz: .6, aLe: 1, lean: -.1 }, 'shock', { mouth: 'o', eyes: 'wide' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
      pose(papa, -12.4, 0, 20.6, PI / 2 + .35, L, { ...EARS }, 'angry', { mouth: 'grimace' }); pose(oma, -12.4, 0, 27.4, PI / 2 - .35, L, { ...EARS }, 'shock', { mouth: 'o' });
      cam([12, 6.2, 24], [-16, 5.6, 24], 46); WX_ = proj(hp(ich).add(V(0, .5, 0))); });
    vign(c, .55); redCircle(c, WX_[0], WX_[1], 110, 120);
    coverWord(c, 'MEINE NACHBARN', W / 2, H * .2, 120, 'Lucky', ['#ffffff', '#ffd0e0'], { maxW: W * .92 });
    coverWord(c, 'HUSS! HUSS!', W / 2, H * .36, 150, 'Lucky', ['#ff7aa8', '#ff1a5a'], { rot: -.05, lw: 24 }); }
  else { coverShot(L => { treppeS(L); TH.DOOR.rotation.y = 1.9; TH.LP.intensity = 260; DOF = 0; BLOOMMAX = .08;
      pose(ich, THX, 12, -22.6, 0, L, { aRx: 2.7, aRz: .2, aRe: .3, aLx: .6, aLz: .2 }, 'happy', { mouth: 'open_smile', eyes: 'happy' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
      cam([THX, 15.4, -10.5], [THX, 15.2, -24], 46); grade.uniforms.lift.value = .03; });
    vign(c, .5); coverWord(c, 'DARF ICH', W / 2, H * .2, 140, 'Lucky', ['#ffffff', '#ffe08a']); coverWord(c, 'MITTRAINIEREN?', W / 2, H * .3, 130, 'Lucky', ['#ffd23f', '#ff8a1a'], { maxW: W * .92 }); }
};

