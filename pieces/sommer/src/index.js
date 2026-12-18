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
const DUR = 122.5, U = W / 720;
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
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0;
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
// ===== A: gancho y mundo (0 – 59,4 s) =====
// 1 «In dieser Stadt hören die Sommerferien…»: cola de niños ante el Schultor, una niña echa su piedra; la pizarra dice SOMMER · JAHR 5. Golpe de zoom.
shot(0, 'C', null, L => { sgSet(.18, .55); queue(L, 9, 2.6, 2, { x: -3.2, mode: i => ['talk', 'idle', 'wave', 'idle'][i % 4] });
  voter(KIDS[0], 'R', L, 0, .55, { expr: 'happy' }); kid(KIDS[1], SGX + 8, 1, L, 1, 'point', { ry: -1.2 });
  orb(L.k, sgp(1.4, 4.4, -3), sgp(1.6, 4.6, -3.4), [26, .05, .2, 46], [18, .02, .16, 44]); }, [[.55, 'pebble_drop', 1], [.1, 'kids_chatter', .6]]);
// 2 «…erst auf, wenn jedes Kind bereit ist,» piscina llena, Leon salta en bomba
shot(1.24, 'Z', null, L => { fbSet(); poolLife(L, 12, 4, { edge: 6 }); const k = clamp(L.lt / .9); put(leon, FBX + 0, lerp(16.1, -1.5, k * k), lerp(-9.5, -7, k), 0); pose(leon, L, { aLx: 2.2, aRx: 2.2, lLx: 1.4, lRx: 1.4, lLk: 1.6, lRk: 1.6, crouch: .3 }); laughF(leon, L.T);
  splash(fbp(0, -.4, -7), L, .85, 50, 1.2); orb(L.k, fbp(0, 5, -4), null, [34, .55, .14, 50], [30, .5, .1, 48]); }, [[.85, 'splash', 1], [.2, 'kids_laugh', .7]]);
// 3 «wieder in die Schule» la verja cerrada con cadena, dos niños con la cara pegada a los barrotes
shot(2.45, 'W', null, L => { sgSet(.18, .55); for (const [c, x, i] of [[KIDS[6], -1.3, 0], [KIDS[7], 1.4, 1]]) { put(c, SGX + x, 0, -6.6, PI); pose(c, L, { aLx: 2.0, aRx: 2.0, aLz: .3, aRz: -.3, aLe: .8, aRe: .8, headX: -.1 }); cara(c, L.T + i, { expr: 'sad', mouth: 'flat' }); }
  cam([SGX + lerp(.8, .2, L.k), 3.3, lerp(-14, -12.6, L.k)], [SGX, 3.1, -6.6], 40); }, [[.1, 'chain_rattle', 1]]);
// 4 «zu gehen.» niños sentados en el bordillo frente al colegio, aburridos (calor)
shot(3.42, 'S', null, L => { sgSet(.18, .55); for (let i = 0; i < 4; i++) { const c = KIDS[8 + i]; sit(c, SGX - 4.5 + i * 3, 1.1, 6, PI * 0 + (i - 1.5) * .12, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: .25 }); cara(c, L.T + i, { expr: 'tired', mouth: 'flat' }); sweat(KIDS[9], L.T, 2); }
  orb(L.k, sgp(0, 2.6, 6), null, [15, -.1, .08, 44], [13, .05, .06, 42]); }, [[.1, 'sigh_kid', .8]]);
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
  orb(L.k, stp(-21, 5.2, 24.4), null, [19, 1.15, .08, 46], [16, 1.05, .06, 44]); lbl('3 HÄUSER', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'cash_reg', 1], [.6, 'coins', .7]]);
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
  cam([SGX + lerp(2.4, 1.8, L.k), 5.2, -7.4], [SGX + 1.6, 3.6, -1], 42); lbl('NACHMACHEN', clamp((L.lt - .6) / .3), 'tag', .17); }, [[.55, 'pebble_drop', 1]]);
// 20 «Die Bäume halten seit fünf Jahren» un árbol enorme y cargado en la plaza, cámara sube por el tronco
shot(24.14, 'W', null, L => { stSet({ c: stp(-50, 0, 0) }); cam([STX - 50 + 7, lerp(3, 9, easeInOut(L.k)), 14], [STX - 50, lerp(6, 10, L.k), 0], 50); }, [[.1, 'leaves', .9]]);
// 21 «ihre Blätter fest.» primer plano de la copa: las hojas tiemblan pero no caen
shot(25.2, 'Z', null, L => { stSet({ c: stp(-50, 0, 0) }); const cr = LEAVES[0]; cam([STX - 46, 12, 9], [STX - 50, 10, 0], 34); for (const l of LEAVES) l.rotation.z = Math.sin(L.T * 14) * .015; }, [[.1, 'wind_trees', .8]]);
// 22 «Sie sehen müde aus.» contrapicado del árbol, la copa se hunde despacio (cansada)
shot(26.36, 'S', null, L => { stSet({ c: stp(-50, 0, 0) }); for (const l of LEAVES) { l.scale.y = lerp(1, .9, L.k); l.position.y = lerp(9, 8.2, L.k); } cam([STX - 44, 1.5, 10], [STX - 50, 9.5, 0], 46); }, [[.2, 'yawn_low', .8]]);
// 23 «Im Kalender der Eltern» la cocina: un padre tacha el día en el calendario
shot(27.32, 'R', null, L => { use('KU'); inside(1, 45); const c = ELT[2]; put(c, KUX - 14.6, 0, -1.2, -PI / 2 - .3); pose(c, L, { aRx: 2.3, aRz: .2, aRe: .5, headX: -.15 }); cara(c, L.T, { expr: 'tired', mouth: 'flat' });
  orb(L.k, V(KUX - 15.5, 8, -2.4), null, [13, .7, .05, 44], [11, .8, .05, 42]); }, [[.3, 'pencil', .8]]);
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
shot(57.84, 'C', null, L => { sgSet(.2, .6); SG.tb.visible = false; put(emil, SGX + 1.3, 0, -6.7, PI); pose(emil, L, { aLx: 2.0, aRx: 2.0, aLz: .25, aRz: -.25, aLe: .8, aRe: .8 }); emo(emil, L, 'sad', 'flat');
  cam([SGX + lerp(1.0, 1.4, L.k), 3.6, lerp(-12.5, -11.4, L.k)], [SGX + 1.3, 3.6, -6.7], 40); SG.tb.visible = true; }, [[.2, 'sad_tone', .6]]);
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
  orb(L.k, sgp(-12, 3, -20), null, [24, .25, .2, 48], [21, .35, .16, 46]); lbl('PAUSE', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.05, 'bell_big', .8], [.3, 'kids_laugh', .8]]);
// 53 «Wie Sommer, nur kurz.» reloj del colegio dando la vuelta rápida
shot(65.83, 'R', null, L => { sgSet(0, 0); dreamy(); cam([SGX + .6, 18, -16], [SGX, 18, -28.7], 32); lbl('NUR KURZ', clamp((L.lt - .3) / .3), 'tag', .2); }, [[.1, 'clock_spin', .9]]);
// 54 «Deshalb will man sie sogar.» Emil soñando despierto, brillos alrededor
shot(67.22, 'C', null, L => { fbSet({ c: fbp(20, 0, 16) }); sit(emil, FBX + 20, 1.5, 16.4, PI, L, { aLx: 1.1, aRx: 1.1, aLe: 1.6, aRe: 1.6, headX: -.2 }); cara(emil, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); dreamy();
  face(emil, 6.6, L); confetti(hp(emil).add(V(0, -2, 0)), L.t0, L.T, 20, .3); }, [[.2, 'sparkle', .9]]);
// 55 «Jeden ersten September packe ich ein Pausenbrot ein» Emil en su cuarto metiendo el bocadillo en la fiambrera
shot(68.22, 'S', null, L => { use('ZI'); inside(1, 50); put(emil, ZIX + 8, 0, -6.2, PI); pose(emil, L, { aLx: 1.3, aRx: 1.3, aLe: .6, aRe: .6, headX: .35 }); emo(emil, L, 'happy', 'smile');
  show(BROT, ZIX + 8, 4.45, -9, 0, 1); cam([ZIX + 10.5, 8.8, -1.8], [ZIX + 8, 4.4, -8], 42); lbl('1. SEPTEMBER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.4, 'zip', .8]]);
// 56 «und stehe als Erster in der Schlange.» Emil el primero en la cola, sonriendo
shot(69.8, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI + .15); pose(emil, L, { aLx: .25, aRx: .25 }); emo(emil, L, 'happy', 'open_smile'); queue(L, 7, 2.4, 10, { x: -.6 });
  orb(L.k, sgp(-.6, 3.0, -.6), null, [8.4, PI + .5, .1, 42], [7.4, PI + .4, .08, 40]); lbl('ERSTER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'pop', .6]]);
// 57 plano general de la cola larguísima con Emil delante
shot(70.9, 'W', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI); pose(emil, L, {}); emo(emil, L, 'happy', 'smile'); queue(L, 16, 2.4, 0, { x: -.6, gap: 2.4 });
  orb(L.k, sgp(-.6, 3, 10), null, [30, -1.0, .32, 46], [28, -1.1, .28, 46]); }, [[.1, 'kids_chatter', .6]]);
// 58 «Ich stimme mit Bereit.» la mano de Emil suelta la piedra (no se ve la etiqueta)
shot(72.06, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - 2.3, 0, -1.0, PI); actuar(emil, 0, [[0, { aRx: 2.4, aRz: .1, aRe: .2, headX: -.3 }]], { T: L.T }); emo(emil, L, 'happy', 'smile');
  POST.push(() => fallStone(0, handW(emil), sgp(-2.6, 4.0, -4), L, .45, .4)); cam([SGX - 2.4, 8.4, -2.0], [SGX - 2.5, 4.6, -3.6], 40); lbl('BEREIT ✓', clamp((L.lt - .6) / .3), 'green', .2); }, [[.6, 'pebble_drop', 1]]);
// 59 «Und dann esse ich das Brot auf dem Heimweg.» Emil volviendo a casa, comiendo el bocadillo, cabizbajo
shot(73.38, 'S', null, L => { stSet({ c: stp(20, 0, 20) }); walk(emil, L, STX + 26, 22, -2.3, 1.6, 0, 'sad'); pose(emil, L, { ...walkP(L.T, 0), aRx: 1.9, aRe: 1.6, headX: .2 }); cara(emil, L.T, { expr: 'sad', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  POST.push(() => { const h = handW(emil); show(BROT, h.x, h.y + .3, h.z, 0, .45); }); orb(L.k, stp(24, 2.6, 21), null, [12, -2.1, .06, 42], [10.5, -1.9, .05, 40]); }, [[.2, 'chew', .9]]);
// 60 «Dieses Jahr war die Abstimmung in sechs Tagen.» pizarra: NOCH 6 TAGE
shot(74.99, 'I', null, L => { sgSet(.15, .5); SG.PZ.write('NOCH', '6 TAGE'); cam([SGX - 7.6, 5.6, lerp(1.2, 0, L.k)], [SGX - 9.4, 5.2, -6.2], 38); lbl('6 TAGE', clamp((L.lt - .3) / .3), 'red', .17); }, [[.2, 'chalk', 1]]);
// 61 «Wenn ich das eine Kind finde, das nicht bereit ist,» Emil, detective, mira a los niños de la piscina uno a uno
shot(76.84, 'C', null, L => { fbSet({ c: fbp(-10, 0, 20) }); put(emil, FBX - 10, 0, 22, PI + Math.sin(L.T * 2) * .5); pose(emil, L, { aRx: 1.5, aRe: 1.6, headY: Math.sin(L.T * 2) * .4, headX: .05 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' }); poolLife(L, 8, 3, { edge: 0 });
  orb(L.k, fbp(-10, 3.2, 20), null, [11, .4, .1, 42], [9.6, .3, .08, 40]); }, [[.2, 'hmm', .7]]);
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
  orb(L.k, sgp(-.8, 4.2, -.6), null, [14, .15, .1, 44], [12, .05, .08, 42]); lbl('KEIN STEIN', clamp((L.lt - .3) / .3), 'red', .17); }, [[.3, 'buzzer', .7]]);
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
  orb(L.k, fbp(32, 5.6, 5), null, [17, -.1, .05, 44], [15, 0, .05, 42]); }, [[.2, 'drip', .6]]);
// 72 «Der Sprungturm hat siebenundzwanzig Sprossen.» la escalera desde abajo, la cámara sube peldaño a peldaño
shot(92.41, 'W', null, L => { fbSet({ c: fbp(0, 0, -20) }); const y = lerp(1, 12, easeInOut(L.k)); cam([FBX + 2.2, y, -27.2], [FBX, y + 2.2, -22.4], 46); lbl('27', clamp((L.lt - .3) / .3), 'num', .2, .5, 1.2); }, [[.2, 'metal_creak', .6]]);
// 73 «Ich schaffte eine.» el pie de Emil en el primer peldaño: 1
shot(94.3, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, .55, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, aLe: .3, aRe: .3, lLx: 1.1, lLk: 1.2, headX: -.3 }); fear(emil, L.T); shiver(emil, L.T, .6);
  cam([FBX + 3.6, 2.6, -29], [FBX, 2.6, -23], 42); lbl('1', clamp((L.lt - .2) / .3), 'num', .2); }, [[.15, 'metal_step', .9]]);
// 74 «Dann zwei.» segundo peldaño: 2
shot(95.19, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.11, -23.3, 0); pose(emil, L, { aLx: 2.7, aRx: 2.5, aLe: .3, aRe: .3, lRx: 1.1, lRk: 1.2, headX: .2 }); fear(emil, L.T); shiver(emil, L.T, 1);
  cam([FBX - 3.2, 3.6, -28.6], [FBX, 3.2, -23], 42); lbl('2', clamp((L.lt - .1) / .25), 'num', .2); }, [[.1, 'metal_step', .9]]);
// 75 «Dann kletterte ich wieder runter.» baja rapidísimo; niños en el borde se ríen
shot(95.84, 'S', null, L => { fbSet({ c: fbp(0, 0, -20) }); const k = easeOut(clamp(L.lt / .6)); put(emil, FBX + 1.4 * k, lerp(1.11, 0, k), lerp(-23.3, -24.8, k), lerp(0, PI, k)); pose(emil, L, { aLx: .3, aRx: .3 }); cara(emil, L.T, { expr: 'worried', mouth: 'grimace' });
  for (let i = 0; i < 3; i++) kid(KIDS[i + 26], FBX - 4 + i * 3.6, -30, L, i, 'laugh', { face: emil.root.position }); orb(L.k, fbp(0, 3.4, -25), null, [14, .2, .1, 44], [12, .3, .08, 42]); }, [[.1, 'metal_step', .7], [.4, 'kids_laugh', .8]]);
// 76 «„Entschuldigung, Eure Majestät.“» Emil hace una reverencia ante el trono
shot(97.05, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5 }); cara(leon, L.T, { expr: 'smug', mouth: 'flat' });
  put(emil, FBX + 29.4, 0, 6.2, PI / 2); pose(emil, L, { lean: .55, aLx: .2, aRx: .2, headX: .3 }); talk(emil, L.T, 97.0, 98.2, 'happy');
  orb(L.k, fbp(31, 5.2, 6), null, [17, -.9, .05, 44], [15, -1.0, .05, 42]); }, [[.1, 'cloth', .5]]);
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
  crowdAt(L, FBX - 10, 10, 24, 15, 22, 3, { list: KIDS, mode: i => i % 2 ? 'point' : 'laugh', full: true, face: V(FBX - 10, 0, 10) }); orb(L.k, fbp(-10, 2, 10), null, [40, .4, .5, 50], [36, .5, .45, 48]); lbl('180', clamp((L.lt - .3) / .3), 'num', .17); }, [[.2, 'kids_laugh', 1]]);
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
shot(117.0, 'S', null, L => { fbSet({ dusk: true, c: fbp(20, 0, 14) }); put(leon, FBX + 22, 0, 15, -2.4); pose(leon, L, { headX: .1 }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); orb(L.k, fbp(22, 3.4, 15), null, [18, .5, .06, 44], [16, .45, .05, 42]); }, [[.2, 'water_slosh', .4]]);
// 93 «Er schaute nach links und nach rechts.» Leon gira la cabeza a un lado y a otro
shot(118.41, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); pose(leon, L, { headY: L.lt < .7 ? .8 : -.8, crouch: .1 }); cara(leon, L.T, { expr: 'sus', eyes: L.lt < .7 ? 'side_r' : 'side_l', mouth: 'flat' }); face(leon, 6.2, L); }, [[.1, 'swipe', .4], [.7, 'swipe', .4]]);
// 94 «Er nahm seine Krone ab.» las manos levantan la corona
shot(119.93, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); leon.props.crown.visible = false; const k = clamp(L.lt / .6); pose(leon, L, { aLx: 2.6, aRx: 2.6, aLz: -.2, aRz: -.2, aLe: .7, aRe: .7 });
  POST.push(() => { const h = hp(leon); show(KRONE, h.x, h.y + 1.4 + k * 1.2, h.z, -.6, 1); }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); face(leon, 5.4, L, { dy: .6 }); }, [[.1, 'metal_hit', .4]]);
// 95 «Und er kroch unter den Bademeisterstuhl.» Leon a gatas se mete bajo la silla del socorrista
shot(120.83, 'W', null, L => { fbSet({ dusk: true, c: fbp(34, 0, 6) }); const k = clamp(L.lt / 1.4); put(leon, FBX + 34 - 6 + k * 5.5, .9, 6, PI / 2); leon.props.crown.visible = false; pose(leon, L, { lean: 1.3, aLx: 1.6 + Math.sin(L.T * 8) * .4, aRx: 1.6 - Math.sin(L.T * 8) * .4, lLx: -1.1, lRx: -1.1, lLk: 1.6, lRk: 1.6, headX: -.9 }); leon.blob.visible = false;
  show(KRONE, FBX + 27.6, .3, 7.6, 0, 1); orb(L.k, fbp(32, 2.2, 6), null, [14, -.8, .06, 44], [12, -.7, .05, 42]); }, [[.1, 'crawl', .9]]);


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
