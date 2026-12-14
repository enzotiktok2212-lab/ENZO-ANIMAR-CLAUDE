// TANZ — los bailes del vídeo de referencia, copiados pose a pose (hoja a 7 fotogramas/s de cada clip).
// Convención (personaje mirando a cámara): aL = brazo a la IZQUIERDA de la imagen, aR = a la derecha. x = adelante/arriba, z = hacia fuera, e = codo.
// Extras sobre applyPose: tilt (inclinación lateral, + hacia la izquierda de la imagen), turn (giro de todo el cuerpo), lLz/lRz (pierna hacia fuera), jump (salto).
import { THREE, applyPose, lerp, clamp } from './engine.js';

const F = 1 / 7;
// k(f, brazoL [x,z,e], brazoR [x,z,e], resto)
// el codo dobla en el mismo plano que el hombro: si hombro + codo pasa de ~3,5 rad la mano acaba detrás de la cabeza.
// fx() traduce la intención (mano a la cara / a los ojos / sobre la cabeza / brazo doblado junto a la cabeza) a ángulos que la dejan delante.
const fx = ([x, z, e]) => { if (x + e <= 3.5) return [x, z, e];
  if (e >= 2.3 && x > 2.1) return [1.5, Math.min(z, -.25), 2.0];   // a los ojos
  if (x >= 2.45) return [2.4, z, 1.45];                       // sobre la cabeza
  if (e >= 2.15) return [1.1, Math.min(z, -.35), 2.05];       // a la cara / boca
  return [2.15, z, 1.3]; };                                   // brazo doblado junto a la cabeza
const k = (f, L0, R0, o = {}) => { const L = fx(L0), R = fx(R0); return [f * F, { aLx: L[0], aLz: L[1], aLe: L[2], aRx: R[0], aRz: R[1], aRe: R[2], ...o }]; };
const DN = [.15, .2, .3];            // brazo colgando suelto
const FACE = [2.05, -.15, 2.35];     // mano a la cara/boca
const HEAD = [2.55, .55, 2.1];       // mano sobre la cabeza
const EAR = [2.2, .95, 2.0];         // mano a la oreja / saludo
const CHEST = [.85, -.6, 1.65];     // mano al pecho
const OUT = [1.5, 1.45, .12];        // brazo estirado en horizontal
const UPOUT = [2.2, 1.2, .2];        // brazo en diagonal hacia arriba
const UP = [2.95, .35, .15];         // brazo arriba
const ACROSS = [1.45, -.75, .35];    // brazo cruzado por delante
const CHICK = [.55, .85, 1.65];      // codo fuera (gallina)
const FIST = [1.25, .55, 2.2];       // puño arriba junto al hombro
const PALMUP = [1.4, 1.05, 1.55];    // manos arriba a los lados («raise the roof»)
const EYE = [2.45, .1, 2.45];        // mano al ojo (gafas con los dedos)

export const DANCES = {
  // «Savage» (árbitro; el gigante lo copia al final). 4,4 s.
  savage: [
    k(0, [.5, .3, .6], [.5, .3, .6], { headX: -.1, mouth: 'o' }),
    k(1, FACE, [.2, .25, .3], { twist: .1 }),
    k(2, EAR, [.2, .1, .4], { twist: -.35, tilt: -.12, headZ: .2 }),
    k(3, HEAD, [.2, 1.3, .2], { tilt: .18, sx: -.25, headZ: -.2 }),
    k(4, [.4, .2, .3], FACE, { tilt: .05 }),
    k(5, FACE, CHEST, { tilt: -.1, sx: .2 }),
    k(6, [1.2, -.4, 1.9], [1.2, -.4, 1.9], { crouch: .15, lLk: .25, lRk: .25 }),
    k(7, PALMUP, PALMUP, { headX: -.12 }),
    k(8, [2.1, .2, 2.4], [2.1, .2, 2.4], { headX: .1 }),
    k(9, [1.4, -.35, 1.6], [1.4, -.35, 1.6], { crouch: .08 }),
    k(10, [.3, .5, .2], [1.0, -.4, 1.5], { twist: .2, tilt: -.1 }),
    k(11, [.8, -.3, 1.5], [2.2, .6, 2.0], { twist: -.2 }),
    k(12, [1.8, -.5, 2.2], [.4, .9, .5], { twist: -.15 }),
    k(13, [.8, -.2, 1.4], [.2, .25, .3], { tilt: .12, sx: -.2, crouch: .1 }),
    k(14, [.3, .25, .5], [.3, .25, .5], { tilt: .15, sx: -.3, crouch: .2, lLk: .3, lRk: .3 }),
    k(15, [.3, .25, .5], [.3, .25, .5], { tilt: -.15, sx: .3, crouch: .2, lLk: .3, lRk: .3 }),
    k(16, [1.0, -.3, 1.7], [.6, .7, 1.4], { tilt: .1, sx: -.2 }),
    k(17, CHICK, CHICK, { tilt: -.1, sx: .2, crouch: .1 }),
    k(18, [.4, .2, .7], [.4, .2, .7], { tilt: .1, sx: -.2 }),
    k(19, [.2, .15, .2], [1.0, -.3, 1.6], { tilt: -.08 }),
    k(20, [1.4, -.6, .3], [.3, .4, .4], { twist: .4, tilt: .1, crouch: .15 }),
    k(21, OUT, [2.0, -.3, 2.2], { twist: .2 }),
    k(22, [1.8, 1.5, .1], [.8, .3, 1.3], { lean: -.15 }),
    k(23, [2.6, .3, 2.0], [1.6, 1.4, .1], { headX: .45, headZ: .3, tilt: .15 }),
    k(24, OUT, OUT, { headX: -.1, mouth: 'o' }),
    k(25, OUT, [1.5, -.4, .5], { twist: .2 }),
    k(26, [1.5, 1.6, .2], [1.4, .2, 1.2], { twist: .25 }),
    k(27, [1.4, .1, .3], [.4, .4, .6], { twist: -.6, crouch: .2, lean: .15 }),
    k(28, HEAD, [1.5, 1.3, .2], { twist: -.3 }),
    k(29, [1.5, 1.4, .3], [1.5, 1.3, .3], { tilt: .1, lLx: .3 }),
    k(30, [1.5, 1.4, .3], [1.5, 1.3, .3], { tilt: -.1, lRx: .3 }),
  ],
  // Dentista: groove de hip-hop con brazos que se cruzan y ruedan, postura abierta. 5,2 s.
  zahnarzt: [
    k(0, CHEST, [1.3, -.7, 1.95], { twist: .3, crouch: .15, lLz: .22, lRz: .22, lLk: .2, lRk: .2 }),
    k(1, [2.3, .3, 1.8], [.9, -.6, 1.4], { twist: .4, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(2, [1.2, -.8, 1.8], [.6, -.2, 1.2], { twist: .2, crouch: .15, lLz: .22, lRz: .22 }),
    k(3, [1.0, -.5, 2.0], [1.3, -.6, 2.0], { twist: .1, crouch: .25, lLz: .22, lRz: .22, lLk: .35, lRk: .35 }),
    k(4, [.4, .1, .8], CHEST, { twist: .25, crouch: .15, lLz: .22, lRz: .22 }),
    k(5, [1.6, -.7, 2.4], [.5, .1, .9], { twist: .35, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(6, CHEST, [.3, .2, .6], { twist: .2, crouch: .15, lLz: .22, lRz: .22 }),
    k(7, [.6, .2, 1.0], [2.0, .5, 2.3], { twist: .4, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(8, [1.2, -.6, 1.9], [2.1, .4, 2.2], { twist: .3, crouch: .15, lLz: .22, lRz: .22 }),
    k(9, [.5, .1, 1.2], [1.4, -.7, 2.0], { twist: .15, crouch: .25, lLz: .22, lRz: .22, lLk: .35, lRk: .35, headZ: .1 }),
    k(10, [2.2, .4, 2.0], [.7, -.3, 1.3], { twist: .35, crouch: .2, lLz: .22, lRz: .22 }),
    k(11, [1.1, -.7, 1.9], [.4, .2, .7], { twist: .2, crouch: .15, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(12, [.6, .3, 1.2], [1.3, -.6, 2.1], { twist: .05, crouch: .2, lLz: .22, lRz: .22 }),
    k(13, [1.5, -.5, 2.3], [.8, .2, 1.5], { twist: .3, crouch: .25, lLz: .22, lRz: .22, lLk: .35, lRk: .35 }),
    k(14, [.5, .2, 1.0], [2.2, .5, 2.1], { twist: .45, crouch: .2, lLz: .22, lRz: .22 }),
    k(15, CHEST, [1.0, -.5, 1.8], { twist: .2, crouch: .15, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(16, [.4, .3, .8], [1.4, -.7, 2.0], { twist: .1, crouch: .25, lLz: .22, lRz: .22 }),
    k(17, [2.0, .3, 2.3], [.6, .1, 1.1], { twist: .35, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(18, [1.2, -.6, 2.0], CHEST, { twist: .25, crouch: .15, lLz: .22, lRz: .22 }),
    k(19, [1.4, -.7, 1.9], [1.4, -.7, 1.9], { twist: .1, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3 }),
    k(20, [2.3, .5, 2.0], [.7, .1, 1.3], { twist: .5, crouch: .25, lLz: .22, lRz: .22 }),
    k(21, [.9, -.2, 1.4], [.9, .5, 1.6], { twist: .7, crouch: .3, lLz: .22, lRz: .22, lLk: .45, lRk: .45, lean: .1 }),
    k(22, [.6, .3, 1.3], [1.3, .4, 1.8], { twist: .2, crouch: .2, lLz: .22, lRz: .22 }),
    k(23, [1.4, -.4, 1.7], [.9, .3, 1.6], { twist: -.1, crouch: .2, lLz: .22, lRz: .22, lLk: .3, lRk: .3, mouth: 'smile' }),
    k(24, [1.2, .4, 1.9], [1.3, -.5, 1.8], { twist: -.2, crouch: .15, lLz: .22, lRz: .22 }),
    k(25, [1.4, -.6, 1.9], [1.0, .5, 1.7], { twist: -.1, crouch: .25, lLz: .22, lRz: .22, lLk: .35, lRk: .35 }),
    k(26, [1.1, .3, 1.8], [1.4, -.6, 2.0], { twist: 0, crouch: .2, lLz: .22, lRz: .22 }),
    k(27, [1.3, -.72, 1.95], [1.3, -.72, 1.95], { twist: .05, crouch: .15, lLz: .22, lRz: .22, mouth: 'smile' }),
  ],
  // Dackel: patitas a la boca, saludos junto a la cara, cucú-tras, puños. 4,05 s.
  dackel: [
    k(0, FACE, [.3, .4, .4]),
    k(1, [.3, .4, .4], CHEST),
    k(2, [.2, .3, .3], [1.0, .8, 1.5]),
    k(3, [.3, .5, .4], [.8, .9, 1.2], { tilt: -.08 }),
    k(4, FIST, FIST, { tilt: .08 }),
    k(5, FACE, [1.2, -.6, 1.6]),
    k(6, [1.9, -.3, 2.3], [1.9, -.3, 2.3]),
    k(7, [1.0, -.5, 1.6], HEAD, { headZ: -.15 }),
    k(8, [1.2, -.3, 1.7], [2.2, .2, 2.4]),
    k(9, [.9, -.5, 1.4], FIST, { tilt: -.06 }),
    k(10, [2.25, -.08, 2.45], [2.25, -.08, 2.45], { headX: .1 }),
    k(11, [.3, .3, .4], FACE),
    k(12, [1.8, -.25, 2.3], [1.8, -.25, 2.3]),
    k(13, [2.6, .65, 1.2], [2.6, .65, 1.2], { mouth: 'smile', headZ: .1 }),
    k(14, EYE, [.3, .3, .4], { lRx: .2 }),
    k(15, FACE, [.3, .3, .5], { lRx: .55, lRk: .9 }),
    k(16, FACE, [1.3, .9, 1.3]),
    k(17, [1.3, -.7, 1.8], [1.3, -.7, 1.8]),
    k(18, FACE, [.3, .2, .5], { lLx: .85, lLk: 1.1 }),
    k(19, [.3, .3, .9], [.3, .3, .9], { crouch: .08 }),
    k(20, [1.2, .5, 2.2], [2.0, -.15, 2.3], { headZ: .2 }),
    k(21, [1.0, .9, 1.7], [1.0, .9, 1.7], { tilt: .15, headZ: -.2 }),
    k(22, FIST, FIST, { tilt: -.15, headZ: .2 }),
    k(23, [1.3, -.72, 1.95], [1.3, -.72, 1.95]),
    k(24, [.5, .2, 1.4], [.5, .2, 1.4], { crouch: .15, lLk: .3, lRk: .3 }),
    k(25, [.4, .3, 1.2], [.4, .3, 1.2], { crouch: .1 }),
    k(26, [1.0, .3, 2.2], [1.0, .3, 2.2], { mouth: 'smile' }),
    k(27, [1.1, .3, 2.3], [1.1, .3, 2.3], { crouch: .1, mouth: 'smile' }),
  ],
  // «Right Foot Creep» (el quinto baile del niño): paso del pie derecho, rodillas arriba, mano a la nuca, gafas con los dedos. 2,6 s (+ cola).
  rightfoot: [
    k(0, [.3, .2, .3], [.5, .3, .6], { lLx: .7, lLk: 1.0, tilt: -.06 }),
    k(1, HEAD, [.2, .25, .3], { tilt: .12, lLx: .2, lLk: .3 }),
    k(2, [.4, .2, .4], [.7, -.2, .6], { lRx: .4, lRk: .5, crouch: .08 }),
    k(3, [.8, -.4, 1.0], [.8, -.4, 1.0], { crouch: .12, lean: .1 }),
    k(4, [.5, .3, .4], [.2, .3, .2], { twist: -.25, lLx: .5, lLk: .7 }),
    k(5, [.2, .2, .3], [1.6, -.6, 2.3], { twist: .1 }),
    k(6, [.8, .7, 1.2], [1.0, -.5, 1.5], { twist: .25, lRx: .4, lRk: .6 }),
    k(7, DN, DN, { lRx: .8, lRk: 1.1, lean: .05 }),
    k(8, [.3, .2, .3], [1.2, -.2, 1.4], { lLx: .3, lLk: .4 }),
    k(9, DN, DN, { crouch: .06 }),
    k(10, [.5, .85, 1.2], [.5, .85, 1.2], { headX: .15 }),
    k(11, [.3, .3, .3], [.3, .3, .3], { lLx: .8, lLk: 1.1 }),
    k(12, [.8, -.4, 1.1], [.8, -.4, 1.1], { lRx: .85, lRk: 1.2, lean: .08 }),
    k(13, DN, DN, {}),
    k(14, [.4, .7, .5], [.4, .7, .5], { headX: .35 }),
    k(15, [.5, .8, .6], [.5, .8, .6], { headX: .3, crouch: .05 }),
    k(16, [.5, .2, .5], [1.3, -.3, 1.8], { lLx: .7, lLk: 1.0 }),
    k(17, [.4, .2, .4], CHEST, {}),
    k(18, EYE, EYE, { headX: -.1, mouth: 'smile' }),
    k(19, EYE, EYE, { headX: -.12, lean: -.06, mouth: 'smile' }),
    k(20, EYE, EYE, { headX: -.1, mouth: 'smile' }),
    k(21, [1.1, -.4, 1.8], [1.1, -.4, 1.8], { lRx: .6, lRk: .9 }),
    k(22, DN, DN, { headX: -.2 }),
  ],
  // Gigante (gancho): salto con brazos arriba, patada, sentadilla de rana y se tira a cuatro patas. 3,7 s.
  gigante: [
    k(0, UP, [2.9, .5, .3], { lRx: .9, lRk: .4, jump: .4 }),
    k(1, [2.9, .7, .4], [2.9, .7, .4], { lLx: .3, lLk: .6, jump: .8 }),
    k(2, OUT, OUT, { lLx: 1.2, lLk: .5, jump: .3 }),
    k(3, [.4, .6, .2], [.4, .6, .2], {}),
    k(4, [.15, .35, .1], [.15, .35, .1], {}),
    k(5, [1.4, 1.3, .3], [1.4, 1.3, .3], { crouch: .4, lLk: .6, lRk: .6, lLz: .3, lRz: .3 }),
    k(6, [2.9, .55, .3], [2.9, .55, .3], { crouch: 1.0, lLx: .9, lRx: .9, lLk: 1.8, lRk: 1.8, lLz: .5, lRz: .5 }),
    k(7, [2.95, .05, .9], [2.95, .05, .9], { crouch: 1.1, lLx: 1.0, lRx: 1.0, lLk: 2.0, lRk: 2.0, lLz: .55, lRz: .55 }),
    k(8, [2.5, 1.0, .2], [2.2, .8, .4], { crouch: .7, lean: .4, tilt: .2, lLx: .7, lRx: .7, lLk: 1.4, lRk: 1.4 }),
    k(9, [1.8, .4, .3], [1.6, .3, .4], { turn: .7, crouch: .9, lean: .9, lLx: 1.0, lRx: .8, lLk: 1.6, lRk: 1.5 }),
    k(10, [1.3, .3, .2], [1.2, .3, .2], { turn: 1.45, crouch: 1.1, lean: 1.15, lLx: .6, lRx: 1.2, lLk: 1.2, lRk: 1.9, headX: -.8 }),
    k(11, [1.7, .25, .3], [1.8, .25, .25], { turn: 1.5, crouch: 1.2, lean: 1.2, lLx: -.9, lRx: 1.1, lLk: .3, lRk: 1.75, headX: -.9, perreo: 1 }),
    k(13, [1.75, .25, .25], [1.8, .25, .25], { turn: 1.5, crouch: 1.26, lean: 1.2, lLx: -1.0, lRx: 1.15, lLk: .25, lRk: 1.75, headX: -.95, perreo: 1 }),
    k(26, [1.75, .25, .25], [1.8, .25, .25], { turn: 1.5, crouch: 1.26, lean: 1.2, lLx: -1.0, lRx: 1.15, lLk: .25, lRk: 1.75, headX: -.95, perreo: 1 }),
  ],
};
export const DANCE_LEN = Object.fromEntries(Object.entries(DANCES).map(([n, K]) => [n, K[K.length - 1][0] + F]));

const sm = x => x * x * (3 - 2 * x);
// pose del baile `name` en el tiempo t (s). tempo < 1 = más lento. loop: vuelve a empezar.
export function dancePose(name, t, { tempo = 1, loop = true } = {}) {
  const K = DANCES[name], L = DANCE_LEN[name]; let x = t * tempo; x = loop ? ((x % L) + L) % L : clamp(x, 0, K[K.length - 1][0]);
  let i = 0; while (i < K.length - 1 && K[i + 1][0] <= x) i++;
  const n = K.length, g = j => K[loop ? (j + n) % n : Math.max(0, Math.min(n - 1, j))];
  const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
  const t1 = p1[0], t2 = i + 1 < n ? p2[0] : (loop ? L : t1 + F); const u = clamp((x - t1) / Math.max(1e-4, t2 - t1));
  const cr = (a, b, c, d) => .5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  const o = {}; for (const key of new Set([...Object.keys(p1[1]), ...Object.keys(p2[1])])) { if (key === 'mouth') { o.mouth = (u < .5 ? p1[1].mouth : p2[1].mouth) || null; continue; }
    const v = q => q[1][key] ?? 0; o[key] = cr(v(p0), v(p1), v(p2), v(p3)); }
  // rebote al ritmo (≈ 2 golpes por segundo de la canción) para que nada quede rígido
  
  return o;
}
// estilo de cada baile: balanceo de cadera (sway), rebote de rodillas (bounce), giro del torso (twist), postura (wide), pasos (step: marcha / creep)
const STYLE = { savage: { sway: .3, bounce: .16, twist: .22, wide: .58, step: 'touch', bpm: 84 }, zahnarzt: { sway: .22, bounce: .2, twist: .35, wide: .78, step: 'bounce', bpm: 96 },
  dackel: { sway: .2, bounce: .18, twist: .18, wide: .5, step: 'hop', bpm: 100 }, rightfoot: { sway: .22, bounce: .14, twist: .2, wide: .52, step: 'creep', bpm: 100 },
  gigante: { sway: .12, bounce: .1, twist: .1, wide: .65, step: 'none', bpm: 100 } };
// IK de una pierna: cadera en H (marco de las caderas), pie en F → rotaciones de hp (x, z) y kn (x)
function legIK(leg, H, Fp, L1 = 1.0, L2 = 1.02) { const dx = Fp.x - H.x, dy = H.y - Fp.y, dz = Fp.z - H.z; const d = Math.min(L1 + L2 - .001, Math.hypot(dx, dy, dz));
  const kb = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1)); const a1 = Math.asin(clamp(L2 * Math.sin(kb) / Math.max(d, 1e-3), -1, 1));
  const roll = Math.atan2(dx, dy); const pitch = Math.atan2(dz, Math.hypot(dx, dy)) + a1; leg.hp.rotation.set(-pitch, 0, roll); leg.kn.rotation.set(kb, 0, 0); }
// aplica el baile: poses clave + capa de groove (cadera que se balancea y se inclina, rodillas que rebotan con los pies plantados,
// torso que gira y se inclina al contrario que la cadera, cabeza que acompaña, brazos con inercia)
export function tanzen(ch, name, t, opt = {}) {
  const p = { ...dancePose(name, t, opt), ...(opt.over || {}) }; const st = STYLE[name] || STYLE.savage;
  // acción superpuesta: los codos llegan un poco tarde respecto al hombro y la cabeza aún más (latigazo suave, nada robótico)
  const lagK = ch.monster ? 1.8 : 1; const q1 = dancePose(name, t - .06 * lagK, opt), q2 = dancePose(name, t - .13 * lagK, opt);
  for (const key of ['aLe', 'aRe']) p[key] = lerp(p[key] ?? 0, q1[key] ?? 0, .7);
  for (const key of ['headX', 'headY', 'headZ']) p[key] = lerp(p[key] ?? 0, q2[key] ?? 0, .6);
  p.twist = lerp(p.twist ?? 0, q1.twist ?? 0, .5);
  const bt = t * (opt.tempo ?? 1) * st.bpm / 60 * Math.PI * 2;   // fase del pulso
  const sw = Math.sin(bt / 2), bo = Math.abs(Math.sin(bt / 2)), b2 = Math.sin(bt);
  if (ch.monster) {
    if (p.perreo) { const w = t * Math.PI * 2 * 2.4, o = Math.sin(w), o2 = Math.sin(w - .9), o3 = Math.sin(w - 1.6);
      p.crouch = (p.crouch ?? 0) + o * .14; p.pelvis = o * .32; p.lean = (p.lean ?? 0) - o2 * .1; p.headX = (p.headX ?? 0) + o3 * .16; p.headZ = (p.headZ ?? 0) + Math.sin(w / 2) * .12;
      p.lLx += o * .12; p.aLx += o2 * .1; p.aRx -= o2 * .08; p.aLe += o3 * .12; p.aRe += o3 * .1; p.tilt = Math.sin(w / 2 - .5) * .08; }
    else { const fy = Math.cos(bt); p.sx = (p.sx ?? 0) + sw * st.sway * 1.3; p.tilt = (p.tilt ?? 0) - Math.sin(bt / 2 - .4) * .12; p.twist = (p.twist ?? 0) + Math.sin(bt / 2 + .6) * st.twist * 1.4;
      p.crouch = (p.crouch ?? 0) + bo * .14 + fy * .03; p.lean = (p.lean ?? 0) + Math.sin(bt - .5) * .05; p.headZ = (p.headZ ?? 0) + Math.sin(bt / 2 - 1.2) * .14; p.headX = (p.headX ?? 0) + Math.sin(bt - 1) * .06;
      p.aLx += Math.sin(bt / 2 - .8) * .12; p.aRx -= Math.sin(bt / 2 - .8) * .12; }
    // capa orgánica: cada articulación con su propio vaivén (sumas de senos de frecuencias distintas) para que nada quede rígido
    const n = (f1, f2, ph) => Math.sin(t * f1 + ph) * .6 + Math.sin(t * f2 + ph * 1.7) * .4, A = p.perreo ? 1.3 : 1;
    p.aLx += n(4.1, 6.7, .3) * .16 * A; p.aRx += n(3.7, 7.3, 1.9) * .16 * A; p.aLz = (p.aLz ?? 0) + n(5.3, 2.9, .8) * .14 * A; p.aRz = (p.aRz ?? 0) + n(4.9, 3.3, 2.4) * .14 * A;
    p.aLe += n(6.1, 9.7, 1.1) * .18 * A; p.aRe += n(5.7, 8.9, 2.7) * .18 * A;
    p.headX = (p.headX ?? 0) + n(3.9, 7.1, .5) * .12 * A; p.headY = (p.headY ?? 0) + n(2.3, 5.1, 1.3) * .18 * A; p.headZ = (p.headZ ?? 0) + n(3.1, 6.3, 2.1) * .12 * A;
    p.lean = (p.lean ?? 0) + n(2.7, 5.9, .9) * .07 * A; p.twist = (p.twist ?? 0) + n(2.1, 4.3, 1.6) * .16 * A; p.tilt = (p.tilt ?? 0) + n(2.5, 5.5, 2.2) * .08 * A;
    if (p.perreo) { const w = t * Math.PI * 2 * 2.4; p.twist += Math.sin(w / 2) * .22; p.sx = (p.sx ?? 0) + Math.sin(w / 2 + .4) * .25; }
    if ((p.jump ?? 0) > .05) { p.lLk = (p.lLk ?? 0) + Math.max(0, n(9, 13, .2)) * .5; p.lRk = (p.lRk ?? 0) + Math.max(0, n(8, 12, 1.4)) * .5; }
    ch.dance(p, t);
    // pies plantados con IK cuando está de pie (no en el salto ni a cuatro patas ni con la pierna levantada)
    if (!p.perreo && (p.jump ?? 0) < .05 && (p.crouch ?? 0) < .95) { ch.hips.updateMatrix(); const inv = new THREE.Matrix4().copy(ch.hips.matrix).invert(); const LG = ch.legLen;
      for (const [leg, xs, lx, lk] of [[ch.lL, -.65, p.lLx ?? 0, p.lLk ?? 0], [ch.lR, .65, p.lRx ?? 0, p.lRk ?? 0]]) { if (lx > .35 || lk > .8) continue;
        const Fw = new THREE.Vector3(xs * 1.25 + (xs < 0 ? -1 : 1) * ((xs < 0 ? p.lLz : p.lRz) ?? 0) * 2, .35, 0).applyMatrix4(inv); legIK(leg, { x: xs, y: 0, z: 0 }, Fw, LG, LG); } }
    ch.jiggle(t, p); return p; }
  const hipY = ch.hipY ?? 2.05;
  const sx = (p.sx ?? 0) + sw * st.sway, roll = sw * st.sway * .55 + (p.tilt ?? 0) * .3;
  const crouch = (p.crouch ?? 0) + bo * st.bounce;
  applyPose(ch, { ...p, hipY, crouch, sx });
  ch.hips.rotation.set(p.pelvis ?? 0, p.turn ?? 0, roll);
  // torso: se inclina al contrario que la cadera, gira con el pulso, respira con el rebote
  ch.spine.rotation.set((p.lean ?? 0) + bo * .06, (p.twist ?? 0) + Math.sin(bt / 2 + .7) * st.twist, (p.tilt ?? 0) - roll * 1.25);
  ch.neck.rotation.x += -bo * .05; ch.neck.rotation.z += roll * .6 - (p.tilt ?? 0) * .3; ch.neck.rotation.y += Math.sin(bt / 2 + 1.4) * .12;
  // brazos con algo de inercia (siguen al torso con retraso)
  ch.aL.sh.rotation.x -= Math.sin(bt / 2 - .5) * .1; ch.aR.sh.rotation.x += Math.sin(bt / 2 - .5) * .1; ch.aL.el.rotation.x -= bo * .12; ch.aR.el.rotation.x -= bo * .12;
  // pies: plantados (IK) salvo los que la pose levanta
  ch.hips.updateMatrix(); const inv = new THREE.Matrix4().copy(ch.hips.matrix).invert();
  const W_ = st.wide + ((p.lLz ?? 0) + (p.lRz ?? 0)) * .6;
  // pasos: touch = paso lateral alterno; creep = un pie adelante/atrás alterno; hop = saltitos alternos
  let fL = { x: -W_ / 2 * 1.0 - .02, y: 0, z: 0 }, fR = { x: W_ / 2 + .02, y: 0, z: 0 };
  const ph = (bt / 2) % (Math.PI * 2);
  if (st.step === 'touch') { const s1 = Math.sin(bt / 2); fL.x -= Math.max(0, -s1) * .35; fR.x += Math.max(0, s1) * .35; fL.y = Math.max(0, Math.sin(bt)) * (s1 < 0 ? .25 : 0); fR.y = Math.max(0, Math.sin(bt)) * (s1 > 0 ? .25 : 0); }
  if (st.step === 'creep') { const s1 = Math.sin(bt / 2); fR.z = s1 * .45; fL.z = -s1 * .25; fR.y = Math.max(0, Math.sin(bt)) * .3 * (s1 > 0 ? 1 : .3); fL.y = Math.max(0, -Math.sin(bt)) * .25; }
  if (st.step === 'hop') { fL.y = Math.max(0, Math.sin(bt)) * .3; fR.y = Math.max(0, -Math.sin(bt)) * .3; }
  if (st.step === 'bounce') { fL.z = .1; fR.z = -.1; }
  const fy = .02; // altura de la suela
  for (const [leg, f, xs, lx, lk] of [[ch.lL, fL, -.5, p.lLx ?? 0, p.lLk ?? 0], [ch.lR, fR, .5, p.lRx ?? 0, p.lRk ?? 0]]) {
    if (lx > .35 || lk > .7) { leg.hp.rotation.set(-lx, 0, xs < 0 ? -(p.lLz ?? 0) : (p.lRz ?? 0)); leg.kn.rotation.set(lk, 0, 0); continue; }   // pierna levantada por la coreografía
    const Fw = new THREE.Vector3(f.x, f.y + fy + 0.0, f.z).applyMatrix4(inv); legIK(leg, { x: xs, y: 0, z: 0 }, Fw); }
  ch.hips.position.y += (p.jump ?? 0);
  if (ch.tail) ch.tail.rotation.y = Math.sin(t * 16) * .55;
  return p;
}
