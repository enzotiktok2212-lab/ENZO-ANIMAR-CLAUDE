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

//@@PLANOS@@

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
//@@COVER@@
