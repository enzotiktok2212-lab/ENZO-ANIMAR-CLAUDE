// WOLKE — «In dieser Stadt bekommt jeder an seinem 18. Geburtstag eine Vape.» Sin vape no hay aire; sabores según el hambre; el Vape-Tag premia la nube más grande.
// Yo (Flocke) tengo la nube más pequeña; me roban el Pfirsich-Turbo (fue mi hermano mayor, que entrenaba); su nube lo sube al cielo y le salvo con una escalera de nubes pequeñas.
// Motor: el de namen/ebbe/schutzengel (cielo con nubes, AO, DOF, supermuestreo, sombras 4096) + humo de partículas de dampf + físicas (melocotones que caen y rebotan, papá que sale volando).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs, giebelHaus } from './ebwelt.js';
import { rufingen, drawRanking, strasse, euroCoin, sign, baum } from './nwelt.js';
import { vape, holdVape, smokePool, vapePhase, armVape } from './vape.js';
import { kinderzimmer, kueche } from './swelt.js';
import { fenster } from './dwelt.js';
import { fest } from './engwelt.js';
import { pigeon, kalender } from './stwelt.js';
import { makePapa, makeOma } from './gvolk.js';
import { makeFlocke, makeBruder, makeMarlon } from './wvolk.js';
import { makeMama, makeGenau } from './nvolk.js';
import { makeExtra } from './ecast.js';
import { partyHat, cake, gift, balloons } from './hsets.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';

await document.fonts.load('700 40px Cap'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 116.1, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
console.log('t0', performance.now()|0); const ENVS = skyEnvs(renderer); console.log('envs', performance.now()|0); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const SKY = skyDome(); scene.add(SKY);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.castShadow = true; const SMS = +(QS.get('sm') ?? 4096); sun.shadow.mapSize.set(SMS, SMS); sun.shadow.bias = -.0002; sun.shadow.normalBias = .08; sun.shadow.radius = 1.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const LP = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffb060, 0, 60, 1.6); scene.add(l); return l; });
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF, OP = 1.8 * SS * OLF;
// ---------- escenarios ----------
// Rufingen (x = 0): plaza; RATHAUS en z = -66 (fachada z ≈ -48, pantalla en (0, 17, -45.4)); escenario del Vape-Tag en z = -30 (suelo y = 4, atril en (0, 4.2, -26)); fuente (0, 22).
// Casa con ventana (FX): fachada mira a +z, hueco x ∈ [-4, 4], y ∈ [8, 15]; cuarto detrás (suelo y = 7.6, z ∈ [-20, 0]).
// Mi cuarto (KX) y el de Marlon (MX): kinderzimmer (cama x = -9, ventana fondo (4, 9, -12), puerta x = 15). Cocina (UX): mesa (0, 0). Cueva (HX): stollen dentro (z < 0). Calle (SX).
const FX = 1500, KX = 3000, MX = 3600, UX = 4200, HX = 5200, SX = 6400;
const RF = rufingen(scene), FE = fenster(scene, FX), KZ = kinderzimmer(scene, KX), MZ = kinderzimmer(scene, MX, { lena: true }), KU = kueche(scene, UX), ST = strasse(scene, SX);
const FEST = fest(RF.g); FEST.g.position.set(0, 0, -26);
// la casa de la ventana necesita calle: césped, acera, calzada, casas vecinas a los lados y enfrente, árboles
{ const g = FE.g; const gr = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), mat(0x5a9a46, { roughness: 1 })); gr.rotation.x = -PI / 2; gr.position.set(0, -.04, 60); gr.receiveShadow = true; g.add(gr);
  const sw = new THREE.Mesh(new THREE.PlaneGeometry(300, 10), mat(0xc8c0b4, { roughness: .9 })); sw.rotation.x = -PI / 2; sw.position.set(0, .02, 24); sw.receiveShadow = true; g.add(sw);
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(300, 16), mat(0x45454c, { roughness: .75 })); rd.rotation.x = -PI / 2; rd.position.set(0, .03, 37); rd.receiveShadow = true; g.add(rd);
  for (let k = -3; k <= 3; k++) giebelHaus(g, k * 22, 66, { w: 18, d: 16, fl: 2 + (k % 2 === 0), seed: 500 + k, ry: PI, tile2: k % 2 === 0 });
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) giebelHaus(g, s * (32 + k * 22), -6, { w: 18, d: 16, fl: 2 + (k % 2), seed: 520 + k * 2 + (s > 0), ry: 0, rose: k === 0 });
  for (let k = -4; k <= 4; k++) if (Math.abs(k) > 1) baum(g, k * 12, 28, .8, 600 + k); }
console.log('sets', performance.now()|0);
const SETS = { RF: RF.g, FE: FE.g, KZ: KZ.g, MZ: MZ.g, KU: KU.g, ST: ST.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeFlocke(scene), bro = makeBruder(scene), papa = makePapa(scene), mama = makeMama(scene), marlon = makeMarlon(scene), oma = makeOma(scene), mayor = makeGenau(scene);
kitFace(ich, 'kid'); kitFace(bro, 'hero'); kitFace(papa, 'mustache'); kitFace(mama, 'girl'); kitFace(marlon, 'hero'); kitFace(oma, 'girl'); kitFace(mayor, 'mustache');
const EXS = Array.from({ length: 34 }, (_, i) => { const c = makeExtra(scene, i + 11); kitFace(c, ['girl', 'plain', 'kid', 'hero', 'girl', 'mustache', 'kid', 'plain'][i % 8]); return c; });
console.log('cast', performance.now()|0); const MAIN = [ich, bro, papa, mama, marlon, oma, mayor];
const NB = EXS; const POOL = [...MAIN, ...EXS];
POOL.forEach(c => outline(c.root, OC));
const HATS = POOL.map((c, i) => { const h = partyHat(c.head, i); h.visible = false; return h; });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
const COINS = Array.from({ length: 40 }, () => P_(euroCoin(scene, 1)));
const PHONE = P_(new THREE.Group()); box(1.1, 2.1, .14, mat(0x1a1a22, { roughness: .3, metalness: .4 }), .12, PHONE, 0, 0, 0);
const TISSUE = P_(sphere(.35, mat(0xf8f8fc, { roughness: 1, flatShading: true }), null, 0, 0, 0, 6, 5));
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xd8d0c4, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const SPRAY = Array.from({ length: 30 }, () => P_(sphere(.12, mat(0xe8f4ff, { roughness: .1, transparent: true, opacity: .8 }), scene, 0, 0, 0, 6, 4)));
const RING = P_(new THREE.Mesh(new THREE.TorusGeometry(1, .06, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))); RING.userData.noOutline = true;
const RINGS = Array.from({ length: 4 }, () => P_(new THREE.Mesh(new THREE.TorusGeometry(1, .5, 6, 64), new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: .4, depthWrite: false }))));
const CONF = Array.from({ length: 60 }, (_, i) => P_(new THREE.Mesh(new THREE.PlaneGeometry(.35, .5), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0x3a7ad8, 0xff4a8a, 0x8ad84a][i % 5], side: THREE.DoubleSide }))));
// ---------- vapes y humo ----------
// cada personaje con su vape en la mano derecha (colores distintos). setFlav(txt, col): etiqueta del sabor en el vape (pantallita).
const FLAVT = {}; const flavTex = (t, col) => FLAVT[t] ??= canvasTex(256, 96, (c, w, h) => { c.fillStyle = '#0a0a10'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.font = `700 ${t.length > 9 ? 30 : 40}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w / 2, h / 2 + 2); });
const VP = new Map();
POOL.forEach((c, i) => { const v = holdVape(c, vape(scene, i + 1)); v.visible = false; outline(v, OP * 1.2); outline(v.userData.grip, OC);
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(.44, .16), new THREE.MeshBasicMaterial({ toneMapped: false })); sc.position.set(0, .38, .128); sc.visible = false; v.add(sc); v.userData.noOutline = false;
  v.userData.setFlav = (t, col = '#7aff9a') => { if (!t) { sc.visible = false; return; } sc.visible = true; sc.material.map = flavTex(t, col); sc.material.needsUpdate = true; }; VP.set(c, v); });
// el Pfirsich-Turbo Supreme (melocotón con dorado) y la Goldene Vape (trofeo): vapes especiales que se pueden poner en la mano de cualquiera
const PFIRSICH = vape(scene, 3); PFIRSICH.traverse(m => { if (m.isMesh && m.material.map) { m.material = m.material.clone(); m.material.map = canvasTex(128, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, '#ffc89a'); g.addColorStop(.5, '#ff8a6a'); g.addColorStop(1, '#ff5a7a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.fillRect(0, h * .45, w, 10); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(w * .12, 0, w * .12, h); }); } });
outline(PFIRSICH, OP * 1.2); P_(PFIRSICH);
const GOLDV = vape(scene, 0, { gold: true }); outline(GOLDV, OP * 1.2); P_(GOLDV);
const SMK = smokePool(scene, 1400);
// el GTAO pinta los sprites de negro (los dibuja en su pase de normales): se esconden solo durante ese pase
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of SMK.list) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }
const mouthW = ch => { ch.root.updateMatrixWorld(true); return ch.head.localToWorld(V(0, .36 * (ch.spec.headScale || 1), .78)); };
const faceDir = ch => { ch.root.updateMatrixWorld(true); const d = new THREE.Vector3(); ch.head.getWorldDirection(d); return d; };
const smokeDir = (ch, up = .3) => { const d = faceDir(ch); d.y = 0; d.normalize(); const m = mouthW(ch), tc = camera.position.clone().sub(m); tc.y = 0; tc.normalize(); const k = d.dot(tc);
  if (k > -.2) { d.addScaledVector(tc, -(k + .2)); const side = V(-tc.z, 0, tc.x); if (d.dot(side) < 0) side.negate(); d.addScaledVector(side, .9); } d.normalize(); d.y += up; return d; };
const FACES = [];
// ch da una calada que empieza en el tiempo absoluto t0 (calada de `inh` s). o.pose = pose base; o.expr; o.special = vape especial (PFIRSICH/GOLDV);
// o.size/pow/n/dens del humo; o.col = color del humo (sabor)
function vaper(ch, L, t0, inh, o = {}) { if (!o.bg) FACES.push(ch); const lt = L.T - t0, ph = vapePhase(Math.max(0, lt), inh, { ...o, up: o.rise }), base = o.pose || {};
  const tilt = ph.ph === 'inh' ? -.1 - ph.inhK * .08 : ph.ph === 'exh' ? -.2 * (1 - ph.exhK * .5) : ph.ph === 'hold' ? -.14 : 0;
  const chest = ph.ph === 'inh' ? -.05 * ph.inhK : ph.ph === 'exh' ? -.05 * (1 - ph.exhK) : 0;
  const av = armVape(ph.raise); const pose = { ...base, ...av, headX: (base.headX || 0) + tilt + (o.headX || 0), lean: (base.lean || 0) + chest, headY: (base.headY || 0) };
  actuar(ch, 0, [[0, pose]], { T: L.T, extra: o.extra }); ch.aR.sh.rotation.y = av.aRy;
  const v = VP.get(ch); v.userData.grip.visible = true;
  if (o.special) { v.visible = false; const sp = o.special; v.parent.add(sp); sp.position.copy(v.position); sp.rotation.copy(v.rotation); sp.scale.copy(v.scale); sp.visible = true; sp.userData.setGlow(ph.ph === 'inh' ? 1 + Math.sin(L.T * 30) * .2 : .15); }
  else { v.visible = true; v.userData.setGlow(ph.ph === 'inh' ? .7 + Math.sin(L.T * 30) * .1 : .08); if (o.flav) v.userData.setFlav(...o.flav); }
  const ex = o.expr || 'neutral'; cara(ch, L.T, { expr: ex, mouth: ph.ph === 'done' ? (o.after || 'smile') : ph.mouth, ...(ph.eyes && !o.eyes ? { eyes: ph.eyes } : {}), ...(o.eyes ? { eyes: o.eyes } : {}) });
  if (lt > ph.t3 && !o.noSmoke) { if (o.col) SMK.tint.set(o.col); const m = mouthW(ch), d = o.dir ?? smokeDir(ch, .3 + (o.dirUp || 0)); SMK.puff(m, d, L.T, t0 + ph.t3, ph.t4 - ph.t3, { pow: o.pow ?? 4.2 + inh * .5, size: o.size ?? (.7 + Math.min(inh, 10) * .12), n: o.n ?? Math.round(30 + Math.min(inh, 10) * 6), dens: o.dens ?? .85, seed: ch.seed + Math.round(t0 * 10), life: o.life ?? 3, up: o.up }); }
  return ph; }
// sostiene el vape sin vapear (abajo, delante del pecho)
function holdV(ch, L, o = {}) { const av = armVape(o.raise ?? .05); actuar(ch, 0, [[0, { ...(o.pose || {}), ...av }]], { T: L.T }); ch.aR.sh.rotation.y = av.aRy; const v = VP.get(ch); v.userData.grip.visible = true;
  if (o.special) { v.visible = false; const sp = o.special; v.parent.add(sp); sp.position.copy(v.position); sp.rotation.copy(v.rotation); sp.scale.copy(v.scale); sp.visible = true; sp.userData.setGlow(.3); } else { v.visible = true; v.userData.setGlow(.1); if (o.flav) v.userData.setFlav(...o.flav); } }
// vapea en bucle (gente de fondo), desfasado por personaje
function vapeLoop(ch, L, i = 0, o = {}) { const per = o.per ?? 4.2, inh = o.inh ?? (1 + (i % 3) * .5), off = (i * 1.37) % per; const t0 = Math.floor((L.T + off) / per) * per - off;
  if (L.T - (t0 - per) < 3.5) { const pv = vapePhase(L.T - (t0 - per), inh, { ...o, up: undefined }); if (L.T - (t0 - per) > pv.t3) { const m = mouthW(ch), d = smokeDir(ch); SMK.puff(m, d, L.T, t0 - per + pv.t3, pv.t4 - pv.t3, { pow: 3.6, size: o.size ?? .75, n: 26, dens: .75, seed: ch.seed + i * 13 + Math.round((t0 - per) * 10) }); } }
  return vaper(ch, L, t0, inh, { gap: 9, bg: true, ...o }); }
// ningún humo tapa la cara de un protagonista
function clearFaces() { if (!FACES.length) return; camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  const F = FACES.filter(c => c.root.visible).map(c => { const h = hp(c).add(V(0, .65 * (c.spec.scale || 1), 0)); const p = h.clone().project(camera); const d = camera.position.distanceTo(h); const r = 1.25 * (c.spec.scale || 1) / (d * Math.tan(camera.fov * PI / 360)); return { p, d, r }; });
  for (const s of SMK.list) if (s.visible) { const q = s.position.clone().project(camera); const dc = camera.position.distanceTo(s.position); for (const f of F) { if (dc > f.d + .5) continue; const dd = Math.hypot((q.x - f.p.x) * W / H, q.y - f.p.y); if (dd < f.r * 1.15) s.material.opacity *= (dd / (f.r * 1.15)) ** 2 * .25; } } }
// ---------- ambiente ----------
const AIR = aire(scene, 300);
let MODE = 'day', SKYK = 'day';
function setSky(k, sunI = 3) { SKYK = k; applySky(SKY.material, k); const s = SKIES[k]; SUND.set(...s[3]).normalize(); sun.color.setRGB(...s[4]); sun.intensity = sunI; if (HQ) { scene.environment = ENVS[k]; scene.environmentIntensity = 1; }
  scene.fog.color.setRGB(...s[2]); }
function day(k = 'day') { MODE = 'day'; setSky(k, k === 'noon' ? 3.4 : 3.1); renderer.toneMappingExposure = 1.0; hemi.intensity = .9; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.72, .6, .44); rim.intensity = 1.2; rim.color.setRGB(1, .94, .84);
  scene.fog.density = .00028; bloom.strength = .12; bloom.threshold = .95; FILL.intensity = 0; }
function dawn() { day('dawn'); sun.intensity = 2.6; hemi.intensity = .7; hemi.color.setRGB(.9, .74, .8); rim.color.setRGB(1, .62, .4); scene.fog.density = .0005; bloom.strength = .2; bloom.threshold = .88; }
function dusk() { day('dusk'); sun.intensity = 2.4; hemi.intensity = .65; hemi.color.setRGB(.9, .7, .8); rim.color.setRGB(1, .55, .35); scene.fog.density = .0005; bloom.strength = .22; bloom.threshold = .86; }
function storm() { day('storm'); sun.intensity = 1.8; hemi.intensity = 1.0; scene.fog.density = .00045; }
function night(fill = 30) { MODE = 'night'; setSky('night', .7); renderer.toneMappingExposure = 1.05; hemi.intensity = .5; hemi.color.setRGB(.45, .6, 1); hemi.groundColor.setRGB(.16, .16, .26); rim.intensity = 1.0; rim.color.setRGB(.7, .82, 1);
  scene.fog.density = .0012; bloom.strength = .38; bloom.threshold = .7; FILL.intensity = fill; FILL.color.setRGB(1, .86, .7); }
function inside(h = 1.0, fill = 40) { MODE = 'in'; setSky('day', 0); if (HQ) { scene.environment = ROOMENV; scene.environmentIntensity = .35; } renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .5; bloom.strength = .2; bloom.threshold = .88; scene.fog.density = .0001; FILL.intensity = fill; }
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const h of HATS) h.visible = false; for (const v of VP.values()) { v.visible = false; v.userData.grip.visible = false; v.userData.setFlav(null); } FACES.length = 0; SMK.reset(); SMK.tint.setRGB(1, 1, 1);
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  for (const l of [...RF.LAMPS, ...ST.LAMPS]) l.userData.lamp.material.emissiveIntensity = .15;
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .35; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.16); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .24; day(); }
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
function onFace(ch, dist, dy = 0, side = 0, fov = 40, k = 0, dist2 = null) { dist *= 1.45; if (dist2 != null) dist2 *= 1.45; const h = hp(ch).add(V(0, .6 * (ch.spec.scale || 1), 0)), a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), d = lerp(dist, dist2 ?? dist * .85, easeInOut(k));
  cam([h.x + fx * d + fz * side, h.y + .45 + dy, h.z + fz * d - fx * side], [h.x, h.y - .4, h.z], fov); }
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
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
// notas musicales que salen de un punto (las conchas cantan)
const arc = (a, b, h, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k));
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const climbP = (T, i) => { const p = Math.sin(T * 8 + i); return { aLx: 2.6 + p * .4, aRx: 2.6 - p * .4, aLe: .6 + Math.max(0, p) * .8, aRe: .6 + Math.max(0, -p) * .8, lLx: .9 + p * .5, lRx: .9 - p * .5, lLk: 1 + p * .5, lRk: 1 - p * .5, lean: .05 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// ---------- gente ----------
const CR = EXS;
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
// fila/zona rectangular (x0..x1, z0..z1) con modo; útil para el paseo y el fondo marino
function crowdBox(L, x0, x1, z0, z1, n, seed = 1, o = {}) { POST.push(() => { const list = (o.list || CR).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { x = lerp(x0, x1, (i + r()) / list.length); z = lerp(z0, z1, r()); tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4)); placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = typeof o.ry === 'function' ? o.ry(i) : o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'shock' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'look') { actuar(c, 0, [[0, { headX: -.15, aLx: .2, aRx: .2, headY: Math.sin(L.T * .7 + i) * .15 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: o.mouth || (i % 3 ? 'smile' : 'o') }); }
  else if (m === 'dig') { const j = Math.sin(L.T * 5 + i); actuar(c, 0, [[0, { crouch: .45, lean: .5, aLx: 1.2 + j * .3, aRx: 1.2 - j * .3, aLe: .6, aRe: .6, headX: .3 }]], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'smile' }); }
  else if (m === 'climb') { actuar(c, 0, [[0, climbP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || 'determined', mouth: 'o' }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
// ---------- escenarios por plano ----------
function lp(i, x, y, z, k = 40, col = 0xffb060, d = 60) { const l = LP[i]; l.position.set(x, y, z); l.intensity = k; l.color.setHex(col); l.distance = d; }
function tod(t = 'day', fill = 26) { if (t === 'night') night(fill); else if (t === 'dawn') dawn(); else if (t === 'dusk') dusk(); else day(t); }
function stadt(L, t = 'day', board = 'vapetag') { use('RF'); FEST.PULT.visible = false; tod(t); boardDraw(board); if (t === 'night' || t === 'dusk') RF.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = t === 'night' ? 2.6 : 1.2); }
function strasseS(L, t = 'day') { use('ST'); tod(t); if (t === 'night' || t === 'dusk') ST.LAMPS.forEach(l => l.userData.lamp.material.emissiveIntensity = t === 'night' ? 2.6 : 1.2); }
function haus(L, t = 'day') { use('FE'); tod(t); }
function zimmer(L, night = false, mar = false) { const Z = mar ? MZ : KZ; use(mar ? 'MZ' : 'KZ'); inside(night ? .55 : .95, night ? 18 : 34); Z.WN.p.material.map = night ? Z.WN.night : Z.WN.day; const X = mar ? MX : KX;
  if (night) { lp(0, X - 3, 6, -7, 22, 0xffc070, 22); lp(1, X + 4, 12, -10, 18, 0x6a8aff, 30); } else lp(0, X + 4, 12, -6, 30, 0xfff0d8, 40); }
function kuecheS(L) { use('KU'); inside(1, 34); lp(0, UX, 11, 0, 40, 0xffe0b0, 40); }
function hoehle(L) { use('HH'); inside(1.0, 34); lp(0, HX, 3, -30, 130, 0xff8a2a, 60); lp(1, HX + 6, 10, -14, 60, 0xffc080, 50); grade.uniforms.sepia.value = .42; grade.uniforms.vig.value = .5; }
let BKEY = ''; function boardDraw(k) { if (BKEY === k) return; BKEY = k; RF.BOARD.userData.draw((c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a0a4a'); gr.addColorStop(1, '#0a1a4a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 150px ${FONT}`; c.lineWidth = 18; c.strokeStyle = '#1a0030'; c.strokeText('VAPE-TAG', w / 2, 250); const g = c.createLinearGradient(0, 160, 0, 340); g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#ffa820'); c.fillStyle = g; c.fillText('VAPE-TAG', w / 2, 250);
  c.font = `700 90px ${FONT}`; c.fillStyle = '#7ae0ff'; c.fillText('14. MÄRZ', w / 2, 430); c.font = `700 64px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText(k === 'sieger' ? 'SIEGER: FLOCKE' : 'GRÖSSTE WOLKE GEWINNT', w / 2, 600);
  for (let i = 0; i < 14; i++) { c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(80 + i * 80, 730 + Math.sin(i) * 20, 40 + (i % 3) * 14, 0, 7); c.fill(); } }); }
// ---------- física de monedas y balón ----------
// ráfaga de n monedas desde c (V) en T0: salen hacia arriba con dispersión, caen con gravedad y rebotan en el suelo (y0)
function coinBurst(c, T0, T, n = 8, slot = 0, o = {}) { const t = T - T0; if (t < 0 || t > (o.life ?? 1.6)) return; const g = 30, y0 = o.y0 ?? 0;
  for (let i = 0; i < n; i++) { const m = COINS[(slot + i) % COINS.length]; const r = RNG(i * 13 + slot * 7 + 1); const a = r() * PI * 2, sp = (o.spread ?? 3) * (.4 + r()), vy = (o.vy ?? 11) * (.7 + r() * .5);
    let y = c.y + vy * t - .5 * g * t * t, x = c.x + Math.cos(a) * sp * t, z = c.z + Math.sin(a) * sp * t; if (y < y0 + .1) { const tc = (vy + Math.sqrt(vy * vy + 2 * g * (c.y - y0))) / g, tb = t - tc; y = y0 + .1 + Math.max(0, vy * .35 * tb - .5 * g * tb * tb); }
    m.visible = true; m.position.set(x, y, z); m.rotation.set(t * 9 * (r() + .5), t * 6, 0); m.scale.setScalar(o.s ?? .8); } }
// moneda que vuela de un punto a otro (cobrar): arco
function coinFly(a, b, T0, T, n = 3, slot = 30, dur = .5) { for (let i = 0; i < n; i++) { const k = clamp((T - T0 - i * .1) / dur); if (k <= 0 || k >= 1) continue; const m = COINS[(slot + i) % COINS.length]; m.visible = true; m.position.copy(arc([a.x, a.y, a.z], [b.x, b.y, b.z], 2.5, easeInOut(k))); m.rotation.set(0, k * 12, 0); m.scale.setScalar(.75); } }
function confetti(c, T0, T, n = 60, h = 14) { const t = T - T0; if (t < 0) return; CONF.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 3 + 1); p.visible = true; p.position.set(c.x + (r() - .5) * 30 + Math.sin(T * 2 + i) * 1.2, c.y + h - ((t * (2 + r() * 2) + r() * h) % h), c.z + (r() - .5) * 20); p.rotation.set(T * 3 + i, T * 2 + i * .7, 0); }); }
// «+1 €» que sube y se desvanece sobre un punto 3D
function plus(w3, T0, T, text = '+1 €', kind = 'gold', sc = 1) { const t = T - T0; if (t < 0 || t > 1.1) return; BAD_.push({ kind, text, w3: w3.clone().add(V(0, t * 2.2, 0)), s: spring(clamp(t * 4) * 1.6) * sc * .8, a: 1 - clamp((t - .7) / .4), on: true }); }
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
const KEY = /^(Stadt|Vape|Vape-Tag|achtzehnten|Geburtstag|Papa|Fenster|geklaut|dreitausend|Luft|Hunger|Döner-Geschmack|Durst|Apfelschorle-Geschmack|Rosenkohl|Leberwurst|Flocke|kleinste|Wolke|vierzehnten|Goldene|Geldschein|Geheimwaffe|Pfirsich-Turbo|Supreme|Monatsgehälter|Marlon|viermal|Hintern|Pfirsich|Kamera|Bruder|trainiert|Ekelhaft|PUFF|Drei|zwei|eins|Österreich|Bürgermeister|NEIN|Himmel|nutzlos|Treppe|gerettet|Pfirsich-Regen|Gratis-Mittagessen|Geld|Jahre|Euro|Namen|Haken|anderes|Bürgermeister|Genau|goldenen|Whirlpool|Krass|Einkaufszentrum|Digga|Baby|reich|Boah|Huss|HUSS|Niemand|dreizehn|drei|Zwei|Mama|niesen|Party|Plan|eins|Namensschild|Hans|Null|zwei|Döner|gratis|zweihundertvierzig|allein|Ein|Sechs|Neun|Platz|Hoodie|blauen|Spiel|fertig|Sechzig|Punkte|gut|gefeiert|Nacht|trainierten|pleite|Freitag|Million|besten|Welt|Danke)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .24; const FX2D = [];
// ---------- a: atrezo de wolke + gancho, reglas, sabores, yo, Vape-Tag (0 – 39,18 s) ----------
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const WAVE = (T, i = 0) => ({ aRx: 2.7, aRz: .35 + Math.sin(T * 12 + i) * .35, aRe: .5, aLx: .2, headY: 0 });
const SHOUT = { aRx: 1.2, aRz: .5, aRe: 1.9, aLx: 1.2, aLz: .5, aLe: 1.9, lean: -.08, headX: -.18 };
const LAUGH = (T) => ({ lean: -.12 + Math.sin(T * 14) * .04, aLx: .9, aLz: .3, aLe: 1.6, aRx: 1.5, aRz: -.1, aRe: .1, headX: -.2 + Math.sin(T * 14) * .05 });
const POINT = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .3 };
const top = (t, k, kind = 'big', y = .13, sc = 1) => badge(kind, t, W / 2, H * y, k, 1, sc);
const Gp = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); return g; };
const castSh = g => { g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; };

// ---------- atrezo ----------
// melocotón: degradado amarillo-naranja-rojo con pelusa, surco y hojita (s = escala); se usa como fruta y como lluvia
const PEACHT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w * .35, h * .35, 4, w / 2, h / 2, w * .72); g.addColorStop(0, '#ffe2a0'); g.addColorStop(.5, '#ff9a62'); g.addColorStop(1, '#e8405a'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = RNG(3); c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 700; i++) c.fillRect(r() * w, r() * h, 1, 1); });
function peach(s = 1, bite = false) { const g = new THREE.Group(); const m = mat(0xffffff, { map: PEACHT, roughness: .9 }); const b = sphere(.7, m, g, 0, .7, 0, 18, 14); b.scale.set(1, .95, 1);
  const gr = box(.06, 1.0, .06, mat(0xc8443a), .02, g, 0, .74, .68); gr.rotation.x = -.12; cyl(.05, .07, .3, mat(0x5a3a1a), 5, g, 0, 1.45, 0); const lf = sphere(.26, mat(0x4aa84a, { roughness: .6 }), g, .26, 1.5, 0, 8, 6); lf.scale.set(1.5, .25, .7);
  if (bite) { const bt = sphere(.36, mat(0xfff0a0, { roughness: .4, emissive: 0x5a3a00, emissiveIntensity: .2 }), g, .5, .85, .25, 12, 10); bt.scale.set(.6, 1, 1); }
  g.scale.setScalar(s); return castSh(g); }
const PEACHES = Array.from({ length: 40 }, () => P_(peach()));
const BIGPEACH = P_(peach(1, true));
// lluvia de melocotones con gravedad y rebote (y0 = suelo); los que caen delante de la cámara se apartan
function peachRain(c, T0, T, n = 30, o = {}) { const t0 = T - T0; if (t0 < 0) return; const g = 26, y0 = o.y0 ?? 0, h = o.h ?? 26, sp = o.spread ?? 16;
  PEACHES.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 31 + (o.seed ?? 1)); const d = r() * (o.dur ?? 1.2), t = t0 - d; if (t < 0) return; const x = c.x + (r() - .5) * sp * 2, z = c.z + (r() - .5) * sp * 1.4;
    let y = c.y + h - .5 * g * t * t; if (y < y0) { const tc = Math.sqrt(2 * (c.y + h - y0) / g), vb = g * tc * .35, tb = t - tc; y = y0 + Math.max(0, vb * tb - .5 * g * tb * tb); }
    p.visible = true; p.position.set(x, y, z); p.rotation.set(t * 3 + i, t * 2, 0); p.scale.setScalar(o.s ?? 1.2); }); }
// tarta de 18 con velas y un «18» encima
const CAKE = P_(new THREE.Group()); cake(CAKE, 18, 1.3); { const t = textPlane(1.6, 1.1, 160, 110, (c, w, h) => { c.font = `700 100px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 12; c.strokeStyle = '#7a1040'; c.strokeText('18', w / 2, h / 2 + 4); c.fillStyle = '#ffd23f'; c.fillText('18', w / 2, h / 2 + 4); }); t.position.set(0, 3.4, 0); CAKE.add(t); CAKE.userData.t = t; }
const FLAMES = []; CAKE.traverse(m => { if (m.isMesh && m.material && m.material.emissive && m.material.emissive.getHex && m.material.emissive.getHex() > 0x444400) FLAMES.push(m); });
const GIFTS = [0xd8323a, 0x2a6ad8, 0x2ab86a, 0xffb020].map(c => P_(new THREE.Group())).map((g, i) => { gift(g, [0xd8323a, 0x2a6ad8, 0x2ab86a, 0xffb020][i], 1.4); return g; });
const BALL1 = P_(new THREE.Group()); balloons(BALL1, 0, 0, 0, 5, 3); const BALL2 = P_(new THREE.Group()); balloons(BALL2, 0, 0, 0, 4, 8);
// geldschein: billete con la cara del ganador del Vape-Tag (Genau o yo), «50», «WOLKEN-EURO»
function face2D(c, x, y, s, who) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#ffd25a'; c.strokeStyle = '#3a2a10'; c.lineWidth = 4; c.beginPath(); c.roundRect(-50, -48, 100, 100, 18); c.fill(); c.stroke();
  if (who === 'me') { c.fillStyle = '#e0d4b4'; c.beginPath(); c.moveTo(-54, -10); c.quadraticCurveTo(-50, -70, 0, -66); c.quadraticCurveTo(50, -70, 54, -10); c.lineTo(30, -30); c.lineTo(0, -44); c.lineTo(-30, -30); c.closePath(); c.fill(); c.stroke(); }
  else { c.fillStyle = '#b8b8c0'; c.beginPath(); c.ellipse(0, -46, 50, 22, 0, PI, 0); c.fill(); c.stroke(); c.fillStyle = '#9a9aa2'; c.beginPath(); c.ellipse(-18, 26, 22, 8, -.2, 0, 7); c.ellipse(18, 26, 22, 8, .2, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; for (const s_ of [-1, 1]) { c.beginPath(); c.arc(s_ * 20, -6, 12, 0, 7); c.stroke(); } }
  c.fillStyle = '#1a1a1a'; for (const s_ of [-1, 1]) { c.beginPath(); c.arc(s_ * 20, -6, 6, 0, 7); c.fill(); } c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.beginPath(); c.arc(0, who === 'me' ? 14 : 38, 14, .2, PI - .2); c.stroke(); c.restore(); }
const noteTex = who => canvasTex(512, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#9ad8b0'); g.addColorStop(.5, '#e8f8e8'); g.addColorStop(1, '#9ad8b0'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#2a7a4a'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20); c.globalAlpha = .2; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(w / 2, h / 2, 20 + i * 14, 0, 7); c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = '#e8f8e8'; c.beginPath(); c.ellipse(w / 2, h / 2, 90, 100, 0, 0, 7); c.fill(); c.strokeStyle = '#2a7a4a'; c.lineWidth = 5; c.stroke(); face2D(c, w / 2, h / 2 + 6, .95, who);
  c.fillStyle = '#1e5a36'; c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('50', 70, 70); c.fillText('50', w - 70, h - 66); c.font = `700 30px ${FONT}`; c.fillText('WOLKEN-EURO', w / 2, h - 32); c.font = `700 22px ${FONT}`; c.fillText(who === 'me' ? 'FLOCKE' : 'BÜRGERMEISTER', w / 2, 34); });
const NOTE_M = P_(new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: noteTex('mayor'), side: THREE.DoubleSide, roughness: .7 }))); NOTE_M.userData.noOutline = true;
const NOTE_I = P_(new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: noteTex('me'), side: THREE.DoubleSide, roughness: .7 }))); NOTE_I.userData.noOutline = true;
const NOTES = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: NOTE_I.material.map, side: THREE.DoubleSide, roughness: .8 })); m.castShadow = true; m.userData.noOutline = true; return P_(m); });
function notesRain(c, T0, T, n = 20, o = {}) { const t = T - T0; if (t < 0) return; const r0 = RNG(o.seed ?? 11), h = o.h ?? 9, sp = o.spread ?? 5;
  NOTES.forEach((m, i) => { if (i >= n) return; const r = () => r0(); const x0 = (r() - .5) * sp * 2, z0 = (r() - .5) * sp * 1.4, d = r() * .5, v = 2.2 + r() * 1.4; const tt = t - d; if (tt < 0) return;
    const y = Math.max(.05, c.y + h - tt * v); m.visible = true; m.position.set(c.x + x0 + Math.sin(tt * 3 + i) * .8, y, c.z + z0 + Math.cos(tt * 2.6 + i) * .5);
    if (y <= .05) m.rotation.set(-PI / 2, 0, i); else m.rotation.set(Math.sin(tt * 4 + i) * 1.1 - .4, tt * 2.5 + i, Math.cos(tt * 3.4 + i) * .7); }); }
// sobres de sueldo (GEHALT) con billetes asomando
const ENV = Array.from({ length: 3 }, (_, i) => { const g = P_(new THREE.Group()); box(2.2, 1.3, .12, mat(0xf2e2c0, { roughness: .9 }), .05, g, 0, 0, 0); for (let k = 0; k < 3; k++) { const n = box(1.8, .9, .02, mat(0x9ad8b0), .01, g, -.1 + k * .08, .5 + k * .06, .02); n.rotation.z = .1 - k * .1; }
  const t = textPlane(1.8, .5, 180, 50, (c, w, h) => { c.fillStyle = '#7a1a1a'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GEHALT', w / 2, h / 2 + 2); }); t.position.set(0, -.15, .08); g.add(t); return castSh(g); });
// nubes de verdad (malla esponjosa): blob(n bolas) — se usan para la escalera, la nube gigante del hermano y la nube-alcalde
const CLOUDM = c => new THREE.MeshStandardMaterial({ color: c, roughness: 1, emissive: c, emissiveIntensity: .18 });
function blob(n, r, seed, col = 0xffffff, flat = .6) { const g = new THREE.Group(); const R = RNG(seed), m = CLOUDM(col); for (let i = 0; i < n; i++) { const a = R() * 6.283, d = R() * r * .8, s = r * (.35 + R() * .45); const b = sphere(s, m, g, Math.cos(a) * d, R() * r * flat * .5, Math.sin(a) * d * .7, 14, 10); b.castShadow = true; b.receiveShadow = true; } g.userData.m = m; return g; }
const STEPS = Array.from({ length: 9 }, (_, i) => P_(blob(9, 1.8, 40 + i, 0xffffff, .4)));
const BIG = P_(blob(36, 9, 7, 0xff9a5a, .9));
const MCLOUD = P_((() => { const g = blob(22, 6, 21, 0xffffff, 1.1); const m = CLOUDM(0xf0f0f4); const mu = [-1, 1].map(s => { const b = sphere(1.8, m, g, s * 1.7, 1.4, 4.6, 12, 8); b.scale.set(1.5, .55, .7); return b; });
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.2, .28, 8, 20), CLOUDM(0xe0e0e8)); r.position.set(s * 1.9, 3.6, 4.9); g.add(r); sphere(.45, mat(0x6a6e7a), g, s * 1.9, 3.6, 4.9, 10, 8); }
  const hat = sphere(3.4, m, g, 0, 6.6, 0, 14, 10); hat.scale.set(1.3, .5, 1.1); return g; })());
// mesita de fiesta (mantel de lunares), pedestal y cojín del trofeo
const TABLE = P_((() => { const g = new THREE.Group(); const top_ = box(4.4, .3, 3.2, mat(0xffffff, { map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ff8ad0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc((i % 4) * 16 + 8, Math.floor(i / 4) * 16 + 8, 4, 0, 7); c.fill(); } }), roughness: .8 }), .08, g, 0, 3.25, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.14, .14, 3.2, mat(0xf4f4f4), 6, g, sx * 1.9, 1.6, sz * 1.3); return castSh(g); })());
const PED = P_((() => { const g = new THREE.Group(); cyl(1.6, 1.9, 4, mat(0xf4efe6, { roughness: .4 }), 20, g, 0, 2, 0); cyl(2.1, 2.1, .4, mat(0xd8b040, { metalness: .8, roughness: .25 }), 20, g, 0, 4.1, 0); return castSh(g); })());
const PILLOW = P_((() => { const g = new THREE.Group(); const p = box(2.6, .6, 2.6, mat(0xb8102a, { roughness: .6 }), .28, g, 0, .3, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) sphere(.18, mat(0xffd23f, { metalness: .8 }), g, sx * 1.25, .4, sz * 1.25, 6, 4); return castSh(g); })());
// cámara escondida con lucecita roja, portátil con la grabación, caja fuerte, cronómetro, taubé, calendario
const CAMP = P_((() => { const g = new THREE.Group(); box(.9, .6, .7, mat(0x1a1a20, { roughness: .4 }), .1, g, 0, 0, 0); const l = cyl(.24, .28, .3, mat(0x2a2a30, { metalness: .6 }), 14, g, 0, 0, .45); l.rotation.x = PI / 2; sphere(.17, mat(0x2244aa, { roughness: .05, metalness: .6 }), g, 0, 0, .62, 12, 8);
  g.userData.led = sphere(.07, new THREE.MeshBasicMaterial({ color: 0xff2020, toneMapped: false }), g, .3, .2, .36, 8, 6); return castSh(g); })());
const LAP = P_((() => { const g = new THREE.Group(); box(3.2, .14, 2.2, mat(0xb8bcc8, { metalness: .7, roughness: .3 }), .06, g, 0, 0, 0); const lid = new THREE.Group(); lid.position.set(0, .07, -1.05); lid.rotation.x = -.25; g.add(lid); box(3.2, 2.1, .1, mat(0xb8bcc8, { metalness: .7, roughness: .3 }), .06, lid, 0, 1.05, 0);
  const cv = document.createElement('canvas'); cv.width = 320; cv.height = 200; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.8), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); s.position.set(0, 1.05, .06); lid.add(s);
  g.userData.draw = f => { f(cv.getContext('2d'), 320, 200); t.needsUpdate = true; }; return castSh(g); })());
const SAFE = P_((() => { const g = new THREE.Group(); const m = mat(0x3a3e48, { metalness: .7, roughness: .35 }); box(3, 3, 2.6, m, .15, g, 0, 1.5, 0); const d = new THREE.Group(); d.position.set(-1.4, 0, 1.32); g.add(d); box(2.7, 2.7, .2, mat(0x4a4e5a, { metalness: .75, roughness: .3 }), .1, d, 1.35, 1.5, 0);
  const dial = cyl(.4, .4, .16, mat(0xd8d8e0, { metalness: .9, roughness: .2 }), 18, d, 1.35, 1.6, .18); dial.rotation.x = PI / 2; g.userData.door = d; g.userData.glow = new THREE.PointLight(0xff9a6a, 0, 8, 1.6); g.userData.glow.position.set(0, 1.6, .8); g.add(g.userData.glow); return castSh(g); })());
const TAUBE = P_(pigeon(scene, 1)); const TAUBE2 = P_(pigeon(scene, 2));
const CAL = P_(kalender(scene, 6, 7.5)); let CALK = ''; function calDraw(k) { if (CALK === k) return; CALK = k; CAL.userData.draw((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 110); c.fillStyle = '#fff'; c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MÄRZ', w / 2, 58);
  const d = { m13: '13', m14: '14', j2: '2' }[k]; c.fillStyle = '#1a1a1a'; c.font = `700 210px ${FONT}`; c.fillText(d, w / 2, 270); c.font = `700 40px ${FONT}`; c.fillStyle = '#2a6ad8'; c.fillText(k === 'm13' ? 'MORGEN: VAPE-TAG' : k === 'm14' ? 'VAPE-TAG' : 'JAHRE ROSENKOHL', w / 2, 430);
  if (k === 'm14') { c.strokeStyle = '#d8202a'; c.lineWidth = 12; c.beginPath(); c.ellipse(w / 2, 270, 150, 120, -.1, 0, 7); c.stroke(); } }); }
// cueva de hace 3000 años: cúpula de roca, suelo de tierra, hoguera, pinturas rupestres de nubes
const CAVE = new THREE.Group(); scene.add(CAVE); CAVE.position.set(HX, 0, 0); SETS.HH = CAVE; {
  const rockT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#7a6250'; c.fillRect(0, 0, w, h); const r = RNG(5); for (let i = 0; i < 900; i++) { c.fillStyle = ['#6a5242', '#8a725e', '#5a4436', '#94806a'][i % 4]; c.fillRect(r() * w, r() * h, 3 + r() * 10, 3 + r() * 8); } }); rockT.wrapS = rockT.wrapT = THREE.RepeatWrapping; rockT.repeat.set(4, 2);
  const dome = new THREE.Mesh(new THREE.IcosahedronGeometry(34, 3), new THREE.MeshStandardMaterial({ map: rockT, roughness: .95, flatShading: true, side: THREE.BackSide })); dome.scale.set(1, .55, 1); dome.position.set(0, 0, -20); CAVE.add(dome);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(36, 32), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 1 })); fl.rotation.x = -PI / 2; fl.position.set(0, .02, -20); fl.receiveShadow = true; CAVE.add(fl);
  const r = RNG(8); for (let i = 0; i < 40; i++) { const a = r() * 6.283, d = 22 + r() * 10; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1 + r() * 3, 0), mat(0x6a5444, { roughness: .95, flatShading: true })); b.position.set(Math.cos(a) * d, r() * 2, -20 + Math.sin(a) * d); b.castShadow = true; CAVE.add(b); }
  const F = new THREE.Group(); F.position.set(0, 0, -30); CAVE.add(F); for (let k = 0; k < 6; k++) { const l = cyl(.3, .3, 4, mat(0x4a2a14), 6, F, 0, .4, 0); l.rotation.set(PI / 2, k / 6 * PI, 0); }
  for (let k = 0; k < 8; k++) sphere(.8, mat(0x6a6a6a, { roughness: 1 }), F, Math.cos(k / 8 * 6.283) * 2.6, .5, Math.sin(k / 8 * 6.283) * 2.6, 6, 5);
  const fm = [0xffd040, 0xff8a20, 0xff4a10].map(c => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6), toneMapped: false, transparent: true, opacity: .9 }));
  CAVE.userData.flames = Array.from({ length: 7 }, (_, k) => { const f = new THREE.Mesh(new THREE.ConeGeometry(.7 - k * .05, 2.6, 7), fm[k % 3]); f.position.set(Math.cos(k * 1.7) * .7, 1.4, Math.sin(k * 1.7) * .7); F.add(f); return f; });
  const art = textPlane(16, 6, 640, 240, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(120,30,10,.85)'; c.fillStyle = 'rgba(120,30,10,.85)'; c.lineWidth = 8; for (let k = 0; k < 4; k++) { const x = 70 + k * 160; c.beginPath(); c.arc(x, 140, 18, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, 158); c.lineTo(x, 210); c.moveTo(x - 30, 180); c.lineTo(x + 30, 180); c.stroke();
    for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(x + 40 + j * 18, 110 - j * 16, 14 + j * 6, 0, 7); c.stroke(); } } }); art.position.set(0, 8, -48); CAVE.add(art); }
function cueva(L) { hoehle(L); CAVE.userData.flames.forEach((f, k) => { f.scale.set(1, .8 + Math.abs(Math.sin(L.T * 9 + k * 2)) * .5, 1); f.rotation.y = L.T * 2 + k; }); LP[0].intensity = 130 + Math.sin(L.T * 17) * 25; }
// confeti, estrellitas: CONF de main.  Brillos alrededor de un punto 3D (oro)
function sparkle(c, T, n = 12, r = 2) { CONF.forEach((p, i) => { if (i >= n) return; const a = i / n * 6.283 + T * 1.5; p.visible = true; p.position.set(c.x + Math.cos(a) * r, c.y + Math.sin(T * 3 + i) * r * .5, c.z + Math.sin(a) * r); p.rotation.set(T * 4 + i, T * 3, 0); p.scale.setScalar(.6); }); }
// papá/abuela/quien sea le pone el vape en la boca a otro: el que recibe queda delante, con la boca justo en la boquilla
function feed(g, t, L, gx, gz, ry, o = {}) { put(g, gx, 0, gz, ry); const v = VP.get(g); v.visible = true; v.userData.grip.visible = true; v.userData.setGlow(o.glow ?? .5); FACES.push(t);
  put(t, gx + Math.sin(ry) * (o.d ?? 2.7), 0, gz + Math.cos(ry) * (o.d ?? 2.7), ry + PI); actuar(t, 0, [[0, { lean: .08, headX: .08, ...(o.tpose || {}) }]], { T: L.T });
  const my = mouthW(t).y; let best = null; const base = { aRz: -.12, aRe: .3, aLx: .2, ...(o.pose || {}) };
  for (let a = .2; a <= 2.2; a += .04) { applyPose(g, { ...base, aRx: a }); g.root.updateMatrixWorld(true); const tip = v.localToWorld(V(0, 1.42, 0)); const d = Math.abs(tip.y - my); if (!best || d < best.d) best = { a, d }; }
  actuar(g, 0, [[0, { ...base, aRx: best.a }]], { T: L.T }); g.root.updateMatrixWorld(true); const tip = v.localToWorld(V(0, 1.42, 0)), m = mouthW(t); t.root.position.x += tip.x - m.x; t.root.position.z += tip.z - m.z; return v; }

// ================= PLANOS =================
// 1 «In dieser Stadt» (GANCHO, solo estas palabras): fiesta de 18 en la plaza: un padre le pone el vape en la boca a su hijo, el hijo echa una nube enorme; globos «18», vecinos aplaudiendo
shot(0, 'C', 'hook', L => { stadt(L); const dad = EXS[5], son = EXS[2], lt = L.lt;
  // el hijo de frente (3/4), el padre a su lado en 3/4 le mete el vape en la boca; a .38 lo retira y el hijo suelta una nube enorme
  const SX0 = 1.2, SZ0 = 46, sry = -.85; put(son, SX0, 0, SZ0, sry); actuar(son, 0, [[0, lt < .38 ? { lean: .06, headX: .1, headY: .15, aLx: .25, aRx: .25 } : { lean: -.1, headX: -.3, aLx: 2.7, aRx: 2.7, aLz: .35, aRz: -.35, aLe: .3, aRe: .3 }]], { T: L.T }); FACES.push(son);
  const dry = 1.3, k = clamp((lt - .36) / .14), base = { aRz: -.12, aRe: .3, aLx: .2, aLz: .2, headY: -.25, lean: .1 };
  put(dad, SX0 - 2.8, 0, SZ0 - .2, dry); const v = VP.get(dad); v.visible = true; v.userData.grip.visible = true; v.userData.setGlow(lt < .38 ? 1 + Math.sin(L.T * 40) * .25 : .2);
  const m = mouthW(son); let best = null; for (let ax = .3; ax <= 2.2; ax += .04) { applyPose(dad, { ...base, aRx: ax }); dad.root.updateMatrixWorld(true); const tip = v.localToWorld(V(0, 1.42, 0)); const d = Math.abs(tip.y - m.y); if (!best || d < best.d) best = { ax, d }; }
  actuar(dad, 0, [[0, { ...base, aRx: lerp(best.ax, .5, easeInOut(k)) }]], { T: L.T }); dad.root.updateMatrixWorld(true);
  if (k === 0) { const tip = v.localToWorld(V(0, 1.42, 0)); dad.root.position.x += m.x - tip.x - .05; dad.root.position.z += m.z - tip.z - .1; }
  else { dad.root.position.x -= .25 * k; }
  cara(dad, L.T, { expr: 'happy', mouth: 'open_smile' }); cara(son, L.T, { expr: lt < .38 ? 'neutral' : 'joy', eyes: lt < .38 ? 'half' : 'happy', mouth: lt < .38 ? 'flat' : 'o' }); FACES.push(dad);
  if (lt > .38) { const mm = mouthW(son); SMK.puff(mm.add(V(0, .05, .25)), V(-1, .8, .3), L.T, L.t0 + .38, .45, { pow: 9, size: 2.4, n: 120, dens: 1, seed: 3, life: 2.4, up: .3 }); }
  show(BALL1, -6, 0, 41); show(BALL2, 6.5, 0, 42); show(CAKE, 4.6, 0, 41.5, 0, 1); show(TABLE, 4.6, 0, 41.5, 0, 1);
  crowdBox(L, -13, 13, 35, 40, 8, 3, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, 46) }); crowdBox(L, -26, 26, 10, 24, 8, 4, { mode: 'walk' }); confetti(V(0, 0, 44), L.t0 + .38, L.T, 50, 12);
  cm([-.6, 5.2, 74, -.6, 3.6, 46, 38], [-.3, 5.0, 70, -.6, 3.6, 46, 38], L.k, easeOut); SHC = V(-.6, 0, 46); badge('gold', '18', W / 2, H * .13, (lt - .1) * 4, 1, 1.1); },
  [[.02, 'zoom_fast', .6], [.05, 'party_horn', .5], [.1, 'crowd_cheer', .6], [.38, 'vape_puff', 1], [.42, 'whoosh_up', .5]]);
// 2 «bekommt jeder an seinem»: calle del pueblo: tres vecinos abren su regalo y sacan su primer vape (le sale el humo); cámara lateral
shot(.81, 'W', null, L => { stadt(L); [[EXS[8], -3.4, 71.5, .35], [EXS[9], 0, 72.5, 0], [EXS[10], 3.4, 71.5, -.35]].forEach(([c, x, z, ry], i) => {
  // los tres de frente: abren el regalo (sacuden la caja, salta el papel), sacan el vape, calada y nube
  put(c, x, 0, z, ry); const o0 = .22 + i * .05, gg = GIFTS[i];
  if (L.lt < o0) { pose(c, x, 0, z, ry, L, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 1, aRe: 1, headX: .15 }, 'happy', { mouth: 'open_smile' }); FACES.push(c);
    show(gg, x + Math.sin(ry) * 1.5, 2.5 + Math.abs(Math.sin(L.T * 22 + i)) * .15, z + Math.cos(ry) * 1.5, ry + Math.sin(L.T * 25 + i) * .12, .75); }
  else { const t = L.lt - o0; vaper(c, L, L.t0 + o0, .12, { expr: 'joy', rise: .14, down: .08, exh: .8, dir: V(i === 0 ? -1 : 1, .7, .25), pow: 8, size: 2, n: 90, dens: 1, life: 2.2 });
    const y = Math.max(0, 2.5 - 26 * t * t / 2); show(gg, x + Math.sin(ry) * 1.7 + (i - 1) * .5, y, z + Math.cos(ry) * 1.7, ry + .4 + t * 3, .75); confetti(V(x, 0, z + 1.5), L.t0 + o0, L.T, 14, 5); } });
  crowdBox(L, -20, 20, 54, 62, 6, 6, { mode: 'walk' }); cm([-3, 4.8, 92, 0, 2.8, 72, 40], [3, 4.6, 90, 0, 2.8, 72, 40], L.k, easeOut); SHC = V(0, 0, 72); top('JEDER', (L.lt - .1) * 3, 'gold', .14, 1); },
  [[.22, 'paper_rip', .7], [.28, 'pop', .5], [.6, 'vape_puff', .9], [.8, 'crowd_happy', .4]]);
// 3 «achtzehnten Geburtstag»: la tarta con 18 velas: la cumpleañera las apaga con una nube de vape; «18» grande
shot(1.95, 'Z', 'punch', L => { stadt(L); const g = EXS[4]; put(g, 0, 0, 24.5, PI); show(CAKE, 0, 3.4, 21.8, 0, .62); show(TABLE, 0, 0, 21.8, 0, 1); FACES.push(g);
  const ph = vaper(g, L, L.t0 + .05, .3, { expr: 'joy', dir: V(0, -.55, -1), pow: 6, size: 1.1, n: 50, up: .1 }); for (const f of FLAMES) f.visible = L.lt < .55;
  crowdAt(L, 0, 22, 6, 6, 9, 9, { mode: 'clap', gap: .9 }); orb(L.k, V(0, 4.4, 23.2), null, [15, PI + .55, .26, 46], [12.5, PI + .35, .22, 44]); SHC = V(0, 0, 23); top('18', (L.lt - .05) * 4, 'gold', .14, 1.3); },
  [[.05, 'pop', .5], [.42, 'vape_puff', .9], [.6, 'candle_out', .7], [.7, 'applause', .5]]);
// 4 «eine Vape.»: el vape de cerca (plano de producto): mano que lo gira, LED encendido, rejillas, ventana del líquido; humito fino
shot(3.03, 'F', null, L => { stadt(L); const c = ich; put(c, 0, 0, 60, 0); holdV(c, L, { raise: .55, pose: { aLx: .3 } }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); VP.get(c).userData.setGlow(.6 + Math.sin(L.T * 6) * .3);
  const v = VP.get(c); v.updateMatrixWorld(true); const p = v.localToWorld(V(0, .7, 0)); cam([p.x + 2.4 - L.k * .8, p.y + .5, p.z + 4.2 - L.k * 1.2], [p.x, p.y + .1, p.z], 36); c.root.rotation.y = L.k * .5 - .2;
  SMK.puff(v.localToWorld(V(0, 1.45, 0)), V(0, 1, 0), L.T, L.t0, 1.2, { pow: 1.2, size: .3, n: 20, dens: .5, seed: 9, life: 1.4 }); DOF = 2; top('VAPE', (L.lt - .2) * 3, 'cyan', .14); },
  [[.05, 'click_set', .6], [.3, 'sparkle', .5], [.6, 'vape_hiss', .6]]);
// 5 «Der erste Zug»: fiesta de 18 de mi hermano en casa (el cuarto de la ventana): papá le pone el vape en la boca; globos y tarta
shot(4.55, 'S', null, L => { haus(L); const R = V(FX, 7.6, -10); papa.root.visible = true; feed(papa, bro, L, FX - 2.2, -8, PI / 2 - .2, { glow: .8 }); papa.root.position.y = 7.6; bro.root.position.y = 7.6;
  cara(papa, L.T, { expr: 'happy', mouth: 'open_smile' }); cara(bro, L.T, { expr: 'joy', mouth: 'o', eyes: 'half' }); show(BALL1, FX - 9, 7.6, -14); show(BALL2, FX + 9, 7.6, -14); show(TABLE, FX + 5, 7.6, -13, 0, 1); show(CAKE, FX + 5, 7.6 + 3.4, -13, 0, .9);
  HATS[MAIN.indexOf(bro)].visible = true; HATS[MAIN.indexOf(papa)].visible = true; { const m = hp(papa).lerp(hp(bro), .5); cm([m.x + 1, m.y + .4, m.z + 13, m.x, m.y - .6, m.z, 46], [m.x + 1.6, m.y + .2, m.z + 10, m.x, m.y - .6, m.z, 42], L.k); } lp(0, FX, 18, -4, 50, 0xffd8a0, 40); SHC = R; badge('tag', 'ERSTER ZUG', W / 2, H * .14, (L.lt - .3) * 3); },
  [[.05, 'party_horn', .5], [.3, 'vape_hiss', .7], [.6, 'crowd_happy', .3]]);
// 6 «meines großen Bruders»: primer plano de mi hermano dando su primera calada: el LED arde, se le hinchan los mofletes
shot(5.66, 'C', 'punch', L => { haus(L); put(bro, FX - .5, 7.6, -8, -.25); HATS[MAIN.indexOf(bro)].visible = true; const ph = vaper(bro, L, L.t0 - .25, 1.4, { expr: 'determined' }); VP.get(bro).userData.setGlow(1.3 + Math.sin(L.T * 30) * .3);
  bro.head.scale.set(1 + L.k * .08, 1, 1); onFace(bro, 4.6, -.2, .8, 40, L.k, 3.8); lp(0, FX, 18, -4, 50, 0xffd8a0, 40); badge('tag', 'GROSSER BRUDER', W / 2, H * .14, (L.lt - .1) * 3); },
  [[0, 'inhale_long', 1], [.3, 'vape_crackle', .7]]);
// 7 «hat Papa aus dem»: fachada: la nube revienta la ventana y papá sale volando dentro de ella
shot(6.64, 'R', null, L => { haus(L); const t = L.lt; SMK.puff(V(FX, 11.5, -2), V(0, .15, 1), L.T, L.t0 - .15, 1.0, { pow: 22, size: 4.2, n: 160, dens: 1, seed: 4, life: 2.4, spread: .5, up: .2 }); if (L.lt < .12) grade.uniforms.flash.value = .5;
  const k = clamp((t + .25) / .95), p = arc([FX, 11, -1], [FX + 4, 1, 20], 5, k); put(papa, p.x, p.y, p.z, PI); papa.root.rotation.x = -k * 3.2; actuar(papa, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .9, aRz: .9, lLx: .6, lRx: -.4 }]], { T: L.T }); cara(papa, L.T, { expr: 'shock', mouth: 'scream' }); FACES.push(papa);
  crowdBox(L, FX - 16, FX - 8, 22, 28, 3, 12, { mode: 'point', face: V(FX, 11, 0) }); { const q = hp(papa); cm([FX - 20, 8, 44, q.x * .6 + FX * .4, q.y * .7 + 3, q.z * .6 + 2, 50], [FX - 16, 7.5, 40, q.x * .6 + FX * .4, q.y * .7 + 3, q.z * .6 + 3, 50], L.k); } SHC = V(FX, 0, 8); },
  [[0, 'big_puff', 1], [.05, 'glass_break', .8], [.15, 'scream_man', .6], [.4, 'whoosh', .6]]);
// 8 «Fenster gepustet.»: papá aterriza en el seto de flores delante de casa y rebota; la nube sigue saliendo por la ventana
shot(7.34, 'G', null, L => { haus(L); const t = L.lt + .7, y = Math.abs(Math.sin(t * 6)) * 2.2 * Math.exp(-t * 2.4); put(papa, FX + 3, y, 16, -.4); papa.root.rotation.z = Math.sin(t * 6) * .3 * Math.exp(-t * 2);
  actuar(papa, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: .9, aRz: .9, lLx: 1, lRx: .8, crouch: .3 }]], { T: L.T }); cara(papa, L.T, { expr: 'shock', eyes: 'terror', mouth: 'o' }); FACES.push(papa); dust(V(FX + 3, 0, 16), L.t0 + .02, L.T, 12, 1.2);
  SMK.puff(V(FX, 11.5, -1), V(0, .4, 1), L.T, L.t0 - .3, 1.6, { pow: 9, size: 2.6, n: 90, dens: .8, seed: 5, life: 2.6 }); onBody(papa, 15, -.3, .14, 44, L.k, 12.5, -.15); SHC = V(FX + 3, 0, 16); },
  [[.02, 'thud', 1], [.1, 'bush_rustle', .7], [.4, 'groan', .5]]);
// 9 «Und gestern hat jemand»: mi cuarto de noche: me levanto y miro a la estantería donde estaba mi vape: vacía
shot(8.49, 'B', null, L => { zimmer(L, true); pose(ich, KX + 4, 0, 1, .7, L, { aLx: .4, aRx: .4, headX: .1, headY: -.2 }, 'worried', { mouth: 'o' }); FACES.push(ich);
  cm([KX + 11, 8.6, 8, KX + 4, 4.4, 1, 46], [KX + 10, 8, 7, KX + 4, 4.4, 1, 44], L.k); badge('tag', 'GESTERN', W / 2, H * .14, (L.lt - .1) * 3); },
  [[.05, 'night_amb', .6], [.4, 'footsteps_wood', .5]]);
// 10 «meine Vape geklaut.»: el soporte vacío: el hueco del vape con polvo alrededor; yo detrás, horrorizado (zoom de golpe)
shot(9.49, 'Z', 'punch', L => { zimmer(L, true); pose(ich, KX + 9, 0, -5, .2, L, GEST.hands_head, 'shock', { mouth: 'scream' }); FACES.push(ich);
  onFace(ich, 5.2, .2, -.8, 42, L.k, 4.4); top('GEKLAUT!', (L.lt - .3) * 3.5, 'red', .14); }, [[.05, 'gasp', .8], [.35, 'sting', .7]]);
// 11 «Einen Tag vor dem»: el calendario: 13. MÄRZ — «MORGEN: VAPE-TAG»; una mano tacha el día
shot(10.65, 'S', null, L => { zimmer(L, true); calDraw('m13'); show(CAL, KX - 4, 9, -11.6, 0, 1); cm([KX - 4.4, 8.6, 6, KX - 4, 8.6, -11.6, 46], [KX - 4, 8.6, 4, KX - 4, 8.6, -11.6, 46], L.k); top('1 TAG', (L.lt - .2) * 3, 'gold', .1); },
  [[.1, 'page_flip', .7], [.4, 'clock_tick', .6]]);
// 12 «Vape-Tag.»: la plaza se prepara: el escenario con la pancarta NATIONALER VAPE-TAG; operarios cuelgan guirnaldas
shot(11.61, 'I', null, L => { stadt(L); crowdBox(L, -14, 14, -14, -8, 6, 7, { mode: i => i % 2 ? 'walk' : 'look', face: V(0, 10, -33) }); cm([0, 10, 18, 0, 11, -33, 48], [0, 13, 10, 0, 12, -33, 46], L.k); SHC = V(0, 0, -20); },
  [[.05, 'crowd_murmur', .5], [.3, 'hammer', .5], [.6, 'ding_reveal', .6]]);
// 13 «Denn vor dreitausend Jahren»: la cueva (sepia): hombres de las cavernas alrededor del fuego, todos vapeando; «VOR 3000 JAHREN»
shot(12.37, 'P', null, L => { cueva(L); const R = [EXS[12], EXS[13], EXS[14], EXS[15], EXS[16]];
  R.forEach((c, i) => { const a = -PI / 2 + (i - 2) * .55, x = HX + Math.cos(a) * 7, z = -30 + Math.sin(a) * 7 + 14; put(c, x, 0, z, Math.atan2(HX - x, -30 - z)); vapeLoop(c, L, i, { per: 2.2, inh: .5, expr: 'happy' }); FACES.push(c); });
  cm([HX + 3, 8, 6, HX, 4, -24, 48], [HX + 1, 7, 2, HX, 4, -24, 46], L.k); top('VOR 3000 JAHREN', (L.lt - .1) * 3, 'gold', .14, .9); },
  [[.05, 'fire_crackle', .8], [.3, 'cave_drip', .5], [.7, 'vape_puff', .5]]);
// 14 «haben die Leute so viel gedampft,»: la cueva se llena de nubes, todos echan humo a la vez
shot(13.9, 'R', null, L => { cueva(L); const R = [EXS[12], EXS[13], EXS[14], EXS[15], EXS[16], EXS[17]];
  R.forEach((c, i) => { const x = HX - 7.5 + i * 3, z = -26 + (i % 2) * 3; put(c, x, 0, z, (i - 2.5) * -.12); vaper(c, L, L.t0 - .6 + i * .08, .3, { expr: 'joy', pow: 6, size: 1.3, n: 40, up: 1.2, bg: true }); });
  SMK.haze(V(HX, 13, -32), L.T, 30, 20, 3, 8, 5, .3, 3); cm([HX - 4, 6, 4, HX, 5, -26, 48], [HX + 4, 6, 2, HX, 5, -26, 48], L.k); SHC = V(HX, 0, -26); },
  [[.05, 'big_puff', .8], [.5, 'cough_group', .5], [.8, 'fire_crackle', .5]]);
// 15 «dass wir es heute brauchen.»: la calle de hoy: todos caminan con su vape, nubes por encima
shot(15.34, 'W', null, L => { strasseS(L); [EXS[18], EXS[19], EXS[20], EXS[21]].forEach((c, i) => { const x = SX - 6 + i * 4, z = 12 - (i % 2) * 6; put(c, x, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + L.lt * 2.2, 0); POST.push(() => toCam(c));
    vapeLoop(c, L, i, { bg: false, per: 1.4, inh: .3, expr: 'happy', pose: { lLx: Math.sin(L.T * 9 + i) * .5, lRx: -Math.sin(L.T * 9 + i) * .5, aLx: -Math.sin(L.T * 9 + i) * .4 } }); });
  cm([SX - 2, 6, 34, SX, 4.4, 12, 46], [SX + 2, 5.6, 32, SX, 4.4, 13, 44], L.k); top('HEUTE', (L.lt - .1) * 3, 'cyan', .14); SHC = V(SX, 0, 12); },
  [[.05, 'street_amb', .6], [.3, 'footsteps', .5], [.6, 'vape_puff', .5]]);
// 16 «Keine Vape,»: un vecino sin vape: se agarra el cuello, cara morada, nadie le ayuda
shot(16.44, 'C', 'punch', L => { strasseS(L); const c = EXS[22]; pose(c, SX, 0, 8, .2, L, { aLx: 1.9, aRx: 1.9, aLz: -.4, aRz: -.4, aLe: 2.2, aRe: 2.2, lean: .15 + Math.sin(L.T * 20) * .03, headX: -.3 }, 'shock', { mouth: 'grimace_wide', eyes: 'terror' }); FACES.push(c);
  onFace(c, 6, .2, .6, 42, L.k, 5); TINT = 'rgba(80,0,140,.12)'; top('KEINE VAPE', (L.lt - .1) * 3.5, 'red', .14); }, [[.05, 'choke', .9], [.3, 'heartbeat', .7]]);
// 17 «keine Luft.»: se cae de rodillas; su amiga le pasa su vape y da una calada salvadora
shot(17.2, 'S', null, L => { strasseS(L); const c = EXS[22], f = EXS[23]; pose(c, SX, -.6, 8, .4, L, { crouch: .6, aLx: 1.4, aRx: .6, headX: -.2, lean: .3 }, 'shock', { mouth: 'grimace', eyes: 'worried' });
  pose(f, SX + 3, 0, 9, -PI / 2 - .3, L, { aRx: 1.5, aRe: .2, aRz: -.2, lean: .2 }, 'worried', { mouth: 'o' }); holdV(f, L, { raise: .3, pose: { aRx: 1.5, aRe: .2 } }); FACES.push(c, f);
  orb(L.k, V(SX + 1.5, 2.8, 8.5), null, [15, -.5, .2, 46], [13, -.3, .16, 46]); top('KEINE LUFT', (L.lt - .05) * 3.5, 'red', .14); }, [[.05, 'body_fall', .7], [.25, 'gasp', .6]]);
// 18 «Hunger?»: la cocina: me agarro la tripa, que ruge
shot(17.89, 'Z', null, L => { kuecheS(L); pose(ich, UX + 1, 0, 7, -.2, L, { aLx: .6, aRx: .6, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5, crouch: .12, lean: .15 }, 'sad', { mouth: 'wavy' }); FACES.push(ich);
  onBody(ich, 13, -.1, .1, 44, L.k, 11); top('HUNGER?', (L.lt - .05) * 4, 'gold', .14); }, [[.05, 'stomach_growl', 1], [.3, 'cartoon_boing', .3]]);
// 19 «Dann stellst du auf Döner-Geschmack.»: aprieto el botón del vape: pone DÖNER; calada y nube marrón con olor a döner; feliz
shot(18.27, 'F', null, L => { kuecheS(L); put(ich, UX + 1, 0, 7, -.3); vaper(ich, L, L.t0 + .25, .45, { expr: 'joy', flav: ['DÖNER', '#ffb060'], col: 0xe0b080 });
  onFace(ich, 6, 0, .9, 42, L.k, 5.2); top('DÖNER-GESCHMACK', (L.lt - .15) * 3, 'gold', .13, .9); }, [[.05, 'button_beep', .7], [.5, 'vape_puff', .9], [1.1, 'yum', .6]]);
// 20 «Durst? Apfelschorle-Geschmack.»: otro clic: APFELSCHORLE; nube dorada con burbujitas
shot(19.8, 'I', null, L => { kuecheS(L); put(ich, UX - 1, 0, 9.5, -.1); vaper(ich, L, L.t0 + .35, .5, { expr: 'happy', flav: ['APFELSCHORLE', '#ffe060'], col: 0xfff0a0 });
  onBody(ich, 10, -.15, .1, 42, L.k, 8.6, .05); badge('tag', 'DURST?', W / 2, H * .1, (L.lt) * 4); top('APFELSCHORLE', (L.lt - .4) * 3, 'gold', .17, .9); }, [[.05, 'gulp', .6], [.3, 'button_beep', .7], [.6, 'fizz', .7], [.9, 'vape_puff', .7]]);
// 21 «Aber wenn du frech bist,»: le saco la lengua a mamá, que se pone en jarras
shot(21.3, 'W', null, L => { kuecheS(L); pose(ich, UX - 1.5, 0, 8, .9, L, { aRx: 2.4, aRz: -.6, aRe: 1.8, aLx: 2.4, aLz: .6, aLe: 1.8, headY: Math.sin(L.T * 8) * .2 }, 'smug', { mouth: 'grin', eyes: 'wink' });
  pose(mama, UX + 1.5, 0, 8.6, -PI / 2 - .2, L, { aLx: .4, aRx: .4, aLz: .9, aRz: .9, aLe: 1.9, aRe: 1.9, lean: -.05 }, 'angry', { mouth: 'frown' }); FACES.push(ich, mama);
  cm([UX - 1, 6, 25, UX, 4, 8.3, 44], [UX + 1, 5.8, 23, UX, 4, 8.3, 44], L.k); top('FRECH', (L.lt - .3) * 3, 'red', .14); }, [[.05, 'raspberry', .7], [.5, 'hmph', .6]]);
// 22 «stellt Mama dich»: mamá me quita el vape y aprieta el botón (primer plano del vape: ROSENKOHL)
shot(22.62, 'C', 'punch', L => { kuecheS(L); put(mama, UX, 0, 6, .2); holdV(mama, L, { raise: .55, flav: ['ROSENKOHL', '#7aff6a'], pose: { aLx: 1.3, aLz: -.4, aLe: 1.3 } }); cara(mama, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(mama);
  const v = VP.get(mama); v.updateMatrixWorld(true); const p = v.localToWorld(V(0, .5, 0)); { const t = p.clone().lerp(hp(mama), .5); cam([t.x + 1.4, t.y + 1, t.z + 7 - L.k * .8], [t.x, t.y, t.z], 42); } }, [[.1, 'button_beep', .8], [.4, 'evil_laugh', .4]]);
// 23 «auf Rosenkohl.»: mi nube sale verde; pongo cara de asco
shot(23.4, 'P', null, L => { kuecheS(L); put(ich, UX - 1, 0, 6, .1); vaper(ich, L, L.t0 - .15, .35, { expr: 'sad', flav: ['ROSENKOHL', '#7aff6a'], col: 0x7ad85a, after: 'grimace_wide', eyes: L.lt > .5 ? 'squint' : undefined });
  onFace(ich, 5.6, 0, -.8, 42, L.k, 4.8); TINT = 'rgba(40,160,40,.08)'; top('ROSENKOHL', (L.lt - .05) * 3.5, 'green', .14); }, [[.05, 'vape_puff', .8], [.4, 'gag', .8]]);
// 24 «Oder noch schlimmer:»: mamá, primer plano desde abajo, sonrisa malvada, la luz de la lámpara parpadea
shot(24.22, 'G', 'slow', L => { kuecheS(L); pose(mama, UX, 0, 4, 0, L, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 2, aRe: 2, headX: .1 }, 'smug', { mouth: 'grin', eyes: 'squint' }); FACES.push(mama);
  onFace(mama, 4.6, -1.4, 0, 42, L.k, 4); lp(0, UX, 11, 0, 30 + (Math.sin(L.T * 30) > .3 ? 20 : 0), 0xffe0b0, 40); }, [[.05, 'thunder', .5], [.3, 'evil_laugh', .6]]);
// 25 «auf Leberwurst.»: nube rosa-marrón; me pongo verde y me tapo la boca
shot(25.25, 'C', 'punch', L => { kuecheS(L); put(ich, UX + 1, 0, 7, -.3); vaper(ich, L, L.t0 - .1, .3, { expr: 'sad', flav: ['LEBERWURST', '#ff9ab0'], col: 0xc89a8a, after: 'grimace_wide', eyes: 'cry' }); if (L.lt > .7) sweat(ich, L.T, 2);
  onFace(ich, 5.4, 0, .7, 42, L.k, 4.6); TINT = 'rgba(120,80,40,.1)'; top('LEBERWURST', (L.lt - .05) * 3.5, 'red', .14); }, [[.05, 'vape_puff', .8], [.45, 'vomit_gag', .8]]);
// 26 «Ich heiße Flocke,»: yo en la plaza, saludo; mi nombre en un cartelito
shot(26.54, 'S', null, L => { stadt(L); pose(ich, 0, 0, 58, 0, L, WAVE(L.T), 'happy', { mouth: 'open_smile' }); FACES.push(ich); crowdBox(L, -20, 20, 44, 50, 8, 8, { mode: i => i % 2 ? 'walk' : 'talk' });
  onBody(ich, 13, .2, .12, 42, L.k, 11, -.1); top('FLOCKE', (L.lt - .4) * 3, 'cyan', .14); }, [[.05, 'pop', .5], [.4, 'ding', .6]]);
// 27 «und ich habe die kleinste»: doy una calada fuerte… y sale una nubecita de nada
shot(28.0, 'Z', null, L => { stadt(L); put(ich, 0, 0, 58, .15); vaper(ich, L, L.t0 - .1, .4, { expr: 'determined', size: .22, n: 8, pow: 1.4, after: 'flat', dens: .9 });
  onFace(ich, 5.6, 0, .6, 42, L.k, 4.8); top('MINI', (L.lt - .6) * 3, 'tag', .14); }, [[.05, 'inhale', .7], [.6, 'tiny_puff', .9], [.8, 'sad_trombone', .4]]);
// 28 «Wolke der ganzen Stadt.»: plano general: a mi alrededor todos echan nubes enormes; la mía, diminuta
shot(28.88, 'R', null, L => { stadt(L); put(ich, 0, 0, 58, 0); vaper(ich, L, L.t0 - .9, .3, { expr: 'sad', size: .22, n: 8, pow: 1.4, after: 'flat' });
  [EXS[24], EXS[25], EXS[26], EXS[27], EXS[28]].forEach((c, i) => { const a = (i - 2) * .55, x = Math.sin(a) * 7, z = 58 - Math.cos(a) * 6 + 2; put(c, x, 0, z, a * .4); vaper(c, L, L.t0 - .95 + i * .1, .4, { expr: 'smug', size: 2.2, pow: 8, n: 70, up: 1.4, bg: true }); });
  cm([0, 10, 82, 0, 4, 55, 46], [0, 12, 78, 0, 4.4, 55, 48], L.k); badge3('tag', 'MEINE', V(0, 7, 58), (L.lt - .2) * 3); SHC = V(0, 0, 56); }, [[.05, 'big_puff', .7], [.4, 'crowd_laugh', .5]]);
// 29 «Sogar mein großer Bruder»: mi hermano en el sofá del salón (cuarto de la ventana) hace anillos de humo perfectos
shot(30.22, 'I', null, L => { haus(L); put(bro, FX + 1, 7.6, -12, .1); vaper(bro, L, L.t0 - .1, .4, { expr: 'smug', size: 1.4, pow: 4, n: 40 }); show(BALL1, FX - 8, 7.6, -16);
  onBody(bro, 12, -.25, .1, 44, L.k, 10.5, -.05); lp(0, FX, 18, -4, 50, 0xffd8a0, 40); badge('tag', 'MEIN BRUDER', W / 2, H * .14, (L.lt - .1) * 3); }, [[.05, 'vape_puff', .8], [.5, 'smoke_ring', .5]]);
// 30 «lacht mich aus.»: se parte de risa y me señala
shot(31.28, 'C', 'punch', L => { haus(L); pose(bro, FX + 1, 7.6, -12, -.1, L, LAUGH(L.T), 'joy'); laughF(bro, L.T); FACES.push(bro); onFace(bro, 5, 0, -.6, 42, L.k, 4.3); lp(0, FX, 18, -4, 50, 0xffd8a0, 40); },
  [[.02, 'laugh_man', 1], [.5, 'laugh_man', .6]]);
// 31 «Am vierzehnten März»: el calendario de la cocina: 14 rodeado en rojo
shot(32.15, 'W', null, L => { kuecheS(L); calDraw('m14'); show(CAL, UX - 9, 9.6, -13.6, 0, .9); cm([UX - 9.4, 9.4, 4, UX - 9, 9.4, -13.6, 46], [UX - 9, 9.4, 2, UX - 9, 9.4, -13.6, 46], L.k); top('14. MÄRZ', (L.lt - .15) * 3, 'gold', .13); },
  [[.1, 'marker_circle', .8], [.5, 'ding', .5]]);
// 32 «ist der Nationale Vape-Tag.»: la plaza en fiesta: escenario, pancarta, guirnaldas y todo el pueblo celebrando con nubes de colores
shot(33.31, 'Z', 'punch', L => { stadt(L); crowdBox(L, -22, 22, -10, 10, 22, 9, { mode: i => i % 3 ? 'cheer' : 'clap', face: V(0, 5, -26) }); confetti(V(0, 0, 0), L.t0, L.T, 50, 16);
  cm([0, 9, 30, 0, 9, -26, 50], [0, 11, 24, 0, 10, -26, 48], L.k); SHC = V(0, 0, -10); }, [[.02, 'crowd_cheer', .8], [.2, 'fanfare', .6], [.6, 'party_horn', .5]]);
// 33 «Die größte Wolke gewinnt»: un concursante en el escenario echa una nube que sube por encima de la plaza
shot(34.82, 'F', null, L => { stadt(L); const c = EXS[29]; put(c, 6, 4, -23, -.2); vaper(c, L, L.t0 - .2, .3, { expr: 'determined', size: 3, pow: 12, n: 90, up: 2.5, dirUp: 1.4, life: 3.4 });
  crowdBox(L, -16, 16, -12, -4, 10, 10, { mode: 'look', face: V(4, 14, -23), expr: 'shock' }); cm([8, 12, 4, 6, 8, -23, 50], [9, 11.4, 2, 6, 9.6, -23, 52], L.k); SHC = V(6, 0, -20); top('GRÖSSTE WOLKE', (L.lt - .2) * 3, 'gold', .13, .9); },
  [[.05, 'inhale_long', .7], [.4, 'big_puff', 1], [.7, 'crowd_oooh', .6]]);
// 34 «die Goldene Vape,»: el trofeo: la Goldene Vape gira sobre un cojín rojo, destellos
shot(35.96, 'I', 'slow', L => { stadt(L); show(GOLDV, 5, 8.5, -24, L.T * 1.6, 1.9); GOLDV.userData.setGlow(1.4); const cu = PILLOW; show(cu, 5, 7.9, -24, 0, 1); show(PED, 5, 4, -24, 0, .9); sparkle(V(5, 10.5, -24), L.T, 16, 3);
  cm([5, 10, -12, 5, 9.6, -24, 44], [5, 9.8, -14, 5, 9.6, -24, 42], L.k); lp(0, 5, 16, -18, 40, 0xffe0a0, 30); top('GOLDENE VAPE', (L.lt - .15) * 3, 'gold', .13, .9); }, [[.05, 'sparkle', .8], [.3, 'choir_ah', .5]]);
// 35 «und dein Gesicht kommt»: el último ganador (el alcalde) posa sonriendo: flash del fotógrafo
shot(37.0, 'F', null, L => { stadt(L); pose(mayor, 5, 4, -24, -.1, L, { aLx: .4, aRx: 2.4, aRz: .4, aRe: .6 }, 'happy', { mouth: 'grin' }); FACES.push(mayor); holdV(mayor, L, { special: GOLDV, raise: .9, pose: { aRx: 2.4 } });
  onFace(mayor, 6, 0, .7, 42, L.k, 5.2); if (L.lt > .35 && L.lt < .5) grade.uniforms.flash.value = .8; badge('tag', 'GEWINNER', W / 2, H * .14, (L.lt - .1) * 3); }, [[.35, 'camera_flash', 1], [.5, 'crowd_cheer', .4]]);
// 36 «auf den Geldschein.»: la foto se convierte en el billete de 50 WOLKEN-EURO con su cara
shot(38.12, 'Z', 'punch', L => { stadt(L); show(NOTE_M, 0, 10, 30, 0, 1); NOTE_M.rotation.set(-.1, Math.sin(L.T * 2) * .15, Math.sin(L.T * 1.3) * .05);
  cm([0, 9.3, 35.2, 0, 9.1, 30, 40], [0, 9.3, 34.4, 0, 9.1, 30, 40], L.k); notesRain(V(0, 0, 30), L.t0, L.T, 14, { h: 14, spread: 4 }); top('GELDSCHEIN', (L.lt - .2) * 3, 'green', .13); },
  [[.05, 'cash_reg', .9], [.3, 'money_rain', .6]]);
// ---------- b: la Geheimwaffe, Marlon, la cámara, el hermano, el melocotón (39,18 – 70,41 s) ----------
// valla de madera blanca entre la acera y el jardín de Marlon (a lo largo de z, en x = SX + 17)
const FENCE = P_((() => { const g = new THREE.Group(); const w = mat(0xf8f6f0, { roughness: .6 }); for (let k = 0; k < 15; k++) { box(.5, 3.2, .8, w, .08, g, 0, 1.6, -14 + k * 2); const t = new THREE.Mesh(new THREE.ConeGeometry(.45, .7, 4), w); t.position.set(0, 3.5, -14 + k * 2); t.rotation.y = PI / 4; g.add(t); }
  for (const y of [1, 2.4]) box(.3, .4, 30, w, .05, g, -.3, y, 0); return castSh(g); })());
// cartelitos de lo que robó Marlon (4): gnomo, bici, maceta, buzón
const LOOT = [0xd8323a, 0x2a6ad8, 0xffb020, 0x2ab86a].map((c, i) => P_(castSh((() => { const g = new THREE.Group(); if (i === 0) { cyl(.6, .8, 1.8, mat(0x2a6ad8), 10, g, 0, .9, 0); sphere(.55, mat(0xf2c4a0), g, 0, 2.2, 0, 10, 8); const h = new THREE.Mesh(new THREE.ConeGeometry(.6, 1.4, 10), mat(0xd8323a)); h.position.y = 3.1; g.add(h); }
  else if (i === 1) { for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(1, .12, 6, 20), mat(0x1a1a1a)); w.position.set(s * 1.3, 1, 0); g.add(w); } box(2.6, .2, .2, mat(c), .05, g, 0, 1.6, 0); }
  else if (i === 2) { cyl(.9, .7, 1.4, mat(0xb85a2a), 10, g, 0, .7, 0); sphere(1, mat(0xff6aa8), g, 0, 2, 0, 8, 6); }
  else { cyl(.12, .12, 3, mat(0x2a2a30), 6, g, 0, 1.5, 0); box(1.4, 1.1, 2, mat(0xffd23f), .2, g, 0, 3.4, 0); } return g; })())));
// marco de cámara de vigilancia (2D): REC parpadeando, hora, esquinas
const cctv = (T, txt) => FX2D.push(c => { c.save(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 8; const m = 70, l = 110;
  for (const [x, y, dx, dy] of [[m, m + 120, 1, 1], [W - m, m + 120, -1, 1], [m, H - m - 380, 1, -1], [W - m, H - m - 380, -1, -1]]) { c.beginPath(); c.moveTo(x, y + dy * l); c.lineTo(x, y); c.lineTo(x + dx * l, y); c.stroke(); }
  c.font = `700 56px ${FONT}`; c.textBaseline = 'middle'; if (Math.floor(T * 2) % 2) { c.fillStyle = '#ff2020'; c.beginPath(); c.arc(m + 50, m + 170, 18, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText('REC', m + 80, m + 172);
  c.textAlign = 'right'; c.font = `700 40px ${FONT}`; c.fillText(txt, W - m - 20, m + 172); c.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore(); });
// cronómetro de entrenamiento (2D)
const stopwatch = (s, k) => badge('num', s, W / 2, H * .14, k);

// 37 «Dieses Jahr hatte ich eine Geheimwaffe:»: mi cuarto de noche: abro la caja fuerte y sale una luz naranja
shot(38.93, 'R', null, L => { zimmer(L, true); show(SAFE, KX + 4, 0, -9.4, -.3, 1); SAFE.userData.door.rotation.y = -easeOut(clamp(L.lt / .9)) * 1.6; SAFE.userData.glow.intensity = 30 * clamp(L.lt / .6);
  pose(ich, KX + 6.6, 0, -5.2, faceTo(V(KX + 6.6, 0, -5.2), V(KX + 4, 0, -9.4)), L, { crouch: .45, lean: .3, aRx: 1.4, aRe: .4, aLx: .6, headX: .2 }, 'smug', { mouth: 'smirk' }); FACES.push(ich);
  cm([KX + 1.4, 5.4, -11, KX + 6.6, 3.6, -5.2, 48], [KX + 1.8, 5.2, -10.6, KX + 6.6, 3.8, -5.2, 44], L.k); badge('tag', 'GEHEIMWAFFE', W / 2, H * .14, (L.lt - .4) * 3); },
  [[.05, 'safe_dial', .8], [.5, 'door_creak', .6], [.8, 'choir_ah', .5]]);
// 38 «Pfirsich-Turbo Supreme.»: el vape melocotón con dorado, brillando en mi mano; destellos y zoom lento
shot(40.54, 'F', 'slow', L => { zimmer(L, true); put(ich, KX + 1, 0, -4, .5); holdV(ich, L, { special: PFIRSICH, raise: .62, pose: { aLx: .4 } }); PFIRSICH.userData.setGlow(1.2 + Math.sin(L.T * 5) * .3); cara(ich, L.T, { expr: 'happy', eyes: 'happy', mouth: 'open_smile' });
  PFIRSICH.updateMatrixWorld(true); const p = PFIRSICH.localToWorld(V(0, .7, 0)); cam([p.x + 2.2, p.y + .8, p.z + 3.6 - L.k * .6], [p.x, p.y + .2, p.z], 40); sparkle(p, L.T, 14, 1.4); lp(2, p.x + 1, p.y + 1, p.z + 1, 20, 0xff9a6a, 8);
  SMK.tint.set(0xffb090); SMK.puff(PFIRSICH.localToWorld(V(0, 1.45, 0)), V(0, 1, 0), L.T, L.t0, 1.6, { pow: 1.2, size: .35, n: 24, dens: .7, seed: 12, life: 1.6 }); top('PFIRSICH-TURBO', (L.lt - .05) * 3, 'gold', .12, .85); top('SUPREME', (L.lt - .9) * 3, 'red', .19, .8); },
  [[.05, 'sparkle', .9], [.9, 'ding_reveal', .7]]);
// 39 «Drei Monatsgehälter.»: pagué tres sobres de sueldo: los lanzo uno a uno sobre la cama
shot(42.28, 'Z', 'punch', L => { zimmer(L, true); pose(ich, KX - 3, 0, 3, -.9, L, { aRx: 1.5, aRe: .3, aLx: .5, lean: .1 }, 'worried', { mouth: 'grimace' }); sweat(ich, L.T, 2); FACES.push(ich);
  ENV.forEach((e, i) => { const k = clamp((L.lt - .1 - i * .28) / .35); const a = [KX - 4.4, 5.4, 3.6], b = [KX - 9 + (i - 1) * 1.8, 4.75, 1 + i * .8]; const p = arc(a, b, 1.6, easeOut(k)); e.visible = k > 0; e.position.copy(p); e.rotation.set(k > .99 ? -PI / 2 : k * 6, i, 0); });
  cm([KX + 3, 7.4, 14, KX - 4, 4.6, 2.8, 46], [KX + 2, 7.2, 13, KX - 4, 4.6, 2.8, 44], L.k); top('3 MONATSGEHÄLTER', (L.lt - .1) * 3, 'green', .13, .85); }, [[.1, 'paper_slap', .7], [.38, 'paper_slap', .7], [.66, 'paper_slap', .7], [.8, 'cash_reg', .6]]);
// 40 «Und ich wusste genau,»: en la calle, delante de mi casa, miro fijamente hacia la casa de enfrente
shot(43.63, 'S', null, L => { strasseS(L); pose(ich, SX - 6, 0, -8, PI / 2 + .25, L, { aLx: .2, aRx: .2, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9 }, 'angry', { mouth: 'frown' }); FACES.push(ich);
  crowdBox(L, SX - 4, SX + 4, 14, 30, 3, 21, { mode: 'walk', dir: PI / 2 }); onBody(ich, 12, -.2, .1, 44, L.k, 10.5, -.05); }, [[.05, 'street_amb', .6], [.3, 'hmph', .6]]);
// 41 «wer sie geklaut hat.»: primer plano: entrecierro los ojos
shot(44.67, 'C', 'punch', L => { strasseS(L); pose(ich, SX - 6, 0, -8, PI / 2 - .15, L, { headX: .05 }, 'sus', { mouth: 'flat', eyes: 'squint' }); FACES.push(ich); onFace(ich, 4.6, 0, .4, 40, L.k, 3.9); },
  [[.05, 'sus_sting', .8]]);
// 42 «Marlon von nebenan.»: Marlon, apoyado en la valla de su jardín, sonrisa chulesca
shot(45.6, 'W', null, L => { strasseS(L); show(FENCE, SX + 17.5, 0, -40, 0, 1); pose(marlon, SX + 19.2, 0, -40, -PI / 2 + .2, L, { lean: .18, aLx: 1.2, aLz: -.1, aLe: 1.1, aRx: .9, aRz: -.1, aRe: 1.4, headY: Math.sin(L.T * 2) * .1 }, 'smug', { mouth: 'smirk' }); FACES.push(marlon);
  onBody(marlon, 13, -.15, .1, 44, L.k, 11, .05); top('MARLON', (L.lt - .2) * 3, 'big', .13); }, [[.05, 'whistle', .6], [.4, 'gum_pop', .5]]);
// 43 «Er hat schon viermal»: de noche, Marlon cruza la calle de puntillas con un gnomo robado
shot(46.9, 'I', null, L => { strasseS(L, 'night'); const x = SX + 6 - L.lt * 4; put(marlon, x, 0, -4, -PI / 2); actuar(marlon, 0, [[0, { ...walkP(L.T * .6, 1), crouch: .25, lean: .25, aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(marlon, L.T, { expr: 'smug', mouth: 'smirk', eyes: 'side_r' }); FACES.push(marlon);
  show(LOOT[0], x - .4, 1.6, -5.6, -PI / 2, .6); onBody(marlon, 14, .35, .12, 44, L.k, 12, .25); }, [[.05, 'sneak_steps', .8], [.4, 'cricket', .5]]);
// 44 «geklaut.»: en su jardín, el botín de los cuatro robos (gnomo, bici, maceta, buzón) y «4×»
shot(47.8, 'C', 'punch', L => { strasseS(L); show(FENCE, SX + 17.5, 0, -40, 0, 1); LOOT.forEach((o, i) => show(o, SX + 21 + (i % 2) * 3, 0, -44 + i * 2.6, -PI / 2 + .3, 1)); pose(marlon, SX + 23, 0, -35, -PI / 2 - .5, L, { aRx: 2.6, aRz: .3, aLx: .3 }, 'smug', { mouth: 'grin' }); FACES.push(marlon);
  cm([SX + 4, 7, -30, SX + 22, 3.4, -40, 48], [SX + 5, 6.6, -31, SX + 22, 3.4, -40, 46], L.k); top('4×', (L.lt - .05) * 4, 'red', .13, 1.3); }, [[.05, 'impact', .6], [.2, 'cash', .5]]);
// 45 «Ich habe ihn gefragt, ob er sie gesehen hat.»: en la valla: le pregunto; bocadillo «MEINE VAPE?»
shot(48.58, 'R', null, L => { strasseS(L); show(FENCE, SX + 17.5, 0, -40, 0, 1); pose(ich, SX + 15.6, 0, -40, PI / 2, L, { aRx: 1.1, aRz: -.2, aRe: 1.4, aLx: .3 }, 'worried'); talk(ich, L.T, 48.58, 50.29, 'worried');
  pose(marlon, SX + 19.4, 0, -40, -PI / 2, L, { aLx: .3, aRx: .3, aLz: .7, aRz: .7, aLe: 1.8, aRe: 1.8 }, 'smug', { mouth: 'smirk' }); FACES.push(ich, marlon); bubble(ich, 'MEINE VAPE?', (L.lt - .2) * 3, 1.6);
  cm([SX + 17.5, 5.6, -24, SX + 17.5, 4.2, -40, 46], [SX + 17.5 + 1.2, 5.4, -25.5, SX + 17.5, 4.2, -40, 44], L.k); }, [[.05, 'talk_mumble', .5]]);
// 46 «Er meinte:»: Marlon, primer plano, se ríe por lo bajo
shot(50.29, 'G', null, L => { strasseS(L); show(FENCE, SX + 17.5, 0, -40, 0, 1); pose(marlon, SX + 19.4, 0, -40, -PI / 2 + .2, L, { aLx: .3, aRx: .3, aLz: .7, aRz: .7, aLe: 1.8, aRe: 1.8, headX: Math.sin(L.T * 12) * .04 }, 'smug', { mouth: 'grin', eyes: 'squint' }); FACES.push(marlon);
  onFace(marlon, 4.8, 0, .6, 42, L.k, 4.1); }, [[.05, 'snicker', .8]]);
// 47 «„Hast du unter deinem Hintern nachgeschaut?"»: Marlon me señala el culo; bocadillo
shot(51.44, 'F', null, L => { strasseS(L); show(FENCE, SX + 17.5, 0, -40, 0, 1); pose(marlon, SX + 19.4, 0, -40, -PI / 2 - .2, L, { aRx: 1.1, aRz: -.1, aRe: .1, lean: .1, aLx: .3 }, 'smug', { mouth: 'open_smile' }); talk(marlon, L.T, 50.41, 52.5, 'smug');
  pose(ich, SX + 15.6, 0, -40, PI / 2 + .3, L, { aLx: .3, aRx: .3 }, 'confused', { mouth: 'o' }); FACES.push(ich, marlon); bubble(marlon, 'UNTERM HINTERN?', (L.lt - .1) * 3, 1.6);
  cm([SX + 11, 5.4, -27, SX + 17.5, 3.6, -40, 46], [SX + 11.6, 5.2, -28, SX + 17.5, 3.6, -40, 44], L.k); }, [[.05, 'talk_mumble', .5], [.6, 'cartoon_boing', .4]]);
// 48 «Hab ich.»: me giro y me miro el trasero (de verdad)
shot(52.5, 'S', null, L => { strasseS(L); pose(ich, SX + 14, 0, -36, PI / 2 - .9, L, { twist: .9 * easeOut(clamp(L.lt * 3)), headY: 1.1 * easeOut(clamp(L.lt * 3)), headX: .35, lean: .1, aLx: .6, aRx: -.4 }, 'confused', { mouth: 'o' }); FACES.push(ich);
  onBody(ich, 12, -1.3, .12, 44, L.k, 10.5, -1.1); }, [[.05, 'cloth_rustle', .7], [.4, 'hmm', .5]]);
// 49 «Da war sie nicht.»: nada; me encojo de hombros, «?»
shot(53.44, 'Z', null, L => { strasseS(L); pose(ich, SX + 14, 0, -36, PI / 2 + .4, L, GEST.shrug ?? { aLx: .6, aRx: .6, aLz: .9, aRz: .9, aLe: 1.6, aRe: 1.6 }, 'confused', { mouth: 'wavy' }); FACES.push(ich);
  onFace(ich, 6, 0, -.5, 42, L.k, 5.3); top('?', (L.lt - .1) * 3, 'q', .14); }, [[.05, 'shrug', .6], [.3, 'sad_trombone', .4]]);
// 50 «Aber sein Zimmer roch»: la casa de Marlon: por su ventana sale un aroma naranja que serpentea hasta la calle
shot(54.32, 'W', null, L => { strasseS(L); SMK.tint.set(0xffa070); for (let k = 0; k < 3; k++) SMK.puff(V(SX + 24, 10 - k, -40 + k * 2), V(-1, .05, .2), L.T, L.t0 - 1.5 + k * .3, 2.5, { pow: 2.4, size: 1.5, n: 30, dens: .75, seed: 30 + k, life: 3.5, up: .1 });
  show(FENCE, SX + 17.5, 0, -40, 0, 1); cm([SX - 4, 8, -22, SX + 22, 8, -40, 48], [SX - 2, 8.6, -24, SX + 22, 8.4, -40, 46], L.k); top('ROCH NACH…', (L.lt - .2) * 3, 'gold', .13, .85); }, [[.05, 'wind_soft', .6], [.3, 'sniff', .6]]);
// 51 «nach Pfirsich.»: olfateo con los ojos cerrados, el aroma naranja me rodea
shot(55.06, 'P', null, L => { strasseS(L); pose(ich, SX + 14, 0, -36, PI / 2 + .3, L, { headX: -.2 + Math.sin(L.T * 10) * .04, lean: -.06 }, 'happy', { eyes: 'closed', mouth: 'o' }); FACES.push(ich);
  SMK.tint.set(0xffa070); SMK.puff(hp(ich).add(V(3, 1, -1)), V(-1, .1, .4), L.T, L.t0 - 1, 2.2, { pow: 1.6, size: .9, n: 26, dens: .6, seed: 33, life: 3 }); onFace(ich, 5.2, 0, .8, 42, L.k, 4.5); top('PFIRSICH', (L.lt - .1) * 3, 'gold', .14); },
  [[.05, 'sniff', .9], [.5, 'sparkle', .4]]);
// 52 «Also habe ich eine Kamera»: de día en mi cuarto, subo una camarita a la estantería, entre los libros
shot(56.1, 'R', null, L => { zimmer(L, false); pose(ich, KX + 4, 0, -2, .2, L, { aRx: 1.05, aRz: -.1, aRe: .9, aLx: 1.05, aLz: .1, aLe: .9, headX: .15 }, 'sus', { mouth: 'smirk' }); FACES.push(ich);
  attach(CAMP, ich.aR.hand, [.3, -.9, .7], [0, 0, 0], 1.3); CAMP.userData.led.visible = Math.floor(L.T * 3) % 2 === 0; onBody(ich, 11, .1, .1, 44, L.k, 9.4, -.05); badge('tag', 'KAMERA', W / 2, H * .14, (L.lt - .3) * 3); },
  [[.05, 'footsteps_wood', .5], [.5, 'click_set', .7]]);
// 53 «in meinem Zimmer versteckt.»: la cámara escondida entre los libros; la lucecita roja parpadea
shot(57.36, 'I', 'slow', L => { zimmer(L, false); show(CAMP, KX + 10.6, 9.2, -9.6, .25, 1); CAMP.userData.led.visible = Math.floor(L.T * 3) % 2 === 0; cm([KX + 9.2, 9.6, -4.6, KX + 10.6, 9.2, -9.6, 38], [KX + 9.6, 9.4, -6.2, KX + 10.6, 9.2, -9.6, 36], L.k); DOF = 2; },
  [[.05, 'beep_small', .7], [.7, 'beep_small', .7]]);
// 54 «Als ich mir das Video angeschaut habe,»: de noche, en la cama con el portátil; la pantalla me ilumina la cara
shot(58.79, 'B', null, L => { zimmer(L, true); sit(ich, KX - 8, 4.4, -1, PI / 2 + .35, L, { aLx: 1.1, aRx: 1.1, aLe: 1.2, aRe: 1.2, headX: .15 }); cara(ich, L.T, { expr: 'worried', mouth: 'o' }); FACES.push(ich);
  show(LAP, KX - 5.6, 4.6, -.1, -PI / 2 + .35, 1); LAP.userData.draw((c, w, h) => { c.fillStyle = '#1a2a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff3030'; c.font = `700 30px ${FONT}`; c.fillText('● REC', 18, 40); c.fillStyle = '#9ab0c0'; c.fillRect(40, 70, 240, 110); });
  lp(2, KX - 5, 6.6, -.4, 26, 0x7ab8ff, 10); cm([KX - .5, 7.6, -4.4, KX - 7, 5.6, -1.4, 44], [KX - 1.4, 7.4, -4, KX - 7, 5.6, -1.4, 42], L.k); }, [[.05, 'laptop_open', .7], [.4, 'keyboard', .5]]);
// 55 «war es nicht Marlon.»: la grabación (blanco y negro): se abre la puerta de mi cuarto, entra una sombra
shot(60.67, 'G', null, L => { zimmer(L, true); KZ.DOOR.rotation.y = -easeOut(clamp(L.lt / .8)) * 1.2; put(bro, KX + 16, 0, 2, -PI / 2); actuar(bro, 0, [[0, { crouch: .2, lean: .2, aLx: .6, aRx: .6 }]], { T: L.T }); cara(bro, L.T, { expr: 'sus', mouth: 'flat' }); DARK = .25;
  cam([KX + 10.4, 10, -9.4], [KX + 6, 3.6, 2], 60); BW = 1; cctv(L.T, '03:12'); badge('red', 'NICHT MARLON', W / 2, H * .62, (L.lt - .4) * 3, 1, .8); }, [[.05, 'door_creak', .8], [.3, 'tape_hiss', .5]]);
// 56 «Es war mein großer Bruder.»: en la grabación, mi hermano coge el vape de la caja fuerte (zoom lento hasta su cara)
shot(61.76, 'Z', 'slow', L => { zimmer(L, true); show(SAFE, KX + 4, 0, -9.4, -.3, 1); SAFE.userData.door.rotation.y = -1.6; pose(bro, KX + 5, 0, -5.4, faceTo(V(KX + 5, 0, -5.4), V(KX - 13, 0, 10)) + .3, L, { crouch: .3, lean: .25, aRx: 1.6, aRe: .5 }, 'smug', { mouth: 'smirk' }); holdV(bro, L, { special: PFIRSICH, raise: .2, pose: { crouch: .3, lean: .25 } });
  const h = hp(bro); cm([KX - 13, 13, 10, h.x, h.y - 1.5, h.z, 56], [KX - 13, 13, 10, h.x, h.y, h.z, 24], L.k); BW = 1; DARK = .2; cctv(L.T, '03:13'); top('BRUDER?!', (L.lt - .6) * 3, 'red', .13); }, [[.05, 'tape_hiss', .5], [.7, 'gasp', .7]]);
// 57 «Er hat heimlich trainiert.»: de noche, en el salón, mi hermano entrena: caladas enormes y cronómetro
shot(63.51, 'F', null, L => { strasseS(L, 'night'); lp(0, SX + 8, 12, 22, 60, 0xffc070, 40); put(bro, SX + 4, 0, 18, -.4); vaper(bro, L, L.t0 - .3, .5, { expr: 'determined', size: 2.6, pow: 9, n: 80, up: 1 }); sweat(bro, L.T, 2);
  onBody(bro, 13, -.2, .12, 46, L.k, 11, .1); stopwatch('00:' + String(42 + Math.floor(L.lt * 9)).padStart(2, '0'), (L.lt) * 4); badge('tag', 'HEIMLICH', W / 2, H * .2, (L.lt - .3) * 3); }, [[.05, 'stopwatch', .8], [.3, 'big_puff', .8], [.9, 'heavy_breath', .6]]);
// 58 «Und Marlons Zimmer»: el cuarto de Marlon (morado), él tumbado en la cama, satisfecho
shot(64.95, 'S', null, L => { zimmer(L, false, true); sit(marlon, MX - 9, 4.4, -2, PI / 2 + .1, L, { lean: -.35, aLx: 2.8, aRx: 2.8, aLe: 2.4, aRe: 2.4, lLx: .2, lRx: .2, lLk: 0, lRk: 0 }); cara(marlon, L.T, { expr: 'happy', eyes: 'half', mouth: 'smile' }); FACES.push(marlon);
  cm([MX + 2, 8, 9, MX - 9, 4.6, -2, 46], [MX + 1, 7.6, 7.6, MX - 9, 4.6, -2, 44], L.k); badge('tag', 'MARLONS ZIMMER', W / 2, H * .14, (L.lt - .2) * 3); }, [[.05, 'room_amb', .5], [.3, 'yawn', .5]]);
// 59 «roch nach Pfirsich,»: el aroma naranja flota por todo su cuarto
shot(65.73, 'W', null, L => { zimmer(L, false, true); sit(marlon, MX - 9, 4.4, -2, PI / 2 + .1, L, { lean: -.35, aLx: 2.8, aRx: 2.8, aLe: 2.4, aRe: 2.4 }); cara(marlon, L.T, { expr: 'happy', eyes: 'closed', mouth: 'smile' }); FACES.push(marlon);
  SMK.tint.set(0xffa070); SMK.haze(V(MX - 4, 7, -2), L.T, 22, 7, 2, 5, 3.2, .35, 9); cm([MX - 3, 6, 7, MX - 9, 5, -2, 46], [MX - 2.4, 6.4, 6, MX - 9, 5.2, -2, 44], L.k); top('PFIRSICH', (L.lt - .2) * 3, 'gold', .13); }, [[.05, 'sniff', .7], [.4, 'sparkle', .4]]);
// 60 «weil er einen echten Pfirsich»: Marlon se sienta y saca un melocotón de verdad, enorme
shot(66.77, 'C', 'punch', L => { zimmer(L, false, true); sit(marlon, MX - 7.4, 4.4, -1, PI / 2 + .2, L, { aRx: 1.5, aRe: 1.4, aRz: -.2, aLx: .5 }); cara(marlon, L.T, { expr: 'happy', mouth: 'open_smile', eyes: 'happy' }); FACES.push(marlon);
  attach(BIGPEACH, marlon.aR.hand, [0, -.9, .6], [0, 0, 0], .95); onFace(marlon, 6, 0, .9, 42, L.k, 5.2); top('ECHTER PFIRSICH', (L.lt - .2) * 3, 'gold', .13, .85); }, [[.05, 'pop', .6], [.3, 'ding', .5]]);
// 61 «gegessen hat.»: le pega un mordisco; salpica zumo
shot(68.02, 'F', null, L => { zimmer(L, false, true); sit(marlon, MX - 7.4, 4.4, -1, PI / 2 + .2, L, { aRx: 2.2 - Math.sin(L.lt * 9) * .15, aRe: 1.8, aRz: -.3, aLx: .5, headX: .12 }); cara(marlon, L.T, { expr: 'happy', mouth: L.lt > .3 ? 'grin' : 'ah', eyes: 'closed' }); FACES.push(marlon);
  attach(BIGPEACH, marlon.aR.hand, [0, -.9, .6], [0, 0, 0], .95); SPRAY.forEach((s, i) => { if (i > 14 || L.lt < .3) return; const r = RNG(i * 7 + 1), t = L.lt - .3, h = hp(marlon); s.visible = true; s.material.color.set(0xffc060); s.position.set(h.x + (r() - .3) * 3 * t + 1.2, h.y + .2 + 4 * t - 12 * t * t, h.z + (r() - .5) * 3 * t); });
  onFace(marlon, 4.6, 0, -.7, 42, L.k, 4); }, [[.25, 'bite_crunch', 1], [.4, 'slurp', .7]]);
// 62 «Mit Haut und Haaren.»: el melocotón mordido de muy cerca: la pelusa, el mordisco, el zumo
shot(68.75, 'I', null, L => { zimmer(L, false, true); show(BIGPEACH, MX, 6, 0, L.T * .8, 2.4); cm([MX + 3, 10.4, 9.4, MX, 7.8, 0, 40], [MX + 2.2, 10, 8.4, MX, 7.8, 0, 40], L.k); DOF = 2; top('MIT HAUT', (L.lt - .05) * 3.5, 'gold', .14); top('UND HAAREN', (L.lt - .5) * 3.5, 'red', .2); },
  [[.05, 'chew_wet', .9], [.5, 'chew_wet', .7]]);
// 63 «Ekelhaft.»: yo en la acera, cara de asco total, verde
shot(69.89, 'C', 'punch', L => { strasseS(L); pose(ich, SX + 14, 0, -36, PI / 2 + .3, L, { aLx: 1.6, aLz: -.3, aLe: 2.2, lean: -.15, headX: -.1 }, 'sad', { mouth: 'grimace_wide', eyes: 'squint' }); FACES.push(ich); TINT = 'rgba(60,180,40,.12)';
  onFace(ich, 4.6, 0, .5, 40, L.k, 3.9); top('EKELHAFT', (L.lt - .05) * 4, 'green', .14); }, [[.02, 'gag', 1]]);
// ---------- c: el Vape-Tag, la abuela, el alcalde, mi hermano al cielo, la escalera de nubes, la lluvia, el premio y el castigo (70,41 – 116,1 s) ----------
// cartel de frontera «ÖSTERREICH» (rojo-blanco-rojo) junto a la carretera, lejos (z = 640)
const ASIGN = P_(castSh((() => { const g = new THREE.Group(); for (const s of [-1, 1]) cyl(.25, .25, 9, mat(0x9aa0a8, { metalness: .7 }), 8, g, s * 3.6, 4.5, 0);
  const t = textPlane(9, 5, 450, 250, (c, w, h) => { c.fillStyle = '#ed2939'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.fillRect(0, h / 3, w, h / 3); c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#1a1a1a'; c.font = `700 58px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ÖSTERREICH', w / 2, h / 2 + 3); });
  t.position.set(0, 8, .3); g.add(t); box(9.4, 5.4, .3, mat(0xd8d8d8), .1, g, 0, 8, 0); return g; })()));
// escalera de nubes: escalón i en espiral alrededor de (0, y, -4) subiendo hasta mi hermano (cima ≈ y 44)
const stepPos = i => V(Math.cos(i * .8) * 7, 3 + i * 5, -4 + Math.sin(i * .8) * 7);
const TOPP = V(0, 50, -4);
function stairs(n, L, grow = 0) { STEPS.forEach((s, i) => { if (i >= n) return; const p = stepPos(i); const k = i === n - 1 && grow ? clamp(grow) : 1; s.visible = k > 0; s.position.copy(p); s.scale.set(k, k * .7, k); s.rotation.y = i; }); }
// mi hermano sobre su nube melocotón gigante a la altura y
function broCloud(L, y, o = {}) { show(BIG, o.x ?? 0, y - 3, o.z ?? -4, L.T * .1, o.s ?? 1); BIG.userData.m.color.set(o.col ?? 0xff9a5a); BIG.userData.m.emissive.set(o.col ?? 0xff9a5a);
  put(bro, (o.x ?? 0), y + 2.2, (o.z ?? -4) + 1, o.ry ?? 0); actuar(bro, 0, [[0, o.pose || { aLx: 2.6, aRx: 2.6, aLz: .6 + Math.sin(L.T * 9) * .3, aRz: .6 + Math.sin(L.T * 9 + 1) * .3, lLx: .3, lRx: -.2, crouch: .1 }]], { T: L.T }); cara(bro, L.T, { expr: o.expr || 'shock', mouth: o.mouth || 'scream', eyes: o.eyes || 'terror' }); FACES.push(bro); bro.blob.visible = false; }
// público del Vape-Tag delante del escenario (todos con su vape)
function publico(L, n = 22, mode = 'cheer', o = {}) { crowdBox(L, o.x0 ?? -22, o.x1 ?? 22, o.z0 ?? -12, o.z1 ?? 12, n, o.seed ?? 9, { mode, face: o.face ?? V(0, 5, -26), from: o.from || 0, expr: o.expr }); }
// todos echan la nube hacia arriba a la vez (en POST, después de colocar al público)
function allPuff(L, t0, o = {}) { POST.push(() => { EXS.filter(c => c.root.visible).slice(0, o.n ?? 18).forEach((c, i) => { vaper(c, L, t0 + (i % 5) * .04, .3, { bg: true, expr: 'joy', size: o.size ?? 2.2, pow: o.pow ?? 9, n: o.np ?? 40, up: o.up ?? 1.6, dirUp: o.dirUp ?? 1.2, col: o.col, life: 3 }); }); }); }

// 64 «Vape-Tag.»: el día: la plaza llena, nubes de colores, confeti, fanfarria
shot(70.41, 'Z', 'punch', L => { stadt(L, 'noon'); publico(L, 26, 'cheer'); confetti(V(0, 0, 0), L.t0, L.T, 60, 18); SMK.tint.set(0xffd0f0); SMK.haze(V(0, 18, -6), L.T, 26, 26, 4, 14, 6, .35, 4);
  cm([0, 16, 34, 0, 9, -16, 50], [0, 14, 30, 0, 9, -16, 48], L.k); SHC = V(0, 0, -6); top('VAPE-TAG', (L.lt - .05) * 4, 'gold', .13, 1.1); }, [[.02, 'fanfare', .8], [.2, 'crowd_cheer', .7]]);
// 65 «Die ganze Stadt stand»: desde el escenario: el pueblo entero mirando, con los vapes en alto
shot(71.38, 'S', null, L => { stadt(L, 'noon'); publico(L, 30, i => i % 3 ? 'cheer' : 'look', { z0: -14, z1: 16, face: V(0, 5, -24) }); cm([-6, 10, -18, 0, 4, 6, 50], [6, 10.6, -17, 0, 4, 6, 50], L.k); SHC = V(0, 0, 2); },
  [[.05, 'crowd_cheer', .6], [.5, 'whistle_crowd', .4]]);
// 66 «auf dem Marktplatz.»: vista aérea de la plaza a reventar (grúa que sube)
shot(72.32, 'R', null, L => { stadt(L, 'noon'); publico(L, 34, 'cheer', { x0: -26, x1: 26, z0: -14, z1: 26 }); cm([0, 30, 40, 0, 0, -4, 52], [0, 44, 36, 0, 0, -6, 54], L.k); SHC = V(0, 0, 4); },
  [[.05, 'crowd_murmur', .6], [.4, 'wind_soft', .4]]);
// 67 «Drei,»: el alcalde en el atril cuenta con los dedos
shot(73.35, 'C', 'punch', L => { stadt(L, 'noon'); FEST.PULT.visible = true; pose(mayor, 0, 4, -24.5, 0, L, { aRx: 2.8, aRz: .3, aRe: .3, aLx: .4 }, 'happy', { mouth: 'open_smile' }); FACES.push(mayor); onFace(mayor, 7, 0, .5, 44, L.k, 6); top('3', (L.lt - .02) * 4, 'num', .14, 1.6); },
  [[.02, 'drum_hit', .9], [.05, 'mic_feedback', .3]]);
// 68 «zwei,»: el público levanta los vapes a la vez
shot(73.82, 'W', null, L => { stadt(L, 'noon'); POST.push(() => EXS.filter(c => c.root.visible).forEach(c => holdV(c, L, { raise: .9, pose: { aLx: .3 } }))); publico(L, 18, 'look', { z0: -8, z1: 6 }); cm([0, 6, 18, 0, 5, -2, 46], [3, 6, 16, 0, 5, -2, 46], L.k); top('2', (L.lt - .02) * 4, 'num', .14, 1.6); },
  [[.02, 'drum_hit', .9], [.3, 'cloth_rustle', .5]]);
// 69 «eins…»: yo, entre el público, nervioso, con mi vape
shot(74.32, 'I', 'slow', L => { stadt(L, 'noon'); put(ich, 2, 0, 4, PI + .2); holdV(ich, L, { raise: .7 }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(ich, L.T, 2); publico(L, 10, 'look', { z0: -6, z1: 10, x0: -10, x1: 12 });
  onFace(ich, 5.4, 0, .4, 42, L.k, 4.4); top('1', (L.lt - .02) * 4, 'num', .14, 1.6); }, [[.02, 'drum_hit', .9], [.2, 'heartbeat', .7]]);
// 70 «PUFF!»: todo el pueblo echa su nube a la vez: una muralla de nubes de colores sube sobre la plaza
shot(74.98, 'C', 'punch', L => { stadt(L, 'noon'); publico(L, 24, 'look', { z0: -12, z1: 10 }); allPuff(L, L.t0 - .55, { n: 24, size: 3, pow: 12, np: 34 }); SMK.haze(V(0, 16, -2), L.T, 20, 24, 4, 12, 7, .25 * clamp(L.lt * 2), 6);
  cm([0, 10, 46, 0, 10, -4, 52], [0, 11, 42, 0, 12, -4, 54], L.k); SHC = V(0, 0, 0); top('PUFF!', (L.lt - .02) * 4, 'big', .13, 1.3); SHAKE = clamp(1 - L.lt * 2) * .8; }, [[.0, 'big_puff', 1], [.05, 'boom', .6], [.3, 'crowd_cheer', .6]]);
// 71 «Omas Wolke hat eine Taube»: la abuela echa su nube y la paloma sale disparada dando vueltas
shot(76.02, 'F', null, L => { stadt(L, 'noon'); put(oma, -3, 0, 14, .5); vaper(oma, L, L.t0 - .1, .3, { expr: 'joy', size: 2, pow: 12, n: 60, dirUp: .3 }); FACES.push(oma);
  const t = Math.max(0, L.lt - .4); show(TAUBE, -3 + 2.5 + t * 22, 7.6 + t * 9, 14 + t * 6, PI / 2, 1.4); TAUBE.rotation.z = -t * 9; TAUBE.userData.pose(L.T, 1);
  orb(L.k, V(-1, 4.6, 15), null, [16, .9, .14, 48], [14, 1.1, .12, 48]); }, [[.05, 'vape_puff', .9], [.4, 'pigeon_coo', .8], [.45, 'whoosh', .6], [.6, 'wings_flap', .6]]);
// 72 «bis nach Österreich gepustet.»: la paloma vuela por encima de los montes hasta el cartel de ÖSTERREICH
shot(77.52, 'P', null, L => { stadt(L, 'noon'); show(ASIGN, 6, 0, 640, PI, 1.2); const p = V(lerp(-4, 4, L.k), 18 - L.k * 6, 600 + L.k * 30); show(TAUBE, p.x, p.y, p.z, 0, 1.6); TAUBE.rotation.z = Math.sin(L.T * 20) * .3; TAUBE.userData.pose(L.T, 1);
  cam([p.x - 3, p.y + 3, p.z - 14], [p.x + 1, p.y - 3, p.z + 12], 50); top('ÖSTERREICH', (L.lt - .3) * 3, 'red', .13); }, [[.05, 'wings_flap', .8], [.4, 'wind_strong', .5], [1.0, 'yodel', .4]]);
// 73 «Die Wolke des Bürgermeisters»: el alcalde da su calada en el escenario
shot(79.05, 'G', null, L => { stadt(L, 'noon'); put(mayor, 0, 4, -24, .25); vaper(mayor, L, L.t0 - .15, .45, { expr: 'smug', size: 1.8, pow: 6, n: 50, dirUp: .8 }); onBody(mayor, 13, .2, .1, 44, L.k, 11, .05); },
  [[.05, 'inhale', .7], [.5, 'big_puff', .8]]);
// 74 «sah genauso aus»: encima del escenario se forma una nube con la cara del alcalde (bigote, gafas, peinado)
shot(80.42, 'Z', 'punch', L => { stadt(L, 'noon'); put(mayor, -2.2, 4, -24, .3); holdV(mayor, L, { raise: .2 }); cara(mayor, L.T, { expr: 'happy', mouth: 'grin' }); FACES.push(mayor); const k = easeOut(clamp(L.lt / .5));
  show(MCLOUD, 3, 14, -27, -.2, .5 + k * .3); cm([0, 9.5, 2, .4, 10.2, -25, 56], [0, 9.8, 0, .4, 10.8, -25, 56], L.k); publico(L, 8, 'point', { z0: -12, z1: -4, x0: -16, x1: 16, face: V(4, 16, -26), expr: 'joy' }); }, [[.05, 'poof', .8], [.4, 'crowd_laugh', .6]]);
// 75 «wie der Bürgermeister.»: comparación: el alcalde y su nube, la misma cara; el pueblo se parte
shot(81.4, 'S', null, L => { stadt(L, 'noon'); pose(mayor, -1.6, 4, -24, .35, L, { aRx: 1.5, aRz: -.1, aRe: .2, aLx: .3 }, 'smug', { mouth: 'grin' }); FACES.push(mayor); show(MCLOUD, 3.2, 9.6, -26, -.25, .5);
  cm([1, 9.6, -4, 1, 8.4, -25, 46], [1.6, 9.4, -6.5, 1, 8.4, -25, 44], L.k); badge('tag', 'GENAU WIE ER', W / 2, H * .14, (L.lt - .1) * 3); }, [[.05, 'crowd_laugh', .7], [.4, 'ding', .4]]);
// 76 «Dann hat mein großer Bruder»: mi hermano sube al escenario con MI Pfirsich-Turbo, chulo
shot(82.0, 'W', null, L => { stadt(L, 'noon'); const x = -10 + easeOut(clamp(L.lt / 1.2)) * 9; put(bro, x, 4, -23, PI / 2 - .3); actuar(bro, 0, [[0, { ...walkP(L.T, 2) }]], { T: L.T }); holdV(bro, L, { special: PFIRSICH, raise: .5, pose: walkP(L.T, 2) }); cara(bro, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(bro);
  cm([x + 2, 9, -6, x, 7.6, -23, 44], [x + 1, 9, -8, x, 7.6, -23, 44], L.k); badge('tag', 'MEIN PFIRSICH-TURBO!', W / 2, H * .14, (L.lt - .4) * 3); }, [[.05, 'footsteps_wood', .6], [.4, 'crowd_oooh', .5]]);
// 77 «den Pfirsich-Turbo gezogen.»: la calada interminable: el LED al rojo, se le hincha el pecho
shot(83.51, 'C', 'slow', L => { stadt(L, 'noon'); put(bro, -1, 4, -23, .15); vaper(bro, L, L.t0 - .3, 3, { special: PFIRSICH, expr: 'determined' }); PFIRSICH.userData.setGlow(1.6 + Math.sin(L.T * 30) * .4); bro.spine.scale.set(1 + L.k * .12, 1, 1 + L.k * .12);
  onFace(bro, 5.2, 0, .6, 42, L.k, 4.2); }, [[.0, 'inhale_long', 1], [.6, 'vape_crackle', .8]]);
// 78 «NEIN!»: yo entre el público, gritando con las manos en la cabeza
shot(84.88, 'C', 'punch', L => { stadt(L, 'noon'); pose(ich, 2, 0, 4, PI + .2, L, { ...SHOUT, aLx: 2.6, aRx: 2.6, aLe: 2, aRe: 2 }, 'shock', { mouth: 'scream', eyes: 'terror' }); FACES.push(ich); onFace(ich, 5, .2, -.4, 42, L.k, 4.2); top('NEIN!', (L.lt - .02) * 4, 'red', .13, 1.2); },
  [[.02, 'sting', .8], [.1, 'gasp', .5]]);
// 79 «Seine Wolke war so groß,»: la nube melocotón crece y se traga el escenario entero
shot(85.61, 'R', null, L => { stadt(L, 'noon'); const k = easeOut(clamp(L.lt / 1.3)); show(BIG, 0, 4 + k * 4, -22, L.T * .1, .3 + k * .6); BIG.userData.m.color.set(0xff9a5a); BIG.userData.m.emissive.set(0xff9a5a);
  put(bro, 0, 4 + k * 7, -16, 0); actuar(bro, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: .8, aRz: .8, lean: -.1 }]], { T: L.T }); cara(bro, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(bro); publico(L, 14, 'shock', { z0: -12, z1: 6 });
  cm([0, 9, 22, 0, 11, -20, 56], [0, 10, 19, 0, 13, -20, 58], L.k); top('SO GROSS', (L.lt - .2) * 3, 'gold', .13); }, [[.02, 'big_puff', 1], [.3, 'rumble', .6], [.6, 'crowd_oooh', .6]]);
// 80 «dass sie ihn in den Himmel gehoben hat.»: la nube sube con él encima hacia el cielo
shot(87.07, 'Z', null, L => { stadt(L, 'noon'); const y = 10 + easeIn(L.k) * 10; broCloud(L, y, { z: -18 }); cm([4, 6, 16, 0, y, -18, 50], [6, 7, 16, 0, y + 2, -18, 54], L.k); badge('tag', 'IN DEN HIMMEL', W / 2, H * .14, (L.lt - .2) * 3); },
  [[.05, 'wind_strong', .7], [.4, 'scream_man', .6]]);
// 81 «Alle haben gepustet,»: todos soplan sus nubes hacia arriba para bajarle
shot(88.61, 'F', null, L => { stadt(L, 'noon'); publico(L, 18, 'look', { z0: -10, z1: 8, face: V(0, 30, -18) }); allPuff(L, L.t0 - .4, { n: 18, size: 2.4, pow: 10, dirUp: 3, up: 3 }); cm([0, 4, 22, 0, 14, -8, 54], [3, 4, 20, 0, 16, -8, 56], L.k); },
  [[.05, 'big_puff', .9], [.3, 'crowd_shout', .5]]);
// 82 «um ihn runterzuholen.»: arriba, las nubes le llegan por debajo… y le empujan
shot(89.55, 'S', null, L => { stadt(L, 'noon'); const y = 24 + L.k * 4; broCloud(L, y, { z: -18 }); SMK.tint.set(0xfff0ff); for (let k = 0; k < 4; k++) SMK.puff(V(-6 + k * 4, y - 10, -18 + k), V(0, 1, 0), L.T, L.t0 - .6 + k * .15, 1.2, { pow: 9, size: 2.4, n: 30, dens: .8, seed: 50 + k, life: 2 });
  cm([0, y - 8, 22, 0, y + 1, -18, 52], [3, y - 7, 20, 0, y + 2, -18, 52], L.k); }, [[.05, 'whoosh_up', .7], [.4, 'scream_man', .5]]);
// 83 «Aber ihre Wolken haben ihn»: sube más, pasa la cúpula dorada del Rathaus
shot(90.57, 'W', null, L => { stadt(L, 'noon'); const y = 34 + L.k * 12; broCloud(L, y, { z: -44, x: 10 }); cm([22, y - 4, -8, 10, y, -44, 50], [24, y + 2, -10, 10, y + 4, -44, 52], L.k); },
  [[.05, 'wind_strong', .7], [.5, 'scream_man', .4]]);
// 84 «nur noch höher geschoben.»: desde arriba: mi hermano diminuto sobre la nube, el pueblo abajo
shot(91.67, 'R', null, L => { stadt(L, 'noon'); const y = 50 + L.k * 6; broCloud(L, y, { z: -10, eyes: 'cry', mouth: 'scream' }); tears(bro, L.T); cm([0, y + 20, 22, 0, y, -10, 56], [0, y + 24, 20, 0, y, -10, 58], L.k); top('HÖHER', (L.lt - .2) * 3, 'red', .13); },
  [[.05, 'wind_strong', .8], [.6, 'cry_man', .5]]);
// 85 «Große Wolken»: las nubes enormes del pueblo se quedan flotando sin llegar a ningún sitio
shot(92.95, 'I', null, L => { stadt(L, 'noon'); SMK.haze(V(0, 26, -10), L.T, 34, 30, 6, 16, 9, .5, 8); publico(L, 14, 'look', { z0: -10, z1: 8, face: V(0, 30, -10), expr: 'sad' }); cm([0, 8, 26, 0, 20, -10, 54], [0, 10, 24, 0, 22, -10, 54], L.k); },
  [[.05, 'wind_soft', .6], [.4, 'crowd_murmur', .5]]);
// 86 «waren nutzlos.»: el público, triste, los vapes bajados
shot(93.75, 'C', null, L => { stadt(L, 'noon'); publico(L, 12, 'look', { z0: -4, z1: 8, x0: -10, x1: 10, expr: 'sad', face: V(0, 4, 30) }); cm([0, 5.6, 24, 0, 4.4, 2, 44], [2, 5.4, 22, 0, 4.4, 2, 44], L.k); top('NUTZLOS', (L.lt - .2) * 3, 'red', .13); },
  [[.05, 'sad_trombone', .6]]);
// 87 «Aber kleine Wolken…»: yo miro mi vape: la idea (zoom lento)
shot(94.85, 'F', 'slow', L => { stadt(L, 'noon'); put(ich, 2, 0, 4, PI + .1); holdV(ich, L, { raise: .55 }); cara(ich, L.T, { expr: L.lt > .6 ? 'determined' : 'think', mouth: L.lt > .6 ? 'smirk' : 'flat' }); FACES.push(ich);
  onFace(ich, 5.6, 0, .6, 42, L.k, 4.4); top('KLEINE WOLKEN', (L.lt - .5) * 3, 'cyan', .13); }, [[.05, 'idea_ding', .7]]);
// 88 «Ich habe gepustet,»: mi nubecita se solidifica en el aire: primer escalón
shot(96.08, 'C', 'punch', L => { stadt(L, 'noon'); put(ich, 4, 0, -2, -1.2); vaper(ich, L, L.t0 - .3, .3, { expr: 'determined', size: .3, n: 10, pow: 1.8 }); stairs(1, L, (L.lt - .4) * 3); onBody(ich, 13, .5, .14, 46, L.k, 11.5, .7); },
  [[.05, 'tiny_puff', .9], [.5, 'pop', .8], [.6, 'sparkle', .5]]);
// 89 «Wolke für Wolke,»: salto de escalón en escalón y voy soplando el siguiente
shot(97.39, 'S', null, L => { stadt(L, 'noon'); const n = 2 + Math.floor(L.lt * 3); stairs(Math.min(n, 5), L); const i = Math.min(3, Math.floor(L.lt * 3)), f = (L.lt * 3) % 1, a = stepPos(i), b = stepPos(i + 1);
  const p = arc([a.x, a.y + .8, a.z], [b.x, b.y + .8, b.z], 2.4, easeInOut(f)); put(ich, p.x, p.y, p.z, faceTo(a, b)); actuar(ich, 0, [[0, { aLx: 2, aRx: 2, aLz: .5, aRz: .5, lLx: .8, lRx: -.3, lLk: .8 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'o' }); FACES.push(ich); ich.blob.visible = false;
  cm([p.x + 14, p.y + 4, p.z + 14, p.x, p.y + 2, p.z, 50], [p.x + 13, p.y + 6, p.z + 13, p.x, p.y + 3, p.z, 50], L.k); }, [[.05, 'jump', .7], [.35, 'pop', .6], [.68, 'jump', .7], [.9, 'pop', .6]]);
// 90 «eine Treppe bis ganz nach oben.»: plano general: la escalera de nubecitas en espiral hasta mi hermano
shot(98.38, 'R', null, L => { stadt(L, 'noon'); stairs(9, L); broCloud(L, 50, { z: -4, expr: 'shock', mouth: 'o', eyes: 'wide' }); const q = stepPos(Math.min(8, 5 + Math.floor(L.lt * 2))); put(ich, q.x, q.y + .8, q.z, 0); actuar(ich, 0, [[0, climbP(L.T, 0)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); ich.blob.visible = false;
  cm([40, 26, 44, 0, 33, -4, 56], [44, 32, 40, 0, 36, -4, 58], L.k); top('TREPPE', (L.lt - .3) * 3, 'cyan', .13); }, [[.05, 'choir_ah', .6], [.6, 'wind_soft', .4]]);
// 91 «Und ich habe meinen Bruder»: arriba: le tiendo la mano y él la agarra
shot(100.17, 'Z', null, L => { stadt(L, 'noon'); stairs(9, L); const s8 = stepPos(8); broCloud(L, 50, { s: .55, z: -4, ry: -2.2, expr: 'worried', mouth: 'o', eyes: 'worried', pose: { aRx: 1.6, aRz: -.2, aRe: .2, aLx: .6 } });
  put(ich, s8.x, s8.y + .8, s8.z, faceTo(s8, V(0, 0, -3))); actuar(ich, 0, [[0, { aRx: 1.6, aRe: .2, aLx: .5, lean: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'smile' }); ich.blob.visible = false; FACES.push(ich);
  const c = hp(ich).lerp(hp(bro), .5); cm([c.x + 26, c.y + 4, c.z + 22, c.x, c.y - 2.2, c.z, 40], [c.x + 23, c.y + 4, c.z + 19, c.x, c.y - 2.2, c.z, 38], L.k); }, [[.05, 'wind_soft', .5], [.6, 'grab', .8]]);
// 92 «gerettet.»: abrazo en la nube; corazón
shot(101.25, 'I', null, L => { stadt(L, 'noon'); stairs(9, L); const s8 = stepPos(8); put(ich, s8.x, s8.y + .8, s8.z, 2.2); actuar(ich, 0, [[0, 'hug']], { T: L.T }); put(bro, s8.x - 1.6, s8.y + .8, s8.z + .9, 2.2 - PI); actuar(bro, 0, [[0, 'hug']], { T: L.T });
  grin(ich, L.T); cara(bro, L.T, { expr: 'cry', eyes: 'happy', mouth: 'smile' }); FACES.push(ich, bro); ich.blob.visible = bro.blob.visible = false; orb(L.k, s8.clone().add(V(-.8, 3.4, .4)), null, [12, 1.2, .1, 46], [10.5, 1.0, .08, 44]); badge('heart', '', W / 2, H * .2, (L.lt - .1) * 3); top('GERETTET', (L.lt - .1) * 3, 'green', .13); },
  [[.05, 'hug_cloth', .6], [.2, 'choir_ah', .6]]);
// 93 «Und die Pfirsich-Wolke wurde»: la nube melocotón, sola en el cielo, se oscurece y retumba
shot(101.85, 'G', null, L => { stadt(L, 'noon'); const d = L.k; const c = new THREE.Color(0xff9a5a).lerp(new THREE.Color(0xc86a5a), d); show(BIG, 0, 44, -4, L.T * .1, 1.2 + Math.sin(L.T * 10) * .02 * d); BIG.userData.m.color.copy(c); BIG.userData.m.emissive.copy(c);
  cm([0, 20, 34, 0, 40, -4, 54], [0, 22, 30, 0, 42, -4, 54], L.k); if (L.lt > .6 && L.lt < .7) grade.uniforms.flash.value = .5; }, [[.05, 'rumble', .9], [.6, 'thunder', .7]]);
// 94 «zu Pfirsich-Regen.»: llueven melocotones sobre la plaza (caen y rebotan)
shot(103.01, 'C', 'punch', L => { stadt(L, 'noon'); peachRain(V(0, 0, 4), L.t0 - .2, L.T, 40, { h: 28, spread: 16, dur: 1 }); publico(L, 18, 'cheer', { z0: -8, z1: 12, face: V(0, 30, 4) }); cm([0, 10, 46, 0, 8, 4, 52], [0, 9, 43, 0, 7, 4, 52], L.k); top('PFIRSICH-REGEN', (L.lt - .1) * 3, 'gold', .13, .9); },
  [[.05, 'rain_drops', .7], [.2, 'thud', .5], [.4, 'thud', .5], [.6, 'crowd_cheer', .6]]);
// 95 «Gratis-Mittagessen für alle.»: todo el mundo coge melocotones y se los come, felices
shot(104.23, 'W', null, L => { stadt(L, 'noon'); const E = [EXS[0], EXS[1], EXS[2], EXS[3]]; E.forEach((c, i) => { pose(c, -4.2 + i * 2.8, 0, 10 + (i % 2) * 2, (i - 1.5) * -.2, L, { aRx: 2 + Math.sin(L.T * 6 + i) * .2, aRe: 1.8, aRz: -.3, headX: .1 }, 'joy', { mouth: Math.sin(L.T * 10 + i) > 0 ? 'grin' : 'ah', eyes: 'happy' }); attach(PEACHES[i], c.aR.hand, [0, -.9, .6], [0, 0, 0], 1.1); FACES.push(c); });
  peachRain(V(0, 0, 4), L.t0 - 1.4, L.T, 20, { h: 28, spread: 18, dur: 1, seed: 4 }); publico(L, 10, 'cheer', { z0: -10, z1: 2 }); cm([-2, 6.6, 26, 0, 4.4, 10, 46], [2, 6.4, 24, 0, 4.4, 10, 46], L.k); top('GRATIS', (L.lt - .2) * 3, 'green', .13); },
  [[.05, 'bite_crunch', .7], [.4, 'yum', .6], [.8, 'crowd_happy', .5]]);
// 96 «Ich habe die Goldene Vape»: en el escenario, el alcalde me entrega la Goldene Vape; confeti
shot(105.87, 'F', null, L => { stadt(L, 'noon'); pose(mayor, -1.6, 4, -23, PI / 2 - .3, L, { aRx: 1.4, aRe: .2, aRz: -.1 }, 'happy', { mouth: 'open_smile' }); pose(ich, 1.6, 4, -23, -PI / 2 + .3, L, { aRx: 1.4, aRe: .3, aLx: 2.6, aLz: .4 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); FACES.push(ich, mayor);
  holdV(ich, L, { special: GOLDV, raise: .1, pose: { aLx: 2.6, aLz: .4 } }); confetti(V(0, 4, -22), L.t0, L.T, 60, 14); orb(L.k, V(0, 7.4, -23), null, [17, .1, .1, 46], [15, -.05, .08, 44]); top('GEWONNEN!', (L.lt - .2) * 3, 'gold', .13); },
  [[.05, 'fanfare', .8], [.3, 'applause', .7]]);
// 97 «gewonnen,»: levanto el trofeo; el público grita mi nombre
shot(106.83, 'Z', 'punch', L => { stadt(L, 'noon'); put(ich, 0, 4, -23, 0); holdV(ich, L, { special: GOLDV, raise: .3, pose: { aRx: 2.9, aRz: .2, aRe: .2, aLx: 2.6, aLz: .5 } }); actuar(ich, 0, [[0, { aRx: 2.9, aRz: .2, aRe: .2, aLx: 2.6, aLz: .5 }]], { T: L.T }); GOLDV.userData.setGlow(1.5); cara(ich, L.T, { expr: 'joy', eyes: 'happy', mouth: 'open_smile' }); FACES.push(ich);
  confetti(V(0, 4, -22), L.t0 - 1, L.T, 60, 14); sparkle(wpos(ich.aR.hand), L.T, 10, 1.4); onBody(ich, 13, 0, .02, 46, L.k, 11); }, [[.05, 'crowd_cheer', .8], [.3, 'sparkle', .6]]);
// 98 «für die kleinste Wolke in der Geschichte.»: con la Goldene Vape echo mi nubecita… y el pueblo la aplaude como si fuera enorme
shot(107.77, 'S', null, L => { stadt(L, 'noon'); put(ich, 0, 4, -23, .2); vaper(ich, L, L.t0 - .1, .4, { special: GOLDV, expr: 'happy', size: .25, n: 8, pow: 1.4 }); publico(L, 16, i => i % 2 ? 'clap' : 'cheer', { z0: -12, z1: 4 });
  onBody(ich, 16, .1, .1, 46, L.k, 13); top('KLEINSTE WOLKE', (L.lt - .2) * 3, 'cyan', .13, .9); badge('tag', 'IN DER GESCHICHTE', W / 2, H * .2, (L.lt - .7) * 3); }, [[.05, 'tiny_puff', .8], [.4, 'applause', .7]]);
// 99 «Jetzt ist mein Gesicht»: el billete nuevo con MI cara gira hacia la cámara
shot(109.31, 'I', null, L => { stadt(L, 'noon'); show(NOTE_I, 0, 9.4, 30, 0, 1); NOTE_I.rotation.set(-.05, (1 - easeOut(clamp(L.lt / .7))) * PI * 1.5, 0); cm([0, 9.4, 35.2, 0, 9.2, 30, 40], [0, 9.4, 34.4, 0, 9.2, 30, 40], L.k); },
  [[.05, 'whoosh', .6], [.5, 'ding_reveal', .7]]);
// 100 «auf dem Geld.»: en la panadería pagan con mis billetes; me llueven billetes alrededor
shot(110.53, 'C', 'punch', L => { stadt(L, 'noon'); pose(ich, 0, 0, 52, 0, L, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }, 'joy', { eyes: 'happy', mouth: 'open_smile' }); FACES.push(ich); notesRain(V(0, 0, 52), L.t0 - .1, L.T, 22, { h: 10, spread: 4.5 });
  onBody(ich, 13, .2, .12, 44, L.k, 11); top('MEIN GESICHT', (L.lt - .1) * 3, 'green', .13); }, [[.05, 'cash_reg', .9], [.2, 'money_rain', .7]]);
// 101 «Und mein Bruder?»: en casa, mi hermano entra por la cocina, encogido, mirando a mamá
shot(111.49, 'W', null, L => { kuecheS(L); pose(bro, UX + 1, 0, 9.5, -.3, L, { crouch: .1, aLx: .4, aRx: .4, aLz: -.2, aRz: -.2, headX: .2 }, 'worried', { mouth: 'grimace' }); sweat(bro, L.T, 2); FACES.push(bro);
  onBody(bro, 13, -.2, .1, 44, L.k, 11); top('MEIN BRUDER?', (L.lt - .1) * 3, 'tag', .13); }, [[.05, 'door_creak', .6], [.3, 'gulp', .6]]);
// 102 «Mama hat ihn»: mamá le quita el vape y le cambia el sabor con cara de juez
shot(112.27, 'F', null, L => { kuecheS(L); put(mama, UX - 1.6, 0, 8, .5); holdV(mama, L, { raise: .55, flav: ['ROSENKOHL', '#7aff6a'], pose: { aLx: 1.3, aLz: -.4, aLe: 1.3 } }); cara(mama, L.T, { expr: 'smug', mouth: 'smirk', eyes: 'squint' }); FACES.push(mama);
  pose(bro, UX + 1.8, 0, 9, -PI / 2 - .4, L, { aLx: .9, aRx: .9, aLz: .3, aRz: .3 }, 'worried', { mouth: 'o' }); cm([UX - 1.6, 6, 24, UX - .8, 4.6, 8.5, 46], [UX - 1.2, 5.8, 22, UX - .8, 4.6, 8.5, 44], L.k); }, [[.1, 'button_beep', .9], [.4, 'evil_laugh', .5]]);
// 103 «auf Rosenkohl gestellt.»: él da la calada: nube verde, asco total
shot(113.01, 'P', null, L => { kuecheS(L); put(bro, UX + 1, 0, 9.5, -.2); vaper(bro, L, L.t0 - .15, .4, { expr: 'sad', flav: ['ROSENKOHL', '#7aff6a'], col: 0x7ad85a, after: 'grimace_wide', eyes: L.lt > .6 ? 'squint' : undefined }); if (L.lt > .7) sweat(bro, L.T, 2);
  onFace(bro, 5.4, 0, .7, 42, L.k, 4.6); TINT = 'rgba(40,160,40,.08)'; top('ROSENKOHL', (L.lt - .1) * 3, 'green', .13); }, [[.05, 'vape_puff', .8], [.6, 'gag', .9]]);
// 104 «Für zwei Jahre.»: el calendario de la cocina: «2 JAHRE ROSENKOHL»; mamá sonríe, él llora al fondo
shot(114.25, 'Z', 'slow', L => { kuecheS(L); calDraw('j2'); show(CAL, UX - 9, 9.4, -13.6, 0, .9); pose(mama, UX - 2.2, 0, 10, .3, L, { aLx: .4, aRx: .4, aLz: .9, aRz: .9, aLe: 1.9, aRe: 1.9 }, 'smug', { mouth: 'grin' }); FACES.push(mama);
  put(bro, UX + 2.2, 0, 10, -.3); vaper(bro, L, L.t0 + .2, .4, { expr: 'cry', flav: ['ROSENKOHL', '#7aff6a'], col: 0x7ad85a, after: 'grimace', eyes: 'cry' }); tears(bro, L.T);
  cm([UX, 7.2, 28, UX, 5.4, 4, 50], [UX, 7, 26, UX, 5.4, 4, 50], L.k); top('2 JAHRE', (L.lt - .1) * 3, 'red', .13, 1.2); }, [[.05, 'page_flip', .7], [.3, 'cry_man', .6], [1.2, 'sad_trombone', .5]]);


// ---------- transiciones, sonidos, render ----------
S.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8, P: 5, G: 5 };
const CUES = [];
// cada tipo de transición con sus sonidos propios (claros, por encima de los efectos de ambiente)
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'], P: ['splash', 'water_whoosh', 'splash'], G: ['glitch', 'whoosh', 'glitch'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .8, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.push({ t: 0, s: 'zoom_fast', g: .7 });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; s.fn(L); while (POST.length) POST.shift()();
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sharp.value = +(QS.get('sharp') ?? .55); grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .38); bloom.strength = Math.min(bloom.strength, BLOOMMAX); ao.enabled = QS.get('ao') !== '0'; }
  if (BW > 0) { grade.uniforms.sat.value *= 1 - BW; grade.uniforms.sharp.value += BW * .6; }
  if (s.zoom === 'slow') { const e = easeIn(L.k); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .8, e); camera.fov *= lerp(1, .82, e); }
  if (s.zoom === 'punch') { const e = clamp(lt / .18); camera.fov *= lerp(.72, 1, easeOut(e)); }
  if (s.zoom === 'hook') { const e1 = clamp(lt / .2), e2 = clamp((lt - .2) / Math.max(.3, d - .2)); camera.fov *= lerp(.5, 1, easeOut(e1)) * lerp(1, .8, easeInOut(e2)); grade.uniforms.vig.value = lerp(grade.uniforms.vig.value, .62, e2); }
  let sh_ = SHAKE; for (const c of CUES) { if (c.t > T) break; if (['impact', 'braam', 'zoom_fast', 'slam', 'boom', 'thud', 'kick'].includes(c.s) && T - c.t < .14) sh_ = Math.max(sh_, 1 - (T - c.t) / .14); }
  if (sh_) { const r = RNG(Math.floor(T * FPS) + 1); camera.position.x += (r() - .5) * .3 * sh_; camera.position.y += (r() - .5) * .3 * sh_; }
  if (COVER != null) { COVER.cam(); grade.uniforms.sharp.value = 1.2; grade.uniforms.vig.value = .5; grade.uniforms.sat.value = 1.3; grade.uniforms.lift.value = .01; }
  else camaraEnMano(camera, T, 1); camera.updateProjectionMatrix();
  if (tr === 'W' || tr === 'S') { grade.uniforms.blurAmt.value = a * .07; grade.uniforms.dir.value.set(tr === 'W' ? 1 : 0, tr === 'W' ? 0 : 1); } else grade.uniforms.blurAmt.value = BLUR;
  if (tr === 'F') grade.uniforms.flash.value = Math.max(grade.uniforms.flash.value, a * .95);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const ctr = camera.position.clone().addScaledVector(dir, 14);
  FILL.position.copy(camera.position).add(V(0, 3, 0)).addScaledVector(dir, 2);
  sh(SHC ?? camera.position.clone().addScaledVector(dir, Math.min(60, Math.max(14, camera.position.distanceTo(CAMT)))), SHR);
  AIR.update(T, ctr, MODE === 'night' ? 'noche' : 'polvo', MODE === 'in' ? .3 : .25);
  sun.castShadow = sun.intensity >= .45; SKY.position.copy(camera.position); SKY.material.uniforms.time.value = T;
  { const fd = camera.position.distanceTo(CAMT); bokeh.uniforms.focus.value = fd; bokeh.uniforms.aperture.value = DOF * .0016 * clamp((40 - fd) / 24 + .25); bokeh.uniforms.maxblur.value = .012; bokeh.enabled = HQ && QS.get('dof') !== '0' && DOF > 0; }
  clearFaces(); composer.render(); BLUR = 0; SHR = 70; SHC = null;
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
  if (tr === 'P') { octx.filter = `blur(${(a * 10).toFixed(1)}px) saturate(${1 + a}) hue-rotate(${(a * 25).toFixed(0)}deg)`; const sc = 1 + a2 * .15; octx.scale(sc, sc); }
  if (tr === 'G') { const r = RNG(Math.floor(T * FPS)); octx.translate((r() - .5) * a * 120, 0); }
  octx.drawImage(renderer.domElement, -W / 2, -H / 2, W, H);
  if (tr === 'W') octx.drawImage(renderer.domElement, -W / 2 - ph * W, -H / 2, W, H); if (tr === 'S') octx.drawImage(renderer.domElement, -W / 2, -H / 2 - ph * H, W, H);
  if (tr === 'G' && a > .2) { const r = RNG(Math.floor(T * FPS) + 7); for (let k = 0; k < 6; k++) { const y = (r() - .5) * H, h = 20 + r() * 80; octx.drawImage(renderer.domElement, 0, (y + H / 2) * renderer.domElement.height / H, renderer.domElement.width, h * renderer.domElement.height / H, -W / 2 + (r() - .5) * 200 * a, y, W, h); } }
  octx.restore(); octx.filter = 'none';
  if (tr === 'P') { const g = octx.createLinearGradient(0, H * (1 - a * 1.4), 0, H); g.addColorStop(0, 'rgba(120,200,220,0)'); g.addColorStop(1, `rgba(200,240,255,${(a * .7).toFixed(3)})`); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T);
}
console.log('ready', performance.now()|0); window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.AUDIT = () => { const cs = [...new Set(FACES)].filter(c => c.root.visible); const r = cs.map(c => { const [x, y, z] = proj(hp(c).add(V(0, .3, 0))); return [MAIN.includes(c) ? ['ich','bro','papa','mama','marlon','oma','mayor'][MAIN.indexOf(c)] : 'ex', +(x / W).toFixed(2), +(y / H).toFixed(2), +z.toFixed(2)]; }); const big = BIG.visible ? +camera.position.distanceTo(BIG.position).toFixed(1) + '/' + (9 * BIG.scale.x).toFixed(1) : null; return { r, big }; };
window.DBG = { SMK, THREE, applyPose, hp, ich, bro, papa, cam, renderer, composer, bloom, sun, grade, scene, camera, RF, FEST };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «cielo»: mi hermano arriba sobre la nube melocotón gigante gritando; yo abajo subiendo la escalera de nubecitas con el vape; el pueblo en fiesta abajo. Texto en medio.
// 2 «kleinste Wolke»: yo en el centro de la plaza con mi nubecita (círculo rojo); a mi alrededor todos echan nubes enormes y se ríen. Texto en medio.
function coverWord(c, t, x, y, size, font, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, (o.maxW || W * .9) / tw); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 12; c.lineWidth = o.lw || 20; c.strokeStyle = o.stroke || '#000'; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size * .8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function redCircle(c, x, y, rx, ry) { c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (const [lw, col] of [[30, '#ffffff'], [20, '#ff1a1a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath();
    for (let i = 0; i <= 120; i++) { const a = -1.9 + i / 120 * (6.283 + .5), w = 1 + Math.sin(a * 3 + 1) * .03 + (i > 100 ? (i - 100) * .004 : 0); const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.restore(); }
function coverShot(build) { COVER = { cam() {} }; const s = { t0: 50, t1: 51, tr: null, zoom: null, fn: build, sfx: [] }; S.push(s); FX2D.length = 0; renderShot(S.length - 1, 50.5, null, 0); S.pop(); COVER = null;
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); }
function vign(c, k = .6) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx;
  if (v === 2) { let HC, VC;
    // 3 «mit 18»: fiesta de 18 en la plaza al atardecer: papá le acaba de dar el vape a su hijo, que suelta una nube enorme; tarta 18, globos, confeti, vecinos aplaudiendo; círculo rojo en el vape
    coverShot(L => { stadt(L, 'dusk'); DOF = 0; const dad = EXS[5], son = EXS[2];
      put(son, .9, 0, 46, -.25); vaper(son, L, 49.35, .25, { expr: 'joy', size: 1.6, pow: 6, n: 110, dens: .9, dir: V(-.15, 1.4, .25), life: 3, eyes: 'happy' }); { const m = mouthW(son); show(BIG, m.x - .4, m.y + 4.4, m.z - 1.5, 0, .3); }
      put(dad, -3.2, 0, 45.4, .55); actuar(dad, 0, [[0, { aLx: 2.7, aLz: .35, aLe: .3, aRx: 2.7, aRz: -.35, aRe: .3, headY: -.3 }]], { T: L.T }); cara(dad, L.T, { expr: 'happy', mouth: 'open_smile' }); FACES.push(dad);
      show(CAKE, 4.4, 0, 43.5, 0, 1); show(TABLE, 4.4, 0, 43.5, 0, 1); show(BALL1, -6.5, 0, 42); show(BALL2, 6.8, 0, 42.5); GIFTS.forEach((g, i) => show(g, -4.6 + i * 1.1, 0, 47.6 - (i % 2) * .8, i, .55));
      crowdBox(L, -13, 13, 35, 40, 8, 3, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, 46) }); confetti(V(0, 0, 44), 49.2, 50.5, 60, 14);
      cam([-.6, 5.6, 71], [-.6, 5.3, 46], 46); SHC = V(0, 0, 46); HC = hp(son); VC = wpos(VP.get(son)); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 400, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'BEKOMMT JEDER MIT', W / 2, 520, 104, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    coverWord(c, '18 EINE VAPE', W / 2, 690, 170, 'Lucky', ['#ffe08a', '#ff7a3a'], { lw: 32, stroke: '#3a0a00', rot: -.02 });
    const [x, y] = proj(VC); redCircle(c, x, y, 85, 110); vign(c, .5); return; }
  if (v === 0) {
    coverShot(L => { stadt(L, 'dusk'); DOF = 0; const L2 = { ...L, T: 50.5 }; cam([0, 25, 30], [0, 26.6, -3], 54);
      broCloud(L2, 34, { z: -4, x: 0, s: .55 }); bro.root.position.set(0, 35.6, -3.4); toCam(bro);
      for (let i = 0; i < 4; i++) { const s = STEPS[i]; s.visible = true; s.position.set(-1 + i * .6, 8 + i * 3.2, -2 + i * .2); s.scale.set(1, .7, 1); }
      put(ich, .8, 17.6, -1.2, 0); toCam(ich); actuar(ich, 0, [[0, { aLx: 2.8, aLz: .3, aLe: .2, ...armVape(.1) }]], { T: L.T }); const v = VP.get(ich); v.visible = true; v.userData.grip.visible = true; v.userData.setGlow(1); ich.aR.sh.rotation.y = armVape(.1).aRy;
      cara(ich, L.T, { expr: 'determined', mouth: 'o' }); ich.blob.visible = false; FACES.push(ich);
      peachRain(V(0, 24, -4), 49.6, 50.5, 16, { h: 16, spread: 9, y0: -50 });
      cam([0, 25, 30], [0, 26.6, -3], 54); SHC = V(0, 20, -4); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 860, 86, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'BEKOMMT JEDER', W / 2, 975, 96, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    coverWord(c, 'EINE VAPE!', W / 2, 1120, 150, 'Lucky', ['#ffd8b0', '#ff7a5a'], { lw: 30, stroke: '#3a0a00', rot: -.02 });
    vign(c, .55);
  } else { let HC;
    coverShot(L => { stadt(L, 'noon'); DOF = 0; put(ich, 0, 0, 40, 0); vaper(ich, L, 49.2, .3, { expr: 'sad', size: .3, n: 10, pow: 1.4, after: 'flat', dirUp: .6 }); cara(ich, L.T, { expr: 'sad', mouth: 'wavy', eyes: 'worried' });
      [EXS[24], EXS[25], EXS[26], EXS[27], EXS[28], EXS[30]].forEach((c2, i) => { const a = (i - 2.5) * .5, x = Math.sin(a) * 7.2, z = 40 - Math.cos(a) * 4.4 - 1; put(c2, x, 0, z, 0); toCam(c2); vaper(c2, L, 48.9 + i * .05, .4, { expr: 'joy', size: 2.6, pow: 9, n: 70, up: 1.6, dirUp: 1.6, bg: true }); laughF(c2, 50.5 + i); });
      cam([0, 6.4, 58], [0, 7.8, 38], 50); SHC = V(0, 0, 40); HC = hp(ich); grade.uniforms.sat.value = 1.5; });
    const [x, y] = proj(HC.clone().add(V(0, -.1, 0)));
    coverWord(c, 'MEINE WOLKE IST', W / 2, 560, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
    coverWord(c, 'DIE KLEINSTE', W / 2, 720, 150, 'Lucky', ['#d8f4ff', '#7ac8ff'], { lw: 28, stroke: '#0a1e3a', rot: -.02 });
    coverWord(c, 'DER STADT', W / 2, 850, 110, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 22, stroke: '#0a0e1e', rot: -.02 });
    redCircle(c, x, y, 150, 200); vign(c, .55);
  } };

