// EXGLAS — «In dieser Stadt musst du jedes Mal, wenn du über deinen Ex redest, einen Euro in das riesige Ex-Glas mitten in der Stadt werfen.»
// Tim jura no decir nunca más el nombre de Lena… y en Silvester, al abrir el tarro, Lena ha pagado 1 € más que él.
// Motor de SCHLUCK/VERGLEICH (HDRI, nubes de verdad, pelo 3D, PBR). Mundo propio en xwelt.js, reparto en xvolk.js. Planos en src/p/*.js; armar.py → src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { makePostbote } from './zcast.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { setLights, LITWIN } from './xwelt.js';
import { lindenstrasse, zimmerLinie } from './lwelt.js';
import { hase, kartoffel, herde } from './lhasen.js';
import { makeIch, makeOmaG, makeLuca, makeWendt } from './lvolk.js';
import { glowM } from './nsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 119.8, U = W / 720;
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
// Lindenstraße (X = 0): calle a lo largo de z, línea en x = 0; casas izq. x = -36 / der. x = 36; mi casa en (0, -150) fachada a +z (frente z = -141).
// Gigantes: Petryk (-105, -55), Papa Frita (105, -55). Jardín trasero z ≈ -190. Mi cuarto en X = 3000.
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: await pbrMat('red_slate_roof_tiles_01', 4), roofCu: mat(0x5aa08a, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const LS = await lindenstrasse(scene, 0, XM); const HAUS = LS.HAUS;
const ZIX = 3000; const ZI = zimmerLinie(scene, ZIX);
const SETS = { LS: LS.g, ZI: ZI.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeIch(scene), oma = makeOmaG(scene), luca = makeLuca(scene), wendt = makeWendt(scene), post = makePostbote(scene);
kitFace(ich, 'hero'); kitFace(oma, 'girl'); kitFace(luca, 'kid'); kitFace(wendt, 'mustache'); kitFace(post, 'plain');
const EX = Array.from({ length: 22 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [ich, oma, luca, wendt, post]; const POOL = [...MAIN, ...EX];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- criaturas ----------
const PET = hase(scene, { look: 'smug', seed: 1, scale: 1 }), PF = kartoffel(scene, { seed: 3, salt: 1, scale: 1 });
const HCOL = [['#f4f0ea', '#ffffff'], ['#8a8a94', '#e8e8ee'], ['#ff8ab8', '#ffe8f0'], ['#c8945a', '#f8ead8'], ['#f2a43c', '#fbf4ea'], ['#f8e070', '#fffbe8'], ['#6a5a4a', '#d8c8b8'], ['#ffffff', '#f4f4f4']];
const HATS = [null, 'bow', 'glasses', 'scarf', null, 'cap', 'bow', null];
const HASEN = Array.from({ length: 30 }, (_, i) => hase(scene, { col: HCOL[i % 8][0], belly: HCOL[i % 8][1], seed: 10 + i, hat: HATS[(i * 3) % 8], look: i % 5 === 0 ? 'smug' : 'cute' }));
const KCOL = ['#e8b464', '#d8a058', '#f0c47a', '#c89050', '#e8c070'], KHAT = [null, 'beret', 'straw', 'bandana', null, null], SNK = [[0x7a5ad8, 0xffffff], [0xd82a2a, 0xffffff], [0x2a8ad8, 0xffffff], [0x3ab85a, 0xffffff], [0xf6d02a, 0x1a1a1a]];
const KARTS = Array.from({ length: 30 }, (_, i) => kartoffel(scene, { col: KCOL[i % 5], seed: 40 + i, hat: KHAT[i % 6], sneak: SNK[i % 5], cloth: i % 3 ? undefined : false }));
const NEU = hase(scene, { col: '#4a3a7a', belly: '#a898c8', inner: 0xc8a8e8, iris: 0xd81a2a, brow: 0x1a1030, seed: 77, look: 'smug' });
const HH = herde(scene, 'hase', 900, [0xf4f0ea, 0x8a8a94, 0xff8ab8, 0xc8945a, 0xf2a43c, 0xf8e070, 0xffffff]), KH = herde(scene, 'kartoffel', 900, [0xffffff, 0xf0d8b0, 0xe8c8a0]);
const CRE = [PET, PF, ...HASEN, ...KARTS, NEU];
CRE.forEach(c => { c.base = c.spec.scale; c.root.visible = false; outline(c.root, OC * .8); });
const csc = (c, s) => { c.root.scale.setScalar(s); c.spec.scale = s; return c; };
const putC = (c, x, y, z, ry = 0, s = c.base) => { c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); csc(c, s); return c; };
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
// zanahoria suelta (la de la Oma) y patata suelta
const KAR = P_(new THREE.Group()); { const c = new THREE.Mesh(new THREE.ConeGeometry(.32, 1.9, 10), mat(0xf07a1a, { roughness: .55 })); c.rotation.x = PI; c.position.y = -.2; KAR.add(c); for (let q = 0; q < 4; q++) { const l = cyl(.04, .08, 1.1, mat(0x3a9a3a), 4, KAR, (q - 1.5) * .1, 1.2, 0); l.rotation.z = (q - 1.5) * .3; } }
// caja con 40 zanahorias y caja con 40 bolsas de Pommes (paquetes del cartero)
const KISTE = P_(new THREE.Group()); { const wd = mat(0xb8885a, { roughness: .8 }); box(4, 1.6, 3, wd, .08, KISTE, 0, .8, 0); for (let i = 0; i < 20; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.4, 8), mat(0xf07a1a, { roughness: .6 })); c.position.set(-1.6 + (i % 5) * .8, 1.9, -1 + (i / 5 | 0) * .66); c.rotation.set(PI + .3, 0, (i % 3 - 1) * .3); KISTE.add(c); const l = cyl(.03, .06, .7, mat(0x3a9a3a), 4, KISTE, c.position.x, 2.9, c.position.z); } }
const TUETEN = P_(new THREE.Group()); { const wd = mat(0xb8885a, { roughness: .8 }); box(4, 1.6, 3, wd, .08, TUETEN, 0, .8, 0); for (let i = 0; i < 12; i++) { const b = G0(TUETEN, -1.5 + (i % 4) * 1, 1.6, -.9 + (i / 4 | 0) * .9); box(.8, 1.3, .5, mat(0xd82a2a, { roughness: .5 }), .06, b, 0, .65, 0); for (let q = 0; q < 5; q++) { const f = box(.12, .8, .12, mat(0xf8d040, { roughness: .6 }), .02, b, (q - 2) * .13, 1.5, 0); f.rotation.z = (q - 2) * .1; } } }
function G0(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
// altavoz JBL (pequeño, cilíndrico, naranja, con rejilla y logo)
const JBL = P_(new THREE.Group()); { const body = cyl(.7, .7, 2.6, mat(0xf26a1a, { roughness: .45 }), 24, JBL, 0, 0, 0); body.rotation.z = PI / 2; const gr = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#e85a10'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 2; y < h; y += 5) for (let x = (y / 5 % 2) * 2.5; x < w; x += 5) { c.beginPath(); c.arc(x, y, 1.2, 0, 7); c.fill(); } });
  const sk = cyl(.72, .72, 2.2, mat(0xffffff, { map: gr, roughness: .7 }), 24, JBL, 0, 0, 0); sk.rotation.z = PI / 2; for (const s of [-1, 1]) { const cap_ = cyl(.74, .74, .22, mat(0x2a2a2a, { roughness: .4 }), 24, JBL, s * 1.25, 0, 0); cap_.rotation.z = PI / 2; const pas = cyl(.45, .45, .06, mat(0x3a3a3a, { metalness: .4, roughness: .3 }), 20, JBL, s * 1.37, 0, 0); pas.rotation.z = PI / 2; }
  const lg = textPlane(.9, .45, 90, 45, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(0, 0, w, h, 8); c.fill(); c.fillStyle = '#f26a1a'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('JBL', w / 2, h / 2 + 1); }); lg.position.set(0, 0, .74); JBL.add(lg); JBL.userData.pas = JBL.children.filter(m => m.geometry?.parameters?.radiusTop === .45); }
// cristales rotos
const SHARDS = Array.from({ length: 22 }, (_, i) => { const sh = new THREE.Shape(); const r = RNG(i + 3); sh.moveTo(0, 0); sh.lineTo(.4 + r() * .6, r() * .3); sh.lineTo(r() * .5, .5 + r() * .7); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshPhysicalMaterial({ color: 0xbfe0ff, roughness: .05, metalness: .2, transparent: true, opacity: .75, side: THREE.DoubleSide, clearcoat: 1 })); scene.add(m); return P_(m); });
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
// luces de fiesta (pista de baile final): focos de colores sobre postes
const DISCO = P_(new THREE.Group()); { for (let i = 0; i < 8; i++) { const z = 90 - i * 30; for (const s of [-1, 1]) { const b = sphere(.9, glowM([0xff4a8a, 0x3ad8ff, 0xffd23f, 0x8aff4a][(i + (s > 0 ? 2 : 0)) % 4], 2.6), DISCO, s * 18, 21, z, 12, 8); } } const ball = sphere(3, mat(0xe8ecf4, { metalness: .6, roughness: .2, emissive: 0x6a6a80, emissiveIntensity: .6 }), DISCO, 0, 40, -40, 24, 16); DISCO.userData.ball = ball; }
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
  for (const k in SETS) SETS[k].visible = false; for (const c of CRE) { c.root.visible = false; csc(c, c.base); c.root.rotation.set(0, 0, 0); } HH.visible = KH.visible = false; HUD = null; FX2D.length = 0; FACES.length = 0;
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
// gigantes en su sitio: Petryk detrás de las casas izq., Papa Frita detrás de las der.; acción por defecto (Petryk grita cada ~2 s, Papa Frita baila)
const GS = 11;   // escala de los gigantes (≈ 68 de alto)
const ORIG = WORDS.filter(w => w[4] === 'orig' && /petryk/i.test(w[2]));
const shoutK = T => { let k = 0; for (const w of ORIG) { const d = T - w[0] + .05; if (d > -.05 && d < (w[1] - w[0]) + .25) k = Math.max(k, Math.sin(clamp(d / ((w[1] - w[0]) + .3)) * PI)); } return k; };
const norm_ = w => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
// tiempo de inicio de la n-ésima palabra que empieza por `w` (desde la palabra `from` si se da)
const wt = (w, n = 1, after = 0) => { const q = norm_(w); let k = 0; for (const x of WORDS) { if (x[0] < after - .01) continue; if (norm_(x[2]).startsWith(q)) { k++; if (k === n) return +(x[0] - .02).toFixed(3); } } throw new Error('wt: ' + w + ' ' + n); };
const PETH = [-58, 0, -190], PFH = [58, 0, -190];
function giants(L, o = {}) { const T = L.T;
  if (!o.noPet) { const p = o.pet ?? PETH; putC(PET, p[0], p[1] ?? 0, p[2], o.petRy ?? .35, o.petS ?? GS); const j = o.shoutAlways ? .8 + Math.sin(T * 9) * .2 : shoutK(T); PET.pose(T, j > .05 ? { mode: 'shout', j } : { mode: o.petMode ?? 'clasp', ...(o.petPose || {}) }); }
  if (!o.noPF) { const p = o.pf ?? PFH; putC(PF, p[0], p[1] ?? 0, p[2], o.pfRy ?? -.35, o.pfS ?? GS); PF.pose(T, { mode: o.pfMode ?? 'dance', ...(o.pfPose || {}) }); } }
function strasse(L, o = {}) { use('LS'); LS.LINE.visible = !o.noLine; DISCO.visible = !!o.disco; LS.BUNT.forEach(b => b.visible = !o.noBunt);
  HAUS.wallR.rotation.z = o.wallDown ? -PI / 2 : 0; HAUS.WL.gl.visible = !o.winBroken; HAUS.WL.gl.material.opacity = 1;
  if (o.night) { setEnv('night', .35); night(34); renderer.toneMappingExposure = 1.0; TINT = 'rgba(14,18,72,.22)'; sun.intensity *= .5; setLights(1.6); }
  else { setLights(0); if (o.morning) { setEnv('day', .45); day(); sun.color.setRGB(1, .82, .62); setSky([.2, .42, .9], [.62, .74, 1], [1, .86, .7]); } else if (o.dusk) { setEnv('eve', .45); dusk(); } else { setEnv('day', .45); day(); } }
  if (!o.noGiants) giants(L, o); }
function zimmer(L, o = {}) { use('ZI'); if (o.night) { setEnv('room', .25); inside(.5, 18); FILL.color.setRGB(.7, .78, 1); TINT = 'rgba(10,16,60,.22)'; ZI.WIN.forEach(w => { w.sky.material.color.setHex(0x1a2a5a); w.sky.material.emissive.setHex(0x0a1a4a); }); }
  else { setEnv('room', .45); inside(.95, 38); ZI.WIN.forEach(w => { w.sky.material.color.setHex(0x9ccaf0); w.sky.material.emissive.setHex(0x6aa0d8); }); } }
// conejos y patatas de primer plano (modelos reales) en fila/zona; mode por función o fijo
function hasenAt(L, list, mode = 'shout', o = {}) { list.forEach(([x, z, ry], i) => { const c = HASEN[(o.from ?? 0) + i]; if (!c) return; putC(c, x, 0, z, ry ?? 0, o.s ?? .74); const m = typeof mode === 'function' ? mode(i) : mode; const T = L.T + i * .23;
  if (m === 'shout') { const j = o.sync ? shoutK(L.T) : Math.max(0, Math.sin(L.T * 4 + i * 1.7)); c.pose(T, j > .1 ? { mode: 'shout', j } : { mode: 'clasp' }); } else c.pose(T, { mode: m, ...(o.pose || {}) }); }); }
function kartsAt(L, list, mode = 'dance', o = {}) { list.forEach(([x, z, ry], i) => { const c = KARTS[(o.from ?? 0) + i]; if (!c) return; putC(c, x, 0, z, ry ?? 0, o.s ?? .8); const m = typeof mode === 'function' ? mode(i) : mode; c.pose(L.T + (o.sync ? 0 : i * .19), { mode: m, ...(o.pose || {}) }); }); }
// rejilla de posiciones: n en filas desde (x0, z0), paso dx/dz, cols columnas, mirando ry
const grid = (n, x0, z0, dx, dz, cols, ry = 0, jit = .5, seed = 1) => { const r = RNG(seed); return Array.from({ length: n }, (_, i) => [x0 + (i % cols) * dx + (r() - .5) * jit, z0 + Math.floor(i / cols) * dz + (r() - .5) * jit, ry + (r() - .5) * .3]); };
// multitudes instanciadas: conejos a la izquierda de la línea, patatas a la derecha (mirándose)
function herds(L, o = {}) { const hl = [], kl = []; const zA = o.z0 ?? 60, zB = o.z1 ?? -120, gap = o.gap ?? 3;
  for (let i = 0; i < HH.userData.n; i++) { const row = i % 6, k = Math.floor(i / 6); const z = zA - k * ((zA - zB) / (HH.userData.n / 6)); hl.push(o.hide ? null : [-(gap + row * 3.4 + (k % 2) * 1.6), z, o.hRy ?? PI / 2]); }
  for (let i = 0; i < KH.userData.n; i++) { const row = i % 6, k = Math.floor(i / 6); const z = zA - k * ((zA - zB) / (KH.userData.n / 6)); kl.push(o.hide ? null : [(gap + row * 3.6 + (k % 2) * 1.8), z, o.kRy ?? -PI / 2]); }
  if (o.mix) { const r = RNG(5); hl.forEach((p, i) => { if (p && r() < o.mix) p[0] = -p[0] + (r() - .5) * 4; }); kl.forEach((p, i) => { if (p && r() < o.mix) p[0] = -p[0] + (r() - .5) * 4; }); }
  HH.visible = KH.visible = true; HH.userData.set(hl, L.T, o.hMode ?? 'bob'); KH.userData.set(kl, L.T, o.kMode ?? 'dance'); }
// golpes de sonido (anillos) alrededor de una boca: 2D
function shoutRings(ch, k, dy = 1.3) { if (k <= .05) return; FX2D.push(c => { const s = ch.spec.scale || 1; const [x, y, z] = proj(ch.head.getWorldPosition(V(0, 0, 0)).add(V(0, dy * s * .2, 0))); if (z >= 1) return; c.save(); c.strokeStyle = `rgba(255,255,255,${.75 * k})`; c.lineWidth = 10; for (let i = 0; i < 3; i++) { const r = (60 + i * 70 + (performance.now() * 0) ) * (1 + k * .5); c.beginPath(); c.arc(x, y, r, -.9, .9); c.stroke(); c.beginPath(); c.arc(x, y, r, PI - .9, PI + .9); c.stroke(); } c.restore(); }); }
// notas musicales 2D que salen de un punto 3D
function notes(p3, T, n = 6, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${90 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1; const xx = x + Math.sin(i * 2.3 + T * 2) * 160 * sc * k + (i % 2 ? 60 : -60) * k, yy = y - k * 420 * sc; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; const t = i % 2 ? '♪' : '♫'; c.strokeText(t, xx, yy); c.fillStyle = ['#ffd23f', '#ff6aa0', '#5ae0ff'][i % 3]; c.fillText(t, xx, yy); } c.restore(); }); }
// Zzz de sueño / insomnio
function zzz(ch, T, on = 1) { if (!on) return; FX2D.push(c => { const [x, y, z] = proj(hp(ch).add(V(1, 1.8 * (ch.spec.scale || 1), 0))); if (z >= 1) return; c.save(); c.font = `700 80px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120, y - k * 220); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120, y - k * 220); } c.restore(); }); }
// cristales que salen volando desde p (t desde T0)
function shatter(p, T0, T, dir = 1) { SHARDS.forEach((m, i) => { const t = T - T0; if (t < 0) return; const r = RNG(i * 7 + 1); m.visible = true; const vx = dir * (3 + r() * 6), vy = 2 + r() * 6, vz = (r() - .5) * 6; const y = Math.max(.05, p.y + (r() - .5) * 3 + vy * t - 9.8 * t * t); m.position.set(p.x + (r() - .5) * 3 + vx * Math.min(t, 1.2), y, p.z + (r() - .5) * 2 + vz * Math.min(t, 1.2)); m.rotation.set(t * (4 + r() * 6) + i, t * 5 + i, i); m.scale.setScalar(1.2 + r()); }); }
const dropK = (T, t0, d = .6) => easeIn(clamp((T - t0) / d));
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
const KEY = /^(Stadt|Petryk|Frita|Papa|Linie|rote|Hase|Kartoffel|Haus|Bett|Ohr|Montag|Dienstag|Mittwoch|Donnerstag|Freitag|40|2000|Karotten|Pommes|Fenster|Wand|Bürgermeister|Morgen|immer|Oma|Luca|links|rechts|Nacht|Stadt|Ton|nichts|JBL-Box|laut|getanzt|Boden|wirklich|Wirklich|Tanzfläche|Mitte|Nachbar|Wort|Petryk!|Fritas|una|dos)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ---------- a: gancho y la regla (0 – 24,5 s) ----------
// yo en la línea delante de mi casa
const ME = V(0, 0, -126);
// 1 «Petryk! In dieser Stadt»: golpe de zoom desde lo alto de la calle: la línea roja hasta mi casa; Petryk grita a la izquierda (anillos), Papa Frita baila a la derecha; conejos y patatas a cada lado
shot(0, 'Z', null, L => { strasse(L, { shoutAlways: L.T < .6, pet: [-21, 0, -168], petS: GS * .6, petRy: .3, pf: [21, 0, -168], pfS: GS * .6, pfRy: -.3 }); herds(L, { z0: 40, z1: -118, hMode: 'jump' }); shoutRings(PET, L.T < .6 ? 1 : shoutK(L.T));
  put(ich, 0, 0, -120, 0); actuar(ich, L.lt, [[0, 'shrug']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  orb(L.k, V(0, 23, -142), V(0, 22, -144), [170, 0, .13, 48], [138, 0, .12, 48], easeOut); sh(V(0, 0, -130), 120); }, [[0, 'whoosh_up', .5], [.1, 'crowd_cheer', .4]]);
// 2 «wohne ich genau zwischen»: yo en la línea, señalo a un lado y al otro; detrás mi casa partida
shot(wt('wohne'), 'W', null, L => { strasse(L); hasenAt(L, grid(4, -16, -112, 3.4, 4, 2, PI / 2 + .3), 'clasp'); kartsAt(L, grid(4, 12, -112, 3.6, 4, 2, -PI / 2 - .3), 'dance');
  put(ich, 0, 0, -126, 0); actuar(ich, L.lt, [[0, 'point_l'], [.55, 'point', { dur: .25 }]], { T: L.T }); talk(ich, L.T, wt('wohne'), wt('Petryk', 2), 'worried');
  orb(L.k, V(0, 4.5, -128), null, [24, .05, .08, 42], [19, -.04, .06, 42]); sh(V(0, 0, -128), 40); }, [[.1, 'cloth', .4], [.5, 'whoosh_soft', .3]]);
// 3 «Petryk»: Petryk de cerca, patas juntas bajo la barbilla, mirada chulesca; la cámara sube por él
shot(wt('Petryk', 2), 'S', null, L => { strasse(L, { noPF: true }); PET.pose(L.T, { mode: 'clasp' });
  orb(L.k, V(-58, 48, -190), V(-58, 54, -190), [64, .35, .05, 40], [56, .3, .02, 40]); sh(V(-58, 0, -190), 90); }, [[0, 'boing_metal', .3]]);
// 4 «und Papa Frita.»: Papa Frita saluda con la mano y sonríe
shot(wt('und', 1, 2), 'C', null, L => { strasse(L, { noPet: true, pfMode: 'wave' });
  orb(L.k, V(58, 40, -190), V(58, 44, -190), [92, -.35, .06, 46], [80, -.3, .05, 46]); sh(V(58, 0, -190), 90); }, [[0, 'pop', .4], [.3, 'cartoon_wave', .3]]);
// 5 «Ah, Papa Frita,»: Papa Frita baila (botes, brazos arriba), cámara baja desde el suelo; cae sal brillante
shot(wt('Ah'), 'R', null, L => { strasse(L, { noPet: true }); herds(L, { z0: -60, z1: -125, hide: false }); confRain(V(30, 0, -160), L.T, 40, 40, 30, 40);
  cm([8, 64, -88, 56, 34, -190, 50], [14, 58, -100, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'sparkle', .4], [.4, 'thud', .3]]);
// 6 «bien saladita!»: las patatas de la acera derecha bailan igual que él delante de la Pommesbude
shot(wt('bien'), 'F', null, L => { strasse(L, { noGiants: true }); kartsAt(L, [[22, 58, -PI / 2 - .4], [19, 54, -PI / 2 - .2], [21.5, 49.5, -PI / 2], [17, 50, -PI / 2 - .5], [16, 57, -PI / 2 - .6]], 'dance', { sync: true });
  orb(L.k, V(19, 3.6, 53.5), null, [20, -1.05, .1, 44], [16, -1.25, .08, 44]); sh(V(20, 0, 53), 30); }, [[0, 'steps', .3], [.5, 'sprinkle', .5]]);
// 7 «Petryk!»: Petryk grita a cámara desde abajo (anillos de sonido, sacudida)
shot(wt('Petryk', 3), 'C', 'punch', L => { strasse(L, { noPF: true, shoutAlways: true }); shoutRings(PET, 1);
  orb(L.k, V(-58, 52, -190), null, [44, .45, -.05, 46], [38, .42, -.08, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'scream_m', .5]]);
// 8 «Und beide Seiten wollen,»: desde detrás de mí: a la izquierda los conejos, a la derecha las patatas; todos me miran y me señalan
shot(wt('Und', 1, 7), 'W', null, L => { strasse(L); hasenAt(L, grid(10, -18, -100, 3.6, 4.6, 5, PI / 2 + .25, .5, 3), 'point'); kartsAt(L, grid(10, 5, -100, 3.6, 4.6, 5, -PI / 2 - .25, .5, 4), 'wave');
  put(ich, 0, 0, -112, PI); actuar(ich, L.lt, [[0, 'shrug']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  orb(L.k, V(0, 5, -104), V(0, 5, -102), [30, PI, .25, 46], [26, PI, .22, 46]); sh(V(0, 0, -104), 40); }, [[0, 'murmur', .4]]);
// 9 «dass ich mich entscheide.»: primer plano de mí, sudando, miro a izquierda y derecha; carteles LINKS? / RECHTS?
shot(wt('dass', 1, 8), 'Z', null, L => { strasse(L, { noGiants: true }); put(ich, 0, 0, -126, 0); const lk = Math.sin(L.lt * 6); actuar(ich, L.lt, [[0, { aLx: .4, aRx: .4, headY: lk * .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(ich, L.T, 2);
  badge('red', 'LINKS?', W * .25, H * .2, clamp((L.lt - .05) / .2), 1, .7); badge('gold', 'RECHTS?', W * .75, H * .2, clamp((L.lt - .35) / .2), 1, .7);
  onFace(ich, 4.6, .2, 0, 38, L.k, 3.8); sh(V(0, 0, -126), 20); }, [[0, 'gulp_nervous', .5], [.1, 'pop', .4], [.4, 'pop', .4]]);
// 10 «Denn mitten durch unsere Straße»: grúa desde lo alto a lo largo de la calle: la línea roja la parte en dos
shot(wt('Denn'), 'S', null, L => { strasse(L); herds(L, { z0: 40, z1: -118 });
  cm([0, 95, 80, 0, 0, -40, 44], [0, 70, 30, 0, 0, -80, 44], L.k); sh(V(0, 0, -50), 130); }, [[0, 'wind', .3]]);
// 11 «läuft eine rote Linie.»: cámara a ras de suelo, encima de la línea, avanza deprisa entre los pies de los dos bandos
shot(wt('läuft'), 'F', null, L => { strasse(L); hasenAt(L, grid(8, -9, 10, 3, 6, 2, PI / 2, .6, 5), 'clasp'); kartsAt(L, grid(8, 5, 10, 3, 6, 2, -PI / 2, .6, 6), 'dance');
  cm([0, 1.4, 62, 0, 1, 0, 50], [0, 1.4, 44, 0, .8, -20, 50], L.k, easeOut); sh(V(0, 0, 30), 40); }, [[0, 'zoom_in', .4], [.2, 'brush', .4]]);
// 12 «Links wohnt Petryk,»: giro hacia la izquierda: Petryk asoma por encima de los tejados de su lado
shot(wt('Links'), 'R', null, L => { strasse(L, { noPF: true }); hasenAt(L, grid(6, -20, -60, 3.4, 4, 3, PI / 2 + .2, .5, 7), 'clasp');
  cm([6, 6, -20, -40, 40, -170, 48], [0, 4, -40, -55, 46, -185, 48], L.k); sh(V(-40, 0, -120), 100); }, [[0, 'whoosh', .4]]);
// 13 «ein riesiger Hase.»: plano de abajo arriba desde sus pies: un vecino humano a su lado le llega por el tobillo
shot(wt('ein', 1, 12), 'Z', 'slow', L => { strasse(L, { noPF: true }); const c = put(EX[0], -38, 0, -180, 1.1); actuar(c, L.lt, [[0, 'shock']], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cm([-14, 40, -112, -58, 30, -192, 58], [-18, 44, -122, -58, 58, -192, 58], L.k); sh(V(-55, 0, -185), 80); }, [[0, 'steps_heavy', .5]]);
// 14 «Deshalb sagen dort alle»: la acera izquierda: familias de conejos y vecinos, todos con las patas juntas
shot(wt('Deshalb'), 'W', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-24, 36, PI / 2 + .4], [-21, 32, PI / 2 + .2], [-24.5, 28, PI / 2 + .5], [-19, 38, PI / 2], [-22, 24, PI / 2 + .3]], 'clasp');
  orb(L.k, V(-22, 3.6, 31), null, [22, .9, .12, 44], [19, 1.1, .1, 44]); sh(V(-22, 0, 31), 30); }, [[0, 'birds', .3]]);
// 15 «den ganzen Tag nur:»: un conejo panadero, una conejita en el banco y uno en la ventana… reloj que gira (todo el día)
shot(wt('den', 1, 14), 'I', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-26, 30.5, PI / 2 + .1], [-23.5, 35, PI / 2 + .6], [-20, 27, PI / 2 + .9]], i => ['idle', 'clasp', 'clasp'][i], { from: 5 });
  badge('big', '24/7', W / 2, H * .2, clamp(L.lt / .2), 1, .9); FX2D.push(c => { c.save(); c.translate(W / 2, H * .34); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.stroke(); c.rotate(L.T * 9); c.fillStyle = '#1a1a1a'; c.fillRect(-5, -70, 10, 75); c.rotate(-L.T * 8.2); c.fillRect(-6, -50, 12, 55); c.restore(); });
  orb(L.k, V(-23, 3.4, 31), null, [16, 1.2, .1, 44], [14, 1.0, .1, 44]); sh(V(-23, 0, 31), 30); }, [[0, 'clock_spin', .5]]);
// 16 «Petryk,»: tres conejos gritan a la vez
shot(wt('Petryk', 1, 16), 'C', 'punch', L => { strasse(L, { noGiants: true }); hasenAt(L, [[-21, 30, PI / 2 + .3], [-23.5, 27, PI / 2 + .5], [-18.6, 26.5, PI / 2 + .2]], 'shout', { sync: true }); HASEN.slice(0, 3).forEach(h => shoutRings(h, shoutK(L.T) * .6));
  orb(L.k, V(-21, 3.6, 28), null, [15, 1.15, .06, 44], [13, 1.15, .06, 44]); sh(V(-21, 0, 28), 25); }, []);
// 17 «Petryk,»: otros conejos (niños, con gafas) en la ventana y en la puerta, gritando
shot(wt('Petryk', 2, 16), 'W', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-26, 12, PI / 2 + .2], [-23, 9, PI / 2 + .5], [-24.5, 15, PI / 2]], 'shout', { sync: true, from: 8 }); HASEN.slice(8, 11).forEach(h => shoutRings(h, shoutK(L.T) * .5));
  orb(L.k, V(-24, 3.6, 12), null, [14, .95, .1, 44], [12.5, 1.1, .1, 44]); sh(V(-24, 0, 12), 25); }, []);
// 18 «Petryk!»: plano general del lado izquierdo: todos los conejos y Petryk gritan a la vez
shot(wt('Petryk', 3, 16), 'Z', null, L => { strasse(L, { noPF: true }); herds(L, { z0: 40, z1: -118 }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-30, 24, -120), V(-34, 30, -140), [130, .5, .14, 50], [110, .42, .14, 50]); sh(V(-30, 0, -110), 120); }, [[0, 'shout_crowd', .5]]);
// 19 «Rechts wohnt Papa Frita,»: giro a la derecha: Papa Frita baila por encima de los tejados amarillos
shot(wt('Rechts'), 'R', null, L => { strasse(L, { noPet: true }); kartsAt(L, grid(6, 14, -60, 3.6, 4, 3, -PI / 2 - .2, .5, 8), 'dance');
  cm([-6, 46, -20, 46, 40, -180, 48], [0, 42, -40, 56, 40, -188, 48], L.k); sh(V(40, 0, -120), 100); }, [[0, 'whoosh', .4]]);
// 20 «eine riesige Kartoffel.»: de abajo arriba: su zapatilla gigante junto a una vecina que se aparta
shot(wt('eine', 1, 19), 'Z', 'slow', L => { strasse(L, { noPet: true, pfMode: 'idle' }); const c = put(EX[1], 38, 0, -180, -1.1); actuar(c, L.lt, [[0, 'recoil']], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cm([14, 40, -112, 58, 22, -192, 58], [18, 44, -122, 58, 40, -192, 58], L.k); sh(V(55, 0, -185), 80); }, [[0, 'thud', .5]]);
// 21 «Und dort tanzen alle,»: en la acera derecha todos bailan: patatas, Luca y vecinos, en la Pommesbude
shot(wt('Und', 1, 21.9), 'S', null, L => { strasse(L, { noGiants: true }); kartsAt(L, [[21, 46, -PI / 2 - .5], [18, 50, -PI / 2 - .3], [22.5, 54, -PI / 2 - .1], [17.5, 44, -PI / 2 - .7]], 'dance', { from: 6 });
  const c = put(EX[2], 20, 0, 40.5, -PI / 2 - .9); actuar(c, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 6.6) * .4, aRx: 2.6 - Math.sin(L.T * 6.6) * .4, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 6.6)) * .1 }]], { T: L.T }); laughF(c, L.T);
  orb(L.k, V(20, 3.6, 47), null, [20, -1.0, .12, 44], [17, -1.3, .1, 44]); sh(V(20, 0, 47), 30); }, [[0, 'steps', .3], [.5, 'clap', .3]]);
// 22 «von morgens bis abends.»: el mismo baile al atardecer: farolas y ventanas encendidas, el cielo naranja
shot(wt('von'), 'B', null, L => { strasse(L, { dusk: true, noPet: true }); setLights(.8); kartsAt(L, [[21, 46, -PI / 2 - .5], [18, 50, -PI / 2 - .3], [22.5, 54, -PI / 2 - .1]], 'dance', { from: 6 });
  orb(L.k, V(20.5, 3.6, 50), null, [19, -1.0, .16, 46], [15, -1.25, .12, 46]); sh(V(20, 0, 50), 30); }, [[0, 'crickets', .3]]);
// ---------- b: mi casa en la línea y la semana (24,5 – 59 s) ----------
// yo tumbado en la cama partida (boca arriba, cabeza en la almohada)
function enBett(L, o = {}) { const c = put(ich, ZIX + (o.x ?? 0), 4.05, -2.6, 0); c.root.rotation.x = -PI / 2; actuar(c, 0, [[0, { aLx: o.aLx ?? .1, aRx: o.aRx ?? .1, aLz: o.aLz ?? .15, aRz: o.aRz ?? .15, aLe: o.aLe ?? 0, aRe: o.aRe ?? 0, headY: o.headY ?? 0 }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
const DOOR = V(0, 0, -138);
// 23 «Aber mein Haus steht»: plano abierto de mi casa partida, la cámara avanza por la línea; yo delante de la puerta con los brazos abiertos
shot(wt('Aber', 1, 24), 'I', null, L => { strasse(L); herds(L, { z0: 40, z1: -80 }); put(ich, 0, 0, -134, 0); actuar(ich, L.lt, [[0, { aLz: 1.1, aRz: 1.1, aLx: .3, aRx: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' });
  cm([0, 14, -70, 0, 9, -146, 50], [0, 10, -98, 0, 8.5, -146, 50], L.k); sh(V(0, 0, -140), 60); }, [[0, 'iris_in', .4], [.2, 'steps', .3]]);
// 24 «genau auf der Linie.»: la cámara sube por la línea pintada en la fachada, desde el suelo hasta el tejado
shot(wt('genau', 1, 25), 'W', null, L => { strasse(L); put(ich, 4.5, 0, -137, -.5); actuar(ich, L.lt, [[0, 'point_l']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  cm([7, 3, -118, 0, 3, -141, 52], [5, 7, -119, 0, 13, -141, 52], L.k); sh(V(0, 0, -140), 30); }, [[0, 'whoosh', .4], [.4, 'brush', .4]]);
// 25 «Halb Karotte,»: la mitad izquierda (naranja, macetas de zanahorias); conejos en la acera con las patas juntas
shot(wt('Halb'), 'S', null, L => { strasse(L, { noPF: true }); hasenAt(L, [[-16, -128, .5], [-11, -126, .2], [-20, -124, .7]], 'clasp');
  orb(L.k, V(-8, 7, -141), null, [30, -.45, .1, 46], [25, -.3, .08, 46]); sh(V(-8, 0, -138), 30); }, [[0, 'pop', .4], [.3, 'boing_metal', .25]]);
// 26 «halb Kartoffel.»: la mitad derecha (amarilla); patatas bailando delante
shot(wt('halb', 2), 'R', null, L => { strasse(L, { noPet: true }); kartsAt(L, [[16, -128, -.5], [11, -126, -.2], [20, -124, -.7]], 'dance');
  orb(L.k, V(8, 7, -141), null, [30, .45, .1, 46], [25, .3, .08, 46]); sh(V(8, 0, -138), 30); }, [[0, 'whoosh_soft', .4], [.3, 'pop', .4]]);
// 27 «Sogar mein Bett liegt auf der Linie.»: mi habitación: la línea por el suelo y la pared, la cama partida; yo tumbado mirando al techo
shot(wt('Sogar'), 'C', null, L => { zimmer(L); enBett(L); cara(ich, L.T, { expr: 'worried', eyes: 'up' });
  cm([ZIX, 16, 12, ZIX, 3, -6, 50], [ZIX, 13, 6, ZIX, 3, -6, 50], L.k); sh(V(ZIX, 0, -4), 20); }, [[0, 'whoosh_up', .4], [.3, 'cloth', .4]]);
// 28 «Mit dem linken Ohr höre ich Petryk,»: primer plano en la almohada, me tapo la oreja izquierda; por la ventana izquierda entra «PETRYK!»
shot(wt('Mit', 1, 29), 'F', null, L => { zimmer(L); enBett(L, { aLx: 2.6, aLe: 2.0, aLz: .4, headY: -.3 }); cara(ich, L.T, { expr: 'grimace_wide', eyes: 'squint', mouth: 'grimace' });
  const k = clamp((L.T - wt('Petryk', 1, 30)) / .25); badge('red', 'PETRYK!', W * .27, H * .3, k, 1, .8);
  cm([ZIX - 6, 12, 2, ZIX, 4.4, -8.6, 44], [ZIX - 5, 11, 0, ZIX, 4.4, -8.6, 44], L.k); sh(V(ZIX, 0, -8), 14); }, [[0, 'swipe', .4], [.5, 'scream', .25]]);
// 29 «mit dem rechten Papa Frita.»: me giro, me tapo la derecha; por la ventana derecha entran notas
shot(wt('mit', 1, 31), 'B', null, L => { zimmer(L); enBett(L, { aRx: 2.6, aRe: 2.0, aRz: .4, headY: .3 }); cara(ich, L.T, { expr: 'grimace_wide', eyes: 'closed', mouth: 'grimace' });
  notes(V(ZIX + 9, 9.5, -13.4), L.T, 6, .8);
  cm([ZIX + 6, 12, 2, ZIX, 4.4, -8.6, 44], [ZIX + 5, 11, 0, ZIX, 4.4, -8.6, 44], L.k); sh(V(ZIX, 0, -8), 14); }, [[0, 'whoosh', .4], [.3, 'music_box', .3]]);
// 30 «Am Montag»: el cartero camina por la línea hacia mi casa con una caja de zanahorias
shot(wt('Am', 1, 32), 'Z', 'punch', L => { strasse(L); const z = lerp(-104, -116, L.k); put(post, 0, 0, z, PI); actuar(post, 0, [[0, { ...walkP(L.T, 0), aLx: -1.2, aRx: -1.2, aLe: .8, aRe: .8 }]], { T: L.T }); cara(post, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { post.root.updateMatrixWorld(true); attach(KISTE, post.aR.hand, [-.9, -.6, .9], [0, 0, 0], .7); });
  badge('gold', 'MONTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  cm([5, 6, -132, 0, 4, z, 46], [4, 5.5, -132, 0, 4, z - 3, 46], L.k); sh(V(0, 0, -115), 30); }, [[0, 'zoom_in', .4], [.1, 'steps', .4]]);
// 31 «hat mir der Postbote»: el cartero llama a mi puerta; yo abro
shot(wt('hat', 1, 33), 'S', null, L => { strasse(L, { noGiants: true }); put(post, 1.2, 0, -133, PI); actuar(post, L.lt, [[0, 'knock']], { T: L.T }); talk(post, L.T, L.t0, L.t1, 'happy');
  put(ich, -.8, 0, -138.6, 0); actuar(ich, L.lt, [[0, 'neutral'], [.4, 'shock', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' });
  cm([-17, 6.5, -132, 0, 4.6, -135.6, 50], [-15.5, 6.2, -133, 0, 4.6, -135.6, 50], L.k); sh(V(0, 0, -134), 20); }, [[0, 'knock', .6], [.4, 'door_open', .4]]);
// 32 «vierzig Karotten»: una caja de zanahorias delante de la puerta; 40 en grande
shot(wt('vierzig'), 'W', null, L => { strasse(L, { noGiants: true }); show(KISTE, -1.6, 0, -133, .2, 1.1);
  put(ich, 1.4, 0, -136, -.4); actuar(ich, L.lt, [[0, 'hands_face']], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' });
  badge3('gold', '40', V(-1.5, 4.5, -133), clamp(L.lt / .2), 1.1);
  orb(L.k, V(0, 2.8, -134), null, [18, .25, .3, 46], [15, .1, .28, 46]); sh(V(0, 0, -134), 18); }, [[0, 'thud', .5], [.1, 'cash_reg', .35]]);
// 33 «und vierzig Tüten Pommes gebracht.»: además una caja enorme de bolsas de patatas fritas; yo cargándola, me tambaleo
shot(wt('und', 1, 35), 'F', null, L => { strasse(L, { noGiants: true }); show(KISTE, -5, 0, -133, .2, 1.1);
  const w = Math.sin(L.T * 7) * .12; put(ich, 1, 0, -132, -.2 + w); actuar(ich, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .6, aRe: .6, crouch: .15, lean: w }]], { T: L.T }); cara(ich, L.T, { expr: 'grimace_wide', mouth: 'grimace_wide' }); sweat(ich, L.T, 2);
  { const a = -.2 + w; show(TUETEN, 1 + Math.sin(a) * 1.9, 1.3, -132 + Math.cos(a) * 1.9, a, .65); }
  badge3('red', '40 TÜTEN', V(1, 10.5, -132), clamp(L.lt / .2), .9);
  orb(L.k, V(0, 4.2, -132), null, [17, -.25, .18, 46], [14, -.1, .15, 46]); sh(V(0, 0, -132), 18); }, [[0, 'thud', .4], [.3, 'steps_heavy', .4], [.6, 'grunt', .3]]);
// 34 «Am Dienstag»: Petryk toma aire, se hincha
shot(wt('Am', 1, 36.9), 'C', null, L => { strasse(L, { noPF: true, petMode: 'idle', petPose: { headX: -.25 * L.k, k: L.k } }); PET.root.scale.setScalar(GS * (1 + .06 * L.k));
  badge('gold', 'DIENSTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  orb(L.k, V(-58, 48, -190), null, [96, .3, .08, 46], [84, .32, .06, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'inhale', .4], [.2, 'riser', .3]]);
// 35 «hat Petryk so laut geschrien,»: el grito: anillos, la calle tiembla
shot(wt('hat', 1, 37.4), 'Z', 'punch', L => { strasse(L, { noPF: true, shoutAlways: true }); shoutRings(PET, 1); SHAKE = .8;
  orb(L.k, V(-58, 56, -190), null, [60, .45, -.02, 50], [52, .42, -.04, 50]); sh(V(-58, 0, -190), 90); }, [[0, 'scream', .4], [.1, 'impact', .4]]);
// 36 «dass mein linkes Fenster»: mi ventana izquierda vibra con el grito; anillos de sonido sobre el cristal
shot(wt('dass', 1, 38.9), 'R', null, L => { strasse(L, { noPF: true, shoutAlways: true }); SHAKE = .5 + .5 * L.k; const r = RNG(Math.floor(L.T * 30)); HAUS.WL.gl.material.opacity = .85 + r() * .15;
  shoutRings({ head: { getWorldPosition: v => v.set(-8.5, 1, -140.6) }, spec: { scale: 2 } }, .7);
  cm([-6, 6, -124, -8.5, 5.6, -141, 40], [-7, 5.8, -128, -8.5, 5.6, -141, 40], L.k); sh(V(-8, 0, -138), 16); }, [[0, 'glass_rattle', .4], [.2, 'wind', .3]]);
// 37 «zersprungen ist.»: el cristal estalla hacia la calle
shot(wt('zersprungen'), 'I', null, L => { strasse(L, { noPF: true, winBroken: true }); shatter(V(-8.5, 5.6, -140.4), L.t0, L.T, 1);
  cm([-4, 5, -128, -8.5, 5, -141, 46], [-3, 4.6, -125, -8.5, 4.4, -141, 46], L.k); sh(V(-8, 0, -136), 18); }, [[0, 'glass_break', .6], [.05, 'impact', .4]]);
// 38 «Am Mittwoch»: Papa Frita pisa fuerte al ritmo; polvo
shot(wt('Am', 1, 40.7), 'S', null, L => { strasse(L, { noPet: true, pfMode: 'dance' }); dust(V(58, 0, -178), L.t0 + .1, L.T, 10, 3);
  badge('gold', 'MITTWOCH', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  cm([-4, 60, -80, 56, 34, -190, 50], [4, 56, -92, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'swipe', .4], [.2, 'thud', .5]]);
// 39 «hat Papa Frita so wild getanzt,»: el baile salvaje desde la calle: la tierra salta, todo tiembla
shot(wt('hat', 1, 41.3), 'W', null, L => { strasse(L, { noPet: true, pfMode: 'dance' }); SHAKE = .6; dust(V(58, 0, -178), L.t0, L.T, 10, 3); notes(V(58, 50, -190), L.T, 5, 1);
  cm([-6, 46, -20, 50, 36, -186, 50], [0, 40, -50, 56, 38, -190, 50], L.k); sh(V(40, 0, -150), 100); }, [[0, 'whoosh', .4], [.2, 'thud', .5], [.7, 'thud', .5]]);
// 40 «dass meine rechte Wand»: la pared derecha de mi casa se tambalea
shot(wt('dass', 1, 43.5), 'F', null, L => { strasse(L, { noPet: true }); HAUS.wallR.rotation.z = Math.sin(L.T * 22) * .025 * (1 + L.k);
  cm([23, 9, -124, 15, 7, -150, 50], [22, 8.5, -127, 15, 7, -150, 50], L.k); sh(V(16, 0, -146), 24); }, [[0, 'creak', .5], [.4, 'thud', .3]]);
// 41 «umgefallen ist.»: la pared cae de golpe: se ve mi casa por dentro, yo en medio de la línea con cara de pánico
shot(wt('umgefallen'), 'C', null, L => { strasse(L, { noPet: true }); const f = easeIn(clamp(L.lt / .45)); HAUS.wallR.rotation.z = -PI / 2 * f; if (L.lt > .45) dust(V(24, 0, -150), L.t0 + .45, L.T, 10, 2.5);
  put(ich, 7, 1.65, -149, 1.1); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' });
  cm([25, 9, -134, 7, 4.5, -151, 52], [24, 8.5, -137, 7, 4.5, -151, 52], L.k); sh(V(16, 0, -148), 26); }, [[.4, 'impact', .6], [.45, 'thud', .5]]);
// 42 «Und am Donnerstag»: el alcalde camina por la línea hacia mi casa, con banda y sombrero de copa
shot(wt('Und', 1, 45.3), 'Z', 'punch', L => { strasse(L, { noGiants: true }); const z = lerp(-108, -120, L.k); put(wendt, 0, 0, z, PI); actuar(wendt, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(wendt, L.T, { expr: 'smug', mouth: 'smirk' });
  badge('gold', 'DONNERSTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .85);
  cm([4, 6.5, -134, 0, 4.5, z, 46], [3.5, 6, -134, 0, 4.5, z - 3, 46], L.k); sh(V(0, 0, -118), 30); }, [[0, 'zoom_in', .4], [.1, 'steps_heavy', .4]]);
// 43 «hat der Bürgermeister an meine Tür geklopft.»: el alcalde llama: toc toc toc
shot(wt('hat', 1, 46), 'S', null, L => { strasse(L, { noGiants: true }); put(wendt, .8, 0, -136.6, PI); actuar(wendt, L.lt, [[0, 'knock']], { T: L.T }); cara(wendt, L.T, { expr: 'angry', mouth: 'flat' });
  cm([-16, 7, -131, 0, 5, -136, 48], [-14.5, 6.6, -132, 0, 5, -136, 48], L.k); sh(V(0, 0, -132), 20); }, [[wt('geklopft') - wt('hat', 1, 46), 'knock', .7], [0, 'steps', .3]]);
// 44 «„Morgen entscheidest du.»: el alcalde me señala en la puerta
shot(wt('Morgen', 1, 47), 'W', null, L => { strasse(L, { noGiants: true }); put(wendt, 1, 0, -132, PI - .15); actuar(wendt, L.lt, [[0, 'point']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'angry');
  put(ich, -.6, 0, -138.6, .1); actuar(ich, L.lt, [[0, 'recoil']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' });
  cm([-23, 7, -133.5, 0, 5, -135.3, 48], [-21, 6.6, -134, 0, 5, -135.3, 46], L.k); sh(V(0, 0, -135), 18); }, [[0, 'whoosh_soft', .4], [.2, 'cloth', .3]]);
// 45 «Die andere Seite verlässt die Stadt.»: conejos con maletas caminan tristes hacia la salida del pueblo
shot(wt('Die', 1, 49.2), 'R', null, L => { strasse(L, { noPF: true }); const dz = L.lt * 4; hasenAt(L, grid(9, -18, 30 + dz, 4, 5, 3, 0, .8, 11).map(p => [p[0], p[1], .05]), 'walk', { pose: { face: { eyes: 'sad', mouth: 'frown' } } });
  cm([-14, 5, 70 + dz, -12, 3, 36 + dz, 46], [-12, 4.5, 66 + dz, -12, 3, 36 + dz, 46], L.k); sh(V(-12, 0, 40), 30); }, [[0, 'steps', .4], [.3, 'murmur', .3]]);
// 46 «Für immer.“»: zoom lento a mi cara en la puerta
shot(wt('Für'), 'Z', 'slow', L => { strasse(L, { noGiants: true }); put(ich, 0, 0, -137, 0); actuar(ich, L.lt, [[0, 'hug_self']], { T: L.T }); cara(ich, L.T, { expr: 'cry', mouth: 'frown' }); tears(ich, L.T);
  onFace(ich, 5, .1, 0, 40, L.k, 3.6); sh(V(0, 0, -137), 16); }, [[0, 'riser', .35]]);
// 47 «Das Problem:»: yo con las manos en la cabeza, sudando; la línea a mis pies
shot(wt('Das', 1, 51.5), 'B', null, L => { strasse(L); put(ich, 0, 0, -126, 0); actuar(ich, L.lt, [[0, 'hands_head']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace_wide' }); sweat(ich, L.T, 2);
  orb(L.k, V(0, 4, -126), null, [16, .5, -.1, 46], [13, .2, -.05, 46]); sh(V(0, 0, -126), 20); }, [[0, 'braam', .35], [.1, 'gulp_nervous', .4]]);
// 48 «Meine Oma wohnt links.»: mi abuela entre los conejos, con una zanahoria en la mano, saluda
shot(wt('Meine', 1, 52), 'I', null, L => { strasse(L, { noGiants: true }); put(oma, -22, 0, 40, PI / 2 - .2); actuar(oma, L.lt, [[0, 'wave']], { T: L.T }); grin(oma, L.T);
  POST.push(() => { oma.root.updateMatrixWorld(true); attach(KAR, oma.aL.hand, [0, -.6, .3], [.3, 0, 0], .9); });
  hasenAt(L, [[-26, 36, PI / 2 + .3], [-25, 44, PI / 2 + .6], [-19, 46, .6]], 'clasp');
  orb(L.k, V(-22, 3.6, 39.5), null, [18, 1.15, .1, 44], [15, .95, .08, 44]); sh(V(-22, 0, 40), 24); }, [[0, 'iris_in', .4], [.3, 'cartoon_wave', .3]]);
// 49 «Und mein bester Freund Luca wohnt rechts.»: Luca baila con las patatas delante de la Pommesbude
shot(wt('Und', 1, 53.6), 'S', null, L => { strasse(L, { noGiants: true }); put(luca, 22, 0, 32, -PI / 2 + .2); actuar(luca, 0, [[0, { aLx: 2.4 + Math.sin(L.T * 6.6) * .5, aRx: 2.4 - Math.sin(L.T * 6.6) * .5, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 6.6)) * .12 }]], { T: L.T }); laughF(luca, L.T);
  kartsAt(L, [[25, 26, -PI / 2 - .3], [26, 38, -PI / 2 - .6], [19, 39, -.6]], 'dance');
  orb(L.k, V(22, 4.2, 32), null, [21, -1.15, .1, 44], [18, -.95, .08, 44]); sh(V(22, 0, 32), 24); }, [[0, 'whoosh_soft', .4], [.3, 'steps', .3]]);
// 50 «In dieser Nacht konnte ich nicht schlafen,»: mi habitación de noche, yo con los ojos como platos
shot(wt('In', 1, 55.7), 'C', null, L => { zimmer(L, { night: true }); enBett(L); cara(ich, L.T, { expr: 'worried', eyes: 'wide', mouth: 'flat' });
  cm([ZIX + 3, 12, 6, ZIX, 3.8, -8, 44], [ZIX + 2, 10, 1, ZIX, 3.8, -8.5, 44], L.k); sh(V(ZIX, 0, -6), 16); }, [[0, 'crickets', .4], [.3, 'clock_tick', .3]]);
// 51 «denn die halbe Stadt würde verschwinden.»: la calle de noche desde lo alto: la mitad izquierda se apaga ventana a ventana
shot(wt('denn', 1, 57.4), 'F', null, L => { strasse(L, { night: true }); sun.intensity = .35; hemi.intensity = .45; TINT = 'rgba(10,14,60,.38)'; herds(L, { z0: 40, z1: -118, hMode: 'still', kMode: 'still' }); setLights(1.6 * (1 - .6 * L.k));
  cm([0, 80, 60, 0, 0, -60, 46], [0, 72, 30, 0, 0, -80, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'wind', .4], [.4, 'owl', .3]]);
// ---------- c: el viernes en la línea y la JBL (59 – 94 s) ----------
// JBL en mi mano derecha; los radiadores laten
function jblEnMano(T, on = 1, s = 1) { POST.push(() => { ich.root.updateMatrixWorld(true); attach(JBL, ich.aR.hand, [0, -.7, .5], [0, 0, 0], s); const p = 1 + on * Math.abs(Math.sin(T * 13)) * .35; JBL.userData.pas.forEach(m => m.scale.set(p, 1, p)); }); }
// 52 «Freitag.»: golpe de zoom: la calle por la mañana, todos llegan a la línea
shot(wt('Freitag', 1, 58), 'Z', 'punch', L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 + 6 * (1 - L.k) });
  badge('gold', 'FREITAG', W * .5, H * .22, clamp(L.lt / .2), 1, 1);
  cm([0, 70, 70, 0, 0, -60, 46], [0, 62, 50, 0, 0, -70, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'zoom_in', .4], [.2, 'murmur', .4]]);
// 53 «Alle standen an der Linie.»: a ras de suelo sobre la línea: conejos a la izquierda y patatas a la derecha, punta con punta
shot(wt('Alle', 1, 59.5), 'S', null, L => { strasse(L, { morning: true }); hasenAt(L, grid(10, -2.6, 0, -3.4, -5, 2, PI / 2, .3, 21), 'clasp'); kartsAt(L, grid(10, 2.6, 0, 3.6, -5, 2, -PI / 2, .3, 22), 'idle');
  cm([0, 2.2, 14, 0, 2, -20, 50], [0, 2.6, 8, 0, 2.2, -24, 50], L.k); sh(V(0, 0, -6), 30); }, [[0, 'steps', .4], [.3, 'cloth', .3]]);
// 54 «Zweitausend Hasen.»: la mitad izquierda desde arriba: un mar de conejos
shot(wt('Zweitausend'), 'W', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 });
  badge('gold', '2.000', W * .5, H * .25, clamp(L.lt / .2), 1, 1.3);
  cm([-16, 46, 30, -10, 0, -40, 48], [-14, 40, 10, -10, 0, -50, 48], L.k); sh(V(-10, 0, -30), 90); }, [[0, 'whoosh', .4], [.1, 'cash_reg', .35]]);
// 55 «Zweitausend Kartoffeln.»: la mitad derecha: un mar de patatas
shot(wt('Zweitausend', 2), 'R', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 });
  badge('red', '2.000', W * .5, H * .25, clamp(L.lt / .2), 1, 1.3);
  cm([16, 46, 30, 10, 0, -40, 48], [14, 40, 10, 10, 0, -50, 48], L.k); sh(V(10, 0, -30), 90); }, [[0, 'whoosh_soft', .4], [.1, 'cash_reg', .35]]);
// 56 «Petryk!» (audio original): Petryk grita a cámara, las orejas de los conejos se doblan
shot(wt('Petryk', 1, 64), 'C', 'punch', L => { strasse(L, { morning: true, noPF: true }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-58, 54, -190), null, [46, .4, -.05, 48], [40, .42, -.08, 48]); sh(V(-58, 0, -190), 90); }, [[0, 'impact', .4]]);
// 57 «Petryk hat sich runtergebeugt.»: Petryk se inclina sobre los tejados; su cara gigante encima de la calle
shot(wt('Petryk', 1, 64.5), 'F', null, L => { strasse(L, { morning: true, noPF: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: easeInOut(clamp(L.lt / .9)) } }); herds(L, { z0: 40, z1: -110 });
  cm([12, 30, -48, -38, 38, -186, 44], [8, 28, -70, -38, 36, -186, 44], L.k); sh(V(-30, 0, -150), 100); }, [[0, 'creak', .4], [.3, 'whoosh_soft', .4]]);
// 58 «Papa Frita hat sich runtergebeugt.»: Papa Frita también se inclina desde la derecha
shot(wt('Papa', 1, 66.4), 'I', null, L => { strasse(L, { morning: true, noPet: true, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: easeInOut(clamp(L.lt / .9)) } }); herds(L, { z0: 40, z1: -110 });
  cm([-12, 30, -48, 38, 30, -186, 44], [-8, 28, -70, 38, 28, -186, 44], L.k); sh(V(30, 0, -150), 100); }, [[0, 'creak', .4], [.3, 'whoosh_soft', .4]]);
// 59 «Keiner hat einen Ton gesagt.»: silencio: travelling lento por la línea, todos quietos, los dos gigantes inclinados encima
shot(wt('Keiner'), 'S', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); herds(L, { z0: 40, z1: -110, hMode: 'still', kMode: 'still' });
  put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  cm([0, 30, -20, 0, 24, -160, 60], [0, 27, -40, 0, 24, -160, 60], L.k, x => x); sh(V(0, 0, -110), 100); }, [[0, 'crickets', .5], [.6, 'wind', .3]]);
// 60 «Dann sagte der Bürgermeister:»: el alcalde sube a un cajón junto a la línea
shot(wt('Dann', 1, 70.5), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); show(KISTE, 5, 0, -114, .3, 1.2); put(wendt, 5, 1.95, -114, -.5); actuar(wendt, L.lt, [[0, 'cross']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'smug');
  hasenAt(L, [[-6, -104, .6], [-9, -108, .8]], 'clasp'); kartsAt(L, [[11, -104, -.4], [13, -109, -.6]], 'idle');
  orb(L.k, V(4, 5.5, -112), null, [24, -.35, .12, 44], [20, -.15, .1, 44]); sh(V(4, 0, -112), 30); }, [[0, 'whoosh', .4], [.2, 'steps_heavy', .3]]);
// 61 «„Entscheide dich.“»: zoom lento a su cara mientras me señala
shot(wt('Entscheide', 1, 72), 'Z', 'slow', L => { strasse(L, { morning: true, noGiants: true }); show(KISTE, 5, 0, -114, .3, 1.2); put(wendt, 5, 1.95, -114, -.5); actuar(wendt, L.lt, [[0, 'point']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'angry');
  onFace(wendt, 5.5, .1, 0, 40, L.k, 3.8); sh(V(5, 0, -114), 20); }, [[0, 'riser', .4], [.85, 'braam', .4]]);
// 62 «Ich habe den Mund aufgemacht»: primer plano: abro la boca...
shot(wt('Ich', 1, 73), 'W', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); put(ich, 0, 0, -112, 0); actuar(ich, L.lt, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: L.k > .4 ? 'o' : 'flat' });
  onFace(ich, 5, .1, .15, 40, L.k, 4.2); sh(V(0, 0, -112), 20); }, [[0, 'gulp_nervous', .5]]);
// 63 «… und nichts gesagt.»: la cámara se aleja: yo pequeñito en la línea, todos mirándome, grillos
shot(wt('und', 1, 74.4), 'C', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); herds(L, { z0: 40, z1: -100, hMode: 'still', kMode: 'still' });
  put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'o' });
  cm([0, 7, -100, 0, 4, -112, 44], [0, 26, -78, 0, 8, -116, 50], L.k); sh(V(0, 0, -110), 60); }, [[0, 'crickets', .5], [.5, 'cough', .2]]);
// 64 «Stattdessen habe ich meine JBL-Box rausgeholt,»: saco del bolsillo de la sudadera un altavoz naranja
shot(wt('Stattdessen'), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); const up = easeOut(clamp((L.T - wt('JBL')) / .5));
  actuar(ich, 0, [[0, { aRx: lerp(.3, 1.6, up), aRe: lerp(1.2, .3, up), aLz: .15 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', eyes: 'half', mouth: 'smirk' }); jblEnMano(L.T, 0, .45);
  onBody(ich, 13, .25, .1, 42, L.k, 10.5, .15, 3.4); sh(V(0, 0, -112), 20); }, [[0, 'zip', .4], [1.0, 'cloth', .4], [1.3, 'swipe', .3]]);
// 65 «klein,»: el altavoz de cerca, en mis dos manos, diminuto
shot(wt('klein'), 'I', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aLx: 1.25, aRx: 1.25, aLz: -.32, aRz: -.32, aLe: .4, aRe: .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', eyes: 'half', mouth: 'smirk' });
  show(JBL, 0, 3.7, -109.9, 0, .5); badge('gold', 'KLEIN', W * .5, H * .17, clamp(L.lt / .15), 1, .8);
  orb(L.k, V(0, 4.1, -111), null, [8.5, .15, .06, 44], [7, .05, .04, 44]); sh(V(0, 0, -112), 20); }, [[0, 'pop', .5]]);
// 66 «aber unfassbar laut,»: subo la JBL, revienta: anillos de sonido, todos se tapan las orejas
shot(wt('aber', 1, 78.5), 'Z', 'punch', L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aRx: 2.9, aRe: .1, aLz: .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'grin', eyes: 'happy', mouth: 'grin' }); jblEnMano(L.T, 1, .5); SHAKE = .6;
  hasenAt(L, [[-6, -104, .7], [-8, -109, .9]], 'shock'); kartsAt(L, [[6, -104, -.6], [8, -109, -.9]], 'shock');
  POST.push(() => shoutRings({ head: JBL, spec: { scale: 2.6 } }, 1, 0));
  orb(L.k, V(0, 5.5, -110), null, [22, 0, -.05, 50], [18, 0, -.08, 50]); sh(V(0, 0, -110), 24); }, [[0, 'bass_drop', .5], [.05, 'impact', .4]]);
// 67 «und Papa Frita abgespielt.»: de la JBL salen notas; las patatas giran la cabeza
shot(wt('und', 1, 79.5), 'F', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aRx: 2.9, aRe: .1, aLz: .4 }]], { T: L.T }); grin(ich, L.T); jblEnMano(L.T, 1, .5);
  kartsAt(L, grid(6, 5, -102, 3.6, -5, 2, -PI / 2 - .5, .4, 24), 'dance');
  POST.push(() => notes(JBL.getWorldPosition(V(0, 0, 0)), L.T, 7, 1));
  orb(L.k, V(2, 5, -110), null, [22, -.25, .05, 48], [19, -.4, .05, 48]); sh(V(2, 0, -110), 24); }, [[0, 'music_box', .3], [.2, 'sparkle', .4]]);
// 68 «Papa Fritas,» (canción original): las patatas bailan sincronizadas
shot(wt('Papa', 1, 81), 'W', null, L => { strasse(L, { morning: true, noGiants: true }); kartsAt(L, grid(9, 4, -98, 3.4, -4.4, 3, -PI / 2 - .3, .3, 25), 'dance', { sync: true }); confRain(V(8, 0, -104), L.T, 40, 14, 14, 12);
  orb(L.k, V(8, 3, -103), null, [19, -.9, .2, 46], [16, -1.2, .15, 46]); sh(V(8, 0, -104), 24); }, [[0, 'whoosh', .3], [.2, 'crowd_cheer', .3]]);
// 69 «Papa Papa Fritas,»: Papa Frita gigante bailando
shot(wt('Papa', 1, 82.2), 'R', null, L => { strasse(L, { morning: true, noPet: true, pfMode: 'dance' }); herds(L, { z0: 40, z1: -110, kMode: 'dance' }); notes(V(58, 52, -190), L.T, 6, 1.2);
  cm([8, 64, -88, 56, 34, -190, 50], [16, 56, -104, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'thud', .4], [.5, 'thud', .4]]);
// 70 «una, dos!»: Luca baila con las patatas, lluvia de confeti
shot(wt('una'), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); put(luca, 5, 0, -104, -.3); actuar(luca, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 7) * .5, aRx: 2.6 - Math.sin(L.T * 7) * .5, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 7)) * .15 }]], { T: L.T }); laughF(luca, L.T);
  kartsAt(L, [[9, -102, -.6], [1.5, -100, .3], [8, -108, -.4]], 'dance', { sync: true }); confetti(V(5, 6, -104), L.t0, L.T, 70, 1);
  orb(L.k, V(5, 4.2, -104), null, [17, -.1, .12, 44], [14, .1, .1, 44]); sh(V(5, 0, -104), 22); }, [[0, 'confetti', .5], [.1, 'party_horn', .4]]);
// 71 «Natürlich haben alle Kartoffeln getanzt.»: desde arriba, toda la mitad derecha bailando
shot(wt('Natürlich'), 'S', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, kMode: 'dance', hMode: 'still' }); notes(V(20, 10, -40), L.T, 5, 1);
  cm([24, 50, 40, 10, 0, -40, 48], [22, 44, 20, 10, 0, -50, 48], L.k); sh(V(10, 0, -30), 90); }, [[0, 'crowd_cheer', .4], [.3, 'steps', .3]]);
// 72 «Aber dann hat der Boden gewackelt.»: todo tiembla: farolas, banderines, yo me agarro
shot(wt('Aber', 1, 86.5), 'C', null, L => { strasse(L, { morning: true, noGiants: true }); SHAKE = 1; put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { ...GEST.brace, lean: Math.sin(L.T * 14) * .15 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' }); jblEnMano(L.T, 1, .5);
  hasenAt(L, [[-6, -104, .7], [-8, -109, .9]], 'shock'); kartsAt(L, [[6, -104, -.6], [8, -109, -.9]], 'shock');
  orb(L.k, V(0, 4.5, -108), null, [20, .2, .1, 46], [17, -.1, .08, 46]); sh(V(0, 0, -108), 24); }, [[0, 'rumble', .5], [.2, 'thud', .5], [.6, 'thud', .4]]);
// 73 «Petryk!» (original): Petryk gigante grita
shot(wt('Petryk', 1, 88), 'Z', 'punch', L => { strasse(L, { morning: true, noPF: true }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-58, 50, -190), null, [52, .3, 0, 48], [46, .34, -.03, 48]); sh(V(-58, 0, -190), 90); }, [[0, 'impact', .4]]);
// 74 «Petryk hat auch getanzt.»: Petryk baila al ritmo, la tierra salta, los conejos boquiabiertos
shot(wt('Petryk', 1, 88.8), 'W', null, L => { strasse(L, { morning: true, noPF: true, petMode: 'dance' }); herds(L, { z0: 40, z1: -110, hMode: 'jump' }); SHAKE = .5; dust(V(-58, 0, -178), L.t0, L.T, 10, 3);
  cm([-8, 64, -88, -56, 40, -190, 50], [-16, 56, -104, -58, 44, -190, 50], L.k); sh(V(-58, 0, -190), 90); }, [[0, 'thud', .5], [.4, 'crowd_gasp', .4], [.7, 'thud', .5]]);
// 75 «Meine Oma hat vor Schreck»: mi abuela, sorprendida, las manos en la cara
shot(wt('Meine', 1, 90), 'I', null, L => { strasse(L, { morning: true, noGiants: true }); put(oma, -5, 0, -104, .5); actuar(oma, L.lt, [[0, 'shock']], { T: L.T }); cara(oma, L.T, { expr: 'shock', mouth: 'scream' });
  POST.push(() => { oma.root.updateMatrixWorld(true); attach(KAR, oma.aL.hand, [0, -.6, .3], [.3, 0, 0], .9); });
  hasenAt(L, [[-9, -102, .8], [-8, -109, .9]], 'shock');
  onBody(oma, 12, .5, .1, 42, L.k, 9.5, .35, 3.2); sh(V(-5, 0, -104), 20); }, [[0, 'gasp', .5], [.1, 'whoosh_soft', .3]]);
// 76 «ihre Karotte fallen lassen.»: cámara lenta: la zanahoria cae y rebota en la línea
shot(wt('ihre'), 'Z', 'slow', L => { strasse(L, { morning: true, noGiants: true }); put(oma, -5, 0, -104, .5); actuar(oma, 0, [[0, { aLx: .9, aLe: .2, aRx: .4 }]], { T: L.T }); cara(oma, L.T, { expr: 'shock', mouth: 'o' });
  const f = clamp(L.lt / (L.d * .8)), y = Math.max(.35, lerp(3.3, .35, f * f) + (f > .92 ? Math.sin((f - .92) * 40) * .2 : 0)); show(KAR, lerp(-4.2, -3.2, f), y, lerp(-103, -102.6, f), 0, 1.1); KAR.rotation.set(f * 3.5, 0, f * 1.4);
  cm([-1, 1.3, -96, -3.6, .9, -103, 44], [-1.5, 1.1, -97, -3.4, .7, -103, 44], L.k); sh(V(-4, 0, -103), 16); }, [[0, 'riser', .35], [.9, 'thud', .5]]);
// 77 «Petryk!» (original): un conejito pequeño grita «Petryk!»
shot(wt('Petryk', 1, 93), 'C', 'punch', L => { strasse(L, { morning: true, noGiants: true }); hasenAt(L, [[-4, -100, .4]], 'shout', { sync: true, from: 5, s: .6 }); shoutRings(HASEN[5], shoutK(L.T));
  orb(L.k, V(-4, 3.6, -100), null, [9, .4, .05, 44], [7.5, .45, .03, 44]); sh(V(-4, 0, -100), 14); }, [[0, 'pop', .4]]);
// ---------- d: el giro, la fiesta y el nuevo vecino (94 – 119,8 s) ----------
// 78 «Wirklich?»: mi cara de incredulidad
shot(wt('Wirklich'), 'Z', 'punch', L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  onFace(ich, 4.6, .1, -.2, 40, L.k, 4); sh(V(0, 0, -112), 18); }, [[0, 'record_scratch', .45]]);
// 79 «Denn wie sich herausstellte,»: yo pensando, la mano en la barbilla; los conejitos a mi lado
shot(wt('Denn', 1, 94.5), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, .2); actuar(ich, L.lt, [[0, 'think']], { T: L.T }); cara(ich, L.T, { expr: 'sus', mouth: 'flat' });
  hasenAt(L, [[-4, -108, .5], [-6.5, -111, .7]], 'clasp');
  orb(L.k, V(-1.5, 4, -110), null, [16, -.3, .12, 44], [14, .1, .1, 44]); sh(V(-1, 0, -110), 20); }, [[0, 'whoosh_soft', .4], [.4, 'hmm', .3]]);
// 80 «hört Petryk nie auf „Petryk“.»: los conejos le gritan «Petryk!» y el gigante mira para otro lado, aburrido
shot(wt('hört'), 'W', null, L => { strasse(L, { morning: true, noPF: true, petRy: .9, petMode: 'idle', petPose: { headY: .6, face: { eyes: 'half', mouth: 'flat' } } }); hasenAt(L, [[-14, -112, -2.4], [-10, -115, -2.6], [-17, -117, -2.3]], 'shout');
  cm([-4, 6, -96, -40, 40, -186, 52], [-2, 5, -102, -40, 40, -186, 52], L.k); sh(V(-25, 0, -150), 90); }, [[0, 'shout_crowd', .35], [.6, 'yawn_m', .3]]);
// 81 «Er hört nur auf Papa Frita.»: suenan las notas: Petryk levanta las orejas y sonríe
shot(wt('Er', 1, 97.9), 'R', null, L => { strasse(L, { morning: true, noPF: true, petMode: 'cheer', petPose: { k: clamp(L.k * 2), face: { eyes: 'happy', mouth: 'grin' } } }); notes(V(-48, 52, -186), L.T, 6, 1.2);
  orb(L.k, V(-58, 52, -190), null, [62, .4, .02, 46], [54, .42, 0, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'music_box', .35], [.3, 'boing_metal', .3]]);
// 82 «Er ist über die Linie gestiegen.»: el pie gigante de Petryk pasa por encima de la línea roja, la cámara a ras de suelo
shot(wt('Er', 1, 99.3), 'C', null, L => { strasse(L, { morning: true, noGiants: true }); const x = lerp(-12, 8, L.k); putC(PET, x, 0, -70, PI / 2 - .8, GS * .5); PET.pose(L.T, { mode: 'walk', face: { eyes: 'happy', mouth: 'grin' } }); SHAKE = Math.abs(Math.sin(L.T * 6)) > .9 ? .6 : 0;
  cm([0, 1.2, -28, 0, 9, -70, 56], [0, 1.4, -34, 0, 12, -70, 56], L.k); sh(V(0, 0, -70), 50); }, [[0, 'steps_heavy', .5], [.4, 'thud', .5], [.8, 'crowd_gasp', .3]]);
// 83 «Dann die Hasen.»: los conejos cruzan la línea en fila, saltando
shot(wt('Dann', 1, 100.7), 'I', null, L => { strasse(L, { morning: true, noGiants: true }); hasenAt(L, grid(8, lerp(-9, 1, L.k), -60, 2.6, -4, 4, PI / 2, .5, 31), 'run');
  cm([2, 6, -40, -2, 2.5, -66, 46], [3, 5, -44, -1, 2.5, -66, 46], L.k); sh(V(-2, 0, -64), 30); }, [[0, 'boing_metal', .3], [.2, 'steps', .4]]);
// 84 «Dann die Kartoffeln.»: las patatas cruzan hacia la izquierda, bailando
shot(wt('Dann', 1, 101.5), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); kartsAt(L, grid(8, lerp(9, -1, L.k), -60, -2.8, -4, 4, -PI / 2, .5, 32), 'walk');
  cm([-2, 6, -40, 2, 2.5, -66, 46], [-3, 5, -44, 1, 2.5, -66, 46], L.k); sh(V(2, 0, -64), 30); }, [[0, 'steps', .4], [.3, 'pop', .3]]);
// 85 «Luca hat meine Oma umarmt.»: Luca abraza a mi abuela sobre la línea
shot(wt('Luca', 1, 102), 'W', null, L => { strasse(L, { morning: true, noGiants: true, noLine: L.k > 2 }); put(oma, -.75, 0, -100, .95); put(luca, .75, 0, -100, -.95);
  const hug = { aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: .6, aRe: .6 }; actuar(oma, 0, [[0, hug]], { T: L.T }); actuar(luca, 0, [[0, { ...hug, crouch: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); laughF(luca, L.T);
  orb(L.k, V(0, 4, -100), null, [13, .1, .1, 44], [11, -.1, .08, 44]); sh(V(0, 0, -100), 18); }, [[0, 'cloth', .5], [.3, 'awww', .3]]);
// 86 «Und meine Oma hat eine Kartoffel umarmt.»: mi abuela abraza a una patata, que sonríe con los mofletes rojos
shot(wt('Und', 1, 104.2), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); put(oma, -1.2, 0, -100, PI / 2); actuar(oma, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: .5, aRe: .5 }]], { T: L.T }); cara(oma, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' });
  kartsAt(L, [[1, -100, -PI / 2]], 'hug', { from: 3, s: .85 });
  orb(L.k, V(0, 3.6, -100), null, [12, .9, .12, 44], [10, .7, .1, 44]); sh(V(0, 0, -100), 18); }, [[0, 'pop', .4], [.3, 'sparkle', .4]]);
// 87 «Jetzt ist die Linie weg.»: golpe de zoom: la calle sin línea, todo mezclado
shot(wt('Jetzt'), 'Z', 'punch', L => { strasse(L, { morning: true, noLine: true }); herds(L, { z0: 40, z1: -110, mix: .5, hMode: 'dance', kMode: 'dance' });
  cm([0, 60, 60, 0, 0, -50, 46], [0, 52, 40, 0, 0, -60, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'zoom_in', .4], [.2, 'crowd_cheer', .4]]);
// 88 «Kein Links, kein Rechts.»: conejos y patatas mezclados bailando juntos; carteles tachados
shot(wt('Kein', 1, 107), 'F', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); const P = grid(12, -7, -96, 3.4, -4, 5, 0, 1.4, 33);
  hasenAt(L, P.filter((_, i) => i % 2 === 0).map(p => [p[0], p[1], p[2] + .3]), 'dance'); kartsAt(L, P.filter((_, i) => i % 2).map(p => [p[0], p[1], p[2] - .3]), 'dance', { from: 6 });
  badge('red', 'LINKS', W * .3, H * .2, clamp(L.lt / .15), 1, .8); badge('red', 'RECHTS', W * .7, H * .2, clamp((L.T - wt('kein', 2, 107)) / .15), 1, .8);
  FX2D.push(c => { c.save(); c.strokeStyle = '#e8141e'; c.lineWidth = 16; c.lineCap = 'round'; const X = (x, k) => { if (k <= 0) return; c.beginPath(); c.moveTo(x - 140, H * .2 - 50); c.lineTo(x - 140 + 280 * clamp(k), H * .2 - 50 + 100 * clamp(k)); c.stroke(); }; X(W * .3, (L.lt - .2) / .2); X(W * .7, (L.T - wt('kein', 2, 107) - .2) / .2); c.restore(); });
  orb(L.k, V(0, 3.5, -100), null, [24, .25, .2, 46], [20, -.2, .16, 46]); sh(V(0, 0, -100), 30); }, [[0, 'flash_pop', .4], [.3, 'swipe', .3], [.95, 'swipe', .3]]);
// 89 «Nur noch eine riesige Tanzfläche.»: la calle de discoteca: luces de colores, bola de espejos, confeti, los gigantes bailan
shot(wt('Nur', 1, 109), 'C', null, L => { strasse(L, { dusk: true, noLine: true, disco: true, petMode: 'dance', pfMode: 'dance' }); setLights(1.4); herds(L, { z0: 40, z1: -110, mix: .5, hMode: 'dance', kMode: 'dance' }); confRain(V(0, 0, -40), L.T, 90, 40, 80, 30);
  cm([0, 40, 50, 0, 10, -80, 54], [0, 34, 30, 0, 12, -90, 54], L.k); sh(V(0, 0, -50), 120); }, [[0, 'party_horn', .4], [.2, 'crowd_cheer', .4], [.5, 'confetti', .4]]);
// 90 «Und mein Haus steht genau in der Mitte.»: mi casa en medio de la fiesta, la cámara sube
shot(wt('Und', 1, 111), 'W', null, L => { strasse(L, { dusk: true, noLine: true, disco: true, petMode: 'dance', pfMode: 'dance' }); setLights(1.4); herds(L, { z0: 20, z1: -118, mix: .5, hMode: 'dance', kMode: 'dance' }); confRain(V(0, 0, -120), L.T, 60, 40, 40, 30);
  cm([0, 16, -88, 0, 10, -146, 50], [0, 30, -84, 0, 12, -146, 50], L.k); sh(V(0, 0, -130), 80); }, [[0, 'whoosh_up', .4], [.4, 'crowd_cheer', .3]]);
// 91 «Seit Freitag habe ich nicht mehr geschlafen.»: en la cama de noche, ojeras, la almohada sobre la cabeza; luces de colores por las ventanas
shot(wt('Seit', 1, 112), 'I', null, L => { zimmer(L, { night: true }); enBett(L, { aLx: 2.8, aRx: 2.8, aLe: 1.6, aRe: 1.6 }); cara(ich, L.T, { expr: 'worried', eyes: 'half', mouth: 'grimace' });
  const cc = [0xff4a8a, 0x3ad8ff, 0xffd23f, 0x8aff4a][Math.floor(L.T * 4) % 4]; ZI.WIN.forEach(w => { w.sky.material.emissive.setHex(cc); });
  notes(V(ZIX, 9.5, -13.4), L.T, 6, .8);
  cm([ZIX + 3, 11, 4, ZIX, 4, -7, 44], [ZIX + 2, 9.5, 0, ZIX, 4, -7.5, 44], L.k); sh(V(ZIX, 0, -6), 16); }, [[0, 'yawn_m', .4], [.4, 'bass_drop', .2]]);
// 92 «Aber heute Morgen»: amanecer: la calle vacía y tranquila tras la fiesta, la cámara pasa por encima de mi casa
shot(wt('Aber', 1, 114.5), 'S', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); confRain(V(0, 0, -120), L.T * .2, 30, 30, 30, 1);
  cm([0, 9, -50, 0, 20, -160, 52], [0, 13, -78, 0, 22, -160, 52], L.k); sh(V(0, 0, -160), 60); }, [[0, 'birds', .5], [.3, 'whoosh_soft', .3]]);
// 93 «ist hinter meinem Haus ein neuer Nachbar eingezogen.»: detrás de mi casa: camión de mudanza y cajas; un conejo morado de ojos rojos lleva una caja
shot(wt('ist', 1, 115.4), 'R', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); const z = lerp(-200, -196, L.k); putC(NEU, 6, 0, z, -.4, .9); NEU.pose(L.T, { mode: 'walk', face: { eyes: 'half', mouth: 'smile' } }); show(KISTE, 6 - .4 * Math.sin(.4) * 0, 2.6, z + 1.6, -.4, .7);
  cm([-6, 7, -172, 6, 3.5, -198, 46], [-5, 6.5, -176, 6, 3.5, -198, 46], L.k); sh(V(4, 0, -196), 30); }, [[0, 'truck_door', .4], [.2, 'steps', .3], [.6, 'box_drop', .3]]);
// 94 «Und er sagt nur ein einziges Wort.»: zoom lento a su cara: sonrisa chulesca, ojos rojos, abre la boca
shot(wt('Und', 1, 117.9), 'Z', 'slow', L => { strasse(L, { morning: true, noLine: true, noGiants: true }); putC(NEU, 6, 0, -196, -.35, .9); const o = L.k > .85;
  NEU.pose(L.T, { mode: 'idle', face: { eyes: o ? 'wide' : 'half', mouth: o ? 'o' : 'smile' }, tilt: .1 });
  POST.push(() => { const h = NEU.head.getWorldPosition(V(0, 0, 0)); cam([h.x - 2.2, h.y + .2, h.z + lerp(9, 5.5, easeIn(L.k))], [h.x, h.y - .3, h.z], 40); }); sh(V(6, 0, -196), 20); }, [[0, 'riser', .45], [1.65, 'braam', .5]]);
// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Bungee (de bloques, como el mundo) con Chewy para la etiqueta. Fondo con textura: calle de adoquín y cielo de verdad.
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.35; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 3); c.restore(); }
function arrowTo(x0, y0, x1, y1, col) { const c = octx; c.save(); c.strokeStyle = '#111'; c.lineWidth = 30; c.lineCap = 'round'; const a = Math.atan2(y1 - y0, x1 - x0); const seg = () => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 40, (y0 + y1) / 2 - 60, x1, y1); c.stroke(); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 50 * Math.cos(a - .5), y1 - 50 * Math.sin(a - .5)); c.moveTo(x1, y1); c.lineTo(x1 - 50 * Math.cos(a + .5), y1 - 50 * Math.sin(a + .5)); c.stroke(); };
  seg(); c.strokeStyle = col; c.lineWidth = 16; seg(); c.restore(); }
function finishCover() { while (POST.length) POST.shift()(); clearFaces(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: de día: la calle con la línea roja hasta mi casa partida; Petryk grita a la izquierda, Papa Frita baila a la derecha; yo en medio con las manos en la cabeza. «IN DIESER STADT · LINKS ODER RECHTS?»
// 2: atardecer de fiesta: yo levanto la JBL encima de la línea, los dos gigantes inclinados hacia mí. «IN DIESER STADT · 1 JBL-BOX GEGEN 2 RIESEN»
window.renderCover = async v => { for (const f of ['Bungee', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 64.4, L = { T, lt: .5, k: .5, t0: 64, t1: 65, d: 1 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { strasse(L, { pet: [-32, 0, -150], petRy: .45, petS: GS * .78, pf: [32, 0, -150], pfRy: -.45, pfS: GS * .82, pfMode: 'dance' }); PET.pose(T, { mode: 'shout', j: 1 }); herds(L, { z0: -70, z1: -118, gap: 3.5 });
    hasenAt(L, [[-9, -40, .5], [-12.5, -46, .6], [-8, -52, .7], [-14, -56, .5], [-10.5, -62, .6]], 'shout', { pose: {} }); kartsAt(L, [[9, -40, -.5], [12.5, -46, -.6], [8, -52, -.7], [14, -56, -.5], [10.5, -62, -.6]], 'dance');
    const me = put(ich, 0, 0, -38, 0); actuar(me, 0, [[0, 'hands_head']], { T }); cara(me, T, { expr: 'shock', eyes: 'wide', mouth: 'scream', noBlink: 1 });
    cam([0, 8, -16], [0, 15, -120], 62); sh(V(0, 0, -80), 130); FACES.push(me);
    finishCover(); shoutRings(PET, 1); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .16, 88, 'Bungee', ['#ffffff', '#ffe9c8'], '#1a0e00', 22, -.02);
    strokeTxt('LINKS', W * .25, H * .245, 104, 'Bungee', ['#ffb15a', '#f06a10'], '#2a1000', 22, -.05, W * .36); strokeTxt('oder', W * .5, H * .25, 70, 'Chewy', '#ffffff', '#111', 14, 0); strokeTxt('RECHTS?', W * .76, H * .245, 104, 'Bungee', ['#fff27a', '#f2b81a'], '#2a1800', 22, .05, W * .4);
    tagBox('…und ich wohne genau auf der Linie', W / 2, H * .86, 56, '#e8141e', '#ffffff', -.02);
  } else { strasse(L, { dusk: true, disco: true, noBunt: true, pet: [-21, 0, -150], petS: GS * .7, pfS: GS * .82, petRy: .45, petMode: 'cheer', petPose: { k: 1, face: { eyes: 'happy', mouth: 'grin' } }, pf: [24, 0, -150], pfRy: -PI / 2 + .5, pfMode: 'lean', pfPose: { k: .45 } }); setLights(1.4); herds(L, { z0: -80, z1: -118, gap: 3.5, mix: .2, hMode: 'dance', kMode: 'dance' });
    hasenAt(L, [[-9, -52, .5], [-12.5, -58, .6], [-8, -64, .7]], 'shock'); kartsAt(L, [[9, -52, -.5], [12.5, -58, -.6], [8, -64, -.7]], 'dance');
    const me = put(ich, 0, 0, -50, 0); actuar(me, 0, [[0, { aRx: 2.95, aRe: .05, aLz: .5, aLx: .3 }]], { T }); cara(me, T, { expr: 'grin', eyes: 'happy', mouth: 'grin', noBlink: 1 }); FACES.push(me);
    POST.push(() => { me.root.updateMatrixWorld(true); attach(JBL, me.aR.hand, [0, -.7, .5], [0, 0, 0], .45); }); confRain(V(0, 0, -60), 3, 70, 30, 30, 26);
    cam([0, 8, -28], [0, 15, -130], 62); sh(V(0, 0, -90), 120);
    finishCover(); notes(JBL.getWorldPosition(V(0, 0, 0)), 1.3, 7, 1.3); FX2D.forEach(f => f(octx)); FX2D.length = 0;
    strokeTxt('IN DIESER STADT', W / 2, H * .16, 88, 'Bungee', ['#ffffff', '#ffe0f0'], '#2a0020', 22, -.02);
    strokeTxt('PETRYK ODER', W / 2, H * .235, 104, 'Bungee', ['#ffb15a', '#f06a10'], '#2a1000', 22, .02); strokeTxt('PAPA FRITA?', W / 2, H * .3, 112, 'Bungee', ['#fff27a', '#f2b81a'], '#2a1800', 22, -.02);
    tagBox('Ich hatte eine bessere Idee', W / 2, H * .86, 56, '#ffffff', '#1a1a3a', .02); } };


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
window.DBG = { oma, ich, PET, PF, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
