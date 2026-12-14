// BALLON — «In dieser Stadt gilt: Wenn dein Ballon jemals wegfliegt, stirbst du.» Paul (globo rojo) y Ronja (amarillo) quedan atados por un nudo de cuerdas.
// Motor de HIRTE (HDRI, nubes, PBR). Mundo en bawelt.js (+ xwelt.js), reparto en bavolk.js. Globos automáticos para todos (autoBal).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { marktplatz, omaKueche, zimmerX, setLights } from './xwelt.js';
import { kirmes, paulsHaus, flur, ballonMesh, cuerda, knoten, schere, karton, lupe, pinzette, oelFlasche, luftmatratze, seifenkiste, kinderwagen, wegweiser, kalender } from './bawelt.js';
import { makePaul, makeRonja, makeMamaP, makePapaP, makeFrauFalk, makeOpa, makeBaby } from './bavolk.js';
import { glowM } from './nsets.js';
import { txt as txt2 } from './props.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 140.3, U = W / 720;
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
// nubes de verdad y luz de HDRI (calle alemana de día, café por dentro, noche)
const NUBEN = await cloudLayer({ n: 36, y: 210, r: 760, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['dresden_square', 'comfy_cafe', 'zwinger_night', 'kloofendal_48d_partly_cloudy_puresky', 'small_empty_house', 'warm_restaurant_night', 'winter_evening']);
const ENVK = { day: ENV.dresden_square, cafe: ENV.comfy_cafe, night: ENV.zwinger_night, open: ENV.kloofendal_48d_partly_cloudy_puresky, room: ENV.small_empty_house, warm: ENV.warm_restaurant_night, eve: ENV.winter_evening };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
// Marktplatz (X = 0), Kirmes X = 1000, Küche X = 1500, Pauls Zimmer X = 2000, Flur X = 2500, Pauls Haus (fuera) X = 3500.
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: await pbrMat('red_slate_roof_tiles_01', 4), roofCu: mat(0x5aa08a, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const MP = await marktplatz(scene, 0, XM); MP.GL.visible = false;
const KMX = 1000, KUX = 1500, ZPX = 2000, FLX = 2500, PHX = 3500;
const KM = kirmes(scene, KMX, XM), KU = omaKueche(scene, KUX), ZP = zimmerX(scene, ZPX, '#a8c0e0', '#98b0d4', { duvet: 0x2a5ad8 }), FL = flur(scene, FLX), PH = paulsHaus(scene, PHX, XM);
const SETS = { MP: MP.g, KM: KM.g, KU: KU.g, ZP: ZP.g, FL: FL.g, PH: PH.g };
for (const k in SETS) outline(SETS[k], OS);
// colchón hinchable de Ronja junto a la cama de Paul (cama en x = -8, z = -6 local)
const MATR = luftmatratze(ZP.g, 0x3ab86a); MATR.position.set(-1.2, 0, -5); MATR.scale.set(1.05, 1, 1.9); MATR.rotation.y = 0;
// ---------- reparto ----------
const paul = makePaul(scene), ronja = makeRonja(scene), mama = makeMamaP(scene), papa = makePapaP(scene), falk = makeFrauFalk(scene), opa = makeOpa(scene), baby = makeBaby(scene);
kitFace(paul, 'hero'); kitFace(ronja, 'girl'); kitFace(mama, 'girl'); kitFace(papa, 'plain'); kitFace(falk, 'girl'); kitFace(opa, 'mustache'); kitFace(baby, 'kid');
const EX = Array.from({ length: 30 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [paul, ronja, mama, papa, falk, opa, baby]; const POOL = [...MAIN, ...EX];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- globos: uno por persona (cuerda a la muñeca izquierda) ----------
const BCOL = [0x3a9aff, 0x5ad86a, 0xff8a2a, 0xc86aff, 0xff6aa0, 0x2ad8c8, 0xffffff, 0x8a5aff, 0xff4a4a, 0x9ad83a];
const RED = 0xe8202a, YEL = 0xffc81a;
POOL.forEach((c, i) => { const col = c === paul ? RED : c === ronja ? YEL : c === mama ? 0xff6aa0 : c === papa ? 0x3a9aff : c === falk ? 0x5ad86a : c === opa ? 0xc86aff : c === baby ? 0xffb0c8 : BCOL[i % BCOL.length];
  const size = c === baby ? .55 : c === opa ? 2.9 : (c === paul || c === ronja) ? 1.75 : (c.spec.scale || 1) < .9 ? 1.6 : 2.1;
  c.bal = ballonMesh(col, size); scene.add(c.bal); c.str = cuerda(scene); c.bcol = col; c.bsize = size; c.blen = c === baby ? 2.4 : c === opa ? 8 : 6.4; outline(c.bal, OP * .6); });
ronja.bside = 'R';
const KNOT = knoten(scene, 0xff6a6a, 0xffe07a); const KNOT2 = knoten(scene, 0x6ad8ff, 0xc8ff6a);
let CEIL = null;   // altura del techo (interiores): los globos se aplastan contra él
const handP = (c, side = 'L') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.3, 0)); };
// coloca el globo de c: o.len, o.off (V, desplazamiento del globo), o.base (punto fijo del globo), o.side, o.sway, o.from (punto de la cuerda en lugar de la mano)
function balPlace(c, T, o = {}) { const h = o.from || handP(c, o.side || c.bside || 'L'), s = c.bsize, sd = c.seed || 1; const sw = o.sway ?? 1;
  let b = o.base ? o.base.clone() : h.clone().add(V(Math.sin(T * .9 + sd) * .7 * sw, (o.len ?? c.blen), Math.cos(T * .7 + sd * 1.3) * .5 * sw)); if (o.off) b.add(o.off);
  const ceil = o.ceil ?? CEIL; let squash = 1; if (ceil != null) { const top = b.y + 2.36 * s; if (top > ceil) { b.y -= top - ceil; squash = .9; } }
  c.bal.visible = true; c.bal.position.copy(b); c.bal.rotation.set(Math.sin(T * 1.1 + sd) * .12 * sw + (o.tilt ?? 0), sd, Math.cos(T * .8 + sd) * .1 * sw); c.bal.scale.set(s / squash ** .3, s * squash, s / squash ** .3);
  c.str.visible = true; c.str.set(h, b.clone().add(V(0, -.1 * s, 0)), o.sag ?? .25, Math.sin(T * 1.3 + sd) * .3 * sw); c._balDone = true; return b; }
const bal = (c, T, o = {}) => POST.push(() => balPlace(c, T, o));
const noBal = (...cs) => cs.forEach(c => { c.noBal = true; });
// dos personas atadas: las cuerdas van de cada muñeca al nudo (kp) y del nudo salen las dos hacia sus globos, que se tocan
function paar(a, b, T, o = {}) { POST.push(() => { const ha = handP(a, o.sa || 'L'), hb = handP(b, o.sb || 'R'); const kp = o.kp ? o.kp.clone() : ha.clone().lerp(hb, .5).add(V(0, o.kh ?? 1.4, 0));
  const K = o.knot || KNOT; K.visible = o.k !== 0; K.position.copy(kp); K.rotation.set(T * .2, T * .3, 0); K.scale.setScalar(o.ks ?? .9); K.setK(o.k ?? 1);
  const up = o.up ?? 6.4, gap = o.gap ?? (a.bsize + b.bsize) * .5 * .95; const dir = o.dir || V(1, 0, 0); const mid = kp.clone().add(V(0, up, 0));
  const pa = o.baseA || mid.clone().addScaledVector(dir, -gap * .55).add(V(Math.sin(T * .9) * .3, 0, 0)), pb = o.baseB || mid.clone().addScaledVector(dir, gap * .55).add(V(Math.sin(T * .9 + 1) * .3, 0, 0));
  balPlace(a, T, { from: kp, base: pa, sag: .05, sway: o.sway ?? .5, tilt: -.12 }); balPlace(b, T, { from: kp, base: pb, sag: .05, sway: o.sway ?? .5, tilt: .12 });
  const sa = SEG[0], sb = SEG[1]; sa.visible = sb.visible = true; sa.set(ha, kp, o.sagA ?? .5, 0); sb.set(hb, kp, o.sagB ?? .5, 0); }); }
const SEG = [cuerda(scene), cuerda(scene), cuerda(scene), cuerda(scene)];
// globo suelto (que se escapa): cuerda colgando
function loseBal(c, T, p, k) { POST.push(() => { c.bal.visible = true; c.bal.position.copy(p); c.bal.scale.setScalar(c.bsize); c.bal.rotation.set(Math.sin(T * 2) * .2, 0, Math.cos(T * 1.7) * .2); c.str.visible = true; c.str.set(p.clone().add(V(Math.sin(T * 3) * .8, -c.blen * .8, 0)), p, .1, Math.sin(T * 4) * .6); c._balDone = true; }); }
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const SCHERE = P_(schere(scene, 1, 0xd8202a)), SCHERE2 = P_(schere(scene, 1, 0x2a6ad8)), KARTON = P_(karton(scene)), LUPE = P_(lupe(scene)), PINZ = P_(pinzette(scene)), OEL = P_(oelFlasche(scene)), KISTE = P_(seifenkiste(scene)), WAGEN = P_(kinderwagen(scene)), WEG = P_(wegweiser(scene)), KAL = P_(kalender(scene, 'SAMSTAG')), KAL2 = P_(kalender(scene, 'DIENSTAG'));
const LEITER = P_(new THREE.Group()); { const wd = mat(0xb8b8c0, { metalness: .7, roughness: .3 }); for (const s of [-1, 1]) box(.25, 12, .25, wd, .03, LEITER, s * 1.1, 6, 0); for (let k = 0; k < 10; k++) box(2.2, .18, .18, wd, .02, LEITER, 0, .8 + k * 1.15, 0); }
const VERBOT = P_(new THREE.Group()); { cyl(.18, .18, 9, mat(0x8a8e96, { metalness: .7 }), 8, VERBOT, 0, 4.5, 0); const s = textPlane(4.2, 5.4, 210, 270, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.save(); c.translate(w / 2, 100); c.strokeStyle = '#1a1a1a'; c.lineWidth = 10; c.beginPath(); c.arc(-22, 40, 16, 0, 7); c.arc(22, 40, 16, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-14, 26); c.lineTo(20, -50); c.moveTo(14, 26); c.lineTo(-20, -50); c.stroke(); c.restore(); c.strokeStyle = '#d8202a'; c.lineWidth = 16; c.beginPath(); c.arc(w / 2, 100, 78, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 55, 45); c.lineTo(w / 2 + 55, 155); c.stroke(); txt(c, 'SCHEREN', w / 2, 210, 34, '#1a1a1a'); txt(c, 'VERBOTEN', w / 2, 246, 34, '#d8202a'); }); s.position.set(0, 8.6, .22); VERBOT.add(s); }
const BREZEL = P_(new THREE.Group()); { const m = mat(0x9a5a22, { roughness: .5 }); const t = new THREE.Mesh(new THREE.TorusGeometry(.5, .16, 8, 20), m); BREZEL.add(t); const t2 = t.clone(); t2.position.x = .45; BREZEL.add(t2); }
const HAMMER = P_(new THREE.Group()); { box(.25, 1.6, .25, mat(0x8a5a32), .05, HAMMER, 0, 0, 0); box(.8, .35, .35, mat(0x5a5a62, { metalness: .8 }), .05, HAMMER, 0, .85, 0); }
const LAMPE = P_(new THREE.Group()); { cyl(.12, .12, 5, mat(0x2a2a2a), 6, LAMPE, 0, 2.5, 0); const sh = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0xffe8b0, emissive: 0xffd080, emissiveIntensity: 1.5, side: THREE.DoubleSide })); sh.position.y = 5.2; LAMPE.add(sh); }
const PHONE = P_(new THREE.Group()); { box(.9, 1.7, .12, mat(0x1a1a1e, { roughness: .3 }), .08, PHONE, 0, 0, 0); const sc = textPlane(.8, 1.5, 80, 150, (c, w, h) => { c.fillStyle = '#f4f8ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a6ad8'; c.fillRect(0, 0, w, 26); txt(c, 'JOB', w / 2, 60, 22, '#1a1a1a'); txt(c, 'München', w / 2, 92, 15, '#2a6ad8'); c.fillStyle = '#3ab86a'; c.fillRect(14, 112, w - 28, 22); txt(c, 'Zusage', w / 2, 123, 13, '#fff'); }); sc.position.z = .07; PHONE.add(sc); }
// confeti, polvo, sudor, lágrimas
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const OILD = Array.from({ length: 10 }, () => P_(sphere(.12, new THREE.MeshPhysicalMaterial({ color: 0xe8c84a, roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 8, 6)));
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 1;
function day() { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = .98; setSky([.16, .44, .96], [.45, .72, 1], [.86, .94, 1]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = 1; sky.sky.material.uniforms.starK.value = 0; hemi.intensity = 1.0; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.6, .55, .42); sun.intensity = 3.0; sun.color.setRGB(1, .9, .76); rim.intensity = 1.9; rim.color.setRGB(1, .93, .82);
  scene.fog.color.setRGB(.82, .9, 1); scene.fog.density = .0006; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; }
function dusk() { day(); sun.color.setRGB(1, .66, .42); sun.intensity = 2.3; setSky([.14, .18, .52], [.74, .42, .56], [1, .6, .34]); hemi.color.setRGB(.9, .74, .8); scene.fog.color.setRGB(.9, .66, .6); rim.color.setRGB(1, .6, .4); }
function night(fill = 40) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.05; setSky([.04, .05, .2], [.12, .12, .38], [.3, .22, .48]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 700, -1200); hemi.intensity = 1.1; hemi.color.setRGB(.7, .74, 1); hemi.groundColor.setRGB(.3, .28, .4); sun.intensity = 1.1; sun.color.setRGB(.78, .78, 1); rim.intensity = 1.8;
  scene.fog.color.setRGB(.12, .12, .3); scene.fog.density = .0009; bloom.strength = .32; bloom.threshold = .82; FILL.intensity = fill; BIRDSON = 0; }
function inside(h = 1.0, fill = 50) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.bal.visible = false; c.str.visible = false; c._balDone = false; c.noBal = false; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  KNOT.visible = KNOT2.visible = false; SEG.forEach(s => s.visible = false); CEIL = null; SCHERE.open(0); SCHERE2.open(0);
  for (const k in SETS) SETS[k].visible = false; HUD = null; FX2D.length = 0; FACES.length = 0; KM.pose(0, 0);
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.2; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 1; SHAKE = 0; DOF = 1; day(); }
// globos por defecto para todos los que estén en escena y no tengan uno colocado
function autoBal(T) { for (const c of POOL) if (c.root.visible && !c._balDone && !c.noBal) balPlace(c, T, {}); }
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
const KEY = /^(Stadt|Ballon|Ballons|wegfliegt|stirbst|Handgelenk|Leben|zwölf|Zimmerdecke|Knoten|Schnur|Schnüre|verknotet|abgeschnitten|Schere|erlaubt|Kirmes|Kettenkarussell|Ronja|zwanzig|Runden|sechs|Stunden|Speiseöl|Pinzette|Lupe|nie|vierzig|Zentimetern|Luftmatratze|Badezimmer|hasste|Schlinge|Nacht|beweisen|flüsterte|Seifenkiste|Sternschnuppen|Garagendach|Schulter|Dreiundzwanzig|frei|fest|Dienstag|Mutter|Umzugskarton|Job|München|siebenhundert|Kilometer|Samstag|Stoffschere|Warte|Wochen|auseinander|Zwei|einer|erstarrte|Luft)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ---------- a: gancho y la regla de los globos (0 – 27,5 s) ----------
// ayudas de escenario
function stadt(L, o = {}) { use('MP'); if (o.dusk) { setEnv('eve', .42); dusk(); } else { setEnv('day', .42); day(); sun.color.setRGB(1, .9, .76); } setLights(o.dusk ? .9 : 0); }
function feld(L, o = {}) { use('KM'); setEnv('day', .42); day(); setLights(.5); }
function kueche(L, o = {}) { use('KU'); setEnv('room', .5); inside(o.h ?? 1.05, o.fill ?? 50); CEIL = 15.6; if (o.dim) { renderer.toneMappingExposure = .86; TINT = 'rgba(20,20,50,.12)'; } }
function zimmer(L, o = {}) { use('ZP'); setEnv('room', .5); CEIL = 15.6; if (o.night) { inside(.6, 7); renderer.toneMappingExposure = .82; TINT = 'rgba(12,16,64,.30)'; FILL.color.setRGB(.62, .7, 1); } else inside(); }
function flurS(L, o = {}) { use('FL'); setEnv('room', .5); inside(); CEIL = 15.6; }
function haus(L, o = {}) { use('PH'); if (o.night) { setEnv('night', .32); night(34); setLights(1.6); TINT = 'rgba(10,14,60,.18)'; } else { setEnv('day', .42); day(); } }
// carrusel: silla i con el personaje sentado mirando en el sentido de la marcha
function rider(c, i, L, pose = {}) { const S = KM.SEATS[i]; attach(c.root, S.seat, [0, sitY(c, .2), .1]); actuar(c, 0, [[0, sitPose({ aLx: 1.0, aRx: 1.0, aLz: .25, aRz: .25, aLe: 1.6, aRe: 1.6, ...pose })]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// estrellas fugaces (2D) en la parte alta del cuadro
function sterne(T, n = 3, seed = 1, y0 = .05, y1 = .4) { FX2D.push(c => { c.save(); for (let i = 0; i < n; i++) { const r = RNG(seed * 31 + i * 7); const per = 1.1 + r() * .9, ph = ((T + r() * per) % per) / per; if (ph > .55) continue; const k = ph / .55;
  const x0 = W * (.15 + r() * .9), y = H * (y0 + r() * (y1 - y0)), dx = -W * .55, dy = H * .18; const x = x0 + dx * k, yy = y + dy * k; const g = c.createLinearGradient(x, yy, x - dx * .25, yy - dy * .25); g.addColorStop(0, `rgba(255,255,240,${.95 * Math.sin(k * PI)})`); g.addColorStop(1, 'rgba(255,255,240,0)');
  c.strokeStyle = g; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - dx * .25, yy - dy * .25); c.stroke(); c.fillStyle = `rgba(255,255,255,${Math.sin(k * PI)})`; c.beginPath(); c.arc(x, yy, 7, 0, 7); c.fill(); } c.restore(); }); }
// corazón que late (2D) sobre un punto 3D
function herz(p3, T, k = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; const b = 1 + Math.max(0, Math.sin(T * 9)) ** 6 * .25; c.save(); c.translate(x, y); c.scale(b * k * 1.5, b * k * 1.5); c.fillStyle = '#ff3a5a'; c.strokeStyle = '#4a0010'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.stroke(); c.restore(); }); }
const PT = (x, y, z) => V(x, y, z);

// 1 «In dieser Stadt gilt:» golpe de zoom sobre la plaza: todo el mundo pasea con su globo; Paul en el centro
shot(0, 'W', null, L => { stadt(L); walk(paul, L, 0, 14, 0, 2.4, 0, 'happy');
  crowdAt(L, 0, 10, 18, 6, 24, 3, { mode: i => i % 4 === 3 ? 'talk' : 'walk', full: true });
  cm([0, 11, 32, 0, 8, 17, 52], [0, 9.6, 27, 0, 7.6, 17.5, 52], L.k, easeOut); sh(V(0, 0, 10), 50); }, [[0, 'crowd', .5], [.3, 'pop', .4]]);
// 2 «Wenn dein Ballon jemals wegfliegt,» la cuerda se le escapa de la mano a un señor
shot(1.2, 'F', null, L => { stadt(L); const c = EX[3]; put(c, 6, 0, 16, -.2); const k = clamp((L.lt - .15) / .6);
  actuar(c, L.lt, [[0, { aLx: .4, aLz: .2 }], [.35, { aLx: 2.4, aLz: .3, aLe: .1, headX: -.4, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .3 ? 'shock' : 'happy', mouth: L.lt > .3 ? 'o' : 'smile' });
  const h0 = PT(6.6, 3, 16); const p = h0.clone().add(V(Math.sin(L.T * 3) * .4, 6 + k * k * 16, -k * 3)); loseBal(c, L.T, p, k); crowdAt(L, 6, 10, 6, 7, 16, 5, { mode: 'walk' });
  cm([8, 7, 34, 6, 9, 16, 46], [8, 8, 32, 6, 13, 14, 46], L.k); sh(V(6, 0, 16), 30); }, [[.25, 'whoosh_up', .6], [.3, 'gasp', .5]]);
// 3 «stirbst du.» el globo ya es un punto en el cielo; el señor cae al suelo; la gente se tapa la boca
shot(wt('stirbst') - .03, 'C', 'punch', L => { stadt(L); const c = EX[3]; const k = clamp(L.lt / .35); put(c, 6, 0, 16, -.2); c.root.rotation.order = 'YXZ'; c.root.rotation.x = -k * 1.45; c.root.position.z -= k * 1.2;
  actuar(c, 0, [[0, { aLx: .4 + k, aRx: .4 + k, aLz: .8, aRz: .8, headX: -.2 }]], { T: L.T, weight: false }); cara(c, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); noBal(c);
  crowdAt(L, 6, 14, 7, 6, 12, 7, { mode: 'shock', face: V(6, 2, 16) });
  cm([12, 10, 30, 6, 2, 14, 48], [11, 9, 27, 6, 2, 14, 48], L.k); sh(V(6, 0, 16), 30); }, [[.05, 'thud', .7], [.1, 'gasp', .5]]);
// 4 «Denn jeder hier wird mit einem Ballon …» el bebé en su cochecito, con un globito diminuto en la muñeca; mamá sonríe
shot(wt('Denn', 1, 3) - .02, 'Z', null, L => { stadt(L); show(WAGEN, -6, 0, 18, .4); put(baby, -6, 2.6, 17.4, .4); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.6 + Math.sin(L.T * 6) * .3, aLz: .3, aRx: 1.2 })]], { T: L.T, weight: false }); grin(baby, L.T);
  put(mama, -6.5, 0, 22.4, .3 + PI); actuar(mama, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .6, aRe: .6, lean: .1 }]], { T: L.T }); cara(mama, L.T, { expr: 'happy' }); bal(baby, L.T, { len: 2.6 });
  crowdAt(L, -6, 10, 6, 9, 18, 9, { mode: 'walk' });
  orb(L.k, V(-6, 4.6, 18), null, [17, .6, .18, 44], [13, .45, .2, 44]); sh(V(-6, 0, 18), 30); }, [[.1, 'baby_laugh', .5], [.4, 'pop', .3]]);
// 5 «… am Handgelenk geboren.» primer plano de la muñequita con el lazo de la cuerda
shot(wt('am', 1, 4) - .02, 'S', null, L => { stadt(L); show(WAGEN, -6, 0, 18, .4); put(baby, -6, 2.6, 17.4, .4); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.9 + Math.sin(L.T * 5) * .25, aLz: .35, aRx: 1.0 })]], { T: L.T, weight: false }); grin(baby, L.T); bal(baby, L.T, { len: 2.4 });
  POST.push(() => { const h = handP(baby, 'L'); cam([h.x + 2.4, h.y + 1.4, h.z + 3.2], [h.x, h.y + .9, h.z], 40 + L.k * -4); }); sh(V(-6, 0, 18), 20); }, [[.1, 'tie', .5], [.5, 'baby_laugh', .3]]);
// 6 «In ihm steckt dein Leben.» el globo late como un corazón
shot(wt('In', 1, 5.5) - .02, 'I', null, L => { stadt(L); walk(paul, L, 2, 14, 0, .8, 0, 'happy'); const b = PT(2, 10, 14);
  POST.push(() => { const p = balPlace(paul, L.T, {}); const pl = 1 + Math.max(0, Math.sin(L.T * 9)) ** 6 * .08; paul.bal.scale.multiplyScalar(pl); herz(p.clone().add(V(0, 2.2 * paul.bsize, 0)), L.T, .9); });
  orb(L.k, V(2, 10, 15), null, [16, .3, .05, 46], [12, .25, .02, 46]); sh(V(2, 0, 14), 30); }, [[0, 'heartbeat', .7], [.5, 'heartbeat', .6]]);
// 7 «Er wächst mit dir mit.» fila: bebé, niño, adulto, abuelo — globos cada vez más grandes (travelling lateral)
shot(wt('Er', 1, 6.9) - .02, 'W', null, L => { stadt(L); show(WAGEN, -12, 0, 10, 0); put(baby, -12, 2.6, 9.4, 0); baby.blob.visible = false; actuar(baby, 0, [[0, sitPose({ aLx: 1.6, aRx: 1.2 })]], { T: L.T, weight: false }); grin(baby, L.T); bal(baby, L.T, { len: 2.4 });
  put(EX[12], -4, 0, 10, 0); cara(EX[12], L.T, { expr: 'happy' }); EX[12].root.scale.setScalar(.75); put(papa, 4, 0, 10, 0); cara(papa, L.T, { expr: 'happy' }); put(opa, 12, 0, 10, 0); cara(opa, L.T, { expr: 'happy' });
  for (const [c, i] of [[EX[12], 1], [papa, 2], [opa, 3]]) actuar(c, 0, [[0, { aRx: .2 + Math.sin(L.T * 2 + i) * .1, headY: Math.sin(L.T + i) * .2 }]], { T: L.T });
  EX[12].bsize = 1.3; papa.bsize = 2.1; bal(EX[12], L.T, { len: 5 }); POST.push(() => { EX[12].bsize = 1.6; });
  cm([-14, 9, 40, -10, 9, 10, 52], [8, 11, 42, 10, 11, 10, 52], L.k); sh(V(0, 0, 10), 40); }, [[.1, 'inflate', .5], [.6, 'inflate', .6]]);
// 8 «Und mit zwölf stößt deiner schon an jede Zimmerdecke.» Paul en su cuarto: su globo aplastado contra el techo; «12»
shot(wt('Und', 1, 7.9) - .02, 'Z', null, L => { zimmer(L); put(paul, ZPX + 4, 0, -2, -.3); actuar(paul, L.lt, [[0, { aLx: .6, aLz: .3, headX: -.4 }], [.6, { aLx: 1.0, aLz: .3, headX: -.5, aRx: 2.4, aRz: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'smug', eyes: 'up' });
  bal(paul, L.T, { len: 14 }); badge('num', '12', W * .5, H * .17, (L.lt - .25) / .2, 1, 1.3);
  cm([ZPX + 5.6, 5.6, 10.6, ZPX + 4, 8.4, -2, 62], [ZPX + 5.4, 5.6, 9.8, ZPX + 4, 8.6, -2, 62], L.k); }, [[.3, 'squeak', .6], [.5, 'pop', .4]]);
// 9 «Und das Schlimmste, was dir passieren kann,» dos chicos se cruzan en la plaza; las cuerdas pasan demasiado cerca (zoom lento)
shot(wt('Und', 1, 9.9) - .02, 'R', 'slow', L => { stadt(L); walk(EX[7], L, -8, 14, PI / 2, 2.2, 1, 'neutral'); walk(EX[9], L, 8, 12, -PI / 2, 2.2, 2, 'neutral');
  crowdAt(L, 0, 4, 6, 10, 18, 11, { mode: 'walk' });
  orb(L.k, V(0, 6, 13), null, [26, 0, .12, 46], [20, 0, .1, 46]); sh(V(0, 0, 13), 30); }, [[.2, 'steps', .5]]);
// 10 «ist ein Knoten.» primer plano del nudo (golpe de zoom)
shot(wt('ist', 1, 11) - .02, 'C', 'punch', L => { stadt(L); put(EX[7], -2, 0, 13, .9); put(EX[9], 2.2, 0, 13, -.9); cara(EX[7], L.T, { expr: 'shock' }); cara(EX[9], L.T, { expr: 'shock' }); actuar(EX[7], 0, [[0, { aLx: .7, aLz: .2 }]], { T: L.T }); actuar(EX[9], 0, [[0, { aRx: .7, aRz: .2 }]], { T: L.T });
  const kp = PT(0, 4.6, 13.6); paar(EX[7], EX[9], L.T, { kp, k: 1, ks: 1.2, knot: KNOT2, sa: 'L', sb: 'R' });
  cm([0, 5.6, 21, 0, 4.6, 13.6, 30], [0, 5.4, 19, 0, 4.7, 13.6, 30], L.k); sh(V(0, 0, 13), 20); }, [[0, 'rope_tight', .7]]);
// 11 «Denn wenn sich deine Schnur mit der Schnur von jemand anderem» dos señores chocan y las cuerdas se enredan girando
shot(wt('Denn', 1, 12) - .02, 'S', null, L => { stadt(L); const a = EX[14], b = EX[17]; const k = clamp(L.lt / .8);
  put(a, -3.4 + k * 1.2, 0, 12, .4 + Math.sin(L.T * 6) * .1); put(b, 3.4 - k * 1.2, 0, 12, -.4 - Math.sin(L.T * 6) * .1); actuar(a, 0, [[0, GEST.recoil]], { T: L.T }); actuar(b, 0, [[0, GEST.shock]], { T: L.T }); cara(a, L.T, { expr: 'shock' }); cara(b, L.T, { expr: 'angry' });
  paar(a, b, L.T, { k: .4 + k * .6, ks: .9, knot: KNOT2, kh: 2.6 + Math.sin(L.T * 8) * .3 }); crowdAt(L, 0, 4, 5, 10, 18, 13, { mode: 'walk' });
  orb(L.k, V(0, 7, 12), null, [24, -.4, .1, 46], [21, .2, .1, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'bump', .6], [.4, 'rope_twist', .6]]);
// 12 «so fest verknotet, dass sie nicht mehr aufgeht,» tiran cada uno hacia su lado: el nudo no cede
shot(wt('so', 1, 14) - .02, 'W', null, L => { stadt(L); const a = EX[14], b = EX[17]; const j = Math.max(0, Math.sin(L.T * 7)) * .5;
  put(a, -3.2 - j, 0, 12, -PI / 2 + .3); put(b, 3.2 + j, 0, 12, PI / 2 - .3); actuar(a, 0, [[0, { aLx: 1.2, aLz: -.6, lean: .35, lLx: .5, lRx: -.3, crouch: .2 }]], { T: L.T }); actuar(b, 0, [[0, { aRx: 1.2, aRz: -.6, lean: .35, lLx: .5, lRx: -.3, crouch: .2 }]], { T: L.T });
  cara(a, L.T, { expr: 'angry', mouth: 'grimace' }); cara(b, L.T, { expr: 'angry', mouth: 'grimace' }); sweat(a, L.T); paar(a, b, L.T, { k: 1, knot: KNOT2, kh: 1.2, sagA: .02, sagB: .02, sa: 'R', sb: 'L' });
  orb(L.k, V(0, 6, 12), null, [22, .05, .1, 46], [19, -.05, .1, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'strain', .6], [.6, 'rope_tight', .6]]);
// 13 «hängt ihr für immer zusammen.» los dos andan juntos a la fuerza, globos chocando
shot(wt('hängt', 1, 16) - .02, 'I', null, L => { stadt(L); const a = EX[14], b = EX[17]; walk(a, L, -1.5, 10, 0, 1.8, 0, 'sad'); walk(b, L, 1.5, 10, 0, 1.8, 2, 'angry'); actuar(a, 0, [[0, { ...walkP(L.T, 0), aLx: .4, aLz: .2 }]], { T: L.T }); actuar(b, 0, [[0, { ...walkP(L.T, 2), aRx: .4, aRz: .2 }]], { T: L.T });
  paar(a, b, L.T, { k: 1, knot: KNOT2 }); crowdAt(L, 0, 0, 6, 12, 20, 15, { mode: 'point', face: V(0, 3, 12) });
  orb(L.k, V(0, 7, 12 + L.lt * 1.8), null, [24, .4, .14, 46], [21, .3, .12, 46]); sh(V(0, 0, 12), 30); }, [[.1, 'squeak', .6], [.5, 'crowd_laugh', .3]]);
// 14 «Und es gibt nur einen Ausweg:» en el Rathaus: un funcionario abre una caja con unas tijeras (zoom lento)
shot(wt('Und', 1, 17.7) - .02, 'F', 'slow', L => { stadt(L); const a = EX[14], b = EX[17]; put(a, -3, 0, -56, .2); put(b, 3, 0, -56, -.2); cara(a, L.T, { expr: 'worried' }); cara(b, L.T, { expr: 'worried' }); paar(a, b, L.T, { k: 1, knot: KNOT2 });
  put(papa, 0, 0, -61, 0); actuar(papa, 0, [[0, GEST.hold]], { T: L.T }); cara(papa, L.T, { expr: 'sus' }); POST.push(() => { const h = handP(papa, 'R'); show(SCHERE, h.x + 1, h.y + .4, h.z + 1, 0, 1.2); SCHERE.rotation.z = -.4; SCHERE.open(.3 + Math.sin(L.T * 3) * .2); });
  orb(L.k, V(0, 6, -58), null, [26, 0, .15, 46], [18, 0, .12, 46]); sh(V(0, 0, -58), 30); }, [[.1, 'drone_low', .4]]);
// 15 «Eine Schnur wird abgeschnitten.» ¡chas! la tijera corta una cuerda
shot(wt('Eine', 1, 19) - .02, 'C', 'punch', L => { stadt(L); const kp = PT(0, 5, -55); const k = clamp((L.lt - .35) / .15);
  POST.push(() => { show(SCHERE, kp.x + .2, kp.y - 1.1, kp.z + .4, 0, 1.0); SCHERE.open(1 - k); }); const s = SEG[2]; s.visible = true; s.set(kp.clone().add(V(-3, -4, 0)), kp.clone().add(V(0, 0, 0)), .2, 0); const s2 = SEG[3]; s2.visible = true; s2.set(kp.clone().add(V(0, 0, 0)), kp.clone().add(V(0, 5 + k * 3, 0)), .1, Math.sin(L.T * 9) * k);
  cm([3.4, 6.8, -41, 0, 5.4, -55, 40], [3.2, 6.8, -42, 0, 5.4, -55, 40], L.k); sh(V(0, 0, -55), 20); }, [[.35, 'snip', 1], [.5, 'whoosh_up', .4]]);
// 16 «Das ist das einzige Mal, dass eine Schere erlaubt ist.» cartel «SCHEREN VERBOTEN» en la plaza; luego «ERLAUBT» sobre el nudo
shot(wt('Das', 1, 20.2) - .02, 'R', null, L => { stadt(L); show(VERBOT, 4, 0, 20, -.3); crowdAt(L, 4, 14, 6, 8, 16, 17, { mode: 'walk' });
  badge('green', 'NUR BEIM KNOTEN', W * .5, H * .2, (L.lt - 1.3) / .2, 1, .8);
  orb(L.k, V(4, 8.2, 20), null, [16, -.35, .05, 46], [12, -.2, .05, 46]); sh(V(4, 0, 20), 30); }, [[.2, 'click_set', .5], [1.4, 'ding', .6]]);
// 17 «Jeder kennt so einen Menschen, der einem immer viel zu nah kommt.» un tipo se pega a todo el mundo; los demás se apartan
shot(wt('Jeder', 1, 22.5) - .02, 'W', null, L => { stadt(L); const c = EX[20]; const x = -6 + L.lt * 3.2; put(c, x, 0, 14, PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, 4), lean: .3, headX: -.1 }]], { T: L.T }); grin(c, L.T);
  [[EX[21], -2], [EX[22], 2], [EX[23], 6]].forEach(([v, x0], i) => { const d = Math.max(0, 1 - Math.abs(x - x0) / 3); put(v, x0 + d * .6, 0, 14 + .9 + d * .6, -PI / 2 + .4); actuar(v, 0, [[0, { ...GEST.recoil, lean: -.28 * d }]], { T: L.T }); cara(v, L.T, { expr: d > .3 ? 'shock' : 'sus' }); });
  orb(L.k, V(0, 6, 14), null, [26, .1, .1, 46], [23, -.1, .1, 46]); sh(V(0, 0, 14), 30); }, [[.3, 'steps', .5], [1.2, 'boing', .5]]);
// 18 «Genau deshalb ließ ich nie jemanden an mich ran.» Paul se aparta de un grupo, brazos cruzados, solo con su globo
shot(wt('Genau', 1, 25) - .02, 'Z', null, L => { stadt(L); const k = easeOut(clamp(L.lt / .8)); put(paul, 2 + k * 3, 0, 14, -.4); actuar(paul, 0, [[0, GEST.cross]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  crowdAt(L, -6, 12, 5, 2, 6, 19, { mode: 'talk', face: V(-6, 2, 20) });
  orb(L.k, V(3.5, 6.5, 14), null, [20, .2, .1, 46], [17, .3, .1, 46]); sh(V(0, 0, 14), 30); }, [[.1, 'step_back', .5]]);
// ---------- b: la Kirmes, el nudo, los padres, pegados (27,5 – 59,7 s) ----------
const SPIN = (T, t0, w = 1.6) => (T - t0) * w;   // ángulo del carrusel
// 19 «Doch dann, am ersten Ferientag» la feria: noria, luces, gente con globos; «FERIEN!»
shot(wt('Doch', 1, 27) - .02, 'Z', null, L => { feld(L); KM.pose(L.T * 1.4, .75); KM.WHEEL.rotation.z = L.T * .12;
  crowdAt(L, KMX, 30, 16, 6, 22, 21, { mode: i => i % 3 ? 'walk' : 'cheer', full: true });
  badge('gold', 'FERIEN!', W * .5, H * .17, (L.lt - .2) / .2, 1, 1.1);
  cm([KMX - 10, 18, 78, KMX, 12, 10, 52], [KMX - 6, 14, 70, KMX, 12, 10, 52], L.k, easeOut); sh(V(KMX, 0, 20), 60); }, [[0, 'crowd', .5], [.2, 'fanfare', .5]]);
// 20 «auf der Kirmes,» Paul llega con su algodón de azúcar (solo, apartado)
shot(wt('auf', 1, 28.5) - .02, 'S', null, L => { feld(L); KM.pose(L.T * 1.4, .75); walk(paul, L, KMX + 2, 30, PI, 2, 0, 'happy');
  crowdAt(L, KMX + 2, 26, 8, 7, 16, 23, { mode: 'walk' });
  orb(L.k, V(KMX + 2, 6, 28 - L.lt * 2), null, [20, PI + .3, .12, 46], [17, PI + .2, .12, 46]); sh(V(KMX, 0, 26), 40); }, [[.1, 'steps', .4], [.3, 'organ', .4]]);
// 21 «sprang mir im Kettenkarussell» Paul en su silla, el carrusel arranca
shot(wt('sprang', 1, 29) - .02, 'W', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.0), phi = .25 + L.k * .3; KM.pose(ang, phi); rider(paul, 0, L); cara(paul, L.T, { expr: 'happy' });
  EX.slice(0, 8).forEach((c, i) => { rider(c, ((2 + i * 2) % 16) || 15, L); cara(c, L.T + i, { expr: 'joy' }); });
  orb(L.k, V(KMX, 12, 0), null, [52, .4, .12, 48], [46, .55, .14, 48]); sh(V(KMX, 0, 0), 50); }, [[0, 'organ', .5], [.3, 'chains', .5]]);
// 22 «jemand von hinten auf den Sitz.» ¡Ronja salta de su silla a la de Paul! él se asusta
shot(wt('jemand', 1, 30.5) - .02, 'C', 'punch', L => { feld(L); const ang = SPIN(L.T, 29, 1.0), phi = .55; KM.pose(ang, phi); rider(paul, 0, L, { aLx: 1.6, aRx: 1.6, aLz: .6, aRz: .6 }); cara(paul, L.T, { expr: 'shock', mouth: 'o' });
  const S = KM.SEATS[0]; const k = easeOut(clamp(L.lt / .35)); attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2 + (1 - k) * 1.5, -1.2 - (1 - k) * 2.5]); actuar(ronja, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: .3, aRz: .3, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  POST.push(() => { const p = hp(paul); const dir = V(Math.sin(ang), 0, -Math.cos(ang)); cam([p.x + 9, p.y + 3.4, p.z + 10], [p.x, p.y - .6, p.z], 46); }); }, [[.05, 'land', .6], [.1, 'girl_laugh', .5]]);
// 23 «Es war Ronja Falk aus meiner Klasse.» primer plano de Ronja riéndose; etiqueta con su nombre
shot(wt('Es', 1, 31.7) - .02, 'F', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.2); KM.pose(ang, .6); rider(paul, 0, L); cara(paul, L.T, { expr: 'shock' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 1.6, aRx: 2.6, aRz: .4, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  badge('tag', 'Ronja Falk · 6b', W * .5, H * .2, (L.lt - .3) / .2);
  POST.push(() => { const p = hp(ronja); cam([p.x + 5.6, p.y + 1.6, p.z + 5.6], [p.x, p.y - .3, p.z], 40); }); }, [[.2, 'girl_laugh', .5]]);
// 24 «Sie wollte mich nur ärgern.» Ronja le tira de la capucha; Paul enfadado
shot(wt('Sie', 1, 33.3) - .02, 'R', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.2); KM.pose(ang, .6); rider(paul, 0, L, { headX: -.2 }); cara(paul, L.T, { expr: 'angry' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 1.6, aRx: 1.9 + Math.sin(L.T * 10) * .3, aRe: .6, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); grin(ronja, L.T, { mouth: 'tongue' }); ronja.blob.visible = false;
  POST.push(() => { const p = hp(paul); cam([p.x - 8, p.y + 2.6, p.z + 8], [p.x, p.y + .2, p.z], 44); }); }, [[.1, 'cloth', .5], [.5, 'girl_laugh', .4]]);
// 25 «Wir drehten uns zwanzig Runden lang,» carrusel a toda velocidad (plano general), contador «20»
shot(wt('Wir', 1, 34.5) - .02, 'W', null, L => { feld(L); const ang = SPIN(L.T, 29, 2.6); KM.pose(ang, 1.0); rider(paul, 0, L); cara(paul, L.T, { expr: 'scared', mouth: 'o' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  EX.slice(0, 8).forEach((c, i) => { rider(c, ((2 + i * 2) % 16) || 15, L); laughF(c, L.T + i); });
  const n = Math.min(20, Math.floor(1 + L.k * 22)); badge('num', String(n), W * .5, H * .16, 1, 1, 1.4);
  orb(L.k, V(KMX, 10, 0), null, [56, .6, .16, 50], [50, .9, .16, 50]); sh(V(KMX, 0, 0), 50); }, [[0, 'whirl', .6], [.6, 'chains', .5], [1.2, 'whirl', .5]]);
// 26 «bis ich nicht mehr wusste, wo oben und unten ist.» cámara que da vueltas; Paul mareado
shot(wt('bis', 1, 35.5) - .02, 'R', null, L => { feld(L); const ang = SPIN(L.T, 29, 2.6); KM.pose(ang, 1.0); rider(paul, 0, L, { headZ: Math.sin(L.T * 5) * .3 }); cara(paul, L.T, { eyes: 'squint', mouth: 'wavy', noBlink: true }); sweat(paul, L.T);
  POST.push(() => { const p = hp(paul); cam([p.x + 5 * Math.cos(L.T * 4), p.y + 1.5, p.z + 5 * Math.sin(L.T * 4)], [p.x, p.y, p.z], 46); camera.up.set(Math.sin(L.T * 3) * .6, 1, 0); camera.lookAt(p); }); }, [[.2, 'dizzy', .6], [1, 'whirl', .5]]);
// 27 «Als ich aussteigen wollte,» el carrusel se para; Paul baja de la silla
shot(wt('Als', 1, 37.9) - .02, 'S', null, L => { feld(L); KM.pose(3.0, 0); const k = clamp(L.lt / 1.0); const S = KM.SEATS[0]; S.s.updateMatrixWorld(true); const sp = S.seat.getWorldPosition(V(0, 0, 0));
  put(paul, sp.x + 2.4 * k, 0, sp.z + 2.6 * k, faceTo(sp, V(KMX + 40, 0, 40))); actuar(paul, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(paul, L.T, { expr: 'tired' });
  put(ronja, sp.x - 1.2, 0, sp.z - .6, faceTo(sp, V(KMX + 40, 0, 40))); actuar(ronja, 0, [[0, { aLx: .3, aRx: .5 }]], { T: L.T }); grin(ronja, L.T);
  POST.push(() => { const p = hp(paul); cam([p.x + 4, 7, p.z + 16], [p.x - 1, 5, p.z], 46); }); }, [[.1, 'step', .5], [.4, 'chains', .3]]);
// 28 «riss es meinen Arm nach hinten.» ¡tirón! el brazo de Paul sale hacia atrás, la cuerda tensa hacia Ronja
shot(wt('riss', 1, 39) - .02, 'C', 'punch', L => { feld(L); KM.pose(3.0, 0); const j = easeOut(clamp(L.lt / .2));
  put(paul, KMX + 12, 0, 16, .5); actuar(paul, 0, [[0, { aLx: -1.2 * j, aLz: .3, lean: -.25 * j, headX: -.2, lLx: -.3, lRx: .3 }]], { T: L.T, weight: false }); cara(paul, L.T, { expr: 'shock', mouth: 'o' });
  put(ronja, KMX + 8, 0, 12.5, .5); actuar(ronja, 0, [[0, { aRx: 1.0 * j, aRz: -.3, lean: .25 * j }]], { T: L.T, weight: false }); cara(ronja, L.T, { expr: 'shock' });
  paar(paul, ronja, L.T, { k: 1, kh: 1.0, sagA: .02, sagB: .02 });
  orb(L.k, V(KMX + 10, 5, 14.5), null, [19, 1.6, .12, 46], [17, 1.5, .12, 46]); sh(V(KMX + 10, 0, 14), 30); }, [[.02, 'rope_tight', .8], [.05, 'ouch', .4]]);
// 29 «Unsere Schnüre hatten sich zu einem dicken Knoten verdreht.» el nudo gordo, rojo y amarillo; los dos globos aplastados (zoom lento)
shot(wt('Unsere', 1, 40.4) - .02, 'Z', 'slow', L => { feld(L); KM.pose(3.0, 0); put(paul, KMX + 10.6, 0, 15, PI / 2 - .3); put(ronja, KMX + 14.4, 0, 15, -PI / 2 + .3); cara(paul, L.T, { expr: 'shock', eyes: 'down' }); cara(ronja, L.T, { expr: 'shock', eyes: 'down' });
  actuar(paul, 0, [[0, { aLx: 1.2, aLz: .1, headX: .35 }]], { T: L.T }); actuar(ronja, 0, [[0, { aRx: 1.2, aRz: .1, headX: .35 }]], { T: L.T });
  paar(paul, ronja, L.T, { k: 1, ks: 1.4, kp: V(KMX + 12.5, 4.6, 16), up: 6 });
  cm([KMX + 12.5, 7, 28, KMX + 12.5, 6, 16, 46], [KMX + 12.5, 6.2, 23, KMX + 12.5, 5.4, 16, 42], L.k); sh(V(KMX + 12, 0, 15), 30); }, [[.2, 'rope_twist', .6]]);
// 30 «Unsere Eltern versuchten es sechs Stunden lang.» cocina: las dos familias alrededor del nudo; reloj «6 Std.»
shot(wt('Unsere', 1, 42.9) - .02, 'W', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'tired' }); cara(ronja, L.T, { expr: 'tired' });
  paar(paul, ronja, L.T, { k: 1, kp: V(KUX, 3.2, 3.6), ks: .8 }); put(mama, KUX - 5, 0, 5.6, .8); put(papa, KUX + 5, 0, 5.6, -.8); put(falk, KUX, 0, -3.4, 0);
  for (const c of [mama, papa, falk]) { actuar(c, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .9, aRe: .9, lean: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); }
  badge('num', `${Math.min(6, 1 + Math.floor(L.k * 6.5))} Std.`, W * .5, H * .16, 1, 1, 1.1);
  cm([KUX, 13, 11, KUX, 4, 1, 50], [KUX - 1, 12, 10.5, KUX, 4, 1.5, 50], L.k); }, [[.1, 'clock_tick', .6], [.7, 'clock_tick', .6]]);
// 31 «Mit Speiseöl,» mamá echa aceite sobre el nudo
shot(wt('Mit', 1, 44.9) - .02, 'S', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'sus' }); cara(ronja, L.T, { expr: 'sus' }); const kp = V(KUX, 3.2, 3.6);
  paar(paul, ronja, L.T, { k: 1, kp, ks: .8 }); put(mama, KUX - 2.6, 0, 6.4, 2.4); actuar(mama, 0, [[0, { aRx: 1.6, aRz: -.2, aRe: .4, lean: .25 }]], { T: L.T }); cara(mama, L.T, { expr: 'determined' });
  POST.push(() => { const h = handP(mama, 'R'); show(OEL, h.x, h.y - .3, h.z, 0, 1); OEL.rotation.z = -2.0; OEL.position.set(kp.x - .6, kp.y + 2.2, kp.z); OILD.forEach((d, i) => { const t = (L.T * 2 + i / 10) % 1; d.visible = true; d.position.set(kp.x - .3 + Math.sin(i) * .1, kp.y + 1.6 - t * 1.6, kp.z); }); });
  cm([KUX + 3, 7, 11.6, KUX - .4, 4.6, 3.6, 42], [KUX + 2.6, 6.8, 11, KUX - .4, 4.6, 3.6, 42], L.k); }, [[.1, 'pour', .6]]);
// 32 «einer Pinzette» papá con las pinzas, la lengua fuera de concentración
shot(wt('einer', 1, 45.5) - .02, 'F', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'worried' }); cara(ronja, L.T, { expr: 'worried' }); const kp = V(KUX, 3.2, 3.6);
  paar(paul, ronja, L.T, { k: 1, kp, ks: .8 }); put(papa, KUX + 3.6, 0, 5.8, -2.4); actuar(papa, 0, [[0, { aRx: 1.5, aRz: .1, aRe: .7, lean: .45, crouch: .3 }]], { T: L.T }); cara(papa, L.T, { expr: 'determined', mouth: 'tongue' });
  POST.push(() => { show(PINZ, kp.x + .2, kp.y + .7, kp.z + .5, 0, 1); PINZ.rotation.z = .4 + Math.sin(L.T * 12) * .1; });
  cm([KUX - 4, 7.4, 12, KUX, 5, 5, 42], [KUX - 3.6, 7.2, 11.4, KUX, 5, 5, 42], L.k); }, [[.1, 'tweezers', .6]]);
// 33 «und Opas Lupe.» Opa con la lupa: su ojo enorme
shot(wt('und', 1, 46) - .02, 'I', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); const kp = V(KUX, 3.2, 3.6); paar(paul, ronja, L.T, { k: 1, kp, ks: .8 });
  put(opa, KUX, 0, 7.2, PI); actuar(opa, 0, [[0, { aRx: 1.5, aRe: .9, lean: .5, crouch: .4, headX: .3 }]], { T: L.T }); cara(opa, L.T, { expr: 'sus', eyes: 'wide' });
  POST.push(() => { const h = hp(opa); show(LUPE, h.x + .1, h.y + .3, h.z - 1.2, PI, 1.4); });
  POST.push(() => { const h = hp(opa); cam([h.x + 5.4, h.y + 2.2, h.z - 5.4], [h.x - .4, h.y - .2, h.z - 1.2], 42); }); }, [[.1, 'hmm', .5]]);
// 34 «Und jeder Erwachsene sagte:» los adultos niegan con la cabeza
shot(wt('Und', 1, 47.2) - .02, 'W', null, L => { kueche(L); [[mama, -4.5], [papa, -1.5], [falk, 1.5], [opa, 4.5]].forEach(([c, x], i) => { put(c, KUX + x, 0, 0, 0); actuar(c, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 7 + i) * .35 }]], { T: L.T }); cara(c, L.T, { expr: 'sad' }); });
  cm([KUX, 7.5, 11.6, KUX, 6.5, 0, 52], [KUX, 7.2, 11, KUX, 6.5, 0, 52], L.k); }, [[.1, 'sigh', .5]]);
// 35 «Der geht nie wieder auf.» el nudo bajo la lámpara (golpe)
shot(wt('Der', 1, 48.3) - .02, 'C', 'punch', L => { kueche(L, { dim: 1 }); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); const kp = V(KUX, 3.2, 3.6); paar(paul, ronja, L.T, { k: 1, kp, ks: .9 });
  cara(paul, L.T, { expr: 'shock' }); cara(ronja, L.T, { expr: 'shock' });
  cm([KUX, 5, 9, KUX, 3.4, 3.6, 34], [KUX, 4.8, 8.4, KUX, 3.4, 3.6, 34], L.k); }, [[0, 'gong_low', .6]]);
// 36 «Also ging Ronja ab jetzt überall mit,» andan por la plaza atados; Paul delante enfurruñado, Ronja detrás
shot(wt('Also', 1, 49.6) - .02, 'W', null, L => { stadt(L); walk(paul, L, -1.6, 4, 0, 2.2, 0, 'angry'); walk(ronja, L, 1.6, 4, 0, 2.2, 2, 'neutral'); paar(paul, ronja, L.T, { k: 1 });
  crowdAt(L, 0, 6, 8, 9, 20, 25, { mode: 'walk' });
  orb(L.k, V(0, 7, 4 + L.lt * 2.2), null, [24, .1, .12, 46], [21, 0, .12, 46]); sh(V(0, 0, 8), 40); }, [[.1, 'steps', .5]]);
// 37 «wo ich hinging.» a la panadería, a la escuela, al fútbol: puesto de pretzels
shot(wt('wo', 1, 50.8) - .02, 'S', null, L => { stadt(L); put(paul, 27, 0, 30, -.5); put(ronja, 30.6, 0, 31.6, -.5); actuar(paul, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); cara(paul, L.T, { expr: 'sus' }); actuar(ronja, 0, [[0, { aLx: .3 }]], { T: L.T }); grin(ronja, L.T); paar(paul, ronja, L.T, { k: 1 });
  POST.push(() => { const h = handP(paul, 'R'); show(BREZEL, h.x, h.y, h.z + .4, 0, 1.4); });
  orb(L.k, V(28.8, 6, 31), null, [19, -.9, .12, 46], [17, -.7, .12, 46]); sh(V(30, 0, 30), 30); }, [[.1, 'bell_shop', .5], [.5, 'crunch', .4]]);
// 38 «Mit vierzig Zentimetern Schnur zwischen uns.» primer plano de la cuerda entre los dos: «40 cm»
shot(wt('vierzig') - .02, 'F', null, L => { stadt(L); put(paul, -1.6, 0, 10, .25); put(ronja, 1.6, 0, 10, -.25); actuar(paul, 0, [[0, { aLx: .6, aLz: .3 }]], { T: L.T }); actuar(ronja, 0, [[0, { aRx: .6, aRz: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'bored' }); cara(ronja, L.T, { expr: 'sus' });
  paar(paul, ronja, L.T, { k: 1, kh: .2, ks: .7, sagA: .3, sagB: .3 }); badge('big', '40 cm', W * .5, H * .26, (L.lt - .3) / .2, 1, 1.1);
  orb(L.k, V(0, 4.4, 10), null, [15, 0, .08, 44], [13, 0, .08, 44]); sh(V(0, 0, 10), 20); }, [[.3, 'measure', .6]]);
// 39 «Sie schlief auf einer Luftmatratze neben meinem Bett.» cuarto de noche: Paul en la cama, Ronja en el colchón; los globos en el techo
shot(wt('Sie', 1, 54.2) - .02, 'B', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); sleepF(paul, L.T); lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L); sleepF(ronja, L.T);
  paar(paul, ronja, L.T, { k: 1, kp: V(ZPX - 4.4, 4.2, -4), up: 7.5 });
  cm([ZPX + 6, 12, 10, ZPX - 4.5, 3.6, -4.5, 50], [ZPX + 5, 11.5, 9, ZPX - 4.5, 3.8, -4.5, 50], L.k); }, [[.1, 'snore', .4], [.6, 'squeak', .3]]);
// 40 «Und vor dem Badezimmer warteten wir» Ronja espera fuera del baño (la cuerda pasa por debajo de la puerta)
shot(wt('Und', 1, 56.4) - .02, 'W', null, L => { flurS(L); put(ronja, FLX + 3.6, 0, -6.6, -2.4); actuar(ronja, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 2) * .2 }]], { T: L.T }); cara(ronja, L.T, { expr: 'bored' });
  POST.push(() => { const h = handP(ronja, 'R'); const s = SEG[0]; s.visible = true; s.set(h, V(FLX + .2, .2, -9.6), .6, 0); balPlace(ronja, L.T, {}); });
  orb(L.k, V(FLX + 2, 5.5, -7.5), null, [15, .5, .1, 48], [13, .4, .1, 48]); }, [[.2, 'toilet_flush', .4], [.6, 'tap_foot', .5]]);
// 41 «abwechselnd.» y ahora le toca a Paul esperar fuera
shot(wt('abwechselnd') - .02, 'S', null, L => { flurS(L); put(paul, FLX - 3.6, 0, -6.6, 2.4); actuar(paul, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 2) * .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'bored' });
  POST.push(() => { const h = handP(paul, 'L'); const s = SEG[0]; s.visible = true; s.set(h, V(FLX - .2, .2, -9.6), .6, 0); balPlace(paul, L.T, {}); });
  orb(L.k, V(FLX - 2, 5.5, -7.5), null, [15, -.5, .1, 48], [13, -.4, .1, 48]); }, [[.2, 'tap_foot', .5]]);
// 42 «Ich hasste jede einzelne Sekunde.» Paul furioso, brazos cruzados (golpe)
shot(wt('Ich', 1, 58.2) - .02, 'C', 'punch', L => { stadt(L); put(paul, -1.6, 0, 10, .2); put(ronja, 1.6, 0, 10, -.2); actuar(paul, 0, [[0, GEST.cross]], { T: L.T }); cara(paul, L.T, { expr: 'furious' }); actuar(ronja, 0, [[0, { aRx: .4 }]], { T: L.T }); cara(ronja, L.T, { expr: 'sus' }); paar(paul, ronja, L.T, { k: 1 });
  onFace(paul, 4.2, .2, -.6, 40, L.k, 3.8); sh(V(0, 0, 10), 20); }, [[0, 'grr', .5]]);
// ---------- c: el secreto de cada noche, la confesión, la Seifenkiste y el tejado (59,7 – 101,3 s) ----------
const KPB = V(ZPX - 4.4, 4.0, -4);   // nudo entre la cama y el colchón
const lieCam = (c, d = 9, side = 1.6, k = 0, d2 = null) => POST.push(() => { const h = hp(c); const dd = lerp(d, d2 ?? d * .86, easeInOut(k)); cam([h.x + side, Math.min(14.5, h.y + dd), h.z + dd * .4], [h.x, h.y, h.z - .4], 40); });
function noche(L, kk = 1, o = {}) { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L, o.pp || {}); lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L, o.rp || {}); paar(paul, ronja, L.T, { k: kk, kp: o.kp || KPB, up: 7.5, ks: o.ks ?? .8 }); }
// 43 «Deshalb griff ich jede Nacht, sobald sie schlief,» noche: Ronja duerme; Paul abre los ojos y la mira
shot(wt('Deshalb', 1, 59.6) - .02, 'B', null, L => { noche(L); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'sus', eyes: 'side_r' });
  cm([ZPX - 4.4, 10, 8, ZPX - 4.4, 3, -4, 48], [ZPX - 5, 9, 7, ZPX - 5, 3, -4.5, 48], L.k); }, [[.1, 'crickets', .4]]);
// 44 «im Dunkeln nach dem Knoten» la mano de Paul avanza a oscuras hacia el nudo
shot(wt('im', 1, 61.2) - .02, 'S', null, L => { noche(L, 1, { pp: { aLx: .2, aLz: -1.2 - L.k * .4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 2, 7.5, 4, ZPX - 4.4, 4, -4, 40], [ZPX - 2.4, 7, 3, ZPX - 4.4, 4, -4, 38], L.k); }, [[.2, 'sheets', .5]]);
// 45 «und löste eine Schlinge.» primer plano: los dedos sacan un lazo del nudo
shot(wt('und', 1, 62.6) - .02, 'Z', null, L => { noche(L, 1 - L.k * .08, { pp: { aLx: .2, aLz: -1.6 }, ks: 1 }); sleepF(ronja, L.T);
  POST.push(() => { const s = SEG[2]; s.visible = true; s.set(KPB.clone().add(V(.4, .2, .3)), KPB.clone().add(V(.9 + L.k * .6, .9 + L.k * .4, .5)), .1, 0, .05); });
  cm([ZPX - 3.4, 5.4, -1.4, ZPX - 4.4, 4, -4, 32], [ZPX - 3.6, 5.2, -1.9, ZPX - 4.4, 4, -4, 30], L.k); }, [[.2, 'rope_slip', .6]]);
// 46 «Nur eine oder zwei pro Nacht.» la casa por fuera bajo la luna; «1» … «2»
shot(wt('Nur', 1, 63.8) - .02, 'I', null, L => { haus(L, { night: 1 });
  badge('num', L.lt < .7 ? '1' : '2', W * .5, H * .2, 1, 1, 1.4); badge('tag', 'pro Nacht', W * .5, H * .29, (L.lt - .1) / .2);
  orb(L.k, V(PHX - 6, 10, -8), null, [52, .2, .16, 46], [46, .1, .14, 46]); sh(V(PHX, 0, -6), 40); }, [[.1, 'owl', .4], [.7, 'pop', .4]]);
// 47 «Damit sie nichts merkt.» Ronja duerme tranquila (primer plano)
shot(wt('Damit', 1, 65.3) - .02, 'F', null, L => { noche(L); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'sus' });
  lieCam(ronja, 8.6, 1.4, L.k); }, [[.1, 'snore', .4]]);
// 48 «Ich wollte allen Erwachsenen beweisen,» Paul decidido, de día en su cuarto (los dos atados haciendo los deberes)
shot(wt('Ich', 1, 66.3) - .02, 'W', null, L => { zimmer(L); sit(paul, ZPX + 6.4, 2.6, -5.4, PI, L, { aLx: 1.2, aRx: 1.0, aLe: 1.0 }); sit(ronja, ZPX + 10.4, 2.6, -5.4, PI, L, { aLx: 1.2, aRx: 1.2 }); cara(paul, L.T, { expr: 'determined' }); cara(ronja, L.T, { expr: 'bored' });
  paar(paul, ronja, L.T, { k: .85, kp: V(ZPX + 8.4, 3.8, -6.4) });
  cm([ZPX + 8.4, 7.4, -11.6, ZPX + 8.4, 5.6, -5, 52], [ZPX + 8, 7.2, -11.4, ZPX + 8, 5.8, -4, 52], L.k); }, [[.1, 'pencil', .5]]);
// 49 «dass sie falsch lagen.» los adultos en la cocina negando; «FALSCH!»
shot(wt('dass', 1, 67.4) - .02, 'C', null, L => { kueche(L); [[mama, -3], [papa, 0], [opa, 3]].forEach(([c, x], i) => { put(c, KUX + x, 0, 0, 0); actuar(c, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 7 + i) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'smug' }); });
  badge('red', 'FALSCH!', W * .5, H * .2, (L.lt - .2) / .2, 1, 1.1);
  cm([KUX, 7.5, 11, KUX, 6.5, 0, 50], [KUX, 7.3, 10.4, KUX, 6.5, 0, 50], L.k); }, [[.2, 'buzzer', .5]]);
// 50 «Aber manchmal, wenn ich mich umdrehte,» Paul se da la vuelta en la cama
shot(wt('Aber', 1, 68.6) - .02, 'B', null, L => { const k = easeInOut(clamp(L.lt / 1.0)); noche(L); POST.unshift(() => {}); paul.root.rotation.z = -k * .9; sleepF(ronja, L.T); cara(paul, L.T, { expr: 'tired' });
  cm([ZPX - 6, 10, 7, ZPX - 6, 3.6, -4, 46], [ZPX - 6, 9.6, 6.4, ZPX - 6, 3.6, -4, 46], L.k); }, [[.2, 'sheets', .6]]);
// 51 «schlief Ronja gar nicht.» Ronja tiene los ojos abiertos (zoom lento)
shot(wt('schlief', 1, 69.9) - .02, 'Z', 'slow', L => { noche(L); paul.root.rotation.z = -.9; cara(ronja, L.T, { eyes: 'side_l', mouth: 'flat', noBlink: true }); cara(paul, L.T, { expr: 'shock' });
  lieCam(ronja, 10.4, 1.2, L.k, 7.4); }, []);
// 52 «Sie lag einfach da. Und sah mich an.» desde el lado de Paul: Ronja lo mira a la luz de la luna
shot(wt('Sie', 1, 71.3) - .02, 'F', null, L => { noche(L, 1, { rp: { aRx: .2 } }); paul.root.rotation.z = -.9; ronja.root.rotation.z = .5; cara(ronja, L.T, { eyes: 'normal', mouth: 'flat' }); cara(paul, L.T, { expr: 'shock' });
  lieCam(ronja, 8.4, -2.6, L.k); }, [[.2, 'heartbeat', .5]]);
// 53 «In einer dieser Nächte flüsterte sie:» plano cenital de los dos tumbados
shot(wt('In', 1, 73.2) - .02, 'B', null, L => { noche(L); paul.root.rotation.z = -.6; ronja.root.rotation.z = .5; cara(ronja, L.T, { expr: 'sad' }); cara(paul, L.T, { expr: 'neutral' });
  cm([ZPX - 4.6, 14.6, 2, ZPX - 4.6, 2, -5.4, 56], [ZPX - 4.6, 14.4, 1.2, ZPX - 4.6, 2, -5.4, 54], L.k); }, [[.1, 'crickets', .4]]);
// 54 «Noch nie ist jemand so lange bei mir geblieben,» Ronja susurra, triste
shot(wt('Noch', 1, 74.8) - .02, 'F', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; talk(ronja, L.T, L.t0, L.t1, 'sad');
  lieCam(ronja, 7.6, -2.2, L.k); }, []);
// 55 «ohne dass er musste.» Paul la escucha, sorprendido
shot(wt('ohne', 1, 76) - .02, 'S', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; talk(ronja, L.T, L.t0, L.t1, 'sad'); cara(paul, L.T, { expr: 'worried' });
  lieCam(paul, 7.6, 2.2, L.k); }, []);
// 56 «Ich wusste nicht, was ich sagen sollte.» Paul se sonroja, mira al techo
shot(wt('Ich', 1, 77.4) - .02, 'W', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.3; cara(paul, L.T, { expr: 'confused', eyes: 'up' }); cara(ronja, L.T, { expr: 'sad' });
  lieCam(paul, 8.4, 1, L.k); }, [[.2, 'gulp', .5]]);
// 57 «Also sagte ich: Bei mir auch nicht.» los dos se miran y sonríen
shot(wt('Also', 1, 78.7) - .02, 'I', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; if (L.T > 79.7) talk(paul, L.T, 79.7, 80.6, 'warm'); else cara(paul, L.T, { expr: 'warm' }); cara(ronja, L.T, { expr: L.T > 80.3 ? 'smile' : 'sad', eyes: L.T > 80.3 ? 'happy' : undefined });
  cm([ZPX - 4.6, 9.4, 3.6, ZPX - 4.6, 3, -4.6, 44], [ZPX - 4.6, 8.8, 2.8, ZPX - 4.6, 3, -4.6, 42], L.k); }, [[.9, 'sparkle', .4]]);
// 58 «Wir bauten zusammen eine Seifenkiste» de día delante del garaje: martillazos, la Seifenkiste a medio hacer
shot(wt('Wir', 1, 80.5) - .02, 'W', null, L => { haus(L); show(KISTE, PHX + 20, 0, 12, PI / 2); put(paul, PHX + 17, 0, 14.2, .9); put(ronja, PHX + 23, 0, 14.2, -.9);
  actuar(paul, 0, [[0, { aRx: 1.2 + Math.max(0, Math.sin(L.T * 9)) * 1.2, aRe: .6, lean: .25, crouch: .2 }]], { T: L.T }); grin(paul, L.T); actuar(ronja, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .6, aRe: .6, lean: .3, crouch: .2 }]], { T: L.T }); laughF(ronja, L.T);
  paar(paul, ronja, L.T, { k: .7, kh: 3.2 }); POST.push(() => { const h = handP(paul, 'R'); show(HAMMER, h.x, h.y, h.z, 0, 1.2); HAMMER.rotation.x = -1.2; });
  orb(L.k, V(PHX + 20, 5, 13), null, [24, .3, .14, 46], [21, .2, .12, 46]); sh(V(PHX + 20, 0, 12), 30); }, [[.1, 'hammer', .6], [.4, 'hammer', .5], [.8, 'saw', .4], [1.2, 'hammer', .5]]);
// 59 «und blieben viel zu lange wach.» la misma Seifenkiste terminada, de noche, bajo la lámpara del garaje; bostezos
shot(wt('und', 1, 81.8) - .02, 'B', null, L => { haus(L, { night: 1 }); show(KISTE, PHX + 20, 0, 12, PI / 2); show(LAMPE, PHX + 26, 0, 10); sit(paul, PHX + 18.4, 2.4, 12.4, 0, L, { aLx: .4 }); sit(ronja, PHX + 21.4, 2.4, 12.4, 0, L, { aRx: .4 });
  cara(paul, L.T, { expr: 'yawn' }); cara(ronja, L.T, { expr: 'sleepy' }); paar(paul, ronja, L.T, { k: .7 }); FILL.intensity = 60; FILL.color.setRGB(1, .85, .6);
  orb(L.k, V(PHX + 20, 5, 12), null, [22, .1, .12, 46], [19, 0, .1, 46]); sh(V(PHX + 20, 0, 12), 30); }, [[.2, 'yawn', .6], [.6, 'crickets', .4]]);
// 60 «In der Nacht der Sternschnuppen» cielo nocturno sobre el pueblo con estrellas fugaces
shot(wt('In', 1, 83.4) - .02, 'Z', null, L => { haus(L, { night: 1 }); TINT = null; sterne(L.T, 5, 2, .05, .35);
  cm([PHX - 20, 6, 60, PHX + 10, 40, -40, 56], [PHX - 18, 8, 56, PHX + 10, 46, -40, 56], L.k); }, [[.2, 'sparkle', .5], [.9, 'whoosh_soft', .3]]);
// 61 «kletterten wir auf unser Garagendach.» suben por la escalera al tejado del garaje
shot(wt('kletterten', 1, 84.5) - .02, 'S', null, L => { haus(L, { night: 1 }); show(LEITER, PHX + 14.6, 0, 2.6, 0); const k = clamp(L.lt / 1.4);
  put(paul, PHX + 14.6, 4 + k * 5.4, 3.6, PI); actuar(paul, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 8) * .3, aRx: 2.6 - Math.sin(L.T * 8) * .3, lLx: .8 + Math.sin(L.T * 8) * .4, lRx: .8 - Math.sin(L.T * 8) * .4, lLk: .8, lRk: .8 }]], { T: L.T, weight: false }); paul.blob.visible = false;
  put(ronja, PHX + 14.6, Math.max(0, -1.4 + k * 5.4), 3.6, PI); actuar(ronja, 0, [[0, { aLx: 2.6 - Math.sin(L.T * 8) * .3, aRx: 2.6 + Math.sin(L.T * 8) * .3, lLx: .8, lRx: .8, lLk: .8, lRk: .8 }]], { T: L.T, weight: false }); ronja.blob.visible = false;
  cara(paul, L.T, { expr: 'happy' }); cara(ronja, L.T, { expr: 'happy' }); sterne(L.T, 2, 4, .04, .15);
  cm([PHX + 24, 6, 18, PHX + 14.6, 7, 3, 50], [PHX + 22, 9, 17, PHX + 14.6, 9, 3, 50], L.k); }, [[.1, 'ladder', .6], [.7, 'ladder', .5]]);
// 62 «Sie legte ihren Kopf auf meine Schulter.» sentados en el borde del tejado; ella apoya la cabeza en su hombro
shot(wt('Sie', 1, 86) - .02, 'B', null, L => { haus(L, { night: 1 }); const k = easeInOut(clamp(L.lt / .9)); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.6, 9.6, 1.4, 0, L, { aRx: .3, lean: .1 * k, headZ: .55 * k }); ronja.root.position.x -= .5 * k; ronja.root.rotation.z = .2 * k;
  cara(paul, L.T, { expr: 'shock', eyes: 'side_r' }); cara(ronja, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); paar(paul, ronja, L.T, { k: .6, up: 6.6 }); sterne(L.T, 2, 6, .04, .16);
  cm([PHX + 19.5, 13, 16, PHX + 19.5, 11.4, 1.4, 42], [PHX + 19.5, 12.6, 13.6, PHX + 19.5, 11.6, 1.4, 40], L.k); }, [[.3, 'cloth', .4]]);
// 63 «Und über uns lehnten sich unsere Ballons aneinander.» la cámara sube a los dos globos que se tocan; estrellas detrás (zoom lento)
shot(wt('Und', 1, 87.5) - .02, 'I', 'slow', L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { expr: 'warm' }); sleepF(ronja, L.T);
  paar(paul, ronja, L.T, { k: .6, up: 6.6, gap: 2.9, sway: .2 }); sterne(L.T, 3, 7, .04, .3);
  cm([PHX + 19.3, 14, 13, PHX + 19.3, 13, 1.4, 44], [PHX + 19.3, 18, 12, PHX + 19.3, 20, 1.6, 44], L.k); }, [[.2, 'squeak', .3], [.6, 'music_box', .5]]);
// 64 «Dreiundzwanzig Sternschnuppen lang blieb sie so.» el cielo con estrellas fugaces; contador hasta «23»
shot(wt('Dreiundzwanzig', 1, 90) - .02, 'F', null, L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { expr: 'happy', eyes: 'up' }); sleepF(ronja, L.T); paar(paul, ronja, L.T, { k: .6, up: 6.6 });
  sterne(L.T, 7, 9, .03, .3); badge('num', String(Math.min(23, 1 + Math.floor(L.k * 24))), W * .5, H * .44, 1, 1, 1.3);
  cm([PHX + 19.3, 4, 22, PHX + 19.3, 26, -20, 56], [PHX + 19.3, 4.4, 21, PHX + 19.3, 28, -20, 56], L.k); }, [[.1, 'sparkle', .4], [.8, 'sparkle', .4], [1.5, 'sparkle', .4]]);
// 65 «Und ich wollte nicht, dass sie sich bewegt.» primer plano de Paul sonriendo, ella en su hombro
shot(wt('Und', 1, 92.3) - .02, 'B', null, L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { eyes: 'happy', mouth: 'smile', noBlink: true }); sleepF(ronja, L.T); paar(paul, ronja, L.T, { k: .6, up: 6.6 });
  sterne(L.T, 2, 11, .03, .12); cm([PHX + 19.2, 12.8, 13, PHX + 19.2, 11.8, 1.4, 40], [PHX + 19.2, 12.6, 11.6, PHX + 19.2, 11.9, 1.4, 38], L.k); }, [[.1, 'heartbeat', .4]]);
// 66 «In dieser Nacht griff ich nach dem Knoten.» otra vez en la cama; la mano hacia el nudo (ya más pequeño)
shot(wt('In', 1, 94) - .02, 'B', null, L => { noche(L, .3, { pp: { aLx: .2, aLz: -1.4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 2.4, 7.4, 3.4, ZPX - 4.4, 4, -4, 40], [ZPX - 2.6, 7, 2.6, ZPX - 4.4, 4, -4, 38], L.k); }, [[.2, 'sheets', .5]]);
// 67 «Er war fast weg.» primer plano: queda un nudito
shot(wt('Er', 1, 95.5) - .02, 'Z', null, L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); sleepF(ronja, L.T);
  cm([ZPX - 3.4, 5.4, -1.6, ZPX - 4.4, 4, -4, 30], [ZPX - 3.6, 5.2, -2.1, ZPX - 4.4, 4, -4, 28], L.k); }, [[.1, 'ding_soft', .5]]);
// 68 «Noch ein paar Nächte, und wir wären frei.» Paul mira a Ronja dormida, dudando
shot(wt('Noch', 1, 96.5) - .02, 'S', null, L => { noche(L, .12); paul.root.rotation.z = -.6; sleepF(ronja, L.T); cara(paul, L.T, { expr: 'worried' });
  lieCam(paul, 8, 2.4, L.k); }, []);
// 69 «Also hörte ich auf.» retira la mano (zoom lento)
shot(wt('Also', 1, 98.1) - .02, 'F', 'slow', L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.4 + L.k * 1.4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'warm' });
  cm([ZPX - 3, 8, 3, ZPX - 5.6, 3.8, -4.4, 42], [ZPX - 3.4, 7.2, 1.4, ZPX - 5.6, 3.8, -4.4, 40], L.k); }, []);
// 70 «Ich zog die Schlingen wieder fest.» el nudo vuelve a crecer
shot(wt('Ich', 1, 99.1) - .02, 'Z', null, L => { noche(L, .12 + L.k * .7, { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); sleepF(ronja, L.T);
  cm([ZPX - 3.4, 5.4, -1.6, ZPX - 4.4, 4, -4, 30], [ZPX - 3.6, 5.2, -2.1, ZPX - 4.4, 4, -4, 28], L.k); }, [[.1, 'rope_tight', .5]]);
// 71 «Und ließ sie so.» Paul se tumba sonriendo; los dos duermen
shot(wt('Und', 1, 100.2) - .02, 'B', null, L => { noche(L, .85); sleepF(ronja, L.T); cara(paul, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true });
  cm([ZPX + 6, 12, 10, ZPX - 4.5, 3.6, -4.5, 50], [ZPX + 6.6, 12.6, 10.6, ZPX - 4.5, 3.6, -4.5, 52], L.k); }, [[.2, 'music_box', .4]]);
// ---------- d: la mudanza y la noche de las tijeras (101,3 – 140,3 s) ----------
// 72 «Doch dann, am Dienstag,» calendario en la pared de la cocina: «DIENSTAG»
shot(wt('Doch', 1, 101) - .02, 'W', null, L => { kueche(L); show(KAL2, KUX + 2.8, 9.4, -12.5, 0, 1.3); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'happy' }); grin(ronja, L.T); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  cm([KUX + 1, 8.6, -4, KUX + 2.8, 9.4, -12.5, 40], [KUX + 1.6, 8.8, -5.6, KUX + 2.8, 9.4, -12.5, 40], L.k); }, [[.1, 'page', .5]]);
// 73 «stand ihre Mutter in unserer Küche.» Frau Falk entra en la cocina
shot(wt('stand', 1, 102) - .02, 'S', null, L => { kueche(L); const k = easeOut(clamp(L.lt / .8)); put(falk, KUX + 12 - k * 5, 0, 6, -PI / 2); actuar(falk, 0, [[0, k < 1 ? walkP(L.T, 1) : GEST.idle]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'neutral', eyes: 'side_r' }); cara(ronja, L.T, { expr: 'worried', eyes: 'side_r' }); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  cm([KUX - 6, 8, 11, KUX + 3, 5.4, 3, 50], [KUX - 5, 7.6, 10.6, KUX + 3, 5.4, 3, 50], L.k); }, [[.1, 'door_open', .6], [.4, 'steps', .4]]);
// 74 «Mit einem Umzugskarton unter dem Arm.» la caja «MÜNCHEN»
shot(wt('Mit', 1, 103.5) - .02, 'Z', null, L => { kueche(L); put(falk, KUX + 7, 0, 6, -PI / 2 + .3); actuar(falk, 0, [[0, { aRx: .6, aRz: .2, aRe: 1.2 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  POST.push(() => { const h = handP(falk, 'R'); show(KARTON, h.x, h.y - 1.4, h.z + .4, -PI / 2 + .3, 1); });
  POST.push(() => { const p = wpos(KARTON); cam([p.x - 5.2, p.y + 2.6, p.z + 3.6], [p.x, p.y + 1.6, p.z], 40 - L.k * 3); }); }, [[.1, 'box', .6]]);
// 75 «Neuer Job.» el móvil con la oferta de trabajo
shot(wt('Neuer') - .02, 'C', 'punch', L => { kueche(L); put(falk, KUX + 7, 0, 6, -PI / 2 + .3); actuar(falk, 0, [[0, { aLx: 1.7, aLz: -.1, aLe: 1.3 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  POST.push(() => { const h = handP(falk, 'L'); show(PHONE, h.x - .5, h.y + .8, h.z, -PI / 2 + .3, 1.3); });
  POST.push(() => { const p = wpos(PHONE); cam([p.x - 3.6, p.y + .4, p.z + 1.1], [p.x, p.y, p.z], 36); }); }, [[0, 'phone_buzz', .6]]);
// 76 «In München, siebenhundert Kilometer weit weg.» el cartel de carretera «München 700 km»
shot(wt('In', 1, 106) - .02, 'W', null, L => { haus(L); show(WEG, PHX - 30, 0, 32, .3); crowdAt(L, PHX - 30, 30, 0, 1, 2, 1, {});
  orb(L.k, V(PHX - 30, 8.4, 32), null, [18, .4, .05, 46], [14, .3, .05, 46]); sh(V(PHX - 30, 0, 32), 30); }, [[.1, 'car_pass', .5]]);
// 77 «Am Samstag würden sie fahren.» calendario: «SAMSTAG» marcado en rojo
shot(wt('Am', 1, 108) - .02, 'I', null, L => { kueche(L); show(KAL, KUX + 2.8, 9.4, -12.5, 0, 1.3);
  cm([KUX + 2.8, 9.6, -6.4, KUX + 2.8, 9.4, -12.5, 36], [KUX + 2.8, 9.6, -7.8, KUX + 2.8, 9.4, -12.5, 34], L.k); }, [[.2, 'marker', .6]]);
// 78 «Keiner sprach es aus.» silencio en la cocina: todos miran al suelo
shot(wt('Keiner') - .02, 'B', null, L => { kueche(L, { dim: 1 }); sit(paul, KUX - 1.6, 1.6, 2, 0, L, { headX: .3 }); sit(ronja, KUX + 1.6, 1.6, 2, 0, L, { headX: .3 }); cara(paul, L.T, { expr: 'sad' }); cara(ronja, L.T, { expr: 'sad' }); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  [[mama, -5, 5.6, .8], [papa, 5, 5.6, -.8], [falk, 0, -3.4, 0]].forEach(([c, x, z, r]) => { put(c, KUX + x, 0, z, r); actuar(c, 0, [[0, { headX: .35, aLx: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'sad' }); });
  cm([KUX, 13, 11.4, KUX, 4, 1, 52], [KUX, 12.4, 10.8, KUX, 4, 1, 52], L.k); }, [[.1, 'clock_tick', .5], [.6, 'clock_tick', .5]]);
// 79 «Aber jeder in dieser Küche dachte es.» barrido lento por las caras: mamá, papá, Frau Falk
shot(wt('Aber', 1, 110) - .02, 'W', null, L => { kueche(L, { dim: 1 }); [[mama, -4], [papa, 0], [falk, 4]].forEach(([c, x]) => { put(c, KUX + x, 0, 2, 0); actuar(c, 0, [[0, { headX: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); });
  cm([KUX - 5, 7, 12, KUX - 3, 6.4, 2, 44], [KUX + 5, 7, 12, KUX + 3, 6.4, 2, 44], L.k); }, [[.2, 'drone_low', .4]]);
// 80 «Eine Schnur musste abgeschnitten werden.» las tijeras sobre la mesa (zoom lento)
shot(wt('Eine', 1, 111.5) - .02, 'F', 'slow', L => { kueche(L, { dim: 1 }); show(SCHERE, KUX, 2.7, 1, 0, 1); SCHERE.rotation.set(-PI / 2, 0, .6);
  cm([KUX + 1, 6, 7, KUX, 2.7, 1, 40], [KUX + .5, 4.4, 3.6, KUX, 2.7, 1, 36], L.k); }, []);
// Ronja sentada en su colchón, girada hacia Paul y un poco hacia la cámara
const RRY = -PI / 2 + .55, RON = (L, pose = {}) => sit(ronja, ZPX - 1.4, 1.6, -3.2, RRY, L, pose);
const ronCam = (d, k = 0, d2 = null, dy = 0, side = 0) => POST.push(() => onFace(ronja, d, dy, side, 40, k, d2));
const scherAt = (p, open = .2, s = 1) => { show(SCHERE2, p.x, p.y, p.z, 0, s); SCHERE2.rotation.set(0, .5, PI - .25); SCHERE2.open(open); };
// 81 «In dieser Nacht wachte ich auf,» Paul abre los ojos en la oscuridad
shot(wt('In', 1, 113) - .02, 'B', null, L => { noche(L, .85); RON(L, { headX: .2 }); cara(ronja, L.T, { expr: 'sad' }); cara(paul, L.T, { eyes: L.lt < .35 ? 'closed' : 'wide', mouth: 'flat', noBlink: true });
  lieCam(paul, 8, 1.4, L.k); }, [[.35, 'gasp', .4]]);
// 82 «weil die Luftmatratze quietschte.» el colchón se hunde: Ronja se incorpora
shot(wt('weil', 1, 114) - .02, 'S', null, L => { noche(L, .85); const k = easeOut(clamp(L.lt / .7)); const j = Math.sin(L.T * 14) * .08 * (1 - k); MATR.position.y = Math.max(0, j);
  if (k < 1) { lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L); ronja.root.rotation.x = -PI / 2 + k * 1.4; } else RON(L); cara(ronja, L.T, { expr: 'determined' }); cara(paul, L.T, { expr: 'shock' });
  cm([ZPX - 6.4, 8.6, 4.4, ZPX - 1.6, 3.6, -3, 44], [ZPX - 6, 8.2, 3.6, ZPX - 1.6, 3.8, -3, 44], L.k); POST.push(() => { MATR.position.y = 0; }); }, [[.05, 'squeak', .8], [.4, 'squeak', .7]]);
// 83 «Ronja saß im Dunkeln.» Ronja sentada en la oscuridad, la luna por la ventana
shot(wt('Ronja', 1, 115.8) - .02, 'F', null, L => { noche(L, .85); RON(L, { headX: .25 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' }); cara(paul, L.T, { expr: 'shock' }); ronCam(7.4, L.k, 6.4, .6, -1); }, [[.2, 'heartbeat', .6]]);
// 84 «Mit Mamas großer Stoffschere in der Hand.» la tijera grande brilla en su mano
shot(wt('Mit', 1, 117) - .02, 'Z', null, L => { noche(L, .85); RON(L, { aRx: 1.3, aRe: .9, headX: .35 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' });
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .4, 0)), .1, 1.1); SCHERE2.rotation.set(0, RRY, -.3); }); ronCam(5.6, L.k, 4.8, -.6, .8); }, [[.2, 'metal_shine', .6]]);
// 85 «Direkt über dem Knoten.» la tijera justo encima del nudo
shot(wt('Direkt') - .02, 'S', null, L => { noche(L, .85); RON(L, { aRx: 1.7, aRe: .4, lean: .35, headX: .45 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' });
  POST.push(() => scherAt(KPB.clone().add(V(.3, 1.6, .2)), .15)); cm([ZPX - 4.4, 8.4, 3.4, KPB.x, KPB.y + 1, KPB.z, 40], [ZPX - 4.4, 8, 2.4, KPB.x, KPB.y + 1, KPB.z, 38], L.k); }, [[.2, 'tense_hit', .5]]);
// 86 «An meiner Schnur.» la tijera en la cuerda ROJA de Paul (golpe)
shot(wt('An', 1, 119.8) - .02, 'C', 'punch', L => { noche(L, .85); cara(paul, L.T, { expr: 'shock' }); RON(L, { aRx: 1.7, aRe: .4, lean: .35 });
  POST.push(() => { const h = handP(paul, 'L'); const p = h.clone().lerp(KPB, .55); scherAt(p.clone().add(V(0, 1.4, 0)), .3); cam([p.x + 1.4, p.y + 4.6, p.z + 4.6], [p.x, p.y + .8, p.z], 38); }); }, [[0, 'hit_dark', .6]]);
// 87 «Es tut mir leid, flüsterte sie.» Ronja llora
shot(wt('Es', 1, 120.6) - .02, 'B', null, L => { noche(L, .85); RON(L, { aRx: 1.2, aRe: .9, headX: .1 }); talk(ronja, L.T, L.t0, L.t1, 'cry'); tears(ronja, L.T);
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .4, 0)), .1, 1.1); SCHERE2.rotation.set(0, RRY, -.3); }); ronCam(6.4, L.k, 5.8, .2, .6); }, [[.2, 'sob', .4]]);
// 88 «Wenn ich warte, bis die Erwachsenen entscheiden,» Ronja más cerca, llorando
shot(wt('Wenn', 1, 122) - .02, 'F', null, L => { noche(L, .85); RON(L, { aRx: 1.2, aRe: .9 }); talk(ronja, L.T, L.t0, L.t1, 'cry'); tears(ronja, L.T); ronCam(5.2, L.k, 4.6, .3, -.5); }, []);
// 89 «entscheiden sie sich vielleicht für mich.» Ronja mira hacia arriba, a su globo amarillo
shot(wt('entscheiden', 1, 123) - .02, 'S', null, L => { noche(L, .85); RON(L, { aRx: 1.0, aRe: .8, headX: -.55 }); talk(ronja, L.T, L.t0, L.t1, 'cry', { eyes: 'up' }); tears(ronja, L.T);
  cm([ZPX - 5.6, 4.6, 2.6, ZPX - 2.2, 8.6, -4, 50], [ZPX - 5.8, 4.4, 2, ZPX - 2.4, 9.6, -4, 50], L.k); }, [[.3, 'sob', .3]]);
// 90 «Die Schere öffnete sich.» la tijera se abre alrededor de la cuerda roja (zoom lento)
shot(wt('Die', 1, 125) - .02, 'Z', 'slow', L => { noche(L, .85); cara(paul, L.T, { expr: 'shock' }); RON(L, { aRx: 1.7, aRe: .4, lean: .35 });
  POST.push(() => { const h = handP(paul, 'L'); const p = h.clone().lerp(KPB, .55); scherAt(p.clone().add(V(0, 1.4, 0)), .2 + L.k * .9); cam([p.x + 1.4, p.y + 4.6 - L.k * 1.2, p.z + 4.6 - L.k * 1.4], [p.x, p.y + .9, p.z], 38); }); }, [[.2, 'scissors_open', .7]]);
// 91 «Warte, flüsterte ich.» Paul levanta la mano y susurra
shot(wt('Warte', 1, 126) - .02, 'C', null, L => { noche(L, .85, { pp: { aRx: 1.6, aRz: .2 } }); talk(paul, L.T, L.t0, L.t1, 'worried'); RON(L, { aRx: 1.7, aRe: .4, lean: .35 }); cara(ronja, L.T, { expr: 'cry' }); lieCam(paul, 8.6, -1.6, L.k); }, []);
// 92 «Dann griff ich nach dem Knoten,» su mano llega al nudo; Ronja mira
shot(wt('Dann', 1, 127.4) - .02, 'S', null, L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.6 } }); RON(L, { aRx: 1.3, aRe: .6 }); cara(ronja, L.T, { expr: 'cry', eyes: 'down' }); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 4.4, 9.4, 4, KPB.x, KPB.y, KPB.z, 44], [ZPX - 4.4, 9, 3, KPB.x, KPB.y, KPB.z, 42], L.k); }, [[.2, 'sheets', .5]]);
// 93 «so wie jede Nacht seit sechs Wochen,» la casa bajo la luna; «6 Wochen»
shot(wt('so', 1, 128) - .02, 'B', null, L => { haus(L, { night: 1 }); badge('num', '6 Wochen', W * .5, H * .2, (L.lt - .3) / .2, 1, 1.1); sterne(L.T, 1, 13, .03, .1);
  orb(L.k, V(PHX + 2, 10, -6), null, [56, -.25, .16, 46], [50, -.15, .14, 46]); sh(V(PHX, 0, -6), 40); }, [[.1, 'owl', .4], [.4, 'clock_tick', .4]]);
// 94 «und zog die letzte Schlinge auseinander.» los dedos deshacen lo último del nudo
shot(wt('und', 1, 130.3) - .02, 'Z', null, L => { noche(L, .12 * (1 - L.k), { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); RON(L, { aRx: 1.3, aRe: .6 }); cara(paul, L.T, { expr: 'determined' });
  POST.push(() => { const s = SEG[2]; s.visible = true; s.set(KPB.clone().add(V(.3, .1, .2)), KPB.clone().add(V(.6 + L.k * 1.2, .6 + L.k * .6, .4)), .1, 0, .05); });
  cm([ZPX - 3.4, 6.6, 0, ZPX - 4.4, 4, -4, 32], [ZPX - 3.6, 6.2, -1, ZPX - 4.4, 4, -4, 30], L.k); }, [[.3, 'rope_slip', .7]]);
// las dos cuerdas ya separadas: de cada mano a su globo (d = separación)
function libres(L, d, y = 9, sw = .3) { POST.push(() => { const ha = handP(paul, 'L'), hb = handP(ronja, 'R'); balPlace(paul, L.T, { from: ha, base: V(KPB.x - .8 - d, y, KPB.z), sway: sw, sag: .6 }); balPlace(ronja, L.T, { from: hb, base: V(KPB.x + .8 + d, y, KPB.z), sway: sw, sag: .6 }); }); }
// 95 «Unsere Schnüre glitten voneinander weg.» las dos cuerdas se separan; cada una vuelve a su globo
shot(wt('Unsere', 1, 131.5) - .02, 'S', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); cara(paul, L.T, { expr: 'warm' }); RON(L, { aRx: 1.3, aRe: .6 }); cara(ronja, L.T, { expr: 'shock' });
  libres(L, easeOut(clamp(L.lt / 1.6)) * 1.0, 9.5);
  cm([ZPX - 4.4, 8.6, 3.6, ZPX - 4.4, 5.4, -4, 52], [ZPX - 4.4, 8.4, 2.6, ZPX - 4.4, 5.8, -4, 52], L.k); }, [[.1, 'rope_slip', .5]]);
// 96 «Und unsere Ballons schwebten langsam auseinander.» arriba, junto al techo, los dos globos se separan despacio (zoom lento)
shot(wt('Und', 1, 133.6) - .02, 'B', 'slow', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4, headX: -.4 }); cara(ronja, L.T, { expr: 'shock', eyes: 'up' }); cara(paul, L.T, { expr: 'warm', eyes: 'up' });
  libres(L, .2 + easeInOut(L.k) * 1.7, 10.4, .2);
  cm([ZPX - 4.4, 5.4, 6, ZPX - 4.4, 11.6, -4.6, 54], [ZPX - 4.4, 5.6, 4.6, ZPX - 4.4, 12, -4.6, 52], L.k); }, [[.2, 'music_box', .5]]);
// 97 «Zwei Ballons.» los dos globos separados; «2»
shot(wt('Zwei', 1, 136) - .02, 'I', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4 }); cara(ronja, L.T, { expr: 'shock' }); cara(paul, L.T, { expr: 'warm' }); libres(L, 1.9, 10.4, .2);
  badge('num', '2', W * .5, H * .16, (L.lt - .05) / .15, 1, 1.5);
  cm([ZPX - 4.4, 7, 8, ZPX - 4.4, 9, -4.6, 56], [ZPX - 4.4, 7, 7.4, ZPX - 4.4, 9, -4.6, 56], L.k); }, [[.05, 'ding_reveal', .6]]);
// 98 «Nicht einer.» golpe: los dos, cada uno con su globo
shot(wt('Nicht', 1, 136.7) - .02, 'C', 'punch', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4 }); cara(ronja, L.T, { expr: 'shock' }); cara(paul, L.T, { expr: 'warm' }); libres(L, 1.9, 10.4, .2);
  cm([ZPX - 1, 8, 8, ZPX - 4.6, 5.6, -4, 54], [ZPX - 1.2, 8, 7.4, ZPX - 4.6, 5.6, -4, 54], L.k); }, [[0, 'hit_dark', .5]]);
// 99 «Ronja erstarrte. Die Schere noch in der Luft.» Ronja congelada con la tijera en alto (zoom lento hasta el final)
shot(wt('Ronja', 1, 137.4) - .02, 'F', 'slow', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); cara(paul, L.T, { expr: 'warm' }); RON(L, { aRx: 2.4, aRe: .3, headX: -.05 }); cara(ronja, L.T, { eyes: 'wide', mouth: 'o', noBlink: true }); tears(ronja, L.T);
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .9, 0)), .6, 1.1); SCHERE2.rotation.set(0, RRY, 0); }); libres(L, 1.9, 10.4, .2);
  ronCam(8.4, L.k, 6.2, 1.2, .4); }, [[.1, 'freeze', .5]]);
// ---------- portadas (fuera del vídeo; 1080×1920, lo importante entre y = 240 y 1680) ----------
// Tipografía de este vídeo: Titan One (título) + Chewy (etiqueta).
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); autoBal(T); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.5; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); } }
// 1: de día en la plaza: Paul y Ronja atados por el nudo gordo (círculo rojo), sus globos rojo y amarillo pegados; la gente los señala. «IN DIESER STADT · DER KNOTEN»
// 2: de noche en el cuarto: Ronja con la tijera abierta sobre la cuerda roja; Paul abre los ojos. «IN DIESER STADT · DIE SCHERE»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 52.4, L = { T, lt: .5, k: .5, t0: 52, t1: 53, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { stadt(L); put(paul, -2.2, 0, 10, .3); put(ronja, 2.2, 0, 10, -.3); actuar(paul, 0, [[0, { aLx: .7, aLz: .2, aRx: .4, aRz: .6, aRe: 1.4 }]], { T }); actuar(ronja, 0, [[0, { aRx: .7, aRz: .2, aLx: 2.4, aLz: .3 }]], { T });
    cara(paul, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); cara(ronja, T, { eyes: 'happy', mouth: 'grin', noBlink: 1 });
    const kp = V(0, 3.6, 11.2); paar(paul, ronja, T, { k: 1, kp, ks: 1.4, up: 6.2, sway: 0 });
    crowdAt(L, 0, 6, 8, 9, 16, 31, { mode: 'point', face: V(0, 3, 10) });
    cam([0, 6.4, 29], [0, 7.4, 10], 50); sh(V(0, 0, 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 70, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 20, -.02);
    strokeTxt('DER KNOTEN', W / 2, H * .218, 112, 'Titan', ['#ffe680', '#ffc81a', '#ff7a1a'], '#3a1000', 26, .02);
    ringAt(kp, 120);
    tagBox('…geht nie wieder auf', W / 2, H * .862, 56, '#e8202a', '#ffffff', -.02);
  } else { haus(L, { night: 1 }); TINT = 'rgba(10,14,60,.12)'; const X0 = PHX + 6, Z0 = 18;
    put(paul, X0 - 2.2, 0, Z0, .3); put(ronja, X0 + 2.2, 0, Z0, -.3); actuar(paul, 0, [[0, { aLx: .7, aLz: .2, aRx: .5, aRz: .5, aRe: 1.6, lean: -.1 }]], { T }); actuar(ronja, 0, [[0, { aRx: .7, aRz: .2, aLx: 1.5, aLz: -.4, aLe: .3, lean: .1 }]], { T });
    cara(paul, T, { expr: 'terror', noBlink: 1 }); cara(ronja, T, { expr: 'cry', noBlink: 1 }); tears(ronja, T);
    const kp = V(X0, 3.6, Z0 + 1.2); paar(paul, ronja, T, { k: .9, kp, ks: 1.3, up: 6.2, sway: 0 });
    POST.push(() => { const p = V(X0 - 1.3, 4.5, Z0 + 1.7); show(SCHERE2, p.x, p.y, p.z, 0, .95); SCHERE2.rotation.set(0, 0, PI - .35); SCHERE2.open(.9); });
    sterne(.5, 4, 3, .04, .14); sterne(1.1, 3, 8, .04, .14);
    cam([X0, 6.4, Z0 + 19], [X0, 7.4, Z0], 50); sh(V(X0, 0, Z0), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 70, 'Titan', ['#ffffff', '#dfe4ff'], '#0a0a20', 20, -.02);
    FX2D.forEach(f => f(octx)); FX2D.length = 0; ringAt(V(PHX + 6 - .5, 3.9, 19.3), 118);
    strokeTxt('DIE SCHERE', W / 2, H * .218, 116, 'Titan', ['#ff9a8a', '#ff2a2a', '#b00010'], '#2a0004', 26, .02);
    tagBox('…an meiner Schnur', W / 2, H * .862, 58, '#ffc81a', '#1a1200', .02); } };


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
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); autoBal(T); clearFaces();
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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .4);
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
window.DBG = { paul, ronja, KM, MP, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
