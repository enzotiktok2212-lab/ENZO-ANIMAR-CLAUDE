// RIESE — «In dieser Stadt leben wir mitten zwischen den Hügeln von Lukas!»
// Pueblo entre las dos colinas de un gigante dormido. Núcleo en rikern.js, mundo en riwelt.js, reparto en rivolk.js.
// Motor de PFEIFER (HDRI, nubes, PBR, AO).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, pbrMat } from '../recursos/recursos.js';
import { UPD, LIT, WT, WIND, POW, POWC, G, glow, shade, dyn, cone, lathe, tube, gold, iron, bake, land, puderAll, pflanzen, Huegel, makeArm, makeFace, TEX } from './rikern.js';
import { tal, plaetze, hoehle, camping, auftakt, gigant, gesicht, stadion, wald, aussicht, keller, kanone, markt, wagen, dose, sack, pult, haus, schild, verbot, laterne } from './riwelt.js';
import { makeMatti, makeOma, makeProtz, makePolizist, makeJule, makeEmre, makeNico, makeNachbar, makeBarbier, makeTourist, makeTyp, klammer, mitKlammer } from './rivolk.js';
import { makeBuerger } from './havolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 140.38, U = W / 720;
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
const ENV = await loadEnv(renderer, ['kloofendal_48d_partly_cloudy_puresky', 'qwantani_sunset_puresky', 'farm_field', 'fireplace', 'approaching_storm']);
const ENVK = { day: ENV.kloofendal_48d_partly_cloudy_puresky, eve: ENV.qwantani_sunset_puresky, feld: ENV.farm_field, room: ENV.fireplace, storm: ENV.approaching_storm };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const AVG = {"clay_plaster": [0.1697, 0.1019, 0.0452], "stone_wall_04": [0.1698, 0.145, 0.126], "white_bricks": [0.2724, 0.2233, 0.157], "grey_roof_tiles": [0.1221, 0.109, 0.0737], "cobblestone_square": [0.2285, 0.1985, 0.1415], "patterned_cobblestone": [0.0835, 0.072, 0.0576], "gravel_road": [0.1918, 0.0985, 0.0511], "velour_velvet": [0.4205, 0.0267, 0.0621], "cobblestone_floor_08": [0.2956, 0.2689, 0.225], "leafy_grass": [0.3111, 0.2292, 0.101], "yellow_plaster": [0.2594, 0.1883, 0.0744], "rock_wall_08": [0.0847, 0.0712, 0.0568], "marble_tiles": [0.2646, 0.2224, 0.1699], "mossy_cobblestone": [0.1941, 0.1548, 0.0837], "square_pavers": [0.1048, 0.0454, 0.0336], "weathered_planks": [0.0804, 0.0571, 0.0435], "wood_table": [0.1273, 0.0517, 0.0216], "floral_jacquard": [0.0533, 0.0513, 0.06], "painted_plaster_wall": [0.4064, 0.3654, 0.3508], "herringbone_parquet": [0.2926, 0.1623, 0.0746], "red_slate_roof_tiles_01": [0.3197, 0.2811, 0.1587], "clay_roof_tiles": [0.1063, 0.0346, 0.0119], "white_stucco": [0.6842, 0.6517, 0.629], "mossy_rock": [0.1561, 0.1499, 0.0975], "thatch_roof_angled":[0.0910,0.0809,0.0682], "medieval_red_brick":[0.2254,0.1297,0.0848], "medieval_wood":[0.1798,0.1442,0.1133], "old_wood_floor":[0.0947,0.0663,0.0487], "wood_plank_wall":[0.0562,0.0330,0.0262], "park_dirt":[0.1931,0.1296,0.0472], "forest_ground_04":[0.1467,0.1029,0.0586], "snow_02":[0.3785,0.3779,0.3891], "sparse_grass":[0.0797,0.0477,0.0078], "grey_plaster":[0.2645,0.2416,0.1788], "bark_brown_01":[0.1805,0.1192,0.0427], "wood_shutter":[0.1881,0.0680,0.0191], "knitted_fleece":[0.0910,0.0707,0.0498], "kitchen_wood":[0.1632,0.1125,0.0690], "gingham_check":[.35,.2,.2]};
const pm_ = async (n, r, c, o = {}) => { const m = await pbrMat(n, r, { ...o }); const t = new THREE.Color(c), a = AVG[n]; m.color.setRGB(Math.min(6, t.r / a[0]), Math.min(6, t.g / a[1]), Math.min(6, t.b / a[2])); return m; };
const uv_ = (m, u) => { m.userData.uv = u; m.userData.keep = true; return m; };
const pmT = async (n, r, c, o) => { const m = await pm_(n, r, c, o); return m; };
const TX = async n => (await pbrMat(n, 1)).map;
const TPl = await TX('grey_plaster'); const TGr = await TX('mossy_rock'), TRo = await TX('rock_wall_08'), TPd = await TX('park_dirt'), TBk = await TX('bark_brown_01');
const PUTZC = [0xf7d9a0, 0xf2a98a, 0xa9d8c0, 0x9cc7ea, 0xf6e6b8, 0xe9a3b4, 0xc9b6e6, 0xb7dc8c];
const M = { pflaster: await pm_('cobblestone_floor_08', 3, 0xb09a80, { repY: 38 }), pflaster2: await pm_('cobblestone_floor_08', 8, 0xb09a80, { repY: 3 }), mauer: uv_(await pm_('stone_wall_04', 1, 0xb0a490), 6), dach: uv_(await pm_('clay_roof_tiles', 1, 0xc85a34), 5), dachB: uv_(await pm_('clay_roof_tiles', 1, 0xa03c3a), 5), ziegel: uv_(await pm_('medieval_red_brick', 1, 0xb8604a), 4), ziegelK: uv_(await pm_('medieval_red_brick', 1, 0x9a6a54), 7), villa: uv_(await pm_('white_stucco', 1, 0xf6f0e4), 8), wandG: uv_(await pm_('grey_plaster', 1, 0x9aa4a8), 8), holz: uv_(await pm_('kitchen_wood', 1, 0xa86f42), 4),
  haar: await pm_('bark_brown_01', 1, 0x5a3620, { repY: 5 }), haarS: mat(0xd8a870, { roughness: .8 }), glas: mat(0x8ad0ea, { roughness: .08, metalness: .35 }), rasenG: mat(0x4aa83a, { roughness: .95 }), gold: gold(), gold2: mat(0xd8901a, { metalness: .5, roughness: .32, emissive: 0x6a3c00, emissiveIntensity: .4 }) };
M.putz = []; for (const c of PUTZC) M.putz.push(uv_(await pm_('white_stucco', 1, c), 6));
M.holz.roughnessMap = null; M.holz.roughness = .75; for (const k of ['gold', 'gold2']) M[k].userData.keep = true;
M.wiese = [0x67a83a, 0x72ad3e, 0x5f9e44].map(c => land({ a: TEX.gras, b: TPd, ca: c, cb: 0x9a6a44, sa: .075, sb: .05, thr: -.1, soft: .3 }));
M.boden = land({ a: TEX.gras, ca: 0x64a038, sa: .07 }); M.weg = land({ a: TPd, ca: 0xb08a5c, sa: .08 });
M.fels = land({ a: TEX.gras, b: TGr, ca: 0x5f9a3a, cb: 0x9a8a74, sa: .09, sb: .09, thr: .72, soft: .22 });
const HAUTC = 0xe6a884; M.koerper = land({ a: TEX.gras, b: TRo, ca: 0x6fa844, cb: 0xe0a47e, sa: .03, sb: .02, thr: .8, soft: .22, con: .35 });
M.haut = land({ pw: { value: 0 }, a: TEX.gras, b: TRo, ca: 0x7aa84a, cb: HAUTC, sa: .2, sb: .06, thr: 1.02, soft: .1, bump: .5, con: .32 }); M.gesicht = land({ a: TEX.gras, b: TRo, ca: 0x78a848, cb: HAUTC, sa: .05, sb: .02, thr: 1.0, soft: .1, bump: .6, con: .32 }); M.lid = land({ a: TRo, ca: 0xd8946e, sa: .03, bump: .5, con: .32 }); M.nagel = mat(0xf6ead8, { roughness: .35 });
M.kahl = land({ a: TPd, ca: 0xb07a4c, sa: .06 }); M.haarboden = land({ a: TEX.gras, b: TPd, ca: 0x4f8a34, sa: .07 }); M.haarboden2 = land({ a: TPd, ca: 0xc08860, sa: .1 }); M.rasen = land({ a: TEX.gras, ca: 0x4fae3a, sa: .11, sh: .1 });
{ const t = canvasTex(1024, 1024, (c, w, h) => { const r = RNG(77); r(); const cs = ['#7fb24a', '#a8c257', '#d8c25a', '#5f9a40', '#8fbf58', '#c8a850', '#6faa48', '#e0cf72']; const cut = (x, y, a, b, n) => { if (n === 0 || (a < 90 && b < 90)) { c.fillStyle = cs[(r() * cs.length) | 0]; c.fillRect(x, y, a, b); c.strokeStyle = 'rgba(40,70,20,.28)'; c.lineWidth = 2; const v = r() < .5, st = 7 + r() * 6; c.beginPath(); for (let q = st; q < (v ? a : b); q += st) v ? (c.moveTo(x + q, y), c.lineTo(x + q, y + b)) : (c.moveTo(x, y + q), c.lineTo(x + a, y + q)); c.stroke(); c.strokeStyle = '#4a7a30'; c.lineWidth = 5; c.strokeRect(x, y, a, b); return; } const k = .3 + r() * .4; a > b ? (cut(x, y, a * k, b, n - 1), cut(x + a * k, y, a * (1 - k), b, n - 1)) : (cut(x, y, a, b * k, n - 1), cut(x, y + b * k, a, b * (1 - k), n - 1)); }; cut(0, 0, w, h, 6); }, true); t.repeat.set(4, 4); M.felder = mat(0xd8d8d8, { map: t, roughness: 1 }); }
const TAX = 0, PLX = 0, HOX = 0, FEX = 0, GIX = 0, FAX = 0, STX = 0, WAX = 0, AUX = 0, KLX = 0, OMX = 0, BAX = 0, GEX = 0, TFX = 0;
const ONLY = QS.get('sets')?.split(','); const mkS = (k, f) => (!ONLY || ONLY.includes(k)) ? f() : null;
const TA = tal(scene, TAX, M), PLZ = plaetze(scene, PLX, M), HO = hoehle(scene, HOX, M), FE = camping(scene, FEX, M), GI = gigant(scene, GIX, M), FA = gesicht(scene, FAX, M), AN = auftakt(scene, 0, M), ST = stadion(scene, STX, M), WA = wald(scene, WAX, M), AU = aussicht(scene, AUX, M), KL = keller(scene, KLX, M);
for (const k of ['OM', 'BA', 'GE', 'TF']) PLZ[k].position.x = 0;
const SETS = { TA: TA.g, OM: PLZ.OM, BA: PLZ.BA, GE: PLZ.GE, TF: PLZ.TF, HO: HO.g, FE: FE.g, GI: GI.g, FA: FA.g, ST: ST.g, WA: WA.g, AU: AU.g, KL: KL.g, AN: AN.g };
for (const k in SETS) { if (k !== 'ST') puderAll(SETS[k], POW); else puderAll(SETS[k], POW); SETS[k].updateMatrixWorld(true); }
// ---------- reparto ----------
const mat_ = makeMatti(scene), oma = makeOma(scene), protz = makeProtz(scene), POL = [0, 1, 2].map(i => makePolizist(scene, i)), jule = makeJule(scene), emre = makeEmre(scene), nico = makeNico(scene), nachbar = makeNachbar(scene), barb = makeBarbier(scene), tour = [0, 1].map(i => makeTourist(scene, i)), typ = makeTyp(scene, false), haft = makeTyp(scene, true);
const FR = [jule, emre, nico]; kitFace(mat_, 'kid'); kitFace(oma, 'girl'); kitFace(protz, 'plain'); POL.forEach((c, i) => kitFace(c, i ? 'plain' : 'mustache')); kitFace(jule, 'girl'); kitFace(emre, 'hero'); kitFace(nico, 'kid'); kitFace(nachbar, 'plain'); kitFace(barb, 'hero'); kitFace(tour[0], 'plain'); kitFace(tour[1], 'girl'); kitFace(typ, 'plain'); kitFace(haft, 'plain');
const VOLK = Array.from({ length: 20 }, (_, i) => makeBuerger(scene, i + 100)); VOLK.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'kid', 'hero'][i % 5]));
const KIND = Array.from({ length: 5 }, (_, i) => makeBuerger(scene, i + 131, true)); KIND.forEach((c, i) => kitFace(c, ['kid', 'girl', 'hero'][i % 3]));
const CR = VOLK, MAIN = [mat_, oma, protz, ...POL, ...FR, nachbar, barb, ...tour, typ, haft], POOL = [...MAIN, ...VOLK, ...KIND];
POOL.forEach(c => { mitKlammer(c); puderAll(c.root, POWC); });

const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
// el brazo y la mano de Lukas
const ARM = P_(makeArm(M)); ARM.traverse(o => { if (o.isMesh && !o.isSkinnedMesh) puderAll(o, POW); });
const DOSE = Array.from({ length: 6 }, (_, i) => P_(dose(null, 0, 0, 0, i))), SACK = Array.from({ length: 12 }, () => P_(sack(null))), KAN = [P_(kanone(null)), P_(kanone(null)), P_(kanone(null))], MK = [P_(markt(0)), P_(markt(1))], WG = P_(wagen());
const FEDER = P_((() => { const g = G(null), m = mat(0x7ab8f0, { roughness: .8, side: THREE.DoubleSide }), s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.7, .6, .7, 2.4, 0, 3.4); s.bezierCurveTo(-.7, 2.4, -.7, .6, 0, 0); const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }), m); g.add(f); cyl(.05, .07, 4.2, mat(0xffffff), 6, g, 0, 1.4, .03); return shade(g); })());
const KOFFER = P_((() => { const g = G(null); box(1.9, 1.3, .55, mat(0x6a3a1c, { roughness: .5 }), .12, g, 0, -.75, 0); box(2, .16, .6, gold(), .03, g, 0, -.5, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .07, 8, 16, PI), mat(0x3a1c0c)); h.position.y = -.1; g.add(h); return shade(g); })());
const SKATE = P_((() => { const g = G(null); box(1.5, .16, 4.6, mat(0xe8622a, { roughness: .5 }), .08, g, 0, .62, 0); for (const s of [-1, 1]) { const e = box(1.5, .16, .9, mat(0xe8622a), .08, g, 0, .78, s * 2.55); e.rotation.x = -s * .4; for (const q of [-1, 1]) { const w = cyl(.3, .3, .3, mat(0xf4f4f4), 16, g, q * .62, .3, s * 1.5); w.rotation.z = PI / 2; } } return shade(g); })());
const HOSE = P_((() => { const g = G(null); const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0304a'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.beginPath(); c.arc(x * 32 + 16, y * 32 + 16, 8, 0, 7); c.fill(); } }), m = mat(0xffffff, { map: t, roughness: .9, side: THREE.DoubleSide }), s = new THREE.Shape(); s.moveTo(-1.5, 1); s.lineTo(1.5, 1); s.lineTo(1.6, -.5); s.lineTo(.5, -.7); s.lineTo(0, 0); s.lineTo(-.5, -.7); s.lineTo(-1.6, -.5); const ge = new THREE.ShapeGeometry(s, 8), P = ge.attributes.position, U = ge.attributes.uv; for (let i = 0; i < P.count; i++) { const x = P.getX(i); U.setXY(i, P.getX(i) * .3, P.getY(i) * .3); P.setZ(i, -x * x * .28); } ge.computeVertexNormals(); g.add(new THREE.Mesh(ge, m)); const b = box(3, .2, .12, mat(0xe0304a), .05, g, 0, .95, -.25); b.scale.z = 1; return shade(g); })());
const TAFEL = P_((() => { const g = schild(5.6, 3.8, (c, w, h) => { c.fillStyle = '#22382e'; c.fillRect(0, 0, w, h); txt(c, 'STRAFE:', w / 2, 82, 92, '#ffffff'); txt(c, '12 JAHRE', w / 2, 208, 118, '#ffe24a'); }); return shade(g); })());
const WANNE = P_((() => { const g = G(null), w = mat(0xffffff, { roughness: .12 }), au = gold(); const l = lathe([[.9, .1], [2.0, .5], [2.4, 1.6], [2.55, 2.4], [2.75, 2.5], [2.6, 2.6], [2.3, 2.4], [2.1, 1.4], [0, .8]], w, g); l.scale.set(1, 1, 1.5); for (const a of [-1, 1]) for (const b of [-1, 1]) sphere(.4, au, g, a * 1.1, .2, b * 1.8, 10, 8); const wa = cyl(2.35, 2.35, .1, mat(0x7ad0f0, { roughness: .05 }), 30, g, 0, 2.0, 0); wa.scale.z = 1.5; const r = RNG(4); for (let i = 0; i < 46; i++) { const an = r() * 6.28, q = Math.sqrt(r()); sphere(.25 + r() * .4, mat(0xffffff, { roughness: .3 }), g, Math.cos(an) * q * 2.0, 2.1 + r() * .35, Math.sin(an) * q * 3.1, 10, 8); } cyl(.1, .1, 1.6, au, 8, g, 0, 3.2, -3.9); tube([[0, 3.9, -3.9], [0, 4.2, -3.5], [0, 3.8, -3.0]], .13, au, g); return shade(g); })());
const ENTE = P_((() => { const g = G(null), y = mat(0xffd21a, { roughness: .3 }); const b = sphere(.55, y, g, 0, .4, 0, 16, 12); b.scale.set(1, .8, 1.3); sphere(.38, y, g, 0, 1.0, .35, 14, 10); const s = cone(.17, .35, mat(0xff7a1a), g, 0, .95, .8, 8); s.rotation.x = PI / 2; for (const q of [-1, 1]) sphere(.06, mat(0x111111), g, q * .17, 1.1, .68, 6, 5); return shade(g); })());
const TASSE = P_((() => { const g = G(null), w = mat(0xffffff, { roughness: .15 }); lathe([[0, .1], [1.2, .1], [1.5, .5], [1.6, 2.4], [1.75, 2.5], [1.62, 2.55], [1.45, 2.3], [1.4, 2.0]], w, g); const h = new THREE.Mesh(new THREE.TorusGeometry(.75, .18, 10, 22), w); h.position.set(2.0, 1.35, 0); g.add(h); const ge = new THREE.PlaneGeometry(2.9, 2.9, 40, 40); ge.rotateX(-PI / 2); const c = new THREE.Mesh(new THREE.CircleGeometry(1.46, 48, 0, 6.283).rotateX(-PI / 2), mat(0x4a2410, { roughness: .08, metalness: .1 })); c.position.y = 2.1; g.add(c); const RI = [0, 1, 2].map(i => { const t = new THREE.Mesh(new THREE.TorusGeometry(1, .045, 6, 40), mat(0xa8683a, { roughness: .1 })); t.rotation.x = PI / 2; t.position.y = 2.12; g.add(t); return t; }); const l = textPlane(1.9, 1.2, 304, 192, (x, W_, H_) => { x.clearRect(0, 0, W_, H_); txt(x, 'I ♥', W_ / 2, 60, 80, '#e0304a'); txt(x, 'LUKAS', W_ / 2, 138, 82, '#16244e'); }, .1); l.position.set(0, 1.35, 1.62); g.add(l); g.userData.ri = RI; shade(g); g.userData.set = T => RI.forEach((t, i) => { const k = (T * 1.6 + i / 3) % 1; t.scale.setScalar(.1 + k * 1.3); }); return g; })());
const SCHUH = [-1, 1].map(s => P_((() => { const g = G(null), m = mat(0x14121c, { roughness: .2 }); box(1.05, .9, 1.9, m, .3, g, 0, .5, .3); box(1.0, 1.1, 1.0, m, .2, g, 0, .9, -.3); box(1.15, .2, 2.1, mat(0x5a2a9a), .05, g, 0, .1, .3); box(.5, .4, .1, gold(), .04, g, 0, .8, 1.25); const o = cyl(.36, .36, .1, mat(0x000000), 14, g, 0, 1.44, -.3); return shade(g); })()));
const SCHERE = P_((() => { const g = G(null), r = mat(0xe0182e, { roughness: .3 }), st = mat(0xe8eef4, { metalness: .8, roughness: .2 }); const H_ = [-1, 1].map(s => { const q = G(g); const b = box(.34, 3.4, .1, st, .04, q, 0, 1.7, s * .06); const h = new THREE.Mesh(new THREE.TorusGeometry(.55, .15, 10, 22), r); h.position.set(s * .5, -.9, 0); q.add(h); const c = box(.28, .8, .16, r, .05, q, s * .12, -.2, 0); return q; }); g.userData.set = k => H_.forEach((q, i) => { q.rotation.z = (i ? -1 : 1) * k * .4; }); sphere(.14, gold(), g, 0, 0, .1, 8, 6); return shade(g); })());
const QUASTE = P_((() => { const g = G(null); const s = sphere(.9, mat(0xffd8ec, { roughness: 1 }), g, 0, .5, 0, 22, 16); s.scale.y = .72; const r = RNG(2); for (let i = 0; i < 40; i++) { const a = r() * 6.28, b = r() * 1.9, q = sphere(.2, mat(i % 2 ? 0xffe8f4 : 0xffc8e2, { roughness: 1 }), g, Math.cos(a) * Math.sin(b) * .8, .55 + Math.cos(b) * .55, Math.sin(a) * Math.sin(b) * .8, 7, 6); } cyl(.5, .5, .16, gold(), 18, g, 0, -.1, 0); sphere(.24, gold(), g, 0, -.3, 0, 10, 8); return shade(g); })());
const MIKRO = P_((() => { const g = G(null); cyl(.14, .1, 1.3, mat(0x22242c), 12, g, 0, 0, 0); const k = sphere(.32, mat(0x9aa0a8, { metalness: .7, roughness: .35 }), g, 0, .85, 0, 16, 12); cyl(.3, .24, .2, gold(), 14, g, 0, .6, 0); return shade(g); })());
const STRICK = P_((() => { const g = G(null), y = mat(0xff8ac0, { roughness: 1 }); for (const s of [-1, 1]) { const n = cyl(.05, .05, 2.4, gold(), 8, g, s * .5, .3, 0); n.rotation.z = s * .8; sphere(.12, mat(0xe0304a), g, s * 1.35, -.52, 0, 8, 6); } const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#ff8ac0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(140,20,80,.4)'; c.lineWidth = 3; for (let b = 0; b < 12; b++) for (let a = 0; a < 12; a++) { c.beginPath(); c.moveTo(a * 11, b * 11); c.lineTo(a * 11 + 5, b * 11 + 8); c.lineTo(a * 11 + 11, b * 11); c.stroke(); } }); box(1.3, 1.9, .14, mat(0xffffff, { map: t, roughness: 1 }), .05, g, 0, -.5, .05); return shade(g); })());
const KNAEUEL = P_((() => { const g = G(null), m = mat(0xff8ac0, { roughness: 1 }); sphere(.7, m, g, 0, .7, 0, 18, 14); for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.7, .05, 6, 28), mat(0xff6ab0, { roughness: 1 })); t.position.y = .7; t.rotation.set(i, i * 1.7, i * .6); g.add(t); } return shade(g); })());
const SCHLUESSEL = P_((() => { const g = G(null), a = gold(); const t = new THREE.Mesh(new THREE.TorusGeometry(.5, .14, 10, 22), a); t.position.y = .5; g.add(t); cyl(.13, .13, 1.9, a, 10, g, 0, -.9, 0); box(.5, .22, .16, a, .03, g, .3, -1.4, 0); box(.4, .22, .16, a, .03, g, .25, -1.75, 0); const l = box(1.5, .7, .1, mat(0xff9ac4), .05, g, 0, 1.4, 0); const p = textPlane(1.4, .6, 224, 96, (c, w, h) => { c.clearRect(0, 0, w, h); txt(c, 'KELLER', w / 2, h / 2 + 3, 54, '#fff'); }); p.position.set(0, 1.4, .07); g.add(p); return shade(g); })());
const KISTE = Array.from({ length: 10 }, (_, i) => P_((() => { const g = G(null), m = mat([0xc88a4a, 0xb87a3e, 0xd89a58][i % 3], { roughness: .85 }); box(2.6, 2.2, 2.6, m, .06, g, 0, 1.1, 0); box(.5, 2.24, 2.64, mat(0xe8d0a0), .02, g, 0, 1.1, 0); return shade(g); })()));
const HK2 = P_((() => { const g = G(null); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { box(4, .66, .2, M.holz, .03, g, 0, .4 + k * .8, s * 1.9); box(.2, .66, 3.8, M.holz, .03, g, s * 1.9, .4 + k * .8, 0); } for (const a of [-1, 1]) for (const b of [-1, 1]) box(.45, 3.3, .45, M.holz, .04, g, a * 1.9, 1.65, b * 1.9); box(4, .2, 4, M.holz, .03, g, 0, 3.25, 0); return shade(g); })());
const SCHIRM = P_((() => { const g = G(null); const u = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 8, 0, 6.283, 0, 1.15), mat(0xffffff, { side: THREE.DoubleSide, map: canvasTex(256, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#e0304a' : '#ffffff'; c.fillRect(i * 32, 0, 32, h); } }) })); u.position.y = 1.2; g.add(u); cyl(.07, .07, 4.6, mat(0x6a3a1c), 8, g, 0, 1.4, 0); return shade(g); })());
const AUTO = Array.from({ length: 4 }, (_, i) => P_((() => { const g = G(null), c = mat([0xe03a2a, 0x2a8ae0, 0xffc82a, 0x3ab86a][i], { roughness: .3, metalness: .2 }), gl = mat(0x9adcf0, { roughness: .08 }), bk = mat(0x1a1a20); box(4.4, 1.6, 8.4, c, .5, g, 0, 1.7, 0); box(3.9, 1.7, 4.4, gl, .5, g, 0, 3.1, -.3); box(4.0, .3, 3.8, c, .14, g, 0, 3.95, -.3); for (const s of [-1, 1]) { for (const z of [-2.6, 2.6]) { const w = cyl(1, 1, .8, bk, 22, g, s * 2, 1, z); w.rotation.z = PI / 2; const h = cyl(.5, .5, .9, mat(0xd8dce2, { metalness: .6, roughness: .3 }), 14, g, s * 2, 1, z); h.rotation.z = PI / 2; } const l = cyl(.42, .42, .2, glow(0xfff2c0, .7), 14, g, s * 1.4, 1.9, 4.2); l.rotation.x = PI / 2; } box(4.2, .4, .5, mat(0xd8dce2, { metalness: .7, roughness: .3 }), .1, g, 0, 1.1, 4.2); return shade(g); })()));
const KROEL = P_((() => { const g = G(null), r = mat(0xb8242e, { roughness: .35 }); for (const a of [-1, 1]) { cyl(.2, .2, 14, r, 8, g, a * 1.1, 7, 0); } for (let k = 0; k < 14; k++) box(2.2, .2, .24, r, .04, g, 0, .8 + k, 0); return shade(g); })());
const RASIER = P_((() => { const g = G(null), a = gold(); cyl(.16, .2, 2, a, 12, g, 0, 0, 0); box(1.5, .4, .5, mat(0xe8eef4, { metalness: .8, roughness: .2 }), .08, g, 0, 1.1, .1); return shade(g); })());
const FLAKON = P_((() => { const g = G(null), m = new THREE.MeshPhysicalMaterial({ color: 0x5ad0ff, roughness: .06, transparent: true, opacity: .85 }); box(1.1, 1.5, .7, m, .18, g, 0, .75, 0); cyl(.26, .26, .5, gold(), 14, g, 0, 1.7, 0); const l = textPlane(.9, .5, 180, 100, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); txt(c, 'PARFÜM', w / 2, h / 2 + 2, 44, '#2a5ad8'); }); l.position.set(0, .7, .37); g.add(l); return shade(g); })());
const SCHUESSEL = P_((() => { const g = G(null); lathe([[0, .1], [.8, .1], [1.5, .9], [1.6, 1.2], [1.45, 1.1], [.7, .3]], mat(0x4ac0e0, { roughness: .2 }), g); const s = sphere(1.3, mat(0xffffff, { roughness: 1 }), g, 0, 1.0, 0, 18, 10); s.scale.y = .5; return shade(g); })());
const MEHL = Array.from({ length: 4 }, (_, i) => P_((() => { const g = G(null), z = i % 2; box(1.5, 2.1, .95, mat(z ? 0xffb8d8 : 0xf4e6c8, { roughness: .9 }), .16, g, 0, 0, 0); for (const s of [-1, 1]) { const l = textPlane(1.3, .9, 260, 180, (c, w, h) => { c.clearRect(0, 0, w, h); if (z) { txt(c, 'PUDER-', w / 2, 58, 62, '#b0306a'); txt(c, 'ZUCKER', w / 2, 124, 62, '#b0306a'); } else txt(c, 'MEHL', w / 2, h / 2 + 4, 88, '#7a4a1a'); }); l.position.set(0, 0, s * .5); if (s < 0) l.rotation.y = PI; g.add(l); } return shade(g); })()));
const ORT = P_((() => { const g = G(null); const s = schild(7.4, 4.4, (c, w, h) => { c.fillStyle = '#ffd92a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#111'; c.lineWidth = 12; c.beginPath(); c.roundRect(12, 12, w - 24, h - 24, 30); c.stroke(); txt(c, 'HÜGELSTADT', w / 2, 118, 104, '#111'); c.fillStyle = '#111'; c.fillRect(24, 196, w - 48, 8); txt(c, 'auf LUKAS', w / 2, 274, 96, '#c8142a'); }); s.position.y = 6; g.add(s); for (const q of [-1, 1]) cyl(.16, .16, 5, mat(0xaab2ba, { metalness: .6, roughness: .3 }), 10, g, q * 2.6, 2.4, -.1); return shade(g); })());
const PREIS = P_((() => { const g = G(null); const s = schild(8.4, 5.4, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8142a'; c.fillRect(0, 0, w, 130); txt(c, 'BODEN RECHTS', w / 2, 68, 84, '#fff'); txt(c, '5 €', w * .5, 270, 190, '#111'); txt(c, 'PRO WIESE', w / 2, 392, 60, '#c8142a'); }); s.position.y = 6; g.add(s); for (const q of [-1, 1]) box(.4, 4, .4, M.holz, .04, g, q * 2.8, 1.8, -.1); return shade(g); })());
// fachada con cuatro ventanas abiertas; detrás se colocan los vecinos (planta baja y=3.0, alta y=12)
const FEN = P_((() => { const g = G(null), w = M.putz[1], bm = mat(0x4a2a18, { roughness: .8 }), wh = mat(0xf8f2e6), sh_ = mat(0x2a7a58, { roughness: .6 }); const cx = [-5.2, 5.2], cy = [6.6, 15.8], ww = 5.6, hh = 5.6; box(22, cy[0] - hh / 2, 1, M.mauer, 0, g, 0, (cy[0] - hh / 2) / 2, 0); box(22, cy[1] - cy[0] - hh, 1, w, 0, g, 0, (cy[0] + cy[1]) / 2, 0); box(22, 5, 1, w, 0, g, 0, cy[1] + hh / 2 + 2.5, 0); for (const y of cy) { box(4.8, hh, 1, w, 0, g, 0, y, 0); for (const s of [-1, 1]) box(3, hh, 1, w, 0, g, s * 9.5, y, 0); } box(22, 23, .6, mat(0x5a4436, { roughness: 1 }), 0, g, 0, 11.5, -7); for (const y of [3, 12.2]) box(22, .5, 7, bm, 0, g, 0, y - .3, -3.8); for (const y of [2.8, 11.2, 20.4]) box(22.4, .7, 1.3, bm, .04, g, 0, y, .05); for (const x of [-10.8, 0, 10.8]) box(.7, 19, 1.3, bm, .04, g, x, 11.6, .05); for (const x of cx) for (const y of cy) { for (const s of [-1, 1]) { box(.35, hh, 1.3, wh, .03, g, x + s * ww / 2, y, .1); const l = box(2.6, hh, .25, sh_, .04, g, x + s * (ww / 2 + 1.2), y, .75); for (let k = 0; k < 6; k++) box(2.1, .12, .1, wh, .01, g, x + s * (ww / 2 + 1.2), y - 2.2 + k * .9, .92); } box(ww + .4, .4, 1.8, wh, .05, g, x, y - hh / 2, .3); box(ww, .4, 1.2, wh, .03, g, x, y + hh / 2, .1); } for (const x of cx) box(ww, .7, 1, M.holz, .1, g, x, cy[1] - hh / 2 - .7, 1); for (let i = 0; i < 20; i++) sphere(.4, mat([0xe0304a, 0xffc83a, 0xff7ab0, 0xffffff][i % 4]), g, cx[i % 2] - 2.4 + (i >> 1) * .54, cy[1] - hh / 2 - .2 + (i % 3) * .1, 1.3, 8, 6); bake(g); return shade(g); })());
const LAT0 = P_((() => { const g = G(null); laterne(g, 0, 0, 1); g.scale.setScalar(1); return g; })());
const BFUSS = [-1, 1].map(s => P_((() => { const g = G(null), m = mat(0xf2b99a, { roughness: .7 }); box(.98, .5, 1.3, m, .16, g, 0, 0, 0); for (let k = 0; k < 5; k++) { const r = k === 0 ? .17 : .12; sphere(r, m, g, s * -(.36 - k * .19), .02, .68 - k * .03, 10, 8); } return shade(g); })()));
const BALL = P_((() => { const g = G(null); sphere(1.1, mat(0xffffff, { roughness: .4, map: canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a22'; for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) { c.beginPath(); for (let k = 0; k < 5; k++) c.lineTo(x * 43 + (y % 2) * 21 + 20 + Math.cos(k * 1.256) * 11, y * 42 + 22 + Math.sin(k * 1.256) * 12); c.fill(); } }) }), g, 0, 1.1, 0, 26, 18); return shade(g); })());
const GELD = Array.from({ length: 8 }, () => P_((() => { const g = G(null); const c = cyl(.55, .55, .13, gold(), 24, g, 0, 0, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(.42, .04, 6, 24), gold()); t.rotation.x = PI / 2; t.position.y = .07; g.add(t); return shade(g); })()));
const HAAR1 = P_((() => { const g = G(null), pts = []; for (let k = 0; k < 14; k++) pts.push([Math.sin(k * .5) * .5 * k / 13, k * 1.0, 0]); tube(pts, .62, M.haar, g, 60, 12); for (let i = 0; i < 9; i++) { const q = sphere(.45, mat(0xc89a6a, { roughness: 1 }), g, Math.cos(i * .7) * .6, .1 + (i % 3) * .3, Math.sin(i * .7) * .6, 8, 6); } const t = cyl(.6, .6, .1, M.haarS, 16, g, Math.sin(6.5) * .5, 13.05, 0); return shade(g); })());
const SCHAUM = Array.from({ length: 9 }, (_, i) => P_((() => { const g = G(null), m = mat(0xffffff, { roughness: .6 }); sphere(.2, m, g, 0, 0, 0, 12, 9); sphere(.15, m, g, .1, .12, .02, 10, 8); sphere(.14, m, g, -.1, -.1, .03, 10, 8); return shade(g); })()));
const PFL = [0, 1, 2].map(() => P_((() => { const g = G(null); box(.42, .15, .04, mat(0xe8b088, { roughness: .8 }), .03, g, 0, 0, 0); box(.14, .12, .05, mat(0xfff4e8), .02, g, 0, 0, .01); return shade(g); })()));
const HOCKER = P_((() => { const g = G(null), r = mat(0xa81c2a, { roughness: .35 }), a = gold(); cyl(1.5, 1.5, .5, r, 28, g, 0, 2.3, 0); cyl(1.55, 1.55, .12, a, 28, g, 0, 2.05, 0); cyl(.25, .25, 1.9, a, 14, g, 0, 1.1, 0); cyl(1.2, 1.4, .25, a, 28, g, 0, .15, 0); return shade(g); })());
const BUSCH1 = P_((() => { const g = G(null), e = mat(0x7a5232, { roughness: 1 }), h1 = mat(0x5da034, { roughness: .9 }), h2 = mat(0x7fc23e, { roughness: .9 }); const b = sphere(.85, e, g, 0, .1, 0, 14, 10); b.scale.y = .5; const r = RNG(4); for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * .75, q = cone(.12, .8 + r() * .7, i % 2 ? h1 : h2, g, Math.cos(a) * d, .75, Math.sin(a) * d, 6); q.rotation.set(Math.sin(a) * d * .7, 0, -Math.cos(a) * d * .7); } return shade(g); })());
const PFOSTEN = P_((() => { const g = G(null); box(.35, 5, .35, M.holz, .04, g, 0, 2.5, 0); const s = schild(4.6, 1.7, (c, w, h) => { c.fillStyle = '#ffd92a'; c.fillRect(0, 0, w, h); txt(c, 'STADT 9 KM', w / 2, h / 2 + 4, 66, '#111'); }, 80); s.position.set(0, 4.6, .3); s.rotation.z = -.05; g.add(s); return shade(g); })());
const HBEIN = [0, 1].map(() => P_((() => { const g = G(null); box(.92, 2.0, .92, mat(0x3a1a6a, { roughness: .7 }), .12, g, 0, .35, 0); box(1.0, .22, 1.0, mat(0xf0b428, { roughness: .5 }), .05, g, 0, -.6, 0); box(.6, .5, .6, mat(0xf2b99a, { roughness: .7 }), .1, g, 0, -.85, 0); return shade(g); })()));
const setsAus = () => { for (const k in SETS) SETS[k].visible = false; };
// nubes de polvo, perfume o viento (sprites) y rachas de aire
const NEBT = canvasTex(256, 256, (c, w, h) => { const r = RNG(9); for (let i = 0; i < 22; i++) { const a = r() * 6.28, q = r() * .26, x = w * (.5 + Math.cos(a) * q), y = h * (.5 + Math.sin(a) * q), rr = w * (.1 + r() * .14); const g = c.createRadialGradient(x, y - rr * .2, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(.6, 'rgba(238,238,246,.2)'); g.addColorStop(1, 'rgba(225,225,240,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const NEB = Array.from({ length: 220 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: NEBT, transparent: true, depthWrite: false, fog: false })); s.userData.noAO = true; return P_(s); }); let NN = 0;
const puff = (x, y, z, s, op, col = 0xffffff, rot = 0) => { if (NN >= NEB.length || op <= .01) return; const p = NEB[NN++]; p.visible = true; p.position.set(x, y, z); p.scale.set(s, s, 1); p.material.opacity = Math.min(1, op); p.material.color.set(col); p.material.rotation = rot; };
const BOE = Array.from({ length: 16 }, (_, i) => P_((() => { const r = RNG(i * 7 + 3); r(); const pts = Array.from({ length: 9 }, (_, k) => new THREE.Vector3(Math.sin(k * .8 + i) * .7, Math.sin(k * .6 + i * 2) * .8, k * 2.2)); if (false) { for (let k = 0; k < 9; k++) pts.push(new THREE.Vector3(Math.sin(8 * .8 + i) * .7, 1.6 - Math.cos(k * .75) * 1.8, 17.6 + Math.sin(k * .75) * 1.8)); } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .06, 5); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false, fog: false })); m.userData.noAO = true; return m; })()));
const BLATT = new THREE.InstancedMesh(new THREE.CircleGeometry(.34, 5).scale(.6, 1.1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: .9 }), 160); BLATT.frustumCulled = false; BLATT.castShadow = true; scene.add(BLATT); P_(BLATT);

const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));
const LAMP = new THREE.PointLight(0xffbe82, 0, 60, 1.4); scene.add(LAMP);

// ---------- ambiente ----------
const AIR = aire(scene, 300); const FLIES = aire(scene, 400); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, FLYK = 0;
const winLit = k => LIT.forEach(m => m.emissiveIntensity = k);
let SNOW = 0;
function base(o = {}) { MODE = 'day'; NUBEN.group.visible = true; SUNV = V(...(o.sun ?? [-85, 120, 95])); sky.moon.visible = false; const u = sky.sky.material.uniforms; u.cloud.value = o.cloud ?? .85; u.starK.value = 0; rim.intensity = 1.8; FILL.intensity = o.fill ?? 0; bloom.strength = .16; bloom.threshold = .9; BIRDSON = o.birds ?? 1; FLYK = 0; winLit(.12); }
// día de verano: azul limpio, sol cálido
function day(o = {}) { base(o); renderer.toneMappingExposure = o.exp ?? 1.0; setSky([.1, .38, .86], [.4, .7, .96], [.88, .95, .98]); hemi.intensity = .95; hemi.color.setRGB(.8, .91, 1); hemi.groundColor.setRGB(.56, .6, .36); sun.intensity = 3.2; sun.color.setRGB(1, .93, .78); rim.color.setRGB(1, .96, .86); scene.fog.color.setRGB(.7, .85, .96); scene.fog.density = o.fog ?? .0016; setEnv('day', .5); }
// las cuatro de la tarde: sol bajo y dorado
function gold_(o = {}) { base({ sun: [-110, 70, 70], ...o }); renderer.toneMappingExposure = o.exp ?? 1.04; setSky([.16, .38, .76], [.62, .7, .82], [1, .84, .58]); hemi.intensity = .85; hemi.color.setRGB(.82, .86, 1); hemi.groundColor.setRGB(.6, .5, .32); sun.intensity = 3.3; sun.color.setRGB(1, .8, .52); rim.intensity = 2.4; rim.color.setRGB(1, .82, .56); scene.fog.color.setRGB(.94, .82, .66); scene.fog.density = o.fog ?? .0024; bloom.strength = .22; setEnv('eve', .42); }
// peligro: nubes de tormenta y luz rojiza
function alarm(o = {}) { base({ sun: [-90, 90, 80], cloud: 1, birds: 0, ...o }); renderer.toneMappingExposure = o.exp ?? 1.06; setSky([.2, .2, .36], [.5, .36, .44], [.98, .56, .36]); hemi.intensity = .85; hemi.color.setRGB(.82, .78, .96); hemi.groundColor.setRGB(.52, .38, .3); sun.intensity = 2.8; sun.color.setRGB(1, .72, .5); rim.intensity = 2.6; rim.color.setRGB(1, .56, .36); scene.fog.color.setRGB(.7, .5, .48); scene.fog.density = o.fog ?? .003; bloom.strength = .24; setEnv('storm', .5); winLit(.8); }
// polvo en el aire: luz blanca y suave
function weiss(o = {}) { base({ birds: 0, ...o }); renderer.toneMappingExposure = o.exp ?? .86; setSky([.42, .64, .92], [.7, .84, .97], [.96, .97, 1]); hemi.intensity = .8; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.66, .68, .76); sun.intensity = 2.5; sun.color.setRGB(1, .9, .76); rim.color.setRGB(1, .95, .9); scene.fog.color.setRGB(.88, .92, .98); scene.fog.density = o.fog ?? .0045; bloom.strength = .1; setEnv('day', .4); }
// el final: luz verdosa
function stink(o = {}) { base({ sun: [-100, 80, 70], cloud: 1, birds: 0, ...o }); renderer.toneMappingExposure = o.exp ?? .98; setSky([.22, .34, .4], [.5, .62, .42], [.88, .9, .46]); hemi.intensity = .85; hemi.color.setRGB(.88, .96, .8); hemi.groundColor.setRGB(.5, .5, .3); sun.intensity = 2.6; sun.color.setRGB(1, .9, .58); rim.color.setRGB(.86, 1, .5); rim.intensity = 2.4; scene.fog.color.setRGB(.72, .78, .5); scene.fog.density = o.fog ?? .0036; setEnv('storm', .5); winLit(.6); }
// interiores: celda y sótano
function innen(o = {}) { base({ birds: 0, sun: [-60, 90, 90], ...o }); MODE = 'in'; NUBEN.group.visible = false; scene.fog.density = .0004; renderer.toneMappingExposure = o.exp ?? 1.12; setSky([.1, .38, .86], [.4, .7, .96], [.88, .95, .98]); hemi.intensity = .75; hemi.color.setRGB(.9, .93, 1); hemi.groundColor.setRGB(.6, .46, .36); sun.intensity = o.sunk ?? 2; sun.color.setRGB(1, .92, .78); rim.intensity = 1.2; rim.color.setRGB(1, .9, .8); FILL.intensity = o.fill ?? 40; FILL.color.setRGB(1, .93, .84); bloom.strength = .22; setEnv('room', .36); winLit(1); }
function hideAll() { NN = 0;
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.props.kl.visible = false; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  if (oma.props.rockG) { oma.props.rockG.rotation.x = 0; oma.props.rockG.position.set(0, 0, 0); oma.props.rockG.scale.set(1, 1, 1); }
  ARM.userData.pose(0); ARM.userData.green.forEach(t => { t.visible = true; }); MK.forEach(m => m.userData.flat(0)); KAN.forEach(k => k.userData.fire(0)); TA.VI.forEach(v => v.K.userData.fire(0)); SCHERE.userData.set(.6);
  POW.value = POWC.value = 0; WIND.value = .3; TA.TU.userData.set(16, 0); TA.TU.userData.horn(0, 0); TA.PU.userData.mi.visible = true; PLZ.TF.userData.tage(412); PLZ.TF.userData.K.visible = false; PLZ.TF.userData.B.visible = true; TA.g.position.set(TAX, 0, 0); TA.g.rotation.set(0, 0, 0); [...TA.H, ...AN.H].forEach(h => { h.m.scale.setScalar(1); });
  HO.gr.intensity = 0; HO.SG.position.set(0, 21.5, 12); HO.SG.rotation.set(0, 0, 0); HO.SG.visible = true; HO.KI.visible = false; FE.MI.forEach(m => { m.visible = false; }); GI.HG.scale.setScalar(1); GI.HG.position.set(0, 0, 0); GI.K.scale.setScalar(1); GI.WD.visible = true; GI.GL.visible = GI.SD.visible = GI.PK.visible = false; FA.F.userData.set({}); M.rasen.userData.U.uRed.value = 0; ST.BU.visible = false; ST.PK.forEach((p, i) => { p.visible = false; p.scale.set(1, 1, 1); if (i === 1) p.position.x = 8; }); ST.S.position.y = ST.sm.position.y = 0; ST.BN.position.y = 31; ST.TOR[1].visible = ST.SL.visible = true; protz.props.hut.position.set(0, 1.24, -.02); protz.props.hut.rotation.set(0, 0, -.07); oma.props.brille.position.y = 1.16; oma.props.brille.visible = true; tour[0].props.hut.visible = true; FA.F.rotation.set(0, 0, 0); FA.F.scale.set(1, 1, 1); FA.KU.forEach(k => k.hd.rotation.set(0, 0, 0)); GI.HG.rotation.set(0, 0, 0); WA.RZ.rotation.set(0, 0, 0); ST.RB.forEach(r => { r.rotation.set(0, 0, 0); }); ST.SL.visible = true; ST.SL.position.set(0, 4.6, 3.7); ST.LN.visible = true; ST.sm.visible = true; WA.FA.forEach(q => { q.visible = false; q.rotation.set(0, 0, 0); q.position.y = 0; }); WA.ST.forEach(q => { q.visible = false; }); WA.RZ.visible = false; WA.im.visible = WA.cr.visible = true; WA.GR.visible = true; KL.TT.forEach(t => { t.rotation.y = 0; });
  NUBEN.group.position.set(0, 0, 0); LAMP.intensity = 0; SNOW = 0; BLATT.count = 0;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SPARK.count = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; SHAKE = 0; DOF = 1; day(); }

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
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .55 * s)); SWEAT[i].scale.set(.55 * s, .8 * s, .55 * s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(.6 * s); } };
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
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 4.3) { dist *= 1.2; if (dist2 != null) dist2 *= 1.2; const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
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
const KEY = /^(Stadt|Hügeln|Lukas|Riese|Bauch|schläft|tausend|jucken|kratzt|zwei|Supermärkte|verboten|kitzelt|Gefängnis|Skateboard|Zwölf|Jahre|Hügel|fünf|Felsen|Finger|Miete|rechts|billiger|Rechtshänder|vier|heult|Sirene|Höhle|große|Wind|Touristen|gepupst|Wäscheklammer|Wäsche|Reichen|Parfümkanonen|Pups|Vanille|Matti|sechzehn|Oma|Einzige|vierzig|Babypuder|verrückte|Puder-Oma|wund|Protzmann|Fußballstadion|Gold|billig|Wald|abholzen|Haare|Eröffnung|färbte|weiß|Verhaftet|Puder|Freunde|nicht|größter|Fehler|Rasen|rot|Pickel|Autos|rasiert|juckt|plötzlich|Hand|Erde|Stelle|Rasieren|brennt|zuckte|Luft|Nachbar|Badewanne|Drei|schneller|rannte|kommt|Keller|wusste|drei|Säcken|Säcke|flüchtete|Minuten|Hintern|Anfang|Mikrofon|Enkel|Tal|Ersten|regnete|Mehl|Puderzucker|Fenstern|Uhr|riesige|weiße|Wolke|stehen|Köpfen|sank|langsam|Bürgermeister|Kopf|gepustet|Schuhe|bebte|Boden|sprach|Aaah|gut|Danke|Problem|kleinen|großen|zurück|mehr|grummelte|um)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas de RIESE =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, gold: gold_, alarm, weiss, stink };
const SX = { TA: TAX, OM: OMX, BA: BAX, GE: GEX, TF: TFX, HO: HOX, FE: FEX, GI: GIX, FA: FAX, ST: STX, WA: WAX, AU: AUX, KL: KLX, AN: 0 };
// escenario + luz + sombras. o: {c: centro de la sombra, sh: radio, w: viento, …luz}
const FOG = { AN: .00045, GI: .00025, FA: .0008, AU: .001, TA: .0014 };
const setze = (key, m = 'day', o = {}) => { use(key); if (FOG[key] && o.fog == null) o = { ...o, fog: FOG[key] * (m === 'day' ? 1 : m === 'weiss' ? 2 : 1.5) }; m === 'innen' ? innen(o) : TAG[m](o); const X = SX[key], c = o.c ?? [0, 0, 0]; NUBEN.group.position.x = X; if (o.w != null) WIND.value = o.w; sh(V(X + c[0], c[1], c[2]), o.sh ?? 46); return X; };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const hold = (o, c, s = 'R', p = [0, -.4, .2], r = [0, 0, 0], k = 1) => attach(o, (s === 'L' ? c.aL : c.aR).hand, p, r, k);
const zahl = (t, p, k, kind = 'num') => badge3(kind, t, p, k);
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, gap: 1.0, list: VOLK, ...o });
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
const beb = (L, k = 1) => { SHAKE = Math.max(SHAKE, k); };
// nube que crece desde c: k 0–1 crecimiento, R radio final
const wolke = (L, c, R, k, o = {}) => { const n = o.n ?? 40, e = easeOut(clamp(k)); if (k <= 0) return; for (let i = 0; i < n; i++) { const r = RN(i * 3 + (o.seed ?? 1)), a = r() * 6.283, b = Math.sqrt(r()), h = r(), d = b * R * e; puff(c.x + Math.cos(a) * d + Math.sin(L.T * .8 + i) * R * .03, c.y + h * (o.h ?? R * .7) * e + (o.up ?? 0) * L.lt, c.z + Math.sin(a) * d * (o.fz ?? 1), (o.s ?? R * .7) * (.55 + r() * .7) * (.35 + e * .65), (o.op ?? .8) * (.6 + r() * .4), o.col ?? (i % 4 ? 0xffffff : 0xe8ecf6), i + L.T * .15 * (i % 2 ? 1 : -1)); } };
// chorro: partículas de a hacia dir, continuas. t = segundos desde el inicio
const strahl = (L, a, dir, t, o = {}) => { if (t <= 0) return; const n = o.n ?? 30, D = o.d ?? 1.2; for (let i = 0; i < n; i++) { const r = RN(i * 5 + (o.seed ?? 9)), ph = ((t / D) + i / n); const cyc = ph % 1; if (t < cyc * D) continue; const v = o.v ?? 14, s = o.sp ?? .3, q = cyc * D; puff(a.x + (dir.x + (r() - .5) * s) * v * q, a.y + (dir.y + (r() - .5) * s) * v * q - (o.g ?? 0) * q * q, a.z + (dir.z + (r() - .5) * s) * v * q, (o.s0 ?? .8) + (o.s ?? 5) * cyc, (o.op ?? .85) * (1 - cyc) * Math.min(1, cyc * 8), Array.isArray(o.col) ? o.col[i % o.col.length] : o.col ?? 0xffffff, i + q); } };
// rachas de viento a través de la escena en la dirección ry, centradas en c
const boe = (L, c, ry, o = {}) => { const n = o.n ?? 10, sp = o.sp ?? 60, rg = o.r ?? 40; BOE.forEach((b, i) => { if (i >= n) return; const r = RN(i * 11 + 4), q = ((L.T * sp / (rg * 2) + r()) % 1) * 2 - 1, side = (r() - .5) * (o.w ?? 24), y = (o.y ?? 2) + r() * (o.h ?? 12); b.visible = true; const s = o.s ?? 1; b.position.set(c.x + Math.sin(ry) * q * rg + Math.cos(ry) * side, c.y + y, c.z + Math.cos(ry) * q * rg - Math.sin(ry) * side); b.rotation.set(0, ry, 0); b.scale.setScalar(s * (.7 + r() * .6)); b.material.opacity = (o.op ?? .42) * Math.cos(q * PI / 2); b.material.color.set(o.col ?? 0xffffff); }); };
// hojas que vuelan con el viento
const _bl = new THREE.Object3D(), _bc = new THREE.Color(); const laub = (L, c, ry, o = {}) => { const n = o.n ?? 70, rg = o.r ?? 30, sp = o.sp ?? 30; for (let i = 0; i < n; i++) { const r = RN(i * 5 + 2), q = ((L.T * sp * (.7 + r() * .6) / (rg * 2) + r()) % 1) * 2 - 1, side = (r() - .5) * (o.w ?? 24); _bl.position.set(c.x + Math.sin(ry) * q * rg + Math.cos(ry) * side, c.y + .5 + r() * (o.h ?? 12) + Math.sin(L.T * 5 + i) * .6, c.z + Math.cos(ry) * q * rg - Math.sin(ry) * side); _bl.rotation.set(L.T * 7 + i, L.T * 5 + i, i); _bl.scale.setScalar(o.s ?? 1); _bl.updateMatrix(); BLATT.setMatrixAt(i, _bl.matrix); BLATT.setColorAt(i, _bc.setHex((o.cols ?? [0x6aa83a, 0xa8c040, 0xd8a030, 0x4a8a2c])[i % 4])); } BLATT.count = n; BLATT.visible = true; BLATT.instanceMatrix.needsUpdate = true; if (BLATT.instanceColor) BLATT.instanceColor.needsUpdate = true; };
// persona agarrada a algo y en horizontal por el viento (pies hacia ry). k: 0 de pie, 1 volando
const flatter = (c, x, y, z, ry, L, k = 1, i = 0) => { put(c, x, y, z, 0); c.root.rotation.order = 'YXZ'; c.root.rotation.set(lerp(0, -1.38, k) + Math.sin(L.T * 9 + i) * .07 * k, ry + PI, Math.sin(L.T * 7 + i) * .05); actuar(c, 0, [[0, { aLx: 3.0, aRx: 3.0, aLz: .1, aRz: .1, aLe: .1, aRe: .1, lLx: Math.sin(L.T * 14 + i) * .3, lRx: -Math.sin(L.T * 14 + i) * .3, lLk: .2, lRk: .3, headX: -.4 }]], { T: L.T }); c.blob.visible = k < .3; return c; };
// arcos de sonido en 2D desde un punto
const schall = (L, p, o = {}) => POST.push(() => FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.translate(x, y); c.strokeStyle = o.col ?? '#ffe24a'; c.lineCap = 'round'; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (L.T * 1.8 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI) * .95; c.lineWidth = 16 - k * 6; c.beginPath(); const R = (o.r0 ?? 90) + k * (o.r ?? 260); s > 0 ? c.arc(0, 0, R, -.55, .55) : c.arc(0, 0, R, PI - .55, PI + .55); c.stroke(); } c.restore(); }));
const zzz = (L, p, s = 1) => POST.push(() => FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; for (let i = 0; i < 3; i++) { const k = (L.T * .5 + i / 3) % 1; c.save(); c.translate(x + (40 + k * 150) * s, y - k * 300 * s); c.rotate(Math.sin(k * 6) * .2); c.globalAlpha = Math.sin(k * PI); txt(c, 'Z', 0, 0, (60 + k * 110) * s, '#ffffff'); c.restore(); } }));
// brazo de Lukas: muñeca en p, dedos hacia ry, inclinación rx, escala
const arm = (x, y, z, ry, s, curl = .3, o = {}) => { show(ARM, x, y, z, 0, s); ARM.rotation.order = 'YXZ'; ARM.rotation.set(o.rx ?? 0, ry, o.rz ?? 0); ARM.userData.pose(curl, o); return ARM; };
const klam = (...cs) => cs.forEach(c => { c.props.kl.visible = true; });
const alleKl = () => POST.push(() => POOL.forEach(c => { if (c.root.visible && c !== mat_ && c !== oma) c.props.kl.visible = true; }));

// como cm, pero alejando la cámara del objetivo por un factor
const cmw = (f, a, b, k, e) => { const g = q => { const d = Math.max(0, f - 1) * 3.4; return [q[3] + (q[0] - q[3]) * f, q[4] + (q[1] - q[4]) * f - d * .4, q[5] + (q[2] - q[5]) * f, q[3], q[4] - d, ...q.slice(5)]; }; cm(g(a), g(b), k, e); };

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
CUES.push({ t: 0, s: 'zoom_fast', g: .9 }, { t: .66, s: 'riser', g: 1.6, d: 1.46 }, { t: 2.13, s: 'braam', g: 1.5 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); WT.value = T; s.fn(L); while (POST.length) POST.shift()(); for (const u of UPD) u(T);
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
  if (SNOW) { AIR.update(T, ctr, 'nieve', SNOW); FLIES.update(T, ctr.clone().addScaledVector(dir, 16), 'nieve', SNOW); } else { AIR.update(T, ctr, 'polvo', MODE === 'in' ? .3 : .25); FLIES.update(T, ctr, 'luciernagas', FLYK * .4); }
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
  if (tr === 'R') { octx.rotate((ph < 0 ? 1 : -1) * a2 * .55); octx.scale(1 + a2 * 1.0, 1 + a2 * 1.0); octx.filter = `blur(${(a * 7).toFixed(1)}px)`; }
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
window.DBG = { THREE, scene, camera, renderer, SETS, MAIN, POOL, POW, POWC, WIND };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (1080×1920; lo importante entre y = 260 y 1480) — Bowlby One y Passion One ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .88) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k);
  c.fillStyle = c.strokeStyle = stroke; c.lineWidth = lw; for (let i = 14; i > 0; i -= 2) c.strokeText(t, 0, i); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 14; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); }
function band(y0, y1, a0, a1) { const g = octx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(12,6,24,${a0})`); g.addColorStop(1, `rgba(12,6,24,${a1})`); octx.fillStyle = g; octx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function finishCover(T, o = {}) { while (POST.length) POST.shift()(); for (const u of UPD) u(T); WT.value = T; renderer.toneMappingExposure *= o.exp ?? .9; grade.uniforms.sharp.value = .8; grade.uniforms.vig.value = .35; grade.uniforms.sat.value = o.sat ?? 1.35; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .2; bloom.threshold = .85; camera.updateProjectionMatrix(); sky.sky.position.copy(camera.position); const d = new THREE.Vector3(); camera.getWorldDirection(d); FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(d, 2); ao.enabled = true; bokeh.enabled = false; composer.render(); }
const leer = T => { hideAll(); SHAKE = 0; BAD_.length = 0; FX2D.length = 0; NUBEN.update(T); BIRDSON = 0; updFlags(T); };
const gesichtL = (L, o = {}, mode = 'gold', e = {}) => { setze('FA', mode, { sh: 130, c: [0, 0, 20], ...e }); POW.value = .35; FA.F.userData.set(o, L.T); };
window.renderCover = async v => { await document.fonts.load('80px Bowlby'); await document.fonts.load('900 80px Passion'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; const T = 2.1, L = { T, lt: .5, k: .5, t0: 1.6, t1: 2.6, d: 1 };
  leer(T);
  if (v === 0) { setze('AN', 'day', { sh: 130, c: [0, 20, 60], w: .4, fill: 26 }); put(mat_, 0, 0, 330, 0); A(mat_, L, { aLx: 2.5, aRx: 2.5, aLz: .75, aRz: .75, aLe: .25, aRe: .25, lean: -.05 }, { expr: 'shock', eyes: 'wide', mouth: 'o' });
    cm([0, 4.6, 345.5, 0, 8.3, 330, 58], [0, 4.6, 345.5, 0, 8.3, 330, 58], 0); finishCover(T); octx.drawImage(renderer.domElement, 0, 0, W, H); band(0, 620, .55, 0); band(H, 1560, .6, 0);
    strokeTxt('WIR WOHNEN', W / 2, 318, 104, 'Bowlby', ['#ffffff', '#eef4ff'], '#12224a', 26, -.02); strokeTxt('AUF LUKAS!', W / 2, 452, 132, 'Bowlby', ['#fff27a', '#ffc81e', '#ff8a10'], '#3a1400', 30, -.02); }
  else { gesichtL(L, { open: .45, eye: 1, look: [0, -.75], brow: -.3, by: 5, blush: .8 }); POW.value = 0; show(FEDER, 1.9, 3.2, 113, 0, 1.0).rotation.set(0, .2, -.45); put(mat_, 0, 0, 112, 0); A(mat_, L, { aRx: 1.9, aRz: .5, aRe: .4, aLx: 2.2, aLz: .3, aLe: 1.7, lean: .05 }, { expr: 'shock', eyes: 'wide', mouth: 'o' });
    cm([0, 5.2, 131, 0, 10.4, 112, 66], [0, 5.2, 131, 0, 10.4, 112, 66], 0); finishCover(T); octx.drawImage(renderer.domElement, 0, 0, W, H); band(0, 560, .6, 0); band(H, 1560, .6, 0);
    strokeTxt('BLOSS NICHT', W / 2, 300, 150, 'Passion', ['#ffffff', '#ffeef0'], '#3a0410', 26, .02); strokeTxt('KITZELN!', W / 2, 450, 220, 'Passion', ['#ff9a7a', '#ff3a2a', '#c40a1a'], '#fff4e0', 26, .02); } };

