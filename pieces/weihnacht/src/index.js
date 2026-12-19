// WEIHNACHT — «In dieser Stadt hört Weihnachten erst auf, wenn jedes Kind bereit ist für das neue Jahr.»
// Tannfeld en una Nochebuena de cuatro años: Marktplatz nevado con el gran árbol de la votación (bolas verdes/rojas), la Krippe, el Glühweinstand,
// el Rathaus con Papá Noel durmiendo en el tejado, la Feuerwerksfabrik; el Rodelberg con la Schanze y sus 31 escalones de hielo; la cocina de padres cansados.
// Motor de SOMMER/TIEFSEE (HDRI, nubes, PBR, AO). Mundo en wewelt.js (+ xwelt.js, sowelt.js), reparto en wevolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { marktplatz, omaKueche, zimmerX, LITWIN } from './xwelt.js';
import { freibad, flurS, buch, taschenlampe, tasse, koffer, stopBild } from './sowelt.js';
import { UPD as UPD2, blink, SNOW, RED, GRN, kugelMat, tanne, grosserBaum, schneemann, kisten, krippe, gluehweinStand, lebkuchenStand, lebkuchenherz, ampel, rentier, traktorSchlitten, pferdeSchlitten, rakete, feuerwerksfabrik, rodelberg, kugel, geschenk, socken, wunschzettel, keksdose, schlitten, eiszapfen, radio, adventskalender, snowT } from './wewelt.js';
import { UPD } from './sowelt.js';
import { makeTheo, makeJonte, makeMama, makeOma, makeLotta, makeSanta, makeMayor, makeOnkel, makeBiblio, makeFroehlich, makeBaecker, makeFabrikant, makeKind, makeElter, crown, scarf, HAIR } from './wevolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 481.6, U = W / 720;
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
// nubes y luz de HDRI de invierno (plaza nevada, parque nevado, atardecer de invierno, noche, interiores cálidos)
const NUBEN = await cloudLayer({ n: 30, y: 230, r: 780, size: [150, 300], opacity: .85 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['snowy_park_01', 'winter_evening', 'snowy_forest_path_01', 'qwantani_night_puresky', 'fireplace', 'comfy_cafe', 'small_empty_house', 'dresden_square', 'eilenriede_park', 'school_hall']);
const ENVK = { day: ENV.snowy_park_01, eve: ENV.winter_evening, forest: ENV.snowy_forest_path_01, night: ENV.qwantani_night_puresky, fire: ENV.fireplace, cafe: ENV.comfy_cafe, room: ENV.small_empty_house, summer: ENV.dresden_square, park: ENV.eilenriede_park, school: ENV.school_hall };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const ROOFW = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; })(), roughness: .9 });
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: ROOFW, roofCu: mat(0x7ab0a0, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30, { color: 0xdfe6f0 }), pavers: await pbrMat('square_pavers', 12, { color: 0xe8eef6 }) };
const ROOFS = await pbrMat('red_slate_roof_tiles_01', 4); const COBS = await pbrMat('cobblestone_square', 30);
const STX = 0, FBX = 2000, KUX = 4000, FLX = 5000, ZIX = 5500, FWX = 7000, RBX = 8000;
const ST = await marktplatz(scene, STX, XM); ST.GL.visible = false; ST.BU.g.visible = false; ST.ST.forEach(s => s.visible = false);
// invierno en la plaza: suelo de nieve, árboles de hoja sustituidos por abetos torcidos de adornos, montones de nieve junto a las fachadas
const GRASS = ST.g.children[0]; const GRASSM = GRASS.material; const SNOWG = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(160, 160); return t; })(), roughness: .92 }); GRASS.material = SNOWG;
const SUMTREES = []; ST.g.traverse(o => { if (o.userData?.leaves) SUMTREES.push(o.parent); }); SUMTREES.forEach(t => t.visible = false);
const WINT = new THREE.Group(); ST.g.add(WINT);
const SCHIEF = [[-50, 0, .16], [50, -14, -.2], [-12, 40, .12], [14, 42, -.14], [-56, 30, .22], [56, 20, -.18], [-30, -44, .1], [34, -46, -.2]].map(([x, z, t], i) => tanne(WINT, x, z, 1.5, 40 + i, { deco: true, tilt: t }));
for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = 50 - (i >> 1) * 5.6; const d = sphere(1, SNOW, WINT, s * 58.6, 0, z, 12, 8); d.scale.set(2 + (i % 3), .9 + (i % 2) * .4, 2.2); }
for (let i = 0; i < 22; i++) { const x = -55 + i * 5.2; const d = sphere(1, SNOW, WINT, x, 0, 56.5, 12, 8); d.scale.set(2.4, .8 + (i % 3) * .3, 1.6); }
(ST.BR.g || ST.BR).visible = false;
// polvo de nieve sobre los adoquines (manchas blancas con transparencia) y nieve amontonada en los bordes de la plaza
{ const t = canvasTex(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); const r = RNG(12); for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, rr = 8 + r() * 46; const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(245,248,255,.7)'); g.addColorStop(1, 'rgba(245,248,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 8); const pm = new THREE.Mesh(new THREE.PlaneGeometry(150, 170), new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 })); pm.rotation.x = -PI / 2; pm.position.set(0, .05, -8); pm.receiveShadow = true; pm.userData.noAO = true; WINT.add(pm); }
const BAUM = grosserBaum(ST.g, 0, 0); const SCHNEE = schneemann(ST.g, -15, 9); const KIST = kisten(ST.g, 9, 15); KIST.g.rotation.y = -.15;
const KRIP = krippe(ST.g, -36, 22, PI / 2 - .25); const GLUE = gluehweinStand(ST.g, 32, 20, -PI / 2 - .55); const LEBK = lebkuchenStand(ST.g, 40, -2, -PI / 2 - .2);
const AMPEL = ampel(ST.g, -22, 44, .3); const SCHILD = [stopBild(ST.g, 24, 40, -.4), stopBild(ST.g, -46, 12, .8)];
// balcón nevado en el Rathaus donde duerme Papá Noel (a la izquierda del frontón)
const BALK = new THREE.Group(); ST.g.add(BALK); BALK.position.set(-19, 26, -66.4); box(14, .8, 6, XM.stone, .1, BALK, 0, 0, 0); box(14, .6, 6, SNOW, .2, BALK, 0, .6, 0); for (let i = 0; i < 8; i++) cyl(.15, .15, 2, mat(0x1a1a1e, { metalness: .6 }), 6, BALK, -6.5 + i * 1.85, 1.4, 2.8); box(14, .2, .2, mat(0x1a1a1e, { metalness: .6 }), .02, BALK, 0, 2.4, 2.8);
const BALKP = V(-19, 27.1, -66.6);   // donde se tumba Papá Noel (coordenadas de mundo; STX = 0)
const ST_GL = 0; const PLAZA = ST.plaza; PLAZA.material = XM.cobble;
// verano (Sonnhausen / julio): devuelve hierba, tejados de pizarra, árboles de hoja, quita nieve y adornos navideños
const ROOFMESH = []; scene.traverse(o => { if (o.isMesh && o.material === ROOFW) ROOFMESH.push(o); });
let SEASON = 'w'; function season(s) { if (s === SEASON) return; SEASON = s; const su = s === 's'; GRASS.material = su ? GRASSM : SNOWG; ROOFMESH.forEach(m => m.material = su ? ROOFS : ROOFW); PLAZA.material = su ? COBS : XM.cobble; WINT.visible = !su; SUMTREES.forEach(t => t.visible = su); BAUM.g.visible = !su; SCHNEE.visible = !su; KIST.g.visible = !su; KRIP.g.visible = !su; GLUE.visible = !su; LEBK.visible = !su; BALK.children[1].visible = !su; }
const FB = freibad(scene, FBX, { ...XM, roof: ROOFS }); const KU = omaKueche(scene, KUX); const FL = flurS(scene, FLX); const ZI = zimmerX(scene, ZIX, '#d8e8f8', '#c8dcf0', { duvet: 0x2a8ad8 });
const FW = (() => { const g = new THREE.Group(); scene.add(g); g.position.x = FWX; const gp = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), SNOWG); gp.rotation.x = -PI / 2; gp.receiveShadow = true; g.add(gp); const F = feuerwerksfabrik(g, 0, -20, 0, XM);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(400, 16), mat(0xc8d0dc, { roughness: .7 })); road.rotation.x = -PI / 2; road.position.set(0, .02, 8); g.add(road); for (let i = 0; i < 10; i++) tanne(g, -60 + i * 13 + (i > 4 ? 30 : 0), -48 - (i % 3) * 8, 1.4, 200 + i); return { g, F }; })();
const RB = rodelberg(scene, RBX, XM);
// cocina: calendario de Adviento con «Immer noch», radio, tazas de té
const KAL = adventskalender(KU.g, 24); KAL.position.set(-16.75, 9.5, -3); KAL.rotation.y = PI / 2;
tanne(KU.g, 12, -6, .95, 5, { deco: true }); const RAD = radio(KU.g); RAD.position.set(9, 6.1, -11.2);
// biblioteca: cartel «zwischen den Jahren geschlossen»
{ const t = textPlane(10, 2.4, 800, 192, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8202a'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'ZWISCHEN DEN JAHREN', w / 2, 66, 64, '#1a1a1a'); txt(c, 'GESCHLOSSEN', w / 2, 140, 70, '#d8202a'); }); t.position.set(-4, 10, -8.5); FL.g.add(t); }
const SETS = { ST: ST.g, FB: FB.g, KU: KU.g, FL: FL.g, ZI: ZI.g, FW: FW.g, RB: RB.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const theo = makeTheo(scene), jonte = makeJonte(scene), mama = makeMama(scene), oma = makeOma(scene), lotta = makeLotta(scene), santa = makeSanta(scene), mayor = makeMayor(scene), onkel = makeOnkel(scene), biblio = makeBiblio(scene), froehlich = makeFroehlich(scene), baecker = makeBaecker(scene), fabrikant = makeFabrikant(scene);
ponPelo(mama, ...HAIR.mama);
kitFace(theo, 'hero'); kitFace(jonte, 'kid'); kitFace(mama, 'girl'); kitFace(oma, 'girl'); kitFace(lotta, 'kid'); kitFace(santa, 'plain'); kitFace(mayor, 'mustache'); kitFace(onkel, 'plain'); kitFace(biblio, 'girl'); kitFace(froehlich, 'mustache'); kitFace(baecker, 'plain'); kitFace(fabrikant, 'hero');
const KIDS = Array.from({ length: 34 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
const CR = KIDS; const MAIN = [theo, jonte, mama, oma, lotta, santa, mayor, onkel, biblio, froehlich, baecker, fabrikant]; const POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const KUG = Array.from({ length: 6 }, (_, i) => P_(kugel(scene, i % 2 ? RED : GRN))), BUCH = P_(buch(scene, 'FEUERWERK FÜR ANFÄNGER', '#d85a1a')), BUCH2 = P_(buch(scene, 'FEUERWERK FÜR PROFIS', '#2a3a8a')), LAMPE = P_(taschenlampe(scene)), TASSE = P_(tasse(scene, 0xf4f0e8)), TASSE2 = P_(tasse(scene, 0x2a6ad8));
const KOFFER = P_(koffer(scene)), KOFFER2 = P_(koffer(scene)), RAKETE = P_(rakete(scene)), ZETTEL = P_(wunschzettel(scene, 'URLAUB')), ZETTEL0 = P_(wunschzettel(scene, '')), DOSE = P_(keksdose(scene)), DOSE2 = P_(keksdose(scene));
const SOCK = Array.from({ length: 8 }, (_, i) => P_(socken(scene, [0xd8202a, 0x2a8a3a, 0x2a6ad8, 0xffd23f][i % 4]))), GESCH = Array.from({ length: 10 }, (_, i) => P_(geschenk(scene, i))), HERZ = Array.from({ length: 5 }, () => P_(lebkuchenherz(scene, 1.3)));
const SLED = P_(schlitten(scene)), SLED2 = P_(schlitten(scene, 0x2a6ad8)), ICIC = Array.from({ length: 3 }, () => P_(eiszapfen(scene, 1.2)));
const KRONE = P_(new THREE.Group()); crown(KRONE).position.set(0, 0, 0);
const REN = [P_(rentier(scene, 1.5)), P_(rentier(scene, 1.35)), P_(rentier(scene, 1.6))], TRAKTOR = P_(traktorSchlitten(scene)), PSCHL = P_(pferdeSchlitten(scene));
const SCHAL = P_(new THREE.Group()); { const m = mat(0x1a8a3a, { roughness: 1 }); box(4.2, .3, 1, m, .1, SCHAL, 0, .15, 0); box(1, .32, 1.02, mat(0x0e5a26), 0, SCHAL, 1.2, .16, 0); }
const STOFFTIER = null;
const GELD = P_(new THREE.Group()); { const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'MAHNUNG', w / 2, 34, 30, '#d8202a'); txt(c, '143 €', w / 2, 84, 52, '#1a1a1a'); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); GELD.add(p); }
// confeti, polvo de nieve, chispas de fuegos artificiales, sudor, lágrimas, bolas que caen (las del gran árbol se animan en BAUM.fall)
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x1aa83a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xf4f8ff, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SPARKM = [0xffd23f, 0xff4a5a, 0x5aff8a, 0x5ac8ff, 0xff8aff, 0xffffff].map(c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
{ const c = new THREE.Color(); for (let i = 0; i < 900; i++) { c.setHex([0xffd23f, 0xff4a5a, 0x5aff8a, 0x5ac8ff, 0xff8aff, 0xffffff][i % 6]); SPARK.setColorAt(i, c); } }
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const BREATH = Array.from({ length: 8 }, () => P_(sphere(.5, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SNOWF = aire(scene, 900);
const TL = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); scene.add(TL);
const FWL = new THREE.PointLight(0xffd8a0, 0, 220, 1.2); scene.add(FWL);
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0, SNOWK = 0;
const winLit = k => LITWIN.forEach(m => m.emissiveIntensity = k);
// día de invierno: cielo gris-azul claro, sol bajo y frío, nieve cayendo suave, niebla de profundidad
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .96; setSky([.36, .5, .74], [.62, .72, .86], [.9, .9, .92]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? 1; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = 1.1; hemi.color.setRGB(.86, .9, 1); hemi.groundColor.setRGB(.78, .8, .86); sun.intensity = 2.2; sun.color.setRGB(1, .9, .78); rim.intensity = 1.6; rim.color.setRGB(.9, .94, 1);
  scene.fog.color.setRGB(.86, .88, .92); scene.fog.density = .0016; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv(o.env ?? 'day', .5); SNOWK = o.snow ?? .55; winLit(.15); BIRDSON = 0; }
// Nochebuena al atardecer: cielo rosado-violeta, sol bajo naranja, ventanas encendidas
function dusk(o = {}) { day({ env: 'eve', ...o }); sun.color.setRGB(1, .58, .34); sun.intensity = 1.9; setSky([.18, .2, .46], [.74, .48, .62], [1, .68, .46]); hemi.color.setRGB(.86, .76, .86); hemi.intensity = .9; scene.fog.color.setRGB(.78, .66, .72); rim.color.setRGB(1, .6, .4); renderer.toneMappingExposure = .98; winLit(1.1); SNOWK = o.snow ?? .5; }
// noche de invierno: azul profundo con estrellas y luna, faroles y ventanas cálidas, nieve cayendo
function night(fill = 40, o = {}) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.06; setSky([.03, .05, .16], [.08, .12, .3], [.22, .24, .42]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 600, -1200); hemi.intensity = 1.05; hemi.color.setRGB(.6, .7, 1); hemi.groundColor.setRGB(.4, .42, .56); sun.intensity = 1.2; sun.color.setRGB(.72, .8, 1); rim.intensity = 1.8; rim.color.setRGB(1, .8, .56);
  scene.fog.color.setRGB(.12, .14, .28); scene.fog.density = .0012; bloom.strength = .32; bloom.threshold = .8; FILL.intensity = fill; FILL.color.setRGB(1, .86, .66); BIRDSON = 0; setEnv('night', .4); winLit(1.6); SNOWK = o.snow ?? .6; }
function inside(h = 1.0, fill = 50, env = 'fire') { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .95, .88); hemi.groundColor.setRGB(.55, .46, .4); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .5); SNOWK = 0; }
function summer(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = .98; setSky([.1, .36, .9], [.38, .66, .98], [.92, .9, .84]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = .8; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .95; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.62, .56, .4); sun.intensity = 3.3; sun.color.setRGB(1, .9, .72); rim.intensity = 1.9; rim.color.setRGB(1, .92, .78); scene.fog.color.setRGB(.9, .9, .86); scene.fog.density = .00075; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv('summer', .45); SNOWK = 0; BIRDSON = 1; winLit(0); }
const SANTA0 = { x: 0 };
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  theo.props.helmet.visible = true; jonte.props.crown.visible = true; if (jonte.props.scarf) jonte.props.scarf.forEach(s => s.visible = true);
  BAUM.set('old'); BAUM.g.visible = true; AMPEL.set('r'); RAKETE.B.rotation.set(0, 0, 0); RAKETE.B.position.set(0, 0, 0); RB.ICI.forEach(c => c.visible = true); season('w');
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0; TL.intensity = 0; FWL.intensity = 0; SPARK.count = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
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
const KEY = /^(Stadt|Weihnachten|bereit|neue|Jahr|Heiligabend|Kugel|Baum|Marktplatz|Grün|Rot|Mitternacht|Bürgermeister|Silvester|rote|vier|Geschenke|Problem|Weihnachtsmann|tausendvierhundertsechzig|Nächten|Dach|Rathaus|Rentiere|Kekse|Traktor|Schlitten|Lebkuchenbäcker|zwei|Häuser|Pferdeschlitten|Danke|Tannenbäume|Schmuck|schief|Radio|Stille|Nacht|zehntausendsten|Oma|Feuerwerksfabrik|Rakete|Kisten|Kiste|Schneemann|unbekannte|Kind|Gesicht|Jonte|Graf|zwölf|König|Rodelberg|Dreifachsalto|Schanze|zehn|Grad|Mütze|Krone|Gold|Theo|neun|Ofen|Eiszapfen|Schneebällen|Fahrradhelm|Ofenhocker|fünf|Raketen|Himmel|bunt|Geburtstag|Jacke|Erster|untersten|Ast|Socken|sieben|Wunschzettel|Wort|leer|Verdächtiger|Gesetz|einunddreißig|Einunddreißig|Stufen|Eis|Majestät|Helm|Schneehaufen|Karotte|hundertsechzig|sechs|Plan|Saltos|Lebkuchenherzen|Glühweinstand|Rentier|Geschenkkarton|Dämmerung|Krippe|Weihnachtsmarkt|veränderte|alles|Geschenkpapier|Keksdosen|Buch|Christstollen|Feuerwerk|Anfänger|Stroh|Stadtbibliothek|zweihundertfünfzig|Bibliothek|Jahren|Lunte|Schnüre|grüne|Ampel|Nase|knallrot|Urlaub|rosa|Mondlicht|Schnur|gleich|Küche|Mama|Tee|Sonnhausen|August|Schal|Zug|zwölf|Stunden|elf|Kopf|Rot|Grün|unterscheiden|Fahrt|Metern|Lotta|Tasse|hundertneunundfünfzig|keine|Frohes|Koffer|schönste|hundertdreiundvierzig|Euro|Feuerwerksfabrikant|Band|Profis|Bild|Juli|zweimal|Bart|Badehose)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ===== ayudas de WEIHNACHT =====
const PIs = PI;
function stSet(o = {}) { use('ST'); if (o.night) night(o.fill ?? 40); else if (o.day) day(); else dusk(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function rbSet(o = {}) { use('RB'); if (o.night) night(o.fill ?? 40); else if (o.dusk) dusk(); else day(); sh(o.c ?? V(RBX, 20, 0), o.sh ?? 80); }
function kuSet(o = {}) { use('KU'); inside(o.h ?? 1, o.fill ?? 50, 'fire'); FILL.color.setRGB(1, .86, .68); sh(V(KUX, 0, 0), 26); }
function ziSet(o = {}) { use('ZI'); inside(o.h ?? .8, o.fill ?? 36, 'room'); if (o.night) { hemi.intensity = .5; FILL.intensity = 22; FILL.color.setRGB(.6, .7, 1); } sh(V(ZIX, 0, 0), 26); }
function flSet(o = {}) { use('FL'); inside(1, 45, 'school'); sh(V(FLX, 0, 0), 26); }
function fwSet(o = {}) { use('FW'); o.night ? night() : dusk(); sh(o.c ?? V(FWX, 0, -15), 50); }
function fbSet(o = {}) { use('FB'); summer(); sh(o.c ?? V(FBX, 0, 0), 40); }
function summerSt(o = {}) { use('ST'); summer(); season('s'); sh(o.c ?? V(0, 0, 0), 50); }
// posición local de la Krippe → mundo
const KR = { x: -36, z: 22, ry: PI / 2 - .25 }; const kp = (lx, ly, lz) => { const c = Math.cos(KR.ry), s = Math.sin(KR.ry); return V(KR.x + lx * c + lz * s, ly, KR.z - lx * s + lz * c); };
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
// un objeto en la mano (se coloca después de posar al personaje)
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); }); return o; };
// niño que cuelga su bola en el gran árbol: ángulo a alrededor del árbol (0 = delante, +z), sube el brazo en t0
function hanger(c, a, L, i, o = {}) { const r = o.r ?? 14.4, x = Math.sin(a) * r, z = Math.cos(a) * r; put(c, x, 0, z, a + PI); const up = clamp((L.lt - (o.t0 ?? .15)) / .35);
  actuar(c, 0, [[0, { aRx: lerp(.5, o.hi ?? 2.0, easeOut(up)), aRz: .12, aRe: .3, aLx: .35, aLe: .5, headX: -.3, lean: .05 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: o.mouth ?? 'smile' }); if (o.ball) inHand(o.ball, c, 'R', [0, -.6, 0], o.bs ?? 1); return c; }
// gente alrededor del árbol mirando hacia arriba
function treeCrowd(L, n, from = 0, o = {}) { crowdAt(L, 0, 0, n, o.r0 ?? 17, o.r1 ?? 30, from + 3, { list: o.list ?? KIDS, from, face: V(0, 8, 0), mode: o.mode ?? 'idle', expr: o.expr, gap: o.gap ?? 1.0 }); }
// Papá Noel dormido en el balcón del Rathaus, roncando
function santaSleep(L, o = {}) { lie(santa, BALKP.x, BALKP.y + .9, BALKP.z, o.ry ?? PI / 2, L, { aLx: .3, aRx: 2.4, aRe: 1.4, lLx: .1, lRx: -.1 }); sleepF(santa, L.T); const k = (L.T * .8) % 1; badge3('q', 'Z', hp(santa).add(V(.6 + k * 2, 2 + k * 3, 0)), 1, .6 + k * .4); }
// Zz y notas musicales
const notes = (p, L, n = 3) => { for (let i = 0; i < n; i++) { const k = (L.T * .7 + i / n) % 1; badge3('q', '♪', p.clone().add(V(Math.sin(i * 2 + L.T) * 1.5, k * 4, 0)), 1, .7 + k * .3); } };
// fuegos artificiales: bursts = [[t0, x, y, z, escala, color]]
const _fd = new THREE.Object3D(), _fc = new THREE.Color(); const FWCOL = [0xffd23f, 0xff3a4a, 0x4aff7a, 0x4ac8ff, 0xff7aff, 0xffffff];
function fw(L, bursts, o = {}) { let n = SPARK.count; const r = RNG(o.seed ?? 5);
  for (const [t0, x, y, z, s = 1, ci = 0] of bursts) { const t = L.lt - t0; if (t < 0 || t > 2.4) continue; _fc.setHex(FWCOL[ci % 6]);
    for (let i = 0; i < 110 && n < 900; i++, n++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), v = (13 + r() * 5) * s, k = 1 - Math.exp(-t * 2.4);
      _fd.position.set(x + Math.sin(b) * Math.cos(a) * v * k, y + Math.cos(b) * v * k - 3.5 * t * t, z + Math.sin(b) * Math.sin(a) * v * k); _fd.scale.setScalar(Math.max(.01, 1 - t / 2.4) * 1.1 * s * (.6 + r() * .6)); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
    FWL.intensity = Math.max(FWL.intensity, 900 * Math.max(0, 1 - t * .8)); FWL.color.setHex(FWCOL[ci % 6]); FWL.position.set(x, y, z); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = n > 0; }
// estela de un cohete que sube de a a b entre t0 y t1
function trail(L, a, b, t0, t1) { let n = SPARK.count; const k = clamp((L.lt - t0) / (t1 - t0)); if (L.lt < t0 || k >= 1) return; const p = a.clone().lerp(b, easeOut(k)); _fc.setHex(0xffd890);
  for (let i = 0; i < 30 && n < 900; i++, n++) { const q = i / 30; _fd.position.copy(p).add(V(Math.sin(i * 7.1) * .3, -q * 6, Math.cos(i * 5.3) * .3)); _fd.scale.setScalar((1 - q) * .8); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = true; return p; }
// aliento visible en el frío (vaho) delante de la cara
function breath(c, L, slot = 0) { const h = hp(c), s = c.spec.scale || 1, a = c.root.rotation.y; for (let i = 0; i < 2; i++) { const k = (L.T * .9 + i * .5) % 1, b = BREATH[slot * 2 + i]; b.visible = true; b.position.set(h.x + Math.sin(a) * (1 + k * 2) * s, h.y + (.4 + k * .6) * s, h.z + Math.cos(a) * (1 + k * 2) * s); b.scale.setScalar((.4 + k * 1.2) * s); b.material.opacity = .35 * (1 - k); } }
// lluvia de monedas/€ (2D) para el panadero rico y la fábrica
function coins(L, n = 8, t0 = 0) { for (let i = 0; i < n; i++) { const k = clamp((L.lt - t0 - i * .07) / .5); if (k > 0) badge('gold', '€', W * (.15 + (i * .37) % .7), H * (.08 + (1 - k) * .06) - k * H * .02, k, 1 - clamp((L.lt - t0 - i * .07 - .7) / .3), .7); } }
// regalos que caen y rebotan (física sencilla) sobre el punto c
function giftRain(c, L, t0 = 0, n = 10) { GESCH.slice(0, n).forEach((g, i) => { const r = RNG(i * 11 + 3); const t = L.lt - t0 - i * .06; if (t < 0) return; const x = c.x + (r() - .5) * 6, z = c.z + (r() - .5) * 4, y0 = 12 + r() * 6; let y = y0 - 40 * t * t; if (y < 0) { const tt = Math.sqrt(y0 / 40), o = t - tt; y = Math.max(0, Math.sin(o * 10) * 1.6 * Math.exp(-o * 5)); }
  show(g, x, y, z, i + t * (y > .1 ? 4 : 0), .7 + r() * .5); }); }
// la cámara a la altura de la bola de Theo (rama más baja)
const LOWP = () => wpos(BAUM.LOW.g);
// ===== A: gancho y mundo (0 – 66 s) =====
// 1 «In dieser Stadt hört Weihnachten erst auf,» golpe de zoom sobre el Marktplatz al atardecer: el gran árbol lleno de bolas envueltas, niños colgando las suyas, nieve
shot(0, 'Z', null, L => { stSet(); BAUM.set('wrapped'); hanger(KIDS[0], -.35, L, 0, { t0: .1, ball: GESCH[0], bs: .5 }); hanger(KIDS[1], .3, L, 1, { t0: .35, ball: GESCH[1], bs: .5 }); hanger(lotta, .05, L, 2, { t0: .55, ball: GESCH[2], bs: .45, r: 14 });
  treeCrowd(L, 12, 4, { mode: i => ['wave', 'talk', 'idle', 'cheer'][i % 4] }); cm([0, 14, 58, 0, 12, 0, 52], [0, 11, 46, 0, 10, 0, 48], L.k, easeOut); }, [[.05, 'bells_sleigh', .8], [.4, 'crowd_murmur', .5]]);
// 2 «wenn jedes Kind bereit ist» fila de niños con sus bolas envueltas en la mano, impacientes, dando saltitos
shot(1.25, 'W', null, L => { stSet({ c: V(9, 0, 30) }); for (let i = 0; i < 7; i++) { const c = KIDS[5 + i]; const z = 22 + i * 3.4, x = 9 + Math.sin(i * 1.7) * .9; put(c, x, Math.abs(Math.sin(L.T * 7 + i)) * .3, z, PI + Math.sin(i) * .25); actuar(c, 0, [[0, { aRx: 1.2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); inHand(GESCH[3 + (i % 6)], c, 'R', [0, -.2, .3], .45); }
  cm([16, 6, 14, 9, 4, 32, 40], [14, 6, 12, 9, 4, 32, 38], L.k); }, [[.1, 'footsteps_snow', .7], [.5, 'kids_chatter', .5]]);
// 3 «für das neue Jahr.» el reloj del Rathaus casi a medianoche y fuegos artificiales soñados encima (badge NEUES JAHR)
shot(2.4, 'F', null, L => { stSet({ night: true }); ST.RH.setClock(11, 59 + L.k, .9); fw(L, [[.05, -20, 110, -90, 1.1, 0], [.35, 25, 120, -95, 1, 2], [.6, 0, 100, -85, .9, 1]]);
  cm([30, 26, -30, 0, 58, -80, 50], [28, 26, -34, 0, 60, -80, 46], L.k); badge('gold', 'NEUES JAHR', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.05, 'firework_launch', .7], [.4, 'firework_boom', .8]]);
// 4 «An Heiligabend hängt nämlich jedes Kind» primer plano: manoplas que cuelgan una bola envuelta en una rama
shot(3.72, 'S', null, L => { stSet({ night: true, fill: 30 }); BAUM.set('wrapped'); const c = KIDS[12]; hanger(c, .55, L, 0, { t0: 0, hi: 1.9, ball: GESCH[4], bs: .5 }); const a2 = .55 + .75; cm([Math.sin(a2) * 22, 5, Math.cos(a2) * 22, Math.sin(.55) * 13, 3.8, Math.cos(.55) * 13, 42], [Math.sin(a2) * 20, 5, Math.cos(a2) * 20, Math.sin(.55) * 13, 3.8, Math.cos(.55) * 13, 40], L.k); }, [[.3, 'rustle_branch', .8], [.6, 'bell_tiny', .6]]);
// 5 «eine Kugel an den großen Baum» grúa por el gran árbol hasta la estrella
shot(5.29, 'R', null, L => { stSet({ night: true }); BAUM.set('wrapped'); treeCrowd(L, 10, 13, { mode: 'idle' }); cm([0, 6, 46, 0, 8, 0, 52], [0, 30, 50, 0, 34, 0, 50], L.k); }, [[.1, 'whoosh_up', .6], [.6, 'chime', .6]]);
// 6 «auf dem Marktplatz, eingepackt in Geschenkpapier.» la plaza entera con el árbol lleno de paquetitos; zoom a uno envuelto
shot(6.55, 'Z', null, L => { stSet({ night: true }); BAUM.set('wrapped'); treeCrowd(L, 16, 0, { mode: i => ['walk', 'talk', 'idle', 'wave'][i % 4] }); const b = wpos(BAUM.BALLS[7].g);
  cm([-30, 22, 70, 0, 12, 0, 50], [b.x + 3, b.y + 1, b.z + 7, b.x, b.y, b.z, 40], L.k, easeInOut); }, [[.2, 'paper_rustle', .8], [.8, 'crowd_murmur', .5]]);
// 7 «Grün heißt bereit.» Lotta enseña una bola verde brillante a cámara: BEREIT
shot(8.93, 'C', null, L => { stSet({ night: true, c: V(0, 0, 20) }); BAUM.set('wrapped'); put(lotta, 4, 0, 22, -.2); actuar(lotta, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3 }]], { T: L.T }); grin(lotta, L.T); inHand(KUG[0], lotta, 'R', [.4, -.1, .6], .9);
  onBody(lotta, 13, .25, .08, 40, L.k, 11.5, null, 2.6); badge('green', 'BEREIT', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'sparkle', .8], [.3, 'ding_good', .6]]);
// 8 «Rot heißt nicht bereit.» un niño enseña una bola roja: NICHT BEREIT
shot(9.95, 'F', null, L => { stSet({ night: true, c: V(0, 0, 20) }); BAUM.set('wrapped'); const c = KIDS[6]; put(c, -4, 0, 22, .25); actuar(c, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3, headZ: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); inHand(KUG[1], c, 'R', [.4, -.1, .6], .9);
  onBody(c, 12, -.25, .08, 40, L.k, 10.5, null, 3.4); badge('red', 'NICHT BEREIT', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'buzzer_no', .5], [.3, 'hit_dark', .5]]);
// 9 «Um Mitternacht packt der Bürgermeister» el alcalde con su chistera rompe el papel de una bola bajo el árbol
shot(10.94, 'W', null, L => { stSet({ night: true }); BAUM.set('wrapped', { wrapFrom: 1 }); put(mayor, -2, 0, 14, PI - .3); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: .6, aLx: 1.6, aLe: .9, headX: -.3 }], [.4, { aRx: 1.6, aRz: -.4, aRe: .8, aLx: 1.9, aLe: .5, headX: -.3 }]], { T: L.T }); cara(mayor, L.T, { expr: 'determined' });
  treeCrowd(L, 10, 2, { mode: 'idle', expr: 'worried' }); onBody(mayor, 12, -.6, .2, 42, L.k, 10); }, [[.3, 'paper_tear', 1], [.7, 'paper_rustle', .6]]);
// 10 «alle aus.» el reloj marca las doce; papel volando
shot(12.18, 'I', null, L => { stSet({ night: true }); ST.RH.setClock(0, 0, 1); confetti(V(0, 4, 12), L.t0, L.T, 50, .6); cm([0, 34, -30, 0, 46, -76, 44], [0, 36, -34, 0, 46, -76, 40], L.k); }, [[.05, 'clock_bell', 1], [.4, 'clock_bell', .7]]);
// 11 «Nur wenn jede Kugel grün ist,» el árbol entero verde: zoom lento hacia arriba
shot(13.02, 'S', null, L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 14, 0, { mode: 'cheer' }); cm([10, 4, 40, 0, 14, 0, 50], [8, 6, 34, 0, 16, 0, 48], L.k); badge('green', 'ALLE GRÜN', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'chime', .7], [.6, 'kids_cheer', .5]]);
// 12 «kommt Silvester.» fuegos artificiales sobre los tejados nevados
shot(14.35, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); fw(L, [[0, -30, 70, -40, 1, 3], [.25, 30, 80, -50, 1.1, 0], [.5, 0, 95, -60, 1.2, 4]]); treeCrowd(L, 10, 4, { mode: 'cheer' }); cm([0, 8, 50, 0, 40, -20, 54], [0, 8, 46, 0, 46, -20, 52], L.k); badge('gold', 'SILVESTER', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[0, 'firework_boom', 1], [.4, 'firework_crackle', .8]]);
// 13 «Aber jedes Jahr hängt da eine» zoom lento hacia la rama más baja del árbol (bolas desenvueltas)
shot(15.19, 'C', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 4, b.y + 6, b.z + 22, b.x, b.y + 1, b.z, 46], [b.x + 1.5, b.y + 1, b.z + 7, b.x, b.y + .2, b.z, 40], L.k, easeIn); }, [[.1, 'wind_soft', .6]]);
// 14 «rote.» golpe: la bola roja brilla sola entre las verdes; los niños se giran
shot(16.37, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); }, [[0, 'impact', .8], [.15, 'crowd_gasp', .6]]);
// 15 «Deshalb ist hier seit vier Jahren» la plaza nevada al atardecer, guirnaldas, un cartel con la cuenta de días
shot(16.88, 'W', null, L => { stSet(); BAUM.set('old'); crowdAt(L, 0, 26, 10, 6, 20, 4, { mode: 'walk' }); cm([8, 12, 56, 0, 10, 0, 50], [4, 11, 52, 0, 10, 0, 48], L.k); badge('gold', '4 JAHRE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'wind_soft', .6], [.5, 'bells_sleigh', .5]]);
// 16 «jeden Tag Heiligabend.» la cocina: la familia abre regalos otra vez; el calendario de Adviento lleno de «Immer noch»
shot(18.07, 'R', null, L => { kuSet(); put(mama, KUX - 2, 0, 0, .2); actuar(mama, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1, aRe: 1, headX: .2 }]], { T: L.T }); cara(mama, L.T, { expr: 'tired' }); show(GESCH[0], KUX - 1.5, 0, 2.2, .3, 1.1).LID.rotation.x = -L.k * 1.6;
  put(oma, KUX - 7, 0, -1, .6); cara(oma, L.T, { expr: 'tired' }); actuar(oma, 0, [[0, { aRx: 1.1, aRe: 1.2 }]], { T: L.T }); cm([KUX - 13, 9, 6, KUX - 16.5, 9.4, -3, 40], [KUX - 12, 8, 4, KUX - 16.5, 9.4, -3, 38], L.k); badge('tag', 'HEILIGABEND · TAG 1460', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[.2, 'paper_tear', .8], [.6, 'sigh', .6]]);
// 17 «Das klingt erst mal toll.» Theo y los niños rompen papeles de regalo dando saltos (confeti de papel)
shot(19.34, 'Z', null, L => { kuSet(); [theo, KIDS[2], lotta].forEach((c, i) => { const x = KUX - 4 + i * 4; put(c, x, Math.abs(Math.sin(L.T * 8 + i)) * .5, 2, -.1 + i * .1); actuar(c, 0, [[0, GEST.cheer]], { T: L.T }); laughF(c, L.T + i); });
  confetti(V(KUX, 2, 3), L.t0, L.T, 60, .7); cm([KUX, 6, 14, KUX, 4.6, 2, 44], [KUX, 6, 12, KUX, 4.6, 2, 42], L.k); }, [[.05, 'paper_tear', .9], [.3, 'kids_cheer', .7]]);
// 18 «Jeden Abend Geschenke.» lluvia de regalos que rebotan en la puerta de casa
shot(20.39, 'C', null, L => { stSet({ c: V(0, 0, 50) }); giftRain(V(-30, 0, 50), L, 0, 10); put(KIDS[3], -27, 0, 54, -.4); actuar(KIDS[3], 0, [[0, GEST.cheer]], { T: L.T }); laughF(KIDS[3], L.T); cm([-20, 7, 76, -30, 4, 50, 46], [-22, 7, 72, -30, 4, 50, 44], L.k); }, [[.2, 'box_drop', .8], [.5, 'box_drop', .7]]);
// 19 «Aber nach vier Jahren wird es» un padre arrastra una montaña de regalos por la nieve, agotado
shot(21.29, 'W', null, L => { stSet({ c: V(0, 0, 40) }); const p = ELT[0]; put(p, -6 + L.lt * 1.2, 0, 40, PI / 2); actuar(p, 0, [[0, { ...GEST.push, lean: .5, headX: .3 }]], { T: L.T }); cara(p, L.T, { expr: 'tired', mouth: 'grimace' }); breath(p, L);
  GESCH.slice(0, 7).forEach((g, i) => show(g, -2 + L.lt * 1.2 + (i % 3) * 1.6, Math.floor(i / 3) * 1.5, 40 + (i % 2) - .5, i * .4, 1)); onBody(p, 18, -.9, .12, 40, L.k, 15); }, [[.1, 'drag_snow', .8], [.6, 'grunt', .6]]);
// 20 «zum Problem.» la montaña se derrumba encima del padre
shot(22.6, 'F', 'punch', L => { stSet({ c: V(0, 0, 40) }); const p = ELT[0]; put(p, -4, 0, 40, PI / 2); actuar(p, 0, [[0, GEST.cower]], { T: L.T }); cara(p, L.T, { expr: 'shock', mouth: 'o' }); giftRain(V(-4, 0, 40), L, -.25, 10); cm([4, 5, 52, -4, 3, 40, 42], [3, 5, 50, -4, 3, 40, 40], L.k); }, [[0, 'crash_boxes', .9], [.2, 'oof', .7]]);
// 21 «Der Weihnachtsmann kommt seit 1460 Nächten» Papá Noel cruza la plaza de noche arrastrando el saco, con ojeras
shot(23.16, 'S', null, L => { stSet({ night: true }); walk(santa, L, -18, 30, PI / 2 + .2, 1.4, 0, 'tired'); breath(santa, L); const sack = show(GESCH[9], santa.root.position.x - 2.4, 0, santa.root.position.z, 0, 1.5);
  onBody(santa, 18, -.6, .12, 42, L.k, 16); badge('gold', '1460 NÄCHTE', W / 2, H * .2, clamp((L.lt - .4) / .3)); }, [[.1, 'footsteps_snow', .8], [.5, 'sack_drag', .7]]);
// 22 «hintereinander.» Papá Noel bosteza, una pierna detrás de otra, casi se cae
shot(25.86, 'R', null, L => { stSet({ night: true }); put(santa, -6, 0, 32, .3); actuar(santa, 0, [[0, { ...GEST.slump, aRx: 2.4, aRe: 2.2 }]], { T: L.T }); cara(santa, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); onFace(santa, 7, 0, 0, 40, L.k); }, [[.1, 'yawn', .9]]);
// 23 «Er schläft jetzt auf dem Dach» Papá Noel dormido en el balcón del Rathaus, la nieve cayéndole encima
shot(26.64, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 8, h.y + 6, h.z + 16, h.x, h.y, h.z, 40], [h.x + 7, h.y + 5, h.z + 14, h.x, h.y, h.z, 38], L.k); }, [[.1, 'snore', 1], [.7, 'snore', .7]]);
// 24 «vom Rathaus,» plano general: el Rathaus con su torre, Papá Noel tumbado en el balcón
shot(27.9, 'W', null, L => { stSet({ night: true }); santaSleep(L); cm([-8, 14, 0, -12, 30, -70, 50], [-9, 16, -6, -12, 32, -70, 48], L.k); }, [[.1, 'clock_tick', .6], [.5, 'snore', .6]]);
// 25 «weil er es nicht mehr nach Hause schafft.» se incorpora, mira el poste «NORDPOL 3000 km» y vuelve a caer dormido
shot(28.98, 'C', null, L => { stSet({ night: true }); const up = L.k < .55; if (up) { put(santa, BALKP.x, BALKP.y + .4, BALKP.z, .3); actuar(santa, 0, [[0, { ...GEST.slump, crouch: .4, aRx: 1.4 }]], { T: L.T }); cara(santa, L.T, { expr: 'tired' }); } else santaSleep(L);
  const h = hp(santa); cm([h.x + 3, h.y + 2, h.z + 9, h.x, h.y - .5, h.z, 40], [h.x + 2.5, h.y + 2, h.z + 8, h.x, h.y - .5, h.z, 38], L.k); badge('tag', 'NORDPOL 3000 km', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.2, 'groan', .7], [.75, 'thud_soft', .8]]);
// 26 «Seine Rentiere haben so viele Kekse» tres renos gordísimos comiendo galletas de platos en los portales
shot(30.29, 'S', null, L => { stSet({ c: V(-30, 0, 40) }); REN.forEach((r, i) => { show(r, -38 + i * 10, 0, 44 - i * 2, .3 - i * .2); r.HEAD.rotation.x = .5 + Math.sin(L.T * 6 + i) * .25; }); show(DOSE, -36, 0, 48, 0); show(DOSE2, -26, 0, 45, .5);
  cm([-14, 12, 78, -28, 4, 44, 46], [-16, 11, 74, -28, 4, 44, 44], L.k); }, [[.1, 'crunch', .9], [.5, 'munch', .8]]);
// 27 «gefressen, dass sie nicht mehr fliegen» un reno da saltitos con las patas, no despega
shot(31.82, 'Z', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const j = Math.abs(Math.sin(L.lt * 7)) * 1.2; show(r, -30, j, 42, .4); r.HEAD.rotation.x = -.3; cm([-18, 8, 66, -30, 5, 42, 46], [-19, 8, 63, -30, 5, 42, 44], L.k); }, [[.1, 'boing', .6], [.5, 'thud_soft', .8]]);
// 28 «können.» el reno se desploma en la nieve (polvo de nieve)
shot(33.0, 'F', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const k = clamp(L.lt / .3); show(r, -30, 0, 42, .4); r.rotation.z = lerp(0, 1.3, easeIn(k)); r.position.y = -k * 1.2; dust(V(-30, 0, 42), L.t0 + .25, L.T, 10, 1.4); cm([-20, 6, 60, -30, 3, 42, 44], [-20.5, 6, 58, -30, 3, 42, 42], L.k); }, [[.25, 'thud', 1], [.4, 'snow_poof', .8]]);
// 29 «Deshalb zieht jetzt ein Traktor» el tractor verde arrastra el trineo de Papá Noel por la plaza
shot(33.34, 'W', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-26, 0, L.k), 0, 38, PI / 2); cm([12, 9, 66, -8, 4, 38, 48], [14, 9, 62, -2, 4, 38, 46], L.k); }, [[.05, 'tractor', 1], [.5, 'bells_sleigh', .6]]);
// 30 «den Schlitten.» de cerca: el trineo rojo y oro lleno de regalos, la cuerda tensa
shot(34.7, 'C', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-4, 4, L.k), 0, 38, PI / 2); cm([-2, 7, 52, 0, 4, 38, 42], [2, 7, 51, 4, 4, 38, 40], L.k); }, [[.1, 'sled_slide', .8], [.4, 'tractor', .6]]);
// 31 «Nur der Lebkuchenbäcker ist reich geworden.» el panadero cuenta billetes en su puesto; lluvia de €
shot(35.15, 'Z', null, L => { stSet({ c: V(40, 0, 0) }); const p = V(40, 0, -2).add(V(-6, 0, -2)); put(baecker, 35.6, 0, -4.2, -PI / 2 - .2); actuar(baecker, 0, [[0, { aRx: 1.3, aRe: 1.4, aLx: 1.2, aLe: 1.3, headX: .25 }]], { T: L.T }); grin(baecker, L.T); coins(L, 9, .2);
  onBody(baecker, 10, 0, .1, 42, L.k, 8.5); }, [[.2, 'coins', .9], [.6, 'cash_register', .7]]);
// 32 «Er hat zwei Häuser» dos casas de entramado con un cartel BÄCKER y un «2»
shot(36.91, 'S', null, L => { stSet(); const hh = ST.H; cm([30, 10, 30, 62, 12, 10, 48], [28, 10, 26, 62, 12, 6, 46], L.k); badge('gold', '2 HÄUSER', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'ding_reveal', .7]]);
// 33 «und einen Pferdeschlitten.» el trineo azul con caballo blanco pasa deslizándose
shot(38.07, 'W', null, L => { stSet({ c: V(0, 0, 36) }); show(PSCHL, lerp(22, 6, L.k), 0, 36, -PI / 2); put(baecker, PSCHL.position.x, 3.2, 36, -PI / 2); actuar(baecker, 0, [[0, { ...sitPose(), aRx: 2.4, aRz: .3 }]], { T: L.T, weight: false }); grin(baecker, L.T); baecker.blob.visible = false;
  cm([16, 8, 62, 14, 4, 36, 46], [10, 8, 60, 8, 4, 36, 44], L.k); }, [[.05, 'bells_sleigh', 1], [.3, 'horse_trot', .7]]);
// 34 «Der Schlitten heißt „Danke“.» la placa DANKE; el panadero guiña
shot(38.86, 'C', null, L => { stSet({ c: V(0, 0, 36) }); show(PSCHL, 6, 0, 36, -PI / 2); const p = V(6 - 3.6, 2.4, 36); cm([p.x - 5, 3.2, p.z + 3, p.x, 2.4, p.z, 38], [p.x - 4.4, 3, p.z + 2.6, p.x, 2.4, p.z, 36], L.k); }, [[.2, 'ding_good', .6], [.5, 'bell_tiny', .5]]);
// 35 «Die Tannenbäume tragen seit vier Jahren» abetos de la plaza cargados de bolas, la nieve encima
shot(40.12, 'R', null, L => { stSet(); cm([-30, 9, 6, -50, 8, 0, 46], [-32, 9, 4, -50, 9, 0, 44], L.k); badge('gold', '4 JAHRE', W / 2, H * .2, clamp((L.lt - .4) / .3)); }, [[.1, 'wind_soft', .7], [.5, 'branch_creak', .7]]);
// 36 «ihren Schmuck.» primer plano de una rama vencida: una bola se suelta y cae
shot(41.8, 'Z', null, L => { stSet(); const k = clamp((L.lt - .2) / .5); show(KUG[2], -46.5, lerp(9, .6, easeIn(k)), 4, 0, 1.2); cm([-42, 8, 12, -47, 6, 2, 40], [-43, 7, 10, -47, 5, 2, 38], L.k); }, [[.2, 'branch_creak', .8], [.65, 'glass_clink', .7]]);
// 37 «Sie hängen schon ganz schief.» la fila de abetos torcidos; uno cruje y se inclina más
shot(42.53, 'S', null, L => { stSet(); SCHIEF[0].children[0].rotation.z = .16 + Math.sin(L.lt * 3) * .03 + L.k * .06; cm([-28, 8, -2, -50, 7, 0, 48], [-30, 8, -3, -50, 7, 0, 46], L.k); }, [[.3, 'wood_creak', .9]]);
// 38 «Im Radio läuft „Stille Nacht“» la radio de la cocina con notas que salen
shot(43.79, 'C', null, L => { kuSet(); notes(V(KUX + 9, 9, -10.5), L, 4); cm([KUX + 6, 9, -3, KUX + 9, 7.4, -11, 40], [KUX + 6.6, 8.6, -4.6, KUX + 9, 7.4, -11, 38], L.k); badge('tag', '♪ STILLE NACHT ♪', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.05, 'radio_music', .8]]);
// 39 «zum zehntausendsten Mal.» Theo se tapa las orejas con las manos bajo el casco: 10.000
shot(45.2, 'Z', 'punch', L => { kuSet(); put(theo, KUX + 6, 0, -5, .3); actuar(theo, 0, [[0, GEST.hands_head]], { T: L.T }); cara(theo, L.T, { expr: 'angry', mouth: 'grimace' }); notes(V(KUX + 9, 9, -10.5), L, 3); onFace(theo, 5, 0, 0, 40, L.k); badge('red', '10.000×', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.2, 'radio_music', .6]]);
// 40 «Meine Oma summt es sogar» la Oma teje en su sillón, tarareando (notas)
shot(46.15, 'W', null, L => { kuSet(); sit(oma, KUX - 8, 2.6, 2, .5, L, { aLx: .9, aRx: .9, aLe: 1.4 + Math.sin(L.T * 8) * .1, aRe: 1.4 - Math.sin(L.T * 8) * .1, headZ: Math.sin(L.T * 2) * .1 }); cara(oma, L.T, { expr: 'happy', mouth: Math.sin(L.T * 4) > 0 ? 'o' : 'smile' }); notes(hp(oma).add(V(0, 1, 0)), L, 3); onFace(oma, 7, -.5, 0, 40, L.k); }, [[.1, 'humming', .9]]);
// 41 «im Schlaf.» la Oma dormida, cabeza caída, sigue tarareando
shot(47.39, 'C', null, L => { kuSet({ h: .7 }); sit(oma, KUX - 8, 2.6, 2, .5, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2, headX: .5, headZ: .2 }); sleepF(oma, L.T); notes(hp(oma).add(V(0, 1, 0)), L, 2); badge3('q', 'Z', hp(oma).add(V(1, 2.4, 0)), 1, .7); onFace(oma, 6, 0, .5, 40, L.k); }, [[.1, 'snore_soft', .8], [.4, 'humming', .6]]);
// 42 «Und weil nie Silvester war,» la Feuerwerksfabrik al atardecer, nieve en el tejado
shot(47.97, 'R', null, L => { fwSet(); cm([FWX - 30, 10, 50, FWX, 14, -20, 50], [FWX - 24, 10, 44, FWX, 14, -20, 48], L.k); }, [[.1, 'wind_howl', .6]]);
// 43 «hat die Feuerwerksfabrik seit vier Jahren keine» el fabricante sentado en una caja, triste, apoyando la barbilla
shot(49.15, 'Z', null, L => { fwSet(); sit(fabrikant, FWX + 3, 1.6, -17, 0, L, { ...GEST.think }); cara(fabrikant, L.T, { expr: 'sad' }); onBody(fabrikant, 14, .3, .1, 42, L.k, 12, null, 1.4); }, [[.2, 'sigh', .8]]);
// 44 «einzige Rakete verkauft.» cartel «SEIT 4 JAHREN: 0 VERKAUFT»; badge 0
shot(50.8, 'F', 'punch', L => { fwSet(); cm([FWX, 15, -8, FWX, 15, -20, 40], [FWX, 15, -9, FWX, 15, -20, 38], L.k); badge('red', '0', W / 2, H * .6, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.2, 'cash_empty', .7]]);
// 45 «Die Kisten stapeln sich bis unters Dach.» grúa por las cajas de RAKETEN hasta el techo
shot(52.15, 'S', null, L => { fwSet(); cm([FWX + 2, 2, -6, FWX, 4, -21, 44], [FWX + 1, 14, -9, FWX, 13, -21, 46], L.k); }, [[.2, 'box_creak', .8], [.7, 'wood_creak', .6]]);
// 46 «Die Kleinen nehmen ihre Kugel einfach» una niña pequeña delante de las dos cajas, mirando a los mayores
shot(53.78, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[20]; put(c, 9, 0, 19.5, PI); heightTo(c, .7); actuar(c, 0, [[0, { headY: Math.sin(L.T * 2) * .6, aRx: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'confused' }); cm([16, 4, 28, 9, 2.4, 16, 42], [15, 4, 26, 9, 2.4, 16, 40], L.k); }, [[.2, 'footsteps_snow', .6]]);
// 47 «aus der Kiste, aus der die» un niño mayor coge de la caja verde; la pequeña lo copia
shot(55.11, 'W', null, L => { stSet({ c: V(9, 0, 15) }); const big = KIDS[9], sm = KIDS[20]; put(big, 12.4, 0, 18.4, PI); actuar(big, 0, [[0, GEST.reach]], { T: L.T }); cara(big, L.T, { expr: 'happy' }); put(sm, 10.6, 0, 19.6, PI - .4); heightTo(sm, .7); actuar(sm, 0, [[0, { aRx: .3 }], [.5, GEST.reach]], { T: L.T }); cara(sm, L.T, { expr: 'happy' });
  cm([5, 5, 26, 11, 2.4, 16, 42], [6, 5, 24, 11, 2.4, 16, 40], L.k); }, [[.2, 'glass_clink', .6], [.6, 'glass_clink', .5]]);
// 48 «Großen nehmen.» los dos con la bola verde en alto, contentos
shot(56.18, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const big = KIDS[9], sm = KIDS[20]; put(big, 11, 0, 22, .2); put(sm, 7.6, 0, 22.4, -.2); heightTo(sm, .7); [big, sm].forEach((c, i) => { actuar(c, 0, [[0, { aRx: 2.4, aRe: .3 }]], { T: L.T }); grin(c, L.T + i); inHand(KUG[i ? 2 : 0], c, 'R', [0, .3, 0], 1.1); });
  cm([9.4, 6, 36, 9.4, 3.6, 22, 44], [9.4, 6, 34, 9.4, 3.6, 22, 42], L.k); }, [[.1, 'sparkle', .6]]);
// 49 «Aber das Seltsamste steht direkt neben» zoom lento rodeando el árbol
shot(56.82, 'R', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const a = lerp(.9, .2, L.k); cm([Math.sin(a) * 34, 8, Math.cos(a) * 34, -6, 7, 4, 46], [Math.sin(a) * 30, 7, Math.cos(a) * 30, -12, 7, 8, 44], L.k, easeIn); }, [[.1, 'wind_soft', .7]]);
// 50 «dem Baum.» aparece una figura blanca y alta detrás del árbol: el muñeco de nieve
shot(58.31, 'Z', 'punch', L => { stSet({ night: true }); cm([-10, 7, 30, -15, 7, 9, 44], [-11, 7, 27, -15, 7, 9, 42], L.k); }, [[0, 'impact', .7]]);
// 51 «Die Kinder haben einen Schneemann gebaut:» niños rodando bolas de nieve gigantes y apilándolas
shot(58.73, 'W', null, L => { stSet({ c: V(-15, 0, 9) }); for (let i = 0; i < 3; i++) { const c = KIDS[22 + i]; put(c, -20 + i * 5, 0, 18 + (i % 2) * 2, PI - .2 + i * .2); actuar(c, 0, [[0, { ...GEST.push, lean: .4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([-6, 9, 36, -15, 6, 9, 46], [-8, 9, 32, -15, 6, 9, 44], L.k); }, [[.1, 'snow_crunch', .9], [.5, 'kids_laugh', .6]]);
// 52 «das unbekannte Kind.» el cartel DAS UNBEKANNTE KIND al pie del muñeco
shot(60.43, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-13, 5, 30, -15, 5, 11, 44], [-13.5, 5, 28, -15, 5, 11, 42], L.k); }, [[.2, 'ding_reveal', .7]]);
// 53 «Das Kind, das jedes Jahr die» desde abajo, el muñeco enorme y sin cara contra el cielo nocturno
shot(61.51, 'S', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-12, 1, 22, -15, 9, 9, 50], [-13, 1, 20, -15, 10, 9, 48], L.k); }, [[.2, 'wind_howl', .6]]);
// 54 «rote Kugel aufhängt.» una mano enguantada (de alguien) cuelga una bola roja de la rama-brazo del muñeco
shot(62.7, 'Z', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); const k = clamp(L.lt / .6); show(KUG[1], lerp(-12.2, -11.8, k), lerp(9.8, 8.4, easeOut(k)), 9.6, 0, 1.1); cm([-8, 9, 18, -12, 8.6, 9, 40], [-9, 9, 16, -12, 8.6, 9, 38], L.k); }, [[.3, 'glass_clink', .8], [.6, 'bell_tiny', .5]]);
// 55 «Keiner weiß, wer es ist.» niños alrededor del muñeco encogiéndose de hombros
shot(63.78, 'W', null, L => { stSet({ c: V(-15, 0, 9) }); crowdAt(L, -15, 9, 8, 8, 12, 9, { list: KIDS, from: 14, mode: 'idle', face: V(-15, 8, 9), full: false, gap: 1.6 }); POST.push(() => KIDS.forEach((c, i) => { if (c.root.visible) actuar(c, 0, [[0, GEST.shrug]], { T: L.T }); }));
  cm([-15, 9, 34, -15, 6, 9, 46], [-15, 9, 31, -15, 6, 9, 44], L.k); }, [[.2, 'hmm', .6], [.6, 'kids_murmur', .5]]);
// 56 «Deshalb hat er kein Gesicht.» zoom lento a la cabeza lisa y blanca del muñeco
shot(64.99, 'C', 'slow', L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.4, 22, -15, 10.9, 9, 40], [-15, 11, 13.8, -15, 10.9, 9, 34], L.k, easeIn); }, [[.1, 'wind_howl', .6]]);
// ===== B: Jonte, Theo, el sueño de Silvester, el ritual (66 – 126 s) =====
const SBALL = P_(sphere(.55, SNOW, scene, 0, 0, 0, 12, 10));
const sepia = (k = .55) => { grade.uniforms.sepia.value = k; grade.uniforms.vig.value = .55; };
const dream = () => { TINT = 'rgba(140,90,255,.10)'; grade.uniforms.vig.value = .5; };
// Jonte en la cima del Rodelberg junto a la Schanze
const TOP = () => V(RBX, RB.hgt(-58) + 3.6, -64);
// 57 «Und dann ist da Jonte Graf.» Jonte en lo alto de la Schanze, corona brillando, bufanda al viento; zoom
shot(66.16, 'Z', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.1 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); breath(jonte, L);
  onBody(jonte, 26, .2, .15, 44, L.k, 16); }, [[.05, 'wind_howl', .8], [.4, 'crown_shine', .6]]);
// 58 «Er ist zwölf.» primer plano: Jonte levanta la barbilla; 12
shot(67.43, 'C', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, .2); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); onFace(jonte, 6, 0, 0, 40, L.k); badge('gold', '12', W * .78, H * .3, clamp(L.lt / .25)); }, [[.1, 'ding_reveal', .6]]);
// 59 «Er ist der König vom Rodelberg.» niños al pie de la colina le hacen reverencias; él arriba con los brazos en jarras
shot(68.17, 'W', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, { aLx: .4, aLz: .9, aLe: 1.8, aRx: .4, aRz: .9, aRe: 1.8 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' });
  for (let i = 0; i < 8; i++) { const c = KIDS[i]; put(c, RBX - 12 + i * 3.4, RB.hgt(10), 10 + (i % 2) * 3, PI); actuar(c, 0, [[0, { lean: .5 + Math.sin(L.T * 3 + i) * .15, headX: .3, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([RBX + 10, 8, 30, RBX, 20, -40, 52], [RBX + 8, 9, 26, RBX, 22, -40, 50], L.k); badge('gold', 'KÖNIG', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'crowd_ooh', .6], [.6, 'fanfare', .5]]);
// 60 «Er schafft einen Dreifachsalto mit dem» Jonte sale de la Schanze en trineo y gira en el aire
function salto(L, t0, ph0 = 0) { const t = L.lt - t0 + ph0, z0 = -50, v = 14; const z = z0 + v * t, y = RB.hgt(-52) + 4 + 9 * t - 6 * t * t; const ang = clamp(t / 1.5) * PI * 2 * 3;
  put(jonte, RBX, y, z, 0); jonte.root.rotation.order = 'YXZ'; jonte.root.rotation.x = -ang; actuar(jonte, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .3 }]], { T: L.T, weight: false }); cara(jonte, L.T, { expr: 'joy', mouth: 'open_smile' }); jonte.blob.visible = false;
  POST.push(() => { jonte.root.updateMatrixWorld(true); const q = jonte.root.localToWorld(V(0, .3, 0)); SLED.visible = true; SLED.position.copy(q); SLED.rotation.set(-ang, 0, 0, 'YXZ'); }); return V(RBX, y, z); }
shot(69.53, 'S', null, L => { rbSet(); const p = salto(L, 0, .1); cm([RBX + 26, p.y + 2, -30, RBX, p.y + 1, p.z, 48], [RBX + 22, p.y + 4, -22, RBX, p.y + 1, p.z, 46], L.k); }, [[.05, 'sled_slide', .9], [.4, 'whoosh_up', .8]]);
// 61 «Schlitten über die Schanze,» en lo más alto del salto: la gente abajo grita
shot(71.1, 'R', null, L => { rbSet(); const p = salto(L, 0, .7); crowdAt(L, RBX, 30, 12, 6, 16, 4, { mode: 'cheer', face: p }); cm([RBX - 14, p.y - 6, p.z + 30, RBX, p.y, p.z, 52], [RBX - 12, p.y - 4, p.z + 26, RBX, p.y, p.z, 50], L.k); }, [[.1, 'crowd_cheer', .8], [.5, 'whoosh', .7]]);
// 62 «und trotz minus zehn Grad» termómetro de un poste a −10 °C, cristales de hielo
shot(72.5, 'F', null, L => { rbSet({ c: V(RBX + 16, 0, 44) }); cm([RBX + 10, 6, 56, RBX + 16, 5, 44, 42], [RBX + 11, 6, 54, RBX + 16, 5, 44, 40], L.k); badge('cyan', '−10 °C', W / 2, H * .3, clamp(L.lt / .25)); }, [[.05, 'wind_howl', .8], [.3, 'ice_crack', .6]]);
// 63 «hat ihn niemand je mit Mütze gesehen.» Jonte aterriza, pelo al viento, sin gorro; a su lado niños con gorros de lana
shot(74.12, 'Z', null, L => { rbSet(); put(jonte, RBX, RB.hgt(30), 30, .3); actuar(jonte, 0, [[0, { aLx: 2.4, aLz: .4, aRx: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'joy' }); breath(jonte, L);
  [KIDS[0], KIDS[2], KIDS[5]].forEach((c, i) => { put(c, RBX - 4 + i * 4 + (i > 0 ? 4 : 0), RB.hgt(34), 34, -.2 + i * .2); actuar(c, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, aLz: -.4, aRz: -.4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'worried' }); shiver(L.T); });
  onBody(jonte, 16, .2, .12, 42, L.k, 13); badge('red', 'KEINE MÜTZE', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.05, 'land_snow', .9], [.4, 'teeth_chatter', .6]]);
// 64 «Und er ist das einzige Kind» todos los niños con gorros, y en medio uno con corona
shot(75.16, 'W', null, L => { stSet({ day: true, c: V(0, 0, 30) }); crowdAt(L, 0, 30, 14, 5, 12, 2, { mode: 'idle', full: true, avoid: [[0, 30]] }); put(jonte, 0, 0, 30, 0); cara(jonte, L.T, { expr: 'smug' }); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T });
  cm([0, 22, 50, 0, 2, 30, 46], [0, 20, 46, 0, 2, 30, 44], L.k); }, [[.2, 'crowd_murmur', .6]]);
// 65 «mit einer Krone.» la corona de cerca, destello
shot(75.99, 'C', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(jonte, 0, 0, 30, 0); cara(jonte, L.T, { expr: 'smug' }); const h = hp(jonte); cm([h.x, h.y + 2.4, h.z + 4, h.x, h.y + 1.7, h.z, 38], [h.x, h.y + 2.2, h.z + 3.4, h.x, h.y + 1.7, h.z, 36], L.k); grade.uniforms.flash.value = Math.max(0, .5 - L.lt) * .6; }, [[.05, 'sparkle', .9]]);
// 66 «Aus echtem Gold.» Jonte se quita la corona y la hace brillar al sol, GOLD
shot(76.64, 'F', null, L => { stSet({ day: true, c: V(0, 0, 30) }); jonte.props.crown.visible = false; put(jonte, 0, 0, 30, 0); actuar(jonte, 0, [[0, { aRx: 2.2, aRe: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); inHand(KRONE, jonte, 'R', [0, .5, .3], 1.3); KRONE.rotation.y = L.T * 2;
  onBody(jonte, 11, 0, .1, 40, L.k, 9, null, 4.4); badge('gold', 'ECHTES GOLD', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.05, 'coin_ring', .9]]);
// 67 «Die lag im allerersten Geschenk vom» recuerdo (sepia): Jonte pequeño abre un regalo en un salón con árbol
shot(77.66, 'B', null, L => { kuSet(); sepia(); jonte.root.scale.setScalar(.66); put(jonte, KUX, 0, 2, 0); jonte.root.scale.setScalar(.62); jonte.props.crown.visible = false; actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .9, aRe: .9, lean: .2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock', mouth: 'o' });
  const g = show(GESCH[0], KUX, 0, 4.2, 0, 1.2); g.LID.rotation.x = -clamp(L.lt / .5) * 1.8; show(KRONE, KUX, 1.6 + clamp(L.lt / .6) * .6, 4.2, L.T, 1.1); cm([KUX + 3, 4, 12, KUX, 2.4, 3, 42], [KUX + 2.6, 4, 11, KUX, 2.4, 3, 40], L.k); }, [[.1, 'paper_tear', .9], [.5, 'magic_chime', .7]]);
// 68 «allerersten Heiligabend.» el pequeño Jonte se pone la corona: le queda grande
shot(79.02, 'C', null, L => { kuSet(); sepia(); put(jonte, KUX, 0, 2, 0); jonte.root.scale.setScalar(.62); const k = clamp(L.lt / .5); jonte.props.crown.position.y = 1.4 + (1 - k) * 1.2; jonte.props.crown.scale.setScalar(1.25); actuar(jonte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); grin(jonte, L.T);
  POST.push(() => { jonte.props.crown.position.y = 1.4; jonte.props.crown.scale.setScalar(1); }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.3, 'magic_chime', .6], [.6, 'kid_giggle', .6]]);
// 69 «Und dann bin da ich.» la cocina: Theo con su casco rosa al lado del horno; se gira a cámara
shot(80.38, 'W', null, L => { kuSet(); put(theo, KUX + 3, 0, -6, lerp(1.2, .1, easeOut(clamp(L.lt / .5)))); actuar(theo, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'smile' }); onBody(theo, 12, 0, .1, 42, L.k, 10); }, [[.1, 'footstep_wood', .6]]);
// 70 «Ich bin schlecht im Winter.» Theo resbala en el hielo delante de su casa y cae sentado
shot(81.37, 'F', null, L => { stSet({ day: true, c: V(-20, 0, 50) }); const k = clamp(L.lt / .6); put(theo, -20 + k * 1.5, 0, 50, PI / 2); if (k < .5) actuar(theo, 0, [[0, { ...GEST.recoil, lLx: -.8, lRx: .6 }]], { T: L.T }); else { theo.root.position.y = -.9; actuar(theo, 0, [[0, { ...sitPose(), aLx: .6, aRx: .6, aLz: .8, aRz: .8 }]], { T: L.T }); }
  cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(-19, 0, 50), L.t0 + .35, L.T, 8, .8); onBody(theo, 13, -.6, .12, 42, L.k, 11); }, [[.2, 'slip', .9], [.4, 'thud', .9]]);
// 71 «Ich bin Theo, neun Jahre alt.» Theo saluda tímido: THEO, 9
shot(82.64, 'C', null, L => { kuSet(); put(theo, KUX, 0, -2, 0); actuar(theo, 0, [[0, 'wave']], { T: L.T }); cara(theo, L.T, { expr: 'smile', mouth: 'smile' }); onBody(theo, 10, 0, .1, 40, L.k, 8.6, null, 3.8); badge('tag', 'THEO, 9', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'ding', .5]]);
// 72 «Ich friere sogar neben dem Ofen.» Theo tiritando abrazado a sí mismo junto al horno encendido
shot(84.23, 'Z', null, L => { kuSet(); put(theo, KUX - 9.5, 0, -9, .35); actuar(theo, 0, [[0, GEST.hug_self]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); onBody(theo, 11, .3, .12, 42, L.k, 9); }, [[.1, 'teeth_chatter', .9], [.5, 'fire_crackle', .6]]);
// 73 «Ich habe Angst vor Eiszapfen, vor» Theo bajo el alero del puesto: carámbanos afilados encima
shot(85.82, 'S', null, L => { stSet({ day: true, c: V(32, 0, 20) }); put(theo, 27.5, 0, 24, .9); actuar(theo, 0, [[0, GEST.cower]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' });
  ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, 7.2, 23 + i * .3, 0, 1.2)); cm([20, 4, 30, 27, 6, 23, 44], [21, 4, 29, 27, 6, 23, 42], L.k); }, [[.2, 'ice_creak', .8]]);
// 74 «Schneebällen» una bola de nieve se estrella en el casco de Theo
shot(87.2, 'C', 'punch', L => { stSet({ day: true, c: V(0, 0, 40) }); put(theo, 0, 0, 40, .4); const k = clamp(L.lt / .25); actuar(theo, 0, [[0, {}], [.22, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: k < 1 ? 'neutral' : 'shock', mouth: 'o' });
  if (k < 1) show(SBALL, lerp(10, .2, k), lerp(5, 5.6, k), lerp(44, 40, k)); else dust(hp(theo).add(V(0, 1, 0)), L.t0 + .25, L.T, 10, .5); onFace(theo, 7, 0, .8, 40, L.k); }, [[.22, 'snowball_hit', 1]]);
// 75 «und vor dem Rodelberg.» Theo, pequeñito al pie de la colina enorme, traga saliva
shot(87.88, 'R', null, L => { rbSet(); put(theo, RBX, RB.hgt(40), 40, PI); actuar(theo, 0, [[0, { headX: -.5, aLx: .2, aRx: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' }); cm([RBX + 4, 3, 54, RBX, 20, -30, 54], [RBX + 3, 3, 52, RBX, 24, -40, 52], L.k); }, [[.3, 'gulp', .8]]);
// 76 «Deshalb trage ich meinen Fahrradhelm auch» Theo abrocha la correa del casco delante del espejo
shot(88.64, 'W', null, L => { ziSet(); put(theo, ZIX + 8, 0, 2, -.4); actuar(theo, 0, [[0, { aLx: 2.3, aLe: 2.2, aRx: 2.3, aRe: 2.2, aLz: -.1, aRz: -.1, headX: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 6, 0, .3, 40, L.k); }, [[.3, 'buckle_click', 1]]);
// 77 «im Haus.» Theo cenando con el casco puesto; mamá lo mira
shot(90.12, 'C', null, L => { kuSet(); sit(theo, KUX - 1.5, 3, 3, PI, L, { aRx: 1.2, aRe: 1.4 }); cara(theo, L.T, { expr: 'happy', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' }); put(mama, KUX + 4, 0, -3, -.6); cara(mama, L.T, { expr: 'tired' }); actuar(mama, 0, [[0, { aRx: 1.2, aRe: 1.4 }]], { T: L.T }); inHand(TASSE, mama, 'R', [0, -.2, .2], 1);
  cm([KUX - 1, 7, -6, KUX - 1, 4.4, 3, 42], [KUX - 1, 7, -5, KUX - 1, 4.4, 3, 40], L.k); }, [[.1, 'cutlery', .8]]);
// 78 «Denn ein Eiszapfen kann jederzeit vom» un carámbano se suelta del alero (cámara desde abajo)
shot(90.52, 'S', null, L => { stSet({ day: true, c: V(32, 0, 20) }); const k = clamp((L.lt - .7) / .4); ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, i === 1 ? lerp(7.2, 1.4, easeIn(k)) : 7.2, 23 + i * .3, 0, 1.2)); cm([24, 1.4, 30, 27.9, 6, 23.3, 46], [24.4, 1.4, 29.4, 27.9, 6, 23.3, 44], L.k); }, [[.6, 'ice_crack', 1]]);
// 79 «Dach fallen.» se estrella a un paso de Theo, que da un salto
shot(92.18, 'F', 'punch', L => { stSet({ day: true, c: V(32, 0, 20) }); put(theo, 26, 0, 24.6, .7); saltar(theo, L.lt, 0, { h: 1.6, dur: .4 }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(27.9, .3, 23.3), L.t0, L.T, 12, .7); cm([20, 4, 34, 26.5, 3, 24, 44], [20.5, 4, 33, 26.5, 3, 24, 42], L.k); }, [[0, 'ice_shatter', 1], [.1, 'gasp', .8]]);
// 80 «Die Kinder nennen mich „Ofenhocker“.» niños en la calle señalan a Theo, que mira desde la ventana; bocadillo OFENHOCKER
shot(92.78, 'W', null, L => { stSet({ day: true, c: V(0, 0, 50) }); crowdAt(L, 0, 46, 6, 3, 8, 7, { mode: i => i % 2 ? 'point' : 'cheer', face: V(0, 4, 58), from: 6 }); put(theo, 0, 0, 56, PI); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, GEST.slump]], { T: L.T });
  cm([6, 8, 30, 0, 4, 52, 46], [5, 8, 32, 0, 4, 52, 44], L.k); bubble(KIDS[6], 'OFENHOCKER!', clamp((L.lt - .2) / .3)); }, [[.1, 'kids_laugh', .9], [.5, 'kids_tease', .6]]);
// 81 «Ich war fünf, als Weihnachten anfing.» recuerdo: Theo pequeño (5) cuelga su primera bola en la rama más baja
shot(94.53, 'B', null, L => { stSet({ night: true }); sepia(); BAUM.set('old'); put(theo, -2.4, 0, 13.4, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 2.2, aRe: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  const b = LOWP(); cm([b.x + 5, 4, b.z + 9, b.x, 3, b.z + 1, 42], [b.x + 4.4, 4, b.z + 8, b.x, 3, b.z + 1, 40], L.k); badge('tag', '5 JAHRE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'music_box', .8]]);
// 82 «Deshalb kann ich mich an kein» Theo mira un calendario de pared: la hoja de DEZEMBER pegada, 31 tachado
shot(96.16, 'Z', null, L => { ziSet(); put(theo, ZIX + 2, 0, -4, PI); actuar(theo, 0, [[0, { headX: -.1, aRx: 1.1, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); cm([ZIX + 6, 7, 6, ZIX + 1, 6, -9, 42], [ZIX + 5, 7, 4, ZIX + 1, 6, -9, 40], L.k); badge('red', '31.12. ?', W / 2, H * .22, clamp((L.lt - .2) / .3)); }, [[.2, 'paper_flip', .7]]);
// 83 «einziges Silvester erinnern.» Theo se rasca el casco, interrogación
shot(97.12, 'C', null, L => { ziSet(); put(theo, ZIX + 2, 0, -4, .2); actuar(theo, 0, [[0, GEST.think]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 6, 0, 0, 40, L.k); badge('q', '?', W * .74, H * .24, clamp((L.lt - .2) / .3)); }, [[.3, 'hmm', .8]]);
// 84 «Angeblich gibt es da Raketen, die» sueño: cohetes despegando de la plaza dejando estelas
shot(98.46, 'R', null, L => { stSet({ night: true }); dream(); BAUM.set('green'); for (let i = 0; i < 4; i++) trail(L, V(-30 + i * 20, 2, -20 - i * 6), V(-30 + i * 20 + 4, 70, -30 - i * 6), .1 + i * .18, .9 + i * .18); cm([0, 6, 50, 0, 30, -20, 54], [0, 6, 46, 0, 36, -20, 52], L.k); }, [[.1, 'firework_launch', 1], [.4, 'firework_launch', .8]]);
// 85 «den ganzen Himmel bunt machen.» el cielo entero lleno de fuegos de colores
shot(99.88, 'Z', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -40, 90, -60, 1.2, 0], [.1, 30, 100, -70, 1.3, 1], [.3, 0, 120, -80, 1.4, 2], [.45, -20, 80, -40, 1, 3], [.6, 40, 85, -50, 1.1, 4]]); cm([0, 10, 40, 0, 70, -60, 58], [0, 10, 36, 0, 74, -60, 56], L.k); }, [[0, 'firework_boom', 1], [.3, 'firework_crackle', .9]]);
// 86 «Um Mitternacht umarmen sich alle.» bajo los fuegos, la gente se abraza (parejas y niños)
shot(101.25, 'W', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); fw(L, [[0, -10, 80, -40, 1, 4], [.5, 20, 90, -50, 1, 0]]); for (let i = 0; i < 5; i++) { const a = KIDS[i * 2], b = ELT[i]; const x = -12 + i * 6, z = 30 + (i % 2) * 4; put(a, x - .7, 0, z, PI / 2); put(b, x + .9, 0, z, -PI / 2);
  for (const c of [a, b]) { actuar(c, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.6, aRz: -.6, aLe: .8, aRe: .8, lean: .15 }]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); } } cm([0, 8, 54, 0, 4, 30, 46], [0, 8, 50, 0, 4, 30, 44], L.k); }, [[.1, 'crowd_cheer', .8], [.5, 'firework_boom', .6]]);
// 87 «Und dann fängt ein neues Jahr an.» el reloj del Rathaus da las doce con fuegos detrás
shot(102.73, 'I', null, L => { stSet({ night: true }); dream(); ST.RH.setClock(0, 0, 1); fw(L, [[.1, 15, 110, -100, 1, 2], [.4, -15, 115, -100, 1, 1]]); cm([20, 30, -30, 0, 50, -76, 46], [18, 32, -34, 0, 50, -76, 42], L.k); badge('gold', 'NEUES JAHR', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[.05, 'clock_bell', 1], [.5, 'firework_boom', .7]]);
// 88 «Wie ein Geburtstag für die ganze» gente con gorros de fiesta y matasuegras, confeti
shot(104.04, 'C', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); crowdAt(L, 0, 30, 12, 4, 12, 3, { mode: 'cheer', full: true }); confetti(V(0, 6, 30), L.t0, L.T, 90, 1.2); cm([0, 10, 50, 0, 4, 30, 46], [0, 9, 46, 0, 4, 30, 44], L.k); }, [[.05, 'party_horn', 1], [.3, 'kids_cheer', .8]]);
// 89 «Stadt.» plano general del pueblo nevado bajo los fuegos
shot(105.3, 'W', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -40, 120, -40, 1.4, 0], [.15, 40, 110, -30, 1.3, 3]]); cm([60, 60, 120, 0, 20, 0, 56], [56, 58, 114, 0, 20, 0, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 90 «Jeden Heiligabend ziehe ich meine beste» Theo se sube la cremallera de la chaqueta, orgulloso
shot(105.77, 'F', null, L => { ziSet(); put(theo, ZIX + 6, 0, 0, -.3); const k = clamp(L.lt / .7); actuar(theo, 0, [[0, { aRx: lerp(.8, 1.8, k), aRe: 1.6, aRz: -.2, aLx: .6, aLe: 1.2, headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); onBody(theo, 10, 0, .1, 42, L.k, 8.6, null, 3.6); }, [[.2, 'zipper', 1]]);
// 91 «Jacke an und stehe als Erster» amanece: Theo el primero ante las dos cajas, la plaza vacía
shot(107.43, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 8, 0, 21, PI); actuar(theo, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); breath(theo, L); cm([18, 6, 34, 8, 4, 20, 46], [16, 6, 32, 8, 4, 20, 44], L.k); badge('gold', '1.', W * .7, H * .3, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_snow', .7], [.5, 'church_bell', .5]]);
// 92 «in der Schlange.» detrás de Theo crece una fila larguísima de niños
shot(108.91, 'R', null, L => { stSet({ c: V(9, 0, 30) }); put(theo, 8, 0, 21, PI); cara(theo, L.T, { expr: 'happy' }); for (let i = 0; i < 14; i++) { const c = KIDS[i]; put(c, 8 + Math.sin(i * 1.7) * .8, 0, 24.5 + i * 3.2, PI + Math.sin(i) * .2); actuar(c, 0, [[0, { headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); }
  cm([16, 10, 12, 8, 3, 36, 48], [18, 12, 10, 8, 3, 40, 46], L.k); }, [[.2, 'kids_chatter', .7]]);
// 93 «Ich nehme meine Kugel aus der» la mano de Theo entra en la caja de la IZQUIERDA (las bolas son rojas)
shot(109.48, 'C', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 5.6, 0, 18.4, PI); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([1.5, 6, 21, 5.4, 3.4, 15, 40], [2, 5.6, 20, 5.4, 3.4, 15, 38], L.k); }, [[.3, 'glass_clink', .8]]);
// 94 «Kiste ganz links und hänge sie» Theo saca una bola ROJA y sonríe convencido
shot(110.41, 'Z', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 5.6, 0, 18.4, PI - .5); actuar(theo, 0, [[0, { aRx: 1.8, aRe: .6 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy', mouth: 'smile' }); inHand(KUG[1], theo, 'R', [0, -.1, 0], 1);
  onFace(theo, 7, 0, -.4, 40, L.k); }, [[.1, 'sparkle', .6]]);
// 95 «an den untersten Ast.» cuelga la bola roja en la rama más baja del gran árbol
shot(111.72, 'S', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.4, PI); const up = clamp(L.lt / .4); actuar(theo, 0, [[0, { aRx: lerp(.6, 1.7, up), aRe: .2, headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  BAUM.LOW.g.visible = L.lt > .45; BAUM.LOW.m.material.color.setHex(RED); BAUM.LOW.m.visible = true; BAUM.LOW.w.visible = false; if (L.lt <= .45) inHand(KUG[1], theo, 'R', [0, -.1, 0], 1); cm([p.x + 5, 5, p.z + 8, p.x, 3.4, p.z, 42], [p.x + 4.5, 5, p.z + 7, p.x, 3.4, p.z, 40], L.k); }, [[.4, 'bell_tiny', .8]]);
// 96 «Grün.» Theo levanta el pulgar, orgulloso (la bola, detrás, es roja)
shot(112.73, 'F', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); BAUM.LOW.g.visible = true; BAUM.LOW.m.material.color.setHex(RED); const p = LOWP(); put(theo, p.x + 2.6, 0, p.z + 3.4, .4); actuar(theo, 0, [[0, { aRx: 1.6, aRe: 1.9, aRz: -.2 }]], { T: L.T }); grin(theo, L.T);
  cm([p.x + 4, 4.4, p.z + 10, p.x + 1.4, 3.6, p.z + 1, 40], [p.x + 3.8, 4.4, p.z + 9.4, p.x + 1.4, 3.6, p.z + 1, 38], L.k); badge('green', 'GRÜN ✓', W / 2, H * .18, clamp(L.lt / .2)); }, [[0, 'ding_good', .8]]);
// 97 «Bereit.» Theo hace el saludo militar, satisfecho
shot(113.14, 'C', null, L => { stSet({ c: V(0, 0, 10) }); const p = LOWP(); put(theo, p.x + 2.6, 0, p.z + 3.4, .2); actuar(theo, 0, [[0, { aRx: 2.6, aRz: -.6, aRe: 2.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined', mouth: 'smile' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.05, 'salute', .7]]);
// 98 «Und jedes Jahr ruft der Bürgermeister» de noche: el alcalde en una tarima con un megáfono, la plaza llena
shot(113.81, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: 1.8, aLx: .6 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1); treeCrowd(L, 16, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'worried' });
  onBody(mayor, 16, 0, .2, 44, L.k, 13); }, [[.1, 'megaphone_on', .8], [.4, 'crowd_murmur', .6]]);
// 99 «um Mitternacht denselben Satz:» el reloj a las doce (campanadas)
shot(115.6, 'I', null, L => { stSet({ night: true }); ST.RH.setClock(0, 0, 1); cm([10, 40, -40, 0, 46, -76, 40], [10, 41, -42, 0, 46, -76, 36], L.k); }, [[.05, 'clock_bell', 1]]);
// 100 «„Eine Kugel ist rot.“» el alcalde levanta la bola roja; la gente se lamenta
shot(116.94, 'Z', 'punch', L => { stSet({ night: true }); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 2.7, aRe: .2, aRz: .2 }]], { T: L.T }); cara(mayor, L.T, { expr: 'sad', mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' }); inHand(KUG[1], mayor, 'R', [0, .3, 0], 1.3);
  treeCrowd(L, 12, 4, { r0: 20, r1: 30, mode: 'idle', expr: 'sad' }); onBody(mayor, 12, 0, .15, 42, L.k, 10, null, 4.6); badge('red', 'ROT', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7], [.2, 'crowd_groan', .9]]);
// 101 «Dann gehe ich nach Hause und» Theo camina solo por la calle nevada, de noche, cabizbajo
shot(118.03, 'S', null, L => { stSet({ night: true, c: V(0, 0, 40) }); walk(theo, L, 14, 42, -PI / 2 - .2, 1.6, 0, 'sad'); breath(theo, L); onBody(theo, 14, -.5, .12, 42, L.k, 12); }, [[.1, 'footsteps_snow', .8]]);
// 102 «packe Socken aus.» Theo abre un regalo: calcetines. Suspiro.
shot(118.94, 'C', null, L => { ziSet({ night: true }); sit(theo, ZIX - 8, 3.4, -4, .4, L, { aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1 }); cara(theo, L.T, { expr: 'tired' }); show(SOCK[0], ZIX - 7.2, 3.6 + clamp(L.lt / .4) * 1.2, -2.6, .3, 1); onFace(theo, 7, 0, -.5, 40, L.k); }, [[.1, 'paper_tear', .7], [.5, 'sigh', .9]]);
// 103 «Dieses Jahr war Heiligabend, also die» el calendario de Adviento: solo quedan 7 puertas
shot(119.72, 'Z', null, L => { kuSet(); cm([KUX - 13, 9.5, 0, KUX - 16.5, 9.5, -3, 40], [KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 36], L.k); }, [[.2, 'paper_flip', .8]]);
// 104 «Abstimmung, in sieben Tagen.» 7 TAGE en rojo
shot(121.38, 'F', 'punch', L => { kuSet(); cm([KUX - 14, 9.5, -2, KUX - 16.5, 9.5, -3, 36], [KUX - 14.2, 9.5, -2.2, KUX - 16.5, 9.5, -3, 34], L.k); badge('red', '7 TAGE', W / 2, H * .4, clamp(L.lt / .2)); }, [[0, 'clock_tick', 1]]);
// 105 «Und diesmal wollte ich das Kind» Theo en su escritorio dibuja un plan: muñeco con interrogación
shot(122.77, 'W', null, L => { ziSet(); sit(theo, ZIX + 6, 3.2, -6, PI, L, { aRx: 1.2, aRe: 1.5, aLx: 1, aLe: 1.5, headX: .35 }); cara(theo, L.T, { expr: 'determined' }); cm([ZIX + 9, 8, -1, ZIX + 6, 4, -7, 42], [ZIX + 8.4, 8, -2, ZIX + 6, 4, -7, 40], L.k); }, [[.1, 'pencil', .9]]);
// 106 «finden.» primer plano: Theo levanta la vista, decidido
shot(124.0, 'C', null, L => { ziSet(); put(theo, ZIX + 6, 0, -4, .1); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.05, 'whoosh_soft', .6]]);
// 107 «Denn wenn ich es umstimme, kommt» Theo sueña: fuegos reflejados en su cara, mirando por la ventana
shot(124.39, 'R', null, L => { ziSet({ night: true }); dream(); put(theo, ZIX, 0, 6, PI); actuar(theo, 0, [[0, { headX: -.3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); FILL.intensity = 30 + Math.sin(L.T * 9) * 18; FILL.color.setHSL((L.T * .3) % 1, .9, .6); onFace(theo, 6, 0, 0, 40, L.k); }, [[.2, 'firework_far', .8]]);
// 108 «endlich Silvester.» el pueblo con fuegos, el SILVESTER que Theo nunca ha visto
shot(125.6, 'Z', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -20, 90, -40, 1.3, 0], [.2, 20, 100, -50, 1.4, 2], [.4, 0, 110, -60, 1.2, 1]]); cm([0, 12, 50, 0, 50, -30, 56], [0, 12, 46, 0, 56, -30, 54], L.k); badge('gold', 'SILVESTER', W / 2, H * .62, clamp((L.lt - .2) / .3)); }, [[0, 'firework_boom', 1], [.4, 'kids_cheer', .6]]);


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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T); for (const u of UPD2) u(T); blink(T);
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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); SNOWF.update(T, ctr, 'nieve', SNOWK);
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
window.DBG = { theo, jonte, BAUM, RB, ST, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
