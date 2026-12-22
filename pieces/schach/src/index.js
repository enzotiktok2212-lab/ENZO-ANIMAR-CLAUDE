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
const DUR = 156.4, U = W / 720;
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
const EYEG = Array.from({ length: 14 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: STERN, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); scene.add(s); return P_(s); }); let eyeN = 0;
const SCHOCK = Array.from({ length: 2 }, () => { const m = new THREE.ShaderMaterial({ ...SW.add({}), toneMapped: undefined, uniforms: { col: { value: V(1, .2, .1) }, op: { value: 1 } }, vertexShader: 'varying vec3 n,v; void main(){ n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 n,v; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); gl_FragColor=vec4(col*(f*2.2+.16)*op,1.); }' }); const o = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); o.userData.noAO = true; scene.add(o); return P_(o); });
const KRONE = P_(THR.kr); const FI = SW.fisch(scene, 0x9ad0e8, 1.25); P_(FI.g); { const tie = SW.G(FI.g, 1.0, -.95, .95); box(.4, .3, .16, mat(0x18c0c8), .06, tie, 0, .2, 0); box(.44, 1.2, .12, mat(0x18c0c8), .06, tie, 0, -.5, 0); tie.rotation.x = -.25; const dummy = { spec: { headScale: 1.5 }, head: SW.G(FI.g, 1.5, .35, 0), props: {} }; dummy.head.rotation.y = PI / 2; ponPelo(dummy, ...VO.HAIR.magnus); FI.hair = dummy.head; }
const MESSER = P_((() => { const g = new THREE.Group(); const s = new THREE.Shape([[0, 0], [4.4, 0], [4.4, .5], [3.9, 1.5], [0, 1.5]].map(q => new THREE.Vector2(...q))); const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .03 }), mat(0xe8f0f8, { metalness: .85, roughness: .15 })); b.castShadow = true; g.add(b); cyl(.26, .26, 1.8, mat(0x4a2a18, { roughness: .5 }), 12, g, -.9, 1.0, .05).rotation.z = PI / 2; return g; })());
const mikro = () => P_((() => { const g = new THREE.Group(); cyl(.16, .13, 1.3, mat(0x1c1c22, { roughness: .4 }), 12, g, 0, -.4, 0); sphere(.3, mat(0x2a2a30, { roughness: .9 }), g, 0, .45, 0, 14, 10); return g; })()); const MIK = mikro(), MIK2 = mikro(); box(.6, .5, .6, mat(0xf0584a), .08, MIK, 0, .02, 0); box(.6, .5, .6, mat(0x2a7ae0), .08, MIK2, 0, .02, 0);
const CUP = P_((() => { const g = new THREE.Group(); SW.cup(g, 0, 0, 0, 1.5); return g; })()); const EGO = P_((() => { const g = new THREE.Group(); box(5, 2.2, 5, mat(0x1c1830, { roughness: .25, metalness: .4 }), .12, g, 0, 1.1, 0); const t = textPlane(4, 1.5, 640, 240, (c, w, h) => { c.fillStyle = '#f4c040'; c.fillRect(0, 0, w, h); T_(c, 'EGO', w / 2, h / 2 + 10, 190, '#241408', 'Bungee'); }); t.position.set(0, 1.1, 2.56); g.add(t); return g; })());
const STUHL = P_((() => { const s = new THREE.Group(), m = mat(0x5a1a22, { roughness: .6 }), w = mat(0x3a2216, { roughness: .4 }); box(3, .4, 2.6, m, .16, s, 0, 2.15, 0); box(3, 3.6, .4, m, .16, s, 0, 4, -1.4); for (const x of [-1, 1]) for (const z of [-1, 1]) box(.3, 2.1, .3, w, .05, s, x * 1.25, 1, z); return s; })());
// brasas / motas de luz de los dominios
const GN = 420; const GLP = (() => { const r = RNG(5), b = Array.from({ length: GN }, () => [r(), r(), r(), r()]); const g = new THREE.BufferGeometry(), p = new Float32Array(GN * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.PointsMaterial({ map: STERN, size: .7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }); const o = new THREE.Points(g, m); o.frustumCulled = false; scene.add(o); P_(o);
  return (T, c, col, vy = 1.4, box_ = [46, 24, 46], size = .7) => { o.visible = true; o.position.set(0, 0, 0); m.color.setRGB(...col); m.size = size; b.forEach((q, i) => { const w = (v, s) => ((v % s) + s) % s; p[i * 3] = c.x + w(q[0] * box_[0] + Math.sin(T * .8 + q[3] * 9) * 1.5, box_[0]) - box_[0] / 2; p[i * 3 + 1] = c.y + w(q[1] * box_[1] + T * vy * (.5 + q[3]), box_[1]) - 1; p[i * 3 + 2] = c.z + w(q[2] * box_[2] + Math.cos(T * .6 + q[3] * 7) * 1.5, box_[2]) - box_[2] / 2; }); g.attributes.position.needsUpdate = true; }; })();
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
  blau: { h: [.45, .8, 1, .1, .3, .5, .8], s: [.86, .95, 1, 2.2, -26, 80, 46], r: [.2, .9, 1, 5], f: [1, .94, .9, 36], fog: [.02, .1, .2, .003], e: ['night', .4], dom: 1, x: 1.05 },
  split: { h: [.8, .6, .9, .3, .2, .3, .7], s: [1, .9, .9, 2.0, 0, 90, 60], r: [1, .6, 1, 3], f: [1, .92, .9, 30], fog: [.14, .05, .14, .003], e: ['night', .3], dom: 2, x: 1.05 },
  thron: { h: [1, .88, .74, .5, .3, .2, .75], s: [1, .86, .62, 2.6, 24, 70, 70], r: [1, .8, .4, 2], f: [1, .9, .76, 40], fog: [.2, .12, .08, .004], e: ['warm_restaurant_night', .5], x: 1.0 },
  kammer: { h: [.6, .56, .5, .2, .16, .12, .3], s: [1, .74, .42, 1.6, 10, 60, -70], r: [1, .7, .34, 3], f: [1, .82, .62, 26], fog: [.05, .035, .02, .012], e: ['warm_restaurant_night', .16], x: 1.0 },
  schnee: { h: [.72, .82, 1, .6, .66, .8, .95], s: [1, .84, .68, 1.7, -50, 50, 60], r: [1, .7, .5, 1.6], f: [1, .9, .8, 16], fog: [.62, .7, .86, .0042], e: ['snowy_park_01', .36], sky: [[.24, .34, .6], [.62, .66, .84], [.96, .8, .74]], st: .1, x: .94 } };
let LK = null;
function licht(n, o = {}) { const L = { ...LI[n], ...o }; LK = n; MODE = 'in'; hemi.color.setRGB(L.h[0], L.h[1], L.h[2]); hemi.groundColor.setRGB(L.h[3], L.h[4], L.h[5]); hemi.intensity = L.h[6] * (o.hk ?? 1); sun.color.setRGB(L.s[0], L.s[1], L.s[2]); sun.intensity = L.s[3] * (o.sk ?? 1); SUNOFF = V(L.s[4], L.s[5], L.s[6]); rim.color.setRGB(L.r[0], L.r[1], L.r[2]); rim.intensity = L.r[3]; FILL.color.setRGB(L.f[0], L.f[1], L.f[2]); FILL.intensity = L.f[3] * (o.fk ?? 1); scene.fog.color.setRGB(L.fog[0], L.fog[1], L.fog[2]); scene.fog.density = L.fog[3]; setEnv(...L.e); renderer.toneMappingExposure = L.x * 1.12;
  sky.sky.visible = !!L.sky; if (L.sky) setSky(...L.sky); sky.sky.material.uniforms.starK.value = L.st ?? 0; sky.sky.material.uniforms.cloud.value = 0; DOM.visible = L.dom != null; if (DOM.visible) DOM.u.mode.value = L.dom; bloom.strength = .3; bloom.threshold = .85; }
const k1 = (p, col, i) => { K1.position.copy(p); K1.color.setRGB(...col); K1.intensity = i; }, k2 = (p, col, i) => { K2.position.copy(p); K2.color.setRGB(...col); K2.intensity = i; };
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.head.rotation.set(0, 0, 0); c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); if (!SHARD.includes(p)) p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; TI.g.visible = false; TI.g.rotation.set(0, 0, 0); TI.ST.forEach(s => { s.visible = true; s.position.x = 0; }); TI.uhr.visible = true; K1.intensity = K2.intensity = 0; eyeN = 0; EVAL = null; RIMOFF = V(40, 45, -70); fluchBruch(0); FLU.BU.forEach(b => b.visible = false); FLU.PA.forEach(b => b.visible = false); ERD.net.material.opacity = 0; GRA.F64.forEach(p => p.visible = false); DOM.u.crack.value = 0; DOM.u.front.value = 0; BUE.pod.visible = true;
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
// ===== ayudas de SCHACH =====
const lin = k => k, PY = { ARENA: .02, FLUCH: 0, EIS: 0, KAMPF: 0, HUETTE: .05, ARCHIV: 0, ERDE: 0 };
const P0_ = k => V(X[k], PY[k] ?? 0, k === 'ARCHIV' ? 6 : 0); let TP = V(0, 0, 0);
// cámara relativa a un punto P: a, b = [x,y,z, tx,ty,tz, fov]; movimiento continuo (lineal) por defecto
const kam = (L, P, a, b = a, e = lin) => { const o = q => [q[0] + P.x, q[1] + P.y, q[2] + P.z, q[3] + P.x, q[4] + P.y, q[5] + P.z, q[6] ?? 46]; cm(o(a), o(b), L.k, e); };
const tk = (L, a, b, e) => kam(L, TP, a, b, e);
// tablero: coloca las piezas de un FEN. o.moves = [[de, a, k], …] (con arco; la pieza comida salta fuera); o.f(pieza, i, casilla, código)
const PN = V(0, 0, 0);
function stell(fen, o = {}) { const used = {}; for (const p of TI.all) { p.visible = false; p.rotation.set(0, 0, 0); p.scale.setScalar(1); p.material.emissive.setRGB(0, 0, 0); p.material.transparent = false; p.material.opacity = 1; p.castShadow = true; } const at = {}; const L_ = parse(fen); let i = 0;
  for (const [c, s] of L_) { const n = used[c] = (used[c] ?? -1) + 1, p = TI.pool[c][n]; if (!p) continue; p.visible = true; const [x, z] = sq(s); p.position.set(x, TOP, z); p.rotation.y = c[1] === 'N' ? (c[0] === 'w' ? PI : 0) : 0; at[s] = p; p.userData.sq = s; if (o.f) o.f(p, i, s, c); i++; }
  for (const [a, b, k, nohop] of o.moves || []) { const p = at[a]; if (!p) continue; const q = easeInOut(clamp(k)), [x, z] = sq(b), [x0, z0] = sq(a); p.position.set(lerp(x0, x, q), TOP + (nohop ? 0 : Math.sin(q * PI) * 1.1), lerp(z0, z, q)); const v = at[b]; if (v && v !== p && k > .75) { const t = (k - .75) * 2.4; v.position.x += t * 5; v.position.y = TOP + t * 5 - t * t * 5; v.rotation.z = -t * 7; if (t > 1.3) v.visible = false; } if (k >= 1) { at[b] = p; delete at[a]; } } return at; }
const glow = (p, c, k) => p && p.material.emissive.setRGB(c[0] * k, c[1] * k, c[2] * k);
const ROT = [1, .12, .04], BLA = [.1, .75, 1], GOL = [1, .7, .15];
// mesa en un escenario con luz; o.fen, o.moves, o.f
function mesa(k, l, o = {}, L) { use(k); licht(l, o.li); TP = P0_(k); if (o.dy) TP.y += o.dy; TI.g.visible = true; TI.g.position.copy(TP); const at = stell(o.fen ?? FEN.start, o); sh(V(TP.x, TP.y + 3, TP.z), o.sh ?? 14); if (k === 'HUETTE') HUE.upd(L.T); if (k === 'FLUCH') { FLU.upd(L.T); if (o.glut !== 0) GLP(L.T, V(TP.x, 0, TP.z), [1.6, .5, .15]); k1(V(TP.x - 9, 8, TP.z - 9), [1, .2, .06], 160); k2(V(TP.x + 9, 7, TP.z + 7), [1, .4, .14], 90); } if (k === 'EIS') { EIS.upd(L.T); if (o.glut !== 0) GLP(L.T, V(TP.x, 0, TP.z), [.5, 1.3, 1.7], .5); k1(V(TP.x - 9, 8, TP.z + 8), [.1, .7, 1], 170); k2(V(TP.x + 9, 7, TP.z - 8), [.3, 1, .8], 110); } if (k === 'ARENA') { ARE.crowd(L.T, o.mood ?? 'ruhe'); ARE.beams(L.T); ARE.bild(o.bild ?? 'std', o.bildf ?? ((c, w, h) => { c.fillStyle = '#0c0a1c'; c.fillRect(0, 0, w, h); malBrett(c, 20, 25, h - 50, o.fen ?? FEN.start); T_(c, 'CARLSEN', w * .79, h * .3, 50, '#8ae8ff'); T_(c, 'gegen', w * .79, h * .48, 34, '#fff'); T_(c, 'FISCHER', w * .79, h * .66, 50, '#ff9a7a'); })); } return at; }
// sentados: s = +1 Magnus (blancas, z+), −1 Fischer (negras, z−); pose de reposo con las manos en la mesa
const RUHE = { aLx: .95, aRx: .95, aLz: .04, aRz: .04, aLe: .55, aRe: .55 };
function sitz(L, c, s, pose = {}, f = { expr: 'neutral' }) { sit(c, TP.x, TP.y + 2.4, TP.z + s * 6.9, s > 0 ? PI : 0, L, { ...RUHE, ...pose }); f.talk ? talk(c, L.T, L.t0 - .1, L.t1, f.talk, f.x ?? {}) : cara(c, L.T, f); return c; }
const paar = (L, m = {}, f = {}, fm = { expr: 'neutral' }, ff = { expr: 'neutral' }) => { sitz(L, magnus, 1, m, fm); sitz(L, fischer, -1, f, ff); };
const denk = T => ({ headX: .28 + Math.sin(T * 1.1) * .04, headY: Math.sin(T * .7) * .12 }), kinn = { aRx: 1.55, aRz: -.42, aRe: 2.1, headX: .2 };
// primer plano de un sentado: a = [dist, yaw, dy, fov, desvío vertical del objetivo]
function ges(L, c, a, b = a, e = lin) { const h = hp(c).add(V(0, .55 * (c.spec.scale || 1), 0)), r = c.root.rotation.y; const f = q => { const [d, y, dy = .2, fov = 36, ty = -.75] = q; return [h.x + Math.sin(r + y) * d, h.y + dy, h.z + Math.cos(r + y) * d, h.x, h.y + ty * d / 9, h.z, fov]; }; cm(f(a), f(b), L.k, e); }
// manos juntas (expansión de dominio)
const HAND = { aLx: 1.42, aRx: 1.42, aLz: -.6, aRz: -.6, aLe: .42, aRe: .42, headX: .04 };
const haende = k => { const q = easeOut(clamp(k)); return { aLx: lerp(1.1, HAND.aLx, q), aRx: lerp(1.1, HAND.aRx, q), aLz: lerp(.7, HAND.aLz, q), aRz: lerp(.7, HAND.aRz, q), aLe: lerp(.6, HAND.aLe, q), aRe: lerp(.6, HAND.aRe, q) }; };
// destellos en los ojos
function augen(c, col, k = 1, s = 1.1) { c.root.updateMatrixWorld(true); const sc = c.spec.scale || 1; for (const x of [-.215, .215]) { const e = EYEG[eyeN++]; if (!e) return; const p = c.head.localToWorld(V(x, .79, .86)); e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); const q = s * sc * k; e.scale.set(q, q, 1); e.material.rotation = .2; } }
function funke(p, col, s) { const e = EYEG[eyeN++]; if (!e || s <= 0) return; e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); e.scale.set(s, s, 1); }
function schock(p, r, col, op = 1, i = 0) { const o = SCHOCK[i]; if (r <= 0 || op <= 0) return; o.visible = true; o.position.copy(p); o.scale.setScalar(r); o.material.uniforms.col.value.set(...col); o.material.uniforms.op.value = op; }
// esquirlas: estallido desde p, t segundos después; m = material 0 oro 1 piedra roja 2 hielo
function splitter(p, t, m = 0, n = 60, v = 9, s = .7, fl = -99) { if (t < 0) return; SHARD.forEach((o, i) => { if (i >= n) return; const r = RNG(i * 17 + 3); const a = r() * 6.283, u = r() * 2 - .7, w = v * (.4 + r()); o.visible = true; o.material = SHM[m]; let y = p.y + u * w * t * .8 + 4 * t - 11 * t * t + (r() - .5) * 2; if (y < fl) y = fl + .2; o.position.set(p.x + Math.cos(a) * w * t + (r() - .5) * 1.4, y, p.z + Math.sin(a) * w * t + (r() - .5) * 1.4); o.rotation.set(t * 8 * r() + i, t * 7 * r(), i); const q = s * (.35 + r() * .9); o.scale.set(q, q * .7, q * .5); }); }
// grietas de luz en pantalla
function risse(k, col = '255,255,255') { if (k <= 0) return; FX2D.push(c => { const r = RNG(77), cx = W * .5, cy = H * .36; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = `rgba(${col},1)`; c.shadowBlur = 26; for (let i = 0; i < 13; i++) { let a = i / 13 * 6.283 + r() * .3, x = cx, y = cy; const n = 9; c.strokeStyle = `rgba(${col},.95)`; for (let j = 0; j < n; j++) { if (j / n > k) break; const l = 95 + r() * 90; a += (r() - .5) * .9; const nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; c.lineWidth = Math.max(2, 13 - j * 1.3); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); if (r() < .6) { const b = a + (r() < .5 ? 1 : -1) * .9, m = 60 + r() * 110; c.lineWidth = 4; c.beginPath(); c.moveTo(nx, ny); c.lineTo(nx + Math.cos(b) * m, ny + Math.sin(b) * m); c.stroke(); } x = nx; y = ny; } } c.restore(); }); }
// barra de evaluación en pantalla (izquierda): v = parte blanca 0..1
function drawEval(c, e) { const x = 46, y = H * .17, w = 58, h = H * .45; c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 20; c.fillStyle = '#17141c'; c.beginPath(); c.roundRect(x - 8, y - 8, w + 16, h + 16, 16); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#2c2832'; c.fillRect(x, y, w, h); c.fillStyle = '#fbf6ea'; c.fillRect(x, y + h * (1 - e.v), w, h * e.v); c.fillStyle = '#E2B030'; c.fillRect(x - 14, y + h / 2 - 3, w + 28, 6); c.font = `700 46px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineWidth = 12; c.strokeStyle = '#0e1226'; c.lineJoin = 'round'; c.strokeText('0,0', x + w + 26, y + h / 2); c.fillStyle = '#fff'; c.fillText('0,0', x + w + 26, y + h / 2); c.restore(); }
// líneas de velocidad radiales
function speed(k, col = '255,255,255', n = 46) { FX2D.push(c => { const r = RNG(Math.floor(k * 9) + 5); c.save(); c.translate(W / 2, H * .4); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 520 + r() * 260, l = 700; c.rotate(a); c.fillStyle = `rgba(${col},${.16 + r() * .3})`; c.beginPath(); c.moveTo(d, 0); c.lineTo(d + l, -5 - r() * 9); c.lineTo(d + l, 5 + r() * 9); c.fill(); c.rotate(-a); } c.restore(); }); }
const steh = (L, c, x, y, z, ry, pose, f = { expr: 'neutral' }) => { put(c, x, y, z, ry); actuar(c, L.lt, Array.isArray(pose) ? pose : [[0, pose]], { T: L.T }); f.talk ? talk(c, L.T, L.t0 - .1, L.t1, f.talk, f.x ?? {}) : cara(c, L.T, f); return c; };
const gehe = (L, c, x, z, ry, v = 4, y = 0, f = { expr: 'neutral' }) => { caminar(c, L.lt + .4, { x: x - Math.sin(ry) * v * .4, z: z - Math.cos(ry) * v * .4, ry, speed: v, y, accel: .01, T: L.T }); cara(c, L.T, f); return c; };
const inHand = (o, c, side = 'R', d = [0, 0, 0], r = [0, 0, 0], s = 1) => POST.push(() => { c.root.updateMatrixWorld(true); const h = (side === 'L' ? c.aL : c.aR).hand.localToWorld(V(0, -.3, .3)); o.visible = true; o.position.copy(h).add(V(...d)); o.rotation.set(...r); o.scale.setScalar(s); });
const top_ = (t, L, k0 = .15, kind = 'big', y = .15) => badge(kind, t, W / 2, H * y, clamp((L.lt - k0) / .3));
const ledNr = (t, sub) => BUE.led.draw(t + sub, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#101a4a'); g.addColorStop(1, '#2a1050'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) if ((i + j) % 2) { c.fillStyle = 'rgba(255,255,255,.045)'; c.fillRect(i * w / 12, j * h / 8, w / 12, h / 8); } c.shadowColor = '#3ae0ff'; c.shadowBlur = 40; T_(c, t, w / 2, h * .33, t.length > 5 ? 190 : 300, '#ffffff', 'Bungee'); T_(c, sub, w / 2, h * .74, 104, '#ffd23f', 'Bungee'); c.shadowBlur = 0; });
const buehne = (L, o = {}) => { use('BUEHNE'); licht('show', o); BUE.B.forEach((b, i) => { b.rotation.z += 0; b.rotation.z = [-.42, -.16, .16, .42][i] * -1 + Math.sin(L.T * 1.3 + i * 1.7) * .12; }); k1(V(X.BUEHNE - 12, 14, 8), [.3, .8, 1], 130); k2(V(X.BUEHNE + 12, 14, 8), [.8, .4, 1], 110); };
const BP = V(X.BUEHNE, 1, 0), AP = V(X.ARCHIV, 0, 0), PP = V(X.PRESSE, 1.2, 0), TU = V(X.TUNNEL, 0, 0), EP = V(X.ERDE, 0, 0);
const archiv = (L, o = {}) => { use('ARCHIV'); licht('retro', o); grade.uniforms.sepia.value = o.sepia ?? .5; };
const presse = (L, pm = {}, fm = { expr: 'neutral' }, pf = {}, ff = { expr: 'neutral' }) => { use('PRESSE'); licht('presse'); sh(V(X.PRESSE, 5, -2), 18); for (const [c, x, p, f] of [[magnus, -5.6, pm, fm], [fischer, 5.6, pf, ff]]) { sit(c, X.PRESSE + x, 1.2 + 2.3, -4.6, 0, L, { ...RUHE, ...p }); f.talk ? talk(c, L.T, L.t0 - .1, L.t1, f.talk, f.x ?? {}) : cara(c, L.T, f); } };
// periodistas sentados en las sillas (miran a la mesa, −z)
const journ = (L, skip = [], n = 26) => { let i = 0; for (let r = 0; r < 4; r++) for (let s = 0; s < 9; s++) { if (skip.includes(r * 9 + s) || i >= n) continue; if ((r * 9 + s) % 4 === 3) continue; const c = PUB[i++]; sit(c, X.PRESSE - 16 + s * 4, 2.3, 14 + r * 5, PI, L, { aLx: .8, aRx: .8, aLe: 1.1, aRe: 1.1, headY: Math.sin(L.T + i) * .2 }); cara(c, L.T + i, { expr: ['neutral', 'happy', 'shock'][i % 3] }); } };
// tablerito y peón sueltos para la mesa de prensa
const SPB = P_((() => { const g = new THREE.Group(); const t = canvasTex(256, 256, (c, w) => malBrett(c, 0, 0, w, '8/8/8/8/8/8/8/8')); box(3.4, .2, 3.4, mat(0x3a2216, { roughness: .4 }), .05, g, 0, .1, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1), mat(0xffffff, { map: t, roughness: .4 })); p.rotation.x = -PI / 2; p.position.y = .21; g.add(p); const w = mat(0xf6ead2, { roughness: .3 }), b = mat(0x2c2630, { roughness: .24 }); parse(FEN.start).forEach(([c, s]) => { const [x, z] = sq(s); riese(g, c[1], c[0] === 'w' ? w : b, .37, x * .369, .21, z * .369); }); return g; })());
const BAUER = P_((() => { const g = new THREE.Group(); riese(g, 'P', mat(0xf6ead2, { roughness: .3 }), 1); return g; })());
// ===== A: gancho, los dos rivales (0 – 27,9 s) =====
const erde = (L, o = {}) => { use('ERDE'); licht('space'); sh(EP, 46); ERD.E.rotation.set(.18, (o.r0 ?? 1.4) + L.T * .22, 0); ERD.clouds.rotation.y = L.T * .28; ERD.net.material.opacity = o.net ?? 0; ERD.kr.rotation.y = L.T * .5; ERD.kr.visible = o.krone !== false; ERD.pcs.forEach(p => p.visible = o.pcs !== false); GLP(L.T, EP, [.9, 1, 1.4], .1, [130, 90, 130], .8); k1(V(-34, 30, 40), [.4, .6, 1], 400); };
// 1 «In dieser Welt ist» la Tierra con la corona de piezas, piezas gigantes de pie sobre los continentes
shot(0, 'Z', null, L => { erde(L); kam(L, EP, [0, 15, 92, 0, 1, 0, 44], [5, 12, 76, 0, 1, 0, 44], easeOut); }, [[.02, 'deep_rumble', .8], [.1, 'whoosh_big', .7]]);
// 2 «Schach Macht.» el mundo entero se vuelve tablero y la corona brilla
shot(.8, 'C', 'punch', L => { erde(L, { net: clamp(L.lt / .12) }); kam(L, EP, [-14, 30, 58, 0, 7, 0, 44], [-6, 26, 52, 0, 8, 0, 44]); for (let i = 0; i < 4; i++) funke(EP.clone().add(V(Math.cos(i * 1.6 + .6) * 10, 26, Math.sin(i * 1.6 + .6) * 10)), [1.5, 1.2, .5], 7 * Math.abs(Math.sin(L.T * 5 + i))); }, [[0, 'impact_big', 1], [.15, 'crown_shine', .7]]);
// 3 «Und heute Nacht spielt» el estadio lleno, la mesa en el centro
shot(1.33, 'W', null, L => { mesa('ARENA', 'arena', { mood: 'jubel' }, L); paar(L); tk(L, [-26, 13, 27, 0, 5, 0, 54], [-17, 10, 24, 0, 4.4, 0, 52]); }, [[.02, 'crowd_cheer', .9], [.3, 'whoosh_soft', .5]]);
// 4 «der stärkste Schachspieler von heute» Magnus en el podio del número uno
shot(2.4, 'Z', null, L => { buehne(L); ledNr('NR. 1', 'WELTRANGLISTE'); steh(L, magnus, X.BUEHNE, 1, 0, 0, [[0, {}], [.15, GEST.cross, { dur: .35, anti: .3 }]], { expr: 'smug' }); sh(BP, 14); kam(L, BP, [5, 4.5, 21, 0, 3.7, 0, 42], [-3, 3.6, 14.5, 0, 3.6, 0, 42]); }, [[.05, 'spotlight', .8], [.5, 'crowd_ohh', .5]]);
// 5 «gegen den» rey blanco contra rey negro: chocan en el tablero
shot(3.92, 'S', null, L => { mesa('ARENA', 'dunkel', { fen: '8/8/8/3k4/3K4/8/8/8', moves: [] , f: (p, i, s, c) => { p.position.set(c[0] === 'w' ? lerp(2.6, .62, easeIn(L.k * 1.3)) : -lerp(2.6, .62, easeIn(L.k * 1.3)), TOP, 0); p.rotation.z = (c[0] === 'w' ? 1 : -1) * .16 * L.k; p.scale.setScalar(1.7); } }, L); k1(TP.clone().add(V(4, 7, 3)), [.3, .8, 1], 60); k2(TP.clone().add(V(-4, 7, 3)), [1, .35, .15], 60); tk(L, [0, 6.2, 7.8, 0, 4.3, 0, 46], [0, 5.6, 6.6, 0, 4.4, 0, 46]); if (L.k > .7) funke(TP.clone().add(V(0, 5.6, .6)), [1.6, 1.4, 1], 6 * (L.k - .7) * 3); }, [[.24, 'sword_clash', .9]]);
// 6 «stärksten Schachspieler der Geschichte.» Fischer en la sala de 1972, en sepia
shot(4.28, 'F', null, L => { archiv(L, { sepia: .85 }); GRAY = .5; steh(L, fischer, X.ARCHIV, 0, 2, 0, [[0, { aLx: .3, aRx: .3 }], [.3, GEST.cross, { dur: .4 }]], { expr: 'determined' }); sh(V(X.ARCHIV, 3, 2), 14); kam(L, AP, [-6, 3.6, 21, 0, 4.0, 2, 44], [3.4, 4.8, 15.5, 0, 3.8, 2, 44]); top_('1972', L, .5, 'gold'); }, [[.05, 'film_projector', .7], [.5, 'camera_flash', .7]]);
// 7 «Das ist Magnus Carlsen.»
shot(5.94, 'W', 'punch', L => { buehne(L); ledNr('NR. 1', 'WELTRANGLISTE'); steh(L, magnus, X.BUEHNE, 1, 0, .1, [[0, GEST.cross], [.35, { aRx: .4, aRz: .4, aRe: 1.4, aLx: .1 }, { dur: .4 }]], { expr: 'smile' }); sh(BP, 10); onBody(magnus, 9, -.35, .04, 38, L.k, 7.6, .1, 4.1); badge('cyan', 'MAGNUS CARLSEN', W / 2, H * .13, clamp((L.lt - .35) / .3)); }, [[.36, 'fanfare', .6], [.1, 'crowd_cheer', .5]]);
// 8 «Seit über fünfzehn Jahren» los años corren en la pantalla gigante y crecen los peones de oro
shot(7.6, 'S', null, L => { buehne(L); const y = Math.min(2026, 2011 + Math.floor(L.k * 19)); ledNr(String(y), (y - 2011) + ' JAHRE'); steh(L, magnus, X.BUEHNE, 1, 0, -.25, { aLx: .5, aLe: 1.6, aLz: -.1, headX: .24, headY: .12 }, { expr: 'bored' }); sh(BP, 12); kam(L, BP, [-7, 3, 17, 0, 6.4, -4, 52], [4, 2.6, 16, 0, 6.6, -4, 50]); }, [[.1, 'clock_fast', .9], [.8, 'ding_good', .6]]);
// 9 «die Nummer eins der Welt.» Magnus de pie en lo más alto del planeta
shot(8.7, 'R', null, L => { erde(L, { krone: false, pcs: false }); put(magnus, X.ERDE, 19.9, 0, .1); magnus.root.scale.setScalar(2.6); actuar(magnus, L.lt, [[0, {}], [.2, { aLx: .1, aRx: 2.9, aRz: .2, aRe: .05, headX: -.12 }, { dur: .35, anti: .3 }]], { T: L.T }); grin(magnus, L.T); attach(KRONE, magnus.head, [0, 1.62, 0], [0, 0, 0], 1.05); kam(L, EP, [14, 30, 66, 0, 24.5, 0, 42], [-6, 27, 52, 0, 24.5, 0, 42]); top_('NR. 1', L, .3, 'gold', .13); }, [[.05, 'whirl', .5], [.3, 'fanfare', .8]]);
// 10 «Kein lebender Mensch» los retadores hacen cola ante la mesa
shot(9.8, 'Z', null, L => { mesa('ARENA', 'arena', { fen: FEN.falle }, L); sitz(L, magnus, 1, { aRx: .6, headX: .05 }, { expr: 'bored' }); sitz(L, PUB[2], -1, { ...GEST.hands_head, headX: .2 }, { expr: 'worried' }); TI.ST[1].visible = true; [4, 8, 9, 12, 14].forEach((k, i) => steh(L, PUB[k], TP.x - 3.4 - i * 2.9, TP.y, TP.z - 9.4 - (i % 2) * .8, .5, { aLx: .7, aRx: .7, aLe: 1.9, aRe: 1.9, headX: .1 }, { expr: i % 2 ? 'scared' : 'worried' })); tk(L, [9, 8.5, 11, -1.5, 3.8, -4, 54], [6, 7.6, 11.5, -2, 4, -4, 52]); }, [[.05, 'crowd_murmur', .6], [.4, 'gulp', .7]]);
// 11 «kann ihn noch schlagen.» jaque mate: el rey del retador cae
shot(10.68, 'C', null, L => { const k = clamp(L.lt / .24); mesa('ARENA', 'arena', { fen: '3Q2k1/5ppp/8/8/8/8/5PPP/6K1', f: (p, i, s, c) => { if (c === 'bK') { p.rotation.z = -easeIn(clamp((L.lt - .22) / .2)) * 1.45; p.position.y += .3 * clamp((L.lt - .22) / .2); } if (c === 'wQ') p.position.z += lerp(5, 0, k) * 1; } }, L); sitz(L, PUB[2], -1, [GEST.hands_head][0], { expr: 'panic', noBlink: 1 }); sitz(L, magnus, 1); sweat(PUB[2], L.T); tk(L, [2.2, 6.4, 6.0, .4, 4.4, -5, 48], [1.4, 5.8, 3.4, .5, 4.3, -5, 46]); }, [[.2, 'wood_tap', 1], [.4, 'king_fall', .9]]);
const huet = (L, o = {}) => { const at = mesa('HUETTE', 'loft', o, L); k1(V(X.HUETTE, 13, 0), [1, .74, .42], 120); k2(V(X.HUETTE - 13, 4, -6), [1, .4, .1], 120 + 30 * Math.sin(L.T * 11)); return at; };
// 12 «Deshalb setzt er sich jeden Abend» la cabaña del fiordo de noche; Magnus llega a la mesa
shot(11.32, 'I', null, L => { huet(L); gehe(L, magnus, X.HUETTE + 8.4, 3.4, -1.5, 3.6, .05, { expr: 'tired' }); magnus.root.rotation.y = -1.35; tk(L, [-10, 8.8, 19, 1.5, 6.6, -3, 56], [-6.5, 7.6, 17.5, 2, 6.2, -3, 54]); }, [[.05, 'wind_soft', .7], [.2, 'fire_crackle', .8], [.4, 'steps_wood', .7]]);
// 13 «allein ans Brett» sentado solo; la silla de enfrente está vacía
shot(12.56, 'S', null, L => { huet(L); sitz(L, magnus, 1, { ...kinn }, { expr: 'bored' }); tk(L, [5.4, 7.8, -13, .4, 4.2, 3, 50], [2.2, 7.4, -13, .2, 4.2, 3, 47]); }, [[.1, 'chair_creak', .8], [.4, 'fire_crackle', .5]]);
// 14 «und spielt gegen» mueve una pieza blanca
shot(13.26, 'W', null, L => { huet(L, { fen: FEN.ruy, moves: [['d2', 'd4', (L.lt - .1) / .35]] }); sitz(L, magnus, 1, { aRx: 1.35, aRe: .1, aRz: -.32, lean: .16, headX: .3 }, { expr: 'determined' }); tk(L, [-3.6, 6.9, -3.4, 0, 4.5, 4.4, 50], [-2.6, 6.5, -2.6, .1, 4.5, 4.4, 48]); }, [[.42, 'chess_piece', 1]]);
// 15 «sich selbst.» enfrente está… él mismo
shot(13.84, 'C', 'punch', L => { huet(L, { fen: FEN.ruy }); sitz(L, magnus2, -1, { ...GEST.cross, aLx: 1.2, aRx: 1.2 }, { expr: 'smug' }); sitz(L, magnus, 1); tk(L, [2.6, 6.6, 4.4, 0, 4.7, -6, 48], [1.6, 6.2, 3.4, 0, 4.7, -6, 46]); }, [[.02, 'tension_hit', .8]]);
// 16 «Und sogar dann» los dos Magnus se inclinan, igual, a la vez
shot(14.5, 'Z', null, L => { const q = { lean: .16 + .14 * easeOut(L.k * 1.6), ...denk(L.T), aLx: 1.1, aRx: 1.1 }; huet(L, { fen: FEN.mitte }); sitz(L, magnus, 1, q, { expr: 'determined' }); sitz(L, magnus2, -1, q, { expr: 'determined' }); tk(L, [16.5, 6.6, 0, 0, 4.4, 0, 52], [14, 5.8, 0, 0, 4.5, 0, 52]); }, [[.1, 'clock_tick', .8]]);
// 17 «gewinnt er.» uno celebra y el otro se tapa la cara
shot(14.98, 'F', null, L => { huet(L, { fen: '3Q2k1/5ppp/8/8/8/8/5PPP/6K1', f: (p, i, s, c) => { if (c === 'bK') { p.rotation.z = -1.45; p.position.y += .3; } } }); const j = Math.abs(Math.sin(L.T * 12)); sitz(L, magnus, 1, { aLx: 2.9, aRx: 2.9, aLz: .4 + j * .2, aRz: .4 + j * .2, aLe: .2, aRe: .2, lean: -.06 }, { expr: 'joy', eyes: 'happy', mouth: 'laugh' }); sitz(L, magnus2, -1, { ...GEST.facepalm }, { expr: 'sad' }); tk(L, [13, 7.4, -7, 0, 4.8, .6, 52], [12, 7, -5.6, 0, 4.8, .4, 52]); }, [[.03, 'fanfare', .8], [.2, 'aww', .5]]);
// 18 «Und das ist Bobby Fischer.»
shot(15.6, 'W', 'punch', L => { archiv(L, { sepia: .12 }); steh(L, fischer, X.ARCHIV, 0, 3, -.1, [[0, {}], [.4, { aLx: .4, aRx: .4, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.05 }, { dur: .35, anti: .3 }]], { expr: 'determined' }); sh(V(X.ARCHIV, 3, 3), 12); onBody(fischer, 9, .4, .05, 38, L.k, 7.4, -.05, 4.1); badge('gold', 'BOBBY FISCHER', W / 2, H * .13, clamp((L.lt - .5) / .3)); }, [[.02, 'camera_flash', .8], [.5, 'braam_short', .8]]);
// 19 «Der größte amerikanische» delante de su bandera, los flashes de la prensa
shot(16.92, 'S', null, L => { archiv(L, { sepia: .12 }); steh(L, fischer, X.ARCHIV + 14, 0, -6, 0, [[0, { aRx: .2 }], [.15, 'wave', { dur: .4 }]], { expr: 'smug' }); sh(V(X.ARCHIV + 14, 4, -6), 14); kam(L, V(X.ARCHIV + 14, 0, -6), [4, 3, 16, 0, 5.4, 0, 48], [-2.4, 3.6, 13.4, 0, 5.2, 0, 48]); const fl = [.2, .52, .85].some(t => L.lt > t && L.lt < t + .07); if (fl) grade.uniforms.flash.value = .35; }, [[.2, 'camera_flash', .9], [.52, 'camera_flash', .8], [.85, 'camera_flash', .8]]);
const arcT = (L, o = {}) => { const at = mesa('ARCHIV', 'retro', o, L); grade.uniforms.sepia.value = o.sepia ?? .15; return at; };
// 20 «Schachspieler aller Zeiten.» Fischer mueve: el tablero de cerca
shot(18.1, 'Z', null, L => { arcT(L, { fen: FEN.mitte, moves: [['f6', 'd5', (L.lt - .3) / .35]] }); sitz(L, fischer, -1, { aRx: 1.35, aRz: -.3, aRe: .1, lean: .2, headX: .3 }, { expr: 'determined' }); tk(L, [-4.2, 7.0, 4.6, -.4, 4.4, -4, 50], [-2.4, 6.2, 3.6, -.2, 4.4, -4, 47]); }, [[.62, 'chess_piece', 1], [.8, 'crowd_ohh', .5]]);
const sowj = (L, pose, f, z = -12.8) => SOW.forEach((c, i) => { sit(c, X.ARCHIV - 15.4 + i * 4.4, 2.4, z, 0, L, typeof pose === 'function' ? pose(i) : pose); cara(c, L.T + i, typeof f === 'function' ? f(i) : f); });
// 21 «Er hat die gesamte Sowjetunion» ocho maestros a la vez; Fischer recorre la fila moviendo
shot(19.5, 'W', null, L => { archiv(L, { sepia: .1 }); sowj(L, i => ({ ...RUHE, aLx: 1.2, aRx: 1.2, headX: .1 + Math.sin(L.T * 2 + i) * .06, headY: .3 - i * .08 }), i => ({ expr: i % 2 ? 'worried' : 'determined' })); const x = lerp(-9, 5, L.k); gehe(L, fischer, X.ARCHIV - 9, -4.4, 1.1, 9.6, 0, { expr: 'determined' }); fischer.root.position.x = X.ARCHIV + x; fischer.root.position.z = -4.6; fischer.root.rotation.y = .9; sh(V(X.ARCHIV + x, 3, -8), 20); kam(L, AP, [x - 5 + 4, 9.5, 13, x + 1, 5.2, -9, 54], [6, 8.6, 11.5, 5.6, 5, -9, 54]); }, [[.1, 'steps_wood', .8], [.35, 'chess_piece', .9], [.7, 'chess_piece', .9], [1.1, 'chess_piece', .9]]);
// 22 «besiegt.» los ocho se llevan las manos a la cabeza y caen los reyes
shot(20.98, 'C', 'punch', L => { archiv(L, { sepia: .1 }); sowj(L, i => [GEST.hands_head, GEST.hands_face, GEST.hands_head, GEST.facepalm][i % 4], i => ({ expr: ['panic', 'cry', 'shock', 'sad'][i % 4] })); sh(V(X.ARCHIV, 3, -11), 22); kam(L, AP, [-7, 6.4, 3.6, -2.2, 5, -12, 54], [-4, 6, 2.8, -.4, 5, -12, 54]); }, [[0, 'crowd_groan', 1], [.1, 'king_fall', .8]]);
// 23 «Ganz allein.» él solo, de brazos cruzados, los ocho hundidos detrás
shot(21.45, 'Z', null, L => { archiv(L, { sepia: .1 }); sowj(L, i => ({ ...GEST.slump, aLx: 1.2, aRx: 1.2 }), { expr: 'sad' }); steh(L, fischer, X.ARCHIV, 0, -1, 0, GEST.cross, { expr: 'smug' }); sh(V(X.ARCHIV, 3, -5), 16); kam(L, AP, [2.4, 4.2, 14.5, 0, 4.3, -2, 46], [-.6, 4.2, 11, 0, 4.2, -2, 44]); badge('gold', '1 GEGEN 8', W / 2, H * .14, clamp((L.lt - .1) / .25)); }, [[.05, 'hit_deep', .9]]);
// 24 «Doch dann stand er auf,» se levanta de golpe; la silla se arrastra
shot(22.17, 'W', null, L => { arcT(L, { fen: FEN.remis, sepia: .5 }); TI.ST[1].position.z = -7 - easeOut(clamp(L.lt / .5)) * 2; const k = easeInOut(clamp((L.lt - .08) / .5)); if (k < .5) sitz(L, fischer, -1, { lean: .3 * k, aLx: 1.1, aRx: 1.1 }, { expr: 'bored' }); else steh(L, fischer, TP.x, 0, TP.z - 7.6, 0, { aLx: .8 * (1 - k), aRx: .8 * (1 - k), headX: .12 }, { expr: 'bored' }); tk(L, [4, 6.8, 6.5, 0, 4.7, -6, 50], [3, 6.4, 7.4, 0, 4.7, -6, 50]); TI.ST[1].position.z -= 0; }, [[.1, 'chair_scrape', 1]]);
// 25 «ging weg vom Schach» se aleja hacia la oscuridad, en blanco y negro
shot(23.17, 'S', null, L => { arcT(L, { fen: FEN.remis, sepia: .7 }); GRAY = .25; renderer.toneMappingExposure *= .85; caminar(fischer, L.lt + .3, { x: X.ARCHIV + 3.6, z: 2, ry: PI - .3, speed: 6, accel: .01, T: L.T }); fischer.root.rotation.y = PI - .3; tk(L, [-4.4, 6, 9, 1.6, 4.4, -5, 52], [-4.8, 6.4, 10.4, 1.2, 4.2, -6, 52]); }, [[.1, 'steps_wood', .9], [.5, 'steps_wood', .7]]);
// 26 «und kam nie wieder zurück.» la silla vacía y el polvo sobre el tablero
shot(23.98, 'B', null, L => { arcT(L, { fen: FEN.remis, sepia: .8 }); GRAY = .12; DARK = .1 + L.k * .2; AIRK = 1; TI.ST[1].rotation.y = .5; tk(L, [3.6, 6.8, 5.4, 0, 3.8, -4.4, 52], [2.6, 7.4, 7.0, 0, 3.8, -4.4, 52]); }, [[.1, 'wind_soft', .9], [.5, 'clock_tick', .6]]);
// 27 «Bis heute Nacht.» vuelve: la figura avanza por el túnel desde la luz
shot(24.95, 'F', 'slow', L => { use('TUNNEL'); licht('tunnel', { fk: .4 + L.k }); TUN.uhr.visible = false; gehe(L, fischer, X.TUNNEL, -17, 0, 11, 0, { expr: 'determined' }); sh(V(X.TUNNEL, 3, -10), 20); augen(fischer, [2.2, .5, .1], clamp((L.k - .55) * 3), 1.3); kam(L, TU, [0, 3.4, 15, 0, 5.2, -12, 48], [0, 4.4, 11.5, 0, 4.4, -8, 42]); }, [[.1, 'steps_echo', 1], [.45, 'steps_echo', 1], [.8, 'steps_echo', 1]]);
// ===== B: rueda de prensa y llegada (25,9 – 69,4 s) =====
const NEU = { expr: 'neutral' };
// 28 «Am Abend vor dem Finale» la sala de prensa llena, flashes
shot(25.93, 'Z', null, L => { presse(L); journ(L); kam(L, PP, [-15, 13, 33, 0, 4.4, 0, 54], [-10, 11, 29, 0, 4.6, 0, 54]); if ((L.lt * 6 | 0) % 3 === 1 && L.lt % .17 < .05) grade.uniforms.flash.value = .22; }, [[.05, 'crowd_murmur', .7], [.25, 'camera_flash', .8], [.7, 'camera_flash', .8]]);
// 29 «saßen beide am selben Tisch.» los dos en la misma mesa
shot(26.95, 'W', null, L => { presse(L, { headY: .3 }, { expr: 'bored' }, { ...GEST.cross, aLx: 1.2, aRx: 1.2, headY: -.25 }, { expr: 'angry' }); kam(L, PP, [3, 6.4, 19, 0, 4.0, -3, 52], [-1, 5.8, 17, 0, 4.0, -3, 52]); }, [[.2, 'camera_flash', .8], [.6, 'camera_flash', .7]]);
const frage = (L, c, m, o = {}) => { presse(L); PRE.g.visible = true; journ(L, [13, 14, 12], 22); steh(L, c, X.PRESSE + (o.x ?? 2), 0, 17.2, PI, { aRx: 1.25, aRz: -.3, aRe: 1.5, aLx: .2, ...(o.pose || {}) }, o.f ?? { talk: 'happy' }); inHand(m, c, 'R', [0, .5, -.5], [-.35, 0, 0], 1.05); sh(V(X.PRESSE, 4, 18), 16); };
// 30 «Eine Reporterin fragte:» se levanta entre las sillas con el micrófono
shot(28.35, 'S', null, L => { frage(L, rep, MIK, { f: { expr: 'happy' } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [-7, 5.6, -15, 0, 4.2, 0, 48], [-3.4, 5.0, -12, 0, 4.2, 0, 46]); }, [[.1, 'chair_creak', .7], [.4, 'megaphone_on', .5]]);
// 31 «Was fühlen Sie, wenn Sie»
shot(29.42, 'C', null, L => { frage(L, rep, MIK); ges(L, rep, [9.5, -.4, .2, 38], [8, -.1, .1, 38]); }, [[.2, 'camera_flash', .6]]);
// 32 «an dieses Spiel denken?» los dos miran el tablero de la mesa de prensa
shot(30.38, 'Z', null, L => { presse(L, { headX: .3, headY: .55 }, { expr: 'bored' }, { headX: .3, headY: -.55 }, { expr: 'angry' }); const p = V(X.PRESSE, 4.62, .2); TI.g.visible = false; const s = show(SPB, p.x, p.y, p.z, L.T * .5); kam(L, PP, [0, 7.4, 13.5, 0, 4.4, -2.4, 50], [0, 6.6, 11.5, 0, 4.4, -2.4, 50]); }, [[.1, 'suspense_sting', .6]]);
// 33 «Magnus sagte:» todos los micrófonos hacia él
shot(31.4, 'W', null, L => { presse(L, { headX: .1 }, { expr: 'bored' }); ges(L, magnus, [13, .5, .6, 40, -1.2], [11, .3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .8], [.4, 'camera_flash', .6]]);
// 34 «Ehrlich gesagt macht mir Schach» se encoge de hombros
shot(32.17, 'C', null, L => { presse(L, { ...GEST.shrug, aLx: .9, aRx: .9 }, { talk: 'talk', x: { eyes: 'half' } }); ges(L, magnus, [9.2, -.3, .2, 38], [8.2, -.1, .1, 38]); }, [[.1, 'cloth', .6]]);
// 35 «keinen Spaß mehr.» tira un peón de un capirotazo, aburrido
shot(33.18, 'S', null, L => { presse(L, { aRx: 1.3, aRe: .5, aLx: 1.5, aLe: 2.0, aLz: -.35, headZ: .16, headX: .12 }, { talk: 'talk', x: { eyes: 'half' } }); const t = clamp(L.lt - .25, 0, 9); const b = BAUER; show(b, X.PRESSE - 4.4 + t * 6, 4.62 + t * 7 - t * t * 13, -1.4 + t * 5, 0, 1.2); b.rotation.set(t * 9, 0, t * 12); ges(L, magnus, [10, .32, .3, 40, -1.1], [9, .2, .2, 40, -1.1]); }, [[.25, 'flick', .9], [.55, 'wood_tap', .7]]);
// 36 «Fischer sagte:»
shot(34.05, 'W', null, L => { presse(L, {}, NEU, { ...GEST.cross, aLx: 1.2, aRx: 1.2, headX: .12 }, { expr: 'angry' }); ges(L, fischer, [13, -.5, .6, 40, -1.2], [10.6, -.3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .8]]);
// 37 «Ich hasse Schach.» golpe en la mesa: saltan los micrófonos
shot(34.8, 'C', 'punch', L => { const h = clamp(L.lt / .16); presse(L, {}, NEU, { aRx: lerp(2.6, 1.0, easeIn(h)), aLx: 1.0, aRe: .5, lean: .16, headX: .06 }, { talk: 'angry', x: { eyes: 'angry' } }); const j = L.lt > .16 ? Math.max(0, Math.sin((L.lt - .16) * 16)) * Math.exp(-(L.lt - .16) * 6) : 0; PRE.mics.forEach((m, i) => { m.position.y = 3.4 + j * (.7 + i * .06); m.rotation.z = j * .25 * (i % 2 ? 1 : -1); }); ges(L, fischer, [9, .3, .2, 38], [7.8, .15, .1, 38]); SHAKE = L.lt > .14 && L.lt < .3 ? 1 : 0; }, [[.15, 'table_bang', 1], [.3, 'crowd_ohh', .6]]);
// 38 «Denn ich weiß genau,» se inclina, dedo en la sien
shot(35.67, 'Z', null, L => { presse(L, {}, NEU, { aRx: 1.95, aRz: -.12, aRe: 2.2, lean: .2, aLx: 1.0 }, { talk: 'angry' }); ges(L, fischer, [9, -.35, .1, 36], [7.4, -.1, 0, 36]); }, [[.1, 'whoosh_soft', .5]]);
// 39 «was dahintersteckt.» un instante de otro mundo: Fischer en una tierra roja (anticipo)
shot(36.33, 'F', null, L => { mesa('FLUCH', 'rot', {}, L); TI.g.visible = false; steh(L, fischer, X.FLUCH, 0, 0, 0, { headX: .22, aLx: .2, aRx: .2, aLz: .3, aRz: .3 }, { expr: 'smug' }); augen(fischer, [2.4, .5, .1], 1, 1.4); kam(L, V(X.FLUCH, 0, 0), [-5, 2.4, 17, 0, 6.6, -4, 54], [2, 2.8, 14, 0, 6.2, -4, 52]); }, [[0, 'braam_short', 1], [.1, 'fire_whoosh', .8]]);
// 40 «Und für einen kurzen Moment» se miran de reojo
shot(37.18, 'F', null, L => { presse(L, { headY: .62 }, { expr: 'neutral', eyes: 'side_r' }, { headY: -.62 }, { expr: 'neutral', eyes: 'side_l' }); kam(L, PP, [0, 5.6, 18, 0, 4.2, -3, 50], [0, 5.2, 15.4, 0, 4.2, -3, 50]); }, [[.1, 'slowmo_whoosh', .6]]);
// 41 «waren sich die beiden fast ähnlich.» el mismo gesto a la vez
shot(38.06, 'S', null, L => { const q = { ...kinn, headZ: .1 * Math.sin(L.T * 3) }; presse(L, q, { expr: 'bored' }, q, { expr: 'bored' }); kam(L, PP, [2.5, 6.8, 15.6, 0, 4.5, -3, 49], [-1, 6.2, 14.6, 0, 4.5, -3, 49]); badge('cyan', '=', W / 2, H * .3, clamp((L.lt - .5) / .3)); }, [[.5, 'ding_good', .7]]);
// 42 «Dann fragte ein anderer Reporter:»
shot(39.34, 'W', null, L => { frage(L, rep2, MIK2, { f: { expr: 'smug' }, pose: { aLx: 2.6, aLz: .2, aLe: .2 } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [8, 5.8, -14, 0, 4.4, 0, 50], [4, 5.2, -12, 0, 4.4, 0, 47]); }, [[.1, 'chair_creak', .7], [.6, 'camera_flash', .7]]);
// 43 «Magnus, wie ist es, gegen»
shot(40.83, 'C', null, L => { frage(L, rep2, MIK2); ges(L, rep2, [9.5, .4, .2, 38], [8.2, .15, .1, 38]); });
// 44 «Fischer zu spielen?» Fischer clava la mirada en Magnus
shot(41.9, 'S', null, L => { presse(L, {}, NEU, { headY: -.75, headX: .1, lean: .1 }, { expr: 'angry', eyes: 'side_l' }); ges(L, fischer, [9.6, -.55, .2, 38], [8, -.4, .1, 38]); }, [[.1, 'suspense_sting', .7]]);
// 45 «Magnus sagte:»
shot(42.78, 'W', null, L => { presse(L, { headY: .4, aRx: 1.2, aRe: .9 }, { expr: 'smile' }); ges(L, magnus, [12.5, .45, .6, 40, -1.2], [10.5, .3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .7]]);
// 46 «Bobby Fischer.»
shot(43.7, 'C', null, L => { presse(L, { ...GEST.hold, aRe: 1.5 }, { talk: 'happy' }); ges(L, magnus, [9, -.25, .1, 38], [8, -.1, .1, 38]); }, [[.05, 'cloth', .5]]);
// 47 «Ein Genie.» Fischer pensando, las jugadas giran a su alrededor
shot(44.33, 'F', null, L => { archiv(L, { sepia: .1, fk: .7 }); steh(L, fischer, X.ARCHIV, 0, 2, 0, { ...GEST.think }, { expr: 'smug', eyes: 'up' }); sh(V(X.ARCHIV, 3, 2), 12); kam(L, V(X.ARCHIV, 0, 2), [0, 4.6, 14, 0, 4.6, 0, 46], [0, 4.6, 12.4, 0, 4.6, 0, 46]); FX2D.push(c => { ['Dxf7+', 'e4', 'Sf3', 'Lb5', '0-0', 'Txe8', 'Dh5#', 'Sg5'].forEach((t, i) => { const a = i / 8 * 6.283 + L.T * 1.6, x = W / 2 + Math.cos(a) * 400, y = H * .37 + Math.sin(a) * 330; c.save(); c.font = `700 ${66 + 12 * Math.sin(a)}px ${FONT}`; c.textAlign = 'center'; c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = '#2a1404'; c.strokeText(t, x, y); c.fillStyle = '#ffe28a'; c.fillText(t, x, y); c.restore(); }); }); }, [[.02, 'sparkle', .8]]);
// 48 «Ein Schachgott.» Fischer, gigante coronado, sostiene el planeta
shot(44.8, 'Z', 'punch', L => { erde(L, { krone: false, net: .85, pcs: false }); ERD.g.scale.setScalar(.3); put(fischer, X.ERDE, -11, -8, 0); fischer.root.scale.setScalar(5.2); actuar(fischer, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: .12, aRz: .12, aLe: .6, aRe: .6, headX: .2 }]], { T: L.T }); cara(fischer, L.T, { expr: 'determined' }); attach(KRONE, fischer.head, [0, 1.6, 0], [0, 0, 0], 1.05); augen(fischer, [2, 1.4, .4], 1, 1.1); k2(V(0, 10, 30), [1, .8, .4], 500); kam(L, EP, [-10, 8, 66, 0, 7, -6, 46], [4, 6, 58, 0, 7, -6, 46]); POST.push(() => {}); }, [[0, 'choir', .8], [.05, 'impact_big', .8]]);
// 49 «In der goldenen Zeit des Schachs»
shot(45.46, 'I', null, L => { archiv(L, { sepia: .3 }); sowj(L, { ...RUHE }, NEU); k1(V(X.ARCHIV, 16, 2), [1, .8, .3], 260); steh(L, fischer, X.ARCHIV, 0, 1, 0, GEST.cross, { expr: 'smug' }); sh(V(X.ARCHIV, 4, -4), 24); kam(L, AP, [-11, 11, 27, 0, 9.5, -8, 56], [-4, 9, 25, 0, 9.4, -8, 56]); top_('1972', L, .3, 'gold', .12); }, [[.1, 'music_box', .5], [.4, 'crowd_murmur', .5]]);
// 50 «haben die Sowjets ihre besten Köpfe» marchan en formación hacia cámara
shot(46.48, 'W', null, L => { archiv(L, { sepia: .1 }); SOW.forEach((c, i) => { const r = i < 3 ? 0 : i < 6 ? 1 : 2; const x = r === 2 ? (i - 6.5) * 4.4 : ((i % 3) - 1) * 4.2; put(c, X.ARCHIV + x, Math.abs(Math.sin(L.T * 8)) * .1, -5 - r * 4.4 + L.lt * 5, 0); actuar(c, 0, [[0, walkP(L.T * 1.1, 0)]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }); sh(V(X.ARCHIV, 3, -4), 18); kam(L, AP, [4, 5.4, 15.5, 0, 4.4, -3, 54], [-1, 5, 17, 0, 4.2, -1, 54]); }, [[.05, 'march', 1], [.5, 'march', .9], [.95, 'march', .9]]);
// 51 «gegen ihn geschickt.» Fischer los espera sentado, tranquilo
shot(47.9, 'S', null, L => { arcT(L, { fen: FEN.start }); sitz(L, fischer, -1, { ...GEST.cross, aLx: 1.2, aRx: 1.2, lean: -.06 }, { expr: 'smug' }); SOW.slice(0, 3).forEach((c, i) => { steh(L, c, TP.x + (i - 1) * 4.6, 0, TP.z + 8.4 + (i === 1 ? 1.6 : 0), PI, {}, NEU); c.root.visible = i !== 1; }); tk(L, [1.5, 7.8, 13.5, 0, 4.6, -4, 50], [-1, 7.0, 12, 0, 4.6, -4, 48]); }, [[.2, 'steps_wood', .8]]);
// 52 «Und alle sind gescheitert.» uno tras otro, sus reyes caen
shot(48.7, 'C', null, L => { archiv(L, { sepia: .1 }); sowj(L, i => (L.lt > i * .1 ? [GEST.hands_head, GEST.hands_face, GEST.facepalm][i % 3] : { ...RUHE, aLx: 1.2, aRx: 1.2 }), i => ({ expr: L.lt > i * .1 ? ['panic', 'cry', 'sad'][i % 3] : 'worried' })); sh(V(X.ARCHIV, 3, -11), 22); kam(L, AP, [-14, 6.6, 1.6, -11, 4.9, -12, 54], [7, 6.4, 1.6, 9, 4.9, -12, 54]); }, [[.05, 'king_fall', .9], [.35, 'king_fall', .9], [.65, 'king_fall', .9], [.2, 'crowd_groan', .7]]);
const throne = (L, k, f) => { use('THRON'); licht('thron'); const C = V(X.THRON, 3.1, -2); sit(fischer, C.x, C.y + 2.5, C.z + .5, 0, L, { aLx: 1.0, aRx: 1.0, aLz: .28, aRz: .28, aLe: .5, aRe: .5, headX: -.02 }); cara(fischer, L.T, f); if (k >= 0) { const q = easeIn(clamp(k)); attach(KRONE, fischer.head, [0, lerp(6, 1.55, q), 0], [0, L.T * (1 - q) * 6, 0], 1.05); } sh(V(X.THRON, 8, 0), 16); k1(V(X.THRON - 10, 16, 10), [1, .8, .4], 160); };
// 53 «Er ist ohne Zweifel» el trono de oro
shot(49.8, 'Z', null, L => { throne(L, -1, { expr: 'smug' }); kam(L, V(X.THRON, 0, 0), [-9, 6, 26, 0, 9.4, -2, 52], [-2, 6.4, 23, 0, 9.4, -2, 52]); }, [[.1, 'choir', .8]]);
// 54 «der König seiner Zeit.» la corona baja a su cabeza
shot(50.6, 'C', null, L => { throne(L, L.lt / .32, { expr: 'smug', eyes: L.lt < .3 ? 'up' : 'half' }); kam(L, V(X.THRON, 0, 0), [3.4, 11, 13.6, 0, 9.4, -2, 46], [1, 10.4, 12.4, 0, 9.4, -2, 46]); if (L.lt > .32) funke(hp(fischer).add(V(.6, 2.2, 1)), [1.6, 1.3, .6], 3.4 * Math.sin(clamp((L.lt - .32) / .4) * PI)); }, [[.3, 'crown_shine', 1], [.32, 'thud', .5]]);
// 55 «Der Reporter fragte:»
shot(51.47, 'W', null, L => { frage(L, rep2, MIK2, { f: { expr: 'smug' }, pose: { lean: .1 } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [-7, 5.4, -13, 0, 4.4, 0, 48], [-4, 5, -11.6, 0, 4.4, 0, 46]); }, [[.1, 'camera_flash', .7]]);
// 56 «Also würden Sie verlieren?» la sala contiene el aliento
shot(52.76, 'C', null, L => { frage(L, rep2, MIK2, { pose: { lean: .22, headX: -.1 } }); ges(L, rep2, [8.6, .3, .1, 37], [7, .1, 0, 36]); }, [[.4, 'crowd_ohh', .6]]);
// 57 «Nö.»
shot(53.82, 'F', 'punch', L => { presse(L, { aLx: 1.1, aRx: 1.1 }, { talk: 'smug', x: { eyes: 'half' } }); ges(L, magnus, [6.6, .1, 0, 36], [6.2, .1, 0, 36]); }, [[.02, 'hit_deep', 1]]);
// 58 «Ich würde gewinnen.» zoom y destello en los ojos
shot(54.24, 'Z', null, L => { presse(L, { aLx: 1.1, aRx: 1.1, lean: .08, headX: .06 }, { talk: 'smug', x: { eyes: 'half' } }); augen(magnus, [.4, 1.5, 2], clamp((L.k - .45) * 3), 1.2); ges(L, magnus, [8.6, -.3, 0, 36], [5.6, -.05, 0, 34], easeInOut); }, [[.4, 'sparkle', .8], [.45, 'crowd_cheer', .5]]);
// 59 «Da beugte sich Fischer» 60 «ganz langsam zum Mikrofon.»
shot(55.05, 'W', null, L => { presse(L, {}, NEU, { lean: .06 + L.k * .1, aLx: 1.1, aRx: 1.1, headX: .16 }, { expr: 'angry' }); ges(L, fischer, [12, -.6, .6, 40, -1.1], [10, -.45, .3, 40, -1.1]); }, [[.1, 'chair_creak', .9]]);
shot(55.9, 'S', 'slow', L => { const p = { lean: .16 + easeInOut(L.k) * .22, aLx: 1.0, aRx: 1.0, headX: .1 - easeInOut(L.k) * .2 }; presse(L, {}, NEU, p, { expr: 'smug', eyes: 'squint' }); PRE.mics[3].position.set(5.6, 3.4, .2); PRE.mics[3].rotation.x = 0; ges(L, fischer, [9.4, .5, .2, 38], [6.6, .2, -.1, 36]); }, [[.1, 'heartbeat', .8], [.7, 'mic_feedback', .4]]);
// 61 «Ich heiße Fischer.»
shot(57.26, 'C', null, L => { presse(L, {}, NEU, { lean: .3, aLx: 1.0, aRx: 1.0, headX: -.08 }, { talk: 'angry', x: { eyes: 'squint' } }); ges(L, fischer, [7.2, -.2, 0, 36], [6.4, 0, 0, 36]); }, [[.02, 'hit_deep', .8]]);
// 62 «Und du, Magnus Carlsen,» lo señala
shot(58.01, 'Z', null, L => { presse(L, { headY: .7, lean: -.06 }, { expr: 'neutral', eyes: 'side_r' }, { aRx: 1.2, aLx: 1.3, aLz: .95, aLe: .05, headY: -.75, twist: -.3 }, { talk: 'angry' }); kam(L, PP, [3.4, 5.8, 15.4, 0, 4.4, -3, 50], [1, 5.6, 14.4, 0, 4.4, -3, 50]); }, [[.1, 'swoosh_up', .8]]);
const fmarkt = L => { use('MARKT'); licht('markt'); sh(V(X.MARKT, 5, 2), 16); };
// 63 «bist nur ein Fisch» un pez con el pelo y la corbata de Magnus da coletazos
shot(59.23, 'F', null, L => { fmarkt(L); const j = Math.abs(Math.sin(L.T * 11)); show(FI.g, X.MARKT, 5.9 + j * .8, 2.6, -.25, 1.25); FI.g.rotation.z = Math.sin(L.T * 22) * .16; FI.tail.rotation.y = Math.sin(L.T * 24) * .6; kam(L, V(X.MARKT, 0, 2.4), [3, 8.4, 11.6, 0, 6.2, 0, 46], [1, 7.6, 9.8, 0, 6.2, 0, 46]); }, [[.02, 'fish_slap', 1], [.25, 'fish_slap', .9], [.5, 'fish_slap', .8]]);
// 64 «auf meinem Schneidebrett.» Fischer pescadero levanta el cuchillo y corta
shot(59.95, 'C', null, L => { fmarkt(L); const cut = L.lt > .55 ? easeIn(clamp((L.lt - .55) / .12)) : 0; steh(L, koch, X.MARKT, 0, -2.6, 0, { aRx: lerp(2.5, 1.35, cut), aRz: .1, aRe: .25, aLx: 1.1, aLe: .6, headX: .2, lean: .1 * cut }, { expr: 'grin', eyes: 'angry', mouth: 'grin' }); koch.root.position.y = 1.5; POST.push(() => { koch.root.updateMatrixWorld(true); const h = koch.aR.hand.localToWorld(V(0, -.3, .3)); MESSER.visible = true; MESSER.position.copy(h).add(V(.4, -.5, .5)); MESSER.rotation.set(0, PI + .25, lerp(-.9, .02, cut)); MESSER.scale.setScalar(.95); }); const sc = cut >= 1 ? 1 : 0; show(FI.g, X.MARKT, 5.7 + Math.abs(Math.sin(L.T * 14)) * .3 * (1 - sc), 3.4, 0, .95); FI.g.rotation.z = Math.sin(L.T * 20) * .1 * (1 - sc); SHAKE = L.lt > .66 && L.lt < .8 ? 1.2 : 0; kam(L, V(X.MARKT, 0, 0), [-3, 8.4, 17, 0, 7.2, 0, 47], [-.6, 8, 14.6, 0, 7.2, 0, 47]); }, [[.4, 'sword_draw', .8], [.66, 'knife_chop', 1]]);
// 65 «Ich freue mich schon auf den Moment,»
shot(60.89, 'W', null, L => { presse(L, {}, NEU, { ...GEST.hold, lean: .12, aLe: 1.5, aRe: 1.5 }, { talk: 'smug' }); ges(L, fischer, [9, -.35, .1, 37], [7.4, -.1, 0, 37]); }, [[.2, 'laugh_deep', .5]]);
const egoS = (L, crack) => { buehne(L); ledNr('EGO', 'MAGNUS'); show(EGO, X.BUEHNE, 1, 0); sh(BP, 12); if (crack < 1) { steh(L, statue, X.BUEHNE, 3.2, 0, 0, { aRx: 2.9, aRz: .2, aLx: .3, aLz: .5, aLe: 1.9 }, { eyes: 'closed', mouth: 'smirk', noBlink: 1 }); statue.blob.visible = false; } };
// 66 «in dem dein Ego» estatua de oro de Magnus sobre el pedestal EGO
shot(62.09, 'Z', null, L => { egoS(L, 0); kam(L, BP, [5, 4, 17, 0, 6.2, 0, 48], [2, 4.6, 15, 0, 6.2, 0, 48]); risse(clamp((L.lt - .3) * 3), '255,240,200'); }, [[.1, 'crown_shine', .6], [.34, 'glass_crack', 1]]);
// 67 «zerbricht, Kleiner.» salta en mil pedazos
shot(62.62, 'C', 'punch', L => { egoS(L, 1); splitter(V(X.BUEHNE, 6.4, 0), L.lt + .05, 0, 70, 10, 1.15, 1); kam(L, BP, [-3, 4.6, 16, 0, 5.8, 0, 48], [0, 4.4, 14.6, 0, 5.4, 0, 48]); }, [[0, 'glass_break', 1], [.05, 'explosion', .6], [.4, 'glass_rain', .7]]);
const tun = (L, z, u) => { use('TUNNEL'); licht('tunnel'); TUN.uhr.visible = !!z; TUN.set(z || '19:59'); sh(V(X.TUNNEL, 3, u ?? 0), 18); };
// 68 «Neunzehn Uhr neunundfünfzig.» el reloj del túnel
shot(63.31, 'I', null, L => { tun(L, '19:59'); kam(L, TU, [-3.4, 8.8, 25, 0, 11.2, 6, 48], [0, 9.8, 18.4, 0, 11.6, 6, 48]); }, [[.05, 'clock_bell', .8], [.6, 'clock_tick', .9], [1.2, 'clock_tick', .9]]);
// 69 «Bobby Fischer kommt an.»
shot(65.15, 'S', null, L => { tun(L, null, 2); gehe(L, fischer, X.TUNNEL, -2, 0, 7, 0, { expr: 'determined' }); kam(L, TU, [2.6, 3.4, 15.5, 0, 4.4, 1, 46], [1.8, 3.8, 16, 0, 4.3, 5, 44]); }, [[.05, 'steps_echo', 1], [.4, 'steps_echo', 1]]);
// 70 «Zwanzig Uhr.» 71 «Magnus Carlsen kommt an.»
shot(65.92, 'C', null, L => { tun(L, L.lt < .12 ? '19:59' : '20:00'); kam(L, TU, [2.4, 9.6, 21, 0, 11.4, 6, 46], [1, 10, 18.6, 0, 11.5, 6, 46]); }, [[.12, 'clock_bell', 1]]);
shot(66.84, 'W', null, L => { tun(L, null, 2); caminar(magnus, L.lt + .4, { x: X.TUNNEL, z: -3, ry: 0, speed: 6, accel: .01, T: L.T, extra: { aLx: .5, aLe: 1.7, aLz: -.2, headX: -.02 } }); cara(magnus, L.T, { expr: 'bored' }); magnus.root.rotation.y = 0; kam(L, TU, [-2.6, 3.4, 15, 0, 4.4, 1, 46], [-1.8, 3.8, 16, 0, 4.3, 5, 44]); }, [[.05, 'steps_echo', 1], [.45, 'steps_echo', 1]]);
// 72 «Eine Minute zu spät.» Fischer, furioso, mira el reloj ante la silla vacía
shot(67.96, 'Z', null, L => { mesa('ARENA', 'arena', {}, L); const t = Math.sin(L.T * 22) > 0 ? .1 : 0; sitz(L, fischer, -1, { aRx: .9 + t, aLx: 1.0, aLz: -.3, aLe: 1.5, headX: .18, headY: .1 }, { expr: 'angry' }); tk(L, [3, 7, 6, 0, 4.7, -6, 48], [1.8, 6.6, 4.6, 0, 4.7, -6, 47]); badge('red', '+1 MIN', W / 2, H * .14, clamp((L.lt - .1) / .25)); }, [[.05, 'finger_tap', .9], [.4, 'finger_tap', .9], [.7, 'finger_tap', .9]]);
// 73 «Wie immer.» Magnus se sienta y se encoge de hombros
shot(68.98, 'S', null, L => { mesa('ARENA', 'arena', {}, L); sitz(L, fischer, -1); sitz(L, magnus, 1, { ...GEST.shrug, aLx: .7, aRx: .7 }, { expr: 'smug' }); magnus.root.position.y += .5 * (1 - easeOut(L.lt * 4)); ges(L, magnus, [11, -.3, .5, 40, -.9], [9.6, -.15, .4, 40, -.9]); }, [[.05, 'chair_creak', .8], [.15, 'crowd_laugh', .5]]);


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
  AIR.update(T, ctr, 'polvo', AIRK); SNOWF.update(T, ctr, 'nieve', SNOWK);
  DOM.position.copy(camera.position); DOM.u.t.value = T;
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
  for (const f of FX2D) f(octx); if (EVAL) drawEval(octx, EVAL); for (const b of BAD_) drawBadge(b); if (HUD) drawHUD(octx, W / 2, H * .085, 1.05, HUD.n, HUD.e, HUD.col, HUD.a ?? 1); caption(T);
}
window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, scene, camera, renderer };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
