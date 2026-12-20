// KLINGE — «In dieser Stadt hat jede Waffe einen Schadensmultiplikator.»
// Schwertburg: plaza con el altar de las armas, castillo con la espada de oro del rey, patio de entrenamiento; bosque con el molino viejo; el Kerker con el dragón.
// Motor de WEIHNACHT/TIEFSEE (HDRI, nubes, PBR, AO). Mundo en kwelt.js, reparto en kvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { UPD, LIT, RUNEM, burgstadt, wald, kerker, espada, espadaRey, schleim, steinwolf, felsgolem, drache, schild, glow } from './kwelt.js';
import { makeHeld, makeFreund, makeRitter, makeKoenig, makeWaechter, makeWache, makeVolk, HAIR } from './kvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 163.2, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 120, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const M2U = 3.95;
// nubes y luz: plaza medieval soleada, atardecer, bosque, noche, mazmorra
const NUBEN = await cloudLayer({ n: 34, y: 230, r: 780, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['blaubeuren_church_square', 'qwantani_sunset_puresky', 'forest_slope', 'qwantani_night_puresky', 'medieval_cafe', 'misty_pines']);
const ENVK = { day: ENV.blaubeuren_church_square, eve: ENV.qwantani_sunset_puresky, forest: ENV.forest_slope, night: ENV.qwantani_night_puresky, in: ENV.medieval_cafe, mist: ENV.misty_pines };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- materiales y escenarios ----------
const M = { grass: await pbrMat('leafy_grass', 160, { color: 0xc8e8a8 }), cobble: await pbrMat('cobblestone_floor_08', 26, { color: 0xf0e8dc }), pavers: await pbrMat('square_pavers', 10, { color: 0xe8e0d4 }),
  stone: await pbrMat('stone_wall_04', 3, { color: 0xd8d0c4 }), stone2: await pbrMat('stone_wall_04', 2, { color: 0xc8c0b4 }), wall: await pbrMat('stone_wall_04', 8, { color: 0xe4dccc }),
  roof: await pbrMat('clay_roof_tiles', 3, { color: 0xe8a080 }), brick: await pbrMat('medieval_red_brick', 1, { color: 0xd8a890 }),
  forest: await pbrMat('forest_ground_04', 120, { color: 0xd8e8c0 }), dirt: await pbrMat('park_dirt', 4, { repY: 80, color: 0xe8d8c0 }), rock: await pbrMat('mossy_rock', 1, { color: 0xc8c8c0 }),
  dungeon: await pbrMat('stone_wall_04', 10, { color: 0x7a7a88 }), dungeonFloor: await pbrMat('mossy_cobblestone', 14, { color: 0x8a8a90 }) };
const STX = 0, WAX = 3000, KEX = 6000;
const ST = await burgstadt(scene, STX, M); const WA = await wald(scene, WAX, M); const KE = await kerker(scene, KEX, M);
const SETS = { ST: ST.g, WA: WA.g, KE: KE.g };
for (const k in SETS) outline(SETS[k], OS);
const ALT = ST.ALT, ESTR = ST.ESTR, FELS = ST.FELS, BURGS = ST.BURG.userData.sword;
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const held = makeHeld(scene), freund = makeFreund(scene), ritter = makeRitter(scene), koenig = makeKoenig(scene), waechter = makeWaechter(scene);
ponPelo(held, ...HAIR.held); ponPelo(freund, ...HAIR.freund);
kitFace(held, 'hero'); kitFace(freund, 'kid'); kitFace(ritter, 'mustache'); kitFace(koenig, 'plain'); kitFace(waechter, 'plain');
const WACH = Array.from({ length: 4 }, (_, i) => makeWache(scene, i)); WACH.forEach(c => kitFace(c, 'plain'));
const VOLK = Array.from({ length: 26 }, (_, i) => makeVolk(scene, i)); VOLK.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'kid', 'girl', 'hero'][i % 6]));
const JUNG = Array.from({ length: 16 }, (_, i) => makeVolk(scene, i + 40, true)); JUNG.forEach((c, i) => kitFace(c, ['kid', 'girl', 'hero', 'kid', 'girl', 'plain'][i % 6]));
const CR = VOLK; const MAIN = [held, freund, ritter, koenig, waechter]; const POOL = [...MAIN, ...WACH, ...VOLK, ...JUNG];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const HSW = P_(espada({ kind: 'rust' })), FSW = P_(espada({ kind: 'legend' })), RSW = P_(espada({ kind: 'steel', len: 4 })), KSW = P_(espadaRey(1.25));
const SW = Array.from({ length: 6 }, (_, i) => P_(espada({ kind: i % 3 === 2 ? 'legend' : 'steel', len: 3.4 + (i % 2) * .4 })));
const SHLD = [P_(schild(0x1a3a8a)), P_(schild(0x8a1a2a))];
const mkG = (fn, n, s) => Array.from({ length: n }, () => { const m = fn(scene, s); P_(m.g); return m; });
const SLIME = mkG(schleim, 4, 1), WOLF = mkG(steinwolf, 3, 1), GOLEM = mkG(felsgolem, 2, 1); const DR = drache(scene, 1); P_(DR.g);
// partículas: confeti, polvo, chispas (instanciadas), lágrimas, sudor, óxido que se desprende, luciérnagas
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8ccb8, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const RUSTP = Array.from({ length: 40 }, () => P_(box(.18, .18, .06, mat(0xa8642e, { roughness: 1 }), .02, scene, 0, 0, 0)));
const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0x8a8478, { roughness: .9, flatShading: true }))));
const GOO = Array.from({ length: 16 }, () => P_(sphere(.4, new THREE.MeshPhysicalMaterial({ color: 0x5ae84a, roughness: .15, transparent: true, opacity: .85 }), scene, 0, 0, 0, 8, 6)));
const SL = new THREE.PointLight(0x6ae8ff, 0, 30, 1.4); scene.add(SL);   // luz de espada (azul o roja)
const RL = new THREE.PointLight(0xff2a2a, 0, 14, 2); scene.add(RL);   // luz roja (ojos/runas)
// ---------- ambiente ----------
const AIR = aire(scene, 300); const FLIES = aire(scene, 400); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, FLYK = 0;
const winLit = k => LIT.forEach(m => m.emissiveIntensity = k);
// día soleado de verano: cielo azul intenso con nubes blancas, sol cálido, sombras marcadas
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .98; setSky([.08, .32, .86], [.32, .6, .96], [.86, .9, .94]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? .8; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .95; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.62, .56, .44); sun.intensity = 3.2; sun.color.setRGB(1, .92, .76); rim.intensity = 1.8; rim.color.setRGB(1, .94, .82);
  scene.fog.color.setRGB(.82, .88, .96); scene.fog.density = .0009; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv(o.env ?? 'day', .45); winLit(0); BIRDSON = 1; FLYK = 0; }
// atardecer dorado (rayos naranjas, cielo rosa-violeta)
function golden(o = {}) { day({ env: 'eve', ...o }); sun.color.setRGB(1, .78, .56); sun.intensity = 3.0; setSky([.2, .3, .62], [.78, .62, .7], [1, .8, .6]); hemi.color.setRGB(.92, .86, .9); hemi.intensity = 1.0; hemi.groundColor.setRGB(.6, .5, .44); scene.fog.color.setRGB(.9, .76, .7); rim.color.setRGB(1, .72, .5); renderer.toneMappingExposure = 1.06; winLit(.7); }
// bosque de día: luz verde filtrada, niebla suave de profundidad, rayos de sol
function forest(o = {}) { day({ env: 'forest', ...o }); hemi.groundColor.setRGB(.36, .5, .28); scene.fog.color.setRGB(.66, .78, .62); scene.fog.density = .0035; sun.intensity = 2.8; BIRDSON = 1; WA.RAYS.forEach(r => r.visible = true); FLYK = .2; }
// noche: azul profundo con estrellas y luna, luciérnagas, ventanas cálidas
function night(fill = 30, o = {}) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.08; setSky([.02, .04, .14], [.06, .1, .28], [.16, .2, .4]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 600, -1200);
  hemi.intensity = .9; hemi.color.setRGB(.52, .62, 1); hemi.groundColor.setRGB(.26, .3, .4); sun.intensity = 1.3; sun.color.setRGB(.62, .72, 1); rim.intensity = 2; rim.color.setRGB(.6, .74, 1);
  scene.fog.color.setRGB(.06, .09, .2); scene.fog.density = o.fog ?? .0026; bloom.strength = .34; bloom.threshold = .78; FILL.intensity = fill; FILL.color.setRGB(.7, .8, 1); BIRDSON = 0; setEnv('night', .35); winLit(1.6); FLYK = o.flies ?? .5; WA.RAYS.forEach(r => r.visible = false); }
// mazmorra: oscura, antorchas naranjas, niebla espesa
function dungeon(fill = 18) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.05; setSky([.01, .01, .02], [.01, .01, .02], [.02, .02, .03]); sky.moon.visible = false; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .35; hemi.color.setRGB(.6, .6, .9); hemi.groundColor.setRGB(.2, .14, .1); sun.intensity = .35; sun.color.setRGB(.5, .6, 1); rim.intensity = 1.2; rim.color.setRGB(.4, .5, 1);
  scene.fog.color.setRGB(.02, .02, .05); scene.fog.density = .006; bloom.strength = .42; bloom.threshold = .7; FILL.intensity = fill; FILL.color.setRGB(1, .7, .45); BIRDSON = 0; setEnv('in', .22); FLYK = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  HSW.userData.morph(0); FSW.userData.glowK(1); FELS.split(0); WA.LOCH.visible = false; ALT.set('idle', 1, 0); DR.g.position.set(0, 0, 0); DR.g.rotation.set(0, 0, 0); DR.g.scale.setScalar(1);
  SLIME.forEach(s => { s.g.scale.setScalar(1); s.body.scale.setScalar(1); }); GOLEM.forEach(g => g.crumble(0)); WOLF.forEach(w => w.die(0));
  if (ritter.props.visor) ritter.props.visor.rotation.x = 0;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SL.intensity = 0; RL.intensity = 0; SPARK.count = 0; KE.RED.intensity = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; const FX2D = [];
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
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y + (ch.root.parent !== scene ? ch.root.parent.getWorldQuaternion(new THREE.Quaternion()).angleTo(new THREE.Quaternion()) * 0 : 0), fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .6 + dy, h.z + fz * d - fx * side], [h.x, h.y - .9, h.z], fov); }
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
const sleepF = (ch, T) => cara(ch, T, { eyes: 'closed', mouth: Math.sin(T * 1.6) > .3 ? 'o' : 'flat', noBlink: true });
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.3 + t * .9) * s * (.8 + r() * .5)); d.material.opacity = .32 * (1 - t / 1.2); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// tumbado boca arriba (cama/colchón) a la altura y; cabeza hacia -z local (ry) 
function lie(c, x, y, z, ry, L, pose = {}, side = 0) { put(c, x, y, z, ry); c.root.rotation.order = 'YXZ'; c.root.rotation.set(-PI / 2, ry, side); actuar(c, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1, ...pose }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// andar en línea: desde (x0,z0) hacia ry a velocidad v
function walk(c, L, x0, z0, ry, v = 2.2, i = 0, expr = 'neutral') { put(c, x0 + Math.sin(ry) * v * L.lt, Math.abs(Math.sin(L.T * 9 + i)) * .12, z0 + Math.cos(ry) * v * L.lt, ry); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr }); return c; }
// ---------- gente ----------
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'determined' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'laugh') { const j = Math.abs(Math.sin(L.T * 9 + i)); actuar(c, 0, [[0, i % 2 ? { aRx: 1.6, aRz: .05, aRe: .1, aLx: .9, aLz: -.4, aLe: 1.6, lean: .12 + j * .08, headX: -.1 } : { aLx: 1.1, aRx: 1.1, aLz: -.3, aRz: -.3, aLe: 1.8, aRe: 1.8, lean: .2 + j * .15, crouch: .05 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'kneel') { actuar(c, 0, [[0, { crouch: .9, lLx: 1.3, lLk: 1.6, lRx: -.2, lRk: 1.6, lean: .3, headX: .3, aLx: .3, aRx: .3 }]], { T: L.T }); cara(c, T, { expr: 'neutral' }); }
  else if (m === 'back') { actuar(c, 0, [[0, GEST.recoil]], { T: L.T }); cara(c, T, { expr: 'worried', mouth: 'o' }); c.root.position.x += Math.sin(c.root.rotation.y) * -L.lt * 2; c.root.position.z += Math.cos(c.root.rotation.y) * -L.lt * 2; }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'sitb') { sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); }
  else if (m === 'sitcheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }); laughF(c, T); }
    else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
// plano medio/entero de un personaje: cámara delante (yaw relativo a su ry), centro a la altura del pecho
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 4.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const _hb = new THREE.Box3(); function heightTo(ch, m) { ch.root.updateMatrixWorld(true); _hb.makeEmpty(); ch.root.traverseVisible(o => { if (o.isMesh && o !== ch.blob) _hb.expandByObject(o, false); }); const t = _hb.max.y - ch.root.position.y; ch.root.scale.multiplyScalar(m * M2U / t); return ch; }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const updFlags = () => {};
const norm_ = w => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
// tiempo de inicio de la n-ésima palabra que empieza por `w` (desde el segundo `after`)
const wt = (w, n = 1, after = 0) => { const q = norm_(w); let k = 0; for (const x of WORDS) { if (x[0] < after - .01) continue; if (norm_(x[2]).startsWith(q)) { k++; if (k === n) return +(x[0] - .02).toFixed(3); } } throw new Error('wt: ' + w + ' ' + n); };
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
  else if (b.kind === 'mult') { c.font = `400 64px Lilita`; const w = c.measureText(b.text).width + 110; c.fillStyle = 'rgba(14,16,28,.88)'; c.beginPath(); c.roundRect(-w / 2, -46, w, 92, 18); c.fill(); c.lineWidth = 7; c.strokeStyle = b.col || '#ffd23f'; c.stroke();
    c.save(); c.translate(-w / 2 + 44, 0); c.rotate(-.8); c.fillStyle = '#e8eef4'; c.fillRect(-5, -28, 10, 40); c.fillStyle = b.col || '#ffd23f'; c.fillRect(-14, 10, 28, 7); c.fillRect(-4, 16, 8, 14); c.restore();
    c.fillStyle = b.col || '#ffd23f'; c.textAlign = 'left'; c.fillText(b.text, -w / 2 + 84, 4); }
  c.restore(); }
// ---------- HUD de juego (paneles de neón como en la referencia; siempre en la zona segura y 300–700) ----------
const NEON = { y: '#ffe23a', g: '#3aff8a', r: '#ff3a4a', p: '#d84aff', c: '#3ae8ff', o: '#ffa03a' };
function panel(title, value, col = 'y', k = 1, o = {}) { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.4), cx = W / 2, cy = o.y ?? H * .17, w = o.w ?? 640, h = value ? 200 : 120, nc = NEON[col] || col;
  c.save(); c.translate(cx, cy); c.scale(s, s); c.globalAlpha = o.a ?? 1;
  c.shadowColor = nc; c.shadowBlur = 34; c.fillStyle = 'rgba(16,18,30,.86)'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowBlur = 24; c.lineWidth = 7; c.strokeStyle = nc; c.stroke();
  c.shadowBlur = 0; c.lineWidth = 12; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(sx * w / 2, sy * (h / 2 - 34)); c.lineTo(sx * w / 2, sy * h / 2); c.lineTo(sx * (w / 2 - 34), sy * h / 2); c.stroke(); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `400 ${value ? 44 : 54}px Lilita`; c.fillStyle = nc; c.fillText(title, 0, value ? -h / 2 + 46 : 4);
  if (value) { c.fillStyle = nc; c.fillRect(-w * .32, -h / 2 + 78, w * .64, 4); c.font = `400 ${o.vs ?? 92}px Lilita`; c.lineWidth = 10; c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(value, 0, 36); c.fillStyle = o.vc || '#ffffff'; c.fillText(value, 0, 36); }
  c.restore(); }); }
// etiqueta ×N sobre un arma (3D → pantalla)
const mult = (text, w3, k, col) => BAD_.push({ kind: 'mult', text, w3, col, s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
// número que sube de a a b (formato alemán)
const fmt = v => v >= 1000 ? Math.round(v).toLocaleString('de-DE') : v >= 10 ? Math.round(v).toString() : v.toFixed(2).replace('.', ',').replace(/0$/, '').replace(/,$/, '');
const countUp = (a, b, k, e = easeOut) => fmt(lerp(a, b, e(clamp(k))));
// ---------- espada en la mano ----------
// grip: la espada sale del puño hacia delante/arriba; rx inclina la hoja
function holdSw(sw, ch, side = 'R', rx = 1.4, o = {}) { const h = (side === 'L' ? ch.aL : ch.aR).hand; attach(sw, h, [0, -.34, .12], [PI - rx, 0, o.rz ?? 0], o.s ?? 1); return sw; }
// golpe con la espada: k 0 = arriba (preparado), .4 = impacto, 1 = recuperado
const swingP = (k, ex = {}) => { const a = k < .35 ? lerp(.9, 2.9, easeOut(k / .35)) : k < .5 ? lerp(2.9, .2, easeIn((k - .35) / .15)) : lerp(.2, .7, easeOut((k - .5) / .5)); return { aRx: a, aRz: .1, aRe: .4, aLx: .5, aLe: 1, lean: k > .35 && k < .7 ? .22 : -.05, twist: k < .35 ? -.25 : .2, lLx: .4, lRx: -.3, lRk: .3, crouch: .1, ...ex }; };
const guardP = (ex = {}) => ({ aRx: 1.2, aRz: -.15, aRe: 1.1, aLx: .9, aLz: -.3, aLe: 1.4, lLx: .35, lRx: -.3, lRk: .25, crouch: .18, lean: .06, ...ex });
const raiseP = (ex = {}) => ({ aRx: 3.0, aRz: .15, aRe: .1, aLx: .4, aLz: -.2, aLe: .5, headX: -.25, lean: -.08, ...ex });
// chispas instanciadas (golpes, magia); col = hex
const _fd = new THREE.Object3D(), _fc = new THREE.Color();
function sparks(L, c, t0, o = {}) { let n = SPARK.count; const r = RNG(o.seed ?? 5), t = L.lt - t0; if (t < 0 || t > (o.dur ?? 1)) return; _fc.setHex(o.col ?? 0xffd23f);
  for (let i = 0; i < (o.n ?? 60) && n < 900; i++, n++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), v = (o.v ?? 8) * (.4 + r() * .8), k = 1 - Math.exp(-t * 4);
    _fd.position.set(c.x + Math.sin(b) * Math.cos(a) * v * k, c.y + Math.cos(b) * v * k * .7 + (o.up ?? 0) * t - (o.g ?? 6) * t * t, c.z + Math.sin(b) * Math.sin(a) * v * k); _fd.scale.setScalar(Math.max(.01, 1 - t / (o.dur ?? 1)) * (o.s ?? .35) * (.6 + r() * .6)); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = n > 0; }
// motas que flotan alrededor de un punto (aura de la espada)
function aura(L, c, col, n = 40, r0 = 1.5, seed = 3) { let k = SPARK.count; const r = RNG(seed); _fc.setHex(col);
  for (let i = 0; i < n && k < 900; i++, k++) { const a = r() * 6.283 + L.T * (.5 + r()), h = ((r() + L.T * .4) % 1), rr = r0 * (.4 + r() * .6); _fd.position.set(c.x + Math.cos(a) * rr, c.y + h * 4 - 1, c.z + Math.sin(a) * rr); _fd.scale.setScalar(.16 * (1 - h)); _fd.updateMatrix(); SPARK.setMatrixAt(k, _fd.matrix); SPARK.setColorAt(k, _fc); }
  SPARK.count = k; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = true; }
// trozos de roca que saltan (golpes contra golems/peñasco)
function rocks(L, c, t0, n = 10, s = 1) { ROCKS.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 7 + 2), t = L.lt - t0; if (t < 0 || t > 1.6) return; const a = r() * 6.283, v = (5 + r() * 6) * s; let y = c.y + (6 + r() * 5) * t - 14 * t * t; if (y < .4) y = .4;
  show(m, c.x + Math.cos(a) * v * t, y, c.z + Math.sin(a) * v * t, t * 6 + i, s * (.6 + r() * .6)); }); }
// gotas de baba del slime
function goo(L, c, t0, n = 12) { GOO.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 5 + 1), t = L.lt - t0; if (t < 0 || t > 1.2) return; const a = r() * 6.283, v = 4 + r() * 4; let y = c.y + 1 + (5 + r() * 3) * t - 12 * t * t; if (y < .3) y = .3; show(m, c.x + Math.cos(a) * v * t, y, c.z + Math.sin(a) * v * t, 0, .6 + r() * .6); }); }
// óxido que se desprende de la hoja
function rustFall(L, sw, t0, n = 30) { sw.updateMatrixWorld(true); RUSTP.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 3 + 7), t = L.lt - t0 - r() * .5; if (t < 0 || t > 1.4) return; const p = sw.localToWorld(V(0, .6 + r() * 2.8, 0)); show(m, p.x + (r() - .5) * 1.4 * t, Math.max(.1, p.y - 7 * t * t), p.z + (r() - .5) * 1.4 * t, t * 9, 1); }); }
const swTip = sw => { sw.updateMatrixWorld(true); return sw.localToWorld(V(0, 3.4, 0)); };
const swMid = sw => { sw.updateMatrixWorld(true); return sw.localToWorld(V(0, 2, 0)); };
const KEY = /^(Stadt|Waffe|Schadensmultiplikator|Ritter|dreißigfachen|dreißigmal|König|legendäres|vierzigtausendfachen|neun|Generationen|Burgmauer|gefährlich|sechzehnten|Geburtstag|zufällige|Marktplatz|Altar|Freund|blau|neunzigfachen|jubelten|klatschte|flackerte|aus|rostiges|Schwert|lächerlichen|null|Komma|drei|Händen|ausgelacht|Wald|Schleim|unbesiegbar|Stunde|Leben|Nachricht|Monster|besiegt|zehn|Prozent|geheime|Fähigkeit|stärker|Limit|niemand|Nacht|heimlich|Steinwölfe|dreißig|Felsgolems|siebzig|Golem|gestorben|Dutzenden|Zehnfache|verwandeln|Rost|Klinge|schwarz|rote|Zeichen|Monate|fünfhundert|Fünfhundert|Felsen|vierzigtausend|Boden|Mühle|Kerker|Waffen|Wänden|Augen|Drache|Vorfahren|Ende|Kopf|Maul|verbrennen|sprach|tausenden|Jahren|dich|Teil|zwei)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas de KLINGE =====
const PUP0 = ST.PUP.map(d => [d.position.clone(), d.rotation.clone()]);
function stSet(o = {}) { use('ST'); ST.PUP.forEach((d, i) => { d.visible = true; d.position.copy(PUP0[i][0]); d.rotation.copy(PUP0[i][1]); }); if (o.night) night(o.fill ?? 30); else if (o.gold) golden(); else day(); if (!o.night) FILL.intensity = o.fill ?? 22; sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function waSet(o = {}) { use('WA'); if (o.night) night(o.fill ?? 26, { fog: .004 }); else forest(); sh(o.c ?? V(WAX, 0, 0), o.sh ?? 40); }
function keSet(o = {}) { use('KE'); dungeon(o.fill ?? 18); sh(o.c ?? V(KEX, 0, 0), o.sh ?? 40); }
// estatuas de piedra de los reyes antepasados (9 generaciones)
const STONE = mat(0xc8c2b4, { roughness: .85, flatShading: false });
const STAT = Array.from({ length: 3 }, () => { const k = makeKoenig(scene); k.root.traverse(m => { if (m.isMesh && m !== k.blob) m.material = STONE; }); k.setFace = () => {}; P_(k.root); k.root.visible = false; return k; });
function statue(k, x, z, ry, s = 1.6) { const r = k.root; r.visible = true; r.position.set(x, 3, z); r.rotation.set(0, ry, 0); r.scale.setScalar(s); applyPose(k, { aRx: 1.0, aRe: 1.2, aLx: .2 }); return r; }
const SOCK = Array.from({ length: 3 }, () => P_(box(5, 3, 5, M.stone2, .2, scene, 0, 0, 0)));
// muro de bloques que se derrumba (golpe del rey)
const WALLB = Array.from({ length: 24 }, (_, i) => P_(box(3.8, 2.4, 3, M.wall, .15, scene, 0, 0, 0)));
function muro(L, x, z, t0 = 99) { WALLB.forEach((b, i) => { const c = i % 6, r = Math.floor(i / 6), bx = x - 9.5 + c * 3.9 + (r % 2) * 1.9, by = 1.2 + r * 2.45; const t = L.lt - t0, R = RNG(i * 9 + 1);
  if (t <= 0) show(b, bx, by, z, 0, 1); else { const vx = (R() - .5) * 18, vz = -8 - R() * 14, vy = 6 + R() * 10; let y = by + vy * t - 16 * t * t; if (y < 1.2) y = 1.2; show(b, bx + vx * t, y, z + vz * t, 0, 1).rotation.set(R() * 6 * t, R() * 4 * t, R() * 5 * t); } }); }
// pancarta «16» sobre el altar
const BAN16 = P_(textPlane(16, 3.6, 960, 216, (c, w, h) => { c.fillStyle = '#5a1a7a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffd23f'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20); txt(c, '16. GEBURTSTAG', w / 2, h / 2 + 6, 120, '#ffd23f'); }, .25));
// espada de madera (el chico que se rinde)
const HOLZ = P_(espada({ kind: 'steel', len: 2.6 })); HOLZ.userData.bladeM.color.setHex(0xb88a52); HOLZ.userData.bladeM.metalness = 0; HOLZ.userData.bladeM.roughness = .8;
// persona con arma y su etiqueta ×N
function armed(c, sw, x, z, ry, L, pose = {}, rx = 1.3) { put(c, x, 0, z, ry); actuar(c, 0, [[0, { aRx: 1.2, aRe: .6, aLx: .2, ...pose }]], { T: L.T }); holdSw(sw, c, 'R', rx); return c; }
const ALT0 = V(0, 0, 0);
// rey en el trono
const kingSit = (L, pose = {}, expr = 'smug') => { sit(koenig, 0, ESTR.seat.y, -89, 0, L, { aRx: .55, aRe: .9, aLx: .5, aLe: .9, ...pose }); cara(koenig, L.T, { expr }); };
// guardias a los lados del estrado
const guards = L => [-1, 1].forEach((s, i) => { put(WACH[i], s * 9, 3, -82, 0); actuar(WACH[i], 0, [[0, { aRx: .2, aLx: .2 }]], { T: L.T }); cara(WACH[i], L.T + i, { expr: 'neutral' }); });
// cola de jóvenes delante del altar (z>13)
function cola(L, n = 6, from = 0, o = {}) { for (let i = 0; i < n; i++) { const c = JUNG[from + i]; const z = 18 + i * 3.6, x = Math.sin(i * 1.9) * 1.2; put(c, x, Math.abs(Math.sin(L.T * 6 + i)) * (o.hop ?? .1), z, PI + Math.sin(i) * .2); actuar(c, 0, [[0, o.pose ?? { aLx: .2, aRx: .2, headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: o.mouth }); } }
// ciudad viva: gente alrededor del altar mirando
const plazaCrowd = (L, n = 16, mode = 'idle', o = {}) => crowdAt(L, o.cx ?? 0, o.cz ?? 0, n, o.r0 ?? 18, o.r1 ?? 34, o.seed ?? 5, { mode, face: o.face ?? V(0, 4, 0), gap: o.gap ?? 1.0, list: o.list ?? VOLK, expr: o.expr });
// barra de vida de un monstruo (como en la referencia): nombre + barra
function hpbar(name, frac, col = '#3aff6a', k = 1) { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.4), w = 560, y = H * .17; c.save(); c.translate(W / 2, y); c.scale(s, s);
  c.fillStyle = 'rgba(16,18,30,.85)'; c.beginPath(); c.roundRect(-w / 2 - 20, -70, w + 40, 130, 18); c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke();
  c.font = '400 46px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(name, 0, -34);
  c.fillStyle = '#3a0a10'; c.beginPath(); c.roundRect(-w / 2, 0, w, 38, 10); c.fill(); const f = clamp(frac); c.fillStyle = f > .3 ? col : '#ff3a3a'; c.beginPath(); c.roundRect(-w / 2, 0, Math.max(10, w * f), 38, 10); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-w / 2 + 6, 4, Math.max(0, w * f - 12), 9); c.restore(); }); }
// puesto en el bosque: posición relativa al claro
const WP = (x, z) => V(WAX + x, 0, z);
// hoguera en el claro (noche de la transformación)
const FEUER = P_(new THREE.Group()); { for (let i = 0; i < 5; i++) { const l = cyl(.25, .25, 3, mat(0x5a3a22, { roughness: .9 }), 8, FEUER, 0, .3, 0); l.rotation.set(PI / 2, i * 1.25, 0); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; sphere(.5, mat(0x7a7670, { roughness: .9 }), FEUER, Math.cos(a) * 1.7, .2, Math.sin(a) * 1.7, 8, 6); }
  const fl = [0, 1, 2].map(i => { const c = new THREE.Mesh(new THREE.ConeGeometry(.7 - i * .18, 2 - i * .4, 7), glow([0xff6a1a, 0xffa030, 0xffe070][i], 2.6)); c.position.y = 1 + i * .2; c.userData.noAO = true; FEUER.add(c); return c; });
  const fL = new THREE.PointLight(0xff8a3a, 35, 22, 1.8); fL.position.y = 2; FEUER.add(fL); UPD.push(T => { fl.forEach((c, i) => c.scale.set(1 + Math.sin(T * 13 + i) * .12, 1 + Math.sin(T * 17 + i * 2) * .22, 1)); fL.intensity = 35 * (.85 + Math.sin(T * 11) * .15); }); }
// el dragón dentro del Kerker (escala .7, avanza a lo largo de -z → +z)
const DRS = .72; const drAt = (z, ry = 0) => { show(DR.g, KEX, 0, z, ry, DRS); return DR; };
// boca que habla (mandíbula siguiendo las palabras de un tramo)
const talkJaw = (T, a, b) => { const w = spoken(a, b).find(w => T >= w[0] && T < w[1]); return w ? .25 + Math.abs(Math.sin((T - w[0]) * 18)) * .35 : .08; };
// el Held con la espada negra (después de la transformación)
const blackSw = () => { HSW.userData.morph(1); return HSW; };
const swGlow = (L, k = 1) => { const m = swMid(HSW); RL.color.setHex(0xff2a2a); RL.intensity = 14 * k; RL.position.copy(m); };
// cámara sobre la cabeza del dragón: d = distancia delante del hocico, side = ángulo lateral, up = altura extra
function drCam(L, d, side = 0, up = 0, fov = 42, d2 = null, k = L.k) { DR.head.updateMatrixWorld(true); const h = DR.head.localToWorld(V(0, .5, 3)), f = DR.head.localToWorld(V(0, .5, 8)).sub(h).normalize(); f.y = 0; f.normalize();
  const dd = lerp(d, d2 ?? d * .92, easeInOut(k)), c = Math.cos(side), s = Math.sin(side), dir = V(f.x * c - f.z * s, 0, f.x * s + f.z * c); cam([h.x + dir.x * dd, h.y + up, h.z + dir.z * dd], [h.x, h.y - .5, h.z], fov); }
const firstWeapR = () => KE.WEAP.find(w => w.position.x > 0 && w.userData && w.userData.rm);
// ===== A: gancho, el rey, la ceremonia, la espada oxidada (0 – 53,5 s) =====
// 1 «In dieser Stadt hat jede Waffe» golpe de zoom sobre la plaza soleada: el castillo con la espada de oro, gente armada con etiquetas ×N flotando
shot(0, 'Z', null, L => { stSet({ c: V(0, 0, 10), sh: 70 }); ALT.set('idle', 1, L.T);
  armed(VOLK[0], SW[0], -7, 22, .35, L, { aRx: 1.5 }); armed(VOLK[1], SW[1], 6, 26, -.4, L, { aRx: 2.6 }); armed(VOLK[3], SW[3], -2, 30, .1, L, { aRx: 1.9 }); armed(JUNG[0], SW[4], 3, 18, -.2, L, { aRx: 1.3 });
  [VOLK[0], VOLK[1], VOLK[3], JUNG[0]].forEach((c, i) => cara(c, L.T + i, { expr: 'happy' }));
  plazaCrowd(L, 14, i => ['walk', 'talk', 'idle', 'wave'][i % 4], { cz: 24, r0: 8, r1: 26, face: V(0, 4, 60) });
  cm([0, 26, 78, 0, 16, -10, 48], [0, 14, 52, 0, 8, 10, 46], L.k, easeOut);
  mult('×7', swTip(SW[0]), (L.lt - .15) / .2); mult('×12', swTip(SW[1]), (L.lt - .3) / .2, '#3aff8a'); mult('×3', swTip(SW[3]), (L.lt - .45) / .2); mult('×5', swTip(SW[4]), (L.lt - .6) / .2, '#3ae8ff'); },
  [[.3, 'sword_draw', .6], [.6, 'crowd_murmur', .5]]);
// 2 «Schadensmultiplikator.» herrero levanta una espada recién forjada; el panel DAMAGE MULTIPLIER aparece
shot(1.22, 'F', null, L => { stSet({ c: V(40, 0, 30) }); const c = VOLK[4]; armed(c, SW[2], 38, 36, -2.2, L, { aRx: lerp(1.2, 2.5, easeOut(L.k * 2)), aRe: .3 }, 1.2); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
  onBody(c, 10, .35, .06, 40, L.k, 9); panel('DAMAGE MULTIPLIER', null, 'y', (L.lt - .1) / .25); mult('×12', swTip(SW[2]), (L.lt - .3) / .2); sparks(L, swTip(SW[2]), .35, { n: 30, col: 0xffd23f, v: 3, g: 2, s: .25 }); },
  [[.2, 'anvil', .7], [.4, 'sparkle', .6]]);
// 3 «Siehst du den Ritter da?» el caballero cruza la plaza, la gente se aparta a su paso
shot(2.43, 'W', null, L => { stSet({ c: V(0, 0, 30) }); const p = caminar(ritter, L.lt, { x: -3, z: 18, ry: .25, speed: 3.2, T: L.T }); holdSw(RSW, ritter, 'R', .3, { rz: .2 });
  plazaCrowd(L, 10, 'back', { cx: p.x, cz: p.z + 6, r0: 7, r1: 15, face: ritter.root.position, gap: 1.4 });
  onBody(ritter, 13, .5, .08, 42, L.k, 11, .3); }, [[.05, 'armor_step', .8], [.5, 'armor_step', .8]]);
// 4 «Sein Schwert hat einen dreißigfachen» desenvaina la espada: destello en la hoja
shot(3.31, 'C', null, L => { stSet({ c: V(0, 0, 20) }); put(ritter, 0, 0, 20, .1); const k = easeOut(clamp(L.lt / .45)); actuar(ritter, 0, [[0, { aRx: lerp(.3, 2.6, k), aRz: .2, aRe: lerp(1, .1, k), aLx: .5, aLe: .8, headX: -.2 }]], { T: L.T }); holdSw(RSW, ritter, 'R', lerp(.3, .1, k));
  onBody(ritter, 9, -.25, .02, 42, L.k, 8, -.1, 3.9); if (L.lt > .4) sparks(L, swTip(RSW), .4, { n: 25, col: 0xffffff, v: 2, g: 0, s: .3, dur: .5 }); }, [[.1, 'sword_draw', 1], [.45, 'shing', .8]]);
// 5 «Multiplikator.» la hoja en primer plano, panel DAMAGE CHECK ×30
shot(4.45, 'S', null, L => { stSet({ c: V(0, 0, 20) }); put(ritter, 0, 0, 20, .1); actuar(ritter, 0, [[0, { aRx: 2.6, aRz: .2, aRe: .1, aLx: .5, aLe: .8, headX: -.2 }]], { T: L.T }); holdSw(RSW, ritter, 'R', .1); cara(ritter, L.T, { expr: 'smug' });
  const t = swMid(RSW); cm([t.x + 5, t.y - 1, t.z + 7, t.x, t.y, t.z, 38], [t.x + 4, t.y - .5, t.z + 6, t.x, t.y + .4, t.z, 36], L.k); panel('DAMAGE CHECK', '×30', 'y', (L.lt - .05) / .25); }, [[.1, 'ding_good', .7]]);
// 6 «Das heißt, jeder Schlag von ihm» golpe contra un muñeco de entrenamiento (de tres cuartos, se le ve la cara)
shot(5.44, 'W', null, L => { stSet({ c: V(34, 0, -40) }); put(ritter, 30.5, 0, -36.5, 2.4); const k = clamp(L.lt / 1.1); actuar(ritter, 0, [[0, swingP(k)]], { T: L.T }); holdSw(RSW, ritter, 'R', 1.5); cara(ritter, L.T, { expr: 'angry', mouth: 'grimace' });
  cm([27, 6.5, -52, 32, 4.8, -38.5, 46], [27.6, 6.5, -52.6, 32, 4.8, -38.5, 44], L.k); }, [[.3, 'whoosh', .7], [.62, 'hit_wood', .9]]);
// 7 «trifft dreißigmal härter als normal.» el muñeco sale volando hecho astillas; panel comparación
shot(6.72, 'Z', 'punch', L => { stSet({ c: V(34, 0, -40) }); put(ritter, 30.5, 0, -36.5, 2.4); actuar(ritter, 0, [[0, swingP(.75)]], { T: L.T }); holdSw(RSW, ritter, 'R', 1.5); cara(ritter, L.T, { expr: 'smug' });
  const d = ST.PUP[0]; d.position.set(34 + L.lt * 9, Math.max(0, L.lt * 14 - 16 * L.lt * L.lt), -40 - L.lt * 6); d.rotation.z = -L.lt * 4; dust(V(34, 0, -40), 0, L.lt, 8, 1); sparks(L, V(33, 4.5, -39.5), 0, { n: 60, col: 0xd8b070, v: 9, s: .4 });
  cm([26, 7, -55, 33, 5, -39, 50], [25.4, 7.5, -55.6, 34, 5, -40, 52], L.k); panel('NORMAL: 10   ×30: 300', null, 'y', (L.lt - .15) / .25, { w: 760 }); }, [[0, 'impact', 1], [.1, 'wood_break', .8]]);
// 8 «Deshalb traut sich niemand,» la gente baja la mirada; el caballero de brazos cruzados
shot(8.18, 'R', null, L => { stSet({ c: V(0, 0, 24) }); put(ritter, 0, 0, 24, 0); actuar(ritter, 0, [[0, GEST.cross]], { T: L.T }); holdSw(RSW, ritter, 'R', -1.4); cara(ritter, L.T, { expr: 'smug' });
  plazaCrowd(L, 10, 'back', { cz: 24, r0: 7, r1: 14, face: V(0, 4, 24), gap: 1.6 }); onBody(ritter, 14, 0, .2, 44, L.k, 12); }, [[.2, 'crowd_murmur', .5]]);
// 9 «ihn herauszufordern.» un chico con espada de madera la suelta y sale corriendo; el caballero al fondo
shot(9.24, 'C', null, L => { stSet({ c: V(0, 0, 24) }); const c = JUNG[3]; const run = L.lt > .35; if (!run) { put(c, -1.5, 0, 22, PI * .9); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); show(HOLZ, -1, 3, 20.6, 0).rotation.z = -L.lt * 4; } else { caminar(c, L.lt - .35, { x: -1.5, z: 22, ry: -.9, run: true, T: L.T }); show(HOLZ, -1, .3, 20.6, 0, 1).rotation.set(PI / 2, 0, .4); }
  cara(c, L.T, { expr: 'shock', mouth: 'grimace' }); put(ritter, 2, 0, 12, -.2); actuar(ritter, 0, [[0, GEST.cross]], { T: L.T }); cara(ritter, L.T, { expr: 'smug' });
  cm([-3, 5.5, 36, 0, 4.5, 17, 44], [-3.5, 5.5, 35, 0, 4.5, 17, 44], L.k); }, [[.3, 'drop_wood', .8], [.45, 'run_steps', .6]]);
// 10 «Aber die stärkste Waffe» grúa por el castillo hasta la espada de oro gigante con su halo
shot(10.08, 'S', null, L => { stSet({ c: V(0, 0, -100), sh: 110 }); cm([0, 10, 10, 0, 30, -100, 50], [0, 34, 20, 0, 70, -130, 46], L.k); }, [[.1, 'choir', .6], [.3, 'whoosh_up', .6]]);
// 11 «gehört dem König.» el rey en el trono con su guardia, zoom
shot(11.0, 'Z', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L); holdSw(KSW, koenig, 'R', .25); guards(L); cm([0, 10, -58, 0, 9, -89, 46], [0, 9.6, -66, 0, 9, -89, 42], L.k); }, [[.05, 'fanfare', .8]]);
// 12 «Sein legendäres Schwert» el rey se levanta y alza la espada de oro: rayos de luz
shot(12.15, 'F', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); const k = easeOut(clamp(L.lt / .5)); actuar(koenig, 0, [[0, raiseP({ aRx: lerp(.6, 3, k) })]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'determined' });
  SL.color.setHex(0xffd060); SL.intensity = 120 * k; SL.position.copy(swTip(KSW)); aura(L, swMid(KSW), 0xffe070, 50, 2); guards(L); onBody(koenig, 15, .15, .05, 46, L.k, 14, .05, 5.4); }, [[.1, 'magic_hit', .8], [.3, 'choir', .5]]);
// 13 «hat einen unglaublichen» la hoja de oro con gemas de cerca, de lado
shot(13.4, 'S', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'determined' }); SL.color.setHex(0xffd060); SL.intensity = 80; SL.position.copy(swTip(KSW));
  const t = swMid(KSW); aura(L, t, 0xffe070, 40, 2); cm([t.x + 7, t.y - 2.5, t.z + 5, t.x, t.y - .5, t.z, 40], [t.x + 6.4, t.y - 1.5, t.z + 5.6, t.x, t.y + .5, t.z, 38], L.k); }, [[.1, 'shimmer', .7]]);
// 14 «vierzigtausendfachen Multiplikator,» la gente se arrodilla; panel LEGENDARY HEIRLOOM con la cuenta
shot(14.5, 'Z', null, L => { stSet({ c: V(0, 0, -70) }); put(koenig, 0, 3, -84, 0); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); SL.color.setHex(0xffd060); SL.intensity = 300; SL.position.copy(swTip(KSW)); guards(L);
  crowdAt(L, 0, -58, 14, 4, 18, 9, { mode: 'kneel', face: V(0, 6, -86), gap: 2.2 }); cm([12, 6, -40, 0, 9, -84, 46], [9, 7, -46, 0, 9, -84, 44], L.k);
  panel('LEGENDARY HEIRLOOM', '×' + countUp(1, 40000, (L.lt - .1) / 1.1), 'y', (L.lt) / .25, { vs: 96 }); }, [[.1, 'counter', .6], [1.2, 'ding_good', .8]]);
// 15 «und seine Familie bewacht es» dos guardias cruzan las lanzas delante del rey
shot(16.06, 'W', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L); holdSw(KSW, koenig, 'R', .25); const k = easeOut(clamp(L.lt / .4));
  [-1, 1].forEach((s, i) => { const w = WACH[i]; put(w, s * 2.6, 3, -78, -s * .5); actuar(w, 0, [[0, { aRx: lerp(.2, 1.6, k), aRz: -s * .1 * 0, aRe: .2, aLx: .3 }]], { T: L.T }); cara(w, L.T, { expr: 'determined' }); holdSw(SW[i], w, 'R', lerp(1.4, .5, k), { rz: s * -.6 * k }); });
  cm([0, 8, -60, 0, 8, -84, 44], [0, 8, -63, 0, 8, -84, 42], L.k); }, [[.3, 'sword_clang', .8]]);
// 16 «seit neun Generationen.» estatuas de piedra de los reyes antepasados a los lados de la alfombra; panel FAMILY HEIRLOOM 9 GENERATIONEN
shot(17.1, 'R', null, L => { stSet({ c: V(0, 0, -60) }); STAT.forEach((k, i) => { const s = i === 1 ? 1 : -1; show(SOCK[i], s * 6, 1.5, -64 + i * 9, 0); statue(k, s * 6, -64 + i * 9, -s * .5); });
  cm([0, 7, -26, 0, 8, -60, 48], [0, 7.5, -30, 0, 8, -60, 46], L.k); panel('FAMILY HEIRLOOM', '9 GENERATIONEN', 'y', (L.lt - .1) / .25, { vs: 70 }); }, [[.2, 'choir', .5], [.4, 'stone_scrape', .4]]);
// 17 «Ein einziger Schlag damit,» el rey da un tajo al aire: onda dorada
shot(18.2, 'F', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); const k = clamp(L.lt / 1.0); actuar(koenig, 0, [[0, swingP(k)]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'angry', mouth: 'grimace' });
  SL.color.setHex(0xffd060); SL.intensity = 120; SL.position.copy(swTip(KSW)); if (k > .4) sparks(L, swTip(KSW), .42, { n: 90, col: 0xffd060, v: 14, g: 0, s: .5, dur: .7 });
  onBody(koenig, 12, -.4, .02, 44, L.k, 11, -.2, 4.2); }, [[.3, 'whoosh_big', 1], [.45, 'magic_hit', .9]]);
// 18 «und eine ganze Burgmauer stürzt ein.» un muro de bloques se derrumba: piedras, polvo
shot(19.45, 'Z', 'punch', L => { stSet({ gold: true, c: V(-40, 0, -60) }); muro(L, -40, -62, .08); dust(V(-40, 1, -62), .1, L.lt, 20, 2.4); rocks(L, V(-40, 4, -62), .1, 14, 1.4);
  cm([-30, 7, -30, -40, 5, -62, 46], [-31, 8, -28, -40, 4, -62, 48], L.k); }, [[0, 'impact', 1], [.1, 'rocks_fall', 1], [.4, 'rumble', .7]]);
// 19 «Doch niemand ahnte,» la gente se dispersa; en medio, yo (pequeño) mirando el castillo
shot(21.09, 'B', 'slow', L => { stSet({ gold: true, c: V(0, 0, 30) }); put(held, 0, 0, 30, PI); actuar(held, 0, [[0, { headX: -.3, aLx: .1, aRx: .1 }]], { T: L.T }); cara(held, L.T, { expr: 'neutral' });
  plazaCrowd(L, 12, 'walk', { cz: 30, r0: 6, r1: 20, face: V(0, 0, 80) }); cm([0, 4, 44, 0, 8, -40, 46], [0, 4.6, 38, 0, 9, -40, 44], L.k); });
// 20 «dass ausgerechnet ich ihm eines Tages» primer plano: mi cara; un destello rojo fugaz (la espada negra del futuro)
shot(22.08, 'C', null, L => { stSet({ gold: true, c: V(0, 0, 30) }); put(held, 0, 0, 30, 0); actuar(held, 0, [[0, { aRx: .3, headX: .05 }]], { T: L.T }); cara(held, L.T, { expr: 'determined' });
  const f = L.lt > .55 && L.lt < .85; if (f) { TINT = 'rgba(120,0,10,.35)'; holdSw(HSW, held, 'R', 1.2); HSW.userData.morph(1); actuar(held, 0, [[0, { aRx: 1.4, aRe: .6, headX: .05 }]], { T: L.T }); RL.intensity = 120; RL.position.copy(swMid(HSW)); }
  onFace(held, 4.2, .1, .4, 38, L.k, 3.8); }, [[.55, 'heartbeat', 1], [.6, 'dark_hit', .7]]);
// 21 «gefährlich werden würde.» el rey entorna los ojos desde el balcón
shot(23.2, 'W', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L, { aRx: 1.9, aRz: -.5, aRe: 2.3 }, 'sus'); onFace(koenig, 5, .1, -.6, 38, L.k, 4.4); }, [[.2, 'tension', .6]]);
// 22 «Denn an deinem sechzehnten Geburtstag» la pancarta 16. GEBURTSTAG sobre el altar, los jóvenes llegan
shot(24.28, 'S', null, L => { stSet({ c: V(0, 0, 10) }); show(BAN16, 0, 15, -4, 0); ALT.set('idle', 1, L.T); cola(L, 7, 0, { hop: .3 }); cm([0, 9, 46, 0, 9, 0, 46], [0, 10, 40, 0, 10, 0, 44], L.k); }, [[.1, 'fanfare', .7], [.4, 'crowd_cheer', .4]]);
// 23 «bekommt jeder eine» una chica delante del altar: la luz baja y le entrega un escudo
shot(25.6, 'F', null, L => { stSet({ c: V(0, 0, 0) }); const c = JUNG[1]; put(c, 0, 2, 5.6, 0); actuar(c, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, headX: -.15 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'open_smile' });
  ALT.set('blue', clamp(L.lt / .3), L.T); show(SHLD[1], 0, lerp(16, 6.4, easeOut(clamp(L.lt / .7))), 7.4, Math.sin(L.T * 3) * .5, 1.1); onBody(c, 13, .25, .14, 46, L.k, 11.5, .2, 4); }, [[.05, 'magic_beam', .8]]);
// 24 «zufällige Waffe.» armas girando sobre el altar como una ruleta: ?
shot(26.4, 'R', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', 1, L.T); const ws = [SW[0], SW[2], SHLD[0], SW[5], SHLD[1]];
  ws.forEach((w, i) => { const a = L.T * 4 + i / ws.length * 2 * PI; show(w, Math.cos(a) * 4.4, 9 + Math.sin(L.T * 3 + i) * .3, Math.sin(a) * 4.4, Math.sin(L.T * 2 + i) * .4, 1.1); }); badge('q', '?', W / 2, H * .22, clamp(L.lt / .2));
  cm([0, 8, 22, 0, 9, 4, 44], [0, 8.5, 20, 0, 9, 4, 42], L.k); }, [[.05, 'spin', .8], [.6, 'tick', .5]]);
// 25 «Die ganze Stadt versammelt sich dafür» gran plano de la plaza llena, desde lo alto de una torre
shot(27.4, 'W', null, L => { stSet({ c: V(0, 0, 10), sh: 80 }); show(BAN16, 0, 15, -4, 0); ALT.set('idle', 1, L.T); plazaCrowd(L, 24, i => ['cheer', 'talk', 'wave', 'idle'][i % 4], { r0: 16, r1: 44, gap: .5 }); cola(L, 6);
  cm([-40, 40, 70, 0, 4, 0, 44], [-30, 38, 66, 0, 4, 0, 42], L.k); }, [[.1, 'crowd_cheer', .6], [.4, 'bells', .5]]);
// 26 «auf dem Marktplatz,» banderines, puestos y gente animando a pie de calle
shot(28.5, 'S', null, L => { stSet({ c: V(30, 0, 24) }); crowdAt(L, 30, 22, 10, 3, 12, 14, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 4, 0), gap: 1.2 }); cm([18, 5, 46, 34, 7, 18, 46], [22, 5, 44, 34, 7, 18, 44], L.k); }, [[.1, 'crowd_cheer', .5]]);
// 27 «vor dem alten Altar.» el altar de cerca: runas brillando, el guardián con su túnica blanca
shot(29.62, 'Z', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('idle', 1, L.T); put(waechter, 0, 2, 5.6, 0); actuar(waechter, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.3, aRz: -.3, aLe: .4, aRe: .4, headX: -.1 }]], { T: L.T }); cara(waechter, L.T, { expr: 'neutral' });
  cm([6, 5, 24, 0, 5, 3, 44], [5, 5.4, 22, 0, 5.4, 3, 42], L.k); }, [[.1, 'magic_hum', .6]]);
// 28 «Mein bester Freund war vor mir dran.» mi amigo sube al altar y se gira hacia mí con el pulgar arriba; yo en la cola
shot(30.57, 'W', null, L => { stSet({ c: V(0, 0, 8) }); ALT.set('idle', 1, L.T); put(freund, -1, 2, 5.6, .3); actuar(freund, 0, [[0, { aRx: 1.4, aRz: .2, aRe: 1.5, headY: .2 }]], { T: L.T }); grin(freund, L.T);
  put(held, 2.2, 0, 13, PI + .3); actuar(held, 0, [[0, { aRx: 2.5, aRz: .3, aRe: .4 }]], { T: L.T }); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  cm([-4, 6, 24, 0, 4.5, 8, 44], [-3.4, 6, 23, 0, 4.5, 8, 42], L.k); }, [[.2, 'footsteps', .6]]);
// 29 «Der Altar leuchtete blau,» columna de luz azul detrás de mi amigo; él abre los brazos
shot(32.01, 'F', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', clamp(L.lt / .3), L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, { aLx: .6, aRx: .6, aLz: .9, aRz: .9, aLe: .2, aRe: .2, headX: -.15 }]], { T: L.T }); cara(freund, L.T, { expr: 'shock', mouth: 'o' });
  cm([0, 5, 30, 0, 10, 2, 50], [0, 5, 27, 0, 11, 2, 50], L.k); }, [[.02, 'magic_beam', 1]]);
// 30 «und er bekam ein legendäres Schwert» la espada azul baja girando por el rayo hasta sus manos
shot(33.33, 'C', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', 1, L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .4, aRe: .4, headX: -.3 }]], { T: L.T }); cara(freund, L.T, { expr: 'shock', mouth: 'open_smile' });
  const k = easeOut(clamp(L.lt / 1.1)), y = lerp(17, 6.2, k); show(FSW, 0, y, 7.6, (1 - k) * 9, 1.1); aura(L, V(0, y + 1.5, 7.6), 0x6ae8ff, 40, 1.4); SL.color.setHex(0x6ae8ff); SL.intensity = 120; SL.position.set(0, y + 1, 8.5);
  onBody(freund, 16, -.15, .22, 46, L.k, 15, -.1, 5.4); }, [[.1, 'shimmer', .8], [1.1, 'shing', .7]]);
// 31 «mit einem neunzigfachen Multiplikator.» la levanta: panel LEGENDARY WEAPON ×90
shot(34.7, 'Z', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', .5, L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, raiseP()]], { T: L.T }); holdSw(FSW, freund, 'R', .1); grin(freund, L.T); SL.color.setHex(0x6ae8ff); SL.intensity = 120; SL.position.copy(swTip(FSW)); aura(L, swMid(FSW), 0x6ae8ff, 40, 1.4);
  onBody(freund, 14, .25, .05, 46, L.k, 13, .15, 5.2); panel('LEGENDARY WEAPON', '×90', 'p', (L.lt - .05) / .25); }, [[.05, 'level_up', .8]]);
// 32 «Die Leute jubelten,» la plaza estalla: confeti
shot(36.59, 'W', null, L => { stSet({ c: V(0, 0, 18) }); plazaCrowd(L, 18, 'cheer', { cz: 6, r0: 12, r1: 26, gap: .9 }); confetti(V(0, 6, 14), L.t0, L.T, 80, 1.2); cm([0, 7, 44, 0, 6, 10, 46], [0, 7, 40, 0, 6, 10, 44], L.k); }, [[.05, 'crowd_cheer', 1], [.2, 'confetti_pop', .6]]);
// 33 «und sogar der König klatschte.» el rey aplaude en el trono
shot(37.33, 'C', null, L => { stSet({ c: V(0, 0, -86) }); const j = Math.sin(L.T * 14); sit(koenig, 0, ESTR.seat.y, -89, 0, L, { aLx: 1.3, aRx: 1.3, aLz: -.25 - j * .25, aRz: -.25 - j * .25, aLe: 1.3, aRe: 1.3 }); cara(koenig, L.T, { expr: 'happy', mouth: 'open_smile' }); guards(L);
  onFace(koenig, 7, -.2, .5, 40, L.k, 6.2); }, [[.05, 'clap', .9]]);
// 34 «Dann war ich dran.» doy un paso al frente en el altar, trago saliva, sudor
shot(38.58, 'S', null, L => { stSet({ c: V(0, 0, 6) }); ALT.set('idle', 1, L.T); caminar(held, L.lt, { x: 0, y: 2, z: 4.6, ry: 0, speed: 2, stopAt: .45, T: L.T }); cara(held, L.T, { expr: 'worried', mouth: 'flat' }); sweat(held, L.T);
  cm([2.5, 5.5, 18, 0, 4.8, 6, 42], [2, 5.5, 16.5, 0, 4.8, 6, 40], L.k); }, [[.1, 'gulp', .8], [.3, 'footsteps', .5]]);
// 35 «Der Altar flackerte…» las runas parpadean detrás de mí
shot(39.51, 'F', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('flicker', L.k * .6, L.T); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, headX: -.1 }]], { T: L.T }); cara(held, L.T, { expr: 'worried', mouth: 'o' });
  cm([0, 6, 22, 0, 4.6, 4, 46], [0, 5.8, 20, 0, 4.6, 4, 44], L.k); }, [[.05, 'electric_flicker', .8]]);
// 36 «und ging aus.» se apaga: la plaza se queda en silencio, gente con la boca abierta
shot(40.4, 'C', 'punch', L => { stSet({ c: V(0, 0, 10) }); ALT.set('off'); grade.uniforms.sat.value = .9; plazaCrowd(L, 14, 'shock', { cz: 4, r0: 14, r1: 24, gap: 1.0 }); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, GEST.shock]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  cm([0, 9, 40, 0, 5, 4, 46], [0, 9, 38, 0, 5, 4, 46], L.k); }, [[0, 'power_down', .9], [.2, 'crowd_gasp', .7]]);
// 37 «Und ich bekam ein rostiges Schwert» cae al altar con un ruido sordo, levantando polvo
shot(41.17, 'W', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); const k = clamp(L.lt / .35); show(HSW, 0, lerp(11, 5.85, easeIn(k)), 0, 0, 1.2).rotation.set(PI / 2, 0, .3 + (k < 1 ? 0 : Math.sin(L.lt * 30) * .05 * Math.exp(-L.lt * 5)));
  if (k >= 1) dust(V(0, 5.6, 0), .35, L.lt, 6, .5); cm([4, 9.5, 10, 0, 5.8, 0, 42], [3.6, 9, 9, 0, 5.8, 0, 40], L.k); }, [[.35, 'clunk', 1], [.5, 'dust', .5]]);
// 38 «mit einem lächerlichen Multiplikator» lo levanto: se desprende un trozo de óxido
shot(42.6, 'S', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aRx: 1.25, aRe: .3, aLx: .3, headX: .15, headY: .25 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.0); cara(held, L.T, { expr: 'confused' }); rustFall(L, HSW, .3, 18);
  onBody(held, 11, .45, .05, 42, L.k, 10, .35, 4.2); }, [[.3, 'rust_crumble', .7]]);
// 39 «von null Komma drei.» panel COMMON WEAPON ×0,3 en rojo, zoom a mi cara
shot(43.8, 'C', 'punch', L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aRx: 1.25, aRe: .3, aLx: .3 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.0); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  onFace(held, 6, -.4, -1, 40, L.k, 5.4); panel('COMMON WEAPON', '×0,3', 'r', (L.lt - .02) / .25, { vc: '#ff6a6a' }); }, [[0, 'fail_horn', .8]]);
// 40 «Das heißt, ich machte weniger Schaden» golpeo un muñeco: la espada rebota, ni lo mueve (cámara del lado del muñeco)
shot(45.2, 'W', null, L => { stSet({ c: V(42, 0, -46) }); const d = ST.PUP[1]; put(held, 38.4, 0, -42.6, 2.4); const k = clamp(L.lt / 1.2); actuar(held, 0, [[0, k < .5 ? swingP(k) : { ...swingP(.5), aRx: 2.2 - (k - .5) * 2, lean: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4);
  cara(held, L.T, { expr: k > .5 ? 'shock' : 'determined', mouth: k > .5 ? 'grimace' : 'flat' }); d.rotation.z = k > .45 ? Math.sin(L.lt * 40) * .02 * Math.exp(-(L.lt - .55) * 6) : 0;
  cm([35.6, 6.5, -55, 40, 4.6, -44.2, 44], [36, 6.5, -54.4, 40, 4.6, -44.2, 42], L.k); if (k > .45) badge('red', '-0,3', W * .62, H * .3, (L.lt - .55) / .2); }, [[.3, 'whoosh', .6], [.6, 'tink', 1]]);
// 41 «als mit meinen bloßen Händen.» suelto la espada y le pego un puñetazo: se mueve más; panel HÄNDE ×1 > SCHWERT ×0,3
shot(46.9, 'Z', null, L => { stSet({ c: V(42, 0, -46) }); const d = ST.PUP[1]; put(held, 38.4, 0, -42.6, 2.4); const k = clamp(L.lt / .6); actuar(held, 0, [[0, { aRx: 1.6, aRe: lerp(1.8, .1, easeOut(k)), aLx: .4, lean: .2 * k, twist: -.3 * k, lLx: .4, lRx: -.3 }]], { T: L.T }); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  show(HSW, 36.8, .2, -41, 0, 1).rotation.set(PI / 2, 0, 1); d.rotation.z = k >= 1 ? Math.sin((L.lt - .6) * 20) * .25 * Math.exp(-(L.lt - .6) * 3) : 0;
  cm([35.6, 6.5, -55, 40, 4.6, -44, 44], [35.2, 7, -55.6, 40, 4.6, -44, 46], L.k); panel('HÄNDE ×1   >   SCHWERT ×0,3', null, 'o', (L.lt - .3) / .25, { w: 820 }); }, [[.55, 'punch', .9], [.8, 'cartoon_boing', .5]]);
// 42 «Alle haben mich ausgelacht.» la plaza entera se ríe y me señala
shot(48.27, 'C', null, L => { stSet({ c: V(0, 0, 10) }); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, GEST.slump]], { T: L.T }); holdSw(HSW, held, 'R', .4); cara(held, L.T, { expr: 'sad' });
  plazaCrowd(L, 18, 'laugh', { cz: 4, r0: 13, r1: 26, gap: .8, face: V(0, 4, 5) }); cm([0, 12, 38, 0, 4, 5, 48], [0, 11, 35, 0, 4, 5, 46], L.k); }, [[.05, 'crowd_laugh', 1]]);
// 43 «Sogar mein bester Freund.» mi amigo se ríe con su espada azul apoyada en el hombro
shot(49.5, 'W', null, L => { stSet({ c: V(0, 0, 18) }); put(freund, 0, 0, 18, .25); actuar(freund, 0, [[0, { aRx: 2.3, aRz: -.6, aRe: 2.2, aLx: 1.0, aLz: -.3, aLe: 1.8, lean: .12 + Math.abs(Math.sin(L.T * 9)) * .1 }]], { T: L.T }); holdSw(FSW, freund, 'R', 2.8, { rz: .9 }); laughF(freund, L.T); SL.color.setHex(0x6ae8ff); SL.intensity = 40; SL.position.copy(swMid(FSW));
  onBody(freund, 12, .35, .06, 42, L.k, 11, .25, 4); }, [[.05, 'laugh_boy', .9]]);
// 44 «Weil ich mich so schämte,» me voy cabizbajo, una lágrima; la gente al fondo sigue riéndose
shot(50.58, 'B', null, L => { stSet({ gold: true, c: V(0, 0, 30) }); caminar(held, L.lt, { x: 0, z: 26, ry: 0, speed: 2, tired: 1, T: L.T, extra: { headX: .4 } }); holdSw(HSW, held, 'R', .5); cara(held, L.T, { expr: 'cry' }); tears(held, L.T);
  plazaCrowd(L, 8, 'laugh', { cz: 16, r0: 7, r1: 15, gap: 2.4, face: held.root.position }); onBody(held, 13, 0, .14, 42, L.k, 12, 0, 3.8); }, [[.1, 'sad_sting', .7]]);
// 45 «ging ich allein in den Wald,» el camino del bosque, yo pequeño entre árboles enormes
shot(51.77, 'W', null, L => { waSet({ c: V(WAX, 0, 20) }); caminar(held, L.lt, { x: WAX + 1, z: 40, ry: PI - .12, speed: 2.6, T: L.T }); holdSw(HSW, held, 'R', 1.9); cara(held, L.T, { expr: 'sad' });
  cm([WAX - 4, 5, 60, WAX, 7, 20, 50], [WAX - 3, 6, 58, WAX, 8, 20, 50], L.k); }, [[.05, 'forest_birds', .7], [.3, 'leaves', .5]]);
// 46 «um zu trainieren.» tajos al aire en el claro; caen hojas
shot(52.81, 'F', null, L => { waSet({ c: V(WAX, 0, 0) }); put(held, WAX, 0, 0, .3); const k = (L.lt * 1.6) % 1; actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  onBody(held, 14, .2, .12, 44, L.k, 13, .2, 4); }, [[.25, 'whoosh', .5], [.4, 'whoosh', .4]]);
// ===== B: el slime, la notificación, el secreto, las cacerías (53,5 – 100,5 s) =====
// 47 «Aber sogar der schwächste Schleim» un slime sale saltando de los helechos, muy mono
shot(53.47, 'Z', null, L => { waSet(); const sl = SLIME[0]; const hop = Math.max(0, Math.sin(L.lt * 7)) * 1.6; show(sl.g, WAX + lerp(5, 2, L.k), 0, 4, -.3, 1); sl.set(L.T, { hop, squash: hop > .1 ? -.1 : .14 });
  cm([WAX + 5, 3, 16, WAX + 3, 1.8, 4, 40], [WAX + 4.6, 2.8, 14.5, WAX + 2.6, 1.8, 4, 38], L.k); }, [[.2, 'slime_hop', .8], [.6, 'slime_hop', .7]]);
// 48 «im Wald war» yo frente al slime con la espada; barra SLIME llena
shot(54.7, 'W', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'determined' });
  const sl = SLIME[0]; show(sl.g, WAX + 3, 0, 1, -1.2, 1); sl.set(L.T); cm([WAX + .4, 4.5, 15, WAX + .4, 2.8, .5, 42], [WAX + .4, 4.5, 14, WAX + .4, 2.8, .5, 40], L.k); hpbar('SLIME', 1, '#3aff6a', L.lt / .2); }, [[.1, 'slime_squish', .5]]);
// 49 «fast unbesiegbar.» el slime me embiste y caigo de culo
shot(55.6, 'C', 'punch', L => { waSet(); const k = clamp(L.lt / .3); put(held, WAX - 2.2 - easeOut(clamp((L.lt - .2) / .3)) * 2.5, 0, 0, .9); actuar(held, 0, [[0, L.lt < .2 ? guardP() : { crouch: .9, lLx: 1.4, lRx: 1.4, lLk: .3, lRk: .3, lean: -.4, aLx: .6, aRx: .9, aLz: .6, aRz: .6, headX: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const sl = SLIME[0]; show(sl.g, WAX + 3 - Math.sin(k * PI) * 3, 0, 1, -1.2, 1); sl.set(L.T, { hop: Math.sin(k * PI) * 1.2, squash: -.1 }); badge3('q', '!', hp(held).add(V(0, 2.4, 0)), (L.lt - .25) / .2);
  cm([WAX, 4.2, 14, WAX, 2.5, .5, 42], [WAX - .3, 4, 13, WAX, 2.5, .5, 42], L.k); }, [[.15, 'boing', .9], [.35, 'thud', .7]]);
// 50 «Jeder Schlag» tajo contra el slime: la hoja se hunde en la gelatina
shot(56.45, 'W', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); const k = clamp(L.lt / 1); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T, { squash: k > .38 ? .35 * Math.exp(-(L.lt - .4) * 4) * Math.cos((L.lt - .4) * 22) : 0 });
  cm([WAX + 3, 4.5, 13, WAX + .2, 3, .5, 40], [WAX + 2.6, 4.5, 12.2, WAX + .2, 3, .5, 38], L.k); }, [[.3, 'whoosh', .6], [.42, 'slime_squish', 1]]);
// 51 «prallte einfach an ihm ab.» primer plano: la espada rebota, el slime sonríe; la barra casi ni baja
shot(57.5, 'S', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); const k = clamp(.45 + L.lt * .5); actuar(held, 0, [[0, { ...swingP(.5), aRx: lerp(.4, 2.2, easeOut(clamp(L.lt / .3))), lean: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T, { squash: .25 * Math.exp(-L.lt * 4) * Math.cos(L.lt * 22) }); cm([WAX + 6, 3, 6, WAX + 2.4, 1.8, 1, 38], [WAX + 5.6, 3, 5.6, WAX + 2.4, 1.8, 1, 36], L.k); hpbar('SLIME', .99, '#3aff6a', 1); badge3('big', 'BOING!', V(WAX + 2.4, 4.2, 1), L.lt / .2, .8); }, [[.05, 'boing', 1]]);
// 52 «Ich brauchte fast eine Stunde,» lapso de tiempo: el sol baja, golpe tras golpe; reloj de arena
shot(58.59, 'F', null, L => { waSet(); const g = L.k; if (g > .5) golden(); put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, swingP((L.lt * 4) % 1)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'tired', mouth: 'grimace' }); sweat(held, L.T);
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T * 3); sh(V(WAX, 0, 0), 40); sun.position.add(V(lerp(-60, 60, g), lerp(0, -70, g), 0));
  cm([WAX - 1, 5, 14, WAX, 2.8, .5, 42], [WAX + 1, 5, 14, WAX, 2.8, .5, 42], L.k); badge('tag', '⏳ 1 STUNDE', W / 2, H * .2, L.lt / .25); hpbar('SLIME', lerp(.95, .08, g), '#3aff6a', 1); }, [[.1, 'clock_tick', .6], [.5, 'whoosh', .4], [.9, 'whoosh', .4]]);
// 53 «nur um einen einzigen zu besiegen.» último golpe: el slime estalla en gotas; yo agotado al atardecer
shot(59.94, 'Z', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, L.lt < .4 ? swingP(.4 + L.lt) : { crouch: .25, lean: .35, aRx: .4, aLx: .3, aLe: .4, headX: .2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'tired', mouth: 'o' }); sweat(held, L.T);
  const sl = SLIME[0]; if (L.lt < .08) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 1), .06, 16); hpbar('SLIME', 0, '#3aff6a', 1 - (L.lt - .6) / .3);
  cm([WAX + 2, 5, 13, WAX + .4, 2.6, .5, 42], [WAX + 2.2, 5.2, 12.4, WAX + .4, 2.6, .5, 42], L.k); }, [[.05, 'slime_pop', 1], [.4, 'pant', .6]]);
// 54 «Doch genau in diesem Moment» zoom lento a mí, quieto; la espada titila
shot(61.26, 'C', 'slow', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: .1 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'confused' });
  if (L.lt > .9) sparks(L, swMid(HSW), .9, { n: 14, col: 0x8affff, v: 1.2, g: 0, up: 1, s: .2, dur: .8 }); onBody(held, 12, .2, .12, 42, L.k, 8, .1); });
// 55 «passierte etwas,» destellos cian suben de la hoja oxidada
shot(62.2, 'W', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: .25 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const m = swMid(HSW); aura(L, m, 0x8affff, 50, 1); SL.color.setHex(0x8affff); SL.intensity = 40; SL.position.copy(m); cm([m.x + 3, m.y + .5, m.z + 4, m.x, m.y, m.z, 40], [m.x + 2.6, m.y + .5, m.z + 3.6, m.x, m.y, m.z, 38], L.k); }, [[.1, 'shimmer', .8]]);
// 56 «das mein ganzes Leben verändern sollte.» contrapicado: rayos de sol entre los árboles, hojas cayendo
shot(62.93, 'S', 'slow', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.1 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'determined' }); aura(L, swMid(HSW), 0x8affff, 30, 1);
  onBody(held, 10, -.3, -.35, 46, L.k, 7, -.2, 4); });
// 57 «Vor mir erschien eine seltsame Nachricht.» un panel SYSTEM aparece flotando delante de mí
shot(64.93, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  onBody(held, 11, .15, .1, 42, L.k, 10); panel('SYSTEM', 'NEUE NACHRICHT', 'c', (L.lt - .1) / .25, { vs: 70 }); }, [[.1, 'notification', 1]]);
// 58 «Monster besiegt.»
shot(66.75, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.15 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'open_smile' });
  onFace(held, 6, -.6, .5, 40, L.k, 5.4); panel('MONSTER BESIEGT', null, 'g', L.lt / .2); }, [[.02, 'ding_good', .9]]);
// 59 «Schadensmultiplikator dauerhaft» el panel se amplía: DAUERHAFTER SCHADEN
shot(67.91, 'S', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.15 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  onBody(held, 13, -.3, .14, 42, L.k, 12); panel('MONSTER BESIEGT', 'DAUERHAFTER SCHADEN', 'g', 1, { vs: 56 }); }, [[.05, 'click_set', .6]]);
// 60 «um zehn Prozent erhöht.» +10 % y una explosión de chispas verdes en la espada
shot(69.0, 'Z', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4, headX: -.1 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const m = swMid(HSW); sparks(L, m, 0, { n: 70, col: 0x3aff8a, v: 6, g: 1, s: .3 }); onBody(held, 10, .3, .08, 42, L.k, 9); panel('MONSTER BESIEGT', '+10 %', 'g', 1); }, [[0, 'level_up', 1]]);
// 61 «Ich schaute sofort auf mein Schwert.» levanto la espada delante de la cara
shot(70.11, 'W', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); const k = easeOut(clamp(L.lt / .4)); actuar(held, 0, [[0, { aRx: lerp(.5, 1.7, k), aRz: -.25 * k, aRe: lerp(.3, 1.5, k), headX: .05 }]], { T: L.T }); holdSw(HSW, held, 'R', lerp(.6, 2.2, k)); cara(held, L.T, { expr: 'confused' });
  onBody(held, 9, .4, .08, 40, L.k, 8, .3, 3.9); }, [[.1, 'sword_draw', .5]]);
// 62 «Der Multiplikator war von null Komma drei» la hoja oxidada de cerca, etiqueta ×0,3
shot(71.54, 'S', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'confused' });
  const m = swMid(HSW); cm([m.x + 4, m.y + .6, m.z + 3, m.x, m.y, m.z, 40], [m.x + 3.5, m.y + .5, m.z + 2.6, m.x, m.y, m.z, 38], L.k); mult('×0,3', swTip(HSW), L.lt / .2, '#ff6a6a'); }, [[.1, 'tick', .5]]);
// 63 «auf null Komma drei drei gestiegen.» la etiqueta cambia a ×0,33 en verde, mi sonrisa
shot(73.2, 'C', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const up = L.lt > .45; onFace(held, 6.4, .2, -1.2, 40, L.k, 5.8); mult(up ? '×0,33' : '×0,3', swTip(HSW), 1, up ? '#3aff8a' : '#ff6a6a'); if (up) sparks(L, swTip(HSW), .45, { n: 30, col: 0x3aff8a, v: 3, g: 1, s: .25 }); }, [[.45, 'ding_good', 1]]);
// 64 «Genau da entdeckte ich» primer plano: ojos abiertos de par en par
shot(74.88, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  onFace(held, 4.2, 0, 0, 38, L.k, 3.6); }, [[.05, 'whoosh_in', .7]]);
// 65 «die geheime Fähigkeit meiner Waffe.» la espada emana un aura morada; panel GEHEIME FÄHIGKEIT
shot(75.9, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4, headX: -.05 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'determined' });
  const m = swMid(HSW); aura(L, m, 0xd84aff, 60, 1.4); SL.color.setHex(0xd84aff); SL.intensity = 20; SL.position.copy(m); onBody(held, 11, -.25, .1, 42, L.k, 10); panel('GEHEIME FÄHIGKEIT', 'KEIN LIMIT', 'p', (L.lt - .1) / .25, { vs: 74 }); }, [[.1, 'magic_hum', .8]]);
// 66 «Jedes Monster, das ich besiegte,» corto un slime de un tajo: estalla
shot(77.08, 'W', null, L => { waSet(); put(held, WAX - 2, 0, 6, 1.0); const k = clamp(L.lt / .9); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[1]; if (k < .42) { show(sl.g, WAX + 2.4, 0, 7, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 7), .4, 14); cm([WAX + 1, 4.5, 19, WAX + .3, 2.8, 6.5, 42], [WAX + .6, 4.5, 18, WAX + .3, 2.8, 6.5, 40], L.k); }, [[.35, 'whoosh', .7], [.4, 'slime_pop', 1]]);
// 67 «machte sie für immer stärker.» la etiqueta sube: ×0,36 → ×0,40; la hoja brilla un instante
shot(78.82, 'Z', null, L => { waSet(); put(held, WAX - 2, 0, 6, .3); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(HSW, held, 'R', .1); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const v = lerp(.36, .48, clamp(L.lt / .8)); mult('×' + v.toFixed(2).replace('.', ','), swTip(HSW), 1, '#3aff8a'); sparks(L, swTip(HSW), 0, { n: 40, col: 0x3aff8a, v: 4, g: .5, s: .25, dur: 1 }); onBody(held, 13, .2, .02, 44, L.k, 12, .1, 4.4); }, [[.05, 'level_up', .8]]);
// 68 «Und anders als alle anderen Waffen» las armas de la ciudad tienen un tope: MAX
shot(80.14, 'S', null, L => { stSet({ c: V(40, 0, 30) }); const sws = [SW[0], SW[1], SW[2]]; sws.forEach((w, i) => { show(w, 37 + i * 2.4, 4.6, 28, 0, 1.2).rotation.set(0, -.5, (i - 1) * .08); mult(['MAX ×50', 'MAX ×100', 'MAX ×200'][i], V(39.4, 3.2 + i * 1.5, 28), (L.lt - i * .15) / .2, '#ff6a6a'); });
  cm([39.4, 6, 44, 39.4, 6.2, 28, 44], [39.4, 6.2, 42, 39.4, 6.2, 28, 42], L.k); }, [[.1, 'tick', .5], [.3, 'tick', .5], [.45, 'tick', .5]]);
// 69 «hatte meine kein Limit.» panel WAFFENLIMIT → KEINS en rojo vibrante
shot(81.3, 'F', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'grin', mouth: 'grin', eyes: 'happy' });
  onBody(held, 10, .2, .1, 42, L.k, 9); panel('WAFFENLIMIT', L.lt > .3 ? 'KEINS' : '…', 'r', 1, { vc: '#ff3a4a' }); }, [[.3, 'impact', .7], [.32, 'dark_hit', .5]]);
// 70 «Aber das durfte niemand erfahren.» me llevo el dedo a los labios: ¡chist!
shot(82.4, 'C', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .1); actuar(held, 0, [[0, { aLx: 2.0, aLz: -.4, aLe: 2.4, aRx: .3, headY: Math.sin(L.T * 3) * .3 }]], { T: L.T }); holdSw(HSW, held, 'R', .4); cara(held, L.T, { expr: 'sus', mouth: 'o' });
  onFace(held, 6, .2, .6, 40, L.k, 5.4); badge('tag', 'PSST!', W * .5, H * .22, L.lt / .25); }, [[.1, 'shh', .8]]);
// 71 «Also schlich ich mich jede Nacht heimlich» de noche por la calle, agachado, junto a las ventanas encendidas
shot(83.67, 'W', null, L => { stSet({ night: true, c: V(-60, 0, 20) }); const p = caminar(held, L.lt, { x: -62, z: 30, ry: PI, speed: 2.6, T: L.T, extra: GEST.sneak }); holdSw(HSW, held, 'R', .5); cara(held, L.T, { expr: 'sus' });
  cm([-58, 5, 14, -62, 3.4, 26, 44], [-58.4, 5, 13.5, -62, 3.4, 25, 42], L.k); }, [[.1, 'sneak_steps', .7], [.5, 'owl', .5]]);
// 72 «aus dem Haus und jagte Monster.» corro por el bosque de noche con la espada; luciérnagas
shot(85.0, 'S', null, L => { waSet({ night: true }); caminar(held, L.lt, { x: WAX - 4, z: 20, ry: PI - .2, run: true, T: L.T }); holdSw(HSW, held, 'R', 1.1); cara(held, L.T, { expr: 'determined' }); const h = held.root.position;
  cm([h.x - 5, 4.5, h.z - 12, h.x, 3.2, h.z, 46], [h.x - 5, 4.5, h.z - 11, h.x, 3.2, h.z, 46], L.k); }, [[.05, 'run_steps', .7], [.4, 'night_forest', .5]]);
// 73 «Normale Monster» de noche, un slime: tajo, estalla
shot(86.62, 'W', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); const k = clamp(L.lt / .7); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[2]; if (k < .42) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 1), .3, 12); cm([WAX + 1, 4.5, 13, WAX + .2, 2.8, .5, 42], [WAX + .8, 4.5, 12.4, WAX + .2, 2.8, .5, 41], L.k); }, [[.25, 'whoosh', .6], [.3, 'slime_pop', .9]]);
// 74 «brachten mir zehn Prozent,» panel NORMALES MONSTER +10 %
shot(87.4, 'Z', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .5); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'happy' }); sparks(L, swMid(HSW), 0, { n: 40, col: 0x3aff8a, v: 4, g: 1, s: .25 });
  onBody(held, 11, .3, .1, 42, L.k, 10); panel('NORMALES MONSTER', '+10 %', 'g', L.lt / .2); }, [[.05, 'ding_good', .8]]);
// 75 «seltene, wie die Steinwölfe,» un lobo de piedra salta de entre los árboles, ojos azules
shot(88.22, 'C', null, L => { waSet({ night: true }); const w = WOLF[0]; const k = clamp(L.lt / 1.3); show(w.g, WAX + lerp(14, 4, k), Math.sin(k * PI) * 3, lerp(-8, 2, k), -2.2 + k * .4, 1); w.run(L.T, 1); w.snarl(L.T);
  cm([WAX - 6, 4, 14, WAX + 6, 4, -2, 46], [WAX - 5, 4, 13, WAX + 4, 4, 0, 44], L.k); }, [[.05, 'growl', 1], [.6, 'rocks_step', .6]]);
// 76 «dreißig Prozent,» lo parto con la espada: se desmorona; panel SELTENES MONSTER +30 %
shot(89.8, 'Z', 'punch', L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); actuar(held, 0, [[0, swingP(clamp(.38 + L.lt))]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const w = WOLF[0]; show(w.g, WAX + 3.4, 0, 1, -1.4, 1); w.die(easeOut(clamp(L.lt / .5))); rocks(L, V(WAX + 3.4, 3, 1), 0, 10, .8); cm([WAX + .5, 5, 16, WAX + 1, 3, .5, 44], [WAX + .3, 5.2, 15, WAX + 1, 3, .5, 44], L.k); panel('SELTENES MONSTER', '+30 %', 'c', (L.lt - .1) / .2); }, [[0, 'rocks_crash', .9], [.1, 'ding_good', .7]]);
// 77 «und starke, wie die Felsgolems,» un gólem enorme se levanta: contrapicado, el suelo tiembla
shot(90.79, 'S', 'slow', L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, -lerp(6, 0, easeOut(clamp(L.lt / 1.2))), -12, -.3, 1.1); g.walk(L.T * .5); dust(V(WAX + 4, 0, -12), 0, L.lt, 12, 2); SHAKE = .5;
  put(held, WAX - 1, 0, 2, PI - .3); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  cm([WAX - 4, 2, 14, WAX + 3, 10, -10, 52], [WAX - 4, 2, 12, WAX + 3, 11, -10, 50], L.k); }, [[.05, 'rumble', 1], [.4, 'golem_roar', .8]]);
// 78 «sogar siebzig Prozent.» panel STARKES MONSTER +70 % sobre el núcleo de lava
shot(92.39, 'Z', null, L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -12, -.3, 1.1); g.walk(L.T * .5); cm([WAX, 6, 6, WAX + 4, 9, -12, 46], [WAX, 6.5, 5, WAX + 4, 9.5, -12, 44], L.k); panel('STARKES MONSTER', '+70 %', 'p', L.lt / .2); }, [[.05, 'ding_good', .8]]);
// 79 «Beim ersten Golem» el puño del gólem cae, me tiro a un lado
shot(93.46, 'W', null, L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -6, -.5, 1.1); g.smash(clamp(L.lt / .8)); put(held, WAX - 1 - easeOut(clamp((L.lt - .3) / .3)) * 3, 0, 2, PI * .8); actuar(held, 0, [[0, L.lt < .3 ? guardP() : GEST.cower]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  if (L.lt > .5) { dust(V(WAX + 1, 0, 0), .5, L.lt, 12, 1.6); rocks(L, V(WAX + 1, .5, 0), .5, 8, .8); SHAKE = 1; } cm([WAX - 20, 7, 16, WAX + 1, 7, -3, 50], [WAX - 20.5, 7, 16.5, WAX + 1, 7, -3, 50], L.k); }, [[.4, 'whoosh_big', .7], [.55, 'impact', 1], [.6, 'rocks_fall', .7]]);
// 80 «wäre ich fast gestorben.» salgo despedido contra un árbol; destello rojo
shot(94.3, 'C', 'punch', L => { waSet({ night: true }); const k = easeOut(clamp(L.lt / .35)); put(held, WAX - 4 - k * 5, Math.sin(k * PI) * 2, 2, PI * .6); held.root.rotation.z = k * .6; actuar(held, 0, [[0, { ...GEST.recoil, aLz: 1.4, aRz: 1.4 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace', eyes: 'squint' });
  TINT = L.lt < .25 ? 'rgba(160,0,0,.28)' : null; dust(V(WAX - 9, 2, 2), .3, L.lt, 8, 1); const hh = held.root.position; cm([hh.x + 2, 5, hh.z + 15, hh.x, 3.5, hh.z, 46], [hh.x + 1.5, 5, hh.z + 14.5, hh.x, 3.5, hh.z, 46], L.k); }, [[.05, 'hit_heavy', 1], [.3, 'thud', .8], [.35, 'groan', .6]]);
// 81 «Aber mit jedem Sieg» me levanto, me limpio la cara; decidido
shot(95.24, 'S', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 2, .4); const k = easeOut(clamp(L.lt / .6)); actuar(held, 0, [[0, { crouch: lerp(.7, 0, k), lean: lerp(.5, 0, k), aLx: lerp(.6, 2.2, k), aLe: 2.2 * k, aLz: -.3, aRx: 1.0 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  onBody(held, 9, .2, .05, 40, L.k, 8, .1, 3.6); }, [[.1, 'cloth', .6], [.5, 'breath_in', .6]]);
// 82 «wurde mein Schlag härter.» un gran tajo: el gólem se desmorona en rocas
shot(96.2, 'Z', 'punch', L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -6, -.5, 1.1); g.crumble(easeIn(clamp((L.lt - .2) / .8))); put(held, WAX - 1.5, 0, 1, PI * .85 + .5); actuar(held, 0, [[0, swingP(clamp(.3 + L.lt * .8))]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  sparks(L, V(WAX + 3, 7, -4), .1, { n: 60, col: 0xffa020, v: 9, s: .4 }); rocks(L, V(WAX + 4, 6, -6), .2, 14, 1.4); dust(V(WAX + 4, 0, -6), .4, L.lt, 14, 2); cm([WAX - 20, 8, 15, WAX + 1, 7, -3, 52], [WAX - 20.5, 8.5, 15.5, WAX + 1, 7, -3, 54], L.k); }, [[.1, 'whoosh_big', 1], [.25, 'rocks_crash', 1]]);
// 83 «Nach Dutzenden Siegen» montaje: un lobo y slimes caen uno tras otro; contador de victorias
shot(97.29, 'R', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); actuar(held, 0, [[0, swingP((L.lt * 2.2) % 1)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const n = Math.floor(L.lt * 2.2); const sl = SLIME[n % 3]; if ((L.lt * 2.2) % 1 < .42) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } else goo(L, V(WAX + 2.4, 1, 1), n / 2.2 + .42 / 2.2, 10);
  cm([WAX + 1, 4.5, 13, WAX + .2, 2.8, .5, 42], [WAX + .6, 4.5, 12.6, WAX + .2, 2.8, .5, 42], L.k); badge('tag', 'SIEGE: ' + (20 + Math.floor(L.k * 26)), W / 2, H * .2, L.lt / .2); }, [[.2, 'slime_pop', .7], [.65, 'slime_pop', .7], [1.1, 'slime_pop', .7]]);
// 84 «erreichte mein Multiplikator» panel WEAPON STATUS contando hacia ×10; amanece
shot(98.65, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'determined' });
  onBody(held, 15, -.2, .1, 42, L.k, 14); panel('WAFFENSTATUS', '×' + countUp(1.2, 9.9, L.lt / .8, easeIn), 'o', L.lt / .2); }, [[.05, 'counter', .7]]);
// 85 «endlich das Zehnfache.» alzo la espada al amanecer: ×10 en dorado, rayos de sol
shot(99.6, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2, 0, 0, .3); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(HSW, held, 'R', .1); grin(held, L.T); HSW.userData.morph(.12);
  sparks(L, swTip(HSW), 0, { n: 60, col: 0xffd23f, v: 5, g: 1, s: .3 }); onBody(held, 14, .1, -.05, 46, L.k, 13, .05, 4.6); panel('WAFFENSTATUS', '×10', 'y', 1, { vc: '#ffe23a' }); }, [[.02, 'level_up', 1], [.1, 'choir', .5]]);
// ===== C: la transformación, el peñasco, el Kerker y el dragón (100,5 – 163,2 s) =====
// 86 «Und dann begann mein rostiges Schwert,» de noche junto a la hoguera, miro la espada: tiembla
shot(100.48, 'B', null, L => { waSet({ night: true, fill: 12 }); show(FEUER, WAX + 2, 0, 3, 0); sit(held, WAX - 1.6, 1.4, 2, .9, L, { aRx: 1.2, aRe: .9, aLx: .9, aLe: 1.3, headX: .25 }); holdSw(HSW, held, 'R', 2.2, { rz: Math.sin(L.T * 40) * .03 * L.k }); cara(held, L.T, { expr: 'confused' });
  HSW.userData.morph(.15); onBody(held, 13, .5, .16, 42, L.k, 12, .4, 3.4); }, [[.1, 'campfire', .7], [.6, 'metal_rattle', .5]]);
// 87 «sich zu verwandeln.» la espada se eleva sola de mis manos, girando, con grietas rojas
shot(101.93, 'S', null, L => { waSet({ night: true, fill: 12 }); show(FEUER, WAX + 2, 0, 3, 0); sit(held, WAX - 1.6, 1.4, 2, .9, L, { aRx: .6, aLx: .6, aLe: .6, aRe: .6, lean: -.15, headX: -.3 }); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const k = easeOut(L.k); show(HSW, WAX + .2, 5 + k * 2.5, 2.4, L.T * 3, 1.3); HSW.userData.morph(.2 + k * .15); RL.color.setHex(0xff3a2a); RL.intensity = 20 * k; RL.position.set(WAX + .2, 7, 3); aura(L, V(WAX + .2, 6 + k * 2.5, 2.4), 0xff3a2a, 40, 1.2);
  cm([WAX - 3, 4, 14, WAX, 6.5, 2.4, 44], [WAX - 3, 4, 13, WAX, 7, 2.4, 42], L.k); }, [[.05, 'magic_rise', .9]]);
// 88 «Der Rost bröckelte ab,» el óxido cae a trozos
shot(102.63, 'W', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .4 + L.T * .4, 1.4); HSW.rotation.z = .25; HSW.userData.morph(.35 + L.k * .3); rustFall(L, HSW, 0, 40); RL.color.setHex(0xff3a2a); RL.intensity = 16; RL.position.set(WAX + .2, 9, 4);
  const m = swMid(HSW); cm([m.x + 3, m.y, m.z + 6, m.x, m.y, m.z, 42], [m.x + 2.6, m.y + .2, m.z + 5.4, m.x, m.y, m.z, 40], L.k); }, [[.05, 'rust_crumble', 1], [.5, 'rust_crumble', .7]]);
// 89 «die Klinge wurde schwarz,» la hoja ya negra brillante
shot(103.92, 'Z', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(lerp(.7, .9, L.k)); HSW.userData.rm.opacity = 0; RL.color.setHex(0xff3a2a); RL.intensity = 10; RL.position.set(WAX + .2, 9, 4);
  const m = swMid(HSW); cm([m.x - 2.5, m.y - 1, m.z + 5, m.x, m.y + .3, m.z, 40], [m.x - 2.2, m.y - .8, m.z + 4.6, m.x, m.y + .3, m.z, 38], L.k); }, [[.05, 'dark_whoosh', .8]]);
// 90 «und seltsame rote Zeichen» las runas rojas se encienden una a una
shot(104.76, 'F', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(1); HSW.userData.rm.opacity = clamp(L.lt / .8); RL.color.setHex(0xff2a2a); RL.intensity = 18 * clamp(L.lt / .8); RL.position.set(WAX + .2, 8, 4);
  const m = swMid(HSW); cm([m.x + 1.5, m.y + .5, m.z + 4.5, m.x, m.y + .2, m.z, 40], [m.x + 1.2, m.y + .4, m.z + 4, m.x, m.y + .2, m.z, 38], L.k); }, [[.05, 'rune_glow', 1], [.4, 'heartbeat', .7]]);
// 91 «leuchteten darauf auf.» mi cara iluminada en rojo desde abajo
shot(105.9, 'C', null, L => { waSet({ night: true, fill: 6 }); show(FEUER, WAX + 2, 0, 3, 0); put(held, WAX - 1.6, 0, 2, .9); actuar(held, 0, [[0, { aRx: 1.6, aRe: 1.2, aLx: 1.4, aLe: 1.4, headX: .15 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 2.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1.4);
  onFace(held, 5, -.3, -.7, 40, L.k, 4.5); }, [[.1, 'magic_hum', .8]]);
// 92 «Zeichen,» las runas en primerísimo plano
shot(107.18, 'S', null, L => { waSet({ night: true, fill: 6 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(1); RL.color.setHex(0xff2a2a); RL.intensity = 18; RL.position.set(WAX + .2, 8, 4);
  const m = swMid(HSW); cm([m.x + .8, m.y + 1.2, m.z + 2.6, m.x, m.y + 1, m.z, 36], [m.x + .8, m.y + .4, m.z + 2.4, m.x, m.y + .2, m.z, 36], L.k); });
// 93 «die niemand in der ganzen Stadt lesen konnte.» el guardián del altar mira la espada y se encoge de hombros; gente con «?»
shot(107.73, 'W', null, L => { stSet({ c: V(0, 0, 10) }); put(held, -2.4, 0, 12, .5); actuar(held, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'worried' }); swGlow(L, .6);
  put(waechter, 2.2, 0, 13, -.7); actuar(waechter, 0, [[0, { aRx: 1.0, aRe: 1.6 }], [.6, GEST.shrug]], { T: L.T }); cara(waechter, L.T, { expr: 'confused' }); [VOLK[6], VOLK[9]].forEach((c, i) => { put(c, (i ? 5.5 : -6), 0, 8, i ? -.4 : .4); actuar(c, 0, [[0, GEST.think]], { T: L.T }); cara(c, L.T + i, { expr: 'confused' }); badge3('q', '?', hp(c).add(V(0, 2.4, 0)), (L.lt - .2 - i * .15) / .2, .7); });
  cm([0, 6, 30, 0, 4.6, 11, 44], [0, 6, 28.5, 0, 4.6, 11, 42], L.k); }, [[.3, 'hmm', .7]]);
// 94 «Vier Monate später» la plaza, un título de juego: 4 MONATE SPÄTER
shot(109.63, 'F', null, L => { stSet({ c: V(0, 0, 0), sh: 70 }); ALT.set('idle', 1, L.T); plazaCrowd(L, 14, 'walk', { r0: 16, r1: 34 }); cm([0, 20, 60, 0, 10, -20, 48], [0, 18, 56, 0, 10, -20, 46], L.k); panel('4 MONATE SPÄTER', null, 'y', L.lt / .2); }, [[.05, 'whoosh_up', .7], [.2, 'crowd_murmur', .4]]);
// 95 «lag mein Multiplikator bei fünfhundert.» yo con la espada negra al hombro, panel CURSED BLADE ×500
shot(110.7, 'Z', null, L => { stSet({ c: V(0, 0, 20) }); put(held, 0, 0, 20, 0); actuar(held, 0, [[0, raiseP({ aRx: 2.8 })]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); grin(held, L.T); swGlow(L, 1); aura(L, swMid(HSW), 0xff2a2a, 40, 1.2);
  onBody(held, 15, .2, .02, 44, L.k, 14, .1); panel('VERFLUCHTE KLINGE', '×' + countUp(10, 500, L.lt / .7), 'r', L.lt / .2, { vc: '#ff4a4a' }); }, [[.05, 'counter', .7], [.7, 'dark_hit', .8]]);
// 96 «Mit einem einzigen Schlag» frente al peñasco del patio (lleno de marcas de golpes), levanto la espada
shot(112.07, 'W', null, L => { stSet({ c: V(36, 0, -60) }); ST.PUP.forEach(d => d.visible = false); put(held, 36, 0, -51.5, PI); const k = clamp(L.lt * .5); actuar(held, 0, [[0, swingP(k * .7)]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'determined' }); swGlow(L, 1);
  cm([58, 8, -40, 36.5, 4.5, -55.5, 44], [58.5, 8, -40.5, 36.5, 4.5, -55.5, 42], L.k); }, [[.3, 'sword_draw', .7]]);
// 97 «spaltete ich einen Felsen,» el peñasco se parte en dos con un destello rojo
shot(113.2, 'Z', 'punch', L => { stSet({ c: V(36, 0, -60) }); ST.PUP.forEach(d => d.visible = false); FELS.split(easeOut(clamp((L.lt - .12) / .6))); put(held, 36, 0, -51.5, PI); actuar(held, 0, [[0, swingP(clamp(.36 + L.lt))]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' }); swGlow(L, 1.5);
  sparks(L, V(36, 4, -58), .1, { n: 80, col: 0xff3a2a, v: 10, s: .4 }); rocks(L, V(36, 3, -60), .12, 12, 1); dust(V(36, 0, -60), .15, L.lt, 10, 1.4); cm([59, 9, -40, 36.5, 4, -56, 46], [59.5, 9.5, -39.5, 36.5, 4, -56, 48], L.k); }, [[.1, 'whoosh_big', 1], [.15, 'rock_split', 1]]);
// 98 «an dem sogar der Ritter gescheitert war.» el caballero, al lado, deja caer la espada; boquiabierto
shot(114.35, 'C', null, L => { stSet({ c: V(36, 0, -60) }); FELS.split(1); put(ritter, 42, 0, -52, -2.3); actuar(ritter, 0, [[0, GEST.shock]], { T: L.T }); show(RSW, 42.5, .2, -50.5, 0, 1).rotation.set(PI / 2, 0, .3); if (ritter.props.visor) ritter.props.visor.rotation.x = -1.2; cara(ritter, L.T, { expr: 'shock', mouth: 'o' });
  onBody(ritter, 12, -.1, .08, 42, L.k, 11); }, [[.1, 'metal_drop', .9], [.3, 'gasp', .6]]);
// 99 «Aber vom König war ich» miro hacia el castillo: la espada de oro brilla en lo alto
shot(115.88, 'W', null, L => { stSet({ gold: true, c: V(0, 0, 10) }); put(held, 0, 0, 14, PI); actuar(held, 0, [[0, { headX: -.35, aRx: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .5); swGlow(L, .5);
  cm([3, 4, 24, 0, 30, -120, 46], [3, 4.5, 22, 0, 34, -120, 46], L.k); }, [[.1, 'wind', .5]]);
// 100 «immer noch meilenweit entfernt.» el rey en el balcón del castillo, lejísimos
shot(117.0, 'S', null, L => { stSet({ gold: true, c: V(0, 0, -100), sh: 80 }); put(koenig, 0, 30.8, -116, 0); actuar(koenig, 0, [[0, GEST.cross]], { T: L.T }); cara(koenig, L.T, { expr: 'smug' }); show(KSW, 3, 31, -114.5, 0, 1.2).rotation.z = .3;
  cm([0, 27, -76, 0, 33.5, -116, 26], [0, 27.5, -79, 0, 33.5, -116, 24], L.k); }, [[.1, 'fanfare_far', .5]]);
// 101 «Fünfhundert gegen vierzigtausend.» panel de comparación
shot(118.02, 'Z', 'punch', L => { stSet({ gold: true, c: V(0, 0, 10) }); put(held, 0, 0, 14, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .6); cara(held, L.T, { expr: 'determined' }); swGlow(L, .6);
  onBody(held, 15, .3, .1, 42, L.k, 14); panel('VERGLEICH', 'DU ×500   KÖNIG ×40.000', 'y', L.lt / .2, { vs: 52, w: 760 }); }, [[.05, 'impact', .7]]);
// 102 «Eines Nachts,» luna llena sobre el bosque y el molino viejo
shot(119.61, 'B', null, L => { waSet({ night: true }); cm([WAX + 10, 6, 20, WAX + 34, 18, -46, 44], [WAX + 10, 6.5, 18, WAX + 34, 19, -46, 42], L.k); }, [[.1, 'owl', .7], [.2, 'wind_night', .5]]);
// 103 «als ich ein starkes Monster jagte,» persigo a un lobo de piedra junto al molino
shot(120.19, 'W', null, L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); const w = WOLF[1]; show(w.g, WAX + 24 + L.lt * 6, 0, -22 - L.lt * 4, 2.2, 1); w.run(L.T); caminar(held, L.lt, { x: WAX + 16, z: -18, ry: 2.2, run: true, T: L.T }); holdSw(blackSw(), held, 'R', 1.1); cara(held, L.T, { expr: 'determined' }); swGlow(L, .8);
  cm([WAX + 36, 6, -16, WAX + 21, 3.5, -22, 46], [WAX + 37, 6, -18, WAX + 23, 3.5, -24, 46], L.k); }, [[.05, 'run_steps', .7], [.3, 'growl', .6]]);
// 104 «brach plötzlich der Boden» el suelo se agrieta bajo mis pies
shot(121.79, 'C', 'punch', L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); WA.LOCH.visible = L.lt > .4; put(held, WAX + 26, 0, -30, 2.4); actuar(held, 0, [[0, L.lt < .4 ? runP(L.T, 0) : GEST.shock]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.1); cara(held, L.T, { expr: 'shock', mouth: 'o' }); dust(V(WAX + 26, 0, -30), .3, L.lt, 12, 1.4); SHAKE = .6;
  cm([WAX + 33, 5.5, -36, WAX + 26, 3.4, -30, 46], [WAX + 33.4, 5.5, -36.4, WAX + 26, 3.4, -30, 46], L.k); }, [[.05, 'crack_ground', 1], [.4, 'rumble', .8]]);
// 105 «unter mir ein.» caigo por el agujero (vista cenital)
shot(122.7, 'R', null, L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); WA.LOCH.visible = true; const k = easeIn(clamp(L.lt / .8)); put(held, WAX + 26, -k * 8, -30, 0); actuar(held, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .6, aRz: .6, lLx: .5, lRx: -.3, lLk: .6, lRk: .6 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); held.blob.visible = false;
  cm([WAX + 26.5, 16, -27, WAX + 26, 0, -30, 50], [WAX + 26.5, 18, -27.5, WAX + 26, -2, -30, 50], L.k); }, [[.05, 'fall_scream', .8], [.1, 'rocks_fall', .7]]);
// 106 «Ich stürzte unter der alten Mühle» caigo por el aire oscuro, con el rayo de luna
shot(123.62, 'S', null, L => { keSet({ fill: 8 }); const k = clamp(L.lt / 1.3); put(held, KEX, lerp(27, 4, easeIn(k)), 22, L.lt * 2); held.root.rotation.x = .3; actuar(held, 0, [[0, { aLx: 2.6, aRx: 2.4, aLz: .8, aRz: .8, lLx: .6, lRx: -.2, lLk: .8, lRk: .4 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); held.blob.visible = false;
  for (let i = 0; i < 6; i++) show(ROCKS[i], KEX + Math.sin(i * 2) * 3, lerp(29, 2, easeIn(clamp(k * 1.1 - i * .05))), 22 + Math.cos(i * 3) * 3, i + L.T, .6);
  cm([KEX + 10, 10, 34, KEX, 12, 20, 50], [KEX + 10, 8, 34, KEX, 8, 20, 50], L.k); }, [[.05, 'fall_whoosh', 1]]);
// 107 «in einen versteckten Kerker.» aterrizo en el suelo de piedra: polvo; la sala se pierde en la oscuridad
shot(124.9, 'Z', 'punch', L => { keSet({ fill: 10 }); put(held, KEX, 0, 22, PI); actuar(held, 0, [[0, { crouch: lerp(.9, .4, clamp(L.lt / .6)), lLx: 1.1, lLk: 1.4, lRx: .2, lRk: 1.2, lean: .4, aRx: .4, aLx: 1.2, aLz: .5 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'determined', mouth: 'grimace' }); swGlow(L, .8);
  dust(V(KEX, 0, 22), 0, L.lt, 14, 1.6); cm([KEX + 4, 3, 36, KEX, 4, 10, 46], [KEX + 3.5, 3.2, 35, KEX, 4, 10, 44], L.k); }, [[0, 'land_heavy', 1], [.2, 'cave_echo', .7]]);
// 108 «Darin hingen uralte,» las antorchas se encienden una tras otra a lo largo de la sala
shot(126.38, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach((l, i) => l.userData.base = 220 * clamp((L.lt - (i >> 1) * .12) / .2)); put(held, KEX, 0, 22, PI); actuar(held, 0, [[0, { aRx: .8, aRe: .4, headY: Math.sin(L.T) * .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.2); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, .8);
  cm([KEX - 4, 6, 34, KEX, 7, -30, 50], [KEX - 4, 6.5, 32, KEX, 7, -30, 48], L.k); }, [[.05, 'torch_ignite', .8], [.3, 'torch_ignite', .6], [.6, 'torch_ignite', .6]]);
// 109 «legendäre Waffen an den Wänden.» travelling por la pared llena de armas antiguas
shot(127.58, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); cm([KEX + 19, 13, 16 - L.lt * 6, KEX + 29, 13, 8 - L.lt * 6, 44], [KEX + 19, 13, 10 - L.lt * 6, KEX + 29, 13, 2 - L.lt * 6, 44], L.k); }, [[.05, 'whoosh_soft', .5], [.3, 'metal_ring', .4]]);
// 110 «Und auf jeder leuchteten genau dieselben roten Zeichen» las runas de las armas brillan, pulsando
shot(128.72, 'Z', null, L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 220); const p = firstWeapR().getWorldPosition(V(0, 0, 0)); RUNEM.forEach(m => { if (m !== HSW.userData.rm) m.opacity = .6 + Math.sin(L.T * 6) * .4; }); RL.color.setHex(0xff2a2a); RL.intensity = 8; RL.position.copy(p).add(V(-3, 0, 0));
  cm([p.x - 9, p.y + 1, p.z + 3, p.x, p.y + 1, p.z, 40], [p.x - 8, p.y + 1, p.z + 2.4, p.x, p.y + 1, p.z, 38], L.k); }, [[.05, 'rune_glow', .9], [.5, 'heartbeat', .6]]);
// 111 «wie auf meinem Schwert.» mi espada pulsa al mismo ritmo, las armas de las paredes detrás
shot(130.3, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); RUNEM.forEach(m => m.opacity = .6 + Math.sin(L.T * 6) * .4); put(held, KEX + 18, 0, 10, PI / 2 + .3); actuar(held, 0, [[0, { aRx: 1.6, aRz: -.2, aRe: 1.3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 2.2); HSW.userData.rm.opacity = .6 + Math.sin(L.T * 6) * .4; cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1 + Math.sin(L.T * 6) * .4);
  onBody(held, 11, -.4, .08, 42, L.k, 10); }, [[.05, 'heartbeat', .8]]);
// 112 «Plötzlich leuchteten in der Dunkelheit» el fondo de la sala, negro; me giro
shot(132.12, 'W', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, 14, PI + Math.sin(L.T) * .1); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, .8);
  cm([KEX + 6, 5, 26, KEX + 1.5, 6, -60, 46], [KEX + 5.5, 5, 24, KEX + 1.5, 7, -60, 42], L.k); });
// 113 «zwei riesige rote Augen auf.» dos ojos rojos se abren en la oscuridad
shot(133.6, 'C', 'slow', L => { keSet({ fill: 0 }); KE.TL.forEach(l => l.userData.base = 60); const D = drAt(-70); D.pose(L.T, { lower: .55, glow: 0, eyeL: clamp((L.lt - .3) / .5) }); D.eyes.forEach(e => e.scale.y = clamp((L.lt - .3) / .4) + .02); KE.RED.intensity = 60 * clamp((L.lt - .4) / .6);
  drCam(L, 40, 0, 1, 40, 28); }, [[.3, 'eyes_open', 1], [.6, 'low_drone', .8]]);
// 114 «Der Boden bebte,» cae polvo del techo, me tambaleo
shot(135.23, 'R', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); SHAKE = 1; put(held, KEX, 0, 14, PI); actuar(held, 0, [[0, GEST.brace]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); swGlow(L, .8);
  for (let i = 0; i < 8; i++) { const k = (L.lt * 1.6 + i * .13) % 1; show(ROCKS[i], KEX + Math.sin(i * 2.3) * 8, 28 - k * 28, 14 + Math.cos(i * 1.7) * 8, i + L.T * 3, .5); } dust(V(KEX, 12, 10), 0, L.lt, 10, 1.6);
  onBody(held, 12, .3, .1, 44, L.k, 11); }, [[.02, 'rumble', 1], [.2, 'rocks_fall', .7]]);
// 115 «und ein legendärer Drache kam heraus.» el dragón sale de la oscuridad, contrapicado, alas abriéndose
shot(135.87, 'Z', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-42 + L.lt * 8); D.pose(L.T, { lower: .1, wing: easeOut(clamp(L.lt / 1.4)) * .8, open: .25 }); D.walk(L.T); KE.RED.intensity = 90; SHAKE = .3;
  put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, .8);
  cm([KEX + 7, 3, 10, KEX, 13, -40, 56], [KEX + 7, 2.5, 8, KEX, 14, -40, 56], L.k); }, [[.05, 'dragon_step', 1], [.4, 'dragon_roar', 1], [.8, 'wings', .7]]);
// 116 «Es war derselbe Drache,» la cabeza del dragón de cerca, vetas rojas, gruñido
shot(137.69, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-60); D.pose(L.T, { lower: .2, open: .15 }); KE.RED.intensity = 60;
  drCam(L, 24, .7, 1, 42, 22); }, [[.05, 'dragon_growl', .9]]);
// 117 «der einst die Vorfahren des Königs herausgefordert hatte.» recuerdo en sepia: un rey antiguo con la espada de oro frente al dragón, en la plaza
shot(138.84, 'F', null, L => { stSet({ c: V(0, 0, 10), sh: 70 }); GRAY = .25; TINT = 'rgba(140,100,40,.28)'; show(DR.g, 0, 0, -20, 0, 1); DR.pose(L.T, { lower: .2, wing: .9, open: .6, raise: .5 });
  put(koenig, 0, 0, 18, PI); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); SL.color.setHex(0xffd060); SL.intensity = 100; SL.position.copy(swTip(KSW));
  cm([14, 6, 40, 0, 16, -6, 50], [13, 6, 38, 0, 16, -6, 50], L.k); }, [[.05, 'flashback', .8], [.4, 'dragon_roar', .6], [.6, 'sword_clang', .5]]);
// 118 «Ich hob mein Schwert,» alzo la espada negra: las runas arden
shot(140.91, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, -2, PI); const k = easeOut(clamp(L.lt / .4)); actuar(held, 0, [[0, raiseP({ aRx: lerp(1.2, 2.9, k) })]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'determined', mouth: 'grimace' }); swGlow(L, 1.6); aura(L, swMid(HSW), 0xff2a2a, 40, 1);
  onBody(held, 14, .45, .02, 44, L.k, 13, .35); }, [[.05, 'sword_draw', 1], [.2, 'rune_glow', .7]]);
// 119 «denn ich dachte, das wäre mein Ende.» primer plano: sudor, miedo; la sombra del dragón encima
shot(141.82, 'S', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 180); put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(held, L.T); swGlow(L, 1.2); KE.RED.intensity = 75;
  onFace(held, 5.4, -.2, .4, 40, L.k, 4.4); DARK = .1 * L.k; }, [[.1, 'heartbeat', 1]]);
// 120 «Aber statt mich anzugreifen,» la cabeza del dragón baja hacia mí… y se detiene
shot(143.32, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: lerp(.3, .75, easeOut(L.k)), open: .1 }); KE.RED.intensity = 60; put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); swGlow(L, 1.2);
  cm([KEX + 16, 5, 8, KEX, 8, -12, 50], [KEX + 15, 5, 7, KEX, 8, -12, 48], L.k); }, [[.05, 'dragon_breath', .8]]);
// 121 «starrte er auf mein Schwert.» desde detrás de la cabeza del dragón: mi espada con sus runas
shot(144.48, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .75, open: .1 }); put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'worried' }); swGlow(L, 1.4);
  const e = DR.eyeP(), m = swMid(HSW); cm([e.x + 12, e.y + 1, e.z + 4, m.x, m.y - 1, m.z, 46], [e.x + 11.5, e.y + 1, e.z + 4.5, m.x, m.y - 1, m.z, 44], L.k); }, [[.1, 'low_drone', .7]]);
// 122 «Seine riesigen roten Augen wurden groß.» los ojos del dragón se abren enormes
shot(145.79, 'Z', 'punch', L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .75, wide: L.lt > .15, eyeL: 1.6 }); KE.RED.intensity = 75;
  drCam(L, 22, .15, 1.5, 36, 20); }, [[.12, 'dramatic_hit', 1]]);
// 123 «Dann kam er langsam auf mich zu.» el dragón avanza despacio, yo pequeño delante
shot(147.89, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-34 + L.lt * 4); D.pose(L.T, { lower: .45 }); D.walk(L.T * .7); KE.RED.intensity = 60; SHAKE = .2;
  put(held, KEX, 0, 0, PI); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, 1);
  cm([KEX - 14, 4, 14, KEX, 8, -14, 50], [KEX - 13.5, 4, 13, KEX, 8, -13, 50], L.k); }, [[.1, 'dragon_step', .8], [.6, 'dragon_step', .8]]);
// 124 «Woher hast du dieses Schwert?» el dragón habla, voz profunda; la mandíbula se mueve con las palabras
shot(149.19, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .65, open: talkJaw(L.T, 149.19, 150.31), eyeL: 1.2 }); KE.RED.intensity = 66;
  drCam(L, 26, .55, 2, 42, 24); }, [[.05, 'dragon_rumble', .7]]);
// 125 «Ich wich einen Schritt zurück.» retrocedo un paso
shot(150.48, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const k = easeOut(clamp(L.lt / .5)); put(held, KEX, 0, 0 + k * 2, PI); actuar(held, 0, [[0, { ...GEST.recoil, aRx: 1.2 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.3); cara(held, L.T, { expr: 'worried', mouth: 'o' }); swGlow(L, 1);
  onBody(held, 13, .5, .08, 44, L.k, 12, .4); }, [[.1, 'footstep_stone', .8]]);
// 126 «Der Drache senkte seinen gewaltigen Kopf» la cabeza baja hasta mi altura
shot(151.72, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: lerp(.6, 1, easeInOut(clamp(L.lt / 1.2))) }); KE.RED.intensity = 66; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'worried' }); swGlow(L, 1);
  cm([KEX + 18, 6, 4, KEX, 6, -6, 48], [KEX + 17, 5, 3, KEX, 5, -6, 46], L.k); }, [[.1, 'dragon_breath', .8]]);
// 127 «und sah mir direkt in die Augen.» cara a cara de perfil: su ojo enorme y mi cara
shot(153.2, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, eyeL: 1.2 }); KE.RED.intensity = 66; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, guardP({ headX: -.1 })]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1);
  const h = hp(held), s = DR.snoutP(); const mid = h.clone().lerp(s, .6); cm([mid.x + 13.5, mid.y + 1, mid.z + 3, mid.x, mid.y, mid.z, 50], [mid.x + 13, mid.y + 1, mid.z + 3, mid.x, mid.y, mid.z, 48], L.k); }, [[.1, 'heartbeat', .8]]);
// 128 «Dann öffnete er langsam sein Maul.» la mandíbula se abre: dientes, brillo rojo en la garganta
shot(154.79, 'Z', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 200); const D = drAt(-26); D.pose(L.T, { lower: 1, open: easeInOut(clamp(L.lt / 1.4)) * .9 }); KE.RED.intensity = 75;
  drCam(L, 26, .3, 1, 44, 23); }, [[.1, 'jaw_creak', .9], [.6, 'fire_build', .8]]);
// 129 «Ich war sicher, jetzt würde er mich verbrennen.» cierro los ojos y me encojo; la luz roja crece
shot(156.29, 'S', null, L => { keSet({ fill: 6 }); KE.TL.forEach(l => l.userData.base = 180); put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, GEST.cower]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'cry', eyes: 'closed', mouth: 'grimace' }); sweat(held, L.T);
  RL.color.setHex(0xff4a1a); RL.intensity = 15 + L.k * 50; RL.position.copy(hp(held)).add(V(0, 2, -4)); onFace(held, 5.6, -.6, .5, 40, L.k, 4.8); TINT = `rgba(180,40,0,${(L.k * .25).toFixed(3)})`; }, [[.1, 'fire_build', 1], [.8, 'heartbeat', .8]]);
// 130 «Aber statt mich anzugreifen,» silencio: abro un ojo
shot(158.06, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { ...GEST.cower, crouch: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'worried', eyes: L.lt > .4 ? 'squint' : 'closed', mouth: 'flat', noBlink: true }); swGlow(L, .8);
  onFace(held, 5, -.4, -.4, 38, L.k, 4.6); }, [[.4, 'blink', .6]]);
// 131 «sprach er.» la boca del dragón, a un metro de mí
shot(159.24, 'Z', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, open: .25 }); KE.RED.intensity = 66;
  drCam(L, 22, -.6, 1, 42, 21); }, [[.05, 'dragon_rumble', .5]]);
// 132 «Ich warte seit tausenden Jahren» el dragón habla, ojos brillando
shot(159.81, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: .95, open: talkJaw(L.T, 159.81, 161.0), eyeL: 1.3 }); KE.RED.intensity = 72;
  drCam(L, 24, .45, 1.5, 42, 22); }, [[.05, 'dragon_rumble', .6]]);
// 133 «auf jemanden wie dich.» plano general: el dragón con la cabeza baja y yo con la espada que brilla entre los dos
shot(161.0, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, open: talkJaw(L.T, 161.0, 162.0), eyeL: 1.3 }); KE.RED.intensity = 72; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1.4);
  cm([KEX - 16, 6, 18, KEX, 6, -8, 50], [KEX - 15, 6.5, 17, KEX, 6.5, -8, 50], L.k); }, [[.05, 'magic_hum', .6]]);
// 134 «Teil zwei kommt bald.» alejamiento: la sala, el dragón y yo; panel TEIL 2 KOMMT BALD
shot(162.16, 'B', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, eyeL: 1.2 }); KE.RED.intensity = 72; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, 1.4);
  cm([KEX + 10, 12, 30, KEX, 8, -10, 50], [KEX + 12, 16, 38, KEX, 8, -10, 50], L.k); panel('TEIL 2', 'KOMMT BALD', 'y', L.lt / .25, { vs: 80 }); }, [[.05, 'sting_end', .9]]);
// ===== PORTADAS (no son planos del vídeo): escenas propias; el texto lo pone portada.py =====
const CVP = p => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); const q = p.clone().project(camera); return [Math.round((q.x + 1) / 2 * W), Math.round((1 - q.y) / 2 * H)]; };
const CV = [
  // 1: en el Kerker, yo en primer plano con la espada negra de runas en alto; detrás, la cabeza del dragón con los ojos rojos y la boca abierta
  L => { keSet({ fill: 26 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: .4, open: .55, eyeL: 1.4, wide: true, look: 0 }); DR.g.position.x = KEX - 3; DR.g.rotation.y = .55; KE.RED.intensity = 70;
    put(held, KEX + .6, 0, 7, .3); actuar(held, 0, [[0, { aRx: 2.4, aRz: .25, aRe: .3, aLx: .6, aLz: -.3, aLe: .9, headX: -.05, lean: -.04, lLx: .25, lRx: -.2 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .55); cara(held, L.T, { expr: 'determined', mouth: 'flat', noBlink: 1 }); swGlow(L, 2.2); aura(L, swMid(HSW), 0xff2a2a, 50, 1.2);
    cam(...(window.__cam || [[KEX + 2.2, 5.2, 24], [KEX + 1.4, 9.2, -4], 54])); return { sw: CVP(swMid(HSW)), head: CVP(hp(held)), eye: CVP(DR.eyeP()) }; },
  // 2: en la plaza, yo con la espada oxidada (×0,3) y, al lado, el rey con su espada de oro (×40.000); gente riéndose al fondo
  L => { stSet({ c: V(0, 0, 20), fill: 30 }); put(held, -2.1, 0, 22, .25); actuar(held, 0, [[0, { aRx: 1.55, aRz: -.1, aRe: .5, aLx: .3, aLz: .3, aLe: 1.6, headZ: .12 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'worried', mouth: 'grimace', noBlink: 1 });
    put(koenig, 2.0, 0, 21, -.3); actuar(koenig, 0, [[0, raiseP({ aRx: 2.3, aRz: -.25, headY: -.3 })]], { T: L.T }); holdSw(KSW, koenig, 'R', .15); cara(koenig, L.T, { expr: 'smug', noBlink: 1 }); SL.color.setHex(0xffd060); SL.intensity = 90; SL.position.copy(swTip(KSW)); aura(L, swMid(KSW), 0xffe070, 50, 1.6);
    plazaCrowd(L, 12, 'laugh', { cz: 14, r0: 10, r1: 22, gap: 2.1, face: V(0, 4, 22) });
    cam(...(window.__cam || [[0, 6, 42], [0, 6.8, 21], 46])); return { hsw: CVP(swTip(HSW)), ksw: CVP(swTip(KSW)), held: CVP(hp(held)), king: CVP(hp(koenig)) }; },
];
window.renderCover = v => { const T = 30; S.push({ t0: T - .5, t1: T + .5, tr: null, zoom: null, sfx: [], fn: L => { window.__cv = CV[v](L); } }); COVER = { cam() {} };
  renderShot(S.length - 1, T, null, 0); S.pop(); COVER = null; return window.__cv; };


// ---------- transiciones, sonidos, render ----------
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .45, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .9 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T);
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
  if (GRAY) grade.uniforms.sat.value = GRAY;
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(.58, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); FLIES.update(T, ctr, 'noche', FLYK);
  if (BIRDS.update) BIRDS.update(T, camera.position.clone().addScaledVector(dir, 60).add(V(0, 25, 0)), (MODE === 'day') && BIRDSON ? 1 : 0);
  sun.castShadow = sun.intensity >= .45; sky.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0022 * clamp((26 - fd) / 14); bokeh.enabled = HQ && QS.get('dof') !== '0'; }
  composer.render(); BLUR = 0;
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
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  octx.restore(); octx.filter = 'none';
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }   // fundido a negro suave (momentos tristes)
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, held, ST, WA, KE, DR, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
