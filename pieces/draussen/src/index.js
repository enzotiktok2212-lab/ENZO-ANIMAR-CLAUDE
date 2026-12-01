// DRAUSSEN — «In dieser Stadt schicken die Eltern ihre Kinder jede einzelne Nacht nach draußen.» Finn (10, yo) y los niños de Sonnenfeld; los padres «hussen».
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen } from './ebwelt.js';
import { kueche } from './swelt.js';
import { treppe } from './ksets.js';
import { flur, taschenlampe } from './kwelt.js';
import { wohnzimmer } from './zsets.js';
import { makeIch, makeLeon, makeMia, makeBenK, makeKind, makeMama, makePapa, makeSchlaefer } from './svolk.js';
import { makeMann } from './lvolk.js';
import { phoneProp } from './props.js';
import { sonnenfeld, spielplatz, setRoll, katze, kinderwagen, walkie, milka, pad, herzBallon, bettdecke, kalender, uhr, schluessel, torte, wimpel } from './dwelt.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 87.3, U = W / 720, PI = Math.PI;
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
// SONNENFELD (x = 0): calle de asfalto a lo largo de z (x ∈ ±10), aceras ±[10, 14], casas con el frente en x = ±24 (SF.HOUSES, cada una {g, door, inner, rolls, lights, front, side, zc, doorZ}).
// Spielplatz en el lado izquierdo, centro (-40, 0, -123): Wippe (SP.WP), Rutsche (SP.R), Schaukel (SP.S).
// Interiores: Küche (KUX), Treppe (TRX), Flur con la puerta de Mama & Papa (FLX), Wohnzimmer con tele (WZX).
const KUX = 6000, TRX = 6800, FLX = 7600, WZX = 8400;
const SF = sonnenfeld(scene, 0), SP = spielplatz(SF.g);
const TVC = document.createElement('canvas'); TVC.width = 512; TVC.height = 288; const TVT = new THREE.CanvasTexture(TVC); TVT.colorSpace = THREE.SRGBColorSpace;
const KU = kueche(scene, KUX), TR = treppe(scene, TRX), FL = flur(scene, FLX), WZ = wohnzimmer(scene, WZX, TVT, '#e8d8b8', '#dccaa8', 0x4a6ac8);
console.log('sets', performance.now()|0);
const REGEN = regen(scene, 1800); REGEN.visible = false;
const SETS = { SF: SF.g, KU: KU.g, TR: TR, FL: FL.g, WZ: WZ.g };
for (const k in SETS) outline(SETS[k], OS);
const hW = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
// casas clave: la mía (izquierda, junto al parque), la del bebé (al lado), la de Leon (enfrente), la de los vecinos de papá
const HS = SF.HOUSES; const hIdx = (side, z) => { let best = 0, d = 1e9; HS.forEach((h, i) => { if (h.side === side && Math.abs(h.zc - z) < d) { d = Math.abs(h.zc - z); best = i; } }); return best; };
const MY = HS[hIdx(-1, -70)], BABYH = HS[hIdx(-1, -40)], LEONH = HS[hIdx(1, -70)], NACHH = HS[hIdx(1, -45)];
// punto del felpudo de una casa (mundo) y la dirección hacia la calle (ry de alguien que sale por la puerta)
const doorPt = (h, out = 0) => V(h.side * (24 - 1.6 - out), h.base, h.doorZ);
const outRy = h => h.side < 0 ? PI / 2 : -PI / 2;
// ---------- reparto ----------
// Finn (yo, 10): pijama azul noche con rayos, pelo oscuro de pinchos. Leon (rizos rubios, gorro verde), Mia (trenzas, lunares rosas, teddy), Ben (gafas, capucha gris).
// Mama (moño rubio, camisón azul de lunares), Papa (barba, pijama de cuadros), Herr Wagner (vecino), padres en bata y 26 niños en pijama, todos distintos.
const ich = makeIch(scene), leon = makeLeon(scene), mia = makeMia(scene), ben = makeBenK(scene);
const mama = makeMama(scene), papa = makePapa(scene), wagner = makeMann(scene, 5);
kitFace(ich, 'kid'); kitFace(leon, 'kid'); kitFace(mia, 'girl'); kitFace(ben, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'mustache'); kitFace(wagner, 'hero');
const KIDS = Array.from({ length: 26 }, (_, i) => { const c = makeKind(scene, i); kitFace(c, ['kid', 'girl', 'kid', 'plain', 'girl', 'hero'][i % 6]); return c; });
const ELT = Array.from({ length: 10 }, (_, i) => { const c = makeSchlaefer(scene, [0, 1, 2, 3, 5, 6, 7, 8, 10, 11][i]); kitFace(c, ['mustache', 'girl', 'plain', 'girl', 'hero'][i % 5]); return c; });
console.log('cast', performance.now()|0); const MAIN = [ich, leon, mia, ben, mama, papa, wagner];
const POOL = [...MAIN, ...KIDS, ...ELT];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PHONE = P_(phoneProp(scene)); PHONE.scale.setScalar(1.3);
const LAMPE = P_(taschenlampe());
const KATER = P_(katze(null, '#e88a2a', '#b85a12', 1)), KATZ2 = P_(katze(null, '#8a8a94', '#5a5a64', .9)), KATZ3 = P_(katze(null, '#f4f0e8', '#d8c8b0', .85));
const KW = [P_(kinderwagen(null, 0x4ac8c8)), P_(kinderwagen(null, 0xf08ab0)), P_(kinderwagen(null, 0x8ad86a)), P_(kinderwagen(null, 0xffc84a)), P_(kinderwagen(null, 0x8a8ae8))];
const WALKIE = [P_(walkie(null)), P_(walkie(null))];
const MILKA = [P_(milka(null, true)), P_(milka(null)), P_(milka(null))];
const PADS = [P_(pad(null)), P_(pad(null, 0x1a1a22))];
const HERZ = Array.from({ length: 6 }, (_, k) => P_(herzBallon(null, [0xe8203a, 0xff6aa8, 0xe8203a][k % 3])));
const DECKE = P_(bettdecke(null));
const KAL = { feb: P_(kalender(null, 'FEBRUAR', [14, 15, 16], '#e8203a')), nov: P_(kalender(null, 'NOVEMBER', [], '#c8641a')) };
const UHR = P_(uhr(null)), UHR2 = P_(uhr(null, 1.6, 1.0));
const KEYL = P_(schluessel(null));
const TORTE = P_(torte(null));
const WIMPEL = P_(wimpel(null, 'ALLES GUTE PAPA', 16));
const LEAVES = Array.from({ length: 40 }, (_, k) => P_(box(.7, .08, .5, mat([0xe8742a, 0xd8442a, 0xf4b83a, 0xb8541a][k % 4], { roughness: .8 }), .03, null, 0, 0, 0)));
const PILLOW = P_(box(2.2, .7, 1.4, mat(0xffffff, { roughness: 1 }), .3, null, 0, 0, 0));
const POPC = P_(new THREE.Group()); { cyl(.8, .6, 1.6, mat(0xffffff, { map: canvasTex(32, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#e8203a' : '#ffffff'; c.fillRect(i * 4, 0, 4, h); } }) }), 12, POPC, 0, .8, 0); for (let k = 0; k < 12; k++) sphere(.22, mat(0xfff4c8, { roughness: 1 }), POPC, Math.cos(k * 2.1) * .5, 1.7 + (k % 3) * .15, Math.sin(k * 2.1) * .5, 6, 4); }
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .08, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;
const RINGS = Array.from({ length: 4 }, () => { const r = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .1, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffe080, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }))); r.userData.noOutline = true; return r; });
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xf4ecdc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  REGEN.visible = false; SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; PHONE.userData.scr.material.emissiveIntensity = .75; LAMPE.userData.spot.intensity = 0;
  for (const h of SF.HOUSES) { h.g.position.y = 0; h.g.rotation.z = 0; h.g.rotation.x = 0; h.door.rotation.y = 0; h.g.scale.set(1, 1, 1); } SF.ROLLS.forEach(r => setRoll(r, 0)); SP.WP.rotation.x = 0; SP.SW.forEach(p => p.rotation.x = 0); FL.DOOR.rotation.y = 0; FL.doorL.intensity = 0; FL.LAMP.rotation.set(0, 0, 0); FL.PICS.forEach(p => p.rotation.z = 0); FL.VASE.position.y = 4; for (const k of [KATER, KATZ2, KATZ3]) k.userData.still(0); KW.forEach(k => { k.userData.set('awake'); k.userData.spin(0); });
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.12); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .24; day(); }
const HIDDEN = [];
// oculta el mobiliario de la calle (farolas, postes, árboles) cerca de (x, z) en el lado de la cámara (z0..z1)
function clearNear(x, r, z0 = 8, z1 = 20) { for (const o of SF.g.children) { const p = o.position; if (Math.abs(p.x - x) < r && p.z > z0 && p.z < z1 && o.visible) { o.visible = false; HIDDEN.push(o); } } }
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
const CR = KIDS;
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
// Sonnenfeld de noche (o al atardecer): farolas y porches encendidos, ventanas con luz; oculta farolas entre cámara y objetivo
function sfS(L, t = 'night', o = {}) { use('SF'); POST.push(() => { const c = camera.position, tt = CAMT, dx = tt.x - c.x, dz = tt.z - c.z, L2 = dx * dx + dz * dz || 1; for (const l of [...SF.LAMPS, ...SP.LP]) { const p = hW(l); const u = clamp(((p.x - c.x) * dx + (p.z - c.z) * dz) / L2); const d = Math.hypot(c.x + dx * u - p.x, c.z + dz * u - p.z); if (d < 3.4 && u < .95 && l.visible) { l.visible = false; HIDDEN.push(l); } } });
  if (t === 'night') night(o.fill ?? 30); else sky_(t, o.fill); scene.fog.density = o.fog ?? .0011; SF.LIGHTS.forEach((w, i) => w.material.emissiveIntensity = o.dark ? .08 : (i % 4 === 3 ? .25 : 1.25));
  // HUSS: todas las casas tiemblan (cada una con su fase), las luces parpadean y la cámara da un golpe en cada HUSS
  const ha = hussAmt(L.T) * (o.huss ?? 1); if (ha > 0) { for (const h of SF.HOUSES) shakeHouse(h, L.T + h.zc * .013, ha); for (const h of SF.BACK) shakeHouse(h, L.T + h.zc * .017, ha * .8); SF.LIGHTS.forEach((w, i) => w.material.emissiveIntensity *= .75 + .45 * Math.sin(L.T * 40 + i)); hussHit(L, ha * .7); } }
function kuecheS(L) { use('KU'); inside(.55, 18); KU.W.p.material.map = KU.W.night; lp(0, KUX + 2, 12, -8, 24, 0x9ab8ff, 30); }
function treppeS(L) { use('TR'); inside(.45, 14); }
function flurS(L, o = {}) { use('FL'); inside(o.h ?? .4, o.fill ?? 14); FL.doorL.intensity = o.door ?? 40; }
function wzS(L, o = {}) { use('WZ'); inside(.75, 22); WZ.LL.intensity = 50; }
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
const KEY = /^(Stadt|draußen|HUSS|Nacht|acht|Mama|Papa|Tür|Dreimal|Straße|Schlafanzug|Baby|Kinderwagen|Bettdecke|Wippe|Katzen|Kater|freiwillig|gehört|Rollläden|hussen|Gewitter|Geburtstag|Valentinstag|Wochenende|November|Geschwisterchen|Theorie|Milka|Horrorfilme|Netflix|PlayStation|beschäftigt|älter|abgeklatscht|warten|Treffen|Plan|zehn|gleichzeitig|Küchenfenster|Treppe|Türklinken|Walkie-Talkie|Drei|Zwei|Eins)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- ayudas de esta pieza ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// HUSS: la casa tiembla (h = casa {g}), amt 0..1; sacudida visible pero sin atravesar el suelo
function shakeHouse(h, T, amt = 1) { const g = h.g || h; g.position.y = Math.abs(Math.sin(T * 26)) * .45 * amt; g.rotation.z = Math.sin(T * 31) * .016 * amt; g.rotation.x = Math.sin(T * 23 + 1) * .008 * amt; g.scale.set(1 + Math.sin(T * 29) * .006 * amt, 1 + Math.abs(Math.sin(T * 26)) * .012 * amt, 1); }
// intensidad del HUSS en T: 1 durante un tramo de HUSS (con caída de 0,25 s), 0 fuera
const HUSSW = WORDS.filter(w => /HUSS/.test(w[2]));
const HB = []; for (const w of HUSSW) { if (HB.length && w[0] - HB[HB.length - 1][1] < .9) HB[HB.length - 1][1] = w[1]; else HB.push([w[0], w[1]]); }
function hussAmt(T) { for (const [a, b] of HB) { if (T >= a - .05 && T <= b + .25) return T > b ? 1 - (T - b) / .25 : 1; } return 0; }
// golpe por cada HUSS (pico en la palabra) para el temblor de cámara
function hussHit(L, amt = 1) { for (const w of HUSSW) { const d = L.T - w[0]; if (d >= 0 && d < .16) SHAKE = Math.max(SHAKE, amt * (1 - d / .16)); } }
// HUSS! en pantalla: una etiqueta por palabra HUSS ya dicha en el plano, en posiciones alternas
function hussFX(L, o = {}) { const ws = HUSSW.filter(w => w[0] >= L.t0 - .01 && w[0] < L.t1); const P = o.pos || [[.3, .2], [.7, .28], [.34, .36], [.66, .17], [.5, .12]];
  ws.forEach((w, i) => { const k = (L.T - w[0]) / .4; if (k < 0) return; const [x, y] = P[(i + (o.off || 0)) % P.length]; badge(i % 2 ? 'gold' : 'red', 'HUSS!', x * W, y * H, k, clamp(1.6 - k * .5), (o.sc ?? 1.1) * (1 + i * .05)); }); }
// anillos de sonido que se expanden desde c
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
function zzz(c, T) { for (let i = 0; i < 3; i++) { const k = (T * .7 + i / 3) % 1; badge('cyan', 'z', 0, 0, 1, 1 - k, .45 + k * .4); const b = BAD_[BAD_.length - 1]; b.w3 = c.clone().add(V(.6 + k * 1.6 + i * .2, k * 3, 0)); } }
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
function recuerdo(a = 1) { BW = .5 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// tiempo de una palabra (primera aparición desde t)
const wt = (re, from = 0) => { const w = WORDS.find(x => x[0] >= from - .01 && re.test(x[2])); return w ? w[0] : from; };
// casas: abre/cierra la puerta (k 0..1), persianas (k 0..1) de una casa
const doorOpen = (h, k) => { h.door.rotation.y = -easeOut(clamp(k)) * 1.7; };
const rollH = (h, k) => h.rolls.forEach((r, i) => setRoll(r, clamp(k * 1.3 - (i % 3) * .15)));
// pone a un personaje en el felpudo de una casa mirando a la calle (o hacia dentro si inward)
function atDoor(ch, h, L, out = 0, p = {}, expr = 'neutral', ex = {}, inward = false, dz = 0) { const q = doorPt(h, out); return pose(ch, q.x, q.y + .3, q.z + dz, outRy(h) + (inward ? PI : 0), L, p, expr, ex); }
// altura del suelo delante de una casa según lo lejos que se esté de la puerta (porche 0–3,2; escalones 3,2–6,4; césped)
const floorY = out => out < 3.2 ? 1.45 : out < 6.4 ? 1.45 * (1 - (out - 3.2) / 3.2) : 0;
function atDoor2(ch, h, L, out, p = {}, expr = 'neutral', ex = {}, ry = null, dz = 0) { const q = doorPt(h, out); return pose(ch, q.x, floorY(out), q.z + dz, ry ?? outRy(h), L, p, expr, ex); }
// punto delante de la puerta en el mundo (out hacia la calle) a altura y
const dP = (h, out = 0, y = 0, dz = 0) => { const q = doorPt(h, out); return V(q.x, y, q.z + dz); };
// cámara frontal a una casa: dist hacia la calle, lateral dz, altura y; mirando a dP(h, out, ty)
function camHouse(h, k, a, b, e = easeInOut) { const f = (o) => { const q = doorPt(h, o[0]); const p = doorPt(h, o[0] + o[1]); return [p.x, o[2], p.z + o[3], q.x, o[4], q.z + (o[5] ?? 0), o[6] ?? 44]; }; cm(f(a), f(b), k, e); }
// hojas cayendo alrededor de c
function leaves(c, T, n = 40, R = 14) { LEAVES.forEach((l, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); const y = 16 - ((T * (1.6 + r() * 1.2) + r() * 16) % 16); l.visible = true; l.position.set(c.x + (r() - .5) * R * 2 + Math.sin(T * 1.5 + i) * 1.2, c.y + y, c.z + (r() - .5) * R * 2); l.rotation.set(T * 2 + i, T * 1.3 + i * 2, T + i); }); }
function lluvia(c, T, r = 30, h = 40) { REGEN.visible = true; REGEN.userData.set(c, T, { r, h }); }
// relámpago: destello en los instantes dados (tiempo local)
function blitz(L, ts) { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .25) { grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, (d < .06 ? .9 : .5 * (1 - d / .25))); hemi.intensity += 1.2 * (1 - d / .25); } } }
// pantalla de la tele (canvas TVC): 'netflix' (película de miedo) o 'ps' (carreras)
function tvDraw(kind, T) { const c = TVC.getContext('2d'), w = TVC.width, h = TVC.height;
  if (kind === 'netflix') { c.fillStyle = '#0a0606'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(w * .5, h * .55, 10, w * .5, h * .55, w * .6); g.addColorStop(0, '#5a1010'); g.addColorStop(1, '#0a0202'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#000'; const s = 1 + Math.sin(T * 3) * .03; c.beginPath(); c.ellipse(w * .5, h * .62, 70 * s, 95 * s, 0, 0, 7); c.fill(); for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(w * .5 + sx * 40, h * .4); c.lineTo(w * .5 + sx * 75, h * .18); c.lineTo(w * .5 + sx * 25, h * .36); c.fill(); }
    c.fillStyle = '#ffec3a'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(w * .5 + sx * 24, h * .5, 12, 7, sx * .3, 0, 7); c.fill(); } c.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(w * .5 - 36 + k * 14, h * .66); c.lineTo(w * .5 - 29 + k * 14, h * .74); c.lineTo(w * .5 - 22 + k * 14, h * .66); c.fill(); }
    c.fillStyle = '#e50914'; c.font = `700 46px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText('NETFLIX', 18, 12); }
  else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a8ae8'); g.addColorStop(.5, '#bfe2ff'); g.addColorStop(.5, '#4a4a52'); g.addColorStop(1, '#2a2a30'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { const y = h * .5 + ((T * 260 + k * 60) % (h * .5)); c.fillRect(w / 2 - 4, y, 8, 26); }
    c.fillStyle = '#e8203a'; c.fillRect(w / 2 - 40 + Math.sin(T * 3) * 30, h * .72, 80, 44); c.fillStyle = '#1a1a1a'; c.fillRect(w / 2 - 34 + Math.sin(T * 3) * 30, h * .72 + 8, 68, 14);
    c.fillStyle = '#2a6ad8'; c.fillRect(w / 2 + 60 + Math.sin(T * 2.2) * 40, h * .62, 60, 34);
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, w, 64); c.fillStyle = '#fff'; c.font = `700 40px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('PlayStation', 16, 34); c.textAlign = 'right'; c.fillStyle = '#ffd23f'; c.fillText('1.', w - 16, 34); }
  TVT.needsUpdate = true; }
// sofá del Wohnzimmer: asiento y ≈ 1,6, en (WZX + x, 3,2) mirando -z (hacia la tele)
const SOFA = (x) => V(WZX + x, 0, 3.4);
// tumbado boca arriba en el balancín (cabeza hacia +z): Leon con el edredón
function lieOnWippe(ch, L, tilt) { const w = hW(SP.WP); SP.WP.rotation.x = tilt; const s = ch.spec.scale || 1; put(ch, w.x, w.y + .55 + .5 * s, w.z - 2.2 * s, 0); ch.root.rotation.x = -PI / 2 - tilt; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12 }]], { T: L.T, weight: false }); return ch; }
// ---------- a: gancho y la regla (0 – 17,51 s) ----------
// 1 «In dieser Stadt»: GANCHO en la calle de noche. Mama empuja a Finn (pijama, almohada) fuera de casa; en el porche de al lado otro padre saca a su hija.
shot(0, 'W', 'hook', L => { sfS(L); const h = MY; doorOpen(h, 1);
  atDoor2(mama, h, L, .5, [[0, { aLx: .8, aRx: .8, aLe: .6, aRe: .6 }], [.2, { ...GEST.push, lean: .2 }]], 'happy', { mouth: 'open_smile' }, outRy(h) + .35, -1.2);
  const f = atDoor2(ich, h, L, 1.6 + L.lt * 2.4, [[0, { ...GEST.recoil }], [.3, { ...walkP(L.T, 1), lean: .25, aLx: .25, aLe: .2, aRx: 1.2, aRz: .6, aRe: .4 }]], 'shock', { mouth: 'o' }, null, 1.6); attach(PILLOW, f.aL.hand, [0, -1.0, .1], [0, 0, PI / 2], .6);
  const h2 = BABYH; doorOpen(h2, 1); atDoor2(ELT[1], h2, L, .4, 'wave', 'happy', { mouth: 'open_smile' }); atDoor2(KIDS[4], h2, L, 2.4 + L.lt * 1.6, walkP(L.T, 3), 'sad');
  camHouse(h, L.k, [1.4, 22, 8.5, 9, 4.4, .6, 48], [1.4, 17, 7, 7, 4.2, .4, 46]); }, [[0, 'door_open', .6], [.2, 'push', .5]]);
// 2 «schicken die Eltern ihre»: enfrente, el padre de Leon le saca de la mano y le da la almohada; Leon con el gorro de dormir, enfurruñado
shot(0.90, 'Z', null, L => { sfS(L); const h = LEONH; doorOpen(h, 1);
  const p = atDoor2(ELT[0], h, L, .6, [[0, { aRx: 1.2, aRe: .4, aLx: .3 }], [.4, 'wave']], 'happy', { mouth: 'smile' }, null, .8);
  const l = atDoor2(leon, h, L, 1.8 + L.lt * 1.4, { ...walkP(L.T, 2), lean: .1, headX: .2 }, 'sad', { mouth: 'frown' }, null, -.6);
  crowdBox(L, -6, 6, -26, -18, 3, 4, { list: KIDS.slice(10), mode: 'walk', ry: i => PI + (i - 1) * .3, expr: 'sad' });
  camHouse(h, L.k, [1.4, 15, 6, -1.5, 4, .2, 42], [1.4, 12.5, 5.6, -1, 4, .2, 40]); }, [[.1, 'footsteps', .5]]);
// 3 «Kinder jede einzelne»: grúa sobre la calle: en todas las casas se abren las puertas y salen niños; los padres dicen adiós
shot(1.96, 'F', null, L => { sfS(L); const hs = HS.filter(h => h.zc < -10 && h.zc > -120); hs.forEach((h, i) => { doorOpen(h, clamp(L.lt * 3 - i * .15)); if (i < ELT.length - 2) atDoor2(ELT[(i + 2) % ELT.length], h, L, .3, 'wave', 'happy', { mouth: 'open_smile' }); if (i < 12) atDoor2(KIDS[i], h, L, 3.4 + L.lt * 3, walkP(L.T, i), 'sad'); });
  crowdBox(L, -7, 7, -100, -30, 10, 9, { list: KIDS.slice(12), mode: 'walk', ry: i => (i % 2 ? .2 : PI - .2), expr: 'sad' });
  cm([22, 26, -20, -4, 0, -62, 46], [18, 21, -28, -4, 0, -66, 44], L.k); }, [[0, 'door_open', .4], [.3, 'crowd_murmur', .4]]);
// 4 «Nacht nach draußen»: la puerta se cierra de golpe delante de Finn, que se queda con la almohada en el porche
shot(3.30, 'S', 'punch', L => { sfS(L); const h = MY; doorOpen(h, 1 - clamp((L.lt - .15) / .2));
  const f = atDoor2(ich, h, L, 1.6, [[0, { aLx: .9, aLe: 1.7, aRx: .3 }], [.35, { ...GEST.recoil, aLx: 1.1, aLe: 1.8 }]], L.lt > .35 ? 'shock' : 'sad', { mouth: L.lt > .35 ? 'o' : 'frown' }, outRy(h) + PI + .9, -.4); attach(PILLOW, f.aL.hand, [0, -1.0, .1], [0, 0, PI / 2], .6);
  const q = doorPt(h); cm([q.x + .4, 4.4, q.z + 7.4, q.x + .9, 3.9, q.z - .2, 42], [q.x + .5, 4.2, q.z + 6.4, q.x + .9, 3.9, q.z - .2, 40], L.k); }, [[.3, 'door_slam', .9], [.35, 'lock', .4]]);
// 5 HUSS: la casa tiembla detrás de Finn, que se encoge en el césped
shot(4.36, 'C', null, L => { sfS(L); const h = MY; const f = atDoor2(ich, h, L, 9.5, { ...GEST.cower, crouch: .25 }, 'shock', { mouth: 'grimace' }); attach(PILLOW, f.aL.hand, [0, -1.0, .1], [0, 0, PI / 2], .6);
  hussFX(L); camHouse(h, L.k, [9.5, 15, 2.2, 3, 5.6, 0, 52], [9.5, 13, 2.2, 2.4, 5.6, 0, 52]); });
// 6 HUSS: toda la fila de casas tiembla; los niños de la acera dan un salto
shot(4.95, 'G', null, L => { sfS(L); crowdBox(L, -13, -9, -110, -30, 8, 5, { list: KIDS, mode: 'shock', ry: PI / 2 - .3 });
  hussFX(L, { off: 2 }); cm([12, 9, -40, -26, 8, -80, 46], [12, 9, -46, -26, 8, -84, 44], L.k); });
// 7 «Denn jeden Abend um»: en la cocina, Finn mira el despertador: 19:59
shot(5.55, 'R', null, L => { kuecheS(L); const f = sit(ich, KUX - 3.4, 2.8, -5.6, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .15 }); cara(ich, L.T, { expr: 'worried', mouth: 'frown' });
  show(UHR, KUX - 3.4, 5.5, -1.4, 0); UHR.userData.set(Math.floor(L.T * 2) % 2 ? '19:59' : '19 59');
  cm([KUX - 3.4, 9.6, 9, KUX - 3.4, 6.2, -4, 42], [KUX - 3.4, 9.0, 7, KUX - 3.4, 6.2, -4, 40], L.k); }, [[0, 'tick', .5], [.5, 'tick', .5]]);
// 8 «Punkt acht»: 20:00 (golpe de zoom); Finn da un respingo
shot(6.54, 'I', 'punch', L => { kuecheS(L); const T8 = wt(/acht/, 6); const on = L.T >= T8; sit(ich, KUX - 3.4, 2.8, -5.6, 0, L, on ? { ...GEST.shock, headX: -.1 } : { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6 }); cara(ich, L.T, { expr: on ? 'shock' : 'worried', mouth: on ? 'o' : 'frown' });
  show(UHR, KUX - 3.4, 5.5, -1.4, 0); UHR.userData.set('20:00', on ? '#ffd23f' : '#ff4a3a'); if (on) badge('gold', '20:00 UHR', W / 2, H * .2, (L.T - T8) / .3);
  cm([KUX - 3.4, 7.4, 4.6, KUX - 3.4, 6.0, -3, 40], [KUX - 3.4, 7.2, 3.8, KUX - 3.4, 6.0, -3, 38], L.k); }, [[.24, 'alarm_ring', .7]]);
// 9 «sagt Mama: „Geh schön draußen»: Mama se agacha dulcemente y señala la puerta; Finn la mira con cara de «otra vez no»
shot(7.25, 'W', null, L => { kuecheS(L); const m = pose(mama, KUX + 10, 0, 2, -.75, L, [[0, { lean: .1 }], [.25, { lean: .32, crouch: .12, aRx: 1.5, aRz: .25, aRe: .1, aLx: .5, aLe: 1.2, headZ: .15 }]], 'warm');
  talk(mama, L.T, 7.8, 9.6, 'warm'); const f = pose(ich, KUX + 6.4, 0, 4.2, .85, L, { headX: -.25, aLx: .2, aRx: .2 }, 'bored', { mouth: 'frown' });
  orb(L.k, V(KUX + 8.2, 3.6, 3.1), null, [15, .1, .12, 42], [12.5, 0, .1, 40]); }, [[.3, 'cloth', .4]]);
// 10 «spielen, Schatz.“»: en la puerta, Mama le da la almohada a Finn y le lanza un beso (corazón)
shot(8.40, 'Z', null, L => { sfS(L); const h = MY; doorOpen(h, 1); const m = atDoor2(mama, h, L, .4, [[0, { aRx: 1.3, aRe: .3, lean: .12 }], [.5, { aRx: 2.0, aRz: -.3, aRe: 1.9, headZ: .2 }]], 'warm', { mouth: L.lt > .5 ? 'smile' : 'open_smile' }, null, -.6);
  const f = atDoor2(ich, h, L, 2.2, { aLx: 1.0, aLe: 1.6, headX: .1 }, 'sad', { mouth: 'frown' }, outRy(h) + PI + 1.1, 2.0); attach(PILLOW, f.aL.hand, [0, -1.0, .1], [0, 0, PI / 2], .6);
  if (L.lt > .55) badge('heart', '', W * .42, H * .3 - (L.lt - .55) * 120, (L.lt - .55) / .3, clamp(2 - L.lt), .9);
  camHouse(h, L.k, [1.4, 13, 5.2, 7, 4.4, .8, 42], [1.4, 11, 5, 6, 4.4, .8, 40]); }, [[.55, 'kiss', .7]]);
// 11 «Dann schließt sie die Tür ab.»: dentro, Mama gira la llave con una sonrisa
shot(9.55, 'C', null, L => { flurS(L, { door: 0, h: .55, fill: 20 }); FL.sign.visible = false; show(KEYL, FLX + 1.7, 4.3, -29.25, 0); const n = WORDS.filter(w => w[0] <= L.T && /ab\.|Dreimal/.test(w[2])).length; KEYL.userData.turn(-(clamp((L.T - wt(/^ab/, 9.5)) / .25)) * PI);
  const m = pose(mama, FLX + .4, 0, -26.9, PI + 1.0, L, [[0, { aRx: 1.3, aRe: .6, aRz: -.1 }], [.6, { aRx: 1.3, aRe: .6, aRz: -.1, lean: .05 }]], 'smug', { mouth: 'smirk' });
  cm([FLX - 4.6, 5.8, -22.6, FLX + .6, 4.8, -28.2, 46], [FLX - 4.0, 5.6, -23.4, FLX + .6, 4.8, -28.2, 44], L.k); sh(V(FLX, 0, -27), 14); }, [[.7, 'key_turn', .8]]);
// 12 «Dreimal.»: primer plano de la llave: tres vueltas (1, 2, 3) — clic en cada una
shot(10.80, 'F', 'punch', L => { flurS(L, { door: 0, h: .6, fill: 22 }); FL.sign.visible = false; show(KEYL, FLX + 1.7, 4.3, -29.25, 0); const n = Math.min(3, Math.floor(L.lt / .18) + 1); const fr = clamp((L.lt % .18) / .12);
  KEYL.userData.turn(-(n - 1 + fr) * PI); for (let i = 0; i < n; i++) badge(i === 2 ? 'gold' : 'red', String(i + 1) + '×', W * (.28 + i * .22), H * .14, (L.lt - i * .18) / .2, 1, .9);
  cm([FLX + 2.4, 5.2, -24.4, FLX + 1.7, 4.3, -29.2, 34], [FLX + 2.2, 5.0, -25.2, FLX + 1.7, 4.3, -29.2, 34], L.k); sh(V(FLX, 0, -27), 10); }, [[0, 'click', .8], [.18, 'click', .8], [.36, 'click', .9]]);
// 13 «Also landet jedes Kind»: plano bajo en la calle: decenas de niños en pijama caminan hacia la cámara con almohadas y peluches
shot(11.40, 'S', null, L => { sfS(L); const z0 = -70; const ks = [leon, mia, ben, ...KIDS.slice(0, 14)]; ks.forEach((c, i) => { const x = ((i * 37) % 17) - 8, z = z0 - (i % 6) * 4.4 - Math.floor(i / 6) * 2; walk(c, L, x, z, Math.sin(i) * .15, 2.2, i, { expr: i % 3 ? 'sad' : 'bored', pose: i % 4 === 1 ? { aLx: .9, aLe: 1.6 } : {} }); if (c.teddy) c.teddy.visible = true; });
  cm([0, 4.2, z0 + 10, 0, 3.2, z0 - 8, 46], [0, 4.0, z0 + 7, 0, 3.0, z0 - 8, 44], L.k); }, [[0, 'footsteps_crowd', .5]]);
// 14 «der Stadt auf der Straße.»: grúa: niños sentados en el bordillo y en medio de la calle, aburridos
shot(12.60, 'R', null, L => { sfS(L); KIDS.slice(0, 18).forEach((c, i) => { const s = i % 2 ? 1 : -1, x = s * (9.6 - (i % 3) * 2.4), z = -40 - i * 3.8; if (i % 3 === 0) sit(c, x, .6, z, s > 0 ? -PI / 2 : PI / 2, L, { aLx: 1.0, aRx: 1.0, aLe: 1.6, aRe: 1.6, headX: .25 }); else pose(c, x, 0, z, s > 0 ? -PI / 2 + .4 : PI / 2 - .4, L, i % 3 === 1 ? { aLx: .4, aRx: .4, headX: .2 } : 'shrug', 'bored'); });
  sit(ich, -4, .1, -66, .6, L, { aLx: 1.1, aRx: 1.1, aLe: 1.7, aRe: 1.7 }); cara(ich, L.T, { expr: 'sad' });
  cm([6, 5, -50, -2, 2, -72, 44], [10, 22, -40, -1, 0, -78, 48], L.k, easeInOut); }, [[.1, 'crickets', .5]]);
// 15 «Im Schlafanzug.»: travelling por una fila de niños en pijama (rayas, lunares, cuadros, gorros de dormir, zapatillas, peluches)
shot(13.89, 'I', null, L => { sfS(L); const ks = [mia, ben, ...KIDS.slice(1, 9)]; ks.forEach((c, i) => { pose(c, 12.4, .3, -40 - i * 2.7, -PI / 2 + Math.sin(i * 3) * .25, L, i % 3 === 0 ? { aRx: 2.0, aRe: 2.3, aRz: -.35, headX: -.25 } : { headX: .05, aLx: .2 + (i % 2) * .6, aLe: (i % 2) * 1.6 }, i % 3 === 0 ? 'yawn' : i % 2 ? 'bored' : 'sad'); if (c.teddy) c.teddy.visible = true; });
  cm([4, 4.4, -40, 12.4, 3.4, -42, 42], [4, 4.4, -58, 12.4, 3.4, -60, 42], L.k, t => t); }, [[0, 'yawn', .5]]);
// 16 «Das Baby von nebenan»: en la casa de al lado, la madre saca el cochecito al porche sonriendo
shot(14.90, 'W', null, L => { sfS(L); const h = BABYH; doorOpen(h, 1); const q = dP(h, .8 + L.lt * 1.6, floorY(1)); show(KW[0], q.x, floorY(1) - .2, q.z + .6, outRy(h) - PI / 2); KW[0].userData.spin(L.lt * 3); KW[0].userData.set('awake');
  const m = atDoor2(ELT[1], h, L, -1.6 + L.lt * 1.6, { aLx: 1.4, aRx: 1.4, aLe: .5, aRe: .5, lean: .15 }, 'happy', { mouth: 'open_smile' }, null, .6);
  camHouse(h, L.k, [1.6, 16, 6, 6.5, 3.6, -.4, 42], [1.6, 13.5, 5.6, 5.5, 3.6, -.4, 40]); }, [[0, 'door_open', .6], [.2, 'stroller_roll', .6]]);
// 17 «im Kinderwagen rausgeschoben.»: el cochecito rueda solo por el camino hacia la acera; el bebé, con chupete, mira con los ojos como platos
shot(16.02, 'Z', null, L => { sfS(L); const h = BABYH; const out = 7 + L.lt * 3.2; const q = dP(h, out, 0); show(KW[0], q.x, 0, q.z + .6, outRy(h) - PI / 2); KW[0].userData.spin(L.lt * 6); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2 + Math.sin(L.T * 3) * .15;
  const b = wpos(KW[0].userData.baby); cm([b.x + 6.4, b.y + 1.8, b.z + 1.2, b.x, b.y - .3, b.z, 40], [b.x + 5.2, b.y + 1.5, b.z + .9, b.x, b.y - .3, b.z, 38], L.k); sh(b, 14); }, [[0, 'stroller_roll', .7], [.6, 'baby_coo', .6]]);
// ---------- b: Leon, los gatos, las persianas, HUSS y los tres ejemplos (17,51 – 41,45 s) ----------
// 18 «Leon nimmt seine Bettdecke mit»: Leon sale de su casa con el edredón a cuestas y bostezando
shot(17.51, 'C', null, L => { sfS(L); const h = LEONH; doorOpen(h, 1); const out = 1.2 + L.lt * 2.2;
  const l = atDoor2(leon, h, L, out, { ...walkP(L.T, 2), aLx: 1.5, aRx: 1.5, aLe: 1.2, aRe: 1.2, aLz: -.15, aRz: -.15, lean: .12 }, L.lt > .6 ? 'yawn' : 'tired', {}, null, 0); attach(DECKE, l.aR.hand, [-.9, -.3, .9], [0, PI / 2, 0], .75);
  camHouse(h, L.k, [3, 11, 5.6, 5, 4, 0, 42], [3.6, 9.5, 5.2, 4, 4, 0, 40]); }, [[.1, 'cloth', .6], [.7, 'yawn', .6]]);
// 19 «und schläft auf der Wippe.»: Leon dormido en el balancín con el edredón; el balancín se mece; zzz
shot(18.73, 'S', null, L => { sfS(L); const tilt = Math.sin(L.T * 1.4) * .06 - .04; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' });
  const w = hW(SP.WP); show(DECKE, w.x, w.y + 1.4, w.z - .6, 0).rotation.set(-tilt, PI / 2, 0); DECKE.scale.set(.85, .85, .85); zzz(hp(leon).add(V(0, 1, 0)), L.T);
  orb(L.k, V(w.x, w.y + .8, w.z), null, [15, PI / 2 + .45, .32, 42], [12.5, PI / 2 + .25, .28, 40]); sh(w, 18); }, [[0, 'snore', .6], [.3, 'creak', .4]]);
// 20 «Sogar die Katzen»: un padre en bata saca a la gata gris con los brazos estirados
shot(19.96, 'R', null, L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1); const p = atDoor2(ELT[3], h, L, .6 + L.lt * 1.2, { aLx: 1.45, aRx: 1.45, aLe: .2, aRe: .2, aLz: -.12, aRz: -.12, lean: .12 }, 'smile', { mouth: 'smile' });
  attach(KATZ2, p.aL.hand, [.75, -.9, .6], [0, -PI / 2, 0], .55 / (p.spec.scale || 1)); KATZ2.userData.set('shock'); KATZ2.userData.still(L.T);
  camHouse(h, L.k, [1.8, 10, 5, -4.4, 4.2, 0, 42], [1.8, 8.5, 4.8, -3.6, 4.2, 0, 40]); }, [[0, 'cat_meow', .7]]);
// 21 «werden rausgesetzt.»: dos gatas sentadas en el felpudo; la puerta se cierra detrás; se miran indignadas
shot(20.78, 'I', 'punch', L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1 - clamp(L.lt / .3)); const a = dP(h, 1.4, floorY(1.4), -1), b = dP(h, 1.4, floorY(1.4), 1.2);
  show(KATZ2, a.x, a.y, a.z, outRy(h) + .5, .6); KATZ2.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ2.userData.still(L.T); KATZ2.userData.head.rotation.y = L.lt > .45 ? .5 : 0;
  show(KATZ3, b.x, b.y, b.z, outRy(h) - .5, .55); KATZ3.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ3.userData.still(L.T + 1); KATZ3.userData.head.rotation.y = L.lt > .45 ? -.5 : 0;
  camHouse(h, L.k, [1.4, 6.5, 2.6, .1, 1.8, .1, 40], [1.4, 5.6, 2.4, .1, 1.8, .1, 38]); }, [[.3, 'door_slam', .8], [.4, 'cat_hiss', .5]]);
// 22 «Unser Kater geht inzwischen»: nuestro gato naranja sale solo por la puerta, cola en alto; Finn en el césped lo mira
shot(21.84, 'W', null, L => { sfS(L); const h = MY; doorOpen(h, 1); const k = dP(h, -.6 + L.lt * 2.2, floorY(1)); show(KATER, k.x, k.y, k.z - .4, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  const f = atDoor2(ich, h, L, 8.6, { headX: .2, aLx: .2, aRx: .2 }, 'confused', {}, outRy(h) + PI - .5, 3.2);
  camHouse(h, L.k, [1.6, 12, 5.2, -3.6, 2.8, .6, 42], [1.6, 10.5, 4.8, -3, 2.8, .6, 40]); }, [[0, 'cat_purr', .6]]);
// 23 «freiwillig.»: plano bajo: el gato baja los escalones, sin prisa, con cara de «ya está»
shot(23.00, 'Z', null, L => { sfS(L); const h = MY; const out = 3.4 + L.lt * 2.8; const k = dP(h, out, floorY(out)); show(KATER, k.x, k.y, k.z, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  cm([k.x + 7.4, 1.6, k.z + 2.4, k.x, 1.4, k.z, 40], [k.x + 6.2, 1.5, k.z + 1.8, k.x + 1, 1.4, k.z, 38], L.k); sh(k, 14); }, [[0, 'paw_steps', .5]]);
// 24 «Er hat genug gehört.»: primer plano del gato aburrido; mira atrás a la casa y vuelve con cara de hartazgo
shot(23.84, 'F', 'punch', L => { sfS(L); const h = MY; const k = dP(h, 8.2, 0); show(KATER, k.x, 0, k.z, outRy(h), .7); KATER.userData.still(L.T); KATER.userData.set('bored'); KATER.userData.head.rotation.y = L.lt > .25 && L.lt < .7 ? 1.1 : 0;
  const hd = wpos(KATER.userData.head); cm([hd.x + 4.2, hd.y + .3, hd.z + .4, hd.x, hd.y, hd.z, 34], [hd.x + 3.6, hd.y + .2, hd.z + .3, hd.x, hd.y, hd.z, 32], L.k); sh(hd, 10); }, [[.3, 'cat_meow_low', .5]]);
// 25 «Dann gehen überall»: primer plano de una ventana: la persiana baja
shot(25.00, 'S', null, L => { sfS(L); const h = MY; rollH(h, L.lt / .8); const q = dP(h, 0, 4.9, -h.DX + h.wid * .22 * -1);
  const wq = h.g.localToWorld(V(h.wid * .22, h.base + 3.8, h.d / 2)); cm([wq.x + 7, wq.y + .6, wq.z + 1.2, wq.x, wq.y, wq.z, 42], [wq.x + 6, wq.y + .4, wq.z + 1, wq.x, wq.y, wq.z, 40], L.k); }, [[0, 'shutter_down', .8]]);
// 26 «die Rollläden runter.»: a lo largo de la calle las persianas bajan una tras otra; quedan los niños fuera
shot(25.82, 'R', null, L => { sfS(L); HS.forEach((h, i) => rollH(h, clamp(L.lt * 1.6 - Math.abs(h.zc + 40) / 120))); crowdBox(L, -8, 8, -80, -30, 9, 21, { list: KIDS, mode: 'look', expr: 'worried', face: V(-30, 6, -55) });
  cm([10, 14, -10, -14, 5, -60, 46], [6, 12, -16, -14, 5, -64, 44], L.k); }, [[0, 'shutter_down', .6], [.4, 'shutter_down', .5]]);
// 27 «Und alle Eltern fangen an zu hussen.»: ZOOM LENTO hacia nuestra casa con todo cerrado; Finn y los niños miran en silencio
shot(26.92, 'C', 'slow', L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY;
  atDoor2(ich, h, L, 11, { aLx: .3, aLe: .4, headX: -.2 }, 'worried', { mouth: 'frown' }, outRy(h) + PI - .4, -1.5); atDoor2(mia, h, L, 12.4, { headX: -.2 }, 'worried', {}, outRy(h) + PI - .2, 2.2); atDoor2(ben, h, L, 13, { headX: -.2 }, 'worried', {}, outRy(h) + PI + .5, -4.6); mia.teddy.visible = true;
  camHouse(h, L.k, [11, 13, 4.2, .4, 6.4, 0, 52], [11, 9, 4.4, .3, 6.6, 0, 46]); }, [[0, 'crickets', .5]]);
// 28–31 HUSS ×5: las casas tiemblan
shot(28.94, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY; atDoor2(ich, h, L, 11, { ...GEST.recoil }, 'shock', { mouth: 'grimace' }, outRy(h) + PI - .4, -1.5); atDoor2(mia, h, L, 12.4, { ...GEST.hands_face }, 'shock', { mouth: 'o' }, outRy(h) + PI - .2, 2.2); mia.teddy.visible = true;
  hussFX(L); camHouse(h, L.k, [11, 9, 4.4, .3, 6.6, 0, 46], [11, 8.4, 4.4, .3, 6.6, 0, 46]); });
shot(29.53, 'G', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const tilt = Math.sin(L.T * 22) * .12; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); const w = hW(SP.WP);
  hussFX(L, { off: 1 }); cm([w.x + 30, 10, w.z + 30, w.x - 6, 6, w.z - 4, 50], [w.x + 28, 10, w.z + 28, w.x - 6, 6, w.z - 4, 50], L.k); });
shot(30.11, 'Z', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); hussFX(L, { off: 2 }); cm([0, 70, 40, 0, 0, -70, 50], [0, 66, 34, 0, 0, -72, 50], L.k); });
shot(30.57, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = BABYH; const q = dP(h, 9, 0); show(KW[0], q.x, 0, q.z, 0); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2;
  hussFX(L, { off: 3 }); const b = wpos(KW[0].userData.baby); cm([b.x + 9, b.y + 2.6, b.z + 1.6, b.x - 6, b.y + 3.2, b.z, 46], [b.x + 8, b.y + 2.4, b.z + 1.4, b.x - 6, b.y + 3.2, b.z, 46], L.k); });
// 32 «Einmal hat Papa uns bei Gewitter»: tormenta: los niños empapados en la acera bajo la lluvia; relámpagos
shot(30.98, 'F', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); HS.forEach(h => rollH(h, 1)); const c = V(12.4, 0, -66);
  [ich, mia, ben, ...KIDS.slice(0, 4)].forEach((k, i) => pose(k, 12.4 + (i % 2) * 1.2, .3, -60 - i * 2.4, -PI / 2 + (i % 3 - 1) * .3, L, { ...GEST.hug_self, aLz: -.8 + Math.sin(L.T * 30 + i) * .05 }, i % 2 ? 'sad' : 'worried', { mouth: Math.sin(L.T * 25 + i) > 0 ? 'grimace' : 'frown' }));
  lluvia(V(8, 0, -66), L.T); blitz(L, [.15, .9]); cm([3, 5, -58, 12.4, 3.6, -66, 44], [3.6, 4.8, -62, 12.4, 3.4, -68, 42], L.k); }, [[0, 'rain_heavy', .7], [.15, 'thunder', .9]]);
// 33 «rausgeschickt.»: Papa en la puerta, seco y sonriente, dice adiós y cierra; relámpago
shot(32.42, 'W', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; doorOpen(h, 1 - clamp((L.lt - .45) / .3)); const p = atDoor2(papa, h, L, .5, [[0, 'wave'], [.45, { aRx: 1.2, aRe: .4 }]], 'grin', {}, null, -.4);
  lluvia(dP(h, 4, 0), L.T); blitz(L, [.35]); camHouse(h, L.k, [.5, 10, 5.2, 3, 4.8, -.2, 42], [.5, 8.6, 5, 2.6, 4.8, -.2, 40]); }, [[.35, 'thunder', .8], [.75, 'door_close', .7]]);
// 34 «Es war sein Geburtstag.»: el porche decorado: banderines ALLES GUTE PAPA, tarta en la ventana… y nosotros fuera bajo la lluvia
shot(33.27, 'I', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; const w = h.g.localToWorld(V(h.DX + .6, h.base + 7.9, h.d / 2 + 3)); show(WIMPEL, w.x, w.y, w.z, outRy(h)).scale.setScalar(.62);
  const t = h.g.localToWorld(V(h.wid * .22, h.base + 1.7, h.d / 2 + .6)); show(TORTE, t.x, t.y, t.z, 0, .9); HERZ.slice(0, 2).forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i ? 3.4 : -3.4), h.base + .2, h.d / 2 + 4.4)); show(b, p.x, p.y, p.z, 0, .6); });
  lluvia(dP(h, 4, 0), L.T); camHouse(h, L.k, [1, 14, 6.2, 2, 6.2, 1.2, 44], [1, 11.5, 6.4, 1.6, 6.4, 1.2, 42]); }, [[0, 'rain_heavy', .5], [.3, 'party_horn', .5]]);
// 35 «Am Valentinstag»: la puerta con globos de corazón y el calendario con el 14 de febrero marcado
shot(34.47, 'C', 'punch', L => { sfS(L); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.feb, c.x, c.y, c.z, outRy(h), .8);
  HERZ.forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i % 2 ? 3.2 : -3.2), h.base + .2 - 1.6, h.d / 2 + 1 + Math.floor(i / 2) * 1.6)); show(b, p.x, p.y, p.z, 0, .62); b.userData.h.rotation.y = Math.sin(L.T * 1.5 + i) * .3; });
  camHouse(h, L.k, [0, 9, 5.2, .2, 4.8, 0, 44], [0, 7.6, 5, .2, 4.8, 0, 42]); }, [[0, 'pop', .6]]);
// 36 «mussten wir das ganze Wochenende»: de día: los niños, en pijama, desayunan sentados en el bordillo; SA → SO
shot(35.29, 'S', null, L => { sfS(L, 'day'); HS.forEach(h => rollH(h, 1)); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => sit(k, 11.2 - (i % 2) * .2, .6, -52 - i * 2.6, -PI / 2, L, { aLx: 1.3, aRx: .4 + Math.max(0, Math.sin(L.T * 4 + i)) * 1.2, aRe: 1.8, aLe: 1.6, headX: .1 })); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => cara(k, L.T, { expr: i % 2 ? 'bored' : 'tired' }));
  badge('tag', L.lt < .7 ? 'SAMSTAG' : 'SONNTAG', W / 2, H * .17, 1); cm([2, 5.4, -48, 11.6, 3, -60, 44], [2.6, 5.2, -54, 11.6, 3, -64, 42], L.k); }, [[0, 'birds', .6], [.7, 'clock_tick_fast', .5]]);
// 37 «draußen bleiben.»: de noche otra vez: todos dormidos en el césped con edredones
shot(36.75, 'R', null, L => { sfS(L); const h = MY; HS.forEach(hh => rollH(hh, 1)); [ich, leon, mia].forEach((k, i) => { const p = dP(h, 9 + i * 2.6, 0, -3 + i * 3); put(k, p.x, .5, p.z, 0); k.root.rotation.set(-PI / 2, 0, 0, 'YXZ'); k.root.rotation.y = PI / 2; k.blob.visible = false; actuar(k, 0, [[0, { aLz: .1, aRz: .1 }]], { T: L.T, weight: false }); cara(k, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' }); });
  const d = dP(h, 11.6, .6, 0); show(DECKE, d.x, .4, d.z, PI / 2).scale.set(1.6, 1, 2.2); zzz(dP(h, 11, 3, 0), L.T); camHouse(h, L.k, [11, 9, 7.6, 3, 1, 0, 44], [11, 8, 7, 2.6, 1, 0, 42]); }, [[0, 'snore',.5], [.2, 'crickets', .5]]);
// 38 «Und deshalb kriegt jeden November»: otoño: hojas cayendo, el calendario pasa a NOVIEMBRE
shot(37.65, 'Z', null, L => { sfS(L, 'dusk'); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.nov, c.x, c.y, c.z, outRy(h), .8); leaves(c, L.T, 40, 8);
  camHouse(h, L.k, [0, 9, 5.4, .4, 4.8, 0, 44], [0, 7.4, 5, .2, 4.8, 0, 40]); }, [[0, 'wind', .6], [.2, 'paper_flip', .7]]);
// 39 «die halbe Straße»: a lo largo de la calle salen cochecitos con bebés de muchas casas; hojas
shot(39.07, 'W', null, L => { sfS(L, 'dusk'); const hs = HS.filter(h => h.zc < -5 && h.zc > -130).slice(0, 5); hs.forEach((h, i) => { doorOpen(h, 1); const out = 6 + L.lt * 2.4; const q = dP(h, out, 0); show(KW[i], q.x, 0, q.z, outRy(h) - PI / 2); KW[i].userData.spin(L.lt * 5); KW[i].userData.set(i % 2 ? 'sleep' : 'awake'); atDoor2(ELT[i + 3], h, L, out - 3.4, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, lean: .15, ...walkP(L.T, i) }, 'happy', { mouth: 'open_smile' }); });
  leaves(V(0, 0, -60), L.T, 40, 30); cm([4, 8, 6, -6, 2, -60, 44], [2, 7.4, -2, -6, 2, -64, 42], L.k); }, [[0, 'stroller_roll', .6], [.3, 'baby_coo', .5]]);
// 40 «ein kleines Geschwisterchen.»: un niño mira al bebé nuevo del cochecito con cara de «¿de dónde ha salido?»; +1
shot(40.03, 'F', null, L => { sfS(L, 'dusk'); const c = V(12.4, .3, -50); show(KW[1], c.x, .3, c.z, PI); KW[1].userData.set('awake'); KW[1].userData.baby.rotation.y = PI / 2 - .4;
  const k = pose(KIDS[3], c.x - .2, .3, c.z - 4.4, 0, L, [[0, { headX: .35, lean: .15 }], [.5, { ...GEST.shrug }]], 'confused'); pop3('green', '+1', V(c.x, 6.5, c.z), L, .3);
  leaves(c, L.T, 30, 10); orb(L.k, V(c.x, 3.4, c.z - 2), null, [12, -PI / 2 - .35, .14, 40], [10, -PI / 2 - .2, .12, 38]); sh(c, 14); }, [[.3, 'pop', .6], [.4, 'baby_laugh', .6]]);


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
window.DBG = { THREE, applyPose, hp, ich, cam, renderer, composer, bloom, sun, grade, scene, camera, SF, SP, FL };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
