// DOMAENE — «In dieser Stadt wird jeder Streit mit einer Domänen-Schlacht entschieden.»
// Mundo en dowelt.js, reparto en dovolk.js; motor de SCHACH/WALZE. Cada escenario en su X lejana.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, backOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, faceTexture } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { loadEnv, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import * as DO from './dowelt.js';
import * as VO from './dovolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

const PI = Math.PI, { T_ } = DO;
await document.fonts.load('700 40px Cap'); for (const f of ['Bungee', 'Titan', 'Lucky', 'Lilita', 'Chewy']) await document.fonts.load(`40px ${f}`); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 109.73, U = W / 720;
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
const ENVK = await loadEnv(renderer, ['studio', 'german_town_street', 'school_hall', 'small_empty_house', 'qwantani_dusk_2_puresky', 'the_sky_is_on_fire', 'comfy_cafe', 'kloofendal_48d_partly_cloudy_puresky']);
const setEnv = (k, i = .4) => { scene.environment = ENVK[k]; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const X = {}; 'STADT KITA AULA OMA WOHN FELD FLUR KASSE MENSA UMKL RICO STEL DREI PANEL'.split(' ').forEach((k, i) => { X[k] = i * 2500; });
const [STA, KIT, AUL, OMA_, WOH, FEL, FLU, KAS, MEN, UMK, RIC, STE, DRE] = await Promise.all([DO.stadt, DO.kita, DO.aula, DO.omawelt, DO.wohn, DO.feld, DO.flur, DO.kasse, DO.mensa, DO.umkleide, DO.rico, DO.stella, DO.drei].map((f, i) => f(scene, i * 2500)));
const PAN = DO.panel(scene, X.PANEL); const SETS = { STADT: STA.g, KITA: KIT.g, AULA: AUL.g, OMA: OMA_.g, WOHN: WOH.g, FELD: FEL.g, FLUR: FLU.g, KASSE: KAS.g, MENSA: MEN.g, UMKL: UMK.g, RICO: RIC.g, STEL: STE.g, DREI: DRE.g, PANEL: PAN.g };
const DOM = DO.domSky(scene);
// ---------- reparto ----------
await loadPelos(Object.values(VO.HAIR).map(h => h[0]));
const benno = VO.makeBenno(scene), fine = VO.makeFine(scene), papa = VO.makePapa(scene), oma = VO.makeOma(scene), dorn = VO.makeDorn(scene), bote = VO.makeBote(scene), gast1 = VO.makeGast1(scene), gast2 = VO.makeGast2(scene), stella = VO.makeStella(scene), rico = VO.makeRico(scene), nb1 = VO.makeNb1(scene), nb2 = VO.makeNb2(scene), kidA = VO.makeKidA(scene), kidB = VO.makeKidB(scene), erz = VO.makeErz(scene), drang = VO.makeDrang(scene);
ponPelo(benno, ...VO.HAIR.benno); ponPelo(stella, ...VO.HAIR.stella); ponPelo(rico, ...VO.HAIR.rico); ponPelo(nb1, ...VO.HAIR.nb1); ponPelo(nb2, ...VO.HAIR.nb2); ponPelo(kidA, ...VO.HAIR.kidA);
for (const [c, s] of [[benno, 'hero'], [fine, 'girl'], [papa, 'plain'], [oma, 'girl'], [dorn, 'girl'], [bote, 'plain'], [gast1, 'plain'], [gast2, 'plain'], [stella, 'girl'], [rico, 'villain'], [nb1, 'hero'], [nb2, 'girl'], [kidA, 'kid'], [kidB, 'kid'], [erz, 'girl'], [drang, 'plain']]) kitFace(c, s);
const PUB = Array.from({ length: 24 }, (_, i) => VO.makeEx(scene, i)); PUB.forEach((c, i) => kitFace(c, [1, 3, 6].includes(i % 8) ? 'girl' : ['plain', 'hero', 'kid'][i % 3]));
const CR = PUB, MAIN = [benno, fine, papa, oma, dorn, bote, gast1, gast2, stella, rico, nb1, nb2, kidA, kidB, erz, drang], POOL = [...MAIN, ...PUB];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = []; function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const SHM = [new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, .75, .2), toneMapped: false }), new THREE.MeshBasicMaterial({ color: new THREE.Color(.4, 1.5, 1.9), toneMapped: false }), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, .7, 1.4), toneMapped: false }), mat(0xf4f8ff, { roughness: .1, metalness: .3, emissive: 0x8a9ac0, emissiveIntensity: .6 })];
const SHARD = Array.from({ length: 70 }, (_, i) => P_((() => { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(1, 0), SHM[0]); m.castShadow = true; m.scale.set(1, .6, .5); scene.add(m); return m; })()));
const CONF = Array.from({ length: 110 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.34, .5), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x18c0c8, 0xff4a8a, 0x2a6ad8, 0xff8a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.12, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8))), SWEAT = Array.from({ length: 4 }, () => P_(sphere(.15, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const DUST = Array.from({ length: 16 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .5, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const STERN = canvasTex(256, 256, (c, w) => { c.translate(w / 2, w / 2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.12, 'rgba(255,255,255,.75)'); g.addColorStop(.4, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-w / 2, -w / 2, w, w); c.fillStyle = '#fff'; for (const [l, b] of [[w * .48, 7], [w * .3, 5]]) for (let k = 0; k < 4; k++) { c.save(); c.rotate(k * PI / 2 + (b === 5 ? PI / 4 : 0)); c.beginPath(); c.moveTo(0, -b); c.lineTo(l, 0); c.lineTo(0, b); c.fill(); c.restore(); } });
const SOFT = canvasTex(64, 64, (c, w) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
const EYEG = Array.from({ length: 26 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: STERN, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); scene.add(s); return P_(s); }); let eyeN = 0;
const SCHOCK = Array.from({ length: 2 }, () => { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, uniforms: { col: { value: V(1, .2, .1) }, op: { value: 1 } }, vertexShader: 'varying vec3 n,v; void main(){ n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 n,v; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); gl_FragColor=vec4(col*(f*2.2+.16)*op,1.); }' }); const o = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); o.userData.noAO = true; scene.add(o); return P_(o); });
const DOME = Array.from({ length: 12 }, () => P_(DO.makeDome(scene))), RING = Array.from({ length: 5 }, () => P_(DO.makeRing(scene))), BOLT = Array.from({ length: 4 }, () => P_(DO.makeBolt(scene)));
const DOEN = P_(DO.doener(null)), DOENS = Array.from({ length: 9 }, () => P_(DO.doener(null))), BUCH = P_(DO.buch(null)), INSEL = P_(DO.inselchen(null)), PAKET = P_(DO.paket(null)), KAL = P_(DO.kalender(null)), STIFT = P_(DO.stiftSchwert(null)), GABEL = P_(DO.gabelSchwert(null));
const pap = m => { const o = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.45), new THREE.MeshStandardMaterial({ map: m, side: THREE.DoubleSide, roughness: .8 })); scene.add(o); return P_(o); }; const SECH = [pap(DO.SECHS), pap(DO.SECHS)], BLATT = Array.from({ length: 26 }, () => pap(DO.PAPER));
const KLOSS = Array.from({ length: 60 }, () => P_((() => { const s = sphere(1, mat(0xf6dc8a, { roughness: .55 }), scene, 0, 0, 0, 18, 12); s.castShadow = true; return s; })()));
const TEL = Array.from({ length: 3 }, () => P_((() => { const g = new THREE.Group(), l = new THREE.Mesh(new THREE.LatheGeometry([[0, .04], [1.3, .04], [1.9, .3], [1.95, .22], [1.3, -.06], [0, -.06]].map(q => new THREE.Vector2(...q)), 36), mat(0xffffff, { roughness: .16 })); g.add(l); return g; })()));
const stab = (c, l, r = .06) => { const g = new THREE.Group(); const m = cyl(r, r, l, mat(c, { roughness: .4 }), 8, g, 0, l / 2, 0); return P_(g); }; const ZEIG = stab(0xe8c088, 3.2), BLEI = Array.from({ length: 5 }, () => stab(0xffc22e, 1.1, .075)), KELLE = P_((() => { const g = new THREE.Group(), m = mat(0xc8d0da, { metalness: .9, roughness: .2 }); cyl(.08, .08, 2.6, m, 8, g, 0, 1.3, 0); const s = new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 10, 0, 6.283, PI / 2, PI / 2), m); s.material.side = THREE.DoubleSide; s.position.set(0, 2.9, .4); g.add(s); return g; })());
const GABELN = Array.from({ length: 2 }, () => P_((() => { const g = new THREE.Group(), m = mat(0xc8d0da, { metalness: .9, roughness: .2 }); cyl(.07, .07, 1.6, m, 8, g, 0, .8, 0); box(.5, .16, .08, m, .03, g, 0, 1.65, 0); for (let i = 0; i < 4; i++) box(.07, .6, .07, m, 0, g, -.2 + i * .133, 1.98, 0); return g; })())), BECH = P_((() => { const g = new THREE.Group(); const b = cyl(.42, .32, 1.1, mat(0x4ad05a, { roughness: .3 }), 18, g, 0, 0, 0); cyl(.45, .45, .1, mat(0xffffff), 18, g, 0, .58, 0); cyl(.05, .05, .9, mat(0xff4a5a), 8, g, .1, .95, 0).rotation.z = -.2; return g; })());
const MEINS = Array.from({ length: 5 }, () => P_((() => { const g = new THREE.Group(); const t = textPlane(2.6, 1, 260, 100, (c, w, h) => { c.fillStyle = '#ff4a9a'; c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, 24); c.fill(); c.lineWidth = 8; c.strokeStyle = '#ffffff'; c.stroke(); T_(c, 'MEINS', w / 2, h / 2 + 4, 62, '#fff'); }, .4); t.material.transparent = true; g.add(t); return g; })()));
const HELD = P_(DO.schwert(null, 1, mat(0xb8c8d8, { metalness: .85, roughness: .25 }), mat(0xd8a030, { metalness: .8, roughness: .3 }))), FERN = P_((() => { const g = new THREE.Group(); box(3.6, 7.6, 3, mat(0xd8282e, { roughness: .35 }), .2, g, 0, 3.8, 0); box(2.3, 4.6, .2, mat(0x10202a, { roughness: .1, metalness: .4 }), .05, g, -.45, 4.7, 1.5); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cyl(.18, .18, .72, mat([0x4ad05a, 0xffc82e, 0x3ab0e8, 0xff7ab0][(i + j) % 4], { emissive: 0x333333 }), 12, g, -1.3 + i * .56, 3.1 + j * 1.06, 1.62); for (let i = 0; i < 6; i++) box(.24, .2, .1, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .4 }), .03, g, 1.2 + (i % 2) * .34, 5.6 - Math.floor(i / 2) * .36, 1.54); box(2.2, .6, .2, mat(0x0a0a0a), .05, g, -.4, 1.3, 1.5); const t = textPlane(3.2, .9, 320, 90, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); T_(c, 'GETRÄNKE', w / 2, h / 2 + 3, 58, '#d8282e'); }, .3); t.position.set(0, 7.2, 1.53); g.add(t); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; })());
const GN = 420; const GLP = (() => { const r = RNG(5), b = Array.from({ length: GN }, () => [r(), r(), r(), r()]); const g = new THREE.BufferGeometry(), p = new Float32Array(GN * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.PointsMaterial({ map: SOFT, size: .7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }); const o = new THREE.Points(g, m); o.frustumCulled = false; scene.add(o); P_(o);
  return (T, c, col, vy = 1.4, box_ = [46, 24, 46], size = .34) => { o.visible = true; o.position.set(0, 0, 0); m.color.setRGB(...col); m.size = size; b.forEach((q, i) => { const w = (v, s) => ((v % s) + s) % s; p[i * 3] = c.x + w(q[0] * box_[0] + Math.sin(T * .8 + q[3] * 9) * 1.5, box_[0]) - box_[0] / 2; p[i * 3 + 1] = c.y + w(q[1] * box_[1] + T * vy * (.5 + q[3]), box_[1]) - 1; p[i * 3 + 2] = c.z + w(q[2] * box_[2] + Math.cos(T * .6 + q[3] * 7) * 1.5, box_[2]) - box_[2] / 2; }); g.attributes.position.needsUpdate = true; }; })();
const UPD = DO.UPD, UPD2 = []; const blink = () => {}; const AIR = aire(scene, 260), SNOWF = aire(scene, 420); let SNOWK = 0, AIRK = .3; const BIRDS = {}; let MODE = 'in', BIRDSON = 0;
function setSky(a, b, c) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...a); u.mid.value.setRGB(...b); u.hor.value.setRGB(...c); }
// ---------- luz de cada escenario: h hemisférica [cielo, suelo, k] · s sol [color, k, dirección] · r contraluz · f relleno · fog · e HDRI · dom cielo de dominio ----------
const LI = {
  stadt: { h: [.86, .92, 1, .62, .52, .42, .75], s: [1, .86, .64, 3.0, -46, 62, 52], r: [1, .82, .5, 2], f: [1, .95, .88, 12], fog: [.72, .82, .94, .0016], e: ['german_town_street', .42], dom: 7, x: .98 },
  dunkel: { h: [.6, .56, .8, .3, .24, .34, .55], s: [1, .74, .6, 1.5, -46, 62, 52], r: [.7, .6, 1, 3], f: [1, .94, .9, 22], fog: [.22, .16, .32, .005], e: ['the_sky_is_on_fire', .3], dom: 4, x: .98 },
  kita: { h: [.86, .94, 1, .55, .62, .36, .8], s: [1, .93, .76, 3.0, 40, 70, 56], r: [1, .9, .7, 1.8], f: [1, .96, .9, 10], fog: [.74, .86, .98, .0018], e: ['kloofendal_48d_partly_cloudy_puresky', .42], dom: 7, x: .97 },
  aula: { h: [.7, .84, 1, .4, .5, .8, .8], s: [1, .97, .92, 2.4, 30, 80, 60], r: [.4, .7, 1, 4], f: [1, .96, .92, 26], fog: [.12, .28, .62, .0036], e: ['studio', .4], dom: 1, x: 1 },
  oma: { h: [1, .84, .62, .7, .4, .24, .75], s: [1, .88, .68, 2.5, -34, 70, 60], r: [1, .7, .3, 3], f: [1, .92, .8, 24], fog: [.72, .34, .12, .0032], e: ['comfy_cafe', .4], dom: 2, x: .98 },
  wohn: { h: [1, .94, .86, .5, .42, .36, .75], s: [1, .9, .74, 2.1, -30, 70, 60], r: [1, .8, .6, 1.4], f: [1, .92, .82, 40], fog: [.3, .26, .22, .001], e: ['small_empty_house', .42], x: .98 },
  feld: { h: [1, .62, .48, .34, .18, .18, .75], s: [1, .6, .32, 2.5, 34, 40, 60], r: [1, .52, .2, 5.5], f: [1, .86, .76, 34], fog: [.62, .26, .15, .0052], e: ['qwantani_dusk_2_puresky', .42], dom: 3, x: 1.02 },
  flur: { h: [.96, .97, 1, .5, .46, .4, .85], s: [1, .95, .85, 1.9, 12, 90, 60], r: [.8, .9, 1, 1.4], f: [1, .95, .88, 40], fog: [.8, .78, .7, .003], e: ['school_hall', .42], x: .96 },
  kasse: { h: [.96, 1, 1, .5, .54, .5, .9], s: [1, .98, .94, 1.9, -20, 90, 60], r: [.8, 1, .9, 1.2], f: [1, .97, .93, 36], fog: [.8, .86, .84, .002], e: ['school_hall', .42], x: .95 },
  mensa: { h: [1, .96, .9, .52, .4, .32, .8], s: [1, .92, .78, 2.1, 26, 80, 60], r: [1, .84, .6, 1.8], f: [1, .94, .86, 36], fog: [.5, .42, .34, .0025], e: ['school_hall', .4], x: .97 },
  mdunkel: { h: [.5, .46, .7, .2, .14, .2, .34], s: [1, .84, .7, .9, 10, 90, 40], r: [.7, .6, 1, 3.4], f: [1, .9, .82, 22], fog: [.05, .035, .08, .01], e: ['school_hall', .14], x: 1 },
  umkl: { h: [.9, 1, 1, .46, .54, .56, .85], s: [1, .98, .94, 1.7, -14, 80, 60], r: [.7, .95, 1, 1.4], f: [1, .96, .92, 40], fog: [.7, .8, .82, .003], e: ['school_hall', .4], x: .96 },
  rico: { h: [1, .46, .4, .34, .08, .06, .75], s: [1, .66, .56, 1.9, -30, 70, 56], r: [1, .24, .1, 6], f: [1, .84, .76, 38], fog: [.24, .04, .04, .0062], e: ['the_sky_is_on_fire', .34], dom: 4, x: 1.05 },
  stel: { h: [1, .82, .96, .72, .42, .6, .8], s: [1, .9, .86, 2.4, 34, 70, 60], r: [1, .6, .9, 3.6], f: [1, .94, .95, 24], fog: [.86, .5, .74, .0034], e: ['studio', .42], dom: 5, x: .97 },
  drei: { h: [1, .74, .74, .4, .24, .3, .75], s: [1, .82, .72, 2.1, 0, 70, 70], r: [1, .7, .7, 4], f: [1, .9, .88, 34], fog: [.42, .16, .24, .0036], e: ['qwantani_dusk_2_puresky', .36], dom: 6, x: 1.02 },
  panel: { h: [1, .96, 1, .5, .44, .6, .85], s: [1, .95, .9, 2.3, -20, 50, 70], r: [1, 1, 1, 2.4], f: [1, .95, .92, 26], fog: [0, 0, 0, 0], e: ['studio', .4], x: 1 } };
let LK = null;
function licht(n, o = {}) { const L = { ...LI[n], ...o }; LK = n; MODE = 'in'; hemi.color.setRGB(L.h[0], L.h[1], L.h[2]); hemi.groundColor.setRGB(L.h[3], L.h[4], L.h[5]); hemi.intensity = L.h[6] * (o.hk ?? 1); sun.color.setRGB(L.s[0], L.s[1], L.s[2]); sun.intensity = L.s[3] * (o.sk ?? 1); SUNOFF = V(L.s[4], L.s[5], L.s[6]); rim.color.setRGB(L.r[0], L.r[1], L.r[2]); rim.intensity = L.r[3]; FILL.color.setRGB(L.f[0], L.f[1], L.f[2]); FILL.intensity = L.f[3] * (o.fk ?? 1); scene.fog.color.setRGB(L.fog[0], L.fog[1], L.fog[2]); scene.fog.density = L.fog[3]; setEnv(...L.e); renderer.toneMappingExposure = L.x * .98;
  sky.sky.visible = !!L.sky; if (L.sky) setSky(...L.sky); sky.sky.material.uniforms.starK.value = L.st ?? 0; sky.sky.material.uniforms.cloud.value = 0; DOM.visible = L.dom != null; if (DOM.visible) DOM.u.mode.value = L.dom; bloom.strength = .3; bloom.threshold = .85; }
const k1 = (p, col, i) => { K1.position.copy(p); K1.color.setRGB(...col); K1.intensity = i; }, k2 = (p, col, i) => { K2.position.copy(p); K2.color.setRGB(...col); K2.intensity = i; };
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.head.rotation.set(0, 0, 0); c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); if (!SHARD.includes(p)) p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; K1.intensity = K2.intensity = 0; eyeN = 0; dN = rN = bN = 0; RIMOFF = V(40, 45, -70); KIT.R.visible = true; KIT.wreck(0); UMK.T.rotation.y = 0; FEL.ro.visible = false; DOM.u.cr.value = 0; DOM.u.bolt.value = 0; MEN.H.visible = true; KAL.S.forEach(s => { s.visible = true; s.rotation.set(0, 0, 0); s.position.set(0, 4.5, 0); }); PAN.P.forEach(p => { p.position.y = 6; });
  grade.uniforms.vig.value = .3; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; GRAY = 0; SNOWK = 0; AIRK = .3; SHAKE = 0; DOF = 1; licht('stadt'); }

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
const KEY = /^(Stadt|Streit|Domänen-Schlacht|entschieden|erste|Domäne|Welt|Regel|alle|gewinnt|Kleinsten|Rutsche|Domänen|größer|Kindergarten|keiner|überlebt|Dornfeld|Vokabeltest|sofort|Test|Paketbote|Oma|hungrig|niemand|Teller|neunzehn|Benno|nach|Fine|Papa|Hicks|nachzumachen|leeres|Feld|Schwerter|Erde|keine|nichts|nie|Angst|verlieren|vordrängelt|bedanke|Schule|Donnerstag|Dönertag|fest|Mensa|einziger|Döner|Stella|beliebteste|Rico|Schläger|nimmt|mir|Beliebten|zuerst|Beliebt|Du|Getränkeautomaten|raus|Nachmacher|zitterten|stehen|überflüssig|Domain|Expansion|Drei|Welten|bewegen|riesige|Zieh|Schwertern|Fehler|Jeder|Schwert|Sechs|zweite|zersprangen|Glas|gewonnen|letzte|immer)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, GRAY = 0; let HUD = null; let EVAL = null; const FX2D = [];
// ===== ayudas de DOMAENE =====
let dN = 0, rN = 0, bN = 0; const lin = k => k;
// A(n, i): segundo en que empieza la palabra i de la frase n (tiempos.txt)
const SATZ = {}; for (const w of WORDS) (SATZ[w[3]] ??= []).push(w[0]); const A = (n, i = 0) => { const s = SATZ[n]; if (!s || s[i] == null) throw new Error(`A(${n},${i})`); return Math.max(0, +(s[i] - .02).toFixed(3)); };
const ROT = [1.5, .42, .12], CYA = [.2, 1.1, 1.5], ROS = [1.5, .42, 1.05], GOL = [1.5, 1, .25], VIO = [.75, .4, 1.5], GRU = [.4, 1.4, .5], ORA = [1.5, .7, .15], WEI = [1.3, 1.3, 1.4], BLA = [.25, .6, 1.6];
const PO = (k, x = 0, y = 0, z = 0) => V(X[k] + x, y, z);
// ort: enciende un escenario con su luz y centra la sombra en (x, z)
function ort(k, l, x = 0, z = 0, s = 16, o = {}) { use(k); licht(l, o); sh(PO(k, x, 3, z), s); return X[k]; }
// cámara relativa al origen del escenario: [x,y,z, tx,ty,tz, fov]
const kam = (L, k, a, b = a, e = lin) => { const o = q => [q[0] + X[k], q[1], q[2], q[3] + X[k], q[4], q[5], q[6] ?? 46]; cm(o(a), o(b), L.k, e); };
const cf = (c, L, f) => f.talk ? talk(c, L.T, L.t0 - .1, L.t1, f.talk, f.x ?? {}) : cara(c, L.T, f);
const steh = (L, k, c, x, y, z, ry, pose, f = { expr: 'neutral' }) => { put(c, X[k] + x, y, z, ry); actuar(c, L.lt, Array.isArray(pose) ? pose : [[0, pose]], { T: L.T }); cf(c, L, f); return c; };
const gehe = (L, k, c, x, z, ry, v = 4, f = { expr: 'neutral' }, o = {}) => { caminar(c, L.lt + .4, { x: X[k] + x - Math.sin(ry) * v * .4, z: z - Math.cos(ry) * v * .4, ry, speed: v, y: o.y ?? 0, accel: .01, T: L.T, run: o.run, extra: o.extra }); cf(c, L, f); return c; };
const setz = (L, k, c, x, seat, z, ry, pose = {}, f = { expr: 'neutral' }) => { sit(c, X[k] + x, seat, z, ry, L, pose); cf(c, L, f); return c; };
const inHand = (o, c, side = 'R', d = [0, 0, 0], r = [0, 0, 0], s = 1) => POST.push(() => { c.root.updateMatrixWorld(true); const h = (side === 'L' ? c.aL : c.aR).hand.localToWorld(V(0, -.3, .3)); o.visible = true; o.position.copy(h).add(V(...d)); o.rotation.set(...r); o.scale.setScalar(s); });
const top_ = (t, L, k0 = .15, kind = 'big', y = .15) => badge(kind, t, W / 2, H * y, clamp((L.lt - k0) / .3));
const dome = (k, x, y, z, r, a, b = a, op = 1, o = {}) => DOME[dN++ % 12].set(X[k] + x, y, z, r, a, b, op, o);
const ring = (k, x, y, z, r, c, op = 1, q = 1) => RING[rN++ % 5].set(X[k] + x, y, z, r, c, op, q);
const blitz = (sd, a, b, w, col) => BOLT[bN++ % 4].set(sd, a, b, w, col);
function augen(c, col, k = 1, s = 1.1) { if (k <= 0) return; c.root.updateMatrixWorld(true); const sc = c.spec.scale || 1; for (const x of [-.2, .2]) { const e = EYEG[eyeN++]; if (!e) return; const p = c.head.localToWorld(V(x, .8, .86)); e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); const q = s * sc * k * .62; e.scale.set(q, q, 1); e.material.rotation = .2; } }
function funke(p, col, s) { const e = EYEG[eyeN++]; if (!e || s <= 0) return; e.visible = true; e.position.copy(p); e.material.color.setRGB(...col); e.scale.set(s, s, 1); }
function schock(p, r, col, op = 1, i = 0) { const o = SCHOCK[i]; if (r <= 0 || op <= 0) return; o.visible = true; o.position.copy(p); o.scale.setScalar(r); o.material.uniforms.col.value.set(...col); o.material.uniforms.op.value = op; }
// esquirlas: estallido desde p, t segundos después; m: 0 naranja 1 cian 2 rosa 3 cristal
function splitter(p, t, m = 0, n = 60, v = 9, s = .7, r0 = 1) { if (t < 0) return; SHARD.forEach((o, i) => { if (i >= n) return; const r = RNG(i * 17 + 3); const a = r() * 6.283, u = r(), w = v * (.4 + r()); o.visible = true; o.material = SHM[Array.isArray(m) ? m[i % m.length] : m]; let y = p.y + u * r0 + u * w * t - 9 * t * t; if (y < .2) y = .2; const q0 = r0 * Math.sqrt(1 - u * u) + w * t; o.position.set(p.x + Math.cos(a) * q0, y, p.z + Math.sin(a) * q0); o.rotation.set(t * 8 * r() + i, t * 7 * r(), i); const q = s * (.35 + r() * .9); o.scale.set(q, q * .7, q * .14); }); }
function risse(k, col = '255,255,255', cy0 = .36) { if (k <= 0) return; FX2D.push(c => { const r = RNG(77), cx = W * .5, cy = H * cy0; c.save(); c.lineCap = c.lineJoin = 'round'; c.shadowColor = `rgba(${col},1)`; c.shadowBlur = 26; for (let i = 0; i < 13; i++) { let a = i / 13 * 6.283 + r() * .3, x = cx, y = cy; const n = 9; c.strokeStyle = `rgba(${col},.95)`; for (let j = 0; j < n; j++) { if (j / n > k) break; const l = 95 + r() * 90; a += (r() - .5) * .9; const nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; c.lineWidth = Math.max(2, 13 - j * 1.3); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); if (r() < .6) { const b = a + (r() < .5 ? 1 : -1) * .9, m = 60 + r() * 110; c.lineWidth = 4; c.beginPath(); c.moveTo(nx, ny); c.lineTo(nx + Math.cos(b) * m, ny + Math.sin(b) * m); c.stroke(); } x = nx; y = ny; } } c.restore(); }); }
function speed(k, col = '255,255,255', n = 46) { FX2D.push(c => { const r = RNG(Math.floor(k * 9) + 5); c.save(); c.translate(W / 2, H * .4); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 560 + r() * 260, l = 700; c.rotate(a); c.fillStyle = `rgba(${col},${.16 + r() * .3})`; c.beginPath(); c.moveTo(d, 0); c.lineTo(d + l, -5 - r() * 9); c.lineTo(d + l, 5 + r() * 9); c.fill(); c.rotate(-a); } c.restore(); }); }
// manos juntas y apertura (expansión de dominio)
const HAND = { aLx: 1.42, aRx: 1.42, aLz: -.6, aRz: -.6, aLe: .42, aRe: .42, headX: .04 }, AUF = { aLx: .7, aRx: .7, aLz: 1.35, aRz: 1.35, aLe: .15, aRe: .15, lean: -.1, headX: -.1 };
const KREUZ = { aLx: .72, aRx: .8, aLz: -.42, aRz: -.42, aLe: 1.15, aRe: 1.15, lean: -.05 }, HUEFTE = { aLx: .1, aRx: .1, aLz: .75, aRz: .75, aLe: 1.5, aRe: 1.5, lean: -.04 }, FRONT = { aRx: 1.58, aRz: -.12, aRe: .05, aLz: .15, aLe: .3 };
const zorn = T => ({ ...GEST.fists, aLx: 1 + Math.sin(T * 23) * .07, aRx: 1 + Math.sin(T * 21) * .07 }); const tanz = (T, i = 0) => { const b = T * 7.2, s = Math.sin(b), c = Math.sin(b / 2); return { aLx: 1.5 + s * 1.2, aRx: 1.5 - s * 1.2, aLz: .35, aRz: .35, aLe: .9, aRe: .9, sx: c * .34, twist: c * .32, headZ: -c * .16, lLx: Math.max(0, s) * .7, lRx: Math.max(0, -s) * .7, lLk: Math.max(0, s) * 1.1, lRk: Math.max(0, -s) * 1.1, crouch: Math.abs(s) * .1, lean: .04 }; };
const zitter = (c, L, a = 1) => { const s = shiver(L.T, a); c.root.position.x += s.sx; c.head.rotation.z += s.headZ; };
// alumnado de fondo: lista [x, z, ry, modo]
const leute = (L, k, l, o = {}) => l.forEach(([x, z, ry, m, e], i) => { const c = PUB[(i + (o.from ?? 0)) % 24]; crowdGuy(c, X[k] + x, z, L, i, { ry, jit: 0, mode: m, expr: e, y: o.y, seat: o.seat, speed: o.speed }); });
const laub = (L, k) => {}; const P2 = (k, x, y, z) => V(X[k] + x, y, z);
const klo = (i, x, y, z, s = 1) => { const o = KLOSS[i % 60]; o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
const schein = (k, x, z, col, i = 90, y = 9) => k1(V(X[k] + x, y, z), col, i), schein2 = (k, x, z, col, i = 90, y = 9) => k2(V(X[k] + x, y, z), col, i);
const TST = (k, l, f, a) => shot(TSTN++ * .5, null, null, L => { ort(k, l, 0, 0, 20); f && f(L); kam(L, k, a); }); let TSTN = 0;
TST('STADT', 'stadt', L => { steh(L, 'STADT', nb1, -2.6, 0, 0, .9, zorn(L.T), { expr: 'shout' }); steh(L, 'STADT', nb2, 2.6, 0, 0, -.9, zorn(L.T), { expr: 'angry' }); dome('STADT', -8, 0, -30, 9, CYA, BLA); dome('STADT', 6, 0, -34, 8, ORA, ROT); }, [0, 6, 20, 0, 5, -4, 52]);
TST('KITA', 'kita', L => { steh(L, 'KITA', kidA, -2.6, 0, 7, .4, {}); steh(L, 'KITA', kidB, 2.6, 0, 7, -.4, {}); steh(L, 'KITA', erz, 6, 0, 3, -.4, {}); }, [4, 8, 26, 0, 6, -6, 54]);
TST('AULA', 'aula', L => { AUL.upd(L.T); steh(L, 'AULA', dorn, 0, 0, -18, 0, {}, { expr: 'shout' }); }, [6, 13, 24, 0, 9, -14, 56]);
TST('OMA', 'oma', L => { steh(L, 'OMA', oma, -3, 0, 12, 0, {}, { expr: 'happy' }); steh(L, 'OMA', gast2, 3, 0, 12, 0, {}, { expr: 'tired' }); }, [4, 11, 30, 0, 7, 0, 54]);
TST('WOHN', 'wohn', L => { steh(L, 'WOHN', benno, -2.5, 0, 2, 0, tanz(L.T), { expr: 'joy' }); steh(L, 'WOHN', fine, 1.6, 0, 3, 0, tanz(L.T), { expr: 'joy' }); steh(L, 'WOHN', papa, 5, 0, 0, 0, {}); }, [0, 6, 19, 0, 5, 0, 54]);
TST('FELD', 'feld', L => { steh(L, 'FELD', benno, 0, 0, 4, 0, {}, { expr: 'sad' }); }, [3, 5, 24, 0, 5.6, 0, 52]);
TST('FLUR', 'flur', L => { leute(L, 'FLUR', [[-5, -4, 0, 'walk'], [4, -9, 0, 'talk'], [0, -14, 0, 'walk']]); steh(L, 'FLUR', benno, 0, 0, 4, 0, {}, { expr: 'worried' }); }, [2, 6, 19, 0, 5, -4, 54]);
TST('KASSE', 'kasse', L => { steh(L, 'KASSE', drang, 0, 0, 0, 0, {}); steh(L, 'KASSE', benno, -3, 0, 4, 0, {}); }, [-3, 7, 21, 1, 5, 0, 54]);
TST('MENSA', 'mensa', L => { steh(L, 'MENSA', benno, 0, 0, -6, 0, {}); steh(L, 'MENSA', stella, 6, 0, 0, -1, {}); steh(L, 'MENSA', rico, -6, 0, 0, 1, {}); show(DOEN, X.MENSA, 6, 0, 0, .8); }, [0, 10, 25, 0, 6.6, 0, 56]);
TST('UMKL', 'umkl', L => { steh(L, 'UMKL', benno, 0, 0, -3, 0, {}, { expr: 'panic' }); }, [2, 6, 16, 0, 5, -4, 54]);
TST('RICO', 'rico', L => { steh(L, 'RICO', rico, 0, 0, 0, 0, KREUZ, { expr: 'angry' }); blitz(1, P2('RICO', -14, 60, -40), P2('RICO', -9, 0, -30), .4); }, [0, 4, 20, 0, 8, -6, 54]);
TST('STEL', 'stel', L => { steh(L, 'STEL', stella, 0, 0, 0, 0, HUEFTE, { expr: 'smug' }); }, [0, 4, 20, 0, 8, -6, 54]);
TST('DREI', 'drei', L => { steh(L, 'DREI', rico, -6, 0, 0, .3, KREUZ, { expr: 'angry' }); steh(L, 'DREI', benno, 0, 0, 2, 0, GEST.cower, { expr: 'scared' }); steh(L, 'DREI', stella, 6, 0, 0, -.3, HUEFTE, { expr: 'smug' }); }, [0, 6, 26, 0, 7, -4, 54]);
TST('PANEL', 'panel', L => { steh(L, 'PANEL', rico, -6.6, 0, 0, 0, KREUZ, { expr: 'angry' }); steh(L, 'PANEL', benno, 0, 0, 0, 0, {}, { expr: 'worried' }); steh(L, 'PANEL', stella, 6.6, 0, 0, 0, HUEFTE, { expr: 'smug' }); }, [0, 4.4, 24, 0, 4.4, 0, 46]);
TST('PANEL', 'panel', L => { MAIN.slice(0, 8).forEach((c, i) => steh(L, 'PANEL', c, (i % 4 - 1.5) * 3.6, i < 4 ? 0 : 6.6, i < 4 ? 0 : -1, .15, {})); }, [0, 6.5, 26, 0, 6.5, 0, 46]);
TST('PANEL', 'panel', L => { MAIN.slice(8, 16).forEach((c, i) => steh(L, 'PANEL', c, (i % 4 - 1.5) * 3.6, i < 4 ? 0 : 6.6, i < 4 ? 0 : -1, .15, {})); }, [0, 6.5, 26, 0, 6.5, 0, 46]);
TST('PANEL', 'panel', L => { PUB.slice(0, 8).forEach((c, i) => steh(L, 'PANEL', c, (i % 4 - 1.5) * 3.6, i < 4 ? 0 : 6.6, i < 4 ? 0 : -1, .15, {})); }, [0, 6.5, 26, 0, 6.5, 0, 46]);
TST('PANEL', 'panel', L => { show(DOEN, X.PANEL - 3, 9, 0, 0, 1.2); show(BUCH, X.PANEL + 3.5, 9, 0, 0, .5); BUCH.draw('a', c => T_(c, 'REGEL', 320, 150, 110, '#3a1a6a')); show(STIFT, X.PANEL - 5, 6, 0); show(GABEL, X.PANEL - 1.5, 6, 0); show(HELD, X.PANEL + 1.5, 6.4, 0); show(INSEL, X.PANEL + 5, 4, 0, .4); show(KAL, X.PANEL, 14, 0, 0, .5); show(FERN, X.PANEL + 5, 11, -1, 0, .6); ring('PANEL', 0, 0, 3, 4, CYA); }, [0, 7.5, 26, 0, 7.5, 0, 46]);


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
  DOM.position.copy(camera.position); DOM.u.t.value = T; for (const d of DOME) d.u.t.value = T; for (const d of RING) d.u.t.value = T;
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
window.DBG = { THREE, scene, camera, renderer, loadPelos, ponPelo, benno, X };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
