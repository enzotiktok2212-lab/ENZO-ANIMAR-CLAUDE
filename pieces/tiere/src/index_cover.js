// FENSTER — «In diesem Dorf darf jedes Kind raus. Nur ich nicht.» Linus mira el pueblo con prismáticos desde la ventana y encuentra a Emil en el Hochsitz.
// Motor de hase (supermuestreo, sombras 4096, cielo con nubes, gestos y suavizado de recursos/) + HDRI de Poly Haven, PBR, sfx grabados y modelos de Blender
// (Hochsitz, granero, maíz, prismáticos). Mundo nuevo: LINDENBACH (dorfwelt.js); reparto nuevo (dorfvolk.js). Subtítulos en Titan One.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs } from './ebwelt.js';
import { cargarPBR, nacht, funkenPool } from './uwelt.js';
import { cargarDorf, dorf, freibad, bolzplatz, fussball, zimmer, flur, feld, fernglas, taschenlampe, dinoMuetze, kuscheltier, spielzeugKiste, SPIELZEUG, FBX, BZX, ZX, KX, FDX } from './dorfwelt.js';
import { makeLinus, makeMama, makeHanna, makeEmil, makeBen, makeMila, makeFoerster, makeBaeuerin, PELO } from './dorfvolk.js';
import { makeVolk, PELOS_EXTRA } from './uvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';
import { loadEnv, cloudLayer, loadPelos, ponPelo } from '../recursos/recursos.js';
import { usarMotor, quitarEstorbos, gesto, ponGesto, reaccionEn, pop, aterrizar, suavizar, movCam, curva, impacto, desenfoqueMov, burstAt, loopFx, resetBursts } from '../recursos/anim.js';
import { antiParpadeo } from '../recursos/estabilidad.js';
usarMotor({ applyPose });
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Sub'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 63.5, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of [...NUBEN.sprites, ...FUNK.S, ...scene.children.filter(o => o.isSprite)]) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
const ENVS = skyEnvs(renderer); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
// cielo propio de noche de verano (azul profundo, horizonte turquesa) y atardecer dorado
SKIES.sommernacht = [[.01, .03, .12], [.04, .1, .3], [.16, .3, .5], [.3, .5, -.6], [.6, .7, 1], .3, [.3, .36, .55], [.08, .1, .18], .14];
SKIES.gold = [[.12, .22, .56], [.62, .52, .62], [1, .72, .42], [.4, .12, -1], [1, .7, .4], .62, [1, .86, .7], [.5, .4, .5], .3];
const SKY = skyDome(); scene.add(SKY);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.castShadow = true; const SMS = +(QS.get('sm') ?? 4096); sun.shadow.mapSize.set(SMS, SMS); sun.shadow.bias = -.0002; sun.shadow.normalBias = .08; sun.shadow.radius = 1.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const LP = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffb060, 0, 60, 1.6); scene.add(l); return l; });
// linternas: focos de verdad + cono de luz visible (aditivo)
const SPOT = Array.from({ length: 4 }, () => { const l = new THREE.SpotLight(0xfff2cc, 0, 70, .34, .55, 1.1); scene.add(l, l.target); return l; });
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF;
// ---------- escenarios ----------
// DORF (x = 0): calle a lo largo de x; casa de Linus en (0, -16) mirando a +z, LA VENTANA arriba en el centro (D.HS.unser.userData.win, local); casa de Hanna (16, 16) mirando a -z.
// FREIBAD (FBX), BOLZPLATZ (BZX), ZIMMER de Linus (ZX, ventana en z = -11), FLUR con la puerta de casa (KX, puerta en z = -10), FELD (FDX: granero, valla con agujero, maizal, Hochsitz).
await cargarPBR(); await cargarDorf();
const D = dorf(scene), FB = freibad(scene), BZ = bolzplatz(scene), ZI = zimmer(scene), FL = flur(scene), FD = feld(scene);
const NUBEN = await cloudLayer({ n: 34, y: 190, r: 650, size: [140, 280] }); scene.add(NUBEN.group);
const SETS = { D: D.g, FB: FB.g, BZ: BZ.g, ZI: ZI.g, FL: FL.g, FD: FD.g };
for (const k in SETS) outline(SETS[k], OS);
for (const k of ['D', 'BZ', 'FD']) SETS[k].traverse(o => { if (!o.isMesh) return; const p = o.geometry.parameters || {}; if (o.geometry.type === 'CylinderGeometry' && p.radiusTop < .5 && p.height > 5) o.userData.estorbo = true; });
const ENV = await loadEnv(renderer, ['german_town_street', 'blaubeuren_night', 'farm_field', 'small_empty_house', 'misty_pines']);
// ---------- reparto ----------
const linus = makeLinus(scene), mama = makeMama(scene), hanna = makeHanna(scene), emil = makeEmil(scene), ben = makeBen(scene), mila = makeMila(scene), foerster = makeFoerster(scene), baeuerin = makeBaeuerin(scene);
kitFace(linus, 'kid'); kitFace(mama, 'girl'); kitFace(hanna, 'girl'); kitFace(emil, 'kid'); kitFace(ben, 'hero'); kitFace(mila, 'girl'); kitFace(foerster, 'mustache'); kitFace(baeuerin, 'girl');
await loadPelos([...new Set([...Object.values(PELO).filter(Boolean), ...PELOS_EXTRA])]);
function pelo(c, id, o = {}) { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; }
pelo(linus, PELO.linus, { tint: 0x6a3a1a }); pelo(mama, PELO.mama, { tint: 0x5a2a14 }); pelo(hanna, PELO.hanna, {}); pelo(ben, PELO.ben, { tint: 0x1a120c }); pelo(mila, PELO.mila, { tint: 0x8a4a1a }); pelo(baeuerin, PELO.baeuerin, { tint: 0xa86a2a });
const EX_ = Array.from({ length: 16 }, (_, i) => { const c = makeVolk(scene, i); kitFace(c, ['plain', 'hero', 'girl', 'mustache', 'girl', 'kid'][i % 6]); pelo(c, PELOS_EXTRA[i % PELOS_EXTRA.length], { scale: 1.05, tint: [null, 0x6a3a1a, null, 0xd8b060, null, 0x2a1a10][i % 6] ?? undefined }); return c; });
const KIDS = Array.from({ length: 6 }, (_, i) => { const c = makeVolk(scene, i + 40, { kid: true }); kitFace(c, ['kid', 'girl', 'kid', 'hero'][i % 4]); pelo(c, PELOS_EXTRA[(i * 3 + 1) % PELOS_EXTRA.length], { scale: 1.05 }); return c; });
const OLD = Array.from({ length: 8 }, (_, i) => { const c = makeVolk(scene, i + 60, { old: true }); kitFace(c, ['mustache', 'girl', 'plain', 'girl'][i % 4]); pelo(c, PELOS_EXTRA[(i * 7 + 2) % PELOS_EXTRA.length], { scale: 1.05, solid: [0xf4f4f6, 0xd8d8dc, 0xe8e8ec][i % 3] }); return c; });
const EX = EX_;
const MAIN = [linus, mama, hanna, emil, ben, mila, foerster, baeuerin];
const POOL = [...MAIN, ...EX, ...KIDS, ...OLD];
POOL.forEach(c => { outline(c.root, OC); c.root.userData.castRoot = true; c.face.scale.set(1.02, 1, 1.02); });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
function G_(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
const FERN = P_(fernglas()), FERN2 = P_(fernglas()), BALL = P_(fussball()), DINO = P_(dinoMuetze()), KUSCHEL = P_(kuscheltier()), KISTE = P_(spielzeugKiste()), TOYS = SPIELZEUG().map(P_);
const LAMPE = Array.from({ length: 8 }, () => P_(taschenlampe()));
const FOTO = P_(new THREE.Group()); { box(1.5, 1.9, .06, mat(0xffffff, { roughness: .6 }), .02, FOTO, 0, 0, 0); const t = textPlane(1.3, 1.3, 160, 160, (c, w, h) => { c.fillStyle = '#9fd0f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#3aa84a'; c.fillRect(0, h * .75, w, h * .25); c.fillStyle = '#3aa84a'; c.beginPath(); c.roundRect(w * .3, h * .45, w * .4, h * .4, 12); c.fill(); c.fillStyle = '#fadcc4'; c.fillRect(w * .36, h * .2, w * .28, h * .26); c.fillStyle = '#1a1a1a'; c.fillRect(w * .42, h * .28, 8, 10); c.fillRect(w * .56, h * .28, 8, 10); c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(w * .5, h * .06); c.lineTo(w * .58, h * .2); c.lineTo(w * .42, h * .2); c.fill(); }, .02); t.position.set(0, .15, .04); FOTO.add(t); }
const BIKES = [0xd8323a, 0x2ab8b8, 0xffd23f].map(c => P_(bikeP(c)));
function bikeP(c) { const g = new THREE.Group(); const fm = mat(c, { roughness: .35, metalness: .3 }), tm = mat(0x1a1a1a, { roughness: .8 });
  for (const z of [-1.5, 1.5]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.95, .12, 8, 28), tm); w.position.set(0, .95, z); w.rotation.y = PI / 2; g.add(w); const hub = cyl(.12, .12, .3, mat(0xc8c8c8, { metalness: .9 }), 8, g, 0, .95, z); hub.rotation.z = PI / 2; }
  const bar = (a, b) => { const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)); const m = cyl(.08, .08, v.length(), fm, 6, g, 0, 0, 0); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize()); };
  bar([0, .95, -1.5], [0, 1.0, 0]); bar([0, 1.0, 0], [0, 2.1, -.3]); bar([0, 2.1, -.3], [0, 2.2, 1.1]); bar([0, 1.0, 0], [0, 2.2, 1.1]); bar([0, .95, 1.5], [0, 2.7, 1.2]); bar([0, .95, -1.5], [0, 2.1, -.3]);
  box(.5, .14, .9, mat(0x1a1a1a), .05, g, 0, 2.35, -.4); const hb = cyl(.06, .06, 1.6, mat(0xc8c8c8, { metalness: .9 }), 6, g, 0, 2.8, 1.2); hb.rotation.z = PI / 2; for (const s of [-1, 1]) cyl(.09, .09, .35, mat(0x1a1a1a), 6, g, s * .8, 2.8, 1.2).rotation.z = PI / 2;
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
const BEAMT = canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,246,210,.55)'); g.addColorStop(1, 'rgba(255,246,210,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const BEAMS = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 24, 1, true), new THREE.MeshBasicMaterial({ map: BEAMT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); m.geometry.translate(0, -.5, 0); m.geometry.rotateX(-PI / 2); m.userData.noOutline = true; return P_(m); });
// haz de linterna: i (0–7 cono, 0–3 también foco), desde p hacia q; largo y ancho
function beam(i, p, q, o = {}) { const b = BEAMS[i]; b.visible = true; b.position.copy(p); b.lookAt(q); const L_ = o.len ?? p.distanceTo(q), r = Math.tan(o.ang ?? .3) * L_; b.scale.set(r, r, L_); b.material.opacity = o.a ?? .8; b.rotateY(PI); b.rotateY(PI);
  if (i < 4 && o.light !== false) { const l = SPOT[i]; l.position.copy(p); l.target.position.copy(q); l.intensity = o.k ?? 260; l.angle = o.ang ?? .3; } }
const ZZZ = [];
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xf4ecdc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const FUNK = funkenPool(scene, 120);
// ---------- ambiente ----------
const AIR = aire(scene, 300);
let MODE = 'day';
function setSky(k, sunI = 3) { applySky(SKY.material, k); const s = SKIES[k]; SUND.set(...s[3]).normalize(); sun.color.setRGB(...s[4]); sun.intensity = sunI; scene.fog.color.setRGB(...s[2]); }
function day(env = 'german_town_street') { MODE = 'day'; setSky('day', 3.1); nacht(false, scene); if (HQ) { scene.environment = ENV[env]; scene.environmentIntensity = .45; }
  renderer.toneMappingExposure = 1.0; hemi.intensity = .75; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.72, .6, .44); rim.intensity = 1.2; rim.color.setRGB(1, .94, .84); scene.fog.density = .0011; bloom.strength = .12; bloom.threshold = .95; FILL.intensity = 0; NUBEN.group.visible = true; for (const sp of NUBEN.sprites) sp.material.color.setHex(0xffffff); }
function gold() { day(); MODE = 'day'; setSky('gold', 2.6); hemi.color.setRGB(.95, .78, .7); hemi.groundColor.setRGB(.7, .5, .4); rim.color.setRGB(1, .6, .35); bloom.strength = .2; bloom.threshold = .88; for (const sp of NUBEN.sprites) sp.material.color.setHex(0xffd8c0); }
// noche de verano: farolas y ventanas encendidas, luna y estrellas; el relleno cálido viene de la farola más cercana
function night(fill = 6) { MODE = 'night'; setSky('sommernacht', .22); nacht(true, scene); if (HQ) { scene.environment = ENV.blaubeuren_night; scene.environmentIntensity = .06; }
  renderer.toneMappingExposure = .82; hemi.intensity = .16; hemi.color.setRGB(.45, .58, 1); hemi.groundColor.setRGB(.22, .18, .16); rim.intensity = .5; rim.color.setRGB(.7, .82, 1);
  scene.fog.density = .0016; scene.fog.color.setRGB(.08, .12, .24); bloom.strength = .34; bloom.threshold = .72; FILL.intensity = fill; FILL.color.setRGB(1, .84, .62); NUBEN.group.visible = true; for (const sp of NUBEN.sprites) sp.material.color.setHex(0x4a5a8a); }
function inside(h = 1.0, fill = 40, env = 'small_empty_house') { MODE = 'in'; setSky('day', 0); nacht(false, scene); if (HQ) { scene.environment = ENV[env]; scene.environmentIntensity = .4; } renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .5; bloom.strength = .16; bloom.threshold = .9; scene.fog.density = .0001; FILL.intensity = fill; NUBEN.group.visible = false; }
const HIDDEN = [];
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.blob.scale.setScalar(1); c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  FUNK.hide(); CAMFREE = 0; D.HS.unser.userData.mullion.visible = true; D.HS.unser.userData.door.rotation.y = 0; D.HS.hanna.userData.door.rotation.y = 0; FL.door.rotation.y = 0; FD.LOOSE.forEach(p => p.rotation.x = p.rotation.z = 0); if (D.HS.unser.userData.roomLight) D.HS.unser.userData.roomLight.intensity = 18;
  SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; resetBursts(scene);
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0; for (const l of SPOT) l.intensity = 0; FILL.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .34; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.16); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .3; day(); }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { if (p.length === 7) { fov = p[6]; t = p.slice(3, 6); p = p.slice(0, 3); } CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
const hp = ch => { ch.root.updateMatrixWorld(true); return ch.head.getWorldPosition(V(0, 0, 0)); };
const wpos = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .45 + dy, h.z + fz * d - fx * side], [h.x, h.y - .4, h.z], fov); }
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
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1, sd = i ? -.62 : .62; SWEAT[i].visible = true; SWEAT[i].position.set(h.x + (fz * sd + fx * .55) * s, h.y + (1.15 - k * .7) * s, h.z + (-fx * sd + fz * .55) * s); SWEAT[i].scale.set(.6 * s, .9 * s, .6 * s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// ---------- gente ----------
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || EX).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdBox(L, x0, x1, z0, z1, n, seed = 1, o = {}) { POST.push(() => { const list = (o.list || EX).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { x = lerp(x0, x1, (i + r()) / list.length); z = lerp(z0, z1, r()); tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4)); placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = typeof o.ry === 'function' ? o.ry(i) : o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); if (o.nein != null) nein(c, typeof o.nein === 'function' ? o.nein(i) : o.nein, o.neinK ?? 1, { small: true });
  const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'shock' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'nod') { actuar(c, 0, [[0, { headX: .25 + Math.sin(L.T * 8 + i) * .2, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth || 'o' }); }
  else if (m === 'dance') { const j = Math.sin(L.T * 8 + i); c.root.position.y = (o.y ?? 0) + Math.abs(j) * .3; actuar(c, 0, [[0, { aLx: 1.6 + j * .8, aRx: 1.6 - j * .8, aLz: .6, aRz: .6, aLe: .9, aRe: .9, twist: j * .4, lLx: Math.max(0, j) * .6, lRx: Math.max(0, -j) * .6, headZ: j * .15 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'scared') { actuar(c, 0, [[0, 'cower']], { T: L.T }); cara(c, T, { expr: 'scared', mouth: 'grimace' }); }
  else if (m === 'look') { actuar(c, 0, [[0, { headX: -.15, aLx: .2, aRx: .2, headY: Math.sin(L.T * .7 + i) * .15 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: o.mouth || (i % 3 ? 'smile' : 'o') }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
function lp(i, x, y, z, k = 40, col = 0xffb060, d = 60) { const l = LP[i]; l.position.set(x, y, z); l.intensity = k; l.color.setHex(col); l.distance = d; }
// oculta el mobiliario de la calle cerca de un punto (farolas, árboles, bancos) si estorban
function clearNear(set, x, z, r) { for (const o of set.children) { const p = o.position; if (o.isGroup && Math.hypot(p.x - x, p.z - z) < r && o.visible && !o.userData.H) { o.visible = false; HIDDEN.push(o); } } }

// ---------- capa 2D ----------
const BAD_ = []; const badge = (kind, text, x, y, k, a = 1, sc = 1) => BAD_.push({ kind, text, x, y, s: spring(clamp(k) * 1.6) * sc, a, on: k > 0 });
const badge3 = (kind, text, w3, k, sc = 1) => BAD_.push({ kind, text, w3, s: spring(clamp(k) * 1.6) * sc, a: 1, on: k > 0 });
const bubble = (ch, text, k, dy = 2.4) => BAD_.push({ kind: 'bubble', text, w3: hp(ch).add(V(0, dy * (ch.spec.scale || 1) + .6, 0)), s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
// contador NEIN sobre la cabeza: n (0–10). o.gold (guarda su Nein), o.small (extras), o.k0 (pop de cambio)
function nein(ch, n, k = 1, o = {}) { const s = ch.spec.scale || 1; const top = 2.3; BAD_.push({ kind: 'nein', text: String(n), w3: hp(ch).add(V(0, top * s + .4, 0)), s: spring(clamp(k) * 1.6) * (o.small ? .62 : 1) * (o.sc ?? 1) * (1 + (o.hit ?? 0) * .35), a: 1, on: k > 0, gold: o.gold, uhr: false }); }
// cuenta en directo: muestra «from» hasta tChange (tiempo local) y luego «to» con un golpe
function neinTo(ch, from, to, L, tChange, o = {}) { const after = L.lt >= tChange; const h = after ? Math.exp(-(L.lt - tChange) * 7) : 0; nein(ch, after ? to : from, 1, { ...o, hit: h }); }
function drawBadge(b) {
  if (!b.on) return; if (b.w3) { const [x, y, z] = proj(b.w3); if (z >= 1) return; if (x < -60 || x > W + 60) return; b.x = clamp(x, 150, W - 150); b.y = clamp(y, 130, H * .64); } if (b.s <= .01 || b.a <= 0) return;
  const c = octx; c.save(); c.globalAlpha = b.a; c.translate(b.x, b.y); c.scale(b.s * U, b.s * U); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (b.kind === 'nein') { const n = +b.text, zero = n === 0; const bg = zero ? '#5a5a62' : b.gold ? '#f0b020' : b.uhr ? '#7a1a5a' : '#d8203a', ed = zero ? '#2a2a30' : b.gold ? '#6a4400' : '#3a0610';
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(-104, -42, 216, 92, 30); c.fill(); c.fillStyle = bg; c.strokeStyle = ed; c.lineWidth = 8; c.beginPath(); c.roundRect(-110, -48, 220, 92, 30); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = `700 34px ${FONT}`; c.fillText('NEIN', -42, 0); c.font = `700 62px ${FONT}`; c.lineWidth = 10; c.strokeStyle = ed; c.strokeText(b.text, 58, 2); c.fillStyle = b.gold ? '#fffbe0' : '#fff'; c.fillText(b.text, 58, 2);
    c.beginPath(); c.moveTo(-14, 44); c.lineTo(14, 44); c.lineTo(0, 64); c.closePath(); c.fillStyle = bg; c.fill(); c.restore(); return; }
  if (['big', 'red', 'num', 'green', 'gold', 'cyan'].includes(b.kind)) { c.font = `700 ${b.kind === 'num' ? 74 : 92}px ${FONT}`; const tw = c.measureText(b.text).width; if (tw > 600) { const k = 600 / tw; c.scale(k, k); }
    c.lineWidth = 22; c.strokeStyle = b.kind === 'red' ? '#4a0008' : b.kind === 'green' ? '#04300e' : b.kind === 'gold' ? '#3a2400' : b.kind === 'cyan' ? '#03283a' : '#0e1226'; c.strokeText(b.text, 0, 0); const g = c.createLinearGradient(0, -50, 0, 50);
    if (b.kind === 'red') { g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, '#d6202f'); } else if (b.kind === 'green') { g.addColorStop(0, '#8aff9a'); g.addColorStop(1, '#1ab84a'); } else if (b.kind === 'gold') { g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#f0a820'); } else if (b.kind === 'cyan') { g.addColorStop(0, '#d8ffff'); g.addColorStop(1, '#2ad8f0'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe07a'); } c.fillStyle = g; c.fillText(b.text, 0, 0); }
  else if (b.kind === 'tag') { c.font = `700 50px ${FONT}`; const w = c.measureText(b.text).width + 60; c.fillStyle = '#0e1226'; c.beginPath(); c.roundRect(-w / 2, -40, w, 80, 40); c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffd23f'; c.stroke(); c.fillStyle = '#fff'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'bubble') { c.font = `700 42px ${FONT}`; let ls = [b.text]; if (c.measureText(b.text).width > 640) { const ws = b.text.split(' '); let best = null; for (let i = 1; i < ws.length; i++) { const l = [ws.slice(0, i).join(' '), ws.slice(i).join(' ')], m = Math.max(...l.map(t => c.measureText(t).width)); if (!best || m < best[0]) best = [m, l]; } ls = best[1]; }
    const w = Math.max(160, Math.max(...ls.map(t => c.measureText(t).width)) + 60), hh = 44 + (ls.length - 1) * 25, T = c.getTransform(), sx = T.a || 1; let dx = 0; const L0 = T.e - sx * w / 2, R0 = T.e + sx * w / 2; if (L0 < 24) dx = (24 - L0) / sx; else if (R0 > W - 24) dx = (W - 24 - R0) / sx;
    c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.beginPath(); c.roundRect(dx - w / 2, -hh - (hh - 44), w, hh * 2, 36); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18, 42); c.lineTo(10, 42); c.lineTo(-24, 78); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#1a1a1a'; ls.forEach((t, i) => c.fillText(t, dx, 3 + (i - (ls.length - 1) / 2) * 50 - (hh - 44))); }
  else if (b.kind === 'q') { c.font = `700 120px ${FONT}`; c.lineWidth = 18; c.strokeStyle = '#0e1226'; c.strokeText(b.text || '?', 0, 0); c.fillStyle = '#ffd23f'; c.fillText(b.text || '?', 0, 0); }
  else if (b.kind === 'heart') { c.fillStyle = '#ff3a5a'; c.strokeStyle = '#4a0010'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.stroke(); }
  else if (b.kind === 'x') { c.strokeStyle = '#d8203a'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-90, -90); c.lineTo(90, 90); c.moveTo(90, -90); c.lineTo(-90, 90); c.stroke(); }
  c.restore(); }
const KEY = /^(Dorf|Kind|raus|nicht|HUSS|Linus|Mama|Tür|Freunde|Rad|Freibad|Bolzplatz|Fenster|Nase|platt|Nein|Zimmer|Trotzdem|Fernglas|Tag|Weg|Loch|Zaun|Fenster-Linus|Abends|Emil|weg|Bruder|Hanna|Taschenlampen|keiner|wusste|Scheune|kriechen|Hochsitz|Waldrand|angebettelt|allerersten|Ja|rannte|Maisfeld|kannte|eingeschlafen|niemand|Winkel|endlich|Laternen|Hause)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `400 ${size}px Sub`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .3; const FX2D = [];
// ---------- ayudas de esta pieza (fenster) ----------
const dorf_ = (n = false, env) => { if (n) night(); else day(env); use('D'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const frage = (L, txt, t0 = 0, c = linus, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
const funk = (L, p, t0 = 0) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray ? p.toArray() : p, { size: 1.4 }); };
// la casa de Linus: LA VENTANA (mundo), su puerta y la de Hanna
const UH = () => D.HS.unser, WIN = () => wpos(UH()).add(UH().userData.win), UDOOR = () => wpos(UH()).add(UH().userData.doorPos);
const openDoor = (d, k) => { d.rotation.y = lerp(0, -1.9, easeOut(clamp(k))); };
// Linus detrás de la ventana (en el hueco del cuarto, de cintura para arriba)
function enVentana(c, L, o = {}) { const w = WIN(); put(c, w.x + (o.dx ?? 0), w.y - 3.25 * (c.spec.scale || 1) + (o.dy ?? .3), w.z - (o.back ?? 1.1), o.ry ?? 0); c.blob.visible = false; UH().userData.mullion.visible = false; return c; }
// correr / ir en bici en línea recta (dirección ry), fase continua
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
function radeln(c, L, b, x, z, ry, v = 10, i = 0, o = {}) { const d = v * L.lt, px = x + Math.sin(ry) * d, pz = z + Math.cos(ry) * d, bs = .78; show(b, px, 0, pz, ry, bs); b.rotation.z = Math.sin(L.T * 2 + i) * .03;
  const s = c.spec.scale || 1; put(c, px - Math.sin(ry) * .35, sitY(c, 2.35 * bs + .05), pz - Math.cos(ry) * .35, ry); const p = L.T * 9 + i;
  act(c, L, [[0, { lLx: 1.15 + Math.sin(p) * .45, lRx: 1.15 - Math.sin(p) * .45, lLk: 1.2 - Math.sin(p) * .5, lRk: 1.2 + Math.sin(p) * .5, aLx: 1.25, aRx: 1.25, aLe: .35, aRe: .35, aLz: -.12, aRz: -.12, lean: .22, headX: -.12 }]]); c.blob.visible = false;
  cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
// gesto del meme «HUSS»: dedo en los labios, ojos entornados, inclinado hacia la cámara; golpes de zoom en cada HUSS (tiempos locales)
function huss(c, L, hits) { act(c, L, [[0, { aRx: 1.85, aRe: 2.4, aRz: -.75, lean: .1, headX: .04, aLx: .1, aLz: .15 }]]); cara(c, L.T, { eyes: 'squint', mouth: 'o', expr: 'smug', noBlink: true });
  let n = 0; for (const h of hits) if (L.lt >= h) n++; const kh = n ? Math.exp(-(L.lt - hits[n - 1]) * 9) : 0; for (let i = 0; i < n; i++) badge('red', 'HUSS!', W / 2 + (i - 1) * 250 * U, H * (.2 + (i % 2) * .05), (L.lt - hits[i]) / .25, 1, .7); return { n, kh }; }
// prismáticos: máscara 2D de dos círculos
const PRC = document.createElement('canvas'); PRC.width = W; PRC.height = H; const PRX = PRC.getContext('2d');
function prisma(L, k = 1) { FX2D.push(c => { const x = PRX; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#05070c'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out'; const r = W * .36 * (.85 + .15 * k);
  for (const cx of [W * .3, W * .7]) { const g = x.createRadialGradient(cx, H * .43, r * .8, cx, H * .43, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, H * .43, r, 0, PI * 2); x.fill(); }
  c.drawImage(PRC, 0, 0); c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(W * .5 - 30, H * .43); c.lineTo(W * .5 + 30, H * .43); c.moveTo(W * .5, H * .43 - 30); c.lineTo(W * .5, H * .43 + 30); c.stroke(); c.restore(); }); }
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
// Fernglas en las manos, delante de los ojos (k = 1) o en el pecho (k = 0)
function mitFernglas(c, L, k = 1) { const f = attach(FERN, c.aR.hand, [.75, -.55, .45], [0, 0, 0], .9); act(c, L, [[0, { aRx: lerp(1.0, 2.25, k), aRe: lerp(1.1, 2.1, k), aRz: lerp(-.25, -.55, k), aLx: lerp(1.0, 2.25, k), aLe: lerp(1.1, 2.1, k), aLz: lerp(.25, .55, k), headX: -.05 }]]); return f; }
// noche con luna
const mond = (k = 40) => { lp(3, camera.position.x - 30, 60, camera.position.z - 40, k, 0x9ab8ff, 200); };
// zzz de Emil
function zzz(c, L) { const h = hp(c); for (let i = 0; i < 3; i++) { const k = (L.lt * .9 + i / 3) % 1; badge3('q', 'z', h.clone().add(V(.8 + k * 1.2, 1.4 + k * 2.4, 0)), 1, .35 + k * .3); } }
const doorW = h => { h.updateMatrixWorld(true); return h.localToWorld(h.userData.doorPos.clone()); };
// salpicadura: gotas que salen en abanico y caen
const DROPS = Array.from({ length: 36 }, () => P_(sphere(.22, mat(0xd8f4ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 8, 6)));
function splash(L, p, t0, s = 1) { const t = L.lt - t0; if (t < 0 || t > 1.1) return; DROPS.forEach((d, i) => { const r = RNG(i * 3 + 1), a = r() * 6.283, v = (2 + r() * 4) * s, vy = (7 + r() * 7) * s; d.visible = true; d.position.set(p.x + Math.cos(a) * v * t, p.y + vy * t - 14 * t * t, p.z + Math.sin(a) * v * t); d.scale.setScalar((.6 + r() * .8) * s); }); }
// rayas de velocidad (2D)
function rayos(L, k = 1) { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2 + r() * .05, r0 = 320 + r() * 200, r1 = r0 + 240 + r() * 460; c.strokeStyle = `rgba(255,255,255,${(.2 + r() * .3) * k})`; c.lineWidth = 4 + r() * 8; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
// caminos que se dibujan (discos amarillos en el suelo)
const PATHD = Array.from({ length: 70 }, () => { const m = cyl(.55, .55, .08, mat(0xffd23f, { emissive: 0xffb020, emissiveIntensity: .8, roughness: .4 }), 12, scene, 0, 0, 0); m.userData.noOutline = true; return P_(m); });
function camino(L, pts, k, from = 0, step = 2.2) { let n = from; for (let s = 0; s < pts.length - 1; s++) { const a = pts[s], b = pts[s + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d < len && n < PATHD.length; d += step) { const q = (n - from) / 34; if (q > k) return n; PATHD[n].visible = true; PATHD[n].position.set(lerp(a[0], b[0], d / len), .2, lerp(a[1], b[1], d / len)); PATHD[n].scale.setScalar(1); n++; } } return n; }
// anillo rojo 2D alrededor de un punto del mundo
function anillo(p, k, r = 120) { FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.strokeStyle = '#ff2a3a'; c.lineWidth = 14; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 10; c.beginPath(); c.arc(x, y, r * U, -PI / 2, -PI / 2 + PI * 2 * clamp(k)); c.stroke(); c.restore(); }); }
// linterna en la mano derecha (brazo al frente), con su haz hacia delante (i: índice de haz)
function conLampe(c, L, i, o = {}) { const lam = attach(LAMPE[i], c.aR.hand, [0, -.75, .25], [-PI / 2 + .2, 0, 0], 1.1); c.root.updateMatrixWorld(true); const p = wpos(lam), a = c.root.rotation.y + (o.yaw ?? 0) + Math.sin(L.T * 1.7 + i * 2) * (o.sweep ?? .25);
  const q = p.clone().add(V(Math.sin(a) * 14, -(o.down ?? 3.5), Math.cos(a) * 14)); beam(i, p, q, { ang: .2, a: o.a ?? .38, k: o.k ?? 220, len: 15, light: i < 4 }); return lam; }
// el Hochsitz (mundo) y su plataforma
const HSW = () => V(FDX + FD.HS.x, 0, FD.HS.z);
const gatear = (c, L, x, z, ry, v = 1.2, i = 0) => { const d = v * L.lt; put(c, x + Math.sin(ry) * d, -.55 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); const p = Math.sin(L.T * 8 + i); act(c, L, [[0, { crouch: .55, lean: 1.15, aLx: 1.5 + p * .3, aRx: 1.5 - p * .3, aLe: .2, aRe: .2, lLx: 1.1 - p * .3, lRx: 1.1 + p * .3, lLk: 1.7, lRk: 1.7, headX: -.6 }]]); return c; };
const recuerdo = () => { grade.uniforms.sepia.value = .85; grade.uniforms.vig.value = .5; };
const HOLEW = () => V(FDX + FD.HOLE, 0, -18);
const HSB = (dx = 0) => { FD.HO.updateMatrixWorld(true); return FD.HO.localToWorld(V(dx, 0, -1.8)); }, SEAT = 8.73, HRY = -.2;
// ---------- a: gancho, Linus y Mama, los amigos, la nariz en el cristal, «Darf ich raus?» (0 – 18,26 s) ----------
// 1 «In diesem Dorf darf jedes»: GANCHO. Calle del pueblo: Ben y Mila pasan a toda velocidad en bici hacia la cámara, niños corriendo detrás con un balón
shot(0, 'Z', 'hook', L => { dorf_(); const b = radeln(ben, L, BIKES[0], -16, 1.6, PI / 2, 11, 0, { mouth: 'laugh' }); radeln(mila, L, BIKES[1], -21, -1.4, PI / 2, 11, 2);
  corre(KIDS[0], L, -26, 3, PI / 2, 9, 1); corre(KIDS[1], L, -29, -.5, PI / 2, 9, 3); corre(KIDS[2], L, -31, 2, PI / 2, 9, 5); show(BALL, -22 + L.lt * 9, .7 + Math.abs(Math.sin(L.T * 8)) * 1.2, .5).rotation.z = -L.T * 9;
  const px = b.root.position.x, e = easeOut(L.k); cam([px + lerp(9, 6, e), lerp(2.6, 3.2, e), lerp(9, 7, e)], [px - 1, 2.4, .6], 50); },
  [[0, 'bell_far', .8], [.1, 'wheels', .7], [.5, 'kids_laugh', .6]]);
// 2 «Kind raus»: la puerta de Hanna se abre de golpe y sale de un salto, brazos arriba
shot(.98, 'W', null, L => { dorf_(); const d = doorW(D.HS.hanna); openDoor(D.HS.hanna.userData.door, kk(L, 0, .2)); const k = easeOut(kk(L, .08, .5));
  const h = put(hanna, d.x, Math.sin(clamp(k) * PI) * .9, d.z - .4 - k * 4.2, PI); act(h, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: -.6, lLk: 1.2 }], [.5, { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4 }]]); laughF(h, L.T);
  NB('RAUS!', L, .2, 'gold', .2, 1.1); const e = easeInOut(L.k); cam([d.x + lerp(4, 2.5, e), lerp(3, 3.6, e), d.z - lerp(11, 9.5, e)], [d.x, 2.6, d.z - 2.5], 46); },
  [[0, 'door_open', .8], [.15, 'jump', .6], [.4, 'cheer', .5]]);
// 3 «raus»: la plaza de la fuente: un grupo de niños cruza corriendo y riendo
shot(1.70, 'S', null, L => { dorf_(); [0, 1, 2, 3, 4].forEach(i => corre(KIDS[i % 6], L, -10 - i * 2.4, 3.5 - (i % 3) * 2.4, PI / 2 + .1, 10, i)); corre(hanna, L, -4, 1, PI / 2, 10, 7);
  const px = -6 + L.lt * 10; cam([px + 6, 2.2, -5], [px - 1, 2.6, 2.4], 54); },
  [[0, 'run_cobble', .7], [.2, 'kids_laugh', .5]]);
// 4 «Nur ich nicht.»: zoom lento a LA VENTANA: Linus detrás del cristal, triste, una mano en el cristal
shot(2.29, 'I', 'slow', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); act(c, L, [[0, { aRx: 1.9, aRe: 1.2, aRz: -.1, headX: .12 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  crowdBox(L, -14, 10, 1, 3, 3, 4, { list: KIDS.slice(3), mode: 'run', ry: PI / 2 });
  NB('NUR ICH NICHT', L, .2, 'red', .17, .8); const e = easeIn(L.k); cam([w.x + lerp(3, 1, e), lerp(4.4, w.y - .2, e), w.z + lerp(16, 6.2, e)], [w.x, w.y - .5, w.z], 46); },
  [[.2, 'sad_tone', .7]]);
// 5 «HUSS! HUSS! HUSS!»: en su cuarto, Linus hace el gesto del meme (dedo en los labios); tres golpes de zoom
shot(3.20, 'C', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX, 0, -4, 0); const { n, kh } = huss(c, L, [.04, .42, .78]); rayos(L, kh);
  onFace(c, [7.5, 6.4, 5.4, 4.6][n], 0, 0, 40); camera.fov *= 1 - kh * .12; },
  [[.04, 'chist', 1], [.42, 'chist', 1], [.78, 'chist', 1]]);
// 6 «Ich heiße Linus»: Linus saluda en su cuarto (la ventana detrás); cartel LINUS
shot(4.38, 'R', null, L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 1, 0, -5, -.15); act(c, L, [[0, 'wave']]); talk(c, L.T, 4.38, 5.66, 'happy');
  tag(c, 'LINUS', kk(L, .3, .7) * 1.4); const e = easeInOut(L.k); cam([ZX + lerp(4, 2, e), lerp(4.6, 4.2, e), lerp(5, 3.4, e)], [ZX + 1, 3.6, -5], 46); },
  [[.3, 'pop', .7]]);
// 7 «und meine Mama»: el pasillo: Mama delante de la puerta de casa, brazos cruzados, cara seria; cartel MAMA
shot(5.66, 'W', null, L => { inside(1, 30); use('FL'); const m = put(mama, KX, 0, -7.4, 0); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'angry', mouth: 'flat' });
  tag(m, 'MAMA', kk(L, .1, .5) * 1.4); const e = easeOut(L.k); cam([KX + lerp(-3, -1.5, e), lerp(4.6, 4.8, e), lerp(4, 2.4, e)], [KX, 4.2, -7.4], 46); },
  [[0, 'steps', .5], [.15, 'pop', .6]]);
// 8 «lässt mich keinen Schritt»: Linus va de puntillas a la puerta… y la mano de Mama lo para en seco: 0 SCHRITTE
shot(6.66, 'F', 'punch', L => { inside(1, 30); use('FL'); const m = put(mama, KX + .6, 0, -7.6, -.5); act(m, L, [[0, 'cross'], [.25, { aRx: 1.6, aRz: -.3, aRe: .1, lean: .05 }]]); cara(m, L.T, { expr: 'angry', mouth: 'grimace' });
  const k = easeOut(kk(L, 0, .3)); const c = put(linus, KX - 2.2 + k * .6, 0, -3.6 - k * 1.4, PI - .5); act(c, L, [[0, 'sneak'], [.3, { lean: -.15, aLx: .6, aRx: .6, aLz: .6, aRz: .6 }]]); cara(c, L.T, { expr: at(L, .3) ? 'shock' : 'sus', mouth: at(L, .3) ? 'o' : 'flat' });
  NB('0 SCHRITTE', L, .3, 'red', .2, .95); cam([KX - 4.5, 4.6, -9.2], [KX - 1.2, 3, -4.4], 50); },
  [[.05, 'steps', .4], [.3, 'freeze', .8]]);
// 9 «vor die Tür»: primer plano de la puerta: la mano de Mama echa la llave; TÜR ZU
shot(7.55, 'C', null, L => { inside(1, 30); use('FL'); const m = put(mama, KX + 1.2, 0, -8.4, -1.3); act(m, L, [[0, { aRx: 1.5, aRz: -.1, aRe: .4, headY: -.3 }], [.35, { aRx: 1.5, aRz: -.1, aRe: .4, aRy: .8, headY: -.3 }]]); cara(m, L.T, { expr: 'determined', mouth: 'flat' });
  const c = put(linus, KX - 2.4, 0, -3.2, PI - .6); act(c, L, [[0, 'slump']]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  NB('TÜR ZU', L, .35, 'red', .2, .9); const e = easeInOut(L.k); cam([KX + lerp(7, 6.4, e), 4.6, lerp(-.6, -1.6, e)], [KX - .4, 3.4, -7.4], 50); },
  [[.35, 'cerrojo', 1], [.4, 'keys', .6]]);
// 10 «Meine Freunde fahren mit dem Rad»: Ben, Mila y Hanna en bici por la calle; la cámara viaja con ellos
shot(8.51, 'W', null, L => { dorf_(); radeln(ben, L, BIKES[0], -14, -1.6, PI / 2, 9, 0); radeln(mila, L, BIKES[1], -19, 1.4, PI / 2, 9, 2); const h = radeln(hanna, L, BIKES[2], -11, 2.6, PI / 2, 9, 4);
  tag(ben, 'MEINE FREUNDE', kk(L, .1, .5) * 1.3, 3.4); const px = -14 + L.lt * 9; cam([px + 1.4, 3.4, 8], [px - 1.4, 2.4, .6], 56); },
  [[0, 'bell_far', .8], [.1, 'wheels', .7]]);
// 11 «zum Freibad»: el Freibad: Ben salta en bomba al agua; salpicadura; niños en el agua aplauden
shot(9.63, 'Z', null, L => { day(); use('FB'); const t = clamp((L.lt - .1) / .6), x0 = FBX - 9, z0 = 13.4; const c = put(ben, x0, t > 0 ? 5.2 * t * (1 - t) * 1.3 - (t > .8 ? (t - .8) * 9 : 0) : .4, z0 - t * 4.5, PI);
  act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4 }], [.3, { lLx: 1.8, lRx: 1.8, lLk: 2.2, lRk: 2.2, aLx: .9, aRx: .9, aLe: 2, aRe: 2, crouch: .1 }]]); laughF(c, L.T); if (t >= 1) c.root.visible = false;
  splash(L, V(x0, -.2, z0 - 4.5), .7, 1.1); [3, 4].forEach((i, j) => { const k = put(KIDS[i], FBX + 1 + j * 4, -2.6, 6 - j * 2, PI + .5 - j); act(k, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6 }]]); laughF(k, L.T); k.blob.visible = false; });
  NB('FREIBAD', L, .15, 'cyan', .17, .9); cam([x0 - 8, 4.6, z0 - 15], [x0, 1.6, z0 - 2], 50); },
  [[.1, 'jump', .7], [.72, 'chapoteo', 1], [.8, 'splash', .7]]);
// 12 «und kicken auf dem Bolzplatz»: Mila chuta, el balón entra en la portería, la red se hincha; Hanna celebra
shot(10.73, 'S', null, L => { day(); use('BZ'); const c = put(mila, BZX + 14, 0, 1.4, PI / 2); act(c, L, [[0, { lRx: -.6, aLx: .4, aRx: -.4 }], [.22, { lRx: 1.6, lRk: .2, aLx: -.5, aRx: .7, lean: -.1 }], [.6, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]); if (at(L, .6)) laughF(c, L.T); else cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  const t = clamp((L.lt - .22) / .45), bx = lerp(BZX + 15.2, BZX + 29, t), by = .7 + Math.sin(t * PI) * 2.4; show(BALL, bx, by, lerp(1.4, .2, t)).rotation.z = -L.T * 14; BZ.T2.userData.net.position.x = 2.2 + (t >= 1 ? Math.exp(-(L.lt - .67) * 6) * .9 : 0);
  const h = put(hanna, BZX + 20, 0, -4, -.6); if (at(L, .67)) { crowdGuy(h, BZX + 20, -4, L, 3, { mode: 'cheer' }); } else { act(h, L, [[0, { aLx: .3, aRx: .3 }]]); cara(h, L.T, { expr: 'shock', mouth: 'o' }); }
  NB('TOR!', L, .7, 'gold', .2, 1.1); cam([BZX + 10.5, 3.6, 9.5], [BZX + 19.5, 2, -.5], 54); },
  [[.22, 'kick', 1], [.67, 'trash_hit', .5], [.7, 'cheer', .7]]);
// 13 «und ich drücke mir am Fenster»: desde dentro, detrás de Linus: las manos en el cristal, mirando la calle (zoom lento)
shot(12.10, 'I', 'slow', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX, .1, ZI.fz + 1.6, PI); act(c, L, [[0, { aLx: 2.3, aRx: 2.3, aLz: .5, aRz: .5, aLe: .8, aRe: .8, lean: .15 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  const e = easeIn(L.k); cam([ZX + lerp(2.4, 1, e), lerp(3.9, 3.7, e), ZI.fz + lerp(10, 6.4, e)], [ZX, 3.6, ZI.fz - 6], 48); },
  [[.1, 'sigh', .8]]);
// 14 «die Nase platt»: desde fuera: la cara aplastada contra el cristal (nariz chafada); golpe de zoom
shot(13.08, 'C', 'punch', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L, { back: .15, dy: .25 }); act(c, L, [[0, { aLx: 2.4, aRx: 2.4, aLz: .65, aRz: .65, aLe: .7, aRe: .7, lean: .2 }]]); cara(c, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true });
  const sq = .72 + Math.sin(L.T * 5) * .02; c.head.scale.set(1.08, .98, sq); NB('PLATT', L, .25, 'big', .18, .9);
  const hh = hp(c); cam([hh.x + .4, hh.y + .6, w.z + lerp(6.4, 5.4, easeInOut(L.k))], [hh.x, hh.y + .4, w.z], 44); },
  [[0, 'thud', .8], [.25, 'glass_rattle', .6]]);
// 15 «„Darf ich raus?"»: en el pasillo, Linus junta las manos con ojos de cachorro
shot(14.46, 'W', null, L => { inside(1, 30); use('FL'); const c = put(linus, KX - .6, 0, -2.6, PI - .2); act(c, L, [[0, { aLx: 1.05, aRx: 1.05, aLz: -.45, aRz: -.45, aLe: 1.2, aRe: 1.2, headX: -.15, headZ: .12 }]]); talk(c, L.T, 14.46, 15.26, 'worried', { eyes: 'wide' });
  const m = put(mama, KX + .4, 0, -7.4, .1); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'angry', mouth: 'flat' }); frage(L, 'Darf ich raus?', .05, c, 2.2);
  const e = easeInOut(L.k); cam([KX + lerp(-5.6, -5, e), 4.4, lerp(-6.4, -5.8, e)], [KX - .4, 3.4, -2.6], 46); },
  [[.05, 'bubble', .6]]);
// 16 «„Nein."»: Mama, primer plano: NEIN y el dedo que dice que no
shot(15.26, 'C', 'punch', L => { inside(1, 30); use('FL'); const m = put(mama, KX, 0, -7, 0); act(m, L, [[0, { aRx: 2.1, aRe: 1.6, aRz: -.25, aRy: Math.sin(L.T * 16) * .35, headY: Math.sin(L.T * 16) * .12 }]]); talk(m, L.T, 15.26, 15.88, 'angry');
  NB('NEIN', L, .02, 'red', .2, 1.3); onFace(m, 6, 0, .3, 40, L.k, 5.2); },
  [[.02, 'slam', .6], [.1, 'tick_hollow', .5]]);
// 17 «„Und wenn ich mein Zimmer aufräume?"»: a toda prisa, Linus tira los juguetes a la caja (rayas de velocidad)
shot(15.88, 'R', null, L => { inside(1, 30); use('ZI'); const kx = ZX - 2, kz = -1; show(KISTE, kx, 0, kz, 0); const c = put(linus, kx + 2.6, 0, kz + 2.4, -.9 + Math.sin(L.T * 14) * .3);
  act(c, L, [[0, { aRx: 2.2 + Math.sin(L.T * 20) * .8, aLx: 1.6 - Math.sin(L.T * 20) * .8, aRe: .5, aLe: .5, lean: .2 }]]); cara(c, L.T, { expr: 'determined', mouth: 'grin' });
  TOYS.forEach((t, i) => { const k = ((L.lt * 2.6 + i / TOYS.length) % 1); const sx = kx + 3.6 + (i % 3) * 1.2, sz = kz + 3.4 - (i % 2) * 1.6; t.visible = true; t.position.set(lerp(sx, kx, k), .5 + Math.sin(k * PI) * 3.2, lerp(sz, kz, k)); t.rotation.set(k * 9, k * 7, 0); });
  rayos(L, .6); talk(c, L.T, 15.88, 16.68, 'happy'); const e = easeOut(L.k); cam([kx + lerp(9, 8, e), 6, kz + lerp(10, 9, e)], [kx + 1.4, 2.4, kz + 1], 48); },
  [[0, 'rummage', .8], [.2, 'toy', .6], [.45, 'toy', .5]]);
// 18 «aufräume?»: el cuarto reluciente (destellos); Linus lo presenta con los brazos abiertos y sonrisa enorme
shot(16.68, 'F', null, L => { inside(1, 34); use('ZI'); show(KISTE, ZX - 2, 0, -1, 0); const c = put(linus, ZX + 1, 0, 1.6, -.2); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: 1.1, aRz: 1.1, aLe: .2, aRe: .2, headZ: .1 }]]); grin(c, L.T);
  funk(L, V(ZX - 2, 3, -1), .05); funk(L, V(ZX + 6, 4, -4), .2); NB('BLITZBLANK', L, .15, 'cyan', .18, .9); const e = easeInOut(L.k); cam([ZX + lerp(3, 4.5, e), 5, lerp(10, 9, e)], [ZX + .5, 3, 0], 50); },
  [[.05, 'sparkle', .9], [.3, 'ding_soft', .6]]);
// 19 «„Trotzdem nicht."»: Mama da media vuelta en la puerta del cuarto; TROTZDEM NICHT; a Linus se le cae la mandíbula
shot(17.40, 'S', 'punch', L => { inside(1, 30); use('ZI'); const m = put(mama, ZX - 4, 0, 6.5, lerp(.6, PI + .6, easeInOut(kk(L, .15, .55)))); act(m, L, [[0, CROSS]]); talk(m, L.T, 17.40, 18.26, 'angry');
  const c = put(linus, ZX + 1.5, 0, 1.4, -.8); act(c, L, [[0, 'shock']]); cara(c, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); c.head.position.y += 0;
  NB('TROTZDEM NICHT', L, .1, 'red', .18, .85); cam([ZX + 6.4, 4.4, 4], [ZX - 1.2, 3.2, 3.6], 50); },
  [[.1, 'sad_tone', .6], [.5, 'steps', .4]]);
// ---------- b: el Fernglas, el pueblo entero, «Fenster-Linus», Emil desaparece, la búsqueda (18,26 – 36,00 s) ----------
// 20 «Also hab ich mir»: en su cuarto, Linus mira la estantería… y se le ocurre (gesto de pensar, bombilla)
shot(18.26, 'Z', null, L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 7.6, 0, -1.6, 1.8); act(c, L, [[0, 'think'], [.55, { aRx: 2.6, aRz: .2, aRe: .3, headX: -.1 }]]); cara(c, L.T, at(L, .55) ? { expr: 'happy', mouth: 'open_smile', eyes: 'wide' } : { expr: 'sus', mouth: 'flat' });
  if (at(L, .55)) badge3('q', '!', hp(c).add(V(0, 2.4, 0)), (L.lt - .55) * 3, .8); const e = easeInOut(L.k); cam([ZX + lerp(11.6, 11, e), 4.2, lerp(-5, -4.4, e)], [ZX + 7.8, 3.2, -1.6], 50); },
  [[.55, 'pling', .8]]);
// 21 «ein Fernglas geschnappt»: lo coge de la estantería y lo levanta como un trofeo; FERNGLAS
shot(19.22, 'F', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 8.4, 0, -1.6, PI / 2 + .9); act(c, L, [[0, { aRx: 2.9, aRe: .3, aRz: .15, aLx: .5, aLz: .2, headX: -.15 }]]); grin(c, L.T); attach(FERN, c.aR.hand, [0, -.8, .2], [PI / 2, 0, 0], 1.1);
  funk(L, hp(c).add(V(0, 2.4, 0)), .05); NB('FERNGLAS', L, .1, 'gold', .2, 1); onBody(c, 15, .1, .12, 42, L.k, 13.5); },
  [[0, 'cloth', .6], [.1, 'magic_hit', .7]]);
// 22 «und jeden Tag»: desde la calle, Linus con los prismáticos en la ventana; el cielo pasa de mañana a tarde y noche; TAG 1 → TAG 7
shot(20.20, 'W', null, L => { const ph = Math.min(2, Math.floor(L.k * 3)); [day, gold, () => night(4)][ph](); use('D'); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  if (ph === 2) mond(30); const n = 1 + Math.min(6, Math.floor(L.k * 7)); NB('TAG ' + n, L, 0, 'gold', .17, .95); crowdBox(L, -12, 12, -2, 2, 3, 20 + ph, { mode: 'walk', ry: PI / 2, list: EX.slice(ph * 3) });
  cam([w.x + 2.4, w.y - 2.6, w.z + 12], [w.x, w.y - .6, w.z], 44); },
  [[0, 'clock_spin', .7], [.3, 'tick', .5], [.6, 'tick', .5]]);
// 23 «das ganze Dorf»: lo que ve por los prismáticos: la calle, la fuente, la casa de Hanna (barrido)
shot(21.17, 'I', null, L => { dorf_(); const w = WIN(); prisma(L, kk(L, 0, .3)); crowdBox(L, -16, 16, -3, 4, 6, 31, { mode: i => ['walk', 'talk', 'walk', 'look', 'walk', 'wave'][i] }); put(hanna, 15, 0, 8, PI); act(hanna, L, [[0, 'wave']]); grin(hanna, L.T);
  const a = lerp(-.5, .45, easeInOut(L.k)); cam([w.x, w.y + .4, w.z + 1.5], [w.x + Math.sin(a) * 30, 2, w.z + 1.5 + Math.cos(a) * 30], 38); },
  [[0, 'zoom_in', .6], [.3, 'birds', .5]]);
// 24 «beobachtet»: la fachada: Linus barre el pueblo con los prismáticos de izquierda a derecha
shot(22.11, 'S', null, L => { dorf_(); const w = WIN(); const c = enVentana(linus, L, { ry: Math.sin(L.T * 3) * .5 }); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  const e = easeInOut(L.k); cam([w.x - lerp(3, 1.5, e), w.y - .4, w.z + 10.5], [w.x, w.y - .2, w.z], 44); },
  [[0, 'cloth', .5]]);
// 25 «jeden Weg»: vista cenital del pueblo: los caminos se dibujan en amarillo
shot(22.87, 'R', null, L => { dorf_(); const k = easeOut(kk(L, 0, .85)); camino(L, [[-40, 0], [0, 0], [0, 9], [2, 12]], k * 1.6); camino(L, [[0, 0], [16, 0], [16, 8]], k * 1.6 - .5, 26); camino(L, [[0, 0], [30, 0], [36, -6], [40, -30]], k * 1.6 - .2, 40);
  crowdBox(L, -20, 20, -3, 3, 4, 41, { mode: 'walk', ry: PI / 2 }); cam([2, lerp(62, 54, L.k), 14], [2, 0, -2], 52); camera.up.set(0, 0, -1); camera.lookAt(2, 0, -2); },
  [[0, 'whoosh_up', .5], [.2, 'chalk', .7]]);
// 26 «jedes Loch im Zaun»: por los prismáticos: la valla de detrás del granero y su agujero (anillo rojo)
shot(23.76, 'P', 'punch', L => { day('farm_field'); use('FD'); const h = V(FDX + FD.HOLE, 1.1, -18); prisma(L); anillo(h, kk(L, .2, .8), 150);
  const e = easeOut(L.k); cam([h.x + 6, 5, h.z + 34], [h.x, 1.4, h.z], lerp(26, 16, e)); NB('LOCH IM ZAUN', L, .3, 'red', .17, .8); },
  [[.2, 'pencil', .7], [.05, 'zoom_in', .5]]);
// 27 «Im Dorf hieß ich nur noch»: en la calle, Ben, Mila y otros niños señalan la ventana y se ríen
shot(24.98, 'W', null, L => { dorf_(); const w = WIN(); [[ben, -3, -2.5], [mila, 1.5, -3.6], [KIDS[0], 4.6, -2], [KIDS[1], -6, -1.4]].forEach(([c, x, z], i) => { put(c, x, 0, z, PI + (x > 0 ? .25 : -.25)); act(c, L, [[0, { aRx: 2.2, aRe: .1, aRz: .1, aLx: .6, aLz: -.5, aLe: 1.5, lean: -.1, headX: -.3 }]]); laughF(c, L.T + i); c.root.position.y = Math.abs(Math.sin(L.T * 9 + i)) * .15; });
  const v = enVentana(linus, L); act(v, L, [[0, 'slump']]); cara(v, L.T, { expr: 'sad', mouth: 'wavy' });
  const e = easeOut(L.k); cam([lerp(-5, -3, e), 3, 8.4], [-.5, 5, -6], 54); },
  [[0, 'kids_laugh', .8], [.5, 'laugh_deep', .4]]);
// 28 «Fenster-Linus»: el mote se le pega encima: FENSTER-LINUS; Linus se encoge de vergüenza
shot(26.11, 'C', 'punch', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); act(c, L, [[0, 'hug_self']]); cara(c, L.T, { expr: 'worried', mouth: 'wavy', blush: 1 });
  badge3('tag', 'FENSTER-LINUS', w.clone().add(V(0, 2.6, .5)), kk(L, 0, .3) * 1.5, 1.3); crowdBox(L, -6, 6, -2, 0, 3, 44, { mode: 'point', list: KIDS.slice(2), ry: PI });
  cam([w.x + .8, w.y - 1.2, w.z + 8.5], [w.x, w.y + .3, w.z], 44); },
  [[0, 'slam', .7], [.3, 'kids_laugh', .6]]);
// 29 «HUSS! HUSS! HUSS!» (2): en su cuarto, con los prismáticos colgados, el gesto del meme; tres golpes de zoom
shot(27.17, 'G', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX - 1, 0, -3, .2); attach(FERN, c.spine, [0, 1.0, .75], [0, 0, 0], .9); const { n, kh } = huss(c, L, [0, .6, .98]); rayos(L, kh);
  onFace(c, [7.5, 6.6, 5.6, 4.8][n], 0, -.4, 40); camera.fov *= 1 - kh * .12; },
  [[0, 'chist', 1], [.6, 'chist', 1], [.98, 'chist', 1]]);
// 30 «Eines Abends war»: atardecer: el pueblo dorado y las farolas que se van encendiendo
shot(28.62, 'B', null, L => { gold(); use('D'); const on = Math.floor(kk(L, .1, .8) * 6); D.LAMPS.forEach((l, i) => { const lm = l.userData.lamp; if (lm && lm.material) lm.material.emissiveIntensity = i % 6 < on ? 3 : 0; });
  crowdBox(L, -20, 10, -2, 3, 3, 50, { mode: 'walk', ry: -PI / 2, list: OLD }); const e = easeInOut(L.k); cam([lerp(24, 20, e), 8, 3.6], [-6, 4, -4], 52); },
  [[0, 'crickets', .6], [.3, 'switch', .5], [.6, 'switch', .5]]);
// 31 «Emil weg»: Emil (sudadera de dinosaurio) con su peluche delante de su casa… ¡puf! solo queda el peluche; WEG!
shot(29.46, 'Z', 'punch', L => { gold(); use('D'); const d = doorW(D.HS.hanna); const p = V(d.x - 1, 0, d.z - 4); const t = .45;
  if (!at(L, t)) { const c = put(emil, p.x, 0, p.z, PI - .3); act(c, L, [[0, { aLx: .8, aLe: 1.2, aRx: 2.6, aRz: .3, aRe: .4 }]]); grin(c, L.T); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6); tag(c, 'EMIL', 1.2, 2.8); }
  else { show(KUSCHEL, p.x + .3, 0, p.z, .6, .6); KUSCHEL.rotation.z = 1.3; NB('WEG!', L, t + .05, 'red', .2, 1.2); }
  if (L.lt > t - .1 && L.lt < t + 1) burstAt(scene, 'poof', L.lt - t, [p.x, 1.6, p.z], { size: 1.3 }); cam([p.x + 2, 2.6, p.z - 7.5], [p.x, 1.6, p.z], 46); },
  [[.45, 'poof', 1], [.5, 'whoosh', .5]]);
// 32 «der kleine Bruder»: Hanna enseña la foto de Emil, angustiada; KLEINER BRUDER
shot(30.39, 'S', null, L => { gold(); use('D'); const d = doorW(D.HS.hanna); const h = put(hanna, d.x, 0, d.z - 3, PI); act(h, L, [[0, { aRx: .8, aRe: .5, aRz: -.1, aLx: .8, aLe: .5, aLz: .1, headX: .15 }]]); cara(h, L.T, { expr: 'worried', mouth: 'wavy' });
  attach(FOTO, h.aR.hand, [-.7, -.9, .5], [-.8, PI, PI], 1.1); NB('KLEINER BRUDER', L, .15, 'big', .18, .85); onBody(h, 15, 0, .05, 42, L.k, 13.5, null, 3.0); },
  [[0, 'paper', .7]]);
// 33 «von meiner Freundin Hanna»: primer plano de Hanna llorando; cartel HANNA
shot(31.30, 'R', null, L => { gold(); use('D'); const d = doorW(D.HS.hanna); const h = put(hanna, d.x, 0, d.z - 3, PI); act(h, L, [[0, 'hands_face'], [.4, { aLx: .5, aRx: .5, headX: .2 }]]); cara(h, L.T, { expr: 'cry', mouth: 'wavy' }); tears(h, L.T);
  tag(h, 'HANNA', kk(L, .1, .45) * 1.4, 2.5); onFace(h, 6.4, .2, .3, 40, L.k, 5.4); },
  [[.1, 'pop', .6], [.3, 'cry_girl', .6]]);
// 34 «Das ganze Dorf hat mit Taschenlampen»: de noche, los vecinos bajan la calle con linternas (haces de luz)
shot(32.23, 'W', null, L => { night(2); use('D'); mond(25); const G_ = [[foerster, -2, 1], [baeuerin, 2.6, -1.8], [OLD[0], -5.6, -2.4], [EX[1], 5.6, 1.8], [EX[2], -8.6, 2.6], [OLD[2], 8.4, -.6]];
  G_.forEach(([c, x, z], i) => { anda(c, L, x - 6, z, PI / 2, 2.6, i, { expr: 'worried', mouth: 'o' }); conLampe(c, L, i, { sweep: .4 }); });
  NB('TASCHENLAMPEN', L, .25, 'gold', .17, .8); const e = easeInOut(L.k); cam([lerp(19, 16, e), 5.2, 5.6], [-3, 2.4, 0], 48); },
  [[0, 'steps', .6], [.2, 'click_metal', .6], [.5, 'crowd_run', .3]]);
// 35 «gesucht»: en el campo, los haces barren el maizal y el granero; gritan su nombre
shot(33.31, 'I', null, L => { night(1); use('FD'); mond(30); [[foerster, -4, 12], [baeuerin, 4, 14], [EX[1], 12, 10], [OLD[0], -12, 16]].forEach(([c, x, z], i) => { put(c, FDX + x, 0, z, PI + (x > 0 ? .3 : -.3)); act(c, L, [[0, { aLx: .4, headX: -.1 }]]); cara(c, L.T, { expr: 'worried', mouth: i % 2 ? 'o' : 'talk_wide' }); conLampe(c, L, i, { sweep: .6, down: 2.6 }); });
  if (at(L, .3)) bubble(foerster, 'EMIL?!', (L.lt - .3) * 3); const e = easeInOut(L.k); cam([FDX + lerp(-2, 2, e), 5, 30], [FDX, 2.4, 0], 52); },
  [[0, 'crickets', .6], [.3, 'shout_m', .6], [.6, 'leaves', .5]]);
// 36 «aber keiner hat ihn gefunden»: bajo una farola, los vecinos se encogen de hombros; Hanna llora; ?
shot(34.46, 'C', 'punch', L => { night(3); use('D'); const x0 = 9; [[foerster, x0 - 3.4, -1, .3], [baeuerin, x0 + 3.4, -1.2, -.3], [OLD[0], x0 - 6.4, -3, .5], [EX[1], x0 + 6.6, -3.2, -.5]].forEach(([c, x, z, ry]) => { put(c, x, 0, z, ry); act(c, L, [[0, 'shrug']]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' }); });
  const h = put(hanna, x0, 0, .6, 0); act(h, L, [[0, 'hands_face']]); cara(h, L.T, { expr: 'cry', mouth: 'wavy' }); tears(h, L.T);
  badge3('q', '?', hp(h).add(V(0, 3, 0)), kk(L, .3, .7) * 1.4); NB('KEINER', L, .05, 'red', .18, .9); cam([x0, 4.4, 13.5], [x0, 2.8, -1], 46); },
  [[0, 'sad_tone', .8], [.4, 'sigh', .5]]);
// ---------- c: la pista, el permiso, el rescate y el final (36,00 – 63,50 s) ----------
// 37 «Doch ich wusste etwas.»: de noche, Linus en la ventana abre mucho los ojos (zoom lento); abajo pasan las linternas
shot(36.00, 'I', 'slow', L => { night(2); use('D'); const w = WIN(); const c = enVentana(linus, L); attach(FERN, c.spine, [0, 1.0, .75], [0, 0, 0], .9); act(c, L, [[0, { aLx: .3, aRx: .3 }], [.7, { aRx: 2.3, aRe: .2, aRz: .1, headX: -.1 }]]); cara(c, L.T, at(L, .7) ? { expr: 'shock', eyes: 'wide', mouth: 'o' } : { expr: 'worried', mouth: 'flat' });
  [[EX[1], -6, 2, 0], [OLD[0], 6, 2.6, 1]].forEach(([p, x, z, i]) => { anda(p, L, x, z, i ? -PI / 2 : PI / 2, 2, i, { expr: 'worried' }); conLampe(p, L, i, { sweep: .5 }); }); if (at(L, .8)) badge3('q', '!', hp(c).add(V(0, 2.2, .5)), (L.lt - .8) * 3, .9);
  const e = easeIn(L.k); cam([w.x + lerp(2, .6, e), lerp(4, w.y - .4, e), w.z + lerp(15, 5.6, e)], [w.x, w.y - .3, w.z], 46); },
  [[.1, 'heartbeat', .7], [.8, 'pling', .6]]);
// 38 «Durch mein Fernglas hatte ich ihn»: RECUERDO (sepia), por los prismáticos: Emil camina solo detrás del granero con su peluche
shot(37.49, 'F', null, L => { day('farm_field'); use('FD'); recuerdo(); prisma(L); const h = HOLEW(); const c = anda(emil, L, h.x - 9, h.z + 5, PI / 2 + .5, 2.4, 0, { expr: 'happy', mouth: 'smile' }); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6);
  NB('FRÜHER', L, .1, 'gold', .14, .7); const p = c.root.position; cam([p.x + 3, 6, p.z + 28], [p.x + 1, 1.6, p.z], 22); },
  [[0, 'film_roll', .7], [.2, 'steps', .4]]);
// 39 «immer»: (sepia) Emil llega a la valla y mira a los lados, travieso
shot(38.83, 'W', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); const c = put(emil, h.x - .6, 0, h.z + 2.4, PI + Math.sin(L.T * 3) * .5); act(c, L, [[0, 'sneak']]); cara(c, L.T, { expr: 'sus', mouth: 'grin' }); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6);
  const e = easeInOut(L.k); cam([h.x + lerp(5, 4, e), 3, h.z + lerp(9, 8, e)], [h.x - .4, 1.4, h.z], 46); },
  [[0, 'leaves', .5]]);
// 40 «durch das Loch im Zaun»: (sepia) se mete gateando por el agujero de la valla
shot(39.70, 'Z', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); gatear(emil, L, h.x + .2, h.z + 2.2, PI, 2.6, 0); cara(emil, L.T, { expr: 'happy', mouth: 'smile' });
  anillo(h.clone().add(V(0, 1, 0)), kk(L, 0, .5), 160); const e = easeOut(L.k); cam([h.x + 3.6, 2.4, h.z + lerp(8, 6.6, e)], [h.x, 1, h.z], 46); },
  [[0, 'crawl', .8], [.3, 'wood_creak', .5]]);
// 41 «hinter der Scheune kriechen sehen»: (sepia) plano alto: el granero, la valla y el camino que sale del agujero
shot(40.51, 'S', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); const k = easeOut(kk(L, 0, .9)); camino(L, [[h.x - 12, h.z + 8], [h.x, h.z + 2], [h.x, h.z - 4], [h.x + 3, h.z - 30]], k * 1.2);
  anda(emil, L, h.x, h.z - 3, PI + .1, 3, 0, { expr: 'happy' }); NB('SCHEUNE', L, .2, 'big', .16, .75); cam([h.x - 6, lerp(30, 34, L.k), h.z + 26], [h.x - 2, 0, h.z - 6], 50); },
  [[0, 'whoosh_up', .5], [.2, 'chalk', .6]]);
// 42 «bis zum alten Hochsitz»: (sepia) Emil por el camino entre el maíz, que le pasa por encima de la cabeza
shot(41.57, 'R', null, L => { day('farm_field'); use('FD'); recuerdo(); const t = .32 + L.k * .12, h = HOLEW(), hs = HSW(); const x = lerp(h.x, hs.x, t), z = lerp(-20, hs.z + 8, t); const ry = Math.atan2(hs.x - h.x, hs.z + 8 + 20);
  anda(emil, L, x, z, ry, 0, 0, { expr: 'happy', mouth: 'smile' }); emil.root.position.y = Math.abs(Math.sin(L.T * 9)) * .1; cam([x - 2.4, 10.5, z + 6], [x, 1.2, z], 50); },
  [[0, 'leaves', .7], [.4, 'steps', .4]]);
// 43 «am Waldrand»: (sepia) el Hochsitz al borde del bosque; Emil sube la escalera; HOCHSITZ
shot(42.60, 'P', 'slow', L => { day('misty_pines'); use('FD'); recuerdo(); const hs = HSW(); const k = kk(L, 0, 1); const c = put(emil, hs.x - .3, k * 3.2, hs.z + 3.6 - k * .6, PI); act(c, L, [[0, { aLx: 2.6 + Math.sin(L.T * 9) * .3, aRx: 2.6 - Math.sin(L.T * 9) * .3, lLx: .9 + Math.sin(L.T * 9) * .4, lRx: .9 - Math.sin(L.T * 9) * .4, lLk: 1, lRk: 1 }]]);
  NB('HOCHSITZ', L, .15, 'gold', .14, .9); const e = easeIn(L.k); cam([hs.x + lerp(14, 9, e), lerp(5, 6, e), hs.z + lerp(24, 18, e)], [hs.x, 6, hs.z], 50); },
  [[.1, 'wood_creak', .6], [.5, 'birds', .4]]);
// 44 «Ich hab Mama angebettelt»: en el pasillo, de noche: Linus de rodillas, manos juntas; Mama con los brazos cruzados
shot(43.56, 'W', null, L => { inside(.7, 20); use('FL'); const m = put(mama, KX + .6, 0, -7, -.1); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'worried', mouth: 'flat' });
  const c = put(linus, KX - .6, -.9, -3.2, PI - .15); act(c, L, [[0, { lLx: -.1, lRx: -.1, lLk: 1.6, lRk: 1.6, aLx: 1.2, aRx: 1.2, aLz: -.45, aRz: -.45, aLe: 1.3, aRe: 1.3, headX: -.25 }]]); talk(c, L.T, 43.56, 45.08, 'worried', { eyes: 'wide' });
  c.root.position.y = -.9 + Math.abs(Math.sin(L.T * 6)) * .06; NB('BITTE!', L, .3, 'big', .18, .85); cam([KX - 5.4, 4, -8.4], [KX - .2, 2.6, -3.6], 48); },
  [[.1, 'cloth', .5], [.3, 'whisper', .5]]);
// 45 «und zum allerersten Mal»: la cara de Mama se ablanda (zoom lento); 1. MAL
shot(45.08, 'R', 'slow', L => { inside(.7, 20); use('FL'); const m = put(mama, KX, 0, -7, 0); act(m, L, [[0, CROSS], [.7, { aLx: .2, aRx: .2, headZ: .12, headX: .05 }]]); cara(m, L.T, at(L, .7) ? { expr: 'warm', mouth: 'smile' } : { expr: 'worried', mouth: 'wavy' });
  NB('1. MAL', L, .35, 'gold', .2, 1.1); onFace(m, 6.4, 0, .2, 40, L.k, 4.6); },
  [[.35, 'pling', .7]]);
// 46 «hat sie Ja gesagt»: Mama asiente: JA! — Linus da un salto de alegría
shot(46.68, 'F', 'punch', L => { inside(.8, 22); use('FL'); const m = put(mama, KX + 1.4, 0, -7, -.4); act(m, L, [[0, { headX: .25 + Math.sin(L.T * 10) * .15, aLx: .2, aRx: .2 }]]); cara(m, L.T, { expr: 'warm', mouth: 'open_smile' });
  const j = Math.sin(clamp(L.lt / .6) * PI); const c = put(linus, KX - 1.4, j * 1.6, -3.4, PI - .5); act(c, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .45, aRz: .45, lLk: j * 1.2, lRk: j * 1.2 }]]); laughF(c, L.T);
  NB('JA!', L, .02, 'green', .2, 1.4); funk(L, hp(c), .1); cam([KX - 2, 4, 4.4], [KX - .2, 3.4, -5], 50); },
  [[.02, 'magic_hit', .8], [.15, 'cheer', .5]]);
// 47 «Ich rannte»: de noche, la puerta de casa se abre de golpe y Linus sale corriendo con la linterna
shot(47.53, 'C', null, L => { night(3); use('D'); mond(30); const d = UDOOR(); openDoor(UH().userData.door, kk(L, 0, .15)); const c = corre(linus, L, d.x, d.z - .2, 1.0, 9, 0, { expr: 'determined', mouth: 'flat' }); conLampe(c, L, 0, { sweep: .1, down: 2 });
  const p = c.root.position; cam([d.x - 2, 3.4, d.z + 12], [p.x, 2.6, p.z], 50); },
  [[0, 'door_crash', .8], [.15, 'run_cobble', .7]]);
// 48 «durch das Maisfeld»: Linus corre por el camino entre el maíz con la linterna; las plantas se apartan
shot(48.35, 'S', null, L => { night(1); use('FD'); mond(35); const h = HOLEW(), hs = HSW(); const t = .25 + L.k * .14, x = lerp(h.x, hs.x, t), z = lerp(-20, hs.z + 8, t); const ry = Math.atan2(hs.x - h.x, hs.z + 8 + 20);
  const c = corre(linus, L, x, z, ry, 0, 0, { expr: 'determined', mouth: 'flat' }); conLampe(c, L, 0, { sweep: .15, down: 2.5 }); FD.LOOSE.forEach((p, i) => { const dz = Math.hypot(p.position.x + FDX - x, p.position.z - z); if (dz < 5) p.rotation.z = Math.sin(L.T * 14 + i) * .25 * (1 - dz / 5); });
  cam([x - Math.sin(ry) * 5 + 1, 10.5, z - Math.cos(ry) * 5], [x, 1.6, z], 52); },
  [[0, 'run_grass', .8], [.1, 'leaves', .7]]);
// 49 «den Weg, den nur ich kannte»: vista cenital del maizal de noche: el camino secreto se ilumina hasta el Hochsitz
shot(49.04, 'W', null, L => { night(4); use('FD'); mond(60); const h = HOLEW(), hs = HSW(); const k = easeOut(kk(L, 0, .9)); camino(L, [[h.x, h.z], [hs.x, hs.z + 8]], k * 1.4, 0, 2.6); const t = .3 + k * .5;
  const c = corre(linus, L, lerp(h.x, hs.x, t), lerp(-20, hs.z + 8, t), Math.atan2(hs.x - h.x, hs.z + 28), 0); conLampe(c, L, 0, { sweep: .1 }); NB('NUR ICH', L, .3, 'gold', .17, .85);
  cam([lerp(h.x, hs.x, .5) + 4, 78, lerp(-20, hs.z, .5) + 20], [lerp(h.x, hs.x, .5), 0, lerp(-20, hs.z, .5) + 4], 50); },
  [[0, 'whoosh_up', .5], [.2, 'sparkle', .6]]);
// 50 «und da saß er»: Linus llega al Hochsitz y apunta la linterna hacia arriba
shot(50.12, 'Z', null, L => { night(2); use('FD'); mond(40); const hs = HSW(); const c = put(linus, hs.x + 1.2, 0, hs.z + 8, PI + .1); act(c, L, [[0, { aRx: 2.4, aRe: .2, aRz: -.1, headX: -.4, aLx: .3 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' });
  const lam = attach(LAMPE[0], c.aR.hand, [0, -.75, .25], [-PI / 2 + .2, 0, 0], 1.1); c.root.updateMatrixWorld(true); beam(0, wpos(lam), V(hs.x, 9.2, hs.z), { ang: .2, k: 380 }); lp(0, hs.x, 9, hs.z + 2.5, 30, 0xfff0c0, 10);
  const e = easeOut(L.k); cam([hs.x + lerp(3.4, 2.6, e), 9.5, hs.z + lerp(14, 13, e)], [hs.x + .8, 4.6, hs.z + 4], 54); },
  [[0, 'run_grass', .4], [.25, 'click_metal', .7], [.4, 'gasp', .5]]);
// 51 «eingeschlafen»: arriba, en la cabina del Hochsitz: Emil dormido abrazado a su peluche (Zzz) a la luz de la linterna (zoom lento)
shot(51.10, 'I', 'slow', L => { night(1); use('FD'); const hs = HSW(); const b = HSB(.4); const c = sit(emil, b.x, SEAT, b.z, HRY, L, { headX: .45, headZ: .3, aLx: 1.1, aRx: 1.1, aLz: -.5, aRz: -.5, aLe: 1.3, aRe: 1.3 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); attach(KUSCHEL, c.spine, [0, .8, 1], [0, 0, 0], .7);
  zzz(c, L); lp(0, b.x, 10.6, b.z + 2.2, 40, 0xfff0c0, 10); lp(1, b.x, 12, b.z + 5, 12, 0x8aa8ff, 14); NB('ZZZ…', L, .2, 'cyan', .16, .7);
  const e = easeIn(L.k); cam([b.x + lerp(.8, .2, e), lerp(10.4, 10, e), b.z + lerp(15, 11, e)], [b.x, 9.4, b.z], 40); },
  [[.1, 'snore', .7], [.6, 'zzz', .6]]);
// 52 «oben auf dem Hochsitz»: Linus sube la escalera; Emil se despierta y le abraza (plano del Hochsitz)
shot(52.30, 'S', null, L => { night(2); use('FD'); mond(40); const hs = HSW(); const k = kk(L, 0, .6); const c = put(linus, hs.x - .3, k * 5.4, hs.z + 3.6 - k * .8, PI); act(c, L, [[0, { aLx: 2.6 + Math.sin(L.T * 9) * .3, aRx: 2.6 - Math.sin(L.T * 9) * .3, lLx: .9, lRx: .9, lLk: 1, lRk: 1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const b = HSB(.4); const e2 = sit(emil, b.x, SEAT, b.z, HRY, L, at(L, .7) ? { aLx: 2.2, aRx: 2.2, aLz: .4, aRz: .4 } : { headX: .3 }); cara(e2, L.T, at(L, .7) ? { expr: 'joy', mouth: 'open_smile' } : { eyes: 'half', mouth: 'o' }); lp(0, hs.x + 1, 9.5, hs.z + 4, 36, 0xfff0c0, 12);
  NB('GEFUNDEN!', L, .75, 'green', .18, 1); cam([hs.x + 9, 6.4, hs.z + 16], [hs.x, 7, hs.z], 52); },
  [[0, 'wood_creak', .6], [.7, 'cheer', .5], [.75, 'hug', .6]]);
// 53 «Seitdem sagt niemand mehr»: por la mañana, Linus vuelve por la calle con Emil a caballito; Hanna corre a abrazarlos
shot(53.64, 'W', null, L => { day(); use('D'); const c = anda(linus, L, -6, 1, PI / 2, 2.2, 0, { expr: 'happy', mouth: 'open_smile' }); const p = c.root.position; act(c, L, [[0, { ...walkP(L.T, 0), aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, aLz: .3, aRz: .3 }]]);
  const e2 = put(emil, p.x - Math.sin(PI / 2) * .6, p.y + 1.7, p.z, PI / 2); act(e2, L, [[0, { lLx: 1.2, lRx: 1.2, lLk: 1, lRk: 1, aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]]); laughF(e2, L.T); e2.blob.visible = false;
  const h = corre(hanna, L, p.x + 7 - L.lt * 4, 1.4, -PI / 2, 0, 3); crowdBox(L, -14, 14, -4.5, -3, 4, 60, { mode: 'clap', list: EX.slice(3) }); cam([p.x + 2, 3.6, 13], [p.x + 2, 2.6, 0], 50); },
  [[0, 'birds', .5], [.3, 'cheer', .6], [.5, 'run_cobble', .4]]);
// 54 «Fenster-Linus»: todo el pueblo lo levanta en hombros, confeti
shot(54.60, 'C', 'punch', L => { day(); use('D'); const c = put(linus, 0, 1.8 + Math.abs(Math.sin(L.T * 6)) * .5, 2, .1); act(c, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .45, aRz: .45 }]]); laughF(c, L.T); c.blob.visible = false;
  [[ben, -1.2, 1.6], [foerster, 1.3, 2.4]].forEach(([p, x, z]) => { put(p, x, 0, z, 0); act(p, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .1, aRz: .1, aLe: .3, aRe: .3 }]]); laughF(p, L.T); });
  crowdAt(L, 0, 1, 7, 4, 7, 61, { mode: 'cheer', list: [...KIDS, ...EX], gap: 1.5 }); if (L.lt < 1.2) burstAt(scene, 'confetti', L.lt, [0, 6, 2], { size: 2 }); cam([1.5, 4.4, 14], [0, 4.4, 1], 50); },
  [[0, 'party_horn', .7], [.1, 'cheer', .8], [.2, 'confetti', .6]]);
// 55 «zu mir»: el cartel FENSTER-LINUS se tacha con una X roja; Linus sonríe
shot(55.50, 'R', null, L => { day(); use('D'); const c = put(linus, 0, 0, 2, 0); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, headZ: .1 }]]); grin(c, L.T); const hp_ = hp(c).add(V(0, 2.3, 0));
  badge3('tag', 'FENSTER-LINUS', hp_, 1, 1.3); if (at(L, .2)) badge3('x', '', hp_, (L.lt - .2) * 3, .85); onBody(c, 15, .15, .12, 42, L.k, 13); },
  [[.2, 'rip', .8], [.3, 'glass_crack', .4]]);
// 56 «Jetzt bin ich der, der jeden»: Linus guía a sus amigos por el pueblo, señalando el camino
shot(56.46, 'Z', null, L => { day(); use('D'); const c = anda(linus, L, -8, 0, PI / 2 + .1, 3, 0, { expr: 'happy', mouth: 'open_smile' }); act(c, L, [[0, { ...walkP(L.T, 0), aRx: 1.7, aRe: .1, aRz: .1 }]]); talk(c, L.T, 56.46, 57.7, 'happy');
  anda(ben, L, -11, -1.8, PI / 2, 3, 1, { expr: 'happy', mouth: 'smile' }); anda(mila, L, -12, 1.8, PI / 2, 3, 2, { expr: 'happy', mouth: 'smile' }); anda(hanna, L, -14.5, 0, PI / 2, 3, 3, { expr: 'happy', mouth: 'smile' });
  const p = c.root.position; cam([p.x + 9, 3.4, 7], [p.x - 1.5, 2.4, 0], 50); },
  [[0, 'steps', .5], [.4, 'kids_laugh', .4]]);
// 57 «Winkel im Dorf kennt»: vista cenital del pueblo: estrellitas en cada rincón que Linus conoce
shot(57.70, 'S', null, L => { day(); use('D'); const k = kk(L, 0, .8); [[-30, 9], [-16, -8], [2, 16], [16, 9], [30, -7], [40, -30], [-6, 17], [-40, -8]].forEach((p, i) => { if (k * 8 > i) badge3('gold', '★', V(p[0], 1, p[1]), (k * 8 - i) * 1.5, .7); });
  NB('JEDER WINKEL', L, .1, 'gold', .2, .9); cam([2, lerp(70, 62, L.k), 22], [2, 0, -2], 52); camera.up.set(0, 0, -1); camera.lookAt(2, 0, -2); },
  [[0, 'whoosh_up', .5], [.2, 'sparkle', .5], [.6, 'sparkle', .5]]);
// 58 «kennt»: en lo alto del Hochsitz, Linus y sus amigos miran el pueblo con el Fernglas
shot(58.60, 'P', null, L => { day('farm_field'); use('FD'); const hs = HSW(); const B = [-1.6, 0, 1.6].map(HSB); const c = sit(linus, B[0].x, SEAT, B[0].z, HRY, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const h = sit(hanna, B[1].x, SEAT, B[1].z, HRY, L, { aRx: 2.4, aRe: .1 }); grin(h, L.T); const e = sit(emil, B[2].x, SEAT, B[2].z, HRY, L, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }); laughF(e, L.T);
  const q = easeInOut(L.k); lp(0, B[1].x, 11, B[1].z + 2.5, 30, 0xfff4e0, 10); cam([B[1].x + lerp(-1.5, 1.5, q), 10.2, B[1].z + 15], [B[1].x, 9.4, B[1].z], 40); },
  [[0, 'birds', .6], [.3, 'wind', .4]]);
// 59 «Und Mama lässt mich endlich raus.»: Mama abre la puerta sonriendo y Linus sale disparado; ENDLICH!
shot(59.35, 'W', null, L => { day(); use('D'); const d = UDOOR(); openDoor(UH().userData.door, kk(L, 0, .2)); const m = put(mama, d.x - 1.6, 0, d.z - .4, .5); act(m, L, [[0, 'wave']]); cara(m, L.T, { expr: 'warm', mouth: 'open_smile' });
  const c = corre(linus, L, d.x + .4, d.z - .2, .1, 8, 0, { mouth: 'laugh' }); c.root.position.y += Math.sin(clamp(L.lt / .5) * PI) * 1.2; act(c, L, [[0, { ...runP(L.T, 0), aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]);
  NB('ENDLICH!', L, .3, 'green', .2, 1.1); cam([d.x + 3, 3.6, d.z + 12], [d.x, 2.8, d.z + 2], 50); },
  [[0, 'door_open', .8], [.1, 'cheer', .6], [.2, 'run_cobble', .6]]);
// 60 «raus»: Linus en bici con Ben y Mila por la calle del pueblo, riendo
shot(60.55, 'R', null, L => { day(); use('D'); const c = radeln(linus, L, BIKES[2], -10, 0, PI / 2, 10, 0, { mouth: 'laugh' }); radeln(ben, L, BIKES[0], -14, -2.4, PI / 2, 10, 2); radeln(mila, L, BIKES[1], -14.5, 2.4, PI / 2, 10, 4);
  const p = c.root.position; cam([p.x + 9, 3, 2], [p.x - 2, 2.4, 0], 50); },
  [[0, 'bell_far', .8], [.1, 'wheels', .6]]);
// 61 «Aber wenn die Laternen angehen»: anochece: primer plano de una farola que se enciende
shot(61.23, 'B', null, L => { gold(); use('D'); const l = D.LAMPS[9]; const lm = l.userData.lamp, p = wpos(lm ?? l); const on = at(L, .4); if (lm && lm.material) lm.material.emissiveIntensity = on ? 4 : 0; if (on) lp(0, p.x, p.y - .6, p.z, 40 * Math.min(1, (L.lt - .4) * 5), 0xffb466, 20);
  NB('LATERNEN AN', L, .45, 'gold', .2, .9); const e = easeInOut(L.k); cam([p.x + lerp(4, 3, e), p.y - lerp(3.6, 2.6, e), p.z + 8], [p.x, p.y - 1.2, p.z], 46); },
  [[.4, 'switch', 1], [.45, 'hum_low', .5]]);
// 62 «bin ich zu Hause!»: Linus llega corriendo a toda prisa y entra; Mama en la puerta señala la farola; portazo — ZU HAUSE!
shot(62.13, 'F', 'punch', L => { gold(); use('D'); const d = UDOOR(); openDoor(UH().userData.door, 1 - kk(L, .7, .85)); const m = put(mama, d.x - 1.8, 0, d.z - .6, .3); act(m, L, [[0, { aRx: 2.5, aRz: .4, aRe: .1 }]]); cara(m, L.T, { expr: 'happy', mouth: 'smile' });
  if (!at(L, .7)) corre(linus, L, d.x + 8, d.z + 2.4, -PI / 2 - .3, 11, 0, { expr: 'shock', mouth: 'o' }); NB('ZU HAUSE!', L, .75, 'gold', .2, 1.2); rayos(L, at(L, .7) ? 0 : .5);
  cam([d.x + 4, 3.4, d.z + 13], [d.x + 1.2, 3, d.z], 50); },
  [[0, 'run_cobble', .8], [.72, 'portazo', 1], [.8, 'impact', .6]]);


// ---------- transiciones, sonidos, render ----------
S.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8, P: 5, G: 5 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'], P: ['splash', 'water_whoosh', 'splash'], G: ['glitch', 'whoosh', 'glitch'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .8, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; resetBursts(scene); s.fn(L); while (POST.length) POST.shift()();
  NUBEN.group.position.set(CAMT.x, 190, CAMT.z); NUBEN.update(T);
  // de noche, las farolas más cercanas a lo que mira la cámara dan luz cálida de verdad (si el plano no ha puesto sus luces)
  if (MODE === 'night' && LP.every(l => !l.intensity)) { const lamps = [...(D.g.visible ? D.LAMPS : [])].filter(l => l.visible).map(l => [l, wpos(l.userData.lamp).distanceTo(CAMT)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    lamps.forEach(([l], k) => { const p = wpos(l.userData.lamp); lp(k, p.x, p.y - .6, p.z, k ? 10 : 16, 0xffb466, 26); }); }
  { const p = camera.position; let lim = null; const vis = k => SETS[k].visible;
    if (vis('ZI') && !CAMFREE) lim = [ZX - 12.4, ZX + 12.4, -10.6, 10.6, 12.4]; else if (vis('FL') && !CAMFREE) lim = [KX - 9.4, KX + 9.4, -9.6, 9.6, 11.4];
    if (lim) { const q = p.clone(); p.x = clamp(p.x, lim[0], lim[1]); p.z = clamp(p.z, lim[2], lim[3]); p.y = Math.min(p.y, lim[4]); if (!q.equals(p)) camera.lookAt(CAMT); } }
  { const corte = i !== LASTI; LASTI = i; for (const c of MAIN) if (c.root.visible) suavizar(c, T, corte); }
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sharp.value = +(QS.get('sharp') ?? .6); grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .38); bloom.strength = Math.min(bloom.strength, BLOOMMAX); ao.enabled = QS.get('ao') !== '0'; }
  if (BW > 0) { grade.uniforms.sat.value *= 1 - BW; grade.uniforms.sharp.value += BW * .6; }
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .82, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (s.zoom === 'hook') { const e1 = clamp(lt / .2), e2 = clamp((lt - .2) / Math.max(.3, d - .2)); camera.fov *= lerp(.5, 1, easeOut(e1)) * lerp(1, .8, easeInOut(e2)); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .62, e2); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.2; grade.uniforms.vig.value = .5; grade.uniforms.sat.value = 1.3; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  sh(SHC ?? camera.position.clone().addScaledVector(dir, Math.min(60, Math.max(14, camera.position.distanceTo(CAMT)))), SHR);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25);
  sun.castShadow = sun.intensity >= .45; SKY.position.copy(camera.position); SKY.material.uniforms.time.value = T;
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0016 * clamp((40 - fd) / 24 + .25); bokeh.uniforms.maxblur.value = .012; bokeh.enabled = HQ && QS.get('dof') !== '0' && DOF > 0; }
  desenfoqueMov(camera, grade, T, { base: grade.uniforms.blurAmt.value });
  const _rest = quitarEstorbos(scene, camera, [CAMT, CAMT.clone().add(V(0, 2.5, 0)), CAMT.clone().add(V(0, -2, 0))], { margen: 1, filtro: o => !!o.userData.estorbo });
  const _rest2 = quitarDelante(); if (window.__HOOK) window.__HOOK(); composer.render(); _rest(); _rest2(); BLUR = 0; SHR = 70; SHC = null;
}
// postes, farolas y buzones entre la cámara y lo principal: fuera si caen en el encuadre central y por delante
let ESTORBOS = null; const _v = V(0, 0, 0), _f = V(0, 0, 0);
function quitarDelante() { scene.updateMatrixWorld(); if (!ESTORBOS) { ESTORBOS = []; scene.traverse(o => { if (o.isMesh && o.userData.estorbo) ESTORBOS.push(o); }); }
  const off = []; camera.getWorldDirection(_f); const dT = camera.position.distanceTo(CAMT) - 1.5;
  for (const o of ESTORBOS) { let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) { vis = false; break; } if (!vis) continue;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); o.getWorldPosition(_v); const d = _v.clone().sub(camera.position).dot(_f); if (d <= 0 || d > dT) continue;
    _v.project(camera); if (Math.abs(_v.x) < .8) { o.visible = false; off.push(o); } }
  return () => { for (const o of off) o.visible = true; }; }
let BLUR = 0, LASTI = -1, CAMFREE = 0;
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
  if (tr === 'P') { octx.filter = `blur(${(a * 10).toFixed(1)}px) saturate(${1 + a}) hue-rotate(${(a * 25).toFixed(0)}deg)`; const sc = 1 + a2 * .15; octx.scale(sc, sc); }
  if (tr === 'G') { const r = RNG(Math.floor(T * FPS)); octx.translate((r() - .5) * a * 120, 0); }
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  if (tr === 'G' && a > .2) { const r = RNG(Math.floor(T * FPS) + 7); for (let k = 0; k < 6; k++) { const y = (r() - .5) * H, h = 20 + r() * 80; octx.drawImage(renderer.domElement, 0, (y + H / 2) * renderer.domElement.height / H, renderer.domElement.width, h * renderer.domElement.height / H, -W / 2 + (r() - .5) * 200 * a, y, W, h); } }
  octx.restore(); octx.filter = 'none';
  if (tr === 'P') { const g = octx.createLinearGradient(0, H * (1 - a * 1.4), 0, H); g.addColorStop(0, 'rgba(255,220,120,0)'); g.addColorStop(1, `rgba(255,236,170,${(a * .7).toFixed(3)})`); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  if (!QS.get('nocap')) { for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T); }
}
antiParpadeo(scene, o => !!o.userData.castRoot);
console.log('ready', performance.now() | 0); window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, applyPose, hp, linus, mama, hanna, emil, cam, renderer, composer, bloom, sun, grade, scene, camera, D, FB, BZ, ZI, FL, FD };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// portada 1: de día, desde la calle: Linus con los prismáticos en LA VENTANA; abajo, sus amigos pasan en bici y corriendo
shot(190, null, null, L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  const L2 = { ...L, lt: 0 }; radeln(ben, L2, BIKES[0], -3.2, 3.6, PI / 2, 0, 0, { mouth: 'laugh' }); corre(mila, L2, 3.6, 2.4, PI / 2 + .4, 0, 2); corre(hanna, L2, 6.2, 4.6, PI / 2 + .3, 0, 4);
  cam([.8, 2.6, 15.5], [0, 5.4, -6], 54); });
// portada 2: de noche: Linus en la ventana encendida, los vecinos con linternas buscando abajo
shot(200, null, null, L => { night(2); use('D'); mond(30); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); lp(1, w.x, w.y + .4, w.z + 2.5, 6, 0xffc070, 8);
  const L2 = { ...L, lt: 0 }; [[foerster, -2.6, -1, PI + .5], [baeuerin, 3, -2.4, PI - .5], [OLD[0], -6, -3.4, PI + .3]].forEach(([p, x, z, ry], i) => { anda(p, L2, x, z, ry, 0, i, { expr: 'worried', mouth: 'o' }); conLampe(p, L, i, { sweep: 0, down: 2.5 }); });
  cam([.6, 2.6, 14], [0, 5.4, -6], 54); });
// portada 3 (vista por los prismáticos): de noche, Emil dormido arriba en el Hochsitz abrazado a su peluche, iluminado por la linterna de abajo; luna detrás
shot(210, null, null, L => { night(1); use('FD'); const hs = HSW(); const b = HSB(.4); const c = sit(emil, b.x, SEAT, b.z, HRY, L, { headX: .45, headZ: .3, aLx: 1.1, aRx: 1.1, aLz: -.5, aRz: -.5, aLe: 1.3, aRe: 1.3 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); attach(KUSCHEL, c.spine, [0, .8, 1], [0, 0, 0], .7);
  zzz(c, L); lp(0, b.x, 10.6, b.z + 2.2, 20, 0xfff0c0, 10); lp(1, b.x, 12, b.z + 5, 12, 0x8aa8ff, 14);
  cam([b.x - 2.8, 9.8, b.z + 11], [b.x, 9.4, b.z], 40); });
// portada 3 (fondo): Linus en su ventana de noche, de cerca, con los prismáticos en los ojos
shot(220, null, null, L => { night(2); use('D'); mond(30); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); lp(1, w.x, w.y + .4, w.z + 2.5, 8, 0xffc070, 8);
  cam([w.x + .3, w.y + .1, w.z + 7], [w.x, w.y + .1, w.z], 44); });
S.sort((a, b) => a.t0 - b.t0); for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : 1e9; S[S.length - 5].t1 = 190;

