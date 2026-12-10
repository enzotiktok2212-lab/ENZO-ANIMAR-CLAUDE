// VERGLEICH — «In dieser Stadt ist die linke Seite deutsch und die rechte Seite österreichisch»: Grenzstadt partida por un muro de cristal
// con Schlagbaum y Zollhaus. Max (alemán criado en el lado austriaco) conoce a Jonas; las pantallas anuncian el cierre de la frontera;
// en el Zollhaus hay una sala secreta de cámaras: la ciudad es «Versuch A / Versuch B» y debajo hay un «Versuch C».
// Motor de schluck/dampf/flaschen + HDRI, nubes de verdad y pelo 3D. Planos en src/p/*.js; mk_main.py une las partes y armar.py los planos.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { makeTracht } from './bvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';
import { loadEnv, cloudLayer, loadPelos, ponPelo } from '../recursos/recursos.js';
import { cargarWelt, grenzstadt, autobahn, stadion, zollraum, zollbuero, kinderzimmer, bmw, FLAGS, glowM } from './vwelt.js';
import { makeMax, makeJonas, makeGruendlich, makeRaser, makeWirt, makeFranz, makeOber, makeZoellner, makeBaby, PELO, PELOS_EXTRA } from './vvolk.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 106.3, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
let ROOMENV = null; if (HQ) { const pm = new THREE.PMREMGenerator(renderer); ROOMENV = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environment = ROOMENV; scene.environmentIntensity = .2; renderer.toneMapping = THREE.NeutralToneMapping; }
const ENV = await loadEnv(renderer, ['german_town_street', 'farm_field', 'blaubeuren_night', 'small_empty_house', 'cinema_hall']);
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 105, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF;
const NUBEN = await cloudLayer({ n: 34, y: 190, r: 650, size: [140, 280] }); scene.add(NUBEN.group);
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of [...NUBEN.sprites, ...scene.children.filter(o => o.isSprite)]) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }

// ---------- escenarios ----------
// GRENZSTADT (x = 0): muro en x = 0 (alemán x < 0, austriaco x > 0), cruce con Schlagbaum en z = 0, Zollhaus en z = -26, banderas en z = 20 (x = ±12),
//   contenedores en x = -24, z = 26…44; Imbiss en (-26, -46); Kaffeehaus en (50, -42) con mesas en x = 22…30; casas en x = ±68/70.
await cargarWelt();
const GS = grenzstadt(scene); const AUX = 2000, SPX = 3600, ZRX = 5000, ZBX = 5800, KZX = 6600;
const AU = autobahn(scene, AUX), SP = stadion(scene, SPX), ZR = zollraum(scene, ZRX), ZB = zollbuero(scene, ZBX), KZ = kinderzimmer(scene, KZX);
const SETS = { GS: GS.g, AU: AU.g, SP: SP.g, ZR: ZR.g, ZB: ZB.g, KZ: KZ.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const max = makeMax(scene), jonas = makeJonas(scene), gruend = makeGruendlich(scene), raser = makeRaser(scene), wirt = makeWirt(scene), franz = makeFranz(scene), ober = makeOber(scene), baby = makeBaby(scene);
const ZOE = [0, 1, 2].map(i => makeZoellner(scene, i));
kitFace(max, 'hero'); kitFace(jonas, 'kid'); kitFace(baby, 'kid'); [gruend, raser, ober].forEach(c => kitFace(c, 'plain')); [wirt, franz].forEach(c => kitFace(c, 'mustache')); ZOE.forEach(c => kitFace(c, 'plain'));
await loadPelos([PELO.max, PELO.jonas, ...PELOS_EXTRA]);
function pelo(c, id, o = {}) { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; }
pelo(max, PELO.max, { scale: 1.08 }); pelo(jonas, PELO.jonas, { scale: 1.06 });
const DE = Array.from({ length: 18 }, (_, i) => makeExtra(scene, i + 40)); DE.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const AT = Array.from({ length: 18 }, (_, i) => makeTracht(scene, i)); AT.forEach((c, i) => kitFace(c, i % 2 ? 'girl' : ['plain', 'mustache', 'hero'][(i / 2 | 0) % 3]));
const CR = []; for (let i = 0; i < 18; i++) { CR.push(DE[i]); CR.push(AT[i]); }
const MAIN = [max, jonas, gruend, raser, wirt, franz, ober, baby, ...ZOE];
const POOL = [...MAIN, ...DE, ...AT];
POOL.forEach(c => { outline(c.root, OC); c.face.scale.set(1.02, 1, 1.02); });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = []; const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const BMW1 = P_(bmw(scene, 0x1a3a7a)), BMW2 = P_(bmw(scene, 0xc8ccd4));
// lata energética (plata y azul, sol rojo, letras)
const canT = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 2 ? '#2a3a8a' : '#c8ccd8'; c.fillRect(i * 32, j * 32, 32, 32); } c.fillStyle = '#c8ccd8'; c.fillRect(0, 70, w, 120); c.fillStyle = '#e8202a'; c.beginPath(); c.arc(w / 2, 112, 30, 0, 7); c.fill(); c.fillStyle = '#f2c21a'; c.beginPath(); c.arc(w / 2, 112, 18, 0, 7); c.fill(); txt(c, 'RED BULL', w / 2, 168, 34, '#e8202a', '#2a3a8a', 4); });
function dose() { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ map: canT, metalness: .6, roughness: .25 }); cyl(.38, .38, 1.4, m, 24, g, 0, .7, 0); cyl(.34, .38, .1, mat(0xc8ccd4, { metalness: .9, roughness: .2 }), 24, g, 0, 1.45, 0); cyl(.34, .34, .06, mat(0xc8ccd4, { metalness: .9 }), 24, g, 0, .02, 0); return g; }
const DOSE = [0, 1, 2, 3].map(() => P_(dose()));
// Manner: caja rosa con barquillos
const mannerT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#f48ab4'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.fillRect(0, h - 26, w, 6); txt(c, 'MANNER', w / 2, 52, 54, '#ffffff', '#c8407a', 6); txt(c, 'NEAPOLITANER', w / 2, 96, 22, '#7a1a4a'); });
const wafT = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#e8b060'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8904a'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 8, 0); c.lineTo(i * 8, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 8); c.lineTo(w, i * 8); c.stroke(); } });
function manner() { const g = new THREE.Group(); const p = box(2.6, .9, 1.4, new THREE.MeshStandardMaterial({ map: mannerT, roughness: .6 }), .08, g, 0, .45, 0); const wf = new THREE.MeshStandardMaterial({ map: wafT, roughness: .8 }); for (let k = 0; k < 3; k++) { const s = box(1.1, .5, .5, wf, .04, g, -.6 + k * .2, 1.1 + k * .05, .7 + k * .05); s.rotation.y = .4 - k * .3; box(1.1, .08, .52, mat(0x6a3a1a), 0, s, 0, 0, 0); } return g; }
const MANNER = P_(manner()), WAFEL = P_((() => { const g = new THREE.Group(); const s = box(1.2, .55, .5, new THREE.MeshStandardMaterial({ map: wafT, roughness: .8 }), .04, g, 0, 0, 0); for (const y of [-.1, .1]) box(1.22, .07, .52, mat(0x6a3a1a), 0, g, 0, y, 0); return g; })());
// Kaffeetasse (Melange) con platillo
function tasse() { const g = new THREE.Group(); const w = mat(0xf8f8f4, { roughness: .2 }); cyl(.75, .75, .1, w, 24, g, 0, .05, 0); cyl(.5, .38, .8, w, 24, g, 0, .5, 0); cyl(.47, .47, .04, mat(0xd8b088, { roughness: .9 }), 24, g, 0, .86, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 8, 16, PI), w); h.position.set(.55, .5, 0); h.rotation.z = -PI / 2; g.add(h); cyl(.06, .06, .9, glowM(0xffffff, .2), 4, g, .3, .9, 0).visible = false; return g; }
const TASSE = [0, 1, 2].map(() => P_(tasse()));
// Currywurst con Pommes en bandeja de papel y tenedor de madera
function curry() { const g = new THREE.Group(); box(2.6, .3, 1.4, mat(0xf4f4ee, { roughness: .9 }), .06, g, 0, .15, 0); for (let k = 0; k < 7; k++) { const s = cyl(.22, .22, .3, mat(0x9a4a22, { roughness: .6 }), 12, g, -.6 + k * .2, .38, -.2 + (k % 2) * .1); s.rotation.z = PI / 2; }
  box(1.5, .1, .9, mat(0xc83a12, { roughness: .3 }), .05, g, -.1, .5, -.1); for (let k = 0; k < 4; k++) sphere(.06, mat(0xd8a050), g, -.5 + k * .3, .58, -.1, 6, 4); for (let k = 0; k < 9; k++) { const p = box(.12, .12, .9, mat(0xf2c84a, { roughness: .7 }), .03, g, .9 + (k % 3) * .14, .45 + (k / 3 | 0) * .1, -.1 + (k % 2) * .1); p.rotation.y = (k - 4) * .1; }
  const f = box(.08, .04, .9, mat(0xd8b080), .02, g, .2, .65, .3); f.rotation.y = .5; return g; }
const CURRY = P_(curry());
// Brötchen / Semmel, Tüte / Sackerl
function semmel(kaiser) { const g = new THREE.Group(); const m = mat(0xd89a4a, { roughness: .7 }); const b = sphere(.7, m, g, 0, .4, 0, 20, 14); b.scale.set(1, .62, kaiser ? 1 : .8);
  if (kaiser) for (let k = 0; k < 5; k++) { const l = box(.06, .06, .65, mat(0x8a5a22), .02, g, 0, .84, 0); l.geometry.translate(0, 0, .3); l.rotation.y = k / 5 * 2 * PI; l.rotation.x = .15; } else { const s = box(1, .05, .1, mat(0xf4e0b0), .02, g, 0, .84, 0); s.rotation.x = .1; } return g; }
const BROT = P_(semmel(false)), SEMMEL = P_(semmel(true));
function tuete(col = 0xf4f0e8, txt_ = 'TÜTE') { const g = new THREE.Group(); const t = canvasTex(128, 160, (c, w, h) => { c.fillStyle = '#' + col.toString(16).padStart(6, '0'); c.fillRect(0, 0, w, h); txt(c, txt_, w / 2, h / 2, 26, '#5a3a1a'); }); box(1.6, 2, .9, new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), .05, g, 0, 1, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(.4, .05, 6, 14, PI), mat(0x8a6a4a)); h.position.y = 2; g.add(h); return g; }
const TUETE = P_(tuete(0xc8a070, 'TÜTE')), SACKERL = P_(tuete(0xf4e8d0, 'SACKERL'));
// balón de fútbol
const ballT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#141418'; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = i * 44 + (j % 2) * 22 + 12, y = j * 44 + 20; c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 - PI / 2; c.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11); } c.fill(); } });
const BALL = P_(new THREE.Mesh(new THREE.SphereGeometry(.85, 24, 16), new THREE.MeshStandardMaterial({ map: ballT, roughness: .45 }))); BALL.castShadow = true;
// Reisepass alemán
const PASS = P_((() => { const g = new THREE.Group(); const t = canvasTex(128, 176, (c, w, h) => { c.fillStyle = '#6a1a22'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c060'; c.font = `700 14px ${FONT}`; c.textAlign = 'center'; c.fillText('EUROPÄISCHE UNION', w / 2, 26); c.font = `700 18px ${FONT}`; c.fillText('BUNDESREPUBLIK', w / 2, 52); c.fillText('DEUTSCHLAND', w / 2, 74); c.beginPath(); c.arc(w / 2, 112, 20, 0, 7); c.lineWidth = 3; c.strokeStyle = '#e8c060'; c.stroke(); c.font = `700 20px ${FONT}`; c.fillText('REISEPASS', w / 2, 160); });
  box(1.2, 1.65, .1, new THREE.MeshStandardMaterial({ map: t, roughness: .6 }), .04, g, 0, 0, 0); return g; })());
// cronómetro y megáfono
const UHR = P_((() => { const g = new THREE.Group(); cyl(.6, .6, .25, mat(0xd8dce4, { metalness: .9, roughness: .2 }), 24, g, 0, 0, 0).rotation.x = PI / 2; const f = textPlane(1, 1, 128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, 60, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 50, h / 2 + Math.sin(a) * 50); c.lineTo(w / 2 + Math.cos(a) * 58, h / 2 + Math.sin(a) * 58); c.stroke(); } }); f.position.z = .14; g.add(f);
  const hand = box(.05, .45, .02, mat(0xd8202a), 0, g, 0, .2, .16); hand.geometry.translate(0, .1, 0); g.userData.hand = hand; cyl(.12, .12, .25, mat(0xd8dce4, { metalness: .9 }), 10, g, 0, .72, 0); return g; })());
const MEGA = P_((() => { const g = new THREE.Group(); const c = cyl(.3, .9, 2, mat(0xf4f4f4, { roughness: .4 }), 18, g, 0, 0, 0); c.rotation.x = PI / 2; c.position.z = 1; cyl(.92, .92, .2, mat(0xd8202a), 18, g, 0, 0, 2).rotation.x = PI / 2; box(.3, .9, .4, mat(0x1a1a1e), .1, g, 0, -.5, .2); return g; })());
// Beethoven: busto de mármol en pedestal (pelo alborotado)
const BEET = P_((() => { const g = new THREE.Group(); const mb = mat(0xf2efe8, { roughness: .35 }); box(3, 4, 3, mat(0x5a3a22, { roughness: .6 }), .1, g, 0, 2, 0); box(3.4, .4, 3.4, mat(0x3a2414), .05, g, 0, 4.2, 0);
  box(3.2, 1.6, 1.8, mb, .5, g, 0, 5.2, 0); cyl(.5, .6, .8, mb, 12, g, 0, 6.3, 0); const h = sphere(1.15, mb, g, 0, 7.6, 0, 24, 18); h.scale.set(.9, 1.05, .95);
  const R = RNG(9); for (let k = 0; k < 26; k++) { const a = R() * 6.283, b = R() * 1.2; const s = sphere(.38 + R() * .2, mb, g, Math.cos(a) * .9 * Math.cos(b - .4), 8.2 + Math.sin(b) * .7, Math.sin(a) * .85 * Math.cos(b - .4) - .15, 8, 6); s.scale.y = .7; }
  for (const s of [-1, 1]) { const e = box(.3, .08, .1, mat(0xb8b4aa), .02, g, s * .35, 7.95, .98); e.rotation.z = s * -.3; } box(.4, .08, .1, mat(0xb8b4aa), .02, g, 0, 7.15, 1.0); const pl = textPlane(2.4, .7, 240, 70, (c, w, h) => { c.fillStyle = '#d8b040'; c.fillRect(0, 0, w, h); txt(c, 'BEETHOVEN', w / 2, h / 2 + 2, 40, '#3a2410'); }); pl.position.set(0, 2.6, 1.52); g.add(pl); return g; })());
// carteles de mano (BONN / WIEN / pancartas)
function plakat(w = 5, h = 3) { const g = P_(new THREE.Group()); const cv = document.createElement('canvas'); cv.width = w * 80; cv.height = h * 80; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .15), new THREE.MeshStandardMaterial({ map: t, roughness: .7 })); m.position.y = 3.2; g.add(m); cyl(.12, .12, 4, mat(0x8a5a32), 6, g, 0, 1.2, -.1); let key = null;
  g.userData.draw = (k, fn) => { if (k === key) return; key = k; const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); fn(c, cv.width, cv.height); t.needsUpdate = true; }; return g; }
const PLAK = [0, 1, 2, 3].map(() => plakat());
const flagFill = (c, w, h, kind) => { const cols = kind === 'DE' ? ['#141414', '#dd1c1c', '#ffce00'] : ['#ed2939', '#ffffff', '#ed2939']; cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); };
const plakText = (p, key, text, kind, fg = '#ffffff', sub = null) => p.userData.draw(key, (c, w, h) => { flagFill(c, w, h, kind); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, h * .3, w, h * .4); txt(c, text, w / 2, h / 2 + (sub ? -10 : 3), Math.min(h * .3, w * 1.6 / text.length), fg, '#111', 8); if (sub) txt(c, sub, w / 2, h * .75, h * .14, '#ffffff', '#111', 5); });
// teléfono con pantalla dibujable
const PHONE = P_(new THREE.Group()); { box(1.1, 2.1, .16, mat(0x1a1a22, { metalness: .6, roughness: .3 }), .12, PHONE, 0, 0, 0); }
const PCV = document.createElement('canvas'); PCV.width = 300; PCV.height = 560; const PTX = new THREE.CanvasTexture(PCV); PTX.colorSpace = THREE.SRGBColorSpace; { const s = new THREE.Mesh(new THREE.PlaneGeometry(.98, 1.9), new THREE.MeshBasicMaterial({ map: PTX, toneMapped: false })); s.position.z = .085; PHONE.add(s); }
PHONE.userData.draw = fn => { const c = PCV.getContext('2d'); c.fillStyle = '#0e1420'; c.fillRect(0, 0, 300, 560); fn(c, 300, 560); PTX.needsUpdate = true; };
// pantallas gigantes (LED) de la ciudad: tres, se colocan por plano
function bigScreen(w, h, pw, ph) { const g = P_(new THREE.Group()); const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  box(w + 1, h + 1, .8, mat(0x1a1a1e, { metalness: .6, roughness: .4 }), .1, g, 0, 0, -.45); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); g.add(m); for (const s of [-1, 1]) box(.5, h * .9, .5, mat(0x2a2a30, { metalness: .7 }), .05, g, s * w * .3, -h * .9, -.6);
  let key = null; g.userData.draw = (k, fn) => { if (k === key) return; key = k; const c = cv.getContext('2d'); c.clearRect(0, 0, pw, ph); fn(c, pw, ph); t.needsUpdate = true; }; g.userData.mat = m.material; return g; }
const SCR = [bigScreen(22, 12.4, 1024, 576), bigScreen(16, 9, 768, 432), bigScreen(16, 9, 768, 432)];
function drawWarn(c, w, h, k = 1, T = 0) { const blink = Math.sin(T * 9) > 0; c.fillStyle = '#1a0306'; c.fillRect(0, 0, w, h); c.fillStyle = blink ? '#ff1a2a' : '#c80a18'; c.fillRect(0, 0, w, h * .2); c.fillRect(0, h * .94, w, h * .06); const s = w / 1024;
  txt(c, '! WARNUNG !', w / 2, h * .1, 64 * s, '#ffffff'); txt(c, 'DIE GRENZE WIRD', w / 2, h * .36, 78 * s, '#ffffff', '#5a0008', 8 * s); txt(c, 'HEUTE NACHT', w / 2, h * .55, 88 * s, '#ffd23f', '#5a0008', 8 * s); txt(c, 'FÜR IMMER GESCHLOSSEN', w / 2, h * .76, 70 * s, '#ffffff', '#5a0008', 8 * s);
  c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1); }
function drawAd(c, w, h, kind) { const s = w / 1024; if (kind === 'DE') { flagFill(c, w, h, 'DE'); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, h * .3, w, h * .4); txt(c, 'WILLKOMMEN IN DEUTSCHLAND', w / 2, h / 2, 60 * s, '#ffffff'); }
  else { flagFill(c, w, h, 'AT'); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, h * .3, w, h * .4); txt(c, 'GRÜSS GOTT IN ÖSTERREICH', w / 2, h / 2, 60 * s, '#ffffff'); } }
// cámaras de vigilancia (en farolas y fachadas): 8, se colocan por plano
function ccam() { const g = new THREE.Group(); box(.6, .5, 1.6, mat(0xf4f4f4, { roughness: .35 }), .2, g, 0, 0, .5); cyl(.22, .22, .2, mat(0x111114), 12, g, 0, 0, 1.35).rotation.x = PI / 2; sphere(.1, glowM(0xff2020, 3), g, .2, .2, 1.3, 6, 4); box(.2, .8, .2, mat(0x8a8a90, { metalness: .8 }), .02, g, 0, .5, 0); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
const CCAM = Array.from({ length: 8 }, () => P_(ccam()));
// efectos sueltos
const CONF = Array.from({ length: 70 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xed2939, 0x141414, 0x8ad84a][i % 5], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 16 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const FLASHL = new THREE.SpotLight(0xfff0c8, 0, 80, .36, .5, 1.2); scene.add(FLASHL, FLASHL.target);
const TORCH = P_((() => { const g = new THREE.Group(); cyl(.22, .26, 1.4, mat(0x2a2a30, { metalness: .6 }), 12, g, 0, 0, 0); cyl(.3, .3, .1, glowM(0xfff4c0, 3), 14, g, 0, .75, 0); return g; })());
// pantallas de la sala de cámaras: lienzos por monitor + mapa
const MONC = ZR.MON.map((m, i) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 176; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.85), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.z = .07; m.add(s); return { cv, t, mat: s.material }; });
const MAPC = (() => { const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 720; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(38.6, 17.4), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.z = .05; ZR.MAP.add(s); return { cv, t }; })();
