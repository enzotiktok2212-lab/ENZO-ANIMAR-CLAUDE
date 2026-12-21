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
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.3 + r() * .4), y = h * (.3 + r() * .4), rr = w * (.18 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUSTM = Array.from({ length: 40 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xc8b8a0, transparent: true, opacity: .55, depthWrite: false })); s.userData.noAO = true; scene.add(s); return P_(s); });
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
function dawn(o = {}) { day({ env: 'dawn', ...o }); sun.color.setRGB(1, .7, .42); sun.intensity = 2.3; setSky([.3, .42, .74], [.94, .72, .6], [1, .78, .5]); hemi.color.setRGB(1, .86, .76); hemi.intensity = .9; scene.fog.color.setRGB(.98, .82, .66); scene.fog.density = .0007; rim.color.setRGB(1, .7, .4); rim.intensity = 2.2; renderer.toneMappingExposure = 1.0; SUNOFF = V(60, 90, -140); SUNDISK.visible = true; BIRDSON = 1; FILL.intensity = 30; FILL.color.setRGB(1, .85, .7); }
// noche: azul profundo con estrellas y luna, faroles en las camas
function night(fill = 40, o = {}) { MODE = 'night'; NUBEN.group.visible = false; SUNDISK.visible = false; renderer.toneMappingExposure = 1.08; setSky([.03, .05, .16], [.08, .12, .3], [.22, .24, .42]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 700, -1300); hemi.intensity = .55; hemi.color.setRGB(.5, .6, 1); hemi.groundColor.setRGB(.25, .26, .36); sun.intensity = .7; sun.color.setRGB(.66, .76, 1); rim.intensity = 1.8; rim.color.setRGB(1, .8, .56); SUNOFF = V(-95, 105, 85);
  scene.fog.color.setRGB(.12, .14, .28); scene.fog.density = .0008; bloom.strength = .32; bloom.threshold = .8; FILL.intensity = fill; FILL.color.setRGB(1, .86, .66); BIRDSON = 0; setEnv('night', .25); }
function inside(h = 1.0, fill = 50, env = 'room') { MODE = 'in'; NUBEN.group.visible = false; SUNDISK.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .95, .88); hemi.groundColor.setRGB(.55, .46, .4); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; setEnv(env, .5); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.head.rotation.set(0, 0, 0); c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; STR.g.visible = false; STR.H.forEach(h => h.scale.set(1, 1, 1)); STR.BAUM.scale.set(1, 1, 1); STR.BANK.forEach(b => b.scale.set(1, 1, 1));
  TAL.squash.scale.set(1, 1, 1); TAL.squash.visible = false; TAL.deco.visible = true; WALZE.scale.x = 1; SUNDISK.scale.set(380, 380, 1); TAL.bridge.scale.set(1, 1, 1); TAL.bridge.visible = false; WALZE.visible = true; WALZE.set(-200); BETT.forEach(b => b.lamp.material.emissiveIntensity = 0);
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
// polvo y piedras en el contacto de la Walze (z0 = línea de contacto, x0 = centro del trozo visible)
function staub(L, x0, z0, n = 30, spread = 60, s = 1) { DUSTM.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 7 + 3); const ph = (L.T * (.35 + r() * .3) + r()) % 1; d.visible = true;
  d.position.set(x0 + (r() - .5) * spread, 1 + ph * (8 + r() * 14) * s, z0 + 4 + ph * (6 + r() * 10)); const sc = (4 + ph * 12 + r() * 5) * s; d.scale.set(sc, sc, 1); d.material.opacity = .6 * (1 - ph); }); }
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
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const med = dist < 13; dist *= med ? 1.1 : 1.22; if (dist2 != null) dist2 *= med ? 1.1 : 1.22; if (!med) dy = Math.min(dy, 2.2) - .7; const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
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
function valle(L, o = {}) { use('TAL'); if (STR.g.visible) TAL.deco.visible = false; for (const t of ['map', 'normalMap', 'roughnessMap']) if (TAL.road.material[t]) TAL.road.material[t].offset.y = 0; ({ day, grau, dusk, dawn, night: () => night(o.fill ?? 40) })[o.m ?? 'day'](o.mo ?? {}); const v = o.v ?? 7; const zW = (o.zW ?? -60) + v * L.lt;
  WALZE.set(zW, o.ang); const zF = wSurf(zW, 3); if (o.staub !== false) staub(L, o.sx ?? 0, zF, o.n ?? 30, o.spread ?? 70, o.ss ?? 1); if (o.steine) steine(L, o.sx ?? 0, zF, o.steine, o.spread ?? 50); return zW; }
// corredor que va a +z por el camino; el plano sigue al grupo con la cámara (camF = posición relativa)
const fwd = (L, z0, v = 7) => z0 + v * L.lt;
// cama con ruedas avanzando a +z con alguien dormido y un vecino empujando por detrás
function bettZug(L, b, x, z, ry = 0, o = {}) { const B = BETT[b]; const v = o.v ?? 7, zz = z + v * L.lt; show(B, x, 0, zz, ry + PI); B.wheels.forEach(w => w.rotation.x = -L.T * v / 1.1);
  if (o.lamp) B.lamp.material.emissiveIntensity = 1.6;
  if (o.sleeper) { const c = o.sleeper, s = c.spec.scale || 1; lie(c, x, 3.9, zz + 3.0 - 5.4 * s, ry + PI, L, { aLx: .1, aRx: .1 }); if (o.awake) cara(c, L.T, { expr: o.awake }); else sleepF(c, L.T); }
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
// cámara en órbita alrededor de un centro que se mueve (centro al ~42 % de la altura: todo por encima del subtítulo)
// a = [dist, yaw, pitch, fov] inicio, b = fin; yaw 0 = cámara delante (+z) mirando atrás (hacia la Walze)
function ver(L, c, a, b = a, e = easeInOut) { const A = [a[0] * 1.12, a[1], a[2], a[3]], B = [b[0] * 1.12, b[1], b[2], b[3]]; const d = lerp(A[0], B[0], e(clamp(L.k))); const cc = c.clone(); cc.y -= d * .06; orb(L.k, cc, cc, A, B, e); }
// trozo de hierba que aparece al limpiar el polvo de encima de la Walze
const GRASP = P_((() => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), mat(0x4a9a2a, { roughness: 1 })); p.rotation.x = -PI / 2; p.position.y = .08; g.add(p); for (let i = 0; i < 18; i++) { const b = box(.12, .5 + (i % 3) * .2, .12, mat(0x3a8a24), 0, g, Math.cos(i * 2.4) * (i % 5) * .45, .3, Math.sin(i * 2.4) * (i % 5) * .45); } for (let i = 0; i < 5; i++) sphere(.18, mat([0xffd23f, 0xffffff, 0xff6aa0][i % 3]), g, Math.cos(i * 1.3) * 1.6, .35, Math.sin(i * 1.3) * 1.6, 6, 4); return g; })());
// punto de la superficie de la Walze (centro y=R, contacto zW) a la altura h por delante (+z)
const wSurf = (zW, h) => zW + Math.sqrt(Math.max(0, WALZE.R * WALZE.R - (WALZE.R - h) * (WALZE.R - h)));
// el suelo se desliza hacia la Walze (desplaza la textura del camino y la hierba)
function bodenZieht(L, k = 1) { for (const m of [TAL.road.material]) for (const t of ['map', 'normalMap', 'roughnessMap']) if (m[t]) m[t].offset.y = -L.T * .05 * k; }
// ===== A: gancho y cómo vive el pueblo (0 – 46,8 s) =====
// Regla de encuadre (usuario): lo que se dice se ve ENTERO (personas de cuerpo entero, objetos completos), centrado entre el 25 y el 62 % de la altura;
// nadie debajo del subtítulo (74 %). ver(L, centro, [dist, yaw, pitch, fov], …) deja el centro al ~42 %.
// 1 «In dieser Stadt darfst du nie stehen bleiben.» golpe de zoom: la ciudad trotando por el valle (casas sobre ruedas tiradas por caballos, gente),
//   la Walze de piedra detrás, el cartel STEHEN VERBOTEN a un lado
shot(0, 'Z', null, L => { valle(L, { m: 'grau', zW: -520, n: 34, spread: 160, steine: 14, mo: { fog: .0007 } }); const zc = 70 + 7 * L.lt; zugHaus(L, 0, -9, 40); zugHaus(L, 1, 10, 62); pueblo(L, 0, 96, 34, 30, 70, { seed: 3 });
  show(SCHILD_STEH, 21, 0, 112 + 7 * L.lt, -.5); ver(L, V(0, 8, zc + 20), [86, .2, .14, 54], [70, .12, .12, 52], easeOut); sh(V(0, 0, zc + 20), 90); }, [[.02, 'deep_rumble', .9], [.1, 'crowd_run', .6], [.3, 'horse_trot', .5]]);
// 2 «bleiben.» Lotta y dos niños trotando hacia cámara, de cuerpo entero; el pueblo detrás
shot(1.2, 'W', null, L => { valle(L, { m: 'grau', zW: -520, n: 20 }); const z = 70 + 7 * L.lt; jog(lotta, L, 0, 70, 0, 7, 0, 'worried'); jog(KIDS[0], L, 4, 66, -.05, 7, 2, 'neutral'); jog(KIDS[1], L, -4, 65, .05, 7, 4, 'worried'); pueblo(L, 0, 46, 18, 24, 24, { seed: 9, from: 2 });
  ver(L, V(0, 2.6, z - 2), [24, .25, .08, 42], [21, .15, .08, 42]); sh(V(0, 0, z), 40); }, [[.05, 'footsteps_run', .8]]);
// 3 «Nie.» golpe al cartel entero STEHEN VERBOTEN; la gente pasa trotando por los lados
shot(1.93, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -520, n: 16 }); show(SCHILD_STEH, 0, 0, 100, 0); pueblo(L, 0, 92, 8, 26, 10, { seed: 4 }); RUN.concat(KIDS).forEach(c => { if (c.root.visible && Math.abs(c.root.position.x) < 6) c.root.position.x += Math.sign(c.root.position.x || 1) * 7; });
  ver(L, V(0, 8, 100), [30, 0, .06, 42], [28, 0, .06, 42]); sh(V(0, 0, 100), 30); }, [[.0, 'sign_slam', .8]]);
// 4 «Denn hinter uns rollt eine Walze aus Stein,» el pueblo corre hacia cámara y detrás, enorme, rueda la Walze
shot(2.34, 'R', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 30, spread: 80, steine: 16 }); const zc = 40 + 7 * L.lt; pueblo(L, 0, 40, 24, 22, 34, { seed: 11 });
  ver(L, V(0, 8, zc), [44, .1, .02, 62], [38, .05, .06, 62]); sh(V(0, 0, zc), 60); }, [[.05, 'deep_rumble', 1], [.4, 'rocks_fall', .6]]);
// 5 «höher als die Berge.» plano aéreo lateral: la Walze entera, más alta que las montañas
shot(3.4, 'F', null, L => { valle(L, { m: 'day', zW: -40, n: 24, spread: 400, ss: 3 }); pueblo(L, 0, 60, 30, 26, 120, { seed: 6 });
  ver(L, V(0, 150, -40), [1150, 1.25, .08, 50], [1100, 1.2, .1, 50]); sh(V(0, 0, 0), 300); badge('big', 'HÖHER ALS DIE BERGE', W / 2, H * .15, clamp((L.lt - .5) / .3)); }, [[.1, 'wind_strong', .6], [.6, 'deep_rumble', .7]]);
// 6 «Alles, was sie berührt,» la Walze llega al cobertizo y a su valla (vista lateral, todo entero)
shot(4.94, 'S', null, L => { TAL.squash.visible = true; TAL.squash.position.z = 0; valle(L, { m: 'day', zW: -24, v: 5, n: 5, spread: 60, steine: 6 });
  ver(L, V(-22, 6, -2), [70, 1.15, .12, 50], [64, 1.1, .12, 50]); sh(V(-20, 0, 0), 60); }, [[.2, 'wood_creak', .8], [.6, 'rocks_fall', .6]]);
// 7 «wird flacher als ein Blatt Papier.» el cobertizo y la valla quedan finos como papel bajo la Walze
shot(5.96, 'C', null, L => { TAL.squash.visible = true; TAL.squash.position.z = 0; const k = easeIn(clamp(L.lt / .45)); TAL.squash.scale.set(1, lerp(1, .02, k), 1); valle(L, { m: 'day', zW: -18, v: 6, n: 6, spread: 60 });
  ver(L, V(-22, 5, 2), [60, 1.0, .14, 50], [56, .95, .14, 50]); sh(V(-22, 0, 0), 60); badge('red', 'FLACH WIE PAPIER', W / 2, H * .16, clamp((L.lt - .5) / .3)); }, [[.05, 'crash_wood', 1], [.4, 'paper_slap', .9]]);
// 8 «Und sie rollt Tag und Nacht,» lapso: el cielo pasa de día a noche, el pueblo sigue corriendo (las camas encienden sus faroles)
shot(7.35, 'I', null, L => { const nk = smoothstep01(L.k); const zc = 60 + 7 * L.lt; if (nk < .5) valle(L, { m: 'day', zW: -60, n: 20 }); else valle(L, { m: 'night', zW: -60, n: 12, fill: 30 }); pueblo(L, 0, 60, 26, 24, 50, { seed: 13 });
  if (nk >= .5) BETT.slice(0, 3).forEach((b, i) => bettZug(L, i, (i - 1) * 9, 40 + i * 12, 0, { lamp: true }));
  ver(L, V(0, 14, zc), [150, .45, .2, 52], [140, .4, .2, 52]); sh(V(0, 0, zc), 120); badge('tag', nk < .5 ? 'TAG' : 'NACHT', W / 2, H * .15, 1); }, [[.1, 'clock_fast', .7], [.5, 'night_crickets', .6]]);
// 9 «genau so schnell wie jemand, der joggt.» travelling lateral: Bernd trota de cuerpo entero y la Walze detrás a su mismo ritmo (7 km/h)
shot(8.47, 'W', null, L => { valle(L, { m: 'day', zW: -40, n: 26 }); const z = jog(bernd, L, 0, 40, 0, 7, 0, 'neutral').root.position.z;
  ver(L, V(0, 3.4, z), [16, .8, .06, 46], [15, .75, .06, 46]); sh(V(0, 0, z), 50); tacho(7, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.5, 'deep_rumble', .5]]);
// 10 «Solange du joggst, holt sie dich nicht ein.» Lotta trota tranquila; la Walze lejos detrás no se acerca: SICHER
shot(10.12, 'Z', null, L => { valle(L, { m: 'day', zW: -80, n: 22 }); jog(lotta, L, 0, 60, 0, 7, 0, 'happy'); grin(lotta, L.T); onBody(lotta, 17, .2, .08, 40, L.k, 15, .1, 2.4); sh(V(0, 0, 64), 40);
  badge('green', '✓ SICHER', W / 2, H * .16, clamp((L.lt - .3) / .3)); }, [[.2, 'ding_good', .6], [.5, 'footsteps_run', .6]]);
// 11 «Aber wenn du stehen bleibst …» zoom lento: un corredor se para a mirar el móvil; la Walze se le acerca por detrás
shot(11.8, 'F', 'slow', L => { const c = RUN[7]; valle(L, { m: 'grau', zW: -50, v: 9, n: 26, steine: 10 }); put(c, 0, 0, 30, .2); actuar(c, 0, [[0, GEST.phone_look]], { T: L.T }); cara(c, L.T, { expr: 'neutral' }); inHand(HANDY, c, 'R', [0, .3, .2], .8); HANDY.S.draw(.1, L.T);
  pueblo(L, 0, 70, 10, 24, 24, { seed: 17 }); ver(L, V(0, 5, 26), [40, .35, .1, 50], [22, .2, .06, 46], easeIn); sh(V(0, 0, 30), 50); }, [[.1, 'heartbeat', .6]]);
// 12 «dann schon.» golpe: la Walze pasa por donde estaba; una nube de polvo enorme
shot(13.04, 'C', 'punch', L => { valle(L, { m: 'grau', zW: 26, v: 4, n: 36, spread: 50, ss: 1.4, steine: 14 });
  ver(L, V(0, 22, 34), [110, .9, .12, 54], [104, .85, .12, 54]); sh(V(0, 0, 40), 60); }, [[0, 'impact_big', 1], [.1, 'rocks_fall', .8], [.3, 'dust_puff', .7]]);
// 13 «Deshalb machen wir hier alles im Laufen.» uno lee el periódico… no: uno mira el móvil, otro come, otra se peina, todos trotando
shot(13.54, 'W', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const z = 44 + 7 * L.lt; pueblo(L, 0, 36, 12, 24, 20, { seed: 23 });
  const a = jog(RUN[20], L, -3.5, 44, 0, 7, 1, 'neutral'); actuar(a, 0, [[0, { ...runK(L.T, 1, .5), ...GEST.phone_look }]], { T: L.T }); inHand(HANDY, a, 'R', [0, .3, .2], .8); HANDY.S.draw(.3, L.T);
  const b = jog(RUN[21], L, 3.5, 44, 0, 7, 3, 'happy'); actuar(b, 0, [[0, { ...runK(L.T, 3, .5), aRx: 2.2, aRe: 1.6, headX: .1 }]], { T: L.T }); inHand(TASSE[0], b, 'R', [0, .2, .2], 1);
  ver(L, V(0, 3.4, z - 3), [26, .3, .1, 44], [24, .2, .1, 44]); sh(V(0, 0, z), 40); }, [[.1, 'footsteps_run', .7], [.5, 'crowd_murmur', .4]]);
// 14 «Sogar schlafen.» una cama con ruedas entera: el vecino la empuja, en ella ronca Bernd
shot(15.17, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const zz = bettZug(L, 0, 0, 40, 0, { sleeper: bernd, pusher: RUN[3] }); pueblo(L, 0, 80, 10, 24, 24, { seed: 31 });
  ver(L, V(0, 3.2, zz - 3), [28, .9, .18, 46], [26, .8, .18, 46]); sh(V(0, 0, zz), 40); badge('bubble', 'Zzz', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'snore', .8], [.5, 'bed_creak', .5]]);
// 15 «Unsere Betten haben Räder,» la cama entera de lado, a la altura de las ruedas que giran
shot(16.08, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 6 }); const zz = bettZug(L, 1, 0, 30, 0, { sleeper: RUN[9] });
  ver(L, V(0, 3, zz - 1), [20, .75, .06, 50], [19, .7, .06, 50]); sh(V(0, 0, zz), 20); badge('gold', '4 RÄDER', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.05, 'wheel_roll', .8], [.4, 'gravel', .5]]);
// 16 «und die Nachbarn schieben sie abwechselnd.» dos vecinos se cambian el sitio en el asa (cama entera)
shot(17.2, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const sw = L.k < .5; const zz = bettZug(L, 2, 0, 30, 0, { sleeper: RUN[11], pusher: sw ? RUN[4] : RUN[5], i: 1 }); const o = sw ? RUN[5] : RUN[4]; jog(o, L, 4.5, 30 - 9, 0, 7, 3, 'happy'); actuar(o, 0, [[0, { ...runK(L.T, 3), aRx: 2.4, aRz: .3 }]], { T: L.T });
  ver(L, V(0, 3.2, zz - 4), [28, -.8, .16, 46], [26, -.7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'SCHICHTWECHSEL', W / 2, H * .16, clamp((L.lt - .5) / .3)); }, [[.4, 'clap_solo', .6], [.5, 'bed_creak', .5]]);
// 17 «Heute schiebst du,» Paul empuja la cama de Bernd (pesadísimo), sudando — los dos enteros
shot(18.78, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: bernd, pusher: paul, pexpr: 'tired' }); sweat(paul, L.T);
  ver(L, V(0, 3, zz - 3.5), [26, .75, .16, 46], [24, .7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'HEUTE', W / 2, H * .16, clamp((L.lt - .1) / .3)); }, [[.1, 'grunt', .7], [.5, 'snore', .6]]);
// 18 «morgen wirst du geschoben.» Paul dormido y feliz en la cama; ahora empuja Bernd
shot(19.61, 'I', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: paul, pusher: bernd, pexpr: 'tired' }); sweat(bernd, L.T);
  ver(L, V(0, 3, zz - 3.5), [26, -.75, .16, 46], [24, -.7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'MORGEN', W / 2, H * .16, clamp((L.lt - .1) / .3)); }, [[.1, 'snore_kid', .6], [.5, 'grunt', .5]]);
// 19 «Sogar Hochzeiten feiern wir im Laufen.» la boda trotando bajo el arco de flores, invitados detrás, pétalos
shot(20.62, 'F', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 50 + 7 * L.lt; show(BOGEN, 0, 0, z - 1); jog(tante, L, -2.4, 50, 0, 7, 0, 'happy'); jog(mirko, L, 2.4, 50, 0, 7, 2, 'happy'); laughF(tante, L.T); grin(mirko, L.T);
  pueblo(L, 0, 36, 14, 22, 16, { seed: 41, expr: 'happy' }); petals(L, V(0, 9, z), 40); ver(L, V(0, 5, z - 4), [34, .12, .1, 48], [30, .08, .1, 48]); sh(V(0, 0, z), 40); }, [[.05, 'wedding_bells', .8], [.4, 'crowd_cheer', .5]]);
// 20 «Als meine Tante geheiratet hat,» la tía, novia radiante, trotando con el ramo (cuerpo entero)
shot(22.18, 'W', null, L => { valle(L, { m: 'day', zW: -520, n: 6 }); jog(tante, L, 0, 50, 0, 7, 0, 'happy'); laughF(tante, L.T); actuar(tante, 0, [[0, { ...runK(L.T, 0, .7), aRx: 1.4, aRe: 1.2 }]], { T: L.T }); inHand(STRAUSS, tante, 'R', [0, .3, .2], 1.2);
  onBody(tante, 17, .25, .08, 40, L.k, 15); sh(V(0, 0, 54), 30); }, [[.2, 'footsteps_run', .6], [.5, 'sparkle', .5]]);
// 21 «warf sie den Brautstrauß nach hinten.» de lado: lanza el ramo por encima del hombro y vuela hacia atrás
shot(23.46, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 12 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; const t = clamp(L.lt / .35);
  actuar(tante, 0, [[0, { ...runK(L.T, 0, .6), aRx: lerp(1.4, 3.1, easeOut(t)), aRe: .3, headX: .2 }]], { T: L.T }); grin(tante, L.T);
  const u = Math.max(0, L.lt - .3); show(STRAUSS, 0, 7 + u * 12 - u * u * 9, z - 1 - u * 16, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  ver(L, V(0, 5, z - 4), [24, .9, .08, 54], [24, .85, .08, 54]); sh(V(0, 0, z - 8), 40); }, [[.25, 'whoosh_soft', .8], [.3, 'crowd_ooh', .5]]);
// 22 «Gefangen hat ihn …» los invitados saltan con los brazos arriba… y el ramo les pasa por encima
shot(24.67, 'R', null, L => { valle(L, { m: 'day', zW: -100, n: 14 }); for (let i = 0; i < 5; i++) { const c = RUN[12 + i]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, -8 + i * 4, j * 1.2, 20 + (i % 2) * 3, PI * .05); actuar(c, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3, lean: -.1, headX: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  show(STRAUSS, 0, 14 - L.lt * 5, 26 - L.lt * 14, L.lt * 3, 1.3); STRAUSS.rotation.x = L.lt * 9;
  ver(L, V(0, 6.5, 20), [36, .05, .06, 50], [34, .05, .06, 50]); sh(V(0, 0, 20), 40); }, [[.1, 'crowd_ooh', .7], [.5, 'whoosh_down', .5]]);
// 23 «die Walze.» golpe: el ramo choca contra la roca de la Walze y se lo lleva rodando hacia abajo; pétalos volando
shot(25.3, 'C', 'punch', L => { const zW = valle(L, { m: 'day', zW: -20, v: 7, n: 8, ss: .6 }); const h = Math.max(1, 12 - L.lt * 16); const zs = wSurf(zW, h); show(STRAUSS, 0, h, zs + .8, 0, 1.6); STRAUSS.rotation.x = L.lt * 6; petals(L, V(0, 4, zs + 4), 30);
  ver(L, V(0, 9, zs), [40, 1.15, .1, 52], [38, 1.1, .1, 52]); sh(V(0, 0, zs), 40); }, [[0, 'impact', .8], [.2, 'crunch', .7]]);
// 24 «Die Schule hat keine Wände.» niños con mochilas trotando en grupo; la maestra delante
shot(26.13, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 44 + 7 * L.lt; for (let i = 0; i < 8; i++) jog(KIDS[i], L, -6 + (i % 4) * 4, 40 - Math.floor(i / 4) * 5, 0, 7, i * 1.3, 'neutral'); jog(lehrerin, L, 0, 50, 0, 7, 2, 'happy');
  ver(L, V(0, 3, z), [34, .2, .22, 46], [31, .15, .22, 46]); sh(V(0, 0, z), 40); badge('big', 'SCHULE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'kids_chatter', .7], [.4, 'school_bell', .6]]);
// 25 «Die Lehrerin schreibt den Unterricht» la maestra clava un letrero al borde del camino y escribe 8 × 7 = 56
shot(27.36, 'W', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); show(SCHILD[0], 0, 0, 60, 0); put(lehrerin, 4.2, 0, 61.5, -.6); actuar(lehrerin, L.lt, [[0, { aLx: 2.2, aLe: .6, aLz: .2 }], [.3, { aLx: 2.0, aLe: .9, aLz: -.1 }], [.6, { aLx: 2.2, aLe: .6, aLz: .2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'determined' });
  ver(L, V(1.5, 5, 60), [22, .2, .04, 44], [20, .15, .04, 44]); sh(V(0, 0, 60), 30); }, [[.1, 'chalk', .8], [.6, 'chalk', .7]]);
// 26 «auf Schilder am Straßenrand.» fila de letreros en el borde del camino; los niños los leen al pasar
shot(28.6, 'F', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); SCHILD.forEach((s, i) => show(s, 19, 0, 40 + i * 16, -.6)); for (let i = 0; i < 6; i++) { const c = jog(KIDS[i], L, 6 + (i % 3) * 3, 40 + i * 5, 0, 7, i, 'neutral'); c.head.rotation.y = -.6; }
  ver(L, V(8, 4, 58), [30, .2, .12, 46], [27, .15, .12, 46]); sh(V(12, 0, 66), 50); }, [[.1, 'kids_chatter', .6], [.5, 'footsteps_run', .5]]);
// 27 «Wer blinzelt,» un niño trotando parpadea (plano medio, cara clara)
shot(29.73, 'C', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const c = KIDS[3]; jog(c, L, 0, 40, 0, 7, 0, 'neutral'); cara(c, L.T, { eyes: L.lt > .2 && L.lt < .5 ? 'closed' : 'normal', mouth: 'flat', noBlink: true });
  onBody(c, 12, .1, .06, 40, L.k, 11, .05, 2.6); sh(V(0, 0, 44), 20); badge('tag', 'BLINZELN', W / 2, H * .08, clamp((L.lt - .2) / .3)); }, [[.25, 'blink', .9]]);
// 28 «verpasst das Achter-Einmaleins.» el letrero ya quedó atrás; el niño se gira, confuso: ?
shot(30.39, 'I', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const c = KIDS[3]; const z = jog(c, L, 0, 46, 0, 7, 0, 'confused').root.position.z; c.head.rotation.y = 1.2; show(SCHILD[0], 5, 0, z - 14, .3);
  ver(L, V(2, 4, z - 6), [26, .3, .08, 46], [24, .25, .08, 46]); sh(V(4, 0, z - 4), 30); badge('q', '?', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.2, 'confused', .7]]);
// 29 «Meine Oma kann nicht mehr joggen.» la Oma trota agotada y sudando (cuerpo entero)
shot(31.61, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(oma, L, 0, 40, 0, 4, 0, 'tired', .5); sweat(oma, L.T); onBody(oma, 17, -.3, .08, 40, L.k, 15); sh(V(0, 0, 42), 30); }, [[.1, 'breath_heavy', .7], [.5, 'cough', .4]]);
// 30 «Deshalb reitet sie auf einer Ziege,» la Oma sobre su cabra trotando, feliz (cabra y Oma enteras)
shot(32.86, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5, { aLx: .6, aRx: .6, aLe: .9, aRe: .9 }); grin(oma, L.T);
  ver(L, V(0, 4.5, z), [22, .7, .1, 46], [20, .6, .1, 46]); sh(V(0, 0, z), 30); }, [[.05, 'goat', .8], [.4, 'hooves', .6]]);
// 31 «und vor deren Nase hängt ein Apfel an einer Angel.» de lado: la cabra persigue la manzana que cuelga de la caña; la Oma encima
shot(34.41, 'W', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5); grin(oma, L.T); ZIEGE.apple.rotation.z = Math.sin(L.T * 4) * .3; ZIEGE.head.rotation.x = Math.sin(L.T * 7) * .12;
  ver(L, V(0, 5.5, z + 2.5), [19, 1.5, .06, 44], [18, 1.45, .06, 44]); sh(V(0, 0, z), 20); badge('red', 'APFEL', W / 2, H * .16, clamp((L.lt - .4) / .3)); }, [[.1, 'goat', .6], [.4, 'chew', .6]]);
// 32 «Und niemand pflanzt Bäume.» un señor trota con un arbolito en maceta y lo mira triste
shot(36.36, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const c = RUN[18]; jog(c, L, 0, 30, 0, 6, 0, 'sad', .6); actuar(c, 0, [[0, { ...runK(L.T, 0, .5), aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); inHand(APFEL, c, 'R', [-.6, -.6, .4], .35);
  onBody(c, 17, .3, .08, 40, L.k, 15); sh(V(0, 0, 33), 30); }, [[.2, 'sigh', .6]]);
// 33 «Wozu auch?» se encoge de hombros y deja el arbolito en el camino
shot(37.48, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const c = RUN[18]; jog(c, L, 0, 38, 0, 6, 0, 'sad', .5); actuar(c, 0, [[0, { ...runK(L.T, 0, .4), ...GEST.shrug }]], { T: L.T }); show(APFEL, -2, 0, 36, 0, .35);
  onBody(c, 16, -.3, .08, 40, L.k, 15); sh(V(0, 0, 40), 20); badge('q', '?', W / 2, H * .08, clamp((L.lt - .2) / .3)); }, [[.1, 'hmm', .6]]);
// 34 «Du siehst sie ja nie wachsen.» el arbolito queda solo en el camino… y la Walze se lo traga
shot(38.1, 'F', null, L => { const zW = valle(L, { m: 'day', zW: 2, v: 7, n: 26, spread: 40 }); show(APFEL, 0, 0, 14, 0, .6 * (1 - clamp((zW - 12) / 2)));
  ver(L, V(0, 40, 0), [130, 1.1, .1, 52], [120, 1.05, .1, 52]); sh(V(0, 0, 14), 40); }, [[.4, 'crunch', .7], [.5, 'rocks_fall', .5]]);
// 35 «Die Reichen fahren ganz vorne,» plano aéreo muy adelante: el Porsche rojo encabeza la fila
shot(39.21, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); pueblo(L, 0, 330, 20, 24, 60, { seed: 51, v: 7 });
  ver(L, V(0, 0, z - 34), [110, .25, .55, 48], [100, .2, .55, 48]); sh(V(0, 0, z), 60); badge('gold', 'DIE REICHEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .6], [.4, 'birds', .5]]);
// 36 «in einem Porsche Cabrio,» el descapotable rojo entero, contrapicado suave
shot(40.55, 'Z', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); ver(L, V(0, 3, z), [24, .5, .06, 44], [22, .4, .06, 44]); sh(V(0, 0, z), 30); }, [[.1, 'engine_rev', .6], [.5, 'sparkle', .6]]);
// 37 «mit zehn Kilometern pro Stunde.» travelling lateral lento: el coche entero, 10 KM/H
shot(41.7, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); ver(L, V(0, 2.5, z), [20, .8, .08, 50], [20, .75, .08, 50]); sh(V(0, 0, z), 30); tacho(10, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .5], [.4, 'ding', .5]]);
// 38 «Wer will denn bitte keinen Porsche?» Herr Goldmann sonríe al volante (coche y los dos a la vista)
shot(43.2, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'happy' }); grin(reich, L.T); ver(L, V(-.6, 3, z), [18, .25, .14, 42], [16, .2, .14, 42]); sh(V(0, 0, z), 20); }, [[.2, 'sparkle', .8], [.5, 'chuckle_m', .5]]);
// 39 «Sie trinken Kaffee und sagen,» Frau Goldmann toma café con el meñique levantado
shot(44.51, 'I', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { p2: { aRx: 1.9 + Math.sin(L.T * 2) * .1, aRe: 2.0, headX: -.2 } }); ver(L, V(.6, 3, z), [17, -.3, .14, 42], [15, -.25, .14, 42]); sh(V(0, 0, z), 20); badge('tag', 'KAFFEE', W / 2, H * .16, clamp((L.lt - .2) / .3)); }, [[.2, 'sip', .8], [.6, 'cup_set', .5]]);
// 40 «das haben sie sich verdient.» los dos satisfechos en su coche; el pueblo sudando detrás: VERDIENT
shot(45.85, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'smug', e2: 'smug' }); pueblo(L, 0, z - 30, 12, 22, 20, { seed: 55, expr: 'tired', v: 2.8 });
  ver(L, V(0, 4, z - 10), [38, .12, .16, 46], [34, .1, .16, 46]); sh(V(0, 0, z - 10), 40); badge('gold', 'VERDIENT', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'chuckle_m', .6], [.5, 'ding', .5]]);
// ===== B: Paul, la pregunta, la noche, la subida y la revelación (46,8 – 92,9 s) =====
// 41 «Und ich?» barrido hacia atrás: al final de todo el pueblo, pegado al polvo, Paul
shot(46.85, 'W', null, L => { valle(L, { m: 'grau', zW: -10, n: 30, spread: 60, steine: 8 }); const z = jog(paul, L, 0, 46, 0, 6.6, 0, 'tired').root.position.z; pueblo(L, 0, 80, 16, 24, 30, { seed: 61 });
  ver(L, V(0, 3, z), [24, .35, .08, 46], [21, .25, .08, 46]); sh(V(0, 0, z), 40); }, [[.05, 'whoosh_soft', .6], [.3, 'breath_run', .6]]);
// 42 «Ich bin Paul,» Paul de cuerpo entero trotando: PAUL
shot(47.32, 'Z', null, L => { valle(L, { m: 'grau', zW: -30, n: 20 }); jog(paul, L, 0, 46, 0, 6.6, 0, 'happy'); grin(paul, L.T); onBody(paul, 16, .2, .08, 40, L.k, 14, .1, 2.6); sh(V(0, 0, 48), 30);
  badge('big', 'PAUL', W / 2, H * .08, clamp((L.lt - .1) / .25)); }, [[.1, 'pop', .7]]);
// 43 «der Langsamste im ganzen Dorf.» de lado: todos le adelantan a Paul (hasta una señora con bastón)
shot(48.1, 'S', null, L => { valle(L, { m: 'grau', zW: -40, n: 16 }); const z = jog(paul, L, 0, 46, 0, 5, 0, 'tired').root.position.z; sweat(paul, L.T);
  for (let i = 0; i < 6; i++) jog(RUN[22 + i], L, (i % 2 ? 4 : -4) + (i % 3), 30 - i * 4, 0, 10, i * 1.3, 'happy');
  ver(L, V(0, 3, z + 4), [24, .6, .1, 46], [22, .55, .1, 46]); sh(V(0, 0, z), 40); badge('red', 'DER LANGSAMSTE', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'whoosh_soft', .5], [.5, 'laugh_kid', .4]]);
// 44 «Deshalb laufe ich immer ganz hinten,» aéreo sobre el pueblo: Paul el último de todos, con una etiqueta encima
shot(49.62, 'F', null, L => { valle(L, { m: 'grau', zW: -40, n: 26 }); const z = jog(paul, L, 0, 44, 0, 7, 0, 'tired').root.position.z; pueblo(L, 0, 100, 36, 26, 90, { seed: 63 });
  ver(L, V(0, 0, z + 30), [96, .25, .6, 48], [88, .2, .6, 48]); sh(V(0, 0, z + 30), 80); badge3('tag', 'PAUL', hp(paul).add(V(0, 4, 0)), clamp((L.lt - .2) / .3)); }, [[.1, 'crowd_run', .6]]);
// 45 «direkt an der Walze.» Paul trota con la Walze justo detrás (cuerpo entero, la roca llenando el fondo)
shot(51.05, 'I', null, L => { const zW = valle(L, { m: 'grau', zW: 0, n: 30, spread: 40, steine: 10 }); const z = jog(paul, L, 0, 48, 0, 7, 0, 'worried').root.position.z;
  ver(L, V(0, 5, z - 2), [20, .45, .08, 54], [18, .4, .08, 54]); sh(V(0, 0, z), 50); }, [[.05, 'deep_rumble', .9], [.4, 'rocks_fall', .5]]);
// 46 «Mir klebt der Staub im Nacken.» Paul tose, el polvo le cae en la nuca (plano entero, nubecitas a su alrededor)
shot(51.88, 'C', null, L => { valle(L, { m: 'grau', zW: 0, n: 12, spread: 30, steine: 6 }); const z = jog(paul, L, 0, 46, 0, 7, 0, 'tired').root.position.z; actuar(paul, 0, [[0, { ...runK(L.T, 0, .6), headX: .35 + Math.sin(L.T * 14) * .1, aRx: 1.4, aRe: 1.8 }]], { T: L.T });
  dust(V(0, 4.5, z - 1), L.t0, L.T, 10, .5); onBody(paul, 15, .7, .08, 40, L.k, 13, .6, 2.6); sh(V(0, 0, z), 30); }, [[.1, 'cough', .9], [.4, 'dust_puff', .6]]);
// 47 «Aber gerade weil ich so nah dran war,» Paul mira atrás, a la Walze, curioso (de lado: Paul y la roca)
shot(53.16, 'W', null, L => { valle(L, { m: 'grau', zW: 0, n: 20 }); const z = jog(paul, L, 0, 48, 0, 7, 0, 'curious').root.position.z; paul.head.rotation.y = 1.3; cara(paul, L.T, { expr: 'sus' });
  ver(L, V(0, 4, z - 3), [22, .9, .1, 50], [20, .85, .1, 50]); sh(V(0, 0, z), 40); }, [[.2, 'hmm', .5]]);
// 48 «hatte ich eine Frage,» Paul con un gran ? encima
shot(54.7, 'R', null, L => { valle(L, { m: 'grau', zW: -10, n: 14 }); jog(paul, L, 0, 48, 0, 6, 0, 'sus', .7); actuar(paul, 0, [[0, { ...runK(L.T, 0, .5), ...GEST.think }]], { T: L.T });
  onBody(paul, 16, -.2, .08, 40, L.k, 14, -.1, 2.6); sh(V(0, 0, 50), 30); badge('q', '?', W / 2, H * .08, clamp((L.lt - .1) / .25)); }, [[.1, 'question', .7]]);
// 49 «die sich sonst keiner stellte:» el pueblo trota mirando al frente, aburrido; solo Paul mira atrás
shot(55.38, 'S', null, L => { valle(L, { m: 'grau', zW: -60, n: 14 }); const zc = 60 + 7 * L.lt; pueblo(L, 0, 64, 18, 22, 24, { seed: 65, expr: 'tired' }); const z = jog(paul, L, 2, 48, 0, 7, 0, 'sus').root.position.z; paul.head.rotation.y = 2;
  ver(L, V(0, 4, zc - 4), [40, .15, .14, 46], [36, .1, .14, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_murmur', .4]]);
// 50 «Wer schiebt die Walze eigentlich?» zoom lento: la Walze entera de lado, enorme, y nadie detrás de ella: WER SCHIEBT?
shot(56.67, 'Z', 'slow', L => { valle(L, { m: 'grau', zW: -40, n: 26, spread: 300, ss: 2.5 }); pueblo(L, 0, 60, 30, 26, 80, { seed: 77 });
  ver(L, V(0, 150, -120), [900, 1.15, .06, 50], [700, 1.1, .06, 50], easeIn); sh(V(0, 0, 0), 300); badge('big', 'WER SCHIEBT?', W / 2, H * .15, clamp((L.lt - .3) / .3)); badge('q', '?', W / 2, H * .3, clamp((L.lt - .6) / .3)); }, [[.1, 'mystery', .6]]);
// 51 «Niemand hatte je nachgesehen.» el pueblo entero de espaldas a la Walze, nadie mira atrás (plano general)
shot(58.21, 'F', null, L => { valle(L, { m: 'grau', zW: -40, n: 26 }); const zc = 70 + 7 * L.lt; pueblo(L, 0, zc, 36, 28, 80, { seed: 67, expr: 'neutral' });
  ver(L, V(0, 6, zc), [110, .55, .22, 50], [100, .5, .22, 50]); sh(V(0, 0, zc), 80); badge('red', 'NIEMAND', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'crowd_run', .6]]);
// 52 «Denn rückwärts gehen ist das Einzige,» el cartel RÜCKWÄRTS VERBOTEN entero al borde del camino
shot(59.5, 'C', null, L => { valle(L, { m: 'grau', zW: -520, n: 12 }); show(SCHILD_RUECK, 0, 0, 100, 0); pueblo(L, 0, 92, 8, 30, 10, { seed: 69 }); RUN.concat(KIDS).forEach(c => { if (c.root.visible && Math.abs(c.root.position.x) < 6) c.root.position.x += Math.sign(c.root.position.x || 1) * 7; });
  ver(L, V(0, 8, 100), [30, 0, .06, 42], [27, 0, .06, 42]); sh(V(0, 0, 100), 30); }, [[.05, 'sign_slam', .8]]);
// 53 «was in diesem Dorf verboten ist.» un niño trota de espaldas para ver la Walze y la maestra le riñe con el dedo: VERBOTEN
shot(60.92, 'W', null, L => { valle(L, { m: 'grau', zW: -520, n: 10 }); const z = 50 + 7 * L.lt; const k = KIDS[4]; put(k, 3, Math.abs(Math.sin(L.T * 11)) * .2, z, PI); actuar(k, 0, [[0, runK(L.T, 1)]], { T: L.T }); cara(k, L.T, { expr: 'shock' });
  jog(lehrerin, L, -3, 50, 0, 7, 2, 'angry'); actuar(lehrerin, 0, [[0, { ...runK(L.T, 2, .5), aRx: 2.4, aRe: .2, aRz: -.2 + Math.sin(L.T * 14) * .15 }]], { T: L.T });
  ver(L, V(0, 3.4, z), [22, .3, .1, 44], [20, .25, .1, 44]); sh(V(0, 0, z), 30); badge('red', 'VERBOTEN', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'whistle', .7], [.4, 'tsk', .5]]);
// 54 «Also drehte ich mich» noche: Paul se incorpora en su cama con ruedas, despierto (cama y Paul enteros, farolito)
shot(62.44, 'I', null, L => { valle(L, { m: 'night', zW: -520, n: 8, fill: 34 }); const zz = bettZug(L, 4, 0, 40, 0, { pusher: RUN[6], lamp: true }); sit(paul, 0, 3.7, zz + 1.2, 0, L, { aLx: .4, aRx: .4, lLx: 1.4, lRx: 1.4, lLk: .1, lRk: .1, headY: .4 }); cara(paul, L.T, { expr: 'sus' });
  ver(L, V(0, 3.6, zz - 2), [24, .8, .18, 46], [22, .7, .18, 46]); sh(V(0, 0, zz), 30); }, [[.1, 'night_crickets', .7], [.5, 'blanket', .6]]);
// 55 «eines Nachts um,» Paul se baja de la cama y se da la vuelta hacia la Walze, de noche (cuerpo entero)
shot(63.3, 'Z', null, L => { valle(L, { m: 'night', zW: -100, n: 8, fill: 40 }); const zz = bettZug(L, 4, 3, 40, 0, { pusher: RUN[6], lamp: true }); const t = easeInOut(clamp(L.lt / .6));
  put(paul, -8, 0, 40 + 2 * L.lt, lerp(0, PI * .8, t)); actuar(paul, 0, [[0, { aLx: .3, aRx: .3, headY: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(-6, 3, 40), [22, PI - .6, .1, 46], [20, PI - .55, .1, 46]); sh(V(0, 0, 40), 30); }, [[.2, 'footsteps_grass', .6], [.6, 'breath_in', .6]]);
// 56 «während alle in ihren Betten geschoben wurden.» noche: la fila de camas con farolillos, todos dormidos, los vecinos empujando
shot(64.14, 'S', null, L => { valle(L, { m: 'night', zW: -520, n: 8, fill: 30 }); for (let i = 0; i < 6; i++) bettZug(L, i, (i % 2 ? 6 : -6), 30 + i * 14, 0, { sleeper: RUN[30 + i], pusher: RUN[24 + i], i, lamp: true });
  ver(L, V(0, 3, 62), [46, .7, .3, 46], [42, .65, .3, 46]); sh(V(0, 0, 66), 60); }, [[.1, 'snore', .6], [.4, 'wheel_roll', .5], [.6, 'night_crickets', .5]]);
// 57 «Ich rannte auf die Walze zu,» de noche Paul corre hacia el extremo de la Walze (la cara lateral con la espiral detrás)
shot(65.82, 'W', null, L => { const zW = valle(L, { m: 'night', zW: -20, v: 0, staub: false, fill: 40 }); const z = zW + 60 - 12 * L.lt; put(paul, 768, Math.abs(Math.sin(L.T * 13)) * .3, z, PI - .3); actuar(paul, 0, [[0, runK(L.T, 0, 1.2)]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(764, 5, z - 6), [30, PI - .9, .08, 54], [28, PI - .85, .08, 54]); sh(V(764, 0, z), 40); }, [[.05, 'footsteps_run', .8], [.4, 'deep_rumble', .5]]);
// 58 «sprang auf einen Stein,» salta a una piedra que sobresale de la cara lateral (Paul y la piedra enteros)
shot(67.08, 'C', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 46 }); const zs = zW - 25; show(SPRUNG, 753, 3, zs, 0); const j = clamp(L.lt / .5);
  put(paul, lerp(764, 754, j), lerp(0, 7, Math.sin(j * PI / 2)) + Math.sin(j * PI) * 2, zs, -PI / 2); actuar(paul, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, lLx: 1.2, lLk: 1.4, lRx: -.4, lRk: .6, lean: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(758, 6, zs), [26, PI / 2 + .7, .1, 50], [24, PI / 2 + .65, .1, 50]); sh(V(756, 0, zs), 30); }, [[.2, 'jump', .8], [.5, 'land', .8]]);
// 59 «der herausragte,» la piedra le sube con el giro de la Walze; él agarrado, mirando arriba
shot(68.02, 'R', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 46 }); const h = 3 + 8 * L.k, zs = zW - 25 - 4 * L.k; show(SPRUNG, 753, h, zs, 0); put(paul, 754, h + 4, zs, -PI / 2); actuar(paul, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .2, aRz: .2, headX: .4 }]], { T: L.T }); cara(paul, L.T, { expr: 'scared' });
  ver(L, V(756, h + 5, zs), [26, PI / 2 + .5, .05, 50], [26, PI / 2 + .45, .05, 50]); sh(V(756, h, zs), 30); }, [[.1, 'stone_grind', .7]]);
// 60 «und kletterte hoch.» grúa: Paul trepa por la cara lateral hacia la cima
shot(68.82, 'F', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 50 }); const h = lerp(60, 160, L.k); put(paul, 751.6, h, zW - 12, -PI / 2);
  actuar(paul, 0, [[0, { aLx: 2.8 + Math.sin(L.T * 9) * .3, aRx: 2.8 - Math.sin(L.T * 9) * .3, lLx: .8 + Math.sin(L.T * 9) * .4, lRx: .8 - Math.sin(L.T * 9) * .4, lLk: 1, lRk: 1, headX: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(752, h + 2, zW - 12), [26, PI / 2 + .45, .05, 50], [26, PI / 2 + .45, .05, 50]); sh(V(752, h, zW - 12), 30); }, [[.1, 'ladder_climb', .7], [.5, 'pebble_drop', .5]]);
// 61 «Und von oben sah ich es endlich.» amanecer rosa: Paul de pie en la cima de la Walze, el valle entero abajo
shot(69.86, 'Z', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); put(paul, 740, 2 * WALZE.R, zW, PI * .1 + .5); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: .15 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  ver(L, V(740, 2 * WALZE.R + 3, zW), [24, 1.1, .12, 46], [20, 1.0, .12, 46]); sh(V(740, 2 * WALZE.R, zW), 30); }, [[.1, 'wind_strong', .7], [.5, 'ding_reveal', .6]]);
// 62 «Die Walze war gar nicht aus Stein.» Paul se agacha y quita el polvo: debajo hay hierba con flores
shot(71.38, 'W', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top + .1, zW - 2.6, 0); actuar(paul, 0, [[0, { crouch: .4, lean: .5, aRx: 1.6 + Math.sin(L.T * 10) * .3, aRe: .4, aLx: 1.2, headX: .5 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  show(GRASP, 740, top - .05, zW + .6, 0, clamp(L.lt / .5)); dust(V(740, top, zW + .6), L.t0, L.T, 6, .4); ver(L, V(740, top + 2, zW - .5), [16, .7, .3, 44], [14, .6, .3, 44]); sh(V(740, top, zW), 20); }, [[.1, 'brush', .8], [.5, 'ding_reveal', .5]]);
// 63 «Sie war der Boden.» golpe: la cara lateral de la Walze entera: la espiral de capas de suelo
shot(72.59, 'C', 'punch', L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); cm([1250, 170, zW + 140, 750, 150, zW, 50], [1200, 165, zW + 130, 750, 150, zW, 50], L.k); sh(V(750, 150, zW), 200); badge('big', 'BODEN', W / 2, H * .15, clamp((L.lt - .2) / .25)); }, [[0, 'impact', .9], [.2, 'deep_rumble', .5]]);
// 64 «Der ganze Boden,» más cerca de la espiral: tierra, hierba y casitas atrapadas
shot(73.46, 'S', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); cm([1000, 150, zW + 40, 750, 150, zW, 50], [960, 150, zW + 30, 750, 150, zW, 50], L.k); sh(V(750, 150, zW), 200); }, [[.2, 'earth_rumble', .6]]);
// 65 «den wir hinter uns gelassen hatten,» aéreo detrás de la Walze: solo roca desnuda hasta el horizonte (allí ya no hay suelo)
shot(74.24, 'R', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); put(paul, 740, 2 * WALZE.R, zW, PI - .6); cara(paul, L.T, { expr: 'sad' });
  ver(L, V(740, 2 * WALZE.R + 2, zW - 4), [26, PI - 1.1, .25, 54], [24, PI - 1.0, .3, 54]); sh(V(740, 2 * WALZE.R, zW), 30); }, [[.1, 'wind_strong', .5]]);
// 66 «aufgerollt wie ein Teppich.» plano general: la Walze entera con Paul diminuto encima, espiral a la vista: TEPPICH
shot(75.6, 'I', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); put(paul, 600, 2 * WALZE.R, zW, 1.4); cm([1500, 260, zW + 600, 400, 150, zW, 46], [1450, 250, zW + 560, 400, 150, zW, 46], L.k); sh(V(600, 300, zW), 40);
  badge('gold', 'WIE EIN TEPPICH', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'paper_unroll', .7]]);
// 67 «Und zwischen den Schichten steckten Häuser,» el corte de capas: en un hueco, casas enteras atrapadas
shot(76.63, 'Z', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX - 20, 11, 34, SCHX - 20, 11, -14, 48], [SCHX - 6, 11, 32, SCHX - 6, 11, -14, 48], L.k); sh(V(SCHX - 10, 11, -14), 40); }, [[.1, 'earth_rumble', .6], [.4, 'ding_soft', .5]]);
// 68 «Gärten,» otra capa: jardines con valla blanca y flores
shot(78.21, 'W', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX + 40, 27, 26, SCHX + 40, 27, -14, 46], [SCHX + 50, 27, 25, SCHX + 50, 27, -14, 46], L.k); sh(V(SCHX + 45, 27, -14), 40); }, [[.1, 'birds', .4]]);
// 69 «riesige Bäume und Gartenbänke.» capa con árboles y bancos
shot(78.9, 'F', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX - 80, 44, 30, SCHX - 80, 44, -14, 48], [SCHX - 66, 44, 29, SCHX - 66, 44, -14, 48], L.k); sh(V(SCHX - 72, 44, -14), 40); }, [[.1, 'leaves', .6], [.5, 'bench_creak', .4]]);
// 70 «Ganze Dörfer,» se aleja: capa sobre capa, todas llenas de pueblos
shot(80.5, 'S', null, L => { use('SCH'); dusk(); FILL.intensity = 50; cm([SCHX, 50, 70, SCHX, 50, -14, 54], [SCHX, 50, 110, SCHX, 50, -14, 54], L.k); sh(V(SCHX, 50, -14), 80); badge('gold', 'GANZE DÖRFER', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'whoosh_soft', .6]]);
// 71 «von früher,» en sepia: una casa antigua en su hueco con su farol
shot(81.04, 'C', null, L => { use('SCH'); dusk(); FILL.intensity = 60; GRAY = .35; grade.uniforms.sepia.value = .6; cm([SCHX + 120, 61, 24, SCHX + 120, 60, -14, 46], [SCHX + 126, 61, 23, SCHX + 126, 60, -14, 46], L.k); sh(V(SCHX + 122, 60, -14), 40); }, [[.1, 'music_box', .6]]);
// 72 «bevor sie anfing zu rollen.» en sepia: sillas fuera de una casa, como si alguien acabara de levantarse
shot(81.74, 'R', null, L => { use('SCH'); dusk(); FILL.intensity = 60; GRAY = .35; grade.uniforms.sepia.value = .6; cm([SCHX - 150, 78, 24, SCHX - 150, 78, -14, 46], [SCHX - 142, 78, 23, SCHX - 142, 78, -14, 46], L.k); sh(V(SCHX - 146, 78, -14), 40); }, [[.1, 'clock_tick', .6]]);
// 73 «Und dann verstand ich es.» zoom lento a la cara de Paul en lo alto de la Walze
shot(83.01, 'I', 'slow', L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top, zW + 2, .2); cara(paul, L.T, { expr: 'shock' }); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: -.05 }]], { T: L.T });
  onBody(paul, 16, .1, .06, 42, L.k, 10, .05, 3.2); sh(V(740, top, zW), 20); }, [[.1, 'riser_soft', .5]]);
// 74 «Unten rannte das Dorf weiter,» plano aéreo por delante: Paul diminuto en la cima de la Walze y, abajo, el pueblo que sigue trotando
shot(84.09, 'W', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, n: 30 }); const top = 2 * WALZE.R; put(paul, 0, top, zW + 2, .2); cara(paul, L.T, { expr: 'worried' }); pueblo(L, 0, 200, 40, 30, 120, { seed: 71 });
  ver(L, V(0, 150, zW + 160), [520, .55, .12, 56], [500, .5, .12, 56]); sh(V(0, 0, 200), 160); badge3('tag', 'PAUL', V(0, top + 8, zW), 1); }, [[.1, 'crowd_run', .6]]);
// 75 «und mit jedem Schritt schob es den Boden nach hinten,» a ras del suelo: los pies empujan el camino hacia atrás (el suelo se desliza): ← BODEN
shot(85.49, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 10 }); bodenZieht(L, 3); const zc = 40; for (let i = 0; i < 6; i++) { const c = RUN[i]; put(c, -7 + (i % 3) * 7, Math.abs(Math.sin(L.T * 11 + i)) * .25, zc + Math.floor(i / 3) * 6, 0); actuar(c, 0, [[0, runK(L.T, i * 1.7)]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); }
  ver(L, V(0, 2.5, zc + 3), [30, .55, .1, 46], [28, .5, .1, 46]); sh(V(0, 0, zc), 30); badge('red', '← BODEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.4, 'gravel', .6]]);
// 76 «direkt in die Walze.» de lado: el camino entra en la Walze y se enrolla en el contacto
shot(87.45, 'S', null, L => { const zW = valle(L, { m: 'day', zW: -20, v: 0, n: 20, spread: 40 }); bodenZieht(L, 3); WALZE.set(zW, L.T * .05);
  ver(L, V(0, 30, zW + 20), [110, 1.45, .1, 50], [104, 1.4, .1, 50]); sh(V(0, 0, zW), 80); }, [[.1, 'earth_rumble', .8]]);
// 77 «Niemand schob die Walze.» Paul arriba niega con la cabeza
shot(88.41, 'C', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top, zW, .3); actuar(paul, 0, [[0, { headY: Math.sin(L.T * 10) * .4, aLx: .2, aRx: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  onBody(paul, 16, .3, .1, 40, L.k, 14, .2, 2.6); sh(V(740, top, zW), 20); badge('red', 'NIEMAND', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.2, 'hmm', .5]]);
// 78 «Wir zogen sie selbst.» aéreo: el pueblo corriendo y la Walze detrás, unidos: WIR
shot(89.65, 'F', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 30, spread: 100 }); const zc = 100 + 7 * L.lt; pueblo(L, 0, zc, 36, 28, 100, { seed: 73 });
  ver(L, V(0, 20, zc - 40), [170, .7, .3, 50], [160, .65, .3, 50]); sh(V(0, 0, zc), 140); badge('big', 'WIR ZIEHEN SIE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'deep_rumble', .7]]);
// 79 «Je schneller wir rannten,» el pueblo acelera (sprint, todos con la cara apurada)
shot(90.66, 'W', null, L => { valle(L, { m: 'grau', zW: -60, v: 12, n: 30 }); const zc = 50 + 12 * L.lt; pueblo(L, 0, 50, 22, 24, 30, { seed: 75, v: 12, expr: 'scared', k: 1.3 });
  ver(L, V(0, 4, zc), [40, .3, .1, 46], [36, .25, .1, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_run', .8], [.3, 'breath_run', .6]]);
// 80 «desto schneller holte sie uns ein.» golpe: la Walze acelera y se les echa encima, polvo y piedras
shot(91.71, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -36, v: 16, n: 40, spread: 80, ss: 1.4, steine: 20 }); const zc = 50 + 12 * L.lt; pueblo(L, 0, 50, 22, 24, 30, { seed: 75, v: 12, expr: 'scared', k: 1.3 });
  ver(L, V(0, 8, zc - 6), [46, .4, .08, 58], [40, .35, .08, 58]); sh(V(0, 0, zc), 60); }, [[0, 'impact_big', .9], [.2, 'rocks_fall', .8], [.4, 'crowd_panic', .5]]);
// ===== C: el grito, el fracaso, el 3-2-1 y el pueblo que se para (92,9 – 135,2 s) =====
// 81 «Ich kletterte runter und schrie:» Paul baja deslizándose por la cara lateral y aterriza en la hierba
shot(92.95, 'W', null, L => { const zW = valle(L, { m: 'day', zW: -20, v: 0, staub: false }); const h = Math.max(0, 50 * (1 - L.k * 1.5)); put(paul, h > 0 ? 751.6 : 754, h, zW - 12, -PI / 2);
  actuar(paul, 0, [[0, h > 0 ? { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, lLx: .6, lRx: .6, headX: .3 } : { crouch: .3, aLx: .8, aRx: .8 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(753, Math.max(4, h + 2), zW - 12), [30, PI / 2 + .5, .06, 50], [26, PI / 2 + .45, .06, 50]); sh(V(753, h, zW - 12), 30); }, [[.1, 'slide', .7], [.6, 'land', .8]]);
// 82 «„Bleibt stehen!» Paul grita con las manos en la boca al pueblo que pasa
shot(94.23, 'C', 'punch', L => { valle(L, { m: 'day', zW: -300, n: 10 }); const z = jog(paul, L, 0, 40, PI * .02, 6, 0, 'angry', .4).root.position.z; actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 94.2, 95.5, 'angry');
  pueblo(L, 0, 24, 14, 26, 14, { seed: 81 }); onBody(paul, 16, .15, .06, 42, L.k, 14); sh(V(0, 0, z), 30); badge('red', 'BLEIBT STEHEN!', W / 2, H * .15, clamp(L.lt / .2)); }, [[.05, 'shout_kid', .6]]);
// 83 «Es liegt an uns!“» Paul señala a la Walze detrás; los corredores lo miran al pasar
shot(94.87, 'Z', null, L => { valle(L, { m: 'day', zW: -200, n: 12 }); const z = jog(paul, L, 0, 44, 0, 6, 0, 'angry', .4).root.position.z; actuar(paul, 0, [[0, { ...GEST.point, aRz: -.3 }]], { T: L.T }); paul.root.rotation.y = .5; talk(paul, L.T, 94.8, 95.5, 'angry');
  pueblo(L, 0, 26, 12, 26, 10, { seed: 83 }); ver(L, V(0, 4, z - 4), [32, .5, .1, 48], [28, .4, .1, 48]); sh(V(0, 0, z), 40); }, [[.1, 'shout_kid', .5]]);
// 84 «Aber sie lachten nur.» el pueblo pasa trotando y se ríe de él
shot(95.7, 'F', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const zc = 50 + 7 * L.lt; for (let i = 0; i < 8; i++) { const c = jog(RUN[i + 2], L, -8 + (i % 4) * 5, 44 + Math.floor(i / 4) * 6, 0, 7, i, 'happy'); laughF(c, L.T + i); actuar(c, 0, [[0, { ...runK(L.T, i, .6), aLx: .9, aLe: 1.6, headX: -.2 }]], { T: L.T }); }
  ver(L, V(0, 3.5, zc), [34, .2, .1, 46], [31, .15, .1, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_laugh', .8]]);
// 85 «Einer rief:» Bernd se gira trotando y le apunta con el dedo
shot(96.56, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(bernd, L, 0, 50, 0, 6, 0, 'smug', .6); actuar(bernd, 0, [[0, { ...runK(L.T, 0, .5), ...GEST.point }]], { T: L.T }); grin(bernd, L.T);
  onBody(bernd, 16, .2, .08, 42, L.k, 14); sh(V(0, 0, 52), 30); }, [[.1, 'hey', .6]]);
// 86 «„Bleib du doch zuerst stehen!“» Bernd se burla, con su bocadillo
shot(96.96, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(bernd, L, 0, 52, 0, 6, 0, 'smug', .6); actuar(bernd, 0, [[0, { ...runK(L.T, 0, .5), aRx: 1.2, aRe: 1.4, aLx: .4 }]], { T: L.T }); talk(bernd, L.T, 96.9, 98.1, 'smug');
  onBody(bernd, 15, -.25, .08, 42, L.k, 13); sh(V(0, 0, 54), 30); badge('bubble', 'Bleib du doch zuerst stehen!', W / 2, H * .07, clamp((L.lt - .05) / .2)); }, [[.1, 'laugh_m', .6]]);
// 87 «Also blieb ich stehen.» Paul se planta en medio del camino, decidido; los demás le pasan
shot(98.12, 'Z', null, L => { valle(L, { m: 'day', zW: -300, n: 10 }); put(paul, 0, 0, 40, 0); actuar(paul, L.lt, [[0, runK(L.T, 0, .5)], [.2, { ...GEST.fists, lLx: .1, lRx: -.1, crouch: .05 }, { dur: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  for (let i = 0; i < 6; i++) jog(RUN[10 + i], L, (i % 2 ? 6 : -6) + (i % 3), 30 - i * 3, 0, 7, i, 'shock'); onBody(paul, 18, .3, .1, 42, L.k, 16); sh(V(0, 0, 40), 30); }, [[.2, 'step_stop', .8], [.5, 'whoosh_soft', .5]]);
// 88 «Doch die anderen rannten weiter,» Paul solo y quieto; el pueblo se aleja corriendo
shot(99.08, 'W', null, L => { valle(L, { m: 'day', zW: -200, n: 10 }); put(paul, 0, 0, 40, PI); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: .1 }]], { T: L.T }); cara(paul, L.T, { expr: 'sad' }); pueblo(L, 0, 80, 24, 26, 40, { seed: 85 });
  ver(L, V(0, 3, 60), [56, 2.8, .2, 48], [52, 2.85, .2, 48]); sh(V(0, 0, 60), 60); }, [[.1, 'crowd_run', .6]]);
// 89 «und die Walze kam genauso schnell.» zoom lento: la Walze enorme viene hacia Paul, que está quieto
shot(100.06, 'I', 'slow', L => { const zW = valle(L, { m: 'grau', zW: -40, v: 9, n: 34, spread: 60, steine: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, { ...GEST.brace, ...shiver(L.T, .4) }]], { T: L.T }); cara(paul, L.T, { expr: 'scared' });
  ver(L, V(0, 6, 34), [44, .4, .05, 56], [32, .3, .05, 54], easeIn); sh(V(0, 0, 40), 50); }, [[.1, 'deep_rumble', 1]]);
// 90 «Ich sprang gerade noch zur Seite.» Paul se tira de lado a la hierba; la Walze pasa rozándole (polvo detrás)
shot(101.59, 'C', 'punch', L => { const zW = valle(L, { m: 'grau', zW: -10, v: 8, n: 16, spread: 40, steine: 8 }); const t = clamp(L.lt / .4); put(paul, lerp(2, 12, easeOut(t)), Math.sin(t * PI) * 2, 46, -PI / 2); paul.root.rotation.z = -t * 1.2;
  actuar(paul, 0, [[0, { aLx: 2.6, aRx: 2.6, lLx: .8, lRx: -.4 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' }); ver(L, V(8, 3, 46), [22, -.2, .1, 50], [20, -.25, .1, 50]); sh(V(8, 0, 46), 30); }, [[0, 'impact_big', .9], [.2, 'dive_whoosh', .7], [.5, 'land', .7]]);
// 91 «Da wurde mir klar:» Paul sentado en la hierba, lleno de polvo, pensando
shot(102.89, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); sit(paul, 11, .6, 46, -.3, L, { aLx: .6, aRx: 1.5, aRe: 2.0, headX: .15 }); cara(paul, L.T, { expr: 'sus' });
  ver(L, V(11, 2, 46), [16, -.3, .12, 44], [14, -.25, .12, 44]); sh(V(11, 0, 46), 20); }, [[.2, 'hmm', .6]]);
// 92 «Einer allein reicht nicht.» plano general: un solo Paul parado, diminuto, frente a la Walze: 1
shot(103.73, 'F', null, L => { const zW = valle(L, { m: 'grau', zW: -60, v: 7, n: 26 }); put(paul, 0, 0, 60, PI); actuar(paul, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'sad' });
  ver(L, V(0, 12, 50), [80, .5, .12, 56], [74, .45, .12, 56]); sh(V(0, 0, 50), 80); badge('red', 'EINER = ZU WENIG', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'deep_rumble', .5]]);
// 93 «Wir müssen alle gleichzeitig stehen bleiben.» la idea: todo el pueblo parado a la vez en una línea (en sueño, tono claro)
shot(104.87, 'S', null, L => { valle(L, { m: 'day', zW: -300, staub: false }); GRAY = .7; for (let i = 0; i < 26; i++) { const c = (i < 20 ? RUN[i] : KIDS[i - 20]); put(c, -30 + (i % 13) * 5, 0, 50 + Math.floor(i / 13) * 5, PI); actuar(c, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  put(paul, 0, 0, 44, PI); cara(paul, L.T, { expr: 'determined' }); ver(L, V(0, 3, 50), [70, .2, .25, 46], [64, .15, .25, 46]); sh(V(0, 0, 50), 60); badge('gold', 'ALLE ZUSAMMEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'dream', .6], [.5, 'chime', .5]]);
// 94 «Deshalb zählte ich ab da jeden Morgen,» amanecer: Paul se pone delante del pueblo, de cara a la Walze
shot(106.67, 'Z', null, L => { const zW = valle(L, { m: 'dawn', zW: -140, n: 14 }); SUNDISK.position.set(0, 320 + 60 * L.k, -1400); put(paul, 0, 0, 40, PI * .9); actuar(paul, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); pueblo(L, 0, 80, 16, 26, 30, { seed: 87 });
  ver(L, V(0, 4, 40), [22, PI - .5, .08, 48], [20, PI - .45, .08, 48]); sh(V(0, 0, 44), 40); }, [[.1, 'birds_morning', .7], [.5, 'rooster', .5]]);
// 95 «wenn hinter der Walze die Sonne aufging,» plano general: el sol asoma por encima de la Walze; el pueblo delante, diminuto
shot(108.45, 'W', null, L => { const zW = valle(L, { m: 'dawn', zW: -140, n: 12 }); SUNDISK.position.set(60, 900 + 160 * L.k, -1500); SUNDISK.scale.set(520, 520, 1); put(paul, 0, 0, 40, PI); cara(paul, L.T, { expr: 'warm' }); pueblo(L, 0, 80, 26, 26, 50, { seed: 89 });
  cm([0, 10, 640, 0, 210, -140, 58], [0, 10, 620, 0, 220, -140, 58], L.k); sh(V(0, 0, 40), 120); }, [[.1, 'sunrise_swell', .7]]);
// 96 «ganz laut:» Paul coge aire, manos a la boca
shot(109.93, 'C', null, L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, lean: -.1, headX: .15 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined', mouth: 'o' });
  onBody(paul, 15, .15, .06, 42, L.k, 13); sh(V(0, 0, 40), 30); }, [[.1, 'breath_in', .8]]);
// 97 «„Drei.» 3
shot(110.33, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 110.3, 110.7, 'angry');
  onBody(paul, 15, -.2, .06, 42, L.k, 13); sh(V(0, 0, 40), 30); badge('big', '3', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 98 «Zwei.» 2
shot(110.73, 'Z', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 110.7, 111.2, 'angry');
  onBody(paul, 13, .3, .06, 42, L.k, 11.5); sh(V(0, 0, 40), 30); badge('big', '2', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 99 «Eins.“» 1
shot(111.23, 'C', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 111.2, 111.7, 'angry');
  onBody(paul, 11, 0, .06, 42, L.k, 10); sh(V(0, 0, 40), 30); badge('big', '1', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .9]]);
// 100 «Und blieb einen Schritt lang stehen.» Paul planta los pies; polvo bajo sus zapatillas
shot(111.66, 'S', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, { ...GEST.fists, lLx: .15, lRx: -.15 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); dust(V(0, 0, 40), L.t0, L.T, 6, .5);
  ver(L, V(0, 3, 40), [20, .9, .05, 44], [18, .85, .05, 44]); sh(V(0, 0, 40), 30); badge('tag', '1 SCHRITT', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'step_stop', .9]]);
// 101 «Am ersten Morgen stand ich allein.» Paul solo parado; el pueblo le esquiva trotando: TAG 1
shot(112.92, 'I', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, GEST.fists]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); for (let i = 0; i < 8; i++) jog(RUN[i], L, (i % 2 ? 7 : -7) + (i % 3) * 2, 26 - i * 3, 0, 7, i, 'neutral');
  ver(L, V(0, 3, 40), [34, .3, .2, 46], [31, .25, .2, 46]); sh(V(0, 0, 40), 40); badge('gold', 'TAG 1', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'footsteps_run', .6], [.3, 'ding', .5]]);
// 102 «Am zweiten blieb Lotta aus meiner Straße mit mir stehen.» Lotta se para a su lado y le da la mano: TAG 2
shot(114.26, 'W', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, -1.8, 0, 40, PI * .05); put(lotta, 1.8, 0, 40, -PI * .05); actuar(paul, 0, [[0, { aLx: .3, aRx: .5, aRz: -.4 }]], { T: L.T }); actuar(lotta, 0, [[0, { aLx: .5, aLz: .4, aRx: .3 }]], { T: L.T }); grin(paul, L.T); grin(lotta, L.T);
  for (let i = 0; i < 6; i++) jog(RUN[8 + i], L, (i % 2 ? 8 : -8) + (i % 3), 26 - i * 3, 0, 7, i, 'neutral'); ver(L, V(0, 2.6, 40), [24, .3, .1, 44], [21, .25, .1, 44]); sh(V(0, 0, 40), 30); badge('gold', 'TAG 2', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'ding', .5], [.4, 'hand_squeeze', .5]]);
// 103 «Am dritten stieg sogar meine Oma von ihrer Ziege.» la Oma se baja de la cabra y se pone con ellos: TAG 3
shot(116.39, 'Z', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const t = clamp(L.lt / .8); put(paul, -4, 0, 40, PI * .05); put(lotta, -1, 0, 40, 0); grin(paul, L.T); grin(lotta, L.T); show(ZIEGE, 6, 0, 41, -.4); trab(ZIEGE, 0, 1, 0);
  put(oma, lerp(4.5, 2.8, t), lerp(2.6, 0, easeIn(t)), 40, -.2); actuar(oma, 0, [[0, t < 1 ? { lLx: .6, lRx: .3, aLx: .8, aRx: .8 } : { aLx: .3, aRx: .3 }]], { T: L.T }); grin(oma, L.T);
  ver(L, V(1, 2.6, 40), [26, .35, .1, 44], [23, .3, .1, 44]); sh(V(0, 0, 40), 30); badge('gold', 'TAG 3', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'goat', .6], [.5, 'land', .5]]);
// 104 «Und genau da passierte etwas:» zoom lento de lado: los tres plantados frente a la Walze; algo cambia
shot(118.7, 'F', 'slow', L => { valle(L, { m: 'dawn', zW: -60, v: 3, n: 14 }); [paul, lotta, oma].forEach((c, i) => { put(c, -3 + i * 3, 0, 40, PI); cara(c, L.T + i, { expr: 'shock' }); });
  ver(L, V(0, 30, 10), [110, 1.2, .08, 56], [70, 1.15, .06, 54], easeIn); sh(V(0, 0, 40), 60); }, [[.1, 'riser_soft', .5]]);
// 105 «Mit jedem, der stehen blieb,» uno a uno más gente se para y se pone en fila con ellos
shot(120.2, 'S', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const n = 3 + Math.floor(L.k * 7); [paul, lotta, oma].forEach((c, i) => { put(c, -3 + i * 3, 0, 40, PI * .05); grin(c, L.T + i); });
  for (let i = 0; i < 10; i++) { const c = RUN[i]; if (i < n) { put(c, (i % 2 ? 1 : -1) * (6 + Math.floor(i / 2) * 3), 0, 40 + (i % 3), PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); } else jog(c, L, (i % 2 ? 7 : -7), 24 - i * 2, 0, 7, i, 'neutral'); }
  ver(L, V(0, 3, 40), [40, .3, .15, 46], [36, .25, .15, 46]); sh(V(0, 0, 40), 40); }, [[.2, 'step_stop', .6], [.6, 'step_stop', .6]]);
// 106 «rollte die Walze ein kleines bisschen langsamer.» la Walze de lado gira más despacio, menos polvo: LANGSAMER
shot(121.35, 'W', null, L => { valle(L, { m: 'dawn', zW: -40, v: 3, n: 12, spread: 60, ss: .7 }); ver(L, V(0, 80, -40), [500, 1.2, .1, 50], [480, 1.18, .1, 50]); sh(V(0, 0, 0), 200); badge('green', '▼ LANGSAMER', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'machine_stop', .5], [.4, 'deep_rumble', .4]]);
// 107 «Alle hörten es.» corredores que se giran con la mano en la oreja, sorprendidos
shot(123.31, 'C', null, L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); for (let i = 0; i < 5; i++) { const c = jog(RUN[14 + i], L, -8 + i * 4, 44 + (i % 2) * 3, 0, 4, i, 'shock', .5); actuar(c, 0, [[0, { ...runK(L.T, i, .4), ...GEST.listen }]], { T: L.T }); }
  ver(L, V(0, 3.5, 48), [28, .15, .1, 46], [26, .1, .1, 46]); sh(V(0, 0, 48), 30); }, [[.1, 'crowd_ooh', .6]]);
// 108 «Plötzlich waren wir zwölf.» doce parados en fila con Paul delante: 12
shot(124.12, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const g = [paul, lotta, oma, ...RUN.slice(0, 9)]; g.forEach((c, i) => { put(c, -16.5 + i * 3, 0, 40 + (i % 2) * 2, PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); grin(c, L.T + i); });
  ver(L, V(0, 3, 41), [44, .15, .12, 46], [40, .1, .12, 46]); sh(V(0, 0, 40), 40); badge('big', '12', W / 2, H * .15, clamp(L.lt / .15), 1, 1.4); }, [[0, 'impact', .6], [.2, 'crowd_cheer_small', .5]]);
// 109 «Dann dreihundert.» aéreo: cientos parados en el valle: 300
shot(125.27, 'Z', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10, staub: false }); const all = [...RUN, ...KIDS, paul, lotta, oma]; all.forEach((c, i) => { put(c, -28 + (i % 12) * 5 + (Math.floor(i / 12) % 2) * 2, 0, 40 + Math.floor(i / 12) * 6, PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 0, 54), [110, .2, .7, 48], [100, .15, .7, 48]); sh(V(0, 0, 54), 60); badge('big', '300', W / 2, H * .15, clamp(L.lt / .2), 1, 1.4); }, [[.1, 'crowd_murmur', .7], [.3, 'ding', .5]]);
// 110 «Ein Video davon bekam auf TikTok» un niño, de espaldas a cámara, graba con el móvil a Paul, Lotta y la Oma parados
shot(126.08, 'W', null, L => { valle(L, { m: 'dawn', zW: -200, staub: false }); const k = KIDS[5]; put(k, 0, 0, 30, PI); actuar(k, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .6, aLe: .6, aRz: .2, aLz: .2 }]], { T: L.T }); cara(k, L.T, { expr: 'happy' }); inHand(HANDY, k, 'R', [-.4, .6, -.8], 1); HANDY.S.draw(.05, L.T); HANDY.rotation.y = PI;
  [paul, lotta, oma, ...RUN.slice(0, 6)].forEach((c, i) => { put(c, -12 + i * 3, 0, 16, 0); grin(c, L.T + i); }); ver(L, V(0, 3, 22), [28, .25, .15, 46], [26, .2, .15, 46]); sh(V(0, 0, 22), 30); badge('red', 'TIKTOK', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'camera_beep', .6]]);
// 111 «vierzig Millionen Aufrufe.» la pantalla del móvil entera: el contador sube a 40 Mio.
shot(127.32, 'C', 'punch', L => { use('ZIM'); inside(1, 40); show(HANDY, ZIMX, 6, 0, 0, 3.4); HANDY.S.draw(clamp(L.lt / .9), L.T); cm([ZIMX, 6, 12.5, ZIMX, 6, 0, 40], [ZIMX, 6, 11.5, ZIMX, 6, 0, 40], L.k); badge('gold', '40 MIO.', W / 2, H * .1, clamp((L.lt - .7) / .3)); }, [[0, 'notif', .7], [.3, 'counter_fast', .7], [.9, 'ding_good', .7]]);
// 112 «Und sogar das Fernsehen kam.» el equipo de la tele llega: cámara en trípode, reportera con micrófono
shot(128.6, 'S', null, L => { valle(L, { m: 'day', zW: -400, staub: false }); show(KAM, 3, 0, 30, -.2); put(kamera, 3.6, 0, 26.5, -.2); actuar(kamera, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: .4, aRe: .4, headX: .1 }]], { T: L.T }); cara(kamera, L.T, { expr: 'neutral' });
  put(reporterin, -2.5, 0, 34, .5); actuar(reporterin, 0, [[0, { aRx: 1.6, aRe: 1.7, aRz: -.2 }]], { T: L.T }); talk(reporterin, L.T, 128.6, 130, 'happy'); inHand(MIK, reporterin, 'R', [0, .6, .3], 1);
  ver(L, V(0, 3, 30), [26, .9, .12, 46], [24, .8, .12, 46]); sh(V(0, 0, 30), 30); badge('red', 'TV', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'van_door', .6], [.5, 'camera_click', .5]]);
// 113 «In den Nachrichten hieß es:» la tele entera, en el salón de una casa: noticias en directo
shot(130.11, 'F', null, L => { use('ZIM'); inside(1, 40); show(TV, ZIMX - 2, 8, -10, 0); TV.S.draw(1, L.T); cm([ZIMX + 2, 7, 12, ZIMX - 2, 7.5, -10, 46], [ZIMX + 1, 7, 10, ZIMX - 2, 7.5, -10, 46], L.k); }, [[.1, 'tv_news', .7]]);
// 114 «„Das Dorf, das nicht mehr rennt.“» la pantalla con el rótulo DAS DORF, DAS NICHT MEHR RENNT
shot(131.08, 'Z', null, L => { use('ZIM'); inside(1, 40); show(TV, ZIMX - 2, 8, -10, 0); TV.S.draw(1, L.T); cm([ZIMX - 2, 7.6, 2, ZIMX - 2, 7.6, -10, 46], [ZIMX - 2, 7.6, 1, ZIMX - 2, 7.6, -10, 46], L.k); }, [[.1, 'news_sting', .7]]);
// 115 «Und die Reichen hielten ihren Porsche an,» el Porsche frena; los ricos se miran
shot(132.39, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const v = lerp(2.8, 0, easeOut(clamp(L.lt / .8))); const z = porsche(L, 0, 400, 0, v, { e1: 'shock', e2: 'shock' }); PORSCHE.rotation.x = Math.sin(clamp(L.lt / .8) * PI) * -.02;
  ver(L, V(0, 3, z), [24, .5, .08, 44], [22, .45, .08, 44]); sh(V(0, 0, z), 30); }, [[.1, 'brakes_squeak', .8]]);
// 116 «um zu sehen, was los war.» se bajan las gafas de sol y se giran a mirar atrás
shot(134.08, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 0, { e1: 'shock', e2: 'shock', p1: { headY: 1.2, aRx: 2.4, aRe: 2.2 }, p2: { headY: -1.2, aRx: 2.4, aRe: 2.2 }, cup: false });
  ver(L, V(0, 4, z), [17, .3, .12, 44], [15, .25, .12, 44]); sh(V(0, 0, z), 20); badge('q', '?', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'glasses', .5], [.4, 'hmm', .5]]);
// ===== D: todos se paran, la Walze se queda quieta, se desenrolla y el final (135,2 – 171,6 s) =====
const FRONT = (L, n = 40, o = {}) => { const all = [paul, lotta, oma, ...RUN, ...KIDS].slice(0, n); all.forEach((c, i) => { const col = i % 13, row = Math.floor(i / 13); put(c, -30 + col * 5 + (row % 2) * 2.5, 0, (o.z ?? 40) + row * 6, (o.ry ?? PI) + (col - 6) * .02); actuar(c, 0, [[0, o.pose ?? { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'determined' }); }); };
// 117 «Eines Morgens zählte ich:» amanecer: el pueblo entero reunido mirando a la Walze, Paul delante
shot(135.21, 'S', null, L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 14 }); SUNDISK.position.set(0, 330, -1300); FRONT(L, 52, { z: 44 }); put(paul, 0, 0, 36, PI);
  ver(L, V(0, 4, 44), [70, .25, .3, 48], [64, .2, .3, 48]); sh(V(0, 0, 44), 60); }, [[.1, 'birds_morning', .6], [.4, 'crowd_murmur', .4]]);
// 118 «„Drei.» 3 (Paul de frente, el pueblo detrás)
shot(136.11, 'C', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); FRONT(L, 30, { z: 18, ry: 0 }); put(paul, 0, 0, 38, 0); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 136.1, 136.6, 'angry');
  onBody(paul, 15, .2, .06, 44, L.k, 13); sh(V(0, 0, 40), 30); badge('big', '3', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 119 «Zwei.» 2 (desde el lado: la fila entera conteniendo el aire)
shot(136.59, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); FRONT(L, 40, { z: 44, ry: PI, expr: 'worried' }); put(paul, 0, 0, 38, PI); ver(L, V(0, 3, 44), [50, 1.25, .1, 46], [46, 1.2, .1, 46]); sh(V(0, 0, 44), 50); badge('big', '2', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 120 «Eins.“» 1 (Paul y Lotta y la Oma, cuerpos enteros)
shot(137.06, 'Z', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); [oma, paul, lotta].forEach((c, i) => { put(c, -4 + i * 4, 0, 40, .05); actuar(c, 0, [[0, { aLx: .4, aRx: .4, aLz: -.3, aRz: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 2.6, 40), [24, .1, .08, 44], [21, .05, .08, 44]); sh(V(0, 0, 40), 30); badge('big', '1', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .9]]);
// 121 «Und das ganze Dorf blieb stehen.» aéreo: todos plantados a la vez, el polvo se asienta
shot(137.53, 'I', null, L => { valle(L, { m: 'dawn', zW: -60, v: 1, n: 10, ss: .6 }); FRONT(L, 55, { z: 44 }); dust(V(0, 0, 50), L.t0, L.T, 14, 2); ver(L, V(0, 0, 50), [120, .3, .65, 48], [110, .25, .65, 48]); sh(V(0, 0, 50), 70); badge('gold', 'ALLE STEHEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.05, 'step_stop', 1], [.3, 'crowd_gasp', .5]]);
// 122 «Die Walze drehte sich noch eine halbe Runde …» zoom lento: la Walze se acerca muy despacio a la primera fila
shot(139.0, 'W', 'slow', L => { const zW = valle(L, { m: 'dawn', zW: -40, v: lerp(3, .2, L.k), n: 10, ss: .5 }); FRONT(L, 40, { z: 44, ry: PI, expr: 'scared' });
  ver(L, V(0, 12, 20), [110, .9, .12, 56], [70, .8, .12, 54], easeIn); sh(V(0, 0, 30), 60); }, [[.1, 'stone_grind', .8], [.6, 'heartbeat', .6]]);
// 123 «und dann stand sie still.» golpe y silencio: la Walze quieta justo delante de la punta de las zapatillas de Paul
shot(140.4, 'C', 'punch', L => { const zW = -10; valle(L, { m: 'dawn', zW, v: 0, staub: false }); const zs = wSurf(zW, 6); put(paul, 0, 0, zs + 2.5, PI); actuar(paul, 0, [[0, { aLx: .1, aRx: .1, lean: -.05 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  ver(L, V(0, 5, zs), [17, .9, .06, 54], [15, .85, .06, 54]); sh(V(0, 0, zs), 30); badge('green', 'STILL', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[0, 'impact_deep', .7]]);
// 124 «Zum ersten Mal in der Geschichte hörte man nichts.» plano general en calma, sin polvo, la luz dorada
shot(141.68, 'S', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); FRONT(L, 55, { z: 44, expr: 'shock' }); ver(L, V(0, 14, 40), [150, .3, .14, 52], [140, .28, .14, 52]); sh(V(0, 0, 30), 120); }, [[.1, 'silence_air', .5]]);
// 125 «Keine Schritte.» los pies de la fila, quietos
shot(143.52, 'F', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); FRONT(L, 20, { z: 44 }); ver(L, V(0, 2, 44), [24, PI + .5, .05, 44], [22, PI + .45, .05, 44]); sh(V(0, 0, 44), 30); badge('tag', 'KEINE SCHRITTE', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.2, 'silence_air', .4]]);
// 126 «Keinen Stein.» la Walze entera quieta, ni una piedra cae
shot(144.18, 'Z', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); ver(L, V(0, 150, -10), [600, .9, .08, 50], [580, .88, .08, 50]); sh(V(0, 0, 0), 200); badge('tag', 'KEIN STEIN', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.2, 'silence_air', .4]]);
// 127 «Nur Vögel.» una bandada cruza; la Oma sonríe mirando arriba
shot(144.92, 'W', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); BIRDSON = 1; put(oma, 0, 0, 40, .1); actuar(oma, 0, [[0, { headX: -.4, aLx: .3, aRx: .3 }]], { T: L.T }); cara(oma, L.T, { expr: 'warm' });
  onBody(oma, 16, .2, .02, 46, L.k, 14); sh(V(0, 0, 40), 30); }, [[.05, 'birds', .9]]);
// 128 «Dann machten wir einen Schritt zurück,» todos dan un paso atrás, hacia la Walze
shot(145.55, 'S', null, L => { valle(L, { m: 'dawn', zW: -40, v: 0, staub: false }); const t = easeInOut(clamp(L.lt / .6)); const all = [paul, lotta, oma, ...RUN.slice(0, 15)]; all.forEach((c, i) => { put(c, -26 + i * 3, 0, 44 - t * 3, PI * .97); actuar(c, 0, [[0, { lLx: Math.sin(t * PI) * .6, lLk: Math.sin(t * PI) * .5, aLx: .3, aRx: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 3, 42), [30, PI + .6, .1, 46], [28, PI + .55, .1, 46]); sh(V(0, 0, 42), 40); }, [[.2, 'step_stop', .8]]);
// 129 «alle zusammen.» aéreo: la fila entera retrocede a la vez
shot(146.77, 'Z', null, L => { valle(L, { m: 'dawn', zW: -40, v: 0, staub: false }); FRONT(L, 55, { z: 44 - easeInOut(clamp(L.lt / .5)) * 3 }); ver(L, V(0, 0, 48), [100, .1, .6, 48], [96, .1, .6, 48]); sh(V(0, 0, 48), 60); badge('gold', 'ALLE ZUSAMMEN', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.1, 'crowd_step', .8]]);
// 130 «Und die Walze rollte sich ein Stück ab.» la Walze rueda hacia atrás: detrás aparece hierba en vez de roca
shot(147.5, 'I', null, L => { STR.g.visible = true; STR.H.forEach(h => h.scale.y = .02); STR.BAUM.scale.setScalar(.02); STR.BANK.forEach(b => b.scale.y = .02); const zW = valle(L, { m: 'dawn', zW: -40, v: -10, n: 10, ss: .5 });
  ver(L, V(0, 90, zW), [520, 1.25, .05, 50], [500, 1.22, .05, 50]); sh(V(0, 0, zW), 200); }, [[.1, 'stone_grind', .8], [.5, 'earth_rumble', .6]]);
// 131 «Ein Haus kam zum Vorschein.» la casa sale del suelo y se levanta entera
shot(148.87, 'C', null, L => { STR.g.visible = true; STR.H.forEach((h, i) => h.scale.y = i === 0 ? spring(clamp(L.lt / .5)) : .02); STR.BAUM.scale.setScalar(.02); STR.BANK.forEach(b => b.scale.y = .02); valle(L, { m: 'dawn', zW: -340, v: 0, staub: false });
  ver(L, V(-26, 6, -20), [40, 1.0, .1, 48], [36, .95, .1, 48]); sh(V(-26, 0, -20), 40); }, [[.1, 'house_pop', .9], [.4, 'ding_reveal', .6]]);
// 132 «Meine Oma fing an zu weinen,» la Oma delante de la casa, lágrimas
shot(150.0, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); put(oma, -14, 0, -16, -PI / 2 + .3); actuar(oma, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 1.6, aRe: 1.6, headX: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'cry' }); tears(oma, L.T);
  ver(L, V(-14, 3, -16), [18, PI / 2 + .5, .08, 44], [16, PI / 2 + .45, .08, 44]); sh(V(-14, 0, -16), 30); }, [[.1, 'sob_old', .7], [.4, 'music_swell', .5]]);
// 133 «denn über der Tür stand ihr Name.» la puerta con el letrero GRETA (fachada entera)
shot(151.24, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); ver(L, V(-21, 5, -16.5), [22, 1.5, .02, 44], [19, 1.5, .02, 44]); sh(V(-26, 0, -20), 30); badge('gold', 'GRETA', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.2, 'ding_soft', .7]]);
// 134 «Es war das Haus,» la Oma toca la puerta de su casa natal, Paul y Lotta detrás
shot(152.37, 'S', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); put(oma, -18, 0, -15.5, -PI / 2); actuar(oma, 0, [[0, { aRx: 1.7, aRe: .2, aLx: .3, lean: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'cry' }); tears(oma, L.T); put(paul, -12, 0, -12, -PI / 2 - .4); put(lotta, -11, 0, -18, -PI / 2 + .3); cara(paul, L.T, { expr: 'warm' }); cara(lotta, L.T, { expr: 'warm' });
  ver(L, V(-17, 3, -15), [26, .9, .08, 46], [24, .85, .08, 46]); sh(V(-17, 0, -15), 30); }, [[.2, 'door_creak', .5]]);
// 135 «in dem sie geboren wurde.» en sepia: la Oma abraza a Paul delante de la casa
shot(153.12, 'I', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); grade.uniforms.sepia.value = .45; put(oma, -15, 0, -14, -PI / 2 + .6); put(paul, -13.4, 0, -12.6, -PI / 2 - 2.4); actuar(oma, 0, [[0, GEST.hug_self]], { T: L.T }); actuar(paul, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5 }]], { T: L.T }); cara(oma, L.T, { expr: 'warm', eyes: 'closed', noBlink: true }); cara(paul, L.T, { expr: 'warm' });
  ver(L, V(-14, 3, -13), [20, .2, .08, 46], [18, .15, .08, 46]); sh(V(-14, 0, -13), 30); }, [[.1, 'music_box', .5], [.4, 'hug', .6]]);
// 136 «Noch ein Schritt:» otro paso atrás todos juntos (pies)
shot(154.27, 'C', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); const t = easeInOut(clamp(L.lt / .5)); [paul, lotta, oma, ...RUN.slice(0, 6)].forEach((c, i) => { put(c, -12 + i * 3, 0, 20 - t * 3, PI); actuar(c, 0, [[0, { lLx: Math.sin(t * PI) * .6, lLk: Math.sin(t * PI) * .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); });
  ver(L, V(0, 2.4, 19), [22, .6, .06, 44], [21, .55, .06, 44]); sh(V(0, 0, 19), 30); }, [[.1, 'step_stop', .8]]);
// 137 «eine ganze Straße,» la calle entera aparece de golpe, con sus casas
shot(155.04, 'W', null, L => { STR.g.visible = true; STR.H.forEach((h, i) => h.scale.y = i < 2 ? 1 : spring(clamp((L.lt - i * .02) / .4))); valle(L, { m: 'day', zW: -340, v: 0, staub: false }); ver(L, V(0, 8, -120), [190, 0, .25, 50], [170, 0, .22, 50]); sh(V(0, 0, -120), 140); badge('gold', 'EINE GANZE STRASSE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.05, 'house_pop', .8], [.3, 'crowd_cheer', .6]]);
// 138 «mit Gärten und Bänken,» jardines con flores y un banco entero en primer término
shot(155.76, 'S', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); ver(L, V(-15, 2, -30), [20, .8, .12, 46], [18, .75, .12, 46]); sh(V(-15, 0, -30), 30); }, [[.1, 'birds', .6]]);
// 139 «und ein Baum,» el pie del árbol gigante con la gente al lado (diminuta)
shot(156.86, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); [paul, lotta, oma].forEach((c, i) => { put(c, -6 + i * 4, 0, -218, PI); cara(c, L.T + i, { expr: 'shock' }); actuar(c, 0, [[0, { headX: -.5 }]], { T: L.T }); });
  ver(L, V(0, 20, -232), [80, .2, .05, 52], [74, .2, .05, 52]); sh(V(0, 0, -230), 60); }, [[.1, 'leaves', .7]]);
// 140 «so riesig,» grúa hasta la copa enorme
shot(157.54, 'F', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); cm([6, 4, -188, 0, 60, -250, 76], [6, 4, -188, 0, 150, -250, 76], L.k); sh(V(0, 0, -250), 80); badge('big', 'RIESIG', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'whoosh_up', .6]]);
// 141 «dass niemand wusste, wie er heißt.» la gente bajo el árbol rascándose la cabeza: ?
shot(158.02, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); [paul, lotta, oma, ...RUN.slice(0, 4)].forEach((c, i) => { put(c, -12 + i * 4, 0, -214 + (i % 2) * 2, PI + (i - 3) * .1); actuar(c, 0, [[0, i % 2 ? GEST.think : GEST.shrug]], { T: L.T }); cara(c, L.T + i, { expr: 'confused' }); });
  ver(L, V(0, 4, -218), [36, .1, .1, 46], [33, .05, .1, 46]); sh(V(0, 0, -218), 40); badge('q', '?', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.1, 'hmm', .6], [.4, 'confused', .5]]);
// 142 «In dieser Nacht schlief ich in einem Bett ohne Räder.» noche: Paul dormido y feliz en su cama de madera, sin ruedas
shot(159.43, 'I', null, L => { use('ZIM'); inside(.7, 30); lie(paul, ZIMX - 4, 3.0, -3, 0, L, { aLx: .1, aRx: .1 }); sleepF(paul, L.T);
  cm([ZIMX + 6, 9, 10, ZIMX - 4, 2.5, -6, 46], [ZIMX + 5, 8.5, 8.5, ZIMX - 4, 2.5, -6, 46], L.k); badge('tag', 'OHNE RÄDER', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'snore_kid', .6], [.4, 'night_crickets', .5]]);
// 143 «Und am nächsten Morgen wachte ich am selben Ort auf.» mañana: Paul se despierta, se estira y mira por la ventana: el mismo árbol
shot(161.65, 'S', null, L => { use('ZIM'); inside(1.1, 40, 'garden'); sit(paul, ZIMX - 4, 2.6, -4, 0, L, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }); grin(paul, L.T);
  cm([ZIMX + 4, 7, 10, ZIMX - 3, 4, -5, 46], [ZIMX + 3.5, 7, 9, ZIMX - 3, 4, -5, 46], L.k); badge('tag', 'AM SELBEN ORT', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'birds_morning', .7], [.4, 'yawn', .5]]);
// 144 «Meine Oma hat vor ihrem alten Haus einen Apfelbaum gepflanzt.» la Oma planta el manzano con la pala, Paul riega
shot(163.77, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); show(APFEL, -14, 0, -10, 0, .45); put(oma, -11, 0, -10, -PI / 2 + .2); actuar(oma, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 4) * .2, aLx: 1.1, lean: .25 }]], { T: L.T }); grin(oma, L.T); inHand(SPATEN, oma, 'R', [0, -1, .2], .7);
  put(paul, -14, 0, -5.5, PI); actuar(paul, 0, [[0, { aRx: 1.3, aRe: .4, lean: .1 }]], { T: L.T }); grin(paul, L.T); inHand(KANNE, paul, 'R', [0, -.4, .3], .8);
  ver(L, V(-13.5, 4.5, -9), [22, -1.3, .1, 44], [20, -1.25, .1, 44]); sh(V(-14, 0, -9), 30); badge('red', 'APFELBAUM', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'dig', .8], [.5, 'pour', .6]]);
// 145 «Sie sagt, diesmal sehen wir ihn wachsen.» lapso: el manzano crece y se llena de manzanas; la Oma sonríe
shot(166.47, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); show(APFEL, -14, 0, -10, 0, lerp(.45, 1.6, easeInOut(L.k))); put(oma, -9.5, 0, -10, -PI / 2 + .4); actuar(oma, 0, [[0, { aLx: .3, aRx: .3, headX: -.2 }]], { T: L.T }); talk(oma, L.T, 166.4, 168.1, 'warm');
  ver(L, V(-12, 6, -10), [26, 1.0, .1, 46], [28, .95, .12, 46]); sh(V(-12, 0, -10), 30); badge('green', 'DIESMAL', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'magic_rise', .6], [.6, 'birds', .5]]);
// 146 «Die Walze liegt immer noch da hinten.» plano general al atardecer: la calle, el árbol y la Walze quieta al fondo
shot(168.22, 'S', null, L => { STR.g.visible = true; const zW = valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); ver(L, V(0, 60, -200), [330, .25, .12, 50], [320, .22, .12, 50]); sh(V(0, 0, -200), 160); }, [[.1, 'evening_pad', .6], [.5, 'birds_evening', .5]]);
// 147 «Ganz still.» la Walze quieta contra el cielo del atardecer
shot(169.68, 'F', null, L => { STR.g.visible = true; valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); ver(L, V(0, 150, -340), [520, 1.0, .1, 50], [500, .98, .1, 50]); sh(V(0, 0, -340), 200); }, [[.1, 'wind_soft', .5]]);
// 148 «Falls jemand vergisst, warum.» zoom lento final: Paul, Lotta y la Oma bajo el manzano miran a la Walze al fondo
shot(170.24, 'Z', 'slow', L => { STR.g.visible = true; valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); show(APFEL, -14, 0, -10, 0, 1.6); [paul, lotta, oma].forEach((c, i) => { put(c, -6 + i * 3, 0, 6, PI); cara(c, L.T + i, { expr: 'warm' }); });
  cm([2, 6, 40, 0, 40, -340, 54], [1, 5, 30, 0, 60, -340, 50], L.k, easeIn); sh(V(0, 0, 0), 60); }, [[.1, 'music_swell', .6]]);
// ---------- portadas (1080×1920, lo importante entre y = 240 y 1680) — Titan One + Chewy ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 12; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Chewy`; const w = c.measureText(t).width + size * .9, h = size * 1.4; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 4); c.restore(); }
function ringAt(p3, r) { const [x, y] = proj(p3), c = octx; c.save(); c.lineWidth = 30; c.strokeStyle = '#111'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ff1a1a'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.restore(); }
function finishCover(T) { while (POST.length) POST.shift()(); for (const u of UPD) u(T); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .55; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
// 1: la Walze de piedra gigante rodando por el valle, vista de tres cuartos (se ve que es un rodillo), polvo y piedras; delante el pueblo huye corriendo
//    con las casas sobre ruedas; Paul, el único que se para, con círculo rojo. «IN DIESER STADT · DARFST DU NIE STEHEN BLEIBEN» + «SONST…» con flecha a la Walze
// 2: el secreto: la cara lateral de la Walze con la espiral y casas atrapadas entre las capas; Paul arriba señalando. «WAS IST IN DER WALZE?»
window.renderCover = async v => { for (const f of ['Titan', 'Chewy']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 70.5, L = { T, lt: .5, k: .5, t0: 70, t1: 71, d: 1 }; hideAll(); SHAKE = 0; BAD_.length = 0; NUBEN.update(T); BIRDSON = 0; DOF = 0;
  if (v === 0) { const zW = valle(L, { m: 'day', zW: -100, v: 0, n: 34, spread: 120, ss: 2.2, steine: 20, mo: { fog: .0004 } }); SUNDISK.visible = false; TAL.deco.visible = false; WALZE.scale.x = .14;
    zugHaus(L, 0, -16, 120); zugHaus(L, 1, 14, 132); pueblo(L, 0, 182, 30, 30, 34, { seed: 3, expr: 'scared', k: 1.2 });
    RUN.concat(KIDS).forEach(c => { if (c.root.visible) { c.root.rotation.y = .15; if (Math.abs(c.root.position.x - 15) < 5 && c.root.position.z > 195) c.root.position.x -= 10; cara(c, T, { expr: 'scared', mouth: 'o', noBlink: 1 }); } });
    put(paul, 15, 0, 206, .45); actuar(paul, 0, [[0, { ...GEST.fists, lLx: .15, lRx: -.15 }]], { T }); cara(paul, T, { expr: 'determined', noBlink: 1 });
    cm([34, 7, 246, -6, 26, 150, 62], [34, 7, 246, -6, 26, 150, 62], 0); sh(V(0, 0, 190), 60);
    finishCover(T);
    strokeTxt('IN DIESER STADT DARFST DU', W / 2, H * .145, 64, 'Titan', ['#ffffff', '#fff0c0'], '#1a0e00', 18, -.02);
    strokeTxt('NIE STEHEN BLEIBEN!', W / 2, H * .21, 100, 'Titan', ['#ffe680', '#ffc81a', '#ff3a1a'], '#3a0000', 26, .02);
    ringAt(hp(paul).add(V(0, -1.2, 0)), 120);
    tagBox('…sonst kommt DIE WALZE', W / 2, H * .868, 60, '#d8141e', '#ffffff', -.02);
  } else { use('SCH'); dusk(); renderer.toneMappingExposure = 1.15; hemi.intensity = 1.6; const hs = []; SCH.g.updateMatrixWorld(true); SCH.g.traverse(o => { if (o.door) { const p = o.getWorldPosition(V(0, 0, 0)); if (Math.abs(p.y - 22.4) < 1 && Math.abs(p.x - SCHX) < 120) hs.push(p); } });
    hs.sort((a, b) => Math.abs(a.x - SCHX) - Math.abs(b.x - SCHX)); const h0 = hs[0] || V(SCHX, 22.4, -18); const cx = h0.x;
    FILL.intensity = 140; FILL.color.setRGB(1, .86, .66); FILL.position.set(cx + 2, 30, 6);
    put(paul, cx + 6, 22.4, -4, -.5); actuar(paul, 0, [[0, { aLx: 2.4, aLz: .5, aLe: .1, aRx: .3, headX: .1, headY: .5 }]], { T }); cara(paul, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    cm([cx + 8, 29, 26, cx + 3, 26.5, -12, 50], [cx + 8, 29, 26, cx + 3, 26.5, -12, 50], 0); sh(V(cx, 22, -10), 30);
    finishCover(T);
    strokeTxt('IN DIESER STADT', W / 2, H * .14, 72, 'Titan', ['#ffffff', '#ffe8f4'], '#2a0016', 20, -.02);
    strokeTxt('HÄUSER IN', W / 2, H * .205, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, .02);
    strokeTxt('DER WALZE?!', W / 2, H * .27, 104, 'Titan', ['#ffd0ec', '#ff7ab8', '#d8146a'], '#2a0016', 26, -.01);
        tagBox('…ganze Dörfer!', W / 2, H * .845, 62, '#ffc81a', '#1a1200', .02); } };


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
