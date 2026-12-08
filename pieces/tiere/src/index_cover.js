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
const APFEL = [0, 1, 2, 3].map(() => { const g = P_(new THREE.Group()); sphere(.34, mat(0xd8262a, { roughness: .35 }), g, 0, 0, 0, 14, 10); cyl(.03, .03, .22, mat(0x4a2a10), 5, g, 0, .36, 0); box(.18, .02, .1, mat(0x3a9a2a), 0, g, .1, .38, 0); return g; });
const ROLL = [0x2a5a9a, 0x8a3a2a].map(col => { const g = P_(new THREE.Group()); const c = cyl(.55, .55, 4.4, mat(col, { roughness: 1 }), 14, g, 0, .55, 0); c.rotation.x = PI / 2; box(1.3, .35, .9, mat(0xf0e8d8, { roughness: 1 }), .1, g, 0, .5, -2.6); return g; });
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
  FUNK.hide(); CAMFREE = 0; for (const c of BEASTS) { if (c.props.glow) c.props.glow.visible = false; if (c.jaw) c.jaw(0); if (c.props.tongue) c.props.tongue.scale.z = 0; } jonas.spine.visible = true; for (const g of SB.BUSH) { g.rotation.set(0, 0, 0); g.visible = true; } for (const c of POOL) { c._tail = 0; if (c.tailT) c.tailT(0, 0); if (c.props.claws) c.props.claws.forEach(g => g.visible = true); if (c.props.hat) c.props.hat.visible = true; }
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
  [[.05, 'hammer', .8], [.36, 'hammer', .8], [.68, 'hammer', .8]]);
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
  [[0, 'risa', .6], [.2, 'crowd_cheer_small', .5], [.5, 'pajaros', .4]]);
// 13 «Biber bauten unsere Brücken,»: el puente: dos castores llevan un tronco al hombro por el andamio
shot(16.46, 'W', null, L => { recuerdo(); use('BR'); const x0 = BRX + 9 + L.lt * 2.2; const b1 = put(BIBER[0], x0, 5.8, -1, PI / 2), b2 = put(BIBER[1], x0 - 4, 5.8, -1, PI / 2);
  for (const [b, i] of [[b1, 0], [b2, 2]]) { act(b, L, [[0, { ...walkP(L.T, i), aLx: 2.8, aRx: 2.8, aLe: .3, aRe: .3 }]]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); }
  show(LOG[0], x0 - 2, 5.8 + 6.1, -1, 0); const e = easeInOut(L.k); cam([BRX + lerp(5, 8, e), 9, 19], [x0 - 2, 8, -1], 50); },
  [[0, 'obra', .6], [.2, 'pasos_madera', .6]]);
// 14 «Brücken,»: un castor encaja la última piedra del arco con un golpe de mazo
shot(17.36, 'C', 'punch', L => { recuerdo(); use('BR'); const b = put(BIBER[2], BRX + 11, 3.05, 3.6, -PI / 2 + .3); const k = clamp(L.lt / .3); act(b, L, [[0, { aRx: lerp(2.8, 1.2, k), aLx: lerp(2.6, 1.2, k), aRe: .2, aLe: .2, lean: .15 * k }]]); cara(b, L.T, { expr: 'determined', mouth: 'grin' }); attach(HAMMER, b.aR.hand, [0, -.6, .2], [-PI / 2, 0, 0], 1.3);
  if (at(L, .3)) dust(V(BRX + 9.4, 3, 3.6), L.t0 + .3, L.T, 10, .5); NB('BRÜCKEN', L, .15, 'gold', .2, .85); cam([BRX + 5, 7, 16], [BRX + 10, 5, 3], 46); },
  [[.3, 'hammer', 1], [.35, 'piedras', .6]]);
// 15 «Bären backten Honigkuchen»: el oso panadero saca una bandeja de pasteles de miel; letrero BÄCKEREI
shot(18.06, 'S', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const b = put(BAER[0], -32, 0, -9.4 + kk(L, 0, .5) * .4, 0);
  act(b, L, [[0, { aLx: 1.5, aRx: 1.5, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2 }]]); cara(b, L.T, { expr: 'joy', mouth: 'open_smile' }); attach(HK[1], b.aR.hand, [-.3, -.9, .6], [0, 0, 0], .7); attach(HK[2], b.aL.hand, [.3, -.9, .6], [0, 0, 0], .7);
  NB('HONIGKUCHEN', L, .3, 'gold', .2, .75); const e = easeOut(L.k); cam([-32 + lerp(3, 1, e), 6.4, lerp(6.5, 5, e)], [-32, 5, -8], 50); },
  [[0, 'campana', .5], [.2, 'platos', .6]]);
// 16 «in der Bäckerei,»: un niño muerde el pastel y sonríe con la boca llena; migas
shot(19.26, 'C', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const k_ = put(KIDS[0], -31, 0, -2.2, .3); act(k_, L, [[0, { aRx: 2.0, aRe: 1.6, aRz: -.3, headX: .1 }]]); attach(HK[0], k_.aR.hand, [0, -.7, .5], [0, 0, 0], .9);
  cara(k_, L.T, { eyes: 'happy', mouth: Math.sin(L.T * 14) > 0 ? 'grin' : 'o' }); const b = put(BAER[1], -33.4, 0, -9.4, .2); act(b, L, [[0, 'wave']]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); onFace(k_, 4.6, -.2, 0, 44); },
  [[.1, 'munch', .8]]);
// 17 «und Schafe strickten jeden Pullover,»: la Strickstube: tres ovejas tejen a toda prisa
shot(19.92, 'R', null, L => { recuerdo(); use('D'); show(SCHILD.strick, 32, 7.8, -9.2, 0); SCHAF.forEach((s, i) => { const c = sit(s, 28.5 + i * 3.5, 1.4, -6.6, 0, L, { aLx: 1.3, aRx: 1.3, aLe: 1.5 + Math.sin(L.T * 18 + i) * .3, aRe: 1.5 - Math.sin(L.T * 18 + i) * .3, aLz: -.3, aRz: -.3, headX: .25 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); if (i < 2) attach(STRICK[i], c.aR.hand, [-.6, -.8, .6], [0, 0, 0], .9); });
  for (const i of [0, 1, 2]) show(STUHL[i], 28.5 + i * 3.5, 0, -6.6 - .6, 0); NB('PULLOVER', L, .3, 'gold', .2, .8); const e = easeInOut(L.k); cam([lerp(29, 35, e), 6, 6.5], [32, 4.4, -6.4], 54); },
  [[0, 'tela', .6], [.1, 'lapiz', .4], [.5, 'tela', .5]]);
// 18 «den wir trugen.»: una niña se prueba el jersey de rayas y da una vuelta; la oveja aplaude
shot(21.42, 'Z', null, L => { recuerdo(); use('D'); const g = put(KIDS[1], 31, 0, -2.4, PI + L.lt * 3.5); act(g, L, [[0, { aLx: .5, aRx: .5, aLz: .9, aRz: .9 }]]); laughF(g, L.T); show(PULLI, 0, 0, 0); attach(PULLI, g.spine, [0, 1.02, 0], [0, 0, 0], 1.04);
  const s = put(SCHAF[0], 34, 0, -4.4, -.8); crowdGuy(s, 34, -4.4, L, 1, { mode: 'clap', ry: -.8 }); const e = easeOut(L.k); cam([31 + lerp(-1, 1, e), 4, 6], [32, 3.4, -3], 46); },
  [[0, 'tela', .7], [.3, 'crowd_cheer_small', .6]]);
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
  [[.22, 'thud_heavy', 1], [.25, 'cae_objeto', .8], [.4, 'dust', .5]]);
// 26 «Also zogen wir in den Krieg,»: la muralla: los soldados desfilan con espadas y estandartes
shot(31.51, 'W', null, L => { lager_(); const [x, z] = MW(0, 0); [EX[0], EX[1], EX[3], EX[5], EX[7], EX[8], EX[10], EX[12]].forEach((c, i) => { const cx = x - 14 + (i % 4) * 3.4 + L.lt * 2.4, cz = z + 4 + Math.floor(i / 4) * 3.4; put(c, cx, Math.abs(Math.sin(L.T * 9 + i)) * .1, cz, PI / 2); act(c, L, [[0, { ...walkP(L.T, i), aRx: 1.0, aRe: .9 }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .9, 0, 0], .9); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  NB('KRIEG', L, .3, 'red', .18, 1); const e = easeInOut(L.k); cam([x + lerp(-4, 2, e), 6, z + 30], [x - 4, 4.4, z + 5], 50); },
  [[0, 'footsteps_group', .8], [.1, 'drum_hit', .6]]);
// 27 «mit der Hoffnung,»: encima de la muralla al atardecer, un soldado mira la ciudad lejana
shot(33.13, 'P', null, L => { lager_(); gold(); use('MA'); const [x, z] = MW(-8, -24); const c = put(EX[2], x, MA.WH + .25, z + 1, PI); act(c, L, [[0, { headX: -.1, aLx: .2 }]]); cara(c, L.T, { expr: 'sad', mouth: 'flat' });
  const e = easeInOut(L.k); cam([x + lerp(4, 2.6, e), MA.WH + 4.4, z - lerp(7, 5.5, e)], [x, MA.WH + 3.4, z + 1], 46); },
  [[0, 'viento', .6]]);
// 28 «uns unsere Stadt eines Tages zurückzuholen.»: zoom lento: los soldados levantan las espadas al cielo
shot(34.29, 'I', 'slow', L => { lager_(); gold(); use('MA'); const [x, z] = MW(0, 8); [EX[0], EX[3], EX[5], EX[8], EX[11]].forEach((c, i) => { put(c, x - 6 + i * 3, 0, z + (i % 2) * 1.6, PI); const k = easeOut(kk(L, .1 + i * .05, .5)); act(c, L, [[0, { aRx: lerp(.3, 3.0, k), aRz: .2, headX: -.25 * k }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .3, 0, 0], .9); cara(c, L.T, { expr: k > .5 ? 'determined' : 'neutral', mouth: k > .5 ? 'o' : 'flat' }); });
  NB('UNSERE STADT', L, .4, 'gold', .2, .85); const e = easeIn(L.k); cam([x, lerp(4, 6, e), z - lerp(16, 11, e)], [x, 5, z], 50); },
  [[.15, 'golpe_metal', .8], [.3, 'grito', .5]]);
// ---------- b: el espadachín, Jonas, el sueño, las noches, el Steinbruch (36,30 – 80,42 s) ----------
const traum = () => { gold(); grade.uniforms.sepia.value = .12; grade.uniforms.vig.value = .5; TINT = 'rgba(255,190,230,.12)'; };
const WY = () => MA.WH + .25;
// el espadachín (yo): en guardia con las dos espadas
function yo(L, x, y, z, ry, pose = null, o = {}) { const c = put(ich, x, y, z, ry); act(c, L, [[0, pose || GUARD]]); espadas(c, o.sw ?? 'up'); cara(c, L.T, { expr: o.expr ?? 'determined', mouth: o.mouth ?? 'flat' }); return c; }
function jon(L, x, y, z, ry, pose = null, o = {}) { const c = put(jonas, x, y, z, ry); act(c, L, [[0, pose || 'idle']]); if (o.sw) jonasSchwert(c, o.sw); cara(c, L.T, { expr: o.expr ?? 'happy', mouth: o.mouth ?? 'grin' }); return c; }

// 1 «Und ich?»: golpe de zoom a mi cara en lo alto de la muralla; giro la cabeza hacia la cámara
shot(36.30, 'Z', 'punch', L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); const k = easeOut(kk(L, 0, .4)); const c = yo(L, x, WY(), z, 0, { ...GUARD(L.T), headY: lerp(.8, 0, k) }, { sw: 'low' });
  onFace(c, 3.4, .1, .4, 40, L.k, 3); },
  [[0, 'whoosh_up', .6], [.15, 'determined_hit', .8]]);
// 2 «Ich bin der beste»: corto un muñeco de paja de un tajo; vuela por los aires
shot(36.91, 'C', 'punch', L => { lager_(); const [x, z] = MW(-4, 4); const k = easeOut(kk(L, .1, .3)); const c = yo(L, x, 0, z + 3.4, PI, CUT(k)); cara(c, L.T, { expr: 'angry', mouth: at(L, .2) ? 'grimace' : 'flat' });
  const f = kk(L, .3, 1); show(PUPPE, x + f * 2, f * 7 - f * f * 5, z - f * 3, f * 6); PUPPE.rotation.z = f * 5; spray(FUR_, 20, V(x, 3.6, z), L.lt, { t0: .3, v: 5, up: 6 }); slash(0, V(x, 3.8, z + 1), 6, .7, .25, L.lt);
  cam([x + 6, 4.6, z - lerp(7, 6, L.k)], [x, 3.4, z + 2.4], 50); },
  [[.22, 'swipe', .8], [.3, 'cortar', 1], [.35, 'thud', .6]]);
// 3 «Schwertkämpfer»: los soldados aplauden; yo con las espadas cruzadas (NR. 1)
shot(37.79, 'S', null, L => { lager_(); const [x, z] = MW(0, 6); const c = yo(L, x, 0, z, 0, { aRx: 1.5, aRz: .6, aRe: .9, aLx: 1.5, aLz: -.6, aLe: .9, headX: -.1 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  [EX[1], EX[3], EX[5], EX[8], EX[10]].forEach((s, i) => soldat(s, L, x - 8 + i * 4, z - 5 - (i % 2) * 2, 0, i, 'clap'));
  NB('NR. 1', L, .1, 'gold', .2, 1); const e = easeInOut(L.k); cam([x + lerp(-3, 2, e), 3.2, z + 9], [x, 4, z], 52); },
  [[0, 'crowd_cheer_small', .7], [.1, 'clap', .5]]);
// 4 «hinter der Mauer»: plano grande: yo en lo alto de la muralla al atardecer, la cámara sube
shot(38.53, 'W', null, L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); yo(L, x, WY(), z, 0, { aRx: 2.8, aRz: .2, aLx: .3 }, { sw: 'up' });
  const e = easeInOut(L.k); cam([x + lerp(12, 8, e), MA.WH + lerp(-2, 4, e), z + 16], [x, MA.WH + 3, z], 50); },
  [[0, 'wind', .6], [.3, 'flag_flutter', .5]]);
// 5 «Zwei Schwerter»: saco las dos espadas de la espalda (2)
shot(39.45, 'F', null, L => { lager_(); const [x, z] = MW(4, 8); const k = easeOut(kk(L, .05, .35)); const c = yo(L, x, 0, z, 0, k < .5 ? { aRx: 3, aLx: 3, aRe: 1.6, aLe: 1.6 } : GUARD(L.T), { sw: k < .5 ? 'back' : 'up' });
  NB('2', L, .3, 'num', .16, 1.3); const e = easeOut(L.k); cam([x + lerp(1.5, .8, e), 4, z + lerp(10, 9, e)], [x, 3.4, z], 50); },
  [[.1, 'whoosh', .7], [.3, 'metal_hit', .7], [.32, 'metal_hit', .5]]);
// 6 «ein Kampfstil»: giro con las dos espadas: dos arcos de luz
shot(40.41, 'R', null, L => { lager_(); const [x, z] = MW(4, 8); const c = yo(L, x, 0, z, L.lt * 11, { ...GUARD(L.T), aRz: -1.2, aLz: 1.2, aRx: .4, aLx: .4 }); cara(c, L.T, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(x, 3.6, z), 6, .2, .1, L.lt, 0xbfefff); slash(1, V(x, 3.6, z), 6, 2.4, .4, L.lt, 0xbfefff); dust(V(x, 0, z), L.t0, L.T, 10, .7);
  orb(L.k, V(x, 3.4, z), null, [13, .6, .1, 52], [13, -.3, .16, 52]); },
  [[.1, 'whoosh', .8], [.4, 'whoosh', .8]]);
// 7 «den sonst niemand kennt»: dos soldados intentan copiarlo y se enredan (?)
shot(41.17, 'I', null, L => { lager_(); const [x, z] = MW(-14, 4); [EX[3], EX[8]].forEach((s, i) => { const c = put(s, x + (i ? 2.4 : -2.4), 0, z, i ? -.4 : .4); act(c, L, [[0, { aRx: 2.4, aRz: i ? .8 : -.8, aLx: 2.2, aLz: i ? -1.2 : 1.2, twist: Math.sin(L.T * 5 + i) * .5, lean: .1 }]]); attach(SWX[i], c.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); cara(c, L.T, { expr: 'worried', mouth: 'wavy' });
    badge3('q', '?', hp(c).add(V(0, 2.6, 0)), kk(L, .2 + i * .2, .45 + i * .2)); });
  const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 4.2, z + 9], [x, 3.6, z], 50); },
  [[.2, 'question', .6], [.5, 'hmm', .5]]);
// 8 «und ich weiche allem aus»: me lanzan manzanas y las esquivo todas
shot(42.45, 'B', null, L => { lager_(); const [x, z] = MW(0, 4); const ph = [.1, .45, .8], d = ph.findIndex(p => L.lt < p + .25 && L.lt > p - .15);
  const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), lean: d === 0 ? -.5 : d === 1 ? .5 : d === 2 ? -.4 : .08, crouch: d === 1 ? .5 : .12, twist: d === 2 ? .7 : 0 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  ph.forEach((p, i) => { const f = (L.lt - p + .3) / .6; if (f < 0 || f > 1) return; show(APFEL[i], x + 11 - f * 22, [4.6, 2.6, 4.2][i], z + (i - 1) * .3, 0); APFEL[i].rotation.set(f * 9, f * 5, 0); });
  [EX[5], EX[9]].forEach((s, i) => { const t = put(s, x + 12, 0, z - 2 + i * 4, -PI / 2); act(t, L, [[0, { aRx: 2.6 - Math.max(0, Math.sin(L.T * 8 + i)) * 1.8, aRe: .3 }]]); cara(t, L.T, { expr: 'angry', mouth: 'grimace' }); });
  cam([x + 3, 4.2, z + 11], [x + 2, 3.4, z], 52); },
  [[.05, 'whoosh_ball', .7], [.4, 'whoosh_ball', .7], [.75, 'whoosh_ball', .7]]);
// 9 «was auf mich zukommt»: cámara lenta: me echo hacia atrás y la manzana pasa rozando
shot(43.63, 'G', 'slow', L => { lager_(); const [x, z] = MW(0, 4); const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), lean: -.75, crouch: .35, lLx: .6, lRx: -.6, lLk: .7, headX: .3 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  show(APFEL[0], x + 3 - L.k * 6, 5.2, z, 0); APFEL[0].rotation.set(L.k * 3, L.k * 2, 0);
  orb(L.k, V(x, 3.6, z), null, [8, .9, .05, 48], [7, 2.0, .08, 46]); },
  [[0, 'slowmo', .6], [.3, 'whoosh_soft', .6]]);
// 10 «Ich habe noch nie ein Duell»: duelo: choque de espadas, a mi rival se le escapa la suya
shot(44.66, 'P', 'punch', L => { lager_(); const [x, z] = MW(20, 4); const k = easeOut(kk(L, .15, .35)); const c = yo(L, x - 2, 0, z, PI / 2, CUT(k));
  const r = put(EX[10], x + 2.6, 0, z, -PI / 2); act(r, L, [[0, at(L, .35) ? 'recoil' : { aRx: 2.5, aRe: .3, lean: .1 }]]); cara(r, L.T, { expr: at(L, .35) ? 'shock' : 'angry', mouth: at(L, .35) ? 'o' : 'grimace' });
  if (!at(L, .35)) attach(SWX[1], r.aR.hand, [0, -.5, .15], [-PI / 2 + .35, 0, 0], .9); else { const f = L.lt - .35; show(SWX[1], x + 3 + f * 5, 4 + f * 10 - f * f * 12, z - f * 2, 0); SWX[1].rotation.set(0, 0, f * 14); }
  slash(0, V(x, 4.2, z), 4, .5, .33, L.lt, 0xffe080); FUNK.arc(0, 18, V(x, 4.4, z), V(x + 1, 3, z + 1), (L.lt - .33) * 2.2, { h: 2, w: 3, size: .22 });
  cam([x + 1, 4.6, z + lerp(13, 12, L.k)], [x + .2, 3.8, z], 50); },
  [[.3, 'golpe_metal', 1], [.34, 'sparks', .6], [.4, 'whoosh', .5]]);
// 11 «verloren»: 312 : 0 — los rivales sentados en el suelo frotándose la cabeza, yo en medio
shot(45.84, 'Z', null, L => { lager_(); const [x, z] = MW(20, 4); const c = yo(L, x, 0, z, 0, { aRx: .4, aLx: .4, aRz: .3, aLz: -.3 }, { sw: 'low', expr: 'smug', mouth: 'smile' });
  [EX[10], EX[2], EX[6], EX[11]].forEach((s, i) => { const a = -1.3 + i * .85; const o = sit(s, x + Math.sin(a) * 5, .1, z + Math.cos(a) * 3.6 - 1, a + PI, L, { aRx: 2.6, aRe: 1.8, headX: .3 }); cara(o, L.T, { expr: 'cry', mouth: 'wavy' }); });
  NB('312 : 0', L, .1, 'num', .2, 1.1); const e = easeOut(L.k); cam([x, lerp(7, 6, e), z + lerp(12, 10, e)], [x, 3.4, z], 52); },
  [[0, 'crowd_ohh', .6], [.15, 'ding', .6]]);
// 12 «und kein einziges Tier»: fuera de la muralla, un lobo se lanza y me aparto de un salto
shot(46.62, 'W', null, L => { lager_(); gold(); const [x, z] = MW(0, -40); const k = easeInOut(kk(L, .1, .6)); const c = yo(L, x - k * 2.6, 0, z, PI / 2, { ...GUARD(L.T), lean: -.2, crouch: .3 });
  const w = put(WOLF[2], x + 7 - k * 9, Math.sin(k * PI) * 2.2, z + .6, -PI / 2); act(w, L, [[0, { ...PROWL(L.T, 1), aLx: 2.4, aRx: 2.4, lean: .6 }]]); cara(w, L.T, { expr: 'angry', mouth: 'grimace' }); w.jaw(.8);
  cam([x + 1, 4.4, z + 12], [x, 3.4, z], 52); },
  [[.05, 'growl', .9], [.2, 'whoosh', .7], [.5, 'land', .6]]);
// 13 «hat jemals auch nur»: la garra pasa rozando por encima de mi cabeza (me agacho)
shot(47.77, 'S', null, L => { lager_(); gold(); const [x, z] = MW(0, -40); const k = kk(L, .15, .55); const c = yo(L, x, 0, z, PI / 2, { ...GUARD(L.T), crouch: .7, lean: .4, headX: .2 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  const w = put(WOLF[2], x + 4.2, 0, z - .4, -PI / 2); act(w, L, [[0, { ...PROWL(L.T, 1), aRx: lerp(2.8, .4, k), aRz: lerp(-.4, .6, k), lean: .5 }]]); cara(w, L.T, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(x + 1.6, 5, z), 5, 2.6, .3, L.lt, 0xff6060); cam([x - 4, 3.4, z + 9], [x + 1.6, 3.8, z], 48); },
  [[.28, 'whoosh_dark', .8], [.3, 'growl_low', .6]]);
// 14 «ein Haar von mir berührt»: primer plano de mi pelo plateado intacto (0 HAARE)
shot(49.02, 'C', 'punch', L => { lager_(); gold(); const [x, z] = MW(0, -40); const c = yo(L, x, 0, z, PI + .3, null, { sw: 'low', expr: 'smug', mouth: 'smile' });
  NB('0 HAARE', L, .1, 'num', .2, 1); onFace(c, 3.2, .5, .3, 40, L.k, 2.7); },
  [[0, 'sparkle', .6], [.1, 'ding_soft', .5]]);
// 15 «Die Leute schauen zu mir auf»: la gente del campamento me mira desde abajo; yo en lo alto de la muralla
shot(50.17, 'R', null, L => { lager_(); gold(); const [x, z] = MW(-8, -22.6); yo(L, x, WY(), z, 0, { aRx: 2.8, aLx: .3 }, { sw: 'up' });
  [EX[0], EX[4], KIDS[1], EX[7], EX[11], KIDS[2]].forEach((s, i) => { const c = put(s, x - 6 + i * 2.4, 0, -12 - (i % 2) * 2.4, PI); act(c, L, [[0, { headX: -.45, aRx: i % 2 ? 2.8 : .2, aRz: .2 }]]); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); });
  const e = easeInOut(L.k); cam([x + 3, lerp(2.4, 3.4, e), 4], [x, MA.WH * .62, z], 62); },
  [[0, 'crowd_ohh', .6], [.4, 'cheer_kids', .4]]);
// 16 «Manche bieten mir sogar»: un hombre rico se acerca con un saco de dinero
shot(51.47, 'I', null, L => { lager_(); const [x, z] = MW(-20, 2); const c = yo(L, x - 2.4, 0, z, PI / 2, CROSS, { sw: 'back', expr: 'sus' });
  const r = put(EX[9], x + 3 - kk(L, 0, .6) * 1.6, 0, z, -PI / 2); act(r, L, [[0, walkP(L.T, 2)], [.6, { aRx: 1.3, aLx: 1.3, aRe: .4, aLe: .4 }]]); cara(r, L.T, { expr: 'happy', mouth: 'grin' }); attach(SACK, r.aR.hand, [.4, -1.6, .6], [0, 0, 0], .7);
  cam([x - 4.4, 4.8, z + 5.4], [x + 1.2, 3.6, z], 50); },
  [[0, 'steps', .5], [.6, 'coins', .7]]);
// 17 «fünfzigtausend Euro»: lluvia de billetes (50.000 €)
shot(52.62, 'B', 'punch', L => { lager_(); const [x, z] = MW(-20, 2); const r = put(EX[9], x + 1.4, 0, z, -PI / 2); act(r, L, [[0, { aRx: 2.6, aLx: 2.6, aRz: .4, aLz: -.4 }]]); cara(r, L.T, { expr: 'joy', mouth: 'open_smile' });
  const c = yo(L, x - 2.4, 0, z, PI / 2, CROSS, { sw: 'back', expr: 'shock', mouth: 'o' });
  BILLS.forEach((b, i) => { const r_ = RNG(i * 7 + 1); const t = (L.lt * .9 + r_()) % 1; show(b, x - 4 + r_() * 8, 10 - t * 10, z - 2 + r_() * 4, 0); b.rotation.set(t * 6 + i, t * 4, i); });
  NB('50.000 €', L, .1, 'gold', .2, 1.15); const e = easeOut(L.k); cam([x - .5, 4.4, z + lerp(10, 8.5, e)], [x - .5, 4, z], 52); },
  [[0, 'money_rain', .8], [.1, 'cash_reg', .7]]);
// 18 «damit ich ihnen»: varios se arrodillan y suplican con las manos juntas
shot(54.02, 'F', null, L => { lager_(); const [x, z] = MW(-20, 2); [EX[9], EX[4], EX[12]].forEach((s, i) => { const c = put(s, x + 1 + i * 2.4, -.9, z - 1 + i * 1.2, -PI / 2 - .3); act(c, L, [[0, { aRx: 1.6 + Math.sin(L.T * 9 + i) * .15, aLx: 1.6 + Math.sin(L.T * 9 + i) * .15, aRz: -.45, aLz: .45, aRe: .7, aLe: .7, lLx: 1.4, lRx: 1.4, lLk: 1.6, lRk: 1.6, headX: -.2 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' }); });
  const e = easeInOut(L.k); cam([x - 3, lerp(3.2, 4, e), z + 8], [x + 3, 2.8, z], 52); },
  [[0, 'cloth', .5], [.2, 'whimper', .5]]);
// 19 «meinen Stil beibringe»: niego con la cabeza, brazos cruzados
shot(54.68, 'S', null, L => { lager_(); const [x, z] = MW(-20, 2); const c = yo(L, x - 2.4, 0, z, PI / 2 + .5, { ...CROSS, headY: Math.sin(L.T * 9) * .35 }, { sw: 'back', expr: 'sus', mouth: 'flat' });
  onFace(c, 4.4, -.2, -.2, 42, L.k, 3.8); },
  [[.1, 'hmph', .6]]);
// 20 «Aber ich nehme immer nur»: levanto un dedo (1)
shot(55.65, 'Z', 'punch', L => { lager_(); const [x, z] = MW(6, 10); const c = yo(L, x, 0, z, 0, { aRx: 2.3, aRe: .9, aRz: .1, aLx: .2, headX: -.05 }, { sw: 'back', expr: 'determined', mouth: 'flat' });
  NB('1', L, .1, 'num', .2, 1.4); onFace(c, 5.4, -.6, .3, 46, L.k, 4.6); },
  [[0, 'determined_hit', .7]]);
// 21 «einen Schüler»: una fila de aspirantes… señalo al último (1 SCHÜLER)
shot(56.66, 'W', null, L => { lager_(); const [x, z] = MW(6, 10); const c = yo(L, x - 6, 0, z, PI / 2, 'point', { sw: 'back', expr: 'determined' });
  [EX[1], EX[3], EX[6], EX[8]].forEach((s, i) => { const o = put(s, x - 2 + i * 2.6, 0, z, -PI / 2); act(o, L, [[0, { headX: -.05, aLx: .1 }], [.3, 'slump']]); cara(o, L.T, { expr: at(L, .3) ? 'sad' : 'happy', mouth: 'flat' }); });
  NB('1 SCHÜLER', L, .1, 'gold', .2, .95); const e = easeInOut(L.k); cam([x + lerp(-6, -1, e), 4.6, z + 10], [x + lerp(-2, 3, e), 3.6, z], 50); },
  [[0, 'steps', .5], [.3, 'sigh', .5]]);
// 22 «Gerade heißt er Jonas»: zoom lento a Jonas con la espada al hombro (JONAS)
shot(57.66, 'G', 'slow', L => { lager_(); gold(); const [x, z] = MW(14, 10); const c = jon(L, x, 0, z, -.3, { aRx: 2.6, aRz: .3, aRe: 1.9, aLx: .1, aLz: -.1, headX: .05 }, { expr: 'happy', mouth: 'grin' });
  attach(SW[2], c.aR.hand, [0, -.5, .15], [PI + .2, 0, 0], 1); tag(c, 'JONAS', kk(L, .6, .9), 2.8); onFace(c, 7, -1.2, .2, 48, easeInOut(L.k), 4.2); },
  [[.6, 'pop', .6]]);
// 23 «Er kämpft gut»: Jonas parte un muñeco de paja
shot(59.15, 'C', 'punch', L => { lager_(); const [x, z] = MW(14, 10); const k = easeOut(kk(L, .1, .3)); const c = jon(L, x, 0, z, PI, { ...CUT(k), aLx: .4, aLz: .2 }, { sw: 'up', expr: 'determined', mouth: 'grimace' });
  const f = kk(L, .3, 1); show(PUPPE, x - f * 1.5, f * 5 - f * f * 4, z - 3.2 - f * 2, PI); PUPPE.rotation.x = -f * 4; spray(FUR_, 18, V(x, 3.4, z - 3), L.lt, { t0: .28 }); slash(0, V(x, 3.8, z - 2.4), 5, -.6, .25, L.lt);
  cam([x - 7, 4.2, z - 3], [x, 3.4, z - 1.6], 50); },
  [[.2, 'swipe', .7], [.28, 'cortar', 1], [.4, 'thud', .5]]);
// 24 «das muss ich zugeben»: yo, brazos cruzados, asiento a regañadientes; Jonas entrena detrás
shot(60.21, 'P', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, { ...CROSS, headX: Math.max(0, Math.sin(L.T * 7)) * .25 }, { sw: 'back', expr: 'sus', mouth: 'flat' });
  const j = jon(L, x, 0, z, PI + .3, { ...CUT((L.T * 1.4) % 1) }, { sw: 'up', expr: 'determined' });
  cam([x - 9, 4.6, z - 3], [x - 3, 3.6, z + 7], 50); },
  [[0, 'hmm_m', .6], [.3, 'swipe', .4]]);
// 25 «Aber eine Sache an ihm»: primer plano: me tiembla un ojo
shot(61.25, 'R', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, CROSS, { sw: 'back', expr: 'angry', mouth: 'grimace' }); cara(c, L.T, { expr: 'angry', mouth: 'grimace', eyes: Math.sin(L.T * 30) > .3 ? 'closed' : undefined });
  onFace(c, 3.6, .1, -.3, 40, L.k, 3.2); },
  [[.1, 'twitch', .7]]);
// 26 «halte ich nicht aus»: me llevo la mano a la cara; detrás Jonas abraza a una oveja de peluche hecha de paja
shot(62.35, 'I', null, L => { lager_(); const [x, z] = MW(14, 10); const c = yo(L, x - 3, 0, z + 7, PI + .5, 'facepalm', { sw: 'back', expr: 'angry', mouth: 'grimace' });
  const j = jon(L, x + 1, 0, z + 1, PI - .4, { aLx: 1.5, aRx: 1.5, aLz: -.6, aRz: .6, aLe: 1.1, aRe: 1.1, headY: Math.sin(L.T * 3) * .2 }, { expr: 'joy', mouth: 'open_smile' }); show(PUPPE, x + 1.2, 0, z + 2.4, PI);
  badge3('heart', '', hp(j).add(V(0, 2.4, 0)), kk(L, .3, .6), .5); cam([x - 10, 4.6, z - 3], [x - 2.4, 3.6, z + 6], 50); },
  [[0, 'sigh_deep', .6], [.3, 'hug', .5]]);
// 27 «Er hat diesen dummen Traum»: de noche junto a la hoguera: Jonas mira las estrellas, soñando
shot(63.56, 'F', null, L => { nachtLager_(); const [x, z] = MW(-10, 18); fire(0, 26, V(x, .3, z), L.T, 1.1); const j = sit(jonas, x + 3.2, .1, z, -PI / 2 + .3, L, { headX: -.4, aRx: .4, aLx: .4 }); cara(j, L.T, { expr: 'happy', mouth: 'smile' });
  const c = sit(ich, x - 3.2, .1, z + .6, PI / 2 - .3, L, CROSS); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(j).add(V(Math.sin(i * 2) * .8, 2.2 + ((L.lt * .7 + i / 3) % 1) * 2.4, 0)), 1, .3);
  const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 6, z + 17], [x, 3, z], 50); },
  [[0, 'fire_crackle', .7], [.2, 'crickets', .5], [.5, 'dream', .5]]);
// 28 «dass Menschen und Tiere»: EL SUEÑO (dorado): un hombre y un lobo se dan la mano en la plaza
shot(64.94, 'B', null, L => { traum(); use('D'); const m = put(EX[3], -1.6, 0, 0, PI / 2); const w = put(WOLF[3], 1.6, 0, 0, -PI / 2); const s = Math.sin(L.T * 14) * .12;
  act(m, L, [[0, { aRx: 1.5 + s, aRe: .2, aRz: -.15 }]]); act(w, L, [[0, { aRx: 1.5 + s, aRe: .2, aRz: -.15 }]]); cara(m, L.T, { expr: 'happy', mouth: 'open_smile' }); cara(w, L.T, { expr: 'happy', mouth: 'smile' });
  badge3('heart', '', V(0, 7.6, 0), kk(L, .2, .5), .5); const e = easeInOut(L.k); cam([lerp(-2, 2, e), 4.6, 12], [0, 3.8, 0], 50); },
  [[0, 'dream', .6], [.2, 'handshake', .6]]);
// 29 «eines Tages wieder»: el sueño: niños montados en un rinoceronte que pasea
shot(65.90, 'S', null, L => { traum(); use('D'); const x = -10 + L.lt * 3; const r = put(RHINO[0], x, 0, 0, PI / 2); act(r, L, [[0, walkP(L.T, 1)]]); cara(r, L.T, { expr: 'happy', mouth: 'smile' });
  [KIDS[0], KIDS[2]].forEach((k_, i) => { const c = put(k_, x - 1.4 - i * 1.6, 8.2, 0, PI / 2); act(c, L, [[0, { aRx: 2.8, aLx: 2.8, aRz: .3, aLz: -.3, lLx: 1.4, lRx: 1.4, lLz: .4, lRz: -.4 }]]); laughF(c, L.T + i); });
  cam([x + 13, 10, 8], [x - 1, 5.6, 0], 50); },
  [[0, 'kids_laugh', .6], [.3, 'heavy_step', .5]]);
// 30 «zusammenleben»: el sueño: humanos y animales comen juntos en una mesa larga
shot(66.58, 'Z', null, L => { traum(); use('D'); const M_ = [EX[5], BAER[0], EX[7], SCHAF[1], KIDS[3], BIBER[0]];
  M_.forEach((c, i) => { const o = sit(c, -5 + (i % 3) * 5, 1.3, i < 3 ? -3 : 3, i < 3 ? 0 : PI, L, { aRx: 1.2 + Math.max(0, Math.sin(L.T * 6 + i)) * .6, aRe: 1.2, aLx: .9, aLe: .6 }); laughF(o, L.T + i); });
  show(HSTAND, 0, 0, 0, 0); HK.forEach((h, i) => show(h, -4 + i * 4, 2.6, 0, 0));
  const e = easeInOut(L.k); orb(e, V(0, 3, 0), null, [15, -.6, .35, 50], [14, .4, .32, 50]); },
  [[0, 'picnic_laugh', .6], [.3, 'cutlery', .5]]);
// 31 «Glücklich bis ans Ende»: Jonas en medio, del brazo de un niño y de una oveja; la burbuja del sueño explota
shot(67.78, 'P', null, L => { traum(); use('D'); const j = jon(L, 0, Math.abs(Math.sin(L.T * 6)) * .3, 0, 0, { aLz: .9, aRz: -.9, aLx: .3, aRx: .3 }, { expr: 'joy', mouth: 'open_smile' });
  [SCHAF[0], KIDS[1]].forEach((c, i) => { const o = put(c, i ? 2.4 : -2.4, Math.abs(Math.sin(L.T * 6 + 1)) * .3, 0, 0); act(o, L, [[0, { aLz: i ? .9 : .2, aRz: i ? -.2 : -.9, aLx: .3, aRx: .3 }]]); laughF(o, L.T); });
  for (let i = 0; i < 4; i++) badge3('heart', '', V(-3 + i * 2, 7 + ((L.lt + i / 4) % 1) * 3, 0), 1, .38);
  NB('GLÜCKLICH', L, .1, 'gold', .2, .9); const e = easeOut(L.k); cam([0, 4.4, lerp(11, 9, e)], [0, 4, 0], 50); FX2D.push(c => { const f = kk(L, 1.25, 1.54); if (f <= 0) return; c.fillStyle = `rgba(255,255,255,${Math.sin(f * PI) * .9})`; c.fillRect(0, 0, W, H); }); },
  [[0, 'laugh_family', .5], [.2, 'sparkle', .5], [1.25, 'pop_big', .8]]);
// 32 «Dann verschwand Jonas»: de noche: la esterilla de Jonas está vacía; me despierto y miro
shot(69.32, 'G', null, L => { nachtLager_(); const [x, z] = MW(-24, 14); show(ROLL[0], x, 0, z, 0); show(ROLL[1], x + 3.2, 0, z, 0); const c = put(ich, x + 3.2, 0, z + .6, 0); c.root.rotation.x = -PI / 2 + kk(L, .1, .6) * 1.1; c.root.position.y = .6;
  act(c, L, [[0, { headY: -.7, aRx: .3, aLx: .3 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); badge3('q', '?', V(x, 2.8, z), kk(L, .4, .7));
  const e = easeInOut(L.k); cam([x + 1.6, lerp(10, 9, e), z + 10], [x + 1.4, .8, z], 50); },
  [[0, 'crickets', .6], [.3, 'blanket', .5], [.5, 'question', .5]]);
// 33 «jede Nacht»: Jonas sube a escondidas por la escalera de la muralla, a la luz de la luna
shot(70.26, 'C', null, L => { nachtLager_(); const [x, z] = MW(24, -19.4); const y = 3 + L.lt * 4; const c = put(jonas, x, y, z + 1.2 - y * .12, PI); const s = Math.sin(L.T * 10);
  act(c, L, [[0, { aRx: 2.8 + s * .2, aLx: 2.8 - s * .2, lLx: .9 + s * .5, lRx: .9 - s * .5, lLk: .9, lRk: .9 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  badge('cyan', 'JEDE NACHT', W / 2, H * .2, L.lt / .3, 1, .75); cam([x + 8, y + 1, z + 10], [x, y + 2, z], 50); },
  [[0, 'ladder_steps', .7], [.3, 'wood_creak', .4]]);
// 34 «Immer wenn ich ihn fragte, wohin er geht»: de día le pregunto; él se encoge de hombros (?)
shot(71.12, 'W', null, L => { lager_(); const [x, z] = MW(-4, 12); const c = yo(L, x - 2, 0, z, PI / 2, { aRx: 1.2, aRe: .8, aRz: .1, headX: .05 }, { sw: 'back', expr: 'sus' }); talk(c, L.T, 71.12, 72.42, 'sus');
  const j = jon(L, x + 2, 0, z, -PI / 2, at(L, .9) ? 'shrug' : 'idle', { expr: 'happy', mouth: 'smile' });
  badge3('q', '?', hp(c).add(V(0, 2.6, 0)), kk(L, .3, .6)); const e = easeInOut(L.k); cam([x + lerp(-1, 1, e), 4.4, z + 9], [x, 3.8, z], 50); },
  [[0, 'hmm_m', .6], [.9, 'cloth', .5]]);
// 35 «grinste er nur»: primer plano: Jonas sonríe de oreja a oreja
shot(72.66, 'R', 'punch', L => { lager_(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, -PI / 2 + .3, { headZ: .15 }, { expr: 'joy', mouth: 'grin' }); onFace(j, 3.6, .1, .2, 40, L.k, 3.2); },
  [[0, 'chuckle_m', .6]]);
// 36 «wie ein Idiot»: Jonas con la cabeza ladeada, sonrisa tonta (IDIOT)
shot(73.54, 'F', null, L => { lager_(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, -PI / 2 - .3, { headZ: -.35 + Math.sin(L.T * 4) * .1, aLz: .4, aRz: -.4 }, { expr: 'joy', mouth: 'open_smile' });
  NB('IDIOT', L, .1, 'red', .2, 1); const e = easeInOut(L.k); cam([x + lerp(4, 3, e), 2.6, z + 5], [x + 2, 4.2, z], 50); },
  [[0, 'boing', .5], [.2, 'laugh_m', .4]]);
// 37 «und sagte: Eines Tages»: Jonas, mano en el pecho, mira hacia la muralla al atardecer
shot(74.34, 'I', null, L => { lager_(); gold(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, PI - .3, { aLx: .5, aLz: -.3, headX: -.2 }, { expr: 'happy', mouth: 'smile' }); talk(j, L.T, 74.87, 75.51, 'happy');
  onFace(j, 4.4, -.2, -.3, 44, L.k, 3.8); },
  [[0, 'wind_soft', .5], [.2, 'story_hum', .4]]);
// 38 «habe ich eine Familie»: FAMILIE: corazones; Jonas sonríe mirando la luna que sale tras la muralla
shot(75.51, 'B', 'slow', L => { lager_(); gold(); const [x, z] = MW(-4, 12); const j = jon(L, x + 2, 0, z, PI - .5, { aLx: 1.1, aLz: -.7, aLe: 1.3, headX: -.3 }, { expr: 'joy', mouth: 'smile' }); talk(j, L.T, 75.51, 76.5, 'happy');
  for (let i = 0; i < 3; i++) badge3('heart', '', hp(j).add(V(-1 + i, 2.4 + ((L.lt + i / 3) % 1) * 2, 0)), 1, .4);
  NB('FAMILIE', L, .2, 'heart', .2, .95); const e = easeInOut(L.k); cam([x + lerp(-4, -3, e), 3.4, z - lerp(8, 6.5, e)], [x + 2, 4.4, z], 50); },
  [[0, 'hearts', .6], [.3, 'sparkle', .4]]);
// 39 «Also folgte ich ihm eines Nachts»: de noche, me asomo tras una tienda: Jonas se escabulle
shot(76.55, 'P', null, L => { nachtLager_(); const [x, z] = MW(34, 14); const c = put(ich, x - 3.6, 0, z + 3, PI - .6); act(c, L, [[0, { ...GEST.sneak, lean: .3, headY: .3 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  const j = put(jonas, x + 2 + L.lt * 2.4, 0, z - 6, PI / 2 + .3); act(j, L, [[0, { ...walkP(L.T, 1), ...GEST.sneak }]]); cara(j, L.T, { expr: 'happy', mouth: 'smile' });
  cam([x + 9, 4.6, z - 13], [x, 3.4, z - 1], 52); },
  [[0, 'sneak_steps', .6], [.2, 'crickets', .4]]);
// 40 «eines Nachts»: le sigo de puntillas, con el sombrero bajo, por el camino a la luz de la luna
shot(77.50, 'S', null, L => { nachtLager_(); const [x, z] = MW(30, 0); const c = put(ich, x + L.lt * 3, 0, z, PI / 2); act(c, L, [[0, { ...walkP(L.T * .8, 0), ...GEST.sneak }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  const e = easeInOut(L.k); cam([x + L.lt * 3 + lerp(4, 2, e), 3.2, z + 7], [x + L.lt * 3, 3.4, z], 48); },
  [[0, 'tiptoe', .6]]);
// 41 «über die Mauer»: los dos saltan al otro lado de la muralla, bajo la luna (vista desde fuera)
shot(78.28, 'G', null, L => { nachtLager_(); const [x, z] = MW(24, -24); const f = kk(L, 0, .7); const j = put(jonas, x + 3, lerp(MA.WH + .5, 0, f * f), lerp(z - 1, z - 7, f), PI); act(j, L, [[0, { aRx: 2.8, aLx: 2.8, lLx: .6, lRx: -.4 }]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  const c = put(ich, x, WY(), z - 1.4, PI); act(c, L, [[0, { ...GEST.sneak, crouch: .5 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); espadas(c, 'back');
  cam([x + 9, 13, z - 16], [x + 1.6, MA.WH * .72, z], 56); },
  [[0, 'whoosh_down', .6], [.65, 'land', .7]]);
// 42 «bis zum alten Steinbruch»: el viejo Steinbruch a la luz de la luna: la grúa oxidada; nosotros dos pequeños
shot(79.20, 'W', 'slow', L => { bruch_(); const [x, z] = SBW(0, 20); const j = put(jonas, x + 2 + L.lt * 2, 0, z, PI); act(j, L, [[0, walkP(L.T, 1)]]); const c = put(ich, x - 3, 0, z + 6, PI); act(c, L, [[0, GEST.sneak]]); espadas(c, 'back');
  NB('STEINBRUCH', L, .3, 'cyan', .2, .85); const e = easeInOut(L.k); cam([x + lerp(-4, -2, e), lerp(14, 11, e), z + lerp(24, 20, e)], [x + 6, 9, z - 30], 52); },
  [[0, 'wind_night', .6], [.3, 'owl', .5]]);
// ---------- c: Zara, el abrazo, el Knacken, la emboscada (80,42 – 115,29 s) ----------
const ZX = SBX - 2, ZZ = -8;           // dónde espera Zara en el Steinbruch
const HUG = { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: .9, aRe: .9, headX: .1 };
const OPEN = { aLx: .5, aRx: .5, aLz: 1.2, aRz: 1.2, aLe: .2, aRe: .2, headX: -.1 };
function zaraAt(L, x, z, ry, pose = 'idle', o = {}) { const c = put(zara, x, o.y ?? 0, z, ry); act(c, L, [[0, pose]]); cara(c, L.T, { expr: o.expr ?? 'neutral', mouth: o.mouth ?? 'flat', eyes: o.eyes }); return c; }
function yoBusch(L, o = {}) { const c = put(ich, SBX + 10, 0, 12, PI + .5); act(c, L, [[0, o.pose || { ...GEST.sneak, headX: -.05 }]]); cara(c, L.T, { expr: o.expr ?? 'sus', mouth: o.mouth ?? 'flat' }); espadas(c, 'back'); return c; }
const zFace = (z, d, up = 1.6, f = 46) => { const h = hp(z), a = z.root.rotation.y; cam([h.x + Math.sin(a) * d, h.y + up + 1.1, h.z + Math.cos(a) * d], [h.x, h.y + .55, h.z], f); };
const moonCam = (L, d = 11, k = 0) => { const dir = V(-.26, .32, -.91); const c = V(ZX + 3.5 + k, 3, ZZ + d); cam([c.x, c.y, c.z], [c.x + dir.x * 30, c.y + dir.y * 30, c.z + dir.z * 30], 50); };

// 1 «Dort wartete im Mondlicht»: Zara de espaldas, recortada contra una luna enorme
shot(80.42, 'F', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, PI + .2, { headX: -.2 }); const e = easeInOut(L.k); cam([ZX + 3, 2, ZZ + lerp(16, 13, e)], [ZX - 2, 9, ZZ - 10], 54); },
  [[0, 'wind_night', .6], [.2, 'owl', .5]]);
// 2 «eine riesige Löwin»: zoom lento: se da la vuelta; contrapicado: es enorme (LÖWIN)
shot(81.70, 'I', 'slow', L => { bruch_(); const k = easeInOut(kk(L, 0, .6)); const z = zaraAt(L, ZX, ZZ, lerp(PI + .2, .2, k), { headX: -.1, aLx: .1 }, { expr: 'sus', mouth: 'flat' }); glow(z);
  NB('LÖWIN', L, .5, 'gold', .2, 1); const e = easeIn(L.k); cam([ZX + 1, lerp(1.2, 1.6, e), ZZ + lerp(10, 7.5, e)], [ZX, 6.4, ZZ], 54); },
  [[.1, 'r_lion_growl', .7], [.3, 'growl_low', .5]]);
// 3 «auf ihn.»: Jonas llega corriendo, saludando; Zara le espera
shot(82.90, 'S', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .5, 'idle', { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 9 - L.lt * 2.6, 0, ZZ + 6, -PI / 2 - .5); act(j, L, [[0, { ...walkP(L.T, 1), aRx: 2.8, aRz: .4 + Math.sin(L.T * 9) * .3 }]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  cam([ZX + 13, 4.6, ZZ + 15], [ZX + 3, 4, ZZ + 2], 50); },
  [[0, 'footsteps_grass', .6], [.3, 'hey', .5]]);
// 4 «Jonas hatte»: Jonas sonríe, mirándola de cerca
shot(84.22, 'B', null, L => { bruch_(); const j = put(jonas, ZX + 1.6, 0, ZZ + 1.6, PI + .7); act(j, L, [[0, { headX: -.2, aLx: .3 }]]); cara(j, L.T, { expr: 'joy', mouth: 'grin' }); zaraAt(L, ZX, ZZ, .7, 'idle', { expr: 'happy', mouth: 'smile' });
  cam([ZX - 5.5, 5.2, ZZ + lerp(4.5, 5, L.k)], [ZX + 1.4, 5, ZZ + 1.4], 46); },
  [[0, 'sigh_happy', .5]]);
// 5 «eine Freundin»: nariz con nariz, corazones (FREUNDIN)
shot(85.06, 'Z', 'punch', L => { bruch_(); const j = put(jonas, ZX + 1.5, 0, ZZ + 1.4, -PI / 2 - .7); act(j, L, [[0, { headX: -.25, lean: .1 }]]); cara(j, L.T, { eyes: 'closed', mouth: 'smile' }); const z = zaraAt(L, ZX, ZZ, .85, { headX: .2, lean: .1 }, { eyes: 'closed', mouth: 'smile' });
  for (let i = 0; i < 4; i++) badge3('heart', '', V(ZX + .8 + Math.sin(i * 2) * 1.2, 7.4 + ((L.lt * .8 + i / 4) % 1) * 3, ZZ + .8), 1, .38);
  NB('FREUNDIN', L, .1, 'heart', .2, .95); const e = easeOut(L.k); cam([ZX - lerp(6, 5.4, e), 5.6, ZZ + 5], [ZX + .7, 5.4, ZZ + .7], 50); },
  [[0, 'hearts', .7], [.2, 'kiss', .4]]);
// 6 «Bruder wurde»: yo, escondido tras un arbusto, con cara de no creérmelo
shot(86.06, 'W', null, L => { bruch_(); const c = yoBusch(L, { expr: 'sus', mouth: 'flat' }); onFace(c, 6, -.2, -.3, 44, L.k, 5.4); },
  [[0, 'hmm_m', .6], [.3, 'leaves', .4]]);
// 7 «von einer Katze gerizzt»: Zara le guiña un ojo a Jonas y él se derrite (GERIZZT)
shot(86.78, 'R', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .6, { aRx: .6, headZ: .15 }, { expr: 'smug', mouth: 'smile', eyes: at(L, .3) ? 'wink' : undefined });
  const j = put(jonas, ZX + 2, 0, ZZ + 2, -PI / 2 - .8); act(j, L, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, lean: -.2 * kk(L, .3, .8) }]]); cara(j, L.T, { eyes: 'happy', mouth: 'open_smile' });
  NB('GERIZZT', L, .3, 'red', .2, 1); const e = easeOut(L.k); cam([ZX - 4, 4.8, ZZ + lerp(10, 9, e)], [ZX + 1, 4.8, ZZ + 1], 50); },
  [[.3, 'wink', .7], [.4, 'boing', .5]]);
// 8 «Sie hieß Zara»: retrato de Zara (ZARA)
shot(88.10, 'C', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .2, { headY: .15 }, { expr: 'neutral', mouth: 'smile' }); tag(z, 'ZARA', kk(L, .1, .4), 2.8); onFace(z, 6, -.5, -.3, 46, L.k, 5); },
  [[.1, 'pop', .6], [.15, 'purr', .5]]);
// 9 «und heute Nacht»: plano general del Steinbruch: nubes que tapan la luna, la grúa
shot(88.82, 'G', null, L => { bruch_(4); zaraAt(L, ZX, ZZ, .2, { headY: Math.sin(L.T * 2) * .4 }, { expr: 'sus' }); const e = easeInOut(L.k); cam([ZX + lerp(22, 18, e), 18, ZZ + 30], [ZX + 8, 8, ZZ - 14], 52); },
  [[0, 'wind_night', .6], [.3, 'metal_creak', .4]]);
// 10 «war sie unruhig»: Zara camina de un lado a otro, mira alrededor
shot(89.76, 'P', null, L => { bruch_(); const ph = (L.lt * .9) % 1, dx = Math.sin(ph * PI * 2) * 2.4; const z = zaraAt(L, ZX + dx, ZZ, Math.cos(ph * PI * 2) > 0 ? PI / 2 : -PI / 2, walkP(L.T, 1), { expr: 'worried', mouth: 'grimace' }); z.root.rotation.y += Math.sin(L.T * 3) * .3;
  NB('UNRUHIG', L, .2, 'red', .2, .9); cam([ZX + 1, 4.6, ZZ + 11], [ZX, 4.6, ZZ], 50); },
  [[0, 'steps_heavy', .5], [.4, 'growl_low', .5]]);
// 11 «Ihr Schwanz zuckte»: primer plano de la cola: se sacude a tirones
shot(90.76, 'S', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, PI - .6, 'idle', { expr: 'worried' }); z._tail = 1; z.tailT(L.T, 2.4, 22);
  cam([ZX - 3, 3.2, ZZ + 9], [ZX + .2, 2.8, ZZ + 1], 48); },
  [[.05, 'twitch', .7], [.4, 'twitch', .6], [.7, 'twitch', .6]]);
// 12 «immer wieder»: le tiembla el ojo; la cola otra vez
shot(91.68, 'F', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, { headX: Math.sin(L.T * 40) * .03 }, { expr: 'angry', mouth: 'grimace', eyes: Math.sin(L.T * 26) > .5 ? 'closed' : undefined }); z._tail = 1; z.tailT(L.T, 2.4, 22); glow(z);
  onFace(z, 3.6, 0, .3, 40, L.k, 3.2); },
  [[0, 'twitch', .6], [.3, 'heartbeat', .6]]);
// 13 «Jonas rannte zu ihr»: Jonas corre hacia ella por el Steinbruch (travelling lateral)
shot(92.42, 'W', null, L => { bruch_(); const j = corre(jonas, L, ZX + 14, ZZ + 3, -PI / 2, 8, 1, { expr: 'joy', mouth: 'open_smile' }); zaraAt(L, ZX, ZZ, PI / 2 + .3, 'idle', { expr: 'neutral' });
  const px = ZX + 14 - L.lt * 8; cam([px + 2, 4, ZZ + 12], [px - 1, 3.6, ZZ + 2], 50); },
  [[0, 'run_grass', .7], [.2, 'laugh_m', .4]]);
// 14 «und sie öffnete ihre Arme»: zoom lento: Zara abre los brazos; las garras brillan a la luz de la luna
shot(93.50, 'I', 'slow', L => { bruch_(); const k = easeOut(kk(L, 0, .7)); const z = zaraAt(L, ZX, ZZ, .3, { ...OPEN, aLz: lerp(.1, 1.2, k), aRz: lerp(.1, 1.2, k) }, { expr: 'happy', mouth: 'smile' });
  const j = put(jonas, ZX + 3, 0, ZZ + 5, PI + .5); act(j, L, [[0, runP(L.T, 1)]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  const e = easeIn(L.k); cam([ZX - 6, lerp(5, 5.4, e), ZZ + lerp(16, 11, e)], [ZX, 5, ZZ], 50); },
  [[.1, 'cloth_whoosh', .5], [.5, 'creepy_ting', .6]]);
// 15 «„Jonas, nicht!“»: golpe de zoom: salgo del arbusto gritando, la mano extendida
shot(95.05, 'Z', 'punch', L => { bruch_(); const c = yoBusch(L, { pose: { aRx: 1.6, aRe: .1, lean: .3, aLx: .3 }, expr: 'shock', mouth: 'scream' }); onFace(c, 4.6, -.3, .3, 44, L.k, 3.8); NB('NICHT!', L, .2, 'red', .2, 1.1); },
  [[0, 'leaves', .6], [.1, 'shout_m', .7]]);
// 16 «schrie ich»: plano general: yo de pie entre los arbustos; Jonas ya está en sus brazos
shot(96.16, 'B', null, L => { bruch_(); const c = yoBusch(L, { pose: { aRx: 1.6, lean: .3 }, expr: 'shock', mouth: 'scream' }); const z = zaraAt(L, ZX, ZZ, .3, OPEN, { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 1, 0, ZZ + 1.6, PI + .3); act(j, L, [[0, HUG]]);
  cam([SBX + 15, 9, 22], [ZX + 2, 3, ZZ], 52); },
  [[0, 'shout_far', .6], [.3, 'wind', .4]]);
// 17 «Aber es war zu spät»: los brazos se cierran alrededor de Jonas
shot(96.79, 'R', null, L => { bruch_(); const k = easeInOut(kk(L, 0, .6)); const z = zaraAt(L, ZX, ZZ, .3, { aLx: lerp(.5, 1.3, k), aRx: lerp(.5, 1.3, k), aLz: lerp(1.2, -.5, k), aRz: lerp(1.2, -.5, k), aLe: .9 * k, aRe: .9 * k }, { expr: 'happy', mouth: 'smile' });
  const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]); cara(j, L.T, { eyes: 'happy', mouth: 'smile' });
  cam([ZX - 6, 4.6, ZZ + 6], [ZX + .3, 4.4, ZZ + .6], 50); },
  [[.3, 'hug', .7], [.5, 'sad_tone', .4]]);
// 18 «Sie umarmte ihn»: el abrazo, de cerca: Jonas feliz sobre su hombro
shot(97.93, 'P', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { eyes: 'closed', mouth: 'smile' }); const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]); cara(j, L.T, { eyes: 'happy', mouth: 'smile' });
  const e = easeInOut(L.k); cam([ZX + lerp(7, 6, e), 8, ZZ - 6], [ZX + .5, 5.6, ZZ + 1.4], 46); },
  [[0, 'cloth', .5], [.2, 'purr', .5]]);
// 19 «und für eine Sekunde»: zoom lento a la cara de Zara: los ojos se le humedecen
shot(99.06, 'G', 'slow', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { expr: 'sad', mouth: 'flat' }); const j = put(jonas, ZX + 2, 0, ZZ + .9, PI + .7); act(j, L, [[0, HUG]]);
  zFace(z, lerp(7, 5, easeIn(L.k)), 1.7, 44); },
  [[0, 'heartbeat_soft', .6]]);
// 20 «ich schwöre»: yo entorno los ojos, sin creérmelo
shot(100.02, 'S', null, L => { bruch_(); const c = yoBusch(L, { pose: { lean: .1, headX: .05 }, expr: 'sus', mouth: 'flat' }); onFace(c, 5.2, -.2, .3, 42, L.k, 4.6); },
  [[0, 'hmm', .5]]);
// 21 «weinte sie»: una lágrima le cae por la mejilla
shot(101.13, 'C', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { expr: 'cry', mouth: 'wavy' }); const j = put(jonas, ZX + 2, 0, ZZ + .9, PI + .7); act(j, L, [[0, HUG]]); tears(z, L.T);
  zFace(z, lerp(5.4, 4.8, L.k), 1.6, 40); },
  [[0, 'sob', .5], [.2, 'drip', .5]]);
// 22 «Dann hörte ich»: silencio: yo levanto la cabeza, la mano en la oreja
shot(101.78, 'F', null, L => { bruch_(); const c = yoBusch(L, { pose: 'listen', expr: 'worried', mouth: 'flat' }); onFace(c, 5.6, -.2, .5, 44, L.k, 5); },
  [[0, 'silence_tick', .5]]);
// 23 «ein Knacken»: KNACK: el abrazo se aprieta de golpe, la pantalla tiembla
shot(102.44, 'Z', 'punch', L => { bruch_(); const k = at(L, .15) ? 1 : 0; const z = zaraAt(L, ZX, ZZ, .3, { ...HUG, aLz: -.5 - k * .3, aRz: -.5 - k * .3, aLe: .9 + k * .5, aRe: .9 + k * .5 }, { expr: 'angry', mouth: 'grimace', eyes: 'closed' }); const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]);
  TINT = `rgba(0,0,0,${.35 * k})`; NB('KNACK!', L, .15, 'red', .2, 1.3); const sh = k * Math.sin(L.T * 80) * .15 * (1 - kk(L, .15, .6)); cam([ZX - 5 + sh, 5 + sh, ZZ + 8], [ZX + .3, 4.6, ZZ + .6], 46); },
  [[.13, 'bones_crack', 1], [.15, 'impact', .7]]);
// 24 «Als sie ihn endlich losließ»: desde detrás de Zara: abre los brazos despacio
shot(103.12, 'W', null, L => { bruch_(); const k = easeInOut(kk(L, .1, 1)); const z = zaraAt(L, ZX, ZZ, .3, { aLx: lerp(1.3, .3, k), aRx: lerp(1.3, .3, k), aLz: lerp(-.5, .5, k), aRz: lerp(-.5, .5, k), aLe: .9 * (1 - k), aRe: .9 * (1 - k) }, { expr: 'neutral', mouth: 'flat' }); glow(z);
  const e = easeInOut(L.k); cam([ZX - 3.6, 6.4, ZZ - lerp(7, 6, e)], [ZX + 1, 4, ZZ + 2], 50); },
  [[0, 'cloth_slide', .6], [.4, 'tension_low', .5]]);
// 25 «fehlte die Hälfte von Jonas»: solo quedan las piernas de Jonas, de pie… y se caen
shot(104.89, 'C', 'slow', L => { bruch_(); jonas.spine.visible = false; const f = easeIn(kk(L, .8, 1.3)); const j = put(jonas, ZX + .9, 0, ZZ + 2.2, PI + .3); act(j, L, [[0, 'idle']]); j.root.rotation.x = -f * 1.4;
  zaraAt(L, ZX - .6, ZZ - .6, .3, { aLx: .3, aRx: .3, aLz: .5, aRz: .5 }, { expr: 'neutral', mouth: 'flat' }); NB('1/2', L, .3, 'red', .2, 1.2);
  const e = easeInOut(L.k); cam([ZX + 4.6, lerp(3.4, 2.8, e), ZZ + lerp(10, 8.5, e)], [ZX + .6, 2.4, ZZ + 1.4], 50); },
  [[.2, 'tension_str', .6], [.85, 'thud', .7]]);
// 26 «„Oh mein Gott“, flüsterte ich»: me tapo la boca, temblando
shot(106.39, 'R', null, L => { bruch_(); const c = yoBusch(L, { pose: { ...GEST.hands_face, crouch: .2 + Math.sin(L.T * 30) * .02 }, expr: 'shock', mouth: 'o' }); sweat(c, L.T); onFace(c, 5.4, -.2, -.3, 44, L.k, 4.8); },
  [[0, 'gasp', .7], [.4, 'whisper', .5]]);
// 27 «„Sie hat Jonas gefressen!“»: Zara se relame; señalo horrorizado (GEFRESSEN)
shot(108.17, 'B', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .5, { aRx: .4, headX: -.1 }, { expr: 'smug', mouth: Math.sin(L.T * 9) > 0 ? 'smirk' : 'smile' });
  NB('GEFRESSEN!', L, .3, 'red', .2, 1); onFace(z, 5, -.2, .3, 44, L.k, 4.4); },
  [[0, 'gulp_long', .7], [.3, 'munch', .5]]);
// 28 «Zara zuckte»: Zara se convulsiona, los ojos le brillan
shot(109.55, 'G', null, L => { bruch_(); const s = Math.sin(L.T * 45); const z = zaraAt(L, ZX, ZZ, .3, { lean: .25 + s * .08, twist: s * .15, aLx: .6 + s * .3, aRx: .6 - s * .3, crouch: .2, headX: s * .15 }, { expr: 'angry', mouth: 'grimace' }); glow(z); z._tail = 1; z.tailT(L.T, 2, 30);
  cam([ZX + 2 + s * .08, 4.4, ZZ + 9], [ZX, 4.2, ZZ], 48); },
  [[0, 'twitch', .7], [.2, 'growl', .6]]);
// 29 «und fing an zu brüllen»: Zara ruge a la luna: onda de polvo, la cámara tiembla
shot(110.41, 'Z', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, { headX: -.6, aLx: 1.2, aRx: 1.2, aLz: .8, aRz: .8, lean: -.3 }, { expr: 'angry', mouth: 'scream' }); glow(z); dust(V(ZX, 0, ZZ), L.t0 + .1, L.T, 12, .6); rayos(L, .4);
  NB('ROAAAR', L, .1, 'red', .2, 1.1); const sh = Math.sin(L.T * 70) * .12; cam([ZX + 1 + sh, 1.8 + sh, ZZ + 12], [ZX, 6.4, ZZ], 54); },
  [[0, 'roar', 1], [.05, 'r_lion_growl', .7], [.1, 'rumble', .5]]);
// 30 «Dann raschelte es in den Büschen»: los arbustos del borde se sacuden
shot(111.58, 'S', null, L => { bruch_(); const N = [6, 7, 8, 9, 10]; N.forEach((n, i) => { const g = SB.BUSH[n]; const k = at(L, .1 + i * .2) ? 1 : 0; g.rotation.set(Math.sin(L.T * 40 + i) * .12 * k, 0, Math.sin(L.T * 37 + i) * .12 * k); });
  const e = easeInOut(L.k); cam([SBX + lerp(-6, 4, e), 4.4, -6], [SBX, 2.6, -30], 52); },
  [[.1, 'leaves', .7], [.5, 'crouch_leaves', .6], [.9, 'twig_snap', .6]]);
// 31 «und da war es»: ojos brillantes en la oscuridad entre los arbustos
shot(112.98, 'P', null, L => { bruch_(3); [WOLF[1], WOLF[2], WOLF[3], WOLF[4], ADLER[0]].forEach((w, i) => { const a = PI * (.38 + i * .06); bestie(w, L, SBX + Math.cos(a) * 46, -Math.sin(a) * 37 + 6, Math.atan2(-Math.cos(a), Math.sin(a) - .2), i, { mouth: 'flat' }); glow(w); });
  const e = easeIn(L.k); cam([SBX + 2, 4.8, lerp(-10, -14, e)], [SBX + 2, 4.6, -30], 46); },
  [[0, 'creepy_ting', .6], [.2, 'growl_low', .8]]);
// 32 «ein Hinterhalt»: plano grande: lobos, águilas, serpientes salen de los arbustos y me rodean (HINTERHALT)
shot(114.20, 'I', null, L => { bruch_(); const c = yoBusch(L, { pose: GUARD, expr: 'shock', mouth: 'o' }); espadas(c, 'up'); c.root.position.set(SBX + 2, 0, 4); c.root.rotation.y = PI;
  [WOLF[1], WOLF[2], SNAKE[0], WOLF[3], ADLER[1], SNAKE[1], WOLF[4]].forEach((w, i) => { const a = PI * (.15 + i * .12), r = lerp(16, 11, easeOut(L.k)); bestie(w, L, SBX + 2 + Math.cos(a) * r, 4 - Math.sin(a) * r, Math.atan2(-Math.cos(a), Math.sin(a)), i); });
  NB('HINTERHALT', L, .1, 'red', .2, .95); const e = easeOut(L.k); cam([SBX + 2, lerp(16, 13, e), 19], [SBX + 2, 1.5, -2], 54); },
  [[0, 'growl', .9], [.2, 'wings_flap', .5], [.4, 'tension_hit', .7]]);
// ---------- d: la emboscada y la gran pelea; el lobo en la grúa (115,29 – 166,54 s) ----------
const IX = SBX + 2, IZ = 4;                   // dónde peleo en el Steinbruch
const KX = SBX + 30, KZ = -24, KTOP = 37.25;  // la grúa: torre y altura del brazo
function ring(L, list, r, o = {}) { list.forEach((w, i) => { const a = (o.a0 ?? .1) * PI + i / list.length * PI * (o.span ?? 2); const x = IX + Math.cos(a) * r, z = IZ - Math.sin(a) * r; bestie(w, L, x, z, Math.atan2(IX - x, IZ - z), i, o); }); }
const PACK = () => [WOLF[1], WOLF[2], WOLF[3], WOLF[4], WOLF[5], SNAKE[0], SNAKE[1], ADLER[0], ADLER[1], RHINO[0]];

// 1 «Wölfe,»: tres lobos salen de la oscuridad, enseñando los dientes
shot(115.29, 'Z', 'punch', L => { bruch_(); [WOLF[1], WOLF[2], WOLF[3]].forEach((w, i) => { const c = bestie(w, L, IX - 3 + i * 3, IZ - 10 + kk(L, 0, .5) * 2 + (i === 1 ? 1 : 0), 0, i); c.jaw(.7); });
  cam([IX, 4, IZ - 1], [IX, 4, IZ - 9], 52); },
  [[0, 'growl', .9]]);
// 2 «Adler,»: águilas que aterrizan con las alas abiertas
shot(115.85, 'W', null, L => { bruch_(); [ADLER[0], ADLER[1]].forEach((a, i) => { const k = easeOut(kk(L, 0, .4)); const c = put(a, IX - 2.4 + i * 4.8, lerp(5, 0, k), IZ - 8, 0); act(c, L, [[0, { aLz: 1.4 + Math.sin(L.T * 20) * .3 * (1 - k), aRz: 1.4 - Math.sin(L.T * 20) * .3 * (1 - k), lLx: .3 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); glow(c); });
  cam([IX, 5.4, IZ + 5], [IX, 5, IZ - 8], 54); },
  [[0, 'wings_flap', .8], [.35, 'land', .5]]);
// 3 «Schlangen, Nashörner.»: serpientes sacando la lengua; detrás dos rinocerontes enormes
shot(116.41, 'S', null, L => { bruch_(); [SNAKE[0], SNAKE[1]].forEach((s, i) => bestie(s, L, IX - 2.4 + i * 4.8, IZ - 7, 0, i, { mouth: 'o' })); [RHINO[0], RHINO[1]].forEach((r, i) => bestie(r, L, IX - 5 + i * 10, IZ - 15, 0, i + 2));
  const e = easeInOut(L.k); cam([IX + lerp(-2, 2, e), 4.4, IZ + 2], [IX, 5.6, IZ - 10], 54); },
  [[0, 'steam', .5], [.5, 'heavy_step', .8], [.8, 'heavy_step', .7]]);
// 4 «Über dreißig Tiere»: plano cenital: más de treinta animales me rodean (30+)
shot(117.72, 'R', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, null, { expr: 'shock', mouth: 'o' });
  ring(L, PACK(), 11, { span: 2 }); crowdBox(L, IX - 18, IX + 18, IZ - 22, IZ - 14, 6, 3, { list: [...BAER, ...BIBER, ...SCHAF.slice(0, 1)], mode: 'scared' });
  NB('30+', L, .1, 'num', .2, 1.3); const e = easeInOut(L.k); cam([IX + 3, lerp(34, 28, e), IZ + 12], [IX, 0, IZ - 2], 54); },
  [[0, 'growl_low', .8], [.2, 'crowd_tense', .5]]);
// 5 «krochen aus der Dunkelheit»: contrapicado a ras de suelo: serpientes y lobos se arrastran desde las sombras
shot(118.78, 'B', null, L => { bruch_(3); [SNAKE[2], WOLF[4], SNAKE[3]].forEach((s, i) => { const c = put(s, IX - 3 + i * 3, 0, IZ - 12 + L.lt * 2.6, 0); act(c, L, [[0, { crouch: .7, lean: .9, aLx: 1.6 + Math.sin(L.T * 6 + i) * .4, aRx: 1.6 - Math.sin(L.T * 6 + i) * .4, headX: -.6, lLk: 1.2, lRk: 1.2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); glow(c); zunge(c, L); });
  cam([IX, 2, IZ + 3], [IX, 2.4, IZ - 10], 54); },
  [[0, 'crawl', .7], [.4, 'steam', .4]]);
// 6 «Der größte Wolf»: zoom lento: el lobo jefe avanza entre los demás
shot(120.15, 'I', 'slow', L => { bruch_(); const b = bestie(boss, L, IX, IZ - 9 + L.k * 1.6, 0, 0, { pose: () => walkP(L.T * .6, 0), mouth: 'flat' }); [WOLF[1], WOLF[2]].forEach((w, i) => bestie(w, L, IX + (i ? 4 : -4), IZ - 11, 0, i + 1));
  const e = easeIn(L.k); cam([IX + 1.4, lerp(3, 4, e), IZ + lerp(4, 0, e)], [IX, 7.4, IZ - 8], 54); },
  [[0, 'heavy_step', .8], [.5, 'heavy_step', .8], [.3, 'growl_low', .6]]);
// 7 «starrte mich mit seinen»: el lobo me mira fijamente; yo en primer término
shot(121.07, 'F', null, L => { bruch_(); const b = bestie(boss, L, IX, IZ - 6, 0, 0, { pose: () => ({ headX: .15, aLx: .2, aRx: .2 }), mouth: 'flat', expr: 'angry' }); const c = yo(L, IX + .6, 0, IZ + 1, PI, null);
  cam([IX + 2.6, 6.6, IZ + 6], [IX - .4, 7, IZ - 6], 48); },
  [[0, 'tension_low', .6]]);
// 8 «glühenden gelben Augen an»: ojos amarillos que se encienden, primerísimo plano
shot(121.99, 'C', 'punch', L => { bruch_(3); const b = bestie(boss, L, IX, IZ - 6, 0, 0, { pose: () => ({ headX: .1 }), mouth: 'flat', expr: 'angry' }); glow(b, at(L, .2)); if (b.props.glowM) b.props.glowM.color.setRGB(1.6, 1.3, .2);
  const h = hp(b); cam([h.x, h.y + 1.2, h.z + 7 - L.k * 1.2], [h.x, h.y + 1.1, h.z], 34); },
  [[.2, 'creepy_ting', .8], [.25, 'magic_hit', .5]]);
// 9 «„Der berühmte Schwertkämpfer“»: el lobo habla, la mandíbula se mueve
shot(123.84, 'P', null, L => { bruch_(); const b = bestie(boss, L, IX, IZ - 6, .15, 0, { pose: () => ({ aRx: 1.2, aRe: .6, aRz: .2, headX: .05 }), expr: 'smug' }); knurr(b, L, 123.84, 125.8); talk(b, L.T, 123.84, 125.8, 'smug');
  const h = hp(b); cam([h.x + 3, h.y - 1, h.z + 9], [h.x, h.y - .6, h.z], 48); },
  [[0, 'growl_low', .5]]);
// 10 «der Mauer!“, knurrte er»: los dos frente a frente, de perfil
shot(125.28, 'G', null, L => { bruch_(); const b = bestie(boss, L, IX - 4, IZ, PI / 2, 0, { pose: () => ({ aRx: .4, lean: .2, headX: .1 }), mouth: 'grimace' }); knurr(b, L, 125.28, 126.45); const c = yo(L, IX + 4, 0, IZ, -PI / 2, null, { sw: 'back' });
  const e = easeInOut(L.k); cam([IX + lerp(-1, 1, e), 5.6, IZ + 22], [IX, 5, IZ], 50); },
  [[.5, 'growl', .9]]);
// 11 «„Heute Nacht gehört dein Kopf“»: me señala la cabeza con una garra
shot(126.90, 'Z', null, L => { bruch_(); const b = bestie(boss, L, IX - 4, IZ, PI / 2, 0, { pose: () => ({ aRx: 1.6, aRe: .1, lean: .25 }), expr: 'angry' }); knurr(b, L, 126.90, 128.34); talk(b, L.T, 126.9, 128.34, 'angry');
  const c = yo(L, IX + 3, 0, IZ, -PI / 2, null, { sw: 'back', expr: 'neutral' }); cam([IX - 6, 7.4, IZ + 5.4], [IX + .5, 6, IZ], 46); },
  [[0, 'growl_low', .6]]);
// 12 «„dein Kopf uns!“»: primer plano de la garra apuntándome a la cara (DEIN KOPF)
shot(127.84, 'R', 'punch', L => { bruch_(); const b = bestie(boss, L, IX - 3.2, IZ, PI / 2, 0, { pose: () => ({ aRx: 1.6, aRe: .1, lean: .3 }), expr: 'angry' }); knurr(b, L, 127.84, 128.8); const c = yo(L, IX + 3, 0, IZ, -PI / 2, null, { sw: 'back', expr: 'smug', mouth: 'flat' });
  NB('DEIN KOPF', L, .1, 'red', .2, 1); cam([IX + lerp(1.4, .8, L.k), 6.6, IZ + 9], [IX + .4, 5.8, IZ], 48); },
  [[0, 'impact_soft', .6], [.2, 'growl', .7]]);
// 13 «Ich zog beide Schwerter»: saco las dos espadas: chispas
shot(129.09, 'W', null, L => { bruch_(); const k = easeOut(kk(L, .05, .4)); const c = yo(L, IX + 3, 0, IZ, -PI / 2, k < .5 ? { aRx: 3, aLx: 3, aRe: 1.6, aLe: 1.6 } : GUARD(L.T), { sw: k < .5 ? 'back' : 'up', expr: 'determined' });
  FUNK.arc(0, 16, V(IX + 3, 7, IZ), V(IX + 3, 3, IZ + 1.5), (L.lt - .3) * 2, { h: 1.5, w: 2, size: .25 }); const e = easeOut(L.k); cam([IX + 5.4, 4.6, IZ + lerp(9, 7.5, e)], [IX + 3, 4.2, IZ], 48); },
  [[.1, 'whoosh', .7], [.3, 'metal_hit', .8], [.35, 'sparks', .5]]);
// 14 «„Heute selbstbewusst?“»: sonrío de medio lado, con las espadas listas
shot(130.27, 'S', null, L => { bruch_(); const c = yo(L, IX + 3, 0, IZ, -PI / 2 - .4, GUARD); talk(c, L.T, 130.27, 131.6, 'smug'); onFace(c, 5, -.1, .4, 44, L.k, 4.4); },
  [[0, 'metal_hit', .3], [.3, 'chuckle_m', .5]]);
// 15 «sagte ich»: al lobo se le eriza el pelo de rabia
shot(131.71, 'F', null, L => { bruch_(); const b = bestie(boss, L, IX - 3.2, IZ, PI / 2 + .3, 0, { pose: () => ({ lean: .3, crouch: .2, aLx: .8, aRx: .8, headX: Math.sin(L.T * 30) * .03 }), expr: 'angry', mouth: 'grimace' }); b.jaw(.4);
  const h = hp(b); cam([h.x + 6, h.y, h.z + 7], [h.x, h.y + .2, h.z], 46); },
  [[0, 'growl', .8]]);
// 16 «„Dann pariere das!“»: golpe de zoom: giro las espadas y apunto (PARIERE DAS)
shot(132.45, 'I', 'punch', L => { bruch_(); const c = yo(L, IX + 3, 0, IZ, -PI / 2 - .3, { ...GUARD(L.T), aRx: 1.6, aRe: .1, aRz: -.1, lean: .2 }); talk(c, L.T, 132.45, 133.1, 'determined'); slash(0, V(IX + 1.5, 5, IZ), 4, L.lt * 9, .05, L.lt, 0xbfefff);
  NB('PARIERE DAS!', L, .2, 'big', .2, .85); const e = easeOut(L.k); cam([IX - 3, 5, IZ + lerp(8, 6, e)], [IX + 2, 4.6, IZ], 46); },
  [[0, 'whoosh', .7], [.2, 'determined_hit', .8]]);
// 17 «Alle griffen gleichzeitig an»: plano cenital: todos saltan a la vez hacia mí
shot(133.58, 'B', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD); const r = lerp(10, 3.4, easeIn(kk(L, .1, 1))); ring(L, PACK(), r, { span: 2, pose: (T, i) => ({ ...PROWL(T, i), aLx: 2.6, aRx: 2.6, lean: .6 }) });
  PACK().forEach((w, i) => { w.root.position.y = Math.sin(kk(L, .1 + i * .02, 1) * PI) * 2.4; });
  rayos(L, .5); cam([IX + 1, lerp(24, 20, L.k), IZ + 4], [IX, 0, IZ], 56); },
  [[0, 'growl', 1], [.1, 'crowd_run', .6], [.3, 'wings_flap', .5]]);
// 18 «Die Schlangen spuckten ihr Gift»: las serpientes escupen gotas verdes
shot(135.27, 'G', null, L => { bruch_(); [SNAKE[0], SNAKE[1], SNAKE[2]].forEach((s, i) => { const c = bestie(s, L, IX - 5 + i * 5, IZ - 8, Math.atan2(-(i - 1) * 5, 12), i, { mouth: 'o', pose: () => ({ lean: -.2, headX: -.2, aLx: .6, aRx: .6 }) }); const h = hp(c);
    spray(GIFT.slice(i * 10), 10, V(h.x, h.y + .4, h.z + .8), L.lt, { t0: .2 + i * .1, v: 3, up: 4, spread: .3, seed: i + 3 }); });
  cam([IX + 6, 4.4, IZ + 4], [IX, 4.6, IZ - 7], 52); },
  [[.2, 'spit', .8], [.3, 'spit', .7], [.4, 'spit', .7]]);
// 19 «aber ich wusste schon»: mis ojos tranquilos, primerísimo plano
shot(136.83, 'P', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD, { expr: 'neutral' }); onFace(c, 3.4, .25, 0, 34, L.k, 3); },
  [[0, 'heartbeat_soft', .6], [.3, 'shimmer', .4]]);
// 20 «wo es landen würde»: cámara lenta: líneas de puntos marcan dónde caerá cada gota
shot(137.65, 'C', 'slow', L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD, { expr: 'determined' }); const P = [[-2, -2], [1.6, -1.4], [-1, 2], [2.2, 1.8], [0, -3.4], [-2.6, .6]];
  P.forEach(([dx, dz], i) => { const f = (L.lt * .5 + i * .15) % 1; const g = GIFT[i]; show(g, IX + dx * 1.4 + (1 - f) * 3, 6 * (1 - f * f), IZ + dz * 1.4 - (1 - f) * 4, 0); });
  FX2D.push(cx => { cx.save(); cx.setLineDash([14, 12]); cx.lineWidth = 6; cx.strokeStyle = 'rgba(122,240,58,.9)'; P.forEach(([dx, dz]) => { const a = proj(V(IX + dx * 1.4 + 3, 6, IZ + dz * 1.4 - 4)), b = proj(V(IX + dx * 1.4, 0, IZ + dz * 1.4)); if (a[2] >= 1 || b[2] >= 1) return; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.quadraticCurveTo((a[0] + b[0]) / 2, a[1], b[0], b[1]); cx.stroke(); }); cx.restore(); });
  const e = easeInOut(L.k); orb(e, V(IX, 2.6, IZ), null, [13, .3, .5, 50], [12, -.3, .55, 50]); },
  [[0, 'slowmo', .6], [.2, 'sparkle', .4]]);
// 21 «und trat genau dazwischen»: doy un paso exacto entre las gotas que caen
shot(138.37, 'S', null, L => { bruch_(); const k = easeInOut(kk(L, .1, .6)); const c = yo(L, IX + k * 1.4, 0, IZ - k * .4, PI + .3, { ...GUARD(L.T), lLx: .7 * Math.sin(k * PI), lRx: -.3 }, { expr: 'smug', mouth: 'smile' });
  [[-1, -1], [2.6, -1.4], [0, 1.6], [3, 1.2]].forEach(([dx, dz], i) => { const f = kk(L, .1 + i * .08, .5 + i * .08); if (f < 1) show(GIFT[i], IX + dx, 6 * (1 - f), IZ + dz, 0); else dust(V(IX + dx, 0, IZ + dz), L.t0 + .5 + i * .08, L.T, 3, .3); });
  cam([IX + 1, 3.4, IZ + 9], [IX + .8, 3, IZ], 50); },
  [[.15, 'step', .6], [.5, 'splat', .6], [.6, 'sizzle', .6]]);
// 22 «dazwischen»: el veneno chisporrotea en el suelo, a mi alrededor; yo intacto
shot(139.31, 'R', null, L => { bruch_(); const c = yo(L, IX + 1.4, 0, IZ - .4, PI + .3, GUARD, { expr: 'smug', mouth: 'smile' }); [[-1, -1], [2.6, -1.4], [0, 1.6], [3, 1.2]].forEach(([dx, dz], i) => { show(GIFT[i], IX + dx, .1, IZ + dz, 0); GIFT[i].scale.set(2.4, .2, 2.4); });
  FUNK.arc(0, 20, V(IX, 0, IZ), V(IX + 1, .5, IZ), (L.lt % .5) * 2, { h: 1, w: 4, size: .2 }); const e = easeOut(L.k); cam([IX - 4, lerp(8, 6, e), IZ + 6], [IX + 1, 1.6, IZ], 50); },
  [[0, 'sizzle', .7]]);
// 23 «Die Adler stürzten sich»: las águilas se lanzan en picado desde el cielo
shot(140.11, 'W', null, L => { bruch_(); [ADLER[0], ADLER[1], ADLER[2]].forEach((a, i) => { const f = kk(L, i * .1, 1); const c = put(a, IX - 6 + i * 4 + f * 4, 22 - f * 16, IZ - 14 + f * 12, PI / 2 + .3); act(c, L, [[0, { aLz: .5, aRz: .5, aLx: 2.6, aRx: 2.6, lean: 1 }]]); c.root.rotation.x = .8; cara(c, L.T, { expr: 'angry', mouth: 'scream' }); glow(c); });
  cam([IX + 8, 5, IZ + 10], [IX - 2, 14, IZ - 6], 56); },
  [[0, 'whoosh_down', .8], [.3, 'wings_flap', .6], [.4, 'shout_angry', .4]]);
// 24 «auf meinen Rücken»: vienen por mi espalda; yo de frente a cámara sin moverme
shot(141.15, 'Z', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, 0, GUARD, { expr: 'neutral' }); [ADLER[0], ADLER[1]].forEach((a, i) => { const f = kk(L, 0, 1); const cc = put(a, IX + (i ? 2.6 : -2.6), 8 - f * 3, IZ - 8 + f * 5, 0); act(cc, L, [[0, { aLx: 2.6, aRx: 2.6, lean: .8 }]]); cara(cc, L.T, { expr: 'angry', mouth: 'scream' }); glow(cc); });
  cam([IX + .6, 5, IZ + 9], [IX, 5, IZ - 2], 50); },
  [[0, 'whoosh_dark', .7], [.3, 'tension_hit', .6]]);
// 25 «und ich schlug sie nieder»: tajo hacia atrás con las dos espadas: plumas por todas partes
shot(142.05, 'G', 'punch', L => { bruch_(); const k = easeOut(kk(L, .05, .25)); const c = yo(L, IX, 0, IZ, 0, { aRx: lerp(.4, -1.4, k), aLx: lerp(.4, -1.4, k), aRz: -.4, aLz: .4, aRe: .1, aLe: .1, twist: .2 * k }, { expr: 'neutral' });
  [ADLER[0], ADLER[1]].forEach((a, i) => { const f = kk(L, .2, 1); const cc = put(a, IX + (i ? 2.6 : -2.6) + (i ? 1 : -1) * f * 4, 5 - f * 5, IZ - 3 - f * 2, f * 4); act(cc, L, [[0, 'recoil']]); cara(cc, L.T, { eyes: 'closed', mouth: 'wavy' }); });
  spray(FEDER, 24, V(IX, 5, IZ - 2.6), L.lt, { t0: .2, v: 5, up: 3, g: .2, life: 2 }); slash(0, V(IX, 5, IZ - 2.4), 7, .2, .15, L.lt, 0xbfefff); cam([IX + .6, 5, IZ + 9], [IX, 5, IZ - 2], 50); },
  [[.15, 'swipe', .9], [.2, 'feathers', .8], [.3, 'impact', .6]]);
// 26 «ohne mich umzudrehen»: ni me giro: ojos cerrados, plumas que caen despacio
shot(142.95, 'F', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, 0, { aRx: .3, aLx: .3, aRz: .2, aLz: -.2 }, { sw: 'low', expr: 'smug', mouth: 'smile' }); cara(c, L.T, { eyes: 'closed', mouth: 'smirk' });
  FEDER.forEach((f, i) => { const r = RNG(i * 3); show(f, IX - 4 + r() * 8, 9 - ((L.lt * .9 + r()) % 1) * 9, IZ - 2 + r() * 4, 0); f.rotation.set(L.T * 2 + i, i, Math.sin(L.T * 3 + i)); }); onFace(c, 5, 0, .3, 44, L.k, 4.4); },
  [[0, 'feathers', .5], [.3, 'wind_soft', .4]]);
// 27 «Ein Nashorn»: el rinoceronte rasca la tierra con la pata, listo para embestir
shot(144.08, 'B', null, L => { bruch_(); const r = put(RHINO[1], IX - 2, 0, IZ - 18, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .4, crouch: .2, lLx: -.4 + Math.max(0, Math.sin(L.T * 9)) * .7, aLx: .5, aRx: .5, headX: .3 }]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); glow(r);
  dust(V(IX - 2, 0, IZ - 16), L.t0 + .1, L.T, 8, .7); cam([IX + 6, 4, IZ - 4], [IX - 2, 7, IZ - 18], 52); },
  [[0, 'heavy_step', .8], [.3, 'breath_monster', .7]]);
// 28 «so groß wie ein Traktor»: a su lado parezco diminuto (TRAKTOR)
shot(144.88, 'I', null, L => { bruch_(); const r = put(RHINO[1], IX - 4, 0, IZ - 6, PI / 2); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .3, headX: .1 }]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); const c = yo(L, IX + 6, 0, IZ - 6, -PI / 2, GUARD);
  NB('WIE EIN TRAKTOR', L, .2, 'red', .2, .75); const e = easeInOut(L.k); cam([IX + lerp(0, 2, e), 6, IZ + 20], [IX, 7, IZ - 6], 52); },
  [[0, 'engine', .5], [.2, 'breath_monster', .6]]);
// 29 «raste direkt auf mich zu»: el rinoceronte embiste directo hacia la cámara
shot(146.26, 'R', null, L => { bruch_(); const f = L.lt / 1.49; const r = put(RHINO[1], IX, Math.abs(Math.sin(L.T * 12)) * .4, IZ - 28 + f * 22, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, runP(L.T * 1.3, 0)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); glow(r);
  dust(V(IX, 0, IZ - 28 + f * 22), L.t0 + .2, L.T, 12, 1); const sh = Math.sin(L.T * 50) * .1 * f; cam([IX + sh, 3 + sh, IZ + 4], [IX, 6, IZ - 10], 56); },
  [[0, 'heavy_step', .8], [.5, 'heavy_step', .8], [1, 'heavy_step', .9]]);
// 30 «Ich ließ es vorbeirauschen»: me aparto en el último instante; pasa rozando
shot(147.75, 'Z', null, L => { bruch_(); const k = easeOut(kk(L, .1, .4)); const c = yo(L, IX + k * 3, 0, IZ, -PI / 2, { ...GUARD(L.T), lean: -.3 * k, twist: .4 * k }, { expr: 'smug', mouth: 'smile' });
  const r = put(RHINO[1], IX - 1, 0, IZ - 10 + L.lt * 16, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, runP(L.T * 1.3, 0)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); dust(V(IX - 1, 0, IZ - 10 + L.lt * 16), L.t0, L.T, 10, .9);
  cam([IX + 14, 4.6, IZ + 3], [IX + 1, 4, IZ], 52); },
  [[0, 'whoosh', .8], [.2, 'heavy_step', .7]]);
// 31 «und stieß mein Schwert durch seinen Panzer»: estocada: chispas en el blindaje
shot(149.01, 'W', 'punch', L => { bruch_(); const k = easeOut(kk(L, .1, .3)); const r = put(RHINO[1], IX - 1.6, 0, IZ + 8, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .2, aLx: .4, aRx: .4 }]]); cara(r, L.T, { expr: at(L, .3) ? 'shock' : 'angry', mouth: at(L, .3) ? 'o' : 'grimace' });
  const c = yo(L, IX + 4.4, 0, IZ + 8, -PI / 2, { aRx: 1.6, aRe: 0, aRz: 0, lean: .4 * k, lLx: .7, lRx: -.5, lLk: .5, aLx: .4 }, { expr: 'angry', mouth: 'grimace' });
  FUNK.arc(0, 26, V(IX + 1.6, 5, IZ + 8), V(IX + 4, 2, IZ + 10), (L.lt - .25) * 2.2, { h: 2, w: 3, size: .3 }); NB('PANZER', L, .3, 'red', .2, .9); cam([IX + 4, 5, IZ + 17], [IX + 2, 4.6, IZ + 8], 50); },
  [[.2, 'metal_rip', .9], [.25, 'sparks', .7], [.3, 'impact', .8]]);
// 32 «seinen Panzer»: el rinoceronte cae de lado, nube de polvo
shot(149.79, 'C', null, L => { bruch_(); const f = easeIn(kk(L, 0, .6)); const r = put(RHINO[1], IX - 1.6, 0, IZ + 8, 0); r.root.scale.setScalar(2.6); r.root.rotation.z = f * 1.45; act(r, L, [[0, 'recoil']]); cara(r, L.T, { eyes: 'closed', mouth: 'wavy' });
  dust(V(IX - 4, 0, IZ + 8), L.t0 + .55, L.T, 20, 1.6); const sh = at(L, .6) ? Math.sin(L.T * 60) * .2 * (1 - kk(L, .6, 1)) : 0; cam([IX + 8 + sh, 5 + sh, IZ + 22], [IX - 2, 4, IZ + 8], 50); },
  [[.6, 'thud_heavy', 1], [.62, 'rubble', .6], [.7, 'dust', .5]]);
// 33 «Und je länger der Kampf dauerte»: montaje: tajos contra los lobos, uno tras otro
shot(150.84, 'S', null, L => { bruch_(); const ph = (L.lt * 2.6) % 1; const c = yo(L, IX, 0, IZ, PI / 2 + Math.floor(L.lt * 2.6) * 1.8, CUT(easeOut(ph))); [WOLF[1], WOLF[2], WOLF[3]].forEach((w, i) => { const a = i * 2.1; const f = kk(L, i * .4 + .15, i * .4 + .6); const cc = put(w, IX + Math.cos(a) * (3.4 + f * 4), Math.sin(f * PI) * 2, IZ + Math.sin(a) * (3.4 + f * 4), -a - PI / 2); act(cc, L, [[0, f > 0 ? 'recoil' : PROWL(L.T, i)]]); cara(cc, L.T, { expr: f > 0 ? 'shock' : 'angry', mouth: 'o' }); });
  slash(0, V(IX, 4.4, IZ), 6, L.lt * 7, .15, L.lt); slash(1, V(IX, 4.4, IZ), 6, L.lt * 7 + 2, .55, L.lt); slash(2, V(IX, 4.4, IZ), 6, L.lt * 7 + 4, .95, L.lt); orb(L.k, V(IX, 3.6, IZ), null, [13, 0, .3, 52], [13, 1.4, .25, 52]); },
  [[.15, 'swipe', .7], [.2, 'impact', .5], [.55, 'swipe', .7], [.6, 'impact', .5], [.95, 'swipe', .7], [1, 'impact', .5]]);
// 34 «desto schneller wurden meine Schwerter»: las espadas se vuelven estelas de luz; líneas de velocidad
shot(152.44, 'G', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, { ...CUT((L.T * 7) % 1), twist: Math.sin(L.T * 20) * .6 }, { expr: 'angry', mouth: 'grimace' }); for (let i = 0; i < 6; i++) slash(i, V(IX, 4.2, IZ), 5 + (i % 2), i * 1.1 + L.lt * 9, (i * .23) % 1.3, L.lt % 1.3, 0xbfefff);
  rayos(L, .8); NB('SCHNELLER', L, .2, 'cyan', .2, .95); cam([IX + 1, 4.4, IZ - lerp(9, 7, L.k)], [IX, 4.2, IZ], 50); },
  [[0, 'whoosh', .6], [.2, 'whoosh', .6], [.4, 'whoosh', .6], [.6, 'whoosh', .6], [.8, 'whoosh', .6], [1.1, 'whoosh', .6]]);
// 35 «Keiner von ihnen berührte»: lobos tendidos en el suelo a mi alrededor; yo en pie
shot(153.96, 'P', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, null, { sw: 'low', expr: 'neutral' }); [WOLF[1], WOLF[2], WOLF[3], WOLF[4], WOLF[5], SNAKE[0]].forEach((w, i) => { const a = i / 6 * PI * 2; const cc = put(w, IX + Math.cos(a) * 6, .4, IZ + Math.sin(a) * 6, a); cc.root.rotation.x = -PI / 2; cc.blob.visible = false; act(cc, L, [[0, { aLz: 1, aRz: 1 }]]); cara(cc, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); });
  const e = easeInOut(L.k); cam([IX + 2, lerp(16, 13, e), IZ + 10], [IX, 1, IZ], 52); },
  [[0, 'groan', .5], [.4, 'wind_night', .4]]);
// 36 «auch nur ein Haar von mir»: una garra se detiene a un centímetro de mi pelo (0)
shot(155.26, 'B', 'punch', L => { bruch_(); const c = yo(L, IX, 0, IZ, PI + .4, null, { sw: 'low', expr: 'smug', mouth: 'smile' }); const w = put(WOLF[5], IX - 2.4, 0, IZ - 1.8, .9); act(w, L, [[0, { aRx: lerp(2.4, 1.9, easeOut(kk(L, 0, .2))), aRe: .1, lean: .3 }]]); cara(w, L.T, { expr: 'shock', mouth: 'o' }); w.root.rotation.z = -kk(L, .5, 1.3) * 1.2;
  NB('0', L, .15, 'num', .2, 1.3); const h = hp(c); cam([h.x + 3, h.y + 1, h.z - 6.5], [h.x - 1, h.y + .3, h.z], 44); },
  [[.05, 'whoosh_dark', .6], [.15, 'freeze_hit', .8], [.6, 'thud', .5]]);
// 37 «Der große Wolf wollte fliehen»: el lobo jefe huye a cuatro patas hacia la grúa
shot(156.76, 'W', null, L => { bruch_(); const x = IX + 4 + L.lt * 9; const b = put(boss, x, Math.abs(Math.sin(L.T * 12)) * .4, IZ - 6 - L.lt * 6, PI / 2 + .5); act(b, L, [[0, { ...runP(L.T * 1.2, 0), lean: .7 }]]); cara(b, L.T, { expr: 'shock', mouth: 'grimace' }); glow(b);
  NB('FLUCHT', L, .2, 'red', .2, .9); cam([x - 8, 6, IZ + 8 - L.lt * 4], [x + 2, 5, IZ - 8 - L.lt * 6], 52); },
  [[0, 'run_grass', .8], [.3, 'whimper', .5]]);
// 38 «Aber wenn ich mir meine Beute»: primerísimo plano: entorno los ojos
shot(158.32, 'Z', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI / 2 + .3, null, { sw: 'low', expr: 'angry', mouth: 'flat' }); cara(c, L.T, { eyes: 'squint', mouth: 'flat' }); onFace(c, 3.2, .3, 0, 34, L.k, 2.9); },
  [[0, 'determined_hit', .5], [.3, 'heartbeat', .5]]);
// 39 «ausgesucht habe»: apunto con la espada al lobo que huye a lo lejos (BEUTE)
shot(159.22, 'R', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI / 2 + .6, { aRx: 1.6, aRe: 0, aLx: .3 }, { sw: 'up', expr: 'angry' }); const b = put(boss, KX - 6, 0, KZ + 8, PI / 2 + .6); act(b, L, [[0, runP(L.T * 1.2, 0)]]); glow(b);
  NB('BEUTE', L, .3, 'red', .2, 1); cam([IX - 4, 5.6, IZ + 6], [IX + 14, 5, IZ - 14], 48); },
  [[0, 'metal_hit', .4], [.3, 'tension_hit', .6]]);
// 40 «lasse ich sie nie mehr los»: salto hacia delante, persiguiéndolo
shot(160.60, 'C', null, L => { bruch_(); const f = kk(L, 0, 1); const c = yo(L, IX + f * 14, Math.sin(Math.min(1, f * 1.6) * PI) * 3, IZ - f * 12, PI / 2 + .9, { aRx: 2.6, aLx: 1.6, lLx: 1.1, lRx: -.6, lLk: 1, lean: .5 }, { expr: 'angry', mouth: 'grimace' });
  cam([IX + f * 14 + 6, 4.6, IZ - f * 12 + 9], [IX + f * 14, 4, IZ - f * 12], 52); },
  [[0, 'jump', .7], [.5, 'land', .6], [.6, 'run_grass', .6]]);
// 41 «Ich jagte ihn auf den alten Kran»: el lobo trepa por la torre de la grúa; yo detrás
shot(162.20, 'G', null, L => { bruch_(); const yb = 8 + L.lt * 9, yi = 2 + L.lt * 9; const b = put(boss, KX, yb, KZ + 2.2, PI); act(b, L, [[0, { aRx: 2.9 + Math.sin(L.T * 10) * .2, aLx: 2.9 - Math.sin(L.T * 10) * .2, lLx: .8 + Math.sin(L.T * 10) * .4, lRx: .8 - Math.sin(L.T * 10) * .4, lLk: 1, lRk: 1 }]]); glow(b); cara(b, L.T, { expr: 'shock', mouth: 'grimace' });
  const c = yo(L, KX + .4, yi, KZ + 2.2, PI, { aRx: 2.9, aLx: 2.6, lLx: .9, lRk: 1 }, { sw: 'back', expr: 'angry' }); cam([KX + 12, yb - 1, KZ + 14], [KX, yb - 2, KZ], 54); },
  [[0, 'metal_creak', .7], [.3, 'chain_rattle', .5], [.6, 'metal_bang', .5]]);
// 42 «und schlug ihn»: arriba, en el brazo de la grúa, salto sobre él con las espadas en alto (KRAN)
shot(163.76, 'I', 'slow', L => { bruch_(); const b = put(boss, KX - 14, KTOP, KZ, PI / 2); act(b, L, [[0, { ...GUARD(L.T), aLx: 1.6, aRx: 1.6, lean: -.2 }]]); cara(b, L.T, { expr: 'shock', mouth: 'grimace' }); glow(b);
  const f = kk(L, 0, .78); const c = yo(L, KX - 6 - f * 6, KTOP + Math.sin(f * PI) * 4, KZ, -PI / 2, { aRx: 3, aLx: 3, aRz: .3, aLz: -.3, lLx: .8, lRx: -.4, lLk: 1 }, { expr: 'angry', mouth: 'scream' });
  NB('KRAN', L, .2, 'cyan', .2, .9); const e = easeInOut(L.k); cam([KX - 9, KTOP + lerp(1, 3, e), KZ + lerp(16, 12, e)], [KX - 11, KTOP + 4, KZ], 54); },
  [[0, 'wind_strong', .5], [.1, 'jump', .6], [.4, 'whoosh_up', .6]]);
// 43 «mit beiden Schwertern gleichzeitig»: tajo en X con las dos espadas: destello
shot(164.54, 'Z', 'punch', L => { bruch_(); const k = easeOut(kk(L, .05, .25)); const b = put(boss, KX - 14, KTOP, KZ, PI / 2); act(b, L, [[0, at(L, .25) ? 'recoil' : GUARD(L.T)]]); cara(b, L.T, { expr: 'shock', mouth: 'scream' }); glow(b);
  const c = yo(L, KX - 11.4, KTOP, KZ, -PI / 2, { ...CUT(k), aLz: lerp(-.2, .9, k), aRz: lerp(.3, -.9, k) }, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(KX - 13.4, KTOP + 4, KZ), 9, .75, .2, L.lt, 0xbfefff); slash(1, V(KX - 13.4, KTOP + 4, KZ), 9, -.75, .2, L.lt, 0xbfefff); FX2D.push(cx => { const f = kk(L, .2, .45); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f) * .8})`; cx.fillRect(0, 0, W, H); });
  cam([KX - 12.6, KTOP + 4.2, KZ + 10], [KX - 12.6, KTOP + 4, KZ], 50); },
  [[.15, 'swipe', 1], [.2, 'golpe_metal', 1], [.22, 'flash', .6], [.3, 'shout_angry', .5]]);
// 44 «herunter»: el lobo cae desde lo alto de la grúa hacia el Steinbruch
shot(165.34, 'B', null, L => { bruch_(); const f = kk(L, 0, 1.2); const b = put(boss, KX - 14 - f * 2, KTOP - f * f * 30, KZ + f * 2, PI / 2); b.root.rotation.z = f * 4; act(b, L, [[0, { aLz: 2, aRz: 2, lLx: .6, lRx: -.6 }]]); cara(b, L.T, { expr: 'shock', mouth: 'scream' });
  const c = yo(L, KX - 11.4, KTOP, KZ, -PI / 2, { aRx: .4, aLx: .4, aRz: .4, aLz: -.4 }, { sw: 'low', expr: 'neutral' });
  cam([KX - 12, 5, KZ + 24], [KX - 13, KTOP - 8 - f * 12, KZ], 60); },
  [[0, 'whoosh_down', .9], [.2, 'shout_far', .5], [1.1, 'thud_heavy', .8]]);
// ---------- e: Zara sola, el último combate, los cachorros, el fuego (166,54 – 213,8 s) ----------
const DX = SBX - 26, DZ = -26;            // la guarida
const ZAX = DX, ZAZ = DZ + 10, YX = DX + 1, YZ = DZ + 20;   // Zara delante de la guarida; yo enfrente
const PILE = (x, z, k = 1) => FUR_.forEach((f, i) => { const r = RNG(i * 13 + 5); const a = r() * PI * 2, d = r() * 1.6; show(f, x + Math.cos(a) * d, .3 + r() * .9 * (1 - d / 2) * k, z + Math.sin(a) * d, 0); f.scale.setScalar(1.4 + r()); });
const noche_ = (f = 5) => { bruch_(f); SB.BUSH.forEach(g => { const p = g.getWorldPosition(V(0, 0, 0)); if (Math.hypot(p.x - DX, p.z - DZ - 6) < 13) g.visible = false; }); };
const vacio = L => { noche_(3); FILL.intensity = 2; hemi.intensity = .9; FX2D.push(cx => { const g = cx.createRadialGradient(W / 2, H * .45, H * .18, W / 2, H * .45, H * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.97)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }); };
function zaraD(L, pose = 'idle', o = {}) { return zaraAt(L, o.x ?? ZAX, o.z ?? ZAZ, o.ry ?? 0, pose, o); }
function yoD(L, pose = null, o = {}) { return yo(L, o.x ?? YX, 0, o.z ?? YZ, o.ry ?? PI, pose, o); }
const caidos = L => [WOLF[1], WOLF[2], SNAKE[0], ADLER[0]].forEach((w, i) => { const c = put(w, ZAX - 9 + i * 6, .4, ZAZ + 4 + (i % 2) * 3, i); c.root.rotation.x = -PI / 2; act(c, L, [[0, { aLz: 1, aRz: 1 }]]); cara(c, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); });

// 1 «Nur noch Zara war übrig»: plano general: Zara sola ante la guarida; los demás, tendidos
shot(166.54, 'F', null, L => { noche_(); zaraD(L, { aLz: .5, aRz: .5, aLx: .3, aRx: .3 }, { expr: 'worried', mouth: 'flat' }); caidos(L); const c = yoD(L, null, { sw: 'low' });
  NB('NUR ZARA', L, .2, 'gold', .2, .9); const e = easeInOut(L.k); cam([YX + lerp(8, 6, e), 9, YZ + 10], [ZAX, 4, ZAZ], 50); },
  [[0, 'wind_night', .6], [.3, 'groan', .4]]);
// 2 «Sie rannte nicht weg»: avanzo hacia ella; ella no se mueve, abre los brazos para tapar algo
shot(168.03, 'W', null, L => { noche_(); zaraD(L, OPEN, { expr: 'determined', mouth: 'grimace' }); const c = yoD(L, walkP(L.T * .7, 0), { sw: 'low', z: YZ - L.lt * 2 });
  cam([YX - 3, 4.4, YZ + 5 - L.lt * 2], [ZAX, 5, ZAZ], 50); },
  [[0, 'steps', .6], [.5, 'steps', .6]]);
// 3 «Sie stand einfach da»: Zara, plano medio, firme
shot(169.09, 'S', null, L => { noche_(); const z = zaraD(L, OPEN, { expr: 'determined', mouth: 'flat' }); onFace(z, 7, -1, .3, 48, L.k, 6); },
  [[0, 'breath_heavy', .6]]);
// 4 «und verdeckte etwas hinter sich»: a ras de suelo, entre sus piernas: algo se mueve en la oscuridad de la guarida (?)
shot(170.13, 'P', 'slow', L => { noche_(4); const z = zaraD(L, OPEN, { expr: 'determined' }); badge3('q', '?', V(DX, 3, DZ + 2), kk(L, .5, .8));
  FX2D.push(cx => { for (let i = 0; i < 3; i++) { const p = proj(V(DX - 2 + i * 2, 1.2, DZ + 1.4)); if (p[2] >= 1) continue; const on = Math.sin(L.T * 3 + i * 2) > -.2; if (!on) continue; cx.fillStyle = 'rgba(255,220,90,.9)'; for (const s of [-1, 1]) { cx.beginPath(); cx.arc(p[0] + s * 14, p[1], 6, 0, PI * 2); cx.fill(); } } });
  const e = easeIn(L.k); cam([ZAX + 1, 1.2, ZAZ + lerp(9, 6.5, e)], [DX, 1.6, DZ], 50); },
  [[.2, 'crouch_leaves', .5], [.5, 'whimper', .5], [.6, 'tension_low', .5]]);
// 5 «„Bitte“, sagte sie»: Zara suplica
shot(171.82, 'R', null, L => { noche_(); const z = zaraD(L, { aLx: 1.3, aRx: 1.3, aLz: -.45, aRz: -.45, aLe: .8, aRe: .8, headX: .15 }, { expr: 'worried', mouth: 'wavy' }); talk(z, L.T, 171.82, 172.64, 'worried'); onFace(z, 5, -.2, -.3, 44, L.k, 4.4); },
  [[0, 'whimper', .6]]);
// 6 «„Nicht sie.“»: niega con la cabeza, las garras en alto
shot(173.11, 'B', null, L => { noche_(); const z = zaraD(L, { aLx: 1.6, aRx: 1.6, aLz: .3, aRz: .3, aLe: .4, aRe: .4, headY: Math.sin(L.T * 9) * .3 }, { expr: 'cry', mouth: 'wavy' }); tears(z, L.T); zFace(z, 6, 1, 44); },
  [[0, 'sob', .5]]);
// 7 «„Sie sind auch von Jonas.“»: un destello del recuerdo: Jonas sonriendo junto a ella (dorado)
shot(173.85, 'G', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .6, { headZ: .1 }, { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 2, 0, ZZ + 1.6, -PI / 2 - .7); act(j, L, [[0, { aRx: 1.2, aRz: .5, headZ: -.1 }]]); cara(j, L.T, { expr: 'joy', mouth: 'grin' });
  for (let i = 0; i < 3; i++) badge3('heart', '', V(ZX + 1 + Math.sin(i * 2), 7.6 + ((L.lt + i / 3) % 1) * 2.4, ZZ + 1), 1, .35); talk(z, L.T, 173.85, 174.9, 'cry');
  const e = easeInOut(L.k); cam([ZX - 4.6, 5.4, ZZ + lerp(6, 5, e)], [ZX + 1, 5, ZZ + .8], 48); },
  [[0, 'memory_whoosh', .6], [.3, 'music_box', .4]]);
// 8 «Ich fixierte sie»: zoom lento a mis ojos
shot(175.20, 'I', 'slow', L => { noche_(); const c = yoD(L, null, { sw: 'low', expr: 'angry' }); cara(c, L.T, { eyes: 'squint', mouth: 'flat' }); onFace(c, 4, .3, 0, 38, easeIn(L.k), 2.8); },
  [[0, 'heartbeat', .6]]);
// 9 «und nichts anderes auf der Welt»: el mundo desaparece: solo ella y yo en el vacío
shot(176.49, 'C', null, L => { vacio(L); const z = zaraD(L, OPEN, { expr: 'worried' }); const c = yoD(L, GUARD, { z: ZAZ + 9 }); TINT = 'rgba(10,0,20,.25)'; FILL.intensity = 2.2; hemi.intensity = .9;
  const e = easeInOut(L.k); cam([ZAX + lerp(12, 10, e), 5, ZAZ + lerp(17, 15, e)], [ZAX, 4.6, ZAZ + 4.5], 50); },
  [[0, 'silence_hit', .7], [.2, 'drone_dark', .5]]);
// 10 «existierte mehr»: la cámara gira alrededor de los dos en el vacío
shot(177.66, 'Z', null, L => { vacio(L); zaraD(L, OPEN, { expr: 'worried' }); yoD(L, GUARD, { z: ZAZ + 9 }); TINT = 'rgba(10,0,20,.25)'; FILL.intensity = 2.2; hemi.intensity = .9; orb(L.k, V(ZAX, 4.4, ZAZ + 4.5), null, [17, .3, .2, 50], [17, -.5, .25, 50]); },
  [[0, 'whoosh_time', .5], [.4, 'drone_dark', .5]]);
// 11 «Dann traf ich sie»: me lanzo hacia ella con las dos espadas
shot(178.95, 'W', 'punch', L => { noche_(); const f = easeIn(kk(L, 0, .9)); zaraD(L, { aLx: .8, aRx: .8 }, { expr: 'shock', mouth: 'o' }); yoD(L, { aRx: 2.8, aLx: 2.6, lean: .6, lLx: 1, lRx: -.6, lLk: .9 }, { z: lerp(ZAZ + 9, ZAZ + 3, f), expr: 'angry', mouth: 'scream' });
  cam([ZAX + 9, 4.4, ZAZ + 6], [ZAX, 4.4, ZAZ + 4], 50); },
  [[0, 'whoosh', .8], [.3, 'shout_angry', .6]]);
// 12 «mit allem, was ich hatte»: impacto: destello y tajo
shot(179.93, 'Z', null, L => { noche_(); const k = easeOut(kk(L, .05, .25)); const z = zaraD(L, at(L, .25) ? 'recoil' : { aLx: .8, aRx: .8 }, { expr: 'shock', mouth: 'scream' }); yoD(L, CUT(k), { z: ZAZ + 3.4, expr: 'angry', mouth: 'scream' });
  slash(0, V(ZAX, 5, ZAZ + 1.2), 7, .8, .2, L.lt, 0xffffff); FX2D.push(cx => { const f = kk(L, .2, .4); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f) * .7})`; cx.fillRect(0, 0, W, H); }); spray(FUR_, 14, V(ZAX, 5, ZAZ + 1), L.lt, { t0: .22, v: 4, up: 4 });
  cam([ZAX - 7, 5, ZAZ + 7], [ZAX, 4.6, ZAZ + 2], 50); },
  [[.2, 'swipe', 1], [.22, 'impact', .9], [.25, 'r_lion_growl', .6]]);
// 13 «Hieb um Hieb»: tajos encadenados (arcos)
shot(181.16, 'S', null, L => { noche_(); const ph = (L.lt * 4) % 1; zaraD(L, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, lean: -.2 }, { expr: 'shock', mouth: 'grimace' }); yoD(L, CUT(easeOut(ph)), { z: ZAZ + 3.4, ry: PI + Math.sin(L.T * 9) * .3 });
  for (let i = 0; i < 4; i++) slash(i, V(ZAX, 4.6, ZAZ + 1.4), 6, i * 1.6, i * .25, L.lt, 0xbfefff); cam([ZAX + 9, 4.6, ZAZ + 2.6], [ZAX, 4.4, ZAZ + 1.8], 50); },
  [[0, 'swipe', .7], [.25, 'swipe', .7], [.5, 'swipe', .7], [.75, 'swipe', .7]]);
// 14 «schneller und schneller»: ya no se ven las espadas, solo estelas; líneas de velocidad
shot(182.10, 'R', null, L => { noche_(); zaraD(L, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, lean: -.3 }, { expr: 'shock', mouth: 'grimace' }); yoD(L, { ...CUT((L.T * 9) % 1), twist: Math.sin(L.T * 25) * .5 }, { z: ZAZ + 3.4, expr: 'angry', mouth: 'scream' });
  for (let i = 0; i < 6; i++) slash(i, V(ZAX, 4.6, ZAZ + 1.6), 5 + (i % 3), i * 1.05 + L.lt * 11, (i * .17) % 1, L.lt % 1, 0xbfefff); rayos(L, .9);
  NB('SCHNELLER', L, .1, 'cyan', .2, .95); cam([ZAX - 1, 5, ZAZ + 12 - L.k * 2], [ZAX, 4.6, ZAZ + 2.4], 50); },
  [[0, 'whoosh', .6], [.15, 'whoosh', .6], [.3, 'whoosh', .6], [.45, 'whoosh', .6], [.6, 'whoosh', .6], [.75, 'whoosh', .6], [.9, 'whoosh', .6]]);
// 15 «bis ihre Krallen zerbrachen»: las garras saltan en pedazos (chispas)
shot(183.24, 'C', 'punch', L => { noche_(); const z = zaraD(L, { aLx: 1.6, aRx: 1.6, aLz: -.2, aRz: -.2, aLe: .3, aRe: .3 }, { expr: 'shock', mouth: 'scream' }); if (at(L, .3)) z.props.claws.forEach(g => g.visible = false);
  const hR = z.aR.hand.getWorldPosition(V(0, 0, 0)), hL = z.aL.hand.getWorldPosition(V(0, 0, 0)); FUNK.arc(0, 30, hR, hR.clone().add(V(2, -3, 3)), (L.lt - .3) * 2, { h: 2, w: 2.4, size: .3 }); FUNK.arc(30, 30, hL, hL.clone().add(V(-2, -3, 3)), (L.lt - .3) * 2, { h: 2, w: 2.4, size: .3 });
  NB('KRALLEN', L, .3, 'red', .2, 1); const h = hR.clone().lerp(hL, .5); cam([h.x + 1, h.y + 1.6, h.z + 7], [h.x, h.y, h.z], 46); },
  [[.28, 'glass_break', .8], [.3, 'metal_rip', .6], [.32, 'sparks', .6]]);
// 16 «bevor sie sie heben konnte»: intenta levantar los brazos… demasiado tarde
shot(184.56, 'P', null, L => { noche_(); const k = kk(L, 0, .9); const z = zaraD(L, { aLx: lerp(.4, 1.1, k), aRx: lerp(.4, 1.1, k), headX: .2 }, { expr: 'cry', mouth: 'wavy' }); z.props.claws.forEach(g => g.visible = false); yoD(L, { ...GUARD(L.T), aRx: .6, aLx: .6 }, { z: ZAZ + 4, sw: 'low' });
  cam([ZAX + 7, 6, ZAZ + 2.6], [ZAX, 5.6, ZAZ], 46); },
  [[0, 'slowmo', .5], [.4, 'whimper', .5]]);
// 17 «„Ich hasse euch alle!“»: primerísimo plano: grito; todo se tiñe de rojo
shot(185.52, 'I', 'punch', L => { noche_(); const c = yoD(L, GUARD, { z: ZAZ + 4, expr: 'angry', mouth: 'scream' }); talk(c, L.T, 185.52, 186.6, 'angry'); TINT = 'rgba(200,0,0,.22)'; onFace(c, 4, .1, .2, 40, L.k, 3.4); },
  [[0, 'shout_angry', .7], [.1, 'braam_short', .7]]);
// 18 «alle!“, sagte ich»: barrido sobre los animales tendidos que me miran con miedo
shot(186.48, 'W', null, L => { noche_(); TINT = 'rgba(200,0,0,.18)'; [WOLF[1], WOLF[2], SNAKE[0], ADLER[0], WOLF[3]].forEach((w, i) => { const c = sit(w, ZAX - 10 + i * 5, .2, ZAZ + 8 + (i % 2) * 2, PI, L, { aLx: 2, aRx: 2, aLe: 1.6, aRe: 1.6 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); });
  const px = ZAX - 12 + L.lt * 14; cam([px, 3.6, ZAZ + 2], [px + 2, 2.6, ZAZ + 10], 50); },
  [[0, 'gasp_crowd', .5], [.3, 'whimper', .5]]);
// 19 «„Dich und all deine Viecher!“»: apunto con la espada a Zara
shot(187.92, 'F', null, L => { noche_(); TINT = 'rgba(200,0,0,.18)'; const z = zaraD(L, { aLx: .5, aRx: .5, headX: .2 }, { expr: 'cry', mouth: 'wavy' }); z.props.claws.forEach(g => g.visible = false);
  const c = yoD(L, { aRx: 1.6, aRe: 0, aLx: .3 }, { z: ZAZ + 5.4, sw: 'up', expr: 'angry', mouth: 'scream' }); talk(c, L.T, 187.92, 189.3, 'angry'); cam([ZAX + 8, 5.4, ZAZ + 3], [ZAX + .4, 4.6, ZAZ + 3.4], 48); },
  [[0, 'metal_hit', .4], [.3, 'shout_m', .5]]);
// 20 «„Zur Hölle“»: el cielo se vuelve rojo; llamas detrás de mí
shot(189.49, 'G', 'slow', L => { noche_(); TINT = 'rgba(220,30,0,.3)'; const c = yoD(L, GUARD, { z: ZAZ + 5.4, expr: 'angry', mouth: 'scream' }); talk(c, L.T, 189.49, 190.5, 'angry'); fire(0, 40, V(YX, 0, ZAZ + 9), L.T, 2.2, { r: 4 });
  NB('ZUR HÖLLE', L, .1, 'red', .2, 1); onFace(c, 6, -.4, -.2, 48, easeIn(L.k), 4.6); },
  [[0, 'fire_roar', .7], [.2, 'braam', .6]]);
// 21 «mit jedem Einzelnen von euch!“»: barrido lateral rojo: yo con las dos espadas entre ellos
shot(190.51, 'B', null, L => { noche_(); TINT = 'rgba(220,30,0,.25)'; const c = yoD(L, GUARD, { z: ZAZ + 5.4, expr: 'angry', mouth: 'grimace' }); talk(c, L.T, 190.51, 191.3, 'angry'); zaraD(L, { aLx: .5, aRx: .5 }, { expr: 'cry', mouth: 'wavy' }); zara.props.claws.forEach(g => g.visible = false);
  orb(L.k, V(ZAX, 4.4, ZAZ + 3), null, [14, .8, .15, 50], [14, -.4, .15, 50]); },
  [[0, 'fire_crackle', .6], [.3, 'growl_low', .4]]);
// 22 «Und mit dem letzten Schnitt»: cámara lenta: el último tajo; destello blanco
shot(191.70, 'Z', 'slow', L => { noche_(); const k = easeOut(kk(L, .3, .8)); zaraD(L, { aLx: .4, aRx: .4, headX: -.2 }, { expr: 'sad', mouth: 'flat', eyes: 'closed' }); zara.props.claws.forEach(g => g.visible = false); yoD(L, CUT(k), { z: ZAZ + 3.4, expr: 'angry', mouth: 'grimace' });
  slash(0, V(ZAX, 5, ZAZ + 1.4), 9, .5, .6, L.lt, 0xffffff); FX2D.push(cx => { const f = kk(L, .7, 1.1); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f)})`; cx.fillRect(0, 0, W, H); });
  cam([ZAX + 8.5, 4.6, ZAZ + 2.2], [ZAX, 4.6, ZAZ + 2], 48); },
  [[0, 'slowmo', .6], [.6, 'swipe', 1], [.7, 'flash', .7]]);
// 23 «war sie nur noch ein Haufen Fell»: un montón de pelo en el suelo; me quedo de pie (HAUFEN FELL)
shot(192.82, 'S', null, L => { noche_(); PILE(ZAX, ZAZ); const c = yoD(L, { aRx: .3, aLx: .3, aRz: .3, aLz: -.3 }, { x: ZAX + 3, z: ZAZ + 3.4, ry: PI + .6, sw: 'low', expr: 'neutral' });
  NB('HAUFEN FELL', L, .2, 'gold', .2, .9); const e = easeInOut(L.k); cam([ZAX - 3, lerp(8, 7, e), ZAZ + 9], [ZAX + .6, 1.6, ZAZ + 1], 50); },
  [[0, 'thud', .7], [.2, 'cloth', .5], [.6, 'wind_night', .5]]);
// 24 «Hinter ihr lagen»: paso por encima del montón hacia la guarida
shot(194.65, 'R', null, L => { noche_(); PILE(ZAX, ZAZ); const c = yoD(L, walkP(L.T * .7, 0), { z: ZAZ + 2 - L.lt * 2, sw: 'low', expr: 'sus' });
  cam([ZAX + 3, 8.4, ZAZ + 10 - L.lt * 2], [DX, 2, DZ], 50); },
  [[0, 'steps', .6], [.4, 'leaves', .4]]);
// 25 «drei kleine Junge»: en el nido, tres cachorros de león acurrucados (3)
shot(195.51, 'I', 'slow', L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75 }); NB('3', L, .4, 'num', .2, 1.3); NB('KLEINE JUNGE', L, .6, 'gold', .27, .8);
  const e = easeIn(L.k); cam([DX + .6, lerp(5.4, 4.6, e), DZ + lerp(13, 10, e)], [DX, 1, DZ + 1.4], 46); },
  [[0, 'baby_coo', .5], [.4, 'purr', .5], [.6, 'sparkle', .4]]);
// 26 «Ich fasse es nicht»: me llevo la mano a la frente
shot(197.19, 'C', null, L => { noche_(); const c = yoD(L, 'facepalm', { z: DZ + 7, sw: 'low', expr: 'shock', mouth: 'o' }); onFace(c, 6, -.4, .3, 46, L.k, 5.4); },
  [[0, 'sigh_deep', .6]]);
// 27 «dass Jonas eine Löwin klargemacht hat»: recuerdo dorado: Jonas guiña un ojo con Zara (KLARGEMACHT)
shot(198.49, 'P', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .7, { headZ: .15 }, { expr: 'smug', mouth: 'smile' }); const j = put(jonas, ZX + 2, 0, ZZ + 1.4, -PI / 2 - .7); act(j, L, [[0, { aRx: 2.4, aRe: 1.9, aRz: .3 }]]); cara(j, L.T, { eyes: 'wink', mouth: 'grin' });
  NB('KLARGEMACHT', L, .3, 'heart', .2, .85); const e = easeOut(L.k); cam([ZX - 4.4, 5.4, ZZ + lerp(7, 5.6, e)], [ZX + 1, 5, ZZ + .8], 48); },
  [[0, 'memory_whoosh', .5], [.3, 'wink', .6]]);
// 28 «Sie hat ihn nicht gefressen»: los cachorros, con la tripa vacía, gimen
shot(200.65, 'B', null, L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .3 }); const e = easeInOut(L.k); cam([DX + lerp(-4, -2, e), 4, DZ + 11], [DX, 1, DZ + 1.4], 44); },
  [[0, 'whimper', .6], [.4, 'stomach', .6]]);
// 29 «weil sie Hunger hatte»: no tenía hambre ella (HUNGER tachado)
shot(201.71, 'G', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .2, 'idle', { expr: 'neutral', mouth: 'smile' }); NB('HUNGER', L, .1, 'x', .2, 1); onFace(z, 6, -.4, .2, 46, L.k, 5.4); },
  [[0, 'buzzer_wrong', .6]]);
// 30 «Sie hat ihn gefressen,»: los tres cachorros abren la boca, hambrientos
shot(202.79, 'F', 'punch', L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .45 }); CUBS.forEach(c => { const m = c.userData.mouth; if (m) m.scale.y = 1 + Math.abs(Math.sin(L.T * 8)); });
  cam([DX, 3, DZ + 8], [DX, 1, DZ + 1.4], 40); },
  [[0, 'baby_gasp', .6], [.3, 'whimper', .5]]);
// 31 «weil ihre Babys Hunger hatten»: primer plano de los cachorros (BABYS – HUNGER)
shot(203.89, 'R', null, L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .3 }); NB('BABYS', L, .1, 'heart', .2, .9); NB('HUNGER', L, .5, 'red', .27, .85);
  const e = easeInOut(L.k); cam([DX + lerp(2, .5, e), 2.6, DZ + 7], [DX, 1, DZ + 1.4], 38); },
  [[0, 'stomach', .6], [.4, 'baby_coo', .4]]);
// 32 «Also beschloss ich»: enciendo una antorcha con la hoguera; la luz me ilumina la cara
shot(205.46, 'W', null, L => { noche_(); const c = yoD(L, { aRx: 1.6, aRe: 1.2, aRz: .2, headX: .1 }, { z: DZ + 9, sw: 'back', expr: 'angry', mouth: 'flat' }); attach(LOG[1], c.aR.hand, [0, -.4, .3], [PI / 2 - .4, 0, 0], .25);
  const h = c.aR.hand.getWorldPosition(V(0, 0, 0)); fire(0, 18, V(h.x, h.y + .6, h.z + .4), L.T, .45, { r: .4, size: 1.6 }); FILL.intensity = 1.6; FILL.color.setRGB(1, .6, .3); onFace(c, 4.6, 0, .4, 44, L.k, 4); },
  [[0, 'ignite', .8], [.2, 'fire_crackle', .6]]);
// 33 «alles zu verbrennen»: lanzo la antorcha: el fuego prende en la guarida (plano lejano)
shot(206.34, 'Z', null, L => { noche_(); const f = kk(L, 0, .5); const t = V(lerp(YX, DX, f), 5 + Math.sin(f * PI) * 3 - f * 4, lerp(DZ + 9, DZ + 1, f)); if (f < 1) { show(LOG[1], t.x, t.y, t.z, f * 9); LOG[1].scale.setScalar(.25); fire(0, 8, t, L.T, .4, { r: .3 }); }
  if (at(L, .5)) fire(10, 60, V(DX, 0, DZ + 1), L.T, 2.6 * kk(L, .5, 1), { r: 5 }); const c = yoD(L, { aRx: 2.2, aRe: .2, lean: .2 }, { z: DZ + 9, sw: 'back', expr: 'angry' });
  NB('VERBRENNEN', L, .4, 'red', .2, .9); cam([DX + 9, 6, DZ + 22], [DX + 1, 4, DZ + 2], 50); },
  [[0, 'whoosh', .7], [.5, 'fire_whoosh', .9], [.6, 'fire_roar', .7]]);
// 34 «Zusammen mit Jonas' Traum»: la imagen del sueño (dorada) se quema por los bordes
shot(207.35, 'C', null, L => { traum(); use('D'); const j = jon(L, 0, 0, 0, 0, { aLz: .9, aRz: -.9, aLx: .3, aRx: .3 }, { expr: 'joy', mouth: 'open_smile' }); [SCHAF[0], KIDS[1]].forEach((c, i) => { const o = put(c, i ? 2.4 : -2.4, 0, 0, 0); act(o, L, [[0, { aLz: i ? .9 : .2, aRz: i ? -.2 : -.9 }]]); laughF(o, L.T); });
  cam([0, 4.4, 9.5], [0, 4, 0], 50); FX2D.push(cx => { const k = kk(L, 0, 1.1); const g = cx.createRadialGradient(W / 2, H / 2, H * .55 * (1 - k), W / 2, H / 2, H * .75 * (1 - k) + 40); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, 'rgba(255,120,20,.95)'); g.addColorStop(.5, 'rgba(40,10,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }); },
  [[0, 'fire_crackle', .7], [.3, 'paper', .5]]);
// 35 «und seiner Tierfreundin»: la guarida y el montón de pelo arden en la noche (plano general)
shot(208.47, 'S', null, L => { noche_(); PILE(ZAX, ZAZ); fire(0, 40, V(DX, 0, DZ + 1), L.T, 2.6, { r: 5 }); fire(40, 30, V(ZAX, 0, ZAZ), L.T, 1.8, { r: 2 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2);
  const e = easeInOut(L.k); cam([DX + lerp(14, 10, e), 8, DZ + 30], [DX, 4, DZ + 4], 52); },
  [[0, 'fire_roar', .7], [.4, 'wind_night', .5]]);
// 36 «Ich schätze, ich brauche jetzt einen neuen Schüler»: me alejo del fuego, de espaldas a él
shot(210.14, 'P', null, L => { noche_(); fire(0, 40, V(DX, 0, DZ + 1), L.T, 2.6, { r: 5 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2); const c = yoD(L, walkP(L.T * .7, 0), { z: DZ + 12 + L.lt * 2, ry: 0, sw: 'back', expr: 'neutral' }); talk(c, L.T, 210.14, 211.9, 'neutral');
  NB('NEUER SCHÜLER', L, 1.3, 'gold', .2, .85); cam([YX + .6, 4.6, DZ + 20 + L.lt * 2], [YX, 4.2, DZ + 12 + L.lt * 2], 48); },
  [[0, 'steps', .5], [.6, 'steps', .5], [.3, 'fire_crackle', .5]]);
// 37 «Der hier taugt nichts mehr»: dejo caer la espada de Jonas al suelo, junto al fuego
shot(212.54, 'G', null, L => { noche_(); fire(0, 30, V(DX, 0, DZ + 1), L.T, 2.2, { r: 5 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2); const c = yoD(L, { aRx: .9, aRe: .3, headX: .3 }, { z: DZ + 13, ry: 0, sw: 'back', expr: 'neutral', mouth: 'smirk' });
  const f = kk(L, .2, .6); if (f <= 0) attach(SW[2], c.aR.hand, [0, -.5, .15], [0, 0, 0], 1); else { const h = V(YX + .9, 3 - f * 3, DZ + 13.6); show(SW[2], h.x, Math.max(.1, h.y), h.z, 0); SW[2].rotation.set(f > .99 ? PI / 2 : f * 2, 0, f * 1.4); }
  const e = easeInOut(L.k); cam([YX + 5, 3.6, DZ + 20], [YX + .6, 3, DZ + 13], 48); },
  [[.5, 'metal_clank', .8]]);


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
  hideAll(); BAD_.length = 0; resetBursts(scene); s.fn(L); while (POST.length) POST.shift()(); tailAll(T); for (const c of POOL) if (c.root.visible && c.blob.visible && (c.root.position.y > .6 || Math.abs(c.root.rotation.x) > .2 || Math.abs(c.root.rotation.z) > .2 || c.root.parent !== scene)) c.blob.visible = false;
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
// ---------- portada (fuera del vídeo; python3 armar_cover.py && node cover2.mjs 0) ----------
// «IN DIESER WELT HASSEN UNS DIE TIERE»: yo con las dos espadas en el centro de la calle al atardecer; a mi alrededor lobos, rinoceronte, águila y serpiente gigantes acechando. Círculo rojo en mí.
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
const CV = window.CV = { cam: [-24, 7.5, 1], tgt: [0, 5.4, 0], fov: 50, sky: 'storm' };
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx; let HC;
  coverShot(L => { stadt_(); if (CV.sky) setSky(CV.sky, 2.2); DOF = 0; const R = -PI / 2;
    const me = yo(L, -2, 0, 0, R, GUARD, { expr: 'determined', mouth: 'grimace' });
    bestie(boss, L, 3, 4.2, R - .5, 0, { mouth: 'grimace' }); boss.jaw(.8);
    bestie(RHINO[0], L, 5, -4.8, R + .5, 1); bestie(WOLF[0], L, 1, 9, R - .9, 2); bestie(ADLER[0], L, 7.5, -8.5, R + .6, 3); bestie(SNAKE[0], L, 9, 0, R, 4); bestie(WOLF[1], L, 11, 6, R - .3, 5);
    cam(CV.cam, CV.tgt, CV.fov); SHC = V(0, 0, 0); HC = hp(me); grade.uniforms.sat.value = 1.5; TINT = 'rgba(255,90,0,.08)'; });
  coverWord(c, 'IN DIESER WELT', W / 2, 330, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
  coverWord(c, 'HASSEN UNS', W / 2, 460, 130, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 24, stroke: '#0a0e1e', rot: -.02 });
  coverWord(c, 'DIE TIERE', W / 2, 620, 170, 'Lucky', ['#ffe08a', '#ff5a2a'], { lw: 32, stroke: '#3a0a00', rot: -.02 });
  const [x, y] = proj(HC.clone().add(V(0, -1.2, 0))); redCircle(c, x, y, 175, 280); vign(c, .5); };

