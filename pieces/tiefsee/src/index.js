// TIEFSEE — «In dieser Stadt müssen wir unter Wasser leben.»
// Korallenheim, una ciudad bajo el mar: cúpulas de cristal, túneles, la cocina con ventana redonda; arriba la superficie gris con monstruos voladores;
// el cañón con la cascada negra, la Station Kaltstrom, el Walfelsen y la Spalte; la sala de control, el archivo, el Sauerstoffwerk y el hangar.
// Motor de SOMMER (HDRI, PBR, AO, bokeh). Mundo en tiwelt.js + tiwelt2.js, reparto en tivolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo } from '../recursos/recursos.js';
import { regen } from './ebwelt.js';
import { UPD, korallenheim, setLamps, LAMPS, rochen, schildkroete, qualle, fischSchwarm, schulbus, taxi, drohne, thunRobo, reparaturBoot, tablet, skizzenbuch, funk, rucksack, rollstuhl, label, glassM } from './tiwelt.js';
import { oberflaeche, canyon, kontrollraum, archiv, sauerstoffwerk, hangar, flugmonster, rettungsboot, schlamm, screen, ui, bigNum, karte } from './tiwelt2.js';
import { makeJonas, makeLotte, makeMira, makeBrandt, makePapa, makeHollmann, makeBuerger, makeKid, makeCrew, makeTech, makeOma, HAIR } from './tivolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 436.6, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x1a5a7a, .004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.isInstancedMesh && o.userData.noAO || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent) || (o.material?.transparent && o.material.opacity < .5)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const HAUSL = new THREE.PointLight(0xffd8a0, 0, 60, 1.4); scene.add(HAUSL);   // luz cálida de la cocina (se ve por la ventana)
const SPOT = new THREE.SpotLight(0xffffff, 0, 120, .5, .5, 1.2); scene.add(SPOT, SPOT.target);   // focos de submarinos/robot
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-40, 160, 50)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OS = 2.2 * SS * OLF;
const M2U = 3.95;
const NUBEN = await cloudLayer({ n: 24, y: 260, r: 780, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['indoor_pool', 'approaching_storm', 'hospital_room', 'small_empty_house', 'kloofendal_overcast_puresky']);
const ENVK = { sea: ENV.indoor_pool, storm: ENV.approaching_storm, lab: ENV.hospital_room, room: ENV.small_empty_house, grey: ENV.kloofendal_overcast_puresky };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.sea; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const KOX = 0, SFX = 4000, CYX = 8000, CRX = 12000, ARX = 12600, SAX = 13200, HGX = 14000;
const KO = korallenheim(scene, KOX), SF = oberflaeche(scene, SFX), CY = canyon(scene, CYX), CR = kontrollraum(scene, CRX), AR = archiv(scene, ARX), SA = sauerstoffwerk(scene, SAX), HG = hangar(scene, HGX);
const HAUS = KO.H; const HX = 0, HZ = 150;   // cocina: interior x ∈ [-15, 15], z ∈ [139, 161]; ventana (0, 8, 138.6) mirando a -z
const SETS = { KO: KO.g, SF: SF.g, CY: CY.g, CR: CR, AR: AR, SA: SA, HG: HG };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const jonas = makeJonas(scene), lotte = makeLotte(scene), mira = makeMira(scene), brandt = makeBrandt(scene), papa = makePapa(scene), hollmann = makeHollmann(scene);
ponPelo(jonas, ...HAIR.jonas); ponPelo(mira, ...HAIR.mira); ponPelo(papa, ...HAIR.papa);
kitFace(jonas, 'hero'); kitFace(lotte, 'girl'); kitFace(mira, 'girl'); kitFace(brandt, 'girl'); kitFace(papa, 'mustache'); kitFace(hollmann, 'plain');
const BG = Array.from({ length: 18 }, (_, i) => makeBuerger(scene, i)); BG.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'hero', 'plain'][i % 6]));
const KIDS = Array.from({ length: 14 }, (_, i) => makeKid(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'girl', 'hero', 'kid', 'girl'][i % 5]));
const CREW = Array.from({ length: 6 }, (_, i) => makeCrew(scene, i)); CREW.forEach(c => kitFace(c, 'plain'));
const TECH = Array.from({ length: 8 }, (_, i) => makeTech(scene, i)); TECH.forEach((c, i) => kitFace(c, ['plain', 'girl'][i % 2]));
const OMA = Array.from({ length: 3 }, (_, i) => makeOma(scene, i)); OMA.forEach(c => kitFace(c, 'girl'));
const CR_ = [...BG, ...KIDS]; const CRW = CR_; const MAIN = [jonas, lotte, mira, brandt, papa, hollmann]; const POOL = [...MAIN, ...BG, ...KIDS, ...CREW, ...TECH, ...OMA];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; b.userData.noAO = true; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const ROCHEN = P_(rochen(scene, 1.6)), SCHILD = [0, 1, 2, 3].map(() => P_(schildkroete(scene, 1))), QUAL = Array.from({ length: 12 }, (_, i) => P_(qualle(scene, i, 1)));
const FISH = fischSchwarm(scene, 220), FISH2 = fischSchwarm(scene, 120);
const BUS = P_(schulbus(scene)), TAXIS = [0xff4a6a, 0x2ad8c8, 0xffd23f].map(c => P_(taxi(scene, c))), DROHNE = P_(drohne(scene)), ROBO = P_(thunRobo(scene)), REP = P_(reparaturBoot(scene));
const TAB = P_(tablet(scene)), BUCH = P_(skizzenbuch(scene)), FUNK = P_(funk(scene)), RUCK = [0xd8202a, 0x2a6ad8, 0x3ab86a, 0xffd23f].map(c => P_(rucksack(scene, c))), ROLL = [0, 1].map(() => P_(rollstuhl(scene)));
const MON = [0, 1, 2].map(i => P_(flugmonster(scene, 1))), BOOT = P_(rettungsboot(scene)); MON.forEach(m => ocultarEnAO(ao, () => []));
const MUD = schlamm(scene, 420), MUD2 = schlamm(scene, 90);
const RAIN = regen(scene, 1400); RAIN.visible = false;
// sonda de agua (torpedo pequeño con luz) y balón
const SONDE = P_(new THREE.Group()); { const m = new THREE.MeshPhysicalMaterial({ color: 0xffd23f, roughness: .3, clearcoat: .8 }); const b = cyl(.6, .6, 3, m, 14, SONDE); b.rotation.x = PI / 2; sphere(.6, m, SONDE, 0, 0, 1.5, 12, 8); sphere(.3, new THREE.MeshStandardMaterial({ color: 0x5af0ff, emissive: 0x5af0ff, emissiveIntensity: 3 }), SONDE, 0, 0, 2.0, 8, 6); for (let i = 0; i < 4; i++) { const f = box(.08, .9, .9, mat(0x2a2a2a), 0, SONDE, 0, 0, -1.4); f.rotation.z = i * PI / 2; f.geometry = f.geometry.clone(); f.geometry.translate(0, .5, 0); } }
const BALL = P_(sphere(.7, mat(0xffffff, { map: canvasTex(64, 32, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(i * 12 + 4, (i % 2) * 16 + 8, 5, 0, 7); c.fill(); } }) }), scene, 0, 0, 0, 16, 12));
// marea negra: nube que «rueda» (pelotas oscuras) ya está en MUD; burbujas de aire (para oxígeno / U-Boot)
const BUB = new THREE.InstancedMesh(new THREE.SphereGeometry(.25, 8, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, transparent: true, opacity: .6, clearcoat: 1, depthWrite: false }), 120); BUB.userData.noOutline = true; BUB.userData.noAO = true; BUB.frustumCulled = false; scene.add(BUB); BUB.visible = false;
const _bd = new THREE.Object3D(); function bubbles(c, T, n = 60, o = {}) { BUB.visible = true; const r = RNG(o.seed ?? 2); for (let i = 0; i < 120; i++) { if (i >= n) { _bd.scale.setScalar(.001); _bd.position.set(0, -999, 0); } else { const k = (T * (o.v ?? .5) + r()) % 1; _bd.position.set(c.x + (r() - .5) * (o.r ?? 4) + Math.sin(T * 3 + i) * .3, c.y + k * (o.h ?? 14), c.z + (r() - .5) * (o.r ?? 4)); _bd.scale.setScalar((.5 + r()) * (o.s ?? 1)); } _bd.updateMatrix(); BUB.setMatrixAt(i, _bd.matrix); } BUB.instanceMatrix.needsUpdate = true; }
// confeti, gotas, lágrimas, sudor (de la plantilla)
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0x2ad8ff][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0x2a2620, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
// ---------- ambiente ----------
const AIR = aire(scene, 420); const BIRDS = { update() {} };
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'sea', PART = 'meer', BIRDSON = 0, SNOWK = 0;
// bajo el mar: niebla azul, luz desde arriba, cielo = degradado de la superficie (claro arriba, oscuro abajo), cáusticas en el suelo
function sea(o = {}) { MODE = 'sea'; PART = o.part ?? 'meer'; NUBEN.group.visible = false; renderer.toneMappingExposure = o.exp ?? 1.0;
  const d = o.deep ?? 0; setSky([lerp(.5, .14, d), lerp(.85, .4, d), lerp(.95, .52, d)], [lerp(.06, .02, d), lerp(.34, .14, d), lerp(.52, .26, d)], [lerp(.02, .01, d), lerp(.18, .06, d), lerp(.32, .14, d)]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = lerp(1.15, .8, d); hemi.color.setRGB(.6, .88, 1); hemi.groundColor.setRGB(.12, .28, .32); sun.intensity = lerp(2.6, 1.2, d); sun.color.setRGB(.82, .96, 1); rim.intensity = 1.6; rim.color.setRGB(.5, .9, 1);
  scene.fog.color.setRGB(lerp(.06, .02, d), lerp(.3, .1, d), lerp(.44, .2, d)); scene.fog.density = o.fog ?? lerp(.0036, .0034, d); bloom.strength = .34; bloom.threshold = .78; FILL.intensity = o.fill ?? 30; FILL.color.setRGB(.8, .95, 1); setEnv('sea', .42); }
function deep(o = {}) { sea({ deep: 1, part: 'tief', ...o }); }
// arriba: superficie gris de ceniza
function surface(o = {}) { MODE = 'surf'; PART = 'ceniza'; NUBEN.group.visible = true; renderer.toneMappingExposure = .95; setSky([.32, .3, .3], [.5, .47, .44], [.62, .58, .52]); sky.sky.material.uniforms.cloud.value = 1; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = 1.0; hemi.color.setRGB(.8, .78, .76); hemi.groundColor.setRGB(.3, .28, .26); sun.intensity = 1.2; sun.color.setRGB(.9, .82, .72); rim.intensity = 1.2; rim.color.setRGB(1, .8, .6);
  scene.fog.color.setRGB(.5, .47, .44); scene.fog.density = o.fog ?? .0016; bloom.strength = .2; bloom.threshold = .85; FILL.intensity = 20; FILL.color.setRGB(1, .95, .9); setEnv('grey', .4); }
function inside(h = 1.0, fill = 50, env = 'room') { MODE = 'in'; PART = 'polvo'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .6; bloom.strength = .26; bloom.threshold = .82; scene.fog.density = .0002; FILL.intensity = fill; FILL.color.setRGB(1, .96, .91); setEnv(env, .5); }
// sala de control / planta / hangar: luz fría, pantallas
function tech(h = .8, fill = 40, o = {}) { inside(h, fill, 'lab'); PART = o.part ?? 'polvo'; hemi.color.setRGB(.8, .9, 1); FILL.color.setRGB(.85, .95, 1); bloom.strength = .4; bloom.threshold = .7; }
// cocina: luz cálida dentro, mar fuera (la ventana)
function kitchen(o = {}) { sea({ fill: 0, ...o }); MODE = 'in'; PART = 'polvo'; bloom.strength = .14; bloom.threshold = .92; renderer.toneMappingExposure = .9; hemi.intensity = o.night ? .4 : .62; hemi.color.setRGB(1, .94, .86); hemi.groundColor.setRGB(.5, .42, .34); HAUSL.intensity = o.night ? 90 : 150; HAUSL.position.set(HX - 2, 11, HZ + 1); sun.intensity = o.night ? .8 : 1.8; FILL.intensity = o.night ? 10 : 18; FILL.color.setRGB(1, .9, .78); setEnv('room', .45); if (o.night) { setSky([.06, .2, .32], [.01, .06, .14], [0, .03, .08]); scene.fog.color.setRGB(.01, .06, .12); } }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(p.userData.s0 ?? 1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  FISH.visible = false; FISH2.visible = false; MUD.visible = false; MUD2.visible = false; MUD2.material.color.setHex(0x0a0b0d); MUD2.material.opacity = .93; CY.door.rotation.y = 0; CY.door.position.z = 0; CY.PILE.visible = true; CY.gear.rotation.z = 0; CY.WL.visible = false; KO.TSCR_dummy = 0; BUB.visible = false; RAIN.visible = false; HAUSL.intensity = 0; SPOT.intensity = 0; setLamps(true); KO.setGate(0); KO.FAN.userData.speed = 3; CR.alarm(false); CR.lights(1); SA.run(1); SA.lights(1);
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SNOWK = 0;
  grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; FEED = null; sea(); }
ROCHEN.userData.s0 = 1.6;
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = null) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s ?? o.userData.s0 ?? 1); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
// pantalla de cámara (feed): marco, REC, esquinas, etiqueta, ruido; se dibuja encima del render
let FEED = null;
function feed(lbl, o = {}) { FEED = { lbl, ...o }; }
function drawFeed(c, T) { if (!FEED) return; const f = FEED; c.save(); c.globalAlpha = .1; for (let y = 0; y < H; y += 6) { c.fillStyle = '#000'; c.fillRect(0, y, W, 2); } c.globalAlpha = 1;
  const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,10,20,.65)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = f.col ?? 'rgba(220,250,255,.9)'; c.lineWidth = 8; const m = 70, L = 110; for (const [x, y, sx, sy] of [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H * .66, 1, -1], [W - m, H * .66, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * L); c.lineTo(x, y); c.lineTo(x + sx * L, y); c.stroke(); }
  c.font = `700 52px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.strokeStyle = '#000'; c.lineWidth = 10; c.strokeText(f.lbl, 110, 250); c.fillText(f.lbl, 110, 250);
  if (Math.floor(T * 2) % 2 === 0) { c.fillStyle = '#ff2a2a'; c.beginPath(); c.arc(W - 200, 250, 18, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.strokeText('REC', W - 170, 250); c.fillText('REC', W - 170, 250);
  if (f.noise) { const r = RNG(Math.floor(T * 30)); c.globalAlpha = f.noise; for (let i = 0; i < 1600; i++) { const v = r() * 255; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(r() * W, r() * H, 3 + r() * 6, 2); } c.globalAlpha = 1; }
  if (f.grey) { c.fillStyle = `rgba(120,124,128,${f.grey})`; c.fillRect(0, 0, W, H); } c.restore(); }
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
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CRW).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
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
const KEY = /^(Stadt|Wasser|Rochen|Auto|Küchenfenster|Schulbus|U-Boot|giftig|Himmel|Monstern|Flügeln|Fußballfeld|zerreißen|tauchen|Meer|schwarzen|Wasserfall|Meeresgrund|Jonas|fünfzehn|Korallenheim|U-Boot-Taxis|Bäcker|Drohne|Papa|Algenfarm|Glaskuppel|Essen|Fußballplatz|Sonne|Lotte|acht|Leuchtquallen|Walfelsen|Quallen|Mira|Physik-Referat|Wassertemperatur|Ansaugschacht|Sauerstoff|sauberes|Luft|Komisch|trüb|Warnung|Vulkan|Asche|Gift|gesunken|Fluss|dreimal|Rathaus|Zeitlupe|Schildkröte|floh|Schlamm|Schacht|Brandt|Wasserwerke|Filter|rot|Zwölf|Flut|Tore|still|Pumpen|Zahl|Neunzig|Notluft|Schutzkuppeln|Omas|Rollstühlen|oben|Rettungsboot|Papier|grau|Oben|Notfall|Heimat|Stadtarchiv|Quelle|Baupläne|Großeltern|erstarrte|Kaltstrom|Felsenkamm|Strömung|vierzig|Felssturz|Haupttor|versiegelt|verbunden|Tauchroboter|Hoffnung|Thunfisch|Canyon|Rohr|Haus|Muscheln|Algen|Strommasten|Felshaufen|Tor|Tormotor|fest|eiskalt|sauberer|Staubsauger|Reparatur-U-Boot|Greifarm|anfassen|zweiundsiebzig|Hangar|Roboterbilder|jetzt|Immer|Karte|Spalte|Wassersonde|kälter|recht|ignoriert|leid|zuerst|Hollmann|Starterlaubnis|Hälfte|wirklich|grau|schneller|Sekunden|Sonar|Abbrechen|blind|gescheitert|zwanzig|Straßenlaternen|einunddreißig|Spielplatz-Kuppel|Lieblingsort|Glas|nichts|Kamm|Station|Quadrat|Kakaofleck|Wartungsluke|hinten|sicher|Los|blau|neunzehn|Stahlfinger|Nichts|Rost|Knall|Eiskaltes|Jubel|geschafft|gerettet|Alarm|dreckig|fauligem|Stadtventil|spülen|Abfalltank|Schwarz|braun|trüb|durchgefallen|Dreizehn|besser|sicher|Neun|Zahlen|Problem|Nacht|hielt|Vier|Wort|grün|Bestanden|öffnen|donnerte|Sauerstoffmaschinen|steigen|Lichter|normal|gut|umarmte|egal|Ball|Tag|verschwunden|kreisen|da|Danke|Maschinen|beides|Wand|Welt|zugehört|wichtiger)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ===== ayudas de TIEFSEE (escenarios por plano, pantallas, atrezo extra) =====
const TY = 1.25;                                       // suelo del túnel de cristal (z 64.5 … 75.5, eje z = 70)
const cyp = (x, y, z) => V(CYX + x, y, z), crp = (x, y, z) => V(CRX + x, y, z), arp = (x, y, z) => V(ARX + x, y, z), sap = (x, y, z) => V(SAX + x, y, z), hgp = (x, y, z) => V(HGX + x, y, z), sfp = (x, y, z) => V(SFX + x, y, z);
// ---------- atrezo extra ----------
// pantalla pública del túnel, altavoces, cartel SCHUTZKUPPEL, cartel SCHULE en una torre
const TSCR_G = new THREE.Group(); KO.g.add(TSCR_G); TSCR_G.position.set(-40, TY, 65.4); cyl(.2, .2, 6, mat(0x5a6a78, { metalness: .6 }), 8, TSCR_G, 0, 3, 0); const TSG = new THREE.Group(); TSG.position.set(0, 8, .3); TSCR_G.add(TSG); const TSCR = screen(TSG, 7, 4, 420);
const LSP = [-70, -10, 50].map(x => { const g = new THREE.Group(); g.position.set(x, 13.4, 70); KO.g.add(g); const h = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 14, 1, true), mat(0xe8e8e8, { side: THREE.DoubleSide, metalness: .4 })); h.rotation.x = PI / 2 + .5; h.position.z = 1; g.add(h); box(1, 1, 1, mat(0x3a3a3a), .2, g, 0, 0, 0); return g; });
const SCHUTZ = label(12, 2.6, 'SCHUTZKUPPEL →', { bg: '#0a4a2a', fg: '#ffffff', border: '#3aff8a', glow: 1 }); SCHUTZ.position.set(-100, 10, 65); KO.g.add(SCHUTZ);
const SCHUTZ2 = SCHUTZ.clone(); SCHUTZ2.position.set(60, 10, 65); KO.g.add(SCHUTZ2);
{ const sl = label(12, 2.4, 'SCHULE', { bg: '#ffffff', fg: '#2a6ad8', border: '#2a6ad8', glow: .5 }); sl.position.set(-24, 34, -71.7); KO.g.add(sl); }
// campo de fútbol en ruinas en la costa de la superficie
{ const g = new THREE.Group(); g.position.set(SFX - 110, 2.05, -360); SF.g.add(g); const ft = canvasTex(512, 330, (c, w, h) => { c.fillStyle = '#6a6e58'; c.fillRect(0, 0, w, h); const r = RNG(4); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(60,58,50,${r() * .5})`; c.beginPath(); c.arc(r() * w, r() * h, r() * 14, 0, 7); c.fill(); } c.strokeStyle = 'rgba(220,220,210,.7)'; c.lineWidth = 5; c.strokeRect(12, 12, w - 24, h - 24); c.beginPath(); c.moveTo(w / 2, 12); c.lineTo(w / 2, h - 12); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 44, 0, 7); c.stroke(); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(105, 68), mat(0xffffff, { map: ft, roughness: 1 })); p.rotation.x = -PI / 2; g.add(p);
  for (const s of [-1, 1]) { for (const z of [-4, 4]) cyl(.3, .3, 5, mat(0xd8d8d0), 6, g, s * 52, 2.5, z); const cb = cyl(.3, .3, 8, mat(0xd8d8d0), 6, g, s * 52, 5, 0); cb.rotation.x = PI / 2; } SF.FIELD = g; }
// rocas para el derrumbe (flashback) y para que el brazo las levante
const FROCKS = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: [0x5a5650, 0x6a6458, 0x4e4a46][i % 3], roughness: .95, flatShading: true })); m.castShadow = true; return P_(m); });
// chispas de soldar, nube de óxido y burbujas: reutilizan DUST/BUB
const SPARK = P_(sphere(.4, new THREE.MeshBasicMaterial({ color: 0xfff0a0 }), scene, 0, 0, 0, 8, 6));
const SPL = new THREE.PointLight(0x9ae8ff, 0, 40, 1.5); scene.add(SPL);
// mitades del bote salvavidas (cuando el monstruo lo rompe)
const BOOT2 = [0, 1].map(s => { const g = new THREE.Group(); const m = new THREE.MeshPhysicalMaterial({ color: 0xff6a1a, roughness: .4, side: THREE.DoubleSide }); const h = new THREE.Mesh(new THREE.SphereGeometry(3, 18, 10, s * PI, PI), m); h.scale.set(1, .5, 2.2); g.add(h); return P_(g); });
// taza de cacao de Lotte (cocina)
const KAKAO = P_(new THREE.Group()); { cyl(.6, .55, 1.2, mat(0x2ad8c8, { roughness: .4 }), 14, KAKAO, 0, .6, 0); const hd = new THREE.Mesh(new THREE.TorusGeometry(.4, .1, 6, 12), mat(0x2ad8c8)); hd.position.set(.7, .6, 0); KAKAO.add(hd); cyl(.5, .5, .1, mat(0x6a3a1a), 12, KAKAO, 0, 1.15, 0); }
// prismáticos
const FERN = P_(new THREE.Group()); { for (const s of [-1, 1]) { const t = cyl(.3, .36, 1.1, mat(0x1a1a1a, { roughness: .4 }), 12, FERN, s * .38, 0, 0); t.rotation.x = PI / 2; } box(.3, .3, .5, mat(0x2a2a2a), .1, FERN, 0, 0, 0); }
// planos (rollos) que se sacan de la estantería
const ROLLE = P_(new THREE.Group()); { const r = cyl(.45, .45, 3.2, mat(0xf2e2b8, { roughness: .9 }), 12, ROLLE); r.rotation.z = PI / 2; }
// bolsa de brötchen (en la mano)
const BROT = P_(new THREE.Group()); { box(1.4, 1.7, 1.0, mat(0xd8b480, { roughness: .9 }), .1, BROT, 0, 0, 0); for (let i = 0; i < 3; i++) { const b = sphere(.38, mat(0xc87a2a, { roughness: .6 }), BROT, -.35 + i * .35, .95, 0, 10, 8); b.scale.y = .7; } }
// cesta de algas (papá)
const KORB = P_(new THREE.Group()); { cyl(1.4, 1.1, 1.4, mat(0xb8884a, { roughness: .9 }), 14, KORB, 0, .7, 0); for (let i = 0; i < 8; i++) { const l = box(.5, 1.6, .1, mat(0x3a8a2a, { roughness: .7 }), .05, KORB, Math.cos(i) * .7, 1.6, Math.sin(i) * .7); l.rotation.set(Math.sin(i) * .4, i, Math.cos(i) * .4); } }
// ---------- escenarios por plano ----------
function kueche(o = {}) { use('KO'); kitchen(o); sh(V(HX, 0, HZ), 26); }
function stadt(o = {}) { use('KO'); sea(o); sh(o.c ?? V(0, 0, 60), o.s ?? 80); }
function tun(o = {}) { use('KO'); sea({ fill: 40, ...o }); sh(o.c ?? V(0, 0, 70), 40); }
function ctrl(o = {}) { use('CR'); tech(.75, 45); sh(crp(0, 0, 0), 50); if (o.techs !== false) seatTechs(o.T ?? 0, o.n ?? 8, o.mood); if (o.alarm) CR.alarm(true, o.T ?? 0); }
function arch(o = {}) { use('AR'); inside(.85, 45); FILL.color.setRGB(1, .88, .7); sh(arp(0, 0, 0), 30); }
function hang(o = {}) { use('HG'); tech(.9, 40); sh(hgp(0, 0, 0), 50); }
function o2w(T, o = {}) { use('SA'); tech(.85, 40); SA.tick(T); sh(sap(0, 0, 0), 40); }
function surf(T, o = {}) { use('SF'); surface(o); SF.V.plume(T); sh(o.c ?? sfp(0, 0, -100), o.s ?? 140); if (o.rain) RAIN.visible = true; }
function cyn(o = {}) { use('CY'); o.clear ? sea({ deep: .45, ...o }) : deep(o); sh(o.c ?? cyp(0, 0, -100), o.s ?? 140); }
// técnicos en sus consolas (sentados, tecleando, mirando la pantalla)
const SEATS = []; for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) SEATS.push([[-23, -9, 9, 23][i], -8 + row * 9 + 3.6]);
function seatTechs(T, n = 8, mood = 'neutral') { for (let i = 0; i < n; i++) { const c = TECH[i], [x, z] = SEATS[[0, 1, 2, 3, 4, 5, 6, 7][i]]; sit(c, CRX + x, 2.95, z, PI, { T }, { aLx: 1.1 + Math.sin(T * 9 + i) * .08, aRx: 1.1 + Math.cos(T * 8 + i) * .08, aLe: 1.1, aRe: 1.1, headX: -.05, headY: Math.sin(T * .7 + i) * .15 }); cara(c, T + i, { expr: mood }); } }
function typing(c, L, i = 0) { return { aLx: 1.15 + Math.sin(L.T * 11 + i) * .08, aRx: 1.15 + Math.cos(L.T * 10 + i) * .08, aLe: 1.2, aRe: 1.2, aLz: -.15, aRz: -.15, headX: .25 }; }
// pantallas
const sonarDraw = (c, w, h, T, o = {}) => { ui(c, w, h, o.title ?? 'SONAR', '#3aff8a', '#021208'); c.strokeStyle = 'rgba(58,255,138,.5)'; c.lineWidth = 3; for (let r = 1; r <= 4; r++) { c.beginPath(); c.arc(w / 2, h * .56, r * h * .1, 0, 7); c.stroke(); }
  const a = T * 3; c.fillStyle = 'rgba(58,255,138,.25)'; c.beginPath(); c.moveTo(w / 2, h * .56); c.arc(w / 2, h * .56, h * .42, a, a + .6); c.closePath(); c.fill(); c.fillStyle = '#3aff8a'; c.beginPath(); c.arc(w / 2 + Math.cos(1.2) * h * .2, h * .56 + Math.sin(1.2) * h * .2, h * .025, 0, 7); c.fill();
  if (o.ping) { c.strokeStyle = `rgba(58,255,138,${1 - (T * 2 % 1)})`; c.beginPath(); c.arc(w / 2, h * .56, (T * 2 % 1) * h * .42, 0, 7); c.stroke(); } if (o.txt) { c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = '#3aff8a'; c.textAlign = 'center'; c.fillText(o.txt, w / 2, h * .95); } };
const warnDraw = (c, w, h, a, b, col = '#ffd23f', blink = 1) => { ui(c, w, h, 'WARNUNG', col, '#120a02'); if (blink > .5) { c.fillStyle = col; c.globalAlpha = .18; c.fillRect(0, h * .11, w, h * .89); c.globalAlpha = 1; } c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = col; c.beginPath(); c.moveTo(w / 2, h * .2); c.lineTo(w / 2 + h * .16, h * .48); c.lineTo(w / 2 - h * .16, h * .48); c.closePath(); c.fill(); c.fillStyle = '#120a02'; c.font = `700 ${h * .2}px ${FONT}`; c.fillText('!', w / 2, h * .38);
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .12}px ${FONT}`; c.fillText(a, w / 2, h * .64); if (b) { c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = col; c.fillText(b, w / 2, h * .82); } };
const probeDraw = (c, w, h, rows, o = {}) => { ui(c, w, h, o.title ?? 'PROBEN', '#2ad8ff'); c.textBaseline = 'middle'; c.textAlign = 'center'; rows.forEach(([n, res, col], i) => { const y = h * (.24 + i * .24); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(w * .3, y - h * .1, w * .4, h * .2); c.font = `700 ${h * .07}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText(n, w / 2, y - h * .045);
  c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = col; c.fillText(res, w / 2, y + h * .05); }); if (o.k) { c.fillStyle = '#ffffff'; c.font = `700 ${h * .07}px ${FONT}`; c.textAlign = 'center'; c.fillText(o.k, w / 2, h * .9); } };
const valDraw = (c, w, h, rows, title = 'WASSERSONDE') => { ui(c, w, h, title, '#2ad8ff'); c.textBaseline = 'middle'; rows.forEach(([n, a, col], i) => { const x = w * (.5 + (i - (rows.length - 1) / 2) * .14); c.fillStyle = 'rgba(42,216,255,.12)'; c.fillRect(x - w * .065, h * .25, w * .13, h * .55); c.font = `700 ${h * .06}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#9ae8ff'; c.fillText(n, x, h * .33); c.font = `700 ${h * (a.length > 8 ? .06 : .12)}px ${FONT}`; c.fillStyle = col; c.fillText(a, x, h * .56); }); };
const tempDraw = (c, w, h, T, warn = 0) => { ui(c, w, h, warn ? 'WARNUNG' : 'WASSERTEMPERATUR', warn ? '#ffd23f' : '#2ad8ff'); c.strokeStyle = warn ? '#ffd23f' : '#3aff8a'; c.lineWidth = 4; c.beginPath(); for (let x = 0; x < w; x += 6) { const y = h * .6 + Math.sin(x * .04 + T * 2) * h * .08 - (warn && x > w * .6 ? (x - w * .6) * .5 : 0); c.lineTo(x, y); } c.stroke();
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .14}px ${FONT}`; c.textAlign = 'right'; c.fillText(warn ? 'TRÜB!' : '4,2 °C', w * .95, h * .3); if (warn && Math.floor(T * 4) % 2) { c.fillStyle = 'rgba(255,210,63,.35)'; c.fillRect(0, 0, w, h); } };
// contador de aire en los paneles laterales y la pantalla grande
const airPanels = (n, col = '#ff3a2a') => { CR.AIRL.draw('a' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', col, { size: .46 })); CR.AIRR.draw('a' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', col, { size: .46 })); };
const tScreen = (key, fn) => TSCR.draw(key, fn);
// caras
const worried = (c, T, k = 0) => cara(c, T, { expr: 'worried' });
// sonido de habla: boca con las palabras entre a y b
const say = (c, L, a, b, expr = 'talk') => talk(c, L.T, a, b, expr);
// de rodillas sobre el banco de la ventana (o cualquier superficie a la altura y)
function kneel(c, x, y, z, ry, L, pose = {}) { const s = c.spec.scale || 1; put(c, x, y - 1.02 * s, z, ry); actuar(c, 0, [[0, { lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6, ...pose }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
const BY = 3.2, BZ = HZ - 8.6;   // banco de la ventana: asiento y = 3.2, z ≈ 141.4
// manojo de algas (en la mano de papá)
const ALGEN = P_(new THREE.Group()); for (let i = 0; i < 6; i++) { const l = box(.4, 2.6, .08, mat([0x3a8a2a, 0x5a9a2a][i % 2], { roughness: .7 }), .04, ALGEN, (i - 2.5) * .22, 1.2, 0); l.rotation.z = (i - 2.5) * .12; }
function handW(c, s) { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); }

// agua aspirada hacia un punto (partículas que convergen): usa BUB
function suck(c, T, n = 90, o = {}) { BUB.visible = true; const r = RNG(o.seed ?? 6); for (let i = 0; i < 120; i++) { if (i >= n) { _bd.position.set(0, -999, 0); _bd.scale.setScalar(.001); } else { const k = (T * (o.v ?? .6) + r()) % 1, a = r() * PI * 2, rr = (o.r ?? 26) * (1 - k) + 1; const d = o.dir ?? V(0, 0, -1);
  _bd.position.set(c.x + Math.cos(a) * rr * (1 - k * .5), c.y + Math.sin(a) * rr * .7, c.z + d.z * (1 - k) * (o.len ?? 40) * -1); _bd.scale.setScalar(.8 + r() * .8); } _bd.updateMatrix(); BUB.setMatrixAt(i, _bd.matrix); } BUB.instanceMatrix.needsUpdate = true; }
// ventanas del Wasserwerk (se apagan)
const WWWIN = []; KO.WW.traverse(o => { if (o.isMesh && o.material?.emissiveIntensity > 0 && o.material.emissive?.getHex() === 0x9ae8ff) WWWIN.push(o); });
const wwLights = k => WWWIN.forEach(m => m.material.emissiveIntensity = .6 * k);
// fuente de agua potable (Trinkbrunnen) en el túnel
const TRINK = new THREE.Group(); KO.g.add(TRINK); TRINK.position.set(24, TY, 66.2); cyl(.9, 1.1, 3.6, mat(0xd8e2e8, { metalness: .4, roughness: .3 }), 14, TRINK, 0, 1.8, 0); cyl(1.4, 1.2, .5, mat(0xd8e2e8, { metalness: .4 }), 14, TRINK, 0, 3.8, 0);
const TRWAS = new THREE.Mesh(new THREE.TorusGeometry(.6, .1, 6, 16, PI), new THREE.MeshPhysicalMaterial({ color: 0xbff4ff, transparent: true, opacity: .7, roughness: 0 })); TRWAS.position.set(.2, 4.1, 0); TRINK.add(TRWAS); TRWAS.userData.noAO = true;
{ const l = label(5, 1, 'TRINKWASSER', { bg: '#0a2a3a', fg: '#9ae8ff', border: 0, glow: .8 }); l.position.set(0, 6.5, 0); TRINK.add(l); }
// rejilla de ventilación (LUFT) en el túnel con cintas que ondean
const VENT = new THREE.Group(); KO.g.add(VENT); VENT.position.set(36, 12.4, 70); { const b = cyl(2.2, 2.2, .6, mat(0x5a6a78, { metalness: .6 }), 20, VENT, 0, 0, 0); const RIB = []; for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.35, 2.6), new THREE.MeshStandardMaterial({ color: [0x2ad8ff, 0xffffff][i % 2], side: THREE.DoubleSide })); const a = i / 8 * PI * 2; r.position.set(Math.cos(a) * 1.6, -1.5, Math.sin(a) * 1.6); VENT.add(r); RIB.push(r); } VENT.RIB = RIB; const l = label(4, 1, 'LUFT', { bg: '#0a2a3a', fg: '#ffffff', border: 0, glow: .8 }); l.position.set(0, -.8, 2.4); VENT.add(l); }
const ventOn = (T, k = 1) => VENT.RIB.forEach((r, i) => { r.rotation.x = k * (.5 + Math.sin(T * 9 + i) * .4); r.rotation.y = Math.sin(T * 5 + i) * .3 * k; });
// fantasmas del Rathaus (para «dreimal so hoch»)
const RHG = [0, 1, 2].map(i => { const g = KO.RH.clone(true); g.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshBasicMaterial({ color: 0x9af0ff, transparent: true, opacity: .35, depthWrite: false }); o.userData.noAO = true; o.castShadow = false; } }); scene.add(g); return P_(g); });

// río de lodo negro: corre por la repisa (y 72, z -340 → -170), cae por el acantilado (z -166, y 72 → 0) y se extiende en la base
function flow(T, o = {}) { const n = 420; MUD.visible = true; const r = RNG(31), d = new THREE.Object3D(); for (let i = 0; i < n; i++) { const u = (T * (o.v ?? .08) + r()) % 1, sx = (r() - .5) * 72, sc = 1.8 + r() * 2.4; let x = CYX + sx, y, z;
  if (u < .55) { const k = u / .55; z = lerp(-360, -168, k); y = 71 + r() * 2.5; } else if (u < .8) { const k = (u - .55) / .25; z = -166 + Math.sin(k * PI) * 6 + k * 4; y = lerp(72, 4, k * k); x = CYX + sx * .9; } else { const k = (u - .8) / .2; z = -160 + k * 60; y = 3 + r() * 6 * (1 - k); x = CYX + sx * (1 + k * .6); }
  d.position.set(x, y, z); d.scale.setScalar(sc); d.rotation.set(T + i, i, 0); d.updateMatrix(); MUD.setMatrixAt(i, d.matrix); } MUD.instanceMatrix.needsUpdate = true; }

// archivo: cámara alta delante de la mesa mirando la cara de un personaje (detrás de la mesa)
function arFace(ch, L, dx = 0, d = 10) { const p = ch.root.position, fy = p.y + 4.6 * (ch.spec.scale || 1); cm([p.x + dx, fy + 4.2, p.z + d, p.x, fy - .4, p.z, 40], [p.x + dx * .9, fy + 3.8, p.z + d * .86, p.x, fy - .4, p.z, 38], L.k); }

// cámara para la pantalla gigante entera (desde el fondo de la sala)
function bigCam(L, dx = 0) { cm([CRX + dx, 13, 23, CRX + dx, 13, -25, 50], [CRX + dx, 13, 20, CRX + dx, 13, -25, 48], L.k); }
// contador en la pantalla gigante (más legible que los paneles laterales)
function bigAir(L, n, col = '#ff3a2a', sub = 'MINUTEN NOTLUFT') { CR.BIG.draw('ba' + n + col, (c, w, h) => bigNum(c, w, h, n, sub, col)); airPanels(n, col); cm([CRX, 13, 6, CRX, 13, -25, 46], [CRX, 13, 2, CRX, 13, -25, 44], L.k); }
// cara de cerca, con el objetivo exactamente en la cara (para niños pequeños)
function faceCam(ch, L, d = 6, side = 0, dy = .3) { const h = hp(ch), s = ch.spec.scale || 1, fy = h.y + .55 * s, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), dd = lerp(d, d * .88, easeInOut(L.k)); cam([h.x + fx * dd + fz * side, fy + dy, h.z + fz * dd - fx * side], [h.x, fy - .2, h.z], 40); }
// ===== A: gancho y mundo (0 – 45 s) =====
// gente que pasea por el túnel de cristal (a lo largo de x), con mochilas; n personas desde el índice from
function tunWalk(L, n = 6, from = 0, o = {}) { for (let i = 0; i < n; i++) { const c = (o.list ?? BG)[(from + i) % (o.list ?? BG).length], dir = (i % 2 ? 1 : -1) * (o.dir ?? 1), z = 66.5 + ((i * 3) % 7) * 1.25, x0 = (o.x ?? 0) + (i - n / 2) * (o.gap ?? 7) - dir * 3;
  put(c, x0 + dir * 2.2 * L.lt, TY + Math.abs(Math.sin(L.T * 9 + i)) * .12, z, dir > 0 ? PI / 2 : -PI / 2); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? (i % 3 ? 'happy' : 'neutral'), mouth: o.expr ? undefined : (i % 3 === 1 ? 'talk' : undefined) }); } }
const fishBy = (L, c, n = 140, o = {}) => FISH.set(c, L.T, { n, r: o.r ?? 18, speed: o.speed ?? .45, seed: o.seed ?? 3, ...o });
// 1 «In dieser Stadt» golpe de zoom sobre Korallenheim: el Schulbus cruza delante, peces, la raya por encima, taxis
shot(0, 'Z', null, L => { stadt({ c: V(0, 0, 40), s: 120 }); show(BUS, lerp(-60, -20, L.k), 16, 92, PI / 2); BUS.spin(L.T); show(ROCHEN, lerp(-30, 10, L.k), 34, 60, PI / 2 + .3); ROCHEN.swim(L.T);
  show(TAXIS[0], lerp(40, 20, L.k), 22, 20, -PI / 2); show(TAXIS[1], lerp(-50, -34, L.k), 30, -10, PI / 2); fishBy(L, V(10, 22, 80), 160, { r: 22 }); tunWalk(L, 8, 0, { gap: 9 });
  cm([16, 30, 168, 0, 20, -30, 50], [12, 26, 150, 0, 22, -40, 48], L.k, easeOut); }, [[.05, 'water_whoosh', .9], [.3, 'sub_hum', .6]]);
// 2 «müssen wir unter Wasser leben.» dentro del túnel: Jonas camina hacia cámara con su mochila, peces pasan al otro lado del cristal
shot(.98, 'W', null, L => { tun(); put(jonas, -4 + L.lt * 2.4, TY + Math.abs(Math.sin(L.T * 9)) * .12, 70, PI / 2 - .5); actuar(jonas, 0, [[0, walkP(L.T, 0)], [.5, { ...walkP(L.T, 0), aRx: 2.6, aRz: .5, aRe: .4 }]], { T: L.T }); cara(jonas, L.T, { expr: 'happy' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  tunWalk(L, 5, 3, { x: -14, gap: 6 }); fishBy(L, V(-2, 10, 58), 120, { r: 12, speed: .7 }); show(SCHILD[0], lerp(12, -6, L.k), 11, 56, -PI / 2); SCHILD[0].swim(L.T);
  orb(L.k, V(-3 + L.lt * 2.4, 4.6, 70), null, [15, 1.2, .1, 44], [12.5, 1.1, .08, 42]); }, [[.1, 'footsteps', .7], [.4, 'bubbles', .6]]);
// 3 «Das da ist ein Rochen,» Jonas, de rodillas en el banco de la ventana, señala: la raya pasa por fuera
shot(1.95, 'F', null, L => { kueche(); kneel(jonas, HX + .6, BY, BZ + .4, PI + .15, L, { ...GEST.point, aRx: 1.9, aRz: -.2 }); cara(jonas, L.T, { expr: 'happy', mouth: 'talk' });
  show(ROCHEN, lerp(-14, 10, L.k), 9, HZ - 26, PI / 2 + .15); ROCHEN.swim(L.T); fishBy(L, V(0, 9, HZ - 40), 40, { r: 10 });
  cm([HX + 2.4, 8.2, HZ - 1.5, HX - .2, 7.6, HZ - 26, 44], [HX + 2, 8, HZ - 3, HX - .2, 7.6, HZ - 26, 42], L.k); }, [[.15, 'water_whoosh', .7], [.5, 'manta_swoosh', .8]]);
// 4 «so groß wie ein Auto.» desde abajo: la raya planea justo encima de un taxi, igual de larga
shot(3.02, 'S', null, L => { stadt({ c: V(0, 0, 110) }); const x = 0; const z = lerp(110, 100, L.k); show(ROCHEN, 0, 17, z, PI); ROCHEN.swim(L.T); show(TAXIS[2], .5, 7, z, PI);
  orb(L.k, V(0, 12, z), null, [32, 1.45, -.18, 46], [29, 1.35, -.22, 44]); }, [[.3, 'car_horn_soft', .6], [.1, 'bubbles', .5]]);
// 5 «Das ist unser Küchenfenster.» desde fuera: acercamiento a la ventana redonda iluminada; Jonas saluda dentro
shot(4.15, 'C', null, L => { kueche(); kneel(jonas, HX + .2, BY, BZ + .6, PI, L); actuar(jonas, L.lt, [[0, { lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6 }], [.05, { ...GEST.wave, lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6 }]], { T: L.T, weight: false }); cara(jonas, L.T, { expr: 'happy', mouth: 'open_smile' });
  fishBy(L, V(0, 12, HZ - 26), 30, { r: 9 }); cm([HX + 1.5, 8.4, HZ - 50, HX, 7.8, HZ - 10, 40], [HX + .8, 8.2, HZ - 36, HX, 7.8, HZ - 10, 38], L.k); }, [[.2, 'glass_tap', .8], [.5, 'window_knock', .5]]);
// 6 «Und das, was dahinter leuchtet,» por encima del hombro de Jonas: unas luces se acercan en el agua
shot(5.29, 'Z', null, L => { kueche(); kneel(jonas, HX + .5, BY, BZ + .4, PI - .1, L, { lean: .15, headX: -.1, aLx: .5, aLe: 1.2 }); cara(jonas, L.T, { expr: 'smile' });
  show(BUS, lerp(-16, -2, L.k), 9, HZ - 70, PI / 2 + .7); BUS.spin(L.T); cm([HX + 1.6, 7.8, HZ - 3.5, HX - .5, 8.2, HZ - 60, 40], [HX + 1.4, 7.9, HZ - 4.6, HX - .5, 8.4, HZ - 60, 34], L.k); }, [[.1, 'sonar_ping', .5], [.5, 'sub_hum', .7]]);
// 7 «ist mein Schulbus.» el Schulbus amarillo pasa de lado con niños saludando en las ventanillas
shot(6.39, 'F', null, L => { stadt({ c: V(0, 0, 100) }); show(BUS, lerp(-14, 10, L.k), 10, 104, PI / 2); BUS.spin(L.T); fishBy(L, V(0, 14, 94), 40, { r: 10 });
  orb(L.k, V(lerp(-6, 4, L.k), 9.5, 104), null, [34, .02, .06, 40], [30, -.06, .05, 38]); }, [[.05, 'bus_horn', .8], [.3, 'kids_cheer', .5]]);
// 8 «Ein U-Boot.» el bus se aleja hacia la cúpula con la hélice girando y burbujas
shot(7.37, 'W', null, L => { stadt({ c: V(0, 0, 60) }); show(BUS, 4, 12 + L.lt * 1.5, lerp(96, 80, L.k), PI - .25); BUS.spin(L.T); bubbles(V(6, 12, lerp(108, 92, L.k)), L.T, 50, { r: 3, h: 10, v: .8 });
  cm([12, 15, 130, 2, 11, 70, 46], [10, 15, 124, 2, 11, 60, 44], L.k); }, [[.1, 'propeller', .9], [.4, 'bubbles', .7]]);
// 9 «Wir leben hier unten,» grúa: de la ciudad hacia arriba, hacia la luz de la superficie
shot(8.17, 'R', null, L => { stadt({ c: V(0, 0, -40), s: 140 }); show(ROCHEN, 30, 60 + L.lt * 4, 0, -PI / 2); ROCHEN.swim(L.T); fishBy(L, V(0, 50, 30), 120, { r: 30 });
  cm([0, 30, 120, 0, 30, -60, 50], [0, 34, 110, 0, 110, -40, 54], L.k); }, [[.1, 'whale_far', .5]]);
// 10 «weil da oben das Land giftig ist» la costa gris: ruinas, charcos verdes de veneno, ceniza que cae
shot(8.97, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -340) }); cm([SFX - 30, 16, -250, SFX + 10, 20, -420, 48], [SFX - 24, 14, -262, SFX + 10, 22, -420, 46], L.k);
  badge('red', 'GIFTIG', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'wind_howl', .8], [.6, 'geiger', .6]]);
// 11 «und der Himmel ihnen gehört:» cielo tormentoso: siluetas de monstruos que dan vueltas
shot(10.19, 'Z', null, L => { surf(L.T); MON.forEach((m, i) => { const a = L.T * .3 + i * 2.1; show(m, SFX + Math.cos(a) * 80, 110 + i * 14, -220 + Math.sin(a) * 60, -a); m.flap(L.T + i); });
  cm([SFX, 6, 40, SFX, 110, -220, 56], [SFX, 6, 34, SFX, 118, -220, 52], L.k); }, [[.1, 'thunder', .8], [.5, 'monster_screech_far', .7]]);
// 12 «fliegenden Monstern» primer plano: un monstruo pasa rugiendo junto a la cámara
shot(11.13, 'F', 'punch', L => { surf(L.T); const m = show(MON[0], SFX + lerp(30, -10, L.k), 30, -60, -PI / 2 - .3, 1.3); m.flap(L.T * 1.2); m.bite(.5 + Math.sin(L.T * 8) * .4);
  cm([SFX + 6, 26, -20, SFX + 8, 32, -60, 46], [SFX + 2, 27, -24, SFX, 32, -60, 44], L.k); }, [[0, 'monster_roar', 1], [.3, 'wings_flap', .8]]);
// 13 «mit Flügeln, so lang wie ein Fußballfeld.» el monstruo planea sobre el viejo campo de fútbol: las alas de una portería a otra
shot(12.19, 'S', null, L => { surf(L.T, { c: sfp(-110, 0, -360) }); const m = show(MON[1], SFX - 110 + lerp(-6, 6, L.k), 60, -362, PI / 2, 1.95); m.flap(L.T * .5, .2);
  cm([SFX - 110, 230, -330, SFX - 110, 2, -362, 50], [SFX - 110, 220, -336, SFX - 110, 2, -362, 48], L.k); badge('gold', '⚽ = 🦇', W / 2, H * .14, clamp((L.lt - .6) / .3)); }, [[.1, 'wings_flap', .9], [.8, 'wind_howl', .5]]);
// 14 «Sie zerreißen alles, was schwimmt.» el monstruo cae en picado sobre una boya flotante y la destroza
shot(14.10, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); const k = clamp(L.lt / .9); const m = show(MON[2], SFX + lerp(20, 2, k), lerp(46, 10, easeIn(k)), -20, -PI / 2 + .4, 1.2); m.flap(L.T * 1.4); m.bite(k > .7 ? 1 : .2); m.grab(k);
  if (k < .85) show(BOOT, SFX, .3 + Math.sin(L.T * 2) * .3, -20, .4); else { for (const [i, h] of BOOT2.entries()) show(h, SFX + (i ? 1 : -1) * (L.lt - .8) * 10, 2 + (L.lt - .8) * 6, -20, i * PI); dust(V(SFX, 1, -20), L.t0 + .85, L.T, 10, 1.2); }
  cm([SFX + 4, 8, 14, SFX + 2, 12, -20, 48], [SFX + 3, 8, 10, SFX + 1, 10, -20, 46], L.k); }, [[.7, 'crash_wood', 1], [.75, 'monster_roar', .8], [.85, 'splash', .9]]);
// 15 «Aber sie tauchen nie.» desde debajo del agua, mirando arriba: la sombra del monstruo roza la superficie y no entra
shot(15.89, 'Z', null, L => { stadt({ c: V(0, 0, 0) }); const m = show(MON[0], lerp(-20, 20, L.k), 250, 40, PI / 2, 1.6); m.flap(L.T); fishBy(L, V(0, 200, 40), 80, { r: 30 });
  cm([0, 150, 60, 0, 260, 40, 56], [0, 160, 60, 0, 260, 40, 54], L.k); }, [[.1, 'muffled_screech', .8], [.4, 'underwater_ambience', .6]]);
// 16 «Deshalb beschützt uns das Meer.» la cámara baja de nuevo a la ciudad: cúpulas tranquilas, peces, la raya
shot(16.75, 'R', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); show(ROCHEN, -24 + L.lt * 6, 46, 20, PI / 2); ROCHEN.swim(L.T); fishBy(L, V(10, 30, 40), 160, { r: 30 }); tunWalk(L, 8, 2, { gap: 10 });
  cm([30, 80, 140, 0, 20, -50, 52], [26, 40, 130, 0, 20, -50, 50], L.k); }, [[.1, 'calm_pad', .7]]);
// 17 «Dachte ich zumindest.» Jonas con su taza delante de la ventana; la sonrisa se le apaga y mira hacia atrás
shot(17.91, 'C', null, L => { kueche(); put(jonas, HX, 0, HZ - 3.6, .15); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.7, aLx: .2, headY: lerp(0, .9, easeInOut(clamp((L.lt - .4) / .5))) }]], { T: L.T }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [0, 0, 0], .9);
  cara(jonas, L.T, { expr: L.k < .4 ? 'smile' : 'worried' }); cm([HX + .6, 5.2, HZ + 5.6, HX, 4.5, HZ - 3.6, 40], [HX + .5, 5.0, HZ + 4.2, HX, 4.5, HZ - 3.6, 38], L.k); }, [[.1, 'sip', .7], [.6, 'hmm', .5]]);
// 18 «Bis ich heute Morgen» desde fuera: Jonas mira por la ventana con los prismáticos, la cara cambia a susto
shot(18.90, 'W', null, L => { kueche(); kneel(jonas, HX, BY, BZ + .5, PI, L, { aLx: 2.2, aRx: 2.2, aLe: 1.7, aRe: 1.7, aLz: -.35, aRz: -.35, headX: -.05 }); cara(jonas, L.T, { expr: L.lt > .5 ? 'shock' : 'neutral' });
  POST.push(() => { const a = handW(jonas, 'L').lerp(handW(jonas, 'R'), .5); show(FERN, a.x, a.y + .15, a.z - .6, PI); });
  cm([HX + .3, 7.4, HZ - 26, HX, 7.2, HZ - 9, 34], [HX + .2, 7.3, HZ - 20, HX, 7.2, HZ - 9, 30], L.k); }, [[.15, 'binoculars', .8], [.6, 'tension_hit', .6]]);
// 19 «einen schwarzen Wasserfall auf dem Meeresgrund gesehen habe.» zoom lento: la cascada negra cae por la pared del cañón
shot(20.24, 'B', 'slow', L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); MUD.set(cyp(0, 4, -150), 30, .6, L.T, { sy: .4 }); SPOT.intensity = 3000; SPOT.position.set(CYX, 120, -100); SPOT.target.position.set(CYX, 50, -166); SPOT.angle = .45; cm([CYX + 6, 22, 30, CYX, 40, -166, 58], [CYX + 3, 26, -30, CYX, 42, -166, 52], L.k, easeIn); }, [[.2, 'deep_rumble', .9]]);
// ---- presentación ----
// 20 «Ich heiße Jonas,» Jonas sale por la escotilla de casa al túnel y saluda a cámara; nombre
shot(21.96, 'F', null, L => { tun(); const k = clamp(L.lt / .5); put(jonas, 10 - easeOut(k) * 3, TY, 70, -PI / 2 + .9); actuar(jonas, L.lt, [[0, walkP(L.T, 0)], [.5, 'wave']], { T: L.T }); cara(jonas, L.T, { expr: 'happy', mouth: 'open_smile' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  tunWalk(L, 4, 6, { x: -16, gap: 8 }); fishBy(L, V(6, 11, 80), 70, { r: 12 }); badge('tag', 'JONAS', W / 2, H * .14, clamp((L.lt - .2) / .3)); onBody(jonas, 15, .1, .1, 42, L.k, 13); }, [[.1, 'hatch_hiss', .8], [.45, 'pop', .6]]);
// 21 «bin fünfzehn,» Jonas salta el último escalón con la mochila; 15
shot(22.87, 'I', null, L => { tun(); const k = clamp(L.lt / .45), j = Math.sin(k * PI); put(jonas, 2, TY + j * 1.4, 70, .35); actuar(jonas, 0, [[0, k < 1 ? GEST.cheer : { aRx: .4, aLx: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'joy' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  badge('gold', '15', W / 2, H * .14, clamp((L.lt - .1) / .25)); onBody(jonas, 13, .05, .12, 42, L.k, 11.5); }, [[.05, 'jump', .8], [.4, 'land', .8]]);
// 22 «und meine Stadt heißt Korallenheim.» grúa hasta la torre KORALLENHEIM iluminada, taxis cruzando
shot(23.39, 'Z', null, L => { stadt({ c: V(46, 0, -112), s: 120 }); show(TAXIS[0], lerp(10, 40, L.k), 50, -80, PI / 2); show(TAXIS[1], lerp(80, 60, L.k), 64, -90, -PI / 2); fishBy(L, V(40, 60, -90), 90, { r: 20 });
  cm([30, 40, -20, 46, 60, -112, 50], [34, 64, -40, 46, 76, -112, 46], L.k); }, [[.2, 'shimmer', .7], [.6, 'sub_hum', .5]]);
// 23 «Hier unten bringen uns U-Boot-Taxis» tres taxis pasan en fila junto a la cámara
shot(24.80, 'W', null, L => { stadt({ c: V(0, 0, 100) }); TAXIS.forEach((t, i) => { show(t, lerp(-30, 30, L.k) - i * 10, 10 + i * 1.5, 100 + i * 4, PI / 2); }); fishBy(L, V(0, 12, 92), 40, { r: 8 });
  orb(L.k, V(lerp(-10, 10, L.k), 10, 104), null, [26, .3, .06, 44], [24, .1, .05, 42]); }, [[.1, 'sub_zip', .9], [.5, 'sub_zip', .7]]);
// 24 «zur Schule,» los taxis entran en la cúpula; la torre SCHULE al fondo, niños con mochilas en la puerta
shot(25.74, 'S', null, L => { stadt({ c: V(-24, 0, -40) }); TAXIS.forEach((t, i) => show(t, -24 + (i - 1) * 6, 26 + i * 2, lerp(10, -14, L.k) + i * 6, PI)); fishBy(L, V(-24, 30, 0), 50, { r: 10 });
  cm([-24, 30, 34, -24, 30, -72, 46], [-24, 31, 26, -24, 31, -72, 44], L.k); }, [[.1, 'sub_zip', .8], [.4, 'school_bell', .7]]);
// 25 «der Bäcker liefert Brötchen» la drone del panadero pasa con la bolsa de panecillos
shot(27.03, 'C', null, L => { stadt({ c: V(0, 0, 120) }); show(DROHNE, lerp(-8, 6, L.k), 14 + Math.sin(L.T * 3) * .4, 122, 0); DROHNE.spin(L.T); fishBy(L, V(0, 14, 110), 30, { r: 8 });
  orb(L.k, V(lerp(-6, 5, L.k), 13, 122), null, [13, .4, .1, 42], [11, .2, .08, 40]); }, [[.05, 'drone_buzz', .9]]);
// 26 «mit einer Unterwasser-Drohne,» la drone llega a la ventana; Jonas choca la mano contra el cristal
shot(28.05, 'R', null, L => { kueche(); const k = clamp(L.lt / .6); kneel(jonas, HX - .4, BY, BZ + .4, PI, L, { aRx: lerp(.6, 2.0, k), aRe: .3, aRz: .2 }); cara(jonas, L.T, { expr: 'joy' });
  show(DROHNE, HX + 1.2, 8.4 + Math.sin(L.T * 3) * .3, lerp(HZ - 22, HZ - 14.6, easeOut(k)), PI); DROHNE.spin(L.T);
  cm([HX + 5, 9, HZ - 30, HX + .4, 8, HZ - 11, 40], [HX + 4, 8.8, HZ - 27, HX + .4, 8, HZ - 11, 38], L.k); }, [[.2, 'drone_buzz', .7], [.6, 'glass_tap', .8]]);
// 27 «und mein Papa arbeitet in der Algenfarm» papá, en el pasillo entre los tanques, limpia el cristal con la esponja
shot(29.31, 'F', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -124.5, 0, 24.5, PI / 2 - .5); actuar(papa, 0, [[0, { aLx: 1.9 + Math.sin(L.T * 6) * .2, aLz: -.4 + Math.cos(L.T * 6) * .25, aLe: .5, aRx: .4, aRe: .6, headY: -.4 }]], { T: L.T }); cara(papa, L.T, { expr: 'happy', mouth: 'smile' });
  badge('tag', 'PAPA', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([-108, 6.6, 24.5, -124.5, 4.6, 24.5, 42], [-111, 6.4, 24.5, -124.5, 4.6, 24.5, 40], L.k); }, [[.1, 'squeak_wipe', .8], [.5, 'bubbles', .5]]);
// 28 «unter der großen Glaskuppel.» por fuera: la cúpula de la Algenfarm brilla verde y lila
shot(30.81, 'Z', null, L => { stadt({ c: V(-120, 0, 20), s: 80 }); fishBy(L, V(-110, 30, 50), 90, { r: 18 }); show(SCHILD[1], lerp(-150, -130, L.k), 40, 60, PI / 2); SCHILD[1].swim(L.T);
  cm([-60, 22, 90, -120, 18, 20, 50], [-70, 26, 86, -120, 18, 20, 48], L.k); }, [[.1, 'shimmer', .6]]);
// 29 «Da wächst unser ganzes Essen.» papá levanta un manojo de algas y lo echa en la cesta
shot(32.17, 'C', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -122, 0, 24.5, PI / 2); const c = clamp(L.lt / .7); actuar(papa, 0, [[0, { aRx: lerp(2.3, .9, easeInOut(c)), aRe: .5, aLx: .4, aLe: .8, lean: lerp(0, .2, c) }]], { T: L.T }); cara(papa, L.T, { expr: 'joy' });
  attach(ALGEN, papa.aR.hand, [0, -.6, .3], [0, 0, 0], 1.1); show(KORB, -119.6, 0, 26.2); cm([-112, 5.6, 24.5, -121, 4.6, 24.6, 40], [-113.5, 5.4, 24.5, -121, 4.6, 24.6, 38], L.k); }, [[.2, 'cut_plant', .8], [.6, 'basket', .6]]);
// 30 «Wir haben sogar einen Fußballplatz» niños juegan al fútbol en la cúpula: un chut, el balón vuela
shot(33.64, 'W', null, L => { stadt({ c: V(120, 0, 10), s: 50 }); for (let i = 0; i < 6; i++) { const c = KIDS[i + 2]; const x = 120 - 14 + i * 5.6, z = 10 + (i % 2 ? 5 : -5); put(c, x + Math.sin(L.T * 2 + i) * 1.5, Math.abs(Math.sin(L.T * 13 + i)) * .3, z, faceTo(V(x, 0, z), V(120, 0, 10))); actuar(c, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); }
  const k = clamp((L.lt - .2) / .8); show(BALL, 120 + lerp(-6, 12, k), .7 + Math.sin(k * PI) * 7, 10); BALL.rotation.x = L.T * 8;
  orb(L.k, V(122, 4, 10), null, [30, .2, .25, 46], [26, .35, .2, 44]); }, [[.2, 'kick', 1], [.3, 'kids_cheer', .6]]);
// 31 «mit echtem Rasen» primer plano: el balón rueda por el césped de verdad junto a una bota
shot(34.82, 'S', null, L => { stadt({ c: V(120, 0, 10), s: 30 }); show(BALL, 120 + lerp(-3, 3, L.k), .7, 12); BALL.rotation.z = -L.T * 6; const c = put(KIDS[4], 120 + lerp(-6, 0, L.k), 0, 14, PI / 2); actuar(c, 0, [[0, runP(L.T, 1)]], { T: L.T }); cara(c, L.T, { expr: 'joy' });
  cm([120 + lerp(-2, 3, L.k), 1.6, 21, 120 + lerp(-2, 3, L.k), 1, 12, 40], [120 + lerp(-1, 4, L.k), 1.4, 20, 120 + lerp(-1, 4, L.k), 1, 12, 38], L.k); }, [[.1, 'grass_roll', .8]]);
// 32 «unter künstlicher Sonne.» grúa hacia el sol artificial que brilla en lo alto de la cúpula
shot(35.58, 'Z', null, L => { stadt({ c: V(120, 0, 10), s: 40 }); for (let i = 0; i < 3; i++) { const c = put(KIDS[8 + i], 116 + i * 4, 0, 14, PI); actuar(c, 0, [[0, { aRx: 2.6, aRz: .3, headX: -.5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([120, 4, 34, 120, 10, 10, 50], [120, 6, 30, 120, 28, 10, 50], L.k); }, [[.1, 'shimmer', .8]]);
// 33 «Das ist meine kleine Schwester Lotte.» Lotte en la mesa, levanta la vista de su cuaderno y sonríe (dibujos detrás)
shot(36.53, 'F', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: lerp(1.3, .7, clamp(L.lt / .5)), aRe: 1.3, aLx: 1.0, aLe: 1.4, headX: lerp(.45, -.05, clamp(L.lt / .5)) }); cara(lotte, L.T, { expr: L.lt > .4 ? 'happy' : 'neutral', mouth: L.lt > .4 ? 'open_smile' : 'flat' });
  show(BUCH, HX + 8, 4.45, HZ + 4.4, PI); badge('tag', 'LOTTE', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([HX + 8.3, 6.6, HZ - 3.4, HX + 8, 5.2, HZ + 6, 40], [HX + 8.2, 6.4, HZ - 2, HX + 8, 5.2, HZ + 6, 38], L.k); }, [[.2, 'pencil', .7], [.5, 'giggle', .7]]);
// 34 «Sie ist acht» Lotte, de pie en su silla, levanta las dos manos; 8
shot(37.85, 'I', null, L => { kueche(); const j = Math.abs(Math.sin(L.T * 7)) * .3; put(lotte, HX + 8, 2.75 + j, HZ + 6.2, PI); actuar(lotte, L.lt, [[0, { aLx: 2.6, aRx: 2.6, aLz: .45, aRz: .45, aLe: .4, aRe: .4 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy' });
  badge('gold', '8', W / 2, H * .14, clamp((L.lt - .1) / .25)); cm([HX + 8.2, 6.6, HZ - 5, HX + 8, 6.2, HZ + 6, 44], [HX + 8.1, 6.6, HZ - 3.6, HX + 8, 6.2, HZ + 6, 42], L.k); }, [[.1, 'pop', .8], [.3, 'giggle', .6]]);
// 35 «und malt den ganzen Tag Leuchtquallen.» primer plano del cuaderno: el lápiz de Lotte dibuja una medusa
shot(38.35, 'C', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: 1.15 + Math.sin(L.T * 9) * .1, aRe: 1.3, aRz: Math.cos(L.T * 9) * .12, aLx: 1.0, aLe: 1.4, headX: .5 }); cara(lotte, L.T, { expr: 'happy', mouth: 'smile' });
  show(BUCH, HX + 8, 4.45, HZ + 4.4, PI); cm([HX + 8, 9.4, HZ + 1.2, HX + 8, 4.4, HZ + 4.4, 36], [HX + 8, 8.8, HZ + 1.8, HX + 8, 4.4, HZ + 4.4, 32], L.k); }, [[.05, 'pencil', .9]]);
// 36 «Leuchtquallen.» travelling por la pared del fondo llena de dibujos de medusas
shot(39.23, 'W', null, L => { kueche(); const x = lerp(3, 9, L.k); cm([HX + x, 9.4, HZ + 2, HX + x + .5, 9.4, HZ + 10.8, 44], [HX + x, 9.4, HZ + 3, HX + x + .5, 9.4, HZ + 10.8, 42], L.k); }, [[.1, 'paper', .7]]);
// 37 «„Jonas, schau!» desde fuera: Lotte se sube al banco de la ventana y señala, emocionada
shot(40.10, 'F', null, L => { kueche(); const k = clamp(L.lt / .35); put(lotte, HX - .5, BY + Math.sin(k * PI) * .8, BZ + .8, PI); actuar(lotte, L.lt, [[0, GEST.cheer], [.35, { ...GEST.point, aRx: 1.8 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy', mouth: 'talk_wide' }); lotte.blob.visible = false;
  cm([HX + .3, 6.8, HZ - 24, HX - .3, 6.4, HZ - 8, 30], [HX + .2, 6.7, HZ - 20, HX - .3, 6.4, HZ - 8, 28], L.k); }, [[.1, 'jump', .6], [.4, 'gasp_kid', .6]]);
// 38 «Die Leuchtquallen sind wieder am Walfelsen!“» las medusas brillan junto al Walfelsen
shot(40.96, 'Z', null, L => { cyn({ clear: 1, c: cyp(210, 0, -290) }); CY.WL.visible = true; for (let i = 0; i < 9; i++) { const q = show(QUAL[i], CYX + 200 + (i % 3) * 5 - 4, 14 + (i * 7) % 12 + Math.sin(L.T + i) * .6, -282 + Math.floor(i / 3) * 5 - 8); q.pulse(L.T, i); }
  cm([CYX + 196, 20, -246, CYX + 210, 15, -290, 50], [CYX + 198, 19, -254, CYX + 210, 15, -290, 46], L.k); }, [[.1, 'magic_chime', .8], [.5, 'shimmer', .6]]);
// 39 «„Lotte!» Jonas, con la taza, se gira molesto hacia la ventana donde salta Lotte
shot(42.62, 'C', null, L => { kueche(); put(jonas, HX - 2.4, 0, HZ - 1, .35); actuar(jonas, L.lt, [[0, { aRx: 1.3, aRe: 1.6, headY: .5 }], [.2, { aRx: 1.3, aRe: 1.6, aLx: .9, aLz: .4, aLe: 1.0, headY: .7 }]], { T: L.T }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [0, 0, 0], .9); cara(jonas, L.T, { expr: 'bored', mouth: 'talk' });
  put(lotte, HX, BY, BZ + .8, PI); actuar(lotte, 0, [[0, GEST.point]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' }); lotte.blob.visible = false;
  cm([HX - 1.6, 5.4, HZ + 8.5, HX - 1.6, 5.2, HZ - 6, 46], [HX - 1.7, 5.3, HZ + 7.4, HX - 1.6, 5.2, HZ - 6, 44], L.k); }, [[.1, 'sigh', .7]]);
// 40 «Das sind Quallen!» Jonas abre los brazos: fuera hay medusas; Lotte pegada al cristal
shot(43.25, 'S', null, L => { kueche(); put(jonas, HX + 1.4, 0, HZ - 3, .25); actuar(jonas, L.lt, [[0, 'shrug']], { T: L.T }); cara(jonas, L.T, { expr: 'bored', mouth: 'talk_wide' }); put(lotte, HX - .6, BY, BZ + .8, PI); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.3, aRz: -.3, aLe: .6, aRe: .6 }]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' }); lotte.blob.visible = false;
  for (let i = 0; i < 3; i++) { const q = show(QUAL[i], HX - 2.5 + i * 2.5, 8 + Math.sin(L.T + i), HZ - 18 - i * 2); q.pulse(L.T, i); } cm([HX + 1, 4.8, HZ + 9.5, HX, 6.2, HZ - 9, 50], [HX + .8, 4.8, HZ + 8.6, HX, 6.2, HZ - 9, 48], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 41 «Quallen sind überall!“» fuera: medusas por todas partes alrededor de la casa
shot(44.01, 'R', null, L => { stadt({ c: V(0, 0, 130) }); for (let i = 0; i < 12; i++) { const q = show(QUAL[i], -16 + (i % 4) * 10 + Math.sin(L.T + i) * .5, 6 + Math.floor(i / 4) * 5 + Math.sin(L.T * .8 + i), 118 - (i % 3) * 4); q.pulse(L.T, i); }
  cm([0, 10, 92, 0, 8, 130, 52], [0, 11, 98, 0, 8, 130, 50], L.k); }, [[.1, 'shimmer', .7], [.5, 'giggle', .4]]);
// ===== B: Mira, el pozo, la marea negra y la sala de control (45 – 108.6 s) =====
// Mira sostiene la tablet delante del pecho (pantalla hacia ella); devuelve la posición de la tablet
function holdTab(c, L, key, fn, o = {}) { actuar(c, 0, [[0, { aLx: .75, aRx: .75, aLz: -.25, aRz: -.25, aLe: 1.0, aRe: 1.0, headX: .3, ...(o.pose || {}) }]], { T: L.T }); TAB.draw(key, fn);
  POST.push(() => { const a = handW(c, 'L').lerp(handW(c, 'R'), .5), ry = c.root.rotation.y; show(TAB, a.x + Math.sin(ry) * .3, a.y + .25, a.z + Math.cos(ry) * .3, ry + PI, .55); TAB.rotation.order = 'YXZ'; TAB.rotation.x = -1.0; }); }
// inserto 2D de la pantalla de la tablet (marco con bisel, sobre la escena oscurecida)
function tabUI(L, key, fn, o = {}) { TAB.draw(key, fn); const k = spring(clamp(L.lt / .25)); FX2D.push(c => { c.save(); c.fillStyle = 'rgba(0,10,20,.45)'; c.fillRect(0, 0, W, H); const w = W * .86, h = w * 2 / 3, x = W / 2, y = H * (o.y ?? .4);
  c.translate(x, y); c.scale(k, k); c.rotate(-.03); c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 34, -h / 2 - 34, w + 68, h + 68, 46); c.fill(); c.strokeStyle = '#3a3a3a'; c.lineWidth = 6; c.stroke(); c.drawImage(TAB.cv, -w / 2, -h / 2, w, h);
  if (o.finger) { const fx = lerp(-w * .2, w * .15, clamp(L.k)), fy = h * .1; c.fillStyle = '#7a4a30'; c.beginPath(); c.roundRect(fx - 40, fy, 80, 300, 40); c.fill(); } c.restore(); }); }
const tabFace = (c, L, d = 5.4, k = 0) => onFace(c, d, -.3, .6, 40, k, d * .88);
// plano de Mira con la tablet y el inserto de pantalla encima
function overTab(c, L, near = 2.4) { tabFace(c, L, 6.4, L.k); }
// Mira junto a su estación de medida en el túnel (de cara al túnel)
const MX = -20, MZ = 67.4;
// 42 «Meine beste Freundin Mira» Mira en su estación del túnel, sonríe y saluda con la tablet; nombre
shot(45.03, 'Z', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'temp', (c, w, h) => tempDraw(c, w, h, 0), { pose: L.lt > .3 ? { aRx: 2.5, aRz: .4, aRe: .4 } : {} }); cara(mira, L.T, { expr: 'happy', mouth: 'open_smile' });
  fishBy(L, V(MX, 8, 54), 60, { r: 10 }); badge('tag', 'MIRA', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([MX + .6, 6, MZ + 9.6, MX, 5.4, MZ, 42], [MX + .4, 5.9, MZ + 8.2, MX, 5.4, MZ, 40], L.k); }, [[.2, 'tablet_beep', .6], [.5, 'pop', .5]]);
// 43 «hat für ihr Physik-Referat» inserto: la tablet muestra la curva de temperatura
shot(46.11, 'S', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'x', () => {}); cara(mira, L.T, { expr: 'smile' }); tabFace(mira, L, 6.4, L.k); tabUI(L, 'temp' + Math.floor(L.T * 6), (c, w, h) => tempDraw(c, w, h, L.T), { finger: 1 }); }, [[.1, 'tablet_tap', .8], [.6, 'tablet_beep', .5]]);
// 44 «die Wassertemperatur gemessen.» fuera del cristal: la sonda con su luz roja parpadea en el agua; 4,2 °C
shot(47.19, 'F', null, L => { tun({ c: V(MX, 0, 60) }); put(mira, MX, TY, MZ, PI); actuar(mira, 0, [[0, { aRx: 1.3, aRe: 1.2, headX: .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'smile' });
  fishBy(L, V(MX, 7, 50), 40, { r: 8 }); badge('cyan', '4,2 °C', W / 2, H * .14, clamp((L.lt - .2) / .3)); cm([MX + 3, 6.4, 44, MX, 6, 58, 40], [MX + 2.4, 6.3, 46, MX, 6, 58, 38], L.k); }, [[.2, 'sonar_ping', .6], [.5, 'bubbles', .5]]);
// 45 «Unsere ganze Stadt trinkt» en el túnel: una niña bebe en la fuente de agua potable (de lado)
shot(48.24, 'C', null, L => { tun({ c: V(24, 0, 70) }); const c = put(KIDS[1], 24.6, TY, 68.6, PI + .1); actuar(c, 0, [[0, { lean: .45, headX: .3, aRx: .9, aRe: 1.1, aLx: .4, crouch: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', eyes: 'closed', mouth: 'o' });
  tunWalk(L, 3, 5, { x: 10, gap: 7 }); cm([32, 5.4, 70.5, 24.4, 4.4, 67.6, 40], [31, 5.2, 70.2, 24.4, 4.4, 67.6, 38], L.k); }, [[.2, 'water_drink', .9]]);
// 46 «und atmet» un niño respira hondo bajo la rejilla LUFT, las cintas ondean
shot(49.36, 'W', null, L => { tun({ c: V(36, 0, 70) }); const c = put(KIDS[3], 36, TY, 70, .2); const b = Math.sin(L.lt * 4) * .5 + .5; actuar(c, 0, [[0, { aLx: .6 + b * .3, aRx: .6 + b * .3, aLz: .5, aRz: .5, headX: -.35, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'relief' }); ventOn(L.T);
  cm([36.6, 7.4, 80, 36, 9, 70, 46], [36.4, 7.2, 78.4, 36, 9.4, 70, 44], L.k); }, [[.1, 'breath_in', .9], [.4, 'air_vent', .6]]);
// 47 «durch einen einzigen, riesigen Ansaugschacht.» la boca enorme del Hauptschacht, con el ventilador girando
shot(49.66, 'Z', null, L => { stadt({ c: V(0, 0, -215), s: 80 }); suck(V(0, 22, -229), L.T, 90, { r: 26, len: 50 }); fishBy(L, V(0, 30, -250), 60, { r: 14 });
  cm([8, 16, -300, 0, 24, -215, 50], [6, 18, -286, 0, 24, -215, 48], L.k); }, [[.1, 'intake_hum', .9], [.5, 'water_rush', .6]]);
// 48 «Er saugt Meerwasser an,» primer plano de la rejilla: el agua y las burbujas entran en espiral
shot(51.64, 'R', null, L => { stadt({ c: V(0, 0, -215), s: 60 }); suck(V(0, 22, -229), L.T, 110, { r: 18, len: 30, v: .9 }); cm([0, 22, -258, 0, 22, -228, 46], [0, 22, -250, 0, 22, -228, 46], L.k); }, [[.05, 'water_suck', 1]]);
// 49 «reinigt es,» el Wasserwerk con sus tubos; burbujas limpias suben por las tuberías
shot(52.81, 'S', null, L => { stadt({ c: V(-60, 0, -200), s: 50 }); bubbles(V(-50, 2, -204), L.T, 70, { r: 5, h: 26, v: .7 }); cm([-30, 20, -140, -60, 12, -200, 48], [-34, 19, -146, -60, 12, -200, 46], L.k);
  badge('tag', 'FILTER ✓', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'filter_hum', .8], [.4, 'bubbles', .6]]);
// 50 «und Maschinen machen aus dem sauberen Wasser Sauerstoff.» el Sauerstoffwerk: tanques con burbujas, técnico revisa
shot(53.39, 'I', null, L => { o2w(L.T); const c = put(CREW[1], SAX - 6, 0, 4, -.5); actuar(c, 0, [[0, { aRx: 1.6, aRe: .8, headY: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'smile' }); cm([SAX - 2, 8, 30, SAX - 6, 8, -4, 46], [SAX - 1, 8.5, 26, SAX - 6, 9, -4, 44], L.k); }, [[.1, 'machine_hum', .8], [.5, 'bubbles', .7]]);
// 51 «Sauerstoff.» primer plano: un tanque O₂ lleno de burbujas
shot(54.75, 'F', null, L => { o2w(L.T); cm([SAX - 26, 6, -3, SAX - 26, 7, -12, 46], [SAX - 26, 7, -4.5, SAX - 26, 8.5, -12, 44], L.k); badge('cyan', 'O₂', W / 2, H * .14, clamp((L.lt - .1) / .25)); }, [[.05, 'bubbles', .9]]);
// 52 «Kein sauberes Wasser,» en la fuente del túnel: el agua se corta; Jonas pone su vaso boca abajo
shot(55.69, 'C', null, L => { tun({ c: V(24, 0, 70) }); put(jonas, 25.4, TY, 69.4, .5); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.2, headX: .25 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [PI, 0, 0], .9);
  TRWAS.visible = L.k < .3; badge('red', '💧✖', W / 2, H * .14, clamp((L.lt - .2) / .3)); cm([29.5, 5.2, 76, 25, 4.6, 69, 40], [29, 5.1, 74.6, 25, 4.6, 69, 38], L.k); }, [[.1, 'drip', .9], [.5, 'hmm', .5]]);
// 53 «keine Luft.» Jonas aguanta la respiración: mofletes hinchados, se pone rojo
shot(56.69, 'Z', 'punch', L => { tun(); put(jonas, -2, TY, 70, .1); actuar(jonas, 0, [[0, { aLx: .3, aRx: .3, aLz: .2, aRz: .2, headX: -.1, lean: -.05 }]], { T: L.T }); cara(jonas, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); jonas.root.scale.setScalar(.9 * (1 + Math.sin(L.lt * 6) * .01));
  TINT = `rgba(255,40,40,${(clamp(L.k) * .12).toFixed(3)})`; onFace(jonas, 4.6, 0, 0, 40, L.k, 4.2); }, [[.05, 'gulp', .8], [.5, 'heartbeat', .7]]);
// 54 «„Komisch“, sagte Mira.» Mira frunce el ceño mirando la tablet
shot(57.35, 'S', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'temp2', (c, w, h) => tempDraw(c, w, h, 1.2)); say(mira, L, 57.35, 58.6, 'confused'); tabFace(mira, L, 5.8, L.k); }, [[.2, 'hmm', .7]]);
// 55 «„Am Küstencanyon» la cámara baja por el cañón: el agua empieza a enturbiarse
shot(58.64, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 0, -60) }); MUD2.set(cyp(0, 3, -90), 26, .4 + L.k * .4, L.T, { sy: .3, roll: .3 }); show(SCHILD[0], CYX - 6, 8, -30, PI / 2); SCHILD[0].swim(L.T);
  cm([CYX + 4, 24, 40, CYX, 10, -100, 54], [CYX + 3, 20, 20, CYX, 8, -100, 52], L.k); }, [[.1, 'deep_rumble', .5]]);
// 56 «wird das Wasser plötzlich trüb.“» primer plano: nubes de lodo suben del fondo del cañón
shot(59.48, 'C', null, L => { cyn({ clear: 1, c: cyp(0, 0, -70) }); MUD2.set(cyp(0, 2, -70), 16, .6 + L.k * .4, L.T * 1.5, { sy: .8, roll: .6 }); fishBy(L, cyp(0, 16, -80), 60, { r: 10, flee: V(0, 0, 1), fk: L.k * 6 });
  cm([CYX + 6, 14, -10, CYX, 6, -70, 48], [CYX + 5, 13, -18, CYX, 6, -70, 46], L.k); badge('tag', 'TRÜB', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'mud_bubble', .8]]);
// 57 «Dann blinkte eine Warnung auf ihrem Tablet.» inserto: WARNUNG amarilla parpadea en la tablet
shot(61.19, 'F', 'punch', L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'x', () => {}); cara(mira, L.T, { expr: 'shock' }); tabFace(mira, L, 6.4, L.k); const b = Math.floor(L.T * 4) % 2; tabUI(L, 'warn' + b, (c, w, h) => warnDraw(c, w, h, 'WASSER TRÜB', 'KÜSTENCANYON', '#ffd23f', b)); }, [[.05, 'alert_beep', 1], [.5, 'alert_beep', .8]]);
// ---- la marea negra ----
// 58 «Oben an der Küste hatte ein Vulkan» el volcán ruge en la costa, la pluma de ceniza sube
shot(63.03, 'Z', null, L => { surf(L.T, { c: sfp(320, 0, -760), s: 300 }); cm([SFX + 60, 150, -120, SFX + 320, 170, -760, 50], [SFX + 70, 154, -140, SFX + 320, 190, -760, 48], L.k); }, [[.05, 'volcano_boom', 1], [.4, 'rumble', .8]]);
// 59 «die ganze Nacht Asche gespuckt.» de noche: la ceniza cae sobre las ruinas
shot(64.35, 'S', null, L => { surf(L.T, { c: sfp(0, 0, -400) }); renderer.toneMappingExposure = .7; setSky([.12, .1, .1], [.26, .2, .18], [.5, .3, .2]); scene.fog.color.setRGB(.28, .22, .2); PART = 'ceniza';
  cm([SFX - 10, 20, -260, SFX + 20, 40, -460, 50], [SFX - 6, 18, -280, SFX + 20, 38, -460, 48], L.k); }, [[.1, 'ash_fall', .8]]);
// 60 «Der Regen hat tonnenweise Gift» lluvia sobre la costa gris; charcos verdes que brillan
shot(65.61, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -360), rain: 1 }); cm([SFX + 20, 10, -300, SFX - 10, 2, -370, 50], [SFX + 16, 9, -306, SFX - 10, 2, -370, 48], L.k); badge('red', 'TONNEN GIFT', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.05, 'rain_heavy', 1]]);
// 61 «vom Land ins Meer gespült.» a ras de la orilla: el veneno verde brilla en los charcos y corre hacia el mar gris
shot(66.89, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -320), rain: 1 }); cm([SFX - 30, 10, -250, SFX - 10, 2, -350, 46], [SFX - 26, 9, -258, SFX - 10, 2, -350, 44], L.k); }, [[.1, 'water_stream', .9]]);
// 62 «Und das ganze Gift ist gesunken.» bajo la superficie: columnas negras se hunden hacia el fondo
shot(68.19, 'R', null, L => { cyn({ clear: 1, c: cyp(0, 0, 60) }); MUD.set(cyp(0, lerp(110, 60, L.k), 60), 30, .7, L.T, { sy: 1.6, roll: .3 }); fishBy(L, cyp(0, 40, 60), 80, { r: 20, flee: V(1, 0, 0), fk: L.k * 12 });
  cm([CYX + 40, 40, 140, CYX, 70, 60, 54], [CYX + 36, 36, 132, CYX, 60, 60, 52], L.k); }, [[.1, 'sink_whoosh', .8]]);
// 63 «Es wurde zu einem Fluss aus schwarzem Wasser,» sobre la repisa: el río de lodo negro avanza hacia la cámara
shot(69.76, 'S', null, L => { cyn({ clear: 1, c: cyp(0, 70, -260) }); flow(L.T); cm([CYX + 16, 92, -200, CYX, 72, -300, 50], [CYX + 14, 90, -208, CYX, 72, -300, 48], L.k); }, [[.1, 'dark_flow', .9]]);
// 64 «schwerer als das Meer drumherum.» a ras: la capa negra pegada al fondo; encima, agua clara con peces
shot(71.65, 'F', null, L => { cyn({ clear: 1, c: cyp(0, 70, -260) }); flow(L.T); fishBy(L, cyp(0, 92, -260), 60, { r: 10 }); cm([CYX + 38, 80, -250, CYX, 76, -262, 44], [CYX + 34, 80, -252, CYX, 76, -262, 42], L.k); badge('tag', 'SCHWERER ⬇', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'heavy_flow', .9]]);
// 65 «Er rollte den Canyon hinunter.» siguiendo el lodo hacia el borde del acantilado
shot(72.95, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 70, -200) }); flow(L.T); cm([CYX + 6, 96, -290, CYX, 70, -180, 54], [CYX + 6, 92, -250, CYX, 66, -160, 52], L.k); }, [[.1, 'dark_flow', .9]]);
// 66 «Und dann stürzte er:» desde el borde: el lodo negro cae al vacío
shot(74.31, 'Z', 'punch', L => { cyn({ clear: 1, c: cyp(0, 40, -166) }); flow(L.T); cm([CYX + 14, 90, -200, CYX, 30, -150, 58], [CYX + 12, 88, -196, CYX, 22, -146, 58], L.k); }, [[.05, 'waterfall_roar', 1]]);
// 67 «ein schwarzer Wasserfall,» desde abajo: la cascada negra entera, nube de lodo en la base
shot(74.98, 'B', 'slow', L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); flow(L.T); cm([CYX + 4, 14, -20, CYX, 40, -166, 58], [CYX + 3, 18, -55, CYX, 42, -166, 54], L.k, easeIn); }, [[.1, 'waterfall_roar', .9]]);
// 68 «dreimal so hoch wie unser Rathaus,» tres Rathäuser fantasma se apilan delante de la cascada
shot(76.23, 'I', null, L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); flow(L.T); for (let i = 0; i < 3; i++) { const k = clamp((L.lt - i * .3) / .25); if (k > 0) show(RHG[i], CYX, i * 24 * .7, -140, 0, .7 * spring(k)); }
  cm([CYX + 3, 30, -40, CYX, 36, -150, 58], [CYX + 3, 32, -48, CYX, 38, -150, 56], L.k); badge('gold', '3×', W / 2, H * .14, clamp((L.lt - .9) / .25)); }, [[.1, 'pop', .7], [.4, 'pop', .7], [.7, 'pop', .8]]);
// 69 «der in Zeitlupe über die Klippe floss.» en el borde: el lodo se derrama despacio sobre las rocas
shot(77.71, 'S', null, L => { cyn({ clear: 1, c: cyp(0, 70, -166) }); flow(L.T * .4); cm([CYX + 22, 66, -140, CYX, 64, -170, 46], [CYX + 20, 65, -142, CYX, 62, -170, 44], L.k); }, [[.1, 'slow_pour', .9]]);
// 70 «Jede Schildkröte am Riff drehte sich um und floh.» las tortugas del arrecife dan la vuelta y huyen hacia cámara
shot(79.40, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 0, 0) }); for (let i = 0; i < 4; i++) { const k = clamp((L.lt - i * .15) / .5), ry = lerp(PI, 0, easeInOut(k)); show(SCHILD[i], CYX - 9 + i * 6, 6 + i * 2, -20 + k * 10 + L.lt * 4, ry); SCHILD[i].swim(L.T * 2); }
  fishBy(L, cyp(0, 12, -10), 120, { r: 14, flee: V(0, 0, 1), fk: L.k * 14 }); MUD2.set(cyp(0, 4, -70), 22, .6, L.T, { sy: .5 }); cm([CYX + 2, 12, 30, CYX, 9, -14, 50], [CYX + 1.5, 11, 24, CYX, 9, -14, 48], L.k); }, [[.1, 'flee_whoosh', .9], [.5, 'bubbles', .6]]);
// 71 «„Jonas, schau dir das an“, flüsterte Mira.» en el túnel: Mira tira de la manga de Jonas y le enseña la tablet
shot(81.89, 'C', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX - 1.2, TY, MZ + .6, .5); holdTab(mira, L, 'map0', (c, w, h) => karte(c, w, h, { screen: 1, tide: .3, title: 'SENSOREN · KÜSTENCANYON' }), { pose: { aLx: .5, aRx: .5 } }); say(mira, L, 81.89, 83.4, 'worried');
  put(jonas, MX + 2.2, TY, MZ + 1.4, -.6); actuar(jonas, 0, [[0, { lean: .15, headX: .25, headY: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  cm([MX + .6, 6, MZ + 11, MX + .4, 5.2, MZ + 1, 42], [MX + .5, 5.8, MZ + 9.6, MX + .4, 5.2, MZ + 1, 40], L.k); }, [[.1, 'whisper', .7]]);
// 72 «„Das ist kein Schlamm.» inserto: la mancha negra crece en el mapa de la tablet
shot(83.93, 'F', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'x', () => {}); cara(mira, L.T, { expr: 'worried' }); tabFace(mira, L, 6.4, L.k); const t = .3 + L.k * .4; tabUI(L, 'map' + Math.round(t * 20), (c, w, h) => karte(c, w, h, { screen: 1, tide: t, title: 'KEIN SCHLAMM' })); }, [[.1, 'alert_beep', .6]]);
// 73 «Das kommt direkt auf unseren Schacht zu.“» la nube negra avanza por el cañón hacia la cámara; los peces huyen
shot(84.85, 'Z', null, L => { cyn({ clear: 1, c: cyp(0, 0, 40) }); MUD.set(cyp(0, 12, lerp(-20, 30, L.k)), 30, 1, L.T, { sy: .8, roll: .8, sx: 1.2 }); fishBy(L, cyp(0, 12, 60), 100, { r: 12, flee: V(0, 0, 1), fk: 6 + L.k * 8 });
  cm([CYX + 3, 14, 100, CYX, 14, 20, 52], [CYX + 3, 14, 94, CYX, 14, 20, 50], L.k); }, [[.1, 'deep_rumble', 1], [.5, 'tension_hit', .7]]);
// ---- sala de control ----
// 74 «Auf dem großen Bildschirm» la sala de control: la pantalla gigante con el mapa, técnicos tecleando
shot(86.53, 'W', null, L => { ctrl({ T: L.T }); CR.BIG.draw('m1', (c, w, h) => karte(c, w, h, { screen: 1, tide: .7, title: 'WASSERWERKE · LAGE' })); airPanels('--', '#2ad8ff'); put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { aRx: 1.2, aRz: .1, aRe: .6, headY: .4 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  cm([CRX + 2, 10, 36, CRX, 11, -14, 52], [CRX + 1.5, 9.5, 30, CRX, 10.5, -14, 50], L.k); }, [[.1, 'computer_room', .8], [.4, 'keyboard', .6]]);
// 75 «gab Doktor Brandt, die Chefin der Wasserwerke, schon Befehle.» Brandt, delante de la pantalla, da órdenes con el auricular
shot(87.47, 'C', null, L => { ctrl({ T: L.T }); CR.BIG.draw('m1', (c, w, h) => karte(c, w, h, { screen: 1, tide: .7, title: 'WASSERWERKE · LAGE' })); put(brandt, CRX, 0, -15, 0); actuar(brandt, L.lt, [[0, { aRx: 1.9, aRz: -.3, aRe: 2.2, headX: .05 }], [.6, GEST.point]], { T: L.T }); say(brandt, L, 87.47, 89.9, 'determined');
  badge('tag', 'DR. BRANDT', W / 2, H * .14, clamp((L.lt - .4) / .3)); onBody(brandt, 13, 0, .05, 40, L.k, 11, null, 3.6); }, [[.2, 'radio_click', .7]]);
// 76 «„Äußere Filter schließen!» Brandt grita al micro
shot(90.29, 'Z', 'punch', L => { ctrl({ T: L.T }); put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { aRx: 1.9, aRz: -.3, aRe: 2.2, lean: .12, headX: .05 }]], { T: L.T }); say(brandt, L, 90.29, 91.3, 'shout'); onFace(brandt, 5, 0, .5, 40, L.k, 4.4); }, [[.05, 'radio_click', .8]]);
// 77 en la pantalla gigante: los seis filtros exteriores se cierran uno tras otro
shot(90.85, 'S', null, L => { ctrl({ T: L.T }); const n = Math.min(6, Math.floor(L.k * 7)); CR.BIG.draw('f' + n, (c, w, h) => { ui(c, w, h, 'AUSSENFILTER', '#2ad8ff'); for (let i = 0; i < 6; i++) { const x = w * (.12 + i * .152), on = i < n; c.fillStyle = on ? '#3aff8a' : '#203040'; c.fillRect(x - w * .06, h * .3, w * .12, h * .4); c.fillStyle = '#ffffff'; c.font = `700 ${h * .08}px ${FONT}`; c.textAlign = 'center'; c.fillText(on ? 'ZU' : 'OFFEN', x, h * .82); } });
  cm([CRX, 9, 18, CRX, 12, -25, 50], [CRX, 9.5, 14, CRX, 12.5, -25, 48], L.k); }, [[.1, 'machine_clunk', .8], [.4, 'machine_clunk', .7], [.7, 'machine_clunk', .7]]);
// 78 «Alle Teams auf ihre Posten!“» en el hangar: la tripulación corre a sus puestos con los cascos
shot(91.40, 'W', null, L => { hang(); for (let i = 0; i < 6; i++) { const c = CREW[i]; put(c, HGX - 30 + i * 6 + L.lt * 9, Math.abs(Math.sin(L.T * 13 + i)) * .35, 14 - (i % 2) * 5, PI / 2 - .3); actuar(c, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'determined', mouth: 'o' }); }
  cm([HGX + 10, 8, 34, HGX - 6, 5, 10, 50], [HGX + 12, 8, 32, HGX - 2, 5, 10, 48], L.k); }, [[.05, 'alarm_short', .7], [.2, 'footsteps_run', .9]]);
// 79 «Dann wurde die Warnung rot.» la pantalla gigante se pone roja, giran las alarmas
shot(92.67, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); const b = Math.floor(L.T * 4) % 2; CR.BIG.draw('r' + b, (c, w, h) => warnDraw(c, w, h, 'SCHWARZE FLUT', 'KONTAMINATION · HAUPTSCHACHT', '#ff2a1a', b)); TINT = `rgba(255,0,0,${(.08 + b * .05).toFixed(2)})`;
  cm([CRX, 10, 30, CRX, 12, -20, 54], [CRX, 10.5, 24, CRX, 12.5, -20, 52], L.k); }, [[.0, 'alarm', 1]]);
// 80 «Zwölf Minuten später» reloj: 12 MINUTEN SPÄTER; el pozo en silencio, la nube negra al fondo
shot(93.94, 'I', null, L => { stadt({ c: V(0, 0, -215), s: 80 }); MUD.set(V(-30, 20, lerp(-340, -320, L.k)), 30, 1, L.T, { sy: .6 }); cm([24, 28, -300, 0, 22, -228, 50], [22, 28, -294, 0, 22, -228, 48], L.k); badge('gold', '12 MINUTEN SPÄTER', W / 2, H * .14, clamp((L.lt - .05) / .25)); }, [[.05, 'clock_tick', .9]]);
// 81 «traf die schwarze Flut unseren Hauptschacht.» la nube negra golpea la boca del pozo; la cámara tiembla
shot(94.62, 'C', 'punch', L => { stadt({ c: V(0, 0, -215), s: 80 }); MUD.set(V(lerp(-50, -10, easeOut(clamp(L.lt / .6))), 22, -250), 24, 1, L.T * 2, { sy: .8, roll: 1.2 }); SHAKE = clamp(1 - L.lt / 1.2);
  cm([40, 24, -300, 0, 22, -232, 50], [38, 24, -296, 0, 22, -232, 48], L.k); }, [[.3, 'impact_big', 1], [.35, 'rumble', .8]]);
// 82 «Das Sicherheitssystem funktionierte:» pantalla verde SICHERHEITSSYSTEM AKTIV; Brandt asiente
shot(96.54, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('ok', (c, w, h) => { ui(c, w, h, 'SICHERHEITSSYSTEM', '#3aff8a', '#021208'); c.fillStyle = '#3aff8a'; c.font = `700 ${h * .22}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AKTIV ✓', w / 2, h * .55); });
  put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { headX: Math.max(0, Math.sin(L.lt * 9)) * .25, aLx: .4, aRx: .4 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); onBody(brandt, 12, -.15, .08, 42, L.k, 10.5, null, 3.6); }, [[.1, 'confirm_beep', .9]]);
// 83 «Die Tore knallten zu.» las compuertas amarillas se cierran de golpe sobre la boca del pozo
shot(98.05, 'Z', 'punch', L => { stadt({ c: V(0, 0, -215), s: 80 }); const k = clamp((L.lt - .1) / .3); KO.setGate(easeIn(k)); MUD.set(V(-34, 10, -262), 16, 1, L.T, { sy: .8 }); SHAKE = k >= 1 ? clamp(1 - (L.lt - .4) / .5) : 0;
  cm([0, 22, -276, 0, 22, -229, 50], [0, 22, -270, 0, 22, -229, 50], L.k); }, [[.38, 'gate_slam', 1], [.4, 'impact_big', .9]]);
// 84 «Und dann wurde alles still.» la sala de control se apaga a media luz; todos quietos, mirando arriba (zoom lento)
shot(99.01, 'B', 'slow', L => { ctrl({ T: 0, mood: 'scared' }); CR.lights(lerp(1, .25, L.k)); hemi.intensity *= lerp(1, .5, L.k); CR.BIG.draw('blank', (c, w, h) => { ui(c, w, h, null); });
  put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { headX: -.2, aLx: .2, aRx: .2 }]], { T: 0 }); cara(brandt, L.T, { expr: 'worried' }); cm([CRX, 9, 30, CRX, 9, -14, 52], [CRX, 8.6, 22, CRX, 8, -14, 50], L.k, easeIn); }, [[.1, 'power_down', 1]]);
// 85 «Die Pumpen blieben stehen,» el ventilador del pozo se frena hasta pararse
shot(100.28, 'S', null, L => { stadt({ c: V(0, 0, -215), s: 60 }); KO.setGate(1); badge('red', 'PUMPEN AUS', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([44, 24, -196, 16, 6, -150, 48], [42, 23, -192, 16, 6, -150, 46], L.k); }, [[.05, 'pump_stop', 1]]);
// 86 «die Wasserreiniger blieben stehen,» las ventanas del Wasserwerk se apagan una a una
shot(101.50, 'W', null, L => { stadt({ c: V(-60, 0, -200), s: 50 }); wwLights(clamp(1 - L.k * 1.6)); cm([-36, 20, -144, -60, 12, -200, 46], [-38, 19, -150, -60, 12, -200, 44], L.k); }, [[.05, 'machine_stop', 1]]);
// 87 «und auch die Maschinen, die unseren Sauerstoff machen.» en el Sauerstoffwerk: las burbujas se paran, luces rojas
shot(102.66, 'C', null, L => { o2w(L.T); SA.run(clamp(1 - L.k * 1.5)); SA.lights(lerp(1, .3, L.k)); const c = put(CREW[1], SAX - 6, 0, 4, PI - .4); actuar(c, 0, [[0, GEST.hands_head]], { T: L.T }); cara(c, L.T, { expr: 'shock' });
  cm([SAX - 2, 8, 30, SAX - 6, 8, -4, 46], [SAX - 2, 8.5, 26, SAX - 6, 9, -4, 44], L.k); }, [[.05, 'machine_stop', 1], [.4, 'gasp', .6]]);
// 88 «Auf jedem Bildschirm der Stadt» la pantalla pública del túnel se enciende; la gente se para a mirarla
shot(104.94, 'R', null, L => { tun({ c: V(-40, 0, 70) }); tScreen('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); for (let i = 0; i < 5; i++) { const c = BG[i + 2]; put(c, -46 + i * 3, TY, 72 + (i % 2) * 2, PI + (i - 2) * .1); actuar(c, 0, [[0, i % 2 ? GEST.shock : { headX: -.2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock' }); }
  cm([-40, 8, 78, -40, 8.4, 65, 48], [-40, 8.2, 80, -40, 8.4, 65, 48], L.k); }, [[.1, 'screen_on', .9], [.5, 'crowd_gasp', .7]]);
// 89 «eine einzige Zahl:» en la cocina, la tablet de casa también muestra el número; Lotte la mira
shot(106.44, 'S', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: .9, aLx: .9, aLe: 1.3, aRe: 1.3, headX: .3 }); cara(lotte, L.T, { expr: 'scared' }); show(TAB, HX + 8, 4.7, HZ + 3.6, PI); TAB.rotation.x = -1.1; TAB.draw('n90', (c, w, h) => bigNum(c, w, h, 90, 'MIN NOTLUFT', '#ff3a2a'));
  cm([HX + 8.2, 7.8, HZ - 5.4, HX + 8, 4.8, HZ + 4, 40], [HX + 8.2, 7.6, HZ - 4.4, HX + 8, 4.8, HZ + 4, 38], L.k); }, [[.1, 'alert_beep', .8]]);
// 90 «Neunzig Minuten Notluft.» zoom lento a la pantalla gigante: 90
shot(107.04, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1, mood: 'scared' }); CR.BIG.draw('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a')); airPanels(90); cm([CRX, 12, 20, CRX, 13, -25, 52], [CRX, 13, 0, CRX, 13, -25, 46], L.k, easeIn); }, [[.05, 'heartbeat', .8]]);
// ===== C: evacuación, «no hay arriba», el archivo y el plan (108.6 – 168.2 s) =====
// 91 «Die Schulen wurden geräumt.» una profesora guía una fila de niños con mochilas por el túnel
shot(108.59, 'W', null, L => { tun({ c: V(-10, 0, 70) }); const t = put(BG[1], 4 - L.lt * 2.6, TY + Math.abs(Math.sin(L.T * 9)) * .1, 70, -PI / 2 + .5); actuar(t, 0, [[0, { ...walkP(L.T, 0), aRx: 2.4, aRz: .3, aRe: .3 }]], { T: L.T }); say(t, L, 0, 0, 'determined');
  for (let i = 0; i < 6; i++) { const c = KIDS[i]; put(c, 8 + i * 2.6 - L.lt * 2.6, TY + Math.abs(Math.sin(L.T * 10 + i)) * .12, 69 + (i % 2) * 1.6, -PI / 2 + .3); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'worried' }); attach(RUCK[i % 4], c.spine, [0, 1.1, -.9]); }
  cm([-6, 6, 73, 6, 4, 69.5, 46], [-7, 6, 72.6, 4, 4, 69.5, 44], L.k); }, [[.05, 'footsteps_crowd', .9], [.4, 'alarm_far', .5]]);
// 92 «Omas wurden in Rollstühlen» un vecino empuja a una abuela en silla de ruedas
shot(109.79, 'S', null, L => { tun({ c: V(10, 0, 70) }); const x = 16 - L.lt * 2.4; show(ROLL[0], x, TY, 69, -PI / 2); ROLL[0].wheels.forEach(w => w.rotation.x = L.T * 3); const o = OMA[0]; sit(o, x, TY + 2.25, 69, -PI / 2, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2, headY: .3 }); cara(o, L.T, { expr: 'worried' });
  const p = put(BG[6], x + 3.6, TY + Math.abs(Math.sin(L.T * 9)) * .1, 69, -PI / 2); actuar(p, 0, [[0, { ...walkP(L.T, 1), aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }]], { T: L.T }); cara(p, L.T, { expr: 'determined' });
  onBody(o, 13, .45, .1, 42, L.k, 11.5, null, 2.4); }, [[.05, 'wheelchair_roll', .9]]);
// 93 «durch die Gänge geschoben,» dos sillas de ruedas y familias con mochilas avanzan por el túnel
shot(110.99, 'C', null, L => { tun({ c: V(0, 0, 70) }); for (let i = 0; i < 2; i++) { const x = 6 + i * 12 - L.lt * 2.4; show(ROLL[i], x, TY, 68 + i * 3, -PI / 2); ROLL[i].wheels.forEach(w => w.rotation.x = L.T * 3); const o = OMA[i]; sit(o, x, TY + 2.25, 68 + i * 3, -PI / 2, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2 }); cara(o, L.T + i, { expr: 'worried' });
    const p = put(BG[6 + i], x + 3.6, TY, 68 + i * 3, -PI / 2); actuar(p, 0, [[0, { ...walkP(L.T, i), aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }]], { T: L.T }); cara(p, L.T, { expr: 'worried' }); }
  tunWalk(L, 4, 10, { x: 4, dir: -1, expr: 'worried' }); cm([-14, 9, 72, 6, 4, 70, 46], [-15, 9, 71.6, 4, 4, 70, 44], L.k); }, [[.05, 'crowd_murmur', .8]]);
// 94 «alle Richtung Schutzkuppeln.» la multitud camina hacia el cartel verde SCHUTZKUPPEL
shot(112.05, 'Z', null, L => { tun({ c: V(-90, 0, 70) }); tunWalk(L, 10, 0, { x: -84, dir: -1, gap: 4, expr: 'worried' }); cm([-70, 7, 70, -100, 8, 68, 50], [-74, 7, 70, -100, 9, 68, 48], L.k); }, [[.05, 'crowd_murmur', .9]]);
// 95 «„Jonas, warum schwimmen wir nicht einfach nach oben?“» Lotte tira de la manga de Jonas en medio de la gente
shot(113.24, 'C', null, L => { tun({ c: V(-30, 0, 70) }); put(jonas, -30, TY, 70.6, .25); actuar(jonas, 0, [[0, { aLx: .5, aLz: -.3, headX: .3, headY: -.3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  put(lotte, -32.2, TY, 71.6, .9); actuar(lotte, 0, [[0, { aRx: 1.4 + Math.sin(L.T * 10) * .15, aRz: -.3, aRe: .4, headX: -.35, headY: .4 }]], { T: L.T }); say(lotte, L, 113.24, 115.0, 'worried');
  tunWalk(L, 6, 4, { x: -30, gap: 6, expr: 'worried' }); cm([-30.6, 4.6, 80, -31, 3.8, 71, 42], [-30.6, 4.5, 78.6, -31, 3.8, 71, 40], L.k); }, [[.1, 'tug', .6]]);
// 96 «nach oben?» mirando arriba a través del cristal: la luz lejana de la superficie
shot(114.86, 'R', null, L => { tun({ c: V(-30, 0, 70) }); put(lotte, -31, TY, 70.4, .3); actuar(lotte, 0, [[0, { headX: -.6, aRx: 2.6, aRz: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'lookup' }); fishBy(L, V(-30, 40, 60), 80, { r: 20 });
  cm([-29.6, 2.4, 74, -31, 60, 60, 52], [-29.6, 2.4, 74, -31, 90, 58, 54], L.k); }, [[.1, 'whale_far', .5]]);
// 97 «Mira holte eine Kamera von der Oberfläche auf den Bildschirm.» Mira teclea y la tablet muestra la imagen de la superficie
shot(116.10, 'S', null, L => { tun({ c: V(-30, 0, 70) }); put(mira, -28, TY, 70, .2); holdTab(mira, L, 'cam' + Math.floor(L.T * 3), (c, w, h) => { ui(c, w, h, 'KAMERA OBERFLÄCHE 3', '#ffd23f'); c.fillStyle = '#5a5a5a'; c.fillRect(10, 30, w - 20, h - 40); c.fillStyle = '#2a2a2a'; for (let i = 0; i < 9; i++) c.fillRect(20 + i * 30, 90 - (i * 37) % 40, 22, 70 + (i * 37) % 40); });
  cara(mira, L.T, { expr: 'determined' }); tabFace(mira, L, 5.4, L.k); }, [[.1, 'tablet_tap', .8], [.5, 'static', .5]]);
// 98 imagen de la cámara: el mar gris y quieto de la superficie, un bote salvavidas vacío
shot(117.52, 'F', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .04 }); show(BOOT, SFX, .3 + Math.sin(L.T * 2) * .3, -20, .4); cm([SFX + 10, 7, 20, SFX, 3, -20, 46], [SFX + 9, 7, 16, SFX, 3, -20, 44], L.k); }, [[.05, 'static', .7], [.2, 'wind_howl', .6]]);
// 99 «Ein fliegendes Monster schnappte sich ein leeres Rettungsboot» el monstruo baja y agarra el bote con las garras
shot(118.70, 'Z', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .05 }); const k = clamp(L.lt / 1.1); const m = show(MON[0], SFX + lerp(30, 0, k), lerp(50, 9, easeOut(k)), -20, -PI / 2, 1.3); m.flap(L.T * 1.4); m.grab(k); m.bite(.3);
  show(BOOT, SFX, k > .9 ? (k - .9) * 30 : .3, -20, .4); cm([SFX + 8, 8, 24, SFX, 14, -20, 48], [SFX + 7, 9, 20, SFX, 16, -20, 46], L.k); }, [[.2, 'monster_screech', 1], [.8, 'wood_creak', .7]]);
// 100 «und zerriss es wie Papier.» el bote se parte en dos en el aire
shot(121.28, 'C', 'punch', L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .08 }); const m = show(MON[0], SFX, 18, -20, -PI / 2, 1.3); m.flap(L.T * 1.4); m.grab(1); m.bite(1);
  for (const [i, h] of BOOT2.entries()) show(h, SFX + (i ? 1 : -1) * (2 + L.lt * 8), 12 - L.lt * L.lt * 9, -20, i * PI + (i ? 1 : -1) * L.lt * 2); dust(V(SFX, 12, -20), L.t0, L.T, 12, 1.2); cm([SFX + 8, 12, 20, SFX, 14, -20, 46], [SFX + 7, 12, 16, SFX, 13, -20, 44], L.k); }, [[.05, 'rip_crash', 1], [.3, 'monster_roar', .8]]);
// 101 «Dahinter war die ganze Küste grau.» la cámara gira: la costa entera gris de ceniza
shot(122.56, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -400), s: 300 }); feed('KAMERA OBERFLÄCHE 3', { noise: .05 }); cm([SFX - 40, 30, 60, SFX - 60, 40, -450, 52], [SFX + 40, 30, 60, SFX + 60, 40, -450, 52], L.k); }, [[.05, 'wind_howl', .9]]);
// 102 «Es gab kein Oben.» Jonas y Lotte, juntos, miran la tablet en silencio (zoom lento)
shot(124.18, 'B', 'slow', L => { tun({ c: V(-30, 0, 70) }); put(jonas, -30.6, TY, 70.4, .15); actuar(jonas, 0, [[0, { aLx: .5, aLz: -.4, aLe: .8, headX: .25 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' }); put(lotte, -32.6, TY, 71, .5); actuar(lotte, 0, [[0, GEST.hug_self]], { T: L.T }); cara(lotte, L.T, { expr: 'sad' });
  cm([-31, 4.6, 79, -31.4, 3.8, 70.6, 40], [-31, 4.4, 75.6, -31.4, 3.8, 70.6, 38], L.k, easeIn); }, [[.1, 'sad_pad', .8]]);
// 103 «Dann hallte die Stimme von Doktor Brandt durch alle Lautsprecher:» los altavoces del túnel; ondas de sonido; la gente se para
shot(125.06, 'S', null, L => { tun({ c: V(-10, 0, 70) }); tunWalk(L, 6, 2, { x: -10, gap: 5, expr: 'worried' }); for (const [i, l] of LSP.entries()) l.scale.setScalar(1 + Math.max(0, Math.sin(L.T * 12 + i)) * .12);
  cm([-6, 6, 72, -10, 13, 70, 50], [-7, 6.4, 72, -10, 13.4, 70, 48], L.k); }, [[.05, 'pa_chime', 1]]);
// 104 «„Das ist ein Notfall für die ganze Stadt.“» Brandt habla al micrófono de la mesa de mando
shot(127.48, 'C', null, L => { ctrl({ T: L.T, alarm: 1, mood: 'worried' }); put(brandt, CRX, 0, 16, PI); actuar(brandt, 0, [[0, { lean: .2, aLx: .9, aRx: .9, aLe: .6, aRe: .6, headX: .15 }]], { T: L.T }); say(brandt, L, 127.48, 129.0, 'determined');
  cm([CRX + 1.2, 6.6, 6, CRX, 5.4, 16, 40], [CRX + 1, 6.4, 7.4, CRX, 5.4, 16, 38], L.k); }, [[.05, 'radio_click', .7]]);
// 105 «Neunzig Minuten.» la pantalla del túnel: 90; gente asustada delante
shot(129.06, 'Z', null, L => { tun({ c: V(-40, 0, 70) }); tScreen('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); for (let i = 0; i < 4; i++) { const c = BG[i + 8]; put(c, -44 + i * 2.8, TY, 72 + (i % 2) * 1.6, PI); actuar(c, 0, [[0, GEST.hug_self]], { T: L.T }); cara(c, L.T + i, { expr: 'scared' }); }
  cm([-40, 8.4, 74, -40, 9, 65, 44], [-40, 8.8, 71, -40, 9, 65, 40], L.k); }, [[.05, 'heartbeat', .8]]);
// 106 «Mehr hatte meine Heimat nicht mehr.» la ciudad entera, más oscura; las luces de las cúpulas tiemblan
shot(130.31, 'B', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); renderer.toneMappingExposure = .8; fishBy(L, V(0, 50, 20), 60, { r: 30 }); cm([40, 60, 150, 0, 20, -50, 52], [36, 56, 140, 0, 20, -50, 50], L.k); }, [[.1, 'sad_pad', .8]]);
// ---- el archivo ----
// 107 «Doktor Brandt ließ Mira und mich ihrem Team helfen,» Brandt, en la sala de control, les hace un gesto para que la sigan
shot(131.63, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, 6, PI - .3); actuar(brandt, L.lt, [[0, { aRx: 1.4, aRz: .4, aRe: .8 + Math.sin(L.T * 8) * .4, headY: -.3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  put(mira, CRX - 1.6, 0, 13, PI - .2); actuar(mira, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(mira, L.T, { expr: 'determined' }); put(jonas, CRX + 1.8, 0, 14, PI + .2); actuar(jonas, 0, [[0, walkP(L.T, 2)]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' });
  cm([CRX - 1, 6, -2, CRX, 5, 10, 46], [CRX - 1, 6, -.6, CRX, 5, 10, 44], L.k); }, [[.1, 'footsteps', .7]]);
// 108 «das Stadtarchiv zu durchsuchen.» se abre el archivo: estanterías llenas de planos y polvo
shot(134.06, 'W', null, L => { arch(); put(jonas, ARX - 2, 0, 12 - L.lt * 3, PI); actuar(jonas, 0, [[0, walkP(L.T, 0)]], { T: L.T }); put(mira, ARX + 2, 0, 13 - L.lt * 3, PI); actuar(mira, 0, [[0, walkP(L.T, 1)]], { T: L.T });
  cm([ARX, 8, 22, ARX, 6, -10, 50], [ARX, 7.6, 18, ARX, 6, -10, 48], L.k); }, [[.05, 'door_creak', 1], [.4, 'dust', .6]]);
// 109 «Wir brauchten irgendeine andere Quelle für sauberes Wasser.» Jonas saca rollos de la estantería; cae polvo
shot(135.16, 'C', null, L => { arch(); put(jonas, ARX - 17, 0, -6, -PI / 2); const k = clamp(L.lt / .6); actuar(jonas, 0, [[0, { aRx: lerp(2.4, 1.2, k), aRe: .3, aLx: 1.0, aLe: .8, headX: -.2 }]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' }); attach(ROLLE, jonas.aR.hand, [0, -.6, .3], [0, 0, PI / 2], 1);
  dust(V(ARX - 19, 8, -6), L.t0 + .3, L.T, 8, .5); cm([ARX - 8, 6, -5, ARX - 17, 5, -6, 44], [ARX - 9, 5.8, -5.4, ARX - 17, 5, -6, 42], L.k); }, [[.2, 'paper_roll', .9], [.5, 'cough', .4]]);
// 110 «Mira blätterte durch Baupläne,» Mira hojea planos viejos sobre la mesa
shot(137.58, 'S', null, L => { arch(); AR.MAP.draw('plan0', (c, w, h) => karte(c, w, h, {})); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .25, aRx: 1.2 + Math.sin(L.T * 5) * .3, aRe: .5, aLx: .9, aLe: .6, headX: .45 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  cm([ARX + 1, 9, 10, ARX, 5, -2, 44], [ARX + .8, 8.6, 8, ARX, 5, -2, 42], L.k); }, [[.05, 'pages', .9]]);
// 111 «die älter waren als unsere Großeltern.» primer plano del plano amarillento: VERMESSUNG 1986, telarañas
shot(139.04, 'F', null, L => { arch(); AR.MAP.draw('plan0', (c, w, h) => karte(c, w, h, {})); cm([ARX + 4, 16, 10, ARX + 4, 3.1, 3, 40], [ARX + 4.2, 15, 9.4, ARX + 4.2, 3.1, 3, 38], L.k); badge('tag', 'ÄLTER ALS OMA', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'paper', .7]]);
// 112 «Dann erstarrte sie.» Mira se queda congelada, con los ojos muy abiertos (zoom lento)
shot(140.63, 'B', 'slow', L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .2, aRx: .9, aLx: .9, aRe: .5, aLe: .5, headX: .2 }]], { T: L.T, breathe: false, weight: false }); cara(mira, L.T, { expr: 'gasp', noBlink: true }); arFace(mira, L, 0, 9); }, [[.1, 'tension_riser', .6]]);
// 113 «„Jonas…» Mira, sin apartar la vista, llama a Jonas
shot(141.59, 'C', null, L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .2, aRx: 1.5, aRe: .2, aLx: .9, headX: .3 }]], { T: L.T }); say(mira, L, 141.59, 142.3, 'gasp'); put(jonas, ARX + 4.4, 0, -4, -.9); actuar(jonas, 0, [[0, { headY: -.6, lean: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  cm([ARX + 1.6, 10, 7, ARX + 1.6, 4.6, -5, 44], [ARX + 1.4, 9.6, 6, ARX + 1.6, 4.6, -5, 42], L.k); }, [[.1, 'whisper', .6]]);
// 114 «was ist die Station Kaltstrom?“» el dedo de Mira sobre STATION KALTSTROM en el mapa
shot(142.31, 'Z', null, L => { arch(); AR.MAP.draw('plan1', (c, w, h) => { karte(c, w, h, {}); c.strokeStyle = '#c8202a'; c.lineWidth = 8; c.beginPath(); c.arc(w * .56, h * .54, 70, 0, 7); c.stroke(); }); put(mira, ARX + 1, 0, -2.2, 0); actuar(mira, 0, [[0, { lean: .35, aRx: 1.3, aRe: .1, headX: .5 }]], { T: L.T }); cara(mira, L.T, { expr: 'gasp' });
  cm([ARX + 1, 9.6, 4.8, ARX + 1, 3.1, 2.6, 34], [ARX + 1, 9, 4.2, ARX + 1, 3.1, 2.6, 30], L.k); }, [[.1, 'paper_tap', .7]]);
// 115 «Doktor Brandt beugte sich über ihre Schulter.» Brandt se inclina sobre el hombro de Mira
shot(143.61, 'S', null, L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .25, aRx: 1.2, aLx: .9, headX: .4 }]], { T: L.T }); cara(mira, L.T, { expr: 'worried' }); put(brandt, ARX - 2.4, 0, -8.6, .35); actuar(brandt, 0, [[0, { lean: lerp(0, .4, clamp(L.lt / .6)), headX: .3, aLx: .9, aLz: -.4, aLe: .7 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  cm([ARX - .6, 11, 7, ARX - 1, 5, -6.5, 44], [ARX - .6, 10.6, 6, ARX - 1, 5, -6.5, 42], L.k); }, [[.1, 'cloth', .5]]);
// 116 «„Ein alter Ansaugschacht hinter dem Felsenkamm.» la Station Kaltstrom en la oscuridad, detrás del Felsenkamm
shot(145.71, 'W', null, L => { cyn({ c: cyp(95, 0, -290) }); cm([CYX + 60, 50, -160, CYX + 110, 16, -290, 50], [CYX + 70, 48, -170, CYX + 110, 16, -290, 48], L.k); badge('tag', 'STATION KALTSTROM', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'deep_rumble', .7]]);
// 117 «Er holte Wasser aus einer tiefen, kalten Strömung.» corriente azul y fría (burbujas y peces) pasando junto a la estación
shot(147.68, 'S', null, L => { cyn({ clear: 1, c: cyp(130, 0, -290) }); fishBy(L, cyp(135, 14, -290), 120, { r: 12, speed: 1.2 }); bubbles(cyp(135, 2, -290), L.T, 60, { r: 14, h: 26, v: .4 });
  cm([CYX + 140, 16, -250, CYX + 125, 14, -300, 48], [CYX + 142, 16, -256, CYX + 125, 14, -300, 46], L.k); badge('cyan', 'KALT ❄', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'current_flow', .9]]);
// 118 «Vor vierzig Jahren» recuerdo en sepia: la estación nueva y limpia; 40 JAHRE
shot(149.91, 'R', null, L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.PILE.visible = false; grade.uniforms.sepia.value = .85; cm([CYX + 30, 20, -250, CYX + 80, 12, -290, 48], [CYX + 34, 20, -256, CYX + 80, 12, -290, 46], L.k); badge('gold', 'VOR 40 JAHREN', W / 2, H * .14, clamp((L.lt - .05) / .25)); }, [[.05, 'flashback', .9]]);
// 119 «hat ein Felssturz das Haupttor blockiert.» recuerdo: rocas caen de la pared y tapan la compuerta
shot(150.77, 'C', 'punch', L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.PILE.visible = false; grade.uniforms.sepia.value = .85; FROCKS.forEach((r, i) => { const t0 = i * .08, k = clamp((L.lt - t0) / .6); show(r, CYX + 55 + (i % 4) * 3, lerp(50, 3 + (i % 3) * 3, easeIn(k)), -296 + (i % 3) * 5, 0, 3 + (i % 3)); r.rotation.set(L.T * 2 + i, i, 0); });
  dust(cyp(60, 2, -290), L.t0 + .5, L.T, 14, 2); SHAKE = clamp((L.lt - .5) * 2) * clamp(1 - (L.lt - .6)); cm([CYX + 20, 18, -255, CYX + 66, 14, -290, 50], [CYX + 22, 18, -258, CYX + 66, 12, -290, 48], L.k); }, [[.5, 'rockslide', 1]]);
// 120 «Wir haben die Leitung versiegelt,» recuerdo: un buzo suelda la tapa de la tubería, chispas
shot(152.46, 'S', null, L => { cyn({ clear: 1, c: cyp(95, 9, 40) }); grade.uniforms.sepia.value = .85; const c = put(CREW[0], CYX + 86, 2, 46, PI / 2 + .3); actuar(c, 0, [[0, { aRx: 1.5 + Math.sin(L.T * 20) * .05, aRe: .4, aLx: 1.3, aLe: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' });
  const on = Math.sin(L.T * 30) > 0; show(SPARK, CYX + 88.5, 6.6, 46.4, 0, on ? 1 : .5); SPL.intensity = on ? 300 : 120; SPL.position.set(CYX + 88.4, 6.8, 47); cm([CYX + 80, 8, 60, CYX + 88, 6, 45, 42], [CYX + 81, 8, 58, CYX + 88, 6, 45, 40], L.k); }, [[.05, 'welding', 1]]);
// 121 «und seitdem steht sie voll mit altem Wasser.“» dentro de la tubería: agua quieta, turbia, verdosa
shot(153.69, 'B', null, L => { cyn({ c: cyp(95, 9, -100) }); grade.uniforms.sepia.value = 0; TINT = 'rgba(60,80,30,.35)'; MUD2.set(cyp(95, 9, -90), 10, .6, L.T * .3, { sy: 1, roll: .1 }); cm([CYX + 95, 10, -60, CYX + 95, 9, -140, 60], [CYX + 95, 10, -70, CYX + 95, 9, -140, 58], L.k); }, [[.1, 'drip_echo', .8]]);
// 122 «Ich fuhr die alte Leitung mit dem Finger nach.» el dedo de Jonas sigue la línea discontinua del mapa
shot(155.25, 'F', null, L => { arch(); AR.MAP.draw('pipe' + Math.round(L.k * 10), (c, w, h) => { karte(c, w, h, {}); c.strokeStyle = '#c8202a'; c.lineWidth = 9; c.beginPath(); const P = [[560, 360], [540, 520], [420, 690], [240, 780]]; const s = w / 1000; c.moveTo(P[0][0] * s, P[0][1] * s); const n = L.k * 3; for (let i = 1; i <= 3; i++) { const t = clamp(n - (i - 1)); if (t <= 0) break; c.lineTo(lerp(P[i - 1][0], P[i][0], t) * s, lerp(P[i - 1][1], P[i][1], t) * s); } c.stroke(); });
  put(jonas, ARX - 1, 0, -2.4, 0); const s = AR.MAP; actuar(jonas, 0, [[0, { lean: .35, aRx: 1.25, aRe: .1, aRz: lerp(-.2, .3, L.k), headX: .5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' });
  cm([ARX - 1.2, 16, 9, ARX - 1.2, 3.1, 3, 44], [ARX - 1.2, 15, 8.4, ARX - 1.2, 3.1, 3, 42], L.k); }, [[.05, 'paper_slide', .8]]);
// 123 «Sie lief unter dem Riff hindurch, bis zu unserer Kläranlage.» travelling a lo largo de la tubería oxidada bajo el arrecife, hacia las luces de la ciudad
shot(157.06, 'W', null, L => { cyn({ clear: 1, c: cyp(95, 0, 0) }); cm([CYX + 112, 20, lerp(-80, 10, L.k), CYX + 95, 9, lerp(-20, 80, L.k), 50], [CYX + 112, 20, lerp(-60, 30, L.k), CYX + 95, 9, lerp(0, 100, L.k), 50], L.k); fishBy(L, cyp(100, 18, lerp(-40, 40, L.k)), 60, { r: 10 }); }, [[.1, 'current_flow', .7]]);
// 124 «„Sie ist noch verbunden“, sagte ich.» Jonas levanta la vista del mapa, emocionado
shot(159.54, 'C', null, L => { arch(); put(jonas, ARX - 1, 0, -5.4, 0); actuar(jonas, L.lt, [[0, { lean: .3, aRx: 1.2, headX: .4 }], [.35, { lean: -.05, aRx: 1.6, aRz: -.2, aRe: .8, headX: -.1 }]], { T: L.T }); say(jonas, L, 159.54, 161.1, 'happy'); arFace(jonas, L, -.8, 9); }, [[.2, 'gasp', .6]]);
// 125 «„Wenn das Tor aufgeht, kommt das Wasser direkt zu uns.“» el mapa: la tubería se ilumina de la estación a la ciudad, flechas
shot(161.25, 'Z', null, L => { arch(); AR.MAP.draw('pipeOn', (c, w, h) => karte(c, w, h, { pipe: 1 })); cm([ARX, 13.4, 7, ARX, 3.1, 2.6, 46], [ARX, 12.4, 6.2, ARX, 3.1, 2.6, 42], L.k); badge('green', 'TOR AUF → WASSER', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'magic_hit', .7]]);
// 126 «Doktor Brandt lächelte nicht.» Brandt, seria, con los brazos cruzados
shot(163.50, 'S', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, GEST.cross]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); arFace(brandt, L, .6, 9); }, [[.1, 'hmm', .5]]);
// 127 «Aber sie nickte.» asiente una vez
shot(165.13, 'C', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, { ...GEST.cross, headX: Math.max(0, Math.sin(L.lt * 8)) * .35 }]], { T: L.T }); cara(brandt, L.T, { expr: 'smile' }); arFace(brandt, L, -.6, 8.6); }, [[.1, 'nod', .5]]);
// 128 «„Schickt den Tauchroboter.“» Brandt habla por la radio
shot(165.73, 'F', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, headY: .2 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 165.73, 166.9, 'determined'); onBody(brandt, 11, -.2, .1, 42, L.k, 9.6, null, 3.8); }, [[.05, 'radio_click', .9]]);
// 129 «Zum ersten Mal hatte ich Hoffnung.» Jonas sonríe; Mira le da un golpe de puño
shot(167.03, 'S', null, L => { arch(); put(jonas, ARX - 1.6, 0, -6, .3); actuar(jonas, L.lt, [[0, { aRx: .4 }], [.3, { aRx: 1.5, aRe: 1.6, aRz: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'smile' }); put(mira, ARX + 1.8, 0, -6.4, -.5); actuar(mira, L.lt, [[.3, { aLx: 1.5, aLe: 1.6, aLz: -.3 }]], { T: L.T }); cara(mira, L.T, { expr: 'happy' });
  cm([ARX, 10, 9, ARX, 4.6, -2.4, 44], [ARX, 9.6, 8, ARX, 4.6, -2.4, 42], L.k); }, [[.4, 'fist_bump', .8], [.5, 'hope_chime', .7]]);
// ===== D: el robot, la estación y la pista de Lotte (168.2 – 236.3 s) =====
// robot con su foco: lo coloca y enciende el SPOT delante
function robo(L, x, y, z, ry, o = {}) { show(ROBO, x, y, z, ry, o.s ?? 1); ROBO.swim(L.T); const fx = Math.sin(ry), fz = Math.cos(ry); SPOT.intensity = (o.light ?? 2500) * .12; SPOT.angle = .38; SPOT.penumbra = .6; SPOT.position.set(x + fx * 3, y, z + fz * 3); SPOT.target.position.set(x + fx * 40, y - 6, z + fz * 40); }
// pizarra esquemática en la pantalla grande: la compuerta tapada por rocas, el motor con una X
const gateDraw = (c, w, h, o = {}) => { ui(c, w, h, o.title ?? 'ROBOTER · STATION KALTSTROM', '#ffd23f'); c.strokeStyle = '#9ae8ff'; c.lineWidth = 8; c.beginPath(); c.arc(w * .42, h * .58, h * .26, 0, 7); c.stroke(); c.fillStyle = '#5a5650';
  for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w * (.3 + (i % 4) * .06), h * (.7 + Math.floor(i / 4) * .08), h * .07, 0, 7); c.fill(); } c.fillStyle = '#8a6a3a'; c.fillRect(w * .62, h * .2, w * .14, h * .16); c.font = `700 ${h * .06}px ${FONT}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.fillText('TORMOTOR', w * .69, h * .17);
  if (o.x) { c.strokeStyle = '#ff2a1a'; c.lineWidth = 12; c.beginPath(); c.moveTo(w * .6, h * .16); c.lineTo(w * .78, h * .4); c.moveTo(w * .78, h * .16); c.lineTo(w * .6, h * .4); c.stroke(); c.fillStyle = '#ff2a1a'; c.font = `700 ${h * .1}px ${FONT}`; c.fillText('FEST', w * .69, h * .5); } };
// página del cuaderno de Lotte (inserto 2D): medusas sobre una grieta de la que sale agua azul
function bookUI(L) { const k = spring(clamp(L.lt / .25)); FX2D.push(c => { c.save(); c.fillStyle = 'rgba(0,10,20,.4)'; c.fillRect(0, 0, W, H); c.translate(W / 2, H * .4); c.scale(k, k); c.rotate(.04); const w = W * .8, h = w * .75;
  c.fillStyle = '#2ad8c8'; c.beginPath(); c.roundRect(-w / 2 - 24, -h / 2 - 24, w + 48, h + 48, 24); c.fill(); c.fillStyle = '#fffef6'; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = 'rgba(80,140,220,.25)'; c.lineWidth = 2; for (let y = -h / 2 + 40; y < h / 2; y += 40) { c.beginPath(); c.moveTo(-w / 2, y); c.lineTo(w / 2, y); c.stroke(); }
  c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(-w / 2, h * .45); c.lineTo(-w * .1, h * .05); c.lineTo(-w * .02, h * .45); c.closePath(); c.fill(); c.beginPath(); c.moveTo(w * .02, h * .45); c.lineTo(w * .1, h * .05); c.lineTo(w / 2, h * .45); c.closePath(); c.fill();
  c.strokeStyle = '#2a9aff'; c.lineWidth = 10; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo((i - 1) * 30, h * .4); c.quadraticCurveTo((i - 1) * 50, h * .1, (i - 1) * 70, -h * .05); c.stroke(); }
  for (let i = 0; i < 3; i++) { const x = (i - 1) * w * .25, y = -h * .22 + (i % 2) * 30, col = ['#ff4ab0', '#2ad8c8', '#8a5aff'][i]; c.fillStyle = col; c.beginPath(); c.arc(x, y, 50, PI, 0); c.fill(); c.strokeStyle = col; c.lineWidth = 6; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(x - 30 + j * 20, y); for (let t = 0; t < 70; t += 10) c.lineTo(x - 30 + j * 20 + Math.sin(t * .15 + j) * 6, y + t); c.stroke(); } }
  c.font = `700 52px ${FONT}`; c.fillStyle = '#2a6ad8'; c.textAlign = 'center'; c.fillText('KALT + KLAR!', 0, -h * .4); c.restore(); }); }
// 130 «Der kleine Roboter sah aus wie ein Thunfisch» en el hangar: la grúa baja el robot-atún al agua de la piscina
shot(168.22, 'F', null, L => { hang(); const y = lerp(9, 1.5, easeInOut(clamp(L.k * 1.2))); show(ROBO, HGX, y, -4, PI / 2); ROBO.swim(L.T); const c = put(CREW[2], HGX - 8, 0, 8, .8); actuar(c, 0, [[0, { aRx: 2.2, aRz: .3, aRe: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' });
  if (y < 2) bubbles(hgp(0, 0, -4), L.T, 30, { r: 3, h: 3 }); badge('tag', 'THUNFISCH-ROBOTER', W / 2, H * .14, clamp((L.lt - .4) / .3)); cm([HGX + 6, 9, 14, HGX, 4, -4, 42], [HGX + 5, 8, 12, HGX, 3.4, -4, 40], L.k); }, [[.1, 'crane_motor', .8], [.8, 'splash', .9]]);
// 131 «und tauchte in den dunklen Canyon.» el robot baja por el cañón oscuro con los focos encendidos
shot(169.98, 'W', null, L => { cyn({ c: cyp(0, 0, -60) }); const y = lerp(40, 20, L.k); robo(L, CYX + 4, y, lerp(-20, -50, L.k), PI - .2); cm([CYX + 6, y + 10, lerp(0, -26, L.k), CYX + 4, y - 2, lerp(-30, -60, L.k), 50], [CYX + 6, y + 8, lerp(0, -26, L.k) - 2, CYX + 4, y - 2, lerp(-30, -60, L.k), 48], L.k); }, [[.05, 'dive_whoosh', .8], [.4, 'sonar_ping', .5]]);
// 132 «Seine Lampen fanden die Station ganz langsam.» zoom lento: la estación aparece en la oscuridad bajo los focos
shot(171.51, 'B', 'slow', L => { cyn({ c: cyp(80, 0, -290), fog: .006 }); hemi.intensity = .35; sun.intensity = .4; robo(L, CYX + 30, 16, -270, PI / 2 + .3, { light: 5000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 6, 26, -250, CYX + 80, 14, -292, 50], [CYX + 18, 24, -258, CYX + 80, 14, -292, 44], L.k, easeIn); }, [[.1, 'sonar_ping', .7], [.5, 'deep_hum', .7]]);
// 133 «Zuerst ein Rohr, so groß wie ein Haus,» el robot diminuto pasa junto a la tubería gigante
shot(173.43, 'S', null, L => { cyn({ c: cyp(95, 0, -160), fog: .005 }); robo(L, CYX + 110, 16, lerp(-140, -170, L.k), PI, { light: 4000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 130, 14, -120, CYX + 100, 10, -170, 52], [CYX + 128, 14, -126, CYX + 100, 10, -170, 50], L.k); badge('tag', '🏠 SO GROSS', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'metal_creak', .8]]);
// 134 «voller Muscheln und grüner Algen.» primer plano: mejillones y algas sobre el óxido
shot(175.47, 'F', null, L => { cyn({ clear: 1, c: cyp(95, 0, -120) }); SPOT.intensity = 3000; SPOT.position.set(CYX + 110, 22, -112); SPOT.target.position.set(CYX + 102, 16, -120); feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 128, 28, -96, CYX + 103, 14, -122, 40], [CYX + 126, 27, -98, CYX + 103, 14, -122, 38], L.k); }, [[.1, 'squelch', .6]]);
// 135 «Dann umgekippte Stützpfeiler, schief wie alte Strommasten.» los pilares caídos bajo el foco
shot(176.90, 'W', null, L => { cyn({ c: cyp(60, 0, -250), fog: .005 }); robo(L, CYX + 30, 14, lerp(-215, -225, L.k), PI / 2 + .6, { light: 4500 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 24, 16, -200, CYX + 60, 8, -250, 50], [CYX + 26, 16, -204, CYX + 62, 8, -250, 48], L.k); }, [[.1, 'metal_creak', .7]]);
// 136 «Dann riesige Felshaufen, wo die Klippe eingestürzt war.» el montón de rocas delante de la estación
shot(179.42, 'S', null, L => { cyn({ c: cyp(55, 0, -290), fog: .005 }); robo(L, CYX + 30, 16, -282, PI / 2, { light: 5000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 18, 24, -276, CYX + 56, 8, -290, 50], [CYX + 20, 23, -280, CYX + 56, 8, -290, 48], L.k); }, [[.1, 'rocks_settle', .7]]);
// 137 «Und unter den Felsen:» el foco baja entre las rocas…
shot(181.62, 'Z', null, L => { cyn({ c: cyp(60, 0, -290), fog: .005 }); robo(L, CYX + 36, lerp(18, 13, L.k), -290, PI / 2, { light: 3000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 14, 24, -282, CYX + 62, 12, -290, 44], [CYX + 18, 21, -286, CYX + 66, 12, -290, 40], L.k); }, [[.1, 'tension_riser', .6]]);
// 138 «das Tor.» la compuerta redonda y oxidada (TOR 1), medio enterrada (golpe de zoom)
shot(182.40, 'C', 'punch', L => { cyn({ c: cyp(65, 0, -290), fog: .004 }); robo(L, CYX + 40, 13, -290, PI / 2, { light: 7000 }); feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 26, 18, -292, CYX + 70, 12, -290, 44], [CYX + 30, 17, -292, CYX + 70, 12, -290, 42], L.k); }, [[.05, 'impact_soft', .8]]);
// 139 «„Da“, sagte Doktor Brandt.» Brandt señala la pantalla gigante con el esquema de la compuerta
shot(183.22, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('g0', (c, w, h) => gateDraw(c, w, h)); airPanels(78); put(brandt, CRX - 4, 0, -16, PI - .5); actuar(brandt, 0, [[0, { ...GEST.point, aRx: 2.1 }]], { T: L.T }); say(brandt, L, 183.22, 183.9, 'determined');
  cm([CRX + 4, 8, 4, CRX - 2, 10, -22, 50], [CRX + 3.6, 8, 2, CRX - 2, 10, -22, 48], L.k); }, [[.05, 'click_set', .6]]);
// 140 «„Der Tormotor sitzt komplett fest.“» el motor del tejado: el engranaje oxidado no se mueve aunque el robot empuja
shot(184.73, 'S', null, L => { cyn({ c: cyp(109, 30, -290), fog: .004 }); robo(L, CYX + 109 + Math.sin(L.T * 10) * .2, 36, -276, PI, { light: 5000 }); CY.gear.rotation.z = Math.sin(L.T * 20) * .01; feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 122, 46, -256, CYX + 109, 37, -285, 44], [CYX + 120, 45, -258, CYX + 109, 37, -285, 42], L.k); badge('red', 'FEST', W / 2, H * .14, clamp((L.lt - .6) / .3)); }, [[.1, 'metal_strain', .9], [.6, 'error_beep', .7]]);
// 141 «Der Roboter testete das Wasser, das vorbeiströmte.» el robot saca la sonda y mide; burbujitas
shot(186.33, 'W', null, L => { cyn({ clear: 1, c: cyp(130, 0, -290) }); robo(L, CYX + 128, 14, -276, PI, { light: 3000 }); bubbles(cyp(128, 12, -280), L.T, 20, { r: 2, h: 6 }); fishBy(L, cyp(132, 16, -290), 60, { r: 8, speed: 1 }); cm([CYX + 136, 16, -268, CYX + 128, 14, -278, 40], [CYX + 135, 16, -270, CYX + 128, 14, -278, 38], L.k); }, [[.1, 'probe_beep', .8]]);
// 142 «Es war eiskalt und viel sauberer als unseres.» pantalla: valores del agua; Jonas y Mira lo leen
shot(188.43, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('v1', (c, w, h) => valDraw(c, w, h, [['TEMPERATUR', '2,1 °C', '#9ae8ff'], ['SAUBER', '98 %', '#3aff8a'], ['UNSERES', '31 %', '#ff3a2a']], 'WASSER · STATION KALTSTROM'));
  put(jonas, CRX - 1.6, 0, -15, PI - .1); actuar(jonas, 0, [[0, { headX: -.2 }]], { T: L.T }); cara(jonas, L.T, { expr: 'gasp' }); put(mira, CRX + 1.6, 0, -15.4, PI + .1); actuar(mira, 0, [[0, GEST.point_l]], { T: L.T }); cara(mira, L.T, { expr: 'happy' });
  cm([CRX, 9, 2, CRX, 11, -24, 50], [CRX, 9.4, -2, CRX, 11.4, -24, 48], L.k); }, [[.1, 'confirm_beep', .8]]);
// 143 «„Dann machen wir es einfach auf“, sagte ich.» Jonas, entusiasmado, se gira hacia Brandt
shot(190.66, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX, 0, -12, 0); actuar(jonas, L.lt, [[0, { aLx: .8, aRx: .8, aLe: 1.2, aRe: 1.2, aLz: .3, aRz: .3 }], [.4, { aRx: 2.0, aRz: .2, aRe: .3 }]], { T: L.T }); say(jonas, L, 190.66, 192.0, 'happy'); onFace(jonas, 5.6, 0, .6, 40, L.k, 5); }, [[.1, 'whoosh_soft', .3]]);
// 144 «„Der Roboter soll es aufdrücken.“» el robot diminuto empuja con el morro la compuerta gigante; no se mueve
shot(192.35, 'S', null, L => { cyn({ c: cyp(65, 0, -290), fog: .004 }); const p = Math.max(0, Math.sin(L.T * 6)) * .6; robo(L, CYX + 67 + p, 12, -290, PI / 2, { light: 3000 }); feed('ROBOTER · KAMERA 2', { noise: .02 }); cm([CYX + 40, 20, -270, CYX + 68, 12, -290, 44], [CYX + 42, 19, -272, CYX + 68, 12, -290, 42], L.k); }, [[.1, 'bonk', .8], [.5, 'bonk', .7]]);
// 145 «„Jonas, der Roboter ist so stark wie ein Staubsauger.» Brandt, seca, con una ceja levantada
shot(193.55, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX + 2, 0, -14, -.3); actuar(brandt, 0, [[0, GEST.cross]], { T: L.T }); say(brandt, L, 193.55, 195.4, 'smug'); onFace(brandt, 5.4, 0, -.5, 40, L.k, 4.8); badge('tag', 'STAUBSAUGER 🤏', W / 2, H * .14, clamp((L.lt - .8) / .3)); }, [[.1, 'vacuum', .6]]);
// 146 «Dafür brauchen wir ein Reparatur-U-Boot,» el Reparatur-U-Boot naranja en el hangar
shot(195.63, 'F', null, L => { hang(); show(REP, HGX, 2, -4, -.4 + L.lt * .1); REP.arm(.2, 0, 0); cm([HGX + 16, 10, 22, HGX, 3, -4, 46], [HGX + 14, 9, 20, HGX, 3, -4, 44], L.k); }, [[.1, 'sub_hum', .8]]);
// 147 «eine Crew» la tripulación de Hollmann se pone los cascos
shot(197.35, 'S', null, L => { hang(); for (let i = 0; i < 3; i++) { const c = put(CREW[i], HGX + 18 + i * 3, 0, 10, -.4 + i * .1); actuar(c, 0, [[0, i === 1 ? { aRx: 2.8, aRz: .3, aLx: 2.8, aLz: .3, aLe: .6, aRe: .6 } : { aRx: .5, headY: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  put(hollmann, HGX + 15, 0, 12, .3); actuar(hollmann, 0, [[0, { aRx: 2.6, aRz: .5, aRe: .4 }]], { T: L.T }); cara(hollmann, L.T, { expr: 'smile' }); cm([HGX + 18, 6.6, 26, HGX + 19, 5, 10, 46], [HGX + 18, 6.4, 24, HGX + 19, 5, 10, 44], L.k); }, [[.1, 'helmet_click', .8]]);
// 148 «und den schweren Greifarm.“» el brazo de acero se despliega y abre los dedos
shot(197.81, 'C', null, L => { hang(); show(REP, HGX, 2, -4, -.4); REP.arm(clamp(L.k * 1.4), .2, Math.sin(L.T * 4) * .5 + .5); cm([HGX + 14, 2, 20, HGX + 2, -1, 3, 42], [HGX + 13, 2, 18, HGX + 2, -1, 3, 40], L.k); }, [[.1, 'hydraulic', .9]]);
// 149 «Die Lösung war direkt da, und wir konnten sie nicht anfassen.» Jonas apoya la mano en la pantalla gigante, sobre la compuerta
shot(199.03, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('g0', (c, w, h) => gateDraw(c, w, h)); put(jonas, CRX - 1, 0, -23, PI + .3); actuar(jonas, 0, [[0, { aRx: 1.9, aRz: -.3, aRe: .2, headX: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' });
  cm([CRX + 6, 6, -16, CRX - 2, 7, -24, 44], [CRX + 5.4, 6, -17, CRX - 2, 7, -24, 42], L.k); }, [[.1, 'glass_tap', .6], [.4, 'sad_pad', .6]]);
// 150 «Der Luftzähler fiel auf zweiundsiebzig Minuten.» el contador baja: 73… 72
shot(201.57, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const n = L.lt < .7 ? 73 : 72; airPanels(n); CR.BIG.draw('n' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', '#ff3a2a')); cm([CRX, 12, 4, CRX, 13, -25, 46], [CRX, 12.6, -2, CRX, 13, -25, 44], L.k); }, [[.65, 'counter_tick', 1], [.7, 'impact_soft', .6]]);
// ---- la pista de Lotte ----
// 151 «Im Hangar belud die Crew schon das Reparatur-U-Boot.» la grúa sube una caja; la tripulación carga
shot(203.63, 'W', null, L => { hang(); show(REP, HGX, 2, -4, -.4); const k = L.k; const cr = show(RUCK[0], HGX - 6, lerp(3, 9, k), 6); cr.scale.setScalar(2); for (let i = 0; i < 3; i++) { const c = put(CREW[i], HGX - 12 + i * 4 + L.lt * 2, 0, 10 - i, PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, i), aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([HGX - 20, 12, 30, HGX - 4, 4, 2, 50], [HGX - 18, 12, 28, HGX - 4, 4, 2, 48], L.k); }, [[.1, 'forklift', .7], [.5, 'crate_drop', .7]]);
// 152 «Lotte schaute mir über die Schulter auf die Roboterbilder.» Jonas en una consola; Lotte se asoma por encima de su hombro
shot(205.97, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'determined' }); put(lotte, CRX + 10.6, 0, 15.6, PI - .3); actuar(lotte, 0, [[0, { lean: .2, headX: .1, aLx: .6, aLe: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' });
  cm([CRX + 16, 6.6, 8.6, CRX + 9.8, 4.4, 14.6, 42], [CRX + 15.4, 6.4, 9, CRX + 9.8, 4.4, 14.6, 40], L.k); }, [[.1, 'keyboard', .7]]);
// 153 «„Jonas!» Lotte da un salto y señala el monitor
shot(208.15, 'C', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'bored' }); const j = Math.sin(clamp(L.lt / .3) * PI) * .5; put(lotte, CRX + 10.6, j, 15.6, PI - .3); actuar(lotte, 0, [[0, { ...GEST.point, aRx: 1.8 }]], { T: L.T }); say(lotte, L, 208.15, 208.7, 'joy');
  onFace(lotte, 4.4, 0, -1.2, 40, L.k, 4); }, [[.05, 'gasp_kid', .8]]);
// 154 «Leuchtquallen, da beim Walfelsen!“» imagen del robot: a lo lejos, medusas brillan junto al Walfelsen
shot(208.72, 'Z', null, L => { cyn({ clear: 1, c: cyp(210, 0, -290) }); CY.WL.visible = true; feed('ROBOTER · KAMERA 2', { noise: .03 }); for (let i = 0; i < 8; i++) { const q = show(QUAL[i], CYX + 196 + (i % 3) * 4, 12 + (i * 5) % 12, -290 + Math.floor(i / 3) * 4 - 4); q.pulse(L.T, i); }
  cm([CYX + 178, 22, -262, CYX + 200, 15, -290, 44], [CYX + 182, 21, -266, CYX + 200, 15, -290, 40], L.k); }, [[.1, 'magic_chime', .7]]);
// 155 «„Lotte, nicht jetzt.» Jonas la aparta con la mano sin mirarla
shot(211.05, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI - .4, L, { aRx: 1.1, aRe: 1.2, aLx: 1.4, aLz: .9, aLe: .4 + Math.sin(L.T * 8) * .3 }); say(jonas, L, 211.05, 212.0, 'bored'); put(lotte, CRX + 10.6, 0, 15.6, PI - .3); actuar(lotte, 0, [[0, { headX: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'sad' });
  cm([CRX + 14, 6, 8, CRX + 9.6, 4.2, 14.4, 42], [CRX + 13.4, 5.8, 8.6, CRX + 9.6, 4.2, 14.4, 40], L.k); }, [[.1, 'sigh', .7]]);
// 156 «Wir retten gerade die Stadt.“» Jonas vuelve a teclear, con prisa
shot(212.09, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); say(jonas, L, 212.09, 213.2, 'determined'); cm([CRX + 14.6, 6.4, 8.2, CRX + 9.4, 4.2, 13.8, 40], [CRX + 14.2, 6.2, 8.6, CRX + 9.4, 4.2, 13.8, 38], L.k); }, [[.1, 'keyboard', .9]]);
// 157 «„Nein, hör doch zu!» Lotte da un pisotón, enfadada
shot(213.35, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const st = Math.max(0, Math.sin(L.lt * 10)) * .3; put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, { ...GEST.fists, lLx: -st, lLk: st * 2 }]], { T: L.T }); say(lotte, L, 213.35, 214.1, 'angry'); faceCam(lotte, L, 9, 0, 1.4); }, [[.1, 'stomp', 1]]);
// 158 «Die Quallen sind nur da, wo kaltes, klares Wasser aus Spalten kommt.» inserto: el cuaderno de Lotte con las medusas sobre la grieta
shot(214.28, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .6, aRe: .6 }]], { T: L.T }); say(lotte, L, 214.28, 216.6, 'determined'); faceCam(lotte, L, 9, 0, 1.4); bookUI(L); }, [[.1, 'paper', .8]]);
// 159 «Immer!“» Lotte, puños apretados, muy seria
shot(216.94, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, GEST.fists]], { T: L.T }); say(lotte, L, 216.94, 217.3, 'shout'); faceCam(lotte, L, 5, 0, .3); }, [[.05, 'impact_soft', .6]]);
// 160 «Mira lachte nicht.» Mira, seria, mira a Lotte y asiente
shot(217.28, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(mira, CRX + 6, 0, 10.4, -.5); actuar(mira, 0, [[0, { headY: .4, headX: Math.max(0, Math.sin(L.lt * 6)) * .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' }); onFace(mira, 5, 0, .5, 40, L.k, 4.4); }, [[.1, 'hmm', .5]]);
// 161 «Sie zoomte heran und öffnete eine alte Karte von vor dem Felssturz.» la pantalla grande: zoom y el mapa viejo de 1986
shot(218.20, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k0', (c, w, h) => karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' })); put(mira, CRX + 1, 0, -12, PI); actuar(mira, 0, [[0, { aRx: 2.0, aRe: .2, aRz: Math.sin(L.T * 3) * .2 }]], { T: L.T }); bigCam(L); }, [[.1, 'zoom_in', .8], [.5, 'paper', .5]]);
// 162 «„Der Walfelsen ist auf dieser Karte.» el Walfelsen dibujado se ilumina en la pantalla
shot(220.87, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k1', (c, w, h) => { karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' }); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.beginPath(); c.ellipse(w * .83, h * .33 * w / h * .62, w * .12, w * .06, 0, 0, 7); c.stroke(); });
  bigCam(L, 5); }, [[.1, 'highlight', .8]]);
// 163 «Da läuft eine Spalte quer durch den Felsenkamm.“» la grieta se dibuja en rojo, del Walfelsen a la estación
shot(222.35, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp(L.k * 1.3); CR.BIG.draw('c' + Math.round(k * 10), (c, w, h) => karte(c, w, h, { screen: 1, crack: k, title: 'ARCHIV · VERMESSUNG 1986' })); bigCam(L, 3); }, [[.05, 'draw_line', .9]]);
// 164 «Doktor Brandt glaubte Lotte nicht einfach so.» Brandt, brazos cruzados, mira a Lotte desde arriba; Lotte le sostiene la mirada
shot(224.44, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX - 2, 0, 6, .9); actuar(brandt, 0, [[0, { ...GEST.cross, headX: .3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'sus' }); put(lotte, CRX + 2, 0, 7, -1.3); actuar(lotte, 0, [[0, { headX: -.4, aLx: .3, aRx: .3 }]], { T: L.T }); cara(lotte, L.T, { expr: 'determined' });
  cm([CRX, 6, 16, CRX, 4.4, 6.4, 46], [CRX, 5.8, 14.6, CRX, 4.4, 6.4, 44], L.k); }, [[.1, 'hmm', .6]]);
// 165 «Sie schickte eine Wassersonde zum Walfelsen.» la sonda amarilla sale disparada hacia el Walfelsen
shot(226.38, 'W', null, L => { cyn({ clear: 1, c: cyp(200, 0, -280) }); show(SONDE, CYX + lerp(240, 205, L.k), 14, lerp(-240, -282, L.k), PI + .7); bubbles(cyp(lerp(244, 209, L.k), 13, lerp(-236, -278, L.k)), L.T, 30, { r: 1.5, h: 4, v: 1.4 });
  cm([CYX + 252, 18, -226, CYX + 215, 13, -285, 44], [CYX + 248, 17, -234, CYX + 210, 13, -287, 42], L.k); }, [[.05, 'torpedo', .9]]);
// 166 «Die Werte kamen zurück:» la sonda brilla junto a la grieta; las medusas alrededor
shot(228.12, 'S', null, L => { cyn({ clear: 1, c: cyp(196, 0, -290) }); show(SONDE, CYX + 202, 13, -288, -PI / 2); for (let i = 0; i < 6; i++) { const q = show(QUAL[i], CYX + 198 + (i % 3) * 4, 16 + (i * 5) % 9, -292 + Math.floor(i / 3) * 6); q.pulse(L.T, i); }
  cm([CYX + 214, 18, -270, CYX + 202, 14, -289, 42], [CYX + 213, 17.6, -272, CYX + 202, 14, -289, 40], L.k); }, [[.1, 'probe_beep', .9]]);
// 167 «kälter, sauberer, und es strömte von hinter dem Kamm.» pantalla: tres valores en verde
shot(229.31, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); const n = Math.min(3, 1 + Math.floor(L.k * 3)); CR.BIG.draw('vv' + n, (c, w, h) => valDraw(c, w, h, [['KÄLTER', '1,8 °C', '#9ae8ff'], ['SAUBERER', '99 %', '#3aff8a'], ['STRÖMUNG', 'HINTER DEM KAMM'.slice(0, 99), '#ffd23f']].slice(0, n), 'WASSERSONDE · WALFELSEN'));
  cm([CRX, 11, -6, CRX, 12.6, -25, 46], [CRX, 11.6, -10, CRX, 12.8, -25, 44], L.k); }, [[.1, 'confirm_beep', .8], [.45, 'confirm_beep', .8], [.8, 'confirm_beep', .8]]);
// 168 «Lotte hatte recht.» Lotte sonríe orgullosa, manos en la cintura
shot(231.63, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX, 0, 8, 0); actuar(lotte, 0, [[0, { aLx: .3, aRx: .3, aLz: .9, aRz: .9, aLe: 1.6, aRe: 1.6, headX: -.15 }]], { T: L.T }); cara(lotte, L.T, { expr: 'grin' }); faceCam(lotte, L, 6, 0, .4); }, [[.1, 'ding', .8]]);
// 169 «Und ich hatte sie jahrelang ignoriert.» Jonas, avergonzado, baja la mirada (recuerdos de Lotte señalando)
shot(232.19, 'B', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1, 0, 9, -.2); actuar(jonas, 0, [[0, { headX: .45, aLx: .2, aRx: .2, lean: .08 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' }); onFace(jonas, 5, .3, -.4, 40, L.k, 4.4); }, [[.1, 'sad_pad', .7]]);
// 170 «„Tut mir leid, Lotte“, sagte ich.» Jonas se agacha a la altura de Lotte
shot(233.90, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1.6, 0, 9, -PI / 2 + .3); actuar(jonas, 0, [[0, { crouch: .6, lLx: .9, lRx: .2, lLk: 1.4, lRk: .9, lean: .2, aRx: 1, aRe: .4 }]], { T: L.T }); say(jonas, L, 233.9, 235.0, 'sad'); put(lotte, CRX - 1.6, 0, 9, PI / 2 - .3); actuar(lotte, 0, [[0, {}]], { T: L.T }); cara(lotte, L.T, { expr: 'smile' });
  cm([CRX, 4.4, 18, CRX, 3.6, 9, 42], [CRX, 4.3, 16.6, CRX, 3.6, 9, 40], L.k); }, [[.1, 'cloth', .5]]);
// 171 «„Du hast es zuerst gesehen.“» chocan los cinco; Lotte sonríe de oreja a oreja
shot(235.18, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp((L.lt - .3) / .3); put(jonas, CRX + 1.6, 0, 9, -PI / 2 + .3); actuar(jonas, 0, [[0, { crouch: .6, lLx: .9, lRx: .2, lLk: 1.4, lRk: .9, aRx: 2.4, aRe: .2 }]], { T: L.T }); say(jonas, L, 235.18, 236.1, 'happy');
  put(lotte, CRX - 1.6, 0, 9, PI / 2 - .3); actuar(lotte, 0, [[0, { aRx: 2.6 + k * .2, aRe: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy' }); cm([CRX, 4.6, 16, CRX, 4, 9, 42], [CRX, 4.5, 15, CRX, 4, 9, 40], L.k); }, [[.4, 'high_five', 1]]);
// ===== E: primer intento, el parque infantil y la escotilla (236.3 – 308.8 s) =====
// Hollmann dentro de la cabina de cristal del Reparatur-U-Boot
function pilot(L, expr = 'determined', pose = {}) { REP.add(hollmann.root); hollmann.root.visible = true; hollmann.root.position.set(0, -3.4, 5.4); hollmann.root.rotation.set(0, 0, 0); hollmann.root.scale.setScalar(.8); actuar(hollmann, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .8, aRe: .8, ...pose }]], { T: L.T }); cara(hollmann, L.T, { expr }); hollmann.blob.visible = false; }
function rep(L, x, y, z, ry, o = {}) { show(REP, x, y, z, ry); REP.arm(o.reach ?? 0, o.lift ?? 0, o.grip ?? 0); if (o.pilot !== false) pilot(L, o.expr); const fx = Math.sin(ry), fz = Math.cos(ry); SPOT.intensity = (o.light ?? 3500) * .12; SPOT.angle = .45; SPOT.position.set(x + fx * 9, y + 2, z + fz * 9); SPOT.target.position.set(x + fx * 50, y - 6, z + fz * 50); }
// plano (Bauplan) azul de la estación: cuadradito casi tapado por una mancha de cacao
const bauplan = (c, w, h, o = {}) => { c.fillStyle = '#1a4a8a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; for (let x = 0; x < w; x += 20) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  const z = o.zoom ?? 1; c.save(); c.translate(w / 2, h / 2); c.scale(z, z); c.translate(-w * (o.cx ?? .5), -h * (o.cy ?? .5)); c.strokeStyle = '#e8f4ff'; c.lineWidth = 4; c.strokeRect(w * .2, h * .25, w * .5, h * .5); c.beginPath(); c.arc(w * .2, h * .5, h * .14, 0, 7); c.stroke();
  c.strokeRect(w * .55, h * .12, w * .12, h * .13); c.font = `700 ${h * .05}px ${FONT}`; c.fillStyle = '#e8f4ff'; c.textAlign = 'center'; c.fillText('STATION KALTSTROM · BAUPLAN', w * .45, h * .9); c.fillText('TOR', w * .2, h * .5); c.fillText('MOTOR', w * .61, h * .2);
  c.fillStyle = 'rgba(120,70,30,.85)'; c.beginPath(); c.ellipse(w * .72, h * .6, w * .07, h * .09, .4, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,70,30,.9)'; c.lineWidth = 3; c.beginPath(); c.ellipse(w * .725, h * .595, w * .078, h * .1, .4, 0, 7); c.stroke();
  c.strokeStyle = '#e8f4ff'; c.lineWidth = 2; c.strokeRect(w * .7 - 5, h * .58 - 5, 10, 10); if (o.hatch) { c.strokeStyle = '#ffd23f'; c.lineWidth = 4 / z; c.beginPath(); c.arc(w * .7, h * .58, 26 / z, 0, 7); c.stroke(); c.font = `700 ${h * .05 / z}px ${FONT}`; c.fillStyle = '#ffd23f'; c.fillText('WARTUNGSLUKE', w * .7, h * .58 + 50 / z); } c.restore(); };
// 172 «Doktor Brandt griff zum Funkgerät.» Brandt coge la radio de la mesa
shot(236.28, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); const k = clamp(L.lt / .5); actuar(brandt, 0, [[0, { aRx: lerp(.6, 2.3, k), aRz: lerp(0, -.5, k), aRe: lerp(.5, 2.4, k), headY: .2 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); cara(brandt, L.T, { expr: 'determined' });
  onBody(brandt, 10, .2, .1, 42, L.k, 8.6, null, 3.8); }, [[.2, 'radio_grab', .8]]);
// 173 «„Kapitän Hollmann, Sie haben Starterlaubnis.“» junto al submarino, Hollmann levanta el pulgar y sube
shot(238.05, 'C', null, L => { hang(); show(REP, HGX, 2, -4, PI / 2); REP.arm(0, 0, 0); put(hollmann, HGX - 2, 0, 8, .3); actuar(hollmann, 0, [[0, { aRx: 2.3, aRz: .4, aRe: 1.7 }]], { T: L.T }); say(hollmann, L, 238.05, 239.5, 'smile'); onBody(hollmann, 12, 0, .1, 42, L.k, 10.5, null, 3.6); }, [[.1, 'radio_click', .8], [.5, 'engine_start', .8]]);
// 174 «Das U-Boot nahm den kürzesten Weg, direkt den Canyon hinunter.» el submarino baja por el cañón con los focos
shot(239.97, 'W', null, L => { cyn({ c: cyp(20, 0, -150) }); const z = lerp(-80, -170, L.k); rep(L, CYX + 18, lerp(40, 24, L.k), z, PI - .25, { pilot: false }); bubbles(cyp(20, 24, z + 14), L.T, 40, { r: 3, h: 10, v: 1 }); cm([CYX + 44, 50, z + 50, CYX + 18, 26, z - 10, 50], [CYX + 42, 48, z + 44, CYX + 18, 24, z - 10, 48], L.k); }, [[.05, 'sub_engine', .9]]);
// 175 «Sein Greifarm klappte aus» el brazo se despliega delante de la compuerta tapada
shot(242.89, 'S', null, L => { cyn({ c: cyp(45, 0, -290) }); CY.PILE.visible = true; rep(L, CYX + 36, 12, -290, PI / 2, { reach: clamp(L.k * 1.4), grip: .2, pilot: false }); cm([CYX + 16, 30, -246, CYX + 46, 9, -290, 46], [CYX + 18, 29, -250, CYX + 46, 9, -290, 44], L.k); }, [[.1, 'hydraulic', 1]]);
// 176 «und hob die Felsen vom Tor, einen nach dem anderen.» la pinza levanta rocas y las aparta
shot(243.97, 'C', null, L => { cyn({ c: cyp(50, 0, -290) }); const ph = (L.lt * 1.4) % 1; rep(L, CYX + 36, 12, -290, PI / 2, { reach: 1, lift: Math.sin(ph * PI), grip: ph > .1 ? 1 : 0, pilot: false });
  POST.push(() => { REP.wr.updateMatrixWorld(true); const p = REP.wr.getWorldPosition(V(0, 0, 0)); show(FROCKS[0], p.x + 1.2, p.y, p.z, 0, 2.2); FROCKS[0].rotation.set(L.T, 0, 0); }); dust(cyp(55, 4, -290), L.t0, L.T, 10, 1);
  cm([CYX + 14, 32, -246, CYX + 50, 10, -290, 46], [CYX + 16, 31, -250, CYX + 50, 10, -290, 44], L.k); }, [[.1, 'rock_grind', .9], [.6, 'rock_drop', .8]]);
// 177 «„Tor zur Hälfte frei“, funkte Kapitän Hollmann.» la compuerta asoma a medias entre las rocas; Hollmann sonríe
shot(246.30, 'F', null, L => { cyn({ c: cyp(40, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: true, expr: 'happy' }); say(hollmann, L, 246.3, 247.9, 'happy'); cm([CYX + 40, 26, -262, CYX + 41, 11, -290, 40], [CYX + 40, 25, -264, CYX + 41, 11, -290, 38], L.k); }, [[.1, 'radio_click', .7]]);
// 178 «Für einen Moment klappte es wirklich.» en la sala de control: sonrisas, Mira aprieta el puño
shot(248.30, 'S', null, L => { ctrl({ T: L.T, mood: 'happy' }); CR.BIG.draw('g1', (c, w, h) => gateDraw(c, w, h, { title: 'TOR · 50 % FREI' })); put(mira, CRX - 1.6, 0, 6, .3); actuar(mira, 0, [[0, GEST.fists]], { T: L.T }); cara(mira, L.T, { expr: 'joy' }); put(jonas, CRX + 1.6, 0, 6.6, -.3); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'happy' });
  cm([CRX, 5.8, 16, CRX, 4.6, 6, 42], [CRX, 5.6, 14.6, CRX, 4.6, 6, 40], L.k); }, [[.1, 'hope_chime', .7]]);
// 179 «Dann wurden die Bildschirme grau.» las pantallas se llenan de ruido gris
shot(249.92, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); CR.BIG.draw('nz' + Math.floor(L.T * 15), (c, w, h) => { const r = RNG(Math.floor(L.T * 15)); c.fillStyle = '#7a7a7a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = r() * 255; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(r() * w, r() * h, 6, 3); } });
  cm([CRX, 10, 20, CRX, 12, -25, 52], [CRX, 10.4, 14, CRX, 12.4, -25, 50], L.k); }, [[.05, 'static', 1]]);
// 180 «Die schwarze Flut hatte sich durch eine enge Stelle im Canyon gequetscht» la marea negra se cuela, rápida, entre dos rocas
shot(251.17, 'W', null, L => { cyn({ c: cyp(0, 0, -240) }); MUD.set(cyp(lerp(-10, 30, L.k), 12, lerp(-320, -270, L.k)), 18, 1, L.T * 3, { sx: .5, sy: 1, roll: 2 }); cm([CYX + 10, 20, -200, CYX + 10, 12, -290, 50], [CYX + 12, 20, -206, CYX + 20, 12, -280, 48], L.k); badge('red', 'SCHNELLER!', W / 2, H * .14, clamp((L.lt - 2) / .3)); }, [[.05, 'rush_dark', 1]]);
// 181 «und war schneller geworden.» la nube negra corre hacia el submarino
shot(253.93, 'S', null, L => { cyn({ c: cyp(40, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: false }); MUD.set(cyp(lerp(-10, 26, L.k), 12, -290), 22, 1, L.T * 3, { roll: 2 }); cm([CYX + 70, 36, -228, CYX + 26, 12, -290, 50], [CYX + 68, 35, -232, CYX + 30, 12, -290, 48], L.k); }, [[.05, 'rush_dark', .9]]);
// 182 «In Sekunden steckte das U-Boot mitten in einer Wolke aus schwarzem Schlamm.» la nube envuelve el submarino; los focos parpadean
shot(255.05, 'C', 'punch', L => { cyn({ c: cyp(36, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: false, light: Math.sin(L.T * 30) > 0 ? 3000 : 400 }); MUD.set(cyp(36, 12, -290), 22, 1, L.T * 2, { roll: 2 }); SHAKE = .5; cm([CYX - 10, 52, -214, CYX + 36, 12, -290, 52], [CYX - 8, 50, -218, CYX + 36, 12, -290, 50], L.k); }, [[.05, 'impact_big', .9], [.3, 'metal_strain', .8]]);
// 183 «Die Kameras sahen nichts.» imagen de cámara: negro, con ruido
shot(258.20, 'F', null, L => { cyn({ c: cyp(36, 0, -290) }); feed('U-BOOT · KAMERA 1', { noise: .12 }); DARK = .92; cm([CYX + 36, 12, -280, CYX + 36, 12, -300, 50], [CYX + 36, 12, -281, CYX + 36, 12, -300, 50], L.k); }, [[.05, 'static', .9]]);
// 184 «Nur das Sonar piepte noch.» la pantalla del sonar: un punto verde que pita
shot(259.36, 'Z', null, L => { ctrl({ T: L.T, alarm: 1, mood: 'scared' }); CR.BIG.draw('s' + Math.floor(L.T * 20), (c, w, h) => sonarDraw(c, w, h, L.T, { ping: 1, txt: 'KORALLE 1' })); cm([CRX, 12, 0, CRX, 13, -25, 46], [CRX, 12.4, -6, CRX, 13, -25, 44], L.k); }, [[.1, 'sonar_ping', 1], [.55, 'sonar_ping', 1]]);
// 185 «„Abbrechen!“, rief Doktor Brandt.» Brandt grita al micro, golpe en la mesa
shot(260.70, 'C', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, lean: .15, aLx: .6, aLe: .4 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 260.7, 261.8, 'shout'); onFace(brandt, 4.6, 0, .4, 40, L.k, 4.2); }, [[.05, 'radio_click', .9]]);
// 186 «„Holt sie sofort zurück!“» los técnicos teclean a toda velocidad
shot(262.10, 'S', null, L => { ctrl({ T: L.T * 2, alarm: 1, mood: 'scared' }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, GEST.point]], { T: L.T }); say(brandt, L, 262.1, 262.9, 'shout'); cm([CRX - 6, 8, 18, CRX, 5, -6, 48], [CRX - 5, 8, 16, CRX, 5, -6, 46], L.k); }, [[.05, 'keyboard_fast', 1]]);
// 187 «Das U-Boot fuhr blind rückwärts heraus.» el submarino sale marcha atrás de la nube, con los focos apagados
shot(263.27, 'W', null, L => { cyn({ c: cyp(30, 0, -270) }); rep(L, CYX + lerp(36, 20, L.k), 13, lerp(-290, -262, L.k), PI / 2 + .5, { pilot: false, light: 300 }); MUD.set(cyp(42, 12, -294), 22, 1, L.T, { roll: 1 }); bubbles(cyp(lerp(30, 14, L.k), 12, lerp(-284, -256, L.k)), L.T, 40, { r: 3, h: 8 });
  cm([CYX + 4, 22, -230, CYX + 24, 12, -270, 50], [CYX + 6, 22, -232, CYX + 22, 12, -268, 48], L.k); }, [[.05, 'reverse_beep', .9], [.3, 'sub_engine', .7]]);
// 188 «Unsere erste Rettung war gescheitert.» la sala de control en silencio; Mira se tapa la cara
shot(265.32, 'B', null, L => { ctrl({ T: 0, alarm: 1, mood: 'sad' }); put(mira, CRX - 1, 0, 6, .2); actuar(mira, 0, [[0, GEST.hands_face]], { T: L.T }); cara(mira, L.T, { expr: 'sad' }); put(jonas, CRX + 2, 0, 6.4, -.3); actuar(jonas, 0, [[0, GEST.slump]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' });
  cm([CRX + .5, 5.8, 15, CRX + .5, 4.4, 6, 42], [CRX + .5, 5.6, 13.6, CRX + .5, 4.4, 6, 40], L.k); }, [[.1, 'fail_sting', .9]]);
// 189 «Und sie hatte uns zwanzig Minuten gekostet.» el contador cae de golpe: −20 MIN
shot(266.78, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const n = Math.round(lerp(51, 31, clamp(L.lt / .8))); airPanels(n); CR.BIG.draw('n' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', '#ff3a2a')); badge('red', '−20 MIN', W / 2, H * .14, clamp((L.lt - .2) / .25)); cm([CRX, 12, 4, CRX, 13, -25, 46], [CRX, 12.4, -2, CRX, 13, -25, 44], L.k); }, [[.1, 'counter_fall', 1]]);
// 190 «Die Crew stellte sich neu auf,» en el hangar: Hollmann reúne a la tripulación delante de un mapa
shot(268.61, 'S', null, L => { hang(); show(REP, HGX, 2, -4, -.4); put(hollmann, HGX + 12, 0, 10, -.6); actuar(hollmann, 0, [[0, GEST.point]], { T: L.T }); say(hollmann, L, 268.6, 269.9, 'determined'); for (let i = 0; i < 4; i++) { const c = put(CREW[i], HGX + 6 + i * 2.6, 0, 16 + (i % 2), PI + .3); actuar(c, 0, [[0, { headY: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([HGX + 4, 7, 26, HGX + 10, 5, 12, 44], [HGX + 4.6, 7, 24.6, HGX + 10, 5, 12, 42], L.k); }, [[.1, 'crowd_murmur', .5]]);
// 191 «und die Stadt schaltete alles ab, was sie nicht brauchte.» las cúpulas se apagan por barrios
shot(269.95, 'W', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); renderer.toneMappingExposure = lerp(1, .6, L.k); setLamps(false); cm([40, 50, 150, 0, 20, -40, 52], [36, 48, 144, 0, 20, -40, 50], L.k); }, [[.05, 'power_down', 1]]);
// 192 «Sogar die Straßenlaternen.» las farolas del túnel se apagan una tras otra
shot(272.33, 'S', null, L => { stadt({ c: V(0, 0, 56) }); const n = Math.floor(L.k * 16); LAMPS.slice(0, 14).forEach((b, i) => b.material.emissiveIntensity = i < n ? 0 : 2.4); renderer.toneMappingExposure = .8;
  cm([-130, 12, 40, 0, 9, 56, 48], [-128, 12, 42, 0, 9, 56, 46], L.k); }, [[.1, 'switch_click', .8], [.4, 'switch_click', .8], [.7, 'switch_click', .8]]);
// 193 «Noch einunddreißig Minuten Luft.» la pantalla del túnel: 31, a media luz
shot(273.79, 'Z', 'punch', L => { tun({ c: V(-40, 0, 70) }); setLamps(false); renderer.toneMappingExposure = .75; tScreen('n31', (c, w, h) => bigNum(c, w, h, 31, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); cm([-40, 8.4, 76, -40, 8.4, 65, 42], [-40, 8.4, 73, -40, 8.4, 65, 38], L.k); }, [[.05, 'heartbeat', .9]]);
// ---- el parque infantil y la escotilla ----
// 194 «Dann sah ich die schwarze Wolke auf die Spielplatz-Kuppel zurollen.» la nube negra rueda hacia la cúpula del parque
shot(275.49, 'W', null, L => { stadt({ c: V(75, 0, 105), s: 80 }); MUD.set(V(lerp(150, 115, L.k), 14, 120), 26, 1, L.T, { roll: 1 }); renderer.toneMappingExposure = .85; cm([30, 18, 150, 90, 12, 108, 52], [34, 18, 148, 92, 12, 108, 50], L.k); }, [[.05, 'deep_rumble', 1]]);
// 195 «Lottes Lieblingsort.» recuerdo cálido: Lotte en el columpio, riendo
shot(278.23, 'R', null, L => { stadt({ c: V(81, 0, 101) }); const a = Math.sin(L.T * 3) * .7; sit(lotte, 77 + Math.sin(a) * 4, 4.6 - (1 - Math.cos(a)) * 4 * 0 + 0, 101 + Math.sin(a) * 3, 0, L, { aLx: 2.6, aRx: 2.6, aLe: .5, aRe: .5 }); lotte.root.position.set(83, 2.6 - 1.5 + (1 - Math.cos(a)) * 1.6, 101 + Math.sin(a) * 4); cara(lotte, L.T, { expr: 'joy' });
  grade.uniforms.sepia.value = .35; cm([83, 5, 116, 83, 4, 101, 44], [83, 5, 114, 83, 4, 101, 42], L.k); }, [[.05, 'kids_laugh', .9], [.4, 'swing_creak', .7]]);
// 196 «„Jonas, macht sie das Glas kaputt?“» Lotte, asustada, mira a Jonas desde abajo
shot(279.33, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX, 0, 8, -.2); actuar(lotte, 0, [[0, { headX: -.35, aRx: 1.2, aRz: -.3, aRe: .3 }]], { T: L.T }); say(lotte, L, 279.33, 280.6, 'scared'); onFace(lotte, 3.8, .3, .4, 40, L.k, 3.4); }, [[.1, 'whimper', .5]]);
// 197 «Ich machte den Mund auf, und nichts kam raus.» Jonas abre la boca y no dice nada (zoom lento)
shot(280.73, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1, 0, 9, -.2); actuar(jonas, 0, [[0, { headX: .2 }]], { T: L.T, breathe: false }); cara(jonas, L.T, { expr: 'sad', mouth: L.k > .3 ? 'o' : 'flat', noBlink: true }); onFace(jonas, 5, 0, 0, 40, L.k, 3.8); }, [[.1, 'silence_tone', .6]]);
// 198 «Hinter uns holte Mira die alte Karte wieder hoch.» Mira, detrás, pulsa y la pantalla gigante vuelve al mapa
shot(282.53, 'W', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k0', (c, w, h) => karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' })); put(mira, CRX - 2, 0, -14, PI + .3); actuar(mira, 0, [[0, { aRx: 2.1, aRe: .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  cm([CRX + 3, 9, 6, CRX - 1, 10, -24, 48], [CRX + 2.6, 9.4, 2, CRX - 1, 10.4, -24, 46], L.k); }, [[.1, 'screen_on', .8]]);
// 199 «Sie fuhr die Spalte vom Walfelsen nach.» el dedo de Mira sigue la grieta roja en la pantalla
shot(284.41, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp(L.k * 1.2); CR.BIG.draw('c2' + Math.round(k * 10), (c, w, h) => karte(c, w, h, { screen: 1, crack: k })); put(mira, CRX + 6, 0, -23.4, PI - .2); actuar(mira, 0, [[0, { aRx: 2.0, aRe: .1, aRz: lerp(.2, -.3, k) }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  bigCam(L, 4); }, [[.05, 'draw_line', .9]]);
// 200 «„Jonas, die geht durch den ganzen Kamm.» Mira se gira hacia Jonas, señalando la pantalla
shot(286.27, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('c210', (c, w, h) => karte(c, w, h, { screen: 1, crack: 1 })); put(mira, CRX + 2, 0, -20, -.4); actuar(mira, 0, [[0, GEST.point_l]], { T: L.T }); say(mira, L, 286.27, 287.6, 'happy'); onBody(mira, 9, 0, .08, 44, L.k, 8, null, 3.6); }, [[.1, 'gasp', .5]]);
// 201 «Direkt bis hinter die Station.“» en el cañón: la grieta atraviesa el Felsenkamm y sale detrás de la estación (vista aérea)
shot(287.86, 'Z', null, L => { cyn({ clear: 1, c: cyp(150, 0, -290), s: 120 }); cm([CYX + 270, 80, -292, CYX + 160, 18, -292, 50], [CYX + 262, 76, -292, CYX + 160, 18, -292, 48], L.k); badge('green', 'SPALTE → STATION', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'magic_hit', .7]]);
// 202 «Ich prüfte die Baupläne der Station, und da war es:» inserto: el plano azul de la estación
shot(289.12, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'determined' }); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k);
  tabUI(L, 'bp1', (c, w, h) => bauplan(c, w, h, {})); }, [[.1, 'paper_unroll', .9]]);
// 203 «ein winziges Quadrat, fast versteckt unter einem Kakaofleck.» zoom al cuadradito bajo la mancha de cacao
shot(291.19, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k); const z = lerp(1, 3.4, easeInOut(L.k));
  tabUI(L, 'bp' + z.toFixed(2), (c, w, h) => bauplan(c, w, h, { zoom: z, cx: lerp(.5, .7, L.k), cy: lerp(.5, .58, L.k) })); }, [[.1, 'zoom_in', .8]]);
// 204 «„Das ist eine Wartungsluke.» el cuadradito se marca en amarillo: WARTUNGSLUKE
shot(293.83, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k); tabUI(L, 'bph', (c, w, h) => bauplan(c, w, h, { zoom: 3.4, cx: .7, cy: .58, hatch: 1 })); }, [[.05, 'ding', 1]]);
// 205 «Die Arbeiter sind von hinten reingekommen!“» la escotilla real en la parte de atrás de la estación
shot(295.02, 'C', null, L => { cyn({ clear: 1, c: cyp(125, 0, -284) }); cm([CYX + 140, 10, -270, CYX + 120, 6, -284, 40], [CYX + 138, 9.6, -272, CYX + 120, 6, -284, 38], L.k); badge('gold', 'WARTUNG', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'metal_clank', .7]]);
// 206 «Vorne flutete die schwarze Flut den Canyon.» delante de la estación: todo negro, la nube cubre las rocas
shot(296.60, 'W', null, L => { cyn({ c: cyp(40, 0, -290) }); MUD.set(cyp(40, 14, -290), 30, 1, L.T, { roll: .8 }); cm([CYX + 10, 70, -180, CYX + 50, 10, -290, 52], [CYX + 12, 68, -186, CYX + 50, 10, -290, 50], L.k); }, [[.05, 'deep_rumble', 1]]);
// 207 «Aber die Rückseite war sicher, hinter dem Kamm.» detrás: agua azul y tranquila, medusas
shot(298.39, 'S', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); for (let i = 0; i < 5; i++) { const q = show(QUAL[i], CYX + 136 + i * 3, 14 + (i % 2) * 4, -282 - i * 2); q.pulse(L.T, i); } cm([CYX + 150, 16, -250, CYX + 130, 12, -290, 48], [CYX + 148, 16, -254, CYX + 130, 12, -290, 46], L.k); }, [[.1, 'calm_pad', .8]]);
// 208 «Doktor Brandt hetzte trotzdem nicht.» Brandt levanta la mano: calma
shot(300.29, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 1.6, aRz: .2, aRe: .2, headX: .1 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); onBody(brandt, 9, 0, .1, 42, L.k, 8, null, 3.8); }, [[.1, 'breath_out', .6]]);
// 209 «Sie schickte zuerst das Sonar in die Spalte,» el sonar dibuja la grieta en la pantalla
shot(302.13, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('sp' + Math.floor(L.T * 20), (c, w, h) => sonarDraw(c, w, h, L.T, { ping: 1, title: 'SONAR · SPALTE', txt: 'BREITE: 14 M' })); bigCam(L); }, [[.1, 'sonar_ping', 1], [.5, 'sonar_ping', .9]]);
// 210 «dann die Wassersonde.» la sonda entra en la grieta, con su luz azul
shot(303.76, 'W', null, L => { cyn({ clear: 1, c: cyp(160, 0, -290) }); show(SONDE, CYX + lerp(190, 150, L.k), 14, -290, -PI / 2); bubbles(cyp(lerp(194, 154, L.k), 13, -290), L.T, 25, { r: 1.5, h: 4, v: 1.4 }); cm([CYX + 196, 16, -276, CYX + 160, 14, -290, 44], [CYX + 190, 16, -278, CYX + 155, 14, -290, 42], L.k); }, [[.05, 'torpedo', .9]]);
// 211 «Breit genug für das U-Boot.» ✓ BREIT GENUG (la grieta, con la silueta del submarino)
shot(304.75, 'F', null, L => { cyn({ clear: 1, c: cyp(160, 0, -290) }); cm([CYX + 200, 20, -290, CYX + 158, 18, -290, 44], [CYX + 196, 20, -290, CYX + 158, 18, -290, 42], L.k); badge('green', '✓ BREIT GENUG', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 212 «Sauberes Wasser.» ✓ SAUBER
shot(306.07, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('ok2', (c, w, h) => valDraw(c, w, h, [['SAUBER', '99 %', '#3aff8a']], 'WASSERSONDE · SPALTE')); bigCam(L); badge('green', '✓ SAUBER', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 213 «Keine Flut.» ✓ KEINE FLUT
shot(306.83, 'F', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); fishBy(L, cyp(140, 14, -290), 80, { r: 10 }); cm([CYX + 150, 16, -260, CYX + 136, 13, -290, 46], [CYX + 148, 16, -262, CYX + 136, 13, -290, 44], L.k); badge('green', '✓ KEINE FLUT', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 214 «„Los“, sagte sie.» Brandt asiente; en la cabina, Hollmann empuja la palanca
shot(307.69, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, headX: Math.max(0, Math.sin(L.lt * 8)) * .25 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 307.69, 308.3, 'determined'); onFace(brandt, 4.4, 0, 0, 40, L.k, 4); }, [[.05, 'radio_click', .9]]);
// ===== F: la grieta, el motor, la tubería sucia y las muestras (308.8 – 374.4 s) =====
// válvula de la ciudad (rueda roja gigante) en el Sauerstoffwerk, sobre una tubería
const VENTIL = new THREE.Group(); SA.add(VENTIL); VENTIL.position.set(24, 7, -18); { const p = cyl(1.6, 1.6, 30, mat(0xd8e0e4, { metalness: .5, roughness: .3 }), 16, VENTIL, 0, 0, -2); p.rotation.z = PI / 2; cyl(2.4, 2.4, 3, mat(0x8a9aa8, { metalness: .6 }), 16, VENTIL, 0, 0, 0).rotation.x = PI / 2;
  const wh = new THREE.Group(); wh.position.set(0, 0, 3); VENTIL.add(wh); const r = new THREE.Mesh(new THREE.TorusGeometry(3, .35, 10, 32), mat(0xd8202a, { roughness: .4 })); wh.add(r); for (let i = 0; i < 4; i++) { const s = box(.4, 6, .4, mat(0xd8202a), .1, wh, 0, 0, 0); s.rotation.z = i * PI / 4; } VENTIL.wh = wh;
  const l = label(8, 1.6, 'STADTVENTIL', { bg: '#3a0a0a', fg: '#ffffff', border: '#ff3a2a', glow: .8 }); l.position.set(0, 5, 3); VENTIL.add(l); }
const mud2 = hex => MUD2.material.color.setHex(hex);
// pantalla de proveniencia del agua: dos números (dentro limpia, fuera sucia)
const twoDraw = (c, w, h, a, b, col = '#ff3a2a') => { ui(c, w, h, 'REIN / RAUS', '#2ad8ff'); c.textAlign = 'center'; c.textBaseline = 'middle'; const L_ = w * .4, R_ = w * .6; c.font = `700 ${h * .07}px ${FONT}`; c.fillStyle = '#9ae8ff'; c.fillText('REIN', L_, h * .26); c.fillText('RAUS', R_, h * .26);
  c.font = `700 ${h * .2}px ${FONT}`; c.fillStyle = '#3aff8a'; c.fillText(a, L_, h * .58); c.fillStyle = col; c.fillText(b, R_, h * .58); c.font = `700 ${h * .06}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('SAUBER', L_, h * .85); c.fillText('DRECKIG', R_, h * .85); };
const PROBE = n => [['PROBE 1', n >= 1 ? 'DURCHGEFALLEN' : '…', '#ff3a2a'], ['PROBE 2', n >= 2 ? 'BESSER · NICHT SICHER' : '…', '#ffd23f'], ['PROBE 3', n >= 3 ? 'BESTANDEN ✓' : '…', '#3aff8a']];
// 215 «Diesmal glitt das U-Boot am Walfelsen vorbei in die Spalte,» el submarino pasa junto al Walfelsen y entra en la grieta
shot(308.76, 'W', null, L => { cyn({ clear: 1, c: cyp(190, 0, -290) }); const x = lerp(250, 168, L.k); rep(L, CYX + x, 14, lerp(-260, -290, clamp(L.k * 1.6)), -PI / 2 - lerp(.6, 0, clamp(L.k * 1.6)), { pilot: false }); for (let i = 0; i < 4; i++) { const q = show(QUAL[i], CYX + 200 + i * 4, 20 + (i % 2) * 4, -280 - i * 3); q.pulse(L.T, i); }
  cm([CYX + 260, 24, -236, CYX + x - 6, 14, -288, 50], [CYX + 250, 22, -246, CYX + x - 10, 14, -290, 48], L.k); }, [[.05, 'sub_engine', .9], [.4, 'magic_chime', .6]]);
// 216 «und das Wasser wurde wieder blau.» dentro de la grieta, el agua se aclara: azul brillante
shot(311.04, 'Z', null, L => { cyn({ clear: 1, c: cyp(150, 0, -290) }); rep(L, CYX + lerp(160, 140, L.k), 14, -290, -PI / 2, { pilot: false }); TINT = `rgba(0,0,0,${(.4 * (1 - L.k)).toFixed(2)})`; fishBy(L, cyp(150, 16, -290), 60, { r: 8 });
  cm([CYX + 186, 18, -291, CYX + 150, 14, -290, 46], [CYX + 182, 17.6, -291, CYX + 146, 14, -290, 44], L.k); }, [[.1, 'shimmer', .8]]);
// 217 «Die Leuchtquallen schwebten direkt daneben.» las medusas acompañan al submarino, junto a la cabina
shot(312.45, 'S', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); rep(L, CYX + 138 - L.lt * 2, 14, -290, -PI / 2, { pilot: true, expr: 'happy' }); for (let i = 0; i < 6; i++) { const q = show(QUAL[i], CYX + 128 - L.lt * 2 + (i % 3) * 3, 12 + (i * 5) % 10, -284 - (i % 2) * 12); q.pulse(L.T, i); }
  cm([CYX + 122, 16, -270, CYX + 130, 14, -290, 44], [CYX + 122, 16, -272, CYX + 128, 14, -290, 42], L.k); }, [[.1, 'magic_chime', .8]]);
// 218 «Noch neunzehn Minuten Luft.» el contador en el panel lateral: 19
shot(314.15, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); bigAir(L, 19); }, [[.05, 'heartbeat', 1]]);
// 219 «Der Greifarm erreichte den festsitzenden Tormotor,» detrás de la estación: el brazo llega al engranaje del tejado
shot(315.39, 'S', null, L => { cyn({ clear: 1, c: cyp(112, 30, -280) }); rep(L, CYX + 109, 37, -262, PI, { reach: clamp(L.k * 1.2), grip: 0, pilot: false }); cm([CYX + 140, 58, -244, CYX + 110, 36, -276, 46], [CYX + 138, 57, -247, CYX + 110, 36, -276, 44], L.k); }, [[.1, 'hydraulic', .9]]);
// 220 «und seine Stahlfinger schlossen sich darum.» primer plano: los tres dedos de acero agarran el engranaje
shot(317.49, 'C', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: clamp(L.k * 1.5), pilot: false }); cm([CYX + 124, 48, -262, CYX + 109, 37.4, -283, 42], [CYX + 123, 47, -264, CYX + 109, 37.4, -283, 40], L.k); }, [[.3, 'metal_grip', 1]]);
// 221 «Kapitän Hollmann zog.» en la cabina, Hollmann tira de la palanca con todas sus fuerzas
shot(319.16, 'Z', null, L => { cyn({ clear: 1, c: cyp(109, 36, -270) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: true }); REP.rotation.x = -.06;  cm([CYX + 140, 54, -236, CYX + 109, 37, -270, 48], [CYX + 139, 54, -238, CYX + 109, 37, -270, 46], L.k); }, [[.1, 'strain_grunt', .9], [.2, 'metal_strain', .8]]);
// 222 «Nichts.» el engranaje no se mueve; silencio
shot(320.44, 'S', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: false }); CY.gear.rotation.z = Math.sin(L.T * 30) * .005; cm([CYX + 124, 48, -262, CYX + 109, 37.4, -283, 42], [CYX + 124, 48, -262, CYX + 109, 37.4, -283, 41], L.k); }, [[.1, 'silence_tone', .5]]);
// 223 «Er zog noch mal.» otra vez: el submarino se inclina hacia atrás, burbujas por todas partes
shot(320.95, 'C', 'punch', L => { cyn({ clear: 1, c: cyp(109, 36, -270) }); rep(L, CYX + 109, 37, -262 + Math.sin(L.T * 20) * .3, PI, { reach: 1, grip: 1, pilot: false }); REP.rotation.x = -.12; bubbles(cyp(109, 34, -255), L.T, 70, { r: 6, h: 10, v: 1.4 }); SHAKE = .3; cm([CYX + 140, 54, -236, CYX + 109, 37, -270, 48], [CYX + 139, 54, -238, CYX + 109, 37, -270, 46], L.k); }, [[.05, 'strain_grunt', .9], [.1, 'engine_rev', 1]]);
// 224 «Der Motor ächzte, und eine Wolke aus Rost und Muscheln schoss heraus.» el engranaje cruje y escupe óxido y mejillones
shot(321.90, 'W', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: false }); CY.gear.rotation.z = -clamp(L.k) * .4; dust(cyp(109, 37, -283), L.t0 + .3, L.T, 20, 1.6); FROCKS.slice(0, 5).forEach((r, i) => { const t = clamp(L.lt - .4 - i * .05); show(r, CYX + 109 + (i - 2) * t * 6, 37 + t * 4 - t * t * 3, -282 + t * 5, 0, .5); r.rotation.set(L.T * 4, i, 0); });
  cm([CYX + 128, 50, -258, CYX + 109, 37, -283, 44], [CYX + 127, 49, -260, CYX + 109, 37, -283, 42], L.k); }, [[.1, 'metal_groan', 1], [.5, 'rust_burst', .9]]);
// 225 «Dann, mit einem Knall,» ¡BANG! destello y sacudida
shot(325.05, 'F', 'punch', L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.PILE.visible = false; grade.uniforms.flash.value = clamp(1 - L.lt * 3) * .8; SHAKE = clamp(1 - L.lt * 2); cm([CYX + 26, 18, -262, CYX + 70, 12, -290, 48], [CYX + 28, 18, -264, CYX + 70, 12, -290, 46], L.k); }, [[.05, 'bang_big', 1]]);
// 226 «schwang das Tor auf.» la compuerta redonda gira y se abre entre las rocas
shot(325.84, 'Z', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.PILE.visible = false; const k = easeOut(clamp(L.k * 1.3)); CY.door.rotation.y = -k * 1.35; CY.door.position.z = k * 4; cm([CYX + 26, 18, -262, CYX + 70, 12, -290, 48], [CYX + 28, 18, -264, CYX + 70, 12, -290, 46], L.k); }, [[.05, 'gate_swing', 1]]);
// 227 «Eiskaltes, tiefes Wasser rauschte in die alte Station.» el agua azul entra a borbotones por la compuerta
shot(326.76, 'W', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.PILE.visible = false; CY.door.rotation.y = -1.35; CY.door.position.z = 4; suck(cyp(70, 12, -290), L.T, 110, { r: 14, len: 30, v: 1.2, dir: V(0, 0, 1) }); fishBy(L, cyp(60, 14, -290), 60, { r: 10, speed: 1.4 });
  cm([CYX + 26, 18, -262, CYX + 70, 12, -290, 48], [CYX + 28, 18, -264, CYX + 70, 12, -290, 46], L.k); badge('cyan', '❄ EISKALT', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.05, 'water_rush', 1]]);
// 228 «Der Kontrollraum explodierte vor Jubel.» todos de pie gritando, brazos arriba, confeti de papeles
shot(329.34, 'C', null, L => { ctrl({ T: L.T, techs: false }); CR.BIG.draw('open', (c, w, h) => { ui(c, w, h, 'TOR 1', '#3aff8a', '#021208'); c.fillStyle = '#3aff8a'; c.font = `700 ${h * .24}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OFFEN ✓', w / 2, h * .56); });
  TECH.forEach((c, i) => crowdGuy(c, CRX + [-23, -9, 9, 23][i % 4], [-4.4, 4.6][i >> 2] + 1, L, i, { mode: 'cheer', ry: PI + (i % 2 ? .3 : -.3) })); confetti(crp(0, 14, 0), L.t0, L.T, 80, 1.4); cm([CRX, 10, 22, CRX, 7, -4, 52], [CRX, 9.6, 18, CRX, 7, -4, 50], L.k); }, [[.05, 'crowd_cheer', 1], [.3, 'applause', .8]]);
// 229 «Ich packte Lotte und wirbelte sie herum.» Jonas levanta a Lotte y gira con ella
shot(331.06, 'R', null, L => { ctrl({ T: L.T, techs: false }); const a = L.lt * 6; put(jonas, CRX, 0, 8, a); actuar(jonas, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, lean: -.1 }]], { T: L.T }); laughF(jonas, L.T);
  put(lotte, CRX + Math.sin(a) * 1.6, 2.2, 8 + Math.cos(a) * 1.6, a + PI); actuar(lotte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLx: -.6, lRx: -.4 }]], { T: L.T }); laughF(lotte, L.T); lotte.blob.visible = false;
  cm([CRX, 6, 17, CRX, 5, 8, 44], [CRX, 6, 16, CRX, 5, 8, 42], L.k); }, [[.05, 'whoosh_soft', .5], [.2, 'kids_laugh', .9]]);
// 230 «„Wir haben es geschafft!» Jonas grita de alegría con los puños arriba
shot(332.76, 'Z', 'punch', L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, Math.abs(Math.sin(L.T * 7)) * .4, 8, 0); actuar(jonas, 0, [[0, GEST.cheer]], { T: L.T }); say(jonas, L, 332.76, 333.7, 'joy'); confetti(crp(0, 12, 8), L.t0 - .5, L.T, 50); onFace(jonas, 5, .4, 0, 42, L.k, 4.4); }, [[.05, 'cheer', .9]]);
// 231 «Wir haben die Stadt gerettet!“» Mira, Jonas y Lotte abrazados, saltando
shot(333.76, 'S', null, L => { ctrl({ T: L.T, techs: false }); for (const [c, x, i] of [[mira, -2, 0], [jonas, 0, 1], [lotte, 2, 2]]) { const j = Math.abs(Math.sin(L.T * 7 + i)) * .5; put(c, CRX + x, j, 8, 0); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }]], { T: L.T }); laughF(c, L.T + i); }
  confetti(crp(0, 12, 8), L.t0 - 1, L.T, 60); cm([CRX, 5.4, 18, CRX, 4.2, 8, 44], [CRX, 5.2, 16.6, CRX, 4.2, 8, 42], L.k); }, [[.05, 'crowd_cheer', .9]]);
// 232 «Dann ging ein Alarm los.» la alarma roja vuelve; todos se giran hacia la pantalla
shot(334.94, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); const b = Math.floor(L.T * 4) % 2; CR.BIG.draw('al' + b, (c, w, h) => warnDraw(c, w, h, 'ALARM', 'LEITUNG · SENSOR 4', '#ff2a1a', b)); TINT = `rgba(255,0,0,${(.06 + b * .06).toFixed(2)})`;
  for (const [c, x] of [[mira, -2], [jonas, 0], [lotte, 2]]) { put(c, CRX + x, 0, 8, PI + (x * .1)); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); cara(c, L.T + x, { expr: 'shock' }); } cm([CRX, 6, 0, CRX, 4.6, 8, 46], [CRX, 6, 1.4, CRX, 4.6, 8, 44], L.k); }, [[.0, 'alarm', 1]]);
// ---- la tubería sucia ----
// 233 «„Der Sensor an der Leitung“, sagte Mira.» Mira en una consola señala el monitor
shot(335.81, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(mira, CRX + 9, 0, 13.4, PI - .5); actuar(mira, 0, [[0, { ...GEST.point, aRx: 1.3 }]], { T: L.T }); say(mira, L, 335.81, 337.3, 'worried'); onFace(mira, 5, 0, 1.2, 40, L.k, 4.4); }, [[.1, 'alert_beep', .8]]);
// 234 «„Das Wasser darin ist dreckig.“» la pantalla: agua marrón en la tubería
shot(337.88, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('dirty', (c, w, h) => { ui(c, w, h, 'LEITUNG · SENSOR 4', '#ff7a1a'); const g = c.createLinearGradient(0, h * .2, 0, h); g.addColorStop(0, '#5a3a1a'); g.addColorStop(1, '#2a1a0a'); c.fillStyle = g; c.fillRect(w * .1, h * .25, w * .8, h * .55); c.fillStyle = '#ffffff'; c.font = `700 ${h * .14}px ${FONT}`; c.textAlign = 'center'; c.fillText('DRECKIG', w / 2, h * .55); });
  cm([CRX, 12, -4, CRX, 13, -25, 46], [CRX, 12.4, -8, CRX, 13, -25, 44], L.k); }, [[.1, 'error_beep', .9]]);
// 235 «Die Leitung war vierzig Jahre lang zu gewesen, voller fauligem Wasser und altem Schlamm.» dentro de la tubería: lodo viejo y agua podrida
shot(339.04, 'B', null, L => { cyn({ c: cyp(95, 9, -100) }); TINT = 'rgba(70,60,20,.4)'; mud2(0x3a2a14); MUD2.set(cyp(95, 7, -110), 12, .8, L.T * .4, { sy: .6, roll: .2 }); cm([CYX + 95, 10, -60, CYX + 95, 9, -140, 60], [CYX + 95, 10, -76, CYX + 95, 9, -140, 58], L.k); badge('gold', '40 JAHRE', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'drip_echo', .9], [.5, 'squelch', .6]]);
// 236 «Das neue Wasser war sauber.» el agua nueva, azul y brillante, entra por la compuerta abierta
shot(342.27, 'S', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.PILE.visible = false; CY.door.rotation.y = -1.35; CY.door.position.z = 4; suck(cyp(70, 12, -290), L.T, 90, { r: 12, len: 26, v: 1, dir: V(0, 0, 1) }); cm([CYX + 26, 18, -264, CYX + 70, 12, -290, 46], [CYX + 28, 18, -266, CYX + 70, 12, -290, 44], L.k); }, [[.1, 'water_rush', .8]]);
// 237 «Aber die Leitung nicht.» un chorro marrón sale por el otro extremo de la tubería
shot(343.36, 'C', null, L => { cyn({ clear: 1, c: cyp(95, 9, 40) }); mud2(0x4a3018); MUD2.set(cyp(95, 9, 50 + L.lt * 6), 10, .8, L.T * 2, { sz: 1.6, roll: 1 }); cm([CYX + 124, 26, 84, CYX + 95, 9, 46, 48], [CYX + 122, 25, 82, CYX + 95, 9, 46, 46], L.k); }, [[.1, 'mud_gush', .9]]);
// 238 «„Stadtventil bleibt zu“, befahl Doktor Brandt.» la tripulación sujeta la gran válvula roja cerrada
shot(344.06, 'S', null, L => { o2w(L.T); SA.run(0); SA.lights(.4); for (let i = 0; i < 2; i++) { const c = put(CREW[i], SAX + 22.4 + i * 3.2, 0, -12.6, PI); actuar(c, 0, [[0, { aLx: 2.0, aRx: 2.0, aLe: .4, aRe: .4, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([SAX + 24, 8, 4, SAX + 24, 7, -15, 46], [SAX + 24, 8, 2, SAX + 24, 7, -15, 44], L.k); badge('red', 'ZU!', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'radio_click', .7], [.4, 'valve_lock', .9]]);
// 239 «„Erst spülen wir die Leitung.“» Brandt, por radio, firme
shot(346.25, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 346.25, 347.3, 'determined'); onFace(brandt, 5, 0, -.5, 40, L.k, 4.4); }, [[.05, 'radio_click', .8]]);
// 240 «Die Crew drückte das ganze alte Wasser in den Abfalltank der Station.» el agua sucia entra a chorro en el Abfalltank
shot(347.44, 'W', null, L => { cyn({ clear: 1, c: cyp(120, 0, -345) }); mud2(0x3a2a14); MUD2.set(cyp(lerp(100, 116, L.k), 18, -340), 8, 1, L.T * 2, { roll: 1.4 }); cm([CYX + 150, 22, -310, CYX + 120, 12, -345, 48], [CYX + 148, 22, -312, CYX + 120, 12, -345, 46], L.k); }, [[.1, 'pump_start', .9], [.4, 'mud_gush', .8]]);
// 241 «Schwarz,» el chorro sale negro
shot(350.16, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x0a0b0d); MUD2.set(cyp(110, 18, -340), 7, 1, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'SCHWARZ', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'mud_gush', .8]]);
// 242 «dann braun,» marrón
shot(350.60, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x6a4a24); MUD2.set(cyp(110, 18, -340), 7, 1, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'BRAUN', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'mud_gush', .7]]);
// 243 «dann trüb.» turbio, casi claro
shot(351.12, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x8a9a8a); MUD2.material.opacity = .6; MUD2.set(cyp(110, 18, -340), 7, .8, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'TRÜB', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'water_stream', .7]]);
// 244 «Erste Probe:» la pantalla de muestras: PROBE 1 …
shot(351.60, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); MUD2.material.opacity = .93; CR.BIG.draw('p0', (c, w, h) => probeDraw(c, w, h, PROBE(0))); bigCam(L); }, [[.1, 'scan', .8]]);
// 245 «durchgefallen.» PROBE 1: DURCHGEFALLEN (rojo)
shot(352.39, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p1', (c, w, h) => probeDraw(c, w, h, PROBE(1))); TINT = 'rgba(255,0,0,.08)'; bigCam(L); }, [[.05, 'fail_buzz', 1]]);
// 246 «Dreizehn Minuten Luft.» 13
shot(352.83, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); bigAir(L, 13); }, [[.05, 'heartbeat', 1]]);
// 247 «Zweite Probe:» Mira y Jonas, inclinados hacia la pantalla, conteniendo la respiración
shot(353.84, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p1', (c, w, h) => probeDraw(c, w, h, PROBE(1))); for (const [c, x] of [[mira, -1.6], [jonas, 1.6]]) { put(c, CRX + x, 0, -14, PI + x * .05); actuar(c, 0, [[0, { lean: .2, headX: -.1, aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(c, L.T + x, { expr: 'worried' }); }
  cm([CRX + 6, 7, -4, CRX, 8, -18, 46], [CRX + 5.6, 7, -5, CRX, 8, -18, 44], L.k); }, [[.1, 'scan', .8]]);
// 248 «besser.» PROBE 2: BESSER (amarillo)
shot(354.51, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p2', (c, w, h) => probeDraw(c, w, h, PROBE(2))); bigCam(L); }, [[.05, 'ding_soft', .9]]);
// 249 «Aber noch nicht sicher.» Brandt niega con la cabeza
shot(355.09, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { ...GEST.cross, headY: Math.sin(L.lt * 10) * .3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'worried' }); onFace(brandt, 5, 0, .4, 40, L.k, 4.6); }, [[.1, 'hmm', .6]]);
// 250 «Neun Minuten.» 9
shot(355.86, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); bigAir(L, 9); }, [[.05, 'heartbeat', 1]]);
// 251 «Ich starrte auf die zwei Zahlen auf dem Bildschirm.» Jonas mira fijamente las dos cifras
shot(356.72, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('two', (c, w, h) => twoDraw(c, w, h, '99 %', '41 %')); put(jonas, CRX, 0, -15, PI); actuar(jonas, 0, [[0, { headX: -.15 }]], { T: L.T }); cara(jonas, L.T, { expr: 'confused' }); cm([CRX + 3, 7, 6, CRX, 11, -25, 50], [CRX + 2.6, 7.2, 4, CRX, 11, -25, 48], L.k); }, [[.1, 'hmm', .6]]);
// 252 «Sauberes Wasser rein, dreckiges Wasser raus.» las dos cifras: verde dentro, roja fuera
shot(358.66, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('two', (c, w, h) => twoDraw(c, w, h, '99 %', '41 %')); bigCam(L); }, [[.1, 'whoosh_soft', .4]]);
// 253 «Das Tor war nie das ganze Problem gewesen.» Jonas comprende (zoom lento a su cara)
shot(360.69, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX, 0, -15, 0); actuar(jonas, 0, [[0, { headX: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'gasp', noBlink: true }); onFace(jonas, 5, 0, 0, 40, L.k, 3.6); }, [[.1, 'realize', .8]]);
// 254 «Lotte beobachtete die Spielplatz-Kuppel auf der Kamera.» Lotte, en una consola, mira la imagen del parque
shot(362.31, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX - 4, 0, 16, .7); actuar(lotte, 0, [[0, { aLx: 1.0, aRx: 1.0, aLe: 1.4, aRe: 1.4, headX: -.1 }]], { T: L.T }); cara(lotte, L.T, { expr: 'worried' }); faceCam(lotte, L, 6, 0, .5); }, [[.1, 'keyboard', .5]]);
// 255 «Die schwarze Flut rollte wie die Nacht am Glas vorbei…» imagen de cámara: la nube negra pasa rozando la cúpula del parque
shot(364.75, 'W', null, L => { stadt({ c: V(75, 0, 105) }); MUD.set(V(lerp(110, 40, L.k), 12, 140), 9, 1, L.T, { roll: 1, sz: .6 }); renderer.toneMappingExposure = .7; feed('KAMERA SPIELPLATZ', { noise: .04 }); cm([75, 34, 176, 75, 10, 106, 50], [76, 33, 174, 75, 10, 106, 48], L.k); }, [[.05, 'deep_rumble', 1], [.5, 'glass_creak', .8]]);
// 256 «aber die Kuppel hielt.» dentro: los columpios quietos; el cristal resiste, intacto
shot(366.86, 'S', null, L => { stadt({ c: V(75, 0, 105) }); MUD.set(V(40, 14, 128), 22, 1, L.T, { roll: 1 }); feed('KAMERA SPIELPLATZ', { noise: .03 }); cm([80, 6, 92, 75, 9, 112, 50], [80, 6.4, 93, 75, 9.4, 112, 48], L.k); badge('green', 'HÄLT ✓', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'relief_sigh', .7]]);
// 257 «Vier Minuten.» 4
shot(367.66, 'Z', 'punch', L => { tun({ c: V(-40, 0, 70) }); setLamps(false); renderer.toneMappingExposure = .7; tScreen('n4', (c, w, h) => bigNum(c, w, h, 4, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); cm([-40, 8.4, 73, -40, 8.4, 65, 38], [-40, 8.4, 71.6, -40, 8.4, 65, 36], L.k); }, [[.05, 'heartbeat', 1]]);
// 258 «Dritte Probe.» PROBE 3 … parpadea
shot(368.29, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p2b' + (Math.floor(L.T * 3) % 2), (c, w, h) => { probeDraw(c, w, h, PROBE(2)); if (Math.floor(L.T * 3) % 2) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(w * .05, h * .58, w * .9, h * .16); } }); bigCam(L); }, [[.1, 'scan', .9]]);
// 259 «Keiner sagte ein Wort.» caras en silencio: Mira, Jonas, Lotte, Brandt (zoom lento)
shot(369.28, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1, mood: 'worried' }); for (const [c, x, z] of [[mira, -3, -14], [jonas, -1, -13.4], [lotte, 1, -13], [brandt, 3.2, -14]]) { put(c, CRX + x, 0, z, 0); actuar(c, 0, [[0, { headX: -.05 }]], { T: L.T, breathe: false }); cara(c, L.T + x, { expr: 'worried', noBlink: true }); }
  cm([CRX, 5.6, -2, CRX, 4.4, -13.6, 44], [CRX, 5.4, -5, CRX, 4.4, -13.6, 42], L.k, easeIn); }, [[.1, 'heartbeat', .8]]);
// 260 «Dann wurde der Bildschirm grün.» ¡verde! PROBE 3: BESTANDEN
shot(370.31, 'F', 'punch', L => { ctrl({ T: L.T }); CR.BIG.draw('p3', (c, w, h) => probeDraw(c, w, h, PROBE(3))); TINT = 'rgba(40,255,120,.12)'; bigCam(L); }, [[.05, 'success_chime', 1]]);
// 261 «„Bestanden“, sagte Doktor Brandt leise.» Brandt, con los ojos húmedos, sonríe un poco
shot(371.58, 'C', null, L => { ctrl({ T: L.T }); put(brandt, CRX, 0, -13, 0); actuar(brandt, 0, [[0, { headX: .1, aLx: .2, aRx: .2 }]], { T: L.T }); say(brandt, L, 371.58, 372.4, 'smile'); onFace(brandt, 4.6, 0, .3, 40, L.k, 4.2); }, [[.1, 'soft_pad', .7]]);
// 262 «„Stadtventil öffnen.“» la tripulación gira la gran rueda roja: la válvula se abre
shot(373.20, 'R', null, L => { o2w(L.T); SA.run(0); SA.lights(.6); VENTIL.wh.rotation.z = -L.lt * 4; for (let i = 0; i < 2; i++) { const c = put(CREW[i], SAX + 22.4 + i * 3.2, 0, -12.6, PI); actuar(c, 0, [[0, { aLx: 2.0 + Math.sin(L.T * 6 + i) * .3, aRx: 2.0 - Math.sin(L.T * 6 + i) * .3, aLe: .4, aRe: .4, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); }
  cm([SAX + 24, 8, 4, SAX + 24, 7, -15, 46], [SAX + 24, 8, 2, SAX + 24, 7, -15, 44], L.k); }, [[.05, 'valve_turn', 1]]);
// ===== G: el agua vuelve, el final (374.4 – 436.6 s) =====
// 263 «Sauberes Wasser donnerte durch die Rohre.» el agua azul corre por las tuberías del Sauerstoffwerk (burbujas a toda velocidad)
shot(374.39, 'W', null, L => { o2w(L.T); SA.run(clamp(L.k * .6)); SA.lights(lerp(.6, 1, L.k)); VENTIL.wh.rotation.z = -6; bubbles(sap(24, 7, -18), L.T, 100, { r: 4, h: 8, v: 2 }); cm([SAX + 10, 12, 12, SAX + 20, 9, -16, 50], [SAX + 12, 12, 10, SAX + 20, 9, -16, 48], L.k); }, [[.05, 'water_rush', 1]]);
// 264 «Es erreichte die Sauerstoffmaschinen, und sie liefen wieder an.» los tanques O₂ se llenan de burbujas, luces verdes
shot(376.04, 'Z', null, L => { o2w(L.T); SA.run(clamp(.3 + L.k)); const c = put(CREW[1], SAX - 6, 0, 4, PI - .4); actuar(c, 0, [[0, GEST.cheer]], { T: L.T }); laughF(c, L.T); cm([SAX - 2, 8, 30, SAX - 6, 9, -4, 46], [SAX - 1, 8.5, 26, SAX - 6, 9.5, -4, 44], L.k); }, [[.05, 'power_up', 1], [.4, 'bubbles', .8]]);
// 265 «Der Luftzähler hörte auf zu fallen.» el contador se congela en 3
shot(378.42, 'S', null, L => { ctrl({ T: L.T }); bigAir(L, 3, '#ffd23f'); }, [[.1, 'counter_stop', .9]]);
// 266 «Und dann fing er an zu steigen.» los números suben y se ponen verdes
shot(380.02, 'Z', 'punch', L => { ctrl({ T: L.T, mood: 'happy' }); const n = Math.round(lerp(3, 60, easeIn(L.k))); airPanels(n, '#3aff8a'); CR.BIG.draw('u' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN · STEIGT ↑', '#3aff8a')); cm([CRX, 12, -2, CRX, 13, -25, 46], [CRX, 12.4, -8, CRX, 13, -25, 44], L.k); }, [[.05, 'counter_up', 1]]);
// 267 «Die Straßenlaternen gingen wieder an, Viertel für Viertel.» las farolas se encienden una tras otra a lo largo del túnel
shot(381.39, 'W', null, L => { stadt({ c: V(0, 0, 56) }); setLamps(false); const n = Math.floor(L.k * 18); LAMPS.forEach((b, i) => b.material.emissiveIntensity = i < n ? 2.4 : 0); renderer.toneMappingExposure = lerp(.7, 1, L.k); cm([-130, 12, 40, 0, 9, 56, 48], [-126, 13, 44, 0, 9, 56, 46], L.k); }, [[.1, 'switch_click', .7], [.4, 'switch_click', .7], [.7, 'power_up', .8]]);
// 268 «Über Funk kam Papas Stimme aus der Algenfarm:» papá habla por la radio entre los tanques de algas
shot(383.75, 'S', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -121, 0, 24.5, PI / 2); actuar(papa, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, papa.aR.hand, [0, -.5, .3], [0, 0, 0], 1); cara(papa, L.T, { expr: 'happy' }); cm([-111, 6, 24.5, -121, 4.8, 24.5, 40], [-112, 6, 24.5, -121, 4.8, 24.5, 38], L.k); }, [[.05, 'radio_click', .9]]);
// 269 «„Die Luft ist normal.» papá sonríe, lágrimas de alivio
shot(385.70, 'C', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -121, 0, 24.5, PI / 2); actuar(papa, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, papa.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(papa, L, 385.7, 386.4, 'happy'); tears(papa, L.T); onFace(papa, 4.6, 0, .4, 40, L.k, 4.2); }, [[.05, 'radio_voice', .7]]);
// 270 «Allen geht es gut.“» en la sala de control todos se abrazan y aplauden
shot(386.42, 'W', null, L => { ctrl({ T: L.T, techs: false }); TECH.forEach((c, i) => crowdGuy(c, CRX + [-23, -9, 9, 23][i % 4], [-4.4, 4.6][i >> 2] + 1, L, i, { mode: i % 2 ? 'clap' : 'cheer', ry: PI })); airPanels(90, '#3aff8a'); cm([CRX, 10, 22, CRX, 7, -4, 50], [CRX, 9.6, 18, CRX, 7, -4, 48], L.k); }, [[.05, 'applause', 1]]);
// 271 «Lotte umarmte mich so fest, dass ich keine Luft mehr bekam.» Lotte se cuelga del cuello de Jonas; él pone cara de ahogo, riendo
shot(387.63, 'C', null, L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, 0, 8, 0); actuar(jonas, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, lean: .05 }]], { T: L.T }); cara(jonas, L.T, { eyes: 'closed', mouth: 'grimace_wide' });
  put(lotte, CRX + 1, 2.4, 9.1, PI - .3); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.6, aRz: -.6, aLe: 1.6, aRe: 1.6, lLx: -.6, lRx: -.4, lLk: .9, lRk: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'love', eyes: 'closed' }); lotte.blob.visible = false;
  cm([CRX + 1.4, 6.4, 1.6, CRX, 5, 9.2, 40], [CRX + 1.2, 6.3, 2.4, CRX, 5, 9.2, 38], L.k); }, [[.05, 'hug', .9], [.4, 'squeak_breath', .7]]);
// 272 «Und ausnahmsweise war mir das egal.» Jonas sonríe y la abraza también
shot(389.92, 'S', null, L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, 0, 8, 0); actuar(jonas, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'love' });
  put(lotte, CRX, 1.6, 9.2, PI); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.6, aRz: -.6, aLe: 1.6, aRe: 1.6, lLx: -.6, lRx: -.4, lLk: .9, lRk: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'love', eyes: 'closed' }); lotte.blob.visible = false;
  cm([CRX + 1, 6, 18, CRX, 5, 8.6, 42], [CRX + 1, 5.8, 16.4, CRX, 5, 8.6, 40], L.k); }, [[.1, 'warm_pad', .8]]);
// 273 «Am Abend fuhren die U-Boot-Taxis wieder.» al atardecer, los taxis vuelven a cruzar la ciudad con sus luces
shot(391.66, 'W', null, L => { stadt({ c: V(0, 0, 40) }); renderer.toneMappingExposure = .85; TAXIS.forEach((t, i) => show(t, lerp(-40, 40, L.k) - i * 14, 18 + i * 4, 30 - i * 10, PI / 2)); fishBy(L, V(0, 30, 20), 90, { r: 20 }); cm([0, 22, 100, 0, 22, 10, 50], [4, 22, 96, 4, 22, 10, 48], L.k); }, [[.05, 'sub_zip', .8], [.4, 'evening_pad', .6]]);
// 274 «Familien liefen durch die Glastunnel nach Hause.» familias con niños de la mano caminando por el túnel
shot(393.65, 'S', null, L => { tun({ c: V(0, 0, 70) }); tunWalk(L, 8, 0, { gap: 4.5, expr: 'happy' }); for (let i = 0; i < 3; i++) { const c = KIDS[i + 6]; put(c, -6 + i * 6 + L.lt * 2.2, TY + Math.abs(Math.sin(L.T * 9 + i)) * .1, 68.6, PI / 2); actuar(c, 0, [[0, walkP(L.T, i + 3)]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([16, 6, 72, -2, 4, 69, 46], [17, 6, 72, 0, 4, 69, 44], L.k); }, [[.05, 'footsteps_crowd', .7], [.4, 'kids_laugh', .5]]);
// 275 «Auf dem Fußballplatz rollte wieder ein Ball.» el balón rueda de nuevo, un niño lo persigue
shot(395.58, 'Z', null, L => { stadt({ c: V(120, 0, 10), s: 40 }); show(BALL, 120 + lerp(-8, 6, L.k), .7, 12); BALL.rotation.z = -L.T * 6; const c = put(KIDS[4], 120 + lerp(-12, 2, L.k), Math.abs(Math.sin(L.T * 13)) * .3, 14, PI / 2); actuar(c, 0, [[0, runP(L.T, 1)]], { T: L.T }); cara(c, L.T, { expr: 'joy' });
  cm([120, 4, 30, 120 + lerp(-4, 4, L.k), 2, 12, 42], [120, 4, 28, 120 + lerp(-3, 5, L.k), 2, 12, 40], L.k); }, [[.05, 'kick', .9], [.3, 'kids_cheer', .6]]);
// 276 «Hinter dem Kamm lief die Station Kaltstrom wieder,» la estación iluminada, con la compuerta abierta y luces nuevas
shot(397.39, 'W', null, L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.door.rotation.y = -1.35; CY.door.position.z = 4; CY.PILE.visible = false; SPOT.intensity = 2500; SPOT.position.set(CYX + 95, 60, -250); SPOT.target.position.set(CYX + 95, 10, -290); cm([CYX + 120, 70, -180, CYX + 100, 14, -290, 50], [CYX + 120, 68, -186, CYX + 100, 14, -290, 48], L.k); }, [[.1, 'machine_hum', .8]]);
// 277 «mit einer neuen Crew, die sie Tag und Nacht bewacht.» dos de la tripulación hacen guardia junto a la escotilla con linternas
shot(399.45, 'S', null, L => { cyn({ clear: 1, c: cyp(125, 0, -284) }); for (let i = 0; i < 2; i++) { const c = put(CREW[i + 2], CYX + 126 + i * 3, 0, -280 + i * 4, PI / 2 + .9); actuar(c, 0, [[0, { aRx: 1.4, aRe: .3, headY: Math.sin(L.T + i) * .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([CYX + 140, 8, -268, CYX + 124, 5, -282, 44], [CYX + 139, 8, -270, CYX + 124, 5, -282, 42], L.k); }, [[.1, 'radio_click', .5]]);
// 278 «Die schwarze Flut ist nicht einfach verschwunden.» al fondo del cañón, la cascada negra sigue cayendo
shot(401.70, 'B', null, L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); flow(L.T); cm([CYX + 4, 20, -30, CYX, 40, -166, 56], [CYX + 4, 21, -36, CYX, 41, -166, 54], L.k); }, [[.1, 'deep_rumble', .7]]);
// 279 «Die Oberfläche ist immer noch voller Asche,» arriba: la costa gris, la ceniza sigue cayendo
shot(403.94, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -400) }); cm([SFX - 20, 30, -200, SFX + 10, 40, -460, 50], [SFX - 14, 30, -210, SFX + 10, 40, -460, 48], L.k); }, [[.1, 'wind_howl', .8]]);
// 280 «und die Monster kreisen immer noch über den Wellen und warten auf alles, was schwimmt.» los monstruos dan vueltas, una sombra enorme pasa sobre la cámara
shot(405.95, 'S', null, L => { surf(L.T); MON.forEach((m, i) => { const a = L.T * .35 + i * 2.1; show(m, SFX + Math.cos(a) * 60, 50 + i * 10, -120 + Math.sin(a) * 40, -a, 1.1); m.flap(L.T + i); }); cm([SFX, 4, 30, SFX, 60, -120, 54], [SFX, 4, 26, SFX, 64, -120, 52], L.k); }, [[.1, 'monster_screech_far', .8], [.5, 'waves', .6]]);
// 281 «Wir müssen immer noch unter Wasser leben.» de nuevo abajo: Korallenheim entera, luminosa
shot(409.50, 'R', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); show(ROCHEN, lerp(-30, 10, L.k), 50, 10, PI / 2); ROCHEN.swim(L.T); fishBy(L, V(10, 30, 40), 160, { r: 30 }); tunWalk(L, 8, 2, { gap: 10, expr: 'happy' }); cm([30, 70, 150, 0, 20, -50, 52], [28, 56, 140, 0, 20, -50, 50], L.k); }, [[.1, 'calm_pad', .8]]);
// 282 «Aber wir sind noch da.» Jonas, Lotte y papá saludan desde el túnel
shot(410.81, 'Z', null, L => { tun({ c: V(0, 0, 70) }); for (const [c, x, e] of [[papa, -3, 'happy'], [jonas, 0, 'joy'], [lotte, 2.6, 'joy']]) { put(c, x, TY, 70, 0); actuar(c, L.lt, [[0, 'wave']], { T: L.T + x }); cara(c, L.T + x, { expr: e }); } fishBy(L, V(0, 10, 58), 80, { r: 12 });
  cm([0, 5.4, 82, 0, 4.4, 70, 42], [0, 5.2, 80, 0, 4.4, 70, 40], L.k); }, [[.1, 'warm_pad', .9]]);
// ---- la noche en la ventana ----
// 283 «In der Nacht saßen Lotte und ich an unserem Küchenfenster,» de noche, los dos de rodillas en el banco, mirando fuera (desde dentro)
shot(411.54, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.4, BY, BZ + .5, PI - .1, L, { aLx: .4, aRx: .4 }); cara(jonas, L.T, { expr: 'smile' }); kneel(lotte, HX - 1.4, BY, BZ + .5, PI + .1, L, { aLx: .4, aRx: .4 }); cara(lotte, L.T, { expr: 'smile' });
  cm([HX, 6.6, HZ + 1, HX, 6.6, HZ - 20, 46], [HX, 6.6, HZ - .2, HX, 6.6, HZ - 20, 44], L.k); }, [[.1, 'night_pad', .8]]);
// 284 «und ein Schwarm Leuchtquallen schwebte direkt am Glas vorbei.» desde fuera: las medusas brillantes pasan junto a la ventana; sus caras iluminadas
shot(414.11, 'W', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.4, BY, BZ + .5, PI - .1, L, { aLx: .4, aRx: .4 }); cara(jonas, L.T, { expr: 'gasp' }); kneel(lotte, HX - 1.4, BY, BZ + .5, PI + .1, L, { aLx: 1.6, aRx: .4, aLe: .4 }); cara(lotte, L.T, { expr: 'joy' });
  for (let i = 0; i < 10; i++) { const q = show(QUAL[i], HX - 9 + i * 2 + L.lt * 2, 6 + (i * 7) % 8 + Math.sin(L.T + i) * .5, HZ - 16 - (i % 3) * 2); q.pulse(L.T, i); } cm([HX + 2, 7.6, HZ - 34, HX, 7.4, HZ - 9, 40], [HX + 1.6, 7.6, HZ - 30, HX, 7.4, HZ - 9, 38], L.k); }, [[.1, 'magic_chime', .9]]);
// 285 «„Schau“, flüsterte Lotte.» Lotte toca el cristal con un dedo; una medusa se acerca
shot(416.49, 'S', null, L => { kueche({ night: 1 }); kneel(lotte, HX - .6, BY, BZ + .4, PI, L, { aRx: 2.0, aRe: .2, aRz: .1 }); say(lotte, L, 416.49, 417.0, 'happy'); const q = show(QUAL[0], HX - .8, 7.6 + Math.sin(L.T) * .3, HZ - 14 + L.k * 1.2, 0, 1.4); q.pulse(L.T, 0);
  cm([HX + .4, 6.6, HZ - 24, HX - .6, 6.4, HZ - 9, 32], [HX + .3, 6.6, HZ - 21, HX - .6, 6.4, HZ - 9, 30], L.k); }, [[.1, 'whisper', .7], [.4, 'glass_tap', .6]]);
// 286 «„Sie sagen Danke.“» las medusas se iluminan a la vez, como saludando
shot(417.92, 'Z', null, L => { kueche({ night: 1 }); for (let i = 0; i < 10; i++) { const q = show(QUAL[i], HX - 9 + (i % 5) * 4.5, 5 + Math.floor(i / 5) * 6 + Math.sin(L.T * 2 + i) * .5, HZ - 18 - (i % 2) * 3, 0, 1 + Math.max(0, Math.sin(L.T * 6)) * .15); q.pulse(L.T * 2, i); }
  kneel(lotte, HX - 1.4, BY, BZ + .5, PI, L, {}); kneel(jonas, HX + 1.4, BY, BZ + .5, PI, L, {}); cm([HX, 6.8, HZ + 1.6, HX, 7.6, HZ - 18, 46], [HX, 6.8, HZ + .4, HX, 7.6, HZ - 18, 44], L.k); badge('heart', '', W / 2, H * .14, clamp((L.lt - .1) / .3)); }, [[.1, 'magic_chime', 1]]);
// 287 «„Ich dachte immer, nur Maschinen haben die Antworten“, sagte ich.» Jonas, pensativo, hablando bajito
shot(418.66, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + .8, BY, BZ + .5, PI - .25, L, { aLx: .5, aRx: .5 }); say(jonas, L, 418.66, 420.6, 'neutral'); cm([HX + .8, 6.6, HZ - 22, HX + .8, 6.2, HZ - 9, 30], [HX + .7, 6.6, HZ - 19, HX + .8, 6.2, HZ - 9, 28], L.k); }, [[.1, 'night_pad', .6]]);
// 288 «„Die Maschinen haben ja geholfen“, sagte Lotte.» Lotte se encoge de hombros, sonriendo
shot(421.16, 'S', null, L => { kueche({ night: 1 }); kneel(lotte, HX - .8, BY, BZ + .5, PI + .25, L, GEST.shrug); say(lotte, L, 421.16, 422.5, 'smile'); cm([HX - .8, 6.2, HZ - 21, HX - .8, 5.6, HZ - 9, 30], [HX - .7, 6.2, HZ - 18.6, HX - .8, 5.6, HZ - 9, 28], L.k); }, [[.1, 'giggle', .5]]);
// 289 «„Du hast einfach beides gebraucht.“» Lotte le da un golpecito en el pecho a Jonas
shot(423.20, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.2, BY, BZ + .5, PI - .1, L, {}); cara(jonas, L.T, { expr: 'smile' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI - .4, L, { aRx: 1.2 + Math.max(0, Math.sin(L.lt * 8)) * .2, aRz: -.4, aRe: .2 }); say(lotte, L, 423.2, 424.0, 'happy');
  cm([HX, 6.6, HZ - 22, HX, 6, HZ - 9, 34], [HX, 6.6, HZ - 20, HX, 6, HZ - 9, 32], L.k); }, [[.3, 'tap_chest', .5]]);
// 290 «Sie hatte recht.» Jonas pasa el brazo por los hombros de Lotte; ella apoya la cabeza
shot(424.43, 'B', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1, BY, BZ + .5, PI, L, { aRx: .6, aRz: -.9, aRe: 1.4 }); cara(jonas, L.T, { expr: 'love' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI, L, { headZ: -.25 }); cara(lotte, L.T, { expr: 'relief' });
  cm([HX, 6.4, HZ + 2, HX, 6, HZ - 6, 42], [HX, 6.4, HZ + 1, HX, 6, HZ - 6, 40], L.k); }, [[.1, 'warm_pad', .8]]);
// 291 «Ich dachte immer, das Meer ist nur eine Wand zwischen uns und der Oberfläche.» la ventana: el agua oscura como una pared
shot(425.19, 'S', null, L => { kueche({ night: 1 }); cm([HX, 8, HZ - 4, HX, 8, HZ - 30, 50], [HX, 8, HZ - 6, HX, 8, HZ - 30, 46], L.k); }, [[.1, 'deep_hum', .6]]);
// 292 «Aber da draußen lebt eine ganze Welt.» la cámara atraviesa el cristal: arrecife vivo, tortugas, peces, raya, medusas
shot(428.04, 'Z', null, L => { stadt({ c: V(0, 0, 100) }); renderer.toneMappingExposure = .9; show(ROCHEN, -10 + L.lt * 6, 16, 104, PI / 2); ROCHEN.swim(L.T); for (let i = 0; i < 2; i++) { show(SCHILD[i], 8 - i * 6, 10 + i * 3, 110 - i * 6, -PI / 2); SCHILD[i].swim(L.T); } for (let i = 0; i < 6; i++) { const q = show(QUAL[i], -12 + i * 5, 20 + (i % 3) * 3, 96); q.pulse(L.T, i); }
  fishBy(L, V(0, 12, 110), 180, { r: 18 }); cm([0, 8.6, 136, 0, 12, 90, 50], [0, 10, 126, 0, 13, 90, 52], L.k); }, [[.05, 'whoosh_soft', .5], [.2, 'life_pad', .9]]);
// 293 «Wir haben nicht überlebt, weil einer alles wusste.» la sala de control vacía; la silla de Brandt, el mapa con la grieta
shot(429.53, 'W', null, L => { ctrl({ techs: false }); CR.lights(.5); CR.BIG.draw('k1x', (c, w, h) => karte(c, w, h, { screen: 1, crack: 1, pipe: 1 })); bigCam(L, 4); }, [[.1, 'soft_pad', .7]]);
// 294 «Wir haben überlebt, weil wir endlich einander zugehört haben.» los cinco juntos: papá, Brandt, Mira, Jonas y Lotte sonríen
shot(431.68, 'S', null, L => { ctrl({ techs: false }); for (const [c, x, e] of [[papa, -4.4, 'happy'], [brandt, -2.2, 'smile'], [mira, 0, 'happy'], [jonas, 2.2, 'smile'], [lotte, 4, 'joy']]) { put(c, CRX + x, 0, 8 - Math.abs(x) * .2, -x * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2, headY: Math.sin(L.T * .8 + x) * .2 }]], { T: L.T + x }); cara(c, L.T + x, { expr: e }); }
  cm([CRX, 6, 21, CRX, 4.6, 7.6, 44], [CRX, 5.8, 19, CRX, 4.6, 7.6, 42], L.k); }, [[.1, 'warm_pad', .9]]);
// 295 «Und hier unten ist das wichtiger als alles andere.» la cámara se aleja de la ventana de la cocina iluminada hacia la ciudad bajo el mar
shot(434.30, 'B', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.2, BY, BZ + .5, PI, L, { aRx: .6, aRz: -.9, aRe: 1.4 }); cara(jonas, L.T, { expr: 'love' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI, L, { headZ: -.25 }); cara(lotte, L.T, { expr: 'relief' });
  for (let i = 0; i < 6; i++) { const q = show(QUAL[i], HX - 8 + i * 3.4, 6 + (i % 2) * 5, HZ - 20 - (i % 3) * 3); q.pulse(L.T, i); } cm([HX + 1, 8, HZ - 30, HX, 7.6, HZ - 9, 38], [HX + 10, 26, HZ - 90, HX, 10, HZ - 9, 50], L.k); }, [[.1, 'final_chord', 1]]);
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
// 1: desde fuera, la ventana redonda de la cocina: Jonas y Lotte pegados al cristal, la raya, medusas y peces alrededor. «IN DIESER STADT · LEBEN WIR UNTER WASSER»
// 2: la sala de control: la pantalla gigante en rojo «90 MINUTEN NOTLUFT», Jonas, Lotte y Mira asustados delante. «IN DIESER STADT · NUR 90 MINUTEN LUFT»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); DOF = 0;
  if (v === 0) { kueche(); kneel(jonas, HX + 1.3, BY, BZ + .6, PI, L, { aRx: 2.6, aRz: .4, aRe: .4 }); cara(jonas, T, { expr: 'joy', noBlink: 1 }); kneel(lotte, HX - 1.4, BY, BZ + .6, PI, L, { aLx: 2.0, aLz: -.3, aLe: .2, aRx: 2.0, aRz: .3, aRe: .2 }); cara(lotte, T, { expr: 'joy', noBlink: 1 });
    show(ROCHEN, HX - 6, 18, HZ - 22, PI / 2 + .4); ROCHEN.swim(1.1); for (let i = 0; i < 8; i++) { const q = show(QUAL[i], HX - 8 + (i % 4) * 5.4, 4 + Math.floor(i / 4) * 12 + (i % 2) * 2, HZ - 18 - (i % 3) * 2, 0, 1.1); q.pulse(T, i); }
    cam([HX + .4, 9.4, HZ - 33], [HX, 9.6, HZ - 9], 52); sh(V(HX, 0, HZ - 10), 40);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .155, 72, 'Titan', ['#ffffff', '#dff4ff'], '#04182a', 20, -.02);
    strokeTxt('LEBEN WIR UNTER WASSER', W / 2, H * .222, 92, 'Titan', ['#bff4ff', '#2ad8ff', '#1a6ad8'], '#02102a', 24, .02);
    tagBox('…bis die Luft knapp wird', W / 2, H * .862, 58, '#ffc81a', '#1a1200', -.02);
  } else { use('CR'); tech(.75, 45); sh(crp(0, 0, 0), 50); seatTechs(T, 8, 'shock'); CR.alarm(true, T); CR.BIG.draw('cov90b', (c, w, h) => { ui(c, w, h, null); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .44}px ${FONT}`; c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff3a2a'; c.shadowBlur = 30; c.fillText('90', w / 2, h * .62); c.shadowBlur = 0; c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('MINUTEN NOTLUFT', w / 2, h * .9); }); airPanels(90);
    for (const [c, x, e] of [[lotte, -2.6, 'scared'], [jonas, 0, 'shock'], [mira, 2.6, 'shock']]) { put(c, CRX + x, 0, -13, -x * .08); actuar(c, 0, [[0, c === jonas ? GEST.hands_head : c === lotte ? GEST.hug_self : GEST.shock]], { T }); cara(c, T, { expr: e, noBlink: 1 }); }
    cam([CRX, 13, 8], [CRX, 6.4, -18], 54); TINT = 'rgba(255,0,0,.06)';
    finishCover(T); octx.fillStyle = TINT; octx.fillRect(0, 0, W, H);
    strokeTxt('IN DIESER STADT', W / 2, H * .145, 72, 'Titan', ['#ffffff', '#ffe0e0'], '#2a0000', 20, -.02);
    strokeTxt('NUR 90 MINUTEN LUFT', W / 2, H * .205, 98, 'Titan', ['#ffd0c0', '#ff5a3a', '#d81a1a'], '#2a0000', 26, .02);
    tagBox('…und die schwarze Flut kommt', W / 2, H * .87, 54, '#111111', '#ffffff', .02); } };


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
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); if (MODE !== 'in') { bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; } ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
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
  AIR.update(T, ctr, PART, MODE === 'in' ? .25 : MODE === 'surf' ? .6 : .55); if (RAIN.visible) RAIN.userData.set(ctr, T, { r: 50, h: 60 });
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
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); drawFeed(octx, T); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { jonas, lotte, KO, CY, CR, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
