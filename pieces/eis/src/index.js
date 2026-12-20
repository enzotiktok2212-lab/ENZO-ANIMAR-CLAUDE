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
import { makeTheo, makeJonte, makeMama, makeOma, makeLotta, makeSanta, makeMayor, makeOnkel, makeSantaSun, makeBiblio, makeFroehlich, makeBaecker, makeFabrikant, makeKind, makeElter, crown, scarf, HAIR } from './wevolk.js';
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
const BALK = new THREE.Group(); ST.g.add(BALK); BALK.position.set(-19, 17.4, -66.4); box(14, .8, 6, XM.stone, .1, BALK, 0, 0, 0); box(14, .6, 6, SNOW, .2, BALK, 0, .6, 0); for (let i = 0; i < 8; i++) cyl(.15, .15, 2, mat(0x1a1a1e, { metalness: .6 }), 6, BALK, -6.5 + i * 1.85, 1.4, 2.8); box(14, .2, .2, mat(0x1a1a1e, { metalness: .6 }), .02, BALK, 0, 2.4, 2.8);
const BALKP = V(-19, 18.5, -66.6);   // donde se tumba Papá Noel (coordenadas de mundo; STX = 0)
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
// ventanas: el cristal deja ver la luz cálida de dentro (de noche se ven encendidas)
scene.traverse(o => { if (o.isMesh && o.material?.isMeshPhysicalMaterial && o.material.color?.getHex() === 0x2a4058) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .42; o.material.depthWrite = false; } });
const SETS = { ST: ST.g, FB: FB.g, KU: KU.g, FL: FL.g, ZI: ZI.g, FW: FW.g, RB: RB.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const theo = makeTheo(scene), jonte = makeJonte(scene), mama = makeMama(scene), oma = makeOma(scene), lotta = makeLotta(scene), santa = makeSanta(scene), mayor = makeMayor(scene), onkel = makeOnkel(scene), biblio = makeBiblio(scene), froehlich = makeFroehlich(scene), baecker = makeBaecker(scene), fabrikant = makeFabrikant(scene), santa2 = makeSantaSun(scene);
ponPelo(mama, ...HAIR.mama);
kitFace(theo, 'hero'); kitFace(jonte, 'kid'); kitFace(mama, 'girl'); kitFace(oma, 'girl'); kitFace(lotta, 'kid'); kitFace(santa, 'plain'); kitFace(mayor, 'mustache'); kitFace(onkel, 'plain'); kitFace(biblio, 'girl'); kitFace(froehlich, 'mustache'); kitFace(baecker, 'plain'); kitFace(fabrikant, 'hero'); kitFace(santa2, 'plain');
const KIDS = Array.from({ length: 34 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
const CR = KIDS; const MAIN = [theo, jonte, mama, oma, lotta, santa, santa2, mayor, onkel, biblio, froehlich, baecker, fabrikant]; const POOL = [...MAIN, ...KIDS, ...ELT];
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
  theo.props.helmet.visible = true; jonte.props.crown.visible = true; if (jonte.props.scarf) jonte.props.scarf.forEach(s => s.visible = true); santa.props.santaHat.visible = true; FW.F.CR.visible = true;
  BAUM.set('old'); BAUM.g.visible = true; AMPEL.set('r'); RAKETE.B.rotation.set(0, 0, 0); RAKETE.B.position.set(0, 0, 0); RB.ICI.forEach(c => c.visible = true); season('w');
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0; TL.intensity = 0; FWL.intensity = 0; SPARK.count = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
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
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; let HUD = null; const FX2D = [];
// ===== ayudas de WEIHNACHT =====
const PIs = PI;
function stSet(o = {}) { use('ST'); if (o.night) night(o.fill ?? 40); else if (o.day) day(); else dusk(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function rbSet(o = {}) { use('RB'); if (o.night) night(o.fill ?? 40); else if (o.dusk) dusk(); else { day(); scene.fog.density = .0008; renderer.toneMappingExposure = .86; } sh(o.c ?? V(RBX, 20, 0), o.sh ?? 80); }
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
    if (s > .3) FWL.intensity = Math.max(FWL.intensity, 900 * Math.max(0, 1 - t * .8)); FWL.color.setHex(FWCOL[ci % 6]); FWL.position.set(x, y, z); }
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
  cm([-30, 22, 54, 0, 12, 0, 50], [b.x + 3, b.y + 1, b.z + 7, b.x, b.y, b.z, 40], L.k, easeInOut); }, [[.2, 'paper_rustle', .8], [.8, 'crowd_murmur', .5]]);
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
  confetti(V(KUX, 2, 3), L.t0, L.T, 60, .7); cm([KUX, 6, 11.5, KUX, 4.6, 2, 46], [KUX, 6, 11, KUX, 4.6, 2, 44], L.k); }, [[.05, 'paper_tear', .9], [.3, 'kids_cheer', .7]]);
// 18 «Jeden Abend Geschenke.» lluvia de regalos que rebotan en la puerta de casa
shot(20.39, 'C', null, L => { stSet({ c: V(0, 0, 50) }); giftRain(V(-30, 0, 50), L, 0, 10); put(KIDS[3], -27, 0, 54, -.4); actuar(KIDS[3], 0, [[0, GEST.cheer]], { T: L.T }); laughF(KIDS[3], L.T); cm([-22, 8, 30, -30, 4, 50, 46], [-23, 8, 32, -30, 4, 50, 44], L.k); }, [[.2, 'box_drop', .8], [.5, 'box_drop', .7]]);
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
  cm([-16, 10, 56, -28, 4, 44, 48], [-17, 10, 54, -28, 4, 44, 46], L.k); }, [[.1, 'crunch', .9], [.5, 'munch', .8]]);
// 27 «gefressen, dass sie nicht mehr fliegen» un reno da saltitos con las patas, no despega
shot(31.82, 'Z', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const j = Math.abs(Math.sin(L.lt * 7)) * 1.2; show(r, -30, j, 42, .4); r.HEAD.rotation.x = -.3; cm([-20, 8, 55, -30, 5, 42, 46], [-20.6, 8, 54, -30, 5, 42, 44], L.k); }, [[.1, 'boing', .6], [.5, 'thud_soft', .8]]);
// 28 «können.» el reno se desploma en la nieve (polvo de nieve)
shot(33.0, 'F', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const k = clamp(L.lt / .3); show(r, -30, 0, 42, .4); r.rotation.z = lerp(0, 1.3, easeIn(k)); r.position.y = -k * 1.2; dust(V(-30, 0, 42), L.t0 + .25, L.T, 10, 1.4); cm([-22, 6, 54, -30, 3, 42, 44], [-22.4, 6, 53, -30, 3, 42, 42], L.k); }, [[.25, 'thud', 1], [.4, 'snow_poof', .8]]);
// 29 «Deshalb zieht jetzt ein Traktor» el tractor verde arrastra el trineo de Papá Noel por la plaza
shot(33.34, 'W', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-26, 0, L.k), 0, 38, PI / 2); cm([10, 9, 54, -8, 4, 38, 48], [12, 9, 53, -2, 4, 38, 46], L.k); }, [[.05, 'tractor', 1], [.5, 'bells_sleigh', .6]]);
// 30 «den Schlitten.» de cerca: el trineo rojo y oro lleno de regalos, la cuerda tensa
shot(34.7, 'C', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-4, 4, L.k), 0, 38, PI / 2); cm([-2, 7, 52, 0, 4, 38, 42], [2, 7, 51, 4, 4, 38, 40], L.k); }, [[.1, 'sled_slide', .8], [.4, 'tractor', .6]]);
// 31 «Nur der Lebkuchenbäcker ist reich geworden.» el panadero cuenta billetes en su puesto; lluvia de €
shot(35.15, 'Z', null, L => { stSet({ c: V(40, 0, 0) }); const p = V(40, 0, -2).add(V(-6, 0, -2)); put(baecker, 35.6, 0, -4.2, -PI / 2 - .2); actuar(baecker, 0, [[0, { aRx: 1.3, aRe: 1.4, aLx: 1.2, aLe: 1.3, headX: .25 }]], { T: L.T }); grin(baecker, L.T); coins(L, 9, .2);
  onBody(baecker, 10, 0, .1, 42, L.k, 8.5); }, [[.2, 'coins', .9], [.6, 'cash_register', .7]]);
// 32 «Er hat zwei Häuser» dos casas de entramado con un cartel BÄCKER y un «2»
shot(36.91, 'S', null, L => { stSet(); const hh = ST.H; cm([30, 10, 30, 62, 12, 10, 48], [28, 10, 26, 62, 12, 6, 46], L.k); badge('gold', '2 HÄUSER', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'ding_reveal', .7]]);
// 33 «und einen Pferdeschlitten.» el trineo azul con caballo blanco pasa deslizándose
shot(38.07, 'W', null, L => { stSet({ c: V(0, 0, 36) }); show(PSCHL, lerp(22, 6, L.k), 0, 36, -PI / 2); put(baecker, PSCHL.position.x, 3.2, 36, -PI / 2); actuar(baecker, 0, [[0, { ...sitPose(), aRx: 2.4, aRz: .3 }]], { T: L.T, weight: false }); grin(baecker, L.T); baecker.blob.visible = false;
  cm([18, 8, 53, 14, 4, 36, 46], [12, 8, 52, 8, 4, 36, 44], L.k); }, [[.05, 'bells_sleigh', 1], [.3, 'horse_trot', .7]]);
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
const sepia = (k = .55) => { grade.uniforms.sepia.value = k; grade.uniforms.vig.value = .55; TINT = 'rgba(255,190,110,.2)'; };
// calendario de pared en el cuarto de Theo: DEZEMBER, el 31 con un interrogante
const WKAL = textPlane(4.4, 5, 220, 250, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 46); txt(c, 'DEZEMBER', w / 2, 25, 30, '#ffffff'); for (let i = 0; i < 31; i++) { const x = 16 + (i % 7) * 29, y = 66 + Math.floor(i / 7) * 34; c.font = '700 16px sans-serif'; c.textAlign = 'center'; c.fillStyle = i === 30 ? '#d8202a' : '#4a4a4a'; c.fillText(String(i + 1), x + 12, y + 12); if (i === 30) { c.strokeStyle = '#d8202a'; c.lineWidth = 3; c.beginPath(); c.arc(x + 12, y + 7, 14, 0, 7); c.stroke(); } } txt(c, '?', w - 30, h - 34, 40, '#d8202a'); }); WKAL.position.set(1, 7, -11.7); ZI.g.add(WKAL);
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
  cm([RBX + 30, 16, 22, RBX, 24, -36, 52], [RBX + 28, 17, 18, RBX, 26, -40, 50], L.k); badge('gold', 'KÖNIG', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'crowd_ooh', .6], [.6, 'fanfare', .5]]);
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
  ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, 7.2, 23 + i * .3, 0, 1.2)); cm([30, 5, 37, 27, 5, 23.6, 46], [29.6, 5, 36, 27, 5, 23.6, 44], L.k); }, [[.2, 'ice_creak', .8]]);
// 74 «Schneebällen» una bola de nieve se estrella en el casco de Theo
shot(87.2, 'C', 'punch', L => { stSet({ day: true, c: V(0, 0, 40) }); put(theo, 0, 0, 40, .4); const k = clamp(L.lt / .25); actuar(theo, 0, [[0, {}], [.22, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: k < 1 ? 'neutral' : 'shock', mouth: 'o' });
  if (k < 1) show(SBALL, lerp(10, .2, k), lerp(5, 5.6, k), lerp(44, 40, k)); else dust(hp(theo).add(V(0, 1, 0)), L.t0 + .25, L.T, 10, .5); onFace(theo, 7, 0, .8, 40, L.k); }, [[.22, 'snowball_hit', 1]]);
// 75 «und vor dem Rodelberg.» Theo, pequeñito al pie de la colina enorme, traga saliva
shot(87.88, 'R', null, L => { rbSet(); put(theo, RBX, RB.hgt(40), 40, PI); actuar(theo, 0, [[0, { headX: -.5, aLx: .2, aRx: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' }); cm([RBX + 2.5, 4.5, 50, RBX, 14, 0, 54], [RBX + 2, 4.5, 48.5, RBX, 18, -10, 52], L.k); }, [[.3, 'gulp', .8]]);
// 76 «Deshalb trage ich meinen Fahrradhelm auch» Theo abrocha la correa del casco delante del espejo
shot(88.64, 'W', null, L => { ziSet(); put(theo, ZIX + 8, 0, 2, -.4); actuar(theo, 0, [[0, { aLx: 2.3, aLe: 2.2, aRx: 2.3, aRe: 2.2, aLz: -.1, aRz: -.1, headX: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 6, 0, .3, 40, L.k); }, [[.3, 'buckle_click', 1]]);
// 77 «im Haus.» Theo cenando con el casco puesto; mamá lo mira
shot(90.12, 'C', null, L => { kuSet(); sit(theo, KUX - 1.5, 3, 3, PI, L, { aRx: 1.2, aRe: 1.4 }); cara(theo, L.T, { expr: 'happy', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' }); put(mama, KUX + 4, 0, -3, -.6); cara(mama, L.T, { expr: 'tired' }); actuar(mama, 0, [[0, { aRx: 1.2, aRe: 1.4 }]], { T: L.T }); inHand(TASSE, mama, 'R', [0, -.2, .2], 1);
  cm([KUX - 1, 7, -6, KUX - 1, 4.4, 3, 42], [KUX - 1, 7, -5, KUX - 1, 4.4, 3, 40], L.k); }, [[.1, 'cutlery', .8]]);
// 78 «Denn ein Eiszapfen kann jederzeit vom» un carámbano se suelta del alero (cámara desde abajo)
shot(90.52, 'S', null, L => { stSet({ day: true, c: V(32, 0, 20) }); const k = clamp((L.lt - .7) / .4); ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, i === 1 ? lerp(7.2, 1.4, easeIn(k)) : 7.2, 23 + i * .3, 0, 1.2)); cm([24, 1.4, 30, 27.9, 6, 23.3, 46], [24.4, 1.4, 29.4, 27.9, 6, 23.3, 44], L.k); }, [[.6, 'ice_crack', 1]]);
// 79 «Dach fallen.» se estrella a un paso de Theo, que da un salto
shot(92.18, 'F', 'punch', L => { stSet({ day: true, c: V(32, 0, 20) }); put(theo, 26, 0, 24.6, .7); saltar(theo, L.lt, 0, { h: 1.6, dur: .4 }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(27.9, .3, 23.3), L.t0, L.T, 12, .7); cm([22, 4, 36, 26.5, 3, 24, 44], [22.4, 4, 35, 26.5, 3, 24, 42], L.k); }, [[0, 'ice_shatter', 1], [.1, 'gasp', .8]]);
// 80 «Die Kinder nennen mich „Ofenhocker“.» niños en la calle señalan a Theo, que mira desde la ventana; bocadillo OFENHOCKER
shot(92.78, 'W', null, L => { stSet({ day: true, c: V(0, 0, 50) }); crowdAt(L, 0, 46, 6, 3, 8, 7, { mode: i => i % 2 ? 'point' : 'cheer', face: V(0, 4, 58), from: 6 }); put(theo, 0, 0, 56, PI); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, GEST.slump]], { T: L.T });
  cm([6, 8, 30, 0, 4, 52, 46], [5, 8, 32, 0, 4, 52, 44], L.k); bubble(KIDS[6], 'OFENHOCKER!', clamp((L.lt - .2) / .3)); }, [[.1, 'kids_laugh', .9], [.5, 'kids_tease', .6]]);
// 81 «Ich war fünf, als Weihnachten anfing.» recuerdo: Theo pequeño (5) cuelga su primera bola en la rama más baja
shot(94.53, 'B', null, L => { stSet({ night: true }); sepia(); BAUM.set('old'); put(theo, -2.4, 0, 13.4, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 2.2, aRe: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  const b = LOWP(); cm([b.x + 5, 4, b.z + 9, b.x, 3, b.z + 1, 42], [b.x + 4.4, 4, b.z + 8, b.x, 3, b.z + 1, 40], L.k); badge('tag', '5 JAHRE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'music_box', .8]]);
// 82 «Deshalb kann ich mich an kein» Theo mira un calendario de pared: la hoja de DEZEMBER pegada, 31 tachado
shot(96.16, 'Z', null, L => { ziSet(); put(theo, ZIX + 2, 0, -4, PI); actuar(theo, 0, [[0, { headX: -.1, aRx: 1.1, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); cm([ZIX + 7, 7, 6, ZIX + 1.5, 6, -10, 44], [ZIX + 6, 7, 4, ZIX + 1.5, 6, -10, 42], L.k); badge('red', '31.12. ?', W / 2, H * .22, clamp((L.lt - .2) / .3)); }, [[.2, 'paper_flip', .7]]);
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
shot(105.3, 'W', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -40, 120, -40, 1.4, 0], [.15, 40, 110, -30, 1.3, 3]]); cm([50, 80, 100, 0, 20, 0, 56], [46, 78, 94, 0, 20, 0, 54], L.k); }, [[0, 'firework_boom', .9]]);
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
shot(110.41, 'Z', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 5.6, 0, 18.4, PI - .5); actuar(theo, 0, [[0, { aRx: 1.8, aRe: .6 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy', mouth: 'smile' }); inHand(KUG[1], theo, 'R', [.3, -.4, .3], .8);
  onFace(theo, 7.5, .2, -1.6, 40, L.k); }, [[.1, 'sparkle', .6]]);
// 95 «an den untersten Ast.» cuelga la bola roja en la rama más baja del gran árbol
shot(111.72, 'S', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.4, PI); const up = clamp(L.lt / .4); actuar(theo, 0, [[0, { aRx: lerp(.6, 1.7, up), aRe: .2, headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  BAUM.LOW.g.visible = L.lt > .45; BAUM.LOW.m.material.color.setHex(RED); BAUM.LOW.m.visible = true; BAUM.LOW.w.visible = false; if (L.lt <= .45) inHand(KUG[1], theo, 'R', [0, -.1, 0], 1); cm([p.x - 7, 5, p.z + 7, p.x, 3.6, p.z + .8, 42], [p.x - 6.4, 5, p.z + 6.4, p.x, 3.6, p.z + .8, 40], L.k); }, [[.4, 'bell_tiny', .8]]);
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
shot(118.03, 'S', null, L => { stSet({ night: true, c: V(0, 0, 40) }); walk(theo, L, 22, 48, -PI / 2, 1.6, 0, 'sad'); breath(theo, L); onBody(theo, 14, .5, .12, 42, L.k, 12); }, [[.1, 'footsteps_snow', .8]]);
// 102 «packe Socken aus.» Theo abre un regalo: calcetines. Suspiro.
shot(118.94, 'C', null, L => { ziSet({ night: true }); sit(theo, ZIX - 8, 3.4, -4, .4, L, { aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1 }); cara(theo, L.T, { expr: 'tired' }); inHand(SOCK[0], theo, 'R', [.4, -.2, .4], .7); onFace(theo, 7.5, .3, -1.8, 40, L.k); }, [[.1, 'paper_tear', .7], [.5, 'sigh', .9]]);
// 103 «Dieses Jahr war Heiligabend, also die» el calendario de Adviento: solo quedan 7 puertas
shot(119.72, 'Z', null, L => { kuSet(); cm([KUX - 13, 9.5, 0, KUX - 16.5, 9.5, -3, 40], [KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 36], L.k); }, [[.2, 'paper_flip', .8]]);
// 104 «Abstimmung, in sieben Tagen.» 7 TAGE en rojo
shot(121.38, 'F', 'punch', L => { kuSet(); cm([KUX - 14, 9.5, -2, KUX - 16.5, 9.5, -3, 36], [KUX - 14.2, 9.5, -2.2, KUX - 16.5, 9.5, -3, 34], L.k); badge('red', '7 TAGE', W / 2, H * .4, clamp(L.lt / .2)); }, [[0, 'clock_tick', 1]]);
// 105 «Und diesmal wollte ich das Kind» Theo en su escritorio dibuja un plan: muñeco con interrogación
shot(122.77, 'W', null, L => { ziSet(); sit(theo, ZIX - 8, 3.4, -2, .3, L, { aRx: 1.2, aRe: 1.5, aLx: 1, aLe: 1.5, headX: .4 }); cara(theo, L.T, { expr: 'determined' }); show(ZETTEL0, ZIX - 7.4, 3.8, -.4, 0, .7).rotation.x = -1.2; onBody(theo, 11, 0, .25, 42, L.k, 9, null, 1.6); }, [[.1, 'pencil', .9]]);
// 106 «finden.» primer plano: Theo levanta la vista, decidido
shot(124.0, 'C', null, L => { ziSet(); put(theo, ZIX + 6, 0, -4, .1); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.05, 'whoosh_soft', .6]]);
// 107 «Denn wenn ich es umstimme, kommt» Theo sueña: fuegos reflejados en su cara, mirando por la ventana
shot(124.39, 'R', null, L => { ziSet({ night: true }); dream(); put(theo, ZIX, 0, 6, PI); actuar(theo, 0, [[0, { headX: -.3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); FILL.intensity = 30 + Math.sin(L.T * 9) * 18; FILL.color.setHSL((L.T * .3) % 1, .9, .6); onFace(theo, 6, 0, 0, 40, L.k); }, [[.2, 'firework_far', .8]]);
// 108 «endlich Silvester.» el pueblo con fuegos, el SILVESTER que Theo nunca ha visto
shot(125.6, 'Z', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -20, 90, -40, 1.3, 0], [.2, 20, 100, -50, 1.4, 2], [.4, 0, 110, -60, 1.2, 1]]); cm([0, 12, 50, 0, 50, -30, 56], [0, 12, 46, 0, 56, -30, 54], L.k); badge('gold', 'SILVESTER', W / 2, H * .62, clamp((L.lt - .2) / .3)); }, [[0, 'firework_boom', 1], [.4, 'kids_cheer', .6]]);
// ===== C: Papá Noel, el Rodelberg, el seguimiento y la Krippe (126 – 235 s) =====
const KRY = KR.ry;
const kput = (c, lx, lz, face = 0, y = 0) => { const p = kp(lx, 0, lz); return put(c, p.x, y, p.z, KRY + face); };
const kcam = (L, a, b, e = easeInOut) => { const A = kp(a[0], a[1], a[2]), At = kp(a[3], a[4], a[5]), B = kp(b[0], b[1], b[2]), Bt = kp(b[3], b[4], b[5]); cm([A.x, A.y, A.z, At.x, At.y, At.z, a[6]], [B.x, B.y, B.z, Bt.x, Bt.y, Bt.z, b[6]], L.k, e); };
const crawl = { lean: 1.25, crouch: .65, aLx: 1.6, aRx: 1.6, aLe: .2, aRe: .2, lLx: 1.5, lRx: 1.5, lLk: 1.7, lRk: 1.7, headX: -.6 };
const crawlP = T => ({ ...crawl, aLx: 1.6 + Math.sin(T * 8) * .3, aRx: 1.6 - Math.sin(T * 8) * .3, lLk: 1.7 + Math.sin(T * 8) * .2, lRk: 1.7 - Math.sin(T * 8) * .2 });
// noche dentro de la Krippe: luz de linterna cálida
function krNight(o = {}) { stSet({ night: true, c: V(KR.x, 0, KR.z), sh: 24 }); hemi.intensity = .55; FILL.intensity = 12; const p = kp(o.lx ?? 1, 3.4, o.lz ?? 1); TL.intensity = (o.tl ?? 46) * .4; TL.position.copy(p); BAUM.set('old'); }
const ROCK = () => kp(-3.2, 0, -2.2), BUCHP = () => kp(2.6, .25, .6);
const STAMP = P_(textPlane(2.2, 1.4, 220, 140, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a4ad8'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'STADTBIBLIOTHEK', w / 2, 36, 20, '#2a4ad8'); txt(c, 'RÜCKGABE BIS', w / 2, 72, 18, '#1a1a1a'); txt(c, '6. JANUAR', w / 2, 104, 30, '#d8202a'); }));
// 109 «Zuerst ging ich zum Weihnachtsmann, weil» Theo sube la escalera de incendios del Rathaus con una linterna
shot(126.71, 'W', null, L => { stSet({ night: true }); const y = lerp(8, 15, L.k); put(theo, -12, y, -66, PI); actuar(theo, 0, [[0, { aLx: 2.6, aRx: 2.2 + Math.sin(L.T * 6) * .3, aLe: .3, aRe: .3, lLx: Math.sin(L.T * 6) * .6, lRx: -Math.sin(L.T * 6) * .6 }]], { T: L.T }); theo.blob.visible = false;
  cara(theo, L.T, { expr: 'determined' }); cm([-4, y + 2, -50, -12, y + 2, -66, 44], [-5, y + 3, -52, -12, y + 3, -66, 42], L.k); }, [[.1, 'ladder_climb', .9]]);
// 110 «er die Wünsche von allen Kindern» el saco de Papá Noel desbordando de cartas de deseos
shot(128.0, 'Z', null, L => { stSet({ night: true }); santaSleep(L); for (let i = 0; i < 6; i++) show(GESCH[i], BALKP.x - 4 + i * 1.4, BALKP.y + .4, BALKP.z + 1.6, i, .6); cm([BALKP.x + 4, BALKP.y + 4, BALKP.z + 10, BALKP.x - 2, BALKP.y + 1, BALKP.z, 42], [BALKP.x + 3, BALKP.y + 3.6, BALKP.z + 8.6, BALKP.x - 2, BALKP.y + 1, BALKP.z, 40], L.k); badge('tag', 'ALLE WÜNSCHE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'paper_rustle', .8]]);
// 111 «kennt.» la cara dormida de Papá Noel
shot(129.08, 'C', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x, h.y + 4, h.z + 5, h.x, h.y, h.z, 40], [h.x, h.y + 3.6, h.z + 4.4, h.x, h.y, h.z, 38], L.k); }, [[.05, 'snore', .9]]);
// 112 «Aber er schnarchte nur auf dem» Theo lo zarandea; Papá Noel ronca más fuerte
shot(129.37, 'F', null, L => { stSet({ night: true }); santaSleep(L); put(theo, BALKP.x + 3.6, BALKP.y, BALKP.z + 1, -PI / 2 - .3); actuar(theo, 0, [[0, { ...GEST.push, aLx: 1.2 + Math.sin(L.T * 14) * .2, aRx: 1.2 + Math.sin(L.T * 14) * .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'talk' });
  cm([BALKP.x + 6, BALKP.y + 5, BALKP.z + 10, BALKP.x + 1.6, BALKP.y + 1.5, BALKP.z, 42], [BALKP.x + 5.6, BALKP.y + 4.6, BALKP.z + 9, BALKP.x + 1.6, BALKP.y + 1.5, BALKP.z, 40], L.k); }, [[.1, 'shake_cloth', .8], [.4, 'snore', 1]]);
// 113 «Rathausdach.» los dos en el balcón, el Rathaus iluminado y la nieve
shot(130.5, 'W', null, L => { stSet({ night: true }); santaSleep(L); put(theo, BALKP.x + 3.6, BALKP.y, BALKP.z + 1, -.3); actuar(theo, 0, [[0, GEST.shrug]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); cm([BALKP.x + 16, BALKP.y + 2, BALKP.z + 26, BALKP.x, BALKP.y + 2, BALKP.z, 46], [BALKP.x + 14, BALKP.y + 2, BALKP.z + 23, BALKP.x, BALKP.y + 2, BALKP.z, 44], L.k); }, [[.2, 'snore', .6], [.6, 'wind_soft', .5]]);
// 114 «Neben ihm lag sein eigener Wunschzettel.» un papel verde junto a la mano de Papá Noel; Theo lo coge
shot(131.33, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const z = show(ZETTEL, BALKP.x + 1.6, BALKP.y + .3 + clamp((L.lt - .9) / .4) * 2.6, BALKP.z + 1.6, 0, .9); z.rotation.x = lerp(-1.4, -.2, clamp((L.lt - .9) / .4));
  cm([BALKP.x + 3, BALKP.y + 3.2, BALKP.z + 5, BALKP.x + 1.6, BALKP.y + .4, BALKP.z + 1.6, 40], [BALKP.x + 2.6, BALKP.y + 2.6, BALKP.z + 4.2, BALKP.x + 1.6, BALKP.y + .6, BALKP.z + 1.6, 38], L.k); }, [[.3, 'paper_slide', .8]]);
// 115 «Darauf stand nur ein einziges Wort.» la carta de cerca (el espectador lee URLAUB en rojo sobre verde)
shot(133.21, 'C', null, L => { stSet({ night: true }); const z = show(ZETTEL, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 0, 1); cm([BALKP.x + 2, BALKP.y + 3.1, BALKP.z + 6.4, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 40], [BALKP.x + 2, BALKP.y + 3.05, BALKP.z + 5.8, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 38], L.k); }, [[.2, 'paper_rustle', .6]]);
// 116 «Aber für mich war der Zettel» Theo mira el papel, entrecierra los ojos
shot(134.89, 'S', null, L => { stSet({ night: true }); put(theo, BALKP.x + 3, BALKP.y, BALKP.z + 1.4, .15); actuar(theo, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); inHand(ZETTEL, theo, 'R', [-.6, .4, .8], .8);
  onFace(theo, 6, 0, .4, 40, L.k); }, [[.2, 'hmm', .7]]);
// 117 «leer.» lo que ve Theo: el mismo papel... vacío
shot(135.83, 'F', 'punch', L => { stSet({ night: true }); const z = show(ZETTEL0, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 0, 1); cm([BALKP.x + 2, BALKP.y + 3.1, BALKP.z + 6, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 40], [BALKP.x + 2, BALKP.y + 3.05, BALKP.z + 5.6, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 38], L.k); badge('q', '?', W * .72, H * .3, clamp(L.lt / .2)); }, [[0, 'impact', .5]]);
// 118 «Also blieb nur ein Verdächtiger.» desde el balcón, zoom lento a la plaza: la corona brilla entre la multitud
shot(136.11, 'Z', 'slow', L => { stSet({ night: true }); put(jonte, 6, 0, 30, PI * .8); cara(jonte, L.T, { expr: 'smug' }); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); crowdAt(L, 6, 30, 12, 4, 12, 6, { mode: 'walk', full: true, avoid: [[6, 30]] });
  cm([BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 6, 3, 30, 46], [BALKP.x + 4, BALKP.y + 1, BALKP.z + 6, 6, 4.4, 30, 18], L.k, easeIn); }, [[.1, 'crowd_murmur', .6]]);
// 119 «Der, der am meisten zu verlieren» Jonte con una montaña de regalos detrás
shot(137.37, 'W', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); GESCH.forEach((g, i) => show(g, 6 - 4 + (i % 5) * 2, Math.floor(i / 5) * 1.7, 27 - (i % 2), i * .3, 1));
  onBody(jonte, 13, .2, .12, 42, L.k, 11); }, [[.2, 'box_drop', .6]]);
// 120 «hatte.» Jonte sonríe de lado
shot(138.67, 'C', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); onFace(jonte, 5.4, 0, 0, 40, L.k); }, [[.1, 'sparkle', .5]]);
// 121 «Wer jeden Tag Geschenke kriegt, will» Jonte rompe papel tras papel, confeti
shot(139.12, 'S', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, { aLx: 1.4 + Math.sin(L.T * 12) * .3, aRx: 1.4 - Math.sin(L.T * 12) * .3, aLe: 1, aRe: 1 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const g = show(GESCH[2], 6, 0, 32, 0, 1.1); g.LID.rotation.x = -clamp(L.lt / .4) * 1.8;
  confetti(V(6, 2, 32), L.t0 + .3, L.T, 40, .5); onBody(jonte, 11, -.3, .12, 42, L.k, 9.6); }, [[.2, 'paper_tear', 1], [.6, 'paper_tear', .7]]);
// 122 «doch nie, dass Weihnachten aufhört.» Theo, detective, entrecierra los ojos tras una farola
shot(140.5, 'Z', null, L => { stSet({ day: true, c: V(-22, 0, 30) }); put(theo, -22, 0, 30, .6); actuar(theo, 0, [[0, { ...GEST.think, headX: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); onFace(theo, 6, 0, .3, 40, L.k); }, [[.2, 'hmm', .8], [.5, 'suspense_sting', .6]]);
// 123 «Aber es gab ein Problem.» zoom lento hacia la cima del Rodelberg y la Schanze
shot(141.8, 'R', 'slow', L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); cm([RBX, 8, 60, RBX, 30, -50, 50], [RBX, 22, 0, RBX, 38, -60, 40], L.k, easeIn); }, [[.1, 'wind_howl', .7]]);
// 124 «Unser Rodelberg hat ein Gesetz:» pergamino clavado en un poste: GESETZ DES KÖNIGS
const GESETZ = P_(textPlane(5, 6, 300, 360, (c, w, h) => { c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a2a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'GESETZ', w / 2, 50, 50, '#8a1a1a'); ['Nur wer von der', 'SCHANZE', 'gefahren ist,', 'darf mit dem', 'KÖNIG', 'sprechen.'].forEach((t, i) => txt(c, t, w / 2, 110 + i * 40, t === t.toUpperCase() ? 38 : 28, '#3a2a1a')); }));
shot(142.84, 'F', null, L => { rbSet({ c: V(RBX + 10, 0, 40) }); show(GESETZ, RBX + 10, 5, 40, -.2); cm([RBX + 11.4, 5, 48, RBX + 10, 5, 40, 40], [RBX + 11.2, 5, 46.6, RBX + 10, 5, 40, 38], L.k); }, [[.1, 'paper_unroll', .9]]);
// 125 «Nur wer von der Schanze gefahren» un niño baja por la pista y salta la Schanze
shot(144.17, 'W', null, L => { rbSet(); const c = KIDS[3]; const z = lerp(-50, -20, L.k), y = RB.hgt(z) + 2 + Math.sin(clamp(L.k * 1.4) * PI) * 6; put(c, RBX, y, z, 0); actuar(c, 0, [[0, { ...sitPose(), aLx: 2.4, aRx: 2.4 }]], { T: L.T, weight: false }); laughF(c, L.T); show(SLED2, RBX, y - .2, z, 0);
  cm([RBX + 26, y + 4, z + 20, RBX, y, z, 46], [RBX + 24, y + 4, z + 16, RBX, y, z, 44], L.k); }, [[.05, 'sled_slide', .9], [.5, 'kid_yay', .7]]);
// 126 «ist, darf mit dem König sprechen.» arriba, el niño habla con Jonte; los demás esperan detrás de una cuerda
shot(145.3, 'S', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, .5); actuar(jonte, 0, [[0, { aRx: .6, aRe: 1.2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'smug'); put(KIDS[3], p.x + 3, p.y, p.z + 2, -PI / 2 - .3); actuar(KIDS[3], 0, [[0, GEST.lean_in]], { T: L.T }); cara(KIDS[3], L.T, { expr: 'happy', mouth: 'talk' });
  cm([p.x - 6, p.y + 4, p.z + 12, p.x + 1.4, p.y + 3, p.z, 42], [p.x - 5, p.y + 4, p.z + 11, p.x + 1.4, p.y + 3, p.z, 40], L.k); }, [[.2, 'murmur', .6]]);
// 127 «Zur Schanze führen einunddreißig Stufen aus» los escalones de hielo subiendo, grúa
shot(146.83, 'R', null, L => { rbSet(); const a = RB.STEPS[0], b = RB.STEPS[30]; cm([a.x + 8, a.y + 4, a.z + 6, a.x, a.y, a.z - 10, 48], [a.x + 8, b.y - 6, lerp(a.z, b.z, .55), b.x, b.y, b.z, 46], L.k); badge('cyan', '31 STUFEN', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'ice_creak', .8]]);
// 128 «Eis.» un escalón brillante de hielo, una gota resbala
shot(148.7, 'C', null, L => { rbSet(); const a = RB.STEPS[2]; cm([a.x + 3, a.y + 1.4, a.z + 3, a.x, a.y, a.z, 38], [a.x + 2.6, a.y + 1.2, a.z + 2.6, a.x, a.y, a.z, 36], L.k); }, [[.1, 'ice_crack', .8]]);
// 129 «Ich schaffte eine.» Theo en el primer escalón, las piernas temblando
shot(149.21, 'Z', null, L => { rbSet(); const s = RB.STEPS[0]; put(theo, s.x, s.y, s.z, PI); actuar(theo, 0, [[0, { aLx: .8, aLz: .6, aRx: .8, aRz: .6, crouch: .2 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); onBody(theo, 11, .5, .1, 42, L.k, 9.5); badge('cyan', '1', W * .75, H * .3, clamp(L.lt / .2)); }, [[.1, 'step_ice', .9]]);
// 130 «Dann zwei.» segundo escalón, Theo se agarra a la cuerda
shot(149.94, 'S', null, L => { rbSet(); const s = RB.STEPS[1]; put(theo, s.x, s.y, s.z, PI); actuar(theo, 0, [[0, { aLx: 1.6, aLz: .9, aLe: .3, aRx: .6, crouch: .25 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'shock', mouth: 'grimace' }); onBody(theo, 10, -.6, .15, 42, L.k, 9); badge('cyan', '2', W * .75, H * .3, clamp(L.lt / .2)); }, [[.1, 'step_ice', .9]]);
// 131 «Dann rutschte ich auf dem Bauch» Theo resbala y baja de barriga por los escalones
shot(150.61, 'F', null, L => { rbSet(); const k = clamp(L.lt / .9), s0 = RB.STEPS[1], s1 = V(RB.STEPS[0].x, RB.hgt(36), 36); const p = s0.clone().lerp(s1, k); put(theo, p.x, p.y + .6, p.z, PI); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = -1.4;
  actuar(theo, 0, [[0, { aLx: 2.8, aRx: 2.8, lLx: .1, lRx: .1 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(p, L.t0 + .2, L.T, 6, .5); cm([p.x + 14, p.y + 6, p.z + 6, p.x, p.y, p.z, 44], [p.x + 14, p.y + 5, p.z + 9, p.x, p.y, p.z, 42], L.k); }, [[.05, 'slide_whoosh', 1], [.3, 'bump', .7]]);
// 132 «wieder runter.» aterriza abajo, el casco rebota
shot(151.6, 'C', 'punch', L => { rbSet(); put(theo, RB.STEPS[0].x, RB.hgt(36), 36, PI); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = -1.5; theo.root.position.y += .5; actuar(theo, 0, [[0, { aLx: 2.4, aRx: 2.4 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'tired', mouth: 'grimace' }); dust(V(RB.STEPS[0].x, 0, 36), L.t0, L.T, 10, .9);
  cm([RB.STEPS[0].x + 10, RB.hgt(36) + 5, 44, RB.STEPS[0].x, RB.hgt(36) + 1, 36, 42], [RB.STEPS[0].x + 9, RB.hgt(36) + 4.6, 43, RB.STEPS[0].x, RB.hgt(36) + 1, 36, 40], L.k); }, [[0, 'thud', 1], [.2, 'helmet_bonk', .8]]);
// al pie: Jonte junto al montón de nieve con su corte; Theo se acerca
const BOT = V(RBX + 26, 0, 34);
// 133 «„Entschuldigung, Eure Majestät.“» Theo hace una reverencia torpe ante Jonte
shot(152.36, 'W', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); put(theo, BOT.x, RB.hgt(BOT.z + 5), BOT.z + 5, PI); actuar(theo, 0, [[0, { lean: .5, headX: .2, aLx: .3, aRx: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'worried');
  crowdAt(L, BOT.x, BOT.z, 8, 7, 13, 12, { mode: 'idle', full: true, avoid: [[BOT.x, BOT.z], [BOT.x, BOT.z + 5]], face: V(BOT.x, 3, BOT.z + 2) }); cm([BOT.x + 9, 5, BOT.z + 6, BOT.x, 3.5, BOT.z + 2.5, 44], [BOT.x + 8, 5, BOT.z + 5, BOT.x, 3.5, BOT.z + 2.5, 42], L.k); }, [[.1, 'shuffle', .6]]);
// 134 «Jonte schaute über meinen Helm hinweg.» cámara baja tras Theo: Jonte mira por encima de él, aburrido
shot(153.9, 'Z', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.25, headY: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'tired' }); put(theo, BOT.x, RB.hgt(BOT.z + 3.5), BOT.z + 3.5, PI); cara(theo, L.T, { expr: 'worried' });
  cm([BOT.x - 2.6, 3.4, BOT.z + 9, BOT.x, 5.2, BOT.z, 44], [BOT.x - 2.4, 3.6, BOT.z + 8.4, BOT.x, 5.4, BOT.z, 42], L.k); }, [[.2, 'wind_soft', .6]]);
// 135 «„Könige diskutieren nicht.“» Jonte se da la vuelta con la bufanda al viento
shot(155.97, 'C', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, lerp(0, PI * .8, easeInOut(clamp((L.lt - .7) / .5)))); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'smug'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.7, 'cloth_whip', .8]]);
// 136 «Und bevor ich noch etwas sagen» Theo abre la boca, levanta un dedo
shot(157.41, 'S', null, L => { rbSet({ c: BOT }); put(theo, BOT.x, RB.hgt(BOT.z + 3.5), BOT.z + 3.5, 0); actuar(theo, 0, [[0, { aRx: 1.8, aRe: 1.4, aRz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'o' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.3, 'inhale', .6]]);
// 137 «konnte, schubste mich jemand in den» un niño grande empuja a Theo por la espalda
shot(158.59, 'W', null, L => { rbSet({ c: BOT }); const k = clamp(L.lt / .5); put(theo, BOT.x - 2, RB.hgt(BOT.z + 1), BOT.z + 1 + k * 2, PI / 2 - .4); actuar(theo, 0, [[0, {}], [.3, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' });
  const c = KIDS[9]; put(c, BOT.x - 5, RB.hgt(BOT.z), BOT.z - 1 + k * 1.5, PI / 2 - .4); heightTo(c, 1.15); actuar(c, 0, [[0, {}], [.15, GEST.push]], { T: L.T }); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); cm([BOT.x + 8, 5, BOT.z + 10, BOT.x - 3, 3, BOT.z + 1, 44], [BOT.x + 7, 5, BOT.z + 9, BOT.x - 3, 3, BOT.z + 1, 42], L.k); }, [[.25, 'push', 1], [.35, 'oof', .8]]);
// 138 «großen Schneehaufen.» Theo vuela de cabeza al gran montón de nieve
shot(159.68, 'F', 'punch', L => { rbSet({ c: V(RBX, 0, 52) }); const k = clamp(L.lt / .45); put(theo, RBX + lerp(5, 0, k), 3 + Math.sin(k * PI) * 2 + (1 - k) * 0, 52 + lerp(-6, 0, k), PI / 2); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = lerp(0, -1.2, k);
  actuar(theo, 0, [[0, GEST.shock]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(RBX, 3.5, 52), L.t0 + .45, L.T, 14, 1.3); cm([RBX + 10, 6, 66, RBX, 3, 52, 46], [RBX + 9, 6, 64, RBX, 3, 52, 44], L.k); }, [[.4, 'snow_poof', 1], [.45, 'thud_soft', .8]]);
// 139 «Ich fiel nicht mal um.» el polvo se asienta: Theo de pie, clavado
const stuck = (L, ex = 'shock') => { put(theo, RBX, 1.6, 52, 0); actuar(theo, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1 }]], { T: L.T }); cara(theo, L.T, { expr: ex }); };
shot(160.59, 'C', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'shock'); dust(V(RBX, 3.5, 52), L.t0 - .6, L.T, 10, 1.3); cm([RBX + 2, 6, 64, RBX, 4.6, 52, 42], [RBX + 2, 6, 62, RBX, 4.6, 52, 40], L.k); }, [[.1, 'snow_settle', .7]]);
// 140 «Ich steckte einfach senkrecht im Schnee,» plano entero: Theo hundido hasta la cintura, brazos pegados
shot(161.57, 'W', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'tired'); cm([RBX - 8, 5, 64, RBX, 3.6, 52, 44], [RBX - 7, 5, 62, RBX, 3.6, 52, 42], L.k); }, [[.2, 'snow_crunch', .7]]);
// 141 «wie eine Karotte mit Helm, während» la cara de Theo y al lado una zanahoria clavada en la nieve con un mini casco
const KAROTTE = P_(new THREE.Group()); { const c = new THREE.Mesh(new THREE.ConeGeometry(.5, 2.6, 10), mat(0xff7a1a, { roughness: .6 })); c.rotation.x = PI; KAROTTE.add(c); for (let i = 0; i < 4; i++) { const l = box(.12, 1, .06, mat(0x2a8a2a), .02, KAROTTE, Math.cos(i) * .15, 1.7, Math.sin(i) * .15); l.rotation.z = (i - 1.5) * .3; } }
shot(163.4, 'Z', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'tired'); show(KAROTTE, RBX + 2.2, 4.6, 53.4, 0, 1); cm([RBX + 1.2, 5.6, 59, RBX + 1.1, 5, 52.6, 40], [RBX + 1.2, 5.5, 58, RBX + 1.1, 5, 52.6, 38], L.k); badge('tag', 'KAROTTE MIT HELM', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.2, 'boing', .5]]);
// 142 «hundertsechzig Kinder riefen:» un círculo de niños alrededor del montón: 160
shot(164.6, 'R', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'sad'); crowdAt(L, RBX, 52, 26, 9, 20, 3, { mode: i => i % 3 ? 'point' : 'cheer', full: true, face: V(RBX, 3, 52) }); cm([RBX, 26, 82, RBX, 2, 52, 50], [RBX + 6, 24, 78, RBX, 2, 52, 48], L.k); badge('gold', '160', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'crowd_laugh', .9]]);
// 143 «„Ofenhocker!» tres niños gritan con las manos en la boca
shot(165.93, 'C', null, L => { rbSet({ c: V(RBX, 0, 52) }); [KIDS[4], KIDS[7], KIDS[11]].forEach((c, i) => { put(c, RBX - 4 + i * 4, RB.hgt(64), 64, PI + (i - 1) * .2); actuar(c, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .15 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shout', mouth: 'open_smile' }); });
  cm([RBX + 1, 5, 54, RBX, 4, 64, 42], [RBX + 1, 5, 55, RBX, 4, 64, 40], L.k); bubble(KIDS[7], 'OFENHOCKER!', clamp(L.lt / .2)); }, [[.05, 'kids_shout', 1]]);
// 144 «Ofenhocker!“» más niños señalando; Theo baja la mirada
shot(166.76, 'F', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'sad'); POST.push(() => actuar(theo, 0, [[0, { headX: .45, aLx: .1, aRx: .1 }]], { T: L.T })); tears(theo, L.T); cm([RBX + .8, 5.4, 57.6, RBX, 5, 52, 40], [RBX + .8, 5.3, 57, RBX, 5, 52, 38], L.k); }, [[.05, 'kids_shout', .9], [.3, 'sniff', .6]]);
// 145 «Ich hätte aufgeben können.» de noche: Theo sentado en un banco de la plaza, solo, nieve cayendo
shot(167.31, 'B', null, L => { stSet({ night: true, c: V(-30, 0, 34) }); sit(theo, -30, 2.4, 34, 0, L, { aLx: .4, aRx: .4, aLe: .8, aRe: .8, headX: .4 }); cara(theo, L.T, { expr: 'sad' }); breath(theo, L); cm([-30, 5, 48, -30, 3, 34, 44], [-30, 5, 46, -30, 3, 34, 42], L.k); }, [[.1, 'wind_soft', .8]]);
// 146 «Aber in sechs Tagen war die» el calendario de Adviento: 6
shot(168.63, 'Z', null, L => { kuSet(); cm([KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 38], [KUX - 14.2, 9.5, -2, KUX - 16.5, 9.5, -3, 34], L.k); }, [[.1, 'clock_tick', .9]]);
// 147 «Abstimmung.» 6 TAGE
shot(169.6, 'F', 'punch', L => { kuSet(); cm([KUX - 14, 9.5, -2, KUX - 16.5, 9.5, -3, 36], [KUX - 14.2, 9.5, -2.2, KUX - 16.5, 9.5, -3, 34], L.k); badge('red', '6 TAGE', W / 2, H * .4, clamp(L.lt / .2)); }, [[0, 'impact', .6]]);
// 148 «Und ich hatte einen Plan.» Theo se levanta del banco con una sonrisa decidida
shot(170.07, 'C', null, L => { stSet({ night: true, c: V(-30, 0, 34) }); put(theo, -30, 0, 34, 0); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined', mouth: 'smile' }); onFace(theo, 5.6, 0, 0, 40, L.k); }, [[.1, 'whoosh_up', .7]]);
// 149 «Also versuchte ich es anders.» Theo se pone gafas de sol y una barba falsa de algodón
const BARTF = P_(sphere(.6, mat(0xffffff, { roughness: 1 }), scene, 0, 0, 0, 12, 10));
shot(170.91, 'W', null, L => { stSet({ day: true, c: V(-20, 0, 30) }); put(theo, -20, 0, 30, .3); actuar(theo, 0, [[0, { aLx: 2, aLe: 2, aRx: 2, aRe: 2, aLz: -.2, aRz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); POST.push(() => { const h = hp(theo); const a = theo.root.rotation.y; show(BARTF, h.x + Math.sin(a) * .75, h.y - .5, h.z + Math.cos(a) * .75, a, 1).scale.set(.8, .55, .4); });
  onFace(theo, 6, 0, 0, 40, L.k); }, [[.2, 'cloth', .7], [.5, 'sneaky_pluck', .7]]);
// 150 «Ich folgte ihm, um ihn zu» Jonte pasea por el mercadillo; Theo lo sigue de puntillas a distancia
shot(172.17, 'S', null, L => { stSet({ day: true, c: V(0, 0, 34) }); walk(jonte, L, -8, 36, PI / 2, 2.2, 0, 'happy'); put(theo, -16 + L.lt * 2, 0, 36.5, PI / 2); actuar(theo, 0, [[0, GEST.sneak]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); crowdAt(L, -4, 30, 6, 6, 12, 4, { mode: 'walk' });
  cm([-6, 6, 54, -8, 3, 36, 46], [-4, 6, 52, -5, 3, 36, 44], L.k); }, [[.1, 'tiptoe', .9]]);
// 151 «erwischen.» Theo se asoma por detrás del muñeco de nieve
shot(173.2, 'C', null, L => { stSet({ day: true, c: V(-15, 0, 9) }); put(theo, -12.6, 0, 11, .4); actuar(theo, 0, [[0, { lean: .2, twist: .3, headY: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); cm([-6, 5, 18, -13, 4.4, 10.5, 42], [-6.6, 5, 17, -13, 4.4, 10.5, 40], L.k); }, [[.2, 'peek', .6]]);
// 152 «Den ganzen Tag war er der» Jonte salta con el trineo, la gente aplaude
shot(173.67, 'R', null, L => { rbSet(); const p = salto(L, 0, .5); crowdAt(L, RBX, 30, 10, 6, 14, 2, { mode: 'cheer', face: p }); cm([RBX + 22, p.y, p.z + 26, RBX, p.y, p.z, 50], [RBX + 20, p.y + 1, p.z + 22, RBX, p.y, p.z, 48], L.k); }, [[.1, 'whoosh', .8], [.4, 'crowd_cheer', .6]]);
// 153 «König.» los niños le ponen una capa / le aplauden; Jonte saluda como un rey
shot(174.67, 'C', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); onBody(jonte, 10, 0, .12, 42, L.k, 8.6); }, [[.1, 'fanfare', .5]]);
// 154 «Saltos,» voltereta rápida (de lado)
shot(174.99, 'W', null, L => { rbSet(); const p = salto(L, 0, .9); cm([RBX - 18, p.y, p.z, RBX, p.y, p.z, 46], [RBX - 17, p.y, p.z + 2, RBX, p.y, p.z, 44], L.k); }, [[.05, 'whoosh', .9]]);
// 155 «Winken,» Jonte saluda a la multitud desde la Schanze
shot(175.66, 'S', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); cara(jonte, L.T, { expr: 'happy', mouth: 'open_smile' }); onBody(jonte, 9, 0, .1, 42, L.k, 8); }, [[.1, 'crowd_cheer', .6]]);
// 156 «Geschenke auspacken,» Jonte arranca el papel de un regalo
shot(176.31, 'Z', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, lean: .2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const g = show(GESCH[4], 6, 0, 32.2, 0, 1); g.LID.rotation.x = -clamp(L.lt / .3) * 1.9; confetti(V(6, 2, 32), L.t0 + .1, L.T, 30, .4);
  onBody(jonte, 9, .3, .15, 42, L.k, 8); }, [[.05, 'paper_tear', 1]]);
// 157 «fünf Lebkuchenherzen.» Jonte con cinco corazones de Lebkuchen colgados al cuello; muerde uno
shot(177.21, 'C', null, L => { stSet({ day: true, c: V(40, 0, 0) }); put(jonte, 34, 0, 4, -PI / 2 + .6); actuar(jonte, 0, [[0, { aRx: 2.3, aRe: 2.4, aRz: -.3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy', mouth: Math.sin(L.T * 12) > 0 ? 'o' : 'smile' });
  HERZ.forEach((h, i) => { POST.push(() => { jonte.root.updateMatrixWorld(true); const p = jonte.root.localToWorld(V((i - 2) * .55, 2.4 - Math.abs(i - 2) * .2, .9)); show(h, p.x, p.y, p.z, jonte.root.rotation.y, .9); }); }); onFace(jonte, 7, 0, 0, 40, L.k); badge('gold', '5', W * .78, H * .3, clamp(L.lt / .2)); }, [[.1, 'crunch', 1], [.5, 'munch', .7]]);
// 158 «Ich versteckte mich hinter dem Glühweinstand,» Theo agachado detrás del puesto, asomando el casco rosa
shot(178.12, 'W', null, L => { stSet({ day: true, c: V(32, 0, 20) }); const p = V(36.5, 0, 25); put(theo, p.x, 0, p.z, -2.4); actuar(theo, 0, [[0, GEST.sneak]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); put(froehlich, 30.5, 0, 17.5, -PI / 2 - .55 + PI); cara(froehlich, L.T, { expr: 'happy' });
  cm([42, 6, 34, 35, 3, 22, 44], [41, 6, 33, 35, 3, 22, 42], L.k); }, [[.1, 'tiptoe', .7], [.4, 'pour', .6]]);
// 159 «hinter einem dicken Rentier und einmal» Theo pegado a la barriga de un reno gordo, el reno lo mira
shot(179.9, 'C', null, L => { stSet({ day: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, .3); r.HEAD.rotation.x = .2; r.HEAD.rotation.y = .6 + Math.sin(L.T * 2) * .1; put(theo, -26.5, 0, 46, .4 + PI); actuar(theo, 0, [[0, { ...GEST.sneak, crouch: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' });
  cm([-18, 6, 58, -28, 3.6, 44, 46], [-19, 6, 56, -28, 3.6, 44, 44], L.k); }, [[.2, 'reindeer_snort', .8]]);
// 160 «sogar in einem Geschenkkarton.» una caja de regalo gigante: la tapa se levanta y asoma el casco rosa
shot(181.53, 'Z', null, L => { stSet({ day: true, c: V(10, 0, 36) }); const g = show(GESCH[5], 4, 0, 34, .2, 2.4); g.LID.rotation.x = -clamp((L.lt - .3) / .4) * .7; put(theo, 4, lerp(-.6, 1.4, clamp((L.lt - .3) / .4)), 34.6, .2); actuar(theo, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); theo.blob.visible = false;
  cm([6, 7, 50, 4, 4, 34, 44], [5.6, 7, 48, 4, 4, 34, 42], L.k); }, [[.3, 'box_creak', .9]]);
// 161 «Stundenlang passierte nichts.» timelapse: el reloj gira, las sombras corren; Theo aburrido dentro de la caja
shot(182.85, 'R', null, L => { stSet({ day: true, c: V(4, 0, 34) }); ST.RH.setClock(10 + L.k * 7, (L.lt * 600) % 60, .2); sh(V(4, 0, 34), 30); sun.position.x += Math.sin(L.k * 3) * 80; const g = show(GESCH[5], 4, 0, 34, .2, 2.4); g.LID.rotation.x = -.6; put(theo, 4, 1.2, 34.6, .2); actuar(theo, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: 2, aRe: 2, headZ: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired' }); theo.blob.visible = false;
  crowdAt(L, 4, 34, 8, 8, 16, 7, { mode: 'run', speed: 26 }); cm([6, 8, 52, 4, 4, 34, 46], [5.6, 8, 50, 4, 4, 34, 44], L.k); badge('tag', '3 STUNDEN SPÄTER', W / 2, H * .2, clamp((L.lt - .3) / .3)); }, [[.1, 'clock_fast', .9]]);
// 162 «Aber in der Dämmerung, als alle» la plaza al anochecer, la gente se va
shot(184.21, 'W', null, L => { stSet({ c: V(0, 0, 30) }); crowdAt(L, 0, 34, 16, 5, 20, 8, { mode: 'walk', dir: PI, list: [...KIDS, ...ELT] }); cm([8, 14, 52, 0, 6, 20, 50], [7, 13, 50, 0, 6, 20, 48], L.k); }, [[.1, 'footsteps_crowd', .8], [.5, 'church_bell', .6]]);
// 163 «zum Heiligabend nach Hause gingen, ging» familias con farolillos entrando en casa, ventanas cálidas
shot(185.37, 'S', null, L => { stSet({ c: V(-40, 0, 50) }); for (let i = 0; i < 4; i++) { walk(ELT[i], L, -46 + i * 4, 44, PI, 1.6, i, 'happy'); walk(KIDS[i + 10], L, -44 + i * 4, 45, PI, 1.6, i + 3, 'happy'); } winLit(2.2); cm([-30, 6, 30, -42, 5, 52, 46], [-31, 6, 31, -42, 5, 52, 44], L.k); }, [[.1, 'door_close', .7], [.5, 'bells_church', .6]]);
// 164 «der König nicht.» la plaza vacía y Jonte solo junto al árbol, mirando alrededor
shot(186.88, 'Z', 'slow', L => { stSet({ c: V(-20, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); cara(jonte, L.T, { expr: 'neutral' }); actuar(jonte, 0, [[0, {}]], { T: L.T }); cm([-4, 8, 40, -22, 3, 20, 50], [-10, 6, 32, -22, 4, 20, 36], L.k, easeIn); }, [[.1, 'wind_soft', .8]]);
// 165 «Er schaute nach links und nach» Jonte mira a la izquierda
shot(187.68, 'C', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); actuar(jonte, 0, [[0, { headY: -.9 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sus' }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.2, 'whoosh_soft', .4]]);
// 166 «rechts.» y a la derecha
shot(188.61, 'F', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); actuar(jonte, 0, [[0, { headY: .9 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sus' }); onFace(jonte, 6, -.2, 0, 40, L.k); }, [[.1, 'whoosh_soft', .4]]);
// 167 «Er nahm seine Krone ab.» se quita la corona con las dos manos
shot(189.17, 'Z', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); const k = clamp(L.lt / .6); jonte.props.crown.position.y = 1.4 + k * 1.2; actuar(jonte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.8, aRe: 1.8, aLz: -.2, aRz: -.2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'neutral' });
  POST.push(() => { jonte.props.crown.position.y = 1.4; }); onFace(jonte, 6.5, 0, .5, 40, L.k); }, [[.2, 'metal_ting', .7]]);
// 168 «Und er kroch in die leere» Jonte gatea hacia la Krippe oscura
shot(190.31, 'W', null, L => { krNight({ tl: 0 }); jonte.props.crown.visible = false; kput(jonte, 0, lerp(9, 5, L.k), PI, 1.2); actuar(jonte, 0, [[0, crawlP(L.T)]], { T: L.T, weight: false }); cara(jonte, L.T, { expr: 'neutral' });
  kcam(L, [8, 5, 14, 0, 2, 4, 46], [7, 5, 13, 0, 2, 3, 44]); }, [[.1, 'straw_rustle', .9]]);
// 169 «Krippe auf dem Weihnachtsmarkt.» plano general: la Krippe con su farolillo en el mercadillo nevado
shot(191.32, 'S', null, L => { krNight({ tl: 0 }); kcam(L, [5, 7, 20, 0, 5, 0, 50], [4, 7, 18, 0, 5, 0, 48]); }, [[.1, 'wind_soft', .7], [.5, 'bell_tiny', .5]]);
// 170 «Ich kroch hinterher.» Theo gatea detrás, el casco rosa delante
shot(192.5, 'C', null, L => { krNight({ tl: 0 }); kput(theo, 1, lerp(10, 7, L.k), PI, 1.1); actuar(theo, 0, [[0, crawlP(L.T)]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'sus' }); kcam(L, [3, 3, 2, 1, 2, 9, 42], [3, 3, 2.6, 1, 2, 8, 40]); }, [[.1, 'straw_rustle', .8]]);
// 171 «Und was ich da sah, veränderte» zoom lento hacia el interior oscuro: un haz de linterna
shot(193.34, 'Z', 'slow', L => { krNight({ tl: 30 }); kcam(L, [0, 4, 16, -2, 3, -2, 46], [-.5, 3.4, 7, -2.6, 3, -2.4, 40], easeIn); }, [[.1, 'heartbeat', .8]]);
// 172 «alles.» golpe de luz: la linterna se enciende
shot(194.5, 'F', 'punch', L => { krNight({ tl: 60 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1, 4, 8, -3, 5, -2, 44], [1, 4, 7.4, -3, 5, -2, 42]); }, [[0, 'impact', .7], [.05, 'flashlight_click', .9]]);
// 173 «Im Stroh stand eine Rakete.» el cohete de papel de regalo en la paja, con su mecha
shot(195.06, 'W', null, L => { krNight({ tl: 50, lx: 0, lz: 2 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [2, 3, 7, -3.2, 5, -2.2, 46], [1.4, 4, 6.4, -3.2, 6, -2.2, 44]); badge('gold', 'RAKETE', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'magic_chime', .8]]);
// 174 «Größer als er.» Jonte de pie junto al cohete: el cohete le saca dos cabezas
shot(196.5, 'C', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.6, -1.6, 0); actuar(jonte, 0, [[0, { aLx: .4, aLz: .5, aLe: 1.6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); kcam(L, [-1.4, 5, 10, -1.8, 5.4, -2, 46], [-1.4, 5, 9.4, -1.8, 5.4, -2, 44]); }, [[.2, 'whoosh_soft', .4]]);
// 175 «Gebaut aus Geschenkpapier, Keksdosen und vier» recorrido de cerca: papel de estrellas, la lata de galletas
shot(197.36, 'S', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [0, 3, 2.6, -3.2, 3, -2.2, 40], [0, 8, 2.4, -3.2, 7.6, -2.2, 40]); }, [[.1, 'paper_rustle', .7], [.6, 'tin_tap', .8]]);
// 176 «Jahren Socken.» las aletas: cuatro calcetines rellenos
shot(199.5, 'Z', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [.4, 2.6, 2.8, -3.2, 1.6, -2.2, 40], [.2, 2.4, 2.4, -3.2, 1.6, -2.2, 38]); badge('tag', 'SOCKEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'cloth', .7]]);
// 177 «Daneben lag ein Buch, dick wie» el libro gordísimo en la paja, abierto boca abajo
shot(200.19, 'W', null, L => { krNight({ tl: 50, lx: 2, lz: 2 }); const b = BUCHP(); show(BUCH, b.x, b.y, b.z, KRY + .3, 1.5).rotation.x = -PI / 2; kcam(L, [4.4, 3, 4, 2.6, .4, .6, 40], [4, 2.6, 3.4, 2.6, .4, .6, 38]); }, [[.2, 'book_thud', .8]]);
// 178 «ein Christstollen:» al lado, un Stollen de verdad del mismo tamaño (comparación)
const STOLLEN = P_(new THREE.Group()); { const b = cyl(1, 1, 3.4, mat(0xd8a868, { roughness: .8 }), 16, STOLLEN, 0, .7, 0); b.rotation.z = PI / 2; b.scale.set(1, .7, 1); const s = cyl(1.02, 1.02, 3.42, mat(0xffffff, { roughness: 1 }), 16, STOLLEN, 0, .78, 0); s.rotation.z = PI / 2; s.scale.set(1, .7, 1); s.material.transparent = true; s.material.opacity = .85; }
shot(201.4, 'C', null, L => { krNight({ tl: 50, lx: 2, lz: 2 }); const b = BUCHP(); show(BUCH, b.x, b.y, b.z, KRY + .3, 1.5).rotation.x = -PI / 2; const s = kp(4.4, 0, .8); show(STOLLEN, s.x, 0, s.z, KRY, .7); kcam(L, [3.6, 3, 4.6, 3.4, .5, .6, 40], [3.6, 2.8, 4.2, 3.4, .5, .6, 38]); badge('tag', '= CHRISTSTOLLEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'ding', .5]]);
// 179 «„Feuerwerk für Anfänger“.» la portada en primer plano
shot(202.03, 'Z', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(BUCH, b.x, b.y + 1.6, b.z, KRY, 1.5).rotation.x = -.2; kcam(L, [2.6, 2.2, 3.8, 2.6, 1.9, .6, 38], [2.6, 2.1, 3.4, 2.6, 1.9, .6, 36]); }, [[.1, 'page_turn', .7]]);
// 180 «„Du darfst nicht mit mir reden.» Jonte se gira de golpe con la linterna, enfadado
shot(203.31, 'F', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, lerp(PI * .8, 0, easeOut(clamp(L.lt / .3))), 0); actuar(jonte, 0, [[0, { aRx: 1.5, aRe: .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'angry'); inHand(LAMPE, jonte, 'R', [0, -.1, .4], 1);
  const h = hp(jonte); cm([h.x + Math.sin(KRY) * 6, h.y + .4, h.z + Math.cos(KRY) * 6, h.x, h.y - .2, h.z, 40], [h.x + Math.sin(KRY) * 5.4, h.y + .4, h.z + Math.cos(KRY) * 5.4, h.x, h.y - .2, h.z, 38], L.k); }, [[.05, 'cloth_whip', .8]]);
// 181 «Du bist nicht gefahren.“» la linterna apunta a la cara de Theo, que entrecierra los ojos
shot(204.48, 'C', null, L => { krNight({ tl: 26, lx: 1, lz: 4 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aLx: 1.6, aLe: 2, aLz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired', eyes: 'squint' }); FILL.intensity = 60; const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'flashlight_click', .5]]);
// 182 «Ich zeigte ins Stroh.» Theo señala hacia abajo
shot(205.52, 'S', null, L => { krNight({ tl: 50 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aRx: .9, aRe: .1, aRz: .2, headX: .4 }]], { T: L.T }); cara(theo, L.T, { expr: 'smug' }); onBody(theo, 10, 0, .15, 42, L.k, 8.6); }, [[.1, 'straw_rustle', .6]]);
// 183 «„Deine Krone liegt da unten.“» la corona de oro tirada en la paja; Jonte la mira y se pone rojo
shot(206.46, 'Z', null, L => { krNight({ tl: 50 }); const p = kp(0, .3, 1.4); show(KRONE, p.x, .3, p.z, .4, 1); KRONE.rotation.z = .5; kcam(L, [0, 2.4, 4.4, 0, .4, 1.4, 38], [0, 2.2, 4, 0, .4, 1.4, 36]); }, [[.1, 'metal_ting', .9]]);
// 184 «Das Buch war aus der Stadtbibliothek.» el sello azul de la Stadtbibliothek dentro de la tapa
shot(207.62, 'C', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(STAMP, b.x, 1.8, b.z, KRY, 1); kcam(L, [2.6, 2, 3.6, 2.6, 1.8, .6, 38], [2.6, 1.9, 3.2, 2.6, 1.8, .6, 36]); }, [[.1, 'stamp', 1]]);
// 185 «Vor vier Jahren hätte er es» la fecha de devolución: 6. JANUAR — hace 4 años
shot(209.12, 'Z', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(STAMP, b.x, 1.8, b.z, KRY, 1); kcam(L, [2.6, 1.6, 2.4, 2.6, 1.6, .6, 34], [2.6, 1.6, 2.1, 2.6, 1.6, .6, 32]); badge('red', 'VOR 4 JAHREN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'clock_tick', .7]]);
// 186 «zurückgeben müssen.» Jonte encoge los hombros con el libro bajo el brazo
shot(210.12, 'W', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.shrug]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); onBody(jonte, 10, 0, .12, 42, L.k, 8.6); }, [[.2, 'shrug', .6]]);
// 187 «Er hatte es zweihundertfünfzig Mal gelesen.» las páginas pasan solas, gastadas: 250
shot(210.78, 'S', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(BUCH, b.x, b.y + 1.4, b.z, KRY + Math.sin(L.T * 20) * .1, 1.5).rotation.x = -.3; kcam(L, [2.6, 3, 3.6, 2.6, 1.6, .6, 40], [2.6, 2.8, 3.2, 2.6, 1.6, .6, 38]); badge('gold', '250×', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.05, 'page_flip_fast', 1]]);
// 188 «„Aber du liebst doch Weihnachten.» Theo confundido
shot(212.61, 'C', null, L => { krNight({ tl: 40, lx: 1, lz: 3 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, GEST.shrug]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'confused'); const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'hmm', .5]]);
// 189 «Du kriegst jeden Tag Geschenke!“» Theo abre los brazos
shot(213.86, 'W', null, L => { krNight({ tl: 40 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aLx: .9, aLz: 1, aRx: .9, aRz: 1, aLe: .3, aRe: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'confused'); kput(jonte, -1, -.6, 0, 0); jonte.props.crown.visible = false; cara(jonte, L.T, { expr: 'tired' });
  kcam(L, [6, 5, 4, 0, 3.2, 1.2, 44], [5.6, 5, 3.6, 0, 3.2, 1.2, 42]); }, [[.2, 'gesture', .4]]);
// 190 «„Ich kriege jeden Abend dasselbe.» Jonte, cansado, mira al suelo
shot(215.21, 'Z', null, L => { krNight({ tl: 40 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.slump]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'tired'); const h = hp(jonte); cm([h.x + Math.sin(KRY) * 5.8, h.y + .4, h.z + Math.cos(KRY) * 5.8, h.x, h.y - .2, h.z, 40], [h.x + Math.sin(KRY) * 5.2, h.y + .4, h.z + Math.cos(KRY) * 5.2, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'sigh', .8]]);
// 191 «Socken.» una montaña de calcetines cae de golpe del techo del establo
shot(216.63, 'F', 'punch', L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.cower]], { T: L.T }); cara(jonte, L.T, { expr: 'tired' }); SOCK.forEach((s, i) => { const r = RNG(i + 4), t = L.lt - i * .03, y = Math.max(0, 9 - 50 * t * t); const p = kp(-1 + (r() - .5) * 3, 0, -.6 + (r() - .5) * 2); show(s, p.x, y, p.z, i, 1).rotation.z = y > 0 ? t * 9 : PI / 2; });
  kcam(L, [4, 5, 6, -1, 3, -.6, 44], [3.6, 5, 5.6, -1, 3, -.6, 42]); }, [[0, 'cloth_pile', 1]]);
// 192 «Seit vier Jahren.“» Jonte sentado entre calcetines, triste
shot(217.09, 'C', null, L => { krNight({ tl: 40 }); jonte.props.crown.visible = false; const p = kp(-1, 0, -.6); sit(jonte, p.x, .4, p.z, KRY, L, { aLx: .7, aRx: .7, aLe: 1, aRe: 1, headX: .4 }); cara(jonte, L.T, { expr: 'sad' }); SOCK.forEach((s, i) => { const q = kp(-1 + Math.sin(i * 2) * 1.6, 0, -.6 + Math.cos(i * 3) * 1.2); show(s, q.x, .2, q.z, i, 1).rotation.z = PI / 2; }); onFace(jonte, 6.4, 0, .4, 40, L.k); }, [[.1, 'sad_pad', .6]]);
// 193 «„Ich hänge jedes Jahr eine grüne» Jonte saca una bola verde del bolsillo
shot(217.94, 'W', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, { aRx: 1.6, aRe: .5 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sad'); inHand(KUG[0], jonte, 'R', [.3, .1, .5], .9); onBody(jonte, 9, .2, .12, 40, L.k, 7.6, null, 3.8); }, [[.2, 'glass_clink', .7]]);
// 194 «Kugel.» la bola verde reluce a la luz de la linterna
shot(219.3, 'C', null, L => { krNight({ tl: 50 }); const p = kp(0, 3.4, 1.2); show(KUG[0], p.x, p.y, p.z, L.T, 1.2); kcam(L, [0, 3.6, 4, 0, 3.4, 1.2, 36], [0, 3.6, 3.6, 0, 3.4, 1.2, 34]); badge('green', 'GRÜN', W / 2, H * .22, clamp(L.lt / .2)); }, [[.05, 'sparkle', .8]]);
// 195 «Ich will meine Rakete an Silvester» Jonte da unas palmaditas al cohete con orgullo
shot(219.77, 'S', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.4, -1, -.8, 0); actuar(jonte, 0, [[0, { aRx: 1.6, aRz: .6, aRe: .5 + Math.sin(L.T * 10) * .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); kcam(L, [3, 5, 8, -1.8, 4.6, -1.6, 46], [2.6, 5, 7.4, -1.8, 4.6, -1.6, 44]); }, [[.2, 'pat', .8]]);
// 196 «steigen lassen.» sueño: el cohete sale disparado por el tejado al cielo y estalla
shot(221.2, 'Z', null, L => { stSet({ night: true }); dream(); const p = trail(L, kp(-3.2, 4, -2.2), kp(-3.2, 80, -2.2), 0, .5); fw(L, [[.5, KR.x, 82, KR.z, 1.3, 2]]); cm([KR.x + 16, 8, KR.z + 30, KR.x, 40, KR.z, 56], [KR.x + 14, 8, KR.z + 26, KR.x, 50, KR.z, 54], L.k); }, [[.05, 'firework_launch', 1], [.5, 'firework_boom', 1]]);
// 197 «Und ich will den zweiten Band.» Jonte abraza el libro
shot(221.87, 'C', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.hold]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); inHand(BUCH, jonte, 'R', [-.6, .2, .6], 1.1); onBody(jonte, 9, -.2, .12, 40, L.k, 7.6, null, 3.8); }, [[.2, 'book_hug', .5]]);
// 198 «Aber die Bibliothek hat zwischen den» la puerta de la biblioteca: ZWISCHEN DEN JAHREN GESCHLOSSEN
shot(223.09, 'W', null, L => { flSet(); cm([FLX - 4, 9, 2, FLX - 4, 9, -8.5, 44], [FLX - 4, 9.4, 0, FLX - 4, 9.6, -8.5, 42], L.k); }, [[.1, 'door_rattle', .9]]);
// 199 «Jahren zu.» el candado del buzón RÜCKGABE
shot(224.37, 'C', null, L => { flSet(); cm([FLX - 4, 6, -3, FLX - 4, 5.6, -8.6, 40], [FLX - 4, 6, -4, FLX - 4, 5.6, -8.6, 38], L.k); }, [[.1, 'lock_rattle', 1]]);
// 200 «Und zwischen den Jahren sind wir» Jonte en la Krippe hace un gesto de «qué le vamos a hacer»
shot(225.0, 'S', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, .2, 0); actuar(jonte, 0, [[0, GEST.shrug]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'tired'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.2, 'sigh', .6]]);
// 201 «seit vier Jahren.“» 4 JAHRE ZWISCHEN DEN JAHREN, el calendario girando
shot(225.95, 'R', null, L => { kuSet(); cm([KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 40], [KUX - 14, 9.5, -1.6, KUX - 16.5, 9.5, -3, 38], L.k); badge('red', '4 JAHRE', W / 2, H * .3, clamp((L.lt - .1) / .3)); }, [[.1, 'clock_spin', .8]]);
// 202 «Der König war es nicht.» Theo se da cuenta (cara de sorpresa)
shot(226.95, 'Z', null, L => { krNight({ tl: 40, lx: 1, lz: 3 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, GEST.shock]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.05, 'ding_reveal', .8]]);
// 203 «Er steckte genauso fest wie ich.» los dos sentados en la paja, uno al lado del otro, el cohete detrás
shot(227.87, 'W', null, L => { krNight({ tl: 40 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; const a = kp(-1.2, 0, 1), b = kp(1.4, 0, 1); sit(jonte, a.x, .4, a.z, KRY, L, { aLx: .6, aRx: .6, aLe: .8, aRe: .8, headX: .3 }); sit(theo, b.x, .4, b.z, KRY, L, { aLx: .6, aRx: .6, aLe: .8, aRe: .8, headX: .3 }); cara(jonte, L.T, { expr: 'sad' }); cara(theo, L.T, { expr: 'sad' });
  kcam(L, [0, 4, 11, 0, 2.6, 0, 44], [0, 4, 10, 0, 2.6, 0, 42]); }, [[.2, 'straw_rustle', .6]]);
// 204 «Aber wer war es dann?» zoom lento a Theo, interrogación
shot(229.44, 'Z', 'slow', L => { krNight({ tl: 40 }); const b = kp(1.4, 0, 1); sit(theo, b.x, .4, b.z, KRY, L, { ...GEST.think }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 7, 0, 0, 40, L.k, 4.6); badge('q', '?', W * .74, H * .26, clamp((L.lt - .3) / .3)); }, [[.1, 'hmm', .6]]);
// 205 «„Ich helfe dir bei der Rakete.» Theo se levanta y le tiende la mano
shot(230.38, 'C', null, L => { krNight({ tl: 50 }); kput(theo, 1.2, 1.6, -PI / 2, 0); actuar(theo, 0, [[0, { aRx: 1.4, aRe: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'happy'); jonte.props.crown.visible = false; const a = kp(-1.2, 0, 1.4); sit(jonte, a.x, .4, a.z, KRY + PI / 2, L, { headX: -.3 }); cara(jonte, L.T, { expr: 'shock' });
  kcam(L, [0, 4, 8, 0, 3, 1.4, 42], [0, 4, 7.4, 0, 3, 1.4, 40]); }, [[.2, 'cloth', .5]]);
// 206 «Und dann finden wir das Kind» apretón de manos de cerca
shot(231.58, 'F', null, L => { krNight({ tl: 50 }); kput(theo, 1, 1.4, -PI / 2, 0); kput(jonte, -1, 1.4, PI / 2, 0); jonte.props.crown.visible = false; for (const c of [theo, jonte]) actuar(c, 0, [[0, { aRx: 1.4, aRe: .2, aRz: .15 + Math.sin(L.T * 10) * .05 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cara(jonte, L.T, { expr: 'smile' });
  kcam(L, [0, 4, 7.4, 0, 2.8, 1.4, 40], [0, 3.8, 6.8, 0, 2.8, 1.4, 38]); }, [[.1, 'handshake', 1]]);
// 207 «zusammen.“» los dos sonríen; la linterna entre ellos
shot(232.7, 'C', null, L => { krNight({ tl: 50 }); kput(theo, 1, 1.4, -PI / 2 + .5, 0); kput(jonte, -1, 1.4, PI / 2 - .5, 0); jonte.props.crown.visible = false; grin(theo, L.T); grin(jonte, L.T + 1); kcam(L, [0, 4, 7, 0, 3.8, 1.4, 40], [0, 4, 6.4, 0, 3.8, 1.4, 38]); }, [[.1, 'warm_chime', .6]]);
// 208 «Ich hatte keine Ahnung, dass ich» zoom lento sobre Theo sonriendo… la música baja
shot(233.14, 'Z', 'slow', L => { krNight({ tl: 40 }); kput(theo, 1, 1.4, -PI / 2 + .5, 0); cara(theo, L.T, { expr: 'happy' }); onFace(theo, 7, 0, 0, 40, L.k, 4.2); }, [[.1, 'tension_low', .7]]);
// 209 «es schon gefunden hatte.» golpe: el muñeco de nieve sin cara bajo la luna
shot(234.2, 'C', 'punch', L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.4, 18, -15, 10.9, 9, 36], [-15, 11.2, 16.6, -15, 10.9, 9, 34], L.k); }, [[0, 'braam', 1]]);
// ===== D: las tres noches, la mecha, la ciudad que miente, «era yo», la noche peor (235 – 349 s) =====
// vista de Theo: rojo y verde se ven igual (tono oliva apagado)
const pov = () => { GRAY = .08; TINT = 'rgba(190,170,70,.16)'; };
const CORDS = () => RAKETE.cords;
const LUNTE = P_(new THREE.Group()); { for (const [col, x] of [[GRN, -.5], [RED, .5]]) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x, 0, -2), V(x * 1.4, .1, -.6), V(x * .8, .05, .8), V(x * 1.6, .1, 2)]), 20, .16, 8), mat(col, { roughness: .6 })); LUNTE.add(t); } }
const SCHNUR = P_(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(.3, -.8, .1), V(-.2, -1.6, 0), V(.2, -2.4, .1)]), 16, .14, 8), mat(RED, { roughness: .6 })));
// 210 «Wir arbeiteten drei Nächte hintereinander in» montaje: los dos pegan papel de regalo al cohete
shot(235.25, 'W', null, L => { krNight({ tl: 40 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.2, -1.2, -1.2, 0); kput(theo, -5.4, -.4, 1.1, 0);
  for (const [i, c] of [jonte, theo].entries()) { actuar(c, 0, [[0, { aRx: 1.6 + Math.sin(L.T * 9 + i) * .2, aRe: .6, aLx: 1.3, aLe: .8 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); } kcam(L, [-1.6, 6, 10, -2.6, 4, -1.6, 46], [-1.2, 6, 9.4, -2.6, 4, -1.6, 44]); badge('tag', 'NACHT 1', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'tape_rip', .9], [.6, 'paper_rustle', .7]]);
// 211 «der Krippe.» la luna se mueve deprisa sobre el establo: NACHT 2, NACHT 3
shot(237.1, 'R', null, L => { krNight({ tl: 30 }); sky.moon.position.set(lerp(-800, 600, L.k), 500, -1000); kcam(L, [4, 5, 18, 0, 8, 0, 52], [3.6, 5, 17, 0, 9, 0, 50]); badge('tag', L.k < .5 ? 'NACHT 2' : 'NACHT 3', W / 2, H * .18, 1); }, [[.1, 'clock_fast', .7]]);
// 212 «In der letzten Nacht war die» el cohete terminado; los dos dan un paso atrás, orgullosos
shot(237.58, 'Z', null, L => { krNight({ tl: 46 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, 0, 1.4, -.6, 0); kput(theo, -5, 1.6, .5, 0); for (const c of [jonte, theo]) actuar(c, 0, [[0, { aLx: .4, aLz: .8, aLe: 1.6, aRx: .4, aRz: .8, aRe: 1.6 }]], { T: L.T }); grin(jonte, L.T); grin(theo, L.T + 1);
  kcam(L, [-2.4, 6, 13, -2.6, 5, -1.6, 48], [-2.4, 6, 12, -2.6, 5, -1.6, 46]); }, [[.2, 'success_chime', .7]]);
// 213 «Lunte fertig.» la mecha sale del cohete por la paja
shot(238.5, 'C', null, L => { krNight({ tl: 46 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1.6, 2.6, 4, -1, .4, 1, 40], [1.4, 2.4, 3.6, -1, .4, 1, 38]); }, [[.1, 'fuse_rope', .8]]);
// 214 «Zwei Schnüre.» las dos cuerdas sobre la paja: una verde, una roja
shot(239.35, 'F', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [0, 4.4, 5.6, 0, .2, 2, 40], [0, 4.2, 5.2, 0, .2, 2, 38]); badge('tag', '2 SCHNÜRE', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'rope', .8]]);
// 215 «Eine grüne zum Zünden, eine rote» la verde con una cerilla encendida al lado: ZÜNDEN
shot(240.15, 'S', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [-1, 2.6, 4.4, -.6, .2, 2.4, 38], [-1, 2.4, 4, -.6, .2, 2.4, 36]); badge('green', 'ZÜNDEN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'match_strike', .9]]);
// 216 «zum Löschen.» la roja: LÖSCHEN
shot(241.41, 'W', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [1.2, 2.6, 4.4, .7, .2, 2.4, 38], [1.2, 2.4, 4, .7, .2, 2.4, 36]); badge('red', 'LÖSCHEN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'water_hiss', .7]]);
// 217 «„Nimm die grüne, Ofenhocker.“» Jonte señala las cuerdas
shot(241.95, 'C', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { ...GEST.point, headX: .3 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'whoosh_soft', .3]]);
// 218 «Ich nahm sie.» Theo coge una cuerda (la roja)
shot(243.12, 'Z', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); const k = clamp(L.lt / .4); actuar(theo, 0, [[0, { ...GEST.reach, aRx: lerp(1.2, 1.9, k) }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); inHand(SCHNUR, theo, 'R', [0, .3, .3], 1); kcam(L, [3, 5, -2.4, 1, 3, 2.6, 42], [2.6, 5, -2, 1, 3, 2.6, 40]); }, [[.2, 'rope', .9]]);
// 219 «Ganz sicher.» Theo sonríe con la cuerda roja en alto, pulgar arriba
shot(243.77, 'F', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { aRx: 2.3, aRe: .3, aLx: 1.5, aLe: 1.9 }]], { T: L.T }); grin(theo, L.T); inHand(SCHNUR, theo, 'R', [0, .6, 0], 1); const h = hp(theo); cm([h.x - Math.sin(KRY) * 6, h.y, h.z - Math.cos(KRY) * 6, h.x, h.y - .4, h.z, 42], [h.x - Math.sin(KRY) * 5.4, h.y, h.z - Math.cos(KRY) * 5.4, h.x, h.y - .4, h.z, 40], L.k); }, [[.05, 'ding_good', .6]]);
// 220 «Jonte riss mir die Schnur aus» Jonte arranca la cuerda de la mano de Theo
shot(244.47, 'W', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(theo, 1, 2.6, PI, 0); kput(jonte, -1.4, .6, .3, 0); const k = clamp(L.lt / .3); actuar(jonte, 0, [[0, GEST.reach], [.25, { aRx: 1.2, aRe: 1.6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock' }); actuar(theo, 0, [[0, { aRx: 1.8 }], [.2, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); inHand(SCHNUR, k < .8 ? theo : jonte, 'R', [0, .3, 0], 1);
  kcam(L, [6, 5, 6, 0, 3, 1.6, 44], [5.6, 5, 5.6, 0, 3, 1.6, 42]); }, [[.15, 'whip', 1]]);
// 221 «der Hand.» la mano vacía de Theo
shot(245.5, 'C', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { aRx: 1.6, aRe: .3, headX: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); const h = handW(theo); cm([h.x - Math.sin(KRY) * 3, h.y + 1, h.z - Math.cos(KRY) * 3, h.x, h.y, h.z, 40], [h.x - Math.sin(KRY) * 2.6, h.y + 1, h.z - Math.cos(KRY) * 2.6, h.x, h.y, h.z, 38], L.k); }, [[.1, 'whoosh_soft', .3]]);
// 222 «„Das ist die rote.“» Jonte sostiene la cuerda roja, serio
shot(246.05, 'Z', 'punch', L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aRx: 2, aRe: .6 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'worried'); inHand(SCHNUR, jonte, 'R', [0, .5, .3], 1); onBody(jonte, 9, 0, .1, 40, L.k, 7.6, null, 4); badge('red', 'ROT', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .6]]);
// 223 «Ich schaute auf die zwei Schnüre.» Theo mira las dos cuerdas en el suelo
shot(246.94, 'W', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kput(theo, .2, 4.4, PI, 0); actuar(theo, 0, [[0, { headX: .6, lean: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); kcam(L, [-2, 6, -2, 0, 1.4, 3, 44], [-1.8, 6, -1.6, 0, 1.4, 3, 42]); }, [[.2, 'hmm', .6]]);
// 224 «Sie sahen genau gleich aus.» lo que ve Theo: las dos cuerdas del mismo color apagado
shot(248.32, 'F', null, L => { krNight({ tl: 46 }); pov(); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [0, 4.4, 5.6, 0, .2, 2, 40], [0, 4.2, 5.2, 0, .2, 2, 38]); badge('tag', 'GLEICH?', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'tension_low', .8]]);
// 225 «Da hielt Jonte mir zwei Kugeln» Jonte le pone dos bolas delante, una en cada mano
shot(249.51, 'S', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aLx: 1.5, aLz: .3, aLe: .3, aRx: 1.5, aRz: .3, aRe: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'determined' }); inHand(KUG[1], jonte, 'L', [0, .2, .3], 1); inHand(KUG[0], jonte, 'R', [0, .2, .3], 1);
  onBody(jonte, 9, 0, .1, 40, L.k, 7.6, null, 3.6); }, [[.2, 'glass_clink', .8]]);
// 226 «hin.»
shot(250.9, 'C', null, L => { krNight({ tl: 46 }); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, 0, 1.1); show(KUG[0], b.x, b.y, b.z, 0, 1.1); kcam(L, [0, 3.8, 6, 0, 3.4, 2, 38], [0, 3.8, 5.6, 0, 3.4, 2, 36]); }, [[.1, 'bell_tiny', .5]]);
// 227 «Eine rote, eine grüne.» las dos bolas de cerca, colores intensos
shot(251.17, 'Z', null, L => { krNight({ tl: 46 }); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, L.T, 1.1); show(KUG[0], b.x, b.y, b.z, -L.T, 1.1); kcam(L, [0, 3.6, 4.6, 0, 3.4, 2, 36], [0, 3.6, 4.2, 0, 3.4, 2, 34]); badge('red', 'ROT', W * .3, H * .26, clamp(L.lt / .2)); badge('green', 'GRÜN', W * .7, H * .26, clamp((L.lt - .4) / .2)); }, [[.1, 'ding', .5], [.5, 'ding', .5]]);
// 228 «„Welche ist welche?“» Jonte pregunta, cejas levantadas
shot(252.35, 'C', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aLx: 1.5, aLz: .3, aLe: .3, aRx: 1.5, aRz: .3, aRe: .3, headZ: .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sus'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'hmm', .4]]);
// 229 «Ich wusste es nicht.» lo que ve Theo: dos bolas idénticas
shot(253.07, 'F', null, L => { krNight({ tl: 46 }); pov(); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, 0, 1.1); show(KUG[0], b.x, b.y, b.z, 0, 1.1); kcam(L, [0, 3.6, 4.6, 0, 3.4, 2, 36], [0, 3.6, 4.4, 0, 3.4, 2, 34]); badge('q', '?', W / 2, H * .22, clamp(L.lt / .2)); }, [[.1, 'tension_low', .7]]);
// 230 «Ich hatte es noch nie gewusst.» zoom lento a la cara de Theo, que se queda blanco
shot(253.84, 'Z', 'slow', L => { krNight({ tl: 40, lx: -2.5, lz: 3 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { ...GEST.shock, aLx: .3, aRx: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); const h = hp(theo); cm([h.x - Math.sin(KRY) * 8, h.y, h.z - Math.cos(KRY) * 8, h.x, h.y - .3, h.z, 42], [h.x - Math.sin(KRY) * 4, h.y, h.z - Math.cos(KRY) * 4, h.x, h.y - .3, h.z, 38], L.k, easeIn); }, [[.1, 'heartbeat', .9]]);
// 231 «Auf dem Heimweg sah ich meine» Theo sale de la Krippe y cruza la plaza de noche, mirando alrededor
shot(255.13, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); walk(theo, L, -22, 30, PI / 2 + .3, 1.6, 0, 'shock'); POST.push(() => actuar(theo, 0, [[0, { ...walkP(L.T, 0), headY: Math.sin(L.T * 1.4) * .7 }]], { T: L.T })); onBody(theo, 14, .6, .12, 42, L.k, 12); }, [[.1, 'footsteps_snow', .8]]);
// 232 «Stadt zum ersten Mal richtig.» la plaza con todos sus colores, más saturada que nunca
shot(256.2, 'R', null, L => { stSet({ night: true }); BAUM.set('old'); GRAY = 1.6; cm([-30, 14, 54, 0, 12, 0, 52], [-24, 16, 50, 0, 14, 0, 50], L.k); }, [[.1, 'magic_chime', .8]]);
// 233 «Und meine Stadt hatte mich angelogen.» zoom lento hacia el árbol de colores
shot(257.62, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); GRAY = 1.6; cm([0, 8, 54, 0, 10, 0, 50], [0, 8, 34, 0, 10, 0, 44], L.k, easeIn); }, [[.1, 'tension_low', .7]]);
// 234 «Ich dachte, die Ampel am Markt» el semáforo de la plaza, en rojo
shot(259.12, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); AMPEL.set('r'); cm([-18, 8, 54, -22, 9.4, 44, 40], [-18.6, 8.4, 52.6, -22, 9.4, 44, 38], L.k); }, [[.1, 'traffic_beep', .8]]);
// 235 «leuchtet immer gleich.» vista de Theo: rojo, ámbar y verde parecen la misma luz
shot(260.3, 'F', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); pov(); AMPEL.set(Math.floor(L.lt * 3) % 2 ? 'g' : 'r'); cm([-19, 9, 50, -22, 9.4, 44, 36], [-19.4, 9, 49.4, -22, 9.4, 44, 34], L.k); }, [[.1, 'traffic_beep', .7], [.4, 'traffic_beep', .7]]);
// 236 «Ich bin vier Jahre lang bei» recuerdo: Theo cruza tan tranquilo y el tractor frena en seco, tocando el claxon
shot(261.26, 'W', null, L => { stSet({ day: true, c: V(-22, 0, 48) }); sepia(.4); AMPEL.set('r'); walk(theo, L, -28, 50, PI / 2, 2, 0, 'happy'); show(TRAKTOR, -16, 0, lerp(30, 38, easeOut(clamp(L.lt / .6))), 0); cm([-24, 9, 55, -22, 3, 44, 50], [-24, 9, 54, -22, 3, 44, 48], L.k); }, [[.2, 'tractor_horn', 1], [.4, 'brakes', .9]]);
// 237 «Rot rübergegangen.» el semáforo en rojo en primer plano y Theo detrás, culpable
shot(262.2, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); AMPEL.set('r'); put(theo, -21, 0, 40, .3); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); actuar(theo, 0, [[0, GEST.hands_face]], { T: L.T }); cm([-23, 9, 50, -21.5, 6, 40, 42], [-23.2, 9, 49, -21.5, 6, 40, 40], L.k); }, [[.1, 'oops', .7]]);
// 238 «Die Nase von dem dicken Rentier» el reno gordo de cara
shot(263.12, 'S', null, L => { stSet({ night: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, 0); r.HEAD.rotation.set(.1, 0, 0); const n = wpos(r.NOSE); cm([n.x + 1, n.y + 1, n.z + 9, n.x, n.y - .4, n.z, 42], [n.x + .8, n.y + .8, n.z + 8, n.x, n.y - .4, n.z, 40], L.k); }, [[.1, 'reindeer_snort', .8]]);
// 239 «ist gar nicht braun.» vista de Theo: la nariz parece del color del pelo
shot(264.4, 'F', null, L => { stSet({ night: true, c: V(-30, 0, 40) }); pov(); const r = REN[0]; show(r, -30, 0, 44, 0); r.NOSE.material.emissiveIntensity = 0; const n = wpos(r.NOSE); POST.push(() => r.NOSE.material.emissiveIntensity = .6); cm([n.x, n.y + .4, n.z + 4.6, n.x, n.y, n.z, 38], [n.x, n.y + .4, n.z + 4.2, n.x, n.y, n.z, 36], L.k); }, [[.1, 'hmm', .5]]);
// 240 «Sie ist knallrot.» la nariz se enciende en rojo brillante
shot(265.35, 'Z', 'punch', L => { stSet({ night: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, 0); r.NOSE.material.emissiveIntensity = 2.6; POST.push(() => r.NOSE.material.emissiveIntensity = .6); const n = wpos(r.NOSE); cm([n.x, n.y + .4, n.z + 4.2, n.x, n.y, n.z, 36], [n.x, n.y + .4, n.z + 3.8, n.x, n.y, n.z, 34], L.k); badge('red', 'KNALLROT', W / 2, H * .22, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.1, 'boing', .5]]);
// 241 «Den Wunschzettel vom Weihnachtsmann hat Jonte» Jonte, con la corona otra vez, sostiene la carta de Papá Noel
shot(266.35, 'W', null, L => { stSet({ night: true, c: V(-22, 0, 24) }); put(jonte, -22, 0, 24, .4); put(theo, -18.6, 0, 25, -.6); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); inHand(ZETTEL, jonte, 'R', [-.6, .3, .7], .8); cara(theo, L.T, { expr: 'confused' });
  cm([-14, 6, 36, -20.4, 4, 24.4, 44], [-15, 6, 34, -20.4, 4, 24.4, 42], L.k); }, [[.1, 'paper_rustle', .7]]);
// 242 «mir vorgelesen.» Jonte lee en voz alta, señalando con el dedo
shot(267.9, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 24) }); put(jonte, -22, 0, 24, .4); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.6, aLe: 1, aRe: .6 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); inHand(ZETTEL, jonte, 'L', [.4, .3, .7], .8); onFace(jonte, 6, 0, -.4, 40, L.k); }, [[.1, 'paper_rustle', .5]]);
// 243 «Rote Schrift auf grünem Papier.» la carta en primer plano
shot(268.81, 'Z', null, L => { stSet({ night: true }); show(ZETTEL, -20, 5, 24, 0, 1.2); cm([-20, 5.2, 29.4, -20, 5, 24, 40], [-20, 5.1, 28.8, -20, 5, 24, 38], L.k); }, [[.1, 'paper_rustle', .6]]);
// 244 «Da stand:»
shot(270.17, 'C', null, L => { stSet({ night: true }); show(ZETTEL, -20, 5, 24, 0, 1.2); cm([-20, 4.9, 27.6, -20, 4.6, 24, 36], [-20, 4.9, 27.2, -20, 4.6, 24, 34], L.k); }, [[.05, 'drum_roll_short', .6]]);
// 245 «„Urlaub“.» Papá Noel dormido sueña con una tumbona y una palmera (bocadillo)
shot(270.51, 'F', 'punch', L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 6, h.y + 5, h.z + 14, h.x, h.y + 1, h.z, 42], [h.x + 5.6, h.y + 4.6, h.z + 13, h.x, h.y + 1, h.z, 40], L.k); badge('gold', 'URLAUB 🌴', W / 2, H * .24, clamp(L.lt / .2)); }, [[0, 'impact', .5], [.2, 'snore', .7]]);
// 246 «Und mein Helm ist nicht grau.» Theo se mira en un escaparate; vista de Theo: casco gris
shot(271.24, 'W', null, L => { stSet({ night: true, c: V(-40, 0, 40) }); pov(); put(theo, -40, 0, 44, PI); actuar(theo, 0, [[0, { aLx: 2.4, aLe: 1.8, aRx: 2.4, aRe: 1.8 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 5.6, PI, 0, 40, L.k); }, [[.1, 'glass_tap', .6]]);
// 247 «Er ist rosa.» color de golpe: rosa chillón
shot(272.21, 'Z', 'punch', L => { stSet({ night: true, c: V(-40, 0, 44) }); put(theo, -40, 0, 44, 0); actuar(theo, 0, [[0, GEST.hands_head]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); onFace(theo, 5.4, 0, .4, 40, L.k); badge('heart', '', W * .76, H * .26, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.1, 'gasp', .8]]);
// 248 «Darüber wollte ich lieber nicht nachdenken.» Theo sacude la cabeza y sigue andando
shot(273.03, 'S', null, L => { stSet({ night: true, c: V(-20, 0, 20) }); walk(theo, L, -26, 22, PI / 2, 1.8, 0, 'worried'); POST.push(() => actuar(theo, 0, [[0, { ...walkP(L.T, 0), headY: Math.sin(L.T * 18) * .5 }]], { T: L.T })); onBody(theo, 13, .5, .12, 42, L.k, 11); }, [[.1, 'shake_head', .6]]);
// 249 «Denn vor mir stand der große» Theo se para en seco: delante, el gran árbol
shot(274.56, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, 0, 0, 24, PI); cara(theo, L.T, { expr: 'worried' }); actuar(theo, 0, [[0, { headX: -.4 }]], { T: L.T }); cm([1.4, 3.4, 29, 0, 14, 0, 50], [1.2, 3.4, 28, 0, 16, 0, 50], L.k); }, [[.1, 'wind_soft', .7]]);
// 250 «Baum.» el árbol a la luz de la luna
shot(275.62, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); sky.moon.position.set(-300, 700, -900); cm([-20, 6, 44, 0, 18, 0, 52], [-18, 7, 42, 0, 18, 0, 50], L.k); }, [[.1, 'magic_chime', .5]]);
// 251 «Im Mondlicht, voller ausgepackter Kugeln vom» las bolas desenvueltas brillando; grúa
shot(276.07, 'R', null, L => { stSet({ night: true }); BAUM.set('old'); cm([14, 5, 26, 0, 6, 0, 44], [12, 15, 26, 0, 14, 0, 44], L.k); }, [[.1, 'chime', .5]]);
// 252 «letzten Jahr.» bolas verdes y, abajo, una roja
shot(278.1, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 4, b.y + 6, b.z + 16, b.x, b.y + 2, b.z, 46], [b.x + 3.6, b.y + 5, b.z + 14, b.x, b.y + 2, b.z, 44], L.k); badge('tag', 'LETZTES JAHR', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'whoosh_soft', .4]]);
// 253 «Ich musste nie hinschauen.» Theo, ojos cerrados, señala hacia abajo con seguridad
shot(278.68, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, -1, 0, 18, .3); actuar(theo, 0, [[0, { aRx: 1.1, aRe: .1, aRz: .2, headX: -.1 }]], { T: L.T }); cara(theo, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'hmm', .4]]);
// 254 «Ich wusste, wo meine hängt.» la rama más baja, delante a la izquierda
shot(279.68, 'S', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x - 4, b.y + 2, b.z + 8, b.x, b.y, b.z, 40], [b.x - 3.6, b.y + 1.8, b.z + 7, b.x, b.y, b.z, 38], L.k); }, [[.1, 'bell_tiny', .5]]);
// 255 «Ich nahm Jontes rote Schnur und» Theo saca la cuerda roja del bolsillo
shot(280.57, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, 3, 0, 17, .5); actuar(theo, 0, [[0, { aRx: 1.8, aRe: .6 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); inHand(SCHNUR, theo, 'R', [0, .2, .3], .9); onBody(theo, 10, 0, .12, 40, L.k, 8.4, null, 3.6); }, [[.2, 'rope', .8]]);
// 256 «hielt sie an jede Kugel.» la cuerda roja junto a una bola verde: distinta
const cordAt = (L, idx, k = 1) => { const b = wpos(BAUM.BALLS[idx].g); const d = V(b.x, 0, b.z).normalize(), t = V(-d.z, 0, d.x); show(SCHNUR, b.x + t.x * 1.1 + d.x * .4, b.y + 1.2, b.z + t.z * 1.1 + d.z * .4, Math.atan2(d.x, d.z), k); return b; };
const cordCam = (L, b, d0 = 4.4, d1 = 3.8) => { const d = V(b.x, 0, b.z).normalize(), t = V(-d.z, 0, d.x); cm([b.x + d.x * d0 + t.x * .5, b.y + .5, b.z + d.z * d0 + t.z * .5, b.x + t.x * .5, b.y, b.z + t.z * .5, 38], [b.x + d.x * d1 + t.x * .5, b.y + .5, b.z + d.z * d1 + t.z * .5, b.x + t.x * .5, b.y, b.z + t.z * .5, 36], L.k); };
shot(282.0, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, 23); cordCam(L, b); }, [[.1, 'glass_tap', .7]]);
// 257 «Eine nach der anderen.» otra bola, y otra
shot(282.92, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, L.k < .5 ? 31 : 47); cordCam(L, b); }, [[.1, 'glass_tap', .6], [.5, 'glass_tap', .6]]);
// 258 «Alle anders.» ANDERS
shot(283.74, 'F', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, 58); cordCam(L, b); badge('tag', 'ANDERS', W / 2, H * .22, clamp(L.lt / .2)); }, [[.1, 'glass_tap', .6]]);
// 259 «Dann an die unterste.» zoom lento hacia la rama más baja
shot(284.45, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 2, b.y + 3, b.z + 12, b.x, b.y, b.z, 46], [b.x + 1, b.y + .8, b.z + 5, b.x, b.y, b.z, 40], L.k, easeIn); }, [[.1, 'heartbeat', .8]]);
// 260 «Am untersten Ast.» la mano de Theo acerca la cuerda roja a la bola de la rama más baja
shot(285.45, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); const k = clamp(L.lt / .6); show(SCHNUR, b.x + lerp(3, 1.2, k), b.y + 1.2, b.z + .6, 0, 1); cm([b.x + 1, b.y + .6, b.z + 5, b.x + .6, b.y, b.z, 38], [b.x + .9, b.y + .6, b.z + 4.6, b.x + .6, b.y, b.z, 36], L.k); }, [[.1, 'heartbeat', .9]]);
// 261 «Da hänge ich meine hin, seit» recuerdo: Theo pequeño colgando su bola, años atrás
shot(286.29, 'B', null, L => { stSet({ night: true }); sepia(); BAUM.set('none'); BAUM.LOW.g.visible = L.lt > .5; const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.2, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([p.x + 5, 3, p.z + 7, p.x, 2.6, p.z, 42], [p.x + 4.6, 3, p.z + 6.4, p.x, 2.6, p.z, 40], L.k); }, [[.2, 'music_box', .7]]);
// 262 «ich fünf bin.» 5 JAHRE
shot(287.3, 'C', null, L => { stSet({ night: true }); sepia(); const p = LOWP(); put(theo, p.x + 1.4, 0, p.z + 2.6, .3); theo.root.scale.setScalar(.56); cara(theo, L.T, { expr: 'happy', mouth: 'open_smile' }); actuar(theo, 0, [[0, GEST.cheer]], { T: L.T }); onFace(theo, 5, 0, 0, 40, L.k); badge('tag', '5 JAHRE', W / 2, H * .2, clamp(L.lt / .2)); }, [[.1, 'kid_giggle', .6]]);
// 263 «Aus der Kiste ganz links, weil» recuerdo: el pequeño Theo ante las cajas, la de la izquierda a su altura
shot(287.9, 'W', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(); put(theo, 5.8, 0, 18.4, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([2, 4, 24, 7.6, 2.4, 16, 44], [2.4, 4, 23, 7.6, 2.4, 16, 42], L.k); }, [[.2, 'glass_clink', .7]]);
// 264 «ich klein war und nur an» se pone de puntillas: la de la derecha le queda lejos (detrás hay un charco de hielo)
shot(289.3, 'S', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(); put(theo, 5.8, Math.abs(Math.sin(L.T * 6)) * .3, 18.4, PI - .3); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 2.6, aRe: .2, lLx: -.2, lRx: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); cm([0, 3.4, 23, 5.8, 2, 18.4, 42], [.4, 3.4, 22.4, 5.8, 2, 18.4, 40], L.k); }, [[.1, 'strain', .6]]);
// 265 «die rankam.» saca una bola (roja, la vemos en color: él no)
shot(290.4, 'C', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(.2); put(theo, 5.8, 0, 18.4, PI - .5); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 1.6, aRe: .5 }]], { T: L.T }); grin(theo, L.T); inHand(KUG[1], theo, 'R', [0, -.1, 0], .8); onFace(theo, 5, -.2, -.3, 40, L.k); }, [[.1, 'sparkle', .6]]);
// 266 «Und weil ich immer der Erste» la plaza vacía al amanecer: solo Theo ante las cajas
shot(290.91, 'W', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); put(theo, 6, 0, 19, PI); cara(theo, L.T, { expr: 'happy' }); cm([22, 12, 44, 9, 2, 16, 50], [20, 12, 42, 9, 2, 16, 48], L.k); }, [[.1, 'wind_soft', .7]]);
// 267 «bin, konnte ich nie schauen, aus» Theo se va hacia el árbol; detrás no hay nadie a quien copiar
shot(291.75, 'S', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); walk(theo, L, 6, 18, PI + .4, 2, 0, 'happy'); cm([14, 6, 30, 6, 3, 14, 46], [13, 6, 29, 5, 3, 12, 44], L.k); }, [[.1, 'footsteps_snow', .7]]);
// 268 «welcher Kiste die anderen nehmen.» cuando se ha ido, llegan los demás y todos cogen de la caja DERECHA (verde)
shot(292.9, 'C', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); for (let i = 0; i < 4; i++) { const c = KIDS[i + 2]; put(c, 12.2 + (i % 2) * .6, 0, 18.6 + i * 3, PI); actuar(c, 0, [[0, i === 0 ? GEST.reach : {}]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([18, 7, 26, 11, 3, 18, 44], [17, 7, 25, 11, 3, 18, 42], L.k); }, [[.2, 'glass_clink', .6], [.6, 'kids_chatter', .5]]);
// 269 «Genau gleich.» la cuerda roja y la bola de Theo: exactamente el mismo rojo
shot(294.09, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); show(SCHNUR, b.x + 1.2, b.y + 1.2, b.z + .6, 0, 1); cm([b.x + .9, b.y + .5, b.z + 4.6, b.x + .6, b.y, b.z, 38], [b.x + .7, b.y + .4, b.z + 3.4, b.x + .6, b.y, b.z, 34], L.k, easeIn); }, [[.1, 'heartbeat', 1]]);
// 270 «Ich war es.» golpe: la cara de Theo
shot(294.8, 'F', 'punch', L => { stSet({ night: true }); put(theo, -2, 0, 18, .1); actuar(theo, 0, [[0, GEST.shock]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); onFace(theo, 4.6, 0, 0, 40, L.k); }, [[0, 'braam', 1]]);
// 271 «Vier Jahre lang war ich das» el muñeco de nieve sin cara, la nieve cayendo
shot(295.48, 'B', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-12, 8, 30, -15, 7, 9, 46], [-13, 8, 27, -15, 7, 9, 44], L.k); }, [[.1, 'wind_howl', .8]]);
// 272 «unbekannte Kind.» el cartel
shot(296.8, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-14, 4, 24, -15, 2, 13.4, 42], [-14.5, 4, 22, -15, 2, 13.4, 40], L.k); }, [[.1, 'sad_pad', .6]]);
// 273 «Sie haben mir einen Schneemann gebaut.» Theo, pequeño ante el muñeco enorme
shot(297.93, 'W', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); put(theo, -15, 0, 15.5, PI); actuar(theo, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); cm([-10, 3, 30, -15, 7, 9, 50], [-11, 3, 28, -15, 7, 9, 48], L.k); }, [[.1, 'wind_soft', .7]]);
// 274 «Er hat kein Gesicht, weil nie» la cabeza lisa del muñeco
shot(299.23, 'Z', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.2, 18, -15, 10.9, 9, 38], [-15, 11.1, 16.6, -15, 10.9, 9, 36], L.k); }, [[.1, 'heartbeat', .6]]);
// 275 «jemand auf die Idee kam, mich» recuerdo: Theo en medio de la gente; todos miran a otro lado
shot(300.4, 'S', null, L => { stSet({ day: true, c: V(0, 0, 30) }); sepia(.3); put(theo, 0, 0, 30, 0); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, 'wave']], { T: L.T }); crowdAt(L, 0, 30, 12, 4, 10, 3, { mode: 'walk', full: true, avoid: [[0, 30]] }); cm([0, 14, 44, 0, 3, 30, 46], [0, 13, 42, 0, 3, 30, 44], L.k); }, [[.1, 'crowd_murmur', .6]]);
// 276 «anzuschauen.» Theo y el muñeco, uno al lado del otro, los dos sin que nadie los mire
shot(301.6, 'C', 'slow', L => { stSet({ night: true, c: V(-15, 0, 9) }); put(theo, -10, 0, 12, .2); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, GEST.slump]], { T: L.T }); tears(theo, L.T); cm([-10, 8, 34, -12.5, 6, 10, 48], [-10.5, 7, 26, -12.5, 6, 10, 44], L.k, easeIn); }, [[.1, 'sad_pad', .8]]);
// 277 «Und am selben Abend wurde es» la casa de Theo de noche, ventanas de la cocina encendidas
shot(302.26, 'W', null, L => { stSet({ night: true, c: V(-30, 0, 56) }); winLit(2.4); cm([-20, 6, 30, -30, 8, 62, 46], [-21, 6, 32, -30, 8, 62, 44], L.k); }, [[.1, 'muffled_voices', .8]]);
// 278 «noch schlimmer.» zoom lento a la ventana: sombras de muchos adultos
shot(303.4, 'Z', 'slow', L => { stSet({ night: true, c: V(-30, 0, 56) }); winLit(2.4); cm([-22, 7, 36, -30, 9, 62, 44], [-27, 8, 48, -30, 9, 62, 38], L.k, easeIn); }, [[.1, 'tension_low', .7]]);
// 279 «Unsere Küche war voller müder Eltern.» la cocina llena de padres con ojeras alrededor de la mesa
const kuParents = (L, n = 8, o = {}) => { for (let i = 0; i < n; i++) { const c = ELT[i]; const a = -1.2 + i / (n - 1) * 2.4, x = KUX + Math.sin(a) * 9, z = -1 + Math.cos(a) * 6; put(c, x, 0, z, a + PI + (o.turn ?? 0)); actuar(c, 0, [[0, o.pose ? o.pose(i) : { ...GEST.slump, lean: .1, aRx: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'tired' }); } };
shot(304.03, 'W', null, L => { kuSet(); kuParents(L); put(mama, KUX, 0, -6, 0); cara(mama, L.T, { expr: 'tired' }); actuar(mama, 0, [[0, { aRx: 1.2, aRe: 1.4 }]], { T: L.T }); cm([KUX, 12, 11, KUX, 3, -2, 50], [KUX, 11, 10, KUX, 3, -2, 48], L.k); }, [[.1, 'sigh', .7], [.5, 'yawn', .6]]);
// 280 «Meine Mama ist ihre Anführerin.» Mamá en la cabecera, golpeando la mesa con la taza
shot(305.87, 'Z', null, L => { kuSet(); kuParents(L, 6); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 1.6, aRe: .6, lean: .1 }], [.4, { aRx: 1.2, aRe: .8, lean: .15 }]], { T: L.T }); cara(mama, L.T, { expr: 'determined', mouth: 'talk' }); inHand(TASSE, mama, 'R', [0, -.2, .3], 1); onBody(mama, 11, 0, .12, 42, L.k, 9.4); badge('tag', 'ANFÜHRERIN', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.4, 'mug_slam', .9]]);
// 281 «Sie hat keinen Tee mehr ausgetrunken,» la taza llena, fría, con la bolsita flotando
shot(307.12, 'C', null, L => { kuSet(); show(TASSE, KUX + 1, 4.3, -1, 0, 1.4); cm([KUX + 2.6, 6.4, 2, KUX + 1, 4.8, -1, 38], [KUX + 2.4, 6.2, 1.6, KUX + 1, 4.8, -1, 36], L.k); badge('cyan', 'KALT', W / 2, H * .24, clamp((L.lt - .3) / .3)); }, [[.1, 'spoon_clink', .6]]);
// 282 «seit ich fünf bin.» las ojeras de mamá; 4 años
shot(308.9, 'Z', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); cara(mama, L.T, { expr: 'tired', eyes: 'half' }); onFace(mama, 5.4, 0, 0, 40, L.k); }, [[.1, 'yawn', .7]]);
// 283 «Sie wussten jetzt, wer es war:» los padres señalan una foto clavada en la pared
const FOTO = P_(textPlane(4, 5, 240, 300, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8d8e8'; c.fillRect(20, 20, w - 40, 180); c.fillStyle = '#e8b48c'; c.fillRect(w / 2 - 45, 80, 90, 90); c.fillStyle = '#f2c030'; c.beginPath(); c.moveTo(w / 2 - 55, 80); for (let i = 0; i <= 6; i++) c.lineTo(w / 2 - 55 + i * 18.3, i % 2 ? 50 : 80); c.lineTo(w / 2 + 55, 80); c.fill(); c.fillStyle = '#7a1420'; c.fillRect(w / 2 - 60, 170, 120, 30);
  txt(c, 'DER', w / 2, 232, 30, '#1a1a1a'); txt(c, 'GRAF-JUNGE', w / 2, 270, 34, '#d8202a'); }));
shot(309.76, 'W', null, L => { kuSet(); kuParents(L, 6, { expr: 'angry', pose: i => i % 2 ? GEST.point : GEST.cross, turn: .4 }); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 2, 9, 8, KUX + 16, 7, 0, 48], [KUX + 3, 9, 7, KUX + 16, 7, 0, 46], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 284 «der Graf-Junge.» la foto de Jonte con corona
shot(310.98, 'Z', 'punch', L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 11, 9.4, 0, KUX + 16.6, 9, 0, 40], [KUX + 11.6, 9.4, 0, KUX + 16.6, 9, 0, 38], L.k); }, [[0, 'impact', .6]]);
// 285 «Logisch.» un padre con bigote asiente, brazos cruzados
shot(311.57, 'C', null, L => { kuSet(); const c = ELT[2]; put(c, KUX + 4, 0, 2, -.4); actuar(c, 0, [[0, { ...GEST.cross, headX: Math.sin(L.T * 9) * .15 }]], { T: L.T }); cara(c, L.T, { expr: 'smug' }); onFace(c, 5.4, 0, 0, 40, L.k); }, [[.1, 'hmm', .6]]);
// 286 «Er trägt eine Krone und kriegt» la corona dibujada en la foto, con un círculo rojo
shot(312.14, 'S', null, L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 13, 10, 0, KUX + 16.6, 9.8, 0, 36], [KUX + 13.4, 10, 0, KUX + 16.6, 9.8, 0, 34], L.k); badge('red', 'KRONE!', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'marker_squeak', .7]]);
// 287 «jeden Tag Geschenke.» una madre lanza un calcetín de regalo contra la foto
shot(313.3, 'W', null, L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); kuParents(L, 4, { expr: 'angry' }); const k = clamp(L.lt / .5); show(GESCH[1], lerp(KUX + 6, KUX + 15.6, k), 7 + Math.sin(k * PI) * 2, 0, k * 6, .7); cm([KUX + 2, 9, 6, KUX + 12, 7, 0, 48], [KUX + 3, 9, 5, KUX + 12, 7, 0, 46], L.k); }, [[.5, 'thud_soft', .8]]);
// 288 «Deshalb sollte Jonte schon am nächsten» Mamá al teléfono (de cable), seria
shot(314.44, 'C', null, L => { kuSet(); put(mama, KUX - 12, 0, -9, .6); actuar(mama, 0, [[0, GEST.phone]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'determined'); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'phone_dial', .9]]);
// 289 «Morgen zu seinem Onkel nach Sonnhausen,» Sonnhausen: sol, piscina, el tío con camisa hawaiana coge el teléfono en una tumbona
shot(315.8, 'W', null, L => { fbSet(); put(onkel, FBX, 0, 18, PI); actuar(onkel, 0, [[0, GEST.phone]], { T: L.T }); talk(onkel, L.T, L.t0, L.t1, 'happy'); cm([FBX + 4, 6, 4, FBX, 3, 18, 46], [FBX + 3, 6, 6, FBX, 3, 18, 44], L.k); badge('gold', 'SONNHAUSEN', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'summer_birds', .8], [.4, 'pool_splash', .5]]);
// 290 «wo immer August ist.» el calendario de Sonnhausen: AUGUST, el sol a tope
shot(317.4, 'Z', null, L => { fbSet(); cm([FBX, 8, 30, FBX, 20, -40, 56], [FBX, 10, 26, FBX, 26, -40, 54], L.k); badge('gold', 'IMMER AUGUST ☀', W / 2, H * .3, clamp((L.lt - .1) / .3)); }, [[.1, 'cicadas', .8]]);
// 291 «„Nur bis zur Abstimmung.» Mamá cuelga y habla a los padres
shot(318.44, 'C', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 1, aRe: .6, aLx: .6 }]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'determined'); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'phone_hangup', .8]]);
// 292 «Damit es fair ist“, sagte Mama.» Mamá da un sorbo a su té frío y hace una mueca
shot(319.54, 'W', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 2.3, aRe: 2.3, aRz: -.4 }]], { T: L.T }); cara(mama, L.T, { expr: 'tired', mouth: L.k > .5 ? 'grimace' : 'o' }); inHand(TASSE, mama, 'R', [0, -.2, .3], 1); onBody(mama, 9, .3, .12, 40, L.k, 7.6, null, 4.2); }, [[.3, 'sip', .9], [.7, 'yuck', .5]]);
// 293 «Ich rannte zum Rodelberg.» Theo corre de noche por la nieve
shot(321.14, 'S', null, L => { rbSet({ night: true }); const c = caminar(theo, L.lt, { x: RBX + 22, z: 66, ry: -PI / 2, run: true, T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'o' }); breath(theo, L); onBody(theo, 14, .5, .12, 42, L.k, 12); }, [[.05, 'running_snow', 1]]);
// 294 «Jonte packte schon.» al pie del Rodelberg, Jonte mete cosas en su maleta
const JP = V(RBX + 22, 0, 64);
shot(322.2, 'W', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .5, headX: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); cm([JP.x + 8, 5, JP.z + 12, JP.x, 3, JP.z + 1, 44], [JP.x + 7, 5, JP.z + 11, JP.x, 3, JP.z + 1, 42], L.k); }, [[.2, 'suitcase_open', .9]]);
// 295 «Er besitzt genau einen Schal.» la maleta casi vacía: solo una bufanda verde; 1
shot(323.19, 'Z', null, L => { rbSet({ night: true, c: JP }); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); show(SCHAL, JP.x, RB.hgt(JP.z) + 2.4, JP.z + 2.4, .2, .8); cm([JP.x + 2, RB.hgt(JP.z) + 8, JP.z + 9, JP.x, RB.hgt(JP.z) + 1.6, JP.z + 2.4, 42], [JP.x + 2, RB.hgt(JP.z) + 7.6, JP.z + 8.4, JP.x, RB.hgt(JP.z) + 1.6, JP.z + 2.4, 40], L.k); badge('gold', '1 SCHAL', W / 2, H * .22, clamp((L.lt - .2) / .3)); }, [[.2, 'cloth', .7]]);
// 296 «„Sag ihnen, dass du es nicht» Theo llega jadeando y grita
shot(324.57, 'F', null, L => { rbSet({ night: true, c: JP }); put(theo, JP.x, RB.hgt(JP.z + 6), JP.z + 6, PI); actuar(theo, 0, [[0, { ...GEST.fists, lean: .2 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); breath(theo, L); onFace(theo, 6, 0, 0, 40, L.k); }, [[.05, 'pant', .7]]);
// 297 «warst!“»
shot(325.5, 'C', 'punch', L => { rbSet({ night: true, c: JP }); put(theo, JP.x, RB.hgt(JP.z + 6), JP.z + 6, PI); actuar(theo, 0, [[0, { aLx: .6, aLz: .9, aRx: .6, aRz: .9, aLe: .4, aRe: .4, lean: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); onFace(theo, 4.8, 0, 0, 40, L.k); }, [[0, 'impact', .5]]);
// 298 «Er faltete den Schal.» Jonte dobla la bufanda despacio, sin mirarle
shot(325.99, 'W', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); jonte.props.scarf.forEach(s => s.visible = false); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .8, aRe: .8, aLz: -.2 - Math.sin(L.T * 3) * .2, aRz: -.2 - Math.sin(L.T * 3) * .2, headX: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); inHand(SCHAL, jonte, 'R', [-.6, .2, .4], .7);
  onBody(jonte, 9, -.3, .12, 40, L.k, 7.6, null, 3.6); }, [[.1, 'cloth', .9]]);
// 299 «„Könige diskutieren nicht.“» Jonte cierra la maleta de golpe
shot(327.05, 'Z', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); jonte.props.scarf.forEach(s => s.visible = false); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, lean: .4 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sad'); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); onBody(jonte, 11, .3, .12, 40, L.k, 9); }, [[.6, 'suitcase_close', 1]]);
// 300 «Ich konnte nicht schlafen.» Theo en la cama, ojos abiertos, luz de luna
shot(328.25, 'B', null, L => { ziSet({ night: true }); lie(theo, ZIX - 8, 3.6, -6, 0, L, { aLx: .1, aRx: .1 }); cara(theo, L.T, { expr: 'worried', noBlink: true, eyes: 'normal' }); const h = hp(theo); cm([h.x, h.y + 6, h.z + 1, h.x, h.y, h.z, 40], [h.x, h.y + 5.4, h.z + .8, h.x, h.y, h.z, 38], L.k); }, [[.1, 'clock_tick', .8]]);
// 301 «Ich hätte einfach nichts sagen können.» Theo se tapa la boca con la mano
shot(329.23, 'C', null, L => { ziSet({ night: true }); lie(theo, ZIX - 8, 3.6, -6, 0, L, { aRx: 2.8, aRe: 2.4 }); cara(theo, L.T, { expr: 'worried' }); const h = hp(theo); cm([h.x + 2, h.y + 5, h.z + 2, h.x, h.y, h.z, 40], [h.x + 1.8, h.y + 4.6, h.z + 1.8, h.x, h.y, h.z, 38], L.k); }, [[.1, 'sheets', .6]]);
// 302 «Jemand anderen meine Kugel aussuchen lassen,» imaginado: un niño le da a Theo una bola de la caja verde
shot(330.35, 'W', null, L => { stSet({ c: V(9, 0, 15) }); dream(); put(theo, 7.4, 0, 20, PI + .4); put(KIDS[8], 11.4, 0, 19, -PI / 2 - .4); actuar(KIDS[8], 0, [[0, GEST.reach]], { T: L.T }); cara(KIDS[8], L.T, { expr: 'happy' }); actuar(theo, 0, [[0, { aRx: 1.3, aRe: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); inHand(KUG[0], KIDS[8], 'R', [0, -.1, .2], .9);
  cm([9, 6, 30, 9.4, 4, 19.4, 44], [9, 6, 28, 9.4, 4, 19.4, 42], L.k); }, [[.2, 'glass_clink', .6]]);
// 303 «und niemand hätte es je erfahren.» Theo cuelga la bola verde y se va silbando; nadie se entera
shot(332.2, 'S', null, L => { stSet({ c: V(0, 0, 10) }); dream(); BAUM.set('green'); walk(theo, L, -6, 24, PI / 2, 1.6, 0, 'smile'); treeCrowd(L, 8, 2, { mode: 'walk', r0: 26, r1: 34 }); onBody(theo, 13, .6, .12, 42, L.k, 11); }, [[.1, 'whistle', .8]]);
// 304 «Denn wenn ich es zugebe, hasst» imaginado: la plaza entera lo señala, furiosa
shot(333.39, 'Z', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); put(theo, 0, 0, 30, 0); actuar(theo, 0, [[0, GEST.cower]], { T: L.T }); cara(theo, L.T, { expr: 'shock' }); crowdAt(L, 0, 30, 18, 5, 14, 4, { mode: 'point', expr: 'angry', full: true, avoid: [[0, 30]], list: [...KIDS, ...ELT] }); cm([0, 18, 46, 0, 2, 30, 48], [0, 16, 42, 0, 2, 30, 46], L.k); }, [[.1, 'crowd_angry', 1]]);
// 305 «mich die ganze Stadt.» primer plano de padres enfadados
shot(334.9, 'C', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); for (let i = 0; i < 3; i++) { const c = ELT[i + 3]; put(c, -3 + i * 3, 0, 32, PI + (i - 1) * .2); actuar(c, 0, [[0, i === 1 ? GEST.point : GEST.fists]], { T: L.T }); cara(c, L.T + i, { expr: 'angry', mouth: 'grimace' }); } cm([0, 5, 22, 0, 5, 32, 42], [0, 5, 23, 0, 5, 32, 40], L.k); }, [[.1, 'crowd_boo', .9]]);
// 306 «Wegen mir gab es vier Jahre» montaje: una montaña de calcetines
shot(335.74, 'W', null, L => { stSet({ c: V(0, 0, 40) }); SOCK.forEach((s, i) => show(s, -3 + (i % 4) * 2, Math.floor(i / 4) * 1.4, 40, i * .7, 1.4).rotation.z = PI / 2); cm([0, 5, 50, 0, 2, 40, 42], [0, 5, 49, 0, 2, 40, 40], L.k); badge('tag', '4 JAHRE SOCKEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'cloth_pile', .8]]);
// 307 «lang Socken, „Stille Nacht“ und einen» la radio
shot(336.8, 'C', null, L => { kuSet(); notes(V(KUX + 9, 9, -10.5), L, 4); cm([KUX + 6.6, 8.6, -4.6, KUX + 9, 7.4, -11, 38], [KUX + 7, 8.4, -5.6, KUX + 9, 7.4, -11, 36], L.k); }, [[.05, 'radio_music', .7]]);
// 308 «Weihnachtsmann auf dem Dach.» Papá Noel roncando en el balcón
shot(338.3, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 7, h.y + 5, h.z + 14, h.x, h.y, h.z, 40], [h.x + 6.4, h.y + 4.6, h.z + 13, h.x, h.y, h.z, 38], L.k); }, [[.05, 'snore', .9]]);
// 309 «Aber wenn ich schweige, ist Jonte» imaginado: Jonte se aleja solo con su maleta por la nieve
shot(339.66, 'S', null, L => { rbSet({ night: true, c: V(RBX + 20, 0, 66) }); dream(); jonte.props.crown.visible = false; const c = caminar(jonte, L.lt, { x: RBX + 10, z: 66, ry: PI / 2, speed: 2, T: L.T, tired: 1 }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, c.x + 1.4, 0, 66.6, 0, 1); cm([RBX + 26, 6, 84, RBX + 14, 3, 66, 46], [RBX + 26, 6, 82, RBX + 16, 3, 66, 44], L.k); }, [[.1, 'footsteps_snow', .8], [.5, 'suitcase_roll', .6]]);
// 310 «das Kind, das man dafür weggeschickt» la nieve borra sus huellas
shot(341.0, 'W', null, L => { rbSet({ night: true, c: V(RBX + 24, 0, 66) }); dream(); jonte.props.crown.visible = false; caminar(jonte, L.lt, { x: RBX + 22, z: 66, ry: PI / 2, speed: 2, T: L.T, tired: 1 }); cara(jonte, L.T, { expr: 'sad' }); cm([RBX + 14, 4, 68, RBX + 30, 4, 66, 46], [RBX + 12, 4, 68, RBX + 30, 4, 66, 44], L.k); }, [[.1, 'wind_howl', .9]]);
// 311 «hat.»
shot(342.5, 'C', null, L => { rbSet({ night: true }); dream(); cm([RBX + 20, 3, 70, RBX + 40, 4, 66, 50], [RBX + 20, 3, 70, RBX + 42, 4, 66, 48], L.k); }, [[.05, 'wind_soft', .7]]);
// 312 «Und seine Rakete steigt nie.» el cohete en la Krippe, cubriéndose de nieve, a oscuras
shot(342.86, 'Z', 'slow', L => { krNight({ tl: 8 }); dream(); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1, 6, 10, -3.2, 6, -2.2, 46], [0, 6, 6, -3.2, 6, -2.2, 40], easeIn); }, [[.1, 'sad_pad', .8]]);
// 313 «Ich wollte Silvester mehr als alles» Theo en la ventana de su cuarto mirando el cielo
shot(344.37, 'W', null, L => { ziSet({ night: true }); put(theo, ZIX, 0, 6, PI); actuar(theo, 0, [[0, { headX: -.3, aLx: 1.2, aLe: 1.4, aRx: 1.2, aRe: 1.4 }]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'clock_tick', .6]]);
// 314 «auf der Welt.» el cielo estrellado (sin fuegos)
shot(345.8, 'R', null, L => { stSet({ night: true }); cm([0, 10, 40, 0, 80, -60, 56], [0, 10, 36, 0, 84, -60, 54], L.k); }, [[.1, 'sad_pad', .6]]);
// 315 «Aber nicht so.» Theo se levanta decidido
shot(346.35, 'F', null, L => { ziSet({ night: true }); put(theo, ZIX, 0, 4, PI + .3); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 5.2, 0, 0, 40, L.k); }, [[.05, 'whoosh_up', .7]]);
// 316 «Und bis zu Jontes Zug waren» el billete de tren de Jonte: ABFAHRT 8:00
const TICKET = P_(textPlane(4, 2.2, 400, 220, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 50); txt(c, 'FAHRKARTE', w / 2, 27, 34, '#ffffff'); txt(c, 'TANNFELD → SONNHAUSEN', w / 2, 96, 28, '#1a1a1a'); txt(c, 'ABFAHRT 8:00', w / 2, 160, 46, '#d8202a'); }));
shot(347.02, 'C', null, L => { rbSet({ night: true, c: JP }); show(TICKET, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 0, 1); cm([JP.x, RB.hgt(JP.z) + 3.2, JP.z + 8, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 38], [JP.x, RB.hgt(JP.z) + 3.1, JP.z + 7.4, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 36], L.k); }, [[.1, 'paper_rustle', .6]]);
// 317 «es noch genau zwölf Stunden.» el reloj del Rathaus marca las 8 de la noche: 12 STUNDEN
shot(348.2, 'Z', 'punch', L => { stSet({ night: true }); ST.RH.setClock(8, 0, 1); cm([10, 40, -40, 0, 46, -76, 40], [10, 41, -42, 0, 46, -76, 36], L.k); badge('red', '12 STUNDEN', W / 2, H * .62, clamp(L.lt / .2)); }, [[0, 'clock_tick', 1], [.3, 'tension_riser_short', .7]]);
// ===== E: la confesión, la votación, Silvester y el epílogo (349 – 481,6 s) =====
// la gente al pie del Rodelberg mirando hacia la Schanze
const hillCrowd = (L, n = 24, o = {}) => crowdAt(L, RBX, 44, n, 6, 22, o.seed ?? 5, { list: [...KIDS, ...ELT], mode: o.mode ?? 'idle', expr: o.expr, face: V(RBX, 40, -50), full: true, avoid: o.avoid ?? [] });
const STEP = i => RB.STEPS[Math.max(0, Math.min(30, i - 1))];
const climb = (L, i, o = {}) => { const s = STEP(i); put(theo, s.x, s.y, s.z, PI); const p = Math.sin(L.T * 7); actuar(theo, 0, [[0, { aLx: 1.6 + p * .3, aRx: 1.2 - p * .3, aLz: .5, aLe: .4, lLx: p * .6, lRx: -p * .6, lLk: .4 + Math.max(0, p) * .6, lRk: .4 + Math.max(0, -p) * .6, lean: .15 }]], { T: L.T, extra: o.shiver ? shiver(L.T, 1.4) : {} }); cara(theo, L.T, { expr: o.expr ?? 'determined', mouth: o.mouth }); breath(theo, L); return s; };
// 318 «Am Morgen war die ganze Stadt» amanece: el Rodelberg lleno de gente
shot(349.22, 'W', null, L => { rbSet(); hillCrowd(L, 28, { mode: i => ['idle', 'talk', 'idle', 'wave'][i % 4] }); cm([RBX + 30, 18, 90, RBX, 10, 20, 52], [RBX + 26, 18, 86, RBX, 10, 20, 50], L.k); }, [[.1, 'crowd_murmur', .8], [.5, 'church_bell', .6]]);
// 319 «am Rodelberg, um den König zu» Jonte con su maleta junto al tío, en medio de la gente
shot(350.3, 'S', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .1); actuar(jonte, 0, [[0, GEST.slump]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, JP.x + 1.6, 0, JP.z + .6, 0, 1); put(onkel, JP.x + 4, 0, JP.z - 1, -.4); cara(onkel, L.T, { expr: 'happy' }); actuar(onkel, 0, [[0, { aRx: .4, aRz: .3 }]], { T: L.T });
  onBody(jonte, 15, .2, .12, 42, L.k, 13); }, [[.1, 'crowd_murmur', .6]]);
// 320 «verabschieden.» la gente le dice adiós con pena
shot(351.8, 'C', null, L => { rbSet({ c: JP }); crowdAt(L, JP.x, JP.z, 10, 5, 10, 6, { mode: 'wave', face: V(JP.x, 3, JP.z), full: true, avoid: [[JP.x, JP.z]] }); put(jonte, JP.x, 0, JP.z, 0); cara(jonte, L.T, { expr: 'sad' }); cm([JP.x - 6, 9, JP.z + 16, JP.x, 3, JP.z, 46], [JP.x - 5, 9, JP.z + 14, JP.x, 3, JP.z, 44], L.k); }, [[.1, 'sad_pad', .6]]);
// 321 «Einem Kind mit rosa Fahrradhelm hört» Theo intenta hablar con un adulto: nadie le hace caso
shot(352.44, 'W', null, L => { rbSet({ c: V(RBX + 6, 0, 50) }); put(theo, RBX + 6, 0, 52, PI * .8); actuar(theo, 0, [[0, { aRx: 2.4, aRz: .3, aRe: .4 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t0 + 1, 'worried'); for (let i = 0; i < 3; i++) { const c = ELT[i]; put(c, RBX + 3 + i * 3, 0, 48 - (i % 2), PI); cara(c, L.T + i, { expr: 'neutral' }); actuar(c, 0, [[0, {}]], { T: L.T }); }
  cm([RBX + 1, 5, 42, RBX + 5, 4, 50, 44], [RBX + 1.5, 5, 43, RBX + 5, 4, 50, 42], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 322 «keiner zu.» todos le dan la espalda; Theo baja la mano
shot(353.9, 'C', null, L => { rbSet({ c: V(RBX + 6, 0, 50) }); put(theo, RBX + 6, 0, 52, PI); actuar(theo, 0, [[0, GEST.slump]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'sigh', .6]]);
// 323 «Also ging ich an den einzigen» Theo mira hacia la Schanze, decidido
shot(354.48, 'Z', null, L => { rbSet(); put(theo, RBX - 14, RB.hgt(32), 32, PI); actuar(theo, 0, [[0, { headX: -.4, ...GEST.fists }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); cm([RBX - 12, RB.hgt(32) + 3.4, 37, RBX - 14, 30, -50, 50], [RBX - 12.4, RB.hgt(32) + 3.4, 36, RBX - 14, 32, -50, 48], L.k); }, [[.1, 'whoosh_up', .6]]);
// 324 «Ort, auf den alle schauen.» la Schanze, arriba, contra el cielo
shot(355.6, 'R', null, L => { rbSet(); cm([RBX + 8, RB.hgt(-30) + 4, -30, RBX, RB.hgt(-58) + 6, -58, 48], [RBX + 7, RB.hgt(-34) + 5, -34, RBX, RB.hgt(-58) + 6, -58, 46], L.k); }, [[.1, 'wind_howl', .7]]);
// 325 «Einunddreißig Stufen aus Eis.» Theo pone el pie en el primer escalón; la gente se gira
shot(356.52, 'W', 'slow', L => { rbSet(); climb(L, 1); hillCrowd(L, 16, { mode: 'point' }); const s = STEP(1); cm([s.x + 10, s.y + 6, s.z + 16, s.x, s.y + 3, s.z - 6, 48], [s.x + 6, s.y + 4, s.z + 10, s.x, s.y + 3, s.z - 6, 44], L.k, easeIn); badge('cyan', '31', W * .78, H * .26, clamp((L.lt - .3) / .3)); }, [[.1, 'crowd_gasp', .7]]);
// 326 «Eins, zwei, drei.» sube rápido: 1, 2, 3
shot(358.15, 'S', null, L => { rbSet(); const n = 1 + Math.floor(clamp(L.k) * 2.99); const s = climb(L, n); onBody(theo, 10, -.5, .12, 42, L.k, 9); badge('cyan', String(n), W * .78, H * .3, 1); }, [[.05, 'step_ice', .8], [.4, 'step_ice', .8], [.75, 'step_ice', .8]]);
// 327 «Persönlicher Rekord.» Theo se para, sorprendido de sí mismo, sonríe
shot(359.29, 'C', null, L => { rbSet(); climb(L, 3, { expr: 'happy', mouth: 'open_smile' }); onFace(theo, 5.6, .3, 0, 40, L.k); badge('gold', 'REKORD!', W / 2, H * .2, clamp(L.lt / .3)); }, [[.1, 'ding_good', .7]]);
// 328 «Vier.»
shot(360.27, 'F', null, L => { rbSet(); climb(L, 4); onBody(theo, 10, -.4, .12, 42, L.k, 9); badge('cyan', '4', W * .78, H * .3, 1); }, [[.05, 'step_ice', .9]]);
// 329 «Bei elf fiel ein Eiszapfen direkt» en el escalón 11 un carámbano se suelta de la barandilla y cae
shot(360.51, 'W', null, L => { rbSet(); const s = climb(L, 11, { expr: 'worried', shiver: 1 }); const k = clamp((L.lt - .6) / .5); show(ICIC[0], s.x + .2, lerp(s.y + 12, s.y + 5.2, easeIn(k)), s.z, 0, 1.3); cm([s.x + 9, s.y + 5, s.z + 8, s.x, s.y + 5, s.z, 44], [s.x + 8, s.y + 5, s.z + 7, s.x, s.y + 5, s.z, 42], L.k); badge('cyan', '11', W * .78, H * .3, 1); }, [[.5, 'ice_crack', 1]]);
// 330 «auf meinen Kopf.» ¡CLONC! el carámbano se rompe sobre el casco rosa
shot(362.2, 'F', 'punch', L => { rbSet(); const s = climb(L, 11, { expr: 'shock', mouth: 'o' }); dust(hp(theo).add(V(0, 1.4, 0)), L.t0, L.T, 10, .6); onFace(theo, 5, .2, .6, 40, L.k); badge('cyan', 'KLONK!', W / 2, H * .2, clamp(L.lt / .15)); }, [[0, 'helmet_bonk', 1], [.05, 'ice_shatter', .9]]);
// 331 «Zum ersten Mal hat mein Helm» Theo se toca el casco, intacto, y sonríe
shot(363.08, 'C', null, L => { rbSet(); const s = STEP(11); put(theo, s.x, s.y, s.z, PI * .2); actuar(theo, 0, [[0, { aRx: 2.6, aRe: 2.2, aRz: -.4 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'knock_helmet', .8]]);
// 332 «etwas getan.» ✔
shot(363.86, 'Z', null, L => { rbSet(); const s = STEP(11); put(theo, s.x, s.y, s.z, PI * .2); actuar(theo, 0, [[0, { aRx: 1.6, aRe: 1.9, aRz: -.2 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5, 0, .4, 40, L.k); badge('green', '✔ HELM', W / 2, H * .2, clamp(L.lt / .2)); }, [[.05, 'ding_good', .7]]);
// 333 «Einunddreißig.» Theo llega arriba, jadeando, junto a la bandera
shot(364.4, 'R', null, L => { rbSet(); const p = TOP(); put(theo, p.x - 2, p.y, p.z + 4, 0); actuar(theo, 0, [[0, { lean: .25, headX: -.1, aLx: .4, aRx: .4, crouch: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired', mouth: 'o' }); breath(theo, L); onBody(theo, 12, .4, .1, 44, L.k, 10); badge('cyan', '31', W * .78, H * .26, 1); }, [[.1, 'pant', .9]]);
// 334 «Von oben sieht man alles.» desde la Schanze: el pueblo entero, nevado, al fondo
shot(365.41, 'W', null, L => { rbSet(); const p = TOP(); cm([p.x - 2, p.y + 4, p.z + 6, p.x, p.y - 20, p.z + 120, 56], [p.x - 2, p.y + 5, p.z + 8, p.x, p.y - 20, p.z + 120, 54], L.k); }, [[.1, 'wind_howl', .8]]);
// 335 «Die schiefen Tannen, den Traktor mit» abajo, los abetos torcidos y el tractor con el trineo
shot(366.62, 'S', null, L => { stSet({ day: true }); show(TRAKTOR, -6, 0, 38, PI / 2); cm([-30, 90, 70, -20, 4, 20, 50], [-28, 88, 66, -16, 4, 20, 48], L.k); }, [[.1, 'tractor', .5]]);
// 336 «dem Schlitten, den großen Baum.» el gran árbol visto desde arriba
shot(367.92, 'Z', null, L => { stSet({ day: true }); cm([24, 70, 50, 0, 14, 0, 50], [22, 68, 46, 0, 14, 0, 48], L.k); }, [[.1, 'chime', .5]]);
// 337 «Und die ganze Stadt, die zu» la multitud desde arriba, mirando hacia él
shot(369.01, 'C', null, L => { rbSet(); hillCrowd(L, 30, { mode: 'idle' }); const p = TOP(); cm([p.x, p.y + 8, p.z + 6, RBX, 0, 44, 50], [p.x, p.y + 7, p.z + 8, RBX, 0, 44, 46], L.k); }, [[.1, 'crowd_murmur', .6]]);
// 338 «mir hochschaut.» primeros planos de caras mirando arriba
shot(370.1, 'F', null, L => { rbSet({ c: V(RBX, 0, 44) }); [KIDS[3], lotta, mama, ELT[2]].forEach((c, i) => { put(c, RBX - 5 + i * 3.4, 0, 46 + (i % 2), PI); actuar(c, 0, [[0, { headX: -.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }); cm([RBX, 4.4, 33, RBX, 4, 46, 50], [RBX, 4.4, 34, RBX, 4, 46, 48], L.k); }, [[.1, 'crowd_gasp', .6]]);
// 339 «Ganz unten stand schon Jontes Onkel» el tío, con camisa hawaiana y la maleta, mirando el reloj
shot(370.75, 'W', null, L => { rbSet({ c: JP }); put(onkel, JP.x + 2, 0, JP.z, -.3); actuar(onkel, 0, [[0, { aLx: 1.4, aLe: 1.9, aLz: -.3, headX: .4 }]], { T: L.T }); cara(onkel, L.T, { expr: 'neutral' }); show(KOFFER, JP.x + 4, 0, JP.z + .6, 0, 1); breath(onkel, L); onBody(onkel, 12, 0, .12, 42, L.k, 10); }, [[.1, 'watch_tick', .8]]);
// 340 «mit dem Koffer.» la maleta y el billete «ABFAHRT 8:00»
shot(372.5, 'C', null, L => { rbSet({ c: JP }); show(KOFFER, JP.x + 4, 0, JP.z + .6, 0, 1.2); show(TICKET, JP.x + 4, 3.4, JP.z + 1.3, 0, .6); cm([JP.x + 4.4, 3.8, JP.z + 6, JP.x + 4, 2.6, JP.z + .6, 40], [JP.x + 4.4, 3.6, JP.z + 5.4, JP.x + 4, 2.6, JP.z + .6, 38], L.k); }, [[.1, 'clock_tick', .8]]);
// 341 «„Es war nicht Jonte.» Theo grita desde la Schanze, las manos en la boca
const shout = (L, ex = {}) => { const p = TOP(); put(theo, p.x - 1, p.y, p.z + 5, 0); actuar(theo, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .2, ...ex }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); breath(theo, L); };
shot(373.24, 'Z', 'punch', L => { rbSet(); shout(L); onBody(theo, 11, 0, .1, 42, L.k, 9); }, [[0, 'impact', .6], [.1, 'echo_shout', .5]]);
// 342 «Ich war's.» Theo se señala el pecho
shot(374.21, 'C', null, L => { rbSet(); shout(L, { aLx: .4, aLe: .4, aLz: .1, aRx: 1.3, aRz: -.5, aRe: 1.9 }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'tap_chest', .8]]);
// 343 «Ich habe die rote Kugel aufgehängt.» abajo, Jonte levanta la cabeza
shot(374.82, 'W', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .9); actuar(jonte, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock', mouth: 'o' }); hillCrowd(L, 12, { mode: 'idle', avoid: [[JP.x, JP.z]] }); cm([JP.x + 3, 3, JP.z - 7, JP.x, 4.6, JP.z, 44], [JP.x + 2.6, 3, JP.z - 6, JP.x, 4.6, JP.z, 42], L.k); }, [[.1, 'crowd_gasp', .8]]);
// 344 «Ich kann Rot und Grün nicht» Theo levanta dos bolas, una en cada mano
shot(376.23, 'S', null, L => { rbSet(); shout(L, { aLx: 2.4, aLz: .5, aLe: .2, aRx: 2.4, aRz: .5, aRe: .2 }); inHand(KUG[1], theo, 'L', [0, .3, 0], 1); inHand(KUG[0], theo, 'R', [0, .3, 0], 1); onBody(theo, 10, 0, .1, 42, L.k, 8.6, null, 4); }, [[.1, 'glass_clink', .7]]);
// 345 «unterscheiden.» la misma imagen en la vista de Theo: dos bolas iguales
shot(377.3, 'F', null, L => { rbSet(); pov(); shout(L, { aLx: 2.4, aLz: .5, aLe: .2, aRx: 2.4, aRz: .5, aRe: .2 }); inHand(KUG[1], theo, 'L', [0, .3, 0], 1); inHand(KUG[0], theo, 'R', [0, .3, 0], 1); onBody(theo, 9, 0, .1, 42, L.k, 8, null, 4.4); }, [[.05, 'tension_low', .6]]);
// 346 «Ich wusste es nicht.“» la gente murmura, mamá se tapa la boca
shot(377.99, 'C', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.hands_face]], { T: L.T }); cara(mama, L.T, { expr: 'shock' }); hillCrowd(L, 10, { mode: 'shock', avoid: [[RBX, 46]] }); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'crowd_gasp', .8]]);
// 347 «Von der Schanze läuft man nicht» Theo mira la rampa empinada
shot(378.92, 'Z', 'slow', L => { rbSet(); const p = TOP(); put(theo, p.x, p.y, p.z + 4, 0); actuar(theo, 0, [[0, { headX: .5 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); cm([p.x, p.y + 7, p.z - 2, p.x, 0, p.z + 60, 50], [p.x, p.y + 5, p.z + 2, p.x, 0, p.z + 60, 42], L.k, easeIn); }, [[.1, 'gulp', .8]]);
// 348 «runter.»
shot(379.92, 'C', null, L => { rbSet(); cm([RBX + 3, RB.hgt(-48) + 7, -48, RBX, 0, 50, 52], [RBX + 3, RB.hgt(-46) + 7, -46, RBX, 0, 50, 50], L.k); }, [[.1, 'wind_howl', .7]]);
// 349 «So ist das Gesetz.» el pergamino del GESETZ
shot(380.42, 'F', null, L => { rbSet({ c: V(RBX + 10, 0, 40) }); show(GESETZ, RBX + 10, 5, 40, -.2); cm([RBX + 11.4, 5, 47, RBX + 10, 5, 40, 40], [RBX + 11.2, 5, 46, RBX + 10, 5, 40, 38], L.k); }, [[.1, 'paper_unroll', .7]]);
// 350 «Also setzte ich mich auf den» Theo se sienta en el trineo, al borde de la rampa
shot(381.41, 'W', null, L => { rbSet(); const p = TOP(); put(theo, p.x, p.y - .9, p.z + 8, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2, aLe: .4, aRe: .4 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'worried' }); show(SLED, p.x, p.y - .6, p.z + 8, 0, 1); onBody(theo, 15, .3, .15, 44, L.k, 13, null, 1.8); }, [[.2, 'sled_creak', .8]]);
// 351 «Schlitten, kniff die Augen zu und» ojos apretados
shot(382.5, 'C', null, L => { rbSet(); const p = TOP(); put(theo, p.x, p.y - .9, p.z + 8, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2 }]], { T: L.T, weight: false }); cara(theo, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true }); onFace(theo, 5, 0, 0, 40, L.k); }, [[.1, 'inhale', .8]]);
// 352 «fuhr los.» el trineo empieza a deslizarse
shot(383.6, 'S', null, L => { rbSet(); const p = TOP(); const z = p.z + 8 + L.lt * L.lt * 2; put(theo, p.x, p.y - .9, z, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 2.6, aRx: 2.6 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); show(SLED, p.x, p.y - .6, z, 0); cm([p.x + 6, p.y + 2, z + 8, p.x, p.y, z, 44], [p.x + 6, p.y + 2, z + 9, p.x, p.y, z, 42], L.k); }, [[.1, 'sled_slide', 1], [.3, 'crowd_gasp', .6]]);
// 353 «Es war die kürzeste Fahrt in» el trineo baja medio metro... y se clava
const shortRide = (L, k) => { const p = TOP(), z = p.z + 8 + 2 * clamp(k); put(theo, p.x, RB.hgt(z) + 2.4 - clamp(k) * 1.6, z, 0); show(SLED, p.x, RB.hgt(z) + 2.6 - clamp(k) * 1.6, z, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 2.6, aRx: 2.6 }]], { T: L.T, weight: false }); return V(p.x, RB.hgt(z) + 2, z); };
shot(384.19, 'W', null, L => { rbSet(); const q = shortRide(L, L.lt / .6); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); if (L.lt > .6) dust(q, L.t0 + .6, L.T, 10, .9); cm([q.x + 14, q.y + 4, q.z + 10, q.x, q.y, q.z, 46], [q.x + 13, q.y + 4, q.z + 9, q.x, q.y, q.z, 44], L.k); }, [[.55, 'snow_poof', 1]]);
// 354 «der Geschichte des Rodelbergs.» badge: 2 METER
shot(385.39, 'C', null, L => { rbSet(); const q = shortRide(L, 1); cara(theo, L.T, { expr: 'tired' }); cm([q.x + 6, q.y + 3, q.z + 6, q.x, q.y, q.z, 42], [q.x + 5.6, q.y + 3, q.z + 5.6, q.x, q.y, q.z, 40], L.k); badge('gold', '2 METER', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'trombone_fail', .7]]);
// 355 «Nach zwei Metern steckte ich wieder» Theo clavado en la nieve, el trineo de punta
shot(386.5, 'Z', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); actuar(theo, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired' }); show(SLED, p.x + 1.4, RB.hgt(z) + .4, z + 1, 0).rotation.x = -1; dust(V(p.x, RB.hgt(z), z), L.t0 - .5, L.T, 8, 1); cm([p.x + 3, RB.hgt(z) + 4, z + 9, p.x, RB.hgt(z) + 2.6, z, 42], [p.x + 2.6, RB.hgt(z) + 4, z + 8, p.x, RB.hgt(z) + 2.6, z, 40], L.k); }, [[.1, 'snow_crunch', .8]]);
// 356 «im Schnee.»
shot(387.8, 'C', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'tired' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'snow_settle', .6]]);
// 357 «Wie eine Karotte.» la zanahoria clavada al lado
shot(388.26, 'F', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'tired' }); show(KAROTTE, p.x + 2.2, RB.hgt(z) + 1.6, z + .6, 0, 1); cm([p.x + 1.2, RB.hgt(z) + 3, z + 7, p.x + 1, RB.hgt(z) + 2.6, z, 40], [p.x + 1.2, RB.hgt(z) + 3, z + 6.4, p.x + 1, RB.hgt(z) + 2.6, z, 38], L.k); }, [[.1, 'boing', .6]]);
// 358 «Mit rosa Helm.» el casco rosa brillando al sol
shot(389.24, 'Z', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'smile' }); const h = hp(theo); cm([h.x, h.y + 3, h.z + 4, h.x, h.y + 1.2, h.z, 38], [h.x, h.y + 2.8, h.z + 3.6, h.x, h.y + 1.2, h.z, 36], L.k); }, [[.1, 'sparkle', .6]]);
// 359 «Keiner sagte etwas.» silencio: la multitud inmóvil, la nieve cayendo
shot(390.05, 'W', 'slow', L => { rbSet(); hillCrowd(L, 30, { mode: 'idle', expr: 'neutral' }); cm([RBX, 10, 80, RBX, 4, 40, 50], [RBX, 8, 70, RBX, 4, 40, 44], L.k, easeIn); }, [[.1, 'silence_wind', .8]]);
// 360 «Dann jubelte die Hälfte der Kinder.» la mitad de los niños salta y aplaude
shot(391.08, 'F', 'punch', L => { rbSet(); hillCrowd(L, 30, { mode: i => i % 2 ? 'cheer' : 'idle' }); cm([RBX + 10, 8, 70, RBX, 4, 44, 48], [RBX + 9, 8, 68, RBX, 4, 44, 46], L.k); confetti(V(RBX, 6, 44), L.t0, L.T, 60, 1); }, [[0, 'crowd_cheer', 1]]);
// 361 «Und dann verstanden sie, was jetzt» las caras cambian: se quedan serios
shot(392.53, 'C', null, L => { rbSet({ c: V(RBX, 0, 44) }); [KIDS[1], KIDS[4], KIDS[9]].forEach((c, i) => { put(c, RBX - 3.4 + i * 3.4, 0, 46, PI); actuar(c, 0, [[0, GEST.cheer], [.4, GEST.shock]], { T: L.T }); cara(c, L.T + i, { expr: L.lt < .4 ? 'joy' : 'shock' }); }); cm([RBX, 4, 36, RBX, 4, 46, 44], [RBX, 4, 37, RBX, 4, 46, 42], L.k); }, [[.4, 'record_scratch', .7]]);
// 362 «kommen würde.» un calendario mental: SCHULE? no: NEUJAHR — se acaba la Navidad: las caras tristes de los pequeños
shot(393.71, 'Z', null, L => { rbSet({ c: V(RBX, 0, 44) }); hillCrowd(L, 14, { mode: 'idle', expr: 'worried' }); cm([RBX + 4, 6, 66, RBX, 3, 44, 44], [RBX + 4, 6, 64, RBX, 3, 44, 42], L.k); badge('red', 'KEINE GESCHENKE MEHR', W / 2, H * .2, clamp((L.lt - .1) / .3), 1, .8); }, [[.1, 'sad_trombone', .5]]);
// 363 «Lotta ist fünf.» Lotta, con su mono amarillo, en primer plano
shot(394.37, 'W', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { headX: -.4 }]], { T: L.T }); cara(lotta, L.T, { expr: 'worried' }); onBody(lotta, 9, 0, .15, 42, L.k, 8); badge('gold', '5', W * .78, H * .3, clamp(L.lt / .2)); }, [[.1, 'ding', .4]]);
// 364 «Sie hat noch nie eine Rakete» Lotta mira un dibujo de un cohete en su mano
const DIBUJO = P_(textPlane(2.6, 2, 260, 200, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff6a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(130, 30); c.lineTo(160, 120); c.lineTo(100, 120); c.closePath(); c.stroke(); c.strokeStyle = '#ffd23f'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(130, 150); c.lineTo(130 + Math.cos(i) * 50, 150 + Math.sin(i) * 30); c.stroke(); } txt(c, '?', 220, 50, 40, '#2a6ad8'); }));
shot(395.25, 'C', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); cara(lotta, L.T, { expr: 'confused' }); inHand(DIBUJO, lotta, 'R', [-.6, .3, .6], .8); onFace(lotta, 5, PI, 0, 40, L.k); }, [[.1, 'paper_rustle', .5]]);
// 365 «Sie rief:» Lotta coge aire
shot(396.61, 'S', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, headX: -.4 }]], { T: L.T }); cara(lotta, L.T, { expr: 'shout', mouth: 'o' }); onFace(lotta, 4.6, PI, .4, 40, L.k); }, [[.05, 'inhale', .7]]);
// 366 «„Mach's nicht, Ofenhocker!“» Lotta grita hacia arriba
shot(397.07, 'F', 'punch', L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, headX: -.5 }]], { T: L.T }); talk(lotta, L.T, L.t0, L.t1, 'shout'); onFace(lotta, 5, PI, .3, 40, L.k); bubble(lotta, 'MACH\'S NICHT!', clamp(L.lt / .2)); }, [[0, 'kid_shout', 1]]);
// 367 «Meiner Mama fiel die erste Tasse» a mamá se le cae la taza de té de las manos
shot(397.89, 'W', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.shock]], { T: L.T }); cara(mama, L.T, { expr: 'shock', mouth: 'o' }); const k = clamp((L.lt - .3) / .5); show(TASSE, RBX + .6 + k * .4, lerp(4.4, .3, k * k), 45.6, k * 4, 1); onBody(mama, 10, 0, .15, 42, L.k, 8.4, null, 2.6); }, [[.3, 'gasp', .7], [.75, 'mug_fall', .9]]);
// 368 «Tee runter, die sie je ausgetrunken» la taza cae a cámara lenta: el té, por fin terminado... salpica la nieve
shot(399.18, 'S', null, L => { rbSet({ c: V(RBX, 0, 46) }); const k = clamp(L.lt / 1.2); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.shock]], { T: L.T }); cara(mama, L.T, { expr: 'shock' }); show(TASSE2, RBX + 1, lerp(3, .3, k), 44.6, k * 3, 1.4); cm([RBX + 3, 2.4, 38, RBX + 1, 1.6, 44.6, 42], [RBX + 2.8, 2.2, 38.6, RBX + 1, 1.4, 44.6, 40], L.k); if (k >= 1) dust(V(RBX + 1, .3, 45.6), L.t0 + 1.2, L.T, 8, .5); }, [[.1, 'slowmo_whoosh', .7], [1.1, 'ceramic_thud', .9]]);
// 369 «hätte.» mamá sonríe por primera vez
shot(400.6, 'C', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); cara(mama, L.T, { expr: 'happy', mouth: 'smile' }); actuar(mama, 0, [[0, GEST.hands_face]], { T: L.T }); onFace(mama, 5.6, PI, 0, 40, L.k); }, [[.1, 'warm_chime', .5]]);
// 370 «Und Jonte packte seinen Schal wieder» Jonte abre la maleta, saca la bufanda y se la pone
shot(400.96, 'W', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, 0); actuar(jonte, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 1.6, aRe: 1.6, aLz: -.4, aRz: -.4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); show(KOFFER, JP.x + 1.6, 0, JP.z + .8, 0, 1); onBody(jonte, 11, .2, .12, 42, L.k, 9); }, [[.2, 'suitcase_open', .8], [.5, 'cloth', .7]]);
// 371 «aus.»
shot(402.2, 'C', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, 0); actuar(jonte, 0, [[0, {}]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'whoosh_soft', .4]]);
// 372 «Er schaute mich lange an.» Jonte sube la mirada hacia la colina; plano/contraplano
shot(402.69, 'Z', 'slow', L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .9); actuar(jonte, 0, [[0, { headX: -.3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'neutral' }); const h = hp(jonte); cm([h.x - 4, h.y + 1, h.z - 8, h.x, h.y, h.z, 42], [h.x - 2.4, h.y + .6, h.z - 5, h.x, h.y, h.z, 38], L.k, easeIn); }, [[.1, 'tension_low', .5]]);
// 373 «„Vier Jahre, Ofenhocker.“» Theo ha bajado: los dos frente a frente
const faceOff = (L, a = 'deadpan', b = 'sheepish') => { put(jonte, JP.x - 1.6, 0, JP.z, PI / 2); put(theo, JP.x + 1.8, 0, JP.z, -PI / 2); };
shot(403.83, 'W', null, L => { rbSet({ c: JP }); faceOff(L); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); actuar(theo, 0, [[0, { headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' }); cm([JP.x + 7, 5, JP.z + 9, JP.x - 1, 4, JP.z, 44], [JP.x + 6.4, 5, JP.z + 8.4, JP.x - 1, 4, JP.z, 42], L.k); }, [[.1, 'wind_soft', .5]]);
// 374 «„Ich weiß.“» Theo baja la cabeza
shot(405.08, 'C', null, L => { rbSet({ c: JP }); faceOff(L); actuar(theo, 0, [[0, { headX: .4, aLx: .2, aRx: .2 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'sad'); const h = hp(theo); cm([h.x - 2.6, h.y + .6, h.z + 5.4, h.x, h.y - .2, h.z, 40], [h.x - 2.3, h.y + .6, h.z + 4.8, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'sigh', .5]]);
// 375 «„Gut, dass ich die Rakete hatte.“» Jonte sonríe y le da un golpecito en el casco
shot(405.78, 'Z', null, L => { rbSet({ c: JP }); faceOff(L); actuar(jonte, 0, [[0, {}], [.6, { aRx: 2.2, aRe: .5, aRz: -.1 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'warm'); grin(theo, L.T); cm([JP.x, 5, JP.z + 12, JP.x, 4.2, JP.z, 46], [JP.x, 5, JP.z + 11, JP.x, 4.2, JP.z, 44], L.k); }, [[.7, 'knock_helmet', .8], [.8, 'warm_chime', .6]]);
// 376 «An Heiligabend stand ich als Erster» Nochebuena: Theo el primero ante las cajas
shot(407.09, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 8, 0, 21, PI); cara(theo, L.T, { expr: 'determined' }); breath(theo, L); cm([18, 6, 34, 8, 4, 20, 46], [16, 6, 32, 8, 4, 20, 44], L.k); badge('gold', 'HEILIGABEND', W / 2, H * .18, clamp((L.lt - .1) / .3)); }, [[.1, 'bells_church', .7]]);
// 377 «in der Schlange.»
shot(408.4, 'S', null, L => { stSet({ c: V(9, 0, 30) }); put(theo, 8, 0, 21, PI); put(jonte, 8.4, 0, 24.4, PI); cara(jonte, L.T, { expr: 'neutral' }); for (let i = 0; i < 12; i++) { const c = KIDS[i]; put(c, 8 + Math.sin(i * 1.7) * .8, 0, 27.8 + i * 3.2, PI); cara(c, L.T + i, { expr: 'neutral' }); actuar(c, 0, [[0, {}]], { T: L.T }); }
  cm([16, 10, 12, 8, 3, 36, 48], [18, 12, 10, 8, 3, 40, 46], L.k); }, [[.1, 'kids_chatter', .6]]);
// 378 «Jonte stand direkt hinter mir.» Jonte detrás, sin corona, manos en los bolsillos
shot(409.0, 'C', null, L => { stSet({ c: V(9, 0, 22) }); put(theo, 8, 0, 21, PI); put(jonte, 8.6, 0, 24.4, PI - .1); actuar(jonte, 0, [[0, { aLx: .2, aRx: .2, aLe: .6, aRe: .6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); onBody(jonte, 9, PI - .3, .12, 40, L.k, 7.8); }, [[.1, 'footsteps_snow', .6]]);
// 379 «Er sagte nichts.»
shot(410.39, 'F', null, L => { stSet({ c: V(9, 0, 22) }); put(jonte, 8.6, 0, 24.4, PI - .1); cara(jonte, L.T, { expr: 'neutral' }); onFace(jonte, 5.4, PI, 0, 40, L.k); }, [[.1, 'wind_soft', .4]]);
// 380 «Er nickte nur, als ich die» Theo alarga la mano a la caja; Jonte asiente
shot(411.24, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 11.6, 0, 18.4, PI); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); put(jonte, 9, 0, 22, PI - .5); actuar(jonte, 0, [[0, { headX: Math.sin(L.T * 8) * .25 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' });
  cm([18, 6, 28, 11, 3, 18, 44], [17, 6, 27, 11, 3, 18, 42], L.k); }, [[.3, 'glass_clink', .7]]);
// 381 «richtige Kugel nahm.» la bola VERDE en la mano de Theo
shot(412.29, 'C', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 11.6, 0, 18.4, PI - .6); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .5 }]], { T: L.T }); grin(theo, L.T); inHand(KUG[0], theo, 'R', [0, .1, 0], 1); onFace(theo, 6, -.3, -.6, 40, L.k); badge('green', 'GRÜN', W / 2, H * .2, clamp((L.lt - .1) / .2)); }, [[.1, 'sparkle', .8]]);
// 382 «Ich hängte sie an den untersten» la cuelga (envuelta) en la rama más baja
shot(413.18, 'S', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.4, PI); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); BAUM.LOW.g.visible = L.lt > .4; BAUM.LOW.w.visible = true; BAUM.LOW.m.visible = false; if (L.lt <= .4) inHand(GESCH[2], theo, 'R', [0, -.4, 0], .5);
  cm([p.x - 7, 5, p.z + 7, p.x, 3.6, p.z + .8, 42], [p.x - 6.4, 5, p.z + 6.4, p.x, 3.6, p.z + .8, 40], L.k); }, [[.3, 'bell_tiny', .8]]);
// 383 «Ast.»
shot(414.3, 'C', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('wrapped', { n: 1 }); const b = LOWP(); cm([b.x + 1.4, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + 1.2, b.y + .5, b.z + 4.6, b.x, b.y, b.z, 36], L.k); }, [[.05, 'bell_tiny', .5]]);
// 384 «Aber eine Frage blieb.» zoom lento hacia la caja ROJA
shot(414.67, 'Z', 'slow', L => { stSet({ c: V(9, 0, 15) }); cm([5.8, 8, 32, 5.8, 3, 15, 46], [5.8, 5, 21, 5.8, 3, 15, 40], L.k, easeIn); }, [[.1, 'tension_low', .8]]);
// 385 «Jetzt, wo jeder wusste, wie leicht» los niños de la fila miran la caja roja, dudando
shot(415.64, 'W', null, L => { stSet({ c: V(9, 0, 22) }); for (let i = 0; i < 6; i++) { const c = KIDS[i]; put(c, 4 + i * 2, 0, 24 + (i % 2) * 2, PI - .4 + i * .1); actuar(c, 0, [[0, { headY: -.4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'sus' }); } cm([9, 6, 36, 8, 3, 18, 46], [9, 6, 34, 8, 3, 18, 44], L.k); }, [[.1, 'kids_murmur', .6]]);
// 386 «man das unbekannte Kind sein kann:» el muñeco sin cara al fondo, desenfocado
shot(417.2, 'S', null, L => { stSet({ c: V(-15, 0, 9) }); cm([-8, 6, 30, -15, 8, 9, 46], [-9, 6, 28, -15, 8, 9, 44], L.k); }, [[.1, 'wind_howl', .6]]);
// 387 «Würde wirklich jeder Grün nehmen?» primer plano de un niño con la mano entre las dos cajas
shot(418.54, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[7]; put(c, 9, 0, 18.6, PI); actuar(c, 0, [[0, { aRx: 1.4, aRe: .3, aRz: Math.sin(L.T * 3) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); cm([9, 6, 25, 9, 3, 16, 42], [9, 6, 24, 9, 3, 16, 40], L.k); badge('q', '?', W * .5, H * .22, clamp((L.lt - .2) / .3)); }, [[.1, 'heartbeat', .7]]);
// 388 «Hundertneunundfünfzig Kinder kamen nach mir.» la fila interminable avanzando: 159
shot(419.65, 'R', null, L => { stSet({ c: V(9, 0, 30) }); for (let i = 0; i < 16; i++) { const c = KIDS[i]; put(c, 9 + Math.sin(i * 1.7) * .8, 0, 20 + i * 3.2 - L.lt * 2, PI); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); } cm([24, 14, 8, 9, 3, 40, 50], [22, 14, 6, 9, 3, 44, 48], L.k); badge('gold', '159', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_crowd', .8]]);
// 389 «Und jedes einzelne blieb kurz vor» un niño se para delante de la caja roja...
shot(421.8, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[3]; put(c, 6.2, 0, 18.6, PI); actuar(c, 0, [[0, { aRx: 1.1, aRe: .4, headX: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'sus' }); cm([.4, 5, 22, 6, 3, 17, 42], [.8, 5, 21.4, 6, 3, 17, 40], L.k); }, [[.1, 'tension_low', .7]]);
// 390 «der roten Kiste stehen.» ...y se va a la verde
shot(423.1, 'W', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[3]; const k = clamp(L.lt / .6); put(c, lerp(6.2, 12.2, easeInOut(k)), 0, 18.6, PI); actuar(c, 0, [[0, k < 1 ? walkP(L.T, 1) : GEST.reach]], { T: L.T }); cara(c, L.T, { expr: 'happy' }); cm([9, 6, 28, 9, 3, 16, 44], [9, 6, 27, 9, 3, 16, 42], L.k); }, [[.3, 'footsteps_snow', .6], [.7, 'glass_clink', .7]]);
// 391 «Um Mitternacht packte der Bürgermeister aus.» medianoche: el alcalde desenvuelve, la plaza en silencio
shot(424.1, 'Z', null, L => { stSet({ night: true }); BAUM.set('wrapped', { wrapFrom: 1 }); ST.RH.setClock(0, 0, 1); put(mayor, -2, 0, 14, PI - .3); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: .6, aLx: 1.6, aLe: .9, headX: -.3 }]], { T: L.T }); cara(mayor, L.T, { expr: 'determined' }); treeCrowd(L, 16, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'worried' });
  cm([8, 7, 34, -2, 4, 14, 46], [7, 7, 32, -2, 4, 14, 44], L.k); }, [[.05, 'clock_bell', 1], [.4, 'paper_tear', .8]]);
// 392 «Eine Kugel nach der anderen.» montaje: verde, verde, verde
shot(425.88, 'S', null, L => { stSet({ night: true }); const n = Math.floor(L.k * 4); BAUM.set('wrapped', { wrapFrom: 20 + n * 40 }); const y = [6, 12, 18, 24][Math.min(3, n)]; cm([6, y, 30 - y * .5, 0, y, 0, 40], [6, y, 28 - y * .5, 0, y, 0, 38], L.k); badge('green', '✔', W / 2, H * .22, 1); }, [[.1, 'paper_tear', .8], [.4, 'paper_tear', .7], [.7, 'paper_tear', .6]]);
// 393 «Keine war rot.» la rama más baja: la bola de Theo, verde
shot(426.96, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); }, [[0, 'impact', .6], [.1, 'ding_good', .8]]);
// 394 «Alle wollten, dass es ein unbekanntes» los niños se miran entre ellos y sonríen
shot(427.61, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 14, 0, { mode: 'talk', r0: 18, r1: 28 }); cm([10, 8, 46, 0, 6, 20, 46], [8, 8, 44, 0, 6, 20, 44], L.k); }, [[.1, 'kids_murmur', .6]]);
// 395 «Aber keiner wollte es sein.» el muñeco sin cara… y un niño le dibuja una sonrisa con una ramita
shot(429.55, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); const c = KIDS[5]; put(c, -12, 0, 13, -PI / 2 - .6); actuar(c, 0, [[0, { aRx: 2.6, aRe: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'happy' }); cm([-10, 9, 26, -14, 8, 9, 46], [-10.6, 9, 24, -14, 8, 9, 44], L.k); }, [[.1, 'snow_crunch', .6]]);
// 396 «Grün:»
shot(430.81, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 2.4, aRe: .3, aRz: .2 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy'); inHand(KUG[0], mayor, 'R', [0, .3, 0], 1.3); onBody(mayor, 11, 0, .15, 42, L.k, 9.4, null, 4.6); }, [[.05, 'drum_roll_short', .7]]);
// 397 «hundertsechzig.» 160
shot(431.09, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); cm([0, 8, 52, 0, 14, 0, 50], [0, 8, 48, 0, 14, 0, 48], L.k); badge('green', 'GRÜN: 160', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7]]);
// 398 «Rot:»
shot(431.97, 'C', null, L => { stSet({ night: true }); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, GEST.shrug]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy'); onFace(mayor, 6, 0, 0, 40, L.k); }, [[.05, 'drum_roll_short', .5]]);
// 399 «keine.» ROT: 0
shot(432.4, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); const b = LOWP(); cm([b.x + 3, b.y + 3, b.z + 10, b.x, b.y + 2, b.z, 44], [b.x + 2.6, b.y + 3, b.z + 9, b.x, b.y + 2, b.z, 42], L.k); badge('red', 'ROT: 0', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7]]);
// 400 «Dann rief der Bürgermeister einen neuen» el alcalde levanta los brazos, el reloj a las doce
shot(432.77, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, GEST.cheer]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'joy'); treeCrowd(L, 14, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'happy' }); onBody(mayor, 15, 0, .2, 44, L.k, 12); }, [[.1, 'crowd_murmur', .6]]);
// 401 «„Frohes neues Jahr!“» ¡explosión de alegría! confeti y gorros al aire
shot(434.5, 'Z', 'punch', L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 20, 0, { mode: 'cheer', r0: 16, r1: 30 }); confetti(V(0, 6, 22), L.t0, L.T, 90, 1.4); cm([0, 10, 52, 0, 8, 10, 50], [0, 10, 48, 0, 8, 10, 48], L.k); badge('gold', 'FROHES NEUES JAHR!', W / 2, H * .2, clamp(L.lt / .2), 1, .8); }, [[0, 'crowd_cheer', 1], [.2, 'party_horn', .8]]);
// 402 «Und dann zündete Jonte die grüne» Jonte enciende la mecha VERDE del cohete en la plaza
shot(435.52, 'C', null, L => { stSet({ night: true, c: V(-24, 0, 28) }); const r = V(-26, 0, 26); show(RAKETE, r.x, 0, r.z, .4); put(jonte, -22, 0, 30, -2.2); actuar(jonte, 0, [[0, { ...GEST.reach, lean: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'determined' }); put(theo, -19.6, 0, 29, -2); actuar(theo, 0, [[0, GEST.hands_face]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  const sp = RAKETE.cords.g; sp.material.emissive = new THREE.Color(0xffa020); sp.material.emissiveIntensity = clamp((L.lt - .5) / .3) * 2; POST.push(() => { sp.material.emissiveIntensity = 0; }); cm([-16, 5, 40, -23, 3, 28, 44], [-17, 5, 39, -23, 3, 28, 42], L.k); }, [[.4, 'match_strike', 1], [.7, 'fuse_hiss', 1]]);
// 403 «Schnur.» la chispa corre por la mecha verde
shot(437.0, 'F', null, L => { stSet({ night: true, c: V(-24, 0, 28) }); show(RAKETE, -26, 0, 26, .4); const p = V(-24, .4, 29.4).lerp(V(-26, .6, 26.6), L.k); fw(L, [[0, p.x, p.y, p.z, .06, 0]]); TL.intensity = 6; TL.position.copy(p).add(V(0, 1, 0)); TL.color.setHex(0xffb040); cm([-21, 2, 33, -25, .6, 28, 40], [-21.4, 2, 32.4, -25, .6, 28, 38], L.k); }, [[.05, 'fuse_hiss', 1]]);
// 404 «Die erste Rakete seit vier Jahren» ¡el cohete despega! humo, fuego, la gente se cubre
shot(437.45, 'W', null, L => { stSet({ night: true, c: V(-26, 0, 26) }); const y = Math.max(0, (L.lt - .2) * (L.lt - .2) * 40); show(RAKETE, -26, y, 26, .4 + L.lt * 3); trail(L, V(-26, 0, 26), V(-26, 60, 26), .2, 1.2); dust(V(-26, 0, 26), L.t0 + .2, L.T, 16, 1.6); FWL.intensity = 300; FWL.position.set(-26, y + 1, 26); FWL.color.setHex(0xffa040);
  crowdAt(L, -26, 26, 10, 9, 16, 3, { mode: 'cheer', face: V(-26, y, 26), full: true }); cm([-14, 4, 50, -26, 10, 26, 50], [-15, 4, 48, -26, 14, 26, 52], L.k); }, [[.15, 'rocket_launch', 1], [.3, 'crowd_cheer', .9]]);
// 405 «schoss über den Marktplatz.» explota encima del árbol en mil colores
shot(438.8, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); fw(L, [[0, 0, 70, 0, 1.6, 0], [.25, -20, 80, -10, 1.3, 2], [.45, 24, 76, 4, 1.3, 1], [.7, 0, 90, -20, 1.4, 4]]); cm([0, 8, 56, 0, 40, 0, 58], [0, 8, 52, 0, 46, 0, 56], L.k); }, [[0, 'firework_boom', 1], [.3, 'firework_crackle', 1], [.7, 'firework_boom', .8]]);
// 406 «Jeder Tannenbaum in der Stadt ließ» todos los abetos sueltan sus bolas a la vez
shot(439.78, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(clamp(L.lt / 1.4)); fw(L, [[0, -30, 90, -30, 1.2, 3]]); cm([16, 10, 40, 0, 10, 0, 50], [14, 10, 38, 0, 8, 0, 48], L.k); }, [[.1, 'glass_rain', 1]]);
// 407 «auf einmal seine Kugeln los.» las bolas rebotan por la nieve, los niños saltan entre ellas
shot(441.3, 'S', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(1, L.T); treeCrowd(L, 10, 4, { mode: 'cheer' }); cm([10, 5, 26, 0, 1, 10, 46], [9, 5, 25, 0, 1, 10, 44], L.k); }, [[.1, 'glass_bounce', .9], [.4, 'kids_laugh', .8]]);
// 408 «Und der Weihnachtsmann wachte auf dem» Papá Noel abre los ojos en el balcón con los fuegos de fondo
shot(442.49, 'C', null, L => { stSet({ night: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, .2); actuar(santa, 0, [[0, { crouch: .2, headX: .1 }], [.4, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]], { T: L.T }); cara(santa, L.T, { expr: L.lt < .4 ? 'tired' : 'happy' }); fw(L, [[.1, -30, 60, -90, 1, 2]]);
  const h = hp(santa); cm([h.x + 3, h.y + 1, h.z + 9, h.x, h.y - 1, h.z, 42], [h.x + 2.6, h.y + 1, h.z + 8.4, h.x, h.y - 1, h.z, 40], L.k); }, [[.1, 'yawn', .8]]);
// 409 «Rathausdach auf, lächelte und packte seinen» Papá Noel sonríe
shot(443.5, 'Z', null, L => { stSet({ night: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, .2); actuar(santa, 0, [[0, 'wave']], { T: L.T }); grin(santa, L.T); onFace(santa, 7, 0, 0, 40, L.k); }, [[.1, 'ho_ho', .8]]);
// 410 «Koffer.» Papá Noel cierra una maleta con una tabla de surf atada
const SURF = P_(new THREE.Group()); { const b = sphere(1, mat(0x2ad8c8, { roughness: .3 }), SURF, 0, 0, 0, 16, 10); b.scale.set(.6, 3.4, .15); box(.1, 6, .2, mat(0xffd23f), 0, SURF, 0, 0, .16); }
shot(445.3, 'W', null, L => { stSet({ night: true }); put(santa, BALKP.x - 2, BALKP.y, BALKP.z, .4); actuar(santa, 0, [[0, { aRx: 1.2, aRe: .4, lean: .3 }]], { T: L.T }); grin(santa, L.T); show(KOFFER2, BALKP.x + 1.4, BALKP.y, BALKP.z + .6, 0, 1.4); show(SURF, BALKP.x + 3.4, BALKP.y + 3, BALKP.z, 0, 1);
  cm([BALKP.x + 4, BALKP.y + 4, BALKP.z + 14, BALKP.x, BALKP.y + 2.4, BALKP.z, 44], [BALKP.x + 3.6, BALKP.y + 4, BALKP.z + 13, BALKP.x, BALKP.y + 2.4, BALKP.z, 42], L.k); }, [[.3, 'suitcase_close', .9]]);
// 411 «Ich habe mein erstes Feuerwerk gesehen.» Theo mira al cielo, los fuegos reflejados en su cara
shot(445.76, 'S', null, L => { stSet({ night: true, c: V(-10, 0, 30) }); put(theo, -10, 0, 30, .2); actuar(theo, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy', mouth: 'open_smile' }); fw(L, [[0, -10, 60, -20, 1.2, (Math.floor(L.T * 2) % 6)], [.6, 10, 70, -30, 1.2, 4]]); FILL.intensity = 40; FILL.color.setHSL((L.T * .4) % 1, .9, .6);
  onFace(theo, 5.6, 0, -.6, 40, L.k); }, [[.1, 'firework_boom', .8], [.6, 'firework_crackle', .7]]);
// 412 «Nicht in allen Farben.» la vista de Theo: los fuegos en tonos apagados... pero preciosos
shot(447.34, 'F', null, L => { stSet({ night: true }); pov(); fw(L, [[0, -20, 70, -40, 1.4, 0], [.3, 20, 80, -50, 1.4, 1], [.6, 0, 90, -45, 1.3, 2]]); cm([0, 8, 40, 0, 60, -40, 56], [0, 8, 38, 0, 62, -40, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 413 «Aber es war das schönste auf» Theo y Jonte, uno al lado del otro, mirando arriba; mamá detrás con la taza vacía
shot(448.35, 'W', null, L => { stSet({ night: true, c: V(-10, 0, 30) }); put(theo, -10, 0, 30, PI); put(jonte, -7, 0, 30, PI); put(mama, -8.6, 0, 33, PI); for (const c of [theo, jonte, mama]) { actuar(c, 0, [[0, { headX: -.6 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); }
  fw(L, [[0, -8, 70, -30, 1.4, 3], [.5, 8, 80, -40, 1.3, 0]]); cm([-22, 3, 26, -8.4, 6, 31, 50], [-21, 3, 26.6, -8.4, 6.4, 31, 48], L.k); }, [[0, 'firework_boom', .8], [.5, 'warm_pad', .7]]);
// 414 «der Welt.» plano general del pueblo con fuegos, la nieve y las bolas por el suelo
shot(449.5, 'R', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(1); fw(L, [[0, -30, 90, -30, 1.4, 0], [.2, 30, 100, -40, 1.4, 2]]); cm([50, 70, 100, 0, 20, 0, 56], [46, 68, 94, 0, 20, 0, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 415 «Jonte brachte sein Buch selbst zur» la biblioteca abierta: Jonte mete el libro en el buzón RÜCKGABE
shot(450.05, 'W', null, L => { flSet(); put(jonte, FLX - 4, 0, -5.4, PI); actuar(jonte, 0, [[0, { aRx: 1.7, aRe: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const k = clamp(L.lt / .8); show(BUCH, FLX - 4, 5.6, lerp(-6.4, -8.4, k), 0, 1).visible = k < 1; cm([FLX + 4, 7, 4, FLX - 4, 5, -7, 44], [FLX + 3, 7, 3, FLX - 4, 5, -7, 42], L.k); }, [[.6, 'book_slide', 1]]);
// 416 «Bibliothek.»
shot(451.4, 'C', null, L => { flSet(); put(biblio, FLX + 9, 0, -3, -.6); cara(biblio, L.T, { expr: 'shock' }); actuar(biblio, 0, [[0, GEST.shock]], { T: L.T }); onFace(biblio, 6, 0, 0, 40, L.k); }, [[.1, 'gasp', .6]]);
// 417 «Die Bibliothekarin rechnete die Strafe aus:» la bibliotecaria teclea en una calculadora gigante
shot(452.09, 'Z', null, L => { flSet(); put(biblio, FLX + 9, 0, -5.4, 0); actuar(biblio, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 14) * .1, aRe: 1.3, aLx: 1.1, aLe: 1.3, headX: .3 }]], { T: L.T }); cara(biblio, L.T, { expr: 'determined' }); onBody(biblio, 10, 0, .35, 42, L.k, 8.6, null, 4.6); }, [[.1, 'calculator', 1]]);
// 418 «hundertdreiundvierzig Euro.» la carta de reclamación: 143 €
shot(453.87, 'F', 'punch', L => { flSet(); show(GELD, FLX + 9, 5.6, -1, 0, 1.6); cm([FLX + 9, 5.8, 3, FLX + 9, 5.6, -1, 40], [FLX + 9, 5.7, 2.4, FLX + 9, 5.6, -1, 38], L.k); badge('red', '143 €', W / 2, H * .22, clamp(L.lt / .2)); }, [[0, 'cash_register', 1]]);
// 419 «Dann musste sie sich hinlegen.» la bibliotecaria se tumba en el mostrador
shot(455.38, 'W', null, L => { flSet(); lie(biblio, FLX + 9, 4.4, -3, PI / 2, L, { aRx: 2.6, aRe: 1.6 }); cara(biblio, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); cm([FLX + 3, 7, 4, FLX + 9, 4.4, -3, 44], [FLX + 3.6, 7, 3.4, FLX + 9, 4.4, -3, 42], L.k); }, [[.3, 'thud_soft', .8], [.6, 'sigh', .7]]);
// 420 «Der Feuerwerksfabrikant hat bezahlt.» el fabricante pone un fajo de billetes en el mostrador
shot(456.49, 'C', null, L => { flSet(); put(fabrikant, FLX + 6, 0, 0, PI * .8); actuar(fabrikant, 0, [[0, { aRx: 1.6, aRe: .4 }]], { T: L.T }); grin(fabrikant, L.T); coins(L, 8, .2); onBody(fabrikant, 10, 0, .12, 42, L.k, 8.6); }, [[.2, 'cash_register', .9], [.5, 'coins', .8]]);
// 421 «Er hatte in einer Nacht vier» la fábrica vacía: ni una caja; cartel AUSVERKAUFT
const AUSV = P_(textPlane(14, 3, 700, 150, (c, w, h) => { c.fillStyle = '#2ab84a'; c.fillRect(0, 0, w, h); txt(c, 'AUSVERKAUFT!', w / 2, h / 2 + 4, 96, '#ffffff', '#0a4a1a', 8); }));
shot(457.87, 'W', null, L => { fwSet({ night: true }); FW.F.CR.visible = false; show(AUSV, FWX, 15, -19.6, 0, 1); cm([FWX - 10, 8, 30, FWX, 10, -20, 50], [FWX - 8, 8, 26, FWX, 10, -20, 48], L.k); }, [[.1, 'echo_empty', .8]]);
// 422 «Jahre Raketen verkauft.» lluvia de billetes sobre el fabricante feliz
shot(458.9, 'Z', null, L => { fwSet({ night: true }); FW.F.CR.visible = false; put(fabrikant, FWX, 0, -10, 0); actuar(fabrikant, 0, [[0, GEST.cheer]], { T: L.T }); laughF(fabrikant, L.T); coins(L, 12, 0); onBody(fabrikant, 12, 0, .12, 44, L.k, 10); badge('gold', '4 JAHRE IN 1 NACHT', W / 2, H * .62, clamp((L.lt - .2) / .3), 1, .8); }, [[.1, 'coins', 1], [.4, 'cash_register', .8]]);
// 423 «Er meinte, das sei das Mindeste.» el fabricante se encoge de hombros, modesto
shot(459.99, 'C', null, L => { flSet(); put(fabrikant, FLX + 6, 0, 0, PI * .8); actuar(fabrikant, 0, [[0, GEST.shrug]], { T: L.T }); talk(fabrikant, L.T, L.t0, L.t1, 'happy'); onFace(fabrikant, 6, 0, 0, 40, L.k); }, [[.1, 'chuckle', .7]]);
// 424 «Jonte bekam den zweiten Band:» la bibliotecaria (recuperada) le da el segundo libro
shot(461.4, 'W', null, L => { flSet(); put(biblio, FLX + 9, 0, -3, -PI / 2 + .3); actuar(biblio, 0, [[0, { aRx: 1.5, aRe: .3 }]], { T: L.T }); cara(biblio, L.T, { expr: 'happy' }); put(jonte, FLX + 4, 0, -1.4, PI / 2 - .3); actuar(jonte, 0, [[0, { aRx: 1.5, aRe: .3 }]], { T: L.T }); grin(jonte, L.T); show(BUCH2, FLX + 6.5, 4.6, -2.2, PI / 2, 1);
  cm([FLX + 6.5, 7, 7, FLX + 6.5, 4.4, -2, 44], [FLX + 6.5, 7, 6, FLX + 6.5, 4.4, -2, 42], L.k); }, [[.2, 'book_hug', .6]]);
// 425 «„Feuerwerk für Profis“.» la portada del segundo tomo; Jonte lo abraza
shot(462.88, 'Z', null, L => { flSet(); put(jonte, FLX + 4, 0, -1.4, 0); actuar(jonte, 0, [[0, GEST.hold]], { T: L.T }); grin(jonte, L.T); inHand(BUCH2, jonte, 'R', [-.4, .1, .7], .7); onBody(jonte, 10, 0, .12, 40, L.k, 8.6, null, 3.6); }, [[.1, 'magic_chime', .7]]);
// 426 «Und ich trage immer noch meinen» Theo, de día, con su casco rosa, caminando feliz por la plaza nevada
shot(464.32, 'W', null, L => { stSet({ day: true, c: V(0, 0, 30) }); walk(theo, L, -8, 32, PI / 2, 2, 0, 'happy'); BAUM.set('green'); onBody(theo, 13, .4, .12, 42, L.k, 11); }, [[.1, 'footsteps_snow', .7], [.5, 'whistle', .6]]);
// 427 «rosa Helm.» se toca el casco y guiña
shot(465.4, 'C', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); actuar(theo, 0, [[0, { aRx: 2.6, aRe: 2.2, aRz: -.4 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'knock_helmet', .7]]);
// 428 «Man weiß ja nie.» un carámbano cae… y rebota en el casco; Theo ni se inmuta
shot(466.14, 'F', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); cara(theo, L.T, { expr: 'smug', mouth: 'smile' }); const k = clamp(L.lt / .35); const h = hp(theo); show(ICIC[1], h.x + (k >= 1 ? (L.lt - .35) * 4 : 0), k < 1 ? lerp(h.y + 8, h.y + 1.4, k * k) : h.y + 1.4 - (L.lt - .35) * 8, h.z, k >= 1 ? L.lt * 9 : 0, 1); onFace(theo, 6, 0, .4, 40, L.k); }, [[.35, 'helmet_bonk', .9]]);
// 429 «Geh zurück zum allerersten Bild.» zoom lento: el gran árbol como al principio, rebobinado
shot(466.9, 'R', 'slow', L => { stSet(); BAUM.set('old'); TINT = 'rgba(255,255,255,.06)'; cm([0, 14, 58, 0, 12, 0, 52], [0, 11, 46, 0, 10, 0, 48], 1 - L.k, easeInOut); }, [[.05, 'rewind', 1]]);
// 430 «Schau auf den untersten Ast.» la rama más baja
shot(468.55, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 3, b.y + 3, b.z + 12, b.x, b.y, b.z, 44], [b.x + 1.6, b.y + 1, b.z + 6, b.x, b.y, b.z, 40], L.k); }, [[.1, 'whoosh_soft', .5]]);
// 431 «Du konntest die rote Kugel sehen.» la bola roja, brillante
shot(469.55, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); badge('red', 'ROT', W / 2, H * .22, clamp((L.lt - .3) / .3)); }, [[.1, 'ding_reveal', .7]]);
// 432 «Ich nicht.» la misma bola en la vista de Theo
shot(470.91, 'F', null, L => { stSet({ night: true }); pov(); BAUM.set('old'); const b = LOWP(); cm([b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], [b.x + .7, b.y + .5, b.z + 4.1, b.x, b.y, b.z, 34], L.k); }, [[.05, 'tension_low', .6]]);
// 433 «Jetzt ist Juli.» ¡verano! el Marktplatz con hierba, sol, árboles de hoja
shot(471.51, 'W', null, L => { summerSt(); crowdAt(L, 0, 30, 12, 6, 20, 3, { mode: 'walk' }); cm([0, 16, 58, 0, 8, 0, 52], [0, 14, 54, 0, 8, 0, 50], L.k); badge('gold', 'JULI ☀', W / 2, H * .18, clamp((L.lt - .1) / .3)); }, [[.05, 'summer_birds', .9], [.3, 'ice_cream_bell', .6]]);
// 434 «Und am Baum im Rathaus hängt» dentro del Rathaus, un abeto pequeño en una maceta
const POTT = P_(new THREE.Group()); cyl(1.6, 1.2, 2, mat(0xb8582a, { roughness: .7 }), 14, POTT, 0, 1, 0); tanne(POTT, 0, 0, .55, 9).position.y = 1.8;
shot(472.43, 'S', null, L => { summerSt({ c: V(10, 0, -60) }); show(POTT, 10, 0, -62); show(KUG[1], 12, 4.6, -61, 0, .7); cm([18, 6, -46, 10, 4, -62, 46], [16, 5.6, -48, 10, 4, -62, 42], L.k); }, [[.1, 'clock_tick', .6]]);
// 435 «schon wieder eine einzige rote Kugel.» zoom lento: una sola bola roja colgando
shot(473.5, 'Z', 'slow', L => { summerSt({ c: V(10, 0, -60) }); show(POTT, 10, 0, -62); show(KUG[1], 12, 4.6, -61, L.T * .3, .7); cm([14, 6, -52, 12, 4.6, -61, 42], [12.6, 4.8, -57.4, 12, 4.6, -61, 36], L.k, easeIn); }, [[.1, 'tension_low', .8]]);
// 436 «Meine ist es nicht.» Theo niega con la cabeza, manos arriba
shot(474.89, 'C', 'punch', L => { summerSt({ c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); actuar(theo, 0, [[0, { aLx: 1.2, aLz: .9, aRx: 1.2, aRz: .9, aLe: .4, aRe: .4, headY: Math.sin(L.T * 12) * .4 }]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'grimace' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[0, 'impact', .5]]);
// 437 «Ich habe Jonte zweimal nachschauen lassen.» Jonte con lupa mira la bola y asiente dos veces
shot(475.82, 'W', null, L => { summerSt({ c: V(0, 0, 30) }); put(jonte, 2, 0, 32, -.4); put(theo, -1.6, 0, 32, .4); actuar(jonte, 0, [[0, { aRx: 1.6, aRe: 1.2, headX: Math.sin(L.T * 9) * .25 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); cara(theo, L.T, { expr: 'happy' }); actuar(theo, 0, [[0, GEST.cross]], { T: L.T });
  cm([0, 6, 44, .2, 4.4, 32, 44], [0, 6, 42, .2, 4.4, 32, 42], L.k); badge('green', '✔ ✔', W / 2, H * .2, clamp((L.lt - .3) / .3)); }, [[.3, 'ding', .6], [.7, 'ding', .6]]);
// 438 «Aber auf dem Rathausdach liegt schon» zoom lento al balcón del Rathaus en verano
shot(477.54, 'Z', 'slow', L => { summerSt(); lie(santa2, BALKP.x, BALKP.y + .9, BALKP.z, PI / 2, L, { aLx: 2.8, aRx: 2.8, aLe: 1.8, aRe: 1.8 }); cara(santa2, L.T, { expr: 'happy', eyes: 'closed', noBlink: true, mouth: 'smile' });
  cm([0, 10, 30, BALKP.x, BALKP.y + 1, BALKP.z, 50], [BALKP.x + 6, BALKP.y + 4, BALKP.z + 14, BALKP.x, BALKP.y + 1, BALKP.z, 40], L.k, easeIn); }, [[.1, 'summer_birds', .7], [.4, 'tension_low', .6]]);
// 439 «wieder ein Mann mit weißem Bart.» la barba blanca, tomando el sol
shot(478.9, 'C', null, L => { summerSt(); lie(santa2, BALKP.x, BALKP.y + .9, BALKP.z, PI / 2, L, { aLx: 2.8, aRx: 2.8, aLe: 1.8, aRe: 1.8 }); cara(santa2, L.T, { expr: 'happy', eyes: 'closed', noBlink: true, mouth: 'smile' }); show(SURF, BALKP.x + 4, BALKP.y + 3, BALKP.z - 1, 0, 1);
  const h = hp(santa2); cm([h.x + 1, h.y + 5, h.z + 5, h.x, h.y, h.z, 40], [h.x + .9, h.y + 4.6, h.z + 4.6, h.x, h.y, h.z, 38], L.k); }, [[.1, 'sigh_happy', .7]]);
// 440 «Diesmal in Badehose.» ¡golpe! Papá Noel en bañador de flores, gafas de sol, con una sombrilla
const BADEHOSE = P_(new THREE.Group()); { const m = mat(0xffffff, { map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ff4a8a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = ['#ffd23f', '#ffffff'][i % 2]; c.beginPath(); c.arc((i * 23) % w, (i * 37) % h, 6, 0, 7); c.fill(); } }), roughness: .6 }); box(2.7, 1.1, 1.9, m, .3, BADEHOSE, 0, 0, 0); }
shot(480.3, 'F', 'punch', L => { summerSt(); put(santa2, BALKP.x, BALKP.y, BALKP.z, .3); actuar(santa2, 0, [[0, 'wave']], { T: L.T }); grin(santa2, L.T); show(SURF, BALKP.x + 4, BALKP.y + 3, BALKP.z - 1, 0, 1);
  cm([BALKP.x + 3, BALKP.y + 4.4, BALKP.z + 17, BALKP.x, BALKP.y + 3.4, BALKP.z, 44], [BALKP.x + 2.6, BALKP.y + 4.2, BALKP.z + 15, BALKP.x, BALKP.y + 3.4, BALKP.z, 42], L.k); badge('gold', 'BADEHOSE', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7], [.2, 'ho_ho', .8], [.6, 'summer_birds', .5]]);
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
// 1: Nochebuena en la plaza: Theo (casco rosa) junto a la rama más baja del gran árbol, su bola ROJA con un círculo; niños señalando. «IN DIESER STADT · 4 JAHRE HEILIGABEND»
// 2: el Rodelberg: Theo grita desde lo alto de la Schanze, la ciudad mira; Jonte con la corona abajo. «IN DIESER STADT · DER OFENHOCKER»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); put(theo, b.x + 2.2, 0, b.z + 2.6, .15); actuar(theo, 0, [[0, { aLx: 1.4, aLz: .6, aLe: .3, aRx: 2.6, aRz: .3, aRe: .3 }]], { T }); cara(theo, T, { expr: 'happy', eyes: 'happy', mouth: 'open_smile', noBlink: 1 });
    for (let i = 0; i < 6; i++) { const c = KIDS[i * 5 % 34]; const s = i % 2 ? 1 : -1; put(c, b.x + s * (5 + (i >> 1) * 2.2), 0, b.z + 4 + (i >> 1) * 1.6, -s * .5); actuar(c, 0, [[0, i % 3 ? GEST.point : GEST.shock]], { T }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); }
    cam([b.x + 1.2, 5.6, b.z + 17], [b.x + 1, 4, b.z], 48); sh(V(0, 0, 10), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('4 JAHRE HEILIGABEND', W / 2, H * .222, 96, 'Titan', ['#ffe680', '#ffc81a', '#ff3a1a'], '#3a0000', 26, .02);
    ringAt(b, 115);
    tagBox('…wegen EINER Kugel', W / 2, H * .862, 58, '#d8141e', '#ffffff', -.02);
  } else { rbSet(); const p = TOP(); put(theo, p.x - 1, p.y, p.z + 5, 0); actuar(theo, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .2 }]], { T }); cara(theo, T, { expr: 'shout', mouth: 'o', noBlink: 1 });
    for (let i = 0; i < 12; i++) { const c = i < 10 ? KIDS[i * 3 % 34] : ELT[i]; const z = p.z + 34 + (i >= 6 ? 5 : 0), x = p.x - 12 + (i % 6) * 5; put(c, x, RB.hgt(z), z, PI); applyPose(c, { headX: -.5, aRx: i % 2 ? 2.6 : .9, aRe: .1 }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); }
        cam([p.x + 2.5, p.y - .5, p.z + 17], [p.x - 1, p.y + 4.2, p.z + 5], 46); sh(V(p.x, p.y, p.z + 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER OFENHOCKER', W / 2, H * .222, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, .02);
    tagBox('…muss es zugeben', W / 2, H * .862, 60, '#ffc81a', '#1a1200', .02); } };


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
window.DBG = { THREE, theo, jonte, BAUM, RB, ST, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
