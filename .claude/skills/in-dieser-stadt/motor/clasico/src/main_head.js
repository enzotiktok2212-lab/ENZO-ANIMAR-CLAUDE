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
