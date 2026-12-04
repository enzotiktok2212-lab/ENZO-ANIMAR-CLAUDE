// HASE — «In dieser Stadt kommst du nach deinem Tod als Hase zurück» y solo dices tu última palabra. Onkel Bernd grita «PATRICK!».
// Motor de uhrmann (supermuestreo, AO, sombras 4096, cielo con nubes, gestos y suavizado de recursos/) + HDRI de Poly Haven, PBR y sfx grabados.
// Mundo nuevo: HASELBACH, barrio de Klinker del norte + casa abandonada (hasewelt.js); reparto nuevo con conejos (hasevolk.js).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs } from './ebwelt.js';
import { cargarPBR, nacht, funkenPool } from './uwelt.js';
import { cargarHase, strasse, friedhof, bingosaal, esszimmer, schlafzimmer, amt, polizeiwache, hailo, taube, spukLicht, FX, BX, EX as EZX, SX, AMX } from './hasewelt.js';
import { makeHase, orejas, BUNNY_FUR, makeIch, makeMama, makePapa, makeBernd, makePolizist, makeBeamtin, makePostbote, PELO } from './hasevolk.js';
import { makeVolk, PELOS_EXTRA } from './uvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';
import { loadEnv, cloudLayer, loadPelos, ponPelo } from '../recursos/recursos.js';
import { usarMotor, quitarEstorbos, gesto, ponGesto, reaccionEn, pop, aterrizar, suavizar, movCam, curva, impacto, desenfoqueMov, burstAt, loopFx, resetBursts } from '../recursos/anim.js';
import { antiParpadeo } from '../recursos/estabilidad.js';
usarMotor({ applyPose });
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 88.74, U = W / 720, PI = Math.PI;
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
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF;
// ---------- escenarios ----------
// STRASSE (x = 0): calle a lo largo de x; nuestra casa en (0, -12.5) mirando a +z (puerta z ≈ -12), la casa abandonada enfrente en (0, 12.5) mirando a -z,
// LA VENTANA arriba a la izquierda vista desde la calle en (≈4.2, 9.6, 12.3). Polizeiwache en x = 150. FRIEDHOF (FX), BINGOSAAL (BX), ESSZIMMER (EX), SCHLAFZIMMER (SX), AMT (AMX).
await cargarPBR(); await cargarHase();
const ST = strasse(scene), FH = friedhof(scene), BI = bingosaal(scene), EZ = esszimmer(scene), SZ = schlafzimmer(scene), AM = amt(scene); const PW = polizeiwache(ST.g, 150, -12.5);
const NUBEN = await cloudLayer({ n: 34, y: 190, r: 650, size: [140, 280] }); scene.add(NUBEN.group);
const SETS = { ST: ST.g, FH: FH.g, BI: BI.g, EZ: EZ.g, SZ: SZ.g, AM: AM.g };
for (const k in SETS) outline(SETS[k], OS);
for (const k of ['ST', 'FH']) SETS[k].traverse(o => { if (!o.isMesh) return; const p = o.geometry.parameters || {}; if (o.geometry.type === 'CylinderGeometry' && p.radiusTop < .5 && p.height > 5) o.userData.estorbo = true; });
for (const l of ST.LAMPS) l.traverse(o => { if (o.isMesh) o.userData.estorbo = true; });
const ENV = await loadEnv(renderer, ['german_town_street', 'blaubeuren_night', 'residential_garden', 'small_empty_house', 'dresden_square']);
// ---------- reparto ----------
const bernd = makeHase(scene, { fur: 0x7a7a86, belly: 0xc8c4c0, stache: 0x6a3a1a, brow: '#2a2a2a', seed: 3301, scale: .82 });
const oma = makeHase(scene, { fur: 0xf6f4f0, belly: 0xffffff, feet: 0xf0ece6, glasses: 1, pearls: 1, seed: 3302, scale: .78, iris: '#3a5a8a' });
const HASEN = BUNNY_FUR.map((f, i) => makeHase(scene, { fur: f, belly: i % 2 ? 0xf4f0ea : 0xe8dcc8, seed: 3310 + i, scale: .7 + (i % 3) * .05, stache: i === 6 ? 0xd8d8d8 : undefined, glasses: i === 4 }));
const ich = makeIch(scene), mama = makeMama(scene), papa = makePapa(scene), berndM = makeBernd(scene), poli = makePolizist(scene), beamtin = makeBeamtin(scene), postb = makePostbote(scene);
kitFace(bernd, 'mustache'); kitFace(oma, 'girl'); HASEN.forEach((h, i) => kitFace(h, ['plain', 'girl', 'kid', 'hero', 'girl', 'mustache', 'plain', 'kid'][i]));
kitFace(ich, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'hero'); kitFace(berndM, 'mustache'); kitFace(poli, 'hero'); kitFace(beamtin, 'girl'); kitFace(postb, 'plain');
await loadPelos([...new Set([...Object.values(PELO), ...PELOS_EXTRA])]);
function pelo(c, id, o = {}) { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; }
const alt = () => {};
pelo(ich, PELO.ich, { y: .1, tint: 0x2a1a10 }); pelo(mama, PELO.mama, { tint: 0xa8602a }); pelo(papa, PELO.papa, {}); pelo(beamtin, PELO.beamtin, { solid: 0xb8b8bc });
for (const c of [mama, papa, berndM, poli, beamtin, postb]) c.spec.scale = c.spec.scale || .92;
const EX_ = Array.from({ length: 16 }, (_, i) => { const c = makeVolk(scene, i); kitFace(c, ['plain', 'hero', 'girl', 'mustache', 'girl', 'kid'][i % 6]); pelo(c, PELOS_EXTRA[i % PELOS_EXTRA.length], { scale: 1.05, tint: [null, 0x6a3a1a, null, 0xd8b060, null, 0x2a1a10][i % 6] ?? undefined }); return c; });
const KIDS = Array.from({ length: 6 }, (_, i) => { const c = makeVolk(scene, i + 40, { kid: true }); kitFace(c, ['kid', 'girl', 'kid', 'hero'][i % 4]); pelo(c, PELOS_EXTRA[(i * 3 + 1) % PELOS_EXTRA.length], { scale: 1.05 }); return c; });
const OLD = Array.from({ length: 8 }, (_, i) => { const c = makeVolk(scene, i + 60, { old: true }); kitFace(c, ['mustache', 'girl', 'plain', 'girl'][i % 4]); pelo(c, PELOS_EXTRA[(i * 7 + 2) % PELOS_EXTRA.length], { scale: 1.05, solid: [0xf4f4f6, 0xd8d8dc, 0xe8e8ec][i % 3] }); return c; });
const EX = EX_;
const MAIN = [bernd, oma, ich, mama, papa, berndM, poli, beamtin, postb];
const POOL = [...MAIN, ...HASEN, ...EX, ...KIDS, ...OLD];
POOL.forEach(c => { outline(c.root, OC); c.root.userData.castRoot = true; c.face.scale.set(1.02, 1, 1.02); });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
function G_(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
const LEITER = P_(hailo()), HEINZ = P_(taube());
const BRIEF = P_(new THREE.Group()); { box(1.6, 1.1, .06, mat(0xf8f4ec, { roughness: .9 }), .02, BRIEF, 0, 0, 0); const t = textPlane(1.3, .5, 160, 60, (c, w, h) => { c.fillStyle = '#1a1a2a'; c.font = `700 ${h * .42}px ${FONT}`; c.textAlign = 'center'; c.fillText('An: PATRICK ?', w / 2, h * .45); c.fillStyle = '#d8203a'; c.fillText('UNBEKANNT', w / 2, h * .92); }, .02); t.position.z = .04; BRIEF.add(t); }
const DAUBER = P_(new THREE.Group()); { cyl(.3, .3, 1.4, mat(0xd8205a, { roughness: .3 }), 12, DAUBER, 0, .7, 0); cyl(.32, .32, .3, mat(0xf4f4f4), 12, DAUBER, 0, 1.5, 0); }
const KARTE = P_(textPlane(2.4, 2.4, 192, 192, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a4ad8'; c.lineWidth = 4; for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(i * w / 5, 0); c.lineTo(i * w / 5, h); c.moveTo(0, i * h / 5); c.lineTo(w, i * h / 5); c.stroke(); } c.fillStyle = 'rgba(216,32,90,.85)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc((i + .5) * w / 5, (2 + .5) * h / 5, 15, 0, 7); c.fill(); } }, .02));
const KAROTTE = P_(new THREE.Group()); { const k = new THREE.Mesh(new THREE.ConeGeometry(.35, 2, 10), mat(0xf07a1a, { roughness: .6 })); k.rotation.x = PI; KAROTTE.add(k); for (let i = 0; i < 3; i++) { const l = box(.12, .8, .12, mat(0x3a9a3a), .03, KAROTTE, (i - 1) * .12, 1.3, 0); l.rotation.z = (i - 1) * .3; } }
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
  FUNK.hide(); ST.HS.unser.userData.door.rotation.y = 0; spukLicht(ST.SPUK, false, 0); PW.lb.material.emissiveIntensity = 2;
  for (const c of [bernd, oma, ...HASEN]) orejas(c, 0, 'idle');
  SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; resetBursts(scene);
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0; FILL.intensity = 0; EZ.T.visible = true; EZ.CH.forEach(c => c.visible = true); SZ.duv.position.y = 2.9;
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
const KEY = /^(Stadt|Tod|Hase|Hasen|Wort|allerletztes|Bernd|Freitag|PATRICK|Schnurrbart|Bingo|Sonntag|Oma|niemand|Abendessen|Bingosaal|vier|Bett|Einwohnermeldeamt|Polizei|Briefträger|Brief|Taube|Heinz|Tür|klopfen|Leiter|Hailo|ewig|allein|Fenster|gegenüber|elf|Jahren|Brettern|spukt|Licht|Fensterbrett|geschrien|Vorhang|innen)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .3; const FX2D = [];
// ---------- ayudas de esta pieza (hase) ----------
const strasse_ = (n = false, env) => { if (n) night(); else day(env); use('ST'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const yell = L => Math.sin(L.T * 30) > -.3 ? 'talk_wide' : 'o';
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const frage = (L, txt, t0 = 0, c = ich, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
// conejo: pone, orejas vivas, cola que tiembla, respira
function hase(c, L, x, y, z, ry = 0, o = {}) { put(c, x, y, z, ry); orejas(c, L.T, o.ears || 'idle', 1); if (c.props.tail) c.props.tail.position.x = Math.sin(L.T * 9) * .06; const b = 1 + Math.sin(L.T * 3.2 + c.seed) * .015; c.spine.scale.set(b, b, b); boca(c, o.boca ?? 0, L); return c; }
// boca del conejo: 0 cerrada, 1 abierta del todo (el diente baja con el labio de arriba)
function boca(c, k, L) { const m = c.props.boca; if (!m) return; m.visible = k > .02; m.scale.set(1, Math.max(.01, k), 1); if (c.props.diente) c.props.diente.position.y = .31 + k * .06; }
// saltito de conejo (fase continua): altura h, f saltos/s
const hop = (c, L, base = 0, h = .7, f = 2.2, o = {}) => { const p = (L.T * f + (o.ph ?? 0)) % 1, y = Math.sin(p * PI) * h; c.root.position.y = base + y; act(c, L, [[0, { lLx: -y * .8, lRx: -y * .8, lLk: y * .9, lRk: y * .9, aLx: .4 + y * .6, aRx: .4 + y * .6, crouch: p > .9 || p < .1 ? .12 : 0 }]]); return y; };
// rayos de velocidad (2D) del grito y del susto
function rayos(L, k = 1, col = '255,255,255') { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2 + r() * .05, r0 = 300 + r() * 220, r1 = r0 + 260 + r() * 500; c.strokeStyle = `rgba(${col},${(.22 + r() * .35) * k})`; c.lineWidth = 4 + r() * 10; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
// «PATRICK!»: el conejo se estira, orejas de punta, boca enorme, temblor, rayos y golpe de cámara
function grita(c, L, o = {}) { const e = clamp(L.lt / .12); orejas(c, L.T, 'up', 1); c.root.position.y += Math.abs(Math.sin(L.T * 40)) * .08;
  act(c, L, [[0, { lean: -.08, headX: -.32, aLx: -.3, aRx: -.3, aLz: .35, aRz: .35, aLe: .2, aRe: .2, crouch: .08 }], [.08, { lean: -.22, headX: -.42, aLx: -.6, aRx: -.6, aLz: .7, aRz: .7, sx: .1 }]]);
  cara(c, L.T, { eyes: 'squint', mouth: 'talk_wide', expr: 'angry', noBlink: true }); boca(c, .95 + Math.sin(L.T * 26) * .12, L); if (o.rayos !== false) rayos(L, e); SHAKE = Math.max(SHAKE, .5 * (1 - clamp(L.lt / .6))); }
// cámara frontal a la cara de un conejo (más cerca que onFace: su cabeza es pequeña)
function caraHase(c, d, dy = 0, side = 0, fov = 40, k = 0, d2 = null) { onFace(c, d, dy, side, fov, k, d2); }
// conejos de relleno: siempre distintos
const H_ = i => HASEN[i % HASEN.length];
// nuestra puerta / la casa abandonada
const UNS = V(0, 0, -9), SPUKP = V(0, 0, 9), FENSTER = () => wpos(ST.SPUK.WG);
const openDoor = (d, k) => { d.rotation.y = lerp(0, -1.9, easeOut(clamp(k))); };
// el cuarto de noche
function szNacht(moon = 30, lamp = 0) { inside(.18, 6); use('SZ'); lp(0, SX - 7, 8, -9, moon, 0x9ab8ff, 26); if (lamp) lp(1, SX + 6.5, 5.6, -8.4, lamp, 0xffc070, 16); }
// confeti / chispas
const funk = (L, p, t0 = 0, n = 30) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray ? p.toArray() : p, { size: 1.4 }); };
// gente de la familia a la mesa (sentados)
function familieAmTisch(L, o = {}) { inside(1, 34); use('EZ'); const s = [[mama, -3, 3.8, PI], [papa, 1.5, 3.8, PI], [ich, -1.5, -3.8, 0], [OLD[1], 3, -3.8, 0]];
  for (const [c, dx, dz, ry] of s) { sit(c, EZX + dx, 2.4, dz * .95, ry, L, { aLx: .6, aRx: .7, aLe: 1.2, aRe: 1.0 }); } return s; }
// luz de relleno sobre la fachada de la casa abandonada (atardecer cálido / luna fría)
const spukFill = (n = false) => { if (n) { lp(2, 0, 9, 4, 120, 0x9ab8ff, 30); lp(3, 6, 4, 7, 60, 0x7a9aff, 18); } else { lp(2, 0, 9, 4, 140, 0xffc890, 30); lp(3, 6, 4, 7, 70, 0xffa060, 20); } };
// acostado boca arriba con la cabeza sobre la almohada (zHead) y la manta por encima del cuerpo
function acostado(c, x, y, zHead, L) { put(c, x, 0, 0, 0); act(c, L, [[0, { aLx: .1, aRx: .1 }]]); const h = hp(c).y; c.root.rotation.x = -PI / 2; c.root.position.set(x, y, zHead + h); SZ.duv.position.y = 3.7; return c; }
// salón sin la mesa (para planos de grupo de pie)
const sinTisch = () => { EZ.T.visible = false; EZ.CH.forEach(c => c.visible = false); };
// ---------- a: gancho, la regla, Onkel Bernd, el bigote, Oma y el bingo (0 – 20,10 s) ----------
// 1 «In dieser Stadt»: GANCHO. Cementerio de día: conejos sentados sobre las tumbas; de una tumba sale un conejo nuevo con un estallido de tierra
shot(0, 'Z', 'hook', L => { day('residential_garden'); use('FH'); const gr = FH.GR;
  [[gr[5 + 11], 0], [gr[4 + 11], 1], [gr[6 + 11], 2], [gr[3 + 22], 3], [gr[7 + 22], 5], [gr[5 + 22], 6]].forEach(([g, i]) => { const c = hase(H_(i), L, g.x, g.top - .2, g.z - 1.6, Math.sin(i) * .3, { ears: i % 2 ? 'flap' : 'idle' }); act(c, L, [[0, sitPose({ aLx: .8, aRx: .8 })]]); c.root.position.y = g.top - .2 - 2.05 * .75 + .1; cara(c, L.T, { expr: 'happy', mouth: i % 2 ? 'smile' : 'o' }); });
  const g0 = gr[5]; const up = easeOut(kk(L, .15, .5)); const c = hase(H_(7), L, g0.x, lerp(-2.6, 0, up), g0.z, 0, { ears: at(L, .45) ? 'flap' : 'up' }); act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  dust(V(g0.x, 0, g0.z), .15, L.lt + .15, 14, 1.2); if (at(L, .2)) burstAt(scene, 'poof', L.lt - .2, [g0.x, .4, g0.z + 1.2], { size: 1.3 });
  NB('TOT = HASE', L, .25, 'gold', .16, .9); const e = easeOut(L.k); cam([FX + lerp(4, 1.5, e), lerp(9, 5.2, e), g0.z + lerp(17, 11, e)], [g0.x, 2.6, g0.z - 2], 50); },
  [[0, 'birds', .5], [.2, 'dirt', .9], [.25, 'pop', .8]]);
// 2 «kommst du nach deinem Tod»: primer plano de la tumba: la tierra se abre y asoma un conejo gris claro (orejas primero)
shot(.90, 'W', null, L => { day('residential_garden'); use('FH'); const g0 = FH.GR[4]; const up = easeOut(kk(L, .05, .7)); const c = hase(H_(6), L, g0.x, lerp(-3.2, -.2, up), g0.z + .2, 0, { ears: up < .9 ? 'up' : 'flap' });
  act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3 }], [.7, { aLx: .4, aRx: 1.4, aRz: -.2, aRe: 1.4 }]]); cara(c, L.T, { expr: at(L, .7) ? 'happy' : 'shock', mouth: at(L, .7) ? 'open_smile' : 'o' });
  dust(V(g0.x, 0, g0.z + .5), .03, L.lt + .05, 7, .6); const e = easeInOut(L.k); cam([g0.x + lerp(-2, 1, e), lerp(2.2, 3.4, e), g0.z + lerp(10.2, 9, e)], [g0.x, 2, g0.z], 44); },
  [[.05, 'dirt', .8], [.7, 'boing', .5]]);
// 3 «als Hase zurück»: en la calle, un abuelo con bastón se convierte en conejo con una nube mágica
shot(1.97, 'F', 'punch', L => { strasse_(); const p = V(-8, 0, 2); const t = .32; if (!at(L, t)) { const o = put(OLD[0], p.x, 0, p.z, .3); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'happy' }); }
  else { const c = hase(H_(3), L, p.x, 0, p.z, .3, { ears: 'flap' }); hop(c, L, 0, .5, 2.4); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); }
  if (L.lt > t - .1 && L.lt < t + .9) burstAt(scene, 'poof', L.lt - t, [p.x, 2.2, p.z + .6], { size: 1.5 }); funk(L, V(p.x, 3, p.z), t);
  crowdBox(L, -22, 14, -7.5, -5.5, 6, 3, { mode: i => ['walk', 'look', 'shock', 'walk', 'point', 'look'][i], avoid: [[p.x, p.z]] });
  NB('ALS HASE ZURÜCK', L, .35, 'big', .17, .85); const e = easeOut(L.k); cam([p.x + lerp(5, 3, e), lerp(5, 4.4, e), p.z + lerp(12, 10, e)], [p.x, 2.4, p.z], 46); },
  [[.32, 'magic_hit', .9], [.34, 'poof', .7]]);
// 4 «Und sagen kannst du nur noch»: un conejo marrón abre la boca para hablar… y solo sale un bocadillo vacío
shot(3.11, 'S', null, L => { strasse_(); const c = hase(H_(0), L, 3, 0, 1, -.3, { ears: 'idle' }); act(c, L, [[0, { aRx: 1.2, aRe: 1.2, aRz: .2, headY: .2 }], [.6, { aRx: 1.8, aRe: .6, aLx: .9, aLe: 1.2, headX: -.1 }]]);
  cara(c, L.T, { expr: 'confused', mouth: Math.sin(L.T * 14) > 0 ? 'o' : 'flat' }); if (at(L, .45)) bubble(c, '…?', (L.lt - .45) * 3, 1.4);
  crowdBox(L, -12, 18, -8, -6, 4, 7, { mode: 'walk' }); const e = easeInOut(L.k); cam([3 + lerp(-2.5, -1, e), 3.2, 1 + lerp(8, 6.6, e)], [3, 2.0, 1], 44); },
  [[.45, 'bubble', .7]]);
// 5 «ein einziges Wort»: primer plano: levanta UN dedo; «1» gigante
shot(4.43, 'R', null, L => { strasse_(); const c = hase(H_(0), L, 3, 0, 1, -.1, { ears: 'up' }); act(c, L, [[0, { aRx: .4 }], [.12, { aRx: 2.6, aRz: -.15, aRe: .1, headX: -.12 }, { anti: 1 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  NB('NUR 1 WORT', L, .15, 'gold', .2, 1); caraHase(c, 4.4, .2, .4, 40, L.k, 3.8); },
  [[.15, 'pling', .8]]);
// 6 «dein allerletztes»: sobre su cabeza aparece el cartel «DEIN LETZTES WORT» (sube y se clava)
shot(5.71, 'I', 'slow', L => { strasse_(); const c = hase(H_(4), L, -2, 0, 1, .2, { ears: 'idle' }); act(c, L, [[0, { aLx: .3, aRx: .3, headX: -.15 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' });
  if (at(L, .1)) badge3('tag', 'DEIN LETZTES WORT', hp(c).add(V(0, 3.2, 0)), (L.lt - .1) * 2.4, 1.05); crowdBox(L, -16, 12, -8, -6, 4, 9, { mode: 'walk' });
  const e = easeInOut(L.k); cam([-2 + lerp(1.5, .5, e), lerp(3.4, 3.8, e), 1 + lerp(10, 8.4, e)], [-2, 3.2, 1], 46); },
  [[.1, 'drum_hit', .7]]);
// 7 «Mein Onkel Bernd ist»: nuestra calle de ladrillo; Bernd (gorra amarilla, bigote) sale al porche y saluda; cartel ONKEL BERND
shot(7.05, 'W', null, L => { strasse_(); const b = put(berndM, 0, .4, -8.2, 0); act(b, L, [[0, 'wave']]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); openDoor(ST.HS.unser.userData.door, 1);
  crowdBox(L, -20, 20, 3, 5.5, 4, 2, { mode: 'walk', ry: i => i % 2 ? PI / 2 : -PI / 2 }); NB('ONKEL BERND', L, .2, 'big', .2, .9);
  const e = easeOut(L.k); cam([lerp(6, 3, e), lerp(5.5, 4.6, e), lerp(9, 6.5, e)], [0, 3.6, -8.5], 48); },
  [[0, 'door_open', .6], [.2, 'pop', .6]]);
// 8 «letzten Freitag gestorben»: Bernd en la escalera Hailo limpiando el canalón… y se cae (física: cae con giro y rebote)
shot(7.91, 'Z', null, L => { strasse_(); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const t0 = .35, ft = clamp(L.lt - t0, 0, .62);
  const b = put(berndM, 5, 0, -10); if (!at(L, t0)) { b.root.position.set(5, 6.0 + Math.sin(L.T * 6) * .1, -9.0); b.root.rotation.y = PI; act(b, L, [[0, { aRx: 2.6, aLx: 2.2, aRe: .3, aLe: .5, lLx: .4, lLk: .6, headX: -.3 }]]); cara(b, L.T, { expr: 'neutral' }); }
  else { const y = Math.max(0, 6.0 - 9.8 * ft * ft * 1.7), land = y === 0; b.root.position.set(5 + ft * 2.2, land ? .5 : y, -9.0 + ft * 3.4); b.root.rotation.set(land ? -PI / 2 : -ft * 2.4, PI, ft * 1.4); act(b, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .8, aRz: .8, lLx: .8 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' }); if (land) dust(V(b.root.position.x, 0, b.root.position.z), t0 + .58, L.lt, 10, .8); }
  NB('FREITAG', L, .1, 'red', .17, .95); const e = easeInOut(L.k); cam([lerp(15, 13, e), lerp(5.5, 4.5, e), lerp(5, 4, e)], [6, lerp(5.5, 2.5, e), -8.4], 50); },
  [[.35, 'whoosh_down', .8], [.85, 'thud', .9]]);
// 9 «Sein letztes Wort war»: Bernd-Hase sentado sobre su lápida, de brazos cruzados; zoom lento
shot(9.29, 'F', 'slow', L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z - 1.6, 0, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 })]]); c.root.position.y = g.top - 1.5;
  cara(c, L.T, { expr: 'angry', mouth: 'frown' }); NB('SEIN LETZTES WORT', L, .1, 'big', .17, .8); const e = easeInOut(L.k); cam([g.x + lerp(3, 1, e), lerp(5.8, 5.2, e), g.z + lerp(9, 6.5, e)], [g.x, g.top + .4, g.z - 1.6], 44); },
  [[0, 'birds', .4]]);
// 10 PATRICK! (cementerio): se pone de pie en la lápida y grita
shot(10.40, 'C', 'punch', L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, g.top - .1, g.z - 1.6, 0); grita(c, L); crowdBox(L, g.x - 12, g.x + 12, g.z - 10, g.z - 8, 0, 1);
  [[1, -6], [2, 6]].forEach(([i, dx]) => { const h = hase(H_(i), L, g.x + dx, 0, g.z - .5, -Math.sign(dx) * .6, { ears: 'back' }); act(h, L, [[0, 'cower']]); cara(h, L.T, { expr: 'scared', mouth: 'grimace' }); });
  caraHase(c, 5.2, .3, 0, 44, L.k, 4.4); }, [[0, 'whoosh_up', .5]]);
// 11 «Derselbe Schnurrbart»: primerísimo plano del bigote, que se mueve de lado a lado
shot(11.20, 'I', null, L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z + 2, 0, { ears: 'idle' }); act(c, L, [[0, { headZ: Math.sin(L.T * 5) * .12, headY: Math.sin(L.T * 2.5) * .15 }]]); cara(c, L.T, { expr: 'angry', mouth: Math.sin(L.T * 10) > 0 ? 'frown' : 'flat' });
  const hh = hp(c); cam([hh.x + lerp(.6, -.4, L.k), hh.y + .55, hh.z + lerp(3.4, 2.8, L.k)], [hh.x, hh.y + .35, hh.z], 40); NB('DERSELBE SCHNURRBART', L, .05, 'big', .18, .75); }, [[.1, 'boing', .4]]);
// 12 comparación: foto enmarcada de Bernd en vida junto al conejo (los dos con el mismo bigote)
shot(12.05, 'W', null, L => { inside(1, 34); use('EZ'); sinTisch(); const c = hase(bernd, L, EZX - 2.2, 0, -6, .25, { ears: 'grumpy' }); act(c, L, [[0, { aLx: 1.4, aLe: 1.8, aLz: -.3, aRx: .2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const m = put(berndM, EZX + 2.6, 0, -6.6, -.25); act(m, L, [[0, { aLx: 1.3, aLe: 1.8, aLz: -.3, aRx: .2 }]]); cara(m, L.T, { expr: 'angry', mouth: 'frown' }); m.root.scale.setScalar(.85);
  if (at(L, .1)) badge3('tag', 'FRÜHER', hp(m).add(V(0, 2.8, 0)), (L.lt - .1) * 3, .8); if (at(L, .25)) badge3('tag', 'JETZT', hp(c).add(V(0, 2.6, 0)), (L.lt - .25) * 3, .8);
  const e = easeInOut(L.k); cam([EZX + lerp(-1, .6, e), 4.6, lerp(7, 6, e)], [EZX + .2, 3.4, -6.2], 46); }, [[.1, 'pop', .6], [.25, 'pop', .6]]);
// 13 «Derselbe grimmige Blick»: cara gruñona en primer plano, una oreja doblada, ceño que baja
shot(12.80, 'R', null, L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z + 2, -.15, { ears: 'grumpy' }); act(c, L, [[0, { headX: .08, aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 }], [.5, { headX: .18, headY: -.15, aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 }]]);
  cara(c, L.T, { eyes: at(L, .5) ? 'squint' : 'angry', mouth: 'frown', noBlink: true }); NB('DERSELBE BLICK', L, .15, 'red', .19, .85); caraHase(c, 3.6, .1, -.4, 40, L.k, 3.0); }, [[.5, 'grumble', .6]]);
// 14 «Omas letztes Wort war»: Bingosaal: Oma-Hase blanca con gafas bajo el letrero BINGO de bombillas
shot(14.30, 'Z', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1.2 + (Math.sin(L.T * 8 + i) > 0 ? 1.4 : 0)); const c = hase(oma, L, BX, 0, -6, 0, { ears: 'idle' });
  act(c, L, [[0, { aRx: .6, aRe: 1.2, headY: Math.sin(L.T) * .2 }]]); cara(c, L.T, { expr: 'warm', mouth: 'smile' }); NB('OMAS LETZTES WORT', L, .1, 'big', .17, .8);
  const e = easeOut(L.k); cam([BX + lerp(2, .5, e), lerp(7.5, 5.5, e), lerp(9, 4, e)], [BX, lerp(7, 3.6, e), -8], 48); }, [[0, 'crowd_murmur', .4]]);
// 15 «Bingo»: Oma levanta su rotulador de bingo y el cartón; bocadillo BINGO!
shot(15.30, 'P', 'punch', L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1 + (Math.sin(L.T * 14 + i) > 0 ? 2 : 0)); const c = hase(oma, L, BX, 0, -6, 0, { ears: 'flap' });
  attach(DAUBER, c.aR.hand, [0, -.6, .3], [PI, 0, 0], .9); act(c, L, [[0, { aRx: .5, aLx: .5 }], [.2, { aRx: 2.8, aRz: -.2, aLx: 1.6, aLe: .6, headX: -.15 }, { anti: 1 }]]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' });
  if (at(L, .25)) bubble(c, 'BINGO!', (L.lt - .25) * 3, 1.6); caraHase(c, 4.8, .3, .5, 42, L.k, 4.2); }, [[.25, 'ding', .8], [.3, 'bubble', .5]]);
// 16 «Jetzt ist sie ein Hase»: Oma salta entre las mesas, los abuelos sonríen y le hacen sitio
shot(16.30, 'S', null, L => { inside(1, 30); use('BI'); const c = hase(oma, L, BX - 4 + L.lt * 3.4, 0, 1.8, PI / 2 - .7, { ears: 'flap' }); hop(c, L, 0, .8, 2.6); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' });
  [[0, -11, -.2], [1, -7, -.2], [2, 7, -.2], [3, 11, -.2]].forEach(([i, x]) => { const o = sit(OLD[i], BX + x, 2.4, -.6, 0, L, { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2 }); cara(o, L.T, { expr: 'happy', mouth: 'open_smile' }); });
  const e = easeInOut(L.k); cam([BX - 4 + L.lt * 3.4 + lerp(-1, 1, e), 4.6, 11], [BX - 4 + L.lt * 3.4, 2.4, 1.8], 46); }, [[.1, 'boing', .4], [.5, 'boing', .4]]);
// 17 «im Bingosaal»: plano general de la sala llena, bombo girando, bombillas
shot(17.30, 'G', null, L => { inside(1, 30); use('BI'); BI.cage.rotation.y = L.T * 3; BI.cage.rotation.x = L.T * 1.3; BI.BALLS.forEach((b, i) => b.position.set(Math.sin(L.T * 4 + i * 2) * 1, 3.6 + Math.cos(L.T * 5 + i) * 1, Math.cos(L.T * 3 + i * 1.7) * 1)); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1 + (Math.sin(L.T * 10 + i * .7) > 0 ? 1.8 : 0));
  OLD.forEach((o, i) => { if (i > 3) return; sit(o, BX + [-5.5, -3, 3, 5.5][i], 2.4, 1, 0, L, { aLx: .9, aRx: 1 + Math.sin(L.T * 3 + i) * .2, aLe: 1.2, aRe: 1.2 }); cara(o, L.T, { expr: 'happy' }); });
  const c = hase(oma, L, BX - 1, 0, -2.8, 0); act(c, L, [[0, { aRx: 1.3, aRe: 1 }]]); cara(c, L.T, { expr: 'happy' }); NB('BINGOSAAL', L, .15, 'gold', .16, .9);
  const e = easeInOut(L.k); cam([BX + lerp(-6, 6, e), 9, 15], [BX, 4, -6], 52); }, [[0, 'crowd_murmur', .5], [.2, 'bingo_balls', .6]]);
// 18 «und gewinnt trotzdem»: Oma de pie sobre la mesa con el cartón lleno; las bombillas se vuelven locas
shot(18.15, 'F', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = (Math.sin(L.T * 20 + i) > 0 ? 3 : .4)); const c = hase(oma, L, BX + 11, 3.4, 6, 0, { ears: 'up' }); hop(c, L, 3.4, .35, 3);
  attach(KARTE, c.aL.hand, [0, -.7, .5], [0, 0, 0], .9); act(c, L, [[0, { aLx: 2.6, aLe: .2, aRx: 2.6, aRz: -.4 }]]); cara(c, L.T, { eyes: 'happy', mouth: 'laugh' });
  [[0, 7.5], [1, 14.5]].forEach(([i, x]) => { const o = sit(OLD[i + 2], BX + x, 2.4, 7.6, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: 1.3, aRe: 1.3 }); o.root.rotation.y = 0; o.root.position.z = 4.2; cara(o, L.T, { expr: 'shock', mouth: 'o' }); });
  funk(L, V(BX + 11, 7, 6), .15); NB('GEWINNT!', L, .2, 'green', .17, 1); const e = easeOut(L.k); cam([BX + 11 + lerp(-2, 0, e), lerp(5, 6.5, e), 6 + lerp(11, 9, e)], [BX + 11, 5.4, 6], 46); }, [[.15, 'win', .8], [.2, 'cheer', .5]]);
// 19 «jeden Sonntag»: lluvia de confeti, todos aplauden; calendario con los domingos marcados
shot(19.05, 'I', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = (Math.sin(L.T * 16 + i) > 0 ? 2.6 : .6)); const c = hase(oma, L, BX + 11, 3.4, -2, 0, { ears: 'flap' }); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]]); hop(c, L, 3.4, .5, 3.2); cara(c, L.T, { eyes: 'happy', mouth: 'laugh' });
  [-8, -4, 4, 8].forEach((x, i) => { const o = put(OLD[i], BX + 11 + x * .75, 0, 1.5, -Math.sign(x) * .4); const j = Math.sin(L.T * 14 + i); act(o, L, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]]); cara(o, L.T, { expr: 'joy' }); });
  funk(L, V(BX + 8, 8, -2), 0); funk(L, V(BX + 14, 8, -2), .15); NB('JEDEN SONNTAG', L, .1, 'gold', .17, .9); const e = easeInOut(L.k); cam([BX + 11, lerp(6, 6.6, e), lerp(13, 11, e)], [BX + 11, 4.6, -2], 48); }, [[0, 'clap', .6], [.1, 'confetti', .6]]);
// ---------- b: nadie conoce a ningún Patrick, la ráfaga de gritos, la búsqueda (20,10 – 46,55 s) ----------
// 20 «Aber niemand in unserer Familie»: la familia en el salón se mira y se encoge de hombros; «?» sobre las cabezas
shot(20.10, 'W', null, L => { inside(1, 34); use('EZ'); sinTisch(); const fam = [[mama, -2.1, 0], [papa, 0, 0], [ich, 2, 0]];
  fam.forEach(([c, x], i) => { put(c, EZX + x, 0, -1, (x > 0 ? -.2 : .2)); act(c, L, [[0, { aLx: .2, aRx: .2 }], [.3 + i * .08, { aLx: .7, aRx: .7, aLz: .5, aRz: .5, aLe: 1.5, aRe: 1.5, headY: Math.sin(i * 2) * .4 }, { anti: 1 }]]); cara(c, L.T, { expr: 'confused', mouth: 'wavy' });
    if (at(L, .35 + i * .08)) badge3('q', '?', hp(c).add(V(0, 2.4 * (c.spec.scale || 1), 0)), (L.lt - .35 - i * .08) * 3, .55); });
  const e = easeInOut(L.k); cam([EZX + lerp(-1, 1, e), 4.8, lerp(10.6, 9.6, e)], [EZX, 3.4, -1], 50); }, [[.35, 'pop', .5], [.5, 'pop', .5]]);
// 21 «kennt einen»: un árbol genealógico en la pared: ningún Patrick; cartel PATRICKS: 0
shot(21.10, 'Z', null, L => { inside(1, 34); use('EZ'); sinTisch(); const c = put(papa, EZX - 4, 0, -8, .4); act(c, L, [[0, { aRx: 1.7, aRz: -.2, aRe: .1, headY: -.4 }]]); cara(c, L.T, { expr: 'confused', mouth: 'o' }); const k = put(ich, EZX - 1, 0, -7, .1); act(k, L, [[0, { aLx: .8, aLe: 1.8, headX: .1 }]]); cara(k, L.T, { expr: 'worried' });
  NB('FAMILIE: 0 PATRICKS', L, .15, 'red', .2, .8); const e = easeOut(L.k); cam([EZX + lerp(-1, -2.5, e), 4.8, lerp(4, 2.6, e)], [EZX - 2.6, 3.6, -8], 46); }, [[.15, 'buzzer_wrong', .7]]);
// 22 PATRICK! en el salón, sobre la mesa
shot(22.50, 'C', 'punch', L => { inside(1, 34); use('EZ'); const c = hase(bernd, L, EZX, 3.6, 0, 0); grita(c, L); EZ.T.children.forEach((o, i) => { if (i > 6 && o.isMesh && o.geometry.type === 'SphereGeometry') o.position.y += Math.abs(Math.sin(L.T * 30 + i)) * .2 * (1 - L.k); });
  caraHase(c, 5, .2, 0, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4]]);
// 23 «Onkel Bernd kannte nicht mal einen»: álbum de fotos: Bernd en vida rodeado de amigos… ningún Patrick (cartel con X)
shot(23.40, 'S', null, L => { strasse_(); const b = put(berndM, -18, 0, -7.4, .2); act(b, L, [[0, { aRx: 1.2, aRe: 1.4, aRz: .3, headY: .3 }]]); cara(b, L.T, { expr: 'angry', mouth: lips(L, 23.4, 24.95, 'frown') });
  crowdBox(L, -27, -22, -9.6, -8.6, 2, 2, { mode: 'talk' }); crowdBox(L, -14, -9, -9.6, -8.6, 2, 2, { mode: 'talk' }); NB('BERND KANNTE: 0', L, .25, 'red', .18, .8); if (at(L, .6)) badge('x', '', W * .8, H * .2, (L.lt - .6) * 3, 1, .5);
  const e = easeInOut(L.k); cam([-18 + lerp(-2, 1, e), 4.8, lerp(4, 2.4, e)], [-18, 3.4, -7.4], 50); }, [[.6, 'buzzer_wrong', .6]]);
// 24 PATRICK! en el porche, el cartero da un salto
shot(24.95, 'F', 'punch', L => { strasse_(); const c = hase(bernd, L, 0, .4, -8.2, 0); grita(c, L); const p = put(postb, 3.2, 0, -5.5, -.9); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); p.root.position.y = Math.max(0, Math.sin(L.lt * 6)) * .8;
  caraHase(c, 5.2, .4, -.5, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4]]);
// 25 «Beim Abendessen»: la familia cenando (asado, patatas, lombarda); Bernd-Hase sentado en la cabecera
shot(25.80, 'I', null, L => { familieAmTisch(L); const c = hase(bernd, L, EZX - 6.5, 0, 0, PI / 2, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: .7, aRx: .7, aLe: 1.2, aRe: 1.2 })]]); c.root.position.y = sitY(c, 2.4) + .9; cara(c, L.T, { expr: 'angry', mouth: 'flat' });
  [mama, papa, ich].forEach((p, i) => { act(p, L, [[0, sitPose({ aRx: .9 + Math.sin(L.T * 5 + i) * .4, aRe: 1.4, aLx: .6, aLe: 1.2 })]]); cara(p, L.T, { expr: 'happy', mouth: Math.sin(L.T * 7 + i) > .3 ? 'talk' : 'smile' }); });
  NB('ABENDESSEN', L, .1, 'big', .17, .85); const e = easeInOut(L.k); cam([EZX + lerp(12.4, 11.4, e), 7.4, lerp(-1, 1, e)], [EZX - 1.5, 3.6, 0], 50); }, [[0, 'cutlery', .7]]);
// 26 PATRICK! en la cena: las patatas saltan del plato, la familia se cae hacia atrás
shot(26.95, 'G', 'punch', L => { familieAmTisch(L); const c = hase(bernd, L, EZX - 6.5, 3.6, 0, PI / 2); grita(c, L); [mama, papa, ich, OLD[1]].forEach((p, i) => { act(p, L, [[0, sitPose({ aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lean: -.2 })]]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); });
  EZ.T.children.forEach((o, i) => { if (o.isMesh && o.geometry.type === 'SphereGeometry') o.position.y = 3.95 + Math.max(0, Math.sin(clamp(L.lt * 3) * PI)) * (1.5 + (i % 3) * .6); });
  const hh = hp(c); cam([hh.x + 6.6, hh.y + 1.4, hh.z + lerp(.8, .4, L.k)], [hh.x, hh.y - .2, hh.z], 44); }, [[0, 'whoosh_up', .4], [.1, 'plates', .7]]);
// 27 «Im Bingosaal»: Bernd-Hase sentado en la mesa del bingo
shot(27.85, 'W', null, L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 9.6, 3.4, -2.2, 0, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6 })]]); c.root.position.y = 3.4 - 2.05 * .82 + 1.1; cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const o = hase(oma, L, BX + 12.4, 3.4, -2.2, -.2, { ears: 'idle' }); attach(DAUBER, o.aR.hand, [0, -.6, .3], [PI, 0, 0], .9); act(o, L, [[0, { aRx: 1.1 + Math.sin(L.T * 8) * .2, aRe: 1.3 }]]); cara(o, L.T, { expr: 'happy', mouth: 'smile' });
  const e = easeInOut(L.k); cam([BX + 11 + lerp(-3, 0, e), 6.4, lerp(8, 6.4, e)], [BX + 11, 4.6, -2.2], 46); }, [[0, 'crowd_murmur', .4]]);
// 28 «direkt neben Oma»: los dos juntos; flecha NEBEN OMA
shot(28.85, 'R', null, L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 10.2, 3.4, -2.2, .15, { ears: 'grumpy' }); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const o = hase(oma, L, BX + 12.2, 3.4, -2.2, -.15, { ears: 'idle' }); act(o, L, [[0, { aLx: 1.6, aLe: .4, aLz: .1, headY: .4 }]]); cara(o, L.T, { expr: 'warm', mouth: 'smile' });
  if (at(L, .2)) badge3('tag', 'NEBEN OMA', hp(o).add(V(-.8, 2.6, 0)), (L.lt - .2) * 3, .8); const e = easeOut(L.k); cam([BX + 11.2, 7.2, lerp(8, 7, e)], [BX + 11.2, 6.4, -2.2], 46); }, [[.2, 'pop', .6]]);
// 29 PATRICK! en el bingo: a Oma se le vuelan las gafas y los cartones salen volando
shot(30.10, 'C', 'punch', L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 10.2, 3.4, -2.2, .15); grita(c, L); const o = hase(oma, L, BX + 12.2, 3.4, -2.2, -.5, { ears: 'back' }); act(o, L, [[0, { aLx: 2.2, aRx: 2.2, aLz: .6, aRz: .6, lean: -.2 }]]); cara(o, L.T, { expr: 'shock', mouth: 'o' });
  const ft = L.lt; const k = show(KARTE, BX + 12 + ft * 2, 3.6 + ft * 4 - ft * ft * 4, -1.6 + ft, 0); k.rotation.set(ft * 6, ft * 4, 0);
  const hh = hp(c); cam([hh.x + 1, hh.y + .8, hh.z + lerp(5.6, 4.8, L.k)], [hh.x + .8, hh.y - .1, hh.z], 46); }, [[0, 'whoosh_up', .4], [.05, 'paper', .6]]);
// 30 «Um vier Uhr nachts»: mi cuarto de noche; el despertador marca 4:00; duermo
shot(31.30, 'B', null, L => { szNacht(30, 0); const k = acostado(ich, SX, 3.9, -8.6, L); cara(k, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); SZ.duv.scale.y = 1 + Math.sin(L.T * 2) * .05;
  NB('4:00', L, .1, 'red', .17, 1.1); const e = easeInOut(L.k); cam([SX + lerp(3.5, 2.5, e), lerp(8.5, 7.5, e), lerp(1, -1, e)], [SX, 3.8, -8.4], 44); }, [[0, 'clock_tick', .7], [.1, 'owl', .4]]);
// 31 «am Ende von meinem Bett»: a los pies de la cama, dos ojos brillando: Bernd-Hase mirándome
shot(32.44, 'Z', 'slow', L => { szNacht(16, 0); const c = hase(bernd, L, SX, 2.6, 2.6, PI, { ears: 'grumpy' }); act(c, L, [[0, { aLx: .3, aRx: .3, headX: .15 }]]); cara(c, L.T, { eyes: 'angry', mouth: 'frown', noBlink: true }); lp(1, SX, 4.6, 6, 6, 0x6a8aff, 14);
  const k = acostado(ich, SX, 3.9, -8.6, L); cara(k, L.T, { eyes: 'closed', noBlink: true });
  NB('AM BETTENDE', L, .2, 'big', .17, .8); const e = easeIn(L.k); cam([SX, lerp(6.4, 5.8, e), -8 + lerp(0, 2, e)], [SX, 4.4, 2.6], 46); }, [[.1, 'creak', .7]]);
// 32 PATRICK! a las 4: yo salto de la cama gritando; el conejo grita en el borde
shot(34.00, 'F', 'punch', L => { szNacht(30, 18); const c = hase(bernd, L, SX, 2.6, 2.6, PI); grita(c, L, { rayos: true }); const k = put(ich, SX - 1.5, 2.4 + Math.max(0, Math.sin(clamp(L.lt * 2.4) * PI)) * 2.6, -4, 0); act(k, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .7, aRz: .7, lLx: .6, lRx: -.4 }]]); cara(k, L.T, { expr: 'shock', mouth: 'o' });
  const hh = hp(c); cam([hh.x + 2.4, hh.y + 1.2, hh.z - 6], [hh.x, hh.y, hh.z - 1], 52); }, [[0, 'whoosh_up', .4], [.05, 'scream_kid', .4]]);
// 33 «Also haben wir gesucht»: Papa y yo salimos a la calle con una lupa y una linterna; Bernd-Hase saltando detrás
shot(34.95, 'W', null, L => { strasse_(); const x0 = -6 + L.lt * 2.6; const p = put(papa, x0, 0, 1.2, PI / 2 - .4); act(p, L, [[0, walkP(L.T, 0)]]); cara(p, L.T, { expr: 'determined' }); const k = put(ich, x0 + 2.4, 0, 2.8, PI / 2 - .5); act(k, L, [[0, { ...walkP(L.T, 1), aRx: 1.6, aRe: .3 }]]); cara(k, L.T, { expr: 'determined', mouth: 'flat' });
  const c = hase(bernd, L, x0 - 3, 0, 2.2, PI / 2 - .4, { ears: 'idle' }); hop(c, L, 0, .5, 2.6); c.root.position.x = x0 - 3; cara(c, L.T, { expr: 'angry' }); crowdBox(L, -18, 22, -8, -6, 4, 6, { mode: 'look' });
  NB('DIE SUCHE', L, .2, 'gold', .17, .9); const e = easeInOut(L.k); cam([x0 + 6, 4.4, 12], [x0 + .6, 2.8, 1.8], 48); }, [[0, 'footsteps', .6]]);
// 34 «Im Einwohnermeldeamt»: la funcionaria en el mostrador teclea «PATRICK»
shot(36.30, 'S', null, L => { inside(1.1, 34, 'small_empty_house'); use('AM'); const b = put(beamtin, AMX - 1.5, 0, -6.6, .25); act(b, L, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.5, aRe: 1.5, aLz: -.1 + Math.sin(L.T * 22) * .05, aRz: -.1 - Math.sin(L.T * 24) * .05, headY: .4 }]]); cara(b, L.T, { expr: 'neutral', mouth: 'flat' });
  AM.screen('PATRICK'.slice(0, Math.floor(clamp(L.lt / .8) * 7)), 0);
  NB('EINWOHNERMELDEAMT', L, .1, 'big', .15, .62); const e = easeInOut(L.k); cam([AMX + lerp(-3.5, -2, e), 5.8, lerp(5, 3.8, e)], [AMX - .8, 4.2, -5.6], 48); }, [[0, 'typing', .8]]);
// 35 «gibt es keinen»: el monitor: 0 TREFFER en rojo
shot(37.30, 'I', null, L => { inside(1.1, 34, 'small_empty_house'); use('AM'); AM.screen('PATRICK', at(L, .25) ? 1 : 0); const b = put(beamtin, AMX + 1, 0, -6.6, 0); act(b, L, [[0, { aLx: .7, aRx: .7, aLz: .6, aRz: .6, aLe: 1.5, aRe: 1.5 }]]); cara(b, L.T, { expr: 'confused', mouth: 'wavy' });
  const m = wpos(AM.mon).add(V(0, 1.8, 0)); cam([m.x + lerp(-.6, .4, L.k), m.y + .3, m.z + lerp(7, 6.2, L.k)], [m.x, m.y, m.z], 46); }, [[.25, 'buzzer_wrong', .8]]);
// 36 PATRICK! sobre el mostrador del Amt; los papeles vuelan
shot(38.30, 'C', 'punch', L => { inside(1.1, 34, 'small_empty_house'); use('AM'); AM.screen('PATRICK', 1); const c = hase(bernd, L, AMX - 2, 3.8, -4, 0); grita(c, L); const b = put(beamtin, AMX + 1.4, 0, -6.6, -.3); act(b, L, [[0, { aLx: 2.4, aRx: 2.4, aLz: .6, aRz: .6, lean: -.2 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' });
  caraHase(c, 5.2, .3, .6, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4], [.05, 'paper', .6]]);
// 37 «Die Polizei kennt keinen»: delante de la Polizeiwache, el policía niega con la cabeza; POLIZEI: 0
shot(39.18, 'W', null, L => { strasse_(); const p = put(poli, 150, 0, -5.4, -.25); act(p, L, [[0, { headY: Math.sin(L.T * 10) * .4, aLx: .7, aRx: .7, aLz: .5, aRz: .5, aLe: 1.4, aRe: 1.4 }]]); cara(p, L.T, { expr: 'confused', mouth: 'frown' }); PW.lb.material.emissiveIntensity = Math.sin(L.T * 12) > 0 ? 3 : .3;
  const k = put(ich, 146.5, 0, -3.4, .9); act(k, L, [[0, { aRx: 1.3, aRe: .4 }]]); cara(k, L.T, { expr: 'worried' }); NB('POLIZEI: 0 PATRICKS', L, .3, 'red', .17, .8);
  const e = easeInOut(L.k); cam([150 + lerp(-3, 0, e), 5, lerp(6.5, 5, e)], [150, 4, -6], 50); }, [[0, 'siren_short', .4], [.3, 'buzzer_wrong', .6]]);
// 38 PATRICK! sobre el techo del coche patrulla, con las luces azules
shot(40.70, 'F', 'punch', L => { strasse_(); PW.lb.material.emissiveIntensity = Math.sin(L.T * 16) > 0 ? 4 : .3; const cp = wpos(PW.car); const c = hase(bernd, L, cp.x - .3, 4.45, cp.z, -.3); grita(c, L, {}); lp(0, cp.x, 6, cp.z + 2, Math.sin(L.T * 16) > 0 ? 40 : 0, 0x2a6aff, 18);
  caraHase(c, 5.6, .4, -.4, 46, L.k, 4.6); }, [[0, 'whoosh_up', .4], [.05, 'siren_short', .5]]);
// 39 «Der Briefträger hat noch nie»: el cartero de amarillo reparte por la calle (camina, mete cartas en los buzones)
shot(41.55, 'S', null, L => { strasse_(); const x0 = -24 + L.lt * 2.4; const p = put(postb, x0, 0, -6.2, PI / 2); act(p, L, [[0, { ...walkP(L.T, 0), aRx: 1.2, aRe: .8 }]]); cara(p, L.T, { expr: 'happy', mouth: 'smile' }); attach(BRIEF, p.aR.hand, [0, -.7, .4], [0, 0, 0], .8);
  NB('BRIEFTRÄGER', L, .15, 'big', .17, .85); const e = easeInOut(L.k); cam([x0 + 4, 4, 6], [x0, 3.2, -6.2], 48); }, [[0, 'footsteps', .5]]);
// 40 «einen einzigen Brief gebracht»: primer plano de la carta: «An: PATRICK? — UNBEKANNT»; BRIEFE: 0
shot(43.15, 'R', null, L => { strasse_(); const p = put(postb, -18, 0, -6.2, .3); act(p, L, [[0, { aRx: 1.6, aRe: .5, headX: .2 }]]); cara(p, L.T, { expr: 'confused', mouth: 'wavy' }); const br = show(BRIEF, -17, 3.6 + Math.sin(L.T * 3) * .08, -4.2, -.15); BRIEF.scale.setScalar(1.6); BRIEF.rotation.x = -.15;
  const bp = wpos(br); NB('BRIEFE: 0', L, .5, 'red', .19, .9); cam([bp.x + lerp(.4, -.3, L.k), bp.y + .5, bp.z + lerp(4.6, 3.8, L.k)], [bp.x, bp.y + .2, bp.z], 44); }, [[.1, 'paper', .6], [.5, 'buzzer_wrong', .5]]);
// 41 «an einen»: el cartero mira el buzón vacío, se rasca la cabeza
shot(44.30, 'Z', null, L => { strasse_(); const p = put(postb, -18, 0, -6.6, -.3); act(p, L, [[0, { aRx: 2.8, aRe: 1.8, aRz: -.3, headY: -.3 }]]); cara(p, L.T, { expr: 'confused', mouth: 'o' }); if (at(L, .2)) badge3('q', '?', hp(p).add(V(0, 2.4, 0)), (L.lt - .2) * 3, .6);
  const e = easeOut(L.k); cam([-18 + lerp(2.4, 1, e), 4.4, lerp(3.4, 2, e)], [-18, 3.4, -6.6], 46); }, [[.2, 'pop', .5]]);
// 42 PATRICK! saliendo del buzón azul (la tapa sale volando)
shot(45.10, 'G', 'punch', L => { strasse_(); const c = hase(bernd, L, -15.8, .8, -7.7, -.2); grita(c, L); const p = put(postb, -20.4, 0, -6.2, .5); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); p.root.position.y = Math.max(0, Math.sin(L.lt * 5)) * .6;
  caraHase(c, 5.4, .4, -.2, 46, L.k, 4.6); }, [[0, 'whoosh_up', .4], [.05, 'metal_clank', .5]]);
// ---------- c: la paloma Heinz, el viernes, la escalera Hailo (46,55 – 66,90 s) ----------
// la paloma: anda (cabeceo), mira, hincha el pecho
function heinz(L, x, y, z, ry = 0, o = {}) { const t = show(HEINZ, x, y, z, ry, o.s ?? .9); const u = t.userData; const bob = Math.sin(L.T * (o.walk ? 9 : 2.2)); u.H.position.z = .8 + bob * (o.walk ? .25 : .06); u.H.rotation.x = (o.look ?? 0) + bob * .05;
  u.LG.forEach((l, i) => l.rotation.x = o.walk ? Math.sin(L.T * 9 + i * PI) * .5 : 0); if (o.walk) t.position.y = y + Math.abs(bob) * .08; if (o.puff) u.b.scale.set(.9 + o.puff * .2, .85 + o.puff * .15, 1.3); else u.b.scale.set(.9, .85, 1.3); return t; }
// 43 «Die Taube Heinz wollte helfen»: la paloma Heinz sobre la valla, hincha el pecho, decidida
shot(46.55, 'P', null, L => { strasse_(); const t = heinz(L, 2.6, 1.55, -7.4, -.4, { puff: kk(L, .2, .6), s: .8 }); NB('TAUBE HEINZ', L, .15, 'cyan', .17, .9); if (at(L, .6)) badge3('heart', '', wpos(t).add(V(0, 3.5, 0)), (L.lt - .6) * 3, .45);
  const p = wpos(t); const e = easeInOut(L.k); cam([p.x + lerp(-1.5, .6, e), p.y + 2.6, p.z + lerp(7, 5.4, e)], [p.x, p.y + 1.8, p.z], 42); }, [[0, 'pigeon', .7], [.6, 'pop', .4]]);
// 44 «Er hat an jeder Tür»: Heinz anda por la acera hasta una puerta roja
shot(48.10, 'W', null, L => { strasse_(); const x = 14 + L.lt * 2.2; const t = heinz(L, x, .2, -6.6, PI / 2, { walk: 1, s: .8 }); crowdBox(L, 2, 30, 3, 5, 2, 8, { mode: 'walk' });
  const e = easeInOut(L.k); cam([x + 2, 2.6, -1.6], [x + .5, 1.6, -6.8], 46); }, [[0, 'pigeon_steps', .6]]);
// 45 «der Stadt geklopft»: montaje: Heinz delante de tres puertas distintas (cortes rápidos dentro del plano)
shot(49.10, 'F', null, L => { strasse_(); const k = Math.min(2, Math.floor(L.lt / .35)); const xs = [18, 36, -36]; const x = xs[k]; const t = heinz(L, x, .5, -8.6, PI * .75, { s: .8, look: -.4 }); t.userData.H.rotation.x = -.5 + Math.abs(Math.sin(L.T * 20)) * .4;
  if (k === 2) { openDoor(ST.HS.unser.userData.door, 0); } cam([x + 3, 2.4, -5.4 + L.lt * .6], [x - .2, 1.9, -8.8], 44); NB('ALLE TÜREN', L, .05, 'gold', .17, .85); }, [[0, 'knock_peck', .7], [.35, 'knock_peck', .7], [.7, 'knock_peck', .7]]);
// 46 «Heinz kann nicht klopfen»: primer plano: aletea contra la puerta… sin manos, no suena nada
shot(50.15, 'R', null, L => { strasse_(); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9 }); t.userData.LG.forEach(l => l.rotation.x = 0); t.rotation.z = Math.sin(L.T * 18) * .08; HEINZ.children.forEach(o => { if (o.isMesh && o.geometry.parameters && o.geometry.parameters.depth === 1.8) o.rotation.x = .2 + Math.sin(L.T * 30) * .6; });
  NB('KEINE HÄNDE', L, .2, 'red', .18, .9); const p = wpos(t); cam([p.x - 4.2 + L.k * .6, p.y + 2, p.z + 2], [p.x, p.y + 1.3, p.z - .2], 44); }, [[0, 'wings_flap', .7]]);
// 47 «Er steht einfach nur da»: Heinz quieto ante la puerta; el sol pasa (sombra larga)
shot(51.45, 'S', null, L => { gold(); use('ST'); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9, look: -.3 }); const e = easeInOut(L.k); cam([lerp(-5.4, -4.2, e), 3, lerp(-4.8, -5.6, e)], [0, 1.7, -8.9], 46); }, [[0, 'clock_tick', .6]]);
// 48 «und wartet»: reloj en pantalla gira rápido: WARTET…
shot(52.40, 'I', null, L => { gold(); use('ST'); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9 }); t.userData.H.rotation.y = Math.sin(L.T * 3) * .5; NB('WARTET…', L, .1, 'big', .17, .9);
  const p = wpos(t); cam([p.x - 3.8, p.y + 1.6, p.z + lerp(3.2, 2.4, L.k)], [p.x, p.y + 1.3, p.z], 44); }, [[0, 'clock_tick', .6], [.4, 'cricket', .5]]);
// 49 «Niemand hat aufgemacht»: ya es de noche; la puerta sigue cerrada, Heinz dormido delante; GEÖFFNET: 0
shot(53.30, 'B', null, L => { strasse_(true); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9, look: .5 }); NB('GEÖFFNET: 0', L, .2, 'red', .17, .9); const e = easeInOut(L.k); cam([lerp(-5, -3.8, e), 3.4, lerp(-4.2, -5.2, e)], [0, 1.8, -8.9], 46); }, [[0, 'cricket', .6], [.2, 'buzzer_wrong', .5]]);
// 50 «Dann habe ich am letzten Freitag gedacht»: yo, en mi cuarto de día, pensando (mano en la barbilla); bocadillo con la escalera
shot(54.65, 'Z', null, L => { inside(1, 30); use('SZ'); const k = put(ich, SX + 7.4, 0, 3, -.3); act(k, L, [[0, { aRx: 1.9, aRe: 2.2, aRz: -.3, headX: -.1, headY: Math.sin(L.T * 2) * .2 }]]); cara(k, L.T, { expr: 'confused', mouth: lips(L, 54.65, 56.6, 'flat') });
  if (at(L, .3)) bubble(k, 'FREITAG…', (L.lt - .3) * 3, 1.6); const e = easeInOut(L.k); caraHase(k, 6, .4, .6, 42, L.k, 5); }, [[.3, 'bubble', .5]]);
// 51 «gedacht» (2): flash de recuerdo: la escalera apoyada en la casa, en sepia
shot(55.50, 'F', null, L => { strasse_(); BW = .8; show(LEITER, 5, 0, -9.4, 0).rotation.x = -.24; const e = easeInOut(L.k); cam([lerp(10, 8, e), 5, lerp(2, 0, e)], [5, 5, -10], 46); NB('LETZTER FREITAG', L, .05, 'big', .17, .8); }, [[0, 'flashback', .7]]);
// 52 «Bernd ist von der Leiter gefallen»: (sepia) se cae otra vez, en cámara lenta
shot(56.60, 'G', null, L => { strasse_(); BW = .8; const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const ft = clamp(L.lt * .55, 0, .62); const b = put(berndM, 5, 0, -9); const y = Math.max(.5, 6 - 9.8 * ft * ft * 1.7);
  b.root.position.set(5 + ft * 2.2, y, -9 + ft * 3.4); b.root.rotation.set(-ft * 2.4, PI, ft * 1.4); act(b, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .8, aRz: .8, lLx: .8 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' });
  cam([12.5, 4.8, 5], [6, lerp(5, 3, L.k), -8.4], 50); }, [[0, 'whoosh_down', .7]]);
// 53 «Die Leiter war top – nagelneu»: la escalera Hailo brilla, destellos
shot(57.95, 'I', null, L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; lad.rotation.y = Math.sin(L.T) * .05; funk(L, wpos(lad).add(V(0, 6, 1)), .1); NB('NAGELNEU', L, .2, 'cyan', .17, 1);
  const e = easeInOut(L.k); cam([5 + lerp(4, 2, e), lerp(3, 7, e), -2], [5, lerp(3, 6, e), -10], 48); }, [[.1, 'sparkle', .8]]);
// 54 «nagelneu» (2): Papa la sacude con fuerza: ni se mueve; pulgar arriba
shot(59.00, 'W', null, L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const p = put(papa, 7.2, 0, -7.6, -.6); act(p, L, [[0, { aLx: 1.8, aRx: 1.6, aLe: .4, aRe: .4, lean: Math.sin(L.T * 18) * .08 }], [.6, { aRx: 1.6, aRe: 1.6, aRz: -.3, aLx: .3 }]]);
  cara(p, L.T, { expr: at(L, .6) ? 'happy' : 'determined', mouth: at(L, .6) ? 'grin' : 'grimace' }); if (at(L, .6)) badge3('tag', 'STABIL ✓', hp(p).add(V(-1, 2.4, 0)), (L.lt - .6) * 3, .8);
  const e = easeInOut(L.k); cam([6.4 + lerp(3, 1, e), 4.8, -1], [6, 4, -8.6], 48); }, [[.1, 'metal_rattle', .6], [.6, 'ding', .6]]);
// 55 «von Hailo, die halten ewig»: primer plano de la etiqueta HAILO; ∞
shot(60.10, 'Z', 'punch', L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const lp_ = wpos(lad).add(V(-1, 3.35, .9)); NB('HAILO = ∞', L, .3, 'gold', .2, 1);
  cam([lp_.x + lerp(1.2, .4, L.k), lp_.y + .6, lp_.z + lerp(4.2, 3.2, L.k)], [lp_.x, lp_.y, lp_.z], 40); }, [[.3, 'sparkle', .6]]);
// 56 «Das Wetter war auch gut»: cielo azul, sol, pájaros sobre los tejados
shot(61.85, 'P', null, L => { day(); use('ST'); const e = easeInOut(L.k); cam([0, lerp(4, 6, e), 2], [0, lerp(14, 22, e), -40], 54); NB('WETTER: GUT ☀', L, .2, 'green', .26, .9); }, [[0, 'birds', .7]]);
// 57 «Und alle sagten»: vecinos en la acera hablando y asintiendo
shot(63.10, 'S', null, L => { strasse_(); [[EX[0], -3, -6], [EX[2], 0, -5.5], [OLD[2], 3, -6], [EX[5], 6, -5.4]].forEach(([c, x, z], i) => { put(c, x, 0, z, -.1 * x); act(c, L, [[0, { headX: .2 + Math.sin(L.T * 7 + i) * .15, aRx: .8 + Math.sin(L.T * 3 + i) * .3, aRe: 1.2 }]]); cara(c, L.T, { expr: 'neutral', mouth: Math.sin(L.T * 8 + i) > 0 ? 'talk' : 'flat' }); });
  const e = easeInOut(L.k); cam([lerp(-4, 4, e), 4.6, 5], [1, 3.4, -5.8], 50); }, [[0, 'crowd_murmur', .6]]);
// 58 «er war allein zu Hause»: la casa de Bernd, ventana iluminada, cartel ALLEIN?
shot(64.10, 'Z', null, L => { strasse_(); const e = easeInOut(L.k); cam([lerp(-3, -1, e), 4, lerp(5, 2, e)], [0, 5, -12], 48); NB('ALLEIN ZU HAUSE?', L, .1, 'big', .17, .8); }, [[.1, 'hmm', .5]]);
// 59 «Und dann ist mir was aufgefallen»: yo, ojos como platos, zoom lento
shot(65.30, 'R', 'slow', L => { strasse_(); const k = put(ich, -2, 0, -6.4, .2); act(k, L, [[0, { aLx: .4, aRx: .4 }], [.5, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, lean: -.1 }]]); cara(k, L.T, { expr: 'shock', mouth: at(L, .5) ? 'o' : 'flat' }); caraHase(k, 5, .3, .3, 42, L.k, 3.4); }, []);
// ---------- d: la ventana de enfrente, la casa abandonada, la luz y la cortina (66,90 – 88,74 s) ----------
// 60 «Bernd sagt es gar nicht zu uns»: la familia en el porche; Bernd-Hase de espaldas a ellos, mirando a la calle
shot(66.90, 'W', null, L => { strasse_(); [[mama, -2.4], [papa, 0], [ich, 2.2]].forEach(([c, x], i) => { put(c, x, .4, -8.4, 0); act(c, L, [[0, { aLx: .4, aRx: .4, headY: .2 }]]); cara(c, L.T, { expr: 'confused' }); });
  const c = hase(bernd, L, 2.5, 0, -4.4, -.3, { ears: 'up' }); act(c, L, [[0, { headX: -.2 }]]); cara(c, L.T, { expr: 'angry' }); NB('NICHT ZU UNS', L, .2, 'red', .16, .85);
  const e = easeInOut(L.k); cam([lerp(2.4, 1.2, e), 4.4, lerp(6, 4.6, e)], [.8, 3.2, -6.4], 50); }, []);
// 61 «Er sagt es immer zum selben Fenster»: por encima del hombro de Bernd: al otro lado de la calle, la ventana de arriba
shot(68.50, 'Z', null, L => { gold(); use('ST'); spukFill(); const c = hase(bernd, L, -1.4, 0, -4, PI * .08, { ears: 'up' }); cara(c, L.T, { expr: 'angry' }); const f = FENSTER(); const e = easeInOut(L.k); cam([lerp(1, 1.6, e), 4.2, -9.2], [f.x, lerp(6, 8.6, e), f.z], 50); }, [[0, 'wind', .5]]);
// 62 «zum selben Fenster» (2): la ventana tapiada se acerca; cartel IMMER DASSELBE FENSTER
shot(69.50, 'I', 'slow', L => { gold(); use('ST'); spukFill(); const f = FENSTER(); NB('IMMER DIESES FENSTER', L, .1, 'big', .16, .75); cam([f.x - 1, f.y - 1.4, f.z - lerp(12, 8, L.k)], [f.x, f.y, f.z], 44); }, []);
// 63 «Zum Haus gegenüber»: plano general de la casa abandonada, atardecer, hojas volando
shot(70.65, 'G', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(-6, 4, e), 5, -8], [0, 7, 14], 56); NB('GEGENÜBER', L, .2, 'big', .16, .85); }, [[0, 'wind', .6], [.1, 'crow', .5]]);
// 64 «Da wohnt seit elf Jahren»: el porche hundido y el cartel BETRETEN VERBOTEN
shot(71.85, 'S', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(3, 4.2, e), 3, lerp(1, 2.6, e)], [5.5, 2.2, 7.3], 46); NB('LEER: 11 JAHRE', L, .2, 'red', .17, .9); }, [[0, 'creak', .6]]);
// 65 «niemand mehr»: telarañas, polvo, la puerta tapiada con tablas en X
shot(72.80, 'Z', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(1.5, .4, e), 3.4, lerp(3, 5, e)], [0, 3, 12.5], 46); }, [[0, 'wind', .5]]);
// 66 «Die Fenster sind mit Brettern vernagelt»: primer plano de las tablas
shot(73.75, 'R', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([4.2 + lerp(-1.5, 1, e), 3.6, lerp(5, 7, e)], [4.2, 3.6, 12.5], 44); NB('VERNAGELT', L, .2, 'big', .16, .9); }, [[0, 'hammer', .7]]);
// 67 «vernagelt» (2): la ventana de arriba tapiada, la cámara sube
shot(74.70, 'W', null, L => { gold(); use('ST'); spukFill(); const f = FENSTER(); cam([f.x + 1, lerp(4, 7, L.k), 5.5], [f.x, f.y, f.z], 46); }, [[0, 'creak', .5]]);
// 68 «Die Kinder sagen»: dos niños en la valla rota señalando la casa, asustados
shot(75.65, 'S', null, L => { gold(); use('ST'); spukFill(); const a = put(KIDS[0], -1.3, 0, 6.2, PI + .3), b = put(KIDS[1], 1.3, 0, 6.4, PI - .3); act(a, L, [[0, { aRx: 2.2, aRe: .2, aRz: -.1 }]]); act(b, L, [[0, 'cower']]); cara(a, L.T, { expr: 'scared', mouth: 'o' }); cara(b, L.T, { expr: 'scared', mouth: 'grimace' });
  const e = easeInOut(L.k); cam([lerp(-1, 1, e), 3.4, lerp(-4.4, -3.4, e)], [0, 3.6, 6.3], 50); }, [[0, 'kids_whisper', .5]]);
// 69 «da spukt es»: los niños huyen corriendo; SPUKHAUS
shot(76.60, 'F', null, L => { gold(); use('ST'); spukFill(); const a = put(KIDS[0], -1.3 - L.lt * 1.4, 0, 6.2 - L.lt * 6, PI + .25), b = put(KIDS[1], 1.3 + L.lt * 1.4, 0, 6.4 - L.lt * 6, PI - .25); [a, b].forEach((c, i) => { act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); });
  NB('SPUKHAUS!', L, .1, 'red', .17, 1); cam([0, 4, -6.5 - L.k], [0, 4.2, 6], 54); }, [[0, 'run', .5], [.1, 'kids_scream', .4]]);
// 70 «Aber letzte Nacht»: la calle de noche, luna, farolas; la casa a oscuras
shot(77.55, 'B', null, L => { strasse_(true); spukFill(true); lp(0, 0, 30, 30, 0, 0x9ab8ff, 1); const e = easeInOut(L.k); cam([lerp(-4, -2, e), 5, -7], [0, 7, 14], 52); NB('LETZTE NACHT', L, .15, 'big', .16, .85); }, [[0, 'owl', .5], [.1, 'cricket', .5]]);
// 71 «brannte in diesem Fenster Licht»: la ventana de arriba se enciende, cálida, entre las tablas
shot(78.50, 'Z', 'slow', L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, at(L, .45), 0); const f = FENSTER(); if (at(L, .45)) lp(1, f.x, f.y, f.z + .8, 30, 0xffb050, 14); cam([f.x - .6, f.y - 1.4, f.z - lerp(14, 10, L.k)], [f.x, f.y, f.z], 46); }, [[.45, 'light_on', .8]]);
// 72 «Licht» (2): plano más cerca: la luz parpadea, sombra detrás de las tablas
shot(79.40, 'I', null, L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, Math.sin(L.T * 9) > -.7, 0); const f = FENSTER(); lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 12); cam([f.x + lerp(.8, -.2, L.k), f.y - .6, f.z - lerp(6, 5, L.k)], [f.x, f.y, f.z], 42); }, [[0, 'buzz_light', .6]]);
// 73 «Onkel Bernd ist aufs Fensterbrett gesprungen»: Bernd salta al alféizar de nuestra ventana (de noche)
shot(80.45, 'W', null, L => { strasse_(true); const up = easeOut(kk(L, .1, .6)); const c = hase(bernd, L, 4.8, lerp(0, 2.3, up) + Math.sin(up * PI) * 1.4, -11.4 + lerp(4.4, 0, up), PI / 2 + .3, { ears: 'up' }); act(c, L, [[0, { aLx: -.9, aRx: -.9, aLz: .3, aRz: .3, lLx: -.6, lRx: -.6 }]]); cara(c, L.T, { expr: 'determined' });
  lp(1, 4.8, 4, -9, 14, 0xffc070, 12); const cp_ = c.root.position; cam([lerp(13.4, 12.4, L.k), 5.6, cp_.z + 6], [cp_.x, cp_.y + 2.8, cp_.z], 50); }, [[.1, 'jump', .6], [.6, 'thud', .5]]);
// 74 «gesprungen» (2): Bernd en el alféizar, de perfil, mirando al otro lado; la ventana de enfrente encendida al fondo
shot(81.40, 'G', null, L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.7, PI * .02, { ears: 'up' }); cara(c, L.T, { expr: 'angry' }); const f = FENSTER(); lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 14);
  cam([lerp(9.2, 8.2, L.k), 6, -5.4], [4.8, 5.2, -11.4], 48); }, [[0, 'wind', .5]]);
// 75 «Er hat es angestarrt»: primer plano de Bernd, la luz de enfrente en los ojos; zoom lento
shot(82.50, 'Z', 'slow', L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, 0, { ears: 'up' }); act(c, L, [[0, { headX: -.15 }]]); cara(c, L.T, { eyes: 'squint', mouth: 'frown', noBlink: true }); lp(1, 4.8, 5, -6, 18, 0xffb050, 14); caraHase(c, 3.6, .2, 0, 40, L.k, 2.6); }, []);
// 76 «und geschrien»: toma aire, se le hincha el pecho, orejas que suben despacio
shot(83.80, 'C', null, L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, 0); orejas(c, L.T, 'up', kk(L, 0, .6)); const s = 1 + kk(L, 0, .6) * .12; c.spine.scale.set(s, s, s); act(c, L, [[0, { lean: .1, headX: .15 }]]); cara(c, L.T, { eyes: 'angry', mouth: 'o', noBlink: true }); lp(1, 4.8, 5, -6, 18, 0xffb050, 14); boca(c, .45 * kk(L, 0, .6), L);
  caraHase(c, 4.2, .2, 0, 42, L.k, 3.6); }, [[0, 'inhale', .7]]);
// 77 PATRICK! (de noche): rayos y la calle tiembla
shot(84.45, 'C', 'punch', L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, PI * .03); grita(c, L); lp(1, 4.8, 5, -6, 22, 0xffb050, 14); caraHase(c, 5, .3, .4, 46, L.k, 4.2); }, [[0, 'whoosh_up', .4], [.1, 'dogs_bark', .4]]);
// 78 «Das Licht ging aus»: la ventana de enfrente se apaga de golpe
shot(85.30, 'B', null, L => { strasse_(true); spukFill(true); const on = !at(L, .4); spukLicht(ST.SPUK, on, 0); const f = FENSTER(); if (on) lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 14); cam([f.x - .4, f.y - 1.2, f.z - lerp(9, 8, L.k)], [f.x, f.y, f.z], 44); }, [[.4, 'switch_off', .9]]);
// 79 «und der Vorhang ging zu»: la cortina roja se cierra despacio (desde dentro), una silueta se adivina
shot(86.75, 'Z', 'slow', L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, true, 0); ST.SPUK.glow.emissiveIntensity = .5; spukLicht.call(null, ST.SPUK, true, easeInOut(kk(L, .1, .9))); ST.SPUK.glow.emissiveIntensity = .7; const f = FENSTER();
  cam([f.x, f.y - .3, f.z - lerp(5.4, 4.4, L.k)], [f.x, f.y, f.z], 42); }, [[.1, 'curtain', .8]]);
// 80 «Von innen.»: la cortina cerrada; viñeta roja, todo se oscurece
shot(87.95, null, null, L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, true, 1); ST.SPUK.glow.emissiveIntensity = .4; const f = FENSTER(); TINT = `rgba(90,0,0,${(.15 + L.k * .25).toFixed(3)})`; DARK = clamp((L.lt - .5) * 1.2) * .8;
  cam([f.x, f.y - .2, f.z - lerp(4.2, 3.4, L.k)], [f.x, f.y, f.z], 40); }, [[0, 'braam', .9]]);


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
  if (MODE === 'night' && LP.every(l => !l.intensity)) { const lamps = [...(ST.g.visible ? ST.LAMPS : [])].filter(l => l.visible).map(l => [l, wpos(l.userData.lamp).distanceTo(CAMT)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    lamps.forEach(([l], k) => { const p = wpos(l.userData.lamp); lp(k, p.x, p.y - .6, p.z, k ? 10 : 16, 0xffb466, 26); }); }
  { const p = camera.position; let lim = null; const vis = k => SETS[k].visible;
    if (vis('ST')) lim = [-1e9, 1e9, -9.6, 9.6, 40]; else if (vis('BI')) lim = [BX - 19, BX + 19, -16, 16.4, 15]; else if (vis('EZ')) lim = [EZX - 14, EZX + 14, -11.4, 11.6, 13]; else if (vis('SZ')) lim = [SX - 12.4, SX + 12.4, -11.4, 11.6, 12.4]; else if (vis('AM')) lim = [AMX - 16.4, AMX + 16.4, -12.4, 30, 12.4];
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
let BLUR = 0, LASTI = -1;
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
window.DBG = { THREE, applyPose, hp, ich, papa, bernd, oma, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, FH, BI };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
