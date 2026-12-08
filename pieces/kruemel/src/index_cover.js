// KRÜMEL — «In dieser Stadt sind alle Krümelsammler.» Je mehr Krümel du annimmst, desto höher dein Level; bei Level 100 holt dich das Monster mit Taubenkopf.
// Motor de fenster (supermuestreo, sombras 4096, cielo con nubes, HDRI, PBR, sfx grabados). Mundo: SONNWEILER (calle barroca y Markt, uwelt), HASELBACH
// (casas de ladrillo con buzones, hasewelt), STUBE de Opa y Oma, NEST entre dos montañas, VILLA del alcalde (kruewelt). Reparto nuevo (kvolk). Subtítulos Titan One.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs } from './ebwelt.js';
import { cargarPBR, nacht, funkenPool, strasse as uStrasse, markt, sportwagen, taschenuhr, MX } from './uwelt.js';
import { cargarHase, strasse as hStrasse, schlafzimmer, SX } from './hasewelt.js';
import { stube, nestSet, villa, brief, briefHalf, tasse, handy, kruemelPool, monster, STX, NX, VX } from './kruewelt.js';
import { makeIch, makePostbote, makeSchwarm, makeOpa, makeOma, makeBuergermeister, makeLea, PELO } from './kvolk.js';
import { makeVolk, PELOS_EXTRA } from './uvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';
import { loadEnv, cloudLayer, loadPelos, ponPelo } from '../recursos/recursos.js';
import { usarMotor, quitarEstorbos, gesto, ponGesto, reaccionEn, pop, aterrizar, suavizar, movCam, curva, impacto, desenfoqueMov, burstAt, loopFx, resetBursts } from '../recursos/anim.js';
import { antiParpadeo } from '../recursos/estabilidad.js';
usarMotor({ applyPose });
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Sub'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 115.2, U = W / 720, PI = Math.PI;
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
// U = SONNWEILER, calle barroca (x = 0, a lo largo de x; fachadas en z = ±11); M = MARKT (x = MX: Rathaus, fuente); H = HASELBACH (casas de ladrillo con porche y buzón, fila z = -12.5 mirando a +z;
// comparte origen con U: nunca a la vez). ST = STUBE (STX), SZ = SCHLAFZIMMER (SX, de noche), NE = NEST (NX), VI = VILLA (VX, puerta en VI.door).
await cargarPBR(); await cargarHase();
const U_ = uStrasse(scene), M_ = markt(scene), H_ = hStrasse(scene), ST = stube(scene), SZ = schlafzimmer(scene), NE = nestSet(scene), VI = villa(scene);
const NUBEN = await cloudLayer({ n: 34, y: 190, r: 650, size: [140, 280] }); scene.add(NUBEN.group);
const SETS = { U: U_.g, M: M_.g, H: H_.g, ST: ST.g, SZ: SZ.g, NE: NE.g, VI: VI.g };
for (const k in SETS) outline(SETS[k], OS);
for (const k of ['U', 'M', 'H', 'VI']) SETS[k].traverse(o => { if (!o.isMesh) return; const p = o.geometry.parameters || {}; if (o.geometry.type === 'CylinderGeometry' && p.radiusTop < .5 && p.height > 5) o.userData.estorbo = true; });
if (H_.SPUK && H_.SPUK.g) H_.SPUK.g.visible = false;
const ENV = await loadEnv(renderer, ['german_town_street', 'blaubeuren_night', 'farm_field', 'small_empty_house', 'misty_pines']);
// ---------- reparto ----------
const ich = makeIch(scene), post = makePostbote(scene), schwarm = makeSchwarm(scene), opa = makeOpa(scene), oma = makeOma(scene), bm = makeBuergermeister(scene), lea = makeLea(scene);
kitFace(ich, 'kid'); kitFace(post, 'mustache'); kitFace(schwarm, 'girl'); kitFace(opa, 'mustache'); kitFace(oma, 'girl'); kitFace(bm, 'villain'); kitFace(lea, 'girl');
await loadPelos([...new Set([...Object.values(PELO).filter(Boolean), ...PELOS_EXTRA])]);
function pelo(c, id, o = {}) { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; }
pelo(schwarm, PELO.schwarm, { tint: 0x141010 }); pelo(lea, PELO.lea, { tint: 0x6a3a1a });
const EX_ = Array.from({ length: 16 }, (_, i) => { const c = makeVolk(scene, i); kitFace(c, ['plain', 'hero', 'girl', 'mustache', 'girl', 'kid'][i % 6]); pelo(c, PELOS_EXTRA[i % PELOS_EXTRA.length], { scale: 1.05, tint: [null, 0x6a3a1a, null, 0xd8b060, null, 0x2a1a10][i % 6] ?? undefined }); return c; });
const KIDS = Array.from({ length: 6 }, (_, i) => { const c = makeVolk(scene, i + 40, { kid: true }); kitFace(c, ['kid', 'girl', 'kid', 'hero'][i % 4]); pelo(c, PELOS_EXTRA[(i * 3 + 1) % PELOS_EXTRA.length], { scale: 1.05 }); return c; });
const OLD = Array.from({ length: 8 }, (_, i) => { const c = makeVolk(scene, i + 60, { old: true }); kitFace(c, ['mustache', 'girl', 'plain', 'girl'][i % 4]); pelo(c, PELOS_EXTRA[(i * 7 + 2) % PELOS_EXTRA.length], { scale: 1.05, solid: [0xf4f4f6, 0xd8d8dc, 0xe8e8ec][i % 3] }); return c; });
const EX = EX_;
const MAIN = [ich, post, schwarm, opa, oma, bm, lea];
const POOL = [...MAIN, ...EX, ...KIDS, ...OLD];
POOL.forEach(c => { outline(c.root, OC); c.root.userData.castRoot = true; c.face.scale.set(1.02, 1, 1.02); });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
function G_(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
const BR = Array.from({ length: 14 }, () => P_(brief())), BH = [P_(briefHalf(1)), P_(briefHalf(-1)), P_(briefHalf(1)), P_(briefHalf(-1))];
const TASSE = P_(tasse()), TASSE2 = P_(tasse()), HANDY = P_(handy()), UHR = P_(taschenuhr()), CAR = P_(sportwagen(0xd8101a)), MON = P_(monster());
const KR = kruemelPool(scene, 260); window.KR = KR;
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
  FUNK.hide(); CAMFREE = 0; KR.hide(); ST.scr.visible = true; ST.OFF.visible = false; MON.userData.BOW.visible = false; VI.DOORL.rotation.y = 0; VI.DOORR.rotation.y = 0; HANDY.userData.set(0); if (H_.HS.unser.userData.door) H_.HS.unser.userData.door.rotation.y = 0;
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
// LEVEL sobre la cabeza (n) y cambio en directo de «from» a «to» en tChange (tiempo local)
function level(ch, n, k = 1, o = {}) { const s = ch.spec.scale || 1; BAD_.push({ kind: 'lvl', text: String(n), w3: hp(ch).add(V(0, (o.top ?? 2.4) * s + .4, 0)), s: spring(clamp(k) * 1.6) * (o.small ? .62 : 1) * (o.sc ?? 1) * (1 + (o.hit ?? 0) * .35), a: 1, on: k > 0 }); }
function levelTo(ch, from, to, L, tChange, o = {}) { const after = L.lt >= tChange; const h = after ? Math.exp(-(L.lt - tChange) * 7) : 0; level(ch, after ? to : from, 1, { ...o, hit: h }); }
// cuenta en directo: muestra «from» hasta tChange (tiempo local) y luego «to» con un golpe
function neinTo(ch, from, to, L, tChange, o = {}) { const after = L.lt >= tChange; const h = after ? Math.exp(-(L.lt - tChange) * 7) : 0; nein(ch, after ? to : from, 1, { ...o, hit: h }); }
function drawBadge(b) {
  if (!b.on) return; if (b.w3) { const [x, y, z] = proj(b.w3); if (z >= 1) return; if (x < -60 || x > W + 60) return; b.x = clamp(x, 150, W - 150); b.y = clamp(y, 130, H * .64); } if (b.s <= .01 || b.a <= 0) return;
  const c = octx; c.save(); c.globalAlpha = b.a; c.translate(b.x, b.y); c.scale(b.s * U, b.s * U); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (b.kind === 'lvl') { const n = +b.text, top = n >= 100, hot = n >= 97; const bg = top ? '#d8203a' : hot ? '#f08a1a' : '#2a8ad8', ed = top ? '#3a0610' : hot ? '#5a2a00' : '#0a2a5a';
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(-150, -42, 308, 92, 30); c.fill(); c.fillStyle = bg; c.strokeStyle = ed; c.lineWidth = 8; c.beginPath(); c.roundRect(-156, -48, 312, 92, 30); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = `700 34px ${FONT}`; c.fillText('LEVEL', -72, 0); c.font = `700 62px ${FONT}`; c.lineWidth = 10; c.strokeStyle = ed; c.strokeText(b.text, 62, 2); c.fillStyle = top ? '#fff6a0' : '#fff'; c.fillText(b.text, 62, 2);
    c.beginPath(); c.moveTo(-14, 44); c.lineTo(14, 44); c.lineTo(0, 64); c.closePath(); c.fillStyle = bg; c.fill(); c.restore(); return; }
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
const KEY = /^(Stadt|Krümelsammler|meisten|riesig|anlügt|verzeihe|Taube|Krümeln|Krümel|Postbote|Postboten|Schwarm|Brief|Briefe|zerreißt|ungelesen|angefasst|Opa|Oma|Kaffee|Serie|Level|100|99|verschwindet|Monster|Taubenkopf|niemand|Bürgermeister|Bürgermeisters|Villa|Sportwagen|goldene|Uhr|Freundin|Nacht|neun|sofort|Bergen|Nest|Verschwundenen|Brotkrümel|Partner|böse|kaufte|Freunde|Wahrheit|verkaufte|Ware|Tür|ausgemacht|alles|zurückgeschrieben|erwischt|keiner)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `400 ${size}px Sub`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .3; const FX2D = [];
// ---------- ayudas de esta pieza (kruemel) ----------
const stadt_ = (n = false, env) => { if (n) night(); else day(env); use("U"); };
const haus_ = (n = false) => { if (n) night(); else day(); use('H'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
const frage = (L, txt, t0 = 0, c = ich, dy = 2.0) => { if (at(L, t0)) bubble(c, txt, (L.lt - t0) * 3, dy); };
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
// objeto en la mano derecha (o izquierda)
const enMano = (obj, c, p = [0, -1.0, .3], r = [0, 0, 0], s = 1, left = false) => attach(obj, (left ? c.aL : c.aR).hand, p, r, s);
// migas: lluvia/puñado de migas que caen en el suelo alrededor de p (k: 0–1 progreso)
function migas(L, p, n = 30, t0 = 0, o = {}) { const t = L.lt - t0; if (t < 0) return; const r = RNG(o.seed ?? 7); const list = []; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = r() * (o.r ?? 1.2), y0 = (o.h ?? 3) + r() * 1.5, td = Math.sqrt(2 * y0 / 14) * (.8 + r() * .4), q = Math.min(t, td);
  list.push([p.x + Math.cos(a) * d * (.3 + q / td), Math.max(.12, p.y + y0 - 7 * q * q), p.z + Math.sin(a) * d * (.3 + q / td)]); } KR.set(list, o.s ?? 1); }
// migas quietas en el suelo (alfombra de migas)
function suelo(p, n = 60, R = 4, seed = 3, s = 1) { const r = RNG(seed); const list = []; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R; list.push([p.x + Math.cos(a) * d, p.y + .12, p.z + Math.sin(a) * d]); } KR.set(list, s); }
// el monstruo: aleteo (k: intensidad), cabeza que mira, patas colgando al volar
function monstruo(L, x, y, z, ry, s = 1, o = {}) { const m = show(MON, x, y, z, ry, s); const u = m.userData; const f = o.flap ?? 1; u.WG.forEach(w => { w.rotation.z = w.userData.s * (.15 + (Math.sin(L.T * (o.fs ?? 9)) * .5 + .5) * f * 1.1); w.rotation.x = -f * .3; });
  u.H.rotation.set(o.hx ?? Math.sin(L.T * 2.3) * .08, o.hy ?? Math.sin(L.T * 1.1) * .25, 0); u.H.position.z = .6 + Math.max(0, Math.sin(L.T * (o.peck ?? 0))) * .8; u.LG.forEach((l, i) => l.rotation.x = o.fly ? .5 + Math.sin(L.T * 3 + i) * .1 : 0);
  u.BOW.visible = !!o.bow; return m; }
// la tele de la Oma encendida / apagada
const tele = (on = true) => { ST.scr.visible = on; ST.OFF.visible = !on; };
const villa_ = (n = false) => { if (n) night(); else day(); use('VI'); };
const nest_ = () => { day('misty_pines'); use('NE'); };
const stube_ = (h = 1, f = 30) => { inside(h, f); use('ST'); };
const markt_ = (n = false) => { if (n) night(); else day(); use('M'); };
const schlaf_ = () => { inside(.25, 4); SZ.lmp.visible = true; use('SZ'); MODE = 'night'; renderer.toneMappingExposure = .8; };
const sitz = (c, x, seatY, z, ry, L, pose = {}) => sit(c, x, seatY, z, ry, L, pose);
// mirada hacia un punto
const mira = (c, p) => { c.root.rotation.y = faceTo(c.root.position, p); };
// poses
const PICK = (L, i = 0, ph = 0) => { const k = (Math.sin(L.T * 4 + i + ph) * .5 + .5); return { crouch: .25 + k * .25, lean: .35 + k * .35, aRx: .9 + k * .8, aRe: .3, aLx: .4, headX: .3 + k * .2 }; };
const UP2 = { aLx: 2.8, aRx: 2.8, aLz: .45, aRz: .45, aLe: .3, aRe: .3 };
const OFFER = { aRx: 1.45, aRe: .25, aRz: -.05, aLx: .2 };
const HOLD2 = { aLx: 1.2, aRx: 1.2, aLe: 1.1, aRe: 1.1, aLz: -.15, aRz: -.15 };
const hug = (L, i = 0) => ({ aLx: 1.4, aRx: 1.4, aLz: -.9, aRz: -.9, aLe: 1.3, aRe: 1.3, lean: .1 + Math.sin(L.T * 3 + i) * .03 });
// corazones que suben sobre la cabeza
function herz(c, L, t0 = 0, n = 2) { if (!at(L, t0)) return; const h = hp(c), s = c.spec.scale || 1; for (let i = 0; i < n; i++) { const k = ((L.lt - t0) * .8 + i / n) % 1; badge3('heart', '', h.clone().add(V((i - (n - 1) / 2) * 1.2 * s, (1.6 + k * 2.2) * s, 0)), Math.min(1, (L.lt - t0) * 3), .35 * (1 - k * .5)); } }
// «puf»: desaparecer con polvo y chispas (k0 = tiempo local)
function puf(c, L, t0) { if (L.lt >= t0) { c.root.visible = false; dust(c.root.position.clone().add(V(0, 1.5, 0)), t0 + L.t0, L.T, 10, .7); funkenAt(c.root.position.clone().add(V(0, 2.5, 0)), L, t0); } }
const funkenAt = (p, L, t0 = 0) => { if (at(L, t0)) burstAt(scene, 'sparkle', L.lt - t0, p.toArray(), { size: 1.6 }); };
// caras rápidas
const happy = (c, L) => cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
const shock = (c, L) => cara(c, L.T, { expr: 'shock', mouth: 'o' });
// ---------- a: gancho (0 – 11,33 s) ----------
// 1 «In dieser Stadt sind alle»: GANCHO. Calle barroca llena: el panadero lanza un puñado de migas desde la puerta y todos se lanzan felices a recogerlas, LEVEL sobre las cabezas
shot(0, 'Z', 'hook', L => { stadt_(); const bk = put(EX[3], 2, 0, -7.6, 0); act(bk, L, [[0, { aRx: 2.2, aRz: -.3, aRe: .2 }], [.3, { aRx: .6, aRz: .3, aRe: .2 }]]); laughF(bk, L.T); migas(L, V(0, 0, -3.5), 70, .05, { r: 4, h: 5 });
  [[-2.6, -4.4, 0], [2.8, -4, 1], [-1, -1.6, 2], [1.6, -1.2, 3], [-3.8, -2, 4], [4, -2.2, 5]].forEach(([x, z, i]) => { const c = put(EX[i + 4], x, 0, z, faceTo(V(x, 0, z), V(0, 0, 10)) + Math.sin(i * 3) * .5); act(c, L, [[0, PICK(L, i)]]); happy(c, L); level(c, [12, 37, 54, 23, 68, 41][i], kk(L, .15 + i * .05, .45), { small: true }); });
  const e = easeOut(L.k); cam([lerp(3, 1, e), lerp(10, 8.5, e), 10], [0, 2, -3.5], lerp(62, 52, e)); },
  [[0, 'bell_far', .5], [.05, 'sprinkle', .9], [.3, 'crowd_run', .5], [.5, 'kids_laugh', .4]]);
// 2 «Krümelsammler»: primer plano: una vecina levanta una sola miga con las dos manos como si fuera un tesoro; corazones; LEVEL 54
shot(1.08, 'W', null, L => { stadt_(); suelo(V(0, 0, 0), 60, 3, 4); const c = put(EX[2], 0, 0, 0, 0); act(c, L, [[0, PICK(L, 0)], [.35, UP2]]); const m = enMano(TASSE, c, [0, -1, .2]); m.visible = false;
  KR.set([...Array(60)].map((_, i) => { const r = RNG(i * 9 + 1); const a = r() * 6.28, d = .8 + r() * 2.6; return [Math.cos(a) * d, .12, Math.sin(a) * d]; }).concat([[0, 0, 0]]), 1); const hnd = wpos(c.aR.hand); KR.im.count = 61; const m4 = new THREE.Matrix4(); m4.compose(hnd.add(V(0, .4, .3)), new THREE.Quaternion(), V(.5, .4, .5)); KR.im.setMatrixAt(60, m4); KR.im.instanceMatrix.needsUpdate = true;
  cara(c, L.T, { expr: 'happy', mouth: at(L, .35) ? 'open_smile' : 'o' }); herz(c, L, .4, 3); level(c, 54, 1, { sc: .9 }); onBody(c, 15, .25, .1, 42, L.k, 13, -.1); },
  [[.35, 'sparkle', .7], [.4, 'happy_hum', .5]]);
// 3 «und ich am meisten.»: YO con la sudadera de paloma, los brazos llenos de migas, sonrisa enorme, LEVEL 97 (golpe de zoom)
shot(2.28, 'C', 'punch', L => { stadt_(); const c = put(ich, 0, 0, -3, .2); act(c, L, [[0, HOLD2]]); laughF(c, L.T); herz(c, L, .2, 2);
  const h = wpos(c.aR.hand).lerp(wpos(c.aL.hand), .5); const list = []; const r = RNG(5); for (let i = 0; i < 46; i++) list.push([h.x + (r() - .5) * 1.6, h.y - .15 + r() * .35, h.z + .7 + (r() - .5) * .6]); for (let i = 0; i < 30; i++) list.push([(r() - .5) * 8, .12, -3 + (r() - .5) * 6]); KR.set(list, 1.1);
  crowdBox(L, -9, 9, -10, -8, 5, 3, { mode: 'point', expr: 'shock' }); level(c, 97, kk(L, .1, .4), { sc: 1.1 }); onBody(c, 12.5, 0, .08, 46, L.k, 11); },
  [[0, 'pop', .7], [.15, 'laugh', .6], [.5, 'sprinkle', .5]]);
// 4 «Mit ganz wenig freue ich mich»: en el Markt alguien me da UNA migaja con dos dedos… y yo salto de alegría
shot(3.85, 'R', null, L => { markt_(); const g = put(EX[7], MX - 1.8, 0, 6, PI / 2); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'neutral', mouth: 'flat' });
  const k = kk(L, .5, 1.2), j = Math.sin(clamp(k) * PI) * 1.6; const c = put(ich, MX + 1.8, j, 6, -PI / 2); act(c, L, [[0, { aRx: 1.2, aRe: .3, aLx: .3 }], [.5, UP2]]); cara(c, L.T, { expr: at(L, .5) ? 'happy' : 'shock', mouth: at(L, .5) ? 'laugh' : 'o' });
  const hp_ = wpos(g.aR.hand); KR.set([[hp_.x + .4, hp_.y - .2, hp_.z]], .8); NB('1 KRÜMEL', L, .1, 'gold', .2, .8); herz(c, L, .55, 3);
  const e = easeInOut(L.k); cam([MX + lerp(-2, 2, e), 4.6, 6 + lerp(17, 15, e)], [MX, 3, 6], 46); },
  [[.1, 'pop', .6], [.5, 'jump', .7], [.55, 'cheer', .5]]);
// 5 «riesig»: plano de abajo: salto enorme con los brazos arriba, confeti de migas
shot(5.25, 'F', null, L => { markt_(); const k = kk(L, 0, .6), j = Math.sin(clamp(k) * PI) * 2.6; const c = put(ich, MX, j, 6, 0); act(c, L, [[0, { ...UP2, lLk: 1.2, lRk: 1.2, lLx: -.5 }]]); laughF(c, L.T);
  migas(L, V(MX, 0, 6), 60, 0, { r: 4, h: 9 }); funkenAt(V(MX, 6, 6), L, .05); crowdAt(L, MX, 6, 4, 5, 7, 9, { mode: 'clap' }); const e = easeOut(L.k); cam([MX + 1, lerp(1.4, 1.8, e), 6 + lerp(15, 13, e)], [MX, 4 + j * .5, 6], 52); },
  [[0, 'firework', .5], [.1, 'kids_laugh', .4]]);
// 6 «und wenn man mich anlügt»: un chico me dice «Ich mag dich!» con los dedos cruzados a la espalda
shot(5.93, 'S', null, L => { stadt_(); const g = put(EX[0], -1.6, 0, 2, PI / 2 + .2); act(g, L, [[0, { aLx: -.6, aLz: .2, aLe: .5, aRx: .6, aRe: 1.2, aRz: -.3 }]]); cara(g, L.T, { expr: 'sus', mouth: 'grin' });
  const c = put(ich, 1.6, 0, 2, -PI / 2 - .2); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.4, aRe: 1.4 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); herz(c, L, .4, 2);
  frage(L, 'Ich mag dich! 😇', .1, g, 2.2); const e = easeInOut(L.k); cam([lerp(-2.5, -1.5, e), 4.8, 10.2], [0, 3.2, 2], 58); badge3('x', '', wpos(g.aL.hand), kk(L, .7, 1) * 1, .3); },
  [[.1, 'whisper', .6], [.7, 'creepy_ting', .5]]);
// 7 «verzeihe ich.»: lo abrazo sonriendo; bocadillo «Schon okay!»
shot(7.34, 'I', null, L => { stadt_(); const g = put(EX[0], -.9, 0, 2, PI / 2); act(g, L, [[0, { aLx: .3, aRx: .3, lean: -.05 }]]); cara(g, L.T, { expr: 'confused', mouth: 'grimace' });
  const c = put(ich, .9, 0, 2, -PI / 2); act(c, L, [[0, hug(L)]]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); herz(c, L, .1, 3); frage(L, 'Schon okay! ❤', .15, ich, 2.4);
  orbit(V(0, 3.2, 2), 8.2, lerp(.25, -.15, L.k), .1, lerp(60, 54, L.k)); },
  [[0, 'hug', .7], [.2, 'happy_hum', .5]]);
// 8 «Deshalb nennen mich alle»: los vecinos me señalan riéndose en la calle
shot(8.13, 'W', null, L => { stadt_(); const c = put(ich, 0, 0, -2, 0); act(c, L, [[0, { aLx: .3, aRx: .3, headX: .1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  crowdAt(L, 0, -2, 7, 4.2, 6, 11, { mode: i => i % 3 ? 'point' : 'cheer', face: V(0, 0, -2), gap: 1.3 }); const e = easeOut(L.k); cam([lerp(2, 0, e), lerp(6.5, 5.5, e), 9.4], [0, 2.6, -2], 56); },
  [[0, 'laugh', .6], [.3, 'kids_laugh', .4]]);
// 9 «„die Taube“»: primer plano de la capucha de paloma; palomas de verdad aterrizan en mis hombros; cartel DIE TAUBE (zoom lento)
shot(9.09, 'Z', 'slow', L => { stadt_(); const c = put(ich, 0, 0, 0, 0); act(c, L, [[0, { aLx: .2, aRx: .2, headY: Math.sin(L.T * 3) * .2, headX: Math.sin(L.T * 9) * .08 }]]); cara(c, L.T, { expr: 'happy', mouth: 'grin' });
  tag(c, 'DIE TAUBE', kk(L, .1, .4) * 1.5, 3.8); onFace(c, 9, .2, 0, 40, L.k, 7); },
  [[.1, 'feathers', .7], [.3, 'pop', .5]]);
// 10 «Ich lebe von Krümeln.»: picoteo migas de mi mano como una paloma, la cabeza adelante y atrás
shot(10.17, 'C', null, L => { stadt_(); const c = put(ich, 0, 0, 0, .3); const p = Math.max(0, Math.sin(L.T * 14)); act(c, L, [[0, { aLx: 1.3, aLe: 1.5, aLz: -.4, headX: .3 + p * .35, lean: .08 + p * .08 }]]); cara(c, L.T, { eyes: 'happy', mouth: p > .5 ? 'o' : 'smile' });
  const h = wpos(c.aL.hand); const r = RNG(2); KR.set([...Array(14)].map(() => [h.x + (r() - .5) * .6, h.y + .45, h.z + (r() - .5) * .6]).concat([...Array(20)].map(() => [(r() - .5) * 4, .12, (r() - .5) * 4])), .9);
  NB('KRÜMEL = ESSEN', L, .3, 'gold', .2, .7); onBody(c, 13, .5, .15, 42, L.k, 11, .3); },
  [[0, 'chew', .6], [.4, 'chew', .6], [.8, 'gulp', .5]]);
// ---------- b: el Postbote y su Schwarm, Opa y Oma (11,33 – 24,21 s) ----------
// 11 «Der Postbote schreibt»: el cartero en un banco de la calle escribe una carta sobre la rodilla, corazones
shot(11.33, 'S', null, L => { stadt_(); clearNear(U_.g, -27, -8.6, 2); const c = sit(post, -27, 1.6, -8.4, 0, L, { aRx: 1.1, aRe: 1.3, aRz: -.3, aLx: .9, aLe: 1.2, aLz: .3, headX: .3 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  enMano(BR[0], c, [.2, -1.1, .4], [-1.2, 0, 0], 1, true); herz(c, L, .2, 3); tag(c, 'POSTBOTE', kk(L, .1, .4) * 1.3, 3.4); onBody(c, 15, .15, .12, 42, L.k, 13, -.05, 2.6); },
  [[0, 'pencil', .7], [.5, 'pencil', .6]]);
// 12 «seinem Schwarm»: ella en el porche de su casa de ladrillo, abrigo rojo, mirando el móvil; cartel SEIN SCHWARM y corazón
shot(12.55, 'I', null, L => { haus_(); const c = put(schwarm, 0, 0, -8.6, 0); act(c, L, [[0, 'phone_look']]); cara(c, L.T, { expr: 'neutral', mouth: 'flat' }); enMano(HANDY, c, [0, -1, .3], [-1.3, 0, 0], .55);
  tag(c, 'SEIN SCHWARM', kk(L, .05, .3) * 1.3, 3.2); badge3('heart', '', hp(c).add(V(1.6, 1, 0)), kk(L, .1, .3), .5); onBody(c, 14, -.15, .1, 42, L.k, 12, .1); },
  [[0, 'notif', .5], [.1, 'pop', .5]]);
// 13 «jeden Tag einen Brief»: el cartero mete una carta en el buzón azul de ella; cartel 1 BRIEF / TAG
shot(12.91, 'W', null, L => { haus_(); const k = kk(L, .1, .6); const c = put(post, 3.6, 0, -6.4, -PI / 2 - .3); act(c, L, [[0, { aRx: 1.4, aRe: .3, aRz: -.1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const b = show(BR[0], lerp(2.9, 2.3, k), 2.75, -7.3, 0, 1); b.rotation.set(0, PI / 2, 0); b.scale.setScalar(lerp(1, .6, k)); if (k >= 1) b.visible = false;
  NB('1 BRIEF', L, .2, 'gold', .17, .85); NB('JEDEN TAG', L, .55, 'num', .24, .65); orbit(V(2.6, 3.6, -7.4), lerp(17, 15, easeInOut(L.k)), .7, .12, 44); },
  [[.1, 'paper', .6], [.5, 'lid_click', .8]]);
// 14 «Sie zerreißt ihn»: ella saca la carta y la rompe en dos sin mirarla
shot(14.35, 'C', 'punch', L => { haus_(); const c = put(schwarm, 1.6, 0, -6.8, .4); const tear = kk(L, .15, .4); act(c, L, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.3, aRz: -.3, aLe: 1, aRe: 1 }], [.3, { aLx: 1.4, aRx: 1.4, aLz: .5, aRz: .5, aLe: .8, aRe: .8 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace', eyes: 'half' });
  if (tear < 1) enMano(BR[1], c, [0, -1, .4], [-1.4, 0, 0], 1); else { enMano(BH[0], c, [0, -1, .4], [-1.4, 0, .3], 1); enMano(BH[1], c, [0, -1, .4], [-1.4, 0, -.3], 1, true); }
  onBody(c, 11, .1, .05, 42, L.k, 9.5); },
  [[.2, 'rip', 1]]);
// 15 «ungelesen»: los pedazos caen al cubo de basura; cartel UNGELESEN en rojo
shot(15.03, 'F', null, L => { haus_(); const t = L.lt; for (let i = 0; i < 2; i++) { const b = show(BH[i], -4.6 + i * .5 + Math.sin(t * 6 + i) * .3, Math.max(2.3, 6 - t * 6), -8.3, 0, 1); b.rotation.set(t * 4 + i, t * 3, 0); }
  const c = put(schwarm, -1.6, 0, -7.6, -.6); act(c, L, [[0, { aRx: .9, aRz: -.4, aRe: .3, aLx: .2 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' });
  NB('UNGELESEN', L, .1, 'red', .2, .9); cam([-3, 4.2, 4.5], [-3.6, 2.4, -8.3], 46); },
  [[0, 'paper', .5], [.5, 'trash_hit', .8]]);
// 16 «aber er denkt:»: el cartero asoma detrás del seto, ojos soñadores
shot(15.87, 'R', null, L => { haus_(); const c = put(post, -6.5, -.6, -8, .5); act(c, L, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.2, aRe: 1.2, headZ: .2, lean: .1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile', eyes: 'happy' }); herz(c, L, .1, 2);
  onFace(c, 8, .1, -1, 40, L.k, 7); },
  [[0, 'leaves', .6], [.2, 'sigh', .5]]);
// 17 «„Immerhin hat sie ihn angefasst.“»: se abraza a sí mismo, flotando de felicidad, lluvia de corazones (zoom lento)
shot(16.82, 'Z', 'slow', L => { haus_(); const c = put(post, -4, Math.sin(L.T * 3) * .25 + .3, -7, .3); act(c, L, [[0, 'hug_self']]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); herz(c, L, 0, 5);
  frage(L, 'Sie hat ihn angefasst! ❤', .15, post, 2.4); onBody(c, 14, .1, .1, 44, L.k, 10); },
  [[0, 'happy_hum', .6], [.4, 'sparkle', .5]]);
// 18 «Mein Opa brachte»: en el salón, Opa avanza con una taza de café humeante, con cuidado; cartel OPA
shot(18.51, 'W', null, L => { stube_(); const c = anda(opa, L, STX - 8, 0, PI / 2 + .3, 1.6, 0, { expr: 'happy', mouth: 'smile' }); act(c, L, [[0, { ...walkP(L.T, 0), aRx: 1.3, aRe: 1.3, aRz: -.1 }]]); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(c, 'OPA', kk(L, .1, .4) * 1.3, 3.2); onBody(c, 14, .5, .12, 44, L.k, 12, .2); },
  [[0, 'footsteps_wood', .5], [.3, 'cup_rattle', .5]]);
// 19 «meiner Oma jeden Morgen einen Kaffee»: Opa le ofrece el café a Oma en el sofá; cartel OMA, sol de mañana por la ventana
shot(19.57, 'S', null, L => { stube_(1.1, 36); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' });
  const c = put(opa, STX - .6, 0, 3.4, PI / 2 + .5); act(c, L, [[0, { ...OFFER, aRx: 1.6, lean: .08 }]]); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(o, 'OMA', kk(L, .05, .35) * (1 - kk(L, .36, .42)) * 1.3, 3.2); NB('JEDEN MORGEN', L, .4, 'gold', .17, .7); cam([STX + lerp(5, 6, easeInOut(L.k)), 5.4, lerp(-5, -4, L.k)], [STX + 1.2, 4.6, 5], 50); },
  [[0, 'birds_morning', .4], [.3, 'cup_marble', .5]]);
// 20 «und sie schaute ihn nicht mal an»: Oma mira la tele, Opa con la taza, sonrisa que se apaga
shot(21.25, 'C', null, L => { stube_(1.1, 36); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4, headY: .05 }); cara(o, L.T, { expr: 'happy', mouth: 'smile' });
  const c = put(opa, STX - .4, 0, 4, PI / 2 + .4); act(c, L, [[0, OFFER], [.6, { aRx: 1.0, aRe: .8, headX: .25 }]]); cara(c, L.T, { expr: at(L, .5) ? 'sad' : 'worried', mouth: 'wavy' }); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  orbit(V(STX + 1.2, 3.6, 5.2), lerp(12, 10.5, L.k), PI + .6, .12, 44); },
  [[.5, 'sad_tone', .5]]);
// 21 «weil sie ihre Serie guckte»: por encima del hombro de Oma, la tele con «LIEBE IN VENEDIG»
shot(22.77, 'R', null, L => { stube_(.9, 20); tele(true); const o = sit(oma, STX, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'happy', mouth: 'o' });
  const e = easeIn(L.k); cam([STX + lerp(1.6, .8, e), lerp(7.2, 6.4, e), lerp(9.8, 7.5, e)], [STX, 5, -10], 48); },
  [[0, 'tv_static', .2], [.1, 'piano_note', .4]]);
// ---------- c: la regla del Level, el monstruo, los desaparecidos (24,21 – 43,11 s) ----------
const LV = [3, 12, 27, 45, 61, 78, 88, 95, 33, 50, 19, 70, 8, 56, 91, 40];
// 22 «Hier gilt:»: el Markt entero visto desde arriba, todos con su LEVEL encima (zoom lento)
shot(24.21, 'Z', 'slow', L => { markt_(); crowdBox(L, MX - 16, MX + 16, 10, 22, 14, 5, { mode: i => ['talk', 'look', 'wave'][i % 3] });
  POST.push(() => EX.filter(c => c.root.visible).forEach((c, i) => level(c, LV[i % LV.length], kk(L, i * .03, .3 + i * .03), { small: true })));
  const e = easeIn(L.k); cam([MX, lerp(24, 18, e), lerp(46, 40, e)], [MX, 3, 14], 50); },
  [[0, 'gente', .5], [.1, 'pop', .4]]);
// 23 «Je mehr Krümel du annimmst»: una vecina acepta una miga de otro y su LEVEL sube 45 → 46
shot(25.02, 'W', null, L => { markt_(); const g = put(EX[5], MX - 1.8, 0, 14, PI / 2); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'happy', mouth: 'smile' });
  const c = put(EX[2], MX + 1.8, 0, 14, -PI / 2); act(c, L, [[0, { aRx: .5 }], [.5, { aRx: 1.4, aRe: .3 }]]); cara(c, L.T, { expr: at(L, .55) ? 'happy' : 'neutral', mouth: at(L, .55) ? 'open_smile' : 'o' });
  const hp_ = wpos(g.aR.hand); KR.set([[hp_.x + .4, hp_.y - .2, hp_.z]], 1); levelTo(c, 45, 46, L, .6); herz(c, L, .6, 2);
  const e = easeInOut(L.k); cam([MX + lerp(-1, 1, e), 4.6, 14 + lerp(16, 14, e)], [MX, 3, 14], 46); },
  [[.5, 'pop', .6], [.6, 'coin_drop', .6]]);
// 24 «desto höher steigt dein Level.»: YO aceptando migas sin parar: 97 → 98 → 99
shot(26.6, 'C', 'punch', L => { markt_(); const c = put(ich, MX, 0, 14, 0); act(c, L, [[0, HOLD2]]); laughF(c, L.T); const n = L.lt < .35 ? 97 : L.lt < .8 ? 98 : 99;
  level(c, n, 1, { sc: 1.25, hit: Math.exp(-((L.lt < .35 ? L.lt : L.lt < .8 ? L.lt - .35 : L.lt - .8)) * 7) }); migas(L, V(MX, 4, 14.6), 30, 0, { r: .9, h: 4 });
  crowdAt(L, MX, 14, 4, 4.5, 6, 7, { mode: 'clap', gap: 1.4 }); onBody(c, 14, 0, .1, 42, L.k, 12); },
  [[0, 'coin_drop', .6], [.35, 'coin_drop', .7], [.8, 'coin_drop', .8]]);
// 25 «Und man sagt,»: dos abuelas en un banco del Markt cuchichean
shot(27.88, 'S', null, L => { markt_(); const a = sit(OLD[1], MX - 11, 1.6, -24, 0, L, { headY: -.4, lean: .1 }); const b = sit(OLD[3], MX - 9, 1.6, -24, 0, L, { headY: .4, aLx: .9, aLe: 1.5 }); cara(a, L.T, { expr: 'shock', mouth: 'o' }); cara(b, L.T, { expr: 'sus', mouth: lips(L, 27.88, 28.9) });
  frage(L, 'Psst… 🤫', .2, b, 2.2); orbit(V(MX - 10, 4, -24), lerp(13, 11.5, L.k), lerp(-.2, .15, L.k), .12, 44); },
  [[0, 'whisper', .7]]);
// 26 «wer Level 100 erreicht,»: un vecino en la plaza llega a 99 → 100, el cartel se pone rojo; todos se apartan
shot(29.01, 'F', null, L => { markt_(); const c = put(EX[9], MX, 0, 12, 0); act(c, L, [[0, HOLD2], [.5, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]); cara(c, L.T, { expr: at(L, .5) ? 'happy' : 'neutral', mouth: at(L, .5) ? 'laugh' : 'smile' });
  levelTo(c, 99, 100, L, .5, { sc: 1.2 }); crowdAt(L, MX, 12, 6, 6, 8, 3, { mode: i => at(L, .5) ? 'shock' : 'look' }); onBody(c, 15, 0, .1, 44, L.k, 13); },
  [[.5, 'buzzer', .7], [.55, 'gasp', .6]]);
// 27 «verschwindet.»: ¡puf! desaparece en una nube; queda solo su gorra en el suelo
shot(30.66, 'C', 'punch', L => { markt_(); const c = put(EX[9], MX, 0, 12, 0); act(c, L, [[0, UP2]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); puf(c, L, .15);
  crowdAt(L, MX, 12, 6, 6, 8, 3, { mode: 'shock' }); NB('WEG!', L, .2, 'red', .2, 1); cam([MX, 5, 27], [MX, 3, 12], 46); },
  [[.15, 'magic_hit', .9], [.25, 'gasp', .6]]);
// 28 «Dann kommt ein Monster»: el cielo se oscurece, una sombra enorme pasa; la gente mira arriba
shot(31.48, 'G', null, L => { markt_(); DARK = .25 * L.k; crowdAt(L, MX, 14, 9, 3, 8, 13, { mode: 'point', full: true, face: V(MX, 40, 14) });
  monstruo(L, MX + lerp(-60, 20, L.k), 22, 0, PI / 2, 1.1, { flap: 1, fly: true }); cam([MX, 3, 34], [MX - 5, 14, 0], 58); },
  [[0, 'wind', .7], [.1, 'feathers', .8], [.3, 'monstruo', .6]]);
// 29 «mit Taubenkopf»: la cabeza de paloma gigante, ojos naranjas, inclina la cabeza (zoom lento)
shot(32.6, 'Z', 'slow', L => { markt_(); DARK = .2; const m = monstruo(L, MX, 0, -2, 0, 1.1, { flap: .2, hy: Math.sin(L.T * 2) * .35, hx: .15 }); const e = easeIn(L.k);
  cam([MX + 2, 17, lerp(26, 16, e)], [MX, 17.2, -2], 44); },
  [[0, 'growl', .6], [.3, 'heartbeat', .6]]);
// 30 «und nimmt ihn mit.»: se lo lleva volando entre las patas hacia las montañas
shot(33.24, 'S', null, L => { markt_(); DARK = .15; const y = 4 + L.lt * 10; const m = monstruo(L, MX - 4 + L.lt * 6, y, 0, PI / 2 + .4, 1, { flap: 1, fly: true });
  const c = put(EX[11], MX - 4 + L.lt * 6, y - 3, .5, PI / 2); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 9) * .6, lRx: -Math.sin(L.T * 9) * .6 }]]); shock(c, L); c.blob.visible = false; level(c, 100, 1, { small: true });
  cam([MX, 5, 32], [MX, 10 + L.lt * 6, 0], 54); },
  [[0, 'whoosh_up', .7], [.2, 'scream_girl', .4]]);
// 31 «Zuerst mein Opa,»: Opa en el jardín delantero con LEVEL 100… y las patas del monstruo lo alzan
shot(34.32, 'F', null, L => { haus_(); const k = kk(L, .45, 1.1); const c = put(opa, 0, k * 8, -7, 0); act(c, L, [[0, OFFER], [.45, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3 }]]); cara(c, L.T, { expr: at(L, .45) ? 'shock' : 'happy', mouth: at(L, .45) ? 'o' : 'smile' }); c.blob.visible = !at(L, .45);
  enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1); level(c, 100, 1, { sc: 1.1 }); if (at(L, .3)) monstruo(L, 0, 8 + k * 8, -7.6, 0, .9, { flap: 1, fly: true });
  cam([0, 5, 10], [0, 4 + k * 5, -7], 54); },
  [[.3, 'feathers', .8], [.45, 'gasp_old', .7]]);
// 32 «dann der Postbote.»: el cartero junto al buzón, LEVEL 100, alzado: las cartas caen
shot(35.44, 'W', null, L => { haus_(); const k = kk(L, .25, 1); const c = put(post, 4, k * 8, -6.5, -.3); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 9) * .5 }]]); shock(c, L); c.blob.visible = !at(L, .25);
  level(c, 100, 1, { sc: 1.1 }); monstruo(L, 4, 8 + k * 8, -7, -.3, .9, { flap: 1, fly: true }); for (let i = 0; i < 6; i++) { const b = show(BR[i + 2], 4 + Math.sin(i * 2) * 2, Math.max(.2, 6 - L.lt * 5 + i * .3), -6 + Math.cos(i) * 1.5, i, 1); b.rotation.x = L.T * 3 + i; }
  cam([4, 5, 9.5], [4, 4 + k * 5, -6.5], 54); },
  [[0, 'feathers', .7], [.2, 'paper', .7], [.3, 'shout_m', .5]]);
// 33 «Beide hatten gerade Level 100 erreicht.»: dos fotos en el tablón de la plaza: OPA y POSTBOTE, los dos con LEVEL 100
shot(36.45, 'I', null, L => { markt_(); const a = put(opa, MX - 2.4, 0, 14, .2), b = put(post, MX + 2.4, 0, 14, -.2); for (const c of [a, b]) { act(c, L, [[0, UP2]]); laughF(c, L.T); level(c, 100, kk(L, .1, .4), { sc: 1 }); }
  grade.uniforms.sepia.value = .6; NB('LEVEL 100', L, .5, 'red', .17, .9); cam([MX, 5, 14 + lerp(17, 15, L.k)], [MX, 3.2, 14], 46); },
  [[0, 'foto', .7], [.5, 'braam_short', .5]]);
// 34 «Und obwohl niemand weiß,»: tablón VERMISST con las caras; vecinos encogiéndose de hombros
shot(38.8, 'S', null, L => { markt_(); const sg = show(BR[8], MX, 6, 9.6, 0, 4); crowdBox(L, MX - 6, MX + 6, 14, 17, 4, 21, { mode: 'look', expr: 'confused' });
  POST.push(() => EX.filter(c => c.root.visible).forEach((c, i) => act(c, L, [[0, 'shrug']]))); NB('VERMISST', L, 0, 'red', .2, 1); cam([MX, 5, 30], [MX, 3.6, 12], 46); },
  [[0, 'murmur', .5]]);
// 35 «wo sie sind,»: el sillón vacío de Opa con su taza fría; Oma sola mirando la tele
shot(39.92, 'B', null, L => { stube_(.8, 16); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' }); show(TASSE, STX - 9.2, 2.5, 3.2, 0, 1.1);
  NB('?', L, .1, 'q', .25, 1); cam([STX - lerp(12.5, 11.5, L.k), 5.6, 11], [STX - 9, 2.6, 3], 46); },
  [[0, 'clock_tick', .6]]);
// 36 «bekommt sein Schwarm immer noch Briefe»: ella abre el buzón y caen montones de cartas
shot(40.71, 'F', null, L => { haus_(); const c = put(schwarm, 1.4, 0, -6.2, .6); act(c, L, [[0, { aRx: 1.6, aRe: .2 }], [.4, { aLx: .6, aRx: .6, aLz: .6, aRz: .6, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  for (let i = 0; i < 12; i++) { const t = Math.max(0, L.lt - .3 - i * .04); const b = show(BR[i], 2.2 + Math.sin(i * 3) * .8 * t * 3, Math.max(.15, 2.7 - 6 * t * t), -7.4 + t * 2 + Math.cos(i) * .3, i, 1); b.rotation.set(t * 5 + i, i, 0); }
  NB('BRIEFE', L, .35, 'gold', .2, .9); orbit(V(1.8, 3.6, -6.8), lerp(15, 13, L.k), .5, .15, 44); },
  [[.3, 'lid_click', .7], [.35, 'paper', .8], [.5, 'gasp_f', .5]]);
// 37 «vom Postboten.»: las cartas bajan del cielo, firmadas con un corazón; plumas cayendo
shot(41.89, 'Z', null, L => { haus_(); for (let i = 0; i < 8; i++) { const b = show(BR[i], -3 + i * .9, 12 - ((L.lt * 3 + i * .7) % 10), -7 + Math.sin(i * 2), 0, 1.4); b.rotation.set(Math.sin(L.T * 2 + i) * .6, L.T + i, Math.cos(L.T * 2 + i) * .4); }
  const c = put(schwarm, 0, 0, -8, 0); act(c, L, [[0, { headX: -.4, aLx: .3, aRx: .3 }]]); cara(c, L.T, { expr: 'confused', mouth: 'o' }); cam([0, 2.6, 6], [0, 6, -8], 54); },
  [[0, 'feathers', .5], [.1, 'whoosh_magic', .4]]);
// ---------- d: Level 99, la pista del alcalde, la noche del «Gute Nacht» (43,11 – 63,44 s) ----------
// 38 «Ich war auf Level 99,»: YO en la calle, LEVEL 99 enorme y parpadeando, sudando (golpe de zoom)
shot(43.11, 'C', 'punch', L => { stadt_(); const c = put(ich, 0, 0, 0, .15); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, headX: -.1 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' }); sweat(c, L.T);
  level(c, 99, 1, { sc: 1.45, hit: Math.abs(Math.sin(L.T * 8)) * .3 }); onBody(c, 14, .1, .1, 42, L.k, 12); },
  [[0, 'heartbeat', .7]]);
// 39 «deshalb wollte ich wissen,»: con lupa y gorra de detective, decidido, mirando al cielo
shot(44.79, 'W', null, L => { stadt_(); const c = put(ich, 0, 0, -2, -.3); act(c, L, [[0, { aRx: 2.0, aRe: 1.6, aRz: -.4, headX: -.35 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); level(c, 99, 1, { small: true });
  orbit(V(0, 3.6, -2), lerp(13, 11.5, L.k), lerp(-.6, -.3, L.k), -.05, 46); },
  [[0, 'swipe', .3]]);
// 40 «wohin es sie bringt.»: señalo las montañas al fondo; una silueta de alas a lo lejos
shot(45.73, 'S', null, L => { markt_(); const c = put(ich, MX, 0, 20, PI); act(c, L, [[0, 'point']]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); monstruo(L, MX - 30 + L.lt * 8, 60, -160, PI / 2, 1.2, { flap: 1, fly: true });
  cam([MX + 3, 4.6, 31], [MX - 6, 14, -40], 50); },
  [[0, 'wind', .5], [.3, 'feathers', .3]]);
// 41 «Aber vorher fiel mir»: escondido tras un seto, espío (cara de sospecha)
shot(46.68, 'R', null, L => { markt_(); const c = put(ich, MX - 14, -.8, 20, PI / 2 + .3); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3, lean: .2 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' });
  NB('?', L, .2, 'q', .24, .9); onFace(c, 8, .2, -1.4, 40, L.k, 6.5); },
  [[0, 'leaves', .6]]);
// 42 «etwas Seltsames auf:»: lo que veo: el alcalde, de espaldas a la gente, se frota las manos sonriendo (zoom lento)
shot(47.9, 'Z', 'slow', L => { markt_(); const c = put(bm, MX + 4, 0, -20, -.3); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5, aLy: Math.sin(L.T * 12) * .2 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  const e = easeIn(L.k); cam([MX + 2, 5, lerp(4, -6, e)], [MX + 4, 4.2, -20], 44); },
  [[.1, 'evil_laugh', .4]]);
// 43 «Jedes Mal, wenn jemand verschwand,»: ¡puf! otro vecino desaparece en la plaza
shot(49.01, 'F', null, L => { markt_(); const c = put(EX[13], MX, 0, 12, .2); act(c, L, [[0, UP2]]); happy(c, L); level(c, 100, 1, { small: true }); puf(c, L, .5); crowdAt(L, MX, 12, 5, 6, 8, 31, { mode: at(L, .5) ? 'shock' : 'look' });
  cam([MX + 2, 5, 28], [MX, 3, 12], 46); },
  [[.5, 'magic_hit', .8]]);
// 44 «hatte der Bürgermeister etwas Neues.»: el ALCALDE presentado: chistera, banda, bigote retorcido; cartel BÜRGERMEISTER
shot(50.81, 'I', null, L => { markt_(); const c = put(bm, MX, 0, -14, 0); act(c, L, [[0, CROSS]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); tag(c, 'BÜRGERMEISTER', kk(L, .1, .4) * 1.3, 3.6);
  onBody(c, 15, -.2, .14, 44, L.k, 12.5, .1); },
  [[0, 'gong', .4], [.1, 'pop', .5]]);
// 45 «Eine Villa,»: el alcalde ante su villa nueva, brazos abiertos; cartel NEU!
shot(52.59, 'W', null, L => { villa_(); const c = put(bm, VX, 0, 14, 0); act(c, L, [[0, { aLx: 1.8, aRx: 1.8, aLz: .9, aRz: .9 }]]); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); NB('NEU!', L, .15, 'gold', .17, .9);
  cam([VX + lerp(-6, 6, easeInOut(L.k)), 7, 40], [VX, 7, -4], 52); },
  [[0, 'cash_reg', .6], [.2, 'cheer', .3]]);
// 46 «einen Sportwagen,»: un deportivo rojo con un lazo dorado; el alcalde le da palmaditas
shot(53.45, 'S', null, L => { villa_(); show(CAR, VX + 4, 0, 16, -.5, 1); const c = put(bm, VX - 1.6, 0, 18, .9); act(c, L, [[0, { aRx: 1.4, aRe: .4, aRz: -.2 + Math.sin(L.T * 10) * .1 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  NB('NEU!', L, .1, 'gold', .17, .8); orbit(V(VX + 2, 3, 16.5), lerp(15, 13, L.k), lerp(1.45, 1.15, L.k), .14, 46); },
  [[0, 'car', .6], [.4, 'honk', .4]]);
// 47 «eine goldene Uhr.»: primer plano de la mano con un reloj de bolsillo de oro que brilla
shot(54.51, 'F', null, L => { villa_(); const c = put(bm, VX, 0, 16, 0); act(c, L, [[0, { aRx: 1.6, aRe: 1.5, aRz: -.3, headX: .2 }]]); cara(c, L.T, { expr: 'happy', mouth: 'grin', eyes: 'happy' });
  const u = enMano(UHR, c, [0, -1.1, .5], [-.4, 0, 0], 1.4); funkenAt(wpos(u), L, .1); onFace(c, 10, -.4, .6, 42, L.k, 8.5); },
  [[0, 'watch_click', .7], [.2, 'sparkle', .6]]);
// 48 «In dieser Nacht schrieb mir meine Freundin»: de noche en mi cuarto, el móvil vibra en la mesilla y me ilumina la cara
shot(55.35, 'B', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  lp(0, wpos(hd).x, wpos(hd).y + .6, wpos(hd).z + 1, 26, 0xbfe0ff, 10); onBody(c, 13, .3, .1, 44, L.k, 11.5, .1, 3.8); },
  [[0, 'phone_vibrate', .8], [.4, 'notif', .6]]);
// 49 «„Gute Nacht“»: la pantalla del móvil: «Gute Nacht ❤» de Lea
shot(57.35, 'Z', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'happy', mouth: 'o' }); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  const p = wpos(hd), q = HANDY.getWorldDirection(V(0, 0, 0)); cam([p.x + q.x * 3.2, p.y + q.y * 3.2 + .1, p.z + q.z * 3.2], [p.x, p.y, p.z], lerp(40, 34, L.k)); },
  [[0, 'notif', .7]]);
// 50 «nach neun Tagen ohne ein Wort.»: «zuletzt online vor 9 Tagen»: cartel 9 TAGE y un calendario que pasa
shot(58.23, 'S', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'sad', mouth: 'wavy' }); enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  const n = Math.min(9, 1 + Math.floor(L.lt * 6)); NB(`${n} ${n === 1 ? 'TAG' : 'TAGE'}`, L, 0, 'red', .2, 1); NB('OHNE EIN WORT', L, .6, 'num', .27, .6); onBody(c, 13.5, -.4, .1, 44, L.k, 12, -.2, 3.8); },
  [[0, 'tick', .5], [.3, 'tick', .5], [.6, 'tick', .5], [.9, 'sad_tone', .4]]);
// 51 «Und ich antwortete sofort.»: me siento de golpe y tecleo a toda velocidad, corazones; el chat «GUTE NACHT!!! ❤❤❤»
shot(60.15, 'C', 'punch', L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.4, aRe: 1.5, aRz: -.25, aLx: 1.4, aLe: 1.5, aLz: .25, aRy: Math.sin(L.T * 30) * .15, aLy: Math.cos(L.T * 30) * .15 }); laughF(c, L.T); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(at(L, .5) ? 2 : 1);
  herz(c, L, .3, 4); NB('SOFORT!', L, .1, 'gold', .2, .9); onBody(c, 12, .2, .14, 44, L.k, 10.5, 0, 3.8); },
  [[0, 'typing', .9], [.6, 'notif', .5]]);
// 52 «Level 100.»: el cartel salta de 99 a 100 en rojo; luz roja, mi cara de pánico; ¡la sombra en la ventana! (zoom lento)
shot(62.02, 'Z', 'slow', L => { schlaf_(); TINT = `rgba(255,0,30,${(.12 * kk(L, .1, .5)).toFixed(3)})`; const c = sit(ich, SX, 3.2, -2, 0, L, { aLx: .6, aRx: .6, aLz: .6, aRz: .6, aLe: 1.6, aRe: 1.6 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55);
  levelTo(ich, 99, 100, L, .15, { sc: 1.5 }); onFace(c, 8, .1, 0, 40, L.k, 5.5); },
  [[.15, 'buzzer', .8], [.3, 'heartbeat', .7]]);
// ---------- e: el nido entre las montañas, la verdad (63,44 – 87,39 s) ----------
const NY = .95; // altura del fondo del nido
// 53 «Das Monster trug mich»: vuelo al amanecer: el monstruo me lleva entre sus patas sobre la ciudad
shot(63.44, 'W', null, L => { gold(); use('U'); const x = -20 + L.lt * 14; monstruo(L, x, 30, 0, PI / 2, 1, { flap: 1, fly: true }); const c = put(ich, x, 27, .6, PI / 2); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 8) * .5, lRx: -Math.sin(L.T * 8) * .5 }]]); shock(c, L); c.blob.visible = false;
  cam([x - 4, 26, 26], [x, 29, 0], 54); },
  [[0, 'wind', .8], [.1, 'feathers', .7]]);
// 54 «zwischen zwei Bergen»: el monstruo vuela entre las dos montañas enormes
shot(64.38, 'S', null, L => { nest_(); const z = -150 + L.lt * 40; monstruo(L, NX, 70, z, 0, 1.4, { flap: 1, fly: true }); cam([NX + 10, 40, 60], [NX, 70, -150], 52); NB('2 BERGE', L, .1, 'num', .18, .7); },
  [[0, 'wind', .7]]);
// 55 «zu einem riesigen Nest.»: el NIDO gigante visto desde arriba (zoom lento)
shot(65.54, 'Z', 'slow', L => { nest_(); crowdAt(L, NX, 0, 10, 4, 14, 41, { mode: 'wave', full: true, y: NY, face: V(NX, 60, 30) }); const e = easeIn(L.k); cam([NX, lerp(70, 50, e), lerp(70, 50, e)], [NX, 0, 0], 50); },
  [[0, 'birds', .5]]);
// 56 «Dort saßen alle Verschwundenen.»: dentro del nido: Opa, el cartero y todos los desaparecidos me saludan, con LEVEL 100
shot(66.82, 'W', null, L => { nest_(); const a = put(opa, NX - 2.6, NY, 4, .2), b = put(post, NX + 2.6, NY, 4, -.2); for (const c of [a, b]) { act(c, L, [[0, 'wave']]); happy(c, L); level(c, 100, 1, { small: true }); }
  crowdBox(L, NX - 12, NX + 12, -4, 0, 8, 51, { mode: 'wave', y: NY }); POST.push(() => EX.filter(c => c.root.visible).forEach(c => level(c, 100, 1, { small: true }))); cam([NX, 6.4, 22], [NX, 3.4, 2], 50); },
  [[0, 'cheer', .5]]);
// 57 «Sie aßen Brotkrümel, ja,»: comen migas a puñados alrededor del pan gigante
shot(68.62, 'R', null, L => { nest_(); show(TASSE, 0, -100, 0); [[-2.5, 0], [2.5, .6], [0, 2.6]].forEach(([x, z], i) => { const c = put(EX[i + 2], NX + 3 + x, NY, -2 + z + 3, faceTo(V(x, 0, z + 3), V(0, 0, 0)) + PI); const p = Math.max(0, Math.sin(L.T * 9 + i)); act(c, L, [[0, { aRx: 1.6, aRe: 2 - p, aRz: -.3 }]]); cara(c, L.T, { eyes: 'happy', mouth: p > .5 ? 'o' : 'smile' }); });
  suelo(V(NX + 3, NY, 1), 50, 4, 11); onBody(EX[2], 14, .6, .25, 46, L.k, 12, .3); },
  [[0, 'chew', .7], [.5, 'chew', .6]]);
// 58 «aber endlich hatten sie einen Partner:»: parejas sentadas de la mano, corazones por todas partes
shot(70.24, 'I', null, L => { nest_(); [[EX[0], EX[4]], [EX[7], EX[10]], [post, EX[2]]].forEach(([a, b], i) => { const x = NX - 7 + i * 7; sit(a, x - .9, NY + .8, 2, 0, L, { aRx: .4, aRz: -.4 }); sit(b, x + .9, NY + .8, 2, 0, L, { aLx: .4, aLz: .4 }); for (const c of [a, b]) cara(c, L.T, { eyes: 'happy', mouth: 'smile' }); herz(a, L, .1 + i * .1, 1); });
  NB('PARTNER ❤', L, .3, 'gold', .17, .8); cam([NX, 5.4, lerp(22, 19, L.k)], [NX, 2.8, 2], 52); },
  [[0, 'happy_hum', .5], [.3, 'sparkle', .5]]);
// 59 «jemanden, der genauso ein Krümelsammler war wie sie.»: una pareja comparte UNA miga: los dos felices
shot(72.13, 'F', null, L => { nest_(); const a = put(EX[7], NX - 1.2, NY, 6, PI / 2), b = put(EX[10], NX + 1.2, NY, 6, -PI / 2); act(a, L, [[0, OFFER]]); act(b, L, [[0, OFFER]]); for (const c of [a, b]) { cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); level(c, 100, 1, { small: true }); }
  const h = wpos(a.aR.hand).lerp(wpos(b.aR.hand), .5); KR.set([[h.x, h.y + .2, h.z]], 1.2); herz(a, L, .2, 2); herz(b, L, .3, 2); onBody(a, 12, PI / 2 + .3, .08, 44, L.k, 10, PI / 2 + .1); },
  [[.2, 'sparkle', .6]]);
// 60 «Als ich mit allen redete,»: me siento con ellos en círculo y hablo con las manos
shot(74.75, 'S', null, L => { nest_(); const c = put(ich, NX, NY, 6, PI); act(c, L, [[0, { aRx: .9 + Math.sin(L.T * 4) * .3, aRe: 1.2, aLx: .6 + Math.cos(L.T * 4) * .3, aLe: 1.1 }]]); talk(c, L.T, 74.75, 76, 'talk');
  crowdAt(L, NX, 6, 6, 4, 5, 61, { mode: 'nod', y: NY, face: V(NX, 0, 6), gap: .9 }); orbit(V(NX, 3, 6), lerp(15, 13, L.k), lerp(.2, -.2, L.k), .25, 48); },
  [[0, 'murmur', .5]]);
// 61 «merkte ich:»: mi cara de darme cuenta, «!» enorme
shot(76.01, 'C', 'punch', L => { nest_(); const c = put(ich, NX, NY, 6, 0); act(c, L, [[0, { aLx: .4, aRx: .4, headX: -.1 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); NB('!', L, .05, 'q', .22, 1.2); onFace(c, 7.5, .1, 0, 40, L.k, 6.5); },
  [[0, 'gasp', .7]]);
// 62 «Das Monster war gar nicht böse.»: el monstruo acurrucado como un gatito mientras la gente lo acaricia; corazones; pajarita
shot(76.7, 'Z', 'slow', L => { nest_(); const m = monstruo(L, NX, NY - .5, -6, 0, 1, { flap: .15, bow: true, hx: .3 + Math.sin(L.T * 2) * .05, hy: Math.sin(L.T * 1.2) * .25 }); badge3('heart', '', V(NX, 22, -4), kk(L, .1, .4), .8);
  const c = put(ich, NX - 3, NY, 0, PI - .3); act(c, L, [[0, { aRx: 2.2, aRe: .3, aRz: Math.sin(L.T * 6) * .2 }]]); happy(c, L); crowdBox(L, NX - 8, NX + 8, -1, 2, 3, 71, { mode: 'wave', y: NY, ry: PI });
  NB('NICHT BÖSE', L, .2, 'green', .16, .85); const e = easeIn(L.k); cam([NX + 3, lerp(9, 12, e), lerp(26, 18, e)], [NX, 11, -6], 50); },
  [[0, 'happy_hum', .5], [.2, 'feathers', .4]]);
// 63 «Es kaufte die Krümelsammler beim Bürgermeister,»: RECUERDO (sepia): de noche en la villa, el monstruo da un saco de oro al alcalde
shot(78.41, 'G', null, L => { villa_(true); grade.uniforms.sepia.value = .8; const m = monstruo(L, VX, 0, 15, 0, .6, { flap: .2, hy: -.4 }); const c = put(bm, VX, 0, 21.5, PI); act(c, L, [[0, HOLD2]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  const u = enMano(UHR, c, [0, -1.1, .5], [0, 0, 0], 1); NB('€€€', L, .2, 'gold', .17, 1); cam([VX - 18, 6.5, 18.2], [VX, 5.5, 18.2], 54); },
  [[0, 'coins', .8], [.3, 'evil_laugh', .4]]);
// 64 «weil es nie Freunde wie sie hatte.»: el monstruo solo en la cumbre nevada, triste; luego todos lo abrazan
shot(80.59, 'B', null, L => { nest_(); const m = monstruo(L, NX, NY - .5, -6, 0, 1, { flap: .1, hx: .35, bow: true }); crowdBox(L, NX - 6, NX + 6, -2, 1, 6, 81, { mode: 'cheer', y: NY, ry: PI });
  badge3('heart', '', V(NX, 20, -4), kk(L, .3, .6), 1); NB('FREUNDE', L, .3, 'gold', .17, .9); cam([NX, 8, lerp(16, 14, L.k)], [NX, 9, -4], 58); },
  [[0, 'hug', .6], [.3, 'cheer', .5]]);
// 65 «Wir kamen alle zurück in die Stadt»: el monstruo aterriza en el Markt con todos en la espalda
shot(82.01, 'W', null, L => { markt_(); const y = Math.max(0, 14 - L.lt * 14); monstruo(L, MX, y, -2, 0, 1.1, { flap: y > 0 ? 1 : .2, fly: y > 0, bow: true }); crowdAt(L, MX, 10, 8, 10, 14, 91, { mode: 'cheer', full: true });
  cam([MX + 6, 5, 34], [MX, 10, -2], 54); },
  [[0, 'feathers', .7], [.9, 'thud', .7], [1, 'cheer', .6]]);
// 66 «und erzählten die Wahrheit:»: subido en el borde de la fuente, grito y señalo; la gente escucha
shot(83.71, 'C', null, L => { markt_(); const c = put(ich, MX, 1.6, 9.4, 0); act(c, L, [[0, 'point']]); talk(c, L.T, 83.71, 85.1, 'angry'); crowdBox(L, MX - 9, MX + 2, 14, 18, 7, 101, { mode: 'shock', face: V(MX, 0, 9.4) });
  cam([MX + lerp(10, 9, L.k), 3.6, 16], [MX, 4.6, 10], 50); },
  [[0, 'shout_m', .5], [.3, 'gasp', .5]]);
// 67 «Der Bürgermeister verkaufte uns»: RECUERDO: el alcalde cuenta billetes en su despacho; cartel VERKAUFT!
shot(85.15, 'G', null, L => { villa_(); grade.uniforms.sepia.value = .6; const c = put(bm, VX, 0, 14, 0); act(c, L, [[0, { aRx: 1.3, aRe: 1.2 + Math.sin(L.T * 16) * .3, aLx: 1.3, aLe: 1.3 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); funkenAt(wpos(c.aR.hand), L, 0);
  NB('VERKAUFT!', L, .1, 'red', .17, 1); onBody(c, 12, .2, .1, 44, L.k, 10); },
  [[0, 'cash_reg', .8], [.3, 'coins', .6]]);
// 68 «wie Ware.»: los vecinos con etiquetas de precio colgando: 49 €, 99 €, 199 €
shot(85.87, 'F', null, L => { markt_(); [-3.4, 0, 3.4].forEach((x, i) => { const c = put(EX[i + 5], MX + x, 0, 14, 0); act(c, L, [[0, { aLx: .2, aRx: .2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); badge3('tag', ['49 €', '99 €', '199 €'][i], hp(c).add(V(0, 2.4, 0)), kk(L, i * .12, .3 + i * .12), .8); });
  cam([MX, 4.4, 14 + lerp(17, 15, L.k)], [MX, 3.2, 14], 46); },
  [[0, 'cash_reg', .6], [.3, 'pop', .5]]);
// ---------- f: la noche del pueblo, la caída del alcalde, final (87,39 – 115,2 s) ----------
// 69 «In dieser Nacht wartete niemand»: de noche, el móvil de Schwarm boca abajo en el porche; ella se va con el abrigo
shot(87.39, 'W', null, L => { haus_(true); const c = anda(schwarm, L, -.6, -8.2, PI / 2, 2.2, 0, { expr: 'determined', mouth: 'flat' }); const h = show(HANDY, 1.6, 1.3, -7.6, 0, .55); h.rotation.set(PI / 2, 0, .3);
  NB('NACHT', L, .1, 'cyan', .17, .8); orbit(V(.8, 3.2, -8), lerp(15, 13, easeInOut(L.k)), lerp(.3, .1, L.k), .14, 46); },
  [[0, 'night_crickets', .5], [.3, 'heel_steps', .5]]);
// 70 «auf Nachrichten,»: el móvil vibra en la mesa… nadie lo coge; cartel 0 NACHRICHTEN
shot(88.51, 'I', null, L => { haus_(true); const h = show(HANDY, 1.6, 1.3 + Math.abs(Math.sin(L.T * 40)) * .03, -7.6, 0, .55); h.rotation.set(-PI / 2, 0, .3 + Math.sin(L.T * 40) * .03); HANDY.userData.set(2);
  badge3('x', '', V(1.6, 2.4, -7.6), kk(L, .45, .7), .5); NB('0 NACHRICHTEN', L, .2, 'num', .2, .75); cam([1.6 + lerp(-1, 1, L.k), 4.6, -7.6 + 5], [1.6, 1.4, -7.6], 42); },
  [[0, 'phone_vibrate', .6], [.5, 'buzzer_wrong', .4]]);
// 71 «Briefe»: el buzón azul a rebosar de cartas, nadie lo abre
shot(89.93, 'R', null, L => { haus_(true); for (let i = 0; i < 6; i++) { const b = show(BR[i], 2.3 + (i - 2.5) * .12, 2.9 + i * .05, -7.3, i, .9); b.rotation.set(.3 * Math.sin(i), PI / 2, .2 * i); }
  NB('BRIEFE', L, .05, 'gold', .2, .8); cam([2.3 + lerp(5, 4, L.k), 3.6, -3.5], [2.3, 2.6, -7.3], 44); },
  [[0, 'paper', .6]]);
// 72 «oder Kaffee.»: la taza de café humeando sola en la mesita, nadie la recoge
shot(90.51, 'S', null, L => { stube_(.35, 8); show(TASSE, STX, 2.45, -1.2, 0, 1.4); NB('KAFFEE', L, .05, 'gold', .2, .8); badge3('x', '', V(STX, 4.2, -1.2), kk(L, .3, .55), .5);
  cam([STX + lerp(-2.5, -1.5, L.k), 4.4, 4.2], [STX, 2.6, -1.2], 40); },
  [[0, 'clock_tick', .5], [.3, 'cup', .3]]);
// 73 «Die ganze Stadt ging»: la calle de noche, todo el pueblo camina en marcha con cara decidida
shot(91.14, 'G', null, L => { stadt_(true); const o = put(oma, 0, 0, 4 - L.lt * 2.2, PI); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  crowdBox(L, -6, 6, 7, 13, 14, 131, { mode: 'walk', expr: 'angry', ry: PI, speed: 2.2 }); cam([lerp(3, 1, L.k), 5.2, -9.8], [0, 3, 5], 60); },
  [[0, 'crowd_steps', .7], [.3, 'murmur', .4]]);
// 74 «direkt zum Haus»: plano cenital de la marcha cruzando el Markt hacia la villa
shot(92.06, 'Z', null, L => { markt_(true); crowdBox(L, MX - 7, MX + 7, 4, 16, 16, 141, { mode: 'walk', expr: 'angry', ry: PI, speed: 2.4 }); const o = put(oma, MX, 0, 2 - L.lt * 2.4, PI); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  cam([MX + lerp(-6, -3, L.k), 22, 18], [MX, 0, 6], 50); },
  [[0, 'footsteps_group', .7], [.4, 'shout_crowd', .3]]);
// 75 «des Bürgermeisters,»: la multitud ante la verja dorada de la villa iluminada
shot(93.05, 'B', null, L => { villa_(true); crowdBox(L, VX - 9, VX + 9, 30, 36, 18, 151, { mode: i => i % 3 ? 'point' : 'talk', expr: 'angry', ry: PI }); NB('BÜRGERMEISTER', L, .1, 'red', .17, .75);
  cam([VX + lerp(4, 2, L.k), 6, 46], [VX, 6, 10], 50); },
  [[0, 'shout_crowd', .6], [.4, 'fence_rattle', .5]]);
// 76 «und die Erste,»: la multitud se abre y Oma avanza sola por el camino, decidida
shot(94.0, 'P', null, L => { villa_(true); const o = anda(oma, L, VX, 6 - 0, PI, 2.6, 0, { expr: 'angry', mouth: 'flat' }); crowdBox(L, VX - 10, VX - 3.5, 2, 12, 7, 161, { mode: 'look', expr: 'shock' }); crowdBox(L, VX + 3.5, VX + 10, 2, 12, 7, 162, { mode: 'look', expr: 'shock' });
  NB('1.', L, .2, 'gold', .2, 1); cam([VX + 2.5, 4.4, -5.5], [VX, 3.4, 8], 50); },
  [[0, 'heel_steps', .6], [.3, 'crowd_ohh', .4]]);
// 77 «an die Tür klopfte,»: Oma golpea la puerta enorme con el puño; la puerta tiembla
shot(94.88, 'C', 'punch', L => { villa_(true); const o = put(oma, VX - 1, 0, -10, PI); const p = Math.max(0, Math.sin(L.T * 22)); act(o, L, [[0, { aRx: 1.9 + p * .4, aRe: 1.2, aRz: -.1 }]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  VI.DO.position.z = 10.2 - p * .04; cam([VX + 1, 5, -1], [VX - 1, 4, -10.6], 50); },
  [[0, 'knock', .9], [.35, 'knock', .9], [.6, 'door_heavy', .5]]);
// 78 «war meine Oma.»: primer plano de Oma, gafas brillando, cartel OMA
shot(95.66, 'Z', 'slow', L => { villa_(true); const o = put(oma, VX + .5, 0, -9.4, 0); act(o, L, [[0, { aLx: .3, aRx: .3, aLz: .4, aRz: .4, aLe: 1.4, aRe: 1.4 }]]); cara(o, L.T, { expr: 'determined', mouth: 'flat' });
  tag(o, 'OMA', kk(L, .05, .3) * 1.4, 3.2); onFace(o, 8, .1, .2, 40, L.k, 6.5); },
  [[0, 'determined_hit', .6]]);
// 79 «Sie hatte endlich»: RECUERDO: Oma en el sofá con el mando, la tele aún encendida
shot(96.53, 'G', null, L => { stube_(.9, 20); tele(true); grade.uniforms.sepia.value = .5; const o = sit(oma, STX, 3.2, 6.2, PI, L, { aRx: 1.3, aRe: .6, aLx: .6, aLe: 1.2 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' });
  cam([STX + lerp(7, 6, L.k), 5.6, 2], [STX, 4.6, 6.2], 46); },
  [[0, 'flashback', .6], [.2, 'tv_static', .2]]);
// 80 «ihre Serie ausgemacht.»: ¡clic! la pantalla se apaga; cartel AUS
shot(97.55, 'R', null, L => { stube_(.9, 20); tele(!at(L, .35)); grade.uniforms.sepia.value = .5; const o = sit(oma, STX, 3.2, 6.2, PI, L, { aRx: at(L, .3) ? 1.6 : 1.3, aRe: .3, aLx: .6, aLe: 1.2 }); cara(o, L.T, { expr: at(L, .35) ? 'happy' : 'neutral', mouth: at(L, .35) ? 'smile' : 'flat' });
  NB('AUS', L, .35, 'red', .2, 1); cam([STX + lerp(2.4, 1.6, L.k), 6.6, lerp(10.4, 9.4, L.k)], [STX, 5, -10], 48); },
  [[.35, 'power_down', .8], [.4, 'switch_click', .7]]);
// 81 «Der Bürgermeister verlor»: el alcalde abre la puerta, ve a todos y se le cae el sombrero
shot(98.72, 'F', null, L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX, 0, -9.6, 0); act(c, L, [[0, { aLx: .8, aRx: .8, aLz: .6, aRz: .6 }], [.4, { aLx: .3, aRx: .3, aLz: .9, aRz: .9, lean: -.1 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  const h = c.props.hat; if (h) { const t = Math.max(0, L.lt - .3); h.position.y = (h.userData.y0 ??= h.position.y) + 1.4 * t - 9 * t * t; h.rotation.z = t * 4; }
  onBody(c, 14, .2, .1, 44, L.k, 12); },
  [[0, 'door_open', .6], [.3, 'gasp', .6], [.6, 'thud', .4]]);
// 82 «alles:»: cae de rodillas, golpe de zoom
shot(99.78, 'C', 'punch', L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX, 0, -9.2, 0); act(c, L, [[0, { crouch: .6, lLk: 2, lRk: 2, lLx: 1, lRx: 1, aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  NB('ALLES', L, .05, 'red', .2, 1); onBody(c, 12, -.1, .25, 44, L.k, 10.5, null, 2.2); },
  [[0, 'sad_hit', .6], [.1, 'thud', .5]]);
// 83 «die Villa,»: cartel VERKAUFT clavado en la verja de la villa
shot(100.54, 'S', null, L => { villa_(true); const b = show(BR[9], VX, 5.4, 26.4, 0, 3.4); b.rotation.set(0, 0, Math.sin(L.T * 3) * .04); NB('VILLA', L, .05, 'red', .2, .9); badge3('x', '', V(VX, 10, 26), kk(L, .25, .5), 1);
  cam([VX + lerp(-6, -4, L.k), 6, 44], [VX, 8, 0], 50); },
  [[0, 'hammer', .6], [.3, 'buzzer', .4]]);
// 84 «den Sportwagen»: el monstruo se lleva el deportivo rojo volando
shot(101.2, 'W', null, L => { villa_(true); const y = Math.max(0, L.lt - .15) * 14; const m = monstruo(L, VX + 4, 4 + y, 10, -.4, .9, { flap: 1, fly: true }); show(CAR, VX + 4, y, 10, -.5, 1);
  crowdBox(L, VX - 9, VX + 9, 20, 26, 10, 171, { mode: 'point', expr: 'shock', ry: PI }); NB('SPORTWAGEN', L, .1, 'red', .17, .8); cam([VX + 17, 7, 21], [VX + 4, 9, 10], 56); },
  [[0, 'wings_flap', .7], [.2, 'car_horn', .5], [.5, 'crowd_ohh', .4]]);
// 85 «und die goldene Uhr.»: el monstruo le quita el reloj de oro con el pico; brilla
shot(101.94, 'I', null, L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX - 2.2, 0, -4, .5); act(c, L, [[0, { aRx: 1.6, aRe: .3, aRz: -.2 }], [.5, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]]); cara(c, L.T, { expr: at(L, .5) ? 'sad' : 'shock', mouth: 'o' });
  const m = monstruo(L, VX + 6, 0, -6, -.8, .7, { flap: .3, peck: at(L, .3) ? 1 : 0 }); const u = at(L, .45) ? show(UHR, VX + 4, 9, -4, L.T * 2, 2.4) : enMano(UHR, c, [0, -1.1, .5], [0, 0, 0], 2.4); funkenAt(wpos(u), L, .45);
  NB('GOLDENE UHR', L, .1, 'gold', .17, .8); cam([VX - 10, 6, 5], [VX + 2, 5.5, -5], 52); },
  [[.3, 'knock_peck', .7], [.45, 'sparkle', .6], [.6, 'watch_click', .4]]);
// 86 «Seitdem nimmt niemand mehr»: en el Markt alguien ofrece migas; todos dicen «Nein danke!» con la mano
shot(103.35, 'B', null, L => { markt_(); const g = put(EX[7], MX, 0, 24, PI); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'sus', mouth: 'grin' }); const hp_ = wpos(g.aR.hand); KR.set([[hp_.x, hp_.y + .3, hp_.z], [hp_.x + .3, hp_.y + .3, hp_.z + .1]], .9);
  [[-3, 0, 4], [0, .2, 3], [3, 0, 5]].forEach(([x, dz, i]) => { const c = put(EX[i], MX + x, 0, 19.5 + dz, faceTo(V(MX + x, 0, 19.5), V(MX, 0, 24))); act(c, L, [[0, { aRx: 1.5, aRe: .2, aRz: -.3 + Math.sin(L.T * 12 + i) * .25 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  frage(L, 'Nein danke! ✋', .25, EX[0], 2.4); cam([MX + lerp(3.5, 2.5, L.k), 9, 37], [MX, 3.6, 21], 46); },
  [[0, 'market_amb', .4], [.3, 'tsk', .6]]);
// 87 «Krümel an.»: las migas en el suelo, un pie las pisa al pasar; 0 KRÜMEL
shot(104.57, 'P', null, L => { markt_(); suelo(V(MX, 0, 22), 40, 2.5, 9, 1); const c = anda(EX[4], L, MX - 3, 22, PI / 2, 3, 0, { expr: 'happy', mouth: 'smile' });
  badge('nein', '0 KRÜMEL', W / 2, H * .3, kk(L, .1, .4), .9); cam([MX + 1, 2.4, 29], [MX, 1.4, 22], 44); },
  [[0, 'gravel_steps', .6], [.2, 'pop', .5]]);
// 88 «Sein Schwarm hat dem Postboten»: ella, sonriendo, escribe una carta en el porche
shot(105.26, 'F', null, L => { haus_(); const c = sit(schwarm, 0, 1.6, -8.4, 0, L, { aRx: 1.1, aRe: 1.3, aRz: -.3, aLx: .9, aLe: 1.2, aLz: .3, headX: .3 }); cara(c, L.T, { eyes: 'happy', mouth: 'smile' });
  enMano(BR[0], c, [.2, -1.1, .4], [-1.2, 0, 0], 1, true); herz(c, L, .2, 3); tag(c, 'SEIN SCHWARM', kk(L, .05, .3) * 1.3, 3.2); onBody(c, 14, .2, .12, 42, L.k, 12, -.1, 2.6); },
  [[0, 'pen_write', .7], [.5, 'hearts', .4]]);
// 89 «zurückgeschrieben,»: el cartero abre su buzón, encuentra la carta con corazón y salta
shot(106.46, 'Z', 'punch', L => { haus_(); const j = Math.sin(clamp(kk(L, .35, .8)) * PI) * 1.4; const c = put(post, -3, j, -4, .3); act(c, L, [[0, { aRx: 1.4, aRe: .6 }], [.35, UP2]]); cara(c, L.T, { expr: at(L, .35) ? 'happy' : 'shock', mouth: at(L, .35) ? 'laugh' : 'o' });
  enMano(BR[1], c, [0, -1.1, .4], [-1.2, 0, 0], 1.1); herz(c, L, .35, 4); NB('ANTWORT!', L, .35, 'gold', .17, .9); onBody(c, 15, .2, .1, 44, L.k, 13); },
  [[0, 'paper', .6], [.35, 'jump', .6], [.4, 'cheer_small', .5]]);
// 90 «und jetzt bringt meine Oma»: de día en la Stube, la tele APAGADA; Oma camina con la taza humeante
shot(107.38, 'S', null, L => { stube_(1.1, 36); tele(false); const o = anda(oma, L, STX + 2, 1, -PI / 2 - .3, 1.8, 0, { expr: 'happy', mouth: 'open_smile' }); act(o, L, [[0, { ...walkP(L.T, 0), aRx: 1.3, aRe: 1.3, aRz: -.1 }]]); enMano(TASSE, o, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(o, 'OMA', kk(L, .05, .35) * 1.3, 3.2); cam([STX + lerp(3, 1, L.k), 5, -8.5], [STX - 1, 3.4, 1], 48); },
  [[0, 'birds_morning', .4], [.2, 'footsteps_wood', .5], [.5, 'cup_rattle', .4]]);
// 91 «meinem Opa den Kaffee.»: Opa en su sillón recibe la taza; se miran, corazones
shot(108.61, 'W', null, L => { stube_(1.1, 36); tele(false); const a = sit(opa, STX - 9.6, 2.5, 3.2, -.6, L, { aRx: 1.3, aRe: .6 }); cara(a, L.T, { expr: 'happy', mouth: 'open_smile' });
  const o = put(oma, STX - 7.2, 0, 5.8, -PI + .7); act(o, L, [[0, OFFER]]); cara(o, L.T, { eyes: 'happy', mouth: 'smile' }); enMano(TASSE, at(L, .45) ? a : o, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  herz(a, L, .45, 3); herz(o, L, .5, 2); tag(a, 'OPA', kk(L, .05, .3) * 1.3, 3.2); cam([STX - lerp(12.5, 11.5, L.k), 5.4, 11], [STX - 8.4, 3.2, 4], 48); },
  [[.4, 'cup_clink', .6], [.5, 'aww', .4]]);
// 92 «Dann kam der Bürgermeister»: el exalcalde sin sombrero ni levita, con camiseta rota, camina hacia mí por la calle
shot(109.66, 'R', null, L => { stadt_(); const c = anda(bm, L, -6, 0, PI / 2, 2.2, 0, { expr: 'sad', mouth: 'wavy' }); if (c.props.hat) c.props.hat.visible = false; const i = put(ich, 1.2, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' });
  cam([lerp(-1.4, -2.2, L.k), 4.6, 10.2], [-2, 3.4, 0], 64); },
  [[0, 'steps_slow', .6], [.4, 'sad_tone', .4]]);
// 93 «zu mir und sagte:»: cara a cara, él tiembla de rabia
shot(110.92, 'I', null, L => { stadt_(); const c = put(bm, -1.7, 0, 0, PI / 2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3 + Math.sin(L.T * 40) * .03, aRz: .3 }]]); cara(c, L.T, { expr: 'angry', mouth: lips(L, 110.92, 111.9, 'grimace') });
  const i = put(ich, 1.7, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' }); cam([lerp(5.5, 4.8, L.k), 5.4, 4.2], [-1.7, 4.8, 0], 42); },
  [[0, 'growl_low', .4]]);
// 94 «„Seit du mich erwischt hast,»: me señala furioso; bocadillo
shot(112.06, 'C', 'punch', L => { stadt_(); const c = put(bm, -1.8, 0, 0, PI / 2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, 'point']]); talk(c, L.T, 112.06, 112.98, 'angry');
  const i = put(ich, 1.8, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' }); frage(L, 'Wegen dir! 😡', .2, bm, 2.4); cam([lerp(1.2, .6, L.k), 4.8, 10], [-.6, 3.8, 0], 50); },
  [[0, 'shout_angry', .5], [.3, 'table_bang', .4]]);
// 95 «ist keiner mehr»: se lleva las manos a la cabeza mientras el pueblo feliz pasa detrás
shot(113.4, 'G', null, L => { stadt_(); const c = put(bm, 0, 0, 0, .2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.9, aRe: 1.9, aLz: .3, aRz: .3, headX: .2 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  crowdBox(L, -7, 7, -9, -6, 8, 181, { mode: i => i % 2 ? 'dance' : 'cheer', avoid: [V(0, 0, 0)] }); cam([lerp(2, 1, L.k), 4.6, 10], [0, 3.6, -2], 52); },
  [[0, 'sad_trombone', .5], [.3, 'crowd_happy', .4]]);
// 96 «ein Krümelsammler.“»: FINAL: yo sonrío con la capucha de paloma, el monstruo con lazo detrás y todo el pueblo celebrando
shot(114.26, 'Z', 'slow', L => { stadt_(); const i = put(ich, 0, 0, 2, 0); act(i, L, [[0, { aRx: 2.6, aRz: .3, aLx: .3 }]]); cara(i, L.T, { expr: 'happy', mouth: 'grin', eyes: 'happy' });
  monstruo(L, 0, 0, -10, 0, .75, { flap: .3, bow: true }); crowdBox(L, -8, 8, -5, -1, 10, 191, { mode: 'cheer', avoid: [V(0, 0, 2)] }); migas(L, V(0, 0, 0), 40, .05, { r: 6, h: 10 });
  NB('0 KRÜMELSAMMLER', L, .2, 'gold', .17, .8); cam([lerp(3, 0, L.k), lerp(5, 4.6, L.k), 10.2], [0, 4.6, -3], lerp(64, 56, L.k)); },
  [[0, 'cheer', .5], [.1, 'confetti_pop', .5], [.4, 'pigeon', .5]]);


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
// colisión de cámara: si una pared, columna o mueble del decorado tapa lo que mira, la cámara se acerca por delante del obstáculo y abre el ángulo para conservar el encuadre
const RCC = new THREE.Raycaster(); RCC.params.Line.threshold = 0; RCC.params.Points.threshold = 0;
const visCh = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function camCol() { const p = camera.position, dir = p.clone().sub(CAMT), D = dir.length(); if (D < 4) return; dir.normalize(); const st = 2.2;
  RCC.set(CAMT.clone().addScaledVector(dir, st), dir); RCC.far = D - st; RCC.camera = camera;
  const hit = RCC.intersectObjects(Object.values(SETS).filter(g => g.visible), true).find(h => h.object.isMesh && !h.object.userData.noCol && visCh(h.object) && !(h.object.material?.transparent && h.object.material.opacity < .6));
  if (!hit) return; const D2 = Math.max(st + .4, hit.distance + st - .7); p.copy(CAMT).addScaledVector(dir, D2); camera.lookAt(CAMT);
  camera.fov = Math.min(74, 2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) * D / D2) * 180 / Math.PI); }
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; resetBursts(scene); s.fn(L); while (POST.length) POST.shift()();
  NUBEN.group.position.set(CAMT.x, 190, CAMT.z); NUBEN.update(T);
  // de noche, las farolas más cercanas a lo que mira la cámara dan luz cálida de verdad (si el plano no ha puesto sus luces)
  if (MODE === 'night' && LP.every(l => !l.intensity)) { const lamps = [...(U_.g.visible ? U_.LAMPS : []), ...(H_.g.visible ? H_.LAMPS : [])].filter(l => l.visible).map(l => [l, wpos(l.userData.lamp).distanceTo(CAMT)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    lamps.forEach(([l], k) => { const p = wpos(l.userData.lamp); lp(k, p.x, p.y - .6, p.z, k ? 10 : 16, 0xffb466, 26); }); }
  { const p = camera.position; let lim = null; const vis = k => SETS[k].visible;
    if (vis('ST') && !CAMFREE) lim = [STX - 14.4, STX + 14.4, -11.6, 11.6, 12.4]; else if (vis('SZ') && !CAMFREE) lim = [SX - 12.4, SX + 12.4, -11.4, 11.4, 12.4];
    if (lim) { const q = p.clone(); p.x = clamp(p.x, lim[0], lim[1]); p.z = clamp(p.z, lim[2], lim[3]); p.y = Math.min(p.y, lim[4]); if (!q.equals(p)) camera.lookAt(CAMT); } }
  if (!CAMFREE && COVER == null) camCol();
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
console.log('ready', performance.now() | 0); window.CAM = () => [camera.position.toArray().map(v => +v.toFixed(1)), CAMT.toArray().map(v => +v.toFixed(1)), +camera.fov.toFixed(0)]; window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, applyPose, hp, ich, post, schwarm, opa, oma, bm, lea, cam, renderer, composer, bloom, sun, grade, scene, camera, U_, M_, H_, ST, SZ, NE, VI, MON };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// portada 1: de día en la calle: yo con los brazos llenos de migas, cara de susto; el monstruo paloma asoma enorme detrás
shot(190, null, null, L => { stadt_(); const c = put(ich, 0, 0, -1, 0); act(c, L, [[0, HOLD2]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  const h = wpos(c.aR.hand).lerp(wpos(c.aL.hand), .5); const list = []; const r = RNG(5); for (let i = 0; i < 60; i++) list.push([h.x + (r() - .5) * 1.6, h.y - .15 + r() * .35, h.z + .7 + (r() - .5) * .6]); for (let i = 0; i < 70; i++) list.push([(r() - .5) * 8, .12, (r() - .5) * 6]); KR.set(list, 1.1);
  monstruo({ ...L, lt: .3 }, 0, 0, -10, 0, .85, { flap: .6, hx: .45 }); cam([.4, 3.4, 10.2], [0, 7.8, -4], 62); });
// portada 2: el Markt: todos con sus migas miran arriba; el monstruo se lleva a uno volando
shot(200, null, null, L => { markt_(); crowdAt(L, MX, 12, 9, 3, 8, 13, { mode: 'point', full: true, face: V(MX, 40, 14) });
  const m = monstruo({ ...L, lt: .4 }, MX + 2, 16, 2, PI / 2 - .4, 1.0, { flap: 1, fly: true }); const v = put(EX[9], MX + 2, 13.5, 3, 0); act(v, L, [[0, UP2]]); cara(v, L.T, { expr: 'shock', mouth: 'o' });
  cam([MX, 3, 30], [MX + 1, 13, 4], 60); });
S.forEach((s, i) => { if (s.t0 >= 190) s.t1 = S[i + 1]?.t0 ?? s.t0 + 10; });

