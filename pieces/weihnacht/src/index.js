// SOMMER — «In dieser Stadt hören die Sommerferien erst auf, wenn jedes Kind bereit ist, wieder in die Schule zu gehen.»
// Sonnenfeld en un verano de cinco años: Schultor con los dos tarros, Freibad con el Sprungturm de 27 peldaños, lago con olas, cocina de padres cansados.
// Motor de BALLON/TALER (HDRI, nubes, PBR). Mundo en sowelt.js (+ xwelt.js), reparto en sovolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { marktplatz, omaKueche, zimmerX } from './xwelt.js';
import { UPD, LEAVES, schultor, freibad, see, klasse, flurS, kaltenbrunn, statue, stopBild, eiswagen, stein, buch, taschenlampe, tasse, wassereis, brotdose, stock, handtuch, koffer, wespe, sonnencreme, eisstiel } from './sowelt.js';
import { makeEmil, makeLeon, makeMama, makeFritzi, makeKuehne, makeBiblio, makeTante, makeKind, makeElter, crown, HAIR } from './sovolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 364.0, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
// sprites (rayos, brillos, halos) y calcomanías planas transparentes no entran en el AO: si no, salen negros
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
// supermuestreo (?ss=1 por defecto: esta máquina va lenta; SMAA activo, sin desenfoque de profundidad)
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 105, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const _ol = outline; 
const M2U = 3.95;
// nubes de verdad y luz de HDRI (verano: parque, plaza, lago al atardecer, noche, interiores)
const NUBEN = await cloudLayer({ n: 30, y: 230, r: 780, size: [150, 300], opacity: .85 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['dresden_square', 'eilenriede_park', 'qwantani_sunset_puresky', 'qwantani_night_puresky', 'school_hall', 'small_empty_house', 'snowy_park_01', 'indoor_pool']);
const ENVK = { day: ENV.dresden_square, park: ENV.eilenriede_park, dusk: ENV.qwantani_sunset_puresky, night: ENV.qwantani_night_puresky, school: ENV.school_hall, room: ENV.small_empty_house, snow: ENV.snowy_park_01 };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: await pbrMat('red_slate_roof_tiles_01', 4), roofCu: mat(0x5aa08a, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const STX = 0, SGX = 1000, FBX = 2000, SEX = 3000, KUX = 4000, KLX = 4500, FLX = 5000, ZIX = 5500, KBX = 6000;
const ST = await marktplatz(scene, STX, XM); ST.GL.visible = false; ST.BU.g.visible = false;
const STAT = statue(ST.g, 0, 0); const STOP = stopBild(ST.g, 22, 30, -.4); const STOP2 = stopBild(ST.g, -36, 14, .8);
const SG = schultor(scene, SGX, XM), FB = freibad(scene, FBX, XM), SE = see(scene, SEX, XM), KU = omaKueche(scene, KUX), KL = klasse(scene, KLX), FL = flurS(scene, FLX), ZI = zimmerX(scene, ZIX, '#d8e8f8', '#c8dcf0', { duvet: 0x2a8ad8 }), KB = kaltenbrunn(scene, KBX, XM);
// calendario de los padres en la cocina: en cada casilla «IMMER NOCH»
const KAL = textPlane(6, 5.2, 360, 312, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 52); txt(c, 'AUGUST', w / 2, 28, 34, '#ffffff'); c.strokeStyle = '#c8c8c8'; c.lineWidth = 2;
  for (let r = 0; r < 5; r++) for (let q = 0; q < 7; q++) { const x = 6 + q * 49.7, y = 58 + r * 50; c.strokeRect(x, y, 49.7, 50); c.font = '700 10px sans-serif'; c.textAlign = 'left'; c.fillStyle = '#8a8a8a'; c.fillText(String(r * 7 + q + 1), x + 3, y + 11); c.textAlign = 'center'; c.fillStyle = '#2a4a8a'; c.font = 'italic 700 12px sans-serif'; c.fillText('Immer', x + 25, y + 26); c.fillText('noch', x + 25, y + 40); } });
KAL.position.set(-16.75, 9.5, -3); KAL.rotation.y = PI / 2; KU.g.add(KAL);
const SETS = { ST: ST.g, SG: SG.g, FB: FB.g, SE: SE.g, KU: KU.g, KL: KL.g, FL: FL.g, ZI: ZI.g, KB: KB.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const emil = makeEmil(scene), leon = makeLeon(scene), mama = makeMama(scene), fritzi = makeFritzi(scene), kuehne = makeKuehne(scene), biblio = makeBiblio(scene), tante = makeTante(scene);
ponPelo(mama, ...HAIR.mama); ponPelo(tante, ...HAIR.tante);
kitFace(emil, 'hero'); kitFace(leon, 'kid'); kitFace(mama, 'girl'); kitFace(fritzi, 'kid'); kitFace(kuehne, 'mustache'); kitFace(biblio, 'girl'); kitFace(tante, 'girl');
const KIDS = Array.from({ length: 34 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
const CR = KIDS; const MAIN = [emil, leon, mama, fritzi, kuehne, biblio, tante]; const POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const STEINE = Array.from({ length: 6 }, () => P_(stein(scene))), BUCH = P_(buch(scene)), BUCH2 = P_(buch(scene, 'NOCH MEHR TIERE IM WINTER', '#c87a8a')), LAMPE = P_(taschenlampe(scene)), TASSE = P_(tasse(scene)), TASSE2 = P_(tasse(scene, 0x2a6ad8));
const EIS = Array.from({ length: 4 }, () => P_(wassereis(scene))), BROT = P_(brotdose(scene)), STOCK = P_(stock(scene)), TUCH = P_(handtuch(scene, '#d8202a', '#ffffff')), KOFFER = P_(koffer(scene)), WESPE = P_(wespe(scene)), CREME = P_(sonnencreme(scene));
const KRONE = P_(new THREE.Group()); crown(KRONE).position.set(0, 0, 0); const EISWAGEN = P_(eiswagen(scene));
const GELD = P_(new THREE.Group()); { const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'MAHNUNG', w / 2, 34, 30, '#d8202a'); txt(c, '187 €', w / 2, 84, 52, '#1a1a1a'); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); GELD.add(p); }
// confeti, polvo, gotas (salpicaduras), sudor, lágrimas, hojas que caen
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const DROPS = Array.from({ length: 60 }, () => P_(sphere(.22, new THREE.MeshPhysicalMaterial({ color: 0xd8f4ff, roughness: .02, transparent: true, opacity: .8, clearcoat: 1 }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const LEAFM = [0x4a9634, 0x6aa840, 0xc8a030, 0xd87a2a].map(c => new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .8 }));
const LEAFG = new THREE.PlaneGeometry(.7, .45); const FALL = Array.from({ length: 160 }, (_, i) => P_(new THREE.Mesh(LEAFG, LEAFM[i % 4])));
const SNOWF = aire(scene, 900);
// linterna de Leon (luz puntual) y texto escrito en la arena mojada
const TL = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); scene.add(TL);
const SANDT = (() => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 3), new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: .9 })); m.rotation.x = -Math.PI / 2; m.userData.noAO = true; m.renderOrder = 2; let last = '';
  m.write = (t, size = 180) => { const key = t + size; if (key === last) return; last = key; const c = cv.getContext('2d'); c.clearRect(0, 0, 1024, 256); c.font = `700 ${size}px Cap, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.lineWidth = 16; c.strokeStyle = 'rgba(40,26,12,.55)'; c.strokeText(t, 512, 136); c.fillStyle = 'rgba(70,48,26,.8)'; c.fillText(t, 512, 128); c.fillStyle = 'rgba(255,240,210,.25)'; c.fillText(t, 506, 122); tx.needsUpdate = true; }; return P_(m); })();
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 1, SNOWK = 0;
// verano: cielo azul intenso con calima clara cerca del horizonte, sol fuerte y cálido, sombras marcadas
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .98; setSky([.1, .36, .9], [.38, .66, .98], [.92, .9, .84]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? .8; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .95; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.62, .56, .4); sun.intensity = 3.3; sun.color.setRGB(1, .9, .72); rim.intensity = 1.9; rim.color.setRGB(1, .92, .78);
  scene.fog.color.setRGB(.9, .9, .86); scene.fog.density = .00075; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv(o.env ?? 'day', .45); }
function dusk() { day({ env: 'dusk' }); sun.color.setRGB(1, .62, .36); sun.intensity = 2.5; setSky([.16, .2, .52], [.8, .46, .5], [1, .64, .34]); hemi.color.setRGB(.9, .72, .72); hemi.intensity = .8; scene.fog.color.setRGB(.95, .66, .52); rim.color.setRGB(1, .56, .32); renderer.toneMappingExposure = .96; }
function night(fill = 40) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.05; setSky([.03, .05, .18], [.1, .12, .34], [.26, .22, .44]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 600, -1200); hemi.intensity = 1.0; hemi.color.setRGB(.66, .74, 1); hemi.groundColor.setRGB(.26, .26, .4); sun.intensity = 1.3; sun.color.setRGB(.74, .8, 1); rim.intensity = 1.8; rim.color.setRGB(.7, .8, 1);
  scene.fog.color.setRGB(.1, .12, .28); scene.fog.density = .0009; bloom.strength = .3; bloom.threshold = .82; FILL.intensity = fill; FILL.color.setRGB(.7, .78, 1); BIRDSON = 0; setEnv('night', .35); }
function inside(h = 1.0, fill = 50, env = 'room') { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .5); }
function winter() { day({ env: 'snow', cloud: 1 }); setSky([.5, .58, .72], [.72, .78, .86], [.9, .92, .95]); sun.intensity = 1.6; sun.color.setRGB(.92, .94, 1); hemi.intensity = 1.2; hemi.color.setRGB(.86, .9, 1); scene.fog.color.setRGB(.88, .9, .94); scene.fog.density = .0035; SNOWK = 1; BIRDSON = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  emil.props.hat.visible = true; leon.props.crown.visible = true; emil.props.floats.forEach(f => f.visible = true);
  SG.JL.set(0); SG.JR.set(0); SG.PZ.write('SOMMER', 'JAHR 5'); SG.SN.visible = false; SE.WV.visible = false; LEAVES.forEach(l => { l.visible = true; l.scale.setScalar(1); });
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0; TL.intensity = 0; SANDT.material.opacity = 1;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 1; SHAKE = 0; DOF = 1; day(); }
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
const KEY = /^(Stadt|Sommerferien|bereit|Kieselstein|Glas|Schultor|Bereit|Schule|fünf|Sommer|Eismann|drei|Boot|Danke|zwölf|lesen|Stoppschilder|Bilder|Bäume|müde|Kalender|Immer|noch|Statue|unbekannte|Gesicht|Leon|Kaiser|König|Dreifachsalto|Sprungturm|T-Shirt|Emil|zehn|Sonnenbrand|Wespen|Sand|Schwimmflügel|Stubenhocker|dreißig|Stühle|Namen|Pause|Pausenbrot|Erster|sechs|Verdächtigen|Stein|Krone|Gesetz|siebenundzwanzig|Siebenundzwanzig|Sprossen|Majestät|Becken|Korken|Sonnenhut|hundertachtzig|Dämmerung|Bademeisterstuhl|Taschenlampe|las|Buch|Tiere|Winter|dreihundert|Sonnencremeflaschen|Eiskarte|Wassereis|zweite|Rückgabeschlitz|See|Welle|Radiergummi|vier|Eis|BEREIT|Kühne|Söhne|Willkommen|Springen|verboten|Rettungsgerät|Mondlicht|Gläser|rechte|linke|Be|E|Er|I|Te|En|Ce|Ha|war|Küche|Mama|Kaffee|Kaltenbrunn|Februar|Handtuch|Tisch|Schnee|sprang|Platscher|Fritzi|Pullover|hundertsechsundneunzig|hundertsiebenundneunzig|keiner|Morgen|Wolke|Blätter|Bibliothekarin|hundertsiebenundachtzig|Stifte|Bild|Dezember|Winterferien|Nicht|zweimal)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ---------- ayudas de la pieza ----------
const PIs = PI;
const sgp = (x, y, z) => V(SGX + x, y, z), fbp = (x, y, z) => V(FBX + x, y, z), sep = (x, y, z) => V(SEX + x, y, z), stp = (x, y, z) => V(STX + x, y, z);
const JLP = () => sgp(-2.6, 2.65 + 2.9, -4), JRP = () => sgp(2.6, 2.65 + 2.9, -4);   // boca de los tarros
function sgSet(jl = .15, jr = .4, o = {}) { use('SG'); SG.tb.visible = true; SG.gate.visible = true; SG.gate.position.y = 0; SG.JL.set(jl); SG.JR.set(jr); if (o.night) night(); sh(V(SGX, 0, -2), o.sh ?? 34); }
function fbSet(o = {}) { use('FB'); if (o.dusk) dusk(); if (o.night) night(); sh(o.c ?? V(FBX, 0, 0), o.sh ?? 40); }
function stSet(o = {}) { use('ST'); if (o.night) night(); if (o.dusk) dusk(); sh(o.c ?? V(STX, 0, 0), o.sh ?? 40); }
function seSet(o = {}) { use('SE'); if (o.night ?? true) night(); sh(o.c ?? V(SEX, 0, 4), o.sh ?? 30); }
// niño genérico haciendo algo (modos de crowdGuy + propios)
function kid(c, x, z, L, i, mode = 'idle', o = {}) { crowdGuy(c, x, z, L, i, { mode, ...o }); return c; }
// cola de niños hacia +z desde la mesa (mirando a -z)
function queue(L, n, z0 = 1.2, from = 0, o = {}) { const out = []; for (let i = 0; i < n; i++) { const c = (o.list || KIDS)[(from + i) % (o.list || KIDS).length]; if (c.root.visible) continue; const x = SGX + (o.x ?? 0) + Math.sin(i * 1.7 + from) * .45, z = z0 + i * (o.gap ?? 2.6);
  crowdGuy(c, x, z, L, i + from, { mode: o.mode ?? 'idle', ry: PI + Math.sin(i * 2.1) * .18 + (o.turn ?? 0), expr: o.expr }); out.push(c); } return out; }
// piedra que cae de a → b entre t0 y t0+d (tiempo local), con un poco de arco; vuelve el progreso 0..1
function fallStone(k, a, b, L, t0, d = .45) { const s = STEINE[k]; const q = clamp((L.lt - t0) / d); if (L.lt < t0) { s.visible = true; s.position.copy(a); return 0; } s.visible = q < 1; const e = q * q; s.position.set(lerp(a.x, b.x, q), lerp(a.y, b.y, e) + Math.sin(q * PI) * .6, lerp(a.z, b.z, q)); s.rotation.set(L.T * 9, L.T * 7, 0); return q; }
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
// niño en la mesa echando su piedra: llega, levanta el brazo, suelta en t0
function voter(c, jar, L, i, t0 = .35, o = {}) { const jx = jar === 'L' ? -2.6 : 2.6; put(c, SGX + jx + (o.dx ?? .3), 0, -1.0, PI + (o.ry ?? 0)); const up = clamp((L.lt - t0 + .35) / .3);
  actuar(c, 0, [[0, { aRx: lerp(.3, 2.5, easeOut(up)), aRz: .15, aRe: lerp(.4, .2, up), aLx: .2, headX: -.25, lean: .05 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'happy', mouth: 'smile' });
  POST.push(() => { const h = handW(c); const q = fallStone(i % STEINE.length, h, (jar === 'L' ? JLP() : JRP()).add(V(0, -1.6, 0)), L, t0, .4); }); return c; }
// nadador: cabeza fuera del agua, brazos remando
function swimmer(c, x, z, L, i, o = {}) { const s = c.spec.scale || 1; put(c, x, -.45 - 3.15 * s + Math.sin(L.T * 3 + i) * .12, z, o.ry ?? (i * 1.3)); const p = Math.sin(L.T * 5 + i);
  actuar(c, 0, [[0, { aLx: 1.2 + p * .6, aRx: 1.2 - p * .6, aLz: .5, aRz: .5, aLe: .6, aRe: .6, headX: -.1 }]], { T: L.T }); c.blob.visible = false; o.face ? o.face(c) : (i % 3 ? laughF(c, L.T + i) : cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' })); return c; }
// gente en la piscina: n nadadores + niños en el borde
function poolLife(L, n = 10, from = 0, o = {}) { const r = RNG(from + 3); for (let i = 0; i < n; i++) { const c = KIDS[(from + i) % KIDS.length]; if (c.root.visible) continue; swimmer(c, FBX - 22 + r() * 44, -11 + r() * 22, L, i + from); } 
  const m = o.edge ?? 6; for (let i = 0; i < m; i++) { const c = KIDS[(from + n + i) % KIDS.length]; if (c.root.visible) continue; const x = FBX - 24 + i * 9 + r() * 3, z = 15.5 + r() * 2; kid(c, x, z, L, i, ['cheer', 'talk', 'wave', 'clap', 'laugh', 'point'][i % 6], { ry: PI + (r() - .5) * .8 }); } }
// salpicadura (gotas con gravedad) en p, desde t0, n gotas, tamaño s
function splash(p, L, t0, n = 40, s = 1) { const t = L.lt - t0; if (t < 0) return; DROPS.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 7 + 2); const a = r() * 6.283, v = (2 + r() * 5) * s, up = (6 + r() * 8) * s; const y = p.y + up * t - 14 * t * t; if (y < p.y - .5) return; d.visible = true; d.position.set(p.x + Math.cos(a) * v * t, y, p.z + Math.sin(a) * v * t); d.scale.setScalar(s * (.6 + r() * .8)); }); }
// hojas cayendo alrededor de c (lluvia de hojas al final)
function leafFall(c, L, t0 = 0, n = 160, r0 = 30) { const t = L.lt - t0; if (t < 0) return; FALL.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); const tt = t + r() * 1.5; f.visible = true; f.position.set(c.x + (r() - .5) * r0 * 2 + Math.sin(tt * 2 + i) * 1.5, c.y + 26 - ((tt * 5 + r() * 26) % 30), c.z + (r() - .5) * r0); f.rotation.set(tt * 3 + i, tt * 2 + i, tt); }); }
const lbl = (text, k, kind = 'big', y = .2, x = .5, sc = 1) => badge(kind, text, W * x, H * y, k, 1, sc);
// Emil: cara según emoción con la boca que habla en sus frases (es el narrador: casi siempre callado; talk en diálogos)
const emo = (c, L, expr = 'neutral', mouth) => cara(c, L.T, { expr, mouth });
const pose = (c, L, p) => actuar(c, 0, [[0, p]], { T: L.T });
// colocar la cámara delante de c a cierta distancia (plano medio), mirando su pecho/cara
const front = (c, d, L, o = {}) => onBody(c, d, o.yaw ?? 0, o.pitch ?? .1, o.fov ?? 40, L.k, o.d2 ?? d * .86, o.yaw2 ?? null, o.dy ?? 3.3);
const face = (c, d, L, o = {}) => onFace(c, d, o.dy ?? 0, o.side ?? 0, o.fov ?? 38, L.k, o.d2 ?? d * .82);
const smug = (ch, T, ex = {}) => cara(ch, T, { expr: 'smug', mouth: 'smile', ...ex });
const fear = (ch, T, ex = {}) => cara(ch, T, { expr: 'fear', mouth: 'grimace', ...ex });
const inHand = (obj, c, side = 'R', p = [0, -.95, .35], r = [0, 0, 0], s = 1) => attach(obj, (side === 'L' ? c.aL : c.aR).hand, p, r, s);
// cartel «el sospechoso» en la cocina: dibujo infantil de una corona + KAISER
const POSTER = P_(textPlane(3.6, 4.6, 240, 306, (c, w, h) => { c.fillStyle = '#f8f2e0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); txt(c, 'VERDÄCHTIG', w / 2, 34, 30, '#d8202a');
  c.fillStyle = '#c8875a'; c.fillRect(70, 120, 100, 100); c.fillStyle = '#f2c030'; c.beginPath(); c.moveTo(62, 120); c.lineTo(62, 80); c.lineTo(90, 104); c.lineTo(120, 70); c.lineTo(150, 104); c.lineTo(178, 80); c.lineTo(178, 120); c.fill();
  c.fillStyle = '#1a1a1a'; c.fillRect(96, 158, 10, 10); c.fillRect(134, 158, 10, 10); c.fillRect(104, 190, 32, 6); txt(c, 'KAISER', w / 2, 262, 40, '#1a1a1a'); }));
// jersey de lana (Fritzi no sabe qué es), lápices, bufandas
const PULLI = P_(new THREE.Group()); { const k = mat(0xd8282a, { roughness: 1 }); box(2.2, 2.2, .5, k, .2, PULLI, 0, 0, 0); for (const s of [-1, 1]) { const a = box(.7, 2, .5, k, .2, PULLI, s * 1.4, -.1, 0); a.rotation.z = s * .4; } for (let i = 0; i < 4; i++) box(2.24, .12, .52, mat(0xffffff), .02, PULLI, 0, -.7 + i * .45, 0); }
const STIFTE = [0xd8202a, 0x2a6ad8, 0xffd23f, 0x2ab86a].map(c => { const g = P_(new THREE.Group()); cyl(.08, .08, 1.4, mat(c, { roughness: .5 }), 6, g, 0, .7, 0); const t = new THREE.Mesh(new THREE.ConeGeometry(.08, .25, 6), mat(0xe8c890)); t.position.y = 1.5; g.add(t); return g; });
const mkSchal = col => { const g = P_(new THREE.Group()); const m = mat(col, { roughness: 1 }); const r = new THREE.Mesh(new THREE.TorusGeometry(.72, .26, 10, 20), m); r.rotation.x = PI / 2; g.add(r); box(.5, 1.4, .2, m, .1, g, .4, -.7, .62); for (let i = 0; i < 3; i++) box(.52, .1, .22, mat(0xffffff), .02, g, .4, -.3 - i * .4, .62); return g; };
const SCHAL = mkSchal(0x2a6ad8), SCHAL2 = mkSchal(0xd8202a);
// ===== A: gancho y mundo (0 – 59,4 s) =====
// 1 «In dieser Stadt hören die Sommerferien…»: cola de niños ante el Schultor, una niña echa su piedra; la pizarra dice SOMMER · JAHR 5. Golpe de zoom.
shot(0, 'C', null, L => { sgSet(.18, .55); queue(L, 9, 2.6, 2, { x: -3.2, mode: i => ['talk', 'idle', 'wave', 'idle'][i % 4] });
  voter(KIDS[0], 'R', L, 0, .55, { expr: 'happy' }); kid(KIDS[1], SGX + 8, 1, L, 1, 'point', { ry: -1.2 });
  orb(L.k, sgp(1.4, 4.4, -3), sgp(1.6, 4.6, -3.4), [26, .05, .2, 46], [18, .02, .16, 44]); }, [[.55, 'pebble_drop', 1], [.1, 'kids_chatter', .6]]);
// 2 «…erst auf, wenn jedes Kind bereit ist,» piscina llena, Leon salta en bomba
shot(1.24, 'Z', null, L => { fbSet(); poolLife(L, 12, 4, { edge: 6 }); const k = clamp(L.lt / .9); put(leon, FBX + 0, lerp(16.1, -1.5, k * k), lerp(-9.5, -7, k), 0); pose(leon, L, { aLx: 2.2, aRx: 2.2, lLx: 1.4, lRx: 1.4, lLk: 1.6, lRk: 1.6, crouch: .3 }); laughF(leon, L.T);
  splash(fbp(0, -.4, -7), L, .85, 50, 1.2); orb(L.k, fbp(0, 5, -4), null, [34, .55, .14, 50], [30, .5, .1, 48]); }, [[.85, 'splash', 1], [.2, 'kids_laugh', .7]]);
// 3 «wieder in die Schule» la verja cerrada con cadena, dos niños con la cara pegada a los barrotes
shot(2.45, 'W', null, L => { sgSet(.18, .55); for (const [c, x, i] of [[KIDS[6], -2.6, 0], [KIDS[7], 2.6, 1]]) { put(c, SGX + x, 0, -6.6, PI); pose(c, L, { aLx: 2.0, aRx: 2.0, aLz: .3, aRz: -.3, aLe: .8, aRe: .8, headX: -.1 }); cara(c, L.T + i, { expr: 'sad', mouth: 'flat' }); }
  cam([SGX + lerp(.8, .2, L.k), 3.4, lerp(-17, -15.6, L.k)], [SGX, 3.0, -6.6], 44); }, [[.1, 'chain_rattle', 1]]);
// 4 «zu gehen.» niños sentados en el bordillo frente al colegio, aburridos (calor)
shot(3.42, 'S', null, L => { sgSet(.18, .55); for (let i = 0; i < 3; i++) { const c = KIDS[8 + i]; sit(c, SGX + 11.6 + i * 1.4, 1.4, 6.2, 0, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: .25 }); cara(c, L.T + i, { expr: 'tired', mouth: 'flat' }); sweat(KIDS[9], L.T, 2); }
  orb(L.k, sgp(13, 2.6, 6.2), null, [13, -.1, .08, 42], [11.5, .05, .06, 40]); }, [[.1, 'sigh_kid', .8]]);
// 5 «Am ersten September wirft» mano con la piedra sobre los tarros, cartel 1. SEPTEMBER
shot(4.41, 'F', null, L => { sgSet(.2, .6); const c = voter(KIDS[12], 'R', L, 1, .9, { expr: 'happy' }); lbl('1. SEPTEMBER', clamp(L.lt / .3), 'gold', .2);
  orb(L.k, sgp(1.6, 4.8, -3), null, [10, -.35, .2, 42], [8.6, -.25, .18, 40]); }, [[.9, 'pebble_drop', 1]]);
// 6 «jedes Kind einen Kieselstein» primer plano: la piedra cae dentro del tarro BEREIT (cámara lenta)
shot(5.62, 'C', null, L => { sgSet(.2, .62); const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 4.2, -4), L, .2, .8);
  cam([SGX + 2.6 + lerp(.6, .2, L.k), 5.3, 2.4], [SGX + 2.6, 4.6, -4], 34); lbl('KIESELSTEIN', clamp((L.lt - .1) / .3), 'tag', .17); }, [[.95, 'glass_rattle', .9]]);
// 7 «in ein Glas am Schultor.» la mesa con los dos tarros ante el portón
shot(6.9, 'R', null, L => { sgSet(.2, .62); queue(L, 6, 6, 13, { x: -4 }); orb(L.k, sgp(0, 4.2, -5), null, [20, .05, .26, 46], [16, -.05, .2, 44]); }, [[.2, 'birds', .5]]);
// 8 «Bereit oder nicht bereit?» barrido de un tarro al otro: NICHT BEREIT (izq) → BEREIT (der)
shot(8.07, 'Z', null, L => { sgSet(.2, .62); const x = L.k < .45 ? -2.6 : L.k < .55 ? lerp(-2.6, 2.6, (L.k - .45) / .1) : 2.6; cam([SGX + x, 4.4, 3.2 - L.k * .8], [SGX + x, 4.1, -4], 36); grade.uniforms.blurAmt.value = 0;
  lbl('?', clamp((L.lt - .2) / .3), 'q', .2); }, [[.2, 'click_set', .7]]);
// 9 «Liegt jeder Stein im Bereit-Glas,» el tarro BEREIT se llena hasta arriba
shot(9.22, 'C', null, L => { sgSet(0, lerp(.5, 1, easeInOut(L.k))); orb(L.k, sgp(2.6, 4.3, -4), null, [9, -.2, .12, 38], [7.6, -.12, .1, 38]); for (let k = 0; k < 4; k++) fallStone(k, sgp(2.6 + (k - 1.5) * .4, 8 + k, -4), sgp(2.6, 4.4, -4), L, .1 + k * .22, .4); }, [[.2, 'pebble_drop', .8], [.5, 'pebble_drop', .7], [.8, 'glass_rattle', .7]]);
// 10 «fängt die Schule an.» la verja se abre de golpe y los niños entran corriendo; confeti
shot(10.5, 'F', 'punch', L => { sgSet(0, 1); SG.gate.position.y = -20; SG.tb.visible = false; for (let i = 0; i < 8; i++) { const c = KIDS[(i * 3) % 34]; kid(c, SGX + (i % 4 - 1.5) * 2.4, -9 - (i >> 2) * 3 - L.lt * 6, L, i, 'run', { ry: PI, dir: 0, speed: 0 }); c.root.position.z -= L.lt * 7; }
  confetti(sgp(0, 6, -12), L.t0 + .1, L.T, 70); orb(L.k, sgp(0, 5, -12), null, [22, .1, .12, 48], [18, .15, .1, 46]); SG.gate.position.y = 0; SG.gate.visible = false; }, [[.05, 'cheer', 1], [.1, 'bell_big', .8]]);
// 11 «Aber jedes Jahr ist einer nicht bereit.» zoom lento al tarro NICHT BEREIT con UNA sola piedra
shot(11.81, 'B', 'slow', L => { sgSet(0, 1); SG.JL.set(1 / 120); cam([SGX - 2.6 + .2, lerp(4.8, 4.2, L.k), lerp(5.4, 2.6, easeIn(L.k))], [SGX - 2.6, 3.4, -4], 34); DOF = 0; });
// 12 «Deshalb ist hier seit fünf Jahren Sommer.» la pizarra: SOMMER JAHR 5; el sol aprieta; niños con helado
shot(13.54, 'I', null, L => { sgSet(.2, .9); SG.PZ.write('SOMMER', 'JAHR ' + (L.lt < .5 ? 4 : 5)); for (let i = 0; i < 3; i++) { const c = KIDS[20 + i]; kid(c, SGX - 12 + i * 2.6, -2 + i, L, i, 'idle', { ry: .4, expr: 'tired' }); inHandE(c, i); }
  orb(L.k, sgp(-9.5, 5.2, -6), null, [13, -.45, .08, 42], [11, -.38, .06, 40]); lbl('5 JAHRE', clamp((L.lt - .5) / .3), 'gold', .17); }, [[.5, 'chalk', 1], [.1, 'cricket', .4]]);
function inHandE(c, i) { const e = EIS[i % EIS.length]; attach(e, c.aR.hand, [0, -.6, .4], [0, 0, 0], .8); pose(c, { T: 0 }, {}); actuar(c, 0, [[0, { aRx: 1.3, aRe: 1.4, aLx: .1, headX: .1 }]], { T: 0 }); }
// 13 «Der Eismann hat inzwischen drei Häuser» Herr Kühne en su camión vende a una cola enorme; monedas
shot(15.37, 'W', null, L => { stSet({ c: stp(-20, 0, 26) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(kuehne, STX - 20.6, 2.2, 24.6, PI / 2 + 1.2); pose(kuehne, L, { aRx: 1.6 + Math.sin(L.T * 6) * .3, aRe: .4, aLx: .3 }); grin(kuehne, L.T);
  for (let i = 0; i < 7; i++) kid(KIDS[i + 2], STX - 16 + i * 1.2, 27 + i * 2.2, L, i, i % 2 ? 'talk' : 'idle', { ry: -PI / 2 - .9 });
  orb(L.k, stp(-21, 5.6, 24.4), null, [25, 1.15, .06, 46], [22, 1.05, .05, 44]); lbl('3 HÄUSER', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'cash_reg', 1], [.6, 'coins', .7]]);
// 14 «und ein Boot.» las tres villas del heladero junto al lago
shot(16.4, 'Z', null, L => { seSet({ night: false, c: sep(0, 0, -160) }); orb(L.k, sep(0, 10, -150), null, [90, .0, .05, 40], [78, .1, .05, 38]); BIRDSON = 1; }, [[.2, 'wind_trees', .6]]);
// 15 «Das Boot heißt „Danke“.» el barco DANKE con Kühne saludando en cubierta
shot(17.5, 'S', null, L => { seSet({ night: false, c: sep(44, 0, -14) }); put(kuehne, SEX + 43, 2.6, -14, PI / 2); actuar(kuehne, L.lt, [[0, 'wave']], { T: L.T }); grin(kuehne, L.T);
  orb(L.k, sep(46, 3.4, -14), null, [22, 1.45, .06, 42], [19, 1.3, .06, 40]); }, [[.1, 'water_slosh', .8], [.3, 'horn', .5]]);
// 16 «Keiner unter zwölf kann lesen,» niño con el libro del revés en un banco de la plaza
shot(18.57, 'C', null, L => { stSet({ c: stp(-20, 0, 8) }); const c = KIDS[14]; sit(c, STX - 20, 1.4, 8, PI / 2, L, { aLx: 1.2, aRx: 1.2, aLz: -.2, aRz: -.2, aLe: 1.2, aRe: 1.2, headX: .3, headZ: Math.sin(L.T * 2) * .15 }); cara(c, L.T, { expr: 'confused', mouth: 'flat' });
  POST.push(() => { const h = handW(c, 'R').lerp(handW(c, 'L'), .5); show(BUCH, h.x + .2, h.y + .8, h.z, PI / 2, .8); BUCH.rotation.z = PI; });
  lbl('?', clamp((L.lt - .3) / .3), 'q', .2, .62); orb(L.k, stp(-20, 2.6, 8), null, [10, PI / 2 + .2, .1, 42], [8.6, PI / 2 + .3, .08, 40]); }, [[.2, 'pages', .7]]);
// 17 «deshalb sind die Stoppschilder jetzt Bilder.» STOP con dibujo de mano; un niño en patinete frena
shot(19.9, 'R', null, L => { stSet({ c: stp(22, 0, 30) }); const c = KIDS[16]; const v = Math.max(0, 1 - L.lt / .9); put(c, STX + 18 - (1 - v * v) * 0 + L.lt * 3 * v, 0, 34, PI / 2); c.root.position.x = STX + 13 + 5 * easeOut(clamp(L.lt / .9)); pose(c, L, { aLx: 1.2, aRx: 1.2, lean: -.1 + .2 * v });
  cara(c, L.T, { expr: v < .1 ? 'happy' : 'shock', mouth: 'o' }); orb(L.k, stp(19, 5.4, 32), null, [18, -.05, .05, 46], [15.5, .05, .05, 44]); }, [[.6, 'brake', 1]]);
// 18 «Die Kleinen werfen ihren Stein» una niña pequeña ante los tarros, mirando cuál tiene más piedras
shot(21.54, 'I', null, L => { sgSet(.1, .7); const c = KIDS[28]; put(c, SGX + .2, 0, -.9, PI); pose(c, L, { headY: Math.sin(L.T * 2.5) * .6, aRx: .6, aRe: 1.2, headX: -.25 }); cara(c, L.T, { expr: 'confused', mouth: 'o' });
  cam([SGX + .6, 4.8, lerp(-7.4, -7.2, L.k)], [SGX + .2, 3.4, -.9], 42); }, [[.2, 'hmm', .6]]);
// 19 «einfach dahin, wo schon die anderen liegen.» la echa en el tarro más lleno (copia)
shot(22.8, 'C', null, L => { sgSet(.1, .7); voter(KIDS[28], 'R', L, 2, .55, { expr: 'happy', dx: -.6 }); queue(L, 4, 2.6, 29, { mode: 'idle' });
  cam([SGX + 9, 4.6, lerp(-1.4, -1.0, L.k)], [SGX + 2.2, 3.6, -2.2], 40); lbl('NACHMACHEN', clamp((L.lt - .6) / .3), 'tag', .17); }, [[.55, 'pebble_drop', 1]]);
// 20 «Die Bäume halten seit fünf Jahren» un árbol enorme y cargado en la plaza, cámara sube por el tronco
shot(24.14, 'W', null, L => { stSet({ c: stp(-50, 0, 0) }); cam([STX - 50 + 7, lerp(3, 9, easeInOut(L.k)), 14], [STX - 50, lerp(6, 10, L.k), 0], 50); }, [[.1, 'leaves', .9]]);
// 21 «ihre Blätter fest.» primer plano de la copa: las hojas tiemblan pero no caen
shot(25.2, 'Z', null, L => { stSet({ c: stp(-50, 0, 0) }); cam([STX - 40, lerp(9, 10.5, L.k), 10], [STX - 50, 9.6, 0], 40); for (const l of LEAVES) l.rotation.z = Math.sin(L.T * 14) * .015; }, [[.1, 'wind_trees', .8]]);
// 22 «Sie sehen müde aus.» contrapicado del árbol, la copa se hunde despacio (cansada)
shot(26.36, 'S', null, L => { stSet({ c: stp(-50, 0, 0) }); for (const l of LEAVES) { l.scale.y = lerp(1, .9, L.k); l.position.y = lerp(9, 8.2, L.k); } cam([STX - 44, 1.5, 10], [STX - 50, 9.5, 0], 46); }, [[.2, 'yawn_low', .8]]);
// 23 «Im Kalender der Eltern» la cocina: un padre tacha el día en el calendario
shot(27.32, 'R', null, L => { use('KU'); inside(1, 45); const c = ELT[2]; put(c, KUX - 14.6, 0, -1.2, -PI / 2 - .3); pose(c, L, { aRx: 2.3, aRz: .2, aRe: .5, headX: -.15 }); cara(c, L.T, { expr: 'tired', mouth: 'flat' });
  orb(L.k, V(KUX - 15.5, 8, -2.4), null, [13, PI / 2 - .45, .05, 44], [11, PI / 2 - .35, .05, 42]); }, [[.3, 'pencil', .8]]);
// 24 «steht in jedem Kästchen dasselbe Wort: „Immer noch.“» el calendario: en cada casilla «Immer noch»
shot(28.6, 'C', null, L => { use('KU'); inside(1, 45); const z = -3 + lerp(-1.3, 1.3, L.k); cam([KUX - 10.6, 9.4, z], [KUX - 16.8, 9.4, z * .9 - .3], 36);
  lbl('IMMER NOCH', clamp((L.lt - 1.2) / .25), 'red', .2); }, [[1.25, 'stamp', 1]]);
// 25 «Die Kinder haben sogar eine Statue» niños alrededor de la estatua dejando palitos de helado
shot(30.36, 'F', null, L => { stSet(); for (let i = 0; i < 6; i++) { const a = -1.1 + i * .44, c = KIDS[3 + i]; kid(c, STX + Math.sin(a) * 6.4, Math.cos(a) * 6.4, L, i, i % 2 ? 'idle' : 'point', { ry: a + PI, expr: 'sad' }); }
  orb(L.k, stp(0, 5, 0), null, [24, .1, .12, 46], [21, .0, .1, 44]); }, [[.2, 'kids_chatter', .5]]);
// 26 «gebaut:» grúa por la estatua de piedra
shot(31.3, 'W', null, L => { stSet(); cam([STX + 3, lerp(2, 9, easeInOut(L.k)), 11], [STX, lerp(4, 7.5, L.k), 0], 42); }, [[.1, 'stone_scrape', .7]]);
// 27 «das unbekannte Kind.» zoom lento a la cabeza lisa sin cara
shot(32.3, 'Z', 'slow', L => { stSet(); cam([STX + .3, 8.6, lerp(9, 4.4, easeIn(L.k))], [STX, 7.8, 0], 36); DOF = 0; });
// 28 «Keiner weiß, wer es ist.» niños encogiéndose de hombros ante la estatua
shot(33.42, 'C', null, L => { stSet(); for (let i = 0; i < 3; i++) { const c = KIDS[10 + i]; put(c, STX - 3 + i * 3, 0, 6 + Math.abs(i - 1), (i - 1) * .2); actuar(c, 0, [[0, GEST.shrug ?? 'shrug']], { T: L.T }); cara(c, L.T + i, { expr: 'confused', mouth: 'flat' }); }
  orb(L.k, stp(0, 4.6, 5), null, [17, .0, .12, 44], [15, .1, .1, 42]); }, [[.2, 'hmm', .7]]);
// 29 «Deshalb hat sie kein Gesicht.» primer plano de la cara vacía con «?»
shot(34.46, 'I', null, L => { stSet(); cam([STX + .4, 7.9, lerp(4.4, 3.8, L.k)], [STX, 7.8, 0], 34); lbl('?', clamp((L.lt - .3) / .3), 'q', .2); DOF = 0; }, [[.3, 'ding_soft', .7]]);
// 30 «Und dann ist da Leon Kaiser.» Leon en el borde de la piscina, brazos en jarras, rodeado de niños
shot(35.55, 'F', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { aLz: .3, aRz: .3, aLe: 1.9, aRe: 1.9, aLx: -.1, aRx: -.1, headX: -.1 }); grin(leon, L.T);
  for (let i = 0; i < 5; i++) kid(KIDS[i + 15], FBX - 8 + i * 4, 19 + Math.abs(i - 2) * 1.5, L, i, ['clap', 'cheer', 'point', 'clap', 'wave'][i], { ry: faceToXZ(FBX - 8 + i * 4, 19, FBX, 15.6) });
  orb(L.k, fbp(0, 3.4, 15.6), null, [16, -.1, .08, 44], [13, 0, .06, 42]); lbl('LEON KAISER', clamp((L.lt - .2) / .3), 'gold', .2); }, [[.2, 'cheer', .7]]);
function faceToXZ(x, z, tx, tz) { return Math.atan2(tx - x, tz - z); }
// 31 «Er ist zwölf» primer plano de Leon, guiño, 12
shot(36.81, 'C', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { aRx: 1.2, aRe: 1.4, aRz: -.2, headZ: .1 }); cara(leon, L.T, { expr: 'smug', eyes: L.lt > .4 && L.lt < .7 ? 'wink' : undefined, mouth: 'smile' });
  face(leon, 7, L); lbl('12', clamp((L.lt - .2) / .3), 'num', .2, .68); }, [[.4, 'pop', .6]]);
// 32 «und steht seit fünf Jahren kurz vor der zweiten Klasse.» Leon con mochila ante la verja cerrada; cartel 2. KLASSE
shot(38.0, 'S', null, L => { sgSet(.2, .6); SG.tb.visible = false; put(leon, SGX + 1.5, 0, -6.4, PI); pose(leon, L, { aLx: .4, aRx: 2.0, aRe: .8, headX: -.2 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' });
  orb(L.k, sgp(1.5, 4.5, -7), null, [14, .5, .12, 44], [12, .4, .1, 42]); lbl('2. KLASSE', clamp((L.lt - .2) / .3), 'tag', .17); lbl('5 JAHRE', clamp((L.lt - .7) / .3), 'gold', .26); }, [[.3, 'chain_rattle', .7]]);
// 33 «Er ist der König des Sommers.» Leon sentado en la silla del socorrista como un trono, niños abanicándole
shot(39.73, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5, aLx: .2, aRx: .2, aLe: .4, aRe: .4 }); grin(leon, L.T);
  for (let i = 0; i < 4; i++) kid(KIDS[i + 21], FBX + 28 - (i % 2) * 2.4, 2 + i * 2.6, L, i, i % 2 ? 'wave' : 'cheer', { ry: PI / 2 });
  orb(L.k, fbp(34, 8, 6), null, [24, -PI / 2 - .25, -.02, 46], [21, -PI / 2 - .1, .0, 44]); lbl('KÖNIG', clamp((L.lt - .3) / .3), 'gold', .16); }, [[.2, 'fanfare', .6]]);
// 34 «Er schafft einen Dreifachsalto vom Sprungturm,» Leon da tres vueltas en el aire
shot(40.85, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const k = clamp(L.lt / 1.35); put(leon, FBX, 16.3 + Math.sin(k * PI) * 3 - k * k * 14, -9 + k * 3, 0); leon.root.rotation.x = -k * PI * 6; pose(leon, L, { aLx: 2.4, aRx: 2.4, lLx: 2, rLx: 2, lLk: 2, lRk: 2, lRx: 2, crouch: .3 }); laughF(leon, L.T);
  cam([FBX + 18, 11, 8], [FBX, lerp(16, 9, L.k), -8], 44); lbl('3×', clamp((L.lt - .3) / .3), 'num', .2, .7); }, [[.05, 'whoosh_up', .5], [.4, 'whirl', .5]]);
// 35 «und niemand hat ihn je» el chapuzón y los niños aplauden
shot(42.2, 'F', 'punch', L => { fbSet(); poolLife(L, 6, 9, { edge: 7 }); splash(fbp(0, -.4, -6), L, 0, 60, 1.4); swimmer(leon, FBX, -6, L, 0, { ry: 0, face: c => laughF(c, L.T) });
  orb(L.k, fbp(0, 3, -4), null, [26, .15, .1, 46], [22, .1, .08, 44]); }, [[0, 'splash', 1], [.2, 'cheer', .9]]);
// 36 «mit T-Shirt gesehen.» un niño le ofrece una camiseta; Leon dice que no con el dedo
shot(43.4, 'C', null, L => { fbSet({ c: fbp(-8, 0, 16) }); put(leon, FBX - 8, 0, 16, .6); pose(leon, L, { aRx: 1.7, aRe: .2, aRz: -.1, headY: Math.sin(L.T * 9) * .25 }); smug(leon, L.T);
  const c = KIDS[24]; put(c, FBX - 4.6, 0, 18, -2.2); pose(c, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); POST.push(() => { show(TUCH, ...handW(c).toArray(), 0, .5); TUCH.rotation.x = PI / 2; });
  orb(L.k, fbp(-6.4, 3.2, 17), null, [14, -.4, .06, 44], [12, -.3, .06, 42]); lbl('T-SHIRT? NEIN!', clamp((L.lt - .3) / .3), 'red', .17); }, [[.4, 'cloth', .7]]);
// 37 «Und dann bin da ich.» Emil entra en cuadro bajo su sombrero, con los manguitos, entre toallas
shot(44.76, 'W', null, L => { fbSet({ c: fbp(-12, 0, 24) }); walk(emil, L, FBX - 14, 22, .5, 2.2, 0, 'neutral'); emo(emil, L, 'happy', 'smile'); poolLife(L, 5, 25, { edge: 0 });
  orb(L.k, fbp(-13, 2.8, 23), null, [12, .2, .05, 44], [10, .3, .05, 42]); }, [[.1, 'steps', .6]]);
// 38 «Ich bin schlecht im Sommer.» Emil sudando bajo el sol, casi se derrite
shot(45.73, 'C', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); pose(emil, L, { aLx: .3, aRx: 1.9, aRe: 1.5, headX: .2, lean: .06 }); emo(emil, L, 'tired', 'grimace'); sweat(emil, L.T, 3);
  face(emil, 7.4, L); }, [[.2, 'sigh_kid', .8]]);
// 39 «Ich bin Emil, zehn Jahre alt.» Emil saluda a cámara: EMIL, 10
shot(46.71, 'F', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); actuar(emil, L.lt, [[0, 'wave']], { T: L.T }); emo(emil, L, 'happy', 'open_smile'); front(emil, 9, L);
  lbl('EMIL', clamp((L.lt - .15) / .3), 'gold', .17); lbl('10', clamp((L.lt - .7) / .3), 'num', .25); }, [[.2, 'pop', .6]]);
// 40 «Ich kriege Sonnenbrand im Schatten.» Emil bajo la sombrilla… y se pone rojo igual
shot(48.22, 'S', null, L => { fbSet({ c: fbp(0, 0, 30) }); sit(emil, FBX + .6, 1.1, 30.4, PI, L, { aLx: .5, aRx: .5, aLe: 1.4, aRe: 1.4 }); cara(emil, L.T, { expr: 'worried', mouth: 'grimace', blush: lerp(1, 3.5, L.k) });
  TINT = null; orb(L.k, fbp(.6, 2.4, 30.4), null, [11, PI + .1, .15, 42], [9.6, PI, .12, 40]); lbl('SONNENBRAND', clamp((L.lt - .5) / .3), 'red', .17); }, [[.3, 'sizzle', .8]]);
// 41 «Ich habe Angst vor Wespen,» una avispa le zumba delante; Emil se cubre
shot(49.54, 'C', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); pose(emil, L, { aLx: 1.8, aRx: 1.8, aLz: -.4, aRz: -.4, aLe: 1.9, aRe: 1.9, crouch: .15, lean: -.15 }); fear(emil, L.T);
  POST.push(() => { const h = hp(emil); show(WESPE, h.x + Math.sin(L.T * 9) * 1.2, h.y + .6 + Math.sin(L.T * 13) * .4, h.z + 1.6, L.T * 3, 1.4); WESPE.wings.forEach((w, i) => w.rotation.x = Math.sin(L.T * 80 + i) * .8); }); face(emil, 7, L, { side: .6 }); }, [[0, 'buzz', 1]]);
// 42 «vor Sand» Emil pisa la arena caliente y salta
shot(50.4, 'I', null, L => { fbSet({ c: fbp(38, 0, 6) }); put(emil, FBX + 38, Math.abs(Math.sin(L.T * 10)) * .6, 9, -.3); pose(emil, L, { lLx: Math.max(0, Math.sin(L.T * 10)) * 1.4, lRx: Math.max(0, -Math.sin(L.T * 10)) * 1.4, lLk: 1, lRk: 1, aLz: .8, aRz: .8 }); fear(emil, L.T);
  dust(fbp(38, 0, 9), L.t0, L.T, 6, .5); orb(L.k, fbp(38, 2.6, 9), null, [10, -.1, .12, 42], [9, .05, .1, 40]); }, [[.1, 'sand_steps', .8], [.3, 'ow', .6]]);
// 43 «und vor dem Sprungturm.» contrapicado del trampolín gigante sobre el sombrero de Emil
shot(51.2, 'R', null, L => { fbSet({ c: fbp(0, 0, -18) }); put(emil, FBX + .4, 0, -14.6, PI); pose(emil, L, { headX: -.5 + Math.sin(L.T * 30) * .02 }); shiver(emil, L.T, 1);
  cam([FBX + lerp(1.5, .6, L.k), 1.6, -10.2], [FBX, 14, -20], 52); }, [[.1, 'tension_str', .7]]);
// 44 «Und ich trage meine Schwimmflügel auch an Land.» Emil cruza la plaza con los manguitos; la gente se gira
shot(52.08, 'W', null, L => { stSet({ c: stp(10, 0, 18) }); walk(emil, L, STX + 6, 16, .8, 2.4, 0, 'neutral'); emo(emil, L, 'happy', 'smile');
  for (let i = 0; i < 3; i++) { const c = ELT[i]; kid(c, STX + 1 + i * 4.5 - (i === 1 ? 6 : 0), 11 - i * 1.5, L, i, 'stare', { face: emil.root.position }); }
  orb(L.k, stp(8, 3, 17), null, [16, .7, .06, 46], [13, .6, .05, 44]); lbl('AN LAND', clamp((L.lt - .5) / .3), 'tag', .17); }, [[.1, 'steps', .7]]);
// 45 «Man weiß ja nie.» Emil se encoge de hombros a cámara
shot(53.85, 'C', null, L => { stSet({ c: stp(10, 0, 18) }); put(emil, STX + 9, 0, 18, .6); actuar(emil, 0, [[0, 'shrug']], { T: L.T }); emo(emil, L, 'smug', 'smile'); face(emil, 6.8, L); }, [[.2, 'boing', .5]]);
// 46 «Die Kinder nennen mich „Stubenhocker“.» niños señalándole y riendo; bocadillo STUBENHOCKER
shot(54.64, 'Z', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, PI * .9); pose(emil, L, { headX: .25, aLx: .2, aRx: .2 }); emo(emil, L, 'sad', 'flat');
  for (let i = 0; i < 4; i++) kid(KIDS[i + 26], FBX - 18 + i * 3.6, 29 + Math.abs(i - 1.5), L, i, i % 2 ? 'laugh' : 'point', { face: emil.root.position });
  orb(L.k, fbp(-13, 3, 21), null, [17, PI + .3, .1, 46], [15, PI + .2, .08, 44]); lbl('STUBENHOCKER!', clamp((L.lt - .4) / .3), 'red', .17); }, [[.2, 'kids_laugh', 1]]);
// 47 «Ich war fünf, als der Sommer anfing.» recuerdo (sepia): Emil pequeño, primero en la cola, con su manguito
shot(56.29, 'B', null, L => { sgSet(0, 0); emil.root.scale.setScalar(.6); put(emil, SGX - 1.6, 0, -.6, PI); emil.root.scale.setScalar(.6); pose(emil, L, { aLx: .3, aRx: .3 }); emo(emil, L, 'happy', 'smile'); queue(L, 4, 2.4, 5, { x: -1.6, mode: 'idle' });
  grade.uniforms.sepia.value = .6; orb(L.k, sgp(-1.4, 2.6, 1), null, [15, -1.25, .12, 42], [13, -1.15, .1, 40]); lbl('5', clamp((L.lt - .4) / .3), 'num', .2); }, [[.2, 'film_roll', .6]]);
// 48 «Deshalb war ich noch nie in einer Schule.» Emil mira el colegio a través de los barrotes
shot(57.84, 'C', null, L => { sgSet(.2, .6); SG.tb.visible = false; put(emil, SGX + 2.9, 0, -6.7, PI); pose(emil, L, { aLx: 2.0, aRx: 2.0, aLz: .25, aRz: -.25, aLe: .8, aRe: .8 }); emo(emil, L, 'sad', 'flat');
  cam([SGX + lerp(2.6, 3.0, L.k), 3.3, lerp(-12.5, -11.4, L.k)], [SGX + 2.9, 3.2, -6.7], 40); SG.tb.visible = true; }, [[.2, 'sad_tone', .6]]);
// ===== B: el sueño del colegio, el plan y el Sprungturm (59,4 – 122,5 s) =====
// sueño: tinte cálido suave y brillos
const dreamy = () => { grade.uniforms.lift.value = .04; grade.uniforms.sat.value = 1.1; TINT = 'rgba(255,240,200,.10)'; };
// 49 «Angeblich gibt es dort dreißig Stühle,» aula soñada, barrido sobre las sillas, 30
shot(59.41, 'I', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX + lerp(-14, 6, easeInOut(L.k)), 7.5, 12], [KLX + lerp(-10, 6, easeInOut(L.k)), 3, -6], 46); lbl('30', clamp((L.lt - .3) / .3), 'num', .2); }, [[.2, 'sparkle', .7]]);
// 50 «die alle in dieselbe Richtung schauen.» fila de sillas en perspectiva, todas hacia la pizarra
shot(60.8, 'W', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX - 21, 3.2, lerp(12, 8, L.k)], [KLX + 6, 2.6, -10], 44); }, [[.2, 'chair_roll', .6]]);
// 51 «Einen Tisch mit deinem eigenen Namen drauf.» tarjeta EMIL sobre la mesa
shot(62.33, 'Z', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX - 3, lerp(6.4, 5.6, L.k), -2.2 + lerp(4.4, 3.4, L.k)], [KLX - 3, 3.9, -2.2], 36); }, [[.3, 'ding_soft', .8]]);
// 52 «Und etwas, das „Pause“ heißt.» patio del colegio: niños jugando a la rayuela y al pilla-pilla; timbre
shot(64.2, 'F', null, L => { sgSet(0, 0); dreamy(); SG.gate.visible = false; SG.tb.visible = false; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + L.T * .6, c = KIDS[i * 4 % 34]; kid(c, SGX - 10 + Math.cos(a) * 6, -20 + Math.sin(a) * 4, L, i, i % 3 ? 'run' : 'cheer', { ry: a + PI / 2, speed: 0 }); }
  const h = KIDS[3]; put(h, SGX - 16, Math.abs(Math.sin(L.T * 8)) * .9, -22 + (L.lt * 3) % 8, 0); pose(h, L, { lLx: 1.4, lLk: 1.6, aLz: .6, aRz: .6 }); laughF(h, L.T);
  orb(L.k, sgp(-12, 3, -20), null, [13, .35, .3, 48], [11, .45, .26, 46]); lbl('PAUSE', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.05, 'bell_big', .8], [.3, 'kids_laugh', .8]]);
// 53 «Wie Sommer, nur kurz.» reloj del colegio dando la vuelta rápida
shot(65.83, 'R', null, L => { sgSet(0, 0); dreamy(); cam([SGX + .6, 18, -16], [SGX, 18, -28.7], 32); lbl('NUR KURZ', clamp((L.lt - .3) / .3), 'tag', .2); }, [[.1, 'clock_spin', .9]]);
// 54 «Deshalb will man sie sogar.» Emil soñando despierto, brillos alrededor
shot(67.22, 'C', null, L => { fbSet({ c: fbp(20, 0, 16) }); sit(emil, FBX + 20, 1.5, 16.4, PI, L, { aLx: 1.1, aRx: 1.1, aLe: 1.6, aRe: 1.6, headX: -.2 }); cara(emil, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); dreamy();
  face(emil, 6.6, L); confetti(hp(emil).add(V(0, -2, 0)), L.t0, L.T, 20, .3); }, [[.2, 'sparkle', .9]]);
// 55 «Jeden ersten September packe ich ein Pausenbrot ein» Emil en su cuarto metiendo el bocadillo en la fiambrera
shot(68.22, 'S', null, L => { use('ZI'); inside(1, 50); put(emil, ZIX + 8, 0, -6.2, PI); pose(emil, L, { aLx: 1.3, aRx: 1.3, aLe: .6, aRe: .6, headX: .35 }); emo(emil, L, 'happy', 'smile');
  show(BROT, ZIX + 8, 4.45, -8.6, 0, 1); cam([ZIX + 13.5, 6.6, -4.4], [ZIX + 8, 3.8, -7.6], 44); lbl('1. SEPTEMBER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.4, 'zip', .8]]);
// 56 «und stehe als Erster in der Schlange.» Emil el primero en la cola, sonriendo
shot(69.8, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI + .15); pose(emil, L, { aLx: .25, aRx: .25 }); emo(emil, L, 'happy', 'open_smile'); queue(L, 7, 2.4, 10, { x: -.6 });
  orb(L.k, sgp(-.6, 3.0, -.6), null, [9, -1.35, .1, 42], [8, -1.25, .08, 40]); lbl('ERSTER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'pop', .6]]);
// 57 plano general de la cola larguísima con Emil delante
shot(70.9, 'W', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI); pose(emil, L, {}); emo(emil, L, 'happy', 'smile'); queue(L, 16, 2.4, 0, { x: -.6, gap: 2.4 });
  orb(L.k, sgp(-.6, 3, 10), null, [30, -1.0, .32, 46], [28, -1.1, .28, 46]); }, [[.1, 'kids_chatter', .6]]);
// 58 «Ich stimme mit Bereit.» la mano de Emil suelta la piedra (no se ve la etiqueta)
shot(72.06, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - 2.3, 0, -1.0, PI); actuar(emil, 0, [[0, { aRx: 2.4, aRz: .1, aRe: .2, headX: -.3 }]], { T: L.T }); emo(emil, L, 'happy', 'smile');
  POST.push(() => fallStone(0, handW(emil), sgp(-2.6, 4.0, -4), L, .45, .4)); cam([SGX - 2.5, 8.8, -7.0], [SGX - 2.6, 4.4, -4.0], 40); lbl('BEREIT ✓', clamp((L.lt - .6) / .3), 'green', .2); }, [[.6, 'pebble_drop', 1]]);
// 59 «Und dann esse ich das Brot auf dem Heimweg.» Emil volviendo a casa, comiendo el bocadillo, cabizbajo
shot(73.38, 'S', null, L => { stSet({ c: stp(20, 0, 20) }); walk(emil, L, STX + 26, 22, -2.3, 1.6, 0, 'sad'); pose(emil, L, { ...walkP(L.T, 0), aRx: 1.9, aRe: 1.6, headX: .2 }); cara(emil, L.T, { expr: 'sad', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  POST.push(() => { const h = handW(emil); show(BROT, h.x, h.y + .3, h.z, 0, .45); }); orb(L.k, stp(24, 2.6, 21), null, [12, -2.1, .06, 42], [10.5, -1.9, .05, 40]); }, [[.2, 'chew', .9]]);
// 60 «Dieses Jahr war die Abstimmung in sechs Tagen.» pizarra: NOCH 6 TAGE
shot(74.99, 'I', null, L => { sgSet(.15, .5); SG.PZ.write('NOCH', '6 TAGE'); cam([SGX - 7.6, 5.6, lerp(1.2, 0, L.k)], [SGX - 9.4, 5.2, -6.2], 38); lbl('6 TAGE', clamp((L.lt - .3) / .3), 'red', .17); }, [[.2, 'chalk', 1]]);
// 61 «Wenn ich das eine Kind finde, das nicht bereit ist,» Emil, detective, mira a los niños de la piscina uno a uno
shot(76.84, 'C', null, L => { fbSet({ c: fbp(-10, 0, 20) }); put(emil, FBX - 10, 0, 22, PI + Math.sin(L.T * 2) * .5); pose(emil, L, { aRx: 1.5, aRe: 1.6, headY: Math.sin(L.T * 2) * .4, headX: .05 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' }); poolLife(L, 8, 3, { edge: 0 });
  orb(L.k, fbp(-10, 3.2, 22), null, [11, PI + .4, .1, 42], [9.6, PI + .3, .08, 40]); }, [[.2, 'hmm', .7]]);
// 62 «und es umstimme, fängt die Schule an.» lo imagina: tarro BEREIT lleno, puerta que se abre, confeti
shot(78.6, 'F', null, L => { sgSet(0, 1); dreamy(); SG.gate.visible = false; for (let i = 0; i < 6; i++) kid(KIDS[i + 6], SGX - 5 + i * 2, -10 - L.lt * 5 - (i % 2) * 2, L, i, 'run', { ry: PI, speed: 0 });
  confetti(sgp(0, 6, -10), L.t0, L.T, 60); orb(L.k, sgp(0, 4.6, -7), null, [18, .0, .14, 46], [15, .1, .12, 44]); }, [[.1, 'cheer', .8]]);
// 63 «Und es gab nur einen Verdächtigen.» zoom lento hacia Leon, de espaldas, con la corona brillando
shot(80.34, 'Z', 'slow', L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, .3); pose(leon, L, { aLz: .3, aRz: .3, aLe: 1.9, aRe: 1.9, headY: -.4 }); smug(leon, L.T); poolLife(L, 6, 12, { edge: 0 });
  orb(L.k, fbp(0, 4.2, 15.6), null, [20, .2, .08, 46], [9, .2, .04, 40], easeIn); DOF = 0; });
// 64 «Den, der am meisten zu verlieren hatte.» Leon en su trono: niños le traen helados y le abanican
shot(81.79, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .2, aRx: 1.3, aRe: 1.3, aLx: .2 }); grin(leon, L.T); POST.push(() => { const h = handW(leon); show(EIS[0], h.x, h.y + .6, h.z, 0, .8); });
  for (let i = 0; i < 4; i++) kid(KIDS[i + 21], FBX + 30 - (i % 2) * 2.4, 2 + i * 2.6, L, i, ['wave', 'clap', 'cheer', 'wave'][i], { ry: PI / 2 });
  orb(L.k, fbp(33, 7, 6), null, [22, -PI / 2 + .35, .05, 46], [20, -PI / 2 + .2, .04, 44]); }, [[.2, 'kids_chatter', .6]]);
// 65 «Der Eismann bekommt keinen Stein.» Kühne extiende la mano ante los tarros y un niño le dice que no
shot(83.4, 'C', null, L => { sgSet(.15, .5); put(kuehne, SGX - 3.4, 0, -.8, PI + .3); pose(kuehne, L, { aRx: 1.5, aRe: .3, aRz: -.1 }); cara(kuehne, L.T, { expr: 'sad', mouth: 'o' });
  const c = KIDS[18]; put(c, SGX + 2.2, 0, -.2, -.8); pose(c, L, { aRx: 1.6, aRe: .1, headY: Math.sin(L.T * 9) * .3 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  orb(L.k, sgp(-.8, 4.2, -.6), null, [15, -.55, .1, 44], [13, -.45, .08, 42]); lbl('KEIN STEIN', clamp((L.lt - .3) / .3), 'red', .17); }, [[.3, 'buzzer', .7]]);
// 66 «Ich habe gefragt.» Emil preguntando en la ventanilla del camión de helados
shot(84.71, 'S', null, L => { stSet({ c: stp(-20, 0, 26) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(kuehne, STX - 20.6, 2.2, 24.6, PI / 2 + 1.2); pose(kuehne, L, { aLx: .4, aRx: .4 }); cara(kuehne, L.T, { expr: 'happy', mouth: 'talk' });
  put(emil, STX - 17.4, 0, 27, -PI / 2 - .9); pose(emil, L, { aRx: 1.4, aRe: .6, headX: -.2 }); talk(emil, L.T, 84.7, 85.3, 'talk'); orb(L.k, stp(-19, 3.8, 25.8), null, [12, 2.7, .1, 42], [10.6, 2.6, .08, 40]); }, [[.1, 'shop_bell', .7]]);
// 67 «Also musste es das einzige Kind der Stadt» panorámica de niños en la plaza: ninguno lleva corona
shot(85.5, 'W', null, L => { stSet(); crowdAt(L, STX + 4, 14, 14, 3, 13, 5, { mode: i => ['walk', 'talk', 'idle', 'wave'][i % 4], speed: 1.2 }); orb(L.k, stp(4, 4, 14), null, [26, -.5, .22, 48], [26, .1, .2, 48]); }, [[.1, 'city_amb', .6]]);
// 68 «mit einer Krone sein.» primer plano de la corona de Leon con destello
shot(86.9, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { headX: -.1 }); smug(leon, L.T); face(leon, 4.4, L, { dy: 1.4 }); confetti(hp(leon).add(V(0, 1, 0)), L.t0, L.T, 14, .2); }, [[0, 'sparkle', 1]]);
// 69 «Aber unser Freibad hat ein Gesetz:» panorámica del Freibad con el Sprungturm; cartel GESETZ
shot(88.21, 'I', null, L => { fbSet(); poolLife(L, 10, 0, { edge: 5 }); orb(L.k, fbp(0, 8, -6), null, [52, .1, .16, 48], [46, .0, .14, 46]); lbl('GESETZ', clamp((L.lt - .4) / .3), 'red', .17); }, [[.2, 'gavel', .9]]);
// 70 «Nur wer vom Sprungturm gesprungen ist,» un niño salta desde arriba
shot(89.7, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const c = KIDS[11]; const k = clamp((L.lt - .2) / 1.0); put(c, FBX, 16.3 + Math.sin(k * PI) * 2 - k * k * 16, -9 + k * 2.5, 0); pose(c, L, { aLx: 2.8, aRx: 2.8, lLx: .3, lRx: .3 }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cam([FBX + 14, 6, 6], [FBX, lerp(15, 6, L.k), -8], 46); }, [[.25, 'whoosh_down', .5], [1.1, 'splash', .9]]);
// 71 «darf mit dem König sprechen.» el niño mojado habla con Leon, que escucha desde su trono
shot(91.0, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2 - .4, L, { aLz: .4, aRz: .4, headX: .25 }); cara(leon, L.T, { expr: 'smug', mouth: 'smile' });
  const c = KIDS[11]; put(c, FBX + 29.5, 0, 4, -PI / 2 + 1.4); pose(c, L, { aRx: 1.9, aRe: .4, aLx: .3, headX: -.35 }); cara(c, L.T, { expr: 'happy', mouth: Math.sin(L.T * 10) > 0 ? 'talk' : 'smile' }); splash(hp(c), L, -1.2, 6, .4);
  orb(L.k, fbp(32, 6.4, 5), null, [24, -.35, .05, 46], [21, -.25, .05, 44]); }, [[.2, 'drip', .6]]);
// 72 «Der Sprungturm hat siebenundzwanzig Sprossen.» la escalera desde abajo, la cámara sube peldaño a peldaño
shot(92.41, 'W', null, L => { fbSet({ c: fbp(0, 0, -20) }); const y = lerp(1, 12, easeInOut(L.k)); cam([FBX + 2.2, y, -27.2], [FBX, y + 2.2, -22.4], 46); lbl('27', clamp((L.lt - .3) / .3), 'num', .2, .5, 1.2); }, [[.2, 'metal_creak', .6]]);
// 73 «Ich schaffte eine.» el pie de Emil en el primer peldaño: 1
shot(94.3, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, .55, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, aLe: .3, aRe: .3, lLx: 1.1, lLk: 1.2, headX: -.3 }); fear(emil, L.T); shiver(emil, L.T, .6);
  cam([FBX + 3.6, 3.6, -30], [FBX, 3.4, -23], 44); lbl('1', clamp((L.lt - .2) / .3), 'num', .2); }, [[.15, 'metal_step', .9]]);
// 74 «Dann zwei.» segundo peldaño: 2
shot(95.19, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.11, -23.3, 0); pose(emil, L, { aLx: 2.7, aRx: 2.5, aLe: .3, aRe: .3, lRx: 1.1, lRk: 1.2, headX: .2 }); fear(emil, L.T); shiver(emil, L.T, 1);
  cam([FBX - 3.2, 4.2, -30], [FBX, 3.8, -23], 44); lbl('2', clamp((L.lt - .1) / .25), 'num', .2); }, [[.1, 'metal_step', .9]]);
// 75 «Dann kletterte ich wieder runter.» baja rapidísimo; niños en el borde se ríen
shot(95.84, 'S', null, L => { fbSet({ c: fbp(0, 0, -20) }); const k = easeOut(clamp(L.lt / .6)); put(emil, FBX + 1.4 * k, lerp(1.11, 0, k), lerp(-23.3, -24.8, k), lerp(0, PI, k)); pose(emil, L, { aLx: .3, aRx: .3 }); cara(emil, L.T, { expr: 'worried', mouth: 'grimace' });
  for (let i = 0; i < 3; i++) kid(KIDS[i + 26], FBX - 4 + i * 3.6, -30, L, i, 'laugh', { face: emil.root.position }); orb(L.k, fbp(.8, 3.0, -25), null, [14, PI + .3, .1, 44], [12, PI + .2, .08, 42]); }, [[.1, 'metal_step', .7], [.4, 'kids_laugh', .8]]);
// 76 «„Entschuldigung, Eure Majestät.“» Emil hace una reverencia ante el trono
shot(97.05, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5 }); cara(leon, L.T, { expr: 'smug', mouth: 'flat' });
  put(emil, FBX + 29.4, 0, 6.2, PI / 2); pose(emil, L, { lean: .55, aLx: .2, aRx: .2, headX: .3 }); talk(emil, L.T, 97.0, 98.2, 'happy');
  orb(L.k, fbp(32, 6.0, 6), null, [22, PI - .8, .04, 46], [20, PI - .7, .04, 44]); }, [[.1, 'cloth', .5]]);
// 77 «Leon schaute über meinen Sonnenhut hinweg.» desde detrás del sombrero de Emil: Leon mira por encima, al horizonte
shot(98.28, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5, headX: -.2, headY: .3 }); cara(leon, L.T, { expr: 'smug', eyes: 'side_l', mouth: 'flat' });
  put(emil, FBX + 30.4, 0, 6.2, PI / 2); pose(emil, L, { headX: -.4 }); cam([FBX + 26.6, 3.2, 6.6], [FBX + 34, 9.6, 6.2], 44); }, [[.2, 'whistle_inno', .5]]);
// 78 «„Könige diskutieren nicht.“» Leon dice que no con el dedo
shot(99.98, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aRx: 1.7, aRe: .2, aRz: Math.sin(L.T * 12) * .2, aLz: .5 }); talk(leon, L.T, 99.98, 101.2, 'smug'); face(leon, 5.6, L, { dy: -.4 }); }, [[.2, 'tsk', .6]]);
// 79 «Dann schubste mich jemand ins tiefe Becken.» un niño empuja a Emil que cae al agua
shot(101.36, 'W', null, L => { fbSet({ c: fbp(-10, 0, 13) }); const k = clamp((L.lt - .35) / .7); const c = KIDS[30]; put(c, FBX - 10, 0, 17.2, PI); pose(c, L, { aLx: lerp(.6, 1.7, clamp(L.lt / .35)), aRx: lerp(.6, 1.7, clamp(L.lt / .35)), lean: .2 }); laughF(c, L.T);
  put(emil, FBX - 10, k < .5 ? 0 + Math.sin(k * PI) * 1.5 : lerp(1.5, -3.8, (k - .5) * 2), lerp(15.4, 11.8, k), PI); emil.root.rotation.x = lerp(0, -.8, k); pose(emil, L, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6 }); fear(emil, L.T, { mouth: 'o' });
  splash(fbp(-10, -.4, 11.8), L, 1.05, 50, 1); orb(L.k, fbp(-10, 3, 14.5), null, [15, -.9, .12, 44], [14, -.8, .1, 44]); }, [[.3, 'push', .8], [1.05, 'splash', 1]]);
// 80 «Ich ging nicht unter.» Emil sale a flote de golpe, recto
shot(103.04, 'C', 'punch', L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.8 * s + Math.max(0, .5 - L.lt) * -2 + Math.sin(L.T * 4) * .15, 10, 0); pose(emil, L, { aLz: .5, aRz: .5 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'shock', mouth: 'o' });
  splash(fbp(-10, -.3, 10), L, 0, 20, .5); face(emil, 6, L, { dy: -.6 }); }, [[0, 'water_bloop', 1]]);
// 81 «Ich trieb einfach senkrecht im Wasser,» plano general: Emil flotando recto como un corcho
shot(103.93, 'S', null, L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3) * .25, 10, .2 + Math.sin(L.T) * .3); pose(emil, L, { aLz: .55, aRz: .55, aLx: .2, aRx: .2 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'worried', mouth: 'flat' });
  orb(L.k, fbp(-10, 1, 10), null, [15, .3, .2, 44], [13, .2, .16, 42]); }, [[.2, 'water_slosh', .7]]);
// 82 «wie ein Korken mit Sonnenhut,» primer plano: el sombrero y los manguitos subiendo y bajando
shot(105.6, 'C', null, L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3.4) * .35, 10, 0); pose(emil, L, { aLz: .55, aRz: .55 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'tired', mouth: 'flat' });
  cam([FBX - 9.4, 1.4, 15.6], [FBX - 10, 1.2, 10], 40); lbl('KORKEN', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'cork_pop', .9]]);
// 83 «während hundertachtzig Kinder riefen:» niños alrededor de la piscina señalando: 180
shot(106.8, 'Z', null, L => { fbSet(); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3) * .25, 10, 0); emil.blob.visible = false; cara(emil, L.T, { expr: 'sad', mouth: 'flat' });
  for (let i = 0; i < 24; i++) { const side = i % 3, x = side === 2 ? FBX - 30 - (i % 2) * 2.5 : FBX - 26 + (i >> 1) * 4.2, z = side === 2 ? -10 + (i >> 1) * 2 : (side ? 15.4 : -15.4) + (i % 2) * 2; kid(KIDS[i], x, z, L, i, i % 2 ? 'point' : 'laugh', { face: V(FBX - 10, 0, 10) }); } orb(L.k, fbp(-10, 2, 10), null, [40, .4, .5, 50], [36, .5, .45, 48]); lbl('180', clamp((L.lt - .3) / .3), 'num', .17); }, [[.2, 'kids_laugh', 1]]);
// 84 «„Stubenhocker! Stubenhocker!“» primeros planos de niños gritando; bocadillos
shot(108.26, 'C', null, L => { fbSet({ c: fbp(-10, 0, 17) }); for (let i = 0; i < 3; i++) { const c = KIDS[i + 3]; put(c, FBX - 12 + i * 2.4, 0, 17 + Math.abs(i - 1) * .8, PI); pose(c, L, { aRx: 1.6, aLx: 2.4, aLz: .3, lean: .1 }); cara(c, L.T + i, { expr: 'shout', mouth: 'laugh' }); }
  orb(L.k, fbp(-9.6, 3, 17), null, [9, PI, .08, 42], [8, PI + .1, .06, 40]); lbl('STUBENHOCKER!', clamp(L.lt / .2), 'red', .17); lbl('STUBENHOCKER!', clamp((L.lt - .4) / .2), 'red', .27, .5, .9); }, [[0, 'shout_crowd', 1]]);
// 85 «Also versuchte ich es anders.» Emil sale del agua por la escalerilla, decidido
shot(109.27, 'W', null, L => { fbSet({ c: fbp(-18, 0, 13) }); const k = clamp(L.lt / 1.2); put(emil, FBX - 18, lerp(-2.2, 0, k), lerp(12, 14.6, k), 0); pose(emil, L, { aLx: 2.2 - k, aRx: 2.2 - k, lLx: Math.sin(L.T * 8) * .6 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); splash(hp(emil), L, -1, 8, .3);
  orb(L.k, fbp(-18, 2.8, 14), null, [11, .2, .08, 42], [9.6, .3, .06, 40]); }, [[.2, 'drip', .8]]);
// 86 «Ich folgte ihm, um ihn zu erwischen.» Emil, escondido tras una sombrilla, espía a Leon
shot(110.69, 'S', null, L => { fbSet({ c: fbp(-10, 0, 28) }); put(emil, FBX - 10 + Math.sin(L.T * 2) * .3, 0, 31.5, -PI * .85); pose(emil, L, { crouch: .25, lean: .3, aLx: .7, aRx: .7, aLe: 1.4, aRe: 1.4 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  walk(leon, L, FBX - 2, 22, -1.6, 2.4, 0, 'happy'); orb(L.k, fbp(-8, 2.8, 28), null, [12, -.5, .1, 44], [10.5, -.4, .08, 42]); }, [[.2, 'sneak', .8]]);
// 87 «Den ganzen Tag war er der König.» desfile: Leon camina y los niños le siguen aplaudiendo
shot(112.33, 'W', null, L => { fbSet({ c: fbp(0, 0, 18) }); walk(leon, L, FBX - 10, 17, PI / 2, 2.2, 0, 'happy'); grin(leon, L.T); for (let i = 0; i < 6; i++) { const c = KIDS[i + 8]; walk(c, L, FBX - 13.5 - i * 2.2, 17 + (i % 2 ? 1.2 : -1.2), PI / 2, 2.2, i, 'happy'); pose(c, L, { ...walkP(L.T, i), aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3 }); }
  orb(L.k, fbp(-8, 3, 17), null, [20, .4, .1, 46], [18, .55, .08, 44]); lbl('KÖNIG', clamp((L.lt - .2) / .3), 'gold', .16); }, [[.1, 'cheer', .8]]);
// 88 «Saltos,» Leon en el aire con la corona puesta
shot(113.87, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const k = clamp(L.lt / .63); put(leon, FBX, 16.4 + Math.sin(k * PI) * 2.6, -8.6 + k * 2, 0); leon.root.rotation.x = -k * PI * 2; pose(leon, L, { aLx: 2.5, aRx: 2.5, lLx: 2, lRx: 2, lLk: 2, lRk: 2 }); laughF(leon, L.T);
  cam([FBX + 9, 19, 4], [FBX, 17.6, -8], 40); lbl('SALTO', clamp(L.lt / .2), 'tag', .17); }, [[0, 'whoosh_up', .5]]);
// 89 «Winken,» Leon saluda a la multitud desde el trampolín
shot(114.5, 'C', null, L => { fbSet({ c: fbp(0, 0, -10) }); put(leon, FBX, 16.1, -10, 0); actuar(leon, L.lt, [[0, 'wave']], { T: L.T }); grin(leon, L.T); cam([FBX + 1.6, 17.6, -2.8], [FBX, 18.6, -10], 40); }, [[0, 'cheer', .6]]);
// 90 «vier Wassereis.» Leon con cuatro polos de hielo: 4
shot(115.1, 'C', 'punch', L => { fbSet({ c: fbp(-36, 0, 20) }); put(leon, FBX - 32, 0, 24, -1.2); pose(leon, L, { aLx: 1.4, aRx: 1.4, aLe: 1.2, aRe: 1.2, aLz: -.2, aRz: -.2 }); grin(leon, L.T);
  POST.push(() => { const a = handW(leon, 'L'), b = handW(leon, 'R'); [[a, -.3], [a, .3], [b, -.3], [b, .3]].forEach(([h, d], i) => show(EIS[i], h.x + d * .6, h.y + .7, h.z, d, .75)); });
  face(leon, 5.6, L, { dy: -1.6 }); lbl('4', clamp(L.lt / .2), 'num', .2); }, [[0, 'pop', .7]]);
// 91 «Aber in der Dämmerung, als alle nach Hause gingen,» atardecer naranja, la piscina se vacía
shot(115.72, 'B', null, L => { fbSet({ dusk: true }); for (let i = 0; i < 8; i++) { const c = KIDS[i * 3 % 34]; walk(c, L, FBX - 20 + i * 5, 24 + (i % 3), PI + (i % 2 ? .2 : -.2), 1.8, i, 'tired'); }
  orb(L.k, fbp(0, 6, 4), null, [44, .2, .14, 48], [40, .1, .12, 46]); }, [[.2, 'crickets', .6], [.1, 'steps', .5]]);
// 92 «ging der König nicht.» Leon solo junto a la piscina vacía, contraluz naranja
shot(117.0, 'S', null, L => { fbSet({ dusk: true, c: fbp(20, 0, 14) }); put(leon, FBX + 22, 0, 15, -2.4); pose(leon, L, { headX: .1 }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); orb(L.k, fbp(22, 3.4, 15), null, [16, -2.0, .06, 44], [14, -1.9, .05, 42]); }, [[.2, 'water_slosh', .4]]);
// 93 «Er schaute nach links und nach rechts.» Leon gira la cabeza a un lado y a otro
shot(118.41, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); pose(leon, L, { headY: L.lt < .7 ? .8 : -.8, crouch: .1 }); cara(leon, L.T, { expr: 'sus', eyes: L.lt < .7 ? 'side_r' : 'side_l', mouth: 'flat' }); face(leon, 6.2, L); }, [[.1, 'swipe', .4], [.7, 'swipe', .4]]);
// 94 «Er nahm seine Krone ab.» las manos levantan la corona
shot(119.93, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); leon.props.crown.visible = false; const k = clamp(L.lt / .6); pose(leon, L, { aLx: 2.6, aRx: 2.6, aLz: -.2, aRz: -.2, aLe: .7, aRe: .7 });
  POST.push(() => { const h = hp(leon); show(KRONE, h.x, h.y + 1.4 + k * 1.2, h.z, -.6, 1); }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); face(leon, 5.4, L, { dy: .6 }); }, [[.1, 'metal_hit', .4]]);
// 95 «Und er kroch unter den Bademeisterstuhl.» Leon a gatas se mete bajo la silla del socorrista
shot(120.83, 'W', null, L => { fbSet({ dusk: true, c: fbp(34, 0, 6) }); const k = clamp(L.lt / 1.4); put(leon, FBX + 34 - 6 + k * 5.5, .9, 6, PI / 2); leon.props.crown.visible = false; pose(leon, L, { lean: 1.3, aLx: 1.6 + Math.sin(L.T * 8) * .4, aRx: 1.6 - Math.sin(L.T * 8) * .4, lLx: -1.1, lRx: -1.1, lLk: 1.6, lRk: 1.6, headX: -.9 }); leon.blob.visible = false;
  show(KRONE, FBX + 35.8, .32, 8.4, .4, 1); orb(L.k, fbp(32, 2.2, 6), null, [14, -.8, .06, 44], [12, -.7, .05, 42]); }, [[.1, 'crawl', .9]]);
// ===== C: el secreto del rey, las lecciones en la arena y leer la ciudad (122,5 – 189,3 s) =====
// bajo la silla del socorrista (atardecer→anochecer): Leon sentado en la arena con el libro y la linterna; Emil a gatas delante
const LGX = FBX + 34, LGZ = 6;
// Leon sentado bajo la silla, en (LGX+.4, LGZ-.6) mirando a -x/+z; Emil a gatas/sentado en (LGX-2, LGZ+1.6) mirándole
const LRY = -.3, ERY = .35;
function underChair(L, o = {}) { fbSet({ dusk: true, c: V(LGX, 0, LGZ), sh: 20 }); renderer.toneMappingExposure *= .8; sun.intensity = 1.2;
  sit(leon, LGX + 1.2, .9, LGZ - .8, LRY, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3, aLz: -.25, aRz: -.25, headX: .3, lLx: 1.5, lRx: 1.5, lLk: 1.9, lRk: 1.9, ...(o.leonPose || {}) }); leon.props.crown.visible = false;
  if (o.book !== false) POST.push(() => { const a = handW(leon, 'L'), b = handW(leon, 'R'); const h = a.lerp(b, .5); show(BUCH, h.x, h.y + (o.bookUp ? .5 : -.1), h.z, LRY, .45); BUCH.rotation.x = -.7; });
  if (o.lamp !== false) POST.push(() => { const h = handW(leon, 'R'); show(LAMPE, h.x, h.y + .3, h.z, LRY, .7); TL.position.copy(h).add(V(0, 1.4, 0)); TL.intensity = 26; });
  if (o.emil !== false) { sit(emil, LGX - 1.4, .9, LGZ - .4, ERY, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .1, ...(o.emilPose || {}) }); cara(emil, L.T, { expr: 'neutral', mouth: 'flat' }); }
  show(KRONE, LGX + 1.8, .32, LGZ + 2.4, .4, 1); }
// cámara frontal a la cara de c (fuera de la silla), a distancia d
const faceIn = (c, d, L, o = {}) => POST.push(() => { const h = hp(c), a = c.root.rotation.y + (o.yaw ?? 0); const dd = lerp(d, d * .9, L.k) * 1.35; cam([h.x + Math.sin(a) * dd, h.y + (o.dy ?? .4), h.z + Math.cos(a) * dd], [h.x, h.y - .1 + (o.ty ?? 0) * .3, h.z], o.fov ?? 40); });
const two = L => cam([LGX + lerp(-.6, .2, L.k), 3.0, LGZ + lerp(12.5, 11.5, L.k)], [LGX, 2.0, LGZ - .6], 44);
// 96 «Ich kroch hinterher.» Emil se mete a gatas detrás de él
shot(122.51, 'S', null, L => { fbSet({ dusk: true, c: V(LGX, 0, LGZ) }); const k = clamp(L.lt / .8); put(emil, LGX - 7 + k * 4, .9, LGZ + 1.5, PI / 2); pose(emil, L, { lean: 1.3, aLx: 1.6 + Math.sin(L.T * 8) * .4, aRx: 1.6 - Math.sin(L.T * 8) * .4, lLx: -1.1, lRx: -1.1, lLk: 1.6, lRk: 1.6, headX: -.9 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  show(KRONE, LGX + 1.8, .32, LGZ + 2.4, .4, 1); orb(L.k, V(LGX - 4, 1.8, LGZ + 1.5), null, [11, .3, .08, 42], [9.6, .4, .06, 40]); }, [[.1, 'crawl', .9]]);
// 97 «Und was ich da sah, hatte noch nie jemand gesehen.» zoom lento al hueco oscuro bajo la silla, un brillo dentro
shot(123.33, 'Z', 'slow', L => { underChair(L, { emil: false }); TL.intensity = 8 + L.k * 14; cam([LGX + .4, 2.2, LGZ + lerp(16, 6, easeIn(L.k))], [LGX + .6, 1.8, LGZ - .8], 40); DOF = 0; });
// 98 «Er hatte eine Taschenlampe.» clic: se enciende la linterna
shot(125.17, 'F', null, L => { underChair(L, { emil: false, book: false }); TL.intensity = L.lt < .3 ? 0 : 30; pose(leon, L, { aRx: 1.6, aRe: 1.0, aLx: .6, aLe: 1.4, headX: .1 });
  faceIn(leon, 4.2, L, { yaw: .3, ty: -1 }); }, [[.3, 'switch', 1]]);
// 99 «Und er las.» Leon leyendo con la linterna, concentrado
shot(126.49, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'neutral', eyes: 'down', mouth: 'flat' }); faceIn(leon, 4.6, L, { yaw: -.2, ty: -.6 }); }, [[.1, 'pages', .9]]);
// 100 «Ein echtes Buch, dick wie ein Sandwich,» el libro gordo en sus manos
shot(127.23, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 3.6 + .4, p.y + .9, p.z + Math.cos(a) * 3.6], [p.x, p.y, p.z], 38); }); lbl('SANDWICH-DICK', clamp((L.lt - .7) / .3), 'tag', .17); }, [[.2, 'book_thud', .7]]);
// 101 «der Umschlag von der Sonne ausgebleicht.» primer plano de la portada descolorida
shot(128.9, 'W', null, L => { underChair(L, { bookUp: true, emil: false }); POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 2.8 + lerp(-.3, .3, L.k), p.y + .6, p.z + Math.cos(a) * 2.8], [p.x, p.y + .05, p.z], 34); }); }, [[.2, 'paper', .6]]);
// 102 «„Du darfst nicht mit mir reden.“» Leon levanta la vista, molesto
shot(130.98, 'C', null, L => { underChair(L, {}); talk(leon, L.T, 130.98, 133, 'angry'); faceIn(leon, 4.8, L, { yaw: .5 }); }, [[.1, 'hmm', .5]]);
// 103 «Du bist nicht gesprungen.» señala a Emil
shot(132.04, 'C', null, L => { underChair(L, { book: false, leonPose: { aRx: 1.5, aRe: .1, aRz: .1 } }); talk(leon, L.T, 132.04, 133, 'angry'); two(L); }, [[.1, 'whoosh_soft', .3]]);
// 104 «Ich zeigte in den Sand.» Emil señala al suelo
shot(133.06, 'S', null, L => { underChair(L, { emilPose: { aRx: .9, aRe: .1, aRz: -.6, headX: .4 } }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); faceIn(emil, 4.8, L, { yaw: -.4, ty: -.4 }); }, [[.2, 'sand_steps', .5]]);
// 105 «„Deine Krone liegt da unten.“» la corona tirada en la arena
shot(134.17, 'Z', 'punch', L => { underChair(L, {}); cam([LGX + 1.8 - 1.6, 1.8, LGZ + 2.4 + 2.4], [LGX + 1.8, .45, LGZ + 2.4], 36); talk(emil, L.T, 134.17, 135.2, 'smug'); }, [[0, 'sparkle', .8]]);
// 106 «Das Buch hieß „Tiere im Winter“.» la portada: TIERE IM WINTER
shot(135.48, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 2.6, p.y + .5, p.z + Math.cos(a) * 2.6], [p.x, p.y + .05, p.z], 34); }); lbl('TIERE IM WINTER', clamp((L.lt - .3) / .3), 'cyan', .17); }, [[.3, 'ding_soft', .8]]);
// 107 «Vor fünf Jahren hätte er es zurückgeben müssen.» ficha de préstamo: RÜCKGABE 1. SEPTEMBER (hace 5 años)
shot(136.94, 'I', null, L => { underChair(L, { emil: false }); faceIn(leon, 5, L, { yaw: .9, ty: -.8 }); lbl('RÜCKGABE: VOR 5 JAHREN', clamp((L.lt - .2) / .3), 'red', .17, .5, .8); }, [[.2, 'stamp', .9]]);
// 108 «Er hatte es dreihundert Mal gelesen.» Leon hojea el libro gastadísimo: 300×
shot(138.65, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' }); faceIn(leon, 5, L, { yaw: -.5, ty: -.5 }); lbl('300×', clamp((L.lt - .3) / .3), 'num', .17); }, [[.1, 'pages', 1]]);
// 109 «Die anderen Wörter hatte er sich selbst beigebracht, von Sonnencremeflaschen» de día: Leon lee un bote de crema solar, moviendo los labios
shot(140.17, 'B', null, L => { fbSet({ c: fbp(-20, 0, 30) }); sit(leon, FBX - 20, 1.0, 31, PI * .9, L, { aLx: 1.3, aRx: 1.3, aLe: 1.5, aRe: 1.5, headX: .25 }); cara(leon, L.T, { expr: 'confused', eyes: 'down', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  POST.push(() => { const h = handW(leon, 'R').lerp(handW(leon, 'L'), .5); show(CREME, h.x, h.y - .2, h.z, PI * .9 + PI, 1); }); orb(L.k, fbp(-20, 2.4, 31), null, [8, PI * .9, .12, 42], [7, PI * .9 + .1, .1, 40]); }, [[.2, 'bottle_open', .6]]);
// 110 «und der Eiskarte.» Leon en el kiosco leyendo la carta
shot(142.2, 'W', null, L => { fbSet({ c: fbp(-36, 0, 26) }); put(leon, FBX - 33.6, 0, 27.6, -2.6); pose(leon, L, { aRx: .9, aRe: 1.5, headX: -.15 }); cara(leon, L.T, { expr: 'confused', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  orb(L.k, fbp(-35.4, 4.6, 25.8), null, [12, .4, .06, 44], [10.4, .3, .05, 42]); }, [[.2, 'shop_bell', .5]]);
// 111 «„Nicht schlucken.“» la etiqueta de la crema
shot(144.11, 'C', 'punch', L => { fbSet({ c: fbp(-20, 0, 30) }); show(CREME, FBX - 20, 0, 30, 0, 2); cam([FBX - 20, 1.7, 33.4], [FBX - 20, 1.6, 30], 34); }, [[0, 'pop', .6]]);
// 112 «„Wassereis, ein Euro fünfzig.“» la carta de helados: Wassereis 1,50 €
shot(144.59, 'Z', null, L => { fbSet({ c: fbp(-36, 0, 26) }); POST.push(() => { const p = wpos(FB.MENU); const n = new THREE.Vector3(0, 0, 1).applyQuaternion(FB.KI.quaternion); cam([p.x + n.x * 6, p.y + .4, p.z + n.z * 6], [p.x, p.y + .2, p.z], 34); }); lbl('1,50 €', clamp((L.lt - .6) / .3), 'gold', .18); }, [[.6, 'cash_reg', .6]]);
// 113 «„Warum stimmst du dann mit Nicht bereit?“» Emil pregunta bajo la silla
shot(146.37, 'C', null, L => { underChair(L, {}); talk(emil, L.T, 146.37, 147.7, 'confused'); faceIn(emil, 4.6, L, { yaw: -.3, ty: -.3 }); }, [[.1, 'hmm', .5]]);
// 114 «„Ich stimme jedes Jahr mit Bereit.“» Leon serio
shot(148.11, 'C', null, L => { underChair(L, { emil: false }); talk(leon, L.T, 148.11, 149.3, 'determined'); faceIn(leon, 4.4, L, { yaw: .2 }); }, [[.1, 'whoosh_soft', .3]]);
// 115 «Ich will das zweite Buch.» Leon sostiene el libro, ilusionado: 2
shot(149.46, 'C', null, L => { underChair(L, { bookUp: true, emil: false, leonPose: { aLx: 2.0, aRx: 2.0, aLe: .9, aRe: .9 } }); talk(leon, L.T, 149.46, 150.2, 'happy'); faceIn(leon, 5, L, { yaw: -.3, ty: -.3 }); lbl('BUCH 2', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'sparkle', .6]]);
// 116 «Aber das kriege ich erst, wenn ich dieses zurückgebe.» la bibliotecaria tras el mostrador niega con la cabeza
shot(150.34, 'S', null, L => { use('FL'); inside(1, 50, 'school'); put(biblio, FLX + 9, 0, -4.6, 0); pose(biblio, L, { aRx: 1.4, aRe: .2, headY: Math.sin(L.T * 7) * .35 }); cara(biblio, L.T, { expr: 'angry', mouth: 'frown' });
  orb(L.k, V(FLX + 9, 4.4, -3), null, [12, .2, .06, 42], [10, .1, .05, 40]); lbl('ERST ZURÜCKGEBEN!', clamp((L.lt - .3) / .3), 'red', .16, .5, .85); }, [[.2, 'tsk', .7]]);
// 117 «Und der Rückgabeschlitz ist in der Schule.» zoom lento al buzón RÜCKGABE dentro del colegio cerrado
shot(152.04, 'I', 'slow', L => { use('FL'); inside(.8, 30, 'school'); cam([FLX - 4 + .4, 5.6, lerp(6, -3.6, easeIn(L.k))], [FLX - 4, 5.6, -8.6], 40); DOF = 0; });
// 118 «Der König war es nicht.» Emil cae en la cuenta
shot(154.27, 'C', 'punch', L => { underChair(L, {}); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); faceIn(emil, 4.2, L, {}); }, [[0, 'ding_reveal', .8]]);
// 119 «Er steckte genauso fest wie ich.» los dos bajo la silla, sentados, abatidos
shot(155.29, 'W', null, L => { underChair(L, { leonPose: { headX: .4 }, emilPose: { headX: .35 } }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); two(L); }, [[.2, 'sigh_kid', .7]]);
// 120 «„Kannst du mir das Lesen beibringen?“» Emil pregunta, esperanzado
shot(156.69, 'C', null, L => { underChair(L, { emilPose: { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 } }); talk(emil, L.T, 156.69, 157.9, 'happy'); faceIn(emil, 4.4, L, { yaw: .3 }); }, [[.1, 'whoosh_soft', .3]]);
// 121 «Falls die Schule nie anfängt.» Leon sonríe por primera vez
shot(157.98, 'C', null, L => { underChair(L, {}); cara(leon, L.T, { expr: 'happy', eyes: 'happy', mouth: L.lt > .4 ? 'grin' : 'smile' }); faceIn(leon, 4.6, L, { yaw: .3 }); }, [[.5, 'pling', .7]]);
// lago de noche: la orilla con la arena mojada; Leon escribe con un palo; las olas borran
function shore(L, o = {}) { seSet({ c: sep(0, 0, 3), sh: 22 }); renderer.toneMappingExposure *= 1.05; SE.WV.visible = true; const wk = o.wave ?? ((L.T * .35) % 1); SE.g.wave(wk, L.T);
  if (o.text) { show(SANDT, SEX + (o.tx ?? 0), .14, o.tz ?? 3.2, 0, o.ts ?? 1); SANDT.rotation.x = -PI / 2; SANDT.write(o.text, o.size ?? 180); SANDT.material.opacity = o.op ?? 1; } }
const writer = (L, x, z, o = {}) => { put(leon, SEX + x, 0, z, o.ry ?? PI); pose(leon, L, { lean: .55, crouch: .25, aRx: 1.2 + Math.sin(L.T * 7) * .25, aRz: Math.sin(L.T * 5) * .3, aRe: .3, headX: .5, aLx: .3 }); leon.props.crown.visible = o.crown ?? false;
  POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 3.0, h.z, 0, 1); STOCK.rotation.x = -.5; }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' }); };
// 122 «Er nahm einen Stock» Leon recoge un palo de la orilla (noche, luna)
shot(159.32, 'F', null, L => { shore(L, { wave: .2 }); put(leon, SEX + 2, 0, 9, PI); const k = clamp(L.lt / .8); pose(leon, L, { lean: lerp(.7, .1, k), crouch: lerp(.4, 0, k), aRx: lerp(.4, 1.7, k), aRe: .4 }); cara(leon, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 3 * (1 - k * .6), h.z, 0, 1); STOCK.rotation.x = lerp(-1.5, -.4, k); }); orb(L.k, sep(2, 2.4, 9), null, [9, -.4, .1, 42], [8, -.3, .08, 40]); }, [[.3, 'stick', .8]]);
// 123 «und ging runter zum See, wo der Sand nass ist.» los dos caminan hacia el agua bajo la luna
shot(160.7, 'W', null, L => { shore(L, { wave: .4 }); walk(leon, L, SEX + 2, 11, PI, 2.2, 0, 'happy'); walk(emil, L, SEX - 1.2, 12, PI, 2.2, 1, 'happy'); POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 1.6, h.z, 0, 1); STOCK.rotation.x = -1.2; });
  orb(L.k, sep(.5, 3, 8), null, [16, PI + .3, .14, 46], [14, PI + .2, .12, 44]); }, [[.1, 'sand_steps', .8], [.2, 'waves', .7]]);
// 124 «Er schrieb ein Wort,» la punta del palo traza letras en la arena
shot(162.19, 'C', null, L => { const n = Math.floor(clamp(L.lt / 1.0) * 4); shore(L, { wave: .05, text: 'SAND'.slice(0, n), tz: 3.4, tx: -1 }); writer(L, 3.6, 4.2, { ry: -PI / 2 }); cam([SEX - 1.2, 7.4, 9.4], [SEX - .8, .6, 3.4], 40); }, [[.1, 'scratch', .9]]);
// 125 «dann kam eine Welle und nahm es mit.» la ola sube y borra la palabra
shot(163.4, 'S', null, L => { const w = clamp(L.lt / 1.1); shore(L, { wave: w * .5, text: 'SAND', tz: 3.4, tx: -1, op: w < .45 ? 1 : 1 - (w - .45) * 3 }); cam([SEX - .4, 6.2, 9.6], [SEX - .6, .4, 3.0], 42); }, [[.1, 'wave_wash', 1]]);
// 126 «„Die Wellen sind mein Radiergummi.“» Leon sonríe a la luz de la luna
shot(164.71, 'C', null, L => { shore(L); writer(L, 1.2, 5.4, { ry: PI + .9 }); talk(leon, L.T, 164.71, 165.6, 'happy'); pose(leon, L, { aRx: .6, aLx: .3, headX: 0 }); face(leon, 7, L, { dy: -.8 }); lbl('RADIERGUMMI', clamp((L.lt - .4) / .3), 'tag', .17); }, [[.3, 'waves', .6]]);
// 127 «Wir gingen vier Nächte hintereinander hin.» la luna cambiando: 4 NÄCHTE (montaje rápido de noches)
shot(166.0, 'I', null, L => { const n = Math.min(3, Math.floor(L.lt / .4)); shore(L, { text: ['EIS', 'BALL', 'HUND', 'BOOT'][n], tz: 3.2 }); sky.moon.position.set(-500 + n * 300, 500 + n * 60, -1200);
  writer(L, 1.4 + n * .3, 5, {}); sit(emil, SEX - 2.4, .8, 5.6, PI * .8, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .4 }); cara(emil, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  orb(L.k, sep(0, 3.6, 4), null, [17, .1 + n * .25, .3, 46], [16, .15 + n * .25, .28, 46]); lbl('4 NÄCHTE', clamp((L.lt - .1) / .3), 'gold', .17); }, [[.4, 'swipe', .4], [.8, 'swipe', .4], [1.2, 'swipe', .4]]);
// 128 «Das erste Wort, das ich je gelesen habe,» Emil mira la arena con los ojos muy abiertos
shot(167.63, 'C', null, L => { shore(L, { wave: .02, text: 'EIS', tz: 3.2 }); sit(emil, SEX - 2.2, .8, 5.6, PI * .8, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .45 }); cara(emil, L.T, { expr: 'shock', eyes: 'down', mouth: 'o' }); face(emil, 5, L, { dy: -.8, side: -.6 }); }, [[.2, 'breath', .6]]);
// 129 «war „Eis“.» EIS escrito en la arena (vista cenital), destello
shot(168.9, 'C', 'punch', L => { shore(L, { wave: .02, text: 'EIS', tz: 3.2, size: 200 }); cam([SEX, 9.4, 5.6], [SEX, 0, 3.2], 40); lbl('EIS', clamp(L.lt / .2), 'cyan', .2); }, [[0, 'magic_hit', .8]]);
// 130 «Das zweite war „Emil“.» EMIL en la arena; Emil sonríe orgulloso
shot(170.24, 'R', null, L => { shore(L, { wave: .02, text: 'EMIL', tz: 3.2, size: 190 }); sit(emil, SEX - 3.4, .8, 5.6, PI * .7, L, { aLx: 2.4, aRx: 2.4, aLz: .3, aRz: .3, aLe: .4, aRe: .4 }); laughF(emil, L.T);
  orb(L.k, sep(-1.2, 1.6, 4.4), null, [11, .4, .45, 44], [10, .3, .4, 42]); lbl('EMIL', clamp((L.lt - .1) / .2), 'gold', .17); }, [[.1, 'cheer_small', .7]]);
// 131 «In der letzten Nacht schrieb er ganz groß:» Leon escribe con el palo en grande, caminando hacia atrás
shot(171.34, 'W', null, L => { const n = Math.floor(clamp(L.lt / 1.6) * 6); shore(L, { wave: .02, text: 'BEREIT'.slice(0, n), tz: 3.4, ts: 2.2, size: 200 }); writer(L, -6 + n * 2.2, 6.4);
  orb(L.k, sep(0, 4, 4), null, [22, .0, .45, 48], [20, .1, .42, 46]); }, [[.1, 'scratch', .9], [.8, 'scratch', .8]]);
// 132 «BEREIT.» vista cenital: BEREIT enorme en la arena
shot(173.22, 'C', 'punch', L => { shore(L, { wave: .02, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200 }); cam([SEX, 26, 7.4], [SEX, 0, 3.4], 44); }, [[0, 'braam_short', .7]]);
// 133 «Ich schaute es an, so lange ich konnte.» Emil de pie mirando la palabra, acercamiento lento
shot(173.79, 'S', null, L => { shore(L, { wave: .05, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200 }); put(emil, SEX + .3, 0, 8.4, PI); pose(emil, L, { headX: .45, aLx: .1, aRx: .1 }); cara(emil, L.T, { expr: 'warm', eyes: 'down', mouth: 'smile' });
  cam([SEX + lerp(3.6, 2.6, L.k), lerp(6.4, 5.8, L.k), lerp(15.6, 13.6, L.k)], [SEX, 2.0, 5.6], 44); }, [[.2, 'waves', .5]]);
// 134 «Dann nahm es eine Welle mit.» la ola llega y la palabra desaparece
shot(175.67, 'C', null, L => { const w = clamp(L.lt / 1.0); shore(L, { wave: w * .55, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200, op: w < .4 ? 1 : 1 - (w - .4) * 2.6 }); cam([SEX, 13, 11], [SEX, 0, 3.0], 44); }, [[.1, 'wave_wash', 1]]);
// leer la ciudad de noche
// 135 «Auf dem Heimweg las ich zum ersten Mal meine eigene Stadt.» Emil camina por la plaza de noche mirando los carteles
shot(176.74, 'B', null, L => { stSet({ night: true, c: stp(10, 0, 20) }); walk(emil, L, STX + 14, 22, -2.2, 1.6, 0, 'happy'); pose(emil, L, { ...walkP(L.T, 0), headY: Math.sin(L.T * 1.5) * .6, headX: -.15 }); cara(emil, L.T, { expr: 'happy', mouth: 'o' });
  orb(L.k, stp(12, 3, 21), null, [16, -1.9, .1, 44], [14, -2.1, .08, 42]); }, [[.2, 'crickets', .6], [.1, 'steps', .5]]);
// 136 (cont.) Emil levanta la vista hacia los letreros de las tiendas: los lee por primera vez
shot(177.9, 'C', null, L => { stSet({ night: true, c: stp(30, 0, 20) }); put(emil, STX + 50, 0, 30, -PI / 2 - .3); pose(emil, L, { headX: -.45, headY: .3 }); cara(emil, L.T, { expr: 'shock', eyes: 'up', mouth: 'o' });
  cam([STX + 46, 2.2, 33], [STX + 62, 10, 26], 48); }, [[.2, 'sparkle', .6]]);
// 137 «Auf dem Eiswagen steht gar nicht „Eis“.» Emil ante el camión de helados aparcado de noche
shot(178.99, 'W', null, L => { stSet({ night: true, c: stp(-24, 0, 22) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(emil, STX - 16, 0, 30, -2.4); pose(emil, L, { headX: -.35 }); cara(emil, L.T, { expr: 'confused', mouth: 'flat' });
  orb(L.k, stp(-20, 5.4, 26), null, [20, 1.25, .06, 46], [18, 1.2, .05, 44]); }, [[.2, 'hum_low', .5]]);
// 138 «Da steht „Kühne und Söhne“.» el letrero del camión, legible
shot(180.73, 'C', 'punch', L => { stSet({ night: true, c: stp(-24, 0, 22) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); POST.push(() => { const n = new THREE.Vector3(0, 0, 1).applyQuaternion(EISWAGEN.quaternion); const p = EISWAGEN.position.clone().add(V(0, 9.1, 0)).addScaledVector(n, 3.3); cam([p.x + n.x * 12, p.y, p.z + n.z * 12], [p.x, p.y, p.z], 40); });
  lbl('KÜHNE UND SÖHNE', clamp((L.lt - .2) / .3), 'tag', .26); }, [[0, 'ding_reveal', .7]]);
// 139 «Er hat überhaupt keine Söhne.» Herr Kühne solo en la cubierta de su barco, con una sola taza
shot(181.86, 'S', null, L => { seSet({ c: sep(44, 0, -14) }); put(kuehne, SEX + 43, 2.6, -14, PI / 2 + .4); pose(kuehne, L, { aRx: 1.3, aRe: 1.4, headX: .2 }); cara(kuehne, L.T, { expr: 'sad', mouth: 'flat' }); POST.push(() => { const h = handW(kuehne); show(TASSE2, h.x, h.y - .1, h.z, 0, .8); });
  orb(L.k, sep(44, 4, -14), null, [16, 1.9, .1, 44], [14, 1.8, .08, 42]); }, [[.2, 'water_slosh', .6]]);
// 140 «Auf dem Schild am Freibad steht nicht „Willkommen“.» Emil ante el cartel de la piscina, de noche
shot(182.88, 'W', null, L => { fbSet({ night: true, c: fbp(20, 0, 18) }); put(emil, FBX + 20.3, 0, 14.2, 0); pose(emil, L, { headX: -.45 }); cara(emil, L.T, { expr: 'confused', eyes: 'up', mouth: 'flat' });
  orb(L.k, fbp(20, 6, 16), null, [14, PI + .2, .02, 46], [12, PI + .1, .02, 44]); lbl('WILLKOMMEN?', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'crickets', .5]]);
// 141 «Da steht „Springen verboten“.» el cartel, legible
shot(184.79, 'C', 'punch', L => { fbSet({ night: true, c: fbp(20, 0, 18) }); cam([FBX + 20, 8.4, 11.6], [FBX + 20, 8.4, 18], 40); }, [[0, 'ding_reveal', .7]]);
// 142 «Und auf meinen Schwimmflügeln steht nicht „meine Größe“.» Emil gira el brazo y mira su manguito
shot(185.93, 'C', null, L => { stSet({ night: true, c: stp(8, 0, 22) }); put(emil, STX + 8, 0, 22, .3); pose(emil, L, { aLx: 1.2, aLz: .7, aLe: .4, headX: .3, headY: .5 }); cara(emil, L.T, { expr: 'confused', eyes: 'side_l', mouth: 'flat' }); face(emil, 5.6, L, { dy: -.6, side: -1 }); }, [[.2, 'rubber_squeak', .7]]);
// 143 «Da steht: „Kein Rettungsgerät“.» primerísimo plano del manguito: KEIN RETTUNGSGERÄT; Emil se asusta
shot(187.78, 'F', 'punch', L => { stSet({ night: true, c: stp(8, 0, 22) }); put(emil, STX + 8, 0, 22, .3); pose(emil, L, { aLx: 1.2, aLz: .7, aLe: .4, headX: .3, headY: .5 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' });
  POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[0].getWorldPosition(V(0, 0, 0)); cam([p.x - 1.6, p.y + .6, p.z + 2.4], [p.x, p.y, p.z], 34); }); lbl('KEIN RETTUNGSGERÄT', clamp((L.lt - .2) / .3), 'red', .2, .5, .85); }, [[0, 'record_scratch', .8]]);
// ===== D: los tarros a la luz de la luna, la verdad, la cocina, la noche sin dormir y la subida (189,3 – 272,2 s) =====
// 144 «Darüber wollte ich lieber nicht nachdenken.» Emil sacude la cabeza y sigue andando
shot(189.28, 'W', null, L => { stSet({ night: true, c: stp(8, 0, 22) }); walk(emil, L, STX + 8, 22, .4, 1.8, 0, 'worried'); pose(emil, L, { ...walkP(L.T, 0), headY: Math.sin(L.T * 14) * .5 }); cara(emil, L.T, { expr: 'worried', eyes: 'closed', mouth: 'grimace' });
  orb(L.k, stp(9, 2.8, 23), null, [11, .3, .08, 42], [10, .4, .06, 40]); }, [[.2, 'shiver', .6]]);
// 145 «Denn vor mir lag das Schultor.» el portón de la escuela de noche, luna detrás
shot(190.78, 'Z', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX + .4, 0, 9, PI); pose(emil, L, { headX: -.1 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); sky.moon.position.set(-80, 520, -1200);
  orb(L.k, sgp(0, 5, -4), null, [26, .1, .12, 48], [22, .05, .1, 46]); }, [[.2, 'owl', .6]]);
// 146 «Und auf dem Tisch, im Mondlicht, standen die zwei Gläser.» acercamiento lento a la mesa con los tarros brillando a la luz de la luna
shot(192.2, 'I', 'slow', L => { sgSet(.3, .9, { night: true }); sky.moon.position.set(-80, 520, -1200); cam([SGX + .2, lerp(6.4, 5.2, L.k), lerp(18, 7.6, easeIn(L.k))], [SGX, 4.0, -4], 40); DOF = 0; });
// 147 «Ich musste sie nie lesen.» Emil se acerca a la mesa
shot(194.54, 'C', null, L => { sgSet(.3, .9, { night: true }); walk(emil, L, SGX - 1.8, 4.2, PI, 2, 0, 'neutral'); orb(L.k, sgp(-1.2, 3.6, 0), null, [12, .55, .12, 44], [10.5, .45, .1, 42]); }, [[.1, 'steps', .6]]);
// 148 «Ich kannte mein Glas.» la mano de Emil va sola al tarro de la izquierda (de espaldas a la etiqueta)
shot(195.67, 'C', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX - 2.4, 0, -1.0, PI); actuar(emil, 0, [[0, { aRx: lerp(.4, 2.0, clamp(L.lt / .6)), aRe: .3, headX: -.2 }]], { T: L.T }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' });
  cam([SGX - 2.2, 6.4, -8.2], [SGX - 2.3, 3.8, -2], 40); }, [[.2, 'cloth', .5]]);
// 149 «Ich las zuerst das rechte.» Emil gira la cabeza al tarro de la derecha
shot(196.67, 'R', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX + .3, 0, -.4, PI + .5); pose(emil, L, { headX: -.2, aRx: .5, aRe: 1.2 }); cara(emil, L.T, { expr: 'confused', eyes: 'side_r', mouth: 'flat' }); orb(L.k, sgp(.8, 3.6, -1.6), null, [9, -.8, .12, 42], [8, -.7, .1, 40]); }, [[.1, 'swipe', .3]]);
// 150 «Be. E. Er. E. I. Te.» la etiqueta BEREIT; las letras aparecen una a una
shot(197.63, 'C', null, L => { sgSet(.3, .9, { night: true }); cam([SGX + 2.6 + .1, 4.5, 1.8], [SGX + 2.6, 4.45, -4], 32); const ts = [197.63, 198.17, 198.25, 198.63, 198.78, 199.0]; const n = ts.filter(t => L.T >= t).length;
  FX2D.push(c => { c.save(); c.font = `700 ${150}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const s = 'BEREIT'; const w = 120; for (let i = 0; i < n; i++) { const x = W / 2 + (i - 2.5) * w, y = H * .22, a = clamp((L.T - ts[i]) / .08); c.globalAlpha = a; c.lineWidth = 22; c.strokeStyle = '#0e1226'; c.strokeText(s[i], x, y); c.fillStyle = '#8aff9a'; c.fillText(s[i], x, y); } c.restore(); }); }, [[0, 'pop', .5], [.54, 'pop', .5], [1.0, 'pop', .5], [1.37, 'pop', .5]]);
// 151 «Dann das linke.» la cámara salta al tarro de la izquierda (de lado, aún sin leer)
shot(199.4, 'W', null, L => { sgSet(.3, .9, { night: true }); cam([SGX - 4.2, 4.8, -7.3], [SGX - 2.6, 4.2, -4], 40); }, [[.05, 'whoosh_soft', .4]]);
// 152 «Das Glas, das ich nehme, seit ich fünf bin.» recuerdo sepia: Emil pequeño echa su piedra en el tarro de la izquierda
shot(200.23, 'B', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.3, 0, -1.0, PI); emil.root.scale.setScalar(.6); actuar(emil, 0, [[0, { aRx: lerp(.4, 2.6, clamp(L.lt / .6)), aRe: .2, headX: -.35 }]], { T: L.T }); cara(emil, L.T, { expr: 'happy', mouth: 'open_smile' });
  POST.push(() => fallStone(0, handW(emil), sgp(-2.6, 3.0, -4), L, .7, .4)); orb(L.k, sgp(-2.4, 3, -2), null, [10, -1.0, .2, 42], [9, -.9, .18, 40]); lbl('5', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'film_roll', .6], [.8, 'pebble_drop', .8]]);
// 153 «Weil ich klein war und nur an dieses rankam.» Emil pequeño de puntillas: el otro tarro queda lejos
shot(202.14, 'C', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.6, .2 + Math.abs(Math.sin(L.T * 6)) * .2, -1.2, PI); emil.root.scale.setScalar(.6); pose(emil, L, { aRx: 2.8, aLx: 2.8, aRz: -.4, aRe: .1, lLx: -.2, lRx: -.2 }); cara(emil, L.T, { expr: 'determined', mouth: 'grimace' });
  cam([SGX - 9.4, 2.0, lerp(-1.0, -.4, L.k)], [SGX - 2.4, 1.6, -1.4], 40); }, [[.2, 'strain', .7]]);
// 154 «Und weil ich immer der Erste bin,» Emil pequeño el primero de la cola, los tarros vacíos
shot(203.87, 'S', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.2, 0, -.8, PI); emil.root.scale.setScalar(.6); pose(emil, L, {}); cara(emil, L.T, { expr: 'happy', mouth: 'smile' }); queue(L, 8, 1.8, 3, { x: -2.2 });
  orb(L.k, sgp(-2, 3, 4), null, [22, -1.2, .2, 46], [20, -1.1, .18, 44]); lbl('ERSTER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'kids_chatter', .5]]);
// 155 «lagen da nie andere Steine, die ich nachmachen konnte.» los dos tarros vacíos, primer plano
shot(205.6, 'C', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; cam([SGX + lerp(-.6, .6, L.k), 4.6, 4.4], [SGX, 4, -4], 40); lbl('0', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'ding_soft', .6]]);
// 156 «En. I. Ce. Ha. Te.» la etiqueta de la izquierda: NICHT aparece letra a letra; zoom lento
shot(207.28, 'Z', 'slow', L => { sgSet(.3, .9, { night: true }); cam([SGX - 2.6 - .1, 4.5, lerp(3.2, 1.6, easeIn(L.k))], [SGX - 2.6, 4.45, -4], 32); DOF = 0; const ts = [207.28, 207.66, 207.87, 208.21, 208.53]; const n = ts.filter(t => L.T >= t).length;
  FX2D.push(c => { c.save(); c.font = `700 ${150}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const s = 'NICHT'; const w = 130; for (let i = 0; i < n; i++) { const x = W / 2 + (i - 2) * w, y = H * .22, a = clamp((L.T - ts[i]) / .08); c.globalAlpha = a; c.lineWidth = 22; c.strokeStyle = '#4a0008'; c.strokeText(s[i], x, y); c.fillStyle = '#ff6a6a'; c.fillText(s[i], x, y); } c.restore(); }); });
// 157 «Ich war es.» la cara de Emil: horror
shot(208.85, 'C', 'punch', L => { sgSet(.3, .9, { night: true }); put(emil, SGX - 2.2, 0, -.6, PI + .3); pose(emil, L, { aLx: 1.9, aRx: 1.9, aLz: -.3, aRz: -.3, aLe: 2.0, aRe: 2.0, lean: -.1 }); cara(emil, L.T, { expr: 'terror', mouth: 'scream' });
  POST.push(() => { const h = hp(emil); cam([h.x - 4.2, h.y + .8, h.z - 2.4], [h.x, h.y + .3, h.z], 38); }); }, [[0, 'braam', 1]]);
// 158 «Fünf Jahre lang war ich das unbekannte Kind.» la estatua de noche; Emil pequeño a sus pies
shot(209.55, 'B', null, L => { stSet({ night: true }); put(emil, STX + 1.2, 0, 6.2, PI); pose(emil, L, { headX: -.4 }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); orb(L.k, stp(0, 5, 2), null, [22, .3, .12, 46], [19, .2, .1, 44]); lbl('5 JAHRE', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'sad_tone', .7]]);
// 159 «Sie haben mir eine Statue gebaut.» contrapicado de la estatua contra la luna
shot(211.45, 'S', null, L => { stSet({ night: true }); sky.moon.position.set(200, 700, -1200); cam([STX + 2, 1.2, 8], [STX, 8, 0], 48); }, [[.2, 'stone_scrape', .5]]);
// 160 «Sie hat kein Gesicht,» cara vacía de la estatua
shot(212.77, 'C', null, L => { stSet({ night: true }); cam([STX + .3, 7.9, lerp(4.6, 3.8, L.k)], [STX, 7.8, 0], 34); DOF = 0; }, [[.2, 'wind', .4]]);
// 161 «weil nie jemand auf die Idee kam, mich anzuschauen.» Emil junto a la estatua, misma postura, mira a cámara; zoom lento
shot(213.9, 'Z', 'slow', L => { stSet({ night: true }); put(emil, STX + 3.4, 2.9, .6, 0); pose(emil, L, {}); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); emil.blob.visible = false;
  cam([STX + 1.6, lerp(6, 6.6, L.k), lerp(16, 9, easeIn(L.k))], [STX + 1.6, 5.6, 0], 42); DOF = 0; });
// 162 «Und am selben Abend wurde es noch schlimmer.» la ventana de la cocina iluminada, siluetas dentro (desde fuera)
shot(215.36, 'I', null, L => { stSet({ night: true, c: stp(-60, 0, 10) }); put(emil, STX - 54, 0, 14, -PI / 2 - .3); pose(emil, L, { headX: -.2 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); orb(L.k, stp(-58, 6, 12), null, [18, 1.4, .1, 46], [16, 1.3, .08, 44]); }, [[.2, 'door_creak', .7]]);
// cocina con padres cansados
function kitchen(L, n = 7) { use('KU'); inside(1.0, 45); const seats = [[-6.6, -2.4, PI / 2], [-6.6, .6, PI / 2], [6.6, -2.4, -PI / 2], [6.6, .6, -PI / 2]];
  for (let i = 0; i < n; i++) { const c = ELT[i]; if (i < 4) { const [x, z, r] = seats[i]; sit(c, KUX + x * .78, 2.8, z, r, L, { aLx: 1.1, aRx: 1.3, aLe: 1.4, aRe: 1.5, headX: .15 }); } else { put(c, KUX - 4 + (i - 4) * 4, 0, 4.5, PI); pose(c, L, { aLx: .5, aRx: 1.2, aRe: 1.4 }); }
    cara(c, L.T + i, { expr: 'tired', mouth: Math.sin(L.T * 2 + i) > .6 ? 'yawn' : 'flat' }); }
  put(mama, KUX, 0, -6.4, 0); show(TASSE, KUX - 1.4, 2.6, -1, 0, 1); show(TASSE2, KUX + 1.6, 2.6, -.4, 0, 1); }
// 163 «Unsere Küche war voller müder Eltern.» plano general de la cocina: padres en bata, bostezando
shot(217.13, 'W', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.4 }); cara(mama, L.T, { expr: 'tired', mouth: 'flat' }); orb(L.k, V(KUX, 5, -1), null, [14, .2, .35, 50], [12.5, .1, .32, 48]); }, [[.1, 'yawn_m', .8], [.6, 'clock_tick', .5]]);
// 164 «Meine Mama ist ihre Anführerin.» Mama de pie a la cabeza de la mesa, con su taza
shot(218.94, 'C', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.5, aLx: .3 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); cara(mama, L.T, { expr: 'determined', mouth: 'flat' });
  orb(L.k, V(KUX, 3.6, -6.4), null, [12, .0, .14, 44], [10, .0, .12, 42]); lbl('ANFÜHRERIN', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'gavel', .5]]);
// 165 «Sie hat keinen Kaffee mehr ausgetrunken, seit ich fünf bin.» la taza llena y fría; Mama va a beber y alguien la interrumpe
shot(220.34, 'S', null, L => { kitchen(L); const k = clamp(L.lt / .9); pose(mama, L, { aRx: lerp(1.3, 2.2, k < .7 ? k / .7 : 1 - (k - .7) * 3), aRe: 1.7, headX: -.1 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); cara(mama, L.T, { expr: k > .7 ? 'sad' : 'tired', mouth: 'o' });
  face(mama, 5.2, L, { dy: -1 }); lbl('KALT', clamp((L.lt - .9) / .3), 'cyan', .17); }, [[.2, 'sip', .6], [.9, 'cup_rattle', .6]]);
// 166 «Sie wussten jetzt, wer es war:» los padres se inclinan sobre la mesa
shot(222.29, 'C', null, L => { kitchen(L); ELT.slice(0, 4).forEach(c => applyPose(c, { lLx: 1.5, rLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, lean: .5, aLx: 1.2, aRx: 1.2 })); cara(mama, L.T, { expr: 'sus', mouth: 'flat' }); orb(L.k, V(KUX, 4, -1), null, [10, .5, .45, 44], [9, .4, .42, 42]); }, [[.2, 'murmur', .8]]);
// 167 «der Kaiser-Junge. Logisch.» foto de Leon clavada en el tablón con chinchetas; un padre asiente
shot(223.51, 'Z', 'punch', L => { kitchen(L); cara(mama, L.T, { expr: 'smug', mouth: 'flat' }); show(POSTER, KUX + 2.1, 9, -12.75, 0, 1);
  cam([KUX + 2.1, 9, -5], [KUX + 2.1, 9, -12.7], 38); lbl('DER KAISER-JUNGE', clamp(L.lt / .25), 'red', .2, .5, .9); }, [[0, 'stamp', 1]]);
// 168 «Er trägt ja eine Krone.» la corona brilla
shot(224.97, 'C', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, {}); smug(leon, L.T); face(leon, 4.4, L, { dy: 1.4 }); confetti(hp(leon).add(V(0, 1, 0)), L.t0, L.T, 12, .2); }, [[.1, 'sparkle', .9]]);
// 169 «Deshalb sollte Leon am nächsten Morgen zu seiner Tante nach Kaltenbrunn,» Kaltenbrunn bajo la nieve: la tía espera en la puerta
shot(226.19, 'W', null, L => { use('KB'); winter(); put(tante, KBX, 0, -6, 0); pose(tante, L, { aLx: .4, aRx: .4, aLz: .3 }); cara(tante, L.T, { expr: 'happy', mouth: 'smile' }); sh(V(KBX, 0, -6), 30);
  orb(L.k, V(KBX - 4, 6, -4), null, [30, -.3, .12, 46], [26, -.2, .1, 44]); lbl('KALTENBRUNN', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'blizzard', .8]]);
// 170 «wo immer Februar ist.» tormenta de nieve, calendario FEBRUAR en la ventana
shot(228.0, 'S', null, L => { use('KB'); winter(); scene.fog.density = .008; SNOWK = 1; sh(V(KBX, 0, -6), 30); cam([KBX + 2, 5, 4], [KBX, 5, -8], 42); lbl('FEBRUAR', clamp((L.lt - .2) / .3), 'cyan', .2); lbl('IMMER', clamp((L.lt - .9) / .3), 'tag', .28); }, [[.1, 'wind_howl', .8]]);
// 171 «„Nur bis zur Abstimmung.» Mama hablando a los padres
shot(229.91, 'C', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.4, aLx: 1.1, aLe: .5, aLz: .3 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); talk(mama, L.T, 229.91, 231, 'determined'); face(mama, 6, L, { dy: -.6 }); }, [[.1, 'murmur', .4]]);
// 172 «Damit es fair ist“, sagte Mama.» los padres asienten con la cabeza
shot(231.01, 'W', null, L => { kitchen(L); ELT.slice(0, 7).forEach((c, i) => { c.head.rotation.x += Math.sin(L.T * 6 + i) * .15; }); talk(mama, L.T, 231.01, 232.3, 'determined'); orb(L.k, V(KUX, 4, -1), null, [13, .9, .3, 46], [12, .8, .28, 44]); lbl('FAIR', clamp((L.lt - .4) / .3), 'tag', .17); }, [[.2, 'hmm', .6]]);
// 173 «Ich rannte zum Freibad.» Emil corre de noche por la calle
shot(232.51, 'W', null, L => { stSet({ night: true, c: stp(20, 0, 30) }); const p = runP(L.T, 0); put(emil, STX + 10 + L.lt * 9, Math.abs(Math.sin(L.T * 13)) * .35, 32, PI / 2); pose(emil, L, p); cara(emil, L.T, { expr: 'determined', mouth: 'o' });
  orb(L.k, stp(14, 2.8, 32), null, [12, .6, .1, 44], [12, 1.1, .08, 44]); }, [[.05, 'steps_run', 1]]);
// 174 «Leon packte schon.» Leon de noche junto a la piscina, cerrando una maletita
shot(233.54, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { lean: .6, crouch: .3, aLx: 1.2, aRx: 1.2, aLe: .4, aRe: .4, headX: .4 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); show(KOFFER, FBX + 19.4, 0, 12.6, .3, 1);
  orb(L.k, fbp(19.6, 2.4, 14), null, [11, PI * .8 + .4, .2, 42], [9.6, PI * .8 + .3, .18, 40]); }, [[.2, 'zip', .9]]);
// 175 «Er besitzt genau ein Handtuch.» la toalla roja y blanca: 1
shot(234.38, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); show(TUCH, FBX + 20, .05, 13, .4, 1); cam([FBX + 20.6, 4.2, 16.6], [FBX + 20, .3, 13], 40); lbl('1', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'cloth', .7]]);
// 176 «„Sag ihnen, dass du es nicht warst!“» Emil suplica
shot(235.63, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(emil, FBX + 17.4, 0, 12.2, .9); pose(emil, L, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, lean: .15 }); talk(emil, L.T, 235.63, 236.9, 'shout'); face(emil, 5.6, L, { dy: -.6 }); }, [[.1, 'gasp', .6]]);
// 177 «Er faltete das Handtuch.» las manos de Leon doblan la toalla, despacio
shot(237.02, 'S', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { aLx: 1.2, aRx: 1.2, aLe: .8, aRe: .8, headX: .45 }); cara(leon, L.T, { expr: 'sad', eyes: 'down', mouth: 'flat' });
  POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(TUCH, h.x, h.y, h.z, PI * .8, lerp(1, .5, L.k)); TUCH.rotation.x = PI / 2 - .3; TUCH.scale.set(lerp(1, .5, L.k), 1, 1); });
  POST.push(() => { const h = handW(leon, 'L'); cam([h.x + 3, h.y + 2.4, h.z + 3.6], [h.x, h.y, h.z], 40); }); }, [[.2, 'cloth', .9]]);
// 178 «„Könige diskutieren nicht.“» Leon, tranquilo y triste
shot(238.12, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { headX: .1 }); talk(leon, L.T, 238.12, 239.1, 'sad'); face(leon, 5.4, L, { dy: -.4 }); }, [[.2, 'sad_tone', .5]]);
// 179 «Ich konnte nicht schlafen.» Emil en la cama con los ojos abiertos (noche)
shot(239.29, 'B', null, L => { use('ZI'); inside(.6, 18); lie(emil, ZIX - 8, 3.0, -6.4, PI, L, { aLx: .1, aRx: .1 }); emil.props.hat.visible = false; cara(emil, L.T, { expr: 'worried', eyes: 'wide', mouth: 'flat' });
  POST.push(() => { const h = hp(emil); cam([h.x + 1, h.y + 5.6, h.z + 1.5], [h.x, h.y, h.z], 40); }); }, [[.2, 'clock_tick', .8]]);
// 180 «Ich hätte einfach nichts sagen können.» Emil se gira hacia la ventana, la luna
shot(240.29, 'S', null, L => { use('ZI'); inside(.6, 18); lie(emil, ZIX - 8, 3.0, -6.4, PI, L, { headY: .6 }); emil.props.hat.visible = false; cara(emil, L.T, { expr: 'sad', eyes: 'side_l', mouth: 'flat' }); orb(L.k, V(ZIX - 8, 3.4, -6), null, [12, .9, .5, 44], [11, .8, .45, 42]); }, [[.2, 'blanket', .6]]);
// 181 «Meinen Stein ins richtige Glas werfen,» lo imagina: su piedra cae en BEREIT (tinte frío)
shot(241.59, 'Z', null, L => { sgSet(.2, .9); TINT = 'rgba(60,80,160,.18)'; const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 4.2, -4), L, .2, .6); cam([SGX + 2.8, 5.3, 2.4], [SGX + 2.6, 4.6, -4], 34); }, [[.75, 'glass_rattle', .8]]);
// 182 «und niemand hätte es je erfahren.» la estatua sin cara en silencio (tinte frío)
shot(243.2, 'C', null, L => { stSet(); TINT = 'rgba(60,80,160,.18)'; cam([STX - 1, 7.6, lerp(9, 6.5, L.k)], [STX, 7.6, 0], 38); lbl('PSST', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.3, 'whisper', .7]]);
// 183 «Ich hätte meinen Tisch bekommen.» la mesa con su nombre
shot(244.81, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); TINT = 'rgba(60,80,160,.14)'; cam([KLX - 3 + lerp(-1, 1, L.k), 6, 2], [KLX - 3, 3.9, -2.2], 38); }, [[.2, 'chair_roll', .5]]);
// 184 «Und Leon wäre das Kind gewesen, das man dafür weggeschickt hat.» Leon camina solo con la maleta por la nieve
shot(245.97, 'W', null, L => { use('KB'); winter(); sh(V(KBX, 0, 0), 30); walk(leon, L, KBX + 6, 10, PI + .3, 1.3, 0, 'sad'); pose(leon, L, { ...walkP(L.T, 0), aRx: .2, headX: .3 }); shiver(leon, L.T, .6); POST.push(() => { const h = handW(leon); show(KOFFER, h.x, h.y - 1.8, h.z, PI, .8); });
  orb(L.k, V(KBX + 4.6, 3, 8), null, [15, .4, .1, 44], [13, .3, .08, 42]); }, [[.1, 'snow_steps', .9]]);
// 185 (cont.) de espaldas, alejándose hacia la casa de la tía
shot(247.2, 'S', null, L => { use('KB'); winter(); sh(V(KBX, 0, -6), 30); walk(leon, L, KBX + 1, 2, PI, 1.4, 0, 'sad'); put(tante, KBX, 0, -6.5, 0); pose(tante, L, {}); cara(tante, L.T, { expr: 'sad', mouth: 'flat' }); cam([KBX + 1, 4, 14], [KBX, 3, -4], 44); }, [[.2, 'wind_howl', .6]]);
// 186 «Und sein Buch würde in Kaltenbrunn unter dem Schnee liegen,» el libro tirado en la nieve
shot(248.6, 'C', null, L => { use('KB'); winter(); show(BUCH, KBX + 2, .4, 4, .4, 1); BUCH.rotation.x = -PI / 2 + .1; cam([KBX + 2.6, 4.6, 7.4], [KBX + 2, .4, 4], 40); }, [[.2, 'snow_crunch', .7]]);
// 187 «für immer.» la nieve lo va cubriendo (cámara sube)
shot(250.0, 'B', null, L => { use('KB'); winter(); show(BUCH, KBX + 2, .4 - L.k * .5, 4, .4, 1); BUCH.rotation.x = -PI / 2 + .1; scene.fog.density = .004 + L.k * .01; cam([KBX + 2.6, lerp(4.6, 9, L.k), lerp(7.4, 8, L.k)], [KBX + 2, .4, 4], 40); }, [[.2, 'wind', .7]]);
// 188 «Ich wollte die Schule mehr als alles auf der Welt.» Emil en la ventana de su cuarto, mirando el colegio a lo lejos
shot(251.55, 'I', null, L => { use('ZI'); inside(.7, 26); put(emil, ZIX - 4, 0, -9.6, PI); emil.props.hat.visible = false; pose(emil, L, { aLx: 1.6, aRx: 1.6, aLe: 1.2, aRe: 1.2, headX: -.1 }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' });
  orb(L.k, V(ZIX - 4, 3.4, -9.6), null, [8, PI - .6, .1, 42], [7, PI - .5, .08, 40]); }, [[.2, 'sad_tone', .5]]);
// 189 «Aber nicht so.» Emil se gira decidido
shot(253.69, 'C', 'punch', L => { use('ZI'); inside(.8, 30); put(emil, ZIX - 4, 0, -9.6, .2); emil.props.hat.visible = false; pose(emil, L, { aLx: .4, aRx: .4, aLe: 1.6, aRe: 1.6 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); face(emil, 5.4, L, { dy: -.6 }); }, [[0, 'whoosh_soft', .4]]);
// 190 «Am Morgen war die ganze Stadt im Freibad, um den König zu verabschieden.» multitud en el Freibad; Leon con su maleta
shot(254.64, 'W', null, L => { fbSet(); put(leon, FBX, 0, 16.2, PI); pose(leon, L, { aRx: .2 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); show(KOFFER, FBX + 1.6, 0, 16.6, 0, .8); put(tante, FBX - 2, 0, 17.4, PI); pose(tante, L, {}); cara(tante, L.T, { expr: 'neutral' });
  for (let i = 0; i < 20; i++) kid(i < 10 ? KIDS[i] : ELT[i - 10], FBX - 20 + (i % 10) * 4.4, 20.5 + (i >= 10 ? 3.5 : 0), L, i, i % 4 ? 'wave' : 'idle', { face: V(FBX, 0, 16) });
  orb(L.k, fbp(0, 6, 19), null, [40, .0, .2, 48], [36, .1, .18, 46]); }, [[.1, 'murmur', .8]]);
// 191 (cont.) primer plano: niños tristes saludando a Leon
shot(256.0, 'C', null, L => { fbSet({ c: fbp(-6, 0, 21) }); for (let i = 0; i < 4; i++) kid(KIDS[i + 14], FBX - 9 + i * 2.6, 21, L, i, 'wave', { ry: 0 }); KIDS.slice(14, 18).forEach((c, i) => cara(c, L.T + i, { expr: 'sad', mouth: 'flat' }));
  orb(L.k, fbp(-5, 3, 21), null, [11, .1, .08, 42], [10, .0, .06, 40]); }, [[.2, 'sad_tone', .5]]);
// 192 «Einem Kind mit Schwimmflügeln hört keiner zu.» Emil intenta hablar entre la gente; nadie le mira
shot(257.4, 'S', null, L => { fbSet({ c: fbp(-8, 0, 22) }); put(emil, FBX - 8, 0, 22, 0); pose(emil, L, { aRx: 2.4, aRe: .3, aLx: .4 }); talk(emil, L.T, 257.4, 259.4, 'shout');
  for (let i = 0; i < 6; i++) kid(ELT[i], FBX - 14 + i * 2.6, 24.6 + (i % 2) * 1.5, L, i, 'idle', { ry: PI, expr: 'neutral' }); orb(L.k, fbp(-8, 4, 23), null, [15, PI + .2, .25, 44], [13, PI + .1, .22, 42]); lbl('HALLO?', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'murmur', .7]]);
// 193 «Also ging ich an den einzigen Ort, auf den alle schauen.» Emil camina hacia el Sprungturm
shot(259.43, 'W', null, L => { fbSet({ c: fbp(0, 0, -16) }); walk(emil, L, FBX + 6, -14, -2.3, 2.2, 0, 'determined'); cam([FBX + 9, 2.4, -6], [FBX, 9, -22], 48); }, [[.1, 'steps', .7]]);
// 194 (cont.) el pie en el primer peldaño, el trampolín altísimo arriba
shot(260.6, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, .55, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lLx: 1.1, lLk: 1.2, headX: -.5 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); cam([FBX + .8, 1.0, -27.6], [FBX, 9, -22], 50); }, [[.2, 'metal_step', .8]]);
// 195 «Siebenundzwanzig Sprossen.» la escalera infinita vista desde arriba
shot(261.65, 'Z', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.11, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lRx: 1.1, lRk: 1.2, headX: -.6 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); cam([FBX + .6, 15.4, -25.2], [FBX, 1.6, -23.2], 46); lbl('27', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'tension_str', .7]]);
// 196 «Eins, zwei, drei.» sube: 1, 2, 3
shot(262.97, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); const n = Math.min(3, 1 + Math.floor(L.lt / .3)); put(emil, FBX, n * .56, -23.3, 0); pose(emil, L, { aLx: 2.6 - (n % 2) * .3, aRx: 2.3 + (n % 2) * .3, lLx: n % 2 ? 1.1 : 0, lLk: n % 2 ? 1.2 : 0, lRx: n % 2 ? 0 : 1.1, lRk: n % 2 ? 0 : 1.2, headX: -.2 }); fear(emil, L.T);
  cam([FBX + 3.4, 3.6 + n * .5, -30], [FBX, 3.4 + n * .5, -23], 44); lbl(String(n), 1, 'num', .2); }, [[.0, 'metal_step', .8], [.3, 'metal_step', .8], [.6, 'metal_step', .8]]);
// 197 «Persönlicher Rekord.» Emil sonríe un instante: REKORD
shot(263.94, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.7, -23.3, .6); pose(emil, L, { aLx: 2.6, aRx: .8, aRe: 1.2, headX: .1 }); grin(emil, L.T); face(emil, 5.6, L, { dy: -.4 }); lbl('REKORD!', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'party_horn', .5]]);
// 198 «Vier.» peldaño 4
shot(264.93, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 2.24, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lLx: 1.1, lLk: 1.2 }); fear(emil, L.T); cam([FBX - 3, 5, -30], [FBX, 5.2, -23], 44); lbl('4', 1, 'num', .2); }, [[0, 'metal_step', .8]]);
// 199 «Bei neun kam eine Wespe dazu.» en el peldaño 9, una avispa le zumba en la cara
shot(265.29, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 5.0, -23.3, .5); pose(emil, L, { aLx: 2.6, aRx: 1.6, aRz: -.5, aRe: 1.2 }); fear(emil, L.T); shiver(emil, L.T, 1.2);
  POST.push(() => { const h = hp(emil); show(WESPE, h.x + Math.sin(L.T * 9) * 1.1, h.y + .5 + Math.sin(L.T * 13) * .4, h.z + 1.8, L.T * 3, 1.4); WESPE.wings.forEach((w, i) => w.rotation.x = Math.sin(L.T * 80 + i) * .8); }); face(emil, 6, L, { dy: -.4 }); lbl('9', clamp(L.lt / .2), 'num', .2, .7); }, [[0, 'buzz', 1]]);
// 200 «Siebenundzwanzig.» arriba del todo: 27, se agarra a la barandilla
shot(266.69, 'F', 'punch', L => { fbSet({ c: fbp(0, 0, -19) }); put(emil, FBX, 15.85, -19.5, 0); pose(emil, L, { aLx: .6, aRx: .6, aLz: .7, aRz: .7, lean: -.05 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); shiver(emil, L.T, .8);
  orb(L.k, fbp(0, 18.4, -19.5), null, [10, .5, .05, 44], [9, .45, .05, 42]); lbl('27', clamp(L.lt / .2), 'num', .2); }, [[0, 'impact', .6], [.2, 'wind', .6]]);
// 201 «Von oben sieht man alles.» vista desde arriba: la piscina, el pueblo entero
shot(267.73, 'W', null, L => { fbSet(); for (let i = 0; i < 14; i++) kid(i < 8 ? KIDS[i] : ELT[i - 8], FBX - 18 + i * 3, 18 + (i % 2) * 2.5, L, i, 'idle', { face: V(FBX, 16, -12) }); cam([FBX, 19.2, -7.6], [FBX, lerp(2, 6, L.k), 30], 58); }, [[.1, 'wind', .7]]);
// 202 «Die müden Bäume,» los árboles cansados a lo lejos
shot(268.9, 'C', null, L => { fbSet(); cam([FBX - 20, 17, -18], [FBX - 52, 9, -30], 44); }, [[.05, 'wind_trees', .6]]);
// 203 «das Boot,» el barco DANKE en el lago
shot(269.45, 'C', null, L => { seSet({ night: false, c: sep(44, 0, -14) }); cam([SEX + 30, 18, 12], [SEX + 44, 2, -14], 40); }, [[.05, 'water_slosh', .5]]);
// 204 «die Schule.» la escuela con su reloj, desde arriba
shot(270.0, 'C', null, L => { sgSet(0, .6); cam([SGX + 6, 22, 30], [SGX, 12, -30], 44); }, [[.05, 'bell_far', .6]]);
// 205 «Und die ganze Stadt, die zu mir hochschaut.» picado: la multitud entera mirando hacia arriba
shot(270.52, 'Z', null, L => { fbSet(); for (let i = 0; i < 30; i++) { const c = i < 22 ? KIDS[i] : ELT[i - 22]; kid(c, FBX - 22 + (i % 10) * 4.8, 16.5 + Math.floor(i / 10) * 3, L, i, 'stare', { face: V(FBX, 20, -12) }); applyPose(c, { headX: -.5 }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  put(mama, FBX + 22, 0, 17, PI); applyPose(mama, { headX: -.5 }); cara(mama, L.T, { expr: 'worried', mouth: 'o' }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.5 }); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); show(KOFFER, FBX + .6, 0, 16, 0, .8);
  cam([FBX + .4, 19.0, -7.4], [FBX, 1, 18], 50); }, [[.1, 'murmur', .7]]);
// ===== E: la confesión, el salto, la votación, el colegio y el final (272,2 – 364 s) =====
const top = (L, o = {}) => { put(emil, FBX, 15.85, -11 + (o.dz ?? 0), o.ry ?? 0); emil.root.position.y = 16.1; }   // Emil en la punta del trampolín
// 206 «„Es war nicht Leon.» Emil grita desde la punta del trampolín
shot(272.17, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aLx: .6, aRx: 1.0, aLz: .4, aRz: .3, aRe: .8 }); shiver(emil, L.T, .4); talk(emil, L.T, 272.17, 273.1, 'shout'); face(emil, 6.4, L, { dy: -.6 }); }, [[.1, 'echo_shout', .5]]);
// 207 «Ich war's.» la multitud, de golpe en silencio; Leon levanta la cabeza
shot(273.23, 'Z', 'punch', L => { fbSet({ c: fbp(0, 0, 17) }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.55 }); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); show(KOFFER, FBX + .6, 0, 16, 0, .8);
  for (let i = 0; i < 8; i++) kid(KIDS[i], FBX - 8 + i * 2.4, 18.5 + (i % 2) * 1.6, L, i, 'shock', { face: V(FBX, 20, -12) }); orb(L.k, fbp(-1, 3, 16), null, [11, PI - .3, -.05, 42], [10, PI - .25, -.05, 40]); }, [[0, 'gasp', .9]]);
// 208 «Ich habe ins falsche Glas geworfen.» Emil confiesa, con lágrimas
shot(274.01, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aLx: .5, aRx: .5, aLz: .4, aRz: .4 }); talk(emil, L.T, 274.01, 275.4, 'sad'); tears(emil, L.T); face(emil, 5.6, L, { dy: -.6, side: .8 }); lbl('FALSCHES GLAS', clamp((L.lt - .5) / .3), 'red', .17); }, [[.2, 'sniff', .6]]);
// 209 «Fünf Jahre lang konnte ich nicht lesen.» Mama entre la multitud se lleva la mano a la boca
shot(275.62, 'S', null, L => { fbSet({ c: fbp(20, 0, 18) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { headX: -.45, aRx: 2.3, aRe: 1.9, aRz: -.2 }); cara(mama, L.T, { expr: 'shock', mouth: 'o' }); for (let i = 0; i < 4; i++) kid(ELT[i + 2], FBX + 15 + i * 3.2, 19.5, L, i, 'stare', { face: V(FBX, 20, -12) });
  orb(L.k, fbp(20, 3.4, 17), null, [10, PI - .3, -.05, 42], [9, PI - .2, -.05, 40]); lbl('5 JAHRE', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'gasp_f', .8]]);
// 210 «Jetzt kann ich's. Ein bisschen.» Emil, sonrisa pequeña, con los dedos «un poquito»
shot(277.07, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aRx: 1.5, aRe: 1.2, aRz: -.2, aLz: .4 }); cara(emil, L.T, { expr: 'warm', mouth: L.lt < .7 ? 'talk' : 'smile' }); face(emil, 5.2, L, { dy: -.4 }); lbl('EIN BISSCHEN', clamp((L.lt - .8) / .3), 'tag', .17); }, [[.8, 'pling', .6]]);
// 211 «Vom Sprungturm klettert man nicht runter.» vértigo: mirada abajo desde la punta (el agua muy lejos)
shot(278.55, 'R', 'slow', L => { fbSet({ c: fbp(0, 0, -8) }); top(L); pose(emil, L, { headX: .6, aLz: .6, aRz: .6 }); fear(emil, L.T); cam([FBX + .6, 20, -14], [FBX + .4 * Math.sin(L.T * 3), 0, -3], lerp(56, 40, L.k)); DOF = 0; });
// 212 «So ist das Gesetz.» Leon asiente despacio desde abajo
shot(280.22, 'C', null, L => { fbSet({ c: fbp(0, 0, 17) }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.5 + Math.sin(L.T * 5) * .15 }); cara(leon, L.T, { expr: 'determined', mouth: 'flat' }); show(KOFFER, FBX + .6, 0, 16, 0, .8); face(leon, 5.4, L, { dy: -1.2 }); lbl('GESETZ', clamp((L.lt - .3) / .3), 'red', .17); }, [[.2, 'gavel', .6]]);
// 213 «Also hielt ich mir die Nase zu und sprang.» se tapa la nariz y salta
shot(281.17, 'W', null, L => { fbSet({ c: fbp(0, 0, -8) }); const k = clamp((L.lt - .6) / .9); put(emil, FBX, 16.1 + Math.sin(k * PI) * 1.2 - k * k * 17, -11 + k * 3, 0); pose(emil, L, { aRx: 2.2, aRe: 2.4, aRz: -.3, aLx: k > 0 ? 2.6 : .6, aLz: .4, lLx: k > 0 ? .4 : 0 }); cara(emil, L.T, { expr: 'determined', eyes: 'closed', mouth: 'flat' });
  cam([FBX + 14, 9, 2], [FBX, lerp(16.5, 7, L.k), -9], 46); }, [[.6, 'whoosh_down', .5], [.2, 'breath', .7]]);
// 214 «Es war der kleinste Platscher in der Geschichte des Freibads.» un chapuzón diminuto (tres gotitas)
shot(282.8, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, -8) }); splash(fbp(0, -.4, -8), L, 0, 6, .4); cam([FBX + 2, 2.2, -1], [FBX, -.2, -8], 40); lbl('PLATSCH', clamp((L.lt - .1) / .3), 'cyan', .2, .5, .7); }, [[0, 'water_bloop', 1]]);
// 215 (cont.) los niños miran, desconcertados
shot(284.0, 'S', null, L => { fbSet({ c: fbp(0, 0, 14) }); for (let i = 0; i < 6; i++) { const c = KIDS[i + 6]; put(c, FBX - 6 + i * 2.4, 0, 15.6 + (i % 2), PI); applyPose(c, { headX: .2 }); cara(c, L.T + i, { expr: 'confused', mouth: 'flat' }); } orb(L.k, fbp(0, 2.8, 16), null, [12, PI, .04, 44], [11, PI - .1, .04, 42]); }, [[.2, 'cricket', .6]]);
// 216 «Ich kam hoch wie ein Korken.» Emil sale disparado a la superficie
shot(285.02, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale, b = easeOut(clamp(L.lt / .4)); put(emil, FBX, -.45 - 2.7 * s - (1 - b) * 3 + Math.sin(L.T * 4) * .15, -8, 0); emil.blob.visible = false; pose(emil, L, { aLz: .5, aRz: .5 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); splash(fbp(0, -.3, -8), L, .3, 20, .6); face(emil, 6, L, { dy: -.6 }); }, [[.3, 'cork_pop', 1]]);
// 217 «Kein Rettungsgerät.» el manguito naranja brillando al sol
shot(286.29, 'C', null, L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale; put(emil, FBX, -.45 - 2.7 * s + Math.sin(L.T * 4) * .15, -8, .4); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); cara(emil, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[0].getWorldPosition(V(0, 0, 0)); cam([p.x - 1.2, p.y + 1.4, p.z + 3], [p.x, p.y, p.z], 36); }); lbl('KEIN RETTUNGSGERÄT', clamp((L.lt - .1) / .3), 'red', .2, .5, .85); }, [[.1, 'rubber_squeak', .6]]);
// 218 «Das hat den Schwimmflügeln nur keiner gesagt.» Emil flota feliz, guiño
shot(287.26, 'S', null, L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale; put(emil, FBX, -.45 - 2.7 * s + Math.sin(L.T * 3) * .2, -8, .3); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); cara(emil, L.T, { expr: 'happy', eyes: L.lt > .8 && L.lt < 1.2 ? 'wink' : 'happy', mouth: 'grin' });
  orb(L.k, fbp(0, .8, -8), null, [11, .2, .16, 42], [9.6, .3, .12, 40]); }, [[.2, 'water_slosh', .6]]);
// 219 «Die Hälfte der Kinder jubelte.» la mitad de los niños aplaude y salta
shot(288.98, 'W', null, L => { fbSet({ c: fbp(0, 0, 17) }); for (let i = 0; i < 12; i++) { const c = KIDS[i]; kid(c, FBX - 13 + i * 2.4, 16.5 + (i % 2) * 2, L, i, i < 6 ? 'cheer' : 'stare', { ry: PI }); }
  orb(L.k, fbp(0, 3, 17), null, [22, PI, .06, 46], [19, PI + .1, .05, 44]); lbl('HURRA!', clamp((L.lt - .1) / .3), 'gold', .17); }, [[.05, 'cheer', 1]]);
// 220 «Dann verstanden sie, was jetzt kommen würde.» las caras se les caen: ¡el colegio! (zoom lento)
shot(290.24, 'Z', 'slow', L => { fbSet({ c: fbp(0, 0, 17) }); for (let i = 0; i < 5; i++) { const c = KIDS[i + 2]; put(c, FBX - 4.8 + i * 2.4, 0, 16.6 + (i % 2) * .8, PI); applyPose(c, { aLx: .1, aRx: .1, headX: .1 }); cara(c, L.T + i, { expr: L.k > .3 ? 'shock' : 'happy', mouth: L.k > .3 ? 'o' : 'smile' }); }
  orb(L.k, fbp(0, 3, 17), null, [12, PI, .04, 44], [7, PI, .02, 40], easeIn); DOF = 0; lbl('SCHULE…', clamp((L.lt - 1.0) / .3), 'red', .2); });
// 221 «Fritzi ist fünf.» Fritzi en bañador, primer plano: 5
shot(292.08, 'C', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI); pose(fritzi, L, { aLx: .3, aRx: .3, headX: -.2 }); cara(fritzi, L.T, { expr: 'happy', mouth: 'open_smile' }); face(fritzi, 4.4, L, { dy: -.4 }); lbl('FRITZI', clamp((L.lt - .1) / .3), 'gold', .17); lbl('5', clamp((L.lt - .5) / .3), 'num', .25); }, [[.2, 'pop', .6]]);
// 222 «Sie hat noch nie einen Pullover gesehen.» Fritzi mira un jersey de lana (en manos de su padre) sin entender
shot(293.12, 'S', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI - .6); pose(fritzi, L, { headX: -.3, aRx: .8, aRe: 1.2 }); cara(fritzi, L.T, { expr: 'confused', mouth: 'o' });
  const p = ELT[3]; put(p, FBX + 6, 0, 14, .6); pose(p, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4 }); cara(p, L.T, { expr: 'happy', mouth: 'smile' }); POST.push(() => { const h = handW(p, 'L').lerp(handW(p, 'R'), .5); show(PULLI, h.x, h.y + .4, h.z, .6, 1); });
  orb(L.k, fbp(7.2, 3, 15.4), null, [10, PI - 1.3, .1, 42], [9, PI - 1.2, .08, 40]); lbl('PULLOVER?', clamp((L.lt - .4) / .3), 'q', .2); }, [[.3, 'hmm', .7]]);
// 223 «Sie rief: „Mach's nicht, Stubenhocker!“» Fritzi grita con las manos alrededor de la boca
shot(294.69, 'C', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI); pose(fritzi, L, { aLx: 2.2, aRx: 2.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8, headX: -.3 }); talk(fritzi, L.T, 295.3, 296.4, 'shout');
  face(fritzi, 4.6, L, { dy: -.4 }); lbl('MACH\'S NICHT!', clamp((L.lt - .6) / .25), 'red', .17); }, [[.6, 'scream_girl', .5]]);
// 224 «Meiner Mama fiel die erste Tasse Kaffee runter,» la taza cae a cámara lenta
shot(296.35, 'W', null, L => { fbSet({ c: fbp(20, 0, 17) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { aRx: .9, aRe: .8, aLx: 2.0, aLe: 2.0, headX: -.3 }); cara(mama, L.T, { expr: 'shock', mouth: 'o' });
  const k = clamp(L.lt / 1.5); POST.push(() => { const h = handW(mama); show(TASSE, h.x, lerp(h.y, .3, k * k), h.z + k * .5, 0, .9); TASSE.rotation.z = k * 2.4; }); cam([FBX + 16.4, 3.4, 9.6], [FBX + 20, 2.0, 16.4], 46); }, [[.1, 'whoosh_soft', .4]]);
// 225 «die sie je ausgetrunken hätte.» se rompe en el suelo; Mama sonríe con lágrimas
shot(297.9, 'C', 'punch', L => { fbSet({ c: fbp(20, 0, 17) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3 }); cara(mama, L.T, { expr: 'happy', eyes: 'cry', mouth: 'smile' }); tears(mama, L.T);
  splash(fbp(20, .2, 15.6), L, 0, 14, .3); face(mama, 5.6, L, { dy: -.6 }); }, [[0, 'porcelain_break', 1]]);
// 226 «Und Leon packte sein Handtuch wieder aus.» Leon despliega la toalla al sol
shot(299.84, 'S', null, L => { fbSet({ c: fbp(-1, 0, 16) }); put(leon, FBX - 1, 0, 15.6, PI * .8); pose(leon, L, { aLx: 1.4, aRx: 1.4, aLe: .2, aRe: .2, aLz: .4, aRz: .4 }); grin(leon, L.T); POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(TUCH, h.x, h.y - .4, h.z, PI * .8, 1); TUCH.rotation.x = PI / 2; TUCH.scale.set(lerp(.5, 1.2, L.k), 1, 1); });
  orb(L.k, fbp(-1, 3, 15.6), null, [12, PI * .8 + .1, .06, 44], [10.5, PI * .8, .05, 42]); }, [[.2, 'cloth', .9]]);
// 227 «Er schaute mich lange an.» Leon mira hacia el agua, serio
shot(301.47, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { headX: .2 }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); face(leon, 5.6, L, { dy: -.6 }); }, [[.2, 'water_slosh', .3]]);
// 228 «„Fünf Jahre, Stubenhocker.“» Leon con media sonrisa
shot(302.5, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { aRx: .6, aRe: 1.2 }); talk(leon, L.T, 302.5, 303.7, 'smug'); face(leon, 5, L, { dy: -.6, side: .6 }); lbl('5 JAHRE', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'pling', .4]]);
// 229 «„Ich weiß.“» Emil en el agua se ríe
shot(303.88, 'C', null, L => { fbSet({ c: fbp(0, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - .4, -.45 - 2.7 * s + Math.sin(L.T * 3) * .15, 9.4, 0); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); laughF(emil, L.T); face(emil, 5.2, L, { dy: -.6 }); }, [[.1, 'laugh_m', .6]]);
// 230 «„Gut, dass ich das Buch hatte.“» Leon levanta el libro y guiña
shot(304.48, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { aRx: 2.0, aRe: .9 }); POST.push(() => { const h = handW(leon); show(BUCH, h.x, h.y + .9, h.z, PI, .8); }); cara(leon, L.T, { expr: 'smug', eyes: L.lt > .5 ? 'wink' : undefined, mouth: 'grin' }); face(leon, 5.4, L, { dy: -.4 }); }, [[.5, 'pling', .6]]);
// 231 «Am ersten September stand ich als Erster in der Schlange.» la cola, Emil delante con su fiambrera: 1. SEPTEMBER
shot(305.62, 'W', null, L => { sgSet(0, 0); put(emil, SGX - .4, 0, -.6, PI); pose(emil, L, { aRx: .4 }); cara(emil, L.T, { expr: 'determined', mouth: 'smile' }); POST.push(() => { const h = handW(emil); show(BROT, h.x, h.y - .5, h.z, 0, .5); }); queue(L, 14, 2.4, 0, { x: -.4, gap: 2.4 });
  orb(L.k, sgp(-.4, 3, 6), null, [26, -1.1, .3, 46], [23, -1.0, .26, 44]); lbl('1. SEPTEMBER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.1, 'kids_chatter', .6]]);
// 232 (cont.) Emil detrás de la toalla de rayas (cabina): se mete
shot(306.65, 'S', null, L => { sgSet(0, 0); walk(emil, L, SGX + 8, -1, PI / 2 + .3, 2.2, 0, 'determined'); orb(L.k, sgp(10, 3.4, -2), null, [14, .3, .1, 44], [12, .2, .08, 42]); }, [[.1, 'cloth', .7]]);
// 233 «Zwei leere Gläser.» los dos tarros vacíos
shot(307.68, 'C', null, L => { sgSet(0, 0); cam([SGX, 5.2, lerp(9, 8, L.k)], [SGX, 3.8, -4], 46); lbl('0', clamp((L.lt - .2) / .3), 'num', .17, .3); lbl('0', clamp((L.lt - .3) / .3), 'num', .17, .7); }, [[.2, 'glass_rattle', .4]]);
// 234 «Ich las beide. Laut.» Emil lee en voz alta señalando las etiquetas
shot(308.9, 'C', null, L => { sgSet(0, 0); put(emil, SGX, 0, -.6, PI); pose(emil, L, { aRx: 1.5, aRe: .2, aRz: Math.sin(L.T * 3) * .5 }); talk(emil, L.T, 308.9, 310, 'determined');
  POST.push(() => { const h = hp(emil); cam([h.x + 1.4, h.y + .6, h.z - 6.4], [h.x, h.y - .4, h.z], 40); }); }, [[.2, 'whisper', .4]]);
// 235 «Zweimal.» 2×
shot(309.8, 'C', 'punch', L => { sgSet(0, 0); put(emil, SGX, 0, -.6, PI); pose(emil, L, { aRx: 2.4, aRe: .4, aRz: -.2 }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); orb(L.k, sgp(0, 3, -.6), null, [7, PI + .6, .1, 42], [6.4, PI + .5, .08, 40]); lbl('2×', clamp(L.lt / .2), 'num', .2); }, [[0, 'pop', .7]]);
// 236 «Dann warf ich meinen Stein ins richtige.» la piedra cae en BEREIT, cámara lenta
shot(310.68, 'C', null, L => { sgSet(0, 0); const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 3.0, -4), L, .2, .7); SG.JR.set(L.lt > .9 ? 1 / 120 : 0); cam([SGX + 2.8, 5.3, 2.6], [SGX + 2.6, 4.4, -4], 34); lbl('BEREIT ✓', clamp((L.lt - .9) / .3), 'green', .17); }, [[.9, 'pebble_drop', 1]]);
// 237 «Hundertsechsundneunzig Kinder kamen nach mir.» la cola larguísima: 196
shot(311.88, 'W', null, L => { sgSet(0, .3); queue(L, 30, .6, 0, { gap: 2.2 }); orb(L.k, sgp(0, 3, 22), null, [44, -1.25, .3, 50], [40, -1.15, .26, 48]); lbl('196', clamp((L.lt - .2) / .3), 'num', .17); }, [[.1, 'kids_chatter', .8]]);
// 238 (cont.) uno tras otro echan la piedra en BEREIT
shot(312.9, 'C', null, L => { sgSet(0, .4); voter(KIDS[5], 'R', L, 1, .35); queue(L, 6, 2.4, 6, { x: 2.6 }); orb(L.k, sgp(2.4, 4, -2), null, [10, -1.2, .14, 42], [9, -1.1, .12, 40]); }, [[.35, 'pebble_drop', .9]]);
// 239 «Und jedes einzelne schaute auf das linke Glas.» los niños miran de reojo el tarro de la izquierda
shot(314.1, 'S', null, L => { sgSet(0, .5); for (let i = 0; i < 4; i++) { const c = KIDS[i + 12]; put(c, SGX + 1 + i * 1.6, 0, -.2 - i * .1, PI - .6); applyPose(c, { headY: .7, headX: -.15 }); cara(c, L.T + i, { expr: 'sus', eyes: 'side_l', mouth: 'flat' }); }
  cam([SGX + 2.6, 5.6, -7.0], [SGX + 3.4, 3.4, -.4], 42); }, [[.2, 'tension_str', .5]]);
// 240 «Keiner tat es.» otra piedra a BEREIT
shot(315.76, 'C', null, L => { sgSet(0, .7); voter(KIDS[20], 'R', L, 2, .3); orb(L.k, sgp(2.4, 4, -2), null, [9, -.6, .14, 42], [8, -.5, .12, 40]); }, [[.3, 'pebble_drop', .9]]);
// 241 «Alle wollten, dass es ein unbekanntes Kind gibt.» la estatua con niños dejando flores
shot(316.69, 'W', null, L => { stSet(); for (let i = 0; i < 5; i++) { const a = -.9 + i * .45, c = KIDS[i + 22]; kid(c, STX + Math.sin(a) * 6.4, Math.cos(a) * 6.4, L, i, 'idle', { ry: a + PI, expr: 'warm' }); } orb(L.k, stp(0, 5, 0), null, [22, .3, .1, 46], [19, .2, .08, 44]); }, [[.2, 'birds', .5]]);
// 242 «Aber keiner wollte es sein.» los niños se dan la vuelta y se van
shot(318.78, 'S', null, L => { stSet(); for (let i = 0; i < 5; i++) { const c = KIDS[i + 22]; walk(c, L, STX - 6 + i * 3, 5, (i - 2) * .3, 2.2, i, 'neutral'); } orb(L.k, stp(0, 5, 0), null, [20, .0, .1, 46], [18, .1, .08, 44]); }, [[.1, 'steps', .7]]);
// 243 «Bereit: hundertsiebenundneunzig.» el tarro BEREIT lleno hasta arriba: 197
shot(319.74, 'Z', 'punch', L => { sgSet(0, 1); orb(L.k, sgp(2.6, 4.4, -4), null, [9, -.15, .12, 38], [8, -.1, .1, 38]); lbl('BEREIT', clamp(L.lt / .2), 'green', .17); lbl('197', clamp((L.lt - .4) / .3), 'num', .25); }, [[0, 'cash_reg', .7], [.4, 'ding_reveal', .8]]);
// 244 «Nicht bereit: keiner.» el tarro NICHT BEREIT vacío: 0
shot(321.33, 'C', 'punch', L => { sgSet(0, 1); orb(L.k, sgp(-2.6, 4.4, -4), null, [9, .15, .12, 38], [8, .1, .1, 38]); lbl('NICHT BEREIT', clamp(L.lt / .2), 'red', .17, .5, .85); lbl('0', clamp((L.lt - .3) / .3), 'num', .25); }, [[0, 'boing', .6]]);
// 245 «Auf der Tafel am Tor stand:» la pizarra, un niño escribe con tiza
shot(322.18, 'S', null, L => { sgSet(0, 1); SG.PZ.write('MORGEN', ''); put(KIDS[9], SGX - 9.2, 0, -3.4, PI + .35); pose(KIDS[9], L, { aRx: 2.3, aRe: .3, aRz: Math.sin(L.T * 9) * .2 }); cara(KIDS[9], L.T, { expr: 'happy', mouth: 'smile' }); cam([SGX - 4.6, 5.4, 1.2], [SGX - 9.4, 5.0, -6.2], 42); }, [[.2, 'chalk', 1]]);
// 246 «„Morgen beginnt die Schule.“» la pizarra: MORGEN BEGINNT DIE SCHULE; los niños saltan, confeti
shot(323.63, 'F', 'punch', L => { sgSet(0, 1); SG.PZ.write('MORGEN', 'SCHULE!'); for (let i = 0; i < 8; i++) kid(KIDS[(i * 3) % 34], SGX - 12 + i * 3, 3 + (i % 2) * 2.4, L, i, 'cheer', { ry: 0 }); confetti(sgp(-6, 5, 0), L.t0, L.T, 80);
  orb(L.k, sgp(-6, 4.6, -3), null, [22, .3, .12, 46], [19, .25, .1, 44]); }, [[0, 'cheer', 1], [.2, 'party_horn', .8]]);
// 247 «Dann zog die erste Wolke seit fünf Jahren vor die Sonne.» una sombra cubre el pueblo; todos miran arriba
shot(324.97, 'W', null, L => { stSet(); sun.intensity *= lerp(1, .25, easeInOut(L.k)); hemi.intensity *= lerp(1, .7, L.k); for (let i = 0; i < 8; i++) { const c = KIDS[i + 4]; kid(c, STX - 10 + i * 2.8, 10 + (i % 2) * 2, L, i, 'stare', { face: V(STX, 60, -100) }); applyPose(c, { headX: -.55 }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  orb(L.k, stp(0, 4, 10), null, [20, .0, .05, 46], [18, .0, .04, 44]); lbl('WOLKE', clamp((L.lt - .5) / .3), 'tag', .17); }, [[.1, 'wind_rise', .8]]);
// 248 (cont.) la nube cruza delante del sol (cielo)
shot(326.2, 'S', null, L => { stSet(); sun.intensity *= .3; cam([STX, 3, 20], [STX - 20 + L.k * 20, 80, -150], 50); }, [[.2, 'thunder_far', .4]]);
// 249 «Und jeder Baum in der Stadt ließ auf einmal seine Blätter los.» lluvia de hojas sobre la plaza
shot(327.37, 'F', null, L => { stSet(); leafFall(stp(0, 0, 8), L, 0, 160, 28); LEAVES.forEach(l => l.scale.setScalar(lerp(1, .55, clamp(L.lt / 1)))); for (let i = 0; i < 6; i++) kid(KIDS[i + 12], STX - 8 + i * 3.2, 10, L, i, 'cheer', { ry: 0 });
  orb(L.k, stp(0, 5, 8), null, [22, .2, .08, 46], [19, .1, .06, 44]); }, [[.05, 'leaves', 1], [.3, 'wind_trees', .8]]);
// 250 (cont.) hojas cayendo sobre el Schultor y la escuela
shot(328.5, 'C', null, L => { sgSet(0, 1); leafFall(sgp(0, 0, -6), L, -1, 160, 30); LEAVES.forEach(l => l.scale.setScalar(.55)); orb(L.k, sgp(0, 6, -14), null, [30, .1, .1, 48], [27, .0, .08, 46]); }, [[.1, 'leaves', .8]]);
// 251 «Es gibt dreißig Stühle, und alle schauen in dieselbe Richtung.» el aula de verdad, llena de niños sentados
shot(329.6, 'I', null, L => { use('KL'); inside(1.05, 50, 'school'); KL.SEATS.slice(0, 24).forEach(([x, z], i) => { if (i === 7) return; const c = KIDS[i]; sit(c, KLX + x, 2.25, z, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2, headX: Math.sin(L.T + i) * .1 }); cara(c, L.T + i, { expr: 'happy', mouth: 'smile' }); });
  cam([KLX + lerp(-6, 6, L.k), 9, -14.5], [KLX, 2.6, 4], 50); lbl('30', clamp((L.lt - .2) / .3), 'num', .17); }, [[.2, 'classroom', .8]]);
// 252 (cont.) la fila de sillas, todas mirando a la pizarra
shot(330.9, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); KL.SEATS.slice(0, 24).forEach(([x, z], i) => { if (i === 7) return; const c = KIDS[i]; sit(c, KLX + x, 2.25, z, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }); cara(c, L.T + i, { expr: 'happy', mouth: 'smile' }); });
  cam([KLX - 21, 6, lerp(14, 10, L.k)], [KLX + 6, 3, -12], 46); }, [[.2, 'chair_roll', .5]]);
// 253 «Es gibt einen Tisch mit meinem Namen drauf.» Emil sentado ante su tarjeta EMIL
shot(332.22, 'C', null, L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -2.8 + 2.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); emil.props.hat.visible = true; cara(emil, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  cam([KLX + .6, 7.4, -5.6], [KLX - 3, 3.4, -1.0], 40); }, [[.2, 'ding_soft', .7]]);
// 254 «Und ich kann ihn lesen.» E-M-I-L: sonrisa enorme
shot(333.89, 'C', 'punch', L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, aLe: .3, aRe: .3 }); laughF(emil, L.T); POST.push(() => { const h = hp(emil); cam([h.x + 3.2, h.y + 2.6, h.z - 4.2], [h.x, h.y - .2, h.z], 40); }); lbl('EMIL', clamp(L.lt / .2), 'gold', .17); }, [[0, 'sparkle', .8]]);
// 255 «Leon brachte sein Buch selbst zum Rückgabeschlitz.» Leon en el pasillo mete el libro en el buzón
shot(334.87, 'W', null, L => { use('FL'); inside(1, 50, 'school'); put(leon, FLX - 4, 0, -6.2, PI); const k = clamp(L.lt / 1.6); pose(leon, L, { aRx: lerp(1.2, 1.8, k), aRe: .3, aLx: .3 }); grin(leon, L.T); POST.push(() => { const h = handW(leon); show(BUCH, lerp(h.x, FLX - 4, k), lerp(h.y + .6, 5.7, k), lerp(h.z, -8.6, k * k), 0, .6); BUCH.rotation.x = -PI / 2 * k; });
  orb(L.k, V(FLX - 4, 4.6, -6.5), null, [11, .7, .06, 42], [9.6, .6, .05, 40]); }, [[.2, 'steps', .5]]);
// 256 (cont.) el libro desaparece en la ranura RÜCKGABE: plof
shot(336.1, 'C', 'punch', L => { use('FL'); inside(1, 50, 'school'); const k = clamp(L.lt / .6); show(BUCH, FLX - 4, 5.7, lerp(-7.4, -9.4, k), 0, .6); BUCH.rotation.x = -PI / 2; cam([FLX - 3.4, 6.4, -3.2], [FLX - 4, 5.6, -8.6], 36); }, [[.4, 'book_thud', 1]]);
// 257 «Die Bibliothekarin rechnete die Strafe aus:» la bibliotecaria con una calculadora enorme
shot(337.19, 'S', null, L => { use('FL'); inside(1, 50, 'school'); put(biblio, FLX + 9, 0, -4.6, 0); pose(biblio, L, { aLx: 1.2, aRx: 1.0 + Math.sin(L.T * 14) * .2, aLe: 1.2, aRe: 1.2, headX: .3 }); cara(biblio, L.T, { expr: 'determined', eyes: 'down', mouth: 'flat' });
  orb(L.k, V(FLX + 9, 4.4, -4.6), null, [9, .2, .1, 42], [8, .1, .08, 40]); }, [[.1, 'calculator', .9]]);
// 258 «hundertsiebenundachtzig Euro.» el papel MAHNUNG 187 €
shot(338.93, 'Z', 'punch', L => { use('FL'); inside(1, 50, 'school'); show(GELD, FLX + 9, 4.6, -1.4, 0, 1.6); cam([FLX + 9, 4.8, 2], [FLX + 9, 4.6, -1.4], 36); lbl('187 €', clamp((L.lt - .2) / .3), 'red', .2); }, [[.1, 'cash_reg', 1]]);
// 259 «Dann musste sie sich hinlegen.» la bibliotecaria se desmaya tumbada detrás del mostrador
shot(340.76, 'S', null, L => { use('FL'); inside(1, 50, 'school'); const k = easeIn(clamp(L.lt / .5)); put(biblio, FLX + 9, 0, -5, 0); biblio.root.rotation.order = 'YXZ'; biblio.root.rotation.set(-PI / 2 * k, 0, 0); cara(biblio, L.T, { expr: 'tired', eyes: 'closed', mouth: 'o' }); biblio.blob.visible = false;
  orb(L.k, V(FLX + 9, 1.5, -6.5), null, [11, PI + .4, .75, 44], [10, PI + .3, .7, 42]); }, [[.4, 'thud', .8]]);
// 260 «Herr Kühne hat bezahlt.» Kühne pone billetes sobre el mostrador
shot(341.91, 'C', null, L => { use('FL'); inside(1, 50, 'school'); put(kuehne, FLX + 8, 0, 0, PI); pose(kuehne, L, { aRx: 1.4, aRe: .5, lean: .1 }); grin(kuehne, L.T); show(GELD, FLX + 8.6, 4.3, -1.8, 0, 1); GELD.rotation.x = -PI / 2;
  orb(L.k, V(FLX + 8, 4.4, -.6), null, [12, -.6, .14, 44], [11, -.5, .12, 42]); lbl('BEZAHLT', clamp((L.lt - .3) / .3), 'green', .17); }, [[.2, 'coins', .9]]);
// 261 «Er meinte, das sei das Mindeste.» Kühne, humilde, se quita el gorro
shot(342.94, 'C', null, L => { use('FL'); inside(1, 50, 'school'); put(kuehne, FLX + 8, 0, 0, PI + .5); pose(kuehne, L, { aRx: 2.6, aRe: 1.2, headX: .2 }); cara(kuehne, L.T, { expr: 'warm', eyes: 'happy', mouth: 'smile' }); face(kuehne, 5.4, L, { dy: -.4 }); }, [[.2, 'aww', .5]]);
// 262 «Leon bekam das zweite Buch:» Leon recibe el segundo libro, feliz
shot(344.38, 'W', null, L => { use('FL'); inside(1, 50, 'school'); put(leon, FLX + 6, 0, -1, -.6); pose(leon, L, { aLx: 2.0, aRx: 2.0, aLe: .8, aRe: .8 }); laughF(leon, L.T); POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(BUCH2, h.x, h.y + .9, h.z, -.6, .8); });
  orb(L.k, V(FLX + 6, 4, -1), null, [10, -.6, .1, 42], [9, -.5, .08, 40]); }, [[.2, 'sparkle', .8]]);
// 263 «„Noch mehr Tiere im Winter“.» la portada del segundo libro
shot(345.8, 'C', null, L => { use('FL'); inside(1, 50, 'school'); show(BUCH2, FLX + 6, 5, -1, 0, 1.4); cam([FLX + 6.2, 5.3, 3.4], [FLX + 6, 5, -1], 34); lbl('NOCH MEHR TIERE IM WINTER', clamp((L.lt - .2) / .3), 'cyan', .17, .5, .75); }, [[.2, 'ding_soft', .7]]);
// 264 «Und ich trage immer noch meine Schwimmflügel.» Emil en clase con los manguitos
shot(346.98, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); POST.push(() => { const h = hp(emil); cam([h.x + 3.4, h.y + 2.8, h.z - 4.6], [h.x, h.y - .4, h.z], 42); }); }, [[.2, 'rubber_squeak', .5]]);
// 265 «Da passen super Stifte rein.» lápices metidos en los manguitos
shot(348.44, 'C', 'punch', L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); grin(emil, L.T); POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[1].getWorldPosition(V(0, 0, 0)); STIFTE.forEach((s, i) => { s.visible = true; s.position.copy(p).add(V(-.4 + i * .25, .6, .2 - i * .1)); s.rotation.set(0, 0, -.3 + i * .2); }); cam([p.x + 2.4, p.y + 1, p.z - 2.6], [p.x, p.y + .3, p.z], 36); }); }, [[0, 'pop', .6]]);
// 266 «Geh zurück zum allerersten Bild.» rebobinado: vuelve la primera imagen (con efecto de cinta)
shot(349.57, 'R', null, L => { sgSet(.18, .55); queue(L, 9, 2.6, 2, { x: -3.2 }); voter(KIDS[0], 'R', { ...L, lt: .1 }, 0, .55); orb(0, sgp(1.4, 4.4, -3), null, [26, .05, .2, 46], [26, .05, .2, 46]); grade.uniforms.sepia.value = .25;
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(255,255,255,.08)'; for (let y = (L.T * 900) % 40; y < H; y += 40) c.fillRect(0, y, W, 3); c.font = `700 90px ${FONT}`; c.fillStyle = '#ffffff'; c.strokeStyle = '#000'; c.lineWidth = 14; c.textAlign = 'left'; c.strokeText('◀◀', 70, 220); c.fillText('◀◀', 70, 220); c.restore(); }); }, [[0, 'rewind', 1]]);
// 267 «Schau auf das linke Glas.» zoom al tarro de la izquierda en esa primera imagen
shot(351.12, 'Z', null, L => { sgSet(.18, .55); orb(L.k, sgp(-2.6, 4.4, -4), null, [16, .05, .12, 40], [7, .02, .08, 36], easeInOut); }, [[.1, 'zoom_in', .7]]);
// 268 «Du konntest es lesen. Ich nicht.» la etiqueta NICHT BEREIT, nítida
shot(352.29, 'C', 'slow', L => { sgSet(.18, .55); cam([SGX - 2.6, 4.5, lerp(3.2, 2.0, L.k)], [SGX - 2.6, 4.45, -4], 32); DOF = 0; });
// 269 «Jetzt ist Dezember.» el Schultor nevado, nieve cayendo
shot(353.67, 'B', null, L => { sgSet(.0, .0); winter(); SG.SN.visible = true; SG.PZ.write('DEZEMBER', ''); orb(L.k, sgp(0, 5, -4), null, [26, .2, .12, 46], [22, .1, .1, 44]); lbl('DEZEMBER', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'wind', .7], [.1, 'snow_steps', .3]]);
// 270 «Seit fünf Wochen sind Winterferien.» la pizarra: WINTERFERIEN · WOCHE 5
shot(354.76, 'S', null, L => { sgSet(.0, .0); winter(); SG.SN.visible = true; SG.PZ.write('WINTER', 'WOCHE 5'); cam([SGX - 7.6, 5.6, lerp(1.4, .2, L.k)], [SGX - 9.4, 5.2, -6.2], 38); lbl('5 WOCHEN', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.3, 'chalk', .8]]);
// 271 «Und irgendjemand stimmt immer wieder mit Nicht bereit.» el tarro NICHT BEREIT en la nieve, con una sola piedra; zoom lento
shot(356.22, 'Z', 'slow', L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; cam([SGX - 2.6 + .2, lerp(5.0, 4.3, L.k), lerp(6.6, 2.4, easeIn(L.k))], [SGX - 2.6, 3.4, -4], 36); DOF = 0; });
// 272 «Ich bin's nicht.» Emil con bufanda y manguitos niega con la cabeza
shot(358.65, 'C', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(emil, SGX - 1, 0, 2, .2); pose(emil, L, { headY: Math.sin(L.T * 12) * .4 }); show(SCHAL, 0, 0, 0); attach(SCHAL, emil.neck, [0, .1, 0]); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); face(emil, 5.4, L, { dy: -.4 }); }, [[.1, 'snow_crunch', .5]]);
// 273 «Ich habe zweimal nachgeschaut.» Emil señala los dos tarros, uno y otro
shot(359.32, 'C', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(emil, SGX, 0, -.4, PI); attach(SCHAL, emil.neck, [0, .1, 0]); pose(emil, L, { aRx: 1.6, aRe: .1, aRz: L.lt < .6 ? .5 : -.5, headY: L.lt < .6 ? .5 : -.5 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  cam([SGX + 4.4, 5.0, -2.8], [SGX, 3.4, -.8], 44); lbl('2×', clamp((L.lt - .3) / .3), 'num', .17); }, [[.2, 'tick', .5], [.7, 'tick', .5]]);
// 274 «Leon sagt, er hat noch nie Schnee gesehen.» Leon con la corona nevada, boca abierta, atrapando copos
shot(360.53, 'F', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(leon, SGX + 3, 0, 4, -.3); pose(leon, L, { headX: -.45, aLx: 1.3, aRx: 1.3, aLz: .4, aRz: .4, aLe: .4, aRe: .4 }); cara(leon, L.T, { expr: 'shock', eyes: 'up', mouth: 'open_smile' }); attach(SCHAL2, leon.neck, [0, .1, 0]);
  face(leon, 5.4, L, { dy: -.2 }); }, [[.2, 'wonder', .8]]);
// 275 «Er schaut ihn sich immer noch an.» los dos en la nieve, de espaldas, mirando caer los copos; la cámara se aleja
shot(362.23, 'B', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(leon, SGX + 1.5, 0, 6, PI + .2); put(emil, SGX - 1.5, 0, 6, PI - .2); attach(SCHAL, emil.neck, [0, .1, 0]); attach(SCHAL2, leon.neck, [0, .1, 0]);
  pose(leon, L, { headX: -.5 }); pose(emil, L, { headX: -.3 }); orb(L.k, sgp(0, 3, 6), null, [10, .0, .15, 44], [22, .05, .25, 46], easeOut); }, [[.2, 'lullaby', .4]]);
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
// 1: el Schultor: Emil (sombrero, manguitos) entre los dos tarros, con su piedra en alto, la cola de niños; círculo en el tarro NICHT BEREIT. «IN DIESER STADT · 5 JAHRE SOMMER»
// 2: el Freibad: Emil en la punta del Sprungturm, la ciudad entera mirando, Leon con la corona abajo. «IN DIESER STADT · DER STUBENHOCKER»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { sgSet(.06, .75); put(emil, SGX, 0, 1.2, 0); actuar(emil, 0, [[0, { aRx: 2.7, aRz: .15, aRe: .2, aLx: .4, aLz: .5, lean: -.05 }]], { T }); cara(emil, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    POST.push(() => { const h = handW(emil); show(STEINE[0], h.x, h.y + .5, h.z, 0, 1.6); });
    for (let i = 0; i < 6; i++) { const c = KIDS[i * 5 % 34]; kid(c, SGX + (i % 2 ? 1 : -1) * (3.6 + (i >> 1) * 1.6), 3.2 + (i >> 1) * 1.4, L, i, i % 3 ? 'point' : 'shock', { face: V(SGX, 3, 1) }); }
    cam([SGX + .4, 5.8, 21], [SGX, 4.2, -1], 48); sh(V(SGX, 0, -2), 34);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('5 JAHRE SOMMER', W / 2, H * .222, 108, 'Titan', ['#ffe680', '#ffc81a', '#ff7a1a'], '#3a1000', 26, .02);
    ringAt(sgp(-2.6, 4.2, -4), 125);
    tagBox('…weil einer nicht bereit ist', W / 2, H * .862, 54, '#e8202a', '#ffffff', -.02);
  } else { fbSet(); put(emil, FBX, 16.1, -10.4, 0); actuar(emil, 0, [[0, { aRx: 2.3, aRe: 2.4, aRz: -.3, aLx: .6, aLz: .7 }]], { T }); cara(emil, T, { expr: 'determined', eyes: 'closed', mouth: 'flat', noBlink: 1 });
    for (let i = 0; i < 12; i++) { const c = i < 10 ? KIDS[i * 3 % 34] : ELT[i]; kid(c, FBX - 12.5 + (i % 6) * 5, 14.2 + (i >= 6 ? 2.2 : 0), L, i, i % 2 ? 'point' : 'shock', { face: V(FBX, 16, -10) }); applyPose(c, { headX: -.5, aRx: i % 2 ? 2.6 : .9, aRe: .1 }); }
    put(leon, FBX + 1, 0, 12.6, PI); applyPose(leon, { headX: -.6 }); cara(leon, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    cam([FBX + 4, 3.4, 30], [FBX + .6, 14.6, -9], 50); sh(V(FBX, 0, 0), 50);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('DER STUBENHOCKER', W / 2, H * .222, 100, 'Titan', ['#bff4ff', '#2ad8ff', '#1a6ad8'], '#02102a', 26, .02);
    tagBox('…muss springen', W / 2, H * .862, 60, '#ffc81a', '#1a1200', .02); } };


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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .4); SNOWF.update(T, ctr, 'nieve', SNOWK);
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
window.DBG = { emil, leon, SG, FB, ST, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
