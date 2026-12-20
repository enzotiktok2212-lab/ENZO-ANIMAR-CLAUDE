// LINIE — criaturas: Petryk (conejo gigante que solo grita su nombre), los conejos del lado izquierdo,
// Papa Frita (patata gigante que baila) y las patatas del lado derecho. Modelos 3D redondeados (no bloques),
// con ojos 3D (globo, iris, brillo y párpado que se cierra), boca dibujada que se abre, orejas con física,
// brazos y piernas articulados. Pies en y = 0, mirando a +z. Altura base ≈ 6 (conejo) y ≈ 5,4 (patata).
import { THREE, mat, box, cyl, sphere, canvasTex, RNG, clamp, lerp } from './engine.js';

const G = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const PI = Math.PI;
const ell = (r, sx, sy, sz, m, p, x, y, z, ws = 28, hs = 20) => { const s = sphere(r, m, p, x, y, z, ws, hs); s.scale.set(sx, sy, sz); return s; };
const caps = (r, len, m, p, x, y, z) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 8, 16), m); c.position.set(x, y, z); p.add(c); return c; };
const fur = (base, o = {}) => mat(0xffffff, { map: furT(base, o.dark ?? 'rgba(110,50,10,.12)'), roughness: .82, ...o.m });
const furT = (a, b) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const r = RNG(11); for (let i = 0; i < 1400; i++) { c.strokeStyle = r() < .5 ? b : 'rgba(255,250,235,.12)'; c.lineWidth = 1 + r(); const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (r() - .5) * 4, y + 3, x + (r() - .5) * 3, y + 5 + r() * 6); c.stroke(); } }, true);
const potT = (a, spot) => canvasTex(512, 512, (c, w, h) => { const g = c.createRadialGradient(w * .4, h * .35, 20, w / 2, h / 2, w * .7); g.addColorStop(0, '#fff0c0'); g.addColorStop(.35, a); g.addColorStop(1, '#a8743a'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = RNG(5);
  for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${120 + r() * 40},${80 + r() * 30},${30 + r() * 20},${.08 + r() * .12})`; c.beginPath(); c.arc(r() * w, r() * h, .8 + r() * 2.4, 0, 7); c.fill(); }
  for (let i = 0; i < 16; i++) { const x = r() * w, y = r() * h; c.fillStyle = spot; c.beginPath(); c.ellipse(x, y, 5 + r() * 7, 3 + r() * 4, r() * 3, 0, 7); c.fill(); c.strokeStyle = 'rgba(80,45,15,.45)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y + 2, 6, .2, 2.9); c.stroke(); } });

// ---------- ojo 3D: globo blanco, iris, pupila, brillo y párpado (hemisferio que baja) ----------
function eye(par, x, y, z, r, iris, lidM, o = {}) { const g = G(par, x, y, z); g.rotation.y = o.yaw ?? 0;
  const ball = sphere(r, mat(0xffffff, { roughness: .12 }), g, 0, 0, 0, 24, 18);
  const ir = G(g, 0, 0, 0); const i1 = cyl(r * (o.ir ?? .62), r * (o.ir ?? .62), .02, mat(iris, { roughness: .2 }), 24, ir, 0, 0, r * .96); i1.rotation.x = PI / 2; const ring = cyl(r * (o.ir ?? .62) * 1.04, r * (o.ir ?? .62) * 1.04, .015, mat(0x1a0e06), 24, ir, 0, 0, r * .955); ring.rotation.x = PI / 2;
  const pu = cyl(r * .3, r * .3, .03, mat(0x050302, { roughness: .1 }), 18, ir, 0, 0, r * .975); pu.rotation.x = PI / 2;
  const hl = sphere(r * .13, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .8 }), ir, -r * .22, r * .24, r * .99, 8, 6); sphere(r * .06, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .6 }), ir, r * .2, -r * .16, r * .99, 6, 4);
  // párpados superior e inferior (cáscaras de esfera); open 1 = abierto, .5 medio, 0 cerrado
  const up = new THREE.Mesh(new THREE.SphereGeometry(r * 1.08, 24, 12, 0, PI * 2, 0, PI / 2), lidM); g.add(up);
  const lo = new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 24, 12, 0, PI * 2, PI / 2, PI / 2), lidM); g.add(lo);
  const E = { g, ir, up, lo, set(open = 1, lx = 0, ly = 0, happy = 0) { open = clamp(open, 0, 1.2); const q = Math.min(1, open); up.rotation.x = lerp(PI / 2 - .08, -PI * .38, q) - (open > 1 ? .2 : 0); lo.rotation.x = lerp(-PI / 2 + .2, PI * .42, q) * (1 - happy) + happy * -.62; lo.visible = true; ir.rotation.set(-ly * .35, lx * .45, 0); } };
  E.set(1); return E; }
// boca dibujada (plano) — kinds: smile, open (k 0..1), o, flat, grin, frown, shout
const MCACHE = new Map();
function mouthTex(kind, k, col) { k = Math.round(k * 6) / 6; const key = kind + k + col; if (MCACHE.has(key)) return MCACHE.get(key);
  const t = canvasTex(256, 192, (c, w, h) => { c.clearRect(0, 0, w, h); c.lineCap = 'round'; const cx = w / 2, cy = 70;
    if (kind === 'smile') { c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.arc(cx, cy - 40, 62, .5, PI - .5); c.stroke(); }
    else if (kind === 'flat') { c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.moveTo(cx - 34, cy + 10); c.lineTo(cx + 34, cy + 10); c.stroke(); }
    else if (kind === 'frown') { c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.arc(cx, cy + 60, 50, PI + .7, -.7); c.stroke(); }
    else { const ow = kind === 'o' ? 34 : kind === 'grin' ? 80 : 46 + k * 30, oh = kind === 'o' ? 40 : kind === 'grin' ? 40 : 14 + k * 86;
      c.fillStyle = '#4a0a10'; c.beginPath(); if (kind === 'grin') { c.moveTo(cx - ow, cy); c.quadraticCurveTo(cx, cy + oh * 2.2, cx + ow, cy); c.closePath(); } else c.ellipse(cx, cy + oh * .4, ow, oh * .75, 0, 0, 7); c.fill();
      c.fillStyle = '#e8506a'; c.beginPath(); c.ellipse(cx, cy + oh * (kind === 'grin' ? .75 : .85), ow * .55, oh * .3, 0, 0, 7); c.fill();
      if (kind === 'grin' || kind === 'shout' || k > .4) { c.fillStyle = '#ffffff'; c.fillRect(cx - ow * .5, cy - oh * .3 + (kind === 'grin' ? 2 : 0), ow, Math.max(8, oh * .16)); }
      c.strokeStyle = '#2a0608'; c.lineWidth = 6; c.beginPath(); if (kind === 'grin') { c.moveTo(cx - ow, cy); c.quadraticCurveTo(cx, cy + oh * 2.2, cx + ow, cy); c.closePath(); } else c.ellipse(cx, cy + oh * .4, ow, oh * .75, 0, 0, 7); c.stroke(); } });
  MCACHE.set(key, t); return t; }
function mouth(par, w, h, x, y, z, col = '#3a1008') { const m = new THREE.MeshStandardMaterial({ map: mouthTex('smile', 0, col), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.renderOrder = 3; par.add(p); p.userData.set = (kind, k = 0) => { const t = mouthTex(kind, k, col); if (m.map !== t) { m.map = t; m.needsUpdate = true; } }; return p; }

const shadeAll = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };

// =====================================================================================================
// CONEJO (Petryk y los conejos). o: { col, belly, inner, iris, scale, look: 'smug'|'cute', hat }
// =====================================================================================================
export function hase(scene, o = {}) { const root = G(scene); const furM = fur(o.col ?? '#f2a43c'), white = fur(o.belly ?? '#fbf4ea', { dark: 'rgba(160,140,120,.18)' }), pink = mat(o.inner ?? 0xf8a8b8, { roughness: .6 });
  const hips = G(root, 0, 1.75, 0); const body = G(hips, 0, 0, 0);
  ell(1.18, 1, 1.12, .92, furM, body, 0, 1.0, 0); ell(.95, .98, 1.12, .62, white, body, 0, .95, .62);    // tronco y barriga
  const neck = G(body, 0, 2.05, .05); const head = G(neck, 0, .2, 0);
  ell(1.02, 1.04, .96, .98, furM, head, 0, .75, 0);                                      // cabeza
  for (const s of [-1, 1]) ell(.42, 1.05, .86, .9, white, head, s * .3, .38, .72);           // mofletes
  ell(.3, 1, .8, .8, white, head, 0, .14, .74);                                          // barbilla
  const nose = ell(.16, 1.3, .9, .9, mat(0xf27a90, { roughness: .3 }), head, 0, .62, 1.02);
  const M_ = mouth(head, .7, .52, 0, .2, 1.12);
  const wh = mat(0xfaf6f0, { roughness: .4 }); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const w = cyl(.012, .012, 1.3, wh, 4, head, s * (.8), .5 - k * .1, .86); w.rotation.z = s * (PI / 2 + (k - 1) * .14); w.rotation.y = s * -.25; }
  const lidM = fur(o.col ?? '#f2a43c');
  const eyes = [-1, 1].map(s => eye(head, s * .4, .98, .78, .27, o.iris ?? 0x6a3a12, lidM, { yaw: s * .3, ir: .6 }));
  const brows = [-1, 1].map(s => { const b = box(.4, .09, .1, mat(o.brow ?? 0x8a4a1a, { roughness: .8 }), .04, head, s * .42, 1.36, .86); b.rotation.y = s * .3; return b; });
  // orejas: dos segmentos (base y punta) para que se doblen y bailen
  const ears = [-1, 1].map(s => { const b = G(head, s * .42, 1.5, -.05); const m1 = caps(.3, 1.2, furM, b, 0, .9, 0); m1.scale.set(1, 1, .55); const in1 = caps(.17, 1.0, pink, b, 0, .92, .12); in1.scale.set(1, 1, .3);
    const tip = G(b, 0, 1.75, 0); const m2 = caps(.28, .9, furM, tip, 0, .55, 0); m2.scale.set(1, 1, .55); const in2 = caps(.15, .7, pink, tip, 0, .5, .11); in2.scale.set(1, 1, .3); if (o.tips) sphere(.28, mat(o.tips), tip, 0, 1.05, 0, 12, 8).scale.set(1, .9, .6); return { b, tip, s }; });
  // brazos: hombro -> codo -> pata blanca con dedos
  const arms = [-1, 1].map(s => { const sh = G(body, s * .98, 1.62, .15); const u = caps(.27, .7, furM, sh, 0, -.48, 0); const el = G(sh, 0, -.95, 0); caps(.25, .6, furM, el, 0, -.4, 0); const hd = G(el, 0, -.85, 0); ell(.3, 1, .85, 1.05, white, hd, 0, -.05, 0); for (let k = 0; k < 3; k++) ell(.1, 1, 1, 1, white, hd, (k - 1) * .14, -.26, .14, 8, 6); return { sh, el, hd, s }; });
  const legs = [-1, 1].map(s => { const hp = G(hips, s * .55, .2, 0); ell(.62, .95, 1.15, 1.05, furM, hp, 0, -.35, .08); const kn = G(hp, 0, -1.0, .12); caps(.24, .45, furM, kn, 0, -.25, 0); const ft = G(kn, 0, -.62, 0); ell(.36, .9, .52, 1.85, white, ft, 0, 0, .42); for (let k = 0; k < 3; k++) ell(.1, 1, .8, 1, white, ft, (k - 1) * .16, -.02, 1.02, 8, 6); ell(.24, 1, .5, 1, pink, ft, 0, -.1, .2).visible = false; return { hp, kn, ft, s }; });
  const tail = sphere(.38, white, body, 0, .55, -1.0, 14, 10);
  if (o.hat === 'bow') { const bm = mat(0xff4a8a, { roughness: .4 }); for (const s of [-1, 1]) ell(.28, 1.4, .8, .5, bm, head, s * .35, 1.62, .2); sphere(.14, bm, head, 0, 1.62, .25, 10, 8); }
  if (o.hat === 'scarf') { const sm = mat(0x3a8ad8, { roughness: .9 }); const t = new THREE.Mesh(new THREE.TorusGeometry(.72, .2, 8, 20), sm); t.rotation.x = PI / 2; t.position.set(0, 2.0, .05); body.add(t); }
  if (o.hat === 'glasses') { const gm = mat(0x1a1a1a, { metalness: .3, roughness: .4 }); for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.3, .045, 8, 18), gm); r.position.set(s * .4, .98, 1.06); head.add(r); } box(.25, .05, .05, gm, 0, head, 0, 1.0, 1.08); }
  if (o.hat === 'cap') { const cm = mat(0xd82a2a, { roughness: .5 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.95, 20, 10, 0, PI * 2, 0, 1.2), cm); c.position.set(0, 1.0, 0); head.add(c); const v = box(1.1, .08, .8, cm, .03, head, 0, 1.38, .95); v.rotation.x = -.2; }
  shadeAll(root); [...eyes.flatMap(e => [e.up, e.lo])].forEach(m => m.castShadow = false);
  const sc = o.scale ?? 1; root.scale.setScalar(sc);
  const B = { root, hips, body, neck, head, ears, arms, legs, eyes, brows, mouth: M_, nose, tail, kind: 'hase', H: 6.2, spec: { scale: sc }, seed: o.seed ?? 1 };
  // pose(T, o): mode idle | shout | clasp | dance | lean | walk | run | cheer | hug | point | stomp | sleep | shock ; k 0..1 intensidad; face {eyes, mouth, k}
  B.pose = (T, p = {}) => { const m = p.mode ?? 'idle', sd = B.seed, b = Math.sin(T * 2.2 + sd); let lean = 0, tw = 0, hx = 0, hy = 0, hz = 0, by = 0, arm = [[.1, .25, .3], [.1, -.25, .3]], leg = [[0, 0], [0, 0]], earA = .12 + Math.sin(T * 3 + sd) * .05, earT = .1;
    const k = p.k ?? 1;
    if (m === 'idle') { by = b * .04; hx = Math.sin(T * .9 + sd) * .05; hy = Math.sin(T * .7 + sd) * .15; }
    else if (m === 'clasp') { by = b * .04; hy = Math.sin(T * .8 + sd) * .12; hx = .08; arm = [[1.5, .55, 1.6], [1.5, -.55, 1.6]]; }
    else if (m === 'shout') { const j = p.j ?? k; lean = -.18 * j; hx = -.45 * j; by = j * .15; arm = [[.9 + j * .5, .9 * j + .2, 1.2 - j * .6], [.9 + j * .5, -.9 * j - .2, 1.2 - j * .6]]; earA = -.35 * j + .1; earT = -.5 * j; hz = Math.sin(T * 30) * .03 * j; }
    else if (m === 'dance') { const q = T * (p.bpm ?? 6.2) + sd, s1 = Math.sin(q), s2 = Math.sin(q * 2); by = Math.abs(s1) * .35; tw = s1 * .35; hz = s1 * .18; hy = s1 * .25; lean = s2 * .06; arm = [[2.4 + s1 * .5, .5 + s2 * .3, .4], [2.4 - s1 * .5, -.5 + s2 * .3, .4]]; leg = [[Math.max(0, s1) * .7, Math.max(0, s1) * 1.0], [Math.max(0, -s1) * .7, Math.max(0, -s1) * 1.0]]; earA = .15 + s1 * .35; earT = s2 * .5; }
    else if (m === 'lean') { const j = k; lean = .75 * j; hx = -.45 * j; arm = [[.6 * j + .2, .35, .5], [.6 * j + .2, -.35, .5]]; leg = [[-.6 * j, .9 * j], [-.6 * j, .9 * j]]; by = -.25 * j; earA = .3 * j; earT = .4 * j; }
    else if (m === 'walk' || m === 'run') { const run = m === 'run', q = T * (run ? 13 : 8) + sd, s1 = Math.sin(q); by = Math.abs(s1) * (run ? .4 : .14); leg = [[s1 * (run ? .9 : .5), Math.max(0, -Math.cos(q)) * (run ? 1.2 : .6)], [-s1 * (run ? .9 : .5), Math.max(0, Math.cos(q)) * (run ? 1.2 : .6)]]; arm = [[-s1 * .7 + .2, .3, .8], [s1 * .7 + .2, -.3, .8]]; lean = run ? .25 : .05; earA = run ? -.5 : .1 + s1 * .1; earT = run ? -.4 : 0; }
    else if (m === 'cheer') { const j = Math.abs(Math.sin(T * 7 + sd)); by = j * .5; arm = [[2.9, .55 + j * .2, .2], [2.9, -.55 - j * .2, .2]]; leg = [[j * .3, j * .5], [j * .3, j * .5]]; earA = j * .4; earT = j * .3; }
    else if (m === 'hug') { arm = [[1.45, -.25, 1.2], [1.45, .25, 1.2]]; lean = .12; hy = .3; by = b * .03; }
    else if (m === 'point') { arm = [[.3, .2, .3], [1.6, -.1, .05]]; hx = -.05; }
    else if (m === 'shock') { by = .1; arm = [[1.2, 1.0, 1.4], [1.2, -1.0, 1.4]]; hx = -.15; lean = -.1; earA = -.2; earT = -.3; }
    else if (m === 'sleep') { hx = .4; by = b * .03; arm = [[.1, .2, .2], [.1, -.2, .2]]; earA = .6; earT = .8; }
    else if (m === 'stomp') { const j = Math.max(0, Math.sin(T * 6 + sd)); leg = [[j * .9, j * 1.1], [0, 0]]; by = j * .2; arm = [[.4, .6, .6], [.4, -.6, .6]]; }
    if (p.arms) arm = p.arms; if (p.legs) leg = p.legs;
    hips.position.y = 1.75 + by; body.rotation.set(lean, tw, (p.tilt ?? 0)); neck.rotation.set(hx + (p.headX ?? 0), hy + (p.headY ?? 0), hz);
    arms.forEach((a, i) => { const [x, z, e] = arm[i]; a.sh.rotation.set(-x, 0, z * (i ? 1 : 1) + (i ? .12 : -.12)); a.el.rotation.x = -e; });
    legs.forEach((l, i) => { const [x, kk] = leg[i]; l.hp.rotation.x = -x; l.kn.rotation.x = kk; l.ft.rotation.x = -(kk - x) * .4; });
    // orejas con física simple: siguen el giro de la cabeza con retraso
    ears.forEach((e, i) => { const w = Math.sin(T * 5 + sd + i) * .06; e.b.rotation.set(-earA + w, 0, -e.s * (.16 + (p.earOut ?? 0))); e.tip.rotation.set(-earT - Math.sin(T * 4.3 + i + sd) * .1, 0, -e.s * .06); });
    tail.position.x = Math.sin(T * 6 + sd) * .06;
    // cara
    const f = p.face || {}, ex = f.eyes ?? (m === 'shout' ? 'shout' : m === 'dance' || m === 'cheer' ? 'happy' : m === 'shock' ? 'wide' : m === 'sleep' ? 'closed' : o.look === 'smug' ? 'half' : 'open');
    const blink = (T * 1.3 + sd * .37) % 3.7 < .12 ? 1 : 0;
    const op = { open: 1, half: .52, wide: 1.15, closed: 0, happy: .25, shout: .35, angry: .5, sad: .7 }[ex] ?? 1;
    eyes.forEach((e, i) => e.set(blink && ex !== 'closed' ? .05 : op, (f.lx ?? 0), (f.ly ?? 0), ex === 'happy' ? 1 : 0));
    brows.forEach((bw, i) => { const s = i ? 1 : -1; const a = ex === 'shout' || ex === 'angry' ? .45 : ex === 'sad' ? -.35 : ex === 'wide' ? -.15 : o.look === 'smug' ? .22 : 0; bw.rotation.z = s * a; bw.position.y = 1.36 + (ex === 'wide' ? .14 : ex === 'shout' ? -.06 : 0); });
    const mk_ = f.mouth ?? (m === 'shout' ? 'shout' : m === 'dance' || m === 'cheer' ? 'grin' : m === 'shock' ? 'o' : m === 'sleep' ? 'flat' : 'smile');
    M_.userData.set(mk_, f.k ?? (m === 'shout' ? (p.j ?? k) : .5)); M_.scale.setScalar(mk_ === 'shout' ? 1.25 : 1); nose.position.y = .62 + (mk_ === 'shout' ? .05 : 0); };
  B.pose(0); return B; }

// =====================================================================================================
// PATATA (Papa Frita y las patatas). o: { col, iris, scale, cloth, sneak, sprouts, hat }
// =====================================================================================================
export function kartoffel(scene, o = {}) { const root = G(scene); const skin = mat(0xffffff, { map: potT(o.col ?? '#e8b464', o.spot ?? 'rgba(150,95,40,.55)'), roughness: .7, bumpScale: .02 });
  const hips = G(root, 0, 1.55, 0); const body = G(hips, 0, 0, 0);
  const bd = ell(1.55, 1, 1.18, .92, skin, body, 0, 1.75, 0, 36, 28);
  const r = RNG(o.seed ?? 3); for (let i = 0; i < 8; i++) { const a = PI * (.85 + r() * 1.3) + (i % 2 ? PI : 0), y = 1.0 + r() * 1.8; ell(.24 + r() * .12, 1, .7, 1, skin, body, Math.cos(a) * 1.4, y, Math.sin(a) * 1.22 - .05, 12, 8); }   // bultos
  const face = G(body, 0, 2.05, 1.32);
  const lidM = mat(0xffffff, { map: potT(o.col ?? '#e8b464', 'rgba(0,0,0,0)'), roughness: .7 });
  const eyes = [-1, 1].map(s => eye(face, s * .5, .3, -.04, .34, o.iris ?? 0x7a4a1a, lidM, { yaw: s * .22, ir: .72 }));
  const brows = [-1, 1].map(s => { const b = box(.42, .08, .1, mat(0x6a3a12, { roughness: .8 }), .04, face, s * .5, .82, .1); b.rotation.y = s * .2; return b; });
  const blush = [-1, 1].map(s => { const d = cyl(.24, .24, .02, mat(0xff8a9a, { roughness: .6, transparent: true, opacity: .7 }), 18, face, s * .82, -.18, .02); d.rotation.x = PI / 2 - .25; d.rotation.z = s * .4; return d; });
  const M_ = mouth(face, 1.0, .74, 0, -.38, .2, '#5a1808');
  // brotes arriba
  const spr = G(body, 0, 3.55, -.1); const gm = mat(0x9ad84a, { roughness: .55 }), gw = mat(0xe8f4c0, { roughness: .6 });
  const sprouts = (o.sprouts ?? [[-.3, .2], [0, -.1], [.32, .25]]).map(([x, a]) => { const g = G(spr, x, 0, 0); g.rotation.z = a; cyl(.06, .08, .7, gw, 6, g, 0, .35, 0); for (const sx of [-1, 1]) { const lf = ell(.24, 1.3, .35, .8, gm, g, sx * .2, .74, 0, 12, 8); lf.rotation.z = sx * -.6; } return g; });
  // paño blanco atado (como un pañal / taparrabos)
  if (o.cloth !== false) { const cm = mat(o.cloth ?? 0xf8f6f0, { roughness: .9 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.18, .8, 28, 1, true), cm); c.position.y = .55; c.scale.z = .9; body.add(c); c.material.side = THREE.DoubleSide; const k = ell(.25, 1.2, .8, .7, cm, body, .9, .9, 1.0, 10, 8); }
  // brazos finos con guantes blancos y piernas con zapatillas
  const arm_ = mat(0xd8a050, { roughness: .6 }), glove = mat(0xffffff, { roughness: .45 });
  const arms = [-1, 1].map(s => { const sh = G(body, s * 1.45, 1.85, .2); caps(.12, .7, arm_, sh, 0, -.45, 0); const el = G(sh, 0, -.9, 0); caps(.11, .6, arm_, el, 0, -.38, 0); const hd = G(el, 0, -.8, 0); ell(.27, 1, .9, .9, glove, hd, 0, -.05, 0); ell(.11, 1, 1, 1, glove, hd, s * -.2, .05, .12, 8, 6); cyl(.2, .2, .2, glove, 14, hd, 0, .22, 0); return { sh, el, hd, s }; });
  const sn = o.sneak ?? [0x7a5ad8, 0xffffff];
  const legs = [-1, 1].map(s => { const hp = G(hips, s * .55, .25, 0); caps(.14, .5, arm_, hp, 0, -.35, 0); const kn = G(hp, 0, -.8, 0); caps(.13, .4, arm_, kn, 0, -.28, 0); const ft = G(kn, 0, -.62, 0); ell(.34, .95, .6, 1.5, mat(sn[0], { roughness: .4 }), ft, 0, .06, .2); box(.6, .14, 1.05, mat(sn[1], { roughness: .5 }), .06, ft, 0, -.13, .2); return { hp, kn, ft, s }; });
  if (o.hat === 'beret') { const hm = mat(0xd82a3a, { roughness: .6 }); const h = ell(.9, 1.2, .35, 1.1, hm, body, .2, 3.45, 0); h.rotation.z = -.2; sphere(.1, hm, body, .2, 3.8, 0, 8, 6); }
  if (o.hat === 'straw') { const hm = mat(0xe8d080, { roughness: .9 }); cyl(1.4, 1.4, .08, hm, 24, body, 0, 3.4, 0); cyl(.7, .8, .5, hm, 20, body, 0, 3.65, 0); cyl(.82, .82, .16, mat(0xd82a2a), 20, body, 0, 3.5, 0); }
  if (o.hat === 'bandana') { const hm = mat(0x2a6ad8, { roughness: .8 }); const t = new THREE.Mesh(new THREE.TorusGeometry(1.25, .14, 8, 28), hm); t.rotation.x = PI / 2 - .2; t.position.set(0, 3.0, 0); body.add(t); }
  if (o.salt) { const sm = mat(0xffffff, { roughness: .2, emissive: 0xffffff, emissiveIntensity: .25 }); for (let i = 0; i < 40; i++) { const a = r() * 6.283, y = 1 + r() * 2.4; box(.06, .06, .06, sm, 0, body, Math.cos(a) * 1.5, y, Math.sin(a) * 1.35); } }
  shadeAll(root); eyes.forEach(e => { e.up.castShadow = false; e.lo.castShadow = false; });
  const sc = o.scale ?? 1; root.scale.setScalar(sc);
  const B = { root, hips, body, face, eyes, brows, blush, mouth: M_, sprouts, arms, legs, kind: 'kartoffel', H: 5.4, spec: { scale: sc }, seed: o.seed ?? 3 };
  // pose(T, p): mode idle | dance (el baile de Papa Frita: botes, brazos arriba alternos, cadera) | wave | lean | walk | run | cheer | hug | shock | sing
  B.pose = (T, p = {}) => { const m = p.mode ?? 'idle', sd = B.seed; let by = 0, tw = 0, tz = 0, tx = 0, arm = [[.15, .35, .2], [.15, -.35, .2]], leg = [[0, 0], [0, 0]], sw = Math.sin(T * 2.5 + sd) * .08; const k = p.k ?? 1;
    if (m === 'idle') { by = Math.sin(T * 2.4 + sd) * .05; tz = Math.sin(T * 1.2 + sd) * .04; }
    else if (m === 'dance' || m === 'sing') { const q = T * (p.bpm ?? 6.6) + sd * (p.sync ? 0 : 1), s1 = Math.sin(q), s2 = Math.sin(q * 2), up = Math.abs(Math.cos(q));
      by = up * .55 * k; tz = s1 * .22 * k; tw = s1 * .3 * k; arm = [[2.5 + s2 * .5, .6 + s1 * .4, .3 + Math.max(0, s1) * .9], [2.5 - s2 * .5, -.6 + s1 * .4, .3 + Math.max(0, -s1) * .9]]; leg = [[Math.max(0, s1) * .8, Math.max(0, s1) * 1.1], [Math.max(0, -s1) * .8, Math.max(0, -s1) * 1.1]]; sw = s2 * .5; }
    else if (m === 'wave') { arm = [[.2, .4, .2], [2.6, -.4 + Math.sin(T * 10) * .35, .6]]; by = Math.sin(T * 3) * .05; }
    else if (m === 'lean') { tx = .55 * k; arm = [[.7 * k, .4, .6], [.7 * k, -.4, .6]]; leg = [[-.5 * k, .8 * k], [-.5 * k, .8 * k]]; by = -.2 * k; }
    else if (m === 'walk' || m === 'run') { const run = m === 'run', q = T * (run ? 13 : 8.5) + sd, s1 = Math.sin(q); by = Math.abs(s1) * (run ? .35 : .14); tz = s1 * .08; leg = [[s1 * (run ? 1 : .6), Math.max(0, -Math.cos(q)) * (run ? 1.2 : .7)], [-s1 * (run ? 1 : .6), Math.max(0, Math.cos(q)) * (run ? 1.2 : .7)]]; arm = [[-s1 * .8 + .2, .4, .7], [s1 * .8 + .2, -.4, .7]]; tx = run ? .15 : 0; }
    else if (m === 'cheer') { const j = Math.abs(Math.sin(T * 7 + sd)); by = j * .6; arm = [[2.9, .6, .2], [2.9, -.6, .2]]; leg = [[j * .3, j * .6], [j * .3, j * .6]]; }
    else if (m === 'hug') { arm = [[1.4, -.3, 1.1], [1.4, .3, 1.1]]; tx = .1; }
    else if (m === 'shock') { arm = [[1.3, 1.1, 1.5], [1.3, -1.1, 1.5]]; by = .15; tx = -.1; }
    if (p.arms) arm = p.arms; if (p.legs) leg = p.legs;
    hips.position.y = 1.55 + by; body.rotation.set(tx, tw, tz);
    arms.forEach((a, i) => { const [x, z, e] = arm[i]; a.sh.rotation.set(-x, 0, z + (i ? .15 : -.15)); a.el.rotation.x = -e; });
    legs.forEach((l, i) => { const [x, kk] = leg[i]; l.hp.rotation.x = -x; l.kn.rotation.x = kk; l.ft.rotation.x = -(kk - x) * .4; });
    sprouts.forEach((s, i) => { s.rotation.x = Math.sin(T * 4 + i + sd) * .12 + sw * .5; });
    const f = p.face || {}, ex = f.eyes ?? (m === 'dance' || m === 'cheer' || m === 'sing' ? 'happy' : m === 'shock' ? 'wide' : 'open');
    const blink = (T * 1.1 + sd * .53) % 4.1 < .12 ? 1 : 0, op = { open: 1, half: .55, wide: 1.15, closed: 0, happy: .3, angry: .55, sad: .7 }[ex] ?? 1;
    eyes.forEach(e => e.set(blink && ex !== 'closed' ? .05 : op, f.lx ?? 0, f.ly ?? 0, ex === 'happy' ? 1 : 0));
    brows.forEach((bw, i) => { const s = i ? 1 : -1; bw.rotation.z = s * (ex === 'angry' ? .4 : ex === 'sad' ? -.35 : ex === 'wide' ? -.2 : 0); bw.position.y = .82 + (ex === 'wide' ? .12 : 0); });
    const mk_ = f.mouth ?? (m === 'sing' ? 'open' : m === 'dance' || m === 'cheer' ? 'grin' : m === 'shock' ? 'o' : 'smile');
    M_.userData.set(mk_, f.k ?? (m === 'sing' ? .3 + Math.abs(Math.sin(T * 11)) * .6 : .5)); };
  B.pose(0); return B; }

// ---------- multitud instanciada (lejana) de conejos o patatas: siluetas redondas con orejas o brotes ----------
export function herde(scene, kind, n, cols) { const g = G(scene); const o = new THREE.Object3D(); const r = RNG(kind === 'hase' ? 7 : 9);
  const parts = kind === 'hase'
    ? [[new THREE.SphereGeometry(1.1, 14, 10), 0, 2.6, 0, [1, 1.15, .95], 'c'], [new THREE.SphereGeometry(.95, 14, 10), 0, 4.6, 0, [1, .95, 1], 'c'], [new THREE.CapsuleGeometry(.26, 1.4, 4, 8), -.4, 6.2, 0, [1, 1, .55], 'c'], [new THREE.CapsuleGeometry(.26, 1.4, 4, 8), .4, 6.2, 0, [1, 1, .55], 'c'], [new THREE.SphereGeometry(.8, 12, 8), 0, 2.5, .45, [1, 1.1, .6], 'w'], [new THREE.SphereGeometry(.45, 10, 8), -.5, .3, .3, [.9, .5, 1.6], 'w'], [new THREE.SphereGeometry(.45, 10, 8), .5, .3, .3, [.9, .5, 1.6], 'w']]
    : [[new THREE.SphereGeometry(1.5, 16, 12), 0, 3.2, 0, [1, 1.18, .92], 'c'], [new THREE.CapsuleGeometry(.1, .9, 4, 6), -.5, .9, 0, [1, 1, 1], 'l'], [new THREE.CapsuleGeometry(.1, .9, 4, 6), .5, .9, 0, [1, 1, 1], 'l'], [new THREE.SphereGeometry(.32, 10, 8), -.5, .2, .2, [.95, .6, 1.5], 's'], [new THREE.SphereGeometry(.32, 10, 8), .5, .2, .2, [.95, .6, 1.5], 's'], [new THREE.SphereGeometry(.2, 8, 6), 0, 5.0, 0, [1.4, .5, .9], 'g']];
  const IM = parts.map(([geo, x, y, z, s, t]) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .75, map: t === 'c' && kind !== 'hase' ? potT('#e8b464', 'rgba(150,95,40,.5)') : null }); const im = new THREE.InstancedMesh(geo, m, n); im.castShadow = true; im.receiveShadow = true; g.add(im); return { im, x, y, z, s, t }; });
  const P = []; const col = new THREE.Color();
  for (let i = 0; i < n; i++) { const cc = cols[i % cols.length]; IM.forEach(p => { col.setHex(p.t === 'c' ? cc : p.t === 'w' ? 0xfbf4ea : p.t === 'l' ? 0xd8a050 : p.t === 's' ? [0x7a5ad8, 0xd82a2a, 0x2a8ad8, 0x3ab85a][i % 4] : 0x9ad84a); p.im.setColorAt(i, col); }); P.push({ x: 0, z: 0, ry: 0, s: .9 + r() * .25, ph: r() * 6.283 }); }
  IM.forEach(p => p.im.instanceColor.needsUpdate = true);
  // place(i, x, z, ry, T, mode): mode 'bob' | 'dance' | 'jump' | 'still'
  g.userData = { n, P, set(list, T, mode = 'bob') { const d = new THREE.Object3D(); for (let i = 0; i < n; i++) { const q = list[i]; const p = P[i]; const ph = p.ph + T * (mode === 'dance' ? 6.6 : mode === 'jump' ? 7 : 2.5);
      const y = !q ? -999 : mode === 'still' ? 0 : mode === 'bob' ? Math.abs(Math.sin(ph)) * .15 : Math.abs(Math.sin(ph)) * (mode === 'dance' ? .7 : 1.1); const rz = mode === 'dance' ? Math.sin(ph) * .2 : 0;
      IM.forEach(pt => { if (!q) { d.position.set(0, -999, 0); d.scale.setScalar(.001); } else { d.position.set(q[0], y, q[1]); d.rotation.set(0, q[2] ?? 0, rz); d.scale.setScalar(p.s); d.updateMatrix(); const m = d.matrix.clone(); const l = new THREE.Object3D(); l.position.set(pt.x, pt.y, pt.z); l.scale.set(...pt.s); l.updateMatrix(); m.multiply(l.matrix); pt.im.setMatrixAt(i, m); return; } d.updateMatrix(); pt.im.setMatrixAt(i, d.matrix); }); }
    IM.forEach(pt => pt.im.instanceMatrix.needsUpdate = true); } };
  return g; }
