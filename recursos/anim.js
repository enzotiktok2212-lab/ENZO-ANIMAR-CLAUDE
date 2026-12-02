// Animación más fluida para el motor de «In dieser Stadt» (técnicas del plugin roblox-shorts, adaptadas a nuestros
// personajes con codos: pose { aLx, aLz, aLe, aRx, aRz, aRe, lLx, lLk, lRx, lRk, lean, twist, headX, headY, headZ, hipY, sx }).
// Todo es función pura del tiempo (cualquier fotograma se puede dibujar suelto), salvo suavizar() y desenfoqueMov(),
// que recuerdan el fotograma anterior y no hacen nada si el fotograma no es consecutivo (render repartido = seguro).
import * as THREE from 'three';
// El motor se pasa una vez: usarMotor({ applyPose }) (así sirve con cualquier copia de engine.js de cada pieza).
let applyPose = () => { throw new Error('anim.js: llama antes a usarMotor({ applyPose })'); };
export const usarMotor = m => { applyPose = m.applyPose; };
export { burstAt, loopFx, resetBursts } from './particulas.js';

const D = d => d * Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const back = x => { x = cl(x); const k = 1.7; return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2; };   // pasa un poco y vuelve
// envolvente de un gesto: anticipación → acción con rebote → asentarse (0..1)
export const envolvente = (te, dur, a = .25, r = .3) => (te < 0 || te > dur ? 0 : Math.min(back(te / a), sm((dur - te) / r)));

// ---------- 1. Gestos (34, de roblox-shorts) ----------
// Cada uno: (te, k) → { armL:[adelante°, fuera°, codo°], armR, legL:[adelante°, rodilla°], legR, head:[abajo°, giro°, ladeo°], torso:[inclinar°, girar°] }
// y lift (saltitos, en unidades). Los codos son nuestros (el original tiene brazos rígidos).
const G = {
  saludar: { dur: 2.1, f: (te, k) => ({ armR: [150 * k, 14 + 32 * k * (.5 + .5 * Math.sin(te * 12.5)), 35 * k], head: [0, 0, -6 * k], torso: [0, -8 * k] }) },
  senalar: { dur: 1.6, f: (te, k) => ({ armR: [92 * k, 2, 0], head: [-3 * k, -6 * k, 0], torso: [4 * k, -10 * k] }) },
  celebrar: { dur: 2, lift: te => (te > .2 && te < 1.7 ? .42 * Math.abs(Math.sin((te - .2) * 6.5)) : 0), f: (te, k) => { const p = Math.abs(Math.sin(te * 6.5)); return { armL: [168 * k, 18 + 12 * p, 10 * k], armR: [168 * k, 18 + 12 * p, 10 * k], head: [-12 * k, 0, 0], torso: [-5 * k, 0] }; } },
  reir: { dur: 1.9, f: (te, k) => { const s = Math.sin(te * 17); return { armL: [22 * k, 16 * k, 60 * k], armR: [22 * k, 16 * k, 60 * k], head: [(-14 + 4 * s) * k, 0, 3 * s * k], torso: [(-8 + 3 * s) * k, 0] }; } },
  bailar: { dur: 3.2, loop: true, lift: te => .32 * Math.abs(Math.sin(te * 8)), f: (te, k) => { const s = Math.sin(te * 8); return { armL: [(90 + 60 * s) * k, 12, 40 * k], armR: [(90 - 60 * s) * k, 12, 40 * k], legL: [s > 0 ? 28 * s * k : 0, s > 0 ? 40 * s * k : 0], legR: [s < 0 ? -28 * s * k : 0, s < 0 ? -40 * s * k : 0], head: [0, 0, 8 * s * k], torso: [0, 10 * s * k] }; } },
  bailar2: { dur: 3.2, loop: true, f: (te, k) => { const s = Math.sin(te * 5.5); return { armL: [12 * k, (95 + 25 * s) * k, 60 * k], armR: [12 * k, (95 - 25 * s) * k, 60 * k], head: [0, 0, -10 * s * k], torso: [0, 18 * s * k] }; } },
  encoger: { dur: 1.3, f: (te, k) => ({ armL: [28 * k, 34 * k, 70 * k], armR: [28 * k, 34 * k, 70 * k], head: [-4 * k, 0, 10 * k] }) },
  facepalm: { dur: 1.8, f: (te, k) => ({ armR: [95 * k, 6, 105 * k], head: [16 * k, -8 * k, 6 * k], torso: [8 * k, 0] }) },
  aplaudir: { dur: 1.8, f: (te, k) => { const b = -(18 + 10 * Math.abs(Math.sin(te * 11))) * k; return { armL: [62 * k, b, 30 * k], armR: [62 * k, b, 30 * k], head: [-4 * k, 0, 0] }; } },
  asentir: { dur: 1.1, a: .12, f: (te, k) => ({ head: [14 * k * Math.max(0, Math.sin(te * 11)), 0, 0] }) },
  negar: { dur: 1.2, a: .12, f: (te, k) => ({ head: [4 * k, 24 * k * Math.sin(te * 12), 0] }) },
  pensar: { dur: 2.2, f: (te, k) => ({ armR: [70 * k, 4, 110 * k], armL: [30 * k, -10 * k, 80 * k], head: [-6 * k, 10 * k, 12 * k], torso: [0, -4 * k] }) },
  llorar: { dur: 2.2, f: (te, k) => { const s = Math.sin(te * 20); return { armL: [95 * k, 8, 110 * k], armR: [95 * k, 8, 110 * k], head: [(16 + 2 * s) * k, 0, 0], torso: [(8 + 2 * s) * k, 0] }; } },
  pisoton: { dur: 1, f: (te, k) => { const up = te < .28 ? sm(te / .28) : te < .4 ? 1 - sm((te - .28) / .12) : 0; return { armL: [-8 * k, 10 * k, 20 * k], armR: [-8 * k, 10 * k, 20 * k], legR: [40 * up, 50 * up], head: [12 * k, 0, 0], torso: [10 * k, 0] }; } },
  musculo: { dur: 1.8, f: (te, k) => { const p = 6 * Math.sin(te * 9); return { armL: [(20 + p) * k, 82 * k, 100 * k], armR: [(20 + p) * k, 82 * k, 100 * k], head: [-6 * k, 0, 0], torso: [-4 * k, 0] }; } },
  reverencia: { dur: 1.6, f: (te, k) => ({ head: [12 * k, 0, 0], torso: [32 * k, 0], armL: [6 * k, 2, 0], armR: [6 * k, 2, 0] }) },
  rascarse: { dur: 1.8, f: (te, k) => ({ armR: [(150 + 6 * Math.sin(te * 16)) * k, 14 * k, 90 * k], head: [4 * k, 0, 14 * k] }) },
  saludo_militar: { dur: 1.6, f: (te, k) => ({ armR: [120 * k, 34 * k, 120 * k], head: [-4 * k, 0, 0] }) },
  mirar_alrededor: { dur: 2.2, f: (te, k) => ({ head: [-2 * k, 38 * k * Math.sin(te * 2.9), 0], torso: [0, 8 * k * Math.sin(te * 2.9)] }) },
  llamar_puerta: { dur: 1.5, f: (te, k) => { const b = Math.max(0, Math.sin(te * 22)) * (te % .75 < .42 ? 1 : 0); return { armR: [(95 - 22 * b) * k, 4, (70 + 30 * b) * k], torso: [7 * k, -6 * k], head: [2 * k, 0, 0] }; } },
  gritar: { dur: 2.2, loop: true, lift: te => .12 * Math.abs(Math.sin(te * 9)), f: (te, k) => { const s = Math.sin(te * 19); return { armL: [(138 + 9 * s) * k, 34 * k, 20 * k], armR: [(138 - 9 * s) * k, 34 * k, 20 * k], head: [-12 * k, 9 * Math.sin(te * 8) * k, 0], torso: [-7 * k, 0] }; } },
  discutir: { dur: 2.4, loop: true, f: (te, k) => { const s = Math.sin(te * 9), c = Math.sin(te * 9 + 2.1); return { armR: [(72 + 34 * s) * k, 10 * k, 40 * k], armL: [(48 + 28 * c) * k, 12 * k, 50 * k], head: [4 * k, 11 * Math.sin(te * 4.5) * k, 0], torso: [9 * k, 5 * Math.sin(te * 4.5) * k] }; } },
  cargar: { dur: 2.4, loop: true, f: (te, k) => { const b = Math.sin(te * 7); return { armL: [(76 + 2 * b) * k, -7 * k, 25 * k], armR: [(76 - 2 * b) * k, -7 * k, 25 * k], torso: [-5 * k, 0], head: [-3 * k, 0, 0] }; } },
  levantar: { dur: 2.2, loop: true, f: (te, k) => ({ armR: [(166 + 3 * Math.sin(te * 6)) * k, 8 * k, 5 * k], head: [-7 * k, 0, 0], torso: [-3 * k, 0] }) },
  levantar_pesado: { dur: 2.4, loop: true, f: (te, k) => { const s = Math.sin(te * 26) * 1.5; return { armL: [(172 + s) * k, 14 * k, 8 * k], armR: [(172 - s) * k, 14 * k, 8 * k], legL: [0, 7 * k], legR: [0, 7 * k], head: [-10 * k, 0, 0], torso: [-5 * k, 0] }; } },
  retroceder: { dur: 1.5, lift: te => (te < .28 ? .3 * Math.sin(te / .28 * Math.PI) : 0), f: (te, k) => ({ armL: [52 * k, 38 * k, 60 * k], armR: [52 * k, 38 * k, 60 * k], head: [-11 * k, 0, 0], torso: [-15 * k, 0] }) },
  asomarse: { dur: 2.2, f: (te, k) => ({ armR: [120 * k, 30 * k, 60 * k], head: [2 * k, 26 * Math.sin(te * 2.6) * k, 0], torso: [11 * k, 9 * Math.sin(te * 2.6) * k] }) },
  empujar: { dur: 1.2, f: (te, k) => { const t = Math.min(1, te / .16), o = te < .16 ? t : Math.max(.55, 1 - (te - .16) * .6); return { armL: [88 * o * k, -4, 10], armR: [88 * o * k, -4, 10], torso: [14 * o * k, 0], head: [4 * k, 0, 0] }; } },
  golpear: { dur: 1.2, f: (te, k) => { const w = te < .22 ? te / .22 : 1, hit = te < .22 ? 0 : Math.min(1, (te - .22) / .1); return { armR: [(165 * w - 125 * hit) * k, 10, 30 * w * (1 - hit)], torso: [(-10 * w + 26 * hit) * k, (-18 * w + 30 * hit) * k], head: [6 * hit * k, 0, 0] }; } },
  dar: { dur: 1.8, f: (te, k) => ({ armR: [82 * k, -6 * k, 10 * k], torso: [8 * k, 0], head: [4 * k, 0, 0] }) },
  coger: { dur: 1.8, f: (te, k) => ({ armL: [70 * k, -8 * k, 15 * k], armR: [70 * k, -8 * k, 15 * k], head: [6 * k, 0, 0] }) },
  abrazar: { dur: 2, f: (te, k) => ({ armL: [72 * k, -34 * k, 50 * k], armR: [72 * k, -34 * k, 50 * k], torso: [10 * k, 0], head: [8 * k, 0, 10 * k] }) },
  chocar_cinco: { dur: 1.3, f: (te, k) => { const snap = te > .3 && te < .42 ? 12 : 0; return { armR: [(148 + snap) * k, 6, 10 * k], head: [-6 * k, 0, 0], torso: [-4 * k, -8 * k] }; } },
  saltar: { dur: 1.3, lift: te => (te > .12 && te < 1.1 ? 1.05 * Math.abs(Math.sin((te - .12) * 6.4)) : 0), f: (te, k) => ({ armL: [150 * k, 22, 20 * k], armR: [150 * k, 22, 20 * k], legL: [18 * k, 50 * k], legR: [18 * k, 50 * k], head: [-8 * k, 0, 0] }) },
};
export const GESTOS = G;
export const NOMBRES_GESTOS = Object.keys(G);

// convierte un gesto (grados) a nuestra pose (radianes)
export function aPose(g, lift = 0) {
  const p = {};
  if (g.armL) { p.aLx = D(g.armL[0]); p.aLz = D(Math.max(-30, g.armL[1] ?? 0)) + .06; p.aLe = D(g.armL[2] ?? 0) + .12; }
  if (g.armR) { p.aRx = D(g.armR[0]); p.aRz = D(Math.max(-30, g.armR[1] ?? 0)) + .06; p.aRe = D(g.armR[2] ?? 0) + .12; }
  if (g.legL) { p.lLx = D(g.legL[0]); p.lLk = D(g.legL[1] ?? 0); }
  if (g.legR) { p.lRx = D(g.legR[0]); p.lRk = D(g.legR[1] ?? 0); }
  if (g.head) { p.headX = D(g.head[0]); p.headY = D(g.head[1] ?? 0); p.headZ = D(g.head[2] ?? 0); }
  if (g.torso) { p.lean = D(g.torso[0]); p.twist = D(g.torso[1] ?? 0); }
  if (lift) p.hipY = 2.05 + lift;
  return p;
}
// Pose del gesto `nombre`, te s después de empezar (null fuera). o.energia (0,5–1,5), o.espejo (con la otra mano).
export function gesto(nombre, te, o = {}) {
  const E = G[nombre]; if (!E) throw new Error('gesto desconocido: ' + nombre + ' (' + NOMBRES_GESTOS.join(', ') + ')');
  const dur = o.dur ?? E.dur; if (te < 0 || (!E.loop && te > dur)) return null;
  const k = envolvente(E.loop ? Math.min(te, .5) : te, E.loop ? 1e9 : dur, E.a ?? .25, .3) * (o.energia ?? 1);
  let g = E.f(te, k); if (o.espejo) g = { ...g, armL: g.armR, armR: g.armL, legL: g.legR, legR: g.legL, head: g.head && [g.head[0], -g.head[1], -g.head[2]], torso: g.torso && [g.torso[0], -g.torso[1]] };
  return aPose(g, E.lift ? E.lift(te) * k : 0);
}
// Añade el gesto encima de una pose base (p. ej. la de actuar/caminar): ponGesto(ch, 'saludar', lt - .3, base)
export function ponGesto(ch, nombre, te, base = {}, o = {}) {
  const g = gesto(nombre, te, o); if (!g) { applyPose(ch, base); return false; }
  const p = { ...base }; for (const [k, v] of Object.entries(g)) p[k] = k === 'hipY' ? (base.hipY ?? 2.05) + (v - 2.05) : (k in base && ['lean', 'twist', 'headX', 'headY', 'headZ'].includes(k) ? base[k] + v : v);
  applyPose(ch, p); return true;
}

// ---------- 2. Reacción por emoción (una pose grande por plano, como en el juego) ----------
// familia: 'shock' | 'feliz' | 'enfado' | 'triste' | 'preocupado' | 'chulo' | 'explica'. r (0..1) elige variante.
export function reaccion(familia, k = 1, r = 0) {
  const pick = (...o) => o[Math.floor(r * o.length) % o.length]; let g;
  switch (familia) {
    case 'shock': g = { armL: [72, 62, 30], armR: [72, 62, 30], head: [-8, 0, 0], torso: [-6, 0] }; break;           // brazos arriba y fuera
    case 'feliz': g = pick({ armL: [148, 30, 10], armR: [148, 30, 10], head: [-10, 0, 0], torso: [-4, 0] }, { armR: [152, 14, 10], armL: [10, 10, 20], head: [-6, 0, 6] }); break;
    case 'enfado': g = pick({ armR: [92, 4, 0], armL: [-4, 6, 30], torso: [8, -8], head: [6, 0, 0] }, { armL: [92, 4, 0], armR: [-4, 6, 30], torso: [8, 8], head: [6, 0, 0] }); break;
    case 'triste': g = { armL: [95, 8, 110], armR: [95, 8, 110], head: [16, 0, 0], torso: [8, 0] }; break;             // manos a la cara
    case 'preocupado': g = { armL: [150, 26, 100], armR: [150, 26, 100], head: [4, 0, 0] }; break;                       // manos a la cabeza
    case 'chulo': g = { armR: [-8, 42, 90], armL: [12, 8, 20], head: [-4, 0, 10], torso: [0, 8] }; break;               // mano en la cadera
    default: g = pick({ armR: [76, 16, 40], head: [0, 0, 4] }, { armL: [38, 52, 50], armR: [38, 52, 50], head: [-3, 0, 0] }, { armR: [92, 4, 0], torso: [4, -8] });
  }
  const s = v => v && v.map(x => x * k); return aPose({ armL: s(g.armL), armR: s(g.armR), head: s(g.head), torso: s(g.torso) });
}
// la reacción entra con rebote un instante después del corte (te = s desde el corte o desde la palabra)
export const reaccionEn = (familia, te, r = 0, retraso = .12) => reaccion(familia, back(cl((te - retraso) / .3)), r);

// ---------- 3. Pop al entrar (squash & stretch en los primeros 0,2–0,3 s) ----------
export function pop(ch, te, fuerza = 1) {
  const s0 = ch.spec.scale || 1; if (te < 0 || te > .32) { ch.root.scale.setScalar(s0); return; }
  const k = te / .32, sq = Math.sin(k * Math.PI * 2) * Math.exp(-k * 3) * .14 * fuerza;
  ch.root.scale.set(s0 * (1 + sq * .6), s0 * (1 - sq), s0 * (1 + sq * .6));
}
// aterrizaje: aplastar + 1–2 rebotes cortos (te = s desde que toca el suelo)
export function aterrizar(ch, te, alto = 1) {
  const s0 = ch.spec.scale || 1; if (te < 0 || te > .6) { ch.root.scale.setScalar(s0); return 0; }
  const sq = Math.exp(-te * 9) * Math.cos(te * 26) * .22 * alto; ch.root.scale.set(s0 * (1 + sq * .5), s0 * (1 - sq), s0 * (1 + sq * .5));
  return Math.abs(Math.sin(te * 13)) * Math.exp(-te * 7) * .5 * alto;   // altura del rebote (súmala a root.position.y)
}

// ---------- 4. Suavizado de poses (inercialización, ~0,15 s) ----------
// Llamar DESPUÉS de applyPose en cada fotograma: si una pose salta dentro del plano, se funde en vez de dar un tirón.
// En un corte (corte=true) o un fotograma no consecutivo, no hace nada.
const MEM = new Map();
export function suavizar(ch, t, corte = false, fps = 30, tau = .05) {
  const gs = [ch.aL.sh, ch.aL.el, ch.aR.sh, ch.aR.el, ch.neck, ch.spine], dt = 1 / fps, decay = Math.exp(-dt / tau);
  const tgt = []; for (const g of gs) tgt.push(g.rotation.x, g.rotation.y, g.rotation.z);
  const m = MEM.get(ch); const pos = ch.root.position;
  if (!m || corte || Math.abs(t - m.t - dt) > dt * .5 || pos.distanceTo(m.pos) > 1.5) { MEM.set(ch, { t, tgt, d: tgt.map(() => 0), off: tgt.map(() => 0), out: tgt.slice(), pos: pos.clone() }); return; }
  const out = [];
  for (let i = 0; i < tgt.length; i++) { const dl = tgt[i] - m.tgt[i];
    if (Math.abs(dl) > .3 && Math.abs(dl) > 2.5 * Math.abs(m.d[i]) + .1) m.off[i] = m.out[i] - tgt[i]; else m.off[i] *= decay;
    if (Math.abs(m.off[i]) < 1e-3) m.off[i] = 0; out.push(tgt[i] + m.off[i]); m.d[i] = dl; }
  gs.forEach((g, j) => g.rotation.set(out[j * 3], out[j * 3 + 1], out[j * 3 + 2]));
  Object.assign(m, { t, tgt, out, pos: pos.clone() });
}

// ---------- 5. Cámara ----------
const n3 = (t, a, b, c) => (Math.sin(t * a) + .6 * Math.sin(t * b + 1.3) + .35 * Math.sin(t * c + 2.1)) / 1.95;
// sacudida: amt 1 = correr, 2–3 = impacto. Llamar tras colocar y apuntar la cámara.
export function sacudida(camera, t, amt = 1) { camera.rotateX(D(.7 * amt * n3(t, 31, 47, 73))); camera.rotateY(D(.7 * amt * n3(t, 37, 53, 61))); camera.rotateZ(D(.35 * amt * n3(t, 29, 43, 67))); }
// impacto que se apaga solo (te = s desde el golpe)
export const impacto = (camera, t, te, fuerza = 2.5) => { if (te >= 0 && te < .6) sacudida(camera, t, fuerza * Math.exp(-te * 7)); };
// inclinación holandesa en golpes y caídas (≤5°, nunca dos planos seguidos)
export const holandes = (camera, deg) => camera.rotateZ(D(deg));
// Curvas de movimiento de plano (k = 0..1 del plano): suaves, con un pelín de inercia al final.
export const curva = { lenta: k => sm(k), suave: k => 1 - (1 - cl(k)) ** 2.2, golpe: k => back(cl(k / .35)), muelle: k => { k = cl(k); return 1 - Math.exp(-6 * k) * Math.cos(9 * k); } };
// Movimiento de cámara alrededor de un sujeto c={x,y,z}: devuelve { pos, mira, fov } para tu cam(pos, mira, fov).
// tipo: 'empuje' (acercar 10–25 %), 'alejar', 'arco' (gira alrededor), 'grua' (sube y mira abajo), 'bajada', 'travelling' (lateral),
// 'vertigo' (dolly zoom: se acerca y abre el objetivo: el fondo se estira), 'orbita' (vuelta completa lenta).
export function movCam(tipo, c, k, o = {}) {
  const d = o.d ?? 10, yaw = o.yaw ?? 0, pitch = o.pitch ?? .12, fov = o.fov ?? 40, a = o.amt ?? 1, e = (o.curva ?? curva.suave)(k);
  let dd = d, yy = yaw, pp = pitch, ff = fov, side = 0, up = 0;
  switch (tipo) {
    case 'empuje': dd = d * (1 - .2 * a * e); break;
    case 'alejar': dd = d * (1 + .3 * a * e); break;
    case 'arco': yy = yaw + D(25) * a * (e - .5); break;
    case 'orbita': yy = yaw + D(90) * a * e; break;
    case 'grua': pp = pitch + D(28) * a * e; break;
    case 'bajada': pp = pitch + D(28) * a * (1 - e); break;
    case 'travelling': side = (e - .5) * d * .45 * a; break;
    case 'vertigo': { dd = d * (1 - .45 * a * e); const w = Math.tan(D(fov) / 2) * d; ff = 2 * Math.atan(w / dd) * 180 / Math.PI; break; }
  }
  const pos = new THREE.Vector3(c.x + Math.sin(yy) * Math.cos(pp) * dd + Math.cos(yy) * side, c.y + Math.sin(pp) * dd + up, c.z + Math.cos(yy) * Math.cos(pp) * dd - Math.sin(yy) * side);
  const mira = new THREE.Vector3(c.x + Math.cos(yy) * side * .6, c.y - Math.tan(D(ff) / 2) * dd * .16, c.z - Math.sin(yy) * side * .6);
  return { pos, mira, fov: ff };
}
// Encuadre de primer plano: la cara ocupa `fill` del ancho; devuelve la distancia (para el foco del DOF).
export function primerPlano(camera, ch, { fill = .55, fov = 35, alto = -.35, lado = 0, giro = 0 } = {}) {
  ch.root.updateMatrixWorld(true); const head = ch.head.getWorldPosition(new THREE.Vector3()); head.y += .64 * (ch.spec.headScale || 1) * (ch.spec.scale || 1);
  const s = ch.spec.scale || 1, yawc = ch.root.rotation.y + D(giro), fwd = new THREE.Vector3(Math.sin(yawc), 0, Math.cos(yawc)), right = new THREE.Vector3(Math.cos(yawc), 0, -Math.sin(yawc));
  const dist = (1.32 * s * .5 / fill) * (16 / 9) / Math.tan(D(fov / 2)) * .5 + .6 * s;
  camera.fov = fov; camera.updateProjectionMatrix();
  camera.position.copy(head).addScaledVector(fwd, dist).addScaledVector(right, lado).add(new THREE.Vector3(0, alto * s, 0));
  camera.lookAt(head.x, head.y - .1 * s, head.z); return dist;
}
// Desenfoque de movimiento barato: según lo rápido que gira/se mueve la cámara entre fotogramas, empuja el blur
// direccional del grade (uniforms blurAmt + dir del GradeShader del motor). Solo en fotogramas consecutivos.
let PREV = null;
export function desenfoqueMov(camera, grade, t, { fps = 30, fuerza = 1, max = .035, base = 0 } = {}) {
  const q = camera.quaternion.clone(), p = camera.position.clone(), dt = 1 / fps;
  if (PREV && Math.abs(t - PREV.t - dt) < dt * .5) {
    const fw0 = new THREE.Vector3(0, 0, -1).applyQuaternion(PREV.q), fw1 = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q), upv = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const dv = fw1.clone().sub(fw0), mv = p.clone().sub(PREV.p).multiplyScalar(.01);
    const sx = dv.dot(right) + mv.dot(right), sy = dv.dot(upv) + mv.dot(upv), mag = Math.hypot(sx, sy);
    const amt = Math.min(max, Math.max(0, mag - .004) * .9 * fuerza);
    if (amt > grade.uniforms.blurAmt.value - base) { grade.uniforms.blurAmt.value = base + amt; if (mag > 1e-5) grade.uniforms.dir.value.set(sx / mag, sy / mag * (1080 / 1920)); }
  }
  PREV = { t, q, p };
}

// ---------- 6. Quitar estorbos entre cámara y sujeto ----------
// Esconde (solo en este fotograma) lo que tape a los puntos objetivo: árboles, postes, farolas, paredes, carteles.
// No toca el suelo, el cielo, personajes ni lo marcado userData.keep. Devuelve una función para restaurarlo tras el render.
const RC = new THREE.Raycaster();
export function quitarEstorbos(scene, camera, objetivos, { margen = .6, filtro = null } = {}) {
  const ocultos = [], vistos = new Set(); camera.updateMatrixWorld();
  const skip = o => { for (let q = o; q; q = q.parent) { if (q.userData?.keep || q.userData?.castRoot || q.userData?.person || q.isScene) return !q.isScene; } return false; };
  for (const tg of objetivos) {
    const dir = tg.clone().sub(camera.position), L = dir.length(); RC.set(camera.position, dir.normalize()); RC.far = L - margen; RC.camera = camera;
    const lista = []; scene.traverseVisible(o => { if (o.isMesh && !o.isSprite) lista.push(o); });
    for (const h of RC.intersectObjects(lista, false)) { const o = h.object;
      if (!o.isMesh || !o.visible || vistos.has(o) || o.userData.terrain || o.isSprite || skip(o) || (filtro && !filtro(o))) continue;
      const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); if (g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() > 60) continue;   // suelo/cielo enormes
      vistos.add(o); o.visible = false; ocultos.push(o); } }
  return () => { for (const o of ocultos) o.visible = true; };
}
