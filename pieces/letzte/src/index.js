// LETZTE — «In dieser Welt bist du die letzte Frau.» Greta (23) sobrevive con 3 reglas: móvil, invisible, la ciudad es una trampa; tranvía; Jagdhütte; radio; «la última mujer fue encontrada»; tres golpes.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen, schild } from './ebwelt.js';
import { stadt, hof, zentrum, globus, wald, zimmer as zimmerSet, bad as badSet, bahn as bahnSet, huette as huetteSet, studio as studioSet, strassenbahn, glowM, flugTex } from './lwelt.js';
import { makeGreta, makeGretaM, makeFremder, makeSprecher, makeWache, makeMann } from './lvolk.js';
import { phoneProp, screen } from './props.js';
import { polizei } from './gsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 106.3, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
console.log('t0', performance.now()|0); const ENVS = skyEnvs(renderer); console.log('envs', performance.now()|0); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const SKY = skyDome(); scene.add(SKY);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.castShadow = true; const SMS = +(QS.get('sm') ?? 4096); sun.shadow.mapSize.set(SMS, SMS); sun.shadow.bias = -.0002; sun.shadow.normalBias = .08; sun.shadow.radius = 1.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const LP = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffb060, 0, 60, 1.6); scene.add(l); return l; });
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
// ---------- escenarios ----------
// STADT (x = 0): calle a lo largo de x, z ∈ [-12, 12], raíles z = ±3, aceras ±[12, 20], fachadas z = ±20; parada en (60, 0, -15.6); control en x = -60.
// Exteriores lejanos: HOF (HX), ZENTRUM (ZX), GLOBUS (GX, y = 0), WALD (WX). Interiores: Zimmer (ZIX), Bad (BX), Bahn (BAX), Hütte (HUX), Studio (STX).
const HX = -1600, ZX = -2600, GX = -40000, WX = -6000, ZIX = 6000, BX = 6800, BAX = 7600, HUX = 8400, STX = 9200;
const ST = stadt(scene), HOF = hof(scene, HX), ZEN = zentrum(scene, ZX), GLOB = globus(scene, GX), WALD = wald(scene, WX), ZI = zimmerSet(scene, ZIX), BAD = badSet(scene, BX), BAHN = bahnSet(scene, BAX), HUE = huetteSet(scene, HUX), STU = studioSet(scene, STX);
console.log('sets', performance.now()|0);
// escala de los interiores (los muebles se construyeron grandes; el personaje mide ~5): local × S
const SZI = .45, SBA = .55, SBH = .65, SHU = .45, SST = .45; ZI.g.scale.setScalar(SZI); BAD.g.scale.setScalar(SBA); BAHN.g.scale.set(1, SBH, SBH); HUE.g.scale.setScalar(SHU); STU.g.scale.setScalar(SST); WALD.hut.scale.setScalar(.7);
const REGEN = regen(scene, 1800); REGEN.visible = false;
const SETS = { ST: ST.g, HOF: HOF.g, ZEN: ZEN.g, GLOB: GLOB, WALD: WALD.g, ZI: ZI.g, BAD: BAD.g, BAHN: BAHN.g, HUE: HUE.g, STU: STU.g };
for (const k in SETS) if (k !== 'GLOB') outline(SETS[k], OS);
// ---------- reparto ----------
const greta = makeGreta(scene), gretaM = makeGretaM(scene), gretaR = makeGretaM(scene, 8109), mann = makeFremder(scene), sprecher = makeSprecher(scene);
kitFace(greta, 'girl'); kitFace(gretaM, 'girl'); kitFace(gretaR, 'girl'); kitFace(mann, 'mustache'); kitFace(sprecher, 'plain');
const WA = Array.from({ length: 8 }, (_, i) => { const c = makeWache(scene, i); kitFace(c, ['hero', 'mustache', 'plain', 'hero'][i % 4]); return c; });
const NB = Array.from({ length: 34 }, (_, i) => { const c = makeMann(scene, i); kitFace(c, ['plain', 'hero', 'mustache', 'kid', 'plain', 'hero'][i % 6]); return c; });
console.log('cast', performance.now()|0); const MAIN = [greta, gretaM, gretaR, mann, sprecher];
const POOL = [...MAIN, ...WA, ...NB];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PHONE = P_(phoneProp(scene)); PHONE.scale.setScalar(1.3);
const SIM = P_(new THREE.Group()); { box(.9, .6, .04, mat(0xffd23f, { metalness: .6, roughness: .3 }), .05, SIM, -.45, 0, 0); box(.9, .6, .04, mat(0xffd23f, { metalness: .6, roughness: .3 }), .05, SIM, .45, 0, 0); box(.4, .3, .05, mat(0xd8b040, { metalness: 1, roughness: .2 }), .02, SIM, -.45, 0, .02); SIM.userData.halves = SIM.children.slice(0, 2); }
const SCHERE = P_(new THREE.Group()); { const m = mat(0xd8dce0, { metalness: 1, roughness: .15 }); for (const s of [-1, 1]) { const b = box(.14, 1.6, .06, m, .03, SCHERE, 0, .8, s * .04); b.rotation.z = s * .18; b.userData.blade = s; const r = new THREE.Mesh(new THREE.TorusGeometry(.32, .08, 6, 14), mat(0xd8202a)); r.position.set(s * .3, -.3, 0); SCHERE.add(r); } }
const HAIR = Array.from({ length: 14 }, (_, i) => P_(box(.25, 1.4 + (i % 3) * .3, .1, mat(0xf0c860, { roughness: .6 }), .08, scene, 0, 0, 0)));
const TASSE = P_(new THREE.Group()); { cyl(.55, .48, 1.1, mat(0xf4f0e8, { roughness: .3 }), 16, TASSE, 0, .55, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 6, 12), mat(0xf4f0e8)); h.position.set(.6, .6, 0); h.rotation.y = PI / 2; TASSE.add(h); cyl(.5, .5, .05, mat(0x5a3014), 16, TASSE, 0, 1.0, 0); }
const FLYER = P_(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), new THREE.MeshStandardMaterial({ map: flugTex(), roughness: .8, side: THREE.DoubleSide })));
const BAHN_X = P_(strassenbahn(null)); BAHN_X.userData.sc = 1.6;
const CARS = Array.from({ length: 3 }, () => P_(polizei(null)));
const TORCH = Array.from({ length: 4 }, () => { const g = new THREE.Group(); cyl(.15, .18, 1.2, mat(0x1a1a1a, { metalness: .6 }), 8, g, 0, 0, 0).rotation.x = PI / 2; const c = new THREE.Mesh(new THREE.ConeGeometry(4, 22, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); c.rotation.x = -PI / 2; c.position.z = 11; c.userData.noOutline = true; g.add(c); return P_(g); });
const CCTV = P_(new THREE.Group()); { const k = mat(0xe8e8ec, { roughness: .4 }); box(1.4, 1.2, 3, k, .2, CCTV, 0, 0, .6); box(1.8, .2, 3.4, k, .05, CCTV, 0, .75, .6); const l = cyl(.45, .45, .3, mat(0x111114, { metalness: .8, roughness: .1 }), 16, CCTV, 0, 0, 2.15); l.rotation.x = PI / 2; sphere(.12, glowM(0xff2020, 4, { toneMapped: false }), CCTV, .45, .4, 2.12, 8, 6); box(.3, 1.4, .3, mat(0x3a3a3a), 0, CCTV, 0, .9, 0); }
const BLANKET = P_(new THREE.Group()); { const bm = mat(0x7a7a84, { roughness: 1 }); const c = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5.4, 16, 1, true), bm); c.position.y = -.4; BLANKET.add(c); sphere(1.1, bm, BLANKET, 0, 2.2, 0, 16, 10); }
const TOR = Array.from({ length: 2 }, () => P_(box(6, 14, .6, mat(0x5a4a3a, { roughness: .5, metalness: .3 }), .1, null, 0, 0, 0)));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const SMOKE = Array.from({ length: 10 }, () => P_(sphere(1, mat(0xb8b8c0, { roughness: 1, transparent: true, opacity: .35, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .06, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;
// pantallas: TV de noticias (dormitorio), valla pantalla en la calle
const TV = P_(new THREE.Group()); { box(9.4, 5.6, .5, mat(0x111114, { metalness: .5, roughness: .3 }), .1, TV, 0, 0, 0); const s = screen(9, 5.2, 640, 370, 1.2); s.position.z = .27; TV.add(s); TV.userData.scr = s; }
const BIG = P_(new THREE.Group()); { box(26, 15, 1, mat(0x111114, { metalness: .5 }), .2, BIG, 0, 0, 0); const s = screen(25, 14, 800, 448, 1.3); s.position.z = .52; BIG.add(s); BIG.userData.scr = s; cyl(.6, .6, 18, mat(0x2a2a30, { metalness: .6 }), 8, BIG, 0, -16, -.5); }
// ---------- ambiente ----------
const AIR = aire(scene, 300);
let MODE = 'day', SKYK = 'day';
function setSky(k, sunI = 3) { SKYK = k; applySky(SKY.material, k); const s = SKIES[k]; SUND.set(...s[3]).normalize(); sun.color.setRGB(...s[4]); sun.intensity = sunI; if (HQ) { scene.environment = ENVS[k]; scene.environmentIntensity = 1; }
  scene.fog.color.setRGB(...s[2]); }
function day(k = 'day') { MODE = 'day'; setSky(k, k === 'noon' ? 3.4 : 3.1); renderer.toneMappingExposure = 1.0; hemi.intensity = .9; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.72, .6, .44); rim.intensity = 1.2; rim.color.setRGB(1, .94, .84);
  scene.fog.density = .00028; bloom.strength = .12; bloom.threshold = .95; FILL.intensity = 0; }
function dawn() { day('dawn'); sun.intensity = 2.6; hemi.intensity = .7; hemi.color.setRGB(.9, .74, .8); rim.color.setRGB(1, .62, .4); scene.fog.density = .0005; bloom.strength = .2; bloom.threshold = .88; }
function dusk() { day('dusk'); sun.intensity = 2.4; hemi.intensity = .65; hemi.color.setRGB(.9, .7, .8); rim.color.setRGB(1, .55, .35); scene.fog.density = .0005; bloom.strength = .22; bloom.threshold = .86; }
function storm() { day('storm'); sun.intensity = 1.8; hemi.intensity = 1.0; scene.fog.density = .00045; }
function night(fill = 30) { MODE = 'night'; setSky('night', .7); renderer.toneMappingExposure = 1.05; hemi.intensity = .5; hemi.color.setRGB(.45, .6, 1); hemi.groundColor.setRGB(.16, .16, .26); rim.intensity = 1.0; rim.color.setRGB(.7, .82, 1);
  scene.fog.density = .0012; bloom.strength = .38; bloom.threshold = .7; FILL.intensity = fill; FILL.color.setRGB(1, .86, .7); }
function inside(h = 1.0, fill = 40) { MODE = 'in'; setSky('day', 0); if (HQ) { scene.environment = ROOMENV; scene.environmentIntensity = .35; } renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .5; bloom.strength = .2; bloom.threshold = .88; scene.fog.density = .0001; FILL.intensity = fill; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  REGEN.visible = false; SKY.visible = true; for (const l of ST.LAMPS) l.userData.lamp.material.emissiveIntensity = .2; GLOB.visible = false; PHONE.userData.scr.material.emissiveIntensity = .75;
  gretaM.props.cuffsL.visible = gretaM.props.cuffsR.visible = false; gretaR.props.cuffsL.visible = gretaR.props.cuffsR.visible = false; gretaM.props.muetze.visible = gretaR.props.muetze.visible = true; gretaM.props.hood.visible = gretaR.props.hood.visible = false;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.12); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .24; day(); }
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
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
// notas musicales que salen de un punto (las conchas cantan)
const arc = (a, b, h, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k));
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const climbP = (T, i) => { const p = Math.sin(T * 8 + i); return { aLx: 2.6 + p * .4, aRx: 2.6 - p * .4, aLe: .6 + Math.max(0, p) * .8, aRe: .6 + Math.max(0, -p) * .8, lLx: .9 + p * .5, lRx: .9 - p * .5, lLk: 1 + p * .5, lRk: 1 - p * .5, lean: .05 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// ---------- gente ----------
const CR = NB;
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
// fila/zona rectangular (x0..x1, z0..z1) con modo; útil para el paseo y el fondo marino
function crowdBox(L, x0, x1, z0, z1, n, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { x = lerp(x0, x1, (i + r()) / list.length); z = lerp(z0, z1, r()); tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4)); placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = typeof o.ry === 'function' ? o.ry(i) : o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'shock' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'look') { actuar(c, 0, [[0, { headX: -.15, aLx: .2, aRx: .2, headY: Math.sin(L.T * .7 + i) * .15 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: o.mouth || (i % 3 ? 'smile' : 'o') }); }
  else if (m === 'dig') { const j = Math.sin(L.T * 5 + i); actuar(c, 0, [[0, { crouch: .45, lean: .5, aLx: 1.2 + j * .3, aRx: 1.2 - j * .3, aLe: .6, aRe: .6, headX: .3 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'smile' }); }
  else if (m === 'climb') { actuar(c, 0, [[0, climbP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || 'determined', mouth: 'o' }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
function lp(i, x, y, z, k = 40, col = 0xffb060, d = 60) { const l = LP[i]; l.position.set(x, y, z); l.intensity = k; l.color.setHex(col); l.distance = d; }
// escenarios por plano. t: 'day' | 'noon' | 'dawn' | 'dusk' | 'night' | 'storm'
function sky_(t, fill) { if (t === 'night') night(fill ?? 26); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else if (t === 'storm') storm(); else day(t); }
function strasse(L, t = 'night', o = {}) { use('ST'); sky_(t, o.fill); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = 3); if (o.rain) { REGEN.visible = true; REGEN.position.copy(camera.position); } }
function hinterhof(L, t = 'night') { use('HOF'); sky_(t, 30); }
function zentrumS(L, t = 'night') { use('ZEN'); sky_(t, 30); }
function weltall(L) { GLOB.visible = true; MODE = 'in'; setSky('night', 0); scene.environment = null; renderer.toneMappingExposure = 1; hemi.intensity = .15; sun.intensity = 4; SUND.set(.6, .3, .75).normalize(); sun.color.setRGB(1, .97, .9); rim.intensity = 1.5; rim.color.setRGB(.5, .7, 1); scene.fog.density = 0; FILL.intensity = 0; bloom.strength = .5; bloom.threshold = .6; DOF = 0; SKY.visible = false; }
function waldS(L, t = 'night') { use('WALD'); sky_(t, 20); WALD.g.userData.moon?.forEach(m => m.visible = t === 'night'); }
function zimmerS(L, t = 'dawn') { use('ZI'); inside(.8, 30); lp(0, ZIX - 6.5, 4.5, -.9, t === 'dawn' ? 160 : 60, t === 'dawn' ? 0xffb880 : 0x8aa0ff, 50); }
function badS(L) { use('BAD'); inside(1.0, 30); }
function bahnS(L) { use('BAHN'); inside(.9, 20); BAHN.vt.offset.x = (L.T * .25) % 1; }
function huetteS(L, o = {}) { use('HUE'); inside(o.h ?? .55, o.fill ?? 14); const f = HUE.fire; f.light.intensity = (o.fire ?? 160) * (.85 + Math.sin(L.T * 13) * .08 + Math.sin(L.T * 31) * .06); f.fl.forEach((m, i) => { m.scale.set(1, 1 + Math.sin(L.T * (11 + i * 3) + i) * .25, 1); m.visible = (o.fire ?? 1) > 0; });
  if (o.morning) lp(0, HUX - 6.5, 4.5, 1.8, 120, 0xffd0a0, 50); }
function studioS(L) { use('STU'); inside(.7, 20); }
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
const KEY = /^(Welt|letzte|Frau|Nacht|alle|gestorben|niemandem|Einzige|Greta|dreiundzwanzig|23|Stunde|acht|Milliarden|Augen|retten|Regel|eins|zwei|drei|Handy|verrät|SIM-Karte|Hälften|Kameras|Standortdaten|Netzwerke|Jagdnetz|unsichtbar|Schere|Haare|Waschbecken|Jacke|Bruders|groß|Kapuze|Stimme|Schritte|Spiegel|Mann|Stadt|Falle|Patrouillen|Laterne|Flugblatt|Belohnung|Hinweis|Straßen|Hinterhöfe|Gleisen|Straßenbahn|Hände|Handgelenke|langsam|Ärmel|Fenster|Haltestelle|steigt|Herz|Hals|Tag|Jagdhütte|fünfunddreißig|Kilometer|Kamin|Dosen|Stille|Radio|Durchsage|Schutz|zittert|sieben|Woche|ruhig|Morgen|selbst|gefunden|Zentrum|Sicherheit|erstarrt|Tasse|Hand|sie|klopft|Tür|leise|Schläge|öffnen)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- a: gancho, Greta 23, 8 mil millones de ojos, regla 1 (0 – 25,57 s) ----------
// helpers de esta pieza
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const SW = .3;   // altura de la acera
// pantallas de noticias / móvil
function wrap(c, t, x, y, maxW, lh) { const words = t.split(' '); let line = '', yy = y; for (const w of words) { const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; } else line = tt; } c.fillText(line, x, yy); }
function newsDraw(c, w, h, head, sub = '', o = {}) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0c1430'); g.addColorStop(1, '#1a2a5a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#d8202a'; c.fillRect(0, h * .08, w, h * .16); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .1}px ${FONT}`; c.fillText(o.tag ?? 'EILMELDUNG', w / 2, h * .165);
  c.font = `700 ${h * (o.size ?? .095)}px ${FONT}`; wrap(c, head, w / 2, h * .38, w * .88, h * .115);
  if (o.sil) { c.fillStyle = '#3a4a7a'; c.beginPath(); c.arc(w / 2, h * .72, h * .08, 0, 7); c.fill(); c.beginPath(); c.ellipse(w / 2, h * .9, h * .14, h * .08, 0, PI, 0); c.fill(); c.fillStyle = '#ffd23f'; c.font = `700 ${h * .12}px ${FONT}`; c.fillText('?', w / 2, h * .73); }
  if (sub) { c.fillStyle = '#ffd23f'; c.font = `700 ${h * .065}px ${FONT}`; c.fillText(sub, w / 2, h * .88); } }
function phoneNews(k = 1) { PHONE.userData.scr.userData.draw('news' + (k > .5), (c, w, h) => { c.fillStyle = '#0e1a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `700 56px ${FONT}`; c.fillText('07:12', w / 2, 90);
  for (let i = 0; i < (k > .5 ? 3 : 1); i++) { const y = 150 + i * 140; c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(14, y, w - 28, 124, 18); c.fill(); c.fillStyle = '#d8202a'; c.fillRect(30, y + 14, 120, 26); c.fillStyle = '#fff'; c.font = `700 18px ${FONT}`; c.textAlign = 'left'; c.fillText('EILMELDUNG', 38, y + 34);
    c.fillStyle = '#111'; c.font = `700 22px ${FONT}`; wrap(c, 'HEUTE NACHT SIND ALLE FRAUEN DER WELT GESTORBEN', 30, y + 66, w - 60, 26); c.textAlign = 'center'; } }); }
function phoneMap(k) { PHONE.userData.scr.userData.draw('map' + Math.floor(k * 6), (c, w, h) => { c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 18; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 60 + i * 100); c.lineTo(w, 20 + i * 110); c.stroke(); c.beginPath(); c.moveTo(30 + i * 60, 0); c.lineTo(i * 50, h); c.stroke(); }
  c.fillStyle = '#a8d8a0'; c.fillRect(180, 380, 90, 120); c.fillStyle = 'rgba(216,32,42,.25)'; c.beginPath(); c.arc(w / 2, h / 2, 40 + (k * 6 % 1) * 120, 0, 7); c.fill(); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(w / 2, h / 2 - 30, 26, PI, 0); c.lineTo(w / 2, h / 2 + 20); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h / 2 - 30, 10, 0, 7); c.fill();
  c.fillStyle = '#d8202a'; c.fillRect(0, h - 90, w, 90); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('STANDORT GEFUNDEN', w / 2, h - 36); }); }
function bigNews(key, head, sub, o = {}) { BIG.userData.scr.userData.draw(key, (c, w, h) => newsDraw(c, w, h, head, sub, o)); }
function tvNews(key, head, sub, o = {}) { TV.userData.scr.userData.draw(key, (c, w, h) => newsDraw(c, w, h, head, sub, o)); }
// latido (2D): pulso rojo en los bordes
function pulse(T, a = .5) { const b = Math.pow(Math.max(0, Math.sin(T * 9.5)), 8); FX2D.push(c => { const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(160,0,10,0)'); g.addColorStop(1, `rgba(160,0,10,${(a * b).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
// red de caza (2D): líneas rojas que se tejen sobre la imagen
function netFX(k, cx = W / 2, cy = H * .45) { FX2D.push(c => { const r = RNG(5); c.save(); c.strokeStyle = 'rgba(255,40,60,.75)'; c.lineWidth = 3; c.shadowColor = '#ff2040'; c.shadowBlur = 12; const P = Array.from({ length: 26 }, () => [r() * W, H * .08 + r() * H * .62]);
  P.forEach((p, i) => { const q = P[(i * 7 + 3) % P.length], e = clamp(k * 1.6 - i / P.length * .6); if (e <= 0) return; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(lerp(p[0], q[0], e), lerp(p[1], q[1], e)); c.stroke(); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(lerp(p[0], cx, e), lerp(p[1], cy, e)); c.stroke(); c.fillStyle = '#ff3a50'; c.beginPath(); c.arc(p[0], p[1], 6, 0, 7); c.fill(); });
  c.restore(); }); }
// contador grande (2D) con fondo oscuro
function counter(text, k, y = H * .2, kind = 'red') { badge(kind, text, W / 2, y, k * 3); }
// multitud de hombres en la calle (todos miran a pos)
function hombres(L, n, x0, x1, z0, z1, seed, mode, face, o = {}) { crowdBox(L, x0, x1, z0, z1, n, seed, { mode, face, jit: .2, ...o }); }

// móvil: en la mano (pequeño) o, en primeros planos, delante del personaje mirando a cámara
function phoneHand(ch, side = 'R') { attach(PHONE, (side === 'R' ? ch.aR : ch.aL).hand, [0, -.55, .15], [0, 0, 0], .34); POST.push(() => { PHONE.updateMatrixWorld(true); const p = wpos(PHONE); PHONE.parent.remove(PHONE); scene.add(PHONE); PHONE.position.copy(p); PHONE.scale.setScalar(.34); PHONE.lookAt(camera.position); }); }
// cámara del dormitorio (coordenadas locales del set × SZI)
const zi = (x, y, z) => [ZIX + x * SZI, y * SZI, z * SZI];
const BEDY = 1.8;   // altura del colchón
// 1 «In dieser Welt bist du»: GANCHO. Mañana en la calle: Greta (rubia, jersey verde) sola sobre las vías; a su alrededor DECENAS DE HOMBRES se giran y la señalan;
// pantalla gigante con «EILMELDUNG». Golpe de zoom + zoom lento hacia ella (cámara a lo largo de la calle).
shot(0, 'C', 'hook', L => { strasse(L, 'dawn'); show(BIG, -40, 20, -16, .5); bigNews('h1', 'ALLE FRAUEN DER WELT SIND GESTORBEN', '0 FRAUEN', {});
  pose(greta, 0, 0, 0, PI / 2 - .25, L, { aLx: .4, aRx: .4, aLz: -.3, aRz: -.3, headY: Math.sin(L.T * 2) * .35, lean: -.05 }, 'shock', { mouth: 'o' });
  hombres(L, 26, -34, 12, -11, 11, 3, i => ['point', 'shock', 'look', 'point', 'shock'][i % 5], V(0, 3, 0), { avoid: [[0, 0], [4, 0], [8, 0], [12, 0], [6, 3], [6, -3], [10, 3], [10, -3]], expr: 'shock' });
  orb(L.k, V(0, 3.2, 0), null, [20, PI / 2 - .15, .14, 46], [13, PI / 2 - .1, .1, 44]); SHC = V(0, 0, 0); }, [[0, 'crowd_gasp', .7], [.3, 'city_morning', .5]]);
// 2 «die letzte Frau.»: la Tierra desde el espacio: los puntos rosas (mujeres) se apagan; queda UNO amarillo. Contador 4.000.000.000 → 1
shot(1.45, 'Z', 'punch', L => { weltall(L); const e = GLOB.userData.earth; e.rotation.y = .2 + L.T * .05; GLOB.userData.clouds.rotation.y = .2 + L.T * .06; GLOB.userData.dots.userData.set(clamp(L.k * 1.4));
  cm([GX + 10, 30, 150, GX, 0, 0, 40], [GX + 6, 22, 125, GX, 0, 0, 40], L.k); const n = Math.round(4e9 * (1 - clamp(L.k * 1.4))); counter(n > 1 ? n.toLocaleString('de-DE') : '1', 1, H * .17, n > 1 ? 'red' : 'gold'); }, [[0, 'whoosh_down', .6], [.6, 'ding_reveal', .7]]);
// 3 «Heute Nacht sind alle anderen»: su dormitorio al amanecer: Greta se incorpora en la cama y mira el móvil; tele encendida con la noticia
shot(2.36, 'W', null, L => { zimmerS(L, 'dawn'); show(TV, ...zi(16.3, 9, -2), -PI / 2, .42); tvNews('t1', 'ALLE FRAUEN DER WELT GESTORBEN', '', {});
  sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], -.45, L, { aRx: 1.35, aRe: 1.5, aRz: -.1, headX: .3, aLx: .3, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); phoneHand(greta); phoneNews(L.k);
  cara(greta, L.T, { expr: 'worried', mouth: 'flat' }); onBody(greta, 12, .25, .14, 46, L.k, 10.5, null, 2.4); }, [[0, 'sheet_rustle', .6], [.2, 'phone_buzz', .8]]);
// 4 «gestorben.»: primer plano del móvil: notificaciones «EILMELDUNG» una tras otra; detrás, su cara de susto
shot(3.32, 'F', null, L => { zimmerS(L, 'dawn'); sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], .5, L, { aRx: 1.5, aRe: 1.6, aRz: -.2, headX: .35, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); phoneHand(greta); phoneNews(1); cara(greta, L.T, { expr: 'shock', mouth: 'o' });
  POST.unshift(() => { const p = wpos(greta.aR.hand).add(V(0, .4, 0)); const h = hp(greta); const d = h.clone().sub(p).setY(0).normalize(); const c = p.clone().addScaledVector(d, -lerp(2.6, 2.1, L.k)).add(V(0, .5, 0)); cam([c.x, c.y, c.z], [p.x, p.y, p.z], 40); }); DOF = .5; }, [[0, 'notif', .8], [.35, 'notif', .7], [.7, 'notif', .6]]);
// 5 «Verrate es niemandem.»: primer plano de Greta llevándose el dedo a los labios («pssst»), mirando a cámara
shot(4.40, 'S', null, L => { zimmerS(L, 'dawn'); sit(greta, zi(1.5, 0, 0)[0], BEDY, zi(0, 0, -2)[2], .3, L, { aRx: 2.2, aRe: 2.5, aRz: -.5, headX: -.05, aLx: .2, lLx: 1.2, lRx: 1.2, lLk: .2, lRk: .2 }); cara(greta, L.T, { expr: 'determined', mouth: 'o', eyes: 'squint' });
  onFace(greta, 4.2, .1, 0, 40, L.k, 3.6); }, [[0, 'shh', .7]]);
// 6 «Denn du bist die Einzige,»: la Tierra: zoom hacia el único punto amarillo; «DAS BIST DU»
shot(5.57, 'I', 'slow', L => { weltall(L); const e = GLOB.userData.earth; e.rotation.y = .2 + 5.57 * .05; GLOB.userData.clouds.rotation.y = .2 + L.T * .06; GLOB.userData.dots.userData.set(1); e.updateMatrixWorld(true);
  const q = GLOB.userData.P0.clone().applyMatrix4(e.matrixWorld); const dir = q.clone().sub(V(GX, 0, 0)).normalize(); const cp = q.clone().addScaledVector(dir, lerp(150, 85, easeInOut(L.k))).add(V(0, 0, 10)); cam([cp.x, cp.y, cp.z], [lerp(GX, q.x, .5), lerp(0, q.y, .5), lerp(0, q.z, .5)], 40);
  badge3('gold', 'DAS BIST DU', q.clone().add(V(0, 7, 0)), (L.lt - .2) * 3, .8); }, [[0, 'heartbeat', .7]]);
// 7 «die noch übrig ist.»: Greta en la ventana mirando la calle; plano de perfil, luz del amanecer en la cara
shot(6.55, 'W', null, L => { zimmerS(L, 'dawn'); pose(greta, ...zi(-13.8, 0, -2), -PI / 2 + .3, L, { aLx: 1.1, aLe: 1, aLz: .1, headY: .15 }, 'sad', { mouth: 'flat' });
  greta.head.rotation.y += .5; const p = greta.root.position; cm([p.x + 3.4, 4.6, p.z + 3.4, p.x - 1.2, 3.8, p.z, 46], [p.x + 2.9, 4.4, p.z + 3, p.x - 1.2, 3.8, p.z, 44], L.k); }, [[0, 'wind_soft', .5]]);
// 8 «Greta, dreiundzwanzig.»: «ficha» de Greta: de frente en la acera, marco de escáner y GRETA · 23 JAHRE
shot(7.66, 'F', 'punch', L => { strasse(L, 'dawn'); pose(greta, 6, SW, 13.6, -1.3, L, { aLz: -.15, aRz: -.15, headY: .1, aRx: .2 }, 'smile', { mouth: 'smile' }); orb(L.k, V(6, 3, 13.6), null, [11, -1.3, .06, 42], [9.5, -1.25, .05, 42]);
  FX2D.push(c => { c.save(); c.strokeStyle = '#ffd23f'; c.lineWidth = 8; const x0 = W * .22, x1 = W * .78, y0 = H * .16, y1 = H * .64, l = 70; for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { c.beginPath(); c.moveTo(x, y + dy * l); c.lineTo(x, y); c.lineTo(x + dx * l, y); c.stroke(); } c.restore(); });
  badge('tag', 'GRETA', W / 2, H * .1, (L.lt - .05) * 4); badge('gold', '23 JAHRE', W / 2, H * .68, (L.lt - .3) * 4, 1, .8); }, [[0, 'scan', .7], [.3, 'ding_reveal', .6]]);
// 9 «Schon in einer Stunde»: el reloj de la torre de la iglesia; las agujas giran; «1 STUNDE»
shot(9.16, 'R', null, L => { strasse(L, 'dawn'); cm([46, 40, -60, 40, 58, -123, 40], [45, 44, -70, 40, 58, -123, 36], L.k); badge('gold', '1 STUNDE', W / 2, H * .64, (L.lt - .1) * 4); }, [[0, 'clock_tick', .8], [.4, 'bell', .5]]);
// 10 «suchen acht Milliarden Augen nach ihr.»: la calle llena de hombres que levantan la cabeza a la vez hacia la cámara (picado); 8.000.000.000 AUGEN
shot(9.98, 'Z', 'slow', L => { strasse(L, 'dawn'); hombres(L, 34, -26, 26, -11, 11, 7, 'look', V(0, 30, 0), { expr: 'sus', mouth: 'flat', jit: 0, full: true });
  cm([0, 34, 10, 0, 0, -1, 50], [0, 24, 7, 0, 1, -1, 48], L.k); counter('8.000.000.000', 1, H * .14); badge('tag', 'AUGEN', W / 2, H * .22, (L.lt - .2) * 4); }, [[0, 'crowd_murmur', .7]]);
// 11 «Und nicht jeder davon»: de noche: patrulla con linternas avanza por la calle hacia nosotros (conos de luz), coche con sirena detrás
shot(12.02, 'W', null, L => { strasse(L, 'night'); for (let i = 0; i < 3; i++) { const c = walk(WA[i], L, -14 - i * 3, -4 + i * 4, PI / 2, 1.8, i, { expr: 'angry' }); actuar(c, 0, [[0, { ...walkP(L.T, i), aRx: 1.4, aRe: .2 }]], { T: L.T }); attach(TORCH[i], c.aR.hand, [0, -.8, .4], [-.2 + Math.sin(L.T * 2 + i) * .3, 0, 0], .5); }
  show(CARS[0], -34, 0, 2, PI / 2); CARS[0].userData.set(L.T); cm([4, 4.6, 4, -18, 3.6, 0, 46], [2, 4.4, 3.4, -18, 3.6, 0, 44], L.k); }, [[0, 'siren_far', .6], [.2, 'footsteps_group', .6]]);
// 12 «will sie retten.»: primer plano de un hombre en la sombra con una sonrisa fría; luz roja
shot(12.90, 'F', 'punch', L => { strasse(L, 'night'); pose(NB[4], 6, SW, 15, PI, L, { headX: .1, aLx: .2 }, 'smug', { mouth: 'smirk', eyes: 'squint' }); TINT = 'rgba(120,0,10,.22)'; onFace(NB[4], 4.4, .1, 0, 40, L.k, 3.8); }, [[0, 'heartbeat', .7]]);
// 13 «Regel Nummer eins:»: REGEL 1 sobre Greta de pie en su cuarto, mirando el móvil
shot(13.76, 'I', 'slow', L => { zimmerS(L, 'dawn'); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.3, aRe: 1.5, aRz: -.1, headX: .3 }, 'worried'); phoneHand(greta); phoneNews(1);
  onBody(greta, 13, .15, .14, 46, L.k, 11, null, 2.4); badge('gold', 'REGEL 1', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.1); }, [[0, 'stamp', .8]]);
// 14 «Dein Handy verrät dich.»: primer plano del móvil: mapa con su ubicación y onda roja «STANDORT GEFUNDEN»
shot(14.84, 'Z', null, L => { zimmerS(L, 'dawn'); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.45, aRe: 1.55, aRz: -.15, headX: .35 }, 'shock', { mouth: 'o' }); phoneHand(greta); phoneMap(L.k);
  POST.unshift(() => { const p = wpos(greta.aR.hand).add(V(0, .3, 0)); const h = hp(greta); const d = h.clone().sub(p).setY(0).normalize(); const c = p.clone().addScaledVector(d, -lerp(2.4, 1.9, L.k)).add(V(0, .7, 0)); cam([c.x, c.y, c.z], [p.x, p.y, p.z], 40); }); DOF = .5; badge('red', 'GEFUNDEN!', W / 2, H * .15, (L.lt - .4) * 4, 1, .8); }, [[0, 'radar_ping', .8], [.5, 'alarm_short', .6]]);
// 15 «Deshalb reißt Greta die SIM-Karte raus»: plano medio: abre el móvil y saca la SIM de un tirón con la otra mano
shot(16.16, 'S', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / 1.2); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.4, aRe: 1.5, aRz: -.15, aLx: 1.4, aLe: 1.5, aLz: .15 - k * .4, headX: .35 }, 'determined', { mouth: 'grimace' });
  phoneHand(greta); phoneMap(1); attach(SIM, greta.aL.hand, [0, -.6, .2], [0, 0, 0], .35); onFace(greta, 5.2, -.6, -.6, 42, L.k, 4.6); }, [[.2, 'click', .8], [.5, 'snap_out', .7]]);
// 16 «und knickt sie in zwei Hälften.»: la SIM se parte en dos; las mitades saltan
shot(17.78, 'C', 'punch', L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / .3); pose(greta, ...zi(2, 0, 6), .4, L, { aRx: 1.5 + k * .1, aRe: 1.7, aRz: -.3 - k * .3, aLx: 1.5 + k * .1, aLe: 1.7, aLz: .3 + k * .3, headX: .35 }, 'angry', { mouth: 'grimace' });
  POST.unshift(() => { const h = wpos(greta.aL.hand).lerp(wpos(greta.aR.hand), .5).add(V(0, .4, 0)); show(SIM, h.x, h.y, h.z, 0, 1); const [a, b] = SIM.userData.halves; a.position.set(-.45 - k * .9, k * .5, 0); a.rotation.z = k * 1.2; b.position.set(.45 + k * .9, k * .4, 0); b.rotation.z = -k * 1.4; SIM.children[2].position.x = -.45 - k * .9;
    const hh = hp(greta), d = hh.clone().sub(h).setY(0).normalize(); const c = h.clone().addScaledVector(d, -lerp(4.4, 3.8, L.k)).add(V(0, .6, 0)); cam([c.x, c.y, c.z], [lerp(h.x, hh.x, .3), lerp(h.y, hh.y, .3), lerp(h.z, hh.z, .3)], 44); SIM.lookAt(camera.position); }); DOF = .3; badge('red', '2 HÄLFTEN', W / 2, H * .15, (L.lt - .3) * 4, 1, .8); }, [[0, 'crack', 1], [.3, 'tick_small', .5]]);
// 17 «Denn Kameras,»: cámara de vigilancia en una farola gira hacia la calle; LED rojo
shot(19.52, 'R', null, L => { strasse(L, 'night'); const cp = V(-10.4, 12.6, -13.2); show(CCTV, cp.x, cp.y, cp.z, lerp(-.5, .9, easeInOut(L.k)), 1); CCTV.rotation.x = .35;
  cm([cp.x + 5, cp.y - 2, cp.z + 8, cp.x, cp.y - .4, cp.z, 42], [cp.x + 4, cp.y - 1.6, cp.z + 6.5, cp.x, cp.y - .4, cp.z, 40], L.k); }, [[0, 'servo', .8], [.4, 'beep', .5]]);
// 18 «Standortdaten,»: vista cenital de la calle de noche: un anillo rojo de radar late alrededor de Greta
shot(20.42, 'Z', null, L => { strasse(L, 'night'); pose(greta, 0, 0, 0, 0, L, { headY: Math.sin(L.T * 3) * .5 }, 'worried'); RING.visible = true; RING.material.color.setHex(0xff2a3a); RING.position.set(0, .5, 0); RING.rotation.x = PI / 2; const q = (L.lt * 1.4) % 1; RING.scale.setScalar(2 + q * 16); RING.material.opacity = .9 * (1 - q);
  cm([0, 70, 6, 0, 0, 0, 44], [0, 58, 5, 0, 0, 0, 42], L.k); badge('red', 'STANDORT', W / 2, H * .16, (L.lt - .05) * 4, 1, .8); }, [[0, 'radar_ping', .8]]);
// 19 «soziale Netzwerke –»: pantalla gigante en la calle con publicaciones «#LETZTEFRAU»; hombres mirándola
shot(21.26, 'W', null, L => { strasse(L, 'night'); show(BIG, 6, 20, -16, 0); BIG.userData.scr.userData.draw('soc' + Math.floor(L.lt * 4), (c, w, h) => { c.fillStyle = '#0e1222'; c.fillRect(0, 0, w, h); const r = RNG(Math.floor(L.lt * 4) + 3);
    for (let i = 0; i < 6; i++) { const x = 20 + (i % 3) * 260, y = 20 + Math.floor(i / 3) * 210; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x, y, 240, 190, 16); c.fill(); c.fillStyle = ['#ff6a9a', '#3a8aff', '#ffb030'][i % 3]; c.beginPath(); c.arc(x + 34, y + 34, 20, 0, 7); c.fill(); c.fillStyle = '#111'; c.font = `700 28px ${FONT}`; c.textAlign = 'left'; c.fillText('#LETZTEFRAU', x + 64, y + 44); c.fillStyle = '#d8202a'; c.font = `700 24px ${FONT}`; c.fillText('♥ ' + (Math.floor(r() * 900) + 100) + 'K', x + 20, y + 160); c.fillStyle = '#ccc'; c.fillRect(x + 20, y + 70, 200, 60); } });
  hombres(L, 8, -6, 18, 2, 8, 11, 'look', V(6, 22, -16), { expr: 'shock', mouth: 'o' }); cm([6, 7, 11.5, 6, 15, -16, 52], [6, 7.5, 10, 6, 15, -16, 50], L.k); }, [[0, 'notif', .7], [.3, 'notif', .6], [.6, 'notif', .5]]);
// 20 «das alles ist ab jetzt ein einziges,»: plano aéreo nocturno de la ciudad; una red roja se teje
shot(22.37, 'F', null, L => { strasse(L, 'night'); cm([120, 120, 0, 0, 0, 0, 46], [100, 110, 0, 0, 0, 0, 44], L.k); netFX(L.k); }, [[0, 'digital_hum', .7]]);
// 21 «riesiges Jagdnetz.»: la red se cierra sobre una figura diminuta (Greta) en la calle; zoom lento cenital
shot(24.11, 'Z', 'slow', L => { strasse(L, 'night'); pose(greta, 0, 0, 0, .3, L, { aLx: .3, aRx: .3, headY: Math.sin(L.T * 3) * .5 }, 'worried'); cm([0, 80, 4, 0, 0, 0, 44], [0, 40, 3, 0, 0, 0, 42], L.k); netFX(1, W / 2, H * .42); badge('red', 'JAGDNETZ', W / 2, H * .15, (L.lt - .3) * 4); }, [[0, 'net_tighten', .7]]);
// ---------- b: regla 2 (pelo, chaqueta, espejo) y regla 3 (la ciudad es una trampa) (25,57 – 47,76 s) ----------
const MZ = -11 * SBA;   // plano del espejo
// Greta delante del lavabo (larga = greta, corta = gretaM), mirando al espejo
function antesEspejo(ch, L, p = {}, expr = 'neutral', ex = {}) { return pose(ch, BX + .2, 0, -3.5, PI, L, p, expr, ex); }
// el reflejo: gretaR al otro lado del espejo, simétrico (mira a +z)
function reflejo(L, p = {}, expr = 'neutral', ex = {}, hood = false) { pose(gretaR, BX + .2, 0, 2 * MZ + 3.5, 0, L, p, expr, ex); gretaR.props.hood.visible = hood; gretaR.props.muetze.visible = !hood; }
// mechones que caen al lavabo (k 0..1)
function haarFall(L, k, n = 14) { const c = V(BX, 0, -5.1); HAIR.forEach((h, i) => { if (i >= n) return; const r = RNG(i * 7 + 2), d = clamp(k * 1.3 - r() * .3); h.visible = true; const x = c.x + (r() - .5) * 1.4, z = c.z + (r() - .5) * .8; h.position.set(x + Math.sin(d * 5 + i) * .15, lerp(4.4 + r() * .6, 2.85, easeIn(d)), z); h.scale.setScalar(.5); h.rotation.set(d * 1.4 + r(), r() * 3, lerp(.2, 1.5, d) * (i % 2 ? 1 : -1)); }); }

// 22 «Regel Nummer zwei:»: REGEL 2; Greta (melena larga) frente al espejo del baño, de espaldas a cámara; en el espejo vemos su cara
shot(25.57, 'I', 'slow', L => { badS(L); antesEspejo(greta, L, { headX: .05, aLx: .5, aLe: .8 }, 'sad', { mouth: 'flat' });
  cm([BX + 1.3, 4.6, -9.4, BX + .2, 3.7, -3.5, 42], [BX + 1.1, 4.5, -8.6, BX + .2, 3.7, -3.5, 40], L.k); badge('gold', 'REGEL 2', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'stamp', .8], [.2, 'tap_drip', .5]]);
// 23 «Werde unsichtbar.»: Greta coge las tijeras del estante, decidida (plano medio de frente desde el «espejo»)
shot(26.49, 'S', null, L => { badS(L); const k = clamp(L.lt / .8); antesEspejo(greta, L, { aRx: lerp(.3, 2.1, k), aRe: lerp(.2, 1.8, k), aRz: -.2, headX: .05 }, 'determined', { mouth: 'flat' }); attach(SCHERE, greta.aR.hand, [0, -.5, .2], [0, 0, 0], .45);
  cm([BX - 1.1, 4.4, -9.2, BX + .2, 3.4, -3.5, 42], [BX - .9, 4.3, -8.6, BX + .2, 3.4, -3.5, 40], L.k); }, [[0, 'scissors_pick', .7]]);
// 24 «Die Schere schnappt zu,»: primer plano: las tijeras se cierran sobre la melena: ¡CHAS!
shot(27.57, 'C', 'punch', L => { badS(L); const k = clamp(L.lt / .25); antesEspejo(greta, L, { aRx: 2.6, aRe: 2.2, aRz: .5, headY: -.2, headZ: .15 }, 'determined', { mouth: 'grimace', eyes: 'squint' }); const h = hp(greta); show(SCHERE, h.x - .95, h.y - .35, h.z - .2, 0, .7); SCHERE.rotation.set(0, PI / 2, PI / 2);
  SCHERE.children.forEach(b => { if (b.userData.blade) b.rotation.z = b.userData.blade * lerp(.35, .02, k); }); onFace(greta, 3.2, .1, -.9, 44, L.k, 2.8); }, [[0, 'scissors_snip', 1], [.25, 'scissors_snip', .8]]);
// 25 «und ihre langen Haare fallen ins Waschbecken.»: plano picado sobre el lavabo: los mechones rubios caen y se amontonan
shot(28.66, 'F', null, L => { badS(L); pose(gretaM, BX - 1.3, 0, -3.4, PI + .4, L, { aRx: 2.2, aRe: 2.1, aRz: .3, headX: .3 }, 'sad', { mouth: 'flat' }); gretaM.props.muetze.visible = false; attach(SCHERE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .45); haarFall(L, L.k * 1.2);
  cm([BX + 3.4, 5.2, -1.8, BX, 3, -5.2, 46], [BX + 3, 5, -2.2, BX, 3, -5.2, 44], L.k); }, [[0, 'hair_fall', .7], [.6, 'hair_fall', .5]]);
// 26 «Dann die Jacke ihres Bruders,»: en su cuarto, Greta (pelo corto) se pone la parka verde enorme; foto del hermano en la pared
shot(30.83, 'W', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / 1); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: lerp(2.4, .3, k), aLz: lerp(.8, .2, k), aLe: lerp(1.4, .3, k), aRx: lerp(.2, .6, k), aRz: .3, headY: -.3 }, 'neutral'); gretaM.props.muetze.visible = false;
  onBody(gretaM, 12.5, -.25, .12, 46, L.k, 11, null, 2.4); badge('tag', 'BRUDER', W / 2, H * .12, (L.lt - .3) * 4, 1, .8); }, [[0, 'cloth_rustle', .8], [.5, 'zip', .7]]);
// 27 «zwei Nummern zu groß.»: las mangas le cuelgan por encima de las manos; levanta los brazos y se le escurren; «XXL»
shot(32.09, 'Z', 'punch', L => { zimmerS(L, 'dawn'); const w = Math.sin(L.lt * 6) * .2; pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: 1.2 + w, aRx: 1.2 - w, aLz: .5, aRz: .5, aLe: .3, aRe: .3, headX: .2 }, 'confused', { mouth: 'wavy' }); gretaM.props.muetze.visible = false; gretaM.props.cuffsL.visible = gretaM.props.cuffsR.visible = true;
  onBody(gretaM, 12, -.2, .14, 46, L.k, 10.5, null, 2.4); badge('gold', 'XXL', W / 2, H * .12, (L.lt - .1) * 4); badge('tag', '2 NUMMERN ZU GROSS', W / 2, H * .66, (L.lt - .3) * 4, 1, .7); }, [[0, 'boing', .6], [.3, 'cloth_rustle', .6]]);
// 28 «Kapuze tief ins Gesicht,»: se sube la capucha; la cara queda en sombra
shot(33.31, 'S', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / .6); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: lerp(2.6, .4, k), aRx: lerp(2.6, .4, k), aLz: .3, aRz: .3, aLe: lerp(2, .3, k), aRe: lerp(2, .3, k), headX: .25 }, 'determined', { mouth: 'flat' });
  gretaM.props.hood.visible = k > .35; gretaM.props.muetze.visible = false; gretaM.props.cuffsL.visible = gretaM.props.cuffsR.visible = true; onFace(gretaM, 4.6, .3, 0, 40, L.k, 3.9); }, [[0, 'cloth_whoosh', .8]]);
// 29 «die Stimme tiefer,»: se toca la garganta y carraspea; onda de voz en la pared baja de tono
shot(34.76, 'R', null, L => { zimmerS(L, 'dawn'); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aRx: 2.1, aRe: 2.3, aRz: -.4, headX: -.15 }, 'determined', { mouth: Math.sin(L.T * 12) > 0 ? 'o' : 'talk' }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  onFace(gretaM, 4.8, .2, .6, 40, L.k, 4.2); FX2D.push(c => { c.save(); c.strokeStyle = '#ffd23f'; c.lineWidth = 7; c.beginPath(); for (let x = 0; x <= W * .7; x += 6) { const y = H * .1 + Math.sin(x * lerp(.06, .02, L.k) + L.T * 10) * 40 * (1 - Math.abs(x / (W * .7) - .5) * 1.6); x ? c.lineTo(W * .15 + x, y) : c.moveTo(W * .15 + x, y); } c.stroke(); c.restore(); });
  badge('tag', 'TIEFER', W / 2, H * .66, (L.lt - .2) * 4, 1, .8); }, [[0, 'throat_clear', .8]]);
// 30 «die Schritte schwerer.»: plano bajo de sus botas pisando fuerte por el pasillo del cuarto
shot(35.72, 'C', null, L => { zimmerS(L, 'dawn'); walk(gretaM, L, ZIX - 4.5, 3, PI / 2, 2, 0, { expr: 'determined', pose: { lean: .12, lLk: .5, lRk: .5 } }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  const p = gretaM.root.position; cm([p.x + 4.6, .6, p.z + 3.4, p.x, .9, p.z, 50], [p.x + 4.8, .7, p.z + 3.2, p.x + .4, 1, p.z, 50], L.k); }, [[.1, 'boot_stomp', 1], [.5, 'boot_stomp', .9], [.9, 'boot_stomp', .8]]);
// 31 «Und plötzlich starrt ihr aus dem Spiegel»: de nuevo en el baño; zoom lento sobre el espejo (ella de espaldas, el reflejo aún desenfocado)
shot(36.82, 'B', 'slow', L => { badS(L); antesEspejo(gretaM, L, { headX: .05 }, 'neutral'); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false; reflejo(L, { headX: .05 }, 'shock', { mouth: 'o' }, true);
  cm([BX + 4.4, 4.8, 5.4, BX + .2, 4.2, -8.5, 46], [BX + 4, 4.6, 3.6, BX + .2, 4.2, -8.5, 42], L.k); }, [[0, 'tension_low', .7]]);
// 32 «ein schmaler junger Mann entgegen.»: el reflejo de frente: un chico delgado con capucha. Ella se baja la capucha despacio, sorprendida
shot(38.38, 'F', 'punch', L => { badS(L); antesEspejo(gretaM, L, {}, 'shock'); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false; reflejo(L, { aRx: .3, headX: -.05 }, 'shock', { mouth: 'o' }, true);
  const h = hp(gretaR); cm([h.x + .1, h.y + .5, MZ + 1.6, h.x, h.y + .2, h.z, 40], [h.x + .1, h.y + .4, MZ + .8, h.x, h.y + .2, h.z, 38], L.k); badge('tag', 'JUNGER MANN?', W / 2, H * .14, (L.lt - .4) * 4, 1, .8); }, [[0, 'mirror_ding', .8]]);
// 33 «Regel Nummer drei:»: REGEL 3; la calle de día gris (tormenta): Greta disfrazada camina con la cabeza baja entre hombres
shot(40.05, 'I', 'slow', L => { strasse(L, 'storm'); walk(gretaM, L, -6, 7, PI / 2, 2.2, 0, { y: 0, expr: 'worried', pose: { headX: .3 } }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  hombres(L, 6, -30, 30, 13, 15, 21, 'walk', null, { y: SW, ry: i => (i % 2 ? PI / 2 : -PI / 2), avoid: [[-6, 17.4], [-2, 17.4], [2, 17.4], [6, 17.4]] });
  const gp = gretaM.root.position; cm([gp.x + 9, 4.4, 2, gp.x, 3, gp.z, 46], [gp.x + 8, 4.2, 2.6, gp.x, 3, gp.z, 44], L.k); badge('gold', 'REGEL 3', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'stamp', .8], [.2, 'city_day', .5]]);
// 34 «Die Stadt ist eine Falle.»: plano aéreo: la calle cortada por vallas, coches de policía con sirenas y patrullas
shot(41.03, 'Z', null, L => { strasse(L, 'storm'); for (let i = 0; i < 3; i++) { show(CARS[i], -70 + i * 9, 0, -2 + i * 3, .6 - i * .4); CARS[i].userData.set(L.T + i * .3); }
  for (let i = 0; i < 4; i++) pose(WA[i], -62 + i * 4, 0, 6 - i, PI / 2 + .3, L, { aRx: .3 }, 'angry'); cm([-30, 58, 30, -64, 0, 0, 46], [-36, 52, 26, -64, 0, 0, 44], L.k); badge('red', 'FALLE', W / 2, H * .16, (L.lt - .2) * 4); }, [[0, 'siren', .7], [.4, 'radio_chatter', .5]]);
// 35 «Denn an jeder Ecke stehen Patrouillen.»: esquina con dos policías vigilando, linterna; coche detrás
shot(42.35, 'W', null, L => { strasse(L, 'storm'); show(CARS[0], 34, 0, 8, -.4); CARS[0].userData.set(L.T); pose(WA[0], 28, SW, 14.5, PI + .4, L, { aRx: .8, aRe: 1.2, headY: Math.sin(L.T * 1.5) * .5 }, 'angry'); pose(WA[1], 32, SW, 15.5, PI - .3, L, { aLx: .4, aRx: .4, headY: -Math.sin(L.T * 1.3) * .5 }, 'sus');
  cm([22, 6.5, -4, 30, 4.5, 15, 44], [24, 6.5, -2, 30, 4.5, 15, 42], L.k); }, [[0, 'radio_chatter', .7]]);
// 36 (Patrouillen): un policía para a un hombre y le enfoca la cara con la linterna
shot(43.09, 'S', null, L => { strasse(L, 'storm'); pose(WA[2], -19.2, SW, 15, -PI / 2 + .3, L, { aRx: 1.5, aRe: .1 }, 'angry', { mouth: 'talk' }); attach(TORCH[0], WA[2].aR.hand, [0, -.8, .4], [-.1, 0, 0], .5); pose(NB[2], -15.6, SW, 15.4, PI / 2 + .2, L, 'shock', 'shock', { mouth: 'o' });
  cm([-17.4, 4.6, 3, -17.4, 3.4, 15, 46], [-17.4, 4.6, 4.5, -17.4, 3.4, 15, 44], L.k); }, [[0, 'flashlight_click', .8]]);
// 37 «Und an jeder Laterne klebt ein Flugblatt:»: travelling por la fila de farolas, cada una con su cartel GESUCHT
shot(44.10, 'R', null, L => { strasse(L, 'storm'); const x = lerp(-60, -40, L.k); cm([x, 7, -4, x - 20, 5.6, -13.4, 44], [x + 2, 7, -4, x - 18, 5.6, -13.4, 44], L.k); badge('tag', 'FLUGBLATT', W / 2, H * .15, (L.lt - .3) * 4, 1, .8); }, [[0, 'paper_flap', .7], [.5, 'wind_soft', .5]]);
// 38 (Flugblatt): un hombre pega un cartel nuevo en la farola de un manotazo
shot(45.42, 'C', 'punch', L => { strasse(L, 'storm'); const k = clamp(L.lt / .3); pose(NB[9], 12, SW, -11.6, PI, L, { aRx: lerp(2.2, 1.6, k), aRe: .3, lean: .1 }, 'determined'); show(FLYER, 12, 5.6, -13.2, 0, .75); FLYER.rotation.z = lerp(.2, -.05, k);
  cm([16, 5.6, -3, 12, 4.4, -12.6, 44], [15.4, 5.6, -4, 12, 4.4, -12.6, 42], L.k); }, [[0, 'slap_paper', 1]]);
// 39 «Belohnung für jeden Hinweis.»: primerísimo plano del cartel: BELOHNUNG; zoom lento
shot(46.08, 'F', 'slow', L => { strasse(L, 'storm'); show(FLYER, 12, 5.6, -13.2, 0, .75); cm([12.3, 5.8, -8, 12, 5.6, -13.2, 40], [12.1, 5.7, -9.6, 12, 5.6, -13.2, 38], L.k); badge('gold', 'BELOHNUNG', W / 2, H * .66, (L.lt - .3) * 4, 1, .9); }, [[0, 'coin_drop', .6]]);
// ---------- c: patios, vías, tranvía y el hombre de enfrente (47,76 – 67,16 s) ----------
function hoodOn(ch) { ch.props.hood.visible = true; ch.props.muetze.visible = false; }
const sneakP = (T, i = 0) => { const p = Math.sin(T * 7 + i); return { crouch: .35, lean: .35, aLx: .6 + p * .3, aRx: .6 - p * .3, aLe: 1.1, aRe: 1.1, lLx: -p * .5, lRx: p * .5, lLk: .6 + Math.max(0, p) * .6, lRk: .6 + Math.max(0, -p) * .6, headX: -.1 }; };
function sneak(ch, L, x, z, ry, sp = 1.6, o = {}) { const d = sp * L.lt; put(ch, x + Math.sin(ry) * d, o.y ?? 0, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...sneakP(L.T), headY: Math.sin(L.T * 2.2) * .5, ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T, { expr: o.expr || 'worried', mouth: 'flat' }); return ch; }
// tranvía: Greta sentada (BAX - 3.4, z = -2.6, mira a +z) y el hombre enfrente (z = +2.6, mira a -z)
const GS = [BAX - 3.4, 2.3, -1.69], MS = [BAX - 3.4, 2.3, 1.69];
function gretaSitzt(L, p = {}, expr = 'worried', ex = {}) { sit(gretaM, GS[0], GS[1], GS[2], 0, L, { aLx: .9, aRx: .9, aLe: .9, aRe: .9, aLz: .15, aRz: -.15, ...p }); hoodOn(gretaM); cara(gretaM, L.T, { expr, ...ex }); }
function mannSitzt(L, p = {}, expr = 'sus', ex = {}) { sit(mann, MS[0], MS[1], MS[2], PI, L, { aLx: .7, aRx: .7, aLe: 1, aRe: 1, ...p }); cara(mann, L.T, { expr, ...ex }); }
function pasajeros(L) { const seats = [[BAX + 3.4, 12.6, PI], [BAX + 3.4, 5.46, 0], [BAX - 3.4, 8.84, PI], [BAX + 3.4, -15.99, 0]]; seats.forEach(([x, z, ry], i) => { sit(NB[20 + i], x, 2.3, z, ry, L, { headX: .3, aLx: .8, aRx: .8, aLe: 1.2, aRe: 1.2 }); cara(NB[20 + i], L.T, { expr: i % 2 ? 'tired' : 'neutral', eyes: i % 2 ? 'closed' : undefined }); }); }

// 40 «Also meidet Greta die Straßen.»: en la acera, Greta ve una patrulla al fondo, da media vuelta y se mete en un portal oscuro
shot(47.76, 'W', null, L => { strasse(L, 'dusk'); const k = clamp(L.lt / .7); const c = walk(gretaM, L, 4, 15.5, lerp(PI / 2, -PI / 2 + .6, k), k < 1 ? 0 : 2.6, 0, { y: SW, expr: 'worried' }); hoodOn(gretaM);
  for (let i = 0; i < 2; i++) pose(WA[i], 30 + i * 4, SW, 15 + i, -PI / 2, L, { aRx: .5 }, 'sus'); show(CARS[0], 36, 0, 8, -.2); CARS[0].userData.set(L.T);
  const gp = gretaM.root.position; cm([gp.x + 11, 5.4, gp.z - 8, gp.x, 3, gp.z, 46], [gp.x + 9.5, 5.2, gp.z - 7.4, gp.x, 3, gp.z, 44], L.k); }, [[0, 'footsteps_fast', .7], [.3, 'siren_far', .5]]);
// 41 «Sie schleicht durch Hinterhöfe»: patio trasero de noche: se agacha entre cubos de basura y ropa tendida, charcos
shot(49.36, 'S', null, L => { hinterhof(L, 'night'); sneak(gretaM, L, HX - 2, 12, PI, 2.4); hoodOn(gretaM); lp(0, HX + 8, 14, 0, 70, 0xffc880, 50); lp(1, HX - 8, 14, -20, 50, 0xa8c8ff, 50);
  const p = gretaM.root.position; cm([p.x + 6, 4, p.z - 9, p.x, 2.6, p.z, 46], [p.x + 5, 3.6, p.z - 8, p.x, 2.6, p.z, 44], L.k); }, [[0, 'sneak_steps', .8], [.4, 'cat_meow', .4]]);
// 42 «bis zu den Gleisen,»: llega a la valla; detrás, las vías del tren; se cuela por un hueco
shot(50.58, 'Z', null, L => { hinterhof(L, 'night'); const k = clamp(L.lt / 1); sneak(gretaM, { ...L, lt: k * .9 }, HX + 2, -80, PI, 6); hoodOn(gretaM); lp(0, HX, 10, -92, 80, 0xa8c8ff, 60);
  cm([HX - 6, 5, -66, HX + 2, 2.6, -90, 46], [HX - 5, 4.6, -70, HX + 2, 2.6, -92, 44], L.k); badge('tag', 'GLEISE', W / 2, H * .16, (L.lt - .3) * 4, 1, .8); }, [[0, 'fence_rattle', .8], [.5, 'gravel_steps', .6]]);
// 43 «weit weg von allen Menschen,»: plano aéreo: una figurita diminuta camina sola entre las vías; la ciudad iluminada a lo lejos
shot(51.64, 'W', null, L => { hinterhof(L, 'night'); walk(gretaM, L, HX - 40, -104, PI / 2, 3, 0, { expr: 'sad' }); hoodOn(gretaM); lp(0, HX - 30, 20, -104, 120, 0xa8c8ff, 90);
  cm([HX - 70, 50, -60, HX - 34, 0, -104, 44], [HX - 60, 46, -66, HX - 30, 0, -104, 42], L.k); }, [[0, 'wind_night', .7]]);
// 44 «und steigt in die Straßenbahn.»: la parada: el tranvía amarillo llega; Greta sube por la puerta iluminada
shot(53.16, 'C', null, L => { strasse(L, 'night'); show(BAHN_X, lerp(80, 66, easeOut(clamp(L.lt / .6))), 0, -3, -PI / 2, 1.6); const k = clamp((L.lt - .2) / .8); walk(gretaM, { ...L, lt: k * .9 }, 56, -13.5, 0, 3, 0, { expr: 'worried', y: SW }); hoodOn(gretaM);
  cm([42, 5.4, -17.5, 58, 3.5, -8, 46], [43, 5.2, -17, 58, 3.5, -8, 44], L.k); }, [[0, 'tram_bell', .9], [.3, 'tram_door', .7]]);
// 45 «Doch der Mann gegenüber»: dentro del tranvía: Greta sentada; frente a ella, el hombre de abrigo gris la mira
shot(54.34, 'W', null, L => { bahnS(L); pasajeros(L); gretaSitzt(L, { headX: .3 }); mannSitzt(L, { headX: .15 }, 'sus', { mouth: 'flat' });
  cm([BAX + 4.7, 3.9, 1, BAX - 3.4, 3.3, 0, 52], [BAX + 4.5, 3.8, .6, BAX - 3.4, 3.3, 0, 50], L.k); }, [[0, 'tram_rumble', .8]]);
// 46 «starrt viel zu lange»: primer plano del hombre: no parpadea; zoom lento
shot(55.38, 'I', 'slow', L => { bahnS(L); gretaSitzt(L); mannSitzt(L, { headX: .25 }, 'sus', { eyes: 'squint', mouth: 'flat', noBlink: true }); const h = hp(mann);
  cm([BAX + 1.8, 4, -1.6, h.x, h.y, h.z, 48], [BAX + 1, 3.9, -1, h.x, h.y, h.z, 42], L.k); }, []);
// 47 «auf ihre Hände.»: sus manos sobre las rodillas (finas, con las uñas cuidadas), vistas por encima del hombro de él
shot(56.38, 'S', null, L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }); mannSitzt(L, { headX: .45 }, 'sus');
  const h = wpos(gretaM.aL.hand).lerp(wpos(gretaM.aR.hand), .5); cm([BAX + .8, 4.6, 1.4, h.x, h.y, h.z, 46], [BAX + .5, 4.4, 1.2, h.x, h.y, h.z, 42], L.k); DOF = .4; }, [[0, 'heartbeat', .6]]);
// 48 «Auf ihre zarten Handgelenke.»: primerísimo plano de las muñecas delgadas; latido en rojo
shot(57.29, 'Z', 'slow', L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }); mannSitzt(L, { headX: .45 }, 'sus');
  const h = wpos(gretaM.aR.hand); cm([BAX + .6, 4.4, 1.4, h.x, h.y, h.z, 46], [BAX + .3, 4.2, 1.2, h.x, h.y, h.z, 42], L.k); DOF = .5; pulse(L.T, .45); }, [[0, 'heartbeat', .9]]);
// 49 «Ganz langsam zieht sie die Ärmel darüber»: las mangas de la parka bajan despacio hasta tapar las manos
shot(58.78, 'F', null, L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }, 'worried'); mannSitzt(L, { headX: .45 }, 'sus'); const k = easeInOut(clamp(L.lt / 2));
  for (const cf of [gretaM.props.cuffsL, gretaM.props.cuffsR]) { cf.visible = true; cf.position.y = lerp(1.4, .35, k); }
  const h = wpos(gretaM.aL.hand).lerp(wpos(gretaM.aR.hand), .5); cm([BAX + .4, 4.4, 1.3, h.x, h.y, h.z, 44], [BAX + .1, 4.2, 1.1, h.x, h.y, h.z, 40], L.k); DOF = .4; }, [[0, 'cloth_slide', .8]]);
// 50 «und dreht den Kopf zum Fenster.»: plano de frente: gira la cabeza hacia la ventana; las luces de la ciudad pasan
shot(61.15, 'R', null, L => { bahnS(L); pasajeros(L); const k = easeInOut(clamp(L.lt / .8)); gretaSitzt(L, { headY: lerp(0, -1.0, k), headX: .1 }, 'worried'); for (const cf of [gretaM.props.cuffsL, gretaM.props.cuffsR]) cf.visible = true; mannSitzt(L, { headX: .3 }, 'sus');
  const h = hp(gretaM); cm([BAX + 4.6, 4, -2.8, h.x, h.y - .3, h.z, 44], [BAX + 4.4, 3.9, -2.4, h.x, h.y - .3, h.z, 40], L.k); }, [[0, 'tram_rumble', .7]]);
// 51 «Nächste Haltestelle.»: la pantalla del tranvía: NÄCHSTE HALTESTELLE (naranja); gong
shot(62.84, 'C', 'punch', L => { bahnS(L); pasajeros(L); gretaSitzt(L, { headY: -1 }); mannSitzt(L); cm([BAX, 4.2, -9.6, BAX, 5.5, -19.3, 50], [BAX, 4.3, -10.6, BAX, 5.5, -19.3, 48], L.k); }, [[0, 'gong', .9]]);
// 52 «Er steht auf…»: el hombre se levanta despacio, sin dejar de mirarla (plano desde abajo, desde ella)
shot(63.77, 'S', 'slow', L => { bahnS(L); gretaSitzt(L, { headY: -.6, headX: -.2 }, 'scared', { mouth: 'flat' }); const k = easeInOut(clamp(L.lt / .5));
  put(mann, MS[0], lerp(sitY(mann, MS[1]), 0, k), MS[2] + k * .6, PI); actuar(mann, 0, [[0, { lLx: lerp(1.5, 0, k), lRx: lerp(1.5, 0, k), lLk: lerp(1.5, 0, k), lRk: lerp(1.5, 0, k), headX: .35, aLx: .3, aRx: .3 }]], { T: L.T, weight: false }); cara(mann, L.T, { expr: 'sus', eyes: 'squint', mouth: 'flat' });
  const h = hp(mann); cm([BAX + 2, 2.8, -1.6, h.x, h.y - .4, h.z, 52], [BAX + 1.8, 2.8, -1.4, h.x, h.y - .2, h.z, 50], L.k); }, [[0, 'seat_creak', .8]]);
// 53 «und steigt aus.»: exterior: el tranvía en la parada; el hombre baja y se queda en el andén mirando; el tranvía arranca
shot(64.33, 'W', null, L => { strasse(L, 'night'); show(BAHN_X, lerp(66, 54, easeIn(clamp((L.lt - .3) / .8))), 0, -3, -PI / 2, 1.6); walk(mann, L, 58, -7.4, PI, 2.4, 0, { expr: 'sus' });
  cm([46, 5, -17.5, 58, 3.5, -9, 44], [47, 5, -17, 58, 3.5, -9, 42], L.k); }, [[0, 'tram_door', .8], [.5, 'tram_leave', .7]]);
// 54 «Ihr Herz hämmert bis zum Hals.»: primer plano de Greta: sudor, respiración agitada; latido rojo
shot(65.45, 'Z', 'slow', L => { bahnS(L); gretaSitzt(L, { headX: .05 }, 'scared', { mouth: Math.sin(L.T * 10) > 0 ? 'o' : 'flat' }); sweat(gretaM, L.T, 2); const h = hp(gretaM); cm([BAX + 1.4, 3.9, 1.4, h.x, h.y, h.z, 46], [BAX + .6, 3.8, .8, h.x, h.y, h.z, 40], L.k); pulse(L.T, .6); }, [[0, 'heartbeat_fast', 1]]);
// ---------- d: la Jagdhütte, la radio, día 7, «la última mujer fue encontrada», tres golpes (67,16 – 106,3 s) ----------
const hu = (x, y, z) => [HUX + x * SHU, y * SHU, z * SHU];
const RADIO = () => V(HUX + 2.88, 3.47, -2.34);           // centro de la radio
const CHAIR = [HUX + 1.8, 1.7, .72];                      // asiento (mira a -z, hacia la mesa)
const DOOR = V(HUX + 7.4, 2.7, -2.7);                     // centro de la puerta (cara interior hacia -x)
function gretaStuhl(L, p = {}, expr = 'neutral', ex = {}) { sit(gretaM, CHAIR[0], CHAIR[1], CHAIR[2], PI, L, { aLx: 1.1, aRx: 1.1, aLe: .6, aRe: .6, ...p }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = true; cara(gretaM, L.T, { expr, ...ex }); return gretaM; }
function radioRings(T, on = 1) { if (!on) return; const c = RADIO(); FX2D.push(cx => { const [x, y, z] = proj(c); if (z >= 1) return; cx.save(); cx.strokeStyle = 'rgba(255,220,140,.8)'; cx.lineWidth = 6; for (let i = 0; i < 3; i++) { const q = (T * 1.2 + i / 3) % 1; cx.globalAlpha = 1 - q; cx.beginPath(); cx.arc(x, y, 60 + q * 260, -PI * .35, PI * .35); cx.stroke(); cx.beginPath(); cx.arc(x, y, 60 + q * 260, PI * .65, PI * 1.35); cx.stroke(); } cx.restore(); }); }
function dialOn(k) { const d = HUE.g.userData.dial; d.material.emissiveIntensity = k; }
function gretaLiegt(L, eyes = 'closed', expr = 'tired') { put(gretaM, HUX + 4.95, 2.15, 4.6, 0); gretaM.root.rotation.x = -PI / 2; actuar(gretaM, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1 }]], { T: L.T, weight: false }); gretaM.blob.visible = false; gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr, eyes, noBlink: true, mouth: 'flat' }); }

// 55 «Tag drei.»: bosque al anochecer; letrero TAG 3; travelling entre los pinos
shot(67.16, 'B', null, L => { waldS(L, 'dusk'); cm([WX - 40, 8, 120, WX, 6, 0, 46], [WX - 34, 8, 110, WX, 6, 0, 44], L.k); badge('gold', 'TAG 3', W / 2, H * .2, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'owl', .6], [.2, 'wind_night', .5]]);
// 56 «Eine verlassene Jagdhütte,»: la cabaña de troncos de noche, ventana encendida, luna enorme detrás; Greta llega con la capucha puesta
shot(67.81, 'W', 'slow', L => { waldS(L, 'night'); walk(gretaM, L, WX + 2, 22, PI, 2.2, 0, { expr: 'tired' }); hoodOn(gretaM); lp(0, WX - 3.5, 4.2, 8, 40, 0xffb060, 30);
  cm([WX + 10, 6, 46, WX, 7, 0, 46], [WX + 8, 5.6, 38, WX, 7, 0, 44], L.k); }, [[0, 'twig_snap', .7], [.3, 'crickets', .5]]);
// 57 «fünfunddreißig Kilometer vor der Stadt.»: el letrero «STADT 35 km» en el camino; a lo lejos el resplandor de la ciudad
shot(68.91, 'S', null, L => { waldS(L, 'night'); lp(0, WX + 22, 14, 48, 60, 0xd8e4ff, 40); cm([WX + 16, 5, 58, WX + 22, 6, 40, 44], [WX + 18, 5.4, 54, WX + 22, 6, 40, 42], L.k); badge('gold', '35 KM', W / 2, H * .2, (L.lt - .3) * 4, 1, 1); }, [[0, 'wind_night', .6]]);
// 58 «Ein Kamin,»: el fuego de la chimenea crepita (primer plano)
shot(70.83, 'F', null, L => { huetteS(L, { fire: 70 }); DOF = 0; const f = V(...hu(-10, 0, -13)); cm([f.x + 2, 2.6, f.z + 5.6, f.x, 1.3, f.z, 44], [f.x + 1.6, 2.4, f.z + 4.8, f.x, 1.3, f.z, 42], L.k); }, [[0, 'fire_crackle', .9]]);
// 59 «ein paar Dosen,»: Greta en la mesa abre una lata con la navaja; latas de colores
shot(71.54, 'C', null, L => { huetteS(L); gretaStuhl(L, { aRx: 1.3, aRe: 1.4, aLx: 1.2, aLe: 1.1, headX: .45 }, 'tired'); const c = V(...hu(1.6, 6.3, -2.4)); cm([c.x - 1.2, 4, c.z - 3, c.x, 2.9, c.z + .6, 44], [c.x - 1, 3.8, c.z - 2.6, c.x, 2.9, c.z + .6, 42], L.k); }, [[0, 'can_open', .9]]);
// 60 «sonst nur Stille.»: plano general: Greta sola en la mesa, la cabaña en penumbra
shot(72.27, 'W', null, L => { huetteS(L); gretaStuhl(L, { aLx: .8, aRx: .8, headX: .2 }, 'sad', { mouth: 'flat' }); cm([HUX - 2.6, 4.4, -5.6, HUX + 1.8, 2.6, .7, 48], [HUX - 2.2, 4.2, -5.2, HUX + 1.8, 2.6, .7, 46], L.k); }, [[0, 'room_tone', .5]]);
// 61 «Zu viel Stille.»: zoom lento a su cara: los ojos van a la puerta y a la ventana
shot(73.36, 'Z', 'slow', L => { huetteS(L); gretaStuhl(L, { headY: Math.sin(L.lt * 3) * .6, headX: .05 }, 'worried', { eyes: Math.sin(L.lt * 3) > 0 ? 'side_l' : 'side_r', noBlink: true }); onFace(gretaM, 4.4, 0, 0, 40, L.k, 3.4); }, [[0, 'clock_tick', .5]]);
// 62 «Und aus dem alten Radio»: la radio antigua sobre la mesa, el dial se ilumina
shot(74.38, 'S', null, L => { huetteS(L); gretaStuhl(L, { headX: .2, headY: -.5 }, 'neutral'); dialOn(1.6); const r = RADIO(); cm([r.x + 2.8, r.y + 1.4, r.z + 2.4, r.x, r.y, r.z, 44], [r.x + 2.4, r.y + 1.2, r.z + 2, r.x, r.y, r.z, 42], L.k); radioRings(L.T); }, [[0, 'radio_static', .8]]);
// 63 «kommt jede Stunde dieselbe Durchsage:»: el reloj de pared avanza deprisa (horas) junto a la radio; «JEDE STUNDE»
shot(75.59, 'R', null, L => { huetteS(L); gretaStuhl(L, { headX: .2, headY: -.5 }, 'tired'); dialOn(1.6); const r = RADIO(); cm([r.x - 4, r.y + 1.6, r.z + 4.6, r.x - 1, r.y, r.z, 44], [r.x - 3.4, r.y + 1.4, r.z + 4, r.x - 1, r.y, r.z, 42], L.k); radioRings(L.T); badge('tag', 'JEDE STUNDE', W / 2, H * .18, (L.lt - .2) * 4, 1, .9);
  const hh = Math.floor(9 + L.k * 8); badge('gold', `${hh}:00`, W / 2, H * .26, (L.lt - .4) * 4, 1, .8); }, [[0, 'radio_static', .6], [.4, 'clock_tick', .6]]);
// 64 «Wir garantieren Ihren Schutz.»: el Zentrum de noche, focos y bandera; vallas, guardias en la escalinata
shot(77.52, 'Z', null, L => { zentrumS(L, 'night'); lp(0, ZX - 30, 20, -10, 120, 0xfff0d0, 90); lp(1, ZX + 30, 20, -10, 120, 0xfff0d0, 90); for (let i = 0; i < 4; i++) pose(WA[i], ZX - 9 + i * 6, 0, -12 - (i % 2) * 2, 0, L, { aLx: .3, aRx: .3 }, 'neutral');
  cm([ZX + 10, 8, 46, ZX, 22, -38, 50], [ZX + 8, 8, 40, ZX, 22, -38, 48], L.k); }, [[0, 'radio_voice', .6]]);
// 65 «Melden Sie sich bei uns.»: las puertas del Zentrum se abren; un guardia hace un gesto de «ven» bajo la luz
shot(79.10, 'S', null, L => { zentrumS(L, 'night'); lp(0, ZX, 9, -24, 50, 0xfff0d0, 50); pose(WA[2], ZX, 1, -33, 0, L, { aRx: 1.2 + Math.sin(L.T * 6) * .4, aRe: 1.2 + Math.sin(L.T * 6) * .5, aRz: -.2 }, 'smile', { mouth: 'smile' });
  pose(WA[3], ZX - 5, 1, -34, .2, L, { aLx: .4 }, 'neutral'); cm([ZX + 3, 13, -8, ZX, 3.4, -33, 44], [ZX + 2.4, 12, -11, ZX, 3.4, -33, 42], L.k); }, [[0, 'door_heavy', .7]]);
// 66 «Aber die Stimme des Sprechers zittert.»: en el estudio, el locutor suda y le tiembla el papel; detrás, dos guardias le vigilan
shot(80.31, 'F', 'slow', L => { studioS(L); const j = Math.sin(L.T * 40) * .04; sit(sprecher, STX + 1.3, 1.6, -2.4, -.15, L, { aRx: 1.3, aRe: 1.2 + j * 3, aLx: 1.3, aLe: 1.2 - j * 3, headX: .1 + j }); talk(sprecher, L.T, L.t0, L.t1, 'worried'); sweat(sprecher, L.T, 3);
  for (let i = 0; i < 2; i++) pose(WA[4 + i], STX + (i ? 3.8 : -1.6), 0, -4.4, 0, L, { aLx: .3, aRx: .3 }, 'angry'); onFace(sprecher, 5, .3, .6, 44, L.k, 4.2); }, [[0, 'paper_shake', .8], [.2, 'tension_low', .5]]);
// 67 «Also schaltet Greta das Radio aus.»: su mano gira el botón: clic; el dial se apaga
shot(81.89, 'C', null, L => { huetteS(L); const k = clamp((L.lt - .5) / .3); gretaStuhl(L, { aLx: 1.3, aLe: .4, aLz: -.5, headY: -.7, headX: .2 }, 'determined'); dialOn(lerp(1.6, 0, k)); if (k < 1) radioRings(L.T);
  const r = RADIO(); cm([r.x + 2.6, r.y + 1.6, r.z + 2.6, r.x - .4, r.y - .1, r.z, 46], [r.x + 2.2, r.y + 1.4, r.z + 2.2, r.x - .4, r.y - .1, r.z, 44], L.k); }, [[.5, 'switch_click', 1], [.55, 'radio_off', .7]]);
// 68 «Tag sieben.»: la cabaña bajo la luna, otro ángulo; humo de la chimenea; TAG 7
shot(84.10, 'I', null, L => { waldS(L, 'night'); SMOKE.forEach((s, i) => { const q = (L.T * .25 + i / 10) % 1; s.visible = true; s.position.set(WX + 5.6 + q * 3, 15 + q * 10, -2 - q * 2); s.scale.setScalar(1 + q * 2.5); s.material.opacity = .4 * (1 - q); });
  cm([WX - 26, 4, 30, WX, 8, 0, 46], [WX - 22, 4, 26, WX, 8, 0, 44], L.k); badge('gold', 'TAG 7', W / 2, H * .2, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'owl', .6]]);
// 69 «Zum ersten Mal seit einer Woche»: Greta tumbada en el catre, se le cierran los ojos; el fuego se apaga despacio
shot(84.73, 'W', null, L => { huetteS(L, { fire: 90 }); gretaLiegt(L, L.k < .6 ? 'half' : 'closed', 'tired'); const h = hp(gretaM); cm([h.x - 4, h.y + 3.6, h.z - 2.4, h.x, h.y, h.z + .6, 46], [h.x - 3.5, h.y + 3.2, h.z - 2.1, h.x, h.y, h.z + .6, 44], L.k); }, [[0, 'yawn', .6], [.3, 'fire_crackle', .4]]);
// 70 «schläft sie ruhig ein.»: plano cenital suave; respira tranquila; luz de la luna por la ventana
shot(86.17, 'B', null, L => { huetteS(L, { fire: 40, h: .4 }); gretaLiegt(L, 'closed', 'relief'); const h = hp(gretaM); cm([h.x - .6, h.y + 4.6, h.z + 1.4, h.x, h.y, h.z + .4, 42], [h.x - .5, h.y + 4, h.z + 1.2, h.x, h.y, h.z + .4, 40], L.k);
  badge('tag', 'Z Z Z', W * .62, H * .3 - L.k * 60, (L.lt - .3) * 3, .9, .7); }, [[0, 'breath_sleep', .6]]);
// 71 «Doch am nächsten Morgen»: la cabaña al amanecer, niebla y pájaros
shot(87.49, 'W', null, L => { waldS(L, 'dawn'); cm([WX + 24, 5, 34, WX, 7, 0, 46], [WX + 20, 5.4, 30, WX, 7, 0, 44], L.k); }, [[0, 'birds_morning', .7]]);
// 72 «springt das Radio von selbst an:»: ¡CLAC! el dial se enciende solo; Greta se despierta de golpe en el catre
shot(88.39, 'C', 'punch', L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); radioRings(L.T); gretaLiegt(L, L.lt > .25 ? 'wide' : 'closed', 'shock');
  cm([HUX + 5, 4.4, 6.3, HUX + 4, 2.2, -.6, 50], [HUX + 4.9, 4.2, 6.1, HUX + 4, 2.2, -.6, 48], L.k); }, [[0, 'radio_on', 1], [.1, 'radio_static', .7]]);
// 73 «Die letzte Frau wurde gefunden»: pantalla gigante en la plaza del Zentrum: EILMELDUNG · LETZTE FRAU GEFUNDEN, con una silueta
shot(90.20, 'F', null, L => { zentrumS(L, 'dawn'); show(BIG, ZX + 30, 18, -6, -.35); bigNews('g1', 'LETZTE FRAU GEFUNDEN', 'ZENTRUM', { sil: true }); hombres(L, 10, ZX + 14, ZX + 42, 2, 12, 31, 'look', V(ZX + 30, 18, -6), { expr: 'shock', mouth: 'o', list: NB });
  cm([ZX + 22, 6, 20, ZX + 30, 16, -6, 50], [ZX + 22.6, 6.4, 18, ZX + 30, 16, -6, 48], L.k); }, [[0, 'news_jingle', .8], [.3, 'crowd_gasp', .5]]);
// 74 «und ins Zentrum gebracht.»: dos guardias escoltan a una figura cubierta con una manta escaleras arriba; coches con sirenas
shot(91.82, 'W', null, L => { zentrumS(L, 'dawn'); for (let i = 0; i < 2; i++) { show(CARS[i], ZX - 20 + i * 40, 0, 4, PI / 2 * (i ? 1 : -1)); CARS[i].userData.set(L.T + i * .3); }
  const k = L.lt * 1.4; for (let i = 0; i < 2; i++) walk(WA[i], { ...L, lt: k }, ZX - 2 + i * 4, -12, PI, 1, i, { expr: 'angry', y: lerp(0, 4, clamp(k / 4)) });
  const v = walk(NB[30], { ...L, lt: k }, ZX, -12.6, PI, 1, 3, { expr: false, y: lerp(0, 4, clamp(k / 4)) }); show(BLANKET, 0, 0, 0); attach(BLANKET, v.root, [0, 2.8, 0], [0, 0, 0], 1); v.head.visible = false;
  cm([ZX + 8, 5, 8, ZX, 5, -16, 46], [ZX + 7, 5, 6, ZX, 5.4, -18, 44], L.k); }, [[0, 'siren', .6], [.3, 'footsteps_group', .6]]);
// 75 «Sie ist in Sicherheit.»: las puertas del Zentrum se cierran con un golpe seco
shot(93.02, 'I', null, L => { zentrumS(L, 'dawn'); show(BIG, ZX + 30, 18, -6, -.35); bigNews('g2', 'SIE IST IN SICHERHEIT', 'ZENTRUM', { tag: 'ZENTRUM', sil: true }); hombres(L, 8, ZX + 16, ZX + 40, 2, 10, 33, 'clap', V(ZX + 30, 18, -6), { list: NB });
  cm([ZX + 20, 7, 18, ZX + 30, 15, -6, 50], [ZX + 21, 7.4, 16, ZX + 30, 15, -6, 48], L.k); badge('green', 'IN SICHERHEIT', W / 2, H * .64, (L.lt - .1) * 4, 1, .8); }, [[0, 'door_slam', .8], [.2, 'cheer', .4]]);
// 76 «Greta erstarrt,»: de vuelta en la cabaña: Greta, sentada en el catre, se queda helada; zoom lento
shot(94.18, 'Z', 'slow', L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.2, aRe: 1.4, aRz: -.2, headX: -.05 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: true });
  attach(TASSE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .32); onFace(gretaM, 5.2, .1, 0, 40, L.k, 4); }, [[0, 'heartbeat', .7]]);
// 77 «die Tasse noch in der Hand.»: primer plano de la taza que tiembla; el café se mueve
shot(95.16, 'S', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); const j = Math.sin(L.T * 38) * .05; sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.2 + j, aRe: 1.4, aRz: -.2 + j, headX: .1 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  attach(TASSE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .32); onFace(gretaM, 4.6, -.6, -.4, 44, L.k, 4); }, [[0, 'cup_rattle', .9]]);
// 78 «Die letzte Frau?»: Greta frunce el ceño, confundida; «?» gigante
shot(96.36, 'C', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: .6, aRe: .4, headZ: .25 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'confused', mouth: 'wavy' });
  onFace(gretaM, 4.8, .1, .8, 40, L.k, 4.2); badge('q', '?', W * .5, H * .16, (L.lt - .1) * 4); }, [[0, 'question_ding', .7]]);
// 79 «Aber das ist doch sie.»: ella se señala a sí misma; detrás, en el espejo de la ventana, su reflejo
shot(97.49, 'F', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.6, aRe: 2.3, aRz: -.6, headX: -.1 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', mouth: 'o' });
  onFace(gretaM, 5.6, .3, .4, 44, L.k, 4.8); badge('gold', 'ICH?!', W / 2, H * .14, (L.lt - .2) * 4); }, [[0, 'whoosh_soft', .6]]);
// 80 «Wen haben sie dann gefunden?»: de nuevo la pantalla del Zentrum: zoom lento a la silueta con interrogante
shot(98.63, 'Z', 'slow', L => { zentrumS(L, 'dawn'); show(BIG, ZX + 30, 18, -6, -.35); bigNews('g1', 'LETZTE FRAU GEFUNDEN', 'ZENTRUM', { sil: true }); const p = V(ZX + 30, 15, -5.5);
  cm([p.x - 6, p.y - 4, p.z + 26, p.x, p.y, p.z, 46], [p.x - 3, p.y - 2, p.z + 14, p.x, p.y, p.z, 42], L.k); }, [[0, 'mystery_tone', .7]]);
// 81 «Und genau in diesem Moment»: la cabaña en silencio; Greta gira la cabeza hacia la puerta
shot(99.93, 'W', null, L => { huetteS(L, { fire: 0, morning: 1, h: .6 }); dialOn(0); const k = easeInOut(clamp(L.lt / .8)); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: .4, headY: lerp(0, -1.1, k) }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'worried', mouth: 'flat' });
  const hh = hp(gretaM); cm([HUX + .2, 4.2, 5.2, hh.x, hh.y - .8, hh.z, 56], [HUX + .6, 4.1, 4.9, hh.x, hh.y - .8, hh.z, 54], L.k); }, [[0, 'tension_low', .7]]);
// 82 «klopft es an der Tür.»: la puerta: ¡TOC! tiembla con el golpe; polvo cae
shot(101.37, 'C', 'punch', L => { huetteS(L, { fire: 0, morning: 1, h: .6 }); const d = HUE.door; const kk = Math.max(0, 1 - ((L.lt % .45) / .12)); d.position.x = 16.6 + kk * .15; dust(V(DOOR.x - .3, 5.2, DOOR.z), L.t0, L.T, 8, .4);
  cm([DOOR.x - 5.6, 4, DOOR.z + 4.6, DOOR.x, 2.7, DOOR.z, 46], [DOOR.x - 5, 3.9, DOOR.z + 4, DOOR.x, 2.7, DOOR.z, 44], L.k); }, [[0, 'knock', 1], [.45, 'knock', 1]]);
// 83 «Drei leise Schläge.»: bajo la puerta, la sombra de dos pies se mueve en la rendija de luz; contador 1·2·3
shot(102.81, 'S', null, L => { huetteS(L, { fire: 0, morning: 1, h: .45 }); const d = HUE.door; const kk = Math.max(0, 1 - (((L.lt + .1) % .4) / .1)); d.position.x = 16.6 + kk * .12; DARK = .25;
  FX2D.push(c => { const p = proj(V(DOOR.x - .2, .05, DOOR.z)); if (p[2] >= 1) return; const g = c.createLinearGradient(p[0] - 260, 0, p[0] + 260, 0); g.addColorStop(0, 'rgba(255,220,160,0)'); g.addColorStop(.2, 'rgba(255,220,160,.8)'); g.addColorStop(.35, 'rgba(0,0,0,.9)'); g.addColorStop(.45, 'rgba(255,220,160,.8)'); g.addColorStop(.55, 'rgba(0,0,0,.9)'); g.addColorStop(.65, 'rgba(255,220,160,.8)'); g.addColorStop(1, 'rgba(255,220,160,0)'); c.fillStyle = g; c.fillRect(p[0] - 260, p[1] - 10, 520, 18); });
  cm([DOOR.x - 4, 1, DOOR.z + .4, DOOR.x, .6, DOOR.z, 46], [DOOR.x - 3.4, .9, DOOR.z + .3, DOOR.x, .6, DOOR.z, 44], L.k); const n = Math.min(3, 1 + Math.floor(L.lt / .4)); badge('gold', ['1', '1 · 2', '1 · 2 · 3'][n - 1], W / 2, H * .2, 1, 1, 1); }, [[0, 'knock_soft', 1], [.4, 'knock_soft', 1], [.8, 'knock_soft', 1]]);
// 84 «Würdest du die Tür öffnen?»: zoom lento al pomo; la mano de Greta se acerca… y la imagen se funde a negro
shot(104.17, 'B', 'slow', L => { huetteS(L, { fire: 0, morning: 1, h: .5 }); const k = easeInOut(clamp(L.lt / 1.4)); put(gretaM, DOOR.x - 2.4, 0, DOOR.z - 1, PI / 2 + .4); actuar(gretaM, 0, [[0, { aRx: lerp(.3, 1.5, k), aRe: .2, lean: .05, headX: .1 }]], { T: L.T }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'scared', mouth: 'flat' });
  cm([DOOR.x - 5.6, 4.2, DOOR.z + 4.8, DOOR.x - .2, 2.7, DOOR.z, 46], [DOOR.x - 4.2, 3.7, DOOR.z + 3.4, DOOR.x - .2, 2.7, DOOR.z, 42], L.k); DARK = clamp((L.lt - 1.3) / .8) * .95; badge('q', '?', W / 2, H * .14, (L.lt - .4) * 3); }, [[0, 'heartbeat', .8], [.6, 'door_creak', .5]]);
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: amanecer en la calle: Greta (melena rubia) sola en el centro; DECENAS DE HOMBRES alrededor la señalan; círculo rojo. «DIE LETZTE FRAU» / «DER WELT»
// 2: la cabaña: Greta disfrazada frente a la puerta, la mano en el pomo, luz por la rendija. «3 SCHLÄGE…» / «WÜRDEST DU ÖFFNEN?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { strasse(L, 'dawn');
    const g = put(greta, 0, 0, 0, PI / 2); actuar(g, 0, [[0, { aLx: .5, aRx: .5, aLz: -.35, aRz: -.35, aLe: .6, aRe: .6, headY: 0 }]], { T }); cara(g, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    [[-3, -4.2], [-3.4, 4.4], [-7, -2], [-7.4, 2.6], [-11, 0], [1.5, -6.4], [1.2, 6.6], [-11, -5.5], [-10.6, 5.8], [5, -7.4], [4.6, 7.6], [-15, 2.6], [-15, -3]].forEach(([x, z], i) => { const c = put(NB[i], x, 0, z, 0); c.root.rotation.y = faceTo(c.root.position, g.root.position); actuar(c, 0, [[0, i % 3 ? { aRx: 1.6, aRz: -.05, aRe: .05, lean: -.05 } : { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9 }]], { T }); cara(c, T, { expr: i % 2 ? 'shock' : 'sus', mouth: i % 2 ? 'o' : 'grimace', noBlink: 1 }); });
    cam([15, 4.6, .4], [0, 3.6, 0], 46); sh(V(0, 0, 0), 30); finishCover();
    strokeTxt('DIE LETZTE', W / 2, H * .25, 118, 'Lilita', ['#ffffff', '#ffe8f0'], '#3a0014', 26);
    strokeTxt('FRAU DER WELT', W / 2, H * .325, 132, 'Lucky', ['#ffe2f0', '#ff4a8a'], '#3a0014', 30, -.02);
    const hd = proj(hp(g).add(V(0, .6, 0))), ft = proj(V(0, 0, 0)); ringMark(hd[0], (hd[1] + ft[1]) / 2 - 10, 140, (ft[1] - hd[1]) / 2 + 95);
    strokeTxt('…UND ALLE SUCHEN SIE', W / 2, H * .84, 92, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 24, -.02);
  } else { huetteS(L, { fire: 40, h: .5 }); const D = DOOR; const g = put(gretaM, D.x - 1.7, 0, D.z + .6, 0); g.root.rotation.y = faceTo(g.root.position, V(D.x - 4.2, 0, D.z + 6.4)); actuar(g, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.1 }]], { T }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(g, T, { expr: 'scared', eyes: 'wide', mouth: 'o', noBlink: 1 });
    lp(0, D.x - .6, .4, D.z, 30, 0xffd8a0, 8); cm([D.x - 4.4, 4.4, D.z + 6.6, D.x - 1.2, 2.2, D.z - .4, 78], [D.x - 4.4, 4.4, D.z + 6.6, D.x - 1.2, 2.2, D.z - .4, 78], 1); finishCover();
    FX2D.length = 0; { const p = proj(V(D.x - .2, .05, D.z)); const c = octx; const gr = c.createLinearGradient(p[0] - 220, 0, p[0] + 220, 0); gr.addColorStop(0, 'rgba(255,220,160,0)'); gr.addColorStop(.25, 'rgba(255,220,160,.9)'); gr.addColorStop(.4, 'rgba(0,0,0,.95)'); gr.addColorStop(.5, 'rgba(255,220,160,.9)'); gr.addColorStop(.6, 'rgba(0,0,0,.95)'); gr.addColorStop(.75, 'rgba(255,220,160,.9)'); gr.addColorStop(1, 'rgba(255,220,160,0)'); c.fillStyle = gr; c.fillRect(p[0] - 220, p[1] - 8, 440, 16); }
    strokeTxt('3 LEISE SCHLÄGE…', W / 2, H * .17, 110, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 28, -.02);
    strokeTxt('ICH BIN DIE LETZTE FRAU', W / 2, H * .235, 78, 'Lilita', ['#ffffff', '#ffe0e8'], '#3a0014', 20);
    strokeTxt('WÜRDEST DU ÖFFNEN?', W / 2, H * .84, 100, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 26, -.02); } };


// ---------- transiciones, sonidos, render ----------
S.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8, P: 5, G: 5 };
const CUES = [];
// cada tipo de transición con sus sonidos propios (claros, por encima de los efectos de ambiente)
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'], P: ['splash', 'water_whoosh', 'splash'], G: ['glitch', 'whoosh', 'glitch'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .8, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .7 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; s.fn(L); while (POST.length) POST.shift()();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sharp.value = +(QS.get('sharp') ?? .55); grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .38); bloom.strength = Math.min(bloom.strength, BLOOMMAX); ao.enabled = QS.get('ao') !== '0'; }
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
  composer.render(); BLUR = 0; SHR = 70; SHC = null;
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
  if (tr === 'P') { octx.filter = `blur(${(a * 10).toFixed(1)}px) saturate(${1 + a}) hue-rotate(${(a * 25).toFixed(0)}deg)`; const sc = 1 + a2 * .15; octx.scale(sc, sc); }
  if (tr === 'G') { const r = RNG(Math.floor(T * FPS)); octx.translate((r() - .5) * a * 120, 0); }
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  if (tr === 'G' && a > .2) { const r = RNG(Math.floor(T * FPS) + 7); for (let k = 0; k < 6; k++) { const y = (r() - .5) * H, h = 20 + r() * 80; octx.drawImage(renderer.domElement, 0, (y + H / 2) * renderer.domElement.height / H, renderer.domElement.width, h * renderer.domElement.height / H, -W / 2 + (r() - .5) * 200 * a, y, W, h); } }
  octx.restore(); octx.filter = 'none';
  if (tr === 'P') { const g = octx.createLinearGradient(0, H * (1 - a * 1.4), 0, H); g.addColorStop(0, 'rgba(120,200,220,0)'); g.addColorStop(1, `rgba(200,240,255,${(a * .7).toFixed(3)})`); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
console.log('ready', performance.now()|0); window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, applyPose, hp, greta, gretaM, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, GLOB };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
