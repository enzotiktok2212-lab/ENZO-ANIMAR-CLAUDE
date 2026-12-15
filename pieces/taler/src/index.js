// TALER — «In dieser Stadt gewinnt jedes Jahr eine Familie den Glückstaler. Und danach jagt sie die ganze Stadt.»
// Kaltenbach en una noche eterna de diciembre: nieve, niebla («tinieblas»), faroles con halos y conos de luz, luces azules de la policía.
// Motor de BALLON/HIRTE (HDRI, nubes, PBR) con iluminación nocturna cinemática propia. Mundo en tawelt.js, reparto en tavolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { muehlengasse, marktplatzT, villaHuegel, bruecke, wald, stube, keller, studio, LAMPS, LITK, setLit, blink, taler, kaestchen, lostrommel, kugel, torte, verkaufSchild, ampel, los, funk, handy, koffer, schloss, hund, pickup, streife, tanne, laterne, KUGEL_NAMES, glowM } from './tawelt.js';
import { makeTim, makeEmma, makeMama, makePapa, makeKrause, makeWinter, makeGraf, makeRudi, makePolizist, makeWache, HAIR } from './tavolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 202.6, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x1a2236, .006);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .2; renderer.toneMapping = THREE.NeutralToneMapping; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false);
const hemi = new THREE.HemisphereLight(0x8aa0d8, 0x2a2a3a, .6); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xa8c0ff, 1.0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 3; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xffe8d0, 0, 0, 1.3); scene.add(FILL);
// luces reales de los faroles más cercanos a la cámara (las demás solo brillan)
const LL = Array.from({ length: 5 }, () => { const l = new THREE.PointLight(0xffb868, 0, 70, 1.35); scene.add(l); return l; });
// luces azules (policía) y foco blanco (buscadores)
const BLUE = Array.from({ length: 2 }, () => { const l = new THREE.PointLight(0x2a5aff, 0, 90, 1.3); scene.add(l); return l; });
const BULBL = new THREE.PointLight(0xffd8a0, 0, 60, 1.4); scene.add(BULBL);
// luces extra por plano (fuego, móvil, policía, linternas): xl(i, pos, color, intensidad)
const XL = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffffff, 0, 80, 1.3); scene.add(l); return l; });
const xl = (i, p, col, k, d = 80) => { const l = XL[i]; l.position.copy(p); l.color.setHex(col); l.intensity = k; l.distance = d; };
const SPOT = new THREE.SpotLight(0xf4f8ff, 0, 220, .22, .6, 1.2); SPOT.castShadow = false; scene.add(SPOT, SPOT.target);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-80, 140, -60)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OS = 2.2 * SS * OLF;
const M2U = 3.95;
// nubes bajas y oscuras (tinieblas)
const NUBEN = await cloudLayer({ n: 40, y: 170, r: 760, size: [170, 330], opacity: .75, color: 0x6a7490, shade: 0x2a3044 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['cobblestone_street_night', 'blaubeuren_night', 'zwinger_night', 'winter_evening', 'small_empty_house', 'warm_restaurant_night', 'snowy_forest_path_01']);
const ENVK = { street: ENV.cobblestone_street_night, town: ENV.blaubeuren_night, night: ENV.zwinger_night, eve: ENV.winter_evening, room: ENV.small_empty_house, warm: ENV.warm_restaurant_night, forest: ENV.snowy_forest_path_01 };
const setEnv = (k, i = .3) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.street; scene.environmentIntensity = i; };
await loadPelos(Object.values(HAIR).map(h => h[0]).concat(['12254154663', '4112263885', '5435023554', '3780589016', '11268431947', '2283903158']));
// ---------- materiales y escenarios ----------
const XM = { snow: await pbrMat('snow_02', 60), road: await pbrMat('snow_floor', 40, { color: 0xb8c0cc }), walk: await pbrMat('herringbone_pavement', 30, { color: 0xc8ccd4 }), cobble: await pbrMat('cobblestone_square', 20, { color: 0xc8c8d0 }),
  stone2: await pbrMat('stone_wall_04', 6), roof: await pbrMat('roof_slates_02', 6), floor: await pbrMat('herringbone_parquet', 6), concrete: await pbrMat('road_damaged', 4, { color: 0x8a8a8a }), cellar: await pbrMat('mossy_brick', 4, { color: 0xb0a898 }), planks: await pbrMat('weathered_planks', 1, { color: 0xb8a088 }) };
const MGX = 0, MPX = 1000, VHX = 2000, BRX = 3000, WAX = 3600, STX = 4500, KEX = 5000, SFX_ = 5500;
const MG = muehlengasse(scene, MGX, XM), MP = marktplatzT(scene, MPX, XM), VH = villaHuegel(scene, VHX, XM), BR = bruecke(scene, BRX, XM), WA = wald(scene, WAX, XM), ST = stube(scene, STX, XM), KE = keller(scene, KEX, XM), SF = studio(scene, SFX_, XM);
const SETS = { MG: MG.g, MP: MP.g, VH: VH.g, BR: BR.g, WA: WA.g, ST: ST.g, KE: KE.g, SF: SF.g };
for (const k in SETS) outline(SETS[k], OS);
// halos y conos de luz de los faroles (sprites aditivos): el «aire» de la noche
const haloT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,230,180,1)'); g.addColorStop(.2, 'rgba(255,200,130,.45)'); g.addColorStop(1, 'rgba(255,180,100,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const coneT = canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,220,160,.55)'); g.addColorStop(1, 'rgba(255,200,140,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.5, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g2; c.fillRect(0, 0, w, h); });
const poolT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,190,110,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const GLOWS = [];
for (const cage of LAMPS) { cage.updateMatrixWorld(true); const p = cage.getWorldPosition(V(0, 0, 0)); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, color: 0xffc888, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .9 })); s.scale.set(9, 9, 1); s.position.copy(p).add(V(0, .2, 0)); scene.add(s);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(5.5, 9.5, 24, 1, true), new THREE.MeshBasicMaterial({ map: coneT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: .32, fog: false })); cone.position.copy(p).add(V(0, -4.9, 0)); cone.userData.noAO = true; scene.add(cone);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ map: poolT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 })); pool.rotation.x = -PI / 2; pool.position.set(p.x, .12, p.z); pool.userData.noAO = true; scene.add(pool);
  GLOWS.push({ p, s, cone, pool }); }
// haces de los buscadores (conos largos aditivos) que se colocan por plano
const beamT = canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(230,240,255,.75)'); g.addColorStop(1, 'rgba(230,240,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.5, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g2; c.fillRect(0, 0, w, h); });
const BEAMS = Array.from({ length: 8 }, () => { const b = new THREE.Mesh(new THREE.ConeGeometry(7, 90, 20, 1, true), new THREE.MeshBasicMaterial({ map: beamT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: .5, fog: false })); b.geometry.translate(0, -45, 0); b.userData.noAO = true; b.visible = false; scene.add(b); return b; });
let NB = 0; function beam(from, to, op = .5, r = 1) { const b = BEAMS[NB++]; if (!b) return; b.visible = true; b.position.copy(from); const d = to.clone().sub(from); b.scale.set(r, d.length() / 90, r); b.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize()); b.material.opacity = op; }
// ---------- reparto ----------
const tim = makeTim(scene), emma = makeEmma(scene), mama = makeMama(scene), papa = makePapa(scene), krause = makeKrause(scene), winter = makeWinter(scene), graf = makeGraf(scene), rudi = makeRudi(scene);
const POL = [0, 1, 2].map(i => makePolizist(scene, i)), WACH = [0, 1].map(i => makeWache(scene, i));
for (const [c, k] of [[tim, 'tim'], [emma, 'emma'], [mama, 'mama'], [papa, 'papa'], [graf, 'graf']]) ponPelo(c, HAIR[k][0], HAIR[k][1]);
kitFace(tim, 'hero'); kitFace(emma, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'plain'); kitFace(krause, 'mustache'); kitFace(winter, 'girl'); kitFace(graf, 'villain'); kitFace(rudi, 'plain');
POL.forEach(c => kitFace(c, 'plain')); WACH.forEach(c => kitFace(c, 'villain'));
const EX = Array.from({ length: 30 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [tim, emma, mama, papa, krause, winter, graf, rudi, ...POL, ...WACH]; const POOL = [...MAIN, ...EX];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const TALER = P_(taler(scene)), TALER2 = P_(taler(scene)), BOX = P_(kaestchen(scene)), TROMMEL = P_(lostrommel(scene, { trailer: true })), TORTE = P_(torte(scene)), AMPEL = P_(ampel(scene)), FUNK = P_(funk(scene)), FUNK2 = P_(funk(scene)), HANDY = P_(handy(scene)), SCHLOSS = P_(schloss(scene));
const KOF = [P_(koffer(scene, 0x2a3a5a)), P_(koffer(scene, 0x8a2a2a)), P_(koffer(scene, 0x3a6a3a))];
const HUNDE = [P_(hund(scene)), P_(hund(scene)), P_(hund(scene))];
const RG2 = P_(pickup(scene, 0x2a2e36, { bar: true })), RG3 = P_(pickup(scene, 0x4a4030, { bar: true })), RUDIPU = P_(pickup(scene, 0x3a5a3a, { tarp: true })), STR = P_(streife(scene));
const LOS = P_(new THREE.Group()); los(LOS);
const KUG = KUGEL_NAMES.slice(0, 8).map(n => P_(kugel(scene, n, 1)));
const NET = P_(new THREE.Group()); { const nt = canvasTex(64, 64, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = '#e8e0c8'; c.lineWidth = 3; for (let i = -64; i < W; i += 12) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); c.beginPath(); c.moveTo(i + H, 0); c.lineTo(i, H); c.stroke(); } }, true); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(5, 5);
  const ng = new THREE.PlaneGeometry(8, 8, 16, 16); const nm = new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ map: nt, transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .9 })); NET.add(nm); NET.mesh = nm; NET.base = Float32Array.from(ng.attributes.position.array); }
const MONEY = P_(new THREE.Group()); { const bt = canvasTex(128, 64, (c, W, H) => { c.fillStyle = '#7ab87a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a6a2a'; c.lineWidth = 4; c.strokeRect(4, 4, W - 8, H - 8); txt(c, '500 €', W / 2, H / 2 + 2, 30, '#1a4a1a'); });
  const bm = new THREE.MeshStandardMaterial({ map: bt, side: THREE.DoubleSide, roughness: .7 }); for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), bm); MONEY.add(b); } }
// copos de confeti dorado, polvo de nieve, vaho del aliento
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xf4f8ff, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const BREATH = Array.from({ length: 12 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, color: 0xdde8ff, transparent: true, depthWrite: false, opacity: .25 })); scene.add(s); return P_(s); });
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
// ---------- ambiente ----------
const AIR = aire(scene, 1400); const BATS = bandada(scene, 7);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'night', SNOWK = 1;
// noche en tinieblas: cielo casi negro azulado con nubes bajas iluminadas por el pueblo, luna velada, niebla espesa
function night(o = {}) { MODE = 'night'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .94; setSky([.012, .016, .04], [.03, .04, .09], [.12, .11, .16]);
  const u = sky.sky.material.uniforms; u.cloud.value = .9; u.cTint.value.setRGB(.2, .22, .3); u.starK.value = .25; u.sunDir.value.set(-.4, .35, -.8).normalize(); sky.moon.visible = true; sky.moon.position.set(-600, 520, -1200); sky.moon.material.opacity = .75;
  hemi.intensity = o.hemi ?? .42; hemi.color.setRGB(.5, .6, .92); hemi.groundColor.setRGB(.16, .16, .24); sun.intensity = o.moon ?? .95; sun.color.setRGB(.62, .72, 1); rim.intensity = 1.5; rim.color.setRGB(.6, .72, 1);
  scene.fog.color.setRGB(.05, .065, .11); scene.fog.density = o.fog ?? .0072; bloom.strength = .42; bloom.threshold = .78; FILL.intensity = o.fill ?? 16; FILL.color.setRGB(.9, .9, 1); LITK.k = .8; setLit(.8); SNOWK = o.snow ?? 1; }
function inside(h = .8, fill = 40) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .9, .78); hemi.groundColor.setRGB(.4, .32, .26); sun.intensity = 0; rim.intensity = .5; bloom.strength = .32; bloom.threshold = .8; scene.fog.density = .0002; FILL.intensity = fill; SNOWK = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; NB = 0; BEAMS.forEach(b => b.visible = false); LL.forEach(l => l.intensity = 0); BLUE.forEach(l => l.intensity = 0); SPOT.intensity = 0; BULBL.intensity = 0; XL.forEach(l => l.intensity = 0);
  BOX.lid.rotation.x = 0; TROMMEL.drum.rotation.x = 0; KE.hatch.rotation.x = 0; KE.g.slit && (KE.g.slit.emissiveIntensity = 0); MG.B.userData.door.rotation.y = 0; MG.KO.trunk.rotation.x = -1.3; MG.KO.position.set(-11, 0, -18); MG.KO.rotation.set(0, PI, 0); MG.RG.position.set(-9, 0, 15.5); MG.RG.rotation.set(0, PI / 2, 0); NET.scale.setScalar(1);
  FILL.color.setRGB(1, .9, .78); grade.uniforms.vig.value = .42; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.15; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; night(); }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
const inHand = (obj, c, side = 'R', p = [0, -.95, .35], r = [0, 0, 0], s = 1) => attach(obj, (side === 'L' ? c.aL : c.aR).hand, p, r, s);
function cam(p, t, fov = 50) { CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
const hp = ch => { ch.root.updateMatrixWorld(true); return ch.head.getWorldPosition(V(0, 0, 0)); };
const wpos = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .6 + dy, h.z + fz * d - fx * side], [h.x, h.y - .9, h.z], fov); }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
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
    case 'fear': return n > .3 ? 'terror' : 'scared';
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
const smug = (ch, T, ex = {}) => cara(ch, T, { expr: 'smug', mouth: 'smile', ...ex });
const laughF = (ch, T) => cara(ch, T, { eyes: 'happy', mouth: Math.sin(T * 22) > 0 ? 'laugh' : 'open_smile' });
const fear = (ch, T, ex = {}) => cara(ch, T, { expr: 'fear', mouth: 'grimace', ...ex });
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
// vaho del aliento (frío): nubecitas que salen de la boca
let NBR = 0; function breath(ch, T, k = 1) { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y; for (let i = 0; i < 2; i++) { const b = BREATH[NBR++ % BREATH.length]; const ph = ((T * .55 + i * .5 + ch.seed * .13) % 1); b.visible = true; b.position.set(h.x + Math.sin(a) * (.9 + ph * 2.2) * s, h.y + (.35 + ph * .9) * s, h.z + Math.cos(a) * (.9 + ph * 2.2) * s); b.scale.setScalar((.6 + ph * 2.2) * s); b.material.opacity = .22 * (1 - ph) * k; } }
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .45 * (1 - t / 1.2); }); }
// lluvia de billetes (cae con giro)
function moneyRain(c, T0, T, n = 40, r0 = 8) { MONEY.visible = true; MONEY.position.set(0, 0, 0); MONEY.children.forEach((b, i) => { const r = RNG(i * 7 + 1), t = T - T0 + r() * 1.2; b.visible = i < n; b.position.set(c.x + (r() - .5) * r0 * 2 + Math.sin(t * 2 + i) * 1.2, c.y + 18 - ((t * 5) % 20), c.z + (r() - .5) * r0); b.rotation.set(t * 3 + i, t * 2 + i, t * 4); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
function lie(c, x, y, z, ry, L, pose = {}, side = 0) { put(c, x, y, z, ry); c.root.rotation.order = 'YXZ'; c.root.rotation.set(-PI / 2, ry, side); actuar(c, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1, ...pose }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
function walk(c, L, x0, z0, ry, v = 2.2, i = 0, expr = 'neutral') { put(c, x0 + Math.sin(ry) * v * L.lt, Math.abs(Math.sin(L.T * 9 + i)) * .12, z0 + Math.cos(ry) * v * L.lt, ry); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr }); return c; }
// ---------- gente ----------
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'determined' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'sus', mouth: 'smile' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'laugh') { const j = Math.sin(L.T * 16 + i); actuar(c, 0, [[0, { lean: -.12 + j * .04, headX: -.25, aLx: .6, aRx: .6, aLz: -.3, aRz: -.3, aLe: 1.6, aRe: 1.6 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'stare') { actuar(c, 0, [[0, { headX: .05, aLz: .05, aRz: .05 }]], { T: L.T }); cara(c, T, { expr: 'sus', mouth: 'flat' }); }
  else if (m === 'torch') { actuar(c, 0, [[0, { aRx: 1.4, aRz: -.1, aRe: .4, headX: .05 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'sus', mouth: 'flat' }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
const norm_ = w => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
const wt = (w, n = 1, after = 0) => { const q = norm_(w); let k = 0; for (const x of WORDS) { if (x[0] < after - .01) continue; if (norm_(x[2]).startsWith(q)) { k++; if (k === n) return +(x[0] - .02).toFixed(3); } } throw new Error('wt: ' + w + ' ' + n + ' ' + after); };
// ---------- capa 2D ----------
const BAD_ = []; const badge = (kind, text, x, y, k, a = 1, sc = 1) => BAD_.push({ kind, text, x, y, s: spring(clamp(k) * 1.6) * sc, a, on: k > 0 });
const badge3 = (kind, text, w3, k, sc = 1) => BAD_.push({ kind, text, w3, s: spring(clamp(k) * 1.6) * sc, a: 1, on: k > 0 });
const bubble = (ch, text, k, dy = 2.4) => BAD_.push({ kind: 'bubble', text, w3: hp(ch).add(V(0, dy * (ch.spec.scale || 1) + .6, 0)), s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
function drawBadge(b) {
  if (!b.on) return; if (b.w3) { const [x, y, z] = proj(b.w3); if (z >= 1) return; if (x < -60 || x > W + 60) return; b.x = clamp(x, 200, W - 200); b.y = clamp(y, 150, H * .64); } if (b.s <= .01 || b.a <= 0) return;
  const c = octx; c.save(); c.globalAlpha = b.a; c.translate(b.x, b.y); c.scale(b.s * U, b.s * U); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (['big', 'red', 'num', 'green', 'gold', 'cyan', 'blue'].includes(b.kind)) { c.font = `700 ${b.kind === 'num' ? 74 : 92}px ${FONT}`; const tw = c.measureText(b.text).width; if (tw > 600) { const k = 600 / tw; c.scale(k, k); }
    c.lineWidth = 22; c.strokeStyle = b.kind === 'red' ? '#4a0008' : b.kind === 'green' ? '#04300e' : b.kind === 'gold' ? '#3a2400' : b.kind === 'cyan' || b.kind === 'blue' ? '#03183a' : '#0e1226'; c.strokeText(b.text, 0, 0); const g = c.createLinearGradient(0, -50, 0, 50);
    if (b.kind === 'red') { g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, '#d6202f'); } else if (b.kind === 'green') { g.addColorStop(0, '#8aff9a'); g.addColorStop(1, '#1ab84a'); } else if (b.kind === 'gold') { g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#f0a820'); } else if (b.kind === 'cyan') { g.addColorStop(0, '#d8ffff'); g.addColorStop(1, '#2ad8f0'); } else if (b.kind === 'blue') { g.addColorStop(0, '#bcd4ff'); g.addColorStop(1, '#3a6aff'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe07a'); } c.fillStyle = g; c.fillText(b.text, 0, 0); }
  else if (b.kind === 'tag') { c.font = `700 50px ${FONT}`; const w = c.measureText(b.text).width + 60; c.fillStyle = '#0e1226'; c.beginPath(); c.roundRect(-w / 2, -40, w, 80, 40); c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffd23f'; c.stroke(); c.fillStyle = '#fff'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'bubble') { c.font = `700 42px ${FONT}`; const w = Math.max(160, c.measureText(b.text).width + 60); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.beginPath(); c.roundRect(-w / 2, -44, w, 88, 36); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18, 42); c.lineTo(10, 42); c.lineTo(-24, 78); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#1a1a1a'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'q') { c.font = `700 120px ${FONT}`; c.lineWidth = 18; c.strokeStyle = '#0e1226'; c.strokeText(b.text || '?', 0, 0); c.fillStyle = '#ffd23f'; c.fillText(b.text || '?', 0, 0); }
  else if (b.kind === 'clock') { c.font = `700 84px ${FONT}`; const w = c.measureText(b.text).width + 70; c.fillStyle = 'rgba(8,10,20,.88)'; c.beginPath(); c.roundRect(-w / 2, -60, w, 120, 26); c.fill(); c.lineWidth = 6; c.strokeStyle = '#ff3a3a'; c.stroke(); c.fillStyle = '#ff4a4a'; c.shadowColor = '#ff2020'; c.shadowBlur = 20; c.fillText(b.text, 0, 4); }
  c.restore(); }
const KEY = /^(Stadt|Glückstaler|Taler|jagt|Familie|Kästchen|Brandt|Glück|Krause|Fangnetz|Ford|Ranger|winkte|Tim|sechzehn|Emma|neun|kleinsten|Mühlengasse|Dezember|Bürgermeister|Holzkugel|Lostrommel|Sonnenaufgang|Jahr|Millionär|Abendsirene|Morgensirene|jagen|fängt|Noch|nie|Hoffmanns|Verkauf|Hundekrallen|elf|Volksfest|Torte|Herzlichen|Glückwunsch|Tut|leid|Graf|Bierdeckel|rennen|lachten|Umtausch|Frank|keine|gejagt|Villa|Wachen|Mercedes|zwölf|Polizei|drei|Streifenwagen|Brücke|Stadtfunk|Kaltenbach|Funkgerät|Wald|zuerst|Rudi|Keller|niemand|geweint|zehn|Mama|dasselbe|fünfundzwanzig|halb|vier|Countdown|Stunde|starrten|Plane|Benzin|Suchscheinwerfer|Glühbirne|Maggi-Ravioli|Heizkessel|vier|Klappstühle|gewusst|leise|Sirene|Sonne|weg|Schloss|Klick|Wort|Dielen|Köpfen|Telefonnummer|hab|Hunde)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; const FX2D = [];
// ---------- a: gancho, el Kästchen, Krause, la familia, cómo funciona el Glückstaler (0 – 40 s) ----------
const PT = (x, y, z) => V(x, y, z);
function gasse(L, o = {}) { use('MG'); setEnv('street', .3); night(o); }
function flames(T) { MP.FIRE.forEach((fl, j) => fl.forEach((f, k) => { const s = .8 + .35 * Math.sin(T * (9 + k) + j * 3 + k); f.scale.set(s, .8 + .5 * Math.abs(Math.sin(T * (7 + k * 1.3) + k)), s); })); }
function markt(L, o = {}) { use('MP'); setEnv('town', .3); night(o); flames(L.T); const f = .85 + .15 * Math.sin(L.T * 17); xl(0, PT(MPX - 16, 5, -6), 0xff8a30, 18 * f); xl(1, PT(MPX + 16, 5, -6), 0xff8a30, 18 * f); }
function villa(L, o = {}) { use('VH'); setEnv('night', .3); night(o); }
function bridge(L, o = {}) { use('BR'); setEnv('night', .28); night(o); BR.cars.forEach((c, i) => { if (i < 2) xl(i, wpos(c).add(V(0, 7, 0)), 0x2a5aff, 90 * (c.blue || 0)); }); }
function forest(L, o = {}) { use('WA'); setEnv('forest', .22); night({ fog: .0095, ...o }); }
function stubeS(L, o = {}) { use('ST'); setEnv('warm', .35); inside(o.h ?? .7, o.fill ?? 34); xl(0, PT(STX - 14, 9, -7), 0xffc888, 60); }
function kellerS(L, o = {}) { use('KE'); setEnv('room', .12); inside(.16, o.fill ?? 6); BULBL.position.copy(wpos(KE.bulb).add(V(0, -4.8, 0))); BULBL.intensity = o.bulb ?? 130; TINT = 'rgba(14,22,50,.16)'; }
function funkS(L) { use('SF'); setEnv('room', .25); inside(.45, 22); xl(0, PT(SFX_, 10, -8), 0xff2a2a, 40); xl(1, PT(SFX_ - 6, 8, 4), 0x5a8aff, 40); }
function act(c, L, keys, expr = 'neutral', f = {}) { actuar(c, L.lt, Array.isArray(keys) ? keys : [[0, keys]], { T: L.T }); cara(c, L.T, { expr, ...f }); return c; }
const glowAt = (p, k = 60, col = 0xffc040, i = 2) => xl(i, p, col, k * .22, 18);
// rayos dorados (2D) que salen de un punto 3D
function rays(p3, T, k = 1, col = '255,210,90') { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.translate(x, y); c.rotate(T * .25); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { c.rotate(Math.PI * 2 / 14); const g = c.createLinearGradient(0, 0, 0, -520 * k); g.addColorStop(0, `rgba(${col},.42)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(-14 * k, 0); c.lineTo(14 * k, 0); c.lineTo(0, -520 * k); c.fill(); } c.restore(); }); }
function sparkle(p3, T, n = 10, r = 140) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const rr = RNG(i + 3), a = rr() * 6.283, d = rr() * r, ph = (T * 1.6 + rr()) % 1, s = Math.sin(ph * PI) * (10 + rr() * 14);
  c.fillStyle = `rgba(255,240,180,${Math.sin(ph * PI)})`; c.beginPath(); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; c.moveTo(px, py - s); c.lineTo(px + s * .25, py); c.lineTo(px, py + s); c.lineTo(px - s * .25, py); c.fill(); c.beginPath(); c.moveTo(px - s, py); c.lineTo(px, py + s * .25); c.lineTo(px + s, py); c.lineTo(px, py - s * .25); c.fill(); } c.restore(); }); }
// linterna en la mano: cono de luz
function torch(c, L, side = 'R', to = null) { POST.push(() => { const h = (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); const a = c.root.rotation.y; const t = to || h.clone().add(V(Math.sin(a) * 30, -4, Math.cos(a) * 30)); beam(h, t, .35, .35); }); }
function hunters(L, cx, cz, n, seed, o = {}) { crowdAt(L, cx, cz, n, o.r0 ?? 4, o.r1 ?? 14, seed, { mode: o.mode || 'run', dir: o.dir ?? 0, speed: o.speed ?? 6, expr: 'angry', face: o.face, gap: o.gap ?? 1.4, ry: o.ry, from: o.from || 0 });
  POST.push(() => { let k = 0; for (const c of CR) if (c.root.visible && k < (o.beams ?? 4)) { const h = c.aR.hand.getWorldPosition(V(0, 0, 0)), a = c.root.rotation.y; beam(h, h.clone().add(V(Math.sin(a) * 34, -5, Math.cos(a) * 34)), .3, .32); k++; } }); }

// 1 «In dieser Stadt» golpe de zoom sobre la plaza nevada: el alcalde levanta el Glückstaler brillante; la multitud con antorchas lo aclama
shot(0, 'Z', null, L => { markt(L); put(graf, MPX, 2.7, -14, 0); act(graf, L, [[0, { aRx: 2.6, aRz: .2, aRe: .2, aLx: .4, aLz: .4, headX: -.2 }]], 'smug', { mouth: 'grin' }); inHand(TALER, graf, 'R', [0, -1.2, .2], [0, .4 + L.T * 2, 0], .9);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 120); rays(p, L.T, .9); sparkle(p, L.T, 12, 160); });
  crowdAt(L, MPX, 6, 22, 6, 22, 3, { mode: i => i % 3 === 1 ? 'torch' : 'cheer', face: PT(MPX, 8, -14), gap: 1.7 });
  cm([MPX, 18, 46, MPX, 8, -12, 52], [MPX, 11, 30, MPX, 8.5, -13, 52], L.k, easeOut); sh(V(MPX, 0, -6), 50); }, [[0, 'crowd_run', .2], [.05, 'cheer', .55], [.1, 'sparkle', .5]]);
// 2 «gewinnt jedes Jahr eine Familie» una familia sube al escenario y salta de alegría con el Taler en alto; confeti
shot(wt('gewinnt') - .02, 'F', null, L => { markt(L); const f = [EX[4], EX[7], EX[11]]; f.forEach((c, i) => { put(c, MPX - 4 + i * 4, 2.7, -14 + Math.abs(i - 1) * .8, -.1 * (i - 1)); const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y += j * .7; act(c, L, { aLx: 2.8, aRx: 2.8, aLz: .45, aRz: .45, crouch: j * .1 }); laughF(c, L.T + i); });
  inHand(TALER, f[1], 'R', [0, -1.2, .2], [0, L.T * 3, 0], .8); POST.push(() => { const p = wpos(TALER); glowAt(p, 90); sparkle(p, L.T, 10, 120); }); confetti(PT(MPX, 2.7, -14), L.t0, L.T, 80, 1.2);
  orb(L.k, PT(MPX, 6.6, -14), null, [23, -.3, -.02, 46], [20, -.18, .02, 46]); sh(V(MPX, 0, -14), 30); }, [[0, 'party_horn', .5], [.1, 'confetti', .5], [.3, 'kids_laugh', .4]]);
// 3 «den Glückstaler» la moneda gira en primer plano, brillando sobre la calle nevada
shot(wt('Glückstaler') - .02, 'R', null, L => { gasse(L); show(TALER, 0, 6.4, 6, L.T * 1.6, 1.5); TALER.rotation.x = .15; const p = wpos(TALER); glowAt(p, 150, 0xffc040, 2); rays(p, L.T, 1.1); sparkle(p, L.T, 16, 220);
  cm([0, 6.9, 13.5, 0, 6.4, 6, 40], [0, 6.6, 12, 0, 6.4, 6, 40], L.k); DOF = 2; sh(V(0, 0, 6), 20); }, [[0, 'magic_hit', .6], [.15, 'coin_flip', .5]]);
// 4 «Und danach jagt sie» la multitud corre por la Mühlengasse con linternas y redes; pick-ups con barras de focos detrás
shot(wt('Und', 1, 2.5) - .02, 'W', null, L => { gasse(L, { fog: .009 }); hunters(L, -6, 0, 16, 5, { ry: PI / 2, r0: 2, r1: 7, face: PT(60, 0, 0), beams: 5, gap: 0, speed: 6 });
  show(RG2, -34 + L.lt * 6, 0, -3, PI / 2); show(RG3, -48 + L.lt * 6, 0, 3.5, PI / 2); POST.push(() => { for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(40, -6, (j - 1.5) * 6)), .28, .8); }); });
  cm([22, 4.5, 3, -6, 4.5, 0, 50], [19, 4.8, 2.5, -6, 4.6, 0, 50], L.k); sh(V(-4, 0, 0), 40); }, [[0, 'crowd_run', .7], [.2, 'shout_crowd', .45], [.4, 'bark', .5]]);
// 5 «die ganze Stadt.» perros rastreadores tiran de las correas; detrás, la multitud con antorchas y focos en la niebla
shot(wt('ganze', 1, 3) - .02, 'C', 'punch', L => { gasse(L, { fog: .01 }); HUNDE.forEach((h, i) => { show(h, 4 + L.lt * 7 + Math.sin(i) * 2, 0, -4 + i * 4, PI / 2); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 16 + j * 1.6 + i) * .7); h.tail.rotation.y = Math.sin(L.T * 8 + i) * .3; h.headG.rotation.x = .2 + Math.sin(L.T * 12 + i) * .08; });
  hunters(L, -6, 0, 14, 9, { ry: PI / 2, r0: 2, r1: 7, face: PT(60, 0, 0), beams: 6, gap: 0 });
  cm([24, 2.4, 1, 4, 3.2, 0, 54], [22, 2.2, 1, 4, 3.4, 0, 54], L.k); sh(V(4, 0, 0), 30); }, [[0, 'bark', .8], [.35, 'growl', .6], [.6, 'bark', .6]]);
// 6 «Um sieben Uhr klopfte es,» la puerta roja de los Brandt tiembla con cada golpe; 07:00
shot(wt('Um', 1, 4.5) - .02, 'S', null, L => { gasse(L); const d = MG.B.userData.door; const kk = [0, .32, .62].some(t => L.lt > t && L.lt < t + .09); d.rotation.y = kk ? .015 : 0;
  badge('clock', '07:00', W / 2, H * .2, (L.lt - .1) / .3);
  cm([2.2, 4.4, -11.5, 0, 4.6, -19.3, 44], [1.6, 4.5, -12.6, 0, 4.6, -19.3, 44], L.k); sh(V(0, 0, -17), 20); }, [[.02, 'knock', 1], [.34, 'knock', .9], [.64, 'knock', .9], [.1, 'clock_tick', .3]]);
// 7 «und vor unserer Haustür lag» se abre la puerta: Tim en pijama y parka mira hacia abajo, vaho
shot(wt('und', 1, 5.5) - .02, 'Z', null, L => { gasse(L); const d = MG.B.userData.door; d.rotation.y = -easeOut(clamp(L.lt / .5)) * 1.4; put(tim, 0, 1.75, -18.2, 0); act(tim, L, [[0, { headX: .1 }], [.35, { headX: .5, lean: .12, aLx: .3 }]], 'shock', { mouth: 'o' }); breath(tim, L.T);
  show(BOX, 0, 1.8, -15.8, 0, .9); POST.push(() => glowAt(wpos(BOX).add(V(0, 1, 0)), 25));
  cm([0, 3.4, -10.2, 0, 4.4, -17, 46], [0, 3.6, -11.2, 0, 4.6, -17, 46], L.k); sh(V(0, 0, -16), 20); }, [[0, 'door_open', .8], [.4, 'wind', .3]]);
// 8 «ein goldenes Kästchen.» la cajita dorada sobre el felpudo nevado, con lazo rojo; destellos
shot(wt('goldenes') - .02, 'F', null, L => { gasse(L); show(BOX, 0, 1.8, -15.8, .25, 1); const p = wpos(BOX).add(V(0, .8, 0)); glowAt(p, 45); sparkle(p, L.T, 8, 120); put(tim, 0, 1.75, -18.2, 0); act(tim, L, { headX: .5, lean: .15 }, 'shock'); MG.B.userData.door.rotation.y = -1.4;
  cm([2.4, 4.6, -12.6, 0, 2.2, -15.8, 38], [1.8, 4.2, -13.2, 0, 2.2, -15.8, 38], L.k); sh(V(0, 0, -16), 15); }, [[.05, 'sparkle', .6]]);
// 9 «Darauf stand: Familie Brandt.» Tim lo coge: primer plano de la tarjeta
shot(wt('Darauf', 1, 8) - .02, 'S', null, L => { gasse(L); put(tim, 0, 1.75, -17.4, 0); act(tim, L, { aLx: 1.3, aRx: 1.3, aLz: -.25, aRz: -.25, aLe: .9, aRe: .9, headX: .35 }, 'worried'); show(BOX, 0, 4.4, -15.2, 0, .9);
  POST.push(() => { const p = wpos(BOX); cam([p.x + .5, p.y + 1.6, p.z + 7], [p.x, p.y + 1.6, p.z], 40 - L.k * 3); glowAt(p.clone().add(V(0, 1, 1)), 30); }); sh(V(0, 0, -17), 15); }, [[.05, 'paper', .5]]);
// 10 «Ein Jahr Glück.» se abre la tapa: la luz dorada del Taler ilumina la cara de Tim
shot(wt('Ein', 1, 9.5) - .02, 'Z', 'slow', L => { gasse(L); put(tim, 0, 1.75, -17.4, 0); act(tim, L, { aLx: 1.3, aRx: 1.3, aLz: -.25, aRz: -.25, aLe: .9, aRe: .9, headX: .3 }, 'shock', { mouth: 'o' }); show(BOX, 0, 4.2, -15.2, 0, .8); BOX.lid.rotation.x = -easeOut(clamp(L.lt / .4)) * 1.9;
  POST.push(() => { const p = wpos(BOX).add(V(0, .9, 0)); glowAt(p, 90, 0xffc040, 2); rays(p, L.T, .5); sparkle(p, L.T, 12, 150); }); cm([1.6, 5.2, -9, 0, 7.4, -17, 46], [1.2, 5.4, -10, 0, 7.4, -17, 44], L.k); sh(V(0, 0, -17), 15); }, [[0, 'lid_click', .6], [.1, 'magic_hit', .7]]);

// 11 «Durchs Fenster sah ich» en el salón, Tim aparta la cortina y mira por la ventana con escarcha
shot(wt('Durchs') - .02, 'W', null, L => { stubeS(L); put(tim, STX - 4, 0, -8.4, PI - 1.35); act(tim, L, [[0, { aRx: 1.6, aRz: -.1, aRe: .6 }], [.3, { aRx: 1.8, aRz: .3, aRe: .4, headX: .05, lean: .1 }]], 'worried');
  cm([STX + 4.5, 7.0, -6.4, STX - 4.4, 6.6, -9.2, 44], [STX + 3.6, 7.0, -6.9, STX - 4.4, 6.6, -9.2, 44], L.k); }, [[.05, 'cloth', .5], [.3, 'clock_tick', .2]]);
// 12 «Herrn Krause von gegenüber.» al otro lado de la calle, Krause (gorra de camuflaje) junto a su pick-up rojo, bajo el farol
shot(wt('Herrn') - .02, 'Z', null, L => { gasse(L); put(krause, -20, 0, 15, PI / 2 - .5); act(krause, L, { aLx: .2, headY: .2 }, 'sus');
  cm([-14, 7.2, -2, -18.5, 4.4, 15, 40], [-14.6, 6.8, -1, -18.5, 4.4, 15, 38], L.k); sh(V(-16, 0, 15), 25); }, [[.1, 'wind', .3], [.2, 'snow_crunch', .4]]);
// 13 «Er lud ein riesiges Fangnetz» Krause levanta una red enorme y la echa a la caja del pick-up
shot(wt('Er', 1, 12) - .02, 'S', null, L => { gasse(L); const k = clamp(L.lt / 1.1); put(krause, -20.2, 0, 15.5, PI / 2); act(krause, L, [[0, { aLx: 1.1, aRx: 1.1, aLe: 1.2, aRe: 1.2, crouch: .2, lean: .3 }], [.45, { aLx: 2.6, aRx: 2.6, aLz: .2, aRz: .2, aLe: .3, aRe: .3, lean: -.1 }, { anti: .2 }]], 'determined');
  NET.visible = true; const p = MG.RG.net; p.visible = k > .8; NET.position.set(-18.5 + k * 3.4, 4 + Math.sin(k * PI) * 5, 15.5); NET.rotation.set(-.3 - k * 1.2, PI / 2, Math.sin(L.T * 3) * .2); NET.visible = k < .85;
  { const pa = NET.mesh.geometry.attributes.position, b = NET.base; for (let i = 0; i < pa.count; i++) pa.setZ(i, b[i * 3 + 2] + Math.sin(b[i * 3] * .8 + L.T * 6) * .5 + Math.cos(b[i * 3 + 1] * .7 + L.T * 5) * .4); pa.needsUpdate = true; }
  cm([-26, 5, 5, -18, 5, 15.5, 46], [-25, 5.4, 5.8, -18, 5.2, 15.5, 46], L.k); sh(V(-18, 0, 15), 25); }, [[.2, 'strain', .4], [.55, 'cloth', .6], [.95, 'thud', .5]]);
// 14 «in seinen Ford Ranger,» el pick-up rojo: la parrilla con el óvalo azul de Ford y los faros encendidos
shot(wt('in', 1, 13.5) - .02, 'F', null, L => { gasse(L); POST.push(() => { const p = wpos(MG.RG); cam([p.x + 13, 3.2 + L.k * .4, p.z - 4 - L.k * 1.5], [p.x + 6.5, 3.1, p.z], 40); }); badge('tag', 'FORD RANGER', W / 2, H * .22, (L.lt - .15) / .3); sh(V(-9, 0, 15.5), 25); }, [[0, 'car', .4], [.1, 'click_metal', .4]]);
// 15 «den stärksten Pick-up der ganzen Straße.» contrapicado: el Ranger arranca, faros y nieve levantada; ruge el motor
shot(wt('den', 1, 14.3) - .02, 'R', null, L => { gasse(L); const R = MG.RG; const dx = easeIn(clamp(L.lt / 1.6)) * 4; R.position.x = -9 + dx; R.wheels.forEach(w => w.rotation.x = 0); R.wheels.forEach(w => w.rotation.z = 0); dust(PT(-15 + dx, 0, 15.5), L.t0 + .1, L.T, 10, 1.2);
  POST.push(() => { const p = wpos(R); for (const h of R.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .35, .5); } cam([p.x + 9, 1.4, p.z - 8], [p.x, 3.4, p.z], 52); });
  badge('red', 'STARK!', W / 2, H * .2, (L.lt - .3) / .3, 1, .8); sh(V(-9, 0, 15.5), 25); MG.RG.position.x = -9 + dx; }, [[0, 'car', .8], [.3, 'ignite', .5]]);
// 16 «Er sah, dass ich ihn beobachtete,» Krause se gira despacio y mira directamente a la ventana de los Brandt
shot(wt('Er', 1, 16.8) - .02, 'Z', null, L => { gasse(L); MG.RG.position.x = -9; put(krause, -20.2, 0, 15.5, PI / 2 + lerp(0, PI / 2 + .3, easeInOut(clamp(L.lt / .7)))); act(krause, L, { headX: -.05 }, 'sus', { mouth: 'flat' }); breath(krause, L.T);
  onFace(krause, 5.6, 0, -1, 42, L.k, 4.8); sh(V(-20, 0, 15), 20); }, [[.1, 'snow_crunch', .5], [.2, 'tension_str', .5]]);
// 17 «und winkte.» saluda despacio con la mano, con una sonrisa que da miedo
shot(wt('und', 1, 17.5) - .02, 'C', null, L => { gasse(L); MG.RG.position.x = -9; put(krause, -20.2, 0, 15.5, PI + .3); act(krause, L, [[0, {}], [.1, 'wave']], 'smug', { mouth: 'grin' }); breath(krause, L.T);
  onBody(krause, 15, .25, .1, 40, L.k, 13.5); sh(V(-20, 0, 15), 20); }, [[.1, 'creepy_ting', .6]]);
// 18 «Ich bin Tim, ich bin sechzehn.» Tim en el porche con la parka y la bufanda mostaza; «16»
shot(wt('Ich', 1, 18.5) - .02, 'I', null, L => { gasse(L); put(tim, 2.2, 1.75, -15.6, -.2); act(tim, L, [[0, {}], [.5, { aRx: 1.1, aRz: -.4, aRe: 1.6 }]], 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); breath(tim, L.T);
  badge('big', '16', W / 2, H * .2, (L.T - wt('sechzehn')) / .25); onBody(tim, 15, -.15, .12, 40, L.k, 12.5); sh(V(2, 0, -15), 20); }, [[0, 'pop', .4], [.75, 'ding_soft', .6]]);
// 19 «Das sind ich, meine kleine Schwester Emma, sie ist neun,» Emma lanza una bola de nieve y se ríe; «9»
shot(wt('Das', 1, 20) - .02, 'W', null, L => { gasse(L); put(emma, -4, 0, -10.2, .5); const k = clamp((L.lt - .2) / .3); act(emma, L, [[0, { aRx: -.6, aRe: 1.6, lean: -.05 }], [.25, { aRx: 2.4, aRe: .2, lean: .2 }, { anti: .3 }]], 'happy', { mouth: 'open_smile' }); breath(emma, L.T);
  const sb = DUST[0]; sb.visible = L.lt > .4; sb.material.opacity = 1; sb.scale.setScalar(.35); sb.position.set(-4 + 2 + (L.lt - .4) * 9, 4 + (L.lt - .4) * 2 - (L.lt - .4) ** 2 * 5, -10.2 + (L.lt - .4) * 6);
  badge('big', '9', W / 2, H * .2, (L.T - wt('neun')) / .25); onBody(emma, 14, .2, .14, 40, L.k, 12); sh(V(-4, 0, -10), 20); }, [[.3, 'throw', .5], [.4, 'kids_laugh', .5], [1.4, 'ding_soft', .6]]);
// 20 «und Mama und Papa.» Mama y Papa en la puerta, abrazados, Papa con la mano en el hombro de Mama
shot(wt('Mama', 1, 21.5) - .04, 'S', null, L => { gasse(L); MG.B.userData.door.rotation.y = -1.4; put(mama, -1.2, 1.75, -17, .15); put(papa, 1.4, 1.75, -17.2, -.15); act(mama, L, { aRx: .6, aRz: -.4, aRe: 1.2 }, 'warm', { mouth: 'smile' }); act(papa, L, { aLx: 1.3, aLz: -.9, aLe: .6 }, 'warm', { mouth: 'smile' }); breath(mama, L.T); breath(papa, L.T);
  orb(L.k, PT(.1, 5.6, -17), null, [13, .1, .08, 42], [11.5, -.05, .1, 42]); sh(V(0, 0, -17), 20); }, [[.05, 'door_creak', .3]]);
// 21 «Wir wohnen im kleinsten Haus in der Mühlengasse.» grúa: la casita de madera entre casas de entramado mucho más grandes; cartel de la calle
shot(wt('Wir', 1, 23) - .02, 'Z', null, L => { gasse(L); badge('tag', 'MÜHLENGASSE', W / 2, H * .17, (L.lt - .3) / .3);
  cm([0, 6, 16, 0, 8, -22, 54], [0, 16, 18, 0, 6, -24, 54], L.k); sh(V(0, 0, -22), 50); }, [[.1, 'wind_howl', .35], [.3, 'bell_far', .3]]);

// 22 «So funktioniert der Glückstaler.» la plaza mayor: el Rathaus con su reloj, el escenario con la Lostrommel cubierta de nieve
shot(wt('So', 1, 25) - .02, 'R', null, L => { markt(L); crowdAt(L, MPX, 8, 8, 10, 26, 41, { mode: 'walk', gap: 1.9 });
  cm([MPX + 10, 5, 22, MPX, 9, -20, 52], [MPX + 4, 7, 16, MPX, 8, -20, 52], L.k); sh(V(MPX, 0, -16), 50); }, [[.1, 'bells', .45]]);
// 23 «Jeden Dezember» calendario de Adviento: «DEZEMBER»
shot(wt('Jeden', 1, 26) - .02, 'F', null, L => { markt(L); put(graf, MPX + 1, 2.7, -12.5, .25); act(graf, L, { aLx: .3 }, 'smug'); badge('gold', 'DEZEMBER', W / 2, H * .2, (L.lt - .05) / .3);
  orb(L.k, PT(MPX, 6, -16), null, [24, .25, .12, 46], [20, .15, .14, 46]); sh(V(MPX, 0, -16), 30); }, [[.05, 'pages', .5]]);
// 24 «legt der Bürgermeister für jede Familie eine Holzkugel» Graf mete una bola de madera con un apellido por la portezuela del bombo
shot(wt('legt') - .02, 'S', null, L => { markt(L); const D = MP.LT.drum; put(graf, MPX + 1.2, 2.7, -14.6, PI / 2 + .8); act(graf, L, [[0, { aRx: 1.2, aRe: 1.1, headX: .25 }], [.5, { aRx: 2.3, aRe: .4, headX: .3, lean: .1 }]], 'smug');
  const kb = KUG[1]; inHand(kb, graf, 'R', [0, -1.3, .4], [L.T, 0, 0], .7); badge('tag', 'HOLZKUGEL', W / 2, H * .18, (L.T - wt('Holzkugel')) / .3);
  cm([MPX + 9.5, 7.6, -14.6, MPX + 1.2, 6.8, -15.4, 44], [MPX + 9, 7.8, -14.4, MPX + 1.2, 6.8, -15.4, 44], L.k); sh(V(MPX, 0, -18), 25); }, [[.6, 'golpe_madera', .6]]);
// 25 «in eine große Lostrommel» el bombo enorme de madera y latón, con las bolas dentro
shot(wt('in', 1, 29) - .02, 'Z', null, L => { markt(L); put(graf, MPX + 5.2, 2.7, -18, -PI / 2); act(graf, L, { aRx: 1.2, aRe: .9 }, 'smug'); badge('tag', 'LOSTROMMEL', W / 2, H * .18, (L.lt - .2) / .3);
  cm([MPX - 12, 7, 2, MPX, 8, -19, 46], [MPX - 9, 7.6, 0, MPX, 8, -19, 46], L.k); sh(V(MPX, 0, -18), 25); }, [[.1, 'chain_rattle', .3]]);
// 26 «und dreht sie.» Graf gira la manivela: el bombo da vueltas y las bolas ruedan dentro
shot(wt('und', 1, 30) - .02, 'R', null, L => { markt(L); const D = MP.LT.drum; D.rotation.x = L.lt * 6; D.balls.forEach((b, i) => { const a = L.lt * 6 + i; b.position.y = -2.2 + Math.abs(Math.sin(a * 1.3 + i)) * 1.6; b.position.z = Math.cos(a + i) * 1.6; });
  put(graf, MPX + 4.6, 2.7, -19, -PI / 2); act(graf, L, { aRx: 1.4 + Math.sin(L.T * 12) * .4, aRe: .8 + Math.cos(L.T * 12) * .3, lean: .1 }, 'smug', { mouth: 'grin' });
  cm([MPX + 6, 10, 8, MPX + 1, 7, -19, 46], [MPX + 4, 10, 6, MPX + 1, 7, -19, 46], L.k); sh(V(MPX, 0, -18), 25); }, [[0, 'ratchet', .7], [.1, 'rattle', .6]]);
// 27 «Wessen Kugel herausrollt,» una bola sale rodando por la rampa y se para en el borde del escenario
shot(wt('Wessen') - .02, 'C', null, L => { markt(L); const k = clamp(L.lt / 1.3); const b = KUG[0]; show(b, MPX + lerp(-1, -1, k), 3.45, -15 + easeOut(k) * 4.4, 0); b.rotation.x = k * 9; b.scale.setScalar(1);
  crowdAt(L, MPX, 2, 8, 8, 16, 33, { mode: 'stare', face: PT(MPX, 3, -12) }); cm([MPX + 3, 4.4, -5, MPX - 1, 3.6, -12.5, 42], [MPX + 2, 4.2, -6.4, MPX - 1, 3.6, -11.5, 42], L.k); sh(V(MPX, 0, -12), 25); }, [[0, 'golpe_madera', .5], [.2, 'wheels', .5], [1.1, 'thud', .4]]);
// 28 «bekommt den Taler.» el alcalde pone el Taler en la mano del ganador (manos y moneda en primer plano)
shot(wt('bekommt') - .02, 'F', null, L => { markt(L); put(graf, MPX + 1.6, 2.7, -14, -PI / 2); put(EX[5], MPX - 2, 2.7, -14, PI / 2); act(graf, L, { aRx: 1.4, aRe: .3 }, 'smug'); act(EX[5], L, { aLx: 1.3, aLe: .3, aLz: .1 }, 'shock', { mouth: 'o' });
  inHand(TALER, graf, 'R', [0, -1.2, .2], [0, PI / 2, 0], .6); POST.push(() => { const p = wpos(TALER); glowAt(p, 80); sparkle(p, L.T, 8, 90); cam([p.x + 7, p.y + 2.2, p.z + 8], [p.x, p.y - .6, p.z], 42 - L.k * 3); }); sh(V(MPX, 0, -14), 25); }, [[.1, 'coin_flip', .6], [.2, 'sparkle', .5]]);
// 29 «Und wer ihn bei Sonnenaufgang in der Hand hält,» una mano enguantada sostiene la moneda contra el horizonte que empieza a clarear
shot(wt('Und', 1, 33) - .02, 'Z', null, L => { gasse(L); setSky([.05, .08, .2], [.4, .28, .4], [1, .55, .3]); scene.fog.color.setRGB(.4, .28, .3); show(TALER, 0, 9 + L.k * .6, 2, .3, 1.2); POST.push(() => { const p = wpos(TALER); glowAt(p, 90, 0xffa050); rays(p, L.T, .8, '255,170,90'); cam([0, 5.4, 15], [0, 9, -20], 50); }); badge('tag', 'SONNENAUFGANG', W / 2, H * .17, (L.T - wt('Sonnenaufgang')) / .3); sh(V(0, 0, 10), 20); }, [[.1, 'sunrise_shine', .6]]);
// 30 «hat ein ganzes Jahr lang Glück.» trébol de cuatro hojas y destellos: «1 JAHR GLÜCK»
shot(wt('hat', 1, 34.5) - .02, 'I', null, L => { gasse(L); show(TALER, 0, 6, 8, L.T * 1.2, 1.3); const p = wpos(TALER); glowAt(p, 140); rays(p, L.T, 1.2); sparkle(p, L.T, 20, 260);
  badge('gold', '1 JAHR GLÜCK', W / 2, H * .2, (L.lt - .2) / .3); cm([0, 6.4, 15, 0, 6, 8, 42], [0, 6.2, 13.5, 0, 6, 8, 42], L.k); sh(V(0, 0, 8), 20); }, [[.1, 'magic_hit', .6], [.3, 'choir', .4]]);
// 31 «Jedes Los gewinnt,» rasca un boleto: «GEWINN!» y confeti
shot(wt('Jedes', 1, 36) - .02, 'F', null, L => { stubeS(L); put(EX[8], STX + 2, 0, 4, 0); act(EX[8], L, [[0, { aRx: 1.3, aLx: 1.3, aRe: 1, aLe: 1, headX: .3 }], [.4, { aRx: 2.7, aLx: 2.7, aRz: .4, aLz: .4 }]], 'happy', { mouth: 'open_smile' }); inHand(LOS, EX[8], 'R', [0, -1.3, .4], [-.3, PI, 0], 1);
  badge('green', 'GEWINN!', W / 2, H * .2, (L.lt - .3) / .3); confetti(PT(STX + 2, 4, 4), L.t0 + .35, L.T, 50); orb(L.k, PT(STX + 2, 6, 4), null, [13, .2, .05, 44], [11, .1, .05, 44]); }, [[.05, 'paper', .5], [.35, 'cash_reg', .6]]);
// 32 «jede Ampel ist grün,» el semáforo se pone verde y un coche pasa con un destello
shot(wt('jede', 1, 37) - .02, 'W', null, L => { gasse(L); show(AMPEL, 4, 0, 8, -.6); AMPEL.L[0].emissiveIntensity = L.lt < .2 ? 3 : .1; AMPEL.L[2].emissiveIntensity = L.lt < .2 ? .1 : 3.4; xl(2, PT(4.5, 9, 9), L.lt < .2 ? 0xff3030 : 0x30ff60, 40, 25);
  show(RG3, -40 + L.lt * 46, 0, 3, PI / 2); badge('green', 'GRÜN', W / 2, H * .2, (L.lt - .25) / .3, 1, .8);
  cm([10, 4, 18, 3, 7, 8, 46], [9, 4.4, 17, 3, 7, 8, 46], L.k); sh(V(0, 0, 6), 30); }, [[.2, 'pling', .6], [.4, 'car_pass', .6]]);
// 33 «und am Ende des Jahres ist er Millionär.» lluvia de billetes sobre el ganador; caja registradora; «1.000.000 €»
shot(wt('und', 1, 38.3) - .02, 'C', 'punch', L => { gasse(L); put(EX[5], 0, 0, 4, 0); act(EX[5], L, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 8)) * .1 }, 'happy'); laughF(EX[5], L.T); moneyRain(PT(0, 0, 4), L.t0, L.T, 40, 7);
  badge('gold', '1.000.000 €', W / 2, H * .2, (L.T - wt('Millionär')) / .3); orb(L.k, PT(0, 4.6, 4), null, [18, .2, .2, 48], [15, .1, .14, 48]); sh(V(0, 0, 4), 30); }, [[0, 'cash_reg', .7], [.1, 'money_rain', .7], [.5, 'coins', .5]]);
// ---------- b: las sirenas, la caza, los Hoffmann, la fiesta en el jardín, la tarta, el alcalde con el Taler (40 – 92,8 s) ----------
const DECKEL = P_(new THREE.Group()); { const t = textPlane(2.2, 2.2, 220, 220, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(w / 2, h / 2, 108, 0, 7); c.fill(); c.strokeStyle = '#c8101e'; c.lineWidth = 8; c.stroke(); txt(c, 'BIER', w / 2, h / 2 - 18, 40, '#c8101e'); txt(c, 'DECKEL', w / 2, h / 2 + 24, 34, '#1a1a1a'); }); DECKEL.add(t); }
const KAMERA = Array.from({ length: 3 }, () => P_(new THREE.Group())); KAMERA.forEach(k => { box(1.4, 1.0, .9, mat(0x1a1a1e, { roughness: .4 }), .12, k, 0, 0, 0); const l = cyl(.36, .4, .7, mat(0x2a2a2e, { metalness: .6 }), 14, k, 0, 0, .7); l.rotation.x = PI / 2; box(.5, .3, .3, mat(0xe8e8e8), .05, k, -.3, .6, 0); });
// el patio delantero de los Brandt: Papa en el camino (z = -9.6), Graf en la acera (z = -5.8)
const HOF = { papa: [0, -9.4], graf: [0, -5.6] };
function hofCrowd(L, mode = 'cheer', n = 16, seed = 61) { crowdAt(L, 0, -2, n, 7, 18, seed, { mode, face: PT(0, 4, -10), gap: 1.3 }); }

// 34 «Aber von der Abendsirene» la sirena en lo alto del poste aúlla contra el cielo oscuro
shot(wt('Aber', 1, 40) - .02, 'Z', null, L => { gasse(L); const s = MG.SI.head; s.rotation.y = L.T * 2; badge('tag', 'ABENDSIRENE', W / 2, H * .17, (L.lt - .2) / .3);
  cm([-24, 4, 6, -30, 17, 12.5, 50], [-25, 3.5, 5, -30, 18.4, 12.5, 46], L.k); sh(V(-30, 0, 12), 30); }, [[0, 'siren', .7]]);
// 35 «bis zur Morgensirene» la sirena de la plaza, junto al reloj del Rathaus; las manecillas avanzan
shot(wt('bis', 1, 41) - .02, 'W', null, L => { markt(L); MP.SI.head.rotation.y = L.T * 2; MP.R.hand.rotation.z = -L.T * 3; MP.R.hand2.rotation.z = -L.T * .3; badge('tag', 'MORGENSIRENE', W / 2, H * .17, (L.lt - .2) / .3);
  cm([MPX - 18, 8, -8, MPX - 10, 30, -36, 52], [MPX - 18.5, 7, -9, MPX - 10, 31, -36, 52], L.k); sh(V(MPX - 20, 0, -26), 40); }, [[0, 'siren', .5], [.2, 'clock_tick', .4]]);
// 36 «darf jeder in der Stadt die Gewinner jagen.» la multitud con antorchas, redes y linternas sale de la plaza; focos
shot(wt('darf', 1, 42) - .02, 'C', null, L => { markt(L); hunters(L, MPX, 0, 22, 17, { ry: 0, r0: 3, r1: 16, face: PT(MPX, 0, 60), beams: 7, gap: 0, speed: 4 });
  badge('red', 'JAGEN!', W / 2, H * .2, (L.T - wt('jagen', 1, 42)) / .3, 1, .9); cm([MPX + 6, 3.5, 30, MPX, 6, -6, 54], [MPX + 5, 3.2, 27, MPX, 6.4, -6, 54], L.k); sh(V(MPX, 0, 4), 40); }, [[0, 'crowd_run', .7], [.3, 'shout_crowd', .5], [.8, 'bark', .5]]);
// 37 «Wer sie fängt,» una red cae sobre alguien que huye por la nieve y lo tumba
shot(wt('Wer', 1, 43.5) - .02, 'S', 'punch', L => { gasse(L, { fog: .009 }); const c = EX[14], k = clamp(L.lt / .5); put(c, 14 - L.lt * 4 * (1 - k), 0, 2, -PI / 2); act(c, L, [[0, runP(L.T, 1)], [.45, { lean: .6, crouch: .5, aLx: 1.6, aRx: 1.6, headX: -.2 }]], 'shock', { mouth: 'o' });
  NET.visible = true; NET.position.set(14 - 1, 11 - easeIn(k) * 6.8, 2); NET.rotation.set(-PI / 2 + .2, 0, 0); { const pa = NET.mesh.geometry.attributes.position, b = NET.base; for (let i = 0; i < pa.count; i++) { const r = Math.hypot(b[i * 3], b[i * 3 + 1]); pa.setZ(i, b[i * 3 + 2] - Math.max(0, 3.4 - r) * k * 1.0 + Math.sin(r * 2 + L.T * 7) * .25); } pa.needsUpdate = true; }
  put(EX[15], 22, 0, -1, -PI / 2 - .3); act(EX[15], L, { aRx: 2.4, aRe: .3, lean: -.1 }, 'angry', { mouth: 'grin' }); torch(EX[15], L);
  cm([6, 5, 12, 13, 3.6, 2, 48], [7, 5, 11, 13, 3.4, 2, 48], L.k); sh(V(13, 0, 2), 30); }, [[0, 'whoosh_down', .6], [.45, 'thud_snow', .8], [.5, 'gasp', .5]]);
// 38 «behält den Taler.» el cazador levanta el Taler con una sonrisa enorme; brilla en la niebla
shot(wt('behält') - .02, 'F', null, L => { gasse(L, { fog: .009 }); const c = EX[15]; put(c, 13, 0, 2, -PI / 2 - .2); act(c, L, [[0, { aRx: 1.4, aRe: .8 }], [.15, { aRx: 2.8, aRz: .2, aRe: .1, headX: -.25 }, { anti: .2 }]], 'smug', { mouth: 'grin' });
  inHand(TALER, c, 'R', [0, -1.2, .2], [0, L.T * 2, 0], .8); POST.push(() => { const p = wpos(TALER); glowAt(p, 110); rays(p, L.T, .8); sparkle(p, L.T, 10, 120); }); onBody(c, 16, .3, -.05, 42, L.k, 13.5); sh(V(13, 0, 2), 25); }, [[.15, 'magic_hit', .6], [.2, 'evil_laugh', .4]]);
// 39 «Noch nie hat es eine Familie» una familia corre entre los abetos; los haces de los focos los atrapan
shot(wt('Noch', 1, 45) - .02, 'W', null, L => { forest(L); const fam = [EX[16], EX[17], EX[18]]; fam.forEach((c, i) => { put(c, WAX - 3 + i * 3, Math.abs(Math.sin(L.T * 13 + i)) * .35, -20 + L.lt * 8 + (i % 2) * 2, 0); act(c, L, runP(L.T, i), 'fear', { mouth: 'o' }); });
  POST.push(() => { for (let j = 0; j < 3; j++) beam(PT(WAX - 30 + j * 30, 22, -70), PT(WAX - 3 + Math.sin(L.T * 2 + j) * 6, 0, -16 + L.lt * 8), .5, 1.1); }); xl(2, PT(WAX, 10, -14), 0xe8f0ff, 40, 40);
  badge('red', '0 ×', W / 2, H * .2, (L.lt - .25) / .3); cm([WAX + 2, 4, 2, WAX, 4.2, -18, 52], [WAX + 1.5, 4, 1, WAX, 4.2, -14, 52], L.k); sh(V(WAX, 0, -14), 30); }, [[0, 'run_grass', .6], [.1, 'snow_steps', .6], [.4, 'jadeo', .4]]);
// 40 «bis zum Sonnenaufgang geschafft.» el reloj del Rathaus: las agujas giran deprisa y nunca llegan; «NIE»
shot(wt('bis', 1, 46.5) - .02, 'R', null, L => { markt(L); MP.R.hand.rotation.z = -L.T * 9; MP.R.hand2.rotation.z = -L.T * .8; badge('red', 'NIE', W / 2, H * .2, (L.lt - .3) / .3);
  cm([MPX + 3, 30, -20, MPX, 42, -37, 42], [MPX + 2, 32, -24, MPX, 42, -37, 38], L.k); sh(V(MPX, 0, -36), 40); }, [[0, 'clock_spin', .6], [.4, 'tick_down', .4]]);
// 41 «Jedes Jahr kommt am Morgen jemand anderes» una silueta sale caminando de la niebla espesa con un farol
shot(wt('Jedes', 1, 48) - .02, 'B', null, L => { gasse(L, { fog: .02 }); const c = EX[19]; put(c, -26 + L.lt * 3.6, 0, 1, PI / 2); act(c, L, walkP(L.T, 2), 'sus'); torch(c, L); xl(2, PT(-24 + L.lt * 3.6, 6, 1), 0xffd8a0, 25, 20);
  cm([2, 4.2, 3, -24, 4.6, 1, 46], [1, 4.2, 2.6, -22, 4.6, 1, 44], L.k); sh(V(-22, 0, 1), 30); }, [[0, 'steps_snow', .6], [.2, 'wind_howl', .4]]);
// 42 «mit dem Taler aus der Nacht.» primer plano: la mano enguantada con la moneda dorada; detrás, la cara satisfecha
shot(wt('mit', 1, 49.5) - .02, 'Z', null, L => { gasse(L, { fog: .016 }); const c = EX[19]; put(c, -20, 0, 1, PI / 2); act(c, L, { aRx: 1.5, aRe: .9, aRz: -.2 }, 'smug', { mouth: 'grin' }); inHand(TALER, c, 'R', [0, -1.2, .2], [0, -PI / 2 + Math.sin(L.T) * .3, 0], .7);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 90); sparkle(p, L.T, 8, 100); const h = hp(c); cam([p.x + 8, p.y + .4, p.z + 3.2], [lerp(p.x, h.x, .5), lerp(p.y, h.y, .45), lerp(p.z, h.z, .5)], 40 - L.k * 4); }); sh(V(-20, 0, 1), 20); }, [[.1, 'coin_flip', .5]]);
// 43 «Letztes Jahr waren es die Hoffmanns.» la casa de los Hoffmann, a oscuras entre las casas iluminadas; «HOFFMANN»
shot(wt('Letztes') - .02, 'B', 'slow', L => { gasse(L, { fog: .009 }); badge('tag', 'FAMILIE HOFFMANN', W / 2, H * .17, (L.lt - .2) / .3);
  cm([-46, 6, 8, -48, 9, -22, 50], [-47, 7, 3, -48, 9, -22, 46], L.k); sh(V(-48, 0, -20), 40); }, [[.1, 'wind_howl', .5], [.3, 'owl', .4]]);
// 44 «Ihr Haus steht immer noch zum Verkauf,» el cartel «ZU VERKAUFEN» delante, nieve sin pisar, ventanas negras
shot(wt('Ihr', 1, 52.3) - .02, 'S', null, L => { gasse(L, { fog: .009 }); cm([-38, 4.2, -4, -45, 4.2, -14, 44], [-39, 4.4, -5, -45, 4.4, -14, 42], L.k); sh(V(-44, 0, -12), 25); }, [[.1, 'wood_creak', .4], [.2, 'wind', .3]]);
// 45 «und das Schild davor ist voller Kratzspuren» primer plano de los arañazos en el cartel
shot(wt('und', 1, 54) - .02, 'Z', 'slow', L => { gasse(L, { fog: .006 }); xl(2, PT(-44, 6, -8), 0xc8d8ff, 18, 18); cm([-43.4, 4.6, -6.4, -44, 4.2, -12.5, 34], [-43.6, 4.4, -7.6, -44, 4.2, -12.5, 32], L.k); sh(V(-44, 0, -12), 15); }, [[.1, 'papel_arruga', .5], [.1, 'papel_arruga', .4]]);
// 46 «von Hundekrallen.» un perro rastreador gruñe enseñando los dientes en la oscuridad
shot(wt('von', 1, 55.8) - .02, 'C', 'punch', L => { gasse(L, { fog: .012 }); const h = HUNDE[0]; show(h, -40, 0, -6, PI / 2 + .4); h.headG.rotation.x = -.1 + Math.sin(L.T * 20) * .04; h.tail.rotation.x = .1; h.legs.forEach(l => l.rotation.x = 0);
  POST.push(() => { const p = wpos(h.headG); cam([p.x + 4.6, p.y + .6, p.z + 3.4], [p.x, p.y - .2, p.z], 42 - L.k * 4); xl(2, p.clone().add(V(3, 3, 3)), 0xc8d8ff, 20, 15); }); sh(V(-40, 0, -6), 15); }, [[0, 'growl', .9], [.4, 'bark', .6]]);

// 47 «Um elf» 11:00: la gente empieza a llegar por la calle nevada hacia la casa de los Brandt
shot(wt('Um', 1, 56.5) - .02, 'W', null, L => { gasse(L); crowdAt(L, 12, 0, 12, 3, 16, 71, { mode: 'walk', ry: -PI / 2 - .2, gap: 0, speed: 3, face: PT(0, 0, -10) }); badge('clock', '11:00', W / 2, H * .2, (L.lt - .05) / .3);
  cm([-12, 6, 6, 8, 4, -2, 50], [-10, 6.4, 5, 6, 4, -4, 50], L.k); sh(V(6, 0, -2), 40); }, [[0, 'steps_snow', .5], [.2, 'murmur', .5]]);
// 48 «stand die halbe Stadt in unserem Garten» plano general: el jardín y la calle llenos de gente con farolillos frente a la casita
shot(wt('halbe', 1, 57) - .02, 'Z', null, L => { gasse(L); hofCrowd(L, i => i % 3 ? 'stare' : 'talk', 24, 66); for (const [c, x] of [[papa, -2.4], [mama, -.8], [tim, .8], [emma, 2.2]]) { put(c, x, 1.75, -16.4, 0); act(c, L, { aLz: .1 }, 'worried'); }
  cm([0, 14, 12, 0, 4, -12, 52], [0, 12, 10, 0, 4, -13, 52], L.k); sh(V(0, 0, -8), 50); }, [[0, 'crowd', .6], [.1, 'murmur', .5]]);
// 49 «und jubelte,» la gente aclama y salta; confeti; los Brandt en el porche, incómodos
shot(wt('und', 1, 58.5) - .02, 'F', null, L => { gasse(L); hofCrowd(L, 'cheer', 16, 69); confetti(PT(0, 2, -6), L.t0, L.T, 70, 1.4); for (const [c, x] of [[papa, -2.4], [mama, -.8], [tim, .8], [emma, 2.2]]) { put(c, x, 1.75, -16.4, 0); act(c, L, { aLz: .1, headY: Math.sin(L.T + x) * .2 }, 'worried'); }
  cm([7, 4.2, -2, -1, 4.8, -12, 48], [6, 4.4, -3, -1, 4.8, -12, 48], L.k); sh(V(0, 0, -8), 40); }, [[0, 'cheer', .7], [.2, 'confetti', .5]]);
// 50 «als wäre es ein Volksfest.» bailan con matasuegras y vasos de Glühwein; «VOLKSFEST»
shot(wt('als', 1, 59.4) - .02, 'R', null, L => { gasse(L); crowdAt(L, 0, -3, 10, 3, 9, 77, { mode: i => i % 2 ? 'clap' : 'cheer', face: PT(4, 4, 8) }); confetti(PT(0, 2, -3), L.t0 - .4, L.T, 60, 1.2); badge('gold', 'VOLKSFEST', W / 2, H * .2, (L.lt - .1) / .3, 1, .9);
  orb(L.k, PT(0, 4, -3), null, [20, .5, .12, 50], [17, .25, .12, 50]); sh(V(0, 0, -3), 30); }, [[0, 'party_horn', .6], [.1, 'kids_laugh', .4]]);
// 51 «Frau Winter von nebenan» la vecina mayor sale de su casa con una tarta en las manos, despacio por la nieve
shot(wt('Frau') - .02, 'S', null, L => { gasse(L); put(winter, 18 - L.lt * 2.2, 0, -12, -PI / 2 - .3); act(winter, L, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: .8, aRe: .8, ...walkP(L.T * .7, 0), aLx: 1.3, aRx: 1.3 }]], 'sad'); inHand(TORTE, winter, 'R', [-.9, -1.6, 1.3], [0, 0, 0], .6); breath(winter, L.T);
  POST.push(() => onBody(winter, 15, 1.2, .12, 42, L.k, 13)); sh(V(16, 0, -12), 25); }, [[0, 'steps_snow', .5]]);
// 52 «brachte uns eine Torte.» se la da a Mama en el porche; Mama sonríe forzada
shot(wt('brachte') - .02, 'W', null, L => { gasse(L); put(winter, 1.6, 0, -11.4, PI - .5); put(mama, -.6, 1.75, -14.6, .4); act(winter, L, { aLx: 1.5, aRx: 1.5, aLz: -.2, aRz: -.2, aLe: .5, aRe: .5, lean: .1 }, 'sad'); act(mama, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6 }, 'worried', { mouth: 'smile' });
  show(TORTE, .4, 4.2, -12.9, 0, .7); cm([7, 6, -6, .3, 4.8, -13, 44], [6.4, 6.2, -6.8, .3, 4.8, -13, 44], L.k); sh(V(0, 0, -12), 20); }, [[.1, 'plate_slide', .4]]);
// 53 «Darauf stand in blauer Glasur:» vista cenital de la tarta: glaseado azul
shot(wt('Darauf', 1, 62.5) - .02, 'I', null, L => { stubeS(L); show(TORTE, STX + 6, 4.6, -2, L.lt * .1, 1); cm([STX + 6, 13, 2.5, STX + 6, 4.6, -2, 40], [STX + 6, 12, 1.6, STX + 6, 4.6, -2, 40], L.k); }, [[.05, 'sparkle', .3]]);
// 54 «Herzlichen Glückwunsch.» se lee «Herzlichen Glückwunsch»
shot(wt('Herzlichen') - .02, 'Z', null, L => { stubeS(L); show(TORTE, STX + 6, 4.6, -2, .1, 1); cm([STX + 6, 11, -.4, STX + 6, 6.2, -2.1, 32], [STX + 6, 10.4, -.8, STX + 6, 6.2, -2.1, 30], L.k); badge('cyan', 'GLÜCKWUNSCH', W / 2, H * .2, (L.lt - .3) / .3, 1, .8); }, [[.1, 'ding_soft', .5]]);
// 55 «Und darunter, ganz klein:» la cámara baja despacio hacia la letra diminuta
shot(wt('Und', 1, 64.8) - .02, 'S', 'slow', L => { stubeS(L, { fill: 8, h: .5 }); renderer.toneMappingExposure = .8; show(TORTE, STX + 6, 4.6, -2, .1, 1); cm([STX + 6, 11, .6, STX + 6, 6.33, -1.25, 30], [STX + 6, 9.6, .2, STX + 6, 6.33, -1.25, 27], L.k); }, []);
// 56 «Tut mir leid.» Frau Winter, con los ojos húmedos, baja la mirada
shot(wt('Tut') - .02, 'C', null, L => { gasse(L); put(winter, 1.6, 0, -11.4, PI - .3); act(winter, L, { headX: .35, aLx: .4, aRx: .4, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4 }, 'sad', { mouth: 'frown' }); tears(winter, L.T); breath(winter, L.T);
  badge('blue', 'tut mir leid', W / 2, H * .2, (L.lt - .05) / .25, 1, .7); onFace(winter, 4.6, -.2, .5, 40, L.k, 4); sh(V(1.6, 0, -11), 15); }, [[0, 'sad_tone', .6], [.1, 'sniff', .4]]);

// 57 «Dann kam Bürgermeister Graf» el alcalde entra con su abrigo negro y la cadena dorada; la gente se aparta
shot(wt('Dann', 1, 66.7) - .02, 'W', null, L => { gasse(L); put(graf, 8 - L.lt * 3, 0, -2.5 - L.lt * .8, -PI / 2 - .3); act(graf, L, walkP(L.T * .8, 0), 'smug', { mouth: 'grin' }); breath(graf, L.T);
  crowdAt(L, 6, 0, 10, 4.5, 12, 81, { mode: 'stare', face: PT(6, 4, -2), gap: .9 }); badge('tag', 'BÜRGERMEISTER GRAF', W / 2, H * .17, (L.T - wt('Graf')) / .3); POST.push(() => onBody(graf, 15, -.6, .02, 42, L.k, 13)); sh(V(6, 0, -2), 30); }, [[0, 'steps_heavy', .6], [.1, 'murmur', .4]]);
// 58 «unsere Einfahrt hoch» sube por la entrada de los Brandt, junto al coche familiar
shot(wt('unsere', 1, 67.8) - .02, 'S', null, L => { gasse(L); put(graf, -11, 0, -6.4 - L.lt * 3, PI); act(graf, L, walkP(L.T * .8, 0), 'smug'); breath(graf, L.T);
  cm([-3, 5.8, -13, -11, 4.8, -8, 46], [-3.4, 5.8, -12.6, -11, 4.8, -9, 44], L.k); sh(V(-11, 0, -10), 25); }, [[0, 'steps_snow', .6]]);
// 59 «und zog die Lostrommel auf einem kleinen Anhänger» tira de la barra del remolque con el bombo detrás
shot(wt('und', 1, 68.7) - .02, 'Z', null, L => { gasse(L); put(graf, -11, 0, -8.6 - L.lt * 2.2, PI); act(graf, L, { ...walkP(L.T * .8, 0), aRx: .5, aRz: -.2, aRe: .3, lean: .18 }, 'determined'); show(TROMMEL, -11, 0, -1.6 - L.lt * 2.2, PI, .85); TROMMEL.drum.rotation.x = L.lt * .4;
  cm([-2, 9, 6, -11, 5, -4, 48], [-3, 9.4, 4.6, -11, 5, -5.5, 48], L.k); sh(V(-11, 0, -4), 30); }, [[0, 'wheels', .6], [.1, 'rattle', .4]]);
// 60 «hinter sich her.» de frente, Graf llega tirando, el remolque rechina en la nieve
shot(wt('kleinen', 1, 69.9) - .02, 'R', null, L => { gasse(L); put(graf, -11, 0, -8.6 - L.lt * 1.4, PI); act(graf, L, { ...walkP(L.T * .8, 0), aRx: .5, aRe: .3, lean: .18 }, 'smug', { mouth: 'grin' }); show(TROMMEL, -11, 0, -1.6 - L.lt * 1.4, PI, .85);
  badge('tag', 'ANHÄNGER', W / 2, H * .17, (L.lt - .15) / .3); cm([-3, 5, -13, -11, 4.8, -9.4, 46], [-3.2, 5, -12.6, -11, 4.8, -9.6, 44], L.k); sh(V(-11, 0, -10), 25); }, [[0, 'metal_creak', .5]]);
// 61 «Für die Kameras» fotógrafos con flashes
shot(wt('Für', 1, 71.4) - .02, 'F', null, L => { gasse(L); const ph = [EX[20], EX[21], EX[22]]; ph.forEach((c, i) => { put(c, -4 + i * 4, 0, -2.5 + Math.abs(i - 1), PI + (i - 1) * .3); act(c, L, { aLx: 1.6, aRx: 1.6, aLz: -.3, aRz: -.3, aLe: 1.6, aRe: 1.6, headX: .1 }, 'neutral'); inHand(KAMERA[i], c, 'R', [-.5, -1.1, .9], [0, 0, 0], 1); });
  const fl = [.1, .4, .7].some(t => L.lt > t && L.lt < t + .06); if (fl) grade.uniforms.flash.value = .35; xl(2, PT(0, 6, -1), 0xffffff, fl ? 60 : 0, 30);
  cm([0, 6, -14, 0, 5, -2, 48], [0, 6.2, -13, 0, 5, -2, 48], L.k); sh(V(0, 0, -3), 25); }, [[.1, 'foto', .6], [.4, 'foto', .6], [.7, 'foto', .6], [0, 'film_roll', .3]]);
// 62 «schüttelte er Papa die Hand» apretón de manos sonriente para las cámaras; Papa serio
shot(wt('schüttelte') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); const sh_ = Math.sin(L.T * 14) * .12;
  act(papa, L, { aRx: 1.35 + sh_, aRz: -.25, aRe: .2 }, 'worried'); act(graf, L, { aRx: 1.35 + sh_, aRz: -.25, aRe: .2 }, 'smug', { mouth: 'grin' }); hofCrowd(L, 'clap', 12, 91);
  cm([0, 6.4, 4, 0, 5.2, -8.8, 48], [.4, 6.2, 3, 0, 5.2, -8.8, 48], L.k); sh(V(0, 0, -8), 25); }, [[.05, 'cloth', .5], [.2, 'aplauso_solo', .4]]);
// 63 «und gab ihm den Taler.» el Taler pasa de la mano enguantada de Graf a la de Papa
shot(wt('gab') - .02, 'Z', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: 1.3, aRz: -.25, aRe: .4 }, 'worried'); act(graf, L, { aRx: 1.3, aRz: -.25, aRe: .4 }, 'smug');
  inHand(TALER, L.lt < .35 ? graf : papa, 'R', [0, -1.25, .3], [PI / 2, 0, 0], .55); POST.push(() => { const p = wpos(TALER); glowAt(p, 70); sparkle(p, L.T, 8, 90); cam([p.x, p.y + 1.4, p.z + 8], [p.x, p.y + .4, p.z], 44 - L.k * 3); }); sh(V(0, 0, -8), 20); }, [[.3, 'coin_flip', .6]]);
// 64 «Golden, warm» la moneda brilla sobre la palma de Papa; vaho del frío
shot(wt('Golden', 1, 74) - .02, 'I', null, L => { gasse(L); put(papa, 0, 0, -9.4, 0); act(papa, L, { aRx: 1.5, aRz: -.2, aRe: .7, headX: .4 }, 'shock', { mouth: 'o' }); inHand(TALER, papa, 'R', [0, -1.25, .5], [PI / 2, 0, L.T * .4], .6); breath(papa, L.T);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 120); rays(p, L.T, .6); sparkle(p, L.T, 10, 110); cam([p.x + 1.2, p.y + 3.4, p.z + 3.6], [p.x, p.y, p.z], 40 - L.k * 3); }); badge('gold', 'WARM', W / 2, H * .2, (L.T - wt('warm', 1, 74)) / .3, 1, .8); sh(V(0, 0, -9), 15); }, [[.1, 'magic_hit', .5], [.5, 'sparkle', .4]]);
// 65 «und so groß wie ein Bierdeckel.» la moneda al lado de un posavasos de cerveza: igual de grandes
shot(wt('und', 1, 74.85) - .02, 'W', null, L => { gasse(L); show(TALER, -.8, 5, 6, 0, .95); show(DECKEL, 1.6, 5, 6, 0, 1); TALER.rotation.y = Math.sin(L.T * 1.4) * .3; glowAt(wpos(TALER), 60); badge('tag', 'BIERDECKEL', W / 2, H * .2, (L.T - wt('Bierdeckel')) / .3);
  cm([.4, 5.4, 12.5, .4, 5, 6, 38], [.4, 5.3, 11.5, .4, 5, 6, 38], L.k); sh(V(0, 0, 6), 15); }, [[.6, 'pop', .5]]);
// 66 «„Tragen Sie ihn immer bei sich“, sagte er.» Graf le da golpecitos en el pecho a Papa, con sonrisa de político
shot(wt('Tragen') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: .8, aRe: 1.4 }, 'worried'); act(graf, L, { aRx: 1.4 + Math.max(0, Math.sin(L.T * 9)) * .15, aRe: .5, headZ: .1 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug');
  POST.push(() => { const h = hp(graf); cam([h.x - 2.4, h.y + .2, h.z + 8.5], [lerp(h.x, -1.6, .4), h.y - 1.4, h.z], 44); }); sh(V(0, 0, -8), 20); }, [[0, 'knock', .2]]);
// 67 «„Wer ihn bei Sonnenaufgang hält, bekommt das Glück.“» contrapicado de Graf con el bombo detrás
shot(wt('Wer', 1, 77.8) - .02, 'Z', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .6); act(graf, L, { aRx: .9 + Math.sin(L.T * 3) * .2, aRz: .3, aRe: .8 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug'); show(TROMMEL, -11, 0, -12, PI, .85);
  onFace(graf, 6.4, -2.2, -1.2, 44, L.k, 5.4); sh(V(0, 0, -8), 20); }, []);
// 68 «Papa sah auf den Taler.» Papa baja la mirada hacia la moneda; su cara iluminada por el oro
shot(wt('Papa', 1, 79.7) - .02, 'C', null, L => { gasse(L); put(papa, 0, 0, -9.4, .2); act(papa, L, { aRx: 1.4, aRz: -.2, aRe: .9, headX: .45 }, 'worried'); inHand(TALER, papa, 'R', [0, -1.25, .5], [PI / 2, 0, 0], .55); breath(papa, L.T);
  POST.push(() => glowAt(wpos(TALER), 80)); onFace(papa, 5, -.8, .6, 40, L.k, 4.3); sh(V(0, 0, -9), 15); }, [[.1, 'heartbeat', .5]]);
// 69 «„Warum sagen dann alle,» Papa levanta la vista hacia Graf (por encima del hombro de Graf)
shot(wt('Warum') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: 1.0, aRe: 1.0, aLx: .5, aLz: .3, aLe: 1 }, 'worried'); talk(papa, L.T, L.t0, L.t1, 'worried'); act(graf, L, {}, 'smug');
  POST.push(() => { const h = hp(papa); cam([h.x + 2.4, h.y + .2, h.z + 8], [h.x, h.y - 1, h.z], 42); }); sh(V(0, 0, -8), 20); }, []);
// 70 «dass ihn bekommt, wer uns fängt?“» primer plano de Papa; Emma se agarra a su pierna
shot(wt('dass', 1, 82) - .02, 'Z', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(emma, -2.6, 0, -7.4, PI / 2); act(papa, L, { aRx: 1.0, aRe: 1.0, aLx: .6, aLz: .3, aLe: 1 }, 'fear'); talk(papa, L.T, L.t0, L.t1, 'fear'); act(emma, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1, aRe: 1 }, 'fear');
  onBody(papa, 11, .5, .1, 42, L.k, 9.5, .4); sh(V(-2, 0, -8), 20); }, [[.1, 'tension_str', .4]]);
// 71 «Der Bürgermeister lächelte.» Graf sonríe despacio; zoom lento
shot(wt('Der', 1, 83.6) - .02, 'B', 'slow', L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { headZ: .08 }, 'smug', { mouth: L.lt > .3 ? 'grin' : 'flat' }); onFace(graf, 5.4, 0, -.6, 40, L.k, 4.2); sh(V(1.6, 0, -8.6), 15); }, []);
// 72 «„Weil ihn keiner freiwillig hergibt,» Graf habla con calma; detrás, Krause enrolla su red
shot(wt('Weil') - .02, 'W', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { aRx: .8, aRz: .2, aRe: 1.2 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug');
  put(krause, 7, 0, -3.5, -PI / 2 - .6); act(krause, L, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: 1, aRe: 1 }, 'sus', { mouth: 'grin' }); NET.visible = true; NET.position.set(6.2, 4.2, -2.6); NET.rotation.set(0, -PI / 2, 0); NET.scale.setScalar(.35);
  onFace(graf, 7, -.4, 2.2, 46, L.k, 6.2); sh(V(4, 0, -6), 25); }, []);
// 73 «solange er noch rennen kann.“» Graf hace con dos dedos un gesto de correr
shot(wt('solange') - .02, 'C', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { aRx: 1.4 + Math.sin(L.T * 14) * .12, aRz: -.2, aRe: .9 }, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'grin' }); badge('red', 'RENNEN', W / 2, H * .2, (L.T - wt('rennen')) / .3, 1, .8);
  onBody(graf, 11, .2, .1, 42, L.k, 9.5); sh(V(1.6, 0, -8.6), 20); }, [[.3, 'evil_laugh', .3]]);
// 74 «Alle im Garten lachten.» la multitud se ríe a carcajadas
shot(wt('Alle', 1, 87) - .02, 'F', null, L => { gasse(L); hofCrowd(L, 'laugh', 18, 97); cm([0, 7.4, -15, 0, 4.4, 3, 54], [1, 7.2, -14.4, 0, 4.4, 3, 54], L.k); sh(V(0, 0, -2), 40); }, [[0, 'laugh_m', .7], [.1, 'laugh_deep', .5], [.3, 'laugh_old', .5]]);
// 75 «Papa wollte ihm den Taler zurückgeben,» Papa le tiende la moneda de vuelta
shot(wt('Papa', 1, 88.2) - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(papa, L, [[0, { aRx: .9, aRe: 1 }], [.3, { aRx: 1.55, aRe: .1, lean: .1 }]], 'worried'); act(graf, L, {}, 'smug');
  inHand(TALER, papa, 'R', [0, -1.25, .4], [0, PI / 2, 0], .55); POST.push(() => glowAt(wpos(TALER), 60)); cm([0, 6.2, -1, 0, 5, -8.8, 46], [.6, 6, -1.8, 0, 5, -8.8, 46], L.k); sh(V(0, 0, -8), 20); }, [[.3, 'cloth', .4]]);
// 76 «aber der Bürgermeister steckte beide Hände in die Taschen.» Graf mete las manos en los bolsillos del abrigo
shot(wt('aber', 1, 89.8) - .02, 'Z', null, L => { gasse(L); put(graf, 1.8, 0, -8.6, -PI / 2 + .5); act(graf, L, [[0, { aLx: .6, aRx: .6 }], [.4, { aLx: -.15, aRx: -.15, aLz: .22, aRz: .22, aLe: .7, aRe: .7, lean: -.06 }]], 'smug', { mouth: 'grin' });
  POST.push(() => { const p = graf.root.position; cam([p.x - 6.5, 4.2, p.z + 6], [p.x, 3.8, p.z], 42); }); sh(V(1.8, 0, -8.6), 20); }, [[.4, 'cloth', .5]]);
// 77 «„Kein Umtausch, Frank.“» primer plano de Graf, frío; se da la vuelta
shot(wt('Kein', 1, 91.5) - .02, 'C', 'punch', L => { gasse(L); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(graf, L, { aLx: -.15, aRx: -.15, aLz: .22, aRz: .22, aLe: .7, aRe: .7 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug'); badge('red', 'KEIN UMTAUSCH', W / 2, H * .2, (L.lt - .1) / .3, 1, .8);
  onFace(graf, 4.6, -.3, -.4, 40, L.k, 4.1); sh(V(1.8, 0, -8.6), 15); }, []);
// ---------- c: las bolas sin «Graf», la villa, el puente, el Stadtfunk, el bosque, Rudi y sus preguntas (92,8 – 153,7 s) ----------
// trombo del remolque en la entrada (aparcado tras el apretón de manos)
const DRIVE = () => show(TROMMEL, -6, 0, -4, PI / 2, .85);
const FAMG = [EX[23], EX[24]];   // familia del alcalde (mujer e hijo)
// foto antigua (flashback en sepia)
function sepia(L) { grade.uniforms.sepia.value = 1; grade.uniforms.vig.value = .7; FX2D.push(c => { c.save(); c.fillStyle = 'rgba(255,240,200,.06)'; for (let i = 0; i < 60; i++) { const r = RNG(Math.floor(L.T * 12) * 61 + i); c.fillRect(r() * W, r() * H, 2, 2 + r() * 40); } c.restore(); }); }

// 78 «Als er die Trommel zum Gehen umdrehte,» Graf da la vuelta al remolque con el bombo
shot(wt('Als', 1, 92.7) - .02, 'W', null, L => { gasse(L); const a = lerp(PI / 2, -PI / 2, easeInOut(clamp(L.lt / 1.2))); show(TROMMEL, -6, 0, -4, a, .85); put(graf, -6 + Math.sin(a) * 6, 0, -4 + Math.cos(a) * 6, a); act(graf, L, { aRx: .5, aRe: .3, lean: .18, ...walkP(L.T * .6, 0), aRx: .5 }, 'smug');
  cm([8, 9, 12, -5, 5, -4, 48], [7, 9, 11, -5, 5, -4, 48], L.k); sh(V(-6, 0, -4), 25); }, [[0, 'wheels', .5], [.2, 'metal_creak', .4]]);
// 79 «sah ich die Holzkugeln darin.» Tim se fija: entre los listones se ven las bolas de madera
shot(wt('sah', 1, 94.2) - .02, 'Z', null, L => { gasse(L); DRIVE(); put(tim, -.4, 0, 2, .3); act(tim, L, { headX: .1, headY: -1.0, lean: .05 }, 'confused'); breath(tim, L.T);
  cm([1.8, 6.6, 11, -3, 5.4, -1.5, 46], [1.6, 6.6, 10.2, -3, 5.4, -1.5, 44], L.k); sh(V(-4, 0, -4), 20); }, [[.1, 'hmm', .4]]);
// 80 «Jede Familie der Stadt hatte eine» primer plano entre los listones: decenas de bolas con apellidos
shot(wt('Jede', 1, 95.4) - .02, 'S', null, L => { gasse(L); KUG.forEach((b, i) => { const row = i < 4 ? 0 : 1; show(b, -2.4 + (i % 4) * 1.6 + row * .8, .9 + row * 1.35, 6 - row * .4, 0, 1.15); b.rotation.set(0, Math.sin(i * 3) * .5, 0); }); xl(2, PT(1, 7, 11), 0xffe0b0, 14, 16); orb(L.k, PT(0, 1.6, 5.8), null, [9, -.5, .25, 40], [8, -.25, .22, 40]); sh(V(0, 0, 6), 15); }, [[.1, 'golpe_madera', .3]]);
// 81 «mit ihrem Namen.» barrido por las bolas: BRANDT, KRAUSE, WINTER, KESSLER, HOFFMANN…
shot(wt('mit', 1, 96.9) - .02, 'W', null, L => { gasse(L); DRIVE(); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 4.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, -.2 + Math.sin(i) * .3, 0); }); xl(2, PT(2, 8, 10), 0xffe0b0, 14, 16);
  cm([-2.6, 5.4, 10.4, -1.6, 4.8, 6, 34], [4.4, 5.4, 10.4, 5.4, 4.8, 6, 34], L.k, x => x); sh(V(2, 0, 6), 15); }, [[0, 'golpe_madera', .3], [.4, 'golpe_madera', .3]]);
// 82 «Ich suchte die Kugel der Grafs.» Tim mira entre las bolas, buscando; «GRAF?»
shot(wt('Ich', 1, 97.6) - .02, 'C', null, L => { gasse(L); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 2.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, Math.sin(i) * .3, 0); }); put(tim, 1.2, 0, 0, 0); act(tim, L, { headX: .1, headY: Math.sin(L.T * 4) * .35, lean: .1, aRx: 1.3, aRe: .3 }, 'confused'); badge('q', 'GRAF?', W / 2, H * .2, (L.lt - .2) / .3, 1, .6); xl(2, PT(1, 8, 9), 0xffe0b0, 14, 16);
  cm([1.4, 7, 13.5, 1.2, 6.2, 0, 42], [1.3, 7, 12.6, 1.2, 6.2, 0, 42], L.k); sh(V(1, 0, 4), 15); }, [[.2, 'rummage', .4]]);
// 83 «Es gab keine.» ninguna bola con «GRAF»: tachado rojo
shot(wt('Es', 1, 99) - .02, 'F', 'punch', L => { gasse(L); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 4.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, Math.sin(i * 2) * .3, 0); }); xl(2, PT(2, 8, 10), 0xffe0b0, 14, 16);
  badge('red', 'GRAF  ✗', W / 2, H * .22, (L.lt - .05) / .25); cm([2, 6.4, 14, 2, 5, 6, 40], [2, 6.2, 13, 2, 5, 6, 40], L.k); sh(V(2, 0, 6), 15); }, [[0, 'impact', .5], [.05, 'buzzer', .4]]);
// 84 «Es gibt nie eine.» Graf se aleja por la nieve tirando del bombo y guiña un ojo por encima del hombro
shot(wt('Es', 1, 99.8) - .02, 'S', null, L => { gasse(L); put(graf, 6 + L.lt * 2.4, 0, -2, PI / 2 + .9); act(graf, L, { ...walkP(L.T * .7, 0), aRx: .5, aRe: .3, headY: -.9 }, 'smug', { eyes: L.lt > .3 && L.lt < .55 ? 'closed' : undefined, mouth: 'grin' }); show(TROMMEL, -1 + L.lt * 2.4, 0, -2, PI / 2, .85);
  onFace(graf, 5.6, -.2, 1.6, 42, L.k, 5); sh(V(6, 0, -2), 20); }, [[.35, 'creepy_ting', .5]]);
// 85 «Die Familie des Bürgermeisters» la familia Graf posa tras la verja dorada de la villa
shot(wt('Die', 1, 100.7) - .02, 'W', null, L => { villa(L); put(graf, VHX, 0, -16.5, 0); put(FAMG[0], VHX - 3.4, 0, -17, .1); put(FAMG[1], VHX + 3, 0, -17, -.1); FAMG[1].root.scale.setScalar(.8);
  act(graf, L, { aLx: .3 }, 'smug', { mouth: 'smile' }); act(FAMG[0], L, { aLx: 1.1, aLz: -.4, aLe: 1.2 }, 'smug', { mouth: 'smile' }); act(FAMG[1], L, {}, 'smug', { mouth: 'smile' }); xl(2, PT(VHX, 9, -8), 0xffd8a0, 10, 25);
  cm([VHX, 5.4, 2, VHX, 5.4, -17, 44], [VHX, 5.4, 0, VHX, 5.4, -17, 44], L.k); sh(V(VHX, 0, -24), 25); }, [[0, 'metal_creak', .3]]);
// 86 «kann nie gewinnen.» «NIE GEWINNEN»: el hijo de Graf hace girar una bola dorada sin nombre en el dedo
shot(wt('kann', 1, 101.7) - .02, 'Z', null, L => { villa(L); put(graf, VHX, 0, -16.5, 0); put(FAMG[0], VHX - 3.4, 0, -17, .1); put(FAMG[1], VHX + 3, 0, -17, -.1); FAMG[1].root.scale.setScalar(.8);
  for (const c of [graf, ...FAMG]) act(c, L, {}, 'smug', { mouth: 'grin' }); badge('red', 'NIE GEWINNEN', W / 2, H * .2, (L.lt - .1) / .3, 1, .8); xl(2, PT(VHX, 9, -8), 0xffd8a0, 10, 25);
  cm([VHX + 3, 5, -5, VHX, 5.6, -17, 42], [VHX + 2.4, 5, -6, VHX, 5.6, -17, 42], L.k); sh(V(VHX, 0, -24), 25); }, []);
// 87 «Also kann sie auch nie gejagt werden.» brindan detrás del muro, relajados; «NIE GEJAGT»
shot(wt('Also', 1, 102.5) - .02, 'C', null, L => { villa(L); put(graf, VHX - 1.6, 0, -15, .3); put(FAMG[0], VHX + 1.6, 0, -15, -.3); for (const c of [graf, FAMG[0]]) act(c, L, { aRx: 1.6 + Math.sin(L.T * 2) * .1, aRe: 1.2, aRz: -.2 }, 'happy'); laughF(graf, L.T); laughF(FAMG[0], L.T + 1);
  badge('green', 'NIE GEJAGT', W / 2, H * .2, (L.T - wt('gejagt')) / .3, 1, .8); xl(2, PT(VHX, 9, -6), 0xffd8a0, 10, 25); cm([VHX + 2, 6.2, -2, VHX, 5.4, -15, 44], [VHX + 1.4, 6.2, -3, VHX, 5.4, -15, 44], L.k); sh(V(VHX, 0, -28), 25); }, [[.1, 'laugh_deep', .4], [.3, 'hand_glass', .4]]);
// 88 «Ihre Villa steht oben auf dem Hügel,» grúa: la villa blanca con columnas, iluminada, en lo alto de la colina nevada
shot(wt('Ihre', 1, 103.8) - .02, 'Z', null, L => { villa(L); badge('tag', 'VILLA GRAF', W / 2, H * .17, (L.lt - .3) / .3);
  cm([VHX, 6, 70, VHX, 30, -110, 50], [VHX, 18, 60, VHX, 36, -110, 46], L.k); sh(V(VHX, 0, -40), 90); }, [[.1, 'wind_howl', .4], [.2, 'bell_far', .2]]);
// 89 «hinter einer Steinmauer,» travelling a lo largo del muro de piedra con nieve encima
shot(wt('hinter', 1, 105.4) - .02, 'W', null, L => { villa(L); cm([VHX - 30, 4, -14, VHX - 50, 5, -22, 46], [VHX - 18, 4.2, -14, VHX - 40, 5, -22, 46], L.k); sh(V(VHX - 30, 0, -22), 35); }, [[0, 'wind', .3]]);
// 90 «mit zwei Wachen am Tor,» dos guardias de negro ante la verja, con linternas; «2»
shot(wt('mit', 1, 106.3) - .02, 'S', null, L => { villa(L); WACH.forEach((c, i) => { put(c, VHX + (i ? 3.4 : -3.4), 0, -18.6, 0); act(c, L, { aRx: 1.2, aRe: .4, aLz: .1 }, 'angry'); torch(c, L, 'R', PT(VHX + (i ? 10 : -10) + Math.sin(L.T * 2 + i) * 6, 0, 10)); breath(c, L.T); });
  badge('big', '2', W / 2, H * .2, (L.T - wt('zwei', 1, 106)) / .3); cm([VHX, 6.4, 2, VHX, 5.6, -19, 46], [VHX, 6.4, 0, VHX, 5.6, -19, 46], L.k); sh(V(VHX, 0, -18), 25); }, [[.1, 'steps_heavy', .4]]);
// 91 «das ganze Jahr.» los guardias inmóviles mientras la nieve cae más fuerte; «365 TAGE»
shot(wt('das', 1, 107.7) - .02, 'B', null, L => { villa(L); SNOWK = 1.6; WACH.forEach((c, i) => { put(c, VHX + (i ? 3.4 : -3.4), 0, -18.6, 0); act(c, L, { aLz: .05 }, 'angry'); });
  badge('tag', '365 TAGE', W / 2, H * .17, (L.lt - .1) / .3); cm([VHX + 10, 3, -8, VHX, 6, -20, 48], [VHX + 9, 3.2, -9, VHX, 6, -20, 48], L.k); sh(V(VHX, 0, -18), 25); }, [[0, 'wind_howl', .4]]);
// 92 «Davor parkt ein schwarzer Mercedes,» la berlina negra brillante, la luna reflejada en la carrocería
shot(wt('Davor', 1, 108) - .02, 'R', null, L => { villa(L); POST.push(() => { const p = wpos(VH.MB); orbit(p.clone().add(V(0, 2.4, 0)), lerp(19, 16, L.k), .35 + .5 + L.k * .4, .12, 44); }); xl(2, PT(VHX - 8, 8, 0), 0xc8d8ff, 30, 25); sh(V(VHX - 14, 0, -6), 25); }, [[0, 'car', .4], [.2, 'sparkle', .3]]);
// 93 «der schönste Wagen der Stadt.» la estrella de Mercedes y los faros que se encienden
shot(wt('der', 1, 109.85) - .02, 'Z', null, L => { villa(L); POST.push(() => { VH.MB.updateMatrixWorld(true); const p = VH.MB.localToWorld(V(0, 2.25, 7.4)); const q = VH.MB.localToWorld(V(1.2, 3.0, 13.5)); cam([q.x, q.y, q.z], [p.x, p.y, p.z], 34 - L.k * 3); xl(2, q, 0xffffff, 12, 10); }); badge('gold', 'MERCEDES', W / 2, H * .2, (L.lt - .2) / .3, 1, .8); sh(V(VHX - 14, 0, -6), 15); }, [[.1, 'click_metal', .4], [.3, 'sparkle', .4]]);
// 94 «Um zwölf» 12:00: las patrullas llegan al puente con las luces azules
shot(wt('Um', 1, 111.5) - .02, 'W', null, L => { bridge(L); badge('clock', '12:00', W / 2, H * .2, (L.lt - .05) / .3); cm([BRX + 60, 14, 40, BRX - 10, 3, 0, 46], [BRX + 54, 12, 36, BRX - 10, 3, 0, 46], L.k); sh(V(BRX - 10, 0, 0), 50); }, [[0, 'siren', .5], [.1, 'car', .4]]);
// 95 «stellte die Polizei drei Streifenwagen» los tres coches atravesados; «3»
shot(wt('stellte') - .02, 'C', null, L => { bridge(L); POL.forEach((c, i) => { put(c, BRX - 6 + i * 1.2, 2.3, -7 + i * 7, -PI / 2 + .2); act(c, L, { aRx: .4, aLz: .1 }, 'determined'); });
  badge('big', '3', W / 2, H * .2, (L.T - wt('drei', 1, 112)) / .3); cm([BRX + 18, 10, 14, BRX - 8, 5, 0, 46], [BRX + 16, 10, 12, BRX - 8, 5, 0, 46], L.k); sh(V(BRX - 10, 0, 0), 35); }, [[0, 'door_close', .4], [.2, 'radio', .4]]);
// 96 «quer über die Brücke,» desde arriba: el puente de piedra cortado por las patrullas sobre el río helado
shot(wt('quer') - .02, 'Z', null, L => { bridge(L); POL.forEach((c, i) => { put(c, BRX - 6 + i * 1.2, 2.3, -7 + i * 7, -PI / 2 + .2); act(c, L, { aRx: 1.2, aRe: .3 }, 'determined'); torch(c, L, 'R', PT(BRX + 30, 2, (i - 1) * 6)); });
  cm([BRX + 2, 46, 30, BRX - 6, 0, 0, 46], [BRX + 2, 42, 26, BRX - 6, 0, 0, 46], L.k); sh(V(BRX, 0, 0), 60); }, [[.1, 'river', .4]]);
// 97 «die einzige Straße aus der Stadt.» el cartel de Kaltenbach tachado y la carretera vacía que se pierde en la niebla
shot(wt('die', 1, 114.7) - .02, 'S', null, L => { bridge(L, { fog: .011 }); badge('tag', 'EINZIGE STRASSE', W / 2, H * .17, (L.lt - .3) / .3); cm([BRX + 60, 5, 8, BRX + 48, 7, 11, 44], [BRX + 58, 5.2, 6, BRX + 40, 7, 11, 44], L.k); sh(V(BRX + 48, 0, 11), 25); }, [[.1, 'wind_howl', .4]]);
// 98 «Im Stadtfunk hieß es,» el locutor del Stadtfunk habla por el micro; «ON AIR»
shot(wt('Im', 1, 116) - .02, 'W', null, L => { funkS(L); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: 1.1, aLx: .8, aRe: 1.2, aLe: 1.2, headX: .1 }); talk(c, L.T, L.t0, L.t1, 'talk');
  cm([SFX_ + 5, 7, -7, SFX_, 6.2, -1.5, 44], [SFX_ + 4, 7, -6.4, SFX_, 6.2, -1.5, 44], L.k); }, [[0, 'radio', .6], [.1, 'button', .3]]);
// 99 «der Sender bleibe die ganze Nacht an,» el cartel ON AIR en rojo; «DIE GANZE NACHT»
shot(wt('der', 1, 117.4) - .02, 'Z', null, L => { funkS(L); badge('red', 'DIE GANZE NACHT', W / 2, H * .2, (L.lt - .2) / .3, 1, .7); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: 1.1, aLx: .8, aRe: 1.2, aLe: 1.2 }); talk(c, L.T, L.t0, L.t1, 'talk'); cm([SFX_ + 3, 7, 7, SFX_, 8.4, -8, 46], [SFX_ + 2.4, 7, 6, SFX_, 8.4, -8, 46], L.k); }, [[0, 'radio', .4], [.2, 'neon_buzz', .4]]);
// 100 «und wer uns sieht, soll sich melden.» Krause en la cabina de su pick-up descuelga el micro de la radio
shot(wt('wer', 1, 119) - .02, 'S', null, L => { gasse(L); const c = krause; put(c, -20.4, 0, 15.5, PI / 2 + .4); act(c, L, { aRx: 2.3, aRz: -.5, aRe: 2.4, headZ: .15 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' }); inHand(FUNK, c, 'R', [0, -1.2, .4], [0, 0, 0], .8);
  POST.push(() => { glowAt(wpos(FUNK), 30, 0x60ff90, 2); onFace(c, 5, 0, -1.4, 40, L.k, 4.4); }); badge('tag', 'MELDEN!', W / 2, H * .17, (L.T - wt('melden')) / .3); sh(V(-20, 0, 15), 20); }, [[0, 'radio', .5], [.3, 'click_metal', .4]]);
// 101 «In Kaltenbach hat jeder Pick-up ein Funkgerät.» fila de pick-ups con antenas y barras de focos; las radios crepitan
shot(wt('In', 1, 120.4) - .02, 'W', null, L => { gasse(L); show(RG2, 30, 0, -3, PI / 2); show(RG3, 46, 0, 3.4, PI / 2); show(MG.RG, -9, 0, 15.5, PI / 2); POST.push(() => { for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 6)), .25, .8); }); });
  badge('tag', 'FUNKGERÄT', W / 2, H * .17, (L.T - wt('Funkgerät')) / .3); cm([10, 9, 10, 36, 4, 0, 50], [12, 8.4, 9, 38, 4, 0, 50], L.k); sh(V(36, 0, 0), 40); }, [[0, 'radio', .5], [.4, 'tv_static', .3]]);
// 102 «Ich wollte in den Wald rennen.» Tim en el borde del pueblo mira el bosque oscuro y da un paso
shot(wt('Ich', 1, 122.3) - .02, 'Z', null, L => { forest(L); put(tim, WAX, 0, 10 - L.lt * 2, PI); act(tim, L, [[0, { lean: .1 }], [.4, runP(L.T, 0)]], 'determined'); breath(tim, L.T);
  cm([WAX + 3, 5, 20, WAX, 5, -20, 48], [WAX + 2, 5, 18, WAX, 5, -20, 48], L.k); sh(V(WAX, 0, 6), 25); }, [[.3, 'steps_snow', .5]]);
// 103 «Papa schüttelte den Kopf.» Papa lo sujeta del hombro y niega con la cabeza
shot(wt('Papa', 1, 123.4) - .02, 'S', null, L => { gasse(L); put(papa, -2, 0, -6, .6); put(tim, 1, 0, -4.8, -PI / 2 - .4); act(papa, L, { aRx: 1.5, aRz: -.1, aRe: .2, headY: Math.sin(L.T * 9) * .35 }, 'sad'); act(tim, L, {}, 'worried'); breath(papa, L.T);
  onFace(papa, 5.6, -.2, -.8, 40, L.k, 5); sh(V(-1, 0, -5), 20); }, [[.1, 'cloth', .3]]);
// 104 «„Im Wald suchen sie zuerst.» el bosque cruzado por haces de focos; cazadores con perros entre los árboles
shot(wt('Im', 1, 124.5) - .02, 'C', null, L => { forest(L); hunters(L, WAX, -26, 8, 113, { ry: PI, r0: 2, r1: 12, face: PT(WAX, 0, -80), mode: 'walk', speed: 2, beams: 5 });
  HUNDE.forEach((h, i) => { show(h, WAX - 6 + i * 6, 0, -20 - L.lt * 2, PI); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 10 + j * 1.6 + i) * .5); });
  POST.push(() => { for (let j = 0; j < 3; j++) beam(PT(WAX - 40 + j * 40, 30, -90), PT(WAX - 10 + j * 10 + Math.sin(L.T * 1.5 + j * 2) * 12, 0, -30), .45, 1.1); });
  badge('red', 'ZUERST', W / 2, H * .2, (L.T - wt('zuerst')) / .3, 1, .8); cm([WAX + 4, 6, 6, WAX, 4.6, -30, 50], [WAX + 3, 6, 4, WAX, 4.6, -30, 50], L.k); sh(V(WAX, 0, -24), 30); }, [[0, 'bark', .5], [.3, 'growl', .4], [.4, 'owl', .3]]);
// 105 «Jedes Jahr.“» primer plano de Papa, serio
shot(wt('Jedes', 1, 125.8) - .02, 'Z', null, L => { gasse(L); put(papa, -2, 0, -6, .6); act(papa, L, { aRx: 1.5, aRz: -.1, aRe: .2 }, 'sad'); talk(papa, L.T, L.t0, L.t1, 'sad'); breath(papa, L.T); onFace(papa, 4.4, 0, -.4, 38, L.k, 4); sh(V(-2, 0, -6), 15); }, []);
// 106 «Dann kam Rudi.» un pick-up verde llega con los faros por la nieve: es Rudi
shot(wt('Dann', 1, 126.4) - .02, 'W', null, L => { gasse(L); const x = lerp(-34, -16, easeOut(clamp(L.lt / .7))); show(RUDIPU, x, 0, 3.6, PI / 2); POST.push(() => { for (const h of RUDIPU.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .35, .5); } });
  put(rudi, x + 2, 0, 7.2, PI / 2); rudi.root.visible = L.lt > .8; act(rudi, L, [[0, {}], [.9, 'wave']], 'happy', { mouth: 'open_smile' });
  cm([6, 4.2, 12, -20, 3.8, 4, 46], [5, 4.4, 11, -18, 3.8, 4, 46], L.k); sh(V(-16, 0, 4), 30); }, [[0, 'car', .6], [.6, 'brake', .4], [.9, 'door_close', .4]]);
// 107 «Rudi Kessler ist Papas bester Freund,» Rudi, enorme, barba pelirroja, gorro de lana; «RUDI KESSLER»
shot(wt('Rudi', 2, 126.7) - .02, 'I', null, L => { gasse(L); put(rudi, -6, 0, 0, .4); act(rudi, L, [[0, { aRx: .4 }], [.4, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .6, aRe: .6 }]], 'happy', { mouth: 'open_smile' }); breath(rudi, L.T);
  badge('tag', 'RUDI KESSLER', W / 2, H * .17, (L.lt - .1) / .3); onBody(rudi, 15, -.1, .1, 42, L.k, 13); sh(V(-6, 0, 0), 20); }, [[.4, 'laugh_deep', .5]]);
// 108 «seit sie so alt waren wie ich.» flashback en sepia: Papa y Rudi adolescentes, abrazados, con un balón
shot(wt('seit', 1, 128.7) - .02, 'F', null, L => { gasse(L); sepia(L); const p = put(papa, -2, 0, 0, .25), r = put(rudi, 2, 0, 0, -.25); p.root.scale.setScalar(.88); r.root.scale.setScalar(.9); act(papa, L, { aRx: .6, aRz: -1.2, aRe: .4 }, 'happy', { mouth: 'open_smile' }); act(rudi, L, { aLx: .6, aLz: -1.2, aLe: .4 }, 'happy', { mouth: 'open_smile' });
  badge('tag', 'VOR 25 JAHREN', W / 2, H * .17, (L.lt - .1) / .3); cm([0, 5, 13, 0, 4.4, 0, 44], [0, 5, 11.5, 0, 4.4, 0, 44], L.k); sh(V(0, 0, 0), 20); }, [[0, 'film_roll', .6], [.1, 'foto', .4]]);
// 109 «Er hat mir das Autofahren beigebracht.» (sepia) Tim al volante del pick-up de Rudi; Rudi le da indicaciones
shot(wt('Er', 1, 129.9) - .02, 'S', null, L => { gasse(L); sepia(L); show(RUDIPU, -8 + L.lt * 1.2, 0, 3.6, PI / 2); RUDIPU.tarp.visible = false; sit(tim, -8 + L.lt * 1.2 - .4, 3.6, 3.6 - 1.3, PI / 2, L, { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }); cara(tim, L.T, { expr: 'happy', mouth: 'open_smile' });
  put(rudi, -6 + L.lt * 1.2, 0, 7.8, PI / 2 + .6); act(rudi, L, { aRx: 1.6, aRz: -.1, aRe: .1 }, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) ? 'talk' : 'smile' });
  cm([4, 5, 14, -6, 4.6, 4.4, 44], [3, 5, 13, -6, 4.6, 4.4, 44], L.k); sh(V(-6, 0, 5), 25); }, [[0, 'car', .5]]);
// 110 «Auf der Veranda umarmte er Papa sehr lange.» abrazo largo en el porche, bajo las lucecitas
shot(wt('Auf', 1, 131.2) - .02, 'B', null, L => { gasse(L); put(rudi, -.2, 1.75, -16.6, -.15); put(papa, 1.2, 1.75, -15.2, PI + .1); const hug = { aLx: 1.5, aRx: 1.5, aLz: -.9, aRz: -.9, aLe: .6, aRe: .6, headX: .1 }; act(rudi, L, hug, 'sad', { eyes: 'closed' }); act(papa, L, hug, 'sad', { eyes: 'closed' });
  cm([-4.4, 7, -9.6, -.2, 7.6, -16.6, 40], [-4, 7, -10.2, -.2, 7.6, -16.6, 38], L.k); sh(V(0, 0, -15), 20); }, [[0, 'hug', .5], [.1, 'cloth', .4]]);
// 111 «„Mein Keller“, sagte er.» Rudi, con la mano en el hombro de Papa, baja la voz
shot(wt('Mein', 1, 133.2) - .02, 'Z', null, L => { gasse(L); put(rudi, 2.4, 1.75, -16.8, -1.02); put(papa, -1.6, 1.75, -14.6, 2.1); act(rudi, L, { aLx: 1.5, aLz: -.1, aLe: .3, lean: .1 }, 'warm'); talk(rudi, L.T, L.t0, L.t1, 'warm'); act(papa, L, {}, 'worried');
  POST.push(() => { const h = hp(rudi); cam([h.x - 1.2, h.y + .2, h.z + 6.4], [h.x, h.y - 1, h.z], 42 - L.k * 2); }); sh(V(0, 0, -16), 20); }, []);
// 112 «„In meinem Keller sucht euch niemand.» imagen del sótano: escalera, bombilla, oscuridad
shot(wt('In', 1, 134.5) - .02, 'S', null, L => { kellerS(L); KE.bulb.rotation.z = Math.sin(L.T * 1.5) * .05; badge('tag', 'NIEMAND', W / 2, H * .17, (L.T - wt('niemand')) / .3); cm([KEX + 2, 6, 11, KEX + 6, 6, -6, 50], [KEX + 1, 6.4, 10, KEX + 6, 6.4, -6, 50], L.k); sh(V(KEX, 0, 0), 25); }, [[0, 'drip', .4], [.2, 'hum_low', .3]]);
// 113 «Ihr bleibt unten bis zur Morgensirene,» Rudi habla a toda la familia en el porche; Emma se esconde tras Mama
shot(wt('Ihr', 1, 135.9) - .02, 'W', null, L => { gasse(L); put(rudi, 3, 1.75, -15, -PI / 2 - .6); act(rudi, L, { aRx: 1.0 + Math.sin(L.T * 3) * .15, aRz: .2, aRe: 1 }, 'warm'); talk(rudi, L.T, L.t0, L.t1, 'warm');
  for (const [c, x, z] of [[papa, -2.6, -16.2], [mama, -1, -17], [tim, .4, -16.4], [emma, -1.6, -18.2]]) { put(c, x, 1.75, z, .9); act(c, L, c === emma ? { aLx: 1.2, aLz: -.4, aLe: 1 } : {}, 'worried'); }
  cm([9, 6.8, -10, -.8, 5, -16.8, 46], [8.4, 6.8, -10.6, -.8, 5, -16.8, 46], L.k); sh(V(0, 0, -16), 25); }, []);
// 114 «und ich schließe von oben ab,» un candado se cierra en la trampilla del sótano
shot(wt('und', 1, 137.4) - .02, 'Z', null, L => { kellerS(L, { bulb: 90 }); const s = KE.hatch; show(SCHLOSS, 0, 0, 0); s.updateMatrixWorld(true); const p = s.localToWorld(V(0, -.8, 2.0)); SCHLOSS.position.copy(p); SCHLOSS.rotation.set(0, 0, 0); SCHLOSS.shackle.position.y = L.lt > .5 ? .2 : .38;
  cam([p.x + 2.4, p.y - 2.8, p.z + 3.4], [p.x, p.y, p.z], 40 - L.k * 3); sh(V(KEX + 9, 0, -6), 15); }, [[.5, 'cerrojo', .7]]);
// 115 «damit keiner reinkommt.“» Rudi da una palmada en la espalda a Papa y sonríe
shot(wt('damit', 1, 138.5) - .02, 'C', null, L => { gasse(L); put(rudi, 2.4, 1.75, -16.8, -1.02); put(papa, -1.6, 1.75, -14.6, 2.1); act(rudi, L, { aLx: 1.5 + Math.max(0, Math.sin(L.T * 10)) * .2, aLz: -.1, aLe: .3 }, 'warm', { mouth: 'smile' }); talk(rudi, L.T, L.t0, L.t1, 'warm'); act(papa, L, {}, 'sad');
  cm([3.5, 6.4, -9, .4, 5.4, -15.7, 48], [3.2, 6.2, -9.6, .4, 5.4, -15.7, 48], L.k); sh(V(0, 0, -16), 20); }, [[.2, 'knock', .2]]);
// 116 «Papa hätte fast geweint.» primer plano de Papa con los ojos húmedos
shot(wt('Papa', 1, 139.5) - .02, 'B', 'slow', L => { gasse(L); put(papa, -1.8, 1.75, -16.2, PI / 2 + .3); act(papa, L, { headX: .15 }, 'sad', { mouth: 'frown' }); tears(papa, L.T); breath(papa, L.T); onFace(papa, 4.6, 0, .8, 38, L.k, 4); sh(V(-1.8, 0, -16), 15); }, [[.1, 'sniff', .4]]);
// 117 «Mama ging rein und fing an zu packen.» en el salón, Mama mete ropa a toda prisa en las maletas
shot(wt('Mama', 1, 140.6) - .02, 'W', null, L => { stubeS(L); put(mama, STX + 2, 0, 7, PI); act(mama, L, { aLx: 1.2 + Math.sin(L.T * 9) * .3, aRx: 1.2 + Math.cos(L.T * 9) * .3, aLe: .6, aRe: .6, lean: .15 }, 'worried'); KOF.forEach((k, i) => show(k, STX - 1.6 + i * 3.6, 0, 4.4, .1 * i, 1));
  cm([STX + 2.6, 6.4, -2, STX + 2, 4.6, 6, 48], [STX + 2.2, 6.4, -1.4, STX + 2, 4.6, 6, 48], L.k); }, [[0, 'zip', .5], [.4, 'cloth', .5]]);
// 118 «Aber während Papa das Auto belud,» Papa mete una maleta en el maletero del coche familiar
shot(wt('Aber', 1, 142.2) - .02, 'S', null, L => { gasse(L); MG.KO.trunk.rotation.x = -1.3; put(papa, -11, 0, -8.4, PI); act(papa, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, crouch: .2 }], [.4, { aLx: 1.7, aRx: 1.7, lean: .3 }]], 'determined'); inHand(KOF[0], papa, 'R', [-.9, -1.6, 1.2], [0, PI / 2, 0], .75);
  cm([-4.5, 6.2, -14.5, -10.5, 4.4, -8.6, 46], [-4.8, 6.2, -14, -10.5, 4.4, -8.6, 46], L.k); sh(V(-11, 0, -10), 20); }, [[.4, 'thud', .4]]);
// 119 «fragte Rudi mich, wo Papa den Taler aufbewahrt.» Rudi se agacha hacia Tim y le pregunta en voz baja; «WO?»
shot(wt('fragte', 1, 143.9) - .02, 'Z', null, L => { gasse(L); put(rudi, 4.4, 0, -6.8, -PI / 2 - .2); put(tim, 1.2, 0, -7.2, PI / 2 + .1); act(rudi, L, { crouch: .35, lean: .3, aLx: .8, aLe: 1, headX: .2 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); act(tim, L, { headX: -.1 }, 'confused');
  bubble(rudi, 'Wo ist der Taler?', (L.T - wt('wo', 1, 144.5)) / .3, 1.6); onBody(rudi, 13, -.9, .08, 42, L.k, 11.5); sh(V(3, 0, -7), 20); }, [[.2, 'whisper', .5], [.6, 'tension_str', .4]]);
// 120 «Zehn Minuten später» reloj: «+10 MIN»
shot(wt('Zehn', 1, 146) - .02, 'R', null, L => { stubeS(L); badge('clock', '+10 MIN', W / 2, H * .3, (L.lt - .05) / .25); cm([STX + 8, 9, 10, STX - 4, 5, -4, 50], [STX + 7, 9.2, 9, STX - 4, 5, -4, 50], L.k); }, [[0, 'clock_spin', .5]]);
// 121 «fragte er Mama genau dasselbe.» Rudi con Mama junto a las maletas; ella duda
shot(wt('fragte', 1, 146.8) - .02, 'C', null, L => { stubeS(L); put(rudi, STX + 6.2, 0, 5, -PI / 2 - .3); put(mama, STX + 3.6, 0, 4.6, PI / 2 + .2); act(rudi, L, { lean: .12, aLx: .9, aLe: 1, headX: .1 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); act(mama, L, { aLx: 1.2, aLz: -.3, aLe: 1.3 }, 'confused');
  KOF.forEach((k, i) => show(k, STX - 8 + i * 4, 0, 3.4, .1 * i, 1)); bubble(rudi, 'Wo ist der Taler?', (L.lt - .2) / .3, 1.6); cm([STX + 5, 6, 11.4, STX + 5, 4.6, 4.8, 56], [STX + 4.6, 6, 11, STX + 5, 4.6, 4.8, 56], L.k); }, [[.2, 'whisper', .5]]);
// 122 «Ich sagte es Papa.» Tim se acerca a Papa junto al coche y le habla bajito
shot(wt('Ich', 1, 148.4) - .02, 'S', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .2); put(tim, -5.6, 0, -8.6, -PI / 2 - .3); act(tim, L, { aRx: .8, aRe: 1.2, lean: .1 }, 'worried'); talk(tim, L.T, L.t0, L.t1, 'worried'); act(papa, L, {}, 'neutral');
  cm([-7, 5.8, -1.5, -7, 5, -9, 46], [-6.6, 5.8, -2.2, -7, 5, -9, 46], L.k); sh(V(-7, 0, -9), 20); }, [[.1, 'whisper', .4]]);
// 123 «Papa sagte:» Papa se vuelve hacia él, tranquilo
shot(wt('Papa', 1, 149.3) - .02, 'Z', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .6); act(papa, L, { aRx: .6, aRe: .6 }, 'warm'); onFace(papa, 5, -.2, -.6, 40, L.k, 4.4); sh(V(-8, 0, -9), 15); }, []);
// 124 «„Tim, ich kenne den Mann seit fünfundzwanzig Jahren.“» Papa con la mano en el hombro de Tim; «25 JAHRE»
shot(wt('Tim', 1, 150) - .02, 'W', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .2); put(tim, -5.6, 0, -8.6, -PI / 2 - .3); act(papa, L, { aLx: 1.5, aLz: -.1, aLe: .3 }, 'warm'); talk(papa, L.T, L.t0, L.t1, 'warm'); act(tim, L, {}, 'worried');
  badge('gold', '25 JAHRE', W / 2, H * .2, (L.T - wt('fünfundzwanzig')) / .3, 1, .9); cm([-7.4, 5.8, -1.5, -7, 5, -9, 46], [-7, 5.8, -2.2, -7, 5, -9, 46], L.k); sh(V(-7, 0, -9), 20); }, [[.9, 'ding_soft', .5]]);
// 125 «Und damit war das Thema erledigt.» Papa cierra el maletero de golpe y se va; Tim se queda solo en la nieve
shot(wt('Und', 1, 152.1) - .02, 'C', null, L => { gasse(L); MG.KO.trunk.rotation.x = lerp(-1.3, 0, easeIn(clamp(L.lt / .25))); put(papa, -8 + L.lt * 2.5, 0, -9.6 + L.lt * .6, PI / 2 + .3); act(papa, L, L.lt < .3 ? { aRx: 2.2, aRe: .3 } : walkP(L.T, 0), 'neutral'); put(tim, -5.6, 0, -6.6, PI); act(tim, L, {}, 'sad'); breath(tim, L.T);
  cm([-4, 4.8, -15, -6.5, 4.4, -6, 48], [-4.2, 4.8, -14.4, -6.5, 4.4, -6, 48], L.k); sh(V(-8, 0, -10), 25); }, [[.22, 'door_slam', .6], [.4, 'steps_snow', .4]]);
// ---------- d: la cuenta atrás, la lona azul, el sótano, la sirena, el candado, el teléfono (153,7 – 202,6 s) ----------
const KANISTER = P_(new THREE.Group()); { box(2, 2.6, 1.1, mat(0xc81a1a, { roughness: .45, metalness: .3 }), .2, KANISTER, 0, 1.3, 0); box(.9, .3, .3, mat(0x1a1a1a), .05, KANISTER, -.4, 2.75, 0); const t = textPlane(1.6, .5, 160, 50, (c, w, h) => { c.fillStyle = '#f4d000'; c.fillRect(0, 0, w, h); txt(c, 'BENZIN', w / 2, h / 2 + 2, 30, '#1a1a1a'); }); t.position.set(0, 1.4, .56); KANISTER.add(t); }
const DOSE = P_(new THREE.Group()); { const t = canvasTex(128, 96, (c, W, H) => { c.fillStyle = '#c8101e'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd200'; c.fillRect(0, 26, W, 44); txt(c, 'MAGGI', W / 2, 48, 26, '#c8101e'); c.fillStyle = '#ffffff'; c.font = '700 13px sans-serif'; c.textAlign = 'center'; c.fillText('Ravioli', W / 2, 86); }, true); const d = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1.3, 16), [new THREE.MeshStandardMaterial({ map: t, roughness: .4, metalness: .3 }), mat(0xc8ccd4, { metalness: .9 }), mat(0xc8ccd4, { metalness: .9 })]); DOSE.add(d); }
// el pick-up de Rudi delante de los Brandt (caja hacia -x, en x ≈ 0)
const RUDI_AT = (L, tarp = true) => { show(RUDIPU, 4, 0, -3, PI / 2); RUDIPU.tarp.visible = tarp; };
// la familia tumbada en la caja del pick-up (cabeza hacia la cabina)
function bedLie(L, expr = 'fear') { [[papa, -4.7], [mama, -3.5], [emma, -2.3], [tim, -1.1]].forEach(([c, z], i) => { lie(c, -2.7, 3.75, z, -PI / 2, L, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }); c.root.scale.setScalar((c.spec.scale || 1) * .86); cara(c, L.T + i, { expr, mouth: 'grimace' }); }); }
// sótano: la familia sentada en las cuatro sillas plegables
function seated(L, o = {}) { const list = [[papa, 0], [mama, 1], [emma, 2], [tim, 3]]; list.forEach(([c, i]) => { if (o.skip === c) return; const C = KE.CH[i]; const p = wpos(C); sit(c, p.x, 2.5, p.z + .2, 0, L, { aLx: .5, aRx: .5, aLe: .8, aRe: .8, headX: o.up ? -.55 : .05, ...shiver(L.T + i, o.shiver ?? .5) }); cara(c, L.T + i, { expr: o.expr || 'fear', mouth: o.mouth || 'flat' }); breath(c, L.T + i, .7); }); }
// sombras que pasan por las rendijas del techo (pasos de Rudi)
const SLD = mat(0x050505);
function steps(L, x) { KE.g.slit.emissiveIntensity = 2.4; KE.SL.forEach((s, j) => { const d = Math.abs(wpos(s).x - x); s.material = d < 2.2 ? SLD : KE.g.slit; }); }

// 126 «Um halb vier» 15:30: el reloj rojo del estudio
shot(wt('Um', 1, 153.6) - .02, 'W', null, L => { funkS(L); badge('clock', '15:30', W / 2, H * .2, (L.lt - .05) / .3); cm([SFX_ + 3, 7.4, -2, SFX_ + 8, 7.2, -10, 40], [SFX_ + 4, 7.4, -3, SFX_ + 8, 7.2, -10, 38], L.k); }, [[0, 'clock_tick', .5]]);
// 127 «begann der Stadtfunk mit dem Countdown.» el locutor pulsa el botón: empieza la cuenta atrás
shot(wt('begann') - .02, 'Z', null, L => { funkS(L); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: L.lt > .4 ? 1.6 : 1.1, aRe: .6, aLx: .8, aLe: 1.2, headX: .2 }); talk(c, L.T, L.t0, L.t1, 'smug');
  badge('tag', 'COUNTDOWN', W / 2, H * .17, (L.T - wt('Countdown')) / .3); cm([SFX_ - 4, 7.4, -7, SFX_, 6, -1.6, 44], [SFX_ - 3.4, 7.2, -6.4, SFX_, 6, -1.6, 44], L.k); }, [[.4, 'button', .5], [.5, 'radio', .4]]);
// 128 «Noch eine Stunde bis Sonnenuntergang.» la última luz roja tras los tejados; el contador baja
shot(wt('Noch', 1, 155.5) - .02, 'S', 'slow', L => { gasse(L); setSky([.02, .025, .06], [.12, .06, .12], [.55, .18, .12]); scene.fog.color.setRGB(.16, .08, .12);
  const s = Math.max(0, 3599 - Math.floor(L.lt * 7)); badge('clock', `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, W / 2, H * .2, (L.lt - .05) / .3);
  cm([30, 3, 4, -40, 14, -60, 52], [30, 3.4, 4, -40, 16, -60, 48], L.k); sh(V(0, 0, -10), 60); }, [[0, 'tick_down', .5]]);
// 129 «Autos fuhren langsam vorbei» pick-ups con barras de focos pasan despacio frente a la casa
shot(wt('Autos') - .02, 'W', null, L => { gasse(L); show(RG2, -18 + L.lt * 4, 0, 3.4, PI / 2); show(RG3, -40 + L.lt * 4, 0, 3.4, PI / 2); POST.push(() => { for (const R of [RG2, RG3]) for (const h of R.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .3, .45); } });
  cm([14, 4.2, 12, -10, 3.6, 0, 48], [13, 4.2, 11, -8, 3.6, 0, 48], L.k); sh(V(-10, 0, 2), 35); }, [[0, 'car', .6], [.3, 'wheels', .3]]);
// 130 «und starrten in unsere Fenster.» un cazador de pie en la caja apunta la linterna a las ventanas de los Brandt; Tim se aparta de la cortina
shot(wt('und', 1, 158.4) - .02, 'Z', null, L => { gasse(L); show(RG2, -2 + L.lt * 2, 0, 3.4, PI / 2); const c = EX[26]; put(c, -6 + L.lt * 2, 3.1, 3.4, PI + .1); act(c, L, { aRx: 1.4, aRe: .2 }, 'sus'); torch(c, L, 'R', PT(-3.6, 5, -19.5));
  cm([4, 6.4, 15, -4, 7.4, 2, 48], [3, 6.6, 14, -4, 7.4, 2, 48], L.k); sh(V(-4, 0, 2), 25); }, [[0, 'car', .4], [.2, 'tension_str', .4]]);
// 131 «Emma fragte, ob wir die Torte mitnehmen dürfen.» Emma, con la tarta en brazos, mira a Mama
shot(wt('Emma', 1, 159.8) - .02, 'S', null, L => { stubeS(L, { h: .5, fill: 22 }); put(emma, STX + 4, 0, 6, -.4); act(emma, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6, headX: -.15 }, 'sad'); talk(emma, L.T, L.t0, L.t1, 'sad'); inHand(TORTE, emma, 'R', [-.9, -2.0, 1.3], [0, 0, 0], .5);
  onBody(emma, 12, .5, .16, 42, L.k, 10.5); }, []);
// 132 «Mama sagte ja.» Mama asiente y le acaricia la cabeza
shot(wt('Mama', 1, 161.5) - .02, 'C', null, L => { stubeS(L, { h: .5, fill: 22 }); put(mama, STX + 7.4, 0, 4.8, -PI / 2 - .6); put(emma, STX + 4.6, 0, 6, PI / 2 - .4); act(mama, L, { aRx: 1.6, aRe: .7, headX: .1 + Math.sin(L.T * 8) * .08 }, 'warm', { mouth: 'smile' }); act(emma, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6, headX: -.3 }, 'happy');
  onFace(mama, 5.4, -.2, -.6, 40, L.k, 4.8); }, [[.1, 'cloth', .3]]);
// 133 «Um zehn nach vier» 16:10: Rudi levanta la lona azul de la caja de su pick-up; la familia sube
shot(wt('Um', 1, 162.4) - .02, 'W', null, L => { gasse(L); RUDI_AT(L, false); badge('clock', '16:10', W / 2, H * .2, (L.lt - .05) / .3); put(rudi, -1.6, 0, -6.8, PI / 2 + .3); act(rudi, L, { aLx: 2.2, aRx: 2.2, aLe: .4, aRe: .4 }, 'warm');
  put(tim, -4, 0, -2.2, PI / 2); act(tim, L, { aLx: 1.6, aRx: 1.6, lLx: .8, lLk: .9, lean: .2 }, 'worried'); put(emma, -5, 0, -4, PI / 2); act(emma, L, {}, 'fear');
  cm([-12, 7, 8, -1, 3.6, -3, 46], [-11, 7.4, 7, -1, 3.6, -3, 46], L.k); sh(V(-1, 0, -3), 25); }, [[0, 'clock_tick', .4], [.2, 'cloth', .5]]);
// 134 «lagen wir hinten in Rudis Pick-up,» desde arriba: los cuatro tumbados en la caja, muy juntos
shot(wt('lagen') - .02, 'Z', null, L => { gasse(L); RUDI_AT(L, false); bedLie(L); cm([-8, 12, -3, .6, 3.4, -3, 44], [-7.4, 11.4, -3, .6, 3.4, -3, 44], L.k); sh(V(0, 0, -3), 20); }, [[0, 'heartbeat', .5]]);
// 135 «unter einer blauen Plane,» Rudi extiende la lona azul por encima de ellos
shot(wt('unter', 1, 164.4) - .02, 'S', null, L => { gasse(L); RUDI_AT(L, true); const k = easeOut(clamp(L.lt / .7)); RUDIPU.tarp.scale.set(1, k, 1); RUDIPU.tarp.position.set(0, 4.55, -3.9 + (1 - k) * 3.3); put(rudi, -4.8, 0, -3, PI / 2); act(rudi, L, { aLx: 1.8, aRx: 1.8, aLe: .3, aRe: .3, lean: .25 }, 'warm'); bedLie(L);
  badge('blue', 'PLANE', W / 2, H * .2, (L.T - wt('Plane', 1, 164.5)) / .3, 1, .8); cm([-9, 8.6, -12, 0, 3.8, -3, 46], [-8.4, 8.8, -12.4, 0, 3.8, -3, 46], L.k); sh(V(-1, 0, -3), 20); }, [[0, 'cloth', .7], [.3, 'tela', .5]]);
// 136 «die nach Benzin roch.» bajo la lona: luz azul, un bidón rojo de gasolina; Emma se tapa la nariz
shot(wt('die', 1, 165.6) - .02, 'Z', null, L => { gasse(L); TINT = 'rgba(20,70,200,.34)'; DARK = .2; put(emma, 30, 0, 3, PI - .3); act(emma, L, { aRx: 2.3, aRz: -.55, aRe: 2.5, headX: .1 }, 'sad', { mouth: 'grimace', eyes: 'closed' }); show(KANISTER, 27.6, 0, 4.4, .5, 1.2); badge('red', 'BENZIN', W / 2, H * .2, (L.T - wt('Benzin')) / .3, 1, .8); xl(2, PT(-1, 6, -3), 0x2a6aff, 22, 14);
  xl(2, PT(29, 8, 0), 0x2a6aff, 22, 14); cm([29.4, 4.6, -2.4, 29, 4.2, 3.4, 42], [29.4, 4.6, -1.6, 29, 4.2, 3.4, 40], L.k); sh(V(29, 0, 3), 15); }, [[.1, 'sniff', .5], [.2, 'pour', .2]]);
// 137 «Ich hielt Emmas Hand.» las manos entrelazadas bajo la lona azul
shot(wt('Ich', 1, 166.4) - .02, 'C', null, L => { gasse(L); TINT = 'rgba(20,70,200,.34)'; DARK = .2; put(tim, 29.2, 0, 3, PI); put(emma, 31.4, 0, 3, PI); act(tim, L, { aLx: .25, aLz: -.35, aLe: .2 }, 'fear'); act(emma, L, { aRx: .25, aRz: -.35, aRe: .2 }, 'fear'); xl(2, PT(30, 6, -1), 0x2a6aff, 22, 14);
  POST.push(() => { const a = tim.aL.hand.getWorldPosition(V(0, 0, 0)), b = emma.aR.hand.getWorldPosition(V(0, 0, 0)); const m = a.clone().lerp(b, .5); cam([m.x + .4, m.y + 2.6, m.z - 8.5], [m.x, m.y + 1.4, m.z], 42 - L.k * 3); }); sh(V(30, 0, 3), 12); }, [[.1, 'heartbeat', .6]]);
// 138 «Durch ein Loch in der Plane» por un agujero de la lona: la calle nevada de noche
shot(wt('Durch', 1, 167.4) - .02, 'I', null, L => { gasse(L, { fog: .01 }); show(RG2, 20, 0, 3.4, PI / 2); show(RG3, 34, 0, -3, PI / 2);
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(14,40,120,.97)'; c.beginPath(); c.rect(0, 0, W, H); const r = W * (.3 + L.k * .04); c.moveTo(W / 2 + r, H * .42); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, rr = r * (1 + Math.sin(i * 5.3) * .07); c.lineTo(W / 2 + Math.cos(a) * rr, H * .42 + Math.sin(a) * rr * 1.1); } c.fill('evenodd'); c.restore(); });
  cm([0, 5, -2, 26, 4, 0, 56], [0, 5, -2, 24, 4, 1, 52], L.k); sh(V(20, 0, 0), 30); }, [[0, 'cloth', .4]]);
// 139 «sah ich die Suchscheinwerfer angehen.» se encienden las barras de focos, ¡clac!, haces blancos en la nieve que cae
shot(wt('sah', 1, 168.4) - .02, 'F', null, L => { gasse(L, { fog: .01 }); show(RG2, 20, 0, 3.4, PI / 2); show(RG3, 34, 0, -3, PI / 2); const on = L.lt > .25; for (const R of [RG2, RG3]) R.spots.forEach(s => s.material.emissiveIntensity = on ? 3.4 : 0);
  POST.push(() => { if (on) for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .4, .9); }); }); xl(2, PT(14, 6, 0), 0xe8f0ff, on ? 50 : 0, 40);
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(14,40,120,.97)'; c.beginPath(); c.rect(0, 0, W, H); const r = W * .34; c.moveTo(W / 2 + r, H * .42); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, rr = r * (1 + Math.sin(i * 5.3) * .07); c.lineTo(W / 2 + Math.cos(a) * rr, H * .42 + Math.sin(a) * rr * 1.1); } c.fill('evenodd'); c.restore(); });
  badge('tag', 'SUCHSCHEINWERFER', W / 2, H * .72 - 120, (L.T - wt('Suchscheinwerfer')) / .3, 1, .8); cm([0, 5, -2, 26, 4, 1, 52], [0, 5, -2, 26, 4, 1, 50], L.k); sh(V(20, 0, 0), 30); }, [[.25, 'switch', .8], [.3, 'power_on', .5]]);
// 140 «Ein Pick-up nach dem anderen.» una fila de pick-ups que encienden sus focos uno tras otro
shot(wt('Ein', 1, 169.9) - .02, 'W', null, L => { gasse(L, { fog: .009 }); const R_ = [RG2, RG3, MG.RG]; R_.forEach((R, i) => { show(R, 16 + i * 14, 0, (i % 2 ? -3 : 3.4), PI / 2 + PI); }); [RG2, RG3].forEach((R, i) => { const on = L.lt > .15 + i * .35; R.spots.forEach(s => s.material.emissiveIntensity = on ? 3.4 : 0); });
  POST.push(() => { [RG2, RG3].forEach((R, i) => { if (L.lt > .15 + i * .35) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .35, .8); }); }); });
  cm([-6, 6, 12, 26, 4, 0, 50], [-5, 6.4, 11, 26, 4, 0, 50], L.k); sh(V(24, 0, 0), 40); }, [[.15, 'switch', .6], [.5, 'switch', .6], [.6, 'power_on', .4]]);
// 141 «Rudis Keller war kalt,» el sótano: piedra, vaho, la familia baja la escalera
shot(wt('Rudis', 1, 171) - .02, 'B', null, L => { kellerS(L); [[papa, 0], [mama, 1], [tim, 2]].forEach(([c, i]) => { const k = clamp(L.lt / 1.6 - i * .15); const z = 6 - i * 2.2 - k * 3; put(c, KEX + 9.5, Math.max(0, 1.2 + (z + 2) * 1.15 * .8), z, PI); act(c, L, walkP(L.T, i), 'fear'); breath(c, L.T + i); });
  badge('cyan', 'KALT', W / 2, H * .2, (L.T - wt('kalt', 1, 171)) / .3, 1, .8); cm([KEX - 6, 7, 10, KEX + 6, 6, -2, 52], [KEX - 5, 7, 9, KEX + 6, 6, -2, 52], L.k); sh(V(KEX, 0, 0), 25); }, [[0, 'pasos_madera', .6], [.2, 'wind', .3]]);
// 142 «mit einer einzigen Glühbirne an einer Schnur.» la bombilla se balancea; su sombra recorre las paredes
shot(wt('mit', 1, 172.1) - .02, 'Z', null, L => { kellerS(L); KE.bulb.rotation.z = Math.sin(L.T * 2) * .12; BULBL.position.copy(wpos(KE.bulb).add(V(0, -4.8, 0))); const p = BULBL.position;
  badge('tag', 'GLÜHBIRNE', W / 2, H * .17, (L.T - wt('Glühbirne')) / .3); cm([p.x + 3, p.y - 1.8, p.z + 5, p.x, p.y + .6, p.z, 42], [p.x + 2.6, p.y - 1.6, p.z + 4.4, p.x, p.y + .6, p.z, 40], L.k); sh(V(KEX, 0, 0), 20); }, [[0, 'hum_low', .5], [.3, 'wood_creak', .3]]);
// 143 «In den Regalen standen Dosen Maggi-Ravioli,» barrido por las estanterías llenas de latas rojas y amarillas
shot(wt('In', 1, 173.9) - .02, 'W', null, L => { kellerS(L, { bulb: 150 }); badge('gold', 'MAGGI RAVIOLI', W / 2, H * .2, (L.T - wt('Maggi')) / .3, 1, .8);
  cm([KEX - 7, 6, -10, KEX - 14, 5.6, -6, 42], [KEX - 7, 6, -1, KEX - 14, 5.6, 0, 42], L.k, x => x); sh(V(KEX - 12, 0, -3), 20); }, [[.1, 'golpe_metal', .3], [.3, 'can_open', .3]]);
// 144 «die einzigen, die Emma ohne Meckern isst.» Emma coge una lata y sonríe un poco
shot(wt('die', 1, 175.8) - .02, 'S', null, L => { kellerS(L, { bulb: 150 }); put(emma, KEX - 10, 0, -2, PI / 2 + .3); act(emma, L, { aRx: 1.6, aRe: .8, aLx: .8, aLe: 1.2 }, 'happy', { mouth: 'smile' }); inHand(DOSE, emma, 'R', [0, -1.2, .3], [0, 0, 0], 1); breath(emma, L.T);
  onBody(emma, 12, .3, .12, 42, L.k, 10.5); sh(V(KEX - 10, 0, -2), 15); }, [[.2, 'golpe_metal', .3], [.4, 'kids_laugh', .2]]);
// 145 «Hinten ein alter Heizkessel.» la caldera vieja con la portezuela al rojo
shot(wt('Hinten', 1, 177.5) - .02, 'Z', null, L => { kellerS(L); xl(2, PT(KEX - 8, 2.4, -6.6), 0xff6a1a, 18 + Math.sin(L.T * 13) * 4, 12); cm([KEX + 2, 6, 3, KEX - 8, 4.4, -10, 44], [KEX + 1.4, 6, 2, KEX - 8, 4.4, -10, 44], L.k); sh(V(KEX - 8, 0, -10), 15); }, [[0, 'fire_crackle', .4], [.1, 'metal_creak', .3]]);
// 146 «Und vier Klappstühle,» cuatro sillas plegables, vacías, en fila; «4»
shot(wt('Und', 1, 178.8) - .02, 'C', null, L => { kellerS(L); badge('big', '4', W / 2, H * .2, (L.T - wt('vier', 1, 178.9)) / .3); kellerS(L, { bulb: 170 }); cm([KEX, 9.4, 11.6, KEX, 2.8, 4, 54], [KEX, 9, 11.2, KEX, 2.8, 4, 54], L.k); sh(V(KEX, 0, 5), 20); }, [[.1, 'chair_roll', .3], [.2, 'ding_soft', .4]]);
// 147 «schon in einer Reihe aufgestellt.» travelling lateral a lo largo de las cuatro sillas perfectamente alineadas
shot(wt('schon', 1, 179.7) - .02, 'W', null, L => { kellerS(L, { bulb: 160 }); cm([KEX - 9, 5, 11.5, KEX - 5, 3, 5, 44], [KEX + 9, 5, 11.5, KEX + 5, 3, 5, 44], L.k, x => x); sh(V(KEX, 0, 5), 20); }, [[0, 'tension_str', .4]]);
// 148 «Als hätte er gewusst, dass wir kommen.» Tim mira las sillas y entiende algo; zoom lento
shot(wt('Als', 1, 180.9) - .02, 'B', 'slow', L => { kellerS(L); put(tim, KEX + 2, 0, 12, PI); act(tim, L, { headX: .15 }, 'sus', { mouth: 'flat' }); breath(tim, L.T); onFace(tim, 5.4, 0, .6, 40, L.k, 4.4); sh(V(KEX + 2, 0, 11), 15); }, []);
// 149 «„Seid leise“, sagte Rudi» Rudi en lo alto de la escalera, a contraluz, con el dedo en los labios
shot(wt('Seid') - .02, 'S', null, L => { kellerS(L, { bulb: 80 }); put(rudi, KEX + 9.5, 4.65, 4.1, 0); rudi.blob.visible = false; act(rudi, L, { aRx: 2.3, aRz: -.6, aRe: 2.5, headX: .3 }, 'neutral', { mouth: 'o' }); KE.hatch.rotation.x = -1.4; xl(2, PT(KEX + 9.5, 16, -6), 0xffd8a0, 40, 20);
  badge('tag', 'LEISE', W / 2, H * .17, (L.lt - .1) / .3); cm([KEX + 3, 4, 12, KEX + 9.5, 9.4, 4, 48], [KEX + 3.4, 4.2, 11.6, KEX + 9.5, 9.6, 4, 46], L.k); sh(V(KEX + 9, 0, 3), 20); }, [[.05, 'chist', .5]]);
// 150 «und schloss die Kellertür.» la trampilla baja y corta la luz de golpe
shot(wt('und', 1, 183.4) - .02, 'C', 'punch', L => { kellerS(L, { bulb: 80 }); const k = easeIn(clamp(L.lt / .3)); KE.hatch.rotation.x = -1.4 * (1 - k); xl(2, PT(KEX + 9.5, 16, -6), 0xffd8a0, 40 * (1 - k), 20); seated(L, { up: true });
  cm([KEX + 9, 6.6, 11.6, KEX - 2, 5.6, 5, 48], [KEX + 8.4, 6.6, 11.2, KEX - 2, 5.6, 5, 46], L.k); sh(V(KEX, 0, 3), 25); }, [[.28, 'door_slam', .8]]);
// 151 «Dann heulte die Sirene über die ganze Stadt.» el pueblo entero bajo la nieve; la sirena aúlla; todas las luces de búsqueda
shot(wt('Dann', 1, 184.3) - .02, 'Z', null, L => { gasse(L, { fog: .006 }); MG.SI.head.rotation.y = L.T * 3; POST.push(() => { for (let j = 0; j < 5; j++) beam(PT(-80 + j * 40, 26, 40), PT(-60 + j * 30 + Math.sin(L.T + j) * 20, 0, -10), .35, 1.2); });
  cm([0, 46, 30, 0, 4, -24, 56], [0, 50, 32, 0, 4, -24, 56], L.k); sh(V(0, 0, -10), 90); }, [[0, 'siren', 1]]);
// 152 «Lang und tief.» la sirena en el poste, girando, el sonido hace temblar la nieve
shot(wt('Lang', 1, 185.9) - .02, 'S', null, L => { gasse(L); MG.SI.head.rotation.y = L.T * 3; SHAKE = .25; cm([-25, 9, 6, -30, 18, 12.5, 44], [-26, 9.6, 6, -30, 18.4, 12.5, 42], L.k); sh(V(-30, 0, 12), 25); }, [[0, 'boom_grave', .5]]);
// 153 «Die Sonne war weg.» la última línea roja del horizonte se apaga: solo tinieblas
shot(wt('Die', 1, 186.7) - .02, 'B', null, L => { gasse(L, { fog: .009 }); const k = clamp(L.lt / .8); setSky([.012, .016, .04], [lerp(.12, .03, k), lerp(.06, .04, k), lerp(.12, .09, k)], [lerp(.5, .1, k), lerp(.16, .1, k), lerp(.1, .15, k)]); DARK = k * .25;
  cm([30, 4, 4, -40, 12, -60, 50], [30, 4, 4, -40, 12, -60, 50], L.k); sh(V(0, 0, -10), 60); }, [[0, 'wind_howl', .5]]);
// 154 «Direkt über uns hörte ich ein Schloss zuschnappen.» la familia mira hacia la trampilla, aterrada
shot(wt('Direkt') - .02, 'W', null, L => { kellerS(L, { bulb: 110 }); seated(L, { up: true }); cm([KEX + 9, 6.6, 11.6, KEX - 2, 5.6, 5, 48], [KEX + 8.4, 6.6, 11.2, KEX - 2, 5.6, 5, 46], L.k); sh(V(KEX, 0, 5), 20); }, [[.6, 'metal_creak', .4]]);
// 155 «Klick.» el candado se cierra en primer plano
shot(wt('Klick') - .02, 'C', 'punch', L => { kellerS(L, { bulb: 60 }); KE.hatch.updateMatrixWorld(true); const p = KE.hatch.localToWorld(V(0, .4, 1.6)); show(SCHLOSS, p.x, p.y + .5, p.z, 0, 1.4); SCHLOSS.shackle.position.y = L.lt > .05 ? .2 : .38; TINT = 'rgba(10,10,30,.3)'; xl(2, p.clone().add(V(1, 3, 2)), 0xffd8a0, 20, 10);
  cam([p.x + 1.6, p.y + 1.6, p.z + 2.6], [p.x, p.y + .5, p.z], 36); sh(V(KEX + 9, 0, -6), 10); }, [[.03, 'cerrojo', 1]]);
// 156 «Papa stand auf.» Papa se levanta de la silla de golpe
shot(wt('Papa', 1, 189.7) - .02, 'S', null, L => { kellerS(L, { bulb: 110 }); seated(L, { skip: papa, up: false }); const p = wpos(KE.CH[0]); const k = easeOut(clamp(L.lt / .4)); put(papa, p.x, lerp(sitY(papa, 2.5), 0, k), p.z + .2, 0); actuar(papa, 0, [[0, k < 1 ? sitPose({ lLx: 1.5 * (1 - k), rLx: 1.5 * (1 - k), lLk: 1.5 * (1 - k), lRk: 1.5 * (1 - k) }) : { headX: -.4, aLz: .1 }]], { T: L.T }); cara(papa, L.T, { expr: 'fear', mouth: 'o' });
  cm([KEX - 2, 5.6, 12, KEX - 5, 5.4, 5, 48], [KEX - 2.4, 5.6, 11.5, KEX - 5, 5.4, 5, 48], L.k); sh(V(KEX, 0, 5), 20); }, [[.05, 'chair_roll', .5]]);
// 157 «Keiner sagte ein Wort.» los cuatro inmóviles, solo el vaho y el zumbido de la bombilla
shot(wt('Keiner', 1, 190.5) - .02, 'B', null, L => { kellerS(L, { bulb: 110 }); seated(L, { expr: 'fear', shiver: .8 }); cm([KEX + 9, 6.6, 11.6, KEX - 2, 5.6, 5, 48], [KEX + 8.4, 6.6, 11.2, KEX - 2, 5.6, 5, 46], L.k); sh(V(KEX, 0, 5), 20); }, [[0, 'hum_low', .5]]);
// 158 «Durch die Dielen hörten wir Rudi hin und her laufen.» la luz entra por las rendijas del techo; una sombra pasa de un lado a otro
shot(wt('Durch', 1, 191.7) - .02, 'W', null, L => { kellerS(L, { bulb: 60 }); steps(L, KEX + Math.sin(L.T * 1.8) * 9); DARK = .1; cm([KEX, 4, 10, KEX, 13, 0, 56], [KEX + 1, 4, 10, KEX + 1, 13, 0, 56], L.k); sh(V(KEX, 0, 0), 20); }, [[0, 'pasos_madera', .7], [.6, 'pasos_madera', .6], [1.2, 'wood_creak', .5]]);
// 159 «Dann blieb er genau über unseren Köpfen stehen,» la sombra se para justo encima; caen motas de polvo
shot(wt('Dann', 1, 194.1) - .02, 'Z', 'slow', L => { kellerS(L, { bulb: 60 }); steps(L, KEX + lerp(6, 0, easeOut(clamp(L.lt / .6)))); seated(L, { up: true, shiver: 1 }); cm([KEX, 3.4, 11.8, KEX, 7, 3, 54], [KEX, 3.6, 11.2, KEX, 7.4, 3, 50], L.k); sh(V(KEX, 0, 5), 20); }, [[0, 'pasos_madera', .6], [.6, 'wood_creak', .6]]);
// 160 «und wir hörten es.» primer plano de Tim mirando al techo
shot(wt('und', 1, 196) - .02, 'C', null, L => { kellerS(L, { bulb: 90 }); seated(L, { up: true }); POST.push(() => onFace(tim, 4.2, -1.2, .4, 40, L.k, 3.8)); sh(V(KEX, 0, 5), 15); }, [[0, 'heartbeat', .7]]);
// 161 «Das Piepen einer Telefonnummer.» arriba, en la cocina a oscuras: el pulgar de Rudi marca en el móvil
shot(wt('Das', 1, 196.7) - .02, 'S', null, L => { stubeS(L, { h: .12, fill: 4 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 1.5, aRz: -.3, aRe: 1.4, headX: .35 }, 'neutral'); inHand(HANDY, rudi, 'R', [0, -1.15, .4], [-.6, 0, 0], 1.1);
  POST.push(() => { const p = wpos(HANDY); xl(2, p.clone().add(V(0, 1, -1)), 0xa8c8ff, 20, 10); cam([p.x + 1.6, p.y + 3.4, p.z + 3.2], [p.x, p.y + .2, p.z], 40); }); sh(V(STX, 0, 2), 15); }, [[.05, 'dial', .8], [.4, 'dial', .7], [.7, 'dial', .7]]);
// 162 «Dann seine Stimme, ganz leise:» la cara de Rudi iluminada desde abajo por la pantalla, el móvil en la oreja
shot(wt('Dann', 1, 198) - .02, 'Z', 'slow', L => { stubeS(L, { h: .1, fill: 3 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 2.35, aRz: -.6, aRe: 2.55, headZ: .14 }, 'sus', { mouth: 'flat' }); inHand(HANDY, rudi, 'R', [0, -1.15, .3], [0, PI / 2, 0], 1.1);
  POST.push(() => xl(2, wpos(HANDY).add(V(0, -.6, -1)), 0xa8c8ff, 18, 10)); onFace(rudi, 5, -1.4, .3, 40, L.k, 4.2); sh(V(STX, 0, 2), 15); }, [[.1, 'whisper', .4]]);
// 163 «„Ich hab sie.» Rudi sonríe, ojos entornados
shot(wt('Ich', 1, 199.4) - .02, 'C', null, L => { stubeS(L, { h: .1, fill: 3 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 2.35, aRz: -.6, aRe: 2.55, headZ: .14 }, 'smug'); talk(rudi, L.T, L.t0, L.t1, 'smug'); inHand(HANDY, rudi, 'R', [0, -1.15, .3], [0, PI / 2, 0], 1.1);
  POST.push(() => xl(2, wpos(HANDY).add(V(0, -.6, -1)), 0xa8c8ff, 18, 10)); onFace(rudi, 3.9, -.8, .1, 38, L.k, 3.6); sh(V(STX, 0, 2), 15); }, [[0, 'braam_short', .5]]);
// 164 «Im Keller.» abajo: Emma abraza a Tim; los cuatro miran hacia arriba
shot(wt('Im', 1, 200) - .02, 'S', null, L => { kellerS(L, { bulb: 90 }); seated(L, { up: true, shiver: 1.2 }); cm([KEX + 10, 6, 11.4, KEX + 2, 5.8, 5, 40], [KEX + 9.6, 6, 11, KEX + 2, 5.8, 5, 38], L.k); sh(V(KEX, 0, 5), 15); }, [[0, 'gasp', .6]]);
// 165 «Bringt die Hunde.“» fuera: perros y cazadores corren en la nieve bajo los focos hacia la casa de Rudi; zoom lento y negro
shot(wt('Bringt') - .02, 'B', 'slow', L => { gasse(L, { fog: .011 }); HUNDE.forEach((h, i) => { show(h, 22 - L.lt * 8 + Math.sin(i) * 2, 0, -2 + i * 2.6, -PI / 2); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 16 + j * 1.6 + i) * .7); h.headG.rotation.x = .1; });
  hunters(L, 32, 0, 10, 171, { ry: -PI / 2, r0: 2, r1: 8, face: PT(-60, 0, 0), beams: 6, gap: 0 }); show(RG2, 46, 0, 3.4, -PI / 2); RG2.spots.forEach(s => s.material.emissiveIntensity = 3.4); POST.push(() => RG2.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .35, .9); }));
  DARK = clamp((L.lt - 1.2) / .6) * .9; cm([-8, 3, 4, 20, 4, 0, 52], [-6, 3, 3.6, 20, 4, 0, 48], L.k); sh(V(16, 0, 0), 35); }, [[0, 'bark', .9], [.3, 'growl', .7], [.5, 'crowd_run', .5], [.8, 'bark', .7]]);
// ---------- portadas (fuera del vídeo; 1080×1920; lo importante entre y = 250 y 1480, 60 px libres a la derecha) ----------
// Tipografía de este vídeo: Rammetto One (título, con relieve y degradado) + Carter One (etiqueta).
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .86) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 26; c.shadowOffsetY = 12;
  for (let d = 9; d > 0; d -= 1.5) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, d); c.fillStyle = stroke; c.fillText(t, 0, d); } c.shadowColor = 'transparent';
  c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0);
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0);
  c.globalAlpha = .35; c.fillStyle = '#ffffff'; c.save(); c.beginPath(); c.rect(-tw, -size * .55, tw * 2, size * .32); c.clip(); c.fillText(t, 0, 0); c.restore(); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Carter`; const w = c.measureText(t).width + size * .9, h = size * 1.45; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#0a0a12'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); grade.uniforms.sharp.value = 1.3; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.35; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14); AIR.update(T, ctr, 'nieve', 1); FILL.position.copy(camera.position).add(V(0, 3, 0));
  for (const g of GLOWS) { const on = SETS.MG.visible && Math.abs(g.p.x) < 400; g.s.visible = g.cone.visible = g.pool.visible = on; } const near = GLOWS.filter(g => g.s.visible).map(g => [g.p.distanceTo(ctr), g]).sort((a, b) => a[0] - b[0]); LL.forEach((l, j) => { const n = near[j]; if (n) { l.position.copy(n[1].p).add(V(0, -1, 0)); l.intensity = 55 * LITK.k; } });
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = true; bokeh.uniforms.focus.value = camera.position.distanceTo(CAMT); bokeh.uniforms.aperture.value = .0011; bokeh.uniforms.maxblur.value = .008; composer.render(); ao.enabled = false; bokeh.uniforms.maxblur.value = .01;
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); } const g = octx.createLinearGradient(0, 0, 0, H * .26); g.addColorStop(0, 'rgba(0,0,8,.75)'); g.addColorStop(1, 'rgba(0,0,8,0)'); octx.fillStyle = g; octx.fillRect(0, 0, W, H * .26);
  const g2 = octx.createLinearGradient(0, H, 0, H * .74); g2.addColorStop(0, 'rgba(0,0,8,.8)'); g2.addColorStop(1, 'rgba(0,0,8,0)'); octx.fillStyle = g2; octx.fillRect(0, H * .74, W, H * .26); }
// 1: Tim en primer plano en la calle nevada, con el Glückstaler brillando en la mano y cara de miedo; detrás, desenfocados, cazadores con linternas, focos y perros
// 2: el alcalde Graf le pone el Taler a Papa en la mano, sonrisa de político; detrás la multitud con antorchas y el bombo
window.renderCover = async v => { for (const f of ['Rammetto', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 30.4, L = { T, lt: .5, k: .5, t0: 30, t1: 31, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); blink(T); DOF = 0;
  if (v === 0) { gasse(L, { fog: .011 }); put(tim, 0, 0, 8, .12); actuar(tim, 0, [[0, { aRx: 1.9, aRz: .2, aRe: .5, aLx: .9, aLz: -.2, aLe: 1.6, lean: -.08, headX: -.08, headY: -.1 }]], { T }); cara(tim, T, { expr: 'fear', eyes: 'terror', mouth: 'o', noBlink: 1 }); breath(tim, T);
    inHand(TALER, tim, 'R', [0, -1.25, .3], [.1, .5, 0], .8);
    hunters(L, -2, -14, 12, 5, { ry: 0, r0: 2, r1: 10, face: PT(0, 0, 40), beams: 6, gap: 0, mode: 'walk', speed: 0 }); HUNDE.forEach((h, i) => { show(h, -6 + i * 5, 0, -4 + (i % 2) * 2, 0); h.headG.rotation.x = -.1; });
    show(RG2, 8, 0, -22, -.3); RG2.spots.forEach(s => s.material.emissiveIntensity = 3.4); POST.push(() => { RG2.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-6 + j * 4, -6, 40)), .35, .9); }); const p = wpos(TALER); glowAt(p, 160, 0xffc040, 2); });
    cam([.6, 6.3, 17.2], [1.4, 5.0, 8], 46); sh(V(0, 0, 4), 40);
    finishCover(T); POST.length = 0; { const p = wpos(TALER); FX2D.length = 0; rays(p, T, .55); sparkle(p, T, 14, 150); FX2D.forEach(f => f(octx)); FX2D.length = 0; }
    strokeTxt('IN DIESER STADT', W / 2, 330, 62, 'Rammetto', ['#ffffff', '#cfe0ff'], '#050814', 16, -.02);
    strokeTxt('WIR HABEN', W / 2, 432, 104, 'Rammetto', ['#ffffff', '#e8eeff'], '#050814', 22, .01);
    strokeTxt('GEWONNEN', W / 2, 560, 132, 'Rammetto', ['#fff4b0', '#ffc81a', '#e07a10'], '#2a1000', 26, -.015);
    tagBox('…jetzt jagt uns die Stadt', W / 2, 1480, 52, '#d81a2a', '#ffffff', -.02);
  } else { gasse(L); const P0 = V(0, 0, -6);
    put(papa, -2.2, 0, -7, .35); put(graf, 2.4, 0, -6.6, -.45); actuar(papa, 0, [[0, { aRx: .95, aRz: -.25, aRe: .7, headX: .2 }]], { T }); actuar(graf, 0, [[0, { aRx: .95, aRz: -.25, aRe: .7, aLx: .5, aLz: .5, aLe: 1.2 }]], { T });
    cara(papa, T, { expr: 'fear', eyes: 'scared', mouth: 'grimace', noBlink: 1 }); cara(graf, T, { expr: 'smug', eyes: 'squint', mouth: 'grin', noBlink: 1 }); breath(papa, T); breath(graf, T);
    inHand(TALER, graf, 'R', [0, -1.25, .35], [PI / 2, 0, 0], .62);
    crowdAt(L, 0, -2, 14, 7, 15, 61, { mode: i => i % 3 ? 'torch' : 'stare', face: V(0, 4, -7), gap: 1.6 }); show(TROMMEL, -10, 0, -14, PI / 4, .85);
    POST.push(() => { const p = wpos(TALER); glowAt(p, 160, 0xffc040, 2); });
    cam([.2, 6.4, 8.5], [.1, 6.2, -6.8], 44); sh(V(0, 0, -6), 30);
    finishCover(T); POST.length = 0; { const p = wpos(TALER); FX2D.length = 0; rays(p, T, .5); sparkle(p, T, 12, 140); FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(p, 80); }
    strokeTxt('IN DIESER STADT', W / 2, 330, 62, 'Rammetto', ['#ffffff', '#cfe0ff'], '#050814', 16, -.02);
    strokeTxt('1 JAHR', W / 2, 438, 112, 'Rammetto', ['#ffffff', '#e8eeff'], '#050814', 22, .01);
    strokeTxt('GLÜCK', W / 2, 570, 140, 'Rammetto', ['#fff4b0', '#ffc81a', '#e07a10'], '#2a1000', 26, -.015);
    tagBox('…oder eine Nacht Jagd', W / 2, 1470, 54, '#ffc81a', '#1a1200', .02); } };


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
const _v = new THREE.Vector3();
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); blink(T); s.fn(L); while (POST.length) POST.shift()();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sat.value = +(QS.get('sat') ?? grade.uniforms.sat.value); grade.uniforms.sharp.value = .5; grade.uniforms.vig.value = Math.max(grade.uniforms.vig.value, .38); ao.enabled = QS.get('ao') !== '0'; }
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .85, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(.58, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.4; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.4; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = 0;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  // faroles: halos visibles solo en el escenario activo; las 5 luces reales en los más cercanos a lo que se ve
  const vis = GLOWS.filter(g => { let o = g.s; return true; }); const near = [];
  for (const g of GLOWS) { let on = false; for (const k in SETS) if (SETS[k].visible && Math.abs(g.p.x - SETS[k].position.x) < 400) on = true; on = on && MODE === 'night'; g.s.visible = g.cone.visible = g.pool.visible = on; if (on) near.push([g.p.distanceTo(ctr), g]); }
  near.sort((a, b) => a[0] - b[0]); LL.forEach((l, j) => { const n = near[j]; if (n && n[0] < 120) { l.position.copy(n[1].p).add(V(0, -1, 0)); l.intensity = 55 * LITK.k; } else l.intensity = 0; });
  AIR.update(T, ctr, 'nieve', SNOWK * (MODE === 'night' ? 1 : 0));
  if (BATS.update) BATS.update(T, camera.position.clone().addScaledVector(dir, 60).add(V(0, 25, 0)), 0);
  sun.castShadow = sun.intensity >= .4; sky.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0004 * clamp((26 - fd) / 14); bokeh.enabled = HQ && QS.get('dof') !== '0'; }
  composer.render();
}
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
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  // franjas de cine (letterbox suave) + grano fino: aspecto cinemático
  { const g = octx.createLinearGradient(0, 0, 0, H * .07); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); octx.fillStyle = g; octx.fillRect(0, 0, W, H * .07); const g2 = octx.createLinearGradient(0, H, 0, H * .93); g2.addColorStop(0, 'rgba(0,0,0,.55)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); octx.fillStyle = g2; octx.fillRect(0, H * .93, W, H * .07); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { tim, MG, MP, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
//@@COVER@@
