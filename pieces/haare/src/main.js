// HAARE — «Je länger deine Haare sind, desto stärker bist du.»
// Lockenburg: plaza de hastiales escalonados y palacio de las tijeras; casa de los padres, comedor, dormitorio, parque, mazmorra y gran salón. Melena con física en maehne.js.
// Motor de WEIHNACHT/TIEFSEE (HDRI, nubes, PBR, AO). Mundo en kwelt.js, reparto en kvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { UPD, LIT, stadt, kinderzimmer, esszimmer, schlafzimmer, garten, kerker, saal, giebelhaus, gurkenglas, vwbus, hantel, maschine, eimer, koffer, flasche, kapuze, seile, kette, kalender, plakat, schere, barbierstuhl, backe, glow, gold, G } from './hawelt.js';
import { maehne } from './maehne.js';
import { makeIch, makeBaby, makeDelila, makeKoenig, makeWache, makeMaedchen, makeLotte, makeMama, makePapa, makeBuerger } from './havolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 151.2, U = W / 720;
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
const NUBEN = await cloudLayer({ n: 34, y: 300, r: 900, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['blaubeuren_church_square', 'qwantani_sunset_puresky', 'qwantani_night_puresky', 'medieval_cafe', 'comfy_cafe', 'residential_garden']);
const ENVK = { day: ENV.blaubeuren_church_square, eve: ENV.qwantani_sunset_puresky, night: ENV.qwantani_night_puresky, in: ENV.medieval_cafe, room: ENV.comfy_cafe, garden: ENV.residential_garden };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- materiales y escenarios ----------
// color = tono medio FINAL deseado: se divide por el color medio de la textura (así ningún suelo o pared sale más oscuro de lo previsto)
const AVG = {"clay_plaster": [0.1697, 0.1019, 0.0452], "stone_wall_04": [0.1698, 0.145, 0.126], "white_bricks": [0.2724, 0.2233, 0.157], "grey_roof_tiles": [0.1221, 0.109, 0.0737], "cobblestone_square": [0.2285, 0.1985, 0.1415], "patterned_cobblestone": [0.0835, 0.072, 0.0576], "gravel_road": [0.1918, 0.0985, 0.0511], "velour_velvet": [0.4205, 0.0267, 0.0621], "cobblestone_floor_08": [0.2956, 0.2689, 0.225], "leafy_grass": [0.3111, 0.2292, 0.101], "yellow_plaster": [0.2594, 0.1883, 0.0744], "rock_wall_08": [0.0847, 0.0712, 0.0568], "marble_tiles": [0.2646, 0.2224, 0.1699], "mossy_cobblestone": [0.1941, 0.1548, 0.0837], "square_pavers": [0.1048, 0.0454, 0.0336], "weathered_planks": [0.0804, 0.0571, 0.0435], "wood_table": [0.1273, 0.0517, 0.0216], "floral_jacquard": [0.0533, 0.0513, 0.06], "painted_plaster_wall": [0.4064, 0.3654, 0.3508], "herringbone_parquet": [0.2926, 0.1623, 0.0746], "red_slate_roof_tiles_01": [0.3197, 0.2811, 0.1587], "clay_roof_tiles": [0.1063, 0.0346, 0.0119], "white_stucco": [0.6842, 0.6517, 0.629], "mossy_rock": [0.1561, 0.1499, 0.0975]};
const pm_ = async (n, r, c, o = {}) => { const m = await pbrMat(n, r, { ...o }); const t = new THREE.Color(c), a = AVG[n]; m.color.setRGB(Math.min(6, t.r / a[0]), Math.min(6, t.g / a[1]), Math.min(6, t.b / a[2])); return m; };
const M = { grass: await pm_('leafy_grass', 220, 0x6aa848), cobble: await pm_('cobblestone_square', 15, 0xcdb99c, { repY: 26 }), pavers: await pm_('square_pavers', 7, 0xdccba6), stone: await pm_('stone_wall_04', 2, 0xcfc0a8), white: await pm_('white_stucco', 5, 0xf6efe2), marble: (() => { const t = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#fbf6ec'; c.fillRect(0, 0, w, h); const r = RNG(8); for (let k = 0; k < 26; k++) { let x = r() * w, y = r() * h, a = r() * 6.28; c.strokeStyle = `rgba(${150 + r() * 40 | 0},${140 + r() * 30 | 0},${130 + r() * 30 | 0},${.12 + r() * .3})`; c.lineWidth = 1 + r() * 4; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 40; i++) { a += (r() - .5) * .7; x += Math.cos(a) * 14; y += Math.sin(a) * 14; c.lineTo(x, y); } c.stroke(); } }, true); return mat(0xffffff, { map: t, roughness: .28 }); })(),
  plaster: [await pm_('yellow_plaster', 2, 0xffffff), await pm_('painted_plaster_wall', 2, 0xffffff), await pm_('clay_plaster', 2, 0xffffff), await pm_('white_stucco', 3, 0xffffff)], brickR: await pm_('white_bricks', 3, 0xe0a088), roofs: [await pm_('clay_roof_tiles', .22, 0xc8603c), await pm_('grey_roof_tiles', .22, 0x5f7f9c), await pm_('red_slate_roof_tiles_01', .22, 0xa84a3c)], copper: await pm_('grey_roof_tiles', 6, 0x3fae90, { roughness: .5, metalness: .25 }), wood: await pm_('weathered_planks', 1, 0xb88858),
  parquet: await pm_('herringbone_parquet', 6, 0xb88050), wallBaby: await pm_('painted_plaster_wall', 3, 0xbfe4ee), wallGreen: await pm_('floral_jacquard', 5, 0x4f8a6c), wallBlue: await pm_('floral_jacquard', 6, 0x5f74b8), quilt: await pm_('velour_velvet', 2, 0x8a3aa0), rug: await pm_('velour_velvet', 3, 0xb83a58), rock: await pm_('mossy_rock', 1, 0x94907e), gravel: await pm_('gravel_road', 2, 0xd8c4a0, { repY: 18 }),
  dunW: await pm_('stone_wall_04', 14, 0x5c668a, { repY: 3 }), dunW2: await pm_('stone_wall_04', 3, 0x7a6c62), dunF: await pm_('mossy_cobblestone', 12, 0x646e80), dunS: await pm_('rock_wall_08', 2, 0x7c8296), mill: await pm_('rock_wall_08', 3, 0xb0a898), tiles: await pm_('marble_tiles', 9, 0xeadcc8, { repY: 22, roughness: .3 }), wallHall: await pm_('floral_jacquard', 8, 0xb85a60), carpet: await pm_('velour_velvet', 4, 0xc01830, { repY: 30 }), ceil: await pm_('white_stucco', 6, 0xf0dcc0) };
M.parquet.roughnessMap = null; M.parquet.roughness = .82; M.tiles.roughnessMap = null; M.tiles.roughness = .45;
const STX = 0, KIX = 3000, KUX = 3600, ZIX = 4200, GAX = 5400, KEX = 7000, SAX = 8000;
const ST = stadt(scene, STX, M), KI = kinderzimmer(scene, KIX, M), KU = esszimmer(scene, KUX, M), ZI = schlafzimmer(scene, ZIX, M), GA = garten(scene, GAX, M), KE = kerker(scene, KEX, M), SA = saal(scene, SAX, M);
const SETS = { ST: ST.g, KI: KI.g, KU: KU.g, ZI: ZI.g, GA: GA.g, KE: KE.g, SA: SA.g };
for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const ich = makeIch(scene), ich0 = makeIch(scene, { i: 1, mus: false }), ichP = makeIch(scene, { i: 2, prison: true, col: 0x9a9a94, scale: 1.0 }), ich4 = makeIch(scene, { i: 3, scale: .52, mus: false }), ich9 = makeIch(scene, { i: 4, scale: .74, mus: false }), ichS = makeIch(scene, { i: 1, mus: false });
const baby = makeBaby(scene), delila = makeDelila(scene), delilaG = makeDelila(scene, true), koenig = makeKoenig(scene), maedchen = makeMaedchen(scene), lotte = makeLotte(scene), mama = makeMama(scene), papa = makePapa(scene), heber = makeIch(scene, { i: 6, col: 0xe0562a, scale: 1.0 });
[ich, ich0, ichP, ich4, ich9, ichS].forEach(c => kitFace(c, 'hero')); kitFace(baby, 'kid'); kitFace(delila, 'girl'); kitFace(delilaG, 'girl'); kitFace(koenig, 'villain'); kitFace(maedchen, 'girl'); kitFace(lotte, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'plain'); kitFace(heber, 'plain');
const WACH = Array.from({ length: 12 }, (_, i) => makeWache(scene, i)); WACH.forEach((c, i) => kitFace(c, ['villain', 'plain', 'hero'][i % 3]));
const VOLK = Array.from({ length: 28 }, (_, i) => makeBuerger(scene, i)); VOLK.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'kid', 'hero'][i % 5]));
const KIND = Array.from({ length: 8 }, (_, i) => makeBuerger(scene, i + 50, true)); KIND.forEach((c, i) => kitFace(c, ['kid', 'girl', 'hero'][i % 3]));
const CR = VOLK; const MAIN = [ich, ich0, ichP, ich4, ich9, ichS, baby, delila, delilaG, koenig, maedchen, lotte, mama, papa, heber]; const POOL = [...MAIN, ...WACH, ...VOLK, ...KIND];
// melenas
const HM = { lot: maehne(scene, { n: 52, seed: 23, col: 0xf0dcb4, hi: 0xffffff, dk: 0xb89a6a, w: 1.1 }), ich: maehne(scene, { n: 54, seed: 5 }), kid: maehne(scene, { n: 34, seed: 9, w: 1.2 }), del: maehne(scene, { n: 48, seed: 3, col: 0x1a1626, hi: 0x3c3654, dk: 0x0a0810, back: .82 }), kng: maehne(scene, { n: 44, seed: 7, col: 0x5a3018, hi: 0x9a6236, dk: 0x2e160a, noBang: true, curl: .16, w: 1.25, back: 1.06 }), mad: maehne(scene, { n: 40, seed: 11, col: 0xd8581c, hi: 0xff9a50, dk: 0x8a2e0a, pony: 7 }), mam: maehne(scene, { n: 34, seed: 13, col: 0xc88a2a, hi: 0xf0c060, dk: 0x7a4a10 }), pap: maehne(scene, { n: 26, seed: 15, col: 0xb87a24, hi: 0xe0a850, dk: 0x6a4010 }), heb: maehne(scene, { n: 44, seed: 17, col: 0x3a2214, hi: 0x8a5a34, dk: 0x160c06 }) };
let HERDE = null; { const w = WACH[0]; const wp = q => ({ aLx: q * .7, aRx: -q * .7, aLe: .5, aRe: .5, lLx: -q * .6, lRx: q * .6, lLk: .1 + Math.max(0, q) * .6, lRk: .1 + Math.max(0, -q) * .6, lean: .06 }); w.setFace({ expr: 'determined', eyes: 'angry' }); HERDE = backe(w, [...Array.from({ length: 8 }, (_, i) => wp(Math.sin(i / 8 * 6.283))), { aLx: 2.4, aRx: 1.8, aLz: .9, aRz: 1.1, aLe: .6, aRe: .9, lLx: .8, lRx: -.5, lLk: .9, lRk: .6, lean: -.2 }, { aLx: 1.1, aRx: 2.9, aLz: 1.2, aRz: .6, lLx: -.6, lRx: 1.0, lLk: .4, lRk: 1.1, lean: .3 }], applyPose, scene, 210); }
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const HANT = P_(hantel()), BUS = P_(vwbus()), HAUS = P_((() => { const g = new THREE.Group(); const h = giebelhaus(g, 0, 0, 13, 0, 1, M, { y: 0 }); const e = new THREE.Mesh(new THREE.DodecahedronGeometry(8, 1), M.rock); e.scale.set(1.05, .32, 1.15); e.position.y = -1.3; g.add(e); const r = RNG(4); for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.22, 2 + r() * 2.4, 5), mat(0x6a4a2a, { roughness: 1 })); c.rotation.x = PI + (r() - .5) * .8; c.rotation.z = (r() - .5) * .8; c.position.set((r() - .5) * 12, -3.4, (r() - .5) * 13); g.add(c); } g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return g; })());
const GLAS = [P_(gurkenglas(1)), P_(gurkenglas(1))], MASCH = [P_(maschine()), P_(maschine())], EIM = P_(eimer()), KOF = P_(koffer()), FLA = P_(flasche()), KAP = P_(kapuze()), SEIL = P_(seile()), KAL = P_(kalender()), PLAK = P_(plakat()), SCH = [P_(schere()), P_(schere())], STUHL = P_(barbierstuhl()), KET = P_(kette(scene, 22)), KET2 = [P_(kette(scene, 12)), P_(kette(scene, 12))];
const TAU = P_(cyl(.17, .17, 1, mat(0xe0b870, { roughness: .9, map: canvasTex(32, 64, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a88858'; c.lineWidth = 6; for (let i = -2; i < 5; i++) { c.beginPath(); c.moveTo(0, i * 16); c.lineTo(w, i * 16 + 16); c.stroke(); } }, true) }), 12, scene)); TAU.material.map.repeat.set(1, 24);
const LOCK = new THREE.InstancedMesh(new THREE.TorusGeometry(.34, .075, 6, 12, 4), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5 }), 160); LOCK.frustumCulled = false; LOCK.castShadow = true; scene.add(LOCK); P_(LOCK);
const WASS = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0x5ac0f4, roughness: .03, transparent: true, opacity: .78, clearcoat: 1 }), 260); WASS.frustumCulled = false; WASS.userData.noAO = true; scene.add(WASS); P_(WASS);
const EISW = Array.from({ length: 10 }, () => P_(box(.42, .42, .42, new THREE.MeshPhysicalMaterial({ color: 0xeafaff, roughness: .04, transparent: true, opacity: .8, clearcoat: 1 }), .07, scene, 0, 0, 0)));
const SCHEIN = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .72), new THREE.MeshStandardMaterial({ map: canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#5ab86a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a6a34'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); txt(c, '€', w / 2, h / 2 + 4, 80, '#eafff0'); }), side: THREE.DoubleSide })); return P_(m); });
// partículas: confeti, polvo, chispas (instanciadas), lágrimas, sudor, óxido que se desprende, luciérnagas
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));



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


// noche: azul profundo con estrellas y luna, luciérnagas, ventanas cálidas
function night(fill = 30, o = {}) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.08; setSky([.02, .04, .14], [.06, .1, .28], [.16, .2, .4]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 600, -1200);
  hemi.intensity = .9; hemi.color.setRGB(.52, .62, 1); hemi.groundColor.setRGB(.26, .3, .4); sun.intensity = 1.3; sun.color.setRGB(.62, .72, 1); rim.intensity = 2; rim.color.setRGB(.6, .74, 1);
  scene.fog.color.setRGB(.06, .09, .2); scene.fog.density = o.fog ?? .0026; bloom.strength = .34; bloom.threshold = .78; FILL.intensity = fill; FILL.color.setRGB(.7, .8, 1); BIRDSON = 0; setEnv('night', .35); winLit(1.6); FLYK = o.flies ?? .5; }
// mazmorra: piedra azulada, antorchas naranjas y haz de luz fría
function dungeon(fill = 26) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.12; setSky([.01, .01, .02], [.01, .01, .02], [.02, .02, .03]); sky.moon.visible = false; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .75; hemi.color.setRGB(.62, .68, 1); hemi.groundColor.setRGB(.3, .22, .18); sun.intensity = .8; sun.color.setRGB(.6, .74, 1); rim.intensity = 1.6; rim.color.setRGB(.5, .66, 1); scene.fog.color.setRGB(.04, .05, .1); scene.fog.density = .004; bloom.strength = .34; bloom.threshold = .78; FILL.intensity = fill; FILL.color.setRGB(1, .82, .62); BIRDSON = 0; setEnv('in', .3); FLYK = 0; }
// interior: o.n noche (azul de ventana + velas) o día claro
function innen(o = {}) { MODE = 'in'; NUBEN.group.visible = false; sky.moon.visible = false; scene.fog.density = .0002; BIRDSON = 0; FLYK = 0; sun.color.setRGB(1, .93, .8); if (o.n) { renderer.toneMappingExposure = 1.1; hemi.intensity = .85; hemi.color.setRGB(.66, .66, 1); hemi.groundColor.setRGB(.42, .3, .26); sun.intensity = 1.1; sun.color.setRGB(.66, .74, 1); rim.intensity = 1.5; rim.color.setRGB(.7, .74, 1); FILL.intensity = o.fill ?? 34; FILL.color.setRGB(1, .84, .64); bloom.strength = .26; bloom.threshold = .82; setEnv('room', .3); } else { renderer.toneMappingExposure = 1.0; hemi.intensity = 1.0; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.62, .52, .44); sun.intensity = o.sun ?? 1.7; rim.intensity = 1.1; rim.color.setRGB(1, .95, .85); FILL.intensity = o.fill ?? 26; bloom.strength = .18; bloom.threshold = .88; setEnv('room', .45); } }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const c of MAIN) if (c.props.rockG) { c.props.rockG.rotation.x = 0; c.props.rockG.position.set(0, 0, 0); c.props.rockG.scale.set(1, 1, 1); }
  for (const k in HM) HM[k].off(); HERDE.off(); ich.kraft(1); heber.kraft(1); ichP.kraft(0); VOLK.concat(KIND).forEach(c => c.glatze(0)); GLAS.forEach(g => { g.userData.lid.position.y = 1.5; g.userData.lid.rotation.set(0, 0, 0); }); baby.props.curl.visible = true; baby.props.curl.scale.setScalar(1); SEIL.userData.burst(0); SA.PA.forEach(p => p.userData.crack(0)); KOF.userData.lid(0); LOCK.count = 0; WASS.count = 0; KU.TI.visible = true; KU.ST.forEach(s => s.visible = true); ZI.B.visible = true; ZI.set({ hour: 2.2 }); SCH.forEach(s => s.userData.open(.35)); KI.K.visible = true; SA.TH.forEach(t => t.visible = true); STUHL.visible = false;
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
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((1.4 + t * 4) * s * (.8 + r() * .5)); d.material.opacity = .75 * (1 - t / 1.2); }); }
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
// óxido que se desprende de la hoja
function rustFall(L, sw, t0, n = 30) { sw.updateMatrixWorld(true); RUSTP.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 3 + 7), t = L.lt - t0 - r() * .5; if (t < 0 || t > 1.4) return; const p = sw.localToWorld(V(0, .6 + r() * 2.8, 0)); show(m, p.x + (r() - .5) * 1.4 * t, Math.max(.1, p.y - 7 * t * t), p.z + (r() - .5) * 1.4 * t, t * 9, 1); }); }
const swTip = sw => { sw.updateMatrixWorld(true); return sw.localToWorld(V(0, 3.4, 0)); };
const swMid = sw => { sw.updateMatrixWorld(true); return sw.localToWorld(V(0, 2, 0)); };
const KEY = /^(Stadt|länger|Haare|stärker|Glatze|Gurkenglas|Eltern|Geburt|geschnitten|vier|VW|Bus|neun|Haus|neunzehn|Stärkste|Problem|König|Dienstag|kahl|rasieren|Wachen|Mädchen|Schere|nicht|zwei|Jahren|wachsen|Befehl|Rüstung|warf|Berg|niemand|zweihundert|besiegte|Frisur|perfekt|Gewalt|Plakat|Marktplatz|Million|Euro|Geheimnis|Kraft|Samstag|Freundin|Delila|Abend|Essen|Seilen|schwach|Nacht|Gefesselt|Tür|zerriss|Spaghetti|weinte|angelogen|nass|verliere|Eimer|Eiswasser|Kopf|weich|glänzend|Spülung|Schwarzkopf|Tag|Tage|Freitag|abschneidet|alles|Zentimeter|einen|lächelte|umarmte|sicher|Schoß|Haarschneidemaschine|Braun|leise|Verzeih|hochheben|Millimeter|Spiegel|Koffer|Geld|Arbeit|Sorge|nie|du|Millionärin|Kapuze|erkennt|Palast|Mühlstein|jemand|einziges|Mal|Jahr|feiern|Ketten|Saal|stärkste|lachten|Gold|Hüfte|müde|Säulen|lehnen|Klar|vergessen|lang)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

//@@PLANOS@@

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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); KAHL = false; s.fn(L); HK(); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T); koenig.umhang(T); for (const k in HM) HM[k].update(T);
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
window.DBG = { THREE, ich, HM, ST, KI, KU, ZI, GA, KE, SA, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera, P: [], VOLK, WACH };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
