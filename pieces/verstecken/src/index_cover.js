// VERSTECKEN — «In dieser Stadt spielen wir jeden Abend Verstecken.» Hohentann, otoño: farolas rojas, los Sucher con máscara y linterna, el barco pirata y la página del Dienstbuch.
// Mundo en vshaus.js / vswelt.js / vswelt2.js, reparto en vsvolk.js. Planos en src/p/*.js; armar.py los une en src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { himmel } from './vsnatur.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos } from '../recursos/recursos.js';
import { cargar, M_, G, shade, WINM, WINM2, LAMPM, glowM } from './vshaus.js';
import { gasse, spielplatz, versteck, rotlicht, tonne, SPX, VSX, HMX, ZIX, SHX, THX, GTX, OMX, PAX, SCHIFFZ } from './vswelt.js';
import * as K2 from './vswelt2.js';
import { schirm } from './trwelt.js';
import { makeTill, makeFrieda, makeMama, makeOskar, makeNele, makeJonas, makeSucher, bartP, makeKind, makeElter, ranzen, PELOIDS } from './vsvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces(); await document.fonts.load('400 40px Chewy'); await cargar(); await loadPelos(PELOIDS);
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 199.75, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const HI = himmel(scene), SU = HI.u;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
let SUNV = V(-95, 120, 85); function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(SUNV); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const M2U = 3.95;
const ENV = await loadEnv(renderer, ['cobblestone_street_night', 'autumn_park', 'qwantani_sunset_puresky', 'fireplace', 'comfy_cafe', 'german_town_street']);
const ENVK = { day: ENV.autumn_park, cold: ENV.german_town_street, eve: ENV.qwantani_sunset_puresky, night: ENV.cobblestone_street_night, room: ENV.fireplace, cafe: ENV.comfy_cafe };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const ST = gasse(scene), SP = spielplatz(scene), VS = versteck(scene), HM = K2.haus1(scene), ZI = K2.zimmer(scene), SH = K2.schule(scene), TH = K2.turnhalle(scene), GT = K2.garten(scene), OM = K2.salon(scene), PA = K2.tischP(scene);
const LITWIN = [WINM, WINM2];
const SETS = { ST: ST.g, SP: SP.g, VS: VS.g, HM: HM.g, ZI: ZI.g, SH: SH.g, TH: TH.g, GT: GT.g, OM: OM.g, PA: PA.g }; for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const till = makeTill(scene), tillK = makeTill(scene, .5, 7102), tillM = makeTill(scene, .68, 7103), frieda = makeFrieda(scene), mama = makeMama(scene), oskar = makeOskar(scene), nele = makeNele(scene), jonas = makeJonas(scene), papa = makeSucher(scene, 0), such = makeSucher(scene, 1), such2 = makeSucher(scene, 2); bartP(papa);
for (const [c, f] of [[till, 'hero'], [tillK, 'kid'], [tillM, 'kid'], [frieda, 'girl'], [mama, 'girl'], [oskar, 'hero'], [nele, 'girl'], [jonas, 'hero'], [papa, 'plain'], [such, 'plain'], [such2, 'plain']]) kitFace(c, f);
const KIDS = Array.from({ length: 12 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'girl', 'plain'][i % 6]));
const ELT = Array.from({ length: 6 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['girl', 'plain'][i % 2]));
[[till, 0xe8a02a], [oskar, 0x2a3a5a], [nele, 0xf2c83a], [KIDS[0], 0x3a8ad8], [KIDS[3], 0xe8503a], [KIDS[5], 0x4aa85a], [KIDS[8], 0x9a5ac8]].forEach(([c, k]) => ranzen(c, k));
const SUCHER = [papa, such, such2], VOLK = KIDS, CR = VOLK, MAIN = [till, tillK, tillM, frieda, mama, oskar, nele, jonas, papa, such, such2], POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const LAT = SUCHER.map(() => P_(K2.laterneH(null))), LATX = P_(K2.laterneH(null)), MASKE = P_(K2.maske(null)), SEITE = P_(K2.seite(null)), SEITEK = P_(K2.seite(null, 1.5, 2.1)), AUSF = P_(K2.ausflug(null)), KARTE = P_(K2.karteG(null)), ZEUG = P_(K2.zeugnis(null)), DBUCH = P_(K2.dienstbuch(null)), BUCH = P_(K2.buchOffen(null)), TONNE = P_(tonne(null)), PFANN = P_(K2.pfannkuchen(null)), SCHERB = P_(K2.scherben(null)), POKALE = [0, 1, 2].map(() => P_(K2.pokal(null))), ZEIT = [0, 1, 2].map(() => P_(K2.zeitung(null))), KIST = [P_(K2.kiste(null, 1, 'TILL', 1)), P_(K2.kiste(null, 1, 'TILL')), P_(K2.kiste(null, 1, 'TILL'))], ZAHN = P_(K2.zahnbuerste(null)), MESSER = P_(K2.messer(null)), KART = P_(K2.kartoffeln(null)), PUZ = P_(K2.puzzle(null)), EIS = P_(K2.eis(null)), HUHN = [0, 1, 2].map(i => P_(K2.huhn(null, [0xf4ead8, 0xb8743a, 0xf4ead8][i]))), KLEID = Array.from({ length: 5 }, (_, i) => P_((() => { const g = G(null); for (let k = 0; k < 3; k++) box(2.2, .34, 1.7, mat([0x1f7f78, 0xe8a82a, 0xf4ecd8, 0x34558c, 0xc8443a][(i + k) % 5], { roughness: 1 }), .14, g, 0, .2 + k * .34, 0); return shade(g); })()));
[...LAT, LATX].forEach(l => l.traverse(o => { if (o.isMesh) o.castShadow = false; }));
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));
const LAMP = new THREE.PointLight(0xffbe82, 0, 50, 1.5); scene.add(LAMP);
const ROT = [0, 1].map(() => { const l = new THREE.PointLight(0xff3a1c, 0, 46, 1.5); scene.add(l); return l; });   // luz roja de farola; siempre en escena (no recompila)
// hojas al viento
const BLATT = (() => { const s = new THREE.Shape(); s.moveTo(0, -.3); s.quadraticCurveTo(.26, 0, 0, .34); s.quadraticCurveTo(-.26, 0, 0, -.3); const m = new THREE.InstancedMesh(new THREE.ShapeGeometry(s, 4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8 }), 46); const C = new THREE.Color(); for (let i = 0; i < 46; i++) m.setColorAt(i, C.setHex([0xd86a1e, 0xe89a24, 0xb8421a, 0xd8b02a][i % 4])); m.frustumCulled = false; m.userData.noAO = true; m.castShadow = false; scene.add(m); return P_(m); })(); const _bd = new THREE.Object3D();
let LAUBK = 0; function blaetter(T, c, k) { if (!k) return; BLATT.visible = true; const n = Math.round(46 * Math.min(1, k)); BLATT.count = n; for (let i = 0; i < n; i++) { const r = RNG(i * 17 + 3); r(); const sp = 1.6 + r() * 1.8, y = 16 - ((T * sp + r() * 18) % 18), x = (r() - .5) * 34 + Math.sin(T * 1.3 + i) * 1.8 + ((T * 1.7 + r() * 20) % 20 - 10) * .6, z = (r() - .5) * 30; _bd.position.set(c.x + x, Math.max(.12, y), c.z + z); _bd.rotation.set(T * (1 + r() * 2) + i, T * (1.4 + r()) + i * 2, i); _bd.scale.setScalar(.8 + r() * .5); _bd.updateMatrix(); BLATT.setMatrixAt(i, _bd.matrix); } BLATT.instanceMatrix.needsUpdate = true; }
// niebla baja a la deriva
const NEBT = canvasTex(256, 256, (c, w, h) => { const r = RNG(9); for (let i = 0; i < 16; i++) { const x = w * (.26 + r() * .48), y = h * (.36 + r() * .28), rr = w * (.12 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const NEB = Array.from({ length: 44 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: NEBT, transparent: true, depthWrite: false, fog: false })); s.userData.noAO = true; return P_(s); });
function nebel(L, c, r, o = {}) { const n = o.n ?? 26; NEB.forEach((s, i) => { if (i >= n) return; const R = RNG(i * 13 + 5); R(); const a = R() * 6.283, d = r * Math.sqrt(R() * .9 + .08), sz = (o.s ?? 20) * (.7 + R() * .7); const x = c.x + Math.cos(a) * d + Math.sin(L.T * .12 + i) * 5 + ((L.T * (o.v ?? .9)) % 8), z = c.z + Math.sin(a) * d; s.visible = true; s.position.set(x, sz * .27 + (o.y ?? 0) + R() * (o.h ?? 2), z); s.scale.set(sz * 1.7, sz * .62, 1); s.material.rotation = Math.sin(L.T * .1 + i) * .12; const cd = Math.hypot(camera.position.x - x, camera.position.z - z); s.material.color.setRGB(...(o.col ?? NCOL)); s.userData.op = (o.op ?? .5) * (.6 + R() * .5); }); }
let NCOL = [.8, .85, .95]; const nebelFade = () => NEB.forEach(s => { if (!s.visible) return; const d = camera.position.distanceTo(s.position); s.material.opacity = s.userData.op * clamp((d - 7) / 12); });

// ---------- ambiente ----------
const BIRDS = bandada(scene, 9);
const cielo = (top, mid, hor, o = {}) => { SU.top.value.setRGB(...top); SU.mid.value.setRGB(...mid); SU.hor.value.setRGB(...hor); SU.cloud.value = o.cloud ?? .5; SU.starK.value = o.star ?? 0; SU.moonK.value = o.moon ?? 0; SU.sunK.value = o.sunK ?? 1; SU.sunCol.value.setRGB(...(o.sc ?? [1, .97, .9])); SU.dunkel.value.setRGB(...(o.dk ?? [.5, .58, .72])); SU.sunDir.value.copy(SUNV).normalize(); };
const mond = (x = -160, y = 330, z = -900, r = .05) => { SU.moonDir.value.set(x, y, z).normalize(); SU.mR.value = r; };
let _M0; let MODE = 'day', BIRDSON = 0, SNOWK = 0;
const winLit = k => LITWIN.forEach(m => m.emissiveIntensity = k);
// día de otoño: sol dorado lateral, sombras largas, cielo azul con cúmulos
function day(o = {}) { MODE = 'day'; HI.sky.visible = true; SUNV = V(...(o.sun ?? [-85, 100, 95])); renderer.toneMappingExposure = o.exp ?? 1.08; cielo([.055, .23, .6], [.24, .5, .84], [.74, .83, .9], { cloud: o.cloud ?? .55, sunK: .8 });
  hemi.intensity = .7; hemi.color.setRGB(.74, .86, 1); hemi.groundColor.setRGB(.5, .42, .3); sun.intensity = 3.5; sun.color.setRGB(1, .87, .66); rim.intensity = 1.3; rim.color.setRGB(1, .88, .68);
  scene.fog.color.setRGB(.7, .78, .85); scene.fog.density = o.fog ?? .0011; FILL.intensity = o.fill ?? 0; setEnv('day', .4); winLit(.1); LAMPM.emissiveIntensity = .15; rotlicht(0); BIRDSON = 1; LAUBK = o.laub ?? .6; }
function dusk(o = {}) { day(o); MODE = 'dusk'; SUNV = V(...(o.sun ?? [-100, 58, 80])); sun.color.setRGB(1, .56, .28); sun.intensity = 3.4; cielo([.07, .09, .3], [.42, .24, .42], [1, .5, .22], { cloud: o.cloud ?? .7, sc: [1, .6, .36], dk: [.26, .19, .36], sunK: .7, star: .25 }); hemi.color.setRGB(.66, .62, 1); hemi.groundColor.setRGB(.46, .34, .36); hemi.intensity = .85; scene.fog.color.setRGB(.6, .38, .38); rim.color.setRGB(1, .5, .3); rim.intensity = 2; renderer.toneMappingExposure = o.exp ?? 1.12; setEnv('eve', .4); winLit(.9); LAMPM.emissiveIntensity = 1; BIRDSON = 0; }
// noche del juego: luna fría y nítida, sombras azules; el rojo sale solo de las farolas (charcos de luz), sin halos
function night(fill = 20, o = {}) { MODE = 'night'; HI.sky.visible = true; const rk = o.rot ?? 1; SUNV = V(...(o.sun ?? [-70, 110, 70])); renderer.toneMappingExposure = o.exp ?? 1.32; cielo([.008, .02, .075], [.025, .06, .17], [.09, .12, .24], { cloud: o.cloud ?? .42, star: 1, moon: 1, sc: [.4, .47, .66], dk: [.035, .05, .11], sunK: 0 });
  hemi.intensity = .95; hemi.color.setRGB(.42, .56, 1); hemi.groundColor.setRGB(.2, .2, .3); sun.intensity = 2.5; sun.color.setRGB(.56, .7, 1); rim.intensity = 2.2; rim.color.setRGB(lerp(.6, 1, rk), lerp(.7, .26, rk), lerp(1, .16, rk));
  scene.fog.color.setRGB(.055, .075, .16); scene.fog.density = o.fog ?? .0034; FILL.intensity = fill; FILL.color.setRGB(1, .88, .78); setEnv('night', .4); winLit(.95); LAMPM.emissiveIntensity = 1.1; rotlicht(rk); BIRDSON = 0; LAUBK = o.laub ?? .5; }
function morgen(o = {}) { day({ sun: [-105, 66, 80], ...o }); cielo([.1, .27, .62], [.44, .55, .78], [1, .78, .56], { cloud: o.cloud ?? .6, sc: [1, .86, .7], dk: [.5, .5, .66], sunK: .8 }); sun.color.setRGB(1, .78, .52); hemi.color.setRGB(.8, .84, 1); scene.fog.color.setRGB(.84, .74, .66); scene.fog.density = o.fog ?? .0018; setEnv('cold', .4); winLit(.4); }
function innen(o = {}) { MODE = 'in'; HI.sky.visible = false; scene.fog.density = .0001; BIRDSON = 0; LAUBK = 0; rotlicht(o.rot ?? 0); SNOWK = 0; SUNV = V(...(o.sun ?? [-60, 110, 90])); renderer.toneMappingExposure = o.exp ?? 1.06; hemi.intensity = o.h ?? .8; hemi.color.setRGB(...(o.hc ?? [1, .94, .86])); hemi.groundColor.setRGB(.5, .4, .34); sun.intensity = o.s ?? 1.4; sun.color.setRGB(1, .9, .76); rim.intensity = 1.2; rim.color.setRGB(1, .84, .6); FILL.intensity = o.fill ?? 30; FILL.color.setRGB(1, .9, .76); setEnv(o.env ?? 'room', .5); winLit(1); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const c of SUCHER) { c.props.mask.visible = true; c.props.kap.visible = true; c.props.haar.visible = false; attach(c.props.mask, c.head, [0, .56, .62], [0, 0, 0], .9); c.props.saum.forEach((k, j) => { const a = k.userData.a; k.rotation.order = 'YXZ'; k.rotation.set(-.1 - Math.sin(NOWT * 2.6 + j) * .03, a, 0); }); } for (const c of POOL) if (c.props.ranzen) c.props.ranzen.visible = false;
  ST.T.zeit(8, 0); ST.T.licht(.1); SP.zu(0); VS.zu(0); VS.FW.visible = false; VS.OUT.visible = false; HM.tuer(0); OM.tuer(0); OM.pendel(0); TONNE.userData.deckel(0); SEITE.zeig(); SEITEK.zeig(); LAMP.intensity = 0; LAMP.color.setHex(0xffb468); LAMP.distance = 50; ROT.forEach(l => { l.intensity = 0; l.color.setHex(0xff3a1c); }); SNOWK = 0; LAUBK = 0; K2.fensterlicht('nacht');
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; SPARK.count = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.22; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; BIRDSON = 0; SHAKE = 0; DOF = 1; day(); }
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; const FX2D = []; let NOWT = 0;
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
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.set(.42 * s, .62 * s, .42 * s); } };
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RN(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((1.4 + t * 4) * s * (.8 + r() * .5)); d.material.opacity = .5 * (1 - t / 1.2) ** 1.5; }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; if (c.props.rockG) { c.props.rockG.rotation.x = -1.2; c.props.rockG.position.set(0, .1, .05); c.props.rockG.scale.set(1, .5, .8); } return c; }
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
  else if (m === 'laugh') { const j = Math.abs(Math.sin(L.T * 9 + i)); actuar(c, 0, [[0, i % 2 ? { aRx: 1.6, aRz: .05, aRe: .1, aLx: .9, aLz: -.4, aLe: 1.6, lean: .12 + j * .08, headX: -.1 } : { aLx: 1.1, aRx: 1.1, aLz: -.3, aRz: -.3, aLe: 1.8, aRe: 1.8, lean: .2 + j * .15, crouch: .05 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'kneel') { actuar(c, 0, [[0, { crouch: .9, lLx: 1.3, lLk: 1.6, lRx: -.2, lRk: 1.6, lean: .3, headX: .3, aLx: .3, aRx: .3 }]], { T: L.T }); cara(c, T, { expr: 'neutral' }); }
  else if (m === 'back') { actuar(c, 0, [[0, GEST.recoil]], { T: L.T }); cara(c, T, { expr: 'worried', mouth: 'o' }); c.root.position.x += Math.sin(c.root.rotation.y) * -L.lt * 2; c.root.position.z += Math.cos(c.root.rotation.y) * -L.lt * 2; }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'sitb') { sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: .4, aRx: .4, aLe: .6, aRe: .6, headY: Math.sin(L.T * .9 + i) * .3 }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); }
  else if (m === 'sitcheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); sit(c, x, o.seat ?? 2.4, z, ry, L, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3 }); laughF(c, T); }
    else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
// plano medio/entero de un personaje: cámara delante (yaw relativo a su ry), centro a la altura del pecho
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 4.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const _hb = new THREE.Box3(); function heightTo(ch, m) { ch.root.updateMatrixWorld(true); _hb.makeEmpty(); ch.root.traverseVisible(o => { if (o.isMesh && o !== ch.blob) _hb.expandByObject(o, false); }); const t = _hb.max.y - ch.root.position.y; ch.root.scale.multiplyScalar(m * M2U / t); return ch; }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
// ---------- escenarios por plano ----------
const FACES = []; function clearFaces() {}
const updFlags = () => {};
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
  else if (b.kind === 'mult') { c.font = `400 64px Lilita`; const w = c.measureText(b.text).width + 110; c.fillStyle = 'rgba(14,16,28,.88)'; c.beginPath(); c.roundRect(-w / 2, -46, w, 92, 18); c.fill(); c.lineWidth = 7; c.strokeStyle = b.col || '#ffd23f'; c.stroke();
    c.save(); c.translate(-w / 2 + 44, 0); c.rotate(-.8); c.fillStyle = '#e8eef4'; c.fillRect(-5, -28, 10, 40); c.fillStyle = b.col || '#ffd23f'; c.fillRect(-14, 10, 28, 7); c.fillRect(-4, 16, 8, 14); c.restore();
    c.fillStyle = b.col || '#ffd23f'; c.textAlign = 'left'; c.fillText(b.text, -w / 2 + 84, 4); }
  c.restore(); }
// ---------- HUD de juego (paneles de neón como en la referencia; siempre en la zona segura y 300–700) ----------
const NEON = { y: '#ffe23a', g: '#3aff8a', r: '#ff3a4a', p: '#d84aff', c: '#3ae8ff', o: '#ffa03a' };
function panel(title, value, col = 'y', k = 1, o = {}) { if (k <= 0) return; FX2D.push(c => { const s = spring(clamp(k) * 1.4), cx = W / 2, cy = o.y ?? H * .17, w = o.w ?? 640, h = value ? 200 : 120, nc = NEON[col] || col;
  c.save(); c.translate(cx, cy); c.scale(s, s); c.globalAlpha = o.a ?? 1;
  c.shadowColor = nc; c.shadowBlur = 34; c.fillStyle = 'rgba(16,18,30,.86)'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowBlur = 24; c.lineWidth = 7; c.strokeStyle = nc; c.stroke();
  c.shadowBlur = 0; c.lineWidth = 12; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(sx * w / 2, sy * (h / 2 - 34)); c.lineTo(sx * w / 2, sy * h / 2); c.lineTo(sx * (w / 2 - 34), sy * h / 2); c.stroke(); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `400 ${value ? 44 : 54}px Lilita`; c.fillStyle = nc; c.fillText(title, 0, value ? -h / 2 + 46 : 4);
  if (value) { c.fillStyle = nc; c.fillRect(-w * .32, -h / 2 + 78, w * .64, 4); c.font = `400 ${o.vs ?? 92}px Lilita`; c.lineWidth = 10; c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(value, 0, 36); c.fillStyle = o.vc || '#ffffff'; c.fillText(value, 0, 36); }
  c.restore(); }); }
// etiqueta ×N sobre un arma (3D → pantalla)
const mult = (text, w3, k, col) => BAD_.push({ kind: 'mult', text, w3, col, s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
// número que sube de a a b (formato alemán)
const fmt = v => v >= 1000 ? Math.round(v).toLocaleString('de-DE') : v >= 10 ? Math.round(v).toString() : v.toFixed(2).replace('.', ',').replace(/0$/, '').replace(/,$/, '');
const countUp = (a, b, k, e = easeOut) => fmt(lerp(a, b, e(clamp(k))));
// ---------- espada en la mano ----------
// grip: la espada sale del puño hacia delante/arriba; rx inclina la hoja
function holdSw(sw, ch, side = 'R', rx = 1.4, o = {}) { const h = (side === 'L' ? ch.aL : ch.aR).hand; attach(sw, h, [0, -.34, .12], [PI - rx, 0, o.rz ?? 0], o.s ?? 1); return sw; }
// golpe con la espada: k 0 = arriba (preparado), .4 = impacto, 1 = recuperado
const swingP = (k, ex = {}) => { const a = k < .35 ? lerp(.9, 2.9, easeOut(k / .35)) : k < .5 ? lerp(2.9, .2, easeIn((k - .35) / .15)) : lerp(.2, .7, easeOut((k - .5) / .5)); return { aRx: a, aRz: .1, aRe: .4, aLx: .5, aLe: 1, lean: k > .35 && k < .7 ? .22 : -.05, twist: k < .35 ? -.25 : .2, lLx: .4, lRx: -.3, lRk: .3, crouch: .1, ...ex }; };
const guardP = (ex = {}) => ({ aRx: 1.2, aRz: -.15, aRe: 1.1, aLx: .9, aLz: -.3, aLe: 1.4, lLx: .35, lRx: -.3, lRk: .25, crouch: .18, lean: .06, ...ex });
const raiseP = (ex = {}) => ({ aRx: 3.0, aRz: .15, aRe: .1, aLx: .4, aLz: -.2, aLe: .5, headX: -.25, lean: -.08, ...ex });
// chispas instanciadas (golpes, magia); col = hex
const _fd = new THREE.Object3D(), _fc = new THREE.Color();
function sparks(L, c, t0, o = {}) { let n = SPARK.count; const r = RNG(o.seed ?? 5), t = L.lt - t0; if (t < 0 || t > (o.dur ?? 1)) return; _fc.setHex(o.col ?? 0xffd23f);
  for (let i = 0; i < (o.n ?? 60) && n < 900; i++, n++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1), v = (o.v ?? 8) * (.4 + r() * .8), k = 1 - Math.exp(-t * 4);
    _fd.position.set(c.x + Math.sin(b) * Math.cos(a) * v * k, c.y + Math.cos(b) * v * k * .7 + (o.up ?? 0) * t - (o.g ?? 6) * t * t, c.z + Math.sin(b) * Math.sin(a) * v * k); _fd.scale.setScalar(Math.max(.01, 1 - t / (o.dur ?? 1)) * (o.s ?? .35) * (.6 + r() * .6)); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); }
  SPARK.count = n; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = n > 0; }
// motas que flotan alrededor de un punto (aura de la espada)
function aura(L, c, col, n = 40, r0 = 1.5, seed = 3) { let k = SPARK.count; const r = RNG(seed); _fc.setHex(col);
  for (let i = 0; i < n && k < 900; i++, k++) { const a = r() * 6.283 + L.T * (.5 + r()), h = ((r() + L.T * .4) % 1), rr = r0 * (.4 + r() * .6); _fd.position.set(c.x + Math.cos(a) * rr, c.y + h * 4 - 1, c.z + Math.sin(a) * rr); _fd.scale.setScalar(.16 * (1 - h)); _fd.updateMatrix(); SPARK.setMatrixAt(k, _fd.matrix); SPARK.setColorAt(k, _fc); }
  SPARK.count = k; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; SPARK.visible = true; }
// trozos de roca que saltan (golpes contra golems/peñasco)
function rocks(L, c, t0, n = 10, s = 1) { ROCKS.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 7 + 2), t = L.lt - t0; if (t < 0 || t > 1.6) return; const a = r() * 6.283, v = (5 + r() * 6) * s; let y = c.y + (6 + r() * 5) * t - 14 * t * t; if (y < .4) y = .4;
  show(m, c.x + Math.cos(a) * v * t, y, c.z + Math.sin(a) * v * t, t * 6 + i, s * (.6 + r() * .6)); }); }
// gotas de baba del slime
const KEY = /^(Verstecken|Mama|verraten|Leben|gefunden|acht|Laternen|rot|Sucher|Elf|Piratenschiff|roten|Gummistiefeln|Gummistiefel|Papiertonne|Papa|Maske|Junge|zweite|Laterne|Leer|Sicher|Frieda|weg|Kisten|Fußballpokale|ausgeräumt|Zahnbürste|Oskar|achtzehn|Drei|Versteck|Till|Namen|Nele|Turnhalle|Dienstbuch|Adressen|Standuhr|Hühnerstall|Gewächshaus|Adresse|Gartenlaube|Brandt|Spielplatz|eingekreist|Datum|Abholen|Reihe|mitnehmen|Bruder|nie|Liste|niemals|Unterschrift|Zeugnis|Katrin|Gleiches|Hause|Kartoffeln|Seite|Messer|nickte|holen|Möglichkeiten|du|Schwester)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas de VERSTECKEN =====
const at_ = X => (x, z, y = 0) => V(X + x, y, z); const S_ = at_(SPX), V_ = at_(VSX), H_ = at_(HMX), Z_ = at_(ZIX), C_ = at_(SHX), T_ = at_(THX), J_ = at_(GTX), O_ = at_(OMX), P0_ = at_(PAX);
const TAG = { day, dusk, night, morgen }; const licht = (m, o) => m === 'night' ? night(o.fill ?? 26, o) : TAG[m]({ fill: 14, ...o });
const rotL = (i, x, y, z, k = 75) => { ROT[i].position.set(x, y, z); ROT[i].intensity = k; };
// calle: cx,cz = centro de la acción
const st = (m, o = {}) => { use('ST'); licht(m, o); const c = o.c ?? V(0, 0, 0); if (m === 'night') { ST.T.licht(.75); const L6 = [47, 24, 1, -22, -45, -68].map((z, i) => [z, i % 2 ? -1 : 1]).sort((a, b) => Math.abs(a[0] - c.z) - Math.abs(b[0] - c.z)); L6.slice(0, 2).forEach(([z, s], i) => rotL(i, s * 9.6, 8.6, z)); } sh(c, o.sh ?? 34); };
const sp = (m, o = {}) => { use('SP'); licht(m, o); if (m === 'night') { rotL(0, SPX - 14, 8.6, 14); rotL(1, SPX + 16, 8.6, 12); } SP.SW.forEach((q, i) => { q.rotation.x = Math.sin(NOWT * 1.5 + i) * .14; }); sh(o.c ?? S_(0, 8), o.sh ?? 36); };
// escondite por dentro; o.vorn = se ve la pared con la escotilla (cámara mira hacia fuera)
const vs = (o = {}) => { use('VS'); if (o.vorn) { night(o.fill ?? 12, { moon: false, laub: 0, ...o }); VS.FW.visible = VS.OUT.visible = true; rotL(0, VSX - 7, 8.4, 19, 80); } else { innen({ h: .62, s: o.s ?? .8, fill: o.fill ?? 14, hc: [1, .84, .7], exp: 1.12, ...o }); if (o.rot) rotL(0, VSX + 2, 4, 9, o.rot); } LAMP.position.set(VSX + 2.4, 3.4, -.6); LAMP.intensity = o.lamp ?? 26; LAMP.color.setHex(0xffc080); sh(V_(0, 0), 14); };
const hm = (o = {}) => { use('HM'); SETS.HM.vor.visible = !!o.vor; innen({ h: .95, s: 1.3, fill: 24, exp: 1.04, hc: [1, .97, .92], ...o }); K2.fensterlicht(o.f ?? 'nacht'); LAMP.position.set(HMX + (o.lx ?? 5.4), 8.2, o.lz ?? -1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe0b8); sh(o.c ?? H_(0, -3), o.sh ?? 26); };
const zi = (o = {}) => { use('ZI'); innen({ h: .75, s: 1, fill: 18, hc: [.86, .9, 1], exp: 1.05, ...o }); K2.fensterlicht(o.f ?? 'nacht'); LAMP.position.set(ZIX, 8.6, 1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe4c0); sh(Z_(0, -2), 22); };
const sc = (o = {}) => { use('SH'); licht(o.m ?? 'morgen', { sun: [-50, 120, 80], exp: 1.32, fill: 30, ...o }); sh(o.c ?? C_(0, 0), o.sh ?? 32); };
const th = (o = {}) => { use('TH'); licht(o.m ?? 'day', { sun: [-60, 110, 90], ...o }); sh(o.c ?? T_(-6, 0), o.sh ?? 26); };
const gt = (o = {}) => { use('GT'); licht(o.m ?? 'day', o); sh(o.c ?? J_(0, 0), o.sh ?? 30); };
const om = (o = {}) => { use('OM'); SETS.OM.pk.visible = true; innen({ h: .95, s: 1.3, fill: 24, exp: 1.05, hc: [1, .97, .92], ...o }); K2.fensterlicht(o.f ?? 'abend'); LAMP.position.set(OMX + (o.lx ?? 0), 8, -1); LAMP.intensity = o.lamp ?? 80; LAMP.color.setHex(0xffe0b8); OM.pendel(Math.sin(NOWT * 4.5) * .2); sh(O_(0, -4), 22); };
// página sobre la mesa: centro (fila) y luz
const pa = (o = {}) => { use('PA'); innen({ h: .8, s: 1.5, fill: 0, exp: 1.02, sun: [-60, 90, 40], ...o }); LAMP.position.set(PAX - 7, 9, -4); LAMP.intensity = 60; LAMP.color.setHex(0xffe8cc); show(SEITE, PAX, .05, 0).rotation.set(-Math.PI / 2, 0, o.rz ?? -.04); SEITE.zeig(o.z ?? {}); sh(P0_(0, 0), 14); };
const YP = [330, 510, 690, 870, 1050].map(y => (y - 700) / 100);   // z de cada fila de la página en PA
// Sucher: abrigo con vuelo al andar; linterna en la mano; o.mask 'on' | 'off' (en la otra mano) | 'up'
const saum = (c, v = 0, i = 0) => c.props.saum.forEach((k, j) => { const a = k.userData.a, f = Math.cos(a); k.rotation.set(-.1 - v * (.16 + Math.max(0, -f) * .32) - Math.sin(NOWT * 9 + j * .8 + i) * .13 * v, a, 0); });
const LICHTM = () => { LAMP.color.setHex(0xffb050); LAMP.distance = 34; };
const lat = (c, n = 0, side = 'R', k = 34, off = 0) => POST.push(() => { const m = handW(c, side); const g = [...LAT, LATX][n]; show(g, m.x, m.y - .85, m.z, c.root.rotation.y, 1.35); g.rotation.x = Math.sin(NOWT * 5 + n) * .1; if (k && !off) { LICHTM(); LAMP.position.set(m.x + Math.sin(c.root.rotation.y) * .8, m.y - 1.2, m.z + Math.cos(c.root.rotation.y) * .8); LAMP.intensity = k; } });
const LP = { lean: .1, aRx: 1.25, aRz: .12, aRe: .35, aLx: .15, aLz: .1, aLe: .3 };
const maskOff = (c, side = 'L') => { c.props.mask.visible = false; if (side) POST.push(() => { const m = handW(c, side); show(MASKE, m.x, m.y - .3, m.z, c.root.rotation.y + .3, 1.05); }); };
const kapOff = c => { c.props.kap.visible = false; c.props.haar.visible = true; };
// el Sucher anda: de p0 a p1 (V) en todo el plano
const geht = (c, L, p0, p1, i = 0, ex = {}, v = 1) => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 9 + i)) * .1, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, gehP(L.T, i, ex)]], { T: L.T }); if (c.props.saum) saum(c, v, i); return c; };
const rennt = (c, L, p0, p1, i = 0, ex = {}, e = 'worried') => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 13 + i)) * .3, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, lauP(L.T, i, ex)]], { T: L.T }); cara(c, L.T + i, { expr: e, mouth: 'o' }); return c; };
const HOCK = { crouch: 1.0, lLx: 1.75, lRx: 1.6, lLk: 2.0, lRk: 1.9, lean: .3, aLx: 1.0, aRx: 1.0, aLz: -.3, aRz: -.3, aLe: 1.3, aRe: 1.3 };   // en cuclillas abrazando las rodillas
const hockt = (c, L, x, y, z, ry, ex = {}, e = 'worried', em) => { put(c, x, y, z, ry); actuar(c, 0, [[0, { ...HOCK, ...ex }]], { T: L.T, weight: false }); cara(c, L.T, { expr: e, mouth: em }); return c; };
// sentado en el suelo del escondite
const boden_ = (c, L, x, z, ry, ex = {}, e = 'worried', em) => { sit(c, x, .1 + .1, z, ry, L, { lLx: 1.45, lRx: 1.45, lLk: .5, lRk: .7, aLx: .7, aRx: .7, aLz: -.1, aRz: -.1, aLe: .7, aRe: .7, ...ex }); cara(c, L.T, { expr: e, mouth: em }); return c; };
const cx = (X, a, b, k, e) => { const q = [...a], r = [...b]; q[0] += X; q[3] += X; r[0] += X; r[3] += X; cm(q, r, k, e); };   // cámara en coordenadas del escenario
const RN = s => { const r = RNG(s * 7919 + 131); r(); r(); r(); return r; };
const A = (c, L, p, e) => { actuar(c, 0, [[0, p]], { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const AA = (c, L, seq, e) => { actuar(c, L.lt, seq, { T: L.T }); if (e) cara(c, L.T, typeof e === 'string' ? { expr: e } : e); return c; };
const handW = (c, s = 'R') => { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); };
const trag = (o, c, d = [0, .3, .2], s = 1, ry = 0) => POST.push(() => { const m = handW(c, 'R').add(handW(c, 'L')).multiplyScalar(.5), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const inR = (o, c, d = [0, .3, .2], s = 1, side = 'R', ry = 0) => POST.push(() => { const m = handW(c, side), a = c.root.rotation.y; show(o, m.x + Math.sin(a) * d[2] + Math.cos(a) * d[0], m.y + d[1], m.z + Math.cos(a) * d[2] - Math.sin(a) * d[0], a + ry, s); });
const TRAG = { aLx: 1.15, aRx: 1.15, aLz: -.12, aRz: -.12, aLe: .7, aRe: .7 }, HOCHK = { aLx: 2.5, aRx: 2.5, aLz: -.1, aRz: -.1, aLe: .5, aRe: .5 };
const PUSH = { aLx: 1.5, aRx: 1.5, aLe: .25, aRe: .25, lean: .3, headX: -.15 };
const gehP = (T, i, ex = {}) => ({ ...walkP(T, i), ...ex }), lauP = (T, i, ex = {}) => ({ ...runP(T, i), ...ex });
const ueber = (k, a, b, h) => { const p = a.clone().lerp(b, k); p.y += Math.sin(k * PI) * h; return p; };
const hop = (L, i = 0, v = 7, h = .3) => Math.abs(Math.sin(L.T * v + i)) * h;
const voll = (c, L, y0 = .25, y1 = .1, d0 = 15.5, d1 = 14, p = .08) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 2.9);
const halb = (c, L, y0 = .3, y1 = .15, d0 = 10, d1 = 8.8, p = .05) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.2);
const nah = (c, L, y0 = .2, y1 = .1, d0 = 6.6, d1 = 5.8, p = .02) => onBody(c, d0, y0, p, 42, L.k, d1, y1, 4.75);
const stern = (p, k, s = 1, col = '#ffffff') => { if (k <= 0 || k >= 1) return; FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; const R = Math.sin(k * PI) * 70 * s; c.save(); c.translate(x, y); c.rotate(k * .9); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = i % 2 ? R * .16 : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); }); };
const rand = (L, k, r = .5) => { const b = Math.pow(Math.max(0, Math.sin(L.T * 7.6)), 6) * .16 * r, a = clamp(k + b); FX2D.unshift(c => { const g = c.createRadialGradient(W / 2, H * .42, H * lerp(.36, .2, a), W / 2, H * .45, H * lerp(.74, .56, a)); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, `rgba(4,2,10,${(.95 * a).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const stampf = (L, ts, k = 1.6) => { for (const t of ts) { const d = L.lt - t; if (d >= 0 && d < .24) SHAKE = Math.max(SHAKE, k * (1 - d / .24)); } };
const seg = (L, a, b, e = easeInOut) => e(clamp((L.lt - a) / (b - a)));
const volk = (L, cx, cz, n, r0, r1, mode, o = {}) => crowdAt(L, cx, cz, n, r0, r1, o.seed ?? 5, { mode, list: VOLK, gap: 1, ...o });
const WELLE = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.userData.nosh = m.userData.noAO = true; const g = P_(new THREE.Group()); m.rotation.x = -PI / 2; g.add(m); g.M = m; return g; });
const ring = (L, c, t0, o = {}) => { const t = (L.lt - t0) / (o.dur ?? .45); if (t <= 0 || t >= 1) return; const w = WELLE.find(g => !g.visible); if (!w) return; show(w, c.x, c.y + .12, c.z, 0, .5 + easeOut(t) * (o.r ?? 10)); w.M.material.color.setHex(o.col ?? 0xffffff); w.M.material.opacity = (1 - t) * (o.a ?? .8); };
const spritz = (L, c, t0, o = {}) => sparks(L, c, t0, { n: 130, v: 11, s: .25, up: 9, g: 13, dur: .85, col: 0xf4f9ff, seed: 12, ...o });
const tempo = (L, a = 1, cy = .45) => { if (a <= .02) return; const r = RNG(Math.floor(L.T * 30) + 3); FX2D.push(c => { c.save(); c.translate(W / 2, H * cy); c.fillStyle = `rgba(255,255,255,${(.5 * a).toFixed(3)})`; for (let i = 0; i < 34; i++) { const g = r() * 6.283, r0 = W * (.62 + r() * .3), w = .006 + r() * .012; c.beginPath(); c.moveTo(Math.cos(g) * r0, Math.sin(g) * r0); c.lineTo(Math.cos(g - w) * H, Math.sin(g - w) * H); c.lineTo(Math.cos(g + w) * H, Math.sin(g + w) * H); c.fill(); } c.restore(); }); };
const blitz = (L, t0, a = .5) => { const t = L.lt - t0; if (t >= 0 && t < .12) grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * (1 - t / .12)); };
// ---------- atajos de plano ----------
const F_ = (c, L, d0 = 6.6, d1 = 5.6, side = 0, dy = 0) => onFace(c, d0, dy, side, 40, L.k, d1);
const lauf = (L, list, e = 'shock') => list.forEach(([c, x0, z0, x1, z1], i) => { rennt(c, L, V(x0, 0, z0), V(x1, 0, z1), i * 1.7, {}, e); });
const steht = (c, L, x, z, ry, pose = {}, e = 'neutral') => { put(c, x, 0, z, ry); A(c, L, pose, e); if (c.props.saum) saum(c, .15); return c; };
const such_ = (c, L, x, z, ry, n = 0, k = 34, pose = {}) => { put(c, x, 0, z, ry); A(c, L, { ...LP, ...pose }); saum(c, .25, n); lat(c, n, 'R', k, !k); return c; };
const pg = (L, r0, r1, h0, h1, z = {}, x0 = 0, x1 = 0, e) => { pa({ z }); if (x0 || x1) { h0 = Math.max(h0 * 1.12, 22.6); h1 = Math.max(h1 * 1.12, 21.4); x0 *= .08; x1 *= .08; } if (!x0 && !x1) { h0 *= 1.24; h1 *= 1.24; } cx(PAX, [x0, h0, r0 + h0 * .16, x0, 0, r0 + h0 * .055, 42], [x1, h1, r1 + h1 * .1, x1, 0, r1 + h1 * .055, 42], L.k, e); };
const mk_y = (L, i, t0 = .1) => { const k = seg(L, t0, t0 + .3); if (k > 0) FX2D.push(c => { const a = proj(V(PAX - 4.4, .12, YP[i] - .62)), b = proj(V(PAX + 4.6, .12, YP[i] + .78)); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,214,60,.75)'; c.beginPath(); c.roundRect(a[0], a[1], (b[0] - a[0]) * k, b[1] - a[1], 18); c.fill(); c.restore(); }); };
const loecher = () => FX2D.unshift(g => { const y0 = H * .115, y1 = H * .8, r = 46; g.save(); g.beginPath(); g.rect(0, 0, W, H); g.roundRect(34, y0, W - 68, y1 - y0, r); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#1c56b4'); q.addColorStop(.11, '#2f74dc'); q.addColorStop(.8, '#2a68c8'); q.addColorStop(1, '#123a80'); g.fillStyle = q; g.fill('evenodd'); g.lineWidth = 16; g.strokeStyle = '#0f3576'; g.beginPath(); g.roundRect(34, y0, W - 68, y1 - y0, r); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#6ea4f4'; g.beginPath(); g.roundRect(22, y0 - 12, W - 44, y1 - y0 + 24, r + 10); g.stroke(); g.fillStyle = 'rgba(8,26,60,.35)'; for (let i = 0; i < 9; i++) g.fillRect(90 + i * 104, H * .845, 60, 10); g.restore(); });   // rendija de la Papiertonne
const spalt = L => loecher();
Object.assign(GEST.hug_self, { aLx: .8, aRx: .8, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, headX: .08 }); Object.assign(GEST.slump, { lean: .16, headX: .16 }); Object.assign(GEST.think, { aLx: .5, aLz: -.3, aLe: 1.1 }); Object.assign(GEST.hold, { aLx: 1.05, aRx: 1.05, aLe: .6, aRe: .6 }); Object.assign(GEST.hands_head, { aLe: 1.7, aRe: 1.7 });
const Fs = (c, L, ...a) => { for (const m of MAIN) if (m !== c) m.root.visible = false; F_(c, L, ...a); };

shot(0,'',null,L=>{});


// ---------- transiciones, sonidos, render ----------
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .45, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: s.t0 < 8 ? 1.7 : 1.1, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: s.t0 < 8 ? 1.7 : 1.1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .9 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  NOWT = T; hideAll(); SHAKE = 0; BAD_.length = 0; updFlags(T); SU.t.value = T; mond(); s.fn(L); while (POST.length) POST.shift()(); nebelFade();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .62; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .32); bloom.enabled = false; }
  if (GRAY) grade.uniforms.sat.value = GRAY;
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .86, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e));  tempo(L, .8 * (1 - lt / .22)); }
  if (i === 0) { const k = clamp(T / .22); camera.fov *= lerp(1.45, 1, easeOut(k)); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  blaetter(T, ctr, LAUBK);
  if (BIRDS.update) BIRDS.update(T, camera.position.clone().addScaledVector(dir, 60).add(V(0, 25, 0)), (MODE === 'day') && BIRDSON ? 1 : 0);
  sun.castShadow = sun.intensity >= .45; HI.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0022 * clamp((26 - fd) / 14); bokeh.enabled = false; }
  composer.render(); BLUR = 0;
}
let BLUR = 0;
function renderAt(T) {
  const i = shotAt(T), s = S[i]; let tr = null, a = 0, ph = 0; const fO = (s.t1 - T) * FPS, fI = (T - s.t0) * FPS;
  if (s.tr && fO < TRW[s.tr] && i + 1 < S.length) { tr = s.tr; a = 1 - fO / TRW[s.tr]; ph = -1; } else if (i > 0 && S[i - 1].tr && fI < TRW[S[i - 1].tr]) { tr = S[i - 1].tr; a = 1 - fI / TRW[S[i - 1].tr]; ph = 1; }
  renderShot(i, T, tr, a);
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.translate(W / 2, H / 2); const a2 = a * a;
  if (tr === 'W') octx.translate(ph * a2 * W * .45, 0); if (tr === 'S') octx.translate(0, ph * a2 * H * .35);
  if (tr === 'Z') { const sc = ph < 0 ? 1 + a2 * .6 : 1 + a2 * .35; octx.scale(sc, sc); octx.filter = `blur(${(a * 3).toFixed(1)}px)`; }
  if (tr === 'R') { octx.rotate((ph < 0 ? 1 : -1) * a2 * .55); { const th = a2 * .55, sc = Math.cos(th) + 1.79 * Math.sin(th) + .01; octx.scale(sc, sc); } octx.filter = `blur(${(a * 3).toFixed(1)}px)`; }
  if (tr === 'C' && ph > 0) { const sc = 1 + a * .22; octx.scale(sc, sc); }
  if (tr === 'I') { octx.beginPath(); octx.arc(0, 0, Math.max(1, (1 - a2) * H * .62), 0, 7); octx.clip(); }
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  octx.restore(); octx.filter = 'none';
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }   // fundido a negro suave (momentos tristes)
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, scene, camera, renderer, SETS, till };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k);
  c.fillStyle = c.strokeStyle = stroke; c.lineWidth = lw; for (let i = 14; i > 0; i -= 2) c.strokeText(t, 0, i); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 14; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); }
function band(y0, y1, a0, a1) { const g = octx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(8,8,26,${a0})`); g.addColorStop(1, `rgba(8,8,26,${a1})`); octx.fillStyle = g; octx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
const SZ = [
  L => { sp('night', { c: S_(0, 10), sh: 26, fill: 40 }); SP.zu(1); put(such, SPX, .9, 9.4, 0); A(such, L, { ...LP, aLx: 2.5, aLz: .62, aLe: .75, aRx: 2.5, aRz: .62, aRe: .75, lean: .16, headX: .18 }); saum(such, .5); put(till, SPX, 0, 15.6, 0); till.root.scale.multiplyScalar(.86); A(till, L, { aLx: .9, aRx: .9, aLz: .1, aRz: .1, aLe: 1.5, aRe: 1.5, headX: -.04, crouch: .3 }, { expr: 'shock', eyes: 'wide', mouth: 'o' }); cx(SPX, [0, 3.2, 33, 0, 7.2, 8, 47], [0, 3.2, 33, 0, 7.2, 8, 47], 0); },
  L => { st('night', { c: V(0, 0, 14), sh: 28, fill: 42 }); [[SUCHER[1], -3.7, 6.4, .2], [SUCHER[0], 3.9, 6.4, -.2]].forEach(([c, x, z, r], i) => { put(c, x, 0, z, r); A(c, L, { ...LP, lean: .1 }); saum(c, .3); lat(c, i, i ? 'L' : 'R', 40); }); put(till, -1.35, 0, 15.4, .12); A(till, L, { aLx: 1.5, aRx: 1.5, aLz: .3, aRz: .1, aLe: 1.3, aRe: 1.3 }, { expr: 'terror', eyes: 'wide', mouth: 'o' }); put(nele, 1.9, 0, 15.8, -.14); A(nele, L, { aLx: 2.3, aLe: 1.9, aLz: -.1, aRx: .3 }, { expr: 'worried', eyes: 'wide' }); cx(0, [0, 3, 33, 0, 7, 8, 47], [0, 3, 33, 0, 7, 8, 47], 0); },
];
window.renderCover = async v => { for (const f of ['Bungee', 'Carter']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  await new Promise(r => setTimeout(r, 1500)); S[0].fn = SZ[v]; renderShot(0, 30, null, 0); renderShot(0, 30, null, 0); octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (v === 0) { band(0, 660, .7, 0); band(H, 1600, .6, 0); strokeTxt('SIE WISSEN', W / 2, 330, 122, 'Bungee', ['#ffffff', '#e6eefc'], '#0a1030', 24, -.02); strokeTxt('WO DU BIST', W / 2, 466, 134, 'Bungee', ['#ffb0a0', '#ff3a28', '#c00614'], '#2a0004', 28, -.02); }
  else { band(0, 660, .7, 0); band(H, 1600, .6, 0); strokeTxt('WER GEFUNDEN WIRD', W / 2, 330, 104, 'Carter', ['#ffffff', '#dff2ff'], '#04183a', 26, .02); strokeTxt('KOMMT NIE WIEDER', W / 2, 462, 122, 'Carter', ['#fff6a0', '#ffd020', '#ff8a10'], '#341000', 30, .02); } };

