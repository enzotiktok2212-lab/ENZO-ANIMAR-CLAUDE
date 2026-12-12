// SPUREN — «In dieser Stadt leuchten nachts die Fußspuren von allen.» Azul humanos, verde animales, blanco muertos, rojo… mis padres (criaturas).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen, schild } from './ebwelt.js';
import { stadt, bad as badSet, glowM, flugTex } from './lwelt.js';
import { mondtal, kinderzimmer, schlafzimmer, kueche, wecker } from './swelt.js';
import { treppe } from './ksets.js';
import { flur } from './kwelt.js';
import { spurenSys, friedhof, rand, kiefernwald, kreatur, unKreatur, eyesRojos, handyLampe, regelZettel, wanduhr, glow, SPC } from './spwelt.js';
import { dackel } from './esets.js';
import { cat as katzeM } from './diam.js';
import { makeBenTag } from './svolk.js';
import { makeMama, makePapa } from './ebvolk.js';
import { makeJonas as makeJonasE } from './engvolk.js';
import { makeMann } from './lvolk.js';
import { makeExtra } from './ecast.js';
import { phoneProp } from './props.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 127.0, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of (window.__SPL || [])) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }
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
// STADT (x = 0, lwelt): calle a lo largo de x, z ∈ [-12, 12], aceras ±[12, 20], fachadas z = ±20; BÄCKEREI en x ≈ -234 (lado z = -20).
// MONDTAL (MX): calle de adoquín a lo largo de z entre x = MX ± 15, casas a x = MX ± 24 con puertas (DOORS); la casa de Mika = HOUSES[MIKAH].
// Interiores: Kinderzimmer (KZX), Schlafzimmer (SZX, no se usa de dentro), Treppe (TRX), Flur (FLX), Waschküche (WKX), Küche (KUX); Stadion (SDX), Saal (SAX).
const MX = 3000, KZX = 6000, TRX = 7600, FLX = 8400, KUX = 10000, FHX = 15000, RDX = 19000, KWX = 23000;
const ST = stadt(scene), MT = mondtal(scene); MT.g.position.x = MX;
ST.LAMPS.forEach(l => l.children.forEach(m => { if (m.geometry?.parameters?.height === 2.5) m.visible = false; })); ST.SPERRE.visible = false;
const KZ = kinderzimmer(scene, KZX), TR = treppe(scene, TRX), FL = flur(scene, FLX), KU = kueche(scene, KUX), FH = friedhof(scene, FHX), RD = rand(scene, RDX), KW = kiefernwald(scene, KWX);
const SP = spurenSys(scene); window.__SPL = SP.list;
console.log('sets', performance.now()|0);
const REGEN = regen(scene, 1800); REGEN.visible = false;
const SETS = { ST: ST.g, MT: MT.g, KZ: KZ.g, TR: TR, FL: FL.g, KU: KU.g, FH: FH.g, RD: RD.g, KW: KW.g };
for (const k in SETS) outline(SETS[k], OS);
// la casa de la familia: la 3.ª del lado izquierdo de Mondtal (puerta mirando a la calle, +x)
const HOMEH = 2, MH = MT.HOUSES[HOMEH], MD = MT.DOORS[HOMEH];
MH.children.forEach(o => { if (o.isGroup && Math.abs(o.position.z - 11.4) < .05) o.visible = false; });
const hW = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
{ const dz = hW(MD.pv).z; (MT.BINS || []).forEach(b => { if (Math.abs(hW(b).z - dz) < 10) b.visible = false; }); }
// ---------- reparto ----------
// Yo (20): Jonas de engvolk (sudadera turquesa con cordones). Yo de niño (5): el mismo, pequeño. Mama y Papa (ebvolk): ropa de calle (salen «a trabajar»).
const ich = makeJonasE(scene); ich.spec.scale = .88;
const kid = makeJonasE(scene); kid.spec.scale = .56;
const mama = makeMama(scene), papa = makePapa(scene);
kitFace(ich, 'hero'); kitFace(kid, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'mustache');
eyesRojos(mama); eyesRojos(papa);
const EX = Array.from({ length: 30 }, (_, i) => { const c = makeExtra(scene, i); kitFace(c, ['plain', 'hero', 'kid', 'girl', 'mustache', 'girl'][i % 6]); return c; });
const NB = Array.from({ length: 10 }, (_, i) => { const c = makeMann(scene, i + 3); kitFace(c, ['plain', 'hero', 'mustache'][i % 3]); return c; });
console.log('cast', performance.now()|0); const MAIN = [ich, kid, mama, papa];
const POOL = [...MAIN, ...EX, ...NB];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PHONE = P_(phoneProp(scene)); PHONE.scale.setScalar(1.3);
const HANDY = P_(handyLampe());
const CLOCK = P_(wanduhr());
const AUGEN = P_(new THREE.Group()); for (const x of [-.45, .45]) box(.5, .2, .1, glow(0xff1a10, 5), .02, AUGEN, x, 0, 0); AUGEN.children.forEach(m => m.userData.noOutline = true);
const WECK = P_(wecker(scene));
const ZETTEL = P_(regelZettel());
const DOGS = Array.from({ length: 3 }, (_, i) => { const d = P_(dackel(scene, 1)); return d; });
const CATS = Array.from({ length: 2 }, () => P_(katzeM(scene)));
const PLATES = Array.from({ length: 4 }, () => { const g = new THREE.Group(); cyl(1.1, 1, .12, mat(0xffffff, { roughness: .3 }), 20, g, 0, 0, 0); sphere(.5, mat(0xd8a040), g, -.2, .2, .1, 8, 6).scale.y = .5; sphere(.35, mat(0x3a8a3a), g, .4, .15, -.2, 8, 6).scale.y = .5; return P_(g); });
const CAR = P_(new THREE.Group()); { const body = mat(0x2a5ab8, { roughness: .3, metalness: .4 }); box(5, 1.6, 10, body, .4, CAR, 0, 1.4, 0); box(4.2, 1.4, 5, mat(0x1a2a3a, { roughness: .1, metalness: .6 }), .3, CAR, 0, 2.8, -.5); for (const [x, z] of [[-2.3, 3.2], [2.3, 3.2], [-2.3, -3.2], [2.3, -3.2]]) { const w = cyl(.9, .9, .6, mat(0x1a1a1a), 14, CAR, x, .9, z); w.rotation.z = PI / 2; } for (const x of [-1.6, 1.6]) box(1, .5, .1, glow(0xfff4d0, 3), .05, CAR, x, 1.6, 5.02); for (const x of [-1.8, 1.8]) box(1, .4, .1, glow(0xff2010, 2), .05, CAR, x, 1.7, -5.02); }
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .08, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;
const RINGS = Array.from({ length: 4 }, () => { const r = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .1, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffe080, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }))); r.userData.noOutline = true; return r; });
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xf4ecdc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const TILES = Array.from({ length: 8 }, () => P_(box(1.6, .3, 1.2, mat(0xb8402a, { roughness: .6 }), .05, null, 0, 0, 0)));
const HAT = P_(new THREE.Group()); { cyl(1.1, 1.1, 1.4, mat(0xffffff, { roughness: .8 }), 16, HAT, 0, .7, 0); sphere(1.3, mat(0xffffff, { roughness: .8 }), HAT, 0, 1.7, 0, 14, 10).scale.y = .6; }
const ZZZ = P_(new THREE.Group());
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.blob.scale.setScalar(1); c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  REGEN.visible = false; SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; for (const l of ST.LAMPS) l.userData.lamp.material.emissiveIntensity = .2; PHONE.userData.scr.material.emissiveIntensity = .75; HANDY.userData.sp.intensity = 0; HANDY.userData.cone.visible = false; for (const c of [mama, papa]) unKreatur(c); SP.clear();
  for (const h of MT.HOUSES) { h.position.y = 0; h.rotation.z = 0; } MD.pv.rotation.y = 0; FL.DOOR.rotation.y = 0; FL.doorL.intensity = 0;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.12); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .24; day(); }
const HIDDEN = [];
// oculta el mobiliario de la calle (farolas, postes, árboles) cerca de (x, z) en el lado de la cámara (z0..z1)
function clearNear(x, r, z0 = 8, z1 = 20) { for (const o of ST.g.children) { const p = o.position; if (Math.abs(p.x - x) < r && p.z > z0 && p.z < z1 && o.visible) { o.visible = false; HIDDEN.push(o); } } }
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
function strasse(L, t = 'day', o = {}) { use('ST'); sky_(t, o.fill); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = 3); }
// Mondtal de noche: farolas encendidas, ventanas con luz (o todas apagadas si o.dark)
function mondS(L, o = {}) { use('MT'); POST.push(() => { const c = camera.position, t = CAMT, dx = t.x - c.x, dz = t.z - c.z, L2 = dx * dx + dz * dz || 1; for (const l of MT.LAMPS) { const p = hW(l); const u = clamp(((p.x - c.x) * dx + (p.z - c.z) * dz) / L2); const d = Math.hypot(c.x + dx * u - p.x, c.z + dz * u - p.z); if ((d < 3.2 && u < 1) && l.visible) { l.visible = false; HIDDEN.push(l); } } }); night(o.fill ?? 26); scene.fog.density = .0016; MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = o.dark ? .05 : (i % 3 ? .1 : 1.4)); }
function kzS(L, o = {}) { use('KZ'); inside(.55, 18); FILL.color.setRGB(1, .82, .6); KZ.WN.p.material.map = KZ.WN.night; KZ.CLOCK.userData.set('1:00', '#ff4a3a'); lp(0, KZX + 22, 14, 2, 30, 0xffd890, 40); lp(1, KZX - 1, 8, -8, o.lamp ?? 18, 0xffc870, 20); lp(2, KZX + 4, 9, -9, 40, 0x8aa8ff, 30); }
function treppeS(L) { use('TR'); inside(.35, 10); }
function flurS(L, o = {}) { use('FL'); inside(o.h ?? .35, o.fill ?? 12); FL.doorL.intensity = o.door ?? 40; }
function kuecheS(L) { use('KU'); inside(.8, 30); }
function friedhofS(L, o = {}) { use('FH'); night(o.fill ?? 18); scene.fog.density = o.fog ?? .0042; scene.fog.color.setRGB(.08, .11, .2); FH.CAND.forEach((c, i) => c.scale.y = 1.4 + Math.sin(L.T * 9 + i) * .3); }
function randS(L, o = {}) { use('RD'); night(o.fill ?? 20); scene.fog.density = .0026; const f = Math.sin(L.T * 37) > .2 || Math.sin(L.T * 3.1) > .6; RD.TUBES.forEach((t, i) => t.visible = i !== 1 || f); RD.RED.visible = Math.sin(L.T * 6) > 0; }
function waldS(L, o = {}) { use('KW'); night(o.fill ?? 14); scene.fog.density = o.fog ?? .0055; scene.fog.color.setRGB(.05, .08, .16); hemi.intensity = .42; }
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
const KEY = /^(Stadt|leuchten|Fußspuren|Farbe|wirklich|Menschen|blaue|Spuren|Tiere|Hunde|Katzen|grüne|weiße|Nichts|gestorben|Angst|Rot|rote|Abendessen|fünf|Eltern|Regel|renn|niemals|Fünfzehn|Jahre|Nacht|ein|Uhr|Haus|Nachtschicht|Fabrik|Thema|warum|Haustür|Handy|Taschenlampe|Herz|Zwei|leuchtend|roten|Fußabdrücken|Wahrheit|Gassen|Tankstelle|Bahngleise|Kiefernwald|größer|Stimmen|Baumstamm|Mutter|Vater|Zeit|los|Körper|Arme|länger|Boden|Beine|riesig|Kreaturen|vier|langen|Ast|stehen|Licht|Mund|totenstill|atmete|Stimme|Schatz|sehen)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- ayudas de esta pieza (spuren) ----------
const SW = .3;   // altura de la acera (Stadt)
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// rastro detrás de un personaje que camina: de (pos − dir·len) hasta sus pies
function trailBehind(c, L, col = 'blau', o = {}) { const p = c.root.position, a = c.root.rotation.y, s = c.spec.scale || 1, len = o.len ?? 16;
  SP.trail([[p.x - Math.sin(a) * len, p.z - Math.cos(a) * len], [p.x - Math.sin(a) * .5 * s, p.z - Math.cos(a) * .5 * s]], { col, t: L.T, seed: (c.seed || 3) % 97, y: o.y ?? 0, stride: o.stride ?? 1.25 * s, side: .5 * s, s: .95 * s, kind: o.kind, fade: o.fade ?? true }); }
// caminante con rastro
function walker(c, L, x, z, ry, col = 'blau', o = {}) { walk(c, L, x, z, ry, o.sp ?? 2.4, o.i ?? 0, o); trailBehind(c, L, col, o); return c; }
// perro salchicha caminando (con rastro verde de patas)
function dog(d, L, x, z, ry, sp = 2.6, o = {}) { const dd = sp * L.lt; d.visible = true; d.position.set(x + Math.sin(ry) * dd, (o.y ?? 0) + Math.abs(Math.sin(L.T * 16)) * .08, z + Math.cos(ry) * dd); d.rotation.set(0, ry, 0); d.scale.setScalar(o.s ?? 1); d.userData.set(false, L.T);
  const p = d.position, len = o.len ?? 12; SP.trail([[p.x - Math.sin(ry) * len, p.z - Math.cos(ry) * len], [p.x - Math.sin(ry) * 1.6, p.z - Math.cos(ry) * 1.6]], { col: 'gruen', kind: 'paw', t: L.T, seed: 7, y: o.y ?? 0, stride: .8, side: .3, s: .9, fade: true }); return d; }
function katze(c, L, x, z, ry, sp = 2.2, o = {}) { const dd = sp * L.lt; c.visible = true; c.position.set(x + Math.sin(ry) * dd, (o.y ?? 0) + Math.abs(Math.sin(L.T * 14)) * .06, z + Math.cos(ry) * dd); c.rotation.set(0, ry, 0); c.scale.setScalar(o.s ?? 1); c.userData.tail.rotation.y = Math.sin(L.T * 4) * .4;
  if (o.trail !== false) { const p = c.position, len = o.len ?? 10; SP.trail([[p.x - Math.sin(ry) * len, p.z - Math.cos(ry) * len], [p.x - Math.sin(ry) * 1.2, p.z - Math.cos(ry) * 1.2]], { col: 'gruen', kind: 'paw', t: L.T, seed: 9, y: o.y ?? 0, stride: .75, side: .28, s: .8, fade: true }); } return c; }
// móvil con linterna en la mano derecha (brazo levantado hacia delante)
function handy(ch, on = 1) { attach(HANDY, ch.aR.hand, [0, -.45, .3], [-PI / 2, 0, 0], .9); HANDY.userData.sp.intensity = on * 260; HANDY.userData.cone.visible = on > 0; HANDY.userData.led.visible = on > 0; }
const HANDP = { aRx: 1.45, aRe: .25, aRz: .05 };
// luz de color sobre un rastro (para que el brillo tiña a los personajes y el suelo)
function glowAt(i, x, y, z, col = 'blau', k = 30, d = 22) { const c = SPC[col]; lp(i, x, y, z, k, new THREE.Color(c[0], c[1], c[2]).getHex(), d); }
// pop de una etiqueta en el mundo (sobre un punto 3D) con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
// recuerdo (sepia suave)
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// tumbado en la cama (cabeza hacia -z) y sentarse de golpe
function lie(ch, x, zP, top = 4.15, L = null, p = {}) { const s = ch.spec.scale || 1; put(ch, x, top + .55 * s, zP + 4.6 * s, 0); ch.root.rotation.x = -PI / 2; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12, ...p }]], { T: L ? L.T : 0, weight: false }); return ch; }
function sitUp(ch, x, zP, k, L, p = {}) { const s = ch.spec.scale || 1; lie(ch, x, zP, 4.15, L); const e = easeOut(clamp(k)); ch.root.rotation.x = -PI / 2 + e * PI / 2; ch.root.position.y = lerp(4.15 + .55 * s, sitY(ch, 3.9), e); ch.root.position.z = lerp(zP + 4.6 * s, zP + 1.4, e); if (e > .4) actuar(ch, L.lt, [[0, { lLx: 1.5 * e, lRx: 1.5 * e, ...p }]], { T: L.T, weight: false }); }
// criatura: k 0..1 (estirado), con pose de cuatro patas (brazos al suelo) y cabeza
function bestia(ch, L, x, z, ry, k, o = {}) { put(ch, x, 0, z, ry); const ka = o.ka ?? k, kl = o.kl ?? k; const hip = kreatur(ch, k, o.eyes ?? k, ka, kl); const w = Math.sin(L.T * (o.walk ?? 0) * 3);
  applyPose(ch, { hipY: hip, lean: ka * .85 + (o.lean ?? 0), aLx: ka * .55 + w * .25 * (o.walk ? 1 : 0), aRx: k * .55 - w * .25 * (o.walk ? 1 : 0), aLz: k * .25, aRz: k * .25, lLx: -k * .25 - w * .2, lRx: -k * .25 + w * .2, headX: -ka * .9 + (o.headX ?? 0), headY: o.headY ?? 0, ...(o.pose || {}) });
  cara(ch, L.T, { expr: k > .3 ? 'angry' : (o.expr || 'neutral'), eyes: k > .3 ? 'squint' : undefined, mouth: o.mouth ?? (k > .3 ? 'grimace' : undefined) }); ch.blob.scale.setScalar(1 + k * 2); return ch; }
// la casa de la familia (Mondtal): puerta y punto delante
const doorP = () => { const p = hW(MD.pv); return p; };
// anillos de sonido que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
// ---------- a: gancho y la regla de colores (0 – 23,8 s) ----------
// 1 «In dieser Stadt»: GANCHO. Mondtal de noche: la gente camina y deja huellas AZULES que brillan; un perro deja patas VERDES;
// en el centro yo caminando hacia cámara; golpe de zoom + zoom lento.
shot(0, 'Z', 'hook', L => { mondS(L); const X = MX;
  walker(ich, L, X + .5, -14, 0, 'blau', { sp: 2.6, len: 22, i: 0, expr: 'happy', mouth: 'smile' });
  walker(EX[0], L, X - 7, -26, .08, 'blau', { sp: 2.2, i: 1 }); walker(EX[3], L, X + 8, -2, PI - .05, 'blau', { sp: 2.3, i: 2, len: 20 });
  walker(NB[1], L, X - 9, 4, PI + .1, 'blau', { sp: 2, i: 3 }); walker(EX[5], L, X + 6, -40, .1, 'blau', { sp: 2.4, i: 4 });
  dog(DOGS[0], L, X + 4, -12, -.05, 2.6, { len: 16 });
  glowAt(0, X, 2, -12, 'blau', 40, 26); glowAt(1, X + 4, 1.5, -12, 'gruen', 18, 14);
  const p = ich.root.position; cm([X + 1.5, 15, p.z + 30, X, 3, p.z - 6, 52], [X + 1, 7, p.z + 16, X, 3.4, p.z - 2, 46], L.k); sh(V(X, 0, p.z - 6), 40); },
  [[0, 'whoosh_up', .5], [.1, 'night_amb', .5], [.3, 'footsteps', .5], [.6, 'sparkle', .4]]);
// 2 «leuchten nachts»: a ras de suelo: un pie pisa y la huella se enciende azul debajo; la cámara se desliza junto al rastro
shot(0.94, 'W', null, L => { mondS(L); const X = MX + 4; const c = walk(NB[2], L, X, -30, 0, 2.2, 0); trailBehind(c, L, 'blau', { len: 12 });
  const p = c.root.position; glowAt(0, p.x, .6, p.z, 'blau', 30, 12);
  cm([p.x + 5.5, 1.6, p.z + 9, p.x, 1.2, p.z - 3, 40], [p.x + 4.2, 1.4, p.z + 7.5, p.x, 1.1, p.z - 2.4, 38], L.k); sh(V(p.x, 0, p.z), 14); },
  [[.05, 'step_glow', .6], [.5, 'step_glow', .5], [.6, 'sparkle', .4]]);
// 3 «die Fußspuren von allen»: cenital sobre la plaza (Stadt): muchos rastros azules que se cruzan, gente caminando, un gato
shot(1.90, 'F', null, L => { strasse(L, 'night'); const X0 = 40;
  const ws = [[EX[1], -10, -6, PI / 2], [EX[2], 8, 4, -PI / 2], [EX[4], -2, 9, PI], [NB[0], 4, -9, 0], [EX[6], -14, 6, PI / 2 + .4], [NB[3], 14, -4, -PI / 2 - .3], [EX[7], 0, -2, .7]];
  ws.forEach(([c, x, z, ry], i) => walker(c, L, X0 + x, z, ry, 'blau', { i, len: 18, sp: 2.2 }));
  katze(CATS[0], L, X0 - 6, 10, PI - .6, 2.4, {});
  glowAt(0, X0, 3, 0, 'blau', 50, 30);
  cm([X0, 38, 8, X0, 0, 0, 46], [X0 + 2, 32, 5, X0, 0, -1, 44], L.k); sh(V(X0, 0, 0), 30); },
  [[0, 'crowd_steps', .5], [.4, 'sparkle', .4]]);
// 4 «allen. Aber ihre Farbe»: una madre y su hija caminan (azul, azul) y un gato cruza delante (verde)
shot(2.90, 'R', null, L => { mondS(L); const X = MX - 5; const m = walker(EX[9], L, X, -60, .3, 'blau', { i: 0, len: 12 }); const k = walk(EX[12], L, X + 2.2, -61, .3, 2.4, 2); k.root.scale.setScalar(.6); trailBehind(k, L, 'blau', { len: 12, stride: .8 });
  katze(CATS[1], L, X + 8, -54, -PI / 2 - .1, 2.6, { len: 10 });
  const p = m.root.position; glowAt(0, p.x + 2, 1, p.z, 'blau', 26, 14); glowAt(1, X + 6, 1, -54, 'gruen', 22, 12);
  cm([p.x + 9, 3.6, p.z + 16, p.x + 2.5, 1.8, p.z + 2, 44], [p.x + 8, 3.2, p.z + 14, p.x + 3, 1.8, p.z + 2, 42], L.k); sh(V(p.x, 0, p.z), 18); },
  [[0, 'footsteps', .5], [.5, 'meow', .5]]);
// 5 «verrät, was sie wirklich sind.»: me miro los pies: mis huellas azules; aparecen los cuatro colores
shot(4.31, 'I', null, L => { mondS(L); const X = MX; const c = pose(ich, X, 0, -90, PI * .9, L, { headX: .5, aLx: .2, aRx: .2 }, 'happy', { mouth: 'smile' });
  SP.trail([[X + 1, -104], [X, -90.6]], { col: 'blau', t: L.T, seed: 4, side: .5 * .88, s: .88, fade: true }); glowAt(0, X, 1, -93, 'blau', 12, 10);
  const h = hp(c); cm([h.x + 3, h.y + .6, h.z - 13, h.x, h.y - 2.2, h.z + 1, 44], [h.x + 2.4, h.y + .4, h.z - 11, h.x, h.y - 2, h.z + 1, 42], L.k); sh(V(X, 0, -90), 16);
  [['cyan', 'BLAU'], ['green', 'GRÜN'], ['big', 'WEISS'], ['red', 'ROT']].forEach(([k, t], i) => { if (L.lt > .15 + i * .22) badge(k, t, W * (.2 + i * .2), H * .15, (L.lt - .15 - i * .22) / .3, 1, .55); }); },
  [[.15, 'pop', .5], [.37, 'pop', .5], [.59, 'pop', .5], [.81, 'pop', .5]]);
// 6 «Menschen hinterlassen blaue Spuren,»: un señor cruza la calle; su rastro azul; MENSCH = BLAU
shot(6.11, 'S', null, L => { mondS(L); const X = MX; const c = walker(EX[1], L, X - 3, -136, .5, 'blau', { i: 3, len: 14, sp: 2.4, expr: 'happy', mouth: 'smile' });
  const p = c.root.position; glowAt(0, p.x - 2, 1.2, p.z - 3, 'blau', 34, 16);
  cm([p.x + 6, 3.8, p.z + 11, p.x - .6, 2.6, p.z - 1, 42], [p.x + 5, 3.4, p.z + 9.5, p.x - .6, 2.6, p.z - 1, 40], L.k); sh(V(p.x, 0, p.z), 18);
  badge('cyan', 'MENSCH = BLAU', W / 2, H * .18, (L.lt - .3) / .3, 1, .8); },
  [[.1, 'footsteps', .5], [.3, 'pop', .5]]);
// 7 «egal wohin sie gehen.»: vista alta: rastros azules por todas partes; un coche pasa
shot(7.29, 'W', null, L => { mondS(L); const X = MX; const z0 = -150;
  walker(EX[10], L, X - 4, z0 + 6, -PI / 2 - .2, 'blau', { i: 0, len: 10 }); walker(EX[11], L, X + 6, z0 - 6, PI + .2, 'blau', { i: 1, len: 14 }); walker(NB[5], L, X - 8, z0 - 12, .4, 'blau', { i: 2, len: 12 });
  walker(EX[13], L, X + 2, z0 + 2, PI / 2, 'blau', { i: 3, len: 10 }); SP.trail([[X - 2, z0 - 20], [X - 6, z0 - 22], [X - 14, z0 - 20]], { col: 'blau', t: L.T, seed: 22 });
  SP.trail([[X + 10, z0 + 8], [X + 6, z0], [X + 12, z0 - 10], [X + 15, z0 - 12]], { col: 'blau', t: L.T, seed: 23 });
  show(CAR, X + 7, 0, z0 + 30 - L.lt * 22, PI); glowAt(0, X, 4, z0, 'blau', 40, 30);
  cm([X + 10, 26, z0 + 22, X, 0, z0 - 4, 46], [X + 6, 22, z0 + 18, X, 0, z0 - 6, 44], L.k); sh(V(X, 0, z0), 30); },
  [[0, 'footsteps', .4], [.2, 'car_pass', .5]]);
// 8 «Tiere, wie Hunde»: un salchicha tira de la correa y deja patitas VERDES; TIER = GRÜN
shot(9.13, 'Z', null, L => { mondS(L); const X = MX + 3; const d = dog(DOGS[1], L, X, -200, .1, 2.8, { len: 14 }); walker(EX[14], L, X - 1.8, -205, .1, 'blau', { i: 1, sp: 2.8, len: 14 });
  const p = d.position; glowAt(0, p.x, 1, p.z - 1, 'gruen', 34, 12);
  cm([p.x - 3, 4.2, p.z + 13, p.x - .8, 1.8, p.z - 1, 42], [p.x - 2.2, 3.6, p.z + 11, p.x - .8, 1.8, p.z - 1, 40], L.k); sh(V(p.x, 0, p.z), 16);
  badge('green', 'TIER = GRÜN', W / 2, H * .18, (L.lt - .2) / .3, 1, .8); },
  [[.1, 'dog_bark', .5], [.2, 'pop', .5]]);
// 9 «und Katzen, hinterlassen grüne.»: un gato salta de un muro y camina: patitas verdes que se encienden
shot(10.17, 'R', null, L => { mondS(L); const X = MX - 12; const c = CATS[0]; const j = clamp(L.lt / .35);
  katze(c, L, X, -228, PI / 2 + .3, 0, { y: j < 1 ? lerp(2.6, 0, easeIn(j)) + Math.sin(j * PI) * 1.2 : 0, trail: false }); if (j >= 1) { c.position.x += Math.sin(PI / 2 + .3) * 2.2 * (L.lt - .35); c.position.z += Math.cos(PI / 2 + .3) * 2.2 * (L.lt - .35); SP.trail([[X - .5, -228.4], [c.position.x - .9, c.position.z - .3]], { col: 'gruen', kind: 'paw', t: L.T, stride: .75, side: .28, s: .8, seed: 5 }); }
  glowAt(0, X + 1, 1, -228, 'gruen', 30, 12);
  cm([X + 3, 2.4, -220, X + 1, 1.2, -228, 42], [X + 4, 2, -221.5, X + 1.6, 1, -228, 40], L.k); sh(V(X, 0, -228), 14); },
  [[0, 'meow', .5], [.35, 'land_soft', .5], [.5, 'sparkle', .4]]);
// 10 «Und manchmal tauchen sogar»: el cementerio en la niebla; un rastro blanco avanza solo por el camino
shot(11.69, 'F', null, L => { friedhofS(L); const X = FHX;
  SP.trail([[X + 1, 30], [X + .5, 18 - L.k * 8]], { col: 'weiss', t: L.T, seed: 31, reveal: L.k, fade: true, hk: 1.4 });
  glowAt(0, X, 2, 18, 'weiss', 30, 20);
  cm([X - 3, 9, 52, X, 3, 6, 46], [X - 2, 6.5, 44, X, 2.6, 6, 44], L.k); sh(V(X, 0, 10), 40); },
  [[0, 'wind_soft', .5], [.3, 'owl', .5]]);
// 11 «weiße Spuren aus dem Nichts auf.»: entre las tumbas, huellas BLANCAS aparecen una a una… sin nadie que las pise
shot(12.93, 'I', null, L => { friedhofS(L, { fog: .005 }); const X = FHX;
  SP.trail([[X - 12, -6], [X - 3, -14], [X + .5, -18]], { col: 'weiss', t: L.T, seed: 32, reveal: .15 + L.k * .85, hk: 1.4 });
  glowAt(0, X - 5, 1.5, -12, 'weiss', 30, 16);
  cm([X - 2, 4.5, 4, X - 6, 1, -12, 42], [X - 3, 3.6, 0, X - 6, .8, -12, 40], L.k); sh(V(X - 5, 0, -12), 20); },
  [[.1, 'ghost_whoosh', .5], [.3, 'step_glow', .4], [.6, 'step_glow', .4], [.9, 'step_glow', .4]]);
// 12 «Die gehören Menschen, die schon vor Jahren»: una lápida antigua con fechas; el rastro blanco sale de la tumba
shot(14.84, 'W', null, L => { friedhofS(L); const p = hW(FH.GR[9]);
  SP.trail([[p.x, p.z + 3], [p.x + 3, p.z + 12], [p.x + 2, p.z + 18]], { col: 'weiss', t: L.T, seed: 33, reveal: L.k * 1.3, hk: 1.3 });
  glowAt(0, p.x + 1, 1.2, p.z + 6, 'weiss', 30, 14);
  pop3('tag', '1931 – 1987', p.clone().add(V(0, 5.6, 0)), L, .2, .9);
  cm([p.x + 5, 3.4, p.z + 12, p.x, 2.2, p.z, 40], [p.x + 3.6, 3, p.z + 9.5, p.x, 2.2, p.z, 38], L.k); sh(p, 18); },
  [[0, 'wind_soft', .4], [.2, 'creepy_ting', .5]]);
// 13 «Jahren gestorben sind.»: las velas parpadean; el rastro blanco sube hacia la capilla; TOT = WEISS
shot(16.22, 'S', null, L => { friedhofS(L); const X = FHX;
  SP.trail([[X, 10], [X - .5, -30], [X, -58]], { col: 'weiss', t: L.T, seed: 34, fade: true });
  glowAt(0, X, 2, -10, 'weiss', 34, 26);
  cm([X + 6, 5, 22, X, 6, -50, 46], [X + 2, 9, 16, X, 8, -50, 44], L.k); sh(V(X, 0, -20), 40);
  badge('big', 'TOT = WEISS', W / 2, H * .18, (L.lt - .2) / .3, 1, .8); },
  [[0, 'bell_far', .5], [.2, 'pop', .5]]);
// 14 «Aber es gibt eine Farbe,»: la plaza de noche, la gente camina tranquila… y de golpe todos se paran
shot(17.51, 'R', null, L => { strasse(L, 'night'); const X0 = 120; const stop = L.lt > .8;
  clearNear(X0, 22, -14, 20); const ws = [[EX[15], -2.5, -1, .5], [EX[16], 2.8, -4, -.6], [NB[6], 0, 3, 0], [EX[17], 3.2, -10, -.3], [EX[18], -3.4, -9, .4]];
  ws.forEach(([c, x, z, ry], i) => { if (!stop) walker(c, L, X0 + x, z, ry, 'blau', { i, len: 10 }); else { pose(c, X0 + x + Math.sin(ry) * 1.9, 0, z + Math.cos(ry) * 1.9, ry + .6, L, { headY: -.5, aLx: .3, aRx: .3 }, 'worried'); trailBehind(c, L, 'blau', { len: 10 }); } });
  glowAt(0, X0, 2, 4, 'blau', 34, 20);
  cm([X0 + 5, 8, 17, X0 + 1, 2.6, -2, 48], [X0 + 5.5, 7, 15, X0 + 1, 2.6, -2, 46], L.k); sh(V(X0, 0, -2), 24); },
  [[0, 'city_night', .4], [.8, 'record_scratch', .5]]);
// 15 «vor der jeder in dieser Stadt Angst hat.»: la gente retrocede asustada de la boca de un callejón (zoom lento)
shot(18.89, 'C', 'slow', L => { strasse(L, 'night'); const X0 = 200; DARK = .1;
  clearNear(X0, 30, -14, 20); const L_ = [EX[19], EX[20], NB[7], EX[21], NB[8]]; L_.forEach((c, i) => { const z = -6 + i * 3, x = X0 + (i % 2) * 2.4; pose(c, x + L.k * 2, 0, z, -PI / 2 + (i - 2) * .15, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 }, 'shock', { mouth: i % 2 ? 'o' : 'grimace' }); });
  sweat(L_[2], L.T, 2); glowAt(0, X0 - 16, 1, 0, 'rot', 26, 22);
  cm([X0 + 16, 4.4, 1, X0, 3.4, 0, 46], [X0 + 12, 4.2, 1, X0, 3.4, 0, 44], L.k); sh(V(X0, 0, 0), 22); },
  [[0, 'gasp', .5], [.3, 'murmur', .4]]);
// 16 «Rot.»: el callejón: una línea de huellas ROJAS que se pierde en la oscuridad; golpe de zoom
shot(20.94, 'F', 'punch', L => { strasse(L, 'night'); const X0 = 260; DARK = .18; TINT = 'rgba(80,0,0,.12)';
  clearNear(X0, 60, -20, 20); SP.trail([[X0 + 6, 0], [X0 - 10, .5], [X0 - 40, -.4]], { col: 'rot', t: L.T, seed: 41, hk: 1.4, stride: 1.4 });
  glowAt(0, X0, 1, 0, 'rot', 50, 26); glowAt(1, X0 - 24, 1, 0, 'rot', 30, 20);
  cm([X0 + 14, 2.4, 1, X0 - 12, .6, 0, 42], [X0 + 11, 2.2, 1, X0 - 14, .6, 0, 40], L.k); sh(V(X0, 0, 0), 22); },
  [[0, 'hit_deep', .7], [.1, 'heartbeat', .5]]);
// 17 «Niemand weiß genau,»: dos vecinos en la esquina se encogen de hombros y se miran
shot(21.57, 'W', null, L => { mondS(L); const X = MX + 8; pose(NB[9], X - 1.6, 0, -250, .8, L, [[0, 'idle'], [.1, 'shrug', { dur: .5 }]], 'confused', { mouth: 'flat' }); pose(EX[22], X + 1.6, 0, -250, -.8, L, [[0, 'idle'], [.25, 'shrug', { dur: .5 }]], 'worried', { mouth: 'o' });
  badge('q', '?', W * .35, H * .22, (L.lt - .2) / .3, 1, .7); badge('q', '?', W * .65, H * .24, (L.lt - .35) / .3, 1, .6);
  cm([X, 4.6, -236, X, 3.2, -250, 42], [X + 1, 4.2, -239, X, 3.2, -250, 40], L.k); sh(V(X, 0, -250), 16); },
  [[.1, 'hmm', .5], [.3, 'pop', .4]]);
// 18 «wer rote Spuren hinterlässt.»: el rastro rojo sube por el callejón hasta dos ojos rojos al fondo… que se apagan (zoom lento)
shot(22.49, 'I', 'slow', L => { strasse(L, 'night'); const X0 = 260; DARK = .22; TINT = 'rgba(60,0,0,.14)';
  clearNear(X0, 60, -20, 20); SP.trail([[X0 + 4, -.5], [X0 - 14, .4], [X0 - 34, 0]], { col: 'rot', t: L.T, seed: 42, hk: 1.3, s: u => 1 + u * .6, stride: 1.6 });
  if (L.k < .75) show(AUGEN, X0 - 37, 8, 0, PI / 2, 1.4);
  glowAt(0, X0 - 10, 1, 0, 'rot', 40, 24);
  cm([X0 + 14, 3, 1, X0 - 30, 3.4, 0, 40], [X0 + 8, 3.2, .6, X0 - 30, 4.2, 0, 36], L.k); sh(V(X0 - 10, 0, 0), 30); },
  [[0, 'drone_low', .5], [.7, 'whoosh_dark', .5]]);
// ---------- b: la regla de mis padres, el misterio, la noche (23,8 – 58,4 s) ----------
// cena familiar (KU): yo de niño (5) en la silla del centro-delante, mamá y papá enfrente. Recuerdo cálido.
function cena(L, o = {}) { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX;
  sit(kid, X - 3.4, 2.9 + .9, 5.6, PI, L, o.kidP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); cara(kid, L.T, { expr: o.kidE || 'happy', mouth: o.kidM });
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, o.mamaP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, o.papaP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 });
  PLATES.forEach((p, i) => show(p, X + [-3.4, -3.4, 3.4, 3.4][i], 4.78, [3.2, -3.2, -3.2, 3.2][i], 0, 1)); return X; }
// 19 «Schon beim Abendessen,»: la cocina cálida, la familia cenando (recuerdo); la cámara baja hacia la mesa
shot(23.81, 'I', null, L => { const X = cena(L, { mamaP: { aRx: 1.1, aRe: 1.2, aLx: .8, aLe: .6 }, papaP: { aRx: 1.3, aRe: 1.4 } }); talk(mama, L.T, 23.8, 25, 'happy'); grin(papa, L.T); recuerdo(.55);
  cm([X + 10, 14, 22, X, 4.6, 0, 46], [X + 7, 11, 18, X, 4.6, 0, 44], L.k); sh(V(X, 0, 0), 20); },
  [[0, 'cutlery', .5], [.3, 'kitchen_amb', .4]]);
// 20 «als ich fünf war,»: primer plano de mí con 5 años, con la cuchara; «5» salta encima
shot(24.93, 'S', null, L => { const X = cena(L, { kidP: { aRx: 1.2, aRe: 1.6, aLx: .8, aLe: .6, headY: Math.sin(L.T * 3) * .15 } }); laughF(kid, L.T); recuerdo(.55);
  const h = hp(kid); pop3('num', '5', h.clone().add(V(0, 2.6, 0)), L, .1, 1.3);
  cm([h.x + 1.5, h.y + 1.2, h.z - 7, h.x, h.y - .2, h.z, 40], [h.x + 1, h.y + 1, h.z - 5.6, h.x, h.y - .2, h.z, 38], L.k); sh(h, 14); },
  [[.1, 'pop', .6], [.3, 'giggle', .4]]);
// 21 «haben mir meine Eltern eine wichtige Regel»: papá se pone serio y levanta el dedo; mamá sostiene el dibujo de la regla
shot(25.95, 'R', null, L => { const X = cena(L, { papaP: [[0, { aRx: .9, aRe: .6 }], [.2, { aRx: 2.2, aRe: .3, aRz: -.15, lean: .1 }]], mamaP: { aLx: 1.4, aRx: 1.4, aLe: .9, aRe: .9 }, kidE: 'worried' });
  talk(papa, L.T, 25.9, 27.2, 'determined'); cara(mama, L.T, { expr: 'worried', mouth: 'flat' }); recuerdo(.55);
  show(ZETTEL, X - 1.2, 4.7 + 1.8, -2, .2, 1);
  const c = V(X + 1.5, 7, -5.6); cm([X + 4.6, 8.6, 6.5, X + 1.6, 6.8, -5.6, 44], [X + 4, 8.2, 4.4, X + 1.8, 6.9, -5.6, 42], L.k); sh(c, 16); },
  [[0, 'chair_creak', .4], [.2, 'tap_table', .5]]);
// 22 «Regel beigebracht.»: el dibujo de la regla de cerca: huellas rojas = LAUF! NIEMALS FOLGEN!
shot(27.15, 'C', 'punch', L => { const X = cena(L, { mamaP: { aLx: 1.4, aRx: 1.4, aLe: .9, aRe: .9 } }); recuerdo(.4);
  show(ZETTEL, X, 4.7 + 1.8, -.5, 0, 1); ZETTEL.rotation.x = -.15; const z = wpos(ZETTEL);
  cm([z.x + .3, z.y - .3, z.z + 7.4, z.x, z.y - 1, z.z, 40], [z.x + .1, z.y - .4, z.z + 6.2, z.x, z.y - 1.1, z.z, 38], L.k); sh(z, 10); },
  [[0, 'paper', .5]]);
// 23 «Wenn du jemals rote Spuren siehst,»: (imaginado) yo de niño en la calle de noche: delante, huellas rojas que brillan
shot(28.27, 'F', null, L => { mondS(L); const X = MX + 2; DARK = .1; pose(kid, X, 0, -60, PI - .6, L, { headX: .35, aLx: .5, aRx: .5, aLe: 1, aRe: 1, lean: -.05 }, 'shock', { mouth: 'o' });
  SP.trail([[X + 6, -76], [X + 1, -66], [X - 4, -58]], { col: 'rot', t: L.T, seed: 51, hk: 1.3 }); glowAt(0, X, 1, -64, 'rot', 50, 18);
  const h = hp(kid); cm([X - 7, 3.4, -70, X, 2, -61, 44], [X - 6, 3, -69, X, 2, -61, 42], L.k); sh(V(X, 0, -62), 18); },
  [[0, 'heartbeat', .5], [.3, 'drone_low', .4]]);
// 24 «renn.»: ¡corro hacia cámara! golpe de zoom
shot(30.29, 'W', 'punch', L => { mondS(L); const X = MX + 2; DARK = .1; run(kid, L, X, -66, 0, 7, 0, { expr: 'shock' }); trailBehind(kid, L, 'blau', { len: 6, stride: .9 });
  SP.trail([[X + 6, -84], [X + 1, -74], [X - 4, -66]], { col: 'rot', t: L.T, seed: 51, hk: 1.3 }); glowAt(0, X, 1, -70, 'rot', 40, 18);
  const p = kid.root.position; cm([X + 1, 2.6, p.z + 8, p.x, 1.6, p.z, 42], [X + 1, 2.4, p.z + 6.5, p.x, 1.6, p.z, 40], L.k); sh(p, 14);
  badge('red', 'RENN!', W / 2, H * .2, L.lt / .2, 1, 1.1); },
  [[0, 'run_steps', .6], [.02, 'whoosh', .5]]);
// 25 «Und egal was passiert,»: papá muy serio de cerca, con el dedo
shot(30.70, 'Z', null, L => { const X = cena(L, { papaP: { aRx: 2.1, aRe: .4, aRz: -.15, lean: .1, headY: Math.sin(L.T * 5) * .12 } }); talk(papa, L.T, 30.7, 32.1, 'determined'); recuerdo(.45);
  onFace(papa, 3.6, .2, .6, 40, L.k, 3); sh(hp(papa), 12); },
  [[0, 'tap_table', .4]]);
// 26 «folge ihnen niemals.»: las huellas rojas con una X gigante: NIEMALS!
shot(32.08, 'G', null, L => { mondS(L); const X = MX; DARK = .15;
  SP.trail([[X, -100], [X + .5, -118], [X - .5, -136]], { col: 'rot', t: L.T, seed: 52, hk: 1.3 }); glowAt(0, X, 1, -112, 'rot', 50, 24);
  cm([X + 1, 6, -92, X, 0, -114, 44], [X + .6, 5, -95, X, 0, -116, 42], L.k); sh(V(X, 0, -112), 20);
  badge('red', 'NIEMALS FOLGEN!', W / 2, H * .3, L.lt / .25, 1, .9); badge('red', '✕', W / 2, H * .5, (L.lt - .2) / .25, .9, 2.6); },
  [[0, 'buzzer', .5], [.2, 'impact_soft', .5]]);
// 27 «Fünfzehn Jahre lang»: yo con 20 caminando por la calle, mis huellas azules; «15 JAHRE»
shot(33.16, 'S', null, L => { mondS(L); const X = MX - 3; walker(ich, L, X, -150, .2, 'blau', { i: 0, len: 16, expr: 'neutral' });
  walker(EX[23], L, X + 8, -140, PI, 'blau', { i: 2, len: 12 }); const p = ich.root.position; glowAt(0, p.x, 1, p.z - 2, 'blau', 22, 12);
  cm([p.x + 3, 4, p.z + 12, p.x, 3.4, p.z, 44], [p.x + 2, 3.6, p.z + 10, p.x + .3, 3.4, p.z + 1, 42], L.k); sh(p, 18);
  badge('num', '15 JAHRE', W / 2, H * .18, (L.lt - .25) / .3, 1, 1); },
  [[0, 'footsteps', .5], [.25, 'pop', .6]]);
// 28 «habe ich mich an diese Regel gehalten.»: en una esquina veo huellas rojas… y me doy la vuelta y me voy
shot(34.37, 'R', null, L => { mondS(L); const X = MX + 5; const turn = clamp((L.lt - .3) / .4); DARK = .08;
  pose(ich, X, 0, -200, lerp(PI * .9, 0, easeInOut(turn)), L, turn < 1 ? { headX: .3, aLx: .2, aRx: .2 } : { ...walkP(L.T, 1) }, turn < .5 ? 'shock' : 'determined', { mouth: turn < .5 ? 'o' : 'flat' }); if (turn >= 1) ich.root.position.z += (L.lt - .7) * 2.4;
  SP.trail([[X - 8, -214], [X - 2, -206], [X + 1, -203]], { col: 'rot', t: L.T, seed: 53, hk: 1.2 }); glowAt(0, X - 2, 1, -206, 'rot', 30, 14);
  const p = ich.root.position; cm([X + 9, 4.4, -188, X - 1, 2.6, -202, 44], [X + 8, 4, -190, X - 1, 2.6, -202, 42], L.k); sh(V(X, 0, -202), 18); },
  [[.1, 'gasp', .4], [.4, 'footsteps', .5]]);
// 29 «Aber mit meinen Eltern»: en el pasillo, mis padres cuchichean al fondo; yo los espío desde la esquina
shot(35.95, 'I', null, L => { flurS(L, { door: 0, h: .45, fill: 16 }); FL.sign.visible = false; const X = FLX; pose(mama, X - 1.5, 0, -24, .9, L, { aRx: .8, aRe: 1.4, headY: .3 }, 'worried'); talk(mama, L.T, 35.9, 37.7, 'worried'); pose(papa, X + 1.6, 0, -24, -.8, L, { headY: -.3, aLx: .3, aRx: .3, lean: .1 }, 'sus');
  pose(ich, X + 3.6, 0, -8, PI + .25, L, { headY: .2, lean: .12, aLx: .6, aLe: 1.2 }, 'sus');
  cm([X + 5, 6.4, -1, X + .4, 4.2, -24, 44], [X + 4.6, 6, -3, X + .4, 4.2, -24, 42], L.k); sh(V(X, 0, -18), 20); },
  [[0, 'whisper', .5], [.4, 'clock_tick', .4]]);
// 30 «stimmte etwas nicht.»: los dos se callan de golpe y me miran (zoom lento)
shot(36.99, 'C', 'slow', L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; pose(mama, X - 6, 0, -8, .9, L, { headY: .2 }, 'shock', { mouth: 'flat' }); pose(papa, X - 2.6, 0, -7, .7, L, { headY: .2, aLx: .2, aRx: .2 }, 'shock', { mouth: 'flat' });
  cm([X - 1, 8.6, 4, X - 4.3, 5.6, -7.5, 44], [X - 2, 8, 1.6, X - 4.3, 5.6, -7.5, 42], L.k); sh(V(X - 4, 0, -7), 16); },
  [[0, 'silence_hit', .5]]);
// 31 «Jede Nacht,»: nuestra casa de noche, la luna; la cámara baja hacia la puerta
shot(38.33, 'W', null, L => { mondS(L); const p = doorP();
  cm([p.x + 34, 40, p.z + 30, p.x - 4, 10, p.z, 50], [p.x + 26, 18, p.z + 16, p.x - 4, 8, p.z, 46], L.k, easeOut); sh(V(p.x, 0, p.z), 40); },
  [[0, 'owl', .5], [.2, 'crickets', .5]]);
// 32 «Punkt ein Uhr,»: el reloj de la pared: la una en punto; «1:00»
shot(39.15, 'F', 'punch', L => { flurS(L, { door: 0, h: .4, fill: 14 }); FL.sign.visible = false; const X = FLX; show(CLOCK, X, 9, -29.6, 0, 1); CLOCK.userData.set(1, 0);
  cm([X + .4, 9.2, -21, X, 9, -29.6, 40], [X + .2, 9.1, -23, X, 9, -29.6, 38], L.k); sh(V(X, 0, -28), 12);
  badge('num', '1:00', W / 2, H * .2, L.lt / .25, 1, 1.1); },
  [[0, 'clock_tick', .6], [.25, 'clock_chime', .5]]);
// 33 «verließen sie das Haus.»: mis padres salen de puntillas por la puerta y la cierran
shot(40.11, 'Z', null, L => { mondS(L); const p = doorP(); const ry = PI / 2; MD.pv.rotation.y = lerp(-1.5, 0, clamp((L.lt - .5) / .5));
  pose(mama, p.x + 3 + L.lt * 2, 0, p.z - 4, ry + .3, L, tipP(L.T, 0), 'sus'); pose(papa, p.x + 1.2 + L.lt * 1.6, 0, p.z - 1, ry + .2, L, tipP(L.T, 2), 'sus');
  cm([p.x + 18, 6, p.z + 6, p.x + 2, 4.6, p.z - .5, 44], [p.x + 15, 5.6, p.z + 5, p.x + 2.4, 4.6, p.z - .5, 42], L.k); sh(V(p.x, 0, p.z), 20); },
  [[0, 'door_creak', .5], [.4, 'tiptoe', .5], [.9, 'door_close_soft', .5]]);
// 34 «Sie sagten immer,»: en el pasillo, papá con la chaqueta se despide con la mano y sonríe
shot(41.14, 'S', null, L => { flurS(L, { door: 0, h: .45, fill: 16 }); FL.sign.visible = false; const X = FLX; pose(papa, X, 0, -20, 0, L, [[0, 'idle'], [.1, 'wave']], 'happy'); talk(papa, L.T, 41.1, 43.4, 'happy'); pose(mama, X - 2.4, 0, -22, .2, L, { aLx: .3, aRx: .3 }, 'happy', { mouth: 'smile' });
  onFace(papa, 5, .4, -.8, 40, L.k, 4.4); sh(V(X, 0, -20), 14); },
  [[0, 'jacket_zip', .4]]);
// 35 «Nachtschicht in der Fabrik.»: la fábrica de noche con sus chimeneas; «NACHTSCHICHT»
shot(42.16, 'R', null, L => { randS(L); const F = hW(RD.F);
  cm([F.x - 30, 14, F.z + 70, F.x, 18, F.z, 46], [F.x - 22, 12, F.z + 58, F.x, 18, F.z, 44], L.k); sh(V(F.x, 0, F.z), 50);
  badge('tag', 'NACHTSCHICHT?', W / 2, H * .2, (L.lt - .3) / .3, 1, 1.1); },
  [[0, 'factory_hum', .5], [.3, 'pop', .5]]);
// 36 «Doch sobald ich fragte,»: en la cena (ahora): yo pregunto y levanto la mano
shot(43.49, 'I', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(ich, X - 3.4, 2.8, 5.6, PI, L, { aRx: 1.5, aRe: .9, aLx: .8, aLe: .6 }); talk(ich, L.T, 43.4, 45.6, 'confused');
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); cara(mama, L.T, { expr: 'neutral' }); cara(papa, L.T, { expr: 'neutral' });
  PLATES.forEach((p, i) => show(p, X + [-3.4, -3.4, 3.4, 3.4][i], 4.78, [3.2, -3.2, -3.2, 3.2][i], 0, 1));
  const h = hp(ich); cm([h.x + 4, h.y + 2, h.z - 9, h.x, h.y - .6, h.z, 42], [h.x + 3, h.y + 1.6, h.z - 7.6, h.x, h.y - .6, h.z, 40], L.k); sh(h, 16); },
  [[0, 'cutlery', .4]]);
// 37 «in welcher Fabrik,»: bocadillo «WELCHE FABRIK?»
shot(44.57, 'W', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(ich, X - 3.4, 2.8, 5.6, PI, L, { aRx: 1.2, aRe: 1.4, aLx: 1.2, aLe: 1.4, aRz: .3, aLz: .3 }); talk(ich, L.T, 44.5, 45.6, 'confused');
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9 }); cara(mama, L.T, { expr: 'shock', mouth: 'flat' }); cara(papa, L.T, { expr: 'shock', mouth: 'flat' });
  bubble(ich, 'WELCHE FABRIK?', L.lt / .3, 1.2);
  const h = hp(ich); cm([h.x - 4, h.y + 1.4, h.z - 8, h.x, h.y - .4, h.z, 42], [h.x - 3.2, h.y + 1.2, h.z - 7, h.x, h.y - .4, h.z, 40], L.k); sh(h, 16); },
  [[0, 'pop', .5]]);
// 38 «wechselten sie das Thema.»: mamá ofrece más patatas con una sonrisa forzada; papá se esconde tras el periódico
shot(45.61, 'C', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aRx: 1.6, aRe: .4, aLx: .9, aLe: .6, lean: .1 }); grin(mama, L.T);
  sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: 1.6, aRx: 1.6, aLe: 1.5, aRe: 1.5, headX: .2 }); show(PHONE, 0, 0, 0); attach(PHONE, papa.aR.hand, [0, -.5, .5], [-.3, 0, 0], 1.4);
  bubble(mama, 'NOCH KARTOFFELN?', L.lt / .3, 1.4); show(PLATES[0], X - 3.4 + .2, 7.4 + Math.sin(L.T * 4) * .1, -2.4, 0, 1);
  cm([X - 1.5, 8.6, 7, X - 2.2, 6.4, -5.6, 46], [X - 1.5, 8.2, 5, X - 2.2, 6.4, -5.6, 44], L.k); sh(V(X, 0, -5.6), 16); },
  [[0, 'plate', .5], [.3, 'awkward', .4]]);
// 39 «Letzte Nacht»: la luna sobre los tejados; la cámara baja hasta mi ventana
shot(46.77, 'F', null, L => { mondS(L); const p = hW(MH);
  cm([p.x + 40, 46, p.z - 20, p.x, 14, p.z, 48], [p.x + 26, 22, p.z - 6, p.x, 12, p.z, 44], L.k, easeOut); sh(V(p.x, 0, p.z), 40); },
  [[0, 'wind_soft', .5], [.2, 'owl', .4]]);
// 40 «habe ich endlich herausgefunden, warum.»: yo en la cama, despierto en la oscuridad, mirando el techo (zoom lento)
shot(47.75, 'S', 'slow', L => { kzS(L, { lamp: 4 }); lie(ich, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'sus', eyes: L.lt > .6 ? 'side_l' : 'half', mouth: 'flat' }); DARK = .2;
  const h = hp(ich); cm([h.x + 1.6, h.y + 6, h.z + 1.6, h.x, h.y, h.z - .2, 42], [h.x + 1.2, h.y + 4.6, h.z + 1.2, h.x, h.y, h.z - .2, 40], L.k); sh(V(KZX - 9, 0, -4), 18); },
  [[0, 'clock_tick', .4]]);
// 41 «Ich wachte auf,»: me incorporo de golpe en la cama
shot(49.41, 'W', 'punch', L => { kzS(L, { lamp: 4 }); sitUp(ich, KZX - 9, -7.4, L.lt / .25, L, { aLx: .4, aRx: .4 }); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' }); DARK = .15;
  const p = ich.root.position; cm([p.x + 7, 7.4, p.z + 10, p.x, 5, p.z, 44], [p.x + 6, 7, p.z + 8.4, p.x, 5.2, p.z, 42], L.k); sh(V(KZX - 9, 0, -4), 18); },
  [[0, 'gasp', .6], [.05, 'bed_creak', .5]]);
// 42 «weil unsere Haustür leise ins Schloss fiel.»: fuera: la puerta de casa se cierra despacio… clic
shot(50.21, 'R', null, L => { mondS(L); const p = doorP(); MD.pv.rotation.y = lerp(-1.2, 0, easeInOut(clamp(L.lt / 1.4)));
  cm([p.x + 17, 5, p.z - 1.8, p.x, 3.2, p.z - 1.8, 40], [p.x + 15, 4.8, p.z - 1.8, p.x, 3.2, p.z - 1.8, 38], L.k); sh(V(p.x, 0, p.z), 14);
  if (L.lt > 1.4) badge('tag', '*KLICK*', W / 2, H * .25, (L.lt - 1.4) / .2, 1, .9); },
  [[0, 'door_creak', .5], [1.4, 'door_click', .7]]);
// 43 «Ich nahm mein Handy,»: cojo el móvil de la mesilla
shot(52.09, 'I', null, L => { kzS(L, { lamp: 4 }); sitUp(ich, KZX - 9, -7.4, 1, L, { aRx: lerp(.4, 1.3, clamp(L.lt / .5)), aRe: .6, aRz: -.5 }); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'worried' }); DARK = .15;
  handy(ich, 0); HANDY.userData.led.visible = false;
  const h = wpos(ich.aR.hand); cm([h.x + 4.4, h.y + 2.4, h.z + 5, h.x, h.y, h.z, 40], [h.x + 3.6, h.y + 2, h.z + 4.2, h.x, h.y, h.z, 38], L.k); sh(h, 12); },
  [[0, 'grab', .5], [.3, 'phone_unlock', .5]]);
// 44 «machte die Taschenlampe an»: ¡clic! se enciende la linterna del móvil: un haz de luz en la habitación oscura
shot(53.26, 'F', null, L => { kzS(L, { lamp: 2 }); DARK = .1; pose(ich, KZX - 2, 0, -2, PI / 2 + .3, L, HANDP, 'determined'); handy(ich, L.lt > .25 ? 1 : 0);
  cm([KZX + 9, 6, 4, KZX - 1, 4.4, -1.4, 44], [KZX + 8, 5.6, 3, KZX - 1, 4.4, -1.4, 42], L.k); sh(V(KZX - 2, 0, -2), 16); },
  [[.25, 'click', .7], [.3, 'light_on', .5]]);
// 45 «und ging nach unten.»: bajo la escalera de puntillas con la linterna
shot(54.30, 'S', null, L => { treppeS(L); DARK = .12; const X = TRX; const k = L.k; const kk = lerp(8, 11, k), st = Math.floor(kk), fr = kk - st;
  put(ich, X, lerp(26 - st * 1.9 + .3, 26 - (st + 1) * 1.9 + .3, fr), lerp(-st * 2.4, -(st + 1) * 2.4, fr), PI); actuar(ich, 0, [[0, { ...tipP(L.T, 0), ...HANDP }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); handy(ich, 1);
  const p = ich.root.position; cm([X + 1.8, p.y - 1, p.z - 13, X, p.y + 3.4, p.z, 46], [X + 1.5, p.y - .8, p.z - 12, X, p.y + 3.4, p.z, 44], k); sh(V(TRX, 0, -20), 26); },
  [[0, 'stairs_creak', .6], [.5, 'stairs_creak', .5]]);
// 46 «Doch als ich die Haustür öffnete,»: desde fuera: la puerta se abre y aparezco yo con la linterna
shot(55.31, 'C', null, L => { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = lerp(0, -1.55, easeOut(clamp(L.lt / .6)));
  pose(ich, p.x + .4 + L.lt * 1.2, .5, p.z - 1.8, PI / 2, L, HANDP, 'worried'); handy(ich, 1);
  cm([p.x + 17, 5, p.z - 1.8, p.x + 1, 3.6, p.z - 1.8, 42], [p.x + 15, 4.8, p.z - 1.8, p.x + 1, 3.6, p.z - 1.8, 40], L.k); sh(V(p.x, 0, p.z), 14); },
  [[0, 'door_creak', .6]]);
// 47 «blieb mir fast das Herz stehen.»: mi cara iluminada en rojo desde abajo, los ojos como platos (zoom lento + latido)
shot(56.85, 'Z', 'slow', L => { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = -1.55;
  pose(ich, p.x + 1.6, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: .9, lean: -.08 }, 'shock', { mouth: 'o' }); handy(ich, 1); sweat(ich, L.T, 2); glowAt(0, p.x + 5, .5, p.z - 1.8, 'rot', 50, 12);
  { const h = hp(ich); cm([h.x + 7.5, h.y + .6, h.z + .4, h.x, h.y + .6, h.z, 40], [h.x + 5.5, h.y + .5, h.z + .3, h.x, h.y + .6, h.z, 38], L.k); } sh(V(p.x, 0, p.z), 12); },
  [[0, 'heartbeat', .7], [.6, 'heartbeat', .6]]);
// ---------- c: las huellas rojas, la persecución, la transformación (58,4 – 95,8 s) ----------
// rastro doble rojo desde la puerta de casa: baja por el camino y sigue por la calle hacia -z
function rojoCasa(L, o = {}) { const p = doorP(); const a = [[p.x + 1, p.z - 2.6], [p.x + 8, p.z - 5], [MX - 1, p.z - 14], [MX - .5, p.z - 60], [MX, p.z - 140]], b = a.map(([x, z]) => [x + 1.6, z + 1.2]);
  SP.trail(a, { col: 'rot', t: L.T, seed: 61, hk: 1.3, reveal: o.reveal ?? 1 }); SP.trail(b, { col: 'rot', t: L.T + 1, seed: 62, hk: 1.3, reveal: o.reveal ?? 1, s: 1.1 }); return p; }
// 48 «Zwei Spuren aus leuchtend»: desde la calle, alto: dos rastros ROJOS salen de nuestra puerta y bajan a la calle
shot(58.38, 'W', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  pose(ich, p.x + .8, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: 1.1 }, 'shock', { mouth: 'o' }); handy(ich, 1);
  glowAt(0, p.x + 6, 1, p.z - 6, 'rot', 50, 24); glowAt(1, MX, 1, p.z - 30, 'rot', 30, 30);
  cm([MX + 12, 18, p.z - 30, p.x + 4, 1, p.z - 8, 48], [MX + 10, 15, p.z - 26, p.x + 4, 1.4, p.z - 8, 46], L.k); sh(V(p.x + 6, 0, p.z - 10), 30); },
  [[0, 'heartbeat', .5], [.2, 'red_hum', .5]]);
// 49 «roten Fußabdrücken»: a ras de suelo: las huellas rojas en el escalón, mis zapatillas en el umbral, la luz del móvil
shot(59.84, 'R', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  pose(ich, p.x + .8, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: .8, headX: .4 }, 'shock', { mouth: 'o' }); handy(ich, 1); glowAt(0, p.x + 3, .6, p.z - 3, 'rot', 22, 10);
  cm([p.x + 8, 1.4, p.z - 5.5, p.x + 2, 1, p.z - 2.6, 40], [p.x + 7, 1.2, p.z - 4.8, p.x + 2, 1, p.z - 2.6, 38], L.k); sh(V(p.x, 0, p.z), 14); },
  [[0, 'red_hum', .5], [.3, 'gulp', .5]]);
// 50 «führten von unserem Haus weg.»: la cámara sigue los dos rastros calle abajo hacia la oscuridad
shot(60.82, 'S', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); DARK = .1; const z = p.z - 14 - L.k * 40;
  glowAt(0, MX, 1, z - 10, 'rot', 50, 30);
  cm([MX + 1, 3.4, z + 8, MX, 1, z - 20, 46], [MX + 1, 3, z, MX, 1, z - 28, 44], L.k, x => x); sh(V(MX, 0, z - 12), 30); },
  [[0, 'whoosh_dark', .5], [.4, 'wind_soft', .4]]);
// 51 «Ich dachte an die Regel meiner Eltern.»: recuerdo: el dibujo de la regla y papá con el dedo (sepia)
shot(62.32, 'G', null, L => { const X = cena(L, { papaP: { aRx: 2.1, aRe: .4, aRz: -.15, lean: .1 } }); talk(papa, L.T, 62.3, 63.9, 'determined'); recuerdo(.85);
  show(ZETTEL, X + 1.2, 4.7 + 1.8, -1.6, -.2, 1);
  cm([X + 5, 8.2, 6.5, X + 2, 6.6, -4, 44], [X + 4.4, 7.9, 5, X + 2, 6.6, -4, 42], L.k); sh(V(X, 0, -4), 16); },
  [[0, 'flashback', .5], [.3, 'tap_table', .4]]);
// 52 «Aber ich musste die Wahrheit wissen.»: aprieto el puño, decidido, y salgo de casa pisando junto al rastro rojo
shot(63.98, 'C', 'punch', L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  const st = clamp((L.lt - .5) / .8); pose(ich, p.x + .8 + st * 3, .5 - st * .5, p.z - 1.8, PI / 2, L, st > 0 ? { ...walkP(L.T, 0), ...HANDP } : { ...HANDP, aLx: 1.2, aLe: 1.8, aLz: .2 }, 'determined', { mouth: 'flat' }); handy(ich, 1);
  if (st > 0) SP.trail([[p.x + 1.2, p.z - 1.6], [p.x + .8 + st * 3, p.z - 1.6]], { col: 'blau', t: L.T, seed: 3, s: .88, side: .44 });
  { const h = hp(ich); cm([h.x + 8, h.y + .2, h.z - 2.4, h.x, h.y - .8, h.z, 42], [h.x + 7, h.y, h.z - 2, h.x, h.y - .8, h.z, 40], L.k); } sh(V(p.x, 0, p.z), 14); },
  [[0, 'determined_hit', .5], [.5, 'footsteps', .5]]);
// 53 «Also folgte ich den Spuren»: camino por la calle siguiendo el rastro rojo; mis huellas azules al lado
shot(65.75, 'W', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); DARK = .1; walker(ich, L, MX + 2.6, p.z - 50, PI, 'blau', { sp: 2.6, len: 14, i: 0, pose: HANDP, expr: 'worried' }); handy(ich, 1);
  const q = ich.root.position; glowAt(0, MX, 1, q.z - 4, 'rot', 40, 20);
  cm([q.x + 2, 3.8, q.z - 10, q.x, 3, q.z, 44], [q.x + 1.6, 3.6, q.z - 8.6, q.x, 3, q.z, 42], L.k); sh(q, 20); },
  [[0, 'footsteps', .5], [.4, 'wind_soft', .4]]);
// 54 «durch die leeren Gassen,»: la calle comercial vacía de noche; yo pequeño en el centro siguiendo las huellas rojas
shot(67.01, 'I', null, L => { strasse(L, 'night'); const X0 = 340; DARK = .14; clearNear(X0, 60, -20, 20);
  walk(ich, L, X0 + 6, -1.2, -PI / 2, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X0 + 20, 1], [X0 - 30, .6]], { col: 'rot', t: L.T, seed: 63, hk: 1.2 }); SP.trail([[X0 + 20, 2.4], [X0 - 30, 2.2]], { col: 'rot', t: L.T + 1, seed: 64, hk: 1.2, s: 1.1 });
  glowAt(0, X0, 1, 1, 'rot', 40, 26);
  cm([X0 + 22, 10, 6, X0 + 2, 2, 0, 46], [X0 + 18, 8, 5, X0 + 1, 2, 0, 44], L.k); sh(V(X0, 0, 0), 30); },
  [[0, 'footsteps_echo', .5], [.3, 'dog_far', .3]]);
// 55 «an der alten Tankstelle vorbei,»: la gasolinera abandonada, el tubo parpadea; paso por delante
shot(68.29, 'S', null, L => { randS(L); const X = RDX; walk(ich, L, X + 2, 14, PI, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X + 1, 40], [X - .4, -30]], { col: 'rot', t: L.T, seed: 65, hk: 1.2 }); SP.trail([[X + 2.4, 40], [X + 1.2, -30]], { col: 'rot', t: L.T + 1, seed: 66, hk: 1.2, s: 1.1 });
  const q = ich.root.position; glowAt(0, X, 1, q.z - 4, 'rot', 30, 20);
  cm([X + 14, 5, q.z - 6, X - 6, 4, q.z + 2, 46], [X + 12, 4.6, q.z - 7, X - 6, 4, q.z + 1, 44], L.k); sh(V(X - 8, 0, q.z - 4), 34); },
  [[0, 'neon_buzz', .6], [.4, 'footsteps', .4]]);
// 56 «über die Bahngleise,»: paso por encima de las vías; la señal roja parpadea
shot(69.79, 'R', null, L => { randS(L); const X = RDX; const z = -56 - L.lt * 2.6; put(ich, X + 1.6, Math.abs(Math.sin(L.T * 9)) * .3 + .3, z, PI); actuar(ich, 0, [[0, { ...walkP(L.T, 0), ...HANDP, lLk: .9, lRk: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); handy(ich, 1);
  SP.trail([[X + .4, -40], [X - .6, -90]], { col: 'rot', t: L.T, seed: 67, hk: 1.2, y: .6 }); glowAt(0, X + 9, 4.4, -54, 'rot', RD.RED.visible ? 40 : 0, 20);
  cm([X + 14, 3.6, -58, X + 1.6, 2.6, -58, 44], [X + 12.5, 3.4, -59, X + 1.6, 2.6, -58.5, 42], L.k); sh(V(X, 0, -60), 20); },
  [[0, 'rail_bell', .5], [.4, 'gravel_step', .5]]);
// 57 «bis in den Kiefernwald.»: la entrada al pinar: el rastro rojo se mete entre los troncos; yo diminuto
shot(70.88, 'F', null, L => { waldS(L); const X = KWX; walk(ich, L, X + 1.6, 46, PI, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1);
  SP.trail([[X + .3, 70], [X - .3, 0]], { col: 'rot', t: L.T, seed: 68, hk: 1.3 }); SP.trail([[X + 1.8, 70], [X + 1.4, 0]], { col: 'rot', t: L.T + 1, seed: 69, hk: 1.3, s: 1.15 });
  glowAt(0, X, 1, 36, 'rot', 40, 30);
  cm([X + 4, 22, 84, X, 4, 30, 46], [X + 3, 16, 74, X, 4, 30, 44], L.k); sh(V(X, 0, 40), 40); },
  [[0, 'forest_night', .5], [.3, 'owl', .4]]);
// 58 «Aber irgendetwas stimmte nicht.»: me paro en el bosque y miro a mi alrededor; un búho
shot(72.14, 'Z', null, L => { waldS(L); const X = KWX; pose(ich, X + 1.6, 0, 30, PI * .9, L, { ...HANDP, headY: Math.sin(L.T * 2.6) * .7 }, 'worried'); handy(ich, 1);
  SP.trail([[X + .3, 50], [X - .3, 0]], { col: 'rot', t: L.T, seed: 68, hk: 1.3, s: u => 1 + (1 - u) * .2 });
  const h = hp(ich); cm([h.x + 3, h.y + 1, h.z - 8, h.x, h.y - .6, h.z, 42], [h.x + 2.4, h.y + .8, h.z - 7, h.x, h.y - .6, h.z, 40], L.k); sh(V(X, 0, 30), 20); },
  [[0, 'owl', .6], [.4, 'twig_snap_far', .4]]);
// 59 «Denn je tiefer ich in den Wald ging,»: camino más hondo; la cámara me sigue desde delante entre los troncos
shot(74.04, 'W', null, L => { waldS(L); const X = KWX; walk(ich, L, X + 1.4, 18, PI, 2.2, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X + .3, 30], [X - .3, -12]], { col: 'rot', t: L.T, seed: 70, hk: 1.3, s: u => 1.1 + u * .8 });
  const q = ich.root.position; cm([q.x - 1.5, 5, q.z - 12, q.x, 3, q.z, 44], [q.x - 1.2, 4.6, q.z - 10.5, q.x, 3, q.z, 42], L.k); sh(q, 20); },
  [[0, 'footsteps_leaves', .5]]);
// 60 «desto größer wurden die Fußabdrücke.»: mi zapatilla junto a una huella roja ENORME (zoom lento)
shot(75.64, 'C', 'slow', L => { waldS(L); const X = KWX; pose(ich, X + 2.4, 0, 2, PI, L, { headX: .55, ...HANDP, aRx: .7 }, 'shock', { mouth: 'o' }); handy(ich, 1);
  SP.one(X + .2, 0, -.5, PI, 'rot', 4.2, 1, 'shoe', 1.2); SP.one(X - 1.6, 0, -8, PI, 'rot', 4.6, 1, 'shoe', 1.2); SP.trail([[X + 2.2, 6], [X + 2.4, 2.6]], { col: 'blau', t: L.T, seed: 3, s: .88, side: .44 });
  glowAt(0, X, 1.4, -2, 'rot', 50, 16);
  cm([X + 4, 10, 9, X + .4, 0, -3.5, 46], [X + 3.4, 9, 7.6, X + .4, 0, -3.5, 44], L.k); sh(V(X, 0, 0), 16); },
  [[0, 'drone_low', .5]]);
// 61 «Plötzlich hörte ich bekannte Stimmen.»: me quedo helado y giro la cabeza; ondas de sonido desde el claro
shot(77.45, 'G', null, L => { waldS(L); const X = KWX; pose(ich, X + 1.4, 0, -4, PI, L, [[0, { ...HANDP }], [.15, { ...HANDP, headY: .6, aLx: .9, aLe: 2.2, aLz: .3 }]], 'shock', { mouth: 'o' }); handy(ich, 1);
  rings(V(X - 2, 6, -40), L.T, 3, 1.4, 0xffd0a0);
  const h = hp(ich); cm([h.x + 4.4, h.y + .8, h.z - 6, h.x, h.y - .4, h.z, 42], [h.x + 3.8, h.y + .6, h.z - 5.2, h.x, h.y - .4, h.z, 40], L.k); sh(h, 16); },
  [[0, 'voices_far', .6], [.1, 'gasp', .4]]);
// 62 «Es waren meine Eltern!»: el claro: mis padres de pie sobre un círculo de huellas rojas enormes; golpe de zoom
shot(79.07, 'F', 'punch', L => { waldS(L); const X = KWX; pose(mama, X - 2.4, 0, -40, .2, L, { aLx: .3, aRx: .3 }, 'neutral'); pose(papa, X + 2.6, 0, -41, -.2, L, { aLx: .3, aRx: .3 }, 'neutral');
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); }
  glowAt(0, X, 2, -38, 'rot', 60, 30);
  cm([X, 6, -18, X, 4, -40, 44], [X, 5.6, -21, X, 4, -40, 42], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'hit_deep', .6], [.1, 'red_hum', .5]]);
// 63 «Ich duckte mich hinter einen umgestürzten Baumstamm»: me agacho detrás del tronco caído y apago… casi
shot(80.42, 'S', null, L => { waldS(L); const X = KWX; const c = clamp(L.lt / .5); pose(ich, X - 2, 0, -10.6, PI, L, { crouch: lerp(0, 1.1, c), lean: lerp(0, .5, c), lLx: lerp(0, 1.4, c), rLx: 1.4, lRx: lerp(0, 1.4, c), lLk: lerp(0, 2, c), lRk: lerp(0, 2, c), ...HANDP, aRx: .9 }, 'worried'); handy(ich, .3);
  cm([X + 2, 3.6, -21, X - 2, 2.6, -10.6, 44], [X + 1.6, 3.4, -19.5, X - 2, 2.6, -10.6, 42], L.k); sh(V(X, 0, -12), 16); },
  [[0, 'crouch_leaves', .6]]);
// 64 «und beobachtete sie.»: por encima del tronco, mi cabeza asoma; al fondo, mis padres en el claro
shot(82.55, 'R', null, L => { waldS(L); const X = KWX; pose(ich, X - 2, 0, -10.6, PI, L, { crouch: 1.0, lean: .4, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, headY: Math.sin(L.T) * .15 }, 'worried');
  pose(mama, X - 2.4, 0, -40, .2, L, {}, 'neutral'); pose(papa, X + 2.6, 0, -41, -.2, L, {}, 'neutral'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); }
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X - .5, 5.6, -4, X, 3.6, -40, 40], [X - .8, 5.4, -5.5, X, 3.8, -40, 38], L.k); sh(V(X, 0, -30), 30); },
  [[0, 'breath', .5]]);
// 65 «Meine Mutter sah meinen Vater an und sagte:»: mamá se gira hacia papá
shot(83.64, 'I', null, L => { waldS(L); const X = KWX; const t = clamp(L.lt / .6); pose(mama, X - 2.4, 0, -40, lerp(.2, PI / 2 - .3, t), L, { aLx: .3, aRx: .3 }, 'sus'); pose(papa, X + 2.6, 0, -41, lerp(-.2, -PI / 2 + .5, t), L, {}, 'neutral');
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); } glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X - 6, 6, -26, X, 4.4, -40.5, 42], [X - 5, 5.8, -28, X, 4.4, -40.5, 40], L.k); sh(V(X, 0, -40), 20); },
  [[0, 'cloth', .4]]);
// 66 «Wir haben nicht mehr viel Zeit.»: mamá de cerca, susurrando con urgencia, el rojo le ilumina la cara
shot(85.62, 'W', null, L => { waldS(L); const X = KWX; pose(mama, X - 2.4, 0, -40, PI / 2 - .5, L, { aRx: .7, aRe: 1.2, headY: -.1 }, 'worried'); talk(mama, L.T, 85.6, 86.9, 'worried'); pose(papa, X + 2.6, 0, -41, -PI / 2 + .5, L, {}, 'neutral');
  glowAt(0, X - 1, 1, -36, 'rot', 50, 14);
  onFace(mama, 3.6, .1, -.6, 40, L.k, 3.1); sh(V(X, 0, -40), 14); },
  [[0, 'whisper', .6]]);
// 67 «Es geht los.»: papá asiente, mira el reloj; las huellas del círculo se encienden más fuerte; golpe
shot(86.92, 'C', 'punch', L => { waldS(L); const X = KWX; pose(papa, X + 2.6, 0, -41, -PI / 2 + .6, L, { aLx: 1.4, aLe: 1.6, aLz: .1, headX: .3 + Math.sin(L.T * 8) * .1 }, 'determined', { mouth: 'flat' });
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 2); } glowAt(0, X, 2, -38, 'rot', 45, 30);
  onFace(papa, 4, .2, .8, 40, L.k, 3.4); sh(V(X, 0, -40), 14); },
  [[0, 'impact', .5], [.05, 'red_surge', .6]]);
// 68 «Dann begannen sich ihre Körper zu verändern.»: los dos se retuercen, tiemblan, los ojos se ponen rojos (zoom lento)
shot(87.70, 'Z', 'slow', L => { waldS(L); const X = KWX; const k = .12 * clamp(L.lt / 1.6); const j = Math.sin(L.T * 40) * .06;
  bestia(mama, L, X - 2.4, -40, .3, k, { eyes: clamp(L.lt / 1.2), headY: j, pose: { headZ: j * 2 } }); bestia(papa, L, X + 2.6, -41, -.3, k, { eyes: clamp(L.lt / 1.2), headY: -j, pose: { headZ: -j * 2 } });
  SHAKE = .25; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.4); } glowAt(0, X, 2, -38, 'rot', 60, 30);
  cm([X, 6, -22, X, 4.6, -40, 44], [X, 5.8, -25, X, 4.8, -40, 42], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'bones_crack', .6], [.6, 'bones_crack', .5], [1.2, 'growl_low', .5]]);
// 69 «Ihre Arme wurden länger und länger,»: los brazos se estiran hacia el suelo
shot(89.71, 'S', null, L => { waldS(L); const X = KWX; const ka = lerp(.15, .8, easeInOut(L.k));
  bestia(mama, L, X - 2.4, -40, .3, .2, { ka, kl: .1, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .2, { ka, kl: .1, eyes: 1 });
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 10, 5, -26, X, 5, -40, 46], [X + 9, 4.6, -28, X, 4.6, -40, 44], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'stretch_creak', .6], [.7, 'stretch_creak', .5]]);
// 70 «bis sie den Boden berührten.»: las manos tocan el suelo: polvo y golpe sordo
shot(91.55, 'F', null, L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -40, .3, .25, { ka: 1, kl: .12, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .25, { ka: 1, kl: .12, eyes: 1 });
  const hnd = wpos(mama.aR.hand); dust(V(hnd.x, 0, hnd.z), L.T0 ?? L.t0 + .1, L.T, 10, 1); glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 9, 3.4, -27, X - 1, 2, -39, 44], [X + 8, 3.2, -28.5, X - 1, 2, -39, 42], L.k); sh(V(X, 0, -40), 20); },
  [[.1, 'thud_heavy', .6], [.2, 'dust', .4]]);
// 71 «Ihre Beine streckten sich,»: las piernas se estiran; la cámara sube con ellos
shot(92.86, 'R', null, L => { waldS(L); const X = KWX; const kl = lerp(.12, 1, easeInOut(L.k));
  bestia(mama, L, X - 2.4, -40, .3, .25 + kl * .75, { ka: 1, kl, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .25 + kl * .75, { ka: 1, kl, eyes: 1 });
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 4, 3, -18, X, 4, -40, 48], [X + 4, 4, -16, X, 15, -40, 52], L.k); sh(V(X, 0, -40), 30); },
  [[0, 'stretch_creak', .6], [.4, 'bones_crack', .5]]);
// 72 «und ihre Körper wurden riesig!»: contrapicado: dos criaturas gigantes con ojos rojos; golpe de zoom
shot(94.06, 'C', 'punch', L => { waldS(L); const X = KWX; bestia(mama, L, X - 3, -40, .3, 1, { eyes: 1, headY: Math.sin(L.T * 2) * .2 }); bestia(papa, L, X + 3.4, -42, -.3, 1, { eyes: 1, headY: -Math.sin(L.T * 2) * .2 });
  glowAt(0, X, 3, -36, 'rot', 50, 34);
  cm([X + 2, 2, -14, X, 15, -40, 54], [X + 2, 2.2, -16, X, 16, -40, 52], L.k); sh(V(X, 0, -40), 34); },
  [[0, 'monster_roar', .5], [.05, 'impact', .5]]);
// ---------- d: criaturas, la rama, el silencio y el final (95,8 – 127 s) ----------
const CRZ = -40;
function dosBestias(L, o = {}) { const X = KWX; bestia(mama, L, X - 3 + (o.mx ?? 0), CRZ + (o.mz ?? 0), o.mry ?? .3, 1, { eyes: 1, walk: o.walk, headY: o.mh ?? Math.sin(L.T * 1.6) * .25 }); bestia(papa, L, X + 3.4 + (o.px ?? 0), CRZ - 2 + (o.pz ?? 0), o.pry ?? -.3, 1, { eyes: 1, walk: o.walk, headY: o.ph ?? -Math.sin(L.T * 1.6) * .25 }); glowAt(0, X, 3, CRZ + 4, 'rot', 45, 34); return X; }
// yo escondido tras el tronco (agachado)
function escondido(L, p = {}, expr = 'shock', ex = {}) { const X = KWX; pose(ich, X - 2, 0, -10.6, PI, L, { crouch: 1.0, lean: .35, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, ...p }, expr, ex); return ich; }
// 73 «In wenigen Sekunden waren meine Eltern»: plano general: dos criaturas gigantes en el claro, entre los pinos
shot(95.82, 'W', null, L => { waldS(L); const X = dosBestias(L);
  cm([X - 14, 8, -8, X, 12, CRZ, 50], [X - 12, 9, -11, X, 13, CRZ, 48], L.k); sh(V(X, 0, CRZ), 40); },
  [[0, 'growl_low', .6], [.6, 'wind_soft', .4]]);
// 74 «zu schrecklichen Kreaturen geworden,»: la cara de la criatura-mamá: ojos rojos brillantes (zoom lento)
shot(97.62, 'G', 'slow', L => { waldS(L); const X = dosBestias(L, { mh: .2 }); const h = hp(mama);
  cm([h.x + 2.4, h.y + 1, h.z + 9, h.x, h.y + .4, h.z, 40], [h.x + 1.8, h.y + .8, h.z + 7, h.x, h.y + .4, h.z, 38], L.k); sh(V(X, 0, CRZ), 30); },
  [[0, 'creepy_ting', .5], [.3, 'growl_low', .5]]);
// 75 «auf vier unglaublich langen Beinen.»: contrapicado: la criatura-papá da un paso sobre sus cuatro patas larguísimas
shot(99.52, 'S', null, L => { waldS(L); const X = dosBestias(L, { walk: 1, pz: L.lt * 1.5 });
  cm([X + 6, 1.2, CRZ + 12, X + 3, 10, CRZ - 2, 56], [X + 7, 1.4, CRZ + 11, X + 3, 11, CRZ - 2, 54], L.k); sh(V(X, 0, CRZ), 34);
  badge('red', '4 BEINE', W / 2, H * .6, (L.lt - .2) / .3, 1, .9); },
  [[0, 'heavy_step', .6], [.6, 'heavy_step', .6], [.2, 'pop', .4]]);
// 76 «Ich konnte nicht glauben, was ich da sah.»: yo tras el tronco, temblando, sudando, ojos como platos
shot(101.66, 'Z', null, L => { waldS(L); escondido(L, { headX: -.1, aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o' }); sweat(ich, L.T, 2); dosBestias(L);
  const h = hp(ich); cm([h.x + 1.2, h.y + .6, h.z - 6.4, h.x, h.y - .2, h.z, 40], [h.x + 1, h.y + .5, h.z - 5.4, h.x, h.y - .2, h.z, 38], L.k); sh(h, 14); },
  [[0, 'breath_fast', .6]]);
// 77 «Die Menschen, die mich mein ganzes Leben großgezogen hatten,»: recuerdo cálido: papá me lleva a hombros, mamá ríe (sepia)
shot(103.48, 'I', null, L => { mondS(L); recuerdo(.9); DARK = 0; const X = MX + 2; walk(papa, L, X, -70, 0, 1.4, 0, { expr: 'happy', mouth: 'open_smile' }); walk(mama, L, X - 2.8, -71, 0, 1.4, 2, { expr: 'happy', mouth: 'open_smile' });
  const pp = papa.root.position; put(kid, pp.x, 0, pp.z, 0); kid.root.position.y = 4.9; actuar(kid, 0, [[0, { lLx: 1.4, lRx: 1.4, lLz: .4, aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); laughF(kid, L.T); kid.blob.visible = false;
  cm([X + 2, 5, pp.z + 13, X - 1, 5, pp.z, 44], [X + 1.6, 5, pp.z + 11.5, X - 1, 5, pp.z, 42], L.k); sh(pp, 20); },
  [[0, 'flashback', .5], [.3, 'kids_laugh', .4]]);
// 78 «waren nicht mal Menschen!»: golpe: las dos criaturas miran a cámara con los ojos rojos
shot(106.10, 'F', 'punch', L => { waldS(L); const X = dosBestias(L, { mry: .1, pry: -.1, mh: 0, ph: 0 });
  cm([X, 10, -14, X, 13, CRZ, 46], [X, 10.4, -15.5, X, 13, CRZ, 44], L.k); sh(V(X, 0, CRZ), 34); },
  [[0, 'hit_deep', .7], [.05, 'monster_roar', .5]]);
// 79 «Langsam ging ich rückwärts,»: retrocedo de puntillas, mirando a las criaturas
shot(107.02, 'S', null, L => { waldS(L); const X = KWX; put(ich, X - 2, 0, -9 + L.lt * 1.1, PI); actuar(ich, 0, [[0, { ...tipP(L.T, 0), lean: -.1 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' }); dosBestias(L);
  const h = hp(ich); cm([h.x + 4, h.y + .4, h.z - 9, h.x, h.y - 1.4, h.z, 44], [h.x + 3.6, h.y + .4, h.z - 8, h.x, h.y - 1.4, h.z, 42], L.k); sh(h, 16); },
  [[0, 'tiptoe', .5], [.7, 'leaves', .4]]);
// 80 «aber dann trat ich auf einen trockenen Ast.»: primer plano: mi pie pisa la rama… ¡CRACK!
shot(108.85, 'C', 'punch', L => { waldS(L); const X = KWX; const b = hW(KW.BRANCH); put(ich, b.x + .3, 0, b.z - .9, PI); actuar(ich, 0, [[0, { lLx: -.25, lRx: .3, lRk: .5, aLx: .3, aRx: .3, lean: -.05 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' });
  if (L.lt > .9) { badge('big', 'KNACK!', W / 2, H * .24, (L.lt - .9) / .2, 1, 1.1); SHAKE = .4 * clamp(1 - (L.lt - .9) / .3); }
  cm([b.x + 3.6, 1.2, b.z + 2.6, b.x, .4, b.z, 40], [b.x + 3, 1, b.z + 2.2, b.x, .4, b.z, 38], L.k); sh(b, 10); },
  [[.9, 'branch_snap', .9]]);
// 81 «Beide Kreaturen blieben sofort stehen.»: las dos criaturas se paran en seco y giran la cabeza hacia mí
shot(110.77, 'R', null, L => { waldS(L); const t = clamp(L.lt / .4); const X = dosBestias(L, { mh: lerp(.6, -.3, t), ph: lerp(-.6, .3, t), mry: .1, pry: -.1 });
  cm([X - 2, 4, -6, X, 10, CRZ, 46], [X - 2, 4.4, -8, X, 10.6, CRZ, 44], L.k); sh(V(X, 0, CRZ), 34); },
  [[0, 'freeze', .6], [.1, 'growl_low', .5]]);
// 82 «Ich machte das Licht aus»: el móvil: ¡clic!, la luz se apaga; todo oscuro
shot(112.87, 'B', null, L => { waldS(L); escondido(L, { ...HANDP, aRx: 1.1 }, 'shock', { mouth: 'flat' }); const on = L.lt < .6 ? 1 : 0; handy(ich, on); HANDY.userData.led.visible = on > 0; DARK = on ? .1 : .38; dosBestias(L);
  const h = hp(ich); cm([h.x - 3, h.y + 1.6, h.z - 6.5, h.x, h.y, h.z, 42], [h.x - 2.6, h.y + 1.4, h.z - 5.6, h.x, h.y, h.z, 40], L.k); sh(h, 12); },
  [[.6, 'click', .8]]);
// 83 «und hielt mir den Mund zu.»: me tapo la boca con las dos manos, temblando
shot(114.14, 'Z', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2, headX: Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3; sweat(ich, L.T, 2); dosBestias(L);
  const h = hp(ich); cm([h.x + .8, h.y + .6, h.z - 5, h.x, h.y + .2, h.z, 40], [h.x + .6, h.y + .5, h.z - 4.2, h.x, h.y + .2, h.z, 38], L.k); sh(h, 12); },
  [[0, 'muffle', .6], [.3, 'heartbeat', .6]]);
// 84 «Ein paar Sekunden lang»: plano general muy quieto: el claro, las criaturas inmóviles, la niebla (zoom lento)
shot(115.64, 'W', 'slow', L => { waldS(L, { fog: .007 }); const X = dosBestias(L, { mh: 0, ph: 0, mry: .1, pry: -.1 }); DARK = .28; escondido(L, {}, 'shock');
  cm([X + 8, 14, 6, X, 8, CRZ, 50], [X + 7, 13, 3, X, 8, CRZ, 48], L.k); sh(V(X, 0, CRZ), 40); },
  [[0, 'silence_hit', .4], [.2, 'wind_soft', .3]]);
// 85 «war alles totenstill.»: mis ojos se mueven de un lado a otro en la oscuridad
shot(116.66, 'I', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2 }, 'shock', { mouth: 'flat', eyes: Math.sin(L.T * 3) > 0 ? 'side_l' : 'side_r' }); DARK = .3; dosBestias(L);
  const h = hp(ich); cm([h.x + .3, h.y + .7, h.z - 3.6, h.x, h.y + .7, h.z, 38], [h.x + .2, h.y + .7, h.z - 3.2, h.x, h.y + .7, h.z, 36], L.k); sh(h, 10); },
  [[0, 'clock_tick', .3]]);
// 86 «Dann hörte ich,»: abro mucho los ojos: algo se acerca
shot(118.26, 'G', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2, headY: .3 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3; dosBestias(L);
  const h = hp(ich); cm([h.x - 1.4, h.y + .6, h.z - 4.4, h.x, h.y + .4, h.z, 40], [h.x - 1.2, h.y + .5, h.z - 3.8, h.x, h.y + .4, h.z, 38], L.k); sh(h, 10); },
  [[0, 'creepy_ting', .5]]);
// 87 «wie hinter mir etwas atmete.»: detrás de mí, en la oscuridad, dos ojos rojos enormes bajan despacio; vaho (zoom lento)
shot(119.27, 'C', 'slow', L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3;
  const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: lerp(-.2, .3, L.k), lean: lerp(0, .25, L.k) }); glowAt(0, X - 2, 4, -6, 'rot', 26, 14);
  cm([X - 2, 5, -21, X - 2, 8.6, -5, 58], [X - 2, 5, -20, X - 2, 8.8, -5, 56], L.k); sh(V(X, 0, -8), 18); },
  [[0, 'breath_monster', .7], [.8, 'breath_monster', .6]]);
// 88 «Ich drehte mich langsam um»: me giro muy despacio
shot(121.00, 'S', null, L => { waldS(L); const t = easeInOut(clamp(L.lt / 1.4)); const X = KWX; pose(ich, X - 2, 0, -10.6, lerp(PI, .1, t), L, { crouch: 1.0, lean: .2, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, aLx: .8, aRx: .8, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o', eyes: 'wide' }); DARK = .28;
  bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .2, lean: .1 });
  const h = hp(ich); cm([h.x + 5.6, h.y + .6, h.z + 1.4, h.x, h.y + .2, h.z, 40], [h.x + 4.8, h.y + .5, h.z + 1.2, h.x, h.y + .2, h.z, 38], L.k); sh(h, 14); },
  [[0, 'cloth', .5], [.5, 'heartbeat', .6]]);
// 89 «und hörte die Stimme meiner Mutter:»: desde detrás de mí: la cabeza de la criatura-mamá baja hasta mi altura, ojos rojos
shot(122.62, 'F', null, L => { waldS(L); const X = KWX; pose(ich, X - 2, 0, -10.6, .1, L, { crouch: 1.0, lean: -.1, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, aLx: .8, aRx: .8, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o', eyes: 'wide' }); DARK = .25;
  bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: lerp(.2, .35, L.k), lean: lerp(.1, .3, L.k) }); glowAt(0, X - 2, 5, -6, 'rot', 30, 16);
  const h = hp(mama); cm([X - 1, 4.6, -17, h.x, h.y - 1, h.z, 46], [X - 1.2, 4.6, -16, h.x, h.y - 1.2, h.z, 44], L.k); sh(V(X, 0, -6), 20); },
  [[0, 'growl_low', .5]]);
// 90 «Schatz,»: primerísimo plano de la criatura-mamá: los ojos rojos encendidos (zoom lento)
shot(124.30, 'R', 'slow', L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .35, lean: .3 }); talk(mama, L.T, 124.3, 126.3, 'angry'); DARK = .2; glowAt(0, X - 2, 5, -6, 'rot', 30, 16);
  const h = hp(mama); const f = V(Math.sin(PI - .1), 0, Math.cos(PI - .1)); cm([h.x + f.x * 8, h.y - .2, h.z + f.z * 8, h.x, h.y + .5, h.z, 40], [h.x + f.x * 6.4, h.y - .1, h.z + f.z * 6.4, h.x, h.y + .5, h.z, 38], L.k); sh(h, 14); },
  [[0, 'whisper_creepy', .5]]);
// 91 «das hättest du nicht sehen sollen.»: la criatura-mamá sonríe… ojos rojos; fundido a negro al final
shot(124.91, 'B', null, L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .35, lean: .3, mouth: 'grin' }); cara(mama, L.T, { expr: 'smug', eyes: 'squint', mouth: L.T < 126.3 ? (kitLips(L.T, spoken(124.9, 126.3)) || 'grin') : 'grin' }); DARK = .2 + clamp((L.T - 126.3) / .6) * .8;
  const h = hp(mama); const f = V(Math.sin(PI - .1), 0, Math.cos(PI - .1)); cm([h.x + f.x * 6.4 + .4, h.y - .1, h.z + f.z * 6.4, h.x, h.y + .5, h.z, 38], [h.x + f.x * 5.2 + .3, h.y, h.z + f.z * 5.2, h.x, h.y + .5, h.z, 36], L.k); sh(h, 14); },
  [[0, 'drone_low', .6], [1.4, 'heartbeat', .5]]);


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
  hideAll(); BAD_.length = 0; s.fn(L); while (POST.length) POST.shift()(); SP.commit();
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
window.DBG = { THREE, applyPose, hp, ich, SP, mama, papa, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, MT, FL };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: el pinar: yo agachado tras el tronco, aterrado; detrás, dos criaturas gigantes con ojos rojos sobre huellas rojas. «FOLGE NIEMALS» / «ROTEN SPUREN»
// 2: nuestra calle de noche: yo en la puerta con la linterna del móvil; dos rastros ROJOS salen de casa, huellas azules y verdes alrededor. «ROT = LAUF!»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { waldS(L); const X = KWX; bestia(mama, L, X - 5.5, -26, .35, 1, { eyes: 1, headX: .3, lean: .2 }); bestia(papa, L, X + 5.5, -28, -.35, 1, { eyes: 1, headX: .3, lean: .2 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; SP.one(X + Math.cos(a) * 10, 0, -27 + Math.sin(a) * 7, a, 'rot', 3 + (i % 3) * .6, 1, 'shoe', 1.6); } SP.commit(); glowAt(0, X, 3, -20, 'rot', 60, 34);
    const m = put(ich, X, 0, -9.5, .15); actuar(m, 0, [[0, { ...runP(.3, 0), aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, headY: .5, headX: -.1 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 });
    cam([X + 1, 7.6, 9], [X, 7.6, -16], 58); sh(V(X, 0, -16), 34); finishCover();
    strokeTxt('FOLGE NIEMALS', W / 2, H * .5, 108, 'Lucky', ['#ffffff', '#ffe0d0'], '#3a0008', 26, -.02); strokeTxt('ROTEN SPUREN!', W / 2, H * .57, 122, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 190, (ft[1] - hd[1]) / 2 + 70);
  } else { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = -1.55; const a = [[p.x + 1, p.z - 2.6], [p.x + 8, p.z - 5], [MX - 1, p.z - 14], [MX - .5, p.z - 60]], b = a.map(([x, z]) => [x + 1.6, z + 1.2]);
    SP.trail(a, { col: 'rot', t: T, seed: 61, hk: 1.5 }); SP.trail(b, { col: 'rot', t: T + 1, seed: 62, hk: 1.5, s: 1.1 }); SP.trail([[MX + 8, p.z + 20], [MX + 6, p.z - 40]], { col: 'blau', t: T, seed: 5 }); SP.trail([[MX + 11, p.z + 10], [MX + 10, p.z - 30]], { col: 'gruen', kind: 'paw', t: T, seed: 7, stride: .8, side: .3 }); SP.commit();
    const m = put(ich, p.x + 1.4, .5, p.z - 1.8, PI / 2 + .35); actuar(m, 0, [[0, { ...HANDP, aRx: 1.2, aLx: .9, aLz: .5, aLe: 1.9, lean: -.08 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); handy(m, 1);
    glowAt(0, p.x + 6, 1, p.z - 6, 'rot', 60, 24); cam([p.x + 14, 6.4, p.z - 9], [p.x + 2.6, 4.6, p.z - 3.4], 50); sh(V(p.x + 4, 0, p.z - 4), 30); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .14, 92, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('LEUCHTEN SPUREN', W / 2, H * .195, 100, 'Lucky', ['#d8ffff', '#2ad8f0'], '#03283a', 24, -.02);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 170, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('ROT = LAUF!', W / 2, H * .285, 140, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 30, -.02); strokeTxt('…AUS UNSEREM HAUS?!', W / 2, H * .83, 84, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02); } };

