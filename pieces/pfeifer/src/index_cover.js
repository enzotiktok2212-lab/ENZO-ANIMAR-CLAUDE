// PFEIFER — «Wenn du ein lautes Pfeifen hörst, bist du sicher.» (El Silbón)
// Hohenmoor: pueblo de casas de caña en un pantano con niebla; escuela, cabaña de la leyenda y cuarto de la abuela. Gigante con rig propio (silbon.js).
// Motor de HAARE/WEIHNACHT (HDRI, nubes, PBR, AO). Mundo en pfwelt.js, reparto en pfvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, pbrMat } from '../recursos/recursos.js';
import { UPD, LIT, WT, dorf, moor, schule, legende, stube, buch, laterne, nesseln, glow, brass, iron, G, shade, tube, schilf, note, leafG } from './pfwelt.js';
import { makeSilbon, sack, knochen, boneM } from './silbon.js';
import { makeJannis, makeOma, makeHarms, makeJunge, makeVater, makeAlte, makeHund, halsband } from './pfvolk.js';
import { makeBuerger } from './havolk.js';
import { maehne } from './maehne.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 105.3, U = W / 720;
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
let SUNV = V(-95, 120, 85); function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(SUNV); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const M2U = 3.95;
const NUBEN = await cloudLayer({ n: 34, y: 300, r: 900, size: [150, 300], opacity: .85 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['misty_pines', 'qwantani_sunset_puresky', 'qwantani_night_puresky', 'comfy_cafe', 'school_hall', 'winter_evening', 'fireplace']);
const ENVK = { day: ENV.misty_pines, eve: ENV.qwantani_sunset_puresky, night: ENV.qwantani_night_puresky, room: ENV.fireplace, school: ENV.school_hall, cold: ENV.winter_evening };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const AVG = {"clay_plaster": [0.1697, 0.1019, 0.0452], "stone_wall_04": [0.1698, 0.145, 0.126], "white_bricks": [0.2724, 0.2233, 0.157], "grey_roof_tiles": [0.1221, 0.109, 0.0737], "cobblestone_square": [0.2285, 0.1985, 0.1415], "patterned_cobblestone": [0.0835, 0.072, 0.0576], "gravel_road": [0.1918, 0.0985, 0.0511], "velour_velvet": [0.4205, 0.0267, 0.0621], "cobblestone_floor_08": [0.2956, 0.2689, 0.225], "leafy_grass": [0.3111, 0.2292, 0.101], "yellow_plaster": [0.2594, 0.1883, 0.0744], "rock_wall_08": [0.0847, 0.0712, 0.0568], "marble_tiles": [0.2646, 0.2224, 0.1699], "mossy_cobblestone": [0.1941, 0.1548, 0.0837], "square_pavers": [0.1048, 0.0454, 0.0336], "weathered_planks": [0.0804, 0.0571, 0.0435], "wood_table": [0.1273, 0.0517, 0.0216], "floral_jacquard": [0.0533, 0.0513, 0.06], "painted_plaster_wall": [0.4064, 0.3654, 0.3508], "herringbone_parquet": [0.2926, 0.1623, 0.0746], "red_slate_roof_tiles_01": [0.3197, 0.2811, 0.1587], "clay_roof_tiles": [0.1063, 0.0346, 0.0119], "white_stucco": [0.6842, 0.6517, 0.629], "mossy_rock": [0.1561, 0.1499, 0.0975], "thatch_roof_angled":[0.0910,0.0809,0.0682], "medieval_red_brick":[0.2254,0.1297,0.0848], "medieval_wood":[0.1798,0.1442,0.1133], "old_wood_floor":[0.0947,0.0663,0.0487], "wood_plank_wall":[0.0562,0.0330,0.0262], "park_dirt":[0.1931,0.1296,0.0472], "forest_ground_04":[0.1467,0.1029,0.0586], "snow_02":[0.3785,0.3779,0.3891], "sparse_grass":[0.0797,0.0477,0.0078], "grey_plaster":[0.2645,0.2416,0.1788], "bark_brown_01":[0.1805,0.1192,0.0427], "wood_shutter":[0.1881,0.0680,0.0191], "knitted_fleece":[0.0910,0.0707,0.0498], "kitchen_wood":[0.1632,0.1125,0.0690], "gingham_check":[.35,.2,.2]};
const pm_ = async (n, r, c, o = {}) => { const m = await pbrMat(n, r, { ...o }); const t = new THREE.Color(c), a = AVG[n]; m.color.setRGB(Math.min(6, t.r / a[0]), Math.min(6, t.g / a[1]), Math.min(6, t.b / a[2])); return m; };
const M = { moos: await pm_('forest_ground_04', 90, 0x6f7440), moos2: await pm_('sparse_grass', 14, 0x7f8448), pflaster: await pm_('cobblestone_floor_08', 3, 0x94866f, { repY: 38 }), stein: await pm_('stone_wall_04', 1, 0xa39a8c), ziegel: await pm_('medieval_red_brick', 1.4, 0xb8604a), putz: await pm_('white_stucco', 2, 0xf4ead2), putz2: await pm_('white_stucco', 4, 0xe8dcc4), balken: await pm_('medieval_wood', 1, 0x5a3c28), bretter: await pm_('weathered_planks', 1, 0x9a7a5a), holz: await pm_('kitchen_wood', 1, 0xa86f42), dielen: await pm_('old_wood_floor', 4, 0xa07650), reet: await pm_('thatch_roof_angled', 1.3, 0xb09a72), reetD: await pm_('thatch_roof_angled', 1, 0x8a7450), rinde: await pm_('bark_brown_01', 1, 0x6e5a48), birke: null, fels: await pm_('mossy_rock', 1, 0x86886e), schiefer: await pm_('red_slate_roof_tiles_01', 1, 0x4c5a70), schnee: await pm_('snow_02', 60, 0xdfe8f6), erde: await pm_('park_dirt', 12, 0x5a4632),
  wandS: await pm_('painted_plaster_wall', 4, 0xcfe0d4), wandO: await pm_('floral_jacquard', 3, 0x5a7f86), laden: await pm_('wood_shutter', 1, 0x2c6a5c), quilt: await pm_('gingham_check', 4, 0xc0555a), karo: await pm_('gingham_check', 3, 0xd88a80), teppich: await pm_('velour_velvet', 2, 0x9a3440), kachel: null,
  haut: await pm_('bark_brown_01', 1, 0xb3a88e, { roughness: .8 }), hautD: await pm_('bark_brown_01', 1, 0x7d6f58), mantel: await pm_('knitted_fleece', 2, 0x46503a), mantelD: await pm_('knitted_fleece', 1.5, 0x5a4a34), hose: await pm_('knitted_fleece', 2, 0x3a342e), filz: await pm_('knitted_fleece', 2, 0x54402c) };
for (const k of ['mantel', 'mantelD', 'hose', 'filz']) M[k].side = THREE.DoubleSide;
M.birke = mat(0xffffff, { roughness: .8, map: canvasTex(128, 512, (c, w, h) => { c.fillStyle = '#e9e4d8'; c.fillRect(0, 0, w, h); const r = RNG(6); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(30,26,24,${.3 + r() * .6})`; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 26, 1.5 + r() * 5, 0, 0, 7); c.fill(); } }, true) });
{ const t = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#2f8a72' : '#37967e'; c.fillRect(x * 64, y * 64, 64, 64); c.strokeStyle = '#e8e0cc'; c.lineWidth = 4; c.strokeRect(x * 64, y * 64, 64, 64); c.strokeStyle = 'rgba(255,240,190,.75)'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 4; k++) c.ellipse(x * 64 + 32, y * 64 + 32, 18, 7, k * PI / 4, 0, 7); c.stroke(); } }, true); t.repeat.set(1, 2); M.kachel = mat(0xffffff, { map: t, roughness: .2 }); }
for (const k of ['dielen', 'holz']) { M[k].roughnessMap = null; M[k].roughness = .75; }
const DOX = 0, MOX = 3000, SCX = 4000, LEX = 5000, ZIX = 6000;
const DO = dorf(scene, DOX, M), MO = moor(scene, MOX, M), SC = schule(scene, SCX, M), LE = legende(scene, LEX, M), ZI = stube(scene, ZIX, M);
const SETS = { DO: DO.g, MO: MO.g, SC: SC.g, LE: LE.g, ZI: ZI.g }; for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const jan = makeJannis(scene), oma = makeOma(scene), harms = makeHarms(scene), junge = makeJunge(scene), vater = makeVater(scene), alte = makeAlte(scene), silbon = makeSilbon(scene, M);
kitFace(jan, 'kid'); kitFace(oma, 'girl'); kitFace(harms, 'girl'); kitFace(junge, 'kid'); kitFace(vater, 'plain'); kitFace(alte, 'plain');
const VOLK = Array.from({ length: 20 }, (_, i) => makeBuerger(scene, i)); VOLK.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'kid', 'hero'][i % 5]));
const KIND = Array.from({ length: 8 }, (_, i) => makeBuerger(scene, i % 5 === 1 ? i + 72 : i + 50, true)); KIND.forEach((c, i) => kitFace(c, ['kid', 'girl', 'hero'][i % 3]));
const kru = makeHund(scene, { scale: .42, fur: 0xfbf4e6, fur2: 0xc98242, fluffy: true, tag: true });
const HUNDE = [[.62, 0x8a5a34, 0x3a2416, 1, 0x2a6ad8], [.7, 0x2a2624, 0xa86a34, 0, 0xf0c030], [.56, 0xe8dcc8, 0x4a3a30, 0, 0x2a9a5a], [.66, 0xb8864a, 0x6a4424, 1, 0xd84a8a], [.5, 0x9aa0a8, 0x4a5058, 1, 0xf07a2a], [.74, 0x5a3a28, 0x2a1a12, 0, 0x8a4ad8]].map(([s, f, f2, sp, b]) => makeHund(scene, { scale: s, fur: f, fur2: f2, spitz: !!sp, band: b }));
const DOGS = [kru, ...HUNDE]; const CR = VOLK, MAIN = [jan, oma, harms, junge, vater, alte], POOL = [...MAIN, ...VOLK, ...KIND];
const HM = { har: maehne(scene, { n: 46, seed: 33, col: 0xc4491c, hi: 0xf08a48, dk: 0x7a2408, w: 1.1, back: .8 }) };
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const LAT = [P_(laterne(null, 0, 0, 0, .8, true)), P_(laterne(null, 0, 0, 0, .8, true)), P_(laterne(null, 0, 0, 0, .8, true))], BUCH = P_(buch()), NES = [P_(nesseln(null, 0, 0, 0, 1, { hang: false })), P_(nesseln(null, 0, 0, 0, 1, { seed: 8 })), P_(nesseln(null, 0, 0, 0, 1, { seed: 12, hang: false }))], SACKO = P_(sack(true)), SACKZ = P_(sack(false)), HALS = P_(halsband(1.0));
const BONES = Array.from({ length: 26 }, () => P_(knochen(null, 0, 0, 0))), NAPF = P_((() => { const g = G(null), m = mat(0xd8262e, { roughness: .3 }); cyl(.8, 1.05, .6, m, 30, g, 0, .3, 0); cyl(.7, .62, .1, mat(0x5a1014), 26, g, 0, .58, 0); const t = textPlane(1.5, .42, 300, 84, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, 'KRÜMEL', w / 2, h / 2 + 4, 66, '#ffffff'); }, .1); t.material.transparent = true; t.position.set(0, .3, .98); t.rotation.x = -.38; g.add(t); return shade(g); })()), LEITER = P_((() => { const g = G(null), m = M.bretter; for (const s of [-1, 1]) box(.22, 6, .22, m, .04, g, s * .8, 3, 0); for (let k = 0; k < 7; k++) box(1.6, .16, .3, m, .04, g, 0, .6 + k * .8, 0); return shade(g); })());
const NETZ = P_((() => { const g = G(null); const t = canvasTex(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#d8c898'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h); c.moveTo(w, 0); c.lineTo(0, h); c.stroke(); }, true); t.repeat.set(9, 7); const ge = new THREE.PlaneGeometry(4.2, 3.6, 16, 12), a = ge.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) / 2.1, y = .5 - a.getY(i) / 3.6; a.setX(i, a.getX(i) * (1 - y * .5)); a.setY(i, -y * 3.6 - (1 - x * x) * .5); a.setZ(i, Math.sin(x * 9) * .16 * y + (1 - x * x) * .7 * y); } ge.computeVertexNormals(); const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ map: t, alphaTest: .4, side: THREE.DoubleSide, roughness: 1 })); g.add(m); for (let i = 0; i < 7; i++) sphere(.14, mat(0xc84a2a), g, -1.95 + i * .65, -.1 - (1 - ((i - 3) / 3) ** 2) * .45, 0, 10, 8); return shade(g); })());
const STOCK = P_((() => { const g = G(null); tube([[0, -2.6, 0], [.05, 0, .05], [-.06, 2, 0], [0, 3, 0], [.4, 3.5, 0], [.8, 3.2, 0]], .12, M.rinde, g, 24, 8); return shade(g); })()), ANGEL = P_((() => { const g = G(null); const s = cyl(.05, .1, 7, mat(0xa87a40), 8, g, 0, 3.5, 0); return shade(g); })()), HUTV = P_((() => { const g = G(null); const m = new THREE.MeshPhysicalMaterial({ color: 0xd8a41c, roughness: .4, clearcoat: .5, side: THREE.DoubleSide }); const l = new THREE.Mesh(new THREE.LatheGeometry([[1.5, 0], [1.05, .1], [.86, .16], [.84, .55], [.6, .85], [0, .94]].map(([a, b]) => new THREE.Vector2(a, b)), 32), m); g.add(l); const sn = sphere(.8, mat(0xffffff, { roughness: 1 }), g, 0, .72, 0, 20, 10); sn.scale.set(1, .32, 1); const s2 = new THREE.Mesh(new THREE.TorusGeometry(1.2, .16, 8, 28), mat(0xffffff, { roughness: 1 })); s2.rotation.x = PI / 2; s2.position.y = .12; g.add(s2); return shade(g); })());
const TAUE = Array.from({ length: 9 }, () => P_((() => { const t = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 8, 34), mat(0xe0c080, { roughness: .9 })); t.castShadow = true; return t; })()));
const PFOTE = Array.from({ length: 22 }, () => P_((() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.95, .95), new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, roughness: 1, map: canvasTex(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(38,24,12,.92)'; c.beginPath(); c.ellipse(64, 82, 27, 22, 0, 0, 7); c.fill(); for (const [x, y] of [[28, 50], [50, 30], [78, 30], [100, 50]]) { c.beginPath(); c.ellipse(x, y, 12, 15, 0, 0, 7); c.fill(); } }) })); const g = G(null); m.rotation.x = -PI / 2; g.add(m); return g; })()));
const FENG = P_((() => { const g = G(null); return g; })());
const BLATT = new THREE.InstancedMesh(leafG.clone().scale(.42, .42, .42), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: .9 }), 160); BLATT.frustumCulled = false; BLATT.castShadow = true; scene.add(BLATT); P_(BLATT);
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));
const HOCK = P_((() => { const g = G(null); box(2.4, 1.5, 2, M.holz, .08, g, 0, .75, 0); for (const y of [.3, 1.2]) box(2.5, .16, 2.1, iron(), .03, g, 0, y, 0); return shade(g); })());
const LAMP = new THREE.PointLight(0xffbe82, 0, 50, 1.5); scene.add(LAMP);
// niebla baja a la deriva
const NEBT = canvasTex(256, 256, (c, w, h) => { const r = RNG(9); for (let i = 0; i < 16; i++) { const x = w * (.26 + r() * .48), y = h * (.36 + r() * .28), rr = w * (.12 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const NEB = Array.from({ length: 44 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: NEBT, transparent: true, depthWrite: false, fog: false })); s.userData.noAO = true; return P_(s); });
function nebel(L, c, r, o = {}) { const n = o.n ?? 26; NEB.forEach((s, i) => { if (i >= n) return; const R = RNG(i * 13 + 5); R(); const a = R() * 6.283, d = r * Math.sqrt(R() * .9 + .08), sz = (o.s ?? 20) * (.7 + R() * .7); const x = c.x + Math.cos(a) * d + Math.sin(L.T * .12 + i) * 5 + ((L.T * (o.v ?? .9)) % 8), z = c.z + Math.sin(a) * d; s.visible = true; s.position.set(x, sz * .27 + (o.y ?? 0) + R() * (o.h ?? 2), z); s.scale.set(sz * 1.7, sz * .62, 1); s.material.rotation = Math.sin(L.T * .1 + i) * .12; const cd = Math.hypot(camera.position.x - x, camera.position.z - z); s.material.color.setRGB(...(o.col ?? NCOL)); s.userData.op = (o.op ?? .5) * (.6 + R() * .5); }); }
let NCOL = [.8, .85, .95]; const nebelFade = () => NEB.forEach(s => { if (!s.visible) return; const d = camera.position.distanceTo(s.position); s.material.opacity = s.userData.op * clamp((d - 7) / 12); });

// ---------- ambiente ----------
const AIR = aire(scene, 300); const FLIES = aire(scene, 400); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, FLYK = 0;
const winLit = k => LIT.forEach(m => m.emissiveIntensity = k);
let SNOW = 0;
// día de niebla luminosa: sol suave, cielo azul pálido con nubes
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; SUNV = V(-95, 110, 95); renderer.toneMappingExposure = o.exp ?? .98; setSky([.2, .46, .82], [.5, .7, .9], [.95, .92, .84]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? .8; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .9; hemi.color.setRGB(.84, .92, 1); hemi.groundColor.setRGB(.58, .54, .4); sun.intensity = 3.1; sun.color.setRGB(1, .9, .72); rim.intensity = 1.8; rim.color.setRGB(1, .94, .82);
  scene.fog.color.setRGB(.8, .85, .86); scene.fog.density = o.fog ?? .003; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv('day', .5); winLit(.15); BIRDSON = 1; FLYK = 0; NCOL = [.96, .97, .96]; }
// atardecer de pantano: franja naranja bajo un cielo violeta azulado
function dusk(o = {}) { day(o); MODE = 'dusk'; SUNV = V(...(o.sun ?? [-90, 62, 100])); sun.color.setRGB(1, .68, .42); sun.intensity = 2.7; setSky([.1, .14, .38], [.46, .32, .56], [1, .58, .32]); sky.sky.material.uniforms.cloud.value = .5; hemi.color.setRGB(.74, .72, 1); hemi.intensity = .85; hemi.groundColor.setRGB(.5, .38, .34); scene.fog.color.setRGB(.66, .46, .46); scene.fog.density = o.fog ?? .005; rim.color.setRGB(1, .62, .38); rim.intensity = 2.4; renderer.toneMappingExposure = 1.12; bloom.strength = .26; setEnv('eve', .45); winLit(1.2); NCOL = [.86, .64, .62]; }
// noche: azul verdoso con luna y niebla; ventanas ámbar
function night(fill = 30, o = {}) { MODE = 'night'; NUBEN.group.visible = false; SUNV = V(...(o.sun ?? [-70, 120, 70])); renderer.toneMappingExposure = o.exp ?? 1.22; setSky([.02, .06, .17], [.06, .15, .32], [.2, .34, .48]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = o.moon !== false; sky.moon.position.set(...(o.mp ?? [-120, 520, -1500]));
  hemi.intensity = 1.0; hemi.color.setRGB(.5, .68, 1); hemi.groundColor.setRGB(.24, .32, .38); sun.intensity = 1.75; sun.color.setRGB(.6, .78, 1); rim.intensity = 2.6; rim.color.setRGB(.55, .8, 1);
  scene.fog.color.setRGB(.09, .17, .27); scene.fog.density = o.fog ?? .0075; bloom.strength = .36; bloom.threshold = .78; FILL.intensity = fill; FILL.color.setRGB(.74, .86, 1); BIRDSON = 0; setEnv('night', .42); winLit(1.9); FLYK = o.flies ?? .35; NCOL = [.4, .56, .72]; }
// amanecer helado
function morgen(o = {}) { day(o); setSky([.36, .5, .74], [.76, .72, .82], [1, .82, .72]); sun.color.setRGB(1, .82, .7); sun.intensity = 2.3; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.7, .74, .84); scene.fog.color.setRGB(.82, .82, .88); scene.fog.density = .009; setEnv('cold', .5); BIRDSON = 0; }
// maldición: cielo rojo sangre
function fluch(o = {}) { night(24, o); setSky([.1, .02, .08], [.42, .07, .1], [1, .36, .14]); sky.sky.material.uniforms.starK.value = 0; sky.moon.visible = false; scene.fog.color.setRGB(.36, .1, .09); scene.fog.density = o.fog ?? .007; hemi.color.setRGB(1, .6, .56); hemi.groundColor.setRGB(.4, .2, .18); sun.color.setRGB(1, .56, .36); sun.intensity = 2.2; rim.color.setRGB(1, .4, .2); rim.intensity = 3; FILL.color.setRGB(1, .8, .7); NCOL = [.66, .24, .2]; setEnv('eve', .4); }
// interiores: aula de día / cuarto de noche con lámpara
function innen(o = {}) { MODE = 'in'; NUBEN.group.visible = false; sky.moon.visible = !!o.n; if (o.n) sky.moon.position.set(ZIX + 60, 330, -1500); scene.fog.density = o.n ? .002 : .0003; BIRDSON = 0; FLYK = 0; if (o.n) { SUNV = V(-60, 90, -90); setSky([.02, .06, .17], [.06, .15, .32], [.2, .34, .48]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; scene.fog.color.setRGB(.09, .17, .27); renderer.toneMappingExposure = 1.16; hemi.intensity = .62; hemi.color.setRGB(.62, .7, 1); hemi.groundColor.setRGB(.44, .28, .2); sun.intensity = .9; sun.color.setRGB(.6, .78, 1); rim.intensity = 1.5; rim.color.setRGB(.6, .78, 1); FILL.intensity = o.fill ?? 30; FILL.color.setRGB(1, .84, .68); bloom.strength = .3; bloom.threshold = .8; setEnv('room', .34); winLit(1.8); } else { SUNV = V(-95, 90, 60); renderer.toneMappingExposure = 1.24; hemi.intensity = 1.05; hemi.color.setRGB(.9, .95, 1); hemi.groundColor.setRGB(.6, .48, .38); sun.intensity = 1.9; sun.color.setRGB(1, .93, .8); rim.intensity = 1.2; rim.color.setRGB(1, .95, .85); FILL.intensity = o.fill ?? 30; FILL.color.setRGB(1, .95, .88); bloom.strength = .16; bloom.threshold = .9; setEnv('school', .42); winLit(1); } }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const c of MAIN) if (c.props.rockG) { c.props.rockG.rotation.x = 0; c.props.rockG.position.set(0, 0, 0); c.props.rockG.scale.set(1, 1, 1); }
  for (const k in HM) HM[k].off(); for (const d of DOGS) { d.root.visible = false; d.root.rotation.set(0, 0, 0); if (d.hb) d.hb.visible = true; } silbon.root.visible = false; silbon.root.rotation.set(0, 0, 0); silbon.root.scale.setScalar(1); silbon.pose(); silbon.sack.visible = silbon.seil.visible = true; silbon.wind = 1; silbon.drag = 0; silbon.hut.visible = true; sky.moon.scale.set(420, 420, 1);
  DO.HS.forEach(h => { h.userData.door(0); h.userData.shut(0); h.userData.nb.visible = true; h.userData.nb.rotation.set(0, 0, 0); }); DO.TU.userData.ring(0, 0); SC.set('regel'); SC.PU.userData.ap.visible = true; LE.HU.userData.door(0); LE.snow(false); ZI.laden(0); ZI.bar.visible = true; ZI.bar.position.y = 6.1; ZI.bar.rotation.z = 0; ZI.IN.visible = true; ZI.OUT.visible = true; ZI.BE.userData.set([0, 0]); ZI.BE.visible = ZI.TB.visible = true; ZI.LA.visible = true; BUCH.userData.set('eins'); BUCH.userData.flip(0); LAMP.intensity = 0; SNOW = 0; BLATT.count = 0; kru.hb.userData.tag.visible = true;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SPARK.count = 0;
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
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RN(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((1.4 + t * 4) * s * (.8 + r() * .5)); d.material.opacity = .75 * (1 - t / 1.2); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; if (c.props.rockG) { c.props.rockG.rotation.x = -1.2; c.props.rockG.position.set(0, .1, .05); c.props.rockG.scale.set(1, .5, .8); } return c; }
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
const KEY = /^(Stadt|Pfeifen|lautes|sicher|weit|weg|nah|El|Silbón|Pfeifer|dreihundert|Jahren|Kreatur|Moor|dreimal|groß|Hut|Sack|Menschenknochen|Haustür|Brennnesseln|Hund|Hunde|Hunden|Schule|erkennen|Einmaleins|Jannis|vorgestern|nie|Lehrerin|Harms|uraltes|Buch|normaler|Junge|ich|Vater|leer|wütend|eiskalte|Nacht|aussperrte|Morgen|mehr|Großmutter|herausfand|Holzpfahl|los|Kopf|Fuß|verfluchte|immer|Knochen|Rücken|Angst|Schlimmste|letzten|Seite|nachts|zählt|niemand|zählen|fehlt|jemand|Vorgestern|Krümel|kleinste|Pfotenspuren|letzte|Haus|hörte|Laut|deutlich|weiter|leiser|noch|rannte|bellen|knallten|Notglocke|Oma|verriegelte|Fenster|Schweres|Boden|Klack|zählte|langsam|Spalt|saß|kein|Halsband|auf|Komplett|laut|leise|nie|aufhört)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas de PFEIFER =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, dusk, night, morgen, fluch };
// escenario + luz + sombras + niebla baja
const setze = (key, X, m, o = {}) => { use(key); TAG[m](...(m === 'night' ? [o.fill ?? 30, o] : [o])); if (m !== 'night' && o.fill) FILL.intensity = o.fill; const c = o.c ?? V(0, 0, 0); if (sky.moon.visible) sky.moon.position.x += X; sh(V(X + c.x, c.y, c.z), o.sh ?? 46); if (o.neb !== 0) POST.push(() => nebel(o.L ?? { T: 0 }, V(X + (o.nc ?? c).x, 0, (o.nc ?? c).z), o.nr ?? 44, { n: o.neb ?? 22, op: o.op ?? .42, y: o.ny, s: o.ns })); };
const doSet = (L, m, o = {}) => setze('DO', DOX, m, { ...o, L }), moSet = (L, m, o = {}) => setze('MO', MOX, m, { ...o, L }), leSet = (L, m, o = {}) => { setze('LE', LEX, m, { ...o, L }); if (o.snow) { LE.snow(true); SNOW = o.snow; } };
const scSet = (o = {}) => { use('SC'); innen({ fill: o.fill ?? 34 }); SC.set(o.t ?? 'regel'); sh(V(SCX, 0, 0), 30); };
const ziSet = (L, o = {}) => { use('ZI'); innen({ n: !o.day, fill: o.fill ?? 26 }); if (!o.day) { LAMP.intensity = o.lamp ?? 48; LAMP.position.set(ZIX + (o.lx ?? 0), o.ly ?? 5.4, o.lz ?? 5); } sh(V(ZIX, 0, -2), 30); };
// patio de la abuela, visto desde fuera
const hofSet = (L, o = {}) => { use('ZI'); night(o.fill ?? 32, o); sky.moon.position.x += ZIX; ZI.IN.visible = !!o.innen; sh(V(ZIX, 0, -18), o.sh ?? 34); if (o.neb !== 0) POST.push(() => nebel(L, V(ZIX, 0, -40), 34, { n: o.neb ?? 18, op: .4 })); };
const MP = (x, z, y = 0) => V(MOX + x, y, z), SP = (x, z, y = 0) => V(SCX + x, y, z), LP = (x, z, y = 0) => V(LEX + x, y, z), ZP = (x, z, y = 0) => V(ZIX + x, y, z);
// pelo automático
const HK = () => { if (harms.root.visible && HM.har.S.hide) HM.har.on(harms, 1.5); };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
// secuencia de poses en el tiempo local: [[t, pose], …]
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const hold = (o, c, s = 'R', p = [0, -.4, .2], r = [0, 0, 0], k = 1) => attach(o, (s === 'L' ? c.aL : c.aR).hand, p, r, k);
// farol colgando de la mano (siempre vertical) + luz cálida
const lampe = (c, s = 'R', i = 0, k = 24) => POST.push(() => { const h = handW(c, s); show(LAT[i], h.x, h.y - 1.75 * .8, h.z + .1, 0, .8); LAT[i].rotation.z = Math.sin(performance.now() * 0 + h.x * 2 + h.z * 3) * .12; if (!i) { LAMP.intensity = Math.min(k, 26) * .36; LAMP.position.set(h.x + .5, h.y - .6, h.z + 3); } });
const hund = (d, x, z, ry, L, p = {}, y = 0) => { d.root.visible = true; d.root.position.set(x, y, z); d.root.rotation.set(0, ry, 0); d.pose(L.T, p); return d; };
const sil = (x, z, ry = 0, y = 0, s = 1) => { const r = silbon.root; r.visible = true; r.position.set(x, y, z); r.rotation.set(0, ry, 0); r.scale.setScalar(s); return silbon; };
const wp3 = o => { silbon.root.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
const mund = () => wp3(silbon.lip);
// ondas del silbido: arcos y notas que salen de un punto (2D sobre el mundo). a = fuerza 0–1
const wellen = (L, p, a = 1, o = {}) => POST.push(() => { const him = typeof p === 'function', q = him ? wp3(silbon.head).add(V(0, 1.2 * silbon.root.scale.y, 0)) : p; FX2D.push(c => { const [x, y, z] = proj(q); if (z >= 1) return; let R0 = 60; if (him) { const [, y2] = proj(q.clone().add(V(0, 3.3 * silbon.root.scale.y, 0))); R0 = Math.max(50, Math.abs(y - y2)); }   // R0 = cabeza + sombrero: dentro de ese círculo no se dibuja NADA
  c.save(); c.translate(x, y); const n = Math.min(o.n ?? 3, 4), R = (o.r ?? 520) * (.35 + a * .65), al = o.al ?? 1; c.strokeStyle = o.col ?? '#fff3b8'; for (let i = 0; i < n; i++) { const k = (L.T * (o.v ?? .9) + i / n) % 1, fade = Math.min(1, k * 5) * (1 - k); c.globalAlpha = fade * (.2 + a * .4) * al; c.lineWidth = lerp(9, 3, k) * (.4 + a * .6); c.beginPath(); c.arc(0, 0, R0 + k * R, 0, 7); c.stroke(); }
  for (let i = 0; i < (o.no ?? 4); i++) { const k = (L.T * .55 + i * .25) % 1, sd = i % 2 ? 1 : -1, an = sd > 0 ? -.35 - (i % 4) * .22 : PI + .35 + (i % 4) * .22, s = 70 * (.45 + a * .55), d = R0 + s + k * R * .7; c.globalAlpha = Math.min(1, k * 6, (1 - k) * 2) * (.35 + a * .6) * al; c.save(); c.translate(Math.cos(an) * d, Math.sin(an) * d); c.rotate(Math.sin(L.T * 4 + i) * .25); c.shadowColor = '#1a1408'; c.shadowBlur = 10; note(c, 0, 0, s, o.col ?? '#fff3b8'); c.restore(); } c.restore(); }); });
// medidor del silbido: 9 barras; fuerte = verde «SICHER», flojo = rojo «GEFAHR»
const pegel = (v, k = 1, o = {}) => { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.6) * (o.s ?? 1), y = o.y ?? H * .155; const col = v > .55 ? '#4dff7a' : v > .3 ? '#ffc83a' : '#ff4a4a'; c.save(); c.translate(W / 2, y); c.scale(s, s); c.fillStyle = 'rgba(10,14,22,.86)'; c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.roundRect(-330, -74, 660, 148, 40); c.fill(); c.stroke(); c.lineWidth = 9; note(c, -272, 30, 76, '#ffffff'); for (let i = 0; i < 9; i++) { const on = i / 9 < v - .001, h = 26 + i * 8.5; c.fillStyle = on ? col : 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(-196 + i * 32, 48 - h, 23, h, 7); c.fill(); } txt(c, o.t ?? (v > .55 ? 'LAUT' : v > .3 ? 'LEISER' : 'LEISE'), 208, 2, 62, col); c.restore(); }); };
// hojas de ortiga que vuelan
const _bl = new THREE.Object3D(), _bc = new THREE.Color(); const blaetter = (L, c, t0 = 0, n = 60, o = {}) => { const N0 = BLATT.count; for (let i = 0; i < n && N0 + i < 160; i++) { const r = RN(i * 5 + (o.seed ?? 2)), dl = r() * (o.dur ?? .4), t = L.lt - t0 - dl; const a = r() * 6.283, v = (2 + r() * 4) * (o.v ?? 1), up = 1.5 + r() * 3.5; if (t < 0) _bl.scale.setScalar(0); else { _bl.position.set(c.x + Math.cos(a) * v * t, Math.max(o.fl ?? .1, c.y + up * t - 4 * t * t + Math.sin(t * 7 + i) * .15), c.z + Math.sin(a) * v * t); _bl.rotation.set(t * 6 + i, t * 5, i); _bl.scale.setScalar(.8 + r() * .7); } _bl.updateMatrix(); BLATT.setMatrixAt(N0 + i, _bl.matrix); BLATT.setColorAt(N0 + i, _bc.setHex([0x7f8f3a, 0xa8a050, 0x5f7a2e][i % 3])); } BLATT.count = Math.min(160, N0 + n); BLATT.visible = true; BLATT.instanceMatrix.needsUpdate = true; if (BLATT.instanceColor) BLATT.instanceColor.needsUpdate = true; };
// hueso que cae y rebota hasta la fila
const legeKnochen = (i, x, y, z, k = 1, h = 3, s = 1, r = 0) => { const b = BONES[i], q = clamp(k), fall = q < .5 ? h * (1 - (q / .5) ** 2) : Math.abs(Math.sin((q - .5) / .5 * PI * 2)) * .5 * (1 - q); show(b, x, y + .2 * s + fall, z, 0, s).rotation.set(PI / 2, 0, r + (1 - q) * 5); return b; };
const zahl = (t, p, k, kind = 'num') => badge3(kind, t, p, k);
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, full: o.full, face: o.face, gap: o.gap ?? 1.0, list: o.list ?? VOLK, expr: o.expr, avoid: o.avoid, from: o.from });
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const blitz = (L, ts) => { for (const t of ts) { const k = L.lt - t; if (k >= 0 && k < .16) { grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, .55 * (1 - k / .16)); } } };
const SITZ = { hipY: 1.5, lLx: 2.35, lLz: .3, lLk: 2.55, lRx: 2.3, lRz: .3, lRk: 2.55, lean: .42, bend: .4, headX: -.15 };   // el gigante sentado en el suelo, rodillas a la altura del pecho
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
// viñeta de tensión: borde negro que se cierra y late como un corazón (k = fuerza, r = pulso)
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
// pisotones: sacudida de cámara en cada golpe
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };

shot(0,'',null,L=>{});


// ---------- transiciones, sonidos, render ----------
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .45, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: s.t0 < 8 ? 1.7 : 1.1, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: s.t0 < 8 ? 1.7 : 1.1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .9 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); WT.value = T; s.fn(L); HK(); while (POST.length) POST.shift()(); nebelFade(); for (const u of UPD) u(T); silbon.root.visible && silbon.update(T); for (const k in HM) HM[k].update(T);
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
  if (SNOW) { AIR.update(T, ctr, 'nieve', SNOW); FLIES.update(T, ctr.clone().addScaledVector(dir, 16), 'nieve', SNOW); } else { AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); FLIES.update(T, ctr, 'luciernagas', FLYK * .4); }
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
window.DBG = { THREE, scene, camera, renderer, silbon, jan, oma, harms, junge, vater, alte, kru, DO, MO, SC, LE, ZI };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (1080×1920; lo importante entre y = 260 y 1500) — Bungee y Carter One ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .88) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k);
  c.fillStyle = c.strokeStyle = stroke; c.lineWidth = lw; for (let i = 14; i > 0; i -= 2) c.strokeText(t, 0, i); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 14; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); }
function band(y0, y1, a0, a1) { const g = octx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(12,6,24,${a0})`); g.addColorStop(1, `rgba(12,6,24,${a1})`); octx.fillStyle = g; octx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }

function finishCover(T, o = {}) { HK(); while (POST.length) POST.shift()(); nebelFade(); for (const u of UPD) u(T); silbon.root.visible && silbon.update(T); for (const k in HM) HM[k].update(T); WT.value = T; renderer.toneMappingExposure *= .95; grade.uniforms.sharp.value = .8; grade.uniforms.vig.value = .4; grade.uniforms.sat.value = o.sat ?? 1.36; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .26; bloom.threshold = .8; camera.updateProjectionMatrix(); sky.sky.position.copy(camera.position); const d = new THREE.Vector3(); camera.getWorldDirection(d); FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(d, 2); AIR.update(T, camera.position.clone().addScaledVector(d, 14), 'noche', .3); FLIES.update(T, camera.position.clone().addScaledVector(d, 14), 'luciernagas', .25); ao.enabled = true; bokeh.enabled = false; composer.render(); }
const leer = T => { hideAll(); SHAKE = 0; BAD_.length = 0; FX2D.length = 0; NUBEN.update(T); BIRDSON = 0; };
const pille = (t, x, y, col, s = 1, n = 9, v = 1) => { const c = octx; c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.fillStyle = 'rgba(10,14,22,.92)'; c.strokeStyle = col; c.lineWidth = 9; c.beginPath(); c.roundRect(-215, -66, 430, 132, 38); c.fill(); c.shadowColor = 'transparent'; c.stroke(); note(c, -160, 26, 68, '#ffffff'); for (let i = 0; i < n; i++) { const h = 26 + i * 7.4; c.fillStyle = i / n < v - .001 ? col : 'rgba(255,255,255,.17)'; c.beginPath(); c.roundRect(-96 + i * 32, 44 - h, 23, h, 7); c.fill(); } c.restore(); };
window.renderCover = async v => { for (const f of ['Bungee', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; const T = 70.6, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 };
  if (v === 0) { leer(T); moSet(L, 'night', { c: V(0, 0, 12), sh: 26, neb: 8, nc: V(0, 0, -20), op: .3, fog: .004, fill: 70, mp: [150, 640, -1500] }); put(jan, MOX - .3, .63, 17, .06); A(jan, L, { aLx: 1.5, aRx: 1.0, aRz: .3, aRe: .3, aLz: .1, aLe: 2.1, lean: -.05 }, { expr: 'shock', eyes: 'wide', mouth: 'o' }); lampe(jan, 'R', 0, 30); sil(MOX + .7, 7.4, -.06, -2.9); silbon.pose({ hipY: 8.3, lean: .86, bend: .55, headX: -1.2, headZ: .12, aLx: 1, aLz: .6, aLe: 1.3, aRx: 1.0, aRz: .6, aRe: 1.2, eye: 6, fing: .2 }); silbon.greif('L', V(MOX - 2.3, 4.0, 17.2), -.5, { fing: .5, hand: 1.3 });
    cm([MOX + .5, 3.6, 29.5, MOX + .1, 6.0, 14, 47], [MOX + .5, 3.6, 29.5, MOX + .1, 6.0, 14, 47], 0); finishCover(T); octx.drawImage(renderer.domElement, 0, 0, W, H); band(0, 640, .82, 0); band(H, 1560, .7, 0); strokeTxt('JE LEISER ER PFEIFT,', W / 2, 318, 76, 'Bungee', ['#ffffff', '#e8eef6'], '#0a1018', 20, -.02); strokeTxt('DESTO NÄHER IST ER!', W / 2, 432, 92, 'Bungee', ['#ff9a8a', '#ff3a30', '#c80a18'], '#1c0004', 24, -.02); }
  else { const half = (fn, clip) => { leer(T); fn(); finishCover(T); octx.save(); octx.beginPath(); clip(octx); octx.clip(); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); };
    half(() => { moSet(L, 'day', { c: V(0, 0, 14), sh: 24, neb: 12, op: .3, nc: V(0, 0, -20), fill: 34 }); put(jan, MOX - 2.0, .63, 16, .2); A(jan, L, { aRx: 1.75, aRz: .1, aRe: .6, aLx: .3, aLz: .3 }); grin(jan, T); hund(kru, MOX - 3.5, 17.4, .35, L, { pant: 1, up: 1 }, .1); sil(MOX - 9.6, -62, .3); silbon.gehen(T); cm([MOX + .6, 4.2, 30, MOX + .4, 4.8, 14, 46], [MOX + .6, 4.2, 30, MOX + .4, 4.8, 14, 46], 0); }, c => { c.moveTo(0, 0); c.lineTo(620, 0); c.lineTo(440, H); c.lineTo(0, H); });
    half(() => { moSet(L, 'fluch', { c: V(0, 0, 10), sh: 26, neb: 12, op: .3, nc: V(0, 0, -20), fill: 48 }); hemi.intensity = 1.3; put(jan, MOX + 1.75, .63 + .3, 15.2, -.1); A(jan, L, { ...runP(T + .12, 0), aLx: 2.1, aRx: 1.6 }, { expr: 'shock', eyes: 'wide', mouth: 'o' }); sil(MOX + 3.1, 3.6, -.12, -3.4); silbon.pose({ lean: .8, bend: .5, headX: -1.12, headZ: -.1, aLx: 1.0, aLz: .7, aLe: 1.2, aRx: 1, aRz: .4, aRe: 1.2, eye: 7, fing: .2 }); cm([MOX + .1, 4.4, 28.5, MOX - .1, 5.9, 12, 46], [MOX + .1, 4.4, 28.5, MOX - .1, 5.9, 12, 46], 0); }, c => { c.moveTo(620, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(440, H); });
    octx.save(); octx.strokeStyle = '#ffffff'; octx.lineWidth = 14; octx.shadowColor = 'rgba(0,0,0,.7)'; octx.shadowBlur = 30; octx.beginPath(); octx.moveTo(622, -20); octx.lineTo(438, H + 20); octx.stroke(); octx.restore(); band(0, 560, .6, 0); band(H, 1500, .7, 0);
    strokeTxt('LAUT', 285, 350, 128, 'Carter', ['#e8ffb0', '#6ae84a', '#1c9a30'], '#06280c', 26, -.03, 440); strokeTxt('LEISE', 800, 350, 128, 'Carter', ['#ffb0a0', '#ff4030', '#b80814'], '#260004', 26, .03, 440); pille('', 262, 500, '#4dff7a', .82, 9, 1); pille('', 818, 500, '#ff4a4a', .82, 9, .12); strokeTxt('SICHER', 250, 1400, 104, 'Carter', ['#ffffff', '#dfffe0'], '#06280c', 24, -.03, 400); strokeTxt('LAUF!', 770, 1400, 132, 'Carter', ['#fff6b0', '#ffd030', '#ff8a10'], '#3a0c00', 28, .03, 440); } };

