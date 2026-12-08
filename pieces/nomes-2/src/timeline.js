// =====================================================================
//  TIMELINE of «Nomes 2» — the sobrenomes style: every action (scene) starts on a word of the voice; an action is split
//  into shots of 1.5 s or more (never less), cut on the nearest word; each shot has its own framing (wide / closer)
//  and its own camera move; every cut has a transition (src/render.js) and a sound (tools/sfx.py).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['Se', 'jessJanela'], ['você', 'jessLadra'], ['A', 'jessOuro'], ['e', 'jessMacaco', { after: 'pai' }],
  ['Mas', 'mariaPior'], ['Maria', 'mariaCafe', { after: 'pior' }], ['São', 'mariaMilhoes'],
  ['José', 'jose1'], ['E', 'jose2', { after: 'um' }], ['Ou', 'jose3'],
  ['Já', 'ana1'], ['Três', 'ana2'],
  ['João', 'joao1'], ['Perdoou', 'joao2', { after: 'perdoou' }],
  ['Com', 'ant1'], ['Nem', 'ant2'], ['espalhou', 'ant3'],
  ['E', 'pedro1', { after: 'Hércules' }], ['Só', 'pedro2', { after: 'pedra' }], ['Pedra', 'pedro3', { after: 'vezes' }],
  ['Marcos', 'marcos1'], ['Então', 'marcos2'],
  ['André', 'andre1'], ['E', 'anderson1', { after: 'isso' }], ['ou', 'anderson2', { after: 'André' }],
  ['Mas', 'dinheiro', { after: 'macho' }],
  ['Rodrigo', 'rod1'], ['O', 'rod2', { after: 'poderoso' }], ['e', 'rod3', { after: 'Rodrigo' }],
  ['Ricardo', 'ric1'], ['Só', 'ric2', { after: 'rico' }], ['e', 'ric3', { after: 'sequestrado' }], ['O', 'ric4', { after: 'ele' }],
  ['E', 'pergunta', { after: 'povo' }],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { if (p && p.after) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(p.after)) k++; } while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.05, sc, p || {}]); k++; } }
// split every action into n = floor(d / 1.5) shots (each ≥ 1.5 s), cuts on the words nearest the ideal points
const SHOT_MIN = 1.5;
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, n = Math.max(1, Math.floor(d / SHOT_MIN)), cuts = [t0];
  for (let k = 1; k < n; k++) {
    const ideal = t0 + d * k / n;
    const w = WORDS.filter((x) => x.t0 - 0.05 >= cuts[cuts.length - 1] + SHOT_MIN - 0.02 && x.t0 - 0.05 <= t1 - SHOT_MIN + 0.02 && Math.abs(x.t0 - ideal) < 0.35).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
    cuts.push(w ? w.t0 - 0.05 : ideal);
  }
  cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, base: t0, st: c, end: t1, setup: k + 1, n }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
// calmer transitions only (no flash / glitch / spin / star / heart): the cut reads, it does not shout
const TRANS_TYPES = ['zoom', 'whipL', 'slideUp', 'iris', 'wipe', 'whipR', 'zoomOut', 'slideDown', 'radial', 'flip', 'blinds', 'bounce', 'drop'];
const CUTS = [];
{ const R = RNG('cuts-nomes2'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc]) => {
  let ty, guard = 0; do { ty = TRANS_TYPES[Math.floor(R.r(0, TRANS_TYPES.length))]; } while (last.includes(ty) && guard++ < 50);
  last.push(ty); if (last.length > 5) last.shift(); CUTS.push({ tc: t0, type: ty, to: sc }); }); }
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: BEAT_SRC[BEAT_SRC.length - 1][0] + 1.0 },
  acts: [
    { name: '1 Gancho Jéssica', role: 'setup', t0: 0, t1: BEAT_SRC[4][0] },
    { name: '2 Nomes', role: 'journey', t0: BEAT_SRC[4][0], t1: BEAT_SRC[BEAT_SRC.length - 1][0] },
    { name: '3 E o seu nome?', role: 'gift', t0: BEAT_SRC[BEAT_SRC.length - 1][0], t1: DURATION },
  ],
  board: [],
  narration: WORDS.map((w) => ({ t: w.t0, t0: w.t0, t1: w.t1, text: w.w })),
};
window.TIMELINE = TIMELINE;

// ---- cameras: every shot moves (a gentle push, pull, pan, tilt or dutch roll); the second set-up of an action goes
// closer (z2) so the two shots of one place never look the same. AUTO-FRAMING on the focus heads (dry run).
const MOVES = ['push', 'panR', 'pull', 'dutch', 'panL', 'tilt'];
const AIM = [];
let aimCv = null;
function aimShot(i) {
  if (AIM[i] !== undefined) return AIM[i];
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1];
  if (!aimCv) { aimCv = document.createElement('canvas'); aimCv.width = 64; aimCv.height = 64; }
  const saved = ctx, keepT = TT, keepE = E0, keepD = DEFER, keepF = globalThis.FOCUS;
  ctx = aimCv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = (t0 + t1) / 2; E0 = t0; DEFER = []; globalThis.FOCUS = [];
  try { SCENES[sc](p); } catch (e) { /* real frame shows errors */ }
  let F = globalThis.FOCUS; globalThis.FOCUS = keepF; ctx = saved; TT = keepT; E0 = keepE; DEFER = keepD;
  const ck = (SCENE_CAM[sc] || {}).closeKey; if (ck && p.setup % 2 === 0 && F.some((f) => f.key === ck)) F = F.filter((f) => f.key === ck);
  AIM[i] = F.length ? { x: F.reduce((a, f) => a + f.x, 0) / F.length, y: F.reduce((a, f) => a + f.y, 0) / F.length, r: Math.max(...F.map((f) => f.r)) } : null;
  return AIM[i];
}
const TOP_Y = 640, BOT_Y = 1330, MOVE_K = 1.13;
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {};
  if (c.fixed) return { z: 1, p: [540, 960], to: [540, 960], rot: 0 };
  const u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  const close = p.setup % 2 === 0;
  const z1 = (c.z1 ?? 0.9) * 1.1;   // characters read big, as in sobrenomes
  let z = close ? (c.z2 ?? z1 * 1.3) : z1, rot = 0, dx = 0, dy = 0;
  const A = aimShot(i);
  let f = [540, 960], to = [540, 960];
  if (A) {
    const lim = (BOT_Y - TOP_Y) / (2.6 * A.r * MOVE_K); if (z > lim) z = Math.max(0.6, lim);
    const R = A.r * z * MOVE_K;
    let ty = Math.max(close ? (c.ty2 ?? 860) : (c.ty ?? 900), TOP_Y + 1.35 * R);
    if (ty + 1.25 * R > BOT_Y) ty = BOT_Y - 1.25 * R;
    f = [A.x, A.y]; to = [540, ty];
  }
  const mv = MOVES[(i * 5 + p.setup) % MOVES.length];
  if (mv === 'push') z *= 1 + 0.1 * u;
  else if (mv === 'pull') z *= 1.1 - 0.1 * u;
  else if (mv === 'panR') { z *= 1.06; dx = 45 - 90 * u; }
  else if (mv === 'panL') { z *= 1.06; dx = -45 + 90 * u; }
  else if (mv === 'tilt') { z *= 1.06; dy = 35 - 55 * u; }
  else if (mv === 'dutch') { z *= 1.05 + 0.05 * u; rot = -0.04 + 0.06 * u; }
  if (i === 0) z *= 1 + 1.0 * (1 - EZ.o3(clamp(t / 0.3)));   // the very first frame: a fast zoom out of a close-up
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
