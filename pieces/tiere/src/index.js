// TIERE — «In dieser Welt leben Menschen mit Tieren.» El mejor espadachín de la muralla, su alumno Jonas y la leona Zara.
// Motor de fenster (supermuestreo, sombras 4096, cielo con nubes, HDRI, PBR, sfx grabados). Mundo nuevo (twelt.js) y reparto de animales (tvolk.js).
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, W, H, FPS, makeRenderer, makeComposer, applyPose, V, lerp, clamp, easeOut, easeIn, easeInOut, spring, RNG, mat, box, sphere, cyl, textPlane, canvasTex, outline } from './engine.js';
import { rimLight } from './roblox.js';
import { FONT } from './props.js';
import { skyDome, SKIES, applySky, skyEnvs } from './ebwelt.js';
import { cargarPBR, nacht, funkenPool } from './uwelt.js';
import { cargarDorf, dorf, getM } from './dorfwelt.js';
import { bruecke, mauer, steinbruch, wald, schwert, strohpuppe, honigStand, honigkuchen, strickzeug, baumstamm, ladenSchild, BRX, MAX, SBX, WAX } from './twelt.js';
import { makeIch, makeJonas, makeZara, makeWolf, makeAdler, makeSchlange, makeNashorn, makeBaer, makeBiber, makeSchaf, loewenjunges } from './tvolk.js';
import { makeVolk, PELOS_EXTRA } from './uvolk.js';
import { loadKitFaces, kitFace, kitLips, eyesAlive, GEST, actuar, mirar, caminar, saltar, aire, camaraEnMano, shiver } from './vivo.js';
import { loadEnv, cloudLayer, loadPelos, ponPelo } from '../recursos/recursos.js';
import { usarMotor, quitarEstorbos, gesto, ponGesto, reaccionEn, pop, aterrizar, suavizar, movCam, curva, impacto, desenfoqueMov, burstAt, loopFx, resetBursts } from '../recursos/anim.js';
import { antiParpadeo } from '../recursos/estabilidad.js';
usarMotor({ applyPose });
await document.fonts.load('700 40px Cap'); await document.fonts.load('400 40px Sub'); await loadKitFaces();
const WORDS = await (await fetch('./audio/words.json')).json();
const DUR = window.__TESTDUR ?? 213.8, U = W / 720, PI = Math.PI;
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage); renderer.domElement.style.display = 'none';
const out = document.createElement('canvas'); out.width = W; out.height = H; stage.appendChild(out); const octx = out.getContext('2d');
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .0004);
const QS = new URLSearchParams(location.search); const HQ = QS.get('hq') !== '0';
const camera = new THREE.PerspectiveCamera(50, W / H, .3, 30000); const { composer, bloom, grade, ao } = makeComposer(renderer, scene, camera); ao.enabled = QS.get('ao') !== '0';
{ const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = []; for (const s of [...NUBEN.sprites, ...FUNK.S, ...scene.children.filter(o => o.isSprite)]) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; }; }
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: .0008, maxblur: .012 }); composer.insertPass(bokeh, 2); let DOF = 1;
let CAMT = new THREE.Vector3(); { const la = camera.lookAt.bind(camera); camera.lookAt = (...a) => { if (a.length === 3) CAMT.set(...a); else CAMT.copy(a[0]); la(...a); }; }
const SS = +(QS.get('ss') ?? 1.5); if (SS > 1) { renderer.setPixelRatio(SS); renderer.setSize(W, H); composer.setPixelRatio(SS); composer.setSize(W, H); grade.uniforms.px.value.set(1 / W, 1 / H); octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; }
renderer.toneMapping = { agx: THREE.AgXToneMapping, aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping }[QS.get('tm') ?? 'neutral'];
const ENVS = skyEnvs(renderer); const ROOMENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
// cielo propio de noche de verano (azul profundo, horizonte turquesa) y atardecer dorado
SKIES.sommernacht = [[.01, .03, .12], [.04, .1, .3], [.16, .3, .5], [.3, .5, -.6], [.6, .7, 1], .3, [.3, .36, .55], [.08, .1, .18], .14];
SKIES.gold = [[.12, .22, .56], [.62, .52, .62], [1, .72, .42], [.4, .12, -1], [1, .7, .4], .62, [1, .86, .7], [.5, .4, .5], .3];
const SKY = skyDome(); scene.add(SKY);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.castShadow = true; const SMS = +(QS.get('sm') ?? 4096); sun.shadow.mapSize.set(SMS, SMS); sun.shadow.bias = -.0002; sun.shadow.normalBias = .08; sun.shadow.radius = 1.5; scene.add(sun, sun.target);
const rim = rimLight(scene);
const FILL = new THREE.PointLight(0xfff4e8, 0, 0, 1.3); scene.add(FILL);
const LP = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffb060, 0, 60, 1.6); scene.add(l); return l; });
// linternas: focos de verdad + cono de luz visible (aditivo)
const SPOT = Array.from({ length: 4 }, () => { const l = new THREE.SpotLight(0xfff2cc, 0, 70, .34, .55, 1.1); scene.add(l, l.target); return l; });
let SHR = 70, SHC = null; function sh(p0, s = 40) { SHR = s; const q = 2 * s / SMS * 4, p = V(Math.round(p0.x / q) * q, Math.round(p0.y / q) * q, Math.round(p0.z / q) * q); const c = sun.shadow.camera; Object.assign(c, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 1400 }); c.updateProjectionMatrix();
  sun.target.position.copy(p); sun.position.copy(p).addScaledVector(SUND, 500); rim.target.position.copy(p); rim.position.copy(p).add(V(-SUND.x * 100, 60, -SUND.z * 100)); }
const SUND = V(-.35, .62, -.7).normalize();
const OLF = HQ ? 0 : 1; const OC = 3 * SS * OLF, OS = 2.2 * SS * OLF;
// ---------- escenarios ----------
// STADT (x = 0, LINDENBACH), BRÜCKE (BRX), MAUER + Lager (MAX), STEINBRUCH (SBX, noche), WALD (WAX, noche)
await cargarPBR(); await cargarDorf();
const D = dorf(scene), BR = bruecke(scene), MA = mauer(scene), SB = steinbruch(scene), WA = wald(scene);
const NUBEN = await cloudLayer({ n: 34, y: 190, r: 650, size: [140, 280] }); scene.add(NUBEN.group);
const SETS = { D: D.g, BR: BR.g, MA: MA.g, SB: SB.g, WA: WA.g };
for (const k in SETS) outline(SETS[k], OS);
for (const k of ['D']) SETS[k].traverse(o => { if (!o.isMesh) return; const p = o.geometry.parameters || {}; if (o.geometry.type === 'CylinderGeometry' && p.radiusTop < .5 && p.height > 5) o.userData.estorbo = true; });
const ENV = await loadEnv(renderer, ['german_town_street', 'blaubeuren_night', 'farm_field', 'small_empty_house', 'misty_pines', 'moonless_golf']);
// ---------- reparto ----------
const ich = makeIch(scene), jonas = makeJonas(scene), zara = makeZara(scene), boss = makeWolf(scene, 0, true);
const WOLF = Array.from({ length: 6 }, (_, i) => makeWolf(scene, i + 1)), ADLER = Array.from({ length: 4 }, (_, i) => makeAdler(scene, i)), SNAKE = Array.from({ length: 4 }, (_, i) => makeSchlange(scene, i));
const RHINO = [makeNashorn(scene, 0), makeNashorn(scene, 1)], BAER = [makeBaer(scene, 0), makeBaer(scene, 1)], BIBER = Array.from({ length: 3 }, (_, i) => makeBiber(scene, i)), SCHAF = Array.from({ length: 3 }, (_, i) => makeSchaf(scene, i));
kitFace(ich, 'hero'); kitFace(jonas, 'kid'); kitFace(zara, 'girl'); kitFace(boss, 'villain'); WOLF.forEach(c => kitFace(c, 'villain')); ADLER.forEach(c => kitFace(c, 'villain')); SNAKE.forEach(c => kitFace(c, 'villain')); RHINO.forEach(c => kitFace(c, 'villain'));
BAER.forEach(c => kitFace(c, 'plain')); BIBER.forEach(c => kitFace(c, 'kid')); SCHAF.forEach((c, i) => kitFace(c, i % 2 ? 'girl' : 'plain'));
const PELO = { ich: '10644617308', jonas: '16878193624' };
await loadPelos([...new Set([...Object.values(PELO), ...PELOS_EXTRA])]);
function pelo(c, id, o = {}) { const p = ponPelo(c, id, o); if (p && o.solid != null) p.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.color.setHex(o.solid); m.material.roughness = .7; m.material.needsUpdate = true; } }); return p; }
pelo(ich, PELO.ich, { solid: 0xd8dce4, scale: 1.05 }); pelo(jonas, PELO.jonas, { tint: 0xc8a060 });
const EX_ = Array.from({ length: 16 }, (_, i) => { const c = makeVolk(scene, i); kitFace(c, ['plain', 'hero', 'girl', 'mustache', 'girl', 'kid'][i % 6]); pelo(c, PELOS_EXTRA[i % PELOS_EXTRA.length], { scale: 1.05, tint: [null, 0x6a3a1a, null, 0xd8b060, null, 0x2a1a10][i % 6] ?? undefined }); return c; });
const KIDS = Array.from({ length: 4 }, (_, i) => { const c = makeVolk(scene, i + 40, { kid: true }); kitFace(c, ['kid', 'girl', 'kid', 'hero'][i % 4]); pelo(c, PELOS_EXTRA[(i * 3 + 1) % PELOS_EXTRA.length], { scale: 1.05 }); return c; });
const EX = EX_, OLD = [];
const BEASTS = [boss, ...WOLF, ...ADLER, ...SNAKE, ...RHINO];
const MAIN = [ich, jonas, zara, boss];
const POOL = [ich, jonas, zara, ...BEASTS, ...BAER, ...BIBER, ...SCHAF, ...EX, ...KIDS];
POOL.forEach(c => { outline(c.root, OC); c.root.userData.castRoot = true; c.face.scale.set(1.02, 1, 1.02); });
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
function G_(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
const SW = [P_(schwert({ glow: 0x0a2a3a })), P_(schwert({ glow: 0x0a2a3a })), P_(schwert({ guard: 0x8a8a90, grip: 0x5a3a1a, len: 3.2 }))];   // 0 y 1: las del espadachín; 2: la de Jonas
const SWX = Array.from({ length: 4 }, () => P_(schwert({ guard: 0x8a8a90, grip: 0x3a2a1a, len: 3.2 })));        // espadas de los soldados
const CUBS = [0, 1, 2].map(i => P_(loewenjunges(i)));
const HSTAND = P_(honigStand()), HK = Array.from({ length: 3 }, () => P_(honigkuchen())), STRICK = [P_(strickzeug()), P_(strickzeug())], LOG = [P_(baumstamm(6, .5)), P_(baumstamm(5, .45))];
const SCHILD = { baeck: P_(ladenSchild('BÄCKEREI')), strick: P_(ladenSchild('STRICKSTUBE', '#d8486a', '#fff4f4')) };
const PUPPE = P_(strohpuppe());
const KISTE = P_(new THREE.Group()); { const w = getM().plank; box(4, 2.4, 3, mat(0x9a6a36), .08, KISTE, 0, 1.2, 0); for (const y of [.3, 2.1]) box(4.1, .2, 3.1, mat(0x5a3a1a), .02, KISTE, 0, y, 0); }
const TAFEL = P_(new THREE.Group()); { const m = getM(); for (const s_ of [-1, 1]) box(.3, 6.5, .3, m.beam, .04, TAFEL, s_ * 2.4, 3.25, 0); box(5.6, 3.4, .25, m.plank, .06, TAFEL, 0, 5, 0);
  const t = textPlane(5.2, 3, 520, 300, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a1a1a'; c.lineWidth = 12; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#8a1a1a'; c.textAlign = 'center'; c.font = `700 62px ${FONT}`; c.fillText('REGEL NR. 1', w / 2, 80); c.fillStyle = '#1a1a1a'; c.font = `700 46px ${FONT}`; c.fillText('GEH NIE IN DIE', w / 2, 160); c.fillText('NÄHE EINES TIERS!', w / 2, 225); }, .05); t.position.set(0, 5, .14); TAFEL.add(t); TAFEL.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
const HAMMER = P_(new THREE.Group()); { cyl(.08, .08, 1.3, mat(0x8a5a2a, { roughness: .6 }), 8, HAMMER, 0, .4, 0); box(.7, .32, .32, mat(0x5a5a62, { metalness: .8, roughness: .3 }), .04, HAMMER, 0, 1.05, 0); }
const BUCH = P_(new THREE.Group()); { box(1.4, .3, 1.9, mat(0x8a2a2a, { roughness: .5 }), .05, BUCH, 0, 0, 0); box(1.3, .25, 1.8, mat(0xfaf6e8), .02, BUCH, .02, .05, 0); const pg = new THREE.Group(); pg.position.set(0, .2, 0); BUCH.add(pg); box(.65, .02, 1.7, mat(0xfaf6e8, { side: THREE.DoubleSide }), 0, pg, .33, 0, 0); BUCH.userData.page = pg; }
const STUHL = [0, 1, 2].map(() => { const g = P_(new THREE.Group()); const w = mat(0x8a5a2a, { roughness: .6 }); box(1.9, .24, 1.9, w, .04, g, 0, 1.3, 0); for (const [a, b] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) box(.2, 1.3, .2, w, .02, g, a, .65, b); box(1.9, 2, .2, w, .04, g, 0, 2.3, -.85); return g; });
const PULLI = P_(new THREE.Group()); { const t = canvasTex(64, 64, (c, w, h) => { for (let y = 0; y < h; y += 8) { c.fillStyle = (y / 8) % 2 ? '#d83a5a' : '#f4f0e6'; c.fillRect(0, y, w, 8); } }); box(2.16, 2.1, 1.18, new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), .16, PULLI, 0, 0, 0); }
const GOLDT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#3a8a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a5a1a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#e8f8e0'; c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', w / 2, h / 2 + 4); });
const BILLS = Array.from({ length: 20 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), new THREE.MeshStandardMaterial({ map: GOLDT, side: THREE.DoubleSide, roughness: .7 })); m.userData.noOutline = true; return P_(m); });
const SACK = P_(new THREE.Group()); { const m = mat(0xc8a868, { roughness: 1 }); sphere(1.2, m, SACK, 0, 1.1, 0, 14, 10).scale.y = 1.1; cyl(.35, .5, .5, m, 10, SACK, 0, 2.3, 0); cyl(.4, .4, .12, mat(0x8a3a1a), 10, SACK, 0, 2.1, 0); const t = textPlane(1.2, .9, 128, 96, (c, w, h) => { c.fillStyle = '#2a6a2a'; c.font = `700 80px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', w / 2, h / 2 + 4); }, .1); t.position.set(0, 1.1, 1.22); SACK.add(t); }
// llamas: sprites aditivos que parpadean (hoguera y el fuego del final)
const FLT = canvasTex(64, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h * .7, 2, w / 2, h * .6, w * .55); g.addColorStop(0, 'rgba(255,250,200,1)'); g.addColorStop(.35, 'rgba(255,170,40,.9)'); g.addColorStop(1, 'rgba(255,60,0,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(w / 2, h * .62, w * .45, h * .4, 0, 0, 7); c.fill(); });
const FLAMES = Array.from({ length: 60 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.userData.noOutline = true; return P_(s); });
function fire(i0, n, c, T, s = 1, o = {}) { const r = RNG(i0 + 3); for (let i = 0; i < n; i++) { const f = FLAMES[i0 + i]; if (!f) break; const ph = (T * (1.6 + r() * .8) + r()) % 1, a = r() * PI * 2, d = r() * (o.r ?? 1.2) * s; f.visible = true; f.position.set(c.x + Math.cos(a) * d, c.y + ph * 3 * s * (o.h ?? 1), c.z + Math.sin(a) * d); const k = (1 - ph) * (.8 + r() * .5) * s * (o.size ?? 2.2); f.scale.set(k, k * 1.6, 1); f.material.opacity = (1 - ph) * .95; } }
// cortes de espada: medialunas blancas con borde cian (aditivas)
const ARCT = canvasTex(256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, w * .3, w / 2, h / 2, w * .5); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.6, 'rgba(160,240,255,.9)'); g.addColorStop(.8, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, PI); c.arc(w / 2, h / 2 - 30, w * .42, PI, 0, true); c.fill(); });
const ARCS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ARCT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); m.userData.noOutline = true; return P_(m); });
// tajo: i, centro, tamaño, giro (en el plano de la cámara), tiempo local del golpe, tiempo local actual
function slash(i, c, size, ang, t0, lt, col = 0xffffff) { const k = (lt - t0) / .22; if (k < 0 || k > 1) return; const a = ARCS[i]; a.visible = true; a.position.copy(c); a.quaternion.copy(camera.quaternion); a.rotateZ(ang); a.scale.set(size * (.6 + k * .6), size * (.6 + k * .6), 1); a.material.opacity = 1 - k; a.material.color.setHex(col); }
// veneno (gotas verdes) y plumas
const GIFT = Array.from({ length: 30 }, () => P_(sphere(.22, new THREE.MeshStandardMaterial({ color: 0x7af03a, emissive: 0x3ac81a, emissiveIntensity: .8, roughness: .1, transparent: true, opacity: .9 }), scene, 0, 0, 0, 8, 6)));
const FEDER = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.35, 1.1), mat(0x6a4224, { side: THREE.DoubleSide, roughness: .9 })); return P_(m); });
const FUR_ = Array.from({ length: 24 }, () => P_(sphere(.35, mat(0xd8a050, { roughness: 1 }), scene, 0, 0, 0, 6, 5)));
function spray(arr, n, c, lt, o = {}) { const r = RNG(o.seed ?? 11); for (let i = 0; i < n && i < arr.length; i++) { const p = arr[i], t = lt - (o.t0 ?? 0) - r() * (o.spread ?? .15); if (t < 0 || t > (o.life ?? 1.2)) continue; const a = r() * PI * 2, v = (o.v ?? 6) * (.5 + r()), up = (o.up ?? 5) * (.5 + r());
  p.visible = true; p.position.set(c.x + Math.cos(a) * v * t, c.y + up * t - 9 * t * t * (o.g ?? 1), c.z + Math.sin(a) * v * t); p.rotation.set(t * 7 + i, t * 5, t * 3); if (o.floor != null) p.position.y = Math.max(o.floor, p.position.y); } }
const ZZZ = [];
const DUST = Array.from({ length: 24 }, () => P_(sphere(1, mat(0xf4ecdc, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 8, 6)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const FUNK = funkenPool(scene, 120);
// ---------- ambiente ----------
const AIR = aire(scene, 300);
let MODE = 'day';
function setSky(k, sunI = 3) { applySky(SKY.material, k); const s = SKIES[k]; SUND.set(...s[3]).normalize(); sun.color.setRGB(...s[4]); sun.intensity = sunI; scene.fog.color.setRGB(...s[2]); }
function day(env = 'german_town_street') { MODE = 'day'; setSky('day', 3.1); nacht(false, scene); if (HQ) { scene.environment = ENV[env]; scene.environmentIntensity = .45; }
  renderer.toneMappingExposure = 1.0; hemi.intensity = .75; hemi.color.setRGB(.8, .88, 1); hemi.groundColor.setRGB(.72, .6, .44); rim.intensity = 1.2; rim.color.setRGB(1, .94, .84); scene.fog.density = .0011; bloom.strength = .12; bloom.threshold = .95; FILL.intensity = 0; NUBEN.group.visible = true; for (const sp of NUBEN.sprites) sp.material.color.setHex(0xffffff); }
function gold() { day(); MODE = 'day'; setSky('gold', 2.6); hemi.color.setRGB(.95, .78, .7); hemi.groundColor.setRGB(.7, .5, .4); rim.color.setRGB(1, .6, .35); bloom.strength = .2; bloom.threshold = .88; for (const sp of NUBEN.sprites) sp.material.color.setHex(0xffd8c0); }
// noche de verano: farolas y ventanas encendidas, luna y estrellas; el relleno cálido viene de la farola más cercana
// noche de luna en la cantera y el bosque: la luna hace de sol (luz fría con sombras), relleno cálido bajo
SKIES.mondnacht = [[.006, .014, .05], [.02, .05, .14], [.08, .14, .26], [-.27, .33, -.9], [.7, .8, 1], .22, [.2, .25, .38], [.04, .05, .1], .1];
function mond(fill = 5, k = 1) { MODE = 'night'; setSky('mondnacht', 1.9 * k); sun.color.setRGB(.62, .74, 1); nacht(true, scene); if (HQ) { scene.environment = ENV.moonless_golf; scene.environmentIntensity = .12; }
  renderer.toneMappingExposure = 1.05; hemi.intensity = .45; hemi.color.setRGB(.5, .62, 1); hemi.groundColor.setRGB(.16, .16, .2); rim.intensity = 1.4; rim.color.setRGB(.6, .78, 1);
  scene.fog.density = .0022; scene.fog.color.setRGB(.05, .08, .17); bloom.strength = .3; bloom.threshold = .75; FILL.intensity = fill; FILL.color.setRGB(.75, .82, 1); NUBEN.group.visible = true; for (const sp of NUBEN.sprites) sp.material.color.setHex(0x3a4a7a); }
function night(fill = 6) { MODE = 'night'; setSky('sommernacht', .22); nacht(true, scene); if (HQ) { scene.environment = ENV.blaubeuren_night; scene.environmentIntensity = .06; }
  renderer.toneMappingExposure = .82; hemi.intensity = .16; hemi.color.setRGB(.45, .58, 1); hemi.groundColor.setRGB(.22, .18, .16); rim.intensity = .5; rim.color.setRGB(.7, .82, 1);
  scene.fog.density = .0016; scene.fog.color.setRGB(.08, .12, .24); bloom.strength = .34; bloom.threshold = .72; FILL.intensity = fill; FILL.color.setRGB(1, .84, .62); NUBEN.group.visible = true; for (const sp of NUBEN.sprites) sp.material.color.setHex(0x4a5a8a); }
function inside(h = 1.0, fill = 40, env = 'small_empty_house') { MODE = 'in'; setSky('day', 0); nacht(false, scene); if (HQ) { scene.environment = ENV[env]; scene.environmentIntensity = .4; } renderer.toneMappingExposure = 1.0; hemi.intensity = h; hemi.color.setRGB(1, .97, .92); hemi.groundColor.setRGB(.55, .48, .42); sun.intensity = 0; rim.intensity = .5; bloom.strength = .16; bloom.threshold = .9; scene.fog.density = .0001; FILL.intensity = fill; NUBEN.group.visible = false; }
const HIDDEN = [];
function hideAll() {
  for (const c of POOL) { c.root.visible = false; c.head.visible = true; c.root.rotation.order = 'XYZ'; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(c.spec.scale || 1); applyPose(c, {}); c.setFace({}); if (c.root.parent !== scene) { c.root.parent.remove(c.root); scene.add(c.root); } c.blob.visible = true; c.blob.scale.setScalar(1); c.aR.sh.rotation.y = 0; c.aL.sh.rotation.y = 0; }
  for (const p of PROPS) { p.visible = false; p.rotation.order = 'XYZ'; p.rotation.set(0, 0, 0); p.scale.setScalar(1); if (p.parent !== scene) { p.parent.remove(p); scene.add(p); } }
  FUNK.hide(); CAMFREE = 0; for (const c of BEASTS) { if (c.props.glow) c.props.glow.visible = false; if (c.jaw) c.jaw(0); if (c.props.tongue) c.props.tongue.scale.z = 0; } for (const c of POOL) { c._tail = 0; if (c.tailT) c.tailT(0, 0); if (c.props.claws) c.props.claws.forEach(g => g.visible = true); if (c.props.hat) c.props.hat.visible = true; }
  for (const c of CUBS) { c.userData.head.rotation.set(0, 0, 0); c.userData.tail.rotation.z = 0; c.userData.legs.forEach(l => l.rotation.x = 0); } SB.CH.rotation.z = 0;
  SKY.visible = true; for (const o of HIDDEN) o.visible = true; HIDDEN.length = 0; resetBursts(scene);
  for (const k in SETS) SETS[k].visible = false; FX2D.length = 0; for (const l of LP) l.intensity = 0; for (const l of SPOT) l.intensity = 0; FILL.intensity = 0;
  FILL.color.setRGB(1, .96, .91); grade.uniforms.vig.value = .34; grade.uniforms.flash.value = 0; grade.uniforms.lift.value = 0; grade.uniforms.sat.value = +(QS.get('sat') ?? 1.16); grade.uniforms.con.value = +(QS.get('con') ?? .22); grade.uniforms.warm.value = +(QS.get('warm') ?? .8); grade.uniforms.sharp.value = .5; grade.uniforms.sepia.value = 0; DARK = 0; TINT = null; SHAKE = 0; DOF = 1; BW = 0; BLOOMMAX = .3; day(); }
const use = (...n) => { for (const k of n) SETS[k].visible = true; };
function put(ch, x, y, z, ry = 0) { ch.root.visible = true; ch.root.position.set(x, y, z); ch.root.rotation.set(0, ry, 0); return ch; }
const show = (o, x, y, z, ry = 0, s = 1) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const attach = (obj, parent, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { parent.add(obj); obj.position.set(...p); obj.rotation.set(...r); obj.scale.setScalar(s); obj.visible = true; return obj; };
function cam(p, t, fov = 50) { if (p.length === 7) { fov = p[6]; t = p.slice(3, 6); p = p.slice(0, 3); } CAMT.set(...t); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...t); camera.fov = fov; }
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
const sweat = (ch, T, n = 2) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < n; i++) { const k = (T * .8 + i * .5) % 1, sd = i ? -.62 : .62; SWEAT[i].visible = true; SWEAT[i].position.set(h.x + (fz * sd + fx * .55) * s, h.y + (1.15 - k * .7) * s, h.z + (-fx * sd + fz * .55) * s); SWEAT[i].scale.set(.6 * s, .9 * s, .6 * s); } };
const tears = (ch, T, slot = 0) => { const h = hp(ch), s = ch.spec.scale || 1, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a); for (let i = 0; i < 2; i++) { const k = (T * 1.1 + i * .5) % 1, sd = i ? -.3 : .3; const t = TEAR[slot * 2 + i]; t.visible = true; t.position.set(h.x + (fz * sd + fx * .68) * s, h.y + (.72 - k * 1.0) * s, h.z + (-fx * sd + fz * .68) * s); t.scale.setScalar(s); } };
function dust(c, T0, T, n = 10, s = 1) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 5 + 3), t = T - T0; if (t < 0 || t > 1.2) return; d.visible = true; const a = r() * 6.283, v = (3 + r() * 3) * s; d.position.set(c.x + Math.cos(a) * v * Math.sqrt(t), c.y + .5 + t * 1.6 * s, c.z + Math.sin(a) * v * Math.sqrt(t)); d.scale.setScalar((.5 + t * 1.4) * s * (.8 + r() * .5)); d.material.opacity = .4 * (1 - t / 1.2); }); }
const walkP = (T, i) => { const p = Math.sin(T * 9 + i); return { aLx: p * .6, aRx: -p * .6, lLx: -p * .5, lRx: p * .5, lLk: Math.max(0, p) * .5, lRk: Math.max(0, -p) * .5, lean: .08 }; };
const runP = (T, i) => { const p = Math.sin(T * 13 + i); return { aLx: p * 1.1, aRx: -p * 1.1, aLe: 1.3, aRe: 1.3, lLx: -p * .9, lRx: p * .9, lLk: .3 + Math.max(0, p) * 1.1, lRk: .3 + Math.max(0, -p) * 1.1, lean: .25, headX: -.15 }; };
const sitPose = (extra = {}) => ({ lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...extra });
const sitY = (c, seat) => seat + .1 - 2.05 * (c.spec.scale || 1);
function sit(c, x, seat, z, ry, L, pose = {}) { put(c, x, sitY(c, seat), z, ry); actuar(c, 0, [[0, sitPose(pose)]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
// ---------- gente ----------
function crowdAt(L, cx, cz, n, r0, r1, seed = 1, o = {}) { POST.push(() => { const list = (o.list || EX).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const ac = Math.atan2(camera.position.z - cz, camera.position.x - cx); const arc_ = o.full ? [0, 6.283] : [ac + (o.gap ?? 1.2), ac + 6.283 - (o.gap ?? 1.2)];
  const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { const a = arc_[0] + (i + r() * .8) / list.length * (arc_[1] - arc_[0]); const d = r0 + r() * (r1 - r0); x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.6));
    placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdBox(L, x0, x1, z0, z1, n, seed = 1, o = {}) { POST.push(() => { const list = (o.list || EX).filter(c => !c.root.visible).slice(o.from || 0, (o.from || 0) + n); const r = RNG(seed); const placed = o.avoid ? [...o.avoid] : [];
  list.forEach((c, i) => { let x, z, tries = 0; do { x = lerp(x0, x1, (i + r()) / list.length); z = lerp(z0, z1, r()); tries++; } while (tries < 10 && placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 3.4)); placed.push([x, z]); crowdGuy(c, x, z, L, i, o); }); }); }
function crowdGuy(c, x, z, L, i, o) { const T = L.T + i * .37, face = o.face || camera.position; let ry = typeof o.ry === 'function' ? o.ry(i) : o.ry ?? (Math.atan2(face.x - x, face.z - z) + Math.sin(i * 7.3) * (o.jit ?? .35));
  put(c, x, o.y ?? 0, z, ry); if (o.nein != null) nein(c, typeof o.nein === 'function' ? o.nein(i) : o.nein, o.neinK ?? 1, { small: true });
  const m = typeof o.mode === 'function' ? o.mode(i) : o.mode;
  if (m === 'walk' || m === 'run') { const run = m === 'run', d = (o.speed ?? (run ? 9 : 2.2)) * L.lt, a = ry + (o.dir ?? 0); c.root.rotation.y = a; c.root.position.x += Math.sin(a) * d; c.root.position.z += Math.cos(a) * d; c.root.position.y = (o.y ?? 0) + Math.abs(Math.sin(L.T * (run ? 13 : 9) + i)) * (run ? .35 : .12); actuar(c, 0, [[0, run ? runP(L.T, i) : walkP(L.T, i)]], { T: L.T }); cara(c, T, { expr: o.expr || (run ? 'shock' : 'neutral'), mouth: run ? 'o' : undefined }); }
  else if (m === 'talk') { actuar(c, 0, [[0, { aRx: .9 + Math.sin(L.T * 3 + i) * .3, aRz: .2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T * .8 + i) * .4 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); }
  else if (m === 'shock') { actuar(c, 0, [[0, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.08, headX: -.06 }]], { T: L.T }); cara(c, T, { expr: 'shock', mouth: i % 2 ? 'o' : 'grimace' }); }
  else if (m === 'point') { actuar(c, 0, [[0, { aRx: 1.6, aRz: .05, aRe: .1, aLx: .5, aLz: -.6, aLe: 1.5, lean: -.08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'shock', mouth: 'o' }); }
  else if (m === 'cheer') { const j = Math.abs(Math.sin(L.T * 7 + i)); c.root.position.y = (o.y ?? 0) + j * .45 * (c.spec.scale || 1); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'wave') { actuar(c, 0, [[0, 'wave']], { T: L.T }); cara(c, T, { expr: 'happy', mouth: 'open_smile' }); }
  else if (m === 'clap') { const j = Math.sin(L.T * 14 + i); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]], { T: L.T }); cara(c, T, { expr: 'joy' }); }
  else if (m === 'nod') { actuar(c, 0, [[0, { headX: .25 + Math.sin(L.T * 8 + i) * .2, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth || 'o' }); }
  else if (m === 'dance') { const j = Math.sin(L.T * 8 + i); c.root.position.y = (o.y ?? 0) + Math.abs(j) * .3; actuar(c, 0, [[0, { aLx: 1.6 + j * .8, aRx: 1.6 - j * .8, aLz: .6, aRz: .6, aLe: .9, aRe: .9, twist: j * .4, lLx: Math.max(0, j) * .6, lRx: Math.max(0, -j) * .6, headZ: j * .15 }]], { T: L.T }); laughF(c, T); }
  else if (m === 'scared') { actuar(c, 0, [[0, 'cower']], { T: L.T }); cara(c, T, { expr: 'scared', mouth: 'grimace' }); }
  else if (m === 'look') { actuar(c, 0, [[0, { headX: -.15, aLx: .2, aRx: .2, headY: Math.sin(L.T * .7 + i) * .15 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'happy', mouth: o.mouth || (i % 3 ? 'smile' : 'o') }); }
  else { actuar(c, 0, [[0, { headX: Math.sin(L.T * 1.3 + i) * .06, headY: Math.sin(L.T * .9 + i * 2) * .2, aLx: .1 + Math.sin(L.T * 2 + i) * .08 }]], { T: L.T }); cara(c, T, { expr: o.expr || 'neutral', mouth: o.mouth }); } }
function onBody(ch, dist, yaw = 0, pitch = .12, fov = 42, k = 0, dist2 = null, yaw2 = null, dy = 3.3) { const s = ch.spec.scale || 1, p = ch.root.position, c = V(p.x, p.y + dy * s, p.z); const q = easeInOut(clamp(k)); orbit(c, lerp(dist, dist2 ?? dist * .88, q) * s, ch.root.rotation.y + lerp(yaw, yaw2 ?? yaw, q), pitch, fov); }
const toCam = ch => { const p = ch.root.position; ch.root.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); };
function lp(i, x, y, z, k = 40, col = 0xffb060, d = 60) { const l = LP[i]; l.position.set(x, y, z); l.intensity = k; l.color.setHex(col); l.distance = d; }
// oculta el mobiliario de la calle cerca de un punto (farolas, árboles, bancos) si estorban
function clearNear(set, x, z, r) { for (const o of set.children) { const p = o.position; if (o.isGroup && Math.hypot(p.x - x, p.z - z) < r && o.visible && !o.userData.H) { o.visible = false; HIDDEN.push(o); } } }

// ---------- capa 2D ----------
const BAD_ = []; const badge = (kind, text, x, y, k, a = 1, sc = 1) => BAD_.push({ kind, text, x, y, s: spring(clamp(k) * 1.6) * sc, a, on: k > 0 });
const badge3 = (kind, text, w3, k, sc = 1) => BAD_.push({ kind, text, w3, s: spring(clamp(k) * 1.6) * sc, a: 1, on: k > 0 });
const bubble = (ch, text, k, dy = 2.4) => BAD_.push({ kind: 'bubble', text, w3: hp(ch).add(V(0, dy * (ch.spec.scale || 1) + .6, 0)), s: spring(clamp(k) * 1.6), a: 1, on: k > 0 });
// contador NEIN sobre la cabeza: n (0–10). o.gold (guarda su Nein), o.small (extras), o.k0 (pop de cambio)
function nein(ch, n, k = 1, o = {}) { const s = ch.spec.scale || 1; const top = 2.3; BAD_.push({ kind: 'nein', text: String(n), w3: hp(ch).add(V(0, top * s + .4, 0)), s: spring(clamp(k) * 1.6) * (o.small ? .62 : 1) * (o.sc ?? 1) * (1 + (o.hit ?? 0) * .35), a: 1, on: k > 0, gold: o.gold, uhr: false }); }
// cuenta en directo: muestra «from» hasta tChange (tiempo local) y luego «to» con un golpe
function neinTo(ch, from, to, L, tChange, o = {}) { const after = L.lt >= tChange; const h = after ? Math.exp(-(L.lt - tChange) * 7) : 0; nein(ch, after ? to : from, 1, { ...o, hit: h }); }
function drawBadge(b) {
  if (!b.on) return; if (b.w3) { const [x, y, z] = proj(b.w3); if (z >= 1) return; if (x < -60 || x > W + 60) return; b.x = clamp(x, 150, W - 150); b.y = clamp(y, 130, H * .64); } if (b.s <= .01 || b.a <= 0) return;
  const c = octx; c.save(); c.globalAlpha = b.a; c.translate(b.x, b.y); c.scale(b.s * U, b.s * U); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (b.kind === 'nein') { const n = +b.text, zero = n === 0; const bg = zero ? '#5a5a62' : b.gold ? '#f0b020' : b.uhr ? '#7a1a5a' : '#d8203a', ed = zero ? '#2a2a30' : b.gold ? '#6a4400' : '#3a0610';
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(-104, -42, 216, 92, 30); c.fill(); c.fillStyle = bg; c.strokeStyle = ed; c.lineWidth = 8; c.beginPath(); c.roundRect(-110, -48, 220, 92, 30); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = `700 34px ${FONT}`; c.fillText('NEIN', -42, 0); c.font = `700 62px ${FONT}`; c.lineWidth = 10; c.strokeStyle = ed; c.strokeText(b.text, 58, 2); c.fillStyle = b.gold ? '#fffbe0' : '#fff'; c.fillText(b.text, 58, 2);
    c.beginPath(); c.moveTo(-14, 44); c.lineTo(14, 44); c.lineTo(0, 64); c.closePath(); c.fillStyle = bg; c.fill(); c.restore(); return; }
  if (['big', 'red', 'num', 'green', 'gold', 'cyan'].includes(b.kind)) { c.font = `700 ${b.kind === 'num' ? 74 : 92}px ${FONT}`; const tw = c.measureText(b.text).width; if (tw > 600) { const k = 600 / tw; c.scale(k, k); }
    c.lineWidth = 22; c.strokeStyle = b.kind === 'red' ? '#4a0008' : b.kind === 'green' ? '#04300e' : b.kind === 'gold' ? '#3a2400' : b.kind === 'cyan' ? '#03283a' : '#0e1226'; c.strokeText(b.text, 0, 0); const g = c.createLinearGradient(0, -50, 0, 50);
    if (b.kind === 'red') { g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, '#d6202f'); } else if (b.kind === 'green') { g.addColorStop(0, '#8aff9a'); g.addColorStop(1, '#1ab84a'); } else if (b.kind === 'gold') { g.addColorStop(0, '#fff2a0'); g.addColorStop(1, '#f0a820'); } else if (b.kind === 'cyan') { g.addColorStop(0, '#d8ffff'); g.addColorStop(1, '#2ad8f0'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe07a'); } c.fillStyle = g; c.fillText(b.text, 0, 0); }
  else if (b.kind === 'tag') { c.font = `700 50px ${FONT}`; const w = c.measureText(b.text).width + 60; c.fillStyle = '#0e1226'; c.beginPath(); c.roundRect(-w / 2, -40, w, 80, 40); c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffd23f'; c.stroke(); c.fillStyle = '#fff'; c.fillText(b.text, 0, 3); }
  else if (b.kind === 'bubble') { c.font = `700 42px ${FONT}`; let ls = [b.text]; if (c.measureText(b.text).width > 640) { const ws = b.text.split(' '); let best = null; for (let i = 1; i < ws.length; i++) { const l = [ws.slice(0, i).join(' '), ws.slice(i).join(' ')], m = Math.max(...l.map(t => c.measureText(t).width)); if (!best || m < best[0]) best = [m, l]; } ls = best[1]; }
    const w = Math.max(160, Math.max(...ls.map(t => c.measureText(t).width)) + 60), hh = 44 + (ls.length - 1) * 25, T = c.getTransform(), sx = T.a || 1; let dx = 0; const L0 = T.e - sx * w / 2, R0 = T.e + sx * w / 2; if (L0 < 24) dx = (24 - L0) / sx; else if (R0 > W - 24) dx = (W - 24 - R0) / sx;
    c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.beginPath(); c.roundRect(dx - w / 2, -hh - (hh - 44), w, hh * 2, 36); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18, 42); c.lineTo(10, 42); c.lineTo(-24, 78); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#1a1a1a'; ls.forEach((t, i) => c.fillText(t, dx, 3 + (i - (ls.length - 1) / 2) * 50 - (hh - 44))); }
  else if (b.kind === 'q') { c.font = `700 120px ${FONT}`; c.lineWidth = 18; c.strokeStyle = '#0e1226'; c.strokeText(b.text || '?', 0, 0); c.fillStyle = '#ffd23f'; c.fillText(b.text || '?', 0, 0); }
  else if (b.kind === 'heart') { c.fillStyle = '#ff3a5a'; c.strokeStyle = '#4a0010'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.stroke(); }
  else if (b.kind === 'x') { c.strokeStyle = '#d8203a'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-90, -90); c.lineTo(90, 90); c.moveTo(90, -90); c.lineTo(-90, 90); c.stroke(); }
  c.restore(); }
const KEY = /^(Welt|Menschen|Tieren|Tiere|hassen|Regel|nie|Biber|Brücken|Bären|Honigkuchen|Schafe|Pullover|Stadt|zertrampelt|Krieg|Schwertkämpfer|Mauer|Zwei|Schwerter|Duell|Haar|fünfzigtausend|Euro|Schüler|Jonas|Traum|Nacht|Idiot|Familie|Steinbruch|Löwin|Freundin|Katze|gerizzt|Zara|Schwanz|nicht|spät|weinte|Knacken|Hälfte|Gott|gefressen|brüllen|Hinterhalt|Wölfe|Adler|Schlangen|Nashörner|dreißig|Wolf|Augen|Kopf|pariere|Gift|Rücken|Traktor|Panzer|schneller|Beute|Kran|Bitte|Krallen|hasse|Hölle|Fell|drei|Junge|Babys|Hunger|verbrennen|neuen)$/i;
const CAPS = WORDS.map(w => { const t = w[2].replace(/[„“"”.,:…–?!]/g, '').replace(/^-|-$/g, '').trim(); return { t: w[0], txt: t, key: KEY.test(t) }; }).filter(w => w.txt);
function caption(T) { let cur = null; for (const w of CAPS) { if (w.t <= T) cur = w; else break; } if (!cur) return;
  const f = (T - cur.t) * FPS, s = f < 1 ? .2 : f < 2 ? 1.12 : 1, size = H * .046 * (cur.key ? 1.35 : 1), c = octx;
  c.save(); c.translate(W / 2, H * .74); c.scale(s, s); c.font = `400 ${size}px Sub`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const tw = c.measureText(cur.txt).width; if (tw > W * .9) { const k = W * .9 / tw; c.scale(k, k); }
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.lineWidth = size * .24; c.strokeStyle = '#000'; c.strokeText(cur.txt, 0, 0); c.shadowColor = 'transparent'; c.fillStyle = '#E2FD07'; c.fillText(cur.txt, 0, 0); c.restore(); }

// ---------- planos ----------
const POST = []; const S = []; const shot = (t0, tr, zoom, fn, sfx = []) => S.push({ t0, tr, zoom, fn, sfx });
let DARK = 0, TINT = null, SHAKE = 0, BW = 0, BLOOMMAX = .3; const FX2D = [];
// ---------- ayudas de esta pieza (tiere) ----------
const stadt_ = (env) => { day(env); use('D'); };
const lager_ = () => { day('farm_field'); use('MA'); };
const nachtLager_ = () => { mond(6); use('MA'); };
const bruch_ = (f = 5) => { mond(f); use('SB'); };
const wald_ = () => { mond(5); use('WA'); };
const brueck_ = () => { day('farm_field'); use('BR'); };
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
const at = (L, t) => L.lt >= t;
const kk = (L, a, b) => clamp((L.lt - a) / (b - a));
const act = (c, L, keys, o = {}) => actuar(c, L.lt, keys, { T: L.T, ...o });
function corre(c, L, x, z, ry, v = 9, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 13 + i)) * .3 * (c.spec.scale || 1), z + Math.cos(ry) * d, ry); act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile' }); return c; }
function anda(c, L, x, z, ry, v = 2.4, i = 0, o = {}) { const d = v * L.lt; put(c, x + Math.sin(ry) * d, Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); act(c, L, [[0, walkP(L.T, i)]]); cara(c, L.T, { expr: o.expr || 'neutral', mouth: o.mouth }); return c; }
const tag = (c, txt, k, dy = 2.6) => badge3('tag', txt, hp(c).add(V(0, dy * (c.spec.scale || 1), 0)), k);
function rayos(L, k = 1) { FX2D.push(c => { const r = RNG(Math.floor(L.T * 15)); c.save(); c.translate(W / 2, H * .42); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2 + r() * .05, r0 = 320 + r() * 200, r1 = r0 + 240 + r() * 460; c.strokeStyle = `rgba(255,255,255,${(.2 + r() * .3) * k})`; c.lineWidth = 4 + r() * 8; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); } c.restore(); }); }
const CROSS = { aLx: .75, aLz: -.8, aRx: .75, aRz: -.8, aLe: 1.6, aRe: 1.6, headX: -.08, lean: -.04 };
function anillo(p, k, r = 120) { FX2D.push(c => { const [x, y, z] = proj(p); if (z >= 1) return; c.save(); c.strokeStyle = '#ff2a3a'; c.lineWidth = 14; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 10; c.beginPath(); c.arc(x, y, r * U, -PI / 2, -PI / 2 + PI * 2 * clamp(k)); c.stroke(); c.restore(); }); }
// coordenadas del mundo de cada escenario
const MW = (x, z) => [MAX + x, z], SBW = (x, z) => [SBX + x, z];
// espadas en las manos: modo 'up' (en guardia, hojas hacia delante y arriba), 'down' (bajadas), 'back' (envainadas: no se ven)
function espadas(c, m = 'up', n = 2) { if (m === 'back') return; const r = m === 'up' ? [-PI / 2 + .35, 0, 0] : m === 'low' ? [-PI / 2 - .5, 0, 0] : [0, 0, 0];
  attach(SW[0], c.aR.hand, [0, -.5, .15], r, 1); if (n > 1) attach(SW[1], c.aL.hand, [0, -.5, .15], r, 1); }
const jonasSchwert = (c, m = 'up') => attach(SW[2], c.aR.hand, [0, -.5, .15], m === 'up' ? [-PI / 2 + .35, 0, 0] : [0, 0, 0], 1);
// pose de guardia con dos espadas (fase para respirar)
const GUARD = T => ({ aRx: 1.3, aRz: -.15, aRe: .7, aLx: 1.0, aLz: .25, aLe: 1.2, lLx: .35, lRx: -.3, lLk: .3, lRk: .2, crouch: .12 + Math.sin(T * 2) * .02, lean: .08 });
// tajo con dos brazos: fase 0..1 (arriba → abajo cruzando)
const CUT = k => ({ aRx: lerp(2.9, .6, k), aRz: lerp(.3, -.5, k), aRe: .2, aLx: lerp(2.6, .9, k), aLz: lerp(-.2, .6, k), aLe: .3, twist: lerp(-.4, .5, k), lean: lerp(-.1, .3, k), lLx: .5, lRx: -.4, lLk: .4, crouch: lerp(0, .25, k) });
// mandíbula del lobo al hablar, ojos que brillan, cola
const knurr = (c, L, a, b) => { const m = kitLips(L.T, spoken(a, b)); if (c.jaw) c.jaw(m === 'talk_wide' ? 1 : m === 'talk' ? .6 : m === 'o' ? .4 : .05); };
const glow = (c, on = true) => { if (c.props.glow) c.props.glow.visible = on; };
const zunge = (c, L) => { if (c.props.tongue) c.props.tongue.scale.z = Math.max(0, Math.sin(L.T * 9 + c.seed)) * 1.2; };
// animales amenazando (encorvados, garras delante)
const PROWL = (T, i = 0) => ({ crouch: .3, lean: .35, aLx: 1.3 + Math.sin(T * 3 + i) * .2, aRx: 1.3 - Math.sin(T * 3 + i) * .2, aLz: .3, aRz: .3, aLe: .6, aRe: .6, headX: -.25, lLx: .4, lRx: -.2, lLk: .5, lRk: .3 });
function bestie(c, L, x, z, ry, i = 0, o = {}) { put(c, x, 0, z, ry); act(c, L, [[0, o.pose ? o.pose(L.T, i) : PROWL(L.T, i)]]); cara(c, L.T, { expr: o.expr ?? 'angry', mouth: o.mouth ?? (Math.sin(L.T * 4 + i) > 0 ? 'grimace' : 'o') }); if (o.glow !== false && MODE === 'night') glow(c); zunge(c, L); return c; }
// cachorros: respiran, mueven la cola y la cabeza
function junge(L, cx, y, cz, ry = 0, o = {}) { CUBS.forEach((c, i) => { const a = ry + (i - 1) * .5; show(c, cx + Math.sin(a) * (o.r ?? 1.6) + (i - 1) * 1.4, y, cz + Math.cos(a) * .3 + (i === 1 ? .6 : 0), ry + (i - 1) * .3, o.s ?? 1); c.scale.y *= 1 + Math.sin(L.T * 3 + i) * .03;
  c.userData.head.rotation.set(Math.sin(L.T * 1.5 + i) * .1 - (o.up ?? 0), Math.sin(L.T * .8 + i * 2) * .3, Math.sin(L.T * 1.2 + i) * .12); c.userData.tail.rotation.z = Math.sin(L.T * 5 + i) * .6; }); }
// soldados del campamento (extras humanos con espada)
function soldat(c, L, x, z, ry, i = 0, m = 'train') { put(c, x, 0, z, ry); if (m === 'train') { const k = (L.T * 1.3 + i * .37) % 1; act(c, L, [[0, k < .5 ? { aRx: lerp(2.6, .7, k * 2), aRe: .3, lean: .15, lLx: .3, lRx: -.3 } : { aRx: lerp(.7, 2.6, (k - .5) * 2), aRe: .3, lLx: .3, lRx: -.3 }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); }
  else crowdGuy(c, x, z, L, i, { mode: m, ry }); return c; }
const tailAll = T => { for (const c of POOL) if (c.root.visible && c.tailT && !c._tail) c.tailT(T, 1); };
// ---------- a: gancho, la regla, antes (Biber, Bären, Schafe), la expulsión, la guerra (0 – 36,30 s) ----------
const recuerdo = () => { gold(); grade.uniforms.sepia.value = .22; grade.uniforms.vig.value = .44; };
// 1 «In dieser Welt»: GANCHO. La calle: humanos a la izquierda, animales a la derecha, frente a frente; golpe de zoom
shot(0, 'Z', 'hook', L => { stadt_(); [[-3, -1.8, 0], [-5, -3.8, 3], [-1.4, -4.6, 5]].forEach(([x, z, i]) => { const c = put(EX[i], x, 0, z, PI / 2 + .5); act(c, L, [[0, i % 2 ? 'recoil' : 'fists']]); cara(c, L.T, { expr: i % 2 ? 'shock' : 'angry', mouth: i % 2 ? 'o' : 'grimace' }); });
  bestie(boss, L, 2.4, .4, -PI / 2 - .5, 0); bestie(WOLF[0], L, 4.4, -2.6, -PI / 2 - .4, 1); bestie(RHINO[0], L, 7, -5.5, -PI / 2 - .3, 2); bestie(ADLER[0], L, 5.2, 2.6, -PI / 2 - .5, 3);
  badge('cyan', 'MENSCHEN', W * .28, H * .2, (L.lt - .05) / .3, 1, .55); badge('red', 'TIERE', W * .72, H * .2, (L.lt - .3) / .3, 1, .55); const e = easeOut(L.k); const pb = 10 * (1 - easeOut(clamp(L.lt / .25))); cam([lerp(-12, -10.5, e) - pb * .95, lerp(6, 5.4, e), lerp(4.4, 4, e) + pb * .28], [2.4, 4.2, .4], 54); },
  [[0, 'impact', .8], [.1, 'growl', .6], [.4, 'gasp', .5]]);
// 2 «leben Menschen»: la gente de la ciudad pasea (madre con niño, señor con periódico) — cámara lateral que viaja
shot(.88, 'W', null, L => { stadt_(); anda(EX[0], L, -16, 1.5, PI / 2, 2.6, 0, { mouth: 'smile', expr: 'happy' }); anda(KIDS[0], L, -18.5, 2.6, PI / 2, 2.6, 2, { expr: 'happy', mouth: 'open_smile' }); anda(EX[3], L, -12, -1.4, PI / 2, 2.2, 4);
  anda(EX[5], L, -21, -.6, PI / 2, 2.4, 6, { expr: 'happy', mouth: 'smile' }); const px = -16 + L.lt * 2.5; cam([px + 3, 4.6, 7], [px + 1, 3.4, 0], 54); },
  [[0, 'pasos', .6], [.3, 'gente', .5]]);
// 3 «mit Tieren.»: los animales cruzan hacia la cámara: lobo, águila, serpiente, rinoceronte
shot(1.76, 'S', null, L => { stadt_(); anda(WOLF[1], L, 22, -1.5, -PI / 2 - .1, 2.6, 0, { expr: 'sus' }); anda(ADLER[1], L, 26, 2, -PI / 2, 2.4, 2, { expr: 'smug' }); anda(SNAKE[1], L, 19, 3.2, -PI / 2 + .15, 2.4, 4, { expr: 'sus' }); anda(RHINO[1], L, 30, -3, -PI / 2, 2.2, 6, { expr: 'angry' });
  for (const c of [WOLF[1], ADLER[1], SNAKE[1]]) zunge(c, L); const e = easeInOut(L.k); cam([lerp(6, 8, e), 4.4, lerp(7, 5, e)], [22, 4, 0], 46); },
  [[0, 'pasos', .7], [.3, 'growl', .5]]);
// 4 «Diese Tiere sind so groß wie wir»: un hombre y un lobo espalda con espalda, la marca de altura igual
shot(2.64, 'C', 'punch', L => { stadt_(); const h = put(EX[1], -1.6, 0, 1, 0); act(h, L, [[0, { headY: .3, aLx: .1 }]]); cara(h, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(h, L.T);
  const w = put(WOLF[2], 1.6, 0, 1, 0); act(w, L, [[0, { headY: -.3, aRx: .2 }]]); cara(w, L.T, { expr: 'smug', mouth: 'grimace' });
  FX2D.push(c => { const y = proj(V(0, 5.6, 1))[1]; c.save(); c.strokeStyle = '#ff3a4a'; c.lineWidth = 9; c.setLineDash([26, 16]); c.beginPath(); c.moveTo(W * .1, y); c.lineTo(W * .9, y); c.stroke(); c.restore(); });
  NB('GLEICH GROSS', L, .25, 'gold', .2, .85); const e = easeOut(L.k); cam([0, 3.4, lerp(16, 13.5, e)], [0, 3, 1], 46); },
  [[.05, 'tape', .7], [.3, 'pop', .6]]);
// 5 «so schlau wie wir»: el águila con gafas lee un libro gordo en un banco y pasa la página
shot(4.55, 'R', null, L => { stadt_(); const a = sit(ADLER[2], -6, 1.3, 12.5, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .3 }); cara(a, L.T, { expr: 'smug', mouth: 'flat' });
  const b = attach(BUCH, a.aR.hand, [.5, -.7, .5], [-.4, 0, 0], 1.1); BUCH.userData.page.rotation.y = -kk(L, .3, .7) * PI;
  NB('SCHLAU', L, .2, 'cyan', .2, .9); const e = easeInOut(L.k); cam([-6 + lerp(-2, 1, e), 4.8, 12.5 - 11], [-6, 3.6, 12.5], 46); },
  [[.3, 'pagina', .8]]);
// 6 «und das Schlimmste:»: zoom lento al gran lobo, que gira la cabeza hacia nosotros
shot(5.85, 'I', 'slow', L => { stadt_(); const b = put(boss, 4, 0, 2, -.6 + kk(L, 0, .6) * .6); act(b, L, [[0, { headY: lerp(-.6, 0, easeOut(kk(L, 0, .6))), aLx: .2, aRx: .2 }]]); cara(b, L.T, { expr: 'sus', mouth: 'flat' });
  crowdBox(L, -10, -2, 8, 10, 3, 9, { list: EX.slice(6), mode: 'look' }); onFace(b, lerp(6, 3.6, easeIn(L.k)), 0, 0, 40); },
  [[.1, 'growl', .7]]);
// 7 «Sie hassen uns.»: los lobos gruñen y una familia retrocede; tinte rojo
shot(6.86, 'C', 'punch', L => { stadt_(); const k = easeOut(kk(L, 0, .4)); bestie(boss, L, 2, -1, PI / 2 - .3, 0, { mouth: 'grimace' }); boss.jaw(.9 * k);
  bestie(WOLF[0], L, 0, 2.8, PI / 2 - .5, 1); bestie(WOLF[3], L, -.5, -4, PI / 2, 2); const m = put(EX[2], 9 + k * 1.2, 0, 0, -PI / 2); act(m, L, [[0, 'recoil']]); cara(m, L.T, { expr: 'shock', mouth: 'o' }); const kd = put(KIDS[1], 10.4 + k * 1.2, 0, 2, -PI / 2); act(kd, L, [[0, 'cower']]); cara(kd, L.T, { expr: 'shock', mouth: 'grimace' });
  TINT = `rgba(180,0,20,${.18 * k})`; NB('HASS', L, .15, 'red', .2, 1.1); cam([lerp(8.6, 8, k), 5.6, 9], [3, 3.8, -.5], 54); },
  [[0, 'growl', 1], [.2, 'gasp', .6]]);
// 8 «Und jeder Mensch kennt die eine Regel,»: una madre le enseña a su hijo el cartel de la plaza (REGEL NR. 1)
shot(7.92, 'W', null, L => { stadt_(); show(TAFEL, -2, 0, 9.6, PI); const m = put(EX[4], .6, 0, 7, PI - .4); act(m, L, [[0, { aLx: 1.6, aLz: -.1, aLe: .1, headY: .35 }]]); talk(m, L.T, 7.92, 9.74, 'neutral');
  const k_ = put(KIDS[2], 2.2, 0, 6.6, PI - .6); act(k_, L, [[0, { headX: -.25, headY: .4 }]]); cara(k_, L.T, { expr: 'worried', mouth: 'o' });
  const e = easeInOut(L.k); cam([lerp(3, 1, e), 4.6, lerp(-6, -5, e)], [-.4, 4.2, 8.4], 52); },
  [[.1, 'pasos', .4], [.3, 'papel_arruga', .4]]);
// 9 «die man niemals brechen darf:»: el cartel de cerca: una mano lo clava (martillazos)
shot(9.74, 'F', null, L => { stadt_(); show(TAFEL, -2, 0, 9.6, PI); const h = put(EX[7], -4.6, 0, 8, PI - .5); const k = (L.lt * 3.2) % 1; act(h, L, [[0, { aRx: lerp(2.6, 1.6, k < .3 ? k / .3 : 1), aRe: .3, lean: .05 }]]); cara(h, L.T, { expr: 'determined', mouth: 'flat' });
  attach(HAMMER, h.aR.hand, [0, -.6, .2], [-PI / 2, 0, 0], 1); NB('NIEMALS', L, .3, 'red', .2, .9); const e = easeOut(L.k); cam([-2 + lerp(.6, 0, e), 6.4, 9.6 - lerp(13, 11.5, e)], [-2, 6, 9.6], 46); },
  [[.05, 'martillo', .8], [.36, 'martillo', .8], [.68, 'martillo', .8]]);
// 10 «Geh nie in die Nähe eines Tiers.»: zoom lento: un niño se acerca a un lobo dormido… y su madre tira de él
shot(11.41, 'I', 'slow', L => { stadt_(); const w = put(WOLF[4], 2.4, 0, -1.4, -PI / 2 + .5); act(w, L, [[0, { lean: .1, headX: .3, aLx: .2, aRx: .2 }]]); cara(w, L.T, { eyes: at(L, .6) ? 'angry' : 'closed', mouth: 'flat' });
  const k = easeOut(kk(L, .55, .85)); const kd = put(KIDS[3], lerp(-1.2, -1.2, k) + (1 - k) * L.k * 1.6 - k * 2.4, 0, .4, PI / 2 - k * PI); act(kd, L, [[0, walkP(L.T, 1)], [.55, { aRx: 2.2, aRz: .1, lean: -.2 }]]); cara(kd, L.T, { expr: at(L, .6) ? 'shock' : 'happy', mouth: at(L, .6) ? 'o' : 'smile' });
  const m = put(EX[4], -5 - k * 2, 0, .8, PI / 2); act(m, L, [[0, { aRx: 1.6 + k * .3 }]]); cara(m, L.T, { expr: 'shock', mouth: 'o' });
  NB('NIE!', L, .6, 'red', .2, 1.2); const e = easeIn(L.k); cam([-.6, 4.4, lerp(7, 6, e)], [-.6, 3.2, 0], 58); },
  [[.2, 'pasos', .4], [.6, 'growl', .8], [.65, 'tela', .6]]);
// 11 «Denn früher»: RECUERDO dorado: la plaza llena; un oso le da un pastel de miel a una niña
shot(13.39, 'P', null, L => { recuerdo(); use('D'); show(HSTAND, 0, 0, 9.4, PI); const b = put(BAER[0], 0, 0, 11.6, PI); act(b, L, [[0, { aRx: 1.4, aRe: .3, aLx: .3 }]]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); attach(HK[0], b.aR.hand, [0, -.8, .5], [0, 0, 0], 1);
  const g = put(KIDS[0], 3, -40, 8.4, -PI / 2 - .5); act(g, L, [[0, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5 }]]); cara(g, L.T, { expr: 'joy', mouth: 'open_smile' });
  crowdBox(L, 6, 14, 3, 7, 5, 13, { list: [EX[8], SCHAF[1], EX[9], BIBER[1], EX[10]], mode: 'talk' }); const e = easeInOut(L.k); cam([lerp(-3, .5, e), 5.4, .5], [0, 4.6, 10], 48); },
  [[0, 'pajaros', .6], [.2, 'risa', .5]]);
// 12 «lebten Menschen und Tiere friedlich zusammen.»: humanos y animales bailan en corro en la plaza (corazones)
shot(14.40, 'R', null, L => { recuerdo(); use('D'); const ring = [EX[11], SCHAF[0], EX[12], BAER[1], KIDS[1], BIBER[0], EX[13], SCHAF[2]];
  ring.forEach((c, i) => { const a = i / ring.length * PI * 2 + L.lt * .9, r = 4.6; put(c, -30 + Math.cos(a) * r, Math.abs(Math.sin(L.T * 7 + i)) * .3, Math.sin(a) * r, a + PI); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: 1.1, aRz: 1.1, aLe: .2, aRe: .2, lLx: Math.max(0, Math.sin(L.T * 7 + i)) * .6 }]]); laughF(c, L.T + i); });
  for (let i = 0; i < 3; i++) badge3('heart', '', V(-30 + Math.sin(i * 2.1) * 3, 8 + ((L.lt * .9 + i / 3) % 1) * 4, Math.cos(i * 2.1) * 3), 1, .35); NB('FRIEDLICH', L, .1, 'gold', .2, .85);
  const e = easeInOut(L.k); cam([lerp(-54, -51, e), 12, lerp(3, 1.5, e)], [-30, 2.6, 0], 52); },
  [[0, 'risa', .6], [.2, 'aplauso', .5], [.5, 'pajaros', .4]]);
// 13 «Biber bauten unsere Brücken,»: el puente: dos castores llevan un tronco al hombro por el andamio
shot(16.46, 'W', null, L => { recuerdo(); use('BR'); const x0 = BRX + 9 + L.lt * 2.2; const b1 = put(BIBER[0], x0, 5.8, -1, PI / 2), b2 = put(BIBER[1], x0 - 4, 5.8, -1, PI / 2);
  for (const [b, i] of [[b1, 0], [b2, 2]]) { act(b, L, [[0, { ...walkP(L.T, i), aLx: 2.8, aRx: 2.8, aLe: .3, aRe: .3 }]]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); }
  show(LOG[0], x0 - 2, 5.8 + 6.1, -1, 0); const e = easeInOut(L.k); cam([BRX + lerp(5, 8, e), 9, 19], [x0 - 2, 8, -1], 50); },
  [[0, 'obra', .6], [.2, 'pasos_madera', .6]]);
// 14 «Brücken,»: un castor encaja la última piedra del arco con un golpe de mazo
shot(17.36, 'C', 'punch', L => { recuerdo(); use('BR'); const b = put(BIBER[2], BRX + 11, 3.05, 3.6, -PI / 2 + .3); const k = clamp(L.lt / .3); act(b, L, [[0, { aRx: lerp(2.8, 1.2, k), aLx: lerp(2.6, 1.2, k), aRe: .2, aLe: .2, lean: .15 * k }]]); cara(b, L.T, { expr: 'determined', mouth: 'grin' }); attach(HAMMER, b.aR.hand, [0, -.6, .2], [-PI / 2, 0, 0], 1.3);
  if (at(L, .3)) dust(V(BRX + 9.4, 3, 3.6), L.t0 + .3, L.T, 10, .5); NB('BRÜCKEN', L, .15, 'gold', .2, .85); cam([BRX + 5, 7, 16], [BRX + 10, 5, 3], 46); },
  [[.3, 'martillo', 1], [.35, 'piedra', .6]]);
// 15 «Bären backten Honigkuchen»: el oso panadero saca una bandeja de pasteles de miel; letrero BÄCKEREI
shot(18.06, 'S', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const b = put(BAER[0], -32, 0, -9.4 + kk(L, 0, .5) * .4, 0);
  act(b, L, [[0, { aLx: 1.5, aRx: 1.5, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2 }]]); cara(b, L.T, { expr: 'joy', mouth: 'open_smile' }); attach(HK[1], b.aR.hand, [-.3, -.9, .6], [0, 0, 0], .7); attach(HK[2], b.aL.hand, [.3, -.9, .6], [0, 0, 0], .7);
  NB('HONIGKUCHEN', L, .3, 'gold', .2, .75); const e = easeOut(L.k); cam([-32 + lerp(3, 1, e), 6.4, lerp(6.5, 5, e)], [-32, 5, -8], 50); },
  [[0, 'campana', .5], [.2, 'platos', .6]]);
// 16 «in der Bäckerei,»: un niño muerde el pastel y sonríe con la boca llena; migas
shot(19.26, 'C', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const k_ = put(KIDS[0], -31, 0, -2.2, .3); act(k_, L, [[0, { aRx: 2.0, aRe: 1.6, aRz: -.3, headX: .1 }]]); attach(HK[0], k_.aR.hand, [0, -.7, .5], [0, 0, 0], .9);
  cara(k_, L.T, { eyes: 'happy', mouth: Math.sin(L.T * 14) > 0 ? 'grin' : 'o' }); const b = put(BAER[1], -33.4, 0, -9.4, .2); act(b, L, [[0, 'wave']]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); onFace(k_, 4.6, -.2, 0, 44); },
  [[.1, 'comer', .8]]);
// 17 «und Schafe strickten jeden Pullover,»: la Strickstube: tres ovejas tejen a toda prisa
shot(19.92, 'R', null, L => { recuerdo(); use('D'); show(SCHILD.strick, 32, 7.8, -9.2, 0); SCHAF.forEach((s, i) => { const c = sit(s, 28.5 + i * 3.5, 1.4, -6.6, 0, L, { aLx: 1.3, aRx: 1.3, aLe: 1.5 + Math.sin(L.T * 18 + i) * .3, aRe: 1.5 - Math.sin(L.T * 18 + i) * .3, aLz: -.3, aRz: -.3, headX: .25 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); if (i < 2) attach(STRICK[i], c.aR.hand, [-.6, -.8, .6], [0, 0, 0], .9); });
  for (const i of [0, 1, 2]) show(STUHL[i], 28.5 + i * 3.5, 0, -6.6 - .6, 0); NB('PULLOVER', L, .3, 'gold', .2, .8); const e = easeInOut(L.k); cam([lerp(29, 35, e), 6, 6.5], [32, 4.4, -6.4], 54); },
  [[0, 'tela', .6], [.1, 'lapiz', .4], [.5, 'tela', .5]]);
// 18 «den wir trugen.»: una niña se prueba el jersey de rayas y da una vuelta; la oveja aplaude
shot(21.42, 'Z', null, L => { recuerdo(); use('D'); const g = put(KIDS[1], 31, 0, -2.4, PI + L.lt * 3.5); act(g, L, [[0, { aLx: .5, aRx: .5, aLz: .9, aRz: .9 }]]); laughF(g, L.T); show(PULLI, 0, 0, 0); attach(PULLI, g.spine, [0, 1.02, 0], [0, 0, 0], 1.04);
  const s = put(SCHAF[0], 34, 0, -4.4, -.8); crowdGuy(s, 34, -4.4, L, 1, { mode: 'clap', ry: -.8 }); const e = easeOut(L.k); cam([31 + lerp(-1, 1, e), 4, 6], [32, 3.4, -3], 46); },
  [[0, 'tela', .7], [.3, 'aplauso', .6]]);
// 19 «Aber eines Tages»: se nubla; el gran lobo sube al pozo de la plaza; los animales le miran (zoom lento)
shot(22.76, 'I', 'slow', L => { stadt_(); setSky('storm', 1.6); hemi.intensity = .5; show(KISTE, 2, 0, 15.4 - 9, 0); const b = put(boss, 2, 2.4, 15.4 - 9, PI / 2); act(b, L, [[0, { aRx: 2.4, aRz: .3, aLx: .4, headX: -.1 }]]); talk(b, L.T, 22.76, 23.6, 'angry'); knurr(b, L, 22.76, 23.6);
  [WOLF[0], ADLER[1], SNAKE[2], BAER[0], SCHAF[1]].forEach((c, i) => { const a = -1.1 + i * .55; put(c, 7 + i * 1.8, 0, 1.6 - (i % 2) * 2, -PI / 2 + .4); act(c, L, [[0, { headX: -.15 }]]); cara(c, L.T, { expr: 'sus' }); });
  const e = easeIn(L.k); cam([lerp(21, 13, e), lerp(8.5, 7.8, e), lerp(7.8, 7.2, e)], [2, 6.6, 5.4], lerp(50, 44, e)); },
  [[0, 'trueno', .7], [.2, 'viento', .5]]);
// 20 «beschlossen die Tiere,»: votación: todos los animales levantan la pata; un mazo golpea
shot(23.60, 'F', null, L => { stadt_(); setSky('storm', 1.6); hemi.intensity = .5; const L_ = [WOLF[1], BAER[1], ADLER[0], SCHAF[2], BIBER[2], SNAKE[3], WOLF[2]];
  L_.forEach((c, i) => { const x = -6 + i * 2, k = easeOut(kk(L, .05 + i * .05, .3 + i * .05)); put(c, x, 0, -4 + (i % 2) * 2.4, 0); act(c, L, [[0, { aRx: lerp(.1, 2.9, k), aRz: .25, headX: -.1 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  NB('JA!', L, .4, 'red', .2, 1); const e = easeOut(L.k); cam([lerp(-2, 1, e), 6, 7], [0, 4.6, -1.5], 60); },
  [[.1, 'tela', .5], [.45, 'gong', .7]]);
// 21 «dass sie zu gut für uns Menschen sind.»: el águila le quita el jersey a un hombre y la oveja le cierra la puerta en la cara
shot(24.86, 'W', null, L => { stadt_(); const a = put(ADLER[3], 2.2, 0, 2, -PI / 2 + .5); act(a, L, [[0, { headX: -.35, aRx: 1.5, aRe: .4 }]]); cara(a, L.T, { expr: 'smug', mouth: 'flat' });
  const m = put(EX[6], -2.2, 0, 2, PI / 2 - .5); act(m, L, [[0, 'shrug']]); cara(m, L.T, { expr: 'shock', mouth: 'o' }); const k = kk(L, .1, .5); show(PULLI, lerp(-1.6, 1.4, k), 4.4 + Math.sin(k * PI) * .8, 2.6, 0, 1);
  NB('ZU GUT FÜR UNS', L, .3, 'red', .2, .8); const e = easeInOut(L.k); cam([0, 5, 7 + lerp(5, 4, e)], [0, 4.2, 2], 50); },
  [[.1, 'tela', .8], [.4, 'risa', .4]]);
// 22 «Deshalb jagten sie»: los lobos persiguen a la gente calle abajo (la cámara corre con ellos)
shot(26.46, 'S', null, L => { stadt_(); [EX[0], EX[2], KIDS[2], EX[5], EX[9]].forEach((c, i) => corre(c, L, -6 + i * 2.2 - (i % 2) * 1.5, -3 + i * 1.5, PI / 2, 10, i, { expr: 'shock', mouth: 'o' }));
  [boss, WOLF[0], WOLF[3]].forEach((c, i) => { corre(c, L, -16 - i * 2, -2 + i * 2.6, PI / 2, 10.4, i + 7, { expr: 'angry', mouth: 'grimace' }); c.jaw && c.jaw(.8); }); const px = L.lt * 10; cam([px - 26, 5, 9], [px - 6, 3.4, 0], 54); },
  [[0, 'correr', .8], [.1, 'grito', .5], [.3, 'growl', .6]]);
// 23 «jeden Menschen aus der Stadt.»: vista alta: una riada de gente sale del pueblo por la carretera, los animales detrás
shot(27.33, 'Z', null, L => { stadt_(); [EX[1], EX[3], EX[4], EX[6], EX[7], EX[8], EX[10], EX[11], KIDS[0], KIDS[3], EX[12], EX[13]].forEach((c, i) => corre(c, L, 10 + (i % 6) * 3.5 + L.lt * 0, -3.5 + Math.floor(i / 6) * 3.5 + (i % 2), PI / 2, 9, i, { expr: 'shock', mouth: 'o' }));
  [RHINO[0], WOLF[1], WOLF[2], ADLER[1]].forEach((c, i) => corre(c, L, -2 - i * 2.5, -3 + i * 2, PI / 2, 9, i + 20, { expr: 'angry', mouth: 'grimace' }));
  NB('RAUS!', L, .2, 'red', .2, 1); const px = 14 + L.lt * 9; cam([px - 26, 13, 3], [px + 6, 1, 0], 52); },
  [[0, 'correr', .8], [.2, 'gente', .6]]);
// 24 «Wer nicht gehen wollte,»: un señor terco sentado en su banco, brazos cruzados; detrás se acerca el rinoceronte
shot(28.92, 'R', null, L => { stadt_(); const m = sit(EX[14], -6, 1.3, 12.5, PI, L, CROSS); cara(m, L.T, { expr: 'angry', mouth: 'flat' }); const r = put(RHINO[1], -6 + 9 - L.lt * 3, 0, 7, -PI / 2); act(r, L, [[0, walkP(L.T, 1)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' });
  NB('NEIN!', L, .3, 'num', .18, .7); const e = easeInOut(L.k); cam([-6 + lerp(-4, -2, e), 5.4, 2], [-4, 3, 10.5], 54); },
  [[0, 'pasos', .7], [.4, 'growl', .4]]);
// 25 «wurde sofort zertrampelt.»: ¡PLAF! el rinoceronte pasa por encima: polvo y el señor aplanado como un cromo
shot(30.08, 'C', 'punch', L => { stadt_(); const k = kk(L, 0, .25); const r = put(RHINO[1], lerp(-1, -9, kk(L, 0, .6)), lerp(0, 1.4, Math.sin(k * PI)), 9.8, -PI / 2); act(r, L, [[0, runP(L.T, 2)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' });
  const m = put(EX[14], -6, 0, 10.4, PI); m.root.scale.set(1.1, at(L, .25) ? .12 : 1, 1.1); act(m, L, [[0, { aLz: 1.4, aRz: 1.4, lLx: .1 }]]); cara(m, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); m.root.rotation.x = at(L, .25) ? -PI / 2 + .05 : 0; m.root.position.y = .1;
  dust(V(-6, 0, 10.4), L.t0 + .25, L.T, 16, .9); NB('PLATT', L, .3, 'big', .2, 1.1); cam([-2.5, 4.6, 5], [-6, 1.4, 10.4], 50); },
  [[.22, 'golpe_seco', 1], [.25, 'cae_objeto', .8], [.4, 'dust', .5]]);
// 26 «Also zogen wir in den Krieg,»: la muralla: los soldados desfilan con espadas y estandartes
shot(31.51, 'W', null, L => { lager_(); const [x, z] = MW(0, 0); [EX[0], EX[1], EX[3], EX[5], EX[7], EX[8], EX[10], EX[12]].forEach((c, i) => { const cx = x - 14 + (i % 4) * 3.4 + L.lt * 2.4, cz = z + 4 + Math.floor(i / 4) * 3.4; put(c, cx, Math.abs(Math.sin(L.T * 9 + i)) * .1, cz, PI / 2); act(c, L, [[0, { ...walkP(L.T, i), aRx: 1.0, aRe: .9 }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .9, 0, 0], .9); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  NB('KRIEG', L, .3, 'red', .18, 1); const e = easeInOut(L.k); cam([x + lerp(-4, 2, e), 6, z + 30], [x - 4, 4.4, z + 5], 50); },
  [[0, 'marcha', .8], [.1, 'tambor', .6]]);
// 27 «mit der Hoffnung,»: encima de la muralla al atardecer, un soldado mira la ciudad lejana
shot(33.13, 'P', null, L => { lager_(); gold(); use('MA'); const [x, z] = MW(-8, -24); const c = put(EX[2], x, MA.WH + .25, z + 1, PI); act(c, L, [[0, { headX: -.1, aLx: .2 }]]); cara(c, L.T, { expr: 'sad', mouth: 'flat' });
  const e = easeInOut(L.k); cam([x + lerp(4, 2.6, e), MA.WH + 4.4, z - lerp(7, 5.5, e)], [x, MA.WH + 3.4, z + 1], 46); },
  [[0, 'viento', .6]]);
// 28 «uns unsere Stadt eines Tages zurückzuholen.»: zoom lento: los soldados levantan las espadas al cielo
shot(34.29, 'I', 'slow', L => { lager_(); gold(); use('MA'); const [x, z] = MW(0, 8); [EX[0], EX[3], EX[5], EX[8], EX[11]].forEach((c, i) => { put(c, x - 6 + i * 3, 0, z + (i % 2) * 1.6, PI); const k = easeOut(kk(L, .1 + i * .05, .5)); act(c, L, [[0, { aRx: lerp(.3, 3.0, k), aRz: .2, headX: -.25 * k }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .3, 0, 0], .9); cara(c, L.T, { expr: k > .5 ? 'determined' : 'neutral', mouth: k > .5 ? 'o' : 'flat' }); });
  NB('UNSERE STADT', L, .4, 'gold', .2, .85); const e = easeIn(L.k); cam([x, lerp(4, 6, e), z - lerp(16, 11, e)], [x, 5, z], 50); },
  [[.15, 'espada', .8], [.3, 'grito', .5]]);


// ---------- transiciones, sonidos, render ----------
S.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR;
const TRW = { W: 4, Z: 4, F: 3, S: 4, R: 5, I: 6, C: 4, B: 8, P: 5, G: 5 };
const CUES = [];
const TRS = { W: ['whoosh_soft', 'swipe', 'whoosh_down'], Z: ['swoosh_up', 'zoom_in', 'whoosh_up'], F: ['flash', 'click_set', 'sparkle'], S: ['swipe', 'tape', 'whoosh_soft'], R: ['whirl', 'clock_spin', 'whoosh'], I: ['iris_pop', 'pop', 'pling'], C: ['thump', 'impact_soft', 'fist'], B: ['soft_air', 'soft_air', 'soft_air'], P: ['splash', 'water_whoosh', 'splash'], G: ['glitch', 'whoosh', 'glitch'] };
let lastTr = '';
S.forEach((s, i) => { for (const [lt, n, g] of s.sfx) CUES.push({ t: +(s.t0 + lt).toFixed(3), s: n, g: g ?? 1 });
  if (s.tr && i + 1 < S.length) { const L_ = TRS[s.tr]; let n = L_[i % L_.length]; if (n === lastTr) n = L_[(i + 1) % L_.length]; lastTr = n; CUES.push({ t: +(s.t1 - TRW[s.tr] / FPS * .5).toFixed(3), s: n, g: .8, tr: 1 }); }
  if (s.zoom === 'slow') { CUES.push({ t: s.t0 + .05, s: 'riser', g: .9, d: +(s.t1 - s.t0 - .05).toFixed(3) }); CUES.push({ t: s.t1 - .02, s: 'braam', g: 1 }); }
  if (s.zoom === 'punch') CUES.push({ t: s.t0, s: 'impact', g: .6 }); });
CUES.sort((a, b) => a.t - b.t);
const shotAt = T => { for (let i = 0; i < S.length; i++) if (T < S[i].t1) return i; return S.length - 1; };
let COVER = null;
function renderShot(i, T, tr, a) {
  const s = S[i], lt = T - s.t0, d = s.t1 - s.t0, L = { lt, k: clamp(lt / d), T, d, t0: s.t0, t1: s.t1 };
  hideAll(); BAD_.length = 0; resetBursts(scene); s.fn(L); while (POST.length) POST.shift()(); tailAll(T);
  NUBEN.group.position.set(CAMT.x, 190, CAMT.z); NUBEN.update(T);
  // de noche, las farolas más cercanas a lo que mira la cámara dan luz cálida de verdad (si el plano no ha puesto sus luces)
  if (MODE === 'night' && LP.every(l => !l.intensity)) { const lamps = [...(D.g.visible ? D.LAMPS : [])].filter(l => l.visible).map(l => [l, wpos(l.userData.lamp).distanceTo(CAMT)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    lamps.forEach(([l], k) => { const p = wpos(l.userData.lamp); lp(k, p.x, p.y - .6, p.z, k ? 10 : 16, 0xffb466, 26); }); }
  { const p = camera.position; let lim = null; const vis = k => SETS[k].visible;
    if (lim) { const q = p.clone(); p.x = clamp(p.x, lim[0], lim[1]); p.z = clamp(p.z, lim[2], lim[3]); p.y = Math.min(p.y, lim[4]); if (!q.equals(p)) camera.lookAt(CAMT); } }
  { const corte = i !== LASTI; LASTI = i; for (const c of MAIN) if (c.root.visible) suavizar(c, T, corte); }
  if (HQ) { renderer.toneMappingExposure *= +(QS.get('exp') ?? 1); grade.uniforms.sharp.value = +(QS.get('sharp') ?? .6); grade.uniforms.vig.value = Math.min(grade.uniforms.vig.value, .38); bloom.strength = Math.min(bloom.strength, BLOOMMAX); ao.enabled = QS.get('ao') !== '0'; }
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
  desenfoqueMov(camera, grade, T, { base: grade.uniforms.blurAmt.value });
  const _rest = quitarEstorbos(scene, camera, [CAMT, CAMT.clone().add(V(0, 2.5, 0)), CAMT.clone().add(V(0, -2, 0))], { margen: 1, filtro: o => !!o.userData.estorbo });
  const _rest2 = quitarDelante(); if (window.__HOOK) window.__HOOK(); composer.render(); _rest(); _rest2(); BLUR = 0; SHR = 70; SHC = null;
}
// postes, farolas y buzones entre la cámara y lo principal: fuera si caen en el encuadre central y por delante
let ESTORBOS = null; const _v = V(0, 0, 0), _f = V(0, 0, 0);
function quitarDelante() { scene.updateMatrixWorld(); if (!ESTORBOS) { ESTORBOS = []; scene.traverse(o => { if (o.isMesh && o.userData.estorbo) ESTORBOS.push(o); }); }
  const off = []; camera.getWorldDirection(_f); const dT = camera.position.distanceTo(CAMT) - 1.5;
  for (const o of ESTORBOS) { let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) { vis = false; break; } if (!vis) continue;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); o.getWorldPosition(_v); const d = _v.clone().sub(camera.position).dot(_f); if (d <= 0 || d > dT) continue;
    _v.project(camera); if (Math.abs(_v.x) < .8) { o.visible = false; off.push(o); } }
  return () => { for (const o of off) o.visible = true; }; }
let BLUR = 0, LASTI = -1, CAMFREE = 0;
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
  if (tr === 'P') { const g = octx.createLinearGradient(0, H * (1 - a * 1.4), 0, H); g.addColorStop(0, 'rgba(255,220,120,0)'); g.addColorStop(1, `rgba(255,236,170,${(a * .7).toFixed(3)})`); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  if (tr === 'B') { octx.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; octx.fillRect(0, 0, W, H); }
  if (TINT) { octx.fillStyle = TINT; octx.fillRect(0, 0, W, H); }
  if (DARK > 0) { octx.fillStyle = `rgba(0,0,0,${DARK})`; octx.fillRect(0, 0, W, H); }
  if (!QS.get('nocap')) { for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); caption(T); }
}
antiParpadeo(scene, o => !!o.userData.castRoot);
console.log('ready', performance.now() | 0); window.renderAt = renderAt; window.DUR = DUR; window.FPS = FPS; window.CUES = CUES; window.SHOTS = S.map(s => [s.t0, s.t1, s.tr, s.zoom]); window.__ready = true;
window.DBG = { THREE, applyPose, hp, ich, jonas, zara, boss, cam, renderer, composer, bloom, sun, grade, scene, camera, D, BR, MA, SB, WA };
// ---------- portadas (1080×1920; lo importante entre y = 240 y 1680) ----------
//@@COVER@@
