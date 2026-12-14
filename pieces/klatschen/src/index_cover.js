// KLATSCHEN — «In dieser Stadt darfst du nicht in die Hände klatschen.» Mika (10) oye aplausos cada noche; los sigue hasta la puerta de Mama & Papa («bestimmt die Waschmaschine»).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, regen, schild } from './ebwelt.js';
import { stadt, bad as badSet, glowM, flugTex } from './lwelt.js';
import { mondtal, kinderzimmer, schlafzimmer, kueche, wecker } from './swelt.js';
import { treppe } from './ksets.js';
import { stadion, saal, cake, balloons, partyHat, football } from './hsets.js';
import { flur, waschkueche, detektor, verbotSchild, vermisst, banner, taschenlampe } from './kwelt.js';
import { makeBen, makeMama, makePapa, makeBaecker } from './svolk.js';
import { makeMann } from './lvolk.js';
import { makeExtra } from './ecast.js';
import { phoneProp, screen, washer } from './props.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 71.8, U = W / 720, PI = Math.PI;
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
// STADT (x = 0, lwelt): calle a lo largo de x, z ∈ [-12, 12], aceras ±[12, 20], fachadas z = ±20; BÄCKEREI en x ≈ -234 (lado z = -20).
// MONDTAL (MX): calle de adoquín a lo largo de z entre x = MX ± 15, casas a x = MX ± 24 con puertas (DOORS); la casa de Mika = HOUSES[MIKAH].
// Interiores: Kinderzimmer (KZX), Schlafzimmer (SZX, no se usa de dentro), Treppe (TRX), Flur (FLX), Waschküche (WKX), Küche (KUX); Stadion (SDX), Saal (SAX).
const MX = 3000, KZX = 6000, SZX = 6800, TRX = 7600, FLX = 8400, WKX = 9200, KUX = 10000, SDX = 12000, SAX = 13000;
const ST = stadt(scene), MT = mondtal(scene); MT.g.position.x = MX;
ST.LAMPS.forEach(l => l.children.forEach(m => { if (m.geometry?.parameters?.height === 2.5) m.visible = false; })); ST.SPERRE.visible = false;
const KZ = kinderzimmer(scene, KZX), TR = treppe(scene, TRX), FL = flur(scene, FLX), WK = waschkueche(scene, WKX), KU = kueche(scene, KUX), SD = stadion(scene, SDX), SA = saal(scene, SAX);
SA.g.children.forEach(o => { if (Math.abs(o.position.y - 11) < .01 && Math.abs(o.position.z + 15.7) < .01) o.visible = false; }); SA.FB.visible = false;
console.log('sets', performance.now()|0);
const REGEN = regen(scene, 1800); REGEN.visible = false;
const SETS = { ST: ST.g, MT: MT.g, KZ: KZ.g, TR: TR, FL: FL.g, WK: WK.g, KU: KU.g, SD: SD.g, SA: SA.g };
for (const k in SETS) outline(SETS[k], OS);
// la casa de Mika: la 3.ª del lado izquierdo (puerta mirando a la calle, +x)
const MIKAH = 2, MH = MT.HOUSES[MIKAH], MD = MT.DOORS[MIKAH];
const hW = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
// ---------- reparto ----------
// Mika (10, yo): Ben de svolk con pelo castaño oscuro y pijama azul cielo con estrellas amarillas.
const mika = makeBen(scene); mika.root.traverse(m => { if (m.isMesh && m.material?.color && m.material.color.getHex() === 0xb8541a) { m.material = m.material.clone(); m.material.color.setHex(0x3a2414); } });
{ const t = document.createElement('canvas'); t.width = t.height = 128; const c = t.getContext('2d'); c.fillStyle = '#5aa8e8'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#ffe04a'; for (let i = 0; i < 14; i++) { const x = (i * 47) % 128, y = (i * 83) % 128; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.57, r = k % 2 ? 3 : 7; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); }
  const tx = new THREE.CanvasTexture(t); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; mika.root.traverse(m => { if (m.isMesh && m.material?.map && m.material.color && (m.material.color.getHex() === 0x7ad8b0 || m.material.color.getHex() === 0xffffff) && m.material.map.image?.width === 128) { m.material = m.material.clone(); m.material.map = tx; m.material.color.setHex(0xffffff); } else if (m.isMesh && m.material?.color?.getHex() === 0x7ad8b0) { m.material = m.material.clone(); m.material.color.setHex(0x5aa8e8); } }); }
const mama = makeMama(scene), papa = makePapa(scene), udo = makeBaecker(scene);
kitFace(mika, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'mustache'); kitFace(udo, 'mustache');
const EX = Array.from({ length: 30 }, (_, i) => { const c = makeExtra(scene, i); kitFace(c, ['plain', 'hero', 'kid', 'girl', 'mustache', 'girl'][i % 6]); return c; });
const BRIDE = makeExtra(scene, 40); kitFace(BRIDE, 'girl');
const NB = Array.from({ length: 10 }, (_, i) => { const c = makeMann(scene, i + 3); kitFace(c, ['plain', 'hero', 'mustache'][i % 3]); return c; });
console.log('cast', performance.now()|0); const MAIN = [mika, mama, papa, udo, BRIDE];
const POOL = [...MAIN, ...EX, ...NB];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const PHONE = P_(phoneProp(scene)); PHONE.scale.setScalar(1.3);
const LAMPE = P_(taschenlampe());
const DET = P_(detektor(scene));
const VERBOT = Array.from({ length: 2 }, () => P_(verbotSchild(scene)));
const POSTER = Array.from({ length: 3 }, () => P_(vermisst(null)));
const WASHER = P_(new THREE.Group()); washer(WASHER);
const CLOCK = P_(wecker(scene)); 
const BALL = P_(football(null));
const HATS = Array.from({ length: 4 }, (_, k) => P_(partyHat(null, k)));
const CAKE = P_(cake(null, 3, 1));
const BAN = { hz: P_(banner('JUST VERHEIRATET', 16, 2.6, '#ffffff', '#d8323a', '#ffd23f')), kz: P_(banner('KONZERT HEUTE', 18, 2.8, '#1a1a2a', '#ffd23f', '#ff4a8a')), fb: P_(banner('TOOOR!', 14, 3, '#ffd23f', '#d8202a', '#ffffff')) };
const GUITAR = P_(new THREE.Group()); { box(1.6, 2.2, .4, mat(0xd8202a, { roughness: .3 }), .3, GUITAR, 0, 0, 0); box(.3, 3.4, .2, mat(0x3a2414), .05, GUITAR, 0, 2.6, 0); box(.6, .8, .25, mat(0x1a1a1a), .05, GUITAR, 0, 4.4, 0); }
const LIGHTER = Array.from({ length: 6 }, () => { const g = new THREE.Group(); box(.3, .6, .2, mat(0x2a6ad8), .05, g, 0, 0, 0); const f = sphere(.18, new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, .6), toneMapped: false }), g, 0, .5, 0, 8, 6); f.scale.y = 1.8; return P_(g); });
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
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  REGEN.visible = false; SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; for (const l of ST.LAMPS) l.userData.lamp.material.emissiveIntensity = .2; PHONE.userData.scr.material.emissiveIntensity = .75; LAMPE.userData.spot.intensity = 0;
  for (const h of MT.HOUSES) { h.position.y = 0; h.rotation.z = 0; } MD.pv.rotation.y = 0; FL.DOOR.rotation.y = 0; FL.doorL.intensity = 0; FL.LAMP.rotation.set(0, 0, 0); FL.PICS.forEach(p => p.rotation.z = 0); FL.VASE.position.y = 4;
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
function kzS(L, o = {}) { use('KZ'); inside(.55, 18); FILL.color.setRGB(1, .82, .6); KZ.WN.p.material.map = KZ.WN.night; KZ.CLOCK.userData.set('2:00', '#ff4a3a'); lp(0, KZX + 22, 14, 2, 30, 0xffd890, 40); lp(1, KZX - 1, 8, -8, o.lamp ?? 18, 0xffc870, 20); lp(2, KZX + 4, 9, -9, 40, 0x8aa8ff, 30); }
function treppeS(L) { use('TR'); inside(.35, 10); }
function flurS(L, o = {}) { use('FL'); inside(o.h ?? .35, o.fill ?? 12); FL.doorL.intensity = o.door ?? 40; }
function waschS(L) { use('WK'); inside(.9, 26); }
function kuecheS(L) { use('KU'); inside(.8, 30); }
function stadionS(L, t = 'dusk') { use('SD'); sky_(t, 20); }
function saalS(L) { use('SA'); inside(.8, 24); SA.CK.visible = true; }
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
const KEY = /^(Stadt|Hände|klatschen|KLATSCH|Nacht|einschlafe|Gleiche|möglich|niemand|Fußball|Hochzeiten|Konzert|Letzte|geklatscht|Bäcker|Udo|zwölf|Jahren|gesehen|Geräusch|zwei|Uhr|Taschenlampe|Straße|Haus|Fenster|Stille|Klatsch-Detektor|Laterne|schlief|näher|Haus|hinein|oben|Angst|Eltern|lauter|Schlafzimmer|Mama|Papa|Ohr|Tür|klopfte|auf|Schneller|Klatschen|Hmm|Schatz|Waschmaschine|rein|keine|wissen|Klinke|öffnete)$/i;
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
const SW = .3;   // altura de la acera (Stadt)
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 7, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .3, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth ?? 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
// tiptoe (de puntillas, lento, brazos encogidos)
const tipP = (T, i = 0) => { const p = Math.sin(T * 5 + i); return { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, aLz: .2, aRz: .2, lLx: -p * .35, lRx: p * .35, lLk: .3 + Math.max(0, p) * .5, lRk: .3 + Math.max(0, -p) * .5, lean: .2, headX: -.05, crouch: .12 }; };
// linterna en la mano derecha de ch, apuntando hacia delante (brazo levantado)
function torch(ch, on = 1, aim = 0) { if (!on) { LAMPE.visible = false; return; } attach(LAMPE, ch.aR.hand, [0, -.55, .25], [PI / 2 - .15 + aim, 0, 0], .55); LAMPE.userData.spot.intensity = on * 380; LAMPE.userData.cone.visible = on > 0; LAMPE.userData.lens.visible = true; }
// la casa tiembla (KLATSCH): h = casa (grupo), amt 0..1
function shakeHouse(h, T, amt = 1) { h.position.y = Math.abs(Math.sin(T * 26)) * .35 * amt; h.rotation.z = Math.sin(T * 31) * .012 * amt; h.rotation.x = Math.sin(T * 23 + 1) * .006 * amt; }
// anillos de sonido que se expanden desde c (Vector3) mirando a la cámara
function rings(c, T, n = 3, s = 1, col = 0xffe080) { POST.push(() => { for (let i = 0; i < n; i++) { const r = RINGS[i], k = (T * 1.4 + i / n) % 1; r.visible = true; r.material.color.setHex(col); r.position.copy(c); r.scale.setScalar((1 + k * 7) * s); r.material.opacity = .85 * (1 - k); r.lookAt(camera.position); } }); }
// KLATSCH en pantalla: una etiqueta por palabra KLATSCH ya dicha en [a, b), en posiciones alternas, con pop
function klatschFX(L, a, b, o = {}) { const ws = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] >= a - .01 && w[0] < b); const P = o.pos || [[.3, .22], [.7, .3], [.32, .4], [.68, .2], [.5, .14]];
  ws.forEach((w, i) => { const k = (L.T - w[0]) / .5; if (k < 0) return; const [x, y] = P[i % P.length]; badge(i % 2 ? 'gold' : 'red', 'KLATSCH!', x * W, y * H, k, clamp(1.6 - k * .5), (o.sc ?? 1.05) * (1 + i * .06)); }); }
// latido de pantalla en cada KLATSCH (sacudida corta de cámara)
function klatschHit(L, a, b, amt = 1) { for (const w of WORDS) { if (!/KLATSCH/.test(w[2]) || w[0] < a - .01 || w[0] >= b) continue; const d = L.T - w[0]; if (d >= 0 && d < .16) SHAKE = Math.max(SHAKE, amt * (1 - d / .16)); } }
// zzz flotando sobre un punto (dormir)
function zzz(c, T) { for (let i = 0; i < 3; i++) { const k = (T * .7 + i / 3) % 1; badge('cyan', 'z', 0, 0, 1, 1 - k, .45 + k * .4); const b = BAD_[BAD_.length - 1]; b.w3 = c.clone().add(V(.6 + k * 1.6 + i * .2, k * 3, 0)); } }
// pop de una etiqueta en el mundo (sobre un punto 3D) con retardo
const pop3 = (kind, text, w3, L, t0 = 0, sc = 1) => { if (L.lt >= t0) badge3(kind, text, w3, (L.lt - t0) / .35, sc); };
// flash sepia/b&n (recuerdo)
function recuerdo(a = 1) { BW = .85 * a; TINT = `rgba(120,80,30,${(.16 * a).toFixed(3)})`; }
// tumbado en la cama (cabeza hacia -z): como en schlafwandler
function lie(ch, x, zP, top = 4.15, L = null, p = {}) { const s = ch.spec.scale || 1; put(ch, x, top + .55 * s, zP + 4.6 * s, 0); ch.root.rotation.x = -PI / 2; ch.blob.visible = false; actuar(ch, 0, [[0, { aLz: .12, aRz: .12, ...p }]], { T: L ? L.T : 0, weight: false }); return ch; }
// sentado en la cama (incorporado de golpe): k 0 = tumbado, 1 = sentado
function sitUp(ch, x, zP, k, L, p = {}) { const s = ch.spec.scale || 1; lie(ch, x, zP, 4.15, L); const e = easeOut(clamp(k)); ch.root.rotation.x = -PI / 2 + e * PI / 2; ch.root.position.y = lerp(4.15 + .55 * s, sitY(ch, 3.9), e); ch.root.position.z = lerp(zP + 4.6 * s, zP + 1.4, e); if (e > .4) actuar(ch, L.lt, [[0, { lLx: 1.5 * e, lRx: 1.5 * e, ...p }]], { T: L.T, weight: false }); }
// ---------- a: gancho, el mundo sin aplausos, Bäcker Udo (0 – 19,85 s) ----------
// 1 «In dieser Stadt»: GANCHO. Calle al atardecer llena de gente; en el centro el cartel KLATSCHEN VERBOTEN; un señor levanta las manos para
// aplaudir a un músico callejero y TODOS le señalan; golpe de zoom + zoom lento hacia él.
shot(0, 'W', 'hook', L => { strasse(L, 'dusk'); const X0 = 25; clearNear(X0, 16, 8, 20); clearNear(X0, 5, -14, -12); show(VERBOT[0], X0 + 3, SW, -15.6, 0);
  const g = pose(EX[6], X0 - 5, SW, -16.4, .5, L, { aRx: 1.2 + Math.sin(L.T * 12) * .2, aRe: 1.4, aLx: 1.1, aLe: 1.2, aLz: .2, headY: Math.sin(L.T * 3) * .2 }, 'happy', { mouth: 'open_smile' }); attach(GUITAR, g.aL.hand, [0, -.4, .6], [0, 0, -1.1], .9);
  pose(NB[0], X0, SW, -13.6, 0, L, [[0, { aLx: .4, aRx: .4 }], [.3, { aLx: 1.35, aRx: 1.35, aLz: -.12, aRz: -.12, aLe: 1.1, aRe: 1.1, lean: .05 }]], L.lt > .35 ? 'shock' : 'happy', { mouth: L.lt > .35 ? 'grimace' : 'open_smile' });
  crowdBox(L, X0 - 12, X0 + 12, -18.5, -15, 7, 3, { list: EX.slice(10), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6), avoid: [[X0, -13.6], [X0 + 4.4, -16.4], [X0 - 5, -16.4]] });
  crowdBox(L, X0 - 15, X0 - 6, -8, -4, 3, 7, { list: EX.slice(20), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6) }); crowdBox(L, X0 + 6, X0 + 15, -8, -4, 3, 8, { list: EX.slice(24), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6) });
  cm([X0, 8.6, 18, X0, 4.6, -14, 48], [X0, 7.4, 10, X0, 4.4, -14, 46], L.k); sh(V(X0, 0, -12), 34); },
  [[0, 'city_amb', .5], [.05, 'guitar', .5], [.3, 'gasp', .6], [.45, 'murmur', .4]]);
// 2 «darfst du nicht in die Hände klatschen.»: de cerca, sus manos se juntan… y una señora le sujeta el brazo justo antes («PSST!»)
shot(0.96, 'Z', null, L => { strasse(L, 'dusk'); const X0 = 25; clearNear(X0, 16, 8, 20); show(VERBOT[0], X0 + 3.4, SW, -17.4, 0);
  const m = pose(NB[0], X0, SW, -13.6, .15, L, [[0, { aLx: 1.35, aRx: 1.35, aLz: .05, aRz: .05, aLe: 1.1, aRe: 1.1 }], [.45, { aLx: 1.35, aRx: 1.35, aLz: -.14, aRz: -.14, aLe: 1.1, aRe: 1.1 }], [.6, { aLx: 1.3, aRx: 1.3, aLz: -.08, aRz: -.08, aLe: 1.2, aRe: 1.2, lean: -.06 }]], L.lt > .6 ? 'shock' : 'happy', { mouth: L.lt > .6 ? 'o' : 'smile' });
  const w = pose(BRIDE, X0 - 2.6, SW, -13, 1.1, L, [[0, { aRx: .4, lean: 0 }], [.5, { aRx: 1.5, aRz: -.4, aRe: .3, aLx: 1.6, aLe: 1.6, lean: .12 }]], 'angry', { mouth: 'o' });
  if (L.lt > .55) bubble(w, 'PSST!', (L.lt - .55) / .3, 1.6);
  crowdBox(L, X0 - 10, X0 + 10, -19, -16.5, 4, 11, { list: EX.slice(10), mode: 'look', face: V(X0, 3, -13.6), avoid: [[X0, -13.6], [X0 - 2.6, -13], [X0 + 3.4, -17.4]] });
  const h = hp(m); cm([h.x - .2, h.y - .2, h.z + 15, h.x - 1.2, h.y - 1, h.z, 42], [h.x - .6, h.y - .4, h.z + 12.5, h.x - 1.2, h.y - 1, h.z, 40], L.k); sh(V(X0, 0, -13), 22); },
  [[.55, 'whisper', .6], [.6, 'cloth', .5]]);
// 3 «… klatschen. Aber»: primerísimo plano de las manos detenidas a un dedo de tocarse; tiemblan; «VERBOTEN!»
shot(2.19, 'F', 'punch', L => { strasse(L, 'dusk'); const m = pose(NB[0], 25, SW, -13.6, 0, L, { aLx: 1.35, aRx: 1.35, aLz: -.1 + Math.sin(L.T * 40) * .015, aRz: -.1 - Math.sin(L.T * 40) * .015, aLe: 1.1, aRe: 1.1 }, 'shock', { mouth: 'grimace' }); sweat(m, L.T, 2);
  badge('red', 'VERBOTEN!', W / 2, H * .2, L.lt / .25, 1, 1.1);
  const a = wpos(m.aL.hand), b = wpos(m.aR.hand), c = a.clone().lerp(b, .5); cm([c.x + .4, c.y + 1.2, c.z + 6, c.x, c.y + .9, c.z, 40], [c.x + .2, c.y + 1.1, c.z + 5.2, c.x, c.y + .9, c.z, 40], L.k); sh(c, 14); },
  [[0, 'freeze', .6], [.1, 'buzzer', .4]]);
// 4 «jede Nacht,»: noche en Mondtal; la cámara vuela hacia la casa de Mika
shot(2.83, 'R', null, L => { mondS(L); const p = hW(MD.pv);
  cm([p.x + 26, 32, p.z + 40, p.x - 4, 8, p.z, 50], [p.x + 22, 15, p.z + 14, p.x - 4, 8, p.z, 46], L.k, easeOut); sh(V(p.x, 0, p.z), 40); }, [[0, 'owl', .5], [.2, 'crickets', .5]]);
// 5 «wenn ich einschlafe,»: Mika en su cama, se le cierran los ojos; zzz
shot(3.69, 'I', null, L => { kzS(L); lie(mika, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; cara(mika, L.T, L.lt < .4 ? { eyes: 'half', mouth: 'smile' } : { eyes: 'closed', mouth: 'smile' }); const h = hp(mika); zzz(h.clone().add(V(0, 1, 0)), L.T);
  cm([h.x + 5, h.y + 5, h.z + 6, h.x, h.y, h.z + 1, 44], [h.x + 3.6, h.y + 4, h.z + 4.6, h.x, h.y, h.z + 1, 42], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[0, 'yawn_big', .4], [.4, 'zzz', .4]]);
// 6 «höre ich das Gleiche:»: cenital de su cara en la almohada: abre un ojo… luego los dos
shot(4.71, 'S', null, L => { kzS(L); lie(mika, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; const o = L.lt > .45;
  cara(mika, L.T, o ? { expr: 'worried', eyes: 'wide', mouth: 'flat' } : { eyes: L.lt > .2 ? 'half' : 'closed', mouth: 'flat' });
  const h = hp(mika); cm([h.x + .3, h.y + 6.4, h.z + 1.5, h.x, h.y, h.z - .6, 40], [h.x + .3, h.y + 4.8, h.z + 1.1, h.x, h.y, h.z - .6, 38], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[.4, 'creepy_ting', .5]]);
// 7 «KLATSCH! KLATSCH!»: se incorpora de golpe; la lámpara parpadea y la habitación tiembla
shot(5.85, 'C', 'punch', L => { kzS(L, { lamp: 18 + Math.abs(Math.sin(L.T * 20)) * 30 }); sitUp(mika, KZX - 9, -7.4, L.lt / .25, L, { aLx: .6, aRx: .6, aLz: .5, aRz: .5, aLe: 1.2, aRe: 1.2 }); KZ.quilt.position.y = 4.6;
  cara(mika, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' }); klatschFX(L, 5.8, 6.9); klatschHit(L, 5.8, 6.9);
  const p = mika.root.position; cm([p.x + 7, 7.4, p.z + 10, p.x, 5, p.z, 44], [p.x + 6, 7, p.z + 8.4, p.x, 5.2, p.z, 42], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[.02, 'gasp', .6], [.1, 'shake', .5]]);
// 8 «KLATSCH! KLATSCH!»: primer plano: se tapa las orejas y da un respingo con cada golpe
shot(6.91, 'G', null, L => { kzS(L); sitUp(mika, KZX - 9, -7.4, 1, L); KZ.quilt.position.y = 4.6; actuar(mika, L.lt, [[0, { lLx: 1.5, lRx: 1.5, aLx: 2.2, aRx: 2.2, aLz: .9, aRz: .9, aLe: 2.3, aRe: 2.3, headX: .05 }]], { T: L.T, weight: false });
  const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9; mika.root.position.y += d < .15 ? (1 - d / .15) * .25 : 0;
  cara(mika, L.T, { expr: 'shock', eyes: d < .2 ? 'closed' : 'wide', mouth: 'grimace' }); klatschFX(L, 6.9, 8, { pos: [[.28, .28], [.72, .2]] }); klatschHit(L, 6.9, 8, .8);
  onFace(mika, 3.4, .2, .6, 40, L.k, 3); }, [[.05, 'shiver', .4]]);
// 9 «Wie ist das möglich?»: sentado en el borde de la cama, se rasca la cabeza; «?»
shot(8.01, 'W', null, L => { kzS(L); const x = KZX - 4.4; put(mika, x, sitY(mika, 3.9), -3, PI / 2 - .3); mika.blob.visible = false; actuar(mika, L.lt, [[0, { lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...GEST.think }]], { T: L.T, weight: false }); cara(mika, L.T, { expr: 'confused', mouth: 'flat' });
  pop3('q', '?', hp(mika).add(V(0, 2.4, 0)), L, .25); const h = hp(mika); cm([h.x + 7, h.y + 1, h.z + 3, h.x, h.y - 1, h.z, 44], [h.x + 6, h.y + .8, h.z + 1.4, h.x, h.y - 1, h.z, 42], L.k); sh(V(x, 0, -3), 18); }, [[.25, 'pop', .5], [.3, 'hum', .3]]);
// 10 «Hier klatscht doch niemand.»: de día, un mago termina su número y el público solo levanta los pulgares en silencio
shot(9.22, 'S', null, L => { strasse(L, 'day'); const m = pose(EX[8], -108, SW, -15.6, 0, L, [[0, { aRx: 1.2, aRe: .3, aLx: .4 }], [.4, { aRx: 2.9, aRz: .3, aRe: .1, aLx: 2.6, aLz: .4 }]], 'happy', { mouth: 'open_smile' });
  crowdAt(L, -108, -15.6, 7, 5, 7.5, 9, { list: EX.slice(14), mode: i => i % 2 ? 'look' : 'wave', face: V(-108, 3, -15.6), gap: 1.6 });
  POST.push(() => EX.slice(14, 22).forEach((c, i) => { if (c.root.visible && i % 2 === 0) actuar(c, 0, [[0, { aRx: 1.7, aRz: -.1, aRe: .9, aLx: .3 }]], { T: L.T }); }));
  cm([-108, 8.4, 9, -108, 4, -14, 46], [-106.8, 8, 6, -108, 4, -14, 44], L.k); sh(V(-108, 0, -12), 24); }, [[0, 'city_amb', .4], [.4, 'sparkle', .4], [.5, 'silence_tick', .5]]);
// 11 «Nicht beim Fußball,»: estadio: ¡gol! la grada salta con los brazos arriba… sin aplaudir
shot(10.49, 'Z', null, L => { stadionS(L, 'day'); const k = clamp(L.lt / .5); show(BALL, SDX + lerp(4, 1.5, k), lerp(1, 3.2, Math.sin(k * PI)), lerp(-20, -34, k), L.T * 6, 1.6);
  pose(EX[2], SDX + 4, 0, -21, PI - .5 + (L.lt > .5 ? PI - .2 : 0), L, [[0, runP(L.T, 0)], [.5, GEST.cheer]], L.lt > .5 ? 'joy' : 'determined', { mouth: 'open_smile' });
  crowdBox(L, SDX - 34, SDX - 26, -16, 2, 10, 5, { list: EX.slice(18), mode: L.lt > .5 ? 'cheer' : 'look', face: V(SDX, 3, -20), jit: .1 });
  POST.push(() => { EX.slice(18, 28).forEach((c, i) => { if (!c.root.visible) return; const row = i % 3; c.root.position.x = SDX - 25.6 - row * 2.6; c.root.position.y += 1.6 + row * 1.6; }); });
  if (L.lt > .5) badge('gold', 'TOOOR!', W / 2, H * .2, (L.lt - .5) / .3);
  cm([SDX + 10, 7, -6, SDX + 1, 3.6, -30, 50], [SDX + 9, 6.4, -9, SDX + 1, 3.6, -30, 48], L.k); sh(V(SDX, 0, -26), 30); }, [[0, 'kick', .6], [.45, 'net', .6], [.5, 'cheer', .5]]);
// 12 «nicht auf Hochzeiten,»: boda: los novios se besan delante de la tarta; los invitados sonríen con las manos a la espalda
shot(11.55, 'I', null, L => { saalS(L); show(BAN.hz, SAX, 11, -15.6, 0, 1);
  const b = pose(BRIDE, SAX - 1.2, 0, -1.4, .9, L, { aLx: .6, aLz: .3, aRx: .4 }, 'happy', { eyes: 'closed', mouth: 'smile' }); const g = pose(NB[2], SAX + 1.2, 0, -1.4, -.9, L, { aRx: .6, aRz: .3, aLx: .4, lean: .06 }, 'happy', { eyes: 'closed', mouth: 'smile' });
  if (L.lt > .3) BAD_.push({ kind: 'heart', w3: hp(b).lerp(hp(g), .5).add(V(0, 1.6 + L.lt, 0)), s: spring(clamp((L.lt - .3) * 3) * 1.6) * .6, a: 1, on: true });
  crowdBox(L, SAX - 12, SAX + 12, -11, -9, 6, 21, { list: EX.slice(10), mode: 'look', face: V(SAX, 3, -1.4), avoid: [[SAX, -10]] }); crowdBox(L, SAX - 13, SAX - 8, -4, 2, 2, 22, { list: EX.slice(16), mode: 'look', face: V(SAX, 3, -1.4) }); crowdBox(L, SAX + 8, SAX + 13, -4, 2, 2, 23, { list: EX.slice(18), mode: 'look', face: V(SAX, 3, -1.4) });
  POST.push(() => EX.slice(10, 20).forEach(c => { if (c.root.visible) actuar(c, 0, [[0, { aLx: -.5, aRx: -.5, aLz: .2, aRz: .2, aLe: .6, aRe: .6 }]], { T: L.T }); }));
  cm([SAX + 1.2, 5.6, 9, SAX, 4.4, -1.4, 44], [SAX + .6, 5.4, 7, SAX, 4.4, -1.4, 42], L.k); sh(V(SAX, 0, 0), 22); }, [[0, 'bells', .5], [.3, 'hug', .4], [.5, 'sparkle', .4]]);
// 13 «nicht mal nach einem Konzert.»: concierto: luces de colores, la guitarrista acaba y el público solo mece mecheros
shot(12.67, 'P', null, L => { saalS(L); SA.CK.visible = false; show(BAN.kz, SAX, 11, -15.6, 0, 1); SA.LC.forEach((l, i) => l.intensity = 120 + Math.sin(L.T * 6 + i) * 60);
  const g = pose(EX[7], SAX + 2.4, 3.8, -6.2, 0, L, { aRx: 1 + Math.sin(L.T * 14) * .3, aRe: 1.2, aLx: 1.2, aLe: .8, aLz: .2, headX: .2 + Math.sin(L.T * 8) * .15 }, 'happy', { eyes: 'closed', mouth: 'open_smile' }); attach(GUITAR, g.aL.hand, [0, -.4, .6], [0, 0, -1.1], .9);
  crowdBox(L, SAX - 13, SAX + 13, 0, 7, 9, 31, { list: EX.slice(10), mode: 'look', face: V(SAX + 2.4, 6, -6), avoid: [[SAX + 2.4, 2], [SAX + 2.4, 5], [SAX + 1, 7], [SAX + 3.8, 7]] });
  POST.push(() => EX.slice(10, 19).forEach((c, i) => { if (!c.root.visible || i > 5) return; actuar(c, 0, [[0, { aRx: 2.8, aRz: Math.sin(L.T * 2 + i) * .3, aRe: .2 }]], { T: L.T }); attach(LIGHTER[i], c.aR.hand, [0, -.6, 0], [PI, 0, 0], .9); }));
  cm([SAX + 3.4, 9, 16, SAX + 2.4, 6.4, -6, 44], [SAX + 1.4, 8.6, 13, SAX + 2.4, 6.6, -6, 42], L.k); sh(V(SAX, 0, -2), 22); }, [[0, 'guitar', .6], [.6, 'silence_tick', .5]]);
// 14 «Der Letzte, der geklatscht hat,»: RECUERDO sepia: delante de la BÄCKEREI, el panadero aplaude feliz; los vecinos se escandalizan
shot(13.95, 'F', null, L => { strasse(L, 'day'); recuerdo(); const x = -234; pose(udo, x, SW, -16, 0, L, { aLx: 1.35, aRx: 1.35, aLz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aRz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aLe: 1.2, aRe: 1.2 }, 'joy', { mouth: 'open_smile' });
  crowdAt(L, x, -15, 5, 5, 7, 41, { list: EX.slice(10), mode: i => i % 2 ? 'shock' : 'point', face: V(x, 3, -16), gap: 1.4 });
  cm([x + 2, 6.4, 2, x, 5, -16, 44], [x + 1, 6.2, -1, x, 5, -16, 42], L.k); sh(V(x, 0, -15), 22); }, [[0, 'film_roll', .5], [.1, 'clap', .6], [.4, 'clap', .6], [.5, 'gasp_old', .5]]);
// 15 «war Bäcker Udo,»: plano medio de Udo aplaudiendo, la harina vuela; etiqueta con su nombre
shot(15.21, 'S', null, L => { strasse(L, 'day'); recuerdo(); const x = -234; const u = pose(udo, x, SW, -16, .1, L, { aLx: .6, aRx: .6, aLz: -.25 - Math.abs(Math.sin(L.T * 14)) * .3, aRz: -.25 - Math.abs(Math.sin(L.T * 14)) * .3, aLe: 1.5, aRe: 1.5, headY: Math.sin(L.T * 3) * .1 }, 'joy', { mouth: 'laugh' });
  badge('tag', 'BÄCKER UDO', W / 2, H * .63, (L.lt - .15) / .3);
  const h = hp(u); cm([h.x + 3, h.y + .2, h.z + 12, h.x, h.y - 1.2, h.z, 42], [h.x + 2.4, h.y + .1, h.z + 10.4, h.x, h.y - 1.2, h.z, 40], L.k); sh(V(x, 0, -15), 14); }, [[.05, 'clap', .6], [.5, 'clap', .6], [.2, 'iris_pop', .4]]);
// 16 «vor genau zwölf Jahren.»: cartel VERMISST en la pared, viejo y ondeando; «12 JAHRE»
shot(16.25, 'R', null, L => { strasse(L, 'dusk'); const P = POSTER[0]; P.visible = true; P.position.set(12, 5.4, -13.2); P.rotation.set(0, 0, Math.sin(L.T * 3) * .03); P.scale.setScalar(1);
  badge('red', '12 JAHRE', W / 2, H * .1, (L.lt - .25) / .3);
  clearNear(12, 6, 8, 20); cm([13, 5.4, -1, 12, 4.8, -13.2, 42], [12.6, 5.3, -3, 12, 4.8, -13.2, 40], L.k); sh(V(12, 0, -13), 14); }, [[.1, 'paper', .6], [.25, 'pop', .4], [0, 'wind', .4]]);
// 17 «Seitdem hat ihn niemand mehr gesehen.»: de noche, la panadería cerrada; su gorro tirado en la acera; zoom lento
shot(17.86, 'B', 'slow', L => { strasse(L, 'night'); const x = -234; show(HAT, x + 1, SW, -15, .4, .7); HAT.rotation.z = 1.3;
  cm([x + 4, 5, 2, x, 3, -16, 46], [x + 2, 3.4, -6, x + 1, 1.6, -15, 44], L.k); sh(V(x, 0, -14), 18); }, [[0, 'wind', .5], [.4, 'creepy_ting', .5]]);
// ---------- b: la búsqueda nocturna (19,85 – 38,96 s) ----------
// Mondtal: calle a lo largo de z (x = MX ± 15); farolas en x = MX ± 13; la casa de Mika: MH (puerta MD, mirando a +x).
const DP = () => hW(MD.pv);   // bisagra de la puerta de Mika (x ≈ MX - 15)
// 18 «Also beschloss ich herauszufinden,»: Mika de pie en su cuarto, aprieta los puños y asiente decidido
shot(19.85, 'W', null, L => { kzS(L); const m = pose(mika, KZX + 2, 0, 2, -.3, L, [[0, { aLx: .2, aRx: .2 }], [.3, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: .15 }], [.6, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: -.1 }]], 'determined', { mouth: 'flat' });
  onBody(m, 13, .15, .1, 42, L.k, 11, -.1, 3); }, [[.3, 'cloth', .5], [.6, 'whoosh_up', .4]]);
// 19 «woher das Geräusch kommt.»: en la ventana, mano en la oreja; ondas que vienen de fuera
shot(21.48, 'S', null, L => { kzS(L); const m = pose(mika, KZX + 4, 0, -8.2, PI, L, { aRx: 2.4, aRz: .5, aRe: 2.4, lean: .12, headY: Math.sin(L.T * 2) * .25 }, 'worried', { mouth: 'flat' });
  rings(V(KZX + 4, 9.5, -12.5), L.T, 3, .55); const h = hp(m); cm([KZX + 11, h.y + .8, -5.2, h.x, h.y - 1, h.z, 44], [KZX + 10, h.y + .7, -5.6, h.x, h.y - 1, h.z, 42], L.k); sh(V(KZX + 4, 0, -8), 16); }, [[0, 'wind', .3], [.3, 'creepy_ting', .4]]);
// 20 «Um zwei Uhr nachts»: el despertador marca 2:00 (parpadea), primerísimo plano
shot(22.83, 'C', 'punch', L => { kzS(L); show(CLOCK, KZX - 3.8, 3.4, -8.3, .15, 1.6); CLOCK.userData.set(Math.floor(L.T * 3) % 2 ? '2:00' : '2 00', '#ff4a3a');
  cm([KZX - 3.4, 5.6, -1.6, KZX - 3.8, 4.4, -8.3, 40], [KZX - 3.5, 5.4, -2.8, KZX - 3.8, 4.4, -8.3, 38], L.k); sh(V(KZX - 4, 0, -8), 10); }, [[0, 'tick', .6], [.4, 'tick', .5]]);
// 21 «nahm ich meine Taschenlampe.»: la coge de la mesilla y la enciende: ¡clic! haz de luz
shot(23.79, 'Z', null, L => { kzS(L); const on = L.lt > .55; const m = pose(mika, KZX - 1.6, 0, -4.6, -.9, L, [[0, { aRx: .6, lean: .15 }], [.5, { aRx: 1.5, aRe: .2, aRz: -.1, aLx: .5, aLe: 1.2 }]], on ? 'determined' : 'worried', { mouth: on ? 'smile' : 'flat' });
  torch(m, on ? 1 : 0); if (on) DARK = 0; const h = hp(m); cm([h.x + 8, h.y + .6, h.z + 8, h.x - .5, h.y - 1.4, h.z - 1, 44], [h.x + 7, h.y + .5, h.z + 6.6, h.x - .5, h.y - 1.4, h.z - 1, 42], L.k); sh(V(KZX - 2, 0, -5), 16); }, [[.2, 'rummage', .5], [.55, 'switch', .7], [.6, 'hum_glow', .3]]);
// 22 «Ich prüfte jede Straße,»: Mondtal de noche: Mika camina por el centro de la calle con la linterna; plano abierto y lateral
shot(25.11, 'R', null, L => { mondS(L); const z0 = DP().z - 30; const m = walk(mika, L, MX, z0, PI, 2.2, 0, { expr: 'determined', pose: { aRx: 1.4, aRe: .2 } }); torch(m, 1, Math.sin(L.T * 2) * .2);
  const p = m.root.position; cm([p.x + 9, 6, p.z + 14, p.x, 3.4, p.z - 2, 48], [p.x + 6, 5.6, p.z + 10, p.x, 3.4, p.z - 2, 46], L.k); sh(p, 24); }, [[0, 'steps', .5], [.2, 'cricket', .4], [.6, 'owl', .3]]);
// 23 «jedes Haus,»: ilumina una puerta de otra casa (lado derecho)
shot(26.68, 'S', null, L => { mondS(L); const d = MT.DOORS.find(d => d.side > 0 && d.z < DP().z - 50) || MT.DOORS[10]; const dp = hW(d.pv); const m = pose(mika, dp.x - 7, 0, dp.z + 1.6, PI / 2 + .2, L, { aRx: 1.5, aRe: .15, aLx: .3, lean: .08 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([dp.x - 16, 8, dp.z - 4, dp.x - 1, 4, dp.z + 1, 46], [dp.x - 15, 7.6, dp.z - 3.4, dp.x - 1, 4, dp.z + 1, 44], L.k); sh(V(dp.x - 4, 0, dp.z), 18); }, [[0, 'steps', .4], [.3, 'door_bell', .2]]);
// 24 «jedes Fenster.»: contrapicado: Mika barre con la linterna la fila de ventanas de una fachada; cada ventana se enciende al pasar el haz
shot(27.55, 'F', null, L => { mondS(L); const d = MT.DOORS.find(d => d.side < 0 && d.z < DP().z - 40) || MT.DOORS[5]; const dp = hW(d.pv); const sw = Math.sin(L.lt * 2.4 - 1.2);
  const m = pose(mika, dp.x + 11, 0, dp.z - 5, -PI / 2 + sw * .35, L, { aRx: 2.2, aRe: .1, headX: -.45, headY: sw * .2 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([dp.x + 21, 3.6, dp.z - 2, dp.x, 9.4, dp.z - 6, 50], [dp.x + 20, 3.8, dp.z - 2.6, dp.x, 9.8, dp.z - 6, 48], L.k); sh(V(dp.x + 3, 0, dp.z - 5), 22); }, [[0, 'whoosh_soft', .4], [.3, 'switch', .3]]);
// 25 «Stille.»: plano general de la calle vacía bajo la luna, Mika pequeño en el centro con su haz de luz; nada se mueve
shot(28.41, 'B', null, L => { mondS(L, { dark: true }); const z = DP().z - 70; const m = pose(mika, MX, 0, z, PI - .2 + Math.sin(L.T) * .3, L, { aRx: 1.4, aRe: .2 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([MX + 2, 16, z + 34, MX, 3, z - 6, 46], [MX + 1.6, 14, z + 30, MX, 3, z - 6, 44], L.k); sh(V(MX, 0, z), 30); }, [[0, 'silence_tick', .6], [.3, 'cricket', .3]]);
// 26 «Sogar der Klatsch-Detektor»: primer plano del detector en la farola: pantalla con ojos cerrados y «zzz»
const DETL = () => { const l = MT.LAMPS.find(l => { const p = hW(l); return p.x < MX && p.z < DP().z - 60; }) || MT.LAMPS[6]; return hW(l); };
shot(29.25, 'I', null, L => { mondS(L); const lp_ = DETL(); show(DET, lp_.x + 1.2, 9, lp_.z, PI / 2, 1); DET.userData.set('sleep', L.T);
  const t = V(lp_.x + 1.2, 9, lp_.z); zzz(t.clone().add(V(0, 1.4, 0)), L.T); badge('tag', 'KLATSCH-DETEKTOR', W / 2, H * .2, (L.lt - .15) / .3);
  cm([t.x + 6, t.y + .6, t.z + 2, t.x, t.y, t.z, 40], [t.x + 4.6, t.y + .5, t.z + 1.2, t.x, t.y, t.z, 38], L.k); sh(t, 10); }, [[0, 'snore', .5], [.15, 'pop', .4]]);
// 27 «an der Laterne schlief.»: contrapicado: Mika apunta la linterna al detector dormido
shot(30.48, 'W', null, L => { mondS(L); const lp_ = DETL(); show(DET, lp_.x + 1.2, 9, lp_.z, PI / 2, 1); DET.userData.set('sleep', L.T); zzz(V(lp_.x + 1.2, 10.4, lp_.z), L.T);
  const m = pose(mika, lp_.x + 5, 0, lp_.z + 1.5, -PI / 2 - .25, L, { aRx: 2.3, aRe: .1, headX: -.45 }, 'confused', { mouth: 'flat' }); torch(m, 1);
  cm([lp_.x + 14, 2.4, lp_.z + 7, lp_.x + 2.4, 6.6, lp_.z, 52], [lp_.x + 13, 2.6, lp_.z + 5.6, lp_.x + 2.4, 6.8, lp_.z, 50], L.k); sh(V(lp_.x + 3, 0, lp_.z), 16); }, [[0, 'snore', .4], [.5, 'zzz', .3]]);
// 28 «Dann hörte ich es.»: Mika se queda helado; zoom lento a su cara
shot(31.65, 'Z', 'slow', L => { mondS(L); const z = DP().z - 52; const m = pose(mika, MX + 1, 0, z, PI * .9, L, [[0, { aRx: 1.4, aRe: .2 }], [.3, { aRx: .6, aRe: .6, lean: -.08, headY: -.4 }]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 1, -.4);
  onFace(m, 5, .1, -.8, 42, L.k, 3); }, [[.3, 'heartbeat', .5]]);
// 29 «KLATSCH! KLATSCH!»: plano largo: al fondo de la calle SU casa tiembla con cada golpe (ondas); Mika da un salto
shot(33.06, 'C', 'punch', L => { mondS(L); const p = DP(); const z = p.z - 30; const m = pose(mika, MX + 2, 0, z + 8, PI * .05, L, [[0, GEST.recoil]], 'shock', { mouth: 'o' }); torch(m, 1, .1); saltar(m, L.lt, 0, { h: 1.2, dur: .35 });
  const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); shakeHouse(MH, L.T, j && L.T - j[0] < .4 ? 1 : .3); rings(V(p.x - 4, 10, p.z), L.T, 3, 1.2);
  klatschFX(L, 33, 34.1, { pos: [[.3, .2], [.7, .28]] }); klatschHit(L, 33, 34.1);
  cm([MX + 7, 7, z - 9, p.x - 2, 7, p.z, 46], [MX + 6.4, 7, z - 7.6, p.x - 2, 7, p.z, 44], L.k); sh(V(MX, 0, z + 12), 30); }, [[0, 'shake', .4]]);
// 30 «Ich folgte dem Geräusch.»: Mika corre calle arriba hacia su casa, travelling lateral
shot(34.17, 'S', null, L => { mondS(L); const z0 = DP().z - 28; const m = run(mika, L, MX + 2, z0, 0, 6.5, 0, { expr: 'determined', mouth: 'flat', pose: { aRx: 1.4, aRe: .2 } }); torch(m, 1);
  const p = m.root.position; cm([p.x + 10, 4.6, p.z + 2, p.x, 3.4, p.z + 1, 46], [p.x + 10, 4.6, p.z + 2, p.x, 3.4, p.z + 1, 46], 0); sh(p, 20); }, [[0, 'run_cobble', .6]]);
// 31 «Näher und näher.»: desde detrás de la casa: Mika se acerca de frente, las ondas cada vez más grandes
shot(35.23, 'G', null, L => { mondS(L); const p = DP(); const m = walk(mika, L, MX + 1, p.z - 18, -.08, 4.2, 0, { expr: 'worried', pose: { aRx: 1.4, aRe: .2, lean: .1 } }); torch(m, 1);
  rings(V(p.x - 2, 6, p.z), L.T, 4, .8 + L.k * .8); shakeHouse(MH, L.T, .15);
  const q = m.root.position; cm([q.x + 2, 4.6, q.z + 12, q.x, 3.6, q.z, 44], [q.x + 1.6, 4.4, q.z + 9, q.x, 3.6, q.z, 42], L.k); sh(q, 20); }, [[0, 'steps', .5], [.4, 'heartbeat', .4]]);
// 32 «Es war in meinem Haus.»: Mika delante de SU casa (buzón «MIKA»), la señala horrorizado; la casa vibra
shot(36.77, 'Z', 'punch', L => { mondS(L); const p = DP(); const m = pose(mika, p.x + 10, 0, p.z + 4, PI / 2 + .6, L, [[0, { aRx: 1.3, aRz: -1.1, aRe: .1, aLx: .5, aLz: .6, aLe: 1.4, headY: .35, lean: -.08 }]], 'shock', { mouth: 'o' }); torch(m, 0);
  shakeHouse(MH, L.T, .25); badge('tag', 'MEIN HAUS?!', W / 2, H * .18, (L.lt - .2) / .3);
  cm([p.x + 19, 5, p.z + 9, p.x + 3, 5.4, p.z + 1.4, 52], [p.x + 18, 5, p.z + 8.4, p.x + 3, 5.4, p.z + 1.4, 50], L.k); sh(V(p.x + 4, 0, p.z), 26); }, [[0, 'gasp', .6], [.3, 'creepy_ting', .5]]);
// 33 «Ich ging hinein.»: la puerta se abre despacio con un crujido y Mika entra de puntillas
shot(38.14, 'I', null, L => { mondS(L); const p = DP(); MD.pv.rotation.y = -1.55 * easeOut(clamp(L.lt / .45)); const m = put(mika, p.x + 5 - L.lt * 3, 0, p.z + 1.8, -PI / 2); actuar(m, 0, [[0, tipP(L.T)]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'flat' }); torch(m, 1);
  cm([p.x + 12, 6.8, p.z - 4.6, p.x + 2.4, 4, p.z + 1.8, 46], [p.x + 11, 6.6, p.z - 3.6, p.x + 2.4, 4, p.z + 1.8, 44], L.k); sh(V(p.x + 4, 0, p.z), 16); }, [[0, 'wood_creak', .6], [.1, 'door_open', .5]]);
// ---------- c: dentro de casa: escalera, pasillo y la puerta de Mama & Papa (38,96 – 56,21 s) ----------
// Treppe (TRX): escalones del k = 0 (arriba, y ≈ 26.3, z = 0) al k = 13 (abajo, y ≈ 1.6, z = -31.2); se sube mirando a +z.
const stepY = k => 26 - k * 1.9 + .3, stepZ = k => -k * 2.4, ysz = z => 26.3 + z * .79;   // altura de la escalera en z
// Flur (FLX): pasillo a lo largo de -z; la puerta de los padres en z = -29.7 (x ∈ [-3, 3]); la lámpara FL.LAMP en z = -16.
const DOORZ = -29.7;
// cámara entre la puerta y Mika, mirándole a la cara (nunca detrás de la puerta): d0→d1 distancia, side desplazamiento lateral
function doorCam(m, d0, d1, side, k, dy = .3, fov = 40) { const h = hp(m); const d = Math.min(lerp(d0, d1, easeInOut(clamp(k))), h.z - DOORZ - .9); cam([h.x + side, h.y + dy, h.z - d], [h.x, h.y - .35, h.z], fov); }
function flurShake(L, amt = 1) { FL.LAMP.rotation.z = Math.sin(L.T * 9) * .12 * amt; FL.LAMP.rotation.x = Math.sin(L.T * 7) * .06 * amt; FL.PICS.forEach((p, i) => p.rotation.z = Math.sin(L.T * 30 + i) * .05 * amt + (i % 2 ? .08 : -.06) * amt); FL.VASE.position.y = 4 + Math.abs(Math.sin(L.T * 26)) * .25 * amt; FL.DOOR.rotation.y = Math.sin(L.T * 40) * .01 * amt; }
// 34 «KLATSCH! KLATSCH! KLATSCH!»: abajo de la escalera: el plafón se balancea, el cuadro tiembla, Mika mira arriba con cada golpe
shot(38.96, 'C', 'punch', L => { treppeS(L); const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9;
  const m = pose(mika, TRX, stepY(13), stepZ(13), 0, L, [[0, { aRx: 1.2, aRe: .3, headX: -.4 }], [.2, { ...GEST.recoil, aRx: 1.2, aRe: .3, headX: -.5 }]], 'shock', { mouth: d < .25 ? 'o' : 'grimace', eyes: 'wide' }); torch(m, 1, -.6);
  m.root.position.y += d < .15 ? (1 - d / .15) * .2 : 0; klatschFX(L, 38.9, 40.7, { pos: [[.3, .16], [.7, .24], [.5, .1]] }); klatschHit(L, 38.9, 40.7);
  const h = hp(m); cm([h.x + 1.6, ysz(h.z + 7) + 3.4, h.z + 7, h.x, h.y - .8, h.z, 50], [h.x + 1.2, ysz(h.z + 6) + 3.2, h.z + 6, h.x, h.y - .8, h.z, 48], L.k); sh(V(TRX, 0, -28), 20); }, [[.05, 'shake', .5]]);
// 35 «Es kam von oben.»: contrapicado escalera arriba: luz cálida al final, Mika de espaldas apuntando la linterna arriba
shot(40.73, 'S', null, L => { treppeS(L); const m = pose(mika, TRX + .6, stepY(13), stepZ(13), .1, L, { aRx: 2.2, aRe: .1, headX: -.5 }, 'worried'); torch(m, 1);
  const h = hp(m); cm([TRX + 2, h.y - .6, -35, TRX, 20, -4, 50], [TRX + 1.8, h.y - .4, -34.4, TRX, 21, -4, 48], L.k); sh(V(TRX, 0, -20), 26); }, [[0, 'whoosh_up', .4], [.3, 'creepy_ting', .4]]);
// 36 «Ich hatte Angst, es meinen Eltern zu sagen.»: subiendo despacio, escalón a escalón, sudando; cámara delante bajando
shot(41.76, 'R', null, L => { treppeS(L); const k = lerp(11, 8, L.k); const kk = Math.floor(k); const fr = k - kk; const y = lerp(stepY(kk), stepY(kk + 1), 1 - fr), z = lerp(stepZ(kk), stepZ(kk + 1), 1 - fr);
  const m = put(mika, TRX, y, z, 0); actuar(m, 0, [[0, { ...climbP(L.T * .6, 0), aRx: 1.4, aRe: .2, aLx: .4, lean: .15 }]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(m, L.T, 2); torch(m, 1, -.2);
  const h = hp(m); cm([h.x + 1.6, ysz(h.z + 8) + 3.4, h.z + 8, h.x, h.y - .8, h.z, 46], [h.x + 1.2, ysz(h.z + 7) + 3.2, h.z + 7, h.x, h.y - .8, h.z, 44], L.k); sh(V(TRX, 0, -14), 20); }, [[0, 'wood_creak', .6], [.7, 'wood_creak', .5], [1.3, 'gulp', .5]]);
// 37 «Aber je näher ich ihrem Zimmer kam,»: pasillo de arriba: Mika avanza de puntillas hacia la puerta del fondo, travelling detrás-lateral
shot(43.68, 'W', null, L => { flurS(L, { door: 30 }); const z = lerp(2, -12, L.k); const m = put(mika, FLX + .6, 0, z, PI); actuar(m, 0, [[0, { ...tipP(L.T), aRx: 1.2, aRe: .3 }]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'flat' }); torch(m, 1, -.15);
  flurShake(L, .2); cm([FLX - .8, 6.6, z + 9, FLX + .4, 3.4, z - 4, 46], [FLX - .8, 6.6, z + 9, FLX + .4, 3.4, z - 4, 46], 0); sh(V(FLX, 0, z - 8), 24); }, [[0, 'steps', .3], [.6, 'wood_creak', .4]]);
// 38 «desto lauter wurde es.»: la puerta MAMA & PAPA de frente: vibra, la luz de debajo late, ondas cada vez más grandes
shot(45.48, 'Z', 'slow', L => { flurS(L, { door: 40 + Math.abs(Math.sin(L.T * 12)) * 40 }); flurShake(L, .5 + L.k * .5); rings(V(FLX, 5, DOORZ + .5), L.T, 4, .5 + L.k * .9);
  cm([FLX + .4, 5.4, -14, FLX, 5.2, DOORZ, 46], [FLX + .3, 5.4, -19, FLX, 5.4, DOORZ, 44], L.k); sh(V(FLX, 0, -24), 16); }, [[0, 'hum_low', .5]]);
// 39 «KLATSCH! KLATSCH!»: plano del pasillo: cuadros torcidos, la lámpara se balancea, el jarrón salta; Mika da un salto atrás
shot(46.81, 'C', 'punch', L => { flurS(L, { door: 90 }); flurShake(L, 1.6); const m = pose(mika, FLX - .4, 0, -14, PI + .2, L, [[0, GEST.recoil]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 1, .1); saltar(m, L.lt, 0, { h: 1, dur: .3 });
  klatschFX(L, 46.8, 48, { pos: [[.32, .16], [.68, .24]] }); klatschHit(L, 46.8, 48);
  cm([FLX + 3.6, 7, -4, FLX - .4, 4.6, -18, 50], [FLX + 3.2, 6.8, -5.4, FLX - .4, 4.6, -18, 48], L.k); sh(V(FLX, 0, -16), 22); }, [[0, 'shake', .5], [.3, 'glass_rattle', .4]]);
// 40 «Es kam aus dem Schlafzimmer»: primer plano del cartel MAMA & PAPA (corazón), la puerta tiembla
shot(48.00, 'F', null, L => { flurS(L, { door: 60 }); flurShake(L, .4); const s = hW(FL.sign);
  cm([s.x + .6, s.y - .2, s.z + 6, s.x, s.y, s.z, 40], [s.x + .4, s.y - .1, s.z + 4.6, s.x, s.y, s.z, 38], L.k); sh(s, 10); }, [[0, 'flash', .4], [.2, 'heartbeat', .5]]);
// 41 «von Mama und Papa.»: Mika traga saliva, sudando, la luz cálida de la rendija le ilumina la cara desde abajo
shot(49.12, 'S', null, L => { flurS(L, { door: 70 }); const m = pose(mika, FLX + .4, 0, DOORZ + 7, PI, L, { aRx: 1.2, aRe: .3, headX: .05 }, 'worried', { mouth: L.lt > .5 ? 'grimace' : 'o' }); torch(m, 1, .3); sweat(m, L.T, 2);
  doorCam(m, 5.6, 4.8, 1, L.k, .2, 44); }, [[.45, 'gulp', .7]]);
// 42 «Ich drückte mein Ohr an die Tür.»: de perfil: pega la oreja a la puerta, ojos cerrados para escuchar
shot(50.25, 'I', null, L => { flurS(L, { door: 60 }); const m = pose(mika, FLX + .6, 0, DOORZ + 1.4 - (1 - easeOut(clamp(L.lt / .5))) * 1.2, PI - 1.35, L, [[0, { aRx: .6, aRe: .8 }], [.5, { aLx: 1.1, aLz: -.5, aLe: .5, lean: .1, headZ: -.25, aRx: .4 }]], 'worried', { eyes: L.lt > .5 ? 'closed' : 'normal', mouth: 'flat' }); torch(m, 0);
  const h = hp(m); cm([FLX + 5, h.y + .6, h.z + 2.6, h.x, h.y - .5, h.z - .4, 46], [FLX + 4.6, h.y + .5, h.z + 2, h.x, h.y - .5, h.z - .4, 44], L.k); sh(V(FLX, 0, DOORZ + 2), 12); }, [[.3, 'cloth', .5], [.5, 'silence_tick', .4]]);
// 43 «KLATSCH! KLATSCH!»: primerísimo plano: con cada golpe la cara rebota contra la puerta y abre los ojos de par en par
shot(51.88, 'G', 'punch', L => { flurS(L, { door: 90 }); flurShake(L, .8); const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9;
  const m = pose(mika, FLX + .6 + (d < .15 ? (1 - d / .15) * .5 : 0), 0, DOORZ + 1.4, PI - 1.35, L, { aLx: 1.1, aLz: -.5, aLe: .5, headZ: -.2 }, 'shock', { eyes: 'wide', mouth: 'o' });
  klatschFX(L, 51.8, 53, { pos: [[.3, .18], [.7, .26]] }); klatschHit(L, 51.8, 53);
  const h = hp(m); cm([FLX + 4.8, h.y + .4, h.z + 2.2, h.x, h.y - .4, h.z - .4, 44], [FLX + 4.4, h.y + .4, h.z + 1.8, h.x, h.y - .4, h.z - .4, 42], L.k); sh(V(FLX, 0, DOORZ + 2), 12); }, []);
// 44 «Ich klopfte.»: llama con los nudillos: TOK TOK
shot(53.03, 'W', null, L => { flurS(L, { door: 60 }); const kn = Math.abs(Math.sin(L.lt * 10)); const m = pose(mika, FLX + 1, 0, DOORZ + 2.4, PI + .15, L, { aRx: 1.7 + kn * .25, aRe: 1.2 - kn * .3, aRz: .3, lean: .05, headY: -.3 }, 'worried', { mouth: 'flat' }); torch(m, 0);
  if (L.lt > .1) badge('big', 'TOK TOK', W / 2, H * .2, (L.lt - .1) / .25, 1, .8);
  cm([FLX + 4.4, 7.4, DOORZ + 8.4, FLX + .4, 4.6, DOORZ + .6, 46], [FLX + 4, 7.2, DOORZ + 7.6, FLX + .4, 4.6, DOORZ + .6, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.08, 'knock', .8], [.38, 'knock', .8]]);
// 45 «Es hörte auf.»: la puerta, quieta; la luz de debajo se apaga poco a poco
shot(53.80, 'B', null, L => { flurS(L, { door: lerp(60, 8, easeOut(L.k)) }); FL.glow.material.color.setRGB(2.4 * (1 - L.k * .7), 1.9 * (1 - L.k * .7), 1.3 * (1 - L.k * .7));
  const m = pose(mika, FLX + 1, 0, DOORZ + 2.6, PI + .15, L, { aRx: .4, headX: .1 }, 'worried'); torch(m, 0);
  cm([FLX - 3, 7, DOORZ + 9, FLX + .4, 4.4, DOORZ + .6, 46], [FLX - 2.6, 6.8, DOORZ + 8.2, FLX + .4, 4.4, DOORZ + .6, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.1, 'silence_tick', .5]]);
// 46 «Stille.»: cara de Mika en silencio, solo parpadea; viñeta
shot(54.42, 'F', null, L => { flurS(L, { door: 6 }); grade.uniforms.vig.value = .6; const m = pose(mika, FLX + .4, 0, DOORZ + 6.4, PI, L, { aRx: .3 }, 'worried', { mouth: 'flat', eyes: L.lt > .3 && L.lt < .38 ? 'closed' : 'side_l' }); torch(m, 0);
  doorCam(m, 4.8, 4.2, -.8, L.k, .3, 44); }, [[0, 'heartbeat', .4]]);
// 47 «Dann ging es wieder los.»: FUERA: la casa entera tiembla en la noche, ventanas parpadeando, tejas que saltan; ondas
shot(54.96, 'Z', null, L => { mondS(L); const p = DP(); shakeHouse(MH, L.T, 1); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = (i % 3 ? .1 : .6 + Math.abs(Math.sin(L.T * 14 + i)) * 1.6));
  TILES.forEach((t, i) => { const k = ((L.lt * 1.6) + i / TILES.length) % 1; t.visible = true; t.position.set(p.x - 6 + (i % 4) * 1.4, 18 + 6 * k - 9 * k * k, p.z - 4 + (i * 2.3) % 8); t.rotation.set(k * 6, i, k * 4); });
  rings(V(p.x - 6, 12, p.z), L.T, 3, 1.4);
  cm([p.x + 22, 8, p.z + 12, p.x - 6, 9, p.z, 52], [p.x + 20, 7.6, p.z + 10, p.x - 6, 9, p.z, 50], L.k); sh(V(p.x - 4, 0, p.z), 34); }, [[0, 'shake', .6], [.3, 'wood_creak', .6], [.6, 'rubble', .4]]);
// ---------- d: «Schneller!», la lavadora que no existe y la puerta (56,21 – 71,8 s) ----------
// 48 «Schneller!»: la casa tiembla MÁS rápido; un coche aparcado pita con las luces y el vecino de enfrente enciende la luz
shot(56.21, 'R', 'punch', L => { mondS(L); const p = DP(); shakeHouse(MH, L.T * 1.7, 1.4); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = (i % 3 ? .1 : .6 + Math.abs(Math.sin(L.T * 22 + i)) * 1.6));
  rings(V(p.x - 6, 10, p.z), L.T * 1.8, 4, 1.4); badge('red', 'SCHNELLER!', W / 2, H * .2, L.lt / .25, 1, 1.1);
  cm([p.x + 20, 4, p.z - 10, p.x - 6, 9, p.z, 50], [p.x + 18, 4.4, p.z - 8, p.x - 6, 9, p.z, 48], L.k); sh(V(p.x - 4, 0, p.z), 30); }, [[0, 'shake', .6], [.2, 'alarm_soft', .4]]);
// 49 «Mama? Papa?»: Mika grita hacia la puerta con las manos en la boca
shot(57.10, 'S', null, L => { flurS(L, { door: 70 }); flurShake(L, .4); const m = pose(mika, FLX + .4, 0, DOORZ + 7, PI + .15, L, { aLx: 2.1, aRx: 2.1, aLz: -.3, aRz: -.3, aLe: 2.2, aRe: 2.2, lean: -.05 }, 'shout', { mouth: 'o' }); torch(m, 0);
  bubble(m, 'MAMA? PAPA?', (L.lt - .1) / .3, 1.6); doorCam(m, 5.8, 5.2, 1.6, L.k, .8, 48); }, [[0, 'shout_m', .3]]);
// 50 «Habt ihr das Klatschen gehört?»: plano medio, se encoge de hombros, «?» grande
shot(58.22, 'W', null, L => { flurS(L, { door: 50 }); const m = pose(mika, FLX + .4, 0, DOORZ + 7, PI - .25, L, [[0, GEST.shrug]], 'confused', { mouth: 'talk' }); torch(m, 0);
  pop3('q', '?', hp(m).add(V(-1.6, 2.2, 0)), L, .5); doorCam(m, 5.8, 5.2, -1.4, L.k, .6, 46); }, [[.5, 'pop', .4]]);
// 51 «Mama sagte: Hmm…»: la puerta cerrada de frente; detrás suena la voz de mamá: bocadillo «HMM…» desde la puerta
shot(59.45, 'I', null, L => { flurS(L, { door: 50 }); const s = hW(FL.sign); if (L.lt > .7) badge3('bubble', 'HMM…', s.clone().add(V(-.6, 1.6, .5)), (L.lt - .7) / .3);
  cm([s.x - .8, 5.8, s.z + 12, s.x, 5.6, s.z, 46], [s.x - .6, 5.8, s.z + 10, s.x, 5.6, s.z, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.2, 'silence_tick', .4], [.7, 'pop', .4]]);
// 52 «nein, Schatz.»: la cara de Mika, aliviado a medias, bocadillo «NEIN, SCHATZ.» desde la puerta
shot(61.09, 'F', null, L => { flurS(L, { door: 50 }); const m = pose(mika, FLX + .4, 0, DOORZ + 6.4, PI + .2, L, { aRx: .4 }, 'confused', { mouth: 'flat' }); torch(m, 0);
  badge('tag', 'NEIN, SCHATZ.', W / 2, H * .13, L.lt / .25); doorCam(m, 5, 4.4, -.8, L.k, .5, 44); }, [[0, 'pop', .4]]);
// 53 «Das ist bestimmt die Waschmaschine.»: (lo que dice mamá) una lavadora que centrifuga y tiembla, con burbujas; «WASCHMASCHINE?»
shot(62.14, 'P', null, L => { waschS(L); show(WASHER, WKX - 6, 0, -6.6, 0, 1.1); WASHER.position.x += Math.sin(L.T * 40) * .08; WASHER.rotation.z = Math.sin(L.T * 33) * .02; WK.HOLE.visible = false;
  badge('cyan', 'WASCHMASCHINE?', W / 2, H * .2, L.lt / .3, 1, .9); grade.uniforms.lift.value = .03;
  cm([WKX - 4, 6, 6, WKX - 6, 3, -6.6, 44], [WKX - 4.6, 5.4, 3.6, WKX - 6, 3, -6.6, 42], L.k); sh(V(WKX - 6, 0, -6), 16); }, [[0, 'machine_shake', .6], [.2, 'water_slosh', .5]]);
// 54 «Komm nicht rein!»: la puerta: bocadillo rojo enorme «KOMM NICHT REIN!»; Mika da un respingo hacia atrás
shot(63.60, 'C', 'punch', L => { flurS(L, { door: 70 }); flurShake(L, .3); const m = pose(mika, FLX + 1.6, 0, DOORZ + 5.6 + easeOut(clamp(L.lt / .3)) * 1.2, .35, L, [[0, GEST.recoil]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 0);
  badge('red', 'KOMM NICHT REIN!', W / 2, H * .2, L.lt / .2, 1, .95);
  cm([FLX - 1.6, 6, DOORZ + 15, FLX + 1.2, 4.4, DOORZ + 5.4, 46], [FLX - 1.4, 5.8, DOORZ + 13.8, FLX + 1.2, 4.4, DOORZ + 5.4, 44], L.k); sh(V(FLX, 0, DOORZ + 5), 16); }, [[0, 'slam', .5], [.05, 'gasp', .5]]);
// 55 «Wir haben gar keine Waschmaschine.»: en el lavadero: el hueco VACÍO, el barreño con tabla de lavar; Mika lo señala con cara de póquer
shot(64.54, 'Z', null, L => { waschS(L); WK.HOLE.visible = true; const m = pose(mika, WKX - 2.6, 0, -2, -.5, L, [[0, { aLx: .2 }], [.3, GEST.point_l]], 'sus', { mouth: 'flat' }); torch(m, 0);
  badge('red', '0 WASCHMASCHINEN', W / 2, H * .17, (L.lt - .4) / .3, 1, .8);
  cm([WKX + 1, 5.6, 7, WKX - 3.4, 3.8, -5, 46], [WKX + .6, 5.4, 5.6, WKX - 3.4, 3.8, -5, 44], L.k); sh(V(WKX - 3, 0, -4), 16); }, [[0, 'record_scratch', .5], [.4, 'pop', .4]]);
// 56 «Ich hatte Angst.»: de vuelta en el pasillo, Mika tiembla y suda, la luz de la rendija vuelve a latir
shot(66.12, 'R', null, L => { flurS(L, { door: 40 + Math.abs(Math.sin(L.T * 8)) * 30 }); const m = pose(mika, FLX + .4 + Math.sin(L.T * 40) * .03, 0, DOORZ + 6.4, PI, L, { aLx: .9, aRx: .9, aLz: -.2, aRz: -.2, aLe: 1.6, aRe: 1.6, crouch: .1 }, 'worried', { mouth: 'grimace' }); torch(m, 0); sweat(m, L.T, 2);
  doorCam(m, 4.8, 4.2, .8, L.k, .3, 44); }, [[0, 'shiver', .5]]);
// 57 «Aber ich musste es wissen.»: se seca el sudor, frunce el ceño, decidido; contrapicado
shot(67.06, 'W', null, L => { flurS(L, { door: 60 }); const m = pose(mika, FLX + .4, 0, DOORZ + 6.4, PI, L, [[0, { aRx: 2.2, aRe: 2.2, aRz: .4 }], [.5, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: -.1 }]], 'determined', { mouth: 'flat' }); torch(m, 0);
  doorCam(m, 5, 4.4, -1.2, L.k, -2, 46); }, [[.4, 'whoosh_up', .5]]);
// 58 «Ich griff nach der Klinke…»: primerísimo plano: su mano se acerca y agarra el picaporte dorado; tiembla
shot(68.50, 'I', 'slow', L => { flurS(L, { door: 70 }); const m = pose(mika, FLX + 2.4, 0, DOORZ + 2.2, PI - .1, L, [[0, { aRx: .8, aRe: .6 }], [.5, { aRx: 1.45, aRe: .25, aRz: -.05, lean: .08 }]], 'worried', { mouth: 'flat' }); torch(m, 0);
  const k = hW(FL.knob); cm([k.x + 2.4, k.y + 1.2, k.z + 4, k.x, k.y, k.z, 40], [k.x + 1.6, k.y + .9, k.z + 2.8, k.x, k.y, k.z, 38], L.k); sh(k, 10); }, [[.4, 'click_metal', .5]]);
// 59 «und öffnete die Tür.»: la puerta se abre hacia dentro, una luz blanca cegadora sale y baña a Mika; su cara de horror; final en blanco
shot(69.62, 'F', null, L => { flurS(L, { door: 60 + L.k * 400 }); const e = easeIn(clamp(L.lt / 1.2)); FL.DOOR.rotation.y = -e * 1.5;
  const m = pose(mika, FLX + 1.2, 0, DOORZ + 5.6, PI, L, [[0, { aRx: 1.4, aRe: .25 }], [.5, { ...GEST.shock }]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 0);
  grade.uniforms.flash.value = clamp((L.lt - 1.3) / .8) * .95; FILL.color.setRGB(1, 1, 1); doorCam(m, 4.4, 3.4, .6, L.k, .3, 46); }, [[0, 'door_open', .7], [.1, 'wood_creak', .6], [.6, 'riser_short', .6], [1.4, 'braam', .8]]);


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
window.DBG = { THREE, applyPose, hp, mika, cam, renderer, composer, bloom, sun, grade, scene, camera, ST, MT, FL };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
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
  if (v === 0) { flurS(L, { door: 160 }); FL.PICS.forEach((p, i) => p.rotation.z = i % 2 ? .12 : -.1); FL.LAMP.rotation.z = .18;
    const m = put(mika, FLX + .2, 0, DOORZ + 6, .2); actuar(m, 0, [[0, { aRx: .9, aRz: .5, aRe: 1.9, aLx: .9, aLz: .5, aLe: 1.9, lean: -.1, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); torch(m, 0);
    cam([FLX + 1.6, 5.8, DOORZ + 18], [FLX, 3.2, DOORZ + 3], 50); sh(V(FLX, 0, DOORZ + 5), 16); finishCover();
    strokeTxt('KLATSCH!', W * .27, H * .4, 104, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 24, -.2); strokeTxt('KLATSCH!', W * .74, H * .47, 100, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 24, .15);
    strokeTxt('JEDE NACHT', W / 2, H * .19, 104, 'Lilita', ['#ffffff', '#ffe8c0'], '#1a0a00', 24);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(V(FLX + .2, 0, DOORZ + 6)); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 200, (ft[1] - hd[1]) / 2 + 70);
    strokeTxt('…AUS DEM ZIMMER', W / 2, H * .815, 92, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 24, -.02); strokeTxt('MEINER ELTERN?!', W / 2, H * .868, 100, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 26, -.02);
  } else { mondS(L); const p = DP(); shakeHouse(MH, 1.3, 1); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = i % 3 ? .1 : 2);
    const m = put(mika, p.x + 13, 0, p.z + 5, 1.0); actuar(m, 0, [[0, { aLx: 1.5, aLz: -1.1, aLe: .1, aRx: .9, aRz: .5, aRe: 1.9, headY: -.2, lean: -.06 }]], { T }); cara(m, T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: 1 }); torch(m, 0);
    cam([p.x + 25, 6, p.z + 12], [p.x + 5, 5.4, p.z + 2.6], 56); sh(V(p.x + 4, 0, p.z), 30); finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 96, 'Lilita', ['#ffffff', '#d8e8ff'], '#0a1430', 22);
    strokeTxt('IST KLATSCHEN', W / 2, H * .225, 110, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 26, -.02); strokeTxt('VERBOTEN', W / 2, H * .29, 140, 'Lucky', ['#ff8a8a', '#d6202f'], '#3a0008', 30, -.02);
    strokeTxt('KLATSCH!', W * .3, H * .42, 96, 'Lucky', ['#ffffff', '#ffe07a'], '#3a0014', 22, -.2);
    const hd = proj(hp(m).add(V(0, .5, 0))), ft = proj(m.root.position.clone()); ringMark((hd[0] + ft[0]) / 2, (hd[1] + ft[1]) / 2 - 10, 170, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('…ABER WER KLATSCHT HIER?', W / 2, H * .84, 84, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 22, -.02); } };

