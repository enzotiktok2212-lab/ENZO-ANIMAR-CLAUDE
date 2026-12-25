// DEZ NÃOS — «Nesta cidade, você só pode dizer “não” dez vezes por ano.» Mundo en dnwelt.js, reparto en dnvolk.js. Planos en src/p/*.js; armar.py los une en src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { himmel } from './vsnatur.js';
import { rimLight } from './roblox.js';
import { FONT, txt, headphones } from './props.js';
import { loadEnv, loadPelos } from '../recursos/recursos.js';
import { cargar, M_, G, shade, WINM, WINM2, LAMPM, glowM } from './vshaus.js';
import * as K2 from './powelt.js';
import * as BB from './bbwelt.js';
import * as DN from './dnwelt.js';
import { makeBiel, makeMae, makeHomem, makeCida, makeVo, makePrimo, makeTio, makePadeiro, makeCaipira, makeKind, makeElter, PELOIDS } from './dnvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI;
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Lilita'); await loadKitFaces(); await document.fonts.load('400 40px Chewy'); await cargar(); await loadPelos(PELOIDS);
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 186.6, U = W / 720;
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
const ENV = await loadEnv(renderer, ['german_town_street', 'cobblestone_street_night', 'comfy_cafe', 'warm_restaurant_night']);
const ENVK = { day: ENV.german_town_street, night: ENV.cobblestone_street_night, room: ENV.comfy_cafe, warm: ENV.warm_restaurant_night };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
const { PTX, AEX, CSX, CEX, TIX, ESX, JUX, CCX, POSTE } = DN; const RU = DN.rua(scene), PT = DN.fila(scene), AE = DN.aerea(scene), CS = DN.casaB(scene), CE = DN.ceia(scene), TI = DN.salaTio(scene), ES = DN.espelhoS(scene), JU = DN.junina(scene), CC = DN.central(scene);
const LITWIN = [WINM, WINM2];
const SETS = { RU: RU.g, PT: PT.g, AE: AE.g, CS: CS.g, CE: CE.g, TI: TI.g, ES: ES.g, JU: JU.g, CC: CC.g }; for (const k in SETS) SETS[k].updateMatrixWorld(true);
// ---------- reparto ----------
const biel = makeBiel(scene), mae = makeMae(scene), homem = makeHomem(scene), cida = makeCida(scene), vo = makeVo(scene), primo = makePrimo(scene), tio = makeTio(scene), padeiro = makePadeiro(scene), CAI = Array.from({ length: 6 }, (_, i) => makeCaipira(scene, i));
for (const [c, f] of [[biel, 'kid'], [mae, 'girl'], [homem, 'villain'], [cida, 'girl'], [vo, 'girl'], [primo, 'hero'], [tio, 'hero'], [padeiro, 'plain'], ...CAI.map((c, i) => [c, i % 2 ? 'girl' : 'hero'])]) kitFace(c, f);
const KIDS = Array.from({ length: 10 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'girl', 'plain'][i % 6]));
const ELT = Array.from({ length: 8 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['girl', 'plain'][i % 2]));
const VOLK = []; for (let i = 0; i < 10; i++) { VOLK.push(KIDS[i]); if (ELT[i]) VOLK.push(ELT[i]); } const CR = VOLK, MAIN = [biel, mae, homem, cida, vo, primo, tio, padeiro, ...CAI], POOL = [...MAIN, ...KIDS, ...ELT];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
// casas sueltas (encogen, vuelan, caen) y atrezo del vídeo
const CASA = [[0xffc24a, 0, 12, 0x1a8a5a], [0xf8a0b8, 3, 14, 0x7a3ab0], [0xff8a6a, 1, 21], [0x9ad070, 4, 27], [0x8ab0f0, 5, 33], [0xffe08a, 2, 38]].map(([pl, seed, nr, dc]) => P_(DN.casaPop(null, { pl, seed, nr, dc })));   // 0 = Biel, 1 = Dona Cida, 2-5 vecinos
const PADA = P_((() => { const g = DN.casaPop(null, { pl: 0xfff0d0, seed: 6, nr: 45, dc: 0xc82a34 }); const t = textPlane(11, 2.3, 704, 147, (c, w, h) => { c.fillStyle = '#c82a34'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff8e0'; c.lineWidth = 9; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'PADARIA', w / 2, h / 2 + 4, 108, '#fff8e0'); }, .1); t.position.set(0, 10.9, 1.7); g.add(t); box(11.5, 2.7, .3, mat(0xffffff), .06, g, 0, 10.9, 1.5); const p = BB.pao(g, 1.8); p.position.set(0, 13.6, 1.4); return g; })());
const MAL = P_(DN.maleta(null)), MOE = Array.from({ length: 24 }, () => P_(DN.moeda(null))), ROT9 = Array.from({ length: 9 }, (_, i) => P_(DN.roteador(null, i))), BRO = P_(DN.prato(null, g => { const b = DN.brocolis(g); b.position.y = .2; })), JIL = P_(DN.prato(null, g => { [[-.55, .2], [.55, .2], [0, -.5], [0, .55]].forEach(([x, z], i) => { const j = DN.jilo(g); j.position.set(x, .2, z); j.rotation.y = i; j.scale.setScalar(.8); }); const t = DN.jilo(g); t.position.set(0, 1, 0); t.scale.setScalar(.8); })), JI1 = P_(DN.jilo(null)), CEL = P_(DN.celular(null)), CONTA = P_(DN.conta(null)), CAO = P_(DN.caramelo(null)), MOLD = P_(DN.molduraEsp(null)), FEIXE = P_(DN.feixe(null)), PLA = Array.from({ length: 4 }, () => P_(DN.placa(null))), REL = P_(DN.relogio(null)), JANF = P_(DN.janelaF(null)), PAES = Array.from({ length: 12 }, (_, i) => P_(BB.pao(null, .5 + (i % 3) * .08))), CALN = {}, SOFTP = P_(DN.prato(null, g => { cyl(1.3, 1.1, .5, mat(0xffffff), 26, g, 0, .4, 0); const r = RNG(5); for (let i = 0; i < 30; i++) sphere(.24, mat([0xf2c84a, 0xffffff, 0x3a1c10, 0xb8642a][i % 4], { roughness: .7 }), g, (r() - .5) * 1.9, .7 + r() * .6, (r() - .5) * 1.9, 8, 6); }));
for (const [k, a, b] of [['jan9', 'JANEIRO', '9'], ['jan10', 'JANEIRO', '10'], ['dez31', 'DEZEMBRO', '31'], ['jan', 'JANEIRO', '1'], ['fev', 'FEVEREIRO', '1'], ['carn', 'CARNAVAL', 'TREINO|NÃO!']]) CALN[k] = P_(BB.calendario(null, a, b));
headphones(ELT[5].head, 0x22262e);
// lluvia: trazos instanciados + anillos en el suelo
const CHU = P_((() => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(.045, 1.7, .045), new THREE.MeshBasicMaterial({ color: 0xbcd4ff, transparent: true, opacity: .5, depthWrite: false }), 520); m.frustumCulled = false; m.userData.noAO = true; m.castShadow = false; return m; })()), PING = P_((() => { const g = new THREE.RingGeometry(.72, 1, 20); g.rotateX(-PI / 2); const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: .4, depthWrite: false }), 90); m.frustumCulled = false; m.userData.noAO = true; return m; })());
// vapor (pan caliente, ducha)
const VAP = Array.from({ length: 16 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false })); s.userData.noAO = true; return P_(s); });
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
  for (const c of [...CASA, PADA]) c.userData.door.rotation.y = 0; MAL.userData.abre(0); CAO.userData.vive(NOWT); DN.piscar(NOWT); RU.cas.forEach(h => { h.visible = true; const [x, y, z, r] = h.userData.home; h.position.set(x, y, z); h.rotation.set(0, r, 0); h.scale.setScalar(1); }); PT.terra.visible = false; PT.pc.visible = PT.br.visible = RU.pc.visible = RU.br.visible = false; JU.Q.position.set(0, 0, 0); JU.Q.rotation.set(0, 0, 0); JU.Q.scale.setScalar(1); JU.lt.visible = false; primo.props.barriga.scale.set(.8, .8, .8); M_.cob.roughness = 1;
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
const KEY = /^(cidade|não|Não|nãos|dez|ano|sim|Sim|cumprir|Banho|Brócolis|Dormir|jiló|ouro|vó|pouquinho|catorze|rolando|tio|telefone|telemarketing|nove|nenhum|pior|trinta|dezembro|Homem|Maleta|Enorme|porta|casa|real|Clec|some|terra|oitenta|seis|Biel|chato|pergunto|cachorro|cinco|mil|caramelo|Pastel|onze|janela|poste|branca|culpa|Cida|Carnaval|gelou|gentileza|pegadinha|chuva|touca|pantufa|mãe|mão|percebi|ninguém|nada|sete|Cinco|Quatro|Três|Dois|Um|sumiu|último|sussurrou|boca|Devolve|todas|Some|sempre|luz|choveu|padaria|pão|quarteirão|noventa|oito|junina|pé|Meia-noite|fogos|brilhou|abraçou|latiu|irmãozinho|sorriu|primeiro)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }
// ---------- planos ----------
const POST = []; const S = []; 
const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });

// ===== ayudas (comunes) =====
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

// ===== ayudas de DEZ NÃOS =====
const reihe = (L, side, n, mode, o = {}) => { const l = VOLK.filter(c => !c.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n); l.forEach((c, i) => { const x = side * ((o.x ?? 8) + (i % 2) * 2.7), z = (o.z ?? 6) - i * (o.dz ?? 2.6); crowdGuy(c, x, z, L, i + (side > 0 ? 5 : 0), { mode, jit: 0, ry: o.ry ?? (-side * .35), ...o }); }); return l; };
const beide = (L, n, mode, o = {}) => { reihe(L, -1, n, mode, o); reihe(L, 1, n, mode, o); };
const hoch = (L, i = 0) => Math.abs(Math.sin(L.T * 8 + i)) * .5;
const pp = (c, x, z, ry = 0, y = 0) => put(c, PTX + x, y, z, ry), Pp = (x, y, z) => V(PTX + x, y, z), kp = (L, a, b, e) => cx(PTX, a, b, L.k, e), kam = (L, a, b, e) => cm(a, b, L.k, e);
const cs = (z, c, x, zz, ry = 0, y = 0) => put(c, CSX + z + x, y, zz, ry);
// placa «NÃO n» sobre la cabeza: t = personaje o punto. o: s tamaño, b = segundos desde el último cambio, q = segundos desde que se rompe, gold
const nao = (t, n, o = {}) => POST.push(() => { const c = t.root ? hp(t).add(V(0, (o.dy ?? 2.75) * (t.spec.scale || 1), 0)) : t.clone(); FX2D.push(k => { const [x, y, z] = proj(c); if (z >= 1 || x < -80 || x > W + 80) return; const [, y2] = proj(c.clone().add(V(0, 1, 0))); const u = clamp(Math.abs(y - y2) * 2.05 * (o.s ?? 1), o.min ?? 74, o.max ?? 330), b = o.b ?? 9, sc = u / 200 * (b < .5 ? 1 + .5 * Math.exp(-b * 9) * Math.cos(b * 26) : 1) * (o.k ?? 1), Y = clamp(y, H * .1, H * .62); if (sc <= .01) return; const q = o.q; k.save(); k.translate(clamp(x, u * .7, W - u * .7), Y + Math.sin(NOWT * 3 + x) * 3); k.scale(sc, sc); if (o.rz) k.rotate(o.rz);
  const zero = n <= 0 && !(q != null && q < 0), w = 236, h = 176, face = (dx, dy, r) => { k.save(); k.translate(dx, dy); k.rotate(r); k.shadowColor = o.gold ? 'rgba(255,210,60,.9)' : 'rgba(0,0,0,.45)'; k.shadowBlur = o.gold ? 40 : 16; const g = k.createLinearGradient(0, -h / 2, 0, h / 2); if (zero) { g.addColorStop(0, '#8a92a0'); g.addColorStop(1, '#565e6c'); } else if (o.gold) { g.addColorStop(0, '#ffe98a'); g.addColorStop(1, '#f0a820'); } else { g.addColorStop(0, '#ff5a50'); g.addColorStop(1, '#c81828'); } k.fillStyle = g; k.beginPath(); k.roundRect(-w / 2, -h / 2, w, h, 40); k.fill(); k.shadowBlur = 0; k.lineWidth = 11; k.strokeStyle = '#fff'; k.stroke(); k.beginPath(); k.moveTo(-22, h / 2 + 3); k.lineTo(22, h / 2 + 3); k.lineTo(0, h / 2 + 34); k.closePath(); k.fillStyle = '#fff'; k.fill(); k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.fillStyle = o.gold && !zero ? '#8a1018' : '#fff'; k.font = `700 44px ${FONT}`; k.fillText('NÃO', 0, -54); k.font = `700 122px ${FONT}`; k.lineWidth = 12; k.strokeStyle = 'rgba(0,0,0,.4)'; k.strokeText(String(Math.max(0, n)), 0, 24); k.fillStyle = zero ? '#dfe4ec' : o.gold ? '#fff' : '#ffe23a'; k.fillText(String(Math.max(0, n)), 0, 24); k.restore(); };
  if (q != null && q >= 0 && q < .8) { const r = RNG(7); for (let i = 0; i < 9; i++) { const cxx = ((i % 3) - 1) * 80, cy = (Math.floor(i / 3) - 1) * 60, vx = cxx * 5 + (r() - .5) * 300, vy = cy * 4 - 260 - r() * 200, a = Math.min(1, (.8 - q) * 4); k.save(); k.globalAlpha = a; k.translate(cxx + vx * q, cy + vy * q + 1500 * q * q); k.rotate((r() - .5) * 14 * q); k.fillStyle = o.gold ? '#f0b02a' : '#e8283a'; k.strokeStyle = '#fff'; k.lineWidth = 7; k.beginPath(); k.moveTo(-42, -30); k.lineTo(34, -36 + r() * 20); k.lineTo(44, 26); k.lineTo(-20 - r() * 20, 36); k.closePath(); k.fill(); k.stroke(); k.restore(); } if (q > .22) { k.globalAlpha = clamp((q - .22) / .15); face(0, 0, 0); } } else face(0, 0, o.shk ? Math.sin(NOWT * 60) * .06 * o.shk : 0); k.restore(); }); });
// gastar un no en t0: n → n−1 con rebote
const gasta = (c, L, n, t0, o = {}) => L.lt < t0 ? nao(c, n, o) : nao(c, n - 1, { b: L.lt - t0, ...(n === 1 ? { q: L.lt - t0 } : {}), ...o });
const fala = (c, t, L, t0 = .05, dy = 2.6, o = {}) => POST.push(() => { const v = hp(c).add(V((o.dx ?? 0), dy * (c.spec.scale || 1), 0)), k = spring(clamp((L.lt - t0) / .22) * 1.5) * (o.s ?? 1); if (k <= 0) return; FX2D.push(g => { const [x, y, z] = proj(v); if (z >= 1) return; g.save(); g.font = `700 74px ${FONT}`; const ls = t.split('|'), w = Math.max(...ls.map(a => g.measureText(a).width)) + 76, h = 84 * ls.length + 44; g.translate(clamp(x, w * k / 2 + 14, W - w * k / 2 - 14), clamp(y, H * .115, H * .6)); g.scale(k, k); g.rotate(Math.sin(L.T * 5) * .015); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 18; g.fillStyle = o.bg ?? '#fff'; g.strokeStyle = '#14161e'; g.lineWidth = 9; g.beginPath(); g.moveTo(-26, h / 2 - 6); g.lineTo(26, h / 2 - 6); g.lineTo(o.tx ?? 0, h / 2 + 50); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 46); g.fill(); g.shadowBlur = 0; g.stroke(); g.beginPath(); g.moveTo(-21, h / 2 - 9); g.lineTo(21, h / 2 - 9); g.lineTo((o.tx ?? 0) * .8, h / 2 + 34); g.closePath(); g.fill(); g.fillStyle = o.fg ?? '#14161e'; g.textAlign = 'center'; g.textBaseline = 'middle'; ls.forEach((a, i) => g.fillText(a, 0, (i - (ls.length - 1) / 2) * 84 + 5)); g.restore(); }); });
const NAOB = { bg: '#e8283a', fg: '#fff' }, SIMB = { bg: '#22b04a', fg: '#fff' };
// lluvia alrededor de lo que mira la cámara
const chuva = (L, o = {}) => POST.push(() => { const d = V(0, 0, 0); camera.getWorldDirection(d); const c = camera.position.clone().addScaledVector(d, o.d ?? 17), r = RNG(3); r(); CHU.visible = true; const n = Math.round(520 * (o.k ?? 1)); CHU.count = n; for (let i = 0; i < n; i++) { const x = (r() - .5) * 38, z = (r() - .5) * 40, v = 34 + r() * 12, y = 26 - ((L.T * v + r() * 60) % 40); _bd.position.set(c.x + x - y * .07, c.y + y - 4, c.z + z); _bd.rotation.set(0, 0, .07); _bd.scale.set(1, .7 + r() * .8, 1); _bd.updateMatrix(); CHU.setMatrixAt(i, _bd.matrix); } CHU.instanceMatrix.needsUpdate = true; PING.visible = true; for (let i = 0; i < 90; i++) { const t = (L.T * 2.2 + r()) % 1, s = Math.floor(L.T * 2.2 + r() * 5), q = RNG(i * 31 + s * 7 + 1); q(); _bd.position.set(c.x + (q() - .5) * 34, (o.y ?? .1) + .05, c.z + (q() - .5) * 34); _bd.rotation.set(0, 0, 0); _bd.scale.setScalar(.1 + t * .65); _bd.updateMatrix(); PING.setMatrixAt(i, _bd.matrix); } PING.instanceMatrix.needsUpdate = true; });
const raio = (L, t0, a = .5) => { const t = L.lt - t0; if (t >= 0 && t < .34) { const f = (t < .07 ? 1 : t < .13 ? .2 : t < .2 ? .8 : (.34 - t) / .14 * .6) * a; grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, f * .55); sun.intensity += 7 * f; hemi.intensity += 2 * f; } };
// noche del 31: luna azul, farolas cálidas; ch = lluvia
const noite = (L, o = {}) => { night(o.fill ?? 26, { fog: .0042, exp: 1.34, rot: .25, cloud: .9, sun: [-60, 120, 90], ...o }); hemi.intensity = 1.05; hemi.color.setRGB(.46, .56, 1); hemi.groundColor.setRGB(.3, .24, .28); sun.intensity = 2.1; winLit(1.25); LAMPM.emissiveIntensity = 2; SU.starK.value = o.ch === 0 ? 1 : 0; SU.moonK.value = o.ch === 0 ? 1 : 0; if (o.ch !== 0) { M_.cob.roughness = .5; chuva(L, { k: o.ch ?? 1 }); } };
const casaN = (i, x = 0, z = 0) => { const c = i === 'p' ? PADA : CASA[i]; show(c, PTX + x, 0, z); return c; };
const ptD = (L, o = {}) => { use('PT'); day({ sun: [-60, 125, 105], exp: 1.12, fill: 12, cloud: .5, ...o }); hemi.intensity = .9; if (o.casa != null) casaN(o.casa); else PT.terra.visible = true; sh(Pp(...(o.c ?? [0, 0, 6])), o.sh ?? 30); };
const ptN = (L, o = {}) => { use('PT'); noite(L, o); if (o.casa != null) casaN(o.casa); else PT.terra.visible = true; const w = o.ch !== 0; PT.pc.visible = PT.br.visible = w; ROT[0].position.set(PTX + POSTE.x, 13.6, POSTE.z + 3.6); ROT[0].intensity = 520; ROT[0].distance = 60; if (o.casa != null) { ROT[1].position.set(PTX - 2.9, 7.4, 2.4); ROT[1].intensity = 90; ROT[1].distance = 30; } else { ROT[1].position.set(PTX + 10, 11, 12); ROT[1].intensity = 160; ROT[1].distance = 46; } show(FEIXE, PTX + POSTE.x, 15.3, POSTE.z + 3.6); FEIXE.M.material.uniforms.a.value = w ? .34 : .16; sh(Pp(...(o.c ?? [0, 0, 6])), o.sh ?? 30); };
const ruD = (L, o = {}) => { use('RU'); day({ sun: [-55, 125, 100], exp: 1.12, fill: 10, cloud: .5, ...o }); hemi.intensity = .92; sh(o.c ?? V(0, 0, 20), o.sh ?? 32); };
const ruN = (L, o = {}) => { use('RU'); noite(L, o); const c = o.c ?? V(0, 0, 20), w = o.ch !== 0; RU.pc.visible = RU.br.visible = w; ROT.forEach((l, i) => { l.position.set(i ? 10 : -10, 13.5, c.z + (i ? -4 : 4)); l.intensity = 330; l.distance = 58; }); sh(c, o.sh ?? 32); };
const aeD = (L, o = {}) => { use('AE'); day({ sun: [-110, 150, 90], exp: 1.1, cloud: .4, fog: .0007, ...o }); hemi.intensity = .95; sh(V(AEX + (o.x ?? 0), 0, o.z ?? 0), o.sh ?? 130); sun.shadow.camera.far = 1200; sun.shadow.camera.updateProjectionMatrix(); };
const aeN = (L, o = {}) => { use('AE'); night(o.fill ?? 0, { fog: .0012, exp: 1.6, cloud: .3, sun: [-90, 150, 90], rot: .3, ...o }); hemi.intensity = 1.3; sun.intensity = 2.4; sh(V(AEX, 0, 0), o.sh ?? 130); };
const csZ = (z, o = {}) => { use('CS'); innen({ h: .95, s: 1.8, fill: 28, exp: 1.08, sun: [-34, 90, 90], ...o }); DN.ventana(o.noite ?? 0); if (o.noite) { sun.intensity = 1.2; sun.color.setRGB(1, .84, .62); hemi.color.setRGB(1, .86, .72); LAMP.position.set(CSX + z + 3, 12, 4); LAMP.intensity = 190; LAMP.distance = 60; } sh(V(CSX + z, 0, -2), 20); };
const ceN = (o = {}) => { use('CE'); innen({ env: 'warm', h: .85, s: 1.5, fill: 30, exp: 1.1, sun: [-30, 90, 80], hc: [1, .88, .74], ...o }); DN.ventana(1); LAMP.position.set(CEX, 14, 0); LAMP.intensity = 240; LAMP.distance = 60; sh(V(CEX, 0, -2), 24); };
const tiN = (o = {}) => { use('TI'); innen({ h: .95, s: 1.7, fill: 28, exp: 1.08, sun: [-34, 90, 90], ...o }); sh(V(TIX, 0, -2), 20); };
const esN = (o = {}) => { use('ES'); innen({ h: .95, s: 1.7, fill: 30, exp: 1.08, sun: [-30, 80, 90], ...o }); sh(V(ESX, 0, -2), 20); };
const ccN = (o = {}) => { use('CC'); innen({ h: 1, s: 1.8, fill: 30, exp: 1.08, sun: [-34, 90, 90], hc: [.94, .97, 1], ...o }); sh(V(CCX, 0, -2), 20); };
const juN = (L, o = {}) => { use('JU'); night(o.fill ?? 30, { fog: .002, exp: 1.5, cloud: .3, rot: .2, sun: [-60, 120, 100], ...o }); hemi.intensity = 1.2; winLit(1.2); LAMPM.emissiveIntensity = 1.8; JU.fogo(L.T); JU.lt.visible = true; ROT[0].position.set(JUX, 6 + JU.Q.position.y, 4); ROT[0].color.setHex(0xff9a40); ROT[0].intensity = 420 + Math.sin(L.T * 17) * 60; ROT[0].distance = 70; ROT[1].position.set(JUX, 15 + JU.Q.position.y, 16); ROT[1].intensity = 300; ROT[1].distance = 60; sh(V(JUX, JU.Q.position.y, 4), o.sh ?? 40); };
// el hombre: pose con la maleta en la mano derecha
const HS = 1.52, MALP = { aRx: .1, aRz: .16, aRe: .28, aLx: .08, aLz: .1 };
const malH = (s = .5) => { attach(MAL, homem.aR.hand, [.55, -1.95, .1], [0, 0, 0], s); };
const hom = (L, x, z, ry, pose = {}, e = { expr: 'smug', eyes: 'half', mouth: 'grin' }, X = PTX) => { put(homem, X + x, 0, z, ry); A(homem, L, { ...MALP, ...pose }, e); malH(); return homem; };
const GRIN = { expr: 'smug', eyes: 'half', mouth: 'grin' }, GRIN2 = { expr: 'grin', eyes: 'wide', mouth: 'grin' };
// la casa se encoge en espiral y entra en la maleta: k 0→1
const engole = (h, k, dst, o = {}) => { const e = easeIn(k), s = lerp(1, .03, easeInOut(k)); const p = V(PTX, 0, 0).lerp(dst, e); p.y += Math.sin(k * PI) * (o.h ?? 9); h.position.copy(p); h.scale.setScalar(Math.max(.001, k >= 1 ? .001 : s)); h.rotation.set(Math.sin(k * 9) * .3 * k, k * k * 13, Math.sin(k * 7) * .4 * k); h.visible = k < 1; };
// caída con rebote: devuelve [y, aplastado]
const queda = (t, h, T0 = .5) => { if (t < T0) return [h * (1 - (t / T0) ** 2), 1.06]; const u = t - T0, a = .26; if (u < a) return [h * .07 * Math.sin(u / a * PI), 1 + .05 * Math.sin(u / a * PI)]; const v = u - a; return [v < .16 ? h * .018 * Math.sin(v / .16 * PI) : 0, 1 - .07 * Math.exp(-v * 9) * Math.cos(v * 34)]; };
const baque = (h, t, H0, T0 = .5) => { const [y, s] = queda(t, H0, T0); h.position.y = y; h.scale.y = t >= T0 && t < T0 + .08 ? .86 : s; };
const vapor = (L, c, w = 3, n = 10) => VAP.slice(0, n).forEach((s, i) => { const r = RN(i + 9), t = (L.T * (.6 + r() * .4) + r()) % 1; s.visible = true; s.position.set(c.x + (r() - .5) * w + Math.sin(L.T * 2 + i) * .3, c.y + t * 4, c.z + (r() - .5)); s.scale.setScalar(1.1 + t * 2.2); s.material.opacity = .55 * Math.sin(t * PI); s.material.color.setHex(0xffffff); });
const fogos = (L, X, z = -110, n = 6, o = {}) => { for (let i = 0; i < n; i++) { const r = RNG(i * 29 + 7 + Math.floor((L.T + i * .31) / 1.3) * 13); r(); const t = (L.T + i * .31) % 1.3, w = o.w ?? 90, c = V(X + (r() - .5) * w, (o.y ?? 56) + r() * (o.dy ?? 40), z + (r() - .5) * 20); sparks({ lt: t }, c, 0, { n: 140, v: (o.v ?? 24) * (.8 + r() * .5), s: o.s ?? 1.4, dur: 1.25, g: 5, seed: i + 3, col: [0xff4a6a, 0xffd23f, 0x5ad8ff, 0x7aff7a, 0xff8af0, 0xffffff][Math.floor(r() * 6)] }); if (t < .5 && i < 2) { ROT[i].color.setHex([0xff6a8a, 0x7ad8ff][i]); } } };
// rodar como una bola alrededor del centro
const rola = (c, p, a) => { const s = c.spec.scale, q = 2.95 * s; c.root.rotation.set(0, 0, a); c.root.position.set(p.x + Math.sin(a) * q, p.y - Math.cos(a) * q, p.z); };
const senta = (c, x, z, ry, L, pose, e, em) => { sit(c, x, 2.45, z, ry, L, pose); cara(c, L.T + c.seed, { expr: e, mouth: em }); return c; };
const PELE = (() => { const L = []; mae.root.traverse(o => { if (o.isMesh && o.material.color && ['a8683e'].includes(o.material.color.getHexString())) { L.push(o.material); } }); return [...new Set(L)].map(m => [m, m.color.clone()]); })(); const BRANCA = new THREE.Color(0xf6f8ff); const palida = k => PELE.forEach(([m, c]) => m.color.copy(c).lerp(BRANCA, k)); palida(0);
const ponto = (L, x, y, t, s = 1, col = '#ffd23f') => FX2D.push(c => { const k = spring(clamp((L.lt - t) / .2) * 1.5) * s; if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(Math.sin(L.T * 6 + x) * .12); c.font = `700 170px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 26; c.lineJoin = 'round'; c.strokeStyle = '#1a1206'; c.strokeText('?', 0, 0); c.fillStyle = col; c.fillText('?', 0, 0); c.restore(); });
// ===== A · la regla, los niños, los adultos, la vó (0 – 27 s) =====
// 1 «Nesta cidade, você» — calle llena, todos con su contador; la madre ofrece brócoli y el niño gasta un no
shot(0, 'Z', null, L => { ruD(L, { c: V(0, 0, 26) }); put(KIDS[0], 1.9, 0, 30, -.35); A(KIDS[0], L, L.lt < .55 ? { aRx: .4, lean: -.05 } : { aLx: 1.5, aRx: 1.5, aLz: -.2, aRz: -.2, aLe: .2, aRe: .2, lean: -.16, headY: Math.sin(L.T * 22) * .45 }, { expr: 'angry', eyes: 'closed', mouth: L.lt > .5 ? 'talk_wide' : 'frown' }); put(ELT[4], -1.9, 0, 28.6, .5); A(ELT[4], L, { ...TRAG, lean: .16, aLx: 1.35, aRx: 1.35 }, { expr: 'happy', mouth: 'open_smile' }); trag(BRO, ELT[4], [0, -.9, .9], .8); gasta(KIDS[0], L, 10, .6, { s: 1.15 }); nao(ELT[4], 10, { s: .9 }); const l = [...reihe(L, -1, 5, 'walk', { x: 7, z: 24, dz: 5, ry: .1, from: 0 }), ...reihe(L, 1, 5, 'talk', { x: 7, z: 23, dz: 5, from: 0 })]; l.forEach((c, i) => nao(c, 10 - (i % 3), { s: .85 })); kam(L, [0, 26, 74, 0, 7, 10, 58], [0, 5.2, 42, 0, 4.3, 26, 47], easeOut); }, [[0, 'whoosh_big', 1.1], [.45, 'pop', 1.2], [.6, 'shout_kid', 1], [.62, 'ding', 1.1]]);
// 2 «só pode dizer não» — el panadero ofrece pan y le dicen que no
shot(1.39, 'W', 'punch', L => { ptD(L, { casa: 'p' }); pp(padeiro, -2.3, 7.4, .5); A(padeiro, L, { aRx: 1.5, aRz: -.1, aRe: .2, aLx: .4, aLe: 1 }, 'joy'); inR(PAES[0], padeiro, [0, .5, .3], 1.5); pp(ELT[0], 2.4, 7.8, -.4); const q = L.lt > .62; A(ELT[0], L, q ? { ...GEST.cross, headY: Math.sin(L.T * 20) * .4 } : { aRx: .3 }, q ? { expr: 'angry', eyes: 'closed', mouth: 'talk_wide' } : 'neutral'); gasta(ELT[0], L, 9, .7, { s: 1.1 }); nao(padeiro, 10, { s: .8 }); if (q) fala(ELT[0], 'NÃO!', L, .66, .9, { ...NAOB, dx: -2.6, s: .9, tx: 40 }); kp(L, [3, 5.4, 25, 0, 5.6, 6, 46], [0, 5.2, 21.5, 0, 5.6, 6, 45]); }, [[0, 'shop_bell', 1], [.66, 'stamp', 1.3], [.8, 'pop', 1]]);
// 3 «dez vezes» — la ciudad entera desde el aire con un 10 en cada casa
shot(2.55, 'S', null, L => { aeD(L); AE.set(() => ({})); AE.P.forEach(([x, z], i) => { if ((i * 7) % 5 === 0 && Math.abs(x) < 80 && z > -110 && z < 60) nao(V(AEX + x, 19, z), 10, { min: 60, s: 5, k: spring(clamp((L.lt - (i % 9) * .03) / .2) * 1.5) }); }); cx(AEX, [0, 120, 150, 0, 0, -10, 46], [0, 96, 118, 0, 0, -14, 46], L.k); badge('gold', '10 VEZES', W / 2, H * .15, L.lt / .16, 1, 1.25); }, [[0, 'whoosh_up', 1.1], [.05, 'pop', 1.2], [.2, 'pop', 1], [.4, 'ding_reveal', 1]]);
// 4 «por ano» — calendario
shot(3.51, 'I', null, L => { csZ(-20); show(CALN.jan, CSX - 20, 11, 2, .04, .8 * (.6 + .4 * spring(clamp(L.lt / .3)))); cs(-20, KIDS[4], -2.5, 7, .2); A(KIDS[4], L, GEST.cheer, 'joy'); laughF(KIDS[4], L.T); cs(-20, KIDS[3], 2.5, 7, -.2); A(KIDS[3], L, GEST.cheer, 'joy'); laughF(KIDS[3], L.T); nao(KIDS[4], 10, { dy: 2.5 }); nao(KIDS[3], 10, { dy: 2.5 }); cx(CSX - 20, [2, 7.4, 24, 0, 7, 3, 46], [0, 7.4, 22, 0, 7, 3, 46], L.k); }, [[0, 'page_flip_fast', 1.2], [.25, 'pling', 1]]);
// 5 «Depois disso» — el último no se rompe
shot(4.17, 'C', 'punch', L => { ruD(L, { c: V(0, 0, 14), sh: 22 }); steht(ELT[2], L, 0, 16, 0, L.lt < .4 ? { aLx: .3, headX: -.2 } : { ...GEST.hands_head, headX: -.25 }, L.lt < .4 ? 'neutral' : 'shock'); gasta(ELT[2], L, 1, .34, { s: 1.5, dy: 3 }); reihe(L, -1, 3, 'shock', { x: 6, z: 8 }); reihe(L, 1, 3, 'shock', { x: 6, z: 8 }); kam(L, [0, 6.6, 31, 0, 6.8, 14, 42], [0, 6.4, 28, 0, 6.8, 14, 42]); }, [[.3, 'glass_break', 1.4], [.5, 'gasp', 1]]);
// 6 «toda resposta é sim» — tres con 0 y su «SIM!»
shot(5.04, 'R', null, L => { ptD(L, { casa: 5 }); [[ELT[1], -4.2, 8], [ELT[6], 0, 9.4], [ELT[3], 4.2, 8]].forEach(([c, x, z], i) => { const k = L.lt - .1 - i * .26; pp(c, x, z, -x * .05); A(c, L, k > 0 ? { ...GEST.hands_face, aLx: 1.6, aRx: 1.6, headX: .1 + Math.abs(Math.sin(L.T * 9 + i)) * .24 } : { aLx: .2 }, k > 0 ? { expr: 'worried', mouth: 'talk_wide' } : 'worried'); nao(c, 0, { s: .85, dy: 2.7 }); }); kp(L, [-3, 6.4, 29, 0, 6.4, 6, 46], [2, 6.2, 26.5, 0, 6.4, 6, 46]); badge('green', 'SIM!', W * .24, H * .17, (L.lt - .1) / .14, 1, .85); badge('green', 'SIM!', W * .76, H * .17, (L.lt - .62) / .14, 1, .85); badge('green', 'SIM!', W * .5, H * .115, (L.lt - 1.06) / .14, 1, 1.1); }, [[.1, 'boing_metal', 1], [.36, 'boing_metal', 1.1], [1.06, 'ding_reveal', 1.2]]);
// 7 «E o que você responde» — «Dança pra mim?»
shot(6.54, 'W', null, L => { ruD(L, { c: V(0, 0, -6), sh: 24 }); steht(KIDS[2], L, -2.6, -4, .75, { aRx: 1.5, aRe: .2, lean: .1 }, { expr: 'happy', mouth: Math.sin(L.T * 20) > 0 ? 'talk_wide' : 'smile' }); steht(ELT[7], L, 2.3, -5, -.45, L.lt < .7 ? GEST.recoil : GEST.hands_head, 'worried'); nao(KIDS[2], 8, { s: .8 }); nao(ELT[7], 0, { s: .95 }); fala(KIDS[2], 'DANÇA|PRA MIM?', L, .05, 2.2, { s: .82, dx: 1.6 }); reihe(L, 1, 4, 'idle', { x: 7.5, z: -12 }); reihe(L, -1, 4, 'talk', { x: 7.5, z: -12 }); kam(L, [-3, 5.4, 14, 0, 5.6, -5, 46], [1, 5.2, 11.5, 0, 5.6, -5, 46]); }, [[.05, 'pop', 1.2], [.35, 'kid_laugh', 1], [.7, 'gulp', 1]]);
// 8 «tem que cumprir» — y baila en medio de la calle
shot(7.64, 'F', 'punch', L => { ruD(L, { c: V(0, 0, 20), sh: 26 }); const s = Math.sin(L.T * 9); put(ELT[7], 0, Math.abs(Math.sin(L.T * 9)) * .8, 21, Math.sin(L.lt * 7) * .7); A(ELT[7], L, { aLx: 2.8, aRx: 2.8, aLz: .7, aRz: .7, aLe: .5, aRe: .5, lLx: s > 0 ? 1.3 : 0, lLk: s > 0 ? 1.6 : 0, headZ: s * .2 }, { expr: 'worried', mouth: 'grimace' }); volk(L, 0, 18, 12, 8, 11, i => ['laugh', 'clap', 'point'][i % 3], { seed: 9, expr: 'joy' }); confetti(V(0, 0, 21), L.t0, L.T, 50, 1.2); nao(ELT[7], 0, { s: 1.1 }); kam(L, [5, 6, 40, 0, 5, 20, 48], [-2, 5.6, 37, 0, 5, 20, 48]); }, [[0, 'music_box', 1], [.1, 'crowd_laugh', 1.3], [.4, 'confetti', 1]]);
// 9 «Criança gasta tudo» — los niños corren gritando que no
shot(8.53, 'S', null, L => { ruD(L, { c: V(0, 0, 26) }); [0, 1, 2, 4, 6].forEach((k, i) => { const c = KIDS[k]; rennt(c, L, V(-5.4 + i * 2.7, 0, 12 + (i % 2) * 3), V(-5 + i * 2.5, 0, 27 + (i % 2) * 3), i * 1.3, { aLx: 2.5 + Math.sin(L.T * 16 + i) * .3, aRx: 2.5 - Math.sin(L.T * 16 + i) * .3, aLz: .4, aRz: .4 }, 'joy'); cara(c, L.T + i, { expr: 'angry', eyes: 'closed', mouth: Math.sin(L.T * 24 + i) > 0 ? 'scream' : 'talk_wide', noBlink: true }); const n = Math.max(1, 9 - Math.floor((L.lt + i * .05) / .2)); nao(c, n, { s: 1, b: (L.lt + i * .05) % .2 }); }); kam(L, [-3, 7, 48, 0, 4.4, 20, 50], [2, 5.6, 45, 0, 4.6, 26, 49]); badge('red', 'NÃO! NÃO! NÃO!', W / 2, H * .13, L.lt / .14, 1, 1.05); }, [[0, 'kids_shout', 1.3], [.2, 'tick', 1], [.4, 'tick', 1], [.6, 'tick', 1], [.8, 'tick', 1]]);
// 10 «em janeiro»
shot(9.71, 'Z', null, L => { csZ(20); show(CALN.jan, CSX + 20 + .4, 10, -4, -.05, .86); cs(20, KIDS[5], 0, .6, 0, hop(L, 0, 9, .8)); A(KIDS[5], L, GEST.cheer); cara(KIDS[5], L.T, { expr: 'angry', eyes: 'closed', mouth: 'scream', noBlink: true }); nao(KIDS[5], Math.max(1, 5 - Math.floor(L.lt / .17)), { s: 1.1, dy: 2.4, b: L.lt % .17 }); cx(CSX + 20, [-2, 6.6, 16, .2, 6.6, -3, 46], [.6, 6.6, 14, .2, 6.6, -3, 46], L.k); }, [[0, 'page_flip_fast', 1.1], [.17, 'pop', 1], [.34, 'pop', 1], [.51, 'pop', 1]]);
// 11 «Banho? Não.»
shot(10.53, 'W', 'punch', L => { csZ(40); cs(40, ELT[1], -2.6, .2, .7); A(ELT[1], L, { aRx: 1.6, aRe: .1, aRz: -.1, lean: .1 }, 'happy'); const q = L.lt > .5; cs(40, KIDS[1], 2.3, 1, q ? -.2 : -.5); A(KIDS[1], L, q ? { ...GEST.cross, headY: Math.sin(L.T * 24) * .5 } : GEST.recoil, q ? { expr: 'angry', eyes: 'closed', mouth: 'scream' } : 'worried'); vapor(L, V(CSX + 40, 4, -5), 6, 12); gasta(KIDS[1], L, 4, .54, { s: 1.15 }); if (q) fala(KIDS[1], 'NÃO!', L, .5, .4, { ...NAOB, dx: -2.4, s: .85, tx: 50 }); cx(CSX + 40, [2, 6.4, 18, 0, 5.4, -1, 46], [0, 6, 15.6, .2, 5.2, -1, 46], L.k); badge('cyan', 'BANHO?', W / 2, H * .13, L.lt / .14, 1, 1.05); }, [[0, 'water_flow', 1], [.03, 'pop', 1], [.5, 'stamp', 1.3]]);
// 12 «Brócolis? Não.»
shot(11.38, 'R', 'punch', L => { csZ(-20); const q = L.lt > .62; put(KIDS[4], CSX - 20 - .5, 2.5, -1.7, .1); A(KIDS[4], L, q ? { aLx: 1.6, aRx: 1.6, aLe: .2, aRe: .2, lean: -.1, headY: Math.sin(L.T * 24) * .5 } : { aLx: .4, aRx: .4 }, q ? { expr: 'angry', eyes: 'closed', mouth: 'scream' } : 'sus'); const k = easeOut(clamp((L.lt - .64) / .3)); show(BRO, CSX - 18.1 + k * 1.2, 3.75, .8 + k * 1.2, L.T, .72); gasta(KIDS[4], L, 3, .66, { s: 1.15 }); cx(CSX - 20, [-1.6, 7.4, 12.4, 0, 5.4, 0, 46], [.6, 7, 11, 0, 5.4, 0, 46], L.k); badge('green', 'BRÓCOLIS?', W / 2, H * .13, L.lt / .14, 1, 1); }, [[0, 'dishes', 1], [.03, 'pop', 1], [.65, 'stamp', 1.3], [.72, 'tray', 1]]);
// 13 «Dormir? Não.»
shot(12.56, 'S', 'punch', L => { csZ(20, { noite: 1 }); const j = Math.abs(Math.sin(L.T * 7.5)); put(KIDS[6], CSX + 16, 2.9 + j * 2.6, -3, .25); A(KIDS[6], L, { ...GEST.cheer, lLx: j, lRx: j * .6, lLk: j * 1.2, lRk: j }, null); cara(KIDS[6], L.T, { expr: 'angry', eyes: L.lt > .4 ? 'closed' : 'wide', mouth: 'scream', noBlink: true }); gasta(KIDS[6], L, 2, .46, { s: 1.15 }); cx(CSX + 20, [2.4, 8.2, 15.4, -3.4, 7.2, -3, 46], [0, 8, 14, -3.6, 7.2, -3, 46], L.k); badge('gold', 'DORMIR?', W / 2, H * .13, L.lt / .14, 1, 1.05); }, [[0, 'spring', 1.2], [.42, 'spring', 1.2], [.45, 'stamp', 1.2]]);
// 14 «Em fevereiro, a gente come» — cuatro ceros delante del plato
shot(13.49, 'I', null, L => { csZ(-20); show(CALN.fev, CSX - 20, 13.2, -6, 0, .5); [[KIDS[0], -3.4, -.6, .4], [biel, 0, -2, 0], [KIDS[2], 3.4, -.6, -.4]].forEach(([c, x, z, r], i) => { put(c, CSX - 20 + x * .8, 2.7, z - 1, r); A(c, L, { aLx: .8, aRx: .8, aLe: 1.2, aRe: 1.2, headX: .2 }, { expr: 'sad', eyes: 'down', mouth: i === 1 ? 'wavy' : 'frown' }); nao(c, 0, { s: .9, dy: 2.5 }); }); show(JIL, CSX - 20, 3.75, 2.2, L.T * .5, .85); cx(CSX - 20, [-3, 8.4, 15, 0, 6.3, -1, 48], [1, 7.8, 13.4, 0, 6.3, -1, 48], L.k); }, [[0, 'page_flip_fast', 1.1], [.35, 'sad_trombone', .9], [.8, 'stomach', 1]]);
// 15 «até jiló»
shot(14.9, 'C', 'punch', L => { csZ(-20); put(biel, CSX - 20, 2.6, .2, 0); A(biel, L, { aRx: 1.5, aRe: 1.7 + Math.sin(L.T * 14) * .1, aRz: -.3, headX: .02, headZ: Math.sin(L.T * 10) * .1 }, { expr: 'worried', eyes: L.lt > .4 ? 'closed' : 'cry', mouth: Math.sin(L.T * 20) > 0 ? 'grimace' : 'wavy' }); inR(JI1, biel, [-.1, .25, .45], .95); Fs(biel, L, 7.4, 6.6, 0, .1); show(JIL, CSX - 18.3, 3.75, 2.2, 0, .42); badge('green', 'JILÓ!', W / 2, H * .13, (L.lt - .3) / .14, 1, 1.15); }, [[.05, 'crunch', 1.3], [.32, 'yuck', 1.3], [.5, 'crunch', 1]]);
// 16 «Adulto guarda cada» — abrazando la placa de oro
shot(15.77, 'W', null, L => { ptD(L, { casa: 3 }); pp(ELT[4], 0, 8.4, 0); A(ELT[4], L, { aLx: 1.25, aRx: 1.25, aLz: -.42, aRz: -.42, aLe: 1.1, aRe: 1.1, headY: Math.sin(L.T * 6) * .5, sx: Math.sin(L.T * 3) * .1 }, { expr: 'sus', eyes: Math.sin(L.T * 6) > 0 ? 'side_l' : 'side_r', mouth: 'flat' }); trag(PLA[0], ELT[4], [0, -.55, .5], .66); [[KIDS[3], -5, 4, .8], [KIDS[7], 5, 4, -.8]].forEach(([c, x, z, r], i) => { pp(c, x, z, r); A(c, L, { aRx: 1.6, aRe: .1 }, 'gasp'); }); kp(L, [-3, 5.6, 25, 0, 5.2, 7, 44], [2, 5.4, 22, 0, 5.2, 7, 44]); }, [[0, 'sneaky_pluck', 1.1], [.3, 'shimmer', 1.1], [.8, 'sneak_steps', 1]]);
// 17 «não como se fosse ouro» — el tío la pule
shot(17.02, 'F', null, L => { tiN(); put(tio, TIX, 0, 1.6, 0); const q = Math.sin(L.T * 16); A(tio, L, { aLx: 1.35, aLz: -.3, aLe: .9, aRx: 1.35, aRz: -.4 + q * .2, aRe: 1.1 + q * .2, headX: .1 }, 'love'); grin(tio, L.T); POST.push(() => { const h = hp(tio); show(PLA[0], h.x, h.y - 2.1, h.z + 2.2, Math.sin(L.T * 2) * .15, .95); }); aura(L, V(TIX, 4.6, 3.6), 0xffd23f, 46, 3); for (let i = 0; i < 3; i++) stern(V(TIX - 1.4 + i * 1.3, 5.4 - i * .5, 4.2), ((L.lt * 1.4 + i * .33) % 1), .8, '#fff6c0'); cx(TIX, [2.4, 6, 17, 0, 5.4, 1, 43], [-.6, 5.8, 14, 0, 5.4, 1, 43], L.k); badge('gold', 'OURO!', W / 2, H * .13, (L.lt - 1.2) / .14, 1, 1.15); }, [[0, 'squeak_wipe', 1.2], [.3, 'shimmer', 1.2], [.7, 'squeak_wipe', 1], [1.22, 'ding_reveal', 1.2]]);
// 18 «Porque a minha vó» — la ceia entera
const mesa = (L, o = {}) => { const l = [[primo, -5.9, -3.6, 1], [ELT[1], 5.9, -3.6, -1], [KIDS[2], -5.9, 1.2, 1], [ELT[0], 5.9, 1.2, -1], [KIDS[5], -5.9, -8.4, 1], [mae, 5.9, -8.4, -1]]; l.forEach(([c, x, z, s], i) => { if (o.sem === c) return; senta(c, CEX + x, z, s * PI / 2 - s * .55, L, { aLx: 1.1, aRx: 1.1 + Math.sin(L.T * 5 + i) * .2, aLe: .8, aRe: .9, headY: Math.sin(L.T * 1.3 + i) * .2 }, o.e ?? 'happy', o.m ?? (Math.sin(L.T * 8 + i * 2) > 0 ? 'talk' : 'smile')); if (o.n !== false) nao(c, [0, 1, 3, 2, 5, 1][i], { s: .8, dy: 2.4 }); }); };
shot(18.84, 'Z', null, L => { ceN(); mesa(L); put(vo, CEX, 0, -12.6, 0); A(vo, L, { ...TRAG }, 'happy'); trag(SOFTP, vo, [0, .2, .6], .8); cx(CEX, [0, 15, 27, 0, 5.6, -5, 52], [0, 13, 23, 0, 6, -6.5, 52], L.k); }, [[0, 'crowd', 1], [.1, 'glass_clink', 1.1], [.45, 'dishes', 1]]);
// 19 «sempre pergunta»
shot(19.59, 'S', null, L => { ceN(); put(vo, CEX, 0, 13.4, 0); A(vo, L, { ...TRAG, lean: .1, headZ: Math.sin(L.T * 4) * .1 }, { expr: 'smug', eyes: Math.sin(L.T * 5) > .2 ? 'side_l' : 'side_r', mouth: 'smirk' }); trag(SOFTP, vo, [0, -.9, .9], .8); mesa(L, { e: 'worried', m: 'grimace', n: false }); cx(CEX, [2, 6, 27.6, 0, 5, 12, 43], [.4, 5.6, 25, 0, 5, 12, 43], L.k); }, [[0, 'sneaky_pluck', 1.2], [.4, 'steps_soft', 1]]);
// 20 «Quer mais um pouquinho?»
shot(20.71, 'C', 'punch', L => { ceN(); put(vo, CEX, 0, 12.6, 0); const e = easeOut(clamp(L.lt / .3)); A(vo, L, { aLx: 1.3 + e * .25, aRx: 1.3 + e * .25, aLz: -.12, aRz: -.12, aLe: .3, aRe: .3, lean: .12 + e * .12, headX: -.14 }, null); talk(vo, L.T, L.t0, L.t1, 'happy'); trag(SOFTP, vo, [0, -1.1, .8 + e * .3], .9); fala(vo, 'MAIS UM|POUQUINHO?', L, .12, 2.9, { s: .92 }); cx(CEX, [-1, 6.4, 25.4, 0, 5.6, 12, 43], [0, 6.2, 23.6, 0, 5.6, 12, 43], L.k); }, [[.05, 'whoosh_soft', 1.1], [.12, 'pop', 1.2], [.6, 'ding', 1]]);
// 21 «No último Natal»
shot(21.69, 'F', null, L => { ceN(); mesa(L, { sem: primo }); put(vo, CEX - 1.8, 0, -13, .1); A(vo, L, GEST.wave, 'joy'); confetti(V(CEX, 6, -8), L.t0, L.T, 50, 1.4); cx(CEX, [-6, 16, 20, 0, 11, -12, 50], [3, 14, 17, 0, 11, -12, 50], L.k); }, [[0, 'sleigh_bells', 1.2], [.2, 'glass_clink', 1], [.6, 'crowd_laugh', 1]]);
// 22 «meu primo respondeu sim»
const pri = (L, b, pose, f) => { put(primo, CEX, 0, 14, 0); primo.props.barriga.scale.set(b, b * .96, b); A(primo, L, pose, f); };
shot(22.79, 'W', null, L => { ceN(); pri(L, .8, { aRx: 1.35, aRe: 1.5 + Math.sin(L.T * 12) * .35, aRz: -.25, aLx: .9, aLe: 1.1 }, { expr: 'happy', mouth: Math.sin(L.T * 22) > 0 ? 'ah' : 'smile' }); put(vo, CEX + 3.6, 0, 12, -.5); A(vo, L, { ...TRAG, lean: .1 }, 'happy'); trag(SOFTP, vo, [-.5, -.8, .7], .7); fala(primo, 'SIM!', L, .8, 2.5, { ...SIMB, s: 1.05 }); cx(CEX, [-1, 6, 28, .8, 5, 13, 43], [1, 5.8, 25.8, .9, 5, 13, 43], L.k); }, [[0, 'slurp', 1.1], [.4, 'crunch', 1.1], [.82, 'pop', 1.2]]);
// 23 «catorze vezes» — la barriga crece con cada sí
shot(23.97, 'C', null, L => { ceN(); const n = Math.min(14, 1 + Math.floor(L.lt / .088)), f = L.lt % .088 / .088, b = .85 + n * .062 + (n < 14 ? (1 - f) * .05 : Math.sin(L.lt * 20) * .02); pri(L, b, { aLx: .5, aRx: .5, aLz: 1.0, aRz: 1.0, aLe: .7, aRe: .7, headX: -.1 + Math.abs(Math.sin(L.T * 18)) * .2 }, { expr: 'worried', eyes: n > 9 ? 'wide' : 'happy', mouth: Math.sin(L.T * 30) > 0 ? 'talk_wide' : 'grin' }); cx(CEX, [0, 5.4, 27, 0, 5, 13, 43], [0, 5.2, 24.5, 0, 5, 13, 45], L.k); badge('green', `SIM × ${n}`, W / 2, H * .15, 1, 1, 1.25 + (n < 14 ? (1 - f) * .12 : 0)); }, [[0, 'pop', 1.1], [.18, 'pop', 1], [.35, 'pop', 1.1], [.53, 'pop', 1], [.7, 'pop', 1.1], [.88, 'pop', 1], [1.06, 'pop', 1.2], [1.22, 'ding_reveal', 1.1], [1.3, 'stretch', 1]]);
// 24 «Ele saiu da ceia»
shot(25.4, 'S', null, L => { ptN(L, { casa: 5, ch: 0 }); CASA[5].userData.door.rotation.y = 1.5; const a = -Math.min(1.3, easeIn(clamp((L.lt - .4) / .6)) * 1.35); primo.props.barriga.scale.set(1.72, 1.66, 1.72); primo.root.visible = true; primo.root.scale.setScalar(.9); rola(primo, Pp(0, 2.7, 5.4), a); actuar(primo, 0, [[0, { aLx: .6, aRx: .6, aLz: 1.3, aRz: 1.3, lLx: .3, lRx: -.2 }]], { T: L.T, weight: false }); cara(primo, L.T, { expr: 'shock', mouth: 'o' }); pp(vo, 3.9, 4.4, -.5); A(vo, L, GEST.wave, 'joy'); kp(L, [0, 10.5, 25, 0, 4.4, 4, 45], [1, 9.6, 22, .4, 4.2, 4, 45]); }, [[0, 'door_open', 1.1], [.4, 'slip', 1.2], [.7, 'man_scream', .8]]);
// 25 «rolando» — calle abajo como una pelota
shot(26.42, 'R', null, L => { ruN(L, { c: V(0, 0, 18), ch: 0 }); const x = lerp(-9, 8, L.k); primo.props.barriga.scale.set(1.72, 1.66, 1.72); primo.root.visible = true; rola(primo, V(x, 2.55 + Math.abs(Math.sin(L.lt * 9)) * .9, 20), -L.lt * 9); actuar(primo, 0, [[0, { aLx: 1, aRx: 1, aLz: 1.2, aRz: 1.2, lLx: .5, lRx: -.4 }]], { T: L.T, weight: false }); cara(primo, L.T, { expr: 'shock', mouth: 'scream' }); [KIDS[1], KIDS[3], ELT[2]].forEach((c, i) => { steht(c, L, -4 + i * 4, 9, 0, i % 2 ? GEST.cheer : { aRx: 1.6, aRe: .1 }, 'joy'); laughF(c, L.T + i); }); kam(L, [0, 5, 37, -1.4, 4.4, 18, 48], [1, 5, 35, 1.6, 4.4, 18, 48]); dust(V(x - 2, 0, 20), L.t0, L.T, 8, .8); }, [[0, 'ball_roll', 1.3], [.1, 'crowd_laugh', 1.1], [.35, 'boing_metal', 1.1]]);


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
window.DBG = { THREE, scene, camera, renderer, SETS, biel };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
