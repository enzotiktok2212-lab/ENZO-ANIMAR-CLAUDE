// KÖNIGIN — «In dieser Stadt regieren Frauen die Welt.» Männer bleiben zu Hause und werden schwanger (Papa: Drillinge).
// Ich (Elias) will Präsident werden; Ehefrau-Zuteilung im Königspalast; die Königin wählt mich, ich sage Nein; Papa bringt ein Polaroid: mein Urgroßvater war König;
// der Thron rutscht weg → geheime Treppe → unten: die wahre Geschichte.
// Motor: el de wolke/namen/ebbe/schutzengel (cielo con nubes, AO, supermuestreo, sombras 4096) — nítido: sin desenfoque de fondo por defecto, bloom bajo.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, giebelHaus } from './ebwelt.js';
import { strasse, euroCoin } from './nwelt.js';
import { kronstadt, baum, sign, dynPlane, crown, scepter, speer, polaroid, goldBrief, briefOffen, thermomix, ultraschall, atril, banner, kinderwagen2, windel, pfanne, mopp, laptop, thronsaal, unterwelt, goldify, sockel } from './kgwelt.js';
import { kueche } from './swelt.js';
import { klasse } from './svsets.js';
import { schule } from './nsets.js';
import { sportsCar } from './pech.js';
import { polizei } from './gsets.js';
import { bike } from './asets.js';
import { cake } from './hsets.js';
import { makeElias, makePapa, makeMama, makeKoenigin, makeWache, makePraesidentin, makePolizistin, makeMilliardaerin, makeUropa, makeJunge, makeMaedchen, makeDame, makeVater, makePostbotin } from './kgvolk.js';
import { makeLehrerin } from './stvolk.js';
import { makeBaby } from './engvolk.js';
import { makeExtra } from './ecast.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 120.4, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 0;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
const ENVS = skyEnvs(renderer); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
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
// Kronstadt (x = 0): plaza; KÖNIGSPALAST en z = -66 (columnas en z ≈ -48, pantalla en (0, 17, -45.4)); estatua dorada de la reina en (0, 0, 14) sobre pedestal (y = 8.6).
// Sala del trono (TSX): alfombra a lo largo de z; estrado al fondo (y = 3, z < -74), trono en z ≈ -86.5 sobre la losa; puertas en z = 46.
// Aula (KLX): pizarra dinámica al fondo (z = -15.5), pupitres 3×3 en x = -11/0/11, z = -2/6/14, mesa de la profe en (-8, -10). Colegio por fuera (SCX): puerta en (0, -24).
// Cocina (KUX): mesa (0, 0), ventana al fondo (z = -14). Calle (STX): mi casa en x = -30 (puerta en x = -21.4, y = 2.4). Mundo subterráneo (UWX): túnel z ∈ [0, -60], cámara en z = -95.
const TSX = 2000, KLX = 3000, SCX = 3600, KUX = 4200, UWX = 5200, STX = 6400;
const KR = kronstadt(scene), TS = thronsaal(scene, TSX), KL = klasse(scene, KLX), SC = schule(scene, SCX), KU = kueche(scene, KUX), UW = unterwelt(scene, UWX), ST = strasse(scene, STX);
const SOCKEL = sockel(KR.g, 0, 14);
{ const wm = new THREE.MeshStandardMaterial({ map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4e4c0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ecd8b0'; for (let i = 0; i < 8; i += 2) c.fillRect(i * 8, 0, 8, h); }), roughness: .9 }); wm.map.wrapS = wm.map.wrapT = THREE.RepeatWrapping; wm.map.repeat.set(6, 1); box(40, 20, .4, wm, 0, KL.g, 0, 10, 16); box(40, .8, .5, mat(0xffffff), .05, KL.g, 0, .4, 15.7);
  const poster = textPlane(8, 5, 320, 200, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); c.fillStyle = '#c81e2a'; c.font = '700 44px Cap'; c.textAlign = 'center'; c.fillText('UNSERE KÖNIGIN', w / 2, 60); c.fillStyle = '#7a1a8a'; c.fillRect(w / 2 - 40, 80, 80, 100); c.fillStyle = '#e8b830'; c.fillRect(w / 2 - 40, 70, 80, 20); }); poster.position.set(-8, 11, 15.75); poster.rotation.y = PI; KL.g.add(poster); }
const SETS = { KR: KR.g, TS: TS.g, KL: KL.g, SC: SC.g, KU: KU.g, UW: UW.g, ST: ST.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeElias(scene), papa = makePapa(scene), mama = makeMama(scene), queen = makeKoenigin(scene), praes = makePraesidentin(scene), pol1 = makePolizistin(scene, 0), pol2 = makePolizistin(scene, 1),
  milli = makeMilliardaerin(scene), uropa = makeUropa(scene), lehrerin = makeLehrerin(scene), post = makePostbotin(scene);
kitFace(ich, 'kid'); kitFace(papa, 'mustache'); kitFace(mama, 'girl'); kitFace(queen, 'girl'); kitFace(praes, 'girl'); kitFace(pol1, 'girl'); kitFace(pol2, 'girl'); kitFace(milli, 'girl'); kitFace(uropa, 'mustache'); kitFace(lehrerin, 'girl'); kitFace(post, 'girl');
const WACHEN = Array.from({ length: 20 }, (_, i) => { const c = makeWache(scene, i); kitFace(c, 'girl'); return c; });
const JUNGS = Array.from({ length: 36 }, (_, i) => { const c = makeJunge(scene, i); kitFace(c, ['kid', 'hero', 'plain', 'kid'][i % 4]); return c; });
const MAED = Array.from({ length: 10 }, (_, i) => { const c = makeMaedchen(scene, i); kitFace(c, 'girl'); return c; });
const DAMEN = Array.from({ length: 6 }, (_, i) => { const c = makeDame(scene, i); kitFace(c, 'girl'); return c; });
const VAETER = Array.from({ length: 4 }, (_, i) => { const c = makeVater(scene, i); kitFace(c, i % 2 ? 'mustache' : 'plain'); return c; });
const BABIES = Array.from({ length: 4 }, (_, i) => { const c = makeBaby(scene, i); kitFace(c, 'kid'); return c; });
const EXS = Array.from({ length: 16 }, (_, i) => { const c = makeExtra(scene, i + 11); kitFace(c, ['girl', 'plain', 'kid', 'hero', 'girl', 'mustache', 'kid', 'plain'][i % 8]); return c; });
const QSTAT = goldify(makeKoenigin(scene)); QSTAT.spec.scale = 3.2; const KSTAT = goldify(makeUropa(scene)); KSTAT.spec.scale = 4.2;
const MAIN = [ich, papa, mama, queen, praes, pol1, pol2, milli, uropa, lehrerin, post];
const POOL = [...MAIN, ...WACHEN, ...JUNGS, ...MAED, ...DAMEN, ...VAETER, ...BABIES, ...EXS, QSTAT, KSTAT];
const CR = EXS;
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const COINS = Array.from({ length: 40 }, () => P_(euroCoin(scene, 1)));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8d0c4, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const CONF = Array.from({ length: 60 }, (_, i) => P_(new THREE.Mesh(new THREE.PlaneGeometry(.35, .5), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x3a7ad8, 0xff4a8a, 0x8ad84a][i % 5], side: THREE.DoubleSide }))));
const FACES = [];
function clearFaces() {}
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; if (c.belly) c.belly.scale.set(1, 1, 1); }
  queen.cetro.visible = true; queen.krone.visible = true; WACHEN.forEach(w => w.speer.visible = true);
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const l of [...KR.LAMPS, ...ST.LAMPS]) l.userData.lamp.material.emissiveIntensity = .15;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0; resetSets();
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .3; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.16); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .62; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 0; BW = 0; BLOOMMAX = .16; day(); }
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
function tod(t = 'day', fill = 26) { if (t === 'night') night(fill); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else day(t); }
function stadt(L, t = 'day', board = null) { use('KR'); tod(t); if (board) boardDraw(board); if (t === 'night' || t === 'dusk') KR.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = t === 'night' ? 2.6 : 1.2); }
function strasseS(L, t = 'day') { use('ST'); tod(t); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = t === 'night' ? 2.6 : 1.6); }
function kuecheS(L) { use('KU'); inside(1, 34); KU.W.p.material.map = KU.W.day; lp(0, KUX, 11, 0, 40, 0xffe0b0, 40); lp(1, KUX + 2, 10, -10, 30, 0xfff4e0, 40); }
function klasseS(L, board = 'maedchen') { use('KL'); inside(1, 30); lp(0, KLX, 15, 4, 40, 0xfff0d8, 50); boardKL(board); }
function schuleS(L, t = 'day') { use('SC'); tod(t); }
// sala del trono: luz cálida de las arañas + día por las ventanas; k = intensidad
function saal(L, o = {}) { use('TS'); inside(o.h ?? 1.05, o.fill ?? 30); BLOOMMAX = .14; const z = o.z ?? 0; lp(0, TSX, 26, z - 10, 140, 0xffd8a0, 70); lp(1, TSX, 26, z + 14, 110, 0xffd8a0, 70); lp(2, TSX + 18, 20, z, 60, 0xdfeeff, 60); lp(3, TSX - 18, 20, z, 60, 0xdfeeff, 60); }
function unten(L, o = {}) { use('UW'); inside(.42, 14); BLOOMMAX = .14; lp(0, UWX, 8, o.z ?? -20, 120, 0xff9a40, 60); lp(1, UWX, 20, -95, 220, 0xffb060, 90); grade.uniforms.vig.value = .45; }
let RS = []; function resetSets() { for (const f of RS) f(); }
let BKEY = ''; function boardDraw(k) { if (BKEY === k) return; BKEY = k; KR.BOARD.userData.draw((c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a0a3a'); gr.addColorStop(1, '#3a0a2a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.textBaseline = 'middle'; const T = { praes: ['UNSERE', 'PRÄSIDENTIN', '♛'], koenigin: ['LANG LEBE', 'DIE KÖNIGIN', '♛'], elias: ['ELIAS', 'FÜR PRÄSIDENT', '★'], zuteilung: ['EHEFRAU-', 'ZUTEILUNG', '9:00'] }[k] || ['KRONSTADT', '', ''];
  c.font = `700 120px ${FONT}`; c.lineWidth = 16; c.strokeStyle = '#0a0020'; c.strokeText(T[0], w / 2, 220); c.fillStyle = '#ffffff'; c.fillText(T[0], w / 2, 220);
  c.font = `700 ${T[1].length > 11 ? 120 : 150}px ${FONT}`; c.strokeText(T[1], w / 2, 420); const g = c.createLinearGradient(0, 340, 0, 500); g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#ffa820'); c.fillStyle = g; c.fillText(T[1], w / 2, 420);
  c.font = `700 150px ${FONT}`; c.fillStyle = '#ffd23f'; c.fillText(T[2], w / 2, 630); }); }
let KKEY = ''; function boardKL(k) { if (KKEY === k) return; KKEY = k; KL.BB.userData.draw(k, (c, w, h) => { c.fillStyle = '#1e4a32'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f4ec'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const T = { maedchen: ['FÜHREN', 'REDEN HALTEN', 'MILLIARDEN'], jungs: ['WINDELN', 'KUCHEN', 'FAMILIE'] }[k]; c.font = `700 44px ${FONT}`; c.fillText(k === 'maedchen' ? 'LEKTION 1: DAS LAND' : 'LEKTION 1: DER HAUSHALT', w / 2, 46);
  T.forEach((t, i) => { c.font = `700 52px ${FONT}`; c.fillText(`${i + 1}. ${t}`, w / 2, 120 + i * 62); }); }); }
// ---------- física de monedas y balón ----------
// ráfaga de n monedas desde c (V) en T0: salen hacia arriba con dispersión, caen con gravedad y rebotan en el suelo (y0)
function coinBurst(c, T0, T, n = 8, slot = 0, o = {}) { const t = T - T0; if (t < 0 || t > (o.life ?? 1.6)) return; const g = 30, y0 = o.y0 ?? 0;
  for (let i = 0; i < n; i++) { const m = COINS[(slot + i) % COINS.length]; const r = RNG(i * 13 + slot * 7 + 1); const a = r() * PI * 2, sp = (o.spread ?? 3) * (.4 + r()), vy = (o.vy ?? 11) * (.7 + r() * .5);
    let y = c.y + vy * t - .5 * g * t * t, x = c.x + Math.cos(a) * sp * t, z = c.z + Math.sin(a) * sp * t; if (y < y0 + .1) { const tc = (vy + Math.sqrt(vy * vy + 2 * g * (c.y - y0))) / g, tb = t - tc; y = y0 + .1 + Math.max(0, vy * .35 * tb - .5 * g * tb * tb); }
    m.visible = true; m.position.set(x, y, z); m.rotation.set(t * 9 * (r() + .5), t * 6, 0); m.scale.setScalar(o.s ?? .8); } }
// moneda que vuela de un punto a otro (cobrar): arco
function coinFly(a, b, T0, T, n = 3, slot = 30, dur = .5) { for (let i = 0; i < n; i++) { const k = clamp((T - T0 - i * .1) / dur); if (k <= 0 || k >= 1) continue; const m = COINS[(slot + i) % COINS.length]; m.visible = true; m.position.copy(arc([a.x, a.y, a.z], [b.x, b.y, b.z], 2.5, easeInOut(k))); m.rotation.set(0, k * 12, 0); m.scale.setScalar(.75); } }
function confetti(c, T0, T, n = 60, h = 14) { const t = T - T0; if (t < 0) return; CONF.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); p.visible = true; p.position.set(c.x + (r() - .5) * 30 + Math.sin(T * 2 + i) * 1.2, c.y + h - ((t * (2 + r() * 2) + r() * h) % h), c.z + (r() - .5) * 20); p.rotation.set(T * 3 + i, T * 2 + i * .7, 0); }); }
// «+1 €» que sube y se desvanece sobre un punto 3D
function plus(w3, T0, T, text = '+1 €', kind = 'gold', sc = 1) { const t = T - T0; if (t < 0 || t > 1.1) return; BAD_.push({ kind, text, w3: w3.clone().add(V(0, t * 2.2, 0)), s: spring(clamp(t * 4) * 1.6) * sc * .8, a: 1 - clamp((t - .7) / .4), on: true }); }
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
const KEY = /^(Stadt|Frauen|Welt|Präsidentinnen|Polizistinnen|Milliardärinnen|Männer|Hause|kochen|putzen|Kinder|schwanger|Drillingen|Porsche|Büro|Thermomix|zehn|Minuten|Frühstück|Präsident|Mund|Elias|nie|draußen|Schule|Mädchen|Land|Reden|Milliarden|Jungs|Windeln|Kuchen|Familien|Traum|Lehrerin|Klasse|unmöglich|Abend|goldenen|Brief|Palast|neun|Ehefrau|Nein|fünfhundert|Königspalast|totenstill|Königin|Luft|heiraten|zwanzig|Wachen|abgewiesen|Drillingsbauch|Polaroid|perfekt|Königsthron|Augen|ich|Urgroßvater|fest|regiert|beben|Treppe|Erde|kreidebleich|runter|runtergegangen|verändert)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- a: ayudas, atrezo de koenigin, gancho y casa (0 – 30,13 s) ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); FACES.push(ch); return ch; }
const WAVE = (T, i = 0) => ({ aRx: 2.7, aRz: .35 + Math.sin(T * 12 + i) * .35, aRe: .5, aLx: .2, headY: 0 });
const SHOUT = { aRx: 1.2, aRz: .5, aRe: 1.9, aLx: 1.2, aLz: .5, aLe: 1.9, lean: -.08, headX: -.18 };
const LAUGH = (T) => ({ lean: -.12 + Math.sin(T * 14) * .04, aLx: .9, aLz: .3, aLe: 1.6, aRx: 1.5, aRz: -.1, aRe: .1, headX: -.2 + Math.sin(T * 14) * .05 });
const POINT = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .3 };
const FIST = T => ({ aRx: 2.9, aRz: .1, aRe: .2 + Math.abs(Math.sin(T * 9)) * .5, aLx: .3, lean: -.06 });
const BELLY = { aLx: .7, aRx: .7, aLz: -.35, aRz: -.35, aLe: 1.3, aRe: 1.3 };
const top = (t, k, kind = 'big', y = .13, sc = 1) => badge(kind, t, W / 2, H * y, k, 1, sc);
const castSh = g => { g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; };
// la barriga se bambolea (patadas de los trillizos / al correr)
const wob = (ch, T, a = .05, f = 9) => { if (!ch.belly) return; const k = Math.sin(T * f); ch.belly.scale.set(1 + k * a, 1 - k * a * .8, 1 + k * a * .6); };
// alcance: busca la pose del brazo que lleva la mano a tgt (V) y devuelve la distancia que falta
function reach(ch, tgt, base = {}, side = 'R', e = .3) { const hand = side === 'R' ? ch.aR.hand : ch.aL.hand; let best = null;
  for (let ax = 0; ax <= 3.01; ax += .1) for (let az = -1; az <= 1.01; az += .1) { const p = { ...base, [`a${side}x`]: ax, [`a${side}z`]: az, [`a${side}e`]: e }; applyPose(ch, p); ch.root.updateMatrixWorld(true); const d = hand.getWorldPosition(V(0, 0, 0)).distanceTo(tgt); if (!best || d < best.d) best = { d, p }; }
  applyPose(ch, best.p); return best; }
const handW = (ch, side = 'R') => { ch.root.updateMatrixWorld(true); return (side === 'R' ? ch.aR.hand : ch.aL.hand).getWorldPosition(V(0, 0, 0)); };
// billetes que caen girando
const NOTET = [['#d8506a', '#f4b8c4', '10'], ['#4a7ad8', '#b8d0f4', '20'], ['#e8902a', '#f8d4a8', '50'], ['#2a9a5a', '#b8e8c8', '100']].map(([a, b, v]) => canvasTex(256, 128, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, b); g.addColorStop(.5, '#fbf6ea'); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = a; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14); c.globalAlpha = .35; c.beginPath(); c.arc(w * .68, h / 2, 34, 0, 7); c.fill(); c.globalAlpha = 1;
  c.strokeStyle = a; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = a; c.font = `700 54px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(v, 18, h / 2 + 2); c.font = `700 30px ${FONT}`; c.fillText('€', 26 + v.length * 30, h / 2 - 14);
  c.textAlign = 'right'; c.font = `700 26px ${FONT}`; c.fillText('EURO', w - 18, h - 30); }));
const NOTES = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .75), new THREE.MeshStandardMaterial({ map: NOTET[i % 4], side: THREE.DoubleSide, roughness: .8 })); m.castShadow = true; m.userData.noOutline = true; return P_(m); });
function notesRain(c, T0, T, n = 24, o = {}) { const t = T - T0; if (t < 0) return; const r0 = RNG(o.seed ?? 11), h = o.h ?? 9, sp = o.spread ?? 5;
  NOTES.forEach((m, i) => { if (i >= n) return; const r = () => r0(); const x0 = (r() - .5) * sp * 2, z0 = (r() - .5) * sp * 1.4, d = r() * .5, v = 2.2 + r() * 1.4; const tt = t - d; if (tt < 0) return;
    const y = Math.max(.05 + (o.y0 ?? 0), c.y + h - tt * v); m.visible = true; m.position.set(c.x + x0 + Math.sin(tt * 3 + i) * .8, y, c.z + z0 + Math.cos(tt * 2.6 + i) * .5);
    if (y <= .05 + (o.y0 ?? 0)) m.rotation.set(-PI / 2, 0, i); else m.rotation.set(Math.sin(tt * 4 + i) * 1.1 - .4, tt * 2.5 + i, Math.cos(tt * 3.4 + i) * .7); }); }
// billetes lanzados hacia arriba desde las manos (salen, giran y caen)
function notesThrow(c, T0, T, n = 20, o = {}) { const t = T - T0; if (t < 0) return; const g = 9;
  NOTES.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 7 + (o.seed ?? 3)); const a = r() * PI * 2, sp = 1.5 + r() * 2.5, vy = 7 + r() * 4, d = r() * .25, tt = t - d; if (tt < 0) return;
    const drag = 1 - Math.exp(-tt * 1.6); const y = Math.max(.05, c.y + vy * drag / 1.6 - .5 * 2.4 * tt * tt); m.visible = true; m.position.set(c.x + Math.cos(a) * sp * drag, y, c.z + Math.sin(a) * sp * drag * .6); m.rotation.set(tt * 5 + i, tt * 3, tt * 4); }); }
// globo terráqueo (en la mano de la estatua)
const GLOBET = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#2a7ad8'; c.fillRect(0, 0, w, h); c.fillStyle = '#4ab84a'; const r = RNG(9); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(r() * w, 20 + r() * 88, 14 + r() * 26, 10 + r() * 20, r() * 3, 0, 7); c.fill(); } c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, 8); c.fillRect(0, h - 8, w, 8); });
const GLOBE = P_(sphere(1, new THREE.MeshStandardMaterial({ map: GLOBET, roughness: .4, metalness: .1 }), scene, 0, 0, 0, 32, 20));
// atrezo fijo de esta pieza
const ATRIL = P_(atril(scene)); const BANNER = P_(new THREE.Group()); { const b = banner('PRÄSIDENTIN', 22, 4); b.position.y = 0; BANNER.add(b); BANNER.userData.b = b; for (const s of [-1, 1]) cyl(.2, .2, 12, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, BANNER, s * 11.4, -4, -.1); }
const BANNER2 = P_(new THREE.Group()); { const b = banner('ELIAS FÜR PRÄSIDENT', 26, 4, '#7a1a3a'); BANNER2.add(b); for (const s of [-1, 1]) cyl(.2, .2, 12, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, BANNER2, s * 13.4, -4, -.1); }
const POLCAR = P_(new THREE.Group()); polizei(POLCAR); castSh(POLCAR);
const GOLDCAR = P_(new THREE.Group()); sportsCar(GOLDCAR); castSh(GOLDCAR);
const PORSCHE = P_(new THREE.Group()); sportsCar(PORSCHE); castSh(PORSCHE); PORSCHE.traverse(m => { if (m.isMesh && m.material.color && m.material.color.getHex() === 0xffc400) { m.material = m.material.clone(); m.material.color.setHex(0xc8ccd4); m.material.metalness = .8; m.material.roughness = .2; } });
{ const pl = textPlane(2.6, .6, 260, 60, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#1a3aa8'; c.fillRect(2, 2, 26, h - 4); c.fillStyle = '#1a1a1a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KS-MAMA 1', w / 2 + 12, h / 2 + 2); }); pl.position.set(0, 1.3, -5.56); pl.rotation.y = PI; PORSCHE.add(pl); }
const PRAMS = [0x2a6ad8, 0xff6a9a, 0x2ab86a].map(c => P_(kinderwagen2(scene, c)));
const PAN = P_(pfanne(scene)); const MOP = P_(mopp(scene)); const TMX = P_(thermomix(scene, 1)); const ECHO = P_(ultraschall(scene, .9));
const KOFFER = P_(new THREE.Group()); box(1.8, 1.3, .5, mat(0x3a2414, { roughness: .4 }), .12, KOFFER, 0, -.9, 0); box(.7, .2, .2, mat(0xd9a531, { metalness: .8 }), .05, KOFFER, 0, -.15, 0);
const SPOON = P_(new THREE.Group()); cyl(.06, .06, 1.4, mat(0xd8dce4, { metalness: .9, roughness: .2 }), 6, SPOON, 0, .6, 0); sphere(.22, mat(0xd8dce4, { metalness: .9, roughness: .2 }), SPOON, 0, 1.35, 0, 10, 8);
const WHISTLE = P_(new THREE.Group()); box(.4, .25, .25, mat(0xd8dce4, { metalness: .9, roughness: .2 }), .08, WHISTLE, 0, 0, 0);
// frühstück: platos que aparecen
const FOOD = Array.from({ length: 7 }, (_, i) => { const g = P_(new THREE.Group()); cyl(1.2, 1.1, .12, mat(0xffffff, { roughness: .25 }), 22, g, 0, .06, 0);
  if (i === 0) { for (let k = 0; k < 5; k++) cyl(.85, .85, .2, mat(k % 2 ? 0xe8a850 : 0xc87a30, { roughness: .6 }), 18, g, 0, .25 + k * .2, 0); cyl(.5, .5, .1, mat(0xd8202a), 14, g, 0, 1.3, 0); }
  else if (i === 1) { for (const x of [-.4, .45]) { cyl(.5, .5, .08, mat(0xfafaf4), 16, g, x, .16, 0); sphere(.24, mat(0xffb820), g, x, .22, 0, 10, 8).scale.y = .5; } }
  else if (i === 2) { cyl(.4, .35, 1.3, mat(0xffa820, { roughness: .1, transparent: true, opacity: .9 }), 14, g, 0, .7, 0); }
  else if (i === 3) { for (let k = 0; k < 4; k++) { const c = box(.7, .45, .5, mat(0xe8b870, { roughness: .8 }), .15, g, (k % 2 - .5) * .8, .35, (k > 1 ? .3 : -.3)); } }
  else if (i === 4) { cyl(.45, .4, 1.1, mat(0xf8f8f4, { roughness: .2 }), 14, g, 0, .6, 0); }
  else if (i === 5) { for (let k = 0; k < 6; k++) sphere(.28, mat([0xd8202a, 0xffd23f, 0x6ab84a][k % 3], { roughness: .4 }), g, Math.cos(k) * .5, .35, Math.sin(k) * .5, 10, 8); }
  else { box(1.2, .8, .9, mat(0xf4d080, { roughness: .7 }), .3, g, 0, .5, 0); } return castSh(g); });
// tele del aula/cocina: pantalla dinámica
RS.push(() => { KU.CH.forEach(c => c.visible = true); KU.T.visible = true; KU.LMP.visible = true; });
const closeK = () => { KU.T.visible = false; KU.LMP.visible = false; KU.CH.forEach((c, i) => c.visible = i === 2); };
const noTable = () => { KU.T.visible = false; KU.CH.forEach(c => c.visible = false); };
const KX0 = KUX;   // atajo

// =============================== GANCHO ===============================
// 1 «In dieser Stadt»: la plaza de Kronstadt con la reina dorada gigante en el centro. La Präsidentin camina hacia nosotros,
// dos padres con barriga de embarazo y delantal le hacen una reverencia a cada lado; el pueblo alrededor. Golpe de zoom + acercamiento.
shot(0, 'C', 'hook', L => { stadt(L, 'day', 'koenigin'); put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
  show(GLOBE, 0, 0, 0, L.T * .8, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
  walk(praes, L, 0, 27, 0, 2.6, 0, { expr: 'smug', mouth: 'smile', pose: { aLx: .2 } }); FACES.push(praes);
  const bow = clamp(L.lt / .35); [[VAETER[0], -4.4, 31.5, .5], [VAETER[1], 4.4, 31.5, -.5]].forEach(([c, x, z, ry], i) => { pose(c, x, 0, z, ry, L, { lean: .55 * bow, headX: .4 * bow, aLx: .3, aRx: .3, crouch: .05 }, 'happy', { mouth: 'smile' }); wob(c, L.T + i); });
  crowdBox(L, -26, 26, 20, 28, 8, 3, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 3, 50), list: [...DAMEN, ...EXS] }); crowdBox(L, -30, 30, -8, 6, 6, 4, { mode: 'walk', list: EXS.slice(6) });
  cm([0, 5.6, 60, 0, 11, 20, 54], [0, 5.4, 56, 0, 11, 20, 54], L.k, easeOut); SHC = V(0, 0, 28); },
  [[.3, 'cloth', .5], [.4, 'cheer', .4]]);
// 2 «regieren Frauen die Welt»: la estatua dorada gira el globo en su mano; contrapicado girando alrededor; las mujeres aplauden abajo
shot(.84, 'W', null, L => { stadt(L, 'day', 'koenigin'); put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
  show(GLOBE, 0, 0, 0, L.T * 3, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
  crowdAt(L, 0, 14, 10, 9, 13, 5, { mode: i => i % 2 ? 'cheer' : 'clap', list: [...DAMEN, ...MAED], full: false, gap: .9 });
  orb(L.k, V(0, 21, 14), null, [52, .3, .12, 50], [46, -.2, .2, 50]); SHC = V(0, 0, 14); confetti(V(0, 0, 18), L.t0 + .3, L.T, 40, 18); },
  [[.1, 'choir', .5], [.2, 'sparkle', .6], [.5, 'cheer', .5], [.9, 'confetti', .5]]);
// 3 «Frauen sind Präsidentinnen»: la Präsidentin en el atril delante del palacio, golpea el atril con el puño; banner PRÄSIDENTIN; confeti y aplausos
shot(2.44, 'Z', 'punch', L => { stadt(L, 'day', 'praes'); show(ATRIL, 0, 0, -30);
  const hit = L.lt > .55 && L.lt < .75; show(TISCH, 0, 0, -32.4, 0, .45); pose(praes, 0, 1.25, -32.4, 0, L, hit ? { aRx: 1.3, aRe: .3, aLx: .9, aLe: .9, lean: .12 } : FIST(L.T), 'determined', { mouth: kitLips(L.T, spoken(L.t0 - 2, L.t0)) || 'open_smile' });
  crowdBox(L, -16, -6, -24, -16, 4, 6, { mode: i => i % 2 ? 'cheer' : 'clap', face: V(0, 3, -30), list: DAMEN }); crowdBox(L, 6, 16, -24, -16, 4, 7, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, -30), list: MAED });
  cm([0, 8.4, -17, 0, 6.4, -32, 42], [0, 8.2, -19.5, 0, 6.4, -32, 42], L.k); SHC = V(0, 0, -28); confetti(V(0, 0, -26), L.t0, L.T, 50, 16); },
  [[.05, 'applause', .5], [.62, 'table_bang', .8], [.7, 'cheer', .5], [.3, 'party_horn', .4]]);
// 4 «Polizistinnen»: dos policías delante del coche patrulla: una toca el silbato y para el tráfico con la mano, la otra saluda
shot(3.96, 'S', null, L => { stadt(L); show(POLCAR, 0, 0, 52, .5);
  pose(pol1, -2.2, 0, 60, .25, L, { aRx: 2.8, aRz: .15, aRe: .1, aLx: 1.3, aLe: 1.7, aLz: -.3 }, 'determined', { mouth: 'o' }); attach(WHISTLE, pol1.head, [0, .3, .82], [0, 0, 0], 1);
  pose(pol2, 2.4, 0, 60, -.25, L, { aRx: 2.4, aRz: -.6, aRe: 2.4, aLx: .2 }, 'smug', { mouth: 'smile' });
  crowdBox(L, -20, 20, 30, 40, 5, 8, { mode: 'walk', list: EXS.slice(2) }); cm([-3, 5.2, 76, 0, 4.4, 58, 46], [2, 4.8, 73, 0, 4.4, 58, 46], L.k); SHC = V(0, 0, 58); },
  [[.05, 'whistle', .7], [.2, 'siren', .25], [.5, 'click_set', .4]]);
// 5 «und Milliardärinnen»: la millonaria con vestido dorado delante de su deportivo dorado lanza billetes al aire; lluvia de billetes y monedas; caja registradora
shot(4.84, 'F', null, L => { stadt(L, 'day', 'koenigin'); show(GOLDCAR, 5.5, 0, 38, -.6);
  const t = L.lt; pose(milli, -1.2, 0, 44, .15, L, t < .15 ? { aLx: 1.2, aRx: 1.2, aLe: 1, aRe: 1 } : { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4, aLe: .2, aRe: .2, headX: -.15 }, 'joy', { mouth: 'open_smile' });
  notesThrow(V(-1.2, 7, 44.5), L.t0 + .15, L.T, 30, { seed: 5 }); coinBurst(V(-1.2, 6.5, 44.5), L.t0 + .2, L.T, 12, 0, { vy: 12, spread: 5 });
  cm([0, 4.2, 59, -.6, 5.2, 42, 46], [.6, 3.8, 56, -.6, 5.4, 42, 46], L.k); SHC = V(0, 0, 42); top('€€€', (t - .1) * 4, 'gold', .14, 1.2); },
  [[.12, 'cash_reg', .9], [.18, 'money_rain', .7], [.25, 'coins', .6], [.6, 'laugh_old', .3]]);
// 6 «Männer bleiben zu Hause»: en la puerta de casa, el padre (barriga y delantal, bebé en brazos) dice adiós; ella se va con el maletín
shot(5.83, 'R', null, L => { strasseS(L); const v = VAETER[2], X = STX;
  pose(v, X - 22.6, 2.4, 0, PI / 2 - .25, L, { ...WAVE(L.T), aLx: 1.2, aLe: 1.6, aLz: -.2 }, 'happy', { mouth: 'open_smile' }); wob(v, L.T); const b = BABIES[0], ry = v.root.rotation.y; pose(b, 0, 0, 0, 0, L, { aLx: 2.6, aRx: 2.6 }, 'joy', { mouth: 'open_smile' }); b.root.position.set(v.root.position.x + Math.sin(ry) * 1.6 + Math.cos(ry) * .9, 2.4 + 3.0, v.root.position.z + Math.cos(ry) * 1.6 - Math.sin(ry) * .9); b.root.rotation.y = ry;
  walk(DAMEN[1], L, X - 15, 1.5, PI * .92, 2.4, 1, { expr: 'happy', mouth: 'smile', pose: { aRx: .15 } }); attach(KOFFER, DAMEN[1].aR.hand, [0, -.25, .1], [0, 0, 0], 1); FACES.push(DAMEN[1]);
  cm([X - 9.5, 7.4, 9.5, X - 21.4, 6.2, .6, 46], [X - 10.5, 7.2, 8.5, X - 21.4, 6.2, .6, 46], L.k); SHC = V(X - 20, 0, 0); },
  [[.05, 'door_open', .6], [.2, 'steps', .4], [.4, 'baby_gasp', .4], [.7, 'birds', .3]]);
// 7 «kochen»: el padre da la vuelta a la tortita en la sartén (sube girando y cae)
shot(7.02, 'C', 'punch', L => { kuecheS(L); const v = VAETER[3], X = KX0 - 12.6, t = L.lt;
  pose(v, X, 0, -6, PI / 2, L, { aRx: 1.25 + (t > .1 && t < .25 ? .35 : 0), aRe: .5, aLx: .4, headX: -.1 - (t > .15 ? .25 : 0) }, 'happy', { mouth: 'open_smile' }); wob(v, L.T);
  show(PAN, X + 2.4, 6.3, -6, PI / 2); const pc = PAN.userData.pc; const u = clamp((t - .12) / .36); pc.position.y = .2 + 4 * 2.6 * u * (1 - u); pc.rotation.z = u * PI * 2;
  cm([KX0 - .5, 10.4, -1.2, X + 1.6, 7.6, -6, 46], [KX0 - 1.5, 10.2, -1.8, X + 1.6, 7.6, -6, 46], L.k); },
  [[.02, 'pan_sizzle', .7], [.14, 'whoosh_up', .5], [.46, 'plate_slide', .4]]);
// 8 «putzen»: el padre friega el suelo con la fregona, deja el suelo brillando (destellos)
shot(7.52, 'W', null, L => { kuecheS(L); noTable(); const v = VAETER[1], sw = Math.sin(L.T * 9);
  pose(v, KX0 + 2 + sw * .5, 0, 5, .85 + sw * .1, L, { aRx: .9 + sw * .3, aLx: .9 - sw * .3, aRe: .8, aLe: .8, aRz: -.3, aLz: -.3, lean: .2 }, 'happy', { mouth: 'smile' }); wob(v, L.T);
  show(MOP, 0, 0, 0, 0); MOP.position.copy(handW(v)).add(V(0, -5.4, .6)); MOP.rotation.set(.25, 0, sw * .3);
  for (let i = 0; i < 4; i++) badge3('q', '✦', V(KX0 + 3 + (i - 1.5) * 2.2, .6, 7 + (i % 2)), (L.lt - i * .1) * 4, .35);
  cm([KX0 + 12, 9, 12.5, KX0 + 2.6, 4.4, 5, 48], [KX0 + 11, 8.8, 13, KX0 + 2.6, 4.4, 5, 48], L.k); },
  [[.02, 'water_slosh', .5], [.2, 'brush', .6], [.4, 'sparkle', .6]]);
// 9 «und ziehen die Kinder groß»: en la plaza, tres padres con cochecitos; el del centro lanza a su bebé al aire y lo recoge; los bebés ríen
shot(8.02, 'Z', null, L => { stadt(L); const t = L.lt;
  [[VAETER[0], -7, 44, .3, 0], [VAETER[2], 7, 44, -.3, 2]].forEach(([v, x, z, ry, pi]) => { walk(v, L, x, z, ry + PI * 0, 1.2, pi, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5 } }); FACES.push(v); wob(v, L.T + pi);
    const pr = PRAMS[pi]; show(pr, 0, 0, 0, ry - PI / 2); pr.position.copy(v.root.position).add(V(Math.sin(ry) * 4.2, 0, Math.cos(ry) * 4.2)); });
  const v = VAETER[3]; const up = clamp((t - .15) / .7), yb = 4 * 3 * up * (1 - up); pose(v, 0, 0, 48, 0, L, { aLx: 2.6 - (up > 0 && up < 1 ? .3 : 0), aRx: 2.6 - (up > 0 && up < 1 ? .3 : 0), aLz: .1, aRz: .1, aLe: .3, aRe: .3, headX: -.25 }, 'joy', { mouth: 'open_smile' }); wob(v, L.T);
  const b = BABIES[1]; pose(b, 0, 0, 0, 0, L, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: .4, rLx: -.4 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); b.root.position.set(0, 7.4 + yb, 48.6); b.root.rotation.x = Math.sin(up * PI) * .4;
  crowdBox(L, -24, 24, 22, 30, 6, 9, { mode: 'walk', list: EXS }); cm([0, 4.6, 66, 0, 7.4, 46, 50], [0, 4.4, 64, 0, 7.4, 46, 50], L.k); SHC = V(0, 0, 46); },
  [[.05, 'wheels', .4], [.16, 'whoosh_up', .5], [.3, 'kids_laugh', .5], [.85, 'hug', .4]]);
// 10 «Und ja: Hier werden»: los cuatro padres embarazados caminan hacia la cámara, orgullosos, acariciándose la barriga
shot(9.2, 'I', null, L => { stadt(L, 'day', 'koenigin'); VAETER.slice(0, 3).forEach((v, i) => { walk(v, L, (i - 1) * 3.6, 36 + (i === 1 ? 1.2 : 0), 0, 2.2, i, { expr: 'happy', mouth: 'smile', pose: { ...BELLY, aRx: .7 + Math.sin(L.T * 6 + i) * .15 } }); FACES.push(v); wob(v, L.T + i, .04); });
  crowdBox(L, -26, 26, 8, 18, 6, 11, { mode: 'look', list: DAMEN, expr: 'happy' }); cm([0, 5.6, 58, 0, 4.8, 37, 50], [0, 5.4, 55, 0, 4.8, 37, 50], L.k, easeOut); SHC = V(0, 0, 38); },
  [[.05, 'steps', .5], [.4, 'hmm', .3], [.8, 'heartbeat', .4]]);
// 11 «Männer schwanger»: primer plano de un padre que se acaricia la barriga; la barriga da una patada (bote) y le salen corazones
shot(10.36, 'C', 'punch', L => { stadt(L); const v = VAETER[0]; pose(v, 0, 0, 40, 0, L, { ...BELLY, aRx: .6 + Math.sin(L.T * 5) * .12, headX: .15 }, 'joy', { mouth: 'open_smile', eyes: 'happy' });
  const kick = Math.max(0, Math.sin((L.lt - .35) * 14)) * (L.lt > .35 && L.lt < .6 ? 1 : 0); v.belly.scale.set(1 + kick * .1, 1 + kick * .06, 1 + kick * .16);
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(v).add(V((i - 1) * 1.6, 2 + i * .5, 0)), (L.lt - .3 - i * .12) * 4, .45);
  onBody(v, 11, 0, .05, 40, L.k, 9.5, null, 2.8); SHC = V(0, 0, 40); },
  [[.05, 'heartbeat', .6], [.38, 'boing_metal', .5], [.5, 'aah', .4]]);
// 12 «Nicht Frauen»: una mujer con su helado se ríe y niega con el dedo, se da palmaditas en la tripa plana
shot(11.22, 'S', null, L => { stadt(L); const d = DAMEN[3], t = L.lt;
  pose(d, 0, 0, 42, 0, L, { aRx: 1.9, aRz: -.25, aRe: 1.5 + Math.sin(L.T * 16) * .2, aLx: .6, aLz: -.3, aLe: 1.2, headY: Math.sin(L.T * 10) * .25 }, 'happy', { mouth: 'grin' });
  crowdBox(L, -18, 18, 20, 30, 5, 12, { mode: 'walk', list: EXS.slice(3) }); onBody(d, 12, .15, .06, 42, L.k, 10.5, -.1, 3); SHC = V(0, 0, 42); },
  [[.05, 'laugh_old', .3], [.3, 'tick', .5], [.5, 'tick', .5]]);
// 13 «Mein Vater war sogar schwanger»: Papa en la cocina con una barriga enorme, las dos manos encima; la barriga se mueve; acercamiento lento
shot(12.04, 'W', 'slow', L => { kuecheS(L); noTable(); pose(papa, KX0, 0, 4, 0, L, { ...BELLY, aRx: .62 + Math.sin(L.T * 4) * .1 }, 'happy', { mouth: 'smile' }); wob(papa, L.T, .05, 6);
  onBody(papa, 14, .2, .08, 44, L.k, 11, .05, 3); },
  [[.1, 'heartbeat', .5]]);
// 14 «Mit Drillingen»: el monitor de la ecografía: tres bebés; Papa al lado señala con la boca abierta; «3»
shot(13.36, 'F', 'punch', L => { kuecheS(L); noTable(); show(ECHO, KX0 + 2.0, 0, -1.8, -.2, .72); pose(papa, KX0 - 1.9, 0, -1, .35, L, { aRx: 1.5, aRz: -.4, aRe: .1, aLx: .7, aLz: -.3, aLe: 1.3 }, 'shock', { mouth: 'open_smile' }); wob(papa, L.T, .06, 12);
  for (let i = 0; i < 3; i++) badge3('gold', String(i + 1), V(KX0 + 2.0 + (i - 1) * 1.2, 9.6, -1.4), (L.lt - .1 - i * .15) * 5, .6);
  cm([KX0, 7, 13.4, KX0, 5.4, -1.2, 50], [KX0, 7, 12.6, KX0, 5.4, -1.2, 50], L.k); },
  [[.1, 'pling', .6], [.25, 'pling', .6], [.4, 'pling', .7], [.5, 'baby_gasp', .4]]);
// convertible: el Porsche sin techo ni cristal (para ver a Mama al volante)
PORSCHE.traverse(m => { if (m.isMesh && Math.abs(m.position.z + .8) < .05 && m.position.y > 2.5) m.visible = false; });
// a la mesa: yo me siento al fondo (z = -5.6, de cara a la cámara); Papa de pie a mi lado
const ICHSIT = (L, pz = {}, ry = 0) => { sit(ich, KX0 - 3.4, 2.9, -5.6, ry, L, pz); FACES.push(ich); };
const FOODON = (n = 6) => FOOD.forEach((f, i) => { if (i < n) show(f, KX0 + [.4, -1.2, 2.6, 4.4, 5.6, -5.8][i], 4.75, [-1.2, 2.2, 1.2, -1.6, 1.8, 2.4][i], 0, 1.1); });
// 15 «Jeden Morgen fuhr meine Mutter»: en la puerta de casa, Mama (traje burdeos, maletín) le da un beso a Papa y se va escalones abajo; los dos de tres cuartos
shot(14.18, 'G', null, L => { strasseS(L, 'dawn'); const X = STX, t = L.lt;
  pose(papa, X - 22.6, 2.4, -1.5, PI / 2 - .75, L, t < .5 ? { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2, aLz: -.2, aRz: -.2, lean: .1 } : WAVE(L.T), 'happy', { mouth: t < .5 ? 'o' : 'open_smile', eyes: t < .5 ? 'closed' : undefined }); wob(papa, L.T);
  const k = clamp((t - .5) / .5); put(mama, X - 20.4 + k * 2.2, 2.4 - k * 1.6, 1.3 + k * 1.4, t < .5 ? PI / 2 + .75 : PI / 2 - .1); 
  actuar(mama, 0, [[0, t < .5 ? { lean: .22, headX: .1, aRx: .2 } : { ...walkP(L.T, 3), aRx: .2 }]], { T: L.T }); cara(mama, L.T, { expr: 'happy', mouth: t < .5 ? 'o' : 'smile', eyes: t < .5 ? 'closed' : undefined }); FACES.push(mama);
  attach(KOFFER, mama.aR.hand, [0, -.25, .1], [0, 0, 0], 1); if (t > .2 && t < .6) badge3('heart', '', V(X - 21.4, 9, 0), (t - .2) * 5, .5);
  cm([X - 7.5, 6.8, .4, X - 21.2, 5.6, .2, 44], [X - 8.5, 6.6, .6, X - 21.2, 5.6, .2, 44], L.k); SHC = V(X - 20, 0, 0); },
  [[.25, 'hug', .5], [.55, 'steps', .5], [.8, 'birds', .3]]);
// 16 «mit ihrem Porsche ins Büro»: el Porsche plateado descapotable arranca y pasa; Mama al volante saluda; polvo
shot(15.28, 'W', null, L => { strasseS(L, 'dawn'); const X = STX, t = L.lt, z = -6 + 26 * t * t; show(PORSCHE, X + 4, 0, z, 0);
  sit(mama, X + 4 - 1.1, 1.9, z - .4, 0, L, { aRx: 1.1, aRe: 1, aLx: 2.6, aLz: .3 + Math.sin(L.T * 12) * .3, aLe: .4 }); cara(mama, L.T, { expr: 'joy', mouth: 'open_smile' }); FACES.push(mama);
  dust(V(X + 4, 0, z - 6), L.t0, L.T, 10, 1); cm([X - 8, 5.2, 16, X + 3, 3.2, z, 46], [X - 8.5, 5, 17, X + 3, 3.2, z, 46], L.k); SHC = V(X + 4, 0, z); },
  [[.02, 'ignite', .6], [.15, 'car', .8], [.6, 'car_pass', .6]]);
// 17 «während Papa mit dem Thermomix»: Papa (tres cuartos) pulsa el botón de la Thermomix; la pantalla pasa a START; la máquina vibra
shot(16.63, 'I', null, L => { kuecheS(L); noTable(); const t = L.lt, TX = KX0 - 13.4; show(TMX, TX, 6.4, -2, PI / 2 + .3, 1.1);
  TMX.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a2a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5aff9a'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t > .4 ? 'START' : '10:00', w / 2, h / 2 + 2); });
  TMX.position.y = 6.4 + (t > .45 ? Math.sin(L.T * 60) * .03 : 0); put(papa, KX0 - 11.4, 0, -3.8, .95); FACES.push(papa);
  const btn = TMX.localToWorld(V(.6, .66, 2.0)); if (t < .45) { reach(papa, btn.clone().add(V(0, .15, 0)), { aRx: .3, headX: .25, headY: .5, lean: .08 }, 'L', .4); } else actuar(papa, 0, [[0, { aLx: .3, aRx: 2.6, aRz: .3, aRe: .3 }]], { T: L.T });
  cara(papa, L.T, { expr: 'happy', mouth: t < .45 ? 'flat' : 'open_smile' }); wob(papa, L.T);
  cm([KX0 - 1.6, 8.4, 7.4, KX0 - 12, 6.4, -3, 50], [KX0 - 2.4, 8.2, 6.6, KX0 - 12, 6.4, -3, 50], L.k); },
  [[.4, 'button', .7], [.48, 'machine_hum', .6], [.6, 'power_on', .4]]);
// 18 «in zehn Minuten»: la pantalla de la Thermomix cuenta atrás a toda velocidad 10:00 → 0:00, vapor; «10 MIN»
shot(17.81, 'Z', 'punch', L => { kuecheS(L); const X = KX0 - 12.6, t = L.lt; show(TMX, X, 6.4, -4, PI / 2, 1.1); const s = Math.max(0, Math.round(600 * (1 - t)));
  TMX.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a2a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5aff9a'; c.font = `700 56px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, w / 2, h / 2 + 2); });
  TMX.position.y = 6.4 + Math.sin(L.T * 60) * .04; for (let i = 0; i < 8; i++) { const d = DUST[i], k = (L.T * .9 + i / 8) % 1; d.visible = true; d.position.set(X + Math.sin(i * 2) * .5, 11.2 + k * 4, -4 + Math.cos(i * 3) * .5); d.scale.setScalar(.6 + k * 1.2); d.material.opacity = .45 * (1 - k); }
  cm([X + 7.4, 9.4, -2.2, X + .5, 8.4, -4, 40], [X + 6.2, 9.2, -2.6, X + .5, 8.4, -4, 40], L.k); top('10 MIN', (t - .05) * 4, 'cyan', .17, 1); },
  [[.02, 'counter_fast', .7], [.3, 'steam', .5], [.6, 'clock_tick', .5]]);
// 19 «Frühstück für uns alle zauberte»: la mesa se llena por arte de magia (tortitas, huevos, zumo, cruasanes, leche, fruta, bizcocho); Papa la presenta abriendo los brazos
shot(18.51, 'F', null, L => { kuecheS(L); KU.LMP.visible = false; KU.CH.slice(0, 2).forEach(c => c.visible = false); const t = L.lt;
  const SP = [[-4.4, -1.6], [-1.6, 1.6], [1.2, -1.8], [3.8, 1.4], [5.4, -1.2], [-5.2, 1.6], [0, -.2]];
  FOOD.forEach((f, i) => { const k = clamp((t - i * .14) * 6); if (k <= 0) return; show(f, KX0 + SP[i][0], 4.75, SP[i][1], 0, spring(k) * 1.2); if (k < 1) badge3('q', '✦', V(KX0 + SP[i][0], 6.5, SP[i][1]), k * 3, .4); });
  pose(papa, KX0 + .6, 0, -8.2, 0, L, { aLx: 1.5, aRx: 1.5, aLz: .7, aRz: .7, aLe: .2, aRe: .2 }, 'joy', { mouth: 'open_smile' }); wob(papa, L.T);
  cm([KX0, 13.4, 11.8, KX0, 5.4, -3, 48], [KX0, 13, 11.2, KX0, 5.4, -3, 48], L.k); },
  [[.02, 'magic_hit', .5], [.1, 'pop', .5], [.24, 'pop', .5], [.38, 'pop', .5], [.52, 'pop', .5], [.66, 'pop', .5], [.8, 'pop', .5], [.94, 'sparkle', .5]]);
// 20 «Eines Tages fragte ich ihn»: yo, sentado al fondo de la mesa, levanto la mano para preguntar; Papa a mi lado me sirve zumo
shot(20.11, 'S', null, L => { kuecheS(L); KU.LMP.visible = false; KU.CH.slice(0, 2).forEach(c => c.visible = false); FOODON(); ICHSIT(L, { aRx: 2.3, aRz: .1, aRe: .5, aLx: 1.3, aLe: 1.2 }, .25); cara(ich, L.T, { expr: 'confused', mouth: 'flat' });
  pose(papa, KX0 + .6, 0, -7.4, -.35, L, { aRx: 1.3, aRe: .9, aLx: .5, headY: .5 }, 'warm', { mouth: 'smile' }); wob(papa, L.T);
  cm([KX0 - 1.4, 10.6, 5.6, KX0 - 1.4, 6.2, -6.4, 46], [KX0 - 1.6, 10.4, 4.8, KX0 - 1.4, 6.2, -6.4, 46], L.k); },
  [[.1, 'chair_roll', .4], [.4, 'pour', .5], [.8, 'cloth', .4]]);
// 21 «„Papa, warum darf ein Mann eigentlich»: yo de frente hablando, con un «?» que salta
shot(21.46, 'C', 'punch', L => { kuecheS(L); closeK(); ICHSIT(L, { aRx: 1.4, aRz: -.1, aRe: 1.2 + Math.sin(L.T * 7) * .2, aLx: 1.1, aLe: 1.3 }, 0); talk(ich, L.T, L.t0, L.t1, 'confused');
  badge3('q', '?', hp(ich).add(V(1.6, 2.2, 0)), (L.lt - .2) * 4, .8); onFace(ich, 6.2, .1, .6, 40, L.k, 5.4); },
  [[.2, 'pop', .5], [.6, 'hmm', .3]]);
// 22 «nicht Präsident werden?»: yo de pie en la silla, la cuchara de micrófono, «doy un discurso»; Papa se lleva las manos a la cara
shot(23.05, 'W', null, L => { kuecheS(L); closeK();
  pose(ich, KX0 - 3.4, 2.9, -5.6, .15, L, { ...FIST(L.T), aLx: 1.6, aLe: 1.6, aLz: -.3 }, 'joy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); attach(SPOON, ich.aL.hand, [0, -.25, .2], [-.8, 0, 0], .9);
  pose(papa, KX0 - .2, 0, -5.4, -.5, L, { aLx: 2.3, aRx: 2.3, aLz: -.3, aRz: -.3, aLe: 2.2, aRe: 2.2, headX: .1 }, 'shock', { mouth: 'grimace' }); wob(papa, L.T, .07, 14);
  cm([KX0 - 1.8, 8.8, 8, KX0 - 1.8, 7.4, -5.6, 48], [KX0 - 2, 8.6, 7.2, KX0 - 1.8, 7.4, -5.6, 48], L.k); },
  [[.05, 'chair_roll', .5], [.2, 'cheer', .25], [.6, 'gasp', .5]]);
// 23 «Sofort hielt er mir den Mund zu»: Papa me tapa la boca con la mano (golpe de zoom); los dos de tres cuartos
shot(24.2, 'C', 'punch', L => { kuecheS(L); closeK(); ICHSIT(L, { aLx: .6, aRx: .6, lean: -.1 }, .35); cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'flat' });
  put(papa, KX0 - 1.1, 0, -4.9, -1.3); const m = ich.head.localToWorld(V(0, .4, .9)); reach(papa, m, { lean: .12, aLx: .5, aLe: 1.1, headY: -.2 }, 'R', .2); const d = m.clone().sub(handW(papa)); d.y = 0; if (d.length() > 1.2) d.setLength(1.2); papa.root.position.add(d);
  cara(papa, L.T, { expr: 'worried', mouth: 'grimace' }); FACES.push(papa); wob(papa, L.T);
  cm([KX0 - .6, 7.6, 6.4, KX0 - 2.4, 5.8, -5.4, 44], [KX0 - .8, 7.4, 5.6, KX0 - 2.4, 5.8, -5.4, 44], L.k); },
  [[.02, 'slap', .7], [.1, 'gasp', .4]]);
// 24 «„Elias.»: Papa de cerca, serio, susurra mirando de reojo a la ventana
shot(25.48, 'R', null, L => { kuecheS(L); noTable(); pose(papa, KX0 - .5, 0, -2, -.2, L, { lean: .2, headX: .2, headY: Math.sin(L.T * 2) * .15, aRx: .9, aRe: 1.3 }, 'worried', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat', eyes: L.lt > .4 ? 'side_l' : 'worried' }); wob(papa, L.T);
  onFace(papa, 6.4, -.2, -.8, 40, L.k, 5.6); sweat(papa, L.T, 2); },
  [[.02, 'whisper', .5]]);
// 25 «Stell diese Frage nie wieder.»: Papa con el dedo en los labios («psst»), gotas de sudor; yo asiento con miedo
shot(26.31, 'Z', null, L => { kuecheS(L); closeK(); ICHSIT(L, { aLx: .6, aRx: .6, headX: Math.sin(L.T * 12) * .15 }, .35); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  pose(papa, KX0 + .4, 0, -6.4, -.55, L, { aRx: 2.25, aRz: -.75, aRe: 2.4, aLx: .5, lean: .15 }, 'worried', { mouth: 'o' }); wob(papa, L.T); sweat(papa, L.T, 2);
  cm([KX0 - 1.4, 7.8, 7.6, KX0 - 1.4, 5.8, -6, 46], [KX0 - 1.6, 7.6, 6.8, KX0 - 1.4, 5.8, -6, 46], L.k); },
  [[.1, 'whisper', .5], [.6, 'shiver', .4]]);
// 26 «Schon gar nicht draußen.»: fuera, la policía pasa por delante de casa y mira la ventana con sospecha
shot(27.87, 'S', null, L => { strasseS(L); const X = STX; walk(pol1, L, X - 13.2, -4, 0, 2.2, 1, { expr: 'sus', mouth: 'flat', pose: { headY: .7, aRx: .2 } }); FACES.push(pol1);
  crowdBox(L, X - 2, X + 8, -14, 6, 3, 14, { mode: 'walk', list: EXS.slice(8) }); onBody(pol1, 13, 1.0, .08, 44, L.k, 11.5, .85); SHC = V(X - 14, 0, 0); },
  [[.05, 'steps', .5], [.4, 'creepy_ting', .4]]);
// 27 «Ich verstand nicht, warum.»: yo, confundido, con signos de interrogación; acercamiento lento
shot(29.0, 'B', 'slow', L => { kuecheS(L); closeK(); ICHSIT(L, { aRx: 2.0, aRz: -.3, aRe: 2.2, headX: .1, headY: Math.sin(L.T * 1.4) * .2 }, 0); cara(ich, L.T, { expr: 'confused', mouth: 'flat' });
  for (let i = 0; i < 3; i++) badge3('q', '?', hp(ich).add(V((i - 1) * 1.8, 2.2 + (i % 2) * .6, 0)), (L.lt - i * .2) * 3, .55 + i * .1); onFace(ich, 7, .2, .4, 40, L.k, 5.8); },
  [[.1, 'hmm', .4]]);
// ---------- b: escuela, la carta dorada y «las mujeres eligen» (30,13 – 59,45 s) ----------
const FLAG = P_(new THREE.Group()); cyl(.1, .1, 8, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, FLAG, 0, 4, 0); { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2, 8, 1), new THREE.MeshStandardMaterial({ map: canvasTex(128, 84, (c, w, h) => { c.fillStyle = '#c81e2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(34, 56); for (let k = 0; k <= 4; k++) c.lineTo(34 + k * 15, 56 - (k % 2 ? 10 : 30)); c.lineTo(94, 56); c.closePath(); c.fill(); c.fillRect(34, 56, 60, 10); }), side: THREE.DoubleSide, roughness: .8 })); f.position.set(1.75, 6.8, 0); f.userData.noOutline = true; FLAG.add(f); FLAG.userData.f = f; }
const LAP = P_(laptop(scene)); const CAKE2 = P_(new THREE.Group()); cake(CAKE2, 0, 1.2); castSh(CAKE2);
const DIAPERS = Array.from({ length: 3 }, () => P_(windel(scene, 1)));
const BOTTLE = P_(new THREE.Group()); cyl(.3, .3, 1.2, mat(0xf4f8ff, { roughness: .1, transparent: true, opacity: .85 }), 12, BOTTLE, 0, .6, 0); cyl(.2, .12, .5, mat(0xffc0a0), 10, BOTTLE, 0, 1.45, 0);
const POSTBIKE = P_(new THREE.Group()); bike(POSTBIKE, 0xffcc1a, 1); castSh(POSTBIKE); { const bag = box(1.8, 1.4, 1.2, mat(0xffcc1a, { roughness: .6 }), .2, POSTBIKE, 0, 2.6, -2.4); }
const BRIEFE = Array.from({ length: 6 }, () => P_(goldBrief(scene, 1)));
const BRIEFO = P_(briefOffen(scene, 1));
const GLOBE2 = P_(sphere(1, new THREE.MeshStandardMaterial({ map: GLOBET, roughness: .4 }), scene, 0, 0, 0, 28, 18));
// alumnos sentados en los pupitres del aula: lista de [personaje, pupitre (0–8)], todos mirando a la pizarra (-z)
const DESKS = [[-11, -2], [0, -2], [11, -2], [-11, 6], [0, 6], [11, 6], [-11, 14], [0, 14], [11, 14]];
function sitzen(L, list, mode = 'neutral') { list.forEach(([c, d], i) => { const [x, z] = DESKS[d]; sit(c, KLX + x + (i % 2 ? .4 : -.4), 2.45, z + 2.8, PI, L, mode === 'laugh' ? { ...LAUGH(L.T + i), lLx: 1.5, rLx: 1.5 } : mode === 'clap' ? { aLx: 1.3, aRx: 1.3, aLz: -.2 - Math.sin(L.T * 14 + i) * .25, aRz: -.2 - Math.sin(L.T * 14 + i) * .25, aLe: 1.3, aRe: 1.3 } : mode === 'point' ? { aRx: 1.6, aRe: .1, aLx: LAUGH(L.T).aLx, aLe: 1.6 } : { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2 });
  if (mode === 'laugh' || mode === 'point') laughF(c, L.T + i); else if (mode === 'clap') cara(c, L.T + i, { expr: 'joy' }); else cara(c, L.T + i, { expr: 'neutral' }); }); }
const TISCH = P_(new THREE.Group()); box(6.4, .3, 3.6, mat(0xd8c8a0, { roughness: .6 }), .05, TISCH, 0, 2.75, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.25, 2.6, .25, mat(0x3a3a40, { metalness: .5 }), 0, TISCH, sx * 2.9, 1.3, sz * 1.5); castSh(TISCH);
const noDesks = () => KL.desks.forEach(d => d.visible = false);
RS.push(() => { KL.desks.forEach(d => d.visible = true); DUST.forEach(d => d.material.color.setHex(0xd8d0c4)); });

// 28 «In der Schule»: el colegio por fuera; los niños corren hacia la puerta; suena el timbre
shot(30.13, 'W', 'punch', L => { schuleS(L); [...MAED.slice(0, 4), ...JUNGS.slice(0, 4)].forEach((c, i) => { run(c, L, SCX + (i - 3.5) * 2.6, -4 + (i % 3) * 2.4, PI + (i - 3.5) * .05, 6, i, { expr: 'happy', mouth: 'open_smile' }); });
  cm([SCX, 7, 24, SCX, 9, -16, 50], [SCX, 6.6, 21, SCX, 9, -16, 50], L.k); SHC = V(SCX, 0, -8); },
  [[.02, 'bell_far', .6], [.1, 'kids_laugh', .4], [.2, 'run_cobble', .5]]);
// 29 «die Mädchen, wie man ein Land führt»: en el aula, una chica en el atril con la bandera y el globo; las demás aplauden a los lados; pizarra «FÜHREN»
shot(30.87, 'Z', null, L => { klasseS(L, 'maedchen'); noDesks(); show(ATRIL, KLX, 0, -8, 0, .75); show(FLAG, KLX + 2.8, 0, -11.4, -.3); FLAG.userData.f.rotation.y = Math.sin(L.T * 3) * .25;
  const g = MAED[0]; pose(g, KLX, 0, -9.8, 0, L, FIST(L.T), 'determined', { mouth: 'open_smile' }); show(GLOBE2, KLX - 2.6, 6.4, -11.4, L.T * 2, .9);
  [[MAED[1], -4.6, -11.6, .5], [MAED[3], 4.6, -11.6, -.5]].forEach(([c, x, z, ry], i) => { pose(c, KLX + x, 0, z, ry, L, { aLx: 1.3, aRx: 1.3, aLz: -.2 - Math.sin(L.T * 14 + i) * .25, aRz: -.2 - Math.sin(L.T * 14 + i) * .25, aLe: 1.3, aRe: 1.3 }, 'joy'); });
  cm([KLX, 7.4, 2.6, KLX, 6.4, -10, 46], [KLX, 7.2, 1.2, KLX, 6.4, -10, 46], L.k); },
  [[.05, 'applause', .5], [.3, 'cloth', .4], [.8, 'cheer', .3]]);
// 30 «Reden hält»: la chica de cerca habla al micro con gestos; ondas
shot(32.53, 'C', 'punch', L => { klasseS(L, 'maedchen'); noDesks(); show(ATRIL, KLX + 1.2, 0, -7.2, -.3, .7); const g = MAED[0]; pose(g, KLX, 0, -10.2, 0, L, { aRx: 1.5 + Math.sin(L.T * 8) * .3, aRz: .4, aRe: .6, aLx: .4, aLe: .6 }, 'happy', { mouth: Math.sin(L.T * 22) > 0 ? 'open_smile' : 'o' });
  for (let i = 0; i < 3; i++) { const k = (L.T * 1.6 + i / 3) % 1; badge3('q', ')', hp(g).add(V(1.4 + k * 2.2, .2, .8)), 1, .3 + k * .4); }
  onFace(g, 6.4, .5, -1.2, 40, L.k, 5.4); },
  [[.02, 'radio', .4], [.2, 'cheer', .2]]);
// 31 «und Milliarden verdient»: una chica en su pupitre con el portátil: la gráfica sube; billetes y monedas saltan; caja registradora
shot(33.17, 'F', null, L => { klasseS(L, 'maedchen'); const g = MAED[2], t = L.lt; noDesks();
  pose(g, KLX, 0, -6, 0, L, { aLx: .8, aRx: .8, aLe: .9, aRe: .9, aLz: -.15, aRz: -.15 }, t > .3 ? 'joy' : 'happy', { mouth: t > .3 ? 'open_smile' : 'smile' });
  show(LAP, 0, 0, 0, PI, 1.1); LAP.position.set(KLX, 2.9, -4.4); LAP.rotation.x = -1.0; LAP.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a1430'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3aff7a'; c.lineWidth = 8; c.beginPath(); const n = 12; for (let i = 0; i <= n * Math.min(1, t * 1.4); i++) { const x = 20 + i / n * (w - 40), y = h - 30 - (i / n) ** 2 * (h - 60) + Math.sin(i * 2) * 6; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.fillStyle = '#ffd23f'; c.font = `700 34px ${FONT}`; c.textAlign = 'left'; c.fillText('+1.000.000.000 €', 14, 38); });
  notesThrow(V(KLX, 6, -5), L.t0 + .3, L.T, 24, { seed: 8 }); coinBurst(V(KLX, 5.4, -5), L.t0 + .35, L.T, 10, 0, { vy: 10, spread: 4, y0: 0 });
  cm([KLX, 7.4, 5.6, KLX, 5.6, -6, 46], [KLX, 7.2, 4.4, KLX, 5.6, -6, 46], L.k); top('MILLIARDEN', (t - .3) * 4, 'gold', .14, .9); },
  [[.25, 'cash_reg', .9], [.3, 'money_rain', .7], [.35, 'coins', .6], [.05, 'keys', .4]]);
// 32 «Wir Jungs dagegen lernten»: el aula de los chicos (pizarra «WINDELN»): de pie tras los pupitres, cada uno con su muñeco-bebé, su tarta o sus pañales
shot(34.32, 'R', null, L => { klasseS(L, 'jungs'); sitzen(L, [[JUNGS[0], 1], [JUNGS[1], 4], [JUNGS[2], 7], [JUNGS[3], 0], [JUNGS[4], 2]]); JUNGS.slice(0, 5).forEach((c, i) => cara(c, L.T + i, { expr: i % 2 ? 'worried' : 'neutral', mouth: 'flat' }));
  [1, 7].forEach((d, i) => { const b = BABIES[i]; const [x, z] = DESKS[d]; pose(b, KLX + x, 3.95, z - .4, PI, L, { aLx: 2.4, aRx: 2.4, aLz: .4, aRz: .4 }, 'joy', { mouth: 'open_smile' }); });
  [4].forEach((d, i) => { const [x, z] = DESKS[d]; show(DIAPERS[i], KLX + x - .8, 4.1, z - .6, .3); show(CAKE2, KLX + x + 1, 3.95, z - .6, 0, .9); });
  cm([KLX + 1, 10.6, -13.6, KLX, 4.4, 4, 56], [KLX - 1, 10.4, -13.2, KLX, 4.4, 4, 56], L.k); },
  [[.05, 'baby_gasp', .4], [.4, 'chair_roll', .3], [.7, 'sigh', .4]]);
// 33 «Windeln wechseln»: un chico cambia el pañal al bebé: el pañal viejo sale volando, el nuevo se pone; el bebé ríe
shot(35.34, 'C', 'punch', L => { klasseS(L, 'jungs'); noDesks(); show(TISCH, KLX, 0, -2.6, 0); const j = JUNGS[1], t = L.lt;
  pose(j, KLX, 0, -5.0, 0, L, { aLx: 1.1 + Math.sin(L.T * 10) * .15, aRx: 1.1 - Math.sin(L.T * 10) * .15, aLe: .9, aRe: .9, lean: .1, headX: .15 }, t > .5 ? 'joy' : 'worried', { mouth: t > .5 ? 'open_smile' : 'grimace' });
  const b = BABIES[2]; put(b, KLX, 3.0, -2.6, 0); b.root.rotation.x = -PI / 2 + .3; actuar(b, 0, [[0, { lLx: 1.2 + Math.sin(L.T * 9) * .4, rLx: 1.2, lRx: 1.2 - Math.sin(L.T * 9) * .4, aLx: 2.2, aRx: 2.2 }]], { T: L.T }); cara(b, L.T, { expr: 'joy', mouth: 'open_smile', eyes: 'happy' }); b.blob.visible = false;
  const u = clamp((t - .1) / .6); show(DIAPERS[0], KLX + u * 4, 3.4 + 4 * 3 * u * (1 - u), -2.6 + u * 1, u * 9); show(DIAPERS[1], KLX, 3.1, -1.4, 0);
  cm([KLX, 7.6, 5.4, KLX, 5.6, -3.6, 46], [KLX, 7.4, 4.6, KLX, 5.6, -3.6, 46], L.k); },
  [[.1, 'whoosh', .5], [.3, 'baby_gasp', .4], [.55, 'kids_laugh', .4], [.7, 'tape', .5]]);
// 34 «Kuchen backen»: un chico saca la tarta y le estalla una nube de harina en la cara (sigue sonriendo)
shot(36.4, 'S', null, L => { klasseS(L, 'jungs'); noDesks(); const j = JUNGS[3], t = L.lt; pose(j, KLX, 0, -4, 0, L, { aLx: .9, aRx: .9, aLe: .9, aRe: .9, aLz: -.25, aRz: -.25 }, t > .25 ? 'joy' : 'happy', { mouth: 'open_smile', eyes: t > .25 ? 'happy' : undefined });
  show(CAKE2, 0, 0, 0, L.T * .4, .75); CAKE2.position.copy(handW(j)).lerp(handW(j, 'L'), .5).add(V(0, -.9, .8)); dust(V(KLX, 5, -3), L.t0 + .22, L.T, 18, .55); DUST.forEach(d => d.material.color.setHex(0xfaf8f0)); onBody(j, 12, .2, .1, 42, L.k, 10.5, .05, 3); },
  [[.2, 'pop', .5], [.24, 'soft_air', .7], [.5, 'kids_laugh', .3]]);
// 35 «und Familien versorgen»: otro chico da el biberón al bebé en brazos y lo mece
shot(37.16, 'I', null, L => { klasseS(L, 'jungs'); noDesks(); const j = JUNGS[4]; pose(j, KLX, 0, -4, 0, L, { aLx: .8, aLe: 1.4, aLz: -.4, aRx: 1.0, aRe: 1.3, aRz: -.4, headX: .25, lean: Math.sin(L.T * 3) * .05 }, 'warm', { mouth: 'smile' });
  const b = BABIES[3]; put(b, 0, 0, 0, 0); actuar(b, 0, [[0, { aLx: 1.6, aRx: 1.6, lLx: .6, lRx: .6 }]], { T: L.T }); cara(b, L.T, { expr: 'joy', mouth: 'o', eyes: 'happy' }); b.blob.visible = false;
  const hl = handW(j, 'L'); b.root.position.copy(hl).add(V(.6, -1.3, .9)); b.root.rotation.z = PI / 2 - .3 + Math.sin(L.T * 3) * .1; show(BOTTLE, 0, 0, 0, 0); BOTTLE.position.copy(handW(j)).add(V(0, .1, .3)); BOTTLE.rotation.z = 1.9;
  onBody(j, 11, -.15, .1, 42, L.k, 9.6, .05, 3); },
  [[.05, 'lullaby', .4], [.4, 'gulp', .4]]);
// 36 «Aber ich hatte einen ganz anderen»: yo, entre los chicos, aparto el muñeco y miro hacia arriba soñando; acercamiento lento
shot(38.21, 'G', 'slow', L => { klasseS(L, 'jungs'); noDesks(); show(TISCH, KLX, 0, -.6, 0); pose(ich, KLX, 0, -3.6, 0, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, aLx: .5, headX: -.35, headY: .2 }, 'happy', { mouth: 'smile', eyes: 'happy' }); const b = BABIES[0]; pose(b, KLX - 1.8, 2.9, -.6, -.6, L, { aLx: 2, aRx: 2 }, 'neutral');
  pose(JUNGS[0], KLX - 5.4, 0, -7.4, .4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }, 'neutral'); pose(JUNGS[2], KLX + 5.4, 0, -7.4, -.4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }, 'neutral');
  for (let i = 0; i < 5; i++) badge3('q', '✦', hp(ich).add(V(Math.sin(L.T * 2 + i * 1.3) * 2.4, 2 + (i % 3) * .8, 0)), 1, .3);
  cm([KLX, 6.6, 7, KLX, 5.2, -3.4, 46], [KLX, 6.4, 5, KLX, 5.2, -3.4, 46], L.k); },
  [[.1, 'musicbox2', .4]]);
// 37 «Traum.»: el sueño, de cerca: mis ojos brillan y aparece una corona dorada sobre mi cabeza
const CRSMALL = P_(crown(scene, .5));
shot(39.35, 'F', null, L => { klasseS(L, 'jungs'); noDesks(); pose(ich, KLX, 0, -3.4, 0, L, { headX: -.3, aLx: .5, aRx: .5 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); const k = clamp(L.lt * 2.5);
  show(CRSMALL, 0, 0, 0, L.T, .5 * spring(k)); CRSMALL.position.copy(hp(ich)).add(V(0, 1.55 * .9 + (1 - k) * 2, 0)); TINT = 'rgba(255,200,80,.12)';
  onFace(ich, 6.6, .2, 0, 40, L.k, 5.8); },
  [[.05, 'magic_hit', .5], [.2, 'choir', .5], [.5, 'sparkle', .5]]);
// 38 «Ich wollte Präsident werden»: el sueño: yo en el atril delante del palacio, banner «ELIAS FÜR PRÄSIDENT», confeti y gente aplaudiendo; luz dorada
shot(40.27, 'P', 'punch', L => { stadt(L, 'dusk', 'elias'); show(ATRIL, 0, 0, -30, 0, .8); show(BANNER2, 0, 13.4, -33.5, 0, .5); show(TISCH, 0, 0, -32, 0, 1); TISCH.scale.set(.5, .5, .5); pose(ich, 0, 1.5, -32, 0, L, FIST(L.T), 'joy', { mouth: 'open_smile' }); attach(CRSMALL, ich.head, [0, 1.48, 0], [0, 0, 0], 1);
  crowdBox(L, -16, -6, -24, -16, 4, 6, { mode: 'cheer', face: V(0, 3, -30), list: JUNGS.slice(10) }); crowdBox(L, 6, 16, -24, -16, 4, 7, { mode: 'cheer', face: V(0, 3, -30), list: JUNGS.slice(14) });
  confetti(V(0, 0, -26), L.t0, L.T, 60, 16); TINT = 'rgba(255,190,60,.1)'; cm([0, 8.8, -16.5, 0, 6.6, -32, 42], [0, 8.6, -19, 0, 6.6, -32, 42], L.k); SHC = V(0, 0, -28); },
  [[.02, 'cheer', .6], [.1, 'firework', .5], [.4, 'party_horn', .4]]);
// 39 «Als ich das meiner Lehrerin erzählte»: yo junto a la mesa de la profesora, se lo cuento; ella levanta la vista por encima de las gafas
shot(41.7, 'W', null, L => { klasseS(L, 'jungs'); noDesks(); const T0 = KLX - 8; put(lehrerin, T0, 0, -6.6, .6); actuar(lehrerin, 0, [[0, { aLx: .8, aRx: .9, aLe: 1.2, aRe: 1.1, headX: .15, headY: -.2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'sus', mouth: 'flat' }); FACES.push(lehrerin);
  pose(ich, T0 + 3.8, 0, -4.6, -1.0, L, { aRx: 1.3 + Math.sin(L.T * 6) * .2, aRz: .3, aRe: .7, aLx: .4 }, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' });
  cm([T0 + 4.4, 7.4, 8.6, T0 + 1.8, 5.2, -5.6, 46], [T0 + 4, 7.2, 7.4, T0 + 1.8, 5.2, -5.6, 46], L.k); },
  [[.1, 'steps', .3], [.6, 'pencil', .4]]);
// 40 «lachte die ganze Klasse»: toda la clase se ríe y me señala (desde mi punto de vista, junto a la pizarra)
shot(43.36, 'C', 'punch', L => { klasseS(L, 'jungs'); noDesks();
  [[MAED[0], -2.4, -6], [JUNGS[1], 2.4, -6], [MAED[1], -5.6, -3], [JUNGS[3], 0, -3], [MAED[2], 5.6, -3], [JUNGS[4], -3, 0], [JUNGS[5], 3, 0]].forEach(([c, x, z], i) => pose(c, KLX + x, 0, z, PI - x * .06, L, i % 2 ? { ...POINT, lean: -.1 + Math.sin(L.T * 14 + i) * .04, headX: -.15 } : LAUGH(L.T + i), 'joy', { mouth: Math.sin(L.T * 22 + i) > 0 ? 'laugh' : 'open_smile', eyes: 'happy' }));
  cm([KLX, 7, -13.6, KLX, 4.6, -2, 56], [KLX, 6.8, -13.2, KLX, 4.6, -2, 56], L.k); SHAKE = .25; },
  [[.02, 'kids_laugh', .8], [.3, 'laugh_m', .4]]);
// 41 «„Ein Junge als Präsident?»: la profesora se ríe a carcajadas, la mano en la tripa
shot(44.65, 'Z', null, L => { klasseS(L, 'jungs'); noDesks(); pose(lehrerin, KLX - 6, 0, -6.6, .2, L, { ...LAUGH(L.T), aLx: .8, aLz: -.3, aLe: 1.5 }, 'joy', { mouth: Math.sin(L.T * 22) > 0 ? 'laugh' : 'open_smile', eyes: 'happy' });
  onFace(lehrerin, 6.6, .1, -.4, 40, L.k, 5.6); },
  [[.05, 'laugh_old', .6]]);
// 42 «Das ist unmöglich."»: yo, triste, se me escapa una lágrima; la clase sigue riéndose detrás
shot(46.21, 'B', 'slow', L => { klasseS(L, 'jungs'); noDesks(); pose(ich, KLX, 0, -6, 0, L, { headX: .3, aLx: .2, aRx: .2, lean: .05 }, 'sad', { mouth: 'grimace' }); tears(ich, L.T);
  [[JUNGS[1], -4.2], [MAED[2], 4.2]].forEach(([c, x], i) => pose(c, KLX + x, 0, -10, -x * .1, L, LAUGH(L.T + i), 'joy', { mouth: 'laugh', eyes: 'happy' })); onFace(ich, 8, .4, .3, 42, L.k, 6.6); },
  [[.1, 'sad_tone', .5], [.3, 'kids_laugh', .3]]);
// 43 «Am selben Abend»: la calle al atardecer, farolas encendidas; la cartera llega en bici con la cartera llena de cartas doradas
shot(47.49, 'S', null, L => { strasseS(L, 'dusk'); const X = STX, z = -14 + L.lt * 9; show(POSTBIKE, X - 3, 0, z, 0); sit(post, X - 3, 3.2, z - .3, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .3, aRe: .3, lLx: 1.2 + Math.sin(L.T * 9) * .5, lRx: 1.2 - Math.sin(L.T * 9) * .5 }); cara(post, L.T, { expr: 'happy', mouth: 'smile' }); FACES.push(post);
  for (let i = 0; i < 3; i++) show(BRIEFE[i], X - 3 + (i - 1) * .4, 4.2 + i * .12, z - 2.6, 0, .6);
  cm([X + 3, 6, z + 13, X - 3, 4.6, z, 46], [X + 2.6, 5.8, z + 12, X - 3, 4.6, z, 46], L.k); SHC = V(X - 3, 0, z); },
  [[.05, 'wheels', .5], [.3, 'door_bell', .5], [.6, 'crickets', .3]]);
// 44 «bekam jeder Junge der Stadt»: tres chicos en la acera reciben cada uno una carta dorada que llega volando
shot(48.27, 'R', null, L => { strasseS(L, 'dusk'); const X = STX; [JUNGS[6], JUNGS[7], JUNGS[8]].forEach((c, i) => { const x = X - 12 + i * 0, z = -4 + i * 4; const k = clamp((L.lt - .15 - i * .15) * 3);
  pose(c, X - 13, 0, -4.5 + i * 4.5, PI / 2 + .55, L, k < 1 ? { aLx: 1.6, aRx: 1.6, aLe: .4, aRe: .4 } : { aLx: 2.4, aRx: 2.4, aLe: .4, aRe: .4, headX: -.1 }, k < 1 ? 'happy' : 'joy', { mouth: 'open_smile' });
  const h = handW(c).lerp(handW(c, 'L'), .5).add(V(0, .3, .4)); const s = V(X + 6, 6, -10); show(BRIEFE[i], 0, 0, 0, 0, .6); BRIEFE[i].position.copy(arc([s.x, s.y, s.z], [h.x, h.y, h.z], 2.5, easeOut(k))); BRIEFE[i].rotation.set(0, k < 1 ? k * 12 : PI / 2 + .55, 0); });
  cm([X - 1, 6.4, 7.5, X - 13, 5, 0, 48], [X - 1.5, 6.2, 6.5, X - 13, 5, 0, 48], L.k); SHC = V(X - 13, 0, 0); },
  [[.15, 'whoosh', .4], [.3, 'whoosh', .4], [.45, 'whoosh', .4], [.6, 'paper', .5]]);
// 45 «einen goldenen Brief vom Palast»: yo en la puerta de casa con la carta dorada brillando (sello de cera con corona)
shot(49.61, 'F', 'punch', L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.05, aRx: 1.05, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2 }, 'shock', { mouth: 'o' });
  show(BRIEFE[0], 0, 0, 0, PI / 2, 1.1); BRIEFE[0].position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.6, -.7, 0)); BRIEFE[0].rotation.x = -.15;
  for (let i = 0; i < 6; i++) badge3('q', '✦', BRIEFE[0].position.clone().add(V(0, Math.sin(L.T * 3 + i) * 1.4, Math.cos(L.T * 2 + i * 1.7) * 1.8)), 1, .3);
  lp(0, X - 19, 6, 0, 30, 0xffd890, 20); onBody(ich, 11, 0, .12, 42, L.k, 9.2, 0, 3.2); SHC = V(X - 21, 0, 0); },
  [[.02, 'ding_reveal', .6], [.1, 'sparkle', .6], [.4, 'paper', .4]]);
// 46 «„Morgen um neun Uhr»: la carta abierta de cerca: «PFLICHT! EHEFRAU-ZUTEILUNG · MORGEN 9:00 UHR»; mis ojos por encima
shot(51.31, 'I', null, L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, aLz: -.25, aRz: -.25, headX: .2 }, 'worried', { mouth: 'flat' });
  show(BRIEFO, 0, 0, 0, PI / 2, 1.5); BRIEFO.position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.7, 1.2, 0)); lp(0, X - 18, 7, 0, 30, 0xffe0b0, 18);
  const c = BRIEFO.position; cm([c.x + 8.2, c.y + .9, .6, c.x, c.y + .9, 0, 40], [c.x + 7.2, c.y + .9, .4, c.x, c.y + .9, 0, 40], L.k); SHC = V(X - 21, 0, 0); },
  [[.05, 'pages', .5], [.4, 'clock_tick', .5]]);
// 47 «wird jedem Jungen eine»: en la calle, otros chicos leen su carta y se quedan blancos; a uno se le cae
shot(52.44, 'G', null, L => { strasseS(L, 'dusk'); const X = STX; [JUNGS[6], JUNGS[7], JUNGS[8]].forEach((c, i) => { pose(c, X - 13 + (i - 1) * .5, 0, -4.5 + i * 4.5, PI / 2 + .55 - i * .15, L, i === 1 ? { aLx: .3, aRx: .3, aLz: .5, aRz: .5, headX: .1 } : { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, headX: .2 }, 'shock', { mouth: i % 2 ? 'o' : 'grimace' });
  show(BRIEFE[i], 0, 0, 0, PI / 2, .6); if (i === 1) { const u = clamp(L.lt * 2); BRIEFE[i].position.copy(c.root.position).add(V(1.4, 3.4 * (1 - u) + .1, 0)); BRIEFE[i].rotation.set(-u * PI / 2, PI / 2, u); } else BRIEFE[i].position.copy(handW(c)).lerp(handW(c, 'L'), .5).add(V(.4, .4, 0)); });
  cm([X - 1, 6.4, 7.5, X - 13, 5, 0, 48], [X - 2, 6.2, 6.5, X - 13, 5, 0, 48], L.k); SHC = V(X - 13, 0, 0); },
  [[.05, 'gasp', .5], [.3, 'paper', .4], [.5, 'sad_trombone', .3]]);
// 48 «Ehefrau zugeteilt."»: yo, de cerca, en shock: la carta tiembla; corazón que se rompe
shot(53.6, 'C', 'punch', L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.0, aRx: 1.0, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2, headX: -.1 + Math.sin(L.T * 30) * .03 }, 'shock', { mouth: 'grimace', eyes: 'wide' });
  show(BRIEFE[0], 0, 0, 0, PI / 2, 1); BRIEFE[0].position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.6, -.3 + Math.sin(L.T * 40) * .05, 0)); sweat(ich, L.T, 2);
  badge3('heart', '', hp(ich).add(V(0, 2.6, 0)), (L.lt - .2) * 4, .7); onFace(ich, 6, .1, 0, 40, L.k, 5.4); SHC = V(X - 21, 0, 0); },
  [[.02, 'impact', .5], [.3, 'glass_crack', .5], [.4, 'gasp', .4]]);
// 49 «Denn hier suchen sich»: en la plaza, chicos en fila; tres mujeres pasan por delante mirándolos como en una tienda
shot(54.83, 'W', null, L => { stadt(L); const row = JUNGS.slice(9, 15); row.forEach((c, i) => { pose(c, (i - 2.5) * 3.2, 0, 30, 0, L, { aLx: .2, aRx: .2, headY: Math.sin(L.T * 2 + i) * .2 }, 'worried', { mouth: 'flat' }); });
  DAMEN.slice(0, 3).forEach((d, i) => { walk(d, L, -9 + i * 3.4, 35, PI / 2, 2, i, { expr: 'sus', mouth: 'smile', pose: { headY: .9, aRx: .5, aRe: 1 } }); FACES.push(d); });
  cm([0, 6, 50, 0, 4.8, 32, 50], [-1, 5.8, 48, 0, 4.8, 32, 50], L.k); SHC = V(0, 0, 32); },
  [[.05, 'steps', .4], [.4, 'hmm', .4]]);
// 50 «die Frauen ihre Männer aus.»: una mujer señala a un chico y se lo lleva tirando de la corbata; él tropieza
shot(55.79, 'Z', null, L => { stadt(L); const t = L.lt, j = JUNGS[11], d = DAMEN[1]; const k = clamp((t - .35) / .6);
  pose(d, -1.6 - k * 4, 0, 34, t < .35 ? .3 : -PI / 2 - .4, L, t < .35 ? POINT : { aRx: 1.2, aRz: -.4, aRe: .2, ...walkP(L.T, 2) }, 'smug', { mouth: 'grin' });
  pose(j, 1.4 - k * 4, 0, 32.5, -PI / 2 + .9, L, t < .35 ? { aLx: .2, aRx: .2 } : { lean: .3, aLx: 1.4, aRx: 1.4, aLz: .5, aRz: .5, headX: .2, ...walkP(L.T, 4), lean: .3 }, 'shock', { mouth: 'o' });
  JUNGS.slice(12, 15).forEach((c, i) => pose(c, 4 + i * 3.2, 0, 30, 0, L, { aLx: .2, aRx: .2 }, 'worried', { mouth: 'flat' }));
  if (t < .5) badge3('heart', '', hp(j).add(V(0, 2.4, 0)), (t - .1) * 4, .5); cm([-1, 6, 47, -1.4, 5, 32, 48], [-3, 5.8, 46, -2.6, 5, 32, 48], L.k); SHC = V(0, 0, 32); },
  [[.1, 'whistle_inno', .4], [.4, 'cloth', .5], [.5, 'whoosh', .4]]);
// 51 «Und ein Mann darf niemals»: un hombre levanta la mano para protestar; la mujer se cruza de brazos y le fulmina con la mirada
shot(57.09, 'S', null, L => { stadt(L); const m = EXS[1], d = DAMEN[4];
  pose(m, 1.8, 0, 36, -.6, L, L.lt < .6 ? { aRx: 2.6, aRz: .2, aRe: .4, aLx: .3 } : { aRx: .8, aRe: .8, aLx: .3, headX: .25 }, L.lt < .6 ? 'determined' : 'worried', { mouth: L.lt < .6 ? 'open_smile' : 'flat' });
  pose(d, -1.8, 0, 36, .6, L, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, lean: -.05 }, 'angry', { mouth: 'flat' });
  cm([0, 6.4, 50, 0, 5.4, 36, 44], [0, 6.2, 48, 0, 5.4, 36, 44], L.k); SHC = V(0, 0, 36); },
  [[.1, 'hmm', .4], [.6, 'growl', .3]]);
// 52 «Nein sagen.»: «NEIN» rojo gigante tachado con un sello; el hombre se encoge
shot(58.62, 'C', 'punch', L => { stadt(L); const m = EXS[1]; pose(m, 0, 0, 36, 0, L, { crouch: .15, lean: .1, aLx: .6, aRx: .6, aLz: -.2, aRz: -.2, headX: .3 }, 'sad', { mouth: 'grimace' }); const k = clamp(L.lt * 4);
  badge('red', 'NEIN', W / 2, H * .15, k, 1, 1.3); if (L.lt > .25) FX2D.push(c => { c.save(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 28; c.lineCap = 'round'; const e = clamp((L.lt - .25) * 6); c.beginPath(); c.moveTo(W * .22, H * .1); c.lineTo(W * .22 + W * .56 * e, H * .1 + H * .1 * e); c.stroke(); c.restore(); });
  onBody(m, 12, 0, .1, 44, L.k, 10.5); SHC = V(0, 0, 36); },
  [[.02, 'stamp', .8], [.25, 'slam', .6], [.4, 'sad_trombone', .4]]);
// ---------- c: el palacio — elección, la reina, el «no», los guardias, Papa y la Polaroid (59,45 – 88,84 s) ----------
// filas de chicos a los dos lados de la alfombra: 3 columnas × 6 filas por lado; yo ocupo el hueco (-7.5, -30)
const SLOTS = []; for (const sd of [-1, 1]) for (let col = 0; col < 3; col++) for (let row = 0; row < 6; row++) SLOTS.push([sd * (7.5 + col * 3.6), -58 + row * 8 + (col % 2) * 1.2, sd]);
const ICHSLOT = [-7.5, -34];
// o.mode: 'stand' | 'gasp' | 'bow' | 'look' (miran a o.at) ; o.skip: lista de personajes que no se colocan (los uso en el plano)
function reihen(L, o = {}) { let n = 0; const used = new Set(o.skip || []); const mode = o.mode || 'stand';
  for (const [x, z, sd] of SLOTS) { if (Math.abs(x - ICHSLOT[0]) < .1 && Math.abs(z - ICHSLOT[1]) < 1.5) continue; let c = JUNGS[n++]; while (c && used.has(c)) c = JUNGS[n++]; if (!c) break; if (o.maxZ != null && z > o.maxZ) continue;
    const ry = -sd * (PI / 2 - (o.turn ?? .6)); const T = L.T + n * .37;
    if (mode === 'gasp') pose(c, TSX + x, 0, z, ry, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3, lean: -.06 }, 'shock', { mouth: 'o', eyes: 'wide' });
    else if (mode === 'bow') pose(c, TSX + x, 0, z, ry, L, { lean: .45, headX: .3, aLx: .3, aRx: .3 }, 'worried', { mouth: 'flat' });
    else if (mode === 'look') { const a = o.at || V(TSX, 0, -80); put(c, TSX + x, 0, z, ry); c.root.rotation.y = lerp(ry, Math.atan2(a.x - c.root.position.x, a.z - c.root.position.z), .5); actuar(c, 0, [[0, { aLx: .3, aRx: .3, headX: .05 }]], { T }); cara(c, T, { expr: o.expr || 'worried', mouth: o.mouth || 'flat' }); }
    else pose(c, TSX + x, 0, z, ry, L, { aLx: .25, aRx: .25, headY: Math.sin(T * .8) * .15 }, o.expr || 'neutral', { mouth: 'flat' }); } }
// guardias quietos: a los lados del estrado y a lo largo de las paredes
function wachenStand(L, n = 20, o = {}) { WACHEN.slice(0, n).forEach((w, i) => { const sd = i % 2 ? 1 : -1, k = i >> 1; const x = k < 3 ? sd * (6 + k * 3.2) : sd * 19.5, z = k < 3 ? -76 : -62 + (k - 3) * 12; const y = 0;
  pose(w, TSX + x, y, z, k < 3 ? 0 : -sd * PI / 2, L, { aRx: .35, aRe: .2, aLx: .1, headY: 0 }, 'neutral', { mouth: 'flat' }); }); }
function queenSit(L, ex = {}) { sit(queen, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9, ...ex }); FACES.push(queen); }
// marco de Polaroid sobre la imagen (mundo de la foto)
function polaFrame(c) { c.save(); c.fillStyle = '#fbfaf4'; const m = W * .07, b = H * .16; c.fillRect(0, 0, W, m); c.fillRect(0, 0, m, H); c.fillRect(W - m, 0, m, H); c.fillRect(0, H - b, W, b);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 6; c.strokeRect(m, m, W - 2 * m, H - m - b); c.fillStyle = '#4a4a5a'; c.font = `700 ${H * .03}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('König Elias I. — 1925', W / 2, H - b * .5); c.restore(); }
const POLA = P_(polaroid(scene, 1));
RS.push(() => { TS.DOORS.forEach(d => d.rotation.y = 0); });

// 53 «Am nächsten Morgen»: el palacio por la mañana; los chicos con traje suben la escalinata; pantalla «EHEFRAU-ZUTEILUNG 9:00»
shot(59.45, 'Z', 'punch', L => { stadt(L, 'dawn', 'zuteilung'); JUNGS.slice(0, 10).forEach((c, i) => { walk(c, L, (i % 5 - 2) * 3.4 - 2, -24 + Math.floor(i / 5) * 5, PI + .5, 2.2, i, { expr: 'worried', mouth: 'flat' }); });
  cm([17, 7, -26, -2, 9, -44, 50], [15, 6.8, -25, -2, 9, -44, 50], L.k); SHC = V(0, 0, -30); },
  [[.02, 'bell_big', .5], [.1, 'rooster', .3], [.3, 'steps', .5]]);
// 54 «standen fünfhundert Jungs»: la sala del trono desde arriba de las puertas: filas y filas de chicos a los lados de la alfombra; «500»
shot(60.21, 'W', null, L => { saal(L, { z: -30 }); reihen(L); put(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .6); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); queenSit(L); wachenStand(L);
  cm([TSX, 20, 34, TSX, 4, -40, 52], [TSX, 18, 30, TSX, 4, -40, 52], L.k); top('500', (L.lt - .15) * 4, 'gold', .16, 1.3); },
  [[.05, 'murmur', .5], [.2, 'pling', .5], [.6, 'steps_heavy', .3]]);
// 55 «im Königspalast»: grúa: desde las arañas de luz bajamos hacia el trono con la reina sentada; columnas y estandartes
shot(61.49, 'S', null, L => { saal(L, { z: -70 }); reihen(L, { mode: 'look' }); queenSit(L); cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); wachenStand(L);
  cm([TSX + 6, 30, -36, TSX, 22, -86, 50], [TSX + 2, 16, -52, TSX, 8, -86, 46], L.k); },
  [[.05, 'choir', .5], [.4, 'whoosh_down', .4]]);
// 56 «Eine Frau nach der anderen»: una dama camina por la alfombra, se para delante de un chico y le coge la mano
shot(62.55, 'R', null, L => { saal(L, { z: -40 }); const d = DAMEN[0], j = JUNGS[2], t = L.lt; reihen(L, { skip: [j] });
  const k = clamp(t / .5); put(d, TSX - 2.4 - k * 1.8, 0, -31 - k * 10, k < 1 ? PI + .15 : -PI / 2 + .55); actuar(d, 0, [[0, k < 1 ? walkP(L.T, 1) : { aLx: 1.2, aLz: -.3, aRx: .3 }]], { T: L.T }); cara(d, L.T, { expr: 'smug', mouth: 'smile' }); FACES.push(d);
  pose(j, TSX - 7.5, 0, -42.8, PI / 2 - .6, L, k < 1 ? { aLx: .2, aRx: .2 } : { aRx: 1.2, aRz: -.2 }, k < 1 ? 'worried' : 'shock', { mouth: 'o' });
  walk(DAMEN[2], L, TSX + 2.2, -6, PI, 2, 2, { expr: 'sus', mouth: 'smile', pose: { headY: .6 } });
  cm([TSX + 3.6, 7.2, -27, TSX - 5.4, 5, -41.5, 46], [TSX + 3, 7, -28.5, TSX - 5.4, 5, -41.5, 46], L.k); },
  [[.05, 'steps', .5], [.55, 'cloth', .5]]);
// 57 «wählte ihren Mann»: otra dama señala «¡DICH!» y el chico sale de la fila; corazón
shot(63.69, 'Z', null, L => { saal(L, { z: -40 }); const d = DAMEN[5], j = JUNGS[20], t = L.lt; reihen(L, { skip: [j] });
  pose(d, TSX + 2, 0, -36, -1.0, L, POINT, 'joy', { mouth: 'open_smile' }); const k = clamp((t - .3) * 2.5);
  walk(j, L, TSX + 7.5 - k * 3, -38 + k * 1, -PI / 2 + .6, 0, 4, { expr: 'shock', mouth: 'o' }); FACES.push(j); badge3('heart', '', hp(d).add(V(0, 2.6, 0)), (t - .15) * 4, .6); bubble(d, 'DICH!', (t - .1) * 4);
  cm([TSX - 2, 7.6, -22, TSX + 4.4, 5, -37, 46], [TSX - 1, 7.4, -24, TSX + 4.4, 5, -37, 46], L.k); },
  [[.1, 'shout_m', .3], [.3, 'pling', .5], [.5, 'steps', .4]]);
// 58 «Als ich dran war»: yo en la fila, tragando saliva, gotas de sudor; una dama pasa delante mirándome
shot(64.75, 'S', null, L => { saal(L, { z: -40 }); reihen(L, { maxZ: -30 }); pose(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .6, L, { aLx: .3, aRx: .3, headX: Math.sin(L.T * 8) * .05 }, 'worried', { mouth: 'grimace' }); sweat(ich, L.T, 2);
  onBody(ich, 12, -.1, .1, 44, L.k, 10.5, -.05, 3); },
  [[.1, 'gulp_nervous', .6], [.5, 'heartbeat', .5]]);
// 59 «wurde es plötzlich totenstill»: toda la sala se queda quieta mirando al trono; acercamiento lento por la alfombra
shot(65.81, 'B', 'slow', L => { saal(L, { z: -60 }); reihen(L, { mode: 'look', expr: 'worried', at: V(TSX, 0, -86) }); put(ich, TSX + ICHSLOT[0], 0, ICHSLOT[1], PI / 2 - .2); cara(ich, L.T, { expr: 'worried', mouth: 'flat' }); queenSit(L, { headY: -.3 }); cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); wachenStand(L);
  cm([TSX, 9, -4, TSX, 7, -86, 44], [TSX, 8.4, -20, TSX, 7, -86, 44], L.k); },
  [[.05, 'silence_tick', .5], [.6, 'heartbeat', .5]]);
// 60 «Die Königin selbst»: la reina se levanta del trono; la corona brilla
shot(67.47, 'F', 'punch', L => { saal(L, { z: -80 }); wachenStand(L); const k = easeInOut(clamp(L.lt / .5)); const seatY = sitY(queen, 3 + 3.6 * .9);
  put(queen, TSX, lerp(seatY, 3, k), -86.2 + k * 2.6, 0); actuar(queen, 0, [[0, { lLx: 1.5 * (1 - k), rLx: 1.5 * (1 - k), lRx: 1.5 * (1 - k), lLk: 1.5 * (1 - k), lRk: 1.5 * (1 - k), aRx: 1.2, aRe: .4, aLx: .4, headX: -.1 }]], { T: L.T, weight: false }); queen.blob.visible = k > .9; cara(queen, L.T, { expr: 'smug', mouth: 'smile' }); FACES.push(queen);
  for (let i = 0; i < 4; i++) badge3('q', '✦', hp(queen).add(V((i - 1.5) * .9, 1.9 + (i % 2) * .4, .5)), (L.lt - i * .08) * 4, .35);
  onBody(queen, 13, 0, .12, 44, L.k, 11.5, 0, 3); },
  [[.05, 'cloth', .6], [.2, 'sparkle', .6], [.4, 'choir', .4]]);
// 61 «kam direkt auf mich zu»: la reina baja por la alfombra hacia la cámara (mis ojos), los guardias detrás; los chicos hacen reverencia
shot(68.27, 'W', null, L => { saal(L, { z: -50 }); reihen(L, { mode: 'bow' }); const z = -70 + L.lt * 8; walk(queen, L, TSX, z, 0, 0, 0, { expr: 'smug', mouth: 'smile', pose: { aRx: .9, aRe: .5 } }); FACES.push(queen);
  WACHEN.slice(0, 4).forEach((w, i) => walk(w, L, TSX + (i % 2 ? 4 : -4), z - 5 - (i >> 1) * 4, 0, 0, i, { expr: 'determined', mouth: 'flat', pose: { aRx: .35, aRe: .2 } }));
  cm([TSX, 6.8, z + 14, TSX, 5.4, z - 2, 46], [TSX, 6.6, z + 12.4, TSX, 5.4, z - 2, 46], L.k); },
  [[.05, 'steps_heavy', .6], [.3, 'cloth', .4], [.6, 'murmur', .3]]);
// 62 «„Ich nehme Elias."»: la reina de cerca me señala con el cetro, sonrisa de suficiencia; corazones
shot(69.74, 'C', 'punch', L => { saal(L, { z: -40 }); pose(queen, TSX - 2.2, 0, -34, -1.25, L, { aRx: 1.5, aRz: .1, aRe: .1, aLx: .5, aLe: 1.2, aLz: -.3 }, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' });
  for (let i = 0; i < 2; i++) badge3('heart', '', hp(queen).add(V(-1 + i * 2, 2.4 + i * .4, 0)), (L.lt - .3 - i * .15) * 4, .5);
  onFace(queen, 7.2, .2, .8, 40, L.k, 6.2); },
  [[.05, 'impact_soft', .5], [.4, 'pling', .5]]);
// 63 «Alle hielten die Luft an.»: todos se llevan las manos a la boca; plano general
shot(70.98, 'G', null, L => { saal(L, { z: -40 }); reihen(L, { mode: 'gasp', turn: .9 }); DAMEN.slice(0, 4).forEach((d, i) => pose(d, TSX + (i - 1.5) * 3.2, 0, -48 - (i % 2) * 2, 0, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3 }, 'shock', { mouth: 'o' }));
  pose(queen, TSX + 1.8, 0, -36, -1.1, L, { aRx: .9, aRe: .5 }, 'smug', { mouth: 'smile' }); put(ich, TSX - 2.4, 0, -34, 1.2); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  cm([TSX, 9.4, -16, TSX, 4.6, -42, 52], [TSX, 9, -18, TSX, 4.6, -42, 52], L.k); },
  [[.02, 'gasp', .7], [.2, 'gasp_f', .5], [.5, 'silence_tick', .4]]);
// 64 «Ich sah ihr in die Augen und sagte:»: la reina y yo frente a frente (los dos de tres cuartos); yo, serio y decidido
shot(72.2, 'S', null, L => { saal(L, { z: -40 }); pose(queen, TSX + 2.3, 0, -34.8, -.9, L, { aRx: .9, aRe: .5, aLx: .3 }, 'smug', { mouth: 'smile' }); pose(ich, TSX - 2.3, 0, -34, .9, L, { aLx: .3, aRx: .3, headX: -.12 }, 'determined', { mouth: 'flat' });
  reihen(L, { mode: 'look', maxZ: -38, at: V(TSX, 0, -34) }); cm([TSX, 6.6, -20.5, TSX, 5.2, -34.4, 44], [TSX - .5, 6.4, -21.8, TSX, 5.2, -34.4, 44], L.k); },
  [[.1, 'tension_str', .5]]);
// 65 «„Ich will Sie nicht heiraten."»: yo de cerca, firme, niego con la cabeza y me cruzo de brazos; golpe de zoom
shot(73.84, 'C', 'punch', L => { saal(L, { z: -40 }); pose(ich, TSX - 2.3, 0, -34, .6, L, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headY: Math.sin(L.T * 10) * .3 }, 'determined', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' });
  onFace(ich, 6.4, .1, -.5, 40, L.k, 5.4); badge('red', 'NEIN!', W / 2, H * .14, (L.lt - .55) * 4, 1, 1.1); },
  [[.05, 'impact', .6], [.6, 'stamp', .6]]);
// 66 «Sofort umzingelten mich»: los guardias entran corriendo desde los lados con las lanzas
shot(75.23, 'R', null, L => { saal(L, { z: -40 }); put(ich, TSX, 0, -34, 0); actuar(ich, 0, [[0, { aLx: .6, aRx: .6, aLz: .4, aRz: .4, headY: Math.sin(L.T * 6) * .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(ich);
  WACHEN.slice(0, 10).forEach((w, i) => { const a = (i / 10) * PI * 2, r = lerp(16, 6.5, easeOut(clamp(L.lt * 1.3))); put(w, TSX + Math.sin(a) * r, Math.abs(Math.sin(L.T * 13 + i)) * .3, -34 + Math.cos(a) * r, a + PI); actuar(w, 0, [[0, { ...runP(L.T, i), aRx: 1.5, aRe: .3 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: 'o' }); });
  cm([TSX + 2, 17, -14, TSX, 3, -34, 50], [TSX + 1, 18, -16, TSX, 3, -34, 50], L.k); },
  [[.02, 'crowd_run', .7], [.2, 'chain_rattle', .4], [.5, 'metal_hit', .4]]);
// 67 «zwanzig Wachen.»: plano cenital girando: un anillo de 20 guardias con las lanzas apuntándome; «20»
shot(76.39, 'Z', 'punch', L => { saal(L, { z: -34 }); put(ich, TSX, 0, -34, 0); actuar(ich, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, aLe: .4, aRe: .4, headX: -.4 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(ich);
  WACHEN.forEach((w, i) => { const a = (i / 20) * PI * 2, r = 7.2; pose(w, TSX + Math.sin(a) * r, 0, -34 + Math.cos(a) * r, a + PI, L, { aRx: 1.55, aRe: .1, aLx: 1.2, aLe: .6, lean: .12 }, 'angry', { mouth: 'flat' }); w.speer.rotation.x = PI / 2 + .1; });
  const a = L.T * .5; cam([TSX + Math.sin(a) * 4, 26, -34 + Math.cos(a) * 4], [TSX, 0, -34], 50); camera.up.set(0, 1, 0); top('20', (L.lt - .1) * 4, 'red', .14, 1.4); },
  [[.02, 'metal_hit', .6], [.1, 'slam', .5], [.3, 'tension_str', .4]]);
// 68 «Denn noch nie hatte jemand»: la reina, furiosa, aprieta el cetro; tiembla de rabia
shot(77.28, 'C', null, L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { aRx: .9 + Math.sin(L.T * 30) * .05, aRe: 1.2, aLx: .6, aLe: 1.6, aLz: -.3, headX: .1 + Math.sin(L.T * 40) * .02 }, 'angry', { mouth: 'grimace' }); TINT = 'rgba(200,0,0,.06)';
  onFace(queen, 7, .2, 0, 40, L.k, 6.2); SHAKE = .3; },
  [[.05, 'growl', .4], [.3, 'tension_str', .5]]);
// 69 «die Königin abgewiesen.»: dos damas cuchichean escandalizadas; un chico se tapa la boca
shot(78.46, 'W', null, L => { saal(L, { z: -40 }); pose(DAMEN[1], TSX - 2, 0, -44, .7, L, { aRx: 2.2, aRz: -.3, aRe: 2.4, lean: .12, headY: .4 }, 'shock', { mouth: 'o' }); pose(DAMEN[3], TSX + 2, 0, -44, -.7, L, { aLx: 2.2, aLz: -.3, aLe: 2.3, aRx: 2.2, aRz: -.3, aRe: 2.3 }, 'shock', { mouth: 'grimace', eyes: 'wide' });
  reihen(L, { mode: 'gasp', maxZ: -42 }); cm([TSX, 7, -31, TSX, 5.2, -44, 44], [TSX + .8, 6.8, -32.5, TSX, 5.2, -44, 44], L.k); },
  [[.05, 'whisper', .5], [.4, 'gasp_f', .4]]);
// 70 «Plötzlich stürmte»: las puertas del palacio se abren de golpe; polvo y luz de la calle
shot(79.77, 'F', 'punch', L => { saal(L, { z: 30 }); const k = easeOut(clamp(L.lt / .3)); TS.DOORS.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * k * 1.6);
  dust(V(TSX, 0, 44), L.t0 + .05, L.T, 14, .7); reihen(L, { mode: 'look', at: V(TSX, 0, 46) });
  cm([TSX, 8, 12, TSX, 9, 46, 50], [TSX, 7.8, 14, TSX, 9, 46, 50], L.k); },
  [[.02, 'door_crash', .9], [.1, 'boom', .5], [.3, 'rubble', .4]]);
// 71 «mein Vater in den Palast»: Papa entra corriendo por la alfombra hacia la cámara, delantal al viento
shot(80.65, 'S', null, L => { saal(L, { z: 20 }); TS.DOORS.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * 1.6); const z = 40 - L.lt * 9; run(papa, L, TSX, z, PI, 0, 0, { expr: 'determined', mouth: 'open_smile' }); FACES.push(papa); wob(papa, L.T, .09, 13);
  reihen(L, { mode: 'look', at: V(TSX, 0, z) }); cm([TSX + 1, 6.8, z - 15, TSX, 5.2, z, 46], [TSX + .5, 6.6, z - 13.5, TSX, 5.2, z, 46], L.k); },
  [[.02, 'run_cobble', .6], [.3, 'shout_m', .3]]);
// 72 «Mit Drillingsbauch.»: Papa de cerca corriendo, la barriga rebota (boing)
shot(81.95, 'C', 'punch', L => { saal(L, { z: 20 }); const z = 30 - L.lt * 6; run(papa, L, TSX, z, PI, 0, 0, { expr: 'determined', mouth: 'grimace' }); FACES.push(papa); const b = Math.sin(L.T * 13); papa.belly.scale.set(1 + b * .12, 1 - b * .1, 1 + b * .08);
  onBody(papa, 11, 0, .05, 44, L.k, 9.6, null, 2.6); },
  [[.05, 'boing_metal', .6], [.4, 'boing_metal', .5], [.7, 'steps_run', .4]]);
// 73 «Er warf mir ein uraltes»: Papa lanza la Polaroid con todas sus fuerzas
shot(83.0, 'W', null, L => { saal(L, { z: -20 }); const t = L.lt; pose(papa, TSX, 0, -22, PI, L, t < .45 ? { aRx: 3.0, aRz: .3, aRe: 1.4, lean: -.12, aLx: .8 } : { aRx: 1.2, aRz: -.2, aRe: .1, lean: .2, aLx: .6 }, 'determined', { mouth: t < .45 ? 'grimace' : 'open_smile' }); wob(papa, L.T, .06, 12);
  if (t < .45) { show(POLA, 0, 0, 0, 0, .9); POLA.position.copy(handW(papa)); } else { const u = (t - .45) * 1.6; show(POLA, TSX, 7 + u * 2, -22 - u * 8, u * 14, .9); POLA.rotation.x = u * 9; }
  onBody(papa, 12, .55, .12, 44, L.k, 10.6, .45, 3); },
  [[.4, 'throw', .7], [.5, 'whoosh', .6]]);
// 74 «Polaroid zu.»: la Polaroid vuela girando por el aire y la atrapo con las dos manos
shot(84.14, 'R', null, L => { saal(L, { z: -34 }); const t = L.lt, k = clamp(t / .6); pose(ich, TSX, 0, -34, 0, L, k < 1 ? { aLx: 2.6, aRx: 2.6, aLz: .2, aRz: .2, aLe: .3, aRe: .3, headX: -.3 } : { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3 }, k < 1 ? 'shock' : 'happy', { mouth: 'o' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, .9); POLA.position.copy(V(TSX - 7, 4.5, -30).lerp(h.add(V(0, -.7, .7)), easeOut(k))); POLA.rotation.set(k < 1 ? t * 16 : 0, k < 1 ? t * 9 : 0, 0);
  onBody(ich, 12, .45, .14, 46, L.k, 10.6, .4, 3.4); },
  [[.05, 'whoosh_soft', .6], [.6, 'clack', .6], [.65, 'paper', .5]]);
// 75 «Die Farben waren noch perfekt.»: la Polaroid de cerca en mis manos: colores vivos; destellos
shot(85.04, 'I', null, L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3, headX: .25 }, 'shock', { mouth: 'o' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, 1.2); POLA.position.copy(h.add(V(0, .9, .55))); POLA.rotation.x = -.1;
  for (let i = 0; i < 5; i++) badge3('q', '✦', POLA.position.clone().add(V(Math.sin(i * 2.1) * 1.4, Math.cos(i * 1.7) * 1.6, .3)), (L.lt - i * .1) * 4, .3);
  const c = POLA.position; cm([c.x, c.y + .6, c.z + 5.6, c.x, c.y + .1, c.z, 40], [c.x, c.y + .4, c.z + 4.6, c.x, c.y + .1, c.z, 40], L.k); },
  [[.05, 'sparkle', .6], [.4, 'film_roll', .4]]);
// 76 «Darauf: ein Mann.»: el mundo de la foto (marco de Polaroid): un hombre con corona, de cerca
shot(86.53, 'F', 'punch', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9 }); cara(uropa, L.T * .2, { expr: 'smug', mouth: 'smile', noBlink: true }); FACES.push(uropa); WACHEN.forEach(w => w.root.visible = false);
  onFace(uropa, 7.4, .2, 0, 40, L.k, 6.6); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.02, 'film_roll', .6], [.2, 'click_set', .5]]);
// 77 «Auf dem Königsthron.»: la foto más abierta: el rey en el trono; acercamiento lento
shot(87.43, 'S', 'slow', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: .7, aLe: .9 }); cara(uropa, L.T * .2, { expr: 'smug', mouth: 'smile', noBlink: true }); FACES.push(uropa);
  cm([TSX, 10, -58, TSX, 9, -86, 44], [TSX, 9.6, -64, TSX, 8.6, -86, 44], L.k); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.05, 'choir', .5]]);
// ---------- d: el bisabuelo, «¡arrestadlo!», el palacio tiembla, el trono se desliza, la escalera secreta y lo de abajo (88,84 – 120,4 s) ----------
// piel de la reina: se puede poner pálida (kreidebleich)
const QSKIN = []; queen.root.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material.color.getHex() === 0xf6d6c0) QSKIN.push(m.material); });
const pale = k => QSKIN.forEach(m => m.color.setHex(0xf6d6c0).lerp(new THREE.Color(0xeef2f6), k));
RS.push(() => { pale(0); TS.SLAB.position.z = -85.25; TS.BACK.visible = true; TS.CHAND.forEach(c => c.rotation.set(0, 0, 0)); });
const slide = k => { TS.SLAB.position.z = -85.25 - 9.5 * k; TS.BACK.visible = k < .02; };
// polvo que cae del techo (temblor)
function staubFall(T0, T, x0, z0, n = 24, w = 30) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 11 + 5), t = (T - T0 - r() * .6); if (t < 0) return; d.visible = true; d.position.set(x0 + (r() - .5) * w, 38 - 9 * t * t, z0 + (r() - .5) * w); d.scale.setScalar(.35 + r() * .4); d.material.opacity = .55; }); }
const LOCH = (L) => { lp(2, TSX, -6, -96, 120, 0xff8a2a, 50); lp(3, TSX, 2, -84, 60, 0xffb060, 20); };

// 78 «Ich traute meinen Augen nicht.»: yo, de cerca, ojos como platos y boca abierta (golpe de zoom)
shot(88.84, 'C', 'punch', L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3, headX: -.05, lean: -.05 }, 'shock', { mouth: 'o', eyes: 'wide' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, 1.0); POLA.position.copy(h.add(V(0, -.4, .6))); POLA.rotation.x = -.4;
  onFace(ich, 5.8, .1, 0, 40, L.k, 5.0); },
  [[.02, 'impact', .5], [.1, 'gasp', .5], [.5, 'ding_reveal', .4]]);
// 79 «Der Mann sah genauso aus wie ich.»: sostengo la Polaroid junto a mi cara: la misma cara; «=»
shot(90.48, 'S', null, L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aRx: 2.25, aRz: .55, aRe: 1.9, aLx: .4, headY: -.15 }, 'shock', { mouth: 'o' });
  show(POLA, 0, 0, 0, 0, 1.25); const hp_ = hp(ich); POLA.position.copy(hp_).add(V(1.75, .7, .3)); POLA.rotation.y = -.1;
  badge3('big', '=', hp_.clone().add(V(1.15, .9, .8)), (L.lt - .3) * 4, .9); onFace(ich, 8.4, .1, .5, 40, L.k, 7.6); },
  [[.05, 'whoosh_soft', .4], [.35, 'pling', .6], [.6, 'gasp', .4]]);
// 80 «„Elias,»: Papa grita y señala la foto
shot(92.36, 'Z', 'punch', L => { saal(L, { z: -30 }); pose(papa, TSX + 2.4, 0, -29, -.6, L, { ...POINT, aRz: -.2, lean: -.05, headX: -.1 }, 'shout', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); wob(papa, L.T, .05, 10);
  pose(ich, TSX - 2.2, 0, -33, .7, L, { aLx: 1.4, aRx: 1.4, aLe: .5, aRe: .5 }, 'shock', { mouth: 'o' }); show(POLA, 0, 0, 0, .7, .9); POLA.position.copy(handW(ich).lerp(handW(ich, 'L'), .5).add(V(.2, .5, .4)));
  cm([TSX + .4, 7.2, -16.5, TSX + .2, 5.6, -31, 46], [TSX + .4, 7, -18, TSX + .2, 5.6, -31, 46], L.k); },
  [[.02, 'shout_m', .4]]);
// 81 «das ist dein Urgroßvater!"»: la foto cobra vida (marco de Polaroid): el rey me guiña el ojo y la corona brilla
shot(93.34, 'F', 'slow', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: 2.6, aLz: .2, aLe: .5 }); cara(uropa, L.T, { expr: 'happy', mouth: 'smile', eyes: L.lt > .4 && L.lt < .7 ? 'closed' : 'happy' }); FACES.push(uropa);
  for (let i = 0; i < 5; i++) badge3('q', '✦', hp(uropa).add(V((i - 2) * .9, 2.2 + (i % 2) * .5, .5)), (L.lt - i * .1) * 4, .35);
  onFace(uropa, 8, .2, 0, 40, L.k, 6.4); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.05, 'choir', .5], [.45, 'sparkle', .6]]);
// 82 «Die Königin schrie:»: la reina grita de cerca (temblor)
shot(94.56, 'C', 'punch', L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { ...SHOUT, aRx: 1.6, aRe: .2, aRz: .1 }, 'shout', { mouth: 'grimace' }); TINT = 'rgba(200,0,0,.05)'; onFace(queen, 6.6, .2, -.3, 40, L.k, 5.8); SHAKE = .5; },
  [[.02, 'shout_m', .4], [.05, 'braam_short', .5]]);
// 83 «„Wachen! Nehmt ihn fest!"»: la reina señala a Papa; los guardias corren hacia él
shot(95.67, 'W', null, L => { saal(L, { z: -30 }); pose(queen, TSX - 4.6, 0, -38, .6, L, { ...POINT, aRz: -.3 }, 'angry', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'grimace' });
  pose(papa, TSX + 3.4, 0, -24, -.6, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, lean: -.1 }, 'shock', { mouth: 'o' }); wob(papa, L.T);
  WACHEN.slice(0, 6).forEach((w, i) => { const a = -.9 + i * .1; run(w, L, TSX - 6 + i * 1.6, -46 + (i % 2) * 2.5, .55, 7, i, { expr: 'angry', mouth: 'o', pose: { aRx: 1.5, aRe: .3 } }); });
  cm([TSX - 1, 9, -12, TSX - .5, 4.6, -32, 50], [TSX - .5, 8.8, -13.5, TSX - .5, 4.6, -32, 50], L.k); },
  [[.02, 'crowd_run', .6], [.3, 'chain_rattle', .4]]);
// 84 «Doch bevor sie ihn packen konnten»: dos guardias se lanzan; Papa se agacha y ellos chocan entre sí y caen
shot(97.25, 'G', null, L => { saal(L, { z: -24 }); const t = L.lt, k = clamp(t / .55); pose(papa, TSX, 0, -24, 0, L, k < .6 ? { aLx: .6, aRx: .6 } : { crouch: .45, lean: .35, aLx: 2.4, aRx: 2.4, aLe: 1.6, aRe: 1.6, headX: .4 }, 'shock', { mouth: 'grimace' }); wob(papa, L.T, .07, 12);
  [[WACHEN[0], -1], [WACHEN[1], 1]].forEach(([w, sd], i) => { const x = TSX + sd * lerp(7, .9, k); const fall = clamp((t - .55) / .35); put(w, x + sd * fall * 1.2, 3.4 * k * (1 - k) * 2 * (1 - fall) + .1, -24, -sd * PI / 2); w.root.rotation.z = sd * (.6 * k + fall * .9); w.root.rotation.order = 'YXZ';
    actuar(w, 0, [[0, { aLx: 2.4, aRx: 2.4, aLe: .3, aRe: .3, lean: .6, lLx: -.6, lRx: .4 }]], { T: L.T }); cara(w, L.T, { expr: fall > 0 ? 'shock' : 'angry', mouth: 'o', eyes: fall > .3 ? 'closed' : undefined }); FACES.push(w); });
  if (t > .55) for (let i = 0; i < 3; i++) badge3('q', '✦', V(TSX + (i - 1) * .8, 7.2 + (i % 2) * .6, -24), (t - .55) * 4, .4);
  cm([TSX + 1.5, 6.6, -10.5, TSX, 4.6, -24, 48], [TSX + 1, 6.4, -11.5, TSX, 4.6, -24, 48], L.k); },
  [[.1, 'whoosh', .5], [.55, 'metal_hit', .7], [.58, 'thud', .6], [.7, 'laugh_m', .2]]);
// 85 «rief mein Vater: „Frauen haben diese Welt»: Papa, en contrapicado, puño en alto, grita
shot(98.64, 'Z', 'punch', L => { saal(L, { z: -24 }); pose(papa, TSX, 0, -24, 0, L, { ...FIST(L.T), aLx: .6, aLz: .3, lean: -.12, headX: -.15 }, 'shout', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); wob(papa, L.T, .05, 10);
  onBody(papa, 13, .15, -.12, 48, L.k, 11.5, .05, 3.6); },
  [[.02, 'shout_crowd', .3], [.4, 'braam_short', .4]]);
// 86 «nicht immer regiert!"»: la reina se queda con la boca abierta; las damas detrás también
shot(100.51, 'S', null, L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { aLx: .9, aRx: .3, aLe: 2.1, aLz: -.3, lean: -.06 }, 'shock', { mouth: 'o', eyes: 'wide' });
  DAMEN.slice(0, 3).forEach((d, i) => pose(d, TSX + (i - 1) * 3.4, 0, -44, (i - 1) * -.2, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3 }, 'shock', { mouth: 'o' }));
  cm([TSX, 7, -26.5, TSX, 5.4, -40, 44], [TSX, 6.8, -28, TSX, 5.4, -40, 44], L.k); },
  [[.05, 'gasp_f', .6], [.4, 'gasp', .4]]);
// 87 «Da fing der ganze Palast»: plano general: la sala tiembla, cae polvo del techo, la gente se tambalea
shot(101.75, 'R', null, L => { saal(L, { z: -40 }); reihen(L, { mode: 'gasp' }); TS.CHAND.forEach((c, i) => c.rotation.z = Math.sin(L.T * 9 + i) * .12); staubFall(L.t0, L.T, TSX, -40, 24, 34);
  cm([TSX, 18, 6, TSX, 5, -46, 52], [TSX, 17.4, 4, TSX, 5, -46, 52], L.k); SHAKE = 1; },
  [[.02, 'thunder_roll', .7], [.1, 'explosion', .3], [.3, 'glass_rattle', .5], [.5, 'murmur', .4]]);
// 88 «an zu beben.»: una lámpara de araña se balancea y cruje; los chicos caen al suelo
shot(102.55, 'C', null, L => { saal(L, { z: -30 }); const c0 = TS.CHAND[2]; TS.CHAND.forEach((c, i) => c.rotation.z = Math.sin(L.T * 7 + i) * .22); const t = L.lt;
  [JUNGS[3], JUNGS[9], JUNGS[14]].forEach((j, i) => { const f = clamp((t - i * .12) / .4); put(j, TSX + (i - 1) * 3.6, 0, -26 - i, (i - 1) * .4); j.root.rotation.order = 'YXZ'; j.root.rotation.x = -f * 1.35; j.root.position.y = f * .9;
    actuar(j, 0, [[0, { aLx: 2.6 * f, aRx: 2.6 * f, aLz: .5, aRz: .5, lLx: .6 * f }]], { T: L.T }); cara(j, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(j); });
  staubFall(L.t0 - .4, L.T, TSX, -28, 20, 16); cm([TSX + 2, 12, -12, TSX, 9, -28, 52], [TSX + 1, 11.4, -13, TSX, 8, -28, 52], L.k); SHAKE = .8; },
  [[.05, 'metal_creak', .6], [.3, 'thud', .5], [.45, 'thud', .5], [.6, 'rubble', .4]]);
// 89 «Der Königsthron rutschte»: el trono empieza a deslizarse hacia atrás con un chirrido de piedra; polvo
shot(103.85, 'F', null, L => { saal(L, { z: -80 }); const k = easeIn(clamp(L.lt / .94)) * .35; slide(k); wachenStand(L, 6);
  cm([TSX + 5, 11, -62, TSX, 6, -86, 46], [TSX + 4, 10.4, -64, TSX, 6, -86, 46], L.k); SHAKE = .4; },
  [[.02, 'stretch_creak', .7], [.2, 'rubble', .6], [.5, 'gears', .5]]);
// 90 «nach hinten.»: plano abierto: la losa del trono termina de deslizarse y deja un hueco negro; todos miran
shot(104.79, 'W', null, L => { saal(L, { z: -80 }); slide(.35 + easeOut(clamp(L.lt / .7)) * .65); reihen(L, { mode: 'look', at: V(TSX, 0, -84), maxZ: -40 }); LOCH(L);
  pose(queen, TSX - 6, 0, -66, .3, L, { aLx: 1.6, aRx: 1.6, aLe: 1.7, aRe: 1.7 }, 'shock', { mouth: 'o' }); pose(ich, TSX + 4, 0, -64, -.4, L, { aLx: .4, aRx: .4 }, 'shock', { mouth: 'o' });
  cm([TSX, 16, -44, TSX, 2, -82, 48], [TSX, 15.4, -46, TSX, 2, -82, 48], L.k); },
  [[.02, 'slam', .6], [.1, 'rubble', .5], [.5, 'creepy_ting', .4]]);
// 91 «Und darunter war eine geheime Treppe.»: miramos dentro del hueco: una escalera de piedra con antorchas que baja; luz cálida
shot(106.01, 'I', 'slow', L => { saal(L, { z: -84, h: .8 }); slide(1); LOCH(L); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1));
  cm([TSX, 13, -72, TSX, -4, -94, 46], [TSX, 11, -76, TSX, -6, -96, 46], L.k); },
  [[.05, 'fire_crackle', .6], [.3, 'wind', .4]]);
// 92 «Tief unter die Erde.»: la cámara baja por la escalera hacia la oscuridad
shot(107.79, 'P', null, L => { saal(L, { z: -84, h: .6 }); slide(1); LOCH(L); const k = easeIn(L.k); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1));
  cam([TSX, lerp(9, 1.5, k), lerp(-75, -84, k)], [TSX, lerp(-6, -17, k), lerp(-95, -110, k)], 52); DARK = .1 * k; },
  [[.02, 'whoosh_down', .6], [.2, 'drip', .5], [.6, 'hum_low', .5]]);
// 93 «Die Königin wurde kreidebleich.»: la cara de la reina se pone blanca; sudor
shot(109.06, 'B', 'slow', L => { saal(L, { z: -70 }); slide(1); pale(easeInOut(clamp(L.lt / .8))); pose(queen, TSX, 0, -66, 0, L, { aLx: .8, aRx: .8, aLe: 1.5, aRe: 1.5, aLz: -.3, aRz: -.3, headX: .05 }, 'shock', { mouth: 'grimace', eyes: 'wide' }); sweat(queen, L.T, 2);
  onFace(queen, 7, .2, 0, 40, L.k, 6); },
  [[.1, 'shiver', .5], [.4, 'heartbeat', .5]]);
// 94 «„Elias.»: la reina me agarra del brazo, suplicante
shot(110.89, 'Z', null, L => { saal(L, { z: -74 }); slide(1); pale(1); LOCH(L); pose(ich, TSX + 1.8, 3, -79.2, -.45, L, { aLx: .3, aRx: .3, headY: .5 }, 'determined', { mouth: 'flat' });
  put(queen, TSX - 2.2, 3, -77.2, .9); reach(queen, handW(ich, 'L').add(V(0, .3, 0)), { aRx: .6, aRe: .9, lean: .1 }, 'L', .3); cara(queen, L.T, { expr: 'worried', mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'o' }); FACES.push(queen);
  cm([TSX, 9.6, -64, TSX, 7.6, -78.4, 44], [TSX, 9.4, -65, TSX, 7.6, -78.4, 44], L.k); },
  [[.05, 'cloth', .5]]);
// 95 «Egal, was du tust.»: la reina, pálida, con las manos juntas, suplica
shot(111.6, 'S', null, L => { saal(L, { z: -74 }); slide(1); pale(1); pose(queen, TSX - 1.4, 3, -77.4, .25, L, { aLx: 1.5, aRx: 1.5, aLz: -.55, aRz: -.55, aLe: 1.4, aRe: 1.4, lean: .1, headX: .1 }, 'worried', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'o' }); sweat(queen, L.T, 2);
  onFace(queen, 7, .2, .3, 40, L.k, 6.2); },
  [[.05, 'whisper', .5]]);
// 96 «Geh da nicht runter."»: yo, al borde del hueco, miro hacia abajo; detrás, la reina niega con la cabeza
shot(112.98, 'R', null, L => { saal(L, { z: -80 }); slide(1); pale(1); LOCH(L); pose(ich, TSX + .4, 3, -80.4, 0, L, { headX: .45, aLx: .3, aRx: .3, lean: .12 }, 'determined', { mouth: 'flat' });
  pose(queen, TSX - 3.4, 3, -77, .5, L, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 1.2, aRe: 1.2, headY: Math.sin(L.T * 9) * .4 }, 'worried', { mouth: 'grimace' });
  cm([TSX + 1.2, 9.6, -66.5, TSX - .8, 6.2, -79.4, 44], [TSX + 1, 9.4, -67.5, TSX - .8, 6.2, -79.4, 44], L.k); },
  [[.1, 'heartbeat', .5], [.5, 'wind', .4]]);
// 97 «Also bin ich natürlich runtergegangen.»: sonrío de lado y bajo los escalones (cámara abajo, en la escalera, mirando hacia arriba)
shot(114.13, 'G', null, L => { saal(L, { z: -84, h: .6 }); slide(1); LOCH(L); const k = clamp(L.lt / 1.6); const st = k * 3.2;
  put(ich, TSX, 2.4 - 1.1 * st, -81.6 - 1.6 * st, PI); actuar(ich, 0, [[0, { ...walkP(L.T, 1), lean: .08 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', mouth: 'grin' }); FACES.push(ich); ich.root.rotation.y = PI;
  const p = ich.root.position; cam([TSX + .5, -3.6, -93], [p.x, p.y + 4.0, p.z], 54); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); },
  [[.05, 'steps', .6], [.5, 'drip', .4], [.9, 'creepy_ting', .3]]);
// 98 «Und was ich dort unten fand,»: el túnel de piedra con antorchas; camino hacia la cámara con cuidado
shot(115.77, 'B', null, L => { unten(L, { z: -14 }); const z = -6 - L.lt * 4.4; walk(ich, L, UWX, z, PI, 0, 0, { expr: 'worried', mouth: 'flat', pose: { aRx: .6, aRe: .6 } }); FACES.push(ich); ich.root.rotation.y = PI;
  UW.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); cm([UWX + .8, 6.4, z - 8.4, UWX, 4.6, z, 48], [UWX + .6, 6.2, z - 8, UWX, 4.6, z, 48], L.k); },
  [[.02, 'steps', .5], [.3, 'drip', .4], [.6, 'fire_crackle', .4]]);
// 99 «hat alles verändert,»: mi cara iluminada desde delante: boca abierta (golpe de zoom)
shot(117.13, 'F', 'punch', L => { unten(L, { z: -60 }); pose(ich, UWX, 0, -72, PI, L, { aLx: .5, aRx: .5, aLz: .3, aRz: .3, headX: -.25 }, 'shock', { mouth: 'o', eyes: 'wide' }); lp(2, UWX, 6, -80, 120, 0xffc060, 30);
  const h = hp(ich); cam([h.x + .3, h.y + .5, h.z - 6.4], [h.x, h.y + .2, h.z], 42); },
  [[.02, 'ding_reveal', .6], [.1, 'choir', .6]]);
// 100 «was ich über unsere Welt wusste.»: la cámara redonda: la estatua dorada gigante de un REY, retratos de reyes, coronas por el suelo; yo, pequeño, delante; alejamiento lento
shot(118.3, 'B', null, L => { unten(L, { z: -95 }); put(KSTAT, UWX, 4, -111, 0); actuar(KSTAT, 0, [[0, { aRx: 2.9, aRz: .1, aRe: .1, aLx: .4 }]], { T: 0 }); pose(ich, UWX, 0, -86, PI, L, { headX: -.5, aLx: .4, aRx: .4, aLz: .3, aRz: .3 }, 'shock', { mouth: 'o' }); ich.root.rotation.y = PI;
  UW.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); for (let i = 0; i < 6; i++) badge3('q', '✦', V(UWX + Math.sin(i * 1.3) * 6, 18 + Math.cos(i * 2) * 6, -110), (L.lt - i * .1) * 3, .35);
  cm([UWX + 1, 10, -66, UWX, 14, -105, 52], [UWX + 1.5, 11, -60, UWX, 14, -105, 52], L.k); DARK = clamp((L.T - (DUR - .8)) / .8) * .9; },
  [[.05, 'choir', .7], [.3, 'braam', .5], [1.2, 'hum_low', .5]]);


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
  clearFaces(); composer.render(); BLUR = 0; SHR = 70; SHC = null;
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
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.AUDIT = () => { const cs = [...new Set(FACES)].filter(c => c.root.visible); return { r: cs.map(c => { const [x, y, z] = proj(hp(c).add(V(0, .3, 0))); return [MAIN.includes(c) ? ['ich','papa','mama','queen','praes','pol1','pol2','milli','uropa','lehrerin','post'][MAIN.indexOf(c)] : 'ex', +(x / W).toFixed(2), +(y / H).toFixed(2), +z.toFixed(2)]; }) }; };
window.DBG = { THREE, applyPose, hp, ich, papa, queen, cam, renderer, composer, bloom, sun, grade, scene, camera, KR, TS };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «schwanger»: plaza de Kronstadt; Papa con la barriga de trillizos en el centro, feliz, corazones; dos padres embarazados más a los lados; mujeres señalando y riendo; círculo rojo en la barriga.
// 2 «Nein zur Königin»: sala del trono; yo en el centro, decidido, brazos cruzados; un semicírculo de guardias con lanzas apuntándome; la reina furiosa detrás con el cetro; círculo rojo en mí.
function coverWord(c, t, x, y, size, font, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, (o.maxW || W * .9) / tw); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 12; c.lineWidth = o.lw || 20; c.strokeStyle = o.stroke || '#000'; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size * .8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function redCircle(c, x, y, rx, ry) { c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (const [lw, col] of [[30, '#ffffff'], [20, '#ff1a1a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath();
    for (let i = 0; i <= 120; i++) { const a = -1.9 + i / 120 * (6.283 + .5), w = 1 + Math.sin(a * 3 + 1) * .03 + (i > 100 ? (i - 100) * .004 : 0); const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.restore(); }
function coverShot(build) { COVER = { cam() {} }; const s = { t0: 50, t1: 51, tr: null, zoom: null, fn: build, sfx: [] }; S.push(s); FX2D.length = 0; renderShot(S.length - 1, 50.5, null, 0); S.pop(); COVER = null;
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); }
function vign(c, k = .6) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx;
  if (v === 0) { let BC;
    coverShot(L => { stadt(L, 'day', 'koenigin'); DOF = 0; BLOOMMAX = .06; put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
      show(GLOBE, 0, 0, 0, .6, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
      pose(papa, 0, 0, 40, 0, L, { ...BELLY, aRx: .75, headX: -.12 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); papa.belly.scale.set(1.06, 1.02, 1.1);
      [[VAETER[0], -5.2, 37.6, .45], [VAETER[1], 5.2, 37.6, -.45]].forEach(([w, x, z, ry]) => pose(w, x, 0, z, ry, L, { ...BELLY, headX: -.05 }, 'happy', { mouth: 'smile' }));
      [[DAMEN[0], -8.6, 41.5, .9], [DAMEN[1], 8.6, 41.5, -.9]].forEach(([d, x, z, ry], i) => pose(d, x, 0, z, ry, L, { ...(i ? { aLx: 1.6, aLe: .1, aRx: 1.3, aRz: -.2, aRe: 2.2 } : POINT), lean: -.08 }, 'joy', { mouth: 'open_smile' }));
      for (let i = 0; i < 3; i++) badge3('heart', '', hp(papa).add(V((i - 1) * 1.8, 2.3 + (i % 2) * .6, 0)), 3, .5);
      crowdBox(L, -24, 24, 22, 30, 10, 3, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 3, 50), list: [...DAMEN.slice(2), ...EXS] });
      cam([0, 4.6, 55], [0, 6.4, 38], 50); SHC = V(0, 0, 40); BC = papa.belly.getWorldPosition(V(0, 0, 0)); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 430, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#2a0a1e' });
    coverWord(c, 'WERDEN MÄNNER', W / 2, 560, 112, 'Lucky', ['#ffffff', '#ffe0ec'], { lw: 24, stroke: '#2a0a1e', rot: -.02 });
    coverWord(c, 'SCHWANGER!', W / 2, 730, 168, 'Lucky', ['#ffd0e4', '#ff4a8a'], { lw: 32, stroke: '#3a0018', rot: -.02 });
    const [x, y] = proj(BC); redCircle(c, x, y, 150, 135); vign(c, .55); return; }
  let HC;
  coverShot(L => { saal(L, { z: -40 }); DOF = 0; const Z = -38;
    pose(ich, TSX, 0, Z + 4.5, 0, L, { aLx: .15, aRx: .15, aLz: -.12, aRz: .12, headX: -.08 }, 'determined', { mouth: 'flat', noBlink: true });
    pose(queen, TSX, 0, Z - 9.5, 0, L, { aRx: 1.5, aRz: .05, aRe: .1, aLx: .6, aLe: 1.6, aLz: -.3, headX: .08 }, 'angry', { mouth: 'grimace', noBlink: true }); queen.cetro && (queen.cetro.visible = true);
    WACHEN.slice(0, 12).forEach((w, i) => { const a = i < 6 ? PI * (.5 + i * .07) : PI * (1.5 - (i - 6) * .07), r = 6.6; pose(w, TSX + Math.sin(a) * r, 0, Z + Math.cos(a) * r, a + PI, L, { aRx: 1.55, aRe: .1, aLx: 1.2, aLe: .6, lean: .12 }, 'angry', { mouth: 'flat' }); if (w.speer) w.speer.rotation.x = PI / 2 + .1; });
    cam([TSX, 7.6, Z + 19], [TSX, 5, Z - 1], 50); BLOOMMAX = .08; SHC = V(TSX, 0, Z); HC = hp(ich); grade.uniforms.sat.value = 1.45; TINT = 'rgba(200,0,0,.05)'; });
  coverWord(c, 'ICH SAGTE', W / 2, 430, 120, 'Lucky', ['#ffffff', '#ffe8c0'], { lw: 24, stroke: '#2a0a00', rot: -.02 });
  coverWord(c, 'NEIN', W / 2, 620, 200, 'Lucky', ['#ff8a7a', '#e00000'], { lw: 36, stroke: '#2a0000', rot: -.03 });
  coverWord(c, 'ZUR KÖNIGIN', W / 2, 760, 118, 'Lucky', ['#ffe89a', '#ffb000'], { lw: 26, stroke: '#3a1a00', rot: -.02 });
  const [x, y] = proj(HC.clone().add(V(0, -.7, 0))); redCircle(c, x, y, 190, 330); vign(c, .55); };

