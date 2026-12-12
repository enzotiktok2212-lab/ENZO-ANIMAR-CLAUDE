// GOLDBERG — «In dieser Stadt steht ein gigantischer Berg, der nur aus Papa Fritas gemacht ist.» Dentro hay UNA Papa Frita dorada de mil millones.
// Subo con un saco de sal; nadie me hace caso; en la cima la dorada me susurra «Papa Frita…» y canta… y detrás hay otra dorada.
// Motor de LINIE/EXGLAS (HDRI, nubes, PBR). Mundo en gwelt.js, reparto en gbvolk.js, Papa Fritas en lhasen.js. Planos en src/p/*.js; armar.py → src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { setLights, LITWIN } from './xwelt.js';
import { frittenhausen, ladera, gipfel, potHeap, salzSack, ketchup, geldSack, tasse, bus, fensterKasten, glowT, raysT, schild, BZ, BR, BH } from './gwelt.js';
import { kartoffel } from './lhasen.js';
import { makeIch } from './lvolk.js';
import { makeAlter, makeJale, makePoekel, rucksack, schaufel } from './gbvolk.js';
import { glowM } from './nsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 89.6, U = W / 720;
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
const FH = frittenhausen(scene, XM); const LAX = 4000, GIX = 7000; const LA = ladera(scene, LAX), GI = gipfel(scene, GIX);
const FK = fensterKasten(scene);
const SETS = { FH: FH.g, LA: LA.g, GI: GI.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeIch(scene), alt = makeAlter(scene), jale = makeJale(scene), poekel = makePoekel(scene);
kitFace(ich, 'hero'); kitFace(alt, 'mustache'); kitFace(jale, 'girl'); kitFace(poekel, 'mustache');
const RUCK = rucksack(ich);
const EX = Array.from({ length: 22 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [ich, alt, jale, poekel]; const POOL = [...MAIN, ...EX];
const JSCH = schaufel(jale.aR.hand); JSCH.position.set(0, -.6, .3); JSCH.rotation.set(.3, 0, 0); JSCH.visible = false;
const SCH = EX.slice(0, 8).map(c => { const s = schaufel(c.aR.hand); s.position.set(0, -.6, .3); s.rotation.set(.3, 0, 0); s.visible = false; return s; });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- Papa Fritas ----------
const PF = kartoffel(scene, { seed: 3, salt: 1, scale: 1 });
const KCOL = ['#e8b464', '#d8a058', '#f0c47a', '#c89050', '#e8c070'], KHAT = [null, 'beret', 'straw', 'bandana', null, null], SNK = [[0x7a5ad8, 0xffffff], [0xd82a2a, 0xffffff], [0x2a8ad8, 0xffffff], [0x3ab85a, 0xffffff], [0xf6d02a, 0x1a1a1a]];
const KARTS = Array.from({ length: 30 }, (_, i) => kartoffel(scene, { col: KCOL[i % 5], seed: 40 + i, hat: KHAT[i % 6], sneak: SNK[i % 5], cloth: i % 3 ? undefined : false }));
// la dorada (y la segunda dorada del final): oro pulido que brilla
function vergolden(k) { const gm = new THREE.MeshStandardMaterial({ color: 0xf4b41a, metalness: .6, roughness: .24, emissive: 0x9a5c00, emissiveIntensity: .7 }), gl = new THREE.MeshStandardMaterial({ color: 0xfff0b0, metalness: .5, roughness: .2, emissive: 0xd8a020, emissiveIntensity: .6 });
  const inFace = o => { for (let p = o.parent; p; p = p.parent) if (p === k.face) return true; return false; }, inMouth = o => { for (let p = o; p; p = p.parent) if (p === k.mouth) return true; return false; };
  k.root.traverse(o => { if (!o.isMesh) return; const c = o.material.color; if (!c) return; const hsl = {}; c.getHSL(hsl); if (inMouth(o) || (hsl.l < .2 && hsl.s < .9) || (inFace(o) && !o.material.map)) return; if (o.material.map || (hsl.h > .05 && hsl.h < .16 && hsl.s > .3) || (hsl.l > .85)) o.material = hsl.l > .85 ? gl : gm; });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: 0xffd860, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 })); halo.scale.setScalar(14); halo.position.y = 3.4; k.root.add(halo); k.halo = halo; return k; }
const GOLD = vergolden(kartoffel(scene, { col: '#f6c832', seed: 99, cloth: false, sneak: [0xffd23f, 0xfff4c0], sprouts: [[-.3, .3], [0, 0], [.32, -.3]] }));
const GOLD2 = vergolden(kartoffel(scene, { col: '#f6c832', seed: 98, cloth: false, sneak: [0xffd23f, 0xfff4c0] }));
const CRE = [PF, ...KARTS, GOLD, GOLD2];
CRE.forEach(c => { c.base = c.spec.scale; c.root.visible = false; outline(c.root, OC * .8); });
const csc = (c, s) => { c.root.scale.setScalar(s); c.spec.scale = s; return c; };
const putC = (c, x, y, z, ry = 0, s = c.base) => { c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); csc(c, s); return c; };
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
PROPS.push(FK);
const SACK = P_(salzSack(scene)), KETCH = P_(ketchup(scene)), GELD = P_(geldSack(scene)), BUS = P_(bus(scene));
const TASSEN = Array.from({ length: 6 }, () => P_(tasse(scene)));
const HANDSALZ = P_(new THREE.Group()); { const m = mat(0xffffff, { roughness: .2, emissive: 0xffffff, emissiveIntensity: .3 }); const r = RNG(4); for (let i = 0; i < 60; i++) box(.09, .09, .09, m, 0, HANDSALZ, (r() - .5) * .8, r() * .35, (r() - .5) * .8); sphere(.4, mat(0xf4f4f4, { roughness: .9 }), HANDSALZ, 0, 0, 0, 10, 6).scale.y = .4; }
// billetes que llueven (InstancedMesh, siempre en la escena; se colocan con moneyRain)
const BILLT = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#7ad07a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a7a3a'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#2a7a3a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', w / 2, h / 2 + 2); c.beginPath(); c.arc(22, h / 2, 10, 0, 7); c.arc(w - 22, h / 2, 10, 0, 7); c.fill(); });
const BILLS = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: BILLT, side: THREE.DoubleSide, roughness: .7 }), 140); BILLS.frustumCulled = false; scene.add(BILLS);
function moneyRain(c, T, n = 140, sx = 20, sz = 12, h = 22) { const o = new THREE.Object3D(); for (let i = 0; i < 140; i++) { if (i >= n) { o.position.set(0, -999, 0); o.scale.setScalar(.001); } else { const r = RNG(i * 13 + 7); const y = h - ((T * (2.5 + r() * 2) + r() * h) % h); o.position.set(c.x + (r() - .5) * sx + Math.sin(T * 2 + i) * .8, c.y + y, c.z + (r() - .5) * sz); o.rotation.set(T * 3 + i, T * 2 + i * .7, Math.sin(T * 4 + i) * .8); o.scale.setScalar(1); } o.updateMatrix(); BILLS.setMatrixAt(i, o.matrix); } BILLS.instanceMatrix.needsUpdate = true; }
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
// sal que cae (cristalitos)
const SALT = Array.from({ length: 50 }, () => P_(box(.12, .12, .12, mat(0xffffff, { roughness: .1, emissive: 0xffffff, emissiveIntensity: .5 }), 0, scene, 0, 0, 0)));
function saltFall(c, T, n = 50, sx = 3, sz = 3, h = 6) { SALT.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 7 + 3); m.visible = true; const y = h - ((T * (3 + r() * 2) + r() * h) % h); m.position.set(c.x + (r() - .5) * sx, c.y + y, c.z + (r() - .5) * sz); m.rotation.set(T * 5 + i, T * 3, 0); }); }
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
  for (const k in SETS) SETS[k].visible = false; for (const c of CRE) { c.root.visible = false; csc(c, c.base); c.root.rotation.set(0, 0, 0); } SCH.forEach(x => x.visible = false); JSCH.visible = false; RAYS.visible = false; RUCK.visible = true; moneyRain(V(0, -999, 0), 0, 0); GOLD.halo.visible = GOLD2.halo.visible = true; HUD = null; FX2D.length = 0; FACES.length = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.2; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 1; SHAKE = 0; DOF = 1; day(); }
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
// el pueblo: hora del día y el Berg (sus patatas se mueven)
function stadt(L, o = {}) { use('FH'); FH.B.HP.userData.upd(L.T, o.heap ?? 'bob'); FH.B.glow.visible = !!o.glint; if (o.glint) FH.B.glow.scale.setScalar(o.glint * (40 + Math.sin(L.T * 9) * 8));
  if (o.night) { setEnv('night', .35); night(34); renderer.toneMappingExposure = 1.0; TINT = 'rgba(14,18,72,.22)'; sun.intensity *= .5; setLights(1.6); }
  else { setLights(0); if (o.morning) { setEnv('day', .45); day(); sun.color.setRGB(1, .82, .62); setSky([.2, .42, .9], [.62, .74, 1], [1, .86, .7]); } else if (o.dusk) { setEnv('eve', .45); dusk(); } else { setEnv('day', .45); day(); } } }
// la ladera: o.day 0..3 → luz de mañana / mediodía / atardecer / noche
function hang(L, o = {}) { use('LA'); LA.HP.userData.upd(L.T, o.heap ?? 'bob'); LA.HP2.userData.upd(L.T, 'still');
  if (o.dusk) { setEnv('eve', .45); dusk(); } else if (o.night) { setEnv('night', .35); night(30); TINT = 'rgba(14,18,72,.18)'; } else { setEnv('open', .45); day(); } }
function gipf(L, o = {}) { use('GI'); GI.HP.userData.upd(L.T, o.heap ?? 'bob'); setEnv('open', .45); day(); if (o.dusk) { dusk(); } }
// la dorada (y la segunda) en la cumbre; mode idle | sing | dance; head: giro de cabeza hacia mí (0..1)
function gold(L, x = GIX, y = 0, z = 0, ry = 0, s = 1.5, o = {}) { putC(GOLD, x, y, z, ry, s); GOLD.pose(L.T, { mode: o.mode ?? 'idle', ...(o.pose || {}), face: o.face }); GOLD.halo.material.opacity = .55 + Math.sin(L.T * 6) * .15;
  if (o.head != null) GOLD.body.rotation.y += o.head; if (o.rays) { RAYS.visible = true; RAYS.position.set(x, y + 3.2 * s, z); RAYS.scale.setScalar(o.rays * (12 + Math.sin(L.T * 5) * 2) * s); RAYS.material.rotation = L.T * .6; } }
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
const KEY = /^(Stadt|Berg|Papa|Frita|Fritas|goldene|Goldene|Milliarde|Dollar|Cent|Tausende|Bus|Kakao|Café|Blumenkästen|Welt|Hunderte|Schatzsucher|Traum|31|Jahren|keiner|ich|Milliardär|Salz|Sack|gerufen|keine|reagiert|Nase|weggeschaut|Vier|Tage|nie|Gipfel|Sonne|reichste|Heinz-Ketchup|Ketchup|Minute|Zwei|Minuten|niemals|geflüstert|Moment|saladita|bien|una|dos|nichts)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ---------- a: gancho y el pueblo (0 – 22,9 s) ----------
// objeto en la mano (posición del mundo, siempre derecho)
const inHand = (obj, ch, side = 'R', s = 1, dy = -.9, fwd = .5, ry = 0) => POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const a = ch.root.rotation.y; show(obj, p.x + Math.sin(a) * fwd * (ch.spec.scale || 1), p.y + dy * (ch.spec.scale || 1), p.z + Math.cos(a) * fwd * (ch.spec.scale || 1), a + ry, s); });
const shovels = () => POST.push(() => SCH.forEach((s, i) => s.visible = EX[i].root.visible));
// Zzz en un punto 3D
function zzzAt(p3, T, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${80 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120 * sc, y - k * 220 * sc); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120 * sc, y - k * 220 * sc); } c.restore(); }); }
// burbuja de pensamiento con la Papa Frita dorada dentro
function denkBlase(p3, k, T) { if (k <= 0) return; FX2D.push(c => { const [x0, y0, z] = proj(p3); if (z >= 1) return; const s = spring(clamp(k) * 1.6); const x = clamp(x0, 260, W - 260), y = Math.max(300, y0 - 300);
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 8;
  for (const [dx, dy, r] of [[-60, 210, 22], [-30, 170, 32]]) { c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill(); c.stroke(); }
  c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; c.arc(Math.cos(a) * 150, Math.sin(a) * 95, 62, a - 1.2, a + 1.2); } c.closePath(); c.fill(); c.stroke();
  const b = 1 + Math.sin(T * 6) * .04; c.scale(b, b); const g = c.createRadialGradient(-20, -30, 10, 0, 0, 90); g.addColorStop(0, '#fff6c0'); g.addColorStop(.5, '#ffc62a'); g.addColorStop(1, '#c88a00'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 62, 76, 0, 0, 7); c.fill(); c.lineWidth = 6; c.stroke();
  c.fillStyle = '#fff'; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(s2 * 20, -12, 13, 0, 7); c.fill(); } c.fillStyle = '#2a1406'; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(s2 * 20, -10, 7, 0, 7); c.fill(); }
  c.strokeStyle = '#5a1808'; c.lineWidth = 5; c.beginPath(); c.arc(0, 14, 16, .3, PI - .3); c.stroke();
  c.fillStyle = '#fff8d0'; for (let i = 0; i < 4; i++) { const a = T * 2 + i * 1.57; c.save(); c.translate(Math.cos(a) * 95, Math.sin(a) * 70); c.rotate(PI / 4); c.fillRect(-6, -6, 12, 12); c.restore(); } c.restore(); }); }
// patatas que caminan por la calle (x fijo, z avanza)
const walkers = (L, list, o = {}) => kartsAt(L, list.map(([x, z, ry]) => [x + Math.sin(ry) * (o.v ?? 3) * L.lt, z + Math.cos(ry) * (o.v ?? 3) * L.lt, ry]), 'walk', o);

// 1 «In dieser Stadt»: golpe de zoom desde lo alto de la calle hacia el Berg de patatas; la gente y las patatas van hacia él
shot(0, 'Z', null, L => { stadt(L, { glint: .6 }); crowdAt(L, 0, 40, 16, 3, 16, 1, { mode: 'walk', ry: PI, jit: .15, full: true, speed: 3 }); walkers(L, grid(10, -12, 70, 5, -9, 5, PI, 1, 2), { s: .9 });
  cm([0, 74, 168, 0, 55, -320, 50], [0, 62, 118, 0, 58, -330, 50], L.k, easeOut); sh(V(0, 0, 20), 150); }, [[0, 'whoosh_up', .5], [.1, 'crowd_murmur', .35]]);
// 2 «steht ein gigantischer Berg,»: desde la plaza, la cámara sube por el Berg (grúa); la gente en el arco mira hacia arriba
shot(wt('steht'), 'W', null, L => { stadt(L, { glint: .8 }); crowdAt(L, 0, -186, 8, 6, 16, 3, { mode: i => i % 2 ? 'point' : 'shock', face: V(0, 120, BZ), jit: .25, full: true });
  cm([0, 5, -132, 0, 40, -330, 52], [0, 14, -150, 0, 170, -420, 52], L.k); sh(V(0, 0, -180), 60); }, [[0, 'crane_up', .45], [.4, 'crowd_ohh', .35]]);
// 3 «der nur aus Papa Fritas»: a ras del montón: miles de patatas con ojos se mueven; tres delante saludan
shot(wt('der'), 'S', null, L => { hang(L, { heap: 'dance' }); kartsAt(L, [[LAX - 3, 8, .3], [LAX + .5, 5, 0], [LAX + 4, 8, -.3]], i => i === 1 ? 'wave' : 'dance', { s: .9 });
  cm([LAX + 1, 7, 34, LAX, 3, 0, 46], [LAX, 5.5, 22, LAX, 3, 0, 46], L.k); sh(V(LAX, 0, 5), 40); }, [[0, 'squeak', .3], [.2, 'giggle', .3]]);
// 4 «gemacht ist.»: el Berg entero desde un lado: todo patatas
shot(wt('gemacht'), 'R', null, L => { stadt(L, { heap: 'dance' }); orb(L.k, V(0, 110, BZ), null, [560, .55, .1, 44], [500, .48, .08, 44]); sh(V(0, 0, BZ), 300); }, [[0, 'rumble', .3]]);
// 5 «Ah, Papa Frita,» (audio original): Papa Frita canta delante del arco del Berg
shot(wt('Ah'), 'C', 'punch', L => { stadt(L); putC(PF, 0, 0, -180, 0, 1.5); PF.pose(L.T, { mode: 'sing' }); kartsAt(L, [[-9, -188, .4], [9, -188, -.4], [-15, -194, .3], [15, -194, -.3]], 'dance', { s: .85 });
  orbit(V(0, 4.6, -180), lerp(20, 16, easeOut(L.k)), .12, .06, 44); sh(V(0, 0, -185), 40); }, [[0, 'pop', .4], [.3, 'sparkle', .3]]);
// 6 «bien saladita!»: baila y le cae sal brillante; las patatas de detrás bailan igual
shot(wt('bien'), 'F', null, L => { stadt(L); putC(PF, 0, 0, -180, 0, 1.5); PF.pose(L.T, { mode: 'dance', bpm: 7 }); saltFall(V(0, 6, -180), L.T, 50, 8, 6, 9); kartsAt(L, grid(6, -10, -190, 4, -5, 6, 0, .6, 4), 'dance', { s: .85, sync: true });
  orbit(V(0, 4.2, -182), lerp(19, 22, L.k), -.45, .02, 46); sh(V(0, 0, -185), 40); }, [[0, 'sprinkle', .5], [.5, 'steps', .3]]);
// 7 «Und irgendwo in diesem Berg»: vuelo alrededor del Berg
shot(wt('Und', 1, 6), 'W', null, L => { stadt(L); orb(L.k, V(0, 150, BZ), null, [760, -.35, .26, 44], [690, -.15, .22, 44]); sh(V(0, 0, BZ), 320); }, [[0, 'wind', .4]]);
// 8 «versteckt sich eine einzige»: zoom lento por encima del montón hacia un brillo escondido entre las patatas
shot(wt('versteckt'), 'S', 'slow', L => { gipf(L); gold(L, GIX, -2.6, 0, 0, 1.25, { rays: .35 + L.k * .4, face: { eyes: 'half' } });
  cm([GIX + 2, 9, 40, GIX, 1, 0, 46], [GIX + .5, 5, 16, GIX, 1.5, 0, 42], L.k, easeIn); sh(V(GIX, 0, 0), 40); }, [[0, 'mystery', .4], [.3, 'shimmer', .35]]);
// 9 «goldene Papa Frita.»: ¡sale la dorada! sube del montón con rayos
shot(wt('goldene'), 'F', 'punch', L => { gipf(L); const up = easeOut(clamp(L.lt / .5)); gold(L, GIX, lerp(-2.6, 0, up), 0, 0, 1.4, { rays: 1, mode: up < 1 ? 'shock' : 'cheer' }); dust(V(GIX, 0, 0), 0, L.lt, 10, 1.2);
  orbit(V(GIX, 4.4, 0), lerp(16, 18, L.k), 0, .05, 46); sh(V(GIX, 0, 0), 40); }, [[0, 'magic_hit', .7], [.2, 'sparkle', .5]]);
// 10 «Eine Milliarde Dollar wert.»: la dorada brilla, cartel con la cifra y lluvia de billetes
shot(wt('Eine'), 'Z', null, L => { gipf(L); gold(L, GIX, 0, 0, .15, 1.4, { rays: 1, mode: 'idle', face: { eyes: 'half', mouth: 'smile' } }); moneyRain(V(GIX, 0, 0), L.T, 120, 22, 12, 24);
  badge('gold', '1.000.000.000 $', W * .5, H * .2, clamp(L.lt / .25), 1, 1.05);
  orbit(V(GIX, 4.6, 0), lerp(15, 13, L.k), .25, .1, 44); sh(V(GIX, 0, 0), 40); }, [[0, 'cash_reg', .55], [.1, 'money_rain', .45]]);
// 11 «Und wer sie findet,»: una buscadora cava con la pala entre las patatas
shot(wt('Und', 1, 11), 'W', null, L => { hang(L); put(jale, LAX + 2, 0, 0, -.4); const d = Math.sin(L.T * 7); actuar(jale, L.lt, [[0, { aRx: 1.2 + d * .6, aLx: 1.0 + d * .6, aRe: .4, aLe: .5, lean: .3 + d * .1, crouch: .15, lLx: .3, lRx: -.2 }]], { T: L.T }); cara(jale, L.T, { expr: 'determined', mouth: 'grimace' });
  JSCH.visible = true; dust(V(LAX + .5, 0, 2), Math.floor(L.T * 2) / 2, L.T, 6, .7);
  onBody(jale, 18, .35, .16, 42, L.k, 15); sh(V(LAX, 0, 0), 30); }, [[0, 'shovel', .5], [.45, 'shovel', .45]]);
// 12 «bekommt jeden einzelnen Cent.»: el que la encuentre: saco de dinero, monedas saltando y billetes
shot(wt('bekommt'), 'I', null, L => { hang(L); const c = EX[10]; put(c, LAX, 0, 0, 0); actuar(c, L.lt, [[0, 'hold'], [.3, 'cheer', { dur: .3 }]], { T: L.T }); laughF(c, L.T); inHand(GELD, c, 'R', .9, -1.2, .6);
  coinBurst(V(LAX, 3, 0), .25, L.lt, 24); moneyRain(V(LAX, 0, 0), L.T, 100, 18, 10, 20); badge('green', 'JEDER CENT!', W * .5, H * .2, clamp((L.lt - .2) / .25));
  onBody(c, 17, .1, .1, 44, L.k, 14); sh(V(LAX, 0, 0), 30); }, [[0, 'coins', .5], [.2, 'cheer', .4], [.3, 'money_rain', .4]]);
// 13 «Hier dreht sich nämlich alles um»: la calle: patatas paseando entre la gente, banderines amarillos
shot(wt('Hier'), 'S', null, L => { stadt(L); walkers(L, [[-6, 20, PI], [5, 14, PI], [-2, 2, PI], [9, -4, PI], [-11, 6, PI]], { s: 1 }); crowdAt(L, 0, 0, 8, 7, 18, 5, { mode: i => i % 3 ? 'walk' : 'wave', ry: PI, full: true, speed: 2 });
  cm([3, 9, 52, 0, 4, 0, 48], [-2, 8, 44, 0, 4, -4, 48], L.k); sh(V(0, 0, 10), 50); }, [[0, 'steps', .35], [.3, 'crowd_murmur', .3]]);
// 14 «Papa Frita.»: Papa Frita saluda delante del café
shot(wt('Papa', 1, 15), 'C', null, L => { stadt(L); putC(PF, -6, 0, 26, .6, 1.3); PF.pose(L.T, { mode: 'wave' });
  orbit(V(-6, 4.2, 26), lerp(15, 13, L.k), .6, .06, 44); sh(V(-6, 0, 26), 30); }, [[0, 'cartoon_wave', .35]]);
// 15 «Tausende sitzen morgens im Bus,»: el autobús de la mañana lleno de patatas
shot(wt('Tausende'), 'W', null, L => { stadt(L, { morning: true }); const z = lerp(-70, -48, L.k); show(BUS, 7, 0, z, 0, 1);
  kartsAt(L, Array.from({ length: 10 }, (_, i) => [7 + (i % 2 ? 2.6 : -2.6), z - 10 + Math.floor(i / 2) * 4, 0, 5.2]), i => i % 3 ? 'idle' : 'wave', { s: .55 });
  badge('gold', 'TAUSENDE', W * .5, H * .2, clamp(L.lt / .25));
  cm([-16, 9, z + 34, 7, 7, z, 46], [-14, 8, z + 30, 7, 7, z, 46], L.k); sh(V(7, 0, z), 40); }, [[0, 'bus_engine', .45], [.6, 'bus_door', .3]]);
// 16 «trinken Kakao im Café»: en la terraza del Café Knolle, patatas con su taza
shot(wt('trinken'), 'R', null, L => { stadt(L, { morning: true }); kartsAt(L, [[-15.8, 22.6, .5], [-12.4, 22.4, -.5], [-14, 25.6, PI]], 'idle', { s: .8, pose: { arms: [[.2, .3, .2], [1.6, -.2, 1.4]] }, face: i => ({ eyes: 'happy', mouth: i === 1 ? 'o' : 'smile' }) });
  POST.push(() => [0, 1].forEach(i => { const k = KARTS[i]; k.root.updateMatrixWorld(true); const p = wpos(k.arms[1].hd); show(TASSEN[i], p.x, p.y - .2, p.z, 0, .9); }));
  orbit(V(-14, 3.6, 23.5), lerp(15, 12.5, L.k), -.1, .22, 44); sh(V(-14, 0, 24), 30); }, [[0, 'cafe_ambience', .35], [.4, 'sip', .5]]);
// 17 «und schnarchen nachts in den Blumenkästen.»: de noche, tres patatitas duermen en la jardinera
shot(wt('und', 1, 18.5), 'B', null, L => { night(20); setEnv('night', .3); TINT = 'rgba(14,18,72,.18)'; show(FK, 9000, 0, 0, 0, 1);
  kartsAt(L, [[8998, 1, .2, 4.4], [9000, 1.1, 0, 4.4], [9002, .9, -.2, 4.4]], 'idle', { s: .42, pose: { arms: [[.1, .5, .3], [.1, -.5, .3]] }, face: { eyes: 'closed', mouth: 'o' } });
  zzzAt(V(9000, 7.2, 1), L.T, 1);
  cm([9001, 7.5, 13, 9000, 5.6, 0, 44], [9000.5, 7, 10.5, 9000, 5.6, 0, 44], L.k); sh(V(9000, 0, 0), 20); FILL.intensity = 30; }, [[0, 'snore', .5], [.6, 'crickets', .3]]);
// 18 «Aber nirgendwo auf der Welt»: muy arriba, entre las nubes, el pueblo y su Berg
shot(wt('Aber'), 'Z', null, L => { stadt(L); cm([300, 520, 520, 0, 80, BZ + 100, 46], [260, 470, 460, 0, 80, BZ + 100, 46], L.k); sh(V(0, 0, BZ), 400); }, [[0, 'wind_rise', .35]]);
// 19 «gibt es so viele wie in diesem Berg.»: la cámara sube pegada a la ladera: miles y miles de patatas
shot(wt('gibt'), 'S', null, L => { stadt(L, { heap: 'dance' }); const y = lerp(40, 150, easeInOut(L.k)), zf = BZ + BR * (1 - y / BH);
  cam([0, y + 10, zf + 52], [0, y + 22, zf - 20], 50); sh(V(0, y, zf), 60); }, [[0, 'crane_up', .4], [.3, 'giggle', .25]]);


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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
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
window.DBG = { ich, GOLD, PF, FH, LA, GI, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
