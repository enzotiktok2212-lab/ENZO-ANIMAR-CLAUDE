// PAPATANZ — «In dieser Stadt bekommst du jedes Mal, wenn du den Papa-Frita-Tanz tanzt, 1 Euro.» El dinero cae del cielo… y lo paga Papa Frita, flaca, en su cueva del Hügel.
// Devuelvo 1 €, todos devuelven lo suyo, un río de euros sube la colina; nueva regla: quien baila le da 1 € a ella. Lluvia de euros en casi todos los planos.
// Motor de GOLDBERG/LINIE (HDRI, nubes, PBR). Mundo en pwelt.js, Papa Frita en lhasen.js. Planos en src/p/*.js; armar.py → src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { setLights, LITWIN } from './xwelt.js';
import { ketchup, tasse, glowT, raysT, schild } from './gwelt.js';
import { tanzhausen, ladera2, gipfel2, hoehle2, ballon, salzstreuer, kissen, geldBoden, geldHaufen, euroT, geldT, HZ, HR, HH } from './pwelt.js';
import { omaKueche, haustuer, apfelkuchen } from './xwelt.js';
import { kueche, klasse, zimmer, bad } from './svsets.js';
import { schule } from './nsets.js';
import { stage as buehne } from './asets.js';
import { fountain } from './props.js';
import { makeOmaG, makeLuca } from './lvolk.js';
import { makePostbote } from './zcast.js';
import { makeMayor } from './gvolk.js';
import { kartoffel } from './lhasen.js';
import { makeIch } from './lvolk.js';
import { glowM } from './nsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 123.2, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
// supermuestreo (?ss=1 por defecto: esta máquina va lenta; SMAA activo, sin desenfoque de profundidad)
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 105, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const _ol = outline; 
const M2U = 3.95;
// nubes de verdad y luz de HDRI (calle alemana de día, café por dentro, noche)
const NUBEN = await cloudLayer({ n: 36, y: 210, r: 760, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['dresden_square', 'comfy_cafe', 'zwinger_night', 'kloofendal_48d_partly_cloudy_puresky', 'small_empty_house', 'warm_restaurant_night', 'winter_evening']);
const ENVK = { day: ENV.dresden_square, cafe: ENV.comfy_cafe, night: ENV.zwinger_night, open: ENV.kloofendal_48d_partly_cloudy_puresky, room: ENV.small_empty_house, warm: ENV.warm_restaurant_night, eve: ENV.winter_evening };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
// Frittenhausen (X = 0): calle z ∈ [130, -170], Berg en (0, 0, BZ). Ladera en X = 4000. Cumbre en X = 7000 (la dorada en (7000, 0, 0)).
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: await pbrMat('red_slate_roof_tiles_01', 4), roofCu: mat(0x5aa08a, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const FH = tanzhausen(scene, XM); const LAX = 4000, GIX = 7000, HOX = 10000; const LA = ladera2(scene, LAX), GI = gipfel2(scene, GIX), HO = hoehle2(scene, HOX);
const STG = buehne(FH.g, 0, -207); const FON = fountain(FH.g, -34, -192);
const MEER = geldBoden(FH.g, 1600, 1600, 160); MEER.position.set(0, 12, -100); MEER.visible = false;
const OKX = 13000, HTX = 16000, ZIX = 19000, BAX = 22000, KUX = 25000, KLX = 28000, SCX = 31000;
const OK = omaKueche(scene, OKX), HT = haustuer(scene, HTX, XM), ZI = zimmer(scene, ZIX, '#7ab0e8', '#6aa0d8', 'ich'), BA = bad(scene, BAX), KU = kueche(scene, KUX), KL = klasse(scene, KLX), SC = schule(scene, SCX);
const SETS = { FH: FH.g, LA: LA.g, GI: GI.g, HO: HO.g, OK: OK.g, HT: HT.g, ZI: ZI.g, BA: BA.g, KU: KU.g, KL: KL.g, SC: SC.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeIch(scene), oma = makeOmaG(scene), post = makePostbote(scene), lukas = makeLuca(scene), bm = makeMayor(scene);
kitFace(ich, 'hero'); kitFace(oma, 'plain'); kitFace(post, 'mustache'); kitFace(lukas, 'kid'); kitFace(bm, 'mustache');
const EX = Array.from({ length: 24 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [ich, oma, post, lukas, bm]; const POOL = [...MAIN, ...EX];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- Papa Fritas ----------
const PF = kartoffel(scene, { seed: 3, salt: 1, scale: 1 }); PF.head = PF.face;
const KCOL = ['#e8b464', '#d8a058', '#f0c47a', '#c89050', '#e8c070'], KHAT = [null, 'beret', 'straw', 'bandana', null, null], SNK = [[0x7a5ad8, 0xffffff], [0xd82a2a, 0xffffff], [0x2a8ad8, 0xffffff], [0x3ab85a, 0xffffff], [0xf6d02a, 0x1a1a1a]];
const KARTS = Array.from({ length: 30 }, (_, i) => kartoffel(scene, { col: KCOL[i % 5], seed: 40 + i, hat: KHAT[i % 6], sneak: SNK[i % 5], cloth: i % 3 ? undefined : false }));
const CRE = [PF, ...KARTS];
CRE.forEach(c => { c.base = c.spec.scale; c.root.visible = false; outline(c.root, OC * .8); });
const csc = (c, s) => { c.root.scale.setScalar(s); c.spec.scale = s; return c; };
const putC = (c, x, y, z, ry = 0, s = c.base) => { c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); csc(c, s); return c; };
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const KETCH = P_(ketchup(scene)), KETCH2 = P_(ketchup(scene)), KETCH3 = P_(ketchup(scene)), STREU = P_(salzstreuer(scene)), KISS = P_(kissen(scene)), KISSG = P_(kissen(scene, 1, true)), BALL = P_(ballon(scene));
const KUCHEN = Array.from({ length: 3 }, () => P_(apfelkuchen(scene))); const TASSEN = Array.from({ length: 3 }, () => P_(tasse(scene)));
const HAUF = Array.from({ length: 4 }, () => P_(geldHaufen(scene, 3, 2.2)));
const GELDW = P_(geldBoden(scene, 60, 60, 6));   // suelo de dinero suelto (habitaciones, escuela)
const WANNE = P_(new THREE.Group()); { const wh = mat(0xffffff, { roughness: .15 }); box(9, 2.6, 4.6, wh, .5, WANNE, 0, 1.3, 0); box(8.2, .2, 3.8, mat(0x8ad8f8, { roughness: .05, transparent: true, opacity: .85 }), .1, WANNE, 0, 2.45, 0); const r = RNG(8); for (let i = 0; i < 26; i++) sphere(.35 + r() * .35, mat(0xffffff, { roughness: .6 }), WANNE, (r() - .5) * 7.4, 2.6, (r() - .5) * 3, 8, 6); }
// moneda de 1 € gigante (bimetálica)
const MUENZE = P_(new THREE.Group()); { const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e8c860'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); c.fillStyle = '#d8dce4'; c.beginPath(); c.arc(w / 2, h / 2, w * .34, 0, 7); c.fill(); c.strokeStyle = '#9a8030'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#3a3a44'; c.font = `700 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', w / 2, h / 2 - 8); c.font = `700 44px ${FONT}`; c.fillText('EURO', w / 2, h / 2 + 62); });
  const m = new THREE.MeshStandardMaterial({ map: t, metalness: .7, roughness: .25 }), e = new THREE.MeshStandardMaterial({ color: 0xc8a040, metalness: .8, roughness: .3 }); const cy_ = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .14, 40), [e, m, m]); cy_.rotation.x = PI / 2; MUENZE.add(cy_); }
// suelo de billetes en horizontal
const boden = (o, x, y, z, s = 1) => { show(o, x, y, z, 0, s); o.rotation.x = -PI / 2; return o; };
const SCHEIN = P_(new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: euroT(4), side: THREE.DoubleSide, roughness: .7 })));
// billetes que llueven (InstancedMesh, siempre en la escena; se colocan con moneyRain)
const BILLS = Array.from({ length: 5 }, (_, k) => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: euroT(k), side: THREE.DoubleSide, roughness: .7 }), 60); m.frustumCulled = false; scene.add(m); return m; });
// lluvia de euros: n billetes en una caja de sx × sz centrada en c, cayendo desde h
let CULL = 0;
function moneyRain(c, T, n = 140, sx = 20, sz = 12, h = 22) { const o = new THREE.Object3D(); for (let i = 0; i < 300; i++) { const m = BILLS[i % 5], j = Math.floor(i / 5); if (j >= 60) continue; if (i >= n) { o.position.set(0, -999, 0); o.scale.setScalar(.001); } else { const r = RNG(i * 13 + 7); const y = h - ((T * (2.5 + r() * 2) + r() * h) % h); o.position.set(c.x + (r() - .5) * sx + Math.sin(T * 2 + i) * .8, c.y + y, c.z + (r() - .5) * sz); o.rotation.set(T * 3 + i, T * 2 + i * .7, Math.sin(T * 4 + i) * .6); o.scale.setScalar(CULL && o.position.distanceTo(camera.position) < CULL ? .001 : 1); } o.updateMatrix(); m.setMatrixAt(j, o.matrix); } BILLS.forEach(m => m.instanceMatrix.needsUpdate = true); }
// billetes que vuelan por una curva (río de euros, chorro de la cueva): f(i, T) → [x, y, z, s]
function billsAlong(n, T, f) { const o = new THREE.Object3D(); for (let i = 0; i < 300; i++) { const m = BILLS[i % 5], j = Math.floor(i / 5); if (j >= 60) continue; if (i >= n) { o.position.set(0, -999, 0); o.scale.setScalar(.001); } else { const p = f(i, T); o.position.set(p[0], p[1], p[2]); o.rotation.set(T * 4 + i, T * 3 + i * .7, Math.sin(T * 5 + i) * .8); o.scale.setScalar(p[3] ?? 1); } o.updateMatrix(); m.setMatrixAt(j, o.matrix); } BILLS.forEach(m => m.instanceMatrix.needsUpdate = true); RAIN.length = 0; BILLSUSED = 1; }
let BILLSUSED = 0;
const COINS = Array.from({ length: 24 }, (_, i) => { const m = cyl(.5, .5, .1, mat(0xffc830, { metalness: .9, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .4 }), 18, scene, 0, 0, 0); return P_(m); });
function coinBurst(c, T0, T, n = 24) { COINS.forEach((m, i) => { if (i >= n) return; const t = T - T0; if (t < 0) return; const r = RNG(i * 5 + 2); m.visible = true; const a = r() * 6.283, v = 4 + r() * 6; const y = Math.max(.05, c.y + 2 + (6 + r() * 5) * t - 9.8 * t * t); m.position.set(c.x + Math.cos(a) * v * Math.min(t, 1.4), y, c.z + Math.sin(a) * v * Math.min(t, 1.4)); m.rotation.set(t * 9 + i, t * 4, i); }); }
// cristales rotos (sin uso), confeti, polvo, sudor, lágrimas
const SHARDS = [];
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
// destellos 3D (rayos) junto a la dorada
const RAYS = P_(new THREE.Sprite(new THREE.SpriteMaterial({ map: raysT(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 1;
function day() { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = .98; setSky([.16, .44, .96], [.45, .72, 1], [.86, .94, 1]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = 1; sky.sky.material.uniforms.starK.value = 0; hemi.intensity = 1.0; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.6, .55, .42); sun.intensity = 3.0; sun.color.setRGB(1, .9, .76); rim.intensity = 1.9; rim.color.setRGB(1, .93, .82);
  scene.fog.color.setRGB(.82, .9, 1); scene.fog.density = .0006; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; }
function dusk() { day(); sun.color.setRGB(1, .66, .42); sun.intensity = 2.3; setSky([.14, .18, .52], [.74, .42, .56], [1, .6, .34]); hemi.color.setRGB(.9, .74, .8); scene.fog.color.setRGB(.9, .66, .6); rim.color.setRGB(1, .6, .4); }
function night(fill = 40) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.05; setSky([.04, .05, .2], [.12, .12, .38], [.3, .22, .48]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 700, -1200); hemi.intensity = 1.1; hemi.color.setRGB(.7, .74, 1); hemi.groundColor.setRGB(.3, .28, .4); sun.intensity = 1.1; sun.color.setRGB(.78, .78, 1); rim.intensity = 1.8;
  scene.fog.color.setRGB(.12, .12, .3); scene.fog.density = .0009; bloom.strength = .32; bloom.threshold = .82; FILL.intensity = fill; BIRDSON = 0; }
function inside(h = 1.0, fill = 50) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; for (const c of CRE) { c.root.visible = false; csc(c, c.base); c.root.rotation.set(0, 0, 0); } RAYS.visible = false; moneyRain(V(0, -999, 0), 0, 0); BILLSUSED = 0; FH.BAK.visible = false; FH.GB.visible = false; MEER.visible = false; PF.body.scale.set(1, 1, 1); HO.lamp.intensity = 0; HUD = null; FX2D.length = 0; FACES.length = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.2; SATO = null; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 1; SHAKE = 0; DOF = 1; day(); }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
// órbita: cámara a distancia d del centro c, ángulo yaw (0 = desde +z), pitch (arriba +); el centro queda al ~42 % de la altura
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
const hp = ch => { ch.root.updateMatrixWorld(true); return ch.head.getWorldPosition(V(0, 0, 0)); };
const wpos = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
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
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
// lágrimas: caen por las mejillas en la dirección a la que mira
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function confRain(c, T, n = 60, sx = 20, sz = 20, h = 16) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 13 + 7); f.visible = true; const y = h - ((T * (3 + r() * 2) + r() * h) % h); f.position.set(c.x + (r() - .5) * sx + Math.sin(T * 2 + i) * .5, c.y + y, c.z + (r() - .5) * sz); f.rotation.set(T * 3 + i, T * 5 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
const arc = (a, b, h, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k));
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
// sentado en un asiento a la altura seat
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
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
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'sitb') { sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); }
  else if (m === 'sitcheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }); laughF(c, T); }
    else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
// plano medio/entero de un personaje: cámara delante (yaw relativo a su ry), centro a la altura del pecho
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const _hb = new THREE.Box3(); function heightTo(ch, m) { ch.root.updateMatrixWorld(true); _hb.makeEmpty(); ch.root.traverseVisible(o => { if (o.isMesh && o !== ch.blob) _hb.expandByObject(o, false); }); const t = _hb.max.y - ch.root.position.y; ch.root.scale.multiplyScalar(m * M2U / t); return ch; }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const drawHUD = () => {}; const updFlags = () => {};
const norm_ = w => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
// tiempo de inicio de la n-ésima palabra que empieza por `w` (desde el segundo `after`)
const wt = (w, n = 1, after = 0) => { const q = norm_(w); let k = 0; for (const x of WORDS) { if (x[0] < after - .01) continue; if (norm_(x[2]).startsWith(q)) { k++; if (k === n) return +(x[0] - .02).toFixed(3); } } throw new Error('wt: ' + w + ' ' + n); };
// el pueblo: hora del día; o.rain: lluvia de euros (1 = normal; {n, d}); o.geld: altura del suelo de dinero en la calle; o.meer: mar de dinero
function stadt(L, o = {}) { use('FH'); FON.userData.update?.(L.T); if (o.bak) FH.BAK.visible = true; if (o.geld != null) { FH.GB.visible = true; FH.GB.position.y = o.geld; } if (o.meer != null) { MEER.visible = true; MEER.position.y = o.meer; }
  if (o.night) { setEnv('night', .35); night(34); renderer.toneMappingExposure = 1.0; TINT = 'rgba(14,18,72,.22)'; sun.intensity *= .5; setLights(1.6); }
  else { setLights(0); if (o.morning) { setEnv('day', .45); day(); sun.color.setRGB(1, .82, .62); setSky([.2, .42, .9], [.62, .74, 1], [1, .86, .7]); } else if (o.dusk) { setEnv('eve', .45); dusk(); } else { setEnv('day', .45); day(); } }
  if (o.rain !== false) RAIN.push(o.rain ?? 1); }
// lluvia de euros delante de la cámara (se aplica cuando la cámara ya está puesta)
const RAIN = [];
function applyRain(T) { if (!RAIN.length) return; const k = RAIN[RAIN.length - 1]; RAIN.length = 0; const n = typeof k === 'number' ? k : (k.n ?? 1), d = typeof k === 'number' ? 1 : (k.d ?? 1);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const c = camera.position.clone().addScaledVector(dir, 24 * d); c.y = Math.max(0, c.y - 12 * d);
  CULL = 9; moneyRain(c, T, Math.round(260 * n), 40 * d, 34 * d, 30 * d); CULL = 0; }
function hang(L, o = {}) { use('LA'); if (o.night) { setEnv('night', .35); night(30); TINT = 'rgba(14,18,72,.18)'; } else if (o.dusk) { setEnv('eve', .45); dusk(); } else { setEnv('open', .45); day(); } if (o.rain !== false) RAIN.push(o.rain ?? .8); }
function gipf(L, o = {}) { use('GI'); if (o.night) { setEnv('night', .35); night(30); TINT = 'rgba(14,18,72,.18)'; } else { setEnv('open', .45); day(); if (o.dusk) dusk(); } if (o.rain) RAIN.push(o.rain); }
// la cueva por dentro (luz cálida, rayo del agujero)
function cueva(L, o = {}) { use('HO'); inside(.7, 30); setEnv('room', .3); HO.lamp.intensity = 260; HO.beam.visible = false; scene.fog.density = .004; scene.fog.color.setRGB(.25, .2, .16); if (o.night) { HO.lamp.color.setRGB(1, .75, .45); TINT = 'rgba(14,18,60,.15)'; } else HO.lamp.color.setRGB(1, .88, .7); }
// interiores
function innen(k, L, o = {}) { use(k); inside(o.h ?? 1.0, o.fill ?? 50); setEnv(o.env ?? 'room', .42); }
// Papa Frita: flaca (thin = 1) o normal (0)
function pf(L, x, y, z, ry, s, mode = 'idle', o = {}) { putC(PF, x, y, z, ry, s); PF.pose(L.T, { mode, ...(o.pose || {}), face: o.face, bpm: o.bpm, k: o.k, sync: o.sync }); const th = o.thin ?? 0; PF.body.scale.set(1 - th * .38, 1 + th * .06, 1 - th * .3); return PF; }
// el baile de Papa Frita para personas: botes, brazos arriba alternos, cadera
function tanz(c, L, i = 0, o = {}) { const q = L.T * (o.bpm ?? 6.6) + (o.sync ? 0 : i * .9), s1 = Math.sin(q), s2 = Math.sin(q * 2), up = Math.abs(Math.cos(q)), k = o.k ?? 1;
  actuar(c, 0, [[0, { aLx: (2.5 + s2 * .5) * k, aRx: (2.5 - s2 * .5) * k, aLz: .5 + s1 * .35, aRz: .5 - s1 * .35, aLe: .3 + Math.max(0, s1) * .9, aRe: .3 + Math.max(0, -s1) * .9, lLx: Math.max(0, s1) * .7 * k, lRx: Math.max(0, -s1) * .7 * k, lLk: Math.max(0, s1) * 1.0 * k, lRk: Math.max(0, -s1) * 1.0 * k, twist: s1 * .3 * k, sx: s1 * .12 * k, headZ: -s1 * .12, crouch: (1 - up) * .12 * k, ...(o.extra || {}) }]], { T: L.T });
  c.root.position.y += up * .45 * (c.spec.scale || 1) * k; if (o.face !== false) cara(c, L.T + i, o.face || { expr: 'joy' }); }
// +1 € que salta sobre alguien (2D, sigue a la cabeza); k: tiempo desde que gana (s)
function plusEuro(ch, k, txt_ = '+1 €') { if (k <= 0 || k > 1.4) return; BAD_.push({ kind: 'green', text: txt_, w3: hp(ch).add(V(0, (3.2 + k * 1.6) * (ch.spec.scale || 1), 0)), s: spring(clamp(k * 3) * 1.6) * .75, a: k < 1 ? 1 : 1 - (k - 1) / .4, on: true }); }
// golpes de sonido (anillos) alrededor de una boca: 2D
function shoutRings_(ch, k, dy = 1.3) { if (k <= .05) return; FX2D.push(c => { const s = ch.spec.scale || 1; const [x, y, z] = proj(ch.head.getWorldPosition(V(0, 0, 0)).add(V(0, dy * s * .2, 0))); if (z >= 1) return; c.save(); c.strokeStyle = `rgba(255,255,255,${.75 * k})`; c.lineWidth = 10; for (let i = 0; i < 3; i++) { const r = (60 + i * 70 + (performance.now() * 0) ) * (1 + k * .5); c.beginPath(); c.arc(x, y, r, -.9, .9); c.stroke(); c.beginPath(); c.arc(x, y, r, PI - .9, PI + .9); c.stroke(); } c.restore(); }); }
// notas musicales 2D que salen de un punto 3D
function notes(p3, T, n = 6, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${90 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1; const xx = x + Math.sin(i * 2.3 + T * 2) * 160 * sc * k + (i % 2 ? 60 : -60) * k, yy = y - k * 420 * sc; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; const t = i % 2 ? '♪' : '♫'; c.strokeText(t, xx, yy); c.fillStyle = ['#ffd23f', '#ff6aa0', '#5ae0ff'][i % 3]; c.fillText(t, xx, yy); } c.restore(); }); }
// Zzz de sueño / insomnio
function zzz(ch, T, on = 1) { if (!on) return; FX2D.push(c => { const [x, y, z] = proj(hp(ch).add(V(1, 1.8 * (ch.spec.scale || 1), 0))); if (z >= 1) return; c.save(); c.font = `700 80px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120, y - k * 220); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120, y - k * 220); } c.restore(); }); }
// cristales que salen volando desde p (t desde T0)
function shatter(p, T0, T, dir = 1) { SHARDS.forEach((m, i) => { const t = T - T0; if (t < 0) return; const r = RNG(i * 7 + 1); m.visible = true; const vx = dir * (3 + r() * 6), vy = 2 + r() * 6, vz = (r() - .5) * 6; const y = Math.max(.05, p.y + (r() - .5) * 3 + vy * t - 9.8 * t * t); m.position.set(p.x + (r() - .5) * 3 + vx * Math.min(t, 1.2), y, p.z + (r() - .5) * 2 + vz * Math.min(t, 1.2)); m.rotation.set(t * (4 + r() * 6) + i, t * 5 + i, i); m.scale.setScalar(1.2 + r()); }); }
const dropK = (T, t0, d = .6) => easeIn(clamp((T - t0) / d));
// patatas de primer plano (modelos reales) en fila/zona
function kartsAt(L, list, mode = 'dance', o = {}) { list.forEach(([x, z, ry, y], i) => { const c = KARTS[(o.from ?? 0) + i]; if (!c) return; putC(c, x, y ?? o.y ?? 0, z, ry ?? 0, o.s ?? .8); const m = typeof mode === 'function' ? mode(i) : mode; c.pose(L.T + (o.sync ? 0 : i * .19), { mode: m, ...(o.pose || {}), face: typeof o.face === 'function' ? o.face(i) : o.face }); }); }
const grid = (n, x0, z0, dx, dz, cols, ry = 0, jit = .5, seed = 1) => { const r = RNG(seed); return Array.from({ length: n }, (_, i) => [x0 + (i % cols) * dx + (r() - .5) * jit, z0 + Math.floor(i / cols) * dz + (r() - .5) * jit, ry + (r() - .5) * .3]); };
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
const KEY = /^(Stadt|Papa|Frita|Fritas|Papa-Frita-Tanz|Papa-Frita|1|Euro|Euros|Geld|Himmel|Oma|7|Bäckereien|Postbote|Heißluftballon|Lukas|Schlaf|3|Metern|Bürgermeister|11|Stunden|ich|überall|Badewanne|Frühstück|Unterricht|Mittwoch|Knien|Samstag|Schule|Meer|Lied|Niemand|Hügel|Ketchup|Bett|riesige|dünne|bezahlt|Kissen|Lieblingssalzstreuer|Kopf|Freundin|ausgenutzt|Stopp|zurück|Fluss|Nacht|Regel|pleite|Fuß|Tanz|reichste|Kartoffel|Welt|saladita|bien|una|dos)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, SATO = null; let HUD = null; const FX2D = [];
// ---------- a: gancho, la abuela, el cartero, Lukas, el alcalde (0 – 28,7 s) ----------
// objeto en la mano (posición del mundo)
const inHand = (obj, ch, side = 'R', s = 1, dy = -.9, fwd = .5, ry = 0) => POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const a = ch.root.rotation.y; show(obj, p.x + Math.sin(a) * fwd * (ch.spec.scale || 1), p.y + dy * (ch.spec.scale || 1), p.z + Math.cos(a) * fwd * (ch.spec.scale || 1), a + ry, s); });
// Zzz en un punto 3D
function zzzAt(p3, T, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${80 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120 * sc, y - k * 220 * sc); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120 * sc, y - k * 220 * sc); } c.restore(); }); }
// gente bailando el baile en un círculo/zona de la calle
function tanzCrowd(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = CR.filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = (o.arc ?? 6.283) * (i + r() * .8) / list.length + (o.a0 ?? 0); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4));
    placed.push([x, z]); put(c, x, 0, z, Math.atan2(camera.position.x - x, camera.position.z - z) + (r() - .5) * .5); tanz(c, L, i + seed, { sync: o.sync, k: o.k, face: o.face, bpm: o.bpm });
    if (o.euro) plusEuro(c, ((L.T * .8 + i * .37) % 2.2) - .3); }); }); }
// billete que baja planeando hasta una mano
function scheinZu(ch, L, t0 = 0, d = .7, side = 'R') { const k = clamp((L.lt - t0) / d); POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const y = p.y + (1 - easeOut(k)) * 9; show(SCHEIN, p.x + Math.sin(L.T * 6) * (1 - k) * 1.2, y, p.z + .4, Math.sin(L.T * 5) * (1 - k), 1.1); SCHEIN.rotation.x = (1 - k) * Math.sin(L.T * 7) * .8 - .3; }); }

// 1 «Papa Fritas,» (canción): golpe de zoom sobre la calle: todo el pueblo baila el baile de Papa Frita bajo la lluvia de euros
shot(0, 'Z', null, L => { stadt(L, { rain: 1.1 }); tanzCrowd(L, 0, 40, 16, 3, 15, 1, { sync: true }); POST.push(() => [0, 3, 6, 9].forEach((j, q) => { const c = CR.filter(x => x.root.visible)[j]; if (c) plusEuro(c, ((L.lt + q * .3) % 1.2)); }));
  cm([0, 26, 96, 0, 6, 30, 46], [0, 14, 70, 0, 5, 34, 46], L.k, easeOut); sh(V(0, 0, 40), 40); }, [[0, 'whoosh_up', .5], [.1, 'crowd_cheer', .35], [.4, 'cash_reg', .35]]);
// 2 «Papa Papa Fritas,»: dos niñas delante del café, mismo paso; les cae un billete a cada una
shot(wt('Papa', 2), 'F', null, L => { stadt(L); const a = EX[0], b = EX[2]; put(a, -9, 0, 30, .5); put(b, -4, 0, 33, .2); tanz(a, L, 0, { sync: true }); tanz(b, L, 0, { sync: true }); plusEuro(a, L.lt - .2); plusEuro(b, L.lt - .45);
  tanzCrowd(L, -6, 18, 5, 2, 9, 3, { from: 2 }); orbit(V(-6.5, 3.6, 31), lerp(19, 16, L.k), .45, .08, 44); sh(V(-6, 0, 30), 30); }, [[0, 'pling', .45], [.3, 'pling', .4]]);
// 3 «una,»: un señor en el balcón baila y atrapa el euro al vuelo
shot(wt('una', 1), 'R', null, L => { stadt(L); const c = EX[3]; put(c, 22, 0, -8, -1.2); tanz(c, L, 2, { sync: true, face: { expr: 'joy' } }); plusEuro(c, L.lt - .1); scheinZu(c, L, 0, .5, 'L');
  onBody(c, 15, .15, .1, 42, L.k, 12.5); sh(V(22, 0, -8), 25); }, [[0, 'cash_reg', .45]]);
// 4 «dos!»: zoom de golpe a una niña que salta con los brazos arriba; monedas
shot(wt('dos', 1), 'C', 'punch', L => { stadt(L); const c = EX[4]; put(c, 6, 0, 52, -.3); saltar(c, L.lt, 0, { h: 2.2, dur: .5 }); cara(c, L.T, { expr: 'joy' }); plusEuro(c, L.lt);
  coinBurst(V(9, 0, 50), 0, L.lt, 10); onBody(c, 15, -.1, .05, 44, L.k, 13); sh(V(6, 0, 52), 25); }, [[0, 'coins', .45], [.1, 'pop', .4]]);
// 5 «In dieser Stadt»: yo, en el centro de la calle, me giro hacia la cámara; detrás todos bailan
shot(wt('In', 1), 'W', null, L => { stadt(L); put(ich, 0, 0, 20, 0); actuar(ich, L.lt, [[0, 'idle'], [.2, 'wave', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'happy', mouth: 'open_smile' });
  tanzCrowd(L, 0, 4, 10, 4, 13, 5, { sync: true }); onBody(ich, 20, 0, .12, 44, L.k, 15); sh(V(0, 0, 15), 35); }, [[0, 'swipe', .3]]);
// 6 «bekommst du jedes Mal,»: un chico baila un paso y el billete le cae en la mano
shot(wt('bekommst'), 'S', null, L => { stadt(L); const c = EX[5]; put(c, 10, 0, 60, -.5); tanz(c, L, 1, { face: { expr: 'happy' } }); scheinZu(c, L, .1, .55); plusEuro(c, L.lt - .6);
  onBody(c, 16, -.2, .1, 42, L.k, 13); sh(V(10, 0, 60), 25); }, [[.55, 'cash_reg', .5]]);
// 7 «wenn du den Papa-Frita-Tanz tanzt,»: tres a la vez, el baile entero, cámara lateral
shot(wt('wenn', 1), 'I', null, L => { stadt(L); [EX[6], EX[7], EX[8]].forEach((c, i) => { put(c, -5 + i * 5, 0, -30 - Math.abs(i - 1) * 2, 0); tanz(c, L, 0, { sync: true }); });
  cm([-10, 6, -8, 0, 3.6, -31, 44], [8, 6, -10, 0, 3.6, -31, 44], L.k); sh(V(0, 0, -30), 30); }, [[0, 'steps', .35], [.4, 'woo', .3]]);
// 8 «1 Euro.»: un billete de 100… no: de 1 € gigante baja planeando; cifra en el cielo
shot(wt('1', 1), 'Z', 'punch', L => { stadt(L, { rain: .5 }); const y = lerp(16, 7, easeOut(L.k)); show(MUENZE, 0, y, 30, L.T * 4, 2.6);
  badge('green', '1 €', W * .5, H * .26, clamp(L.lt / .2), 1, 1.4); cm([0, 9, 46, 0, 8, 30, 44], [0, 8, 42, 0, 7, 30, 44], L.k); sh(V(0, 0, 30), 30); }, [[0, 'cash_reg', .6], [.1, 'sparkle', .4]]);
// 9 «Und das Geld fällt einfach»: mirando al cielo: nubes y miles de billetes cayendo
shot(wt('Und', 1), 'S', null, L => { stadt(L, { rain: { n: 1.15, d: .8 } }); cm([0, 4, 40, 0, 60, -40, 60], [0, 4, 40, 0, 50, -40, 58], L.k); sh(V(0, 0, 20), 60); }, [[0, 'wind', .4], [.2, 'paper_flutter', .4]]);
// 10 «vom Himmel.»: grúa hacia abajo: la calle llena de billetes y gente con las manos arriba
shot(wt('vom', 1), 'W', null, L => { stadt(L, { geld: .25 }); crowdAt(L, 0, 10, 10, 3, 14, 7, { mode: 'cheer', full: true });
  cm([4, 30, 50, 0, 10, 0, 50], [4, 14, 44, 0, 4, 6, 48], L.k); sh(V(0, 0, 10), 40); }, [[0, 'crane_down', .4], [.3, 'crowd_cheer', .3]]);
// 11 «Oma tanzt ihn»: la cocina de la abuela: baila con el rodillo… con la masa en la mesa
shot(wt('Oma', 1), 'R', null, L => { innen('OK', L); put(oma, OKX + 2, 0, 0, -.2); tanz(oma, L, 3, { face: { expr: 'joy' } }); show(KUCHEN[0], OKX - 1.5, 4.1, -1, 0, .9);
  onBody(oma, 13, -.15, .12, 44, L.k, 11); sh(V(OKX, 0, 0), 25); }, [[0, 'whirl', .3], [.2, 'giggle', .35]]);
// 12 «beim Kuchenbacken.»: saca el pastel del horno bailando; le caen billetes dentro de la cocina
shot(wt('beim', 1), 'F', null, L => { innen('OK', L); put(oma, OKX - 6, 0, -6, .4); actuar(oma, L.lt, [[0, { aLx: 1.3, aRx: 1.3, aLe: .6, aRe: .6, lean: .1, twist: Math.sin(L.T * 6.6) * .3, sx: Math.sin(L.T * 6.6) * .1 }]], { T: L.T }); oma.root.position.y += Math.abs(Math.cos(L.T * 6.6)) * .3; cara(oma, L.T, { expr: 'joy' });
  inHand(KUCHEN[0], oma, 'R', .8, -.4, .9); moneyRain(V(OKX - 4, 0, -4), L.T, 50, 14, 10, 14);
  onBody(oma, 12, .5, .12, 42, L.k, 10.5); sh(V(OKX - 5, 0, -5), 25); BILLSUSED = 1; }, [[0, 'oven_ding', .4], [.3, 'paper_flutter', .35]]);
// 13 «Papa Fritas,» (canción): la abuela da vueltas con el pastel en alto
shot(wt('Papa', 1, 10.4), 'C', 'punch', L => { innen('OK', L); put(oma, OKX, 0, -1, L.T * 3); tanz(oma, L, 0, { sync: true }); show(KUCHEN[1], OKX + 5, 4.1, -1, 0, .9);
  moneyRain(V(OKX, 0, 0), L.T, 60, 18, 12, 14); BILLSUSED = 1; orbit(V(OKX, 4.2, -1), 10.5, -.2, .1, 46); sh(V(OKX, 0, 2), 25); }, [[0, 'whoosh_soft', .35]]);
// 14 «Papa Papa Fritas,»: el suelo de la cocina ya está lleno de billetes hasta los tobillos
shot(wt('Papa', 2, 10.4), 'W', null, L => { innen('OK', L); boden(GELDW, OKX, .4, 0, .5); put(oma, OKX + 1, .3, 0, .3); tanz(oma, L, 0, { sync: true }); plusEuro(oma, L.lt - .2, '+1 €');
  moneyRain(V(OKX, 0, 0), L.T, 70, 18, 12, 14); BILLSUSED = 1; cm([OKX - 6, 4, 10, OKX + 1, 3, 0, 46], [OKX - 3, 4.5, 10.5, OKX + 1, 3.2, 0, 46], L.k); sh(V(OKX, 0, 0), 25); }, [[0, 'cash_reg', .4]]);
// 15 «una, dos!»: plano cenital: la abuela en medio de un montón de billetes, sigue bailando
shot(wt('una', 1, 12), 'S', null, L => { innen('OK', L); boden(GELDW, OKX, .7, 0, .5); show(HAUF[0], OKX - 5, 0, -3, 0, 1); show(HAUF[1], OKX + 6, 0, -5, 1, .8); put(oma, OKX, .5, 0, 0); tanz(oma, L, 0, { sync: true });
  moneyRain(V(OKX, 0, 0), L.T, 70, 18, 12, 14); BILLSUSED = 1; cm([OKX, 13, 8, OKX, 2, 0, 50], [OKX, 12, 7, OKX, 2, 0, 46], L.k); sh(V(OKX, 0, 0), 25); }, [[0, 'pop', .35], [.4, 'pop', .35]]);
// 16 «Jetzt gehören ihr»: la abuela, con gafas de sol, delante de su panadería
shot(wt('Jetzt', 1), 'I', null, L => { stadt(L, { bak: 1 }); const h = FH.H[4]; put(oma, -21, 0, h.z + 2, 1.2); actuar(oma, L.lt, [[0, { aRx: 1.6, aRz: .2, aRe: .2, aLx: .3, aLz: -.5, aLe: 1.6 }]], { T: L.T }); cara(oma, L.T, { expr: 'smug', mouth: 'smirk' });
  orbit(V(-21, 4.4, h.z + 2), lerp(17, 14, L.k), 1.05, .12, 44); sh(V(-22, 0, h.z), 30); }, [[0, 'pling', .35]]);
// 17 «7 Bäckereien.»: vuelo a lo largo de la calle: un cartel «OMAS BÄCKEREI» tras otro, se cuentan hasta 7
shot(wt('7', 1), 'R', null, L => { stadt(L, { bak: 1 }); const z = lerp(95, 42, easeInOut(L.k)); cm([-6, 11, z, -26, 9, z - 30, 50], [-6, 11, z, -26, 9, z - 30, 50], 0); const n = Math.min(7, 1 + Math.floor(L.k * 7.5));
  badge('gold', n + (n === 1 ? ' BÄCKEREI' : ' BÄCKEREIEN'), W * .5, H * .22, clamp(L.lt / .2)); sh(V(-10, 0, z - 20), 50); }, [[0, 'whoosh', .4], [.3, 'tick', .3], [.6, 'tick', .3], [.9, 'tick', .3]]);
// 18 «Der Postbote tanzt ihn»: el cartero baila delante de una puerta con la carta en la mano
shot(wt('Der', 1), 'W', null, L => { use('HT'); setEnv('day', .45); day(); RAIN.push(.7); put(post, HTX + 1, 0, 8, .3); tanz(post, L, 4, { face: { expr: 'joy' } });
  onBody(post, 14, -.1, .12, 44, L.k, 12, .1); sh(V(HTX, 0, 6), 25); }, [[0, 'steps', .3], [.3, 'woo', .3]]);
// 19 «an jeder Haustür.»: llama al timbre, la carta al buzón, baile, +1 €
shot(wt('an', 1, 15), 'F', null, L => { use('HT'); setEnv('day', .45); day(); RAIN.push(.7); put(post, HTX + 3, 0, 6, -.5); const k2 = clamp(L.lt / .35);
  if (k2 < 1) actuar(post, L.lt, [[0, { aRx: 1.5, aRe: .3, lean: .1 }]], { T: L.T }); else tanz(post, L, 4, { face: { expr: 'joy' } }); plusEuro(post, L.lt - .45);
  cm([HTX - 6, 6, 15, HTX + 2, 4, 5, 44], [HTX - 4.5, 6, 13.5, HTX + 2, 4, 5, 44], L.k); sh(V(HTX, 0, 4), 25); }, [[0, 'doorbell', .5], [.4, 'cash_reg', .4]]);
// 20 «Jetzt liefert er»: el globo del correo sube por encima de los tejados
shot(wt('Jetzt', 2), 'Z', null, L => { stadt(L); const y = lerp(16, 26, L.k); show(BALL, 6, y, 20, L.T * .2, 1); put(post, 6, y + .8, 20, .3); actuar(post, L.lt, [[0, 'wave']], { T: L.T }); cara(post, L.T, { expr: 'joy' }); post.blob.visible = false;
  cm([-10, 8, 64, 6, y + 8, 20, 48], [-12, 8, 60, 6, y + 9, 20, 48], L.k); sh(V(6, 0, 20), 40); }, [[0, 'burner', .45], [.3, 'wind', .3]]);
// 21 «mit dem Heißluftballon.»: desde el globo: el cartero tira cartas a los balcones bailando
shot(wt('mit', 1), 'S', null, L => { stadt(L); const y = 24; show(BALL, 0, y, -20, .4, 1); put(post, 0, y + .8, -20, .4); tanz(post, L, 4, { k: .6, face: { expr: 'joy' } }); post.blob.visible = false;
  orbit(V(0, y + 6, -20), 22, .9 + L.k * .3, .12, 46); sh(V(0, 0, -20), 40); }, [[0, 'burner', .45], [.5, 'paper_flutter', .35]]);
const LUKY = 3.0, LUKZ = 4.5;
// 22 «Lukas tanzt ihn»: Lukas duerme… y sus piernas hacen el baile bajo la manta
shot(wt('Lukas', 1), 'B', null, L => { innen('ZI', L, { h: .6, fill: 20 }); TINT = 'rgba(20,24,80,.25)'; const b = ZI.BED.position; put(lukas, ZIX + b.x, LUKY, b.z + LUKZ, 0); lukas.root.rotation.set(-PI / 2, 0, 0);
  const s1 = Math.sin(L.T * 6.6); actuar(lukas, 0, [[0, { aLx: 2.5 + s1 * .5, aRx: 2.5 - s1 * .5, lLx: Math.max(0, s1) * .8, lRx: Math.max(0, -s1) * .8, lLk: Math.max(0, s1), lRk: Math.max(0, -s1) }]], { T: L.T }); cara(lukas, L.T, { eyes: 'closed', mouth: 'smile' }); lukas.blob.visible = false;
  zzzAt(hp(lukas).add(V(0, 1.5, 0)), L.T); cm([ZIX + b.x - 5, 12, b.z + 12, ZIX + b.x, 3, b.z + 1, 46], [ZIX + b.x - 4, 11, b.z + 10, ZIX + b.x, 3, b.z + 1, 46], L.k); sh(V(ZIX + b.x, 0, b.z), 20); }, [[0, 'snore', .45]]);
// 23 «sogar im Schlaf.»: primer plano: duerme sonriendo; billetes caen sobre la cama
shot(wt('sogar'), 'I', null, L => { innen('ZI', L, { h: .6, fill: 20 }); TINT = 'rgba(20,24,80,.25)'; const b = ZI.BED.position; put(lukas, ZIX + b.x, LUKY, b.z + LUKZ, 0); lukas.root.rotation.set(-PI / 2, 0, 0);
  const s1 = Math.sin(L.T * 6.6); actuar(lukas, 0, [[0, { aLx: 2.5 + s1 * .5, aRx: 2.5 - s1 * .5 }]], { T: L.T }); cara(lukas, L.T, { eyes: 'closed', mouth: 'open_smile' }); lukas.blob.visible = false;
  moneyRain(V(ZIX + b.x, 2, b.z), L.T, 50, 8, 6, 10); BILLSUSED = 1; const h = hp(lukas); cm([h.x + .5, h.y + 4, h.z + 7, h.x, h.y, h.z, 44], [h.x + .3, h.y + 3.5, h.z + 6, h.x, h.y, h.z, 44], L.k); zzzAt(h.clone().add(V(0, 1.2, 0)), L.T, .8); sh(V(h.x, 0, h.z), 15); }, [[0, 'paper_flutter', .4]]);
// 24 «Er ist unter 3 Metern Geld»: el cuarto lleno de billetes hasta arriba; zoom lento hacia el montón
shot(wt('Er', 1, 21), 'Z', 'slow', L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 7.5, 0, .8); show(HAUF[0], ZIX - 4, 5, -6, 0, 2.2); show(HAUF[1], ZIX + 6, 5, 2, 1, 2);
  badge('green', '3 METER', W * .5, H * .22, clamp((L.lt - .2) / .25)); cm([ZIX + 2, 14, 12, ZIX, 8, -3, 48], [ZIX + 1, 12.5, 9, ZIX, 8, -3, 44], L.k, easeIn); sh(V(ZIX, 5, 0), 25); }, [[0, 'rumble', .3]]);
// 25 «aufgewacht.»: ¡pum! Lukas saca la cabeza del montón con los ojos como platos
shot(wt('aufgewacht'), 'C', 'punch', L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 7.5, 0, .8); const up = easeOut(clamp(L.lt / .3)); put(lukas, ZIX, lerp(1, 4.6, up), 2, 0); actuar(lukas, L.lt, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]], { T: L.T }); cara(lukas, L.T, { expr: 'shock', mouth: 'o' }); lukas.blob.visible = false;
  billsAlong(24, L.T, (i, T) => { const r = RNG(i * 7 + 1), t = L.lt + r() * .2, a = r() * 6.283, v = 4 + r() * 5; return [ZIX + Math.cos(a) * v * t, 8 + (6 + r() * 4) * t - 9.8 * t * t, 2 + Math.sin(a) * v * t]; });
  onBody(lukas, 11, 0, .15, 44, L.k, 10); sh(V(ZIX, 5, 2), 20); }, [[0, 'pop_out', .55], [.05, 'paper_burst', .4]]);
// 26 «Der Bürgermeister tanzt ihn»: en el escenario de la plaza, el alcalde baila detrás del atril
shot(wt('Der', 1, 23), 'W', null, L => { stadt(L); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { face: { expr: 'joy' } }); crowdAt(L, 0, -186, 8, 5, 12, 9, { mode: 'clap', face: V(0, 6, -208), full: false });
  onBody(bm, 16, 0, .08, 44, L.k, 13); sh(V(0, 3, -205), 30); }, [[0, 'crowd_murmur', .3], [.3, 'mic_feedback', .25]]);
// 27 «in jeder Rede.»: plano general: la plaza llena, el alcalde con el micro bailando
shot(wt('in', 1, 24), 'R', null, L => { stadt(L); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { k: .7, face: { expr: 'happy', mouth: Math.sin(L.T * 9) > 0 ? 'talk_wide' : 'open_smile' } }); crowdAt(L, 0, -184, 14, 6, 18, 11, { mode: 'idle', face: V(0, 6, -208), full: false });
  cm([12, 14, -150, 0, 6, -200, 48], [6, 12, -158, 0, 6, -200, 48], L.k); sh(V(0, 0, -190), 40); }, [[0, 'speech_mumble', .35]]);
// 28 «11 Stunden lang.»: atardece y anochece en segundos: el alcalde sigue; reloj «11 STUNDEN»
shot(wt('11', 1), 'F', null, L => { const nk = L.k; stadt(L, nk > .55 ? { night: 1 } : { dusk: 1 }); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { k: .8, face: { expr: 'tired', mouth: 'talk_wide' } }); crowdAt(L, 0, -186, 8, 5, 12, 13, { mode: 'idle', expr: 'tired', face: V(0, 6, -208) });
  badge('gold', '11 STUNDEN', W * .5, H * .2, clamp(L.lt / .2)); onBody(bm, 20, .3, .08, 44, L.k, 18); sh(V(0, 3, -200), 30); }, [[0, 'clock_tick', .45], [.3, 'clock_spin', .35]]);
// 29 «Jede Stadt hat so einen,»: el público bosteza y se duerme de pie
shot(wt('Jede', 1, 25), 'S', null, L => { stadt(L, { dusk: 1 }); const a = EX[9], b = EX[10]; put(a, -1.7, 0, -150, 0); put(b, 1.7, 0, -150.5, 0); actuar(a, L.lt, [[0, { aRx: 1.9, aRe: 2.0, headX: -.2 }]], { T: L.T }); cara(a, L.T, { mouth: 'yawn', eyes: 'closed' });
  actuar(b, L.lt, [[0, { headZ: .4, headX: .2 }]], { T: L.T }); cara(b, L.T, { eyes: 'closed', mouth: 'flat' }); zzzAt(hp(b).add(V(.5, 1.6, 0)), L.T, .8);
  cm([0, 6, -137, 0, 4.4, -150, 44], [0, 5.6, -140, 0, 4.4, -150, 44], L.k); sh(V(0, 0, -150), 25); }, [[0, 'yawn', .5]]);
// 30 «der einfach nie aufhört.»: de noche, la plaza vacía… y el alcalde sigue bailando solo
shot(wt('der', 1, 26), 'B', null, L => { stadt(L, { night: 1, rain: .5 }); put(bm, 0, 3.2, -208, 0); tanz(bm, L, 6, { face: { expr: 'joy' } });
  cm([-14, 7, -168, 0, 6, -206, 48], [-10, 7, -174, 0, 6, -206, 48], L.k); sh(V(0, 0, -200), 30); }, [[0, 'crickets', .4]]);
// ---------- b: yo bailo en todas partes, el mar de dinero, la canción triste, la cueva (28,7 – 78,1 s) ----------
const grau = (s = .35) => { grade.uniforms.sat.value = s; SATO = s; };
const erinnerung = () => { grade.uniforms.sepia.value = .55; grade.uniforms.vig.value = .7; };
// billetes en arco de a → b (altura h); fase por billete
function strom(T, n, a, b, h, sc = 1, sp = .5, w = 2) { billsAlong(n, T, (i, T) => { const r = RNG(i * 11 + 3), k = (T * sp + i / n) % 1; return [lerp(a.x, b.x, k) + (r() - .5) * w * (1 + k * 2), lerp(a.y, b.y, k) + Math.sin(k * PI) * h + (r() - .5) * w, lerp(a.z, b.z, k) + (r() - .5) * w * (1 + k * 2), sc]; }); }
// chorro de billetes que sube desde Papa Frita por el agujero del techo
function chorro(T, n = 40, sp = .8, y0 = 9) { billsAlong(n, T, (i, T) => { const r = RNG(i * 5 + 2), k = (T * sp + i / n) % 1, a = r() * 6.283, d = 1.6 * (1 - k) + .4; return [HOX + Math.cos(a + T) * d, y0 + k * 16, -6 + Math.sin(a + T) * d, .9]; }); }
// gente de la calle bailando cansada (canción triste)
const muede = { bpm: 3.6, k: .55, face: { expr: 'bored' } };

// 1 «Und ich?»: yo en la calle me señalo a mí mismo, sonrisa pícara
shot(wt('Und', 1, 28.5), 'W', null, L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'idle'], [.1, { aRx: 1.2, aRz: -.3, aRe: 1.9, headZ: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug' });
  tanzCrowd(L, 0, 12, 8, 4, 12, 7, { sync: true }); onBody(ich, 13, -.25, .1, 42, L.k, 11, -.15); sh(V(0, 0, 28), 30); }, [[0, 'swipe', .3]]);
// 2 «Ich tanze ihn überall.»: golpe de zoom: bailo en medio de la calle, me caen billetes a la cabeza
shot(wt('Ich', 1, 29.2), 'C', 'punch', L => { stadt(L, { rain: 1.3 }); put(ich, 0, 0, 30, 0); tanz(ich, L, 0, { sync: true, face: { expr: 'joy' } }); plusEuro(ich, L.lt - .25); plusEuro(ich, L.lt - .85);
  tanzCrowd(L, 0, 14, 10, 5, 14, 8, { sync: true }); onBody(ich, 17, .2, .12, 44, L.k, 12, .1); sh(V(0, 0, 28), 30); }, [[0, 'whoosh_fast', .45], [.25, 'pling', .4], [.85, 'pling', .4]]);
// 3 «Papa Fritas,» (canción): bailo encima de la fuente de la plaza; el agua salpica billetes
shot(wt('Papa', 1, 30.3), 'S', null, L => { stadt(L, { rain: 1.2 }); put(ich, -34, 1.6, -183.2, .2); tanz(ich, L, 0, { sync: true });
  tanzCrowd(L, -15, -182, 8, 3, 9, 9, { sync: true }); orbit(V(-34, 5.2, -183.2), lerp(17, 14, L.k), .1 + L.k * .3, .12, 46); sh(V(-34, 0, -192), 35); }, [[0, 'slide', .3], [.2, 'water_splash', .3]]);
// 4 «Papa Papa Fritas,»: con la abuela delante del café, los dos con el mismo paso
shot(wt('Papa', 1, 31.5), 'R', null, L => { stadt(L, { rain: 1.1 }); put(ich, -6, 0, 30, .4); put(oma, -11, 0, 31, .5); tanz(ich, L, 0, { sync: true }); tanz(oma, L, 0, { sync: true }); plusEuro(oma, L.lt - .3);
  orbit(V(-8.5, 3.6, 31), lerp(17, 14, L.k), .5, .06, 44); sh(V(-8, 0, 30), 30); }, [[0, 'spin_whoosh', .35], [.3, 'pling', .4]]);
// 5 «una,»: desde arriba: giro sobre mí mismo y los billetes giran conmigo
shot(wt('una', 1, 32.5), 'I', null, L => { stadt(L, { rain: false }); put(ich, 0, 0, 40, L.T * 5); tanz(ich, L, 0, { sync: true }); tanzCrowd(L, 0, 40, 12, 6, 13, 10, { sync: true });
  billsAlong(50, L.T, (i, T) => { const r = RNG(i * 3 + 1), a = i / 50 * 6.283 + T * 2.4, d = 3 + r() * 4; return [Math.cos(a) * d, 1 + r() * 7, 40 + Math.sin(a) * d, 1]; });
  cm([0, 26, 46, 0, 0, 40, 50], [0, 21, 44, 0, 0, 40, 50], L.k); sh(V(0, 0, 40), 30); }, [[0, 'iris', .3], [.1, 'paper_flutter', .4]]);
// 6 «dos!»: golpe de zoom: pose final con los brazos arriba, estallan monedas
shot(wt('dos', 1, 33), 'Z', 'punch', L => { stadt(L, { rain: 1.3 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLx: .3, lLk: .6, twist: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'joy' });
  coinBurst(V(0, 2, 27), 0, L.lt, 14); tanzCrowd(L, 0, 16, 8, 5, 12, 11, { sync: true }); onBody(ich, 12, 0, .08, 44, L.k, 9.5, 0); sh(V(0, 0, 30), 30); }, [[0, 'impact', .45], [.05, 'coins', .45]]);
// 7 «In der Badewanne,»: bailo dentro de la bañera llena de espuma; caen billetes al agua
shot(wt('In', 1, 33.9), 'F', null, L => { innen('BA', L, { h: .9 }); show(WANNE, BAX - 5.5, 0, -6, 0, 1); put(ich, BAX - 5.5, 1.4, -6, .3); tanz(ich, L, 0, { sync: true, k: .8 });
  moneyRain(V(BAX - 5.5, 2, -6), L.T, 40, 8, 4, 10); BILLSUSED = 1; cm([BAX + 2, 7, 6, BAX - 5.5, 4, -6, 46], [BAX + 1, 6.6, 4.5, BAX - 5.5, 4.2, -6, 46], L.k); sh(V(BAX - 5.5, 0, -6), 20); }, [[0, 'flash', .3], [.1, 'water_splash', .45], [.4, 'pling', .3]]);
// 8 «beim Frühstück,»: en la cocina, bailando junto a la mesa; un billete cae en la taza
shot(wt('beim', 1, 34.5), 'B', null, L => { innen('KU', L, { env: 'day' }); show(TASSEN[0], KUX + 1, 3.85, 2, 0, 1.3); put(ich, KUX - 8, 0, 7, .5); tanz(ich, L, 0, { sync: true });
  billsAlong(14, L.T, (i, T) => { const r = RNG(i * 9 + 4), k = (T * .5 + i / 14) % 1; return [KUX + (r() - .5) * 12, 13 - k * 11, 2 + (r() - .5) * 8, 1]; });
  cm([KUX - 11, 6, 18, KUX - 7, 4, 6, 46], [KUX - 10.5, 5.8, 16.5, KUX - 7, 4.2, 6, 46], L.k); sh(V(KUX - 6, 0, 5), 20); }, [[0, 'whoosh_soft', .3], [.2, 'cup_clink', .4]]);
// 9 «mitten im Unterricht.»: bailo encima del pupitre; la profesora con la boca abierta
shot(wt('mitten', 1, 35), 'R', null, L => { innen('KL', L, { env: 'day' }); put(ich, KLX, 3.75, 6, 0); tanz(ich, L, 0, { sync: true }); const t = EX[12]; put(t, KLX - 7, 0, -12, .2); actuar(t, L.lt, [[0, 'shock']], { T: L.T }); cara(t, L.T, { expr: 'gasp' });
  const a = EX[13], b = EX[14]; put(a, KLX - 11, 0, 9, .4); put(b, KLX + 11, 0, 9, -.4); tanz(a, L, 1); tanz(b, L, 2); plusEuro(ich, L.lt - .3);
  billsAlong(20, L.T, (i, T) => { const r = RNG(i * 9 + 5), k = (T * .5 + i / 20) % 1; return [KLX + (r() - .5) * 26, 18 - k * 17, (r() - .5) * 20, 1]; });
  cm([KLX + 4, 9, 22, KLX, 5, 2, 46], [KLX + 2, 8.5, 20, KLX, 5.5, 2, 46], L.k); sh(V(KLX, 0, 4), 30); }, [[0, 'whoosh_spin', .35], [.3, 'gasp', .3], [.3, 'pling', .3]]);
// 10 «Am Mittwoch stand uns das Geld»: la calle con dinero hasta la espinilla; MITTWOCH
shot(wt('Am', 1, 36.3), 'W', null, L => { stadt(L, { geld: .6 + L.k * .5 }); put(ich, 0, 0, 30, 0); caminar(ich, L.lt, { x: 0, z: 26, ry: 0, speed: 1.5, T: L.T }); cara(ich, L.T, { expr: 'happy' });
  crowdAt(L, 0, 14, 10, 4, 14, 12, { mode: 'walk' }); badge('gold', 'MITTWOCH', W * .5, H * .2, clamp(L.lt / .2)); cm([4, 9, 50, 0, 3, 26, 46], [3, 8, 44, 0, 3, 27, 46], L.k); sh(V(0, 0, 28), 30); }, [[0, 'swipe', .35], [.2, 'paper_rustle', .45]]);
// 11 «bis zu den Knien.»: plano bajo de las rodillas hundidas en billetes; la gente camina con esfuerzo
shot(wt('Geld', 1, 37.2), 'S', null, L => { stadt(L, { geld: 1.6 }); put(ich, 1, 0, 30, -.2); caminar(ich, L.lt, { x: 1, z: 28, ry: .1, speed: 1.2, T: L.T, extra: { lLk: .9, lRk: .9, lean: .2 } }); cara(ich, L.T, { expr: 'worried' });
  const a = EX[6]; put(a, -3, 0, 26, .3); caminar(a, L.lt, { x: -3, z: 24, ry: .2, speed: 1, T: L.T, extra: { lLk: .9, lRk: .9 } });
  cm([4, 2.6, 42, 0, 2, 27, 44], [3.2, 2.8, 39, 0, 2.2, 27, 44], L.k); sh(V(0, 0, 28), 25); }, [[0, 'slide', .3], [.1, 'paper_rustle', .5], [.6, 'paper_rustle', .4]]);
// 12 «Am Samstag war die»: la escuela entre montañas de billetes; SAMSTAG
shot(wt('Am', 1, 38.4), 'Z', null, L => { use('SC'); setEnv('day', .45); day(); RAIN.push(1); show(GELDW, SCX, 3 + L.k * 6, 0, 0, 1.4); GELDW.rotation.x = -PI / 2;
  [[-30, 10], [30, 6], [-10, 22], [16, 20]].forEach(([x, z], i) => show(HAUF[i], SCX + x, 2, z - 20, i, 5 + i));
  badge('gold', 'SAMSTAG', W * .5, H * .2, clamp(L.lt / .2)); cm([SCX, 22, 70, SCX, 12, -26, 48], [SCX, 20, 62, SCX, 12, -26, 48], L.k); }, [[0, 'whoosh_up', .35], [.2, 'paper_rustle', .4]]);
// 13 «Schule verschwunden.»: golpe de zoom: solo asoma el tejado; un niño se rasca la cabeza encima
shot(wt('Schule', 1, 39), 'C', 'punch', L => { use('SC'); setEnv('day', .45); day(); RAIN.push(1.2); show(GELDW, SCX, 26, 0, 0, 1.4); GELDW.rotation.x = -PI / 2; const c = EX[15]; put(c, SCX + 4, 26, -14, 0); actuar(c, L.lt, [[0, 'shrug']], { T: L.T }); cara(c, L.T, { expr: 'gasp' });
  cm([SCX + 8, 36, 30, SCX, 28, -26, 48], [SCX + 6, 34, 18, SCX, 28.5, -26, 46], L.k, easeOut); sh(V(SCX + 4, 26, -14), 15); }, [[0, 'impact', .4], [.1, 'paper_burst', .4]]);
// 14 «Ein Meer aus Geld.»: vuelo sobre el pueblo: solo asoman los tejados en un mar de billetes
shot(wt('Ein', 1, 40.2), 'F', null, L => { stadt(L, { meer: 9, rain: 1.2 }); const c = ich; put(c, 0, 9.5, 20, 0); actuar(c, L.lt, [[0, { aLx: 1.6, aRx: 1.6, aLz: .6, aRz: .6 }]], { T: L.T }); c.root.position.y = 6.6 + Math.sin(L.T * 3) * .2; cara(c, L.T, { expr: 'gasp' });
  cm([-10, 34, 80, 0, 8, 0, 50], [10, 30, 70, 0, 8, -10, 50], L.k); }, [[0, 'flash', .35], [.1, 'whoosh_long', .35], [.3, 'waves', .35]]);
// 15 «Dann merkte ich etwas.»: zoom lento a mi cara: arrugo la frente, ya no sonrío
shot(wt('Dann', 1, 41.2), 'I', 'slow', L => { stadt(L, { meer: 9, rain: .9 }); put(ich, 0, 6.6, 20, 0); actuar(ich, L.lt, [[0, { aLx: 1.2, aRx: 1.2, aLz: .6, aRz: .6 }], [.4, { aLx: .4, aRx: 1.8, aRe: 2.2, aLz: .3, headX: -.1 }]], { T: L.T }); ich.root.position.y = 6.6 + Math.sin(L.T * 3) * .15;
  cara(ich, L.T, { expr: L.lt < .35 ? 'neutral' : 'worried' }); onBody(ich, 13, .1, .08, 42, L.k, 7, 0); }, [[0, 'iris', .3]]);
// 16 «Papa Fritas,» (canción triste): la calle gris, todos bailan despacio y sin ganas
shot(wt('Papa', 1, 42.4), 'B', null, L => { stadt(L, { dusk: 1, rain: .7, geld: .8 }); grau(.3); tanzCrowd(L, 0, 30, 14, 3, 14, 13, { sync: true, bpm: 3.6, k: .55, face: { expr: 'bored' } });
  cm([0, 8, 62, 0, 4, 30, 46], [0, 7, 56, 0, 4, 30, 46], L.k); sh(V(0, 0, 32), 35); }, [[0, 'whoosh_soft', .3], [.2, 'wind_sad', .35]]);
// 17 «Papa Papa Fritas,»: la abuela baila con cara de cansada; los billetes caen más despacio
shot(wt('Papa', 1, 43.8), 'W', null, L => { stadt(L, { dusk: 1, rain: .6, geld: .8, bak: 1 }); grau(.3); put(oma, -8, 0, 24, .4); tanz(oma, L, 0, { sync: true, ...muede, face: { expr: 'sleepy' } });
  onBody(oma, 13, .5, .08, 42, L.k, 11, .4); sh(V(-8, 0, 24), 25); }, [[0, 'swipe', .25], [.3, 'sigh', .35]]);
// 18 «una, dos!»: yo, quieto en medio de la gente, miro al cielo gris mientras todos bailan
shot(wt('una', 1, 45), 'R', null, L => { stadt(L, { dusk: 1, rain: .7, geld: .8 }); grau(.3); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { headX: -.5, aLx: .2, aRx: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  tanzCrowd(L, 0, 18, 10, 3, 9, 14, { sync: true, ...muede }); cm([0, 1.8, 40, 0, 7, 28, 50], [1, 1.6, 38, 0, 8, 28, 52], L.k); sh(V(0, 0, 30), 30); }, [[0, 'spin_whoosh', .3]]);
// 19 «Das Lied klang nicht mehr fröhlich.»: me llevo la mano a la oreja; las notas salen azules y caen
shot(wt('Das', 1, 46.5), 'S', null, L => { stadt(L, { dusk: 1, rain: .6, geld: .8 }); grau(.35); put(ich, 0, 0, 30, -.3); actuar(ich, L.lt, [[0, 'listen']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  notes(hp(ich).add(V(2.5, 1, 0)), L.T * .5, 4, .8); tanzCrowd(L, 0, 22, 8, 4, 12, 15, { sync: true, ...muede }); onBody(ich, 10, -.35, .06, 42, L.k, 8.5, -.25); sh(V(0, 0, 30), 25); }, [[0, 'slide', .3], [.3, 'music_box_sad', .35]]);
// 20 «Niemand hat je gefragt,»: la gente recoge billetes a puñados, nadie levanta la vista
shot(wt('Niemand', 1, 48), 'Z', null, L => { stadt(L, { rain: 1, geld: .8 }); [16, 17, 18, 19, 20].forEach((j, q) => { const c = EX[j]; put(c, -8 + q * 4, 0, 28 - (q % 2) * 3, .3 - q * .15); actuar(c, L.lt + q * .2, [[0, 'reach'], [.3, { crouch: .4, lean: .5, aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(c, L.T + q, { expr: 'grin' }); });
  cm([0, 11, 52, 0, 2, 26, 46], [0, 9, 46, 0, 2, 26, 46], L.k); sh(V(0, 0, 27), 30); }, [[0, 'whoosh_fast', .35], [.2, 'paper_rustle', .5], [.6, 'greedy_laugh', .3]]);
// 21 «woher das Geld kommt.»: zoom lento desde la calle hacia la colina: de la cima sale un chorro de billetes al cielo
shot(wt('woher', 1, 49), 'F', 'slow', L => { stadt(L, { rain: .7 }); put(ich, 2, 0, 40, PI); actuar(ich, L.lt, [[0, 'point']], { T: L.T });
  billsAlong(90, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .35 + i / 90) % 1, a = r() * 6.283; return [Math.cos(a) * k * 60 + (r() - .5) * 4, 128 + k * 70 - k * k * 40, HZ + 6 + Math.sin(a) * k * 40 + k * 120, 7]; });
  cm([4, 5, 52, 0, 40, -300, 40], [2, 8, 46, 0, 110, -440, 26], L.k); }, [[0, 'flash', .3], [.1, 'paper_flutter', .4]]);
// 22 «Also folgte ich den Euros,»: salgo del pueblo siguiendo el rastro de billetes en el suelo
shot(wt('Also', 1, 50.2), 'I', null, L => { hang(L, { rain: .5 }); const p = caminar(ich, L.lt, { x: LAX, z: 40, ry: PI, speed: 3.6, T: L.T }); cara(ich, L.T, { expr: 'sus' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 7); return [LAX + (r() - .5) * 4, .3, 42 - i * 3.2, 1.2]; });
  cm([p.x - 5, 7, p.z + 14, p.x, 3, p.z - 8, 46], [p.x - 4, 7, p.z + 12, p.x, 3, p.z - 10, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'iris', .3], [.1, 'footsteps', .45]]);
// 23 «den Hügel hinauf.»: subo por el sendero de la ladera; los billetes bajan volando a mi lado
shot(wt('den', 1, 51.5), 'W', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX, z: 0, ry: PI, speed: 4, T: L.T, extra: { lean: .2 } }); cara(ich, L.T, { expr: 'worried' }); sweat(ich, L.T);
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 2), k = (T * .4 + i / 40) % 1; return [LAX + (r() - .5) * 12, 14 - k * 4 + (r() - .5) * 4, -80 + k * 120, 1.1]; });
  cm([LAX + 4, 5, p.z + 12, p.x, 4, p.z - 4, 44], [LAX + 3, 5.5, p.z + 10, p.x, 4, p.z - 5, 44], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'swipe', .3], [.1, 'footsteps', .45], [.5, 'panting', .35]]);
// 24 «Ah, Papa Frita,» (voz original): llego a la cima; de la boca negra de la cueva sale su voz
shot(wt('Ah', 1, 52.3), 'B', null, L => { gipf(L, { rain: .5 }); put(ich, GIX + 1.5, 0, 14 - L.k * 2, PI); caminar(ich, L.lt, { x: GIX + 1.5, z: 15, ry: PI, speed: 2, stopAt: .5, T: L.T }); cara(ich, L.T, { expr: 'gasp' });
  notes(V(GIX, 6, -2), L.T, 5, .9); billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 4), k = (T * .7 + i / 40) % 1; return [GIX + (r() - .5) * 4, 4 + k * 30, -4 + (r() - .5) * 3 + k * 4, 1.2]; });
  cm([GIX + 10, 4, 34, GIX, 6, -2, 46], [GIX + 8, 4, 30, GIX, 6, -2, 44], L.k); sh(V(GIX + 1.5, 0, 13), 20); }, [[0, 'whoosh_soft', .3], [.1, 'wind_mountain', .35], [.5, 'cave_echo', .35]]);
// 25 «bien saladita!»: me asomo a la cueva, de espaldas; las notas salen de la oscuridad
shot(wt('bien', 1, 53.5), 'R', null, L => { gipf(L, { rain: .4 }); put(ich, GIX + 1, 0, 6, PI); actuar(ich, L.lt, [[0, 'sneak']], { T: L.T }); cara(ich, L.T, { expr: 'scared' });
  notes(V(GIX, 5, -3), L.T, 6, 1); cm([GIX + 6, 6, 20, GIX, 4.5, -3, 46], [GIX + 5, 5.6, 17, GIX, 4.5, -3, 44], L.k); sh(V(GIX + 1, 0, 6), 15); }, [[0, 'spin_whoosh', .3], [.3, 'heartbeat', .4]]);
// 26 «Papa Fritas,» (canción): golpe de zoom: dentro, una Papa Frita gigante y flaquísima baila sin parar; el dinero sube por el agujero
shot(wt('Papa', 1, 55), 'C', 'punch', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } }); put(ich, HOX + 7, 0, 5, PI - .5); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  chorro(L.T); cm([HOX - 2, 3, 24, HOX, 7, -6, 50], [HOX - 1.5, 3.4, 20, HOX, 7.5, -6, 50], L.k, easeOut); sh(V(HOX, 0, -6), 25); }, [[0, 'impact', .45], [.05, 'braam', .3], [.2, 'paper_flutter', .4]]);
// 27 «Papa Papa Fritas,»: su cara de cerca: ojeras, sonrisa forzada, bota sin ganas
shot(wt('Papa', 1, 56.2), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'frown' } }); chorro(L.T, 30);
  const h = PF.face.getWorldPosition(V(0, 0, 0)); cm([h.x + 3, h.y - 1, h.z + 9, h.x, h.y - .5, h.z, 44], [h.x + 2, h.y - .6, h.z + 7.5, h.x, h.y - .5, h.z, 44], L.k); }, [[0, 'slide', .3], [.2, 'sigh', .35]]);
// 28 «una,»: desde el suelo hacia arriba: el chorro de billetes sale por el agujero del techo al cielo
shot(wt('una', 1, 57.5), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } }); chorro(L.T, 50, 1.1);
  cm([HOX + 5, 1.5, 4, HOX, 16, -6, 56], [HOX + 4, 1.5, 3, HOX, 16, -6, 58], L.k); }, [[0, 'iris', .3], [.1, 'whoosh_up', .4]]);
// 29 «dos!»: mi cara: boca abierta, ojos como platos
shot(wt('dos', 1, 58), 'Z', 'punch', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true }); put(ich, HOX + 3, 0, 9, PI); actuar(ich, L.lt, [[0, 'hands_face']], { T: L.T }); cara(ich, L.T, { expr: 'shock' }); chorro(L.T, 30);
  const h = hp(ich); cm([h.x - 1.5, h.y, h.z - 6, h.x, h.y - .2, h.z, 44], [h.x - 1, h.y, h.z - 4.5, h.x, h.y - .2, h.z, 44], L.k, easeOut); }, [[0, 'impact', .4], [.05, 'gasp', .4]]);
// 30 «Kein Ketchup.»: la estantería de kétchup vacía, telarañas
shot(wt('Kein', 1, 58.6), 'W', null, L => { cueva(L); const s = HO.shelf.position; cm([HOX + s.x + 8, 7, s.z + 14, HOX + s.x, 5, s.z, 44], [HOX + s.x + 7, 6.6, s.z + 12.5, HOX + s.x, 5, s.z, 44], L.k);
  badge('red', 'KEIN KETCHUP', W * .5, H * .2, clamp(L.lt / .2)); }, [[0, 'swipe', .3], [.15, 'wood_creak', .4]]);
// 31 «Kein Bett.»: la marca en el suelo donde había una cama; solo tierra fría
shot(wt('Kein', 1, 59.3), 'F', null, L => { cueva(L); const b = HO.bedMark.position; cm([HOX + b.x - 2, 13, b.z + 8, HOX + b.x, 0, b.z, 46], [HOX + b.x - 1.5, 12, b.z + 6.5, HOX + b.x, 0, b.z, 46], L.k);
  badge('red', 'KEIN BETT', W * .5, H * .2, clamp(L.lt / .2)); }, [[0, 'flash', .3], [.15, 'wind_cave', .4]]);
// 32 «Nur eine riesige,»: de abajo arriba, toda su altura: es enorme
shot(wt('Nur', 1, 59.9), 'R', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .7, face: { eyes: 'half', mouth: 'flat' } }); put(ich, HOX + 10, 0, 6, PI - .7); actuar(ich, L.lt, [[0, { headX: -.5 }]], { T: L.T }); cara(ich, L.T, { expr: 'gasp' }); chorro(L.T, 30);
  cm([HOX + 9, 1.5, 12, HOX, 2, -6, 50], [HOX + 8, 1.5, 11, HOX, 12, -6, 50], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'spin_whoosh', .3], [.2, 'deep_boom', .3]]);
// 33 «dünne Papa Frita.»: de perfil: es delgadísima, se le marcan los bultos
shot(wt('dünne', 1, 60.5), 'B', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .7, face: { eyes: 'sad', mouth: 'frown' } }); chorro(L.T, 30);
  cm([HOX + 18, 7, -4, HOX, 7, -6, 44], [HOX + 15, 7, -2, HOX, 7, -6, 44], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'whoosh_soft', .3], [.2, 'stomach_growl', .4]]);
// 34 «Jeden Euro, den wir haben,»: con cada paso se le desprende un billete del cuerpo y sube
shot(wt('Jeden', 1, 61.8), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } });
  billsAlong(16, L.T, (i, T) => { const r = RNG(i * 7 + 3), k = (T * .9 + i / 16) % 1, a = r() * 6.283; return [HOX + Math.cos(a) * (2.6 + k), 3 + r() * 8 + k * 10, -6 + Math.sin(a) * (2.2 + k), 1]; });
  badge('red', '-1 €', W * .5, H * .26, clamp((L.lt % .5) / .15), 1, .9); orbit(V(HOX, 7, -6), 17, .4 + L.k * .3, .05, 46); }, [[0, 'slide', .3], [.1, 'paper_tear', .4], [.6, 'paper_tear', .35]]);
// 35 «hat sie bezahlt.»: desde la cima: el chorro sale de la cueva y llueve sobre todo el pueblo
shot(wt('hat', 1, 63), 'Z', null, L => { stadt(L, { rain: false }); billsAlong(120, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .3 + i / 120) % 1, a = (r() - .5) * 1.6; return [Math.sin(a) * k * 150, 128 + k * 50 - k * k * 120, HZ + Math.cos(a) * k * 420, 6]; });
  cm([30, 150, HZ - 30, 0, 40, 0, 48], [20, 145, HZ - 20, 0, 30, 40, 48], L.k); }, [[0, 'whoosh_up', .35], [.2, 'paper_flutter', .4]]);
// 36 «Sie hat ihren Ketchup verkauft.»: recuerdo (sepia): entrega sus botes de kétchup y se convierten en billetes
shot(wt('Sie', 1, 63.8), 'I', null, L => { cueva(L); erinnerung(); pf(L, HOX, 0, -6, 0, 2.2, 'idle', { thin: .3, pose: { arms: [[1.4, .3, .6], [1.4, -.3, .6]] }, face: { eyes: 'sad', mouth: 'smile' } });
  const k = clamp((L.lt - .5) / .4); [KETCH, KETCH2, KETCH3].forEach((o, i) => { show(o, HOX - 2.5 + i * 2.5, 3, -1, 0, 1.3 * (1 - k)); }); coinBurst(V(HOX, 4, -1), .5, L.lt, 12);
  if (k > 0) billsAlong(12, L.T, (i, T) => [HOX + (i - 6) * .6, 4 + (L.lt - .5) * 8 + (i % 3), -1 + Math.sin(i) * 1.5, 1]); cm([HOX + 6, 7, 22, HOX, 6.5, -4, 46], [HOX + 5, 7, 20, HOX, 6.5, -4, 46], L.k); }, [[0, 'iris', .3], [.5, 'poof', .4], [.55, 'cash_reg', .4]]);
// 37 «Ihr Kissen.»: su almohada rosa: puf, billetes
shot(wt('Ihr', 1, 65.2), 'W', null, L => { cueva(L); erinnerung(); const k = clamp((L.lt - .25) / .3); show(KISS, HOX + 6, 1, 4, .3, 2.2 * (1 - k)); coinBurst(V(HOX + 6, 2, 4), .25, L.lt, 10);
  if (k > 0) billsAlong(14, L.T, (i, T) => { const r = RNG(i + 3), t = L.lt - .25; return [HOX + 6 + (r() - .5) * 4 * (1 + t * 3), 2 + t * 6 + r() * 2, 4 + (r() - .5) * 3, 1]; }); cm([HOX + 12, 6, 16, HOX + 6, 2.5, 4, 44], [HOX + 11, 5.6, 14.5, HOX + 6, 2.5, 4, 44], L.k); }, [[0, 'swipe', .3], [.25, 'poof', .45]]);
// 38 «Ihren goldenen Lieblingssalzstreuer.»: el salero dorado brilla en su mano… y se deshace en billetes; ella llora
shot(wt('Ihren', 1, 65.8), 'F', null, L => { cueva(L); erinnerung(); pf(L, HOX, 0, -6, 0, 2.2, 'idle', { thin: .4, pose: { arms: [[1.5, .2, .9], [.2, -.3, .3]] }, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T);
  const k = clamp((L.lt - 1.1) / .3); PF.root.updateMatrixWorld(true); const p = wpos(PF.arms[0].el || PF.arms[0].sh); show(STREU, p.x, p.y - 1, p.z + 1.5, L.T, 2 * (1 - k)); coinBurst(V(p.x, p.y, p.z + 1.5), 1.1, L.lt, 14);
  if (k > 0) billsAlong(14, L.T, (i, T) => { const r = RNG(i + 9), t = L.lt - 1.1; return [p.x + (r() - .5) * 5 * (1 + t * 2), p.y + t * 7 + r() * 2, p.z + 1.5 + (r() - .5) * 3, 1]; });
  cm([HOX - 4, 8, 16, HOX, 8, -5, 46], [HOX - 3, 8.5, 14, HOX, 8.5, -5, 44], L.k); }, [[0, 'flash', .3], [.1, 'shimmer', .4], [1.1, 'poof', .45]]);
// 39 «Dann sah sie mich an.»: zoom lento a su cara gigante que baja la mirada hacia mí
shot(wt('Dann', 1, 67.6), 'R', 'slow', L => { cueva(L); pf(L, HOX, 0, -6, .2, 2.4, 'idle', { thin: 1, pose: { arms: [[.3, .4, .3], [.3, -.4, .3]] }, face: { eyes: 'sad', mouth: 'flat', ly: -.4, lx: .2 } }); PF.body.rotation.x = .15;
  const h = PF.face.getWorldPosition(V(0, 0, 0)); cm([h.x + 3, h.y - 4, h.z + 12, h.x, h.y - .5, h.z, 46], [h.x + 2, h.y - 2, h.z + 8.5, h.x, h.y - .4, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3]]);
// 40 «Papa Fritas,» (canción): su cuerpo da un tirón y empieza a bailar otra vez sin querer
shot(wt('Papa', 1, 68.6), 'B', null, L => { cueva(L); const k = clamp(L.lt / .4); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .3 + k * .7, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T); chorro(L.T, 30);
  put(ich, HOX + 7, 0, 6, PI - .5); actuar(ich, L.lt, [[0, 'reach']], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); cm([HOX - 3, 4, 22, HOX + 1, 6.5, -4, 48], [HOX - 2.5, 4, 20, HOX + 1, 6.5, -4, 48], L.k); }, [[0, 'whoosh_soft', .3], [.1, 'jolt', .4]]);
// 41 «Papa Papa Fritas,»: abajo en el pueblo, un hombre se pone a bailar
shot(wt('Papa', 1, 69.8), 'S', null, L => { stadt(L, { rain: 1 }); const c = EX[21]; put(c, 4, 0, 30, -.2); tanz(c, L, 0, { sync: true }); plusEuro(c, L.lt - .3); onBody(c, 15, -.3, .1, 44, L.k, 12, -.2); sh(V(4, 0, 30), 25); }, [[0, 'slide', .3], [.3, 'pling', .4]]);
// 42 «una, dos!»: arriba, ella baila llorando; una lágrima sale volando
shot(wt('una', 1, 71), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T); chorro(L.T, 40);
  orbit(V(HOX, 10, -6), 19, -.5 + L.k * .3, .08, 46); }, [[0, 'iris', .3], [.6, 'sob', .35]]);
// 43 «Unten tanzte schon wieder jemand.»: desde la boca de la cueva, abajo el pueblo: golpe de zoom a Lukas bailando
shot(wt('Unten', 1, 72.2), 'Z', 'punch', L => { stadt(L, { rain: .8 }); put(lukas, 0, 0, 20, 0); tanz(lukas, L, 0, { sync: true }); plusEuro(lukas, L.lt - .4);
  const z = lerp(0, 1, easeOut(clamp(L.lt / .45))); cm([0, 125, HZ + 20, 0, 4, 20, 40], [0, 9, 34, 0, 4, 20, 46], z, x => x); sh(V(0, 0, 20), 25); }, [[0, 'whoosh_fast', .45], [.4, 'pling', .4]]);
// 44 «Noch ein Euro fiel ihr vom Kopf.»: de cerca: un billete se despega de su cabeza y sube; −1 €
shot(wt('Noch', 1, 73.5), 'W', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .5, face: { eyes: 'sad', mouth: 'frown' } }); const h = PF.face.getWorldPosition(V(0, 0, 0));
  const t = clamp((L.lt - .3) / 1); show(SCHEIN, h.x + .5, h.y + 4.5 + t * 6, h.z, L.T * 3, 1.1); SCHEIN.rotation.x = .4; badge('red', '-1 €', W * .5, H * .22, clamp((L.lt - .3) / .2));
  cm([h.x + 3, h.y + 1, h.z + 15, h.x, h.y + 2.5, h.z, 46], [h.x + 2.5, h.y + 2, h.z + 14, h.x, h.y + 4, h.z, 46], L.k); }, [[0, 'swipe', .3], [.3, 'paper_tear', .45]]);
// 45 «Sie war die beste Freundin der ganzen Stadt.»: recuerdo (sepia): Papa Frita redonda en la plaza, abraza a los niños, todos bailan con ella
shot(wt('Sie', 1, 75), 'F', null, L => { stadt(L, { rain: false }); erinnerung(); pf(L, 0, 0, -170, 0, 1.4, 'hug', { face: { eyes: 'happy', mouth: 'grin' } });
  [22, 23].forEach((j, q) => { const c = EX[j]; put(c, q ? 4.4 : -4.4, 0, -169, q ? -1.4 : 1.4); actuar(c, L.lt, [[0, 'hug']], { T: L.T }); cara(c, L.T, { expr: 'joy' }); });
  tanzCrowd(L, 0, -172, 8, 7, 13, 16, { sync: true }); badge('heart', '', W * .5, H * .25, clamp((L.lt - .3) / .3)); orbit(V(0, 6, -170), lerp(21, 18, L.k), .3, .22, 46); sh(V(0, 0, -170), 30); }, [[0, 'flash', .3], [.1, 'kids_laugh', .35], [.4, 'heart_pop', .35]]);
// 46 «Und wir haben sie ausgenutzt.»: zoom lento a mi cara en la cueva: lágrimas, aprieto los puños
shot(wt('Und', 1, 76.8), 'R', 'slow', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .5, face: { eyes: 'sad', mouth: 'frown' } }); chorro(L.T, 25); put(ich, HOX + 3, 0, 8, PI - .3); actuar(ich, L.lt, [[0, 'slump'], [.6, 'fists']], { T: L.T }); cara(ich, L.T, { expr: 'cry' }); tears(ich, L.T, 1);
  const h = hp(ich); cm([h.x - 4, h.y + .5, h.z - 9, h.x, h.y - .3, h.z, 46], [h.x - 2, h.y, h.z - 4.5, h.x, h.y - .2, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3], [.6, 'fist_clench', .35]]);
// ---------- c: bajo corriendo, nadie escucha, devuelvo 1 €, el río de euros sube la colina (78,1 – 102 s) ----------
// punto del sendero de la colina (k 0 abajo … 1 cima), coordenadas del mundo
const senda = k => { const p = FH.HU.path.getPointAt(clamp(k)); return V(p.x, p.y + .6, p.z + HZ); };
// la moneda de 1 € volando en arco de a → b
const muenzeFlug = (a, b, k, h, s = 1) => { const q = clamp(k); show(MUENZE, lerp(a.x, b.x, q), lerp(a.y, b.y, q) + Math.sin(q * PI) * h, lerp(a.z, b.z, q), q * 14, s); MUENZE.rotation.x = q * 9; };
// río de billetes por el sendero, hacia arriba
const fluss = (T, n = 200, sc = 2.2, sp = .25) => billsAlong(n, T, (i, T) => { const r = RNG(i * 13 + 5), k = (T * sp + i / n) % 1, p = senda(k); return [p.x + (r() - .5) * 6, p.y + .8 + r() * 2 + Math.sin(T * 4 + i) * .4, p.z + (r() - .5) * 6, sc]; });

// 1 «Ich rannte den Hügel hinunter.»: bajo corriendo por la ladera, con prisa, los billetes vuelan a mi lado
shot(wt('Ich', 1, 78), 'W', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX, z: -40, ry: 0, run: 1, T: L.T, speed: 10 }); cara(ich, L.T, { expr: 'worried' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 2), k = (T * .4 + i / 40) % 1; return [LAX + (r() - .5) * 12, 12 - k * 4 + (r() - .5) * 4, -80 + k * 120, 1.1]; });
  cm([LAX - 6, 4, p.z + 12, p.x, 3.5, p.z, 46], [LAX - 5, 4, p.z + 10, p.x, 3.5, p.z, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'swipe', .35], [.05, 'running', .5]]);
// 2 «Stopp!»: golpe de zoom: freno en la calle con los brazos abiertos y grito
shot(wt('Stopp', 1, 79), 'C', 'punch', L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'push']], { T: L.T }); cara(ich, L.T, { expr: 'shout' }); shoutRings_(ich, clamp(L.lt / .3));
  tanzCrowd(L, 0, 20, 8, 5, 12, 21, { sync: true }); onBody(ich, 12, .25, .08, 44, L.k, 9.5, .2); sh(V(0, 0, 30), 25); }, [[0, 'impact', .45], [.05, 'skid', .4]]);
// 3 «Hört alle auf zu tanzen!»: subido a la fuente, grito a la plaza llena de gente que baila
shot(wt('Hört', 1, 79.8), 'S', null, L => { stadt(L, { rain: 1.1 }); put(ich, -34, 1.6, -183.2, .3); actuar(ich, L.lt, [[0, { aRx: 2.7, aRz: .3, aLx: .6, aLe: 1.2, lean: -.05 }]], { T: L.T }); cara(ich, L.T, { expr: 'shout' }); shoutRings_(ich, .6 + Math.sin(L.T * 9) * .2);
  tanzCrowd(L, -15, -182, 12, 3, 10, 22, { sync: true }); orbit(V(-32, 5, -182), lerp(24, 20, L.k), -.4, .2, 46); sh(V(-32, 0, -182), 35); }, [[0, 'slide', .3], [.1, 'crowd_cheer', .3]]);
// 4 «Niemand hörte zu.»: la gente pasa bailando a mi lado sin mirarme; me quedo con los brazos caídos
shot(wt('Niemand', 1, 80.8), 'R', null, L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'slump']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  [1, 2, 5, 7].forEach((j, q) => { const c = EX[j]; put(c, (q % 2 ? 4 : -4), 0, 22 + q * 3 + ((L.lt * 3) % 6) * (q % 2 ? 1 : -1), q % 2 ? -1.6 : 1.6); tanz(c, L, q, { sync: true }); });
  onBody(ich, 14, .25, .1, 44, L.k, 12, .15); sh(V(0, 0, 30), 30); }, [[0, 'spin_whoosh', .3], [.3, 'sad_trombone', .3]]);
// 5 «Nicht mal der Bürgermeister.»: el alcalde en el escenario baila con dos fajos en las manos y ni me mira
shot(wt('Nicht', 1, 81.5), 'I', null, L => { stadt(L, { rain: 1.2 }); put(bm, 0, 3.1, -207, 0); tanz(bm, L, 0, { sync: true, face: { expr: 'smug' } }); plusEuro(bm, L.lt - .2); plusEuro(bm, L.lt - .8);
  onBody(bm, 15, -.2, .1, 44, L.k, 12, -.1); sh(V(0, 3, -207), 25); }, [[0, 'iris', .3], [.2, 'cash_reg', .4]]);
// 6 «Also tat ich etwas,»: zoom lento: me agacho y recojo un euro del suelo, decidido
shot(wt('Also', 1, 82.6), 'B', 'slow', L => { stadt(L, { rain: .8 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'idle'], [.2, { crouch: .5, lean: .4, aRx: 1.0, aRe: .8 }], [.8, { aRx: 1.6, aRe: 1.4, headX: .1 }]], { T: L.T }); cara(ich, L.T, { expr: L.lt < .8 ? 'neutral' : 'angry' });
  onBody(ich, 14, .3, .05, 44, L.k, 8, .1, 2.6); sh(V(0, 0, 30), 25); }, [[0, 'whoosh_soft', .3], [.3, 'paper_rustle', .35]]);
// 7 «was hier noch nie jemand getan hat.»: la gente se detiene y mira; la moneda brilla en mi mano
shot(wt('was', 1, 83.7), 'W', null, L => { stadt(L, { rain: .8 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aRx: 1.7, aRe: 1.2, aRz: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' }); inHand(MUENZE, ich, 'R', .55, .2, .8);
  crowdAt(L, 0, 30, 9, 6, 13, 23, { mode: 'shock' }); orbit(V(0, 4, 30), lerp(15, 13, L.k), .35, .12, 46); sh(V(0, 0, 30), 30); }, [[0, 'swipe', .3], [.2, 'gasp_crowd', .4], [.4, 'shimmer', .35]]);
// 8 «Ich gab einen Euro zurück.»: la moneda de 1 € de cerca, en alto; 1 €
shot(wt('Ich', 1, 85), 'F', null, L => { stadt(L, { rain: .7 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aRx: 2.9, aRe: .1, aRz: .1, headX: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'smile' }); inHand(MUENZE, ich, 'R', .7, .9, .3);
  badge('green', '1 €', W * .5, H * .2, clamp(L.lt / .2), 1, 1.2); const h = hp(ich); cm([h.x + 2, h.y + 1, h.z + 8, h.x, h.y + 1.6, h.z, 44], [h.x + 1.4, h.y + 1.2, h.z + 6.5, h.x, h.y + 1.8, h.z, 42], L.k); sh(V(0, 0, 30), 20); }, [[0, 'flash', .3], [.15, 'shimmer', .45]]);
// 9 «Ich warf ihn»: cojo impulso y lanzo la moneda hacia la colina
shot(wt('Ich', 1, 86.4), 'Z', null, L => { stadt(L, { rain: .7 }); put(ich, 3, 0, 33, PI); actuar(ich, L.lt, [[0, { aRx: -1.4, aRe: .8, lean: -.15, twist: -.4 }], [.3, { aRx: 2.6, aRe: .1, lean: .3, twist: .4, lLx: .7, lLk: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' });
  if (L.lt < .32) inHand(MUENZE, ich, 'R', .55, .2, .6); else muenzeFlug(V(0, 7, 28), V(0, 60, -120), (L.lt - .32) / 1.2, 18, .7);
  cm([5, 6, 45, 3, 4, 28, 46], [5, 6.5, 43, 2.5, 7, 8, 46], L.k); sh(V(3, 0, 33), 25); }, [[0, 'whoosh_fast', .4], [.3, 'throw_whoosh', .45]]);
// 10 «den Hügel hinauf.»: la moneda vuela sobre los tejados hasta la cima, brillando
shot(wt('den', 1, 87), 'S', null, L => { stadt(L, { rain: .6 }); const k = L.k; muenzeFlug(V(0, 40, -60), V(0, 128, HZ + 10), k, 30, 2.2); const m = MUENZE.position;
  cm([m.x + 12, m.y + 4, m.z + 26, m.x, m.y, m.z, 44], [m.x + 10, m.y + 4, m.z + 22, m.x, m.y, m.z, 44], 0); }, [[0, 'slide', .3], [.2, 'coin_spin', .45], [.9, 'pling', .4]]);
// 11 «Dann warf Oma ihre»: la abuela sale de su panadería con una montaña de dinero en brazos
shot(wt('Dann', 1, 88.2), 'R', null, L => { stadt(L, { bak: 1 }); const h = FH.H[4]; put(oma, -20, 0, h.z + 3, 1.1); actuar(oma, L.lt, [[0, { aLx: 1.5, aRx: 1.5, aLe: 1.2, aRe: 1.2, lean: -.15 }]], { T: L.T }); cara(oma, L.T, { expr: 'smile' }); inHand(HAUF[0], oma, 'R', .6, -.5, 1.4);
  cm([-6, 8, h.z + 16, -20, 4, h.z + 2, 48], [-7, 7.5, h.z + 13, -20, 4.5, h.z + 2, 46], L.k); sh(V(-20, 0, h.z + 3), 20); }, [[0, 'spin_whoosh', .3], [.2, 'grunt_old', .35]]);
// 12 «7 Bäckereien zurück.»: las 7 panaderías: de cada puerta sale un chorro de billetes hacia la colina; 7 BÄCKEREIEN
shot(wt('7', 1, 89), 'C', 'punch', L => { stadt(L, { bak: 1, rain: false }); billsAlong(140, L.T, (i, T) => { const b = i % 7, r = RNG(i * 5 + 1), k = (T * .45 + i / 140) % 1, x0 = (b % 2 ? 24 : -24), z0 = 40 - b * 30; return [lerp(x0, 0, k) + (r() - .5) * 3, 4 + k * 60 + Math.sin(k * PI) * 20, lerp(z0, -300, k), 1.8]; });
  badge('gold', '7 BÄCKEREIEN', W * .5, H * .2, clamp(L.lt / .2)); cm([0, 40, 110, 0, 10, -40, 50], [0, 36, 96, 0, 14, -60, 50], L.k, easeOut); }, [[0, 'impact', .4], [.1, 'paper_burst', .5], [.3, 'whoosh_long', .35]]);
// 13 «Der Postbote seinen Heißluftballon.»: el cartero suelta el globo, que sube hacia la colina; él dice adiós
shot(wt('Der', 1, 90.6), 'I', null, L => { stadt(L, { rain: .6 }); put(post, 8, 0, 36, PI - .4); actuar(post, L.lt, [[0, 'wave']], { T: L.T }); cara(post, L.T, { expr: 'smile' });
  show(BALL, 0 - L.lt * 4, 10 + L.lt * 9, 20 - L.lt * 10, L.T * .3, 1); cm([16, 4, 50, 2, 12, 20, 50], [14, 4, 48, 0, 18, 14, 52], L.k); sh(V(8, 0, 36), 25); }, [[0, 'iris', .3], [.1, 'burner', .45], [.4, 'wave_bye', .25]]);
// 14 «Lukas seine 3 Meter Geld.»: Lukas vacía su cuarto por la ventana con una pala; 3 METER
shot(wt('Lukas', 1, 92), 'B', null, L => { innen('ZI', L, { h: .9, fill: 30, env: 'day' }); boden(GELDW, ZIX, 2.5 - L.k * 1.5, 0, .8); put(lukas, ZIX - 2, 0, 0, .8); actuar(lukas, L.lt, [[0, { aLx: 1.2, aRx: 1.6, lean: .4, crouch: .3 }], [.35, { aLx: 2.4, aRx: 2.6, lean: -.2, twist: -.5 }], [.7, { aLx: 1.2, aRx: 1.6, lean: .4, crouch: .3 }]], { T: L.T }); cara(lukas, L.T, { expr: 'happy' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 1), k = (T * .9 + i / 40) % 1; return [ZIX - 2 + k * 14 + (r() - .5) * 2, 6 + k * 8 - k * k * 6, (r() - .5) * 4 - k * 10, 1]; });
  badge('green', '3 METER', W * .5, H * .2, clamp(L.lt / .2)); cm([ZIX - 1, 7, 11, ZIX - 2, 4, -1, 48], [ZIX - 1.5, 7, 10, ZIX - 2, 4, -1, 48], L.k); sh(V(ZIX - 2, 0, 0), 20); }, [[0, 'whoosh_soft', .3], [.2, 'shovel', .4], [.55, 'paper_burst', .35]]);
// 15 «Ein Fluss aus Euros»: vista aérea: un río de billetes sube serpenteando por el sendero de la colina
shot(wt('Ein', 1, 93.6), 'W', 'slow', L => { stadt(L, { rain: false }); fluss(L.T); cm([120, 110, HZ + 330, 0, 50, HZ + 60, 46], [90, 120, HZ + 290, 0, 70, HZ + 30, 44], L.k); }, [[0, 'swipe', .3], [.1, 'river', .4]]);
// 16 «floss den Hügel hinauf.»: a ras del sendero: los billetes pasan subiendo junto a mí, que corro con ellos
shot(wt('floss', 1, 94.3), 'F', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX + 4, z: 10, ry: PI, run: 1, speed: 8, T: L.T }); cara(ich, L.T, { expr: 'joy' });
  billsAlong(70, L.T, (i, T) => { const r = RNG(i * 3 + 9), k = (T * .6 + i / 70) % 1; return [LAX + (r() - .5) * 6, 1 + r() * 3, 30 - k * 120, 1.2]; });
  cm([LAX + 6, 4, p.z + 13, p.x, 3, p.z - 6, 46], [LAX + 5, 4.5, p.z + 12, p.x, 3, p.z - 8, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'flash', .3], [.1, 'river', .45], [.2, 'running', .35]]);
// 17 «Ah, Papa Frita,» (voz original): el dinero entra en la cueva como una ola; ella deja de bailar, sorprendida
shot(wt('Ah', 1, 95.6), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'shock', { thin: 1, face: { eyes: 'wide', mouth: 'o' } }); boden(GELDW, HOX, .2 + L.k * .8, 0, .7);
  billsAlong(80, L.T, (i, T) => { const r = RNG(i * 7 + 2), k = (T * .7 + i / 80) % 1; return [HOX + (r() - .5) * 14 * k, 1 + r() * 4 + Math.sin(k * PI) * 3, 24 - k * 26, 1]; });
  cm([HOX - 8, 4, 18, HOX, 7, -6, 50], [HOX - 6, 4.5, 15, HOX, 7.5, -6, 48], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'slide', .3], [.1, 'paper_wave', .5]]);
// 18 «bien saladita!»: engorda de golpe, vuelve a estar redonda y sonríe cantando
shot(wt('bien', 1, 96.9), 'Z', 'punch', L => { cueva(L); const k = easeOut(clamp(L.lt / .6)); pf(L, HOX, 0, -6, 0, 2.4 - k * .5, 'sing', { thin: 1 - k, face: { eyes: 'happy', mouth: 'open' } }); boden(GELDW, HOX, 1, 0, .7); coinBurst(V(HOX, 6, -4), 0, L.lt, 20);
  cm([HOX + 4, 5, 14, HOX, 6.5, -6, 48], [HOX + 3, 5, 12, HOX, 6.5, -6, 48], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'impact', .4], [.05, 'inflate', .45], [.5, 'sparkle', .35]]);
// 19 «Papa Fritas,» (canción): baila feliz y redonda entre montones de billetes; confeti
shot(wt('Papa', 1, 98.4), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 1.9, 'dance', { sync: true }); boden(GELDW, HOX, 1, 0, .7); show(HAUF[0], HOX - 9, 0, -2, 0, 1.6); show(HAUF[1], HOX + 9, 0, -3, 1, 1.4); confetti(V(HOX, 14, -4), 0, L.lt, 60);
  orbit(V(HOX, 5.5, -6), lerp(18, 15, L.k), .3 - L.k * .5, .1, 46); }, [[0, 'iris', .3], [.1, 'party_horn', .4]]);
// 20 «Papa Papa Fritas,»: el pueblo baila en la calle mirando a la colina y aplaude
shot(wt('Papa', 1, 99.6), 'R', null, L => { stadt(L, { rain: 1.1 }); tanzCrowd(L, 0, 30, 16, 3, 15, 25, { sync: true }); put(oma, -3, 0, 36, .2); tanz(oma, L, 0, { sync: true }); put(post, 3, 0, 36, -.2); tanz(post, L, 0, { sync: true });
  cm([0, 6, 54, 0, 5, 30, 46], [0, 7, 50, 0, 5, 30, 46], L.k); sh(V(0, 0, 32), 35); }, [[0, 'spin_whoosh', .3], [.2, 'crowd_cheer', .4]]);
// 21 «una,»: yo y Papa Frita bailamos juntos en la cueva, mismo paso
shot(wt('una', 1, 100.8), 'B', null, L => { cueva(L); pf(L, HOX - 2, 0, -6, .2, 1.9, 'dance', { sync: true }); put(ich, HOX + 5, 0, 0, -.3); tanz(ich, L, 0, { sync: true }); boden(GELDW, HOX, 1, 0, .7); ich.root.position.y += 1;
  cm([HOX + 4, 5, 18, HOX + 1, 5, -3, 46], [HOX + 3, 5, 16, HOX + 1, 5, -3, 46], L.k); sh(V(HOX, 0, -3), 25); }, [[0, 'whoosh_soft', .3], [.1, 'pling', .3]]);
// 22 «dos!»: golpe de zoom: salta con los brazos arriba, estallan monedas
shot(wt('dos', 1, 101.4), 'C', 'punch', L => { cueva(L); const j = Math.sin(clamp(L.lt / .4) * PI); pf(L, HOX, j * 3, -6, 0, 1.9, 'cheer', {}); boden(GELDW, HOX, 1, 0, .7); coinBurst(V(HOX, 2, -8), 0, L.lt, 16);
  cm([HOX + 2, 4, 14, HOX, 6, -6, 48], [HOX + 1.5, 4, 11, HOX, 6.5, -6, 46], L.k, easeOut); }, [[0, 'impact', .45], [.05, 'coins', .45]]);
// ---------- d: kétchup y almohada de dinero, la nueva regla, el baile propio, la patata más rica del mundo (102 – 123,2 s) ----------
// estantería llena de kétchup otra vez
function regalVoll() { const s = HO.shelf; s.updateMatrixWorld(true); [KETCH, KETCH2, KETCH3].forEach((o, i) => { const p = V(-2.2 + i * 2.2, 5.2, 0).applyMatrix4(s.matrixWorld); show(o, p.x, p.y, p.z, s.rotation.y, 1.1); }); }

// 1 «In dieser Nacht hatte sie wieder Ketchup.»: de noche, en la cueva; estantería llena y ella, redonda, bebe kétchup feliz
shot(wt('In', 1, 101.9), 'F', null, L => { cueva(L, { night: 1 }); regalVoll(); pf(L, HOX - 3, 0, -1, .4, 1.6, 'idle', { pose: { arms: [[.3, .4, .3], [2.2, -.3, 1.6]] }, face: { eyes: 'happy', mouth: 'grin' } });
  const h = PF.face.getWorldPosition(V(0, 0, 0)); show(STREU, HOX + 2.5, 0, 1, 0, 1.2);
  cm([HOX + 6, 5, 14, HOX - 5, 5, -3, 46], [HOX + 5, 5, 12.5, HOX - 5, 5, -3, 46], L.k); sh(V(HOX - 3, 0, -1), 20); }, [[0, 'flash', .3], [.1, 'crickets', .3], [.4, 'gulp', .4]]);
// 2 «Und ein neues Kissen.»: se tumba sobre una almohada nueva
shot(wt('Und', 1, 103.4), 'S', null, L => { cueva(L, { night: 1 }); pf(L, HOX, 0, -2, .2, 1.6, 'hug', { face: { eyes: 'happy', mouth: 'grin' } }); const h = PF.face.getWorldPosition(V(0, 0, 0)); show(KISSG, h.x, h.y - 2.6, h.z + 2.4, .2, 1.3);
  cm([HOX + 5, 6, 14, HOX, 5, -2, 46], [HOX + 4, 6, 12.5, HOX, 5, -2, 46], L.k); sh(V(HOX, 0, -2), 20); }, [[0, 'slide', .3], [.2, 'pillow_fluff', .45]]);
// 3 «Aus Geld.»: golpe de zoom: la almohada está hecha de billetes; ella ronca feliz
shot(wt('Aus', 1, 104), 'Z', 'punch', L => { cueva(L, { night: 1 }); pf(L, HOX, 0, -2, .2, 1.6, 'hug', { face: { eyes: 'closed', mouth: 'smile' } }); const h = PF.face.getWorldPosition(V(0, 0, 0)); show(KISSG, h.x, h.y - 2.6, h.z + 2.4, .2, 1.3);
  zzzAt(h.clone().add(V(1, 2, 0)), L.T); cm([h.x + 2, h.y + 1, h.z + 12, h.x, h.y - 1, h.z, 44], [h.x + 1.5, h.y + .5, h.z + 10, h.x, h.y - 1, h.z, 42], L.k, easeOut); }, [[0, 'impact', .35], [.1, 'snore', .4]]);
// 4 «Jetzt haben wir eine neue Regel.»: de día, el alcalde en el escenario anuncia la regla nueva; NEUE REGEL
shot(wt('Jetzt', 1, 104.8), 'W', null, L => { stadt(L, { rain: .9 }); put(bm, 0, 3.1, -207, 0); actuar(bm, L.lt, [[0, 'point']], { T: L.T }); cara(bm, L.T, { expr: 'talk' });
  crowdAt(L, 0, -190, 12, 3, 12, 31, { mode: 'clap' }); badge('gold', 'NEUE REGEL', W * .5, H * .2, clamp((L.lt - .4) / .2)); cm([4, 8, -176, 0, 6, -205, 46], [3, 7.5, -180, 0, 6, -205, 46], L.k); sh(V(0, 0, -200), 35); }, [[0, 'swipe', .3], [.2, 'mic_feedback', .3], [.5, 'crowd_murmur', .3]]);
// 5 «Jedes Mal, wenn du»: una niña baila el baile de Papa Frita en la calle
shot(wt('Jedes', 1, 106.3), 'I', null, L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, .3); tanz(c, L, 0, { sync: true }); onBody(c, 15, .35, .1, 44, L.k, 12.5, .2); sh(V(-4, 0, 30), 25); }, [[0, 'iris', .3], [.2, 'music_pop', .3]]);
// 6 «den Papa-Frita tanzt,»: golpe de zoom a su cara feliz, el billete le cae en la mano
shot(wt('den', 1, 107), 'C', 'punch', L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, .3); tanz(c, L, 0, { sync: true, k: .6 }); scheinZu(c, L, .1, .5); onBody(c, 10, .3, .06, 44, L.k, 8, .2); sh(V(-4, 0, 30), 20); }, [[0, 'whoosh_fast', .4], [.5, 'pling', .4]]);
// 7 «gibst du ihr 1 Euro.»: lanza la moneda de 1 € hacia la colina; 1 €
shot(wt('gibst', 1, 108.3), 'R', null, L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, PI + .2); actuar(c, L.lt, [[0, { aRx: -1.2, aRe: .8, twist: -.3 }], [.25, { aRx: 2.7, aRe: .1, twist: .3, lean: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'happy' });
  if (L.lt > .27) muenzeFlug(V(-4, 7, 28), V(0, 70, -140), (L.lt - .27) / 1, 14, .7); else inHand(MUENZE, c, 'R', .5, .2, .6);
  badge('green', '1 €', W * .5, H * .2, clamp(L.lt / .2)); cm([-3, 4.5, 42, -4, 6, 24, 46], [-3.5, 5.5, 40, -3, 9, 4, 46], L.k); sh(V(-4, 0, 30), 25); }, [[0, 'spin_whoosh', .3], [.25, 'throw_whoosh', .45]]);
// 8 «Oma ist pleite.»: la abuela vuelve los bolsillos del revés delante de su única panadería; le sale una polilla
shot(wt('Oma', 1, 109.5), 'B', null, L => { stadt(L, { rain: .5 }); const h = FH.H[4]; put(oma, -20, 0, h.z + 3, 1.1); actuar(oma, L.lt, [[0, 'shrug']], { T: L.T }); cara(oma, L.T, { expr: 'worried' }); dust(V(-19.5, 2.4, h.z + 4), .3, L.lt, 6, .6);
  badge('red', '0 €', W * .5, H * .2, clamp((L.lt - .2) / .2)); cm([-8, 7, h.z + 15, -20, 4, h.z + 2, 46], [-9, 6.5, h.z + 13, -20, 4.2, h.z + 2, 44], L.k); sh(V(-20, 0, h.z + 3), 20); }, [[0, 'whoosh_soft', .3], [.3, 'sad_trombone', .35]]);
// 9 «Der Postbote läuft wieder zu Fuß.»: el cartero camina con la saca, sudando
shot(wt('Der', 1, 110.5), 'S', null, L => { stadt(L, { rain: .6 }); const p = caminar(post, L.lt, { x: 6, z: 20, ry: 0, speed: 3, T: L.T, tired: 1 }); cara(post, L.T, { expr: 'bored' }); sweat(post, L.T);
  cm([p.x + 7, 4, p.z + 12, p.x, 3.5, p.z, 46], [p.x + 6, 4, p.z + 11, p.x, 3.5, p.z, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'slide', .3], [.1, 'footsteps', .45], [.6, 'sigh', .3]]);
// 10 «Und Papa Frita?»: atardecer: la cámara sube hacia la cima de la colina; ?
shot(wt('Und', 1, 111.9), 'Z', 'slow', L => { stadt(L, { dusk: 1, rain: .6 }); BAD_.push({ kind: 'q', text: '?', x: W * .5, y: H * .3, s: spring(clamp(L.lt / .3) * 1.6), a: 1, on: true });
  cm([0, 8, 60, 0, 30, -300, 40], [0, 20, 30, 0, 115, -460, 28], L.k); }, [[0, 'whoosh_up', .3]]);
// 11 «Sie tanzt jetzt ihren eigenen Tanz.»: en la cima, redonda y feliz, baila su propio baile (giros y saltitos) bajo la lluvia de euros
shot(wt('Sie', 1, 113), 'F', null, L => { gipf(L, { dusk: 1, rain: 1 }); pf(L, GIX, 0, 14, L.T * 2.2, 1.6, 'dance', { bpm: 8.5, face: { eyes: 'happy', mouth: 'grin' } }); PF.root.position.y += Math.abs(Math.sin(L.T * 4.25)) * .8;
  cm([GIX + 8, 5, 32, GIX, 5, 14, 46], [GIX + 6, 5, 29, GIX, 5, 14, 46], L.k); sh(V(GIX, 0, 14), 20); }, [[0, 'flash', .3], [.1, 'party_horn', .35], [.4, 'pling', .3]]);
// 12 «Ah, Papa Frita,» (voz original): canta en la cima con los brazos abiertos; abajo, el pueblo
shot(wt('Ah', 1, 114.6), 'I', null, L => { gipf(L, { dusk: 1, rain: .9 }); pf(L, GIX, 0, 14, 0, 1.6, 'sing', { pose: { arms: [[2.4, .9, .2], [2.4, -.9, .2]] }, face: { eyes: 'happy', mouth: 'open' } }); notes(PF.face.getWorldPosition(V(0, 0, 0)).add(V(0, 2, 0)), L.T, 6, 1);
  cm([GIX - 10, 3, 34, GIX, 6, 14, 48], [GIX - 8, 3, 31, GIX, 6.5, 14, 48], L.k); sh(V(GIX, 0, 14), 20); }, [[0, 'iris', .3], [.2, 'sparkle', .35]]);
// 13 «bien saladita!»: su cara de cerca, guiña un ojo
shot(wt('bien', 1, 115.9), 'R', null, L => { gipf(L, { dusk: 1, rain: .8 }); pf(L, GIX, 0, 14, 0, 1.6, 'sing', { face: { eyes: L.lt > .6 ? 'happy' : 'open', mouth: 'open' } }); const h = PF.face.getWorldPosition(V(0, 0, 0));
  cm([h.x + 2, h.y, h.z + 9, h.x, h.y, h.z, 44], [h.x + 1.5, h.y, h.z + 7.5, h.x, h.y, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3], [.6, 'ding', .35]]);
// 14 «Papa Fritas,» (canción): en el escenario de la plaza, ella baila y todo el pueblo con ella
shot(wt('Papa', 1, 117.3), 'W', null, L => { stadt(L, { dusk: 1, rain: 1.2 }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); tanzCrowd(L, 0, -186, 16, 3, 14, 33, { sync: true });
  cm([0, 10, -160, 0, 6, -200, 46], [0, 9, -166, 0, 6, -202, 46], L.k); sh(V(0, 0, -195), 40); }, [[0, 'swipe', .3], [.1, 'crowd_cheer', .4]]);
// 15 «Papa Papa Fritas,»: la abuela, el cartero y Lukas bailan en primera fila
shot(wt('Papa', 1, 118.5), 'S', null, L => { stadt(L, { dusk: 1, rain: 1.2 }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); put(oma, -5, 0, -192, .1); put(post, 0, 0, -191, 0); put(lukas, 5, 0, -192, -.1); [oma, post, lukas].forEach((c, i) => tanz(c, L, i, { sync: true }));
  cm([2, 5, -176, 0, 5, -196, 46], [1, 5, -179, 0, 5, -196, 46], L.k); sh(V(0, 0, -192), 30); }, [[0, 'slide', .3], [.2, 'cash_reg', .3]]);
// 16 «una,»: desde arriba, la plaza entera bailando el mismo paso
shot(wt('una', 1, 119.8), 'B', null, L => { stadt(L, { dusk: 1, rain: false }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); tanzCrowd(L, 0, -186, 22, 3, 16, 34, { sync: true });
  billsAlong(60, L.T, (i, T) => { const r = RNG(i * 3 + 4), k = (T * .4 + i / 60) % 1; return [(r() - .5) * 40, 30 - k * 30, -195 + (r() - .5) * 40, 1.6]; });
  cm([0, 46, -180, 0, 0, -195, 50], [0, 42, -182, 0, 0, -195, 50], L.k); }, [[0, 'whoosh_soft', .3], [.1, 'crowd_cheer', .35]]);
// 17 «dos!»: golpe de zoom: ella con los brazos arriba; confeti y monedas
shot(wt('dos', 1, 120.4), 'C', 'punch', L => { stadt(L, { dusk: 1, rain: 1.3 }); pf(L, 0, 3.1, -207, 0, 1.6, 'cheer', {}); confetti(V(0, 16, -204), 0, L.lt, 70); coinBurst(V(0, 3, -210), 0, L.lt, 16);
  cm([0, 7, -186, 0, 8, -207, 46], [0, 7.5, -192, 0, 8, -207, 46], L.k, easeOut); }, [[0, 'impact', .45], [.05, 'party_horn', .4]]);
// 18 «Sie ist die reichste»: sentada en lo alto de una montaña de billetes, con su salero dorado y su kétchup
shot(wt('Sie', 1, 120.9), 'F', null, L => { gipf(L, { dusk: 1, rain: 1.2 }); [[0, 0, 6.5], [-6, 3, 4.5], [6, 2, 4.5], [0, -5, 4]].forEach(([x, z, s], i) => show(HAUF[i], GIX + x, 0, 14 + z, i, s)); pf(L, GIX, 10.5, 14, 0, 1.6, 'idle', { pose: { arms: [[1.8, .4, .8], [1.2, -.4, .6]], legs: [[1.4, 1.4], [1.4, 1.4]] }, face: { eyes: 'happy', mouth: 'grin' } });
  show(STREU, GIX + 2.6, 10, 16, L.T, 1.2); show(KETCH, GIX - 2.6, 9.6, 16, 0, 1); cm([GIX + 5, 20, 34, GIX, 12, 14, 46], [GIX + 4, 19, 30, GIX, 12.5, 14, 44], L.k); }, [[0, 'flash', .3], [.1, 'coins', .4], [.4, 'shimmer', .35]]);
// 19 «Kartoffel der Welt.»: la cámara se aleja y sube: la colina, el pueblo, y los euros siguen lloviendo
shot(wt('Kartoffel', 1, 121.5), 'Z', null, L => { gipf(L, { dusk: 1, rain: 1.4 }); [[0, 0, 6.5], [-6, 3, 4.5], [6, 2, 4.5], [0, -5, 4]].forEach(([x, z, s], i) => show(HAUF[i], GIX + x, 0, 14 + z, i, s)); pf(L, GIX, 9.5, 14, 0, 1.6, 'cheer', {});
  cm([GIX + 4, 14, 30, GIX, 12, 14, 46], [GIX + 10, 40, 80, GIX, 10, 10, 50], L.k, easeOut); }, [[0, 'whoosh_up', .35], [.2, 'crowd_cheer', .35], [.9, 'cash_reg', .35]]);
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la calle de día: todo el pueblo baila bajo la lluvia de euros; yo en el centro con los brazos arriba (círculo rojo). «JEDER TANZ = 1 €»
// 2: atardecer: yo de espaldas señalo la colina; de la cima sale un chorro de billetes al cielo. «WOHER KOMMT DAS GELD?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function coverShot(fn, camF) { const i = S.length; S.push({ t0: 0, t1: 1, tr: null, zoom: null, fn, sfx: [] }); COVER = { cam: camF }; renderShot(i, 30.3, null, 0); COVER = null; S.pop();
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; DOF = 0;
  if (v === 0) {
    coverShot(L => { stadt(L, { rain: 1.5 }); put(ich, 0, 0, 30, 0); actuar(ich, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLx: .3, lLk: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'joy' });
      [[EX[0], -5, 27, .5], [EX[2], 5, 27, -.5], [oma, -7.5, 22, .4], [post, 7.5, 22, -.4]].forEach(([c, x, z, r], i) => { put(c, x, 0, z, r); tanz(c, L, i, { sync: true }); });
      tanzCrowd(L, 0, 8, 10, 4, 14, 41, { sync: true }); coinBurst(V(0, 1, 26), 0, .35, 18); },
      () => cam([0, 6.4, 47], [0, 5.2, 27], 50));
    const [mx, my] = proj(hp(ich)); ringMark(mx, my + 60, 130, 175);
    strokeTxt('JEDER TANZ', W / 2, H * .2, 140, 'Lucky', ['#ffffff', '#ffe07a'], '#10142a', 28); strokeTxt('= 1 €', W / 2, H * .2 + 150, 170, 'Lucky', ['#9aff9a', '#1ab84a'], '#04300e', 30);
    strokeTxt('…ABER WER BEZAHLT?', W / 2, H * .85, 84, 'Lilita', '#ffffff', '#10142a', 18); }
  else {
    coverShot(L => { stadt(L, { dusk: 1, rain: 1 }); put(ich, 2, 0, 40, PI - .35); actuar(ich, 0, [[0, { aRx: 2.7, aRz: .3, aRe: .05, headX: -.4 }]], { T: L.T });
      const a = EX[3], b = EX[5]; put(a, -5, 0, 34, PI + .3); put(b, 7, 0, 33, PI - .3); actuar(a, 0, [[0, 'shock']], { T: L.T }); actuar(b, 0, [[0, 'point']], { T: L.T });
      billsAlong(140, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .35 + i / 140) % 1, an = r() * 6.283; return [Math.cos(an) * k * 70 + (r() - .5) * 4, 128 + k * 80 - k * k * 30, HZ + 6 + Math.sin(an) * k * 40 + k * 140, 8]; }); },
      () => cam([-1, 5, 60], [0, 66, -300], 48));
    strokeTxt('WOHER KOMMT', W / 2, H * .55, 130, 'Lucky', ['#ffffff', '#ffe07a'], '#10142a', 26); strokeTxt('DAS GELD?', W / 2, H * .55 + 140, 160, 'Lucky', ['#fff6a0', '#ffb020'], '#2a1400', 30);
    const [mx, my] = proj(V(0, 150, HZ + 30)); ringMark(mx, Math.max(my, 470), 150, 220); }
};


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
  hideAll(); SHAKE = 0; BAD_.length = 0; RAIN.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = SATO ?? +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(.58, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix(); if (!BILLSUSED) applyRain(T);
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .4);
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
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { ich, PF, FH, LA, GI, HO, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
