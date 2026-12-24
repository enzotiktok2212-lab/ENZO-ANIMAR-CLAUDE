// BUMBUM — «Nesta cidade, todo mundo mora na bunda da Yasmin.» Versión en portugués de Brasil de potsdorf: cielo de pelos, hilo naranja neón, uña morada, escova de banho, freada, enchente y otra ciudad en el bolsillo.
// Mundo en powelt.js, reparto en povolk.js. Planos en src/p/*.js; armar.py los une en src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { himmel } from './vsnatur.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos } from '../recursos/recursos.js';
import { cargar, M_, G, shade, WINM, WINM2, LAMPM, glowM } from './vshaus.js';
import * as K2 from './powelt.js';
import * as BB from './bbwelt.js';
import { fahrzeug } from './vsmodelle.js';
import { schirm } from './trwelt.js';
import { makeFiete, makeOma, makeBruno, makeSabine, makeBML, makeBMR, makeBaecker, makeArzt, makeFeuer, makeKind, makeElter, makeCabel, makeAvo, makeTio, makeNoiva, makePadre, makeViz, PELOIDS } from './povolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces(); await document.fonts.load('400 40px Chewy'); await cargar(); await loadPelos(PELOIDS);
const DENTRO = new Image(); DENTRO.src = './src/dentro.jpg'; await DENTRO.decode().catch(() => {});   // la ciudad por dentro, para la lupa
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 180.62, U = W / 720;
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
const ENV = await loadEnv(renderer, ['autumn_park', 'qwantani_sunset_puresky', 'cobblestone_street_night', 'comfy_cafe', 'german_town_street']);
const ENVK = { day: ENV.german_town_street, cold: ENV.german_town_street, eve: ENV.qwantani_sunset_puresky, night: ENV.cobblestone_street_night, room: ENV.comfy_cafe, cafe: ENV.comfy_cafe };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const { ZBX, ARX, GCX, Z0, FX } = K2; const ST = K2.strasse(scene), ZB = K2.zuhause(scene), AR = K2.praxis(scene), GC = K2.strand(scene), JE = K2.jeans(scene), HA = K2.haare(scene), FD = K2.faden(scene), ME = K2.menge(scene);
const { BOX, ESX, SLX, KNX, BRIM } = BB; const BO = BB.bolso(scene), ES = BB.estudio(scene), SL = BB.sala(scene), KN = BB.joelho(scene), FL = BB.enchente(scene);
const LITWIN = [WINM, WINM2];
const SETS = { ST: ST.g, ZB: ZB.g, AR: AR.g, GC: GC.g, BO: BO.g, ES: ES.g, SL: SL.g, KN: KN.g }; for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const fiete = makeFiete(scene), oma = makeOma(scene), bruno = makeBruno(scene), sabine = makeSabine(scene), bml = makeBML(scene), bmr = makeBMR(scene), baecker = makeBaecker(scene), arzt = makeArzt(scene), feuer = [0, 1].map(i => makeFeuer(scene, i)), cabel = makeCabel(scene), avo = makeAvo(scene), tio = makeTio(scene), noiva = makeNoiva(scene), padre = makePadre(scene), viz = makeViz(scene);
const teo = fiete, vo = oma, yas = sabine, padeiro = baecker, pesq = bml, pdir = bmr;
for (const [c, f] of [[fiete, 'kid'], [oma, 'girl'], [bruno, 'hero'], [sabine, 'girl'], [bml, 'plain'], [bmr, 'plain'], [baecker, 'plain'], [arzt, 'plain'], [feuer[0], 'hero'], [feuer[1], 'plain'], [cabel, 'plain'], [avo, 'plain'], [tio, 'hero'], [noiva, 'girl'], [padre, 'plain'], [viz, 'plain']]) kitFace(c, f);
const KIDS = Array.from({ length: 10 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'girl', 'plain'][i % 6]));
const ELT = Array.from({ length: 8 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['girl', 'plain'][i % 2]));

const VOLK = []; for (let i = 0; i < 10; i++) { VOLK.push(KIDS[i]); if (ELT[i]) VOLK.push(ELT[i]); } const CR = VOLK, MAIN = [fiete, oma, bruno, sabine, bml, bmr, baecker, arzt, ...feuer, cabel, avo, tio, noiva, padre, viz], POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const FING = P_(K2.finger(null)), SCHL = P_(K2.schleife(null)), SCHLK = Array.from({ length: 14 }, () => P_(K2.schleife(null))), BETT = [0, 1, 2, 3].map(i => P_(K2.bett(null, i))), MATR = Array.from({ length: 9 }, (_, i) => P_(K2.matratze(null, i))), GUMMI = P_(K2.gummi(null)), DACH = [0, 1, 2, 3].map(i => P_(K2.dach(null, i))), HEMD = Array.from({ length: 24 }, (_, i) => P_(K2.hemd(null, i))), BREZ = Array.from({ length: 6 }, () => P_(K2.brezel(null))), SUPPE = P_(K2.suppe(null)), RAS = P_(K2.rasierer(null)), BUS = P_(K2.bus(null)), LEIN = Array.from({ length: 9 }, () => P_(K2.leine(null))), WAAG2 = P_(K2.waage(null, 0x2f8af0)), LKW = P_((() => { const g = G(null); fahrzeug(g, 0, 0, 0, 'van', 0xffffff, 0x2f8af0); return g; })()), FEUW = P_((() => { const g = G(null); fahrzeug(g, 0, 0, 0, 'van', 0xd8202a, 0xffffff); box(1, .4, 7, mat(0xd8dce4, { metalness: .7, roughness: .3 }), .05, g, 0, 6.4, 0); return shade(g); })()), NEUK = P_((() => { const g = G(null); box(5, 4.4, 4, mat(0xc8965a, { roughness: .95 }), .08, g, 0, 2.2, 0); const t = textPlane(4.2, 1.6, 336, 128, (c, w, h) => txt(c, 'BALANÇA NOVA', w / 2, h / 2, 42, '#3a2010'), .05); t.position.set(0, 2.4, 2.02); g.add(t); return shade(g); })()), RAKETE = Array.from({ length: 3 }, () => P_((() => { const g = G(null); cyl(.35, .35, 1.8, mat(0xe8303a), 14, g, 0, 0, 0); const c = new THREE.Mesh(new THREE.ConeGeometry(.45, .8, 14), mat(0xffd23f)); c.position.y = 1.3; g.add(c); cyl(.06, .06, 3, mat(0xb08a50), 6, g, .3, -1.6, 0); return g; })())), SCHI = {}; for (const [k, t, c, w, h] of [['ort', 'BUMBUM-|LÂNDIA', '#1f9a4a', 9, 4], ['nicht', 'NÃO|ENCOSTE!', '#d8202a', 7, 3.6], ['do', 'QUARTA', '#d8202a', 8, 2.4], ['laserS', 'DEPILAÇÃO|A LASER', '#d82a8a', 10, 4.6], ['bs', 'FEIJOADA', '#8a4a1a', 7, 1.8]]) SCHI[k] = P_(K2.schild(null, t, c, w, h));

const PAU = P_(BB.pau(null)), ESP = Array.from({ length: 10 }, (_, i) => P_(BB.espuma(null, i))), BOLH = Array.from({ length: 16 }, () => P_(BB.bolha(null))), FREA = P_(BB.freada(null)), ALT = P_(BB.altar(null)), CAD = P_(BB.cadeiras(null)), CAMR = P_(BB.camarao(null, 1)), CAMB = P_(BB.camarao(null, 0)), CHOC = P_(BB.chocolate(null)), PREND = Array.from({ length: 8 }, (_, i) => P_(BB.prendedor(null, [0xe8b060, 0xff5a7a, 0x5ac8f0, 0x8ad05a][i % 4]))), ESF = [0, 1, 2].map(() => P_(BB.esfregao(null))), LAS = P_(BB.laser(null)), KAL = P_(BB.calendario(null, 'SEGUNDA', '9:00|LASER')), KALQ = P_(BB.calendario(null, 'QUARTA', 'DIA DE|FEIJOADA')), MIC = P_(BB.microfone(null)), TES = P_(BB.tesoura(null)), CASA = [0, 1, 2, 3].map(i => P_((() => { const g = G(null); BB.casaBR(g, 0, 0, 0, { pl: [0xff8a6a, 0x5ac8d8, 0xffc24a, 0xc89af0][i], seed: i + 1, nr: 11 + i, w: 12, d: 10 }); return g; })())), BUKE = P_((() => { const g = G(null); for (let i = 0; i < 12; i++) { const a = i * 2.4, d = .1 + (i / 12) * .5; sphere(.24, mat([0xff5a8a, 0xffffff, 0xffd23f][i % 3], { roughness: .7 }), g, Math.cos(a) * d, .3 - d * .2, Math.sin(a) * d, 10, 8); } cyl(.1, .2, .9, mat(0x3a9a3a), 10, g, 0, -.3, 0); return shade(g); })());
const BOLHC = [0, 1].map(() => P_((() => { const g = G(null); sphere(1, new THREE.MeshPhysicalMaterial({ color: 0xff8ac0, roughness: .12, clearcoat: 1 }), g, 0, 0, 0, 28, 20); sphere(.16, mat(0xffffff), g, -.4, .5, .76, 10, 8); return shade(g); })()));
const FAIXA = P_((() => { const g = G(null), t = textPlane(46, 8.4, 1380, 252, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8203a'; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'CHEGA DE FEIJOADA!', w / 2, h / 2 + 6, 128, '#d8203a'); }, .05); g.add(t); box(46.4, 8.8, .2, mat(0xe8e0d0), .05, g, 0, 0, -.15); return shade(g); })());
const GAS = Array.from({ length: 40 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c, w, h) => { const r = RNG(4); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } }), color: 0x9ad83a, transparent: true, depthWrite: false, fog: false })); s.userData.noAO = true; return P_(s); });
const KAMM = P_(K2.kamm(null)), WICK = [0xff6ab0, 0x3ac0e0, 0xffc83a].map(c => P_(K2.wickler(null, c)));
const LUFT = [0xe8303a, 0xffc82a, 0x2f8af0, 0x4ac05a].map(c => P_((() => { const g = G(null), b = sphere(1.15, new THREE.MeshPhysicalMaterial({ color: c, roughness: .2, clearcoat: 1 }), g, 0, 0, 0, 24, 18); b.scale.y = 1.18; cyl(.02, .02, 5, mat(0xffffff), 5, g, 0, -3.7, 0); return shade(g); })())), TASCHL = P_((() => { const g = G(null); cyl(.2, .2, 1.4, mat(0x2a2e38, { roughness: .4 }), 14, g, 0, 0, 0).rotation.x = PI / 2; cyl(.36, .24, .4, mat(0xd8303a), 16, g, 0, 0, .8).rotation.x = PI / 2; cyl(.32, .32, .05, mat(0xfff4c0, { emissive: 0xffe890, emissiveIntensity: 1.5 }), 16, g, 0, 0, 1.0).rotation.x = PI / 2; return g; })());
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x6a2a9a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const PUFFT = canvasTex(128, 128, (c, w, h) => { const r = RNG(3); for (let i = 0; i < 9; i++) { const x = w * (.32 + r() * .36), y = h * (.32 + r() * .36), rr = w * (.16 + r() * .16); const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
const DUST = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFFT, color: 0xe8dcc8, transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });

const SPARK = new THREE.InstancedMesh(new THREE.SphereGeometry(.5, 6, 4), new THREE.MeshBasicMaterial({ toneMapped: false }), 900); SPARK.userData.noAO = true; SPARK.frustumCulled = false; scene.add(SPARK); P_(SPARK);
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const ROCKS = Array.from({ length: 14 }, (_, i) => P_(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + (i % 3) * .4, 0), mat(0xc4baa8, { roughness: .85, flatShading: true }))));
const LAMP = new THREE.PointLight(0xffbe82, 0, 50, 1.5); scene.add(LAMP);
const ROT = [0, 1].map(() => { const l = new THREE.PointLight(0xffc070, 0, 46, 1.5); scene.add(l); return l; });
// hojas al viento
const BLATT = (() => { const s = new THREE.Shape(); s.moveTo(0, -.3); s.quadraticCurveTo(.26, 0, 0, .34); s.quadraticCurveTo(-.26, 0, 0, -.3); const m = new THREE.InstancedMesh(new THREE.ShapeGeometry(s, 4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8 }), 46); const C = new THREE.Color(); for (let i = 0; i < 46; i++) m.setColorAt(i, C.setHex([0xff8ac0, 0xffffff, 0xffd23f, 0xff5a7a][i % 4])); m.frustumCulled = false; m.userData.noAO = true; m.castShadow = false; scene.add(m); return P_(m); })(); const _bd = new THREE.Object3D();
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
  scene.fog.color.setRGB(.7, .78, .85); scene.fog.density = o.fog ?? .0011; FILL.intensity = o.fill ?? 0; setEnv('day', .4); winLit(.1); LAMPM.emissiveIntensity = .15; BIRDSON = 1; LAUBK = o.laub ?? 0; }
function dusk(o = {}) { day(o); MODE = 'dusk'; SUNV = V(...(o.sun ?? [-100, 58, 80])); sun.color.setRGB(1, .56, .28); sun.intensity = 3.4; cielo([.07, .09, .3], [.42, .24, .42], [1, .5, .22], { cloud: o.cloud ?? .7, sc: [1, .6, .36], dk: [.26, .19, .36], sunK: .7, star: .25 }); hemi.color.setRGB(.66, .62, 1); hemi.groundColor.setRGB(.46, .34, .36); hemi.intensity = .85; scene.fog.color.setRGB(.6, .38, .38); rim.color.setRGB(1, .5, .3); rim.intensity = 2; renderer.toneMappingExposure = o.exp ?? 1.12; setEnv('eve', .4); winLit(.9); LAMPM.emissiveIntensity = 1; BIRDSON = 0; }
// noche del juego: luna fría y nítida, sombras azules; el rojo sale solo de las farolas (charcos de luz), sin halos
function night(fill = 20, o = {}) { MODE = 'night'; HI.sky.visible = true; const rk = o.rot ?? 1; SUNV = V(...(o.sun ?? [-70, 110, 70])); renderer.toneMappingExposure = o.exp ?? 1.32; cielo([.008, .02, .075], [.025, .06, .17], [.09, .12, .24], { cloud: o.cloud ?? .42, star: 1, moon: 1, sc: [.4, .47, .66], dk: [.035, .05, .11], sunK: 0 });
  hemi.intensity = .95; hemi.color.setRGB(.42, .56, 1); hemi.groundColor.setRGB(.2, .2, .3); sun.intensity = 2.5; sun.color.setRGB(.56, .7, 1); rim.intensity = 2.2; rim.color.setRGB(lerp(.6, 1, rk), lerp(.7, .26, rk), lerp(1, .16, rk));
  scene.fog.color.setRGB(.055, .075, .16); scene.fog.density = o.fog ?? .0034; FILL.intensity = fill; FILL.color.setRGB(1, .88, .78); setEnv('night', .4); winLit(.95); LAMPM.emissiveIntensity = 1.1; BIRDSON = 0; LAUBK = o.laub ?? 0; }
function morgen(o = {}) { day({ sun: [-105, 66, 80], ...o }); cielo([.1, .27, .62], [.44, .55, .78], [1, .78, .56], { cloud: o.cloud ?? .6, sc: [1, .86, .7], dk: [.5, .5, .66], sunK: .8 }); sun.color.setRGB(1, .78, .52); hemi.color.setRGB(.8, .84, 1); scene.fog.color.setRGB(.84, .74, .66); scene.fog.density = o.fog ?? .0018; setEnv('cold', .4); winLit(.4); }
function innen(o = {}) { MODE = 'in'; HI.sky.visible = false; scene.fog.density = .0001; BIRDSON = 0; LAUBK = 0; SNOWK = 0; SUNV = V(...(o.sun ?? [-60, 110, 90])); renderer.toneMappingExposure = o.exp ?? 1.06; hemi.intensity = o.h ?? .8; hemi.color.setRGB(...(o.hc ?? [1, .94, .86])); hemi.groundColor.setRGB(.5, .4, .34); sun.intensity = o.s ?? 1.4; sun.color.setRGB(1, .9, .76); rim.intensity = 1.2; rim.color.setRGB(1, .84, .6); FILL.intensity = o.fill ?? 30; FILL.color.setRGB(1, .9, .76); setEnv(o.env ?? 'room', .5); winLit(1); }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  HA.g.visible = false; JE.m.visible = false; JE.u.auf.value = 0; FD.g.visible = false; ME.g.visible = false; FL.g.visible = false; LEIN.forEach(l => l.material.color.setHex(0x2a7af0)); noiva.props.gas.visible = false; viz.props.gafas.visible = false; ST.sn.visible = false; ST.br.visible = true; ST.br.position.set(0, 0, 0); ST.br.rotation.set(0, 0, 0); AR.wa.userData.zeig('0,0 kg'); sabine.props.pololo.forEach(b => b.visible = false); sabine.lL.hp.visible = true;
  LAMP.intensity = 0; LAMP.color.setHex(0xffb468); LAMP.distance = 50; ROT.forEach(l => { l.intensity = 0; }); SNOWK = 0; LAUBK = 0;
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
const norm_ = w => w.toLowerCase().replace(/[^a-zà-ÿ0-9]/g, '');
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
const fmt = v => v >= 1000 ? Math.round(v).toLocaleString('pt-BR') : v >= 10 ? Math.round(v).toString() : v.toFixed(2).replace('.', ',').replace(/0$/, '').replace(/,$/, '');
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
const KEY = /^(bunda|Yasmin|céu|pelos|nunca|depila|previsão|cabeleireiro|pum|catorze|furacão|feijoada|joelho|freada|marrom|ninguém|carro|domingo|preto|gigante|escova|banho|três|casas|camarão|estragado|Diarreia|telhado|chocolate|casamento|contra|linha|neon|ônibus|noivos|dois|fede|regra|coceira|unha|caminhão|fina|puxões|Toc|toc|Téo|leve|zero|amarra|Réveillon|sete|Copacabana|Boing|Ping|arrebentar|rasga|milhões|chiclete|grudou|padaria|padeiro|Finalmente|puro|escuro|sentado|roncou|só|aplaudido|fiapo|Tarzan|pulei|balança|corda|Puxa|nariz|vó|Gente|lados|Sétima|Aguenta|calça|quinze|Voou|escapou|segurou|cidade|bolso|Chega|devagar|laço|noiva|sim|máscara|Segunda-feira|nove|laser)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; const CORTE = [29, .98];   // la voz perdió «a escova de banho»: los planos siguientes se adelantan
const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0: t0 > CORTE[0] ? +(t0 - CORTE[1]).toFixed(3) : t0, tr, zoom, fn, sfx });

// ===== ayudas =====
const geht = (c, L, p0, p1, i = 0, ex = {}, v = 1) => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 9 + i)) * .1, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, gehP(L.T, i, ex)]], { T: L.T });  return c; };
const rennt = (c, L, p0, p1, i = 0, ex = {}, e = 'worried') => { const p = p0.clone().lerp(p1, L.k); put(c, p.x, p.y + Math.abs(Math.sin(L.T * 13 + i)) * .3, p.z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); actuar(c, 0, [[0, lauP(L.T, i, ex)]], { T: L.T }); cara(c, L.T + i, { expr: e, mouth: 'o' }); return c; };
const HOCK = { crouch: 1.0, lLx: 1.75, lRx: 1.6, lLk: 2.0, lRk: 1.9, lean: .3, aLx: 1.0, aRx: 1.0, aLz: -.3, aRz: -.3, aLe: 1.3, aRe: 1.3 };   // en cuclillas abrazando las rodillas
const hockt = (c, L, x, y, z, ry, ex = {}, e = 'worried', em) => { put(c, x, y, z, ry); actuar(c, 0, [[0, { ...HOCK, ...ex }]], { T: L.T, weight: false }); cara(c, L.T, { expr: e, mouth: em }); return c; };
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
const steht = (c, L, x, z, ry, pose = {}, e = 'neutral') => { put(c, x, 0, z, ry); A(c, L, pose, e);  return c; };
Object.assign(GEST.hug_self, { aLx: .8, aRx: .8, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, headX: .08 }); Object.assign(GEST.slump, { lean: .16, headX: .16 }); Object.assign(GEST.think, { aLx: .5, aLz: -.3, aLe: 1.1 }); Object.assign(GEST.hold, { aLx: 1.05, aRx: 1.05, aLe: .6, aRe: .6 }); Object.assign(GEST.hands_head, { aLe: 1.7, aRe: 1.7 });
const Fs = (c, L, ...a) => { for (const m of MAIN) if (m !== c) m.root.visible = false; F_(c, L, ...a); };

// ===== ayudas de BUMBUM =====
const at_ = X => (x, z, y = 0) => V(X + x, y, z), B_ = at_(ZBX), R_ = at_(ARX), GC_ = at_(GCX);
const kam = (L, a, b, e) => { if (a[1] > 24 && a[0] < 500 && FD.g.visible) FD.lang(); return cm(a, b, L.k, e); };
// calle. m: tag (cielo + pelos) | sommer (dentro del vaquero) | nacht (Nochevieja) | winter | sturm. o.f = hilo {r, span, riss, zit, kipp}; o.h = [peinado, {…}]
const str = (m, o = {}) => { use('ST'); const c = o.c ?? V(0, 0, 0); let hh = 1.5;
  if (m === 'tag') { day({ sun: [-60, 130, 90], exp: 1.12, fill: 20, laub: .5, ...o }); hemi.intensity = .95; }
  if (m === 'sommer') { day({ sun: [-55, 130, 95], exp: 1.14, fill: 9, laub: .5, ...o }); hemi.intensity = 1.0; hemi.color.setRGB(.8, .9, 1); HI.sky.visible = false; JE.m.visible = true; scene.fog.density = .0013; }
  if (m === 'nacht') { night(o.fill ?? 16, { fog: .002, exp: 1.18, ...o }); sun.intensity = 1.5; sun.color.setRGB(.5, .58, 1); hemi.intensity = .8; hemi.color.setRGB(.42, .48, 1); hemi.groundColor.setRGB(.34, .24, .3); HI.sky.visible = false; JE.m.visible = true; winLit(1.15); LAMPM.emissiveIntensity = 1.5; ROT.forEach((l, i) => { l.position.set(i ? 10 : -10, 9.5, c.z + 6); l.intensity = 150; l.distance = 60; }); hh = .55; }
  if (m === 'winter') { morgen({ sun: [-80, 90, 90], exp: 1.12, fill: 26, ...o }); cielo([.22, .36, .62], [.55, .66, .84], [.95, .86, .84], { cloud: .5, sunK: .6 }); scene.fog.color.setRGB(.80, .84, .92); scene.fog.density = .003; ST.sn.visible = true; winLit(1); LAMPM.emissiveIntensity = 1.2; SNOWK = 1; hh = 1.25; }
  if (m === 'sturm') { day({ sun: [-60, 120, 80], exp: 1.05, fill: 30, ...o }); cielo([.16, .20, .16], [.34, .40, .26], [.62, .66, .38], { cloud: 1, sunK: 0, sc: [.7, .74, .5], dk: [.2, .24, .16] }); sun.intensity = 2; hemi.intensity = 1.2; hemi.color.setRGB(.8, .9, .66); scene.fog.color.setRGB(.55, .60, .36); scene.fog.density = .0032; hh = 1.2; }
  HI.sky.visible = false; JE.m.visible = true; const U = JE.u, SK = { tag: [[.86, .47, .30], [1, .72, .53], [.86, .66, .56]], sommer: [[.90, .50, .31], [1, .76, .56], [.80, .64, .60]], nacht: [[.085, .032, .05], [.24, .10, .12], [.10, .055, .10]], winter: [[.86, .56, .46], [1, .82, .74], [.92, .82, .80]], sturm: [[.50, .40, .20], [.78, .68, .36], [.60, .56, .32]] }[m]; U.top.value.setRGB(...SK[0]); U.hor.value.setRGB(...SK[1]); scene.fog.color.setRGB(...SK[2]); U.jk.value = o.jk ?? (m === 'sommer' || m === 'nacht' ? 1 : 0); if (m === 'nacht') { U.jt.value.setRGB(.015, .04, .15); U.jh.value.setRGB(.06, .13, .34); } else { U.jt.value.setRGB(.05, .15, .42); U.jh.value.setRGB(.28, .50, .84); } U.licht.value.setRGB(...(m === 'nacht' ? [.5, .4, .5] : [1, .97, .86]));
  const T = NOWT, h = o.h ?? ['wellig', {}], w = m === 'sturm'; HA.set(h[0], { rz: w ? .30 + Math.sin(T * 7) * .10 : Math.sin(T * .9) * .025, rx: Math.sin(T * .7) * .02, hell: hh, ...h[1] });
  if (o.f) FD.set({ T, ...o.f }); if (o.m !== false) ME.set(T, { x0: o.f ? (o.f.r > 3 ? 7.4 : 5.4) : 8, ...(w ? { mode: 'angst' } : {}), ...(o.m ?? {}) }); sh(c, o.sh ?? 34); };
const zh = (o = {}) => { use('ZB'); innen({ h: .95, s: 2, fill: 26, exp: 1.08, sun: [-40, 90, 90], hc: [1, .97, .92], ...o }); sh(B_(o.x ?? 0, -3), 20); };
const pr = (o = {}) => { use('AR'); innen({ h: .95, s: 1.9, fill: 26, exp: 1.06, sun: [-40, 90, 90], hc: [.94, 1, 1], ...o }); sh(R_(0, -2), 20); };
const gcN = (o = {}) => { use('GC'); night(o.fill ?? 55, { sun: [-60, 90, 100], fog: .0011, exp: 1.55, cloud: .25, ...o }); mond(140, 300, -900, .045); hemi.intensity = 1.2; hemi.groundColor.setRGB(.44, .36, .28); winLit(1.3); GC.meer(NOWT, o.w ?? null, o.wh ?? 3, 1); sh(o.c ?? GC_(0, 0), o.sh ?? 26); };
const gcT = (o = {}) => { use('GC'); day({ sun: [-50, 130, 100], exp: 1.12, fill: 14, cloud: .4, ...o }); GC.meer(NOWT, null, 3, 0); sh(o.c ?? GC_(0, 6), o.sh ?? 30); };
const feuerw = (L, X, z = -120, n = 5, o = {}) => { for (let i = 0; i < n; i++) { const r = RNG(i * 29 + 7 + Math.floor((L.T + i * .37) / 1.5) * 13); r(); const t = (L.T + i * .37) % 1.5, w = o.w ?? 90, c = V(X + (r() - .5) * w, (o.y ?? 62) + r() * 34, z + (r() - .5) * 20); sparks({ lt: t }, c, 0, { n: 130, v: (o.v ?? 26) * (.8 + r() * .5), s: o.s ?? 1.5, dur: 1.45, g: 5, seed: i + 3, col: [0xff4a6a, 0xffd23f, 0x5ad8ff, 0x7aff7a, 0xff8af0, 0xffffff][Math.floor(r() * 6)] }); } };
const schnee = L => { let n = 0; const r = RNG(5); const d = V(0, 0, 0); camera.getWorldDirection(d); const c = camera.position.clone().addScaledVector(d, 18); _fc.setHex(0xffffff); for (; n < 260; n++) { _fd.position.set(c.x + (r() - .5) * 40 + Math.sin(L.T + n) * .8, c.y + 14 - ((L.T * (3 + r() * 3) + r() * 30) % 30), c.z + (r() - .5) * 34); _fd.scale.setScalar(.14 + r() * .16); _fd.updateMatrix(); SPARK.setMatrixAt(n, _fd.matrix); SPARK.setColorAt(n, _fc); } SPARK.count = n; SPARK.visible = true; SPARK.instanceMatrix.needsUpdate = true; if (SPARK.instanceColor) SPARK.instanceColor.needsUpdate = true; };
const wind = (L, c, n = 22, o = {}) => nebel(L, c, 22, { n, op: .55, s: 15, col: [.62, .70, .34], v: 6, h: 9, ...o });
// uña gigante: punta en (x,y,z)
const nagel = (x, y, z, rz = 0, rx = 0, ry = 0, s = 1) => { show(FING, x, y, z, 0, s); FING.rotation.order = 'YXZ'; FING.rotation.set(rx, ry, rz); };
// tendedero principal entre las dos ventanas
const WA = V(-15.4, 12.9, .4), WB = V(15.4, 12.9, .4);
const wl = (L, sag = 1.3, n = 6, o = {}) => { LEIN[0].userData.haeng(o.a ?? WA, o.b ?? WB, sag, .15); for (let i = 0; i < n; i++) { const k = (i + 1) / (n + 1), p = (o.a ?? WA).clone().lerp(o.b ?? WB, k); p.y -= sag * 4 * k * (1 - k); show(HEMD[i], p.x, p.y, p.z, 0, o.s ?? 1); HEMD[i].rotation.x = Math.sin(L.T * 2.2 + i) * .16; } };
const amF = (c, L, s, pose = {}, e = 'happy', em) => { put(c, s * 17.7, 7.5, 0, -s * (PI / 2 - .62)); A(c, L, pose, em ? { expr: e, mouth: em } : e); c.blob.visible = false; return c; };   // asomado a su ventana
// fila de gente a un lado
const reihe = (L, side, n, mode, o = {}) => { const l = VOLK.filter(c => !c.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n); l.forEach((c, i) => { const x = side * ((o.x ?? 8) + (i % 2) * 2.7), z = (o.z ?? 6) - i * (o.dz ?? 2.6); crowdGuy(c, x, z, L, i + (side > 0 ? 5 : 0), { mode, jit: 0, ry: o.ry ?? (-side * .35), ...o }); }); return l; };
const beide = (L, n, mode, o = {}) => { reihe(L, -1, n, mode, o); reihe(L, 1, n, mode, o); };
const hoch = (L, i = 0) => Math.abs(Math.sin(L.T * 8 + i)) * .5;
// tirar de la cuerda: c = lista, side; los dos cabos salen del nudo del desgarro hacia atrás para ver las caras
const PULL = (T, i, k = 1) => ({ aLx: 1.42 + Math.sin(T * 8 + i) * .1, aRx: 1.3 + Math.sin(T * 8 + i) * .1, aLz: -.2, aRz: -.2, aLe: .25, aRe: .35, lean: -.24 * k - Math.sin(T * 8 + i) * .06, lLx: .55, lRx: .1, lLk: .15, lRk: .5, crouch: .22, headX: .12 });
const knoten = () => { const p = FD.punkt(Z0); return V(p.x, p.y, Z0); };
const zug = (L, list, side, slot, o = {}) => { const K = V(side * (o.x0 ?? 3.9), 0, Z0 - (o.dz0 ?? 3.6)), dx = side * (o.dx ?? 1.15), dz = -(o.dz ?? 2.7); list.forEach((c, i) => { const x = K.x + dx * i, z = K.z + dz * i; put(c, x, 0, z, Math.atan2(-x, Z0 + 2.5 - z) ); A(c, L, PULL(L.T, i * .5, o.k ?? 1), { expr: o.e ?? 'determined', mouth: ['grimace', 'talk_wide', 'grimace'][i % 3] }); c.root.position.x += side * Math.sin(L.T * 8) * .08; }); POST.unshift(() => { const pts = [knoten()]; list.forEach(c => pts.push(handW(c, 'R').add(handW(c, 'L')).multiplyScalar(.5))); const e = pts[pts.length - 1].clone(); pts.push(V(e.x + side * .8, 1, e.z - 2.4)); LEIN[slot].userData.zieh(pts, .19); }); };
const wickel = (n = 4) => { const p = knoten(), R = FD.radius(Z0) + .16; for (let i = 0; i < n && i < 4; i++) { const q = []; for (let j = 0; j <= 14; j++) { const a = j / 14 * 6.4; q.push(V(p.x + Math.cos(a) * R, p.y + Math.sin(a) * R, Z0 - .8 + i * .5 + j * .035)); } LEIN[3 + i].userData.zieh(q, .19); } };
const seiten = (L, y = .24, s = .6) => { badge('cyan', '← ESQUERDA', W * .27, H * y, L.lt / .25, 1, s); badge('red', 'DIREITA →', W * .74, H * y, (L.lt - .1) / .25, 1, s); };
const LINKSV = () => [KIDS[0], ELT[0], KIDS[2], bml, KIDS[4], ELT[2]], RECHTSV = () => [ELT[1], KIDS[1], bmr, ELT[3], KIDS[3], ELT[5]];
const RI = { r: 1.75, span: .22 };   // hilo gastado de Nochevieja
const welleS = (L, n, o = {}) => { const k = L.k, d = L.d, w = lerp(-20, 7, clamp(L.lt / Math.max(.5, d * .98))); gcN({ w: o.w ?? w, wh: o.h ?? 3 }); feuerw(L, GCX, -150, 4, { y: 58, w: 70 }); const y = Math.sin(clamp((L.lt - d * .22) / (d * .74)) * PI) * (o.y ?? 5.2); put(sabine, GCX, y - .5, -2.6, o.ry ?? .12); A(sabine, L, y > .3 ? { aLx: 2.7, aRx: 2.7, aLz: .6, aRz: .6, lLx: .7, lRx: .3, lLk: 1.2, lRk: 1, headX: -.12 } : { crouch: .4, lLx: .4, lRx: .4, lLk: .8, lRk: .8, aLx: -.4, aRx: -.4, lean: .2 }, { expr: 'joy', mouth: 'laugh' }); sabine.blob.visible = false; if (o.mit) o.mit.forEach((c, i) => { const s = i % 2 ? 1 : -1, yy = Math.sin(clamp((L.lt - d * (.16 + i * .04)) / (d * .74)) * PI) * 3.6; put(c, GCX + s * (4.6 + Math.floor(i / 2) * 3), yy, -1.4 + (i % 3), 0); A(c, L, yy > .3 ? { ...GEST.cheer, lLx: .6, lRx: .2, lLk: 1, lRk: .8 } : GEST.brace, 'joy'); c.blob.visible = false; }); if (n) { badge('gold', `ONDA ${n}`, W / 2, H * .17, L.lt / .22, 1, .95); } };
const jucken = (L, amp = 1) => { A(sabine, L, { aRx: -.75, aRz: .1, aRe: .9 + Math.sin(L.T * 24) * .25 * amp, aLx: .7, aLz: .7, aLe: 1.5, lean: .16, twist: .35 + Math.sin(L.T * 12) * .12, headX: -.05, headZ: Math.sin(L.T * 10) * .12, lLx: .25, lLk: .5, sx: Math.sin(L.T * 12) * .1 }, { expr: 'worried', eyes: 'squint', mouth: 'grimace' }); };

const NA = o => str('nacht', { f: RI, ...o });
const oben = (c, z = Z0, ry = 0, dy = 0) => { put(c, 0, 0, z, ry); const p = FD.oben(z); c.root.position.set(p.x, p.y + dy, z); c.blob.visible = false; return c; };
const amS = (c, x, z = 8, ry = 0) => put(c, GCX + x, 0, z, ry);
const strandvolk = (T, mode = 'jubel', o = {}) => ME.set(T, { X: GCX, quer: 1, x1: 34, z1: 9, z0: 44, n: 190, mode, ry: PI, ...o });

// ===== ayudas de BUMBUM =====
const PUM = 0x9ad83a, gasN = { i: 0 };
// nubecita verde: sale en t0 desde c hacia dir y se deshace
const pufft = (L, c, t0, o = {}) => { const t = L.lt - t0, D = o.dur ?? 1.1; if (t < 0 || t > D) return; const n = o.n ?? 9, r = RN((o.seed ?? 1) * 3 + 2), d = o.dir ?? V(0, .4, -1); let k = 0; for (const s of GAS) { if (s.visible) continue; if (k++ >= n) break; const a = r() * 6.283, v = (o.v ?? 2.4) * (.4 + r() * .8), q = 1 - Math.exp(-t * 3.2); s.visible = true; s.position.set(c.x + (Math.cos(a) * .7 + d.x * 1.5) * v * q, c.y + (Math.sin(a) * .5 + d.y * 1.5) * v * q + t * (o.up ?? .8), c.z + (Math.sin(a * 2) * .6 + d.z * 1.5) * v * q); s.scale.setScalar((o.s ?? 1.8) * (.5 + q * 1.3) * (.7 + r() * .6)); s.material.rotation = a + t; s.material.color.setHex(r() > .6 ? 0xc8e85a : o.col ?? PUM); s.material.opacity = (o.op ?? .85) * (1 - t / D) ** .8 * Math.min(1, t * 14); } };
// neblina verde que cubre una zona
const fedor = (L, c, w = 18, n = 26, o = {}) => { const r = RN(o.seed ?? 5); let k = 0; for (const s of GAS) { if (s.visible) continue; if (k++ >= n) break; s.visible = true; const x = (r() - .5) * 2, z = (r() - .5) * 2; s.position.set(c.x + x * w + Math.sin(L.T * .9 + k) * 1.4, c.y + (o.y ?? 1.6) + r() * (o.h ?? 3.5) + Math.sin(L.T * 1.3 + k * 2) * .5, c.z + z * (o.d ?? w)); s.scale.setScalar((o.s ?? 7) * (.6 + r() * .7)); s.material.rotation = L.T * .2 + k; s.material.color.setHex(k % 3 ? PUM : 0xc8e85a); s.material.opacity = (o.op ?? .34) * (.7 + .3 * Math.sin(L.T * 2 + k)); } };
// tapándose la nariz
const NARIZ = (T, i = 0) => ({ aRx: 2.1, aRz: -.42, aRe: 2.0, aLx: .7 + Math.sin(T * 9 + i) * .35, aLz: .5, aLe: 1.7, headX: -.05, headZ: Math.sin(T * 3 + i) * .08, lean: -.08 });
const fedido = (c, L, i = 0, pr = true) => { A(c, L, NARIZ(L.T, i), { expr: i % 2 ? 'sus' : 'worried', eyes: ['squint', 'closed', 'worried'][i % 3], mouth: i % 2 ? 'grimace' : 'wavy' }); if (pr) { const p = PREND.find(q => !q.visible); if (p) attach(p, c.head, [0, .62, .82], [.5, 0, 0], .62); } return c; };
// inundación: h altura, zf frente
const cheia = (L, h = 9, zf = 200, z1 = 90) => FL.set(L.T, h, zf, z1);
const casaN = (i, x, y, z, s = 1.25, ry = 0) => show(CASA[i], x, y, z, ry, s);
const noTelhado = (c, i, dx = 0, ry = 0) => { const p = CASA[i].position, s = CASA[i].scale.x; put(c, p.x + dx, p.y + 15.35 * s, p.z, ry); c.blob.visible = false; return c; };
const bolhas = (L, c, w = 16, n = 16) => BOLH.slice(0, n).forEach((b, i) => { const r = RN(i + 40), t = (L.T * (.25 + r() * .3) + r()) % 1; show(b, c.x + (r() - .5) * w * 2 + Math.sin(L.T * 2 + i) * .7, c.y + t * 16, c.z + (r() - .5) * 8, 0, .5 + r() * 1.1); });
const estN = (o = {}) => { use('ES'); innen({ h: .9, s: 1.7, fill: 30, exp: 1.08, sun: [-30, 80, 90], hc: [.9, .96, 1], ...o }); sh(V(ESX, 0, 0), 22); };
const salN = (o = {}) => { use('SL'); innen({ h: .95, s: 1.9, fill: 28, exp: 1.06, sun: [-40, 80, 90], ...o }); sh(V(SLX, 0, 0), 20); };
const joeN = (o = {}) => { use('KN'); day({ sun: [-60, 120, 80], exp: 1.12, fill: 12, cloud: .6, fog: .0005, ...o }); sh(V(KNX, 24, 0), 34); };
const bolN = (o = {}) => { use('BO'); night(o.fill ?? 40, { fog: .0004, exp: 1.6, ...o }); hemi.intensity = 1.5; hemi.color.setRGB(.72, .76, 1); hemi.groundColor.setRGB(.5, .4, .4); sun.intensity = 2.6; sun.color.setRGB(.8, .84, 1); winLit(1.4); sh(V(BOX, 26, 0), 42); };
const bo = (c, x, z = -3.4, ry = 0) => put(c, BOX + x, BRIM - 1.9, z, ry);
const rufen = (c, L, sp = 16) => cara(c, L.T, { expr: 'shout', eyes: 'closed', mouth: Math.sin(L.T * sp) > -.2 ? 'scream' : 'talk_wide', noBlink: true });
const pfeil = (L, x, y, t0, s = 1, rot = 0, col = '#ffd23f') => FX2D.push(c => { const k = spring(clamp((L.lt - t0) / .25) * 1.5); if (k <= 0) return; const b = Math.sin(L.lt * 14) * 14; c.save(); c.translate(x, y + b); c.rotate(rot); c.scale(k * s, k * s); c.beginPath(); c.moveTo(-28, -84); c.lineTo(28, -84); c.lineTo(28, 0); c.lineTo(74, 0); c.lineTo(0, 88); c.lineTo(-74, 0); c.lineTo(-28, 0); c.closePath(); c.fillStyle = col; c.lineWidth = 16; c.lineJoin = 'round'; c.strokeStyle = '#3a2400'; c.stroke(); c.fill(); c.restore(); });
// cuerda trenzada de tres cabos (LEIN 0–2) con la punta deshilachada
const corda = (pts, R = .55, o = {}) => { const cu = new THREE.CatmullRomCurve3(pts), n = 26, t = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0), L0 = cu.getLength(), giros = o.giros ?? Math.min(5, L0 / (R * 9)); for (let q = 0; q < 3; q++) { const P = []; for (let i = 0; i <= n; i++) { const k = i / n, c = cu.getPointAt(k); cu.getTangentAt(k, t); a.crossVectors(Math.abs(t.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), t).normalize(); b.crossVectors(t, a); const f = o.fray ? Math.max(0, 1 - k / .14) : 0, g = k * giros * 6.283 + q * 2.094, r = R * (.62 + f * f * 3.2); P.push(c.addScaledVector(a, Math.cos(g) * r).addScaledVector(b, Math.sin(g) * r)); } LEIN[q].material.color.setHex([0xff7a12, 0xff9a30, 0xf26a08][q]); LEIN[q].userData.zieh(P, R * .62); } };
const moscas = (L, c, r0 = 2, n = 5) => FX2D.push(k => { for (let i = 0; i < n; i++) { const a = L.T * (4 + i * .7) + i * 1.7, [x, y, z] = proj(V(c.x + Math.cos(a) * r0 * (1 + .3 * Math.sin(a * 2.3)), c.y + 1 + Math.sin(a * 1.7 + i) * r0 * .5, c.z + Math.sin(a) * r0 * .5)); if (z >= 1) continue; k.save(); k.translate(x, y); k.fillStyle = 'rgba(230,240,255,.75)'; const f = Math.sin(L.T * 90 + i) * 5; k.beginPath(); k.ellipse(-8, -8 + f, 9, 5, .6, 0, 7); k.ellipse(8, -8 - f, 9, 5, -.6, 0, 7); k.fill(); k.fillStyle = '#16161a'; k.beginPath(); k.ellipse(0, 0, 8, 6, 0, 0, 7); k.fill(); k.restore(); } });

// lupa: círculo que sale de (tx, ty) y enseña la ciudad por dentro
const lupa = (c, tx, ty, x, y, R, k, z = 1) => { if (k <= 0) return; const s = Math.min(1.12, k), X = lerp(tx, x, Math.min(1, k)), Y = lerp(ty, y, Math.min(1, k)), r = R * s; c.save(); const an = Math.atan2(ty - Y, tx - X), d = Math.hypot(tx - X, ty - Y); if (d > r * .6) { const h = Math.acos(Math.min(1, r / Math.max(d, r + 1))); c.fillStyle = 'rgba(255,226,74,.5)'; c.beginPath(); c.moveTo(tx, ty); c.lineTo(X + Math.cos(an + h) * r, Y + Math.sin(an + h) * r); c.lineTo(X + Math.cos(an - h) * r, Y + Math.sin(an - h) * r); c.closePath(); c.fill(); } c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(X, Y, r + 20 * s, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#3a2400'; c.beginPath(); c.arc(X, Y, r + 5 * s, 0, 7); c.fill(); c.beginPath(); c.arc(X, Y, r, 0, 7); c.clip(); if (DENTRO.naturalWidth) { const q = r * 2 * z; c.drawImage(DENTRO, X - q / 2, Y - q / 2, q, q); } const g = c.createRadialGradient(X, Y, r * .7, X, Y, r); g.addColorStop(0, 'rgba(40,14,0,0)'); g.addColorStop(1, 'rgba(40,14,0,.5)'); c.fillStyle = g; c.fillRect(X - r, Y - r, r * 2, r * 2); c.restore(); };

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
window.DBG = { THREE, scene, camera, renderer, SETS, fiete };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k);
  c.fillStyle = c.strokeStyle = stroke; c.lineWidth = lw; for (let i = 14; i > 0; i -= 2) c.strokeText(t, 0, i); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 14; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size / 2, 0, size / 2); fill.forEach((f, i) => g.addColorStop(i / (fill.length - 1), f)); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); }
function band(y0, y1, a0, a1) { const g = octx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(8,8,26,${a0})`); g.addColorStop(1, `rgba(8,8,26,${a1})`); octx.fillStyle = g; octx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
const SZ = [
  L => { gcT({ sh: 16, cloud: .3 }); put(yas, GCX - 1.5, 0, 8, -2.5); A(yas, L, { aLx: .25, aLz: .75, aLe: 1.6, aRx: .25, aRz: .75, aRe: 1.6, headY: 1.25, twist: .3 }, { expr: 'gasp', eyes: 'side_l', mouth: 'open_smile' }); kam(L, [GCX, 4.2, 23, GCX, 4.1, 8, 41], [GCX, 4.2, 23, GCX, 4.1, 8, 41]); },
  L => { str('sturm', { c: V(0, 0, 22), sh: 28, h: ['wellig', { n: 1, y: 90, rz: .35 }] }); fedor(L, V(0, 0, 12), 16, 26, { op: .34, s: 9 }); CASA.slice(0, 3).forEach((d, i) => { show(d, [-9, 9.5, 1][i], [21, 23, 27][i], [-6, -8, -16][i], i, .5); d.rotation.set(.5 * (i - 1), i * 1.4, .6 * (i % 2 ? 1 : -1)); }); put(teo, 0, 0, 28, 0); teo.root.scale.multiplyScalar(1.25); A(teo, L, { ...GEST.hands_head, headX: -.05 }, { expr: 'panic', eyes: 'terror', mouth: 'scream' }); put(vo, -4.3, 0, 24, .2); fedido(vo, L, 0); put(padeiro, 4.4, 0, 24, -.2); fedido(padeiro, L, 1); kam(L, [0, 4.4, 45, 0, 7.4, 20, 50], [0, 4.4, 45, 0, 7.4, 20, 50]); },
  L => { str('tag', { c: V(0, 0, 26), sh: 26, h: ['wellig', { n: 1, y: 88 }] }); [[teo, 0, 30], [vo, -3.6, 27], [padeiro, 3.7, 27], [KIDS[0], -6.4, 23], [KIDS[4], 6.6, 23]].forEach(([c, x, z], i) => { put(c, x, 0, z, -x * .04); A(c, L, i % 2 ? 'wave' : GEST.cheer, 'joy'); laughF(c, L.T + i); }); beide(L, 3, 'cheer', { x: 9.4, z: 18, dz: 5 }); kam(L, [0, 4.6, 53, 0, 7.6, 22, 40], [0, 4.6, 53, 0, 7.6, 22, 40]); },
];
window.renderCover = async v => { for (const f of ['Bungee', 'Carter', 'Lucky']) await document.fonts.load(`80px ${f}`); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  await new Promise(r => setTimeout(r, 1500)); S[0].fn = SZ[v]; renderShot(0, 30, null, 0); renderShot(0, 30, null, 0); octx.drawImage(renderer.domElement, 0, 0, W, H);
  if (v === 2) return; if (v === 0) { const [x, y] = proj(V(GCX - 1.5, 2.1, 7.4)); lupa(octx, x, y, W * .665, H * .505, 330, 1, 1.06); strokeTxt('A GENTE MORA', W / 2, 330, 128, 'Bungee', ['#ffffff', '#e8f6ff'], '#06264a', 26, -.02); strokeTxt('AQUI DENTRO!', W / 2, 478, 140, 'Bungee', ['#fff6a0', '#ffd020', '#ff8a10'], '#3a1606', 30, -.02); }
  else { strokeTxt('NOSSO FURACÃO', W / 2, 350, 124, 'Carter', ['#ffffff', '#f0ffd8'], '#0a2a06', 28, .02); strokeTxt('É UM PUM!', W / 2, 500, 168, 'Carter', ['#f4ff9a', '#a8f02a', '#4ab010'], '#0a2a06', 30, .02); } };

