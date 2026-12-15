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
