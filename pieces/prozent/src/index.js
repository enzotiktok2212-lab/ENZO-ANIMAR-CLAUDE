// PROZENT — «In dieser Stadt habe ich immer nur 1 % meiner Kraft benutzt.»
// La Akademie der Kräfte es un castillo sobre la ciudad: arena de torneos dorada con gradas y palco VIP, gimnasio, Mensa, patio de arcadas.
// La ciudad (Marktplatz) con la iglesia de la torre torcida. El Feuerdrache de Falk. Motor de WEIHNACHT/SOMMER/TIEFSEE (HDRI, nubes, PBR, AO).
// Mundo en pwelt.js (+ xwelt.js para la plaza y el cuarto), reparto en pvolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { marktplatz, zimmerX, LITWIN } from './xwelt.js';
import { UPD, banner, drache, fuego, humo, aura, schild, eisspeer, plakat, tablett, brezel, kerze, arena, mauern, halle, mensa, hof, burg, kirche } from './pwelt.js';
import { makeIchKlein, makeIch, makeFalk, makeDirektor, makeSchwester, makeRiese, makeEis, makeLehrer, makeKoechin, makeSchueler, HAIRP, HAIRIDS } from './pvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 189.7, U = W / 720;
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
// nubes y luz de HDRI (atardecer dorado, crepúsculo, plaza alemana, patio de piedra, gimnasio, comedor, cuarto, cielo en llamas)
const NUBEN = await cloudLayer({ n: 30, y: 230, r: 780, size: [150, 300], opacity: .85 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['qwantani_sunset_puresky', 'qwantani_dusk_2_puresky', 'blaubeuren_church_square', 'stone_alley', 'school_hall', 'medieval_cafe', 'small_empty_house', 'the_sky_is_on_fire', 'kloofendal_48d_partly_cloudy_puresky', 'qwantani_night_puresky']);
const ENVK = { gold: ENV.qwantani_sunset_puresky, dusk: ENV.qwantani_dusk_2_puresky, town: ENV.blaubeuren_church_square, hof: ENV.stone_alley, gym: ENV.school_hall, mensa: ENV.medieval_cafe, room: ENV.small_empty_house, fire: ENV.the_sky_is_on_fire, day: ENV.kloofendal_48d_partly_cloudy_puresky, night: ENV.qwantani_night_puresky };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const ROOFS = await pbrMat('red_slate_roof_tiles_01', 4);
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: ROOFS, roofCu: mat(0x7ab0a0, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const ARX = 0, WBX = 1500, HAX = 3000, MEX = 4000, HOX = 5000, BGX = 6500, STX = 9000, ZIX = 11000;
const AR = await arena(scene, ARX); const WB = await mauern(scene, WBX); const HA = await halle(scene, HAX); const ME = await mensa(scene, MEX); const HO = await hof(scene, HOX); const BG = await burg(scene, BGX);
const ST = await marktplatz(scene, STX, XM); ST.GL.visible = false; ST.BU.g.visible = false; ST.ST.forEach(s => s.visible = false);
const KIRCHE = await kirche(ST.g, -46, -58, PI / 2);
const ZI = zimmerX(scene, ZIX, '#d8e0f0', '#c8d4e8', { duvet: 0x2a6a4a });
// ventanas: el cristal deja ver la luz cálida de dentro
scene.traverse(o => { if (o.isMesh && o.material?.isMeshPhysicalMaterial && o.material.color?.getHex() === 0x2a4058) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .42; o.material.depthWrite = false; } });
const SETS = { AR: AR.g, WB: WB.g, HA: HA.g, ME: ME.g, HO: HO.g, BG: BG.g, ST: ST.g, ZI: ZI.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(HAIRIDS);
const klein = makeIchKlein(scene), ich = makeIch(scene), falk = makeFalk(scene), dir = makeDirektor(scene), schw = makeSchwester(scene), riese = makeRiese(scene), eis = makeEis(scene), lehrer = makeLehrer(scene), koechin = makeKoechin(scene);
ponPelo(ich, ...HAIRP.ich); ponPelo(klein, ...HAIRP.ich); kitFace(klein, 'kid'); ponPelo(falk, ...HAIRP.falk); ponPelo(dir, ...HAIRP.dir); ponPelo(schw, ...HAIRP.schw); ponPelo(eis, ...HAIRP.eis);
kitFace(ich, 'hero'); kitFace(falk, 'hero'); kitFace(dir, 'mustache'); kitFace(schw, 'kid'); kitFace(riese, 'plain'); kitFace(eis, 'girl'); kitFace(lehrer, 'mustache'); kitFace(koechin, 'girl');
const SPH = ['12401269941', '4829021752', '5435023554', '4599157519', '8273742858', '10644617308', '11268431947', '16878193624', '8169113830', '2283903158', '15896152563', '115860934341949', '6580281577'];
const SCH = Array.from({ length: 56 }, (_, i) => { const c = makeSchueler(scene, i); if (i % 3 !== 2) { ponPelo(c, SPH[(i * 5) % SPH.length], { tint: [0x2a1a10, 0x6a3a1e, 0xf0d070, 0xc8642a, 0x1a1a1a, 0x8a5a2a][(i * 7) % 6], y: 0 }); } kitFace(c, ['kid', 'girl', 'hero', 'girl', 'plain', 'girl'][i % 6]); return c; });
const CR = SCH; const MAIN = [klein, ich, falk, dir, schw, riese, eis, lehrer, koechin]; const POOL = [...MAIN, ...SCH];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const DRA = P_(drache(scene)); const FIRE = fuego(scene); const SMOKE = P_(humo(scene)); const AURA = P_(aura(scene)); const SCHILD = schild(scene); const SPEER = P_(eisspeer(scene));
const SIGN = P_(plakat(scene)); const TRAY = P_(tablett(scene)); const TRAY2 = P_(tablett(scene)); const BREZEL = P_(brezel(scene)); const KERZE = P_(kerze(scene));
const BALL = P_(new THREE.Group());   // bola de fuego del entrenamiento: se dibuja con FIRE.ball
const BAG = P_(new THREE.Group()); { const m = mat(0x3a4a5a, { roughness: .8 }); box(2.4, 2.8, 1, m, .3, BAG, 0, 0, 0); box(2, 1.2, .2, mat(0x2a2a2a), .1, BAG, 0, -.4, .55); for (const s of [-1, 1]) box(.3, 2.6, .2, mat(0x1a1a1a), .05, BAG, s * .7, .1, -.6); }
// balón, marcador, tarta con vela, autobús escolar, trofeo, diploma
const BALLF = P_(sphere(1.1, mat(0xffffff, { map: canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; for (let i = 0; i < 10; i++) { const x = (i * 29) % w, y = (i * 23) % h; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; c.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); } c.fill(); } }), roughness: .4 }), scene, 0, 0, 0, 20, 14));
const TAFEL = P_(new THREE.Group()); const TAFELC = document.createElement('canvas'); TAFELC.width = 768; TAFELC.height = 400; const TAFELT = new THREE.CanvasTexture(TAFELC); TAFELT.colorSpace = THREE.SRGBColorSpace;
{ box(13, 7.4, .8, mat(0x1a1a1e, { roughness: .4 }), .2, TAFEL, 0, 0, -.45); const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 6.25), new THREE.MeshStandardMaterial({ map: TAFELT, emissive: 0xffffff, emissiveMap: TAFELT, emissiveIntensity: .7 })); TAFEL.add(p); box(13.4, .4, 1, mat(0xe8b830, { metalness: .8, roughness: .3 }), .1, TAFEL, 0, 3.9, -.4); }
let TAFELK = ''; function tafel(lines, col = '#ffd23f') { const k = lines.join('|') + col; if (k === TAFELK) return; TAFELK = k; const c = TAFELC.getContext('2d'); c.fillStyle = '#0a0f0c'; c.fillRect(0, 0, 768, 400); c.strokeStyle = '#e8b830'; c.lineWidth = 10; c.strokeRect(8, 8, 752, 384);
  lines.forEach((l, i) => { c.font = `700 ${i ? 78 : 60}px ${FONT}`; const tw = c.measureText(l).width; if (tw > 700) c.font = `700 ${Math.floor((i ? 78 : 60) * 700 / tw)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = i ? col : '#ffffff'; c.shadowColor = c.fillStyle; c.shadowBlur = i ? 18 : 0; c.fillText(l, 384, 80 + i * 120); }); c.shadowBlur = 0; TAFELT.needsUpdate = true; }
const CAKE = P_(new THREE.Group()); { cyl(2.2, 2.2, 1.6, mat(0xfff0f4, { roughness: .6 }), 28, CAKE, 0, .8, 0); cyl(2.26, 2.26, .3, mat(0xff6aa0, { roughness: .5 }), 28, CAKE, 0, 1.5, 0); cyl(2.8, 2.8, .12, mat(0xfafafa, { roughness: .2 }), 28, CAKE, 0, .06, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; sphere(.22, mat([0xd8202a, 0xffd23f, 0x2a8ad8][i % 3]), CAKE, Math.cos(a) * 1.8, 1.7, Math.sin(a) * 1.8, 8, 6); } }
const BUS = P_(new THREE.Group()); { const y = mat(0xffc81a, { roughness: .4, metalness: .2 }); box(10, 9, 44, y, 1, BUS, 0, 6.5, 0); box(10.2, 1, 44.2, mat(0x1a1a1a), .2, BUS, 0, 4.6, 0); for (let i = 0; i < 8; i++) for (const s of [-1, 1]) box(.2, 3.2, 4, mat(0x2a3a4a, { roughness: .1, metalness: .4 }), .05, BUS, s * 5.05, 8, -17 + i * 4.8); box(9, 3.4, .2, mat(0x2a3a4a, { roughness: .1 }), .05, BUS, 0, 8.2, 22.05);
  for (const z of [-14, 14]) for (const s of [-1, 1]) { const w = cyl(2, 2, 1.4, mat(0x1a1a1a, { roughness: .8 }), 18, BUS, s * 4.6, 2, z); w.rotation.z = Math.PI / 2; } const sg = textPlane(8, 1.4, 512, 96, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); txt(c, 'SCHULBUS', w / 2, h / 2 + 4, 70, '#ffc81a'); }); sg.position.set(0, 10.6, 22.12); BUS.add(sg); }
const POKAL = P_(new THREE.Group()); { const g2 = mat(0xffd23f, { metalness: .9, roughness: .15, emissive: 0x6a4a00, emissiveIntensity: .3 }); box(1.6, .6, 1.6, mat(0x2a1a10), .1, POKAL, 0, .3, 0); cyl(.25, .4, 1.4, g2, 12, POKAL, 0, 1.3, 0); const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.2, .5, 1.8, 20, 1, true), g2); cup.position.y = 2.9; cup.material.side = THREE.DoubleSide; POKAL.add(cup); for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.45, .1, 6, 14), g2); h.position.set(s * 1.3, 3, 0); POKAL.add(h); } }
const ROLLE = P_(new THREE.Group()); { const r2 = cyl(.3, .3, 2.6, mat(0xfbf6e8, { roughness: .9 }), 12, ROLLE, 0, 0, 0); r2.rotation.z = Math.PI / 2; const b = cyl(.33, .33, .3, mat(0xd8202a), 12, ROLLE, 0, 0, 0); b.rotation.z = Math.PI / 2; }
const ICE = P_(new THREE.Group()); { const c = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.2, 12), mat(0xd8a050, { roughness: .8 })); c.rotation.z = 1.4; ICE.add(c); const b = sphere(.5, mat(0xffc8d8, { roughness: .5 }), ICE, -.7, .1, 0, 12, 8); b.scale.y = .6; }
const COINS = Array.from({ length: 30 }, (_, i) => P_(cyl(.4, .4, .1, mat(0xffd23f, { metalness: .9, roughness: .2 }), 14, scene, 0, 0, 0)));
// confeti, polvo, chispas, sudor, lágrimas
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x1f4a32, 0xe8b830, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xf0e4d0, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
{ const c = new THREE.Color(); for (let i = 0; i < 900; i++) { c.setHex([0xffd23f, 0xffa020, 0xfff2b0, 0xff6a1a, 0xffffff, 0xffe080][i % 6]); SPARK.setColorAt(i, c); } }
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const TL = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); scene.add(TL);
const FWL = new THREE.PointLight(0xffd8a0, 0, 220, 1.2); scene.add(FWL);
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0;
const winLit = k => LITWIN.forEach(m => m.emissiveIntensity = k);
const base = () => { sky.moon.visible = false; sky.sky.material.uniforms.starK.value = 0; FILL.intensity = 0; AR.setLights(0); };
// día claro de verano tardío (ciudad, castillo): cielo azul con nubes, sol cálido, pájaros, niebla de profundidad suave
function day(o = {}) { base(); MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .98; setSky([.12, .34, .82], [.4, .64, .94], [.94, .9, .82]); sky.sky.material.uniforms.cloud.value = o.cloud ?? .8;
  hemi.intensity = .95; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.62, .56, .42); sun.intensity = 3.2; sun.color.setRGB(1, .9, .74); rim.intensity = 1.9; rim.color.setRGB(1, .92, .78);
  scene.fog.color.setRGB(.86, .88, .9); scene.fog.density = .0009; bloom.strength = .16; bloom.threshold = .9; setEnv(o.env ?? 'town', .48); BIRDSON = 1; winLit(0); }
// tarde dorada del torneo: sol bajo naranja, cielo melocotón, contraluces, polvo dorado en el aire
function gold(o = {}) { day({ env: 'gold', ...o }); MODE = 'gold'; setSky([.22, .36, .7], [.94, .7, .5], [1, .78, .5]); sun.intensity = 3.4; sun.color.setRGB(1, .72, .42); hemi.color.setRGB(1, .86, .72); hemi.groundColor.setRGB(.7, .5, .32); hemi.intensity = .9;
  rim.intensity = 2.6; rim.color.setRGB(1, .7, .4); scene.fog.color.setRGB(.98, .8, .6); scene.fog.density = .0011; renderer.toneMappingExposure = .96; BIRDSON = 0; }
// crepúsculo del final (el director): cielo azul profundo con franja naranja, focos del estadio encendidos, ventanas del palco
function dusk(o = {}) { day({ env: 'dusk', ...o }); MODE = 'dusk'; setSky([.04, .06, .2], [.24, .2, .42], [.92, .46, .26]); sun.intensity = 1.1; sun.color.setRGB(1, .5, .3); hemi.intensity = .7; hemi.color.setRGB(.6, .66, .9); hemi.groundColor.setRGB(.36, .3, .3);
  rim.intensity = 2.2; rim.color.setRGB(.7, .8, 1); scene.fog.color.setRGB(.22, .2, .34); scene.fog.density = .0012; bloom.strength = .3; bloom.threshold = .82; FILL.intensity = o.fill ?? 12; FILL.color.setRGB(1, .9, .78); AR.setLights(1); BIRDSON = 0; renderer.toneMappingExposure = .9; NUBEN.group.visible = false; winLit(1.2); }
// noche: azul profundo con estrellas y luna
function night(fill = 40, o = {}) { base(); MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.06; setSky([.03, .05, .16], [.08, .12, .3], [.22, .24, .42]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 600, -1200); hemi.intensity = 1.05; hemi.color.setRGB(.6, .7, 1); hemi.groundColor.setRGB(.4, .42, .56); sun.intensity = 1.2; sun.color.setRGB(.72, .8, 1); rim.intensity = 1.8; rim.color.setRGB(1, .8, .56);
  scene.fog.color.setRGB(.12, .14, .28); scene.fog.density = .0012; bloom.strength = .32; bloom.threshold = .8; FILL.intensity = fill; FILL.color.setRGB(1, .86, .66); BIRDSON = 0; setEnv('night', .4); winLit(1.6); }
function inside(h = 1.0, fill = 50, env = 'gym') { base(); MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .95, .88); hemi.groundColor.setRGB(.55, .46, .4); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .55); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  FIRE.userData.reset(); SCHILD.userData.hide(); SIGN.userData.mode('ok'); TRAY.userData.spill(0); TRAY2.userData.spill(0); HA.km.userData.set(0); WB.g.userData.set([], 0); WB.DST.visible = false; KIRCHE.userData.tilt(.12); AR.cr.g.visible = true; AR.cr.set(0, 'sit');
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; TL.intensity = 0; FWL.intensity = 0; SPARK.count = 0;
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
const KEY = /^(Stadt|Prozent|Kraft|Glückspilz|Akademie|Kampf|niesen|Ring|Feuerball|Geburtstagskerze|Kraftmesser|explodiert|Wackelkontakt|hundert|Grund|Kirchturm|schief|Abschluss|kaputt|Falk|Falks|Direktors|Direktor|ungeschlagen|Feuerdrache|Bus|Mensa|Tablett|Vater|geklatscht|Schwester|Plakat|Taschengeld|Bruder|sechs|Einzige|zerrissen|geweint|Fehler|Wette|Schule|Tasche|Jahr|Wettquoten|fünfzig|Klebeband|Stundenlang|Turniertag|Tribüne|Schüler|VIP-Loge|größte|Meter|zusammen|Würstchenstand|Eisspeere|Speer|Mauer|Glück|Schild|Biss|Nächste|Finale|Drachen|Rauch|bewegt|gähnte|Brezel|warm|Wand|Loch|klatschte|gefährlichste|stärkste|Familie|schwach|fliegst|Arena|Finger|alles|endgültig|Nichts|Feuer|Runde|Menge|Jubel|Wort|nächste)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) || /\d%$/.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; let HUD = null; const FX2D = [];
// ===== ayudas de PROZENT =====
// escenarios: arena (tarde dorada o crepúsculo con focos), muros, gimnasio, Mensa, patio, castillo, ciudad, cuarto
function arSet(o = {}) { use('AR'); if (o.dusk) dusk(o); else gold(o); sh(o.c ?? V(ARX, 0, 0), o.sh ?? 46); }
function wbSet(o = {}) { use('WB'); if (o.dusk) dusk(o); else gold(o); sh(o.c ?? V(WBX + 30, 0, 0), o.sh ?? 60); }
function haSet(o = {}) { use('HA'); inside(o.h ?? 1, o.fill ?? 45, 'gym'); FILL.color.setRGB(1, .94, .84); sh(o.c ?? V(HAX, 0, 0), 40); }
function meSet(o = {}) { use('ME'); inside(o.h ?? 1, o.fill ?? 50, 'mensa'); FILL.color.setRGB(1, .88, .7); sh(o.c ?? V(MEX, 0, 0), 46); }
function hoSet(o = {}) { use('HO'); if (o.night) night(o.fill ?? 30); else if (o.gold) gold({ env: 'hof' }); else day({ env: 'hof' }); sh(o.c ?? V(HOX, 0, 0), o.sh ?? 50); }
function bgSet(o = {}) { use('BG'); if (o.gold) gold(); else if (o.dusk) dusk(); else day({ env: 'day' }); sh(o.c ?? V(BGX, 30, -40), o.sh ?? 120); }
function stSet(o = {}) { use('ST'); if (o.gold) gold({ env: 'town' }); else if (o.dusk) dusk(); else day(); sh(o.c ?? V(STX, 0, 0), o.sh ?? 60); }
function ziSet(o = {}) { use('ZI'); if (o.day) { inside(1, 40, 'room'); FILL.color.setRGB(1, .94, .86); } else { inside(.22, 9, 'room'); hemi.color.setRGB(.5, .6, 1); FILL.color.setRGB(.6, .7, 1); renderer.toneMappingExposure = .78; scene.environmentIntensity = .15; } sh(V(ZIX, 0, 0), 26); }
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1, r = null) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); if (r) o.rotation.set(...r); }); return o; };
// gradas: personajes de verdad sentados en las filas cercanas a la cámara (ang = ángulo del sector, por defecto el de la cámara); el público instanciado se oculta ahí
function stands(L, o = {}) { POST.push(() => { const seats = AR.cr.seats(); const vx = CAMT.x - camera.position.x, vz = CAMT.z - camera.position.z; const ang = Math.atan2(vz, vx); const w = o.w ?? .32, rows = o.rows ?? 4;
  const pick = []; const skip = new Set(); seats.forEach((s, i) => { if (o.clear && Math.hypot(ARX + s[0] - o.clear[0].x, s[2] - o.clear[0].z) < o.clear[1]) { skip.add(i); return; } if (s[4] >= rows) return; let d = Math.atan2(Math.sin(s[3] - ang), Math.cos(s[3] - ang)); if (Math.abs(d) < w) pick.push([i, Math.abs(d) + s[4] * .02]); }); pick.sort((a, b) => a[1] - b[1]);
  const list = (o.list || SCH).filter(c => !c.root.visible); const n = Math.min(list.length, pick.length, o.n ?? 40);
  for (let k = 0; k < n; k++) { const [i] = pick[k]; const [x, y, z, a] = seats[i]; skip.add(i); const c = list[k]; const ry = Math.atan2(-x, -z) + Math.sin(k * 7.1) * .12; const m = typeof o.mode === 'function' ? o.mode(k) : (o.mode ?? 'sit');
    seatGuy(c, ARX + x, y, z, ry, L, k, m, o); }
  AR.cr.set(L.T, o.far ?? (o.mode === 'cheer' ? 'cheer' : o.mode === 'shock' ? 'shock' : o.mode === 'chant' ? 'chant' : 'sit'), skip); }); }
function seatGuy(c, x, y, z, ry, L, i, m, o = {}) { const T = L.T + i * .37, seat = y + 1.2;
  if (m === 'cheer' || m === 'chant' || m === 'stand') { put(c, x, y + .05, z, ry); const j = m === 'chant' ? Math.max(0, Math.sin(L.T * 6.5)) : Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y += (m === 'stand' ? 0 : j * .4);
    actuar(c, 0, [[0, m === 'stand' ? { aLx: .2, aRx: .2, headY: Math.sin(L.T + i) * .2 } : m === 'chant' ? { aRx: 2.6 + j * .3, aRz: .2, aRe: .4, aLx: .4 } : { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }]], { T: L.T }); m === 'stand' ? cara(c, T, { expr: o.expr ?? 'neutral' }) : laughF(c, T); return; }
  sit(c, x, seat, z, ry, L, m === 'shock' ? { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 } : m === 'point' ? { aRx: 1.6, aRe: .1, aLx: .4, lean: -.05 } : m === 'cover' ? { aLx: 2.4, aRx: 2.4, aLz: .3, aRz: .3, aLe: 2.4, aRe: 2.4, headX: .2 } : m === 'laugh' ? { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6, lean: .12 + Math.sin(L.T * 12 + i) * .05 } : { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 });
  if (m === 'shock') cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); else if (m === 'cover') cara(c, T, { expr: 'shock', eyes: 'closed', mouth: 'grimace' }); else if (m === 'laugh') laughF(c, T); else if (m === 'point') cara(c, T, { expr: 'shock', mouth: 'o' }); else cara(c, T, { expr: o.expr ?? 'neutral', mouth: o.mouth }); }
// porcentaje grande dorado (como en el original) con pop
const pct = (txt_, k, y = H * .2, kind = 'gold', sc = 1.5) => badge(kind, txt_, W / 2, y, k, 1, sc);
// el yo dando un toque con el dedo (brazo estirado, índice fuera); k = 0..1 del golpe
const flickP = (k = 1, side = 'R') => side === 'R' ? { aRx: lerp(.6, 1.6, k), aRz: -.05, aRe: lerp(1.4, .05, k), aLx: .2, aLe: .3, lean: -.03 } : { aLx: lerp(.6, 1.6, k), aLz: -.05, aLe: lerp(1.4, .05, k), aRx: .2, aRe: .3, lean: -.03 };
// relajado, manos en los bolsillos, un poco de lado, cara de sueño
const lazyP = { aLx: -.15, aRx: -.15, aLz: .12, aRz: .12, aLe: .5, aRe: .5, headZ: .06, lean: -.02 };
const sleepy = (c, T, ex = {}) => cara(c, T, { expr: 'tired', mouth: 'flat', ...ex });
// estrellitas/chispas doradas alrededor de un punto (impactos con %)
function sparks(p, L, t0 = 0, n = 60, s = 1) { const t = L.lt - t0; if (t < 0 || t > 1) return; const D = new THREE.Object3D(); for (let i = 0; i < n && SPARK.count < 900; i++) { const r = RNG(i * 3 + 1), a = r() * 6.283, b = r() * 3.14, v = (6 + r() * 12) * s; D.position.set(p.x + Math.cos(a) * Math.sin(b) * v * t, p.y + Math.cos(b) * v * t - 6 * t * t, p.z + Math.sin(a) * Math.sin(b) * v * t); D.scale.setScalar((1 - t) * .5 * s); D.updateMatrix(); SPARK.setMatrixAt(SPARK.count++, D.matrix); } SPARK.instanceMatrix.needsUpdate = true; }
// lluvia de monedas que caen y rebotan (física sencilla)
function coins(c, L, t0 = 0, n = 20) { const t = L.lt - t0; if (t < 0) return; COINS.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 5 + 2), a = r() * 6.283, v = 3 + r() * 5; let y = c.y + 6 + r() * 4 - 18 * t * t + 6 * t; if (y < .2) y = .2 + Math.abs(Math.sin(t * 10 + i)) * .5 * Math.max(0, 1.4 - t); m.visible = true; m.position.set(c.x + Math.cos(a) * v * Math.min(t, 1), y, c.z + Math.sin(a) * v * Math.min(t, 1)); m.rotation.set(t * 9 + i, 0, t * 6); }); }
// dragón: colocar y posar
function dra(x, y, z, ry, L, o = {}) { DRA.visible = true; DRA.position.set(x, y, z); DRA.rotation.set(0, ry, 0); DRA.scale.setScalar(o.s ?? 1); DRA.userData.set(L.T, o); return DRA; }
// aliento de fuego desde la boca del dragón (t = segundos desde que empieza)
function breath(L, t0 = 0, o = {}) { const t = L.lt - t0; if (t < 0) return; POST.push(() => { FIRE.userData.stream(DRA.userData.mouth(), o.dir ?? DRA.userData.mouthDir(), t, o); }); }
// ===== A: gancho, pruebas del 1 %, la torre, Falk (0 – 45,7 s) =====
// 1 «In dieser Stadt habe ich immer nur» golpe de zoom sobre el Marktplatz al sol: un balón viene rodando, yo lo paro con UN dedo y sale disparado al cielo
shot(0, 'Z', null, L => { stSet({ c: V(STX, 0, 10) }); put(ich, STX, 0, 6, .15); const k = clamp((L.lt - .95) / .12);
  actuar(ich, L.lt, [[0, lazyP], [.85, flickP(0)], [1.0, flickP(1)]], { T: L.T }); sleepy(ich, L.T); const bx = lerp(STX + 16, STX + .9, clamp(L.lt / 1.0)), by = k > 0 ? 1.1 + k * 40 : 1.1 + Math.abs(Math.sin(L.lt * 9)) * .8;
  show(BALLF, bx, by, 8.4, L.T * 8); for (let i = 0; i < 3; i++) { const c = SCH[i]; put(c, STX + 9 + i * 3.4, 0, 12 - i * 2, -1.9); actuar(c, 0, [[0, i === 0 ? { aRx: 1.2, aRe: .2, lRx: -.6 } : { aLx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: k > 0 ? 'shock' : 'happy', mouth: k > 0 ? 'o' : 'open_smile' }); }
  crowdAt(L, STX, 0, 8, 16, 30, 3, { mode: 'walk', from: 3 }); orb(L.k, V(STX + 2, 3.2, 7), null, [24, .35, .1, 50], [17, .3, .12, 46], easeOut); }, [[.05, 'ball_bounce', .7], [.5, 'ball_bounce', .5], [1.0, 'kick', .9], [1.05, 'whoosh_up', .7]]);
// 2 «1 % meiner Kraft benutzt.» el balón sube por encima de los tejados y se pierde como una estrella; los niños miran arriba. 1 %
shot(1.37, 'W', null, L => { stSet({ c: V(STX, 0, 10) }); const by = 12 + L.lt * 34; show(BALLF, STX + 2, by, -6, L.T * 8); sparks(V(STX + 2, by, -6), L, 0, 24, .6);
  for (let i = 0; i < 4; i++) { const c = SCH[i]; put(c, STX - 4 + i * 3, 0, 14 + (i % 2) * 2, PI + (i - 1.5) * .2); actuar(c, 0, [[0, { headX: -.6, aRx: i % 2 ? 1.8 : .3, aRe: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  put(ich, STX + 3, 0, 10, PI - .3); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([STX + 1, 6, 30, STX + 1, 14, 0, 56], [STX + 1, 6, 29, STX + 1, 22, -4, 56], L.k); pct('1 %', (L.T - 1.37) / .25, H * .2); }, [[.1, 'whoosh_far', .6], [.4, 'twinkle', .6]]);
// 3 «Heute hat mich jemand gezwungen,» la arena al anochecer, focos encendidos: una silueta enorme (el director) de espaldas entre el humo, el suelo agrietado
shot(2.91, 'F', 'slow', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -4, PI); actuar(dir, 0, [[0, { aLx: .1, aRx: .1, aLz: .15, aRz: .15 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); stands(L, { mode: 'shock', n: 26});
  DOF = 0; SMOKE.userData.set(V(ARX, 1.2, -8), .6, L.T, { r: 7, h: 3, a: .3 }); cm([ARX + 3, 4, 14, ARX, 7, -4, 46], [ARX + 2, 4.5, 10, ARX, 7.5, -4, 44], L.k, easeIn); }, [[.1, 'wind_dark', .7], [.6, 'crowd_murmur', .4]]);
// 4 «2 %.» golpe: mi cara de cerca, los ojos se abren, estalla el aura dorada. 2 %
shot(3.95, 'C', 'punch', L => { arSet({ dusk: true, c: V(ARX, 0, 0) }); put(ich, ARX, 1.2, 0, 0); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .3, aRz: .3, aLe: .4, aRe: .4, crouch: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' });
  onFace(ich, 3.6, .2, .4, 40, L.k, 3.2); AURA.userData.set(V(ARX, 1.2, 0), L.T, clamp(L.lt / .15), { cam: camera.position }); TL.color.setRGB(1, .8, .4); TL.intensity = 18; TL.position.copy(hp(ich)).add(V(-2, 3, -3)); pct('2 %', L.lt / .2, H * .2); }, [[0, 'power_up', 1], [.1, 'whoosh_up', .6]]);
// 5 «zu benutzen.» onda expansiva dorada barre la arena: arena levantada, el público se agacha
shot(4.63, 'W', null, L => { arSet({ dusk: true }); put(ich, ARX, 1.2, 0, 0); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .5, aRz: .5, aLe: .3, aRe: .3, crouch: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  AURA.userData.set(V(ARX, 1.2, 0), L.T, 1, { big: true, wave: 12 }); stands(L, { mode: 'cover', n: 30 }); cm([ARX - 14, 5, 22, ARX, 5, 0, 52], [ARX - 16, 6, 26, ARX, 5, 0, 54], L.k); }, [[.05, 'boom_deep', .8], [.3, 'wind_gust', .6]]);
// 6 «Mit 1 % habe ich» la arena de día: yo en el centro con las manos en los bolsillos y cuatro rivales tirados a mi alrededor. 1 %
shot(5.29, 'Z', null, L => { arSet(); put(ich, ARX, 1.2, 0, .1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  [[-4.5, 3, 1.2], [4.2, 4, -1.4], [-3, -4.5, .4], [4.4, -3.5, -2.2]].forEach(([x, z, r], i) => { const c = SCH[10 + i]; lie(c, ARX + x, 1.6, z, r, L, { aLx: .3 + i * .2, aRx: 2.4, lLx: .2, lRx: -.3 }, i % 2 ? .3 : -.3); cara(c, L.T + i, { eyes: 'closed', mouth: 'o', noBlink: true }); });
  stands(L, { mode: 'cheer', n: 28}); orb(L.k, V(ARX, 3, 0), null, [24, .1, .3, 50], [20, .25, .28, 48]); pct('1 %', (L.T - 5.43) / .25, H * .2); }, [[.1, 'crowd_cheer', .5], [.3, 'groan', .6]]);
// 7 «noch nie einen Kampf verloren.» marcador de la arena: SIEGE 147 · NIEDERLAGEN 0
shot(6.47, 'S', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['GLÜCKSPILZ', 'SIEGE 147', 'NIEDERLAGEN 0'], '#ffd23f'); const p = V(ARX + 16, 16, -24);
  cm([p.x - 14, p.y - 2, p.z + 28, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1, p.z + 24, p.x, p.y, p.z, 44], L.k); }, [[.1, 'beep', .6], [.5, 'ding_good', .5]]);
// 8 «Aber ich sehe nie so aus, als» patio: un alumno me pega un puñetazo en la cara; yo ni me muevo, manos en los bolsillos, aburrido
shot(7.72, 'W', null, L => { hoSet({ c: V(HOX - 6, 0, 10) }); put(ich, HOX - 6, 0, 10, .6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const c = SCH[4]; put(c, HOX - 8.8, 0, 11.8, 2.14);
  const hit = clamp((L.lt - .35) / .12); actuar(c, L.lt, [[0, { aRx: 1, aRe: 1.6, lean: -.1 }], [.35, { aRx: 1.6, aRe: .05, lean: .2 }], [.6, { aRx: .3, aRe: 1.8, lean: -.15, aLx: .6 }]], { T: L.T }); cara(c, L.T, { expr: hit >= 1 ? 'shock' : 'angry', mouth: hit >= 1 ? 'grimace' : 'shout' });
  if (hit >= 1) { sweat(c, L.T); } cm([HOX - 2, 5, 25, HOX - 7.2, 4.6, 10.9, 44], [HOX - 2.6, 5, 23, HOX - 7.2, 4.6, 10.9, 42], L.k); }, [[.47, 'punch', .9], [.6, 'ouch', .6]]);
// 9 «würde ich mich anstrengen.» primer plano: mi cara de sueño, bostezo pequeño; la mano del otro sacudiéndose el dolor detrás
shot(8.98, 'C', null, L => { hoSet({ c: V(HOX - 6, 0, 10) }); put(ich, HOX - 6, 0, 10, .6); actuar(ich, 0, [[0, { ...lazyP, headX: -.08 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: L.lt > .4 && L.lt < .8 ? 'o' : 'flat' });
  const c = SCH[4]; put(c, HOX - 9.4, 0, 12.6, 2.3); actuar(c, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 20) * .3, aRe: 1.2, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'cry', mouth: 'grimace' }); onFace(ich, 3.4, .1, .6, 40, L.k, 3.0); }, [[.4, 'yawn', .7], [.8, 'whimper', .4]]);
// 10 «Deshalb nennt mich die ganze Akademie» el castillo de la academia en la colina al atardecer dorado, estandartes, ventanas encendidas
shot(10.02, 'R', null, L => { bgSet({ gold: true }); cm([BGX - 30, 18, 150, BGX, 48, -50, 50], [BGX - 18, 24, 126, BGX, 50, -50, 48], L.k); }, [[.1, 'bells_far', .6], [.5, 'birds', .4]]);
// 11 «nur Glückspilz.» patio: un corro de alumnos me señala riéndose: «GLÜCKSPILZ!»
shot(11.24, 'I', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T, { eyes: 'half' });
  for (let i = 0; i < 6; i++) { const c = SCH[20 + i], a = -1.1 + i * .44; const a2 = PI - 1.0 + i * .4; put(c, HOX + Math.sin(a2) * 8, 0, 20 + Math.cos(a2) * 8, a2 + PI); actuar(c, 0, [[0, i % 2 ? { aRx: 1.6, aRe: .1, lean: .1 } : { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6, lean: .12 + Math.sin(L.T * 12 + i) * .05 }]], { T: L.T }); laughF(c, L.T + i); }
  orb(L.k, V(HOX, 3.4, 18), null, [24, .25, .22, 48], [21, .15, .2, 46]); bubble(SCH[22], 'GLÜCKSPILZ!', (L.lt - .1) / .2); }, [[.1, 'kids_laugh', .7]]);
// 12 «Im Trainingskampf musste ich niesen.» gimnasio: combate en el tapiz verde; mi rival ataca, a mí me pica la nariz
shot(12.12, 'W', null, L => { haSet(); put(ich, HAX - 2, .3, 2, .9); const sn = clamp((L.lt - .9) / .2); actuar(ich, L.lt, [[0, { ...lazyP, headX: -.15 }], [.8, { aLx: .4, aRx: .4, headX: -.35, lean: -.1 }], [1.1, { aLx: .4, aRx: .4, headX: .25, lean: .15 }]], { T: L.T }); cara(ich, L.T, { expr: sn > 0 ? 'tired' : 'confused', eyes: L.lt > .6 ? 'closed' : undefined, mouth: L.lt > .6 && L.lt < 1.05 ? 'o' : 'flat' });
  const c = riese; put(c, HAX + 5, .3, 4.5, -2.1); c.root.scale.setScalar(1.0); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.5, aLe: 1.8, aRe: 1.8, crouch: .1, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', mouth: 'shout' });
  for (let i = 0; i < 6; i++) { const s = SCH[30 + i]; sit(s, HAX - 14 + i * 4.4, 2.1, 22, PI, L, { aLx: .4, aRx: .4 }); cara(s, L.T + i, { expr: 'neutral' }); }
  cm([HAX + 2, 6, 22, HAX + 1.5, 4.5, 3, 46], [HAX + 2, 6, 19, HAX + 1.5, 4.5, 3, 44], L.k); }, [[.1, 'gym_squeak', .6], [.9, 'sniff', .8]]);
// 13 «Mein Gegner flog aus dem Ring.» ¡ACHÍS! la onda del estornudo lanza al rival por encima de los bancos
shot(13.65, 'C', 'punch', L => { haSet(); put(ich, HAX - 2, .3, 2, .9); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, headX: .3, lean: .18 }]], { T: L.T }); cara(ich, L.T, { eyes: 'closed', mouth: 'o', noBlink: true });
  const t = L.lt, c = riese; c.root.scale.setScalar(1.0); put(c, HAX + 5 + t * 14, .3 + 9 * t - 7 * t * t * 1.4, 4.5 + t * 4, -2.1); c.root.rotation.z = -t * 6; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6, lLx: .6, lRx: -.4 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'grimace' });
  dust(V(HAX + 4, 4, 4), L.t0, L.T, 8, .7); for (let i = 0; i < 5; i++) { const s = SCH[30 + i]; sit(s, HAX + 2 + i * 4.4, 2.1, -22, 0, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 }); cara(s, L.T + i, { expr: 'shock', mouth: 'o' }); }
  const rp = riese.root.position; cam([rp.x - 4, 7, rp.z + 24], [rp.x - 3, 4.5, rp.z], 54); }, [[0, 'sneeze', 1], [.1, 'whoosh', .7], [.7, 'crash_wood', .7]]);
// 14 «Glückspilz.» dos alumnos en el banco se miran: «Glückspilz…»
shot(15.22, 'F', null, L => { haSet(); for (let i = 0; i < 2; i++) { const s = SCH[36 + i]; sit(s, HAX - 2 + i * 4, 2.1, 22, PI + (i ? .4 : -.4), L, { aLx: .4, aRx: i ? 1 : .4, aRe: i ? 1.5 : .6 }); cara(s, L.T + i, { expr: 'sus', mouth: i ? 'talk' : 'flat' }); }
  cm([HAX, 6, 13, HAX, 4.5, 22, 42], [HAX + 1, 6, 12, HAX, 4.5, 22, 40], L.k); bubble(SCH[37], 'Glückspilz…', (L.lt - .05) / .2); }, [[.05, 'whisper', .7]]);
// 15 «Ein Feuerball flog auf» un alumno lanza una bola de fuego desde la otra punta del tapiz
shot(15.77, 'W', null, L => { haSet(); const c = SCH[6]; put(c, HAX + 8, .3, -3, -1.3); actuar(c, 0, [[0, { aRx: 1.6, aLx: 1.6, aRe: .1, aLe: .1, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'shout' });
  put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const t = clamp(L.lt / 1.1); POST.push(() => FIRE.userData.ball(V(lerp(HAX + 6, HAX - 1, t), 5.2, lerp(-2.5, .4, t)), 1.3, L.T));
  cm([HAX + 14, 5, 10, HAX + 2, 5, -1, 48], [HAX + 12, 5, 9, HAX, 5, 0, 46], L.k); }, [[0, 'fire_whoosh', .8], [.3, 'fire_crackle', .6]]);
// 16 «mein Gesicht zu.» la bola de fuego a un palmo de mi cara; yo ni parpadeo
shot(16.89, 'C', null, L => { haSet(); put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const h = hp(ich); POST.push(() => FIRE.userData.ball(V(h.x + 2.6 - L.lt * .8, h.y, h.z), 1.1, L.T, { light: 60 }));
  onFace(ich, 4.6, .2, -3.6, 44, L.k, 4.2); }, [[0, 'fire_crackle', .8]]);
// 17 «Ich habe ihn ausgepustet» soplo: la bola se encoge hasta un hilito de humo
shot(17.65, 'Z', null, L => { haSet(); put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, { ...lazyP, headX: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: L.lt > .3 && L.lt < .9 ? 'o' : 'flat' }); const h = hp(ich), k = clamp((L.lt - .35) / .5);
  if (k < 1) POST.push(() => FIRE.userData.ball(V(h.x + 2.2, h.y, h.z), 1.1 * (1 - k), L.T, { light: 60 * (1 - k) })); if (k > 0) SMOKE.userData.set(V(h.x + 2.4, h.y - 1, h.z), .2 + k * .2, L.T, { r: .6, h: 3, s: .08, a: .5 });
  onFace(ich, 4.8, .2, -3.8, 44, L.k, 4.4); }, [[.35, 'blow', .9], [.7, 'fizzle', .7]]);
// 18 «wie eine Geburtstagskerze.» inserto: tarta con una vela que se apaga de un soplo (pequeño humo)
shot(18.69, 'I', null, L => { meSet(); show(CAKE, MEX - 18, 4.5, -10, 0, 1); KERZE.visible = true; KERZE.position.set(MEX - 18, 6.1, -10); KERZE.scale.setScalar(1); const off = L.lt > .45; KERZE.userData.flame.visible = !off; TL.intensity = off ? 0 : 30; TL.position.set(MEX - 18, 8.4, -9);
  if (off) SMOKE.userData.set(V(MEX - 18, 7, -10), .3, L.T, { r: .2, h: 2, s: .05, a: .4 }); cm([MEX - 18, 8.4, -2, MEX - 18, 6.4, -10, 40], [MEX - 18, 8, -3, MEX - 18, 6.4, -10, 38], L.k); }, [[.45, 'blow', .7], [.6, 'party_horn', .4]]);
// 19 «So ein Glückspilz.» los alumnos en las espalderas boquiabiertos
shot(19.98, 'W', null, L => { haSet(); for (let i = 0; i < 5; i++) { const s = SCH[38 + i]; put(s, HAX - 34, 0, -6 + i * 3.2, PI / 2 + (i - 2) * .1); actuar(s, 0, [[0, i % 2 ? GEST.shock : { aRx: 2.2, aRe: 1.5, aLx: .3 }]], { T: L.T }); cara(s, L.T + i, { expr: 'shock', mouth: 'o' }); }
  cm([HAX - 22, 6, 10, HAX - 34, 4.5, 0, 46], [HAX - 21, 6, 8, HAX - 34, 4.5, 0, 44], L.k); bubble(SCH[40], 'So ein Glückspilz!', (L.lt - .1) / .2); }, [[.1, 'crowd_gasp', .6]]);
// 20 «Beim Kraftmesser» el Kraftmesser rojo con su pantalla; fila de alumnos, yo el último bostezando
shot(20.93, 'S', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(Math.min(312, L.lt * 400)); for (let i = 0; i < 3; i++) { const s = SCH[43 + i]; put(s, HAX + 16 - i * 4, 0, -2 + i * 1.6, 1.2); actuar(s, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(s, L.T + i, { expr: 'happy' }); }
  put(riese, HAX + 21, 0, -5.4, PI); riese.root.scale.setScalar(1); actuar(riese, L.lt, [[0, { aRx: 2.4, aRe: 1.4 }], [.3, { aRx: 1.6, aRe: .1, lean: .2 }]], { T: L.T }); cara(riese, L.T, { expr: 'angry', mouth: 'shout' });
  put(ich, HAX + 4, 0, 4, 1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HAX + 8, 9, 22, HAX + 18, 8, -8, 46], [HAX + 10, 9, 20, HAX + 19, 8, -8, 44], L.k); }, [[.3, 'punch', .7], [.4, 'arcade_bell', .7]]);
// 21 «habe ich nur draufgetippt.» primer plano: mi índice toca la almohadilla, apenas
shot(22.04, 'C', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(0); put(ich, HAX + 22, 0, -4.6, PI); const k = clamp((L.lt - .25) / .2); actuar(ich, L.lt, [[0, flickP(0)], [.25, flickP(.7)], [.45, flickP(.75)]], { T: L.T }); sleepy(ich, L.T);
  cm([HAX + 31, 6.6, -5.6, HAX + 21.6, 6, -6.2, 42], [HAX + 30, 6.5, -5.7, HAX + 21.6, 6, -6.2, 40], L.k); }, [[.4, 'tap', .9]]);
// 22 «Die Anzeige ist explodiert.» los números suben a toda velocidad: 999 → ERR, la pantalla revienta en chispas
shot(22.98, 'F', 'punch', L => { haSet({ c: V(HAX + 22, 0, -6) }); const b = clamp((L.lt - .55) / .9); HA.km.userData.set(Math.min(999, L.lt * 2200), b, L.T); sparks(V(HAX + 22, 11, -7.5), L, .55, 70, 1);
  put(ich, HAX + 22, 0, -3.6, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HAX + 22, 8.5, 10, HAX + 22, 9.5, -8, 46], [HAX + 22, 9, 8, HAX + 22, 10, -8, 44], L.k); }, [[.1, 'counter_fast', .8], [.55, 'explosion_small', 1], [.7, 'glass_break', .6]]);
// 23 «Der Lehrer meinte:» el profesor de deportes, silbato al cuello, rascándose la cabeza delante de la máquina humeante
shot(24.5, 'W', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(0, 1.2, L.T); SMOKE.userData.set(V(HAX + 22, 10, -7), .35, L.T, { r: 2, h: 6, s: .3, a: .6 }); put(lehrer, HAX + 18, 0, -3, .5);
  actuar(lehrer, 0, [[0, { aRx: 2.6, aRe: 2, aRz: .3, headZ: .15, aLx: .3 }]], { T: L.T }); cara(lehrer, L.T, { expr: 'confused', mouth: 'flat' }); onBody(lehrer, 13, .4, .1, 42, L.k, 11.5); }, [[.1, 'hmm', .7]]);
// 24 «Wackelkontakt.» encoge los hombros: «WACKELKONTAKT.»
shot(25.32, 'C', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); put(lehrer, HAX + 18, 0, -3, .5); actuar(lehrer, 0, [[0, { aLx: .5, aRx: .5, aLz: .6, aRz: .6, aLe: 1.4, aRe: 1.4, headZ: .1 }]], { T: L.T }); talk(lehrer, L.T, L.t0, L.t1, 'confused');
  onFace(lehrer, 4.4, 0, .5, 42, L.k, 4); bubble(lehrer, 'WACKELKONTAKT.', (L.lt - .05) / .2, 1.6); }, [[.05, 'shrug', .6]]);
// 25 «Wenn 1 % das schafft,» yo me voy con las manos en los bolsillos, detrás la máquina echando humo. 1 %
shot(25.94, 'S', null, L => { haSet({ c: V(HAX + 14, 0, 0) }); HA.km.userData.set(0, 1.2, L.T); SMOKE.userData.set(V(HAX + 22, 10, -7), .4, L.T, { r: 2, h: 6, s: .3, a: .6 }); walk(ich, L, HAX + 18, -2, 2.4, 2.6, 0, 'tired'); ich.root.rotation.y = 2.4; cara(ich, L.T, { expr: 'tired' });
  cm([HAX + 4, 6, 12, HAX + 18, 6, -4, 46], [HAX + 5, 6, 11, HAX + 16, 6, -2, 44], L.k); pct('1 %', (L.T - 26.0) / .25, H * .2); }, [[.1, 'footsteps', .6], [.5, 'smoke_hiss', .4]]);
// 26 «stell dir 100 vor.» zoom lento a mis ojos; 100 % en rojo dorado
shot(27.04, 'Z', 'slow', L => { haSet(); put(ich, HAX, .3, 0, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' }); onFace(ich, 3.6, .2, 0, 40, L.k, 2.6); pct('100 %', (L.T - 27.22) / .25, H * .13, 'red', 1.6); }, [[.1, 'heartbeat', .7]]);
// 27 «Und es gibt einen Grund, warum ich nie mehr benutze.» la plaza de la ciudad: la cámara sube hacia la torre de la iglesia, torcida
shot(27.7, 'R', 'slow', L => { stSet({ gold: true, c: V(STX - 30, 0, -60) }); crowdAt(L, STX - 10, -40, 10, 6, 22, 7, { mode: 'walk' }); cm([STX + 30, 5, -38, STX - 46, 36, -58, 50], [STX + 18, 10, -44, STX - 46, 56, -58, 46], L.k); }, [[.2, 'bells_far', .5]]);
// 28 «Mit 5 Jahren war ich einmal richtig wütend.» recuerdo (sepia): yo con 5 años en la plaza, mi helado en el suelo, rabia
shot(29.84, 'B', null, L => { stSet({ c: V(STX, 0, 0) }); grade.uniforms.sepia.value = .7; put(klein, STX, 0, 0, .2); actuar(klein, 0, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, aLe: 1.6, aRe: 1.6, crouch: .05, headX: .1 }]], { T: L.T }); cara(klein, L.T, { expr: 'angry', mouth: 'shout' }); tears(klein, L.T);
  show(ICE, STX + 2.2, .25, .6, .4, .8); onBody(klein, 14, .35, .08, 42, L.k, 13, null, 3.2); badge('tag', '5 JAHRE', W / 2, H * .15, (L.lt - .1) / .25); }, [[.1, 'kid_cry', .6]]);
// 29 «Ich habe mit dem Fuß aufgestampft.» el piececito pisa fuerte: los adoquines se rajan en círculo, polvo
shot(32.16, 'C', 'punch', L => { stSet({ c: V(STX, 0, 0) }); grade.uniforms.sepia.value = .7; put(klein, STX, 0, 0, .2); const k = clamp((L.lt - .6) / .1); actuar(klein, L.lt, [[0, { lRx: -1.2, lRk: 1.4, aLx: .6, aRx: .6, lean: -.05 }], [.6, { lRx: 0, lRk: 0, aLx: .3, aRx: .3, crouch: .12 }]], { T: L.T }); cara(klein, L.T, { expr: 'angry', mouth: 'shout' });
  if (k > 0) { AURA.userData.set(V(STX, 0, 0), L.T, .25, { wave: 8, s: .5, cam: camera.position }); dust(V(STX, 0, 0), L.t0 + .6, L.T, 8, .5); } cm([STX + 4, 2, 6, STX, 1, 0, 44], [STX + 3.5, 1.8, 5.4, STX, 1, 0, 42], L.k); }, [[.6, 'stomp', 1], [.65, 'rumble', .8]]);
// 30 «Mit 3 %.» toda la plaza tiembla: gente que cae, palomas que salen volando. 3 %
shot(33.78, 'W', null, L => { stSet(); grade.uniforms.sepia.value = .7; SHAKE = .8; crowdAt(L, STX, 0, 12, 8, 26, 9, { mode: 'shock' }); put(klein, STX, 0, 0, .2); actuar(klein, 0, [[0, { aLx: .3, aRx: .3, crouch: .1 }]], { T: L.T }); cara(klein, L.T, { expr: 'shock', mouth: 'o' });
  cm([STX + 18, 14, 34, STX, 4, -6, 52], [STX + 20, 15, 38, STX, 4, -6, 54], L.k); pct('3 %', (L.T - 33.88) / .25, H * .2); }, [[0, 'earthquake', .9], [.3, 'crowd_scream', .5]]);
// 31 «Seitdem steht der Kirchturm» la torre de la iglesia se inclina crujiendo (sepia que se va)
shot(34.69, 'Z', null, L => { stSet({ c: V(STX - 46, 0, -58) }); grade.uniforms.sepia.value = .7 * (1 - L.k); KIRCHE.userData.tilt(lerp(0, .12, easeOut(clamp(L.lt / .6)))); cm([STX + 24, 8, -40, STX - 46, 44, -58, 52], [STX + 22, 8, -42, STX - 46, 44, -58, 50], L.k); }, [[0, 'creak_big', 1], [.4, 'rubble', .6]]);
// 32 «unserer Stadt schief.» hoy: turistas haciendo fotos a la torre torcida; yo paso por delante mirando al suelo
shot(35.85, 'S', null, L => { stSet({ c: V(STX - 30, 0, -70) }); for (let i = 0; i < 4; i++) { const c = SCH[46 + i]; put(c, STX - 14, 0, -66 + i * 3.4 + (i % 2), -PI / 2 + (i - 1.5) * .15); actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: 1.3, aRe: 1.3, headX: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  walk(ich, L, STX - 6, -50, PI, 2, 0, 'worried'); cm([STX + 10, 5, -48, STX - 30, 22, -58, 50], [STX + 9, 5, -49, STX - 32, 24, -58, 50], L.k); }, [[.1, 'camera_shutter', .7], [.6, 'camera_shutter', .5]]);
// 33 «Deshalb will ich nur eins:» yo ante la puerta del castillo, mirando arriba
shot(36.76, 'W', null, L => { bgSet({ c: V(BGX, 25, -30) }); put(ich, BGX + 2, 25.8, -26, PI + .2); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: -.35 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm' }); cm([BGX + 8, 30, -12, BGX, 36, -40, 50], [BGX + 7, 31, -13, BGX, 37, -40, 48], L.k); }, [[.1, 'birds', .5]]);
// 34 «meinen Abschluss machen,» en el patio, con toga imaginada: me sueño con el diploma en la mano y confeti
shot(37.69, 'I', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aRx: 2.4, aRe: .4, aLx: .3 }]], { T: L.T }); grin(ich, L.T); inHand(ROLLE, ich, 'R', [0, .2, 0], 1.3); confetti(V(HOX, 4, 20), L.t0, L.T, 60, .8); onBody(ich, 18, .2, .04, 42, L.k, 16.5); badge('gold', 'ABSCHLUSS', W / 2, H * .15, (L.lt - .1) / .25); }, [[.1, 'fanfare_small', .6], [.3, 'confetti', .5]]);
// 35 «ohne etwas kaputt zu machen.» choco la mano con un compañero muy suave… y él da tres vueltas
shot(38.67, 'C', null, L => { hoSet({ c: V(HOX + 4, 0, 20) }); put(ich, HOX + 2, 0, 20, 1.3); actuar(ich, L.lt, [[0, { aRx: 1.8, aRe: .5 }], [.2, { aRx: 1.6, aRe: .3, aRz: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' }); const c = SCH[24]; const sp = clamp((L.lt - .2) / .7);
  put(c, HOX + 6.4, 0, 20.4, -1.6 + easeOut(sp) * 18.8); actuar(c, 0, [[0, { aLx: 2, aLe: .4, aRx: .9, aRz: .8, lean: -.05 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cm([HOX + 4.2, 5, 36, HOX + 4.2, 4.2, 20, 44], [HOX + 4.2, 5, 34, HOX + 4.2, 4.2, 20, 42], L.k); }, [[.2, 'clap_hand', .8], [.3, 'spin', .7]]);
// 36 «Aber Falk,» Falk entra en el patio a cámara lenta con su chaqueta de campeón, dos seguidores detrás
shot(39.73, 'F', 'punch', L => { hoSet({ gold: true, c: V(HOX, 0, 0) }); walk(falk, L, HOX, -10, 0, 2.4, 0, 'smug'); grin(falk, L.T); for (let i = 0; i < 2; i++) { walk(SCH[26 + i], L, HOX + (i ? 4 : -4), -14, 0, 2.4, i + 1, 'smug'); }
  cm([HOX + 2, 3.5, 6, HOX, 5, -8, 44], [HOX + 1.5, 3.6, 7.5, HOX, 5.2, -6, 44], L.k); badge('tag', 'FALK', W / 2, H * .2, (L.lt - .1) / .25); }, [[0, 'impact', .6], [.1, 'bass_drop', .6]]);
// 37 «der Sohn des Direktors,» el director en su palco, quieto, mirando hacia abajo
shot(40.38, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; sit(dir, p.x, p.y + 1.4, p.z, 0, L, { aLx: .7, aRx: .7, aLe: 1.3, aRe: 1.3 }); cara(dir, L.T, { expr: 'neutral' }); cm([p.x + 3, p.y + 5, p.z + 22, p.x, p.y + 5.5, p.z, 42], [p.x + 2.4, p.y + 5.2, p.z + 19, p.x, p.y + 5.5, p.z, 40], L.k); }, [[.1, 'low_drone', .6]]);
// 38 «will mich rauswerfen lassen.» Falk me señala la salida del castillo; yo con la mochila
shot(41.28, 'W', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(falk, HOX + 3, 0, 19, -.9); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.5, aRe: .1, aLx: .3 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug'); put(ich, HOX - 2.5, 0, 22, 1.1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  orb(L.k, V(HOX, 3.4, 20.5), null, [20, .1, .14, 44], [17.5, .05, .14, 42]); bubble(falk, 'RAUS!', (L.lt - .2) / .2); }, [[.2, 'scoff', .7]]);
// 39 «Er ist ungeschlagen.» Falk levanta un trofeo dorado en la arena; vítores. UNGESCHLAGEN
shot(42.32, 'Z', null, L => { arSet(); put(falk, ARX, 1.2, 0, 0); actuar(falk, 0, [[0, { aRx: 2.9, aRe: .2, aRz: .1, aLx: .3, aLz: .2 }]], { T: L.T }); grin(falk, L.T); inHand(POKAL, falk, 'R', [0, .6, 0], 1); confetti(V(ARX, 4, 0), L.t0, L.T, 60, .8);
  stands(L, { mode: 'cheer', n: 30 }); onBody(falk, 16, .2, .2, 44, L.k, 14); badge('gold', 'UNGESCHLAGEN', W / 2, H * .2, (L.lt - .1) / .25); }, [[.1, 'crowd_cheer', .6], [.3, 'confetti', .5]]);
// 40 «Seine Kraft ist ein Feuerdrache,» el Feuerdrache surge detrás de Falk entre llamas, abre las alas: zoom lento
shot(43.28, 'C', 'slow', L => { arSet({ dusk: false }); const r = easeOut(clamp(L.lt / 1.1)); dra(ARX, 1.2, -10, 0, L, { s: .55, rise: -6 + r * 6, jaw: .5, pitch: 0, spread: .4 + r * .6, flap: .3 }); put(falk, ARX, 1.2, 6, 0); actuar(falk, 0, [[0, { aLx: .5, aRx: .5, aLz: .6, aRz: .6, aLe: .3, aRe: .3 }]], { T: L.T }); grin(falk, L.T);
  stands(L, { mode: 'shock', n: 24}); cm([ARX - 26, 7, 18, ARX - 2, 11, -4, 56], [ARX - 23, 7, 16, ARX - 2, 11.5, -4, 54], L.k, easeIn); }, [[.1, 'dragon_roar', 1], [.4, 'fire_whoosh', .7]]);
// 41 «so groß wie ein Bus.» el dragón junto al autobús escolar amarillo: más grande que él
shot(44.6, 'W', null, L => { stSet({ gold: true, c: V(STX, 0, 0) }); show(BUS, STX - 14, 0, 4, .05, 1); dra(STX + 14, 0, 0, -.25, L, { s: .55, jaw: .3, pitch: .2 }); crowdAt(L, STX, 20, 8, 4, 12, 11, { mode: 'shock' }); cm([STX + 2, 9, 54, STX + 4, 11, 0, 64], [STX + 3, 9, 52, STX + 4, 11, 0, 62], L.k); }, [[.1, 'bus_horn', .6], [.4, 'dragon_growl', .7]]);
// ===== B: la Mensa, la hermana y el cartel, la apuesta, las cuotas, la noche del celo (45,7 – 83,4 s) =====
// 42 «Jeden Tag in der Mensa» la Mensa llena: lámparas de anillo, yo cruzando con mi bandeja entre las mesas
shot(45.7, 'S', null, L => { meSet({ c: V(MEX, 0, 0) }); walk(ich, L, MEX - 6, -1, 1.57, 2.2, 0, 'tired'); actuar(ich, 0, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.4, aRe: 1.4 }]], { T: L.T }); inHand(TRAY, ich, 'R', [-.9, .2, .7], 1, [0, PI / 2, 0]);
  crowdAt(L, MEX - 18, -10, 10, 3, 5, 3, { mode: 'sitb', seat: 2.6, full: true }); crowdAt(L, MEX + 18, -10, 8, 3, 5, 5, { mode: 'sitb', seat: 2.6, full: true, from: 10 }); const hx = ich.root.position.x; cam([hx - 3, 7.5, 9.5], [hx + .5, 4.2, -1], 48); }, [[.1, 'cafeteria', .6], [.5, 'footsteps', .5]]);
// 43 «schlägt er mir das Tablett» Falk le da un manotazo a la bandeja: la comida sale volando
shot(46.58, 'C', 'punch', L => { meSet({ c: V(MEX, 0, 0) }); put(ich, MEX, 0, 0, 1.57); actuar(ich, 0, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' }); put(falk, MEX + 4.2, 0, .6, -1.5);
  actuar(falk, L.lt, [[0, { aRx: 1.2, aRz: -.6, aRe: 1.2 }], [.12, { aRx: 1.4, aRz: .5, aRe: .2, lean: .1 }]], { T: L.T }); grin(falk, L.T); const k = clamp(L.lt / .8); show(TRAY, MEX + 1.8 + k * 2, 4.6 + k * 4 - k * k * 6, .2, 0); TRAY.rotation.set(k * 4, PI / 2, k * 2); TRAY.userData.spill(k);
  cm([MEX + 2, 6, 14, MEX + 2, 5, .3, 44], [MEX + 2, 6, 12.5, MEX + 2, 5, .3, 42], L.k); }, [[0, 'slap', 1], [.2, 'tray_clatter', .9]]);
// 44 «aus der Hand.» la bandeja cae al suelo, patatas y la manzana rodando
shot(47.4, 'F', null, L => { meSet({ c: V(MEX, 0, 0) }); show(TRAY, MEX + 2.2, .15, -.4, .4); TRAY.userData.spill(.6 + L.k * .4); put(ich, MEX - 1, 0, -1, 1.57); actuar(ich, 0, [[0, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' });
  cm([MEX + 1.2, 3.4, 5.6, MEX + 2.2, .6, -.4, 46], [MEX + 1.3, 3.2, 5.0, MEX + 2.2, .6, -.4, 44], L.k); }, [[.05, 'plate_break', .8], [.4, 'apple_roll', .5]]);
// 45 «„Heb's auf, Glückspilz.“» Falk de cerca, sonrisa torcida, señala al suelo
shot(48.04, 'Z', null, L => { meSet({ c: V(MEX, 0, 0) }); put(falk, MEX + 4.2, 0, .6, -1.5); actuar(falk, 0, [[0, { aRx: 1.4, aRz: .2, aRe: .2, headX: .15, lean: .05 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug');
  for (let i = 0; i < 2; i++) { const c = SCH[26 + i]; put(c, MEX + 7, 0, -2 + i * 4.4, -1.6); actuar(c, 0, [[0, { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6 }]], { T: L.T }); laughF(c, L.T + i); } onFace(falk, 4.4, .1, .4, 42, L.k, 4); bubble(falk, "HEB'S AUF!", (L.lt - .1) / .2, 1.8); }, [[.1, 'snicker', .7]]);
// 46 «Und ich hebe es auf.» yo me agacho y recojo las patatas, tranquilo
shot(49.42, 'W', null, L => { meSet({ c: V(MEX, 0, 0) }); show(TRAY, MEX + 1.8, .15, 1.2, .4); TRAY.userData.spill(L.k * .5); put(ich, MEX, 0, 0, 1.57); actuar(ich, 0, [[0, { crouch: .45, lean: .45, aRx: 1.2, aRe: .4, aLx: .8, headX: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' });
  onBody(ich, 13, .7, .2, 42, L.k, 11.5, .8, 2.2); }, [[.2, 'pickup', .7]]);
// 47 «Jeden Tag.» la misma escena otro día (luz de mañana fría): bandeja volando otra vez
shot(50.43, 'R', null, L => { meSet({ c: V(MEX + 22, 0, -1), h: .7 }); FILL.color.setRGB(.8, .88, 1); put(ich, MEX + 24, 0, -1, -PI / 2); actuar(ich, 0, [[0, { aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' }); const k = clamp(L.lt / .5);
  show(TRAY2, MEX + 22 - k * 1.5, 4.6 + k * 3 - k * k * 6.6, -1, 0); TRAY2.rotation.set(k * 5, PI / 2, k * 2); TRAY2.userData.spill(k); put(falk, MEX + 20, 0, -2, 1.2); actuar(falk, 0, [[0, { aRx: 1.4, aRz: .5, aRe: .2 }]], { T: L.T }); grin(falk, L.T);
  cm([MEX + 21, 9.5, 13, MEX + 22, 4.4, -1, 48], [MEX + 21.5, 9.5, 12, MEX + 22, 4.4, -1, 46], L.k); badge('tag', 'JEDEN TAG', W / 2, H * .17, (L.lt - .05) / .2); }, [[.05, 'slap', .8], [.25, 'tray_clatter', .7]]);
// 48 «Denn sein Vater hat noch nie» el director en su palco con los brazos cruzados, mirada fría
shot(51.13, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' });
  onBody(dir, 13, 0, .08, 42, L.k, 11.5); }, [[.1, 'low_drone', .5]]);
// 49 «für ihn geklatscht.» Falk en la arena con el trofeo mira arriba buscando un aplauso; el palco quieto al fondo
shot(52.13, 'W', null, L => { arSet(); put(falk, ARX, 1.2, -8, PI); actuar(falk, 0, [[0, { aRx: 1.4, aRe: .6, headX: -.35 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad', mouth: 'flat' }); inHand(POKAL, falk, 'R', [0, .3, .2], 1);
  cm([ARX + 1.5, 6.5, 4, ARX, 14, -46, 50], [ARX + 1.5, 6.5, 3, ARX, 15, -46, 48], L.k); }, [[.1, 'crowd_far', .4]]);
// 50 «Also lässt er es an mir aus.» en el pasillo de arcadas Falk me tira la mochila al suelo de una patada
shot(52.86, 'C', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(falk, HOX - 1.8, 0, 20, 1.2); const k = clamp((L.lt - .2) / .5); actuar(falk, L.lt, [[0, { lRx: 0 }], [.2, { lRx: -1.4, lRk: .2, aLx: .6, aRx: -.4, lean: -.1 }]], { T: L.T }); grin(falk, L.T);
  show(BAG, HOX - .2 + k * 5, .9 + k * 3 - k * k * 3, 21, k * 4); BAG.rotation.set(0, k * 2, k * 4); put(ich, HOX + 2.4, 0, 18.6, -1.5); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HOX + .3, 5.5, 41, HOX + .3, 3.6, 20, 46], [HOX + .6, 5.5, 39, HOX + .3, 3.6, 20, 44], L.k); }, [[.25, 'kick', .8], [.6, 'bag_drop', .6]]);
// 51 «Meine kleine Schwester hat mir ein Plakat» el cuarto de mi hermana: tumbada en el suelo pintando el cartel con rotuladores
shot(53.85, 'I', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('ok');
  put(schw, sx + .4, 0, sz - 3.2, 0); actuar(schw, 0, [[0, { crouch: .55, lean: .55, aRx: 1.4 + Math.sin(L.T * 8) * .15, aRe: .5, aLx: .9, aLe: .8, headX: .35 }]], { T: L.T }); cara(schw, L.T, { expr: 'happy', mouth: 'smile' });
  cm([sx + 4, 8, sz + 8, sx, 1.5, sz - 1, 46], [sx + 3.5, 7.4, sz + 7, sx, 1.5, sz - 1, 44], L.k); }, [[.1, 'marker_squeak', .8], [.5, 'kid_hum', .4]]);
// 52 «für das Turnier der Akademie gemalt.» desde arriba: el cartel «LOS BRUDA!», rotuladores de colores alrededor
shot(55.5, 'Z', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('ok');
  cm([sx, 9, sz + 2.4, sx, 0, sz, 42], [sx, 7.6, sz + 2.1, sx, 0, sz, 42], L.k); }, [[.1, 'marker_squeak', .7]]);
// 53 «Die Stifte hat sie von ihrem Taschengeld gekauft.» ella vacía su hucha de cerdito: monedas rebotando sobre el escritorio
shot(56.94, 'W', null, L => { ziSet({ day: true }); put(schw, ZIX, 0, 1, 0); actuar(schw, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: .9, aRe: .9, headX: .35, crouch: .2 }]], { T: L.T }); cara(schw, L.T, { expr: 'happy', mouth: 'open_smile' }); coins(V(ZIX, -1, 3.2), L, .05, 14);
  cm([ZIX + 1, 5.5, 10.5, ZIX, 2.4, 2, 44], [ZIX + 1, 5.3, 10, ZIX, 2.4, 2, 42], L.k); }, [[.1, 'coins_pour', .9]]);
// 54 «Sie hat Bruder falsch geschrieben.» el cartel de cerca: «BRUDA!» con un círculo rojo
shot(58.84, 'S', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); cm([sx - .4, 5, sz + 1.8, sx - .4, 0, sz + .1, 42], [sx - .4, 4.6, sz + 1.6, sx - .4, 0, sz + .1, 42], L.k);
  const k = clamp((L.lt - .2) / .4); FX2D.push(c => { c.save(); c.strokeStyle = '#ff2a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.ellipse(W / 2, H * .46, W * .42, H * .1, -.05, 0, 6.283 * k); c.stroke(); c.restore(); }); }, [[.2, 'marker_circle', .8]]);
// 55 «Sie ist 6.» ella con el diente que le falta, enseñando seis dedos. 6
shot(60.19, 'C', null, L => { ziSet({ day: true }); put(schw, ZIX, 0, 4, 0); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .4, aRz: .4, aLe: .3, aRe: .3 }]], { T: L.T }); grin(schw, L.T); onBody(schw, 10, 0, .06, 42, L.k, 9.2, null, 4.4); pct('6', (L.T - 60.45) / .2, H * .13); }, [[.2, 'pop', .7]]);
// 56 «Sie ist die Einzige,» en el patio me abraza la pierna; yo, por primera vez, sonrío
shot(60.97, 'W', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aLx: .4, aLz: -.3, aLe: 1, headX: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm', mouth: 'smile' }); put(schw, HOX - .4, 0, 21.6, PI - .2); actuar(schw, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.6, aRz: -.6, aLe: 1.2, aRe: 1.2, headX: -.4 }]], { T: L.T }); grin(schw, L.T, { eyes: 'closed' });
  onBody(ich, 13, .5, .1, 42, L.k, 11.5); }, [[.1, 'aww', .4]]);
// 57 «die mich nie Glückspilz nennt.» primer plano de los dos, ella me mira hacia arriba con su cartel
shot(62.05, 'C', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aLx: .4, aLz: -.3, aLe: 1, headX: .35 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm', mouth: 'smile' }); put(schw, HOX - .4, 0, 22.4, PI - .2); actuar(schw, 0, [[0, { aRx: 2.6, aRe: .3, headX: -.45 }]], { T: L.T }); grin(schw, L.T);
  inHand(SIGN, schw, 'R', [0, 2.6, 0], .55, [0, PI - .2, 0]); cm([HOX + 5, 5, 31, HOX - .2, 4, 21, 44], [HOX + 4.5, 5, 30, HOX - .2, 4, 21, 42], L.k); }, [[.1, 'heart_soft', .5]]);
// 58 «Falk hat ihr Plakat» ella enseña orgullosa el cartel; Falk se lo arranca de las manos
shot(63.26, 'F', null, L => { hoSet({ c: V(HOX + 2, 0, 20) }); put(schw, HOX, 0, 22, .8); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLe: .4, aRe: .4 }]], { T: L.T }); cara(schw, L.T, { expr: L.lt > .5 ? 'shock' : 'happy', mouth: L.lt > .5 ? 'o' : 'open_smile' }); put(falk, HOX + 4, 0, 23.6, -2.1);
  actuar(falk, L.lt, [[0, { aRx: .4 }], [.45, { aRx: 1.8, aLx: 1.8, aRe: .3, aLe: .3, lean: .1 }]], { T: L.T }); grin(falk, L.T); const g2 = L.lt > .55; show(SIGN, g2 ? HOX + 2.8 : HOX + 1.4, 5.4, g2 ? 23.4 : 23, 0, .55);
  cm([HOX + 2, 5, 37, HOX + 2, 4, 22.6, 44], [HOX + 2, 5, 35, HOX + 2, 4, 22.6, 42], L.k); }, [[.5, 'paper_grab', .8]]);
// 59 «vor ihren Augen zerrissen.» ¡RAS! el cartel se parte en dos delante de su cara
shot(64.12, 'C', 'punch', L => { hoSet({ c: V(HOX + 2, 0, 20) }); put(falk, HOX + 4, 0, 23.6, -2.1); const k = clamp((L.lt - .15) / .4); actuar(falk, 0, [[0, { aRx: 1.8, aLx: 1.8, aRz: -k * .8, aLz: -k * .8, aRe: .3, aLe: .3 }]], { T: L.T }); grin(falk, L.T);
  show(SIGN, HOX + 2.6, 5.4, 22.8, 0, .55); SIGN.userData.mode('torn', k); put(schw, HOX, 0, 22, .8); actuar(schw, 0, [[0, GEST.shock]], { T: L.T }); cara(schw, L.T, { expr: 'shock', mouth: 'o' });
  cm([HOX - 2, 4.6, 28, HOX + 2.4, 4.8, 23, 42], [HOX - 1.8, 4.6, 27.4, HOX + 2.4, 4.8, 23, 40], L.k); }, [[.2, 'paper_rip', 1]]);
// 60 «Sie hat erst geweint,» ella quieta con los dos trozos en las manos, el labio temblando; Falk se aleja riendo al fondo
shot(65.21, 'B', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(schw, HOX, 0, 22, 0); actuar(schw, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: 1.2, aRe: 1.2, headX: .25 }]], { T: L.T }); cara(schw, L.T, { expr: 'sad', mouth: Math.sin(L.T * 30) > 0 ? 'grimace' : 'flat' });
  show(SIGN, HOX, 1.2, 23.6, 0, .4); SIGN.userData.mode('torn', .5); walk(falk, L, HOX + 5, 18, PI - .3, 2.6, 0, 'smug'); laughF(falk, L.T); onBody(schw, 10, .1, .12, 42, L.k, 9, null, 3.4); }, [[.2, 'sniff', .6]]);
// 61 «als er weg war.» ella sola en el patio enorme, lágrimas, los trozos en el suelo; la cámara se aleja (triste)
shot(66.05, 'B', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(schw, HOX, 0, 22, 0); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .2, aRz: .2, aLe: 2.2, aRe: 2.2, headX: .4, crouch: .1 }]], { T: L.T }); cara(schw, L.T, { expr: 'cry', mouth: 'grimace' }); tears(schw, L.T);
  show(SIGN, HOX + 1.6, .1, 23.8, 0, .5); SIGN.rotation.set(-PI / 2, 0, .3); SIGN.userData.mode('torn', .6); cm([HOX + 2, 5, 32, HOX, 3, 22, 42], [HOX + 3, 9, 40, HOX, 3, 22, 46], L.k); }, [[.1, 'cry_soft', .7], [.4, 'wind_soft', .4]]);
// 62 «Das war sein größter Fehler.» zoom lento a mis ojos, que se entrecierran
shot(66.89, 'Z', 'slow', L => { hoSet({ c: V(HOX, 0, 10) }); put(ich, HOX, 0, 10, 0); actuar(ich, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', eyes: 'squint', mouth: 'flat' }); grade.uniforms.sat.value = .9; onFace(ich, 4, .1, 0, 40, L.k, 2.8); }, [[.1, 'heartbeat', .8]]);
// 63 «Denn dann hat er eine Wette gemacht.» Falk subido a una mesa de la Mensa, señalándome
shot(68.0, 'W', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.4, aRe: .1, aLx: .3, aLz: .3 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug');
  crowdAt(L, MEX - 18, -10, 12, 6, 12, 4, { mode: 'idle', face: V(MEX - 18, 6, -10), expr: 'shock' }); cm([MEX - 10, 5, 8, MEX - 18, 8, -10, 50], [MEX - 11, 5, 6, MEX - 18, 8, -10, 48], L.k); }, [[.1, 'crowd_murmur', .5], [.3, 'table_step', .6]]);
// 64 «So laut, dass die ganze Akademie es hörte.» el castillo: el grito resuena, salen pájaros de las torres, ventanas que se abren
shot(69.47, 'R', null, L => { bgSet({ gold: true }); BIRDSON = 1; cm([BGX + 40, 30, 90, BGX, 50, -50, 52], [BGX + 34, 34, 82, BGX, 52, -50, 50], L.k); badge('q', '!!!', W / 2, H * .22, (L.lt - .1) / .25); }, [[.1, 'shout_echo', .7], [.3, 'birds_flap', .7]]);
// 65 «„Verlierst du morgen, verlässt du die Schule.“» Falk de cerca, me señala con el dedo
shot(71.39, 'C', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.7, aRz: -.1, aRe: .05, headX: .1 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'angry'); onFace(falk, 4.4, -.4, .4, 42, L.k, 4); bubble(falk, 'VERLIERST DU → RAUS!', (L.lt - .1) / .2, 1.8); }, [[.1, 'whoosh_soft', .5]]);
// 66 «„Und wenn ich gewinne?“» yo, tranquilo, las manos en los bolsillos
shot(73.4, 'S', null, L => { meSet({ c: V(MEX - 18, 0, -2) }); put(ich, MEX - 18, 0, -1, PI + .3); actuar(ich, 0, [[0, { ...lazyP, headX: -.15 }]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'tired'); onFace(ich, 4.4, .2, -.4, 42, L.k, 4); bubble(ich, 'Und wenn ich gewinne?', (L.lt - .05) / .2, 1.6); }, [[.05, 'hmm', .4]]);
// 67 «„Dann trage ich dir ein Jahr lang die Tasche.“» Falk se ríe y sujeta mi mochila con dos dedos. 1 JAHR
shot(74.23, 'W', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .7, aLe: 1.6, lean: .12 }]], { T: L.T }); laughF(falk, L.T); inHand(BAG, falk, 'R', [0, -1.4, .2], .9);
  onBody(falk, 14, .3, .05, 44, L.k, 12.5, null, 3.4); badge('gold', '1 JAHR', W / 2, H * .17, (L.T - 75.03) / .25); }, [[.1, 'laugh_evil', .6]]);
// 68 «Alle lachten.» toda la Mensa riéndose, señalándome
shot(75.9, 'I', null, L => { meSet({ c: V(MEX, 0, 0) }); crowdAt(L, MEX - 4, 0, 16, 5, 16, 8, { mode: i => i % 2 ? 'point' : 'cheer', face: V(MEX - 18, 4, -2) }); POST.push(() => SCH.filter(c => c.root.visible).forEach((c, i) => laughF(c, L.T + i))); cm([MEX - 16, 7, -2, MEX - 2, 4.5, 0, 52], [MEX - 15, 7, -3, MEX - 2, 4.5, 0, 50], L.k); }, [[.05, 'crowd_laugh', .8]]);
// 69 «Am Schwarzen Brett hingen sofort die Wettquoten.» el tablón del patio con un corro de alumnos delante
shot(76.69, 'S', null, L => { hoSet({ c: V(HOX - 24, 0, 14) }); for (let i = 0; i < 5; i++) { const c = SCH[i + 30]; put(c, HOX - 23 + (i % 2) * 2.4, 0, 9 + i * 2.4, -PI / 2 + (i - 2) * .12); actuar(c, 0, [[0, i % 2 ? { aRx: 1.7, aRe: .1 } : { headY: Math.sin(L.T + i) * .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  cm([HOX - 12, 8, 3.5, HOX - 27, 6.5, 13, 48], [HOX - 12.5, 8, 4, HOX - 27, 6.5, 13, 46], L.k); }, [[.1, 'paper_pin', .7], [.4, 'kids_chatter', .5]]);
// 70 «Falk gegen mich: 1 zu 50.» el papel de las cuotas de cerca: FALK 1 : 50 GLÜCKSPILZ
shot(78.47, 'Z', null, L => { hoSet({ c: V(HOX - 24, 0, 14) }); const p = HO.SBP; cm([p.x + 8, p.y + .2, p.z - 4.6, p.x, p.y, p.z, 42], [p.x + 7, p.y + .2, p.z - 4, p.x, p.y, p.z, 40], L.k); pct('1 : 50', (L.T - 79.06) / .25, H * .15, 'red', 1.4); }, [[.6, 'cash_register', .7]]);
// 71 «In der Nacht hörte ich durch die Wand,» de noche: yo en la cama con los ojos abiertos mirando la pared
shot(79.89, 'B', null, L => { ziSet(); lie(ich, ZIX - 8, 3.6, -7, PI, L, { aLx: .2, aRx: .2, aLz: .2, aRz: .2 }); cara(ich, L.T, { expr: 'neutral', eyes: 'side_l', noBlink: true }); TL.color.setRGB(.55, .65, 1); TL.intensity = 22; TL.position.set(ZIX - 4, 9, -10);
  cm([ZIX - 1, 8, 6, ZIX - 8, 3.6, -6, 44], [ZIX - 2, 7.6, 4.6, ZIX - 8, 3.6, -6, 42], L.k); }, [[.1, 'night_crickets', .5], [.6, 'clock_tick', .5]]);
// 72 «wie meine Schwester Klebeband abriss.» la pared del cuarto; detrás, el ruido: RRRITSCH
shot(81.35, 'F', null, L => { ziSet(); lie(ich, ZIX - 8, 3.6, -7, PI, L, { aLx: .2, aRx: .2 }); cara(ich, L.T, { expr: 'confused', eyes: 'side_l', noBlink: true }); TL.color.setRGB(1, .86, .6); TL.intensity = 10; TL.position.set(ZIX - 15, 2, -2);
  cm([ZIX + 4, 6, 4, ZIX - 15.5, 6, -3, 46], [ZIX + 3, 6, 3, ZIX - 15.5, 6, -3, 44], L.k); badge('q', 'RRRITSCH', W / 2, H * .3, (L.lt - .1) / .2); }, [[.1, 'tape_rip', 1], [.5, 'tape_rip', .8]]);
// 73 «Stundenlang.» el reloj de la mesilla: 23:58 → 03:12
shot(82.86, 'R', null, L => { ziSet(); show(TAFEL, ZIX + 8, 5.6, -10, 0, .22); const m = Math.floor(lerp(23 * 60 + 58, 27 * 60 + 12, easeOut(L.k))); tafel(['', String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')], '#ff3a3a');
  cm([ZIX + 8, 6, -1.4, ZIX + 8, 5.6, -10, 40], [ZIX + 8, 6, -1.8, ZIX + 8, 5.6, -10, 40], L.k); }, [[.05, 'clock_tick_fast', .7]]);
// ===== C: el torneo — ronda 1, ronda 2, la ronda de Falk, la final con el fuego (83,4 – 126,8 s) =====
const HERO = V(ARX, 1.2, 6), FALKP = V(ARX, 1.2, -9), DRAP = V(ARX, 1.2, -19);
// ataque del dragón hacia mí: dragón detrás de Falk, chorro de fuego desde la boca hacia el pecho
function finalSet(L, o = {}) { arSet({ c: V(ARX, 0, -4) }); put(ich, HERO.x, HERO.y, HERO.z, PI); put(falk, FALKP.x, FALKP.y, FALKP.z, 0); dra(DRAP.x, DRAP.y, DRAP.z, 0, L, { s: .55, jaw: o.jaw ?? .2, pitch: o.pitch ?? -.15, spread: 1, lunge: o.lunge ?? 0 }); }
function fireAt(L, t0, to, o = {}) { const t = L.lt - t0; if (t < 0) return; POST.push(() => { const m = DRA.userData.mouth(); FIRE.userData.stream(m, to.clone().sub(m).normalize(), t, { reach: m.distanceTo(to) * 1.05, spread: o.spread ?? .16, size: o.size ?? 1.2, n: o.n ?? 260, rise: 2 }); }); }
// 74 «Turniertag.» golpe de zoom: la arena dorada desde lo alto, gradas llenas, banderas
shot(83.42, 'Z', 'punch', L => { arSet(); stands(L, { mode: 'cheer', n: 20}); AR.cr.set(L.T, 'cheer'); put(ich, ARX, 1.2, 6, PI); put(riese, ARX, 1.2, -6, 0); cm([ARX + 30, 60, 70, ARX, 0, 0, 56], [ARX + 26, 54, 62, ARX, 0, 0, 54], L.k, easeOut); }, [[0, 'crowd_roar', .7], [.1, 'fanfare', .6]]);
// 75 «Die ganze Akademie auf der Tribüne.» las gradas de cerca: alumnos de pie gritando, banderines
shot(83.98, 'W', null, L => { arSet(); stands(L, { mode: k => k % 3 ? 'cheer' : 'chant', n: 40, rows: 5 }); cm([ARX - 8, 9, 12, ARX - 18, 14, 34, 50], [ARX - 6, 9, 13, ARX - 16, 14, 35, 48], L.k); }, [[.1, 'crowd_cheer', .7]]);
// 76 «3000 Schüler.» grúa por encima de las gradas: toda la arena llena. 3000
shot(85.41, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 30}); AR.cr.set(L.T, 'cheer'); cm([ARX, 14, 28, ARX, 16, -40, 58], [ARX, 30, 30, ARX, 12, -40, 58], L.k); pct('3000', (L.T - 85.41) / .25, H * .17); }, [[.1, 'crowd_roar', .6]]);
// 77 «Der Direktor schaute aus der VIP-Loge zu.» el director sentado en el trono del palco, sin moverse
shot(86.31, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; sit(dir, p.x, p.y + 1.4, p.z, 0, L, { aLx: .7, aRx: .7, aLe: 1.3, aRe: 1.3 }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' }); cm([p.x - 4, p.y + 3, p.z + 20, p.x, p.y + 4.5, p.z, 44], [p.x - 3, p.y + 3.4, p.z + 16, p.x, p.y + 4.5, p.z, 42], L.k); }, [[.1, 'low_drone', .5]]);
// 78 «Runde 1:» el marcador: RUNDE 1
shot(88.28, 'F', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['TURNIER', 'RUNDE 1', ''], '#ffd23f'); const p = V(ARX + 16, 16, -24); cm([p.x - 14, p.y - 2, p.z + 28, p.x, p.y, p.z, 46], [p.x - 12, p.y - 1.6, p.z + 25, p.x, p.y, p.z, 44], L.k); }, [[.05, 'bell_ring', .8]]);
// 79 «der größte Junge der Schule.» el gigante entra en el ring: contrapicado, sombra enorme
shot(89.0, 'W', null, L => { arSet(); walk(riese, L, ARX, -10, 0, 1.6, 0, 'angry'); cara(riese, L.T, { expr: 'angry', mouth: 'flat' }); stands(L, { mode: 'cheer', n: 24}); const p = riese.root.position; cam([p.x + 3, 2.2, p.z + 10], [p.x, 7.6, p.z], 54); }, [[.1, 'heavy_steps', .9]]);
// 80 «2 Meter 10.» al lado de una regla de medir enorme: 2,10 m
shot(90.25, 'C', null, L => { arSet(); put(riese, ARX, 1.2, -6, 0); actuar(riese, 0, [[0, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }]], { T: L.T }); cara(riese, L.T, { expr: 'smug' }); put(ich, ARX + 4.6, 1.2, -5, -.4); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  onBody(riese, 17, .15, .06, 44, L.k, 15.5, null, 3.4); pct('2,10 m', (L.T - 90.25) / .25, H * .14); }, [[.1, 'pop', .6]]);
// 81 «„Ich falte dich zusammen.“» hace crujir los nudillos encima de mí
shot(91.07, 'Z', null, L => { arSet(); put(riese, ARX, 1.2, -6, 0); actuar(riese, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6, lean: .12, headX: .25 }]], { T: L.T }); talk(riese, L.T, L.t0, L.t1, 'angry'); onFace(riese, 5, -.4, .4, 44, L.k, 4.4); bubble(riese, 'ICH FALTE DICH!', (L.lt - .05) / .2, 1.8); }, [[.05, 'knuckle_crack', .9]]);
// 82 «1 %.» un toque con el dedo en su frente. 1 %
shot(92.03, 'C', 'punch', L => { arSet(); put(riese, ARX, 1.2, -5.2, 0); actuar(riese, 0, [[0, { aLx: .8, aRx: .8, headX: .25, lean: .12 }]], { T: L.T }); cara(riese, L.T, { expr: 'shock', mouth: 'o' }); put(ich, ARX, 1.2, -1, PI); actuar(ich, 0, [[0, { ...flickP(1), aRx: 2.2, aRe: .2 }]], { T: L.T }); sleepy(ich, L.T);
  sparks(hp(riese).add(V(0, .6, 1)), L, 0, 30, .5); cm([ARX + 8, 6, -1.5, ARX, 6.4, -3.4, 46], [ARX + 7.2, 6, -1.6, ARX, 6.4, -3.4, 44], L.k); pct('1 %', L.lt / .15, H * .14); }, [[0, 'flick', 1], [.05, 'impact', .8]]);
// 83 «Er landete draußen vor dem Ring.» el gigante vuela por encima del borde del ring dando vueltas
shot(92.86, 'W', null, L => { arSet(); const t = L.lt; put(riese, ARX + t * 18, 1.2 + 12 * t - 9 * t * t, -5 + t * 15, 0); riese.root.rotation.x = -t * 5; actuar(riese, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLx: .5, lRx: -.4 }]], { T: L.T }); cara(riese, L.T, { expr: 'shock', mouth: 'grimace' });
  stands(L, { mode: 'shock', n: 20}); const p = riese.root.position; cam([p.x - 8, 8, p.z + 22], [p.x - 2, p.y + 1, p.z], 54); }, [[0, 'whoosh', .8], [.3, 'scream_far', .5]]);
// 84 «Auf dem Würstchenstand.» se estrella en el puesto de salchichas: salchichas por el aire
shot(94.16, 'C', 'punch', L => { arSet({ c: V(ARX + 24, 0, 14) }); lie(riese, ARX + 24, 5.4, 15, -.4, L, { aLx: 2.4, aRx: 2.6, lLx: .4, lRx: -.3 }); cara(riese, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); confetti(V(ARX + 24, 4, 14), L.t0, L.T, 40, .5); dust(V(ARX + 24, 3, 14), L.t0, L.T, 8, .6);
  cm([ARX + 13, 15, 29, ARX + 24, 4.5, 14.5, 50], [ARX + 13.6, 14.5, 28, ARX + 24, 4.5, 14.5, 48], L.k); }, [[0, 'crash_wood', 1], [.2, 'sizzle', .5]]);
// 85 «Die Menge fing an zu jubeln.» las gradas en pie gritando
shot(95.2, 'I', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); cm([ARX + 6, 10, 14, ARX + 10, 15, 36, 52], [ARX + 5, 10, 13, ARX + 10, 15, 36, 50], L.k); }, [[0, 'crowd_cheer', .8]]);
// 86 «Runde 2:» el marcador: RUNDE 2
shot(96.44, 'F', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['TURNIER', 'RUNDE 2', ''], '#4ac8ff'); const p = V(ARX + 16, 16, -24); cm([p.x - 13, p.y - 1.6, p.z + 26, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1.3, p.z + 23, p.x, p.y, p.z, 44], L.k); }, [[.05, 'bell_ring', .8]]);
// 87 «ein Mädchen, das Eisspeere wirft.» la chica del hielo levanta una lanza de cristal; escarcha a su alrededor
shot(97.08, 'W', null, L => { arSet(); put(eis, ARX, 1.2, -6, 0); actuar(eis, 0, [[0, { aRx: 2.8, aRe: .3, aLx: .8, aLz: .4 }]], { T: L.T }); cara(eis, L.T, { expr: 'determined', mouth: 'smile' }); SPEER.visible = true; inHand(SPEER, eis, 'R', [0, .9, 0], 1, [PI / 2, 0, 0]);
  sparks(V(ARX, 3, -6), L, 0, 30, .6); onBody(eis, 14, .2, .1, 44, L.k, 12.5); }, [[.05, 'ice_form', .9], [.4, 'wind_cold', .5]]);
// 88 «Ich habe ihren Speer gefangen» la lanza vuela hacia mí; la cojo con una mano sin mirar
shot(98.52, 'C', null, L => { arSet(); put(ich, ARX, 1.2, 6, PI); const k = clamp(L.lt / .55); actuar(ich, L.lt, [[0, lazyP], [.45, { aRx: 2.0, aRz: .2, aRe: .5, aLx: -.1 }]], { T: L.T }); sleepy(ich, L.T); const h = handW(ich, 'R');
  SPEER.visible = true; if (k < 1) { SPEER.position.set(ARX, 5, lerp(-5, h.z, k)); SPEER.rotation.set(0, 0, 0); } else { SPEER.position.copy(h); SPEER.rotation.set(0, 0, 0); } cm([ARX + 7, 5.5, -3, ARX, 5, 5, 46], [ARX + 6.4, 5.5, -2.4, ARX, 5, 5, 44], L.k); }, [[.0, 'whoosh_ice', .9], [.5, 'catch', 1]]);
// 89 «und über die Mauer geworfen.» la tiro por encima de las gradas: se pierde en el cielo
shot(99.54, 'W', null, L => { arSet(); put(ich, ARX, 1.2, 6, PI); actuar(ich, L.lt, [[0, { aRx: 2.6, aRe: 1.2 }], [.2, { aRx: 2.8, aRe: .1, lean: .1 }]], { T: L.T }); sleepy(ich, L.T); const t = Math.max(0, L.lt - .2);
  SPEER.visible = true; SPEER.position.set(ARX, 7 + t * 40, 4 + t * 70); SPEER.rotation.set(-.6, 0, 0); stands(L, { mode: 'shock', n: 30}); cm([ARX + 4, 3, -10, ARX, 18, 30, 56], [ARX + 4, 3, -11, ARX, 22, 34, 56], L.k); }, [[.2, 'throw', .9], [.5, 'whoosh_far', .6]]);
// 90 «Der Jubel verstummte.» silencio: filas de alumnos quietos con la boca abierta
shot(100.74, 'S', null, L => { arSet(); stands(L, { mode: 'shock', n: 40, rows: 5 }); AR.cr.set(L.T, 'shock'); cm([ARX + 8, 9, -10, ARX + 18, 14, -34, 48], [ARX + 8, 9, -11, ARX + 18, 14, -34, 46], L.k); }, [[0, 'record_scratch', .7], [.3, 'silence_wind', .5]]);
// 91 «Denn jetzt sah es nicht mehr nach Glück aus.» zoom lento a Falk, que me mira serio desde la entrada
shot(101.7, 'Z', 'slow', L => { arSet({ c: V(ARX - 18, 0, -18) }); put(falk, ARX - 18, 1.2, -18, .8); actuar(falk, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'sus', mouth: 'flat' }); onFace(falk, 5, .1, .3, 42, L.k, 3.6); }, [[.1, 'tension', .6]]);
// 92 «Dann Falks Runde.» Falk entra al ring con los brazos en alto, el público enloquece. FALK
shot(103.29, 'F', 'punch', L => { arSet(); walk(falk, L, ARX, -12, 0, 2, 0, 'smug'); actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T }); grin(falk, L.T); stands(L, { mode: 'cheer', n: 24}); confetti(V(ARX, 6, -10), L.t0, L.T, 50, .8);
  cm([ARX + 3, 3, 4, ARX, 6, -10, 50], [ARX + 2.5, 3, 2.5, ARX, 6, -10, 48], L.k); badge('tag', 'FALK', W / 2, H * .17, L.lt / .2); }, [[0, 'crowd_roar', .7], [.1, 'bass_drop', .6]]);
// 93 «Sein Feuerdrache fraß» el dragón se lanza hacia delante con la boca abierta
shot(104.17, 'W', null, L => { arSet({ c: V(ARX, 0, -6) }); const k = clamp(L.lt / 1.1); dra(ARX - 2, 1.2, -16 + k * 6, .1, L, { s: .55, jaw: .9, pitch: -.1, lunge: k, spread: 1 }); put(falk, ARX - 10, 1.2, -12, .6); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.5, aRe: .1 }]], { T: L.T }); grin(falk, L.T);
  cm([ARX + 22, 8, 12, ARX, 9, -6, 54], [ARX + 20, 8, 10, ARX, 9, -4, 52], L.k); }, [[.05, 'dragon_roar', .9], [.4, 'heavy_steps', .6]]);
// 94 «den Schild seines Gegners» el rival agachado detrás de su escudo azul de hexágonos
shot(105.31, 'C', null, L => { arSet({ c: V(ARX, 0, 6) }); const c = SCH[50]; put(c, ARX, 1.2, 6, PI); actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: .4, aRz: .4, aLe: .8, aRe: .8, crouch: .3, headX: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'grimace' }); SCHILD.userData.set(V(ARX, 1.2, 5), L.T, 0); sweat(c, L.T);
  cm([ARX + 6, 5, -4, ARX, 4, 6, 48], [ARX + 5.4, 5, -3.4, ARX, 4, 6, 46], L.k); }, [[.05, 'shield_hum', .8]]);
// 95 «mit einem Biss.» ¡ÑAM! las fauces se cierran sobre el escudo: se hace pedazos
shot(106.11, 'C', 'punch', L => { arSet({ c: V(ARX, 0, 0) }); const b = clamp(L.lt / .3); dra(ARX, 1.2, -12, 0, L, { s: .55, jaw: b < .5 ? .9 : .05, pitch: -.4, lunge: 1, spread: 1 }); const hw = DRA.userData.headW(); SCHILD.userData.set(V(ARX, 1.2, 5), L.T, .5 + L.lt * 1.2);
  const c = SCH[50]; put(c, ARX + L.lt * 6, 1.2, 6 + L.lt * 10, PI); c.root.rotation.x = -L.lt * 2; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cam([ARX + 24, (hw.y + 4) / 2 + 3, 12], [ARX, (hw.y + 4) / 2, (hw.z + 5) / 2], 58); }, [[0, 'chomp', 1], [.1, 'glass_shatter', .8]]);
// 96 «Die Menge rastete aus.» las gradas explotan de alegría, confeti verde y dorado
shot(106.67, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); AR.cr.set(L.T, 'cheer'); confetti(V(ARX + 6, 14, 20), L.t0, L.T, 90, 1.2); cm([ARX - 4, 9, 6, ARX + 6, 15, 36, 54], [ARX - 3, 9, 5, ARX + 6, 15, 36, 52], L.k); }, [[0, 'crowd_roar', .9], [.2, 'confetti', .6]]);
// 97 «Oben in der VIP-Loge klatschte sein Vater nicht.» el director con los brazos cruzados; abajo todos aplauden
shot(108.03, 'S', 'slow', L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' }); stands(L, { mode: 'cheer', n: 20, rows: 3 });
  cm([p.x + 6, p.y + 2, p.z + 24, p.x, p.y + 4, p.z, 46], [p.x + 3, p.y + 3, p.z + 15, p.x, p.y + 4.4, p.z, 42], L.k, easeIn); }, [[.1, 'clapping_crowd', .5]]);
// 98 «Falk zeigte auf mich.» Falk se gira y me señala con el brazo estirado
shot(110.35, 'W', null, L => { arSet(); put(falk, ARX, 1.2, -8, 0); actuar(falk, L.lt, [[0, { aRx: .3 }], [.25, { aRx: 1.65, aRz: -.05, aRe: .05, lean: .05 }]], { T: L.T }); cara(falk, L.T, { expr: 'smug' }); dra(ARX - 2, 1.2, -18, .1, L, { s: .55, jaw: .2, pitch: -.1 });
  cm([ARX + 2, 6, 10, ARX, 6, -8, 46], [ARX + 1.6, 6, 8.5, ARX, 6, -8, 44], L.k); }, [[.25, 'whoosh_soft', .5]]);
// 99 «„Du bist der Nächste, Glückspilz.“» Falk de cerca; la cabeza del dragón gruñe detrás
shot(111.25, 'C', null, L => { arSet(); put(falk, ARX, 1.2, -8, 0); actuar(falk, 0, [[0, { aRx: 1.65, aRe: .05 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug'); dra(ARX - 2, 1.2, -18, .1, L, { s: .55, jaw: .4, pitch: -.3 });
  onFace(falk, 5.4, .4, .9, 44, L.k, 4.8); bubble(falk, 'DU BIST DER NÄCHSTE!', (L.lt - .1) / .2, 1.8); }, [[.05, 'dragon_growl', .7]]);
// 100 «Das Finale.» el marcador en rojo: FINALE; el sol más bajo
shot(112.83, 'F', 'punch', L => { arSet(); setSky([.16, .2, .5], [.9, .5, .36], [1, .6, .3]); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['', 'FINALE', ''], '#ff4a3a'); badge('tag', 'FALK vs GLÜCKSPILZ', W / 2, H * .62, (L.lt - .1) / .2); const p = V(ARX + 16, 16, -24);
  cm([p.x - 13, p.y - 1.4, p.z + 25, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1.2, p.z + 22, p.x, p.y, p.z, 44], L.k); }, [[0, 'gong', .9]]);
// 101 «Falk traf mich mit dem Drachen.» el dragón escupe un chorro de fuego hacia mí
shot(113.48, 'W', null, L => { finalSet(L, { jaw: .9, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .1, aLe: .1, lean: .1 }]], { T: L.T }); talk(falk, L.T, 0, 0, 'angry', { mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  fireAt(L, .15, HERO.clone().add(V(0, 4, 0))); const hw = DRA.userData.headW(); cam([ARX + 30, hw.y * .55, -2 + L.k], [ARX, hw.y * .5, -4], 62); }, [[.1, 'dragon_roar', .9], [.2, 'fire_breath', 1]]);
// 102 «Volle Kraft.» el fuego me envuelve entero
shot(114.63, 'C', 'punch', L => { finalSet(L, { jaw: 1, pitch: -.25, lunge: .4 }); fireAt(L, -.5, HERO.clone().add(V(0, 3, 0)), { spread: .26, size: 1.3, n: 320 }); cm([ARX - 26, 6, 18, ARX, 7, 2, 54], [ARX - 25, 6, 17, ARX, 7, 2, 52], L.k); }, [[0, 'fire_roar', 1]]);
// 103 «Überall Rauch.» el humo llena la arena
shot(115.2, 'W', null, L => { arSet(); SMOKE.userData.set(V(ARX, 1.2, 6), .8, L.T, { r: 9, h: 9, s: 1, a: .9 }); stands(L, { mode: 'shock', n: 20 }); cm([ARX + 18, 13, -16, ARX, 7, 4, 56], [ARX + 17, 13, -17, ARX, 7, 4, 54], L.k); }, [[0, 'smoke_hiss', .8]]);
// 104 «Die Zuschauer in der ersten Reihe hielten sich die Augen zu.» la primera fila tapándose los ojos
shot(116.16, 'S', null, L => { arSet(); stands(L, { mode: 'cover', n: 40, rows: 3 }); SMOKE.userData.set(V(ARX, 1.2, 10), .9, L.T, { r: 12, h: 8, s: 1, a: .5 }); cm([ARX + 4, 8.5, 18, ARX + 10, 11.5, 38, 48], [ARX + 4, 8.5, 19, ARX + 10, 11.5, 38, 46], L.k); }, [[.1, 'crowd_gasp', .7]]);
// 105 «Als sich der Rauch verzog,» el humo se abre poco a poco: una silueta quieta en el centro
shot(118.14, 'B', 'slow', L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); SMOKE.userData.set(V(ARX, 1.2, 6), 1, L.T, { r: 9, h: 6, s: .8, a: .7, clear: .45 + L.k * .5 }); cm([ARX + 4, 6, -16, ARX, 5, 6, 46], [ARX + 3.5, 6, -12, ARX, 5, 6, 44], L.k, easeIn); }, [[.1, 'wind_soft', .6]]);
// 106 «hatte ich mich nicht bewegt.» yo exactamente en el mismo sitio, manos en los bolsillos; el ring negro y humeante alrededor
shot(119.25, 'C', 'punch', L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); SMOKE.userData.set(V(ARX, 1.2, 6), .6, L.T, { r: 10, h: 3, s: .5, a: .35 }); onBody(ich, 14, 0, .2, 44, L.k, 12.5); }, [[0, 'impact', .7], [.2, 'crowd_gasp', .6]]);
// 107 «Ich gähnte.» un bostezo enorme
shot(120.31, 'Z', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); const y = Math.sin(clamp(L.lt / .65) * PI); actuar(ich, 0, [[0, { aRx: .4 + y * 1.8, aRe: .4 + y * 1.4, aLx: -.15, aLz: .12, aLe: .5, headX: -y * .2 }]], { T: L.T }); cara(ich, L.T, { eyes: y > .3 ? 'closed' : 'half', mouth: y > .3 ? 'o' : 'flat', noBlink: true });
  onFace(ich, 4, .1, .4, 42, L.k, 3.6); }, [[.05, 'yawn', 1]]);
// 108 «Auf der Tribüne ließ jemand seine Brezel fallen.» a un alumno de la primera fila se le cae la Brezel de la mano
shot(120.99, 'S', null, L => { arSet(); stands(L, { mode: 'shock', n: 30, rows: 3 }); POST.push(() => { const c = SCH.find(c => c.root.visible); if (!c) return; const h = handW(c, 'R'), k = clamp((L.lt - .85) / .9); BREZEL.visible = true; BREZEL.position.set(h.x, h.y - k * k * 7, h.z); BREZEL.rotation.set(k * 6, 0, k * 3); BREZEL.scale.setScalar(1.5);
    camera.position.set(h.x - 2.6, h.y + 1.2, h.z - 4.6); camera.lookAt(h.x, h.y + .6, h.z); camera.fov = 44; }); cam([ARX, 12, 20], [ARX, 12, 38], 44); }, [[.5, 'drop_soft', .7]]);
// 109 «Falk traf mich wieder.» otro chorro de fuego, desde otro ángulo
shot(123.09, 'F', null, L => { finalSet(L, { jaw: .9, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .1, aLe: .1 }]], { T: L.T }); cara(falk, L.T, { expr: 'angry', mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); fireAt(L, 0, HERO.clone().add(V(0, 4, 0)), { spread: .2 });
  cm([ARX - 22, 6, 14, ARX, 6, -2, 56], [ARX - 21, 6, 13, ARX, 6, -2, 54], L.k); }, [[0, 'fire_breath', 1]]);
// 110 «Und wieder.» y otro, desde detrás de mí
shot(123.89, 'C', 'punch', L => { finalSet(L, { jaw: 1, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 2.4, aLx: 2.4, aRe: .3, aLe: .3 }]], { T: L.T }); cara(falk, L.T, { expr: 'angry', mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); fireAt(L, -.3, HERO.clone().add(V(0, 4, 0)), { spread: .22, size: 1.2 });
  cm([ARX + 26, 5, 14, ARX, 8, -2, 56], [ARX + 25, 5, 13, ARX, 8, -2, 54], L.k); }, [[0, 'fire_breath', 1]]);
// 111 «Nichts.» el humo se va; yo intacto, quitándome una pelusa del hombro
shot(124.7, 'S', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aRx: 1.6, aRz: -1.2, aRe: 2.2, aLx: -.15, aLz: .12, aLe: .5, headY: .4 }]], { T: L.T }); sleepy(ich, L.T); onBody(ich, 12, -.3, .15, 44, L.k, 11); }, [[.1, 'brush_off', .7]]);
// 112 «Nur meine Jacke war ein bisschen warm.» primer plano de la manga humeando un poco; la sacudo
shot(125.2, 'C', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aLx: 1.2, aLe: 1.4, aRx: 1.4, aRz: -.6, aRe: 1.4 + Math.sin(L.T * 18) * .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: 'flat' });
  SMOKE.userData.set(hp(ich).add(V(0, -3, 0)), .2, L.T, { r: 1, h: 3, s: .1, a: .5 }); onFace(ich, 5, -.8, .6, 44, L.k, 4.6); }, [[.1, 'pat_cloth', .7], [.4, 'sizzle', .4]]);
// ===== D: la hermana, el 2 %, las tres paredes, el director, 5 % – 10 % – 50 %, la torre (126,8 – 189,7 s) =====
const SA = 1.2, SIS = V(ARX + Math.cos(SA) * 36.6, 8.6, Math.sin(SA) * 36.6), PROT = V(ARX + Math.cos(SA) * 35.2, 8.9, Math.sin(SA) * 35.2), DRY = Math.atan2(SIS.x - DRAP.x, SIS.z - DRAP.z);
const DIRP = V(ARX, 1.2, -6);
function sisAt(L, o = {}) { put(schw, SIS.x, SIS.y, SIS.z, SA + PI + Math.PI * 0 - Math.PI / 2 * 0 + (o.ry ?? 0)); schw.root.rotation.y = Math.atan2(-Math.cos(SA), -Math.sin(SA)); actuar(schw, 0, [[0, o.pose ?? { aLx: 2.6, aRx: 2.6, aLz: .15, aRz: .15, aLe: .3, aRe: .3 }]], { T: L.T });
  if (o.sign !== false) { show(SIGN, SIS.x - Math.cos(SA) * .6, SIS.y + 7.4, SIS.z - Math.sin(SA) * .6, schw.root.rotation.y, .55); SIGN.userData.mode('taped'); } }
// 113 «Also drehte er sich um» Falk se da la vuelta despacio con una sonrisa fea; el dragón gira el cuello
shot(126.77, 'W', null, L => { arSet({ c: V(ARX, 0, -6) }); put(falk, FALKP.x, FALKP.y, FALKP.z, lerp(0, DRY, easeInOut(L.k))); actuar(falk, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); grin(falk, L.T); dra(DRAP.x, DRAP.y, DRAP.z, lerp(0, DRY, easeInOut(L.k)), L, { s: .55, jaw: .2, pitch: -.1 });
  cm([ARX - 8, 5, 6, ARX, 7, -10, 50], [ARX - 7, 5, 5, ARX, 7, -10, 48], L.k); }, [[.1, 'dragon_growl', .7], [.4, 'tension', .6]]);
// 114 «und richtete den Drachen auf die Tribüne.» las fauces apuntan a la grada; el público huye en pánico
shot(127.91, 'F', null, L => { arSet({ c: V(ARX, 0, 10) }); dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55, jaw: .7, pitch: .25 }); put(falk, FALKP.x, FALKP.y, FALKP.z, DRY); actuar(falk, 0, [[0, { aRx: 1.7, aRe: .05 }]], { T: L.T }); grin(falk, L.T); stands(L, { mode: 'shock', n: 30, rows: 4, clear: [SIS, 4.2] }); AR.cr.set(L.T, 'shock');
  cm([DRAP.x - Math.sin(DRY) * 12, 21, DRAP.z - Math.cos(DRY) * 12, SIS.x, 10, SIS.z, 56], [DRAP.x - Math.sin(DRY) * 11, 20.5, DRAP.z - Math.cos(DRY) * 11, SIS.x, 10, SIS.z, 54], L.k); }, [[.1, 'crowd_scream', .7], [.3, 'dragon_inhale', .8]]);
// 115 «Auf meine Schwester.» ella en la primera fila con su cartel; la luz roja del dragón le da en la cara
shot(129.36, 'C', 'punch', L => { arSet({ c: SIS }); sisAt(L, { pose: { aLx: 2.4, aRx: 2.4, aLe: .5, aRe: .5, headX: -.05 } }); cara(schw, L.T, { expr: 'shock', mouth: 'o' }); TL.color.setRGB(1, .4, .15); TL.intensity = 50; TL.position.copy(SIS).add(V(-Math.cos(SA) * 6, 4, -Math.sin(SA) * 6));
  stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cam([SIS.x + d.x * 9, SIS.y + 4.4, SIS.z + d.z * 9], [SIS.x, SIS.y + 3.2, SIS.z], 44); }, [[0, 'impact', .7], [.1, 'heartbeat', .8]]);
// 116 «Jetzt wusste ich, was sie in der Nacht gemacht hatte.» recuerdo: de noche, ella en el suelo de su cuarto pegando los trozos con celo
shot(130.22, 'B', null, L => { ziSet(); TINT = 'rgba(40,60,140,.18)'; put(schw, ZIX + 2.4, 0, -1.2, 0); actuar(schw, 0, [[0, { crouch: .55, lean: .5, aRx: 1.4, aLx: 1.4, aRz: Math.sin(L.T * 6) * .2, aRe: .6, aLe: .6, headX: .35 }]], { T: L.T }); cara(schw, L.T, { expr: 'determined', mouth: 'flat' });
  show(SIGN, ZIX + 2, .2, 2, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('taped'); TL.color.setRGB(1, .8, .5); TL.intensity = 22; TL.position.set(ZIX + 5, 4, 2);
  cm([ZIX + 6, 7, 9, ZIX + 2, 1.5, .5, 46], [ZIX + 5.4, 6.6, 8.2, ZIX + 2, 1.5, .5, 44], L.k); }, [[.1, 'tape_rip', .7], [.6, 'tape_rip', .5]]);
// 117 «Sie hielt das Plakat, das Falk zerrissen hatte.» en la grada, ella lo levanta con las dos manos, valiente
shot(132.06, 'S', null, L => { arSet({ c: SIS }); sisAt(L); cara(schw, L.T, { expr: 'determined', mouth: 'smile' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); const d = V(-Math.cos(SA), 0, -Math.sin(SA));
  cm([SIS.x + d.x * 13, SIS.y + 4, SIS.z + d.z * 13 + 3, SIS.x, SIS.y + 4.4, SIS.z, 46], [SIS.x + d.x * 12, SIS.y + 4, SIS.z + d.z * 12 + 2.6, SIS.x, SIS.y + 4.4, SIS.z, 44], L.k); }, [[.1, 'paper_rustle', .6]]);
// 118 «Mit Klebeband wieder zusammengeklebt.» el cartel de cerca: la raja pegada con trozos de celo
shot(134.17, 'Z', null, L => { arSet({ c: SIS }); sisAt(L); cara(schw, L.T, { expr: 'determined' }); const s = SIGN.position, d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([s.x + d.x * 4.4, s.y + .2, s.z + d.z * 4.4, s.x, s.y, s.z, 42], [s.x + d.x * 3.8, s.y + .2, s.z + d.z * 3.8, s.x, s.y, s.z, 40], L.k); }, [[.1, 'tape_soft', .6]]);
// 119 «Ich benutzte 2 %.» mis ojos se abren; estalla el aura dorada a mi alrededor. 2 %
shot(135.75, 'C', 'punch', L => { arSet({ c: HERO }); put(ich, HERO.x, HERO.y, HERO.z, PI + DRY); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .4, aRz: .4, aLe: .4, aRe: .4, crouch: .06 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' });
  onFace(ich, 5.6, .2, .5, 44, L.k, 5); AURA.userData.set(HERO, L.T, clamp(L.lt / .15), { cam: camera.position }); TL.color.setRGB(1, .8, .4); TL.intensity = 18; TL.position.copy(hp(ich)).add(V(2, 3, 3)); pct('2 %', (L.T - 136.21) / .2, H * .14); }, [[0, 'power_up', 1], [.4, 'whoosh_up', .6]]);
// 120 «Ich war bei ihr,» una estela dorada cruza la arena hasta la grada
shot(136.93, 'W', null, L => { arSet(); const k = easeInOut(clamp(L.lt / .45)); const p = HERO.clone().lerp(PROT, k); put(ich, p.x, p.y + Math.sin(k * PI) * 4, p.z, Math.atan2(SIS.x - HERO.x, SIS.z - HERO.z)); actuar(ich, 0, [[0, runP(L.T, 0)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  AURA.userData.set(p, L.T, .6, { s: .7 }); for (let i = 0; i < 12; i++) { const q = HERO.clone().lerp(PROT, k * i / 12); sparks(q.add(V(0, 3, 0)), L, 0, 3, .4); } sisAt(L); cara(schw, L.T, { expr: 'shock', mouth: 'o' });
  const hq = ich.root.position; cam([ARX - 8, 12, -6], [hq.x, hq.y + 3, hq.z], 58); }, [[0, 'dash', 1]]);
// 121 «bevor das Feuer…» yo delante de ella con la mano levantada; el chorro de fuego llega
shot(137.85, 'C', null, L => { arSet({ c: PROT }); const ry = Math.atan2(DRAP.x - PROT.x, DRAP.z - PROT.z); put(ich, PROT.x, PROT.y, PROT.z, ry); actuar(ich, 0, [[0, { aRx: 1.7, aRe: .1, aLx: .3, aLz: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); sisAt(L); cara(schw, L.T, { expr: 'shock', eyes: 'closed', mouth: 'grimace' });
  dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55, jaw: 1, pitch: .25 }); fireAt(L, -.2, PROT.clone().add(V(0, 4, 0)).add(V(Math.sin(ry) * 3, 0, Math.cos(ry) * 3)), { spread: .14, size: 1.1, n: 240 });
  cam([ARX - 6, 11, 2], [PROT.x, PROT.y + 4, PROT.z], 48); }, [[0, 'fire_breath', .9]]);
// 122 «Ich pustete den Drachen aus» soplo: el fuego retrocede hacia la boca del dragón y se apaga
shot(138.73, 'Z', null, L => { arSet({ c: V(ARX, 0, 0) }); const k = clamp(L.lt / .9); dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55 * (1 - k * .15), jaw: .6, pitch: .2, glow: 1.6 * (1 - k), light: 60 * (1 - k) });
  if (k < .9) POST.push(() => { const m = DRA.userData.mouth(), to = PROT.clone().add(V(0, 4, 0)); FIRE.userData.stream(m, to.clone().sub(m).normalize(), 1, { reach: m.distanceTo(to) * (1 - k), spread: .12, size: 1, n: 160 }); });
  put(ich, PROT.x, PROT.y, PROT.z, Math.atan2(DRAP.x - PROT.x, DRAP.z - PROT.z)); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: 'o' }); cm([ARX + 26, 9, -16, ARX + 4, 10, 4, 60], [ARX + 25, 9, -17, ARX + 4, 10, 4, 58], L.k); }, [[0, 'blow', 1], [.4, 'fire_out', .9]]);
// 123 «wie eine Geburtstagskerze.» el dragón se deshace en un hilo de humo, como una vela apagada
shot(139.88, 'R', null, L => { arSet({ c: V(ARX, 0, -10) }); const k = clamp(L.lt / 1); if (k < .7) dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55 * (1 - k), jaw: .2, glow: .2, light: 0 }); SMOKE.userData.set(V(DRAP.x, 1.2, DRAP.z), .3 + k * .5, L.T, { r: 4, h: 18, s: .6, a: .8 });
  put(falk, FALKP.x, FALKP.y, FALKP.z, 0); actuar(falk, 0, [[0, GEST.shock]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'o' }); cm([ARX + 6, 5, 10, ARX, 9, -14, 50], [ARX + 5, 5, 9, ARX, 10, -14, 48], L.k); }, [[.1, 'fizzle', .9], [.5, 'crowd_gasp', .6]]);
// 124 «Dann schnipste ich Falk.» le doy un toquecito en la frente
shot(141.08, 'C', 'punch', L => { arSet({ c: FALKP }); put(falk, FALKP.x, FALKP.y, FALKP.z, 0); actuar(falk, 0, [[0, GEST.shock]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'o' }); put(ich, FALKP.x, FALKP.y, FALKP.z + 3.6, PI); const k = clamp((L.lt - .35) / .1);
  actuar(ich, L.lt, [[0, { ...flickP(0), aRx: 2 }], [.4, { ...flickP(1), aRx: 2.2 }]], { T: L.T }); sleepy(ich, L.T); if (k >= 1) sparks(hp(falk).add(V(0, .6, .8)), L, .45, 40, .6); cm([FALKP.x + 7, 6, FALKP.z + 1.6, FALKP.x, 6, FALKP.z + 1.6, 44], [FALKP.x + 6.4, 6, FALKP.z + 1.6, FALKP.x, 6, FALKP.z + 1.6, 42], L.k); }, [[.45, 'flick', 1], [.5, 'boom_deep', .8]]);
// 125 «Er flog durch die Wand der Arena.» atraviesa la primera pared: ladrillos por el aire
shot(142.05, 'W', null, L => { wbSet(); const t = L.lt; put(falk, WBX - 16 + t * 30, 6 - t * 1.5, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8, lLx: .3, lRx: -.3 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: t - .5 }], L.T); cam([WBX - 26, 7, 9], [WBX, 6, 0], 54); }, [[.5, 'wall_crash', 1], [.6, 'rubble', .8]]);
// 126 «Dann durch die nächste.» la segunda
shot(143.44, 'C', 'punch', L => { wbSet(); const t = L.lt; put(falk, WBX + 22 + t * 30, 5.5, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: 1.4 + t }, { z: 0, y: 5.5, t: t - .35 }], L.T); cam([WBX + 28, 9, 30], [WBX + 34, 6, 0], 54); }, [[.35, 'wall_crash', 1]]);
// 127 «Und durch die nächste.» la tercera, y se pierde a lo lejos
shot(144.38, 'F', null, L => { wbSet(); const t = L.lt; put(falk, WBX + 56 + t * 36, 5.5 + t * 2, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: 2.4 + t }, { z: 0, y: 5.5, t: 1.4 + t }, { z: 0, y: 5.5, t: t - .3 }], L.T); cam([WBX - 30, 7, 0], [WBX + 80, 6, 0], 46); }, [[.3, 'wall_crash', 1], [.6, 'whoosh_far', .6]]);
// 128 «Ich warf ihm meine Tasche durch das Loch hinterher.» lanzo mi mochila por el agujero
shot(145.16, 'W', null, L => { wbSet(); put(ich, WBX - 12, 0, 2, PI / 2); actuar(ich, L.lt, [[0, { aRx: 2.6, aRe: 1.4 }], [.4, { aRx: 2.2, aRe: .1, lean: .15 }]], { T: L.T }); sleepy(ich, L.T); const t = Math.max(0, L.lt - .45);
  show(BAG, WBX - 10 + t * 22, 5 + t * 4 - t * t * 3, 1, 0); BAG.rotation.set(t * 5, 0, t * 3); WB.g.userData.set([{ z: 0, y: 6, t: 3 }, { z: 0, y: 5.5, t: 3 }, { z: 0, y: 5.5, t: 3 }], L.T); cam([WBX - 22, 6, 12], [WBX + 4, 5, 0], 50); }, [[.45, 'throw', .8]]);
// 129 «„Heb sie auf, Falk.“» yo de cerca, sin expresión
shot(146.97, 'C', null, L => { wbSet(); put(ich, WBX - 12, 0, 2, PI / 2); actuar(ich, 0, [[0, lazyP]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'tired'); WB.g.userData.set([{ z: 0, y: 6, t: 3 }], L.T); onFace(ich, 4.4, .1, -.4, 42, L.k, 4); bubble(ich, 'HEB SIE AUF, FALK.', (L.lt - .1) / .2, 1.6); }, [[.05, 'whoosh_soft', .4]]);
// 130 «3000 Schüler, und keiner sagte ein Wort.» la arena entera en silencio, el humo que se va
shot(147.95, 'B', 'slow', L => { arSet(); AR.cr.set(L.T, 'shock'); stands(L, { mode: 'shock', n: 30, rows: 3 }); SMOKE.userData.set(V(DRAP.x, 1.2, DRAP.z), .6, L.T, { r: 6, h: 14, s: .5, a: .3 }); cm([ARX, 16, 30, ARX, 12, -30, 60], [ARX, 18, 26, ARX, 12, -30, 56], L.k); pct('3000', (L.T - 147.95) / .25, H * .15); }, [[.1, 'silence_wind', .7]]);
// 131 «Dann klatschte jemand.» un aplauso solo: dos manitas que se juntan
shot(150.11, 'C', null, L => { arSet({ c: SIS }); sisAt(L, { sign: false, pose: { aLx: 1.5, aRx: 1.5, aLz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aRz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aLe: 1.2, aRe: 1.2 } }); cara(schw, L.T, { expr: 'happy', mouth: 'smile' });
  stands(L, { mode: 'shock', n: 10, rows: 3, clear: [SIS, 4.2] }); const h = handW(schw, 'R'), d = V(-Math.cos(SA), 0, -Math.sin(SA)); cam([h.x + d.x * 5, h.y + 1.4, h.z + d.z * 5], [h.x, h.y + .4, h.z], 42); }, [[.1, 'clap_single', 1], [.6, 'clap_single', .9]]);
// 132 «Meine Schwester.» ella aplaudiendo con una sonrisa enorme, el cartel pegado a sus pies
shot(151.21, 'S', null, L => { arSet({ c: SIS }); sisAt(L, { sign: false, pose: { aLx: 1.5, aRx: 1.5, aLz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aRz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aLe: 1.2, aRe: 1.2 } }); grin(schw, L.T); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([SIS.x + d.x * 10, SIS.y + 3.4, SIS.z + d.z * 10, SIS.x, SIS.y + 2.8, SIS.z, 44], [SIS.x + d.x * 9, SIS.y + 3.4, SIS.z + d.z * 9, SIS.x, SIS.y + 2.8, SIS.z, 42], L.k); }, [[.1, 'clap_single', .9], [.5, 'clap_single', .8]]);
// 133 «Keiner sagte mehr Glückspilz.» toda la grada se pone en pie y aplaude; yo de espaldas, mirando arriba
shot(151.94, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); AR.cr.set(L.T, 'cheer'); put(ich, ARX + 2, 1.2, 14, Math.atan2(0, 1)); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: -.3 }]], { T: L.T }); confetti(V(ARX, 12, 24), L.t0, L.T, 60, 1);
  cm([ARX + 1, 4, 4, ARX + 2, 12, 34, 54], [ARX + 1, 4.4, 3, ARX + 2, 12, 34, 52], L.k); }, [[0, 'crowd_cheer', .8], [.3, 'applause', .7]]);
// 134 «Aber der gefährlichste Mensch in der Arena war nicht Falk.» el cielo se oscurece, se encienden los focos; zoom lento al palco
shot(153.24, 'B', 'slow', L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral' }); AR.cr.set(L.T, 'sit');
  cm([ARX, 6, 20, p.x, p.y + 4, p.z, 52], [ARX, 10, 2, p.x, p.y + 4.5, p.z, 44], L.k, easeIn); }, [[.1, 'thunder_far', .7], [.6, 'floodlights_on', .8]]);
// 135 «In der VIP-Loge stand der Direktor auf.» el director se levanta del trono; el palco cruje
shot(155.43, 'C', null, L => { arSet({ dusk: true }); const p = AR.VIPP; const k = clamp(L.lt / .8); put(dir, p.x, p.y - .6 - (1 - k) * 1.4, p.z, 0); actuar(dir, 0, [[0, { lLx: (1 - k) * 1.5, lRx: (1 - k) * 1.5, lLk: (1 - k) * 1.5, lRk: (1 - k) * 1.5, aLx: .3, aRx: .3, aLz: .2, aRz: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat' });
  cm([p.x + 3, p.y + 3, p.z + 15, p.x, p.y + 4.6, p.z, 44], [p.x + 2.6, p.y + 3.2, p.z + 13.5, p.x, p.y + 4.8, p.z, 42], L.k); }, [[.2, 'wood_creak', .8], [.5, 'low_drone', .6]]);
// 136 «Niemand an der Akademie hatte je seine Kraft gesehen.» alumnos susurrando entre ellos en la grada, mirando al palco
shot(157.35, 'S', null, L => { arSet({ dusk: true }); stands(L, { mode: k => k % 2 ? 'stand' : 'sit', n: 24, rows: 3, expr: 'worried' }); cm([ARX - 6, 9.6, -14, ARX - 22, 12, -32, 46], [ARX - 6.5, 9.6, -15, ARX - 22, 12, -32, 44], L.k); }, [[.1, 'whisper', .7]]);
// 137 «Und wer sie gesehen hatte, war nicht mehr hier.» el patio de noche, vacío: una gorra de la academia tirada, el viento
shot(159.29, 'B', null, L => { hoSet({ night: true, c: V(HOX, 0, 16) }); show(ROLLE, HOX + 2, .3, 18, .5, 1); const c = SCH[51]; c.root.visible = false; cm([HOX + 6, 3, 30, HOX, 4, 10, 48], [HOX + 5, 3.4, 28, HOX, 4, 10, 46], L.k); }, [[.1, 'wind_dark', .8], [.5, 'owl', .4]]);
// 138 «Er sah seinen Sohn nicht an.» Falk vuelve arrastrándose por el agujero de la pared, magullado; el director ni lo mira
shot(161.11, 'W', null, L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); put(falk, ARX + 24, 1.2, -14, -1.9); actuar(falk, 0, [[0, { aRx: 1.6, aLx: .4, headX: -.4, crouch: .2, lean: .2 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad', mouth: 'flat' });
  cm([ARX + 30, 6, 0, ARX + 6, 14, -40, 56], [ARX + 29, 6, -1, ARX + 6, 14, -40, 54], L.k); }, [[.1, 'groan', .6]]);
// 139 «Er sah mich an.» sus ojos fríos de cerca: zoom lento
shot(162.24, 'Z', 'slow', L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3, headX: .15 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', eyes: 'squint', mouth: 'flat' }); onFace(dir, 4.6, -.2, 0, 40, L.k, 3.4); }, [[.1, 'heartbeat', .8]]);
// 140 «Er sprang herunter,» salta del palco: el abrigo ondea en el aire
shot(162.98, 'W', null, L => { arSet({ dusk: true }); const p = AR.VIPP, k = clamp(L.lt / .84); put(dir, lerp(p.x, DIRP.x, k), p.y - .6 + 4 * Math.sin(k * PI) - k * (p.y - .6 - DIRP.y), lerp(p.z + 3, DIRP.z, k), 0); actuar(dir, 0, [[0, { aLx: 1.9, aRx: 1.9, aLz: .7, aRz: .7, lLx: .8, lLk: 1.2, lRx: -.2 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' });
  stands(L, { mode: 'shock', n: 20, rows: 3 }); const q = dir.root.position; cam([q.x + 18, q.y + 3, q.z + 10], [q.x, q.y + 3, q.z], 54); }, [[0, 'whoosh_big', .9], [.3, 'cloth_flap', .6]]);
// 141 «und der Boden zerbrach unter ihm.» aterriza: el ring se raja, onda de polvo, todo tiembla
shot(163.82, 'C', 'punch', L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, L.lt, [[0, { crouch: .45, aRx: .2, aLx: .2, aLz: .9, aRz: .9, lean: .2 }], [.6, { crouch: .05, aLz: .3, aRz: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); SHAKE = .6;
  dust(V(DIRP.x + 3, 1.4, DIRP.z + 2), L.t0, L.T, 5, .4); AURA.userData.set(V(DIRP.x, 1.25, DIRP.z), L.T * .4, .4, { wave: 10, cam: camera.position }); cm([DIRP.x + 9, 3, DIRP.z + 16, DIRP.x, 4, DIRP.z, 54], [DIRP.x + 9.5, 3, DIRP.z + 17, DIRP.x, 4, DIRP.z, 56], L.k); }, [[0, 'ground_crack', 1], [.1, 'boom_deep', .9]]);
// 142 «Der stärkste Mann der Stadt.» contrapicado del director entre los focos: enorme
shot(165.24, 'S', 'slow', L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat' }); const h = hp(dir); cm([h.x + 3, 2, h.z + 9, h.x, h.y + 1, h.z, 58], [h.x + 2.6, 2.2, h.z + 8, h.x, h.y + 1.2, h.z, 54], L.k, easeIn); }, [[.1, 'choir_dark', .7]]);
// 143 «„Du hast meine Familie schwach aussehen lassen.» el director de cerca, hablando con rabia contenida
shot(166.48, 'C', null, L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aRx: .9, aRe: 1.2, aLx: .2 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); onFace(dir, 5, .3, .4, 42, L.k, 4.6); }, [[.1, 'low_drone', .5]]);
// 144 «Die Wette gilt nicht.» corta el aire con la mano: no
shot(168.37, 'F', null, L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, L.lt, [[0, { aRx: 1.6, aRz: -.8, aRe: .3 }], [.25, { aRx: 1.6, aRz: .9, aRe: .3 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); onBody(dir, 14, -.3, .1, 44, L.k, 12.5); badge('tag', 'DIE WETTE GILT NICHT', W / 2, H * .15, (L.lt - .1) / .2); }, [[.25, 'whoosh_soft', .7]]);
// 145 «Du fliegst von der Schule.“» me señala; yo enfrente con las manos en los bolsillos
shot(169.51, 'W', null, L => { arSet({ dusk: true }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aRx: 1.65, aRe: .05 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  cm([ARX + 34, 7, 1, ARX, 5.4, 0, 50], [ARX + 33, 7, .5, ARX, 5.4, 0, 48], L.k); bubble(dir, 'RAUS!', (L.lt - .1) / .2, 2.2); }, [[.1, 'gavel', .6]]);
// 146 «Dann schlug er zu.» el puñetazo del director: onda expansiva
shot(170.63, 'C', 'punch', L => { arSet({ dusk: true }); put(dir, DIRP.x, DIRP.y, DIRP.z + 6.6, 0); actuar(dir, L.lt, [[0, { aRx: 1.2, aRe: 1.6, lean: -.1 }], [.18, { aRx: 1.6, aRe: .05, lean: .25 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'shout' }); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, lean: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' });
  if (L.lt > .18) { AURA.userData.set(V(ARX, 5, 3), L.T, .5, { s: .6, wave: 6, cam: camera.position }); sparks(V(ARX, 5.5, 4.4), L, .18, 40, .8); } cm([ARX + 22, 6.5, 3.3, ARX, 5.6, 3.3, 46], [ARX + 21, 6.5, 3.3, ARX, 5.6, 3.3, 44], L.k); }, [[.18, 'punch_heavy', 1], [.2, 'boom_deep', .9]]);
// 147 «Ich rutschte quer durch die ganze Arena.» resbalo hacia atrás por todo el ring abriendo un surco de polvo
shot(171.45, 'W', null, L => { arSet({ dusk: true }); const k = easeOut(clamp(L.lt / 1.2)); put(ich, ARX, 1.2, HERO.z + k * 22, PI); actuar(ich, 0, [[0, { aLx: .5, aRx: .5, aLz: .4, aRz: .4, crouch: .25, lean: .2, lLx: -.3 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' });
  for (let i = 0; i < 4; i++) dust(V(ARX, 1.3, HERO.z + k * 22 * i / 4), L.t0 + i * .2, L.T, 4, .7); const p = ich.root.position; cam([p.x + 11, 5.5, p.z - 2], [p.x, 4.4, p.z - 1], 52); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); }, [[0, 'slide_gravel', 1], [.6, 'crowd_gasp', .6]]);
// 148 «Noch nie hatte mich jemand bewegt.» yo mirando mis pies y el surco: primera vez; zoom lento
shot(173.07, 'Z', 'slow', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 22, PI); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, headX: .45 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', eyes: 'down', mouth: 'o' }); onFace(ich, 5, .2, .6, 42, L.k, 3.8); }, [[.1, 'heartbeat', .8]]);
// 149 «Ich schnipste ihn.» vuelvo y le doy un toque con el dedo
shot(174.43, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, L.lt, [[0, flickP(0)], [.3, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  cm([ARX + 17, 6.4, .2, ARX, 5.6, .2, 46], [ARX + 16, 6.4, .2, ARX, 5.6, .2, 44], L.k); }, [[.3, 'flick', 1]]);
// 150 «5 %.» chispazo dorado en el impacto. 5 %
shot(175.34, 'F', 'punch', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2, lean: -.04 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, 0, [[0, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); AURA.userData.set(V(ARX, 1.2, 2.4), L.T, .5, { s: .7, cam: camera.position });
  sparks(V(ARX, 5.6, 0), L, 0, 50, .7); cm([ARX + 15, 6.4, 3, ARX, 5.6, .2, 46], [ARX + 14, 6.4, 2.6, ARX, 5.6, .2, 44], L.k); pct('5 %', L.lt / .15, H * .14); }, [[0, 'impact', 1]]);
// 151 «Er fing meinen Finger mit zwei von seinen.» primer plano: dos dedos enormes atrapan mi índice
shot(175.74, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aRx: 1.5, aRe: .4, aRz: -.1 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug', mouth: 'smile' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, 0, [[0, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  cm([ARX + 11, 7, 1, ARX, 5.8, .4, 42], [ARX + 10, 7, 1, ARX, 5.8, .4, 40], L.k); }, [[.2, 'grab', .9]]);
// 152 «Ich traf ihn mit 10 %.» golpe de verdad: destello dorado. 10 %
shot(177.62, 'C', 'punch', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .4, aRx: .4, lean: -.08 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.2, PI); actuar(ich, L.lt, [[0, { aRx: 1.2, aRe: 1.6 }], [.2, { aRx: 1.6, aRe: .05, lean: .25 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' });
  if (L.lt > .2) { grade.uniforms.flash.value = Math.max(0, .6 - (L.lt - .2) * 2); sparks(V(ARX, 5.4, -.4), L, .2, 70, 1); AURA.userData.set(V(ARX, 1.2, 2.2), L.T, .7, { s: .8, cam: camera.position }); } cm([ARX - 17, 6, .4, ARX, 5.4, .2, 46], [ARX - 16, 6, .4, ARX, 5.4, .2, 44], L.k); pct('10 %', (L.T - 178.26) / .2, H * .14); }, [[.2, 'punch_heavy', 1], [.22, 'boom_deep', .9]]);
// 153 «Er lachte.» el director se ríe sin un rasguño
shot(178.62, 'S', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .6, aRx: .6, aLe: 1.5, aRe: 1.5, lean: -.1, headX: -.2 }]], { T: L.T }); laughF(dir, L.T); onBody(dir, 15, .2, .1, 44, L.k, 13.5); }, [[.1, 'laugh_deep', .9]]);
// 154 «„War das alles?“» de cerca, con desprecio
shot(179.53, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3, headX: .1 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'smug'); onFace(dir, 4.8, -.2, -.5, 42, L.k, 4.4); bubble(dir, 'WAR DAS ALLES?', (L.lt - .05) / .2, 1.8); }, [[.05, 'whoosh_soft', .4]]);
// 155 «Dann drehte er sich zu meiner Schwester um.» se gira despacio hacia la grada donde está ella
shot(180.38, 'W', null, L => { arSet({ dusk: true }); const ry = lerp(0, Math.atan2(SIS.x - ARX, SIS.z + 2), easeInOut(L.k)); put(dir, ARX, 1.2, -2, ry); actuar(dir, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); sisAt(L); cara(schw, L.T, { expr: 'shock', mouth: 'o' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  cm([ARX - 10, 5, -14, SIS.x * .6, 7, SIS.z * .6, 54], [ARX - 9, 5, -14.5, SIS.x * .6, 7, SIS.z * .6, 52], L.k); }, [[.1, 'tension', .8]]);
// 156 «Sie hielt immer noch das Plakat hoch.» ella, temblando, sigue levantando su cartel pegado con celo
shot(181.94, 'S', null, L => { arSet({ dusk: true, c: SIS }); sisAt(L, { pose: { aLx: 2.6 + Math.sin(L.T * 25) * .05, aRx: 2.6, aLe: .3, aRe: .3 } }); cara(schw, L.T, { expr: 'worried', mouth: 'flat' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([SIS.x + d.x * 13, SIS.y + 4, SIS.z + d.z * 13, SIS.x, SIS.y + 4.4, SIS.z, 46], [SIS.x + d.x * 11.5, SIS.y + 4, SIS.z + d.z * 11.5, SIS.x, SIS.y + 4.4, SIS.z, 44], L.k); }, [[.1, 'heartbeat', .7]]);
// 157 «So viel zum Abschluss, ohne etwas kaputt zu machen.» mi cara se endurece, me crujo los nudillos; los ojos brillan dorados
shot(183.24, 'Z', 'slow', L => { arSet({ dusk: true, c: HERO }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.7, aRe: 1.7 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'flat' }); onFace(ich, 5, .1, .3, 42, L.k, 3.6);
  TL.color.setRGB(1, .8, .4); TL.intensity = 14 + L.k * 16; TL.position.copy(hp(ich)).add(V(0, 1, 3)); }, [[.1, 'knuckle_crack', .9], [.6, 'riser_dark', .6]]);
// 158 «5 %.» el aura vuelve, pequeña. 5 %
shot(184.8, 'F', null, L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .4, aRz: .4, crouch: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' }); AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, .5, { cam: camera.position });
  onBody(ich, 16, 0, .1, 44, L.k, 14.5); pct('5 %', L.lt / .12, H * .15); }, [[0, 'power_up', .7]]);
// 159 «20 %.» más grande: la arena se levanta del suelo, piedras que flotan. 20 %
shot(185.38, 'C', 'punch', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .6, aRz: .6, crouch: .12 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' }); AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, 1, { s: 1.3, cam: camera.position }); SHAKE = .4;
  dust(V(ARX, 1.3, HERO.z + 10), L.t0, L.T, 12, 1.4); onBody(ich, 22, .4, .12, 50, L.k, 20); pct('20 %', L.lt / .12, H * .15); }, [[0, 'power_up', .9], [.1, 'rumble', .8]]);
// 160 «50 %.» columna de luz dorada hasta el cielo, la arena entera tiembla. 50 %
shot(186.22, 'F', 'punch', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .9, aRz: .9, aLe: .2, aRe: .2, crouch: .15, headX: -.1 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' });
  AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, 1, { s: 2.4, big: true, wave: 14, cam: camera.position }); SHAKE = 1; stands(L, { mode: 'cover', n: 20, rows: 3 }); cm([ARX - 8, 5, HERO.z - 3, ARX, 8.5, HERO.z + 10, 62], [ARX - 8.5, 5, HERO.z - 4.5, ARX, 9, HERO.z + 10, 64], L.k); pct('50 %', L.lt / .12, H * .15, 'red', 1.8); }, [[0, 'explosion_big', 1], [.1, 'earthquake', .9]]);
// 161 «Und draußen in der Stadt» la ciudad al anochecer: la luz dorada en el castillo a lo lejos, la torre torcida empieza a crujir
shot(186.88, 'W', null, L => { stSet({ dusk: true, c: V(STX - 46, 0, -58) }); SHAKE = .5; KIRCHE.userData.tilt(.12 + easeIn(clamp(L.lt / 1.5)) * .15); crowdAt(L, STX - 10, -30, 10, 6, 18, 12, { mode: 'shock', face: V(STX - 46, 30, -58) });
  cm([STX + 10, 6, -30, STX - 46, 40, -58, 58], [STX + 9, 6, -31, STX - 46, 40, -58, 56], L.k); }, [[0, 'rumble', .8], [.4, 'creak_big', 1]]);
// 162 «fiel der Kirchturm endgültig um.» la torre cae entera sobre la plaza vacía: polvo. FIN
shot(188.12, 'C', null, L => { stSet({ dusk: true, c: V(STX - 46, 0, -58) }); const k = easeIn(clamp(L.lt / 1.1)); KIRCHE.userData.tilt(.27 + k * 1.3); if (k >= 1) { dust(V(STX - 46, 2, -30), L.t0 + 1.1, L.T, 20, 3); SHAKE = .8; }
  cm([STX + 40, 12, -36, STX - 46, 28, -72, 64], [STX + 41, 12, -35, STX - 46, 26, -72, 66], L.k); }, [[.2, 'creak_big', .9], [1.1, 'tower_crash', 1], [1.2, 'rubble', .9]]);
// ===== PORTADAS (no son planos del vídeo): escenas propias; el texto lo pone portada.py =====
const CVP = p => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); const q = p.clone().project(camera); return [Math.round((q.x + 1) / 2 * W), Math.round((1 - q.y) / 2 * H)]; };
const CV = [
  // 1: la arena al atardecer: yo en el centro con las manos en los bolsillos, aburrido; detrás el Feuerdrache rugiendo con las alas abiertas y Falk señalándome
  L => { arSet({ c: V(ARX, 0, 0) }); put(ich, ARX, 1.2, 6, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); cara(ich, L.T, { expr: 'tired', eyes: 'half', mouth: 'flat', noBlink: true }); AURA.userData.set(V(ARX, 1.2, 6), L.T, .45, { s: .8 });
    dra(ARX + 1, 1.2, -12, -.1, L, { s: .6, jaw: .9, pitch: 0, headX: .25, spread: 1, flap: .35 }); put(falk, ARX - 7, 1.2, -6, .4); actuar(falk, 0, [[0, { aRx: 1.65, aRz: -.1, aRe: .05 }]], { T: L.T }); grin(falk, L.T);
    stands(L, { mode: 'shock', n: 20, rows: 3 }); cam(...(window.__cam || [[ARX + 1, 6, 28], [ARX, 11.8, 0], 66])); return { hero: CVP(hp(ich)), dra: CVP(DRA.userData.headW()) }; },
  // 2: crepúsculo con los focos: el director enorme delante; yo con el aura dorada estallando a su alrededor
  L => { arSet({ dusk: true, c: V(ARX, 0, 0) }); put(dir, ARX - 2.2, 1.2, -2, .35); actuar(dir, 0, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat', noBlink: true });
    put(ich, ARX + 2.4, 1.2, 4, -.35); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .8, aRz: .8, aLe: .2, aRe: .2, crouch: .12 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout', noBlink: true }); AURA.userData.set(V(ARX + 2.4, 1.2, 4), L.T, .7, { s: .9 }); TL.color.setRGB(1, .8, .4); TL.intensity = 30; TL.position.copy(hp(ich)).add(V(0, 2, 3));
    stands(L, { mode: 'cover', n: 20, rows: 3 }); cam(...(window.__cam || [[ARX + 1.6, 4, 18], [ARX + .6, 7.4, 0], 52])); return { hero: CVP(hp(ich)), dir: CVP(hp(dir)) }; },
];
window.renderCover = v => { const T = 40.4; S.push({ t0: T - .5, t1: T + .5, tr: null, zoom: null, sfx: [], fn: L => { window.__cv = CV[v](L); } }); COVER = { cam() {} };
  renderShot(S.length - 1, T, null, 0); S.pop(); COVER = null; return window.__cv; };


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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T); 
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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25);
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
window.DBG = { THREE, ich, falk, dir, DRA, AR, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
