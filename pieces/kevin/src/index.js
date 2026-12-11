// PATRICK — «In dieser Stadt heißen alle Patrick.» Huss (11) es el único con otro nombre: siempre tiene la culpa.
// Una noche desaparecen todos los girasoles; Huss estaba en la cárcel. Grita «Patrick!» con el último girasol y llega corriendo el macho cabrío gigante.
// Ciudad propia: Patricksdorf (casas con jardín y girasoles, plaza con Rathaus, escuela y Polizei). Look realista de ebbe (cielo con nubes, AgX/neutral, DOF).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs } from './ebwelt.js';
import { patricksdorf, klasse, zelle, amt, sonnenblume, testblatt, ziegenbock, bus, megafon, kaputtFenster, kette, birne, absperrung, HOUSES_Z, HUSS_Z } from './pwelt.js';
import { makeHuss, makeMama, makePapa, makeLehrerin, makeOma, makeBauer, makeKowalski, makeRufer, makeKind, nameTag } from './pvolk.js';
import { makeExtra } from './ecast.js';
import { makeCop } from './gcast.js';
import { polizei, scooter } from './gsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 78.9, U = W / 720, PI = Math.PI;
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
// Patricksdorf (x = 0): calle a lo largo de z (|x| < 7), jardines con girasoles |x| 11–26, casas en x = ±36 (z = -40…402 cada 26); casa de Huss oeste z = 120;
//   plaza z ∈ [-170, -50] con fuente (0, -110), escuela (-74, -110), Polizei (74, -110), Rathaus (0, -192). Interiores: aula (KLX), celda (ZLX), Standesamt (AMX).
const KLX = 6000, ZLX = 6700, AMX = 7400;
const PD = patricksdorf(scene), KL = klasse(scene, KLX), ZL = zelle(scene, ZLX), AM = amt(scene, AMX);
KL.DESKS.forEach(d => d.scale.setScalar(.72)); KL.LD.scale.setScalar(.76);   // muebles a escala de niño
console.log('sets', performance.now()|0);
const SETS = { PD: PD.g, KL: KL.g, ZL: ZL.g, AM: AM.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const huss = makeHuss(scene), mama = makeMama(scene), papa = makePapa(scene), lehrerin = makeLehrerin(scene), oma = makeOma(scene), bauer = makeBauer(scene), kowa = makeKowalski(scene), rufer = makeRufer(scene);
kitFace(huss, 'kid'); kitFace(mama, 'girl'); kitFace(papa, 'hero'); kitFace(lehrerin, 'girl'); kitFace(oma, 'girl'); kitFace(bauer, 'mustache'); kitFace(kowa, 'girl'); kitFace(rufer, 'kid');
const COPS = Array.from({ length: 4 }, (_, i) => { const c = nameTag(makeCop(scene, i)); kitFace(c, i % 2 ? 'mustache' : 'hero'); return c; }); const chef = COPS[1];
const KIDS = Array.from({ length: 26 }, (_, i) => { const c = makeKind(scene, i); kitFace(c, ['kid', 'girl', 'kid', 'plain'][i % 4]); return c; });
const NB = Array.from({ length: 46 }, (_, i) => { const c = nameTag(makeExtra(scene, i)); kitFace(c, ['girl', 'plain', 'kid', 'hero', 'girl', 'mustache', 'kid', 'plain'][i % 8]); return c; });
console.log('cast', performance.now()|0); const MAIN = [huss, mama, papa, lehrerin, oma, bauer, kowa, rufer, ...COPS];
const POOL = [...MAIN, ...KIDS, ...NB];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const GOAT = P_(ziegenbock(scene)); outline(GOAT, OC);
const BUS = P_(bus(scene)); outline(BUS, OP);
const SUN1 = P_(sonnenblume(null, 4.2, 1)); const POT = P_((() => { const g = new THREE.Group(); cyl(1.2, .9, 1.8, mat(0xc8603a, { roughness: .8 }), 14, g, 0, .9, 0); cyl(1.1, 1.1, .1, mat(0x4a2a14), 14, g, 0, 1.75, 0); return g; })()); outline(SUN1, OP); outline(POT, OP);
const MEGA = P_(megafon(null)); const FENSTER = P_(kaputtFenster(null)); outline(FENSTER, OP); const KETTE = P_(kette(null)); outline(KETTE, OP); const BIRNE = P_(birne(null));
const ABSP = Array.from({ length: 5 }, () => { const a = P_(absperrung(null, 12)); outline(a, OP); return a; });
const POLC = Array.from({ length: 3 }, () => { const c = P_(polizei(null)); c.scale.setScalar(1.6); outline(c, OP); return c; });
const ROLLER = P_(scooter(null)); outline(ROLLER, OP);
const TESTS = Array.from({ length: 16 }, (_, i) => P_(testblatt('Patrick', '1'))); const T6 = P_(testblatt('Huss', '6'));
const TOPF = P_((() => { const g = new THREE.Group(); cyl(1.4, 1.4, 1.6, mat(0x8a8e96, { metalness: .7, roughness: .3 }), 18, g, 0, .8, 0); cyl(1.45, 1.45, .2, mat(0x6a6e76, { metalness: .7 }), 18, g, 0, 1.7, 0); for (const s of [-1, 1]) box(.8, .2, .3, mat(0x2a2a2a), .05, g, s * 1.6, 1.4, 0); return g; })()); outline(TOPF, OP);
const KELLE = P_((() => { const g = new THREE.Group(); cyl(.08, .08, 3, mat(0xc0c4cc, { metalness: .9, roughness: .2 }), 6, g, 0, 1.5, 0); const b = sphere(.5, mat(0xc0c4cc, { metalness: .9, roughness: .2 }), g, 0, 0, .2, 12, 8); b.scale.y = .5; return g; })());
const TISCH = P_((() => { const g = new THREE.Group(); box(12, .5, 6, mat(0xf4f4f4), .05, g, 0, 4.6, 0); box(12.2, .1, 6.2, mat(0xd8323a, { map: canvasTex(64, 64, (c, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { c.fillStyle = (x + y) / 8 % 2 ? '#d8323a' : '#ffffff'; c.fillRect(x, y, 8, 8); } }) }), 0, g, 0, 4.9, 0); for (const sx of [-5.4, 5.4]) for (const sz of [-2.4, 2.4]) cyl(.18, .18, 4.6, mat(0x6a4a2a), 6, g, sx, 2.3, sz);
  for (let k = 0; k < 6; k++) { const x = -4.5 + (k % 3) * 4.5, z = k < 3 ? -1.6 : 1.6; cyl(1, .8, .3, mat(0xffffff), 16, g, x, 5.1, z); cyl(.8, .8, .1, mat(0xe8a030), 16, g, x, 5.27, z); } return g; })()); outline(TISCH, OP);
const PINS = Array.from({ length: 4 }, (_, i) => P_(textPlane(3.4, 2.4, 340, 240, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a2a'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#d8202a'; c.font = `700 ${[60, 56, 70, 52][i]}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['WO SIND', 'HUSS WAR', 'GEBT', 'UNSERE'][i], w / 2, 80); c.fillText(['SIE?!', 'ES!', 'SIE HER!', 'BLUMEN!'][i], w / 2, 170); })));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const PETALS = Array.from({ length: 14 }, (_, i) => { const p = P_(new THREE.Mesh(new THREE.ConeGeometry(.3, 1.1, 4), mat(0xffc81a, { roughness: .6 }))); p.scale.z = .3; return p; });
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .06, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;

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
  GOAT.scale.setScalar(1); GOAT.userData.set(0); huss.props.huss.visible = true; huss.props.pat.visible = false; for (const c of POOL) if (c.props.tag) c.props.tag.visible = true;
  for (const k in SETS) SETS[k].visible = false; for (const l of PD.LAMPS) l.userData.lamp.material.emissiveIntensity = .15; FX2D.length = 0; for (const l of LP) l.intensity = 0;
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
  if (o.turn) ry += (1 - clamp(o.turn(i))) * PI * .92; put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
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
// el pueblo: o.t = 'day' | 'noon' | 'dawn' | 'dusk' | 'night'; o.sun = 'full' | 'eaten' (girasoles); o.spur = huellas
function dorf(L, o = {}) { use('PD'); const t = o.t ?? 'day'; if (t === 'night') { night(o.fill ?? 26); PD.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = 2.6); } else if (t === 'dawn') dawn(); else if (t === 'dusk') { dusk(); PD.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = 1.4); } else day(t);
  const s = o.sun ?? 'full'; PD.FELD.set(s); PD.FELDH.set(o.husSun ?? s); PD.POTS.set(s); PD.SPUR.visible = !!o.spur; }
function schule(L, tight = false) { use('KL'); KL.DESKS.forEach((d, n) => d.position.set(-21 + Math.floor(n / 3) * (tight ? 6.4 : 14), 0, -8 + (n % 3) * 12)); inside(1.0, 36); lp(0, KLX - 20, 16, 0, 90, 0xcfe4ff, 70); }
function zelle_(L, nachts = false) { use('ZL'); inside(nachts ? .45 : .8, nachts ? 14 : 26); if (nachts) { lp(0, ZLX + 4, 15, -7, 50, 0x7a9aff, 40); hemi.color.setRGB(.5, .6, 1); } else lp(0, ZLX + 4, 15, -7, 70, 0xfff0d0, 40); }
function standesamt(L) { use('AM'); inside(1.0, 34); }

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
const KEY = /^(Stadt|Patrick|Mama|Papa|Ziegenbock|Schule|Klassenarbeit|Name|Note|Eins|mir|Sechs|Huss|ruft|ganze|viertausend|4000|Abendessen|Dreihundertzwölf|312|Kinder|Ärger|Fenster|Roller|bemerkt|einzige|anderen|Schuld|dreiundvierzig|43|Gefängnis|Morgens|Sonnenblume|weg|Alle|Nacht|Haus|ersten|Dreitausendfünfhundert|3500|aufeinander|Polizei|Niemand|finden|Fünf|Tage|nichts|Idee|letzte|hoch|einer|Bus|eingesperrt|Leben|bleiben|geändert)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- a: gancho, la familia Patrick, la escuela, Huss, el grito en la plaza, 4000 (0 – 25,77 s) ----------
// helpers de esta pieza
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const SW = .2;                          // altura de la acera
const HZ = HUSS_Z;                      // casa de Huss (oeste, x = -36)
const CHEERP = (L, i = 0) => { const j = Math.abs(Math.sin(L.T * 7 + i)); return { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }; };
const SHOUT = { aLx: 1.9, aRx: 1.9, aLz: -.55, aRz: -.55, aLe: 2.2, aRe: 2.2, lean: -.12, headX: -.25 };   // manos en bocina
const paper = (p, x, y, z, rz = 0) => { p.visible = true; p.position.set(x, y, z); p.rotation.set(-PI / 2, 0, rz); p.scale.setScalar(1); return p; };
// en el aula: los niños sentados (fila j, pupitre i) mirando a la pizarra
const deskP = (i, j) => [KLX - 21 + i * 14, -8 + j * 12], DY = 5.45 * .72 + .03;
function sitDesk(c, i, j, L, p = {}, expr = 'neutral', ex = {}) { const [x, z] = deskP(i, j); sit(c, x, 2.5, z + 3.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.1, aRe: 1.1, ...p }); cara(c, L.T, { expr, ...ex }); return c; }

// 1 «In dieser Stadt heißen alle»: GANCHO. La calle principal de Patricksdorf llena de vecinos, todos con la pegatina «HALLO, ICH BIN PATRICK»; saludan
shot(0, 'C', 'hook', L => { dorf(L); crowdBox(L, -6.5, 6.5, 84, 116, 18, 3, { mode: i => i % 3 ? 'wave' : 'look', jit: .25 }); crowdBox(L, -10.6, -8, 84, 124, 5, 4, { y: SW, mode: 'wave' }); crowdBox(L, 8, 10.6, 84, 124, 5, 5, { y: SW, mode: 'look' });
  cm([0, 16, 146, 0, 4, 100, 46], [0, 10, 134, 0, 4.4, 100, 44], L.k); SHC = V(0, 0, 106); }, [[0, 'birds', .5], [.1, 'city_amb', .5]]);
// 2 «Patrick!»: golpe de zoom a la pegatina de un vecino; al grito todos levantan los brazos
shot(1.22, 'Z', 'punch', L => { dorf(L); const c = NB[2], go = L.T > 1.66; put(c, 1, 0, 50, 0); actuar(c, 0, [[0, go ? CHEERP(L) : { aLx: .2, aRx: .2, headY: .1 }]], { T: L.T }); if (go) laughF(c, L.T); else cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  crowdBox(L, -9, 9, 26, 42, 12, 6, { mode: go ? 'cheer' : 'look', face: V(1, 0, 70) }); const k = clamp((L.T - 1.66) / .4);
  cm([2.4, 5.6 * .96, 57, 1.2, 4.7, 50, 32], [3.4, 6.2, 61, 1, 5, 50, 40], easeOut(k)); }, [[.44, 'cheer', .8]]);
// 3 «Siehst du?»: Huss en el camino de su jardín, entre girasoles, mira a cámara y se encoge de hombros
shot(2.36, 'W', null, L => { dorf(L); pose(huss, -15, 0, HZ, PI / 2 - .15, L, 'shrug'); talk(huss, L.T, 2.36, 2.87, 'smile');
  onBody(huss, 13, .25, .08, 42, L.k, 11, .1); }, [[.05, 'cloth', .5]]);
// 4 «Meine Mama heißt Patrick!»: Mama riega los girasoles con su pegatina; al «Patrick!» se gira y saluda feliz
shot(2.87, 'S', null, L => { dorf(L); const go = L.T > 3.7; pose(mama, -13.4, 0, HZ, go ? PI / 2 : PI / 2 + .9, L, go ? 'wave' : { aRx: 1.1, aRe: .6, headX: .2 }, 'happy', { mouth: go ? 'open_smile' : 'smile' });
  pose(huss, -19, 0, HZ + .2, PI / 2, L, { headY: -.2 }, 'neutral');
  onBody(mama, 11, -.25, .14, 42, L.k, 9, -.05); }, [[.1, 'pour', .5], [.88, 'pop', .5]]);
// 5 «Mein Papa heißt Patrick!»: Papa en la acera junto al coche, pulgar arriba; al grito levanta los brazos
shot(4.46, 'R', 'punch', L => { dorf(L); const go = L.T > 5.25; pose(papa, -9.2, SW, HZ - 22, PI / 2 + .3, L, go ? CHEERP(L) : { aRx: 1.4, aRz: .2, aRe: 1.6, headY: .1 }, 'happy', { mouth: go ? 'laugh' : 'smile' });
  onBody(papa, 12.5, -.25, .04, 44, L.k, 10.5, .2); }, [[.82, 'cheer', .4], [.1, 'car_pass', .4]]);
// 6 «Sogar unser Ziegenbock heißt»: el macho cabrío de la familia en el camino del jardín, masticando un girasol
shot(6.04, 'I', null, L => { dorf(L); show(GOAT, -19, 0, HZ, PI / 2 + .25); GOAT.userData.set(L.T, { chew: 1, look: .15 });
  show(SUN1, -14.6, 5.2, HZ + .4, PI / 2, .5); SUN1.rotation.z = -1.25;
  orb(L.k, V(-17, 4.6, HZ), null, [18, PI / 2 + .35, .3, 44], [15, PI / 2 + .15, .24, 44]); }, [[.1, 'chew', .8], [.6, 'leaves', .5]]);
// 7 «Patrick!»: primer plano de la chapa del collar «PATRICK»; el macho cabrío bala
shot(7.2, 'C', 'punch', L => { dorf(L); show(GOAT, -19, 0, HZ, PI / 2 + .25); GOAT.userData.set(L.T, { mouth: L.T > 7.36 ? .45 : 0, look: -.15 }); GOAT.updateMatrixWorld(true); const p = wpos(GOAT.userData.chapa);
  const a = PI / 2 + .25 - .5, d = V(Math.sin(a), 0, Math.cos(a)); cam([p.x + d.x * 5.5, p.y - .9, p.z + d.z * 5.5], [p.x, p.y, p.z], lerp(36, 32, L.k)); }, [[.18, 'baa', .9]]);
// 8 «In der Schule»: la Patrick-Grundschule en la plaza; los niños (todos «Patrick») entran
shot(8.06, 'W', null, L => { dorf(L); crowdBox(L, -54, -38, -120, -100, 10, 5, { list: KIDS, mode: 'walk', ry: -PI / 2, jit: .1, speed: 3 });
  cm([-24, 7, -88, -62, 12, -110, 50], [-28, 9, -92, -62, 12, -110, 48], L.k); }, [[0, 'kids_laugh', .4], [.2, 'bell_far', .6]]);
// 9 «steht auf jeder Klassenarbeit derselbe Name»: travelling sobre los pupitres: en cada examen «Name: Patrick»
shot(9.0, 'S', null, L => { schule(L, true); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = KLX - 21 + i * 6.4, z = -8 + j * 12; paper(TESTS[i * 3 + j], x + (j - 1) * .6, DY, z - .3, (i + j) % 2 ? .12 : -.1); }
  cm([KLX - 16, DY + 12, -3.6, KLX - 16, DY, -8.4, 44], [KLX - 6.8, DY + 11, -3.8, KLX - 6.8, DY, -8.4, 44], L.k, x => x); }, [[.1, 'paper', .6], [.7, 'pencil', .5]]);
// 10 «Deshalb bekommen alle dieselbe Note:»: la profesora corrige la pila y pone el mismo sello a cada examen
shot(10.5, 'F', null, L => { schule(L); const st = Math.floor(L.lt / .42), ph = (L.lt % .42) / .42; pose(lehrerin, KLX + 16, 0, -23.2, 0, L, { aRx: 1.2 + Math.max(0, Math.sin(ph * PI)) * .9, aRe: 1.2, aLx: 1.1, aLe: 1.2, headX: .45 }, 'smile');
  for (let k = 0; k < 6; k++) paper(TESTS[k], KLX + 13.4 + (k % 2) * .1, 4.85 + k * .04, -19.6 + (k % 3) * .1, k * .1); for (let k = 0; k < Math.min(5, st + 1); k++) paper(TESTS[6 + k], KLX + 17.6, 4.85 + k * .04, -19.6, -.1 + k * .06);
  cm([KLX + 22, 10, -6, KLX + 16, 5.6, -20, 42], [KLX + 20, 9.4, -8, KLX + 16, 5.6, -20, 40], L.k); }, [[.1, 'stamp', .7], [.52, 'stamp', .7], [.94, 'stamp', .7], [1.36, 'stamp', .7]]);
// 11 «eine Eins.»: toda la clase levanta su examen con un 1 verde y celebra
shot(12.2, 'Z', 'punch', L => { schule(L); [[-7, -4.7, 2.45], [7, -4.7, 2.45], [-7, 7.3, 2.45], [7, 7.3, 2.45], [-1.5, -3, 0], [1.8, 2.6, 0], [-3, 13, 0], [3, 12, 0]].forEach(([x0, z, y], n) => { const i = n % 4, j = n >> 2, c = KIDS[n], x = KLX + x0; put(c, x, y, z, PI + (x0 ? -x0 * .03 : 0)); actuar(c, 0, [[0, { aRx: 2.9, aRz: .3, aRe: .3, aLx: 2.6, aLz: .4, crouch: Math.abs(Math.sin(L.T * 7 + i + j)) * .08 }]], { T: L.T }); laughF(c, L.T + i + j); attach(TESTS[n], c.aR.hand, [0, -.9, .3], [PI / 2 - .2, 0, PI], .8); });
  orb(L.k, V(KLX, 4.6, 3), null, [22, PI + .12, .16, 50], [19, PI - .06, .18, 48]); badge('green', '1', W / 2, H * .25, (L.lt - .3) * 3, 1, 1.5); }, [[.3, 'kids_cheer', .6], [.33, 'ding_reveal', .6]]);
// 12 «Alle, außer mir.»: Huss solo en su pupitre, cabizbajo; zoom lento
shot(13.16, 'B', 'slow', L => { schule(L); sitDesk(huss, 3, 1, L, { headX: .35, aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'sad', { mouth: 'frown' }); for (let i = 0; i < 3; i++) sitDesk(KIDS[8 + i], i, 1, L, { aRx: 2.7, aRz: .2, aRe: .3, headY: .3 }, 'happy', { mouth: 'open_smile' });
  onBody(huss, 14, .3, .42, 40, L.k, 9.5, .2, 2.6); }, [[.05, 'sigh', .6]]);
// 13 «Ich habe die einzige Sechs»: el examen de Huss: «Name: Huss», un 6 rojo
shot(14.21, 'C', 'punch', L => { schule(L); const [x, z] = deskP(3, 1); paper(T6, x, DY, z, -.08); cm([x + .3, DY + 5.9, z + 2.2, x, DY, z - .1, 34], [x + .2, DY + 4.7, z + 1.7, x, DY, z - .1, 34], L.k); badge('red', '6', W * .7, H * .3, (L.lt - .15) * 3, 1, 1.3); }, [[.1, 'paper', .6], [.15, 'sad_tone', .6]]);
// 14 «der ganzen Stadt.»: la clase entera se gira y se ríe de Huss
shot(15.2, 'G', null, L => { schule(L); sitDesk(huss, 3, 1, L, { headX: .3, aLx: 1.3, aRx: 1.3, aLe: 2.1, aRe: 2.1 }, 'sad', { mouth: 'grimace' });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { if (j === 1 && i > 2) continue; const c = KIDS[i + j * 4]; const [x, z] = deskP(i, j); put(c, x + 3.6, 0, z + 2, faceTo(V(x + 3.6, 0, z + 2), V(KLX + 21, 0, 7.4))); actuar(c, 0, [[0, { aRx: 1.6, aRe: .1, lean: -.05 + Math.sin(L.T * 14 + i) * .04 }]], { T: L.T }); laughF(c, L.T + i * .7 + j); }
  cm([KLX + 27, 7.6, 16, KLX + 9, 2.6, -4, 50], [KLX + 28, 7.4, 14.5, KLX + 10, 2.6, -4, 48], L.k); }, [[0, 'kids_laugh', .8]]);
// 15 «Denn ich heiße Huss.»: Huss delante de su casa azul, junto al buzón «HUSS»; golpe de zoom en «Huss»
shot(16.11, 'P', null, L => { dorf(L); pose(huss, -13.4, 0, HZ + 3.4, PI / 2 - .2, L, { aLx: .1, aRx: .1, headY: .1 }, 'sad', { mouth: L.T > 16.6 ? 'frown' : 'flat' }); talk(huss, L.T, 16.11, 17.06, 'sad');
  const k = clamp((L.T - 16.62) / .2); cm([-1, 6, HZ + 9, -12.6, 3.8, HZ + 2.8, 46], [-5, 5.6, HZ + 6.5, -12.6, 3.6, HZ + 2.8, 34], easeOut(k)); }, [[.53, 'impact', .6]]);
// 16 «Mama sagt, ich sehe einfach nicht aus»: Mama mira a Huss de arriba abajo con la mano en la barbilla
shot(17.06, 'W', null, L => { dorf(L); pose(mama, -19.5, 0, HZ, PI / 2, L, { aRx: 1.6, aRe: 2.2, aLx: .9, aLz: -.3, aLe: 1.6, headX: .15 + Math.sin(L.T * 3) * .2, headY: -.2 }, 'confused', { mouth: 'wavy' }); talk(mama, L.T, 17.06, 18.3, 'confused');
  pose(huss, -14.6, 0, HZ + .3, -PI / 2 - .2, L, { aLx: .1, aRx: .1, headX: -.25 }, 'worried', { mouth: 'flat' }); cm([-4, 6.4, HZ - 5, -18, 4.6, HZ, 44], [-5, 6, HZ - 3.5, -18, 4.6, HZ, 42], L.k); }, [[.2, 'whoosh_soft', .4]]);
// 17 «wie ein Patrick.»: en fila con tres Patricks con pegatina; Huss, sin pegatina, se encoge de hombros
shot(18.3, 'S', null, L => { dorf(L); for (let i = 0; i < 4; i++) { const z = HZ - 6 + i * 4.2; if (i === 2) { pose(huss, -3, 0, z, PI / 2 + .05, L, 'shrug', 'worried', { mouth: 'grimace' }); continue; } pose(NB[10 + i], -3, 0, z, PI / 2 + .05, L, { aLx: .1, aRx: .1, headY: Math.sin(L.T + i) * .2 }, 'happy', { mouth: 'smile' }); }
  cm([9, 5, HZ - 12, -3, 4, HZ - 3, 44], [9, 5, HZ + 2, -3, 4, HZ + 5, 44], L.k); }, [[.1, 'cloth', .5], [.7, 'boing_metal', .4]]);
// 18 «Jedes Mal, wenn jemand ruft»: en la plaza, un vecino con gorra verde coge aire y se pone las manos en la boca
shot(19.42, 'R', null, L => { dorf(L); const k = clamp(L.lt / .9); pose(rufer, 6, 0, -86, PI - .3, L, { aLx: lerp(.2, 1.9, k), aRx: lerp(.2, 1.9, k), aLz: -.55 * k, aRz: -.55 * k, aLe: 2.2 * k, aRe: 2.2 * k, lean: -.15 * k, headX: -.25 * k }, 'determined', { mouth: k < 1 ? 'o' : 'grin' });
  crowdBox(L, -30, 30, -150, -100, 22, 7, { mode: i => i % 3 ? 'talk' : 'walk', ry: i => i * 1.3, jit: 0 });
  onBody(rufer, 12, .5, .06, 44, L.k, 10, .2); }, [[.1, 'breath', .7], [.4, 'city_amb', .4]]);
// 19 «Patrick!»: el grito, primer plano de la cara con la boca enorme
shot(20.9, 'C', 'punch', L => { dorf(L); pose(rufer, 6, 0, -86, PI - .3, L, SHOUT, 'shout', { mouth: 'scream' }); onFace(rufer, 3.4, .3, .6, 38, L.k, 2.9); }, [[.07, 'whoosh', .5]]);
// 20 «dreht sich die ganze Stadt um.»: plano aéreo: toda la plaza se gira a la vez hacia el que grita
shot(21.81, 'W', null, L => { dorf(L); pose(rufer, 6, 0, -86, PI - .3, L, SHOUT, 'shout', { mouth: 'open_smile' }); const tr = i => clamp((L.lt - .1 - (i % 5) * .05) / .45);
  crowdBox(L, -36, 36, -160, -100, 36, 7, { mode: 'look', face: V(6, 0, -86), jit: .2, turn: tr, expr: 'happy', mouth: 'o' });
  cm([40, 52, -40, 4, 0, -122, 46], [30, 48, -48, 4, 0, -122, 48], L.k); }, [[.1, 'crowd_turn', .8], [.15, 'cloth', .6]]);
// 21 «Du kennst bestimmt auch einen Patrick!»: Huss en la acera señala a cámara; detrás, toda la calle levanta la mano al grito
shot(23.11, 'I', null, L => { dorf(L); const go = L.T > 24.25; pose(huss, -9, SW, 60, PI - .25, L, go ? { aRx: 1.6, aRe: .1, headY: -.6 } : { aRx: 1.6, aRz: .05, aRe: .1, lean: -.08 }, go ? 'happy' : 'smug', { mouth: go ? 'open_smile' : 'smirk' }); if (!go) talk(huss, L.T, 23.11, 24.28, 'smug');
  crowdBox(L, -7, 7, 26, 52, 18, 9, { mode: go ? 'cheer' : 'walk', ry: go ? undefined : i => (i % 2 ? 0 : PI), jit: .2 }); crowdBox(L, 8, 10.6, 24, 56, 5, 11, { y: SW, mode: go ? 'cheer' : 'look' });
  onBody(huss, 9, -.1, .08, 46, L.k, 8, .15); }, [[.05, 'pop', .5], [1.18, 'cheer', .7]]);
// 22 «Wir haben viertausend.»: vuelo sobre el pueblo entero: tejados, jardines amarillos, la plaza; «4.000»
shot(24.95, 'Z', null, L => { dorf(L); crowdBox(L, -6, 6, -10, 160, 26, 13, { mode: 'walk', ry: i => i % 2 ? 0 : PI, jit: 0 }); crowdBox(L, -40, 40, -160, -70, 16, 14, { mode: 'walk', ry: i => i, jit: 0, from: 0 });
  cm([90, 120, 260, 0, 0, 60, 52], [70, 110, 240, 0, 0, 40, 52], L.k); badge('big', '4.000', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.2); }, [[.1, 'ding_reveal', .7], [0, 'wind', .4]]);
// ---------- b: la cena de los 312, nadie tiene la culpa, Huss siempre, la noche de los girasoles (25,77 – 54,03 s) ----------
const KZ = 168;                         // casa de la señora Kowalski (este)
function abendTisch(L) { show(TISCH, 2.5, 0, KZ, PI / 2, .74); show(TOPF, 2.5, 3.66, KZ + 3.4, 0, .9); }
const CZ = ZLX;                         // celda
// 23 «Einmal rief eine Mutter ihr Kind»: atardecer; la señora Kowalski remueve la olla en la mesa larga de la calle
shot(25.77, 'F', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); const st = Math.sin(L.T * 6);
  pose(kowa, 7.4, SW, KZ + 3.4, -PI / 2 + .15, L, { aRx: 1.3 + st * .15, aRz: -.3 + st * .2, aRe: 1.1, aLx: .6, aLe: 1.2, headX: .3 }, 'happy', { mouth: 'smile' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  orb(L.k, V(6, 4.6, KZ + 2.4), null, [17, -PI / 2 + .45, .16, 44], [14, -PI / 2 + .25, .14, 44]); }, [[0, 'pan_sizzle', .6], [.5, 'spoon', .6], [1.0, 'crickets', .3]]);
// 24 «zum Abendessen»: la cuchara golpea la olla tres veces
shot(27.3, 'W', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); const b = Math.abs(Math.sin(L.lt * PI / .29));
  pose(kowa, 7.4, SW, KZ + 3.4, -PI / 2 + .15, L, { aRx: 1.6 - b * .5, aRz: -.4, aRe: .6, headX: .2 }, 'happy', { mouth: 'open_smile' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  cm([-2, 7.4, KZ + 7.5, 3.6, 4.6, KZ + 3.4, 42], [-1.5, 7, KZ + 6.8, 3.6, 4.6, KZ + 3.4, 38], L.k); }, [[.05, 'click_metal', .8], [.34, 'click_metal', .8], [.63, 'click_metal', .8]]);
// 25 «Patrick!»: la señora Kowalski grita con las manos en bocina
shot(28.17, 'C', 'punch', L => { dorf(L, { t: 'dusk' }); abendTisch(L); pose(kowa, -1.5, 0, KZ - 6, PI - .2, L, SHOUT, 'shout', { mouth: 'scream' }); onFace(kowa, 3.8, .2, .9, 38, L.k, 3.2); }, [[.05, 'whoosh', .5]]);
// 26 «Dreihundertzwölf Kinder kamen angerannt.»: una estampida de niños (todos con «PATRICK») corre calle arriba hacia la mesa
shot(28.84, 'W', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); crowdBox(L, -6, 6, 92, 140, 26, 17, { list: KIDS, mode: 'run', ry: 0, jit: .12, speed: 13, expr: 'happy' });
  crowdBox(L, -10.4, -8, 100, 140, 4, 18, { y: SW, list: NB, mode: 'shock' }); for (let i = 0; i < 5; i++) dust(V(lerp(-5, 5, i / 4), 0, 106 + L.lt * 13), L.t0, L.T, 4 + i, 1.2);
  cm([1, 2.6, KZ - 6, 0, 3.6, 120, 50], [1, 3, KZ - 10, 0, 3.4, 122, 48], L.k); badge('big', '312', W / 2, H * .28, (L.lt - .1) * 3, 1, 1.2); }, [[0, 'crowd_run', .9], [.2, 'kids_cheer', .5], [.1, 'ding_reveal', .5]]);
// 27 «angerannt.»: desde arriba: los niños rodean la mesa; la señora Kowalski, con la cuchara en alto, se queda de piedra
shot(30.0, 'R', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); pose(kowa, 8, SW, KZ + 3.4, -PI / 2, L, { aRx: 2.4, aRe: .3, aLx: .9, aLz: .5, aLe: 1.8 }, 'shock', { mouth: 'o' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  DOF = .3; crowdAt(L, 2.5, KZ, 24, 5.5, 13, 19, { list: KIDS, mode: i => i % 3 ? 'cheer' : 'look', face: V(2.5, 0, KZ), full: true, jit: .15 });
  cm([-12, 34, KZ + 16, 2.5, 0, KZ, 46], [-10, 30, KZ + 13, 2.5, 0, KZ, 46], L.k); }, [[0, 'kids_laugh', .7]]);
// 28 «Und niemand bekommt hier jemals Ärger.»: un policía apoyado en el coche patrulla, sonriente, se encoge de hombros
shot(30.62, 'S', null, L => { dorf(L); show(POLC[0], 15, 0, -84, PI / 2, 1.6); pose(COPS[0], 12.4, 0, -76, .3, L, 'shrug', 'happy', { mouth: 'smile' });
  crowdBox(L, -14, 6, -110, -88, 8, 21, { list: KIDS, mode: i => i % 2 ? 'run' : 'cheer', ry: i => i * 1.7, speed: 6 });
  onBody(COPS[0], 13, -.2, .08, 44, L.k, 11, .2); }, [[.1, 'whistle', .5], [.5, 'kids_laugh', .5]]);
// 29 «jemals Ärger.»: un niño saca la lengua y el policía le acaricia la cabeza
shot(31.48, 'C', null, L => { dorf(L); show(POLC[0], 15, 0, -84, PI / 2, 1.6); pose(COPS[0], 12.4, 0, -76, 1.1, L, { aRx: 2.3, aRz: -.4, aRe: .7, headX: .3 }, 'happy', { mouth: 'smile' }); const k = KIDS[5]; pose(k, 15.2, 0, -74.6, -.5, L, { aLx: .3, aRx: .3, headX: -.3 }, 'smug', { mouth: 'grin' });
  cm([18, 6.2, -63, 13.8, 4, -75.4, 40], [17.4, 5.8, -65, 13.8, 4, -75.4, 38], L.k); }, [[.1, 'boing_metal', .3], [.4, 'kids_laugh', .4]]);
// 30 «Wer hat das Fenster eingeschlagen?»: la abuela señala la ventana rota de la escuela; el policía apunta en su libreta
shot(32.32, 'F', null, L => { dorf(L); show(FENSTER, -61.2, 6.6, -96, PI / 2); pose(oma, -55, 0, -91, -PI / 2 - .35, L, { aRx: 1.7, aRz: .1, aRe: .1, aLx: .5, aLe: 1.4 }, 'angry', { mouth: 'talk' }); talk(oma, L.T, 32.32, 33.9, 'angry');
  pose(COPS[2], -52, 0, -96, -PI / 2 + .4, L, 'phone_look', 'neutral');
  orb(L.k, V(-56, 5, -94), null, [20, PI / 2 + .45, .12, 46], [17, PI / 2 + .2, .1, 46]); }, [[.1, 'glass_break', .5], [.5, 'pencil', .5]]);
// 31 «Patrick!»: delante de la ventana, diez niños con «PATRICK» se señalan el pecho a la vez; la abuela y el policía se miran
shot(34.08, 'Z', 'punch', L => { dorf(L); show(FENSTER, -61.2, 6.6, -96, PI / 2); crowdBox(L, -58, -46, -102, -86, 10, 23, { list: KIDS, mode: 'look', face: V(-30, 0, -94), jit: .3 });
  POST.push(() => { for (const c of KIDS) if (c.root.visible) actuar(c, 0, [[0, { aRx: 1.5, aRz: -.9, aRe: 1.9, aLx: .2, headX: -.1 }]], { T: L.T }); });
  orb(L.k, V(-52, 4, -94), null, [20, PI / 2 + .05, .1, 46], [18, PI / 2 - .1, .1, 44]); }, [[.05, 'pop', .4]]);
// 32 «Wer hat den Roller geklaut?»: el granjero, furioso, con la cadena cortada y su cartel «MEIN ROLLER!» delante de la Polizei
shot(34.86, 'W', null, L => { dorf(L); show(KETTE, 56, 0, -112, -PI / 2 + .3); pose(bauer, 55, 0, -106, -PI / 2 - .6, L, { aRx: 1.7, aRz: .2, aRe: .2, aLx: 1.2, aLz: -.3, aLe: 1.6, headY: .2 }, 'angry', { mouth: 'talk' }); talk(bauer, L.T, 34.86, 35.95, 'angry');
  pose(COPS[3], 52, 0, -112, -PI / 2 + .9, L, 'phone_look', 'neutral');
  cm([38, 7, -98, 54.5, 4.5, -109, 44], [40, 6.6, -100, 54.5, 4.5, -109, 42], L.k); }, [[.1, 'chain_rattle', .7]]);
// 33 «Patrick!»: un niño con «PATRICK» pasa en el patinete por detrás; el policía y el granjero se encogen de hombros
shot(36.08, 'C', 'punch', L => { dorf(L); show(KETTE, 56, 0, -112, -PI / 2 + .3); pose(bauer, 55, 0, -106, -PI / 2 - .6, L, 'shrug', 'confused', { mouth: 'wavy' }); pose(COPS[3], 52, 0, -112, -PI / 2 + .9, L, 'shrug', 'happy', { mouth: 'smile' });
  const k = KIDS[7], x = 45, z = -90 - L.lt * 18; show(ROLLER, x, 0, z, PI); pose(k, x, 1, z, PI, L, { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4, lean: .1 }, 'happy', { mouth: 'grin' });
  cm([34, 6, -95, 54, 4.4, -109, 46], [35, 6, -96, 54, 4.4, -109, 44], L.k); }, [[.05, 'wheels', .7]]);
// 34 «Dann haben sie mich bemerkt.»: zoom lento: los vecinos de la calle se van girando hacia Huss uno a uno
shot(36.84, 'B', 'slow', L => { dorf(L); pose(huss, 0, 0, 60, PI, L, { aLx: .1, aRx: .1, headY: Math.sin(L.T * 2) * .3 }, 'worried', { mouth: 'flat' }); sweat(huss, L.T, 1);
  crowdAt(L, 0, 60, 14, 9, 17, 25, { mode: 'look', face: V(0, 0, 60), turn: i => clamp((L.lt - i * .06) / .5), expr: 'sus', mouth: 'flat', full: false, gap: .7 });
  cm([3, 4.6, 70, 0, 4, 60, 44], [2, 4.4, 66.5, 0, 4, 60, 42], L.k); }, [[.3, 'cloth', .5]]);
// 35 «Das einzige Kind der Stadt»: desde arriba: Huss en el centro de un círculo de Patricks que lo miran
shot(37.94, 'I', null, L => { dorf(L); pose(huss, 0, 0, -110 + 16, 0, L, { aLx: .2, aRx: .2, headX: -.4, headY: Math.sin(L.T * 3) * .4 }, 'worried', { mouth: 'grimace' });
  crowdAt(L, 0, -94, 30, 7, 14, 27, { mode: 'look', face: V(0, 0, -94), full: true, jit: .1, expr: 'sus', mouth: 'flat' }); crowdAt(L, 0, -94, 12, 6, 9, 28, { list: KIDS, mode: 'look', face: V(0, 0, -94), full: true, jit: .1, expr: 'sus', mouth: 'flat' });
  const a = L.k * .7; cam([Math.sin(a) * 6, lerp(46, 38, L.k), -94 + Math.cos(a) * 6], [0, 0, -94], 46); }, [[.1, 'murmur', .6]]);
// 36 «mit einem anderen Namen.»: travelling por los pechos: «PATRICK», «PATRICK», «PATRICK»… y la camiseta «HUSS»
shot(39.1, 'S', null, L => { dorf(L); for (let i = 0; i < 4; i++) { const x = -6 + i * 3.1; if (i === 3) { pose(huss, x, 0, 30, 0, L, { aLx: .1, aRx: .1, headX: .15 }, 'sad', { mouth: 'frown' }); continue; } pose(NB[20 + i], x, 0, 30, 0, L, { aLx: .1, aRx: .1, headY: .4 }, 'sus', { mouth: 'flat' }); }
  cm([-7, 4.2, 37, -6, 3.4, 30, 40], [3.1, 3.6, 36.4, 3.3, 2.7, 30, 40], L.k, x => x); }, [[.1, 'whoosh_soft', .5], [.9, 'sad_tone', .4]]);
// 37 «Seitdem ist alles meine Schuld.»: todos señalan a Huss; a él se le escapan las lágrimas
shot(40.16, 'G', null, L => { dorf(L); pose(huss, 0, 0, 60, 0, L, { aLx: .9, aRx: .9, aLz: .3, aRz: .3, aLe: 1.8, aRe: 1.8, headX: .2 }, 'cry', { mouth: 'grimace_wide' }); tears(huss, L.T);
  crowdAt(L, 0, 60, 14, 7, 13, 29, { mode: 'point', face: V(0, 0, 60), jit: .05, expr: 'angry', gap: .9 });
  onBody(huss, 9, .15, .1, 46, L.k, 7.5, -.1); }, [[.05, 'gasp', .5], [.4, 'cry_girl', .3]]);
// 38 «Ich war schon dreiundvierzig Mal im Gefängnis.»: la celda: Huss sentado en el catre, aburrido; el policía cierra la reja
shot(41.51, 'C', null, L => { zelle_(L); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .4, L, { aLx: 1.1, aRx: 1.1, aLe: 2.2, aRe: 2.2, headX: .2 }); cara(huss, L.T, { expr: 'tired', mouth: 'flat' }); pose(COPS[1], CZ + 9.5, 0, 11.6, -PI / 2 + .3, L, { aRx: 1.4, aRe: .3 }, 'neutral');
  cm([CZ + 1, 8.5, 22, CZ - 3, 5, 0, 46], [CZ, 8, 19, CZ - 3.5, 5, -1, 44], L.k); }, [[.1, 'keys', .7], [.4, 'slam', .6]]);
// 39 «im Gefängnis.»: los palotes en la pared: «43»
shot(42.6, 'Z', 'punch', L => { zelle_(L); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .4, L, { headX: .2 }); cara(huss, L.T, { expr: 'tired', mouth: 'flat' }); cm([CZ - 1, 12, 3, CZ - 3, 12, -9.4, 44], [CZ - 1.5, 12, 1.5, CZ - 3, 12, -9.4, 44], L.k);
  badge('red', '43', W / 2, H * .33, (L.lt - .15) * 3, 1, 1.3); }, [[.1, 'chalk', .7], [.15, 'ding_reveal', .5]]);
// 40 «Dann, eines Morgens,»: amanecer, canta el gallo; los jardines llenos de girasoles brillan al sol
shot(43.84, 'F', null, L => { dorf(L, { t: 'dawn' }); cm([2, 7, 46, -18, 6, 70, 48], [2, 8, 52, -18, 7, 76, 48], L.k); }, [[.05, 'rooster', .8], [.3, 'birds', .5]]);
// 41 «war jede Sonnenblume der Stadt weg.»: zoom lento: el mismo jardín: solo tallos mordidos
shot(45.0, 'B', 'slow', L => { dorf(L, { t: 'dawn', sun: 'eaten' }); pose(NB[30], -12.6, 0, 70, PI / 2 + .6, L, 'hands_head', 'shock', { mouth: 'scream' });
  cm([2, 7, 52, -18, 3, 76, 48], [-2, 6, 62, -16, 3, 76, 44], L.k); }, [[.15, 'gasp', .7]]);
// 42 «Alle.»: plano aéreo: la calle entera: todos los jardines pelados
shot(46.55, 'W', null, L => { dorf(L, { t: 'dawn', sun: 'eaten' }); crowdBox(L, -10.4, -8, 30, 180, 6, 31, { y: SW, mode: 'shock' }); crowdBox(L, 8, 10.4, 30, 180, 6, 32, { y: SW, mode: 'shock' });
  cm([0, 90, 230, 0, 0, 100, 50], [0, 80, 215, 0, 0, 92, 50], L.k); }, [[.05, 'wind', .6]]);
// 43 «In einer einzigen Nacht.»: huellas de pezuña en la tierra de los jardines
shot(47.38, 'S', null, L => { dorf(L, { t: 'dawn', sun: 'eaten', spur: 1 }); cm([-17, 5, 98, -15, .3, 86, 46], [-17, 4.4, 105, -15, .3, 93, 46], L.k); }, [[.1, 'creepy_ting', .6], [.2, 'leaves', .4]]);
// 44 «Die ganze Stadt stand vor meinem Haus.»: desde la puerta de Huss: la calle llena de vecinos furiosos con carteles
shot(48.28, 'R', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); crowdBox(L, -10, 6, HZ - 18, HZ + 18, 26, 33, { mode: 'point', face: V(-28, 0, HZ), jit: .25, expr: 'angry' });
  POST.push(() => { const v = NB.filter(c => c.root.visible); PINS.forEach((p, i) => { const c = v[i * 5 + 2]; if (c) { attach(p, c.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .9); } }); });
  cm([-25, 8, HZ, 0, 4, HZ, 48], [-23, 7.4, HZ - .5, 0, 4, HZ, 46], L.k); }, [[0, 'shout_crowd', .7]]);
// 45 «vor meinem Haus.»: primer plano de vecinos gritando con sus carteles «GEBT SIE HER!»
shot(49.1, 'G', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); [papa, bauer, oma, kowa].forEach((c, i) => { pose(c, -8 + i * 3.6, 0, HZ - 3 + (i % 2) * 2, -PI / 2 + .3, L, i % 2 ? SHOUT : { aRx: 2.6, aRe: .6, aLx: 1.4, aLe: 1.6 }, 'angry', { mouth: 'scream' }); });
  attach(PINS[2], papa.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .9); attach(PINS[3], oma.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .8);
  crowdBox(L, -4, 8, HZ - 14, HZ + 14, 12, 34, { mode: 'point', face: V(-28, 0, HZ), expr: 'angry' }); cm([-17, 5, HZ - 1, -2, 4.4, HZ, 46], [-16, 5, HZ + 1, -2, 4.4, HZ, 42], L.k); }, [[0, 'shout_crowd', .6]]);
// 46 «Aber in dieser Nacht saß ich schon im Gefängnis.»: de noche, en la celda, Huss duerme tan tranquilo con la luna en la ventana
shot(49.97, 'F', null, L => { zelle_(L, true); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .2, L, { aLx: 2.8, aRx: 2.8, aLe: 2.6, aRe: 2.6, aLz: -.2, aRz: -.2, headX: -.1 }); cara(huss, L.T, { eyes: 'closed', mouth: 'smile' });
  badge('q', 'Zzz', W * .32, H * .3, (L.lt - .3) * 3, 1, .6); cm([CZ + 1, 7, 8.6, CZ - 4.4, 5.5, -3, 44], [CZ, 6.6, 7.6, CZ - 4.6, 5.5, -3, 42], L.k); }, [[.1, 'snore', .6], [.2, 'crickets', .4]]);
// 47 «im Gefängnis.»: Huss abre un ojo tras los barrotes y sonríe pícaro
shot(51.0, 'G', null, L => { zelle_(L, true); pose(huss, CZ + 2, 0, 7, 0, L, { aLx: 1.9, aRx: 1.9, aLe: 1.5, aRe: 1.5, aLz: .1, aRz: -.1 }, 'smug', { eyes: 'wink', mouth: 'smirk' });
  onFace(huss, 4.6, 0, .5, 40, L.k, 3.8); }, [[.1, 'blink', .6]]);
// 48 «Also konnte es zum ersten Mal nicht ich gewesen sein.»: ante la casa de Huss, los vecinos se miran confundidos, «?»
shot(51.94, 'I', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); crowdBox(L, -9, 5, HZ - 12, HZ + 12, 18, 35, { mode: 'look', face: V(-28, 0, HZ), jit: .9, expr: 'confused', mouth: 'wavy' });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { if (i % 2) actuar(c, 0, [[0, { aRx: 2.6, aRz: -.4, aRe: 2.0, headX: .1, headY: .3 }]], { T: L.T }); }); });
  cm([-21, 8, HZ + .4, 0, 4, HZ - 2, 46], [-20, 7.4, HZ - .2, 0, 4, HZ - 2, 46], L.k); badge('q', '?', W * .3, H * .3, (L.lt - .2) * 3); badge('q', '?', W * .68, H * .36, (L.lt - .4) * 3, 1, .8); }, [[.2, 'murmur', .5]]);
// 49 «nicht ich gewesen sein.»: el policía abre la reja de día; Huss sale de la celda con aire triunfal
shot(53.0, 'R', null, L => { zelle_(L); walk(huss, L, CZ + 1, 10.4, 0, 4.2, 0, { expr: 'smug', mouth: 'smirk' }); pose(COPS[1], CZ + 7, 0, 12, -PI / 2 - .4, L, { aRx: 1.2, aRe: .4 }, 'confused', { mouth: 'flat' });
  cm([CZ - 2, 5.5, 22, CZ + 1, 4, 8, 44], [CZ - 1, 5, 19, CZ + 1, 4, 9, 44], L.k); }, [[.05, 'door_open', .7], [.3, 'steps', .5]]);
// ---------- c: 3500 sospechosos, la policía, la idea, el último girasol, el macho cabrío gigante, el nuevo nombre (54,03 – 78,9 s) ----------
const PX = 10, PZ = -84;                // el último girasol (maceta en la plaza)
const GS = 2.1;                         // el macho cabrío gigante
function goatRun(L, x, z0, sp = 34, s = GS) { show(GOAT, x, 0, z0 - sp * L.lt, PI, s); GOAT.userData.set(L.T, { run: 1, freq: 11, look: -.1, mouth: .25 }); return GOAT; }
// 50 «Dreitausendfünfhundert Leute»: plano aéreo de la plaza abarrotada: todos señalan a alguien; «3.500»
shot(54.03, 'Z', null, L => { dorf(L, { sun: 'eaten' }); crowdBox(L, -44, 44, -165, -60, 46, 41, { mode: 'point', ry: i => i * 2.4, jit: 0, expr: 'angry' }); crowdBox(L, -40, 40, -160, -64, 22, 42, { list: KIDS, mode: 'point', ry: i => i * 1.9, jit: 0, expr: 'angry' });
  cm([0, 90, 10, 0, 0, -110, 50], [-12, 80, 0, 0, 0, -112, 48], L.k); badge('big', '3.500', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.15); }, [[0, 'shout_crowd', .8], [.1, 'ding_reveal', .6]]);
// 51 «zeigten aufeinander.»: Papa y el granjero se señalan nariz con nariz; detrás, la abuela y la señora Kowalski igual
shot(55.4, 'W', null, L => { dorf(L, { sun: 'eaten' }); const P = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .4, aLz: -.4, aLe: 1.6, lean: .1 };
  pose(papa, -2.4, 0, -80, PI / 2, L, P, 'angry', { mouth: 'scream' }); pose(bauer, 2.4, 0, -80, -PI / 2, L, P, 'angry', { mouth: 'talk_wide' });
  pose(oma, -3.4, 0, -88, PI / 2 + .3, L, P, 'angry', { mouth: 'talk' }); pose(kowa, 1.8, 0, -88.6, -PI / 2 + .3, L, P, 'angry', { mouth: 'grimace' });
  crowdBox(L, -22, 22, -100, -92, 12, 43, { mode: 'point', ry: i => i * 2.4, jit: 0, expr: 'angry' }); orb(L.k, V(0, 5, -82), null, [17, .3, .1, 44], [15, -.05, .08, 44]); }, [[0, 'shout_m', .6], [.5, 'murmur', .5]]);
// 52 «Die Polizei sagte:»: el jefe de policía con el megáfono delante de la Polizei
shot(56.55, 'C', null, L => { dorf(L, { sun: 'eaten' }); pose(chef, 56, 0, -110, -PI / 2 + .2, L, { aRx: 1.5, aRe: 1.3, aRz: -.25, aLx: .4, aLe: .6, headX: -.1 }, 'determined', { mouth: 'o' }); attach(MEGA, chef.aR.hand, [0, -.5, .5], [PI / 2 + .1, 0, 0], 1.1);
  pose(COPS[0], 58, 0, -104, -PI / 2 - .2, L, 'cross', 'determined'); pose(COPS[2], 58, 0, -116, -PI / 2 + .3, L, 'cross', 'determined');
  onBody(chef, 13, -.25, .02, 44, L.k, 10.5, -.05); }, [[.05, 'radio', .6], [.4, 'siren', .3]]);
// 53 «Niemand geht nach Hause, bis wir ihn finden.»: grita por el megáfono, primer plano
shot(57.59, 'S', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(chef, 56, 0, -110, -PI / 2 + .2, L, { aRx: 1.5, aRe: 1.3, aRz: -.25, aLx: .4, aLe: .6, headX: -.1 }, 'shout', { mouth: 'scream' }); attach(MEGA, chef.aR.hand, [0, -.5, .5], [PI / 2 + .1, 0, 0], 1.1);
  onFace(chef, 4.4, .2, -1.4, 40, L.k, 3.8); bubble(chef, 'NIEMAND GEHT!', (L.lt - .2) * 3, 1.2); }, [[.05, 'horn_blast', .5]]);
// 54 «bis wir ihn finden.»: vallas de la policía y coches patrulla cierran la salida del pueblo; los vecinos atrapados detrás
shot(58.5, 'R', null, L => { dorf(L, { sun: 'eaten' }); ABSP.forEach((a, i) => show(a, -24 + i * 12, 0, -50, 0)); POLC.forEach((c, i) => show(c, -14 + i * 14, 0, -40, PI / 2 + (i - 1) * .3, 1.6));
  for (let i = 0; i < 4; i++) pose(COPS[i], -18 + i * 12, 0, -44, PI, L, 'cross', 'determined'); crowdBox(L, -28, 28, -80, -54, 24, 44, { mode: i => i % 2 ? 'shock' : 'look', face: V(0, 0, -20), expr: 'worried', mouth: 'flat' });
  cm([18, 11, -4, -2, 4, -56, 48], [12, 10, -8, -2, 4, -58, 48], L.k); }, [[0, 'siren', .7], [.4, 'metal_creak', .4]]);
// 55 «Fünf Tage lang:»: de noche en la plaza: el reloj del ayuntamiento, la gente agotada sentada en el suelo; «5 TAGE»
shot(59.39, 'B', null, L => { dorf(L, { t: 'night', sun: 'eaten' }); crowdBox(L, -40, 40, -165, -120, 22, 45, { mode: 'look', ry: i => i * .7, jit: 0, expr: 'tired', mouth: 'flat' });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { c.root.position.y = sitY(c, .5); actuar(c, 0, [[0, sitPose({ aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: .4 })]], { T: L.T, weight: false }); c.blob.visible = false; }); });
  cm([10, 10, -96, 0, 26, -192, 50], [8, 9, -100, 0, 30, -192, 50], L.k); badge('big', '5 TAGE', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.05); }, [[0, 'clock_tick', .8], [.1, 'crickets', .5]]);
// 56 «nichts.»: amanece y todos duermen tirados en la plaza; un policía bosteza
shot(60.26, 'F', null, L => { dorf(L, { t: 'dawn', sun: 'eaten' }); crowdBox(L, -24, 24, -92, -66, 20, 46, { mode: 'look', ry: i => i * 1.3, jit: 0 });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { c.root.position.y = sitY(c, .5); actuar(c, 0, [[0, sitPose({ aLx: .3, aRx: .3, headX: .7, lean: .4 })]], { T: L.T, weight: false }); c.blob.visible = false; cara(c, L.T, { eyes: 'closed', mouth: i % 3 ? 'flat' : 'o' }); }); });
  pose(COPS[0], 4, 0, -64, -.3, L, { aLx: 2.7, aRx: 2.7, aLe: .8, aRe: .8, headX: -.3 }, 'tired', { eyes: 'closed', mouth: 'yawn' }); orb(L.k, V(2, 3, -74), null, [26, -.3, .45, 48], [23, -.15, .42, 48]); }, [[0, 'snore_chorus', .7], [.1, 'yawn_big', .6]]);
// 57 «Dann hatte ich eine Idee.»: zoom lento a Huss en la plaza; se le enciende una bombilla sobre la cabeza
shot(60.9, 'I', 'slow', L => { dorf(L, { sun: 'eaten' }); pose(huss, -2, 0, -86, PI + .2, L, { aRx: 1.6, aRe: 2.2, aLx: .5, aLe: 1.3, headX: -.2, headY: .2 }, L.T > 61.5 ? 'happy' : 'confused', { mouth: L.T > 61.5 ? 'grin' : 'wavy' });
  const k = clamp((L.T - 61.45) / .25); if (k > 0) { const h = hp(huss); show(BIRNE, h.x + .6, h.y + 1.3, h.z, 0, spring(k) * .7); lp(0, h.x, h.y + 3, h.z, 80 * k, 0xfff0a0, 20); }
  onBody(huss, 13, .1, .1, 42, L.k, 9, .05, 4.4); }, [[.6, 'power_on', .8], [.65, 'sparkle', .5]]);
// 58 «Ich nahm die letzte Sonnenblume.»: la única maceta que queda con un girasol: Huss lo arranca
shot(61.92, 'W', null, L => { dorf(L, { sun: 'eaten' }); show(POT, PX, 0, PZ); const up = easeOut(clamp((L.lt - .6) / .5));
  pose(huss, PX - 2.4, 0, PZ + .9, PI / 2 + .2, L, { aRx: lerp(1.3, 2.7, up), aRe: .3, aLx: lerp(1.2, .4, up), aLe: .5, crouch: .25 * (1 - up), lean: .2 * (1 - up) }, up > .5 ? 'happy' : 'determined', { mouth: up > .5 ? 'grin' : 'flat' });
  if (L.lt < .6) show(SUN1, PX, 1.6, PZ, PI / 2 + .3, .7); else attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .7); orb(L.k, V(PX - 1.2, 4.6, PZ), null, [14, .8, .08, 44], [11.5, .5, .06, 44]); badge('tag', 'DIE LETZTE', W / 2, H * .13, (L.lt - .2) * 3); }, [[.6, 'rip', .7], [.7, 'leaves', .5]]);
// 59 «Ich hielt sie hoch und rief»: contrapicado: Huss levanta el girasol al cielo
shot(63.45, 'Z', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: .4, aLz: -.4, headX: -.35 }, 'determined', { mouth: 'grin' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  const h = hp(huss); cm([h.x + 2, .8, h.z - 7, h.x, h.y + 2, h.z, 50], [h.x + 3, .8, h.z - 6, h.x, h.y + 2.4, h.z, 46], L.k); }, [[.1, 'whoosh_up', .6]]);
// 60 «Patrick!»: Huss grita con todas sus fuerzas
shot(64.5, 'C', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 1.9, aLz: -.55, aLe: 2.2, headX: -.3 }, 'shout', { mouth: 'scream' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  onFace(huss, 3.6, .1, .8, 40, L.k, 3.1); }, [[.05, 'whoosh', .5]]);
// 61 «Die ganze Stadt drehte sich um.»: la plaza entera se gira hacia Huss
shot(65.25, 'R', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, headX: -.2 }, 'happy', { mouth: 'open_smile' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  crowdBox(L, -40, 40, -165, -108, 36, 47, { mode: 'look', face: V(0, 0, -96), jit: .15, turn: i => clamp((L.lt - (i % 6) * .06) / .45), expr: 'happy', mouth: 'o' });
  cm([0, 16, -80, 0, 3, -140, 50], [0, 17, -82, 0, 3, -140, 50], L.k); }, [[.05, 'crowd_turn', .8], [.1, 'cloth', .6]]);
// 62 «Aber nur einer kam angerannt:»: zoom lento: al fondo de la calle se levanta una nube de polvo; el suelo tiembla
shot(66.56, 'B', 'slow', L => { dorf(L, { sun: 'eaten' }); SHAKE = .25 + L.k * .5; goatRun(L, 0, 420 + 30, 30); for (let i = 0; i < 12; i++) dust(V((i % 3 - 1) * 5, 0, 450 - L.lt * 30 + i), L.t0 + (i % 4) * .3, L.T, 12, 3);
  crowdBox(L, -10.4, -8, -30, -6, 3, 48, { y: SW, mode: 'shock', face: V(0, 0, 400) }); pose(huss, 3, 0, -20, 0, L, { aRx: 1.2, aRe: .2, headX: -.1 }, 'shock', { mouth: 'o' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  cm([5, 6, -36, 0, 8, 200, 44], [4, 6, -34, 0, 8, 200, 36], L.k); }, [[0, 'rumble_far', .8], [.6, 'hooves', .5]]);
// 63 «unser Ziegenbock.»: ¡el macho cabrío, gigante, corre calle abajo hacia la cámara!
shot(68.0, 'C', 'punch', L => { dorf(L, { sun: 'eaten' }); goatRun(L, 0, 120, 36); dust(V(0, 0, 120 - L.lt * 36), L.t0, L.T, 14, 3); SHAKE = .5;
  cm([0, 2.6, 44, 0, 11, 110, 50], [.5, 2.6, 42, 0, 12, 100, 52], L.k); }, [[0, 'hooves', .9], [.15, 'baa', .9]]);
// 64 «Er war so groß wie ein Bus.»: el macho cabrío, parado junto al autobús amarillo: igual de alto
shot(69.02, 'W', null, L => { dorf(L, { sun: 'eaten' }); show(BUS, -1.5, 0, 30, 0); show(GOAT, 8.5, 0, 34, PI + .2, GS); GOAT.userData.set(L.T, { chew: 1, look: .1, turn: -.4 });
  crowdBox(L, -10.4, -8.4, 54, 80, 4, 49, { y: SW, mode: 'shock', face: V(4, 0, 34) }); orb(L.k, V(3, 8, 36), null, [58, -.28, .12, 46], [50, -.1, .1, 46]); }, [[.1, 'chew', .7], [.3, 'car', .4]]);
// 65 «Die Polizei hat ihn eingesperrt.»: los policías lo rodean con vallas y coches patrulla
shot(70.4, 'S', null, L => { dorf(L, { sun: 'eaten' }); show(GOAT, 0, 0, -100, PI / 2, GS); GOAT.userData.set(L.T, { chew: 1, look: .2 }); ABSP.forEach((a, i) => { const an = i / 5 * PI * 2; show(a, Math.sin(an) * 14, 0, -100 + Math.cos(an) * 14, an + PI / 2); });
  POLC.forEach((c, i) => { const an = i / 3 * PI * 2 + .6; show(c, Math.sin(an) * 22, 0, -100 + Math.cos(an) * 22, an, 1.6); }); for (let i = 0; i < 4; i++) { const an = i / 4 * PI * 2 + .3; pose(COPS[i], Math.sin(an) * 17, 0, -100 + Math.cos(an) * 17, an + PI, L, 'push', 'determined'); }
  orb(L.k, V(0, 4, -100), null, [46, .4, .4, 48], [42, .7, .45, 48]); }, [[0, 'siren', .7], [.3, 'metal_creak', .5]]);
// 66 «eingesperrt.»: el macho cabrío, tamaño normal, en la celda, masticando tan tranquilo
shot(71.24, 'G', null, L => { zelle_(L); show(GOAT, CZ + 1, 0, 1, PI * .15); GOAT.userData.set(L.T, { chew: 1, look: .1, turn: .2 }); cm([CZ + 3, 8, 22, CZ + 1, 6, 1, 42], [CZ + 3, 7.5, 19, CZ + 1, 6, 1, 40], L.k); }, [[0, 'slam', .6], [.2, 'chew', .7], [.5, 'baa', .4]]);
// 67 «Und zum ersten Mal in meinem Leben war nichts meine Schuld.»: los vecinos levantan a Huss en hombros; llueven pétalos amarillos
shot(72.06, 'F', null, L => { dorf(L, { sun: 'eaten' }); const b = Math.abs(Math.sin(L.T * 6)) * .6; pose(huss, 0, 6.2 + b, -96, 0, L, CHEERP(L), 'joy'); laughF(huss, L.T); huss.blob.visible = false;
  crowdAt(L, 0, -96, 10, 2.4, 5, 51, { mode: 'cheer', full: true }); crowdAt(L, 0, -96, 16, 7, 14, 52, { mode: i => i % 2 ? 'cheer' : 'clap', from: 0 });
  PETALS.forEach((p, i) => { const r = RNG(i * 3 + 1); p.visible = true; p.position.set((r() - .5) * 16, 18 - ((L.lt * (3 + r() * 2) + r() * 14) % 16), -96 + (r() - .5) * 12); p.rotation.set(L.T * 3 + i, i, L.T * 2); });
  orb(L.k, V(0, 6, -96), null, [24, -.2, .15, 48], [20, .15, .12, 48]); }, [[0, 'cheer', .9], [.1, 'confetti', .6]]);
// 68 «meine Schuld.»: primer plano de Huss feliz en hombros, llorando de alegría
shot(73.4, 'Z', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 6.2 + Math.abs(Math.sin(L.T * 6)) * .5, -96, 0, L, CHEERP(L), 'joy'); laughF(huss, L.T); tears(huss, L.T); huss.blob.visible = false; crowdAt(L, 0, -96, 8, 2.4, 6, 53, { mode: 'cheer', full: true });
  onFace(huss, 5, -.4, .6, 42, L.k, 4.2); }, [[0, 'party_horn', .6]]);
// 69 «Das sollte so bleiben.»: Huss, decidido, camina hacia el ayuntamiento
shot(74.61, 'W', null, L => { dorf(L, { sun: 'eaten' }); walk(huss, L, 0, -150, PI, 3.2, 0, { expr: 'determined', mouth: 'smirk' });
  cm([-4, 3.4, -136, 0, 8, -192, 48], [-3, 3.6, -141, 0, 8, -192, 46], L.k); }, [[.05, 'steps', .7]]);
// 70 «Also habe ich meinen Namen geändert.»: en el Standesamt: el formulario «Huss → PATRICK» y ¡zas!, el sello «GENEHMIGT»
shot(75.67, 'C', null, L => { standesamt(L); const k = clamp((L.T - 76.5) / .12); AM.STAMP.visible = k > 0; AM.STAMP.scale.setScalar(lerp(1.6, 1, easeOut(k)));
  pose(NB[40], AMX, 0, -10, 0, L, { aRx: lerp(1.6, 1.2, k), aRe: 1.2, headX: .4 }, 'neutral', { mouth: 'flat' }); pose(huss, AMX + 1, 0, -1, PI, L, { aLx: .8, aLe: 1.4, headX: .3 }, k > 0 ? 'happy' : 'determined', { mouth: k > 0 ? 'grin' : 'flat' });
  cm([AMX + 1.2, 12.6, -1.6, AMX, 6.5, -5, 40], [AMX + .8, 11.4, -2.6, AMX, 6.5, -5, 38], L.k); }, [[.1, 'pencil', .6], [.85, 'stamp', 1], [.85, 'impact', .5]]);
// 71 «Auf Patrick!»: Huss sale con la camiseta «PATRICK» y su pegatina; al grito la ciudad entera se gira… y, detrás de las casas, también el macho cabrío
shot(77.17, 'I', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, 40, 0, L, L.T > 77.5 ? CHEERP(L) : { aLx: .3, aRx: .3, lean: -.05 }, 'joy', { mouth: 'grin' }); huss.props.huss.visible = false; huss.props.pat.visible = true; if (L.T > 77.5) laughF(huss, L.T);
  crowdBox(L, -10, 10, 8, 30, 24, 55, { mode: 'look', face: V(0, 0, 40), jit: .2, turn: i => clamp((L.T - 77.55 - (i % 5) * .05) / .35), expr: 'happy', mouth: 'o' });
  const g = clamp((L.T - 78.1) / .4); show(GOAT, -30, lerp(-10, 0, easeOut(g)), -4, PI * .1, GS); GOAT.userData.set(L.T, { chew: 1, look: .3, turn: .3 });
  cm([3, 5.4, 52, 0, 5, 30, 50], [3, 6, 50, -6, 7, 24, 54], L.k); }, [[.33, 'cheer', .9], [1.0, 'baa', .7]]);
// ---------- portadas (fuera del vídeo; node cover.mjs) ----------
// 1: plaza al atardecer: todos los Patrick (pegatina) señalan a Huss, el único que no se llama Patrick (círculo rojo). «HIER HEISSEN ALLE PATRICK… NUR ICH NICHT»
// 2: amanecer: Huss grita con el último girasol en alto y detrás llega corriendo el macho cabrío gigante. «ICH RIEF PATRICK… UND ER KAM»
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; bloom.strength = .14; bloom.threshold = .88; camera.updateProjectionMatrix();
  SKY.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function sparkle2(x, y, r, col = '#fff6c0') { const c = octx; c.save(); c.translate(x, y); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.restore(); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 30.3, L = { T, lt: .8, k: 1, t0: 29.5, t1: 31, d: 1.5 }; hideAll(); BAD_.length = 0; FX2D.length = 0; DOF = 0; const Z0 = 56;
  if (v === 0) { dorf(L, { t: 'dusk' });
    const h = pose(huss, 0, 0, Z0, 0, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, crouch: .05, headY: 0 }, 'sad', { eyes: 'worried', mouth: 'grimace', noBlink: 1 }); sweat(huss, T, 1);
    cam([0, 5.6, Z0 + 17], [0, 3.6, Z0], 50);
    const pts = [[-5.2, -1.5], [5.2, -1.5], [-7, 3.5], [7, 3.5], [-3, -7], [3.2, -7.5], [-8.5, -5], [8.5, -5.5], [0, -12], [-6, -11], [6, -11.5]];
    pts.forEach(([x, z], i) => { const c = NB[i * 3 + 1]; put(c, x, 0, Z0 + z, 0); c.root.rotation.y = faceTo(c.root.position, huss.root.position) + (z > 0 ? .5 * Math.sign(x) : 0); actuar(c, 0, [[0, { aRx: 1.5, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T }); cara(c, T, { expr: 'sus', mouth: i % 2 ? 'o' : 'grimace', noBlink: 1 }); });
    sh(V(0, 0, Z0), 34); finishCover();
    strokeTxt('HIER HEISSEN', W / 2, H * .15, 112, 'Lilita', ['#ffffff', '#ffe8c0'], '#3a1400', 26);
    strokeTxt('ALLE PATRICK', W / 2, H * .22, 136, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 30, -.02);
    const hd = proj(hp(huss).add(V(0, .4, 0))), ft = proj(V(0, 0, Z0)); ringMark(hd[0], (hd[1] + ft[1]) / 2 - 20, 150, (ft[1] - hd[1]) / 2 + 95);
    strokeTxt('NUR ICH NICHT…', W / 2, H * .8, 110, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 26, -.02);
    sparkle2(W * .1, H * .3, 26); sparkle2(W * .9, H * .28, 22);
  } else { dorf(L, { t: 'dawn', sun: 'eaten' });
    pose(huss, -2.6, 0, Z0 - 3, .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 1.9, aLz: -.55, aLe: 2.2, headX: -.2 }, 'shout', { mouth: 'scream', noBlink: 1 }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
    show(GOAT, 3.2, 0, Z0 - 32, -.2, GS); GOAT.userData.set(T, { run: 1, freq: 11, look: .1, mouth: .4 });
    [[-8, -4], [9, 2], [-9, 3]].forEach(([x, z], i) => { const c = NB[i * 5 + 2]; put(c, x, 0, Z0 + z, 0); c.root.rotation.y = faceTo(c.root.position, V(3.2, 0, Z0 - 32)); actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08 }]], { T }); cara(c, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); });
    cam([-.6, 2.6, Z0 + 17], [.8, 6.4, Z0 - 8], 58); sh(V(0, 0, Z0 - 10), 50); finishCover();
    strokeTxt('ICH RIEF', W / 2, H * .14, 110, 'Lilita', ['#ffffff', '#e0f0ff'], '#06203a', 26);
    strokeTxt('„PATRICK!“', W / 2, H * .21, 150, 'Lucky', ['#fff2a0', '#f0a820'], '#3a2400', 30, -.02);
    const hd = proj(hp(huss).add(V(0, .4, 0))), ft = proj(V(-2.6, 0, Z0 - 3)); ringMark(hd[0], (hd[1] + ft[1]) / 2 - 30, 130, (ft[1] - hd[1]) / 2 + 60);
    strokeTxt('UND ER KAM…', W / 2, H * .85, 120, 'Lucky', ['#ffffff', '#ffd0d0'], '#4a0010', 26, -.02);
    sparkle2(W * .1, H * .3, 26); sparkle2(W * .9, H * .28, 22); } };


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
window.DBG = { THREE, applyPose, hp, huss, mama, cam, renderer, composer, bloom, sun, grade, scene, camera, PD, GOAT };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
