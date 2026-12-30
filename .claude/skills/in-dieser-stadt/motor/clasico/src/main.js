// SCHACH — «In dieser Welt ist Schach Macht.» Carlsen contra Fischer.
// Mundo en scwelt.js, reparto en scvolk.js; motor de WALZE/WEIHNACHT (HDRI, PBR, AO, supermuestreo). Cada escenario en su X lejana.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, faceTexture } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import * as SW from './scwelt.js';
import * as VO from './scvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI; const { Q, TOP, sq, parse, FEN, malBrett, kroneC, riese, T_ } = SW;
await document.fonts.load('700 40px Cap'); for (const f of ['Bungee', 'Titan', 'Lucky', 'Lilita']) await document.fonts.load(`40px ${f}`); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = (await (await fetch('./pieza.json')).json()).dur, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x101020, .002);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 3000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
ao.overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse(o => { cache.set(o, o.visible); if (o.isPoints || o.isLine || o.isSprite || o.userData.noAO || (o.isMesh && o.material?.transparent)) o.visible = false; }); };
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .006 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { renderer.toneMapping = THREE.NeutralToneMapping; }
const sky = nightSky(scene); sky.sky.material.depthWrite = false; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false; const NUBEN = { update() {} };
// luces: siempre las mismas (no se recompilan los materiales); K1 y K2 son focos de color colocados por plano
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .1; sun.shadow.radius = 3; scene.add(sun, sun.target);
const rim = rimLight(scene); const FILL = new THREE.PointLight(0xffffff, 0, 0, 1.3), K1 = new THREE.PointLight(0xffffff, 0, 0, 1.5), K2 = new THREE.PointLight(0xffffff, 0, 0, 1.5); scene.add(FILL, K1, K2);
let SUNOFF = V(-40, 90, 60), RIMOFF = V(40, 45, -70);
function sh(p, s = 16) { const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 500 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(SUNOFF.clone().setLength(150)); rim.target.position.copy(p); rim.position.copy(p).add(RIMOFF); }
const ENVK = await loadEnv(renderer, ['studio', 'night', 'cinema_hall', 'school_hall', 'warm_restaurant_night', 'small_empty_house', 'qwantani_dusk_2_puresky', 'moonless_golf', 'snowy_park_01']);
const setEnv = (k, i = .4) => { scene.environment = ENVK[k]; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const X = { ERDE: 0, BUEHNE: 2000, ARCHIV: 4000, HUETTE: 6000, PRESSE: 8000, MARKT: 10000, TUNNEL: 12000, ARENA: 14000, FLUCH: 16000, EIS: 18000, KAMPF: 20000, THRON: 22000, KAMMER: 24000, GRAB: 26000 };
const FACE = (e, m) => faceTexture({ custom: 'kit', style: 'plain', eyes: e, mouth: m, browColor: '#2a1a10', iris: '#3a2414' });
const ERD = await SW.erde(scene, X.ERDE), BUE = await SW.buehne(scene, X.BUEHNE), ARC = await SW.archiv(scene, X.ARCHIV), HUE = await SW.huette(scene, X.HUETTE), PRE = await SW.presse(scene, X.PRESSE), MAR = await SW.markt(scene, X.MARKT), TUN = await SW.tunnel(scene, X.TUNNEL);
const ARE = await SW.arena(scene, X.ARENA, [FACE('happy', 'laugh'), FACE('normal', 'open_smile'), FACE('wide', 'o'), FACE('happy', 'grin')]);
const FLU = await SW.fluch(scene, X.FLUCH), EIS = await SW.eis(scene, X.EIS), KAM = await SW.kampf(scene, X.KAMPF), THR = await SW.thron(scene, X.THRON), KMR = await SW.kammer(scene, X.KAMMER), GRA = await SW.friedhof(scene, X.GRAB);
const DOM = SW.domSky(scene); const SETS = { ERDE: ERD.g, BUEHNE: BUE.g, ARCHIV: ARC.g, HUETTE: HUE.g, PRESSE: PRE.g, MARKT: MAR.g, TUNNEL: TUN.g, ARENA: ARE.g, FLUCH: FLU.g, EIS: EIS.g, KAMPF: KAM.g, THRON: THR.g, KAMMER: KMR.g, GRAB: GRA.g };
const TI = await SW.tisch(scene);
// ---------- reparto ----------
await loadPelos(Object.values(VO.HAIR).map(h => h[0]));
const magnus = VO.makeMagnus(scene), magnus2 = VO.makeMagnus(scene), statue = VO.makeMagnus(scene), fischer = VO.makeFischer(scene), alt = VO.makeFischerAlt(scene), koch = VO.makeFischerKoch(scene), rep = VO.makeReporterin(scene), rep2 = VO.makeReporter(scene), kamera = VO.makeKamera(scene);
for (const m of [magnus, magnus2, statue]) ponPelo(m, ...VO.HAIR.magnus); for (const f of [fischer, koch]) ponPelo(f, ...VO.HAIR.fischer); ponPelo(rep, ...VO.HAIR.rep); VO.vergolden(statue);
for (const m of [magnus, magnus2, fischer, alt, koch]) kitFace(m, 'hero'); kitFace(statue, 'plain'); kitFace(rep, 'girl'); kitFace(rep2, 'hero'); kitFace(kamera, 'plain');
const SOW = Array.from({ length: 8 }, (_, i) => VO.makeSowjet(scene, i)), AGE = Array.from({ length: 6 }, (_, i) => VO.makeAgent(scene, i)), PUB = Array.from({ length: 26 }, (_, i) => VO.makePublikum(scene, i));
SOW.forEach((c, i) => kitFace(c, i % 3 === 2 ? 'mustache' : 'plain')); AGE.forEach(c => kitFace(c, 'villain')); PUB.forEach((c, i) => kitFace(c, ['plain', 'girl', 'hero', 'girl', 'mustache', 'kid'][i % 6]));
const CR = PUB, MAIN = [magnus, magnus2, statue, fischer, alt, koch, rep, rep2, kamera], POOL = [...MAIN, ...SOW, ...AGE, ...PUB];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = []; function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const SHM = [mat(0xf4b828, { metalness: .85, roughness: .22 }), mat(0x5a2024, { roughness: .5 }), mat(0xa8ecff, { roughness: .08, emissive: 0x0a5a8a, emissiveIntensity: .6 })];
const SHARD = Array.from({ length: 70 }, (_, i) => P_((() => { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(1, 0), SHM[0]); m.castShadow = true; m.scale.set(1, .6, .5); scene.add(m); return m; })()));
const CONF = Array.from({ length: 110 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.34, .5), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x18c0c8, 0xff4a8a, 0x2a6ad8, 0xff8a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.12, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8))), SWEAT = Array.from({ length: 4 }, () => P_(sphere(.15, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const DUST = Array.from({ length: 16 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .5, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const STERN = canvasTex(256, 256, (c, w) => { c.translate(w / 2, w / 2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.12, 'rgba(255,255,255,.75)'); g.addColorStop(.4, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-w / 2, -w / 2, w, w); c.fillStyle = '#fff'; for (const [l, b] of [[w * .48, 7], [w * .3, 5]]) for (let k = 0; k < 4; k++) { c.save(); c.rotate(k * PI / 2 + (b === 5 ? PI / 4 : 0)); c.beginPath(); c.moveTo(0, -b); c.lineTo(l, 0); c.lineTo(0, b); c.fill(); c.restore(); } });
const SOFT = canvasTex(64, 64, (c, w) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
const EYEG = Array.from({ length: 14 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: STERN, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); scene.add(s); return P_(s); }); let eyeN = 0;
const SCHOCK = Array.from({ length: 2 }, () => { const m = new THREE.ShaderMaterial({ ...SW.add({}), toneMapped: undefined, uniforms: { col: { value: V(1, .2, .1) }, op: { value: 1 } }, vertexShader: 'varying vec3 n,v; void main(){ n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 n,v; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); gl_FragColor=vec4(col*(f*2.2+.16)*op,1.); }' }); const o = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); o.userData.noAO = true; scene.add(o); return P_(o); });
const KRONE = P_(THR.kr); const FI = SW.fisch(scene, 0x9ad0e8, 1.25); P_(FI.g); { const tie = SW.G(FI.g, 1.0, -.95, .95); box(.4, .3, .16, mat(0x18c0c8), .06, tie, 0, .2, 0); box(.44, 1.2, .12, mat(0x18c0c8), .06, tie, 0, -.5, 0); tie.rotation.x = -.25; const dummy = { spec: { headScale: 1.5 }, head: SW.G(FI.g, 1.5, .35, 0), props: {} }; dummy.head.rotation.y = PI / 2; ponPelo(dummy, ...VO.HAIR.magnus); FI.hair = dummy.head; }
const MESSER = P_((() => { const g = new THREE.Group(); const s = new THREE.Shape([[0, 0], [4.4, 0], [4.4, .5], [3.9, 1.5], [0, 1.5]].map(q => new THREE.Vector2(...q))); const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .03 }), mat(0xe8f0f8, { metalness: .85, roughness: .15 })); b.castShadow = true; g.add(b); cyl(.26, .26, 1.8, mat(0x4a2a18, { roughness: .5 }), 12, g, -.9, 1.0, .05).rotation.z = PI / 2; return g; })());
const mikro = () => P_((() => { const g = new THREE.Group(); cyl(.16, .13, 1.3, mat(0x1c1c22, { roughness: .4 }), 12, g, 0, -.4, 0); sphere(.3, mat(0x2a2a30, { roughness: .9 }), g, 0, .45, 0, 14, 10); return g; })()); const MIK = mikro(), MIK2 = mikro(); box(.6, .5, .6, mat(0xf0584a), .08, MIK, 0, .02, 0); box(.6, .5, .6, mat(0x2a7ae0), .08, MIK2, 0, .02, 0);
const CUP = P_((() => { const g = new THREE.Group(); SW.cup(g, 0, 0, 0, 1.5); return g; })()); const EGO = P_((() => { const g = new THREE.Group(); box(5, 2.2, 5, mat(0x1c1830, { roughness: .25, metalness: .4 }), .12, g, 0, 1.1, 0); const t = textPlane(4, 1.5, 640, 240, (c, w, h) => { c.fillStyle = '#f4c040'; c.fillRect(0, 0, w, h); T_(c, 'EGO', w / 2, h / 2 + 10, 190, '#241408', 'Bungee'); }); t.position.set(0, 1.1, 2.56); g.add(t); return g; })());
const STUHL = P_((() => { const s = new THREE.Group(), m = mat(0x5a1a22, { roughness: .6 }), w = mat(0x3a2216, { roughness: .4 }); box(3, .4, 2.6, m, .16, s, 0, 2.15, 0); box(3, 3.6, .4, m, .16, s, 0, 4, -1.4); for (const x of [-1, 1]) for (const z of [-1, 1]) box(.3, 2.1, .3, w, .05, s, x * 1.25, 1, z); return s; })());
// brasas / motas de luz de los dominios
const GN = 420; const GLP = (() => { const r = RNG(5), b = Array.from({ length: GN }, () => [r(), r(), r(), r()]); const g = new THREE.BufferGeometry(), p = new Float32Array(GN * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.PointsMaterial({ map: SOFT, size: .7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }); const o = new THREE.Points(g, m); o.frustumCulled = false; scene.add(o); P_(o);
  return (T, c, col, vy = 1.4, box_ = [46, 24, 46], size = .34) => { o.visible = true; o.position.set(0, 0, 0); m.color.setRGB(...col); m.size = size; b.forEach((q, i) => { const w = (v, s) => ((v % s) + s) % s; p[i * 3] = c.x + w(q[0] * box_[0] + Math.sin(T * .8 + q[3] * 9) * 1.5, box_[0]) - box_[0] / 2; p[i * 3 + 1] = c.y + w(q[1] * box_[1] + T * vy * (.5 + q[3]), box_[1]) - 1; p[i * 3 + 2] = c.z + w(q[2] * box_[2] + Math.cos(T * .6 + q[3] * 7) * 1.5, box_[2]) - box_[2] / 2; }); g.attributes.position.needsUpdate = true; }; })();
const UPD = [], UPD2 = []; const blink = () => {}; const AIR = aire(scene, 260), SNOWF = aire(scene, 420); let SNOWK = 0, AIRK = .3; const BIRDS = {}; let MODE = 'in', BIRDSON = 0;
function setSky(a, b, c) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...a); u.mid.value.setRGB(...b); u.hor.value.setRGB(...c); }
// ---------- luz de cada escenario: [hemi, hemiSuelo, k] [sol, k, dirección] [contra, k] [relleno, k] niebla [color, dens] env [nombre, k] exp ----------
const LI = {
  space: { h: [.5, .6, 1, .2, .2, .4, .35], s: [1, .95, .85, 3.2, 70, 50, 60], r: [.5, .7, 1, 3], f: [1, 1, 1, 0], fog: [0, 0, .02, 0], e: ['studio', .22], sky: [[.004, .006, .03], [.012, .018, .07], [.03, .03, .12]], st: 1, x: 1.05 },
  show: { h: [.7, .7, 1, .3, .2, .5, .5], s: [1, .94, .86, 2.3, 12, 90, 60], r: [.6, .5, 1, 3.4], f: [1, .92, .84, 34], fog: [.05, .04, .13, .006], e: ['studio', .3], x: 1.0 },
  retro: { h: [1, .86, .64, .4, .28, .18, .7], s: [1, .84, .58, 2.3, -30, 90, 60], r: [1, .8, .5, 1.6], f: [1, .86, .64, 42], fog: [.2, .13, .07, .006], e: ['warm_restaurant_night', .4], x: 1.0 },
  loft: { h: [.5, .6, .9, .4, .26, .16, .55], s: [1, .76, .44, 2.1, 6, 90, 26], r: [.3, 1, .8, 2.2], f: [1, .82, .6, 30], fog: [.05, .06, .1, .004], e: ['warm_restaurant_night', .32], x: 1.0 },
  presse: { h: [.9, .95, 1, .4, .4, .5, .8], s: [1, .95, .88, 2.3, -22, 70, 80], r: [.6, .9, 1, 1.4], f: [1, .95, .9, 40], fog: [.08, .12, .18, .003], e: ['school_hall', .4], x: .98 },
  markt: { h: [.9, 1, 1, .5, .6, .6, .9], s: [1, .97, .92, 2.4, 30, 80, 70], r: [.6, .9, 1, 1.2], f: [1, .96, .9, 30], fog: [.6, .75, .8, .003], e: ['school_hall', .42], x: .98 },
  tunnel: { h: [.7, .8, 1, .3, .3, .4, .6], s: [1, .96, .9, 1.9, 8, 90, 50], r: [.6, .8, 1, 4], f: [1, .94, .86, 44], fog: [.3, .36, .5, .008], e: ['studio', .3], x: 1.0 },
  arena: { h: [.8, .76, 1, .36, .26, .5, .7], s: [1, .93, .84, 2.5, 26, 90, 36], r: [1, .7, .4, 2.6], f: [1, .93, .86, 30], fog: [.07, .05, .16, .0035], e: ['studio', .3], x: 1.0 },
  dunkel: { h: [.4, .4, .8, .1, .1, .2, .22], s: [1, .9, .85, 1.5, 26, 90, 36], r: [.6, .5, 1, 3], f: [1, .9, .86, 22], fog: [.012, .01, .03, .02], e: ['night', .14], x: 1.0 },
  rot: { h: [1, .42, .3, .4, .06, .04, .75], s: [1, .62, .46, 2.3, 26, 80, 46], r: [1, .16, .06, 5.5], f: [1, .8, .7, 40], fog: [.26, .02, .02, .0045], e: ['qwantani_dusk_2_puresky', .3], dom: 0, x: 1.05 },
  blau: { h: [.62, .74, 1, .2, .24, .5, .7], s: [1, .95, .92, 2.2, -26, 80, 46], r: [.2, .9, 1, 5], f: [1, .88, .82, 40], fog: [.02, .1, .2, .003], e: ['night', .4], dom: 1, x: 1.05 },
  split: { h: [.8, .6, .9, .3, .2, .3, .7], s: [1, .9, .9, 2.0, 0, 90, 60], r: [1, .6, 1, 3], f: [1, .92, .9, 30], fog: [.14, .05, .14, .003], e: ['night', .3], dom: 2, x: 1.05 },
  thron: { h: [1, .88, .74, .5, .3, .2, .75], s: [1, .86, .62, 2.6, 24, 70, 70], r: [1, .8, .4, 2], f: [1, .9, .76, 40], fog: [.2, .12, .08, .004], e: ['warm_restaurant_night', .5], x: 1.0 },
  kammer: { h: [.6, .56, .5, .2, .16, .12, .3], s: [1, .74, .42, 1.6, 10, 60, -70], r: [1, .7, .34, 3], f: [1, .82, .62, 26], fog: [.05, .035, .02, .012], e: ['warm_restaurant_night', .16], x: 1.0 },
  schnee: { h: [.72, .82, 1, .6, .66, .8, .95], s: [1, .84, .68, 1.7, -50, 50, 60], r: [1, .7, .5, 1.6], f: [1, .9, .8, 16], fog: [.62, .7, .86, .0042], e: ['snowy_park_01', .36], sky: [[.24, .34, .6], [.62, .66, .84], [.96, .8, .74]], st: .1, x: .94 } };
let LK = null;
function licht(n, o = {}) { const L = { ...LI[n], ...o }; LK = n; MODE = 'in'; hemi.color.setRGB(L.h[0], L.h[1], L.h[2]); hemi.groundColor.setRGB(L.h[3], L.h[4], L.h[5]); hemi.intensity = L.h[6] * (o.hk ?? 1); sun.color.setRGB(L.s[0], L.s[1], L.s[2]); sun.intensity = L.s[3] * (o.sk ?? 1); SUNOFF = V(L.s[4], L.s[5], L.s[6]); rim.color.setRGB(L.r[0], L.r[1], L.r[2]); rim.intensity = L.r[3]; FILL.color.setRGB(L.f[0], L.f[1], L.f[2]); FILL.intensity = L.f[3] * (o.fk ?? 1); scene.fog.color.setRGB(L.fog[0], L.fog[1], L.fog[2]); scene.fog.density = L.fog[3]; setEnv(...L.e); renderer.toneMappingExposure = L.x * .98;
  sky.sky.visible = !!L.sky; if (L.sky) setSky(...L.sky); sky.sky.material.uniforms.starK.value = L.st ?? 0; sky.sky.material.uniforms.cloud.value = 0; DOM.visible = L.dom != null; if (DOM.visible) DOM.u.mode.value = L.dom; bloom.strength = .3; bloom.threshold = .85; }
const k1 = (p, col, i) => { K1.position.copy(p); K1.color.setRGB(...col); K1.intensity = i; }, k2 = (p, col, i) => { K2.position.copy(p); K2.color.setRGB(...col); K2.intensity = i; };
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.head.rotation.set(0, 0, 0); c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); if (!SHARD.includes(p)) p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; TI.g.visible = false; TI.g.rotation.set(0, 0, 0); TI.ST.forEach(s => { s.visible = true; s.position.x = 0; }); TI.uhr.visible = true; K1.intensity = K2.intensity = 0; eyeN = 0; EVAL = null; PRE.mics.forEach((m, i) => { m.position.set([-5.5, -4.7, -1.3, 1.3, 4.7, 5.5][i], 3.4, 1.3); m.rotation.set(0, 0, 0); }); RIMOFF = V(40, 45, -70); fluchBruch(0); FLU.g.position.y = 0; TI.setUhr('1:30', '1:30'); FLU.BU.forEach(b => b.visible = false); FLU.PA.forEach(b => b.visible = false); ERD.net.material.opacity = 0; GRA.F64.forEach(p => p.visible = false); DOM.u.crack.value = 0; DOM.u.front.value = 0; BUE.pod.visible = true;
  grade.uniforms.vig.value = .3; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; SNOWK = 0; AIRK = .3; SHAKE = 0; DOF = 1; licht('arena'); }
// romper el dominio de Fischer: cada pieza gigante sale volando y gira
const BR = FLU.g.children.filter(o => o !== FLU.fl && !FLU.BU.includes(o) && !FLU.PA.includes(o)).map((o, i) => { const r = RNG(i * 31 + 7); return { o, p: o.position.clone(), q: o.quaternion.clone(), v: V((r() - .5) * 60, 12 + r() * 46, 10 + r() * 34), w: V(r() - .5, r() - .5, r() - .5).multiplyScalar(5) }; }); let brk = 0;
function fluchBruch(t) { if (!t && !brk) return; brk = t; for (const b of BR) { b.o.position.copy(b.p).addScaledVector(b.v, t); b.o.position.y -= t * t * 9; b.o.quaternion.copy(b.q); if (t) b.o.rotateOnAxis(b.w.clone().normalize(), b.w.length() * t); } FLU.fl.position.y = -t * 40; }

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
const proj = v => { camera.updateProjectionMatrix(); camera.updateMatrixWorld(); const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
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
const KEY = /^(Welt|Macht|Schach|stärkste|stärksten|Geschichte|Magnus|Carlsen|Carlsens|Nummer|eins|Mensch|schlagen|allein|selbst|gewinnt|Bobby|Fischer|Fischers|größte|Sowjetunion|besiegt|weg|zurück|Nacht|Finale|Tisch|Reporterin|Reporter|Spaß|hasse|Moment|ähnlich|Genie|Schachgott|goldenen|Sowjets|gescheitert|König|verlieren|Nö|gewinnen|langsam|Mikrofon|Fisch|Schneidebrett|Ego|zerbricht|Kleiner|Neunzehn|Zwanzig|Minute|spät|immer|perfekt|Fehler|Patzer|Zug|Angriff|abgewehrt|Falle|zwölf|Bewertungsbalken|Millimeter|Remis|überflüssig|Hände|zusammen|Domain|Expansion|Verfluchtes|Verfluchte|Brett|Hass|null|mischt|Eröffnung|wertlos|Können|zwei|Sekunden|Endloses|Endlose|Endspiel|Mittelspiel|stärksten|Welten|krachten|Herausforderer|Ich|zufrieden|Bauer|Ende|zersprang|Dame|angegriffen|sah|sechs|acht|Turm|schlägt|Schachmatt|vergessen|derselbe|verschwand|niemandem|Feinde|starb|vierundsechzig|Felder|Schachbrett|Zeiten)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; let HUD = null; let EVAL = null; const FX2D = [];
//@@PLANOS@@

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
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.min(bloom.strength, .13); bloom.threshold = .93; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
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
  AIR.update(T, ctr, 'polvo', AIRK); SNOWF.update(T, ctr, 'nieve', SNOWK);
  DOM.position.copy(camera.position); DOM.u.t.value = T;
  sun.castShadow = sun.intensity >= .45; sky.sky.position.copy(camera.position);
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0022 * clamp((26 - fd) / 14); bokeh.enabled = HQ && QS.get('dof') === '1'; }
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
  for (const f of FX2D) f(octx); if (EVAL) drawEval(octx, EVAL); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, scene, camera, renderer, loadPelos, ponPelo, magnus, fischer };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
