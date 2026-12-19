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
const RAD = radio(KU.g); RAD.position.set(9, 6.1, -11.2);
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
// prueba del mundo
function stSet(o = {}) { use('ST'); if (o.night) night(); else if (o.day) day(); else dusk(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
shot(0, 'Z', null, L => { stSet(); crowdAt(L, 0, 26, 14, 6, 22, 1, { mode: 'walk' }); cm([0, 22, 110, 0, 14, 0, 50], [0, 20, 96, 0, 14, 0, 48], L.k); });
shot(1, 'W', null, L => { stSet({ night: true }); put(theo, -3, 0, 13, PI); actuar(theo, 0, [[0, { aRx: 1.6 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); onBody(theo, 14, PI, .2, 44, L.k); });
shot(2, 'F', null, L => { stSet({ night: true }); cm([-4, 6, 22, -2, 4, 8, 40], [-4, 5, 20, -2, 4, 8, 38], L.k); });
shot(3, 'S', null, L => { use('RB'); day(); sh(V(RBX, 20, -10), 80); put(jonte, RBX, RB.hgt(-58) + 4, -54, 0); cm([RBX + 30, 30, 90, RBX, 18, -20, 50], [RBX + 26, 30, 84, RBX, 18, -20, 48], L.k); });
shot(4, 'R', null, L => { stSet({ night: true }); TL.intensity = 30; TL.position.set(-34, 3, 22); cm([-14, 5, 24, -36, 3, 22, 44], [-15, 5, 23, -36, 3, 22, 42], L.k); });
shot(5, 'C', null, L => { use('KU'); inside(); sh(V(KUX, 0, 0), 26); put(mama, KUX, 0, 0, 0); put(oma, KUX - 4, 0, 1, .3); cm([KUX + 2, 7, 22, KUX, 5, 0, 44], [KUX + 2, 7, 20, KUX, 5, 0, 42], L.k); });
shot(6, 'I', null, L => { stSet({ day: true }); const L_ = [theo, jonte, lotta, santa, mayor, onkel, froehlich, baecker, fabrikant, biblio]; L_.forEach((c, i) => { put(c, -18 + i * 4, 0, 30, 0); cara(c, L.T, { expr: 'happy' }); }); cam([0, 6, 58, 0, 4, 30], [0, 4, 30], 44); });
shot(7, 'B', null, L => { use('FW'); dusk(); sh(V(FWX, 0, -10), 50); cm([FWX + 6, 8, 46, FWX, 10, -20, 48], [FWX + 4, 8, 40, FWX, 10, -20, 46], L.k); });
shot(8, 'W', null, L => { stSet({ day: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, 0); cm([-14, 30, -30, -19, 28, -66, 44], [-14, 30, -34, -19, 28, -66, 42], L.k); });
shot(9, 'W', null, L => { use('ST'); summer(); season('s'); sh(V(0, 0, 0), 50); cm([0, 22, 110, 0, 14, 0, 50], [0, 20, 96, 0, 14, 0, 48], L.k); });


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
