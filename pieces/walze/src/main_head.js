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
