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
{ const wm = mat(0xffffff, { map: (() => { const t = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#e8d8b8'; c.fillRect(0, 0, w, h); c.fillStyle = '#dccaa8'; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 6, h); }, true); t.repeat.set(4, 1); t.wrapS = THREE.RepeatWrapping; return t; })(), roughness: .9 }); box(32, 14, .4, wm, 0, WZ.g, 0, 7, 11.8);
  const pic = textPlane(7, 4.6, 280, 184, (c, w, h) => { c.fillStyle = '#8a5a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#9ad0f4'; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = '#3a8a3a'; c.fillRect(10, h * .65, w - 20, h * .35 - 10); for (const [x, col, hh] of [[.3, '#f4b8d0', 60], [.5, '#2a6ad8', 80], [.62, '#ffd23f', 50], [.75, '#7ad8b0', 48]]) { c.fillStyle = col; c.fillRect(w * x - 14, h * .65 - hh, 28, hh); c.fillStyle = '#f2c8a8'; c.fillRect(w * x - 12, h * .65 - hh - 26, 24, 24); } });
  pic.position.set(-5, 8, 11.55); pic.rotation.y = PI; WZ.g.add(pic); const lampW = box(1.2, 1.6, .6, new THREE.MeshStandardMaterial({ color: 0xffe8c0, emissive: 0xffc880, emissiveIntensity: 1.2 }), .2, WZ.g, 7, 8, 11.3); }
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
function sfS(L, t = 'night', o = {}) { use('SF'); POST.push(() => { const c = camera.position, tt = CAMT, dx = tt.x - c.x, dz = tt.z - c.z, L2 = dx * dx + dz * dz || 1; for (const l of [...SF.LAMPS, ...SP.LP, ...SF.FURN]) { const p = hW(l); const u = clamp(((p.x - c.x) * dx + (p.z - c.z) * dz) / L2); const d = Math.hypot(c.x + dx * u - p.x, c.z + dz * u - p.z); const r = SF.FURN.includes(l) ? 4.2 : 3.4; if (((d < r && u < .9) || (r > 4 && Math.hypot(p.x - c.x, p.z - c.z) < 9)) && Math.hypot(p.x - c.x, p.z - c.z) < 60 && l.visible) { l.visible = false; HIDDEN.push(l); } } });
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
    c.fillStyle = '#e50914'; c.font = `700 50px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText('NETFLIX', w / 2, 12); }
  else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a8ae8'); g.addColorStop(.5, '#bfe2ff'); g.addColorStop(.5, '#4a4a52'); g.addColorStop(1, '#2a2a30'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { const y = h * .5 + ((T * 260 + k * 60) % (h * .5)); c.fillRect(w / 2 - 4, y, 8, 26); }
    c.fillStyle = '#e8203a'; c.fillRect(w / 2 - 40 + Math.sin(T * 3) * 30, h * .72, 80, 44); c.fillStyle = '#1a1a1a'; c.fillRect(w / 2 - 34 + Math.sin(T * 3) * 30, h * .72 + 8, 68, 14);
    c.fillStyle = '#2a6ad8'; c.fillRect(w / 2 + 60 + Math.sin(T * 2.2) * 40, h * .62, 60, 34);
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, w, 64); c.fillStyle = '#fff'; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PlayStation', w / 2, 34); }
  TVT.needsUpdate = true; }
// sofá del Wohnzimmer: asiento y ≈ 1,6, en (WZX + x, 3,2) mirando -z (hacia la tele)
const SOFA = (x) => V(WZX + x, 0, 3.4);
// tumbado boca arriba en el balancín (cabeza hacia +z): Leon con el edredón
function lieOnWippe(ch, L, tilt) { const w = hW(SP.WP); SP.WP.rotation.x = tilt; const s = ch.spec.scale || 1; put(ch, w.x, w.y + .55 + .5 * s, w.z + 2.6, 0); ch.root.rotation.x = -PI / 2 - tilt; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12 }]], { T: L.T, weight: false }); return ch; }
// pensar sin taparse la cara: rascarse la cabeza / dedo en la sien
const PENSAR = { aRx: 2.55, aRz: .55, aRe: 1.75, aLx: .5, aLz: -.2, aLe: 1.1, headZ: .16, headX: -.12 };
const PENSAR2 = { aLx: 2.55, aLz: .55, aLe: 1.75, aRx: .5, aRz: -.2, aRe: 1.1, headZ: -.16, headX: -.12 };
// pasillo de casa (FL): un niño ante la puerta de los padres, con la mano en el picaporte; cámara junto a la bisagra mirándole a la cara
function anDerTuer(ch, L, reach = 1, o = {}) { const z = o.z ?? -27.3; const c = pose(ch, FLX + 1.9, 0, z, PI + .75, L, { aRx: lerp(.4, 1.5, reach), aRe: lerp(.3, .25, reach), aRz: lerp(.1, -.05, reach), lean: .08 * reach, headY: o.headY ?? .35, ...(o.pose || {}) }, o.expr || 'determined', o.ex || { mouth: 'flat' }); if (c.teddy) c.teddy.visible = false; return c; }
function flCam(L, ch, d0 = 1, d1 = .85, dy = 0) { const h = hp(ch); const a = V(FLX - 4.6, h.y + .9 + dy, -28.9), b = V(h.x - .3, h.y - .5, h.z); b.y -= .2; const p0 = b.clone().lerp(a, d0), p1 = b.clone().lerp(a, d1); cm([p0.x, p0.y, p0.z, b.x, b.y, b.z, 50], [p1.x, p1.y, p1.z, b.x, b.y, b.z, 48], L.k); sh(V(FLX, 0, -27), 12); }

// objeto sujeto en la mano (en el mundo), de cara a la cámara (se coloca en POST, cuando la cámara ya está puesta)
function enMano(obj, hand, s = .8, dy = -.5) { obj.visible = true; obj.scale.setScalar(s); POST.push(() => { const p = wpos(hand); obj.position.set(p.x, p.y + dy, p.z); obj.lookAt(camera.position.x, p.y + dy, camera.position.z); }); }
// ---------- a: gancho y la regla (0 – 17,51 s) ----------
// 1 «In dieser Stadt»: GANCHO en la calle de noche. Mama empuja a Finn (pijama, almohada) fuera de casa; en el porche de al lado otro padre saca a su hija.
shot(0, 'W', 'hook', L => { sfS(L); const h = MY; doorOpen(h, 1);
  atDoor2(mama, h, L, .5, [[0, { aLx: .8, aRx: .8, aLe: .6, aRe: .6 }], [.2, { ...GEST.push, lean: .2 }]], 'happy', { mouth: 'open_smile' }, outRy(h) + .35, -1.2);
  const f = atDoor2(ich, h, L, 1.6 + L.lt * 2.4, [[0, { ...GEST.recoil }], [.3, { ...walkP(L.T, 1), lean: .25, aLx: .25, aLe: .2, aRx: 1.2, aRz: .6, aRe: .4 }]], 'shock', { mouth: 'o' }, null, 1.6); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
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
shot(3.30, 'S', 'punch', L => { sfS(L); const h = MY; doorOpen(h, .45 * (1 - clamp((L.lt - .05) / .25)));
  const f = atDoor2(ich, h, L, 1.6, [[0, { aLx: .9, aLe: 1.7, aRx: .3 }], [.35, { ...GEST.recoil, aLx: 1.1, aLe: 1.8 }]], L.lt > .35 ? 'shock' : 'sad', { mouth: L.lt > .35 ? 'o' : 'frown' }, outRy(h) + PI + .9, -.4); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  const q = doorPt(h); cm([q.x + 1.0, 4.4, q.z + 7.6, q.x + 1.3, 3.9, q.z - .3, 44], [q.x + 1.1, 4.2, q.z + 6.8, q.x + 1.3, 3.9, q.z - .3, 42], L.k); }, [[.3, 'door_slam', .9], [.35, 'lock', .4]]);
// 5 HUSS: la casa tiembla detrás de Finn, que se encoge en el césped
shot(4.36, 'C', null, L => { sfS(L); const h = MY; const f = atDoor2(ich, h, L, 7.2, { ...GEST.cower, crouch: .25 }, 'shock', { mouth: 'grimace' }, outRy(h) - .25); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  hussFX(L); camHouse(h, L.k, [7.2, 13, 1.2, 1.6, 6.2, 0, 58], [7.2, 11.8, 1.2, 1.4, 6.4, 0, 58]); });
// 6 HUSS: toda la fila de casas tiembla; los niños de la acera dan un salto
shot(4.95, 'G', null, L => { sfS(L); crowdBox(L, -13, -9, -110, -30, 8, 5, { list: KIDS, mode: 'shock', ry: PI / 2 - .3 });
  hussFX(L, { off: 2 }); cm([12, 9, -40, -26, 8, -80, 46], [12, 9, -46, -26, 8, -84, 44], L.k); });
// 7 «Denn jeden Abend um»: en la cocina, Finn mira el despertador: 19:59
shot(5.55, 'R', null, L => { kuecheS(L); const f = sit(ich, KUX - 3.4, 2.8, -5.6, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .15 }); cara(ich, L.T, { expr: 'worried', mouth: 'frown' });
  show(UHR, KUX - .6, 5.5, -2.2, -.5); UHR.userData.set(Math.floor(L.T * 2) % 2 ? '19:59' : '19 59');
  cm([KUX - 1.6, 9.6, 3.6, KUX - 2.4, 6.6, -4.4, 44], [KUX - 1.8, 9.3, 2.6, KUX - 2.4, 6.6, -4.4, 42], L.k); }, [[0, 'tick', .5], [.5, 'tick', .5]]);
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
  const f = atDoor2(ich, h, L, 2.2, { aLx: 1.0, aLe: 1.6, headX: .1 }, 'sad', { mouth: 'frown' }, outRy(h) + PI + 1.1, 2.0); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  if (L.lt > .55) badge('heart', '', W * .42, H * .3 - (L.lt - .55) * 120, (L.lt - .55) / .3, clamp(2 - L.lt), .9);
  camHouse(h, L.k, [1.4, 13, 5.2, 7, 4.4, .8, 42], [1.4, 11, 5, 6, 4.4, .8, 40]); }, [[.55, 'kiss', .7]]);
// 11 «Dann schließt sie die Tür ab.»: dentro, Mama gira la llave con una sonrisa
shot(9.55, 'C', null, L => { flurS(L, { door: 0, h: .55, fill: 20 }); FL.sign.visible = false; show(KEYL, FLX + 1.7, 4.3, -29.25, 0); const n = WORDS.filter(w => w[0] <= L.T && /ab\.|Dreimal/.test(w[2])).length; KEYL.userData.turn(-(clamp((L.T - wt(/^ab/, 9.5)) / .25)) * PI);
  const m = pose(mama, FLX + .4, 0, -26.9, PI + 1.35, L, [[0, { aRx: 1.3, aRe: .6, aRz: -.1 }], [.6, { aRx: 1.3, aRe: .6, aRz: -.1, lean: .05 }]], 'smug', { mouth: 'smirk' });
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
  cm([2, 6, -50, -2, 2, -72, 44], [6, 22, -40, -1, 0, -78, 48], L.k, easeInOut); }, [[.1, 'crickets', .5]]);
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
  const l = atDoor2(leon, h, L, out, { ...walkP(L.T, 2), aRx: -.45, aRz: .25, aRe: .1, lean: .18 }, L.lt > .6 ? 'yawn' : 'tired', {}, null, 0); const dq = dP(h, out - 3.2, floorY(out - 3.2) + .3, .9); show(DECKE, dq.x, dq.y, dq.z, outRy(h) + .2).rotation.x = .25; DECKE.scale.setScalar(.8); DECKE.userData.pillow.visible = false; l.teddy && (l.teddy.visible = false);
  camHouse(h, L.k, [2.4, 12, 5.4, 5.5, 3.6, .3, 42], [3.2, 10.5, 5.2, 4.5, 3.6, .3, 40]); }, [[.1, 'cloth', .6], [.7, 'yawn', .6]]);
// 19 «und schläft auf der Wippe.»: Leon dormido en el balancín con el edredón; el balancín se mece; zzz
shot(18.73, 'S', null, L => { sfS(L); const tilt = Math.sin(L.T * 1.4) * .06 - .04; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' });
  const w = hW(SP.WP); show(DECKE, w.x, w.y + 1.05 - Math.sin(tilt) * 3, w.z + 1.2, 0).rotation.set(-tilt, PI / 2, 0); DECKE.scale.set(.62, .55, .7); DECKE.userData.pillow.visible = false; const hd = hp(leon); show(PILLOW, hd.x, hd.y - .7, hd.z - .2, 0, .6); zzz(hd.clone().add(V(0, 1.2, 0)), L.T);
  cm([w.x + 8.5, w.y + 4.4, hd.z + 1.4, w.x, hd.y - .3, hd.z + 1.1, 44], [w.x + 7.4, w.y + 4.0, hd.z + 1.3, w.x, hd.y - .3, hd.z + 1.1, 42], L.k); sh(w, 16); }, [[0, 'snore', .6], [.3, 'creak', .4]]);
// 20 «Sogar die Katzen»: un padre en bata saca a la gata gris con los brazos estirados
shot(19.96, 'R', null, L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1); const p = atDoor2(ELT[3], h, L, .6 + L.lt * 1.2, { aLx: 1.45, aRx: 1.45, aLe: .2, aRe: .2, aLz: -.12, aRz: -.12, lean: .12 }, 'smile', { mouth: 'smile' });
  const hm = wpos(p.aL.hand).lerp(wpos(p.aR.hand), .5); show(KATZ2, hm.x + h.side * -.4, hm.y - 1.5, hm.z, outRy(h), .55); KATZ2.userData.set('shock'); KATZ2.userData.still(L.T); KATZ2.userData.legs.forEach((l, i) => l.rotation.x = .5 + Math.sin(L.T * 14 + i) * .4);
  camHouse(h, L.k, [1.8, 11, 4.6, -5, 3.8, 0, 42], [1.8, 9.5, 4.4, -4.2, 3.8, 0, 40]); }, [[0, 'cat_meow', .7]]);
// 21 «werden rausgesetzt.»: dos gatas sentadas en el felpudo; la puerta se cierra detrás; se miran indignadas
shot(20.78, 'I', 'punch', L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1 - clamp(L.lt / .3)); const a = dP(h, 1.4, floorY(1.4), -1), b = dP(h, 1.4, floorY(1.4), 1.2);
  show(KATZ2, a.x, a.y, a.z, outRy(h) + .5, .6); KATZ2.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ2.userData.still(L.T); KATZ2.userData.head.rotation.y = L.lt > .45 ? .5 : 0;
  show(KATZ3, b.x, b.y, b.z, outRy(h) - .5, .55); KATZ3.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ3.userData.still(L.T + 1); KATZ3.userData.head.rotation.y = L.lt > .45 ? -.5 : 0;
  camHouse(h, L.k, [1.4, 8.5, 3.6, .1, 2.6, .1, 42], [1.4, 7.4, 3.4, .1, 2.6, .1, 40]); KATZ2.rotation.y = faceTo(KATZ2.position, camera.position) + .35; KATZ3.rotation.y = faceTo(KATZ3.position, camera.position) - .35; }, [[.3, 'door_slam', .8], [.4, 'cat_hiss', .5]]);
// 22 «Unser Kater geht inzwischen»: nuestro gato naranja sale solo por la puerta, cola en alto; Finn en el césped lo mira
shot(21.84, 'W', null, L => { sfS(L); const h = MY; doorOpen(h, 1); const k = dP(h, -.6 + L.lt * 2.2, floorY(1)); show(KATER, k.x, k.y, k.z - .4, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  const f = atDoor2(ich, h, L, 8.6, { headX: .2, aLx: .2, aRx: .2 }, 'confused', {}, outRy(h) + PI - .5, 3.2);
  camHouse(h, L.k, [1.6, 12, 5.2, -3.6, 2.8, .6, 42], [1.6, 10.5, 4.8, -3, 2.8, .6, 40]); }, [[0, 'cat_purr', .6]]);
// 23 «freiwillig.»: plano bajo: el gato baja los escalones, sin prisa, con cara de «ya está»
shot(23.00, 'Z', null, L => { sfS(L); const h = MY; const out = 3.4 + L.lt * 2.8; const k = dP(h, out, floorY(out)); show(KATER, k.x, k.y, k.z, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  cm([k.x + 7.4, 1.6, k.z + 2.4, k.x, 1.4, k.z, 40], [k.x + 6.2, 1.5, k.z + 1.8, k.x + 1, 1.4, k.z, 38], L.k); sh(k, 14); }, [[0, 'paw_steps', .5]]);
// 24 «Er hat genug gehört.»: primer plano del gato aburrido; mira atrás a la casa y vuelve con cara de hartazgo
shot(23.84, 'F', 'punch', L => { sfS(L); const h = MY; const k = dP(h, 8.2, 0); show(KATER, k.x, 0, k.z, outRy(h), .7); KATER.userData.still(L.T); KATER.userData.set('bored'); KATER.userData.head.rotation.y = L.lt > .25 && L.lt < .7 ? .55 : 0;
  const hd = wpos(KATER.userData.head); cm([hd.x + 4.2, hd.y + .3, hd.z + .4, hd.x, hd.y, hd.z, 34], [hd.x + 3.6, hd.y + .2, hd.z + .3, hd.x, hd.y, hd.z, 32], L.k); sh(hd, 10); }, [[.3, 'cat_meow_low', .5]]);
// 25 «Dann gehen überall»: primer plano de una ventana: la persiana baja
shot(25.00, 'S', null, L => { sfS(L); const h = MY; rollH(h, L.lt / .8); const q = dP(h, 0, 4.9, -h.DX + h.wid * .22 * -1);
  const wq = h.g.localToWorld(V(h.wid * .24, h.base + 7.4 + 3.6, h.d / 2)); cm([wq.x + 9, wq.y + .4, wq.z + 1.6, wq.x, wq.y - .3, wq.z, 42], [wq.x + 7.8, wq.y + .3, wq.z + 1.3, wq.x, wq.y - .3, wq.z, 40], L.k); }, [[0, 'shutter_down', .8]]);
// 26 «die Rollläden runter.»: a lo largo de la calle las persianas bajan una tras otra; quedan los niños fuera
shot(25.82, 'R', null, L => { sfS(L); HS.forEach((h, i) => rollH(h, clamp(L.lt * 1.6 - Math.abs(h.zc + 40) / 120))); crowdBox(L, -8, 8, -80, -30, 9, 21, { list: KIDS, mode: 'look', expr: 'worried', face: V(-30, 6, -55) });
  cm([10, 14, -10, -14, 5, -60, 46], [6, 12, -16, -14, 5, -64, 44], L.k); }, [[0, 'shutter_down', .6], [.4, 'shutter_down', .5]]);
// 27 «Und alle Eltern fangen an zu hussen.»: ZOOM LENTO hacia nuestra casa con todo cerrado; Finn y los niños miran en silencio
shot(26.92, 'C', 'slow', L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY;
  atDoor2(ich, h, L, 11, { aLx: .3, aLe: .4, headX: -.2 }, 'worried', { mouth: 'frown' }, outRy(h) + PI - 1.0, -3.2); atDoor2(mia, h, L, 12.4, { headX: -.2 }, 'worried', {}, outRy(h) + PI + 1.0, 3.2); atDoor2(ben, h, L, 13.6, { headX: -.2 }, 'worried', {}, outRy(h) + PI - 1.1, -6.6); mia.teddy.visible = true;
  camHouse(h, L.k, [11, 17, 3.6, .4, 6.4, 0, 52], [11, 12.5, 3.6, .3, 6.6, 0, 48]); }, [[0, 'crickets', .5]]);
// 28–31 HUSS ×5: las casas tiemblan
shot(28.94, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY; atDoor2(ich, h, L, 11, { ...GEST.recoil }, 'shock', { mouth: 'grimace' }, outRy(h) + PI - 1.0, -3.2); atDoor2(mia, h, L, 12.4, { ...GEST.shock }, 'shock', { mouth: 'o' }, outRy(h) + PI + 1.0, 3.2); mia.teddy.visible = true;
  hussFX(L); camHouse(h, L.k, [11, 12.5, 3.6, .3, 6.6, 0, 48], [11, 11.6, 3.6, .3, 6.6, 0, 48]); });
shot(29.53, 'G', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const tilt = Math.sin(L.T * 22) * .12; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); const w = hW(SP.WP);
  hussFX(L, { off: 1 }); cm([w.x + 16, 7, w.z + 12, w.x - 2, 4, w.z - 3, 50], [w.x + 15, 7, w.z + 11, w.x - 2, 4, w.z - 3, 50], L.k); });
shot(30.11, 'Z', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); hussFX(L, { off: 2 }); cm([0, 70, 40, 0, 0, -70, 50], [0, 66, 34, 0, 0, -72, 50], L.k); });
shot(30.57, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = BABYH; const q = dP(h, 9, 0); show(KW[0], q.x, 0, q.z, 0); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2;
  hussFX(L, { off: 3 }); const b = wpos(KW[0].userData.baby); cm([b.x + 9, b.y + 1.4, b.z + 1.6, b.x - 6, b.y + 4.6, b.z, 50], [b.x + 8, b.y + 1.3, b.z + 1.4, b.x - 6, b.y + 4.6, b.z, 50], L.k); });
// 32 «Einmal hat Papa uns bei Gewitter»: tormenta: los niños empapados en la acera bajo la lluvia; relámpagos
shot(30.98, 'F', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); HS.forEach(h => rollH(h, 1)); const c = V(12.4, 0, -66);
  [ich, mia, ben, ...KIDS.slice(0, 4)].forEach((k, i) => pose(k, 12.4 + (i % 2) * 1.2, .3, -60 - i * 2.4, -PI / 2 + (i % 3 - 1) * .3, L, { ...GEST.hug_self, aLz: -.8 + Math.sin(L.T * 30 + i) * .05 }, i % 2 ? 'sad' : 'worried', { mouth: Math.sin(L.T * 25 + i) > 0 ? 'grimace' : 'frown' }));
  lluvia(V(8, 0, -66), L.T); blitz(L, [.15, .9]); cm([3, 5, -58, 12.4, 3.6, -66, 44], [3.6, 4.8, -62, 12.4, 3.4, -68, 42], L.k); }, [[0, 'rain_heavy', .7], [.15, 'thunder', .9]]);
// 33 «rausgeschickt.»: Papa en la puerta, seco y sonriente, dice adiós y cierra; relámpago
shot(32.42, 'W', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; doorOpen(h, 1 - clamp((L.lt - .45) / .3)); const p = atDoor2(papa, h, L, .5, [[0, 'wave'], [.45, { aRx: 1.2, aRe: .4 }]], 'grin', {}, null, -.4);
  lluvia(dP(h, 4, 0), L.T); blitz(L, [.35]); camHouse(h, L.k, [.5, 10, 5.2, 3, 4.8, -.2, 42], [.5, 8.6, 5, 2.6, 4.8, -.2, 40]); }, [[.35, 'thunder', .8], [.75, 'door_close', .7]]);
// 34 «Es war sein Geburtstag.»: el porche decorado: banderines ALLES GUTE PAPA, tarta en la ventana… y nosotros fuera bajo la lluvia
shot(33.27, 'I', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; const w = h.g.localToWorld(V(h.DX + 1.6, h.base + 6.1, h.d / 2 + 4.5)); show(WIMPEL, w.x, w.y, w.z, outRy(h)).scale.setScalar(.7);
  const t = h.g.localToWorld(V(h.DX + 3.4, h.base + .25, h.d / 2 + 2)); show(TORTE, t.x, t.y, t.z, 0, 1.1); HERZ.slice(0, 2).forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i ? 4.6 : -3.2), h.base + .2, h.d / 2 + 4.4)); show(b, p.x, p.y, p.z, 0, .5); });
  lluvia(dP(h, 4, 0), L.T); camHouse(h, L.k, [3, 14, 4.6, 2, 4.8, 1.2, 46], [3, 11.5, 4.6, 1.6, 4.8, 1.2, 44]); }, [[0, 'rain_heavy', .5], [.3, 'party_horn', .5]]);
// 35 «Am Valentinstag»: la puerta con globos de corazón y el calendario con el 14 de febrero marcado
shot(34.47, 'C', 'punch', L => { sfS(L); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.feb, c.x, c.y, c.z, outRy(h), .8);
  HERZ.forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i % 2 ? 2.6 + Math.floor(i / 2) * .9 : -2.6 - Math.floor(i / 2) * .9), h.base + .2, h.d / 2 + 1.2 + Math.floor(i / 2) * 1.2)); show(b, p.x, p.y, p.z, 0, .55); b.userData.h.rotation.y = Math.sin(L.T * 1.5 + i) * .3; });
  camHouse(h, L.k, [0, 11, 5.2, .2, 5.2, 0, 46], [0, 9.4, 5, .2, 5.2, 0, 44]); }, [[0, 'pop', .6]]);
// 36 «mussten wir das ganze Wochenende»: de día: los niños, en pijama, desayunan sentados en el bordillo; SA → SO
shot(35.29, 'S', null, L => { sfS(L, 'day'); HS.forEach(h => rollH(h, 1)); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => sit(k, 11.2 - (i % 2) * .2, .6, -52 - i * 2.6, -PI / 2, L, { aLx: 1.3, aRx: .4 + Math.max(0, Math.sin(L.T * 4 + i)) * 1.2, aRe: 1.8, aLe: 1.6, headX: .1 })); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => cara(k, L.T, { expr: i % 2 ? 'bored' : 'tired' }));
  badge('tag', L.lt < .7 ? 'SAMSTAG' : 'SONNTAG', W / 2, H * .17, 1); cm([2, 5.4, -48, 11.6, 3, -60, 44], [2.6, 5.2, -54, 11.6, 3, -64, 42], L.k); }, [[0, 'birds', .6], [.7, 'clock_tick_fast', .5]]);
// 37 «draußen bleiben.»: de noche otra vez: todos dormidos en el césped con edredones
shot(36.75, 'R', null, L => { sfS(L); const h = MY; HS.forEach(hh => rollH(hh, 1)); [ich, leon, mia].forEach((k, i) => { const p = dP(h, 9 + i * 2.6, 0, -3 + i * 3); put(k, p.x, .5, p.z, 0); k.root.rotation.set(-PI / 2, 0, 0, 'YXZ'); k.root.rotation.y = PI / 2; k.blob.visible = false; actuar(k, 0, [[0, { aLz: .1, aRz: .1 }]], { T: L.T, weight: false }); cara(k, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' }); });
  const d = dP(h, 11.6, .6, 0); show(DECKE, d.x, .4, d.z, PI / 2).scale.set(1.6, 1, 2.2); DECKE.userData.pillow.visible = false; zzz(dP(h, 11, 3, 0), L.T); camHouse(h, L.k, [11, 9, 7.6, 3, 1, 0, 44], [11, 8, 7, 2.6, 1, 0, 42]); }, [[0, 'snore',.5], [.2, 'crickets', .5]]);
// 38 «Und deshalb kriegt jeden November»: otoño: hojas cayendo, el calendario pasa a NOVIEMBRE
shot(37.65, 'Z', null, L => { sfS(L, 'dusk'); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.nov, c.x, c.y, c.z, outRy(h), .8); leaves(c, L.T, 40, 8);
  camHouse(h, L.k, [0, 9, 5.4, .4, 4.8, 0, 44], [0, 7.4, 5, .2, 4.8, 0, 40]); }, [[0, 'wind', .6], [.2, 'paper_flip', .7]]);
// 39 «die halbe Straße»: a lo largo de la calle salen cochecitos con bebés de muchas casas; hojas
shot(39.07, 'W', null, L => { sfS(L, 'dusk'); const hs = HS.filter(h => h.zc < -5 && h.zc > -130).slice(0, 5); hs.forEach((h, i) => { doorOpen(h, 1); const out = 6 + L.lt * 2.4; const q = dP(h, out, 0); show(KW[i], q.x, 0, q.z, outRy(h) - PI / 2); KW[i].userData.spin(L.lt * 5); KW[i].userData.set(i % 2 ? 'sleep' : 'awake'); atDoor2(ELT[i + 3], h, L, out - 3.4, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, lean: .15, ...walkP(L.T, i) }, 'happy', { mouth: 'open_smile' }); });
  leaves(V(-10, 0, -40), L.T, 40, 20); cm([2, 6.5, -8, -14, 2.6, -40, 44], [0, 6, -14, -14, 2.6, -44, 42], L.k); }, [[0, 'stroller_roll', .6], [.3, 'baby_coo', .5]]);
// 40 «ein kleines Geschwisterchen.»: un niño mira al bebé nuevo del cochecito con cara de «¿de dónde ha salido?»; +1
shot(40.03, 'F', null, L => { sfS(L, 'dusk'); const c = V(12.4, .3, -50); show(KW[1], c.x, .3, c.z, PI); KW[1].userData.set('awake'); KW[1].userData.baby.rotation.y = PI / 2 - .4;
  const k = pose(KIDS[3], c.x - .2, .3, c.z - 4.4, 0, L, [[0, { headX: .35, lean: .15 }], [.5, { ...GEST.shrug }]], 'confused'); pop3('green', '+1', V(c.x, 6.5, c.z), L, .3);
  leaves(c, L.T, 30, 10); orb(L.k, V(c.x, 3.4, c.z - 2), null, [12, -PI / 2 - .35, .14, 40], [10, -PI / 2 - .2, .12, 38]); sh(c, 14); }, [[.3, 'pop', .6], [.4, 'baby_laugh', .6]]);
// ---------- c: las teorías, mamá y papá, la reunión en la Wippe (41,45 – 66,57 s) ----------
const PK = SP.c, WIP = () => hW(SP.WP);
// 41 «Wir haben alle eine Theorie.»: en el parque, Finn, Leon, Mia y Ben piensan; signos de interrogación sobre sus cabezas
shot(41.45, 'Z', null, L => { sfS(L); const c = V(PK.x + 14, 0, PK.z - 4); const ks = [leon, mia, ich, ben]; ks.forEach((k, i) => { pose(k, c.x - 1 + Math.abs(i - 1.5) * 1.2, 0, c.z - 4.8 + i * 3.2, PI / 2 + (i - 1.5) * .22, L, { ...(i % 2 ? PENSAR : PENSAR2) }, 'confused'); pop3('q', '?', hp(k).add(V(0, 2.4, 0)), L, .15 + i * .12, .55); }); mia.teddy.visible = false;
  crowdBox(L, c.x - 9, c.x - 6, c.z - 8, c.z + 8, 5, 41, { list: KIDS.slice(14), mode: 'look', expr: 'confused', ry: PI / 2 });
  orb(L.k, V(c.x, 3.2, c.z), null, [17, PI / 2 + .15, .14, 44], [14.5, PI / 2 + .05, .12, 42]); }, [[.15, 'hmm', .6], [.4, 'pop', .4]]);
// 42 «Leon glaubt,»: primer plano de Leon pensando (mano en la barbilla); bocadillo con una tableta
shot(43.03, 'I', null, L => { sfS(L); const c = V(PK.x + 14, 0, PK.z - 6); pose(leon, c.x, 0, c.z, PI / 2 + .3, L, PENSAR, 'sus'); bubble(leon, 'Schokolade…', L.lt / .3, 2.6);
  onBody(leon, 9, 0, .1, 40, L.k, 7.6, null, 4.2); }, [[0, 'think', .5]]);
// 43 «sie futtern heimlich»: en el salón, Mama y Papa en el sofá zampándose tabletas de Milka, felices
shot(43.71, 'W', null, L => { wzS(L); tvDraw('ps', L.T); const p = sit(papa, WZX + 2.0, 1.7, 3.0, PI - .2, L, { aRx: 1.0 + Math.max(0, Math.sin(L.T * 7)) * .55, aRe: 1.5, aRz: -.15, aLx: .3, aLe: .4 }); grin(papa, L.T, { mouth: Math.sin(L.T * 12) > 0 ? 'open_smile' : 'grin' });
  const m = sit(mama, WZX - 2.0, 1.7, 3.0, PI + .2, L, { aLx: 1.0 + Math.max(0, Math.sin(L.T * 7 + 2)) * .55, aLe: 1.5, aLz: -.15, aRx: .3, aRe: .4 }); laughF(mama, L.T);
  enMano(MILKA[0], p.aR.hand, .75); enMano(MILKA[1], m.aL.hand, .75); show(MILKA[2], WZX + .4, 1.62, -2.6, -.4, .9).rotation.x = -PI / 2;
  cm([WZX, 7.4, -8.2, WZX, 4.0, 2.6, 46], [WZX, 7.2, -7, WZX, 4.0, 2.6, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'wrapper', .6], [.3, 'munch', .7]]);
// 44 «unsere ganze Milka.»: primer plano: Papa muerde la tableta; montón de Milka en la mesa
shot(44.49, 'S', 'punch', L => { wzS(L); const p = sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aRx: 1.25, aRe: 1.6, aRz: -.15, aLx: .3, aLe: .4 }); cara(papa, L.T, { expr: 'joy', eyes: 'happy', mouth: Math.sin(L.T * 14) > 0 ? 'laugh' : 'grin' }); enMano(MILKA[0], p.aR.hand, .6, -1.0);
  sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: 1.1, aLe: 1.4, aLz: -.15 }); laughF(mama, L.T); enMano(MILKA[1], mama.aL.hand, .75);
  for (let i = 0; i < 2; i++) show(MILKA[2], WZX + .4, 1.62 + i * .2, -2.6, -.4, .8).rotation.x = -PI / 2; badge('tag', 'MILKA', W / 2, H * .16, (L.lt - .1) / .3);
  const h = hp(papa); cm([h.x - 1.8, h.y + 1.6, h.z - 9, h.x - .8, h.y - 1.4, h.z, 42], [h.x - 1.5, h.y + 1.4, h.z - 7.8, h.x - .8, h.y - 1.4, h.z, 40], L.k); sh(V(WZX, 0, 0), 12); }, [[.05, 'munch', .8], [.5, 'laugh', .5]]);
// 45 «Mia glaubt,»: Mia, con su osito, pensando
shot(45.84, 'R', null, L => { sfS(L); const c = V(PK.x + 13, 0, PK.z + 2); pose(mia, c.x, 0, c.z, PI / 2 - .3, L, { ...PENSAR, aLx: .9, aLe: 1.5, aLz: -.3 }, 'sus'); mia.teddy.visible = true; bubble(mia, 'Gruselfilm?', L.lt / .3, 2.6);
  onBody(mia, 9, 0, .1, 40, L.k, 7.6, null, 4.2); }, [[0, 'think', .5]]);
// 46 «sie schauen Horrorfilme»: Mama y Papa abrazados en el sofá, muertos de miedo; vuelan las palomitas; luz roja de la tele
shot(46.56, 'C', null, L => { wzS(L); tvDraw('netflix', L.T); lp(0, WZX, 5, -6, 60, 0xff3a2a, 30); WZ.LL.intensity = 18;
  const p = sit(papa, WZX + 1.6, 1.7, 3.0, PI + .15, L, { aLx: 2.3 + Math.sin(L.T * 30) * .08, aRx: 2.3, aLz: 1.0, aRz: 1.0, aLe: .4, aRe: .4, lean: -.15 }); cara(papa, L.T, { expr: 'scream', mouth: 'scream' });
  const m = sit(mama, WZX - 1.6, 1.7, 3.0, PI - .15, L, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, aLe: 1.0, aRe: 1.0, lean: -.1 }); cara(mama, L.T, { expr: 'terror', mouth: 'grimace_wide' });
  show(POPC, WZX + 3.2, 2.2, 2.6, 0, .9); for (let i = 0; i < 8; i++) { const d = DUST[i]; d.visible = true; const t = (L.lt * 1.4 + i * .13) % 1; d.position.set(WZX + 3.2 + Math.cos(i * 2.3) * t * 3, 3.6 + t * 4 - t * t * 5, 2.6 + Math.sin(i * 2.3) * t * 2); d.scale.setScalar(.22); d.material.color.setHex(0xfff4c8); d.material.opacity = 1; }
  cm([WZX, 7.4, -8.4, WZX, 4.2, 2.8, 46], [WZX, 7.1, -7.2, WZX, 4.2, 2.8, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'scream_tv', .5], [.2, 'popcorn', .6]]);
// 47 «auf Netflix.»: la tele: NETFLIX y el monstruo de la peli
shot(47.40, 'F', 'punch', L => { wzS(L); tvDraw('netflix', L.T); lp(0, WZX, 5, -6, 60, 0xff3a2a, 30); WZ.LL.intensity = 10; sit(papa, WZX + 1.6, 1.7, 3.0, PI, L, GEST.cower); sit(mama, WZX - 1.6, 1.7, 3.0, PI, L, GEST.hands_face); cara(papa, L.T, { expr: 'terror' }); cara(mama, L.T, { expr: 'terror' });
  cm([WZX + .4, 6.6, 5.4, WZX, 5.4, -9.4, 44], [WZX + .3, 6.4, 3.6, WZX, 5.4, -9.4, 42], L.k); sh(V(WZX, 0, -4), 12); }, [[0, 'monster_roar', .5]]);
// 48 «Ben glaubt,»: Ben se sube las gafas y piensa
shot(48.33, 'W', null, L => { sfS(L); const c = V(PK.x + 13, 0, PK.z - 10); pose(ben, c.x, 0, c.z, PI / 2 + .25, L, [[0, { aRx: 2.2, aRz: -.45, aRe: 2.45, headX: -.1 }], [.3, PENSAR2]], 'sus'); bubble(ben, 'Zocken?', L.lt / .25, 2.6);
  onBody(ben, 8.6, 0, .1, 40, L.k, 7.4, null, 4.2); }, [[0, 'think', .5]]);
// 49 «sie zocken ohne uns»: Mama y Papa con los mandos, concentradísimos, inclinados hacia la tele
shot(48.89, 'Z', null, L => { wzS(L); tvDraw('ps', L.T); lp(0, WZX, 5, -6, 40, 0x6aa8ff, 30);
  const p = sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: .9, aRe: .9, lean: .3 + Math.sin(L.T * 9) * .05, twist: Math.sin(L.T * 4) * .15 }); cara(papa, L.T, { expr: 'determined', mouth: 'grimace' });
  const m = sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: .9, aRe: .9, lean: .3, twist: -Math.sin(L.T * 4) * .15 }); cara(mama, L.T, { expr: 'determined', mouth: 'smirk' });
  const ph = wpos(p.aL.hand).lerp(wpos(p.aR.hand), .5), mh = wpos(m.aL.hand).lerp(wpos(m.aR.hand), .5); show(PADS[0], ph.x, ph.y, ph.z - .3, PI, .9); show(PADS[1], mh.x, mh.y, mh.z - .3, PI, .9);
  cm([WZX, 7.4, -8.2, WZX, 4.2, 2.6, 46], [WZX, 7.2, -7, WZX, 4.2, 2.6, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'button_mash', .7]]);
// 50 «PlayStation.»: la tele con la carrera y el rótulo PlayStation; los mandos en primer plano
shot(49.75, 'S', 'punch', L => { wzS(L); tvDraw('ps', L.T); lp(0, WZX, 5, -6, 40, 0x6aa8ff, 30); sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4, lean: .3 }); sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4, lean: .3 });
  cm([WZX + .2, 6.6, 5.4, WZX, 5.4, -9.4, 44], [WZX + .2, 6.4, 3.6, WZX, 5.4, -9.4, 42], L.k); sh(V(WZX, 0, -4), 12); }, [[0, 'race_car', .6]]);
// 51 «Ich hab Mama gefragt.»: Finn en el porche; Mama asoma por la puerta entreabierta
shot(50.63, 'G', null, L => { sfS(L); const h = MY; doorOpen(h, .55); atDoor2(mama, h, L, .2, { headZ: .2, aLx: .4, aLe: 1.2 }, 'smile', { mouth: 'smile' }, outRy(h) + .45, .3);
  const f = atDoor2(ich, h, L, 2.4, { aRx: .9, aRe: .8, aRz: .2, headX: -.1 }, 'talk', {}, outRy(h) - .95, -2.4); talk(ich, L.T, 50.6, 51.8, 'talk');
  camHouse(h, L.k, [1.2, 12.5, 5.6, -7.6, 4.4, -1.0, 42], [1.2, 11, 5.4, -6.6, 4.4, -1.0, 40]); }, [[0, 'knock', .7]]);
// 52 «Sie sagte: „Wir sind nur beschäftigt.“»: Mama, despeinada y sudando, sonrisa forzada
shot(51.82, 'C', null, L => { sfS(L); const h = MY; doorOpen(h, .35); const m = atDoor2(mama, h, L, -.2, { headZ: .22 + Math.sin(L.T * 3) * .04, aLx: .5, aLe: 1.3 }, 'grin', {}, outRy(h) + .4, -.2); talk(mama, L.T, 52.4, 53.7, 'happy'); sweat(mama, L.T, 2);
  onFace(mama, 4.6, 0, .4, 40, L.k, 3.9); }, [[.6, 'awkward', .5]]);
// 53 «Ich hab Papa gefragt.»: otra noche: Papa en el porche, Finn le pregunta
shot(53.72, 'W', null, L => { sfS(L); const h = MY; doorOpen(h, .5); const p = atDoor2(papa, h, L, .9, { aLx: .2, headX: .05 }, 'smile', {}, outRy(h) + .55, .4);
  const f = atDoor2(ich, h, L, 2.8, { aRx: 1.0, aRe: .6, aRz: .2, headX: -.25 }, 'talk', {}, outRy(h) - .95, -2.6); talk(ich, L.T, 53.7, 55, 'talk');
  camHouse(h, L.k, [1.6, 13, 6.2, -8, 4.8, -1.0, 42], [1.6, 11.4, 6.0, -7, 4.8, -1.0, 40]); }, [[0, 'door_creak', .5]]);
// 54 «Er sagte: „Das verstehst du»: Papa le revuelve el pelo con cara de pillo
shot(55.05, 'R', null, L => { sfS(L); const h = MY; const p = atDoor2(papa, h, L, .9, [[0, { aLx: .8 }], [.25, { aLx: 1.45, aLe: .35, aLz: .5, lean: .12 }]], 'smug', {}, outRy(h) + .55, .4); talk(papa, L.T, 55.7, 56.5, 'smug');
  const f = atDoor2(ich, h, L, 1.8, { headX: -.3 + Math.sin(L.T * 12) * .06 * clamp(L.lt * 3 - .8) }, 'confused', {}, outRy(h) - .95, -2.0);
  camHouse(h, L.k, [1.6, 12, 6.2, -7.2, 4.8, -.6, 42], [1.6, 10.6, 6.0, -6.4, 4.8, -.6, 40]); }, [[.3, 'hair_ruffle', .6]]);
// 55 «wenn du älter bist.“»: primer plano de Papa guiñando el ojo y moviendo el dedo
shot(56.46, 'Z', 'punch', L => { sfS(L); const h = MY; const p = atDoor2(papa, h, L, .9, { aRx: 1.6, aRz: -.15, aRe: 1.6, headZ: -.15 }, 'wink', {}, outRy(h) + .55, .4); p.aR.el.rotation.z = Math.sin(L.T * 14) * .3; talk(papa, L.T, 56.4, 57.3, 'wink', { eyes: 'wink' });
  onFace(papa, 4.8, 0, .2, 40, L.k, 4); }, [[.1, 'wink', .7]]);
// 56 «Dann hat er mit dem Nachbarn»: Papa y Herr Wagner, cada uno en su jardín, se miran por encima del seto con sonrisa cómplice
shot(57.36, 'I', null, L => { sfS(L); const h = MY, n = BABYH; const zm = (h.doorZ + n.doorZ) / 2; const x = -20; const sg0 = Math.sign(n.doorZ - h.doorZ); pose(papa, x, 0, zm - 1.7 * sg0, sg0 > 0 ? .78 : 2.36, L, { aRx: .6 }, 'smug', { mouth: 'smirk' });
  pose(wagner, x, 0, zm + 1.7 * sg0, sg0 > 0 ? 2.36 : .78, L, { aRx: .6 }, 'smug', { mouth: 'smirk' });
  orb(L.k, V(x, 4.2, zm), null, [14, PI / 2 + .05, .1, 44], [12, PI / 2, .1, 42]); }, [[0, 'whistle', .5]]);
// 57 «abgeklatscht.»: ¡choca esos cinco! con las manos en primer plano; Finn, detrás, no entiende nada
shot(58.02, 'F', 'punch', L => { sfS(L); const h = MY, n = BABYH; const zm = (h.doorZ + n.doorZ) / 2, sg = Math.sign(n.doorZ - h.doorZ); const x = -20; const hit = clamp((L.lt - .08) / .15);
  pose(papa, x, 0, zm - 1.5 * sg, sg > 0 ? .78 : 2.36, L, { aRx: 2.6 - hit * .3, aRz: .25 + hit * .2, aRe: .3, lean: .1 }, 'joy'); pose(wagner, x, 0, zm + 1.5 * sg, sg > 0 ? 2.36 : .78, L, { aLx: 2.6 - hit * .3, aLz: .25 + hit * .2, aLe: .3, lean: .1 }, 'joy');
  pose(ich, x + 6, 0, zm - 5.5 * sg, PI / 2 - .5 * sg, L, GEST.shrug, 'confused');
  if (L.lt > .1) { badge('gold', 'HIGH FIVE!', W / 2, H * .18, (L.lt - .1) / .25); }
  orb(L.k, V(x, 5.6, zm), null, [16, PI / 2 + .12, .06, 44], [14, PI / 2 + .06, .06, 42]); }, [[.1, 'high_five', 1]]);
// 58 «So lange konnte ich nicht warten.»: Finn, decidido, aprieta los puños bajo la farola; zoom
shot(59.20, 'S', null, L => { sfS(L); const c = V(9, 0, -84); pose(ich, c.x, .3, c.z, -PI / 2 + .2, L, [[0, { aLx: .3, aRx: .3 }], [.35, { ...GEST.fists }]], 'determined', { mouth: 'grimace' });
  onBody(ich, 9, 0, .05, 40, L.k, 6.8, null, 3.8); }, [[.35, 'fist', .6]]);
// 59 «Also hab ich gestern»: Finn, de pie en el balancín, llama a todos con el walkie-talkie en alto
shot(60.72, 'C', null, L => { sfS(L); const w = WIP(); SP.WP.rotation.x = .12; const f = pose(ich, w.x, w.y + 1.35, w.z + 3.4, PI / 2, L, [[0, { aRx: 2.7, aRz: .2, aRe: .2, aLx: .3 }], [.4, { aRx: 2.9, aRz: .3, aRe: .1, aLx: 1.2, aLz: .5, aLe: .4 }]], 'determined', { mouth: 'talk_wide' });
  attach(WALKIE[0], f.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9); orb(L.k, V(w.x, w.y + 3.8, w.z + 3.4), null, [14, PI / 2 + .35, .02, 42], [12, PI / 2 + .25, .0, 40]); }, [[0, 'walkie_beep', .8]]);
// 60 «ein Treffen an der Wippe einberufen.»: los niños entran corriendo al parque desde la calle
shot(61.73, 'R', null, L => { sfS(L); const w = WIP(); crowdBox(L, -24, -19, w.z - 14, w.z + 14, 14, 60, { list: [leon, mia, ben, ...KIDS], mode: 'run', ry: -PI / 2 + .25, speed: 3.5, expr: 'joy' });
  SP.WP.rotation.x = .12; pose(ich, w.x, w.y + 1.35, w.z + 3.4, PI / 2, L, { aRx: 2.7, aRz: .2, aRe: .2 }, 'joy'); attach(WALKIE[0], ich.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9);
  cm([w.x + 26, 7, w.z + 12, w.x + 4, 3, w.z, 46], [w.x + 23, 6.6, w.z + 9, w.x + 4, 3, w.z, 44], L.k); }, [[0, 'footsteps_crowd', .7], [.3, 'kids_cheer', .4]]);
// 61 «Alle Kinder der Stadt.»: plano alto: todos los niños alrededor del balancín; Finn en medio
shot(63.42, 'Z', null, L => { sfS(L); const w = WIP(); SP.WP.rotation.x = 0; pose(ich, w.x, w.y + .9, w.z, PI / 2, L, { aRx: 2.7, aRz: .2, aRe: .2 }, 'joy', { mouth: 'open_smile' }); attach(WALKIE[0], ich.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9);
  crowdAt(L, w.x, w.z, 24, 5, 12, 61, { list: [leon, mia, ben, ...KIDS], mode: i => i % 3 ? 'cheer' : 'look', face: V(w.x, 4, w.z), full: true });
  cm([w.x + 20, 26, w.z + 16, w.x, 1, w.z, 44], [w.x + 16, 24, w.z + 12, w.x, 1, w.z, 44], L.k); }, [[0, 'kids_cheer', .7]]);
// 62 «Sogar das Baby kam»: Mia empuja el cochecito del bebé hacia el corro; los niños se apartan
shot(64.70, 'W', null, L => { sfS(L); const w = WIP(); const q = V(w.x + 9 - L.lt * 3, 0, w.z - 8); show(KW[0], q.x, 0, q.z, PI); KW[0].userData.spin(-L.lt * 4); KW[0].userData.set('awake');
  pose(mia, q.x + 3.6, 0, q.z, -PI / 2, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, lean: .15, ...walkP(L.T, 2) }, 'joy'); crowdAt(L, w.x, w.z, 12, 6, 11, 62, { list: KIDS, mode: 'cheer', face: q });
  cm([q.x + 4, 6, q.z - 13, q.x + 1, 2.4, q.z, 42], [q.x + 3.4, 5.6, q.z - 11, q.x + 1, 2.4, q.z, 40], L.k); }, [[0, 'stroller_roll', .7], [.3, 'kids_cheer', .5]]);
// 63 «kam im Kinderwagen.»: el bebé, muy serio, con el chupete, preparado para la misión
shot(65.68, 'F', 'punch', L => { sfS(L); const w = WIP(); const q = V(w.x + 6, 0, w.z - 8); show(KW[0], q.x, 0, q.z, PI); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2 + .2;
  const b = wpos(KW[0].userData.baby); cm([b.x - 5.4, b.y + 1.2, b.z - .8, b.x, b.y - .2, b.z, 38], [b.x - 4.6, b.y + 1, b.z - .6, b.x, b.y - .2, b.z, 36], L.k); sh(b, 10); }, [[0, 'baby_coo', .7]]);
// ---------- d: el plan, las puertas, la cuenta atrás y el HUSS final (66,57 – fin) ----------
// pizarra de tiza en el suelo del parque (plan: casas, flechas, 21:30)
const PLAN = P_(textPlane(9, 7, 450, 350, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.92)'; c.fillStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 7; c.lineCap = 'round';
  for (const [x, y] of [[70, 90], [200, 70], [330, 95], [110, 250], [300, 250]]) { c.strokeRect(x - 35, y - 20, 70, 50); c.beginPath(); c.moveTo(x - 45, y - 20); c.lineTo(x, y - 55); c.lineTo(x + 45, y - 20); c.stroke(); }
  c.strokeStyle = 'rgba(255,230,90,.95)'; for (const [x, y] of [[70, 90], [200, 70], [330, 95], [110, 250], [300, 250]]) { c.beginPath(); c.moveTo(w / 2, h / 2 + 10); c.lineTo(x, y + 45); c.stroke(); }
  c.fillStyle = 'rgba(255,230,90,.95)'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.fillText('21:30', w / 2, h / 2 + 28); }, .05));
PLAN.rotation.x = -PI / 2; PLAN.userData.noOutline = true;
const TILESTEP = P_(new THREE.Group()); { box(2.2, 2.6, 2.2, mat(0x3a4a3a, { roughness: .5 }), .2, TILESTEP, 0, 1.3, 0); box(2.4, .3, 2.4, mat(0x3a4a3a), .1, TILESTEP, 0, 2.7, 0); }
// 64 «Der Plan war einfach:»: Finn, de rodillas, dibuja el plan con tiza; los demás miran
shot(66.57, 'I', null, L => { sfS(L); const w = WIP(); const c = V(w.x + 8, .12, w.z + 6); show(PLAN, c.x, .12, c.z, 0).rotation.set(-PI / 2, 0, PI / 2);
  const f = pose(ich, c.x - 2.6, 0, c.z - 4.4, .2, L, { crouch: .9, lLx: 1.6, lRx: .5, lLk: 2.0, lRk: 1.8, lean: .5, aRx: 1.2 + Math.sin(L.T * 9) * .25, aRz: Math.sin(L.T * 6) * .3, aRe: .2, headX: .45 }, 'determined');
  [leon, mia, ben].forEach((k, i) => pose(k, c.x + 4.4, 0, c.z - 3 + i * 3, -PI / 2 - (i - 1) * .3, L, { lean: .25, headX: .35, aLx: .4, aRx: .4 }, 'determined')); mia.teddy.visible = true;
  cm([c.x + 1, 14, c.z + 9, c.x, 1, c.z - .4, 44], [c.x + .6, 13, c.z + 7.4, c.x, 1, c.z - .4, 42], L.k); }, [[0, 'chalk', .8]]);
// 65 «Um halb zehn»: el reloj de pulsera de Finn: 21:30
shot(67.74, 'C', 'punch', L => { sfS(L); const f = pose(ich, 9, .3, -84, -PI / 2, L, { aLx: 1.5, aLz: -.6, aLe: 1.9, headX: .35 }, 'determined'); const u = wpos(f.aL.hand); UHR2.userData.set('21:30', '#3aff8a'); cm([u.x - 4.2, u.y + 2.2, u.z + .2, u.x, u.y + .2, u.z, 40], [u.x - 3.6, u.y + 1.9, u.z + .2, u.x, u.y + .2, u.z, 38], L.k); show(UHR2, u.x - .25, u.y + .25, u.z, 0, .62); UHR2.lookAt(camera.position); sh(u, 10); }, [[0, 'beep', .8]]);
// 66 «schleichen wir alle nach Hause.»: plano bajo: los niños cruzan la calle de puntillas hacia sus casas
shot(68.36, 'W', null, L => { sfS(L); [ich, leon, mia, ben, ...KIDS.slice(0, 8)].forEach((k, i) => { const row = Math.floor((i + 1) / 2), x = (i % 2 ? 1 : -1) * row * 2.2 + L.lt * 1.4 * (i % 2 ? 1 : -1), z = -58 - row * 3.4; put(k, x, 0, z, (i % 2 ? .5 : -.5)); actuar(k, 0, [[0, { ...GEST.sneak, ...tipP(L.T, i) }]], { T: L.T }); cara(k, L.T, { expr: 'sus', mouth: 'smirk' }); }); mia.teddy.visible = false;
  cm([0, 4.4, -44, 0, 3, -66, 50], [0, 4.2, -46.5, 0, 3, -66, 48], L.k); }, [[0, 'sneak_steps', .7]]);
// 67 «Und alle machen gleichzeitig»: cenital: todas las manos juntas en el centro
shot(69.95, 'R', null, L => { sfS(L); const w = WIP(); const c = V(w.x + 9, 0, w.z); const ks = [ich, leon, mia, ben, ...KIDS.slice(0, 4)]; ks.forEach((k, i) => { const a = i / ks.length * PI * 2, r = 3.6; pose(k, c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a)), L, { aRx: 1.55, aRe: .1, aRz: -.1, lean: .2, headX: .3 }, 'determined'); });
  cm([c.x + .1, 17 - L.k * 2, c.z + .4, c.x, 2, c.z, 46], [c.x + .1, 15, c.z + .4, c.x, 2, c.z, 44], L.k); if (L.lt > .5) badge('gold', 'GLEICHZEITIG!', W / 2, H * .18, (L.lt - .5) / .3); }, [[.4, 'team_clap', .7]]);
// 68 «die Tür auf.»: primer plano de un picaporte que baja (la puerta de casa, desde dentro)
shot(71.27, 'F', null, L => { flurS(L, { door: 50, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -clamp(L.lt / .5) * .5; const k = wpos(FL.knob);
  cm([k.x - .6, k.y + 1, k.z + 4.6, k.x - .4, k.y, k.z, 36], [k.x - .5, k.y + .9, k.z + 3.8, k.x - .4, k.y, k.z, 34], L.k); sh(k, 10); }, [[.2, 'door_handle', .8]]);
// 69 «Halb zehn.»: reloj de pared de la cocina: 21:30
shot(72.25, 'Z', 'punch', L => { kuecheS(L); show(UHR, KUX - 1.0, 5.5, -1.0, -.35); UHR.userData.set('21:30', '#3aff8a'); cm([KUX - 2.2, 6.8, 5.6, KUX - 1.0, 5.5, -1, 40], [KUX - 2.0, 6.6, 4.4, KUX - 1.0, 5.5, -1, 38], L.k); }, [[0, 'clock_ding', .8]]);
// 70 «Wir teilen uns auf.»: plano aéreo: los niños se separan corriendo cada uno a su casa
shot(72.97, 'S', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); [ich, leon, mia, ben, ...KIDS.slice(0, 12)].forEach((k, i) => { const s = i % 2 ? 1 : -1; const z = -40 - i * 4.5; const x = s * (2 + L.lt * 9); put(k, x, Math.abs(Math.sin(L.T * 13 + i)) * .3, z, s * PI / 2); actuar(k, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(k, L.T, { expr: 'determined' }); });
  cm([0, 34, -18, 0, 0, -70, 46], [0, 32, -24, 0, 0, -72, 46], L.k); }, [[0, 'footsteps_run', .7]]);
// 71 «Ich bin durchs Küchenfenster rein,»: Finn se cuela por la ventana lateral de la cocina (las piernas fuera)
shot(73.93, 'C', null, L => { sfS(L); const h = MY; rollH(h, 0); const wl = h.g.localToWorld(V(h.wid / 2 + .2, h.base + 3.6, -1)); const k = clamp(L.lt / 1.3);
  const bz = wl.z - 1.8; put(ich, wl.x, 2.6 + k * 1.0, bz + k * .6, .3); actuar(ich, 0, [[0, { ...climbP(L.T, 1), aLx: 2.3, aRx: 2.3, lean: .15 + k * .3 }]], { T: L.T, weight: false }); ich.blob.visible = false; cara(ich, L.T, { expr: 'determined', mouth: 'grimace' });
  show(TILESTEP, wl.x, 0, bz, 0);
  cm([wl.x + 9, wl.y + 1.6, wl.z - 5, wl.x, wl.y - .6, wl.z - 1.2, 46], [wl.x + 8, wl.y + 1.4, wl.z - 4.4, wl.x, wl.y - .6, wl.z - 1.2, 44], L.k); sh(wl, 14); }, [[0, 'window_slide', .7], [.4, 'cloth', .5]]);
// 72 «die Treppe hoch.»: Finn sube de puntillas por la escalera (de frente)
shot(75.45, 'W', null, L => { treppeS(L); const stepY = k => 26 - k * 1.9 + .3, stepZ = k => -k * 2.4; const kk = lerp(9, 6.6, L.k), k0 = Math.floor(kk), fr = kk - k0; const y = lerp(stepY(k0), stepY(k0 + 1), fr), z = lerp(stepZ(k0), stepZ(k0 + 1), fr);
  put(ich, TRX, y, z, 0); actuar(ich, 0, [[0, { ...tipP(L.T), lLx: .6 + Math.sin(L.T * 6) * .4, lRx: .6 - Math.sin(L.T * 6) * .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'sus', mouth: 'flat' });
  const hh = hp(ich); cm([TRX + 1.4, hh.y + 7.6, hh.z + 6.6, TRX, hh.y - .6, hh.z, 48], [TRX + 1.2, hh.y + 7.0, hh.z + 5.8, TRX, hh.y - .6, hh.z, 46], L.k); sh(V(TRX, hh.y, hh.z), 16); }, [[0, 'creak', .6], [.5, 'creak', .4]]);
// 73 «In der ganzen Stadt»: el barrio entero de noche, con las persianas cerradas, en silencio
shot(76.19, 'I', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); cm([60, 90, 80, -10, 0, -60, 46], [56, 84, 70, -10, 0, -64, 46], L.k); }, [[0, 'crickets', .6]]);
// 74 «greifen kleine Hände»: la mano de Finn se acerca al picaporte (pasillo de su casa)
shot(77.17, 'S', null, L => { flurS(L, { door: 45, h: .3 }); FL.sign.visible = false; const f = anDerTuer(ich, L, clamp(L.lt / .6)); flCam(L, f, .75, .62, -.6); }, [[0, 'tiptoe', .6]]);
// 75 «nach den Türklinken.»: Mia y Ben, cada uno en su casa, con la mano en el picaporte
shot(77.89, 'Z', null, L => { flurS(L, { door: 45, h: .35 }); FL.sign.visible = false; const c = anDerTuer(L.lt < .7 ? mia : ben, L, 1); flCam(L, c, .8, .7); }, [[0, 'door_handle', .4], [.7, 'door_handle', .4]]);
// 76 «Leon flüstert ins Walkie-Talkie:»: Leon, en su pasillo, susurra al walkie
shot(79.31, 'R', null, L => { flurS(L, { door: 40, h: .35 }); FL.sign.visible = false; const l = anDerTuer(leon, L, 0, { pose: { aLx: 1.6, aLz: .2, aLe: 2.2, headX: .1 }, expr: 'sus', ex: {} }); show(WALKIE[1], 0, 0, 0); const lh = wpos(l.aL.hand); WALKIE[1].position.copy(lh).add(V(0, .6, 0)); WALKIE[1].rotation.set(0, PI + .75, 0);
  talk(leon, L.T, 79.3, 80.9, 'sus'); if (L.lt > .2) bubble(leon, 'psst…', (L.lt - .2) / .3, 2.4); flCam(L, l, .8, .68); }, [[0, 'walkie_static', .7]]);
// 77–79 «Drei. Zwei. Eins.»: Finn, Mia y Ben con la mano en el picaporte; número enorme en cada uno
const cuenta = (ch, n, tr) => shot(wt(new RegExp('^' + n), 80.5), tr, 'punch', L => { flurS(L, { door: 45, h: .3 }); FL.sign.visible = false; const c = anDerTuer(ch, L, 1); badge(n === 'Eins' ? 'red' : 'gold', { Drei: '3', Zwei: '2', Eins: '1' }[n], W * .78, H * .3, L.lt / .2, 1, 2.0); flCam(L, c, .9, .8); }, [[0, 'heartbeat', .9]]);
cuenta(ich, 'Drei', 'F'); cuenta(mia, 'Zwei', 'C'); cuenta(ben, 'Eins', 'W');
// 80 «Und jedes Kind der Stadt»: aérea del barrio en silencio un segundo antes
shot(82.60, 'Z', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); cm([-40, 40, -10, 10, 2, -80, 46], [-36, 36, -18, 10, 2, -82, 46], L.k); }, [[0, 'silence_hum', .5]]);
// 81 «macht die Tür auf und …»: ZOOM LENTO: Finn baja el picaporte, la puerta se abre y le baña la luz
shot(83.70, 'F', 'slow', L => { flurS(L, { door: 30 + L.k * 60, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -.5; FL.DOOR.rotation.y = easeIn(clamp((L.lt - .4) / 1.1)) * .6; const f = anDerTuer(ich, L, 1, { expr: 'shock', ex: { mouth: 'o' } }); lp(0, FLX + .5, 5, -30.5, 40 + L.k * 120, 0xffd8a0, 24); flCam(L, f, 1, .72); }, [[0, 'door_creak', .8]]);
// 82 HUSS: aérea de todo el barrio temblando
shot(85.16, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); hussFX(L); cm([30, 46, 10, -6, 4, -70, 48], [28, 44, 6, -6, 4, -70, 48], L.k); });
// 83 HUSS: nuestra casa tiembla; el gato, en el césped, da un bote
shot(85.48, 'G', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY; const k = dP(h, 10, 0); show(KATER, k.x, Math.abs(Math.sin(L.T * 9)) * 1.2, k.z, outRy(h) - .4, .7); KATER.userData.set('shock'); hussFX(L, { off: 1 }); camHouse(h, L.k, [6, 18, 3, 1, 7, 0, 52], [6, 17, 3, 1, 7, 0, 52]); });
// 84 HUSS: Finn, iluminado por la puerta abierta, con la boca abierta (fin)
shot(85.84, 'F', 'punch', L => { flurS(L, { door: 90, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -.5; FL.DOOR.rotation.y = .6; const f = anDerTuer(ich, L, 0, { pose: { ...GEST.shock, lean: -.12 }, expr: 'shock', ex: { mouth: 'grimace_wide', eyes: 'wide' } }); lp(0, FLX + .5, 5, -30.5, 170, 0xffd8a0, 24);
  hussFX(L, { off: 2, pos: [[.25, .12], [.75, .16], [.5, .08]] }); hussHit(L, 1); flCam(L, f, .78, .68); }, [[.3, 'gasp', .6]]);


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
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: la calle de noche: Mama, en la puerta y sonriendo, despide a Finn (pijama, almohada) en el porche; la casa tiembla; niños en la acera. «JEDE NACHT RAUS»
// 2: el pasillo: Finn con la mano en el picaporte de la puerta de los padres, luz por la rendija; círculo rojo en la mano. «WAS MACHEN UNSERE ELTERN?»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; while (POST.length) POST.shift()(); composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 1.2, L = { T, lt: .8, k: 1, t0: .4, t1: 1.45, d: 1 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0;
  if (v === 0) { sfS(L); const h = MY; doorOpen(h, 1); shakeHouse(h, 1.31, .6); HS.forEach((hh, i) => { if (hh !== h) shakeHouse(hh, 1.3 + i, .5); });
    const m = atDoor2(mama, h, L, .5, { aRx: 2.6, aRz: .4, aRe: .4, lean: .05 }, 'happy', { mouth: 'open_smile', noBlink: 1 }, outRy(h) + .35, -2.6);
    const f = atDoor2(ich, h, L, 3.6, { aLx: .3, aLe: .3, aRx: .2, headX: .15 }, 'sad', { mouth: 'frown', noBlink: 1 }, outRy(h) - .15, .6); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
    
    camHouse(h, 1, [3, 16, 4.6, .6, 5.4, -.6, 50], [3, 16, 4.6, .6, 5.4, -.6, 50]); sh(dP(h, 3, 0), 26); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .145, 92, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('MÜSSEN KINDER', W / 2, H * .205, 108, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('JEDE NACHT RAUS', W / 2, H * .27, 122, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    strokeTxt('HUSS!', W * .22, H * .4, 104, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 24, -.22); strokeTxt('HUSS!', W * .8, H * .36, 96, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 24, .18);
    const hd = proj(hp(f).add(V(0, .6, 0))), ft = proj(f.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 150, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('…WAS PASSIERT DRINNEN?', W / 2, H * .84, 80, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02);
  } else { flurS(L, { door: 140, h: .3 }); FL.sign.visible = true; FL.DOOR.rotation.y = .22; FL.knob.rotation.z = -.35; lp(0, FLX + .5, 5, -30.5, 120, 0xffd8a0, 24);
    const c = anDerTuer(ich, L, 1, { headY: .45, expr: 'shock', ex: { mouth: 'o', eyes: 'wide', noBlink: 1 } }); const hh = hp(c);
    cm([FLX - 4.8, hh.y + 2.0, -29.2, hh.x - .6, hh.y - .2, hh.z, 56], [FLX - 4.8, hh.y + 2.0, -29.2, hh.x - .6, hh.y - .2, hh.z, 56], 1); sh(V(FLX, 0, -27), 12); finishCover();
    strokeTxt('WAS MACHEN', W / 2, H * .15, 112, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('UNSERE ELTERN?', W / 2, H * .215, 112, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 28, -.02);
    strokeTxt('3… 2… 1…', W / 2, H * .79, 110, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 24);
    const k = proj(wpos(c.aR.hand)); ringMark(k[0], k[1], 120, 120); } };

