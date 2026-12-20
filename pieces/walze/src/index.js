// WALZE — «In dieser Stadt darfst du nie stehen bleiben. Nie.»
// El pueblo que corre delante de una Walze de piedra más alta que las montañas: valle de verano con camino de tierra, vallas y campos;
// casas sobre ruedas tiradas por caballos, camas con ruedas, la boda corriendo, la escuela de letreros, la Oma en su cabra, el Porsche de los ricos.
// De noche Paul se da la vuelta y trepa; el corte de capas (casas, jardines, árboles y bancos enrollados); el 3-2-1 al amanecer; el desenrollado.
// Motor de WEIHNACHT (HDRI, nubes, PBR, AO). Mundo en wawelt.js, reparto en wavolk.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { weltMats, walze, tal, schichten, haus, bettRad, pferd, trab, ziege, rollhaus, hochzeitsBogen, strauss, schulSchild, cabrio, tasse, tvKamera, mikro, handy, fernseher, riesenbaum, apfelbaum, spaten, giesskanne, zimmerEnd, rad, glow, UPD3, G as GG } from './wawelt.js';
import { makePaul, makeOma, makeLotta, makeTante, makeMirko, makeLehrerin, makeReich, makeReiche, makeReporterin, makeKameramann, makeBernd, makeLaeufer, HAIR } from './wavolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 171.6, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0006);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 6000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
let SUNOFF = V(-95, 105, 85);   // de dónde viene el sol respecto al centro de la sombra (al amanecer: por detrás de la Walze)
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(SUNOFF.clone().setLength(Math.max(150, SUNOFF.length()))); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const M2U = 3.95;
// nubes de verdad + luz de HDRI de verano (campo, atardecer, noche, amanecer, interior)
const NUBEN = await cloudLayer({ n: 34, y: 420, r: 1300, size: [220, 420], opacity: .85 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['farm_field', 'kloofendal_48d_partly_cloudy_puresky', 'qwantani_dusk_2_puresky', 'qwantani_night_puresky', 'qwantani_sunset_puresky', 'small_empty_house', 'residential_garden', 'approaching_storm']);
const ENVK = { day: ENV.farm_field, sky: ENV.kloofendal_48d_partly_cloudy_puresky, dusk: ENV.qwantani_dusk_2_puresky, night: ENV.qwantani_night_puresky, dawn: ENV.qwantani_sunset_puresky, room: ENV.small_empty_house, garden: ENV.residential_garden, storm: ENV.approaching_storm };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const WM = await weltMats();
const TALX = 0, SCHX = 6000, ZIMX = 9000;
const TAL = tal(scene, TALX, WM);
const WALZE = walze(TAL.g, WM, 150, 1500); WALZE.set(-200);
// sol visible (disco con halo) para el amanecer y el atardecer
const SUNDISK = (() => { const t = canvasTex(256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.18, 'rgba(255,236,180,1)'); g.addColorStop(.3, 'rgba(255,200,120,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, fog: false, depthWrite: false, transparent: true, toneMapped: false, color: new THREE.Color(1.6, 1.5, 1.3) })); s.scale.set(380, 380, 1); scene.add(s); s.visible = false; return s; })();
// la calle que aparece al desenrollar (detrás de la Walze parada): casa natal de la Oma «GRETA», calle empedrada, jardines, bancos, árbol gigante
const STR = (() => { const g = GG(TAL.g, 0, 0, 0); g.visible = false; const base = new THREE.Mesh(new THREE.PlaneGeometry(400, 320), WM.grass.clone()); base.rotation.x = -PI / 2; base.position.set(0, .12, -160); base.receiveShadow = true; g.add(base);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(22, 320), WM.cobble); road.rotation.x = -PI / 2; road.position.set(0, .16, -160); road.receiveShadow = true; g.add(road);
  const H = []; let ci = 0; for (let z = -20; z > -300; z -= 22) for (const s of [-1, 1]) { const h = haus(g, s * 26, z, s > 0 ? -PI / 2 : PI / 2, ci++, WM, z === -20 && s < 0 ? { name: 'GRETA' } : {}); H.push(h); }
  const BANK = []; for (let i = 0; i < 6; i++) { const b = GG(g, (i % 2 ? 1 : -1) * 15, 0, -30 - i * 40); for (let k = 0; k < 3; k++) box(4, .2, .5, mat(0xb07a45), .05, b, 0, 1.3, -.6 + k * .6); box(4, .2, .5, mat(0xb07a45), .05, b, 0, 2.3, -.9); for (const x of [-1.6, 1.6]) box(.3, 1.3, 1.6, mat(0x2a2a30), .05, b, x, .65, -.3); b.rotation.y = i % 2 ? -PI / 2 : PI / 2; BANK.push(b); }
  const BAUM = riesenbaum(g); BAUM.position.set(0, 0, -250); BAUM.scale.setScalar(1.7);
  return { g, H, BANK, BAUM, OMAH: H[0] }; })();
const SCH = schichten(scene, SCHX, WM);
const ZIM = zimmerEnd(scene, ZIMX, WM);
const SETS = { TAL: TAL.g, SCH: SCH.g, ZIM: ZIM.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
await loadPelos(Object.values(HAIR).map(h => h[0]));
const paul = makePaul(scene), oma = makeOma(scene), lotta = makeLotta(scene), tante = makeTante(scene), mirko = makeMirko(scene), lehrerin = makeLehrerin(scene), reich = makeReich(scene), reiche = makeReiche(scene), reporterin = makeReporterin(scene), kamera = makeKameramann(scene), bernd = makeBernd(scene);
ponPelo(paul, ...HAIR.paul); ponPelo(lotta, ...HAIR.lotta); ponPelo(tante, ...HAIR.tante); ponPelo(reporterin, ...HAIR.reporterin);
kitFace(paul, 'hero'); kitFace(oma, 'girl'); kitFace(lotta, 'kid'); kitFace(tante, 'girl'); kitFace(mirko, 'hero'); kitFace(lehrerin, 'girl'); kitFace(reich, 'mustache'); kitFace(reiche, 'girl'); kitFace(reporterin, 'girl'); kitFace(kamera, 'plain'); kitFace(bernd, 'mustache');
const RUN = Array.from({ length: 40 }, (_, i) => makeLaeufer(scene, i)); RUN.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'hero', 'girl', 'plain', 'kid'][i % 7]));
const KIDS = Array.from({ length: 12 }, (_, i) => makeLaeufer(scene, 100 + i, true)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid'][i % 4]));
const CR = RUN; const MAIN = [paul, oma, lotta, tante, mirko, lehrerin, reich, reiche, reporterin, kamera, bernd]; const POOL = [...MAIN, ...RUN, ...KIDS];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const BETT = Array.from({ length: 8 }, (_, i) => P_(bettRad(scene, i)));
const PFERD = Array.from({ length: 6 }, (_, i) => P_(pferd(scene, [0x8a5a32, 0xf0ece4, 0x3a2418, 0xb8783a, 0x6a6a6a, 0x5a3a22][i], [0x2a1a10, 0xd8d0c0, 0x1a1a1a, 0xf0d8a0, 0x2a2a2a, 0x1a1a1a][i])));
const ZIEGE = P_(ziege(scene));
const RHAUS = Array.from({ length: 5 }, (_, i) => P_(rollhaus(scene, i, WM)));
const BOGEN = P_(hochzeitsBogen(scene)), STRAUSS = P_(strauss(scene));
const SCHILD = [P_(schulSchild(scene, '8 × 7 = 56', 'DAS ACHTER-EINMALEINS')), P_(schulSchild(scene, '8 × 8 = 64')), P_(schulSchild(scene, '8 × 9 = 72')), P_(schulSchild(scene, '8 × 6 = 48')), P_(schulSchild(scene, 'MATHE', 'HEUTE: 8er-REIHE'))];
const PORSCHE = P_(cabrio(scene)), TASSE = [P_(tasse(scene, 0xffffff)), P_(tasse(scene, 0xffe0ec))];
const KAM = P_(tvKamera(scene)), MIK = P_(mikro(scene)), HANDY = P_(handy(scene)), TV = P_(fernseher(scene));
const APFEL = P_(apfelbaum(scene)), SPATEN = P_(spaten(scene)), KANNE = P_(giesskanne(scene));
const SPRUNG = P_((() => { const g = new THREE.Group(); box(6, 4, 5, WM.rock.clone(), 1.2, g, 0, 2, 0); return g; })());   // piedra que sobresale (para el salto)
// polvo grande (nubes de tierra en el contacto con la Walze) y piedras que caen y rebotan
const DUSTM = Array.from({ length: 40 }, (_, i) => P_(sphere(1, mat(0xb8a890, { roughness: 1, transparent: true, opacity: .55, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
DUSTM.forEach(d => { d.userData.noAO = true; d.castShadow = false; });
const ROCKS = Array.from({ length: 24 }, (_, i) => P_(box(1, 1, 1, mat([0x8a847c, 0x9a948c, 0x7a6a5a][i % 3], { roughness: .95 }), .2, scene, 0, 0, 0)));
// confeti, polvo pequeño, sudor, lágrimas
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x1aa83a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PETALS = Array.from({ length: 40 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.35, .3), new THREE.MeshBasicMaterial({ color: [0xffffff, 0xff9ab8, 0xffd8e8][i % 3], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const SNOWF = aire(scene, 10); let SNOWK = 0;
const UPD = [], UPD2 = UPD3; const blink = () => {};
// ---------- ambiente ----------
const AIR = aire(scene, 400); const BIRDS = bandada(scene, 11);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 0;
// día de verano: cielo azul intenso con nubes, sol fuerte, niebla de profundidad suave
function day(o = {}) { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = o.exp ?? .98; setSky([.1, .34, .86], [.38, .64, .96], [.9, .9, .86]); sky.moon.visible = false; SUNDISK.visible = false; sky.sky.material.uniforms.cloud.value = o.cloud ?? .9; sky.sky.material.uniforms.starK.value = 0;
  hemi.intensity = .95; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.62, .58, .42); sun.intensity = 3.0; sun.color.setRGB(1, .92, .76); rim.intensity = 1.8; rim.color.setRGB(1, .94, .8); SUNOFF = V(-70, 120, 150);
  scene.fog.color.setRGB(.86, .9, .94); scene.fog.density = o.fog ?? .0005; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; setEnv(o.env ?? 'day', .45); BIRDSON = 1; }
// polvo gris bajo la Walze: el cielo se vuelve gris-amarillo cerca de ella
function grau(o = {}) { day({ env: 'storm', ...o }); setSky([.36, .42, .52], [.6, .62, .64], [.8, .76, .68]); sun.intensity = 2.2; scene.fog.color.setRGB(.74, .7, .64); scene.fog.density = o.fog ?? .0011; renderer.toneMappingExposure = 1.0; BIRDSON = 0; }
// atardecer rosa (desde arriba de la Walze)
function dusk(o = {}) { day({ env: 'dusk', ...o }); sun.color.setRGB(1, .6, .4); sun.intensity = 2.0; setSky([.22, .2, .5], [.8, .52, .66], [1, .72, .52]); hemi.color.setRGB(.9, .78, .86); hemi.intensity = .85; scene.fog.color.setRGB(.86, .7, .72); rim.color.setRGB(1, .6, .4); renderer.toneMappingExposure = 1.0; SUNDISK.visible = true; BIRDSON = 0; }
// amanecer dorado: el sol sale por detrás de la Walze
function dawn(o = {}) { day({ env: 'dawn', ...o }); sun.color.setRGB(1, .7, .42); sun.intensity = 2.3; setSky([.3, .42, .74], [.94, .72, .6], [1, .78, .5]); hemi.color.setRGB(1, .86, .76); hemi.intensity = .9; scene.fog.color.setRGB(.98, .82, .66); scene.fog.density = .0007; rim.color.setRGB(1, .7, .4); rim.intensity = 2.2; renderer.toneMappingExposure = 1.0; SUNOFF = V(20, 70, -160); SUNDISK.visible = true; BIRDSON = 1; }
// noche: azul profundo con estrellas y luna, faroles en las camas
function night(fill = 40, o = {}) { MODE = 'night'; NUBEN.group.visible = false; SUNDISK.visible = false; renderer.toneMappingExposure = 1.08; setSky([.03, .05, .16], [.08, .12, .3], [.22, .24, .42]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 700, -1300); hemi.intensity = 1.1; hemi.color.setRGB(.6, .7, 1); hemi.groundColor.setRGB(.4, .42, .56); sun.intensity = 1.3; sun.color.setRGB(.72, .8, 1); rim.intensity = 1.8; rim.color.setRGB(1, .8, .56); SUNOFF = V(-95, 105, 85);
  scene.fog.color.setRGB(.12, .14, .28); scene.fog.density = .0008; bloom.strength = .32; bloom.threshold = .8; FILL.intensity = fill; FILL.color.setRGB(1, .86, .66); BIRDSON = 0; setEnv('night', .45); }
function inside(h = 1.0, fill = 50, env = 'room') { MODE = 'in'; NUBEN.group.visible = false; SUNDISK.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .95, .88); hemi.groundColor.setRGB(.55, .46, .4); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .5); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; STR.g.visible = false; STR.H.forEach(h => h.scale.set(1, 1, 1)); STR.BAUM.scale.set(1, 1, 1); STR.BANK.forEach(b => b.scale.set(1, 1, 1));
  TAL.squash.scale.set(1, 1, 1); TAL.squash.visible = false; TAL.bridge.scale.set(1, 1, 1); TAL.bridge.visible = false; WALZE.visible = true; WALZE.set(-200); BETT.forEach(b => b.lamp.material.emissiveIntensity = 0);
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
// polvo y piedras en el contacto de la Walze (z0 = línea de contacto, x0 = centro del trozo visible)
function staub(L, x0, z0, n = 30, spread = 60, s = 1) { DUSTM.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 7 + 3); const ph = (L.T * (.35 + r() * .3) + r()) % 1; d.visible = true;
  d.position.set(x0 + (r() - .5) * spread, 1 + ph * (8 + r() * 14) * s, z0 + 4 + ph * (6 + r() * 10)); d.scale.setScalar((2 + ph * 7 + r() * 3) * s); d.material.opacity = .5 * (1 - ph); }); }
function steine(L, x0, z0, n = 12, spread = 40) { ROCKS.forEach((k, i) => { if (i >= n) return; const r = RNG(i * 13 + 5); const per = 1.1 + r() * .7, t = ((L.T + r() * per) % per); const vz = 8 + r() * 10, vy = 6 + r() * 8; let y = 30 + r() * 40 + vy * t - 22 * t * t; k.visible = true;
  if (y < .5) { y = .5 + Math.abs(Math.sin(t * 9)) * .6 * Math.max(0, 1 - (t - .8)); } k.position.set(x0 + (r() - .5) * spread, y, z0 + 2 + vz * t); k.rotation.set(t * 6 + i, t * 4, 0); k.scale.setScalar(.6 + r() * 1.6); }); }
// trotar: corredor que avanza hacia +z (dirección de huida) a velocidad v; i desfasa el paso
const runK = (T, i, k = 1) => { const p = Math.sin(T * 11 + i); return { aLx: p * .9 * k, aRx: -p * .9 * k, aLe: 1.2, aRe: 1.2, lLx: -p * .75 * k, lRx: p * .75 * k, lLk: .25 + Math.max(0, p) * .9 * k, lRk: .25 + Math.max(0, -p) * .9 * k, lean: .14 * k, headX: -.05 }; };
function jog(c, L, x, z, ry = 0, v = 7, i = 0, expr = 'neutral', k = 1) { put(c, x + Math.sin(ry) * v * L.lt, Math.abs(Math.sin(L.T * 11 + i)) * .28 * (c.spec.scale || 1) * k, z + Math.cos(ry) * v * L.lt, ry); actuar(c, 0, [[0, runK(L.T, i, k)]], { T: L.T }); cara(c, L.T + i, { expr }); return c; }
// el pueblo trotando por el camino: n corredores en una franja alrededor de (cx,cz)
function pueblo(L, cx, cz, n = 30, w = 22, d = 60, o = {}) { const r = RNG(o.seed ?? 5); const list = (o.list || [...RUN, ...KIDS]).filter(c => !c.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n);
  list.forEach((c, i) => { const x = cx + (r() - .5) * w, z = cz + (r() - .5) * d; jog(c, L, x, z, (o.ry ?? 0) + (r() - .5) * .12, o.v ?? 7, i * 1.7, o.expr ?? (i % 3 ? 'neutral' : 'worried'), o.k ?? 1); }); }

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
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y + (ch.root.parent !== scene ? ch.root.parent.getWorldQuaternion(new THREE.Quaternion()).angleTo(new THREE.Quaternion()) * 0 : 0), fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .6 + dy, h.z + fz * d - fx * side], [h.x, h.y - .9, h.z], fov); }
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
const sleepF = (ch, T) => cara(ch, T, { eyes: 'closed', mouth: Math.sin(T * 1.6) > .3 ? 'o' : 'flat', noBlink: true });
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// tumbado boca arriba (cama/colchón) a la altura y; cabeza hacia -z local (ry) 
function lie(c, x, y, z, ry, L, pose = {}, side = 0) { put(c, x, y, z, ry); c.root.rotation.order = 'YXZ'; c.root.rotation.set(-PI / 2, ry, side); actuar(c, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1, ...pose }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// andar en línea: desde (x0,z0) hacia ry a velocidad v
function walk(c, L, x0, z0, ry, v = 2.2, i = 0, expr = 'neutral') { put(c, x0 + Math.sin(ry) * v * L.lt, Math.abs(Math.sin(L.T * 9 + i)) * .12, z0 + Math.cos(ry) * v * L.lt, ry); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr }); return c; }
// ---------- gente ----------
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'determined' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'sitb') { sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); }
  else if (m === 'sitcheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }); laughF(c, T); }
    else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
// plano medio/entero de un personaje: cámara delante (yaw relativo a su ry), centro a la altura del pecho
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const _hb = new THREE.Box3(); function heightTo(ch, m) { ch.root.updateMatrixWorld(true); _hb.makeEmpty(); ch.root.traverseVisible(o => { if (o.isMesh && o !== ch.blob) _hb.expandByObject(o, false); }); const t = _hb.max.y - ch.root.position.y; ch.root.scale.multiplyScalar(m * M2U / t); return ch; }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const drawHUD = () => {}; const updFlags = () => {};
const norm_ = w => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
// tiempo de inicio de la n-ésima palabra que empieza por `w` (desde el segundo `after`)
const wt = (w, n = 1, after = 0) => { const q = norm_(w); let k = 0; for (const x of WORDS) { if (x[0] < after - .01) continue; if (norm_(x[2]).startsWith(q)) { k++; if (k === n) return +(x[0] - .02).toFixed(3); } } throw new Error('wt: ' + w + ' ' + n); };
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
const KEY = /^(Stadt|stehen|Nie|Walze|Stein|Berge|flacher|Papier|Tag|Nacht|joggt|joggst|Laufen|schlafen|Betten|Räder|Rädern|Nachbarn|Hochzeiten|Tante|Brautstrauß|Schule|Wände|Lehrerin|Schilder|blinzelt|Achter-Einmaleins|Oma|Ziege|Apfel|Angel|Bäume|wachsen|Reichen|Porsche|Cabrio|zehn|Kaffee|verdient|Paul|Langsamste|Staub|Nacken|Frage|schiebt|verboten|rückwärts|Nachts|kletterte|Boden|Teppich|Schichten|Häuser|Gärten|Gartenbänke|Dörfer|zogen|schneller|schrie|lachten|Seite|allein|gleichzeitig|Morgen|Sonne|Drei|Zwei|Eins|Lotta|langsamer|zwölf|dreihundert|TikTok|vierzig|Millionen|Fernsehen|Nachrichten|Dorf|halbe|still|nichts|Vögel|Schritt|zurück|Haus|weinen|Name|geboren|Straße|Baum|riesig|Bett|Apfelbaum|vergisst|warum)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; let HUD = null; const FX2D = [];
// ===== ayudas de WALZE =====
// carteles de prohibición del pueblo (redondos, borde rojo) en un poste
const verbot = (t1, t2, icon) => P_((() => { const g = new THREE.Group(); cyl(.25, .25, 9, mat(0x8a8e96, { metalness: .7, roughness: .3 }), 8, g, 0, 4.5, 0);
  const s = textPlane(6, 6, 600, 600, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 6, 0, 7); c.fill(); c.lineWidth = 46; c.strokeStyle = '#d8101a'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 30, 0, 7); c.stroke();
    c.save(); c.translate(w / 2, h * .42); c.fillStyle = '#1a1a1a'; if (icon === 'stand') { c.beginPath(); c.arc(0, -90, 34, 0, 7); c.fill(); c.fillRect(-30, -52, 60, 110); c.fillRect(-30, 58, 24, 90); c.fillRect(6, 58, 24, 90); }
    else { c.lineWidth = 34; c.strokeStyle = '#1a1a1a'; c.beginPath(); c.moveTo(110, 0); c.lineTo(-90, 0); c.stroke(); c.beginPath(); c.moveTo(-130, 0); c.lineTo(-50, -60); c.lineTo(-50, 60); c.closePath(); c.fill(); } c.restore();
    c.strokeStyle = '#d8101a'; c.lineWidth = 40; c.beginPath(); c.moveTo(w * .2, h * .2); c.lineTo(w * .8, h * .66); c.stroke();
    c.fillStyle = '#1a1a1a'; c.font = `700 62px ${FONT}`; c.textAlign = 'center'; c.fillText(t1, w / 2, h * .78); c.font = `700 46px ${FONT}`; c.fillText(t2, w / 2, h * .86); });
  s.position.set(0, 9.5, .3); g.add(s); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; })());
const SCHILD_STEH = verbot('STEHEN', 'VERBOTEN!', 'stand'), SCHILD_RUECK = verbot('RÜCKWÄRTS', 'VERBOTEN!', 'back');
// el valle: modo de luz, Walze en zW (rodando con el tiempo si v), polvo y piedras en el contacto
function valle(L, o = {}) { use('TAL'); ({ day, grau, dusk, dawn, night: () => night(o.fill ?? 40) })[o.m ?? 'day'](o.mo ?? {}); const v = o.v ?? 7; const zW = (o.zW ?? -60) + v * L.lt;
  WALZE.set(zW, o.ang); if (o.staub !== false) staub(L, o.sx ?? 0, zW, o.n ?? 30, o.spread ?? 70, o.ss ?? 1); if (o.steine) steine(L, o.sx ?? 0, zW, o.steine, o.spread ?? 50); return zW; }
// corredor que va a +z por el camino; el plano sigue al grupo con la cámara (camF = posición relativa)
const fwd = (L, z0, v = 7) => z0 + v * L.lt;
// cama con ruedas avanzando a +z con alguien dormido y un vecino empujando por detrás
function bettZug(L, b, x, z, ry = 0, o = {}) { const B = BETT[b]; const v = o.v ?? 7, zz = z + v * L.lt; show(B, x, 0, zz, ry + PI); B.wheels.forEach(w => w.rotation.x = -L.T * v / 1.1);
  if (o.lamp) B.lamp.material.emissiveIntensity = 1.6;
  if (o.sleeper) { const c = o.sleeper, s = c.spec.scale || 1; lie(c, x, 3.55, zz + 3.2 - 5.4 * s, ry + PI, L, { aLx: .1, aRx: .1 }); if (o.awake) cara(c, L.T, { expr: o.awake }); else sleepF(c, L.T); }
  if (o.pusher) { const c = o.pusher; put(c, x, Math.abs(Math.sin(L.T * 11 + (o.i ?? 0))) * .2, zz - 7.6, ry); actuar(c, 0, [[0, { ...runK(L.T, o.i ?? 0), aLx: 1.45, aRx: 1.45, aLe: .25, aRe: .25, aLz: -.1, aRz: -.1, lean: .38 }]], { T: L.T }); cara(c, L.T + (o.i ?? 0), { expr: o.pexpr ?? 'tired' }); }
  return zz; }
// casa sobre ruedas tirada por dos caballos, avanzando a +z
function zugHaus(L, i, x, z, v = 7, ry = 0) { const zz = z + v * L.lt, R = RHAUS[i]; show(R, x, 0, zz, ry); R.wheels.forEach(w => w.rotation.x = L.T * v / 2.4); for (const s of [-1, 1]) { const P = PFERD[(i * 2 + (s > 0 ? 1 : 0)) % PFERD.length]; show(P, x + s * 2.4, 0, zz + 15, ry); trab(P, L.T + s * .2 + i); } return zz; }
// jinete sentado en un animal (cabra o caballo): silla a la altura seat
function reiten(c, A, x, z, ry, L, seat, pose = {}) { show(A, x, 0, z, ry); trab(A, L.T, A === ZIEGE ? 1.3 : 1); const y = (A.body.position.y - A.bodyY) || 0; sit(c, x, seat + y, z - .2, ry, L, { lLz: .5, lRz: .5, lLx: 1.1, lRx: 1.1, lLk: 1.2, lRk: 1.2, ...pose }); return c; }
// el Porsche avanzando despacio con los ricos dentro (conduce él, ella con el café)
function porsche(L, x, z, ry = 0, v = 2.8, o = {}) { const zz = z + v * L.lt; show(PORSCHE, x, 0, zz, ry); PORSCHE.wheels.forEach(w => w.rotation.x = L.T * v / 1.05);
  sit(reich, x - 1.05 * Math.cos(ry), 2.6, zz - .6, ry, L, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, ...(o.p1 || {}) }); cara(reich, L.T, { expr: o.e1 ?? 'smug' });
  sit(reiche, x + 1.05 * Math.cos(ry), 2.6, zz - .6, ry, L, { aRx: 1.5, aRe: 1.7, aRz: -.2, ...(o.p2 || {}) }); cara(reiche, L.T + .5, { expr: o.e2 ?? 'smug' });
  if (o.cup !== false) { inHand(TASSE[1], reiche, 'R', [0, -.2, 0], 1); } return zz; }
// objeto en la mano (R/L) de un personaje (se coloca después de posar al personaje)
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); }); return o; };
// barra de velocidad 2D (km/h) arriba
function tacho(v, k, y = H * .17) { badge('num', v + ' KM/H', W / 2, y, k); }
// Walze rodando atrás de unos corredores, vista lateral (para planos de escala)
const WZ = -60;
const smoothstep01 = k => k * k * (3 - 2 * k);
// pétalos que caen revoloteando alrededor de c
function petals(L, c, n = 30) { PETALS.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 11 + 2), per = 2 + r() * 1.5, t = (L.T + r() * per) % per; p.visible = true;
  p.position.set(c.x + (r() - .5) * 18 + Math.sin(L.T * 2 + i) * 1.2, c.y + 6 - t * 4, c.z + (r() - .5) * 18); p.rotation.set(L.T * 3 + i, L.T * 2 + i * .7, 0); }); }
// ===== A: gancho y cómo vive el pueblo (0 – 46,8 s) =====
// 1 «In dieser Stadt darfst du nie stehen bleiben.» golpe de zoom: la ciudad entera trotando por el valle (casas sobre ruedas tiradas por caballos, gente),
//   la Walze de piedra detrás tapando medio cielo, polvo; el cartel STEHEN VERBOTEN a un lado del camino
shot(0, 'Z', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 34, spread: 120, steine: 14, mo: { fog: .0007 } }); zugHaus(L, 0, -9, 40); zugHaus(L, 1, 10, 70); pueblo(L, 0, 120, 34, 30, 120, { seed: 3 });
  show(SCHILD_STEH, 19, 0, 150 + 7 * L.lt, -.4); cm([4, 10, 250, 0, 90, 0, 56], [3, 9, 236, 0, 96, 0, 54], L.k, easeOut); sh(V(0, 0, 140), 120); }, [[.02, 'deep_rumble', .9], [.1, 'crowd_run', .6], [.3, 'horse_trot', .5]]);
// 2 «bleiben.» corredores en primer plano pasando a cámara (Lotta y los niños), polvo detrás
shot(1.2, 'W', null, L => { valle(L, { m: 'grau', zW: 0, n: 20 }); jog(lotta, L, -1.5, 90, 0, 7, 0, 'worried'); jog(KIDS[0], L, 3, 86, -.05, 7, 2, 'neutral'); jog(KIDS[1], L, -5, 84, .05, 7, 4, 'worried'); pueblo(L, 0, 70, 18, 24, 30, { seed: 9, from: 2 });
  cm([3, 4, 112, 0, 4.5, 90, 40], [2, 4, 117, 0, 4.5, 96, 38], L.k); sh(V(0, 0, 90), 40); }, [[.05, 'footsteps_run', .8]]);
// 3 «Nie.» golpe al cartel: STEHEN VERBOTEN, la gente pasa trotando delante
shot(1.93, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -10, n: 16 }); show(SCHILD_STEH, 0, 0, 100, 0); pueblo(L, 0, 92, 10, 20, 14, { seed: 4 });
  cm([0, 9.5, 114, 0, 9.4, 100, 40], [0, 9.5, 112, 0, 9.4, 100, 38], L.k); sh(V(0, 0, 100), 30); }, [[.0, 'sign_slam', .8]]);
// 4 «Denn hinter uns rollt eine Walze aus Stein,» a ras del suelo entre los pies que corren, mirando atrás y arriba: la Walze rodando
shot(2.34, 'R', null, L => { const zW = valle(L, { m: 'grau', zW: -20, n: 30, spread: 60, steine: 16 }); pueblo(L, 0, 50, 24, 22, 40, { seed: 11 });
  cm([2, 1.2, 66, 0, 70, -20, 62], [2, 1.4, 70, 0, 110, -20, 62], L.k); sh(V(0, 0, 40), 60); }, [[.05, 'deep_rumble', 1], [.4, 'rocks_fall', .6]]);
// 5 «höher als die Berge.» plano aéreo lateral: la Walze más alta que las montañas del valle
shot(3.4, 'F', null, L => { valle(L, { m: 'day', zW: -40, n: 24, spread: 400, ss: 3 }); pueblo(L, 0, 60, 30, 26, 120, { seed: 6 });
  cm([900, 90, 520, 0, 140, -120, 46], [860, 100, 500, 0, 150, -120, 46], L.k); sh(V(0, 0, 0), 300); badge('big', 'HÖHER ALS DIE BERGE', W / 2, H * .17, clamp((L.lt - .6) / .3)); }, [[.1, 'wind_strong', .6], [.6, 'deep_rumble', .7]]);
// 6 «Alles, was sie berührt,» la Walze llega a un cobertizo y su valla
shot(4.94, 'S', null, L => { TAL.squash.visible = true; const zW = valle(L, { m: 'day', zW: -42, v: 9, n: 24, spread: 60, steine: 10 }); TAL.squash.position.z = -26 + 0;
  cm([60, 14, 40, -20, 10, -10, 50], [56, 14, 38, -20, 12, -14, 48], L.k); sh(V(-20, 0, 0), 60); }, [[.2, 'wood_creak', .8], [.6, 'rocks_fall', .6]]);
// 7 «wird flacher als ein Blatt Papier.» el cobertizo aplastado bajo la Walze, queda fino como papel; badge PAPIER
shot(5.96, 'C', null, L => { TAL.squash.visible = true; TAL.squash.position.z = -26; const k = easeIn(clamp(L.lt / .45)); TAL.squash.scale.set(1, lerp(1, .02, k), 1); const zW = valle(L, { m: 'day', zW: -40, v: 6, n: 30, spread: 60 });
  cm([70, 4, 30, -24, 3, -20, 46], [66, 4, 28, -24, 3, -20, 44], L.k); sh(V(-24, 0, -10), 60); badge('red', 'FLACH WIE PAPIER', W / 2, H * .62, clamp((L.lt - .5) / .3)); }, [[.05, 'crash_wood', 1], [.4, 'paper_slap', .9]]);
// 8 «Und sie rollt Tag und Nacht,» lapso: el cielo pasa de día a noche detrás de la Walze, el pueblo sigue corriendo
shot(7.35, 'I', null, L => { const nk = smoothstep01(L.k); if (nk < .5) valle(L, { m: 'day', zW: -30, n: 20 }); else valle(L, { m: 'night', zW: -30, n: 12, fill: 30 }); pueblo(L, 0, 60, 26, 24, 60, { seed: 13 });
  if (nk >= .5) BETT.slice(0, 3).forEach((b, i) => bettZug(L, i, (i - 1) * 8, 40 + i * 10, 0, { lamp: true }));
  cm([-120, 30, 220, 0, 80, -20, 54], [-110, 30, 210, 0, 86, -20, 54], L.k); sh(V(0, 0, 60), 120); badge('tag', nk < .5 ? 'TAG' : 'NACHT', W / 2, H * .17, 1); }, [[.1, 'clock_fast', .7], [.5, 'night_crickets', .6]]);
// 9 «genau so schnell wie jemand, der joggt.» travelling lateral: Bernd trota y la Walze detrás a su mismo ritmo
shot(8.47, 'W', null, L => { const zW = valle(L, { m: 'day', zW: -50, n: 26 }); const z = jog(bernd, L, 6, 40, 0, 7, 0, 'neutral').root.position.z; pueblo(L, -6, 50, 10, 10, 30, { seed: 21 });
  cm([46, 8, z - 6, 6, 10, z - 14, 48], [46, 8, z, 6, 10, z - 8, 48], L.k); sh(V(6, 0, z), 50); tacho(7, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.5, 'deep_rumble', .5]]);
// 10 «Solange du joggst, holt sie dich nicht ein.» Lotta trota tranquila, la Walze no se acerca: ✓
shot(10.12, 'Z', null, L => { valle(L, { m: 'day', zW: -40, n: 22 }); const z = jog(lotta, L, 0, 60, 0, 7, 0, 'happy').root.position.z; grin(lotta, L.T);
  cm([5, 5, z + 16, 0, 5, z, 40], [4, 5, z + 14, 0, 5, z, 38], L.k); sh(V(0, 0, z), 40); badge('green', '✓ SICHER', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'ding_good', .6], [.5, 'footsteps_run', .6]]);
// 11 «Aber wenn du stehen bleibst …» zoom lento: un corredor se para a mirar el móvil; la sombra de la Walze le cae encima
shot(11.8, 'F', 'slow', L => { const c = RUN[7]; valle(L, { m: 'grau', zW: -40 + 0, v: 7, n: 26, steine: 10 }); put(c, 0, 0, 30, PI * .9); actuar(c, 0, [[0, GEST.phone_look]], { T: L.T }); cara(c, L.T, { expr: 'neutral' }); inHand(HANDY, c, 'R', [0, .1, .25], .8); HANDY.S.draw(.1, L.T);
  pueblo(L, 0, 70, 12, 22, 30, { seed: 17 }); cm([14, 6, 62, 0, 30, 0, 56], [6, 5, 48, 0, 6, 28, 44], L.k, easeIn); sh(V(0, 0, 30), 60); }, [[.1, 'heartbeat', .6]]);
// 12 «dann schon.» golpe: la Walze pasa por donde estaba; nube de polvo y su gorra cae plana
shot(13.04, 'C', 'punch', L => { valle(L, { m: 'grau', zW: 28, v: 3, n: 36, spread: 50, ss: 1.4, steine: 14 }); show(SPRUNG, 0, -40, 0);
  cm([30, 6, 80, 0, 14, 30, 54], [32, 6, 82, 0, 16, 30, 54], L.k); sh(V(0, 0, 40), 60); }, [[0, 'impact_big', 1], [.1, 'rocks_fall', .8], [.3, 'dust_puff', .7]]);
// 13 «Deshalb machen wir hier alles im Laufen.» un panadero trota con una bandeja de Brezeln y una señora lee el periódico corriendo
shot(13.54, 'W', null, L => { valle(L, { m: 'day', zW: -80, n: 10 }); pueblo(L, 0, 40, 16, 22, 50, { seed: 23 }); jog(tante, L, -3, 44, 0, 7, 1, 'happy'); jog(mirko, L, 3, 42, 0, 7, 3, 'happy');
  cm([-14, 6, 64, 0, 4, 46, 46], [-12, 6, 68, 0, 4, 50, 44], L.k); sh(V(0, 0, 48), 50); }, [[.1, 'footsteps_run', .7], [.5, 'crowd_murmur', .4]]);
// 14 «Sogar schlafen.» una cama con ruedas: el vecino la empuja, en la cama ronca un señor
shot(15.17, 'R', null, L => { valle(L, { m: 'day', zW: -80, n: 10 }); bettZug(L, 0, 0, 40, 0, { sleeper: bernd, pusher: RUN[3] }); pueblo(L, 0, 70, 10, 22, 30, { seed: 31 });
  cm([16, 9, 72, 0, 3, 46, 44], [14, 9, 74, 0, 3, 48, 42], L.k); sh(V(0, 0, 50), 40); badge('bubble', 'Zzz', W * .62, H * .3, clamp((L.lt - .2) / .3)); }, [[.1, 'snore', .8], [.5, 'bed_creak', .5]]);
// 15 «Unsere Betten haben Räder,» primer plano a ras del suelo de las ruedas girando, el polvo saltando
shot(16.08, 'S', null, L => { valle(L, { m: 'day', zW: -120, n: 6 }); const zz = bettZug(L, 1, 0, 30, 0, { sleeper: RUN[9] }); cm([7, 1.4, zz + 2, 2.5, 1.2, zz - 4, 40], [7, 1.4, zz + 6, 2.5, 1.2, zz, 38], L.k); sh(V(0, 0, zz), 20); }, [[.05, 'wheel_roll', .8], [.4, 'gravel', .5]]);
// 16 «und die Nachbarn schieben sie abwechselnd.» dos vecinos se cambian el sitio en el asa
shot(17.2, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const zz = bettZug(L, 2, 0, 30, 0, { sleeper: RUN[11], pusher: L.k < .5 ? RUN[4] : RUN[5], i: 1 }); const o = L.k < .5 ? RUN[5] : RUN[4]; jog(o, L, 4.5, 30 - 9.5, 0, 7, 3, 'happy'); actuar(o, 0, [[0, { ...runK(L.T, 3), aRx: 2.2, aRz: .3 }]], { T: L.T });
  cm([-20, 10, zz + 8, 0, 3, zz - 4, 46], [-18, 10, zz + 10, 0, 3, zz - 3, 44], L.k); sh(V(0, 0, zz), 30); badge('tag', 'SCHICHTWECHSEL', W / 2, H * .17, clamp((L.lt - .5) / .3)); }, [[.4, 'clap_solo', .6], [.5, 'bed_creak', .5]]);
// 17 «Heute schiebst du,» Paul empuja la cama de Bernd (pesadísimo), sudando
shot(18.78, 'C', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: bernd, pusher: paul, pexpr: 'tired' }); sweat(paul, L.T);
  cm([8, 6, zz + 2, 0, 4, zz - 7, 42], [7, 6, zz + 3, 0, 4, zz - 6, 40], L.k); sh(V(0, 0, zz), 30); badge('tag', 'HEUTE', W / 2, H * .17, clamp((L.lt - .1) / .3)); }, [[.1, 'grunt', .7], [.5, 'snore', .6]]);
// 18 «morgen wirst du geschoben.» Paul dormido y feliz en la cama; ahora empuja Bernd
shot(19.61, 'I', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: paul, pusher: bernd, pexpr: 'tired' }); sweat(bernd, L.T);
  cm([-7, 8, zz + 6, 0, 3, zz - 2, 42], [-6, 8, zz + 7, 0, 3, zz - 1, 40], L.k); sh(V(0, 0, zz), 30); badge('tag', 'MORGEN', W / 2, H * .17, clamp((L.lt - .1) / .3)); }, [[.1, 'snore_kid', .6], [.5, 'grunt', .5]]);
// 19 «Sogar Hochzeiten feiern wir im Laufen.» la boda trotando bajo el arco de flores sobre ruedas, pétalos al aire
shot(20.62, 'F', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const z = 50 + 7 * L.lt; show(BOGEN, 0, 0, z - 1); jog(tante, L, -2.2, 50, 0, 7, 0, 'happy'); jog(mirko, L, 2.2, 50, 0, 7, 2, 'happy'); laughF(tante, L.T); grin(mirko, L.T);
  pueblo(L, 0, 34, 14, 22, 20, { seed: 41, expr: 'happy' }); petals(L, V(0, 9, z), 40); cm([0, 6, z + 24, 0, 6, z, 46], [0, 6, z + 20, 0, 6, z, 44], L.k); sh(V(0, 0, z), 40); }, [[.05, 'wedding_bells', .8], [.4, 'crowd_cheer', .5]]);
// 20 «Als meine Tante geheiratet hat,» la tía, novia radiante, trotando con el ramo en la mano
shot(22.18, 'W', null, L => { valle(L, { m: 'day', zW: -100, n: 6 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; laughF(tante, L.T); actuar(tante, 0, [[0, { ...runK(L.T, 0, .7), aRx: 1.4, aRe: 1.2 }]], { T: L.T }); inHand(STRAUSS, tante, 'R', [0, .1, .2], 1.2);
  onBody(tante, 12, .2, .1, 40, L.k, 10); sh(V(0, 0, z), 30); }, [[.2, 'footsteps_run', .6], [.5, 'sparkle', .5]]);
// 21 «warf sie den Brautstrauß nach hinten.» lanza el ramo por encima del hombro: vuela hacia atrás
shot(23.46, 'S', null, L => { valle(L, { m: 'day', zW: -60, n: 12 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; const t = clamp(L.lt / .35);
  actuar(tante, 0, [[0, { ...runK(L.T, 0, .6), aRx: lerp(1.4, 3.1, easeOut(t)), aRe: .3, headX: .2 }]], { T: L.T }); grin(tante, L.T);
  const u = Math.max(0, L.lt - .3); show(STRAUSS, 0, 7 + u * 14 - u * u * 9, z - 1 - u * 22, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  cm([12, 5, z + 6, 0, 8, z - 8, 50], [12, 6, z + 4, 0, 9, z - 14, 50], L.k); sh(V(0, 0, z - 8), 40); }, [[.25, 'whoosh_soft', .8], [.3, 'crowd_ooh', .5]]);
// 22 «Gefangen hat ihn …» los invitados saltan con los brazos arriba… y el ramo les pasa por encima
shot(24.67, 'R', null, L => { valle(L, { m: 'day', zW: -40, n: 14 }); for (let i = 0; i < 5; i++) { const c = RUN[12 + i]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, -8 + i * 4, j * 1.2, 20 + (i % 2) * 3, PI); actuar(c, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  const u = .9 + L.lt; show(STRAUSS, 0, 16 - L.lt * 6, 18 - L.lt * 16, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  cm([0, 4, 38, 0, 9, 10, 52], [0, 4, 36, 0, 8, 6, 52], L.k); sh(V(0, 0, 20), 40); }, [[.1, 'crowd_ooh', .7], [.5, 'whoosh_down', .5]]);
// 23 «die Walze.» golpe: el ramo cae sobre la Walze y se lo traga la roca; pétalos
shot(25.3, 'C', 'punch', L => { const zW = valle(L, { m: 'day', zW: -10, v: 7, n: 20 }); const y = Math.max(.5, 10 - L.lt * 18); show(STRAUSS, 0, y, zW + 2, 0, 1.4); STRAUSS.rotation.x = L.lt * 4; petals(L, V(0, 2, zW + 4), 30);
  cm([10, 3, zW + 18, 0, 6, zW, 46], [9, 3, zW + 17, 0, 6, zW, 44], L.k); sh(V(0, 0, zW + 5), 30); }, [[0, 'impact', .8], [.2, 'crunch', .7]]);
// 24 «Die Schule hat keine Wände.» niños con mochilas trotando en grupo; la maestra delante con la brocha
shot(26.13, 'Z', null, L => { valle(L, { m: 'day', zW: -120, n: 8 }); for (let i = 0; i < 8; i++) jog(KIDS[i], L, -6 + (i % 4) * 4, 40 - Math.floor(i / 4) * 5, 0, 7, i * 1.3, 'neutral'); jog(lehrerin, L, 0, 50, 0, 7, 2, 'happy');
  cm([0, 14, 86, 0, 3, 46, 50], [0, 13, 82, 0, 3, 48, 48], L.k); sh(V(0, 0, 44), 40); badge('big', 'SCHULE', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'kids_chatter', .7], [.4, 'school_bell', .6]]);
// 25 «Die Lehrerin schreibt den Unterricht» la maestra adelantada clava un letrero y escribe 8 × 7 = 56
shot(27.36, 'W', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); show(SCHILD[0], 0, 0, 60, 0); put(lehrerin, 2.6, 0, 62.5, PI * .8); actuar(lehrerin, L.lt, [[0, { aRx: 2.2, aRe: .6, aRz: -.2 }], [.3, { aRx: 2.0, aRe: .9, aRz: .1 }], [.6, { aRx: 2.2, aRe: .6, aRz: -.2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'determined' });
  cm([-7, 6, 74, 0, 5, 60, 44], [-6, 6, 72, 0, 5, 60, 42], L.k); sh(V(0, 0, 60), 30); }, [[.1, 'chalk', .8], [.6, 'chalk', .7]]);
// 26 «auf Schilder am Straßenrand.» fila de letreros en el borde del camino; los niños los leen al pasar
shot(28.6, 'F', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); SCHILD.forEach((s, i) => show(s, 19, 0, 30 + i * 22, -.5)); for (let i = 0; i < 6; i++) { const c = jog(KIDS[i], L, 4 + (i % 3) * 3, 20 + i * 6, 0, 7, i, 'neutral'); c.head.rotation.y = .6; }
  cm([-4, 8, 20, 18, 6, 80, 46], [-4, 8, 30, 18, 6, 90, 46], L.k); sh(V(10, 0, 60), 50); }, [[.1, 'kids_chatter', .6], [.5, 'footsteps_run', .5]]);
// 27 «Wer blinzelt,» primer plano de un niño que parpadea
shot(29.73, 'C', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); const c = KIDS[2]; jog(c, L, 0, 40, 0, 7, 0, 'neutral'); cara(c, L.T, { eyes: L.lt > .2 && L.lt < .5 ? 'closed' : 'normal', mouth: 'flat', noBlink: true }); onFace(c, 4.5, 0, 0, 36, L.k, 4); sh(V(0, 0, 44), 20); }, [[.25, 'blink', .9]]);
// 28 «verpasst das Achter-Einmaleins.» el letrero ya quedó atrás; el niño mira confuso: ?
shot(30.39, 'I', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); const c = KIDS[2]; const z = jog(c, L, 0, 40, 0, 7, 0, 'confused').root.position.z; c.head.rotation.y = 2.2; show(SCHILD[0], 14, 0, 26, -.3);
  cm([8, 5, z + 10, 6, 5, z - 6, 46], [8, 5, z + 12, 6, 5, z - 4, 46], L.k); sh(V(6, 0, z), 30); badge('q', '?', W * .62, H * .28, clamp((L.lt - .2) / .3)); }, [[.2, 'confused', .7]]);
// 29 «Meine Oma kann nicht mehr joggen.» la Oma trota agotada, sudando, con su sombrero de paja
shot(31.61, 'S', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const z = jog(oma, L, 0, 40, 0, 5, 0, 'tired', .5).root.position.z; sweat(oma, L.T); onBody(oma, 13, -.3, .1, 40, L.k, 11); sh(V(0, 0, z), 30); }, [[.1, 'breath_heavy', .7], [.5, 'cough', .4]]);
// 30 «Deshalb reitet sie auf einer Ziege,» la Oma sobre su cabra trotando, feliz
shot(32.86, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5, { aLx: .6, aRx: .6, aLe: .9, aRe: .9 }); grin(oma, L.T);
  cm([12, 6, z + 14, 0, 4, z, 44], [10, 6, z + 13, 0, 4, z, 42], L.k); sh(V(0, 0, z), 30); }, [[.05, 'goat', .8], [.4, 'hooves', .6]]);
// 31 «und vor deren Nase hängt ein Apfel an einer Angel.» primer plano de la cabra persiguiendo la manzana que cuelga de la caña
shot(34.41, 'W', null, L => { valle(L, { m: 'day', zW: -100, staub: false }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5); grin(oma, L.T); ZIEGE.apple.rotation.z = Math.sin(L.T * 4) * .3; ZIEGE.head.rotation.x = Math.sin(L.T * 7) * .12;
  cm([5, 6.5, z + 9, 0, 5.4, z + 4, 40], [4, 6.2, z + 10, 0, 5.4, z + 4.5, 38], L.k); sh(V(0, 0, z), 20); }, [[.1, 'goat', .6], [.4, 'chew', .6]]);
// 32 «Und niemand pflanzt Bäume.» un señor mira su arbolito en maceta… y lo deja en el camino
shot(36.36, 'R', null, L => { valle(L, { m: 'day', zW: -60, n: 10 }); const c = RUN[18]; const z = jog(c, L, 0, 30, 0, 6, 0, 'sad', .6).root.position.z; actuar(c, 0, [[0, { ...runK(L.T, 0, .5), aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); inHand(APFEL, c, 'R', [-.6, -.4, .4], .35);
  cm([8, 5, z + 10, 0, 4, z, 42], [7, 5, z + 9, 0, 4, z, 40], L.k); sh(V(0, 0, z), 30); }, [[.2, 'sigh', .6]]);
// 33 «Wozu auch?» se encoge de hombros
shot(37.48, 'C', null, L => { valle(L, { m: 'day', zW: -60, n: 10 }); const c = RUN[18]; const z = jog(c, L, 0, 38, 0, 6, 0, 'sad', .5).root.position.z; actuar(c, 0, [[0, { ...runK(L.T, 0, .4), ...GEST.shrug }]], { T: L.T }); onFace(c, 5, 0, 0, 38, L.k, 4.5); sh(V(0, 0, z), 20); }, [[.1, 'hmm', .6]]);
// 34 «Du siehst sie ja nie wachsen.» el arbolito queda en el camino y la Walze se lo traga
shot(38.1, 'F', null, L => { const zW = valle(L, { m: 'day', zW: 6, v: 7, n: 26, spread: 40 }); show(APFEL, 0, 0, 20, 0, .4 * (1 - clamp((zW - 18) / 3)));
  cm([16, 3, 40, 0, 4, 18, 44], [15, 3, 39, 0, 6, 16, 44], L.k); sh(V(0, 0, 20), 40); }, [[.4, 'crunch', .7], [.5, 'rocks_fall', .5]]);
// 35 «Die Reichen fahren ganz vorne,» plano aéreo muy adelante: el Porsche rojo encabeza la fila, lejísimos de la Walze
shot(39.21, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); pueblo(L, 0, 300, 20, 24, 120, { seed: 51, v: 7 });
  cm([30, 70, z + 70, 0, 0, z - 30, 50], [26, 60, z + 60, 0, 0, z - 20, 50], L.k); sh(V(0, 0, z), 60); badge('gold', 'DIE REICHEN', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .6], [.4, 'birds', .5]]);
// 36 «in einem Porsche Cabrio,» contrapicado del descapotable rojo, llantas brillando
shot(40.55, 'Z', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); cm([-7, 1.6, z + 11, 0, 2.4, z, 46], [-5, 1.6, z + 12, 0, 2.6, z, 44], L.k); sh(V(0, 0, z), 30); }, [[.1, 'engine_rev', .6], [.5, 'sparkle', .6]]);
// 37 «mit zehn Kilometern pro Stunde.» travelling lateral lento: 10 KM/H
shot(41.7, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); cm([22, 5, z - 2, 0, 3, z, 42], [22, 5, z + 2, 0, 3, z + 1, 42], L.k); sh(V(0, 0, z), 30); tacho(10, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .5], [.4, 'ding', .5]]);
// 38 «Wer will denn bitte keinen Porsche?» Herr Goldmann sonríe al volante, destello en las gafas
shot(43.2, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'happy' }); grin(reich, L.T); onFace(reich, 4.6, -.2, -.6, 38, L.k, 4.2); sh(V(0, 0, z), 20); }, [[.2, 'sparkle', .8], [.5, 'chuckle_m', .5]]);
// 39 «Sie trinken Kaffee und sagen,» Frau Goldmann toma café con el meñique levantado
shot(44.51, 'I', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { p2: { aRx: 1.9 + Math.sin(L.T * 2) * .1, aRe: 2.0, headX: -.2 } }); onFace(reiche, 4.8, -.2, .6, 38, L.k, 4.3); sh(V(0, 0, z), 20); }, [[.2, 'sip', .8], [.6, 'cup_set', .5]]);
// 40 «das haben sie sich verdient.» los dos sonríen satisfechos, el pueblo sudando detrás: VERDIENT
shot(45.85, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'smug', e2: 'smug' }); pueblo(L, 0, z - 40, 12, 22, 30, { seed: 55, expr: 'tired' });
  cm([0, 7, z + 16, 0, 3, z - 4, 46], [0, 7, z + 15, 0, 3, z - 6, 44], L.k); sh(V(0, 0, z - 10), 40); badge('gold', 'VERDIENT', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'chuckle_m', .6], [.5, 'ding', .5]]);


// ---------- transiciones, sonidos, render ----------
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .45, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .9 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces(); for (const u of UPD) u(T); for (const u of UPD2) u(T); blink(T);
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
  if (GRAY) grade.uniforms.sat.value = GRAY;
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(.58, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25); SNOWF.update(T, ctr, 'nieve', SNOWK);
  if (BIRDS.update) BIRDS.update(T, camera.position.clone().addScaledVector(dir, 60).add(V(0, 25, 0)), (MODE === 'day') && BIRDSON ? 1 : 0);
  sun.castShadow = sun.intensity >= .45; sky.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0022 * clamp((26 - fd) / 14); bokeh.enabled = HQ && QS.get('dof') !== '0'; }
  composer.render(); BLUR = 0;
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
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  octx.restore(); octx.filter = 'none';
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }   // fundido a negro suave (momentos tristes)
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, paul, WALZE, TAL, STR, applyPose, hp, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
