// VERGLEICH — «In dieser Stadt ist die linke Seite deutsch und die rechte Seite österreichisch.» Ciudad partida por un muro de cristal,
// Max (alemán criado en el lado austriaco) conoce a Jonas; la frontera se cierra; sala de cámaras; Versuch A, B… y C.
// Motor de SCHLUCK (cerveza) + recursos de realismo (HDRI, nubes de verdad, pelo 3D). Planos en src/p/*.js; armar.py → src/index.js.
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { nightSky } from './sets.js';
import { rimLight } from './roblox.js';
import { FONT, txt } from './props.js';
import { makeExtra } from './ecast.js';
import { lindenthal, sportplatz } from './nsets.js';
import { zelle, polizei } from './gsets.js';
import { taxi } from './gort.js';
import { sportsCar } from './pech.js';
import { mass, bottle, crate, deckel, fass, goldKrug, neckMeter, drawHUD, money, euro, nBier } from './bier.js';
import { biergarten, bierzelt, bueroLeer, regal, kloster, sudhaus, seeVilla, amtsstube, ministerium, gericht, altBrauerei, brauKeller, zimmerF, bankBuero, flood, sign, glowM, lights } from './bwelt.js';
import { makeFelix, makeHuber, makeResi, makeBrandl, makeKranzl, makeSchummler, makeMoench, makeBanker, makeBeamter, makeRichterin, makeTracht } from './bvolk.js';
import { grenzstadt, autobahn, kaffeehaus, stadion, kontrollraum, kartenraum, maxZimmer, updFlags, flagTex, flag, bunting, tonne, currywurst, redbull, manner, tasse, bmw, glowM as glowV, sign as signV, FLAGS } from './vwelt.js';
import { cap } from './props.js';
import { makeMaxK, makeJonas, makeKrause, makeGruber, makeWache } from './vvolk.js';
import { loadEnv, cloudLayer, ocultarEnAO, loadPelos, ponPelo, pbrMat } from '../recursos/recursos.js';
import { makeCop } from './gcast.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, bandada, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = 106.4, U = W / 720;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe6ff, .0008);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 5000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .01 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
// supermuestreo (?ss=1 por defecto: esta máquina va lenta; SMAA activo, sin desenfoque de profundidad)
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
if (HQ) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = +(QS.get('env') ?? .2); renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral']; }
const sky = nightSky(scene); sky.sky.material.depthWrite = !HQ; sky.clouds.forEach(c => c.visible = false); sky.moon.visible = false;
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .12; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
function sh(p0, s = 30) { const q = 2 * s / 2048 * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 900 }); c.updateProjectionMatrix(); sun.target.position.copy(p); sun.position.copy(p).add(V(-95, 105, 85)); rim.target.position.copy(p); rim.position.copy(p).add(V(70, 45, -100)); }
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
const _ol = outline; 
const M2U = 3.95;
// nubes de verdad y luz de HDRI (calle alemana de día, café por dentro, noche)
const NUBEN = await cloudLayer({ n: 36, y: 210, r: 760, size: [150, 300], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites);
const ENV = await loadEnv(renderer, ['german_town_street', 'comfy_cafe', 'blaubeuren_night', 'kloofendal_48d_partly_cloudy_puresky', 'small_empty_house']);
const ENVK = { day: ENV.german_town_street, cafe: ENV.comfy_cafe, night: ENV.blaubeuren_night, open: ENV.kloofendal_48d_partly_cloudy_puresky, room: ENV.small_empty_house };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
// Grenzstadt (x = 0): plaza z ∈ [-96, 72]; muro de cristal en x = 0; Schlagbaum en (-1.2, 28) (brazo hacia +z), Zollhaus (12, 24);
// lado DE x < 0: casas en x = -52 (fachadas -43), contenedores en (-30, -6) mirando +x, Currywurst (-32, 30) mirando +x;
// lado AT x > 0: casas en x = 52, terraza del café en x = 36, z ∈ [-40, -18]; pantallas gigantes en (±24, -46).
const GS = grenzstadt(scene, 0);
const BG = { g: new THREE.Group() }, RG = { SPOT: { intensity: 0 } }, GE = { GAV: new THREE.Group() };
const AUX = 1600, KHX = 2600, STX = 3600, KRX = 4600, MRX = 5600, MZX = 6600;
const AB = autobahn(scene, AUX), KH = kaffeehaus(scene, KHX), ST = stadion(scene, STX), KR = kontrollraum(scene, KRX), MR = kartenraum(scene, MRX), MZ = maxZimmer(scene, MZX);
const SETS = { GS: GS.g, AB: AB, KH: KH.g, ST: ST.g, KR: KR.g, MR: MR.g, MZ: MZ.g };
for (const k in SETS) outline(SETS[k], OS);
{ const cob = await pbrMat('cobblestone_square', 26); GS.g.children[1].material = cob; }
// ---------- reparto ----------
await loadPelos(['10644617308', '16878193624', '12401269941', '15394571184', '4829021752', '9602709944']);
const max = makeMaxK(scene), jonas = makeJonas(scene), krause = makeKrause(scene), gruber = makeGruber(scene);
const WA = [0, 1, 2, 3].map(i => makeWache(scene, i));
const pelo = (c, id, o = {}) => { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; };
pelo(max, '10644617308', { solid: 0x7a4a26, scale: 1.05 }); pelo(jonas, '16878193624', { solid: 0xe0b860 }); cap(jonas.head, 0xc8102e, 0xffffff); if (jonas.head.children.length) { const cp = jonas.head.children[jonas.head.children.length - 1]; cp.rotation.y = Math.PI; }
kitFace(max, 'hero'); kitFace(jonas, 'kid'); kitFace(krause, 'mustache'); kitFace(gruber, 'girl'); WA.forEach(c => kitFace(c, 'plain'));
const felix = max;
const EX = Array.from({ length: 22 }, (_, i) => makeExtra(scene, i + 40)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const TR = Array.from({ length: 20 }, (_, i) => makeTracht(scene, i)); TR.forEach((c, i) => kitFace(c, i % 2 ? 'girl' : ['plain', 'mustache', 'hero'][(i / 2 | 0) % 3]));
const CR = []; for (let i = 0; i < 22; i++) { if (TR[i]) CR.push(TR[i]); CR.push(EX[i]); }
const MAIN = [max, jonas, krause, gruber, ...WA];
const POOL = [...MAIN, ...EX, ...TR];
POOL.forEach(c => outline(c.root, OC));
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const METERS = new Map(); const meterOf = ch => { let m = METERS.get(ch); if (!m) { m = neckMeter(ch); METERS.set(ch, m); } m.visible = true; return m; };
const MUGS = new Map(); const mugOf = ch => { let m = MUGS.get(ch); if (!m) { m = P_(mass(scene)); MUGS.set(ch, m); } return m; };
const GK2 = P_(goldKrug(scene)); GK2.traverse(o => { if (o.isMesh) o.castShadow = true; });
const BW = P_(bottle(scene, 'WEIHENSTEPHANER')), BW2 = P_(bottle(scene, 'WEIHENSTEPHANER')), BP = P_(bottle(scene, 'PAULANER'));
// Apfelschorle: botella verde clara con etiqueta de manzana; lata de cerveza barata
const APF = P_(new THREE.Group()); { const gm = mat(0x9ad86a, { roughness: .08, transparent: true, opacity: .8 }); cyl(.38, .38, 1.6, gm, 20, APF, 0, .8, 0); cyl(.14, .38, .5, gm, 20, APF, 0, 1.85, 0); cyl(.14, .14, .5, gm, 14, APF, 0, 2.3, 0); cyl(.16, .16, .1, mat(0x2a8a2a), 14, APF, 0, 2.6, 0);
  const lab = textPlane(.9, .8, 180, 160, (c, w, h) => { c.fillStyle = '#fff8e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(w / 2, 62, 34, 0, 7); c.fill(); c.fillStyle = '#3a8a2a'; c.fillRect(w / 2 - 3, 20, 6, 16); c.fillStyle = '#2a6a1a'; c.font = `700 26px ${FONT}`; c.textAlign = 'center'; c.fillText('APFEL-', w / 2, 122); c.fillText('SCHORLE', w / 2, 148); }); lab.position.set(0, .85, .39); APF.add(lab); }
const CANB = P_(new THREE.Group()); { cyl(.42, .42, 1.3, mat(0xb8bcc4, { metalness: .9, roughness: .3 }), 20, CANB, 0, .65, 0); const lab = textPlane(.8, .7, 160, 140, (c, w, h) => { c.fillStyle = '#c8c8c0'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a6a6a'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('BILLIG', w / 2, 60); c.fillText('BIER', w / 2, 100); }); lab.position.set(0, .65, .43); CANB.add(lab); }
const DECK = P_(deckel(scene, { s: 1.6, text: 'PROST!' })), DECK2 = P_(deckel(scene, { s: 1.6, text: 'PROST!', col: '#c8202a' }));
const KRUG = Array.from({ length: 12 }, () => P_(mass(scene)));   // jarras sueltas (mesas, torres, bandejas)
const FASS = Array.from({ length: 4 }, () => P_(fass(scene, { s: .8, open: true })));
const PADDLE = Array.from({ length: 4 }, () => { const g = P_(new THREE.Group()); scene.add(g); cyl(.1, .1, 5, mat(0x8a5a32), 6, g, 0, 0, 0); box(.9, 1.4, .12, mat(0x8a5a32), .05, g, 0, -2.6, 0); return g; });
const CAR1 = P_(taxi(scene)), POL = P_(polizei(scene));
// pizarra de la regla en la plaza (pantalla grande con marco de madera y tejadillo)
const TAFEL = new THREE.Group(); scene.add(TAFEL); { const wd = mat(0x6a4224, { roughness: .7 }); for (const s of [-1, 1]) cyl(.5, .6, 22, wd, 10, TAFEL, s * 11, 11, 0); box(24, 14, 1, wd, .2, TAFEL, 0, 15, 0); const rf = box(26, .8, 3, mat(0x8a2a2a), .1, TAFEL, 0, 22.6, 0); }
const TCV = document.createElement('canvas'); TCV.width = 1024; TCV.height = 576; const TTX = new THREE.CanvasTexture(TCV); TTX.colorSpace = THREE.SRGBColorSpace; { const s = new THREE.Mesh(new THREE.PlaneGeometry(22, 12.4), new THREE.MeshBasicMaterial({ map: TTX, toneMapped: false })); s.position.set(0, 15, .55); TAFEL.add(s); }
TAFEL.userData.draw = fn => { const c = TCV.getContext('2d'); c.clearRect(0, 0, 1024, 576); fn(c, 1024, 576); TTX.needsUpdate = true; }; TAFEL.visible = false;
// placa de la leyenda en el Maibaum
const PLAQ = new THREE.Group(); scene.add(PLAQ); { const p = textPlane(9, 6.2, 450, 310, (c, w, h) => { c.fillStyle = '#5a3418'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8a020'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffd860'; c.font = `700 56px ${FONT}`; c.fillText('LEGENDE', w / 2, 62);
  c.fillStyle = '#ffffff'; c.font = `700 36px ${FONT}`; c.fillText('WER 500 BIER', w / 2, 132); c.fillText('SCHAFFT, WIRD', w / 2, 178); c.fillStyle = '#ffd860'; c.font = `700 46px ${FONT}`; c.fillText('TRILLIONÄR', w / 2, 232); c.fillStyle = '#d8b090'; c.font = `700 24px ${FONT}`; c.fillText('REKORD: —', w / 2, 278); }); p.position.z = .32; PLAQ.add(p); box(9.6, 6.8, .5, mat(0x3a2412), .1, PLAQ, 0, 0, 0); }
PLAQ.position.set(18, 9, -12.9); PLAQ.visible = false;
// torre de 500 jarras (instanciada) para la leyenda
const TOWER = new THREE.Group(); scene.add(TOWER); { const n = 500; const geoB = new THREE.CylinderGeometry(.46, .44, 1.1, 14); const geoF = new THREE.CylinderGeometry(.48, .48, .3, 14);
  const IB = new THREE.InstancedMesh(geoB, mat(0xf6a81c, { roughness: .15, emissive: 0x6a3800, emissiveIntensity: .35 }), n), IF = new THREE.InstancedMesh(geoF, mat(0xfffbf0, { roughness: .9 }), n); const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const lv = Math.floor(i / 6), a = (i % 6) / 6 * 6.283 + lv * .5; o.position.set(Math.cos(a) * 1.2, lv * 1.45 + .55, Math.sin(a) * 1.2); o.rotation.set(0, a, 0); o.updateMatrix(); IB.setMatrixAt(i, o.matrix); o.position.y += .7; o.updateMatrix(); IF.setMatrixAt(i, o.matrix); }
  IB.castShadow = IF.castShadow = true; TOWER.add(IB, IF); TOWER.userData = { IB, IF, n }; } P_(TOWER);
// montaña de oro (monedas instanciadas) con corona
const GOLDM = new THREE.Group(); scene.add(GOLDM); { const n = 900; const IC = new THREE.InstancedMesh(new THREE.CylinderGeometry(.7, .7, .16, 16), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: .95, roughness: .22, emissive: 0x6a4a00, emissiveIntensity: .35 }), n); const o = new THREE.Object3D(); const r = RNG(4);
  for (let i = 0; i < n; i++) { const rr = Math.sqrt(r()) * 14, a = r() * 6.283, y = Math.max(0, (1 - rr / 14) * 11 + (r() - .5) * .6); o.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); o.rotation.set((r() - .5) * 1.2, r() * 6, (r() - .5) * 1.2); o.updateMatrix(); IC.setMatrixAt(i, o.matrix); } IC.castShadow = true; IC.receiveShadow = true; GOLDM.add(IC);
  for (let k = 0; k < 6; k++) { const b = box(2.6, .9, 1.2, new THREE.MeshStandardMaterial({ color: 0xffc830, metalness: .95, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .3 }), .1, GOLDM, Math.cos(k) * 9, 3.5 - (k % 3), Math.sin(k * 1.3) * 9); b.rotation.y = k; } } P_(GOLDM);
// billetes (20, 50, 100, 500) y monedas
const BILLT = {}; for (const [d, col] of [[20, '#3a7ad8'], [50, '#f08a2a'], [100, '#3aa85a'], [500, '#8a4ad8']]) BILLT[d] = canvasTex(256, 128, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = col; c.beginPath(); c.arc(w * .7, h / 2, 40, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.font = `700 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(d), w * .3, h / 2 + 4); c.font = `700 40px ${FONT}`; c.fillText('€', w * .7, h / 2 + 3); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.strokeRect(4, 4, w - 8, h - 8); });
const BILL = Array.from({ length: 110 }, (_, i) => { const d = [20, 50, 100, 500][i % 4]; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: BILLT[d], side: THREE.DoubleSide, roughness: .7 })); m.castShadow = true; scene.add(m); m.userData.d = d; return P_(m); });
const COIN = Array.from({ length: 30 }, () => { const m = cyl(.5, .5, .12, mat(0xffd23f, { metalness: .9, roughness: .2, emissive: 0x6a4a00, emissiveIntensity: .3 }), 18, scene); m.rotation.x = Math.PI / 2; return P_(m); });
// teléfono con pantalla dibujable
const PHONE = P_(new THREE.Group()); scene.add(PHONE); { box(1.1, 2.1, .16, mat(0x1a1a22, { metalness: .6, roughness: .3 }), .12, PHONE, 0, 0, 0); }
const PCV = document.createElement('canvas'); PCV.width = 300; PCV.height = 560; const PTX = new THREE.CanvasTexture(PCV); PTX.colorSpace = THREE.SRGBColorSpace; { const s = new THREE.Mesh(new THREE.PlaneGeometry(.98, 1.9), new THREE.MeshBasicMaterial({ map: PTX, toneMapped: false })); s.position.z = .085; PHONE.add(s); }
PHONE.userData.draw = fn => { const c = PCV.getContext('2d'); c.fillStyle = '#0e1420'; c.fillRect(0, 0, 300, 560); fn(c, 300, 560); PTX.needsUpdate = true; };
// carteles dinámicos (canvas)
function dynSign(w, h, pw, ph) { const g = P_(new THREE.Group()); scene.add(g); const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6, transparent: true })); g.add(m); let key = null;
  g.userData.draw = (k, fn) => { if (k === key) return; key = k; const c = cv.getContext('2d'); c.clearRect(0, 0, pw, ph); fn(c, pw, ph); t.needsUpdate = true; }; return g; }
const DS1 = dynSign(10, 6, 500, 300), DS2 = dynSign(10, 6, 500, 300), DS3 = dynSign(14, 3, 700, 150);
// cartera vacía con polilla
const WALLET = P_(new THREE.Group()); scene.add(WALLET); { const l = mat(0x6a3a1a, { roughness: .6 }); const a = box(2.2, .14, 1.6, l, .06, WALLET, -1.1, 0, 0); const b = box(2.2, .14, 1.6, l, .06, WALLET, 1.1, .3, 0); b.rotation.z = -.3; box(2, .02, 1.4, mat(0x2a1a10), 0, WALLET, -1.1, .08, 0); }
const MOTH = P_(new THREE.Group()); scene.add(MOTH); { const wm = mat(0xc8c0b0, { roughness: 1, side: THREE.DoubleSide }); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(.4, 8), wm); w.position.x = s * .35; w.name = 'w' + s; MOTH.add(w); } box(.12, .12, .5, mat(0x6a6050), .05, MOTH, 0, 0, 0); }
// balanza (Euro contra Bierdeckel)
const WAAGE = P_(new THREE.Group()); scene.add(WAAGE); { const gm = mat(0xd8a020, { metalness: .9, roughness: .25 }); cyl(1.4, 1.8, .6, gm, 20, WAAGE, 0, .3, 0); cyl(.25, .25, 8, gm, 10, WAAGE, 0, 4.3, 0); const beam = new THREE.Group(); beam.position.y = 8.3; WAAGE.add(beam); box(12, .3, .3, gm, .05, beam, 0, 0, 0);
  for (const s of [-1, 1]) { const pan = new THREE.Group(); pan.position.x = s * 5.6; beam.add(pan); for (let k = 0; k < 3; k++) { const a = k / 3 * 6.283; const ch = cyl(.04, .04, 3.4, gm, 4, pan, Math.cos(a) * .9, -1.7, Math.sin(a) * .9); ch.rotation.set(Math.sin(a) * .25, 0, -Math.cos(a) * .25); } cyl(1.8, 1.4, .3, gm, 20, pan, 0, -3.4, 0); pan.name = 'pan' + s; }
  WAAGE.userData = { beam, set(a) { beam.rotation.z = a; beam.children.forEach(p => { if (p.name) p.rotation.z = -a; }); } }; }
// espuma suelta (rebose, chorro de la fuente) y gotas de hipo
const FOAMP = Array.from({ length: 40 }, () => P_(sphere(1, mat(0xfffbf0, { roughness: .9, emissive: 0x302a20, emissiveIntensity: .2 }), scene, 0, 0, 0, 10, 8)));
const FLOOD = flood(scene); FLOOD.visible = false;
const CONF = Array.from({ length: 70 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x3a7ad8, 0xff4a8a, 0x8ad84a][i % 5], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 16 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const HALO = P_(new THREE.Mesh(new THREE.TorusGeometry(1.2, .12, 10, 32), glowM(0xffe08a, 2.4))); HALO.rotation.x = Math.PI / 2; scene.add(HALO);
const CUFFS = P_(new THREE.Group()); scene.add(CUFFS); for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 8, 18), mat(0xd8dce4, { metalness: .9, roughness: .2 })); r.position.x = s * .45; CUFFS.add(r); } box(.5, .06, .06, mat(0xd8dce4, { metalness: .9 }), 0, CUFFS, 0, 0, 0);
const KEYS = P_(new THREE.Group()); scene.add(KEYS); { const r = new THREE.Mesh(new THREE.TorusGeometry(.3, .06, 6, 16), mat(0xd8a020, { metalness: .9 })); KEYS.add(r); for (let k = 0; k < 2; k++) { const b = box(.14, .9, .06, mat(0xd8a020, { metalness: .9 }), .02, KEYS, -.2 + k * .4, -.6, 0); b.rotation.z = (k - .5) * .5; } }
const FLASH = P_(new THREE.Group()); scene.add(FLASH); { cyl(.22, .26, 1.4, mat(0x2a2a30, { metalness: .6 }), 12, FLASH, 0, 0, 0); const lens = cyl(.3, .3, .1, glowM(0xfff4c0, 3), 14, FLASH, 0, .75, 0); }
const FLASHL = new THREE.SpotLight(0xfff0c8, 0, 70, .38, .5, 1.2); scene.add(FLASHL, FLASHL.target);

const GAVEL = GE.GAV; const SBAN = new THREE.Group();
// ---------- ambiente ----------
const AIR = aire(scene, 300); const BIRDS = bandada(scene, 9);
function setSky(top, mid, hor) { const u = sky.sky.material.uniforms; u.top.value.setRGB(...top); u.mid.value.setRGB(...mid); u.hor.value.setRGB(...hor); }
let MODE = 'day', BIRDSON = 1;
function day() { MODE = 'day'; NUBEN.group.visible = true; renderer.toneMappingExposure = .98; setSky([.16, .44, .96], [.45, .72, 1], [.86, .94, 1]); sky.moon.visible = false; sky.sky.material.uniforms.cloud.value = 1; sky.sky.material.uniforms.starK.value = 0; hemi.intensity = 1.0; hemi.color.setRGB(.82, .9, 1); hemi.groundColor.setRGB(.6, .55, .42); sun.intensity = 3.0; sun.color.setRGB(1, .9, .76); rim.intensity = 1.9; rim.color.setRGB(1, .93, .82);
  scene.fog.color.setRGB(.82, .9, 1); scene.fog.density = .0006; bloom.strength = .16; bloom.threshold = .9; FILL.intensity = 0; }
function dusk() { day(); sun.color.setRGB(1, .66, .42); sun.intensity = 2.3; setSky([.14, .18, .52], [.74, .42, .56], [1, .6, .34]); hemi.color.setRGB(.9, .74, .8); scene.fog.color.setRGB(.9, .66, .6); rim.color.setRGB(1, .6, .4); }
function night(fill = 40) { MODE = 'night'; NUBEN.group.visible = false; renderer.toneMappingExposure = 1.05; setSky([.04, .05, .2], [.12, .12, .38], [.3, .22, .48]); sky.sky.material.uniforms.cloud.value = 0; sky.sky.material.uniforms.starK.value = 1; sky.moon.visible = true; sky.moon.position.set(-500, 700, -1200); hemi.intensity = 1.1; hemi.color.setRGB(.7, .74, 1); hemi.groundColor.setRGB(.3, .28, .4); sun.intensity = 1.1; sun.color.setRGB(.78, .78, 1); rim.intensity = 1.8;
  scene.fog.color.setRGB(.12, .12, .3); scene.fog.density = .0009; bloom.strength = .32; bloom.threshold = .82; FILL.intensity = fill; BIRDSON = 0; }
function inside(h = 1.0, fill = 50) { MODE = 'in'; NUBEN.group.visible = false; renderer.toneMappingExposure = .95; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .6; bloom.strength = .22; bloom.threshold = .86; scene.fog.density = .0002; FILL.intensity = fill; BIRDSON = 0; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const k in SETS) SETS[k].visible = false; for (const m of METERS.values()) m.visible = false; FLOOD.visible = false; BG.g.visible = false; TAFEL.visible = false; PLAQ.visible = false; HUD = null; FX2D.length = 0; FACES.length = 0; FLASHL.intensity = 0; RG.SPOT.intensity = 0;
  FILL.color.setRGB(1, .96, .91); sun.color.setRGB(1, .95, .86); grade.uniforms.vig.value = .4; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = 1.2; grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; BIRDSON = 1; SHAKE = 0; DOF = 1; day(); }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
function cm(a, b, k, e = easeInOut) { const q = e(clamp(k)), L = i => lerp(a[i], b[i], q); cam([L(0), L(1), L(2)], [L(3), L(4), L(5)], lerp(a[6] ?? 50, b[6] ?? 50, q)); }
// órbita: cámara a distancia d del centro c, ángulo yaw (0 = desde +z), pitch (arriba +); el centro queda al ~42 % de la altura
function orbit(c, d, yaw = 0, pitch = .15, fov = 44) { const t = Math.tan(fov * Math.PI / 360) * d * .16; cam([c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d], [c.x, c.y - t, c.z], fov); }
const orb = (k, c0, c1, a, b, e = easeInOut) => { const q = e(clamp(k)); orbit(c0.clone().lerp(c1 ?? c0, q), lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q), lerp(a[3] ?? 44, b[3] ?? 44, q)); };
const hp = ch => { ch.root.updateMatrixWorld(true); return ch.head.getWorldPosition(V(0, 0, 0)); };
const wpos = o => { o.updateMatrixWorld(true); return o.getWorldPosition(V(0, 0, 0)); };
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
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
const faceTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1; for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1; SWEAT[i].visible = true; SWEAT[i].position.copy(h).add(V((i ? -.55 : .55) * s, (1.3 - k * .9) * s, .5 * s)); SWEAT[i].scale.set(s, 1.4 * s, s); } };
// lágrimas: caen por las mejillas en la dirección a la que mira
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function confetti(c, T0, T, n = 60, spread = 1) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 3 + 9), t = T - T0; if (t < 0) return; f.visible = true; const a = r() * 6.283, v = (3 + r() * 6) * spread; f.position.set(c.x + Math.cos(a) * v * Math.min(t, .4) * 2.4, c.y + 6 + v * Math.min(t, .3) * 2.4 - t * t * 2.5, c.z + Math.sin(a) * v * Math.min(t, .4) * 2.4); f.rotation.set(T * 6 + i, T * 4 + i, 0); }); }
function confRain(c, T, n = 60, sx = 20, sz = 20, h = 16) { CONF.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 13 + 7); f.visible = true; const y = h - ((T * (3 + r() * 2) + r() * h) % h); f.position.set(c.x + (r() - .5) * sx + Math.sin(T * 2 + i) * .5, c.y + y, c.z + (r() - .5) * sz); f.rotation.set(T * 3 + i, T * 5 + i, 0); }); }
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
const arc = (a, b, h, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k));
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
// sentado en un asiento a la altura seat
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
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
  else if (['drink', 'prost', 'sitdrink', 'sitprost', 'sithold'].includes(m)) crowdDrink(c, x, z, L, i, o, m);
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
// plano medio/entero de un personaje: cámara delante (yaw relativo a su ry), centro a la altura del pecho
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const _hb = new THREE.Box3(); function heightTo(ch, m) { ch.root.updateMatrixWorld(true); _hb.makeEmpty(); ch.root.traverseVisible(o => { if (o.isMesh && o !== ch.blob) _hb.expandByObject(o, false); }); const t = _hb.max.y - ch.root.position.y; ch.root.scale.multiplyScalar(m * M2U / t); return ch; }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
function town(L, o = {}) { use('GS'); GS.SB.userData.arm.rotation.x = 0; GS.VI.visible = !o.noVI; GS.BUNT.forEach(b => b.visible = !(o.noBunt && b.userData.z > -40 && b.userData.z < -5)); if (!o.noScreens) GS.SCR.forEach((q, i) => { drawFlagScreen2(q.cv.getContext('2d'), 800, 450, i); q.tx.needsUpdate = true; }); setEnv(o.night ? 'night' : 'day', o.night ? .3 : .45); if (o.night) { night(30); renderer.toneMappingExposure = .9; TINT = 'rgba(10,16,60,.16)'; } else if (o.dusk) dusk(); else if (o.morning) { day(); sun.color.setRGB(1, .82, .62); setSky([.2, .42, .9], [.62, .74, 1], [1, .86, .7]); } else day(); }
function autobahnS(L) { use('AB'); setEnv('open', .45); day(); }
function cafeS(L) { use('KH'); setEnv('cafe', .5); inside(.9, 40); FILL.color.setRGB(1, .9, .74); }
function stadionS(L) { use('ST'); setEnv('open', .45); dusk(); sun.intensity = 2.6; }
function kontrollS(L, alarm = 0) { use('KR'); setEnv('room', .25); inside(.55, 26); FILL.color.setRGB(.7, .8, 1); renderer.toneMappingExposure = .9; KR.red.forEach(r => r.material.emissiveIntensity = alarm ? (Math.sin(L.T * 12) > 0 ? 4 : .3) : .2); if (alarm) TINT = `rgba(120,0,0,${(.12 + .08 * Math.sin(L.T * 12)).toFixed(3)})`; }
function kartenS(L, alarm = 0) { use('MR'); setEnv('room', .2); inside(.5, 22); FILL.color.setRGB(.6, .8, 1); renderer.toneMappingExposure = .9; MR.SPK.forEach(s => s.led.material.emissiveIntensity = alarm ? (Math.sin(L.T * 10) > 0 ? 4 : .3) : .2); if (alarm) TINT = `rgba(140,0,0,${(.14 + .1 * Math.sin(L.T * 10)).toFixed(3)})`; }
function zimmerS(L, o = {}) { use('MZ'); setEnv('room', .4); inside(.95, 36); }
// ---------- beber ----------
// poses del brazo derecho (ajustadas con lab/fit.js: el borde de la jarra toca la boca, la mano no entra en la cabeza)
const HOLD = { aRx: .35, aRz: .42, aRe: 1.22 }, HOLDY = .5, CHUG = { aRx: 2.83, aRz: -.323, aRe: .414 }, CHUGY = -.581, SIPP = { aRx: 2.3, aRz: -.38, aRe: .407 }, SIPY = -.362, PRO = { aRx: 2.6, aRz: .25, aRe: .35 };
function holdMug(ch, kind = 'mass') { if (kind === 'none') return null; if (kind === 'gold') { attach(GK2, ch.aR.hand, [-.86, -.2, -.66], [PI / 2, 0, 0], .78); return GK2; } const m = mugOf(ch); attach(m, ch.aR.hand, [-.84, -.2, -.72], [PI / 2, 0, 0], 1); return m; }
// un trago: sube la jarra (up), bebe (dur) con la cabeza hacia atrás, la baja (dn) y queda satisfecho
function drink(ch, L, t0, dur, o = {}) { const lt = L.T - t0, up = o.up ?? .3, dn = o.dn ?? .3; let k = 0, ph = 'pre';
  if (lt < 0) ph = 'pre'; else if (lt < up) { k = easeInOut(lt / up); ph = 'up'; } else if (lt < up + dur) { k = 1; ph = 'drink'; } else if (lt < up + dur + dn) { k = 1 - easeInOut((lt - up - dur) / dn); ph = 'down'; } else ph = 'after';
  const A = o.sip ? SIPP : CHUG, AY = o.sip ? SIPY : CHUGY, hx = o.sip ? -.22 : -.42; const bob = ph === 'drink' ? Math.sin(L.T * 10 + ch.seed) * .025 : 0; const b = o.pose || {};
  const pose = { ...b, aRx: lerp(HOLD.aRx, A.aRx, k) + bob, aRz: lerp(HOLD.aRz, A.aRz, k), aRe: lerp(HOLD.aRe, A.aRe, k), headX: (b.headX || 0) + hx * k + bob, lean: (b.lean || 0) - .06 * k };
  actuar(ch, 0, [[0, pose]], { T: L.T, weight: !o.sit }); ch.aR.sh.rotation.y = lerp(HOLDY, AY, k);
  const m = holdMug(ch, o.kind); const l0 = o.l0 ?? 1, l1 = o.l1 ?? .12;
  if (m && m.userData.level) m.userData.level(ph === 'pre' || ph === 'up' ? l0 : ph === 'drink' ? lerp(l0, l1, clamp((lt - up) / dur)) : l1, L.T);
  if (o.meter) meterOf(ch);
  const ex = o.expr || 'neutral'; if (ph === 'drink') cara(ch, L.T, { expr: ex, eyes: o.eyesD || 'closed', mouth: 'o' }); else if (ph === 'after' || (ph === 'down' && k < .5)) cara(ch, L.T, { expr: o.after || 'joy', mouth: o.afterMouth || 'open_smile' }); else cara(ch, L.T, { expr: ex, mouth: o.mouth });
  if (!o.bg) FACES.push(ch); return { ph, k, lt, up, dur, dn, end: up + dur }; }
// bebe en bucle (gente de fondo), desfasado por personaje
function drinkLoop(ch, L, i = 0, o = {}) { const per = o.per ?? 3.4, d = o.d ?? (1 + (i % 3) * .3), off = (i * 1.37) % per; const t0 = Math.floor((L.T + off) / per) * per - off; return drink(ch, L, t0, d, { bg: true, l0: .95, l1: .35, up: .3, dn: .3, expr: 'happy', ...o }); }
// jarra en alto (brindis) o sujeta (k = 0)
function prost(ch, L, k = 1, o = {}) { const b = o.pose || {}; const pose = { ...b, aRx: lerp(HOLD.aRx, PRO.aRx, k), aRz: lerp(HOLD.aRz, PRO.aRz, k), aRe: lerp(HOLD.aRe, PRO.aRe, k) }; actuar(ch, 0, [[0, pose]], { T: L.T, weight: !o.sit }); ch.aR.sh.rotation.y = lerp(HOLDY, 0, k);
  const m = holdMug(ch, o.kind); if (m) { m.rotation.x = PI - (pose.aRx + pose.aRe); if (m.userData.level) m.userData.level(o.level ?? .9, L.T); } if (o.meter) meterOf(ch); return m; }
const holdOnly = (ch, L, o = {}) => prost(ch, L, 0, o);
// modos extra de la multitud (crowdAt): drink, prost, sitdrink, sitprost, sithold
function crowdDrink(c, x, z, L, i, o, m) { const T = L.T + i * .37; const seat = o.seat ?? 2.7;
  if (m === 'drink') drinkLoop(c, L, i, { meter: o.meter });
  else if (m === 'prost') { const j = Math.abs(Math.sin(L.T * 6 + i)); prost(c, L, .75 + j * .25, { pose: { aLx: .4 + j * .3, aLz: .3, aLe: .4, crouch: j * .05 }, meter: o.meter }); laughF(c, T); }
  else { c.root.position.y = sitY(c, seat); c.blob.visible = false; const sp = sitPose({ aLx: .5, aLe: 1.2, aLz: -.1 });
    if (m === 'sitdrink') drinkLoop(c, L, i, { sit: true, pose: sp, meter: o.meter });
    else if (m === 'sitprost') { const j = Math.abs(Math.sin(L.T * 6 + i)); prost(c, L, .7 + j * .3, { sit: true, pose: { ...sp, aLx: 2.4, aLz: .4 + j * .2, aLe: .3 } }); laughF(c, T); }
    else { holdOnly(c, L, { sit: true, pose: { ...sp, headY: Math.sin(L.T * .9 + i) * .3 } }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 7 + i) > .3 ? 'talk' : 'smile' }); } } }
// gente sentada en las mesas del Biergarten: mesa t (0..5) lado s (-1 delante, +1 detrás), n personas
function tableFolk(L, t, s, n, mode = 'sitdrink', from = 0, o = {}) { const T_ = [[-14, 2], [14, 2], [-14, 15], [14, 15], [-14, 28], [14, 28]][t]; const cx = T_[0], cz = T_[1] + 22;
  POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(from, from + n); list.forEach((c, i) => { const x = cx - (n - 1) * 1.6 + i * 3.2 + (o.dx || 0); const z = cz + s * 2.3; put(c, x, 0, z, s < 0 ? 0 : PI); crowdDrink(c, x, z, L, i + t * 3, o, typeof mode === 'function' ? mode(i) : mode); }); }); }
// jarras sobre las mesas (llenas o vacías)
function tableMugs(t, n = 4, lvl = .9) { const T_ = [[-14, 2], [14, 2], [-14, 15], [14, 15], [-14, 28], [14, 28]][t]; for (let i = 0; i < n; i++) { const m = KRUG[(t * 2 + i) % KRUG.length]; if (m.visible) continue; show(m, T_[0] - 4 + i * 2.7, 4.15, T_[1] + 22 + (i % 2 ? .6 : -.6), i, 1); m.userData.level(lvl, 0); } }
// ---------- dinero ----------
const FACES = [];
const faceDir = ch => V(Math.sin(ch.root.rotation.y), 0, Math.cos(ch.root.rotation.y));
function billRain(c, T, n = 60, sx = 16, sz = 10, h = 16, clear = 4) { BILL.forEach((f, i) => { if (i >= n) return; const r = RNG(i * 17 + 5); f.visible = true; const y = h - ((T * (2.2 + r() * 1.6) + r() * h) % h); f.position.set(c.x + (r() - .5) * sx + Math.sin(T * 2.4 + i) * .8, c.y + y, c.z + (r() - .5) * sz); f.rotation.set(Math.sin(T * 3 + i) * .9, T * 2 + i, Math.cos(T * 2.6 + i) * .6);
  const cx = camera.position.x - c.x, cz = camera.position.z - c.z, L2 = Math.hypot(cx, cz) || 1, px = f.position.x - c.x, pz = f.position.z - c.z, along = (px * cx + pz * cz) / L2, perp = (px * -cz + pz * cx) / L2; if (along > 0 && Math.abs(perp) < clear) { const sg = perp < 0 ? -1 : 1; f.position.x += (-cz / L2) * sg * (clear - Math.abs(perp)); f.position.z += (cx / L2) * sg * (clear - Math.abs(perp)); } }); }
// lluvia que empieza en T0 (cae desde arriba, no aparece de golpe)
function billFall(c, T0, T, n = 40, sx = 14, sz = 8, h = 14, from = 0) { BILL.forEach((f, i) => { if (i < from || i >= from + n) return; const r = RNG(i * 23 + 7), t = T - T0 - r() * .5; if (t < 0) return; f.visible = true; const y = Math.max(.05, h + r() * 6 - t * (5 + r() * 3)); f.position.set(c.x + (r() - .5) * sx + Math.sin(t * 3 + i) * .7, c.y + y, c.z + (r() - .5) * sz); if (y > .06) f.rotation.set(Math.sin(t * 4 + i) * .8, t * 2 + i, Math.cos(t * 3 + i) * .6); else f.rotation.set(-PI / 2, i, 0); }); }
function billBurst(c, T0, T, n = 24, sp = 1, from = 60) { const ca = Math.atan2(camera.position.z - c.z, camera.position.x - c.x); BILL.forEach((f, i) => { if (i < from || i >= from + n) return; const r = RNG(i * 29 + 11), t = T - T0; if (t < 0) return; f.visible = true; const a = ca + PI * .5 + r() * PI, v = (2.5 + r() * 3) * sp; f.position.set(c.x + Math.cos(a) * v * t, c.y + (6 + r() * 3) * t - 5 * t * t, c.z + Math.sin(a) * v * t); f.rotation.set(T * 5 + i, T * 3 + i, 0); }); }
// billetes que caen sobre alguien y el primero acaba en su mano libre (izquierda)
function billDrop(ch, T0, T, n = 1, spread = 1.4, from = 90) { const h = hp(ch); BILL.forEach((f, i) => { if (i < from || i >= from + n) return; const j = i - from, r = RNG(i * 41), t = T - T0 - j * .08; if (t < 0) return; f.visible = true;
  const y0 = h.y + 5 + r() * 2, yEnd = j === 0 ? h.y - 2.6 : .05, y = Math.max(yEnd, y0 - t * (9 + r() * 2) * Math.max(.35, 1 - t * .8)); const sway = Math.sin(t * 5 + j) * (y > yEnd + .01 ? .7 : 0);
  const fd = faceDir(ch); f.position.set(h.x + (j ? (r() - .5) * 2 * spread : fd.x * 1.6) + sway, y, h.z + (j ? (r() - .5) * 2 * spread : fd.z * 1.6));
  if (y > yEnd + .01) f.rotation.set(Math.sin(t * 4 + j) * .7, t * 1.5 + j, Math.cos(t * 3 + j) * .5); else if (j === 0) { f.lookAt(camera.position); } else f.rotation.set(-PI / 2, j, 0); }); }
const cashPop = (ch, text, k, kind = 'green', sc = 1, dy = 2.8) => badge3(kind, text, hp(ch).add(V(0, dy * (ch.spec.scale || 1), 0)), k, sc);
function coins(c, T0, T, n = 20) { COIN.forEach((m, i) => { if (i >= n) return; const r = RNG(i * 5 + 1), t = T - T0; if (t < 0) return; m.visible = true; m.position.set(c.x + (r() - .5) * 6, c.y + 7 - ((t * (6 + r() * 4) + r() * 7) % 9), c.z + (r() - .5) * 4); m.rotation.set(PI / 2, T * 6 + i, 0); }); }
const setHUD = (n, col, a = 1) => { n = Math.floor(n + 1e-6); HUD = { n: nBier(n) + ' Bier', e: euro(money(n)), col: col || '#7aff9a', a }; };
// nada tapa la cara de un protagonista: billetes y espuma delante de la cara se apartan
function clearFaces() { if (!FACES.length) return; camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  const F = FACES.filter(c => c.root.visible).map(c => { const h = hp(c).add(V(0, .65 * (c.spec.scale || 1), 0)); const p = h.clone().project(camera); const d = camera.position.distanceTo(h); const r = 1.25 * (c.spec.scale || 1) / (d * Math.tan(camera.fov * PI / 360)); return { p, d, r }; });
  for (const b of [...BILL, ...FOAMP]) { if (!b.visible) continue; const q = b.position.clone().project(camera); const dc = camera.position.distanceTo(b.position); for (const f of F) { if (dc > f.d + .5) continue; if (Math.hypot((q.x - f.p.x) * W / H, q.y - f.p.y) < f.r * 1.15) { b.visible = false; break; } } } }
// ---------- hipo, espuma, fuente ----------
// burbuja de cómic «HICKS!» junto a la cabeza
function hicks(ch, k, sc = 1, side = 1) { if (k <= 0) return; FX2D.push(c => { const [x, y, z] = proj(hp(ch).add(V(0, 1.6 * (ch.spec.scale || 1), 0))); if (z >= 1) return; const s = spring(clamp(k) * 1.4) * sc * U; c.save(); c.translate(clamp(x + side * 150 * U, 160, W - 160), clamp(y - 60, 140, H * .62)); c.scale(s, s); c.rotate(side * -.12);
  c.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, rr = i % 2 ? 96 : 130; c.lineTo(Math.cos(a) * rr * 1.25, Math.sin(a) * rr * .8); } c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.lineWidth = 9; c.strokeStyle = '#1a1a1a'; c.stroke();
  c.font = `700 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 14; c.strokeStyle = '#1a1a1a'; c.strokeText('HICKS!', 0, 4); c.fillStyle = '#ff3a3a'; c.fillText('HICKS!', 0, 4); c.restore(); }); }
// sacudida del hipo: hombros arriba, cabeza atrás, pequeño salto, en los instantes ts (tiempos absolutos)
function hipPose(T, ts) { let j = 0; for (const t of ts) { const d = T - t; if (d >= 0 && d < .35) j = Math.max(j, Math.sin(d / .35 * PI)); } return j; }
// espuma que rebosa y cae alrededor de c (radio r)
function foamOver(c, T, n = 24, r = 1, h = 2) { FOAMP.forEach((s, i) => { if (i >= n) return; const rr = RNG(i * 13 + 3), t = (T * (.5 + rr() * .5) + rr()) % 1, a = rr() * 6.283; s.visible = true; s.position.set(c.x + Math.cos(a) * r * (1 + t * .6), c.y + h * (1 - t * t) + t * .3, c.z + Math.sin(a) * r * (1 + t * .6)); s.scale.setScalar((.25 + rr() * .3) * (1 - t * .4) * r); }); }
// chorro de cerveza de la fuente: bolas de espuma y cerveza en parábolas
function jet(c, T, n = 36, h = 14, spread = 5) { FOAMP.forEach((s, i) => { if (i >= n) return; const rr = RNG(i * 7 + 1), t = (T * .9 + rr()) % 1, a = rr() * 6.283; s.visible = true; s.position.set(c.x + Math.cos(a) * spread * t, c.y + h * 4 * t * (1 - t) + 2, c.z + Math.sin(a) * spread * t); s.scale.setScalar(.5 + rr() * .6); }); }
// polvo de luz en un haz (sótano)
function beam(L, c, T) { DUST.forEach((d, i) => { const r = RNG(i * 9 + 2); d.visible = true; d.position.set(c.x + (r() - .5) * 3 + Math.sin(T * .4 + i) * .3, c.y + ((T * .15 + r()) % 1) * 10, c.z + (r() - .5) * 3); d.scale.setScalar(.06 + r() * .06); d.material.opacity = .6; }); }
// pantallas
function drawBankApp(c, w, h, amount, sub = '', col = '#5aff9a') { c.fillStyle = '#0e1420'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, w, 90); c.fillStyle = '#ffffff'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.fillText('MEIN KONTO', w / 2, 58);
  c.fillStyle = '#9aa4c0'; c.font = `700 22px ${FONT}`; c.fillText('KONTOSTAND', w / 2, 170); c.fillStyle = col; let f = 54; c.font = `700 ${f}px ${FONT}`; while (c.measureText(amount).width > w - 30) { f -= 2; c.font = `700 ${f}px ${FONT}`; } c.fillText(amount, w / 2, 236);
  if (sub) { c.fillStyle = '#ffffff'; c.font = `700 26px ${FONT}`; c.fillText(sub, w / 2, 300); } c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(20 + i * (w - 40) / 20, 470 - Math.pow(i / 20, 2.2) * 120 - Math.sin(i) * 6); c.stroke(); }
function drawCall(c, w, h, name, sub, col = '#3ad86a') { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a2a4a'); g.addColorStop(1, '#0a0e18'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = `700 26px ${FONT}`; c.fillText(sub, w / 2, 90); c.font = `700 42px ${FONT}`; c.fillText(name, w / 2, 150);
  c.fillStyle = '#3a4a6a'; c.beginPath(); c.arc(w / 2, 270, 70, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.font = `700 70px ${FONT}`; c.fillText(name[0], w / 2, 296); for (const [x, cc] of [[80, '#e8323a'], [220, col]]) { c.fillStyle = cc; c.beginPath(); c.arc(x, 470, 38, 0, 7); c.fill(); } }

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
const KEY = /^(Stadt|deutsch|österreichisch|ausstehen|Müll|sieben|Tonnen|BMW|Tempolimit|Autobahn|Currywurst|Frühstück|Grüß|Gott|Red|Bull|Manner-Schnitten|Kaffee|Piefke|Glaswand|Schlagbaum|verboten|Vignette|Besseren|langsam|laut|besserwisserisch|1978|Córdoba|drei|zwei|Fußball|Beethoven|Bonn|Wien|Max|Deutscher|Geburt|Wand|Jonas|Brötchen|Tüte|Tschüss|Semmel|Sackerl|Servus|Freunde|Bildschirm|Grenze|geschlossen|Panik|fest|Zollhaus|Kameras|Sinn|Kinderzimmern|Seltsameres|Karte|Deutschland|Österreich|A|B|C|riesiger|nie|Lautsprechern|Subjekt|dritte|Zone|entdeckt|Türen|Raum)$/;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
const PI = Math.PI;
let DARK = 0, TINT = null, SHAKE = 0; let HUD = null; const FX2D = [];
// ---------- atrezo de VERGLEICH (se une antes de los planos) ----------
// banderitas de mano (DE / AT) en un palo: la tela ondea con el tiempo
const HF = { de: [], at: [] };
for (const k of ['de', 'at']) for (let i = 0; i < 14; i++) { const g = P_(new THREE.Group()); cyl(.06, .06, 3.2, mat(0xd8c8a0, { roughness: .7 }), 6, g, 0, 1.2, 0);
  const geo = new THREE.PlaneGeometry(2.2, 1.35, 10, 4); geo.translate(1.1 + .06, 2.1, 0); const base = geo.attributes.position.array.slice();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(k), side: THREE.DoubleSide, roughness: .85 })); g.add(m); g.userData = { geo, base, ph: i * 1.3 }; HF[k].push(g); }
function waveHF(f, T) { const { geo, base, ph } = f.userData; const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const u = (base[i] - .06) / 2.2; p[i + 2] = Math.sin(base[i] * 2.4 - T * 9 + ph) * .28 * u; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); }
// el personaje sostiene una banderita en la mano derecha y la agita (alto = brazo arriba)
function flagWave(ch, kind, L, i = 0, o = {}) { const f = HF[kind][i % 14]; attach(f, ch.aR.hand, [0, -.2, .1], [PI / 2, 0, 0], o.s ?? 1); waveHF(f, L.T + i);
  const j = Math.sin(L.T * (o.sp ?? 8) + i * 1.7); actuar(ch, 0, [[0, { aRx: 2.75, aRz: .25 + j * .32, aRe: .35, aLx: o.l ? 2.4 : .3, aLz: o.l ? .5 + j * .2 : .1, aLe: .4, ...(o.pose || {}) }]], { T: L.T }); return f; }
// balón
const BALL = P_(new THREE.Group()); { const t = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; for (let k = 0; k < 10; k++) { const x = (k * 53) % w, y = (k * 37) % h; c.beginPath(); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.283; c.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); } c.fill(); } }); sphere(.75, new THREE.MeshStandardMaterial({ map: t, roughness: .5 }), BALL, 0, 0, 0, 20, 14); }
// panecillos: Brötchen (alargado con corte) y Semmel (redonda con estrella)
const BROT = P_(new THREE.Group()); { const m = mat(0xc8843a, { roughness: .7 }); const b = sphere(.7, m, BROT, 0, 0, 0, 14, 10); b.scale.set(1.4, .75, .9); box(1.4, .06, .12, mat(0xf0d8a8), .03, BROT, 0, .5, 0); }
const SEMMEL = P_(new THREE.Group()); { const m = mat(0xd08a3a, { roughness: .7 }); const b = sphere(.75, m, SEMMEL, 0, 0, 0, 14, 10); b.scale.set(1, .7, 1); for (let k = 0; k < 5; k++) { const l = box(.06, .06, .7, mat(0xf0d0a0), .02, SEMMEL, 0, .5, 0); l.rotation.y = k / 5 * PI; } }
// bolsa de plástico (Tüte / Sackerl)
const TUETE = P_(new THREE.Group()); { const bm = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: .6, transparent: true, opacity: .92 }); box(1.8, 2.2, .9, bm, .3, TUETE, 0, -1.4, 0); for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.32, .06, 6, 12, PI), bm); h.position.set(s * .5, -.3, 0); TUETE.add(h); } }
// pasaporte alemán
const PASS = P_(new THREE.Group()); { const t = canvasTex(128, 176, (c, w, h) => { c.fillStyle = '#7a1a22'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c860'; c.font = `700 13px ${FONT}`; c.textAlign = 'center'; c.fillText('EUROPÄISCHE UNION', w / 2, 24); c.fillText('BUNDESREPUBLIK', w / 2, 44); c.fillText('DEUTSCHLAND', w / 2, 60); c.beginPath(); c.arc(w / 2, 104, 22, 0, 7); c.strokeStyle = '#e8c860'; c.lineWidth = 3; c.stroke(); c.font = `700 18px ${FONT}`; c.fillText('REISEPASS', w / 2, 156); });
  box(1.2, 1.65, .14, new THREE.MeshStandardMaterial({ map: t, roughness: .6 }), .04, PASS, 0, 0, 0); }
// megáfono, reloj, foam fingers, pizarra de normas
const MEGA = P_(new THREE.Group()); { const w = mat(0xf4f4f4, { roughness: .4 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(.9, .3, 2.2, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8202a, side: THREE.DoubleSide, roughness: .4 })); c.rotation.x = PI / 2; c.position.z = 1.1; MEGA.add(c); cyl(.32, .32, .6, w, 12, MEGA, 0, 0, -.2).rotation.x = PI / 2; box(.3, .9, .3, mat(0x2a2a2a), .05, MEGA, 0, -.5, -.1); }
const FOAM = ['de', 'at'].map(k => { const g = P_(new THREE.Group()); const col = k === 'de' ? 0xffce00 : 0xc8102e; box(1.6, 1.4, .5, mat(col, { roughness: .8 }), .3, g, 0, 0, 0); box(.6, 2.2, .5, mat(col, { roughness: .8 }), .25, g, -.2, 1.6, 0);
  const t = textPlane(1.4, .8, 112, 64, (c, w, h) => { txt(c, 'NR. 1', w / 2, h / 2 + 2, 38, k === 'de' ? '#111' : '#ffffff'); }); t.position.set(0, -.1, .27); g.add(t); return g; });
const TAFELN = P_(new THREE.Group()); { box(7, 5, .3, mat(0x2a3a2a, { roughness: .9 }), .1, TAFELN, 0, 0, 0); box(7.4, 5.4, .2, mat(0x8a5a32), .1, TAFELN, 0, 0, -.1);
  const t = textPlane(6.6, 4.6, 330, 230, (c, w, h) => { c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = `700 30px ${FONT}`; c.textAlign = 'left'; ['REGEL 1: PÜNKTLICH', 'REGEL 2: MÜLL TRENNEN', 'REGEL 3: RUHE AB 22 UHR', 'REGEL 4: ICH HAB RECHT'].forEach((s, i) => c.fillText(s, 14, 46 + i * 52)); }); t.position.z = .17; TAFELN.add(t); }
const TRAY = P_(new THREE.Group()); { cyl(1.4, 1.4, .1, mat(0xc8ccd2, { metalness: .8, roughness: .3 }), 24, TRAY, 0, 0, 0); const c1 = tasse(TRAY); c1.position.set(-.5, .05, 0); c1.scale.setScalar(.8); const c2 = tasse(TRAY); c2.position.set(.5, .05, .2); c2.scale.setScalar(.8); }
const CAN = P_(redbull(scene)), MAN = P_(manner(scene)), CUP = P_(tasse(scene)), CW = P_(currywurst(scene)), CAR = P_(bmw(scene)), CAR2 = P_(bmw(scene));
{ CAR2.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0x0e2a5a) { o.material = o.material.clone(); o.material.color.setHex(0xe8e8ec); } }); }
const SCHNITTE = P_(new THREE.Group()); { const w = box(.5, .7, 1.6, mat(0xe8b870, { roughness: .8 }), .05, SCHNITTE, 0, 0, 0); for (let l = 0; l < 3; l++) box(.52, .08, 1.62, mat(0x6a3a1a), .01, SCHNITTE, 0, -.2 + l * .2, 0); }
const VIGN = P_(textPlane(1.2, .85, 96, 68, (c, w, h) => { c.fillStyle = '#f4e01a'; c.beginPath(); c.roundRect(0, 0, w, h, 8); c.fill(); c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, 16); txt(c, '2026', w / 2, 44, 26, '#1a1a1a'); }));
const WHISTLE = P_(new THREE.Group()); { cyl(.16, .16, .6, mat(0xc8ccd2, { metalness: .9, roughness: .2 }), 10, WHISTLE, 0, 0, 0).rotation.x = PI / 2; sphere(.22, mat(0xc8ccd2, { metalness: .9 }), WHISTLE, 0, -.1, -.3, 10, 8); }
const ROPE = P_(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 30, 8), mat(0xc8a46a, { roughness: .9 })));
// estatua de Beethoven: pedestal y figura de bronce (melena salvaje, levita y pañuelo)
const BEET = P_(new THREE.Group()); { const st = mat(0xd8d4c8, { roughness: .9 }); box(5, 6, 5, st, .2, BEET, 0, 3, 0); box(6, .8, 6, st, .1, BEET, 0, 6.2, 0);
  const pl = textPlane(4, 1, 200, 50, (c, w, h) => { c.fillStyle = '#c8a040'; c.fillRect(0, 0, w, h); txt(c, 'BEETHOVEN', w / 2, h / 2 + 2, 32, '#3a2a10'); }); pl.position.set(0, 4, 2.52); BEET.add(pl);
  const fig = makeKrause(scene); fig.root.visible = true; const br = new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: .85, roughness: .38 }); fig.root.traverse(o => { if (o.isMesh) o.material = br; });
  fig.root.position.set(0, 6.6, 0); fig.root.scale.setScalar(1.25); BEET.add(fig.root); applyPose(fig, { aRx: 1.4, aRz: -.5, aRe: 2.0, aLx: .2, headX: -.1 }); const hair = mat(0x8a6a3a, { metalness: .85, roughness: .38 }); for (let k = 0; k < 9; k++) { const s = sphere(.42, hair, fig.head, Math.cos(k * .8) * .62, .95 + (k % 3) * .2, Math.sin(k * .8) * .5 - .1, 8, 6); }
  BEET.userData.fig = fig; }
// pantallas: avisos, mapas y cámaras (lienzos 2D)
function drawWarn(c, w, h, k, T, lines = ['DIE GRENZE WIRD', 'HEUTE NACHT', 'FÜR IMMER', 'GESCHLOSSEN']) { c.fillStyle = Math.sin(T * 10) > 0 ? '#3a0006' : '#5a000a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff3a3a'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffd23f'; c.font = `700 ${h * .13}px ${FONT}`; c.fillText('⚠ WARNUNG ⚠', w / 2, h * .17);
  const n = Math.floor(lines.join('').length * clamp(k)); let used = 0; c.fillStyle = '#ffffff'; c.font = `700 ${h * .12}px ${FONT}`; lines.forEach((s, i) => { const part = s.slice(0, Math.max(0, n - used)); used += s.length; c.fillText(part, w / 2, h * (.36 + i * .16)); });
  for (let y = 0; y < h; y += 6) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, y, w, 2); } }
function drawFlagScreen(c, w, h, T) { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#1a1a1a'); g.addColorStop(.5, '#1a1a1a'); g.addColorStop(.5, '#c8102e'); g.addColorStop(1, '#c8102e'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = `700 ${h * .14}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GUTEN MORGEN', w / 2, h * .45); c.font = `700 ${h * .08}px ${FONT}`; c.fillText('07:00 · SONNIG 22°', w / 2, h * .66); }
// mapa de DE y AT con un alfiler (Bonn o Wien)
function drawPinMap(c, w, h, city, k) { c.fillStyle = '#1a3a6a'; c.fillRect(0, 0, w, h); const de = [[.3, .08], [.52, .06], [.6, .22], [.62, .5], [.56, .62], [.36, .64], [.26, .5], [.24, .26]], at = [[.5, .66], [.62, .62], [.86, .6], [.9, .7], [.78, .8], [.56, .78], [.46, .74]];
  for (const [P, col] of [[de, '#e8e0c8'], [at, '#f4d0d0']]) { c.fillStyle = col; c.beginPath(); P.forEach(([x, y]) => c.lineTo(x * w, y * h)); c.closePath(); c.fill(); c.strokeStyle = '#2a2a2a'; c.lineWidth = 4; c.stroke(); }
  c.fillStyle = '#1a1a1a'; c.font = `700 ${h * .06}px ${FONT}`; c.textAlign = 'center'; c.fillText('DEUTSCHLAND', w * .43, h * .38); c.fillText('ÖSTERREICH', w * .7, h * .71);
  const [px, py] = city === 'BONN' ? [.3, .36] : [.82, .64]; const s = spring(clamp(k) * 1.4); c.save(); c.translate(px * w, py * h - (1 - clamp(k * 2)) * 60); c.scale(s, s); c.fillStyle = '#ff2a2a'; c.beginPath(); c.arc(0, -40, 22, 0, 7); c.fill(); c.beginPath(); c.moveTo(-14, -30); c.lineTo(14, -30); c.lineTo(0, 0); c.fill(); c.restore();
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .1}px ${FONT}`; c.strokeStyle = '#000'; c.lineWidth = 10; const lab = (city === 'BONN' ? 'GEBOREN: ' : 'GESTORBEN: ') + city; c.strokeText(lab, w / 2, h * .9); c.fillText(lab, w / 2, h * .9); }
// cámaras de vigilancia: calle, casa, cuarto (dibujadas con perspectiva sencilla), con REC y hora
function drawFeed(c, w, h, kind, T, label) { c.fillStyle = '#0c1410'; c.fillRect(0, 0, w, h); const gr = (x, y, ww, hh, col) => { c.fillStyle = col; c.fillRect(x * w, y * h, ww * w, hh * h); };
  if (kind === 'street') { gr(0, 0, 1, .45, '#3a5a6a'); gr(0, .45, 1, .55, '#5a5a52'); for (let k = 0; k < 5; k++) { gr(.02 + k * .2, .12, .16, .33, ['#b88a6a', '#d8c8a0', '#a8b8c8', '#c8a8a8', '#b8c8a0'][k]); gr(.05 + k * .2, .2, .04, .06, '#2a3a4a'); gr(.11 + k * .2, .2, .04, .06, '#2a3a4a'); } c.fillStyle = '#f4f4f4'; for (let k = 0; k < 6; k++) c.fillRect(((k * .18 + T * .08) % 1.1) * w, .74 * h, w * .08, h * .02); const px = ((T * .1) % 1.2) * w; c.fillStyle = '#d8402a'; c.fillRect(px, .5 * h, w * .03, h * .12); }
  else if (kind === 'house') { gr(0, 0, 1, 1, '#4a3a2e'); gr(.1, .1, .3, .35, '#6a8ab8'); gr(.55, .55, .35, .2, '#8a5a3a'); gr(.6, .4, .25, .15, '#2a2a2a'); gr(.05, .7, .4, .25, '#6a4a3a'); c.fillStyle = '#e8b898'; c.beginPath(); c.arc(.3 * w, .6 * h, h * .06, 0, 7); c.fill(); gr(.27, .66, .06, .2, '#3a6ad8'); }
  else { gr(0, 0, 1, 1, '#d8dee8'); gr(0, .7, 1, .3, '#a8845a'); gr(.05, .5, .35, .25, '#c8102e'); gr(.05, .45, .35, .08, '#f4f4f4'); gr(.55, .15, .3, .2, '#c8102e'); gr(.55, .22, .3, .06, '#ffffff'); c.fillStyle = '#f4cdb0'; c.beginPath(); c.arc(.25 * w, .45 * h, h * .07, 0, 7); c.fill(); gr(.21, .5, .08, .2, '#f2efe6'); }
  c.fillStyle = 'rgba(180,255,200,.12)'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, y, w, 1); }
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .1}px ${FONT}`; c.textAlign = 'left'; c.fillText(label, 8, h * .12); if (Math.sin(T * 6) > 0) { c.fillStyle = '#ff2a2a'; c.beginPath(); c.arc(w - 26, h * .09, h * .04, 0, 7); c.fill(); } c.fillStyle = '#ffffff'; c.textAlign = 'right'; c.fillText('REC', w - 40, h * .12); }
const FEEDK = ['street', 'house', 'room']; const FEEDL = ['HAUPTSTR.', 'HAUS 12', 'ZIMMER MAX', 'GRENZE', 'MARKT', 'HAUS 7', 'ZIMMER JONAS'];
function feeds(T, key = 0) { for (const m of KR.MON) { const kind = FEEDK[(m.i * 7 + 1) % 3]; drawFeed(m.cv.getContext('2d'), 240, 150, kind, T + m.i, 'CAM ' + String(m.i + 1).padStart(2, '0') + ' ' + FEEDL[m.i % 7]); m.tx.needsUpdate = true; } }
// mapa de la ciudad: muro en medio, etiquetas (stage: 0 países, 1 tachado, 2 Versuch A/B, 3 baja y muestra la zona C)
function drawCityMap(c, w, h, stage, k, T, scroll = 0) { c.fillStyle = '#06101e'; c.fillRect(0, 0, w, h); c.save(); c.translate(0, -scroll * h * .55);
  c.strokeStyle = 'rgba(60,180,255,.18)'; c.lineWidth = 1; for (let x = 0; x < w; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h * 2); c.stroke(); } for (let y = 0; y < h * 2; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  const cx = w / 2; c.fillStyle = 'rgba(60,180,255,.22)'; c.fillRect(w * .1, h * .12, w * .8, h * .6); c.strokeStyle = '#3ab8ff'; c.lineWidth = 4; c.strokeRect(w * .1, h * .12, w * .8, h * .6);
  for (let i = 0; i < 18; i++) { const r = RNG(i * 3 + 1); for (const s of [-1, 1]) { c.strokeStyle = '#8ad8ff'; c.lineWidth = 2; c.strokeRect(cx + s * (w * .06 + r() * w * .3) - 20, h * (.16 + r() * .5), 40, 30); } }
  c.fillStyle = '#ff3a3a'; c.fillRect(cx - 4, h * .12, 8, h * .6);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .07}px ${FONT}`;
  const lab = (s, x, y, col) => { c.fillStyle = col; c.fillText(s, x, y); };
  if (stage <= 1) { lab('DEUTSCHLAND', w * .3, h * .42, '#ffffff'); lab('ÖSTERREICH', w * .7, h * .42, '#ffffff'); if (stage === 1) { c.strokeStyle = '#ff3a3a'; c.lineWidth = 10; for (const x of [.3, .7]) { const e = clamp(k * 2 - (x > .5 ? .5 : 0)); c.beginPath(); c.moveTo(w * (x - .17), h * .42); c.lineTo(w * (x - .17 + .34 * e), h * .42); c.stroke(); } } }
  else { const a = clamp(k * 3), b = clamp(k * 3 - .8); c.globalAlpha = a; lab('VERSUCH A', w * .3, h * .42, '#5affb0'); c.globalAlpha = b; lab('VERSUCH B', w * .7, h * .42, '#5affb0'); c.globalAlpha = 1; }
  if (stage >= 3) { c.setLineDash([16, 10]); c.strokeStyle = '#ff2a2a'; c.lineWidth = 6; c.strokeRect(w * .04, h * .86, w * .92, h * .9); c.setLineDash([]); c.fillStyle = `rgba(255,40,40,${.12 + .08 * Math.sin(T * 6)})`; c.fillRect(w * .04, h * .86, w * .92, h * .9);
    for (let i = 0; i < 10; i++) { const r = RNG(i * 7 + 2); c.strokeStyle = '#ff8a8a'; c.lineWidth = 2; c.strokeRect(w * (.08 + r() * .8) - 30, h * (.95 + r() * .7), 60, 40); }
    if (stage >= 4) { const s = spring(clamp(k * 1.5)); c.save(); c.translate(w / 2, h * 1.3); c.scale(s, s); c.font = `700 ${h * .16}px ${FONT}`; c.lineWidth = 16; c.strokeStyle = '#2a0000'; c.strokeText('VERSUCH C', 0, 0); c.fillStyle = '#ff2a2a'; c.fillText('VERSUCH C', 0, 0); c.restore(); } }
  c.restore(); c.fillStyle = '#3ab8ff'; c.font = `700 ${h * .045}px ${FONT}`; c.textAlign = 'left'; c.fillText('PROJEKT GRENZSTADT · LIVE', 20, 34);
  for (let y = 0; y < h; y += 5) { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(0, y, w, 2); } }
function drawSubject(c, w, h, T, k) { c.fillStyle = '#2a0006'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff2a2a'; c.lineWidth = 12; c.strokeRect(8, 8, w - 16, h - 16);
  c.fillStyle = '#1a0a0e'; c.fillRect(w * .08, h * .18, w * .3, h * .64); c.fillStyle = '#f4cdb0'; c.beginPath(); c.arc(w * .23, h * .42, h * .14, 0, 7); c.fill(); c.fillStyle = '#6a4224'; c.beginPath(); c.arc(w * .23, h * .36, h * .15, PI, 0); c.fill(); c.fillStyle = '#f2efe6'; c.fillRect(w * .13, h * .58, w * .2, h * .22);
  c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = `700 ${h * .1}px ${FONT}`; c.fillText('SUBJEKT: MAX', w * .44, h * .3); c.fillStyle = '#ffd23f'; c.font = `700 ${h * .07}px ${FONT}`; c.fillText('HERKUNFT: DEUTSCH', w * .44, h * .44); c.fillText('WOHNORT: VERSUCH B', w * .44, h * .55);
  if (k > .3) { c.fillStyle = Math.sin(T * 12) > 0 ? '#ff2a2a' : '#ff8a8a'; c.font = `700 ${h * .09}px ${FONT}`; c.fillText('ZONE 3 ENTDECKT', w * .44, h * .74); } }

// pantallas gigantes en reposo: bandera de cada país y la hora
function drawFlagScreen2(c, w, h, i) { const cols = i === 0 ? ['#111111', '#dd0000', '#ffce00'] : ['#c8102e', '#ffffff', '#c8102e']; cols.forEach((col, k) => { c.fillStyle = col; c.fillRect(0, k * h / 3, w, h / 3 + 1); });
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, h * .36, w, h * .28); c.fillStyle = '#ffffff'; c.font = `700 ${h * .17}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i === 0 ? 'DEUTSCHLAND' : 'ÖSTERREICH', w / 2, h / 2 + 4); }
// ---------- a: gancho y los dos lados (0 – 21,28 s) ----------
// Grenzstadt: muro de cristal en x = 0; alemanes (EX) en x < 0, austriacos (TR) en x > 0. Hueco con Schlagbaum en z ∈ [16, 32].
const DE = EX, AT = TR;
// fila de gente agitando banderitas junto al muro (side -1 DE, +1 AT)
function flagRow(L, side, n, z0, dz = 4, from = 0, x0 = 6, o = {}) { const list = (side < 0 ? DE : AT).slice(from, from + n); list.forEach((c, i) => { const x = side * (x0 + (i % 2) * 3.4), z = z0 + i * dz;
  put(c, x, 0, z, o.ry ?? side * -PI / 2 + (o.face ?? 0)); flagWave(c, side < 0 ? 'de' : 'at', L, i + from, { l: i % 3 === 0 }); cara(c, L.T + i, { expr: o.expr || 'angry', mouth: Math.sin(L.T * 8 + i) > 0 ? 'talk_wide' : 'grimace' }); }); }

// 1 «In dieser Stadt»: desde muy alto, golpe de zoom sobre la ciudad partida: el muro de cristal en el centro, banderas alemanas a la izquierda
//   y austriacas a la derecha, y la gente de cada lado agitando banderitas hacia el otro.
shot(0, 'Z', null, L => { town(L); flagRow(L, -1, 8, -6, 4.4, 0, 5); flagRow(L, 1, 8, -6, 4.4, 0, 5);
  cm([0, 62, 120, 0, 4, -6, 52], [0, 36, 64, 0, 5, -2, 48], L.k, easeOut); sh(V(0, 0, 0), 80); }, [[0, 'crowd_cheer', .35], [.1, 'wind', .3]]);
// 2 «ist die linke Seite deutsch»: lado alemán: cartel DEUTSCHLAND, banderas negro-rojo-oro y vecinos que las agitan; travelling lateral
shot(.68, 'W', null, L => { town(L); flagRow(L, -1, 6, 26, 3.4, 0, 6, { face: .9, expr: 'joy' }); crowdAt(L, -18, 34, 6, 6, 12, 4, { mode: 'cheer', list: DE, from: 6, gap: 1.4 });
  cm([-4, 8, 66, -12, 8, 32, 46], [-14, 8, 64, -14, 8, 32, 44], L.k); sh(V(-12, 0, 34), 34); }, [[0, 'crowd_cheer', .3], [.3, 'flag_flap', .4]]);
// 3 «und die rechte Seite österreichisch.»: lado austriaco: cartel ÖSTERREICH, banderas rojo-blanco-rojo, gente en Tracht que las agita
shot(2.0, 'S', null, L => { town(L); flagRow(L, 1, 6, 26, 3.4, 0, 6, { face: -.9, expr: 'joy' }); crowdAt(L, 18, 34, 6, 6, 12, 5, { mode: 'cheer', list: AT, from: 6, gap: 1.4 });
  cm([4, 8, 66, 12, 8, 32, 46], [14, 8, 63, 14, 8, 32, 44], L.k); sh(V(12, 0, 34), 34); }, [[0, 'crowd_cheer', .3], [.4, 'flag_flap', .4]]);
// 4 «Und glaub mir,»: Max, apoyado en el muro (lado austriaco), mira a cámara y levanta una ceja con media sonrisa
shot(3.56, 'F', 'punch', L => { town(L); const c = put(max, 2.2, 0, 44, -.35); actuar(c, L.lt, [[0, { aLx: .3, aLz: -.2, lean: -.08, twist: .1 }], [.15, { aRx: 1.0, aRz: -.2, aRe: 1.2, headZ: .12 }, { dur: .35, anti: 1 }]], { T: L.T });
  talk(c, L.T, 3.56, 4.23, 'smug'); crowdAt(L, 16, 46, 4, 8, 14, 6, { list: AT, from: 12, mode: 'talk' }); onFace(c, 5.2, 0, .4, 36, L.k, 4.6); sh(V(2, 0, 44), 20); }, [[0, 'pop', .4]]);
// 5 «diese zwei Seiten können sich»: un alemán y un austriaco, nariz contra nariz a cada lado del cristal, se gritan
shot(4.23, 'C', null, L => { town(L); const a = put(DE[11], -1.9, 0, 4, PI / 2 - .9), b = put(AT[8], 1.9, 0, 4, -PI / 2 + .9);
  for (const [c, s] of [[a, 1], [b, -1]]) { actuar(c, L.lt, [[0, { lean: .25, aLx: .6, aRx: .6, aLe: 1.6, aRe: 1.6, headX: -.1 }], [.4, { lean: .32, aRx: 1.5, aRz: -.1, aRe: .2, headX: -.05 }, { dur: .25 }]], { T: L.T + s }); cara(c, L.T + s, { expr: 'angry', mouth: Math.sin(L.T * 14 + s) > -.2 ? 'talk_wide' : 'grimace' }); }
  crowdAt(L, -11, -14, 5, 3, 8, 7, { list: DE, from: 9, mode: 'point', expr: 'angry' }); crowdAt(L, 11, -14, 5, 3, 8, 8, { list: AT, from: 9, mode: 'point', expr: 'angry' });
  cm([.9, 6.4, 19, 0, 5, 4, 38], [.8, 6.2, 17, 0, 5, 4, 37], L.k); sh(V(0, 0, 4), 22); }, [[0, 'crowd_angry', .45], [.4, 'shout', .5]]);
// 6 «überhaupt nicht ausstehen.»: los dos golpean el cristal con las palmas a la vez; el cristal vibra; golpe de zoom
shot(5.23, 'R', 'punch', L => { town(L); const a = put(DE[11], -1.6, 0, 4, PI / 2 - .8), b = put(AT[8], 1.6, 0, 4, -PI / 2 + .8); const hit = (L.lt % .45) < .12;
  for (const c of [a, b]) { actuar(c, 0, [[0, { lean: .3, aLx: 1.6, aRx: 1.6, aLz: -.15, aRz: -.15, aLe: hit ? .05 : .5, aRe: hit ? .05 : .5, crouch: hit ? .06 : 0 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', eyes: 'angry', mouth: 'grimace' }); }
  crowdAt(L, -10, -12, 4, 3, 8, 9, { list: DE, from: 14, mode: 'point', expr: 'angry' }); crowdAt(L, 10, -12, 4, 3, 8, 10, { list: AT, from: 14, mode: 'shock' });
  SHAKE = hit ? .6 : 0; cm([-.8, 6, 18.5, 0, 5.2, 4, 38], [-.7, 6, 16.5, 0, 5.2, 4, 36], L.k, easeOut); sh(V(0, 0, 4), 18); }, [[0, 'glass_knock', .8], [.45, 'glass_knock', .8], [.9, 'glass_knock', .7]]);
// 7 «Auf der deutschen Seite trennt jeder»: Herr Krause, con chaleco reflectante, coge una botella y la mira con lupa antes de tirarla
shot(6.36, 'W', null, L => { town(L); const c = put(krause, -25.6, 0, -6, PI / 2 - .5); const B = show(P_(new THREE.Group()), 0, 0, 0); cyl(.3, .3, 1.4, new THREE.MeshPhysicalMaterial({ color: 0x8ad8a0, transmission: .4, roughness: .1, transparent: true, opacity: .8 }), 12, B, 0, 0, 0);
  attach(B, c.aR.hand, [0, -.4, .1], [0, 0, 0]); actuar(c, L.lt, [[0, { aRx: 1.9, aRz: -.4, aRe: 1.5, aLx: 1.6, aLz: -.6, aLe: 1.9, headX: .2, headY: .1 }], [.8, { aRx: 1.5, aRz: .2, aRe: .6, headY: .4 }, { dur: .4, anti: 1 }]], { T: L.T });
  cara(c, L.T, { expr: 'sus', mouth: 'flat' }); onBody(c, 9.5, -.5, .14, 40, L.k, 8, -.35, 3.6); sh(V(-26, 0, -6), 20); }, [[0, 'glass_clink', .4], [.8, 'bottle_drop', .5]]);
// 8 «seinen Müll in sieben Tonnen,»: la fila de siete contenedores; Krause va tirando una cosa en cada uno y los números 1–7 saltan encima
shot(7.70, 'S', null, L => { town(L); const n = Math.min(7, Math.floor(L.lt / .2) + 1); const i = n - 1; const x = -30 + 1.8, z = -6 + (i - 3) * 3.2 + 1.2;
  const c = put(krause, x + 2.4, 0, z, -PI / 2); actuar(c, 0, [[0, { aRx: 1.2 + Math.abs(Math.sin(L.T * 14)) * .5, aRz: .1, aRe: .4, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  GS.TR.T.forEach((t, k) => { t.userData.lid.rotation.x = k === i ? -1.2 * Math.sin(clamp((L.lt - k * .2) / .2) * PI) : 0; badge3(k === 6 ? 'gold' : 'num', String(k + 1), V(-30, 6.2, -6 + (k - 3) * 3.2), clamp((L.lt - k * .2) / .14), .65); });
  cm([-12, 7, 14, -30, 3.4, -6, 50], [-14, 7, 6, -30, 3.4, -6, 50], L.k); sh(V(-30, 0, -6), 24); }, [[0, 'trash', .4], [.4, 'trash', .4], [.8, 'trash', .4], [1.2, 'pop', .4]]);
// 9 «rast mit dem BMW»: en la Autobahn, el BMW azul pasa rozando la cámara baja; el paisaje se desliza
shot(9.18, 'Z', null, L => { autobahnS(L); const z = 60 - L.lt * 160; show(CAR, AUX + 7.5, 0, z, PI); show(CAR2, AUX - 2.5, 0, 160 - L.lt * 60, PI);
  const p = CAR.position; cam([p.x + 9, 2.6, p.z - 16 + L.lt * 6], [p.x, 2.2, p.z], 48); sh(V(AUX, 0, p.z), 40); }, [[0, 'car_pass', .7], [.1, 'engine_rev', .6]]);
// 10 «ohne Tempolimit über die Autobahn»: bajo el pórtico con la señal de fin de límite, el BMW pasa a toda velocidad; marcador 250 km/h
shot(9.92, 'W', null, L => { autobahnS(L); const z = -36 + L.lt * 26; show(CAR, AUX + 7.5, 0, z - 30 + L.lt * 60, PI); show(CAR2, AUX - 2.5, 0, -150 + L.lt * 40, PI);
  cm([AUX + 2, 5, -10, AUX + 7, 11, -60, 54], [AUX + 4, 4.2, -22, AUX + 7, 8, -60, 54], L.k); sh(V(AUX, 0, -50), 60); badge('red', 'KEIN TEMPOLIMIT', W / 2, H * .2, clamp((L.lt - .2) / .2), 1, .7); badge('num', Math.round(180 + L.k * 70) + ' KM/H', W / 2, H * .62, clamp((L.lt - .5) / .2), 1, .9); }, [[0, 'whoosh_up', .5], [.3, 'car_pass', .7]]);
// 11 «und isst Currywurst zum Frühstück.»: a las 7:00 en el puesto, un alemán en traje se come una currywurst con el tenedor de plástico; el sol de la mañana
shot(11.50, 'I', null, L => { town(L, { morning: true }); const c = put(DE[3], -26.4, 0, 30, PI / 2); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aL.hand); show(CW, hw.x + .9, hw.y - .2, hw.z + .2, PI / 2, .95); });
  const bite = Math.max(0, Math.sin(L.lt * 6)); actuar(c, 0, [[0, { aLx: .7, aLz: -.1, aLe: .9, aRx: 1.3 + bite * .8, aRz: -.4, aRe: 1.6 + bite * .4, headX: .15 - bite * .1 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', eyes: bite > .5 ? 'happy' : 'normal', mouth: bite > .5 ? 'o' : 'smile' });
  badge('tag', '07:00 UHR', W / 2, H * .17, clamp(L.lt / .2), 1, .9); onBody(c, 10, .15, .06, 40, L.k, 8.8, .25, 3.9); sh(V(-28, 0, 30), 22); }, [[0, 'sizzle', .5], [.4, 'chew', .5]]);
// 12 «Aber auf der österreichischen Seite»: grúa por el lado austriaco: terraza del café con sombrillas rojas y blancas, banderas, gente en Tracht
shot(13.25, 'R', null, L => { town(L); crowdAt(L, 32, -30, 8, 2, 9, 11, { list: AT, from: 0, mode: 'sitb', seat: 2.6, expr: 'happy' }); crowdAt(L, 22, -10, 5, 4, 10, 12, { list: AT, from: 8, mode: 'walk' });
  cm([6, 26, 30, 30, 4, -26, 50], [12, 12, 12, 32, 5, -28, 46], L.k); sh(V(30, 0, -26), 40); }, [[0, 'cafe_ambience', .4], [.6, 'birds', .3]]);
// 13 «sagen wir „Grüß Gott“,»: Frau Gruber saluda con la mano a un vecino que se quita el sombrero tirolés; bocadillo GRÜSS GOTT
shot(14.51, 'C', null, L => { town(L); const g = put(gruber, 21, 0, 4, -PI / 2 + .75), v = put(AT[0], 15.4, 0, 4, PI / 2 - .75);
  actuar(g, 0, [[0, 'wave']], { T: L.T }); cara(g, L.T, { expr: 'happy', mouth: 'open_smile' }); actuar(v, L.lt, [[0, {}], [.2, { aRx: 2.8, aRz: -.3, aRe: 1.8, headX: .2, lean: .1 }, { dur: .3 }]], { T: L.T }); cara(v, L.T, { expr: 'warm', mouth: 'smile' });
  bubble(g, 'GRÜSS GOTT!', clamp((L.lt - .2) / .2)); cm([18.6, 6, 20, 18.2, 4.6, 4, 44], [18.2, 5.8, 17, 18.2, 4.6, 4, 42], L.k); sh(V(18, 0, 4), 20); }, [[0, 'hello', .5], [.25, 'cloth', .3]]);
// 14 «trinken Red Bull,»: un chico austriaco con Lederhosen abre la lata (chasquido) y bebe; le salen alitas de energía
shot(15.78, 'Z', 'punch', L => { town(L); const c = put(AT[2], 18, 0, -12, .25);
  const k = clamp((L.lt - .25) / .3); actuar(c, 0, [[0, { aRx: lerp(1.3, 2.3, k), aRz: lerp(-.35, -.4, k), aRe: lerp(1.6, 1.2, k), headX: -.25 * k, aLx: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'joy', eyes: k > .6 ? 'closed' : 'happy', mouth: k > .6 ? 'o' : 'open_smile' }); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(CAN, hw.x + .25, hw.y - 1.0, hw.z + .55, .25, .9); CAN.rotation.x = -.35 * k; });
  if (L.lt > .45) badge('cyan', '⚡ ENERGIE!', W / 2, H * .2, clamp((L.lt - .45) / .2), 1, .7); onBody(c, 9, .35, .08, 40, L.k, 7.8, .25, 3.6); sh(V(18, 0, -12), 20); }, [[0, 'can_open', .7], [.3, 'gulp', .5]]);
// 15 «das ja von hier kommt,»: primer plano de la lata sobre un muro de piedra con la bandera austriaca enorme detrás; sello MADE IN AUSTRIA
shot(16.58, 'F', null, L => { town(L); show(CAN, 14, 4.2, -14, -.3, 1.6); const wl = show(P_(new THREE.Group()), 14, 0, -14); box(6, 4.2, 3, mat(0xb8b0a0, { roughness: 1 }), .2, wl, 0, 2.1, 0);
  cm([16.8, 6.6, -8.2, 14, 5.6, -14, 36], [16, 6.2, -9.6, 14, 5.6, -14, 34], L.k); sh(V(14, 0, -14), 14); badge('red', 'MADE IN AUSTRIA', W / 2, H * .2, clamp((L.lt - .1) / .2), 1, .7); }, [[0, 'pling', .5], [.2, 'flag_flap', .3]]);
// 16 «essen Manner-Schnitten zum Kaffee»: en el café vienés, una señora moja una Manner-Schnitte y se la come; la taza humea
shot(17.37, 'I', null, L => { cafeS(L); const T0 = KH.TABLES[1], tp = T0.position; const c = sit(AT[1], KHX + tp.x - 3, 2.8, tp.z, PI / 2, L, { aLx: .6, aLe: 1.2 });
  attach(SCHNITTE, c.aR.hand, [0, -.4, .3], [PI / 2, 0, 0], .9); const b = Math.max(0, Math.sin(L.lt * 4.2)); actuar(c, 0, [[0, sitPose({ aRx: 1.2 + b * 1.0, aRz: -.45, aRe: 1.5 + b * .6, aLx: .6, aLe: 1.2, headX: .1 })]], { T: L.T, weight: false });
  cara(c, L.T, { expr: 'happy', eyes: b > .6 ? 'happy' : 'normal', mouth: b > .6 ? 'o' : 'smile' }); show(MAN, KHX + tp.x - .6, 4.3, tp.z + .4, .4, .8); show(CUP, KHX + tp.x + .6, 4.25, tp.z - .3, 0, 1);
  crowdAt(L, KHX - 9, -4, 3, 2, 4, 13, { list: AT, from: 3, mode: 'sitb', seat: 2.8, expr: 'happy', face: V(KHX - 9, 4, -4) });
  cm([KHX + tp.x - 1, 7.4, tp.z + 9, KHX + tp.x - 1.8, 5, tp.z, 42], [KHX + tp.x - .6, 6.8, tp.z + 7.6, KHX + tp.x - 1.8, 5, tp.z, 40], L.k); sh(V(KHX, 0, tp.z), 20); }, [[0, 'cafe_ambience', .4], [.3, 'crunch', .5], [1.1, 'crunch', .4]]);
// 17 «und jammern trotzdem jeden Tag»: en la terraza, un abuelo austriaco gruñe y gesticula con los brazos cruzados; los de al lado asienten
shot(19.05, 'W', null, L => { town(L); const c = sit(AT[4], 33, 2.6, -29, -PI / 2 - .4, L); actuar(c, 0, [[0, sitPose({ aRx: 1.0 + Math.sin(L.T * 5) * .4, aRz: -.3, aRe: 1.6, aLx: 1.2, aLz: -.6, aLe: 1.9, headZ: Math.sin(L.T * 3) * .15 })]], { T: L.T, weight: false });
  cara(c, L.T, { expr: 'angry', mouth: Math.sin(L.T * 11) > 0 ? 'talk' : 'frown' }); const d = sit(AT[5], 38.4, 2.6, -31, -PI / 2 - .9, L); cara(d, L.T, { expr: 'sad', mouth: 'frown' }); actuar(d, 0, [[0, sitPose({ headX: .15 + Math.abs(Math.sin(L.T * 4)) * .2 })]], { T: L.T, weight: false });
  show(CUP, 36, 3.5, -29.8, 0, 1); onBody(c, 10.5, .25, .14, 40, L.k, 9.2, .15, 3.2); sh(V(35, 0, -30), 20); }, [[0, 'grumble', .5], [.6, 'cup_set', .3]]);
// 18 «über die Piefke von nebenan.»: los austriacos señalan a través del cristal; el bocadillo PIEFKE!; al otro lado, un alemán ofendido
shot(20.34, 'C', 'punch', L => { town(L); const a = put(AT[6], 2.6, 0, 8.2, -PI / 2 + .45), b = put(AT[7], 4.6, 0, 12.2, -PI / 2 + .55), g = put(DE[9], -4.4, 0, 13.4, .35);
  for (const c of [a, b]) { actuar(c, 0, [[0, 'point']], { T: L.T }); cara(c, L.T + c.seed, { expr: 'smug', mouth: 'grin' }); } actuar(g, 0, [[0, { aLx: 1.0, aLz: .6, aRx: 1.0, aRz: .6, aLe: 1.5, aRe: 1.5, lean: -.12 }]], { T: L.T }); cara(g, L.T, { expr: 'angry', mouth: 'o' });
  bubble(a, 'PIEFKE!', clamp((L.lt - .1) / .18)); cm([-10, 6, 19, 1, 4.6, 10, 46], [-9, 5.8, 17, 1, 4.6, 10, 44], L.k); sh(V(0, 0, 10), 24); }, [[0, 'impact', .5], [.1, 'gasp', .4]]);
// ---------- b: el muro, quién es mejor, Córdoba y Beethoven (21,28 – 42,98 s) ----------
const SBP = V(0, 0, 16.6);   // poste del Schlagbaum (el brazo va hacia +z)
const armDrop = k => { GS.SB.userData.arm.rotation.x = -PI / 2 * (1 - k); };

// 19 «Dazwischen steht eine riesige Glaswand»: grúa que sube pegada al muro de cristal: banderas DE a la izquierda y AT a la derecha; zoom lento
shot(21.28, 'Z', 'slow', L => { town(L); armDrop(0); flagRow(L, -1, 4, -30, 6, 2, 7, { expr: 'angry' }); flagRow(L, 1, 4, -30, 6, 2, 7, { expr: 'angry' });
  cm([3, 24, 72, 0, 8, -10, 52], [1, 32, 62, 0, 4, -20, 52], L.k, easeInOut); sh(V(0, 0, 0), 70); }, [[0, 'wind', .35], [.2, 'glass_ring', .4]]);
// 20 «mit einem Schlagbaum,»: el brazo rojo y blanco baja de golpe y rebota; un guardia austriaco pulsa el botón de la caseta
shot(23.03, 'W', 'punch', L => { town(L); const k = clamp(L.lt / .3); armDrop(k < 1 ? easeIn(k) : 1); GS.SB.userData.arm.rotation.x += k >= 1 ? Math.sin((L.lt - .3) * 26) * Math.exp(-(L.lt - .3) * 8) * .05 : 0;
  const w = put(WA[1], 5.4, 0, 21, -PI / 2 + .9); actuar(w, L.lt, [[0, { aRx: 1.4, aRz: -.2, aRe: .3 }], [.1, { aRx: 1.2, aRz: -.1, aRe: .6, lean: .1 }, { dur: .15 }]], { T: L.T }); cara(w, L.T, { expr: 'determined', mouth: 'flat' });
  cm([9, 7.5, 40, 0, 4.2, 24, 44], [8, 6.2, 36, 0, 4, 24, 42], L.k, easeOut); sh(V(0, 0, 24), 26); }, [[0, 'button', .4], [.28, 'barrier_slam', .9]]);
// 21 «und rübergehen ist streng verboten.»: un vecino alemán intenta pasar por debajo; el guardia le corta el paso y pita; cartel VERBOTEN
shot(23.83, 'C', null, L => { town(L, { noVI: true }); armDrop(1); const c = put(DE[4], -4 + clamp(L.lt / .5) * 2.6, 0, 26, PI / 2); actuar(c, L.lt, [[0, GEST.sneak], [.6, GEST.recoil, { dur: .25 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .6 ? 'shock' : 'sus', mouth: L.lt > .6 ? 'o' : 'flat' });
  const w = put(WA[0], 3.2, 0, 26.5, -PI / 2 - .5); attach(WHISTLE, w.aL.hand, [0, -.4, .3], [0, 0, 0]); actuar(w, L.lt, [[0, { aRx: 1.6, aRz: -.1, aRe: .1 }], [.35, { aRx: 1.65, aRz: -.05, aRe: .05, aLx: 2.3, aLz: -.4, aLe: 2.2, lean: -.05 }, { dur: .2 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: L.lt > .4 ? 'o' : 'flat' });
  badge('red', 'VERBOTEN!', W / 2, H * .2, clamp((L.lt - .5) / .2), 1, .9); cm([4.2, 7.4, 10, 0, 4.4, 26, 42], [4, 7, 12.5, 0, 4.4, 26, 40], L.k); sh(V(0, 0, 26), 22); }, [[0, 'steps', .4], [.4, 'whistle', .8], [.6, 'record_scratch', .4]]);
// 22 «Sogar mit Vignette.»: el alemán enseña la pegatina de la Vignette 2026; el guardia niega con el dedo
shot(25.55, 'S', 'punch', L => { town(L, { noVI: true }); armDrop(1); const c = put(DE[4], -2.2, 0, 26, PI / 2 + .6); actuar(c, 0, [[0, { aRx: 1.6, aRz: -.1, aRe: .3, lean: .08 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'grin' });
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(VIGN, hw.x + .5, hw.y + .5, hw.z - .4, PI / 2 + .6, 1.4); });
  const w = put(WA[0], 2.6, 0, 26.6, -PI / 2 - .6); actuar(w, 0, [[0, { aRx: 2.2, aRz: -.1, aRe: 1.2, headY: Math.sin(L.T * 10) * .25 }]], { T: L.T }); cara(w, L.T, { expr: 'smug', mouth: 'flat' });
  bubble(w, 'NEIN.', clamp((L.lt - .25) / .15)); cm([-3.6, 6.6, 15, .2, 5.4, 26, 36], [-3.2, 6.4, 16.5, .2, 5.4, 26, 34], L.k); sh(V(0, 0, 26), 20); }, [[0, 'paper', .5], [.25, 'buzzer_no', .5]]);
// 23 «Aber das Lustigste ist:»: Max se ríe sentado en el borde de la fuente austriaca, golpeándose la rodilla
shot(26.29, 'R', null, L => { town(L); const c = sit(max, 14, 2.4, -18, -.2, L, { aRx: .8, aRe: .6 }); const j = Math.abs(Math.sin(L.T * 9)); actuar(c, 0, [[0, sitPose({ aRx: .6 + j * .5, aRz: -.2, aRe: .7, aLx: .4, lean: -.1 - j * .1, headX: -.15 - j * .1 })]], { T: L.T, weight: false }); laughF(c, L.T);
  const bk = show(P_(new THREE.Group()), 14, 0, -19.5); box(8, 2.2, 2, mat(0xb8b0a0, { roughness: 1 }), .2, bk, 0, 1.1, 0); onBody(c, 13, .25, .1, 40, L.k, 11, .1, 3.6); sh(V(14, 0, -18), 20); }, [[0, 'laugh', .45]]);
// 24 «Beide Seiten glauben,»: travelling a lo largo del muro: a cada lado una fila de vecinos con los brazos cruzados y la barbilla alta
shot(27.38, 'W', null, L => { town(L); for (const [list, s] of [[DE, -1], [AT, 1]]) list.slice(12, 16).forEach((c, i) => { put(c, s * (3 + (i % 2) * 1.4), 0, 14 - i * 4, s * -PI / 2 + s * .9); actuar(c, 0, [[0, { ...GEST.cross, headX: -.22 }]], { T: L.T + i }); cara(c, L.T + i, { expr: 'smug', mouth: 'flat', eyes: 'half' }); });
  cm([-3, 8.5, 27, 0, 4.6, 7, 46], [3, 8, 25, 0, 4.6, 6, 44], L.k); sh(V(0, 0, 8), 26); }, [[0, 'hmph', .4]]);
// 25 «sie sind die Besseren.»: un alemán y una austriaca alzan su dedo gigante de espuma «NR. 1» a cada lado del cristal
shot(28.38, 'Z', 'punch', L => { town(L); const a = put(DE[5], -2.2, 0, 4, PI / 2 - .8), b = put(AT[9], 2.2, 0, 4, -PI / 2 + .8);
  for (const [c, f] of [[a, FOAM[0]], [b, FOAM[1]]]) { const j = Math.abs(Math.sin(L.T * 7 + c.seed)); actuar(c, 0, [[0, { aRx: 2.85, aRz: .2 + j * .1, aRe: .2, aLx: .4, crouch: j * .05 }]], { T: L.T }); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(f, hw.x, hw.y + 1.2, hw.z + .2, c.root.rotation.y, 1.1); }); grin(c, L.T); }
  cm([.9, 7, 19, 0, 6.6, 4, 40], [.8, 6.8, 17, 0, 6.6, 4, 38], L.k); sh(V(0, 0, 4), 20); }, [[0, 'crowd_cheer', .3], [.1, 'pop', .4]]);
// 26 «Die Deutschen finden uns zu langsam,»: un alemán mira el reloj y golpea el suelo con el pie mientras el camarero austriaco llega a paso de caracol con el café
shot(29.33, 'S', null, L => { town(L); const c = put(DE[6], 31.6, 0, -12, PI / 2 - .9); actuar(c, 0, [[0, { aLx: 1.5, aLz: -.4, aLe: 1.6, aRx: .6, aRz: -.2, aRe: 1.2, headX: .3, lRx: Math.max(0, Math.sin(L.T * 14)) * -.25 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const w = put(AT[10], 36.8 - L.lt * .5, Math.abs(Math.sin(L.T * 3)) * .08, -14.5, -PI / 2 + .7); attach(TRAY, w.aR.hand, [0, -.3, .6], [PI / 2, 0, 0], .9); actuar(w, 0, [[0, { aRx: 1.4, aRz: -.1, aRe: 1.5, lLx: Math.sin(L.T * 3) * .25, lRx: -Math.sin(L.T * 3) * .25 }]], { T: L.T }); cara(w, L.T, { expr: 'happy', eyes: 'half', mouth: 'smile' });
  badge('tag', 'LANGSAM…', W / 2, H * .18, clamp((L.lt - .3) / .2), 1, .8); cm([33.4, 6.2, 2, 34, 4.6, -13, 44], [33.8, 6, .4, 34, 4.6, -13, 42], L.k); sh(V(34, 0, -13), 22); }, [[0, 'clock_tick', .5], [.3, 'tap_foot', .4]]);
// 27 «und wir finden sie laut»: un alemán grita por un megáfono hacia el lado austriaco; los austriacos se tapan los oídos
shot(30.53, 'C', 'punch', L => { town(L); const c = put(DE[7], -2.8, 0, 11, .95); attach(MEGA, c.aR.hand, [0, -.1, .5], [PI, 0, 0], 1.1); actuar(c, 0, [[0, { aRx: 1.75, aRz: -.25, aRe: 1.6, aLx: .5, aLz: .5, lean: .12, headX: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'shout', mouth: 'talk_wide', eyes: 'angry' });
  AT.slice(11, 13).forEach((a, i) => { put(a, 3.2 + i * 2, 0, 9.5 - i * 1.8, -PI / 2 + .6); actuar(a, 0, [[0, { aLx: 2.6, aLz: .4, aLe: 2.3, aRx: 2.6, aRz: .4, aRe: 2.3, headZ: Math.sin(L.T * 9) * .1 }]], { T: L.T }); cara(a, L.T + i, { expr: 'tired', eyes: 'closed', mouth: 'grimace' }); });
  badge('red', 'LAUT!', W * .5, H * .2, clamp((L.lt - .1) / .15), 1, 1.1); cm([-5, 6.4, 25, .6, 5, 9.5, 48], [-4.4, 6.1, 23.5, .6, 5, 9.5, 46], L.k); sh(V(0, 0, 10), 22); }, [[0, 'megaphone', .6], [.2, 'shout', .5]]);
// 28 «und besserwisserisch.»: delante de la pizarra de normas, un alemán con gafas levanta el índice y da la lección
shot(31.90, 'F', null, L => { town(L); const c = put(krause, -14, 0, 12, .35); show(TAFELN, -17.5, 5.4, 9.5, .35, 1); const ln = P_(new THREE.Group()); show(ln, -17.5, 0, 9.4, .35); cyl(.2, .2, 5.4, mat(0x6a4224), 6, ln, -3, 2.7, 0); cyl(.2, .2, 5.4, mat(0x6a4224), 6, ln, 3, 2.7, 0);
  actuar(c, L.lt, [[0, { aRx: 2.5, aRz: -.25, aRe: .7, aLx: .9, aLz: -.6, aLe: 1.9, headZ: .15 }], [.5, { aRx: 2.7, aRz: -.15, aRe: .4, aLx: .9, aLz: -.6, aLe: 1.9, headZ: -.15 }, { dur: .25 }]], { T: L.T }); talk(c, L.T, 31.9, 33.06, 'smug');
  badge('gold', 'ICH HAB RECHT!', W / 2, H * .17, clamp((L.lt - .3) / .2), 1, .75); onBody(c, 12, -.3, .12, 42, L.k, 10.5, -.2, 3.8); sh(V(-15, 0, 11), 22); }, [[0, 'chalk', .5], [.5, 'ahem', .4]]);
// 29 «Seit Österreich 1978»: estadio de noche-atardecer, el marcador gigante WM 1978 y las banderas de los dos países en la grada
shot(33.06, 'I', null, L => { stadionS(L); cm([STX, 10, -40, STX, 30, -100, 48], [STX, 14, -55, STX, 32, -100, 46], L.k, easeOut); sh(V(STX, 0, -60), 60); badge('num', '1978', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, 1.2); }, [[0, 'stadium_crowd', .5], [.4, 'whistle_ref', .4]]);
// 30 «in Córdoba»: vista aérea del estadio lleno; cartel CÓRDOBA
shot(34.84, 'R', null, L => { stadionS(L); crowdAt(L, STX - 20, 0, 6, 4, 26, 21, { list: AT, mode: 'run', speed: 6, dir: PI / 2 }); crowdAt(L, STX + 20, 0, 6, 4, 26, 22, { list: DE, mode: 'run', speed: 6, dir: -PI / 2 });
  cm([STX - 40, 60, 90, STX, 0, 0, 50], [STX - 10, 50, 80, STX, 0, 0, 50], L.k); sh(V(STX, 0, 0), 90); badge('tag', 'CÓRDOBA, ARGENTINIEN', W / 2, H * .2, clamp(L.lt / .2), 1, .9); }, [[0, 'stadium_crowd', .5]]);
// 31 «Deutschland drei»: un austriaco remata, el balón vuela a la portería alemana y el portero se tira sin llegar
shot(35.96, 'Z', 'punch', L => { stadionS(L); const k = clamp(L.lt / .6); const s = put(AT[13], STX + 48, 0, 4, PI / 2); actuar(s, L.lt, [[0, { lRx: -.9, aLx: .6, aRx: -.4, lean: -.1 }], [.08, { lRx: 1.3, lLk: .2, aLx: -.3, aRx: .6, lean: .1 }, { dur: .12 }]], { T: L.T }); cara(s, L.T, { expr: 'determined', mouth: 'o' });
  const b = arc([STX + 49.5, .75, 4.4], [STX + 69, 4.8, -3], 1.6, easeOut(k)); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 12, L.T * 9, 0);
  const g = put(DE[13], STX + 66.5, 0, 0, -PI / 2); const d = clamp((L.lt - .15) / .4); g.root.position.z = lerp(0, 3.8, d); g.root.position.y = Math.sin(d * PI) * 1.6; g.root.rotation.z = d * .9; actuar(g, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .6, aRz: .6, lLx: -.5, lRx: .4 }]], { T: L.T }); cara(g, L.T, { expr: 'shock', mouth: 'o' });
  cm([STX + 40, 6, 22, STX + 60, 3, 0, 48], [STX + 44, 5, 18, STX + 64, 3, 0, 46], L.k); sh(V(STX + 58, 0, 2), 30); }, [[0, 'kick', .7], [.55, 'net', .6], [.6, 'stadium_roar', .5]]);
// 32 «zu zwei geschlagen hat,»: el marcador 3 : 2 y el jugador austriaco celebrando de rodillas
shot(36.90, 'F', null, L => { stadionS(L); const s = put(AT[13], STX, 0, -78, 0); actuar(s, 0, [[0, { ...GEST.cheer, crouch: .4, lLx: 1.1, lRx: -.3, lLk: 1.4 }]], { T: L.T }); cara(s, L.T, { expr: 'joy', mouth: 'laugh' });
  cm([STX, 5, -58, STX, 22, -100, 50], [STX, 6, -62, STX, 26, -100, 48], L.k); sh(V(STX, 0, -80), 30); confetti(V(STX, 0, -78), L.t0 + .1, L.T, 50); }, [[0, 'stadium_roar', .5], [.2, 'firework', .4]]);
// 33 «redet hier keiner mehr über Fußball.»: en la plaza, un alemán ofrece su balón y los vecinos se dan la vuelta; el balón rueda solo
shot(37.98, 'W', null, L => { town(L); const c = put(DE[14], -14, 0, 20, .6); attach(BALL, c.aR.hand, [0, -.9, .4], [0, 0, 0]); actuar(c, L.lt, [[0, { aRx: 1.5, aRz: -.1, aRe: .3 }], [.8, { aRx: .4, aRz: .1, aRe: .2, headX: .3 }, { dur: .4 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .8 ? 'sad' : 'happy', mouth: L.lt > .8 ? 'frown' : 'smile' });
  DE.slice(15, 18).forEach((d, i) => { put(d, -10 + i * 3, 0, 15 - i, PI + .3); actuar(d, 0, [[0, GEST.cross]], { T: L.T + i }); cara(d, L.T, { expr: 'sad' }); });
  badge('red', 'FUSSBALL? NEIN!', W / 2, H * .18, clamp((L.lt - .2) / .2), 1, .7); cm([-18, 7, 34, -12, 4.6, 17, 44], [-17, 6.6, 31, -12, 4.6, 17, 42], L.k); sh(V(-12, 0, 18), 24); }, [[0, 'sad_trombone', .35], [.5, 'ball_bounce', .4]]);
// 34 «Und über Beethoven streiten sie bis heute:»: la estatua de Beethoven sobre el muro; alemanes y austriacos tiran de una cuerda cada uno hacia su lado
shot(39.60, 'C', null, L => { town(L); show(BEET, 0, 0, 40); applyPose(BEET.userData.fig, { aRx: 1.4, aRz: -.5, aRe: 2.0, aLx: .2, headX: -.1 }); const sw = Math.sin(L.T * 4) * .6;
  show(ROPE, sw, 9.5, 40, 0); ROPE.rotation.z = PI / 2;
  for (const [list, s] of [[DE, -1], [AT, 1]]) list.slice(18, 21).forEach((c, i) => { put(c, s * (8 + i * 3) + sw, 0, 40 + (i % 2) * .6, s * PI / 2); actuar(c, 0, [[0, { aLx: 1.55, aRx: 1.55, aLe: .2, aRe: .2, lean: -.35, lLx: -.5, lRx: .5, lLk: .3, crouch: .15 }]], { T: L.T + i }); cara(c, L.T + i, { expr: 'angry', mouth: 'grimace' }); });
  cm([-17, 9, 60, 0, 7, 40, 50], [-14, 8.5, 56, 0, 7.4, 40, 48], L.k); sh(V(0, 0, 40), 30); }, [[0, 'rope_creak', .5], [.3, 'grunt', .5]]);
// 35 «geboren in Bonn,»: pantalla gigante del lado alemán: mapa con el alfiler en BONN
shot(41.27, 'S', null, L => { town(L, { noScreens: true, noBunt: true }); const S0 = GS.SCR[0]; drawPinMap(S0.cv.getContext('2d'), 800, 450, 'BONN', clamp(L.lt / .4)); S0.tx.needsUpdate = true; drawFlagScreen2(GS.SCR[1].cv.getContext('2d'), 800, 450, 1); GS.SCR[1].tx.needsUpdate = true;
  crowdAt(L, -24, -32, 5, 3, 8, 23, { list: DE, mode: 'cheer', face: V(-24, 10, -46) }); const p = wpos(S0.m); cm([p.x + 6, 14, p.z + 30, p.x, 15, p.z, 46], [p.x + 4, 15, p.z + 24, p.x, 16, p.z, 44], L.k); sh(V(-24, 0, -40), 30); }, [[0, 'pling', .5], [.3, 'crowd_cheer', .3]]);
// 36 «gestorben in Wien.»: la pantalla austriaca: alfiler en WIEN; los austriacos aplauden
shot(42.18, 'Z', null, L => { town(L, { noScreens: true, noBunt: true }); const S1 = GS.SCR[1]; drawPinMap(S1.cv.getContext('2d'), 800, 450, 'WIEN', clamp(L.lt / .35)); S1.tx.needsUpdate = true; drawFlagScreen2(GS.SCR[0].cv.getContext('2d'), 800, 450, 0); GS.SCR[0].tx.needsUpdate = true;
  crowdAt(L, 24, -32, 5, 3, 8, 24, { list: AT, mode: 'clap', face: V(24, 10, -46) }); const p = wpos(S1.m); cm([p.x - 6, 14, p.z + 30, p.x, 15, p.z, 46], [p.x - 4, 15, p.z + 24, p.x, 16, p.z, 44], L.k); sh(V(24, 0, -40), 30); }, [[0, 'pling', .5], [.3, 'applause', .3]]);
// ---------- c: Max, el balón por encima del muro, Jonas, Brötchen/Semmel (42,98 – 63,97 s) ----------
// patio junto al muro: lado AT x ∈ [2, 10], lado DE x ∈ [-12, -2], z ≈ -28 (entre los postes de z = -24 y -32)
const LADDER = P_(new THREE.Group()); { const w = mat(0x9a6a3a, { roughness: .8 }); for (const s of [-1, 1]) box(.25, 20, .25, w, .05, LADDER, s * .9, 10, 0); for (let y = 1; y < 20; y += 1.6) box(1.8, .2, .22, w, .04, LADDER, 0, y, 0); }
const BANK = P_(new THREE.Group()); { const w = mat(0x8a5a32, { roughness: .8 }), f = mat(0x3a3a3a, { metalness: .6 }); for (let k = 0; k < 3; k++) box(7, .3, .7, w, .08, BANK, 0, 2.1, -.8 + k * .8); box(7, .7, .25, w, .06, BANK, 0, 3.4, -1.3); for (const s of [-1, 1]) box(.3, 2.1, 2.2, f, .05, BANK, s * 3, 1.05, -.2); }
const climb = (L, sp = 6) => { const s = Math.sin(L.T * sp); return { aLx: 2.6 + s * .35, aRx: 2.6 - s * .35, aLe: .5 - s * .3, aRe: .5 + s * .3, lLx: .9 + s * .5, lRx: .9 - s * .5, lLk: 1.2 + s * .4, lRk: 1.2 - s * .4, lean: .1 }; };

// 37 «Jedenfalls,»: grúa que baja sobre la calle austriaca; Max sale caminando hacia cámara entre banderas rojo-blanco-rojo
shot(42.98, 'Z', 'punch', L => { town(L); caminar(max, L.lt, { x: 20, z: -11, ry: .1, speed: 3.2, T: L.T }); grin(max, L.T); flagRow(L, 1, 4, -30, 7, 4, 26, { face: -.6, expr: 'joy' });
  const p = max.root.position; cm([p.x + 4, 24, p.z + 30, p.x, 4, p.z, 50], [p.x + 1.5, 6.6, p.z + 14, p.x, 4.6, p.z, 44], L.k, easeOut); sh(V(20, 0, -8), 30); }, [[0, 'whoosh', .5], [.3, 'steps', .35]]);
// 38 «ich bin Max,»: primer plano: Max se señala el pecho con el pulgar y sonríe; cartel MAX
shot(43.68, 'S', null, L => { town(L); const c = put(max, 22, 0, 12, .45); actuar(c, L.lt, [[0, { aRx: .4, aRe: .3 }], [.1, { aRx: 1.0, aRz: .75, aRe: 1.9, headZ: .08, lean: -.04 }, { dur: .2, anti: 1 }]], { T: L.T }); talk(c, L.T, 43.68, 44.38, 'happy');
  badge('gold', 'MAX', W / 2, H * .6, clamp((L.lt - .15) / .2), 1, 1.1); onFace(c, 5, 0, .3, 38, L.k, 4.3); sh(V(22, 0, 12), 20); }, [[0, 'pop', .45]]);
// 39 «und obwohl ich Deutscher bin,»: Max levanta su pasaporte alemán junto a la cara; detrás, a través del cristal, el lado alemán
shot(44.38, 'C', 'punch', L => { town(L); const c = put(max, 6.5, 0, -40, PI / 2 - .45); actuar(c, L.lt, [[0, { aRx: .6, aRe: .4 }], [.15, { aRx: 2.3, aRz: -.25, aRe: .9, headZ: -.1 }, { dur: .2 }]], { T: L.T }); talk(c, L.T, 44.38, 45.39, 'smug');
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(PASS, hw.x + .4, hw.y + .9, hw.z + .3, c.root.rotation.y, 1.5); });
  badge('red', 'DEUTSCHER?!', W / 2, H * .19, clamp((L.lt - .45) / .2), 1, .9); cm([15, 7, -31, 6.6, 5.4, -39.4, 46], [13.6, 6.8, -32, 6.6, 5.4, -39.4, 44], L.k); sh(V(7, 0, -40), 20); }, [[0, 'paper', .5], [.45, 'record_scratch', .35]]);
// 40 «lebe ich seit meiner Geburt»: el cuarto de Max: bandera austriaca grande y una alemana pequeña; Max sentado en la cama con una foto de bebé
shot(45.39, 'I', null, L => { zimmerS(L); const c = sit(max, MZX - 8, 3.4, -3.6, .25, L); actuar(c, 0, [[0, sitPose({ aRx: 1.2, aRz: -.1, aRe: 1.1, aLx: .3, headX: .15 })]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'warm', mouth: 'smile' });
  badge('tag', 'SEIT GEBURT', W / 2, H * .19, clamp((L.lt - .2) / .2), 1, .85); cm([MZX - 2, 7.5, 7, MZX - 7, 6, -4, 44], [MZX - 3.5, 7.2, 5.5, MZX - 7, 6, -4, 42], L.k); sh(V(MZX - 8, 0, -4), 20); }, [[0, 'door_open', .3], [.2, 'clock_tick', .3]]);
// 41 «auf der österreichischen Seite.»: Gruber saluda a Max delante de las casas austriacas: SERVUS, MAX!
shot(46.59, 'W', null, L => { town(L); const c = put(max, 34, 0, 16, PI / 2 - .6), g = put(gruber, 39, 0, 14.4, -PI / 2 + .5);
  actuar(c, L.lt, [[0, GEST.wave]], { T: L.T }); grin(c, L.T); actuar(g, L.lt, [[0, { aRx: 2.4, aRz: -.3, aRe: .5 + Math.sin(L.T * 9) * .3 }]], { T: L.T + 1 }); talk(g, L.T, 46.59, 47.89, 'happy');
  bubble(g, 'SERVUS, MAX!', clamp((L.lt - .2) / .15)); flagRow(L, 1, 3, 6, 6, 10, 46, { face: -.5, expr: 'joy' }); cm([30, 7, 30, 36.5, 4.6, 15, 44], [32, 6.8, 28, 36.5, 4.6, 15, 42], L.k); sh(V(36, 0, 15), 22); }, [[0, 'bell', .35], [.2, 'cheer_small', .3]]);
// 42 «Bis ich eines Tages aus Versehen»: en el patio junto al muro, Max chuta el balón con todas sus fuerzas
shot(47.89, 'S', 'slow', L => { town(L); const c = put(max, 7.5, 0, -27.4, -.8); const kt = .85;
  actuar(c, L.lt, [[0, { lRx: .2, aLx: .3, aRx: .3 }], [kt - .3, { lRx: -1.0, aLx: .8, aRx: -.5, lean: -.12 }, { dur: .25 }], [kt, { lRx: 1.5, lLk: .15, aLx: -.4, aRx: .8, lean: .12 }, { dur: .1 }]], { T: L.T });
  cara(c, L.T, { expr: L.lt > kt ? 'shock' : 'determined', mouth: L.lt > kt ? 'o' : 'flat' });
  const k = clamp((L.lt - kt) / .5); const b = k > 0 ? arc([6.6, .75, -27], [3, 14, -28.5], 3, k) : V(6.4, .75, -26.8); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 14, 0, 0);
  if (L.lt > kt) badge('red', 'UPS!', W / 2, H * .19, clamp((L.lt - kt) / .15), 1, 1);
  cm([1.6, 5.6, -15, 6.4, 3.6, -27.5, 44], [2.2, 5.2, -17, 6.4, 3.8, -27.5, 40], L.k); sh(V(6, 0, -27), 20); }, [[0, 'riser', .5], [.85, 'kick', .8], [1.0, 'whoosh', .5]]);
// 43 «meinen Fußball über die Wand geschossen habe.»: desde abajo, el balón vuela por encima del muro de cristal y del alambre de espino
shot(49.16, 'Z', null, L => { town(L); const k = clamp(L.lt / 1.4); const b = arc([4, 14, -28.5], [-9, .75, -30], 12, easeOut(k)); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 12, L.T * 7, 0);
  const c = put(max, 4.6, 0, -23, -PI / 2 + .7); actuar(c, 0, [[0, { ...GEST.shock, headX: -.3 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  badge('red', 'NEIN!', W / 2, H * .18, clamp((L.lt - .5) / .15), 1, 1); cm([10, 3.4, -9, 0, 10, -28, 62], [10.5, 3.8, -10, 0, 10.5, -28, 60], L.k); sh(V(4, 0, -27), 24); }, [[0, 'whoosh', .6], [.9, 'ball_bounce', .4]]);
// 44 «Und als ich rübergeklettert bin,»: visto desde el lado alemán a través del cristal: Max sube por una escalera hasta arriba del muro
shot(50.68, 'W', null, L => { town(L); show(LADDER, 1.5, 0, -28, PI / 2); LADDER.rotation.z = -.08; const c = put(max, 2.4, 4 + clamp(L.lt / 1.2) * 11, -28, -PI / 2); actuar(c, 0, [[0, climb(L)]], { T: L.T, weight: false }); c.blob.visible = false; cara(c, L.T, { expr: 'determined', mouth: 'grimace' });
  const p = c.root.position; cm([-9, p.y + 2, -18, 1, p.y + 2.6, -28, 46], [-8, p.y + 3, -19, 1, p.y + 3, -28, 44], L.k); sh(V(1, 0, -28), 20); }, [[0, 'ladder', .5], [.6, 'ladder', .5]]);
// 45 «um ihn zu holen,»: Max salta del muro al lado alemán y aterriza agachado junto al balón
shot(51.97, 'R', 'punch', L => { town(L); const k = clamp(L.lt / .4); const c = put(max, lerp(-1.2, -3.2, k), lerp(8, 0, easeIn(k)), -28.2, -PI / 2 + .5);
  actuar(c, 0, [[0, k < 1 ? { aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lLx: .6, lRx: .2 } : { crouch: .35 * Math.exp(-(L.lt - .4) * 5), aLx: .7, aRx: .7, aLz: .4, aRz: .4, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: k < 1 ? 'shock' : 'determined', mouth: k < 1 ? 'o' : 'flat' });
  if (k >= 1 && L.lt < .55) SHAKE = .4; show(BALL, -7.8, .75, -30); cm([-12, 6, -14, -4.6, 3.8, -28.6, 44], [-11.5, 5.4, -16, -4.6, 3.6, -28.6, 42], L.k); sh(V(-4, 0, -28), 20); }, [[0, 'whoosh', .4], [.38, 'land', .8]]);
// 46 «traf ich einen Deutschen namens Jonas.»: Jonas tiene el balón y lo hace girar en un dedo; cartel JONAS
shot(52.66, 'F', null, L => { town(L); const j = put(jonas, -9, 0, -30.4, PI / 2 - .6); actuar(j, 0, [[0, { aRx: 2.2, aRz: -.15, aRe: .9, aLx: .3, aLz: -.4, aLe: 1.6, headX: -.08 }]], { T: L.T }); talk(j, L.T, 52.66, 54.12, 'smug');
  POST.push(() => { j.root.updateMatrixWorld(true); const hw = wpos(j.aR.hand); show(BALL, hw.x, hw.y + 1.6, hw.z); BALL.rotation.set(0, L.T * 18, 0); });
  badge('gold', 'JONAS', W / 2, H * .6, clamp((L.lt - .7) / .2), 1, 1.05); onFace(j, 5.6, -.2, .2, 40, L.k, 4.6); sh(V(-9, 0, -30), 20); }, [[0, 'spin', .4], [.7, 'pop', .45]]);
// 47 «Am Anfang haben wir uns gar nicht verstanden.»: Max y Jonas frente a frente, se miran raro; un «?» sobre cada uno
shot(54.47, 'S', null, L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .55), j = put(jonas, -9.6, 0, -29.2, PI / 2 - .55); show(BALL, -7, .75, -28);
  actuar(c, 0, [[0, GEST.shrug]], { T: L.T }); actuar(j, 0, [[0, { ...GEST.think }]], { T: L.T + 1 }); cara(c, L.T, { expr: 'sus', eyes: 'half', mouth: 'flat' }); cara(j, L.T + .5, { expr: 'sus', mouth: 'frown' });
  bubble(c, '?', clamp((L.lt - .3) / .15)); bubble(j, '?', clamp((L.lt - .55) / .15)); cm([-7, 6.2, -14, -7, 4.6, -28.8, 44], [-7.4, 6, -15.5, -7, 4.6, -28.8, 42], L.k); sh(V(-7, 0, -29), 20); }, [[0, 'crickets', .4], [.3, 'pop', .35]]);
// 48 «Er sagte ständig Sachen wie „Brötchen“,»: Jonas enseña un Brötchen con orgullo: BRÖTCHEN!
shot(56.21, 'Z', 'punch', L => { town(L); const j = put(jonas, -9.4, 0, -29.6, PI / 2 - .35); actuar(j, L.lt, [[0, { aRx: .4 }], [.1, { aRx: .85, aRz: -.45, aRe: .4, aLx: .3, lean: .06 }, { dur: .2 }]], { T: L.T }); talk(j, L.T, 56.21, 57.91, 'happy');
  POST.push(() => { j.root.updateMatrixWorld(true); const hw = wpos(j.aR.hand); show(BROT, hw.x, hw.y - .1, hw.z, j.root.rotation.y, 1.1); });
  bubble(j, 'BRÖTCHEN!', clamp((L.lt - 1.15) / .15)); onBody(j, 9, .35, .1, 40, L.k, 8, .2, 3.6); sh(V(-9, 0, -30), 20); }, [[0, 'paper', .4], [1.15, 'pop', .45]]);
// 49 «„Tüte“ und „Tschüss“,»: Jonas levanta una bolsa de plástico y se despide con la mano
shot(58.15, 'C', null, L => { town(L); const j = put(jonas, -9.4, 0, -29.6, PI / 2 - .7); attach(TUETE, j.aL.hand, [0, -.2, .3], [0, 0, 0], .9);
  actuar(j, 0, [[0, { aLx: .5, aLz: -.3, aLe: .2, aRx: 2.6, aRz: -.4, aRe: .6 + Math.sin(L.T * 12) * .35 }]], { T: L.T }); talk(j, L.T, 58.15, 58.89, 'happy');
  bubble(j, L.lt < .4 ? 'TÜTE!' : 'TSCHÜSS!', clamp(L.lt / .12)); onBody(j, 10, -.45, .12, 42, L.k, 8.8, -.3, 3.4); sh(V(-9, 0, -30), 20); }, [[0, 'plastic_bag', .5], [.4, 'pop', .4]]);
// 50 «und ich stand nur da,»: primer plano de Max, cara en blanco, parpadea; grillos
shot(59.14, 'F', 'slow', L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .75); actuar(c, 0, [[0, { aLx: 0, aRx: 0, headZ: Math.sin(L.T * 2) * .04 }]], { T: L.T }); cara(c, L.T, { expr: 'tired', eyes: (L.lt % .6) < .08 ? 'closed' : 'open', mouth: 'flat' });
  badge('tag', '…', W / 2, H * .6, clamp((L.lt - .2) / .2), 1, 1); onFace(c, 5.4, 0, .2, 38, L.k, 4.4); sh(V(-4, 0, -28), 18); }, [[0, 'crickets', .5], [.4, 'blink', .3]]);
// 51 «denn bei uns heißt das Semmel,»: Max saca una Semmel del bolsillo y la levanta: SEMMEL!
shot(60.03, 'W', 'punch', L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .3); actuar(c, L.lt, [[0, { aRx: .4 }], [.3, { aRx: 2.0, aRz: -.2, aRe: .5, aLx: .2, lean: .05 }, { dur: .2, anti: 1 }]], { T: L.T }); talk(c, L.T, 60.03, 61.29, 'smug');
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(SEMMEL, hw.x - .3, hw.y + .55, hw.z + .2, c.root.rotation.y, 1.2); });
  bubble(c, 'SEMMEL!', clamp((L.lt - .6) / .15)); onBody(c, 9, -.35, .1, 40, L.k, 8, -.2, 3.6); sh(V(-4, 0, -28), 20); }, [[0, 'whoosh', .3], [.6, 'pop', .45]]);
// 52 «Sackerl und Servus.»: Max enseña su bolsa (Sackerl) y saluda: SERVUS!; Jonas, al fondo, no entiende nada
shot(61.29, 'R', null, L => { town(L); const c = put(max, -4.2, 0, -28, -PI / 2 + 1.3), j = put(jonas, -9.6, 0, -30, PI / 2 - .2); attach(TUETE, c.aL.hand, [0, -.2, .3], [0, 0, 0], .9);
  actuar(c, 0, [[0, { aLx: .5, aLz: -.3, aLe: .2, aRx: 2.6, aRz: -.4, aRe: .6 + Math.sin(L.T * 12) * .35 }]], { T: L.T }); talk(c, L.T, 61.29, 62.34, 'happy');
  actuar(j, 0, [[0, GEST.shrug]], { T: L.T }); cara(j, L.T, { expr: 'sus', mouth: 'frown' });
  bubble(c, L.lt < .5 ? 'SACKERL!' : 'SERVUS!', clamp(L.lt / .12)); bubble(j, '???', clamp((L.lt - .45) / .15)); cm([-1, 6.4, -16, -6.6, 4.6, -29, 46], [-1.8, 6.2, -17.4, -6.6, 4.6, -29, 44], L.k); sh(V(-6, 0, -29), 22); }, [[0, 'plastic_bag', .45], [.5, 'pop', .4]]);
// 53 «Aber irgendwann wurden wir Freunde.»: atardecer: los dos sentados en un banco, chocan los puños y se ríen; FREUNDE
shot(62.51, 'I', 'slow', L => { town(L, { dusk: true }); show(BANK, -8, 0, -22, PI); const c = sit(max, -6.6, 2.3, -22.4, PI - .2, L), j = sit(jonas, -9.4, 2.3, -22.4, PI + .2, L);
  const f = clamp((L.lt - .4) / .25); actuar(c, 0, [[0, sitPose({ aLx: 1.3 * f + .3, aLz: .5 * f, aLe: .5 })]], { T: L.T, weight: false }); actuar(j, 0, [[0, sitPose({ aRx: 1.3 * f + .3, aRz: -.5 * f, aRe: .5 })]], { T: L.T, weight: false });
  laughF(c, L.T); laughF(j, L.T + .3); if (L.lt > .6) confetti(V(-8, 4, -23), L.t0 + .6, L.T, 30, .6);
  badge('gold', 'FREUNDE', W / 2, H * .19, clamp((L.lt - .7) / .2), 1, 1); cm([-8, 6.4, -36, -8, 4.4, -22.4, 44], [-9.5, 6, -34, -8, 4.4, -22.4, 40], L.k); sh(V(-8, 0, -22), 22); }, [[0, 'riser', .45], [.6, 'fist_bump', .6], [.7, 'laugh', .4], [1.3, 'impact', .5]]);
// ---------- d: pantallas, pánico, Zollhaus, sala de cámaras, mapa A/B/C, «Subjekt Max» (63,97 – 106,4 s) ----------
// Zollhaus en (12, 24) mirando a -x: puerta en (6.45, 24). Sala de cámaras KR (KRX): monitores al fondo z = -17.4, mesa z = -9.
// Sala del mapa MR (MRX): pantalla z = -16, consola z = 0, puertas en x = ±22.7, z = 4.
const HIDCAM = P_(new THREE.Group()); { box(1.2, .7, .9, mat(0xf4f4f4), .2, HIDCAM, 0, 0, 0); cyl(.25, .25, .3, mat(0x111111), 10, HIDCAM, 0, 0, .55).rotation.x = PI / 2; HIDCAM.userData.led = sphere(.09, glowM(0xff2020, 3), HIDCAM, .4, .22, .46, 6, 4); }
const scrOn = (i, draw) => { const q = GS.SCR[i]; draw(q.cv.getContext('2d'), 800, 450); q.tx.needsUpdate = true; };
const noise = (c, w, h, T) => { c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, w, h); for (let k = 0; k < 260; k++) { const r = RNG(k + Math.floor(T * 30) * 977); c.fillStyle = `rgba(255,255,255,${(r() * .5).toFixed(2)})`; c.fillRect(r() * w, r() * h, 6 + r() * 30, 3); } };
const warnBoth = (k, T) => { for (const i of [0, 1]) scrOn(i, (c, w, h) => drawWarn(c, w, h, k, T)); };
const mapK = (L, stage, k, scroll = 0) => { drawCityMap(MR.cv.getContext('2d'), 1280, 720, stage, k, L.T, scroll); MR.tx.needsUpdate = true; };
const pairKR = (L, o = {}) => { const c = put(max, KRX - 4.6, 0, -2.4, PI + (o.a ?? .25)), j = put(jonas, KRX + 4.6, 0, -2.4, PI - (o.a ?? .25)); feeds(L.T); return [c, j]; };
const pairMR = (L, o = {}) => { const c = put(max, MRX - 2.6, 0, 6, PI + (o.a ?? .3)), j = put(jonas, MRX + 2.6, 0, 6, PI - (o.a ?? .3)); return [c, j]; };
const lightFace = (c, j, T) => { for (const ch of [c, j]) cara(ch, T, { expr: 'shock', mouth: 'o' }); };

// 54 «Bis eines Morgens plötzlich»: amanecer sobre la ciudad partida; las dos pantallas gigantes saltan de negro a estática
shot(63.97, 'Z', null, L => { town(L, { morning: true, noScreens: true }); for (const i of [0, 1]) scrOn(i, (c, w, h) => L.lt < .5 ? (c.fillStyle = '#050507', c.fillRect(0, 0, w, h)) : noise(c, w, h, L.T));
  crowdAt(L, -18, -26, 5, 3, 9, 31, { list: DE, mode: 'talk' }); crowdAt(L, 18, -26, 5, 3, 9, 32, { list: AT, mode: 'talk' });
  cm([0, 40, 40, -8, 10, -42, 54], [-2, 24, 12, -10, 14, -44, 50], L.k, easeOut); sh(V(0, 0, -30), 70); }, [[0, 'birds', .4], [.5, 'tv_static', .6]]);
// 55 «jeder Bildschirm der Stadt anging»: la pantalla alemana se enciende en rojo; los vecinos se giran y miran hacia arriba
shot(65.03, 'S', 'punch', L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(0, L.T); const p = wpos(GS.SCR[0].m);
  crowdAt(L, -22, -30, 6, 3, 8, 33, { list: DE, mode: 'shock', face: V(-24, 16, -46) }); crowdAt(L, 22, -30, 4, 3, 8, 34, { list: AT, mode: 'point', face: V(24, 16, -46) });
  cm([p.x + 8.5, 7, p.z + 24, p.x, 14, p.z, 54], [p.x + 7.5, 8, p.z + 21, p.x, 15, p.z, 52], L.k); sh(V(-22, 0, -32), 30); }, [[0, 'power_on', .6], [.2, 'alarm', .35]]);
// 56 «und eine Nachricht erschien:»: Max y Jonas, delante de la pantalla, levantan la vista; el texto empieza a escribirse
shot(66.72, 'C', null, L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(clamp(L.lt / 1.2) * .25, L.T); const c = put(max, -21, 0, -26, -.25), j = put(jonas, -25.5, 0, -27, .25);
  for (const ch of [c, j]) actuar(ch, 0, [[0, { headX: -.35, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' });
  cm([-23, 5.5, -12, -23.5, 9, -32, 50], [-23, 5.2, -14, -23.5, 9.5, -32, 48], L.k); sh(V(-23, 0, -27), 22); }, [[0, 'typing', .45]]);
// 57 «„Die Grenze wird heute Nacht»: primer plano de la pantalla: WARNUNG, el texto se escribe letra a letra; zoom lento
shot(67.90, 'F', 'slow', L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(.25 + clamp(L.lt / .9) * .45, L.T); const p = wpos(GS.SCR[0].m);
  cm([p.x + 3, 15, p.z + 24, p.x, 17, p.z, 44], [p.x + 2, 16.5, p.z + 17, p.x, 17, p.z, 42], L.k); sh(V(-24, 0, -40), 30); }, [[0, 'riser', .5], [.1, 'typing', .45]]);
// 58 «für immer geschlossen.“»: el Schlagbaum cae de golpe y un guardia pasa una cadena con candado; FÜR IMMER GESCHLOSSEN
shot(68.84, 'Z', 'punch', L => { town(L, { morning: true }); warnBoth(1, L.T); const k = clamp(L.lt / .25); armDrop(easeIn(k)); if (k >= 1 && L.lt < .45) SHAKE = .5;
  const w = put(WA[1], 3.6, 0, 22, 2.5); actuar(w, 0, [[0, { aRx: 1.3, aRz: -.1, aRe: .6, aLx: 1.3, aLe: .6, lean: .1 }]], { T: L.T }); cara(w, L.T, { expr: 'determined', mouth: 'flat' });
  badge('red', 'FÜR IMMER GESCHLOSSEN', W / 2, H * .19, clamp((L.lt - .25) / .15), 1, .85); cm([7, 6.5, 10, 0, 4, 22, 44], [6.4, 6.2, 11.5, 0, 4, 22, 42], L.k); sh(V(0, 0, 22), 24); }, [[0, 'whoosh', .4], [.24, 'barrier_slam', .9], [.4, 'chain', .5], [.5, 'impact', .6]]);
// 59 «Alle gerieten in Panik,»: la gente corre por los dos lados del muro; caos y temblor
shot(69.81, 'W', null, L => { town(L, { morning: true }); warnBoth(1, L.T); crowdAt(L, -10, -6, 8, 3, 12, 35, { list: DE, mode: 'run', speed: 8, dir: PI / 2, expr: 'shock' }); crowdAt(L, 10, -6, 8, 3, 12, 36, { list: AT, mode: 'run', speed: 8, dir: -PI / 2, expr: 'shock' });
  SHAKE = .25; badge('red', 'PANIK!', W / 2, H * .19, clamp(L.lt / .15), 1, 1); cm([5, 14, 26, 0, 4, -6, 54], [3, 12, 22, 0, 4, -6, 52], L.k); sh(V(0, 0, -6), 40); }, [[0, 'crowd_panic', .5], [.3, 'alarm', .35]]);
// 60 «denn wer auf der falschen Seite erwischt wird,»: un guardia austriaco agarra del brazo a un alemán que está en el lado equivocado; pito
shot(70.97, 'S', 'punch', L => { town(L, { morning: true }); warnBoth(1, L.T); const v = put(DE[2], 7.4, 0, -12, -.4), w = put(WA[3], 10, 0, -13.2, -PI / 2 + .2);
  actuar(v, L.lt, [[0, GEST.recoil], [.3, { aLx: 1.4, aLz: -.3, aLe: .2, aRx: .4, lean: -.15 }, { dur: .2 }]], { T: L.T }); cara(v, L.T, { expr: 'shock', mouth: 'o' });
  attach(WHISTLE, w.aL.hand, [0, -.4, .3], [0, 0, 0]); actuar(w, 0, [[0, { aRx: 1.5, aRz: .15, aRe: .2, aLx: 2.3, aLz: -.4, aLe: 2.2 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: 'o' });
  badge('red', 'FALSCHE SEITE!', W / 2, H * .19, clamp((L.lt - .2) / .15), 1, .85); cm([9.6, 6.4, 2, 8.6, 4.6, -12.5, 44], [9.4, 6.2, 0, 8.6, 4.6, -12.5, 42], L.k); sh(V(8.6, 0, -12.5), 20); }, [[0, 'whistle', .8], [.3, 'grab', .5]]);
// 61 «sitzt dort für immer fest.»: un alemán atrapado en el lado austriaco pone la mano en el cristal; al otro lado, su hija pone la suya
shot(72.58, 'F', 'slow', L => { town(L, { morning: true }); warnBoth(1, L.T); const a = put(DE[3], 1.3, 0, -36, -PI / 2 + 1.1), b = put(DE[9], -1.4, 0, -36.2, PI / 2 - 1.1);
  for (const c of [a, b]) actuar(c, 0, [[0, { aRx: 1.55, aRz: -.1, aRe: .15, lean: .08, headX: .1 }]], { T: L.T }); cara(a, L.T, { expr: 'sad', mouth: 'frown' }); cara(b, L.T, { expr: 'sad', mouth: 'frown' });
  badge('tag', 'FÜR IMMER', W / 2, H * .19, clamp((L.lt - .3) / .2), 1, .9); cm([1.6, 5.8, -25, 0, 4.8, -36, 42], [1.5, 5.6, -26.5, 0, 4.8, -36, 38], L.k); sh(V(0, 0, -36), 20); }, [[0, 'riser', .45], [.3, 'glass_knock', .3], [.9, 'impact', .4]]);
// 62 «Also beschlossen Jonas und ich»: atardecer junto al Schlagbaum cerrado: Max (lado AT) y Jonas (lado DE) se miran y asienten
shot(73.94, 'R', null, L => { town(L, { dusk: true }); armDrop(1); const c = put(max, 2.4, 0, 12, -PI / 2 + .6), j = put(jonas, -2.4, 0, 12, PI / 2 - .6); const nod = Math.max(0, Math.sin(L.lt * 7)) * .25;
  actuar(c, 0, [[0, { headX: nod, aLx: .3, aRx: 1.0, aRz: .3, aRe: 1.6 }]], { T: L.T }); actuar(j, 0, [[0, { headX: nod, ...GEST.fists }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); cara(j, L.T, { expr: 'determined', mouth: 'flat' });
  cm([.6, 8.4, 23, 0, 5.2, 12, 44], [.4, 8, 21.5, 0, 5.2, 12, 42], L.k); sh(V(0, 0, 12), 20); }, [[0, 'wind', .4], [.4, 'heartbeat', .5]]);
// 63 «herauszufinden, wer dahintersteckt.»: la cámara del poste del Zollhaus gira hacia ellos; zoom al piloto rojo: WER?
shot(75.29, 'Z', 'slow', L => { town(L, { dusk: true }); const p = V(12 + 3, 20.6, 24 + 5.8); cm([p.x - 12, p.y - 6, p.z + 2, p.x, p.y, p.z, 44], [p.x - 4.5, p.y - 1.5, p.z + .6, p.x, p.y, p.z, 40], L.k, easeIn);
  badge('red', 'WER?', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, 1.2); sh(V(12, 0, 24), 30); }, [[0, 'riser', .5], [.2, 'servo', .4], [.86, 'impact', .6]]);
// 64 «Wir schlichen uns in das Zollhaus»: de noche, los dos avanzan agachados hacia la puerta del Zollhaus
shot(76.97, 'W', null, L => { town(L, { night: true }); const d = L.lt * 1.6; const c = put(max, 1.8 + d, 0, 19.4 + d * .3, PI / 2 - .5), j = put(jonas, -.4 + d, 0, 21.2 + d * .3, PI / 2 - .5);
  for (const ch of [c, j]) actuar(ch, 0, [[0, { ...GEST.sneak, lLx: Math.sin(L.T * 6) * .3, lRx: -Math.sin(L.T * 6) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' });
  cm([5.4, 5.6, 38, 3.4, 3.6, 21, 46], [5.6, 5.4, 36, 4.6, 3.6, 21.6, 44], L.k); sh(V(4, 0, 21), 22); }, [[0, 'sneak_steps', .45], [.5, 'owl', .25]]);
// 65 «direkt an der Wand»: plano amplio nocturno: el Zollhaus pegado al muro de cristal, la puerta se abre y sale luz
shot(78.47, 'C', null, L => { town(L, { night: true }); const c = put(max, 5.4, 0, 23, PI / 2 + .9), j = put(jonas, 5.2, 0, 25.6, PI / 2 + .6);
  for (const ch of [c, j]) actuar(ch, 0, [[0, GEST.sneak]], { T: L.T }); cara(c, L.T, { expr: 'sus' }); cara(j, L.T, { expr: 'sus' });
  cm([4, 7.6, 46, 5.5, 4.5, 24, 48], [4.4, 7.2, 43, 5.5, 4.5, 24, 46], L.k); sh(V(4, 0, 24), 36); }, [[0, 'door_creak', .6]]);
// 66 «und fanden einen versteckten Raum»: travelling entrando por la puerta a una sala oscura llena de pantallas
shot(79.52, 'I', null, L => { kontrollS(L); const [c, j] = pairKR(L, { a: 0 }); c.root.position.set(KRX + 4, 0, 4); j.root.position.set(KRX + 7.4, 0, 5.4); c.root.rotation.y = j.root.rotation.y = PI - .9;
  for (const ch of [c, j]) actuar(ch, 0, [[0, { headX: -.15, aLx: .3, aRx: .3 }]], { T: L.T }); lightFace(c, j, L.T);
  cm([KRX + 16, 8, 16, KRX - 2, 8, -8, 50], [KRX + 13, 8, 13, KRX - 2, 8.5, -10, 48], L.k); sh(V(KRX, 0, 4), 30); }, [[0, 'door_open', .5], [.3, 'hum', .5]]);
// 67 «voller Kameras.»: el muro de monitores: 28 cámaras en directo; Max y Jonas boquiabiertos delante
shot(80.69, 'Z', 'punch', L => { kontrollS(L); feeds(L.T);
  badge('num', '28', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, 1); cm([KRX - 6, 7, 8, KRX, 11, -17, 50], [KRX - 4, 7.5, 6, KRX, 11, -17, 48], L.k); sh(V(KRX, 0, -4), 30); }, [[0, 'tv_static', .4], [.2, 'beep', .4]]);
// 68 «Aber was wir auf den Monitoren sahen,»: primer plano de Max iluminado de azul por los monitores
shot(81.61, 'S', null, L => { kontrollS(L); const [c, j] = pairKR(L); cara(c, L.T, { expr: 'sus', eyes: 'open', mouth: 'flat' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' }); actuar(c, 0, [[0, { headY: Math.sin(L.T * 2) * .25 }]], { T: L.T });
  onFace(c, 5, 0, .2, 38, L.k, 4.2); sh(V(KRX, 0, -2), 20); }, [[0, 'hum', .4], [.6, 'beep', .3]]);
// 69 «ergab überhaupt keinen Sinn.»: Jonas se rasca la cabeza: KEINEN SINN
shot(83.19, 'R', null, L => { kontrollS(L); const [c, j] = pairKR(L); actuar(j, 0, [[0, { aRx: 2.7, aRz: -.6, aRe: 1.9, headZ: Math.sin(L.T * 6) * .1 }]], { T: L.T }); cara(j, L.T, { expr: 'sus', mouth: 'frown' }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  bubble(j, '?!', clamp((L.lt - .2) / .15)); badge('tag', 'KEINEN SINN', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, .9); j.root.rotation.y = PI - 1.3; onFace(j, 5.6, 0, .3, 42, L.k, 4.6); sh(V(KRX + 2, 0, -2), 20); }, [[0, 'confused', .4]]);
// 70 «Da waren Kameras in jeder Straße,»: barrido por la fila de monitores con calles
shot(84.38, 'W', null, L => { kontrollS(L); feeds(L.T); const x = lerp(-14, -2, L.k); cm([KRX + x, 6.6, -8, KRX + x, 6.4, -17.4, 44], [KRX + x + 1, 6.6, -8.4, KRX + x + 1, 6.4, -17.4, 42], L.k); sh(V(KRX, 0, -10), 30); badge('tag', 'JEDE STRASSE', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, .9); }, [[0, 'whoosh', .4], [.3, 'camera_shutter', .4]]);
// 71 «in jedem Haus»: subida por los monitores con interiores de casas
shot(85.97, 'S', 'punch', L => { kontrollS(L); feeds(L.T); cm([KRX + 6.4, 8, -12, KRX + 6.4, 10.3, -17.4, 38], [KRX + 6.4, 10, -12.4, KRX + 6.4, 12.3, -17.4, 36], L.k); sh(V(KRX, 0, -10), 30); badge('tag', 'JEDES HAUS', W / 2, H * .62, clamp((L.lt - .1) / .15), 1, .9); }, [[0, 'camera_shutter', .5]]);
// 72 «und sogar in unseren Kinderzimmern.»: el cuarto de Max: zoom a una cámara escondida en la esquina con el piloto rojo
shot(86.61, 'Z', 'slow', L => { zimmerS(L); renderer.toneMappingExposure = .8; const p = V(MZX + 13.6, 14.6, -9.8); show(HIDCAM, p.x, p.y, p.z, -PI / 4 - .2); HIDCAM.userData.led.material.emissiveIntensity = Math.sin(L.T * 8) > 0 ? 4 : .3;
  cm([MZX - 2, 8, 6, p.x, p.y, p.z, 50], [p.x - 4, p.y - 1.8, p.z + 4.2, p.x, p.y, p.z, 42], L.k, easeIn); badge('red', 'KINDERZIMMER', W / 2, H * .62, clamp((L.lt - .6) / .2), 1, .9); sh(V(MZX, 0, 0), 30); }, [[0, 'riser', .5], [.6, 'beep', .4], [1.25, 'impact', .6]]);
// 73 «Dann fiel mir etwas noch Seltsameres auf.»: Max se gira despacio hacia una puerta entreabierta de la que sale luz azul
shot(87.92, 'F', 'slow', L => { kontrollS(L); const [c, j] = pairKR(L); const t = clamp(L.lt / 1.2); c.root.rotation.y = PI + .25 - t * 1.6; cara(c, L.T, { expr: 'sus', eyes: 'open', mouth: 'flat' }); cara(j, L.T, { expr: 'sus' });
  onFace(c, 5.6, 0, -.3, 40, L.k, 4.4); sh(V(KRX, 0, -2), 20); }, [[0, 'riser', .5], [.9, 'impact', .5]]);
// 74 «Ein riesiger Bildschirm»: la sala del mapa: pantalla gigante y los dos, pequeños, delante
shot(89.76, 'I', 'punch', L => { kartenS(L); mapK(L, 0, 1);
  cm([MRX + 15, 8, 15.5, MRX, 11, -10, 54], [MRX + 11, 9, 14.5, MRX, 12, -12, 52], L.k); sh(V(MRX, 0, 0), 40); }, [[0, 'whoosh', .4], [.2, 'power_on', .5]]);
// 75 «zeigte eine Karte unserer Stadt,»: el mapa: el muro en medio, DEUTSCHLAND y ÖSTERREICH
shot(91.16, 'S', null, L => { kartenS(L); mapK(L, 0, 1); cm([MRX - 4, 11, 6, MRX, 12.5, -16, 50], [MRX - 2, 12, 2, MRX, 12.5, -16, 48], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'beep', .4]]);
// 76 «aber da stand nicht Deutschland und Österreich.»: los nombres se tachan en rojo; Max retrocede
shot(92.27, 'C', 'punch', L => { kartenS(L); mapK(L, 1, clamp(L.lt / .6)); const [c, j] = pairMR(L, { a: .2 }); actuar(c, L.lt, [[0, { aLx: .3, aRx: .3 }], [.3, GEST.recoil, { dur: .2 }]], { T: L.T }); lightFace(c, j, L.T);
  badge('red', 'NICHT DEUTSCHLAND?!', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, .8); onFace(c, 5.4, 0, .2, 40, L.k, 4.6); sh(V(MRX, 0, 6), 20); }, [[0, 'buzzer_no', .5], [.3, 'marker', .4]]);
// 77 «Da stand Versuch A und Versuch B.»: aparecen VERSUCH A (lado alemán) y VERSUCH B (lado austriaco)
shot(94.07, 'Z', null, L => { kartenS(L); mapK(L, 2, clamp(L.lt / .9)); cm([MRX, 12, 4, MRX, 12.5, -16, 48], [MRX, 12.5, 1, MRX, 12.5, -16, 46], L.k); sh(V(MRX, 0, -10), 40);
  badge('gold', 'VERSUCH A + B', W / 2, H * .62, clamp((L.lt - .9) / .2), 1, .85); }, [[0, 'pop', .4], [.5, 'pop', .4]]);
// 78 «Und unter unserer Stadt war noch ein riesiger Bereich,»: el mapa baja: bajo la ciudad aparece una zona enorme sin nombre
shot(95.86, 'W', 'slow', L => { kartenS(L); mapK(L, 3, 1, easeInOut(clamp(L.lt / 1.8))); cm([MRX + 2, 12, 6, MRX, 12, -16, 50], [MRX + 1, 11, 2, MRX, 11.5, -16, 46], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'riser', .5], [.2, 'rumble', .4]]);
// 79 «den wir noch nie gesehen hatten.»: los dos, iluminados por la pantalla, con la boca abierta
shot(97.99, 'F', null, L => { kartenS(L); mapK(L, 3, 1, 1); const [c, j] = pairMR(L, { a: .2 }); lightFace(c, j, L.T); for (const ch of [c, j]) actuar(ch, 0, [[0, { aLx: .4, aRx: .4, lean: -.08, headX: -.1 }]], { T: L.T });
  cm([MRX, 7, -6, MRX, 5.6, 6, 46], [MRX, 6.8, -4.5, MRX, 5.6, 6, 44], L.k); sh(V(MRX, 0, 6), 20); }, [[0, 'gasp', .5]]);
// 80 «Darauf stand: Versuch C.»: VERSUCH C aparece en grande con golpe; zoom lento + viñeta
shot(99.13, 'Z', 'slow', L => { kartenS(L); mapK(L, 4, clamp((L.lt - .7) / .4), 1); cm([MRX, 11, 6, MRX, 11, -16, 50], [MRX, 11, -2, MRX, 11, -16, 44], L.k, easeIn); sh(V(MRX, 0, -10), 40); }, [[0, 'riser', .55], [.9, 'impact', .8]]);
// 81 «Plötzlich kam eine Stimme aus den Lautsprechern:»: el altavoz del techo: su piloto parpadea en rojo; alarma
shot(100.44, 'S', 'punch', L => { kartenS(L, 1); mapK(L, 4, 1, 1); const s = wpos(MR.SPK[1].sp); cm([s.x - 6, s.y - 4, s.z + 9, s.x, s.y, s.z, 44], [s.x - 4.6, s.y - 3, s.z + 7, s.x, s.y, s.z, 42], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'alarm', .5], [.4, 'speaker_crackle', .5]]);
// 82 «„Subjekt Max hat die dritte Zone entdeckt.“»: la pantalla gigante cambia a la ficha de Max: SUBJEKT MAX; Max se da la vuelta, en shock
shot(102.36, 'C', 'slow', L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, clamp(L.lt / .8)); MR.tx.needsUpdate = true; const [c, j] = pairMR(L); const tr = easeInOut(clamp((L.lt - .2) / .5)); c.root.rotation.y = lerp(PI + .3, .35, tr); j.root.rotation.y = lerp(PI - .3, -.35, tr); lightFace(c, j, L.T); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); actuar(j, 0, [[0, GEST.shock]], { T: L.T + 1 });
  cm([MRX + 4, 6.5, 16, MRX, 9, -10, 54], [MRX + 3, 7, 15, MRX, 9.5, -12, 52], L.k); sh(V(MRX, 0, 4), 30); }, [[0, 'riser', .5], [.2, 'robot_voice', .5], [1.5, 'impact', .7]]);
// 83 «Und dann verriegelten sich alle Türen»: la puerta blindada se cierra de golpe y el piloto pasa de verde a rojo
shot(104.32, 'Z', 'punch', L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, 1); MR.tx.needsUpdate = true; const D = MR.DOORS[0]; const k = clamp(L.lt / .3); D.lk.material.color.setHex(k >= 1 ? 0xff2020 : 0x3aff6a); D.lk.material.emissive?.setHex(k >= 1 ? 0xff2020 : 0x3aff6a);
  if (k >= 1 && L.lt < .55) SHAKE = .6; badge('red', 'VERRIEGELT', W / 2, H * .19, clamp((L.lt - .3) / .15), 1, 1); const p = wpos(D.lk); cm([MRX - 6, 8, p.z + 8, p.x, 6, p.z, 54], [MRX - 9, 7.6, p.z + 6, p.x, 6, p.z, 50], L.k); sh(V(MRX - 20, 0, 4), 20); }, [[0, 'door_slam', .9], [.3, 'lock_click', .7], [.5, 'alarm', .4]]);
// 84 «im Raum.»: Max y Jonas espalda con espalda en la sala roja; la cámara se aleja hasta el final
shot(105.85, 'F', null, L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, 1); MR.tx.needsUpdate = true; for (const D of MR.DOORS) { D.lk.material.color.setHex(0xff2020); D.lk.material.emissive?.setHex(0xff2020); }
  const c = put(max, MRX - .3, 0, 8, -PI / 2 + .9), j = put(jonas, MRX + 2.1, 0, 8, PI / 2 - .9); for (const ch of [c, j]) actuar(ch, 0, [[0, GEST.brace]], { T: L.T }); lightFace(c, j, L.T);
  cm([MRX + .9, 5, 15, MRX + .9, 3.4, 8, 56], [MRX + .9, 7.5, 16.4, MRX + .9, 3.8, 6, 66], L.k, easeOut); sh(V(MRX, 0, 8), 20); }, [[0, 'heartbeat', .6], [.2, 'alarm', .4]]);
// ---------- portadas (fuera del vídeo) ----------
// Tipografía nueva para este vídeo: Bangers (cómic), con Lilita para la línea pequeña. Pegatinas 2D por encima, AO y luz de tarde.
function strokeTxt(t, x, y, size, font, fill, stroke, lw, rot = 0, maxW = W * .9) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, maxW / tw); c.scale(k, k); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function tagBox(t, x, y, size, bg, fg, rot = 0) { const c = octx; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Lilita`; const w = c.measureText(t).width + size * .9, h = size * 1.35; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, h * .3); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * .26); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, 3); c.restore(); }
function finishCover() { grade.uniforms.sharp.value = 1.5; grade.uniforms.vig.value = .6; grade.uniforms.sat.value = 1.55; grade.uniforms.blurAmt.value = 0; grade.uniforms.flash.value = 0; camera.updateProjectionMatrix();
  sky.sky.position.copy(camera.position); ao.enabled = true; bokeh.enabled = false; composer.render(); ao.enabled = false; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.imageSmoothingQuality = 'high'; octx.drawImage(renderer.domElement, 0, 0, W, H); }
function ringMark(x, y, rx, ry, col = '#ff1a2e') { const c = octx; c.save(); c.lineWidth = 18; c.strokeStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(x, y, rx, ry, -.06, .25, 6.05); c.stroke(); c.restore(); }
function sparkle(x, y, r, col = '#fff6c0') { const c = octx; c.save(); c.translate(x, y); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.restore(); }
function flagSticker(kind, x, y, w, rot) { const c = octx, h = w * .62; c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.fillStyle = '#fff'; c.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20); c.shadowColor = 'transparent';
  const cols = kind === 'de' ? ['#111111', '#dd0000', '#ffce00'] : ['#c8102e', '#ffffff', '#c8102e']; cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-w / 2, -h / 2 + i * h / 3, w, h / 3 + 1); }); c.restore(); }

// 1: en el hueco del Schlagbaum: Max en el centro, alemanes con banderas a la izquierda y austriacos a la derecha gritándose a través de él.
// 2: las dos pantallas gigantes en rojo «DIE GRENZE WIRD … GESCHLOSSEN»; Max y Jonas, uno a cada lado del cristal, con las manos en el vidrio.
window.renderCover = async v => { await document.fonts.load('80px Bang'); await document.fonts.load('80px Lilita'); out.width = 2 * W; out.height = 2 * H; octx.setTransform(2, 0, 0, 2, 0, 0); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
  const T = 20.3, L = { T, lt: 1, k: 1, t0: 20, t1: 21 }; hideAll(); BAD_.length = 0; BIRDSON = 0; DOF = 0;
  if (v === 0) { town(L, { dusk: true, noVI: true }); GS.SB.visible = false; const p = V(0, 0, 24.5);
    const m = put(max, p.x, 0, p.z, .42); actuar(m, 0, [[0, { ...GEST.shock, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', mouth: 'o', noBlink: 1 });
    [[-1, DE], [1, AT]].forEach(([s, list]) => [[3.4, 21.5], [6.2, 23.6], [4.8, 18.4], [8.6, 20.2], [10.6, 17]].forEach(([dx, z], i) => { const c = put(list[i + 3], s * dx, 0, z, -s * .55); flagWave(c, s < 0 ? 'de' : 'at', L, i, { l: i % 2 === 0 }); cara(c, T + i, { expr: 'angry', eyes: 'angry', mouth: i % 2 ? 'talk_wide' : 'grimace', noBlink: 1 }); }));
    cam([p.x + 6.4, 5.6, p.z + 14], [p.x - .4, 4.9, p.z], 44); sh(V(0, 0, 22), 30); FACES.push(m); clearFaces();
    finishCover();
    const hd = proj(hp(m).add(V(0, .3, 0))), ft = proj(V(p.x, 0, p.z)); ringMark(hd[0], hd[1] + (ft[1] - hd[1]) * .3, 165, (ft[1] - hd[1]) * .52);
    strokeTxt('IN DIESER STADT', W / 2, H * .17, 104, 'Bang', ['#ffffff', '#dfe8ff'], '#0d1030', 24, -.02);
    flagSticker('de', W * .17, H * .255, 120, -.12); flagSticker('at', W * .83, H * .255, 120, .12);
    strokeTxt('LINKS DEUTSCH', W / 2, H * .25, 120, 'Bang', ['#ffe066', '#ffb000'], '#2a1400', 26, -.02, W * .62);
    strokeTxt('RECHTS ÖSTERREICH', W / 2, H * .315, 116, 'Bang', ['#ffffff', '#ffb8b8'], '#5a0010', 26, .015, W * .74);
    tagBox('…und ich bin dazwischen', W / 2, H * .8, 64, '#ffd23f', '#14143a', -.02);
    sparkle(W * .08, H * .16, 26); sparkle(W * .92, H * .19, 22);
  } else { town(L, { dusk: true, noScreens: true, noBunt: true }); for (const i of [0, 1]) { const q = GS.SCR[i]; drawWarn(q.cv.getContext('2d'), 800, 450, 1, 0.07); q.tx.needsUpdate = true; } GS.SB.visible = false;
    const m = put(max, -21.4, 0, -31.5, .05), j = put(jonas, -25, 0, -31, .2);
    actuar(m, 0, [[0, { ...GEST.shock }]], { T }); actuar(j, 0, [[0, { aRx: 2.6, aRz: -.1, aRe: .2, aLx: .4, headX: -.05 }]], { T }); cara(m, T, { expr: 'shock', mouth: 'o', noBlink: 1 }); cara(j, T, { expr: 'shock', mouth: 'grimace', noBlink: 1 });
    cam([-22.6, 5.8, -17], [-23.6, 8.8, -46], 54); sh(V(-23, 0, -31), 30); FACES.push(m, j); clearFaces();
    finishCover();
    strokeTxt('IN DIESER STADT', W / 2, H * .47, 104, 'Bang', ['#ffffff', '#ffe2e2'], '#2a0008', 24, -.02);
    strokeTxt('GRENZE ZU!', W / 2, H * .82, 160, 'Bang', ['#ff6a6a', '#d0001a'], '#2a0000', 30, .02); sparkle(W * .1, H * .64, 24); sparkle(W * .9, H * .7, 20); } };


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
CUES.push({ t: 0, s: 'zoom_fast', g: .9 }); CUES.push({ t: 0, s: 'ding_reveal', g: .5 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; updFlags(T); NUBEN.update(T); s.fn(L); while (POST.length) POST.shift()(); clearFaces();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? .85); grade.uniforms.sat.value = +(QS.get('sat') ?? 1.2); grade.uniforms.sharp.value = .45; grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .3); bloom.strength = Math.max(bloom.strength, .22); bloom.threshold = .8; ao.enabled = QS.get('ao') !== '0'; DOF = 1; }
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
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .4);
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
window.DBG = { applyPose, hp, felix, renderer, composer, bloom, sun, grade, scene, camera };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
