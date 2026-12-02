// LILA (rojo) — el WÄCHTER (el monstruo que solo ve el rojo) y la BESTIE (la bestia roja del pozo). Atrezo: gorra Ferrari, olla, bici Cube, tinte, barro.
// WÄCHTER: figura altísima (≈ 21) con capa larga hecha jirones (cintas que ondean con física de péndulo), capucha alta con corona de espinas,
// cara de sombra con DOS OJOS ROJOS que brillan, brazos larguísimos articulados (hombro, codo, muñeca) con dedos-garra de tres falanges.
// BESTIE: torso gigantesco rojo oscuro con venas de lava, cabeza de cuernos retorcidos, mandíbula con colmillos, ojos amarillo-rojos, brazos con garras y raíces.
import { THREE, mat, box, cyl, sphere, canvasTex, textPlane, RNG, lerp, clamp } from './engine.js';
const PI = Math.PI;
const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const glowB = (c, k = 3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
const T = (w, h, f) => { const t = canvasTex(w, h, f, true); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ---------- WÄCHTER ----------
const CLOTH = T(128, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1c1f2c'); g.addColorStop(1, '#0a0b12'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = RNG(3);
  for (let i = 0; i < 400; i++) { c.fillStyle = r() < .5 ? 'rgba(90,100,140,.08)' : 'rgba(0,0,0,.25)'; c.fillRect(r() * w, r() * h, 1 + r() * 2, 6 + r() * 30); } });
export function makeWaechter(scene) { const root = G(scene); const cm = new THREE.MeshStandardMaterial({ map: CLOTH, roughness: .62, metalness: .08, side: THREE.DoubleSide }), dk = mat(0x0c0d14, { roughness: .5 }), bone = mat(0x1e2030, { roughness: .35, metalness: .3 });
  const body = G(root);
  // capa: torso cónico + falda acampanada
  const lat = []; for (let i = 0; i <= 20; i++) { const k = i / 20; lat.push(new THREE.Vector2(lerp(3.4, 1.15, Math.pow(k, .7)) + Math.sin(k * 9) * .08, k * 15)); }
  const cloak = new THREE.Mesh(new THREE.LatheGeometry(lat, 28), cm); cloak.position.y = 0; body.add(cloak);
  const chest = G(body, 0, 15); sphere(1.9, cm, chest, 0, .4, 0, 16, 12).scale.set(1.25, .9, .85); for (const s of [-1, 1]) { const sp = sphere(1.3, cm, chest, s * 2.1, .8, 0, 12, 10); sp.scale.set(1, .7, .9); }
  // cintas de la capa (jirones): 34 alrededor, de distintas alturas
  const RIB = []; const r = RNG(7); for (let i = 0; i < 34; i++) { const a = i / 34 * PI * 2 + r() * .2, y0 = 3 + r() * 11, len = 4 + r() * 7, rad = lerp(3.4, 1.4, y0 / 15) + .15;
    const pv = G(body, Math.cos(a) * rad, y0, Math.sin(a) * rad); pv.rotation.y = -a + PI / 2; const strip = box(.55 + r() * .5, len, .08, cm, .02, pv, 0, -len / 2, 0); strip.castShadow = true; RIB.push({ pv, a, ph: r() * 6, len }); }
  // capucha alta con corona de espinas
  const neck = G(chest, 0, 1.6); const head = G(neck); const hood = sphere(1.55, cm, head, 0, 1.4, -.1, 18, 14); hood.scale.set(1, 1.45, 1.05);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), cm); tip.position.set(0, 3.6, -.5); tip.rotation.x = -.4; head.add(tip);
  const face = sphere(1.12, mat(0x020206, { roughness: 1 }), head, 0, 1.25, .42, 16, 12); face.scale.set(.9, 1.2, .7);
  const crown = G(head, 0, 2.6, -.2); for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3; const sp = new THREE.Mesh(new THREE.ConeGeometry(.12, 1.6 + (i % 3) * .7, 5), bone); sp.position.set(Math.sin(a) * 1.3, .3, Math.cos(a) * .6); sp.rotation.set(Math.cos(a) * .3, 0, -Math.sin(a) * .5); crown.add(sp); }
  const eyeM = glowB(0xff1a08, 4.5); const EYES = [-1, 1].map(s => { const e = sphere(.26, eyeM, head, s * .5, 1.45, 1.12, 12, 8); e.scale.set(1.4, .55, .6); e.userData.noOutline = true; return e; });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), new THREE.MeshBasicMaterial({ map: T(128, 64, (c, w, h) => { for (const x of [.34, .66]) { const g = c.createRadialGradient(w * x, h / 2, 0, w * x, h / 2, h * .5); g.addColorStop(0, 'rgba(255,60,30,.9)'); g.addColorStop(1, 'rgba(255,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  halo.position.set(0, 1.45, 1.2); halo.scale.set(.85, .6, 1); halo.material.opacity = .55; halo.userData.noOutline = true; head.add(halo); const EL = new THREE.PointLight(0xff2a10, 6, 10, 1.6); EL.position.set(0, 1.4, 2); head.add(EL);
  // brazos larguísimos: hombro → codo → muñeca → 4 dedos-garra (3 falanges)
  const arm = s => { const sh = G(chest, s * 2.6, .9, 0); const up = box(.8, 6.2, .8, cm, .3, sh, 0, -3.1, 0); const sl = box(1.3, 2.4, 1.3, cm, .4, sh, 0, -1, 0);
    const el = G(sh, 0, -6.2, 0); box(.6, 5.8, .6, dk, .25, el, 0, -2.9, 0); const sleeve = G(el); for (let k = 0; k < 5; k++) { const st = box(.4, 2.2 + k * .3, .06, cm, .02, sleeve, Math.cos(k * 1.3) * .45, -1.4 - k * .2, Math.sin(k * 1.3) * .45); st.rotation.y = k; }
    const wr = G(el, 0, -5.9, 0); box(.9, .9, .5, dk, .2, wr, 0, -.4, 0); const F = []; for (let f = 0; f < 4; f++) { const fx = -.36 + f * .24; let p = G(wr, fx, -.8, f === 0 ? .3 : 0); const ph = []; for (let j = 0; j < 3; j++) { const l = [1.3, 1.1, .9][j]; const seg = new THREE.Mesh(new THREE.CylinderGeometry(j === 2 ? .02 : .09, .12, l, 6), j === 2 ? bone : dk); seg.position.y = -l / 2; p.add(seg); const n = G(p, 0, -l, 0); ph.push(p); p = n; } F.push(ph); }
    return { sh, el, wr, F }; };
  const aL = arm(-1), aR = arm(1);
  root.traverse(o => { if (o.isMesh && !o.userData.noOutline) { o.castShadow = true; o.receiveShadow = true; } });
  const W = { root, body, chest, neck, head, EYES, halo, EL, aL, aR, RIB, cloak };
  // set: T tiempo; v velocidad (0 quieto, 1 andar, 2 correr); pose: {lean, headX, headY, aL:[x,z,e,curl], aR:[...], eyes}
  W.set = (T, o = {}) => { const v = o.v ?? 0, bob = Math.sin(T * (v > 1.5 ? 9 : 4)) * (v ? .35 : .12); body.position.y = .2 + bob * .5 + (o.float ?? 0); body.rotation.x = (o.lean ?? 0) + v * .12; body.rotation.z = Math.sin(T * 1.3) * .03;
    neck.rotation.set((o.headX ?? 0) + Math.sin(T * .9) * .04, (o.headY ?? 0), (o.headZ ?? 0) + Math.sin(T * .7) * .03);
    for (const [A, p, s] of [[aL, o.aL || [], -1], [aR, o.aR || [], 1]]) { const sw = Math.sin(T * (v > 1.5 ? 9 : 4) + (s > 0 ? PI : 0)) * v * .35; A.sh.rotation.set(-(p[0] ?? .1) + sw, 0, s * (p[1] ?? .12)); A.el.rotation.set(-(p[2] ?? .25), 0, 0); A.wr.rotation.set(-(p[4] ?? 0), 0, 0);
      const cu = p[3] ?? .3; A.F.forEach((ph, f) => ph.forEach((n, j) => { n.rotation.x = cu * (j === 0 ? .6 : 1.1) + Math.sin(T * 3 + f + j) * .05; })); }
    RIB.forEach((b, i) => { const t = T * (1.6 + (i % 5) * .2) + b.ph; b.pv.rotation.x = Math.sin(t) * .14 + v * .55 + (o.wind ?? 0); b.pv.rotation.z = Math.sin(t * .8 + 1) * .1; });
    const ek = o.eyes ?? 1; EYES.forEach(e => e.scale.set(1.3 * ek + .01, .6 * ek + .01, .6)); halo.material.opacity = .55 * Math.min(1, ek); EL.intensity = 6 * ek; };
  W.set(0); return W; }

// ---------- BESTIE ----------
const SKIN = T(512, 512, (c, w, h) => { c.fillStyle = '#5a0c08'; c.fillRect(0, 0, w, h); const r = RNG(21); for (let i = 0; i < 3000; i++) { c.fillStyle = r() < .5 ? 'rgba(20,0,0,.25)' : 'rgba(160,40,20,.18)'; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 5, 0, 7); c.fill(); }
  c.lineCap = 'round'; for (let i = 0; i < 70; i++) { let x = r() * w, y = r() * h; c.strokeStyle = '#ff7a1a'; c.lineWidth = 1.5 + r() * 3; c.shadowColor = '#ffb030'; c.shadowBlur = 10; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); } });
const VEIN = T(512, 512, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); const r = RNG(21); for (let i = 0; i < 3000; i++) { r(); r(); r(); r(); } c.lineCap = 'round'; for (let i = 0; i < 70; i++) { let x = r() * w, y = r() * h; c.strokeStyle = '#ff8a2a'; c.lineWidth = 1.5 + r() * 3; c.shadowColor = '#ffb030'; c.shadowBlur = 10; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); } });
export function makeBestie(scene) { const root = G(scene); const sk = new THREE.MeshStandardMaterial({ map: SKIN, emissive: 0xffffff, emissiveMap: VEIN, emissiveIntensity: 1.6, roughness: .45, metalness: .1, color: 0xff8a7a }), horn = mat(0x1a0c0a, { roughness: .3, metalness: .2 }), tooth = mat(0xf2e8d0, { roughness: .3 });
  const body = G(root); const torso = sphere(10, sk, body, 0, 12, 0, 28, 20); torso.scale.set(1.25, 1.3, .85);
  for (const s of [-1, 1]) { const pec = sphere(5.5, sk, body, s * 5.2, 17, 4.6, 18, 14); pec.scale.set(1, .75, .6); const ab = sphere(4.2, sk, body, s * 2.6, 7, 6.2, 16, 12); ab.scale.set(.9, 1.1, .5); }
  for (let k = 0; k < 7; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6 - Math.abs(k - 3) * .8, 6), horn); sp.position.set(0, 10 + k * 3.2, -8.5); sp.rotation.x = -1.1; body.add(sp); }
  const neck = G(body, 0, 25, 1); const head = G(neck); const skull = sphere(6.2, sk, head, 0, 4, 1.4, 22, 16); skull.scale.set(1.05, .95, 1.1); const brow = box(10.6, 2.2, 3.4, sk, 1, head, 0, 5.6, 6.2); brow.rotation.x = .25;
  const jaw = G(head, 0, 1.4, 2); const jm = box(8.6, 2.4, 8, sk, 1, jaw, 0, -1.6, 2.6); for (let k = 0; k < 8; k++) { const t = new THREE.Mesh(new THREE.ConeGeometry(.42, 2 + (k % 2) * .9, 5), tooth); t.position.set(-3.5 + k, -.2, 6.2); jaw.add(t); const u = new THREE.Mesh(new THREE.ConeGeometry(.42, 2 + ((k + 1) % 2) * 1.1, 5), tooth); u.position.set(-3.5 + k, 2.4, 7.4); u.rotation.x = PI; head.add(u); }
  const eyeM = glowB(0xffb020, 4), pupM = new THREE.MeshBasicMaterial({ color: 0x1a0000 }); const EYES = [-1, 1].map(s => { const e = sphere(1.3, eyeM, head, s * 2.7, 4.6, 6.8, 16, 12); e.scale.set(1.3, .75, .5); sphere(.5, pupM, head, s * 2.7, 4.6, 7.4, 10, 8).scale.set(.5, 1.4, .4); e.userData.noOutline = true; return e; });
  const EL = new THREE.PointLight(0xff5010, 30, 60, 1.4); EL.position.set(0, 4, 12); head.add(EL);
  for (const s of [-1, 1]) { const hn = G(head, s * 4.2, 8.4, 0); let p = hn; for (let k = 0; k < 6; k++) { const seg = new THREE.Mesh(new THREE.CylinderGeometry(1.25 - k * .2, 1.4 - k * .2, 3, 8), horn); seg.position.y = 1.5; p.add(seg); const n = G(p, 0, 3, 0); n.rotation.z = -s * .38; n.rotation.x = -.18; p = n; } }
  const arm = s => { const sh = G(body, s * 12.6, 19, 1); sphere(5, sk, sh, 0, 0, 0, 18, 14); const up = sphere(3.4, sk, sh, 0, -6, 0, 16, 12); up.scale.y = 2.1; const el = G(sh, 0, -12, 0); const fo = sphere(3, sk, el, 0, -5, 0, 16, 12); fo.scale.y = 2.1;
    const hand = G(el, 0, -10.6, 0); sphere(3, sk, hand, 0, -1, 0, 14, 10).scale.set(1.2, .8, 1); const F = []; for (let f = 0; f < 4; f++) { const fp = G(hand, -2 + f * 1.35, -2.4, 1); const seg = sphere(.9, sk, fp, 0, -1.6, 0, 10, 8); seg.scale.y = 2; const cl = new THREE.Mesh(new THREE.ConeGeometry(.6, 3.4, 6), horn); cl.position.y = -4.4; cl.rotation.x = PI; fp.add(cl); F.push(fp); } return { sh, el, hand, F }; };
  const aL = arm(-1), aR = arm(1);
  // raíces: tubos que salen de la espalda/cintura hacia abajo y afuera
  const ROOTS = G(body, 0, 0, 0); const rr = RNG(5); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push(new THREE.Vector3(Math.cos(a) * (6 + t * 26), 4 - t * 10 + Math.sin(t * 7 + i) * 2, Math.sin(a) * (5 + t * 24))); } ROOTS.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 1.1 - rr() * .4, 6), sk)); }
  root.traverse(o => { if (o.isMesh && !o.userData.noOutline) { o.castShadow = true; o.receiveShadow = true; } });
  const B = { root, body, neck, head, jaw, EYES, aL, aR, EL, ROOTS, skin: sk };
  B.set = (T, o = {}) => { body.rotation.x = (o.lean ?? 0) + Math.sin(T * .8) * .03; body.rotation.z = Math.sin(T * .6) * .025; body.position.y = Math.sin(T * 1.6) * .4;
    neck.rotation.set((o.headX ?? 0) + Math.sin(T * 1.1) * .05, (o.headY ?? 0) + Math.sin(T * .5) * .08, 0); jaw.rotation.x = (o.jaw ?? .15) + Math.max(0, Math.sin(T * 2.2)) * .08;
    for (const [A, p, s] of [[aL, o.aL || [], -1], [aR, o.aR || [], 1]]) { A.sh.rotation.set(-(p[0] ?? .3), 0, s * (p[1] ?? .4)); A.el.rotation.set(-(p[2] ?? .6), 0, 0); A.F.forEach((f, i) => f.rotation.x = (p[3] ?? .3) + Math.sin(T * 4 + i) * .06); }
    sk.emissiveIntensity = (o.glow ?? 1.6) * (.85 + .15 * Math.sin(T * 3)); };
  B.set(0); return B; }

// ---------- atrezo ----------
// gorra roja tipo Ferrari (escudo amarillo con un caballito estilizado, sin texto)
export function ferrariKappe(p) { const g = G(p); const r = mat(0xd8101a, { roughness: .5 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.75, 24, 10, 0, 6.283, 0, 1.3), r); c.scale.y = .72; g.add(c); const b = box(1.1, .08, .8, r, .03, g, 0, .03, .78); b.rotation.x = .1;
  const sh = textPlane(.42, .52, 48, 60, (cx, w, h) => { cx.fillStyle = '#ffd200'; cx.beginPath(); cx.moveTo(2, 2); cx.lineTo(46, 2); cx.lineTo(46, 40); cx.lineTo(24, 58); cx.lineTo(2, 40); cx.fill(); cx.fillStyle = '#111'; cx.beginPath(); cx.moveTo(18, 44); cx.lineTo(22, 20); cx.lineTo(30, 12); cx.lineTo(28, 24); cx.lineTo(32, 44); cx.fill(); cx.fillStyle = '#1a9a3a'; cx.fillRect(4, 3, 13, 5); cx.fillStyle = '#fff'; cx.fillRect(17, 3, 14, 5); cx.fillStyle = '#d8101a'; cx.fillRect(31, 3, 14, 5); }, .3);
  sh.position.set(0, .42, .62); sh.rotation.x = -.35; g.add(sh); return g; }
export function kochtopf(p) { const g = G(p); const st = mat(0xc8ccd4, { metalness: .92, roughness: .22 }); const pot = new THREE.Mesh(new THREE.CylinderGeometry(1.05, .95, 1.6, 24, 1, true), st); pot.material.side = THREE.DoubleSide; g.add(pot); cyl(.95, .95, .06, st, 24, g, 0, .8, 0);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.28, .07, 6, 12, PI), mat(0x1a1a1e)); h.position.set(s * 1.15, -.2, 0); h.rotation.z = s * PI / 2; g.add(h); } return g; }
export function fahrrad(p) { const g = G(p); const fr = mat(0x2a2e36, { metalness: .6, roughness: .3 }), ac = mat(0xb8f018, { roughness: .4, emissive: 0x2a3a00, emissiveIntensity: .3 }), tire = mat(0x15161a, { roughness: .8 });
  const W = []; for (const z of [-2.1, 2.1]) { const w = G(g, 0, 1.45, z); const t = new THREE.Mesh(new THREE.TorusGeometry(1.35, .16, 8, 28), tire); t.rotation.y = PI / 2; w.add(t); for (let k = 0; k < 8; k++) { const s = cyl(.03, .03, 2.6, mat(0xc8ccd4, { metalness: .9 }), 4, w, 0, 0, 0); s.rotation.x = k * PI / 8; } cyl(.2, .2, .3, fr, 8, w, 0, 0, 0).rotation.z = PI / 2; W.push(w); }
  const bar = (a, b, m = fr, r = .12) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B); const c = cyl(r, r, l, m, 8, g, 0, 0, 0); c.position.copy(A).lerp(B, .5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return c; };
  bar([0, 1.45, -2.1], [0, 1.6, -.2]); bar([0, 1.6, -.2], [0, 3.3, -.8], ac, .14); bar([0, 3.3, -.8], [0, 3.2, 1.5], ac, .14); bar([0, 1.6, -.2], [0, 3.1, 1.6], ac, .15); bar([0, 3.6, 1.7], [0, 1.45, 2.1]); bar([0, 3.3, -.8], [0, 1.45, -2.1]);
  box(.5, .2, 1.3, mat(0x15161a), .08, g, 0, 3.75, -.9); const hb = cyl(.08, .08, 2, fr, 6, g, 0, 4.1, 1.8); hb.rotation.z = PI / 2; cyl(.07, .07, .6, fr, 6, g, 0, 3.8, 1.75);
  const lg = textPlane(1.1, .32, 110, 32, (c, w, h) => { c.fillStyle = '#b8f018'; c.fillRect(0, 0, w, h); c.fillStyle = '#15161a'; c.font = '700 26px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CUBE', w / 2, h / 2 + 1); }, .2);
  for (const s of [-1, 1]) { const l = lg.clone(); l.position.set(s * .16, 2.42, .7); l.rotation.set(-.95, s * PI / 2, 0); g.add(l); } const PED = G(g, 0, 1.6, -.2); for (const s of [-1, 1]) box(.12, .9, .12, fr, 0, PED, s * .3, -.4, 0); g.userData.W = W; g.userData.ped = PED;
  const lamp = box(.4, .4, .4, mat(0xfff4d0, { emissive: 0xfff0c0, emissiveIntensity: 2 }), .1, g, 0, 3.5, 2.1); return g; }
// charquito de tinte negro que resbala (gotas) — se anima desde fuera
export function tropfen(p, n = 10) { const g = G(p); const m = mat(0x08080c, { roughness: .1, metalness: .3 }); const D = []; for (let i = 0; i < n; i++) { const d = sphere(.14, m, g, 0, 0, 0, 8, 6); d.scale.y = 1.6; D.push(d); } g.userData.D = D; return g; }
