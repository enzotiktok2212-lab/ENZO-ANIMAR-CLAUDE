// EIS — «In dieser Stadt ist der Boden aus Eis. Und unter dem Eis sind Geister. Tausende.»
// Una ciudad alemana sobre un lago helado (hielo transparente con escarcha); debajo, otra ciudad gris-azul cuyo cielo es nuestro hielo; y debajo, otra más.
// El cielo de arriba tampoco es cielo: hielo pintado de nubes que no se mueven (himmelDecke), con la grieta del hombre gordo y el agujero de pesca.
// Motor de WEIHNACHT/SOMMER/TIEFSEE (HDRI, nubes, PBR, AO). Mundo en eiswelt.js (+ xwelt.js), reparto en eisvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { marktplatz, omaKueche, LITWIN } from './xwelt.js';
import { klasse, buch, taschenlampe, tasse, UPD } from './sowelt.js';
import { UPD as UPD2, blink, SNOW, tanne, snowT } from './wewelt.js';
import { makeKind, makeElter } from './wevolk.js';
import { platzDeko, UPDE, iceMat, murk, tintUnder, frostT, crackT, fogPad, metzgerei, schneekanone, bootshaus, kirchturm, himmelDecke, zimmer, schneehaufen, schneeDecke, schaufel, angel, eisbohrer, decke, entchen, postkarte, badewanne, fussball, tafel } from './eiswelt.js';
import { makeMats, makeFreund, makeHilde, makeGuenther, makeWamsler, makeDuerr, makeMayor, makeMayorPJ, makeLehrerin, makeMaedchen, makeGeist } from './eisvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 178.6, U = W / 720;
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
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 105, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const M2U = 3.95;
// nubes (que NUNCA se mueven: el cielo es hielo pintado) y luz de HDRI de invierno
const NUBEN = await cloudLayer({ n: 34, y: 220, r: 760, size: [160, 320], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites); NUBEN.update(0);
NUBEN.sprites.forEach(s => s.material.color && s.material.color.setRGB(.82, .84, .88));
const ENV = await loadEnv(renderer, ['snowy_park_01', 'winter_evening', 'snowy_forest_path_01', 'qwantani_night_puresky', 'fireplace', 'comfy_cafe', 'small_empty_house', 'school_hall', 'kloppenheim_06_puresky']);
const ENVK = { day: ENV.snowy_park_01, eve: ENV.winter_evening, forest: ENV.snowy_forest_path_01, night: ENV.qwantani_night_puresky, fire: ENV.fireplace, cafe: ENV.comfy_cafe, room: ENV.small_empty_house, school: ENV.school_hall, blue: ENV.kloppenheim_06_puresky || ENV.snowy_park_01 };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const ROOFW = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; })(), roughness: .9 });
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: ROOFW, roofCu: mat(0x7ab0a0, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30, { color: 0xdfe6f0 }), pavers: await pbrMat('square_pavers', 12, { color: 0xe8eef6 }) };
const STX = 0, BHX = 3000, KUX = 4000, KLX = 4600, ZIX = 5500, MBX = 6500, BAX = 7000;
const UY = -36;   // suelo de la ciudad de abajo
// ===== ARRIBA: la ciudad sobre el lago helado =====
const ST = await marktplatz(scene, STX, XM); ST.GL.visible = false; ST.BU.g.visible = false; ST.ST.forEach(s => s.visible = false); (ST.BR.g || ST.BR).visible = false;
const ICE = iceMat({ rep: 120 }), ICEP = iceMat({ rep: 9, seed: 5 });
const GROUND = ST.g.children[0]; GROUND.material = ICE; GROUND.receiveShadow = true; const PLAZA = ST.plaza; PLAZA.material = ICEP; PLAZA.position.y = .03; PLAZA.visible = false;
// el hielo visto desde abajo: el «cielo» gris lechoso de los de abajo (solo en planos de abajo)
const ICEUNDER = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), iceMat({ rep: 120, side: THREE.BackSide, base: 'rgba(200,214,228,.62)', fk: 1, env: .2, cc: 0 })); ICEUNDER.rotation.x = -PI / 2; ICEUNDER.position.y = -.05; ICEUNDER.userData.noAO = true; ST.g.add(ICEUNDER);
ST.g.children.forEach(o => { if (o.geometry?.type === 'RingGeometry') o.visible = false; });
const SUMTREES = []; ST.g.traverse(o => { if (o.userData?.leaves) SUMTREES.push(o.parent); }); SUMTREES.forEach(t => t.visible = false);
const WINT = new THREE.Group(); ST.g.add(WINT);
[[-58, -48], [58, -48], [-58, 50], [58, 50]].forEach(([x, z], i) => tanne(WINT, x, z, 1.4, 60 + i, { deco: false, tilt: 0 }));
for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = 50 - (i >> 1) * 5.6; const d = sphere(1, SNOW, WINT, s * 58.6, 0, z, 12, 8); d.scale.set(2 + (i % 3), .9 + (i % 2) * .4, 2.2); }
for (let i = 0; i < 22; i++) { const x = -55 + i * 5.2; const d = sphere(1, SNOW, WINT, x, 0, 56.5, 12, 8); d.scale.set(2.4, .8 + (i % 3) * .3, 1.6); }
const MURK = murk(ST.g, 2400, -12, .3); const DEKO = platzDeko(ST.g);
// la grieta con forma de Herr Wamsler en mitad de la plaza
const RISS = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ map: crackT(7), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); RISS.rotation.x = -PI / 2; RISS.position.set(6, .08, 16); RISS.userData.noAO = true; ST.g.add(RISS);
const METZ = metzgerei(ST.g, 58.2, 8, -PI / 2);
const KANONE = schneekanone(ST.g, 0, -40, 0); KANONE.g.visible = false;
const TURM = kirchturm(ST.g, -40, -116, XM, 78); const TURMTOP = V(-40, 80, -116);
const BHA = bootshaus(ST.g, 34, -122, -.3, false);
const HIM = himmelDecke(ST.g, 88.6, { hx: -40, hz: -116, R: 5, cx: -12, cz: -98 }); HIM.g.visible = false;
// nieve que tapa el hielo calle a calle (franjas), y el último trozo libre (donde se pone Oma Hilde)
const LAST = V(4, 0, 18);
const STREIF = Array.from({ length: 9 }, (_, i) => { const m = schneeDecke(ST.g, 150, 19); m.position.set(0, .25, 58 - i * 19); m.visible = false; return m; });
const LETZT = (() => { const g = new THREE.Group(); ST.g.add(g); const r = 7;
  const a = schneeDecke(g, 150, 80); a.position.set(0, .26, LAST.z - 40 - r); const b = schneeDecke(g, 150, 80); b.position.set(0, .26, LAST.z + 40 + r);
  const wl = LAST.x - r + 75, wr = 75 - LAST.x - r; const c = schneeDecke(g, wl, r * 2); c.position.set((-75 + LAST.x - r) / 2, .26, LAST.z); const d = schneeDecke(g, wr, r * 2); d.position.set((LAST.x + r + 75) / 2, .26, LAST.z);
  g.visible = false; return g; })();
const FOGP = fogPad(ST.g, 8); FOGP.position.set(0, .09, 0); FOGP.visible = false;
// ===== ABAJO: la ciudad bajo el hielo (misma plaza, gris-azul, sin sol) =====
const XM2 = { ...XM, roof: mat(0xb8c4d0, { roughness: .9 }) };
const UT = await marktplatz(scene, STX, XM2); UT.g.position.y = UY; UT.GL.visible = false; UT.ST.forEach(s => s.visible = false); UT.BU.g.visible = false; (UT.BR.g || UT.BR).visible = false;
UT.g.children.forEach(o => { if (o.geometry?.type === 'RingGeometry') o.visible = false; }); UT.g.traverse(o => { if (o.userData?.leaves) o.parent.visible = false; });
UT.g.children[0].material = mat(0x3a5470, { roughness: .3, map: (() => { const t = frostT(21, 'rgba(120,150,180,1)'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 120); return t; })() });
const UMETZ = metzgerei(UT.g, 58.2, 8, -PI / 2, 'METZGEREI'); const USCHULE = (() => { const s = textPlane(12, 2, 960, 160, (c, w, h) => { c.fillStyle = '#3a4a5e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8d4e0'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'SCHULE', w / 2, h / 2 + 4, 100, '#e8eef4'); }); s.position.set(-58.1, 11, -20); s.rotation.y = PI / 2; UT.g.add(s); return s; })();
platzDeko(UT.g, true); tintUnder(UT.g, .6, .72);
const ULAMP = new THREE.PointLight(0x9ac0ff, 0, 90, 1.2); scene.add(ULAMP);
// ===== interiores =====
const BH = (() => { const g = new THREE.Group(); scene.add(g); g.position.x = BHX; const lake = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), iceMat({ rep: 60, opacity: 1 })); lake.material.transparent = false; lake.rotation.x = -PI / 2; lake.receiveShadow = true; g.add(lake);
  const B = bootshaus(g, 0, 0, 0, true); for (let i = 0; i < 8; i++) tanne(g, -70 + i * 20, -60 - (i % 3) * 10, 1.4, 300 + i); return { g, B }; })();
const KU = omaKueche(scene, KUX); const PK = [postkarte(KU.g, true), postkarte(KU.g, true), postkarte(KU.g, false)]; PK.forEach((p, i) => { p.position.set(-5 + i * 3.6, 9, -12.7); p.rotation.z = (i - 1) * .08; });
const KL = klasse(scene, KLX); KL.nm.visible = false; const TAFEL = tafel(KL.g, (c, w, h) => { c.fillStyle = '#26382c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4f4ec'; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 120); c.lineTo(760, 120); c.stroke();
  for (let i = 0; i < 5; i++) { const x = 120 + i * 140; c.beginPath(); c.arc(x, 200, 26, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, 226); c.lineTo(x, 290); c.moveTo(x - 30, 160); c.lineTo(x, 236); c.lineTo(x + 30, 160); c.stroke(); }
  txt(c, 'DIE GEISTER', w / 2, 66, 62, '#f4f4ec'); txt(c, 'HUNGER?', 640, 300, 44, '#ffe07a'); }); TAFEL.position.set(0, 8.6, -16.3);
const ZI = zimmer(scene, ZIX, 0, { ice: true, iceOp: 1, duvet: 0x2a8a4a, poster: (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); txt(c, 'EIS', w / 2, 120, 110, '#1a3a8a'); txt(c, 'HOCKEY', w / 2, 230, 80, '#1a3a8a'); c.fillStyle = '#1a3a8a'; c.fillRect(60, 280, 180, 20); } });
const ZU = zimmer(scene, ZIX, -18, { ice: true, iceOp: 1, wall: '#7e90a6', wall2: '#72849a', duvet: 0x5a6e88, ceilCol: 0x8a9aae, night: true, seed: 8 }); ZU.g.children.forEach(o => { if (o.isMesh && o.position.y > 14) o.visible = false; });
tintUnder(ZU.g, .5, .8); const ZUSCHNEE = schneeDecke(ZU.g, 29, 21); ZUSCHNEE.position.y = .3;
const ZD = zimmer(scene, ZIX, -36, { wall: '#4a586a', wall2: '#424e60', duvet: 0x3a4658, night: true }); ZD.g.children.forEach(o => { if (o.isMesh && o.position.y > 14) o.visible = false; }); tintUnder(ZD.g, .6, .55);
const FOGZ = fogPad(ZI.g, 7); FOGZ.position.set(2, .1, 4);
const MB = zimmer(scene, MBX, 0, { wall: '#f0e0c8', wall2: '#e4d0b4', duvet: 0x8a1a2a, night: true }); const ENTE = entchen(MB.g); ENTE.position.set(-14, 3.2, -9); box(3, 3.2, 3, mat(0x6a4a2a), .1, MB.g, -14, 1.6, -9);
const BA = zimmer(scene, BAX, 0, { ice: true, iceOp: 1, wall: '#dff0f0', wall2: '#cfe6ea', seed: 9 }); [BA.bed, BA.chair, BA.desk].forEach(o => o.visible = false); const WANNE = badewanne(BA.g); WANNE.position.set(-4, 0, -3);
const BASCHNEE = schneeDecke(BA.g, 14, 20); BASCHNEE.position.set(7.5, .3, 0); BASCHNEE.visible = false;
const SETS = { ST: ST.g, UT: UT.g, BH: BH.g, KU: KU.g, KL: KL.g, ZI: ZI.g, ZU: ZU.g, ZD: ZD.g, MB: MB.g, BA: BA.g };
for (const k of ['ST', 'UT', 'BH', 'KU', 'KL', 'ZI', 'MB', 'BA']) outline(SETS[k], OS);
// ventanas con luz cálida de noche
scene.traverse(o => { if (o.isMesh && o.material?.isMeshPhysicalMaterial && o.material.color?.getHex() === 0x2a4058) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .42; o.material.depthWrite = false; } });
// ---------- reparto ----------
const mats = makeMats(scene), freund = makeFreund(scene), hilde = makeHilde(scene), guenther = makeGuenther(scene), wamsler = makeWamsler(scene), duerr = makeDuerr(scene), mayor = makeMayor(scene), mayorPJ = makeMayorPJ(scene), lehrerin = makeLehrerin(scene), maedchen = makeMaedchen(scene);
kitFace(mats, 'hero'); kitFace(freund, 'kid'); kitFace(hilde, 'girl'); kitFace(guenther, 'mustache'); kitFace(wamsler, 'mustache'); kitFace(duerr, 'plain'); kitFace(mayor, 'mustache'); kitFace(mayorPJ, 'mustache'); kitFace(lehrerin, 'girl'); kitFace(maedchen, 'kid');
const KIDS = Array.from({ length: 22 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
const GEIST = Array.from({ length: 34 }, (_, i) => makeGeist(scene, i)); GEIST.forEach((c, i) => kitFace(c, ['plain', 'kid', 'girl', 'mustache', 'plain', 'girl'][i % 6]));
const PALE = Array.from({ length: 3 }, (_, i) => makeGeist(scene, 40 + i, 1)); PALE.forEach(c => kitFace(c, 'plain'));
const CR = KIDS; const MAIN = [mats, freund, hilde, guenther, wamsler, duerr, mayor, mayorPJ, lehrerin, maedchen]; const POOL = [...MAIN, ...KIDS, ...ELT, ...GEIST, ...PALE];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .1; b.renderOrder = 4; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const SCHAUF = Array.from({ length: 4 }, () => P_(schaufel(scene))), ANGEL = P_(angel(scene)), BOHR = P_(eisbohrer(scene)), DECKE = P_(decke(scene)), BALL = P_(fussball(scene)), STOCK2 = null;
const HAUF = Array.from({ length: 6 }, (_, i) => P_(schneehaufen(scene, 1 + (i % 3) * .4)));
const PKH = P_(new THREE.Group()); postkarte(PKH, true); const PKS = P_(new THREE.Group()); postkarte(PKS, true, true);
const TASSE = P_(tasse(scene, 0xf4f0e8)), LAMPE = P_(taschenlampe(scene)), BUCH = P_(buch(scene, 'TIERE IM EIS', '#2a6ad8'));
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x1aa83a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xf4f8ff, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const BREATH = Array.from({ length: 8 }, () => P_(sphere(.5, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const ICESH = Array.from({ length: 24 }, (_, i) => P_(box(.5 + (i % 3) * .3, .12, .4 + (i % 2) * .3, new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: .05, transparent: true, opacity: .8 }), .04, scene, 0, 0, 0)));
const SNOWF = aire(scene, 900);
const TL = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); scene.add(TL);
const KNOCK = new THREE.PointLight(0xbfe0ff, 0, 18, 1.4); scene.add(KNOCK);
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, SNOWK = 0;
const winLit = k => LITWIN.forEach(m => m.emissiveIntensity = k);
// día gris de invierno: cielo encapotado gris (las nubes NO se mueven), luz suave y fría, nieve fina, niebla de profundidad
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .98; setSky([.5, .54, .6], [.66, .7, .75], [.84, .86, .88]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? 1; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = 1.2; hemi.color.setRGB(.88, .92, 1); hemi.groundColor.setRGB(.7, .76, .86); sun.intensity = 1.6; sun.color.setRGB(1, .94, .86); rim.intensity = 1.4; rim.color.setRGB(.86, .92, 1);
  scene.fog.color.setRGB(.8, .83, .87); scene.fog.density = .0009; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv(o.env ?? 'day', .55); SNOWK = o.snow ?? .45; winLit(.2); BIRDSON = 0; MURK.visible = true; }
function dusk(o = {}) { day({ env: 'eve', ...o }); sun.color.setRGB(1, .62, .4); sun.intensity = 1.5; setSky([.24, .26, .44], [.62, .5, .6], [.9, .66, .52]); hemi.color.setRGB(.84, .78, .88); hemi.intensity = .95; scene.fog.color.setRGB(.66, .6, .68); rim.color.setRGB(1, .66, .46); winLit(1.1); }
function night(fill = 40, o = {}) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.06; setSky([.03, .05, .14], [.07, .1, .24], [.18, .2, .34]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 0; sky.moon.visible = false; hemi.intensity = 1.0; hemi.color.setRGB(.6, .7, 1); hemi.groundColor.setRGB(.4, .44, .58); sun.intensity = 1.0; sun.color.setRGB(.7, .8, 1); rim.intensity = 1.7; rim.color.setRGB(1, .82, .6);
  scene.fog.color.setRGB(.1, .12, .22); scene.fog.density = .0014; bloom.strength = .3; bloom.threshold = .8; FILL.intensity = fill; FILL.color.setRGB(1, .86, .66); BIRDSON = 0; setEnv('night', .4); winLit(1.6); SNOWK = o.snow ?? .5; MURK.visible = true; }
// bajo el hielo: luz gris-azul que baja difusa por el techo de hielo, niebla azul densa, sin sol
function under(o = {}) { MODE = 'under'; NUBEN.group.visible = false; renderer.toneMappingExposure = o.exp ?? .95; setSky([.5, .54, .6], [.6, .64, .7], [.7, .72, .76]); sky.sky.material.uniforms.cloud.value = .6; sky.sky.material.uniforms.starK.value = 0; sky.moon.visible = false;
  hemi.intensity = o.h ?? 1.15; hemi.color.setRGB(.74, .84, 1); hemi.groundColor.setRGB(.3, .38, .5); sun.intensity = o.sun ?? .7; sun.color.setRGB(.8, .9, 1); rim.intensity = 1.6; rim.color.setRGB(.7, .86, 1);
  scene.fog.color.setRGB(...(o.fog ?? [.28, .38, .5])); scene.fog.density = o.fd ?? .0035; bloom.strength = .2; bloom.threshold = .85; FILL.intensity = o.fill ?? 26; FILL.color.setRGB(.78, .88, 1); setEnv('forest', .35); SNOWK = 0; winLit(.3); BIRDSON = 0; MURK.visible = false; ICEUNDER.visible = true; }
function inside(h = 1.0, fill = 50, env = 'fire') { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .95, .88); hemi.groundColor.setRGB(.55, .46, .4); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .5); SNOWK = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  mayor.props.hat.visible = true; mayor.props.cap.visible = false;
  KANONE.g.visible = false; KANONE.P.count = 0; KANONE.P.visible = false; HIM.g.visible = false; HIM.setHole(0); HIM.DR.visible = false; HIM.rim.visible = false; HIM.beam.material.opacity = 0; RISS.visible = true; METZ.visible = true;
  STREIF.forEach(s => s.visible = false); LETZT.visible = false; GROUND.material = ICE; ICEUNDER.visible = false; FOGP.visible = false; FOGP.set(0); FOGZ.set(0); FOGZ.visible = true; ZUSCHNEE.visible = true; ZUSCHNEE.scale.set(1, 1, 1); ZUSCHNEE.position.x = 0; BASCHNEE.visible = false; ENTE.userData.L.intensity = 0;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0; TL.intensity = 0; KNOCK.intensity = 0; ULAMP.intensity = 0; MURK.visible = true;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; FROST = 0; day(); }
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
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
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
// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const drawHUD = () => {}; const updFlags = () => {};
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
  c.restore(); }
const KEY = /^(Stadt|Boden|Eis|Geister|Tausende|Hände|Wamsler|Metzger|schwerste|springen|Fußball|Marktplatz|Riss|Kinder|Grimassen|Nachts|stöhnen|Lehrerin|Hunger|Oma|Hilde|dreimal|zurück|Günther|alt|Baden|Schnee|außer|Mats|Bett|schwebt|Rücken|Bauch|Käsekästchen|gewinnt|spiegelverkehrt|Klasse|Geisterjunge|Bürgermeister|Schneekanone|Welt|Zwölf|Meter|Straße|Ruhe|Entchen-Nachtlicht|Freund|Wort|Licht|dunkel|rausholen|Nacht|Bootshaus|Rathaus|Loch|Deckel|Eisen|oben|hundertsiebenundzwanzig|Jahren|sprang|kalt|plötzlich|Seiten|Augen|Decke|Wasser|Häuser|Schule|spindeldürr|blass|blau|Sonne|Stöhnen|Wörter|Bitte|alter|wirklich|Zimmer|Stuhl|Darunter|grauer|blasser|ausgestreckten|zurück|ansehen|daran|keiner|Sache|Stück|frei|ganzen|jedes|nächsten|klatschten|letzte|wegtragen|Himmel|grau|Postkarten|Druckfehler|Wolken|bewegt|Grau|dicken|Mann|Kirchturm|rief|bohrte|Mädchen|Angel|Blasses|schrie|gewöhnen)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0, FROST = 0; let HUD = null; const FX2D = [];
// ===== ayudas de EIS =====
// escenarios
function stSet(o = {}) { use('ST'); if (o.under !== false) use('UT'); if (o.night) night(o.fill ?? 40); else if (o.dusk) dusk(); else day(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function utSet(o = {}) { use('UT', 'ST'); under(o); sh(o.c ?? V(0, UY, 0), o.sh ?? 50); }
function ziSet(o = {}) { use('ZI', 'ZU'); if (o.deep) use('ZD'); inside(o.h ?? .9, o.fill ?? 38, 'room'); if (o.night) { hemi.intensity = .5; FILL.intensity = 22; FILL.color.setRGB(.7, .8, 1); } sh(V(ZIX, 0, 0), 26); }
function zuSet(o = {}) { use('ZU', 'ZI'); if (o.deep !== false) use('ZD'); under({ fd: .004, fill: 30, ...o }); sh(V(ZIX, -18, 0), 26); }
function mbSet(o = {}) { use('MB'); inside(.25, 6, 'room'); ENTE.userData.L.intensity = 60; hemi.color.setRGB(.5, .56, .9); sh(V(MBX, 0, 0), 26); }
function baSet(o = {}) { use('BA', 'ZU'); inside(1.05, 40, 'room'); sh(V(BAX, 0, 0), 26); }
function klSet(o = {}) { use('KL'); inside(1.1, 45, 'school'); sh(V(KLX, 0, 0), 30); }
function kuSet(o = {}) { use('KU'); inside(1, 50, 'fire'); FILL.color.setRGB(1, .88, .72); sh(V(KUX, 0, 0), 26); }
function bhSet(o = {}) { use('BH'); if (o.night) { night(o.fill ?? 30); } else day(); sh(V(BHX, 0, 0), 30); }
const PIs = PI;
// Geister bajo el hielo, tumbados boca arriba, manos contra el hielo; cx/cz centro, n, separación; list = GEIST
function unterEis(L, cx, cz, n, o = {}) { const list = (o.list || GEIST).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(o.seed ?? 3); const sp = o.sp ?? 5.2, cols = o.cols ?? Math.ceil(Math.sqrt(n));
  list.forEach((c, i) => { const gx = i % cols - (cols - 1) / 2, gz = Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2; const x = cx + gx * sp + (r() - .5) * sp * .5, z = cz + gz * sp * 1.25 + (r() - .5) * sp * .4; const s = c.spec.scale || 1;
    const push = Math.sin(L.T * 2.2 + i * 1.3); const y = (o.y ?? -.2) - (3.4 + (o.deep ?? 0) + r() * (o.var ?? 1.2)) * s - Math.max(0, push) * .25;
    lie(c, x, y, z, (o.ry ?? 0) + (r() - .5) * .6, L, { aLx: 2.9 + push * .05, aRx: 2.9 - push * .05, aLz: .25, aRz: .25, aLe: .05, aRe: .05, headX: -.1, lLx: .1, lRx: -.1 }); c.blob.visible = false;
    cara(c, L.T + i, { expr: o.expr ?? (i % 3 ? 'sad' : 'neutral'), mouth: o.mouth ?? (Math.sin(L.T * 1.7 + i) > .3 ? 'o' : 'flat') }); }); }
// Geister de pie (en su ciudad), brazos hacia arriba o hacia delante
function geistStand(c, x, y, z, ry, L, i = 0, o = {}) { put(c, x, y, z, ry); const up = o.up ?? 1, sw = Math.sin(L.T * 1.6 + i) * .08;
  actuar(c, 0, [[0, { aLx: lerp(.2, 2.9, up) + sw, aRx: lerp(.2, 2.9, up) - sw, aLz: .2, aRz: .2, aLe: .05, aRe: .05, headX: o.headX ?? -.35, lean: -.04 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'sad', mouth: o.mouth ?? (Math.sin(L.T * 2 + i) > .2 ? 'o' : 'flat') }); return c; }
// gente del pueblo (arriba) caminando sobre el hielo
function iceCrowd(L, cx, cz, n, r0, r1, seed = 1, o = {}) { crowdAt(L, cx, cz, n, r0, r1, seed, { list: [...KIDS, ...ELT], ...o }); }
// objeto en la mano
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1, r = null) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); if (r) o.rotation.set(...r); }); return o; };
// aliento visible en el frío
function breath(c, L, slot = 0) { const h = hp(c), s = c.spec.scale || 1, a = c.root.rotation.y; for (let i = 0; i < 2; i++) { const k = (L.T * .9 + i * .5) % 1, b = BREATH[slot * 2 + i]; b.visible = true; b.position.set(h.x + Math.sin(a) * (1 + k * 2) * s, h.y + (.4 + k * .6) * s, h.z + Math.cos(a) * (1 + k * 2) * s); b.scale.setScalar((.4 + k * 1.2) * s); b.material.opacity = .35 * (1 - k); } }
// esquirlas de hielo que saltan (física: parábola y rebote)
function shards(c, L, t0 = 0, n = 16, s = 1) { ICESH.slice(0, n).forEach((p, i) => { const r = RNG(i * 7 + 2), t = L.lt - t0; if (t < 0) return; const a = r() * 6.283, v = (4 + r() * 6) * s, vy = 6 + r() * 6; let y = c.y + vy * t - 14 * t * t; if (y < c.y) { const tb = vy / 7; y = c.y + Math.max(0, Math.sin((t - tb) * 9) * .5 * Math.exp(-(t - tb) * 4)); }
  show(p, c.x + Math.cos(a) * v * Math.min(t, 1), y, c.z + Math.sin(a) * v * Math.min(t, 1), a + t * 8, .8 + r() * .6); p.rotation.x = t * 6 * r(); }); }
// golpe en el hielo: anillo de luz fría donde se oye el «toc» (pulso)
function knockFx(p, L, times) { let k = 0; for (const t of times) { const d = L.lt - t; if (d >= 0 && d < .35) k = Math.max(k, 1 - d / .35); } KNOCK.position.copy(p).add(V(0, 1.5, 0)); KNOCK.intensity = 260 * k; }
// la cámara mira hacia abajo a través del hielo
const downCam = (x, y, z, tx, tz, fov = 46, ty = -6) => cam([x, y, z], [tx, ty, tz], fov);
// cubre la plaza de nieve hasta la franja n (0..9, fracción)
function snowUpTo(n, L) { STREIF.forEach((s, i) => { const k = clamp(n - i); s.visible = k > 0; s.scale.set(1, 1, Math.max(.001, k)); s.position.z = 58 - i * 19 + 9.5 * (1 - k); }); if (n >= 9) GROUND.material = SNOWGM; }
const SNOWGM = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(160, 160); return t; })(), roughness: .92 });
// Herr Wamsler con su barriga (rebote de barriga al moverse)
function bellyBounce(c, L, k = 1) { c.spine.children[1] && (c.spine.children[1].scale.y = 1 + Math.sin(L.T * 14) * .04 * k); }
// cámara delante de la cara de alguien tumbado (sigue la dirección cuello→cabeza)
function faceCamLying(c, d = 3.4, up = .7, k = 0, fov = 42) { c.root.updateMatrixWorld(true); const h = hp(c), r = c.root.position.clone(); const dir = h.clone().sub(r); dir.y = 0; dir.normalize(); const p = h.clone().addScaledVector(dir, d * (1 - .1 * k)); p.y += up; cam([p.x, p.y, p.z], [h.x, h.y - .2, h.z], fov); }
// ===== A: gancho y mundo (0 – 35,1 s) =====
// 1 «In dieser Stadt ist der Boden aus Eis.» golpe de zoom sobre la plaza helada: gente patinando y paseando, bajo el hielo cientos de Geister con las manos arriba
shot(0, 'Z', null, L => { stSet(); iceCrowd(L, 0, 14, 12, 6, 24, 2, { mode: i => ['walk', 'walk', 'talk', 'wave'][i % 4] }); unterEis(L, 0, 4, 30, { sp: 6.5, cols: 6 });
  put(mats, 2, 0, 20, PI * .9); actuar(mats, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(mats, L.T, { expr: 'happy' }); mats.root.position.z -= L.lt * 2.4;
  cm([0, 52, 58, 0, 0, 6, 52], [0, 30, 40, 0, -2, 8, 48], L.k, easeOut); }, [[.05, 'wind_cold', .7], [.3, 'ice_creak', .8], [.6, 'skate', .6]]);
// 2 «Und unter dem Eis» la cámara baja rasante sobre el hielo: un niño patina hacia cámara; debajo, caras azules siguiéndolo
shot(1.6, 'W', null, L => { stSet(); const c = KIDS[3]; put(c, -2 + L.lt * 3, 0, 22 - L.lt * 6, PI + .3); actuar(c, 0, [[0, { aLx: .4, aRx: -.3, aLz: .6, aRz: .6, lLx: .5, lRx: -.3, lean: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
  unterEis(L, 0, 16, 9, { sp: 5, cols: 3, ry: PI }); cm([12, 5.5, 46, 0, -2, 16, 46], [8, 4.2, 40, 0, -2.6, 14, 44], L.k); }, [[.1, 'skate', .9], [.6, 'ice_creak', .6]]);
// 3 «sind Geister.» cenital pegado al hielo: una cara azul pálida mira hacia arriba con las manos apoyadas en el hielo
shot(2.86, 'C', null, L => { stSet(); unterEis(L, 0, 0, 1, { sp: 1, y: .1, var: 0, expr: 'sad', mouth: 'o' }); unterEis(L, 5, -4, 2, { sp: 7, cols: 2, from: 0, seed: 8, deep: 2 });
  const g = GEIST.find(c => c.root.visible); const h = hp(g); cm([h.x + .3, 9, h.z + 3.2, h.x, h.y, h.z, 40], [h.x + .2, 6.8, h.z + 2.4, h.x, h.y, h.z, 38], L.k); }, [[.05, 'moan', .7], [.2, 'ice_creak', .5]]);
// 4 «Tausende.» la cámara sube rápido y gira: un campo inmenso de Geister bajo toda la plaza, hasta perderse en lo oscuro
shot(3.52, 'R', 'punch', L => { stSet(); unterEis(L, 0, -4, 34, { sp: 7.5, cols: 6, var: 2.2 }); cm([-20, 26, 40, 0, -6, -8, 56], [-26, 44, 46, 0, -8, -12, 58], L.k, easeOut); badge('cyan', 'TAUSENDE', W / 2, H * .2, clamp((L.lt - .08) / .25)); }, [[0, 'impact', .7], [.1, 'moan_crowd', .8]]);
// 5 «Den ganzen Tag schauen sie zu uns hoch» desde abajo: Geister en primer plano mirando arriba; a través del techo de hielo se ven los pies de la gente andando
shot(4.08, 'S', null, L => { utSet({ fd: .004 }); for (let i = 0; i < 5; i++) geistStand(GEIST[i], -8 + i * 4, UY + 26 - (i % 2) * 2, 2 + (i % 3) * 2.5, (i - 2) * .15, L, i, { up: .35, headX: -.7 });
  iceCrowd(L, 0, 6, 8, 4, 14, 5, { mode: 'walk' }); cm([0, -19, 26, 0, -3, 0, 54], [0, -17, 24, 0, -2, 0, 52], L.k); }, [[.1, 'footsteps_ice', .7], [.5, 'moan', .5]]);
// 6 «und drücken ihre Hände gegen das Eis.» primer plano cenital: dos palmas azules aplastadas contra el hielo; arriba una niña se agacha a mirarlas
shot(5.58, 'Z', null, L => { stSet(); const g = GEIST[5]; lie(g, 1, -3.15 - Math.max(0, Math.sin(L.T * 3)) * .2, 6, PI, L, { aLx: 3.0, aRx: 3.0, aLz: .4, aRz: .4 }); g.blob.visible = false; cara(g, L.T, { expr: 'sad', mouth: 'o' });
  const k = KIDS[7]; put(k, 1, 0, 12.4, PI); actuar(k, 0, [[0, { crouch: .55, lean: .55, headX: .6, aLx: .9, aRx: .9, aLe: .6, aRe: .6, lLx: .9, lRx: .9, lLk: 1.4, lRk: 1.4 }]], { T: L.T }); cara(k, L.T, { expr: 'shock', mouth: 'o' }); breath(k, L);
  cm([4, 8, 1, 1, -1.5, 7, 44], [3.4, 7, 2, 1, -1.5, 7, 40], L.k); }, [[.2, 'hand_ice', .9], [.7, 'ice_creak', .6]]);
// 7 «Aber man gewöhnt sich daran.» la vida normal: una señora pasea al perro, un señor lee el periódico en el banco, nadie mira abajo
shot(7.3, 'W', null, L => { stSet(); walk(ELT[1], L, -6, 22, PI * .55, 2, 1, 'happy'); put(ELT[4], 18, 0, -16, 0); actuar(ELT[4], 0, [[0, sitPose({ aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2, headX: .25 })]], { T: L.T }); ELT[4].root.position.y = sitY(ELT[4], 2.4); cara(ELT[4], L.T, { expr: 'neutral' });
  show(BUCH, 18, 4.6, -14.4, 0, 1.4); iceCrowd(L, 4, 4, 6, 8, 20, 9, { mode: 'walk' }); unterEis(L, 4, 8, 12, { sp: 6, cols: 4 }); cm([-14, 8, 36, 2, 3, 10, 46], [-10, 7, 32, 2, 3, 10, 44], L.k); }, [[.1, 'footsteps_snow', .6], [.5, 'dog_bark', .4]]);
// 8 «Herr Wamsler, der Metzger,» Herr Wamsler sale de su Metzgerei con una ristra de salchichas al hombro
shot(8.44, 'I', null, L => { stSet({ c: V(44, 0, 8) }); put(wamsler, 47 - L.lt * 1.2, 0, 8, -PI / 2); actuar(wamsler, 0, [[0, walkP(L.T * .7, 0)]], { T: L.T }); bellyBounce(wamsler, L); cara(wamsler, L.T, { expr: 'happy', mouth: 'smile' });
  onBody(wamsler, 20, .35, .1, 44, L.k, 17); badge('tag', 'METZGER', W / 2, H * .17, clamp((L.lt - .3) / .25)); }, [[.1, 'door_bell', .7], [.4, 'footsteps_heavy', .8]]);
// 9 «ist der schwerste Mann der Stadt.» cada paso de Wamsler hace crujir el hielo; los Geister de debajo se apartan
shot(9.75, 'C', null, L => { stSet({ c: V(40, 0, 10) }); const x = 40 - L.lt * 3; put(wamsler, x, 0, 10, -PI / 2); actuar(wamsler, 0, [[0, walkP(L.T * .7, 0)]], { T: L.T }); bellyBounce(wamsler, L, 1.6); cara(wamsler, L.T, { expr: 'neutral' });
  unterEis(L, x - 2, 10, 4, { sp: 6, cols: 2, expr: 'shock', mouth: 'o' }); shards(V(x, .1, 10), L, .35, 8, .5); cm([x - 14, 2.4, 20, x, 3, 10, 42], [x - 12, 2.2, 18, x, 2.6, 10, 40], L.k); }, [[.0, 'footsteps_heavy', 1], [.35, 'ice_crack', .9], [.8, 'footsteps_heavy', .8]]);
// 10 «Deshalb darf er nicht springen.» cartel en la puerta de la Metzgerei: «SPRINGEN VERBOTEN» con su silueta tachada; él mira triste a los niños que saltan
shot(10.98, 'F', null, L => { stSet({ c: V(42, 0, 8) }); put(wamsler, 45, 0, 6, -PI / 2 - .5); actuar(wamsler, 0, [[0, 'slump']], { T: L.T }); cara(wamsler, L.T, { expr: 'sad' });
  for (let i = 0; i < 3; i++) { const c = KIDS[i + 8]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, 30 - i * 3.4, j * 2.4, 20 + i * 2, PI / 2); actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, lLk: j * .8, lRk: j * .8 }]], { T: L.T }); laughF(c, L.T + i); }
  onBody(wamsler, 16, .9, .08, 44, L.k, 14); badge('red', 'SPRINGEN VERBOTEN', W / 2, H * .18, clamp((L.lt - .1) / .25), 1, .8); }, [[.1, 'kids_laugh', .6], [.4, 'sigh', .7]]);
// 11 «Denn als er einmal beim Fußball gejubelt hat,» recuerdo (tono sepia): pantalla gigante en la plaza, gol; Wamsler salta con los brazos arriba y la bufanda
shot(12.0, 'W', null, L => { stSet({ c: V(10, 0, 20) }); grade.uniforms.sepia.value = .55; const up = Math.max(0, Math.sin(clamp((L.lt - .5) / .9) * PI)) * 3.2; put(wamsler, 8, up, 18, PI - .2);
  actuar(wamsler, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLk: up > .3 ? .7 : 0, lRk: up > .3 ? .7 : 0, headX: -.2 }]], { T: L.T }); laughF(wamsler, L.T); bellyBounce(wamsler, L, 2);
  iceCrowd(L, 8, 22, 10, 4, 14, 3, { mode: 'cheer' }); const b = clamp(L.lt / .6); show(BALL, lerp(-10, 6, b), 6 + Math.sin(b * PI) * 5, lerp(-10, 4, b), L.T * 8, 1.4);
  onBody(wamsler, 22, -.1, .14, 46, L.k, 19, null, 3.6); badge('gold', 'TOOOR!', W / 2, H * .17, clamp((L.lt - .45) / .2)); }, [[.1, 'crowd_cheer', .8], [.5, 'goal_horn', .6], [.9, 'jump', .8]]);
// 12 «bekam der Marktplatz einen Riss.» aterriza: el hielo se parte desde sus pies, saltan esquirlas, la gente se aparta
shot(13.74, 'C', 'punch', L => { stSet({ c: V(6, 0, 16) }); grade.uniforms.sepia.value = .35; put(wamsler, 6, 0, 16, PI - .2); actuar(wamsler, 0, [[0, 'brace']], { T: L.T }); cara(wamsler, L.T, { expr: 'shock', mouth: 'grimace' });
  RISS.scale.setScalar(.1 + .9 * easeOut(clamp(L.lt / .5))); shards(V(6, .1, 16), L, 0, 20, 1.1); iceCrowd(L, 6, 18, 8, 9, 16, 4, { mode: 'shock' }); cm([16, 9, 34, 6, 1, 16, 48], [14, 11, 32, 6, 0, 16, 50], L.k); }, [[0, 'ice_break', 1], [.15, 'crowd_gasp', .7]]);
// 13 «In Form von Herrn Wamsler.» la cámara sube en vertical: la grieta dibuja un hombre gordo con los brazos arriba; Wamsler al lado, avergonzado
shot(15.06, 'Z', 'slow', L => { stSet({ c: V(6, 0, 16) }); put(wamsler, 16, 0, 18, -PI / 2 - .4); actuar(wamsler, 0, [[0, { aRx: 2.3, aRz: -.45, aRe: 2.3, headX: .3, lean: .1 }]], { T: L.T }); cara(wamsler, L.T, { expr: 'sad', mouth: 'grimace' });
  iceCrowd(L, 6, 16, 8, 12, 18, 6, { mode: 'point', face: V(6, 0, 16) }); cm([6.5, 14, 22, 6, 0, 16, 50], [6.2, 30, 19, 6, 0, 16, 46], L.k, easeInOut); }, [[.2, 'ice_creak', .6], [.6, 'kids_laugh', .4]]);
// 14 «Die Kinder legen sich bäuchlings aufs Eis» tres niños se tiran boca abajo sobre el hielo, uno tras otro
shot(16.44, 'S', null, L => { stSet({ c: V(-10, 0, 20) }); for (let i = 0; i < 3; i++) { const c = KIDS[11 + i]; const k = clamp((L.lt - i * .25) / .35); put(c, -14 + i * 4, lerp(0, .6, k), 20, PI); c.root.rotation.order = 'YXZ'; c.root.rotation.set(lerp(0, PI / 2, easeOut(k)), PI, 0);
    actuar(c, 0, [[0, { aLx: 1.6 * k, aRx: 1.6 * k, aLe: 1.6 * k, aRe: 1.6 * k, headX: -.6 * k }]], { T: L.T }); laughF(c, L.T + i); c.blob.visible = false; }
  cm([-2, 4, 32, -10, 1, 20, 46], [-4, 3.4, 30, -10, 1, 20, 44], L.k); }, [[.1, 'body_fall', .7], [.35, 'body_fall', .6], [.6, 'kids_laugh', .6]]);
// 15 «und schneiden Grimassen nach unten.» cenital: un niño saca la lengua y bizquea contra el hielo; debajo, un Geist lo mira serio
shot(17.86, 'F', null, L => { stSet(); const c = KIDS[12]; put(c, 0, .6, 0, PI); c.root.rotation.order = 'YXZ'; c.root.rotation.set(PI / 2, PI, 0); actuar(c, 0, [[0, { aLx: 1.8, aRx: 1.8, aLe: 2.4, aRe: 2.4, aLz: -.4, aRz: -.4, headX: -.7 }]], { T: L.T }); c.blob.visible = false;
  cara(c, L.T, { eyes: Math.sin(L.T * 5) > 0 ? 'squint' : 'wide', mouth: Math.sin(L.T * 7) > 0 ? 'grimace_wide' : 'laugh', noBlink: true }); lie(GEIST[9], 2.6, -4.2, 2.4, PI, L, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3 }); GEIST[9].blob.visible = false; faceCamLying(c, 3.4, -.25, L.k); }, [[.1, 'raspberry', .8], [.6, 'kids_laugh', .5]]);
// 16 «Nachts hört man die Geister stöhnen.» de noche: la plaza oscura, ventanas cálidas; bajo el hielo brillan azules los Geister
shot(19.38, 'B', 'slow', L => { stSet({ night: true, fill: 0 }); unterEis(L, 0, 10, 24, { sp: 7, cols: 6, var: 2 }); ULAMP.intensity = 900; ULAMP.position.set(0, -10, 10); cm([18, 18, 52, 0, -2, 6, 50], [14, 14, 44, 0, -2, 6, 46], L.k, easeIn); }, [[.05, 'moan_crowd', .9], [.6, 'wind_cold', .6]]);
// 17 «Meine Lehrerin sagt,» la Lehrerin en clase señala la pizarra (DIE GEISTER — HUNGER?)
shot(20.79, 'W', null, L => { klSet(); put(lehrerin, KLX + 5, 0, -12.5, .4); actuar(lehrerin, 0, [[0, 'point_l']], { T: L.T }); talk(lehrerin, L.T, L.t0, L.t1, 'talk');
  cm([KLX + 9, 7, -2, KLX + 4, 6.6, -13, 46], [KLX + 8.4, 7, -3, KLX + 4, 6.6, -13, 44], L.k); }, [[.1, 'chalk', .8]]);
// 18 «das liegt daran, dass sie Hunger haben.» bajo el hielo un Geist se frota la barriga; arriba, alguien deja caer migas que se quedan en el hielo
shot(21.72, 'C', null, L => { stSet(); const g = GEIST[2]; lie(g, 0, -3.4, 0, PI, L, { aLx: 1.3, aRx: 1.3, aLe: 1.6, aRe: 1.6, aLz: -.5, aRz: -.5 }); g.blob.visible = false; cara(g, L.T, { expr: 'sad', mouth: Math.sin(L.T * 4) > 0 ? 'o' : 'frown' });
  badge3('q', '?', hp(g).add(V(1.6, 3.4, 0)), clamp((L.lt - .2) / .3), .7); cm([1.2, 9, 3, 0, -2, 0, 42], [1, 7.6, 2.4, 0, -2, 0, 40], L.k); }, [[.1, 'stomach_growl', 1], [.6, 'moan', .5]]);
// 19 «Oma Hilde klopft jeden Morgen» amanecer rosado: Oma Hilde sale de casa con su bastón y su bufanda roja
shot(22.92, 'S', null, L => { stSet({ dusk: true, c: V(-50, 0, 30) }); put(hilde, -54 + L.lt * 1.2, 0, 30, PI / 2); actuar(hilde, 0, [[0, walkP(L.T * .6, 0)]], { T: L.T }); hilde.root.position.y = 0; cara(hilde, L.T, { expr: 'happy', mouth: 'smile' }); breath(hilde, L);
  onBody(hilde, 15, .6, .1, 44, L.k, 13); }, [[.1, 'door_creak', .6], [.5, 'footsteps_snow', .6], [.7, 'birds_winter', .4]]);
// 20 «dreimal aufs Eis.» primer plano: el bastón golpea el hielo tres veces (3×)
shot(24.34, 'I', null, L => { stSet({ dusk: true, c: V(-48, 0, 30) }); put(hilde, -48, 0, 30, PI / 2); const kt = [.0, .25, .5]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .22) d = Math.min(d, x / .22); }
  actuar(hilde, 0, [[0, { aRx: lerp(.2, .8, d), aRe: .3, lean: .25, headX: .45 }]], { T: L.T }); cara(hilde, L.T, { expr: 'warm', mouth: 'smile' }); knockFx(V(-45.6, 0, 30.4), L, kt); unterEis(L, -45.4, 30.4, 1, { list: [guenther], var: 0, expr: 'neutral', mouth: 'flat' });
  kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .22, clamp((L.lt - t) / .15), 1, .7)); cm([-41.5, 2.2, 36, -46, .8, 30.4, 44], [-41.8, 2, 35.4, -46, .8, 30.4, 42], L.k); }, [[0, 'knock_ice', 1], [.25, 'knock_ice', 1], [.5, 'knock_ice', 1]]);
// 21 «Und jeden Morgen klopft einer zurück.» desde abajo: un puño azul golpea el hielo tres veces; arriba se ve la sombra de Hilde
shot(25.1, 'Z', null, L => { utSet({ fd: .003 }); const g = guenther; put(g, -46, -8.6, 30.6, PI / 2 + .2); const kt = [.35, .6, .85]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); }
  actuar(g, 0, [[0, { aRx: lerp(3.1, 2.6, d), aRz: .2, aRe: lerp(.6, 1.2, d), aLx: .3, headX: -.8 }]], { T: L.T }); cara(g, L.T, { expr: 'warm', mouth: 'smile' }); put(hilde, -48, 0, 30, PI / 2); cara(hilde, L.T, {}); knockFx(V(-45.4, -1, 30.6), L, kt);
  cm([-39, -9, 40, -46, -4, 30.6, 50], [-40, -8.6, 39, -46, -3.6, 30.6, 48], L.k); KNOCK.intensity *= .4; }, [[.35, 'knock_ice_under', 1], [.6, 'knock_ice_under', 1], [.85, 'knock_ice_under', 1]]);
// 22 «Sie nennt ihn Günther.» Hilde agachada saluda hacia el hielo; debajo, Günther le sonríe. Bocadillo «Morgen, Günther!»
shot(26.99, 'F', null, L => { stSet({ dusk: true, c: V(-46, 0, 30) }); put(hilde, -47, 0, 29, PI / 2 + .3); actuar(hilde, 0, [[0, { crouch: .3, lean: .45, headX: .5, aLx: 2.2, aLz: .3, aLe: .4, aRx: .5 }]], { T: L.T }); grin(hilde, L.T);
  lie(guenther, -44, -3.3, 30, -PI / 2, L, { aRx: 2.8, aRz: .3, aLx: .4 }); guenther.blob.visible = false; grin(guenther, L.T); bubble(hilde, 'Morgen, Günther!', clamp((L.lt - .1) / .25), 1.4);
  cm([-41, 9, 36, -45.2, -.5, 29.6, 44], [-41.5, 8.2, 35, -45.2, -.5, 29.6, 42], L.k); }, [[.1, 'giggle_old', .6]]);
// 23 «Die Leute sagen, sie wird langsam alt.» dos vecinos detrás cuchichean y uno se toca la sien con el dedo
shot(27.83, 'W', null, L => { stSet({ dusk: true, c: V(-36, 0, 22) }); const a = ELT[2], b = ELT[5]; put(a, -34, 0, 22, PI / 2 - .5); put(b, -33, 0, 25, PI / 2 + .1);
  actuar(a, 0, [[0, { aRx: 2.4, aRz: -.3, aRe: 2.3, headZ: .2 }]], { T: L.T }); actuar(b, 0, [[0, 'listen']], { T: L.T }); talk(a, L.T, L.t0, L.t1, 'sus'); cara(b, L.T, { expr: 'sus', mouth: 'smile' }); put(hilde, -47, 0, 29, PI / 2 + .3); cara(hilde, L.T, { expr: 'happy' });
  cm([-24, 6, 30, -36, 5, 20, 44], [-25, 6, 28, -36, 5, 20, 42], L.k); }, [[.1, 'whisper', .8]]);
// 24 «Und weil sich niemand gern beim Baden beobachten lässt,» en la bañera con espuma: una señora ve una cara azul bajo el suelo de hielo y se tapa
shot(29.49, 'R', null, L => { baSet(); const w = ELT[3]; put(w, BAX - 4, .4, -2.4, .2); actuar(w, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.7, aRz: -.7, aLe: 2.2, aRe: 2.2, headX: .2 }]], { T: L.T }); cara(w, L.T, { expr: 'shock', mouth: 'o' });
  const g = GEIST[12]; lie(g, BAX + 3, -3.5, 2, 0, L, { aLx: 2.9, aRx: 2.9 }); g.blob.visible = false; cara(g, L.T, { expr: 'neutral', mouth: 'o' });
  cm([BAX + 9, 9, 10, BAX - 1, 3, -1, 46], [BAX + 8, 9.4, 9, BAX - 1, 3, -1, 44], L.k); badge('red', 'HUCH!', W * .32, H * .2, clamp((L.lt - .7) / .2), 1, .8); }, [[.1, 'water_splash', .7], [.75, 'gasp_woman', .9]]);
// 25 «schippt jede Familie Schnee über ihren Boden.» el padre echa paladas de nieve sobre el suelo de hielo del baño hasta taparlo
shot(31.98, 'C', null, L => { baSet(); const d = ELT[0]; const sw = Math.sin(L.T * 6); put(d, BAX + 10, 0, 3, -PI / 2 - .3); actuar(d, 0, [[0, { aLx: 1.2 + sw * .5, aRx: 1.0 + sw * .5, aLe: .6, aRe: .5, lean: .3 + sw * .1, crouch: .15 }]], { T: L.T }); cara(d, L.T, { expr: 'determined' });
  inHand(SCHAUF[0], d, 'R', [-.4, -.6, .4], 1, [-.6 - sw * .3, -PI / 2, 0]); BASCHNEE.visible = true; BASCHNEE.scale.set(1, 1, clamp(.15 + L.k)); BASCHNEE.position.z = 10 - 10 * clamp(.15 + L.k);
  cm([BAX - 4, 9, 11, BAX + 8, 3, 2, 48], [BAX - 3, 9.4, 10, BAX + 8, 3, 2, 46], L.k); }, [[.1, 'snow_shovel', .9], [.55, 'snow_shovel', .9]]);
// 26 «Jede Familie außer meiner.» la calle: montones de nieve en todas las puertas menos en una; zoom lento a esa puerta
shot(33.71, 'Z', 'slow', L => { stSet({ c: V(-56, 0, 10) }); HAUF.forEach((h, i) => { if (i < 5) show(h, -60, 0, 40 - i * 11, 0, 1.6); }); put(mats, -58, 0, -16, PI / 2); actuar(mats, 0, [[0, { aRx: 2.6, aRz: .3, aRe: .4 }]], { T: L.T }); cara(mats, L.T, { expr: 'happy', mouth: 'smile' });
  cm([-30, 8, 30, -58, 4, 10, 50], [-46, 6, -6, -58, 4.6, -16, 40], L.k, easeIn); }, [[.2, 'wind_cold', .6]]);
// ===== B: Mats, su amigo de abajo, la Schneekanone y «LICHT» (35,1 – 75,5 s) =====
// posiciones del cuarto de Mats (ZI) y del de abajo (ZU, y = −18)
const ZP = { x: ZIX + 2, z: 4 };   // donde juegan (vaho)
function matsBauch(L, o = {}) { put(mats, ZP.x + (o.dx ?? 0), .62, ZP.z + 3.4 + (o.dz ?? 0), PI); mats.root.rotation.order = 'YXZ'; mats.root.rotation.set(PI / 2, PI, 0); mats.blob.visible = false;
  actuar(mats, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 2.2, aRe: 2.2, aLz: -.35, aRz: -.35, headX: -.75, ...(o.pose || {}) }]], { T: L.T }); }
function freundRuecken(L, o = {}) { lie(freund, ZP.x + (o.dx ?? 0), o.y ?? -2.1, ZP.z + 3.4 + (o.dz ?? 0), 0, L, { aLx: o.aL ?? 2.6, aRx: o.aR ?? 2.6, aLz: .3, aRz: .3, headX: -.2, ...(o.pose || {}) }); freund.blob.visible = false; }
// 27 «Ich heiße Mats.» Mats en la plaza, saluda a cámara con su gorro naranja; detrás la ciudad helada
shot(35.07, 'F', null, L => { stSet({ c: V(-10, 0, 26) }); put(mats, -10, 0, 26, .2); actuar(mats, L.lt, [[0, 'idle'], [.15, 'wave']], { T: L.T }); talk(mats, L.T, L.t0, L.t1, 'happy'); breath(mats, L);
  iceCrowd(L, -10, 10, 6, 10, 20, 12, { mode: 'walk' }); unterEis(L, -10, 22, 6, { sp: 6, cols: 3 }); onBody(mats, 13, .15, .08, 42, L.k, 11); badge('tag', 'MATS', W / 2, H * .17, clamp((L.lt - .1) / .25)); }, [[.1, 'whoosh_soft', .4], [.3, 'skate', .4]]);
// 28 «Und unter meinem Bett schwebt immer einer.» su cuarto: zoom lento bajo la cama, a través del suelo de hielo se ve un Geist flotando boca arriba
shot(35.89, 'Z', 'slow', L => { ziSet(); freundRuecken(L, { dx: -10, dz: -7.4, y: -2.3 }); cara(freund, L.T, {}); cm([ZIX + 6, 6, 12, ZIX - 8, 0, -4, 52], [ZIX - 1, 2.4, 6, ZIX - 8, -1.6, -4, 44], L.k, easeIn); }, [[.1, 'room_tone', .5], [.8, 'moan', .5]]);
// 29 «Er ist so alt wie ich.» cenital: la cara de Mats arriba y la del Geist abajo, alineadas como un espejo
shot(37.63, 'C', null, L => { ziSet(); matsBauch(L); cara(mats, L.T, { expr: 'happy', mouth: 'smile' }); freundRuecken(L); cara(freund, L.T, {}); cm([ZP.x + 3.2, 9, ZP.z + 8.6, ZP.x, 0, ZP.z + 6.2, 40], [ZP.x + 2.6, 8, ZP.z + 8, ZP.x, 0, ZP.z + 6.2, 38], L.k); }, [[.2, 'ice_creak', .4]]);
// 30 «Er liegt auf dem Rücken,» desde abajo (cuarto de abajo): el amigo tumbado boca arriba flotando bajo el hielo
shot(38.73, 'S', null, L => { zuSet(); freundRuecken(L); cara(freund, L.T, {}); matsBauch(L); cara(mats, L.T, { expr: 'happy' }); cm([ZP.x + 10, -9, ZP.z + 14, ZP.x, -2, ZP.z + 3, 46], [ZP.x + 9, -8, ZP.z + 12, ZP.x, -2, ZP.z + 3, 44], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 31 «ich auf dem Bauch.» Mats boca abajo sobre el hielo, barbilla en las manos, los pies balanceándose
shot(39.58, 'W', null, L => { ziSet(); matsBauch(L, { pose: { lLk: .8 + Math.sin(L.T * 4) * .5, lRk: .8 - Math.sin(L.T * 4) * .5 } }); grin(mats, L.T); freundRuecken(L); cm([ZP.x + 9, 3, ZP.z + 7, ZP.x, 1, ZP.z + 4, 44], [ZP.x + 8, 2.6, ZP.z + 6.4, ZP.x, 1, ZP.z + 4, 42], L.k); }, [[.1, 'cloth', .5]]);
// 32 «Dann hauchen wir beide gegen das Eis» los dos soplan: el vaho blanco se extiende sobre el hielo
shot(40.29, 'Z', null, L => { ziSet(); matsBauch(L); cara(mats, L.T, { expr: 'neutral', mouth: 'o' }); freundRuecken(L); cara(freund, L.T, { mouth: 'o' }); FOGZ.set(easeOut(clamp(L.lt / 1.2)), 0); breath(mats, L);
  cm([ZP.x + 4, 6, ZP.z + 6, ZP.x, 0, ZP.z + 2, 42], [ZP.x + 3, 5, ZP.z + 5, ZP.x, 0, ZP.z + 2, 40], L.k); }, [[.1, 'breath_out', .9], [.6, 'breath_out', .7]]);
// 33 «und spielen im Beschlag Käsekästchen.» cenital sobre el vaho: los puntos y las rayas aparecen, dedos arriba y abajo
shot(41.95, 'F', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 1.2, aRe: 1.2, aRz: .2 } }); cara(mats, L.T, { expr: 'determined' }); freundRuecken(L, { aR: 2.9 }); FOGZ.set(1, .15 + L.k * .45, 'kk'); badge('tag', 'KÄSEKÄSTCHEN', W / 2, H * .16, clamp((L.lt - .2) / .25), 1, .85);
  cm([ZP.x + .4, 8.6, ZP.z + .6, ZP.x, 0, ZP.z, 40], [ZP.x + .3, 7.6, ZP.z + .5, ZP.x, 0, ZP.z, 38], L.k); }, [[.1, 'squeak_glass', .9], [.5, 'squeak_glass', .7]]);
// 34 «Er gewinnt jedes Mal.» casi todas las casillas con su letra; el amigo enseña los dientes (sonrisa de monstruo); Mats se tapa la cara
shot(43.17, 'C', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 2.3, aRz: -.45, aRe: 2.35 } }); cara(mats, L.T, { expr: 'sad', mouth: 'grimace' }); freundRuecken(L, { aL: 2.9, aR: 1.2 }); FOGZ.set(1, .7 + L.k * .3, 'kk');
  cm([ZP.x + 6, 7, ZP.z + 5, ZP.x, -.5, ZP.z + 2.5, 44], [ZP.x + 5.4, 6.4, ZP.z + 4.6, ZP.x, -.5, ZP.z + 2.5, 42], L.k); }, [[.1, 'giggle_low', .8]]);
// 35 «Denn er malt spiegelverkehrt» desde abajo: la garra del amigo dibuja rapidísima, letras al revés
shot(44.4, 'R', null, L => { ziSet(); freundRuecken(L, { aL: 2.9, aR: 3.0, pose: { aRz: Math.sin(L.T * 18) * .25 } }); FOGZ.set(1, .5, 'kk'); cm([ZP.x + 2.6, 6.5, ZP.z + 3.2, ZP.x, -1, ZP.z + 1, 42], [ZP.x + 2.2, 5.8, ZP.z + 2.8, ZP.x, -1, ZP.z + 1, 40], L.k); }, [[.05, 'scribble_fast', 1]]);
// 36 «schneller als ich normal.» Mats dibuja una raya lentísimo, con la lengua fuera; contador 1 contra 8
shot(45.5, 'W', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 1.3, aRe: 1.0, aRz: .1 + L.k * .2 } }); cara(mats, L.T, { expr: 'determined', mouth: 'grimace' }); freundRuecken(L); FOGZ.set(1, .9, 'kk');
  cm([ZP.x - 4, 5, ZP.z + 9, ZP.x, 1.5, ZP.z + 4.5, 40], [ZP.x - 3.4, 4.6, ZP.z + 8.2, ZP.x, 1.5, ZP.z + 4.5, 38], L.k); badge('red', '1 : 8', W / 2, H * .18, clamp((L.lt - .2) / .25)); }, [[.1, 'squeak_glass', .5], [.5, 'fail_horn', .5]]);
// 37 «Einmal habe ich meine ganze Klasse mitgebracht,» la puerta del cuarto: entra media clase con gorros y mochilas
shot(46.51, 'S', null, L => { ziSet(); for (let i = 0; i < 7; i++) { const c = KIDS[i + 2]; put(c, ZIX - 6 + i * 2.2, 0, 11 - L.lt * 3 - (i % 2) * 2.4, PI + (i - 3) * .08); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  put(mats, ZIX + 8, 0, 2, -PI / 2 - .4); actuar(mats, 0, [[0, { aRx: 1.6, aRz: -.3, aRe: .2, aLz: .1 }]], { T: L.T }); grin(mats, L.T); cm([ZIX + 2, 7, -6, ZIX, 4, 8, 50], [ZIX + 1, 7.2, -5, ZIX, 4, 8, 48], L.k); }, [[.1, 'footsteps_kids', .9], [.4, 'kids_chatter', .7]]);
// 38 «damit sie ihn kennenlernt.» los niños de rodillas en círculo alrededor del vaho, mirando abajo
shot(48.43, 'Z', null, L => { ziSet(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2]; put(c, ZP.x + Math.sin(a) * 5.4, 0, ZP.z + 3 + Math.cos(a) * 5.4, a + PI); actuar(c, 0, [[0, { crouch: .55, lean: .6, headX: .7, aLx: .8, aRx: .8, lLx: 1.1, lRx: 1.1, lLk: 1.6, lRk: 1.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'o' }); }
  freundRuecken(L, { aL: .4, aR: .4 }); cara(freund, L.T, {}); cm([ZP.x + 2, 13, ZP.z + 9, ZP.x, 0, ZP.z + 3, 48], [ZP.x + 1.6, 12, ZP.z + 8, ZP.x, 0, ZP.z + 3, 46], L.k); }, [[.2, 'kids_whisper', .8]]);
// 39 «Aber als er sie sah,» desde abajo: el amigo ve un círculo de caras encima y se encoge
shot(49.45, 'F', null, L => { zuSet(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2]; put(c, ZP.x + Math.sin(a) * 5.4, 0, ZP.z + 3 + Math.cos(a) * 5.4, a + PI); actuar(c, 0, [[0, { crouch: .55, lean: .6, headX: .7, aLx: .8, aRx: .8, lLx: 1.1, lRx: 1.1, lLk: 1.6, lRk: 1.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  freundRuecken(L, { aL: 1.6, aR: 1.6, pose: { aLe: 2, aRe: 2 } }); cm([ZP.x + 4, -9, ZP.z + 6, ZP.x, 1, ZP.z + 3, 52], [ZP.x + 3.4, -8, ZP.z + 5.4, ZP.x, 1, ZP.z + 3, 50], L.k); }, [[.1, 'heartbeat', .6]]);
// 40 «drückte er nur die Hände ans Eis und stöhnte.» manos con garras golpean el hielo desde abajo; los niños saltan hacia atrás gritando
shot(50.37, 'C', 'punch', L => { ziSet(); const k = easeOut(clamp(L.lt / .35)); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2], r = 5.4 + k * 2.6; put(c, ZP.x + Math.sin(a) * r, 0, ZP.z + 3 + Math.cos(a) * r, a + PI); actuar(c, 0, [[0, 'recoil']], { T: L.T }); cara(c, L.T + i, { expr: 'scream' }); }
  freundRuecken(L, { y: -1.4, aL: 3.0, aR: 3.0, pose: { aLz: .5, aRz: .5 } }); cara(freund, L.T, {}); SHAKE = .5; cm([ZP.x + 2.4, 11, ZP.z + 10, ZP.x, 0, ZP.z + 3, 50], [ZP.x + 2, 12, ZP.z + 11, ZP.x, 0, ZP.z + 3, 52], L.k); }, [[0, 'hand_slam_ice', 1], [.1, 'moan_deep', .9], [.25, 'kids_scream', .8]]);
// 41 «Seitdem nennen sie mich Geisterjunge.» en el pasillo del cole los niños lo señalan y se ríen; cartel pegado a su espalda
shot(52.09, 'W', null, L => { klSet(); put(mats, KLX, 0, 6, PI); actuar(mats, 0, [[0, 'slump']], { T: L.T }); cara(mats, L.T, { expr: 'sad' }); for (let i = 0; i < 5; i++) { const c = KIDS[i + 3]; put(c, KLX - 8 + i * 4, 0, 14 + (i % 2) * 2, PI); actuar(c, 0, [[0, i % 2 ? 'point' : 'point_l']], { T: L.T }); laughF(c, L.T + i); }
  cm([KLX + 3, 7, -6, KLX, 4, 8, 50], [KLX + 2.5, 7, -5, KLX, 4, 8, 48], L.k); badge('cyan', 'GEISTERJUNGE', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.1, 'kids_laugh', .9], [.6, 'kids_laugh', .6]]);
// 42 «Und genau deshalb kaufte» el alcalde de chistera en la plaza, furioso, señala a los Geister del hielo
shot(53.55, 'R', null, L => { stSet({ c: V(0, 0, 10) }); put(mayor, 0, 0, 10, .3); actuar(mayor, 0, [[0, { aRx: 1.2, aRz: -.4, aRe: .2, lean: .2, headX: .4 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'angry'); unterEis(L, -1, 15, 4, { sp: 5, cols: 2, expr: 'angry' });
  onBody(mayor, 15, .5, .16, 44, L.k, 13); }, [[.1, 'grumble', .7]]);
// 43 «der Bürgermeister die größte» firma un contrato enorme sobre un barril; detrás tapan con una lona algo gigantesco
shot(54.73, 'I', null, L => { stSet({ c: V(0, 0, -20) }); put(mayor, -6, 0, -14, .6); actuar(mayor, 0, [[0, { aRx: 1.1, aRe: 1.4, aRz: -.2, lean: .2, headX: .4 }]], { T: L.T }); cara(mayor, L.T, { expr: 'smug', mouth: 'smirk' }); KANONE.g.visible = true;
  cm([-18, 8, 6, -2, 10, -36, 50], [-16, 9, 4, -2, 14, -36, 52], L.k); }, [[.1, 'pen_sign', .9], [.5, 'crowd_murmur', .5]]);
// 44 «Schneekanone der Welt.» grúa por la torre amarilla de la Schneekanone hasta la boca del cañón
shot(55.97, 'Z', 'slow', L => { stSet({ c: V(0, 0, -40) }); KANONE.g.visible = true; iceCrowd(L, 0, -20, 10, 6, 14, 3, { mode: 'shock', face: V(0, 20, -40) }); cm([8, 4, -6, 0, 6, -40, 54], [10, 30, -2, 0, 38, -40, 54], L.k, easeInOut); }, [[.1, 'metal_creak', .8], [.6, 'crowd_ooh', .6]]);
// 45 «Zwölf Meter hoch.» contrapicado: la máquina tapa el cielo; 12 METER
shot(57.1, 'F', 'punch', L => { stSet({ c: V(0, 0, -40) }); KANONE.g.visible = true; put(mayor, 2, 0, -26, PI * .9); cara(mayor, L.T, { expr: 'smug' }); cm([4, 1.6, -14, 0, 30, -40, 60], [4.4, 1.4, -15, 0, 32, -40, 58], L.k); badge('gold', '12 METER', W / 2, H * .62, clamp((L.lt - .05) / .2)); }, [[0, 'impact', .7], [.2, 'metal_hum', .6]]);
// 46 «Genug Schnee für jede Straße der Stadt.» prueba: un chorro de nieve sale disparado sobre los tejados
shot(57.99, 'S', null, L => { stSet({ c: V(0, 0, -10) }); KANONE.g.visible = true; KANONE.spray(L.T, clamp(L.lt / .4), 1.4); iceCrowd(L, 10, 0, 10, 6, 18, 6, { mode: 'shock', face: V(0, 30, 0) }); cm([34, 12, 30, 0, 18, -20, 56], [30, 14, 26, 0, 20, -20, 56], L.k); }, [[.0, 'machine_start', 1], [.3, 'snow_blast', 1]]);
// 47 «Endlich Ruhe, sagte er.» el alcalde al micrófono, brazos abiertos; algunos aplauden
shot(59.71, 'C', null, L => { stSet({ c: V(0, 0, -16) }); KANONE.g.visible = true; put(mayor, 0, 0, -18, 0); actuar(mayor, 0, [[0, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, aLe: .2, aRe: .2, headX: -.15 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy');
  iceCrowd(L, 0, -6, 10, 6, 14, 7, { mode: 'clap', face: V(0, 0, -18) }); bubble(mayor, 'Endlich Ruhe!', clamp((L.lt - .1) / .25), 1.3); onBody(mayor, 16, 0, .12, 44, L.k, 14); }, [[.1, 'mic_feedback', .4], [.4, 'clap_small', .7]]);
// 48 «Sagt der Mann,» noche: su dormitorio a oscuras, solo brilla algo amarillo junto a la cama
shot(60.95, 'B', null, L => { mbSet(); lie(mayorPJ, MBX - 8, 4.4, -2.5, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.6, aRz: -.6 }); sleepF(mayorPJ, L.T); cm([MBX + 6, 10, 10, MBX - 9, 3, -5, 48], [MBX + 4, 9, 8, MBX - 9, 3, -5, 46], L.k); }, [[.1, 'snore', .8], [.6, 'clock_tick', .5]]);
// 49 «der mit einem Entchen-Nachtlicht schläft.» zoom al patito luminoso; el alcalde con gorro de dormir abraza un patito de peluche
shot(61.93, 'Z', 'punch', L => { mbSet(); lie(mayorPJ, MBX - 8, 4.4, -2.5, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.6, aRz: -.6 }); sleepF(mayorPJ, L.T); const h = hp(mayorPJ);
  cm([MBX - 11, 6.5, -2, MBX - 13, 4, -8, 44], [MBX - 11.6, 6, -3.4, MBX - 13.4, 4.2, -8.6, 40], L.k); badge3('q', 'Z', h.clone().add(V(1, 2 + (L.T % 1) * 2, 0)), 1, .6); }, [[0, 'squeak_toy', 1], [.3, 'snore', .6]]);
// 50 «Aber an dem Abend wollte mein Freund nicht spielen.» noche en su cuarto: Mats espera con el vaho listo; abajo el amigo, de lado, le da la espalda
shot(63.17, 'W', null, L => { ziSet({ night: true }); matsBauch(L); cara(mats, L.T, { expr: 'worried' }); lie(freund, ZP.x + 1.5, -2.4, ZP.z + 3.4, 0, L, { aLx: 1.4, aRx: 1.4, aLe: 2.2, aRe: 2.2, lLx: 1.2, lRx: 1.2, lLk: 1.6, lRk: 1.6 }, PI / 2); freund.blob.visible = false; FOGZ.set(.6, 0);
  cm([ZP.x + 8, 7, ZP.z + 10, ZP.x, -.5, ZP.z + 3.4, 46], [ZP.x + 7, 6.4, ZP.z + 9, ZP.x, -.5, ZP.z + 3.4, 44], L.k); }, [[.1, 'clock_tick', .6], [.7, 'sigh', .5]]);
// 51 «Stattdessen hauchte er von unten gegen das Eis» desde abajo: la cara de monstruo pegada al hielo, su aliento lo empaña
shot(65.2, 'Z', null, L => { ziSet({ night: true }); freundRuecken(L, { y: -1.3, aL: .5, aR: .5 }); FOGZ.set(.45 * easeOut(clamp(L.lt / 1)), 0); FOGZ.visible = false; const h = hp(freund); cm([h.x + .8, 4.6, h.z + 1.6, h.x, h.y, h.z, 42], [h.x + .7, 4, h.z + 1.4, h.x, h.y, h.z, 40], L.k); breath(freund, L); }, [[.1, 'breath_out', 1], [.6, 'ice_creak', .5]]);
// 52 «und schrieb ein einziges Wort.» una garra escribe en el vaho, letra a letra
shot(66.86, 'S', null, L => { ziSet({ night: true }); freundRuecken(L, { aL: .5, aR: 3.0, pose: { aRz: Math.sin(L.T * 10) * .2 } }); FOGZ.set(1, L.k * .8, 'licht', false); cm([ZP.x + .5, 8, ZP.z + 1.4, ZP.x, 0, ZP.z, 40], [ZP.x + .4, 7.2, ZP.z + 1.2, ZP.x, 0, ZP.z, 38], L.k); }, [[.1, 'scribble_slow', 1]]);
// 53 «Spiegelverkehrt,» desde abajo se ve al revés (THCIL)
shot(67.94, 'R', null, L => { ziSet({ night: true }); freundRuecken(L, { aL: .5, aR: 2.2 }); FOGZ.set(1, 1, 'licht', true); cm([ZP.x + .4, 7, ZP.z + 1, ZP.x, 0, ZP.z, 40], [ZP.x + .3, 6.4, ZP.z + .9, ZP.x, 0, ZP.z, 38], L.k); badge('tag', 'SPIEGELVERKEHRT', W / 2, H * .17, clamp((L.lt - .2) / .25), 1, .85); }, [[.1, 'whoosh_soft', .4]]);
// 54 «damit ich es lesen konnte.» Mats, linterna en mano, se acerca con los ojos muy abiertos
shot(68.98, 'C', null, L => { ziSet({ night: true }); matsBauch(L, { pose: { headX: -1.1 } }); cara(mats, L.T, { expr: 'gasp' }); FOGZ.set(1, 1, 'licht'); TL.intensity = 60; TL.position.copy(hp(mats)).add(V(0, 1, -2)); faceCamLying(mats, 3.2, -.2, L.k); }, [[.1, 'gasp', .7]]);
// 55 «Licht.» cenital: LICHT escrito en el vaho; golpe de zoom
shot(69.94, 'F', 'punch', L => { ziSet({ night: true }); FOGZ.set(1, 1, 'licht'); freundRuecken(L, { aL: .5, aR: .5 }); TL.intensity = 50; TL.position.set(ZP.x, 4, ZP.z + 2); cm([ZP.x, 6.4, ZP.z + .4, ZP.x, 0, ZP.z, 40], [ZP.x, 6.0, ZP.z + .3, ZP.x, 0, ZP.z, 38], L.k); badge('gold', 'LICHT', W / 2, H * .2, clamp((L.lt - .05) / .2)); }, [[0, 'hit_dark', .9]]);
// 56 «Denn sobald der Schnee kam,» de noche, la Schneekanone con sus focos; operarios cargando
shot(70.32, 'I', null, L => { stSet({ night: true, c: V(0, 0, -40) }); KANONE.g.visible = true; for (let i = 0; i < 3; i++) walk(ELT[6 + i], L, -8 + i * 7, -24, PI * (i % 2 ? .8 : 1.2), 1.6, i, 'neutral'); TL.intensity = 400; TL.position.set(0, 20, -26);
  cm([24, 6, 8, 0, 16, -40, 52], [22, 7, 5, 0, 18, -40, 50], L.k); }, [[.1, 'machine_hum', .8], [.6, 'metal_clank', .6]]);
// 57 «würde es da unten für immer dunkel werden.» la ciudad de abajo: la luz gris se apaga, los Geister miran arriba
shot(71.53, 'S', 'slow', L => { utSet({ fd: .004 }); for (let i = 0; i < 6; i++) geistStand(GEIST[i], -10 + i * 4, UY, 14 + (i % 2) * 4, PI + (i - 3) * .1, L, i, { up: .6, headX: -.6 }); DARK = .65 * easeIn(L.k);
  cm([0, UY + 6, 34, 0, UY + 8, 10, 50], [0, UY + 4, 30, 0, UY + 10, 10, 48], L.k); }, [[.1, 'moan_crowd', .8], [.8, 'wind_cold', .6]]);
// 58 «Also musste ich ihn rausholen.» Mats se pone el gorro, coge la linterna: decidido
shot(73.12, 'C', null, L => { ziSet({ night: true }); put(mats, ZIX + 6, 0, 0, -.4); actuar(mats, L.lt, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }], [.6, { aRx: 1.2, aRe: .4, aLx: .3 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 40; TL.position.copy(hp(mats)).add(V(0, 2, 3)); onBody(mats, 10, -.2, .06, 42, L.k, 8.5); }, [[.2, 'cloth', .7], [.9, 'flashlight_click', 1]]);
// 59 «Noch in dieser Nacht.» corre por la plaza helada de noche; bajo el hielo brillan los ojos de los Geister
shot(74.57, 'W', null, L => { stSet({ night: true, fill: 0, c: V(10, 0, 0) }); put(mats, 14 - L.lt * 10, Math.abs(Math.sin(L.T * 13)) * .35, 4 - L.lt * 4, -PI / 2 - .3); actuar(mats, 0, [[0, runP(L.T, 0)]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: 'o' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  unterEis(L, 8, 2, 10, { sp: 6, cols: 4 }); ULAMP.intensity = 400; ULAMP.position.set(8, -10, 2); cm([18, 5, 16, 6, 2, 2, 46], [10, 5, 14, 2, 2, 0, 46], L.k); }, [[.0, 'run_snow', 1], [.4, 'moan', .4]]);
// ===== C: el Bootshaus, el salto, la ciudad de abajo, Günther y el cuarto de abajo (75,5 – 124,2 s) =====
const HOLE = V(BHX, 0, -2);
const lidOpen = a => { BH.B.LID.rotation.x = -a; };
function darkUnder(o = {}) { utSet({ fd: o.fd ?? .012, fog: [.06, .09, .14], h: .45, sun: .2, fill: o.fill ?? 10, exp: .9 }); }
// grupo de Geister de pie alrededor de un punto (de abajo), mirándolo
function geistRing(L, c, n, r0, r1, o = {}) { const r = RNG(o.seed ?? 4); GEIST.filter(g => !g.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n).forEach((g, i) => { const a = (i + r() * .6) / n * PI * 2 + (o.a0 ?? 0), d = r0 + r() * (r1 - r0); const x = c.x + Math.sin(a) * d, z = c.z + Math.cos(a) * d;
  geistStand(g, x, c.y, z, Math.atan2(c.x - x, c.z - z) + (r() - .5) * .3, L, i, { up: o.up ?? .3, headX: o.headX ?? 0, expr: o.expr }); if (o.walk) { const k = o.walk * L.lt; g.root.position.x += Math.sin(g.root.rotation.y) * k; g.root.position.z += Math.cos(g.root.rotation.y) * k; } }); }
// 60 «Im Bootshaus hinter dem Rathaus» de noche, detrás del Rathaus: el cobertizo cubierto de nieve; Mats se acerca a escondidas con la linterna
shot(75.45, 'R', null, L => { stSet({ night: true, c: V(34, 0, -110) }); put(mats, 40 - L.lt * 1.6, 0, -100 - L.lt * 2, PI + .4); actuar(mats, 0, [[0, 'sneak']], { T: L.T }); cara(mats, L.T, { expr: 'worried' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 90; TL.position.copy(hp(mats)).add(V(0, 1, -3)); cm([56, 8, -84, 34, 6, -118, 48], [54, 7, -88, 34, 6, -118, 46], L.k); }, [[.1, 'footsteps_snow', .7], [.6, 'owl', .4]]);
// 61 «gibt es ein Loch im Eis,» dentro: el haz de la linterna barre el suelo y encuentra el agujero redondo
shot(76.97, 'W', null, L => { bhSet({ night: true, fill: 4 }); put(mats, BHX + 4, 0, 8, PI + .3); actuar(mats, 0, [[0, { aRx: 1.3, aRe: .2, lean: .2, headX: .3 }]], { T: L.T }); cara(mats, L.T, { expr: 'gasp' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 260; TL.position.set(lerp(BHX + 6, BHX, L.k), 4, lerp(2, -1, L.k)); cm([BHX - 4, 9, 12, BHX, 0, -2, 48], [BHX - 3, 8, 10, BHX, 0, -2, 46], L.k); }, [[.1, 'wood_creak', .7]]);
// 62 «mit einem Deckel aus Eisen.» primer plano de la tapa: remaches, óxido, ANNO 1899
shot(77.87, 'C', null, L => { bhSet({ night: true, fill: 4 }); TL.intensity = 180; TL.position.set(BHX + 2, 4, 2); cm([BHX + 4, 7, 5, BHX, 0, -2, 42], [BHX + 3.4, 6.2, 4, BHX, 0, -2, 40], L.k); }, [[.1, 'metal_tap', .8]]);
// 63 «Er geht nur von oben auf.» Mats tira de la argolla; la tapa se levanta chirriando
shot(78.63, 'S', null, L => { bhSet({ night: true, fill: 6 }); const a = easeInOut(clamp((L.lt - .2) / 1)) * 1.9; lidOpen(a); put(mats, BHX, 0, 4.6, PI); actuar(mats, 0, [[0, { crouch: .45, lean: .5, aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, headX: .2, lLx: .9, lRx: .5, lLk: 1.2, lRk: 1 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: 'grimace' }); sweat(mats, L.T, 1);
  TL.intensity = 140; TL.position.set(BHX + 3, 5, 6); cm([BHX + 9, 6, 7, BHX, 2, 0, 46], [BHX + 8, 6.4, 6, BHX, 2, 0, 44], L.k); }, [[.2, 'metal_creak_long', 1]]);
// 64 «Und seit hundertsiebenundzwanzig Jahren» la tapa abierta suelta polvo y escarcha; 127 JAHRE
shot(80.05, 'F', null, L => { bhSet({ night: true, fill: 6 }); lidOpen(1.9); dust(V(BHX, .5, -3), L.t0, L.T, 14, 1.2); TL.intensity = 140; TL.position.set(BHX + 3, 5, 4); cm([BHX + 8, 5, 4, BHX, 1, -2, 48], [BHX + 7.4, 5.4, 3.4, BHX, 1, -2, 46], L.k); badge('gold', '127 JAHRE', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'dust_puff', .8]]);
// 65 «hatte ihn niemand geöffnet.» cenital: el agujero negro; zoom lento hacia lo oscuro
shot(81.57, 'Z', 'slow', L => { bhSet({ night: true, fill: 4 }); lidOpen(1.9); TL.intensity = 100; TL.position.set(BHX + 2, 5, 2); cm([BHX + .5, 10, -1.4, BHX, 0, -2, 46], [BHX + .2, 4, -1.8, BHX, 0, -2, 40], L.k, easeIn); }, [[.2, 'wind_hole', .8]]);
// 66 «Ich holte tief Luft» Mats al borde del agujero, el pecho se hincha, vaho
shot(82.8, 'C', null, L => { bhSet({ night: true, fill: 10 }); lidOpen(1.9); put(mats, BHX, 0, 1.6, PI); const b = Math.sin(clamp(L.lt / .7) * PI); actuar(mats, 0, [[0, { aLx: .2 + b * .3, aRx: .2 + b * .3, aLz: .3 + b * .3, aRz: .3 + b * .3, headX: -.2 * b, sx: b * .06 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: b > .5 ? 'o' : 'flat' }); breath(mats, L);
  onFace(mats, 5, 1, 1, 40, L.k, 4.4); }, [[.05, 'breath_in', 1]]);
// 67 «und sprang.» salta y desaparece en el agujero; salpican esquirlas
shot(83.56, 'Z', 'punch', L => { bhSet({ night: true, fill: 10 }); lidOpen(1.9); const k = clamp(L.lt / .55); put(mats, BHX, lerp(1.4, -9, k * k) + Math.sin(k * PI) * 2, lerp(1.6, -2, k), PI); actuar(mats, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLk: .6, lRk: .6 }]], { T: L.T }); cara(mats, L.T, { expr: 'scared', mouth: 'o' });
  shards(V(BHX, .1, -2), L, .35, 14, .7); cm([BHX + 5, 7, 6, BHX, 0, -2, 50], [BHX + 4.6, 7.6, 5.6, BHX, -1, -2, 52], L.k); }, [[.05, 'jump', .8], [.4, 'ice_splash', 1]]);
// 68 «Es war kalt,» abajo, oscuro: Mats temblando, abrazándose, escarcha en el borde del encuadre
shot(84.19, 'F', null, L => { darkUnder({ fill: 18 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, { ...GEST.hug_self, ...shiver(L.T, 2) }]], { T: L.T }); cara(mats, L.T, { expr: 'scared', mouth: 'grimace' }); breath(mats, L); FROST = .8;
  inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2); onBody(mats, 9, 0, .1, 42, L.k, 8); }, [[.05, 'teeth_chatter', .9], [.3, 'wind_cold', .8]]);
// 69 «und ich konnte fast nichts sehen.» el haz de la linterna corta la niebla negra-azul; sombras al fondo
shot(84.93, 'W', null, L => { darkUnder({ fd: .02, fill: 4 }); put(mats, 0, UY, 30, PI + Math.sin(L.T * 2) * .4); actuar(mats, 0, [[0, { aRx: 1.4, aRe: .2, lean: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'scared' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 300 * (Math.sin(L.T * 31) > -.7 ? 1 : .2); TL.position.set(Math.sin(L.T * 2) * 3, UY + 4, 24); geistRing(L, V(0, UY, 30), 5, 14, 20, { up: .2 }); FROST = .5; cm([2, UY + 5, 38, 0, UY + 4, 20, 50], [1, UY + 5, 36, 0, UY + 4, 20, 48], L.k); }, [[.1, 'flashlight_flicker', .8], [.6, 'moan', .5]]);
// 70 «Doch plötzlich kamen sie von allen Seiten,» los Geister salen de la niebla por todos lados y caminan hacia él
shot(86.18, 'S', null, L => { darkUnder({ fd: .009, fill: 14 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, 'recoil']], { T: L.T }); cara(mats, L.T, { expr: 'terror' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2); TL.intensity = 200; TL.position.set(0, UY + 6, 30);
  geistRing(L, V(0, UY, 30), 14, 9, 16, { up: .9, walk: 1.4, headX: .1 }); cm([0, UY + 22, 46, 0, UY + 2, 30, 52], [0, UY + 20, 44, 0, UY + 2, 30, 50], L.k); }, [[.05, 'moan_crowd', 1], [.4, 'footsteps_drag', .8]]);
// 71 «mit ausgestreckten Händen.» POV de Mats: garras que se acercan a cámara (zoom lento, golpe)
shot(88.02, 'Z', 'slow', L => { darkUnder({ fd: .009, fill: 20 }); for (let i = 0; i < 3; i++) geistStand(GEIST[i], -3.2 + i * 3.2, UY, 23 + Math.abs(i - 1) * 1.6 + L.lt * 1.6, 0, L, i, { up: .55, headX: .15 }); TL.intensity = 160; TL.position.set(0, UY + 6, 33);
  cm([0, UY + 6.2, 34, 0, UY + 5.6, 20, 50], [0, UY + 6, 31, 0, UY + 5.6, 20, 46], L.k, easeIn); }, [[.1, 'moan_deep', .9]]);
// 72 «Ich machte die Augen zu.» primer plano: Mats cierra los ojos con fuerza; se oscurece
shot(89.42, 'B', null, L => { darkUnder({ fill: 20 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, 'cower']], { T: L.T }); cara(mats, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true }); DARK = .5 * L.k; const h = hp(mats); cm([h.x, h.y + .4, h.z - 5.6, h.x, h.y + .3, h.z, 40], [h.x, h.y + .4, h.z - 4.6, h.x, h.y + .3, h.z, 38], L.k); }, [[.05, 'heartbeat', 1]]);
// 73 «Dann legte mir jemand eine Decke um.» una mano huesuda le pone una manta de cuadros sobre los hombros
shot(90.39, 'I', null, L => { darkUnder({ fd: .006, fill: 26 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, { aLx: .9, aRx: .9, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6, headX: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'confused' });
  const d = clamp(L.lt / .5); attach(DECKE, mats.spine, [0, lerp(3.2, .8, d), 0], [0, 0, 0], 1); geistStand(guenther, 1.6, UY, 27.4, -.6, L, 0, { up: .1, headX: .2 });
  actuar(guenther, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.4, aLe: .5, aRe: .5, lean: .2 }]], { T: L.T }); onBody(mats, 11, .5, .12, 42, L.k, 10); }, [[.2, 'cloth_wrap', 1]]);
// 74 «Unter dem Eis war kein Wasser.» plano general: calle seca bajo el techo de hielo; la luz gris baja de arriba
shot(91.76, 'R', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 30, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'gasp' }); geistRing(L, V(0, UY, 40), 6, 8, 14, { up: 0, headX: 0, seed: 7 });
  cm([10, UY + 4, 46, 0, UY + 12, 0, 54], [8, UY + 6, 44, 0, UY + 16, 0, 54], L.k); badge('cyan', 'KEIN WASSER', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.1, 'whoosh_soft', .5], [.4, 'drip', .6]]);
// 75 «Da war eine Stadt.» grúa: la ciudad de abajo entera, con su Rathaus, faroles fríos y gente gris
shot(92.98, 'Z', 'punch', L => { utSet({ fd: .003 }); geistRing(L, V(0, UY, 10), 16, 6, 40, { up: 0, headX: 0, walk: 1, seed: 9 }); cm([26, UY + 12, 44, 0, UY + 6, 0, 54], [30, UY + 24, 46, 0, UY + 4, -10, 56], L.k); }, [[0, 'impact_soft', .6], [.2, 'town_ambience', .6]]);
// 76 «Sie hatten Häuser.» fachadas con ventanas: Geister asomados, uno sacude una alfombra
shot(93.85, 'W', null, L => { utSet({ fd: .003, c: V(-60, UY, 0) }); for (let i = 0; i < 3; i++) geistStand(GEIST[10 + i], -60 + 4, UY, -10 + i * 9, PI / 2, L, i, { up: 0, headX: 0 }); cm([-34, UY + 9, 10, -64, UY + 10, -2, 50], [-36, UY + 9, 6, -64, UY + 10, -2, 48], L.k); }, [[.1, 'door_creak', .5]]);
// 77 «Sie hatten eine Schule.» el cartel SCHULE; niños-Geist con mochilas caminando en fila
shot(94.47, 'S', null, L => { utSet({ fd: .003, c: V(-50, UY, -20) }); [0, 3, 6, 9].forEach((g, i) => { const c = GEIST[g]; geistStand(c, -46 + L.lt * 2, UY, -14 - i * 3.6, PI + .2, L, i, { up: 0, headX: 0 }); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); c.root.position.x -= L.lt * 0; });
  cm([-30, UY + 7, -6, -58, UY + 9, -20, 50], [-31, UY + 7, -8, -58, UY + 9, -20, 48], L.k); }, [[.1, 'school_bell_dull', .6]]);
// 78 «Sie hatten sogar einen Metzger.» la Metzgerei de abajo, gris; el Metzger sale con el delantal
shot(95.49, 'C', null, L => { utSet({ fd: .003, c: V(50, UY, 8) }); geistStand(duerr, 50, UY, 8, -PI / 2, L, 0, { up: 0, headX: 0 }); actuar(duerr, 0, [[0, walkP(L.T * .6, 0)]], { T: L.T }); cm([28, UY + 6, 18, 56, UY + 7, 6, 48], [30, UY + 6, 16, 56, UY + 7, 6, 46], L.k); }, [[.1, 'door_bell_dull', .6]]);
// 79 «Er war spindeldürr.» se gira de perfil: flaquísimo; al lado, foto del gordo Wamsler (comparación)
shot(96.53, 'F', null, L => { utSet({ fd: .003, c: V(50, UY, 8) }); geistStand(duerr, 50, UY, 8, PI, L, 0, { up: 0, headX: 0 }); actuar(duerr, 0, [[0, { aLx: .2, aRx: .2, aLz: .1, aRz: .1, headY: .6 }]], { T: L.T });
  onBody(duerr, 16, PI / 2 + .3, .1, 42, L.k, 14, null, 3.8); badge('cyan', 'SPINDELDÜRR', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'boing_thin', .7]]);
// 80 «Es waren keine Geister.» golpe: Mats entre ellos; los monstruos se quitan la capucha… y siguen siendo ellos, pero sonríen tímidos
shot(97.38, 'Z', 'punch', L => { utSet({ fd: .004 }); put(mats, 0, UY, 20, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'gasp' }); geistRing(L, V(0, UY, 20), 8, 6, 10, { up: 0, headX: 0, seed: 12 });
  cm([0, UY + 10, 36, 0, UY + 5, 18, 50], [0, UY + 9, 34, 0, UY + 5, 18, 48], L.k); badge('red', 'KEINE GEISTER', W / 2, H * .2, clamp((L.lt - .05) / .2)); }, [[0, 'hit_dark', .8]]);
// 81 «Sie waren nur blass und blau,» primeros planos encadenados: caras pálidas, venas azules
shot(98.44, 'S', null, L => { utSet({ fd: .003 }); const g = GEIST[(Math.floor(L.lt * 2.2) % 3) * 4 + 1]; geistStand(g, 0, UY, 10, 0, L, 1, { up: 0, headX: -.1 }); const h = hp(g); cm([h.x + .6, h.y + .9, h.z + 6.6, h.x, h.y + .7, h.z, 40], [h.x + .4, h.y + .9, h.z + 5.8, h.x, h.y + .7, h.z, 38], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 82 «weil sie nie Sonne bekommen hatten.» miran todos hacia arriba, al techo de hielo gris y lechoso
shot(99.5, 'R', null, L => { utSet({ fd: .003 }); geistRing(L, V(0, UY, 10), 10, 3, 12, { up: .2, headX: -.8, seed: 3 }); cm([0, UY + 3, 30, 0, UY + 24, 0, 56], [0, UY + 2.5, 28, 0, UY + 30, 0, 58], L.k); }, [[.1, 'wind_low', .6]]);
// 83 «Von oben klingt es wie Stöhnen.» arriba: una niña se tapa los oídos sobre el hielo
shot(100.89, 'W', null, L => { stSet({ c: V(10, 0, 20) }); const c = KIDS[14]; put(c, 10, 0, 20, PI * .9); actuar(c, 0, [[0, { aLx: 2.3, aRx: 2.3, aLz: -.7, aRz: -.7, aLe: 2.2, aRe: 2.2, lean: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'scared', mouth: 'grimace' }); unterEis(L, 10, 24, 6, { sp: 5, cols: 3 });
  onBody(c, 10, .2, .2, 44, L.k, 9); }, [[.05, 'moan_crowd', .9]]);
// 84 «Aber hier unten verstand ich die Wörter.» abajo: una Geist mujer le susurra al oído
shot(102.12, 'C', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 20, PI - .4); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, 'listen']], { T: L.T }); cara(mats, L.T, { expr: 'confused' });
  geistStand(GEIST[4], -2.4, UY, 19, PI / 2 - .3, L, 0, { up: 0, headX: .2 }); actuar(GEIST[4], 0, [[0, { lean: .35, headX: .3, aRx: 1.4, aRz: -.4, aRe: 1.6 }]], { T: L.T }); onFace(mats, 6, 1, 2.4, 42, L.k, 5.4); }, [[.1, 'whisper', 1]]);
// 85 «Sie sagten:» la multitud de Geister frente a él
shot(103.78, 'I', null, L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 16), 12, 5, 12, { up: 0, headX: 0, a0: PI * .7, seed: 15 }); put(mats, 0, UY, 22, PI); cara(mats, L.T, { expr: 'neutral' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1);
  cm([0, UY + 8, 34, 0, UY + 5, 14, 52], [0, UY + 7.6, 32, 0, UY + 5, 14, 50], L.k); }, [[.1, 'crowd_murmur_low', .7]]);
// 86 «Bitte.» todos juntan las manos; BITTE
shot(104.46, 'F', 'punch', L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 16), 12, 5, 12, { up: 0, headX: 0, a0: PI * .7, seed: 15 }); GEIST.forEach(g => { if (g.root.visible) actuar(g, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.35, aRz: -.35, aLe: .7, aRe: .7, headX: .15 }]], { T: L.T }); });
  cm([0, UY + 7, 30, 0, UY + 5.4, 14, 46], [0, UY + 6.6, 29, 0, UY + 5.4, 14, 44], L.k); badge('cyan', 'BITTE', W / 2, H * .2, clamp((L.lt - .02) / .15)); }, [[0, 'whisper_crowd', 1]]);
// 87 «Dann fragte mich ein alter Mann,» Günther se acerca encorvado, con su chaqueta de botones
shot(104.91, 'W', null, L => { utSet({ fd: .004, c: V(0, UY, 20) }); geistStand(guenther, 3 - L.lt * 1.2, UY, 16 + L.lt * 1.4, -.5, L, 0, { up: 0, headX: .2 }); actuar(guenther, 0, [[0, { ...walkP(L.T * .6, 0), lean: .3 }]], { T: L.T }); onBody(guenther, 13, .3, .1, 42, L.k, 11); }, [[.1, 'footsteps_drag', .7]]);
// 88 «ob Hilde immer noch jeden Morgen klopft.» Günther hace el gesto de golpear tres veces hacia arriba; bocadillo «Hilde?»
shot(106.05, 'C', null, L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, 0, L, 0, { up: 0, headX: -.2 }); const kt = [.2, .45, .7]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); }
  actuar(guenther, 0, [[0, { aRx: lerp(2.9, 2.4, d), aRz: .2, aRe: lerp(.4, 1.1, d), headX: -.4 }]], { T: L.T }); bubble(guenther, 'Hilde?', clamp((L.lt - .1) / .25), 1.6); onBody(guenther, 11, -.2, .1, 42, L.k, 10); }, [[.2, 'knock_air', .5], [.45, 'knock_air', .5], [.7, 'knock_air', .5]]);
// 89 «Er hieß wirklich Günther.» Mats boquiabierto; en la chaqueta, una plaquita: GÜNTHER
shot(107.52, 'Z', 'punch', L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, .2, L, 0, { up: 0, headX: 0 }); put(mats, 5.5, UY, 19, -PI / 2 - .4); cara(mats, L.T, { expr: 'gasp' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1);
  badge3('tag', 'GÜNTHER', hp(guenther).add(V(0, -2.4, 1)), clamp((L.lt - .05) / .2), 1); onBody(guenther, 9, .2, .05, 40, L.k, 8, null, 3.6); }, [[0, 'ding_reveal', .8]]);
// 90 «Mein Freund zeigte mir sein Zimmer.» el amigo abre la puerta de su cuarto (el de abajo) y le hace pasar
shot(108.6, 'S', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 6, -PI / 2 - .4, L, 0, { up: 0, headX: 0 }); actuar(freund, 0, [[0, { aLx: 1.2, aLz: .5, aLe: .3, aRx: .2 }]], { T: L.T }); put(mats, ZIX + 10, -18, 9, -PI / 2 - .6); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'neutral' });
  cm([ZIX - 6, -11, 12, ZIX + 6, -14, 2, 50], [ZIX - 5, -11, 11, ZIX + 6, -14, 2, 48], L.k); }, [[.1, 'door_creak', .7]]);
// 91 «Es lag genau unter meinem.» contrapicado: a través del techo de hielo se ve la cama de Mats de arriba
shot(109.94, 'R', null, L => { zuSet({ deep: false }); put(mats, ZIX + 2, -18, 4, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, { headX: -.8 }]], { T: L.T }); cara(mats, L.T, { expr: 'gasp' });
  cm([ZIX + 5, -16, 10, ZIX - 6, 0, -4, 56], [ZIX + 4, -16.4, 9, ZIX - 6, 0, -4, 58], L.k); }, [[.1, 'whoosh_up', .5]]);
// 92 «Da war ein Bett.» la cama de abajo, igual que la suya pero gris
shot(111.24, 'W', null, L => { zuSet({ deep: false }); cm([ZIX - 2, -11, 8, ZIX - 8, -14, -4, 46], [ZIX - 3, -11.4, 7, ZIX - 8, -14, -4, 44], L.k); }, [[.1, 'room_tone', .5]]);
// 93 «Da war ein Stuhl.» la silla
shot(112.03, 'S', null, L => { zuSet({ deep: false }); cm([ZIX + 3, -12, 2, ZIX + 9, -14.5, -6, 44], [ZIX + 4, -12.2, 1.4, ZIX + 9, -14.5, -6, 42], L.k); }, [[.05, 'chair_creak', .5]]);
// 94 «Und auf dem Boden lag Schnee.» el suelo entero cubierto de nieve
shot(112.63, 'C', null, L => { zuSet({ deep: false }); put(freund, 0, 0, 0); freund.root.visible = false; cm([ZIX + 10, -12, 9, ZIX + 4, -17.6, 2, 48], [ZIX + 9, -12.6, 8, ZIX + 4, -17.6, 2, 46], L.k); }, [[.1, 'snow_crunch', .6]]);
// 95 «Ich wischte ihn weg.» Mats de rodillas barre la nieve con el brazo
shot(113.75, 'F', null, L => { zuSet(); const k = clamp(L.lt / .8); ZUSCHNEE.scale.x = 1 - .34 * k; ZUSCHNEE.position.x = -14.5 * .34 * k; put(mats, ZIX + 8, -18, 6, -PI / 2); actuar(mats, 0, [[0, { crouch: .55, lean: .55, lLx: 1, lRx: 1, lLk: 1.5, lRk: 1.5, aRx: 1.2 + Math.sin(L.T * 12) * .5, aRz: .4 + Math.sin(L.T * 12) * .4, aLx: .6, headX: .5 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined' });
  cm([ZIX + 2, -12, 11, ZIX + 9, -17, 4, 46], [ZIX + 3, -12.4, 10, ZIX + 9, -17, 4, 44], L.k); }, [[.1, 'snow_brush', 1], [.5, 'snow_brush', .8]]);
// 96 «Darunter war Eis.» el hielo limpio aparece bajo la nieve
shot(114.69, 'I', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; cm([ZIX + 10, -13, 6, ZIX + 10, -18, 3, 44], [ZIX + 10, -13.6, 5.4, ZIX + 10, -18, 3, 42], L.k); }, [[.1, 'ice_creak', .7]]);
// 97 «Und unter dem Eis schwebte noch jemand.» cenital, zoom lento: bajo ese hielo, más abajo, otro Geist mucho más pálido, boca arriba
shot(115.57, 'Z', 'slow', L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -21.4, 3, PI, L, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3 }); PALE[0].blob.visible = false; cara(PALE[0], L.T, {});
  cm([ZIX + 10.6, -7, 5, ZIX + 10, -22, 3, 50], [ZIX + 10.3, -11, 4, ZIX + 10, -22, 3, 42], L.k, easeIn); }, [[.1, 'moan_far', .9]]);
// 98 «Viel blasser als er.» primer plano de la cara blanca, casi transparente, ojos blancos
shot(117.46, 'C', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -21.4, 3, PI, L, { aLx: 2.9, aRx: 2.9 }); PALE[0].blob.visible = false; const h = hp(PALE[0]); cm([h.x + .3, h.y + 6, h.z + 1.4, h.x, h.y, h.z, 40], [h.x + .2, h.y + 5.2, h.z + 1.1, h.x, h.y, h.z, 38], L.k); }, [[.1, 'moan_far', .6]]);
// 99 «Mit ausgestreckten Händen.» las manos pálidas apretadas contra el hielo desde abajo
shot(118.62, 'S', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -20.4 - Math.max(0, Math.sin(L.T * 3)) * .2, 3, PI, L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45 }); PALE[0].blob.visible = false; cm([ZIX + 11, -13, 2, ZIX + 10, -18.6, 4, 42], [ZIX + 10.8, -13.6, 2.4, ZIX + 10, -18.6, 4, 40], L.k); }, [[.1, 'hand_ice', .9]]);
// 100 «Mein Freund schob den Schnee zurück.» el amigo empuja la nieve con las dos manos y lo tapa
shot(119.67, 'W', null, L => { zuSet(); const k = clamp(L.lt / 1.1); ZUSCHNEE.scale.x = .66 + .34 * k; ZUSCHNEE.position.x = -4.9 * (1 - k); geistStand(freund, ZIX + 4 + k * 4, -18, 3, PI / 2, L, 0, { up: 0, headX: .4 }); actuar(freund, 0, [[0, { ...GEST.push, crouch: .4 }]], { T: L.T });
  put(mats, ZIX + 12, -18, 9, -PI * .8); cara(mats, L.T, { expr: 'shock' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cm([ZIX - 2, -11, 12, ZIX + 8, -15, 3, 48], [ZIX - 1, -11.4, 11, ZIX + 8, -15, 3, 46], L.k); }, [[.1, 'snow_push', 1]]);
// 101 «Er konnte mich nicht ansehen.» el amigo de espaldas, la cabeza gacha
shot(121.26, 'F', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .15, L, 0, { up: 0, headX: .55 }); actuar(freund, 0, [[0, 'slump']], { T: L.T }); onBody(freund, 11, PI + .5, .14, 42, L.k, 9.5); }, [[.1, 'sad_note', .5]]);
// 102 «Er sagte nur:» primer plano lateral del amigo, mirando al suelo
shot(122.39, 'C', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .15, L, 0, { up: 0, headX: .45 }); actuar(freund, 0, [[0, { headX: .45, lean: .1 }]], { T: L.T }); const h = hp(freund); cm([h.x + 3.6, h.y + .2, h.z + 3.2, h.x, h.y + .3, h.z, 40], [h.x + 3.2, h.y + .2, h.z + 2.8, h.x, h.y + .3, h.z, 38], L.k); }, [[.1, 'breath_out', .4]]);
// 103 «Man gewöhnt sich daran.» zoom lento hacia su cara; braam
shot(123.07, 'Z', 'slow', L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .3, L, 0, { up: 0, headX: .3 }); const h = hp(freund); cm([h.x + 2.4, h.y + .4, h.z + 5, h.x, h.y + .4, h.z, 44], [h.x + 1.4, h.y + .4, h.z + 3.2, h.x, h.y + .4, h.z, 38], L.k, easeIn); }, [[.1, 'wind_low', .6]]);
// ===== D: la ciudad lo tapa todo, Oma Hilde, el cielo que no se mueve (124,2 – 160,1 s) =====
function himSet(o = {}) { stSet({ under: false, ...o }); HIM.g.visible = true; NUBEN.group.visible = false; setSky([.55, .58, .62], [.6, .62, .66], [.66, .68, .7]); }
// 104 «Trotzdem wollte keiner mit nach oben.» Mats señala hacia arriba; los Geister niegan con la cabeza
shot(124.17, 'W', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 22, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, { aRx: 2.8, aRz: .2, aRe: .2, headX: -.2 }]], { T: L.T }); cara(mats, L.T, { expr: 'happy', mouth: 'talk' });
  geistRing(L, V(0, UY, 22), 8, 6, 10, { up: 0, headX: .1, a0: PI * .7, seed: 21 }); GEIST.forEach((g, i) => { if (g.root.visible) g.head.rotation.y = Math.sin(L.T * 9 + i) * .5; }); cm([4, UY + 9, 36, 0, UY + 5, 18, 50], [3, UY + 8.6, 34, 0, UY + 5, 18, 48], L.k); }, [[.1, 'crowd_murmur_low', .6]]);
// 105 «Sie wollten nur eine Sache:» Günther levanta un dedo largo con garra
shot(125.64, 'C', null, L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, 0, L, 0, { up: 0, headX: 0 }); actuar(guenther, 0, [[0, { aRx: 2.2, aRz: -.1, aRe: 1.4, headX: .1 }]], { T: L.T }); onBody(guenther, 9, .3, .05, 40, L.k, 8, null, 3.8); }, [[.1, 'whoosh_soft', .4]]);
// 106 «dass wir ein kleines Stück Eis frei lassen.» todos miran arriba a un trozo de techo por el que entra luz; EIN STÜCK EIS
shot(126.8, 'S', null, L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 6), 12, 4, 12, { up: .5, headX: -.9, seed: 5 }); ULAMP.intensity = 220; ULAMP.position.set(0, -8, 6); cm([10, UY + 3, 30, 0, -6, 4, 56], [9, UY + 2.6, 28, 0, -4, 4, 56], L.k); badge('cyan', 'EIN STÜCK EIS', W / 2, H * .62, clamp((L.lt - .2) / .25)); }, [[.1, 'chime_soft', .6]]);
// 107 «Für das Licht.» un rayo de luz toca la cara de un niño-Geist, que cierra los ojos
shot(128.27, 'F', null, L => { utSet({ fd: .004, fill: 6 }); const g = GEIST[3]; geistStand(g, 0, UY, 10, 0, L, 0, { up: .1, headX: -.5 }); TL.intensity = 150; TL.position.copy(hp(g)).add(V(0, 7, 2)); const h = hp(g); cm([h.x + .8, h.y + .3, h.z + 5.2, h.x, h.y + .7, h.z, 40], [h.x + .6, h.y + .3, h.z + 4.6, h.x, h.y + .7, h.z, 38], L.k); }, [[.05, 'shimmer', .8]]);
// 108 «Also erzählte ich der ganzen Stadt, was ich gesehen hatte.» Mats subido a un banco en la plaza habla a la gente
shot(128.9, 'Z', null, L => { stSet({ c: V(0, 0, 10) }); put(mats, 0, 2.4, 8, 0); actuar(mats, 0, [[0, { aLx: 1.2, aRx: 1.6, aLz: .4, aRz: .3, aLe: .4, aRe: .2 }]], { T: L.T }); talk(mats, L.T, L.t0, L.t1, "determined"); show(HAUF[0], 0, 0, 8, 0, 1);
  iceCrowd(L, 0, 8, 16, 7, 18, 31, { mode: 'idle', face: V(0, 4, 8), gap: 1.4 }); cm([0, 8, -10, 0, 5, 14, 54], [0, 8.6, -8, 0, 5, 14, 52], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 109 «Sie hörten jedes Wort.» las caras atentas de la gente, asintiendo
shot(131.16, 'W', null, L => { stSet({ c: V(0, 0, 20) }); iceCrowd(L, 0, 26, 9, 2, 8, 33, { mode: 'idle', face: V(0, 4, 8) }); POST.push(() => [...KIDS, ...ELT].forEach((c, i) => { if (c.root.visible) c.head.rotation.x = Math.sin(L.T * 4 + i) * .15; })); cm([4, 6, 12, 0, 4, 26, 50], [3, 6, 13, 0, 4, 26, 48], L.k); }, [[.1, 'hmm_crowd', .6]]);
// 110 «Und am nächsten Morgen» amanecer rosado sobre la plaza; la Schneekanone espera
shot(132.18, 'B', null, L => { stSet({ dusk: true, c: V(0, 0, -30) }); KANONE.g.visible = true; cm([30, 20, 40, 0, 20, -40, 54], [28, 22, 38, 0, 22, -40, 54], L.k); }, [[.1, 'rooster_far', .5], [.3, 'wind_cold', .5]]);
// 111 «schalteten sie die Schneekanone an.» el alcalde aprieta un botón rojo enorme; el ventilador empieza a girar
shot(132.78, 'C', 'punch', L => { stSet({ dusk: true, c: V(0, 0, -30) }); KANONE.g.visible = true; KANONE.FAN.rotation.z = L.T * 20 * clamp(L.lt / 1); put(mayor, 6, 0, -32, -PI / 2 + .3); actuar(mayor, L.lt, [[0, { aRx: 1.6, aRe: .8 }], [.25, { aRx: 1.2, aRe: .1, lean: .25 }]], { T: L.T }); cara(mayor, L.T, { expr: 'grin', mouth: 'grin' });
  onBody(mayor, 12, .5, .1, 44, L.k, 10); badge('red', 'AN', W * .7, H * .3, clamp((L.lt - .25) / .2)); }, [[.25, 'button_big', 1], [.4, 'machine_start', 1]]);
// 112 «Straße für Straße.» vista aérea: el chorro de nieve tapa la plaza franja a franja
shot(134.38, 'R', null, L => { stSet({ dusk: true }); KANONE.g.visible = true; KANONE.spray(L.T, 1, 1.6); snowUpTo(1 + L.k * 3, L); unterEis(L, 0, -10, 18, { sp: 7, cols: 6 }); cm([40, 70, 70, 0, 0, 0, 52], [34, 66, 64, 0, 0, -4, 52], L.k); }, [[.0, 'snow_blast', 1], [.6, 'snow_blast', .8]]);
// 113 «Jedes Mal, wenn wieder ein Stück Eis verschwand,» cenital pegado: la nieve cubre las caras de debajo una a una
shot(135.53, 'S', null, L => { stSet({ dusk: true }); unterEis(L, 0, 0, 6, { sp: 6, cols: 3 }); STREIF[3].visible = true; const k = clamp(L.lt / 1.6); STREIF[3].scale.z = Math.max(.001, k); STREIF[3].position.set(0, .25, 9 - 9 * (1 - k) + 0); STREIF[3].position.z = 9.5 - 19 * (1 - k) / 2 * 0 - 0;
  STREIF[3].position.z = 12 - 12 * (1 - k); cm([2, 16, 18, 0, -2, 0, 50], [2, 15, 16, 0, -2, 0, 48], L.k); }, [[.1, 'snow_pour', 1]]);
// 114 «klatschten sie.» la gente aplaude sobre la nieve nueva
shot(137.41, 'W', null, L => { stSet({ dusk: true, c: V(0, 0, 30) }); snowUpTo(7, L); iceCrowd(L, 0, 34, 12, 3, 12, 37, { mode: 'clap' }); cm([0, 6, 52, 0, 4, 30, 50], [1, 6, 50, 0, 4, 30, 48], L.k); }, [[.0, 'applause', 1]]);
// 115 «Nur Oma Hilde stellte sich auf das letzte freie Stück.» toda la plaza blanca menos un cuadrado de hielo; Oma Hilde encima, con el bastón, desafiante
shot(137.99, 'Z', 'slow', L => { stSet({ dusk: true, c: LAST }); LETZT.visible = true; GROUND.material = SNOWGM; put(hilde, LAST.x, 0, LAST.z, 0); actuar(hilde, 0, [[0, { aRx: .6, aRe: .3, headX: -.1 }]], { T: L.T }); cara(hilde, L.T, { expr: 'determined' });
  lie(guenther, LAST.x + .8, -3.6, LAST.z, PI, L, { aLx: 2.9, aRx: 2.9 }); guenther.blob.visible = false; iceCrowd(L, LAST.x, LAST.z, 10, 12, 20, 39, { mode: 'idle', expr: 'worried', face: LAST });
  cm([LAST.x + 2, 40, LAST.z + 40, LAST.x, 0, LAST.z, 50], [LAST.x + 1, 18, LAST.z + 18, LAST.x, 2, LAST.z, 46], L.k, easeInOut); }, [[.1, 'wind_cold', .6]]);
// 116 «Sie mussten sie wegtragen.» dos hombres la levantan por los brazos; ella patalea
shot(140.35, 'C', null, L => { stSet({ dusk: true, c: LAST }); LETZT.visible = true; GROUND.material = SNOWGM; const k = easeOut(clamp(L.lt / .6)); put(hilde, LAST.x - L.lt * 1.5, k * 1.4, LAST.z + L.lt * 1, -PI / 2); actuar(hilde, 0, [[0, { aLz: 1.2, aRz: 1.2, aLx: .3, aRx: .3, lLx: Math.sin(L.T * 12) * .6, lRx: -Math.sin(L.T * 12) * .6 }]], { T: L.T }); cara(hilde, L.T, { expr: 'angry', mouth: 'talk_wide' });
  for (const s of [-1, 1]) { const c = ELT[s > 0 ? 0 : 2]; const h = hilde.root.position; put(c, h.x, 0, h.z + s * 2.4, -PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, s), aLx: 1, aRx: 1, aLz: s > 0 ? .9 : 0, aRz: s < 0 ? .9 : 0 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' }); }
  onBody(hilde, 15, .4, .12, 44, L.k, 13); }, [[.1, 'struggle', .8], [.3, 'footsteps_snow', .8]]);
// 117 «Unter ihr klopfte Günther dreimal.» desde abajo: la última luz por el cuadrado de hielo; Günther golpea tres veces
shot(141.58, 'I', null, L => { utSet({ fd: .004, fill: 10 }); LETZT.visible = true; GROUND.material = SNOWGM; ICEUNDER.visible = false; ULAMP.intensity = 900; ULAMP.position.set(LAST.x, -3, LAST.z); const g = guenther; put(g, LAST.x + .4, -8.4, LAST.z, 0);
  const kt = [.2, .45, .7]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); } actuar(g, 0, [[0, { aRx: lerp(3.1, 2.6, d), aRz: .2, aRe: lerp(.4, 1.1, d), aLx: .3, headX: -.8 }]], { T: L.T }); knockFx(V(LAST.x, -.6, LAST.z), L, kt);
  kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .2, clamp((L.lt - t) / .15), 1, .7)); cm([LAST.x + 5, -12, LAST.z + 8, LAST.x, -2, LAST.z, 48], [LAST.x + 4.4, -11.6, LAST.z + 7, LAST.x, -2, LAST.z, 46], L.k); }, [[.2, 'knock_ice_under', 1], [.45, 'knock_ice_under', 1], [.7, 'knock_ice_under', 1]]);
// 118 «Dann kam der Schnee.» la nieve cae sobre el último cuadrado; abajo todo se apaga (golpe)
shot(143.15, 'Z', 'slow', L => { utSet({ fd: .004, fill: 6 }); ICEUNDER.visible = false; GROUND.material = SNOWGM; const k = clamp(L.lt / .8); LETZT.visible = true; ULAMP.intensity = 900 * (1 - k); ULAMP.position.set(LAST.x, -3, LAST.z); geistStand(guenther, LAST.x, -8.4, LAST.z, 0, L, 0, { up: .9, headX: -.8 });
  show(HAUF[0], LAST.x, -.2 + k * .3, LAST.z, 0, .1 + k * 3.2); DARK = .7 * k; cm([LAST.x + 4, -14, LAST.z + 7, LAST.x, -2, LAST.z, 50], [LAST.x + 3, -13, LAST.z + 6, LAST.x, -2, LAST.z, 46], L.k, easeIn); }, [[.0, 'snow_pour', 1], [.6, 'light_off', .8]]);
// 119 «Ich konnte nicht hinsehen.» Mats se da la vuelta con lágrimas
shot(144.07, 'C', null, L => { stSet({ dusk: true, c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { headX: .5, lean: .1, aLz: .1, aRz: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'cry' }); tears(mats, L.T); onBody(mats, 9, -.4, .05, 40, L.k, 8); }, [[.1, 'sad_note', .7]]);
// 120 «Also schaute ich nach oben.» levanta la cabeza; la cámara gira hacia el cielo
shot(145.16, 'R', null, L => { stSet({ dusk: true, c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { headX: lerp(.3, -.7, easeOut(L.k)) }]], { T: L.T }); cara(mats, L.T, { expr: 'sad', eyes: 'up' }); const h = hp(mats);
  cm([h.x, h.y + .5, h.z + 5, h.x, h.y + .6, h.z, 40], [h.x, h.y + 1, h.z + 4, h.x, h.y + 20, h.z - 20, 50], L.k); }, [[.1, 'whoosh_up', .6]]);
// 121 «Unser Himmel ist grau.» el cielo gris de nubes sobre los tejados nevados
shot(146.02, 'S', null, L => { stSet({ c: V(0, 0, 0) }); snowUpTo(9, L); cm([0, 10, 50, 0, 60, -60, 60], [3, 10, 48, 3, 64, -60, 60], L.k); }, [[.1, 'wind_cold', .6]]);
// 122 «Das war er schon immer.» foto antigua (sepia) de la plaza con el mismo cielo gris
shot(147.15, 'F', null, L => { stSet({ c: V(0, 0, 0) }); grade.uniforms.sepia.value = .8; iceCrowd(L, 0, 10, 10, 6, 20, 41, { mode: 'walk' }); cm([20, 14, 50, 0, 30, -40, 56], [18, 14, 48, 0, 30, -40, 56], L.k); }, [[.05, 'camera_shutter', .7]]);
// 123 «Auf Omas alten Postkarten ist er blau.» la cocina de la Oma: postales con cielo azul; ella sostiene una
shot(148.08, 'W', null, L => { kuSet(); put(hilde, KUX - 4, 0, -6, .3); actuar(hilde, 0, [[0, { aRx: 1.4, aRe: .9, aLx: .4, headX: .2 }]], { T: L.T }); cara(hilde, L.T, { expr: 'warm', mouth: 'smile' }); inHand(PKH, hilde, 'R', [0, .3, .5], 1, [0, 0, 0]);
  onBody(hilde, 13, .3, .08, 44, L.k, 11); }, [[.1, 'clock_cuckoo', .4], [.4, 'paper', .6]]);
// 124 «Meine Lehrerin sagt, das ist ein Druckfehler.» la Lehrerin enseña la postal con un sello rojo DRUCKFEHLER
shot(149.88, 'C', null, L => { klSet(); put(lehrerin, KLX + 4, 0, -13, -.2); actuar(lehrerin, 0, [[0, { aRx: 1.6, aRe: .4, aLx: .3 }]], { T: L.T }); talk(lehrerin, L.T, L.t0, L.t1, 'smug'); inHand(PKS, lehrerin, 'R', [0, .3, .6], 1.6);
  cm([KLX + 6, 7, 1, KLX + 4, 6.6, -13, 44], [KLX + 5.6, 7, 0, KLX + 4, 6.6, -13, 42], L.k); }, [[.3, 'stamp', 1]]);
// 125 «Aber jetzt sah ich, dass sich die Wolken nicht bewegten.» Mats mira arriba; pájaros y nieve se mueven, las nubes no
shot(151.77, 'Z', 'slow', L => { stSet({ c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, PI); actuar(mats, 0, [[0, { headX: -.8 }]], { T: L.T }); cara(mats, L.T, { expr: 'confused', eyes: 'up' }); BIRDSON = 1; SNOWK = .8;
  cm([-10, 4, 40, -10, 24, 20, 56], [-10, 3.4, 36, -10, 30, 16, 56], L.k, easeIn); }, [[.1, 'birds_winter', .6], [.5, 'heartbeat', .6]]);
// 126 «Sie hatten sich nie bewegt.» el techo-cielo de cerca: las nubes pintadas, quietas
shot(153.87, 'F', null, L => { himSet({ c: V(-10, 0, 30) }); cm([-10, 50, 30, -14, 88.6, 10, 50], [-10, 54, 28, -14, 88.6, 10, 48], L.k); }, [[.1, 'hum_low', .6]]);
// 127 «Und mitten im Grau war ein Riss.» la cámara busca y encuentra una grieta en el cielo
shot(154.81, 'W', null, L => { himSet(); const c = V(HIM.cr.position.x, 88.6, HIM.cr.position.z); cm([c.x - 30, 50, c.z + 40, c.x - 20, 88.6, c.z + 10, 50], [c.x - 6, 58, c.z + 20, c.x, 88.6, c.z, 46], L.k); }, [[.1, 'ice_creak', .9]]);
// 128 «In Form von einem dicken Mann.» golpe: la grieta del cielo tiene la forma del hombre gordo, igual que la de la plaza
shot(156.29, 'Z', 'punch', L => { himSet(); const c = V(HIM.cr.position.x, 88.6, HIM.cr.position.z); cm([c.x, 52, c.z + 3, c.x, 88.6, c.z, 50], [c.x, 55, c.z + 2.6, c.x, 88.6, c.z, 48], L.k); badge('gold', '?!', W * .78, H * .22, clamp((L.lt - .1) / .2)); }, [[0, 'impact', .8], [.1, 'ice_crack', .9]]);
// 129 «Es waren keine Wolken.» zoom a las juntas: el dibujo de nubes se repite como un azulejo
shot(157.5, 'S', null, L => { himSet(); cm([10, 60, 30, 10, 88.6, 10, 60], [10, 80, 14, 10, 88.6, 10, 30], L.k, easeIn); badge('red', 'MUSTER', W / 2, H * .62, clamp((L.lt - .4) / .25)); }, [[.1, 'whoosh_up', .6]]);
// 130 «Wir haben keinen Himmel.» la cara de Mats, horrorizada
shot(158.49, 'C', null, L => { stSet({ c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { ...GEST.hands_face, headX: -.3 }]], { T: L.T }); cara(mats, L.T, { expr: 'terror' }); onFace(mats, 4.6, .4, .3, 40, L.k, 4); }, [[.05, 'gasp', .9]]);
// 131 «Wir haben Eis.» plano altísimo: la ciudad entera bajo una tapa de hielo pintada; zoom lento hacia fuera
shot(159.31, 'Z', 'slow', L => { himSet(); snowUpTo(9, L); cm([60, 40, 120, 0, 30, -40, 60], [80, 70, 150, 0, 40, -40, 62], L.k, easeOut); badge('cyan', 'EIS', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.05, 'braam_low', .9]]);
// ===== E: el campanario, el agujero, la niña de arriba (160,1 – 178,6 s) =====
const TOP = V(-40, 79.6, -112.5), HOLEY = 88.6, HC = V(-40, 88.6, -116);
function towerSet(o = {}) { himSet(o); }
function matsTop(L, pose, expr = 'determined', dy = 0) { put(mats, TOP.x + (pose.dx ?? 0), TOP.y + dy, TOP.z + (pose.dz ?? 0), pose.ry ?? 0); actuar(mats, 0, [[0, pose]], { T: L.T }); cara(mats, L.T, { expr }); }
// la niña de arriba, tumbada boca abajo al borde del agujero, asomando la cabeza
function maedchenOben(L, o = {}) { const c = maedchen; put(c, HC.x, HOLEY + 1.7, HC.z - 6.4, 0); c.root.rotation.order = 'YXZ'; c.root.rotation.set(PI / 2, 0, 0); c.blob.visible = false;
  actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: .3, aRz: -.1, aLe: .4, aRe: .4, headX: .4, ...(o.pose || {}) }]], { T: L.T }); cara(c, L.T, { expr: o.expr ?? 'confused', mouth: o.mouth }); if (o.angel !== false) inHand(ANGEL, c, 'R', [0, 0, 0], .7, [PI / 2, 0, 0]); }
// 132 «Also stieg ich auf den Kirchturm, so hoch es ging.» la torre altísima; Mats arriba, pequeño, bajo la tapa gris
shot(160.07, 'R', null, L => { towerSet(); snowUpTo(9, L); matsTop(L, { ry: .4 }, 'determined'); cm([10, 30, -40, -40, 60, -116, 54], [6, 44, -48, -40, 74, -116, 50], L.k); }, [[.1, 'wind_high', .8], [.4, 'footsteps_stairs', .7]]);
// 133 «so hoch es ging.» en la plataforma: viento, la ciudad blanca abajo, el techo a un palmo
shot(161.37, 'W', null, L => { towerSet(); snowUpTo(9, L); matsTop(L, { ry: .3, headX: -.5, ...shiver(L.T, 1) }, 'scared'); breath(mats, L); cm([TOP.x + 6, TOP.y + 4, TOP.z + 11, TOP.x, TOP.y + 4, TOP.z, 48], [TOP.x + 5, TOP.y + 4.2, TOP.z + 10, TOP.x, TOP.y + 4, TOP.z, 46], L.k); }, [[.1, 'wind_high', 1]]);
// 134 «Ich klopfte dreimal gegen den Himmel» estira el brazo y golpea el techo: 1× 2× 3×
shot(162.24, 'C', null, L => { towerSet(); const kt = [.4, .9, 1.4]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .25) d = Math.min(d, x / .25); }
  matsTop(L, { aRx: lerp(3.1, 2.7, d), aRz: .1, aRe: lerp(0, .5, d), headX: -.7, aLx: .3 }, 'determined', 1.2); knockFx(V(TOP.x, HOLEY - 1.5, TOP.z), L, kt); kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .2, clamp((L.lt - t) / .15), 1, .7));
  cm([TOP.x + 6, TOP.y + 2.6, TOP.z + 8, TOP.x, TOP.y + 6.4, TOP.z, 52], [TOP.x + 5.4, TOP.y + 3, TOP.z + 7.4, TOP.x, TOP.y + 6.8, TOP.z, 50], L.k); }, [[.4, 'knock_ice', 1], [.9, 'knock_ice', 1], [1.4, 'knock_ice', 1]]);
// 135 «und rief, so laut ich konnte:» manos en la boca, gritando hacia arriba
shot(164.06, 'S', null, L => { towerSet(); matsTop(L, { aLx: 2.0, aRx: 2.0, aLz: -.3, aRz: -.3, aLe: 2.0, aRe: 2.0, headX: -.6 }, 'shout'); const h = hp(mats); cm([h.x + 1.6, h.y + .2, h.z + 4.6, h.x, h.y + 1.2, h.z, 46], [h.x + 1.4, h.y + .2, h.z + 4, h.x, h.y + 1.2, h.z, 44], L.k); }, [[.1, 'shout_echo', .7]]);
// 136 «Bitte.» primer plano con los brazos abiertos hacia arriba; golpe
shot(164.71, 'Z', 'punch', L => { towerSet(); matsTop(L, { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4, headX: -.7 }, 'shout'); cara(mats, L.T, { eyes: 'up', mouth: 'talk_wide' }); const h = hp(mats); cm([h.x + 1, h.y + .9, h.z + 5.2, h.x, h.y + .5, h.z, 46], [h.x + 1, h.y + 1, h.z + 4.6, h.x, h.y + .6, h.z, 44], L.k); badge('cyan', 'BITTE', W / 2, H * .2, clamp((L.lt - .02) / .15)); }, [[0, 'echo_please', .6]]);
// 137 «Plötzlich bohrte sich von oben etwas durch das Grau.» una barrena de acero atraviesa el techo girando; caen esquirlas
shot(165.14, 'F', null, L => { towerSet(); const k = clamp(L.lt / 1.6); HIM.DR.visible = true; HIM.DR.position.y = lerp(3.5, -1.5, k); HIM.DR.rotation.y = L.T * 18; HIM.setHole(k > .7 ? 1.5 : 0); shards(V(HC.x, HOLEY - .5, HC.z), L, .8, 12, .4);
  matsTop(L, { ...GEST.recoil, headX: -.7 }, 'shock'); cm([TOP.x + 5, TOP.y + 1.5, TOP.z + 9, HC.x, HOLEY - 1, HC.z, 52], [TOP.x + 4.4, TOP.y + 1.8, TOP.z + 8, HC.x, HOLEY - 1, HC.z, 50], L.k); }, [[.05, 'drill_ice', 1], [.9, 'ice_crack', .9]]);
// 138 «Durch das Loch fiel Licht.» el agujero se abre y un rayo de luz cae sobre Mats
shot(167.18, 'Z', null, L => { towerSet(); HIM.setHole(lerp(1.5, 5, easeOut(clamp(L.lt / .5)))); HIM.rim.visible = true; HIM.beam.material.opacity = .35 * clamp(L.lt / .4); TL.intensity = 900; TL.position.set(TOP.x, TOP.y + 7, TOP.z + 2);
  matsTop(L, { aLx: .8, aRx: .8, aLz: .3, aRz: .3, headX: -.8 }, 'gasp'); grade.uniforms.flash.value = .3 * (1 - clamp(L.lt / .4)); cm([TOP.x + 10, TOP.y + .5, TOP.z + 14, TOP.x, TOP.y + 5, TOP.z - 2, 54], [TOP.x + 9, TOP.y + 1, TOP.z + 12, TOP.x, TOP.y + 5, TOP.z - 2, 52], L.k); }, [[.05, 'light_burst', 1], [.2, 'choir_ah', .5]]);
// 139 «Dahinter war alles blau.» contrapicado a través del agujero: cielo azul brillante
shot(168.34, 'F', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .3; cm([HC.x + .5, TOP.y + 5, HC.z + 2.6, HC.x, HOLEY + 40, HC.z, 50], [HC.x + .4, TOP.y + 5.6, HC.z + 2.2, HC.x, HOLEY + 40, HC.z, 44], L.k); badge('cyan', 'BLAU', W / 2, H * .62, clamp((L.lt - .2) / .25)); }, [[.1, 'birds_summer', .7]]);
// 140 «Ein kleines Mädchen mit einer Angel» por el borde del agujero asoma una niña con gorro y su caña de pescar
shot(169.32, 'S', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .28; maedchenOben(L, {}); cm([HC.x + 1, TOP.y + 4, HC.z + 4, HC.x, HOLEY + 2, HC.z - 3, 50], [HC.x + .8, TOP.y + 4.6, HC.z + 3.4, HC.x, HOLEY + 2.2, HC.z - 3.2, 44], L.k); }, [[.1, 'reel_click', .7]]);
// 141 «schaute zu mir runter.» primer plano de su cara mirando abajo, curiosa
shot(170.66, 'C', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .25; maedchenOben(L, { expr: 'confused' }); const h = hp(maedchen); cm([h.x + .6, h.y - 6, h.z + 1.6, h.x, h.y, h.z, 38], [h.x + .5, h.y - 5, h.z + 1.4, h.x, h.y, h.z, 36], L.k); }, [[.1, 'curious_hm', .5]]);
// 142 «Ich weiß, was sie gesehen hat.» su punto de vista: por el agujero, muy abajo, Mats en la torre
shot(171.71, 'R', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.8 }, 'sad'); maedchenOben(L, { expr: 'confused' }); cm([HC.x - .4, HOLEY + 6, HC.z - 3.2, TOP.x, TOP.y, TOP.z, 46], [HC.x - .3, HOLEY + 5, HC.z - 2.8, TOP.x, TOP.y, TOP.z, 40], L.k); }, [[.1, 'whoosh_down', .5]]);
// 143 «Etwas Blasses.» desde arriba Mats se ve pálido, gris-azul (lo que ve ella)
shot(173.06, 'F', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.9 }, 'sad'); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; const h = hp(mats); cm([h.x + .3, h.y + 7, h.z - 1.4, h.x, h.y, h.z, 40], [h.x + .3, h.y + 6, h.z - 1.2, h.x, h.y, h.z, 38], L.k); }, [[.1, 'moan', .5]]);
// 144 «Mit ausgestreckten Händen.» sus manos estiradas hacia arriba, igual que los de debajo del hielo
shot(173.87, 'S', null, L => { towerSet(); HIM.setHole(5); matsTop(L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45, headX: -.9 }, 'sad'); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; cm([HC.x + 1, HOLEY + 4, HC.z - 1, TOP.x, TOP.y + 3, TOP.z, 48], [HC.x + .8, HOLEY + 3, HC.z - .8, TOP.x, TOP.y + 3, TOP.z, 44], L.k); }, [[.1, 'moan', .6]]);
// 145 «Das stöhnt.» la boca de Mats abierta, el eco suena a gemido
shot(174.9, 'C', null, L => { towerSet(); HIM.setHole(5); matsTop(L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45, headX: -.8 }, 'sad'); cara(mats, L.T, { eyes: 'worried', mouth: 'o' }); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; const h = hp(mats); cm([h.x, h.y + 4.4, h.z + 1.8, h.x, h.y, h.z, 40], [h.x, h.y + 3.8, h.z + 1.6, h.x, h.y, h.z, 38], L.k); }, [[.05, 'moan_deep', 1]]);
// 146 «Sie schrie.» la niña grita; golpe
shot(175.45, 'Z', 'punch', L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; maedchenOben(L, { expr: 'scream', pose: { aLx: 2.2, aRx: 2.2, aLz: -.4, aRz: -.4, aLe: 2, aRe: 2 }, angel: false }); const h = hp(maedchen); cm([h.x + .4, h.y - 4.6, h.z + 1.2, h.x, h.y, h.z, 38], [h.x + .4, h.y - 4, h.z + 1.1, h.x, h.y, h.z, 36], L.k); }, [[0, 'scream_girl', 1]]);
// 147 «Und dann schippte sie Schnee auf das Loch.» cae nieve por el agujero; el agujero se cierra y la luz se va
shot(176.01, 'W', null, L => { towerSet(); const k = clamp(L.lt / 1.2); HIM.setHole(5 * (1 - k)); HIM.rim.visible = k < .9; HIM.beam.material.opacity = .3 * (1 - k); TL.intensity = 600 * (1 - k); TL.position.set(TOP.x, TOP.y + 7, TOP.z + 2);
  matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.8 }, 'cry'); dust(V(HC.x, HOLEY - 1, HC.z), L.t0, L.T, 16, 1); cm([TOP.x + 6, TOP.y + 1.4, TOP.z + 10, HC.x, TOP.y + 6, HC.z, 52], [TOP.x + 5.4, TOP.y + 1.8, TOP.z + 9, HC.x, TOP.y + 6, HC.z, 50], L.k); }, [[.05, 'snow_shovel', 1], [.6, 'snow_pour', .9]]);
// 148 «Sie wird sich daran gewöhnen.» la cámara se aleja: Mats solo en la torre, bajo la tapa gris; fundido
shot(177.5, 'B', 'slow', L => { towerSet(); snowUpTo(9, L); matsTop(L, { aLx: .2, aRx: .2, headX: -.6 }, 'sad'); DARK = .6 * easeIn(L.k); cm([TOP.x + 14, TOP.y + 2, TOP.z + 16, TOP.x, TOP.y + 3, TOP.z, 50], [TOP.x + 40, TOP.y - 10, TOP.z + 50, TOP.x, TOP.y + 2, TOP.z, 54], L.k, easeOut); }, [[.05, 'wind_high', .8]]);
// ---------- portadas (1080×1920, lo importante entre y = 240 y 1680) — Titan One + Chewy ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); for (const u of UPD) u(T); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: la plaza de hielo desde arriba: Mats boca abajo mirando a los Geister monstruosos de debajo; círculo rojo a una cara. «IN DIESER STADT · DER BODEN IST AUS EIS»
// 2: el campanario: Mats golpea el cielo de hielo con la grieta del hombre gordo; la luz azul entra por el agujero. «IN DIESER STADT · UNSER HIMMEL IST EIS»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { stSet(); unterEis(L, 0, 0, 12, { sp: 5.5, cols: 4, var: .6, expr: 'angry' }); const g = GEIST.find(c => c.root.visible); const gp = hp(g);
    put(mats, gp.x + 1.4, .62, gp.z + 6.4, PI); mats.root.rotation.order = 'YXZ'; mats.root.rotation.set(PI / 2, PI, 0); mats.blob.visible = false; actuar(mats, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 2.2, aRe: 2.2, aLz: -.35, aRz: -.35, headX: -.9 }]], { T }); cara(mats, T, { expr: 'gasp', noBlink: 1 });
    cam([gp.x + 1, 15, gp.z + 9], [gp.x + .6, -1.5, gp.z + 2.4], 50); sh(V(gp.x, 0, gp.z), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER BODEN IST AUS EIS', W / 2, H * .222, 92, 'Titan', ['#e8ffff', '#7ae8ff', '#1a9ad8'], '#021a2a', 26, .02);
    ringAt(gp, 120);
    tagBox('…und darunter sind SIE', W / 2, H * .862, 58, '#d8141e', '#ffffff', -.02);
  } else { himSet(); snowUpTo(9, L); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .12; const TOPc = V(-40, 79.6, -112.5); put(mats, TOPc.x, TOPc.y + 1.2, TOPc.z, .3); actuar(mats, 0, [[0, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 2.6, aLz: .4, headX: -.7 }]], { T }); cara(mats, T, { expr: 'shout', mouth: 'talk_wide', noBlink: 1 });
    TL.intensity = 90; TL.position.set(TOPc.x + 3, TOPc.y + 5, TOPc.z + 5); maedchen.root.visible = false;
    cam([TOPc.x + 9, TOPc.y + 1, TOPc.z + 13], [TOPc.x - 1, TOPc.y + 6.6, TOPc.z - 1], 54); sh(V(TOPc.x, TOPc.y, TOPc.z), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('UNSER HIMMEL IST EIS', W / 2, H * .222, 96, 'Titan', ['#ffe680', '#ffc81a', '#ff6a1a'], '#2a1200', 26, .02);
    tagBox('…und jemand schaut runter', W / 2, H * .862, 56, '#1a9ad8', '#ffffff', .02); } };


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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T); for (const u of UPD2) u(T); for (const u of UPDE) u(T); blink(T);
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.min(bloom.strength, .14); bloom.threshold = .92; ao.enabled = QS.get('ao') !== '0'; DOF = 0; grade.uniforms.sharp.value = .7; }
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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); SNOWF.update(T, ctr, 'nieve', SNOWK);
  if (BIRDS.update) BIRDS.update(T, camera.position.clone().addScaledVector(dir, 60).add(V(0, 25, 0)), (MODE === 'day') && BIRDSON ? 1 : 0);
  sun.castShadow = sun.intensity >= .45; sky.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0022 * clamp((26 - fd) / 14); bokeh.enabled = HQ && DOF > 0 && QS.get('dof') !== '0'; }
  composer.render(); BLUR = 0;
}
let BLUR = 0;
// escarcha en los bordes del encuadre (frío): cristales de hielo dibujados una vez
const FROSTC = (() => { const c = document.createElement('canvas'); c.width = 540; c.height = 960; const x = c.getContext('2d'); const g = x.createRadialGradient(270, 480, 260, 270, 480, 620); g.addColorStop(0, 'rgba(220,240,255,0)'); g.addColorStop(1, 'rgba(220,240,255,.85)'); x.fillStyle = g; x.fillRect(0, 0, 540, 960);
  const r = RNG(77); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.4; for (let i = 0; i < 160; i++) { const e = i % 4; let px = e === 0 ? r() * 540 : e === 1 ? 540 - r() * 60 : e === 2 ? r() * 540 : r() * 60, py = e === 0 ? r() * 70 : e === 1 ? r() * 960 : 960 - r() * 70, py2 = py; if (e === 3) py = r() * 960;
    const a = Math.atan2(480 - py, 270 - px); for (let k = 0; k < 3; k++) { const L = 20 + r() * 50; x.beginPath(); x.moveTo(px, py); const qx = px + Math.cos(a + (r() - .5) * 1.4) * L, qy = py + Math.sin(a + (r() - .5) * 1.4) * L; x.lineTo(qx, qy); x.stroke(); px = qx; py = qy; } } return c; })();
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
  if (FROST > 0) { octx.save(); octx.globalAlpha = FROST; octx.drawImage(FROSTC, 0, 0, W, H); octx.restore(); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, mats, freund, ST, UT, HIM, KANONE, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
