// TRESOR — «Schau dir das an, bevor 2027 beginnt.» El vídeo encerrado en una cámara acorazada hasta finales de 2027.
// Plaza nevada de Tannfeld con la cámara redonda, archivo de comentarios, puerta del ayuntamiento y cocina. Motor de PFEIFER + plaza de WEIHNACHT. Mundo en trwelt.js, reparto en trvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, pbrMat } from '../recursos/recursos.js';
import { marktplatz, omaKueche, LITWIN } from './xwelt.js';
import { UPD as UPD2, blink, SNOW, tanne, grosserBaum, schneemann, gluehweinStand, lebkuchenStand, geschenk, keksdose, snowT } from './wewelt.js';
import { G, shade, glow, gold, steel, steelD, steelL, red, dark, tresor, archiv, regal, karte, kartGlow, KTXT, ziffer, tv, turm, rahmen, knopf, schuessel, rathausTuer, portal, kalender, stift, handy, schirm, WEB, boxUV } from './trwelt.js';
import { makeBo, makeDu, makeDuZ, makeMama, makeOma, makeKnolle, makeMayor, makeKind, makeElter, bart } from './trvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 73, U = W / 720;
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
const NUBEN = await cloudLayer({ n: 34, y: 300, r: 900, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['snowy_park_01', 'winter_evening', 'qwantani_night_puresky', 'qwantani_sunset_puresky', 'fireplace', 'comfy_cafe']);
const ENVK = { day: ENV.snowy_park_01, cold: ENV.winter_evening, eve: ENV.qwantani_sunset_puresky, night: ENV.qwantani_night_puresky, room: ENV.fireplace, cafe: ENV.comfy_cafe };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const AVG = {"clay_plaster": [0.1697, 0.1019, 0.0452], "stone_wall_04": [0.1698, 0.145, 0.126], "white_bricks": [0.2724, 0.2233, 0.157], "grey_roof_tiles": [0.1221, 0.109, 0.0737], "cobblestone_square": [0.2285, 0.1985, 0.1415], "patterned_cobblestone": [0.0835, 0.072, 0.0576], "gravel_road": [0.1918, 0.0985, 0.0511], "velour_velvet": [0.4205, 0.0267, 0.0621], "cobblestone_floor_08": [0.2956, 0.2689, 0.225], "leafy_grass": [0.3111, 0.2292, 0.101], "yellow_plaster": [0.2594, 0.1883, 0.0744], "rock_wall_08": [0.0847, 0.0712, 0.0568], "marble_tiles": [0.2646, 0.2224, 0.1699], "mossy_cobblestone": [0.1941, 0.1548, 0.0837], "square_pavers": [0.1048, 0.0454, 0.0336], "weathered_planks": [0.0804, 0.0571, 0.0435], "wood_table": [0.1273, 0.0517, 0.0216], "floral_jacquard": [0.0533, 0.0513, 0.06], "painted_plaster_wall": [0.4064, 0.3654, 0.3508], "herringbone_parquet": [0.2926, 0.1623, 0.0746], "red_slate_roof_tiles_01": [0.3197, 0.2811, 0.1587], "clay_roof_tiles": [0.1063, 0.0346, 0.0119], "white_stucco": [0.6842, 0.6517, 0.629], "mossy_rock": [0.1561, 0.1499, 0.0975], "thatch_roof_angled":[0.0910,0.0809,0.0682], "medieval_red_brick":[0.2254,0.1297,0.0848], "medieval_wood":[0.1798,0.1442,0.1133], "old_wood_floor":[0.0947,0.0663,0.0487], "wood_plank_wall":[0.0562,0.0330,0.0262], "park_dirt":[0.1931,0.1296,0.0472], "forest_ground_04":[0.1467,0.1029,0.0586], "snow_02":[0.3785,0.3779,0.3891], "sparse_grass":[0.0797,0.0477,0.0078], "grey_plaster":[0.2645,0.2416,0.1788], "bark_brown_01":[0.1805,0.1192,0.0427], "wood_shutter":[0.1881,0.0680,0.0191], "knitted_fleece":[0.0910,0.0707,0.0498], "kitchen_wood":[0.1632,0.1125,0.0690], "gingham_check":[.35,.2,.2]};
const pm_ = async (n, r, c, o = {}) => { const m = await pbrMat(n, r, { ...o }); const t = new THREE.Color(c), a = AVG[n]; m.color.setRGB(Math.min(6, t.r / a[0]), Math.min(6, t.g / a[1]), Math.min(6, t.b / a[2])); return m; };
const M = { stein: await pm_('stone_wall_04', 1, 0xa39a8c), ziegel: await pm_('medieval_red_brick', 1, 0xb8604a), tuer: await pm_('kitchen_wood', 1, 0x7a4a2a), schnee: await pm_('snow_02', 60, 0xdfe8f6) };
const rep_ = (t, n) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(n, n); return t; };
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })], plaster: [0xf2c95a, 0x6ab8d8, 0xf08a70, 0x9ad080, 0xe0a0c8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }), roof: mat(0xffffff, { map: rep_(snowT(), 3), roughness: .9 }), roofCu: mat(0x7ab0a0, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30, { color: 0xdfe6f0 }), pavers: await pbrMat('square_pavers', 12, { color: 0xe8eef6 }) };
const KUX = 4000, ARX = 6000, RTX = 8000, TZ = -14;
const ST = await marktplatz(scene, 0, XM); ST.GL.visible = false; ST.BU.g.visible = false; ST.ST.forEach(s => s.visible = false); (ST.BR.g || ST.BR).visible = false; ST.plaza.material = XM.cobble; ST.g.children[0].material = mat(0xffffff, { map: rep_(snowT(), 160), roughness: .92 });
ST.g.traverse(o => { if (o.userData?.leaves) o.parent.visible = false; });
ST.BENCH = []; ST.g.children.forEach(o => { if (o.isGroup && Math.abs(o.position.x) < 60) { const b = new THREE.Box3().setFromObject(o), s = b.getSize(V()); if (s.y < 6 && s.y > 1 && Math.max(s.x, s.z) < 9) ST.BENCH.push(o); } }); ST.g.traverse(o => { if (o.isMesh && o.geometry.type === 'TorusGeometry' && o.geometry.parameters.arc < 6 && o.position.y > 8) { let q = o; while (q.parent && q.parent !== ST.g) q = q.parent; if (q !== ST.RH.g) o.visible = false; } });
const WINT = new THREE.Group(); ST.g.add(WINT); [[-50, 0], [52, -16], [-56, 30], [56, 34], [-30, -50], [31, -52]].forEach(([x, z], i) => tanne(WINT, x, z, 1.6, 40 + i, { deco: true }));
for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = 50 - (i >> 1) * 5.6; const d = sphere(1, SNOW, WINT, s * 58.6, 0, z, 12, 8); d.scale.set(2 + (i % 3), .9 + (i % 2) * .4, 2.2); }
for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; const d = sphere(1, SNOW, WINT, s * (16.5 + (i % 3)), 0, TZ + 2 - (i >> 1) * 5, 14, 9); d.scale.set(2.6, 1 + (i % 3) * .4, 3.2); }
{ const t = canvasTex(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); const r = RNG(12); for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, rr = 8 + r() * 46; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(245,248,255,.7)'); g.addColorStop(1, 'rgba(245,248,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 8); const pm = new THREE.Mesh(new THREE.PlaneGeometry(150, 170), new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 })); pm.rotation.x = -PI / 2; pm.position.set(0, .05, -8); pm.receiveShadow = true; pm.userData.noAO = true; WINT.add(pm); }
const BAUM = grosserBaum(ST.g, -35, -24); BAUM.BALLS.forEach((b, i) => { b.m.material.color.setHex([0xe02030, 0xf2b82a, 0x2a7ae0, 0xe02030, 0xf4f4f4][i % 5]); });
const SCHNEE = schneemann(ST.g, -25, 8), GLUE = gluehweinStand(ST.g, 34, 14, -PI / 2 - .5), LEBK = lebkuchenStand(ST.g, 41, -8, -PI / 2 - .2);
const TR = tresor(ST.g, 0, TZ, M), AR = archiv(scene, ARX, M), KU = omaKueche(scene, KUX), RT = rathausTuer(scene, RTX, M);
scene.traverse(o => { if (o.isMesh && o.material?.isMeshPhysicalMaterial && o.material.color?.getHex() === 0x2a4058) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .42; o.material.depthWrite = false; } });
boxUV(TR.g, new Map([[M.stein, 7]])); boxUV(AR.g, new Map([[M.stein, 7]])); boxUV(RT.g, new Map([[M.stein, 7], [M.ziegel, 6]]));
const SETS = { ST: ST.g, AR: AR.g, KU: KU.g, RT: RT.g }; for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const bo = makeBo(scene), du = makeDu(scene), duz = makeDuZ(scene), mama = makeMama(scene), oma = makeOma(scene), knolle = makeKnolle(scene), mayor = makeMayor(scene);
kitFace(bo, 'hero'); kitFace(du, 'kid'); kitFace(duz, 'kid'); kitFace(mama, 'girl'); kitFace(oma, 'girl'); kitFace(knolle, 'plain'); kitFace(mayor, 'mustache');
const KIDS = Array.from({ length: 20 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
[KIDS[0], KIDS[1], KIDS[3], KIDS[4], KIDS[6], KIDS[7], KIDS[9], ELT[0], ELT[2], ELT[4], bo].forEach(c => bart(c)); const BART = [bo, KIDS[0], KIDS[1], KIDS[3], KIDS[4], KIDS[6], KIDS[7], KIDS[9], ELT[0], ELT[2], ELT[4]];
const VOLK = KIDS.flatMap((c, i) => i < 12 ? [c, ELT[i]] : [c]); const CR = VOLK, MAIN = [bo, du, duz, mama, oma, knolle, mayor], POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const ZI7 = P_(ziffer(null, 7, 0xffe23a, 0xe8501a)), Z202 = [['2', 0xff2f5e, 0xb8103a], ['0', 0x16c95a, 0x0b7a38], ['2', 0x1f86ff, 0x0d4bb8]].map(([n, a, b]) => P_(ziffer(null, n, a, b))), Z6 = P_(ziffer(null, 6, 0xa44dff, 0x6a1fc0)), TV = P_(tv(null)), TURM = turm(null), RAH = rahmen(null), _tg = P_(TURM.g), _rg = P_(RAH.g), KNL = P_(knopf(null, 'like')), KNF = P_(knopf(null, 'folg')), KNK = P_(knopf(null, 'komm')), PORT = P_(portal(null)), KAL = P_(kalender(null)), STIFT = P_(stift(null)), HAND = Array.from({ length: 4 }, () => P_(handy(null)));
const SCH = Array.from({ length: 26 }, (_, i) => P_(schuessel(null, i))), KA = Array.from({ length: 64 }, (_, i) => P_(karte(null, i % 14))), KSAL = P_(karte(null, 14)), KDU = P_(karte(null, 15)), KEKS = P_(keksdose(scene));
const TELLER = P_((() => { const g = G(null); cyl(1.5, 1.1, .2, mat(0xffffff, { roughness: .2 }), 36, g, 0, .1, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .25 + (i % 4) * .22; const n = new THREE.Mesh(new THREE.TorusGeometry(.42 - (i % 3) * .06, .07, 8, 22), mat(0xf4d06a, { roughness: .5 })); n.rotation.x = PI / 2 + (i % 3 - 1) * .3; n.position.set(Math.cos(a) * r, .28 + i * .035, Math.sin(a) * r); g.add(n); } sphere(.5, mat(0xc8281a, { roughness: .35 }), g, 0, .6, 0, 18, 12).scale.y = .6; for (const [x, z] of [[.3, .2], [-.3, .15], [0, -.3]]) sphere(.26, mat(0x6a3218, { roughness: .6 }), g, x, .85, z, 14, 10); return shade(g); })());
const LEERK = P_(karte(null, 16));
const SOCKEL = P_((() => { const g = G(null); cyl(1.5, 1.9, 1, M.stein, 40, g, 0, .5, 0); cyl(1.1, 1.3, 2, M.stein, 40, g, 0, 2, 0); cyl(1.5, 1.3, .5, gold, 40, g, 0, 3.2, 0); return shade(g); })());
const HAUFEN = P_((() => { const g = G(null); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = Math.sqrt(i) * .8; const s = sphere(1, SNOW, g, Math.cos(a) * r, .2, Math.sin(a) * r, 16, 10); s.scale.set(1.9, 1.5 - r * .3, 1.8); } return shade(g); })());
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));
const LAMP = new THREE.PointLight(0xffbe82, 0, 50, 1.5); scene.add(LAMP);
// niebla baja a la deriva
const NEBT = canvasTex(256, 256, (c, w, h) => { const r = RNG(9); for (let i = 0; i < 16; i++) { const x = w * (.26 + r() * .48), y = h * (.36 + r() * .28), rr = w * (.12 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const NEB = Array.from({ length: 44 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: NEBT, transparent: true, depthWrite: false, fog: false })); s.userData.noAO = true; return P_(s); });
function nebel(L, c, r, o = {}) { const n = o.n ?? 26; NEB.forEach((s, i) => { if (i >= n) return; const R = RNG(i * 13 + 5); R(); const a = R() * 6.283, d = r * Math.sqrt(R() * .9 + .08), sz = (o.s ?? 20) * (.7 + R() * .7); const x = c.x + Math.cos(a) * d + Math.sin(L.T * .12 + i) * 5 + ((L.T * (o.v ?? .9)) % 8), z = c.z + Math.sin(a) * d; s.visible = true; s.position.set(x, sz * .27 + (o.y ?? 0) + R() * (o.h ?? 2), z); s.scale.set(sz * 1.7, sz * .62, 1); s.material.rotation = Math.sin(L.T * .1 + i) * .12; const cd = Math.hypot(camera.position.x - x, camera.position.z - z); s.material.color.setRGB(...(o.col ?? NCOL)); s.userData.op = (o.op ?? .5) * (.6 + R() * .5); }); }
let NCOL = [.8, .85, .95]; const nebelFade = () => NEB.forEach(s => { if (!s.visible) return; const d = camera.position.distanceTo(s.position); s.material.opacity = s.userData.op * clamp((d - 7) / 12); });

// ---------- ambiente ----------
const AIR = aire(scene, 700); const FLIES = aire(scene, 900); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, FLYK = 0, SNOWK = 0;
const winLit = k => LITWIN.forEach(m => m.emissiveIntensity = k);
// día de invierno despejado: azul intenso, sol bajo dorado, nieve limpia
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; SUNV = V(...(o.sun ?? [-80, 105, 110])); renderer.toneMappingExposure = o.exp ?? .98; setSky([.1, .36, .82], [.36, .64, .94], [.92, .93, .92]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = .7; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .9; hemi.color.setRGB(.8, .9, 1); hemi.groundColor.setRGB(.66, .68, .76); sun.intensity = 2.7; sun.color.setRGB(1, .88, .7); rim.intensity = 1.8; rim.color.setRGB(1, .94, .84);
  scene.fog.color.setRGB(.78, .86, .95); scene.fog.density = o.fog ?? .0016; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = o.fill ?? 0; setEnv('day', .45); winLit(.2); BIRDSON = 1; FLYK = 0; SNOWK = o.snow ?? .35; }
// hora dorada → violeta, ventanas encendidas
function dusk(o = {}) { day(o); MODE = 'dusk'; SUNV = V(...(o.sun ?? [-100, 60, 90])); sun.color.setRGB(1, .62, .36); sun.intensity = 2.8; setSky([.12, .14, .44], [.62, .36, .6], [1, .62, .36]); sky.sky.material.uniforms.cloud.value = .6; hemi.color.setRGB(.74, .72, 1); hemi.groundColor.setRGB(.56, .46, .56); hemi.intensity = .9; scene.fog.color.setRGB(.74, .54, .6); rim.color.setRGB(1, .6, .4); rim.intensity = 2.4; renderer.toneMappingExposure = 1.06; bloom.strength = .26; setEnv('eve', .45); winLit(1.3); BIRDSON = 0; }
// noche: azul profundo con luna, faroles y ventanas cálidas
function night(fill = 30, o = {}) { MODE = 'night'; NUBEN.group.visible = false; SUNV = V(...(o.sun ?? [-70, 120, 80])); renderer.toneMappingExposure = o.exp ?? 1.2; setSky([.02, .05, .2], [.07, .14, .38], [.26, .3, .54]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = o.moon !== false; sky.moon.position.set(...(o.mp ?? [-300, 620, -1500]));
  hemi.intensity = 1.0; hemi.color.setRGB(.56, .68, 1); hemi.groundColor.setRGB(.34, .38, .54); sun.intensity = 1.7; sun.color.setRGB(.64, .76, 1); rim.intensity = 2.4; rim.color.setRGB(1, .78, .52);
  scene.fog.color.setRGB(.1, .14, .3); scene.fog.density = o.fog ?? .002; bloom.strength = .36; bloom.threshold = .78; FILL.intensity = fill; FILL.color.setRGB(1, .88, .72); BIRDSON = 0; setEnv('night', .42); winLit(1.9); FLYK = 0; SNOWK = o.snow ?? .6; }
// amanecer de 2027: rosa y oro
function morgen(o = {}) { day(o); SUNV = V(...(o.sun ?? [-105, 58, 90])); setSky([.2, .4, .78], [.76, .66, .82], [1, .8, .62]); sun.color.setRGB(1, .76, .54); sun.intensity = 2.7; hemi.color.setRGB(.8, .84, 1); scene.fog.color.setRGB(.9, .8, .82); setEnv('cold', .5); winLit(.8); BIRDSON = 0; SNOWK = o.snow ?? .6; }
function innen(o = {}) { MODE = 'in'; NUBEN.group.visible = false; sky.moon.visible = false; scene.fog.density = .0002; BIRDSON = 0; FLYK = 0; SNOWK = 0; SUNV = V(...(o.sun ?? [-60, 110, 90])); renderer.toneMappingExposure = o.exp ?? 1.06; hemi.intensity = o.h ?? .8; hemi.color.setRGB(...(o.hc ?? [1, .94, .86])); hemi.groundColor.setRGB(.5, .4, .34); sun.intensity = o.s ?? 1.4; sun.color.setRGB(1, .9, .76); rim.intensity = 1.2; rim.color.setRGB(1, .84, .6); FILL.intensity = o.fill ?? 30; FILL.color.setRGB(1, .9, .76); bloom.strength = .26; bloom.threshold = .84; setEnv(o.env ?? 'room', .5); winLit(1); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const c of BART) c.props.bart.visible = false; TR.set({}); TR.g.visible = TR.T.SB.visible = true; ST.g.position.set(0, 0, 0); ST.g.rotation.y = 0; ST.BENCH.forEach(b => { b.visible = true; }); BAUM.g.visible = SCHNEE.visible = GLUE.visible = LEBK.visible = true; TR.EW.visible = true; AR.set({}); AR.PO.visible = true; RT.ring(0); RT.luk(0); kartGlow(.22); ZI7.position.set(0, 0, 0); KNL.druck(0); KNF.druck(0); KNK.druck(0); KNF.PLUS.visible = true; KNF.OK.visible = false; KAL.B.forEach(b => { b.rotation.x = 0; }); RAH.voll(20); TURM.wieg(0, 0); LAMP.intensity = 0; SNOWK = 0; ST.H && 0;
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
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RN(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((1.4 + t * 4) * s * (.8 + r() * .5)); d.material.opacity = .5 * (1 - t / 1.2) ** 1.5; }); }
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
const KEY = /^(2027|2026|gerade|rechtzeitig|Dezember|Video|niemand|Ende|Freunde|nicht|Mama|vergessen|Silvester|Mitternacht|Jahr|Tresor|bleibt|früh|gelöscht|jeder|Kommentar|dich|erinnert|Bürgermeister|Quatsch|nichts|alle|ihn|Rathaus|klingeln|Nachbar|Wort|Kartoffelsalat|Schüssel|Neunzehntausend|Woche|sofort|Like|Folg|kommentier|drinstehst|Buchstaben|Emoji|Abendessen|keiner|finden|Zeitreisender|siehst|Hallo)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas de TRESOR =====
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const TAG = { day, dusk, night, morgen };
const VP = (x, z, y = 0) => V(x, y, TZ + z), AP = (x, z, y = 0) => V(ARX + x, y, z), KP = (x, z, y = 0) => V(KUX + x, y, z), RP = (x, z, y = 0) => V(RTX + x, y, z);
// plaza: hora m, estado de la puerta v (ver tresor().set)
// ort: gira y desplaza el pueblo bajo los actores → otro fondo con las mismas coordenadas [x, z del pueblo, dirección de la vista]
const ORT = { baum: [-19, -3, -16, -21], glue: [18, 24, 16, -8], haus: [-28, 22, -1, -.12], sued: [2, 24, .1, 1], markt: [20, 6, 20, -13], rat: [-24, -36, .1, -1] };
const pl = (m, v, o = {}) => { use('ST'); if (o.ort) { TR.g.visible = false; if (o.ort === 'baum') { SCHNEE.visible = false; ST.BENCH.forEach(b => { b.visible = false; }); } const [x, z, dx, dz] = ORT[o.ort], a = Math.atan2(dx, -dz); ST.g.rotation.y = a; ST.g.position.set(-(x * Math.cos(a) + z * Math.sin(a)), 0, 11 - (-x * Math.sin(a) + z * Math.cos(a))); } m === 'night' ? night(o.fill ?? 30, o) : TAG[m]({ fill: 26, ...o }); TR.set(v || {}); sh(o.c ?? V(0, 0, TZ + 8), o.sh ?? 34); };
const ar = (o = {}) => { use('AR'); innen({ h: .55, s: .9, fill: 34, hc: [.9, .9, 1], ...o }); AR.set(o); if (o.po === false) AR.PO.visible = false; sh(V(ARX, 0, o.z ?? 0), o.sh ?? 30); };
const ku = (o = {}) => { use('KU'); innen({ h: 1, s: .5, fill: 40, exp: 1, ...o }); sh(V(KUX, 0, 0), 26); };
const rt = (m = 'day', o = {}) => { use('RT'); m === 'night' ? night(o.fill ?? 34, o) : TAG[m]({ fill: 26, ...o }); if (sky.moon.visible) sky.moon.position.x += RTX; sh(V(RTX, 0, 4), o.sh ?? 26); };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
// objeto llevado delante con las dos manos: se coloca en el punto medio entre las manos, mirando como el personaje
const trag = (o, c, d = [0, .3, .2], s = 1, ry = 0) => POST.push(() => { const m = handW(c, 'R').add(handW(c, 'L')).multiplyScalar(.5), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const inR = (o, c, d = [0, .3, .2], s = 1, side = 'R', ry = 0) => POST.push(() => { const m = handW(c, side), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const TRAG = { aLx: 1.15, aRx: 1.15, aLz: -.12, aRz: -.12, aLe: .7, aRe: .7 }, HOCHK = { aLx: 2.5, aRx: 2.5, aLz: -.1, aRz: -.1, aLe: .5, aRe: .5 };
const PUSH = { aLx: 1.5, aRx: 1.5, aLe: .25, aRe: .25, lean: .3, headX: -.15 };
const gehP = (T, i, ex = {}) => ({ ...walkP(T, i), ...ex }), lauP = (T, i, ex = {}) => ({ ...runP(T, i), ...ex });
const ueber = (k, a, b, h) => { const p = a.clone().lerp(b, k); p.y += Math.sin(k * PI) * h; return p; };
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
const seg = (L, a, b, e = easeInOut) => e(clamp((L.lt - a) / (b - a)));
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, list: VOLK, gap: 1, ...o });
const zahlen = (x, y, z, s = 1, o = {}) => { [-15, -5, 5].forEach((d, i) => show(Z202[i], x + d * s, y, z, 0, s)); if (o.sechs) show(Z6, x + 15 * s, y, z, 0, s); if (o.sieben) show(ZI7, x + 15 * s, y, z, 0, s); };
const boden = (L, y = 0) => y;
const FWC = [0xffd23f, 0xff3a4a, 0x4aff7a, 0x4ac8ff, 0xff7aff, 0xffffff];
const fw = (L, bs) => bs.forEach(([t, x, y, z, s = 1, c = 0], i) => sparks(L, V(x, y, z), t, { n: 110, v: 17 * s, g: 3, dur: 1.9, s: 1.1 * s, col: FWC[c % 6], seed: i + 3 }));
// el propio vídeo en el televisor
const VID = new Image(); await new Promise(r => { VID.onload = VID.onerror = r; VID.src = './src/video.jpg'; });
const tvBild = k => TV.S.set(k, (c, w, h) => { if (VID.width) { const s = Math.max(w / VID.width, h / VID.height); c.drawImage(VID, (w - VID.width * s) / 2, (h - VID.height * s) / 2, VID.width * s, VID.height * s); } else { c.fillStyle = '#6ab8f0'; c.fillRect(0, 0, w, h); } c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h - 22, w, 22); c.fillStyle = '#ff2a4a'; c.fillRect(0, h - 22, w * .3, 22); });

// ---------- golpes de efecto ----------
// onda de choque: anillo que se expande por el suelo
const WELLE = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.userData.nosh = m.userData.noAO = true; const g = P_(new THREE.Group()); m.rotation.x = -PI / 2; g.add(m); g.M = m; return g; });
const ring = (L, c, t0, o = {}) => { const t = (L.lt - t0) / (o.dur ?? .45); if (t <= 0 || t >= 1) return; const w = WELLE.find(g => !g.visible); if (!w) return; show(w, c.x, c.y + .12, c.z, 0, .5 + easeOut(t) * (o.r ?? 10)); w.M.material.color.setHex(o.col ?? 0xffffff); w.M.material.opacity = (1 - t) * (o.a ?? .8); };
// nieve que salta en pedazos
const spritz = (L, c, t0, o = {}) => sparks(L, c, t0, { n: 130, v: 11, s: .25, up: 9, g: 13, dur: .85, col: 0xf4f9ff, seed: 12, ...o });
// líneas de velocidad hacia el centro
const tempo = (L, a = 1, cy = .45) => { if (a <= .02) return; const r = RNG(Math.floor(L.T * 30) + 3); FX2D.push(c => { c.save(); c.translate(W / 2, H * cy); c.fillStyle = `rgba(255,255,255,${(.5 * a).toFixed(3)})`; for (let i = 0; i < 34; i++) { const g = r() * 6.283, r0 = W * (.62 + r() * .3), w = .006 + r() * .012; c.beginPath(); c.moveTo(Math.cos(g) * r0, Math.sin(g) * r0); c.lineTo(Math.cos(g - w) * H, Math.sin(g - w) * H); c.lineTo(Math.cos(g + w) * H, Math.sin(g + w) * H); c.fill(); } c.restore(); }); };
// rayos de luz que salen de un punto (la cámara abierta)
const strahl = (L, p, a = 1, col = '255,214,120') => { if (a <= .02) return; FX2D.unshift(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(L.T * .25); for (let i = 0; i < 13; i++) { const w = .05 + .05 * Math.sin(i * 2.7 + L.T * 3), g = c.createRadialGradient(0, 0, 60, 0, 0, H * .62); g.addColorStop(0, `rgba(${col},${(.3 * a).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.rotate(6.283 / 13); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(H * .7, -H * w); c.lineTo(H * .7, H * w); c.fill(); } c.restore(); }); };
// alarma: luz roja giratoria delante de la puerta + pulso rojo en los bordes
const alarmR = (L, a = 1) => { const b = .5 + .5 * Math.sin(L.T * 19); LAMP.color.setHex(0xff2414); LAMP.intensity = (30 + 105 * b) * a; LAMP.position.set(Math.sin(L.T * 9) * 7, 13, TZ + 5); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .68); g.addColorStop(0, 'rgba(255,20,20,0)'); g.addColorStop(1, `rgba(255,16,16,${(.36 * a * b).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const blitz = (L, t0, a = .5) => { const t = L.lt - t0; if (t >= 0 && t < .12) grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * (1 - t / .12)); };
const ALARM = L => ({ lamp: 1, txt: 'SCHLIESST!', blink: Math.sin(L.T * 24) > 0 ? 1 : .25 });
// lawine: un montón de nieve cae del tejado sobre (x, z)
const lawine = (L, x, z, t0, s = .7, y0 = 15) => { const t = L.lt - t0; if (t < 0) return 0; const q = clamp(t / .2), k = q < 1 ? 1 : 1 - .2 * Math.exp(-(t - .2) * 12) * Math.cos((t - .2) * 40); show(HAUFEN, x, (1 - easeIn(q)) * y0, z, 0, s).scale.y = s * k; if (q >= 1) { dust(V(x, .5, z + 1), t0 + .2, L.lt, 20, 1.1); spritz(L, V(x, 1.5, z + 1), t0 + .2); } return q; };
const renn = (L, list, o = {}) => list.forEach(([c, x, z, k], i) => { const zz = z - L.lt * (o.v ?? 13); put(c, x * (1 - L.k * .12), hop(L, i, 14, .4), zz, PI); A(c, L, lauP(L.T, i, { aRx: 2.8, aLx: 2.6 }), 'shock'); if (k !== undefined) trag(KA[k], c, [0, .8, 0], .8, PI); });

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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); nebelFade(); blink && blink(T); PORT.upd(T);
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); const hell = MODE === 'day' || MODE === 'dusk'; bloom.strength = hell ? .13 : Math.max(bloom.strength, .22); bloom.threshold = hell ? .96 : .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
  if (GRAY) grade.uniforms.sat.value = GRAY;
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e));  tempo(L, .8 * (1 - lt / .22)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(1.45, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  if (SNOWK) { AIR.update(T, ctr, 'nieve', SNOWK); FLIES.update(T, ctr.clone().addScaledVector(dir, 16), 'nieve', SNOWK); } else { AIR.update(T, ctr, 'polvo', .3); FLIES.update(T, ctr, 'luciernagas', 0); }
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
window.DBG = { THREE, scene, camera, renderer, TR, AR, bo };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k);
  c.fillStyle = c.strokeStyle = stroke; c.lineWidth = lw; for (let i = 14; i > 0; i -= 2) c.strokeText(t, 0, i); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 14; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); }
function band(y0, y1, a0, a1) { const g = octx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(8,8,26,${a0})`); g.addColorStop(1, `rgba(8,8,26,${a1})`); octx.fillStyle = g; octx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
const SZ = [
  L => { pl('dusk', { zu: .12, li: 190, la: 50, lamp: 0 }, { c: V(0, 0, TZ + 8), sh: 18, fill: 44 }); tvBild(1); show(TV, 2.3, -.2, TZ + 10.6, -.22, .56); put(bo, -2.1, 0, TZ + 12, .22); A(bo, L, { aLx: 2.8, aLz: .15, aLe: .5, aRx: 1.3, aRz: .75, aRe: .1, headX: -.05 }, { expr: 'shock', eyes: 'wide', mouth: 'open_smile' }); cm([0, 4, TZ + 30, 0, 6.6, TZ + 6, 47], [0, 4, TZ + 30, 0, 6.6, TZ + 6, 47], 0); },
  L => { pl('night', { s: 1, zu: .7, li: 230, la: 70, lamp: 1 }, { c: V(0, 0, TZ + 9), sh: 18, fill: 48 }); put(du, 1.6, 0, TZ + 16, -.1); A(du, L, { aLx: 2.55, aLz: .25, aLe: 1.5, aRx: 2.55, aRz: .25, aRe: 1.5, headX: -.02, headZ: .06, crouch: .12 }, { expr: 'shock', eyes: 'wide', mouth: 'o' }); cm([.4, 4.2, TZ + 33, .1, 7.6, TZ + 4, 50], [.4, 4.2, TZ + 33, .1, 7.6, TZ + 4, 50], 0); },
];
window.renderCover = async v => { for (const f of ['Bungee', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  await new Promise(r => setTimeout(r, 1500)); S[0].fn = SZ[v]; renderShot(0, 30, null, 0); renderShot(0, 30, null, 0); octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (v === 0) { band(0, 660, .7, 0); band(H, 1600, .6, 0); strokeTxt('DIESES VIDEO', W / 2, 330, 104, 'Bungee', ['#ffffff', '#e6eefc'], '#0a1030', 24, -.02); strokeTxt('VERSCHWINDET!', W / 2, 462, 122, 'Bungee', ['#fff6a0', '#ffd020', '#ff8a10'], '#341000', 28, -.02); }
  else { band(0, 660, .7, 0); band(H, 1600, .6, 0); strokeTxt('SCHAFFST DU ES', W / 2, 330, 112, 'Carter', ['#ffffff', '#dff2ff'], '#04183a', 26, .02); strokeTxt('NOCH REIN?', W / 2, 474, 150, 'Carter', ['#ffb0a0', '#ff4030', '#c80818'], '#2a0004', 30, .02); } };

