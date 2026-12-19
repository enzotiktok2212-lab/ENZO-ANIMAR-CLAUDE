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
