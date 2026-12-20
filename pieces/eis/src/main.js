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
